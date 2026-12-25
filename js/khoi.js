// Các khối nội dung bài giảng, dùng chung cho chế độ giảng dạy và trang bài học.
(function () {
  function an(h, i, lop) { return '<span class="da' + (lop ? ' ' + lop : '') + '" data-i="' + i + '">' + h + '</span>'; }
  function so(i) { return ' style="--i:' + i + '"'; }
  // dem.n đếm số phần ẩn. Trên trang bài học (dem.mo) mọi đáp án hiện sẵn, trừ câu hỏi tương tác.
  window.khoiHtml = function (b, dem) {
    function A(t, lop) { return dem.mo ? esc(t) : an(esc(t), dem.n++, lop); }
    switch (b.k) {
      case 'so': return '<p class="so-to" style="--n:' + Math.max(4, String(b.t).length) + '">' + esc(b.t) + '</p>';
      case 'hoi': return '<p class="hoi">' + esc(b.t) + '</p>';
      case 'p': return '<p>' + esc(b.t) + '</p>';
      case 'viec': return '<p class="viec">' + bt('notebook-pen') + '<span>' + esc(b.t) + '</span></p>';
      case 'chot': return '<p class="chot">' + bt('lightbulb') + '<span>' + esc(b.t) + '</span></p>';
      case 'ds': return '<ul>' + b.y.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      case 'an': return '<p class="tra">' + A(b.t) + '</p>';
      case 'da': return '<dl class="cap">' + b.y.map(function (x, i) { return '<div class="tung"' + so(i) + '><dt>' + esc(x[0]) + '</dt><dd>' + A(x[1]) + '</dd></div>'; }).join('') + '</dl>';
      case 'ba': return '<div class="ba">' + b.y.map(function (x, i) { return '<div class="tung"' + so(i) + '><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';
      case 'chuoi': return '<p class="chuoi">' + b.y.map(function (x, i) { return '<span class="tung"' + so(i) + '>' + (b.an && i ? A(x) : esc(x)) + '</span>'; }).join(bt('arrow-right')) + '</p>';
      case 'bang': return '<div class="cuon"><table class="vien"><thead><tr>' + b.dau.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.hang.map(function (r) { var i = dem.n++; return '<tr>' + r.map(function (x, c) { return '<td>' + (!dem.mo && b.an.indexOf(c) >= 0 ? an(esc(x), i) : esc(x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      case 'the': return '<div class="the-vd" data-n="' + b.y.length + '">' + b.y.map(function (x, i) { return '<div class="tung"' + so(i) + '><i>' + bt(x[0]) + '</i><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></div>'; }).join('') + '</div>';
      case 'buoc': return '<ol class="cac-buoc">' + b.y.map(function (x) { var h = '<b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span>'; return '<li>' + (dem.mo ? h : an(h, dem.n++, 'lan')) + '</li>'; }).join('') + '</ol>';
      case 'thoai': var ai = []; return '<div class="thoai">' + b.y.map(function (x) { if (ai.indexOf(x[0]) < 0) ai.push(x[0]); var h = '<b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span>'; return '<p class="ben-' + ai.indexOf(x[0]) % 2 + '">' + (dem.mo ? h : an(h, dem.n++, 'lan')) + '</p>'; }).join('') + '</div>';
      case 'loi': return '<div class="loi-hay">' + b.y.map(function (x, i) { return '<div class="tung"' + so(i) + '><p class="sai">' + bt('circle-x') + '<span>' + esc(x[0]) + '</span></p><p class="dung">' + bt('circle-check') + '<span>' + A(x[1]) + '</span></p></div>'; }).join('') + '</div>';
      case 'tn': return '<div class="tn" data-i="' + dem.n++ + '" data-dung="' + b.dung + '"><p class="hoi">' + esc(b.t) + '</p><div class="lua">' + b.pa.map(function (x, i) { return '<button class="tung" data-lam="tn" data-c="' + i + '"' + so(i) + '><i>' + 'ABCDEF'.charAt(i) + '</i><span>' + esc(x) + '</span></button>'; }).join('') + '</div><p class="gt" aria-live="polite" hidden>' + bt('lightbulb') + '<span>' + esc(b.gt) + '</span></p></div>';
      case 'phan': return '<div class="phan" data-i="' + dem.n++ + '" data-y="' + esc(JSON.stringify(b.y)) + '"><div class="dang" aria-live="polite"></div><div class="nha">' + b.nhom.map(function (x, i) { return '<div><button data-lam="phan" data-c="' + i + '" data-mau="' + i % 3 + '">' + esc(x) + '</button><ul></ul></div>'; }).join('') + '</div></div>';
    }
    return '';
  };
  window.phao = function (e) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var d = document.createElement('div'), r = e.getBoundingClientRect(), h = ''; d.className = 'phao'; d.setAttribute('aria-hidden', 'true');
    d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.top + r.height / 2 + 'px';
    for (var i = 0; i < 26; i++) h += '<i style="--x:' + Math.round(Math.cos(i * 0.9) * (70 + i * 7)) + 'px;--y:' + Math.round(Math.sin(i * 0.9) * (50 + i * 5) - 60) + 'px;background:' + ['#f5b82e', '#1f5fb4', '#e0342b', '#0c7a5c', '#7237a6'][i % 5] + '"></i>';
    d.innerHTML = h; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1100);
  };
  // Trắc nghiệm nhanh
  window.moTn = function (e, mo) {
    e.classList.toggle('lo', mo); $('.gt', e).hidden = !mo;
    $$('.lua button', e).forEach(function (n) { n.classList.toggle('dung', mo && n.dataset.c === e.dataset.dung); if (!mo) n.classList.remove('sai'); });
  };
  Lam.tn = function (n) {
    var e = n.closest('.tn'); if (e.classList.contains('lo')) return;
    if (n.dataset.c === e.dataset.dung) { moTn(e, true); phao(n); if (window.khoiXong) khoiXong(e); }
    else { n.classList.add('sai'); bao('Chưa đúng, thử lại nhé'); }
  };
  // Trò chơi xếp nhóm
  function trang(e) { return e._t || (e._t = { y: JSON.parse(e.dataset.y), i: 0, dung: 0, sai: 0 }); }
  function them(e, x) { var l = document.createElement('li'); l.innerHTML = '<b>' + esc(x[0]) + '</b><span>' + esc(x[2]) + '</span>'; $$('.nha ul', e)[x[1]].appendChild(l); }
  window.vePhan = function (e) {
    var t = trang(e), x = t.y[t.i];
    $('.dang', e).innerHTML = x ? '<span class="phu">Mục ' + (t.i + 1) + '/' + t.y.length + ', xếp vào nhóm nào?</span><p class="muc-xep">' + esc(x[0]) + '</p>' : '<p class="chot">' + bt('star') + '<span>Đã xếp xong! ' + (t.sai || t.dung ? 'Đúng ngay lần đầu ' + t.dung + '/' + t.y.length + ' mục.' : 'Đây là đáp án.') + '</span></p><button class="n" data-lam="phan-lai">' + bt('rotate-ccw') + 'Chơi lại</button>';
    e.classList.toggle('lo', !x);
  };
  window.moPhan = function (e, mo) {
    var t = trang(e); if (mo) { while (t.i < t.y.length) them(e, t.y[t.i++]); } else { $$('.nha ul', e).forEach(function (u) { u.innerHTML = ''; }); e._t = null; }
    vePhan(e);
  };
  Lam.phan = function (n) {
    var e = n.closest('.phan'), t = trang(e), x = t.y[t.i]; if (!x) return;
    if (+n.dataset.c === x[1]) { if (!t.lo) t.dung++; t.lo = 0; them(e, x); t.i++; vePhan(e); if (t.i === t.y.length) { phao($('.dang', e)); if (window.khoiXong) khoiXong(e); } }
    else { t.lo = 1; t.sai++; var m = $('.muc-xep', e); m.classList.remove('lac'); void m.offsetWidth; m.classList.add('lac'); bao('Chưa đúng, thử nhóm khác'); }
    if (window.khoiDoi) khoiDoi();
  };
  Lam['phan-lai'] = function (n) { var e = n.closest('.phan'); moPhan(e, false); if (window.khoiMoLai) khoiMoLai(e); };
})();
