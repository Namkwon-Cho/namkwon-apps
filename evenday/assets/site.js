// 첫 화면의 달력: 테마를 누르면 달력과 위젯 그림이 그 테마의 색·글꼴·오늘 표시로 바뀝니다.
(function () {
  var cal = document.getElementById('cal');
  if (!cal || !window.SITE) return;
  var S = window.SITE;
  var sans = '"Noto Sans KR", -apple-system, sans-serif', dot = '"DotGothic16", monospace';
  var themes = [
    { id: 'paper', bg: '#FFFFFF', ink: '#1B2340', sub: '#5B6178', line: '#EEEBE0', red: '#C8372B', blue: '#2A3F7E', today: '#2A3F7E', todayInk: '#FFFFFF', hi: '#FFE27A', hiInk: '#1B2340', radius: '8px', font: sans, title: 18, num: 15, ev: 11, border: '1px solid #E4E1D6' },
    { id: 'diary', bg: '#FFFDF5', ink: '#23263A', sub: '#5C6077', line: '#D9E3F2', red: '#D2413B', blue: '#2F5FC8', today: '#FFE27A', todayInk: '#23263A', hi: '#F9C5CF', hiInk: '#23263A', radius: '50%', font: '"Nanum Pen Script", cursive', title: 26, num: 26, ev: 17, border: '1px solid #E6DFC8' },
    { id: 'news', bg: '#F2EEE3', ink: '#1A1A1A', sub: '#4F4B43', line: '#CFC9B8', red: '#A32020', blue: '#27406B', today: '#A32020', todayInk: '#F2EEE3', hi: '#1A1A1A', hiInk: '#F2EEE3', radius: '2px', font: '"Gowun Batang", Georgia, serif', title: 19, num: 16, ev: 11, border: '1px solid #1A1A1A' },
    { id: 'night', bg: '#1E2450', ink: '#F1F2FA', sub: '#B9BEDD', line: '#343C78', red: '#FF9AA2', blue: '#A9C1FF', today: '#FFE9B0', todayInk: '#1E2450', hi: '#4A54A0', hiInk: '#F1F2FA', radius: '50%', font: sans, title: 18, num: 15, ev: 11, border: '1px solid #3A4280' },
    { id: 'retro', bg: '#C8C8C8', ink: '#111111', sub: '#333333', line: '#8E8E8E', red: '#A00000', blue: '#000080', today: '#000080', todayInk: '#FFFFFF', hi: '#000080', hiInk: '#FFFFFF', radius: '0', font: sans, title: 18, num: 15, ev: 11, border: '2px solid #FFFFFF' },
    { id: 'gameboy', bg: '#A9B77A', ink: '#26331F', sub: '#35452B', line: '#7F8E57', red: '#26331F', blue: '#26331F', today: '#26331F', todayInk: '#A9B77A', hi: '#26331F', hiInk: '#A9B77A', radius: '0', font: dot, title: 17, num: 16, ev: 11, border: '2px solid #26331F' },
    { id: 'pixel', bg: '#F4E4C1', ink: '#1B1B2F', sub: '#5A4A34', line: '#D8C290', red: '#D23C3C', blue: '#2F5FC8', today: '#F2B233', todayInk: '#1B1B2F', hi: '#F2B233', hiInk: '#1B1B2F', radius: '0', font: dot, title: 17, num: 16, ev: 11, border: '2px solid #1B1B2F' }
  ];
  var picked = 'diary';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function paint(node, t) { node.style.background = t.bg; node.style.color = t.ink; node.style.fontFamily = t.font; node.style.border = t.border; }
  function draw() {
    var t = themes.filter(function (x) { return x.id === picked; })[0];
    paint(cal, t);
    cal.textContent = '';
    var head = el('div', 'head');
    head.appendChild(el('span', 'month', S.month));
    var meta = el('span', 'meta', '2026 · ' + S.themes[t.id]); meta.style.color = t.sub; meta.style.fontSize = Math.max(16, t.ev + 4) + 'px'; head.appendChild(meta);
    cal.appendChild(head);
    var week = el('div', 'week'); week.style.borderColor = t.line; week.style.color = t.sub; week.style.fontSize = Math.max(13, t.ev + 2) + 'px';
    S.weekdays.forEach(function (w, i) { var d = el('div', null, w); if (i === 0) d.style.color = t.red; if (i === 6) d.style.color = t.blue; week.appendChild(d); });
    cal.appendChild(week);
    var grid = el('div', 'grid');
    for (var i = 0; i < 35; i++) {
      var n = i < 2 ? 29 + i : i - 1, out = i < 2 || n > 31, num = n > 31 ? n - 31 : n, wd = i % 7;
      var trip = !out && num >= 19 && num <= 21, today = !out && num === 24;
      var cell = el('div', 'cell'); cell.style.borderColor = t.line;
      var numBox = el('div', 'num'); numBox.style.fontSize = t.num + 'px';
      var s = el('span', null, String(num));
      s.style.color = today ? t.todayInk : (out ? t.sub : (wd === 0 || num === 25 ? t.red : (wd === 6 ? t.blue : t.ink)));
      if (out) s.style.opacity = '.55';
      if (today) { s.style.background = t.today; s.style.borderRadius = t.radius; }
      numBox.appendChild(s); cell.appendChild(numBox);
      // 여러 날 일정(19~21일)은 앱처럼 한 띠로 잇습니다. 주가 바뀌면 새 줄의 띠가 두 칸을 통째로 덮고 제목을 다시 씁니다.
      var label = trip ? (num === 21 ? '\u00A0' : S.trip) : (out ? '' : (S.events[num] || ''));
      var ev = el('div', 'ev', label); ev.style.fontSize = t.ev + 'px';
      if (trip && num !== 21) { ev.style.background = t.hi; ev.style.color = t.hiInk; }
      if (num === 19 && !out) { ev.classList.add('span-end'); }
      if (num === 20 && !out) { ev.classList.add('span-two'); }
      cell.appendChild(ev); grid.appendChild(cell);
    }
    cal.appendChild(grid);
    Array.prototype.forEach.call(document.querySelectorAll('.widgets div'), function (w) { paint(w, t); w.style.fontSize = (t.ev + 3) + 'px'; });
    Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (b) { b.setAttribute('aria-pressed', b.dataset.theme === picked ? 'true' : 'false'); });
  }
  var tiles = document.getElementById('tiles');
  themes.forEach(function (t) {
    var b = el('button', 'tile'); b.type = 'button'; b.dataset.theme = t.id; paint(b, t);
    var name = el('div', 'name', S.themes[t.id]); name.style.fontSize = t.title + 'px'; b.appendChild(name);
    var days = el('div', 'days'); days.style.fontSize = Math.max(17, t.num) + 'px';
    var red = el('span', null, '20 '); red.style.color = t.red; days.appendChild(red);
    days.appendChild(document.createTextNode('21 22 '));
    var td = el('b', null, '24'); td.style.background = t.today; td.style.color = t.todayInk; td.style.borderRadius = t.radius; days.appendChild(td);
    b.appendChild(days);
    b.addEventListener('click', function () { picked = t.id; draw(); });
    tiles.appendChild(b);
  });
  draw();
})();
