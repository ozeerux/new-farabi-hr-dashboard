/*!
 * Ask Aafi · chat panel for the Cream agent pages
 * Lives on <body>, outside #app, so opening it never reloads or redraws the page.
 *
 *   <button data-aafi-ask>Ask Aafi</button>                    opens the panel
 *   <button data-aafi-ask="Who is off on 2 Dec?">…</button>    opens it and asks
 *   AafiChat.open('Is this safe?', { req: 'ETRq7mHsUV' })      asks about one request
 *
 * An answer is one short line plus a card. To add one: write a card in CARDS,
 * then return it from answer(). Demo data, no AI model is connected.
 */
(function () {
  'use strict';
  if (window.AafiChat) return;
  var FACE = 'data:image/webp;base64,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';
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, '') || 'index';
  var isAr = function () { return (document.documentElement.lang || '').slice(0, 2) === 'ar'; };
  var T = function (en, ar) { return isAr() ? ar : en; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var comp = function () { return window.comp || { state: {} }; };
  function avatar(g, seed) {
    const bgs = ['#e6ecf8', '#f6e7dd', '#e2f1ea', '#efe6f6', '#f8efd9', '#e1eef2'];
    const skins = ['#f1c9a5', '#e0a982', '#c98c65', '#a96d4a', '#f4d3b4'];
    const hairs = ['#1d1a18', '#3a2a20', '#2b2623', '#5a3b27'];
    const bg = bgs[seed % bgs.length], sk = skins[(seed * 3) % skins.length], hr = hairs[(seed * 7) % hairs.length];
    const cloth = ['#2f5fd0', '#0f766e', '#7c4ddb', '#c2570c', '#14161c', '#b4345a'][(seed * 5) % 6];
    let top;
    if (g === 'f') {
      const scarf = ['#f4f2ee', '#3a3f4b', '#c9b8e8', '#e8c9d3', '#cfe3d8'][seed % 5];
      top = "<path d='M32 8c-11 0-17 8-17 19v14h34V27C49 16 43 8 32 8z' fill='" + scarf + "'/><ellipse cx='32' cy='30' rx='11' ry='13' fill='" + sk + "'/><path d='M21 26c3-9 19-9 22 0c-5-4-17-4-22 0z' fill='" + scarf + "'/>";
    } else {
      const beard = seed % 2 === 0 ? "<path d='M22 33c2 11 18 11 20 0c-3 5-17 5-20 0z' fill='" + hr + "' opacity='.85'/>" : '';
      top = "<ellipse cx='32' cy='29' rx='11' ry='13' fill='" + sk + "'/>" + beard + "<path d='M20.5 27c-1-12 8-17 15-16c7 1 10 7 8 16c-2-6-5-8-12-8s-9 3-11 8z' fill='" + hr + "'/>";
    }
    const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='" + bg + "'/><path d='M8 64c1-13 11-18 24-18s23 5 24 18z' fill='" + cloth + "'/>" + top + "<circle cx='27.5' cy='30' r='1.2' fill='#2b2623'/><circle cx='36.5' cy='30' r='1.2' fill='#2b2623'/><path d='M29 36c2 1.6 4 1.6 6 0' stroke='#8a4b3a' stroke-width='1.2' fill='none' stroke-linecap='round'/></svg>";
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  var arDays = function (n) { return n < 11 ? 'أيام' : 'يومًا'; };

  // ---------------------------------------------------------------- data
  var P = {
    hamdan: ['Hamdan Ghanem Hamad', 'حمدان غانم حمد', 'm', 3], basim: ['Basim Hamdan Almasri', 'باسم حمدان المصري', 'm', 5],
    mohammed: ['Mohammed Abu Alola', 'محمد أبو العلا', 'm', 6], moustafa: ['Moustafa Elsayed', 'مصطفى السيد', 'm', 7],
    khaled: ['Khaled Alotaibi', 'خالد العتيبي', 'm', 9], sarah: ['Sarah Al-Ghamdi', 'سارة الغامدي', 'f', 13],
    hassan: ['Hassan Elsayed', 'حسن السيد', 'm', 36], amal: ['Amal Nasser', 'أمل ناصر', 'f', 33],
    layla: ['Layla Khalil', 'ليلى خليل', 'f', 18], rana: ['Rana Mansour', 'رنا منصور', 'f', 30],
    huda: ['Huda Al-Zahrani', 'هدى الزهراني', 'f', 27], noura: ['Noura Al-Zahrani', 'نورة الزهراني', 'f', 15], noor: ['Noor Al-Ghamdi', 'نور الغامدي', 'f', 37],
    ahmad: ['Ahmad Al-Mansour', 'أحمد المنصور', 'm', 22], saeed: ['Saeed Al-Mutairi', 'سعيد المطيري', 'm', 21], hassanr: ['Hassan Al-Rashid', 'حسن الراشد', 'm', 24], faisal: ['Faisal Al-Juhani', 'فيصل الجهني', 'm', 23]
  };
  var nm = function (k) { return P[k][isAr() ? 1 : 0]; };
  var pic = function (k, z) { return '<img class="ac-av" alt="" width="' + (z || 36) + '" height="' + (z || 36) + '" src="' + avatar(P[k][2], P[k][3]) + '">'; };
  // Days are counted from Sun 29 Nov 2026 (day 0).
  var D0 = Date.UTC(2026, 10, 29), DAY = 864e5;
  var WD = [['Sun', 'الأحد'], ['Mon', 'الاثنين'], ['Tue', 'الثلاثاء'], ['Wed', 'الأربعاء'], ['Thu', 'الخميس'], ['Fri', 'الجمعة'], ['Sat', 'السبت']];
  var dt = function (n) { return new Date(D0 + n * DAY); };
  var dnum = function (n) { return dt(n).getUTCDate(); };
  var mon = function (n) { return dt(n).getUTCMonth() === 10 ? T('Nov', 'نوفمبر') : T('Dec', 'ديسمبر'); };
  var wday = function (n) { return WD[dt(n).getUTCDay()][isAr() ? 1 : 0]; };
  var dstr = function (n) { return wday(n) + ' ' + dnum(n) + ' ' + mon(n); };
  var weekend = function (n) { var w = dt(n).getUTCDay(); return w === 5 || w === 6; };

  // who, first day, last day, kind, approved, role
  var TSC = ['Technical Services Consultant', 'مستشار خدمات تقنية'], ADM = ['Administration', 'الإدارة'];
  var OFF = [
    ['khaled', 1, 1, ['Excuse, 14:00 – 16:00', 'استئذان، 14:00 – 16:00'], 1, ['Part of the day', 'جزء من اليوم']],
    ['hamdan', 2, 4, ['Sick leave', 'إجازة مرضية'], 0, TSC], ['mohammed', 2, 2, ['Full-day excuse', 'استئذان ليوم كامل'], 0, ADM],
    ['basim', 3, 5, ['Bereavement leave', 'إجازة وفاة'], 0, TSC], ['hamdan', 7, 11, ['Annual leave', 'إجازة سنوية'], 1, TSC],
    ['sarah', 15, 99, ['Maternity leave', 'إجازة أمومة'], 1, ['Until 21 Feb', 'حتى 21 فبراير']]
  ];
  if (page === 'index') OFF = OFF.concat([
    ['ahmad', 14, 18, ['Bereavement leave', 'إجازة وفاة'], 0, ['HR manager', 'مدير الموارد البشرية']], ['saeed', 15, 16, ['Sick leave', 'إجازة مرضية'], 0, ['Team lead', 'قائد فريق']],
    ['faisal', 17, 17, ['Full-day excuse', 'استئذان ليوم كامل'], 0, ['Department head', 'رئيس قسم']]]);
  var offOn = function (n) { return OFF.filter(function (o) { return n >= o[1] && n <= o[2]; }); };

  // Requests that wait on the manager. The Home queue and the Requests page hold different demo requests.
  var OK = 1, NO = 0;
  var HOME = [
    { id: 'CRUy4kfNZA', p: 'ahmad', k: 'review', type: ['Bereavement leave', 'إجازة وفاة'], when: ['13 – 17 Dec', '13 – 17 ديسمبر'], r: [[OK, 'Paid for up to 5 days under policy 4.3', 'مدفوعة حتى 5 أيام وفق السياسة 4.3'], [NO, 'Cover in HR Operations is thin on 14 and 15 Dec', 'التغطية في عمليات الموارد البشرية محدودة يومي 14 و15 ديسمبر']] },
    { id: 'ARKs1igzRC', p: 'saeed', k: 'safe', type: ['Sick leave', 'إجازة مرضية'], when: ['14 – 15 Dec', '14 – 15 ديسمبر'], r: [[OK, 'Within policy and the balance covers it', 'ضمن السياسة والرصيد كافٍ']] },
    { id: 'KQm3xWbT8D', p: 'hassanr', k: 'safe', type: ['Annual leave', 'إجازة سنوية'], when: ['22 – 31 Dec', '22 – 31 ديسمبر'], r: [[OK, 'Within policy and the balance covers it', 'ضمن السياسة والرصيد كافٍ']] },
    { id: 'ETRq7mHsUV', p: 'faisal', k: 'safe', type: ['Full-day excuse', 'استئذان ليوم كامل'], when: ['16 Dec', '16 ديسمبر'], r: [[OK, 'Within the monthly excuse limit', 'ضمن الحد الشهري للاستئذان']] }
  ];
  var REQS = [
    { id: 'CRUy4kfNZA', p: 'basim', k: 'review', type: ['Bereavement leave', 'إجازة وفاة'], when: ['Wed 2 – Fri 4 Dec', 'الأربعاء 2 – الجمعة 4 ديسمبر'], cover: 1,
      r: [[OK, 'Paid for up to 5 days under policy 4.3', 'مدفوعة حتى 5 أيام وفق السياسة 4.3'], [OK, 'Does not use the annual balance', 'لا تُخصم من الرصيد السنوي'], [NO, 'Hamdan, same role, is off 1 – 3 Dec', 'حمدان، بالدور نفسه، غائب 1 – 3 ديسمبر']],
      tip: ['Approve it and arrange cover for 2 and 3 Dec.', 'وافق عليها ورتّب بديلًا ليومي 2 و3 ديسمبر.'] },
    { id: 'ETRq7mHsUV', p: 'mohammed', k: 'safe', type: ['Full-day excuse', 'استئذان ليوم كامل'], when: ['Tue 1 Dec', 'الثلاثاء 1 ديسمبر'],
      r: [[OK, 'First excuse this month, the limit is 2', 'أول استئذان هذا الشهر، والحد 2'], [OK, 'A hospital appointment is an accepted reason', 'موعد المستشفى سبب مقبول'], [OK, 'Administration is fully staffed that day', 'الإدارة مكتملة الكادر في ذلك اليوم']] },
    { id: 'WTa5gYh1Xq', p: 'moustafa', k: 'safe', type: ['Shift swap with Tariq Haddad', 'تبديل مناوبة مع طارق حداد'], when: ['Thu 3 Dec', 'الخميس 3 ديسمبر'],
      r: [[OK, 'Tariq confirmed the swap', 'أكّد طارق التبديل'], [OK, 'Both hold the same skills and licence', 'لدى الاثنين المهارات والترخيص نفسه'], [OK, 'No overtime is added', 'لا تُضاف ساعات إضافية']] }
  ];
  var items = function () { return page === 'index' ? HOME : REQS; };
  var canAct = function () { return page === 'index' || page === 'requests'; };
  var decided = function (id) {
    var st = comp().state || {};
    var v = page === 'index' ? (st.uDone || {})[id] : page === 'requests' ? (st.over || {})[id] : '';
    return v ? String(v).toLowerCase() : '';
  };
  var decide = function (ids, v) {
    var c = comp(), o;
    if (page === 'index') {
      o = Object.assign({}, c.state.uDone || {}); ids.forEach(function (i) { if (v) o[i] = v; else delete o[i]; }); c.setState({ uDone: o });
    } else if (page === 'requests') {
      if (v === 'approved') c.agApproveIds(ids, 'You approved it in the chat with Aafi');
      else if (!v) ids.forEach(function (i) { c.agUndo(i); });
      else { o = Object.assign({}, c.state.over); ids.forEach(function (i) { o[i] = 'Rejected'; }); c.setState({ over: o }); }
    }
  };
  var waiting = function (k) { return items().filter(function (r) { return !decided(r.id) && (!k || r.k === k); }); };

  // Users page
  var DOCS = [['hassan', 36, 9, ['Driving licence', 'رخصة القيادة']], ['mohammed', 4, 12, ['Residency', 'الإقامة']], ['amal', 33, 24, ['Residency', 'الإقامة']]];
  var MISS = [['layla', 18], ['rana', 30]];
  var sent = function (n) { return !!((comp().state || {}).sent || {})[n]; };
  var send = function (ns) { var o = Object.assign({}, comp().state.sent || {}); ns.forEach(function (n) { o[n] = true; }); comp().setState({ sent: o }); };
  var renewed = function () { return !!((comp().state || {}).ag || {}).renew; };

  // ---------------------------------------------------------------- pieces
  var I = { ok: '<path d="M5 12.5l4.4 4.4L19 7.5"/>', no: '<path d="M12 7v6M12 16.8v.2"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>', prev: '<path d="M15 6l-6 6 6 6"/>', next: '<path d="M9 6l6 6-6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    cal: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>', inbox: '<path d="M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5"/>', doc: '<path d="M7 3h8l4 4v14H7zM10 12h6M10 16h6"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.6-7 8-7s8 2 8 7"/>', pay: '<path d="M3 6h18v12H3zM3 10h18"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' };
  var ic = function (k, z) { return '<svg class="ac-i" width="' + (z || 16) + '" height="' + (z || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>'; };
  var chip = function (k, t) { return '<span class="ac-chip ' + k + '">' + esc(t) + '</span>'; };
  var btn = function (act, t, dark) { return '<button type="button" class="ac-btn' + (dark ? ' dark' : '') + '" data-act="' + esc(act) + '">' + esc(t) + '</button>'; };
  var link = function (href, t) { return '<a class="ac-btn" href="' + href + '">' + esc(t) + ic('go', 14) + '</a>'; };
  var head = function (t, r) { return '<div class="ac-h"><b>' + esc(t) + '</b>' + (r || '') + '</div>'; };
  var person = function (k, sub, end, z) { return '<div class="ac-p">' + pic(k, z) + '<div class="ac-pt"><b>' + esc(nm(k)) + '</b><span>' + esc(sub) + '</span></div>' + (end || '') + '</div>'; };
  var steps = function (l) { return '<ol class="ac-steps">' + l.map(function (s) { return '<li class="' + s[0] + '"><i>' + (s[0] === 'done' ? ic('ok', 12) : '') + '</i><b>' + esc(s[1]) + '</b><span>' + esc(s[2] || '') + '</span></li>'; }).join('') + '</ol>'; };
  var cover = function () {
    return '<div class="ac-cov"><div class="ac-dots" aria-hidden="true"><i class="on"></i><i class="need"></i><i></i></div><div><b>' + T('1 of 3 consultants at work', '1 من 3 مستشارين على رأس العمل') + '</b><span>' + T('Technical Services needs at least 2', 'تحتاج الخدمات التقنية إلى 2 على الأقل') + '</span></div></div>';
  };
  var state = function (id) {
    var d = decided(id);
    return '<div class="ac-f"><span class="ac-done ' + d + '">' + ic(d === 'approved' ? 'ok' : 'x', 14) + (d === 'approved' ? T('Approved', 'تمت الموافقة') : T('Rejected', 'تم الرفض')) + '</span>' + btn('undo:' + id, T('Undo', 'تراجع')) + '</div>';
  };

  // ---------------------------------------------------------------- cards (m = the message, m.s = its own state)
  var CARDS = {
    away: function (m) {
      var d = m.s.day, w = Math.floor(d / 7) * 7, l = offOn(d), days = '';
      for (var i = w; i < w + 7; i++) {
        var c = offOn(i).length;
        days += '<button type="button" class="ac-d' + (i === d ? ' on' : '') + (weekend(i) ? ' we' : '') + '" data-act="day:' + i + '" aria-pressed="' + (i === d) + '" aria-label="' + esc(dstr(i) + ', ' + c + T(' off', ' غائب')) + '"><span>' + esc(T(wday(i), wday(i).replace('ال', '').slice(0, 3))) + '</span><b>' + dnum(i) + '</b><em>' + (c || '') + '</em></button>';
      }
      return '<div class="ac-h"><b>' + esc(dstr(d)) + '</b><span class="ac-nav"><button type="button" data-act="day:' + Math.max(0, d - 7) + '"' + (w === 0 ? ' disabled' : '') + ' aria-label="' + T('Previous week', 'الأسبوع السابق') + '">' + ic('prev') + '</button><button type="button" data-act="day:' + Math.min(20, d + 7) + '"' + (w === 14 ? ' disabled' : '') + ' aria-label="' + T('Next week', 'الأسبوع التالي') + '">' + ic('next') + '</button></span></div>' +
        '<div class="ac-week">' + days + '</div>' +
        (l.length ? l.map(function (o) { return person(o[0], o[3][isAr() ? 1 : 0] + ' · ' + o[5][isAr() ? 1 : 0], chip(o[4] ? 'safe' : 'wait', o[4] ? T('Approved', 'معتمدة') : T('Waiting', 'بانتظار الرد'))); }).join('') : '<div class="ac-empty">' + (weekend(d) ? T('It is the weekend, and nobody has leave.', 'عطلة نهاية الأسبوع، ولا توجد إجازات.') : T('Everyone is at work this day.', 'الجميع على رأس العمل في هذا اليوم.')) + '</div>') +
        (d === 3 || d === 4 ? cover() : '');
    },
    request: function (m) {
      var r = items().concat(REQS).filter(function (x) { return x.id === m.s.id; })[0], a = isAr() ? 1 : 0, d = decided(r.id);
      return person(r.p, r.type[a], chip(r.k === 'safe' ? 'safe' : 'rev', r.k === 'safe' ? T('Safe', 'آمن') : T('Your call', 'القرار لك')), 44) +
        '<div class="ac-when">' + ic('cal') + esc(r.when[a]) + '</div>' +
        '<ul class="ac-ch">' + r.r.map(function (x) { return '<li class="' + (x[0] ? 'ok' : 'no') + '"><i>' + ic(x[0] ? 'ok' : 'no', 12) + '</i>' + esc(x[1 + a]) + '</li>'; }).join('') + '</ul>' +
        (r.cover ? cover() : '') + (r.tip && !d ? '<p class="ac-tip"><b>' + T('My suggestion', 'اقتراحي') + '</b>' + esc(r.tip[a]) + '</p>' : '') +
        (d ? state(r.id) : canAct() ? '<div class="ac-f">' + btn('ok:' + r.id, T('Approve', 'موافقة'), 1) + btn('no:' + r.id, T('Reject', 'رفض')) + '</div>' : '<div class="ac-f">' + link('requests.html', T('Open Requests', 'فتح الطلبات')) + '</div>');
    },
    info: function (m) { // a request that needs nothing from the manager
      var tr = function (s) { try { var f = window.__fhI18n; return isAr() && f && f.T ? f.T(s) || s : s; } catch (e) { return s; } };
      return head(tr(m.s.d.sum)) + '<ul class="ac-ch">' + m.s.d.r.map(function (x) { return '<li class="' + (x[0] ? 'ok' : 'no') + '"><i>' + ic(x[0] ? 'ok' : 'no', 12) + '</i>' + esc(tr(x[1])) + '</li>'; }).join('') + '</ul>';
    },
    safe: function (m) {
      var ids = m.s.ids, a = isAr() ? 1 : 0, left = ids.filter(function (i) { return !decided(i); });
      var l = items().filter(function (r) { return ids.indexOf(r.id) > -1; });
      return head(T('Safe to approve', 'آمنة للموافقة'), '<span class="ac-n">' + left.length + '</span>') +
        l.map(function (r) { return person(r.p, r.type[a] + ' · ' + r.when[a], decided(r.id) ? chip('safe', decided(r.id) === 'approved' ? T('Approved', 'تمت الموافقة') : T('Rejected', 'مرفوض')) : canAct() ? btn('ok:' + r.id, T('Approve', 'موافقة')) : ''); }).join('') +
        '<div class="ac-f">' + (!canAct() ? link('requests.html', T('Open Requests', 'فتح الطلبات')) : left.length ? btn('all', left.length === 1 ? T('Approve it', 'الموافقة عليه') : T('Approve all ' + left.length, 'الموافقة على الكل (' + left.length + ')'), 1) : '<span class="ac-done approved">' + ic('ok', 14) + T('All approved', 'تمت الموافقة على الكل') + '</span>') + '</div>';
    },
    docs: function () {
      var a = isAr() ? 1 : 0, here = page === 'users', left = DOCS.filter(function (d) { return !sent(d[1]); });
      return head(T('Expiring in 30 days', 'تنتهي خلال 30 يومًا'), '<span class="ac-n">' + DOCS.length + '</span>') + DOCS.map(function (d) {
        return '<div class="ac-doc">' + person(d[0], d[3][a], here ? (sent(d[1]) ? chip('safe', T('Reminded', 'تم التذكير')) : btn('rem:' + d[1], T('Remind', 'تذكير'))) : '') + '<div class="ac-bar ' + (d[2] < 14 ? 'hot' : '') + '"><i style="width:' + Math.round(d[2] / 30 * 100) + '%"></i></div><small>' + T(d[2] + ' days left', 'بقي ' + d[2] + ' ' + arDays(d[2])) + '</small></div>';
      }).join('') + '<div class="ac-f">' + (!here ? link('users.html', T('Open Users', 'فتح الموظفين')) : left.length > 1 ? btn('remdocs', T('Remind all ' + left.length, 'تذكير الجميع (' + left.length + ')'), 1) : left.length ? '' : '<span class="ac-done approved">' + ic('ok', 14) + T('Everyone is reminded', 'تم تذكير الجميع') + '</span>') + '</div>';
    },
    missing: function () {
      var here = page === 'users';
      return head(T('No emergency contact', 'بلا جهة اتصال للطوارئ'), '<span class="ac-n">2</span>') + MISS.map(function (x) {
        return person(x[0], T('Emergency contact is empty', 'جهة اتصال الطوارئ فارغة'), here ? (sent(x[1]) ? chip('safe', T('Asked', 'تم الطلب')) : btn('rem:' + x[1], T('Ask', 'اطلب'))) : '');
      }).join('') + (here ? '' : '<div class="ac-f">' + link('users.html', T('Open Users', 'فتح الموظفين')) + '</div>');
    },
    probation: function () {
      return head(T('Probation ending', 'انتهاء فترة التجربة')) + [['huda', 5, 98], ['noura', 12, 96]].map(function (x) {
        return '<div class="ac-prob">' + person(x[0], T('Good notes from the manager', 'ملاحظات جيدة من المدير')) + '<div class="ac-two"><div><b>' + x[1] + '</b><span>' + T('days left', arDays(x[1]) + ' متبقية') + '</span></div><div><b>' + x[2] + '%</b><span>' + T('attendance', 'الحضور') + '</span></div></div></div>';
      }).join('');
    },
    onboard: function () {
      return person('noor', T('Clinical Quality Officer', 'مسؤولة جودة سريرية'), '<span class="ac-ring" style="--p:60"><b>3/5</b></span>', 44) + '<ul class="ac-ch">' +
        [[1, 'Account and email', 'الحساب والبريد'], [1, 'ID and licence', 'الهوية والترخيص'], [1, 'Team introduction', 'التعريف بالفريق'], [0, 'Signed contract is missing', 'العقد الموقّع ناقص'], [0, 'Bank details are missing', 'بيانات البنك ناقصة']].map(function (x) { return '<li class="' + (x[0] ? 'ok' : 'no') + '"><i>' + ic(x[0] ? 'ok' : 'no', 12) + '</i>' + T(x[1], x[2]) + '</li>'; }).join('') + '</ul>';
    },
    leave: function () {
      var seg = ''; for (var i = 0; i < 21; i++) seg += '<i' + (i >= 13 ? ' class="exp"' : '') + '></i>';
      return '<div class="ac-big"><b>21</b><span>' + T('annual leave days left', 'يومًا متبقية من الإجازة السنوية') + '</span></div><div class="ac-seg" aria-hidden="true">' + seg + '</div>' +
        '<div class="ac-lg"><span><i></i>' + T('13 you keep', '13 تبقى لك') + '</span><span><i class="exp"></i>' + T('8 expire on 31 Dec', '8 تنتهي في 31 ديسمبر') + '</span></div>' +
        '<div class="ac-best">' + ic('cal') + '<div><b>' + T('Best week: 14 – 18 Dec', 'أفضل أسبوع: 14 – 18 ديسمبر') + '</b><span>' + T('Your team is quietest then', 'فريقك أقل انشغالًا حينها') + '</span></div></div>';
    },
    team: function () {
      return head(T('Leave balances', 'أرصدة الإجازات')) + [['basim', ['Annual', 'سنوية'], 16, 21], ['hamdan', ['Sick', 'مرضية'], 27, 30]].map(function (x) {
        return '<div class="ac-doc">' + person(x[0], x[1][isAr() ? 1 : 0], '<span class="ac-frac"><b>' + x[2] + '</b> / ' + x[3] + '</span>') + '<div class="ac-bar cool"><i style="width:' + Math.round(x[2] / x[3] * 100) + '%"></i></div><small>' + T((x[3] - x[2]) + ' days used', 'استُخدم ' + (x[3] - x[2]) + ' أيام') + '</small></div>';
      }).join('');
    },
    residency: function () {
      var on = renewed();
      return '<div class="ac-big"><b>41</b><span>' + T('days until your residency expires, on 9 Jan 2027', 'يومًا حتى انتهاء إقامتك في 9 يناير 2027') + '</span></div>' +
        steps([[on ? 'done' : 'now', T('Start renewal', 'بدء التجديد'), on ? T('HR knows', 'الموارد البشرية على علم') : T('This week', 'هذا الأسبوع')], [on ? 'now' : '', T('Pay the fee', 'دفع الرسوم'), on ? T('Next step', 'الخطوة التالية') : ''], ['', T('New ID', 'هوية جديدة'), T('About 10 days', 'نحو 10 أيام')]]) +
        '<div class="ac-f">' + (page !== 'profile' ? link('profile.html', T('Open Profile', 'فتح الملف')) : on ? '<span class="ac-done approved">' + ic('ok', 14) + T('Renewal started', 'بدأ التجديد') + '</span>' + btn('unrenew', T('Undo', 'تراجع')) : btn('renew', T('Start renewal', 'ابدأ التجديد'), 1)) + '</div>';
    },
    attendance: function () {
      var h = '', i; for (i = 0; i < 7; i++) h += '<span>' + (isAr() ? 'حنثرخجس'[i] : 'SMTWTFS'[i]) + '</span>';
      for (i = 1; i <= 30; i++) { var w = (i - 1) % 7, c = w > 4 ? 'we' : i > 29 ? 'nx' : i === 12 || i === 19 ? 'late' : 'in'; h += '<i class="' + c + '">' + i + '</i>'; }
      return '<div class="ac-big"><b>96%</b><span>' + T('attendance in November', 'الحضور في نوفمبر') + '</span></div><div class="ac-cal">' + h + '</div><div class="ac-lg"><span><i class="in"></i>' + T('On time', 'في الموعد') + '</span><span><i class="exp"></i>' + T('Late, excused', 'تأخير بعذر') + '</span></div>';
    },
    review: function () {
      return '<div class="ac-big"><b>' + T('Mar 2027', 'مارس 2027') + '</b><span>' + T('your next salary review', 'مراجعة راتبك التالية') + '</span></div>' +
        steps([['done', T('Last review', 'آخر مراجعة'), T('Mar 2026', 'مارس 2026')], ['now', T('Today', 'اليوم'), T('Attendance 96%', 'الحضور 96%')], ['', T('Next review', 'المراجعة التالية'), T('Mar 2027', 'مارس 2027')]]);
    },
    payroll: function () {
      return head(T('Payroll, November 2026', 'رواتب نوفمبر 2026')) + '<div class="ac-two"><div><b>12.38M</b><span>' + T('SAR, net payroll', 'ريال، صافي الرواتب') + '</span></div><div><b>1,418</b><span>' + T('employees paid', 'موظفًا') + '</span></div></div>' +
        '<ol class="ac-v">' + [['done', 'Attendance closed', 'إغلاق الحضور', '25 Nov', '25 نوفمبر'], ['done', 'Adjustments reviewed', 'مراجعة التعديلات', '26 Nov', '26 نوفمبر'], ['now', 'Manager approval', 'موافقة المدير', 'Waiting on 2 approvers', 'بانتظار معتمدَين'], ['', 'Bank transfer', 'التحويل البنكي', 'Due 30 Nov', 'يستحق 30 نوفمبر'], ['', 'Payslips sent', 'إرسال القسائم', 'After transfer', 'بعد التحويل']].map(function (s) { return '<li class="' + s[0] + '"><i>' + (s[0] === 'done' ? ic('ok', 12) : '') + '</i><b>' + T(s[1], s[2]) + '</b><span>' + T(s[3], s[4]) + '</span></li>'; }).join('') + '</ol>';
    },
    people: function () {
      return '<div class="ac-big"><b>1,472</b><span>' + T('employees across all branches', 'موظفًا في كل الفروع') + '</span></div><div class="ac-split"><i style="flex:606"></i><i style="flex:866"></i></div><div class="ac-lg"><span><i></i>' + T('606 Saudi', '606 سعوديون') + '</span><span><i class="ot"></i>' + T('866 other nationalities', '866 جنسيات أخرى') + '</span></div><div class="ac-two"><div><b>83.5%</b><span>' + T('present today', 'حاضرون اليوم') + '</span></div><div><b>41.2%</b><span>' + T('Saudization', 'نسبة التوطين') + '</span></div></div>';
    },
    tiles: function (m) { return '<div class="ac-tiles">' + m.s.tiles().map(function (t) { return '<button type="button" class="ac-tile" data-ask="' + esc(t[2]) + '"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></button>'; }).join('') + '</div>'; },
    topics: function () { return '<div class="ac-top">' + topics().map(function (t) { return '<button type="button" data-ask="' + esc(t[2]) + '"><i>' + ic(t[0], 18) + '</i><span><b>' + esc(t[1]) + '</b>' + esc(t[2]) + '</span></button>'; }).join('') + '</div>'; }
  };

  // ---------------------------------------------------------------- what people can ask
  var Q = {
    away: function () { return T('Who is off on 2 Dec?', 'من غائب يوم 2 ديسمبر؟'); }, safe: function () { return T('Which requests are safe to approve?', 'ما الطلبات الآمنة للموافقة؟'); },
    need: function () { return page === 'index' ? T('Why does Ahmad’s request need me?', 'لماذا يحتاجني طلب أحمد؟') : T('Why does Basim’s request need me?', 'لماذا يحتاجني طلب باسم؟'); },
    docs: function () { return T('Who has expiring documents?', 'من لديه وثائق منتهية؟'); }, prob: function () { return T('Who is finishing probation?', 'من تنتهي فترة تجربته؟'); },
    inc: function () { return T('Which profiles are incomplete?', 'ما الملفات الناقصة؟'); }, onb: function () { return T('How is Noor’s onboarding going?', 'كيف يسير تعريف نور؟'); },
    leave: function () { return T('How many leave days do I have left?', 'كم يومًا إجازة لدي؟'); }, res: function () { return T('When does my residency expire?', 'متى تنتهي إقامتي؟'); },
    att: function () { return T('How is my attendance?', 'كيف حضوري؟'); }, rev: function () { return T('Am I due a salary review?', 'هل حان موعد مراجعة راتبي؟'); },
    pay: function () { return T('Where is payroll?', 'أين وصلت الرواتب؟'); }, sum: function () { return T('Summarise today', 'لخّص اليوم'); }, ppl: function () { return T('How many employees do we have?', 'كم عدد الموظفين؟'); }
  };
  function topics() {
    var A = { away: ['cal', T('Time off', 'الإجازات'), Q.away()], safe: ['inbox', T('Approvals', 'الموافقات'), Q.safe()], docs: ['doc', T('Documents', 'الوثائق'), Q.docs()], pay: ['pay', T('Payroll', 'الرواتب'), Q.pay()], prob: ['user', T('Probation', 'فترة التجربة'), Q.prob()], inc: ['user', T('Profiles', 'الملفات'), Q.inc()], leave: ['cal', T('My leave', 'إجازتي'), Q.leave()], res: ['doc', T('My residency', 'إقامتي'), Q.res()], att: ['clock', T('My attendance', 'حضوري'), Q.att()], rev: ['pay', T('My salary review', 'مراجعة راتبي'), Q.rev()], need: ['user', T('Needs me', 'يحتاجني'), Q.need()] };
    return ({ requests: ['away', 'safe', 'need', 'docs'], users: ['docs', 'prob', 'inc', 'away'], profile: ['leave', 'res', 'att', 'rev'] }[page] || ['away', 'safe', 'pay', 'docs']).map(function (k) { return A[k]; });
  }
  var north = function (s) { return s.replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }); };
  function findDay(s) {
    var m = s.match(/(\d{1,2})(?:st|nd|rd|th)?(?:\s+of)?\s*(dec|nov|ديسمبر|نوفمبر)/) || (s.match(/(dec\w*|nov\w*)\s*(\d{1,2})/) || []).slice().reverse();
    if (m && m.length > 1) {
      var n = +(/^\d+$/.test(m[1]) ? m[1] : m[0]), mo = /nov|نوفمبر/.test(m.join(' ')) ? 10 : 11, i = Math.round((Date.UTC(2026, mo, n) - D0) / DAY);
      return i >= 0 && i <= 20 ? i : null;
    }
    var W = [/\bsun|الأحد/, /\bmon(day)?\b|الاثنين/, /\btue|الثلاثاء/, /\bwed|الأربعاء/, /\bthu|الخميس/, /\bfri|الجمعة/, /\bsat|السبت/];
    for (var j = 0; j < 7; j++) if (W[j].test(s)) return j;
    return -1;
  }
  function answer(q, opt) {
    var s = north(q.toLowerCase()), mine = /\bmy\b|\bmine\b|\bi\b|\bme\b|لدي(?!ه)|إقامتي|راتبي|حضوري|إجازتي/.test(s), A = isAr();
    var R = function (en, ar, card, st, sug) { return { t: [en, ar], card: card, s: st || {}, sug: sug || [] }; };
    if (opt && opt.req) {
      if (REQS.concat(HOME).some(function (r) { return r.id === opt.req; }) && items().some(function (r) { return r.id === opt.req; })) return req(opt.req);
      var d = comp().agData && comp().agData(opt.req);
      if (d) return R('Nothing is needed from you here.', 'لا يلزمك شيء هنا.', 'info', { d: d }, ['safe', 'away']);
    }
    function req(id) {
      var r = items().filter(function (x) { return x.id === id; })[0], n = P[r.p];
      return r.k === 'safe' ? R(n[0].split(' ')[0] + '’s request passes every check.', 'طلب ' + n[1].split(' ')[0] + ' اجتاز كل الفحوصات.', 'request', { id: id }, ['safe', 'away'])
        : R('It is within policy. Cover is the only problem.', 'الطلب ضمن السياسة، والتغطية هي المشكلة الوحيدة.', 'request', { id: id }, ['away', 'safe']);
    }
    var who = items().filter(function (r) { var f = P[r.p]; return s.indexOf(f[0].split(' ')[0].toLowerCase()) > -1 || s.indexOf(f[1].split(' ')[0]) > -1; })[0];
    var day = findDay(s);
    if (who && !/expir|document|balance|وثائق|رصيد/.test(s)) return req(who.id);
    if (/\boff\b|away|absent|on leave|vacation(?!.*\bmy)|غائب|غياب|يغيب|سيغيب/.test(s) || (day !== -1 && !/payroll|review/.test(s))) {
      if (day === null) return R('I can only see 29 Nov to 19 Dec. Pick a day here.', 'أرى فقط من 29 نوفمبر إلى 19 ديسمبر. اختر يومًا هنا.', 'away', { day: 3 }, ['safe']);
      var gen = day === -1; if (gen) day = 3;
      var n = offOn(day).length;
      return gen ? R('Here is who is off. Tap a day to see it.', 'هؤلاء هم الغائبون. اضغط على أي يوم لعرضه.', 'away', { day: day }, ['need', 'safe'])
        : R(n === 0 ? 'Nobody is off on ' + dnum(day) + ' ' + (day < 2 ? 'Nov' : 'Dec') + '.' : n === 1 ? '1 person is off.' : n + ' people are off.', n === 0 ? 'لا أحد غائب في هذا اليوم.' : n === 1 ? 'شخص واحد غائب.' : n === 2 ? 'شخصان غائبان.' : n + ' أشخاص غائبون.', 'away', { day: day }, day === 3 || day === 4 ? ['need', 'safe'] : ['safe', 'docs']);
    }
    if (/payroll|payslip|رواتب/.test(s) && !mine) return R('Payroll is waiting on manager approval.', 'الرواتب بانتظار موافقة المدير.', 'payroll', {}, ['safe', 'ppl']);
    if (/probation|تجربة|تجربته|تثبيت/.test(s)) return R('Two people finish soon. I suggest confirming both.', 'شخصان ينهيان الفترة قريبًا. أقترح تثبيتهما.', 'probation', {}, ['docs', 'onb']);
    if (/onboard|new joiner|noor|joined|تعريف|نور|جدد/.test(s)) return R('Noor has finished 3 of 5 steps.', 'أكملت نور 3 من 5 خطوات.', 'onboard', {}, ['prob', 'inc']);
    if (/incomplete|emergency|missing|ناقص|طوارئ/.test(s) && page !== 'profile') return R('Two profiles need an emergency contact.', 'ملفان يحتاجان إلى جهة اتصال للطوارئ.', 'missing', {}, ['docs', 'prob']);
    if (/expir|document|residen|iqama|licen|إقام|وثائق|وثيقة|رخص|تنتهي|منتهية/.test(s)) return mine || page === 'profile' ? R(renewed() ? 'Your renewal is under way.' : 'You have time, but start this week.', renewed() ? 'تجديدك قيد التنفيذ.' : 'لديك وقت، لكن ابدأ هذا الأسبوع.', 'residency', {}, ['leave', 'att']) : R('Three documents expire within 30 days.', 'ثلاث وثائق تنتهي خلال 30 يومًا.', 'docs', {}, ['prob', 'inc']);
    if (/salary|raise|pay review|review|راتب|مراجعة/.test(s)) return R('Not yet. Reviews run every 12 months.', 'ليس بعد. تُجرى المراجعة كل 12 شهرًا.', 'review', {}, ['att', 'leave']);
    if (/attend|late\b|حضور/.test(s)) return R('You were late twice, and both are excused.', 'تأخرت مرتين، وكلتاهما بعذر معتمد.', 'attendance', {}, ['leave', 'rev']);
    if (/how many (employees|people|staff)|headcount|employees|saudi|عدد الموظفين|سعود|توطين/.test(s)) return R('Here is the whole company.', 'هذه صورة الشركة كاملة.', 'people', {}, ['away', 'docs']);
    if (/balance|leave|days left|رصيد|إجازة|إجازات/.test(s)) return mine || page === 'profile' ? R('Use 8 days before the year ends, or you lose them.', 'استخدم 8 أيام قبل نهاية العام وإلا ستفقدها.', 'leave', {}, ['res', 'att']) : R('These are the balances behind the open requests.', 'هذه الأرصدة المرتبطة بالطلبات المفتوحة.', 'team', {}, ['away', 'safe']);
    if (/need|why|decision|لماذا|يحتاج|قرار/.test(s)) { var rv = waiting('review')[0]; return rv ? req(rv.id) : R('Nothing needs your decision right now.', 'لا شيء يحتاج قرارك الآن.', 'topics'); }
    if (/approve|safe|request|pending|waiting|آمن|وافق|موافق|طلب/.test(s)) { var ids = waiting('safe').map(function (r) { return r.id; });
      return ids.length ? R(ids.length === 1 ? 'One request passes every check.' : ids.length + ' requests pass every check.', ids.length === 1 ? 'طلب واحد اجتاز كل الفحوصات.' : ids.length + ' طلبات اجتازت كل الفحوصات.', 'safe', { ids: ids }, ['need', 'away']) : R('No safe requests are left. You are up to date.', 'لا توجد طلبات آمنة متبقية. أنت على اطلاع كامل.', 'topics'); }
    if (/remind|send|تذكير|أرسل/.test(s)) return R('Choose who should get a reminder.', 'اختر من يصله التذكير.', 'docs', {}, ['inc']);
    if (/summar|today|brief|status|لخص|لخّص|اليوم|ملخص/.test(s)) return R('Here is the short version. Tap one to open it.', 'هذه الخلاصة. اضغط على أي بطاقة لفتحها.', 'tiles', { tiles: tiles });
    return R(/^(hi|hello|hey|salam|marhaba|مرحبا|السلام)/.test(s) ? 'Hi! What would you like to check?' : 'I don’t have that yet. I can help with these.', /^(hi|hello|hey|salam|marhaba|مرحبا|السلام)/.test(s) ? 'مرحبًا! ماذا تود أن تراجع؟' : 'لا أملك هذه المعلومة بعد. يمكنني المساعدة في هذه.', 'topics');
  }
  function tiles() {
    if (page === 'profile') return [['21', T('leave days left', 'يوم إجازة متبقٍ'), Q.leave()], ['41', T('days to residency expiry', 'يومًا لانتهاء الإقامة'), Q.res()], ['96%', T('November attendance', 'حضور نوفمبر'), Q.att()], [T('Mar', 'مارس'), T('next salary review', 'مراجعة الراتب'), Q.rev()]];
    if (page === 'users') return [['3', T('documents expiring', 'وثائق تنتهي قريبًا'), Q.docs()], ['2', T('incomplete profiles', 'ملفات ناقصة'), Q.inc()], ['2', T('finishing probation', 'ينهون التجربة'), Q.prob()], ['3/5', T('onboarding steps, Noor', 'خطوات تعريف نور'), Q.onb()]];
    return [[String(waiting('safe').length), T('safe to approve', 'آمنة للموافقة'), Q.safe()], [String(waiting('review').length), T('need your decision', 'تحتاج قرارك'), Q.need()], [String(offOn(3).length), T('off on 2 Dec', 'غائبون يوم 2 ديسمبر'), Q.away()], ['3', T('documents expiring', 'وثائق تنتهي قريبًا'), Q.docs()]];
  }

  // ---------------------------------------------------------------- panel
  var CSS = "#aafi-chat{position:fixed;inset:0;z-index:10000;color:#14161c;font-size:14px;line-height:1.45}#aafi-chat[hidden]{display:none}html.ac-lock{overflow:hidden}#aafi-chat *{box-sizing:border-box}#aafi-chat button,#aafi-chat input{font:inherit;color:inherit}#aafi-chat :focus-visible{outline:2px solid #2f5fd0;outline-offset:2px}.ac-scrim{position:absolute;inset:0;background:rgba(20,22,28,.32);animation:ac-fade .25s ease-out}.ac-panel{position:absolute;inset-block:0;inset-inline-end:0;width:min(460px,100vw);display:flex;flex-direction:column;background:#faf9f7;border-start-start-radius:28px;border-end-start-radius:28px;overflow:hidden;animation:ac-in .36s cubic-bezier(.22,1,.36,1)}.ac-panel[dir=rtl]{animation-name:ac-inr}.ac-head{flex:none;display:flex;align-items:center;gap:12px;padding:20px;background:#fff;border-bottom:1px solid #eeebe5}.ac-head img{border-radius:50%;flex:none}.ac-head div{flex:1;min-width:0}.ac-panel h2{margin:0;font:500 22px/1.2 'Newsreader',Georgia,serif}.ac-head p{margin:2px 0 0;font-size:12.5px;color:#6b7280}.ac-x{width:40px;height:40px;border-radius:50%;border:1px solid #e3e0da;background:#fff;display:grid;place-items:center;cursor:pointer;padding:0}.ac-back{flex:none;display:flex;align-items:center;gap:6px;min-height:44px;padding:0 20px;border:0;border-bottom:1px solid #eeebe5;background:#fff;font-weight:600!important;font-size:13px!important;cursor:pointer;text-align:start}.ac-back[hidden]{display:none}.ac-back:hover{background:#f4f2ee}#aafi-chat .ac-back:focus-visible{outline-offset:-3px}[dir=rtl] .ac-back .ac-i{transform:scaleX(-1)}.swap .ac-scrim{animation:none}.swap .ac-panel{width:min(540px,100vw);animation:ac-swap .22s ease-out}.ac-log{position:relative;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:20px;display:flex;flex-direction:column;gap:16px}.ac-panel form{display:flex;gap:8px;padding:12px 20px 20px;background:#fff;border-top:1px solid #eeebe5}.ac-panel form input{flex:1;min-width:0;height:44px;padding:0 14px;border:1px solid #d9d5cd;border-radius:12px;background:#fff}.ac-panel form input::placeholder{color:#6b7280}.ac-panel form input:focus-visible{outline:none!important;border-color:#14161c;box-shadow:0 0 0 4px rgba(20,22,28,.08)}.ac-panel form .ac-btn{height:44px;padding:0 18px;border-radius:12px}.ac-m{display:flex;flex-direction:column;gap:8px;align-items:flex-start;animation:ac-up .32s cubic-bezier(.22,1,.36,1)}.ac-m.me{align-items:flex-end}.ac-b{max-width:88%;padding:10px 14px;border-radius:16px;background:#efece6;border-end-start-radius:6px}.ac-m.me .ac-b{background:#14161c;color:#fff;border-radius:16px;border-end-end-radius:6px}.ac-c{width:100%;padding:16px;border:1px solid #e8e5df;border-radius:20px;background:#fff}.ac-c.flat{padding:0;border:0;background:none}.ac-s{display:flex;flex-wrap:wrap;gap:8px}.ac-s button{min-height:36px;padding:6px 14px;border:1px solid #ddd9d1;border-radius:18px;background:#fff;font-size:13px!important;font-weight:500!important;cursor:pointer;text-align:start}.ac-s button:hover,.ac-btn:not(.dark):hover,.ac-x:hover{background:#f4f2ee}.ac-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px;border:1px solid #ddd9d1;border-radius:10px;background:#fff;color:#14161c;font-size:13px!important;font-weight:600!important;cursor:pointer;text-decoration:none;white-space:nowrap;flex:none}#aafi-chat .ac-btn.dark{background:#14161c;border-color:#14161c;color:#fff}#aafi-chat .ac-btn.dark:hover{background:#2b2e37}[dir=rtl] a.ac-btn .ac-i,[dir=rtl] .ac-nav .ac-i{transform:scaleX(-1)}.ac-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;min-height:32px}.ac-h>b{font:500 19px/1.2 'Newsreader',Georgia,serif}.ac-n{min-width:26px;height:26px;padding:0 8px;border-radius:13px;background:#f1eee8;display:grid;place-items:center;font-size:13px;font-weight:600}.ac-nav{display:flex;gap:4px}.ac-nav button{width:32px;height:32px;display:grid;place-items:center;border:1px solid #e3e0da;border-radius:10px;background:#fff;padding:0;cursor:pointer}.ac-nav button:disabled{opacity:.35;cursor:default}.ac-week{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:8px}.ac-d{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0 6px;border:1px solid transparent;border-radius:12px;background:#f7f5f1;cursor:pointer;transition:background .15s}.ac-d span{font-size:11.5px;color:#6b7280}.ac-d b{font-size:16px;font-weight:600}.ac-d em{font-style:normal;font-size:11px;font-weight:600;line-height:16px;height:16px;min-width:16px;padding:0 4px;border-radius:8px;color:#8f4007}.ac-d em:not(:empty){background:#fde6d2}.ac-d:hover{background:#efece6}.ac-d.we b{color:#8b909a}#aafi-chat .ac-d.on{background:#14161c;color:#fff}.ac-d.on span{color:#c9ccd3}.ac-d.on b{color:#fff}.ac-p{display:flex;align-items:center;gap:12px;padding:10px 0;min-width:0}.ac-p+.ac-p,.ac-doc+.ac-doc,.ac-prob+.ac-prob{border-top:1px solid #f0eeea}.ac-av{border-radius:50%;flex:none}.ac-pt{flex:1;min-width:0}.ac-pt b{display:block;font-weight:600}.ac-pt span{display:block;font-size:12.5px;color:#6b7280}.ac-chip{flex:none;padding:3px 9px;border-radius:8px;font-size:12px;font-weight:600;background:#f1eee8;color:#4b5563}.ac-chip.safe{background:#e6f5ec;color:#1b6b43}.ac-chip.rev{background:#fdeadb;color:#9a4508}.ac-chip.wait{background:#fbf0d4;color:#7a5000}.ac-empty{padding:18px 0 8px;text-align:center;color:#6b7280}.ac-cov{display:flex;align-items:center;gap:12px;margin-top:8px;padding:12px;border-radius:14px;background:#fdf1e6}.ac-cov b{display:block;font-weight:600;color:#7a3606}.ac-cov span{font-size:12.5px;color:#8a4a1c}.ac-dots{display:flex;gap:4px;flex:none}.ac-dots i{width:14px;height:22px;border-radius:7px;border:1.5px solid #d9a57d}.ac-dots .on{background:#c2570c;border-color:#c2570c}.ac-dots .need{border-style:dashed;border-color:#c2570c}.ac-when{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;background:#f7f5f1;font-weight:600}.ac-ch{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}.ac-ch li{display:flex;gap:10px;align-items:flex-start}.ac-ch i,.ac-steps i,.ac-v i{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;color:#fff;background:#1f7a4d}.ac-ch .no i{background:#c2570c}.ac-tip{margin:12px 0 0;color:#4b5563}.ac-tip b{display:block;color:#14161c;font-weight:600}.ac-f{display:flex;align-items:center;gap:8px;margin-top:14px}.ac-f:empty{display:none}.ac-done{flex:1;display:inline-flex;align-items:center;gap:6px;font-weight:600;color:#1b6b43}.ac-done.rejected{color:#a3271b}.ac-doc{padding-bottom:12px}.ac-doc small{font-size:12.5px;color:#6b7280}.ac-bar{height:6px;border-radius:3px;background:#eeebe5;overflow:hidden;margin-bottom:6px}.ac-bar i{display:block;height:100%;border-radius:3px;background:#d99a1c}.ac-bar.hot i{background:#c93a2b}.ac-bar.cool i{background:#0f8a7a}.ac-frac{color:#6b7280}.ac-frac b{font:500 22px/1 'Newsreader',Georgia,serif;color:#14161c}.ac-two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 10px}.ac-two>div{padding:12px;border-radius:14px;background:#f7f5f1}.ac-two b{display:block;font:500 24px/1.1 'Newsreader',Georgia,serif}.ac-two span{font-size:12.5px;color:#6b7280}.ac-big b{display:block;font:500 46px/1 'Newsreader',Georgia,serif;letter-spacing:-.01em}.ac-big span{color:#4b5563}.ac-seg{display:grid;grid-template-columns:repeat(21,1fr);gap:3px;margin:16px 0 8px}.ac-seg i{height:26px;border-radius:4px;background:#0f8a7a}.ac-seg .exp{background:#e8a317}.ac-lg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12.5px;color:#4b5563}.ac-lg span{display:inline-flex;align-items:center;gap:6px}.ac-lg i{width:10px;height:10px;border-radius:3px;background:#0f8a7a}.ac-lg .exp{background:#e8a317}.ac-lg .ot{background:#d5d0c6}.ac-lg .in{background:#bfe3d9}.ac-best{display:flex;align-items:center;gap:12px;margin-top:14px;padding:12px;border-radius:14px;background:#f7f5f1}.ac-best b{display:block;font-weight:600}.ac-best span{font-size:12.5px;color:#6b7280}.ac-steps{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);margin:18px 0 0;padding:0}.ac-steps li{position:relative;padding-inline-end:8px}.ac-steps b{display:block;margin-top:8px;font-weight:600;font-size:13px}.ac-steps span{font-size:12.5px;color:#6b7280}.ac-steps li:not(:last-child)::after{content:'';position:absolute;top:9px;inset-inline:26px 6px;height:2px;background:#e3e0da}.ac-steps li.done::after{background:#1f7a4d!important}.ac-steps li:not(.done) i,.ac-v li:not(.done) i{background:#fff;border:2px solid #d5d0c6}.ac-steps li.now i,.ac-v li.now i{border:6px solid #14161c}.ac-v{list-style:none;margin:4px 0 0;padding:0}.ac-v li{position:relative;display:grid;grid-template-columns:20px 1fr auto;gap:12px;padding:7px 0;align-items:center}.ac-v b{font-weight:600}.ac-v span{font-size:12.5px;color:#6b7280}.ac-v li:not(:last-child)::after{content:'';position:absolute;inset-inline-start:9px;top:29px;height:12px;width:2px;background:#e3e0da}.ac-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:14px 0 10px;text-align:center}.ac-cal span{font-size:11.5px;color:#6b7280}.ac-cal i{font-style:normal;font-size:12.5px;line-height:30px;border-radius:8px;background:#d9efe8;color:#0b4f45}.ac-cal .late{background:#e8a317;color:#2e1f00;font-weight:700}.ac-cal .we,.ac-cal .nx{background:none;color:#8b909a}.ac-split{display:flex;gap:3px;margin:16px 0 8px}.ac-split i{height:14px;border-radius:4px;background:#0f8a7a}.ac-split i+i{background:#d5d0c6}.ac-split~.ac-two{margin:14px 0 0}.ac-ring{--c:#0f8a7a;flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(closest-side,#fff 78%,transparent 80%),conic-gradient(var(--c) calc(var(--p)*1%),#eeebe5 0)}.ac-ring b{font-size:13px;font-weight:600}.ac-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ac-tile{padding:14px;border:1px solid #e8e5df;border-radius:18px;background:#fff;text-align:start;cursor:pointer}.ac-tile b{display:block;font:500 32px/1.1 'Newsreader',Georgia,serif}.ac-tile span{font-size:13px;color:#4b5563}.ac-top{display:grid;gap:8px}.ac-top button{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid #e8e5df;border-radius:16px;background:#fff;text-align:start;cursor:pointer}.ac-top i{flex:none;width:40px;height:40px;border-radius:12px;background:#f4efe6;display:grid;place-items:center}.ac-top span{font-size:13px;color:#4b5563}.ac-top b{display:block;font-size:14px;font-weight:600;color:#14161c}.ac-tile:hover,.ac-top button:hover{border-color:#bdb7ab}.ac-ty{display:flex;gap:4px;padding:15px 14px}.ac-ty i{width:6px;height:6px;border-radius:50%;background:#7b818b;animation:ac-dot 1.2s infinite}.ac-ty i:nth-child(2){animation-delay:.15s}.ac-ty i:nth-child(3){animation-delay:.3s}@keyframes ac-in{from{transform:translateX(100%)}}@keyframes ac-inr{from{transform:translateX(-100%)}}@keyframes ac-swap{from{opacity:.4}}@keyframes ac-fade{from{opacity:0}}@keyframes ac-up{from{opacity:0;transform:translateY(8px)}}@keyframes ac-dot{0%,80%,100%{opacity:.25}40%{opacity:1}}@media(max-width:480px){.ac-panel{border-radius:0}.ac-log{padding:16px}}@media(prefers-reduced-motion:reduce){#aafi-chat *{animation:none!important;transition:none!important}.ac-ty i{opacity:.6}}";
  var root, box, input, msgs = [], opener, busy = 0, parked = null;

  // One side panel at a time: if the page has a sheet open, the chat takes its place
  // and keeps what was open, so Back can return to it.
  var SHEETS = ['sel', 'selUser', 'mtOpen', 'fltOpen', 'fOpen'];
  function park() {
    var c = window.comp, st = c && c.state, keep = {}, off = {}, any = false;
    if (!st || !c.setState) return;
    SHEETS.forEach(function (k) { if (st[k]) { keep[k] = st[k]; off[k] = typeof st[k] === 'boolean' ? false : null; any = true; } });
    if (any) { parked = keep; c.setState(off); }
  }
  function back() {
    var p = parked; if (!p) return close();
    hide(); comp().setState(p);
    setTimeout(function () { var d = document.querySelector('#app [role="dialog"] button, #app aside.sheet button'); if (d) d.focus({ preventScroll: true }); }, 50);
  }
  function backLabel() { return parked.sel ? T('Back to request', 'العودة إلى الطلب') : parked.selUser ? T('Back to employee', 'العودة إلى الموظف') : T('Back', 'رجوع'); }
  function paintBack() {
    var b = root.querySelector('.ac-back'); b.hidden = !parked;
    if (parked) b.innerHTML = ic('prev', 16) + esc(backLabel());
  }
  function build() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    root = document.createElement('div'); root.id = 'aafi-chat'; root.setAttribute('data-no-i18n', ''); root.hidden = true;
    document.body.appendChild(root);
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); return close(); }
      if (e.key !== 'Tab') return;
      var f = [].filter.call(root.querySelectorAll('button:not([disabled]),a[href],input'), function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
    frame();
    new MutationObserver(function () { frame(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  function frame() {
    root.innerHTML = '<div class="ac-scrim" data-act="close"></div><div class="ac-panel" role="dialog" aria-modal="true" aria-label="' + T('Ask Aafi', 'اسأل عافي') + '" dir="' + (isAr() ? 'rtl' : 'ltr') + '">' +
      '<button type="button" class="ac-back" data-act="back" hidden></button><div class="ac-head"><img src="' + FACE + '" alt="" width="44" height="44"><div><h2>' + T('Ask Aafi', 'اسأل عافي') + '</h2><p>' + T('Answers come from this demo’s data', 'الإجابات من بيانات هذا العرض') + '</p></div><button type="button" class="ac-x" data-act="close" aria-label="' + T('Close', 'إغلاق') + '">' + ic('x', 16) + '</button></div>' +
      '<div class="ac-log" aria-live="polite"></div>' +
      '<form><input type="text" autocomplete="off" placeholder="' + T('Ask about people, leave or requests', 'اسأل عن الموظفين أو الإجازات أو الطلبات') + '" aria-label="' + T('Your question', 'سؤالك') + '"><button type="submit" class="ac-btn dark">' + T('Send', 'إرسال') + '</button></form></div>';
    box = root.querySelector('.ac-log'); input = root.querySelector('input');
    root.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var v = input.value.trim(); if (v) { input.value = ''; ask(v); } });
    box.innerHTML = '<div class="ac-m aa"><div class="ac-b">' + T('Hi! What would you like to check?', 'مرحبًا! ماذا تود أن تراجع؟') + '</div><div class="ac-c flat">' + CARDS.topics() + '</div></div>';
    msgs.forEach(function (m) { box.appendChild(draw(m)); });
    paintBack();
  }
  function draw(m) {
    var e = document.createElement('div'); e.className = 'ac-m ' + (m.me ? 'me' : 'aa'); m.el = e;
    if (m.me) { e.innerHTML = '<div class="ac-b">' + esc(m.me) + '</div>'; return e; }
    e.innerHTML = '<div class="ac-b">' + esc(m.t[isAr() ? 1 : 0]) + '</div><div class="ac-c' + (/tiles|topics/.test(m.card) ? ' flat' : '') + '">' + CARDS[m.card](m) + '</div>' + (m.sug.length ? '<div class="ac-s">' + m.sug.map(function (k) { return '<button type="button" data-ask="' + esc(Q[k]()) + '">' + esc(Q[k]()) + '</button>'; }).join('') + '</div>' : '');
    return e;
  }
  function refresh() { msgs.forEach(function (m) { if (m.card && m.el) { var c = m.el.querySelector('.ac-c'); c.innerHTML = CARDS[m.card](m); } }); }
  function ask(q, opt) {
    var me = { me: q }; msgs.push(me); box.appendChild(draw(me));
    var w = document.createElement('div'); w.className = 'ac-m aa'; w.innerHTML = '<div class="ac-b ac-ty" role="status" aria-label="' + T('Aafi is checking', 'عافي يراجع') + '"><i></i><i></i><i></i></div>';
    box.appendChild(w); box.scrollTop = box.scrollHeight; busy++;
    setTimeout(function () {
      busy--; var m = answer(q, opt); msgs.push(m); w.remove(); box.appendChild(draw(m));
      var top = me.el.offsetTop - 16; // keep the question in view above a tall card
      try { box.scrollTo({ top: top, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } catch (e) { box.scrollTop = top; }
    }, 600);
  }
  function onClick(e) {
    var a = e.target.closest('[data-ask],[data-act]'); if (!a) return;
    if (a.hasAttribute('data-ask')) { ask(a.getAttribute('data-ask')); return input.focus({ preventScroll: true }); }
    var p = a.getAttribute('data-act').split(':'), k = p[0], v = p[1], m = msgs.filter(function (x) { return x.el && x.el.contains(a); })[0];
    if (k === 'close') return close();
    if (k === 'back') return back();
    if (k === 'day') m.s.day = +v;
    if (k === 'ok') decide([v], 'approved');
    if (k === 'no') decide([v], 'rejected');
    if (k === 'undo') decide([v], '');
    if (k === 'all') decide(m.s.ids.filter(function (i) { return !decided(i); }), 'approved');
    if (k === 'rem') send([+v]);
    if (k === 'remdocs') send(DOCS.map(function (d) { return d[1]; }));
    if (k === 'renew' || k === 'unrenew') comp().setState({ ag: Object.assign({}, comp().state.ag, { renew: k === 'renew' }) });
    refresh();
    var same = m && (m.el.querySelector('[data-act="' + a.getAttribute('data-act') + '"]:not([disabled])') || m.el.querySelector('.ac-c button:not([disabled])'));
    (same || input).focus({ preventScroll: true });
  }
  function open(q, opt) {
    if (!root) build();
    if (root.hidden) {
      opener = document.activeElement; parked = null; park();
      root.classList.toggle('swap', !!parked); paintBack();
      root.hidden = false; document.documentElement.classList.add('ac-lock');
    }
    input.focus({ preventScroll: true });
    if (q) ask(q, opt);
  }
  function hide() { root.hidden = true; parked = null; document.documentElement.classList.remove('ac-lock'); }
  function close() {
    hide();
    var o = opener && opener.isConnected && opener !== document.body ? opener : document.querySelector('[data-aafi-ask]'); if (o) o.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-aafi-ask]'); if (!b) return;
    e.preventDefault(); open(b.getAttribute('data-aafi-ask') || '');
  });
  window.AafiChat = { open: open, close: function () { if (root && !root.hidden) close(); } };
  if (/[?&]aafi=1/.test(location.search)) { var go = function () { setTimeout(open, 300); }; if (document.readyState === 'complete') go(); else addEventListener('load', go); }
})();
