/* تطبيق شهادات التقدير — إعدادات محفوظة، معاينة حية، توليد بالجملة */
(function () {
  var STORE_KEY = 'shahadatayn.certs.v1';
  var PRESET_KEY = 'shahadatayn.certs.presets.v1';
  var DEFAULT_KEY = 'shahadatayn.certs.defaults.v1';

  var LANGS = {
    ar: {
      dir: 'rtl', htmlLang: 'ar',
      title: 'شهادة شكر وتقدير',
      intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالب/ـة:',
      body: 'قد أتم سماع سورة الفاتحة من المعلم عبر الفيديوهات والصوتيات ثم قرأها على المعلم/ة وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصيه بقراءة تفسيرها وتدبر معانيها وتصحيحها لإخوانه المسلمين.',
      closing: 'نسأل الله أن يبارك في علمه وعمله وأن ينفع به ويرزقه إتقان كتابه.',
      brandSub: 'برنامج تصحيح الفاتحة',
      issuer: 'شهادة صادرة من منصة تصحيح الفاتحة - برنامج بداية المقرئ',
      sigRole: 'المعلم',
      labels: { student: 'اسم الطالب/ـة', teacher: 'اسم المعلم', hijri: 'التاريخ الهجري', greg: 'التاريخ الميلادي' },
      note: 'اتجاه الشهادة من اليمين إلى اليسار، وتُطبَّق نصوص عربية جاهزة قابلة للتعديل.',
      variants: {
        m: { title: 'شهادة شكر وتقدير', intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالب:', body: 'قد أتم سماع سورة الفاتحة من {teacher} عبر الفيديوهات والصوتيات، ثم عرضها على {teacher} وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصي الطالب بقراءة تفسيرها وتدبر معانيها وتصحيحها لإخوانه المسلمين.', closing: 'نسأل الله أن يبارك في علمه وعمله وأن ينفع به ويرزقه إتقان كتابه.', brandSub: 'برنامج تصحيح الفاتحة', issuer: 'شهادة صادرة من منصة تصحيح الفاتحة - برنامج بداية المقرئ' },
        f: { title: 'شهادة شكر وتقدير', intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالبة:', body: 'قد أتمت سماع سورة الفاتحة من {teacher} عبر الفيديوهات والصوتيات، ثم عرضتها على {teacher} وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصي الطالبة بقراءة تفسيرها وتدبر معانيها وتصحيحها لأخواتها المسلمات.', closing: 'نسأل الله أن يبارك في علمها وعملها وأن ينفع بها ويرزقها إتقان كتابه.', brandSub: 'برنامج تصحيح الفاتحة', issuer: 'شهادة صادرة من منصة تصحيح الفاتحة - برنامج بداية المقرئ' },
        mixed: { title: 'شهادة شكر وتقدير', intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالب/الطالبة:', body: 'قد أتم سماع سورة الفاتحة من المعلم/المعلمة عبر الفيديوهات والصوتيات، ثم عرضها على المعلم/المعلمة وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصي الطالب/الطالبة بقراءة تفسيرها وتدبر معانيها وتصحيحها لإخوانه/أخواته المسلمين.', closing: 'نسأل الله أن يبارك في علمهم وعملهم وأن ينفع بهم ويرزقهم إتقان كتابه.', brandSub: 'برنامج تصحيح الفاتحة', issuer: 'شهادة صادرة من منصة تصحيح الفاتحة - برنامج بداية المقرئ' }
      }
    },
    en: {
      dir: 'ltr', htmlLang: 'en',
      title: 'Certificate of Thanks and Appreciation',
      intro: 'The administration of the Al-Fatihah Recitation Program certifies that the student:',
      body: 'has completed listening to Surah Al-Fatihah from the teacher through videos and audio recordings, then presented it to the teacher, and it was corrected and perfected with complete mastery, by the praise and grace of Allah. We advise them to read its tafsir, reflect on its meanings, and correct it for their fellow Muslims.',
      closing: 'We ask Allah to bless their knowledge and deeds, benefit others through them, and grant them mastery of His Book.',
      brandSub: 'Al-Fatihah Recitation Program',
      issuer: "A certificate issued by the Al-Fatihah Recitation Platform - Bidayat Al-Muqri' Program",
      sigRole: 'Teacher',
      labels: { student: 'Student', teacher: 'Teacher', hijri: 'Hijri Date', greg: 'Gregorian Date' },
      note: 'اتجاه الشهادة من اليسار إلى اليمين، وتُطبَّق نصوص إنجليزية جاهزة قابلة للتعديل، بخط لاتيني مخصص.',
      variants: {
        m: { title: 'Certificate of Thanks and Appreciation', intro: 'The administration of the Al-Fatihah Recitation Program certifies that the student:', body: 'has completed listening to Surah Al-Fatihah from {teacher} through videos and audio recordings, then presented it to {teacher}, and it was corrected and perfected with complete mastery, by the praise and grace of Allah. We advise them to read its tafsir, reflect on its meanings, and correct it for their fellow Muslims.', closing: 'We ask Allah to bless their knowledge and deeds, benefit others through them, and grant them mastery of His Book.', brandSub: 'Al-Fatihah Recitation Program', issuer: "A certificate issued by the Al-Fatihah Recitation Platform - Bidayat Al-Muqri' Program" },
        f: { title: 'Certificate of Thanks and Appreciation', intro: 'The administration of the Al-Fatihah Recitation Program certifies that the student:', body: 'has completed listening to Surah Al-Fatihah from {teacher} through videos and audio recordings, then presented it to {teacher}, and it was corrected and perfected with complete mastery, by the praise and grace of Allah. We advise them to read its tafsir, reflect on its meanings, and correct it for their fellow Muslims.', closing: 'We ask Allah to bless their knowledge and deeds, benefit others through them, and grant them mastery of His Book.', brandSub: 'Al-Fatihah Recitation Program', issuer: "A certificate issued by the Al-Fatihah Recitation Platform - Bidayat Al-Muqri' Program" },
        mixed: { title: 'Certificate of Thanks and Appreciation', intro: 'The administration of the Al-Fatihah Recitation Program certifies that the student:', body: 'has completed listening to Surah Al-Fatihah from {teacher} through videos and audio recordings, then presented it to {teacher}, and it was corrected and perfected with complete mastery, by the praise and grace of Allah. We advise them to read its tafsir, reflect on its meanings, and correct it for their fellow Muslims.', closing: 'We ask Allah to bless their knowledge and deeds, benefit others through them, and grant them mastery of His Book.', brandSub: 'Al-Fatihah Recitation Program', issuer: "A certificate issued by the Al-Fatihah Recitation Platform - Bidayat Al-Muqri' Program" }
      }
    },
    es: {
      dir: 'ltr', htmlLang: 'es',
      title: 'Certificado de Agradecimiento y Reconocimiento',
      intro: 'La administración del Programa de Recitación de Al-Fátiha certifica que el estudiante:',
      body: 'ha completado la escucha de la sura Al-Fátiha del maestro mediante vídeos y audios, luego la presentó ante el maestro y fue corregida y perfeccionada con total dominio, por la alabanza y gracia de Allah. Le recomendamos leer su tafsir, reflexionar sobre sus significados y corregirla para sus hermanos musulmanes.',
      closing: 'Pedimos a Allah que bendiga su conocimiento y sus obras, que beneficie a otros a través de él y le conceda el dominio de Su Libro.',
      brandSub: 'Programa de Recitación de Al-Fátiha',
      issuer: "Certificado emitido por la plataforma de Recitación de Al-Fátiha - programa Bidayat Al-Muqri'",
      sigRole: 'Maestro',
      labels: { student: 'Estudiante', teacher: 'Maestro', hijri: 'Fecha Hijri', greg: 'Fecha Gregoriana' },
      note: 'اتجاه الشهادة من اليسار إلى اليمين، وتُطبَّق نصوص إسبانية جاهزة قابلة للتعديل، بخط لاتيني مخصص.',
      variants: {
        m: { title: 'Certificado de Agradecimiento y Reconocimiento', intro: 'La administración del Programa de Recitación de Al-Fátiha certifica que el estudiante:', body: 'ha completado la escucha de la sura Al-Fátiha {teacher} mediante vídeos y audios, luego la presentó {teacher2} y fue corregida y perfeccionada con total dominio, por la alabanza y gracia de Allah. Le recomendamos leer su tafsir, reflexionar sobre sus significados y corregirla para sus hermanos musulmanes.', closing: 'Pedimos a Allah que bendiga su conocimiento y sus obras, que beneficie a otros a través de él y le conceda el dominio de Su Libro.', brandSub: 'Programa de Recitación de Al-Fátiha', issuer: "Certificado emitido por la plataforma de Recitación de Al-Fátiha - programa Bidayat Al-Muqri'" },
        f: { title: 'Certificado de Agradecimiento y Reconocimiento', intro: 'La administración del Programa de Recitación de Al-Fátiha certifica que la estudiante:', body: 'ha completado la escucha de la sura Al-Fátiha {teacher} mediante vídeos y audios, luego la presentó {teacher2} y fue corregida y perfeccionada con total dominio, por la alabanza y gracia de Allah. Le recomendamos leer su tafsir, reflexionar sobre sus significados y corregirla para sus hermanas musulmanas.', closing: 'Pedimos a Allah que bendiga su conocimiento y sus obras, que beneficie a otros a través de ella y le conceda el dominio de Su Libro.', brandSub: 'Programa de Recitación de Al-Fátiha', issuer: "Certificado emitido por la plataforma de Recitación de Al-Fátiha - programa Bidayat Al-Muqri'" },
        mixed: { title: 'Certificado de Agradecimiento y Reconocimiento', intro: 'La administración del Programa de Recitación de Al-Fátiha certifica que el/la estudiante:', body: 'ha completado la escucha de la sura Al-Fátiha {teacher} mediante vídeos y audios, luego la presentó {teacher2} y fue corregida y perfeccionada con total dominio, por la alabanza y gracia de Allah. Le recomendamos leer su tafsir, reflexionar sobre sus significados y corregirla para sus hermanos y hermanas musulmanes.', closing: 'Pedimos a Allah que bendiga su conocimiento y sus obras, que beneficie a otros a través de él y le conceda el dominio de Su Libro.', brandSub: 'Programa de Recitación de Al-Fátiha', issuer: "Certificado emitido por la plataforma de Recitación de Al-Fátiha - programa Bidayat Al-Muqri'" }
      }
    }
  };

  var TEACHER_WORDS = {
    ar: { m: { t: 'المعلم', r: 'المعلم' }, f: { t: 'المعلمة', r: 'المعلمة' } },
    en: { m: { t: 'the teacher', r: 'Teacher' }, f: { t: 'the teacher', r: 'Teacher' } },
    es: { m: { t: 'del maestro', t2: 'ante el maestro', r: 'Maestro' }, f: { t: 'de la maestra', t2: 'ante la maestra', r: 'Maestra' } }
  };
  function fillTeacher(txt, code, tg) {
    var W = (TEACHER_WORDS[code] || TEACHER_WORDS.ar)[tg === 'f' ? 'f' : 'm'];
    if (!txt) return txt;
    return String(txt).split('{teacher2}').join(W.t2 || W.t).split('{teacher}').join(W.t);
  }
  /* كلمة «المعلم» على الشهادة تتبع الوضع: طالب ← المعلم، طالبة ← المعلمة، مختلط ← المزدوج.
     وفي وضع الطالب/الطالبة تفضل تتبع مفتاح جنس المعلم لو المستخدم غيّره بنفسه. */
  function teacherRole(code, tg, gender) {
    var g = gender || 'm';
    if (g === 'mixed') {
      if (code === 'es') return 'Maestro/Maestra';
      if (code === 'en') return 'Teacher';
      return 'المعلم/المعلمة';
    }
    var W = (TEACHER_WORDS[code] || TEACHER_WORDS.ar)[tg === 'f' ? 'f' : 'm'];
    return W.r;
  }
  /* تسميات جدول الشهادة تتبع الوضع كذلك */
  function certLabels(code, gender, teacherGender) {
    var g = gender || 'm';
    var L = LANGS[code] || LANGS.ar;
    var base = L.labels || LANGS.ar.labels;
    if (code === 'en') {
      return { student: 'Student', teacher: 'Teacher', hijri: base.hijri, greg: base.greg };
    }
    if (code === 'es') {
      return {
        student: g === 'mixed' ? 'El/La Estudiante' : 'Estudiante',
        teacher: teacherRole('es', teacherGender, g),
        hijri: base.hijri, greg: base.greg
      };
    }
    return {
      student: g === 'f' ? 'اسم الطالبة' : (g === 'mixed' ? 'اسم الطالب/الطالبة' : 'اسم الطالب'),
      teacher: 'اسم ' + teacherRole('ar', teacherGender, g),
      hijri: base.hijri, greg: base.greg
    };
  }
  function langTexts(code, gender, teacherGender) {
    var L = LANGS[code] || LANGS.ar;
    var V = (L.variants && L.variants[gender || 'm']) || L;
    var tg = teacherGender || 'm';
    return {
      title: V.title,
      intro: fillTeacher(V.intro, code, tg),
      body: fillTeacher(V.body, code, tg),
      closing: V.closing,
      brandSub: V.brandSub,
      issuer: V.issuer,
      sigRole: teacherRole(code, tg, gender)
    };
  }

  var DEFAULTS = {
    lang: 'ar',
    texts: null,
    datesCustom: false,
    orientation: 'landscape',
    students: '',
    teacher: '',
    title: 'شهادة شكر وتقدير',
    intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالب/الطالبة:',
    body: 'قد أتم سماع سورة الفاتحة من المعلم/المعلمة عبر الفيديوهات والصوتيات، ثم عرضها على المعلم/المعلمة وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصي الطالب/الطالبة بقراءة تفسيرها وتدبر معانيها وتصحيحها لإخوانه/أخواته المسلمين.',
    closing: 'نسأل الله أن يبارك في علمهم وعملهم وأن ينفع بهم ويرزقهم إتقان كتابه.',
    issuer: 'شهادة صادرة من منصة تصحيح الفاتحة - برنامج بداية المقرئ',
    showIssuer: true,
    topMode: 'drawn',
    medallionStyle: 'square',
    medallionScale: 1,
    medallionColor: '',
    medallionL1: '',
    medallionL2: '',
    medallionAlign: 'center',
    medallionOffset: 0,
    medallionData: '',
    showBadge: true,
    badgeStyle: 'ornate',
    badgeColor: '',
    badgeScale: 1,
    badgeAlign: 'center',
    badgeOffset: 0,
    badgeData: '',
    fontTitle: '',
    fontName: '',
    fontIntro: '',
    fontBody: '',
    fontClosing: '',
    lineGap: 1,
    titleColor: '',
    bodyColor: '',
    gender: 'm',
    teacherGender: 'm',
    showLogo: true,
    logoScale: 1,
    logoData: '',
    showLogoRight: true,
    logoRightScale: 1,
    logoRightData: '',
    showLogoLeft: true,
    logoLeftScale: 1,
    logoLeftData: '',
    showSeal: true,
    sealScale: 1,
    sealStyle: 'tashihimg',
    sealData: '',
    sealColor: '',
    sealL1: '',
    sealL2: '',
    sealL3: '',
    showSig: true,
    sigData: '',
    sigRole: 'المعلم',
    showDates: true,
    hijri: '',
    greg: '',
    showTable: true,
    showPattern: true,
    showBrand: true,
    brandSub: 'برنامج تصحيح الفاتحة',
    theme: 'royal',
    frame: 'classic',
    font: 'cairo',
    format: 'jpg',
    textVersion: 3
  };

  /* نصوص الإصدار السابق — تُستخدم مرة واحدة لترقية النص المحفوظ عند المستخدم
     من غير ما نلمس أي تعديل يدوي عمله بنفسه */
  var OLD_VARIANTS = {
    m: {
      intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالب:',
      body: 'قد أتم سماع سورة الفاتحة من {teacher} عبر الفيديوهات والصوتيات ثم قرأها على {teacher} وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصيه بقراءة تفسيرها وتدبر معانيها وتصحيحها لإخوانه المسلمين.',
      closing: 'نسأل الله أن يبارك في علمه وعمله وأن ينفع به ويرزقه إتقان كتابه.'
    },
    f: {
      intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالبة:',
      body: 'قد أتمت سماع سورة الفاتحة من {teacher} عبر الفيديوهات والصوتيات ثم قرأتها على {teacher} وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصيها بقراءة تفسيرها وتدبر معانيها وتصحيحها لأخواتها المسلمات.',
      closing: 'نسأل الله أن يبارك في علمها وعملها وأن ينفع بها ويرزقها إتقان كتابه.'
    },
    mixed: {
      intro: 'تشهد إدارة برنامج تصحيح الفاتحة بأن الطالب/الطالبة:',
      body: 'قد أتم سماع سورة الفاتحة من {teacher} عبر الفيديوهات والصوتيات ثم قرأها على {teacher} وتم تصحيحها وإتقانها إتقانًا تامًّا بحمد الله وفضله، ونوصي الطالب/الطالبة بقراءة تفسيرها وتدبر معانيها وتصحيحها لإخوانه/أخواته المسلمين.',
      closing: 'نسأل الله أن يبارك في علمه/علمها وعمله/عملها وأن ينفع به/بها ويرزقه/يرزقها إتقان كتابه.'
    }
  };
  var TEXT_VERSION = 3;
  /* نصوص وسيطة اتصلحت بعد ملاحظة حسام: «ويرزقه» ← «ويرزقهم» في المختلط */
  var OLD_EXTRA_CLOSING = ['نسأل الله أن يبارك في علمهم وعملهم وأن ينفع بهم ويرزقه إتقان كتابه.'];

  function migrateDefaultTexts() {
    if (state.textVersion === TEXT_VERSION) return;
    var g = (state.gender === 'f' || state.gender === 'mixed') ? state.gender : 'm';
    var old = OLD_VARIANTS[g] || OLD_VARIANTS.m;
    var fresh = langTexts('ar', g, state.teacherGender || 'm');
    var src = state.texts && state.texts.ar;
    ['intro', 'body', 'closing'].forEach(function (k) {
      if (old[k] == null) return;
      var olds = [old[k], fillTeacher(old[k], 'ar', 'm'), fillTeacher(old[k], 'ar', 'f')];
      if (k === 'closing') olds = olds.concat(OLD_EXTRA_CLOSING);
      var cur = (src && src[k] != null) ? src[k] : state[k];
      if (olds.indexOf(cur) >= 0) {
        state[k] = fresh[k];
        if (src) src[k] = fresh[k];
      }
    });
    state.textVersion = TEXT_VERSION;
    save();
  }

  var state = Object.assign({}, DEFAULTS);
  var presets = [];
  var savedDefaults = null;
  var images = { logo: null, seal: null, sig: null, logoRight: null, logoLeft: null, badge: null, medallion: null };
  var defaultLogo = null;
  var defaultLogos = {};
  var defaultCorner = { right: null, left: null };
  var defaultSeal = null;
  var previewCanvas = document.getElementById('preview');
  var busy = false;

  /* ---------- أدوات ---------- */
  function $(id) { return document.getElementById(id); }
  function debounce(fn, ms) {
    var t;
    return function () { clearTimeout(t); var a = arguments; t = setTimeout(function () { fn.apply(null, a); }, ms); };
  }
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(function () { el.classList.add('show'); });
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (e) {
      /* الحجم أكبر من المتاح: نبلّغ المستخدم بدل ما الإعدادات تضيع في صمت */
      if (!save._warned) { save._warned = true; toast('المساحة المتاحة في المتصفح امتلأت، فلم تُحفظ الإعدادات الأخيرة. جرّب حذف صور الشعارات المرفوعة أو استخدام «إعادة ضبط».'); }
    }
  }
  var saveSoon = debounce(save, 350);
  var MAX_IMAGE_BYTES = 5 * 1024 * 1024;
  var MAX_NAMES_FILE_BYTES = 8 * 1024 * 1024;
  var NAMES_WARN_AT = 1000;
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var d0 = localStorage.getItem(DEFAULT_KEY);
      if (d0) savedDefaults = JSON.parse(d0) || null;
      state = Object.assign({}, DEFAULTS, savedDefaults || {});
      if (raw) {
        var saved = JSON.parse(raw) || {};
        state = Object.assign(state, saved);
        /* ترقية: من حفظ إعداداته قبل وجود خيار نوع الشارة، تُفتح له الشارة المرسومة افتراضيًا */
        if (!Object.prototype.hasOwnProperty.call(saved, 'topMode')) {
          state.topMode = 'drawn';
          state.showLogo = true;
        }
      }
      var p = localStorage.getItem(PRESET_KEY);
      if (p) presets = JSON.parse(p) || [];
      var d = localStorage.getItem(DEFAULT_KEY);
      if (d) savedDefaults = JSON.parse(d) || null;
    } catch (e) { }
  }
  function savePresets() {
    try { localStorage.setItem(PRESET_KEY, JSON.stringify(presets)); } catch (e) { }
  }

  /* ---------- التواريخ ---------- */
  function todayDates(lang) {
    lang = lang || 'ar';
    var now = new Date();
    var hijri = '';
    var hijriLocale = lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura-nu-latn' : (lang === 'es' ? 'es-ES-u-ca-islamic-umalqura-nu-latn' : 'en-GB-u-ca-islamic-umalqura-nu-latn');
    try {
      var parts = new Intl.DateTimeFormat(hijriLocale, {
        day: 'numeric', month: 'long', year: 'numeric'
      }).formatToParts(now);
      var d = '', m = '', y = '';
      parts.forEach(function (p) {
        if (p.type === 'day') d = p.value;
        if (p.type === 'month') m = p.value;
        if (p.type === 'year') y = p.value.replace(/[^\d]/g, '');
      });
      if (lang !== 'ar' && m) m = m.charAt(0).toUpperCase() + m.slice(1);
      hijri = d + ' ' + m + ' ' + y + (lang === 'ar' ? ' هـ' : (lang === 'es' ? ' H.' : ' AH'));
    } catch (e) { hijri = ''; }
    var gregLocale = lang === 'ar' ? 'ar-EG-u-nu-latn' : (lang === 'es' ? 'es-ES-u-nu-latn' : 'en-GB-u-nu-latn');
    var greg = now.toLocaleDateString(gregLocale, { day: 'numeric', month: 'long', year: 'numeric' }) + (lang === 'ar' ? ' م' : '');
    return { hijri: hijri, greg: greg };
  }

  /* ---------- الصور ---------- */
  function loadImage(src) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () { res(img); };
      img.onerror = rej;
      img.src = src;
    });
  }
  function fileToDataURL(file) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(r.result); };
      r.onerror = rej;
      r.readAsDataURL(file);
    });
  }

  /* ---------- الأسماء ---------- */
  function names() {
    return state.students.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function arNum(n) {
    var d = '٠١٢٣٤٥٦٧٨٩';
    return String(n).replace(/\d/g, function (x) { return d.charAt(Number(x)); });
  }

  /* ---------- نصوص الشارة ---------- */
  function medallionLabels() {
    var base = (Cert.MEDALLION_LABELS && (Cert.MEDALLION_LABELS[state.lang] || Cert.MEDALLION_LABELS.ar)) || { l1: 'شهادة', l2: 'تقدير' };
    return {
      l1: (state.medallionL1 || '').trim() || base.l1,
      l2: (state.medallionL2 || '').trim() || base.l2
    };
  }

  /* ---------- نصوص الختم ---------- */
  function sealLabels() {
    var base = state.sealStyle === 'tashih' ? Cert.SEAL_LABELS.tashih : (Cert.SEAL_LABELS[state.lang] || Cert.SEAL_LABELS.ar);
    return {
      l1: (state.sealL1 || '').trim() || base.l1,
      l2: (state.sealL2 || '').trim() || base.l2,
      l3: (state.sealL3 || '').trim() || base.l3
    };
  }

  /* ---------- بناء خيارات الرسم ---------- */
  function certOptions(studentName, scaleHint) {
    var L = LANGS[state.lang] || LANGS.ar;
    return {
      lang: state.lang,
      dir: L.dir,
      tableLabels: certLabels(state.lang, state.gender, state.teacherGender),
      dateLabels: { hijri: L.labels.hijri, greg: L.labels.greg },
      orientation: state.orientation,
      theme: Cert.themeOf(state.theme),
      frame: state.frame,
      font: state.font,
      title: state.title,
      intro: state.intro,
      body: state.body,
      closing: state.closing,
      student: studentName,
      teacher: state.teacher,
      sigRole: state.sigRole,
      hijri: state.hijri,
      greg: state.greg,
      showLogo: !!state.showLogo && state.topMode !== 'drawn',
      logoScale: state.logoScale,
      showSeal: state.showSeal,
      sealScale: state.sealScale,
      sealStyle: state.sealStyle,
      sealColor: state.sealColor,
      showMedallion: !!state.showLogo && state.topMode === 'drawn',
      medallionStyle: state.medallionStyle,
      medallionScale: state.medallionScale,
      medallionColor: state.medallionColor,
      medallionAlign: state.medallionAlign,
      medallionOffset: state.medallionOffset,
      medallionLabels: medallionLabels(),
      showBadge: state.showBadge,
      badgeStyle: state.badgeStyle,
      badgeColor: state.badgeColor,
      badgeScale: state.badgeScale,
      badgeAlign: state.badgeAlign,
      badgeOffset: state.badgeOffset,
      fontTitle: state.fontTitle,
      fontName: state.fontName,
      fontIntro: state.fontIntro,
      fontBody: state.fontBody,
      fontClosing: state.fontClosing,
      lineGap: state.lineGap,
      titleColor: state.titleColor,
      bodyColor: state.bodyColor,
      showSig: state.showSig,
      showDates: state.showDates,
      showTable: state.showTable,
      showPattern: state.showPattern,
      showBrand: state.showBrand,
      brandSub: state.brandSub,
      showIssuer: state.showIssuer,
      issuer: state.issuer,
      logoRightScale: state.logoRightScale,
      logoLeftScale: state.logoLeftScale,
      sealLabels: sealLabels(),
      images: {
        logo: (state.showLogo && state.topMode !== 'drawn') ? images.logo : null,
        seal: state.sealData ? images.seal : (state.sealStyle === 'tashihimg' ? defaultSeal : null),
        sig: images.sig,
        badge: state.showBadge ? images.badge : null,
        logoRight: state.showLogoRight ? images.logoRight : null,
        logoLeft: state.showLogoLeft ? images.logoLeft : null,
        medallion: (state.showLogo && state.topMode === 'drawn' && state.medallionData) ? images.medallion : null
      }
    };
  }

  /* ---------- المعاينة ---------- */
  var lastRender = null;
  function renderPreview() {
    var list = names();
    /* الاسم التجريبي في المعاينة يتبع الوضع كذلك، من غير أي شرطة في وضع طالب أو طالبة */
    var sample = list[0] || certLabels(state.lang, state.gender, state.teacherGender).student;
    var res = Cert.render(previewCanvas, certOptions(sample));
    lastRender = res;
    $('previewBadge').textContent = state.orientation === 'portrait' ? 'طولية' : 'عرضية';
    $('studentsCount').textContent = arNum(list.length) + ' اسم';
    var note = $('statusNote');
    if (note && !busy) {
      var hasWarn = !!(res && res.warnings && res.warnings.length);
      if (hasWarn) {
        note.textContent = 'تنبيه: النص أطول من مساحة الشهادة، فتم تصغيره لأقصى درجة. اختصر نص الإنجاز أو الختام ليبقى التنسيق مرتاحًا.';
        note.dataset.kind = 'overflow';
      } else if (note.dataset.kind === 'overflow' || note.dataset.kind === 'done') {
        /* رسالة قديمة لم تعد صحيحة بعد تغيير التصميم أو النص */
        note.textContent = '';
        note.dataset.kind = '';
      }
    }
    return res;
  }
  var renderPreviewSoon = debounce(renderPreview, 60);

  /* ---------- التحميل ---------- */
  function safeName(s) {
    return String(s).replace(/[\\/:*?"<>|\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'شهادة';
  }
  function ext() { return state.format === 'jpg' ? 'jpg' : 'png'; }
  function canvasToBlob(canvas) {
    var mime = state.format === 'jpg' ? 'image/jpeg' : 'image/png';
    var q = state.format === 'jpg' ? 0.95 : undefined;
    return new Promise(function (res) { canvas.toBlob(function (b) { res(b); }, mime, q); });
  }
  function blobToU8(blob) {
    return blob.arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }
  function download(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function stamp() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function setNote(text) {
    var note = $('statusNote');
    if (!note) return;
    note.textContent = text || '';
    note.dataset.kind = text ? 'done' : '';
  }

  function progressUI(show, ratio, text) {
    var wrap = $('progress');
    wrap.hidden = !show;
    $('progressBar').style.width = Math.round((ratio || 0) * 100) + '%';
    $('progressTxt').textContent = text || '';
  }

  async function buildOne(studentName) {
    var c = document.createElement('canvas');
    Cert.render(c, certOptions(studentName));
    var blob = await canvasToBlob(c);
    return blob;
  }

  async function buildPdf(studentName) {
    var c = document.createElement('canvas');
    Cert.render(c, certOptions(studentName));
    return PdfLite.fromCanvas(c, state.orientation);
  }

  async function downloadPdf() {
    if (busy) return;
    busy = true;
    try {
      var list = names();
      var name = list[0] || 'نموذج';
      var blob = await buildPdf(name);
      download(blob, safeName('شهادة - ' + name) + '.pdf');
      setNote('تم تجهيز الشهادة بصيغة PDF.');
    } catch (e) {
      toast('تعذّر تجهيز ملف PDF: ' + e.message);
    } finally {
      busy = false;
    }
  }

  async function downloadAllZipPdf() {
    var list = names();
    if (!list.length) { toast('أضف أسماء الطلاب أولًا'); return; }
    if (busy) return;
    busy = true;
    var files = [];
    try {
      for (var i = 0; i < list.length; i++) {
        progressUI(true, (i + 1) / list.length, 'جارٍ توليد ملف PDF رقم ' + arNum(i + 1) + ' من ' + arNum(list.length));
        var blob = await buildPdf(list[i]);
        files.push({ name: safeName('شهادة - ' + list[i]) + '.pdf', data: new Uint8Array(await blob.arrayBuffer()) });
        await new Promise(function (r) { setTimeout(r, 0); });
      }
      progressUI(true, 1, 'جارٍ تجميع الملف المضغوط…');
      var zip = await MiniZip.createAsync(files);
      download(zip, 'شهادات-إنجاز-' + stamp() + '-pdf.zip');
      setNote('تم تجهيز ' + arNum(list.length) + ' شهادة بصيغة PDF في ملف مضغوط.');
      toast('تم تنزيل ' + arNum(list.length) + ' ملف PDF');
    } catch (e) {
      toast('حدثت مشكلة أثناء التوليد: ' + e.message);
    } finally {
      busy = false;
      setTimeout(function () { progressUI(false); }, 900);
    }
  }

  async function downloadAllZip() {
    var list = names();
    if (!list.length) { toast('أضف أسماء الطلاب أولًا'); return; }
    if (busy) return;
    busy = true;
    var files = [];
    try {
      for (var i = 0; i < list.length; i++) {
        progressUI(true, (i + 1) / list.length, 'جارٍ توليد ' + arNum(i + 1) + ' من ' + arNum(list.length));
        var blob = await buildOne(list[i]);
        var u8 = await blobToU8(blob);
        files.push({ name: safeName('شهادة - ' + list[i]) + '.' + ext(), data: u8 });
        await new Promise(function (r) { setTimeout(r, 0); });
      }
      progressUI(true, 1, 'جارٍ تجميع الملف المضغوط…');
      var zip = await MiniZip.createAsync(files);
      download(zip, 'شهادات-إنجاز-' + stamp() + '.zip');
      setNote('تم تجهيز ' + arNum(list.length) + ' شهادة في ملف مضغوط.');
      toast('تم تنزيل ' + arNum(list.length) + ' شهادة');
    } catch (e) {
      toast('حدثت مشكلة أثناء التوليد: ' + e.message);
    } finally {
      busy = false;
      setTimeout(function () { progressUI(false); }, 900);
    }
  }

  async function downloadSequential() {
    var list = names();
    if (!list.length) { toast('أضف أسماء الطلاب أولًا'); return; }
    if (busy) return;
    busy = true;
    try {
      for (var i = 0; i < list.length; i++) {
        progressUI(true, (i + 1) / list.length, 'جارٍ تنزيل ' + arNum(i + 1) + ' من ' + arNum(list.length));
        var blob = await buildOne(list[i]);
        download(blob, safeName('شهادة - ' + list[i]) + '.' + ext());
        await new Promise(function (r) { setTimeout(r, 500); });
      }
      setNote('تم تنزيل ' + arNum(list.length) + ' شهادة واحدة تلو الأخرى.');
    } catch (e) {
      toast('حدثت مشكلة أثناء التنزيل: ' + e.message);
    } finally {
      busy = false;
      setTimeout(function () { progressUI(false); }, 900);
    }
  }

  async function downloadCurrent() {
    if (busy) return;
    busy = true;
    try {
      var list = names();
      var name = list[0] || 'نموذج';
      var blob = await buildOne(name);
      if (!blob) throw new Error('الصورة لم تُنشأ');
      download(blob, safeName('شهادة - ' + name) + '.' + ext());
      setNote('تم تجهيز صورة الشهادة.');
    } catch (e) {
      toast('تعذّر تجهيز الصورة: ' + e.message);
    } finally {
      busy = false;
    }
  }

  /* ---------- ربط الواجهة ---------- */
  var TEXT_KEYS = ['title', 'intro', 'body', 'closing', 'brandSub', 'issuer', 'sigRole'];
  function currentTexts() {
    if (!state.texts) state.texts = {};
    if (!state.texts[state.lang]) state.texts[state.lang] = langTexts(state.lang, state.gender, state.teacherGender);
    return state.texts[state.lang];
  }
  function applyLang() {
    var t = currentTexts();
    TEXT_KEYS.forEach(function (k) {
      if (t[k] != null) state[k] = t[k];
      var el = $(k); if (el) el.value = t[k] == null ? '' : t[k];
    });
  }
  function bindText(id, key, transform) {
    var el = $(id);
    if (!el) return;
    el.value = state[key] == null ? '' : state[key];
    el.addEventListener('input', function () {
      var v = transform ? transform(el.value) : el.value;
      state[key] = v;
      if (TEXT_KEYS.indexOf(key) >= 0) currentTexts()[key] = v;
      if (key === 'hijri' || key === 'greg') state.datesCustom = true;
      saveSoon(); renderPreviewSoon();
    });
  }
  function bindCheck(id, key) {
    var el = $(id);
    if (!el) return;
    el.checked = !!state[key];
    el.addEventListener('change', function () {
      state[key] = el.checked; saveSoon(); renderPreviewSoon();
    });
  }

  function buildThemeGrid() {
    var g = $('themeGrid');
    g.innerHTML = '';
    Cert.THEMES.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sw' + (state.theme === t.id ? ' is-on' : '');
      b.dataset.id = t.id;
      b.title = t.name;
      b.innerHTML = '<i style="background:linear-gradient(135deg,' + t.ink + ' 0%,' + t.ink + ' 55%,' + t.accent + ' 55%,' + t.accent2 + ' 100%)"></i><span>' + t.name + '</span>';
      b.addEventListener('click', function () {
        state.theme = t.id; save();
        Array.prototype.forEach.call(g.children, function (c) { c.classList.toggle('is-on', c.dataset.id === t.id); });
        buildFrameGrid(); buildSealGrid();
        renderPreview();
      });
      g.appendChild(b);
    });
  }

  function frameThumb(id, t) {
    var ink = t.ink, ac = t.accent;
    var head = '<svg width="46" height="30" viewBox="0 0 46 30" fill="none">';
    var body = '';
    if (id === 'minimal') body = '<rect x="3" y="3" width="40" height="24" rx="2" stroke="' + ac + '" stroke-width="1"/>';
    else if (id === 'double') body = '<rect x="2" y="2" width="42" height="26" rx="2" stroke="' + ac + '" stroke-width="1.6"/><rect x="6" y="6" width="34" height="18" rx="1" stroke="' + ac + '" stroke-width="1"/>';
    else if (id === 'ornate') body = '<rect x="2" y="2" width="42" height="26" rx="2" stroke="' + ink + '" stroke-width="2"/><path d="M4 10 Q8 6 12 4 M34 4 Q38 6 42 10 M42 20 Q38 24 34 26 M12 26 Q8 24 4 20" stroke="' + ac + '" stroke-width="1"/>';
    else if (id === 'ribbon') body = '<rect x="2" y="2" width="42" height="26" rx="2" stroke="' + ac + '" stroke-width="1.4"/><rect x="2" y="2" width="42" height="6" fill="' + ink + '"/>';
    else if (id === 'geometric') body = '<rect x="2" y="2" width="42" height="26" rx="2" stroke="' + ink + '" stroke-width="1.6"/>' +
      [8, 16, 24, 32, 40].map(function (x) { return '<rect x="' + (x - 1.4) + '" y="4.6" width="2.8" height="2.8" transform="rotate(45 ' + x + ' 6)" fill="' + ac + '"/>'; }).join('');
    else if (id === 'elegant') body = '<rect x="2" y="2" width="42" height="26" rx="2" stroke="' + ink + '" stroke-opacity=".35" stroke-width=".8"/><path d="M3 12 L3 3 L12 3 M34 3 L43 3 L43 12 M43 18 L43 27 L34 27 M12 27 L3 27 L3 18" stroke="' + ac + '" stroke-width="2" stroke-linecap="round"/>';
    else if (id === 'royal') body = '<rect x="2" y="2" width="42" height="26" rx="2" stroke="' + ink + '" stroke-width="3"/><rect x="5.5" y="5.5" width="35" height="19" rx="1" stroke="' + ac + '" stroke-width="1"/><circle cx="5.5" cy="5.5" r="2.4" fill="' + ac + '"/><circle cx="40.5" cy="5.5" r="2.4" fill="' + ac + '"/><circle cx="5.5" cy="24.5" r="2.4" fill="' + ac + '"/><circle cx="40.5" cy="24.5" r="2.4" fill="' + ac + '"/>';
    else body = '<rect x="2" y="2" width="42" height="26" rx="2" stroke="' + ink + '" stroke-width="2.4"/><rect x="6" y="6" width="34" height="18" rx="1" stroke="' + ac + '" stroke-width="1"/>';
    return head + body + '</svg>';
  }

  function buildMedallionGrid() {
    var g = $('medallionGrid');
    if (!g) return;
    g.innerHTML = '';
    var t = Cert.themeOf(state.theme);
    Cert.MEDALLIONS.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fr' + (state.medallionStyle === s.id ? ' is-on' : '');
      b.dataset.id = s.id;
      var c = document.createElement('canvas');
      c.width = 84; c.height = 84;
      var c2 = c.getContext('2d');
      c2.fillStyle = '#fff'; c2.fillRect(0, 0, 84, 84);
      try { Cert.drawMedallion(c2, 42, 42, 60, 62, t, s.id, Cert.MEDALLION_LABELS.ar, { body: "'Cairo', sans-serif" }, 0.5, ''); } catch (e) { }
      b.appendChild(c);
      var sp = document.createElement('span');
      sp.textContent = s.name;
      b.appendChild(sp);
      b.addEventListener('click', function () {
        state.medallionStyle = s.id; state.medallionData = ''; images.medallion = null;
        save(); buildMedallionGrid(); renderPreview();
      });
      g.appendChild(b);
    });
  }

  function buildBadgeGrid() {
    var g = $('badgeGrid');
    if (!g) return;
    g.innerHTML = '';
    var t = Cert.themeOf(state.theme);
    Cert.BADGES.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fr' + (state.badgeStyle === s.id ? ' is-on' : '');
      var c = document.createElement('canvas');
      c.width = 96; c.height = 48;
      var c2 = c.getContext('2d');
      c2.fillStyle = '#fff'; c2.fillRect(0, 0, 96, 48);
      try { Cert.drawBadge(c2, 48, 24, 84, 30, t, s.id, 'شكر', { title: "'Cairo', sans-serif", weight: 700 }, 0.42); } catch (e) { }
      b.appendChild(c);
      var sp = document.createElement('span');
      sp.textContent = s.name;
      b.appendChild(sp);
      b.addEventListener('click', function () {
        state.badgeStyle = s.id; state.badgeData = ''; images.badge = null;
        save(); buildBadgeGrid(); renderPreview();
      });
      g.appendChild(b);
    });
  }

  function buildSealGrid() {
    var g = $('sealGrid');
    if (!g) return;
    g.innerHTML = '';
    var t = Cert.themeOf(state.theme);
    Cert.SEALS.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fr' + (state.sealStyle === s.id ? ' is-on' : '');
      var c = document.createElement('canvas');
      c.width = 64; c.height = 64;
      var c2 = c.getContext('2d');
      c2.fillStyle = '#fff'; c2.fillRect(0, 0, 64, 64);
      if (s.id === 'tashihimg' && defaultSeal) {
        var sc2 = Math.min(56 / defaultSeal.width, 56 / defaultSeal.height);
        var w2 = defaultSeal.width * sc2, h2 = defaultSeal.height * sc2;
        c2.drawImage(defaultSeal, (64 - w2) / 2, (64 - h2) / 2, w2, h2);
      } else {
        try { Cert.drawSeal(c2, 32, 32, 25, t, s.id); } catch (e) { }
      }
      b.appendChild(c);
      var sp = document.createElement('span');
      sp.textContent = s.name;
      b.appendChild(sp);
      b.addEventListener('click', function () {
        state.sealStyle = s.id; save(); buildSealGrid(); renderPreview();
      });
      g.appendChild(b);
    });
  }

  function buildFrameGrid() {
    var g = $('frameGrid');
    g.innerHTML = '';
    Cert.FRAMES.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fr' + (state.frame === f.id ? ' is-on' : '');
      b.dataset.id = f.id;
      var t = Cert.themeOf(state.theme);
      b.innerHTML = frameThumb(f.id, t) + '<span>' + f.name + '</span>';
      b.addEventListener('click', function () {
        state.frame = f.id; save();
        Array.prototype.forEach.call(g.children, function (c) { c.classList.toggle('is-on', c.dataset.id === f.id); });
        renderPreview();
      });
      g.appendChild(b);
    });
  }

  function renderPresets() {
    var box = $('presetList');
    box.innerHTML = '';
    if (!presets.length) {
      var p = document.createElement('span');
      p.className = 'note';
      p.textContent = 'لم تُحفظ أي تصميمات بعد.';
      box.appendChild(p);
      return;
    }
    presets.forEach(function (pr, idx) {
      var chip = document.createElement('span');
      chip.className = 'chip';
      var label = document.createElement('span');
      label.textContent = pr.name;
      label.style.cursor = 'pointer';
      label.addEventListener('click', function () {
        var keepStudents = state.students, keepTeacher = state.teacher;
        state = Object.assign({}, DEFAULTS, pr.settings, { students: keepStudents, teacher: keepTeacher });
        syncUI(); save(); renderPreview();
        toast('تم تطبيق التصميم: ' + pr.name);
      });
      var del = document.createElement('button');
      del.type = 'button';
      del.innerHTML = '×';
      del.title = 'حذف';
      del.addEventListener('click', function () {
        presets.splice(idx, 1); savePresets(); renderPresets();
      });
      chip.appendChild(label); chip.appendChild(del);
      box.appendChild(chip);
    });
  }

  function syncUI() {
    $('orientSeg').querySelectorAll('.seg-btn').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.val === state.orientation);
    });
    var L = LANGS[state.lang] || LANGS.ar;
    $('langSeg').querySelectorAll('.seg-btn').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.val === state.lang);
    });
    if ($('genderSeg')) {
      $('genderSeg').querySelectorAll('.seg-btn').forEach(function (b) {
        b.classList.toggle('is-on', b.dataset.val === (state.gender || 'm'));
      });
    }
    if ($('teacherGenderSeg')) {
      $('teacherGenderSeg').querySelectorAll('.seg-btn').forEach(function (b) {
        b.classList.toggle('is-on', b.dataset.val === (state.teacherGender || 'm'));
      });
    }
    var dn = $('dirNote');
    if (dn) dn.textContent = L.note;
    var sh = $('studentsHead');
    if (sh) {
      var g1 = state.gender || 'm';
      sh.textContent = g1 === 'f' ? '٢. أسماء الطالبات' : (g1 === 'mixed' ? '٢. أسماء الطلاب والطالبات' : '٢. أسماء الطلاب');
    }
    var tl = $('teacherLblTxt');
    if (tl) {
      var g0 = state.gender || 'm';
      tl.textContent = g0 === 'mixed'
        ? 'اسم المعلم/المعلمة'
        : (state.teacherGender === 'f' ? 'اسم المعلمة' : 'اسم المعلم');
    }
    var fs = $('fontSel');
    if (fs) { fs.disabled = state.lang !== 'ar'; fs.style.opacity = state.lang === 'ar' ? '1' : '.55'; }
    ['students', 'teacher', 'title', 'intro', 'body', 'closing', 'sigRole', 'hijri', 'greg', 'brandSub', 'issuer', 'sealL1', 'sealL2', 'sealL3', 'medallionL1', 'medallionL2'].forEach(function (k) {
      var el = $(k); if (el) el.value = state[k] == null ? '' : state[k];
    });
    ['showLogo', 'showSeal', 'showSig', 'showDates', 'showTable', 'showPattern', 'showBrand', 'showIssuer', 'showLogoRight', 'showLogoLeft', 'showBadge', 'showMedallion'].forEach(function (k) {
      var el = $(k); if (el) el.checked = !!state[k];
    });
    $('logoSize').value = Math.round(state.logoScale * 100);
    $('logoSizeVal').textContent = arNum(Math.round(state.logoScale * 100)) + '٪';
    if ($('topModeSeg')) {
      $('topModeSeg').querySelectorAll('.seg-btn').forEach(function (b) {
        b.classList.toggle('is-on', b.dataset.val === (state.topMode || 'drawn'));
      });
      var lp = $('logoPane'), dp = $('drawnPane');
      if (lp) lp.hidden = (state.topMode === 'drawn');
      if (dp) dp.hidden = (state.topMode !== 'drawn');
    }
    if ($('medallionSize')) {
      $('medallionSize').value = Math.round(state.medallionScale * 100);
      $('medallionSizeVal').textContent = arNum(Math.round(state.medallionScale * 100)) + '٪';
      $('medallionOffset').value = state.medallionOffset || 0;
      $('medallionAlign').value = state.medallionAlign || 'center';
      buildMedallionGrid();
    }
    if ($('badgeSize')) {
      $('badgeSize').value = Math.round(state.badgeScale * 100);
      $('badgeSizeVal').textContent = arNum(Math.round(state.badgeScale * 100)) + '٪';
      $('badgeOffset').value = state.badgeOffset || 0;
      $('badgeAlign').value = state.badgeAlign || 'center';
    }
    if ($('logoRightSize')) {
      $('logoRightSize').value = Math.round(state.logoRightScale * 100);
      $('logoRightSizeVal').textContent = arNum(Math.round(state.logoRightScale * 100)) + '٪';
      $('logoLeftSize').value = Math.round(state.logoLeftScale * 100);
      $('logoLeftSizeVal').textContent = arNum(Math.round(state.logoLeftScale * 100)) + '٪';
    }
    buildSealGrid();
    $('sealSize').value = Math.round(state.sealScale * 100);
    $('sealSizeVal').textContent = arNum(Math.round(state.sealScale * 100)) + '٪';
    $('fontSel').value = state.font;
    $('formatSel').value = state.format || 'png';
    /* القيم اللي مش محفوظة في الحالة ترجع للون الثيم، والمنزلقات ترجع لقيمتها الحقيقية */
    var th = Cert.themeOf(state.theme);
    if ($('lineGap')) {
      var lg = Math.round((state.lineGap || 1) * 100);
      $('lineGap').value = lg;
      $('lineGapVal').textContent = arNum(lg) + '٪';
    }
    if ($('titleColor')) $('titleColor').value = state.titleColor || th.ink;
    if ($('bodyColor')) $('bodyColor').value = state.bodyColor || th.ink;
    if ($('sealColor')) $('sealColor').value = state.sealColor || '#2b2d8f';
    if ($('medallionColor')) $('medallionColor').value = state.medallionColor || th.accent;
    if ($('badgeColor')) $('badgeColor').value = state.badgeColor || th.accent;
    buildThemeGrid();
    buildFrameGrid();
    renderPresets();
  }

  function pickFile(input, onData) {
    /* تربط الملف بالمعالج فقط. فتح نافذة الملفات مسؤولية زر الرفع نفسه. */
    input.onchange = function () {
      var f = input.files && input.files[0];
      input.value = '';
      if (!f) return;
      if (f.size > MAX_IMAGE_BYTES) { toast('حجم الصورة أكبر من ٥ ميجابايت. اختر صورة أصغر.'); return; }
      fileToDataURL(f).then(onData).catch(function () { toast('تعذّر قراءة الصورة. جرّب صيغة أخرى مثل PNG أو JPG.'); });
    };
  }

  function initUI() {
    $('langSeg').addEventListener('click', function (e) {
      var b = e.target.closest('.seg-btn');
      if (!b) return;
      state.lang = b.dataset.val;
      if (!state.texts) state.texts = {};
      if (!state.texts[state.lang]) state.texts[state.lang] = langTexts(state.lang, state.gender, state.teacherGender);
      if (!state.datesCustom) {
        var d = todayDates(state.lang);
        state.hijri = d.hijri; state.greg = d.greg;
        $('hijri').value = d.hijri; $('greg').value = d.greg;
      }
      applyLang();
      if (!state.logoData) images.logo = defaultLogos[state.lang] || defaultLogo;
      save(); syncUI(); renderPreview();
    });

    $('orientSeg').addEventListener('click', function (e) {
      var b = e.target.closest('.seg-btn');
      if (!b) return;
      state.orientation = b.dataset.val; save(); syncUI(); renderPreview();
    });

    bindText('students', 'students');
    bindText('teacher', 'teacher');
    bindText('title', 'title');
    bindText('intro', 'intro');
    bindText('body', 'body');
    bindText('closing', 'closing');
    bindText('sigRole', 'sigRole');
    bindText('hijri', 'hijri');
    bindText('greg', 'greg');
    bindText('brandSub', 'brandSub');
    bindText('issuer', 'issuer');
    bindText('sealL1', 'sealL1');
    bindText('sealL2', 'sealL2');
    bindText('sealL3', 'sealL3');

    bindCheck('showLogo', 'showLogo');
    bindCheck('showSeal', 'showSeal');
    bindCheck('showSig', 'showSig');
    bindCheck('showDates', 'showDates');
    bindCheck('showTable', 'showTable');
    bindCheck('showPattern', 'showPattern');
    bindCheck('showBrand', 'showBrand');
    bindCheck('showIssuer', 'showIssuer');
    bindCheck('showLogoRight', 'showLogoRight');
    bindCheck('showLogoLeft', 'showLogoLeft');

    $('logoSize').addEventListener('input', function () {
      state.logoScale = this.value / 100;
      $('logoSizeVal').textContent = arNum(this.value) + '٪';
      saveSoon(); renderPreviewSoon();
    });
    $('sealSize').addEventListener('input', function () {
      state.sealScale = this.value / 100;
      $('sealSizeVal').textContent = arNum(this.value) + '٪';
      saveSoon(); renderPreviewSoon();
    });
    $('logoSmaller').addEventListener('click', function () { setLogoScale(state.logoScale - 0.1); });
    $('logoBigger').addEventListener('click', function () { setLogoScale(state.logoScale + 0.1); });
    if ($('topModeSeg')) {
      $('topModeSeg').addEventListener('click', function (e) {
        var b = e.target.closest('.seg-btn');
        if (!b) return;
        state.topMode = b.dataset.val;
        save(); syncUI(); renderPreview();
      });
    }
    if ($('medallionGrid')) {
      bindText('medallionL1', 'medallionL1');
      bindText('medallionL2', 'medallionL2');
      $('medallionSize').addEventListener('input', function () {
        state.medallionScale = this.value / 100;
        $('medallionSizeVal').textContent = arNum(this.value) + '٪';
        saveSoon(); renderPreviewSoon();
      });
      $('medallionOffset').addEventListener('input', function () {
        state.medallionOffset = Number(this.value);
        saveSoon(); renderPreviewSoon();
      });
      $('medallionAlign').addEventListener('change', function () {
        state.medallionAlign = this.value; save(); renderPreview();
      });
      $('medallionColor').addEventListener('input', function () {
        state.medallionColor = this.value; saveSoon(); renderPreviewSoon();
      });
      $('medallionColorReset').addEventListener('click', function () {
        state.medallionColor = ''; $('medallionColor').value = Cert.themeOf(state.theme).accent; save(); renderPreview();
      });
      $('medallionUploadBtn').addEventListener('click', function () { $('medallionFile').click(); });
      pickFile($('medallionFile'), function (data) {
        state.medallionData = data; state.showMedallion = true;
        if ($('showMedallion')) $('showMedallion').checked = true;
        loadImage(data).then(function (img) { images.medallion = img; save(); renderPreview(); });
      });
      $('medallionDeleteBtn').addEventListener('click', function () {
        state.medallionData = ''; images.medallion = null; save(); renderPreview(); toast('تم حذف صورة الشارة المرفوعة');
      });
      buildMedallionGrid();
    }

    if ($('badgeGrid')) {
      bindCheck('showBadge', 'showBadge');
      $('badgeSize').addEventListener('input', function () {
        state.badgeScale = this.value / 100;
        $('badgeSizeVal').textContent = arNum(this.value) + '٪';
        saveSoon(); renderPreviewSoon();
      });
      $('badgeOffset').addEventListener('input', function () {
        state.badgeOffset = Number(this.value);
        saveSoon(); renderPreviewSoon();
      });
      $('badgeAlign').addEventListener('change', function () {
        state.badgeAlign = this.value; save(); renderPreview();
      });
      $('badgeColor').addEventListener('input', function () {
        state.badgeColor = this.value; saveSoon(); renderPreviewSoon();
      });
      $('badgeColorReset').addEventListener('click', function () {
        state.badgeColor = ''; $('badgeColor').value = Cert.themeOf(state.theme).accent; save(); renderPreview();
      });
      $('badgeUploadBtn').addEventListener('click', function () { $('badgeFile').click(); });
      pickFile($('badgeFile'), function (data) {
        state.badgeData = data; state.showBadge = true;
        if ($('showBadge')) $('showBadge').checked = true;
        loadImage(data).then(function (img) { images.badge = img; save(); renderPreview(); });
      });
      $('badgeDeleteBtn').addEventListener('click', function () {
        state.badgeData = ''; images.badge = null; save(); renderPreview(); toast('تم حذف الإطار المرفوع');
      });
      buildBadgeGrid();
    }

    if ($('sealColor')) {
      $('sealColor').addEventListener('input', function () {
        state.sealColor = this.value; saveSoon(); renderPreviewSoon();
      });
      $('sealColorReset').addEventListener('click', function () {
        state.sealColor = ''; $('sealColor').value = '#2b2d8f'; save(); renderPreview();
      });
      $('sealDeleteBtn').addEventListener('click', function () {
        state.sealData = ''; images.seal = null;
        if (state.sealStyle !== 'tashihimg') { state.sealStyle = 'tashihimg'; buildSealGrid(); }
        save(); renderPreview(); toast('تم حذف الختم المرفوع والرجوع للافتراضي');
      });
      $('logoRightDelete').addEventListener('click', function () {
        state.logoRightData = ''; images.logoRight = defaultCorner.right; save(); renderPreview(); toast('تم الرجوع لشعار اليمين الافتراضي');
      });
      $('logoLeftDelete').addEventListener('click', function () {
        state.logoLeftData = ''; images.logoLeft = defaultCorner.left; save(); renderPreview(); toast('تم الرجوع لشعار الشمال الافتراضي');
      });
    }

    $('sealSmaller').addEventListener('click', function () { setSealScale(state.sealScale - 0.1); });
    $('sealBigger').addEventListener('click', function () { setSealScale(state.sealScale + 0.1); });

    function setLogoScale(v) {
      state.logoScale = Math.min(2.2, Math.max(0.4, Math.round(v * 10) / 10));
      $('logoSize').value = Math.round(state.logoScale * 100);
      $('logoSizeVal').textContent = arNum(Math.round(state.logoScale * 100)) + '٪';
      save(); renderPreview();
    }
    function setSealScale(v) {
      state.sealScale = Math.min(2, Math.max(0.5, Math.round(v * 10) / 10));
      buildSealGrid();
    $('sealSize').value = Math.round(state.sealScale * 100);
      $('sealSizeVal').textContent = arNum(Math.round(state.sealScale * 100)) + '٪';
      save(); renderPreview();
    }

    pickFile($('logoFile'), function (data) {
      state.logoData = data; state.showLogo = true; $('showLogo').checked = true;
      loadImage(data).then(function (img) { images.logo = img; save(); renderPreview(); });
    });
    pickFile($('sealFile'), function (data) {
      state.sealData = data; state.showSeal = true; $('showSeal').checked = true;
      loadImage(data).then(function (img) { images.seal = img; save(); renderPreview(); });
    });
    pickFile($('sigFile'), function (data) {
      state.sigData = data; state.showSig = true; $('showSig').checked = true;
      loadImage(data).then(function (img) { images.sig = img; save(); renderPreview(); });
    });
    $('logoUploadBtn').addEventListener('click', function () { $('logoFile').click(); });
    $('sealUploadBtn').addEventListener('click', function () { $('sealFile').click(); });
    $('sigUploadBtn').addEventListener('click', function () { $('sigFile').click(); });

    if ($('logoRightSize')) {
      $('logoRightSize').addEventListener('input', function () {
        state.logoRightScale = this.value / 100;
        $('logoRightSizeVal').textContent = arNum(this.value) + '٪';
        saveSoon(); renderPreviewSoon();
      });
      $('logoLeftSize').addEventListener('input', function () {
        state.logoLeftScale = this.value / 100;
        $('logoLeftSizeVal').textContent = arNum(this.value) + '٪';
        saveSoon(); renderPreviewSoon();
      });
      $('logoRightSmaller').addEventListener('click', function () { setCornerScale('right', state.logoRightScale - 0.1); });
      $('logoRightBigger').addEventListener('click', function () { setCornerScale('right', state.logoRightScale + 0.1); });
      $('logoLeftSmaller').addEventListener('click', function () { setCornerScale('left', state.logoLeftScale - 0.1); });
      $('logoLeftBigger').addEventListener('click', function () { setCornerScale('left', state.logoLeftScale + 0.1); });
      pickFile($('logoRightFile'), function (data) {
        state.logoRightData = data; state.showLogoRight = true;
        if ($('showLogoRight')) $('showLogoRight').checked = true;
        loadImage(data).then(function (img) { images.logoRight = img; save(); renderPreview(); });
      });
      pickFile($('logoLeftFile'), function (data) {
        state.logoLeftData = data; state.showLogoLeft = true;
        if ($('showLogoLeft')) $('showLogoLeft').checked = true;
        loadImage(data).then(function (img) { images.logoLeft = img; save(); renderPreview(); });
      });
      $('logoRightUploadBtn').addEventListener('click', function () { $('logoRightFile').click(); });
      $('logoLeftUploadBtn').addEventListener('click', function () { $('logoLeftFile').click(); });
    }

    function setCornerScale(side, v) {
      v = Math.min(2.4, Math.max(0.4, Math.round(v * 10) / 10));
      if (side === 'right') {
        state.logoRightScale = v;
        $('logoRightSize').value = Math.round(v * 100);
        $('logoRightSizeVal').textContent = arNum(Math.round(v * 100)) + '٪';
      } else {
        state.logoLeftScale = v;
        $('logoLeftSize').value = Math.round(v * 100);
        $('logoLeftSizeVal').textContent = arNum(Math.round(v * 100)) + '٪';
      }
      save(); renderPreview();
    }

    if ($('genderSeg')) {
      $('genderSeg').querySelectorAll('.seg-btn').forEach(function (b) {
        b.addEventListener('click', function () { switchGender(b.dataset.val); });
      });
    }

    if ($('teacherGenderSeg')) {
      $('teacherGenderSeg').querySelectorAll('.seg-btn').forEach(function (b) {
        b.addEventListener('click', function () { switchTeacherGender(b.dataset.val); });
      });
    }

    function switchTeacherGender(g) {
      if (g === state.teacherGender) return;
      var prev = langTexts(state.lang, state.gender, state.teacherGender);
      state.teacherGender = g;
      var next = langTexts(state.lang, state.gender, g);
      TEXT_KEYS.forEach(function (k) {
        if (next[k] == null) return;
        if ((state[k] || '') === (prev[k] || '')) {
          state[k] = next[k];
          var el = $(k); if (el) el.value = next[k];
        }
      });
      if (state.texts) state.texts[state.lang] = null;
      syncUI(); save(); renderPreview();
    }

    function switchGender(g) {
      if (g === state.gender) return;
      var prev = langTexts(state.lang, state.gender, state.teacherGender);
      state.gender = g;
      /* جنس المعلم يتبع الوضع افتراضيًا: طالبة ← معلمة، طالب ← معلم، والمختلط يفضل زي ما هو */
      if (g === 'f') state.teacherGender = 'f';
      else if (g === 'm') state.teacherGender = 'm';
      var next = langTexts(state.lang, g, state.teacherGender);
      TEXT_KEYS.forEach(function (k) {
        if (next[k] == null) return;
        if ((state[k] || '') === (prev[k] || '')) {
          state[k] = next[k];
          var el = $(k); if (el) el.value = next[k];
        }
      });
      if (state.texts) state.texts[state.lang] = null;
      syncUI(); save(); renderPreview();
    }

    if ($('lineGap')) {
      $('lineGap').addEventListener('input', function () {
        state.lineGap = Number(this.value) / 100;
        $('lineGapVal').textContent = arNum(this.value) + '٪';
        saveSoon(); renderPreviewSoon();
      });
      $('titleColor').addEventListener('input', function () { state.titleColor = this.value; saveSoon(); renderPreviewSoon(); });
      $('bodyColor').addEventListener('input', function () { state.bodyColor = this.value; saveSoon(); renderPreviewSoon(); });
      $('titleColorReset').addEventListener('click', function () { state.titleColor = ''; $('titleColor').value = Cert.themeOf(state.theme).ink; save(); renderPreview(); });
      $('bodyColorReset').addEventListener('click', function () { state.bodyColor = ''; $('bodyColor').value = Cert.themeOf(state.theme).ink; save(); renderPreview(); });
    }

    ['fontTitle', 'fontName', 'fontIntro', 'fontBody', 'fontClosing'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('change', function () { state[id] = this.value; save(); renderPreview(); });
    });

    $('fontSel').addEventListener('change', function () {
      state.font = this.value; save(); renderPreview();
    });
    $('formatSel').addEventListener('change', function () {
      state.format = this.value; save();
    });

    $('btnToday').addEventListener('click', function () {
      var d = todayDates(state.lang);
      state.hijri = d.hijri; state.greg = d.greg;
      $('hijri').value = d.hijri; $('greg').value = d.greg;
      save(); renderPreview(); toast('تم تحديث التاريخ');
    });

    $('btnSavePreset').addEventListener('click', function () {
      var name = $('presetName').value.trim();
      if (!name) { toast('اكتب اسمًا للتصميم أولًا'); return; }
      var settings = Object.assign({}, state);
      delete settings.students; delete settings.teacher;
      var existing = presets.filter(function (p) { return p.name === name; })[0];
      if (existing) existing.settings = settings;
      else presets.push({ name: name, settings: settings });
      savePresets(); renderPresets();
      $('presetName').value = '';
      toast('تم حفظ التصميم: ' + name);
    });

    $('btnOne').addEventListener('click', downloadCurrent);
    $('btnPdf').addEventListener('click', downloadPdf);
    $('btnZipPdf').addEventListener('click', downloadAllZipPdf);
    $('btnZip').addEventListener('click', downloadAllZip);
    $('btnSeq').addEventListener('click', downloadSequential);

    $('btnSettings').addEventListener('click', function () {
      var el = document.getElementById('controls');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.remove('flash');
        void el.offsetWidth;
        el.classList.add('flash');
      }
    });

    $('btnSaveDefaults').addEventListener('click', function () {
      var snap = Object.assign({}, state);
      delete snap.students;
      try {
        localStorage.setItem(DEFAULT_KEY, JSON.stringify(snap));
        /* نسخة مستقلة: من غيرها تفضل الإعدادات الافتراضية مربوطة بالحالة الحالية وتتغيّر معاها */
        savedDefaults = JSON.parse(JSON.stringify(snap));
        toast('تم الحفظ كإعدادات افتراضية دائمة');
      } catch (e) { toast('تعذّر الحفظ: مساحة المتصفح ممتلئة'); }
    });

    $('btnReset').addEventListener('click', function () {
      var keepStudents = state.students, keepTeacher = state.teacher;
      var keepLang = state.lang;
      state = Object.assign({}, DEFAULTS, savedDefaults || {}, { students: keepStudents, teacher: keepTeacher, lang: keepLang });
      /* النصوص المخصصة ترجع لافتراضيها، إلا لو المستخدم حفظ إعدادات افتراضية فيها نصوصه */
      state.texts = (savedDefaults && savedDefaults.texts) ? JSON.parse(JSON.stringify(savedDefaults.texts)) : null;
      if (!state.texts || !state.texts[keepLang]) {
        if (!state.texts) state.texts = {};
        state.texts[keepLang] = null;
      }
      applyLang();
      images.logo = defaultLogos[state.lang] || defaultLogo;
      images.seal = state.sealData ? images.seal : (state.sealStyle === 'tashihimg' ? defaultSeal : null);
      images.badge = null;
      images.medallion = state.medallionData ? images.medallion : null;
      images.logoRight = defaultCorner.right;
      images.logoLeft = defaultCorner.left;
      if (state.logoRightData) loadImage(state.logoRightData).then(function (im) { images.logoRight = im; renderPreview(); }).catch(function () { });
      if (state.logoLeftData) loadImage(state.logoLeftData).then(function (im) { images.logoLeft = im; renderPreview(); }).catch(function () { });
      images.seal = state.sealData ? images.seal : null;
      images.sig = state.sigData ? images.sig : null;
      if (state.logoData) loadImage(state.logoData).then(function (im) { images.logo = im; renderPreview(); }).catch(function () { });
      var d = todayDates(state.lang); state.hijri = d.hijri; state.greg = d.greg;
      save(); syncUI(); renderPreview(); toast('تمت العودة إلى الإعدادات الافتراضية');
    });

    /* رفع ملف الأسماء */
    $('btnUpload').addEventListener('click', function () { $('fileInput').click(); });
    $('fileInput').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var note = $('uploadNote');
      note.hidden = false;
      if (f.size > MAX_NAMES_FILE_BYTES) {
        note.textContent = 'حجم الملف أكبر من ٨ ميجابايت. قسّم الأسماء على ملفات أصغر.';
        this.value = '';
        return;
      }
      note.textContent = 'جارٍ قراءة الملف…';
      XlsxLite.parseFile(f).then(function (list) {
        if (!list.length) { note.textContent = 'لا توجد أسماء في هذا الملف.'; return; }
        var current = state.students.trim();
        state.students = (current ? current + '\n' : '') + list.join('\n');
        $('students').value = state.students;
        save(); renderPreview();
        note.textContent = 'تمت إضافة ' + arNum(list.length) + ' اسم من الملف «' + f.name + '».';
        if (names().length > NAMES_WARN_AT) {
          note.textContent += ' عندك أكثر من ' + arNum(NAMES_WARN_AT) + ' اسم، وتجهيز الشهادات دفعة واحدة قد يستغرق دقائق.';
        }
      }).catch(function (e) {
        note.textContent = 'تعذّر قراءة الملف: ' + e.message + ' — جرّب ملفًا نصيًا أو ملف CSV.';
      });
      this.value = '';
    });

    /* المعاينة أول ما الخطوط تحمّل */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { renderPreview(); });
    }
  }

  async function boot() {
    load();
    migrateDefaultTexts();
    if (!state.hijri || !state.greg) {
      var d = todayDates(state.lang);
      state.hijri = state.hijri || d.hijri;
      state.greg = state.greg || d.greg;
    }
    try {
      await Promise.race([Promise.all([
        document.fonts.load('700 40px Cairo', 'شهادة'),
        document.fonts.load('400 40px Amiri', 'شهادة'),
        document.fonts.load('600 40px "Reem Kufi"', 'شهادة'),
        document.fonts.load('400 40px "Noto Naskh Arabic"', 'شهادة'),
        document.fonts.load('700 40px Almarai', 'شهادة'),
        document.fonts.load('700 40px Tajawal', 'شهادة'),
        document.fonts.load('600 40px "El Messiri"', 'شهادة'),
        document.fonts.load('700 40px "Aref Ruqaa"', 'شهادة'),
        document.fonts.load('400 40px Rakkas', 'شهادة'),
        document.fonts.load('400 40px Inter', 'Certificate'),
        document.fonts.load('700 40px "Playfair Display"', 'Certificate')
      ]), new Promise(function (res) { setTimeout(res, 1200); })]);
    } catch (e) { }
    defaultCorner.right = await loadImage('assets/logo-tashih.png').catch(function () { return null; });
    defaultCorner.left = await loadImage('assets/logo-bidaya.png').catch(function () { return null; });
    defaultSeal = await loadImage('assets/seal-tashih.png').catch(function () { return null; });
    images.logoRight = defaultCorner.right;
    images.logoLeft = defaultCorner.left;
    if (state.badgeData) images.badge = await loadImage(state.badgeData).catch(function () { return null; });
    if (state.medallionData) images.medallion = await loadImage(state.medallionData).catch(function () { return null; });
    if (state.logoRightData) images.logoRight = await loadImage(state.logoRightData).catch(function () { return defaultCorner.right; });
    if (state.logoLeftData) images.logoLeft = await loadImage(state.logoLeftData).catch(function () { return defaultCorner.left; });
    defaultLogo = await loadImage('assets/logo.png').catch(function () { return null; });
    defaultLogos = { ar: defaultLogo };
    defaultLogos.en = await loadImage('assets/logo-en.png').catch(function () { return defaultLogo; });
    defaultLogos.es = await loadImage('assets/logo-es.png').catch(function () { return defaultLogo; });
    images.logo = defaultLogos[state.lang] || defaultLogo;
    if (state.logoData) {
      images.logo = await loadImage(state.logoData).catch(function () { return defaultLogo; });
    }
    if (state.sealData) images.seal = await loadImage(state.sealData).catch(function () { return null; });
    if (state.sigData) images.sig = await loadImage(state.sigData).catch(function () { return null; });

    initUI();
    if (!state.texts) state.texts = {};
    if (!state.texts[state.lang]) state.texts[state.lang] = langTexts(state.lang, state.gender, state.teacherGender);
    applyLang();
    syncUI();
    renderPreview();
    /* الكشف بعد أول رسم واحد — من غير أي تظبيط مقاسات بعده */
    var brandImg = document.querySelector('.brand-mark');
    if (brandImg && !(brandImg.complete && brandImg.naturalWidth)) {
      await Promise.race([
        new Promise(function (res) { brandImg.addEventListener('load', res); brandImg.addEventListener('error', res); }),
        new Promise(function (res) { setTimeout(res, 400); })
      ]);
    }
    document.documentElement.classList.remove('booting');

    /* اختبارات داخلية: نفس الدوال المستخدمة في الواجهة */
    window.App = {
      state: function () { return state; },
      setState: function (patch) {
        var prevLang = state.lang;
        Object.assign(state, patch);
        if (patch.gender && patch.gender !== state.gender) { state.gender = patch.gender; if (state.texts) state.texts[state.lang] = null; }
        if (patch.teacherGender && patch.teacherGender !== state.teacherGender) { state.teacherGender = patch.teacherGender; if (state.texts) state.texts[state.lang] = null; }
        if (patch.lang && patch.lang !== prevLang) {
          if (!state.logoData && defaultLogos[state.lang]) images.logo = defaultLogos[state.lang];
          if (!state.texts) state.texts = {};
          if (!state.texts[state.lang]) state.texts[state.lang] = langTexts(state.lang, state.gender, state.teacherGender);
          if (!state.datesCustom) { var d = todayDates(state.lang); state.hijri = d.hijri; state.greg = d.greg; }
          applyLang();
        }
        save(); syncUI(); return renderPreview();
      },
      names: names,
      renderPreview: renderPreview,
      buildOne: buildOne,
      buildZip: async function () {
        var list = names(), files = [];
        for (var i = 0; i < list.length; i++) {
          var blob = await buildOne(list[i]);
          files.push({ name: safeName('شهادة - ' + list[i]) + '.' + ext(), data: await blobToU8(blob) });
        }
        return MiniZip.createAsync(files);
      },
      lastRender: function () { return lastRender; },
      themeOf: Cert.themeOf
    };
    document.body.dataset.ready = '1';
  }

  boot();
})();
