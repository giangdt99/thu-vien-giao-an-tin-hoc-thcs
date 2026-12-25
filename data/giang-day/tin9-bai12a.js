TV.nhan("giang-day/tin9-bai12a",{
"tiet": [
{
"ten": "Tiết 1. Quy tắc 50-30-20 và hàm IF",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu: Chia 100 nghìn đồng",
"ngan": "Chia 100 nghìn đồng",
"loai": "mo",
"phut": 6,
"slides": [
{
"tieu": "Có 100 nghìn đồng, em chia thế nào?",
"than": [
{
"k": "the",
"y": [
[
"apple",
"Việc cần",
"Ăn sáng, bút, vé xe"
],
[
"gamepad-2",
"Việc thích",
"Truyện, trà sữa, trò chơi"
],
[
"coins",
"Tiết kiệm",
"Để dành cho việc lớn"
]
]
},
{
"k": "viec",
"t": "Viết trong 1 phút: mỗi phần bao nhiêu tiền?"
}
],
"gv": "3 HS trả lời. Không đánh giá hoàn cảnh hay cách tiêu tiền của HS.",
"noi": "Giả sử em có 100 nghìn đồng cho cả tuần. Em chia cho ba phần này thế nào? Không có đáp án đúng sai, em cứ viết thật."
},
{
"tieu": "Quy tắc 50-30-20",
"than": [
{
"k": "hoi",
"t": "Cách chia của em giống hay khác quy tắc này?"
}
],
"hinh": "images/lop-9/bai-12a/quy-tac-50-30-20.webp",
"gv": "Hình 12a.1, SGK trang 48. Nhấn mạnh: tỉ lệ có thể thay đổi theo hoàn cảnh mỗi nhà.",
"noi": "Đây là một cách chia nhiều người hay dùng: 50 phần trăm cho việc cần, 30 cho việc thích, 20 để dành. Không phải nhà nào cũng theo được đúng như vậy."
},
{
"tieu": "Cần hay thích?",
"than": [
{
"k": "phan",
"nhom": [
"Cần",
"Thích",
"Tiết kiệm"
],
"y": [
[
"Tiền ăn hằng ngày",
0,
"Nhu cầu thiết yếu."
],
[
"Vé xem phim",
1,
"Không có vẫn ổn."
],
[
"Tiền điện nước",
0,
"Nhu cầu thiết yếu."
],
[
"Bỏ ống heo",
2,
"Để dành."
],
[
"Ốp điện thoại mới",
1,
"Mong muốn cá nhân."
]
]
}
],
"them": true,
"gv": "[Bổ sung] Chấp nhận ý kiến khác nếu có lí do, ví dụ ốp cũ đã vỡ.",
"noi": "Phân biệt cần và thích đôi khi khó lắm. Em xếp từng khoản và nói lí do. Bạn khác có quyền phản đối."
}
]
},
{
"ten": "Hoạt động 2.1. Tổng hợp theo mục chi",
"ngan": "Tổng hợp theo mục chi",
"loai": "kham",
"phut": 10,
"slides": [
{
"tieu": "Gom chín khoản thành ba mục",
"than": [
{
"k": "hoi",
"t": "Cột Mục chi ghi A, B, C để làm gì?"
}
],
"hinh": "images/lop-9/bai-12a/bang-muc-chi.webp",
"gv": "Hoạt động 1, Hình 12a.2, SGK trang 48. A: nhu cầu thiết yếu, B: mong muốn cá nhân, C: tiết kiệm.",
"noi": "Bảng cũ có chín khoản chi. Muốn áp dụng quy tắc 50-30-20 thì phải biết khoản nào thuộc mục nào. Cột mới làm việc đó."
},
{
"tieu": "Hai công thức quen, một câu nói mới",
"than": [
{
"k": "da",
"y": [
[
"M3: tổng tiền của mục A",
"=SUMIF($I$2:$I$10, K3, $H$2:$H$10)"
],
[
"N3: tỉ lệ của mục A",
"=M3/$H$11*100%"
]
]
}
],
"gv": "Hình 12a.3, SGK trang 48. HS làm theo cặp 6 phút.",
"noi": "Công thức đầu em đã học ở bài trước rồi. Công thức sau là phép chia lấy phần trăm. Vì sao H11 có dấu $ mà M3 thì không?"
},
{
"tieu": "Nói quy tắc bằng câu “Nếu…”",
"than": [
{
"k": "p",
"t": "Mục A nên chiếm khoảng 50% tổng chi."
},
{
"k": "hoi",
"t": "Nói cách nhận xét bằng câu “Nếu… thì… còn không thì…”."
},
{
"k": "an",
"t": "Nếu tỉ lệ mục A lớn hơn 50% thì ghi “Nhiều hơn”, còn không thì ghi “Ít hơn”."
}
],
"gv": "2 cặp trả lời. Câu nói này chuyển thẳng thành hàm IF.",
"noi": "Em không cần nghĩ đến công thức vội. Cứ nói bằng tiếng Việt cho rõ: nếu thế nào thì ghi gì, còn không thì ghi gì."
}
]
},
{
"ten": "Hoạt động 2.2. Hàm IF và IF lồng nhau",
"ngan": "Hàm IF",
"loai": "kham",
"phut": 13,
"slides": [
{
"tieu": "Câu “Nếu” biến thành công thức",
"than": [
{
"k": "chot",
"t": "=IF(điều kiện, giá trị nếu đúng, giá trị nếu sai)"
},
{
"k": "chuoi",
"y": [
"Nếu N3 > 50%",
"thì “Nhiều hơn”",
"còn không “Ít hơn”"
]
},
{
"k": "an",
"t": "=IF(N3>50%,\"Nhiều hơn\",\"Ít hơn\")"
}
],
"gv": "Mục 1, SGK trang 49. Chữ phải đặt trong nháy kép.",
"noi": "Ba phần của câu nói thành ba phần của công thức, cách nhau bởi dấu phẩy. Em đọc công thức lên bằng tiếng Việt xem có đúng câu vừa rồi không."
},
{
"tieu": "Viết tiếp cho hai mục còn lại",
"than": [
{
"k": "viec",
"t": "Theo cặp, viết công thức cho O4 và O5 vào Phiếu học tập 1."
},
{
"k": "da",
"y": [
[
"O4: mục B, mức 30%",
"=IF(N4>30%,\"Nhiều hơn\",\"Ít hơn\")"
],
[
"O5: mục C, mức 20%",
"=IF(N5>20%,\"Nhiều hơn\",\"Ít hơn\")"
]
]
}
],
"gv": "2 HS lên bảng. Khó khăn dự kiến: quên nháy kép quanh chữ.",
"noi": "Hai công thức này giống mẫu, chỉ khác ô và khác mức. Viết xong em đếm ngoặc, đếm nháy xem đủ đôi chưa."
},
{
"tieu": "Có tới ba câu trả lời thì sao?",
"than": [
{
"k": "p",
"t": "=IF(N3>80%,\"Nhiều quá\",IF(N3>50%,\"Nhiều hơn\",\"Ít hơn\"))"
},
{
"k": "buoc",
"y": [
[
"N3 > 80%?",
"Đúng thì ghi “Nhiều quá” và dừng"
],
[
"Không, vậy N3 > 50%?",
"Đúng thì ghi “Nhiều hơn” và dừng"
],
[
"Vẫn không",
"Ghi “Ít hơn”"
]
]
}
],
"gv": "IF lồng nhau, Hình 12a.4, SGK trang 49. Nhấn mạnh thứ tự kiểm tra.",
"noi": "Trong nhánh còn không, ta đặt thêm một câu nếu nữa. Máy hỏi từ trên xuống, gặp câu đúng đầu tiên là dừng."
},
{
"tieu": "Đóng vai máy tính",
"than": [
{
"k": "viec",
"t": "Tính kết quả với ba giá trị của N3, Phần A, Phiếu học tập 1."
},
{
"k": "da",
"y": [
[
"N3 = 90%",
"Nhiều quá"
],
[
"N3 = 65%",
"Nhiều hơn"
],
[
"N3 = 50%",
"Ít hơn, vì 50% không lớn hơn 50%"
]
]
}
],
"gv": "Giá trị 50% là chỗ hay nhầm. Hỏi: muốn 50% ra “Nhiều hơn” thì sửa dấu gì?",
"noi": "Em đi từng câu hỏi như máy. Cẩn thận với giá trị thứ ba: 50 phần trăm có lớn hơn 50 phần trăm không?"
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Đọc công thức",
"ngan": "Bắt lỗi công thức",
"loai": "luyen",
"phut": 8,
"slides": [
{
"tieu": "Ba công thức, ba lỗi",
"than": [
{
"k": "viec",
"t": "Tự làm Phần B, Phiếu học tập 1 trong 5 phút."
},
{
"k": "bang",
"dau": [
"Công thức",
"Lỗi"
],
"hang": [
[
"=IF(N3>50%,Nhiều hơn,Ít hơn)",
"Thiếu nháy kép quanh chữ"
],
[
"=IF(\"Nhiều hơn\",\"Ít hơn\",N3>50%)",
"Sai thứ tự, điều kiện phải đứng đầu"
],
[
"=IF(N3>80%,\"Nhiều quá\",IF(N3>50%,\"Nhiều hơn\",\"Ít hơn\")",
"Thiếu một ngoặc đóng ở cuối"
]
],
"an": [
1
]
}
],
"gv": "[Bổ sung] 3 HS trả lời, mỗi em sửa một công thức.",
"noi": "Máy sẽ báo lỗi hoặc cho kết quả lạ với cả ba. Em tìm lỗi rồi viết lại cho đúng."
},
{
"tieu": "Kiểm tra nhanh ba thứ",
"than": [
{
"k": "the",
"y": [
[
"quote",
"Nháy kép",
"Chữ nào cũng có đôi"
],
[
"list-checks",
"Thứ tự",
"Điều kiện, đúng, sai"
],
[
"code",
"Ngoặc",
"Mở mấy thì đóng bấy nhiêu"
]
]
},
{
"k": "tn",
"t": "=IF(B2>=5,\"Đạt\",\"Chưa đạt\") cho kết quả gì khi B2 = 5?",
"pa": [
"Chưa đạt",
"Đạt",
"Báo lỗi",
"5"
],
"dung": 1,
"gt": "Dấu >= gồm cả trường hợp bằng 5."
}
],
"gv": "[Bổ sung] HS ghi ba điều cần kiểm tra vào vở.",
"noi": "Trước khi bấm Enter, em soát ba thứ: nháy, thứ tự, ngoặc. Rồi thử một câu nhanh, để ý dấu lớn hơn hoặc bằng."
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: “Ít hơn” là tốt hay xấu?",
"ngan": "“Ít hơn” tốt hay xấu?",
"loai": "van",
"phut": 8,
"slides": [
{
"tieu": "Cùng hai chữ, khác ý nghĩa",
"than": [
{
"k": "ba",
"y": [
[
"Mong muốn cá nhân",
"“Ít hơn” 30%: ổn, chi vừa phải cho việc thích"
],
[
"Tiết kiệm",
"“Ít hơn” 20%: cần cải thiện, để dành còn ít"
]
]
},
{
"k": "hoi",
"t": "Vậy máy tính có biết tốt hay xấu không?"
}
],
"gv": "[Bổ sung] HS trao đổi 3 phút rồi mới mở hai ô.",
"noi": "Máy ghi Ít hơn cho cả hai mục. Theo em hai chữ này có cùng nghĩa tốt không? Nghĩ đến việc của nhà mình rồi trả lời."
},
{
"tieu": "Máy so sánh, người hiểu ý nghĩa",
"than": [
{
"k": "chot",
"t": "Hàm IF chỉ so sánh. Con người mới biết kết quả đó tốt hay cần thay đổi."
},
{
"k": "viec",
"t": "Về nhà: hỏi người thân cách gia đình cân đối chi tiêu, không cần nêu số tiền."
}
],
"gv": "Nhắc HS tôn trọng chuyện riêng của gia đình mình và của bạn.",
"noi": "Công thức do em đặt, ý nghĩa cũng do em hiểu. Tối nay hỏi bố mẹ xem nhà mình ưu tiên khoản nào nhé, không cần kể số tiền."
}
]
}
]
},
{
"ten": "Tiết 2. Thực hành sử dụng hàm IF",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu",
"ngan": "Nhắc lại cú pháp",
"loai": "mo",
"phut": 3,
"slides": [
{
"tieu": "Đạt hay chưa đạt?",
"than": [
{
"k": "hoi",
"t": "Ô B2 từ 5 trở lên ghi “Đạt”, còn không ghi “Chưa đạt”. Viết công thức."
},
{
"k": "an",
"t": "=IF(B2>=5,\"Đạt\",\"Chưa đạt\")"
}
],
"gv": "HS viết ra nháp trong 1 phút.",
"noi": "Khởi động bằng công thức hay dùng nhất ở trường. Từ 5 trở lên, vậy dùng dấu gì?"
},
{
"tieu": "Sản phẩm của tiết này",
"than": [
{
"k": "hoi",
"t": "Bảng tổng hợp có những cột nào? Cột nào dùng hàm IF?"
}
],
"hinh": "images/lop-9/bai-12a/khung-tong-hop.webp",
"gv": "SGK trang 50. Cột Trạng thái dùng IF.",
"noi": "Đây là khung bảng em sẽ làm. Em chỉ vào từng cột và nói cột đó dùng công thức gì: SUMIF, phép chia hay IF."
}
]
},
{
"ten": "Hoạt động 2. Thực hành tổng hợp mục chi",
"ngan": "Tổng hợp mục chi",
"loai": "kham",
"phut": 16,
"slides": [
{
"tieu": "Bốn việc trên trang Chi tiêu",
"than": [
{
"k": "buoc",
"y": [
[
"Thêm cột Mục chi (cột I)",
"Ghi A, B hoặc C cho từng khoản"
],
[
"Tính tổng ở H11",
"=SUM(H2:H10)"
],
[
"Tạo bảng K1:O5",
"Mục, tên mục, tổng, tỉ lệ, trạng thái"
],
[
"Nhập công thức",
"Cột M, N, O"
]
]
}
],
"gv": "SGK trang 50–51. 13 phút. Hỗ trợ: tệp có sẵn cột I và khung bảng.",
"noi": "Hai bạn làm hai việc đầu rồi đổi vai. Cột Mục chi phải ghi đúng chữ A, B, C, thừa dấu cách là SUMIF bỏ qua ngay."
},
{
"tieu": "Công thức tổng chi theo mục",
"than": [
{
"k": "hoi",
"t": "Vùng xét là cột nào? Vùng cộng là cột nào?"
},
{
"k": "an",
"t": "Xét cột I (mục chi), cộng cột H (tổng tiền từng khoản)."
}
],
"hinh": "images/lop-9/bai-12a/cong-thuc-tong-chi.webp",
"gv": "SGK trang 50. Hai vùng cùng từ dòng 2 đến dòng 10.",
"noi": "Vẫn là ba câu hỏi của SUMIF: xét ở đâu, xét điều gì, cộng ở đâu. Em trả lời rồi hãy gõ."
},
{
"tieu": "Kết quả của em có khớp?",
"than": [
{
"k": "bang",
"dau": [
"Mục",
"Tổng (nghìn đồng)",
"Tỉ lệ",
"Trạng thái"
],
"hang": [
[
"A",
"12 340",
"90,5%",
"Nhiều hơn"
],
[
"B",
"300",
"2,2%",
"Ít hơn"
],
[
"C",
"1 000",
"7,3%",
"Ít hơn"
]
],
"an": [
1,
2,
3
]
},
{
"k": "hoi",
"t": "Ba tỉ lệ cộng lại được bao nhiêu? Vì sao?"
}
],
"gv": "1 cặp trình diễn. Ô N3 hiện 0,90 thì định dạng ô kiểu phần trăm.",
"noi": "Em so với màn hình của mình. Nếu cột tỉ lệ hiện 0,9 thì công thức vẫn đúng, chỉ cần đổi cách hiển thị sang phần trăm."
},
{
"tieu": "Đọc bảng thành lời",
"than": [
{
"k": "an",
"t": "Gia đình trong bài chi 90,5% cho nhu cầu thiết yếu, chỉ để dành 7,3%."
},
{
"k": "hoi",
"t": "Theo em, gia đình này nên điều chỉnh gì trước?"
}
],
"them": true,
"gv": "[Bổ sung] Câu trả lời mở. Nhấn mạnh: nhu cầu thiết yếu có thể khó giảm, tuỳ hoàn cảnh.",
"noi": "Số liệu biết nói nếu em biết đọc. Em nói một câu về gia đình trong bài và một gợi ý thật nhẹ nhàng."
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Thưởng đại lí",
"ngan": "Thưởng đại lí",
"loai": "luyen",
"phut": 15,
"slides": [
{
"tieu": "Bán nhiều, thưởng nhiều",
"than": [
{
"k": "viec",
"t": "Làm câu a, b phần Luyện tập (SGK trang 51), Phiếu học tập 2."
},
{
"k": "da",
"y": [
[
"Câu a: trên 10 000 thưởng 5%",
"=IF(B2>10000, 5%, 0%)"
],
[
"Câu b: tiền thưởng",
"=B2*C2"
]
]
}
],
"hinh": "images/lop-9/bai-12a/thuong-dai-li.webp",
"gv": "Cả hoạt động thực hành 11 phút. Đơn vị nghìn đồng.",
"noi": "Đại lí bán trên 10 triệu đồng thì được thưởng. Đúng 10 triệu có được không? Em đọc kĩ đề rồi chọn dấu so sánh."
},
{
"tieu": "Câu c: thưởng theo nhiều mức",
"than": [
{
"k": "chuoi",
"y": [
"Trên 20 000: 6%",
"Trên 15 000: 4%",
"Trên 10 000: 2%",
"Còn lại: 0%"
]
},
{
"k": "an",
"t": "=IF(B2>20000, 6%, IF(B2>15000, 4%, IF(B2>10000, 2%, 0%)))"
}
],
"gv": "Khó khăn dự kiến: xếp điều kiện từ nhỏ đến lớn. IF dừng ở điều kiện đúng đầu tiên nên bắt đầu từ mức cao nhất.",
"noi": "Có bốn mức thưởng, tức là ba câu nếu. Nên hỏi mức nào trước? Nhớ là máy dừng ngay ở câu đúng đầu tiên."
},
{
"tieu": "Kết quả bốn đại lí",
"than": [
{
"k": "bang",
"dau": [
"Đại lí",
"Doanh thu",
"Tỉ lệ (a)",
"Tiền (b)",
"Tỉ lệ (c)",
"Tiền (c)"
],
"hang": [
[
"A",
"6 000",
"0%",
"0",
"0%",
"0"
],
[
"B",
"10 000",
"0%",
"0",
"0%",
"0"
],
[
"C",
"12 000",
"5%",
"600",
"2%",
"240"
],
[
"D",
"18 000",
"5%",
"900",
"4%",
"720"
]
],
"an": [
2,
3,
4,
5
]
}
],
"gv": "2 cặp trả lời.",
"noi": "Em đối chiếu từng ô. Cách thưởng ở câu a và câu c, đại lí nào được lợi hơn ở mỗi cách?"
},
{
"tieu": "AI xếp ngược thứ tự",
"than": [
{
"k": "p",
"t": "=IF(B2>10000, 2%, IF(B2>15000, 4%, IF(B2>20000, 6%, 0%)))"
},
{
"k": "da",
"y": [
[
"Thử với 18 000",
"Ra 2%, đúng ra phải là 4%"
],
[
"Lỗi ở đâu?",
"Mức thấp xét trước nên hai mức cao không bao giờ được xét"
],
[
"Ai chịu trách nhiệm nếu trả thưởng sai?",
"Người dùng công thức"
]
]
}
],
"gv": "[Bổ sung, tự chọn] Phần C, Phiếu 2, năng lực AI 9.B2.1. Không dạy phần AI thì bỏ màn này.",
"noi": "Công thức này không báo lỗi gì cả, chạy rất mượt. Nhưng em thử với 18 000 xem. Đại lí D sẽ nói gì khi nhận tiền?"
},
{
"tieu": "Hỏi nhanh về thứ tự",
"than": [
{
"k": "tn",
"t": "Xếp loại: từ 8 là Giỏi, từ 6,5 là Khá, còn lại Đạt. Nên hỏi điều kiện nào trước?",
"pa": [
"Từ 6,5 trở lên",
"Từ 8 trở lên",
"Dưới 6,5 rồi dưới 8 đều ghi Đạt",
"Thứ tự nào cũng được"
],
"dung": 1,
"gt": "Hỏi mức cao trước, nếu không điểm 9 sẽ dừng ngay ở Khá."
}
],
"them": true,
"gv": "[Bổ sung] Ngưỡng xếp loại trên màn là ví dụ tự đặt.",
"noi": "Nếu hỏi từ 6,5 trở lên trước thì bạn được 9 điểm sẽ được xếp loại gì?"
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Nhận xét nhiều mức",
"ngan": "Nhận xét nhiều mức",
"loai": "van",
"phut": 11,
"slides": [
{
"tieu": "Tự đặt ngưỡng nhận xét",
"than": [
{
"k": "viec",
"t": "Sửa O3, tự đặt ngưỡng cho O4 và O5 (7 phút)."
},
{
"k": "da",
"y": [
[
"O3",
"=IF(N3>80%,\"Nhiều quá\",IF(N3>50%, \"Nhiều hơn\", \"Ít hơn\"))"
],
[
"O5, ví dụ",
"=IF(N5<10%,\"Quá ít\",IF(N5<20%,\"Ít hơn\",\"Tốt\"))"
]
]
}
],
"gv": "Câu 1, 2 phần Vận dụng, SGK trang 51. Mỗi cặp viết thêm một đề xuất cho gia đình trong bài.",
"noi": "Bây giờ em là người đặt luật. Với tiết kiệm thì càng ít càng đáng lo, nên câu nhận xét cũng phải khác. Em chọn từ nào cho dễ nghe?"
},
{
"tieu": "Đề xuất cho gia đình trong bài",
"than": [
{
"k": "loi",
"y": [
[
"“Nhà này tiêu hoang.”",
"“Mục thiết yếu chiếm 90,5%, thử xem khoản nào có thể giảm dần.”"
],
[
"“Phải để dành 20% ngay tháng sau.”",
"“Tăng tiết kiệm từng chút, ví dụ mỗi tháng thêm một ít.”"
]
]
}
],
"gv": "[Bổ sung] 2 cặp đọc đề xuất. Rèn cách góp ý có số liệu và tôn trọng.",
"noi": "Góp ý chuyện tiền nong phải khéo. Em dùng số liệu trong bảng và nói sao cho người nghe thấy làm được."
},
{
"tieu": "Kế hoạch một tuần",
"than": [
{
"k": "viec",
"t": "Lập kế hoạch chi tiêu một tuần theo ba mục, dùng số tiền giả định."
}
],
"gv": "HS không có máy kẻ bảng vào vở.",
"noi": "Em tự lập kế hoạch cho một tuần với số tiền tưởng tượng. Chia ba mục, tính phần trăm và tự nhận xét."
}
]
}
]
}
]
});
