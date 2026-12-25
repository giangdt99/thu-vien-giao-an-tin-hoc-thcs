// Phần lõi: nạp dữ liệu, ghi nhớ trên trình duyệt, tiện ích.
(function () {
  var cho = {}, co = {};
  // Bản xem qua link gộp nhiều phần của một bài vào một tệp; bản trên máy để riêng từng tệp.
  function tep(k) { var m = CAU_HINH.link && /^([^/]+)[/](.+)$/.exec(k); return !m ? k : m[1] === 'de' ? 'd/' + m[2].slice(0, 4) : m[1] === 'slide' ? 's/' + m[2] : m[1] === 'tai' ? 't/' + m[2] : k === 'anh/nho' ? 'anh-nho' : 'b/' + m[2]; }
  window.TV = {
    nhan: function (k, x) { co[k] = x; if (cho[k]) cho[k].forEach(function (f) { f[0](x); }); delete cho[k]; },
    // Nạp bằng thẻ script để chạy được cả khi mở tệp trên máy, không cần máy chủ.
    nap: function (k) {
      if (co[k]) return Promise.resolve(co[k]);
      return new Promise(function (ok, hong) {
        if (cho[k]) return cho[k].push([ok, hong]);
        cho[k] = [[ok, hong]];
        var s = document.createElement('script'); s.src = 'data/' + tep(k) + '.js';
        s.onerror = function () { s.remove(); var ds = cho[k] || []; delete cho[k]; ds.forEach(function (f) { f[1](new Error('Không nạp được ' + k)); }); };
        document.body.appendChild(s);
      });
    },
    get ml() { return co['muc-luc']; },
    bai: function (id) { return TV.ml.bai.find(function (b) { return b.id === id; }); },
    de: function (id) { return TV.ml.de.find(function (b) { return b.id === id; }); }
  };
  // Hình: bản trên máy đọc từ assets/, bản xem qua link nhúng sẵn trong tệp dữ liệu.
  var kho = {};
  window.srcAnh = function (p) { return !CAU_HINH.link ? 'src="assets/' + esc(p) + '"' : kho[p] ? 'src="' + kho[p] + '"' : 'data-a="' + esc(p) + '"'; };
  window.napAnh = function (k) {
    if (!CAU_HINH.link) return Promise.resolve();
    return TV.nap(k).then(function (x) {
      Object.keys(x).forEach(function (p) { if (k !== 'anh/nho' || !kho[p]) kho[p] = x[p]; });
      $$('img[data-a]').forEach(function (i) { var u = kho[i.dataset.a]; if (u) { i.src = u; i.removeAttribute('data-a'); } });
    }).catch(function () { /* thiếu hình thì vẫn hiện chữ thay thế */ });
  };
  var tam = {};
  window.Nho = {
    lay: function (k, m) { try { var v = localStorage.getItem('tvga.' + k); return v ? JSON.parse(v) : m; } catch (e) { return k in tam ? tam[k] : m; } },
    ghi: function (k, v) { tam[k] = v; try { localStorage.setItem('tvga.' + k, JSON.stringify(v)); } catch (e) { /* trình duyệt chặn lưu: chỉ nhớ đến khi đóng trang */ } },
    thich: function (id) { return Nho.lay('thich', []).indexOf(id) >= 0; },
    doiThich: function (id) { var d = Nho.lay('thich', []), i = d.indexOf(id); if (i < 0) d.unshift(id); else d.splice(i, 1); Nho.ghi('thich', d); return i < 0; },
    xem: function (id) { Nho.ghi('gan', [id].concat(Nho.lay('gan', []).filter(function (x) { return x !== id; })).slice(0, 12)); }
  };
  window.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  window.kd = function (s) { return String(s).toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); };
  window.$ = function (q, g) { return (g || document).querySelector(q); };
  window.$$ = function (q, g) { return [].slice.call((g || document).querySelectorAll(q)); };
  var hen; window.bao = function (t) { var b = $('#bao'); b.textContent = t; b.className = 'mo'; clearTimeout(hen); hen = setTimeout(function () { b.className = ''; }, 2600); };
  // Mỗi nút ghi data-lam="tên"; hàm xử lí đăng kí ở đây.
  window.Lam = {};
  document.addEventListener('click', function (ev) {
    var e = ev.target.closest('[data-lam]'); if (!e || !Lam[e.dataset.lam]) return;
    if (e.tagName === 'A') ev.preventDefault();
    Lam[e.dataset.lam](e, ev);
  });
})();
