(function () {
  var TEN = { mo: 'Khởi động', kham: 'Hình thành kiến thức', luyen: 'Luyện tập', van: 'Vận dụng', thuc: 'Thực hành' };
  function gon(t) { return t.replace(/^Hoạt động /, '').replace(/ ?\(\d+ phút\)/, '').replace(/ ?\[Bổ sung.*?\]/, ''); }
  function muc(id, hinh, ten, html, mo) { return html ? '<details class="the muc" id="' + id + '"' + (mo ? ' open' : '') + '><summary>' + bt(hinh) + '<h2>' + ten + '</h2>' + bt('chevron-down') + '</summary><div class="doc">' + html + '</div></details>' : ''; }
  function cuaHd(g, i, h) { var so = (/^Hoạt động ([\d.]+?)\.? /.exec(h.ten) || [])[1]; return (g.hinh || []).filter(function (x) { return x.hoat_dong === 'Tiết ' + (i + 1) + ' - Hoạt động ' + so; }); }
  function hd(g, i, h, j) {
    return '<details class="the hd" id="hd-' + i + '-' + j + '" data-hd="' + h.loai + '" open><summary><span class="phut"><b>' + h.phut + '</b>phút</span><span class="tua"><span class="hang"><span class="nhan mau">' + TEN[h.loai] + '</span>' + (h.boSung ? '<span class="nhan" title="Phần này không có trong sách giáo khoa">Bổ sung</span>' : '') + '</span><h3>Hoạt động ' + esc(gon(h.ten)) + '</h3></span>' + bt('chevron-down') + '</summary><div class="doc">' +
      h.muc.join('') + cuaHd(g, i, h).map(hinhHtml).join('') +
      (h.buoc.length ? '<ol class="buoc">' + h.buoc.map(function (b) { return '<li><div>' + b.gv + '</div>' + (b.sp ? '<div class="sp"><span class="phu nho">Sản phẩm dự kiến</span>' + b.sp + '</div>' : '') + '</li>'; }).join('') + '</ol>' : '') + h.sau + kichBan(g, i, j) + '</div></details>';
  }
  // Kịch bản giảng chi tiết: lời giảng, nội dung từng màn và cách tổ chức lớp.
  function kichBan(g, i, j) {
    var q = g.gd && g.gd.tiet[i] && g.gd.tiet[i].hd[j]; if (!q) return '';
    var so = 0; for (var k = 0; k < i; k++) so += g.gd.tiet[k].hd.length;
    return '<details class="kich"><summary>' + bt('message-square-quote') + '<b>Kịch bản giảng chi tiết</b><span class="nhan">' + q.slides.length + ' màn</span>' + bt('chevron-down') + '</summary><ol>' + q.slides.map(function (s) {
      var bs = /^\[Bổ sung\] /.test(s.gv), tt = s.than.filter(function (b) { return b.k !== 'phan'; });
      return '<li><h4>' + esc(s.tieu) + (bs ? ' <span class="nhan">Bổ sung</span>' : '') + (s.them ? ' <span class="nhan cho">Mở rộng, khi còn thời gian</span>' : '') + '</h4><p class="noi">' + bt('message-circle') + '<span>' + esc(s.noi || '') + '</span></p><div class="man-nho">' +
        tt.map(function (b) { return khoiHtml(b.k === 'tn' ? { k: 'da', y: [[b.t, b.pa[b.dung] + '. ' + b.gt]] } : b, { n: 0, mo: true }); }).join('') +
        s.than.filter(function (b) { return b.k === 'phan'; }).map(function (b) { return khoiHtml({ k: 'bang', dau: ['Mục', 'Nhóm', 'Lí do'], hang: b.y.map(function (y) { return [y[0], b.nhom[y[1]], y[2]]; }), an: [] }, { n: 0, mo: true }); }).join('') +
        '</div><p class="to-chuc"><b>Tổ chức lớp:</b> ' + esc(s.gv.replace(/^\[Bổ sung\] /, '')) + '</p></li>';
    }).join('') + '</ol><p><button class="n" data-lam="day-tu" data-id="' + g.id + '" data-h="' + (so + j) + '">' + bt('presentation') + 'Trình chiếu hoạt động này</button></p></details>';
  }
  function luyen(g) {
    if (!g.gd) return ''; var ds = [];
    g.gd.tiet.forEach(function (t) { t.hd.forEach(function (h) { h.slides.forEach(function (s) { s.than.forEach(function (b) { if (b.k === 'tn' || b.k === 'phan') ds.push([s.tieu, b]); }); }); }); });
    return ds.length ? '<section class="tiet" id="luyen"><h2>Luyện tập tương tác</h2><p class="phu">Dùng trên lớp hoặc cho học sinh tự ôn. Kết quả không được lưu hay gửi đi đâu. <span class="nhan">Bổ sung</span></p><div class="luyen">' + ds.map(function (x) { return '<div class="the" data-hd="luyen">' + (x[1].k === 'phan' ? '<h3>' + esc(x[0]) + '</h3>' : '') + khoiHtml(x[1], { n: 0 }) + '</div>'; }).join('') + '</div></section>' : '';
  }
  function tieu(b, g, che) {
    var L = '-' + b.id, m = [['bai', 'book-open', 'Đọc'], ['day', 'presentation', 'Giảng dạy'], ['ban-in', 'printer', 'Bản in']].filter(function (x) { return x[0] !== 'day' || b.day; });
    return '<nav class="duong" aria-label="Đường dẫn"><a href="#giao-an">Thư viện</a>' + bt('chevron-right') + '<a href="#giao-an-lop' + b.lop + '">Lớp ' + b.lop + '</a>' + bt('chevron-right') + '<span>Bài ' + b.bai + '</span></nav>' +
      '<header class="the dau-bai" data-lop="' + b.lop + '"><div class="anh">' + anhBai(b) + '</div><div class="than"><p class="hang"><span class="nhan mau">Lớp ' + b.lop + '</span><span class="nhan">Học kì ' + (b.hk === 1 ? 'I' : 'II') + '</span>' + nhanDuyet(b) + '</p><h1>Bài ' + b.bai + '. ' + esc(b.ten) + '</h1>' +
      '<dl class="tt"><div><dt>Bộ sách</dt><dd>Kết nối tri thức, trang ' + esc(b.trang) + '</dd></div><div><dt>Chủ đề</dt><dd>' + esc(tenChuDe(b.chuDe)) + '</dd></div><div><dt>Thời lượng</dt><dd>' + b.tiet + ' tiết</dd></div></dl>' +
      (g ? '<div class="hang"><div class="nhom" role="group" aria-label="Chế độ xem">' + m.map(function (x) { return '<a class="n" href="#' + x[0] + L + '" aria-pressed="' + (che === x[0]) + '" role="button">' + bt(x[1]) + x[2] + '</a>'; }).join('') + '</div>' + nutTai(duongTep(b, 'documents', '.docx'), 'Tải giáo án Word', 'dam') + (b.slide ? nutTai(duongSlide(b), 'Tải slide PowerPoint', 'dam') : '') + (b.pdf ? nutTai(duongTep(b, 'documents', '.pdf'), 'Giáo án PDF') : '') + nutThich(b.id) + '</div>' : '') + '</div></header>';
  }
  function kem(b) {
    var ds = TV.ml.bai, i = ds.indexOf(b), t = ds[i - 1], s = ds[i + 1];
    function o(x, chu, h) { return x ? '<a class="the" href="#bai-' + x.id + '">' + (h ? '' : bt('chevron-left')) + '<span><span class="phu nho">' + chu + (x.lop !== b.lop ? ', lớp ' + x.lop : '') + '</span><b>Bài ' + x.bai + '. ' + esc(x.ten) + '</b></span>' + (h ? bt('chevron-right') : '') + '</a>' : '<span></span>'; }
    return '<nav class="truoc-sau" aria-label="Bài khác">' + o(t, 'Bài trước', 0) + o(s, 'Bài tiếp theo', 1) + '</nav>';
  }
  function ycHtml(b) {
    return '<ul class="yc-bai">' + b.yc.map(function (m) { var y = TV.ml.yc.find(function (z) { return z.ma === m; }); return '<li><span class="nhan">' + m + '</span>' + esc(y.nguyen_van) + '</li>'; }).join('') + '</ul><p class="phu nho">Chưa đối chiếu bản gốc của Bộ. Mã là mã riêng của dự án.</p>';
  }
  function doc(b, g, den) {
    var mt = g.mucTieu.map(function (x) { return '<section class="mt"><h3>' + esc(x.ten.replace(/^\d\. /, '')) + '</h3>' + x.h + '</section>'; }).join('');
    var than = muc('muc-tieu', 'target', 'Mục tiêu', '<div class="ba-mt">' + mt + '</div>', 1) + muc('yeu-cau-bai', 'list-checks', 'Yêu cầu cần đạt', ycHtml(b), 1) + muc('thiet-bi', 'monitor', 'Thiết bị dạy học và học liệu', g.thietBi, 1) +
      g.tiet.map(function (t, i) {
        return '<section class="tiet" id="tiet-' + i + '"><h2>' + esc(t.ten.charAt(0) + t.ten.slice(1).toLowerCase().replace(/^iết/, 'iết')).replace(/(Tiết \d+\. )(.)/, function (_, a, c) { return a + c.toUpperCase(); }) + '</h2><div class="thanh45" role="list" aria-label="Phân bố 45 phút">' + t.hd.map(function (h, j) { return '<a role="listitem" href="#" data-lam="den" data-den="hd-' + i + '-' + j + '" data-hd="' + h.loai + '" style="flex-grow:' + h.phut + '" title="' + esc(gon(h.ten)) + '"><b>' + h.phut + '′</b><span>' + TEN[h.loai] + '</span></a>'; }).join('') + '</div><div class="dong-tg">' + t.hd.map(function (h, j) { return hd(g, i, h, j); }).join('') + '</div></section>';
      }).join('') + luyen(g) +
      '<section class="tiet" id="slide"><h2>Slide bài giảng</h2>' + (b.slide ? '<p class="hang">' + nutTai(duongSlide(b), 'Tải slide PowerPoint', 'dam') + (b.day ? '<a class="n" href="#day-' + b.id + '">' + bt('presentation') + 'Trình chiếu trên trang</a>' : '') + '</p>' + (b.xemSlide ? '<details class="the muc" open><summary>' + bt('image') + '<h3>Xem trước ' + b.xemSlide + ' slide</h3><span class="nhan cho">Có hiện đáp án</span>' + bt('chevron-down') + '</summary><div class="dai-slide">' + Array.apply(0, Array(b.xemSlide)).map(function (_, i) { return '<figure><button data-lam="phong-to" aria-label="Phóng to slide ' + (i + 1) + '"><img ' + srcAnh('slides/' + b.id + '/' + ('0' + (i + 1)).slice(-2) + '.webp') + ' alt="Slide ' + (i + 1) + '" width="1280" height="720" loading="lazy"></button><figcaption>' + (i + 1) + '</figcaption></figure>'; }).join('') + '</div></details>' : '') : '<div class="the">' + trong('presentation', 'Chưa có slide PowerPoint', 'Slide của bài này đang được soạn.' + (b.day ? ' Trong lúc chờ, bạn có thể trình chiếu ngay trên trang.' : ''), b.day ? '<a class="n dam" href="#day-' + b.id + '">Mở chế độ giảng dạy</a>' : '') + '</div>') + '</section>' +
      '<section class="tiet" id="phieu"><h2>Phiếu học tập</h2><p class="hang">' + nutTai(duongTep(b, 'worksheets', '_Phieu_HS.docx'), 'Tải phiếu cho học sinh, Word') + (b.pdf ? nutTai(duongTep(b, 'worksheets', '_Phieu_HS.pdf'), 'Tải phiếu, PDF') : '') + nutTai(duongTep(b, 'worksheets', '_Phieu_co_dap_an.docx'), 'Tải phiếu kèm đáp án') + '</p>' + g.phieu.map(function (p, i) { return muc('phieu-' + i, 'file-text', esc(p.ten.replace(/^PHỤ LỤC \d+\. PHIẾU HỌC TẬP/, 'Phiếu học tập')), p.h, i === 0); }).join('') + muc('dap-an', 'eye-off', 'Đáp án, dành cho giáo viên', g.dapAn) + '</section>' +
      muc('danh-gia', 'clipboard-check', 'Tiêu chí đánh giá', g.danhGia, 1) + muc('nguon', 'library', 'Nguồn tham khảo và phần cần kiểm tra', g.nguon, 1) + g.khac.map(function (k, i) { return muc('khac-' + i, 'file-text', esc(k.ten), k.h, 1); }).join('');
    var ml = [['muc-tieu', 'Mục tiêu'], ['yeu-cau-bai', 'Yêu cầu cần đạt'], ['thiet-bi', 'Thiết bị, học liệu']];
    g.tiet.forEach(function (t, i) { ml.push(['tiet-' + i, 'Tiết ' + (i + 1)]); t.hd.forEach(function (h, j) { ml.push(['hd-' + i + '-' + j, gon(h.ten), 1]); }); });
    if (g.gd) ml.push(['luyen', 'Luyện tập tương tác']);
    ml.push(['slide', 'Slide bài giảng'], ['phieu', 'Phiếu học tập'], ['dap-an', 'Đáp án'], ['danh-gia', 'Đánh giá'], ['nguon', 'Nguồn tham khảo']);
    return {
      ten: 'Bài ' + b.bai + '. ' + b.ten, html: tieu(b, g, 'bai') + '<div class="cot-doc"><nav class="ml" aria-label="Mục lục"><p class="hang"><b>Mục lục</b><button class="n nho" data-lam="mo-het">Thu gọn tất cả</button></p>' + ml.map(function (x) { return '<a href="#" data-lam="den" data-den="' + x[0] + '"' + (x[2] ? ' class="con"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav><div class="noi-dung">' + than + '</div></div>' + kem(b),
      sau: function (goc) {
        if (b.xemSlide) napAnh('slide/' + b.id);
        Nho.xem(b.id); $$('.phan', goc).forEach(vePhan);
        var a = $$('.ml a', goc), d = a.map(function (x) { return document.getElementById(x.dataset.den); }), ch = 0;
        function dat() { ch = 0; if (!goc.isConnected || !a[0].isConnected) return removeEventListener('scroll', nghe); var k = 0; d.forEach(function (x, i) { if (x && x.getBoundingClientRect().top < 140) k = i; }); a.forEach(function (x, i) { if (i === k) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); }); }
        function nghe() { if (!ch) ch = requestAnimationFrame(dat); }
        addEventListener('scroll', nghe, { passive: true }); dat();
        if (den) Lam.den({ dataset: { den: den } });
      }
    };
  }
  function banIn(b, g) {
    var hinh = Nho.lay('in-hinh', true);
    return {
      ten: 'Bản in: Bài ' + b.bai + '. ' + b.ten, html: tieu(b, g, 'ban-in') + '<div class="the thanh-in">' + (CAU_HINH.link ? '<p>Bản xem qua link không in được. Nút In có trên bản đặt ở máy.</p>' : nutIn()) + '<label><input type="checkbox" id="in-hinh"' + (hinh ? ' checked' : '') + '> In kèm hình</label><label><input type="checkbox" id="in-da" checked> In kèm đáp án</label></div>' +
        '<article class="giay doc">' + g.dau + '<h2>I. Mục tiêu</h2>' + g.mucTieu.map(function (x) { return '<h3>' + esc(x.ten) + '</h3>' + x.h; }).join('') + '<h2>II. Thiết bị dạy học và học liệu</h2>' + g.thietBi + '<h2>III. Tiến trình dạy học</h2>' +
        g.tiet.map(function (t, i) { return '<h3>' + esc(t.ten) + '</h3>' + t.dau + t.hd.map(function (h) { return '<h4>' + esc(h.ten) + '</h4>' + h.muc.join('') + '<div class="co-hinh">' + cuaHd(g, i, h).map(hinhHtml).join('') + '</div><div class="bang"><table class="vien"><thead><tr><th>Hoạt động của GV và HS</th><th>Sản phẩm dự kiến</th></tr></thead><tbody>' + h.buoc.map(function (x) { return '<tr><td>' + x.gv + '</td><td>' + x.sp + '</td></tr>'; }).join('') + '</tbody></table></div>' + h.sau; }).join(''); }).join('') +
        g.phieu.map(function (p) { return '<h2 class="trang-moi">' + esc(p.ten) + '</h2>' + p.h; }).join('') + '<div class="co-da trang-moi"><h2>Đáp án, dành cho giáo viên</h2>' + g.dapAn + '</div><h2>Tiêu chí đánh giá</h2>' + g.danhGia + '<h2>Nguồn và phần cần kiểm tra</h2>' + g.nguon + '</article>',
      sau: function (goc) {
        function dat() { $('.giay', goc).classList.toggle('khong-hinh', !$('#in-hinh').checked); $('.giay', goc).classList.toggle('khong-da', !$('#in-da').checked); Nho.ghi('in-hinh', $('#in-hinh').checked); }
        $('.thanh-in', goc).addEventListener('change', dat); dat(); $$('img', goc).forEach(function (x) { x.loading = 'eager'; });
      }
    };
  }
  function mo(kieu, den) {
    return function (id) {
      var b = TV.bai(id); if (!b) return null;
      if (!b.mo) return { ten: b.ten, html: tieu(b) + chuaMo(b, 'Bài ' + b.bai + '. ' + b.ten) + kem(b) };
      return TV.nap('bai/' + id).then(function (g) { return Promise.all([g.trinhChieu ? TV.nap('giang-day/' + id) : null, napAnh('anh/' + id)]).then(function (r) { var d = r[0]; g.id = id; g.gd = d; return kieu(b, g, den); }); });
    };
  }
  Trang.bai = mo(doc); Trang.phieu = mo(doc, 'phieu'); Trang.slide = mo(doc, 'slide'); Trang['ban-in'] = mo(banIn);
  Lam.den = function (e) { var x = document.getElementById(e.dataset.den); if (!x) return; if (x.tagName === 'DETAILS') x.open = true; x.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  Lam['mo-het'] = function (e) { var d = $$('.noi-dung details:not(.kich)'), dong = e.textContent.indexOf('Thu') === 0; d.forEach(function (x) { x.open = !dong; }); e.textContent = dong ? 'Mở tất cả' : 'Thu gọn tất cả'; };
})();
