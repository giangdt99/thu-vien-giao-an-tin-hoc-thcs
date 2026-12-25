(function () {
  var loc = { lop: '', hk: '', chude: '', duyet: '', sap: 'sach', q: '' };
  var CD = { cong: 'Máy tính và cộng đồng', mang: 'Mạng máy tính và Internet', luu: 'Tổ chức, tìm kiếm thông tin', dao: 'Đạo đức, pháp luật, văn hoá', ung: 'Ứng dụng tin học', giai: 'Giải quyết vấn đề', nghe: 'Hướng nghiệp' };
  function chon(k, nhan, ds) { return '<label class="chon"><span>' + nhan + '</span><select data-loc="' + k + '">' + ds.map(function (d) { return '<option value="' + d[0] + '"' + (loc[k] === d[0] ? ' selected' : '') + '>' + d[1] + '</option>'; }).join('') + '</select></label>'; }
  function ket() {
    var q = kd(loc.q).split(' ').filter(Boolean);
    var ds = TV.ml.bai.map(function (b, i) { return [b, i]; }).filter(function (x) {
      var b = x[0], t = kd('lop ' + b.lop + ' bai ' + b.bai + ' ' + b.ten + ' ' + b.chuDe + ' ' + b.muc);
      return (!loc.lop || b.lop === loc.lop) && (!loc.hk || b.hk === +loc.hk) && (!loc.chude || maChuDe(b.chuDe) === loc.chude) && (loc.duyet === '' || b.duyet === +loc.duyet) && q.every(function (w) { return t.indexOf(w) >= 0; });
    });
    ds.sort(function (a, b) { return loc.sap === 'ten' ? a[0].ten.localeCompare(b[0].ten, 'vi') : loc.sap === 'tiet' ? b[0].tiet - a[0].tiet || a[1] - b[1] : a[1] - b[1]; });
    ds = ds.map(function (x) { return x[0]; });
    var ds2 = Nho.lay('kieu', 'the') === 'dong';
    return '<p class="phu" role="status">' + ds.length + ' bài học</p>' + (ds.length ? (ds2 ? dong(ds) : '<div class="luoi-bai">' + ds.map(theBai).join('') + '</div>') :
      '<div class="the">' + trong('inbox', 'Không có bài phù hợp', 'Thử bỏ bớt bộ lọc hoặc dùng ít từ hơn.', '<button class="n" data-lam="xoa-loc">Bỏ mọi bộ lọc</button>') + '</div>');
  }
  function dong(ds) {
    return '<div class="the cuon"><table class="ds-bai"><thead><tr><th>Bài học</th><th>Lớp</th><th>Học kì</th><th>Số tiết</th><th>Phiếu</th><th>Trạng thái</th><th>Tải về</th><th><span class="an-chu">Thao tác</span></th></tr></thead><tbody>' + ds.map(function (b) {
      return '<tr data-lop="' + b.lop + '"><td><a href="#bai-' + b.id + '">Bài ' + b.bai + '. ' + esc(b.ten) + '</a><span class="phu nho">' + esc(tenChuDe(b.chuDe)) + '</span></td><td><span class="nhan mau">Lớp ' + b.lop + '</span></td><td>' + (b.hk === 1 ? 'I' : 'II') + '</td><td>' + b.tiet + '</td><td>' + b.phieu + '</td><td>' + nhanDuyet(b) + '</td><td><div class="hang-tai">' + taiNhanh(b) + '</div></td><td>' + nutThich(b.id) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  function ve() { $('#ket').innerHTML = ket(); }
  Trang['giao-an'] = function (p) {
    if (p !== null) { var m; loc = { lop: '', hk: '', chude: '', duyet: '', sap: loc.sap, q: '' }; if ((m = /lop(\d)/.exec(p))) loc.lop = m[1]; if ((m = /hk(\d)/.exec(p))) loc.hk = m[1]; if ((m = /chude-(\w+)/.exec(p))) loc.chude = m[1]; }
    var k = Nho.lay('kieu', 'the');
    return {
      ten: 'Thư viện giáo án' + (loc.lop ? ' lớp ' + loc.lop : ''), html: '<h1>Thư viện giáo án' + (loc.lop ? ' lớp ' + loc.lop : '') + '</h1>' +
        '<form class="the loc" role="search"><label class="chon rong"><span>Tìm trong thư viện</span><input type="search" data-loc="q" autocomplete="off" placeholder="Tên bài hoặc chủ đề, có dấu hoặc không dấu"></label>' +
        chon('lop', 'Lớp', [['', 'Tất cả'], ['6', 'Lớp 6'], ['7', 'Lớp 7'], ['8', 'Lớp 8'], ['9', 'Lớp 9']]) + chon('hk', 'Học kì', [['', 'Cả năm'], ['1', 'Học kì I'], ['2', 'Học kì II']]) +
        chon('chude', 'Chủ đề', [['', 'Tất cả']].concat(Object.keys(CD).map(function (x) { return [x, CD[x]]; }))) + chon('duyet', 'Trạng thái', [['', 'Tất cả'], ['0', 'Chưa duyệt'], ['1', 'Đã duyệt']]) + chon('sap', 'Sắp xếp', [['sach', 'Thứ tự sách'], ['ten', 'Tên A đến Y'], ['tiet', 'Nhiều tiết trước']]) +
        '<div class="nhom" role="group" aria-label="Kiểu hiển thị"><button type="button" class="n" data-lam="kieu" data-k="the" aria-pressed="' + (k === 'the') + '">' + bt('layout-grid') + 'Thẻ</button><button type="button" class="n" data-lam="kieu" data-k="dong" aria-pressed="' + (k === 'dong') + '">' + bt('list') + 'Dòng</button></div></form>' +
        '<div id="ket">' + ket() + '</div>',
      sau: function (g) {
        var f = $('.loc', g); f.addEventListener('submit', function (e) { e.preventDefault(); });
        f.addEventListener('input', function (e) { loc[e.target.dataset.loc] = e.target.value; ve(); });
      }
    };
  };
  Lam.kieu = function (e) { Nho.ghi('kieu', e.dataset.k); $$('[data-lam=kieu]').forEach(function (x) { x.setAttribute('aria-pressed', x === e); }); ve(); };
  Lam['xoa-loc'] = function () { if (location.hash === '#giao-an') Den('giao-an'); else location.hash = 'giao-an'; };
  function danhSach(ten, khoa, hinh, rong) {
    return function () {
      var ds = Nho.lay(khoa, []).map(TV.bai).filter(Boolean);
      return { ten: ten, html: '<h1>' + ten + '</h1>' + (ds.length ? '<div class="luoi-bai">' + ds.map(theBai).join('') + '</div>' : '<div class="the">' + trong(hinh, 'Chưa có bài nào', rong, '<a class="n dam" href="#giao-an">Đến thư viện</a>') + '</div>') + '<p class="phu nho">Danh sách này chỉ lưu trên trình duyệt đang dùng.</p>' };
    };
  }
  Trang['yeu-thich'] = danhSach('Yêu thích', 'thich', 'star', 'Bấm ngôi sao trên một bài để giữ lại ở đây.');
  Trang['gan-day'] = danhSach('Xem gần đây', 'gan', 'clock', 'Bài bạn mở sẽ hiện ở đây.');
})();
