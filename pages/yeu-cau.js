Trang['yeu-cau'] = function (p) {
  var l = (/lop(\d)/.exec(p || '') || [])[1] || '6', cu = '', h = '';
  TV.ml.yc.filter(function (y) { return y.lop === l; }).forEach(function (y) {
    if (y.noi_dung !== cu) { h += (cu ? '</ul></section>' : '') + '<section class="the hop"><h2>' + esc(y.noi_dung) + '</h2><ul class="yc-bai">'; cu = y.noi_dung; }
    var b = TV.ml.bai.filter(function (x) { return x.yc.indexOf(y.ma) >= 0; });
    h += '<li><span class="nhan">' + y.ma + '</span><span>' + esc(y.nguyen_van) + (b.length ? '<br><span class="nho">' + b.map(function (x) { return '<a href="#bai-' + x.id + '">Bài ' + x.bai + '</a>'; }).join(', ') + '</span>' : '') + '</span></li>';
  });
  return { ten: 'Yêu cầu cần đạt', html: '<h1>Yêu cầu cần đạt</h1><p class="phu">Lời văn chép từ Chương trình môn Tin học 2018 (Thông tư 32/2018/TT-BGDĐT) qua hai bản đăng lại khớp nhau, chưa đối chiếu bản gốc của Bộ. Mã là mã riêng của dự án; việc gắn yêu cầu với bài là đề xuất.</p><nav class="loc-nhanh" aria-label="Chọn lớp">' + ['6', '7', '8', '9'].map(function (x) { return '<a class="n" href="#yeu-cau-lop' + x + '"' + (x === l ? ' aria-current="true"' : '') + '>Lớp ' + x + '</a>'; }).join('') + '</nav>' + h + '</ul></section>' };
};
