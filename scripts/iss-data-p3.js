/* Học viện CodeHub — Bảo mật Hệ thống Thông tin (ISS_CHAPTERS_P3) */
(function(g){
  g.ISS_CHAPTERS_P3 = [
  {
    "id": 11,
    "title": "CHƯƠNG 11. BẢO MẬT DỮ LIỆU",
    "desc": "Phân loại dữ liệu theo độ nhạy cảm, mã hóa dữ liệu At-Rest & In-Transit, phòng chống thất thoát dữ liệu DLP và tiêu hủy dữ liệu an toàn.",
    "lessons": [
      {
        "id": 41,
        "title": "Bài 41. Phân loại dữ liệu theo mức độ nhạy cảm",
        "simId": "iss-sim-15",
        "labModule": "file_sec",
        "domain": "data",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Phân loại dữ liệu theo mức độ nhạy cảm\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Phân loại dữ liệu theo mức độ nhạy cảm\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Phân loại dữ liệu (Data Classification) giúp tổ chức áp dụng nguồn lực bảo vệ tương xứng với mức độ rủi ro. Thang phân loại phổ biến gồm 4 cấp: Public (Công khai — thông báo tuyển sinh), Internal (Nội bộ — quy chế vận hành), Confidential (Mật — bảng điểm, hồ sơ học sinh/nhân sự) và Restricted/Secret (Tuyệt mật — khóa mật mã gốc, bí mật kinh doanh/quốc gia).",
          "Mỗi cấp độ phải đi kèm Quy tắc xử lý bắt buộc (Data Handling Matrix): dữ liệu Confidential và Restricted bắt buộc mã hóa khi lưu trữ lẫn truyền tải, gắn nhãn Metadata, kiểm soát truy cập chặt và cấm sao chép ra thiết bị cá nhân không quản lý.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Phân loại dữ liệu theo mức độ nhạy cảm\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Data Classification",
            "vi": "Quá trình sắp xếp dữ liệu vào các cấp độ nhạy cảm để áp dụng biện pháp bảo vệ tương ứng"
          },
          {
            "en": "Data Labeling / Tagging",
            "vi": "Gắn nhãn siêu dữ liệu trực quan và kỹ thuật lên tập tin để công cụ DLP tự động nhận diện"
          },
          {
            "en": "Data Handling Policy",
            "vi": "Quy định chi tiết cách lưu trữ, truyền tải, chia sẻ và hủy cho từng cấp độ dữ liệu"
          },
          {
            "en": "Sensitive Personal Data",
            "vi": "Dữ liệu cá nhân nhạy cảm gắn với quyền riêng tư mà khi bị lộ gây ảnh hưởng trực tiếp tới cá nhân"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Phân loại dữ liệu theo mức độ nhạy cảm",
          "nodes": [
            "Khám phá Nguồn Dữ liệu",
            "Phân loại 4 Cấp (Public→Restricted)",
            "Gắn Nhãn Metadata",
            "Thực thi Quy tắc Mã hóa/DLP"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Phân loại dữ liệu theo mức độ nhạy cảm",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Phân loại dữ liệu theo mức độ nhạy cảm: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Khám phá Nguồn Dữ liệu"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Phân loại 4 Cấp (Public→Restricted) • Gắn Nhãn Metadata"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Thực thi Quy tắc Mã hóa/DLP"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Phân loại dữ liệu theo mức độ nhạy cảm\": Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Không phân loại dữ liệu dẫn đến lưu trữ bảng điểm và số định danh cá nhân chung thư mục chia sẻ công khai với tài liệu thông báo chung. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Phân loại dữ liệu theo mức độ nhạy cảm\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Phân loại dữ liệu theo mức độ nhạy cảm\", đối chiếu 4 thuật ngữ cốt lõi (Data Classification, Data Labeling / Tagging, Data Handling Policy, Sensitive Personal Data) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Phân loại dữ liệu theo mức độ nhạy cảm\": giả lập tình huống cấu hình lệch chuẩn (Không phân loại dữ liệu dẫn đến lưu trữ bảng điểm và số định danh cá nhân chung thư mục chia sẻ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Phân loại dữ liệu theo mức độ nhạy cảm\" (Không phân loại dữ liệu dẫn đến lưu trữ bảng điểm và số định danh cá nhân chung thư mục chia sẻ công khai với tài liệu thông báo chung.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Phân loại dữ liệu theo mức độ nhạy cảm.",
          "Đã áp dụng cấu hình chuẩn: Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Phân loại dữ liệu theo mức độ nhạy cảm\", thuật ngữ chuyên ngành \"Data Classification\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Quá trình sắp xếp dữ liệu vào các cấp độ nhạy cảm để áp dụng biện pháp bảo vệ tương ứng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Data Classification\" được định nghĩa là: Quá trình sắp xếp dữ liệu vào các cấp độ nhạy cảm để áp dụng biện pháp bảo vệ tương ứng. Đây là khái niệm nền tảng cần nắm vững trong Phân loại dữ liệu theo mức độ nhạy cảm."
          },
          {
            "q": "Khái niệm \"Data Labeling / Tagging\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Gắn nhãn siêu dữ liệu trực quan và kỹ thuật lên tập tin để công cụ DLP tự động nhận diện",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Data Labeling / Tagging\" chính là: Gắn nhãn siêu dữ liệu trực quan và kỹ thuật lên tập tin để công cụ DLP tự động nhận diện."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Phân loại dữ liệu theo mức độ nhạy cảm\", thành phần hoặc khái niệm \"Data Handling Policy\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy định chi tiết cách lưu trữ, truyền tải, chia sẻ và hủy cho từng cấp độ dữ liệu",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Data Handling Policy\" mang ý nghĩa chuyên môn: Quy định chi tiết cách lưu trữ, truyền tải, chia sẻ và hủy cho từng cấp độ dữ liệu."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Sensitive Personal Data\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Dữ liệu cá nhân nhạy cảm gắn với quyền riêng tư mà khi bị lộ gây ảnh hưởng trực tiếp tới cá nhân"
            ],
            "ans": 3,
            "exp": "\"Sensitive Personal Data\" được hiểu chính xác là: Dữ liệu cá nhân nhạy cảm gắn với quyền riêng tư mà khi bị lộ gây ảnh hưởng trực tiếp tới cá nhân."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Phân loại dữ liệu theo mức độ nhạy cảm\"?",
            "opts": [
              "Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Phân loại dữ liệu theo mức độ nhạy cảm\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Không phân loại dữ liệu dẫn đến lưu trữ bảng điểm và số định danh cá nhân chung thư mục chia sẻ công khai với tài liệu thông báo chung.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Không phân loại dữ liệu dẫn đến lưu trữ bảng điểm và số định danh cá nhân chung thư mục chia sẻ công khai với tài liệu thông báo chung."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Phân loại dữ liệu theo mức độ nhạy cảm\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Khám phá Nguồn Dữ liệu → Phân loại 4 Cấp (Public→Restricted) → Gắn Nhãn Metadata → Thực thi Quy tắc Mã hóa/DLP",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Khám phá Nguồn Dữ liệu → Phân loại 4 Cấp (Public→Restricted) → Gắn Nhãn Metadata → Thực thi Quy tắc Mã hóa/DLP."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Phân loại dữ liệu theo mức độ nhạy cảm\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Phân loại dữ liệu (Data Classification) giúp tổ chức áp dụng nguồn lực bảo vệ tương xứng với mức độ rủi ro. Thang phân loại phổ biến gồm 4 cấp: Public (Công khai — thông báo tuyển sinh), Internal (Nội bộ — quy chế vận hành), Confidential (Mật — bảng điểm, hồ sơ học sinh/nhân sự) và Restricted/Secret (Tuyệt mật — khóa mật mã gốc, bí mật kinh doanh/quốc gia)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Phân loại dữ liệu (Data Classification) giúp tổ chức áp dụng nguồn lực bảo vệ tương xứng với mức độ rủi ro. Thang phân loại phổ biến gồm 4 cấp: Public (Công khai — thông báo tuyển sinh), Internal (Nội bộ — quy chế vận hành), Confidential (Mật — bảng điểm, hồ sơ học sinh/nhân sự) và Restricted/Secret (Tuyệt mật — khóa mật mã gốc, bí mật kinh doanh/quốc gia)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Phân loại dữ liệu theo mức độ nhạy cảm\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Phân loại dữ liệu theo mức độ nhạy cảm\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Phân loại dữ liệu theo mức độ nhạy cảm là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Data Classification, Data Labeling / Tagging), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "ISO/IEC 27002:2022 — Control 5.12 & 5.13 Classification and Labelling of Information",
          "NIST SP 800-60 Vol. 1 Rev. 1"
        ]
      },
      {
        "id": 42,
        "title": "Bài 42. Mã hóa dữ liệu khi lưu trữ và truyền tải",
        "simId": "iss-sim-17",
        "labModule": "file_sec",
        "domain": "data",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Mã hóa dữ liệu khi lưu trữ và truyền tải\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Mã hóa dữ liệu khi lưu trữ và truyền tải\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Dữ liệu tồn tại ở 3 trạng thái cần bảo vệ: Data at Rest (Khi lưu trữ trên ổ đĩa, CSDL, bản sao lưu — bảo vệ bằng AES-256-GCM / AES-XTS, TDE), Data in Transit (Khi truyền qua mạng — bảo vệ bằng TLS 1.3, HTTPS, IPsec/WireGuard) và Data in Use (Khi đang xử lý trong RAM — bảo vệ bằng cô lập bộ nhớ, Confidential Computing).",
          "Khi triển khai mã hóa ứng dụng, đối với các trường cực kỳ nhạy cảm (như mã định danh hoặc token tích hợp), cần áp dụng Mã hóa cấp trường/cột (Field-Level Encryption / Envelope Encryption) để ngay cả bản dump ổ đĩa vật lý cũng không lộ bản rõ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Mã hóa dữ liệu khi lưu trữ và truyền tải\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Data at Rest",
            "vi": "Dữ liệu đang nằm tĩnh trên ổ cứng, SSD, cơ sở dữ liệu, đám mây hoặc băng sao lưu"
          },
          {
            "en": "Data in Transit",
            "vi": "Dữ liệu đang di chuyển qua cáp mạng, Wi-Fi hoặc Internet giữa các hệ thống"
          },
          {
            "en": "Envelope Encryption",
            "vi": "Kỹ thuật mã hóa dữ liệu bằng Data Key (DEK), sau đó mã hóa DEK bằng Master Key (KEK) trong KMS"
          },
          {
            "en": "Transparent Data Encryption (TDE)",
            "vi": "Cơ chế hệ quản trị CSDL tự động mã hóa các tệp dữ liệu và nhật ký trên đĩa cứng"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Mã hóa dữ liệu khi lưu trữ và truyền tải",
          "nodes": [
            "Data at Rest (AES-256 / TDE)",
            "Data in Transit (TLS 1.3 / HSTS)",
            "Data in Use (Memory Isolation)",
            "Bảo vệ Trọn Vòng đời"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Mã hóa dữ liệu khi lưu trữ và truyền tải",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Mã hóa dữ liệu khi lưu trữ và truyền tải: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Data at Rest (AES-256 / TDE)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Data in Transit (TLS 1.3 / HSTS) • Data in Use (Memory Isolation)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Bảo vệ Trọn Vòng đời"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Mã hóa dữ liệu khi lưu trữ và truyền tải\": Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Bật mã hóa ổ đĩa máy chủ nhưng lại truyền dữ liệu đăng nhập và hồ sơ qua giao thức HTTP không mã hóa trên mạng nội bộ. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Mã hóa dữ liệu khi lưu trữ và truyền tải\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Mã hóa dữ liệu khi lưu trữ và truyền tải\", đối chiếu 4 thuật ngữ cốt lõi (Data at Rest, Data in Transit, Envelope Encryption, Transparent Data Encryption (TDE)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Mã hóa dữ liệu khi lưu trữ và truyền tải\": giả lập tình huống cấu hình lệch chuẩn (Bật mã hóa ổ đĩa máy chủ nhưng lại truyền dữ liệu đăng nhập và hồ sơ qua giao thức HTTP không m...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Mã hóa dữ liệu khi lưu trữ và truyền tải\" (Bật mã hóa ổ đĩa máy chủ nhưng lại truyền dữ liệu đăng nhập và hồ sơ qua giao thức HTTP không mã hóa trên mạng nội bộ.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Mã hóa dữ liệu khi lưu trữ và truyền tải.",
          "Đã áp dụng cấu hình chuẩn: Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Mã hóa dữ liệu khi lưu trữ và truyền tải\", thuật ngữ chuyên ngành \"Data at Rest\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Dữ liệu đang nằm tĩnh trên ổ cứng, SSD, cơ sở dữ liệu, đám mây hoặc băng sao lưu",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Data at Rest\" được định nghĩa là: Dữ liệu đang nằm tĩnh trên ổ cứng, SSD, cơ sở dữ liệu, đám mây hoặc băng sao lưu. Đây là khái niệm nền tảng cần nắm vững trong Mã hóa dữ liệu khi lưu trữ và truyền tải."
          },
          {
            "q": "Khái niệm \"Data in Transit\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Dữ liệu đang di chuyển qua cáp mạng, Wi-Fi hoặc Internet giữa các hệ thống",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Data in Transit\" chính là: Dữ liệu đang di chuyển qua cáp mạng, Wi-Fi hoặc Internet giữa các hệ thống."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Mã hóa dữ liệu khi lưu trữ và truyền tải\", thành phần hoặc khái niệm \"Envelope Encryption\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Kỹ thuật mã hóa dữ liệu bằng Data Key (DEK), sau đó mã hóa DEK bằng Master Key (KEK) trong KMS",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Envelope Encryption\" mang ý nghĩa chuyên môn: Kỹ thuật mã hóa dữ liệu bằng Data Key (DEK), sau đó mã hóa DEK bằng Master Key (KEK) trong KMS."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Transparent Data Encryption (TDE)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cơ chế hệ quản trị CSDL tự động mã hóa các tệp dữ liệu và nhật ký trên đĩa cứng"
            ],
            "ans": 3,
            "exp": "\"Transparent Data Encryption (TDE)\" được hiểu chính xác là: Cơ chế hệ quản trị CSDL tự động mã hóa các tệp dữ liệu và nhật ký trên đĩa cứng."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Mã hóa dữ liệu khi lưu trữ và truyền tải\"?",
            "opts": [
              "Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Mã hóa dữ liệu khi lưu trữ và truyền tải\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Bật mã hóa ổ đĩa máy chủ nhưng lại truyền dữ liệu đăng nhập và hồ sơ qua giao thức HTTP không mã hóa trên mạng nội bộ.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Bật mã hóa ổ đĩa máy chủ nhưng lại truyền dữ liệu đăng nhập và hồ sơ qua giao thức HTTP không mã hóa trên mạng nội bộ."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Mã hóa dữ liệu khi lưu trữ và truyền tải\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Data at Rest (AES-256 / TDE) → Data in Transit (TLS 1.3 / HSTS) → Data in Use (Memory Isolation) → Bảo vệ Trọn Vòng đời",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Data at Rest (AES-256 / TDE) → Data in Transit (TLS 1.3 / HSTS) → Data in Use (Memory Isolation) → Bảo vệ Trọn Vòng đời."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Mã hóa dữ liệu khi lưu trữ và truyền tải\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Dữ liệu tồn tại ở 3 trạng thái cần bảo vệ: Data at Rest (Khi lưu trữ trên ổ đĩa, CSDL, bản sao lưu — bảo vệ bằng AES-256-GCM / AES-XTS, TDE), Data in Transit (Khi truyền qua mạng — bảo vệ bằng TLS 1.3, HTTPS, IPsec/WireGuard) và Data in Use (Khi đang xử lý trong RAM — bảo vệ bằng cô lập bộ nhớ, Confidential Computing)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Dữ liệu tồn tại ở 3 trạng thái cần bảo vệ: Data at Rest (Khi lưu trữ trên ổ đĩa, CSDL, bản sao lưu — bảo vệ bằng AES-256-GCM / AES-XTS, TDE), Data in Transit (Khi truyền qua mạng — bảo vệ bằng TLS 1.3, HTTPS, IPsec/WireGuard) và Data in Use (Khi đang xử lý trong RAM — bảo vệ bằng cô lập bộ nhớ, Confidential Computing)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Mã hóa dữ liệu khi lưu trữ và truyền tải\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Mã hóa dữ liệu khi lưu trữ và truyền tải\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Mã hóa dữ liệu khi lưu trữ và truyền tải là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Data at Rest, Data in Transit), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-111 — Guide to Storage Encryption Technologies",
          "NIST SP 800-52 Rev. 2 — TLS Guidelines"
        ]
      },
      {
        "id": 43,
        "title": "Bài 43. Data Loss Prevention – DLP",
        "simId": "iss-sim-28",
        "labModule": "file_sec",
        "domain": "data",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Data Loss Prevention – DLP\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Data Loss Prevention – DLP\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Data Loss Prevention (DLP) là hệ thống kỹ thuật và chính sách nhằm phát hiện, cảnh báo và ngăn chặn hành vi rò rỉ dữ liệu nhạy cảm ra khỏi phạm vi được phép (qua Email đính kèm, tải lên đám mây cá nhân, sao chép USB hoặc xuất hàng loạt từ CSDL).",
          "DLP nhận diện dữ liệu nhạy cảm dựa trên 3 cơ chế: Đối sánh mẫu biểu thức chính quy/từ khóa (Pattern Matching cho CCCD, thẻ ngân hàng, chuỗi khóa bí mật), Đối sánh dấu vân tay tài liệu (Exact Data Matching / Fingerprinting) và Kiểm tra nhãn phân loại (Classification Labels).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Data Loss Prevention – DLP\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Data Loss Prevention (DLP)",
            "vi": "Giải pháp giám sát và ngăn chặn truyền tải, sao chép trái phép dữ liệu nhạy cảm"
          },
          {
            "en": "Endpoint DLP / Network DLP",
            "vi": "Các tác nhân DLP đặt tại máy trạm (kiểm soát USB/Clipboard) và tại cổng mạng/Email/Cloud"
          },
          {
            "en": "Exact Data Matching (EDM)",
            "vi": "Kỹ thuật băm đối chiếu chính xác dữ liệu trong bảng CSDL để phát hiện rò rỉ chính xác cao"
          },
          {
            "en": "Data Exfiltration",
            "vi": "Hành vi trích xuất, tuồn trái phép dữ liệu từ bên trong hệ thống ra máy chủ bên ngoài"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Data Loss Prevention – DLP",
          "nodes": [
            "Quét Nội dung & Nhãn Tệp",
            "Khớp Chính sách DLP (CCCD/Khóa/Mật)",
            "Cảnh báo & Ghi Nhật ký Kiểm toán",
            "Chặn / Mã hóa / Yêu cầu Duyệt"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Data Loss Prevention – DLP",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Data Loss Prevention – DLP: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Quét Nội dung & Nhãn Tệp"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Khớp Chính sách DLP (CCCD/Khóa/Mật) • Cảnh báo & Ghi Nhật ký Kiểm toán"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Chặn / Mã hóa / Yêu cầu Duyệt"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Data Loss Prevention – DLP\": Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cho phép tải xuất không giới hạn toàn bộ danh sách 5.000 hồ sơ cá nhân thành tệp Excel gửi qua email cá nhân bên ngoài mà không có cảnh báo DLP. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Data Loss Prevention – DLP\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Data Loss Prevention – DLP\", đối chiếu 4 thuật ngữ cốt lõi (Data Loss Prevention (DLP), Endpoint DLP / Network DLP, Exact Data Matching (EDM), Data Exfiltration) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Data Loss Prevention – DLP\": giả lập tình huống cấu hình lệch chuẩn (Cho phép tải xuất không giới hạn toàn bộ danh sách 5.000 hồ sơ cá nhân thành tệp Excel gửi qua ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Data Loss Prevention – DLP\" (Cho phép tải xuất không giới hạn toàn bộ danh sách 5.000 hồ sơ cá nhân thành tệp Excel gửi qua email cá nhân bên ngoài mà không có cảnh báo DLP.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Data Loss Prevention – DLP.",
          "Đã áp dụng cấu hình chuẩn: Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Data Loss Prevention – DLP\", thuật ngữ chuyên ngành \"Data Loss Prevention (DLP)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Giải pháp giám sát và ngăn chặn truyền tải, sao chép trái phép dữ liệu nhạy cảm",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Data Loss Prevention (DLP)\" được định nghĩa là: Giải pháp giám sát và ngăn chặn truyền tải, sao chép trái phép dữ liệu nhạy cảm. Đây là khái niệm nền tảng cần nắm vững trong Data Loss Prevention – DLP."
          },
          {
            "q": "Khái niệm \"Endpoint DLP / Network DLP\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Các tác nhân DLP đặt tại máy trạm (kiểm soát USB/Clipboard) và tại cổng mạng/Email/Cloud",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Endpoint DLP / Network DLP\" chính là: Các tác nhân DLP đặt tại máy trạm (kiểm soát USB/Clipboard) và tại cổng mạng/Email/Cloud."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Data Loss Prevention – DLP\", thành phần hoặc khái niệm \"Exact Data Matching (EDM)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Kỹ thuật băm đối chiếu chính xác dữ liệu trong bảng CSDL để phát hiện rò rỉ chính xác cao",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Exact Data Matching (EDM)\" mang ý nghĩa chuyên môn: Kỹ thuật băm đối chiếu chính xác dữ liệu trong bảng CSDL để phát hiện rò rỉ chính xác cao."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Data Exfiltration\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Hành vi trích xuất, tuồn trái phép dữ liệu từ bên trong hệ thống ra máy chủ bên ngoài"
            ],
            "ans": 3,
            "exp": "\"Data Exfiltration\" được hiểu chính xác là: Hành vi trích xuất, tuồn trái phép dữ liệu từ bên trong hệ thống ra máy chủ bên ngoài."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Data Loss Prevention – DLP\"?",
            "opts": [
              "Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Data Loss Prevention – DLP\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cho phép tải xuất không giới hạn toàn bộ danh sách 5.000 hồ sơ cá nhân thành tệp Excel gửi qua email cá nhân bên ngoài mà không có cảnh báo DLP.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cho phép tải xuất không giới hạn toàn bộ danh sách 5.000 hồ sơ cá nhân thành tệp Excel gửi qua email cá nhân bên ngoài mà không có cảnh báo DLP."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Data Loss Prevention – DLP\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Quét Nội dung & Nhãn Tệp → Khớp Chính sách DLP (CCCD/Khóa/Mật) → Cảnh báo & Ghi Nhật ký Kiểm toán → Chặn / Mã hóa / Yêu cầu Duyệt",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Quét Nội dung & Nhãn Tệp → Khớp Chính sách DLP (CCCD/Khóa/Mật) → Cảnh báo & Ghi Nhật ký Kiểm toán → Chặn / Mã hóa / Yêu cầu Duyệt."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Data Loss Prevention – DLP\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Data Loss Prevention (DLP) là hệ thống kỹ thuật và chính sách nhằm phát hiện, cảnh báo và ngăn chặn hành vi rò rỉ dữ liệu nhạy cảm ra khỏi phạm vi được phép (qua Email đính kèm, tải lên đám mây cá nhân, sao chép USB hoặc xuất hàng loạt từ CSDL)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Data Loss Prevention (DLP) là hệ thống kỹ thuật và chính sách nhằm phát hiện, cảnh báo và ngăn chặn hành vi rò rỉ dữ liệu nhạy cảm ra khỏi phạm vi được phép (qua Email đính kèm, tải lên đám mây cá nhân, sao chép USB hoặc xuất hàng loạt từ CSDL)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Data Loss Prevention – DLP\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Data Loss Prevention – DLP\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Data Loss Prevention – DLP là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Data Loss Prevention (DLP), Endpoint DLP / Network DLP), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-53 Rev. 5 — SC-7(10) Prevent Exfiltration",
          "ISO/IEC 27002:2022 — Control 8.12 Data Leakage Prevention"
        ]
      },
      {
        "id": 44,
        "title": "Bài 44. Quản lý vòng đời và tiêu hủy dữ liệu an toàn",
        "simId": "iss-sim-28",
        "labModule": "file_sec",
        "domain": "data",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Vòng đời dữ liệu (Data Lifecycle) đi qua 6 bước: Tạo lập/Thu thập (chỉ thu thập tối thiểu cần thiết — Data Minimization) → Lưu trữ → Sử dụng → Chia sẻ có kiểm soát → Lưu trữ dài hạn (Archiving) → Tiêu hủy an toàn (Secure Disposal) khi hết thời hạn lưu giữ hợp pháp.",
          "Lệnh xóa tập tin thông thường (`Delete` hoặc `Format` nhanh) chỉ xóa con trỏ mục lục tập tin, dữ liệu gốc vẫn nằm trên các khối vật lý và dễ dàng khôi phục lại. Theo chuẩn NIST SP 800-88 Rev. 1, cần áp dụng Clear/Purge (ghi đè an toàn hoặc Cryptographic Erase — hủy khóa mã hóa AES của ổ SSD/SED) hoặc Destroy vật lý trước khi thanh lý thiết bị.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Data Minimization",
            "vi": "Nguyên tắc tối thiểu hóa dữ liệu — chỉ thu thập và giữ lại đúng trường thông tin thực sự cần thiết"
          },
          {
            "en": "Data Retention Policy",
            "vi": "Chính sách quy định thời hạn tối thiểu và tối đa được phép lưu giữ từng loại dữ liệu"
          },
          {
            "en": "Media Sanitization (NIST 800-88)",
            "vi": "Quy trình làm sạch triệt để phương tiện lưu trữ (Clear, Purge, Destroy) không thể khôi phục"
          },
          {
            "en": "Cryptographic Erase (Crypto-Shredding)",
            "vi": "Tiêu hủy tức thì và vĩnh viễn khóa giải mã của ổ đĩa đã mã hóa toàn phần"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý vòng đời và tiêu hủy dữ liệu an toàn",
          "nodes": [
            "Thu thập Tối thiểu",
            "Sử dụng & Lưu trữ Có Thời hạn",
            "Hết Hạn Retention",
            "Sanitization (Purge / Crypto-Erase)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý vòng đời và tiêu hủy dữ liệu an toàn",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý vòng đời và tiêu hủy dữ liệu an toàn: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Thu thập Tối thiểu"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Sử dụng & Lưu trữ Có Thời hạn • Hết Hạn Retention"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Sanitization (Purge / Crypto-Erase)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\": Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Thanh lý máy chủ và ổ cứng cũ của phòng hành chính ra bên ngoài mà chỉ xóa thư mục vào thùng rác hoặc format nhanh. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\", đối chiếu 4 thuật ngữ cốt lõi (Data Minimization, Data Retention Policy, Media Sanitization (NIST 800-88), Cryptographic Erase (Crypto-Shredding)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\": giả lập tình huống cấu hình lệch chuẩn (Thanh lý máy chủ và ổ cứng cũ của phòng hành chính ra bên ngoài mà chỉ xóa thư mục vào thùng rá...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\" (Thanh lý máy chủ và ổ cứng cũ của phòng hành chính ra bên ngoài mà chỉ xóa thư mục vào thùng rác hoặc format nhanh.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý vòng đời và tiêu hủy dữ liệu an toàn.",
          "Đã áp dụng cấu hình chuẩn: Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\", thuật ngữ chuyên ngành \"Data Minimization\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Nguyên tắc tối thiểu hóa dữ liệu — chỉ thu thập và giữ lại đúng trường thông tin thực sự cần thiết",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Data Minimization\" được định nghĩa là: Nguyên tắc tối thiểu hóa dữ liệu — chỉ thu thập và giữ lại đúng trường thông tin thực sự cần thiết. Đây là khái niệm nền tảng cần nắm vững trong Quản lý vòng đời và tiêu hủy dữ liệu an toàn."
          },
          {
            "q": "Khái niệm \"Data Retention Policy\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chính sách quy định thời hạn tối thiểu và tối đa được phép lưu giữ từng loại dữ liệu",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Data Retention Policy\" chính là: Chính sách quy định thời hạn tối thiểu và tối đa được phép lưu giữ từng loại dữ liệu."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\", thành phần hoặc khái niệm \"Media Sanitization (NIST 800-88)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy trình làm sạch triệt để phương tiện lưu trữ (Clear, Purge, Destroy) không thể khôi phục",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Media Sanitization (NIST 800-88)\" mang ý nghĩa chuyên môn: Quy trình làm sạch triệt để phương tiện lưu trữ (Clear, Purge, Destroy) không thể khôi phục."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Cryptographic Erase (Crypto-Shredding)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tiêu hủy tức thì và vĩnh viễn khóa giải mã của ổ đĩa đã mã hóa toàn phần"
            ],
            "ans": 3,
            "exp": "\"Cryptographic Erase (Crypto-Shredding)\" được hiểu chính xác là: Tiêu hủy tức thì và vĩnh viễn khóa giải mã của ổ đĩa đã mã hóa toàn phần."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\"?",
            "opts": [
              "Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Thanh lý máy chủ và ổ cứng cũ của phòng hành chính ra bên ngoài mà chỉ xóa thư mục vào thùng rác hoặc format nhanh.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Thanh lý máy chủ và ổ cứng cũ của phòng hành chính ra bên ngoài mà chỉ xóa thư mục vào thùng rác hoặc format nhanh."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Thu thập Tối thiểu → Sử dụng & Lưu trữ Có Thời hạn → Hết Hạn Retention → Sanitization (Purge / Crypto-Erase)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Thu thập Tối thiểu → Sử dụng & Lưu trữ Có Thời hạn → Hết Hạn Retention → Sanitization (Purge / Crypto-Erase)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Vòng đời dữ liệu (Data Lifecycle) đi qua 6 bước: Tạo lập/Thu thập (chỉ thu thập tối thiểu cần thiết — Data Minimization) → Lưu trữ → Sử dụng → Chia sẻ có kiểm soát → Lưu trữ dài hạn (Archiving) → Tiêu hủy an toàn (Secure Disposal) khi hết thời hạn lưu giữ hợp pháp."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Vòng đời dữ liệu (Data Lifecycle) đi qua 6 bước: Tạo lập/Thu thập (chỉ thu thập tối thiểu cần thiết — Data Minimization) → Lưu trữ → Sử dụng → Chia sẻ có kiểm soát → Lưu trữ dài hạn (Archiving) → Tiêu hủy an toàn (Secure Disposal) khi hết thời hạn lưu giữ hợp pháp."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Quản lý vòng đời và tiêu hủy dữ liệu an toàn là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Data Minimization, Data Retention Policy), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-88 Rev. 1 — Guidelines for Media Sanitization",
          "Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 11. BẢO MẬT DỮ LIỆU",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 11] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Phân loại dữ liệu theo mức độ nhạy cảm\"?",
          "opts": [
            "Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 41. Phân loại dữ liệu theo mức độ nhạy cảm: Bước 2 (Thực thi Hardening): Ban hành quy chế phân loại dữ liệu 4 cấp và gắn nhãn phân loại cho toàn bộ kho tài liệu, bảng cơ sở dữ liệu và bucket lưu trữ."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 11] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Mã hóa dữ liệu khi lưu trữ và truyền tải\"?",
          "opts": [
            "Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 42. Mã hóa dữ liệu khi lưu trữ và truyền tải: Bước 2 (Thực thi Hardening): Bật mã hóa ổ đĩa/CSDL ở trạng thái lưu trữ (AES-256), bắt buộc TLS 1.2/1.3 + HSTS trên mọi kết nối truyền tải và áp dụng Envelope Encryption cho trường nhạy cảm."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 11] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Data Loss Prevention – DLP\"?",
          "opts": [
            "Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 43. Data Loss Prevention – DLP: Bước 2 (Thực thi Hardening): Triển khai chính sách DLP ở chế độ Giám sát trước để tinh chỉnh tránh chặn nhầm, sau đó bật Chặn tự động đối với tệp nhãn Restricted/Confidential gửi ra ngoài."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 11] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý vòng đời và tiêu hủy dữ liệu an toàn\"?",
          "opts": [
            "Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 44. Quản lý vòng đời và tiêu hủy dữ liệu an toàn: Bước 2 (Thực thi Hardening): Xây dựng lịch lưu giữ dữ liệu (Data Retention Schedule) và bắt buộc thực hiện Cryptographic Erase / NIST SP 800-88 Purge có biên bản xác nhận khi thanh lý ổ đĩa."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 11] Khi kết hợp \"Data Classification\" và \"Data Minimization\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (quá trình sắp xếp dữ liệu vào các cấp độ nhạy cảm để áp dụng biện pháp bảo vệ tương ứng) vừa kiểm soát chặt (nguyên tắc tối thiểu hóa dữ liệu — chỉ thu thập và giữ lại đúng trường thông tin thực sự cần thiết)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 11. BẢO MẬT DỮ LIỆU giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 12,
    "title": "CHƯƠNG 12. MẬT MÃ VÀ QUẢN LÝ KHÓA",
    "desc": "Mã hóa đối xứng/bất đối xứng, hàm băm/chữ ký số, hạ tầng khóa công khai PKI và quản lý vòng đời khóa & chứng chỉ số.",
    "lessons": [
      {
        "id": 45,
        "title": "Bài 45. Mã hóa đối xứng và bất đối xứng",
        "simId": "iss-sim-17",
        "labModule": "file_sec",
        "domain": "crypto",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Mã hóa đối xứng và bất đối xứng\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Mã hóa đối xứng và bất đối xứng\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Mã hóa đối xứng (Symmetric Encryption — tiêu biểu là AES-256-GCM và ChaCha20-Poly1305) dùng cùng một khóa bí mật cho cả mã hóa và giải mã, tốc độ cực nhanh và chế độ AEAD (như GCM) bảo đảm đồng thời cả Tính bí mật lẫn Tính toàn vẹn xác thực.",
          "Mã hóa bất đối xứng (Asymmetric Encryption — RSA ≥ 2048/3072-bit, ECC/ECDH P-256, Ed25519) dùng cặp Khóa công khai và Khóa riêng tư toán học, giải quyết bài toán trao đổi khóa trên kênh không an toàn. Trong thực tế (như TLS 1.3), hệ thống luôn dùng Mô hình lai (Hybrid Cryptography): dùng ECDHE trao đổi khóa phiên, rồi dùng AES-256-GCM mã hóa luồng dữ liệu lớn.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Mã hóa đối xứng và bất đối xứng\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "AEAD (AES-256-GCM)",
            "vi": "Mã hóa xác thực kèm dữ liệu liên kết — vừa mã hóa bảo mật vừa gắn thẻ kiểm tra toàn vẹn"
          },
          {
            "en": "Hybrid Cryptography",
            "vi": "Kết hợp mật mã bất đối xứng để thiết lập khóa phiên và mật mã đối xứng để mã hóa dữ liệu nhanh"
          },
          {
            "en": "Forward Secrecy (ECDHE)",
            "vi": "Tính bí mật chuyển tiếp — lộ khóa dài hạn trong tương lai cũng không giải mã được các phiên cũ"
          },
          {
            "en": "Initialization Vector (IV / Nonce)",
            "vi": "Giá trị ngẫu nhiên/duy nhất dùng một lần cho mỗi thao tác mã hóa dưới cùng một khóa"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Mã hóa đối xứng và bất đối xứng",
          "nodes": [
            "ECDHE Thiết lập Khóa Phiên",
            "Sinh Nonce 96-bit Duy nhất",
            "Mã hóa AES-256-GCM",
            "Bản mã + Auth Tag Toàn vẹn"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Mã hóa đối xứng và bất đối xứng",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Mã hóa đối xứng và bất đối xứng: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "ECDHE Thiết lập Khóa Phiên"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Sinh Nonce 96-bit Duy nhất • Mã hóa AES-256-GCM"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Bản mã + Auth Tag Toàn vẹn"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Mã hóa đối xứng và bất đối xứng\": Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tự sáng tác thuật toán mã hóa riêng, dùng chế độ AES-ECB làm lộ mẫu dữ liệu hoặc tái sử dụng Nonce trong AES-GCM. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Mã hóa đối xứng và bất đối xứng\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Mã hóa đối xứng và bất đối xứng\", đối chiếu 4 thuật ngữ cốt lõi (AEAD (AES-256-GCM), Hybrid Cryptography, Forward Secrecy (ECDHE), Initialization Vector (IV / Nonce)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Mã hóa đối xứng và bất đối xứng\": giả lập tình huống cấu hình lệch chuẩn (Tự sáng tác thuật toán mã hóa riêng, dùng chế độ AES-ECB làm lộ mẫu dữ liệu hoặc tái sử dụng No...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Mã hóa đối xứng và bất đối xứng\" (Tự sáng tác thuật toán mã hóa riêng, dùng chế độ AES-ECB làm lộ mẫu dữ liệu hoặc tái sử dụng Nonce trong AES-GCM.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Mã hóa đối xứng và bất đối xứng.",
          "Đã áp dụng cấu hình chuẩn: Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Mã hóa đối xứng và bất đối xứng\", thuật ngữ chuyên ngành \"AEAD (AES-256-GCM)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mã hóa xác thực kèm dữ liệu liên kết — vừa mã hóa bảo mật vừa gắn thẻ kiểm tra toàn vẹn",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"AEAD (AES-256-GCM)\" được định nghĩa là: Mã hóa xác thực kèm dữ liệu liên kết — vừa mã hóa bảo mật vừa gắn thẻ kiểm tra toàn vẹn. Đây là khái niệm nền tảng cần nắm vững trong Mã hóa đối xứng và bất đối xứng."
          },
          {
            "q": "Khái niệm \"Hybrid Cryptography\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Kết hợp mật mã bất đối xứng để thiết lập khóa phiên và mật mã đối xứng để mã hóa dữ liệu nhanh",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Hybrid Cryptography\" chính là: Kết hợp mật mã bất đối xứng để thiết lập khóa phiên và mật mã đối xứng để mã hóa dữ liệu nhanh."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Mã hóa đối xứng và bất đối xứng\", thành phần hoặc khái niệm \"Forward Secrecy (ECDHE)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tính bí mật chuyển tiếp — lộ khóa dài hạn trong tương lai cũng không giải mã được các phiên cũ",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Forward Secrecy (ECDHE)\" mang ý nghĩa chuyên môn: Tính bí mật chuyển tiếp — lộ khóa dài hạn trong tương lai cũng không giải mã được các phiên cũ."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Initialization Vector (IV / Nonce)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Giá trị ngẫu nhiên/duy nhất dùng một lần cho mỗi thao tác mã hóa dưới cùng một khóa"
            ],
            "ans": 3,
            "exp": "\"Initialization Vector (IV / Nonce)\" được hiểu chính xác là: Giá trị ngẫu nhiên/duy nhất dùng một lần cho mỗi thao tác mã hóa dưới cùng một khóa."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Mã hóa đối xứng và bất đối xứng\"?",
            "opts": [
              "Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Mã hóa đối xứng và bất đối xứng\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tự sáng tác thuật toán mã hóa riêng, dùng chế độ AES-ECB làm lộ mẫu dữ liệu hoặc tái sử dụng Nonce trong AES-GCM.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tự sáng tác thuật toán mã hóa riêng, dùng chế độ AES-ECB làm lộ mẫu dữ liệu hoặc tái sử dụng Nonce trong AES-GCM."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Mã hóa đối xứng và bất đối xứng\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "ECDHE Thiết lập Khóa Phiên → Sinh Nonce 96-bit Duy nhất → Mã hóa AES-256-GCM → Bản mã + Auth Tag Toàn vẹn",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: ECDHE Thiết lập Khóa Phiên → Sinh Nonce 96-bit Duy nhất → Mã hóa AES-256-GCM → Bản mã + Auth Tag Toàn vẹn."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Mã hóa đối xứng và bất đối xứng\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Mã hóa đối xứng (Symmetric Encryption — tiêu biểu là AES-256-GCM và ChaCha20-Poly1305) dùng cùng một khóa bí mật cho cả mã hóa và giải mã, tốc độ cực nhanh và chế độ AEAD (như GCM) bảo đảm đồng thời cả Tính bí mật lẫn Tính toàn vẹn xác thực."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Mã hóa đối xứng (Symmetric Encryption — tiêu biểu là AES-256-GCM và ChaCha20-Poly1305) dùng cùng một khóa bí mật cho cả mã hóa và giải mã, tốc độ cực nhanh và chế độ AEAD (như GCM) bảo đảm đồng thời cả Tính bí mật lẫn Tính toàn vẹn xác thực."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Mã hóa đối xứng và bất đối xứng\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Mã hóa đối xứng và bất đối xứng\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Mã hóa đối xứng và bất đối xứng là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (AEAD (AES-256-GCM), Hybrid Cryptography), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST FIPS 197 — Advanced Encryption Standard (AES)",
          "NIST SP 800-38D — Recommendation for GCM Mode"
        ]
      },
      {
        "id": 46,
        "title": "Bài 46. Hàm băm và chữ ký số",
        "simId": "iss-sim-17",
        "labModule": "file_sec",
        "domain": "crypto",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Hàm băm và chữ ký số\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Hàm băm và chữ ký số\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hàm băm mật mã (Cryptographic Hash Function — SHA-256, SHA-384, SHA-3) ánh xạ dữ liệu độ dài bất kỳ thành chuỗi tóm tắt cố định một chiều với Hiệu ứng thác đổ (sửa 1 bit làm thay đổi ~50% đầu ra) và khả năng chống va chạm mạnh. Khi kết hợp với khóa bí mật tạo thành HMAC-SHA256 dùng để xác thực thông điệp API/Webhook.",
          "Chữ ký số (Digital Signature — ECDSA, Ed25519, RSA-PSS) hoạt động bằng cách người gửi dùng Khóa riêng ký lên giá trị băm của tài liệu/gói phần mềm; bất kỳ người nhận nào cũng dùng Khóa công khai của người gửi để kiểm chứng cả Nguồn gốc xác thực (Authenticity), Tính toàn vẹn (Integrity) và Chống chối bỏ (Non-repudiation).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Hàm băm và chữ ký số\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "SHA-256 / SHA-3",
            "vi": "Các họ hàm băm mật mã một chiều chuẩn hiện đại đảm bảo tính toàn vẹn dữ liệu"
          },
          {
            "en": "HMAC (Hash-based Message Authentication Code)",
            "vi": "Mã xác thực thông điệp kết hợp hàm băm mật mã với một khóa bí mật chia sẻ"
          },
          {
            "en": "Digital Signature (Ed25519/ECDSA)",
            "vi": "Chữ ký số mật mã chứng minh danh tính người ký và phát hiện mọi sửa đổi sau khi ký"
          },
          {
            "en": "Code Signing",
            "vi": "Ký số lên tệp thực thi/script giúp hệ điều hành xác minh nguồn phát hành tin cậy"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Hàm băm và chữ ký số",
          "nodes": [
            "Tài liệu / Gói Phần mềm",
            "Băm SHA-256",
            "Ký bằng Private Key (Người gửi)",
            "Kiểm chứng bằng Public Key"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Hàm băm và chữ ký số",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Hàm băm và chữ ký số: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Tài liệu / Gói Phần mềm"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Băm SHA-256 • Ký bằng Private Key (Người gửi)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Kiểm chứng bằng Public Key"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Hàm băm và chữ ký số\": Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Vẫn sử dụng hàm băm cũ MD5 hoặc SHA-1 vốn đã bị chứng minh va chạm thực tế cho chứng chỉ số hoặc kiểm chứng gói cài đặt. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Hàm băm và chữ ký số\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Hàm băm và chữ ký số\", đối chiếu 4 thuật ngữ cốt lõi (SHA-256 / SHA-3, HMAC (Hash-based Message Authentication Code), Digital Signature (Ed25519/ECDSA), Code Signing) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Hàm băm và chữ ký số\": giả lập tình huống cấu hình lệch chuẩn (Vẫn sử dụng hàm băm cũ MD5 hoặc SHA-1 vốn đã bị chứng minh va chạm thực tế cho chứng chỉ số hoặ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Hàm băm và chữ ký số\" (Vẫn sử dụng hàm băm cũ MD5 hoặc SHA-1 vốn đã bị chứng minh va chạm thực tế cho chứng chỉ số hoặc kiểm chứng gói cài đặt.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Hàm băm và chữ ký số.",
          "Đã áp dụng cấu hình chuẩn: Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Hàm băm và chữ ký số\", thuật ngữ chuyên ngành \"SHA-256 / SHA-3\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Các họ hàm băm mật mã một chiều chuẩn hiện đại đảm bảo tính toàn vẹn dữ liệu",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"SHA-256 / SHA-3\" được định nghĩa là: Các họ hàm băm mật mã một chiều chuẩn hiện đại đảm bảo tính toàn vẹn dữ liệu. Đây là khái niệm nền tảng cần nắm vững trong Hàm băm và chữ ký số."
          },
          {
            "q": "Khái niệm \"HMAC (Hash-based Message Authentication Code)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Mã xác thực thông điệp kết hợp hàm băm mật mã với một khóa bí mật chia sẻ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"HMAC (Hash-based Message Authentication Code)\" chính là: Mã xác thực thông điệp kết hợp hàm băm mật mã với một khóa bí mật chia sẻ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Hàm băm và chữ ký số\", thành phần hoặc khái niệm \"Digital Signature (Ed25519/ECDSA)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Chữ ký số mật mã chứng minh danh tính người ký và phát hiện mọi sửa đổi sau khi ký",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Digital Signature (Ed25519/ECDSA)\" mang ý nghĩa chuyên môn: Chữ ký số mật mã chứng minh danh tính người ký và phát hiện mọi sửa đổi sau khi ký."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Code Signing\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Ký số lên tệp thực thi/script giúp hệ điều hành xác minh nguồn phát hành tin cậy"
            ],
            "ans": 3,
            "exp": "\"Code Signing\" được hiểu chính xác là: Ký số lên tệp thực thi/script giúp hệ điều hành xác minh nguồn phát hành tin cậy."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Hàm băm và chữ ký số\"?",
            "opts": [
              "Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Hàm băm và chữ ký số\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Vẫn sử dụng hàm băm cũ MD5 hoặc SHA-1 vốn đã bị chứng minh va chạm thực tế cho chứng chỉ số hoặc kiểm chứng gói cài đặt.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Vẫn sử dụng hàm băm cũ MD5 hoặc SHA-1 vốn đã bị chứng minh va chạm thực tế cho chứng chỉ số hoặc kiểm chứng gói cài đặt."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Hàm băm và chữ ký số\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Tài liệu / Gói Phần mềm → Băm SHA-256 → Ký bằng Private Key (Người gửi) → Kiểm chứng bằng Public Key",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Tài liệu / Gói Phần mềm → Băm SHA-256 → Ký bằng Private Key (Người gửi) → Kiểm chứng bằng Public Key."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Hàm băm và chữ ký số\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hàm băm mật mã (Cryptographic Hash Function — SHA-256, SHA-384, SHA-3) ánh xạ dữ liệu độ dài bất kỳ thành chuỗi tóm tắt cố định một chiều với Hiệu ứng thác đổ (sửa 1 bit làm thay đổi ~50% đầu ra) và khả năng chống va chạm mạnh. Khi kết hợp với khóa bí mật tạo thành HMAC-SHA256 dùng để xác thực thông điệp API/Webhook."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hàm băm mật mã (Cryptographic Hash Function — SHA-256, SHA-384, SHA-3) ánh xạ dữ liệu độ dài bất kỳ thành chuỗi tóm tắt cố định một chiều với Hiệu ứng thác đổ (sửa 1 bit làm thay đổi ~50% đầu ra) và khả năng chống va chạm mạnh. Khi kết hợp với khóa bí mật tạo thành HMAC-SHA256 dùng để xác thực thông điệp API/Webhook."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Hàm băm và chữ ký số\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Hàm băm và chữ ký số\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Hàm băm và chữ ký số là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (SHA-256 / SHA-3, HMAC (Hash-based Message Authentication Code)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST FIPS 180-4 (Secure Hash Standard) & FIPS 186-5 (Digital Signature Standard)",
          "RFC 2104 — HMAC"
        ]
      },
      {
        "id": 47,
        "title": "Bài 47. Public Key Infrastructure – PKI",
        "simId": "iss-sim-18",
        "labModule": "secret_mgmt",
        "domain": "crypto",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Public Key Infrastructure – PKI\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Public Key Infrastructure – PKI\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Public Key Infrastructure (PKI) giải quyết câu hỏi cốt lõi: \"Làm sao biết một Khóa công khai thực sự thuộc về đúng máy chủ `codehub.example` chứ không phải kẻ mạo danh ở giữa?\". PKI xây dựng chuỗi tin cậy phân cấp gồm Root CA (cất giữ ngoại tuyến cực kỳ an toàn) → Intermediate CA (trực tiếp ký cấp chứng chỉ) → End-Entity Certificate (chứng chỉ X.509 của máy chủ/người dùng).",
          "Trình duyệt và hệ điều hành kiểm tra toàn bộ chuỗi chữ ký số lên tới Root CA tin cậy, khớp tên miền trong trường SAN (Subject Alternative Name), kiểm tra hạn hiệu lực và kiểm tra trạng thái thu hồi qua CRL hoặc OCSP Stapling.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Public Key Infrastructure – PKI\" được liên kết trực tiếp với phân hệ \"secret_mgmt\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Public Key Infrastructure (PKI)",
            "vi": "Hệ thống phần cứng, phần mềm, chính sách và CA quản lý chứng chỉ số khóa công khai"
          },
          {
            "en": "Certificate Authority (Root / Intermediate CA)",
            "vi": "Tổ chức chứng thực gốc và trung gian ký xác nhận danh tính trên chứng chỉ X.509"
          },
          {
            "en": "X.509 Certificate & SAN",
            "vi": "Chuẩn định dạng chứng chỉ số gắn khóa công khai với danh sách tên miền hợp lệ (SAN)"
          },
          {
            "en": "OCSP Stapling / CRL",
            "vi": "Cơ chế kiểm tra xem một chứng chỉ số còn hạn đã bị thu hồi khẩn cấp hay chưa"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Public Key Infrastructure – PKI",
          "nodes": [
            "Offline Root CA (Tầng Gốc)",
            "Intermediate Issuing CA",
            "Chứng chỉ X.509 Máy chủ (SAN)",
            "Trình duyệt Xác minh Chuỗi & OCSP"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Public Key Infrastructure – PKI",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Public Key Infrastructure – PKI: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Offline Root CA (Tầng Gốc)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Intermediate Issuing CA • Chứng chỉ X.509 Máy chủ (SAN)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Trình duyệt Xác minh Chuỗi & OCSP"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Public Key Infrastructure – PKI\": Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Dùng trực tiếp Root CA trực tuyến để cấp chứng chỉ hàng ngày hoặc yêu cầu người dùng bấm \"Bỏ qua cảnh báo chứng chỉ tự ký\" (Self-Signed) trên môi trường thật. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Public Key Infrastructure – PKI\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"secret_mgmt\" trong System Security Lab, quan sát các tham số cấu hình của \"Public Key Infrastructure – PKI\", đối chiếu 4 thuật ngữ cốt lõi (Public Key Infrastructure (PKI), Certificate Authority (Root / Intermediate CA), X.509 Certificate & SAN, OCSP Stapling / CRL) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Public Key Infrastructure – PKI\": giả lập tình huống cấu hình lệch chuẩn (Dùng trực tiếp Root CA trực tuyến để cấp chứng chỉ hàng ngày hoặc yêu cầu người dùng bấm \"Bỏ qu...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Public Key Infrastructure – PKI\" (Dùng trực tiếp Root CA trực tuyến để cấp chứng chỉ hàng ngày hoặc yêu cầu người dùng bấm \"Bỏ qua cảnh báo chứng chỉ tự ký\" (Self-Signed) trên môi trường thật.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Public Key Infrastructure – PKI.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Public Key Infrastructure – PKI\", thuật ngữ chuyên ngành \"Public Key Infrastructure (PKI)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hệ thống phần cứng, phần mềm, chính sách và CA quản lý chứng chỉ số khóa công khai",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Public Key Infrastructure (PKI)\" được định nghĩa là: Hệ thống phần cứng, phần mềm, chính sách và CA quản lý chứng chỉ số khóa công khai. Đây là khái niệm nền tảng cần nắm vững trong Public Key Infrastructure – PKI."
          },
          {
            "q": "Khái niệm \"Certificate Authority (Root / Intermediate CA)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tổ chức chứng thực gốc và trung gian ký xác nhận danh tính trên chứng chỉ X.509",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Certificate Authority (Root / Intermediate CA)\" chính là: Tổ chức chứng thực gốc và trung gian ký xác nhận danh tính trên chứng chỉ X.509."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Public Key Infrastructure – PKI\", thành phần hoặc khái niệm \"X.509 Certificate & SAN\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Chuẩn định dạng chứng chỉ số gắn khóa công khai với danh sách tên miền hợp lệ (SAN)",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"X.509 Certificate & SAN\" mang ý nghĩa chuyên môn: Chuẩn định dạng chứng chỉ số gắn khóa công khai với danh sách tên miền hợp lệ (SAN)."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"OCSP Stapling / CRL\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cơ chế kiểm tra xem một chứng chỉ số còn hạn đã bị thu hồi khẩn cấp hay chưa"
            ],
            "ans": 3,
            "exp": "\"OCSP Stapling / CRL\" được hiểu chính xác là: Cơ chế kiểm tra xem một chứng chỉ số còn hạn đã bị thu hồi khẩn cấp hay chưa."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Public Key Infrastructure – PKI\"?",
            "opts": [
              "Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Public Key Infrastructure – PKI\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Dùng trực tiếp Root CA trực tuyến để cấp chứng chỉ hàng ngày hoặc yêu cầu người dùng bấm \"Bỏ qua cảnh báo chứng chỉ tự ký\" (Self-Signed) trên môi trường thật.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Dùng trực tiếp Root CA trực tuyến để cấp chứng chỉ hàng ngày hoặc yêu cầu người dùng bấm \"Bỏ qua cảnh báo chứng chỉ tự ký\" (Self-Signed) trên môi trường thật."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Public Key Infrastructure – PKI\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Offline Root CA (Tầng Gốc) → Intermediate Issuing CA → Chứng chỉ X.509 Máy chủ (SAN) → Trình duyệt Xác minh Chuỗi & OCSP",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Offline Root CA (Tầng Gốc) → Intermediate Issuing CA → Chứng chỉ X.509 Máy chủ (SAN) → Trình duyệt Xác minh Chuỗi & OCSP."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Public Key Infrastructure – PKI\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Public Key Infrastructure (PKI) giải quyết câu hỏi cốt lõi: \"Làm sao biết một Khóa công khai thực sự thuộc về đúng máy chủ `codehub.example` chứ không phải kẻ mạo danh ở giữa?\". PKI xây dựng chuỗi tin cậy phân cấp gồm Root CA (cất giữ ngoại tuyến cực kỳ an toàn) → Intermediate CA (trực tiếp ký cấp chứng chỉ) → End-Entity Certificate (chứng chỉ X.509 của máy chủ/người dùng)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Public Key Infrastructure (PKI) giải quyết câu hỏi cốt lõi: \"Làm sao biết một Khóa công khai thực sự thuộc về đúng máy chủ `codehub.example` chứ không phải kẻ mạo danh ở giữa?\". PKI xây dựng chuỗi tin cậy phân cấp gồm Root CA (cất giữ ngoại tuyến cực kỳ an toàn) → Intermediate CA (trực tiếp ký cấp chứng chỉ) → End-Entity Certificate (chứng chỉ X.509 của máy chủ/người dùng)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Public Key Infrastructure – PKI\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Public Key Infrastructure – PKI\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Public Key Infrastructure – PKI là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Public Key Infrastructure (PKI), Certificate Authority (Root / Intermediate CA)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-57 — Recommendation for Key Management",
          "RFC 5280 — Internet X.509 PKI Certificate and CRL Profile"
        ]
      },
      {
        "id": 48,
        "title": "Bài 48. Quản lý vòng đời khóa và chứng chỉ số",
        "simId": "iss-sim-18",
        "labModule": "secret_mgmt",
        "domain": "crypto",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý vòng đời khóa và chứng chỉ số\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý vòng đời khóa và chứng chỉ số\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Theo nguyên tắc Kerckhoffs, độ an toàn của hệ thống mật mã nằm hoàn toàn ở việc bảo vệ Khóa bí mật chứ không nằm ở việc giấu thuật toán. Vòng đời khóa (Key Lifecycle) gồm: Sinh khóa bằng bộ sinh số ngẫu nhiên mật mã (CSPRNG/HSM) → Lưu trữ an toàn trong KMS/HSM → Phân phối & Sử dụng → Xoay vòng khóa định kỳ (Key Rotation) → Thu hồi khẩn cấp khi nghi lộ → Lưu trữ giải mã lịch sử / Hủy khóa.",
          "Với chứng chỉ TLS công khai có thời hạn ngày càng ngắn (≤ 90 ngày, tiến tới 47 ngày), tổ chức cần tự động hóa gia hạn chứng chỉ qua giao thức ACME để tránh sự cố hết hạn chứng chỉ làm gián đoạn toàn bộ dịch vụ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý vòng đời khóa và chứng chỉ số\" được liên kết trực tiếp với phân hệ \"secret_mgmt\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Key Management Service (KMS) / HSM",
            "vi": "Dịch vụ hoặc thiết bị phần cứng chuyên dụng bảo vệ việc sinh, lưu trữ và sử dụng khóa mật mã"
          },
          {
            "en": "Key Rotation",
            "vi": "Quy trình thay thế khóa mật mã cũ bằng khóa mới theo chu kỳ hoặc sau sự cố nghi ngờ rò rỉ"
          },
          {
            "en": "ACME Protocol (RFC 8555)",
            "vi": "Giao thức tự động hóa xác minh tên miền, cấp phát và gia hạn chứng chỉ số TLS"
          },
          {
            "en": "Certificate Expiration Outage",
            "vi": "Sự cố ngừng dịch vụ diện rộng do chứng chỉ TLS hết hạn mà không được theo dõi gia hạn"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý vòng đời khóa và chứng chỉ số",
          "nodes": [
            "Sinh Khóa CSPRNG trong KMS/HSM",
            "Phân phối & Sử dụng Theo Vai trò",
            "Xoay vòng Tự động (Rotation/ACME)",
            "Thu hồi (Revoke) & Hủy An toàn"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý vòng đời khóa và chứng chỉ số",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý vòng đời khóa và chứng chỉ số: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Sinh Khóa CSPRNG trong KMS/HSM"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Phân phối & Sử dụng Theo Vai trò • Xoay vòng Tự động (Rotation/ACME)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Thu hồi (Revoke) & Hủy An toàn"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Quản lý vòng đời khóa và chứng chỉ số\": Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Lưu tệp khóa riêng `private.key` không mã hóa trong thư mục mã nguồn hoặc quên gia hạn chứng chỉ TLS gây sập toàn bộ cổng API. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý vòng đời khóa và chứng chỉ số\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"secret_mgmt\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý vòng đời khóa và chứng chỉ số\", đối chiếu 4 thuật ngữ cốt lõi (Key Management Service (KMS) / HSM, Key Rotation, ACME Protocol (RFC 8555), Certificate Expiration Outage) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý vòng đời khóa và chứng chỉ số\": giả lập tình huống cấu hình lệch chuẩn (Lưu tệp khóa riêng `private.key` không mã hóa trong thư mục mã nguồn hoặc quên gia hạn chứng ch...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý vòng đời khóa và chứng chỉ số\" (Lưu tệp khóa riêng `private.key` không mã hóa trong thư mục mã nguồn hoặc quên gia hạn chứng chỉ TLS gây sập toàn bộ cổng API.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý vòng đời khóa và chứng chỉ số.",
          "Đã áp dụng cấu hình chuẩn: Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý vòng đời khóa và chứng chỉ số\", thuật ngữ chuyên ngành \"Key Management Service (KMS) / HSM\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Dịch vụ hoặc thiết bị phần cứng chuyên dụng bảo vệ việc sinh, lưu trữ và sử dụng khóa mật mã",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Key Management Service (KMS) / HSM\" được định nghĩa là: Dịch vụ hoặc thiết bị phần cứng chuyên dụng bảo vệ việc sinh, lưu trữ và sử dụng khóa mật mã. Đây là khái niệm nền tảng cần nắm vững trong Quản lý vòng đời khóa và chứng chỉ số."
          },
          {
            "q": "Khái niệm \"Key Rotation\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Quy trình thay thế khóa mật mã cũ bằng khóa mới theo chu kỳ hoặc sau sự cố nghi ngờ rò rỉ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Key Rotation\" chính là: Quy trình thay thế khóa mật mã cũ bằng khóa mới theo chu kỳ hoặc sau sự cố nghi ngờ rò rỉ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý vòng đời khóa và chứng chỉ số\", thành phần hoặc khái niệm \"ACME Protocol (RFC 8555)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Giao thức tự động hóa xác minh tên miền, cấp phát và gia hạn chứng chỉ số TLS",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"ACME Protocol (RFC 8555)\" mang ý nghĩa chuyên môn: Giao thức tự động hóa xác minh tên miền, cấp phát và gia hạn chứng chỉ số TLS."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Certificate Expiration Outage\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Sự cố ngừng dịch vụ diện rộng do chứng chỉ TLS hết hạn mà không được theo dõi gia hạn"
            ],
            "ans": 3,
            "exp": "\"Certificate Expiration Outage\" được hiểu chính xác là: Sự cố ngừng dịch vụ diện rộng do chứng chỉ TLS hết hạn mà không được theo dõi gia hạn."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý vòng đời khóa và chứng chỉ số\"?",
            "opts": [
              "Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý vòng đời khóa và chứng chỉ số\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Lưu tệp khóa riêng `private.key` không mã hóa trong thư mục mã nguồn hoặc quên gia hạn chứng chỉ TLS gây sập toàn bộ cổng API.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Lưu tệp khóa riêng `private.key` không mã hóa trong thư mục mã nguồn hoặc quên gia hạn chứng chỉ TLS gây sập toàn bộ cổng API."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý vòng đời khóa và chứng chỉ số\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Sinh Khóa CSPRNG trong KMS/HSM → Phân phối & Sử dụng Theo Vai trò → Xoay vòng Tự động (Rotation/ACME) → Thu hồi (Revoke) & Hủy An toàn",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Sinh Khóa CSPRNG trong KMS/HSM → Phân phối & Sử dụng Theo Vai trò → Xoay vòng Tự động (Rotation/ACME) → Thu hồi (Revoke) & Hủy An toàn."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý vòng đời khóa và chứng chỉ số\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Theo nguyên tắc Kerckhoffs, độ an toàn của hệ thống mật mã nằm hoàn toàn ở việc bảo vệ Khóa bí mật chứ không nằm ở việc giấu thuật toán. Vòng đời khóa (Key Lifecycle) gồm: Sinh khóa bằng bộ sinh số ngẫu nhiên mật mã (CSPRNG/HSM) → Lưu trữ an toàn trong KMS/HSM → Phân phối & Sử dụng → Xoay vòng khóa định kỳ (Key Rotation) → Thu hồi khẩn cấp khi nghi lộ → Lưu trữ giải mã lịch sử / Hủy khóa."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Theo nguyên tắc Kerckhoffs, độ an toàn của hệ thống mật mã nằm hoàn toàn ở việc bảo vệ Khóa bí mật chứ không nằm ở việc giấu thuật toán. Vòng đời khóa (Key Lifecycle) gồm: Sinh khóa bằng bộ sinh số ngẫu nhiên mật mã (CSPRNG/HSM) → Lưu trữ an toàn trong KMS/HSM → Phân phối & Sử dụng → Xoay vòng khóa định kỳ (Key Rotation) → Thu hồi khẩn cấp khi nghi lộ → Lưu trữ giải mã lịch sử / Hủy khóa."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý vòng đời khóa và chứng chỉ số\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý vòng đời khóa và chứng chỉ số\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Quản lý vòng đời khóa và chứng chỉ số là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Key Management Service (KMS) / HSM, Key Rotation), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-57 Part 1 Rev. 5 — Key Management Guideline",
          "RFC 8555 — Automatic Certificate Management Environment (ACME)"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 12. MẬT MÃ VÀ QUẢN LÝ KHÓA",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 12] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Mã hóa đối xứng và bất đối xứng\"?",
          "opts": [
            "Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 45. Mã hóa đối xứng và bất đối xứng: Bước 2 (Thực thi Hardening): Sử dụng chuẩn AEAD (AES-256-GCM) với số IV/Nonce 96-bit duy nhất không bao giờ lặp lại cho cùng một khóa, kết hợp ECDHE trong truyền thông mạng."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 12] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Hàm băm và chữ ký số\"?",
          "opts": [
            "Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 46. Hàm băm và chữ ký số: Bước 2 (Thực thi Hardening): Sử dụng SHA-256/SHA-384 để kiểm chứng toàn vẹn tệp, HMAC-SHA256 cho Webhook và chữ ký số Ed25519/ECDSA cho bản phát hành phần mềm & tài liệu chính thức."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 12] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Public Key Infrastructure – PKI\"?",
          "opts": [
            "Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 47. Public Key Infrastructure – PKI: Bước 2 (Thực thi Hardening): Thiết lập kiến trúc PKI 2 tầng (Offline Root CA + Issuing Intermediate CA) cho hệ thống nội bộ và bật OCSP Stapling trên máy chủ Web."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 12] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý vòng đời khóa và chứng chỉ số\"?",
          "opts": [
            "Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 48. Quản lý vòng đời khóa và chứng chỉ số: Bước 2 (Thực thi Hardening): Lưu trữ khóa gốc trong KMS/HSM, thiết lập chính sách Key Rotation định kỳ và tự động hóa gia hạn chứng chỉ TLS trước hạn ít nhất 30 ngày."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 12] Khi kết hợp \"AEAD (AES-256-GCM)\" và \"Key Management Service (KMS) / HSM\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (mã hóa xác thực kèm dữ liệu liên kết — vừa mã hóa bảo mật vừa gắn thẻ kiểm tra toàn vẹn) vừa kiểm soát chặt (dịch vụ hoặc thiết bị phần cứng chuyên dụng bảo vệ việc sinh, lưu trữ và sử dụng khóa mật mã)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 12. MẬT MÃ VÀ QUẢN LÝ KHÓA giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 13,
    "title": "CHƯƠNG 13. BẢO MẬT CƠ SỞ DỮ LIỆU",
    "desc": "Kiến trúc bảo mật hệ quản trị CSDL, hardening MySQL, hardening PostgreSQL, phân quyền đặc quyền tối thiểu, mã hóa và kiểm toán CSDL.",
    "lessons": [
      {
        "id": 49,
        "title": "Bài 49. Kiến trúc bảo mật cơ sở dữ liệu",
        "simId": "iss-sim-19",
        "labModule": "db_sec",
        "domain": "db",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc bảo mật cơ sở dữ liệu\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc bảo mật cơ sở dữ liệu\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Cơ sở dữ liệu là kho tài sản giá trị nhất của mọi hệ thống thông tin. Kiến trúc bảo mật CSDL chuẩn gồm 5 vòng đồng tâm: (1) Cô lập mạng (chỉ lắng nghe trong Private Subnet, không bao giờ mở cổng 3306/5432 ra Internet); (2) Xác thực kết nối qua TLS; (3) Phân quyền tài khoản theo Đặc quyền tối thiểu; (4) Kiểm soát cấp dòng/khung nhìn (RLS/Views); và (5) Mã hóa lưu trữ + Nhật ký kiểm toán + Sao lưu.",
          "Ứng dụng web tuyệt đối không bao giờ được kết nối CSDL bằng tài khoản siêu quản trị (`root` trên MySQL hay `postgres` superuser trên PostgreSQL), mà phải dùng một tài khoản ứng dụng riêng chỉ có quyền `SELECT, INSERT, UPDATE` trên đúng các bảng nghiệp vụ cần thiết.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc bảo mật cơ sở dữ liệu\" được liên kết trực tiếp với phân hệ \"db_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Database Hardening",
            "vi": "Tổng hợp các cấu hình cô lập mạng, khóa quyền thừa, bật TLS và kiểm toán trên hệ quản trị CSDL"
          },
          {
            "en": "Application DB Role",
            "vi": "Tài khoản CSDL dành riêng cho ứng dụng web với quyền hạn hẹp không có quyền DROP/ALTER"
          },
          {
            "en": "Schema Migration Role",
            "vi": "Tài khoản tách biệt chỉ sử dụng trong bước cập nhật cấu trúc bảng có kiểm soát"
          },
          {
            "en": "Database Activity Monitoring (DAM)",
            "vi": "Giám sát độc lập các truy vấn nhạy cảm, thao tác DDL và trích xuất dữ liệu bất thường"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc bảo mật cơ sở dữ liệu",
          "nodes": [
            "Cô lập Private DB Subnet",
            "Kết nối Mã hóa TLS",
            "Tài khoản App Quyền Tối thiểu",
            "RLS / Views + Audit Log"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc bảo mật cơ sở dữ liệu",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc bảo mật cơ sở dữ liệu: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Cô lập Private DB Subnet"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kết nối Mã hóa TLS • Tài khoản App Quyền Tối thiểu"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "RLS / Views + Audit Log"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc bảo mật cơ sở dữ liệu\": Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Mở cổng CSDL ra `0.0.0.0/0` để quản trị từ xa cho tiện và cấu hình ứng dụng web dùng trực tiếp tài khoản `postgres`/`root`. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc bảo mật cơ sở dữ liệu\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"db_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc bảo mật cơ sở dữ liệu\", đối chiếu 4 thuật ngữ cốt lõi (Database Hardening, Application DB Role, Schema Migration Role, Database Activity Monitoring (DAM)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc bảo mật cơ sở dữ liệu\": giả lập tình huống cấu hình lệch chuẩn (Mở cổng CSDL ra `0.0.0.0/0` để quản trị từ xa cho tiện và cấu hình ứng dụng web dùng trực tiếp ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc bảo mật cơ sở dữ liệu\" (Mở cổng CSDL ra `0.0.0.0/0` để quản trị từ xa cho tiện và cấu hình ứng dụng web dùng trực tiếp tài khoản `postgres`/`root`.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc bảo mật cơ sở dữ liệu.",
          "Đã áp dụng cấu hình chuẩn: Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc bảo mật cơ sở dữ liệu\", thuật ngữ chuyên ngành \"Database Hardening\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Tổng hợp các cấu hình cô lập mạng, khóa quyền thừa, bật TLS và kiểm toán trên hệ quản trị CSDL",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Database Hardening\" được định nghĩa là: Tổng hợp các cấu hình cô lập mạng, khóa quyền thừa, bật TLS và kiểm toán trên hệ quản trị CSDL. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc bảo mật cơ sở dữ liệu."
          },
          {
            "q": "Khái niệm \"Application DB Role\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tài khoản CSDL dành riêng cho ứng dụng web với quyền hạn hẹp không có quyền DROP/ALTER",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Application DB Role\" chính là: Tài khoản CSDL dành riêng cho ứng dụng web với quyền hạn hẹp không có quyền DROP/ALTER."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc bảo mật cơ sở dữ liệu\", thành phần hoặc khái niệm \"Schema Migration Role\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tài khoản tách biệt chỉ sử dụng trong bước cập nhật cấu trúc bảng có kiểm soát",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Schema Migration Role\" mang ý nghĩa chuyên môn: Tài khoản tách biệt chỉ sử dụng trong bước cập nhật cấu trúc bảng có kiểm soát."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Database Activity Monitoring (DAM)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Giám sát độc lập các truy vấn nhạy cảm, thao tác DDL và trích xuất dữ liệu bất thường"
            ],
            "ans": 3,
            "exp": "\"Database Activity Monitoring (DAM)\" được hiểu chính xác là: Giám sát độc lập các truy vấn nhạy cảm, thao tác DDL và trích xuất dữ liệu bất thường."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc bảo mật cơ sở dữ liệu\"?",
            "opts": [
              "Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc bảo mật cơ sở dữ liệu\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Mở cổng CSDL ra `0.0.0.0/0` để quản trị từ xa cho tiện và cấu hình ứng dụng web dùng trực tiếp tài khoản `postgres`/`root`.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Mở cổng CSDL ra `0.0.0.0/0` để quản trị từ xa cho tiện và cấu hình ứng dụng web dùng trực tiếp tài khoản `postgres`/`root`."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc bảo mật cơ sở dữ liệu\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Cô lập Private DB Subnet → Kết nối Mã hóa TLS → Tài khoản App Quyền Tối thiểu → RLS / Views + Audit Log",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Cô lập Private DB Subnet → Kết nối Mã hóa TLS → Tài khoản App Quyền Tối thiểu → RLS / Views + Audit Log."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc bảo mật cơ sở dữ liệu\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Cơ sở dữ liệu là kho tài sản giá trị nhất của mọi hệ thống thông tin. Kiến trúc bảo mật CSDL chuẩn gồm 5 vòng đồng tâm: (1) Cô lập mạng (chỉ lắng nghe trong Private Subnet, không bao giờ mở cổng 3306/5432 ra Internet); (2) Xác thực kết nối qua TLS; (3) Phân quyền tài khoản theo Đặc quyền tối thiểu; (4) Kiểm soát cấp dòng/khung nhìn (RLS/Views); và (5) Mã hóa lưu trữ + Nhật ký kiểm toán + Sao lưu."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Cơ sở dữ liệu là kho tài sản giá trị nhất của mọi hệ thống thông tin. Kiến trúc bảo mật CSDL chuẩn gồm 5 vòng đồng tâm: (1) Cô lập mạng (chỉ lắng nghe trong Private Subnet, không bao giờ mở cổng 3306/5432 ra Internet); (2) Xác thực kết nối qua TLS; (3) Phân quyền tài khoản theo Đặc quyền tối thiểu; (4) Kiểm soát cấp dòng/khung nhìn (RLS/Views); và (5) Mã hóa lưu trữ + Nhật ký kiểm toán + Sao lưu."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc bảo mật cơ sở dữ liệu\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc bảo mật cơ sở dữ liệu\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Kiến trúc bảo mật cơ sở dữ liệu là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Database Hardening, Application DB Role), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CIS Database Server Security Benchmarks",
          "OWASP Database Security Cheat Sheet"
        ]
      },
      {
        "id": 50,
        "title": "Bài 50. Bảo mật MySQL",
        "simId": "iss-sim-19",
        "labModule": "db_sec",
        "domain": "db",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật MySQL\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật MySQL\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trên MySQL / MariaDB, định danh tài khoản luôn gắn cặp `'user'@'host'` (ví dụ `'app_edu'@'10.20.2.15'` an toàn hơn rất nhiều so với ký tự đại diện `'app_edu'@'%'`). Ngay sau khi cài đặt, quản trị viên cần thực hiện quy trình `mysql_secure_installation`: xóa anonymous users, khóa đăng nhập `root` từ xa, xóa CSDL `test` và dùng plugin xác thực mạnh `caching_sha2_password`.",
          "Ngoài ra, cần tắt tùy chọn `local_infile = 0` để ngăn đọc tệp cục bộ trái phép qua lệnh `LOAD DATA LOCAL INFILE`, cấu hình `bind-address` về IP mạng nội bộ hẹp và bật `require_secure_transport = ON` ép buộc kết nối mã hóa TLS.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật MySQL\" được liên kết trực tiếp với phân hệ \"db_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "user@host Identity",
            "vi": "Cơ chế định danh kép của MySQL ràng buộc tên tài khoản với đúng địa chỉ IP nguồn kết nối"
          },
          {
            "en": "caching_sha2_password",
            "vi": "Phương thức xác thực mật khẩu mặc định dựa trên SHA-256 an toàn trên MySQL 8.0+"
          },
          {
            "en": "require_secure_transport",
            "vi": "Thiết lập máy chủ MySQL từ chối mọi kết nối khách không sử dụng mã hóa TLS"
          },
          {
            "en": "local_infile=0",
            "vi": "Cấu hình vô hiệu hóa tính năng nạp tệp từ máy khách giúp chặn lỗ hổng đọc tệp trái phép"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật MySQL",
          "nodes": [
            "bind-address Nội bộ + TLS",
            "Xóa Anonymous & Root Từ xa",
            "Tài khoản app@IP_Cụ_Thể",
            "Chỉ GRANT SELECT/INSERT/UPDATE"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật MySQL",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật MySQL: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "bind-address Nội bộ + TLS"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Xóa Anonymous & Root Từ xa • Tài khoản app@IP_Cụ_Thể"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Chỉ GRANT SELECT/INSERT/UPDATE"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Bảo mật MySQL\": Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tạo tài khoản `'root'@'%'` kèm lệnh `GRANT ALL PRIVILEGES ON *.* WITH GRANT OPTION` cho ứng dụng web. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật MySQL\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"db_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật MySQL\", đối chiếu 4 thuật ngữ cốt lõi (user@host Identity, caching_sha2_password, require_secure_transport, local_infile=0) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật MySQL\": giả lập tình huống cấu hình lệch chuẩn (Tạo tài khoản `'root'@'%'` kèm lệnh `GRANT ALL PRIVILEGES ON *.* WITH GRANT OPTION` cho ứng dụn...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật MySQL\" (Tạo tài khoản `'root'@'%'` kèm lệnh `GRANT ALL PRIVILEGES ON *.* WITH GRANT OPTION` cho ứng dụng web.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật MySQL.",
          "Đã áp dụng cấu hình chuẩn: Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật MySQL\", thuật ngữ chuyên ngành \"user@host Identity\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cơ chế định danh kép của MySQL ràng buộc tên tài khoản với đúng địa chỉ IP nguồn kết nối",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"user@host Identity\" được định nghĩa là: Cơ chế định danh kép của MySQL ràng buộc tên tài khoản với đúng địa chỉ IP nguồn kết nối. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật MySQL."
          },
          {
            "q": "Khái niệm \"caching_sha2_password\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Phương thức xác thực mật khẩu mặc định dựa trên SHA-256 an toàn trên MySQL 8.0+",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"caching_sha2_password\" chính là: Phương thức xác thực mật khẩu mặc định dựa trên SHA-256 an toàn trên MySQL 8.0+."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật MySQL\", thành phần hoặc khái niệm \"require_secure_transport\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Thiết lập máy chủ MySQL từ chối mọi kết nối khách không sử dụng mã hóa TLS",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"require_secure_transport\" mang ý nghĩa chuyên môn: Thiết lập máy chủ MySQL từ chối mọi kết nối khách không sử dụng mã hóa TLS."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"local_infile=0\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cấu hình vô hiệu hóa tính năng nạp tệp từ máy khách giúp chặn lỗ hổng đọc tệp trái phép"
            ],
            "ans": 3,
            "exp": "\"local_infile=0\" được hiểu chính xác là: Cấu hình vô hiệu hóa tính năng nạp tệp từ máy khách giúp chặn lỗ hổng đọc tệp trái phép."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật MySQL\"?",
            "opts": [
              "Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật MySQL\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tạo tài khoản `'root'@'%'` kèm lệnh `GRANT ALL PRIVILEGES ON *.* WITH GRANT OPTION` cho ứng dụng web.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tạo tài khoản `'root'@'%'` kèm lệnh `GRANT ALL PRIVILEGES ON *.* WITH GRANT OPTION` cho ứng dụng web."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật MySQL\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "bind-address Nội bộ + TLS → Xóa Anonymous & Root Từ xa → Tài khoản app@IP_Cụ_Thể → Chỉ GRANT SELECT/INSERT/UPDATE",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: bind-address Nội bộ + TLS → Xóa Anonymous & Root Từ xa → Tài khoản app@IP_Cụ_Thể → Chỉ GRANT SELECT/INSERT/UPDATE."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật MySQL\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trên MySQL / MariaDB, định danh tài khoản luôn gắn cặp `'user'@'host'` (ví dụ `'app_edu'@'10.20.2.15'` an toàn hơn rất nhiều so với ký tự đại diện `'app_edu'@'%'`). Ngay sau khi cài đặt, quản trị viên cần thực hiện quy trình `mysql_secure_installation`: xóa anonymous users, khóa đăng nhập `root` từ xa, xóa CSDL `test` và dùng plugin xác thực mạnh `caching_sha2_password`."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trên MySQL / MariaDB, định danh tài khoản luôn gắn cặp `'user'@'host'` (ví dụ `'app_edu'@'10.20.2.15'` an toàn hơn rất nhiều so với ký tự đại diện `'app_edu'@'%'`). Ngay sau khi cài đặt, quản trị viên cần thực hiện quy trình `mysql_secure_installation`: xóa anonymous users, khóa đăng nhập `root` từ xa, xóa CSDL `test` và dùng plugin xác thực mạnh `caching_sha2_password`."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật MySQL\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật MySQL\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo mật MySQL là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (user@host Identity, caching_sha2_password), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Oracle MySQL 8.0/8.4 Reference Manual — Security Guidelines",
          "CIS Oracle MySQL Enterprise Benchmark"
        ]
      },
      {
        "id": 51,
        "title": "Bài 51. Bảo mật PostgreSQL",
        "simId": "iss-sim-19",
        "labModule": "db_sec",
        "domain": "db",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật PostgreSQL\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật PostgreSQL\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "PostgreSQL kiểm soát kết nối thông qua 2 tệp cấu hình trọng tâm: `postgresql.conf` (`listen_addresses`, `ssl = on`, `password_encryption = scram-sha-256`) và `pg_hba.conf` (Host-Based Authentication — quy định rõ kiểu kết nối `hostssl`, cơ sở dữ liệu, role, dải CIDR nguồn và phương thức `scram-sha-256`).",
          "Từ PostgreSQL 15 trở đi, quyền `CREATE` mặc định của nhóm `PUBLIC` trên schema `public` đã được thu hồi để ngăn tấn công gài đối tượng giả mạo đường dẫn tìm kiếm (`search_path`). Quản trị viên cũng cần kết hợp Row Level Security (`ENABLE ROW LEVEL SECURITY`) và tiện ích `pgaudit` để kiểm soát tới từng bản ghi.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật PostgreSQL\" được liên kết trực tiếp với phân hệ \"db_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "pg_hba.conf",
            "vi": "Tập tin kiểm soát xác thực dựa trên máy khách quy định giao thức TLS, CIDR nguồn và thuật toán"
          },
          {
            "en": "SCRAM-SHA-256",
            "vi": "Cơ chế xác thực thách đố – phản hồi có Salt chuẩn RFC 7677 chống nghe lén trên PostgreSQL"
          },
          {
            "en": "PUBLIC Role Hardening",
            "vi": "Thu hồi các quyền ngầm định cấp cho mọi người dùng trên schema public"
          },
          {
            "en": "pgaudit Extension",
            "vi": "Tiện ích mở rộng ghi nhật ký kiểm toán chi tiết từng phiên và đối tượng trên PostgreSQL"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật PostgreSQL",
          "nodes": [
            "pg_hba.conf (hostssl + CIDR)",
            "Xác thực SCRAM-SHA-256",
            "Schema & Role Least Privilege",
            "Row Level Security + pgAudit"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật PostgreSQL",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật PostgreSQL: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "pg_hba.conf (hostssl + CIDR)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Xác thực SCRAM-SHA-256 • Schema & Role Least Privilege"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Row Level Security + pgAudit"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Bảo mật PostgreSQL\": Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Để dòng `host all all 0.0.0.0/0 trust` hoặc `md5` cũ trong `pg_hba.conf` cho phép kết nối không xác thực mạnh từ mọi nơi. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật PostgreSQL\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"db_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật PostgreSQL\", đối chiếu 4 thuật ngữ cốt lõi (pg_hba.conf, SCRAM-SHA-256, PUBLIC Role Hardening, pgaudit Extension) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật PostgreSQL\": giả lập tình huống cấu hình lệch chuẩn (Để dòng `host all all 0.0.0.0/0 trust` hoặc `md5` cũ trong `pg_hba.conf` cho phép kết nối không...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật PostgreSQL\" (Để dòng `host all all 0.0.0.0/0 trust` hoặc `md5` cũ trong `pg_hba.conf` cho phép kết nối không xác thực mạnh từ mọi nơi.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật PostgreSQL.",
          "Đã áp dụng cấu hình chuẩn: Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật PostgreSQL\", thuật ngữ chuyên ngành \"pg_hba.conf\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Tập tin kiểm soát xác thực dựa trên máy khách quy định giao thức TLS, CIDR nguồn và thuật toán",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"pg_hba.conf\" được định nghĩa là: Tập tin kiểm soát xác thực dựa trên máy khách quy định giao thức TLS, CIDR nguồn và thuật toán. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật PostgreSQL."
          },
          {
            "q": "Khái niệm \"SCRAM-SHA-256\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cơ chế xác thực thách đố – phản hồi có Salt chuẩn RFC 7677 chống nghe lén trên PostgreSQL",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"SCRAM-SHA-256\" chính là: Cơ chế xác thực thách đố – phản hồi có Salt chuẩn RFC 7677 chống nghe lén trên PostgreSQL."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật PostgreSQL\", thành phần hoặc khái niệm \"PUBLIC Role Hardening\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Thu hồi các quyền ngầm định cấp cho mọi người dùng trên schema public",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"PUBLIC Role Hardening\" mang ý nghĩa chuyên môn: Thu hồi các quyền ngầm định cấp cho mọi người dùng trên schema public."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"pgaudit Extension\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tiện ích mở rộng ghi nhật ký kiểm toán chi tiết từng phiên và đối tượng trên PostgreSQL"
            ],
            "ans": 3,
            "exp": "\"pgaudit Extension\" được hiểu chính xác là: Tiện ích mở rộng ghi nhật ký kiểm toán chi tiết từng phiên và đối tượng trên PostgreSQL."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật PostgreSQL\"?",
            "opts": [
              "Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật PostgreSQL\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Để dòng `host all all 0.0.0.0/0 trust` hoặc `md5` cũ trong `pg_hba.conf` cho phép kết nối không xác thực mạnh từ mọi nơi.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Để dòng `host all all 0.0.0.0/0 trust` hoặc `md5` cũ trong `pg_hba.conf` cho phép kết nối không xác thực mạnh từ mọi nơi."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật PostgreSQL\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "pg_hba.conf (hostssl + CIDR) → Xác thực SCRAM-SHA-256 → Schema & Role Least Privilege → Row Level Security + pgAudit",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: pg_hba.conf (hostssl + CIDR) → Xác thực SCRAM-SHA-256 → Schema & Role Least Privilege → Row Level Security + pgAudit."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật PostgreSQL\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "PostgreSQL kiểm soát kết nối thông qua 2 tệp cấu hình trọng tâm: `postgresql.conf` (`listen_addresses`, `ssl = on`, `password_encryption = scram-sha-256`) và `pg_hba.conf` (Host-Based Authentication — quy định rõ kiểu kết nối `hostssl`, cơ sở dữ liệu, role, dải CIDR nguồn và phương thức `scram-sha-256`)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: PostgreSQL kiểm soát kết nối thông qua 2 tệp cấu hình trọng tâm: `postgresql.conf` (`listen_addresses`, `ssl = on`, `password_encryption = scram-sha-256`) và `pg_hba.conf` (Host-Based Authentication — quy định rõ kiểu kết nối `hostssl`, cơ sở dữ liệu, role, dải CIDR nguồn và phương thức `scram-sha-256`)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật PostgreSQL\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật PostgreSQL\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo mật PostgreSQL là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (pg_hba.conf, SCRAM-SHA-256), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "PostgreSQL 16/17 Official Documentation — Chapter 20 & 21 Client Auth & Roles",
          "CIS PostgreSQL 16 Benchmark"
        ]
      },
      {
        "id": 52,
        "title": "Bài 52. Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu",
        "simId": "iss-sim-21",
        "labModule": "db_sec",
        "domain": "db",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Quản trị phân quyền CSDL chuyên sâu sử dụng cặp lệnh `GRANT` và `REVOKE` theo vai trò nhóm (Group Roles), tuyệt đối hạn chế mệnh đề `WITH GRANT OPTION` (vì cho phép người nhận phát tán tiếp quyền cho tài khoản khác), và dùng Khung nhìn bảo mật (`VIEW`) để ẩn các cột nhạy cảm khỏi tài khoản báo cáo.",
          "Song hành với phân quyền là Mã hóa dữ liệu lưu trữ (TDE cho tệp đĩa + `pgcrypto`/Envelope Encryption cho cột nhạy cảm) và Kiểm toán CSDL (ghi lại mọi lệnh DDL `ALTER/DROP`, lệnh thay đổi quyền `GRANT/REVOKE`, đăng nhập thất bại và truy vấn hàng loạt bất thường).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\" được liên kết trực tiếp với phân hệ \"db_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "GRANT & REVOKE",
            "vi": "Cặp câu lệnh SQL chuẩn dùng để cấp phát và thu hồi quyền thao tác trên đối tượng CSDL"
          },
          {
            "en": "WITH GRANT OPTION Risk",
            "vi": "Rủi ro mất kiểm soát khi cho phép một tài khoản tự ý chuyển giao quyền của mình cho tài khoản khác"
          },
          {
            "en": "Security View",
            "vi": "Khung nhìn ảo chỉ chiếu các cột/dòng được phép xem nhằm che giấu cột dữ liệu nhạy cảm"
          },
          {
            "en": "DDL & Privilege Auditing",
            "vi": "Ghi nhật ký bắt buộc mọi thay đổi cấu trúc bảng và thay đổi phân quyền trong CSDL"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu",
          "nodes": [
            "Tạo Group Role Chức năng",
            "GRANT Quyền Hẹp + Security View",
            "REVOKE Quyền Thừa / Grant Option",
            "Mã hóa TDE + Nhật ký Kiểm toán"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Tạo Group Role Chức năng"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "GRANT Quyền Hẹp + Security View • REVOKE Quyền Thừa / Grant Option"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Mã hóa TDE + Nhật ký Kiểm toán"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\": Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cấp quyền `DELETE` và `DROP` cho tài khoản xuất báo cáo thống kê hoặc không ghi nhật ký khi có lệnh sửa điểm trực tiếp trong CSDL. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"db_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\", đối chiếu 4 thuật ngữ cốt lõi (GRANT & REVOKE, WITH GRANT OPTION Risk, Security View, DDL & Privilege Auditing) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\": giả lập tình huống cấu hình lệch chuẩn (Cấp quyền `DELETE` và `DROP` cho tài khoản xuất báo cáo thống kê hoặc không ghi nhật ký khi có ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\" (Cấp quyền `DELETE` và `DROP` cho tài khoản xuất báo cáo thống kê hoặc không ghi nhật ký khi có lệnh sửa điểm trực tiếp trong CSDL.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu.",
          "Đã áp dụng cấu hình chuẩn: Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\", thuật ngữ chuyên ngành \"GRANT & REVOKE\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cặp câu lệnh SQL chuẩn dùng để cấp phát và thu hồi quyền thao tác trên đối tượng CSDL",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"GRANT & REVOKE\" được định nghĩa là: Cặp câu lệnh SQL chuẩn dùng để cấp phát và thu hồi quyền thao tác trên đối tượng CSDL. Đây là khái niệm nền tảng cần nắm vững trong Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu."
          },
          {
            "q": "Khái niệm \"WITH GRANT OPTION Risk\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Rủi ro mất kiểm soát khi cho phép một tài khoản tự ý chuyển giao quyền của mình cho tài khoản khác",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"WITH GRANT OPTION Risk\" chính là: Rủi ro mất kiểm soát khi cho phép một tài khoản tự ý chuyển giao quyền của mình cho tài khoản khác."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\", thành phần hoặc khái niệm \"Security View\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Khung nhìn ảo chỉ chiếu các cột/dòng được phép xem nhằm che giấu cột dữ liệu nhạy cảm",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Security View\" mang ý nghĩa chuyên môn: Khung nhìn ảo chỉ chiếu các cột/dòng được phép xem nhằm che giấu cột dữ liệu nhạy cảm."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"DDL & Privilege Auditing\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Ghi nhật ký bắt buộc mọi thay đổi cấu trúc bảng và thay đổi phân quyền trong CSDL"
            ],
            "ans": 3,
            "exp": "\"DDL & Privilege Auditing\" được hiểu chính xác là: Ghi nhật ký bắt buộc mọi thay đổi cấu trúc bảng và thay đổi phân quyền trong CSDL."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\"?",
            "opts": [
              "Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cấp quyền `DELETE` và `DROP` cho tài khoản xuất báo cáo thống kê hoặc không ghi nhật ký khi có lệnh sửa điểm trực tiếp trong CSDL.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cấp quyền `DELETE` và `DROP` cho tài khoản xuất báo cáo thống kê hoặc không ghi nhật ký khi có lệnh sửa điểm trực tiếp trong CSDL."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Tạo Group Role Chức năng → GRANT Quyền Hẹp + Security View → REVOKE Quyền Thừa / Grant Option → Mã hóa TDE + Nhật ký Kiểm toán",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Tạo Group Role Chức năng → GRANT Quyền Hẹp + Security View → REVOKE Quyền Thừa / Grant Option → Mã hóa TDE + Nhật ký Kiểm toán."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Quản trị phân quyền CSDL chuyên sâu sử dụng cặp lệnh `GRANT` và `REVOKE` theo vai trò nhóm (Group Roles), tuyệt đối hạn chế mệnh đề `WITH GRANT OPTION` (vì cho phép người nhận phát tán tiếp quyền cho tài khoản khác), và dùng Khung nhìn bảo mật (`VIEW`) để ẩn các cột nhạy cảm khỏi tài khoản báo cáo."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Quản trị phân quyền CSDL chuyên sâu sử dụng cặp lệnh `GRANT` và `REVOKE` theo vai trò nhóm (Group Roles), tuyệt đối hạn chế mệnh đề `WITH GRANT OPTION` (vì cho phép người nhận phát tán tiếp quyền cho tài khoản khác), và dùng Khung nhìn bảo mật (`VIEW`) để ẩn các cột nhạy cảm khỏi tài khoản báo cáo."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (GRANT & REVOKE, WITH GRANT OPTION Risk), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "PostgreSQL Documentation — GRANT / REVOKE & pgcrypto",
          "NIST SP 800-53 Rev. 5 — AU-2 Event Logging"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 13. BẢO MẬT CƠ SỞ DỮ LIỆU",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 13] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc bảo mật cơ sở dữ liệu\"?",
          "opts": [
            "Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 49. Kiến trúc bảo mật cơ sở dữ liệu: Bước 2 (Thực thi Hardening): Đặt máy chủ CSDL trong mạng riêng không có Public IP, bắt buộc kết nối TLS và tạo tài khoản riêng biệt cho Quản trị, Ứng dụng Web, Di trú Schema và Báo cáo chỉ đọc."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 13] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật MySQL\"?",
          "opts": [
            "Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 50. Bảo mật MySQL: Bước 2 (Thực thi Hardening): Giới hạn tài khoản MySQL theo IP máy chủ ứng dụng cụ thể, bật `require_secure_transport=ON`, đặt `local_infile=0` và tắt đăng nhập `root` từ xa."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 13] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật PostgreSQL\"?",
          "opts": [
            "Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 51. Bảo mật PostgreSQL: Bước 2 (Thực thi Hardening): Cấu hình `pg_hba.conf` chỉ chấp nhận `hostssl` với `scram-sha-256` từ CIDR lớp ứng dụng, thu hồi quyền thừa trên `PUBLIC` và bật `pgaudit`."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 13] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu\"?",
          "opts": [
            "Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 52. Phân quyền, mã hóa và kiểm toán cơ sở dữ liệu: Bước 2 (Thực thi Hardening): Thực hiện kiểm toán bảng quyền hệ thống định kỳ, thu hồi mọi quyền `DELETE/DROP/GRANT OPTION` không cần thiết bằng `REVOKE` và mã hóa bản sao lưu CSDL."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 13] Khi kết hợp \"Database Hardening\" và \"GRANT & REVOKE\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (tổng hợp các cấu hình cô lập mạng, khóa quyền thừa, bật tls và kiểm toán trên hệ quản trị csdl) vừa kiểm soát chặt (cặp câu lệnh sql chuẩn dùng để cấp phát và thu hồi quyền thao tác trên đối tượng csdl)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 13. BẢO MẬT CƠ SỞ DỮ LIỆU giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 14,
    "title": "CHƯƠNG 14. BẢO MẬT SUPABASE",
    "desc": "Kiến trúc bảo mật nền tảng Supabase, chính sách Row Level Security (RLS), kiểm soát GRANT/REVOKE Data API và bảo mật Auth, Storage, Edge Functions & API Key.",
    "lessons": [
      {
        "id": 53,
        "title": "Bài 53. Kiến trúc bảo mật Supabase",
        "simId": "iss-sim-20",
        "labModule": "supabase_sec",
        "domain": "supabase",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc bảo mật Supabase\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc bảo mật Supabase\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Supabase xây dựng trên nhân PostgreSQL kết hợp các dịch vụ đồng bộ: GoTrue (Authentication cấp phát JWT), PostgREST (Data API tự động ánh xạ bảng/view thành REST API), Supabase Storage (lưu trữ tệp gắn chính sách PostgreSQL), Realtime và Deno Edge Functions.",
          "Điểm cốt tử trong kiến trúc Supabase là vì PostgREST phơi trực tiếp schema được cấu hình (mặc định `public`) ra Data API qua trình duyệt kèm khóa công khai `anon`, nên bức tường bảo vệ thực sự nằm ở **PostgreSQL Row Level Security (RLS)** + phân quyền Role (`anon`, `authenticated`, `service_role`), chứ không nằm ở việc giấu khóa `anon`!",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc bảo mật Supabase\" được liên kết trực tiếp với phân hệ \"supabase_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "PostgREST (Data API)",
            "vi": "Lớp dịch vụ chuyển đổi trực tiếp bảng và hàm PostgreSQL thành RESTful API theo quyền JWT"
          },
          {
            "en": "GoTrue Auth & JWT",
            "vi": "Hệ thống xác thực người dùng của Supabase ký phát JWT chứa sub (UID) và role"
          },
          {
            "en": "anon vs authenticated Role",
            "vi": "Hai vai trò CSDL đại diện cho khách chưa đăng nhập và người dùng đã xác thực qua JWT"
          },
          {
            "en": "Exposed Schema (`public`)",
            "vi": "Schema được cấu hình tiếp xúc qua Data API — bắt buộc mọi bảng bên trong phải bật RLS"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc bảo mật Supabase",
          "nodes": [
            "Trình duyệt (anon key + User JWT)",
            "API Gateway & PostgREST",
            "Đổi sang Role anon/authenticated",
            "PostgreSQL Cưỡng chế RLS"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc bảo mật Supabase",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc bảo mật Supabase: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Trình duyệt (anon key + User JWT)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "API Gateway & PostgREST • Đổi sang Role anon/authenticated"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "PostgreSQL Cưỡng chế RLS"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc bảo mật Supabase\": Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tạo bảng mới trong schema `public` trên Supabase nhưng quên bật RLS khiến bất kỳ ai dùng khóa `anon` công khai trên trang web cũng đọc/sửa/xóa được toàn bộ bảng! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc bảo mật Supabase\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"supabase_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc bảo mật Supabase\", đối chiếu 4 thuật ngữ cốt lõi (PostgREST (Data API), GoTrue Auth & JWT, anon vs authenticated Role, Exposed Schema (`public`)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc bảo mật Supabase\": giả lập tình huống cấu hình lệch chuẩn (Tạo bảng mới trong schema `public` trên Supabase nhưng quên bật RLS khiến bất kỳ ai dùng khóa `...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc bảo mật Supabase\" (Tạo bảng mới trong schema `public` trên Supabase nhưng quên bật RLS khiến bất kỳ ai dùng khóa `anon` công khai trên trang web cũng đọc/sửa/xóa được toàn bộ bảng!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc bảo mật Supabase.",
          "Đã áp dụng cấu hình chuẩn: Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc bảo mật Supabase\", thuật ngữ chuyên ngành \"PostgREST (Data API)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Lớp dịch vụ chuyển đổi trực tiếp bảng và hàm PostgreSQL thành RESTful API theo quyền JWT",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"PostgREST (Data API)\" được định nghĩa là: Lớp dịch vụ chuyển đổi trực tiếp bảng và hàm PostgreSQL thành RESTful API theo quyền JWT. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc bảo mật Supabase."
          },
          {
            "q": "Khái niệm \"GoTrue Auth & JWT\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Hệ thống xác thực người dùng của Supabase ký phát JWT chứa sub (UID) và role",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"GoTrue Auth & JWT\" chính là: Hệ thống xác thực người dùng của Supabase ký phát JWT chứa sub (UID) và role."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc bảo mật Supabase\", thành phần hoặc khái niệm \"anon vs authenticated Role\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Hai vai trò CSDL đại diện cho khách chưa đăng nhập và người dùng đã xác thực qua JWT",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"anon vs authenticated Role\" mang ý nghĩa chuyên môn: Hai vai trò CSDL đại diện cho khách chưa đăng nhập và người dùng đã xác thực qua JWT."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Exposed Schema (`public`)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Schema được cấu hình tiếp xúc qua Data API — bắt buộc mọi bảng bên trong phải bật RLS"
            ],
            "ans": 3,
            "exp": "\"Exposed Schema (`public`)\" được hiểu chính xác là: Schema được cấu hình tiếp xúc qua Data API — bắt buộc mọi bảng bên trong phải bật RLS."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc bảo mật Supabase\"?",
            "opts": [
              "Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc bảo mật Supabase\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tạo bảng mới trong schema `public` trên Supabase nhưng quên bật RLS khiến bất kỳ ai dùng khóa `anon` công khai trên trang web cũng đọc/sửa/xóa được toàn bộ bảng!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tạo bảng mới trong schema `public` trên Supabase nhưng quên bật RLS khiến bất kỳ ai dùng khóa `anon` công khai trên trang web cũng đọc/sửa/xóa được toàn bộ bảng!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc bảo mật Supabase\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Trình duyệt (anon key + User JWT) → API Gateway & PostgREST → Đổi sang Role anon/authenticated → PostgreSQL Cưỡng chế RLS",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Trình duyệt (anon key + User JWT) → API Gateway & PostgREST → Đổi sang Role anon/authenticated → PostgreSQL Cưỡng chế RLS."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc bảo mật Supabase\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Supabase xây dựng trên nhân PostgreSQL kết hợp các dịch vụ đồng bộ: GoTrue (Authentication cấp phát JWT), PostgREST (Data API tự động ánh xạ bảng/view thành REST API), Supabase Storage (lưu trữ tệp gắn chính sách PostgreSQL), Realtime và Deno Edge Functions."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Supabase xây dựng trên nhân PostgreSQL kết hợp các dịch vụ đồng bộ: GoTrue (Authentication cấp phát JWT), PostgREST (Data API tự động ánh xạ bảng/view thành REST API), Supabase Storage (lưu trữ tệp gắn chính sách PostgreSQL), Realtime và Deno Edge Functions."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc bảo mật Supabase\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc bảo mật Supabase\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Kiến trúc bảo mật Supabase là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (PostgREST (Data API), GoTrue Auth & JWT), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Supabase Official Docs — Platform Security & Architecture",
          "Supabase Official Docs — Row Level Security Guide"
        ]
      },
      {
        "id": 54,
        "title": "Bài 54. Row Level Security – RLS",
        "simId": "iss-sim-20",
        "labModule": "supabase_sec",
        "domain": "supabase",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Row Level Security – RLS\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Row Level Security – RLS\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Row Level Security (RLS) trên PostgreSQL/Supabase biến mỗi câu truy vấn thành câu truy vấn có gắn bộ lọc bảo mật bắt buộc ở cấp hạt nhân CSDL. Khi bảng đã bật `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`, mặc định mọi truy cập qua `anon`/`authenticated` đều bị chặn (Default-Deny) cho đến khi có Policy tường minh cho phép.",
          "Cần phân biệt chính xác hai mệnh đề trong Policy: `USING (...)` kiểm tra những dòng hiện có nào người dùng được phép thấy/sửa/xóa (`SELECT, UPDATE, DELETE`), còn `WITH CHECK (...)` kiểm tra dữ liệu mới gửi lên hoặc sau khi cập nhật có hợp lệ hay không (`INSERT, UPDATE`). Sử dụng `(SELECT auth.uid()) = user_id` cùng Index trên cột `user_id` giúp vừa bảo mật chặt vừa tối ưu tốc độ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Row Level Security – RLS\" được liên kết trực tiếp với phân hệ \"supabase_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "ENABLE ROW LEVEL SECURITY",
            "vi": "Lệnh kích hoạt cơ chế lọc quyền cấp dòng trên bảng PostgreSQL (mặc định từ chối nếu chưa có policy)"
          },
          {
            "en": "USING Clause",
            "vi": "Biểu thức điều kiện lọc các bản ghi đang tồn tại áp dụng cho SELECT, UPDATE và DELETE"
          },
          {
            "en": "WITH CHECK Clause",
            "vi": "Biểu thức điều kiện kiểm duyệt bản ghi mới thêm vào hoặc trạng thái mới sau UPDATE"
          },
          {
            "en": "auth.uid()",
            "vi": "Hàm tích hợp của Supabase trích xuất mã định danh người dùng hiện tại từ JWT đã xác minh"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Row Level Security – RLS",
          "nodes": [
            "Truy vấn SELECT / UPDATE Điểm",
            "Kiểm tra RLS Đã Bật?",
            "Đánh giá USING & WITH CHECK",
            "Chỉ Trả / Sửa Đúng Bản ghi Được phép"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Row Level Security – RLS",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Row Level Security – RLS: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Truy vấn SELECT / UPDATE Điểm"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kiểm tra RLS Đã Bật? • Đánh giá USING & WITH CHECK"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Chỉ Trả / Sửa Đúng Bản ghi Được phép"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Row Level Security – RLS\": Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Viết chính sách `USING (true)` cho cả lệnh `UPDATE/DELETE` hoặc cho phép Học sinh tự cập nhật cột `role = 'admin'` trong bảng `profiles` của chính mình! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Row Level Security – RLS\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"supabase_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Row Level Security – RLS\", đối chiếu 4 thuật ngữ cốt lõi (ENABLE ROW LEVEL SECURITY, USING Clause, WITH CHECK Clause, auth.uid()) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Row Level Security – RLS\": giả lập tình huống cấu hình lệch chuẩn (Viết chính sách `USING (true)` cho cả lệnh `UPDATE/DELETE` hoặc cho phép Học sinh tự cập nhật c...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Row Level Security – RLS\" (Viết chính sách `USING (true)` cho cả lệnh `UPDATE/DELETE` hoặc cho phép Học sinh tự cập nhật cột `role = 'admin'` trong bảng `profiles` của chính mình!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Row Level Security – RLS.",
          "Đã áp dụng cấu hình chuẩn: Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Row Level Security – RLS\", thuật ngữ chuyên ngành \"ENABLE ROW LEVEL SECURITY\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Lệnh kích hoạt cơ chế lọc quyền cấp dòng trên bảng PostgreSQL (mặc định từ chối nếu chưa có policy)",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"ENABLE ROW LEVEL SECURITY\" được định nghĩa là: Lệnh kích hoạt cơ chế lọc quyền cấp dòng trên bảng PostgreSQL (mặc định từ chối nếu chưa có policy). Đây là khái niệm nền tảng cần nắm vững trong Row Level Security – RLS."
          },
          {
            "q": "Khái niệm \"USING Clause\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Biểu thức điều kiện lọc các bản ghi đang tồn tại áp dụng cho SELECT, UPDATE và DELETE",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"USING Clause\" chính là: Biểu thức điều kiện lọc các bản ghi đang tồn tại áp dụng cho SELECT, UPDATE và DELETE."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Row Level Security – RLS\", thành phần hoặc khái niệm \"WITH CHECK Clause\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Biểu thức điều kiện kiểm duyệt bản ghi mới thêm vào hoặc trạng thái mới sau UPDATE",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"WITH CHECK Clause\" mang ý nghĩa chuyên môn: Biểu thức điều kiện kiểm duyệt bản ghi mới thêm vào hoặc trạng thái mới sau UPDATE."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"auth.uid()\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Hàm tích hợp của Supabase trích xuất mã định danh người dùng hiện tại từ JWT đã xác minh"
            ],
            "ans": 3,
            "exp": "\"auth.uid()\" được hiểu chính xác là: Hàm tích hợp của Supabase trích xuất mã định danh người dùng hiện tại từ JWT đã xác minh."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Row Level Security – RLS\"?",
            "opts": [
              "Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Row Level Security – RLS\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Viết chính sách `USING (true)` cho cả lệnh `UPDATE/DELETE` hoặc cho phép Học sinh tự cập nhật cột `role = 'admin'` trong bảng `profiles` của chính mình!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Viết chính sách `USING (true)` cho cả lệnh `UPDATE/DELETE` hoặc cho phép Học sinh tự cập nhật cột `role = 'admin'` trong bảng `profiles` của chính mình!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Row Level Security – RLS\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Truy vấn SELECT / UPDATE Điểm → Kiểm tra RLS Đã Bật? → Đánh giá USING & WITH CHECK → Chỉ Trả / Sửa Đúng Bản ghi Được phép",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Truy vấn SELECT / UPDATE Điểm → Kiểm tra RLS Đã Bật? → Đánh giá USING & WITH CHECK → Chỉ Trả / Sửa Đúng Bản ghi Được phép."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Row Level Security – RLS\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Row Level Security (RLS) trên PostgreSQL/Supabase biến mỗi câu truy vấn thành câu truy vấn có gắn bộ lọc bảo mật bắt buộc ở cấp hạt nhân CSDL. Khi bảng đã bật `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`, mặc định mọi truy cập qua `anon`/`authenticated` đều bị chặn (Default-Deny) cho đến khi có Policy tường minh cho phép."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Row Level Security (RLS) trên PostgreSQL/Supabase biến mỗi câu truy vấn thành câu truy vấn có gắn bộ lọc bảo mật bắt buộc ở cấp hạt nhân CSDL. Khi bảng đã bật `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`, mặc định mọi truy cập qua `anon`/`authenticated` đều bị chặn (Default-Deny) cho đến khi có Policy tường minh cho phép."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Row Level Security – RLS\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Row Level Security – RLS\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Row Level Security – RLS là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (ENABLE ROW LEVEL SECURITY, USING Clause), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Supabase Official Docs — Row Level Security & Performance Tips",
          "PostgreSQL 16 Documentation — Section 5.8 Row Security Policies"
        ]
      },
      {
        "id": 55,
        "title": "Bài 55. GRANT, REVOKE và kiểm soát quyền truy cập Data API",
        "simId": "iss-sim-21",
        "labModule": "supabase_sec",
        "domain": "supabase",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "RLS kiểm soát truy cập theo chiều ngang (dòng nào được phép chạm tới), còn `GRANT` và `REVOKE` kiểm soát truy cập theo chiều dọc (bảng nào và **cột nào** được phép thao tác). Trên Supabase, các bảng mới tạo trong schema `public` thường có default privileges cấp quyền rộng cho `anon` và `authenticated`, phụ thuộc vào RLS để chặn.",
          "Để phòng thủ nhiều lớp (Defense in Depth): nếu khách chưa đăng nhập (`anon`) không bao giờ cần ghi dữ liệu, hãy `REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE ... FROM anon`; nếu Học sinh được sửa ảnh đại diện trong bảng `profiles` nhưng cấm tuyệt đối tự sửa cột `role`, hãy dùng Column-Level Privileges hoặc Trigger bảo vệ cột `role`!",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\" được liên kết trực tiếp với phân hệ \"supabase_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Column-Level Privileges",
            "vi": "Cấp hoặc thu hồi quyền SELECT/UPDATE chỉ trên danh sách cột cụ thể thay vì toàn bộ bảng"
          },
          {
            "en": "Default Privileges (ALTER DEFAULT)",
            "vi": "Quyền tự động gán cho các đối tượng mới tạo trong một schema PostgreSQL"
          },
          {
            "en": "Security Invoker View",
            "vi": "Thiết lập View chạy dưới quyền và chính sách RLS của người gọi truy vấn thay vì chủ sở hữu View"
          },
          {
            "en": "SECURITY DEFINER Function Risk",
            "vi": "Hàm chạy với quyền người tạo hàm (thường bỏ qua RLS) — phải kiểm tra đầu vào và khóa search_path chặt"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: GRANT, REVOKE và kiểm soát quyền truy cập Data API",
          "nodes": [
            "REVOKE Quyền Thừa của anon",
            "Column Privilege / Trigger Khóa role",
            "View Đặt security_invoker=true",
            "RLS Lọc Theo Chủ sở hữu"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — GRANT, REVOKE và kiểm soát quyền truy cập Data API",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho GRANT, REVOKE và kiểm soát quyền truy cập Data API: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "REVOKE Quyền Thừa của anon"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Column Privilege / Trigger Khóa role • View Đặt security_invoker=true"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "RLS Lọc Theo Chủ sở hữu"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\": Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tạo View thống kê điểm trong schema `public` mà không đặt `security_invoker = true`, khiến View bỏ qua RLS của bảng gốc và làm lộ toàn bộ điểm số cho khách `anon`! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"supabase_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\", đối chiếu 4 thuật ngữ cốt lõi (Column-Level Privileges, Default Privileges (ALTER DEFAULT), Security Invoker View, SECURITY DEFINER Function Risk) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\": giả lập tình huống cấu hình lệch chuẩn (Tạo View thống kê điểm trong schema `public` mà không đặt `security_invoker = true`, khiến View...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\" (Tạo View thống kê điểm trong schema `public` mà không đặt `security_invoker = true`, khiến View bỏ qua RLS của bảng gốc và làm lộ toàn bộ điểm số cho khách `anon`!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến GRANT, REVOKE và kiểm soát quyền truy cập Data API.",
          "Đã áp dụng cấu hình chuẩn: Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\", thuật ngữ chuyên ngành \"Column-Level Privileges\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cấp hoặc thu hồi quyền SELECT/UPDATE chỉ trên danh sách cột cụ thể thay vì toàn bộ bảng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Column-Level Privileges\" được định nghĩa là: Cấp hoặc thu hồi quyền SELECT/UPDATE chỉ trên danh sách cột cụ thể thay vì toàn bộ bảng. Đây là khái niệm nền tảng cần nắm vững trong GRANT, REVOKE và kiểm soát quyền truy cập Data API."
          },
          {
            "q": "Khái niệm \"Default Privileges (ALTER DEFAULT)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Quyền tự động gán cho các đối tượng mới tạo trong một schema PostgreSQL",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Default Privileges (ALTER DEFAULT)\" chính là: Quyền tự động gán cho các đối tượng mới tạo trong một schema PostgreSQL."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\", thành phần hoặc khái niệm \"Security Invoker View\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Thiết lập View chạy dưới quyền và chính sách RLS của người gọi truy vấn thay vì chủ sở hữu View",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Security Invoker View\" mang ý nghĩa chuyên môn: Thiết lập View chạy dưới quyền và chính sách RLS của người gọi truy vấn thay vì chủ sở hữu View."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"SECURITY DEFINER Function Risk\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Hàm chạy với quyền người tạo hàm (thường bỏ qua RLS) — phải kiểm tra đầu vào và khóa search_path chặt"
            ],
            "ans": 3,
            "exp": "\"SECURITY DEFINER Function Risk\" được hiểu chính xác là: Hàm chạy với quyền người tạo hàm (thường bỏ qua RLS) — phải kiểm tra đầu vào và khóa search_path chặt."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\"?",
            "opts": [
              "Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tạo View thống kê điểm trong schema `public` mà không đặt `security_invoker = true`, khiến View bỏ qua RLS của bảng gốc và làm lộ toàn bộ điểm số cho khách `anon`!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tạo View thống kê điểm trong schema `public` mà không đặt `security_invoker = true`, khiến View bỏ qua RLS của bảng gốc và làm lộ toàn bộ điểm số cho khách `anon`!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "REVOKE Quyền Thừa của anon → Column Privilege / Trigger Khóa role → View Đặt security_invoker=true → RLS Lọc Theo Chủ sở hữu",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: REVOKE Quyền Thừa của anon → Column Privilege / Trigger Khóa role → View Đặt security_invoker=true → RLS Lọc Theo Chủ sở hữu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "RLS kiểm soát truy cập theo chiều ngang (dòng nào được phép chạm tới), còn `GRANT` và `REVOKE` kiểm soát truy cập theo chiều dọc (bảng nào và **cột nào** được phép thao tác). Trên Supabase, các bảng mới tạo trong schema `public` thường có default privileges cấp quyền rộng cho `anon` và `authenticated`, phụ thuộc vào RLS để chặn."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: RLS kiểm soát truy cập theo chiều ngang (dòng nào được phép chạm tới), còn `GRANT` và `REVOKE` kiểm soát truy cập theo chiều dọc (bảng nào và **cột nào** được phép thao tác). Trên Supabase, các bảng mới tạo trong schema `public` thường có default privileges cấp quyền rộng cho `anon` và `authenticated`, phụ thuộc vào RLS để chặn."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "GRANT, REVOKE và kiểm soát quyền truy cập Data API là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Column-Level Privileges, Default Privileges (ALTER DEFAULT)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Supabase Official Docs — Hardening the Data API",
          "PostgreSQL Documentation — Privileges & Views Security"
        ]
      },
      {
        "id": 56,
        "title": "Bài 56. Bảo mật Auth, Storage, Edge Functions và API Key",
        "simId": "iss-sim-23",
        "labModule": "supabase_sec",
        "domain": "supabase",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật Auth, Storage, Edge Functions và API Key\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật Auth, Storage, Edge Functions và API Key\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hệ thống khóa của Supabase phân định ranh giới sống còn: Khóa `anon` (hoặc `publishable` key) là khóa công khai đặt ở trình duyệt và bị ràng buộc hoàn toàn bởi RLS; ngược lại, khóa **`service_role`** (hoặc `secret` key) là siêu khóa máy chủ **bỏ qua toàn bộ RLS (Bypasses RLS)** — tuyệt đối KHÔNG BAO GIỜ được nhúng trong HTML, JavaScript frontend, ứng dụng di động hay commit lên Git!",
          "Đối với tác vụ cần gọi API bên thứ ba (như Gemini/OpenAI tạo đề kiểm tra) hoặc nghiệp vụ quản trị đặc quyền: bắt buộc triển khai trên **Supabase Edge Functions** lưu bí mật qua `supabase secrets set`, xác minh JWT người gọi ở đầu hàm, kiểm tra vai trò Giáo viên/Admin, giới hạn Rate Limit; đồng thời bảo mật **Supabase Storage** bằng Private Bucket kèm RLS trên bảng `storage.objects` và giới hạn định dạng/dung lượng tệp tải lên.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật Auth, Storage, Edge Functions và API Key\" được liên kết trực tiếp với phân hệ \"supabase_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "service_role Key (Server-Only)",
            "vi": "Khóa đặc quyền máy chủ bỏ qua toàn bộ RLS — lộ ở frontend đồng nghĩa lộ toàn quyền CSDL"
          },
          {
            "en": "Supabase Edge Functions",
            "vi": "Hàm thực thi phía máy chủ (Deno) dùng để xác minh JWT, ẩn khóa bí mật và xử lý logic nhạy cảm"
          },
          {
            "en": "Storage Bucket RLS (storage.objects)",
            "vi": "Chính sách kiểm soát ai được tải lên, xem hoặc xóa tệp trong các kho lưu trữ riêng tư"
          },
          {
            "en": "Custom Claims / RBAC Check",
            "vi": "Kiểm tra vai trò thực sự của người dùng ở phía máy chủ/DB trước khi thực thi tác vụ nhạy cảm"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật Auth, Storage, Edge Functions và API Key",
          "nodes": [
            "Frontend (Chỉ giữ anon key)",
            "Gửi User JWT tới Edge Function",
            "Edge Function Kiểm tra Role + Đọc Secret",
            "Xử lý An toàn & Private Storage RLS"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật Auth, Storage, Edge Functions và API Key",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật Auth, Storage, Edge Functions và API Key: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Frontend (Chỉ giữ anon key)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Gửi User JWT tới Edge Function • Edge Function Kiểm tra Role + Đọc Secret"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Xử lý An toàn & Private Storage RLS"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Bảo mật Auth, Storage, Edge Functions và API Key\": Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Nhúng nhầm khóa `service_role` hoặc khóa Gemini API vào tệp JS phía trình duyệt, hoặc để Bucket chứa đề thi/hồ sơ ở chế độ Public không kiểm tra quyền. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật Auth, Storage, Edge Functions và API Key\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"supabase_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật Auth, Storage, Edge Functions và API Key\", đối chiếu 4 thuật ngữ cốt lõi (service_role Key (Server-Only), Supabase Edge Functions, Storage Bucket RLS (storage.objects), Custom Claims / RBAC Check) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật Auth, Storage, Edge Functions và API Key\": giả lập tình huống cấu hình lệch chuẩn (Nhúng nhầm khóa `service_role` hoặc khóa Gemini API vào tệp JS phía trình duyệt, hoặc để Bucket...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật Auth, Storage, Edge Functions và API Key\" (Nhúng nhầm khóa `service_role` hoặc khóa Gemini API vào tệp JS phía trình duyệt, hoặc để Bucket chứa đề thi/hồ sơ ở chế độ Public không kiểm tra quyền.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật Auth, Storage, Edge Functions và API Key.",
          "Đã áp dụng cấu hình chuẩn: Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật Auth, Storage, Edge Functions và API Key\", thuật ngữ chuyên ngành \"service_role Key (Server-Only)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Khóa đặc quyền máy chủ bỏ qua toàn bộ RLS — lộ ở frontend đồng nghĩa lộ toàn quyền CSDL",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"service_role Key (Server-Only)\" được định nghĩa là: Khóa đặc quyền máy chủ bỏ qua toàn bộ RLS — lộ ở frontend đồng nghĩa lộ toàn quyền CSDL. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật Auth, Storage, Edge Functions và API Key."
          },
          {
            "q": "Khái niệm \"Supabase Edge Functions\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Hàm thực thi phía máy chủ (Deno) dùng để xác minh JWT, ẩn khóa bí mật và xử lý logic nhạy cảm",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Supabase Edge Functions\" chính là: Hàm thực thi phía máy chủ (Deno) dùng để xác minh JWT, ẩn khóa bí mật và xử lý logic nhạy cảm."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật Auth, Storage, Edge Functions và API Key\", thành phần hoặc khái niệm \"Storage Bucket RLS (storage.objects)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Chính sách kiểm soát ai được tải lên, xem hoặc xóa tệp trong các kho lưu trữ riêng tư",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Storage Bucket RLS (storage.objects)\" mang ý nghĩa chuyên môn: Chính sách kiểm soát ai được tải lên, xem hoặc xóa tệp trong các kho lưu trữ riêng tư."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Custom Claims / RBAC Check\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Kiểm tra vai trò thực sự của người dùng ở phía máy chủ/DB trước khi thực thi tác vụ nhạy cảm"
            ],
            "ans": 3,
            "exp": "\"Custom Claims / RBAC Check\" được hiểu chính xác là: Kiểm tra vai trò thực sự của người dùng ở phía máy chủ/DB trước khi thực thi tác vụ nhạy cảm."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật Auth, Storage, Edge Functions và API Key\"?",
            "opts": [
              "Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật Auth, Storage, Edge Functions và API Key\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Nhúng nhầm khóa `service_role` hoặc khóa Gemini API vào tệp JS phía trình duyệt, hoặc để Bucket chứa đề thi/hồ sơ ở chế độ Public không kiểm tra quyền.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Nhúng nhầm khóa `service_role` hoặc khóa Gemini API vào tệp JS phía trình duyệt, hoặc để Bucket chứa đề thi/hồ sơ ở chế độ Public không kiểm tra quyền."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật Auth, Storage, Edge Functions và API Key\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Frontend (Chỉ giữ anon key) → Gửi User JWT tới Edge Function → Edge Function Kiểm tra Role + Đọc Secret → Xử lý An toàn & Private Storage RLS",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Frontend (Chỉ giữ anon key) → Gửi User JWT tới Edge Function → Edge Function Kiểm tra Role + Đọc Secret → Xử lý An toàn & Private Storage RLS."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật Auth, Storage, Edge Functions và API Key\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hệ thống khóa của Supabase phân định ranh giới sống còn: Khóa `anon` (hoặc `publishable` key) là khóa công khai đặt ở trình duyệt và bị ràng buộc hoàn toàn bởi RLS; ngược lại, khóa **`service_role`** (hoặc `secret` key) là siêu khóa máy chủ **bỏ qua toàn bộ RLS (Bypasses RLS)** — tuyệt đối KHÔNG BAO GIỜ được nhúng trong HTML, JavaScript frontend, ứng dụng di động hay commit lên Git!"
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hệ thống khóa của Supabase phân định ranh giới sống còn: Khóa `anon` (hoặc `publishable` key) là khóa công khai đặt ở trình duyệt và bị ràng buộc hoàn toàn bởi RLS; ngược lại, khóa **`service_role`** (hoặc `secret` key) là siêu khóa máy chủ **bỏ qua toàn bộ RLS (Bypasses RLS)** — tuyệt đối KHÔNG BAO GIỜ được nhúng trong HTML, JavaScript frontend, ứng dụng di động hay commit lên Git!"
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật Auth, Storage, Edge Functions và API Key\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật Auth, Storage, Edge Functions và API Key\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo mật Auth, Storage, Edge Functions và API Key là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (service_role Key (Server-Only), Supabase Edge Functions), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Supabase Official Docs — API Keys & Managing Secrets in Edge Functions",
          "Supabase Official Docs — Storage Access Control"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 14. BẢO MẬT SUPABASE",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 14] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc bảo mật Supabase\"?",
          "opts": [
            "Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 53. Kiến trúc bảo mật Supabase: Bước 2 (Thực thi Hardening): Bật RLS trên 100% các bảng nằm trong schema tiếp xúc Data API (`public`), tách các bảng nội bộ hệ thống sang schema riêng không phơi qua PostgREST."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 14] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Row Level Security – RLS\"?",
          "opts": [
            "Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 54. Row Level Security – RLS: Bước 2 (Thực thi Hardening): Bật RLS trên mọi bảng và viết Policy tách bạch cho từng thao tác `SELECT`, `INSERT`, `UPDATE`, `DELETE` với đầy đủ cả `USING` và `WITH CHECK`."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 14] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"GRANT, REVOKE và kiểm soát quyền truy cập Data API\"?",
          "opts": [
            "Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 55. GRANT, REVOKE và kiểm soát quyền truy cập Data API: Bước 2 (Thực thi Hardening): Kết hợp `REVOKE` quyền ghi khỏi vai trò `anon`, giới hạn quyền cấp cột cho các trường nhạy cảm (`role`, `is_verified`, `score`) và dùng `SECURITY INVOKER` cho View."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 14] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật Auth, Storage, Edge Functions và API Key\"?",
          "opts": [
            "Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 56. Bảo mật Auth, Storage, Edge Functions và API Key: Bước 2 (Thực thi Hardening): Chỉ dùng khóa `anon` ở frontend, giữ `service_role` và khóa AI độc quyền trong Supabase Edge Function Secrets, dùng Private Storage Bucket có RLS và xác minh email + MFA cho Admin."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 14] Khi kết hợp \"PostgREST (Data API)\" và \"service_role Key (Server-Only)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (lớp dịch vụ chuyển đổi trực tiếp bảng và hàm postgresql thành restful api theo quyền jwt) vừa kiểm soát chặt (khóa đặc quyền máy chủ bỏ qua toàn bộ rls — lộ ở frontend đồng nghĩa lộ toàn quyền csdl)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 14. BẢO MẬT SUPABASE giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 15,
    "title": "CHƯƠNG 15. BẢO MẬT ỨNG DỤNG WEB",
    "desc": "Phát triển phần mềm an toàn SSDLC, quản trị rủi ro OWASP Top 10, kiểm tra đầu vào/tham số hóa truy vấn và bảo mật phiên, Cookie, CSP, CSRF.",
    "lessons": [
      {
        "id": 57,
        "title": "Bài 57. Secure Software Development",
        "simId": "iss-sim-27",
        "labModule": "devsecops",
        "domain": "web",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Secure Software Development\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Secure Software Development\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Secure Software Development Lifecycle (SSDLC — theo khung NIST SP 800-218 SSDF) tích hợp hoạt động bảo mật ngay từ khâu Phân tích yêu cầu và Thiết kế (Security by Design & Default) thay vì đợi viết xong toàn bộ phần mềm mới vá lỗi chắp vá ở cuối dự án.",
          "Chi phí sửa một lỗi thiết kế phân quyền ở giai đoạn vận hành thực tế cao gấp hàng chục lần so với việc phát hiện sớm qua Mô hình hóa mối đe dọa (Threat Modeling), quy chuẩn Secure Coding và rà soát mã nguồn đồng cấp (Peer Code Review).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Secure Software Development\" được liên kết trực tiếp với phân hệ \"devsecops\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "SSDLC / NIST SSDF",
            "vi": "Vòng đời phát triển phần mềm an toàn tích hợp kiểm soát bảo mật xuyên suốt mọi giai đoạn"
          },
          {
            "en": "Security by Design",
            "vi": "Thiết kế kiến trúc phần mềm có khả năng chống chịu lỗi và giới hạn đặc quyền ngay từ gốc"
          },
          {
            "en": "Security by Default",
            "vi": "Cấu hình mặc định khi bàn giao phần mềm luôn ở trạng thái an toàn, đóng kín nhất"
          },
          {
            "en": "Threat Modeling",
            "vi": "Phương pháp phân tích kiến trúc sớm để tìm ranh giới tin cậy, điểm yếu và đối sách phòng thủ"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Secure Software Development",
          "nodes": [
            "Yêu cầu & Threat Modeling",
            "Secure Coding & Code Review",
            "Kiểm thử Bảo mật Tự động",
            "Vận hành & Phản hồi Vá lỗi"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Secure Software Development",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Secure Software Development: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Yêu cầu & Threat Modeling"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Secure Coding & Code Review • Kiểm thử Bảo mật Tự động"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Vận hành & Phản hồi Vá lỗi"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Secure Software Development\": Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Phát triển nhanh bỏ qua mọi thiết kế phân quyền và kiểm tra dữ liệu với suy nghĩ \"đưa lên chạy trước rồi tính bảo mật sau\". Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Secure Software Development\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"devsecops\" trong System Security Lab, quan sát các tham số cấu hình của \"Secure Software Development\", đối chiếu 4 thuật ngữ cốt lõi (SSDLC / NIST SSDF, Security by Design, Security by Default, Threat Modeling) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Secure Software Development\": giả lập tình huống cấu hình lệch chuẩn (Phát triển nhanh bỏ qua mọi thiết kế phân quyền và kiểm tra dữ liệu với suy nghĩ \"đưa lên chạy ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Secure Software Development\" (Phát triển nhanh bỏ qua mọi thiết kế phân quyền và kiểm tra dữ liệu với suy nghĩ \"đưa lên chạy trước rồi tính bảo mật sau\".). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Secure Software Development.",
          "Đã áp dụng cấu hình chuẩn: Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Secure Software Development\", thuật ngữ chuyên ngành \"SSDLC / NIST SSDF\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Vòng đời phát triển phần mềm an toàn tích hợp kiểm soát bảo mật xuyên suốt mọi giai đoạn",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"SSDLC / NIST SSDF\" được định nghĩa là: Vòng đời phát triển phần mềm an toàn tích hợp kiểm soát bảo mật xuyên suốt mọi giai đoạn. Đây là khái niệm nền tảng cần nắm vững trong Secure Software Development."
          },
          {
            "q": "Khái niệm \"Security by Design\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Thiết kế kiến trúc phần mềm có khả năng chống chịu lỗi và giới hạn đặc quyền ngay từ gốc",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Security by Design\" chính là: Thiết kế kiến trúc phần mềm có khả năng chống chịu lỗi và giới hạn đặc quyền ngay từ gốc."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Secure Software Development\", thành phần hoặc khái niệm \"Security by Default\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Cấu hình mặc định khi bàn giao phần mềm luôn ở trạng thái an toàn, đóng kín nhất",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Security by Default\" mang ý nghĩa chuyên môn: Cấu hình mặc định khi bàn giao phần mềm luôn ở trạng thái an toàn, đóng kín nhất."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Threat Modeling\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Phương pháp phân tích kiến trúc sớm để tìm ranh giới tin cậy, điểm yếu và đối sách phòng thủ"
            ],
            "ans": 3,
            "exp": "\"Threat Modeling\" được hiểu chính xác là: Phương pháp phân tích kiến trúc sớm để tìm ranh giới tin cậy, điểm yếu và đối sách phòng thủ."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Secure Software Development\"?",
            "opts": [
              "Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Secure Software Development\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Phát triển nhanh bỏ qua mọi thiết kế phân quyền và kiểm tra dữ liệu với suy nghĩ \"đưa lên chạy trước rồi tính bảo mật sau\".",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Phát triển nhanh bỏ qua mọi thiết kế phân quyền và kiểm tra dữ liệu với suy nghĩ \"đưa lên chạy trước rồi tính bảo mật sau\"."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Secure Software Development\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Yêu cầu & Threat Modeling → Secure Coding & Code Review → Kiểm thử Bảo mật Tự động → Vận hành & Phản hồi Vá lỗi",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Yêu cầu & Threat Modeling → Secure Coding & Code Review → Kiểm thử Bảo mật Tự động → Vận hành & Phản hồi Vá lỗi."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Secure Software Development\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Secure Software Development Lifecycle (SSDLC — theo khung NIST SP 800-218 SSDF) tích hợp hoạt động bảo mật ngay từ khâu Phân tích yêu cầu và Thiết kế (Security by Design & Default) thay vì đợi viết xong toàn bộ phần mềm mới vá lỗi chắp vá ở cuối dự án."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Secure Software Development Lifecycle (SSDLC — theo khung NIST SP 800-218 SSDF) tích hợp hoạt động bảo mật ngay từ khâu Phân tích yêu cầu và Thiết kế (Security by Design & Default) thay vì đợi viết xong toàn bộ phần mềm mới vá lỗi chắp vá ở cuối dự án."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Secure Software Development\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Secure Software Development\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Secure Software Development là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (SSDLC / NIST SSDF, Security by Design), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-218 — Secure Software Development Framework (SSDF)",
          "OWASP SAMM (Software Assurance Maturity Model)"
        ]
      },
      {
        "id": 58,
        "title": "Bài 58. OWASP Top 10 và quản trị rủi ro ứng dụng web",
        "simId": "iss-sim-25",
        "labModule": "web_sec",
        "domain": "web",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"OWASP Top 10 và quản trị rủi ro ứng dụng web\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"OWASP Top 10 và quản trị rủi ro ứng dụng web\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "OWASP Top 10:2021 tổng hợp 10 nhóm rủi ro bảo mật ứng dụng web nghiêm trọng nhất toàn cầu: dẫn đầu là `A01 Broken Access Control` (sai phân quyền), `A02 Cryptographic Failures` (lỗi mã hóa/lộ dữ liệu nhạy cảm), `A03 Injection` (SQLi/XSS/Command Injection), `A04 Insecure Design`, `A05 Security Misconfiguration` và `A06 Vulnerable & Outdated Components`.",
          "Tiếp theo là `A07 Identification & Authentication Failures`, `A08 Software & Data Integrity Failures`, `A09 Security Logging & Monitoring Failures` và `A10 Server-Side Request Forgery (SSRF)`. Sử dụng OWASP Top 10 kết hợp chuẩn kiểm định OWASP ASVS giúp đội ngũ phát triển có danh sách kiểm tra đầy đủ, có hệ thống.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"OWASP Top 10 và quản trị rủi ro ứng dụng web\" được liên kết trực tiếp với phân hệ \"web_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "OWASP Top 10:2021",
            "vi": "Tài liệu nhận thức chuẩn quốc tế về 10 nhóm rủi ro bảo mật ứng dụng web phổ biến và nguy hiểm nhất"
          },
          {
            "en": "Security Misconfiguration (A05)",
            "vi": "Lỗi để tài khoản mặc định, bật chế độ Debug chi tiết làm lộ Stack Trace, mở CORS * hoặc thiếu Header"
          },
          {
            "en": "SSRF (Server-Side Request Forgery - A10)",
            "vi": "Lỗ hổng khi máy chủ bị lợi dụng gửi yêu cầu HTTP từ bên trong tới dịch vụ nội bộ/metadata đám mây"
          },
          {
            "en": "OWASP ASVS",
            "vi": "Tiêu chuẩn xác minh bảo mật ứng dụng cung cấp bộ tiêu chí kỹ thuật chi tiết theo 3 cấp độ"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: OWASP Top 10 và quản trị rủi ro ứng dụng web",
          "nodes": [
            "Kiểm soát Truy cập (A01)",
            "Mã hóa & Chống Injection (A02/A03)",
            "Cấu hình Chuẩn & Thư viện Sạch (A05/A06)",
            "Ghi Nhật ký & Chống SSRF (A09/A10)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — OWASP Top 10 và quản trị rủi ro ứng dụng web",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho OWASP Top 10 và quản trị rủi ro ứng dụng web: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Kiểm soát Truy cập (A01)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Mã hóa & Chống Injection (A02/A03) • Cấu hình Chuẩn & Thư viện Sạch (A05/A06)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Ghi Nhật ký & Chống SSRF (A09/A10)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"OWASP Top 10 và quản trị rủi ro ứng dụng web\": Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Chỉ chú ý chống SQL Injection mà bỏ qua `A01 Broken Access Control` và `A05 Security Misconfiguration` (để lộ trang debug/khóa cấu hình). Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"OWASP Top 10 và quản trị rủi ro ứng dụng web\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"web_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"OWASP Top 10 và quản trị rủi ro ứng dụng web\", đối chiếu 4 thuật ngữ cốt lõi (OWASP Top 10:2021, Security Misconfiguration (A05), SSRF (Server-Side Request Forgery - A10), OWASP ASVS) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"OWASP Top 10 và quản trị rủi ro ứng dụng web\": giả lập tình huống cấu hình lệch chuẩn (Chỉ chú ý chống SQL Injection mà bỏ qua `A01 Broken Access Control` và `A05 Security Misconfigu...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"OWASP Top 10 và quản trị rủi ro ứng dụng web\" (Chỉ chú ý chống SQL Injection mà bỏ qua `A01 Broken Access Control` và `A05 Security Misconfiguration` (để lộ trang debug/khóa cấu hình).). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến OWASP Top 10 và quản trị rủi ro ứng dụng web.",
          "Đã áp dụng cấu hình chuẩn: Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"OWASP Top 10 và quản trị rủi ro ứng dụng web\", thuật ngữ chuyên ngành \"OWASP Top 10:2021\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Tài liệu nhận thức chuẩn quốc tế về 10 nhóm rủi ro bảo mật ứng dụng web phổ biến và nguy hiểm nhất",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"OWASP Top 10:2021\" được định nghĩa là: Tài liệu nhận thức chuẩn quốc tế về 10 nhóm rủi ro bảo mật ứng dụng web phổ biến và nguy hiểm nhất. Đây là khái niệm nền tảng cần nắm vững trong OWASP Top 10 và quản trị rủi ro ứng dụng web."
          },
          {
            "q": "Khái niệm \"Security Misconfiguration (A05)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Lỗi để tài khoản mặc định, bật chế độ Debug chi tiết làm lộ Stack Trace, mở CORS * hoặc thiếu Header",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Security Misconfiguration (A05)\" chính là: Lỗi để tài khoản mặc định, bật chế độ Debug chi tiết làm lộ Stack Trace, mở CORS * hoặc thiếu Header."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"OWASP Top 10 và quản trị rủi ro ứng dụng web\", thành phần hoặc khái niệm \"SSRF (Server-Side Request Forgery - A10)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Lỗ hổng khi máy chủ bị lợi dụng gửi yêu cầu HTTP từ bên trong tới dịch vụ nội bộ/metadata đám mây",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"SSRF (Server-Side Request Forgery - A10)\" mang ý nghĩa chuyên môn: Lỗ hổng khi máy chủ bị lợi dụng gửi yêu cầu HTTP từ bên trong tới dịch vụ nội bộ/metadata đám mây."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"OWASP ASVS\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tiêu chuẩn xác minh bảo mật ứng dụng cung cấp bộ tiêu chí kỹ thuật chi tiết theo 3 cấp độ"
            ],
            "ans": 3,
            "exp": "\"OWASP ASVS\" được hiểu chính xác là: Tiêu chuẩn xác minh bảo mật ứng dụng cung cấp bộ tiêu chí kỹ thuật chi tiết theo 3 cấp độ."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"OWASP Top 10 và quản trị rủi ro ứng dụng web\"?",
            "opts": [
              "Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"OWASP Top 10 và quản trị rủi ro ứng dụng web\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Chỉ chú ý chống SQL Injection mà bỏ qua `A01 Broken Access Control` và `A05 Security Misconfiguration` (để lộ trang debug/khóa cấu hình).",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Chỉ chú ý chống SQL Injection mà bỏ qua `A01 Broken Access Control` và `A05 Security Misconfiguration` (để lộ trang debug/khóa cấu hình)."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"OWASP Top 10 và quản trị rủi ro ứng dụng web\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Kiểm soát Truy cập (A01) → Mã hóa & Chống Injection (A02/A03) → Cấu hình Chuẩn & Thư viện Sạch (A05/A06) → Ghi Nhật ký & Chống SSRF (A09/A10)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Kiểm soát Truy cập (A01) → Mã hóa & Chống Injection (A02/A03) → Cấu hình Chuẩn & Thư viện Sạch (A05/A06) → Ghi Nhật ký & Chống SSRF (A09/A10)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"OWASP Top 10 và quản trị rủi ro ứng dụng web\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "OWASP Top 10:2021 tổng hợp 10 nhóm rủi ro bảo mật ứng dụng web nghiêm trọng nhất toàn cầu: dẫn đầu là `A01 Broken Access Control` (sai phân quyền), `A02 Cryptographic Failures` (lỗi mã hóa/lộ dữ liệu nhạy cảm), `A03 Injection` (SQLi/XSS/Command Injection), `A04 Insecure Design`, `A05 Security Misconfiguration` và `A06 Vulnerable & Outdated Components`."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: OWASP Top 10:2021 tổng hợp 10 nhóm rủi ro bảo mật ứng dụng web nghiêm trọng nhất toàn cầu: dẫn đầu là `A01 Broken Access Control` (sai phân quyền), `A02 Cryptographic Failures` (lỗi mã hóa/lộ dữ liệu nhạy cảm), `A03 Injection` (SQLi/XSS/Command Injection), `A04 Insecure Design`, `A05 Security Misconfiguration` và `A06 Vulnerable & Outdated Components`."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"OWASP Top 10 và quản trị rủi ro ứng dụng web\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"OWASP Top 10 và quản trị rủi ro ứng dụng web\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "OWASP Top 10 và quản trị rủi ro ứng dụng web là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (OWASP Top 10:2021, Security Misconfiguration (A05)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP Top 10:2021 Official Specification",
          "OWASP Application Security Verification Standard 4.0.3"
        ]
      },
      {
        "id": 59,
        "title": "Bài 59. Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa",
        "simId": "iss-sim-25",
        "labModule": "web_sec",
        "domain": "web",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Mọi dữ liệu đến từ bên ngoài (tham số URL, biểu mẫu, JSON body, HTTP Header, tên tệp tải lên) đều phải được coi là không đáng tin cậy và đi qua Kiểm tra hợp lệ theo danh sách trắng (Allowlist Input Validation: đúng kiểu dữ liệu, độ dài, miền giá trị, định dạng chuẩn).",
          "Để triệt tiêu hoàn toàn SQL Injection, bắt buộc sử dụng Truy vấn tham số hóa / Prepared Statements (tách rời hoàn toàn cây cú pháp lệnh SQL khỏi giá trị dữ liệu tham số, tuyệt đối không nối chuỗi SQL động). Để triệt tiêu Cross-Site Scripting (XSS), bắt buộc áp dụng Mã hóa đầu ra theo ngữ cảnh (Context-Aware Output Encoding, dùng `textContent` thay vì `innerHTML` với dữ liệu người dùng).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\" được liên kết trực tiếp với phân hệ \"web_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Allowlist Input Validation",
            "vi": "Chỉ chấp nhận dữ liệu khớp chính xác kiểu, độ dài và mẫu định dạng hợp lệ đã định nghĩa trước"
          },
          {
            "en": "Parameterized Query / Prepared Statement",
            "vi": "Cơ chế biên dịch khung lệnh SQL cố định và truyền dữ liệu tách biệt hoàn toàn dưới dạng tham số"
          },
          {
            "en": "Context-Aware Output Encoding",
            "vi": "Chuyển đổi ký tự đặc biệt (<, >, &, \", ') thành thực thể an toàn trước khi đưa lên trình duyệt"
          },
          {
            "en": "DOM-based / Stored XSS Defense",
            "vi": "Phòng chống kịch bản độc hại lưu trong CSDL hoặc chèn qua thao tác DOM thiếu an toàn"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa",
          "nodes": [
            "Input → Allowlist Validation",
            "DB → Prepared Statement",
            "HTML Render → Output Encoding",
            "Chặn Đứng SQLi & XSS"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Input → Allowlist Validation"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "DB → Prepared Statement • HTML Render → Output Encoding"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Chặn Đứng SQLi & XSS"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\": Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Ghép chuỗi trực tiếp `\"SELECT * FROM users WHERE code = '\" + input + \"'\"` hoặc chèn thẳng bình luận chưa lọc của người dùng vào `element.innerHTML`. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"web_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\", đối chiếu 4 thuật ngữ cốt lõi (Allowlist Input Validation, Parameterized Query / Prepared Statement, Context-Aware Output Encoding, DOM-based / Stored XSS Defense) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\": giả lập tình huống cấu hình lệch chuẩn (Ghép chuỗi trực tiếp `\"SELECT * FROM users WHERE code = '\" + input + \"'\"` hoặc chèn thẳng bình ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\" (Ghép chuỗi trực tiếp `\"SELECT * FROM users WHERE code = '\" + input + \"'\"` hoặc chèn thẳng bình luận chưa lọc của người dùng vào `element.innerHTML`.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa.",
          "Đã áp dụng cấu hình chuẩn: Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\", thuật ngữ chuyên ngành \"Allowlist Input Validation\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Chỉ chấp nhận dữ liệu khớp chính xác kiểu, độ dài và mẫu định dạng hợp lệ đã định nghĩa trước",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Allowlist Input Validation\" được định nghĩa là: Chỉ chấp nhận dữ liệu khớp chính xác kiểu, độ dài và mẫu định dạng hợp lệ đã định nghĩa trước. Đây là khái niệm nền tảng cần nắm vững trong Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa."
          },
          {
            "q": "Khái niệm \"Parameterized Query / Prepared Statement\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cơ chế biên dịch khung lệnh SQL cố định và truyền dữ liệu tách biệt hoàn toàn dưới dạng tham số",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Parameterized Query / Prepared Statement\" chính là: Cơ chế biên dịch khung lệnh SQL cố định và truyền dữ liệu tách biệt hoàn toàn dưới dạng tham số."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\", thành phần hoặc khái niệm \"Context-Aware Output Encoding\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Chuyển đổi ký tự đặc biệt (<, >, &, \", ') thành thực thể an toàn trước khi đưa lên trình duyệt",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Context-Aware Output Encoding\" mang ý nghĩa chuyên môn: Chuyển đổi ký tự đặc biệt (<, >, &, \", ') thành thực thể an toàn trước khi đưa lên trình duyệt."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"DOM-based / Stored XSS Defense\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Phòng chống kịch bản độc hại lưu trong CSDL hoặc chèn qua thao tác DOM thiếu an toàn"
            ],
            "ans": 3,
            "exp": "\"DOM-based / Stored XSS Defense\" được hiểu chính xác là: Phòng chống kịch bản độc hại lưu trong CSDL hoặc chèn qua thao tác DOM thiếu an toàn."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\"?",
            "opts": [
              "Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Ghép chuỗi trực tiếp `\"SELECT * FROM users WHERE code = '\" + input + \"'\"` hoặc chèn thẳng bình luận chưa lọc của người dùng vào `element.innerHTML`.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Ghép chuỗi trực tiếp `\"SELECT * FROM users WHERE code = '\" + input + \"'\"` hoặc chèn thẳng bình luận chưa lọc của người dùng vào `element.innerHTML`."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Input → Allowlist Validation → DB → Prepared Statement → HTML Render → Output Encoding → Chặn Đứng SQLi & XSS",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Input → Allowlist Validation → DB → Prepared Statement → HTML Render → Output Encoding → Chặn Đứng SQLi & XSS."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Mọi dữ liệu đến từ bên ngoài (tham số URL, biểu mẫu, JSON body, HTTP Header, tên tệp tải lên) đều phải được coi là không đáng tin cậy và đi qua Kiểm tra hợp lệ theo danh sách trắng (Allowlist Input Validation: đúng kiểu dữ liệu, độ dài, miền giá trị, định dạng chuẩn)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Mọi dữ liệu đến từ bên ngoài (tham số URL, biểu mẫu, JSON body, HTTP Header, tên tệp tải lên) đều phải được coi là không đáng tin cậy và đi qua Kiểm tra hợp lệ theo danh sách trắng (Allowlist Input Validation: đúng kiểu dữ liệu, độ dài, miền giá trị, định dạng chuẩn)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Allowlist Input Validation, Parameterized Query / Prepared Statement), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP SQL Injection Prevention Cheat Sheet",
          "OWASP Cross Site Scripting Prevention Cheat Sheet"
        ]
      },
      {
        "id": 60,
        "title": "Bài 60. Bảo mật phiên đăng nhập, Cookie, CSP và CSRF",
        "simId": "iss-sim-25",
        "labModule": "web_sec",
        "domain": "web",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Cookie lưu phiên đăng nhập bắt buộc thiết lập đủ 3 cờ bảo vệ: `HttpOnly` (ngăn JavaScript đọc `document.cookie` nếu xảy ra XSS), `Secure` (chỉ gửi Cookie qua kênh mã hóa HTTPS) và `SameSite=Lax` hoặc `Strict` (hạn chế trình duyệt tự đính kèm Cookie trong các yêu cầu chéo trang giả mạo).",
          "Kết hợp bổ sung Anti-CSRF Token cho các biểu mẫu thay đổi trạng thái, thiết lập HTTP Security Headers gồm `Content-Security-Policy` (CSP — giới hạn nguồn tải script, cấm inline script không hợp lệ), `Strict-Transport-Security` (HSTS), `X-Content-Type-Options: nosniff`, `Referrer-Policy` và cấu hình `CORS` chỉ định đúng tên miền tin cậy thay vì `*`.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\" được liên kết trực tiếp với phân hệ \"web_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "HttpOnly & Secure Cookie Flags",
            "vi": "Hai thuộc tính ngăn mã JS truy cập Cookie và buộc chỉ truyền Cookie qua HTTPS"
          },
          {
            "en": "SameSite & Anti-CSRF Token",
            "vi": "Cơ chế kép ngăn chặn tấn công giả mạo yêu cầu liên trang (Cross-Site Request Forgery)"
          },
          {
            "en": "Content Security Policy (CSP)",
            "vi": "Chính sách trình duyệt kiểm soát nguồn tài nguyên hợp lệ nhằm vô hiệu hóa thực thi mã XSS"
          },
          {
            "en": "HTTP Strict Transport Security (HSTS)",
            "vi": "Header buộc trình duyệt luôn tự động kết nối tới tên miền qua HTTPS an toàn"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật phiên đăng nhập, Cookie, CSP và CSRF",
          "nodes": [
            "HTTPS + HSTS Bắt buộc",
            "Cookie (HttpOnly+Secure+SameSite)",
            "Anti-CSRF Token + CORS Hẹp",
            "CSP Chặn Script Lạ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật phiên đăng nhập, Cookie, CSP và CSRF",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật phiên đăng nhập, Cookie, CSP và CSRF: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "HTTPS + HSTS Bắt buộc"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Cookie (HttpOnly+Secure+SameSite) • Anti-CSRF Token + CORS Hẹp"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "CSP Chặn Script Lạ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\": Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Lưu token nhạy cảm không mã hóa kèm quyền cao hoặc đặt Cookie thiếu `HttpOnly`/`Secure` và mở `Access-Control-Allow-Origin: *` kèm `Allow-Credentials: true`. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"web_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\", đối chiếu 4 thuật ngữ cốt lõi (HttpOnly & Secure Cookie Flags, SameSite & Anti-CSRF Token, Content Security Policy (CSP), HTTP Strict Transport Security (HSTS)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\": giả lập tình huống cấu hình lệch chuẩn (Lưu token nhạy cảm không mã hóa kèm quyền cao hoặc đặt Cookie thiếu `HttpOnly`/`Secure` và mở `...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\" (Lưu token nhạy cảm không mã hóa kèm quyền cao hoặc đặt Cookie thiếu `HttpOnly`/`Secure` và mở `Access-Control-Allow-Origin: *` kèm `Allow-Credentials: true`.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật phiên đăng nhập, Cookie, CSP và CSRF.",
          "Đã áp dụng cấu hình chuẩn: Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\", thuật ngữ chuyên ngành \"HttpOnly & Secure Cookie Flags\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hai thuộc tính ngăn mã JS truy cập Cookie và buộc chỉ truyền Cookie qua HTTPS",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"HttpOnly & Secure Cookie Flags\" được định nghĩa là: Hai thuộc tính ngăn mã JS truy cập Cookie và buộc chỉ truyền Cookie qua HTTPS. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật phiên đăng nhập, Cookie, CSP và CSRF."
          },
          {
            "q": "Khái niệm \"SameSite & Anti-CSRF Token\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cơ chế kép ngăn chặn tấn công giả mạo yêu cầu liên trang (Cross-Site Request Forgery)",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"SameSite & Anti-CSRF Token\" chính là: Cơ chế kép ngăn chặn tấn công giả mạo yêu cầu liên trang (Cross-Site Request Forgery)."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\", thành phần hoặc khái niệm \"Content Security Policy (CSP)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Chính sách trình duyệt kiểm soát nguồn tài nguyên hợp lệ nhằm vô hiệu hóa thực thi mã XSS",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Content Security Policy (CSP)\" mang ý nghĩa chuyên môn: Chính sách trình duyệt kiểm soát nguồn tài nguyên hợp lệ nhằm vô hiệu hóa thực thi mã XSS."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"HTTP Strict Transport Security (HSTS)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Header buộc trình duyệt luôn tự động kết nối tới tên miền qua HTTPS an toàn"
            ],
            "ans": 3,
            "exp": "\"HTTP Strict Transport Security (HSTS)\" được hiểu chính xác là: Header buộc trình duyệt luôn tự động kết nối tới tên miền qua HTTPS an toàn."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\"?",
            "opts": [
              "Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Lưu token nhạy cảm không mã hóa kèm quyền cao hoặc đặt Cookie thiếu `HttpOnly`/`Secure` và mở `Access-Control-Allow-Origin: *` kèm `Allow-Credentials: true`.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Lưu token nhạy cảm không mã hóa kèm quyền cao hoặc đặt Cookie thiếu `HttpOnly`/`Secure` và mở `Access-Control-Allow-Origin: *` kèm `Allow-Credentials: true`."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "HTTPS + HSTS Bắt buộc → Cookie (HttpOnly+Secure+SameSite) → Anti-CSRF Token + CORS Hẹp → CSP Chặn Script Lạ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: HTTPS + HSTS Bắt buộc → Cookie (HttpOnly+Secure+SameSite) → Anti-CSRF Token + CORS Hẹp → CSP Chặn Script Lạ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Cookie lưu phiên đăng nhập bắt buộc thiết lập đủ 3 cờ bảo vệ: `HttpOnly` (ngăn JavaScript đọc `document.cookie` nếu xảy ra XSS), `Secure` (chỉ gửi Cookie qua kênh mã hóa HTTPS) và `SameSite=Lax` hoặc `Strict` (hạn chế trình duyệt tự đính kèm Cookie trong các yêu cầu chéo trang giả mạo)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Cookie lưu phiên đăng nhập bắt buộc thiết lập đủ 3 cờ bảo vệ: `HttpOnly` (ngăn JavaScript đọc `document.cookie` nếu xảy ra XSS), `Secure` (chỉ gửi Cookie qua kênh mã hóa HTTPS) và `SameSite=Lax` hoặc `Strict` (hạn chế trình duyệt tự đính kèm Cookie trong các yêu cầu chéo trang giả mạo)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo mật phiên đăng nhập, Cookie, CSP và CSRF là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (HttpOnly & Secure Cookie Flags, SameSite & Anti-CSRF Token), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP Session Management & CSRF Prevention Cheat Sheets",
          "MDN Content Security Policy (CSP) Reference"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 15. BẢO MẬT ỨNG DỤNG WEB",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 15] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Secure Software Development\"?",
          "opts": [
            "Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 57. Secure Software Development: Bước 2 (Thực thi Hardening): Đưa danh mục yêu cầu bảo mật (xác thực, phân quyền, mã hóa, ghi log) vào ngay tài liệu thiết kế tính năng mới trước khi viết dòng mã đầu tiên."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 15] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"OWASP Top 10 và quản trị rủi ro ứng dụng web\"?",
          "opts": [
            "Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 58. OWASP Top 10 và quản trị rủi ro ứng dụng web: Bước 2 (Thực thi Hardening): Ánh xạ toàn bộ các chức năng của ứng dụng web với 10 hạng mục OWASP Top 10 và thiết lập kiểm thử tự động cho các kiểm soát cốt lõi."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 15] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa\"?",
          "opts": [
            "Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 59. Kiểm tra dữ liệu đầu vào và truy vấn tham số hóa: Bước 2 (Thực thi Hardening): Áp dụng Schema Validation (Allowlist) ở đầu API, dùng 100% Prepared Statements cho CSDL và dùng `textContent` / Output Encoding nghiêm ngặt khi hiển thị giao diện."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 15] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật phiên đăng nhập, Cookie, CSP và CSRF\"?",
          "opts": [
            "Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 60. Bảo mật phiên đăng nhập, Cookie, CSP và CSRF: Bước 2 (Thực thi Hardening): Bật đủ cờ `HttpOnly; Secure; SameSite=Lax` cho Session Cookie, triển khai Anti-CSRF Token, cấu hình CSP chặt, bật HSTS và khóa danh sách nguồn CORS."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 15] Khi kết hợp \"SSDLC / NIST SSDF\" và \"HttpOnly & Secure Cookie Flags\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (vòng đời phát triển phần mềm an toàn tích hợp kiểm soát bảo mật xuyên suốt mọi giai đoạn) vừa kiểm soát chặt (hai thuộc tính ngăn mã js truy cập cookie và buộc chỉ truyền cookie qua https)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 15. BẢO MẬT ỨNG DỤNG WEB giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
