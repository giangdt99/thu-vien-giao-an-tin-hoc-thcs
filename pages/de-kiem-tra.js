(function () {
  var MUC = { B: 'Nhận biết', H: 'Thông hiểu', V: 'Vận dụng' }, L = null, nhip = 0;
  Trang.de = function (id) {
    if (!id || /^loc/.test(id)) {
      var f = /loc-(\w+)/.exec(id || ''), k = f ? f[1] : '';
      var ds = TV.ml.de.filter(function (d) { return !k || k === 'hk' + d.hk || k === 'lop' + d.lop || k === (d.giua ? 'giua' : 'cuoi'); });
      var nut = [['', 'Tất cả'], ['lop6', 'Lớp 6'], ['lop7', 'Lớp 7'], ['lop8', 'Lớp 8'], ['lop9', 'Lớp 9'], ['hk1', 'Học kì I'], ['hk2', 'Học kì II'], ['giua', 'Giữa kì'], ['cuoi', 'Cuối kì']];
      return {
        ten: 'Đề kiểm tra', html: '<h1>Đề kiểm tra</h1><nav class="loc-nhanh" aria-label="Phân loại">' + nut.map(function (n) { return '<a class="n" href="#de' + (n[0] ? '-loc-' + n[0] : '') + '"' + (n[0] === k ? ' aria-current="true"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav><div class="luoi-de">' + ds.map(function (d) {
          return '<article class="the de" data-lop="' + d.lop + '"><p class="hang"><span class="nhan mau">Lớp ' + d.lop + '</span>' + nhanDuyet(d) + '</p><h3><a href="#de-' + d.id + '">' + d.ten + '</a></h3><p class="phu nho">' + d.cau + ' câu · 45 phút · 10 điểm</p><p class="nho">' + d.bai.map(function (b) { return esc(b.replace(/\. .*/, '')); }).join(', ') + '</p><p class="hang"><a class="n dam" href="#de-' + d.id + '">Xem bộ đề</a>' + nutTai(duongTep(d, 'exams', '_De.docx'), 'Tải đề', '', 'Tải đề Word, ' + d.ten + ' lớp ' + d.lop) + '</p></article>';
        }).join('') + '</div>'
      };
    }
    var d = TV.de(id); if (!d) return null; var ten = d.ten + ', Tin học ' + d.lop;
    var dau = '<nav class="duong" aria-label="Đường dẫn"><a href="#de">Đề kiểm tra</a>' + bt('chevron-right') + '<a href="#de-loc-lop' + d.lop + '">Lớp ' + d.lop + '</a>' + bt('chevron-right') + '<span>' + d.ten + '</span></nav>';
    if (!d.mo) return { ten: ten, html: dau + chuaMo(d, ten) };
    return TV.nap('de/' + id).then(function (g) {
      var t = [['de', 'file-text', 'Đề kiểm tra', '<article class="giay doc">' + g.de + '</article>'], ['ma-tran', 'table', 'Ma trận', '<article class="giay doc">' + g.dau + g.maTran + '</article>'], ['dac-ta', 'list-checks', 'Bản đặc tả', '<article class="giay doc">' + g.dacTa + '</article>'], ['dap-an', 'clipboard-check', 'Đáp án, hướng dẫn chấm', '<article class="giay doc">' + g.dapAn + '</article>']];
      if (g.cau) t.push(['lam', 'pencil', 'Làm bài trực tuyến', '<div id="lam"></div>']);
      return {
        ten: ten, html: dau + '<header class="the dau-de" data-lop="' + d.lop + '"><p class="hang"><span class="nhan mau">Lớp ' + d.lop + '</span><span class="nhan">Học kì ' + (d.hk === 1 ? 'I' : 'II') + '</span>' + nhanDuyet(d) + '</p><h1>' + ten + '</h1><p class="phu">' + d.cau + ' câu · 45 phút · 10 điểm · ' + d.bai.map(esc).join('; ') + '</p><p class="hang">' +
          nutTai(duongTep(d, 'exams', '_De.docx'), 'Tải đề Word', 'dam') + (d.pdf ? nutTai(duongTep(d, 'exams', '_De.pdf'), 'Tải đề PDF') : '') + nutTai(duongTep(d, 'exams', '_MaTran_DacTa_DapAn.docx'), 'Tải ma trận, đáp án Word') + (d.pdf ? nutTai(duongTep(d, 'exams', '_MaTran_DacTa_DapAn.pdf'), 'Tải ma trận, đáp án PDF') : '') + nutIn() + '</p></header>' +
          '<div class="tab" role="tablist">' + t.map(function (x, i) { return '<button role="tab" id="t-' + x[0] + '" aria-controls="p-' + x[0] + '" aria-selected="' + !i + '" tabindex="' + (i ? -1 : 0) + '" data-lam="tab">' + bt(x[1]) + x[2] + '</button>'; }).join('') + '</div>' +
          t.map(function (x, i) { return '<div role="tabpanel" id="p-' + x[0] + '" aria-labelledby="t-' + x[0] + '"' + (i ? ' hidden' : '') + '>' + x[3] + '</div>'; }).join(''),
        sau: function (goc) {
          if (g.cau) { L = { d: d, g: g }; gioiThieu(); }
          $('.tab', goc).addEventListener('keydown', function (e) { var b = $$('[role=tab]', this), i = b.indexOf(document.activeElement), k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k && i >= 0) { var n = b[(i + k + b.length) % b.length]; n.focus(); n.click(); } });
        }
      };
    });
  };
  Lam.tab = function (e) { $$('[role=tab]').forEach(function (b) { var c = b === e; b.setAttribute('aria-selected', c); b.tabIndex = c ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !c; }); };
  function tuCham(c) { return c.dang !== 'TL'; }
  function gioiThieu() {
    var c = L.g.cau, tl = c.filter(function (x) { return !tuCham(x); }), dt = c.filter(tuCham).reduce(function (a, x) { return a + x.diem; }, 0);
    $('#lam').innerHTML = '<div class="the hop gioi"><h2>Làm bài trực tuyến</h2><p>Trang tự chấm ' + (c.length - tl.length) + ' câu, tối đa ' + String(dt).replace('.', ',') + ' điểm, và giải thích đáp án. ' + tl.length + ' câu tự luận không được chấm tự động: học sinh làm ra giấy, giáo viên chấm theo hướng dẫn.</p><p class="phu">Bài làm chỉ nằm trên trình duyệt này, không gửi đi đâu. Đáp án có trong các mục bên cạnh, nên hãy dùng để ôn tập, không dùng để kiểm tra lấy điểm.</p><p class="hang"><button class="n dam" data-lam="bat-dau">' + bt('play') + 'Bắt đầu, 45 phút</button><button class="n" data-lam="bat-dau" data-k="1">Làm không tính giờ</button></p></div>';
  }
  function bang(c) {
    if (c.o) return '<div class="o-bit" role="img" aria-label="Hàng ô, từ trái sang phải: ' + c.o.split('').map(function (x) { return x === '1' ? 'đen' : 'trắng'; }).join(', ') + '">' + c.o.split('').map(function (x) { return '<i class="' + (x === '1' ? 'den' : '') + '"></i>'; }).join('') + '</div>';
    var h = c.dong ? '<div class="lenh">' + c.dong.map(function (x) { return '<div>' + esc(x) + '</div>'; }).join('') + '</div>' : '';
    return (c.bang ? '<div class="cuon"><table class="vien">' + c.bang.map(function (r, i) { return '<tr>' + r.map(function (x, j) { return (c.bangdoc ? j : i && (j || !c.tt)) ? '<td>' + esc(x) + '</td>' : '<th>' + esc(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table></div>' : '') + h;
  }
  Lam['bat-dau'] = function (e) {
    var ten = { NLC: 'I. Nhiều lựa chọn', DS: 'II. Đúng – sai', TLN: 'III. Trả lời ngắn', TL: 'IV. Tự luận, làm ra giấy' }, cu = '';
    $('#lam').innerHTML = '<form class="bai-lam"><div class="the thanh-lam"><span id="da-lam"></span>' + (e.dataset.k ? '' : '<b id="gio" role="timer"></b>') + '<button class="n dam">Nộp bài</button></div>' + L.g.cau.map(function (c) {
      var h = c.dang !== cu ? '<h2>' + ten[c.dang] + '</h2>' : ''; cu = c.dang; var n = 'c' + c.so;
      return h + '<fieldset class="the cau" data-so="' + c.so + '"><legend>Câu ' + c.so + ' <span class="phu nho">' + String(c.diem).replace('.', ',') + ' điểm</span></legend><p>' + esc(c.dan) + '</p>' + bang(c) +
        (c.dang === 'NLC' ? c.pa.map(function (p, i) { var k = 'ABCD'[i]; return '<label class="pa"><input type="radio" name="' + n + '" value="' + k + '"><b>' + k + '</b><span>' + esc(p) + '</span></label>'; }).join('') :
          c.dang === 'DS' ? c.y.map(function (y, i) { return '<div class="y" role="radiogroup" aria-label="Ý ' + 'abcd'[i] + '"><span><b>' + 'abcd'[i] + ')</b> ' + esc(y[0]) + '</span>' + [['Đ', 'Đúng'], ['S', 'Sai']].map(function (v) { return '<label class="pa"><input type="radio" name="' + n + i + '" value="' + v[0] + '"><span>' + v[1] + '</span></label>'; }).join('') + '</div>'; }).join('') :
            c.dang === 'TLN' ? '<label class="chon"><span>Câu trả lời</span><input type="text" name="' + n + '" autocomplete="off"></label>' : (c.y || []).map(function (y, i) { return '<p>' + 'abcd'[i] + ') ' + esc(y[0]) + '</p>'; }).join('')) + '<div class="kq"></div></fieldset>';
    }).join('') + '<button class="n dam">Nộp bài</button></form>';
    var f = $('.bai-lam'), het = Date.now() + 45 * 60000, tong = L.g.cau.filter(tuCham).length; clearInterval(nhip);
    function dem() { $('#da-lam').textContent = 'Đã làm ' + L.g.cau.filter(function (c) { return tuCham(c) && lay(f, c).every(Boolean); }).length + '/' + tong + ' câu'; }
    f.addEventListener('input', dem); dem();
    f.addEventListener('submit', function (ev) { ev.preventDefault(); cham(f); });
    if (!e.dataset.k) { var chay = function () { var g = $('#gio'); if (!g) return clearInterval(nhip); var s = Math.max(0, Math.ceil((het - Date.now()) / 1000)); g.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); if (!s) { clearInterval(nhip); bao('Hết giờ, bài đã được nộp'); cham(f); } }; chay(); nhip = setInterval(chay, 500); }
    $('#lam').scrollIntoView();
  };
  function lay(f, c) { function v(n) { var x = f.elements[n]; return x ? x.value.trim() : ''; } return c.dang === 'DS' ? c.y.map(function (_, i) { return v('c' + c.so + i); }) : [v('c' + c.so)]; }
  function chuan(s) { s = kd(s).replace(/[“”]/g, '"').replace(/[−–]/g, '-'); return s.replace(/[.,;:!\s]+/g, ' ').trim() || s; }
  function so(x) { return String(Math.round(x * 100) / 100).replace('.', ','); }
  function cham(f) {
    clearInterval(nhip); var tong = 0, max = 0, dung = 0, bo = 0;
    L.g.cau.forEach(function (c) {
      var o = $('[data-so="' + c.so + '"]', f), t = lay(f, c), kq = $('.kq', o), d = 0;
      if (!tuCham(c)) { kq.innerHTML = '<p><b>Hướng dẫn chấm</b></p><ul>' + c.cham.map(function (x) { return '<li>' + esc(x[0]) + ' (' + so(x[1]) + ' điểm)</li>'; }).join('') + '</ul>' + (c.goi ? '<p>' + esc(c.goi) + '</p>' : ''); return; }
      max += c.diem; if (!t.every(Boolean)) bo++;
      if (c.dang === 'NLC') { d = t[0] === c.dung ? c.diem : 0; $$('.pa', o).forEach(function (l) { var v = $('input', l).value; if (v === c.dung) l.classList.add('dung'); else if (v === t[0]) l.classList.add('sai'); }); kq.innerHTML = '<p>Đáp án: <b>' + c.dung + '</b>. ' + esc(c.giai) + '</p>'; }
      if (c.dang === 'DS') { kq.innerHTML = '<ul>' + c.y.map(function (y, i) { var ok = t[i] === y[1]; if (ok) d += c.diem / c.y.length; $$('.y', o)[i].classList.add(ok ? 'dung' : 'sai'); return '<li>' + 'abcd'[i] + ') ' + (y[1] === 'Đ' ? 'Đúng.' : 'Sai. ' + esc(y[4] || '')) + '</li>'; }).join('') + '</ul>'; }
      if (c.dang === 'TLN') { d = t[0] && c.nhan.some(function (n) { return chuan(n) === chuan(t[0]); }) ? c.diem : 0; kq.innerHTML = '<p>Đáp án: <b>' + esc(c.da) + '</b></p>'; }
      tong += d; if (d === c.diem) dung++;
      o.classList.add(d === c.diem ? 'dung' : d ? 'nua' : 'sai'); kq.insertAdjacentHTML('afterbegin', '<p class="diem">' + bt(d ? 'circle-check' : 'circle-x') + so(d) + '/' + so(c.diem) + ' điểm</p>');
    });
    $$('input', f).forEach(function (x) { x.disabled = true; }); $$('button:not([data-lam])', f).forEach(function (x) { x.remove(); });
    $('.thanh-lam', f).outerHTML = '<div class="the hop ket-qua" tabindex="-1"><p class="phu">Điểm phần tự chấm</p><p class="to"><b>' + so(tong) + '</b>/' + so(max) + '</p><p>Đúng hoàn toàn ' + dung + ' câu' + (bo ? ', bỏ trống hoặc làm thiếu ' + bo + ' câu' : '') + '. Điểm này chưa gồm phần tự luận (' + so(10 - max) + ' điểm).</p><p class="phu nho">Lời giải thích của câu nhiều lựa chọn do Claude soạn, chưa được giáo viên duyệt. Câu trả lời ngắn viết khác mẫu có thể bị chấm nhầm, hãy xem lại.</p><button type="button" class="n" data-lam="lam-lai">' + bt('rotate-ccw') + 'Làm lại</button></div>';
    var k = $('.ket-qua', f); k.scrollIntoView({ block: 'center' }); k.focus({ preventScroll: true });
  }
  Lam['lam-lai'] = function () { gioiThieu(); $('#lam').scrollIntoView(); };
})();
