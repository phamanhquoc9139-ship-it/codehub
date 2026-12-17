/* Học viện CodeHub — Bảo mật Hệ thống Thông tin (ISS_CHAPTERS_P1) */
(function(g){
  g.ISS_CHAPTERS_P1 = [
  {
    "id": 1,
    "title": "CHƯƠNG 1. TỔNG QUAN VỀ BẢO MẬT HỆ THỐNG THÔNG TIN",
    "desc": "Bản chất hệ thống thông tin, kiến trúc 5 thành phần, tam giác CIA và vai trò chuyên viên bảo mật hệ thống.",
    "lessons": [
      {
        "id": 1,
        "title": "Bài 1. Khái niệm hệ thống thông tin",
        "simId": "iss-sim-01",
        "labModule": "dashboard",
        "domain": "arch",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Khái niệm hệ thống thông tin\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Khái niệm hệ thống thông tin\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hệ thống thông tin (Information System - IS) là tổ hợp tích hợp gồm Phần cứng, Phần mềm, Dữ liệu, Mạng truyền thông, Quy trình và Con người nhằm thu thập, xử lý, lưu trữ và phân phối thông tin phục vụ vận hành tổ chức.",
          "Khác với bảo mật mạng thuần túy chỉ tập trung vào đường truyền, Bảo mật hệ thống thông tin (Information Systems Security - ISS) bảo vệ toàn diện vòng đời dữ liệu từ thiết bị đầu cuối, hệ điều hành, máy chủ, CSDL, ứng dụng đến quy trình quản trị.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Khái niệm hệ thống thông tin\" được liên kết trực tiếp với phân hệ \"dashboard\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Information System (IS)",
            "vi": "Hệ thống thông tin phục vụ thu thập, xử lý, lưu trữ và phân phối dữ liệu"
          },
          {
            "en": "Information Systems Security",
            "vi": "Bảo mật hệ thống thông tin toàn diện từ hạ tầng, dữ liệu đến quy trình"
          },
          {
            "en": "Shadow IT",
            "vi": "Thiết bị, phần mềm hoặc dịch vụ đám mây đưa vào sử dụng chưa qua phê duyệt bảo mật"
          },
          {
            "en": "Security Posture",
            "vi": "Trạng thái và năng lực phòng thủ tổng thể của hệ thống thông tin"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Khái niệm hệ thống thông tin",
          "nodes": [
            "Con người & Quy trình",
            "Ứng dụng & Dữ liệu",
            "Hệ điều hành & Máy chủ",
            "Hạ tầng Mạng & Lưu trữ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Khái niệm hệ thống thông tin",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Khái niệm hệ thống thông tin: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Con người & Quy trình"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Ứng dụng & Dữ liệu • Hệ điều hành & Máy chủ"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Hạ tầng Mạng & Lưu trữ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Khái niệm hệ thống thông tin\": Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner). Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Bỏ sót thành phần phi kỹ thuật (quy trình, phân quyền con người) hoặc tài sản bóng (Shadow IT) dẫn tới lỗ hổng quản trị nghiêm trọng. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Khái niệm hệ thống thông tin\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner).",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"dashboard\" trong System Security Lab, quan sát các tham số cấu hình của \"Khái niệm hệ thống thông tin\", đối chiếu 4 thuật ngữ cốt lõi (Information System (IS), Information Systems Security, Shadow IT, Security Posture) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Khái niệm hệ thống thông tin\": giả lập tình huống cấu hình lệch chuẩn (Bỏ sót thành phần phi kỹ thuật (quy trình, phân quyền con người) hoặc tài sản bóng (Shadow IT) ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Khái niệm hệ thống thông tin\" (Bỏ sót thành phần phi kỹ thuật (quy trình, phân quyền con người) hoặc tài sản bóng (Shadow IT) dẫn tới lỗ hổng quản trị nghiêm trọng.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner).\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Khái niệm hệ thống thông tin.",
          "Đã áp dụng cấu hình chuẩn: Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner).",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Khái niệm hệ thống thông tin\", thuật ngữ chuyên ngành \"Information System (IS)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hệ thống thông tin phục vụ thu thập, xử lý, lưu trữ và phân phối dữ liệu",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Information System (IS)\" được định nghĩa là: Hệ thống thông tin phục vụ thu thập, xử lý, lưu trữ và phân phối dữ liệu. Đây là khái niệm nền tảng cần nắm vững trong Khái niệm hệ thống thông tin."
          },
          {
            "q": "Khái niệm \"Information Systems Security\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Bảo mật hệ thống thông tin toàn diện từ hạ tầng, dữ liệu đến quy trình",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Information Systems Security\" chính là: Bảo mật hệ thống thông tin toàn diện từ hạ tầng, dữ liệu đến quy trình."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Khái niệm hệ thống thông tin\", thành phần hoặc khái niệm \"Shadow IT\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Thiết bị, phần mềm hoặc dịch vụ đám mây đưa vào sử dụng chưa qua phê duyệt bảo mật",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Shadow IT\" mang ý nghĩa chuyên môn: Thiết bị, phần mềm hoặc dịch vụ đám mây đưa vào sử dụng chưa qua phê duyệt bảo mật."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Security Posture\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Trạng thái và năng lực phòng thủ tổng thể của hệ thống thông tin"
            ],
            "ans": 3,
            "exp": "\"Security Posture\" được hiểu chính xác là: Trạng thái và năng lực phòng thủ tổng thể của hệ thống thông tin."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Khái niệm hệ thống thông tin\"?",
            "opts": [
              "Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner).",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner)."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Khái niệm hệ thống thông tin\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Bỏ sót thành phần phi kỹ thuật (quy trình, phân quyền con người) hoặc tài sản bóng (Shadow IT) dẫn tới lỗ hổng quản trị nghiêm trọng.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Bỏ sót thành phần phi kỹ thuật (quy trình, phân quyền con người) hoặc tài sản bóng (Shadow IT) dẫn tới lỗ hổng quản trị nghiêm trọng."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Khái niệm hệ thống thông tin\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Con người & Quy trình → Ứng dụng & Dữ liệu → Hệ điều hành & Máy chủ → Hạ tầng Mạng & Lưu trữ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Con người & Quy trình → Ứng dụng & Dữ liệu → Hệ điều hành & Máy chủ → Hạ tầng Mạng & Lưu trữ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Khái niệm hệ thống thông tin\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hệ thống thông tin (Information System - IS) là tổ hợp tích hợp gồm Phần cứng, Phần mềm, Dữ liệu, Mạng truyền thông, Quy trình và Con người nhằm thu thập, xử lý, lưu trữ và phân phối thông tin phục vụ vận hành tổ chức."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hệ thống thông tin (Information System - IS) là tổ hợp tích hợp gồm Phần cứng, Phần mềm, Dữ liệu, Mạng truyền thông, Quy trình và Con người nhằm thu thập, xử lý, lưu trữ và phân phối thông tin phục vụ vận hành tổ chức."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Khái niệm hệ thống thông tin\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Khái niệm hệ thống thông tin\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Khái niệm hệ thống thông tin là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Information System (IS), Information Systems Security), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner).\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-12 Rev. 1 — An Introduction to Information Security",
          "ISO/IEC 27001:2022 — Information Security Management Systems"
        ]
      },
      {
        "id": 2,
        "title": "Bài 2. Kiến trúc và thành phần của hệ thống thông tin",
        "simId": "iss-sim-01",
        "labModule": "dashboard",
        "domain": "arch",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc và thành phần của hệ thống thông tin\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc và thành phần của hệ thống thông tin\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kiến trúc hệ thống thông tin hiện đại phân tách rõ các tầng: Tầng giao diện người dùng (Endpoint/Browser), Tầng cổng giao tiếp & ứng dụng (API Gateway/Web App), Tầng dữ liệu (RDBMS/Storage) và Tầng hạ tầng nền tảng (OS, Hypervisor, Cloud, AD/IAM).",
          "Mỗi ranh giới chuyển tiếp giữa hai thành phần được gọi là Ranh giới tin cậy (Trust Boundary). Mọi luồng dữ liệu đi qua Trust Boundary đều bắt buộc phải được xác thực, kiểm tra quyền và ghi nhật ký.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc và thành phần của hệ thống thông tin\" được liên kết trực tiếp với phân hệ \"dashboard\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Trust Boundary",
            "vi": "Ranh giới tin cậy nơi mức độ đặc quyền thay đổi giữa các thành phần hệ thống"
          },
          {
            "en": "Data Flow Diagram (DFD)",
            "vi": "Sơ đồ luồng dữ liệu mô tả cách thông tin di chuyển qua các tiến trình và kho lưu trữ"
          },
          {
            "en": "Attack Surface",
            "vi": "Bề mặt tấn công gồm toàn bộ điểm tiếp xúc có thể bị tác động trái phép"
          },
          {
            "en": "Single Point of Failure (SPOF)",
            "vi": "Điểm lỗi đơn lẻ khiến toàn bộ hệ thống ngừng hoạt động nếu gặp sự cố"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc và thành phần của hệ thống thông tin",
          "nodes": [
            "Trình duyệt / Máy trạm",
            "Ranh giới Tin cậy (API/Auth)",
            "Máy chủ Ứng dụng",
            "Cơ sở dữ liệu & Sao lưu"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc và thành phần của hệ thống thông tin",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc và thành phần của hệ thống thông tin: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Trình duyệt / Máy trạm"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Ranh giới Tin cậy (API/Auth) • Máy chủ Ứng dụng"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cơ sở dữ liệu & Sao lưu"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc và thành phần của hệ thống thông tin\": Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Thiếu ranh giới tin cậy rõ ràng khiến một thành phần giao diện bị lỗi có thể truy cập thẳng vào tầng lưu trữ dữ liệu cốt lõi. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc và thành phần của hệ thống thông tin\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"dashboard\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc và thành phần của hệ thống thông tin\", đối chiếu 4 thuật ngữ cốt lõi (Trust Boundary, Data Flow Diagram (DFD), Attack Surface, Single Point of Failure (SPOF)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc và thành phần của hệ thống thông tin\": giả lập tình huống cấu hình lệch chuẩn (Thiếu ranh giới tin cậy rõ ràng khiến một thành phần giao diện bị lỗi có thể truy cập thẳng vào...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc và thành phần của hệ thống thông tin\" (Thiếu ranh giới tin cậy rõ ràng khiến một thành phần giao diện bị lỗi có thể truy cập thẳng vào tầng lưu trữ dữ liệu cốt lõi.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc và thành phần của hệ thống thông tin.",
          "Đã áp dụng cấu hình chuẩn: Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc và thành phần của hệ thống thông tin\", thuật ngữ chuyên ngành \"Trust Boundary\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Ranh giới tin cậy nơi mức độ đặc quyền thay đổi giữa các thành phần hệ thống",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Trust Boundary\" được định nghĩa là: Ranh giới tin cậy nơi mức độ đặc quyền thay đổi giữa các thành phần hệ thống. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc và thành phần của hệ thống thông tin."
          },
          {
            "q": "Khái niệm \"Data Flow Diagram (DFD)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Sơ đồ luồng dữ liệu mô tả cách thông tin di chuyển qua các tiến trình và kho lưu trữ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Data Flow Diagram (DFD)\" chính là: Sơ đồ luồng dữ liệu mô tả cách thông tin di chuyển qua các tiến trình và kho lưu trữ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc và thành phần của hệ thống thông tin\", thành phần hoặc khái niệm \"Attack Surface\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bề mặt tấn công gồm toàn bộ điểm tiếp xúc có thể bị tác động trái phép",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Attack Surface\" mang ý nghĩa chuyên môn: Bề mặt tấn công gồm toàn bộ điểm tiếp xúc có thể bị tác động trái phép."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Single Point of Failure (SPOF)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Điểm lỗi đơn lẻ khiến toàn bộ hệ thống ngừng hoạt động nếu gặp sự cố"
            ],
            "ans": 3,
            "exp": "\"Single Point of Failure (SPOF)\" được hiểu chính xác là: Điểm lỗi đơn lẻ khiến toàn bộ hệ thống ngừng hoạt động nếu gặp sự cố."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc và thành phần của hệ thống thông tin\"?",
            "opts": [
              "Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc và thành phần của hệ thống thông tin\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Thiếu ranh giới tin cậy rõ ràng khiến một thành phần giao diện bị lỗi có thể truy cập thẳng vào tầng lưu trữ dữ liệu cốt lõi.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Thiếu ranh giới tin cậy rõ ràng khiến một thành phần giao diện bị lỗi có thể truy cập thẳng vào tầng lưu trữ dữ liệu cốt lõi."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc và thành phần của hệ thống thông tin\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Trình duyệt / Máy trạm → Ranh giới Tin cậy (API/Auth) → Máy chủ Ứng dụng → Cơ sở dữ liệu & Sao lưu",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Trình duyệt / Máy trạm → Ranh giới Tin cậy (API/Auth) → Máy chủ Ứng dụng → Cơ sở dữ liệu & Sao lưu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc và thành phần của hệ thống thông tin\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kiến trúc hệ thống thông tin hiện đại phân tách rõ các tầng: Tầng giao diện người dùng (Endpoint/Browser), Tầng cổng giao tiếp & ứng dụng (API Gateway/Web App), Tầng dữ liệu (RDBMS/Storage) và Tầng hạ tầng nền tảng (OS, Hypervisor, Cloud, AD/IAM)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kiến trúc hệ thống thông tin hiện đại phân tách rõ các tầng: Tầng giao diện người dùng (Endpoint/Browser), Tầng cổng giao tiếp & ứng dụng (API Gateway/Web App), Tầng dữ liệu (RDBMS/Storage) và Tầng hạ tầng nền tảng (OS, Hypervisor, Cloud, AD/IAM)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc và thành phần của hệ thống thông tin\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc và thành phần của hệ thống thông tin\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc và thành phần của hệ thống thông tin là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Trust Boundary, Data Flow Diagram (DFD)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-160 Vol. 1 Rev. 1 — Developing Cyber-Resilient Systems",
          "OWASP Threat Modeling Process Guide"
        ]
      },
      {
        "id": 3,
        "title": "Bài 3. Tính bí mật, toàn vẹn và sẵn sàng",
        "simId": "iss-sim-02",
        "labModule": "dashboard",
        "domain": "arch",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Tính bí mật, toàn vẹn và sẵn sàng\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Tính bí mật, toàn vẹn và sẵn sàng\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Bộ ba CIA Triad là thước đo nền tảng của mọi kiểm soát bảo mật hệ thống: Confidentiality (Bí mật — ngăn tiết lộ trái phép), Integrity (Toàn vẹn — chống sửa đổi trái phép, bảo đảm chính xác) và Availability (Sẵn sàng — duy trì truy cập tin cậy khi cần).",
          "Trong thiết kế hệ thống thực tế, chuyên viên bảo mật còn kết hợp thêm Tính xác thực (Authenticity) và Tính chống chối bỏ (Non-repudiation) thông qua chữ ký số và nhật ký kiểm toán bất biến.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Tính bí mật, toàn vẹn và sẵn sàng\" được liên kết trực tiếp với phân hệ \"dashboard\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Confidentiality",
            "vi": "Tính bí mật — chỉ chủ thể được cấp quyền hợp lệ mới đọc được dữ liệu"
          },
          {
            "en": "Integrity",
            "vi": "Tính toàn vẹn — dữ liệu chính xác, đầy đủ và không bị chỉnh sửa trái phép"
          },
          {
            "en": "Availability",
            "vi": "Tính sẵn sàng — hệ thống và dữ liệu luôn phục vụ kịp thời người dùng hợp pháp"
          },
          {
            "en": "Non-repudiation",
            "vi": "Tính chống chối bỏ — không thể phủ nhận hành động đã thực hiện trên hệ thống"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Tính bí mật, toàn vẹn và sẵn sàng",
          "nodes": [
            "Confidentiality (Mã hóa/IAM)",
            "Integrity (SHA-256/RLS)",
            "Availability (HA/Backup)",
            "Hệ thống Đáng tin cậy"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Tính bí mật, toàn vẹn và sẵn sàng",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Tính bí mật, toàn vẹn và sẵn sàng: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Confidentiality (Mã hóa/IAM)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Integrity (SHA-256/RLS) • Availability (HA/Backup)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Hệ thống Đáng tin cậy"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Tính bí mật, toàn vẹn và sẵn sàng\": Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tối ưu cực đoan một trụ cột mà bỏ quên hai trụ cột còn lại (ví dụ chỉ mã hóa nhưng không sao lưu gây mất hoàn toàn tính sẵn sàng). Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Tính bí mật, toàn vẹn và sẵn sàng\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"dashboard\" trong System Security Lab, quan sát các tham số cấu hình của \"Tính bí mật, toàn vẹn và sẵn sàng\", đối chiếu 4 thuật ngữ cốt lõi (Confidentiality, Integrity, Availability, Non-repudiation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Tính bí mật, toàn vẹn và sẵn sàng\": giả lập tình huống cấu hình lệch chuẩn (Tối ưu cực đoan một trụ cột mà bỏ quên hai trụ cột còn lại (ví dụ chỉ mã hóa nhưng không sao lư...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Tính bí mật, toàn vẹn và sẵn sàng\" (Tối ưu cực đoan một trụ cột mà bỏ quên hai trụ cột còn lại (ví dụ chỉ mã hóa nhưng không sao lưu gây mất hoàn toàn tính sẵn sàng).). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Tính bí mật, toàn vẹn và sẵn sàng.",
          "Đã áp dụng cấu hình chuẩn: Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Tính bí mật, toàn vẹn và sẵn sàng\", thuật ngữ chuyên ngành \"Confidentiality\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Tính bí mật — chỉ chủ thể được cấp quyền hợp lệ mới đọc được dữ liệu",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Confidentiality\" được định nghĩa là: Tính bí mật — chỉ chủ thể được cấp quyền hợp lệ mới đọc được dữ liệu. Đây là khái niệm nền tảng cần nắm vững trong Tính bí mật, toàn vẹn và sẵn sàng."
          },
          {
            "q": "Khái niệm \"Integrity\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tính toàn vẹn — dữ liệu chính xác, đầy đủ và không bị chỉnh sửa trái phép",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Integrity\" chính là: Tính toàn vẹn — dữ liệu chính xác, đầy đủ và không bị chỉnh sửa trái phép."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Tính bí mật, toàn vẹn và sẵn sàng\", thành phần hoặc khái niệm \"Availability\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tính sẵn sàng — hệ thống và dữ liệu luôn phục vụ kịp thời người dùng hợp pháp",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Availability\" mang ý nghĩa chuyên môn: Tính sẵn sàng — hệ thống và dữ liệu luôn phục vụ kịp thời người dùng hợp pháp."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Non-repudiation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tính chống chối bỏ — không thể phủ nhận hành động đã thực hiện trên hệ thống"
            ],
            "ans": 3,
            "exp": "\"Non-repudiation\" được hiểu chính xác là: Tính chống chối bỏ — không thể phủ nhận hành động đã thực hiện trên hệ thống."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Tính bí mật, toàn vẹn và sẵn sàng\"?",
            "opts": [
              "Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Tính bí mật, toàn vẹn và sẵn sàng\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tối ưu cực đoan một trụ cột mà bỏ quên hai trụ cột còn lại (ví dụ chỉ mã hóa nhưng không sao lưu gây mất hoàn toàn tính sẵn sàng).",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tối ưu cực đoan một trụ cột mà bỏ quên hai trụ cột còn lại (ví dụ chỉ mã hóa nhưng không sao lưu gây mất hoàn toàn tính sẵn sàng)."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Tính bí mật, toàn vẹn và sẵn sàng\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Confidentiality (Mã hóa/IAM) → Integrity (SHA-256/RLS) → Availability (HA/Backup) → Hệ thống Đáng tin cậy",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Confidentiality (Mã hóa/IAM) → Integrity (SHA-256/RLS) → Availability (HA/Backup) → Hệ thống Đáng tin cậy."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Tính bí mật, toàn vẹn và sẵn sàng\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Bộ ba CIA Triad là thước đo nền tảng của mọi kiểm soát bảo mật hệ thống: Confidentiality (Bí mật — ngăn tiết lộ trái phép), Integrity (Toàn vẹn — chống sửa đổi trái phép, bảo đảm chính xác) và Availability (Sẵn sàng — duy trì truy cập tin cậy khi cần)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Bộ ba CIA Triad là thước đo nền tảng của mọi kiểm soát bảo mật hệ thống: Confidentiality (Bí mật — ngăn tiết lộ trái phép), Integrity (Toàn vẹn — chống sửa đổi trái phép, bảo đảm chính xác) và Availability (Sẵn sàng — duy trì truy cập tin cậy khi cần)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Tính bí mật, toàn vẹn và sẵn sàng\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Tính bí mật, toàn vẹn và sẵn sàng\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Tính bí mật, toàn vẹn và sẵn sàng là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Confidentiality, Integrity), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "FIPS PUB 199 — Standards for Security Categorization",
          "ISO/IEC 27002:2022 — Information Security Controls"
        ]
      },
      {
        "id": 4,
        "title": "Bài 4. Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống",
        "simId": "iss-sim-30",
        "labModule": "audit",
        "domain": "policy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Chuyên viên bảo mật hệ thống (System Security Engineer / Information Security Officer) chịu trách nhiệm thiết lập chuẩn cấu hình an toàn (Security Baseline), quản trị IAM, rà soát quyền định kỳ, quản lý bản vá, giám sát kiểm toán và phối hợp ứng phó sự cố.",
          "Nguyên tắc Phân tách nhiệm vụ (Separation of Duties - SoD) đòi hỏi tách bạch giữa người vận hành cấu hình hệ thống, người phê duyệt quyền truy cập và người kiểm toán độc lập nhằm ngăn ngừa xung đột lợi ích và rủi ro nội gián.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Separation of Duties (SoD)",
            "vi": "Phân tách nhiệm vụ để không một cá nhân nào tự thực hiện trọn vẹn quy trình nhạy cảm"
          },
          {
            "en": "Security Baseline",
            "vi": "Bộ cấu hình bảo mật tối thiểu bắt buộc áp dụng trước khi đưa hệ thống vào vận hành"
          },
          {
            "en": "RACI Matrix",
            "vi": "Ma trận phân định người Thực hiện, Chịu trách nhiệm, Tham vấn và Được thông báo"
          },
          {
            "en": "Insider Threat",
            "vi": "Rủi ro mất an toàn phát sinh từ tài khoản hoặc nhân sự bên trong tổ chức"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống",
          "nodes": [
            "Thiết lập Baseline",
            "Vận hành & Phân quyền",
            "Kiểm toán Độc lập (SoD)",
            "Cải tiến Liên tục"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Thiết lập Baseline"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Vận hành & Phân quyền • Kiểm toán Độc lập (SoD)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cải tiến Liên tục"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\": Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Một cá nhân nắm giữ toàn bộ quyền phát triển, triển khai sản xuất, quản trị CSDL và xóa nhật ký kiểm toán mà không có cơ chế giám sát chéo. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\", đối chiếu 4 thuật ngữ cốt lõi (Separation of Duties (SoD), Security Baseline, RACI Matrix, Insider Threat) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\": giả lập tình huống cấu hình lệch chuẩn (Một cá nhân nắm giữ toàn bộ quyền phát triển, triển khai sản xuất, quản trị CSDL và xóa nhật ký...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\" (Một cá nhân nắm giữ toàn bộ quyền phát triển, triển khai sản xuất, quản trị CSDL và xóa nhật ký kiểm toán mà không có cơ chế giám sát chéo.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\", thuật ngữ chuyên ngành \"Separation of Duties (SoD)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Phân tách nhiệm vụ để không một cá nhân nào tự thực hiện trọn vẹn quy trình nhạy cảm",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Separation of Duties (SoD)\" được định nghĩa là: Phân tách nhiệm vụ để không một cá nhân nào tự thực hiện trọn vẹn quy trình nhạy cảm. Đây là khái niệm nền tảng cần nắm vững trong Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống."
          },
          {
            "q": "Khái niệm \"Security Baseline\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Bộ cấu hình bảo mật tối thiểu bắt buộc áp dụng trước khi đưa hệ thống vào vận hành",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Security Baseline\" chính là: Bộ cấu hình bảo mật tối thiểu bắt buộc áp dụng trước khi đưa hệ thống vào vận hành."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\", thành phần hoặc khái niệm \"RACI Matrix\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Ma trận phân định người Thực hiện, Chịu trách nhiệm, Tham vấn và Được thông báo",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"RACI Matrix\" mang ý nghĩa chuyên môn: Ma trận phân định người Thực hiện, Chịu trách nhiệm, Tham vấn và Được thông báo."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Insider Threat\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Rủi ro mất an toàn phát sinh từ tài khoản hoặc nhân sự bên trong tổ chức"
            ],
            "ans": 3,
            "exp": "\"Insider Threat\" được hiểu chính xác là: Rủi ro mất an toàn phát sinh từ tài khoản hoặc nhân sự bên trong tổ chức."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\"?",
            "opts": [
              "Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Một cá nhân nắm giữ toàn bộ quyền phát triển, triển khai sản xuất, quản trị CSDL và xóa nhật ký kiểm toán mà không có cơ chế giám sát chéo.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Một cá nhân nắm giữ toàn bộ quyền phát triển, triển khai sản xuất, quản trị CSDL và xóa nhật ký kiểm toán mà không có cơ chế giám sát chéo."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Thiết lập Baseline → Vận hành & Phân quyền → Kiểm toán Độc lập (SoD) → Cải tiến Liên tục",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Thiết lập Baseline → Vận hành & Phân quyền → Kiểm toán Độc lập (SoD) → Cải tiến Liên tục."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Chuyên viên bảo mật hệ thống (System Security Engineer / Information Security Officer) chịu trách nhiệm thiết lập chuẩn cấu hình an toàn (Security Baseline), quản trị IAM, rà soát quyền định kỳ, quản lý bản vá, giám sát kiểm toán và phối hợp ứng phó sự cố."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Chuyên viên bảo mật hệ thống (System Security Engineer / Information Security Officer) chịu trách nhiệm thiết lập chuẩn cấu hình an toàn (Security Baseline), quản trị IAM, rà soát quyền định kỳ, quản lý bản vá, giám sát kiểm toán và phối hợp ứng phó sự cố."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Separation of Duties (SoD), Security Baseline), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-181 Rev. 1 — NICE Workforce Framework for Cybersecurity",
          "Luật An toàn thông tin mạng số 86/2015/QH13"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 1. TỔNG QUAN VỀ BẢO MẬT HỆ THỐNG THÔNG TIN",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 1] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Khái niệm hệ thống thông tin\"?",
          "opts": [
            "Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner).",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 1. Khái niệm hệ thống thông tin: Bước 2 (Thực thi Hardening): Lập danh mục đầy đủ 6 thành phần HTTT (Hardware, Software, Data, Network, Process, People) và gắn nhãn chủ sở hữu tài sản (Asset Owner)."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 1] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc và thành phần của hệ thống thông tin\"?",
          "opts": [
            "Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 2. Kiến trúc và thành phần của hệ thống thông tin: Bước 2 (Thực thi Hardening): Vẽ sơ đồ luồng dữ liệu (Data Flow Diagram - DFD) xác định rõ mọi Trust Boundary giữa trình duyệt, API máy chủ và cơ sở dữ liệu."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 1] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Tính bí mật, toàn vẹn và sẵn sàng\"?",
          "opts": [
            "Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 3. Tính bí mật, toàn vẹn và sẵn sàng: Bước 2 (Thực thi Hardening): Áp dụng mã hóa AES-256/TLS 1.3 cho Confidentiality, hàm băm SHA-256 & kiểm soát phiên bản cho Integrity, và dự phòng HA + Backup 3-2-1 cho Availability."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 1] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống\"?",
          "opts": [
            "Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 4. Vai trò và trách nhiệm của chuyên viên bảo mật hệ thống: Bước 2 (Thực thi Hardening): Thiết lập ma trận trách nhiệm RACI cho công tác quản trị tài khoản, vá lỗi, sao lưu và kiểm toán định kỳ hàng tháng."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 1] Khi kết hợp \"Information System (IS)\" và \"Separation of Duties (SoD)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (hệ thống thông tin phục vụ thu thập, xử lý, lưu trữ và phân phối dữ liệu) vừa kiểm soát chặt (phân tách nhiệm vụ để không một cá nhân nào tự thực hiện trọn vẹn quy trình nhạy cảm)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 1. TỔNG QUAN VỀ BẢO MẬT HỆ THỐNG THÔNG TIN giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 2,
    "title": "CHƯƠNG 2. KIẾN TRÚC HỆ THỐNG THÔNG TIN AN TOÀN",
    "desc": "Kiến trúc Client–Server, mô hình ứng dụng 3 lớp, chiến lược Phòng thủ nhiều lớp và kiến trúc Zero Trust.",
    "lessons": [
      {
        "id": 5,
        "title": "Bài 5. Kiến trúc Client – Server",
        "simId": "iss-sim-01",
        "labModule": "api_sec",
        "domain": "arch",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc Client – Server\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc Client – Server\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trong kiến trúc Client–Server, máy khách (trình duyệt, ứng dụng di động, máy trạm) luôn nằm ngoài vùng kiểm soát tin cậy của máy chủ. Người dùng có thể chỉnh sửa mọi mã HTML/JS, tham số URL, Header hoặc Cookie phía Client.",
          "Nguyên tắc vàng của bảo mật hệ thống là Không bao giờ tin tưởng dữ liệu hay kiểm tra quyền chỉ ở phía Client (Never Trust the Client). Toàn bộ xác thực, phân quyền và kiểm tra nghiệp vụ bắt buộc thực thi tại Server.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc Client – Server\" được liên kết trực tiếp với phân hệ \"api_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Client-Side Validation",
            "vi": "Kiểm tra sơ bộ phía máy khách nhằm hỗ trợ trải nghiệm, không có giá trị bảo mật"
          },
          {
            "en": "Server-Side Enforcement",
            "vi": "Thực thi bắt buộc xác thực, phân quyền và kiểm tra hợp lệ ở phía máy chủ"
          },
          {
            "en": "Stateless Protocol",
            "vi": "Giao thức phi trạng thái xử lý từng yêu cầu độc lập kèm thông tin xác thực"
          },
          {
            "en": "Mutual TLS (mTLS)",
            "vi": "Xác thực chứng chỉ số hai chiều giữa cả máy khách và máy chủ dịch vụ"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc Client – Server",
          "nodes": [
            "Client (Không tin cậy)",
            "Kênh TLS 1.3",
            "Server Validation & AuthZ",
            "Tài nguyên Được bảo vệ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc Client – Server",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc Client – Server: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Client (Không tin cậy)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kênh TLS 1.3 • Server Validation & AuthZ"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Tài nguyên Được bảo vệ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc Client – Server\": Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Chỉ ẩn nút quản trị bằng CSS/JS phía trình duyệt hoặc nhúng khóa đặc quyền trực tiếp trong mã nguồn giao diện. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc Client – Server\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"api_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc Client – Server\", đối chiếu 4 thuật ngữ cốt lõi (Client-Side Validation, Server-Side Enforcement, Stateless Protocol, Mutual TLS (mTLS)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc Client – Server\": giả lập tình huống cấu hình lệch chuẩn (Chỉ ẩn nút quản trị bằng CSS/JS phía trình duyệt hoặc nhúng khóa đặc quyền trực tiếp trong mã n...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc Client – Server\" (Chỉ ẩn nút quản trị bằng CSS/JS phía trình duyệt hoặc nhúng khóa đặc quyền trực tiếp trong mã nguồn giao diện.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc Client – Server.",
          "Đã áp dụng cấu hình chuẩn: Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc Client – Server\", thuật ngữ chuyên ngành \"Client-Side Validation\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Kiểm tra sơ bộ phía máy khách nhằm hỗ trợ trải nghiệm, không có giá trị bảo mật",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Client-Side Validation\" được định nghĩa là: Kiểm tra sơ bộ phía máy khách nhằm hỗ trợ trải nghiệm, không có giá trị bảo mật. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc Client – Server."
          },
          {
            "q": "Khái niệm \"Server-Side Enforcement\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Thực thi bắt buộc xác thực, phân quyền và kiểm tra hợp lệ ở phía máy chủ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Server-Side Enforcement\" chính là: Thực thi bắt buộc xác thực, phân quyền và kiểm tra hợp lệ ở phía máy chủ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc Client – Server\", thành phần hoặc khái niệm \"Stateless Protocol\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Giao thức phi trạng thái xử lý từng yêu cầu độc lập kèm thông tin xác thực",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Stateless Protocol\" mang ý nghĩa chuyên môn: Giao thức phi trạng thái xử lý từng yêu cầu độc lập kèm thông tin xác thực."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Mutual TLS (mTLS)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Xác thực chứng chỉ số hai chiều giữa cả máy khách và máy chủ dịch vụ"
            ],
            "ans": 3,
            "exp": "\"Mutual TLS (mTLS)\" được hiểu chính xác là: Xác thực chứng chỉ số hai chiều giữa cả máy khách và máy chủ dịch vụ."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc Client – Server\"?",
            "opts": [
              "Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc Client – Server\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Chỉ ẩn nút quản trị bằng CSS/JS phía trình duyệt hoặc nhúng khóa đặc quyền trực tiếp trong mã nguồn giao diện.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Chỉ ẩn nút quản trị bằng CSS/JS phía trình duyệt hoặc nhúng khóa đặc quyền trực tiếp trong mã nguồn giao diện."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc Client – Server\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Client (Không tin cậy) → Kênh TLS 1.3 → Server Validation & AuthZ → Tài nguyên Được bảo vệ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Client (Không tin cậy) → Kênh TLS 1.3 → Server Validation & AuthZ → Tài nguyên Được bảo vệ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc Client – Server\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trong kiến trúc Client–Server, máy khách (trình duyệt, ứng dụng di động, máy trạm) luôn nằm ngoài vùng kiểm soát tin cậy của máy chủ. Người dùng có thể chỉnh sửa mọi mã HTML/JS, tham số URL, Header hoặc Cookie phía Client."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trong kiến trúc Client–Server, máy khách (trình duyệt, ứng dụng di động, máy trạm) luôn nằm ngoài vùng kiểm soát tin cậy của máy chủ. Người dùng có thể chỉnh sửa mọi mã HTML/JS, tham số URL, Header hoặc Cookie phía Client."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc Client – Server\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc Client – Server\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc Client – Server là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Client-Side Validation, Server-Side Enforcement), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP Application Security Verification Standard (ASVS 4.0)",
          "MDN Web Security Guidelines"
        ]
      },
      {
        "id": 6,
        "title": "Bài 6. Kiến trúc ứng dụng ba lớp",
        "simId": "iss-sim-01",
        "labModule": "network",
        "domain": "arch",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc ứng dụng ba lớp\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc ứng dụng ba lớp\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kiến trúc 3 lớp (Three-Tier Architecture) tách biệt hệ thống thành: Lớp Trình diễn (Presentation Tier / Web Frontend tại DMZ), Lớp Nghiệp vụ (Application/API Tier tại mạng ứng dụng) và Lớp Dữ liệu (Data Tier / Database tại vùng mạng nội bộ cô lập).",
          "Việc cô lập từng lớp trên các phân đoạn mạng riêng cho phép tường lửa chặn hoàn toàn mọi kết nối trực tiếp từ Internet vào Cơ sở dữ liệu — chỉ Lớp Nghiệp vụ mới được phép mở kết nối tới cổng CSDL.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc ứng dụng ba lớp\" được liên kết trực tiếp với phân hệ \"network\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Presentation Tier",
            "vi": "Lớp trình diễn tiếp nhận tương tác người dùng và phân phối giao diện"
          },
          {
            "en": "Application Tier",
            "vi": "Lớp xử lý logic nghiệp vụ, xác thực và điều phối truy vấn"
          },
          {
            "en": "Data Tier",
            "vi": "Lớp quản trị cơ sở dữ liệu và lưu trữ bền vững trong vùng mạng cô lập"
          },
          {
            "en": "Reverse Proxy",
            "vi": "Máy chủ trung gian tiếp nhận yêu cầu Internet, lọc bảo mật rồi chuyển tiếp vào lớp trong"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc ứng dụng ba lớp",
          "nodes": [
            "Internet → Reverse Proxy (DMZ)",
            "Application Tier (App VLAN)",
            "Firewall Nội bộ",
            "Data Tier (Private DB VLAN)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc ứng dụng ba lớp",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc ứng dụng ba lớp: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Internet → Reverse Proxy (DMZ)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Application Tier (App VLAN) • Firewall Nội bộ"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Data Tier (Private DB VLAN)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc ứng dụng ba lớp\": Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Gộp chung Web Server và Database Server trên một máy mở cổng trực tiếp ra Internet khiến lỗi ứng dụng web làm lộ ngay toàn bộ CSDL. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc ứng dụng ba lớp\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"network\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc ứng dụng ba lớp\", đối chiếu 4 thuật ngữ cốt lõi (Presentation Tier, Application Tier, Data Tier, Reverse Proxy) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc ứng dụng ba lớp\": giả lập tình huống cấu hình lệch chuẩn (Gộp chung Web Server và Database Server trên một máy mở cổng trực tiếp ra Internet khiến lỗi ứn...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc ứng dụng ba lớp\" (Gộp chung Web Server và Database Server trên một máy mở cổng trực tiếp ra Internet khiến lỗi ứng dụng web làm lộ ngay toàn bộ CSDL.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc ứng dụng ba lớp.",
          "Đã áp dụng cấu hình chuẩn: Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc ứng dụng ba lớp\", thuật ngữ chuyên ngành \"Presentation Tier\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Lớp trình diễn tiếp nhận tương tác người dùng và phân phối giao diện",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Presentation Tier\" được định nghĩa là: Lớp trình diễn tiếp nhận tương tác người dùng và phân phối giao diện. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc ứng dụng ba lớp."
          },
          {
            "q": "Khái niệm \"Application Tier\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Lớp xử lý logic nghiệp vụ, xác thực và điều phối truy vấn",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Application Tier\" chính là: Lớp xử lý logic nghiệp vụ, xác thực và điều phối truy vấn."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc ứng dụng ba lớp\", thành phần hoặc khái niệm \"Data Tier\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Lớp quản trị cơ sở dữ liệu và lưu trữ bền vững trong vùng mạng cô lập",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Data Tier\" mang ý nghĩa chuyên môn: Lớp quản trị cơ sở dữ liệu và lưu trữ bền vững trong vùng mạng cô lập."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Reverse Proxy\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Máy chủ trung gian tiếp nhận yêu cầu Internet, lọc bảo mật rồi chuyển tiếp vào lớp trong"
            ],
            "ans": 3,
            "exp": "\"Reverse Proxy\" được hiểu chính xác là: Máy chủ trung gian tiếp nhận yêu cầu Internet, lọc bảo mật rồi chuyển tiếp vào lớp trong."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc ứng dụng ba lớp\"?",
            "opts": [
              "Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc ứng dụng ba lớp\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Gộp chung Web Server và Database Server trên một máy mở cổng trực tiếp ra Internet khiến lỗi ứng dụng web làm lộ ngay toàn bộ CSDL.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Gộp chung Web Server và Database Server trên một máy mở cổng trực tiếp ra Internet khiến lỗi ứng dụng web làm lộ ngay toàn bộ CSDL."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc ứng dụng ba lớp\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Internet → Reverse Proxy (DMZ) → Application Tier (App VLAN) → Firewall Nội bộ → Data Tier (Private DB VLAN)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Internet → Reverse Proxy (DMZ) → Application Tier (App VLAN) → Firewall Nội bộ → Data Tier (Private DB VLAN)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc ứng dụng ba lớp\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kiến trúc 3 lớp (Three-Tier Architecture) tách biệt hệ thống thành: Lớp Trình diễn (Presentation Tier / Web Frontend tại DMZ), Lớp Nghiệp vụ (Application/API Tier tại mạng ứng dụng) và Lớp Dữ liệu (Data Tier / Database tại vùng mạng nội bộ cô lập)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kiến trúc 3 lớp (Three-Tier Architecture) tách biệt hệ thống thành: Lớp Trình diễn (Presentation Tier / Web Frontend tại DMZ), Lớp Nghiệp vụ (Application/API Tier tại mạng ứng dụng) và Lớp Dữ liệu (Data Tier / Database tại vùng mạng nội bộ cô lập)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc ứng dụng ba lớp\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc ứng dụng ba lớp\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc ứng dụng ba lớp là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Presentation Tier, Application Tier), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-53 Rev. 5 — SC-7 Boundary Protection",
          "CIS Controls v8.1 — Control 12 Network Infrastructure Management"
        ]
      },
      {
        "id": 7,
        "title": "Bài 7. Phòng thủ nhiều lớp – Defense in Depth",
        "simId": "iss-sim-03",
        "labModule": "dashboard",
        "domain": "arch",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Phòng thủ nhiều lớp – Defense in Depth\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Phòng thủ nhiều lớp – Defense in Depth\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Defense in Depth (Phòng thủ chiều sâu / nhiều lớp) xây dựng chuỗi kiểm soát bảo mật độc lập xếp chồng từ ngoài vào trong: Chính sách & Con người → Vật lý → Mạng biên → Hệ điều hành → Ứng dụng → Dữ liệu & Sao lưu.",
          "Khi một lớp kiểm soát gặp sự cố hoặc cấu hình sót (ví dụ tường lửa mở cổng 443 hợp lệ), các lớp tiếp theo (WAF, xác thực MFA, RBAC, RLS trên CSDL và mã hóa AES-256) vẫn ngăn chặn hiệu quả hành vi xâm phạm dữ liệu.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Phòng thủ nhiều lớp – Defense in Depth\" được liên kết trực tiếp với phân hệ \"dashboard\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Defense in Depth",
            "vi": "Chiến lược bố trí nhiều lớp kiểm soát bảo mật độc lập hỗ trợ lẫn nhau"
          },
          {
            "en": "Compensating Control",
            "vi": "Biện pháp kiểm soát bù đắp thay thế khi kiểm soát chính chưa thể áp dụng ngay"
          },
          {
            "en": "Lateral Movement",
            "vi": "Hành vi di chuyển ngang từ một máy bị xâm nhập sang các máy chủ nội bộ khác"
          },
          {
            "en": "Blast Radius",
            "vi": "Phạm vi thiệt hại tối đa khi một thành phần trong hệ thống gặp sự cố bảo mật"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Phòng thủ nhiều lớp – Defense in Depth",
          "nodes": [
            "Lớp Mạng & Firewall",
            "Lớp Hệ điều hành & IAM",
            "Lớp Ứng dụng & API",
            "Lớp Dữ liệu, RLS & Backup"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Phòng thủ nhiều lớp – Defense in Depth",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Phòng thủ nhiều lớp – Defense in Depth: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Lớp Mạng & Firewall"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Lớp Hệ điều hành & IAM • Lớp Ứng dụng & API"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Lớp Dữ liệu, RLS & Backup"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Phòng thủ nhiều lớp – Defense in Depth\": Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Phụ thuộc duy nhất vào tường lửa biên (mô hình vỏ cứng ruột mềm) nên khi một tài khoản nội bộ bị chiếm quyền sẽ di chuyển ngang tự do. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Phòng thủ nhiều lớp – Defense in Depth\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"dashboard\" trong System Security Lab, quan sát các tham số cấu hình của \"Phòng thủ nhiều lớp – Defense in Depth\", đối chiếu 4 thuật ngữ cốt lõi (Defense in Depth, Compensating Control, Lateral Movement, Blast Radius) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Phòng thủ nhiều lớp – Defense in Depth\": giả lập tình huống cấu hình lệch chuẩn (Phụ thuộc duy nhất vào tường lửa biên (mô hình vỏ cứng ruột mềm) nên khi một tài khoản nội bộ b...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Phòng thủ nhiều lớp – Defense in Depth\" (Phụ thuộc duy nhất vào tường lửa biên (mô hình vỏ cứng ruột mềm) nên khi một tài khoản nội bộ bị chiếm quyền sẽ di chuyển ngang tự do.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Phòng thủ nhiều lớp – Defense in Depth.",
          "Đã áp dụng cấu hình chuẩn: Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Phòng thủ nhiều lớp – Defense in Depth\", thuật ngữ chuyên ngành \"Defense in Depth\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Chiến lược bố trí nhiều lớp kiểm soát bảo mật độc lập hỗ trợ lẫn nhau",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Defense in Depth\" được định nghĩa là: Chiến lược bố trí nhiều lớp kiểm soát bảo mật độc lập hỗ trợ lẫn nhau. Đây là khái niệm nền tảng cần nắm vững trong Phòng thủ nhiều lớp – Defense in Depth."
          },
          {
            "q": "Khái niệm \"Compensating Control\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Biện pháp kiểm soát bù đắp thay thế khi kiểm soát chính chưa thể áp dụng ngay",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Compensating Control\" chính là: Biện pháp kiểm soát bù đắp thay thế khi kiểm soát chính chưa thể áp dụng ngay."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Phòng thủ nhiều lớp – Defense in Depth\", thành phần hoặc khái niệm \"Lateral Movement\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Hành vi di chuyển ngang từ một máy bị xâm nhập sang các máy chủ nội bộ khác",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Lateral Movement\" mang ý nghĩa chuyên môn: Hành vi di chuyển ngang từ một máy bị xâm nhập sang các máy chủ nội bộ khác."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Blast Radius\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Phạm vi thiệt hại tối đa khi một thành phần trong hệ thống gặp sự cố bảo mật"
            ],
            "ans": 3,
            "exp": "\"Blast Radius\" được hiểu chính xác là: Phạm vi thiệt hại tối đa khi một thành phần trong hệ thống gặp sự cố bảo mật."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Phòng thủ nhiều lớp – Defense in Depth\"?",
            "opts": [
              "Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Phòng thủ nhiều lớp – Defense in Depth\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Phụ thuộc duy nhất vào tường lửa biên (mô hình vỏ cứng ruột mềm) nên khi một tài khoản nội bộ bị chiếm quyền sẽ di chuyển ngang tự do.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Phụ thuộc duy nhất vào tường lửa biên (mô hình vỏ cứng ruột mềm) nên khi một tài khoản nội bộ bị chiếm quyền sẽ di chuyển ngang tự do."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Phòng thủ nhiều lớp – Defense in Depth\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Lớp Mạng & Firewall → Lớp Hệ điều hành & IAM → Lớp Ứng dụng & API → Lớp Dữ liệu, RLS & Backup",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Lớp Mạng & Firewall → Lớp Hệ điều hành & IAM → Lớp Ứng dụng & API → Lớp Dữ liệu, RLS & Backup."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Phòng thủ nhiều lớp – Defense in Depth\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Defense in Depth (Phòng thủ chiều sâu / nhiều lớp) xây dựng chuỗi kiểm soát bảo mật độc lập xếp chồng từ ngoài vào trong: Chính sách & Con người → Vật lý → Mạng biên → Hệ điều hành → Ứng dụng → Dữ liệu & Sao lưu."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Defense in Depth (Phòng thủ chiều sâu / nhiều lớp) xây dựng chuỗi kiểm soát bảo mật độc lập xếp chồng từ ngoài vào trong: Chính sách & Con người → Vật lý → Mạng biên → Hệ điều hành → Ứng dụng → Dữ liệu & Sao lưu."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Phòng thủ nhiều lớp – Defense in Depth\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Phòng thủ nhiều lớp – Defense in Depth\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Phòng thủ nhiều lớp – Defense in Depth là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Defense in Depth, Compensating Control), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CISA Defense-in-Depth Architecture Guidance",
          "NIST SP 800-53 Rev. 5 — Security and Privacy Controls"
        ]
      },
      {
        "id": 8,
        "title": "Bài 8. Kiến trúc Zero Trust",
        "simId": "iss-sim-04",
        "labModule": "iam",
        "domain": "arch",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc Zero Trust\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc Zero Trust\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Zero Trust Architecture (NIST SP 800-207) xóa bỏ tư duy \"mạng nội bộ mặc nhiên an toàn\", tuân thủ phương châm \"Never Trust, Always Verify\" (Không bao giờ tin cậy ngầm định, luôn xác minh liên tục).",
          "Mọi yêu cầu truy cập tài nguyên đều được Policy Engine và Policy Enforcement Point (PEP) đánh giá động dựa trên: Danh tính người dùng, MFA, Độ tuân thủ thiết bị (Device Posture), Ngữ cảnh vị trí/thời gian và Quyền tối thiểu theo từng phiên.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc Zero Trust\" được liên kết trực tiếp với phân hệ \"iam\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Zero Trust Architecture (ZTA)",
            "vi": "Kiến trúc bảo mật xác minh tường minh mọi yêu cầu bất kể vị trí mạng"
          },
          {
            "en": "Policy Engine (PE)",
            "vi": "Bộ máy ra quyết định cấp, từ chối hoặc thu hồi quyền truy cập dựa trên chính sách động"
          },
          {
            "en": "Policy Enforcement Point (PEP)",
            "vi": "Điểm thực thi kết nối và chặn/mở luồng truy cập tới tài nguyên theo lệnh của PE"
          },
          {
            "en": "Micro-segmentation",
            "vi": "Phân đoạn vi mô cô lập chi tiết tới từng nhóm dịch vụ hoặc khối lượng công việc"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc Zero Trust",
          "nodes": [
            "Chủ thể & Thiết bị",
            "Policy Enforcement Point",
            "Policy Engine (IAM + Ngữ cảnh)",
            "Tài nguyên Tối thiểu theo Phiên"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc Zero Trust",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc Zero Trust: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Chủ thể & Thiết bị"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Policy Enforcement Point • Policy Engine (IAM + Ngữ cảnh)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Tài nguyên Tối thiểu theo Phiên"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc Zero Trust\": Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cấp VPN toàn mạng cho phép thiết bị cá nhân chưa vá lỗi truy cập không giới hạn tới mọi máy chủ nội bộ. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc Zero Trust\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"iam\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc Zero Trust\", đối chiếu 4 thuật ngữ cốt lõi (Zero Trust Architecture (ZTA), Policy Engine (PE), Policy Enforcement Point (PEP), Micro-segmentation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc Zero Trust\": giả lập tình huống cấu hình lệch chuẩn (Cấp VPN toàn mạng cho phép thiết bị cá nhân chưa vá lỗi truy cập không giới hạn tới mọi máy chủ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc Zero Trust\" (Cấp VPN toàn mạng cho phép thiết bị cá nhân chưa vá lỗi truy cập không giới hạn tới mọi máy chủ nội bộ.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc Zero Trust.",
          "Đã áp dụng cấu hình chuẩn: Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc Zero Trust\", thuật ngữ chuyên ngành \"Zero Trust Architecture (ZTA)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Kiến trúc bảo mật xác minh tường minh mọi yêu cầu bất kể vị trí mạng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Zero Trust Architecture (ZTA)\" được định nghĩa là: Kiến trúc bảo mật xác minh tường minh mọi yêu cầu bất kể vị trí mạng. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc Zero Trust."
          },
          {
            "q": "Khái niệm \"Policy Engine (PE)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Bộ máy ra quyết định cấp, từ chối hoặc thu hồi quyền truy cập dựa trên chính sách động",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Policy Engine (PE)\" chính là: Bộ máy ra quyết định cấp, từ chối hoặc thu hồi quyền truy cập dựa trên chính sách động."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc Zero Trust\", thành phần hoặc khái niệm \"Policy Enforcement Point (PEP)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Điểm thực thi kết nối và chặn/mở luồng truy cập tới tài nguyên theo lệnh của PE",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Policy Enforcement Point (PEP)\" mang ý nghĩa chuyên môn: Điểm thực thi kết nối và chặn/mở luồng truy cập tới tài nguyên theo lệnh của PE."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Micro-segmentation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Phân đoạn vi mô cô lập chi tiết tới từng nhóm dịch vụ hoặc khối lượng công việc"
            ],
            "ans": 3,
            "exp": "\"Micro-segmentation\" được hiểu chính xác là: Phân đoạn vi mô cô lập chi tiết tới từng nhóm dịch vụ hoặc khối lượng công việc."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc Zero Trust\"?",
            "opts": [
              "Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc Zero Trust\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cấp VPN toàn mạng cho phép thiết bị cá nhân chưa vá lỗi truy cập không giới hạn tới mọi máy chủ nội bộ.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cấp VPN toàn mạng cho phép thiết bị cá nhân chưa vá lỗi truy cập không giới hạn tới mọi máy chủ nội bộ."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc Zero Trust\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Chủ thể & Thiết bị → Policy Enforcement Point → Policy Engine (IAM + Ngữ cảnh) → Tài nguyên Tối thiểu theo Phiên",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Chủ thể & Thiết bị → Policy Enforcement Point → Policy Engine (IAM + Ngữ cảnh) → Tài nguyên Tối thiểu theo Phiên."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc Zero Trust\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Zero Trust Architecture (NIST SP 800-207) xóa bỏ tư duy \"mạng nội bộ mặc nhiên an toàn\", tuân thủ phương châm \"Never Trust, Always Verify\" (Không bao giờ tin cậy ngầm định, luôn xác minh liên tục)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Zero Trust Architecture (NIST SP 800-207) xóa bỏ tư duy \"mạng nội bộ mặc nhiên an toàn\", tuân thủ phương châm \"Never Trust, Always Verify\" (Không bao giờ tin cậy ngầm định, luôn xác minh liên tục)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc Zero Trust\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc Zero Trust\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc Zero Trust là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Zero Trust Architecture (ZTA), Policy Engine (PE)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-207 — Zero Trust Architecture",
          "CISA Zero Trust Maturity Model v2.0"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 2. KIẾN TRÚC HỆ THỐNG THÔNG TIN AN TOÀN",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 2] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc Client – Server\"?",
          "opts": [
            "Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 5. Kiến trúc Client – Server: Bước 2 (Thực thi Hardening): Chuyển mọi kiểm tra phân quyền, tính điểm, lọc dữ liệu nhạy cảm và lưu khóa bí mật về phía máy chủ hoặc Edge Function."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 2] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc ứng dụng ba lớp\"?",
          "opts": [
            "Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 6. Kiến trúc ứng dụng ba lớp: Bước 2 (Thực thi Hardening): Đặt Web/Reverse Proxy ở vùng DMZ, đặt API Server ở App Subnet, đặt Database ở Data Subnet không có Public IP và chỉ nhận kết nối từ App Subnet."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 2] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Phòng thủ nhiều lớp – Defense in Depth\"?",
          "opts": [
            "Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 7. Phòng thủ nhiều lớp – Defense in Depth: Bước 2 (Thực thi Hardening): Triển khai đồng thời ít nhất 5 lớp bảo vệ độc lập: Firewall/VLAN + OS Hardening + MFA/RBAC + Prepared Statements/RLS + Immutable Backup."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 2] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc Zero Trust\"?",
          "opts": [
            "Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 8. Kiến trúc Zero Trust: Bước 2 (Thực thi Hardening): Bật xác thực mạnh cho cả dịch vụ nội bộ, phân đoạn vi mô (Micro-segmentation) và đánh giá trạng thái thiết bị trước khi cấp phiên ngắn hạn."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 2] Khi kết hợp \"Client-Side Validation\" và \"Zero Trust Architecture (ZTA)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (kiểm tra sơ bộ phía máy khách nhằm hỗ trợ trải nghiệm, không có giá trị bảo mật) vừa kiểm soát chặt (kiến trúc bảo mật xác minh tường minh mọi yêu cầu bất kể vị trí mạng)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 2. KIẾN TRÚC HỆ THỐNG THÔNG TIN AN TOÀN giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 3,
    "title": "CHƯƠNG 3. QUẢN TRỊ RỦI RO BẢO MẬT",
    "desc": "Quản lý tài sản thông tin, nhận diện mối đe dọa – lỗ hổng, ma trận rủi ro 5×5 và 4 chiến lược xử lý rủi ro.",
    "lessons": [
      {
        "id": 9,
        "title": "Bài 9. Tài sản thông tin và phân loại tài sản",
        "simId": "iss-sim-05",
        "labModule": "risk",
        "domain": "risk",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Tài sản thông tin và phân loại tài sản\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Tài sản thông tin và phân loại tài sản\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Quản trị rủi ro luôn bắt đầu từ Kiểm kê tài sản thông tin (Asset Inventory): không thể bảo vệ những gì tổ chức không biết mình đang sở hữu. Tài sản bao gồm Dữ liệu, Phần mềm/Mã nguồn, Máy chủ/Thiết bị, Dịch vụ đám mây và Khóa mật mã.",
          "Mỗi tài sản cần được phân loại giá trị dựa trên mức độ tác động tới CIA và nghĩa vụ pháp lý (ví dụ: cơ sở dữ liệu hồ sơ học sinh và khóa ký JWT được xếp mức Critical/High; trang giới thiệu tĩnh xếp mức Low).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Tài sản thông tin và phân loại tài sản\" được liên kết trực tiếp với phân hệ \"risk\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Asset Inventory",
            "vi": "Danh mục kiểm kê toàn bộ tài sản thông tin phần cứng, phần mềm và dữ liệu"
          },
          {
            "en": "Asset Valuation",
            "vi": "Định giá mức độ quan trọng của tài sản đối với hoạt động và uy tín tổ chức"
          },
          {
            "en": "Asset Owner",
            "vi": "Cá nhân hoặc đơn vị chịu trách nhiệm cao nhất về phân loại và bảo vệ tài sản"
          },
          {
            "en": "Data Custodian",
            "vi": "Bộ phận kỹ thuật trực tiếp vận hành biện pháp bảo vệ, sao lưu tài sản theo quy định"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Tài sản thông tin và phân loại tài sản",
          "nodes": [
            "Kiểm kê Tài sản",
            "Chỉ định Asset Owner",
            "Đánh giá Tác động CIA",
            "Gắn Nhãn Bảo vệ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Tài sản thông tin và phân loại tài sản",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Tài sản thông tin và phân loại tài sản: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Kiểm kê Tài sản"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Chỉ định Asset Owner • Đánh giá Tác động CIA"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Gắn Nhãn Bảo vệ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Tài sản thông tin và phân loại tài sản\": Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Máy chủ thử nghiệm cũ chứa bản sao dữ liệu thật bị bỏ quên không có người phụ trách và không được vá lỗi. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Tài sản thông tin và phân loại tài sản\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"risk\" trong System Security Lab, quan sát các tham số cấu hình của \"Tài sản thông tin và phân loại tài sản\", đối chiếu 4 thuật ngữ cốt lõi (Asset Inventory, Asset Valuation, Asset Owner, Data Custodian) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Tài sản thông tin và phân loại tài sản\": giả lập tình huống cấu hình lệch chuẩn (Máy chủ thử nghiệm cũ chứa bản sao dữ liệu thật bị bỏ quên không có người phụ trách và không đư...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Tài sản thông tin và phân loại tài sản\" (Máy chủ thử nghiệm cũ chứa bản sao dữ liệu thật bị bỏ quên không có người phụ trách và không được vá lỗi.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Tài sản thông tin và phân loại tài sản.",
          "Đã áp dụng cấu hình chuẩn: Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Tài sản thông tin và phân loại tài sản\", thuật ngữ chuyên ngành \"Asset Inventory\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Danh mục kiểm kê toàn bộ tài sản thông tin phần cứng, phần mềm và dữ liệu",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Asset Inventory\" được định nghĩa là: Danh mục kiểm kê toàn bộ tài sản thông tin phần cứng, phần mềm và dữ liệu. Đây là khái niệm nền tảng cần nắm vững trong Tài sản thông tin và phân loại tài sản."
          },
          {
            "q": "Khái niệm \"Asset Valuation\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Định giá mức độ quan trọng của tài sản đối với hoạt động và uy tín tổ chức",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Asset Valuation\" chính là: Định giá mức độ quan trọng của tài sản đối với hoạt động và uy tín tổ chức."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Tài sản thông tin và phân loại tài sản\", thành phần hoặc khái niệm \"Asset Owner\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Cá nhân hoặc đơn vị chịu trách nhiệm cao nhất về phân loại và bảo vệ tài sản",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Asset Owner\" mang ý nghĩa chuyên môn: Cá nhân hoặc đơn vị chịu trách nhiệm cao nhất về phân loại và bảo vệ tài sản."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Data Custodian\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Bộ phận kỹ thuật trực tiếp vận hành biện pháp bảo vệ, sao lưu tài sản theo quy định"
            ],
            "ans": 3,
            "exp": "\"Data Custodian\" được hiểu chính xác là: Bộ phận kỹ thuật trực tiếp vận hành biện pháp bảo vệ, sao lưu tài sản theo quy định."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Tài sản thông tin và phân loại tài sản\"?",
            "opts": [
              "Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Tài sản thông tin và phân loại tài sản\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Máy chủ thử nghiệm cũ chứa bản sao dữ liệu thật bị bỏ quên không có người phụ trách và không được vá lỗi.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Máy chủ thử nghiệm cũ chứa bản sao dữ liệu thật bị bỏ quên không có người phụ trách và không được vá lỗi."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Tài sản thông tin và phân loại tài sản\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Kiểm kê Tài sản → Chỉ định Asset Owner → Đánh giá Tác động CIA → Gắn Nhãn Bảo vệ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Kiểm kê Tài sản → Chỉ định Asset Owner → Đánh giá Tác động CIA → Gắn Nhãn Bảo vệ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Tài sản thông tin và phân loại tài sản\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Quản trị rủi ro luôn bắt đầu từ Kiểm kê tài sản thông tin (Asset Inventory): không thể bảo vệ những gì tổ chức không biết mình đang sở hữu. Tài sản bao gồm Dữ liệu, Phần mềm/Mã nguồn, Máy chủ/Thiết bị, Dịch vụ đám mây và Khóa mật mã."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Quản trị rủi ro luôn bắt đầu từ Kiểm kê tài sản thông tin (Asset Inventory): không thể bảo vệ những gì tổ chức không biết mình đang sở hữu. Tài sản bao gồm Dữ liệu, Phần mềm/Mã nguồn, Máy chủ/Thiết bị, Dịch vụ đám mây và Khóa mật mã."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Tài sản thông tin và phân loại tài sản\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Tài sản thông tin và phân loại tài sản\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Tài sản thông tin và phân loại tài sản là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Asset Inventory, Asset Valuation), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "ISO/IEC 27001:2022 — Annex A.5.9 Inventory of Information and Other Associated Assets",
          "CIS Controls v8.1 — Control 1 & 2"
        ]
      },
      {
        "id": 10,
        "title": "Bài 10. Mối đe dọa, lỗ hổng và rủi ro",
        "simId": "iss-sim-05",
        "labModule": "risk",
        "domain": "risk",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Mối đe dọa, lỗ hổng và rủi ro\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Mối đe dọa, lỗ hổng và rủi ro\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trong khoa học an toàn hệ thống: Mối đe dọa (Threat) là tác nhân hoặc sự kiện có khả năng gây hại; Lỗ hổng (Vulnerability) là điểm yếu trong thiết kế, cấu hình hoặc quy trình; Rủi ro (Risk) chỉ hình thành khi Mối đe dọa khai thác được Lỗ hổng gây thiệt hại lên Tài sản.",
          "Công thức khái quát: Rủi ro = f(Tài sản, Mối đe dọa, Lỗ hổng, Tác động) / Biện pháp kiểm soát hiện có. Tổ chức thường không thể xóa sổ mối đe dọa bên ngoài nhưng hoàn toàn chủ động khắc phục lỗ hổng cấu hình bên trong.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Mối đe dọa, lỗ hổng và rủi ro\" được liên kết trực tiếp với phân hệ \"risk\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Threat",
            "vi": "Mối đe dọa — sự kiện hoặc tác nhân có tiềm năng gây tổn hại lên tài sản"
          },
          {
            "en": "Vulnerability",
            "vi": "Lỗ hổng — điểm yếu kỹ thuật hoặc quy trình có thể bị lợi dụng"
          },
          {
            "en": "Risk",
            "vi": "Rủi ro — khả năng mối đe dọa khai thác lỗ hổng gây tổn thất cho tổ chức"
          },
          {
            "en": "STRIDE Model",
            "vi": "Mô hình phân loại 6 nhóm đe dọa: Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Mối đe dọa, lỗ hổng và rủi ro",
          "nodes": [
            "Mối đe dọa (Threat)",
            "× Lỗ hổng (Vulnerability)",
            "× Giá trị Tài sản",
            "= Mức độ Rủi ro (Risk)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Mối đe dọa, lỗ hổng và rủi ro",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Mối đe dọa, lỗ hổng và rủi ro: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Mối đe dọa (Threat)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "× Lỗ hổng (Vulnerability) • × Giá trị Tài sản"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "= Mức độ Rủi ro (Risk)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Mối đe dọa, lỗ hổng và rủi ro\": Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Nhầm lẫn giữa mối đe dọa và lỗ hổng dẫn đến đầu tư sai chỗ mà bỏ sót lỗi cấu hình cơ bản như mật khẩu mặc định. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Mối đe dọa, lỗ hổng và rủi ro\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"risk\" trong System Security Lab, quan sát các tham số cấu hình của \"Mối đe dọa, lỗ hổng và rủi ro\", đối chiếu 4 thuật ngữ cốt lõi (Threat, Vulnerability, Risk, STRIDE Model) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Mối đe dọa, lỗ hổng và rủi ro\": giả lập tình huống cấu hình lệch chuẩn (Nhầm lẫn giữa mối đe dọa và lỗ hổng dẫn đến đầu tư sai chỗ mà bỏ sót lỗi cấu hình cơ bản như mậ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Mối đe dọa, lỗ hổng và rủi ro\" (Nhầm lẫn giữa mối đe dọa và lỗ hổng dẫn đến đầu tư sai chỗ mà bỏ sót lỗi cấu hình cơ bản như mật khẩu mặc định.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Mối đe dọa, lỗ hổng và rủi ro.",
          "Đã áp dụng cấu hình chuẩn: Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Mối đe dọa, lỗ hổng và rủi ro\", thuật ngữ chuyên ngành \"Threat\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mối đe dọa — sự kiện hoặc tác nhân có tiềm năng gây tổn hại lên tài sản",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Threat\" được định nghĩa là: Mối đe dọa — sự kiện hoặc tác nhân có tiềm năng gây tổn hại lên tài sản. Đây là khái niệm nền tảng cần nắm vững trong Mối đe dọa, lỗ hổng và rủi ro."
          },
          {
            "q": "Khái niệm \"Vulnerability\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Lỗ hổng — điểm yếu kỹ thuật hoặc quy trình có thể bị lợi dụng",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Vulnerability\" chính là: Lỗ hổng — điểm yếu kỹ thuật hoặc quy trình có thể bị lợi dụng."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Mối đe dọa, lỗ hổng và rủi ro\", thành phần hoặc khái niệm \"Risk\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Rủi ro — khả năng mối đe dọa khai thác lỗ hổng gây tổn thất cho tổ chức",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Risk\" mang ý nghĩa chuyên môn: Rủi ro — khả năng mối đe dọa khai thác lỗ hổng gây tổn thất cho tổ chức."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"STRIDE Model\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Mô hình phân loại 6 nhóm đe dọa: Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation"
            ],
            "ans": 3,
            "exp": "\"STRIDE Model\" được hiểu chính xác là: Mô hình phân loại 6 nhóm đe dọa: Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Mối đe dọa, lỗ hổng và rủi ro\"?",
            "opts": [
              "Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Mối đe dọa, lỗ hổng và rủi ro\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Nhầm lẫn giữa mối đe dọa và lỗ hổng dẫn đến đầu tư sai chỗ mà bỏ sót lỗi cấu hình cơ bản như mật khẩu mặc định.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Nhầm lẫn giữa mối đe dọa và lỗ hổng dẫn đến đầu tư sai chỗ mà bỏ sót lỗi cấu hình cơ bản như mật khẩu mặc định."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Mối đe dọa, lỗ hổng và rủi ro\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Mối đe dọa (Threat) → × Lỗ hổng (Vulnerability) → × Giá trị Tài sản → = Mức độ Rủi ro (Risk)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Mối đe dọa (Threat) → × Lỗ hổng (Vulnerability) → × Giá trị Tài sản → = Mức độ Rủi ro (Risk)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Mối đe dọa, lỗ hổng và rủi ro\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trong khoa học an toàn hệ thống: Mối đe dọa (Threat) là tác nhân hoặc sự kiện có khả năng gây hại; Lỗ hổng (Vulnerability) là điểm yếu trong thiết kế, cấu hình hoặc quy trình; Rủi ro (Risk) chỉ hình thành khi Mối đe dọa khai thác được Lỗ hổng gây thiệt hại lên Tài sản."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trong khoa học an toàn hệ thống: Mối đe dọa (Threat) là tác nhân hoặc sự kiện có khả năng gây hại; Lỗ hổng (Vulnerability) là điểm yếu trong thiết kế, cấu hình hoặc quy trình; Rủi ro (Risk) chỉ hình thành khi Mối đe dọa khai thác được Lỗ hổng gây thiệt hại lên Tài sản."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Mối đe dọa, lỗ hổng và rủi ro\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Mối đe dọa, lỗ hổng và rủi ro\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Mối đe dọa, lỗ hổng và rủi ro là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Threat, Vulnerability), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
          "ISO/IEC 27005:2022 — Guidance on Managing Information Security Risks"
        ]
      },
      {
        "id": 11,
        "title": "Bài 11. Đánh giá khả năng xảy ra và mức độ ảnh hưởng",
        "simId": "iss-sim-05",
        "labModule": "risk",
        "domain": "risk",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Đánh giá rủi ro bán định lượng sử dụng Ma trận 5×5 kết hợp Khả năng xảy ra (Likelihood: 1 Hiếm gặp → 5 Rất thường xuyên) với Mức độ ảnh hưởng (Impact: 1 Không đáng kể → 5 Thảm họa) tạo thang điểm từ 1 đến 25.",
          "Điểm rủi ro được phân tầng rõ ràng: Low (1–4, theo dõi định kỳ), Medium (5–10, lên kế hoạch khắc phục), High (11–16, ưu tiên xử lý sớm) và Critical (17–25, yêu cầu hành động khẩn cấp ngay lập tức).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\" được liên kết trực tiếp với phân hệ \"risk\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Likelihood",
            "vi": "Khả năng hoặc tần suất dự kiến mối đe dọa xảy ra và khai thác lỗ hổng"
          },
          {
            "en": "Impact",
            "vi": "Mức độ thiệt hại về vận hành, tài chính, pháp lý và uy tín khi sự cố xảy ra"
          },
          {
            "en": "Inherent Risk",
            "vi": "Rủi ro vốn có trước khi áp dụng các biện pháp kiểm soát bổ sung"
          },
          {
            "en": "Risk Matrix 5x5",
            "vi": "Ma trận trực quan hóa mức rủi ro theo 5 bậc khả năng xảy ra và 5 bậc tác động"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Đánh giá khả năng xảy ra và mức độ ảnh hưởng",
          "nodes": [
            "Xác định Likelihood (1–5)",
            "Xác định Impact (1–5)",
            "Tính Điểm Ma trận (1–25)",
            "Xếp hạng Ưu tiên Khắc phục"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Đánh giá khả năng xảy ra và mức độ ảnh hưởng",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Đánh giá khả năng xảy ra và mức độ ảnh hưởng: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Xác định Likelihood (1–5)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Xác định Impact (1–5) • Tính Điểm Ma trận (1–25)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Xếp hạng Ưu tiên Khắc phục"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\": Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đánh giá cảm tính thiếu tiêu chí thống nhất khiến các rủi ro nghiêm trọng như lộ khóa máy chủ bị xếp nhầm vào nhóm ưu tiên thấp. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"risk\" trong System Security Lab, quan sát các tham số cấu hình của \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\", đối chiếu 4 thuật ngữ cốt lõi (Likelihood, Impact, Inherent Risk, Risk Matrix 5x5) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\": giả lập tình huống cấu hình lệch chuẩn (Đánh giá cảm tính thiếu tiêu chí thống nhất khiến các rủi ro nghiêm trọng như lộ khóa máy chủ b...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\" (Đánh giá cảm tính thiếu tiêu chí thống nhất khiến các rủi ro nghiêm trọng như lộ khóa máy chủ bị xếp nhầm vào nhóm ưu tiên thấp.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Đánh giá khả năng xảy ra và mức độ ảnh hưởng.",
          "Đã áp dụng cấu hình chuẩn: Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\", thuật ngữ chuyên ngành \"Likelihood\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Khả năng hoặc tần suất dự kiến mối đe dọa xảy ra và khai thác lỗ hổng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Likelihood\" được định nghĩa là: Khả năng hoặc tần suất dự kiến mối đe dọa xảy ra và khai thác lỗ hổng. Đây là khái niệm nền tảng cần nắm vững trong Đánh giá khả năng xảy ra và mức độ ảnh hưởng."
          },
          {
            "q": "Khái niệm \"Impact\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Mức độ thiệt hại về vận hành, tài chính, pháp lý và uy tín khi sự cố xảy ra",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Impact\" chính là: Mức độ thiệt hại về vận hành, tài chính, pháp lý và uy tín khi sự cố xảy ra."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\", thành phần hoặc khái niệm \"Inherent Risk\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Rủi ro vốn có trước khi áp dụng các biện pháp kiểm soát bổ sung",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Inherent Risk\" mang ý nghĩa chuyên môn: Rủi ro vốn có trước khi áp dụng các biện pháp kiểm soát bổ sung."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Risk Matrix 5x5\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Ma trận trực quan hóa mức rủi ro theo 5 bậc khả năng xảy ra và 5 bậc tác động"
            ],
            "ans": 3,
            "exp": "\"Risk Matrix 5x5\" được hiểu chính xác là: Ma trận trực quan hóa mức rủi ro theo 5 bậc khả năng xảy ra và 5 bậc tác động."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\"?",
            "opts": [
              "Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đánh giá cảm tính thiếu tiêu chí thống nhất khiến các rủi ro nghiêm trọng như lộ khóa máy chủ bị xếp nhầm vào nhóm ưu tiên thấp.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đánh giá cảm tính thiếu tiêu chí thống nhất khiến các rủi ro nghiêm trọng như lộ khóa máy chủ bị xếp nhầm vào nhóm ưu tiên thấp."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Xác định Likelihood (1–5) → Xác định Impact (1–5) → Tính Điểm Ma trận (1–25) → Xếp hạng Ưu tiên Khắc phục",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Xác định Likelihood (1–5) → Xác định Impact (1–5) → Tính Điểm Ma trận (1–25) → Xếp hạng Ưu tiên Khắc phục."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Đánh giá rủi ro bán định lượng sử dụng Ma trận 5×5 kết hợp Khả năng xảy ra (Likelihood: 1 Hiếm gặp → 5 Rất thường xuyên) với Mức độ ảnh hưởng (Impact: 1 Không đáng kể → 5 Thảm họa) tạo thang điểm từ 1 đến 25."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Đánh giá rủi ro bán định lượng sử dụng Ma trận 5×5 kết hợp Khả năng xảy ra (Likelihood: 1 Hiếm gặp → 5 Rất thường xuyên) với Mức độ ảnh hưởng (Impact: 1 Không đáng kể → 5 Thảm họa) tạo thang điểm từ 1 đến 25."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Đánh giá khả năng xảy ra và mức độ ảnh hưởng là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Likelihood, Impact), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-30 Rev. 1 — Risk Assessment Methodology",
          "ISO 31000 — Risk Management Guidelines"
        ]
      },
      {
        "id": 12,
        "title": "Bài 12. Xây dựng phương án xử lý rủi ro",
        "simId": "iss-sim-05",
        "labModule": "risk",
        "domain": "risk",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Xây dựng phương án xử lý rủi ro\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Xây dựng phương án xử lý rủi ro\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Có 4 chiến lược xử lý rủi ro chuẩn quốc tế: Giảm thiểu (Mitigate — triển khai kiểm soát kỹ thuật/quy trình để hạ khả năng hoặc tác động), Né tránh (Avoid — ngừng tính năng/dịch vụ quá rủi ro), Chuyển giao (Transfer — bảo hiểm hoặc thuê dịch vụ đám mây đạt chuẩn, lưu ý trách nhiệm pháp lý vẫn thuộc tổ chức) và Chấp nhận (Accept — phê duyệt bằng văn bản khi rủi ro nhỏ hơn khẩu vị rủi ro).",
          "Sau khi áp dụng kiểm soát, phần rủi ro còn sót lại gọi là Rủi ro còn lại (Residual Risk). Mọi Residual Risk đều phải được lãnh đạo có thẩm quyền ký xác nhận và rà soát định kỳ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Xây dựng phương án xử lý rủi ro\" được liên kết trực tiếp với phân hệ \"risk\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Risk Mitigation",
            "vi": "Giảm thiểu rủi ro bằng cách triển khai các biện pháp kiểm soát bảo mật"
          },
          {
            "en": "Risk Avoidance",
            "vi": "Né tránh rủi ro bằng cách loại bỏ hoạt động hoặc thành phần phát sinh rủi ro"
          },
          {
            "en": "Residual Risk",
            "vi": "Rủi ro còn lại sau khi các biện pháp kiểm soát đã được triển khai và kiểm chứng"
          },
          {
            "en": "Risk Appetite",
            "vi": "Khẩu vị rủi ro — ngưỡng rủi ro tối đa mà tổ chức chấp nhận để đạt mục tiêu"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Xây dựng phương án xử lý rủi ro",
          "nodes": [
            "Đánh giá Inherent Risk",
            "Chọn Chiến lược (4 hướng)",
            "Triển khai Kiểm soát",
            "Đo & Phê duyệt Residual Risk"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Xây dựng phương án xử lý rủi ro",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Xây dựng phương án xử lý rủi ro: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Đánh giá Inherent Risk"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Chọn Chiến lược (4 hướng) • Triển khai Kiểm soát"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Đo & Phê duyệt Residual Risk"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Xây dựng phương án xử lý rủi ro\": Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tự ý \"chấp nhận ngầm\" các rủi ro mức High/Critical mà không triển khai kiểm soát bù đắp hoặc phê duyệt chính thức. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Xây dựng phương án xử lý rủi ro\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"risk\" trong System Security Lab, quan sát các tham số cấu hình của \"Xây dựng phương án xử lý rủi ro\", đối chiếu 4 thuật ngữ cốt lõi (Risk Mitigation, Risk Avoidance, Residual Risk, Risk Appetite) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Xây dựng phương án xử lý rủi ro\": giả lập tình huống cấu hình lệch chuẩn (Tự ý \"chấp nhận ngầm\" các rủi ro mức High/Critical mà không triển khai kiểm soát bù đắp hoặc ph...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Xây dựng phương án xử lý rủi ro\" (Tự ý \"chấp nhận ngầm\" các rủi ro mức High/Critical mà không triển khai kiểm soát bù đắp hoặc phê duyệt chính thức.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Xây dựng phương án xử lý rủi ro.",
          "Đã áp dụng cấu hình chuẩn: Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng phương án xử lý rủi ro\", thuật ngữ chuyên ngành \"Risk Mitigation\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Giảm thiểu rủi ro bằng cách triển khai các biện pháp kiểm soát bảo mật",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Risk Mitigation\" được định nghĩa là: Giảm thiểu rủi ro bằng cách triển khai các biện pháp kiểm soát bảo mật. Đây là khái niệm nền tảng cần nắm vững trong Xây dựng phương án xử lý rủi ro."
          },
          {
            "q": "Khái niệm \"Risk Avoidance\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Né tránh rủi ro bằng cách loại bỏ hoạt động hoặc thành phần phát sinh rủi ro",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Risk Avoidance\" chính là: Né tránh rủi ro bằng cách loại bỏ hoạt động hoặc thành phần phát sinh rủi ro."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Xây dựng phương án xử lý rủi ro\", thành phần hoặc khái niệm \"Residual Risk\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Rủi ro còn lại sau khi các biện pháp kiểm soát đã được triển khai và kiểm chứng",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Residual Risk\" mang ý nghĩa chuyên môn: Rủi ro còn lại sau khi các biện pháp kiểm soát đã được triển khai và kiểm chứng."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Risk Appetite\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Khẩu vị rủi ro — ngưỡng rủi ro tối đa mà tổ chức chấp nhận để đạt mục tiêu"
            ],
            "ans": 3,
            "exp": "\"Risk Appetite\" được hiểu chính xác là: Khẩu vị rủi ro — ngưỡng rủi ro tối đa mà tổ chức chấp nhận để đạt mục tiêu."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Xây dựng phương án xử lý rủi ro\"?",
            "opts": [
              "Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Xây dựng phương án xử lý rủi ro\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tự ý \"chấp nhận ngầm\" các rủi ro mức High/Critical mà không triển khai kiểm soát bù đắp hoặc phê duyệt chính thức.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tự ý \"chấp nhận ngầm\" các rủi ro mức High/Critical mà không triển khai kiểm soát bù đắp hoặc phê duyệt chính thức."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Xây dựng phương án xử lý rủi ro\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Đánh giá Inherent Risk → Chọn Chiến lược (4 hướng) → Triển khai Kiểm soát → Đo & Phê duyệt Residual Risk",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Đánh giá Inherent Risk → Chọn Chiến lược (4 hướng) → Triển khai Kiểm soát → Đo & Phê duyệt Residual Risk."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Xây dựng phương án xử lý rủi ro\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Có 4 chiến lược xử lý rủi ro chuẩn quốc tế: Giảm thiểu (Mitigate — triển khai kiểm soát kỹ thuật/quy trình để hạ khả năng hoặc tác động), Né tránh (Avoid — ngừng tính năng/dịch vụ quá rủi ro), Chuyển giao (Transfer — bảo hiểm hoặc thuê dịch vụ đám mây đạt chuẩn, lưu ý trách nhiệm pháp lý vẫn thuộc tổ chức) và Chấp nhận (Accept — phê duyệt bằng văn bản khi rủi ro nhỏ hơn khẩu vị rủi ro)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Có 4 chiến lược xử lý rủi ro chuẩn quốc tế: Giảm thiểu (Mitigate — triển khai kiểm soát kỹ thuật/quy trình để hạ khả năng hoặc tác động), Né tránh (Avoid — ngừng tính năng/dịch vụ quá rủi ro), Chuyển giao (Transfer — bảo hiểm hoặc thuê dịch vụ đám mây đạt chuẩn, lưu ý trách nhiệm pháp lý vẫn thuộc tổ chức) và Chấp nhận (Accept — phê duyệt bằng văn bản khi rủi ro nhỏ hơn khẩu vị rủi ro)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Xây dựng phương án xử lý rủi ro\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Xây dựng phương án xử lý rủi ro\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Xây dựng phương án xử lý rủi ro là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Risk Mitigation, Risk Avoidance), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-37 Rev. 2 — Risk Management Framework (RMF)",
          "ISO/IEC 27001:2022 — Clause 6.1.3 Information Security Risk Treatment"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 3. QUẢN TRỊ RỦI RO BẢO MẬT",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 3] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Tài sản thông tin và phân loại tài sản\"?",
          "opts": [
            "Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 9. Tài sản thông tin và phân loại tài sản: Bước 2 (Thực thi Hardening): Duy trì danh mục CMDB/Asset Inventory cập nhật tự động kèm Chủ sở hữu (Owner), Vị trí lưu trữ, Phân loại độ nhạy cảm và Chu kỳ sao lưu."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 3] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Mối đe dọa, lỗ hổng và rủi ro\"?",
          "opts": [
            "Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 10. Mối đe dọa, lỗ hổng và rủi ro: Bước 2 (Thực thi Hardening): Kết hợp mô hình hóa mối đe dọa STRIDE với quét cấu hình định kỳ để triệt tiêu các lỗ hổng phơi nhiễm."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 3] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Đánh giá khả năng xảy ra và mức độ ảnh hưởng\"?",
          "opts": [
            "Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 11. Đánh giá khả năng xảy ra và mức độ ảnh hưởng: Bước 2 (Thực thi Hardening): Đánh giá điểm rủi ro vốn có (Inherent Risk) trên ma trận 5×5 cho toàn bộ máy chủ, CSDL, API và kho lưu trữ đám mây."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 3] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Xây dựng phương án xử lý rủi ro\"?",
          "opts": [
            "Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 12. Xây dựng phương án xử lý rủi ro: Bước 2 (Thực thi Hardening): Lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) gắn rõ biện pháp kiểm soát, người phụ trách, hạn hoàn thành và điểm Residual Risk mục tiêu."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 3] Khi kết hợp \"Asset Inventory\" và \"Risk Mitigation\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (danh mục kiểm kê toàn bộ tài sản thông tin phần cứng, phần mềm và dữ liệu) vừa kiểm soát chặt (giảm thiểu rủi ro bằng cách triển khai các biện pháp kiểm soát bảo mật)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 3. QUẢN TRỊ RỦI RO BẢO MẬT giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 4,
    "title": "CHƯƠNG 4. QUẢN LÝ DANH TÍNH VÀ TRUY CẬP",
    "desc": "Hệ thống IAM tập trung, phân biệt Authentication – Authorization, mô hình RBAC/ABAC và quản lý vòng đời tài khoản.",
    "lessons": [
      {
        "id": 13,
        "title": "Bài 13. Identity and Access Management – IAM",
        "simId": "iss-sim-06",
        "labModule": "iam",
        "domain": "iam",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Identity and Access Management – IAM\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Identity and Access Management – IAM\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Identity and Access Management (IAM) là khung kiến trúc và quy trình đảm bảo đúng chủ thể (người dùng, dịch vụ, thiết bị) truy cập đúng tài nguyên, vào đúng thời điểm, với đúng lý do nghiệp vụ và được ghi nhận kiểm toán đầy đủ.",
          "Trong kiến trúc hiện đại, Danh tính trở thành vành đai bảo mật mới (Identity is the New Perimeter) vì tài nguyên phân tán trên cả máy chủ nội bộ, ứng dụng web và điện toán đám mây.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Identity and Access Management – IAM\" được liên kết trực tiếp với phân hệ \"iam\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Identity Provider (IdP)",
            "vi": "Hệ thống tập trung quản lý danh tính và cung cấp dịch vụ xác thực đáng tin cậy"
          },
          {
            "en": "Service Account",
            "vi": "Tài khoản phi con người cấp riêng cho ứng dụng hoặc tiến trình nền thực thi tác vụ"
          },
          {
            "en": "Accountability",
            "vi": "Tính giải trình — truy vết chính xác mọi hành động gắn với một định danh duy nhất"
          },
          {
            "en": "Identity Governance",
            "vi": "Quản trị danh tính gồm cấp quyền, phê duyệt, rà soát định kỳ và thu hồi quyền"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Identity and Access Management – IAM",
          "nodes": [
            "Định danh Duy nhất (IdP)",
            "Xác thực Đa yếu tố",
            "Ủy quyền Chính sách",
            "Nhật ký Giải trình"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Identity and Access Management – IAM",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Identity and Access Management – IAM: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Định danh Duy nhất (IdP)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Xác thực Đa yếu tố • Ủy quyền Chính sách"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Nhật ký Giải trình"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Identity and Access Management – IAM\": Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tạo tài khoản dùng chung `admin_phong` cho 5 nhân viên khiến khi xảy ra sự cố không thể quy trách nhiệm cá nhân. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Identity and Access Management – IAM\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"iam\" trong System Security Lab, quan sát các tham số cấu hình của \"Identity and Access Management – IAM\", đối chiếu 4 thuật ngữ cốt lõi (Identity Provider (IdP), Service Account, Accountability, Identity Governance) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Identity and Access Management – IAM\": giả lập tình huống cấu hình lệch chuẩn (Tạo tài khoản dùng chung `admin_phong` cho 5 nhân viên khiến khi xảy ra sự cố không thể quy trá...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Identity and Access Management – IAM\" (Tạo tài khoản dùng chung `admin_phong` cho 5 nhân viên khiến khi xảy ra sự cố không thể quy trách nhiệm cá nhân.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Identity and Access Management – IAM.",
          "Đã áp dụng cấu hình chuẩn: Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Identity and Access Management – IAM\", thuật ngữ chuyên ngành \"Identity Provider (IdP)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hệ thống tập trung quản lý danh tính và cung cấp dịch vụ xác thực đáng tin cậy",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Identity Provider (IdP)\" được định nghĩa là: Hệ thống tập trung quản lý danh tính và cung cấp dịch vụ xác thực đáng tin cậy. Đây là khái niệm nền tảng cần nắm vững trong Identity and Access Management – IAM."
          },
          {
            "q": "Khái niệm \"Service Account\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tài khoản phi con người cấp riêng cho ứng dụng hoặc tiến trình nền thực thi tác vụ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Service Account\" chính là: Tài khoản phi con người cấp riêng cho ứng dụng hoặc tiến trình nền thực thi tác vụ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Identity and Access Management – IAM\", thành phần hoặc khái niệm \"Accountability\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tính giải trình — truy vết chính xác mọi hành động gắn với một định danh duy nhất",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Accountability\" mang ý nghĩa chuyên môn: Tính giải trình — truy vết chính xác mọi hành động gắn với một định danh duy nhất."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Identity Governance\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Quản trị danh tính gồm cấp quyền, phê duyệt, rà soát định kỳ và thu hồi quyền"
            ],
            "ans": 3,
            "exp": "\"Identity Governance\" được hiểu chính xác là: Quản trị danh tính gồm cấp quyền, phê duyệt, rà soát định kỳ và thu hồi quyền."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Identity and Access Management – IAM\"?",
            "opts": [
              "Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Identity and Access Management – IAM\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tạo tài khoản dùng chung `admin_phong` cho 5 nhân viên khiến khi xảy ra sự cố không thể quy trách nhiệm cá nhân.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tạo tài khoản dùng chung `admin_phong` cho 5 nhân viên khiến khi xảy ra sự cố không thể quy trách nhiệm cá nhân."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Identity and Access Management – IAM\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Định danh Duy nhất (IdP) → Xác thực Đa yếu tố → Ủy quyền Chính sách → Nhật ký Giải trình",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Định danh Duy nhất (IdP) → Xác thực Đa yếu tố → Ủy quyền Chính sách → Nhật ký Giải trình."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Identity and Access Management – IAM\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Identity and Access Management (IAM) là khung kiến trúc và quy trình đảm bảo đúng chủ thể (người dùng, dịch vụ, thiết bị) truy cập đúng tài nguyên, vào đúng thời điểm, với đúng lý do nghiệp vụ và được ghi nhận kiểm toán đầy đủ."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Identity and Access Management (IAM) là khung kiến trúc và quy trình đảm bảo đúng chủ thể (người dùng, dịch vụ, thiết bị) truy cập đúng tài nguyên, vào đúng thời điểm, với đúng lý do nghiệp vụ và được ghi nhận kiểm toán đầy đủ."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Identity and Access Management – IAM\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Identity and Access Management – IAM\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Identity and Access Management – IAM là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Identity Provider (IdP), Service Account), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-63-3 — Digital Identity Guidelines",
          "CIS Controls v8.1 — Control 5 & 6 Account and Access Control Management"
        ]
      },
      {
        "id": 14,
        "title": "Bài 14. Authentication và Authorization",
        "simId": "iss-sim-06",
        "labModule": "iam",
        "domain": "iam",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Authentication và Authorization\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Authentication và Authorization\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Authentication (AuthN — Xác thực) trả lời câu hỏi \"Bạn là ai?\" thông qua bằng chứng mật khẩu, khóa cứng, sinh trắc học hoặc chứng chỉ số. Authorization (AuthZ — Phân quyền/Ủy quyền) diễn ra sau AuthN, trả lời câu hỏi \"Bạn được phép làm hành động gì trên tài nguyên nào?\".",
          "Một lỗi bảo mật nghiêm trọng rất phổ biến trên ứng dụng giáo dục là chỉ kiểm tra người dùng \"đã đăng nhập hợp lệ\" (AuthN đạt) nhưng quên kiểm tra xem họ có quyền sửa bản ghi của người khác hay không (AuthZ thiếu — dẫn tới Broken Access Control).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Authentication và Authorization\" được liên kết trực tiếp với phân hệ \"iam\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Authentication (AuthN)",
            "vi": "Quá trình xác minh danh tính tuyên bố của người dùng hoặc dịch vụ"
          },
          {
            "en": "Authorization (AuthZ)",
            "vi": "Quá trình quyết định chủ thể đã xác thực có quyền thực hiện thao tác cụ thể hay không"
          },
          {
            "en": "Broken Access Control",
            "vi": "Nhóm lỗ hổng số 1 OWASP Top 10:2021 do thiếu hoặc sai kiểm tra phân quyền"
          },
          {
            "en": "IDOR (Insecure Direct Object Reference)",
            "vi": "Truy cập trái phép bản ghi người khác bằng cách thay đổi mã định danh đối tượng"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Authentication và Authorization",
          "nodes": [
            "Yêu cầu Truy cập",
            "Bước 1: AuthN (Bạn là ai?)",
            "Bước 2: AuthZ (Được làm gì?)",
            "Thực thi hoặc Từ chối (403)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Authentication và Authorization",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Authentication và Authorization: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Yêu cầu Truy cập"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Bước 1: AuthN (Bạn là ai?) • Bước 2: AuthZ (Được làm gì?)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Thực thi hoặc Từ chối (403)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Authentication và Authorization\": Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ). Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cho phép bất kỳ tài khoản đã đăng nhập nào gọi API cập nhật điểm số chỉ cần đổi tham số `student_id` trong yêu cầu. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Authentication và Authorization\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ).",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"iam\" trong System Security Lab, quan sát các tham số cấu hình của \"Authentication và Authorization\", đối chiếu 4 thuật ngữ cốt lõi (Authentication (AuthN), Authorization (AuthZ), Broken Access Control, IDOR (Insecure Direct Object Reference)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Authentication và Authorization\": giả lập tình huống cấu hình lệch chuẩn (Cho phép bất kỳ tài khoản đã đăng nhập nào gọi API cập nhật điểm số chỉ cần đổi tham số `studen...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Authentication và Authorization\" (Cho phép bất kỳ tài khoản đã đăng nhập nào gọi API cập nhật điểm số chỉ cần đổi tham số `student_id` trong yêu cầu.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ).\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Authentication và Authorization.",
          "Đã áp dụng cấu hình chuẩn: Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ).",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Authentication và Authorization\", thuật ngữ chuyên ngành \"Authentication (AuthN)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Quá trình xác minh danh tính tuyên bố của người dùng hoặc dịch vụ",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Authentication (AuthN)\" được định nghĩa là: Quá trình xác minh danh tính tuyên bố của người dùng hoặc dịch vụ. Đây là khái niệm nền tảng cần nắm vững trong Authentication và Authorization."
          },
          {
            "q": "Khái niệm \"Authorization (AuthZ)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Quá trình quyết định chủ thể đã xác thực có quyền thực hiện thao tác cụ thể hay không",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Authorization (AuthZ)\" chính là: Quá trình quyết định chủ thể đã xác thực có quyền thực hiện thao tác cụ thể hay không."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Authentication và Authorization\", thành phần hoặc khái niệm \"Broken Access Control\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Nhóm lỗ hổng số 1 OWASP Top 10:2021 do thiếu hoặc sai kiểm tra phân quyền",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Broken Access Control\" mang ý nghĩa chuyên môn: Nhóm lỗ hổng số 1 OWASP Top 10:2021 do thiếu hoặc sai kiểm tra phân quyền."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"IDOR (Insecure Direct Object Reference)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Truy cập trái phép bản ghi người khác bằng cách thay đổi mã định danh đối tượng"
            ],
            "ans": 3,
            "exp": "\"IDOR (Insecure Direct Object Reference)\" được hiểu chính xác là: Truy cập trái phép bản ghi người khác bằng cách thay đổi mã định danh đối tượng."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Authentication và Authorization\"?",
            "opts": [
              "Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ).",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ)."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Authentication và Authorization\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cho phép bất kỳ tài khoản đã đăng nhập nào gọi API cập nhật điểm số chỉ cần đổi tham số `student_id` trong yêu cầu.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cho phép bất kỳ tài khoản đã đăng nhập nào gọi API cập nhật điểm số chỉ cần đổi tham số `student_id` trong yêu cầu."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Authentication và Authorization\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Yêu cầu Truy cập → Bước 1: AuthN (Bạn là ai?) → Bước 2: AuthZ (Được làm gì?) → Thực thi hoặc Từ chối (403)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Yêu cầu Truy cập → Bước 1: AuthN (Bạn là ai?) → Bước 2: AuthZ (Được làm gì?) → Thực thi hoặc Từ chối (403)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Authentication và Authorization\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Authentication (AuthN — Xác thực) trả lời câu hỏi \"Bạn là ai?\" thông qua bằng chứng mật khẩu, khóa cứng, sinh trắc học hoặc chứng chỉ số. Authorization (AuthZ — Phân quyền/Ủy quyền) diễn ra sau AuthN, trả lời câu hỏi \"Bạn được phép làm hành động gì trên tài nguyên nào?\"."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Authentication (AuthN — Xác thực) trả lời câu hỏi \"Bạn là ai?\" thông qua bằng chứng mật khẩu, khóa cứng, sinh trắc học hoặc chứng chỉ số. Authorization (AuthZ — Phân quyền/Ủy quyền) diễn ra sau AuthN, trả lời câu hỏi \"Bạn được phép làm hành động gì trên tài nguyên nào?\"."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Authentication và Authorization\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Authentication và Authorization\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Authentication và Authorization là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Authentication (AuthN), Authorization (AuthZ)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ).\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP Top 10:2021 — A01 Broken Access Control",
          "OWASP Authorization Cheat Sheet"
        ]
      },
      {
        "id": 15,
        "title": "Bài 15. RBAC, ABAC và nguyên tắc đặc quyền tối thiểu",
        "simId": "iss-sim-07",
        "labModule": "iam",
        "domain": "iam",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "RBAC (Role-Based Access Control) gán quyền cho Vai trò theo chức danh (ví dụ: Admin, Giáo viên, Học sinh) rồi gán người dùng vào vai trò. ABAC (Attribute-Based Access Control) đánh giá linh hoạt nhiều thuộc tính kết hợp: thuộc tính người dùng (tổ bộ môn), thuộc tính tài nguyên (lớp phụ trách, độ mật) và môi trường (giờ hành chính, thiết bị đạt chuẩn).",
          "Cả RBAC và ABAC đều phục vụ Nguyên tắc Đặc quyền tối thiểu (Principle of Least Privilege - PoLP): chỉ cấp mức quyền vừa đủ nhỏ nhất trong khoảng thời gian ngắn nhất để hoàn thành công việc.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\" được liên kết trực tiếp với phân hệ \"iam\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "RBAC (Role-Based Access Control)",
            "vi": "Kiểm soát truy cập dựa trên vai trò chức năng trong tổ chức"
          },
          {
            "en": "ABAC (Attribute-Based Access Control)",
            "vi": "Kiểm soát truy cập dựa trên thuộc tính chủ thể, tài nguyên, hành động và ngữ cảnh"
          },
          {
            "en": "Principle of Least Privilege",
            "vi": "Nguyên tắc chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ được giao"
          },
          {
            "en": "Just-In-Time (JIT) Access",
            "vi": "Cấp quyền đặc quyền tạm thời đúng lúc cần và tự động thu hồi khi hết hạn"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: RBAC, ABAC và nguyên tắc đặc quyền tối thiểu",
          "nodes": [
            "Người dùng & Thuộc tính",
            "Vai trò RBAC + Điều kiện ABAC",
            "Kiểm tra Least Privilege",
            "Quyền Hiệu lực Tối thiểu"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — RBAC, ABAC và nguyên tắc đặc quyền tối thiểu",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho RBAC, ABAC và nguyên tắc đặc quyền tối thiểu: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Người dùng & Thuộc tính"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Vai trò RBAC + Điều kiện ABAC • Kiểm tra Least Privilege"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Quyền Hiệu lực Tối thiểu"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\": Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Gán nhầm vai trò quản trị toàn trường cho giáo viên bộ môn hoặc để quyền nâng cao tồn tại vĩnh viễn (Standing Privileges). Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"iam\" trong System Security Lab, quan sát các tham số cấu hình của \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\", đối chiếu 4 thuật ngữ cốt lõi (RBAC (Role-Based Access Control), ABAC (Attribute-Based Access Control), Principle of Least Privilege, Just-In-Time (JIT) Access) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\": giả lập tình huống cấu hình lệch chuẩn (Gán nhầm vai trò quản trị toàn trường cho giáo viên bộ môn hoặc để quyền nâng cao tồn tại vĩnh ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\" (Gán nhầm vai trò quản trị toàn trường cho giáo viên bộ môn hoặc để quyền nâng cao tồn tại vĩnh viễn (Standing Privileges).). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến RBAC, ABAC và nguyên tắc đặc quyền tối thiểu.",
          "Đã áp dụng cấu hình chuẩn: Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\", thuật ngữ chuyên ngành \"RBAC (Role-Based Access Control)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Kiểm soát truy cập dựa trên vai trò chức năng trong tổ chức",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"RBAC (Role-Based Access Control)\" được định nghĩa là: Kiểm soát truy cập dựa trên vai trò chức năng trong tổ chức. Đây là khái niệm nền tảng cần nắm vững trong RBAC, ABAC và nguyên tắc đặc quyền tối thiểu."
          },
          {
            "q": "Khái niệm \"ABAC (Attribute-Based Access Control)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Kiểm soát truy cập dựa trên thuộc tính chủ thể, tài nguyên, hành động và ngữ cảnh",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"ABAC (Attribute-Based Access Control)\" chính là: Kiểm soát truy cập dựa trên thuộc tính chủ thể, tài nguyên, hành động và ngữ cảnh."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\", thành phần hoặc khái niệm \"Principle of Least Privilege\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Nguyên tắc chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ được giao",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Principle of Least Privilege\" mang ý nghĩa chuyên môn: Nguyên tắc chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ được giao."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Just-In-Time (JIT) Access\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cấp quyền đặc quyền tạm thời đúng lúc cần và tự động thu hồi khi hết hạn"
            ],
            "ans": 3,
            "exp": "\"Just-In-Time (JIT) Access\" được hiểu chính xác là: Cấp quyền đặc quyền tạm thời đúng lúc cần và tự động thu hồi khi hết hạn."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\"?",
            "opts": [
              "Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Gán nhầm vai trò quản trị toàn trường cho giáo viên bộ môn hoặc để quyền nâng cao tồn tại vĩnh viễn (Standing Privileges).",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Gán nhầm vai trò quản trị toàn trường cho giáo viên bộ môn hoặc để quyền nâng cao tồn tại vĩnh viễn (Standing Privileges)."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Người dùng & Thuộc tính → Vai trò RBAC + Điều kiện ABAC → Kiểm tra Least Privilege → Quyền Hiệu lực Tối thiểu",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Người dùng & Thuộc tính → Vai trò RBAC + Điều kiện ABAC → Kiểm tra Least Privilege → Quyền Hiệu lực Tối thiểu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "RBAC (Role-Based Access Control) gán quyền cho Vai trò theo chức danh (ví dụ: Admin, Giáo viên, Học sinh) rồi gán người dùng vào vai trò. ABAC (Attribute-Based Access Control) đánh giá linh hoạt nhiều thuộc tính kết hợp: thuộc tính người dùng (tổ bộ môn), thuộc tính tài nguyên (lớp phụ trách, độ mật) và môi trường (giờ hành chính, thiết bị đạt chuẩn)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: RBAC (Role-Based Access Control) gán quyền cho Vai trò theo chức danh (ví dụ: Admin, Giáo viên, Học sinh) rồi gán người dùng vào vai trò. ABAC (Attribute-Based Access Control) đánh giá linh hoạt nhiều thuộc tính kết hợp: thuộc tính người dùng (tổ bộ môn), thuộc tính tài nguyên (lớp phụ trách, độ mật) và môi trường (giờ hành chính, thiết bị đạt chuẩn)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "RBAC, ABAC và nguyên tắc đặc quyền tối thiểu là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (RBAC (Role-Based Access Control), ABAC (Attribute-Based Access Control)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-162 — Guide to Attribute Based Access Control (ABAC)",
          "INCITS 359 — Role-Based Access Control Standard"
        ]
      },
      {
        "id": 16,
        "title": "Bài 16. Quản lý vòng đời tài khoản người dùng",
        "simId": "iss-sim-08",
        "labModule": "iam",
        "domain": "iam",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý vòng đời tài khoản người dùng\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý vòng đời tài khoản người dùng\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Vòng đời tài khoản chuẩn (Joiner – Mover – Leaver / JML) gồm 4 giai đoạn: Khởi tạo có phê duyệt khi nhận việc (Provisioning), Điều chỉnh quyền khi chuyển bộ phận (Mover — phải thu hồi quyền cũ trước khi cấp quyền mới), Rà soát quyền định kỳ (Access Review) và Vô hiệu hóa tức thì khi nghỉ việc/tốt nghiệp (Deprovisioning).",
          "Hiện tượng Tích tụ đặc quyền (Privilege Creep) xảy ra khi nhân sự chuyển qua nhiều vị trí nhưng chỉ được cộng thêm quyền mới mà không thu hồi quyền cũ, tạo ra tài khoản siêu quyền tiềm ẩn rủi ro lớn.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý vòng đời tài khoản người dùng\" được liên kết trực tiếp với phân hệ \"iam\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Joiner-Mover-Leaver (JML)",
            "vi": "Quy trình quản lý vòng đời danh tính từ lúc gia nhập, luân chuyển đến khi rời tổ chức"
          },
          {
            "en": "Privilege Creep",
            "vi": "Hiện tượng tích lũy quyền vượt mức do không thu hồi quyền cũ khi đổi vị trí"
          },
          {
            "en": "Dormant / Orphan Account",
            "vi": "Tài khoản bỏ hoang lâu ngày không sử dụng hoặc không còn người chủ quản"
          },
          {
            "en": "Access Certification / Review",
            "vi": "Đợt rà soát và tái xác nhận định kỳ tính hợp lệ của mọi quyền đang cấp"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý vòng đời tài khoản người dùng",
          "nodes": [
            "Joiner (Cấp quyền chuẩn)",
            "Mover (Thu quyền cũ/Cấp mới)",
            "Access Review Định kỳ",
            "Leaver (Thu hồi & Khóa ngay)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý vòng đời tài khoản người dùng",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý vòng đời tài khoản người dùng: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Joiner (Cấp quyền chuẩn)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Mover (Thu quyền cũ/Cấp mới) • Access Review Định kỳ"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Leaver (Thu hồi & Khóa ngay)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Quản lý vòng đời tài khoản người dùng\": Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tài khoản cựu nhân viên kỹ thuật đã nghỉ việc 6 tháng vẫn còn hoạt động và giữ quyền truy cập VPN/CSDL. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý vòng đời tài khoản người dùng\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"iam\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý vòng đời tài khoản người dùng\", đối chiếu 4 thuật ngữ cốt lõi (Joiner-Mover-Leaver (JML), Privilege Creep, Dormant / Orphan Account, Access Certification / Review) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý vòng đời tài khoản người dùng\": giả lập tình huống cấu hình lệch chuẩn (Tài khoản cựu nhân viên kỹ thuật đã nghỉ việc 6 tháng vẫn còn hoạt động và giữ quyền truy cập V...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý vòng đời tài khoản người dùng\" (Tài khoản cựu nhân viên kỹ thuật đã nghỉ việc 6 tháng vẫn còn hoạt động và giữ quyền truy cập VPN/CSDL.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý vòng đời tài khoản người dùng.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý vòng đời tài khoản người dùng\", thuật ngữ chuyên ngành \"Joiner-Mover-Leaver (JML)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Quy trình quản lý vòng đời danh tính từ lúc gia nhập, luân chuyển đến khi rời tổ chức",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Joiner-Mover-Leaver (JML)\" được định nghĩa là: Quy trình quản lý vòng đời danh tính từ lúc gia nhập, luân chuyển đến khi rời tổ chức. Đây là khái niệm nền tảng cần nắm vững trong Quản lý vòng đời tài khoản người dùng."
          },
          {
            "q": "Khái niệm \"Privilege Creep\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Hiện tượng tích lũy quyền vượt mức do không thu hồi quyền cũ khi đổi vị trí",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Privilege Creep\" chính là: Hiện tượng tích lũy quyền vượt mức do không thu hồi quyền cũ khi đổi vị trí."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý vòng đời tài khoản người dùng\", thành phần hoặc khái niệm \"Dormant / Orphan Account\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tài khoản bỏ hoang lâu ngày không sử dụng hoặc không còn người chủ quản",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Dormant / Orphan Account\" mang ý nghĩa chuyên môn: Tài khoản bỏ hoang lâu ngày không sử dụng hoặc không còn người chủ quản."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Access Certification / Review\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Đợt rà soát và tái xác nhận định kỳ tính hợp lệ của mọi quyền đang cấp"
            ],
            "ans": 3,
            "exp": "\"Access Certification / Review\" được hiểu chính xác là: Đợt rà soát và tái xác nhận định kỳ tính hợp lệ của mọi quyền đang cấp."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý vòng đời tài khoản người dùng\"?",
            "opts": [
              "Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý vòng đời tài khoản người dùng\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tài khoản cựu nhân viên kỹ thuật đã nghỉ việc 6 tháng vẫn còn hoạt động và giữ quyền truy cập VPN/CSDL.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tài khoản cựu nhân viên kỹ thuật đã nghỉ việc 6 tháng vẫn còn hoạt động và giữ quyền truy cập VPN/CSDL."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý vòng đời tài khoản người dùng\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Joiner (Cấp quyền chuẩn) → Mover (Thu quyền cũ/Cấp mới) → Access Review Định kỳ → Leaver (Thu hồi & Khóa ngay)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Joiner (Cấp quyền chuẩn) → Mover (Thu quyền cũ/Cấp mới) → Access Review Định kỳ → Leaver (Thu hồi & Khóa ngay)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý vòng đời tài khoản người dùng\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Vòng đời tài khoản chuẩn (Joiner – Mover – Leaver / JML) gồm 4 giai đoạn: Khởi tạo có phê duyệt khi nhận việc (Provisioning), Điều chỉnh quyền khi chuyển bộ phận (Mover — phải thu hồi quyền cũ trước khi cấp quyền mới), Rà soát quyền định kỳ (Access Review) và Vô hiệu hóa tức thì khi nghỉ việc/tốt nghiệp (Deprovisioning)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Vòng đời tài khoản chuẩn (Joiner – Mover – Leaver / JML) gồm 4 giai đoạn: Khởi tạo có phê duyệt khi nhận việc (Provisioning), Điều chỉnh quyền khi chuyển bộ phận (Mover — phải thu hồi quyền cũ trước khi cấp quyền mới), Rà soát quyền định kỳ (Access Review) và Vô hiệu hóa tức thì khi nghỉ việc/tốt nghiệp (Deprovisioning)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý vòng đời tài khoản người dùng\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý vòng đời tài khoản người dùng\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Quản lý vòng đời tài khoản người dùng là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Joiner-Mover-Leaver (JML), Privilege Creep), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "ISO/IEC 27002:2022 — Control 5.16 & 5.18 Identity and Access Rights",
          "CIS Controls v8.1 — Control 5.3 Disable Dormant Accounts"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 4. QUẢN LÝ DANH TÍNH VÀ TRUY CẬP",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 4] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Identity and Access Management – IAM\"?",
          "opts": [
            "Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 13. Identity and Access Management – IAM: Bước 2 (Thực thi Hardening): Tập trung hóa danh mục định danh (Centralized Directory/IdP), cấm dùng chung tài khoản (Shared Accounts) và gắn định danh duy nhất cho từng cá nhân/dịch vụ."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 4] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Authentication và Authorization\"?",
          "opts": [
            "Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ).",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 14. Authentication và Authorization: Bước 2 (Thực thi Hardening): Tách biệt rõ middleware xác thực danh tính (AuthN) và lớp kiểm tra quyền sở hữu/vai trò trên từng thao tác dữ liệu (AuthZ)."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 4] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"RBAC, ABAC và nguyên tắc đặc quyền tối thiểu\"?",
          "opts": [
            "Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 15. RBAC, ABAC và nguyên tắc đặc quyền tối thiểu: Bước 2 (Thực thi Hardening): Kết hợp RBAC làm khung vai trò nền tảng và bổ sung điều kiện ABAC/RLS theo thuộc tính chủ sở hữu hoặc đơn vị phụ trách."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 4] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý vòng đời tài khoản người dùng\"?",
          "opts": [
            "Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 16. Quản lý vòng đời tài khoản người dùng: Bước 2 (Thực thi Hardening): Thiết lập ngày hết hạn tự động cho tài khoản tạm thời/thực tập, rà soát tài khoản không đăng nhập > 45 ngày và khóa ngay tài khoản Leaver trong ngày nghỉ việc."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 4] Khi kết hợp \"Identity Provider (IdP)\" và \"Joiner-Mover-Leaver (JML)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (hệ thống tập trung quản lý danh tính và cung cấp dịch vụ xác thực đáng tin cậy) vừa kiểm soát chặt (quy trình quản lý vòng đời danh tính từ lúc gia nhập, luân chuyển đến khi rời tổ chức)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 4. QUẢN LÝ DANH TÍNH VÀ TRUY CẬP giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 5,
    "title": "CHƯƠNG 5. BẢO MẬT XÁC THỰC",
    "desc": "Chính sách mật khẩu hiện đại NIST, xác thực đa yếu tố MFA, liên kết định danh SSO/OAuth2/OIDC, Passkey và quản lý phiên.",
    "lessons": [
      {
        "id": 17,
        "title": "Bài 17. Chính sách mật khẩu an toàn",
        "simId": "iss-sim-09",
        "labModule": "hardening",
        "domain": "auth",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Chính sách mật khẩu an toàn\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Chính sách mật khẩu an toàn\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Theo chuẩn hiện đại NIST SP 800-63B, độ dài mật khẩu (Length ≥ 12–16 ký tự, khuyến khích Passphrase tối đa ≥ 64 ký tự) quan trọng hơn nhiều so với quy tắc ép ký tự phức tạp cứng nhắc hoặc ép đổi mật khẩu định kỳ 30–60 ngày vô lý (vốn khiến người dùng đặt `Matkhau@1`, `Matkhau@2`).",
          "Ở phía máy chủ, mật khẩu tuyệt đối không bao giờ được lưu dạng văn bản thuần hay băm nhanh MD5/SHA-1; bắt buộc dùng hàm dẫn xuất khóa chống vét cạn có Salt ngẫu nhiên duy nhất như Argon2id, bcrypt hoặc PBKDF2-HMAC-SHA256.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Chính sách mật khẩu an toàn\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Passphrase",
            "vi": "Cụm từ mật khẩu dài ghép từ nhiều từ dễ nhớ nhưng có entropy rất cao"
          },
          {
            "en": "Cryptographic Salt",
            "vi": "Chuỗi ngẫu nhiên duy nhất ghép thêm vào mỗi mật khẩu trước khi băm chống Rainbow Table"
          },
          {
            "en": "Argon2id / bcrypt",
            "vi": "Thuật toán băm mật khẩu chuyên dụng tiêu tốn bộ nhớ/CPU có chủ đích để chống dò tốc độ cao"
          },
          {
            "en": "Credential Stuffing",
            "vi": "Thử đăng nhập tự động bằng cặp email/mật khẩu bị rò rỉ từ các dịch vụ khác"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Chính sách mật khẩu an toàn",
          "nodes": [
            "Nhập Mật khẩu ≥12 ký tự",
            "Kiểm tra Blacklist Lộ lọt",
            "Ghép Salt Ngẫu nhiên 128-bit",
            "Băm Argon2id / bcrypt"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Chính sách mật khẩu an toàn",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Chính sách mật khẩu an toàn: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Nhập Mật khẩu ≥12 ký tự"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kiểm tra Blacklist Lộ lọt • Ghép Salt Ngẫu nhiên 128-bit"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Băm Argon2id / bcrypt"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Chính sách mật khẩu an toàn\": Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cho phép mật khẩu ngắn 6 ký tự hoặc lưu mã băm MD5 không Salt khiến bảng tài khoản dễ dàng bị tra ngược bằng Rainbow Table. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Chính sách mật khẩu an toàn\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Chính sách mật khẩu an toàn\", đối chiếu 4 thuật ngữ cốt lõi (Passphrase, Cryptographic Salt, Argon2id / bcrypt, Credential Stuffing) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Chính sách mật khẩu an toàn\": giả lập tình huống cấu hình lệch chuẩn (Cho phép mật khẩu ngắn 6 ký tự hoặc lưu mã băm MD5 không Salt khiến bảng tài khoản dễ dàng bị t...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Chính sách mật khẩu an toàn\" (Cho phép mật khẩu ngắn 6 ký tự hoặc lưu mã băm MD5 không Salt khiến bảng tài khoản dễ dàng bị tra ngược bằng Rainbow Table.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Chính sách mật khẩu an toàn.",
          "Đã áp dụng cấu hình chuẩn: Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Chính sách mật khẩu an toàn\", thuật ngữ chuyên ngành \"Passphrase\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cụm từ mật khẩu dài ghép từ nhiều từ dễ nhớ nhưng có entropy rất cao",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Passphrase\" được định nghĩa là: Cụm từ mật khẩu dài ghép từ nhiều từ dễ nhớ nhưng có entropy rất cao. Đây là khái niệm nền tảng cần nắm vững trong Chính sách mật khẩu an toàn."
          },
          {
            "q": "Khái niệm \"Cryptographic Salt\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chuỗi ngẫu nhiên duy nhất ghép thêm vào mỗi mật khẩu trước khi băm chống Rainbow Table",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Cryptographic Salt\" chính là: Chuỗi ngẫu nhiên duy nhất ghép thêm vào mỗi mật khẩu trước khi băm chống Rainbow Table."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Chính sách mật khẩu an toàn\", thành phần hoặc khái niệm \"Argon2id / bcrypt\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Thuật toán băm mật khẩu chuyên dụng tiêu tốn bộ nhớ/CPU có chủ đích để chống dò tốc độ cao",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Argon2id / bcrypt\" mang ý nghĩa chuyên môn: Thuật toán băm mật khẩu chuyên dụng tiêu tốn bộ nhớ/CPU có chủ đích để chống dò tốc độ cao."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Credential Stuffing\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Thử đăng nhập tự động bằng cặp email/mật khẩu bị rò rỉ từ các dịch vụ khác"
            ],
            "ans": 3,
            "exp": "\"Credential Stuffing\" được hiểu chính xác là: Thử đăng nhập tự động bằng cặp email/mật khẩu bị rò rỉ từ các dịch vụ khác."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Chính sách mật khẩu an toàn\"?",
            "opts": [
              "Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Chính sách mật khẩu an toàn\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cho phép mật khẩu ngắn 6 ký tự hoặc lưu mã băm MD5 không Salt khiến bảng tài khoản dễ dàng bị tra ngược bằng Rainbow Table.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cho phép mật khẩu ngắn 6 ký tự hoặc lưu mã băm MD5 không Salt khiến bảng tài khoản dễ dàng bị tra ngược bằng Rainbow Table."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Chính sách mật khẩu an toàn\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Nhập Mật khẩu ≥12 ký tự → Kiểm tra Blacklist Lộ lọt → Ghép Salt Ngẫu nhiên 128-bit → Băm Argon2id / bcrypt",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Nhập Mật khẩu ≥12 ký tự → Kiểm tra Blacklist Lộ lọt → Ghép Salt Ngẫu nhiên 128-bit → Băm Argon2id / bcrypt."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Chính sách mật khẩu an toàn\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Theo chuẩn hiện đại NIST SP 800-63B, độ dài mật khẩu (Length ≥ 12–16 ký tự, khuyến khích Passphrase tối đa ≥ 64 ký tự) quan trọng hơn nhiều so với quy tắc ép ký tự phức tạp cứng nhắc hoặc ép đổi mật khẩu định kỳ 30–60 ngày vô lý (vốn khiến người dùng đặt `Matkhau@1`, `Matkhau@2`)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Theo chuẩn hiện đại NIST SP 800-63B, độ dài mật khẩu (Length ≥ 12–16 ký tự, khuyến khích Passphrase tối đa ≥ 64 ký tự) quan trọng hơn nhiều so với quy tắc ép ký tự phức tạp cứng nhắc hoặc ép đổi mật khẩu định kỳ 30–60 ngày vô lý (vốn khiến người dùng đặt `Matkhau@1`, `Matkhau@2`)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Chính sách mật khẩu an toàn\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Chính sách mật khẩu an toàn\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Chính sách mật khẩu an toàn là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Passphrase, Cryptographic Salt), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-63B — Authentication and Lifecycle Management",
          "OWASP Password Storage Cheat Sheet"
        ]
      },
      {
        "id": 18,
        "title": "Bài 18. Xác thực đa yếu tố MFA",
        "simId": "iss-sim-09",
        "labModule": "iam",
        "domain": "auth",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Xác thực đa yếu tố MFA\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Xác thực đa yếu tố MFA\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Multi-Factor Authentication (MFA) yêu cầu kết hợp ít nhất 2 trong 3 nhóm nhân tố độc lập: Thứ bạn biết (Mật khẩu/PIN), Thứ bạn sở hữu (Ứng dụng TOTP RFC 6238, Khóa vật lý FIDO2/WebAuthn) và Thứ thuộc về bản thân bạn (Sinh trắc học vân tay/khuôn mặt xử lý cục bộ trên chip bảo mật).",
          "Không phải mọi phương thức MFA đều mạnh ngang nhau: SMS OTP dễ bị rủi ro SIM Swapping hoặc lừa nhập mã trên trang giả; trong khi MFA chống lừa đảo (Phishing-resistant MFA) như FIDO2/Passkey ràng buộc mật mã trực tiếp với tên miền gốc nên không thể bị đánh cắp qua trang giả mạo.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Xác thực đa yếu tố MFA\" được liên kết trực tiếp với phân hệ \"iam\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Multi-Factor Authentication (MFA)",
            "vi": "Xác thực yêu cầu từ hai nhóm nhân tố bằng chứng độc lập trở lên"
          },
          {
            "en": "TOTP (Time-based One-Time Password)",
            "vi": "Mã xác thực một lần 6 chữ số thay đổi mỗi 30 giây theo chuẩn RFC 6238"
          },
          {
            "en": "Phishing-Resistant MFA",
            "vi": "Xác thực đa yếu tố chống giả mạo tên miền dựa trên mật mã khóa công khai FIDO2/WebAuthn"
          },
          {
            "en": "MFA Fatigue Attack",
            "vi": "Gửi dồn dập yêu cầu xác nhận đẩy để dụ người dùng bấm chấp nhận nhầm"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Xác thực đa yếu tố MFA",
          "nodes": [
            "Nhân tố 1: Mật khẩu",
            "Nhân tố 2: TOTP / Khóa FIDO2",
            "Ràng buộc Tên miền (Origin)",
            "Cấp Phiên Đăng nhập An toàn"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Xác thực đa yếu tố MFA",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Xác thực đa yếu tố MFA: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Nhân tố 1: Mật khẩu"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Nhân tố 2: TOTP / Khóa FIDO2 • Ràng buộc Tên miền (Origin)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cấp Phiên Đăng nhập An toàn"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Xác thực đa yếu tố MFA\": Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tài khoản quản trị máy chủ chỉ bảo vệ bằng mật khẩu đơn lẻ hoặc bị lừa bấm chấp nhận thông báo đẩy liên tục (MFA Fatigue / Push Bombing). Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Xác thực đa yếu tố MFA\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"iam\" trong System Security Lab, quan sát các tham số cấu hình của \"Xác thực đa yếu tố MFA\", đối chiếu 4 thuật ngữ cốt lõi (Multi-Factor Authentication (MFA), TOTP (Time-based One-Time Password), Phishing-Resistant MFA, MFA Fatigue Attack) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Xác thực đa yếu tố MFA\": giả lập tình huống cấu hình lệch chuẩn (Tài khoản quản trị máy chủ chỉ bảo vệ bằng mật khẩu đơn lẻ hoặc bị lừa bấm chấp nhận thông báo ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Xác thực đa yếu tố MFA\" (Tài khoản quản trị máy chủ chỉ bảo vệ bằng mật khẩu đơn lẻ hoặc bị lừa bấm chấp nhận thông báo đẩy liên tục (MFA Fatigue / Push Bombing).). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Xác thực đa yếu tố MFA.",
          "Đã áp dụng cấu hình chuẩn: Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Xác thực đa yếu tố MFA\", thuật ngữ chuyên ngành \"Multi-Factor Authentication (MFA)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Xác thực yêu cầu từ hai nhóm nhân tố bằng chứng độc lập trở lên",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Multi-Factor Authentication (MFA)\" được định nghĩa là: Xác thực yêu cầu từ hai nhóm nhân tố bằng chứng độc lập trở lên. Đây là khái niệm nền tảng cần nắm vững trong Xác thực đa yếu tố MFA."
          },
          {
            "q": "Khái niệm \"TOTP (Time-based One-Time Password)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Mã xác thực một lần 6 chữ số thay đổi mỗi 30 giây theo chuẩn RFC 6238",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"TOTP (Time-based One-Time Password)\" chính là: Mã xác thực một lần 6 chữ số thay đổi mỗi 30 giây theo chuẩn RFC 6238."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Xác thực đa yếu tố MFA\", thành phần hoặc khái niệm \"Phishing-Resistant MFA\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Xác thực đa yếu tố chống giả mạo tên miền dựa trên mật mã khóa công khai FIDO2/WebAuthn",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Phishing-Resistant MFA\" mang ý nghĩa chuyên môn: Xác thực đa yếu tố chống giả mạo tên miền dựa trên mật mã khóa công khai FIDO2/WebAuthn."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"MFA Fatigue Attack\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Gửi dồn dập yêu cầu xác nhận đẩy để dụ người dùng bấm chấp nhận nhầm"
            ],
            "ans": 3,
            "exp": "\"MFA Fatigue Attack\" được hiểu chính xác là: Gửi dồn dập yêu cầu xác nhận đẩy để dụ người dùng bấm chấp nhận nhầm."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Xác thực đa yếu tố MFA\"?",
            "opts": [
              "Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Xác thực đa yếu tố MFA\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tài khoản quản trị máy chủ chỉ bảo vệ bằng mật khẩu đơn lẻ hoặc bị lừa bấm chấp nhận thông báo đẩy liên tục (MFA Fatigue / Push Bombing).",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tài khoản quản trị máy chủ chỉ bảo vệ bằng mật khẩu đơn lẻ hoặc bị lừa bấm chấp nhận thông báo đẩy liên tục (MFA Fatigue / Push Bombing)."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Xác thực đa yếu tố MFA\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Nhân tố 1: Mật khẩu → Nhân tố 2: TOTP / Khóa FIDO2 → Ràng buộc Tên miền (Origin) → Cấp Phiên Đăng nhập An toàn",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Nhân tố 1: Mật khẩu → Nhân tố 2: TOTP / Khóa FIDO2 → Ràng buộc Tên miền (Origin) → Cấp Phiên Đăng nhập An toàn."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Xác thực đa yếu tố MFA\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Multi-Factor Authentication (MFA) yêu cầu kết hợp ít nhất 2 trong 3 nhóm nhân tố độc lập: Thứ bạn biết (Mật khẩu/PIN), Thứ bạn sở hữu (Ứng dụng TOTP RFC 6238, Khóa vật lý FIDO2/WebAuthn) và Thứ thuộc về bản thân bạn (Sinh trắc học vân tay/khuôn mặt xử lý cục bộ trên chip bảo mật)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Multi-Factor Authentication (MFA) yêu cầu kết hợp ít nhất 2 trong 3 nhóm nhân tố độc lập: Thứ bạn biết (Mật khẩu/PIN), Thứ bạn sở hữu (Ứng dụng TOTP RFC 6238, Khóa vật lý FIDO2/WebAuthn) và Thứ thuộc về bản thân bạn (Sinh trắc học vân tay/khuôn mặt xử lý cục bộ trên chip bảo mật)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Xác thực đa yếu tố MFA\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Xác thực đa yếu tố MFA\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Xác thực đa yếu tố MFA là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Multi-Factor Authentication (MFA), TOTP (Time-based One-Time Password)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CISA Implementing Phishing-Resistant MFA Guidance",
          "RFC 6238 — TOTP Algorithm"
        ]
      },
      {
        "id": 19,
        "title": "Bài 19. Single Sign-On, OAuth 2.0 và OpenID Connect",
        "simId": "iss-sim-10",
        "labModule": "api_sec",
        "domain": "auth",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Single Sign-On, OAuth 2.0 và OpenID Connect\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Single Sign-On, OAuth 2.0 và OpenID Connect\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Single Sign-On (SSO) cho phép người dùng đăng nhập một lần tại Identity Provider (IdP) tập trung để truy cập nhiều ứng dụng nội bộ mà không phải nhập lại mật khẩu. OAuth 2.0 là khung ủy quyền truy cập tài nguyên (Authorization), còn OpenID Connect (OIDC) xây dựng trên OAuth 2.0 bổ sung lớp xác thực danh tính thông qua ID Token.",
          "Với ứng dụng web hiện đại và SPA, luồng chuẩn an toàn là Authorization Code Flow kèm PKCE (Proof Key for Code Exchange), ngăn chặn kẻ gian đánh cắp mã ủy quyền trên đường chuyển hướng.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Single Sign-On, OAuth 2.0 và OpenID Connect\" được liên kết trực tiếp với phân hệ \"api_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Single Sign-On (SSO)",
            "vi": "Cơ chế đăng nhập một lần qua IdP tập trung cho hệ sinh thái nhiều ứng dụng"
          },
          {
            "en": "OAuth 2.0",
            "vi": "Giao thức chuẩn công nghiệp phục vụ ủy quyền truy cập API không cần chia sẻ mật khẩu"
          },
          {
            "en": "OpenID Connect (OIDC)",
            "vi": "Lớp xác thực danh tính trên nền OAuth 2.0 cung cấp ID Token định dạng JWT"
          },
          {
            "en": "PKCE (Proof Key for Code Exchange)",
            "vi": "Cơ chế sinh mã thử thách động bảo vệ luồng đổi Authorization Code lấy Token"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Single Sign-On, OAuth 2.0 và OpenID Connect",
          "nodes": [
            "Ứng dụng tạo PKCE Challenge",
            "Đăng nhập tại IdP (SSO)",
            "Nhận Auth Code qua Redirect chuẩn",
            "Đổi Token ở Backend/PKCE"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Single Sign-On, OAuth 2.0 và OpenID Connect",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Single Sign-On, OAuth 2.0 và OpenID Connect: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Ứng dụng tạo PKCE Challenge"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Đăng nhập tại IdP (SSO) • Nhận Auth Code qua Redirect chuẩn"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Đổi Token ở Backend/PKCE"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Single Sign-On, OAuth 2.0 và OpenID Connect\": Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cấu hình `redirect_uri` dùng ký tự đại diện lỏng lẻo hoặc dùng Implicit Flow cũ làm lộ Access Token ngay trên thanh địa chỉ URL. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Single Sign-On, OAuth 2.0 và OpenID Connect\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"api_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Single Sign-On, OAuth 2.0 và OpenID Connect\", đối chiếu 4 thuật ngữ cốt lõi (Single Sign-On (SSO), OAuth 2.0, OpenID Connect (OIDC), PKCE (Proof Key for Code Exchange)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Single Sign-On, OAuth 2.0 và OpenID Connect\": giả lập tình huống cấu hình lệch chuẩn (Cấu hình `redirect_uri` dùng ký tự đại diện lỏng lẻo hoặc dùng Implicit Flow cũ làm lộ Access T...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Single Sign-On, OAuth 2.0 và OpenID Connect\" (Cấu hình `redirect_uri` dùng ký tự đại diện lỏng lẻo hoặc dùng Implicit Flow cũ làm lộ Access Token ngay trên thanh địa chỉ URL.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Single Sign-On, OAuth 2.0 và OpenID Connect.",
          "Đã áp dụng cấu hình chuẩn: Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Single Sign-On, OAuth 2.0 và OpenID Connect\", thuật ngữ chuyên ngành \"Single Sign-On (SSO)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cơ chế đăng nhập một lần qua IdP tập trung cho hệ sinh thái nhiều ứng dụng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Single Sign-On (SSO)\" được định nghĩa là: Cơ chế đăng nhập một lần qua IdP tập trung cho hệ sinh thái nhiều ứng dụng. Đây là khái niệm nền tảng cần nắm vững trong Single Sign-On, OAuth 2.0 và OpenID Connect."
          },
          {
            "q": "Khái niệm \"OAuth 2.0\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Giao thức chuẩn công nghiệp phục vụ ủy quyền truy cập API không cần chia sẻ mật khẩu",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"OAuth 2.0\" chính là: Giao thức chuẩn công nghiệp phục vụ ủy quyền truy cập API không cần chia sẻ mật khẩu."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Single Sign-On, OAuth 2.0 và OpenID Connect\", thành phần hoặc khái niệm \"OpenID Connect (OIDC)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Lớp xác thực danh tính trên nền OAuth 2.0 cung cấp ID Token định dạng JWT",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"OpenID Connect (OIDC)\" mang ý nghĩa chuyên môn: Lớp xác thực danh tính trên nền OAuth 2.0 cung cấp ID Token định dạng JWT."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"PKCE (Proof Key for Code Exchange)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cơ chế sinh mã thử thách động bảo vệ luồng đổi Authorization Code lấy Token"
            ],
            "ans": 3,
            "exp": "\"PKCE (Proof Key for Code Exchange)\" được hiểu chính xác là: Cơ chế sinh mã thử thách động bảo vệ luồng đổi Authorization Code lấy Token."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Single Sign-On, OAuth 2.0 và OpenID Connect\"?",
            "opts": [
              "Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Single Sign-On, OAuth 2.0 và OpenID Connect\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cấu hình `redirect_uri` dùng ký tự đại diện lỏng lẻo hoặc dùng Implicit Flow cũ làm lộ Access Token ngay trên thanh địa chỉ URL.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cấu hình `redirect_uri` dùng ký tự đại diện lỏng lẻo hoặc dùng Implicit Flow cũ làm lộ Access Token ngay trên thanh địa chỉ URL."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Single Sign-On, OAuth 2.0 và OpenID Connect\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Ứng dụng tạo PKCE Challenge → Đăng nhập tại IdP (SSO) → Nhận Auth Code qua Redirect chuẩn → Đổi Token ở Backend/PKCE",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Ứng dụng tạo PKCE Challenge → Đăng nhập tại IdP (SSO) → Nhận Auth Code qua Redirect chuẩn → Đổi Token ở Backend/PKCE."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Single Sign-On, OAuth 2.0 và OpenID Connect\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Single Sign-On (SSO) cho phép người dùng đăng nhập một lần tại Identity Provider (IdP) tập trung để truy cập nhiều ứng dụng nội bộ mà không phải nhập lại mật khẩu. OAuth 2.0 là khung ủy quyền truy cập tài nguyên (Authorization), còn OpenID Connect (OIDC) xây dựng trên OAuth 2.0 bổ sung lớp xác thực danh tính thông qua ID Token."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Single Sign-On (SSO) cho phép người dùng đăng nhập một lần tại Identity Provider (IdP) tập trung để truy cập nhiều ứng dụng nội bộ mà không phải nhập lại mật khẩu. OAuth 2.0 là khung ủy quyền truy cập tài nguyên (Authorization), còn OpenID Connect (OIDC) xây dựng trên OAuth 2.0 bổ sung lớp xác thực danh tính thông qua ID Token."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Single Sign-On, OAuth 2.0 và OpenID Connect\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Single Sign-On, OAuth 2.0 và OpenID Connect\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Single Sign-On, OAuth 2.0 và OpenID Connect là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Single Sign-On (SSO), OAuth 2.0), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "RFC 6749 & OAuth 2.0 Security Best Current Practice (RFC 9700)",
          "OpenID Connect Core 1.0 Specification"
        ]
      },
      {
        "id": 20,
        "title": "Bài 20. Passkey, quản lý phiên và thu hồi quyền truy cập",
        "simId": "iss-sim-24",
        "labModule": "api_sec",
        "domain": "auth",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Passkey, quản lý phiên và thu hồi quyền truy cập\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Passkey, quản lý phiên và thu hồi quyền truy cập\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Passkey (FIDO2/WebAuthn) thay thế mật khẩu bằng cặp khóa bất đối xứng: Khóa riêng nằm an toàn trong phần cứng thiết bị (TPM/Secure Enclave), máy chủ chỉ giữ Khóa công khai — loại bỏ hoàn toàn nguy cơ lộ bảng mật khẩu máy chủ lẫn Phishing tên miền giả.",
          "Sau khi xác thực, hệ thống phải quản lý chặt vòng đời Phiên (Session/Token): tái tạo mã phiên sau đăng nhập (chống Session Fixation), đặt thời gian hết hạn ngắn (Idle & Absolute Timeout), và cung cấp cơ chế Thu hồi tức thì (Session Revocation / Token Blocklist) khi đổi mật khẩu hoặc phát hiện bất thường.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Passkey, quản lý phiên và thu hồi quyền truy cập\" được liên kết trực tiếp với phân hệ \"api_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Passkey (WebAuthn/FIDO2)",
            "vi": "Phương thức đăng nhập không mật khẩu dùng cặp khóa mật mã gắn với tên miền"
          },
          {
            "en": "Session Fixation",
            "vi": "Nguy cơ kẻ tấn công gài trước mã phiên cố định trước khi nạn nhân đăng nhập"
          },
          {
            "en": "Token Revocation",
            "vi": "Thu hồi hiệu lực của phiên hoặc token trước thời điểm hết hạn tự nhiên"
          },
          {
            "en": "Refresh Token Rotation",
            "vi": "Cơ chế cấp Refresh Token mới mỗi lần làm mới và vô hiệu hóa ngay mã cũ"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Passkey, quản lý phiên và thu hồi quyền truy cập",
          "nodes": [
            "Xác thực Passkey / MFA",
            "Sinh Session ID Mới (HttpOnly)",
            "Theo dõi Idle & Absolute TTL",
            "Thu hồi Tức thì khi Khóa/Logout"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Passkey, quản lý phiên và thu hồi quyền truy cập",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Passkey, quản lý phiên và thu hồi quyền truy cập: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Xác thực Passkey / MFA"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Sinh Session ID Mới (HttpOnly) • Theo dõi Idle & Absolute TTL"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Thu hồi Tức thì khi Khóa/Logout"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Passkey, quản lý phiên và thu hồi quyền truy cập\": Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cấp Token có hạn 30 ngày không có cơ chế thu hồi phía máy chủ khiến tài khoản đã bị vô hiệu hóa vẫn tiếp tục gọi được API. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Passkey, quản lý phiên và thu hồi quyền truy cập\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"api_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Passkey, quản lý phiên và thu hồi quyền truy cập\", đối chiếu 4 thuật ngữ cốt lõi (Passkey (WebAuthn/FIDO2), Session Fixation, Token Revocation, Refresh Token Rotation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Passkey, quản lý phiên và thu hồi quyền truy cập\": giả lập tình huống cấu hình lệch chuẩn (Cấp Token có hạn 30 ngày không có cơ chế thu hồi phía máy chủ khiến tài khoản đã bị vô hiệu hóa...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Passkey, quản lý phiên và thu hồi quyền truy cập\" (Cấp Token có hạn 30 ngày không có cơ chế thu hồi phía máy chủ khiến tài khoản đã bị vô hiệu hóa vẫn tiếp tục gọi được API.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Passkey, quản lý phiên và thu hồi quyền truy cập.",
          "Đã áp dụng cấu hình chuẩn: Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Passkey, quản lý phiên và thu hồi quyền truy cập\", thuật ngữ chuyên ngành \"Passkey (WebAuthn/FIDO2)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Phương thức đăng nhập không mật khẩu dùng cặp khóa mật mã gắn với tên miền",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Passkey (WebAuthn/FIDO2)\" được định nghĩa là: Phương thức đăng nhập không mật khẩu dùng cặp khóa mật mã gắn với tên miền. Đây là khái niệm nền tảng cần nắm vững trong Passkey, quản lý phiên và thu hồi quyền truy cập."
          },
          {
            "q": "Khái niệm \"Session Fixation\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Nguy cơ kẻ tấn công gài trước mã phiên cố định trước khi nạn nhân đăng nhập",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Session Fixation\" chính là: Nguy cơ kẻ tấn công gài trước mã phiên cố định trước khi nạn nhân đăng nhập."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Passkey, quản lý phiên và thu hồi quyền truy cập\", thành phần hoặc khái niệm \"Token Revocation\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Thu hồi hiệu lực của phiên hoặc token trước thời điểm hết hạn tự nhiên",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Token Revocation\" mang ý nghĩa chuyên môn: Thu hồi hiệu lực của phiên hoặc token trước thời điểm hết hạn tự nhiên."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Refresh Token Rotation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cơ chế cấp Refresh Token mới mỗi lần làm mới và vô hiệu hóa ngay mã cũ"
            ],
            "ans": 3,
            "exp": "\"Refresh Token Rotation\" được hiểu chính xác là: Cơ chế cấp Refresh Token mới mỗi lần làm mới và vô hiệu hóa ngay mã cũ."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Passkey, quản lý phiên và thu hồi quyền truy cập\"?",
            "opts": [
              "Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Passkey, quản lý phiên và thu hồi quyền truy cập\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cấp Token có hạn 30 ngày không có cơ chế thu hồi phía máy chủ khiến tài khoản đã bị vô hiệu hóa vẫn tiếp tục gọi được API.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cấp Token có hạn 30 ngày không có cơ chế thu hồi phía máy chủ khiến tài khoản đã bị vô hiệu hóa vẫn tiếp tục gọi được API."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Passkey, quản lý phiên và thu hồi quyền truy cập\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Xác thực Passkey / MFA → Sinh Session ID Mới (HttpOnly) → Theo dõi Idle & Absolute TTL → Thu hồi Tức thì khi Khóa/Logout",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Xác thực Passkey / MFA → Sinh Session ID Mới (HttpOnly) → Theo dõi Idle & Absolute TTL → Thu hồi Tức thì khi Khóa/Logout."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Passkey, quản lý phiên và thu hồi quyền truy cập\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Passkey (FIDO2/WebAuthn) thay thế mật khẩu bằng cặp khóa bất đối xứng: Khóa riêng nằm an toàn trong phần cứng thiết bị (TPM/Secure Enclave), máy chủ chỉ giữ Khóa công khai — loại bỏ hoàn toàn nguy cơ lộ bảng mật khẩu máy chủ lẫn Phishing tên miền giả."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Passkey (FIDO2/WebAuthn) thay thế mật khẩu bằng cặp khóa bất đối xứng: Khóa riêng nằm an toàn trong phần cứng thiết bị (TPM/Secure Enclave), máy chủ chỉ giữ Khóa công khai — loại bỏ hoàn toàn nguy cơ lộ bảng mật khẩu máy chủ lẫn Phishing tên miền giả."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Passkey, quản lý phiên và thu hồi quyền truy cập\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Passkey, quản lý phiên và thu hồi quyền truy cập\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Passkey, quản lý phiên và thu hồi quyền truy cập là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Passkey (WebAuthn/FIDO2), Session Fixation), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "W3C Web Authentication (WebAuthn) Level 2",
          "OWASP Session Management Cheat Sheet"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 5. BẢO MẬT XÁC THỰC",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 5] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Chính sách mật khẩu an toàn\"?",
          "opts": [
            "Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 17. Chính sách mật khẩu an toàn: Bước 2 (Thực thi Hardening): Cấu hình độ dài mật khẩu tối thiểu ≥ 12 ký tự (≥ 15 cho Admin), đối chiếu danh sách mật khẩu bị lộ phổ biến và băm bằng Argon2id/bcrypt kèm Salt riêng."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 5] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Xác thực đa yếu tố MFA\"?",
          "opts": [
            "Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 18. Xác thực đa yếu tố MFA: Bước 2 (Thực thi Hardening): Bắt buộc bật MFA (ưu tiên FIDO2/Passkey hoặc ứng dụng Authenticator TOTP) cho 100% tài khoản Admin, Giáo viên, VPN và Cloud Console."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 5] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Single Sign-On, OAuth 2.0 và OpenID Connect\"?",
          "opts": [
            "Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 19. Single Sign-On, OAuth 2.0 và OpenID Connect: Bước 2 (Thực thi Hardening): Sử dụng OAuth 2.0 Authorization Code Flow + PKCE, kiểm tra chặt chẽ `redirect_uri` theo danh sách trắng chính xác và xác minh chữ ký JWT của ID Token."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 5] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Passkey, quản lý phiên và thu hồi quyền truy cập\"?",
          "opts": [
            "Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 20. Passkey, quản lý phiên và thu hồi quyền truy cập: Bước 2 (Thực thi Hardening): Đặt Access Token ngắn hạn (5–15 phút), xoay vòng Refresh Token và hủy toàn bộ phiên đang mở ngay khi tài khoản bị khóa hoặc đổi mật khẩu."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 5] Khi kết hợp \"Passphrase\" và \"Passkey (WebAuthn/FIDO2)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (cụm từ mật khẩu dài ghép từ nhiều từ dễ nhớ nhưng có entropy rất cao) vừa kiểm soát chặt (phương thức đăng nhập không mật khẩu dùng cặp khóa mật mã gắn với tên miền)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 5. BẢO MẬT XÁC THỰC giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
