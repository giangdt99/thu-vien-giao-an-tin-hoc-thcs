// Khung trang, tìm kiếm chung, chế độ sáng tối và điều hướng theo phần sau dấu #.
(function () {
  var MUC = [['tong-quan', 'house', 'Tổng quan'], ['giao-an', 'library', 'Thư viện giáo án'], ['de', 'clipboard-check', 'Đề kiểm tra'], ['yeu-cau', 'target', 'Yêu cầu cần đạt'], ['yeu-thich', 'star', 'Yêu thích'], ['gan-day', 'clock', 'Xem gần đây']];
  $('#ben').innerHTML = '<a class="hieu" href="#tong-quan"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="var(--chinh-dam)"/><path d="M10 12h20M20 12v17" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="26" y="24" width="7" height="7" rx="1.5" fill="var(--nhan)"/></svg><span><b>Tin học THCS</b>Thư viện giáo án</span></a><nav>' + MUC.map(function (m) { return '<a href="#' + m[0] + '" data-m="' + m[0] + '">' + bt(m[1]) + m[2] + '</a>'; }).join('') + '</nav><p class="phu nho">Phiên bản 2.0</p>';
  $('#dau').innerHTML = '<button class="n tron" data-lam="menu" aria-label="Mở điều hướng" aria-expanded="false">' + bt('menu') + '</button><div class="tim" role="search">' + bt('search') + '<input id="q" type="search" placeholder="Tìm bài, đề, yêu cầu cần đạt" aria-label="Tìm trong toàn bộ thư viện" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="goi"><kbd>/</kbd><div id="goi" role="listbox" hidden></div></div><button class="n tron" data-lam="mau" aria-label="Đổi chế độ sáng tối" title="Đổi chế độ sáng tối"></button>';

  var goc = document.documentElement, luu = Nho.lay('mau', '');
  function datMau(m) { goc.dataset.theme = m; $('[data-lam=mau]').innerHTML = bt(m === 'dark' ? 'sun' : 'moon'); }
  datMau(luu || goc.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'));
  Lam.mau = function () { var m = goc.dataset.theme === 'dark' ? 'light' : 'dark'; Nho.ghi('mau', m); datMau(m); };
  function menu(m) { document.body.classList.toggle('mo-ben', m); $('#che').hidden = !m; $('[data-lam=menu]').setAttribute('aria-expanded', m); }
  Lam.menu = function () { menu(!document.body.classList.contains('mo-ben')); }; $('#che').onclick = function () { menu(false); };

  // Tìm kiếm
  var kho, q = $('#q'), goi = $('#goi'), vi = -1;
  function lap() {
    kho = TV.ml.bai.map(function (b) { return { l: 'Lớp ' + b.lop, t: 'Bài ' + b.bai + '. ' + b.ten, u: 'bai-' + b.id, k: kd('lop ' + b.lop + ' bai ' + b.bai + ' ' + b.ten), x: kd(b.chuDe + ' ' + b.muc) }; })
      .concat(TV.ml.de.map(function (d) { return { l: 'Đề', t: d.ten + ', Tin học ' + d.lop, u: 'de-' + d.id, k: kd('de kiem tra ' + d.ten + ' lop ' + d.lop + ' tin hoc ' + d.lop + ' hoc ki ' + d.hk + ' hk' + d.hk), x: kd(d.bai.join(' ')) }; }))
      .concat(TV.ml.yc.map(function (y) { return { l: y.ma, t: y.nguyen_van, u: 'yeu-cau-lop' + y.lop, k: kd(y.ma + ' ' + y.nguyen_van), x: kd(y.noi_dung) }; }));
  }
  function tim() {
    var s = kd(q.value), tu = s.split(' '); vi = -1; if (!s) return dong(); if (!kho) lap();
    var ra = kho.map(function (d, i) { var h = d.k + ' ' + d.x; if (!tu.every(function (t) { return h.indexOf(t) >= 0; })) return 0; return [d.k.indexOf(s) >= 0 ? 0 : tu.every(function (t) { return d.k.indexOf(t) >= 0; }) ? 1 : 2, i, d]; }).filter(Boolean).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    goi.innerHTML = ra.length ? ra.slice(0, 8).map(function (r, i) { return '<a role="option" id="g' + i + '" aria-selected="false" href="#' + r[2].u + '"><span class="nhan">' + esc(r[2].l) + '</span><span>' + esc(r[2].t) + '</span></a>'; }).join('') + (ra.length > 8 ? '<p class="phu nho">Còn ' + (ra.length - 8) + ' kết quả, gõ thêm từ để thu hẹp.</p>' : '') : '<p class="phu">Không tìm thấy. Thử ít từ hơn, có dấu hay không dấu đều được.</p>';
    goi.hidden = false; q.setAttribute('aria-expanded', 'true');
  }
  function dong() { goi.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); }
  q.addEventListener('input', tim); q.addEventListener('focus', function () { if (q.value) tim(); });
  q.addEventListener('keydown', function (e) {
    var a = $$('a', goi); if (e.key === 'Escape') { dong(); q.blur(); }
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && a.length) { e.preventDefault(); vi = (vi + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; a.forEach(function (x, i) { x.setAttribute('aria-selected', i === vi); }); q.setAttribute('aria-activedescendant', 'g' + vi); a[vi].scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter' && a.length) { e.preventDefault(); a[Math.max(vi, 0)].click(); }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.tim')) dong(); else if (e.target.closest('#goi a')) { dong(); q.value = ''; } });
  addEventListener('keydown', function (e) { if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) && !document.body.classList.contains('dang-day')) { e.preventDefault(); q.focus(); } if (e.key === 'Escape') menu(false); });

  // Điều hướng
  var noi = $('#noi'), luot = 0, TEN = Object.keys(Trang).sort(function (a, b) { return b.length - a.length; });
  function dat(x) { noi.innerHTML = '<div class="trang">' + x.html + '</div>'; document.title = x.ten + ' | Thư viện giáo án Tin học THCS'; if (x.sau) x.sau(noi.firstChild); }
  function loi() { dat({ ten: 'Không mở được', html: '<div class="the">' + trong('triangle-alert', 'Không mở được nội dung', 'Tệp dữ liệu có thể bị thiếu hoặc đường truyền bị ngắt.', '<button class="n dam" data-lam="thu-lai">Thử lại</button>') + '</div>' }); }
  window.Den = function (h) {
    var n = ++luot, t = TEN.find(function (x) { return h === x || h.indexOf(x + '-') === 0; }) || (h ? '' : 'tong-quan'); dongDay(); menu(false); dong();
    $$('#ben nav a').forEach(function (a) { var m = { bai: 'giao-an', phieu: 'giao-an', slide: 'giao-an', 'ban-in': 'giao-an', day: 'giao-an' }[t] || t; if (a.dataset.m === m) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var x = null; try { x = t ? Trang[t](h.slice(t.length + 1)) : null; } catch (e) { console.error(e); return loi(); }
    scrollTo(0, 0);
    if (!x) return dat({ ten: 'Không có trang này', html: '<div class="the">' + trong('inbox', 'Không có trang này', 'Địa chỉ có thể đã đổi.', '<a class="n dam" href="#tong-quan">Về tổng quan</a>') + '</div>' });
    if (!x.then) return dat(x);
    noi.innerHTML = '<div class="trang"><div class="xuong" aria-label="Đang tải"><i></i><i></i><i></i></div></div>';
    x.then(function (y) { if (n === luot) dat(y); }).catch(function (e) { console.error(e); if (n === luot) loi(); });
  };
  function di() { Den(decodeURIComponent(location.hash.slice(1))); }
  Lam['thu-lai'] = di;
  if (!TV.ml) return loi();
  addEventListener('hashchange', function () { di(); noi.focus({ preventScroll: true }); }); di();
})();
napAnh('anh/nho');
