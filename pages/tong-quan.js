window.Trang = {};
Trang['tong-quan'] = function () {
  var ml = TV.ml, B = ml.bai, D = ml.de, lop = ['6', '7', '8', '9'];
  var phieu = B.reduce(function (t, b) { return t + (b.phieu || 0); }, 0), duyet = B.filter(function (b) { return b.duyet; }).length;
  function so(bti, n, chu, href) { return '<a class="the so" href="' + href + '">' + bt(bti) + '<span><b>' + n + '</b>' + chu + '</span></a>'; }
  function dai(ids, rong) {
    var ds = ids.map(TV.bai).filter(Boolean).slice(0, 4);
    return ds.length ? '<ul class="dai">' + ds.map(function (b) { return '<li data-lop="' + b.lop + '"><a href="#bai-' + b.id + '"><span class="anh">' + anhBai(b) + '</span><span><b>Bài ' + b.bai + '. ' + esc(b.ten) + '</b><span class="phu nho">Lớp ' + b.lop + ' · ' + b.tiet + ' tiết</span></span></a></li>'; }).join('') + '</ul>' : rong;
  }
  var cd = {}; B.forEach(function (b) { var m = maChuDe(b.chuDe); (cd[m] = cd[m] || { ten: tenChuDe(b.chuDe), bt: btChuDe(b.chuDe), n: 0, lop: {} }).n++; cd[m].lop[b.lop] = 1; });
  cd.ung.ten = 'Ứng dụng tin học';
  var gan = Nho.lay('gan', []), tiep = TV.bai(gan[0]) || B[0];
  return {
    ten: 'Tổng quan', html:
      '<section class="mo-dau" data-lop="' + tiep.lop + '"><div><p>' + (gan.length ? 'Bài bạn vừa xem' : 'Bắt đầu với') + '</p><h1>Bài ' + tiep.bai + '. ' + esc(tiep.ten) + '</h1><p>Lớp ' + tiep.lop + ' · ' + esc(tenChuDe(tiep.chuDe)) + ' · ' + tiep.tiet + ' tiết</p>' +
      '<p class="hang"><a class="n sang" href="#bai-' + tiep.id + '">' + bt('book-open') + 'Mở giáo án</a>' + (tiep.day ? '<a class="n vien-sang" href="#day-' + tiep.id + '">' + bt('presentation') + 'Giảng dạy</a>' : '') + '</p></div><div class="anh">' + anhBai(tiep) + '</div></section>' +
      '<section class="luoi-so" aria-label="Thống kê">' + so('book-open', B.length, 'giáo án', '#giao-an') + so('clipboard-check', D.length, 'bộ đề kiểm tra', '#de') + so('file-text', phieu, 'phiếu học tập', '#giao-an') + so('target', ml.yc.filter(function (y) { return y.loai !== 'mục cha'; }).length, 'yêu cầu cần đạt', '#yeu-cau') + '</section>' +
      '<section><h2>Khối lớp</h2><div class="luoi-lop">' + lop.map(function (l) {
        var b = B.filter(function (x) { return x.lop === l; }), t = b.reduce(function (a, x) { return a + x.tiet; }, 0);
        return '<article class="the lop" data-lop="' + l + '"><a class="ten" href="#giao-an-lop' + l + '"><span>Lớp</span><b>' + l + '</b></a><div><p><b>' + b.length + '</b> giáo án, ' + t + ' tiết</p><p class="hang">' + [1, 2].map(function (h) { return '<a class="n" href="#giao-an-lop' + l + '-hk' + h + '">Học kì ' + (h === 1 ? 'I' : 'II') + '</a>'; }).join('') + '</p></div></article>';
      }).join('') + '</div></section>' +
      '<div class="hai"><section class="the hop"><h2>Xem gần đây</h2>' + dai(gan, trong('clock', 'Chưa có bài nào', 'Bài bạn mở sẽ hiện ở đây.')) + '</section>' +
      '<section class="the hop"><h2>Yêu thích</h2>' + dai(Nho.lay('thich', []), trong('star', 'Chưa đánh dấu bài nào', 'Bấm ngôi sao trên một bài để giữ lại.')) + '</section></div>' +
      '<div class="hai"><section class="the hop"><h2>Chủ đề Tin học</h2><ul class="chu-de">' + Object.keys(cd).map(function (k) { var x = cd[k]; return '<li><a href="#giao-an-chude-' + k + '">' + bt(x.bt) + '<span><b>' + esc(x.ten) + '</b><span class="phu nho">' + x.n + ' bài, lớp ' + Object.keys(x.lop).join(', ') + '</span></span></a></li>'; }).join('') + '</ul></section>' +
      '<section class="the hop"><h2>Tiến độ duyệt giáo án</h2><p class="phu">Đã duyệt ' + duyet + ' trên ' + B.length + ' giáo án. Nhãn chỉ đổi khi có giáo viên đọc và xác nhận.</p>' + lop.map(function (l) {
        var b = B.filter(function (x) { return x.lop === l; }), d = b.filter(function (x) { return x.duyet; }).length;
        return '<p class="tien" data-lop="' + l + '"><span>Lớp ' + l + '</span><progress max="' + b.length + '" value="' + d + '" aria-label="Lớp ' + l + '"></progress><span>' + d + '/' + b.length + '</span></p>';
      }).join('') + '</section></div>'
  };
};
