/* XLSX-lite — قراءة أسماء من ملف Excel (.xlsx) أو CSV داخل المتصفح، أوفلاين بالكامل */
(function () {
  function inflate(u8) {
    if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('no-inflate'));
    var ds = new DecompressionStream('deflate-raw');
    var stream = new Blob([u8]).stream().pipeThrough(ds);
    return new Response(stream).arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }

  function readEntries(buf) {
    var dv = new DataView(buf);
    var u8 = new Uint8Array(buf);
    var eocd = -1;
    for (var i = u8.length - 22; i >= 0 && i > u8.length - 66000; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('zip-bad');
    var count = dv.getUint16(eocd + 10, true);
    var start = dv.getUint32(eocd + 16, true);
    var entries = [];
    var p = start;
    for (var n = 0; n < count; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      var method = dv.getUint16(p + 10, true);
      var compSize = dv.getUint32(p + 20, true);
      var nameLen = dv.getUint16(p + 28, true);
      var extraLen = dv.getUint16(p + 30, true);
      var commLen = dv.getUint16(p + 32, true);
      var localOff = dv.getUint32(p + 42, true);
      var name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nameLen));
      entries.push({ name: name, method: method, compSize: compSize, localOff: localOff });
      p += 46 + nameLen + extraLen + commLen;
    }
    return entries;
  }

  function extract(buf, entry) {
    var dv = new DataView(buf);
    var u8 = new Uint8Array(buf);
    var off = entry.localOff;
    if (dv.getUint32(off, true) !== 0x04034b50) throw new Error('zip-local-bad');
    var nameLen = dv.getUint16(off + 26, true);
    var extraLen = dv.getUint16(off + 28, true);
    var dataStart = off + 30 + nameLen + extraLen;
    var compSize = entry.compSize || dv.getUint32(off + 18, true);
    var data = u8.subarray(dataStart, dataStart + compSize);
    if (entry.method === 0) return Promise.resolve(data);
    return inflate(data);
  }

  function textOf(node) {
    return node ? node.textContent : '';
  }

  function parseSheetXml(xml, shared) {
    var doc = new DOMParser().parseFromString(xml, 'application/xml');
    var rows = doc.getElementsByTagName('row');
    var out = [];
    for (var i = 0; i < rows.length; i++) {
      var cells = rows[i].getElementsByTagName('c');
      var val = '';
      for (var j = 0; j < cells.length; j++) {
        var c = cells[j];
        var ref = c.getAttribute('r') || '';
        var col = ref.replace(/[0-9]/g, '');
        var type = c.getAttribute('t');
        var vNode = c.getElementsByTagName('v')[0];
        var isNode = c.getElementsByTagName('is')[0];
        var v = '';
        if (type === 's' && vNode) v = shared[parseInt(vNode.textContent, 10)] || '';
        else if (type === 'inlineStr' && isNode) v = textOf(isNode);
        else if (vNode) v = vNode.textContent;
        if (!v) continue;
        if (col === 'A') { val = v; break; }
        if (!val) val = v;
      }
      val = (val || '').trim();
      if (val) out.push(val);
    }
    return out;
  }

  function parseXlsx(file) {
    return file.arrayBuffer().then(function (buf) {
      var entries = readEntries(buf);
      var byName = {};
      entries.forEach(function (e) { byName[e.name] = e; });
      var sharedEntry = byName['xl/sharedStrings.xml'];
      var sheetEntry = byName['xl/worksheets/sheet1.xml'];
      if (!sheetEntry) {
        var alt = entries.filter(function (e) { return /^xl\/worksheets\/.*\.xml$/.test(e.name); })[0];
        sheetEntry = alt;
      }
      if (!sheetEntry) throw new Error('no-sheet');
      var pShared = sharedEntry ? extract(buf, sharedEntry).then(function (d) {
        var xml = new TextDecoder().decode(d);
        var doc = new DOMParser().parseFromString(xml, 'application/xml');
        var sis = doc.getElementsByTagName('si');
        var arr = [];
        for (var i = 0; i < sis.length; i++) {
          var ts = sis[i].getElementsByTagName('t');
          var s = '';
          for (var k = 0; k < ts.length; k++) s += ts[k].textContent;
          arr.push(s);
        }
        return arr;
      }) : Promise.resolve([]);
      return pShared.then(function (shared) {
        return extract(buf, sheetEntry).then(function (d) {
          return dropHeader(parseSheetXml(new TextDecoder().decode(d), shared));
        });
      });
    });
  }

  function firstCell(line) {
    var s = String(line || '').replace(/^\uFEFF/, '');
    if (s.charAt(0) === '"') {
      var out = '', i = 1;
      while (i < s.length) {
        var c = s.charAt(i);
        if (c === '"') {
          if (s.charAt(i + 1) === '"') { out += '"'; i += 2; continue; }
          break;
        }
        out += c; i++;
      }
      return out.trim();
    }
    return (s.split(/[;,\t]/)[0] || '').trim();
  }

  var HEADER_RE = /^(الاسم|اسم|الأسماء|أسماء|اسم الطالب|اسم الطالبة|أسماء الطلاب|الطلاب|name|names|full name|student|student name|nombre|estudiante|alumno)$/i;
  function dropHeader(list) {
    if (!list.length) return list;
    var first = String(list[0] || '').replace(/^\uFEFF/, '').trim();
    if (HEADER_RE.test(first)) return list.slice(1);
    return list;
  }

  function parseCsv(text) {
    var list = String(text || '').split(/\r?\n/).map(firstCell).filter(Boolean);
    return dropHeader(list);
  }

  function parseFile(file) {
    var name = (file.name || '').toLowerCase();
    if (/\.xlsx$/.test(name)) {
      return parseXlsx(file).catch(function (e) {
        var m = String(e && e.message || '');
        if (m === 'zip-bad' || m === 'zip-local-bad') throw new Error('الملف تالف أو ليس ملف إكسل بصيغة .xlsx');
        if (m === 'no-sheet') throw new Error('الملف لا يحتوي على ورقة بيانات يمكن قراءتها');
        if (m === 'no-inflate') throw new Error('هذا المتصفح لا يدعم قراءة ملفات إكسل؛ استخدم ملفًا نصيًا أو CSV');
        throw e;
      });
    }
    if (/\.xls$/.test(name)) {
      return Promise.reject(new Error('صيغة Excel القديمة (.xls) غير مدعومة. افتح الملف في Excel واحفظه بصيغة .xlsx أو .csv'));
    }
    return file.text().then(function (t) {
      return dropHeader(String(t || '').split(/\r?\n/).map(firstCell).filter(Boolean));
    });
  }

  window.XlsxLite = { parseFile: parseFile, parseCsv: parseCsv };
})();
