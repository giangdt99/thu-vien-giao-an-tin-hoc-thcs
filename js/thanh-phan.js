// Thành phần dùng lại ở nhiều trang.
window.nhanDuyet = function (x) { return x.duyet ? '<span class="nhan tot">' + bt('circle-check') + 'Đã duyệt</span>' : '<span class="nhan cho">Chưa duyệt</span>'; };
window.tenChuDe = function (t) { return t.replace(/^\d+[ab]?\. /, '').replace(/ \(nhánh [ab]\)/, ''); };
window.nutThich = function (id) {
  var b = Nho.thich(id);
  return '<button class="n tron' + (b ? ' bat' : '') + '" data-lam="thich" data-id="' + id + '" aria-pressed="' + b + '" aria-label="Yêu thích" title="Yêu thích">' + bt('star') + '</button>';
};
window.duongTep = function (x, loai, duoi) { return loai + '/lop-' + x.lop + '/' + x.tep + duoi; };
// Bản trên máy tải thẳng tệp trong thư mục. Bản xem qua link lấy tệp nhúng trong data/t rồi nhờ trang chứa lưu xuống máy; bản này không kèm PDF.
window.nutTai = function (href, chu, kieu, nhan) {
  var chung = ' class="n tai ' + (kieu || '') + '"' + (nhan ? ' aria-label="' + esc(nhan) + '" title="' + esc(nhan) + '"' : ''), ruot = bt('download') + esc(chu);
  if (!CAU_HINH.link) return '<a' + chung + ' href="' + esc(href) + '" download>' + ruot + '</a>';
  return /\.pdf$/.test(href) ? '' : '<button type="button"' + chung + ' data-lam="tai" data-tep="' + esc(href) + '">' + ruot + '</button>';
};
window.duongSlide = function (b) { return 'slides/lop-' + b.lop + '/' + b.tep + '.pptx'; };
// Hai nút tải nhanh trên thẻ bài và trong danh sách.
window.taiNhanh = function (b) {
  var t = 'Bài ' + b.bai + '. ' + b.ten;
  return nutTai(duongTep(b, 'documents', '.docx'), 'Giáo án', 'nho', 'Tải giáo án Word, ' + t) + (b.slide ? nutTai(duongSlide(b), 'PowerPoint', 'nho', 'Tải slide PowerPoint, ' + t) : '');
};
if (CAU_HINH.link) (function () {
  var luu, xin = window.claude && claude.use ? claude.use('downloads').catch(function () { return null; }) : Promise.resolve(null);
  xin.then(function (d) { luu = d; if (!d) document.documentElement.classList.add('khong-tai'); });
  Lam.tai = function (e) {
    var p = e.dataset.tep, ten = p.split('/').pop(), x = TV.ml.bai.concat(TV.ml.de).find(function (b) { return b.tep && ten.replace(/(_Phieu_HS|_Phieu_co_dap_an|_De|_MaTran_DacTa_DapAn)?\.\w+$/, '') === b.tep; });
    if (!luu) return bao('Chức năng tải đang được chuẩn bị, bạn bấm lại sau vài giây.');
    if (e.disabled || !x) return;
    e.disabled = true; bao('Đang lấy tệp...');
    TV.nap('tai/' + x.id + (/\.pptx$/.test(p) ? '-p' : '-w')).then(function (k) {
      var n = atob(k[p]), m = new Uint8Array(n.length); for (var i = 0; i < n.length; i++) m[i] = n.charCodeAt(i);
      return luu.save({ filename: ten, data: new Blob([m], { type: 'application/vnd.openxmlformats-officedocument.' + (/\.pptx$/.test(p) ? 'presentationml.presentation' : 'wordprocessingml.document') }) });
    }).then(function () { bao('Đã gửi tệp ' + ten + ' xuống máy.'); }, function (l) { bao('Chưa tải được tệp. Bạn bấm lại và chọn đồng ý khi được hỏi.'); if (window.console) console.warn('tai', l && (l.code || l.message)); })
      .then(function () { e.disabled = false; });
  };
})();
window.nutIn = function () { return CAU_HINH.link ? '' : '<button class="n" data-lam="in">' + bt('printer') + 'In</button>'; };
window.anhBai = function (b) {
  return b.anh ? '<img ' + srcAnh(b.anh) + ' alt="' + esc(b.anhAlt) + '" loading="lazy">' : minhHoa(b.chuDe);
};
window.theBai = function (b) {
  var link = '#bai-' + b.id;
  return '<article class="the bai" data-lop="' + b.lop + '"><a class="anh" href="' + link + '" tabindex="-1" aria-hidden="true">' + anhBai(b) + '</a>' +
    '<div class="than"><p class="hang"><span class="nhan mau">Lớp ' + b.lop + '</span><span class="nhan">Học kì ' + (b.hk === 1 ? 'I' : 'II') + '</span>' + nhanDuyet(b) + '</p>' +
    '<h3><a href="' + link + '">Bài ' + b.bai + '. ' + esc(b.ten) + '</a></h3>' +
    '<p class="phu nho">' + esc(tenChuDe(b.chuDe)) + '</p>' +
    '<p class="phu nho">Kết nối tri thức, trang ' + esc(b.trang) + ' · ' + b.tiet + ' tiết</p></div>' +
    '<div class="chan"><a class="n dam" href="' + link + '">Xem giáo án</a>' +
    (b.phieu ? '<a class="n" href="#phieu-' + b.id + '">' + b.phieu + ' phiếu</a>' : '') +
    (b.slide ? '<a class="n" href="#slide-' + b.id + '">Slide</a>' : '') +
    '<div class="hang-tai">' + taiNhanh(b) + nutThich(b.id) + '</div></div></article>';
};
window.trong = function (hinh, dau, chu, nut) { return '<div class="trong">' + bt(hinh) + '<b>' + esc(dau) + '</b><p>' + esc(chu) + '</p>' + (nut || '') + '</div>'; };
window.chuaMo = function (x, ten) {
  return '<div class="the">' + trong('notebook-pen', ten, 'Nội dung này đã soạn xong nhưng chưa đưa vào giao diện mới. Hãy mở nội dung mẫu hoặc tải tệp Word.',
    (CAU_HINH.link ? '<a class="n" href="' + CAU_HINH.banCu + '" target="_blank" rel="noopener noreferrer">' + bt('external-link') + 'Xem ở bản đang dùng</a>' : nutTai(x.cau ? duongTep(x, 'exams', '_De.docx') : duongTep(x, 'documents', '.docx'), 'Tải Word')) +
    '<a class="n dam" href="' + (x.cau ? '#de-lop6-giuaki1' : '#bai-tin6-bai1') + '">Mở nội dung mẫu</a>') + '</div>';
};
window.hinhHtml = function (h) {
  var goc = h.loai === 'hinh_goc', ng = goc ? 'Nguồn: ' + (h.link ? '<a href="' + esc(h.link) + '" target="_blank" rel="noopener noreferrer">' + esc(h.nguon) + '</a>' : esc(h.nguon)) + (h.trang ? ', ' + (/^\d/.test(h.trang) ? 'trang ' : '') + esc(h.trang) : '') + '.' : '';
  return '<figure class="hinh"><button data-lam="phong-to" aria-label="Phóng to: ' + esc(h.chu_thich) + '"><img ' + srcAnh(h.tep) + ' alt="' + esc(h.alt) + '" style="width:' + Math.min(h.rong, Math.round(340 * h.rong / h.cao)) + 'px;aspect-ratio:' + h.rong + '/' + h.cao + '" loading="lazy"></button>' +
    '<figcaption><b>' + esc(h.chu_thich) + '</b> ' + (goc ? '<span class="phu">' + ng + '</span>' + (h.quyen === 'chua_ro' ? ' <span class="nhan cho">Chưa rõ quyền sử dụng</span>' : '') : '<span class="nhan">Hình tự xây dựng</span>') + '</figcaption></figure>';
};
Lam.thich = function (e) {
  var b = Nho.doiThich(e.dataset.id); $$('[data-lam=thich][data-id="' + e.dataset.id + '"]').forEach(function (x) { x.classList.toggle('bat', b); x.setAttribute('aria-pressed', b); });
  bao(b ? 'Đã thêm vào mục Yêu thích' : 'Đã bỏ khỏi mục Yêu thích');
};
Lam['in'] = function () { window.print(); };
Lam['phong-to'] = function (e) {
  var d = $('#phong-to'), f = e.closest('figure');
  d.innerHTML = '<button class="n" data-lam="dong-hinh">' + bt('x') + 'Đóng</button>' + $('img', e).outerHTML.replace(' loading="lazy"', '').replace(/ style="[^"]*"/, '') + (f ? '<div>' + ($('figcaption', f) || { innerHTML: '' }).innerHTML + '</div>' : '');
  d.showModal();
};
Lam['dong-hinh'] = function () { $('#phong-to').close(); };
$('#phong-to').addEventListener('click', function (ev) { if (ev.target === this) this.close(); });
Lam['bo-qua'] = function () { $('#noi').focus(); };
