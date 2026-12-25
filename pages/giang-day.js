// Chế độ giảng dạy: một màn hình cho mỗi bước, điều khiển bằng bàn phím.
(function () {
  var S = null, nhip = 0;
  function gio(s) { var a = Math.abs(s); return (s < 0 ? '+' : '') + Math.floor(a / 60) + ':' + ('0' + a % 60).slice(-2); }
  function con() { var h = S.ds[S.i].h, t = S.tg[h]; return Math.ceil((t.con - (t.tu ? Date.now() - t.tu : 0)) / 1000); }
  function veGio() {
    if (!S) return; var c = con(), t = S.tg[S.ds[S.i].h], e = $('#dg');
    e.className = 'dg' + (c <= 0 ? ' het' : c <= 60 ? ' sap' : ''); $('b', e).textContent = gio(c); $('span', e).textContent = c < 0 ? 'quá giờ' : t.tu ? 'đang chạy' : 'còn lại';
    $('[data-lam=d-gio]').innerHTML = bt(t.tu ? 'pause' : 'play') + '<span>' + (t.tu ? 'Dừng' : 'Tính giờ') + '</span>';
  }
  function ve() {
    var x = S.ds[S.i], s = x.s, dem = { n: 0 }, than = s.than.map(function (b) { return khoiHtml(b, dem); }).join(''), h = S.hinh[s.hinh];
    S.tong = dem.n; S.hien = S.nho[S.i] || 0;
    var anh = h && !h.lo_dap_an ? '<figure><button data-lam="phong-to" aria-label="Phóng to hình"><img ' + srcAnh(h.tep) + ' alt="' + esc(h.alt) + '"></button><figcaption>' + esc(h.loai === 'hinh_goc' ? h.nguon + (h.trang ? ', trang ' + h.trang : '') : 'Hình tự xây dựng') + '</figcaption></figure>' : '';
    var rong = h && h.rong / h.cao > 2.3;
    $('#man').innerHTML = '<div class="man' + (anh ? rong ? ' co-anh ngang' : ' co-anh' : '') + '" data-hd="' + x.hd.loai + '" data-huong="' + (S.huong || 1) + '"><p class="vi"><span class="nhan mau">' + esc(x.t) + '</span>' + esc(x.hd.ngan) + (s.them ? '<span class="nhan cho" title="Dùng khi còn thời gian, không tính vào 45 phút">Mở rộng</span>' : '') + '</p><h1 tabindex="-1">' + esc(s.tieu) + '</h1><div class="nd">' + anh + '<div class="chu">' + than + '</div></div></div>';
    $('#ghi').innerHTML = (s.noi ? '<b>Lời giảng gợi ý</b><p class="noi">' + esc(s.noi) + '</p>' : '') + '<b>Tổ chức lớp</b><p>' + esc(s.gv || 'Không có gợi ý.') + '</p>';
    $$('#doan button').forEach(function (b, i) { b.setAttribute('aria-current', i === x.h ? 'step' : 'false'); b.hidden = b.dataset.t !== x.t; });
    $('#stt').textContent = (S.i + 1) + '/' + S.ds.length;
    $('[data-lam=d-truoc]').disabled = !S.i; $('[data-lam=d-sau]').disabled = S.i === S.ds.length - 1;
    $$('#man .phan').forEach(vePhan); veDa(); veGio(); $('#man').scrollTop = 0; vua(); $$('#man img').forEach(function (i) { if (!i.complete) i.onload = vua; });
  }
  // Thu nhỏ chữ và hình vừa đủ để cả màn không phải cuộn.
  function vua() {
    var m = $('#man'), e = $('.man', m), k = 1; if (!e) return;
    e.style.fontSize = ''; e.style.setProperty('--h', 1);
    var c = parseFloat(getComputedStyle(e).fontSize);
    while (m.scrollHeight > m.clientHeight + 2 && k > 0.62) { k -= 0.04; e.style.fontSize = c * k + 'px'; e.style.setProperty('--h', k * k); }
  }
  addEventListener('resize', function () { if (S) vua(); });
  function veDa() {
    $$('#man .da').forEach(function (e) { var m = +e.dataset.i < S.hien; e.classList.toggle('mo', m); if (m) e.removeAttribute('aria-hidden'); else e.setAttribute('aria-hidden', 'true'); });
    $$('#man .tn').forEach(function (e) { var m = +e.dataset.i < S.hien; if (m !== e.classList.contains('lo')) moTn(e, m); });
    $$('#man .phan').forEach(function (e) { var m = +e.dataset.i < S.hien; if (m !== e.classList.contains('lo')) moPhan(e, m); });
    $('[data-lam=d-mot]').disabled = S.hien >= S.tong; vua();
    var n = $('[data-lam=d-da]'); n.disabled = !S.tong; n.innerHTML = bt(S.hien >= S.tong && S.tong ? 'eye-off' : 'eye') + '<span>' + (!S.tong ? 'Đáp án' : S.hien >= S.tong ? 'Ẩn đáp án' : 'Hiện đáp án') + '</span>'; S.nho[S.i] = S.hien;
  }
  function den(i) { if (i >= 0 && i < S.ds.length) { S.huong = i < S.i ? -1 : 1; S.i = i; ve(); } }
  window.khoiXong = function (e) { if (S && $('#man').contains(e)) { S.hien = Math.max(S.hien, +e.dataset.i + 1); veDa(); } };
  window.khoiMoLai = function (e) { if (S && $('#man').contains(e)) { S.hien = Math.min(S.hien, +e.dataset.i); veDa(); } };
  window.khoiDoi = function () { if (S) vua(); };
  function gioBat() { var t = S.tg[S.ds[S.i].h]; if (t.tu) { t.con -= Date.now() - t.tu; t.tu = 0; } else { S.tg.forEach(function (o) { if (o.tu) { o.con -= Date.now() - o.tu; o.tu = 0; } }); t.tu = Date.now(); } veGio(); }
  function rong() { var d = document; try { var p = d.fullscreenElement ? d.exitFullscreen() : $('#day').requestFullscreen(); if (p) p.catch(function () { bao('Trình duyệt không cho mở toàn màn hình ở đây'); }); } catch (e) { bao('Trình duyệt không cho mở toàn màn hình ở đây'); } }
  window.dongDay = function () { if (!S) return; S = null; clearInterval(nhip); if (document.fullscreenElement) document.exitFullscreen(); $('#day').hidden = true; $('#day').innerHTML = ''; document.body.classList.remove('dang-day'); };
  Trang.day = function (id) {
    var b = TV.bai(id); if (!b) return null;
    if (!b.mo || !b.day) return Trang.bai(id);
    return Promise.all([TV.nap('bai/' + id), TV.nap('giang-day/' + id), napAnh('anh/' + id)]).then(function (r) {
      return {
        ten: 'Giảng dạy: ' + b.ten, html: '', sau: function () {
          var hds = [], ds = []; r[1].tiet.forEach(function (t, i) { t.hd.forEach(function (h) { hds.push(h); h.slides.forEach(function (s) { ds.push({ t: 'Tiết ' + (i + 1), hd: h, h: hds.length - 1, s: s }); }); }); });
          var hinh = {}; (r[0].hinh || []).forEach(function (h) { hinh[h.tep] = h; });
          S = { b: b, ds: ds, i: 0, nho: {}, hinh: hinh, tg: hds.map(function (h) { return { con: h.phut * 60000, tu: 0 }; }) };
          Nho.xem(id); document.body.classList.add('dang-day');
          var d = $('#day'); d.hidden = false; d.dataset.lop = b.lop;
          function n(l, h, c, p) { return '<button class="n" data-lam="' + l + '" title="' + c + ', phím ' + p + '">' + bt(h) + '<span>' + c + '</span></button>'; }
          d.innerHTML = '<header><b>Bài ' + b.bai + '. ' + esc(b.ten) + '</b>' + nhanDuyet(b) + '<div id="dg" class="dg" role="timer"><b></b><span></span></div>' + n('d-gio', 'play', 'Tính giờ', 'T') + n('d-lai', 'rotate-ccw', 'Đặt lại', 'R') + n('d-ghi', 'notebook-pen', 'Gợi ý', 'G') + n('d-phim', 'keyboard', 'Phím tắt', '?') + n('d-rong', 'maximize', 'Toàn màn hình', 'F') + n('d-dong', 'x', 'Thoát', 'Esc') + '</header>' +
            '<div id="man" aria-live="polite"></div><aside id="ghi" hidden></aside><aside id="phim" hidden><b>Phím tắt</b><dl><dt>→ hoặc Space</dt><dd>Màn tiếp theo</dd><dt>←</dt><dd>Màn trước</dd><dt>↓ ↑</dt><dd>Hoạt động sau, trước</dd><dt>A</dt><dd>Hiện hoặc ẩn đáp án</dd><dt>S</dt><dd>Hiện từng ý, từng đáp án</dd><dt>1 đến 4</dt><dd>Chọn đáp án hoặc nhóm trong trò chơi</dd><dt>T, R</dt><dd>Tính giờ, đặt lại</dd><dt>G</dt><dd>Gợi ý cho giáo viên</dd><dt>F</dt><dd>Toàn màn hình</dd><dt>Esc</dt><dd>Thoát</dd></dl></aside>' +
            '<footer><button class="n" data-lam="d-truoc">' + bt('chevron-left') + '<span>Trước</span></button><div id="doan">' + hds.map(function (h, i) { return '<button data-lam="d-hd" data-i="' + i + '" data-t="' + ds.find(function (y) { return y.h === i; }).t + '" data-hd="' + h.loai + '" style="flex-grow:' + h.phut + '" title="' + esc(h.ten) + ' (' + h.phut + ' phút)"><span>' + esc(h.ngan) + '</span></button>'; }).join('') + '</div><span id="stt"></span><button class="n" data-lam="d-mot" title="Hiện từng ý, phím S">' + bt('list') + '<span>Hiện từng ý</span></button><button class="n" data-lam="d-da"></button><button class="n dam" data-lam="d-sau"><span>Tiếp</span>' + bt('chevron-right') + '</button></footer>';
          if (Trang.tuHd) { S.i = Math.max(0, ds.findIndex(function (x) { return x.h === Trang.tuHd - 1; })); Trang.tuHd = 0; }
          ve(); nhip = setInterval(veGio, 500);
        }
      };
    });
  };
  function hdDen(k) { var j = S.ds[S.i].h + k, i = S.ds.findIndex(function (x) { return x.h === j; }); if (i >= 0) den(i); }
  function bat(id) { var e = $(id), m = e.hidden; $('#ghi').hidden = $('#phim').hidden = true; e.hidden = !m; }
  function motDa() { if (S.hien < S.tong) { S.hien++; veDa(); } }
  Lam['d-truoc'] = function () { den(S.i - 1); }; Lam['d-sau'] = function () { den(S.i + 1); };
  Lam['d-da'] = function () { S.hien = S.hien >= S.tong ? 0 : S.tong; veDa(); };
  Lam['d-mot'] = motDa; Lam['day-tu'] = function (e) { Trang.tuHd = +e.dataset.h + 1; location.hash = 'day-' + e.dataset.id; }; Lam['d-gio'] = gioBat; Lam['d-lai'] = function () { var h = S.ds[S.i]; S.tg[h.h] = { con: h.hd.phut * 60000, tu: 0 }; veGio(); };
  Lam['d-ghi'] = function () { bat('#ghi'); }; Lam['d-phim'] = function () { bat('#phim'); }; Lam['d-rong'] = rong;
  Lam['d-dong'] = function () { location.hash = 'bai-' + S.b.id; }; Lam['d-hd'] = function (e) { den(S.ds.findIndex(function (x) { return x.h === +e.dataset.i; })); };
  addEventListener('keydown', function (e) {
    if (!S || e.metaKey || e.ctrlKey || e.altKey || $('#phong-to').open) return;
    var k = e.key.toLowerCase(); if ((k === ' ' || k === 'enter') && e.target.closest && e.target.closest('button')) return;
    var f = { arrowright: Lam['d-sau'], pagedown: Lam['d-sau'], ' ': Lam['d-sau'], arrowleft: Lam['d-truoc'], pageup: Lam['d-truoc'], arrowdown: function () { hdDen(1); }, arrowup: function () { hdDen(-1); }, a: Lam['d-da'], s: motDa, t: gioBat, r: Lam['d-lai'], g: Lam['d-ghi'], f: rong, '?': Lam['d-phim'], home: function () { den(0); }, escape: function () { if (!$('#ghi').hidden || !$('#phim').hidden) $('#ghi').hidden = $('#phim').hidden = true; else if (!document.fullscreenElement) Lam['d-dong'](); } }[k];
    if (/^[1-6]$/.test(k)) { var o = $$('#man .tn:not(.lo) .lua button, #man .phan:not(.lo) .nha button')[k - 1]; if (o) o.click(); return; }
    if (f) { e.preventDefault(); f(); }
  });
})();
