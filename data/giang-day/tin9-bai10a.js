TV.nhan("giang-day/tin9-bai10a",{
"tiet": [
{
"ten": "Tiết 1. Tìm hiểu hàm COUNTIF",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu: Đếm tay",
"ngan": "Đếm tay",
"loai": "mo",
"phut": 5,
"slides": [
{
"tieu": "Khoản Ở được chi mấy lần?",
"than": [
{
"k": "hoi",
"t": "Đếm nhanh: khoản Ở xuất hiện mấy lần? Nếu bảng có 800 dòng thì sao?"
}
],
"hinh": "images/lop-9/bai-10a/bang-chi-tieu.webp",
"gv": "Hình 10a.1, SGK trang 41. Đáp án: 2 lần. Đếm tay 800 dòng rất lâu và dễ sai.",
"noi": "Cô (thầy) cho các em năm giây để đếm. Tám dòng thì dễ, nhưng nhà mình ghi cả năm thì có tới mấy trăm dòng. Em có muốn đếm tay không?"
},
{
"tieu": "Đếm có điều kiện",
"than": [
{
"k": "chot",
"t": "Đếm những ô thoả một điều kiện là việc của hàm COUNTIF."
},
{
"k": "da",
"y": [
[
"COUNT nghĩa là gì?",
"Đếm"
],
[
"IF nghĩa là gì?",
"Nếu"
]
]
}
],
"gv": "Ghép hai từ để HS nhớ: đếm nếu.",
"noi": "Tên hàm đã nói hết rồi: COUNT là đếm, IF là nếu. Đếm nếu thoả điều kiện. Em thử nghĩ một thứ trong lớp cần đếm có điều kiện?"
},
{
"tieu": "Cả lớp làm bảng tính",
"than": [
{
"k": "ds",
"y": [
"Mỗi bạn là một ô, giá trị là tháng sinh",
"Cô (thầy) nêu điều kiện, ai thoả thì đứng lên",
"Một bạn đếm số người đứng"
]
},
{
"k": "hoi",
"t": "Trong trò chơi, đâu là vùng dữ liệu, đâu là điều kiện?"
}
],
"them": true,
"gv": "[Bổ sung] Chơi 2 lượt: “sinh tháng 9”, “sinh sau tháng 6”.",
"noi": "Cả lớp là một cột dữ liệu. Ai sinh sau tháng 6 thì đứng lên. Bạn đếm chính là hàm COUNTIF đấy."
}
]
},
{
"ten": "Hoạt động 2.1. Cú pháp và điều kiện",
"ngan": "Cú pháp và điều kiện",
"loai": "kham",
"phut": 14,
"slides": [
{
"tieu": "Hai câu hỏi trong một công thức",
"than": [
{
"k": "chot",
"t": "=COUNTIF(range, criteria)"
},
{
"k": "ba",
"y": [
[
"range",
"Đếm ở đâu? Vùng ô cần xét"
],
[
"criteria",
"Đếm cái gì? Điều kiện để được đếm"
]
]
}
],
"gv": "SGK trang 41–42. Dấu ngăn cách có thể là dấu chấm phẩy tuỳ cài đặt của máy.",
"noi": "Em chỉ cần trả lời hai câu: đếm ở đâu và đếm cái gì. Trả lời xong là viết được công thức."
},
{
"tieu": "Bốn kiểu điều kiện",
"than": [
{
"k": "bang",
"dau": [
"Viết điều kiện",
"Đếm những ô nào?"
],
"hang": [
[
"\">100\"",
"Số lớn hơn 100"
],
[
"\"Yes\"",
"Có nội dung Yes"
],
[
"\"Y*\"",
"Bắt đầu bằng chữ Y"
],
[
"A4",
"Bằng giá trị ở ô A4"
]
],
"an": [
1
]
}
],
"gv": "Bảng 10a.1, SGK trang 42. HS đoán ý nghĩa trước khi mở.",
"noi": "Ba kiểu đầu có dấu nháy kép, kiểu cuối thì không. Em đoán vì sao? Dấu sao ở kiểu thứ ba thay cho cái gì?"
},
{
"tieu": "Tính tay với bốn ô",
"than": [
{
"k": "p",
"t": "A1 = 120, A2 = Yes, A3 = Yellow, A4 = 80"
},
{
"k": "viec",
"t": "Làm Phần A, Phiếu học tập 1 theo cặp trong 8 phút."
},
{
"k": "bang",
"dau": [
"Công thức",
"Kết quả"
],
"hang": [
[
"=COUNTIF(A1:A4,\">100\")",
"1"
],
[
"=COUNTIF(A1:A4,\"Yes\")",
"1"
],
[
"=COUNTIF(A1:A4,\"Y*\")",
"2"
],
[
"=COUNTIF(A1:A4,A4)",
"1"
]
],
"an": [
1
]
}
],
"gv": "3 HS lên bảng. Khó khăn dự kiến: quên dấu nháy quanh \">100\".",
"noi": "Chỉ có bốn ô nên em làm máy tính được. Với mỗi công thức, em khoanh những ô được đếm rồi mới ghi số."
},
{
"tieu": "Có nháy hay không có nháy?",
"than": [
{
"k": "phan",
"nhom": [
"Phải có nháy kép",
"Không đặt nháy"
],
"y": [
[
"Lớn hơn 100",
0,
"Có dấu so sánh."
],
[
"Chữ Yes",
0,
"Điều kiện là chữ."
],
[
"Giá trị ở ô F2",
1,
"Là địa chỉ ô."
],
[
"Bắt đầu bằng “Tiền”",
0,
"Chữ kèm dấu sao."
],
[
"Giá trị ở ô A4",
1,
"Là địa chỉ ô."
]
]
}
],
"gv": "[Bổ sung] Chốt lỗi hay gặp: \"F2\" trong nháy là chữ F2, không phải ô F2.",
"noi": "Đây là chỗ hay sai nhất. Có dấu so sánh hoặc là chữ thì phải có nháy. Địa chỉ ô thì sao?"
}
]
},
{
"ten": "Hoạt động 2.2. Dấu $ và sao chép công thức",
"ngan": "Dấu $ và sao chép",
"loai": "kham",
"phut": 10,
"slides": [
{
"tieu": "Viết một lần, dùng chín lần",
"than": [
{
"k": "hoi",
"t": "Sao chép công thức từ G2 xuống, phần nào giữ nguyên, phần nào thay đổi?"
}
],
"hinh": "images/lop-9/bai-10a/cong-thuc-countif.webp",
"gv": "Hình 10a.2, SGK trang 42.",
"noi": "Có chín khoản chi, không lẽ gõ chín công thức? Em viết ở G2 rồi kéo xuống. Để ý xem địa chỉ nào chạy theo, địa chỉ nào đứng yên."
},
{
"tieu": "Có $ và không có $",
"than": [
{
"k": "bang",
"dau": [
"Ô",
"Có dấu $",
"Không có dấu $"
],
"hang": [
[
"G2",
"$B$3:$B$10, F2",
"B3:B10, F2"
],
[
"G3",
"$B$3:$B$10, F3",
"B4:B11, F3"
],
[
"G10",
"$B$3:$B$10, F10",
"B11:B18, F10"
]
],
"an": [
1,
2
]
}
],
"gv": "Câu a, b, SGK trang 43. HS tự viết công thức ở G3, G10 trong 5 phút rồi mới mở.",
"noi": "Em viết công thức sẽ có ở G3 và G10 theo hai cách. Cách không có dấu $ thì vùng đếm trôi đi đâu?"
},
{
"tieu": "Vì sao thiếu $ là sai?",
"than": [
{
"k": "chot",
"t": "Vùng dữ liệu cố định thì dùng $. Điều kiện thay đổi theo dòng thì không."
},
{
"k": "hoi",
"t": "Thiếu dấu $, dòng nào của bảng bị bỏ sót trước tiên?"
},
{
"k": "an",
"t": "Dòng đầu tiên (dòng 3), rồi mất dần từng dòng."
}
],
"gv": "Có trường hợp vẫn ra đúng nhờ may mắn, nên không được chủ quan.",
"noi": "Vùng đếm cứ trượt xuống một dòng thì bỏ sót một dòng phía trên. Có khi kết quả vẫn đúng do may mắn, càng khó phát hiện."
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Viết công thức",
"ngan": "Viết công thức",
"loai": "luyen",
"phut": 8,
"slides": [
{
"tieu": "Bốn yêu cầu, bốn công thức",
"than": [
{
"k": "viec",
"t": "Tự làm Phần B, Phiếu học tập 1 trong 5 phút, dùng bảng Chi tiêu."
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
"Khoản Ở",
"=COUNTIF(B3:B10,\"Ở\")",
"2"
],
[
"Từ 1 000 trở lên",
"=COUNTIF(D3:D10,\">=1000\")",
"3"
],
[
"Dưới 500",
"=COUNTIF(D3:D10,\"<500\")",
"2"
],
[
"Bắt đầu bằng “Tiền”",
"=COUNTIF(C3:C10,\"Tiền*\")",
"3"
]
],
"an": [
1,
2
]
}
],
"gv": "[Bổ sung] 2 HS trả lời. Nhắc: khoản ở cột B, nội dung ở cột C, số tiền ở cột D.",
"noi": "Mỗi yêu cầu, em hỏi hai câu quen thuộc: đếm ở cột nào, đếm cái gì. Viết công thức rồi đếm tay để kiểm tra luôn."
},
{
"tieu": "Đố nhanh",
"than": [
{
"k": "tn",
"t": "Đếm số lần chi từ 300 trở xuống: =COUNTIF(D3:D10, ? ). Điền gì vào dấu hỏi?",
"pa": [
"<=300",
"\"=<300\"",
"\"<=300\"",
"\"300<=\""
],
"dung": 2,
"gt": "Điều kiện có dấu so sánh phải đặt trong nháy kép, dấu < viết trước dấu =."
}
],
"them": true,
"gv": "[Bổ sung] Hỏi: mỗi phương án sai mắc lỗi gì?",
"noi": "Bốn điều kiện chỉ khác nhau chút xíu. Em soi thật kĩ dấu nháy và thứ tự hai dấu."
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Sửa công thức AI viết",
"ngan": "Sửa công thức AI",
"loai": "van",
"phut": 8,
"slides": [
{
"tieu": "AI viết công thức cho ô G2",
"than": [
{
"k": "viec",
"t": "Tìm lỗi theo cặp trong 5 phút, Phần C, Phiếu học tập 1."
},
{
"k": "da",
"y": [
[
"=COUNTIF(B3:B10,F2)",
"Thiếu $, vùng trượt khi sao chép"
],
[
"=COUNTIF($B$3:$B$10,\"F2\")",
"\"F2\" là chữ, không phải ô; ra 0"
]
]
}
],
"gv": "[Bổ sung] Năng lực AI 9.B2.1. Nếu không dạy phần AI, coi đây là bài của một bạn.",
"noi": "Công thức này phải dùng được khi kéo xuống tận G10. Cả hai đều trông rất ổn, nhưng đều có lỗi. Em tìm ra không?"
},
{
"tieu": "Công thức đúng và cách kiểm tra",
"than": [
{
"k": "chot",
"t": "=COUNTIF($B$3:$B$10,F2)"
},
{
"k": "ds",
"y": [
"Đếm tay một khoản rồi so với máy",
"Cộng cả cột G, so với số dòng dữ liệu"
]
},
{
"k": "viec",
"t": "Về nhà: hỏi 5 bạn muốn học trường THPT nào, ghi bằng chữ A, B, C, D."
}
],
"gv": "Khảo sát không bắt buộc bạn trả lời, không ghi tên bạn.",
"noi": "Sửa xong vẫn phải có cách kiểm tra. Tổng cột G phải bằng số dòng dữ liệu, vì sao nhỉ? Về nhà em làm một khảo sát nhỏ để tiết sau dùng."
}
]
}
]
},
{
"ten": "Tiết 2. Thực hành sử dụng hàm COUNTIF",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu",
"ngan": "Nhắc lại cú pháp",
"loai": "mo",
"phut": 3,
"slides": [
{
"tieu": "Viết nhanh trong 30 giây",
"than": [
{
"k": "hoi",
"t": "Đếm số ô lớn hơn 1000 trong D3:D10, viết thế nào?"
},
{
"k": "an",
"t": "=COUNTIF(D3:D10,\">1000\")"
}
],
"gv": "HS viết ra nháp, 1 HS đọc. Kiểm tra dấu nháy.",
"noi": "Khởi động bằng một công thức. Viết xong giơ nháp lên cho cô (thầy) xem, nhớ đủ dấu nháy nhé."
},
{
"tieu": "Ba việc của tiết này",
"than": [
{
"k": "buoc",
"y": [
[
"Đếm số lần thu, chi",
"Trên tệp TaiChinhGiaDinh"
],
[
"Thêm dữ liệu, làm khảo sát",
"Sửa vùng cho đúng"
],
[
"Áp dụng",
"Tệp KinhPhiTrienLam"
]
]
}
],
"gv": "Kiểm tra mỗi máy đã có tệp. Phát Phiếu học tập 2.",
"noi": "Hôm nay làm trên máy cả tiết. Hai bạn đổi vai khi chuyển từ trang Chi tiêu sang trang Thu nhập."
}
]
},
{
"ten": "Hoạt động 2. Thực hành trên Chi tiêu và Thu nhập",
"ngan": "Chi tiêu và Thu nhập",
"loai": "kham",
"phut": 17,
"slides": [
{
"tieu": "Đếm trên trang Chi tiêu",
"than": [
{
"k": "buoc",
"y": [
[
"Nhập dữ liệu",
"Chọn khoản từ danh sách thả xuống"
],
[
"Viết công thức ở G2",
"=COUNTIF($B$3:$B$10,F2)"
],
[
"Sao chép xuống G10",
"Kéo nút điền ở góc ô"
],
[
"Kiểm tra",
"Cộng cột G, so với số dòng"
]
]
}
],
"gv": "SGK trang 43. 14 phút cho cả hai trang. Hỗ trợ: dùng tệp có sẵn dữ liệu.",
"noi": "Bạn thứ nhất làm trang Chi tiêu. Dữ liệu chọn từ danh sách đã cài ở bài trước, đừng gõ tay kẻo thừa dấu cách."
},
{
"tieu": "Làm tiếp trang Thu nhập",
"than": [
{
"k": "hoi",
"t": "Công thức ở G2 của trang này khác trang Chi tiêu ở chỗ nào?"
}
],
"hinh": "images/lop-9/bai-10a/bang-thu-nhap.webp",
"gv": "SGK trang 44. HS đổi vai. Vùng dữ liệu phụ thuộc số dòng của trang Thu nhập.",
"noi": "Đổi vai. Trang này có số dòng khác, vậy vùng đếm phải sửa thế nào? Đừng chép nguyên công thức cũ."
},
{
"tieu": "Đối chiếu kết quả",
"than": [
{
"k": "bang",
"dau": [
"Trang",
"Cột G lần lượt",
"Tổng"
],
"hang": [
[
"Chi tiêu",
"2, 1, 1, 1, 1, 0, 1, 1, 0",
"8"
],
[
"Thu nhập",
"1, 1, 2, 1, 1",
"6"
]
],
"an": [
1,
2
]
},
{
"k": "hoi",
"t": "Tổng cột G có bằng số dòng dữ liệu không?"
}
],
"gv": "1 cặp trình diễn.",
"noi": "Em so từng số với màn hình của mình. Tổng phải bằng số dòng dữ liệu, nếu lệch là có chỗ sai."
},
{
"tieu": "Vì sao lại ra 0?",
"than": [
{
"k": "da",
"y": [
[
"Tên khoản có dấu cách thừa",
"Chọn lại từ danh sách thả xuống"
],
[
"Đặt F2 trong nháy kép",
"Bỏ dấu nháy"
],
[
"Khoản đó chưa chi lần nào",
"Kết quả 0 là đúng"
]
]
}
],
"gv": "Dùng làm bảng tra lỗi trong lúc thực hành.",
"noi": "Ra 0 chưa chắc là sai. Em xét ba khả năng này trước khi gọi cô (thầy)."
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Thêm dữ liệu, khảo sát chọn trường",
"ngan": "Thêm dữ liệu, khảo sát",
"loai": "luyen",
"phut": 17,
"slides": [
{
"tieu": "Thêm hai dòng, công thức còn đúng?",
"than": [
{
"k": "viec",
"t": "Thêm 2 dòng vào mỗi trang rồi sửa công thức."
},
{
"k": "da",
"y": [
[
"Dữ liệu mới nằm ở đâu?",
"Dòng 11 và 12"
],
[
"Vùng mới là gì?",
"$B$3:$B$12"
],
[
"Công thức ở G2?",
"=COUNTIF($B$3:$B$12,F2)"
]
]
}
],
"gv": "Câu 1 phần Luyện tập, SGK trang 44. Cả hoạt động thực hành 13 phút.",
"noi": "Thêm hai dòng rồi nhìn cột G: số có thay đổi không? Vì sao máy không đếm hai dòng mới?"
},
{
"tieu": "Khảo sát chọn trường",
"than": [
{
"k": "viec",
"t": "Lập bảng khảo sát, viết công thức đếm từng trường."
}
],
"hinh": "images/lop-9/bai-10a/khao-sat-chon-truong.webp",
"gv": "Đáp án ô E5: =COUNTIF($B$4:$B$13,D5). Câu 2 phần Luyện tập, Hình 10a.6, SGK trang 44. Nâng cao: dùng số liệu khảo sát của lớp.",
"noi": "Đây là khảo sát mười bạn. Em viết công thức cho trường A rồi sao chép cho ba trường còn lại."
},
{
"tieu": "Kết quả khảo sát",
"than": [
{
"k": "bang",
"dau": [
"Trường",
"Số lượng"
],
"hang": [
[
"A",
"3"
],
[
"B",
"2"
],
[
"C",
"3"
],
[
"D",
"2"
],
[
"Tổng",
"10"
]
],
"an": [
1
]
},
{
"k": "an",
"t": "Ô E5: =COUNTIF($B$4:$B$13,D5). Tổng bằng 10, đúng số bạn được hỏi."
}
],
"gv": "Phiếu học tập 2. 2 cặp nêu công thức.",
"noi": "Bốn trường cộng lại phải bằng số bạn được hỏi. Nếu ra 9 thì em nghĩ lỗi nằm ở đâu?"
},
{
"tieu": "Từ số đếm đến nhận xét",
"than": [
{
"k": "loi",
"y": [
[
"“Trường A tốt nhất vì có 3 bạn chọn.”",
"“Trong 10 bạn được hỏi, trường A và C được chọn nhiều nhất.”"
],
[
"“Cả khối thích trường A.”",
"“Mới hỏi 10 bạn, chưa nói được cho cả khối.”"
]
]
}
],
"them": true,
"gv": "[Bổ sung] Rèn cách phát biểu đúng với số liệu.",
"noi": "Có số rồi thì nói cho đúng. Mười bạn có đại diện cho cả khối không? Em sửa hai câu này giúp cô (thầy)."
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Kinh phí triển lãm",
"ngan": "Kinh phí triển lãm",
"loai": "van",
"phut": 8,
"slides": [
{
"tieu": "Đếm thu chi cho triển lãm",
"than": [
{
"k": "viec",
"t": "Mở KinhPhiTrienLam, nhập ít nhất 4 dòng thu, chi giả định, viết công thức đếm (6 phút)."
},
{
"k": "ds",
"y": [
"Khoản chọn từ danh sách",
"Vùng dữ liệu có dấu $",
"Tổng số lần bằng số dòng"
]
}
],
"gv": "Phần Vận dụng, SGK trang 44. GV xem tại máy.",
"noi": "Giờ em tự làm từ đầu cho dự án của nhóm. Số liệu tự đặt cũng được, quan trọng là công thức đúng và em tự kiểm tra được."
},
{
"tieu": "Hỏi nhanh cuối bài",
"than": [
{
"k": "tn",
"t": "Để kéo xuống cả cột, viết gì trong ngoặc của =COUNTIF( )?",
"pa": [
"B3:B12, F2",
"$B$3:$B$12, F2",
"$B$3:$B$12, $F$2",
"$B$3:$B$12, \"F2\""
],
"dung": 1,
"gt": "Vùng phải cố định, điều kiện F2 phải đổi theo từng dòng."
}
],
"them": true,
"gv": "[Bổ sung] Hỏi: ba công thức kia sai ở đâu khi kéo xuống?",
"noi": "Bốn công thức chỉ khác vài kí hiệu. Em chọn công thức dùng được cho cả cột và nói lỗi của ba công thức còn lại."
},
{
"tieu": "Hoàn thành tệp kinh phí",
"than": [
{
"k": "viec",
"t": "Hoàn thành tệp KinhPhiTrienLam. Không có máy thì viết công thức vào vở."
}
],
"gv": "Bài 11a dùng tiếp tệp này để tính tổng tiền.",
"noi": "Em lưu tệp cẩn thận vì bài sau dùng tiếp. Hôm nay biết chi mấy lần, bài sau sẽ biết chi hết bao nhiêu tiền."
}
]
}
]
}
]
});
