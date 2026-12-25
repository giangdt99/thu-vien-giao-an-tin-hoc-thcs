TV.nhan("giang-day/tin9-bai9a",{
"tiet": [
{
"ten": "Tiết 1. Xác thực dữ liệu tài chính gia đình",
"hd": [
{
"ten": "Hoạt động 1. Mở đầu: Bảng dữ liệu lộn xộn",
"ngan": "Bảng dữ liệu lộn xộn",
"loai": "mo",
"phut": 5,
"slides": [
{
"tieu": "Nhà mình chi cho ăn uống bao nhiêu?",
"than": [
{
"k": "bang",
"dau": [
"Khoản chi",
"Số tiền"
],
"hang": [
[
"Ăn",
"120"
],
[
"ăn uống",
"ba trăm"
],
[
"An",
"-500"
],
[
"tiền ăn",
"80"
]
],
"an": []
},
{
"k": "hoi",
"t": "Muốn cộng tiền ăn uống, bảng này gây khó gì?"
}
],
"gv": "[Bổ sung] Bảng do giáo viên tự đặt để minh hoạ dữ liệu nhập tuỳ ý. 2 HS trả lời.",
"noi": "Bốn dòng này đều nói về ăn uống, nhưng mỗi người trong nhà ghi một kiểu. Em là máy tính, em có biết chúng là cùng một khoản không?"
},
{
"tieu": "Hai chỗ làm máy bó tay",
"than": [
{
"k": "ba",
"y": [
[
"Một khoản, nhiều cách ghi",
"Máy coi “Ăn”, “An”, “tiền ăn” là ba khoản khác nhau"
],
[
"Chữ và số âm trong cột tiền",
"Tổng bị sai hoặc bỏ sót"
]
]
},
{
"k": "chot",
"t": "Muốn tính đúng thì phải nhập đúng ngay từ đầu."
}
],
"gv": "Dẫn vào dự án Quản lí tài chính gia đình.",
"noi": "Sửa từng ô thì rất mệt. Hay hơn là làm sao để ngay lúc gõ, máy đã không cho nhập sai. Hôm nay em sẽ học cách làm đó."
},
{
"tieu": "Dữ liệu sai từ đâu ra?",
"than": [
{
"k": "the",
"y": [
[
"keyboard",
"Gõ nhầm",
"Thừa số 0, sai dấu"
],
[
"users",
"Nhiều người nhập",
"Mỗi người một kiểu"
],
[
"clock",
"Nhập vội",
"Bỏ sót, nhầm cột"
]
]
}
],
"them": true,
"gv": "[Bổ sung] Hỏi: trong ba nguyên nhân, nguyên nhân nào máy có thể giúp ngăn?",
"noi": "Không ai cố tình nhập sai cả. Em nhớ lại xem mình từng gõ nhầm kiểu gì khi làm bảng tính?"
}
]
},
{
"ten": "Hoạt động 2.1. Cấu trúc bảng và công cụ xác thực",
"ngan": "Cấu trúc bảng, xác thực",
"loai": "kham",
"phut": 11,
"slides": [
{
"tieu": "Thiết kế bảng thu chi",
"than": [
{
"k": "hoi",
"t": "Bảng cần những cột nào? Có mấy loại khoản?"
}
],
"hinh": "images/lop-9/bai-09a/khoan-thu-chi.webp",
"gv": "Hoạt động 1, SGK trang 34: hai loại Thu và Chi; cột Ngày, Khoản, Nội dung, Số tiền. Không hỏi số tiền thật của gia đình HS.",
"noi": "Nhà nào cũng có tiền vào và tiền ra. Nếu ghi lại vào bảng, em cần những cột nào để cuối tháng nhìn là hiểu? Không cần nói số tiền thật của nhà mình đâu nhé."
},
{
"tieu": "Data Validation: người gác cổng",
"than": [
{
"k": "hoi",
"t": "Chọn khoản chi từ danh sách khác gì với tự gõ?"
},
{
"k": "an",
"t": "Ai chọn cũng ra cùng một cách ghi, không gõ sai được."
}
],
"hinh": "images/lop-9/bai-09a/danh-sach-tha-xuong.webp",
"gv": "SGK trang 35–36. Data Validation là công cụ xác thực dữ liệu: chỉ cho nhập dữ liệu đúng quy định.",
"noi": "Em nhìn mũi tên nhỏ cạnh ô. Bấm vào là hiện ra danh sách, chỉ việc chọn. Vậy còn ai ghi được thành tiền ăn nữa không?"
},
{
"tieu": "Chọn kiểu cho từng cột",
"than": [
{
"k": "viec",
"t": "Đọc Bảng 9a.1, làm Phần A của phiếu theo cặp (6 phút)."
},
{
"k": "bang",
"dau": [
"Cột",
"Kiểu (Allow)",
"Quy định thêm"
],
"hang": [
[
"Ngày",
"Date",
"Từ ngày bắt đầu theo dõi"
],
[
"Khoản chi",
"List",
"Nguồn =$F$2:$F$10"
],
[
"Nội dung",
"Any value",
"Có thể giới hạn độ dài"
],
[
"Số tiền",
"Whole number",
"Lớn hơn 0; có thông báo lỗi"
]
],
"an": [
1,
2
]
}
],
"gv": "2 cặp trả lời. Câu hỏi trang 37: cột B kiểu List, nguồn F2:F6.",
"noi": "Mỗi cột cần một người gác cổng khác nhau. Cột ngày chỉ cho ngày vào, cột tiền chỉ cho số vào. Cặp em chọn giúp."
},
{
"tieu": "Ghép yêu cầu với kiểu xác thực",
"than": [
{
"k": "phan",
"nhom": [
"List",
"Whole number",
"Date"
],
"y": [
[
"Chọn tên tổ từ danh sách có sẵn",
0,
"Chỉ có vài lựa chọn."
],
[
"Số học sinh vắng",
1,
"Số nguyên."
],
[
"Ngày trả sách thư viện",
2,
"Dữ liệu ngày."
],
[
"Chọn Nam hoặc Nữ",
0,
"Danh sách hai mục."
],
[
"Số vở đã mua",
1,
"Số nguyên, không âm."
]
]
}
],
"gv": "[Bổ sung] Củng cố nhanh trước khi vào máy.",
"noi": "Bây giờ đổi sang bảng của lớp mình. Cô (thầy) đọc cột, em gọi tên kiểu xác thực phù hợp."
}
]
},
{
"ten": "Hoạt động 2.2. Thực hành trên trang Chi tiêu",
"ngan": "Thực hành trang Chi tiêu",
"loai": "kham",
"phut": 15,
"slides": [
{
"tieu": "Nhiệm vụ 1: tạo danh sách thả xuống",
"than": [
{
"k": "buoc",
"y": [
[
"Nhập các khoản chi vào cột F",
"Đây là nguồn của danh sách"
],
[
"Chọn vùng B3:B10",
"Chọn vùng trước, mở lệnh sau"
],
[
"Thẻ Data, nhóm Data Tools",
"Chọn Data Validation"
],
[
"Allow: List, Source: =$F$2:$F$10",
"Nhớ đủ dấu $"
]
]
}
],
"gv": "SGK trang 37–38. 12 phút cho cả hai nhiệm vụ, đổi vai sau Nhiệm vụ 1. Hỗ trợ: dùng tệp mẫu đã có cột F.",
"noi": "Bạn thứ nhất cầm chuột. Nhớ chọn vùng ô trước, rồi mới mở lệnh. Nhiều bạn quên bước này nên chỉ có một ô được cài."
},
{
"tieu": "Tìm nút Data Validation",
"than": [
{
"k": "hoi",
"t": "Nút này nằm ở thẻ nào, nhóm nào?"
}
],
"hinh": "images/lop-9/bai-09a/nut-data-validation.webp",
"gv": "Hình trong SGK trang 37. Giao diện có thể khác theo phiên bản phần mềm.",
"noi": "Em tìm trên màn hình của mình. Thấy rồi thì giơ tay để cô (thầy) biết cả lớp đã theo kịp."
},
{
"tieu": "Chọn kiểu List",
"than": [
{
"k": "hoi",
"t": "Ngoài List, em thấy những kiểu nào khác?"
}
],
"hinh": "images/lop-9/bai-09a/chon-kieu-du-lieu.webp",
"gv": "Kiểu số nguyên, số thập phân, ngày, giờ, độ dài văn bản… đối chiếu Bảng 9a.1.",
"noi": "Ở ô Allow có nhiều kiểu. Hôm nay ta dùng List và Whole number. Em đọc các kiểu còn lại, đoán xem dùng khi nào."
},
{
"tieu": "Chỉ nguồn của danh sách",
"than": [
{
"k": "hoi",
"t": "Vì sao địa chỉ nguồn có dấu $?"
},
{
"k": "an",
"t": "Để mọi ô trong cột B đều dùng đúng một danh sách."
}
],
"hinh": "images/lop-9/bai-09a/nguon-danh-sach.webp",
"gv": "Hình 9a.8. Khó khăn dự kiến: Source thiếu dấu $.",
"noi": "Em kéo chuột chọn vùng danh sách, máy tự điền địa chỉ. Kiểm tra giúp cô (thầy): đã đủ dấu $ chưa?"
},
{
"tieu": "Nhiệm vụ 2: cột tiền chỉ nhận số",
"than": [
{
"k": "buoc",
"y": [
[
"Chọn vùng D3:D10",
"Mở Data Validation"
],
[
"Allow: Whole number",
"Data: greater than, Minimum: 0"
],
[
"Thẻ Error Alert",
"Viết lời nhắc dễ hiểu"
]
]
}
],
"hinh": "images/lop-9/bai-09a/quy-dinh-so-tien.webp",
"gv": "Nhiệm vụ 2, SGK trang 38–39. Đổi vai. Nâng cao: đặt kiểu Date cho cột Ngày.",
"noi": "Đổi chỗ cho nhau nào. Cột tiền phải là số nguyên lớn hơn 0. Lời nhắc khi nhập sai do chính em viết, viết sao cho người nhà đọc là hiểu."
},
{
"tieu": "Nhập thử cho máy bắt lỗi",
"than": [
{
"k": "viec",
"t": "Gõ “ba trăm” vào cột Số tiền."
},
{
"k": "hoi",
"t": "Máy phản ứng thế nào? Lời nhắc của em có dễ hiểu không?"
}
],
"hinh": "images/lop-9/bai-09a/thong-bao-loi.webp",
"gv": "1 cặp trình diễn. HS thử thêm -500.",
"noi": "Cài xong phải thử. Em cố tình gõ sai xem người gác cổng có làm việc không."
}
]
},
{
"ten": "Hoạt động 3. Luyện tập: Trang Thu nhập",
"ngan": "Trang Thu nhập",
"loai": "luyen",
"phut": 9,
"slides": [
{
"tieu": "Tự làm trang Thu nhập",
"than": [
{
"k": "viec",
"t": "Tạo trang Thu nhập, cài xác thực cột B và cột D, nhập ít nhất 3 hàng (7 phút)."
}
],
"hinh": "images/lop-9/bai-09a/trang-thu-nhap.webp",
"gv": "Câu 1, 2 phần Luyện tập, SGK trang 40. GV xem tại máy.",
"noi": "Lần này không có hướng dẫn từng bước nữa. Trang Thu nhập giống trang Chi tiêu, chỉ khác danh sách khoản. Hai bạn tự làm nhé."
},
{
"tieu": "Nhận hay báo lỗi?",
"than": [
{
"k": "viec",
"t": "Dự đoán trước, thử sau. Ghi Phần B của phiếu."
},
{
"k": "bang",
"dau": [
"Nhập vào cột Số tiền",
"Máy phản ứng"
],
"hang": [
[
"1500",
"Nhận"
],
[
"-500",
"Báo lỗi"
],
[
"ba trăm",
"Báo lỗi"
],
[
"2.5",
"Báo lỗi"
]
],
"an": [
1
]
}
],
"gv": "Muốn nhận số thập phân thì đổi thành Decimal. Máy dùng dấu phẩy thập phân thì gõ 2,5.",
"noi": "Quy định là số nguyên lớn hơn 0. Em đoán từng dòng rồi mới gõ thử. Vì sao 2.5 cũng không được?"
},
{
"tieu": "Lời nhắc nào tốt hơn?",
"than": [
{
"k": "loi",
"y": [
[
"“Lỗi!!!”",
"“Số tiền phải là số nguyên lớn hơn 0, tính bằng nghìn đồng.”"
],
[
"“Sai rồi.”",
"“Mời chọn khoản chi trong danh sách.”"
]
]
}
],
"them": true,
"gv": "[Bổ sung] HS đọc lời nhắc của mình cho cặp bên cạnh góp ý.",
"noi": "Người nhập sai cần biết sai ở đâu và sửa thế nào. Em đọc lại lời nhắc của mình, có cần viết lại không?"
}
]
},
{
"ten": "Hoạt động 4. Vận dụng: Kiểm tra hướng dẫn của AI",
"ngan": "Kiểm tra lời AI",
"loai": "van",
"phut": 5,
"slides": [
{
"tieu": "Ba câu hướng dẫn, câu nào sai?",
"than": [
{
"k": "bang",
"dau": [
"AI hướng dẫn",
"Em sửa"
],
"hang": [
[
"Data Validation nằm ở thẻ Home.",
"Sai: thẻ Data, nhóm Data Tools"
],
[
"Để chọn từ danh sách, đặt Allow là List.",
"Đúng"
],
[
"Đặt xong, dữ liệu sai đã nhập trước đó tự bị xoá.",
"Sai: dữ liệu cũ vẫn còn"
]
],
"an": [
1
]
}
],
"gv": "[Bổ sung, tự chọn] Phần C của phiếu, 3 phút, năng lực AI 9.B2.1. Tìm ô sai cũ bằng lệnh Circle Invalid Data. Nếu không dạy phần AI, dành thời gian lập khung KinhPhiTrienLam.",
"noi": "Em vừa làm trên máy nên em có quyền kiểm tra lời hướng dẫn này. Câu thứ ba, em thử ngay trên máy cho chắc."
},
{
"tieu": "Hỏi nhanh trước khi về",
"than": [
{
"k": "tn",
"t": "Xác thực dữ liệu giúp em điều gì?",
"pa": [
"Tự cộng tổng tiền",
"Tự sửa mọi ô đã nhập sai từ trước",
"Ngăn dữ liệu không đúng quy định khi nhập",
"Trang trí bảng đẹp hơn"
],
"dung": 2,
"gt": "Công cụ kiểm tra lúc nhập, còn dữ liệu cũ em phải tự rà lại."
}
],
"them": true,
"gv": "[Bổ sung] Chuẩn bị cho Bài 10a: dữ liệu ghi thống nhất thì mới đếm được.",
"noi": "Một câu thôi để chốt bài. Em chọn đáp án và lấy ví dụ từ bảng vừa làm."
},
{
"tieu": "Khung kinh phí triển lãm",
"than": [
{
"k": "viec",
"t": "Lập khung bảng KinhPhiTrienLam gồm hai trang: thu và chi."
}
],
"gv": "Phần Vận dụng, SGK trang 40. HS không có máy kẻ khung trên giấy.",
"noi": "Nhớ dự án triển lãm tin học chứ? Về nhà em lập khung bảng kinh phí cho nhóm, bài sau ta sẽ dùng luôn."
}
]
}
]
}
]
});
