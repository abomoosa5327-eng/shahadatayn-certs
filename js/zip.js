/* MiniZip — كتابة ملفات ZIP بدون أي مكتبات خارجية (طريقة store، من غير ضغط) */
(function () {
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(buf) {
    var c = 0xffffffff;
    for (var i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function enc(str) {
    return new TextEncoder().encode(str);
  }

  function dosTime(d) {
    var time = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((d.getSeconds() / 2) & 31);
    var date = (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
    return { time: time, date: date };
  }

  /* files: [{name:string, data:Uint8Array}]  ->  Blob */
  function create(files) {
    var now = new Date();
    var dt = dosTime(now);
    var parts = [];
    var central = [];
    var offset = 0;

    files.forEach(function (f) {
      var nameBuf = enc(f.name);
      var data = f.data;
      var method = f.method === 8 ? 8 : 0;
      /* في حالة الضغط: الـ CRC والحجم الأصلي يتحسبوا على البيانات قبل الضغط */
      var crc = (typeof f.crc === 'number') ? (f.crc >>> 0) : crc32(data);
      var usize = (typeof f.usize === 'number') ? f.usize : data.length;
      var local = new Uint8Array(30 + nameBuf.length);
      var dv = new DataView(local.buffer);
      dv.setUint32(0, 0x04034b50, true);
      dv.setUint16(4, 20, true);        // version needed
      dv.setUint16(6, 0x0800, true);    // flags: UTF-8 names
      dv.setUint16(8, method, true);    // 0 = store, 8 = deflate
      dv.setUint16(10, dt.time, true);
      dv.setUint16(12, dt.date, true);
      dv.setUint32(14, crc, true);
      dv.setUint32(18, data.length, true);
      dv.setUint32(22, usize, true);
      dv.setUint16(26, nameBuf.length, true);
      dv.setUint16(28, 0, true);
      local.set(nameBuf, 30);

      parts.push(local, data);

      var cen = new Uint8Array(46 + nameBuf.length);
      var cv = new DataView(cen.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, method, true);
      cv.setUint16(12, dt.time, true);
      cv.setUint16(14, dt.date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, usize, true);
      cv.setUint16(28, nameBuf.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cen.set(nameBuf, 46);
      central.push(cen);

      offset += local.length + data.length;
    });

    var centralSize = central.reduce(function (a, c) { return a + c.length; }, 0);
    var end = new Uint8Array(22);
    var ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    var blobParts = parts.concat(central, [end]);
    return new Blob(blobParts, { type: 'application/zip' });
  }

  /* نسخة مضغوطة (deflate) لما المتصفح يدعمها، وإلا ترجع للتخزين العادي */
  async function createAsync(files) {
    if (typeof CompressionStream === 'undefined') return create(files);
    var out = [];
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      try {
        var cs = new CompressionStream('deflate-raw');
        var stream = new Blob([f.data]).stream().pipeThrough(cs);
        var buf = await new Response(stream).arrayBuffer();
        var comp = new Uint8Array(buf);
        if (comp.length < f.data.length) out.push({ name: f.name, data: comp, method: 8, crc: crc32(f.data), usize: f.data.length });
        else out.push({ name: f.name, data: f.data });
      } catch (e) {
        out.push({ name: f.name, data: f.data });
      }
    }
    return create(out);
  }

  window.MiniZip = { create: create, createAsync: createAsync, crc32: crc32 };
})();
