TV.nhan("giang-day/tin7-bai15",{
"tiet": [
{
"ten": "Tiết 1. Thuật toán tìm kiếm nhị phân",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu: Đoán số",
"ngan": "Đoán số",
"loai": "mo",
"phut": 6,
"slides": [
{
"tieu": "Số bí mật từ 1 đến 100",
"than": [
{
"k": "viec",
"t": "Cả lớp đoán. Thầy cô chỉ trả lời: “lớn hơn”, “bé hơn” hoặc “đúng rồi”."
},
{
"k": "hoi",
"t": "Đoán thế nào để tốn ít lượt nhất?"
}
],
"gv": "[Bổ sung] Chơi 2 vòng, 1 HS đếm số lượt.",
"noi": "Thầy cô đã nghĩ sẵn một số. Ai đoán trước nào? Nhớ nhé, chỉ có ba câu trả lời thôi."
},
{
"tieu": "Mỗi lượt loại một nửa",
"than": [
{
"k": "an",
"t": "Đoán số ở giữa. Nhiều nhất 7 lượt là tìm ra."
}
],
"hinh": "diagrams/lop-7/bai-15/doan-so.webp",
"gv": "HS nêu cách đoán nhanh. Dẫn vào tình huống danh sách hàng trăm khách hàng, SGK trang 74.",
"noi": "Từ 100 số, một câu trả lời đã bỏ được 50 số. Thêm một câu nữa chỉ còn khoảng 25 số."
}
]
},
{
"ten": "Hoạt động 2.1. Ví dụ: Tìm “Trúc”",
"ngan": "Ví dụ: Tìm “Trúc”",
"loai": "kham",
"phut": 12,
"slides": [
{
"tieu": "Danh sách đã sắp xếp",
"than": [
{
"k": "viec",
"t": "Đọc mục 1, SGK trang 74–75. 9 bạn cầm thẻ tên đứng thành hàng, 1 bạn tìm “Trúc”. Bạn bị loại thì ngồi xuống."
}
],
"hinh": "images/lop-7/bai-15/khach-da-sap-xep.webp",
"gv": "9 HS cầm thẻ: An, Bình, Hoà, Liên, Mai, Phương, Trang, Trúc, Tước.",
"noi": "Chín bạn đứng đúng thứ tự nhé. Bạn đi tìm bắt đầu từ đâu: từ đầu hàng hay giữa hàng?"
},
{
"tieu": "Bước 1: nhìn vào giữa",
"than": [
{
"k": "hoi",
"t": "Sau bước này, còn phải tìm trong những tên nào?"
}
],
"hinh": "images/lop-7/bai-15/tim-truc-buoc-1.webp",
"gv": "Khó khăn dự kiến: không biết so sánh hai tên. So từng chữ cái từ trái sang phải.",
"noi": "T đứng sau M. Vậy Trúc chỉ có thể nằm bên phải Mai. Các bạn từ An đến Mai mời ngồi xuống!"
},
{
"tieu": "Ba bước là tìm thấy",
"than": [
{
"k": "p",
"t": "Mai (5), Trang (7), Trúc (8)."
}
],
"hinh": "diagrams/lop-7/bai-15/tim-truc.webp",
"gv": "Đối chiếu ba hình ở SGK trang 75. “Tru” đứng sau “Tra” nên bỏ Trang.",
"noi": "Lúc đầu chín bạn đứng, rồi bốn bạn, rồi hai bạn. Vùng tìm kiếm nhỏ lại rất nhanh."
},
{
"tieu": "Tuần tự hay nhị phân?",
"than": [
{
"k": "da",
"y": [
[
"Tìm “Trúc” bằng tuần tự",
"8 bước"
],
[
"Tìm “Trúc” bằng nhị phân",
"3 bước"
],
[
"Danh sách cần điều kiện gì?",
"Phải được sắp xếp"
],
[
"Không sắp xếp thì sao?",
"Không làm được, vì không biết bỏ nửa nào"
]
]
}
],
"gv": "Hoạt động 1, SGK trang 75. 2 HS trả lời.",
"noi": "Nếu chín bạn đứng lộn xộn, biết T đứng sau M có giúp gì không?"
},
{
"tieu": "Vì sao gọi là nhị phân?",
"than": [
{
"k": "chot",
"t": "Mỗi bước so với phần tử ở giữa, vùng tìm kiếm chỉ còn một nửa."
}
],
"gv": "“Nhị” là hai, “phân” là chia: chia đôi.",
"noi": "Chia đôi, rồi lại chia đôi. Tên của thuật toán đã nói hết cách làm."
}
]
},
{
"ten": "Hoạt động 2.2. Mô tả thuật toán",
"ngan": "Mô tả thuật toán",
"loai": "kham",
"phut": 11,
"slides": [
{
"tieu": "Năm bước của thuật toán",
"than": [
{
"k": "buoc",
"y": [
[
"Bước 1",
"Vùng tìm kiếm không còn phần tử nào: báo không tìm thấy, kết thúc."
],
[
"Bước 2",
"Xác định vị trí giữa của vùng tìm kiếm."
],
[
"Bước 3",
"Giá trị cần tìm bằng giá trị ở giữa: tìm thấy, kết thúc."
],
[
"Bước 4",
"Nhỏ hơn thì giữ nửa trước, lớn hơn thì giữ nửa sau."
],
[
"Bước 5",
"Lặp lại từ Bước 1."
]
]
}
],
"gv": "Theo SGK trang 76, viết gọn.",
"noi": "Có hai bước chứa chữ “kết thúc”. Đó là hai trường hợp dừng: tìm thấy và không tìm thấy."
},
{
"tieu": "Vị trí giữa ở đâu?",
"than": [
{
"k": "p",
"t": "Vị trí giữa = phần nguyên của (vị trí đầu + vị trí cuối) / 2"
}
],
"hinh": "images/lop-7/bai-15/vung-tim-kiem.webp",
"gv": "Hình 15.2, SGK trang 76. Khó khăn dự kiến: giữ lại cả phần tử giữa. Phần tử giữa đã so sánh rồi nên bỏ ra.",
"noi": "Số phần tử lẻ thì dễ. Số phần tử chẵn thì có hai ô ở giữa, công thức chọn ô bên trái."
},
{
"tieu": "Tính vị trí giữa",
"than": [
{
"k": "viec",
"t": "Làm câu 1, Phiếu học tập 1 theo cặp trong 5 phút."
},
{
"k": "bang",
"an": [
3
],
"dau": [
"Đầu",
"Cuối",
"(đầu + cuối) / 2",
"Vị trí giữa"
],
"hang": [
[
"1",
"9",
"5",
"5"
],
[
"6",
"9",
"7,5",
"7"
],
[
"1",
"4",
"2,5",
"2"
],
[
"1",
"10",
"5,5",
"5"
]
]
}
],
"gv": "3 HS nêu kết quả. Lấy phần nguyên, không làm tròn lên.",
"noi": "7,5 thì lấy 7, không lấy 8. Chỉ giữ phần đứng trước dấu phẩy."
},
{
"tieu": "Thử nhanh",
"than": [
{
"k": "tn",
"t": "Vùng tìm kiếm từ vị trí 3 đến vị trí 8. Vị trí giữa là số mấy?",
"pa": [
"4",
"5",
"6",
"5,5"
],
"dung": 1,
"gt": "(3 + 8) / 2 = 5,5, phần nguyên là 5."
}
],
"them": true,
"gv": "[Bổ sung] HS tính nhẩm rồi giơ tay.",
"noi": "Cộng hai đầu lại, chia đôi, bỏ phần sau dấu phẩy."
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Tìm “Hoà”",
"ngan": "Tìm “Hoà”",
"loai": "luyen",
"phut": 9,
"slides": [
{
"tieu": "Đến lượt em tìm “Hoà”",
"than": [
{
"k": "viec",
"t": "Điền câu 2, Phiếu 1. Làm một mình trong 5 phút, dùng danh sách trang 74."
},
{
"k": "hoi",
"t": "Bước đầu tiên em so “Hoà” với tên nào?"
}
],
"gv": "Câu hỏi SGK trang 76.",
"noi": "Viết ra ba thứ ở mỗi bước: đang tìm từ đâu đến đâu, tên ở giữa là gì, giữ nửa nào."
},
{
"tieu": "Ba bước tìm “Hoà”",
"than": [
{
"k": "bang",
"an": [
2,
3
],
"dau": [
"Bước",
"Vùng tìm",
"Tên ở giữa",
"So sánh"
],
"hang": [
[
"1",
"1 đến 9",
"Mai (5)",
"H trước M, giữ nửa trước"
],
[
"2",
"1 đến 4",
"Bình (2)",
"H sau B, giữ nửa sau"
],
[
"3",
"3 đến 4",
"Hoà (3)",
"Bằng nhau, kết thúc"
]
]
}
],
"gv": "1 HS lên bảng.",
"noi": "Ở bước 3, vùng tìm có hai tên là Hoà và Liên. Công thức chọn vị trí 3, may quá, đúng Hoà!"
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Bỏ nhầm nửa danh sách",
"ngan": "Bỏ nhầm nửa danh sách",
"loai": "van",
"phut": 7,
"slides": [
{
"tieu": "Lời giải này sai ở đâu?",
"than": [
{
"k": "p",
"t": "AI: “Tìm Hoà: so với Mai ở giữa. H đứng trước M nên bỏ nửa trước, tìm tiếp ở nửa sau.”"
},
{
"k": "viec",
"t": "Tìm chỗ sai và đoán hậu quả. Làm câu 3, Phiếu 1 theo cặp trong 4 phút."
}
],
"gv": "[Bổ sung] Nếu không dạy phần AI, coi đây là lời giải của một bạn.",
"noi": "So sánh thì đúng rồi: H đứng trước M. Nhưng câu tiếp theo có ổn không?"
},
{
"tieu": "Bỏ nhầm là mất khách",
"than": [
{
"k": "da",
"y": [
[
"Sai ở đâu?",
"H trước M thì phải giữ nửa trước, bỏ nửa sau"
],
[
"Làm theo thì ra kết quả gì?",
"Báo không tìm thấy, dù khách có trong danh sách"
],
[
"Hậu quả",
"Cửa hàng không giao được cây cho khách"
]
]
}
],
"gv": "2 cặp trả lời.",
"noi": "Một lỗi nhỏ ở bước chọn nửa làm hỏng cả kết quả. Vì vậy phải kiểm tra lại từng bước."
},
{
"tieu": "Giữ nửa nào?",
"than": [
{
"k": "chot",
"t": "Nhỏ hơn thì giữ nửa trước, lớn hơn thì giữ nửa sau."
},
{
"k": "viec",
"t": "Về nhà: tìm một từ trong từ điển, đếm số lần mở trang."
}
],
"gv": "GV chốt.",
"noi": "Tối nay thử với một cuốn từ điển nhé. Đếm xem em phải mở mấy lần."
}
]
}
]
},
{
"ten": "Tiết 2. Sắp xếp và tìm kiếm",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu: Khi không có tên trong danh sách",
"ngan": "Tên không có trong danh sách",
"loai": "mo",
"phut": 6,
"slides": [
{
"tieu": "Tìm khách tên “Yến”",
"than": [
{
"k": "viec",
"t": "Danh sách 9 người ở trang 74 không có “Yến”. Mỗi thuật toán cần mấy bước mới biết điều đó? Thời gian 2 phút."
},
{
"k": "da",
"y": [
[
"Tuần tự",
"9 bước, phải xem hết"
],
[
"Nhị phân",
"4 bước: Mai (5), Trang (7), Trúc (8), Tước (9)"
]
]
}
],
"gv": "Mục 2, SGK trang 76–77. 2 HS trả lời.",
"noi": "Sau Tước không còn ai nữa, vùng tìm kiếm rỗng. Lúc đó máy mới kết luận."
}
]
},
{
"ten": "Hoạt động 2. Sắp xếp giúp tìm kiếm nhanh hơn",
"ngan": "Sắp xếp giúp tìm nhanh",
"loai": "kham",
"phut": 9,
"slides": [
{
"tieu": "Vì sao phải sắp xếp trước?",
"than": [
{
"k": "viec",
"t": "Trao đổi theo cặp 4 phút: giải thích và nêu 2 ví dụ trong thực tế."
},
{
"k": "an",
"t": "Có sắp xếp thì mới biết giá trị cần tìm nằm ở nửa nào để bỏ nửa kia."
}
],
"gv": "Câu hỏi SGK trang 77.",
"noi": "Tìm một chiếc tất trong ngăn tủ gọn gàng và trong đống quần áo, chỗ nào nhanh hơn?"
},
{
"tieu": "Sắp xếp ở quanh em",
"than": [
{
"k": "the",
"y": [
[
"book-open",
"Từ điển",
"Xếp theo bảng chữ cái"
],
[
"library",
"Thư viện",
"Xếp theo mã sách"
],
[
"users",
"Danh sách lớp",
"Xếp theo tên"
],
[
"calendar",
"Tệp trên máy",
"Xếp theo ngày"
]
]
}
],
"gv": "4 cặp nêu ví dụ trước rồi mới hiện.",
"noi": "Em còn thấy ở đâu nữa? Danh bạ điện thoại, bảng điểm, siêu thị?"
},
{
"tieu": "Có đáng công sắp xếp không?",
"than": [
{
"k": "chot",
"t": "Sắp xếp mất công một lần, nhưng tìm nhanh nhiều lần."
}
],
"gv": "GV chốt theo hộp ghi nhớ SGK trang 77.",
"noi": "Dọn ngăn bàn một buổi chiều, cả tuần sau tìm gì cũng thấy ngay."
},
{
"tieu": "Dùng cách nào?",
"than": [
{
"k": "phan",
"nhom": [
"Tuần tự",
"Nhị phân"
],
"y": [
[
"8 tên ghi lộn xộn trên giấy",
0,
"Ít tên và chưa sắp xếp."
],
[
"1 000 khách xếp theo tên",
1,
"Danh sách dài, đã sắp xếp."
],
[
"Tìm từ trong từ điển",
1,
"Từ điển đã xếp theo chữ cái."
],
[
"Tìm bút trong hộp bút",
0,
"Đồ vật không theo thứ tự nào."
]
]
}
],
"them": true,
"gv": "[Bổ sung] HS giơ tay chọn và nói lí do.",
"noi": "Hỏi hai câu: có nhiều không, và đã sắp xếp chưa?"
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Trò chơi tìm số",
"ngan": "Trò chơi tìm số",
"loai": "luyen",
"phut": 12,
"slides": [
{
"tieu": "Luật chơi với 10 tấm thẻ",
"than": [
{
"k": "buoc",
"y": [
[
"A úp 10 thẻ theo thứ tự bé đến lớn",
"2, 3, 5, 6, 8, 9, 11, 15, 16, 18."
],
[
"B nói số cần tìm",
"Số nhỏ hơn 20, có thể không có trong thẻ."
],
[
"B chọn thẻ ở vị trí giữa",
"A hé thẻ, nói: bằng nhau, lớn hơn hoặc bé hơn."
],
[
"B chọn nửa tiếp theo",
"Lặp lại đến khi thấy hoặc hết thẻ."
],
[
"Đổi vai",
"Mỗi cặp chơi 4 lượt."
]
]
}
],
"gv": "Hoạt động 2, SGK trang 77. Chơi 8 phút, ghi câu 1, Phiếu học tập 2.",
"noi": "A không được cho B nhìn các thẻ khác. B chỉ được dựa vào ba câu trả lời."
},
{
"tieu": "Mười thẻ, thẻ nào ở giữa?",
"than": [
{
"k": "hoi",
"t": "10 thẻ thì có hai thẻ ở giữa. Mở thẻ nào trước?"
},
{
"k": "an",
"t": "(1 + 10) / 2 = 5,5, lấy vị trí 5: thẻ số 8."
}
],
"gv": "Khó khăn dự kiến. Dùng công thức vị trí giữa.",
"noi": "Cứ theo công thức thì hai bạn sẽ luôn mở giống nhau, không phải cãi nhau."
},
{
"tieu": "Mở mấy thẻ?",
"than": [
{
"k": "bang",
"an": [
1,
2
],
"dau": [
"Số cần tìm",
"Các thẻ đã mở",
"Số thẻ"
],
"hang": [
[
"15",
"8, 15",
"2"
],
[
"6",
"8, 3, 5, 6",
"4"
],
[
"4",
"8, 3, 5 (hết thẻ)",
"3, không có số 4"
]
]
}
],
"gv": "3 cặp nêu số lượt nhiều nhất. Với 10 thẻ, nhiều nhất là 4 lượt.",
"noi": "Có cặp nào phải mở đến thẻ thứ năm không? Nếu có thì xem lại một bước chọn nửa."
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Iceland lần nữa",
"ngan": "Iceland lần nữa",
"loai": "van",
"phut": 18,
"slides": [
{
"tieu": "Sắp xếp rồi tìm Iceland",
"than": [
{
"k": "p",
"t": "Bolivia, Albania, Scotland, Canada, Vietnam, Iceland, Portugal, Greenland, Germany"
},
{
"k": "viec",
"t": "Sắp xếp theo bảng chữ cái, rồi tìm Iceland bằng nhị phân. Làm câu 2 một mình, câu 3 theo cặp, 11 phút."
}
],
"gv": "Câu 1 phần Luyện tập, SGK trang 77. Hỗ trợ: tên thứ nhất là Albania, thứ năm là Greenland.",
"noi": "Có hai tên cùng bắt đầu bằng G. So tiếp chữ thứ hai nhé: e đứng trước r."
},
{
"tieu": "Chỉ cần ba bước",
"than": [
{
"k": "da",
"y": [
[
"Nhị phân",
"3 bước"
],
[
"Tuần tự ở Bài 14",
"6 bước"
]
]
}
],
"hinh": "diagrams/lop-7/bai-15/tim-iceland-nhi-phan.webp",
"gv": "Greenland (5), Portugal (7), Iceland (6). Sách nhắc “Câu 2 phần Luyện tập của bài 14” nhưng Bài 14 chỉ có một câu.",
"noi": "Cùng một tên nước, cùng chín nước. Khác nhau ở chỗ danh sách đã được sắp xếp."
},
{
"tieu": "Em tra từ điển thế nào?",
"than": [
{
"k": "hoi",
"t": "Em tìm một từ tiếng Anh trong từ điển giấy bằng cách nào? Vì sao làm được?"
},
{
"k": "an",
"t": "Mở khoảng giữa, so chữ cái, lật về trước hoặc sau. Làm được vì từ điển đã xếp theo bảng chữ cái."
}
],
"gv": "Phần Vận dụng, SGK trang 77; câu 3, Phiếu 2. Nhiều người còn ước lượng: từ bắt đầu bằng S thì mở gần cuối.",
"noi": "Từ trước đến giờ em vẫn dùng tìm kiếm nhị phân mà không biết tên của nó đấy."
},
{
"tieu": "Tìm sách mã 057",
"than": [
{
"k": "p",
"t": "100 cuốn sách xếp mã từ 001 đến 100. Tìm mã 057 bằng nhị phân."
},
{
"k": "da",
"y": [
[
"Thứ tự các mã được xem",
"050, 075, 062, 056, 059, 057"
],
[
"Số bước",
"6 bước thay vì 57 bước"
]
]
}
],
"them": true,
"gv": "[Bổ sung] Câu 2 phần Luyện tập, SGK trang 77 (ví dụ).",
"noi": "Dùng công thức vị trí giữa mà tính từng bước. 1 với 100 thì giữa là 50, sau đó thì sao?"
},
{
"tieu": "Chọn cách nào?",
"than": [
{
"k": "da",
"y": [
[
"Danh sách ngắn, chưa sắp xếp",
"Tìm kiếm tuần tự"
],
[
"Danh sách dài, đã sắp xếp",
"Tìm kiếm nhị phân"
]
]
},
{
"k": "chot",
"t": "Sắp xếp giúp việc tìm kiếm nhanh hơn."
},
{
"k": "viec",
"t": "Về nhà: đọc trước Bài 16."
}
],
"gv": "Tổng kết bài.",
"noi": "Vậy máy tính sắp xếp một danh sách bằng cách nào? Đó là câu chuyện của bài sau."
}
]
}
]
}
]
});
