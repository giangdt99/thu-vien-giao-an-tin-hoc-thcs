// Hình minh hoạ theo chủ đề, tự vẽ. Dùng khi bài chưa có hình từ tài liệu nguồn.
(function () {
  var M = 'var(--m)', N = 'var(--mn)', T = 'var(--mat)', V = 'var(--nhan)';
  function r(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + f + '"' + (o || '') + '/>'; }
  function d(p) { return '<path d="' + p + '" fill="none" stroke="' + M + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function c(x, y, k, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + f + '"' + (o || '') + '/>'; }
  var S = ' stroke="' + M + '" stroke-width="4"';
  var H = {
    cong: r(90, 32, 140, 88, T, S) + d('M140 146h40M160 120v26') + r(106, 50, 46, 10, M) + r(106, 68, 78, 10, V) + r(106, 86, 60, 10, M) + c(262, 52, 18, V) + d('M262 78v20') + c(56, 104, 14, M),
    mang: d('M160 90L78 48M160 90l84-40M160 90l-74 46M160 90l78 44') + c(160, 90, 26, V, S) + c(78, 48, 17, T, S) + c(244, 50, 17, T, S) + c(86, 136, 17, T, S) + c(238, 134, 17, T, S),
    luu: '<path d="M62 48h54l12 14h80a6 6 0 016 6v66a6 6 0 01-6 6H62a6 6 0 01-6-6V54a6 6 0 016-6z" fill="' + T + '"' + S + '/>' + r(76, 84, 82, 10, M) + r(76, 104, 54, 10, V) + c(222, 104, 28, N, S) + d('M243 125l22 22'),
    dao: '<path d="M160 26l58 20v42c0 34-24 56-58 68-34-12-58-34-58-68V46z" fill="' + T + '"' + S + '/><path d="M132 92l20 20 38-42" fill="none" stroke="' + V + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
    ung: r(58, 34, 118, 112, T, S) + r(74, 52, 70, 10, M) + r(74, 72, 86, 8, N) + r(74, 88, 86, 8, N) + r(74, 104, 56, 8, N) + r(192, 100, 18, 46, M) + r(218, 72, 18, 74, V) + r(244, 48, 18, 98, M),
    giai: r(120, 20, 80, 30, V, S) + d('M160 50v18M118 95H72v26M202 95h46v26') + '<path d="M160 68l42 27-42 27-42-27z" fill="' + T + '"' + S + '/>' + r(36, 122, 72, 32, T, S) + r(212, 122, 72, 32, T, S),
    nghe: r(88, 62, 144, 84, T, S) + d('M132 62V44h56v18M88 98h144') + r(148, 88, 24, 20, V, S)
  };
  var K = [[/cộng đồng/i, 'cong', 'monitor'], [/mạng máy tính/i, 'mang', 'network'], [/lưu trữ/i, 'luu', 'folder-search'], [/đạo đức/i, 'dao', 'shield-check'], [/giải quyết/i, 'giai', 'workflow'], [/hướng nghiệp/i, 'nghe', 'briefcase'], [/./, 'ung', 'table']];
  function k(t) { return K.find(function (x) { return x[0].test(t); }); }
  window.minhHoa = function (chuDe) { return '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="' + N + '"/>' + H[k(chuDe)[1]] + '</svg>'; };
  window.btChuDe = function (chuDe) { return k(chuDe)[2]; };
  window.maChuDe = function (chuDe) { return k(chuDe)[1]; };
})();
