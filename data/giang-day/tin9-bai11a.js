TV.nhan("giang-day/tin9-bai11a",{
"tiet": [
{
"ten": "Tiết 1. Tìm hiểu hàm SUMIF",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu: 920 là gì?",
"ngan": "920 là gì?",
"loai": "mo",
"phut": 5,
"slides": [
{
"tieu": "Số 920 từ đâu ra?",
"than": [
{
"k": "hoi",
"t": "Ô H2 ghi 920. Em tìm trong bảng xem số này được tính thế nào?"
}
],
"hinh": "images/lop-9/bai-11a/bang-920.webp",
"gv": "Hoạt động 1, Hình 11a.1, SGK trang 45. Đáp án: 800 + 120 = 920, tổng tiền khoản Ở; liên quan cột B và cột D.",
"noi": "Trong bảng không có ô nào ghi 920 cả. Vậy số này ở đâu ra? Em thử tìm hai số cộng lại bằng 920, rồi xem chúng thuộc khoản nào."
},
{
"tieu": "Đếm lần và cộng tiền",
"than": [
{
"k": "ba",
"y": [
[
"COUNTIF",
"Chi cho khoản Ở mấy lần? 2 lần"
],
[
"SUMIF",
"Chi cho khoản Ở hết bao nhiêu? 920 nghìn đồng"
]
]
}
],
"gv": "1 HS trả lời câu mở đầu, GV chốt sự khác nhau.",
"noi": "Bài trước ta đếm được mấy lần chi. Nhưng bố mẹ thường hỏi hết bao nhiêu tiền. Muốn trả lời câu đó thì phải cộng, và chỉ cộng những dòng cần thôi."
},
{
"tieu": "Tính nhẩm có điều kiện",
"than": [
{
"k": "p",
"t": "Đi chợ: rau 15, thịt 90, rau 20, trứng 35, rau 10 (nghìn đồng)."
},
{
"k": "hoi",
"t": "Tiền rau hết bao nhiêu? Em vừa làm những việc gì trong đầu?"
},
{
"k": "an",
"t": "15 + 20 + 10 = 45. Em tìm dòng “rau”, rồi chỉ cộng tiền ở các dòng đó."
}
],
"them": true,
"gv": "[Bổ sung] Số liệu tự đặt. Rút ra ba việc: xét ở đâu, xét điều gì, cộng ở đâu.",
"noi": "Em vừa làm đúng những gì hàm SUMIF làm đấy. Kể lại giúp cô (thầy): em nhìn cột nào trước, cộng cột nào?"
}
]
},
{
"ten": "Hoạt động 2.1. Hai dạng của SUMIF",
"ngan": "Hai dạng của SUMIF",
"loai": "kham",
"phut": 13,
"slides": [
{
"tieu": "Ba câu hỏi, một công thức",
"than": [
{
"k": "chot",
"t": "=SUMIF(range, criteria, [sum_range])"
},
{
"k": "the",
"y": [
[
"search",
"range",
"Xét ở đâu?"
],
[
"filter",
"criteria",
"Xét điều gì?"
],
[
"sigma",
"sum_range",
"Cộng ở đâu?"
]
]
}
],
"gv": "SGK trang 45–46. sum_range viết trong ngoặc vuông nghĩa là có thể bỏ qua.",
"noi": "Bài trước có hai câu hỏi, hôm nay thêm một câu: cộng ở đâu? Em đọc theo thứ tự: xét ở đâu, xét điều gì, cộng ở đâu."
},
{
"tieu": "Dạng 1: xét và cộng cùng một chỗ",
"than": [
{
"k": "p",
"t": "A1 = 5, A2 = 3, A3 = 7, A4 = 8, A5 = 2"
},
{
"k": "bang",
"dau": [
"Công thức",
"Các ô được cộng",
"Kết quả"
],
"hang": [
[
"=SUMIF(A1:A5,\">5\")",
"A3, A4",
"15"
],
[
"=SUMIF(A1:A5,\"<=3\")",
"A2, A5",
"5"
]
],
"an": [
1,
2
]
}
],
"gv": "Không có sum_range thì cộng chính vùng xét. HS khoanh ô thoả điều kiện trước.",
"noi": "Khi vùng cần xét cũng chính là vùng cần cộng thì bỏ phần thứ ba. Em khoanh các ô thoả điều kiện, rồi cộng lại."
},
{
"tieu": "Dạng 2: xét một cột, cộng cột khác",
"than": [
{
"k": "viec",
"t": "Làm tiếp Phần A, Phiếu học tập 1 theo cặp (7 phút cho cả phần)."
},
{
"k": "bang",
"dau": [
"Công thức",
"Các ô được cộng",
"Kết quả"
],
"hang": [
[
"=SUMIF(A2:A5,\"Khoa\",B2:B5)",
"B2, B4",
"750 000"
],
[
"=SUMIF(A2:A5,\"Minh\",B2:B5)",
"B3, B5",
"530 200"
]
],
"an": [
1,
2
]
}
],
"gv": "Dùng ví dụ thứ hai của Bảng 11a.1, SGK trang 46. Dùng bút khoanh ô thoả điều kiện ở cột A, gạch chân ô được cộng ở cột B.",
"noi": "Tên ở cột A, tiền ở cột B. Em khoanh tên Khoa ở cột A, rồi gạch chân số tiền cùng hàng ở cột B. Cộng những số gạch chân."
},
{
"tieu": "Gọi tên từng phần",
"than": [
{
"k": "phan",
"nhom": [
"Xét ở đâu",
"Xét điều gì",
"Cộng ở đâu"
],
"y": [
[
"B3:B10, cột khoản chi",
0,
"Tìm tên khoản ở đây."
],
[
"\"Ở\"",
1,
"Điều kiện."
],
[
"D3:D10, cột số tiền",
2,
"Số tiền nằm ở đây."
],
[
"F2, ô chứa tên khoản",
1,
"Điều kiện lấy từ ô."
],
[
"A2:A5, cột họ tên",
0,
"Tìm tên ở đây."
]
]
}
],
"gv": "[Bổ sung] Khó khăn dự kiến: đảo hai vùng. Lặp lại câu thần chú: xét ở đâu, xét điều gì, cộng ở đâu.",
"noi": "Cô (thầy) đọc từng phần, em nói nó trả lời câu hỏi nào. Đảo hai vùng cho nhau là kết quả sai ngay."
}
]
},
{
"ten": "Hoạt động 2.2. Công thức cho trang Chi tiêu",
"ngan": "Công thức trang Chi tiêu",
"loai": "kham",
"phut": 9,
"slides": [
{
"tieu": "Đọc công thức này",
"than": [
{
"k": "hoi",
"t": "Phần nào có dấu $, phần nào không? Vì sao?"
}
],
"hinh": "images/lop-9/bai-11a/cong-thuc-sumif.webp",
"gv": "Hình 11a.2, SGK trang 46. Hai vùng cố định dùng $; F2 thay đổi theo dòng nên không dùng.",
"noi": "Em đọc to công thức theo ba câu hỏi. Rồi nhìn dấu $: hai vùng được khoá lại, còn F2 thì không. Nhớ lý do từ bài COUNTIF không?"
},
{
"tieu": "Viết cho trang Thu nhập",
"than": [
{
"k": "hoi",
"t": "Viết công thức tính tổng tiền từ khoản Lương."
},
{
"k": "an",
"t": "=SUMIF($B$3:$B$8,F2,$D$3:$D$8), kết quả 10 000."
}
],
"hinh": "images/lop-9/bai-11a/trang-thu-nhap.webp",
"gv": "Hình 11a.3, câu hỏi SGK trang 47. HS làm theo cặp 5 phút.",
"noi": "Trang Thu nhập có số dòng khác. Em xem dữ liệu bắt đầu ở dòng nào, kết thúc ở dòng nào rồi mới viết hai vùng."
},
{
"tieu": "Hai vùng phải đi đôi",
"than": [
{
"k": "loi",
"y": [
[
"$B$3:$B$10 với $D$2:$D$9",
"$B$3:$B$10 với $D$3:$D$10"
],
[
"$B$3:$B$10 với $D$3:$D$8",
"Hai vùng phải cùng dòng đầu, cùng dòng cuối"
]
]
}
],
"them": true,
"gv": "[Bổ sung] Lỗi này không có thông báo, kết quả sai mà khó nhận ra.",
"noi": "Lệch nhau một dòng là lấy nhầm tiền của khoản khác, mà máy không hề báo lỗi. Em luôn kiểm tra: cùng dòng đầu, cùng dòng cuối."
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: COUNTIF hay SUMIF?",
"ngan": "COUNTIF hay SUMIF?",
"loai": "luyen",
"phut": 9,
"slides": [
{
"tieu": "Mấy lần hay bao nhiêu tiền?",
"than": [
{
"k": "phan",
"nhom": [
"COUNTIF",
"SUMIF"
],
"y": [
[
"Khoản Ở chi mấy lần?",
0,
"Đếm số lần."
],
[
"Khoản Ở hết bao nhiêu tiền?",
1,
"Cộng số tiền."
],
[
"Tổng các khoản tiền trên 1 000",
1,
"Cộng những số lớn hơn 1 000."
],
[
"Có bao nhiêu bạn chọn trường A?",
0,
"Đếm số bạn."
],
[
"Lớp thu quỹ được bao nhiêu?",
1,
"Cộng số tiền."
]
]
}
],
"gv": "[Bổ sung] Từ khoá: mấy lần, bao nhiêu bạn dùng COUNTIF; bao nhiêu tiền dùng SUMIF.",
"noi": "Trước khi viết công thức, phải chọn đúng hàm. Em nghe câu hỏi: người ta muốn đếm hay muốn cộng?"
},
{
"tieu": "Viết công thức",
"than": [
{
"k": "viec",
"t": "Tự làm Phần B, Phiếu học tập 1 trong 5 phút."
},
{
"k": "bang",
"dau": [
"Yêu cầu",
"Công thức",
"Kết quả"
],
"hang": [
[
"Tổng tiền khoản Ở",
"=SUMIF(B3:B10,\"Ở\",D3:D10)",
"920"
],
[
"Số lần chi khoản Ở",
"=COUNTIF(B3:B10,\"Ở\")",
"2"
],
[
"Tổng các khoản trên 1 000",
"=SUMIF(D3:D10,\">1000\")",
"10 200"
]
],
"an": [
1,
2
]
}
],
"gv": "2 HS trả lời. Dòng 3: 2 200 + 8 000 = 10 200.",
"noi": "Em viết cả công thức và kết quả tính tay. Yêu cầu thứ ba dùng dạng nào của SUMIF?"
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Kiểm tra công thức AI viết",
"ngan": "Kiểm tra công thức AI",
"loai": "van",
"phut": 9,
"slides": [
{
"tieu": "Chọn một trong ba",
"than": [
{
"k": "p",
"t": "Cần công thức cho ô H2 để sao chép xuống H10. AI viết ba công thức."
},
{
"k": "da",
"y": [
[
"=SUMIF($B$3:$B$10,\"Ở\",$D$3:$D$10)",
"Kéo xuống vẫn tính khoản Ở"
],
[
"=SUMIF($D$3:$D$10,F2,$B$3:$B$10)",
"Đảo hai vùng, ra 0"
],
[
"=SUMIF($B$3:$B$10,F2,$D$3:$D$10)",
"Dùng được"
]
]
}
],
"gv": "[Bổ sung] Phần C, Phiếu 1, năng lực AI 9.B2.1. Nếu không dạy phần AI, coi đây là bài của ba bạn.",
"noi": "Ba công thức, chỉ một cái dùng được cho cả cột. Cái đầu tiên ra 920 đúng luôn, vậy sao vẫn không dùng được?"
},
{
"tieu": "Khai báo cho đủ",
"than": [
{
"k": "bang",
"dau": [
"Phần cần ghi",
"Ví dụ"
],
"hang": [
[
"Công cụ",
"Tên công cụ em đã dùng"
],
[
"Mục đích",
"Gợi ý công thức tính tổng theo khoản"
],
[
"Cách kiểm tra",
"Tính tay một khoản rồi so với máy"
]
],
"an": [
1
]
},
{
"k": "viec",
"t": "Về nhà: tính tay tổng tiền từng khoản của trang Thu nhập (Hình 11a.3)."
}
],
"gv": "[Bổ sung] Kết quả tính tay dùng để đối chiếu ở Tiết 2.",
"noi": "Khai báo có ba phần: dùng gì, để làm gì, kiểm tra thế nào. Phần thứ ba là phần quan trọng nhất. Tối nay em tính tay để mai kiểm tra máy."
}
]
}
]
},
{
"ten": "Tiết 2. Thực hành sử dụng hàm SUMIF",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu",
"ngan": "Số liệu tính tay",
"loai": "mo",
"phut": 3,
"slides": [
{
"tieu": "Kết quả tính tay của em",
"than": [
{
"k": "bang",
"dau": [
"Khoản thu theo thứ tự",
"Tổng"
],
"hang": [
[
"Thứ nhất (Lương)",
"10 000"
],
[
"Thứ hai",
"3 000"
],
[
"Thứ ba",
"3 500"
],
[
"Thứ tư",
"500"
],
[
"Thứ năm",
"500"
]
],
"an": [
1
]
}
],
"gv": "1 HS đọc, cả lớp so. Tên các khoản xem Hình 11a.3, SGK trang 46.",
"noi": "Em đọc năm con số đã tính ở nhà. Giữ lại tờ giấy này, lát nữa nó là trọng tài để biết máy tính đúng hay sai."
},
{
"tieu": "Nhắc lại thần chú",
"than": [
{
"k": "chuoi",
"y": [
"Xét ở đâu?",
"Xét điều gì?",
"Cộng ở đâu?"
]
},
{
"k": "hoi",
"t": "Đọc công thức cho ô H2 của trang Chi tiêu."
},
{
"k": "an",
"t": "=SUMIF($B$3:$B$10,F2,$D$3:$D$10)"
}
],
"gv": "Gọi 1 HS đọc theo thứ tự ba câu hỏi.",
"noi": "Ba câu hỏi, cả lớp đọc cùng cô (thầy). Rồi một bạn đọc công thức theo đúng thứ tự đó."
}
]
},
{
"ten": "Hoạt động 2. Thực hành trên hai trang tính",
"ngan": "Thực hành hai trang",
"loai": "kham",
"phut": 15,
"slides": [
{
"tieu": "Tính tổng trên hai trang",
"than": [
{
"k": "buoc",
"y": [
[
"Trang Chi tiêu, ô H2",
"=SUMIF($B$3:$B$10,F2,$D$3:$D$10)"
],
[
"Sao chép xuống H10",
"Kéo nút điền"
],
[
"Trang Thu nhập",
"Sửa vùng theo số dòng của trang"
],
[
"Kiểm tra",
"Cộng cột H, so với tổng cột D"
]
]
}
],
"gv": "Phần Thực hành, SGK trang 47. 12 phút. Hỗ trợ: thẻ công thức có chỗ trống để điền.",
"noi": "Hai bạn làm xong trang Chi tiêu thì đổi vai. Bước kiểm tra không được bỏ, vì công thức sai vẫn ra số rất đẹp."
},
{
"tieu": "Đối chiếu trang Chi tiêu",
"than": [
{
"k": "p",
"t": "Cột H: 920; 8 000; 600; 2 200; 620; 0; 300; 1 000; 0"
},
{
"k": "da",
"y": [
[
"Cộng cột H",
"13 640"
],
[
"Tổng cột D",
"13 640"
]
]
},
{
"k": "chot",
"t": "Hai tổng bằng nhau thì không khoản nào bị bỏ sót."
}
],
"gv": "1 cặp trình diễn trên máy chiếu.",
"noi": "Em so chín con số với máy của mình, rồi cộng cột H. Có bằng tổng cột D không? Không bằng thì chắc chắn có lỗi."
},
{
"tieu": "Kết quả lạ, tìm lỗi ở đâu?",
"than": [
{
"k": "da",
"y": [
[
"Mọi khoản đều ra 0",
"Có thể đã đảo hai vùng"
],
[
"Tổng cột H nhỏ hơn cột D",
"Có khoản ghi khác tên hoặc vùng thiếu dòng"
],
[
"Các ô ra giống hệt nhau",
"Điều kiện bị cố định, thiếu F2"
]
]
}
],
"gv": "Chiếu trong lúc HS thực hành.",
"noi": "Bác sĩ khám bệnh thì nhìn triệu chứng. Em nhìn kết quả lạ và đoán bệnh của công thức nhé."
},
{
"tieu": "Ai nhanh hơn máy?",
"than": [
{
"k": "tn",
"t": "Trang Thu nhập: tổng khoản Lương là 10 000, cả cột H cộng lại được bao nhiêu?",
"pa": [
"13 000",
"16 500",
"17 500",
"20 000"
],
"dung": 2,
"gt": "10 000 + 3 000 + 3 500 + 500 + 500 = 17 500."
}
],
"them": true,
"gv": "[Bổ sung] Dùng số liệu tính tay đầu giờ.",
"noi": "Không dùng máy, em cộng nhẩm năm con số đầu giờ. Sau đó xem máy có đồng ý không."
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Bổ sung dữ liệu",
"ngan": "Bổ sung dữ liệu",
"loai": "luyen",
"phut": 12,
"slides": [
{
"tieu": "Nhà mình có thêm hai khoản chi",
"than": [
{
"k": "bang",
"dau": [
"Ngày",
"Khoản",
"Nội dung",
"Số tiền"
],
"hang": [
[
"31/8/23",
"Giải trí",
"Xem phim",
"200"
],
[
"31/8/23",
"Ăn",
"Ăn sáng",
"150"
]
],
"an": []
},
{
"k": "viec",
"t": "Thêm hai dòng, sửa công thức, kiểm tra tổng (8 phút)."
}
],
"gv": "Phần Luyện tập, SGK trang 47. Phần A, Phiếu học tập 2.",
"noi": "Dữ liệu ngoài đời luôn thay đổi. Em thêm hai dòng này rồi nhìn cột H trước khi sửa công thức, xem máy đã tính khoản mới chưa."
},
{
"tieu": "Trước và sau",
"than": [
{
"k": "bang",
"dau": [
"Khoản",
"Trước",
"Sau"
],
"hang": [
[
"Ăn",
"8 000",
"8 150"
],
[
"Giải trí",
"0",
"200"
],
[
"Tổng tất cả",
"13 640",
"13 990"
]
],
"an": [
1,
2
]
},
{
"k": "an",
"t": "H2: =SUMIF($B$3:$B$12,F2,$D$3:$D$12)"
}
],
"gv": "2 cặp đọc kết quả. Nhấn mạnh phải sửa cả hai vùng.",
"noi": "Tổng tăng đúng 350, bằng 200 cộng 150. Vậy là khớp. Em đã sửa cả hai vùng hay mới sửa một vùng?"
},
{
"tieu": "Đỡ phải sửa công thức",
"than": [
{
"k": "hoi",
"t": "Tháng nào cũng thêm dòng thì phải sửa công thức mãi. Có cách nào đỡ vất vả?"
},
{
"k": "an",
"t": "Chọn vùng rộng hơn số dòng hiện có, ví dụ đến dòng 100, để dành chỗ cho dữ liệu mới."
}
],
"them": true,
"gv": "[Bổ sung] Ô trống không làm sai tổng. Hai vùng vẫn phải cùng dòng đầu, dòng cuối.",
"noi": "Lười một cách thông minh cũng tốt. Em nghĩ xem đặt vùng thế nào để cả năm không phải sửa lại?"
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Kinh phí triển lãm",
"ngan": "Kinh phí triển lãm",
"loai": "van",
"phut": 15,
"slides": [
{
"tieu": "Số liệu thu chi của triển lãm",
"than": [
{
"k": "bang",
"dau": [
"Thu (nghìn đồng)",
"Chi (nghìn đồng)"
],
"hang": [
[
"Tài trợ 5 000",
"Văn phòng phẩm 600"
],
[
"Quỹ 1 500",
"In tài liệu 900"
],
[
"Tài trợ 2 000",
"Văn phòng phẩm 250"
],
[
"Quỹ 500",
"In tài liệu 350"
],
[
"",
"Khác 400"
]
],
"an": []
},
{
"k": "viec",
"t": "Nhập vào KinhPhiTrienLam, dùng SUMIF tính tổng từng khoản (10 phút)."
}
],
"gv": "[Bổ sung] Số liệu giả định theo Phiếu 2. Có thể dùng số liệu của nhóm.",
"noi": "Đây là số liệu giả định cho triển lãm. Em nhập vào hai trang thu và chi, rồi để SUMIF gom tiền theo từng khoản."
},
{
"tieu": "Triển lãm còn dư bao nhiêu?",
"than": [
{
"k": "bang",
"dau": [
"Khoản",
"Tổng (nghìn đồng)"
],
"hang": [
[
"Tài trợ",
"7 000"
],
[
"Quỹ",
"2 000"
],
[
"Văn phòng phẩm",
"850"
],
[
"In tài liệu",
"1 250"
],
[
"Khác",
"400"
]
],
"an": [
1
]
},
{
"k": "da",
"y": [
[
"Tổng thu và tổng chi?",
"9 000 và 2 500"
],
[
"Còn lại?",
"6 500"
]
]
}
],
"gv": "2 cặp trả lời. Nâng cao: nhận xét khoản chi lớn nhất và đề xuất tiết kiệm.",
"noi": "Có tổng từng khoản rồi thì trả lời được câu quan trọng nhất: có đủ tiền không? Khoản nào tốn nhất, tiết kiệm được không?"
},
{
"tieu": "Ba hàm em đã biết",
"than": [
{
"k": "the",
"y": [
[
"sigma",
"SUM",
"Cộng tất cả"
],
[
"list-checks",
"COUNTIF",
"Đếm có điều kiện"
],
[
"filter",
"SUMIF",
"Cộng có điều kiện"
]
]
},
{
"k": "viec",
"t": "Về nhà: xem lại ba hàm, đọc trước quy tắc 50-30-20 ở Bài 12a."
}
],
"gv": "Tổng kết bài.",
"noi": "Ba hàm này là bộ đồ nghề quản lí tiền của em. Bài sau ta sẽ xem tiền chi như vậy đã hợp lí chưa."
}
]
}
]
}
]
});
