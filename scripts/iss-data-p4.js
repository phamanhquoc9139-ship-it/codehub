/* Học viện CodeHub — Bảo mật Hệ thống Thông tin (ISS_CHAPTERS_P4) */
(function(g){
  g.ISS_CHAPTERS_P4 = [
  {
    "id": 16,
    "title": "CHƯƠNG 16. BẢO MẬT API",
    "desc": "Kiến trúc bảo mật REST API, phân biệt API Key – Access Token – JWT, kiểm soát Rate Limiting/BOLA và quản lý thu hồi khóa bí mật.",
    "lessons": [
      {
        "id": 61,
        "title": "Bài 61. Kiến trúc bảo mật REST API",
        "simId": "iss-sim-22",
        "labModule": "api_sec",
        "domain": "api",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc bảo mật REST API\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc bảo mật REST API\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "REST API là xương sống kết nối giữa giao diện Web/Mobile, Microservices và ứng dụng đối tác. Kiến trúc bảo mật API chuẩn triển khai một lớp API Gateway làm điểm kiểm soát tập trung: kết thúc TLS 1.3, xác thực Token, kiểm tra Schema JSON, áp đặt Rate Limiting và ghi nhật ký truy cập.",
          "Theo OWASP API Security Top 10:2023, rủi ro nguy hiểm số 1 là `API1:2023 Broken Object Level Authorization (BOLA)` — API xác thực đúng người dùng nhưng không kiểm tra xem người dùng đó có quyền sở hữu `id` bản ghi đang truy vấn trên URL (`/api/grades/1024`) hay không.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc bảo mật REST API\" được liên kết trực tiếp với phân hệ \"api_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "API Gateway",
            "vi": "Cổng trung tâm tiếp nhận, xác thực, giới hạn tần suất và định tuyến an toàn các yêu cầu API"
          },
          {
            "en": "BOLA (API1:2023)",
            "vi": "Lỗi ủy quyền cấp đối tượng cho phép đọc/sửa dữ liệu người khác chỉ bằng cách đổi ID trên đường dẫn API"
          },
          {
            "en": "BOPLA (Broken Object Property Level Auth)",
            "vi": "Lỗi cho phép người dùng đọc trường nhạy cảm hoặc ghi đè thuộc tính cấm (Mass Assignment) qua JSON"
          },
          {
            "en": "Schema Validation (OpenAPI)",
            "vi": "Kiểm duyệt chặt cấu trúc, kiểu dữ liệu và kích thước tải trọng JSON theo đặc tả OpenAPI"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc bảo mật REST API",
          "nodes": [
            "Client HTTPS Request",
            "API Gateway (TLS + Rate Limit)",
            "AuthN JWT + AuthZ BOLA Check",
            "Response Lọc Trường Tối thiểu"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc bảo mật REST API",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc bảo mật REST API: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Client HTTPS Request"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "API Gateway (TLS + Rate Limit) • AuthN JWT + AuthZ BOLA Check"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Response Lọc Trường Tối thiểu"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Kiến trúc bảo mật REST API\": Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure). Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "API trả về nguyên bản ghi người dùng từ CSDL bao gồm cả cột `password_hash`, `internal_notes` hoặc thiếu kiểm tra chủ sở hữu đối tượng. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc bảo mật REST API\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure).",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"api_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc bảo mật REST API\", đối chiếu 4 thuật ngữ cốt lõi (API Gateway, BOLA (API1:2023), BOPLA (Broken Object Property Level Auth), Schema Validation (OpenAPI)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc bảo mật REST API\": giả lập tình huống cấu hình lệch chuẩn (API trả về nguyên bản ghi người dùng từ CSDL bao gồm cả cột `password_hash`, `internal_notes` h...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc bảo mật REST API\" (API trả về nguyên bản ghi người dùng từ CSDL bao gồm cả cột `password_hash`, `internal_notes` hoặc thiếu kiểm tra chủ sở hữu đối tượng.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure).\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc bảo mật REST API.",
          "Đã áp dụng cấu hình chuẩn: Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure).",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc bảo mật REST API\", thuật ngữ chuyên ngành \"API Gateway\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cổng trung tâm tiếp nhận, xác thực, giới hạn tần suất và định tuyến an toàn các yêu cầu API",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"API Gateway\" được định nghĩa là: Cổng trung tâm tiếp nhận, xác thực, giới hạn tần suất và định tuyến an toàn các yêu cầu API. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc bảo mật REST API."
          },
          {
            "q": "Khái niệm \"BOLA (API1:2023)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Lỗi ủy quyền cấp đối tượng cho phép đọc/sửa dữ liệu người khác chỉ bằng cách đổi ID trên đường dẫn API",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"BOLA (API1:2023)\" chính là: Lỗi ủy quyền cấp đối tượng cho phép đọc/sửa dữ liệu người khác chỉ bằng cách đổi ID trên đường dẫn API."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc bảo mật REST API\", thành phần hoặc khái niệm \"BOPLA (Broken Object Property Level Auth)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Lỗi cho phép người dùng đọc trường nhạy cảm hoặc ghi đè thuộc tính cấm (Mass Assignment) qua JSON",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"BOPLA (Broken Object Property Level Auth)\" mang ý nghĩa chuyên môn: Lỗi cho phép người dùng đọc trường nhạy cảm hoặc ghi đè thuộc tính cấm (Mass Assignment) qua JSON."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Schema Validation (OpenAPI)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Kiểm duyệt chặt cấu trúc, kiểu dữ liệu và kích thước tải trọng JSON theo đặc tả OpenAPI"
            ],
            "ans": 3,
            "exp": "\"Schema Validation (OpenAPI)\" được hiểu chính xác là: Kiểm duyệt chặt cấu trúc, kiểu dữ liệu và kích thước tải trọng JSON theo đặc tả OpenAPI."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc bảo mật REST API\"?",
            "opts": [
              "Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure).",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure)."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc bảo mật REST API\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "API trả về nguyên bản ghi người dùng từ CSDL bao gồm cả cột `password_hash`, `internal_notes` hoặc thiếu kiểm tra chủ sở hữu đối tượng.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: API trả về nguyên bản ghi người dùng từ CSDL bao gồm cả cột `password_hash`, `internal_notes` hoặc thiếu kiểm tra chủ sở hữu đối tượng."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc bảo mật REST API\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Client HTTPS Request → API Gateway (TLS + Rate Limit) → AuthN JWT + AuthZ BOLA Check → Response Lọc Trường Tối thiểu",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Client HTTPS Request → API Gateway (TLS + Rate Limit) → AuthN JWT + AuthZ BOLA Check → Response Lọc Trường Tối thiểu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc bảo mật REST API\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "REST API là xương sống kết nối giữa giao diện Web/Mobile, Microservices và ứng dụng đối tác. Kiến trúc bảo mật API chuẩn triển khai một lớp API Gateway làm điểm kiểm soát tập trung: kết thúc TLS 1.3, xác thực Token, kiểm tra Schema JSON, áp đặt Rate Limiting và ghi nhật ký truy cập."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: REST API là xương sống kết nối giữa giao diện Web/Mobile, Microservices và ứng dụng đối tác. Kiến trúc bảo mật API chuẩn triển khai một lớp API Gateway làm điểm kiểm soát tập trung: kết thúc TLS 1.3, xác thực Token, kiểm tra Schema JSON, áp đặt Rate Limiting và ghi nhật ký truy cập."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc bảo mật REST API\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc bảo mật REST API\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc bảo mật REST API là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (API Gateway, BOLA (API1:2023)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure).\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP API Security Top 10:2023 Official Release",
          "NIST SP 800-204 — Security Strategies for Microservices-based Application Systems"
        ]
      },
      {
        "id": 62,
        "title": "Bài 62. API Key, Access Token và JWT",
        "simId": "iss-sim-24",
        "labModule": "api_sec",
        "domain": "api",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"API Key, Access Token và JWT\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"API Key, Access Token và JWT\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Cần phân biệt rạch ròi 3 khái niệm: `API Key` định danh Dự án/Ứng dụng gọi dịch vụ (thường dùng cho Server-to-Server hoặc đo hạn ngạch, không đại diện danh tính cá nhân người dùng cuối); `Access Token` là mã ủy quyền ngắn hạn cấp cho phiên người dùng; còn `JWT` (JSON Web Token — `Header.Payload.Signature`) là định dạng token tự chứa được ký số bằng HMAC-SHA256 hoặc RS256/ES256.",
          "Lưu ý sống còn về JWT: Phần `Payload` của JWT chỉ được mã hóa Base64URL (ai cũng giải mã đọc được bằng mắt thường!), KHÔNG PHẢI được mã hóa bí mật — tuyệt đối không nhét mật khẩu hay dữ liệu nhạy cảm vào JWT Payload, và máy chủ bắt buộc kiểm tra chặt thuật toán ký (`alg`), chữ ký, `iss`, `aud` và hạn `exp`.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"API Key, Access Token và JWT\" được liên kết trực tiếp với phân hệ \"api_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "API Key vs Access Token",
            "vi": "API Key định danh ứng dụng/dịch vụ gọi; Access Token mang quyền ủy quyền tạm thời của chủ thể"
          },
          {
            "en": "JSON Web Token (JWT - RFC 7519)",
            "vi": "Chuẩn token gồm 3 phần Header.Payload.Signature được ký số chống giả mạo nội dung"
          },
          {
            "en": "JWT Signature Verification",
            "vi": "Bước bắt buộc ở máy chủ dùng khóa bí mật/công khai kiểm chứng token không bị chỉnh sửa"
          },
          {
            "en": "Short-Lived Token (TTL)",
            "vi": "Thiết lập thời gian sống ngắn hạn cho Access Token để giảm thiểu rủi ro nếu token bị lộ"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: API Key, Access Token và JWT",
          "nodes": [
            "Xác thực Danh tính",
            "Ký Phát JWT (ES256/RS256 + exp)",
            "Gửi Authorization: Bearer",
            "Server Verify Signature + Claims"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — API Key, Access Token và JWT",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho API Key, Access Token và JWT: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Xác thực Danh tính"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Ký Phát JWT (ES256/RS256 + exp) • Gửi Authorization: Bearer"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Server Verify Signature + Claims"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"API Key, Access Token và JWT\": Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Dùng hàm `jwt.decode()` chỉ giải mã đọc Payload mà quên gọi `jwt.verify()` kiểm tra chữ ký mật mã của Token! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"API Key, Access Token và JWT\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"api_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"API Key, Access Token và JWT\", đối chiếu 4 thuật ngữ cốt lõi (API Key vs Access Token, JSON Web Token (JWT - RFC 7519), JWT Signature Verification, Short-Lived Token (TTL)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"API Key, Access Token và JWT\": giả lập tình huống cấu hình lệch chuẩn (Dùng hàm `jwt.decode()` chỉ giải mã đọc Payload mà quên gọi `jwt.verify()` kiểm tra chữ ký mật ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"API Key, Access Token và JWT\" (Dùng hàm `jwt.decode()` chỉ giải mã đọc Payload mà quên gọi `jwt.verify()` kiểm tra chữ ký mật mã của Token!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến API Key, Access Token và JWT.",
          "Đã áp dụng cấu hình chuẩn: Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"API Key, Access Token và JWT\", thuật ngữ chuyên ngành \"API Key vs Access Token\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "API Key định danh ứng dụng/dịch vụ gọi; Access Token mang quyền ủy quyền tạm thời của chủ thể",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"API Key vs Access Token\" được định nghĩa là: API Key định danh ứng dụng/dịch vụ gọi; Access Token mang quyền ủy quyền tạm thời của chủ thể. Đây là khái niệm nền tảng cần nắm vững trong API Key, Access Token và JWT."
          },
          {
            "q": "Khái niệm \"JSON Web Token (JWT - RFC 7519)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chuẩn token gồm 3 phần Header.Payload.Signature được ký số chống giả mạo nội dung",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"JSON Web Token (JWT - RFC 7519)\" chính là: Chuẩn token gồm 3 phần Header.Payload.Signature được ký số chống giả mạo nội dung."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"API Key, Access Token và JWT\", thành phần hoặc khái niệm \"JWT Signature Verification\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bước bắt buộc ở máy chủ dùng khóa bí mật/công khai kiểm chứng token không bị chỉnh sửa",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"JWT Signature Verification\" mang ý nghĩa chuyên môn: Bước bắt buộc ở máy chủ dùng khóa bí mật/công khai kiểm chứng token không bị chỉnh sửa."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Short-Lived Token (TTL)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Thiết lập thời gian sống ngắn hạn cho Access Token để giảm thiểu rủi ro nếu token bị lộ"
            ],
            "ans": 3,
            "exp": "\"Short-Lived Token (TTL)\" được hiểu chính xác là: Thiết lập thời gian sống ngắn hạn cho Access Token để giảm thiểu rủi ro nếu token bị lộ."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"API Key, Access Token và JWT\"?",
            "opts": [
              "Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"API Key, Access Token và JWT\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Dùng hàm `jwt.decode()` chỉ giải mã đọc Payload mà quên gọi `jwt.verify()` kiểm tra chữ ký mật mã của Token!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Dùng hàm `jwt.decode()` chỉ giải mã đọc Payload mà quên gọi `jwt.verify()` kiểm tra chữ ký mật mã của Token!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"API Key, Access Token và JWT\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Xác thực Danh tính → Ký Phát JWT (ES256/RS256 + exp) → Gửi Authorization: Bearer → Server Verify Signature + Claims",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Xác thực Danh tính → Ký Phát JWT (ES256/RS256 + exp) → Gửi Authorization: Bearer → Server Verify Signature + Claims."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"API Key, Access Token và JWT\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Cần phân biệt rạch ròi 3 khái niệm: `API Key` định danh Dự án/Ứng dụng gọi dịch vụ (thường dùng cho Server-to-Server hoặc đo hạn ngạch, không đại diện danh tính cá nhân người dùng cuối); `Access Token` là mã ủy quyền ngắn hạn cấp cho phiên người dùng; còn `JWT` (JSON Web Token — `Header.Payload.Signature`) là định dạng token tự chứa được ký số bằng HMAC-SHA256 hoặc RS256/ES256."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Cần phân biệt rạch ròi 3 khái niệm: `API Key` định danh Dự án/Ứng dụng gọi dịch vụ (thường dùng cho Server-to-Server hoặc đo hạn ngạch, không đại diện danh tính cá nhân người dùng cuối); `Access Token` là mã ủy quyền ngắn hạn cấp cho phiên người dùng; còn `JWT` (JSON Web Token — `Header.Payload.Signature`) là định dạng token tự chứa được ký số bằng HMAC-SHA256 hoặc RS256/ES256."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"API Key, Access Token và JWT\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"API Key, Access Token và JWT\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "API Key, Access Token và JWT là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (API Key vs Access Token, JSON Web Token (JWT - RFC 7519)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "RFC 7519 (JSON Web Token) & RFC 8725 (JWT Best Current Practices)",
          "OWASP JSON Web Token Cheat Sheet"
        ]
      },
      {
        "id": 63,
        "title": "Bài 63. Rate Limiting và kiểm soát quyền truy cập",
        "simId": "iss-sim-22",
        "labModule": "api_sec",
        "domain": "api",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Rate Limiting và kiểm soát quyền truy cập\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Rate Limiting và kiểm soát quyền truy cập\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Rate Limiting và Throttling (`API4:2023 Unrestricted Resource Consumption`) bảo vệ hệ thống khỏi tấn công dò mật khẩu (Brute-force), cào dữ liệu hàng loạt (Scraping), làm cạn kiệt tài nguyên máy chủ hoặc làm bùng nổ hóa đơn dịch vụ đám mây/AI trả phí theo lượt gọi.",
          "Hệ thống cần áp dụng giới hạn đa tầng: giới hạn theo IP cho endpoint đăng nhập/OTP (ví dụ tối đa 5 lần/phút), giới hạn theo User ID/API Key cho nghiệp vụ tạo đề kiểm tra, giới hạn kích thước body tải lên (`Payload Size Limit`) và giới hạn số bản ghi phân trang (`Pagination Limit ≤ 100`).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Rate Limiting và kiểm soát quyền truy cập\" được liên kết trực tiếp với phân hệ \"api_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Rate Limiting (HTTP 429)",
            "vi": "Giới hạn số lượng yêu cầu tối đa một chủ thể được gửi trong một cửa sổ thời gian xác định"
          },
          {
            "en": "Token Bucket / Sliding Window",
            "vi": "Các thuật toán đếm và điều tiết lưu lượng yêu cầu mượt mà, chính xác trên API Gateway"
          },
          {
            "en": "Pagination & Payload Limit",
            "vi": "Giới hạn số dòng trả về mỗi trang và dung lượng JSON tối đa chống tràn bộ nhớ máy chủ"
          },
          {
            "en": "Scope-Based Authorization",
            "vi": "Kiểm tra phạm vi quyền chi tiết gắn trong Token (như grades:read khác với grades:write)"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Rate Limiting và kiểm soát quyền truy cập",
          "nodes": [
            "Nhận Request API",
            "Kiểm tra Bucket Rate Limit",
            "Kiểm tra Payload & Pagination",
            "Kiểm tra Scope/Role → Xử lý"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Rate Limiting và kiểm soát quyền truy cập",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Rate Limiting và kiểm soát quyền truy cập: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Nhận Request API"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kiểm tra Bucket Rate Limit • Kiểm tra Payload & Pagination"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Kiểm tra Scope/Role → Xử lý"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Rate Limiting và kiểm soát quyền truy cập\": Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Endpoint gửi mã OTP hoặc gọi dịch vụ xử lý nặng không có Rate Limit khiến kẻ xấu gửi 100.000 yêu cầu trong vài phút gây nghẽn toàn hệ thống. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Rate Limiting và kiểm soát quyền truy cập\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"api_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Rate Limiting và kiểm soát quyền truy cập\", đối chiếu 4 thuật ngữ cốt lõi (Rate Limiting (HTTP 429), Token Bucket / Sliding Window, Pagination & Payload Limit, Scope-Based Authorization) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Rate Limiting và kiểm soát quyền truy cập\": giả lập tình huống cấu hình lệch chuẩn (Endpoint gửi mã OTP hoặc gọi dịch vụ xử lý nặng không có Rate Limit khiến kẻ xấu gửi 100.000 yê...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Rate Limiting và kiểm soát quyền truy cập\" (Endpoint gửi mã OTP hoặc gọi dịch vụ xử lý nặng không có Rate Limit khiến kẻ xấu gửi 100.000 yêu cầu trong vài phút gây nghẽn toàn hệ thống.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Rate Limiting và kiểm soát quyền truy cập.",
          "Đã áp dụng cấu hình chuẩn: Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Rate Limiting và kiểm soát quyền truy cập\", thuật ngữ chuyên ngành \"Rate Limiting (HTTP 429)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Giới hạn số lượng yêu cầu tối đa một chủ thể được gửi trong một cửa sổ thời gian xác định",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Rate Limiting (HTTP 429)\" được định nghĩa là: Giới hạn số lượng yêu cầu tối đa một chủ thể được gửi trong một cửa sổ thời gian xác định. Đây là khái niệm nền tảng cần nắm vững trong Rate Limiting và kiểm soát quyền truy cập."
          },
          {
            "q": "Khái niệm \"Token Bucket / Sliding Window\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Các thuật toán đếm và điều tiết lưu lượng yêu cầu mượt mà, chính xác trên API Gateway",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Token Bucket / Sliding Window\" chính là: Các thuật toán đếm và điều tiết lưu lượng yêu cầu mượt mà, chính xác trên API Gateway."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Rate Limiting và kiểm soát quyền truy cập\", thành phần hoặc khái niệm \"Pagination & Payload Limit\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Giới hạn số dòng trả về mỗi trang và dung lượng JSON tối đa chống tràn bộ nhớ máy chủ",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Pagination & Payload Limit\" mang ý nghĩa chuyên môn: Giới hạn số dòng trả về mỗi trang và dung lượng JSON tối đa chống tràn bộ nhớ máy chủ."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Scope-Based Authorization\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Kiểm tra phạm vi quyền chi tiết gắn trong Token (như grades:read khác với grades:write)"
            ],
            "ans": 3,
            "exp": "\"Scope-Based Authorization\" được hiểu chính xác là: Kiểm tra phạm vi quyền chi tiết gắn trong Token (như grades:read khác với grades:write)."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Rate Limiting và kiểm soát quyền truy cập\"?",
            "opts": [
              "Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Rate Limiting và kiểm soát quyền truy cập\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Endpoint gửi mã OTP hoặc gọi dịch vụ xử lý nặng không có Rate Limit khiến kẻ xấu gửi 100.000 yêu cầu trong vài phút gây nghẽn toàn hệ thống.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Endpoint gửi mã OTP hoặc gọi dịch vụ xử lý nặng không có Rate Limit khiến kẻ xấu gửi 100.000 yêu cầu trong vài phút gây nghẽn toàn hệ thống."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Rate Limiting và kiểm soát quyền truy cập\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Nhận Request API → Kiểm tra Bucket Rate Limit → Kiểm tra Payload & Pagination → Kiểm tra Scope/Role → Xử lý",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Nhận Request API → Kiểm tra Bucket Rate Limit → Kiểm tra Payload & Pagination → Kiểm tra Scope/Role → Xử lý."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Rate Limiting và kiểm soát quyền truy cập\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Rate Limiting và Throttling (`API4:2023 Unrestricted Resource Consumption`) bảo vệ hệ thống khỏi tấn công dò mật khẩu (Brute-force), cào dữ liệu hàng loạt (Scraping), làm cạn kiệt tài nguyên máy chủ hoặc làm bùng nổ hóa đơn dịch vụ đám mây/AI trả phí theo lượt gọi."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Rate Limiting và Throttling (`API4:2023 Unrestricted Resource Consumption`) bảo vệ hệ thống khỏi tấn công dò mật khẩu (Brute-force), cào dữ liệu hàng loạt (Scraping), làm cạn kiệt tài nguyên máy chủ hoặc làm bùng nổ hóa đơn dịch vụ đám mây/AI trả phí theo lượt gọi."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Rate Limiting và kiểm soát quyền truy cập\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Rate Limiting và kiểm soát quyền truy cập\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Rate Limiting và kiểm soát quyền truy cập là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Rate Limiting (HTTP 429), Token Bucket / Sliding Window), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP API4:2023 Unrestricted Resource Consumption",
          "IETF HTTP 429 Too Many Requests Specification"
        ]
      },
      {
        "id": 64,
        "title": "Bài 64. Quản lý bí mật và thu hồi khóa bị lộ",
        "simId": "iss-sim-23",
        "labModule": "secret_mgmt",
        "domain": "api",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý bí mật và thu hồi khóa bị lộ\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý bí mật và thu hồi khóa bị lộ\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Thông tin bí mật ứng dụng (API Key trả phí, Database Password, JWT Signing Secret, Khóa riêng TLS, Khóa `service_role`) tuyệt đối phải nằm hoàn toàn ở phía Backend / Edge Function / Secret Manager — mọi chuỗi đưa xuống trình duyệt đều được xem là công khai vì người dùng chỉ cần bấm F12 DevTools (Network/Sources) là đọc được toàn bộ.",
          "Khi phát hiện một khóa API bị lộ trong mã nguồn hoặc kho Git: chỉ xóa dòng mã ở commit mới là **KHÔNG ĐỦ** (vì khóa vẫn nằm nguyên trong lịch sử Git và bộ nhớ đệm của các bot quét tự động!). Quy trình bắt buộc là: **Thu hồi ngay lập tức (Revoke)** trên bảng điều khiển nhà cung cấp → Sinh khóa mới đặt vào Secret Manager phía máy chủ → Kiểm tra nhật ký sử dụng bất thường.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý bí mật và thu hồi khóa bị lộ\" được liên kết trực tiếp với phân hệ \"secret_mgmt\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Backend Proxy Pattern",
            "vi": "Mô hình trình duyệt gọi lên máy chủ nội bộ đã xác thực, máy chủ mới đính khóa bí mật gọi dịch vụ ngoài"
          },
          {
            "en": "Immediate Key Revocation",
            "vi": "Hủy hiệu lực vĩnh viễn ngay lập tức một khóa đã bị rò rỉ trên hệ thống của nhà cung cấp"
          },
          {
            "en": "Key Rotation (Zero-Downtime)",
            "vi": "Quy trình hỗ trợ song song khóa mới – khóa cũ ngắn hạn để chuyển đổi mượt rồi hủy khóa cũ"
          },
          {
            "en": "Git History Exposure",
            "vi": "Rủi ro khóa bí mật vẫn tồn tại vĩnh viễn trong lịch sử các commit cũ dù đã xóa ở tệp hiện tại"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý bí mật và thu hồi khóa bị lộ",
          "nodes": [
            "Phát hiện Khóa Bị Lộ",
            "Bước 1: REVOKE Khóa Cũ Ngay!",
            "Bước 2: Cấp Khóa Mới vào Server Vault",
            "Bước 3: Rà Nhật ký Lạm dụng"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý bí mật và thu hồi khóa bị lộ",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý bí mật và thu hồi khóa bị lộ: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Phát hiện Khóa Bị Lộ"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Bước 1: REVOKE Khóa Cũ Ngay! • Bước 2: Cấp Khóa Mới vào Server Vault"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Bước 3: Rà Nhật ký Lạm dụng"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Quản lý bí mật và thu hồi khóa bị lộ\": Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Xóa dòng chứa API Key bị lộ trong tệp JS rồi commit đè lên GitHub nhưng không thu hồi khóa trên trang quản trị nhà cung cấp dịch vụ. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý bí mật và thu hồi khóa bị lộ\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"secret_mgmt\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý bí mật và thu hồi khóa bị lộ\", đối chiếu 4 thuật ngữ cốt lõi (Backend Proxy Pattern, Immediate Key Revocation, Key Rotation (Zero-Downtime), Git History Exposure) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý bí mật và thu hồi khóa bị lộ\": giả lập tình huống cấu hình lệch chuẩn (Xóa dòng chứa API Key bị lộ trong tệp JS rồi commit đè lên GitHub nhưng không thu hồi khóa trên...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý bí mật và thu hồi khóa bị lộ\" (Xóa dòng chứa API Key bị lộ trong tệp JS rồi commit đè lên GitHub nhưng không thu hồi khóa trên trang quản trị nhà cung cấp dịch vụ.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý bí mật và thu hồi khóa bị lộ.",
          "Đã áp dụng cấu hình chuẩn: Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý bí mật và thu hồi khóa bị lộ\", thuật ngữ chuyên ngành \"Backend Proxy Pattern\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mô hình trình duyệt gọi lên máy chủ nội bộ đã xác thực, máy chủ mới đính khóa bí mật gọi dịch vụ ngoài",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Backend Proxy Pattern\" được định nghĩa là: Mô hình trình duyệt gọi lên máy chủ nội bộ đã xác thực, máy chủ mới đính khóa bí mật gọi dịch vụ ngoài. Đây là khái niệm nền tảng cần nắm vững trong Quản lý bí mật và thu hồi khóa bị lộ."
          },
          {
            "q": "Khái niệm \"Immediate Key Revocation\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Hủy hiệu lực vĩnh viễn ngay lập tức một khóa đã bị rò rỉ trên hệ thống của nhà cung cấp",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Immediate Key Revocation\" chính là: Hủy hiệu lực vĩnh viễn ngay lập tức một khóa đã bị rò rỉ trên hệ thống của nhà cung cấp."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý bí mật và thu hồi khóa bị lộ\", thành phần hoặc khái niệm \"Key Rotation (Zero-Downtime)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy trình hỗ trợ song song khóa mới – khóa cũ ngắn hạn để chuyển đổi mượt rồi hủy khóa cũ",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Key Rotation (Zero-Downtime)\" mang ý nghĩa chuyên môn: Quy trình hỗ trợ song song khóa mới – khóa cũ ngắn hạn để chuyển đổi mượt rồi hủy khóa cũ."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Git History Exposure\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Rủi ro khóa bí mật vẫn tồn tại vĩnh viễn trong lịch sử các commit cũ dù đã xóa ở tệp hiện tại"
            ],
            "ans": 3,
            "exp": "\"Git History Exposure\" được hiểu chính xác là: Rủi ro khóa bí mật vẫn tồn tại vĩnh viễn trong lịch sử các commit cũ dù đã xóa ở tệp hiện tại."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý bí mật và thu hồi khóa bị lộ\"?",
            "opts": [
              "Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý bí mật và thu hồi khóa bị lộ\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Xóa dòng chứa API Key bị lộ trong tệp JS rồi commit đè lên GitHub nhưng không thu hồi khóa trên trang quản trị nhà cung cấp dịch vụ.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Xóa dòng chứa API Key bị lộ trong tệp JS rồi commit đè lên GitHub nhưng không thu hồi khóa trên trang quản trị nhà cung cấp dịch vụ."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý bí mật và thu hồi khóa bị lộ\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Phát hiện Khóa Bị Lộ → Bước 1: REVOKE Khóa Cũ Ngay! → Bước 2: Cấp Khóa Mới vào Server Vault → Bước 3: Rà Nhật ký Lạm dụng",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Phát hiện Khóa Bị Lộ → Bước 1: REVOKE Khóa Cũ Ngay! → Bước 2: Cấp Khóa Mới vào Server Vault → Bước 3: Rà Nhật ký Lạm dụng."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý bí mật và thu hồi khóa bị lộ\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Thông tin bí mật ứng dụng (API Key trả phí, Database Password, JWT Signing Secret, Khóa riêng TLS, Khóa `service_role`) tuyệt đối phải nằm hoàn toàn ở phía Backend / Edge Function / Secret Manager — mọi chuỗi đưa xuống trình duyệt đều được xem là công khai vì người dùng chỉ cần bấm F12 DevTools (Network/Sources) là đọc được toàn bộ."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Thông tin bí mật ứng dụng (API Key trả phí, Database Password, JWT Signing Secret, Khóa riêng TLS, Khóa `service_role`) tuyệt đối phải nằm hoàn toàn ở phía Backend / Edge Function / Secret Manager — mọi chuỗi đưa xuống trình duyệt đều được xem là công khai vì người dùng chỉ cần bấm F12 DevTools (Network/Sources) là đọc được toàn bộ."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý bí mật và thu hồi khóa bị lộ\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý bí mật và thu hồi khóa bị lộ\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Quản lý bí mật và thu hồi khóa bị lộ là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Backend Proxy Pattern, Immediate Key Revocation), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP Secrets Management Cheat Sheet",
          "GitHub Docs — Remediating a Leaked Secret"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 16. BẢO MẬT API",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 16] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc bảo mật REST API\"?",
          "opts": [
            "Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure).",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 61. Kiến trúc bảo mật REST API: Bước 2 (Thực thi Hardening): Đặt mọi endpoint dưới API Gateway HTTPS, kiểm tra quyền sở hữu cấp đối tượng (BOLA check) và chỉ trả về đúng các trường JSON cần thiết (tránh Excessive Data Exposure)."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 16] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"API Key, Access Token và JWT\"?",
          "opts": [
            "Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 62. API Key, Access Token và JWT: Bước 2 (Thực thi Hardening): Cố định thuật toán xác minh chữ ký JWT ở phía máy chủ (chặn tấn công `alg: none`), đặt `exp` ngắn hạn (5–15 phút) và không lưu thông tin mật trong Payload."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 16] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Rate Limiting và kiểm soát quyền truy cập\"?",
          "opts": [
            "Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 63. Rate Limiting và kiểm soát quyền truy cập: Bước 2 (Thực thi Hardening): Áp dụng thuật toán Token Bucket / Sliding Window Rate Limiting riêng cho từng nhóm endpoint, trả mã `HTTP 429 Too Many Requests` và giới hạn phân trang."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 16] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý bí mật và thu hồi khóa bị lộ\"?",
          "opts": [
            "Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 64. Quản lý bí mật và thu hồi khóa bị lộ: Bước 2 (Thực thi Hardening): Lưu 100% khóa bí mật trong Secret Manager / Biến môi trường máy chủ, gọi dịch vụ ngoài qua Backend Proxy và thực hành quy trình Revoke & Rotate tức thì khi lộ khóa."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 16] Khi kết hợp \"API Gateway\" và \"Backend Proxy Pattern\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (cổng trung tâm tiếp nhận, xác thực, giới hạn tần suất và định tuyến an toàn các yêu cầu api) vừa kiểm soát chặt (mô hình trình duyệt gọi lên máy chủ nội bộ đã xác thực, máy chủ mới đính khóa bí mật gọi dịch vụ ngoài)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 16. BẢO MẬT API giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 17,
    "title": "CHƯƠNG 17. BẢO MẬT MÃ NGUỒN VÀ DEVSECOPS",
    "desc": "Quy tắc Secure Coding, chống lộ bí mật trên Git/GitHub, bảo mật chuỗi cung ứng thư viện phụ thuộc và tích hợp bảo mật tự động vào CI/CD.",
    "lessons": [
      {
        "id": 65,
        "title": "Bài 65. Secure Coding và kiểm tra mã nguồn",
        "simId": "iss-sim-27",
        "labModule": "devsecops",
        "domain": "devsecops",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Secure Coding và kiểm tra mã nguồn\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Secure Coding và kiểm tra mã nguồn\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Secure Coding (Lập trình an toàn) ngăn chặn lỗ hổng ngay từ từng dòng lệnh: không bao giờ dùng cơ chế thực thi chuỗi mã tùy ý (eval / Function constructor), ghép chuỗi câu lệnh hệ thống shell với đầu vào người dùng hay nối chuỗi SQL; xử lý ngoại lệ an toàn không trả Stack Trace nội bộ ra màn hình người dùng; và dùng kiểu dữ liệu chặt chẽ.",
          "Công cụ Phân tích mã nguồn tĩnh (SAST — như Semgrep, CodeQL, SonarQube, ESLint Security) quét cây cú pháp trừu tượng (AST) của mã nguồn ngay trong lúc lập trình để chỉ ra các mẫu hàm nguy hiểm (Dangerous Sinks) trước khi mã được gộp nhánh.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Secure Coding và kiểm tra mã nguồn\" được liên kết trực tiếp với phân hệ \"devsecops\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Secure Coding Standards",
            "vi": "Bộ quy tắc lập trình an toàn loại bỏ các hàm nguy hiểm và mẫu xử lý dữ liệu sai lầm"
          },
          {
            "en": "SAST (Static Application Security Testing)",
            "vi": "Phân tích bảo mật mã nguồn tĩnh không cần chạy chương trình để tìm lỗ hổng sớm"
          },
          {
            "en": "Dangerous Sinks (Dynamic Code / innerHTML)",
            "vi": "Các hàm thực thi mã động hoặc kết xuất thô cực kỳ nguy hiểm nếu nhận dữ liệu chưa kiểm duyệt"
          },
          {
            "en": "Safe Error Handling",
            "vi": "Ghi chi tiết lỗi kỹ thuật vào log nội bộ nhưng chỉ trả thông báo thân thiện, chung cho người dùng"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Secure Coding và kiểm tra mã nguồn",
          "nodes": [
            "Viết Mã Theo Chuẩn An toàn",
            "IDE Linter + Pre-commit Check",
            "Quét SAST (AST Analysis)",
            "Peer Code Review & Merge"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Secure Coding và kiểm tra mã nguồn",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Secure Coding và kiểm tra mã nguồn: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Viết Mã Theo Chuẩn An toàn"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "IDE Linter + Pre-commit Check • Quét SAST (AST Analysis)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Peer Code Review & Merge"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Secure Coding và kiểm tra mã nguồn\": Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Thực thi trực tiếp chuỗi biểu thức người dùng nhập vào hoặc trả nguyên thông báo lỗi kèm đường dẫn máy chủ/câu lệnh SQL ra giao diện. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Secure Coding và kiểm tra mã nguồn\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"devsecops\" trong System Security Lab, quan sát các tham số cấu hình của \"Secure Coding và kiểm tra mã nguồn\", đối chiếu 4 thuật ngữ cốt lõi (Secure Coding Standards, SAST (Static Application Security Testing), Dangerous Sinks (Dynamic Code / innerHTML), Safe Error Handling) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Secure Coding và kiểm tra mã nguồn\": giả lập tình huống cấu hình lệch chuẩn (Thực thi trực tiếp chuỗi biểu thức người dùng nhập vào hoặc trả nguyên thông báo lỗi kèm đường ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Secure Coding và kiểm tra mã nguồn\" (Thực thi trực tiếp chuỗi biểu thức người dùng nhập vào hoặc trả nguyên thông báo lỗi kèm đường dẫn máy chủ/câu lệnh SQL ra giao diện.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Secure Coding và kiểm tra mã nguồn.",
          "Đã áp dụng cấu hình chuẩn: Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Secure Coding và kiểm tra mã nguồn\", thuật ngữ chuyên ngành \"Secure Coding Standards\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Bộ quy tắc lập trình an toàn loại bỏ các hàm nguy hiểm và mẫu xử lý dữ liệu sai lầm",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Secure Coding Standards\" được định nghĩa là: Bộ quy tắc lập trình an toàn loại bỏ các hàm nguy hiểm và mẫu xử lý dữ liệu sai lầm. Đây là khái niệm nền tảng cần nắm vững trong Secure Coding và kiểm tra mã nguồn."
          },
          {
            "q": "Khái niệm \"SAST (Static Application Security Testing)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Phân tích bảo mật mã nguồn tĩnh không cần chạy chương trình để tìm lỗ hổng sớm",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"SAST (Static Application Security Testing)\" chính là: Phân tích bảo mật mã nguồn tĩnh không cần chạy chương trình để tìm lỗ hổng sớm."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Secure Coding và kiểm tra mã nguồn\", thành phần hoặc khái niệm \"Dangerous Sinks (Dynamic Code / innerHTML)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Các hàm thực thi mã động hoặc kết xuất thô cực kỳ nguy hiểm nếu nhận dữ liệu chưa kiểm duyệt",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Dangerous Sinks (Dynamic Code / innerHTML)\" mang ý nghĩa chuyên môn: Các hàm thực thi mã động hoặc kết xuất thô cực kỳ nguy hiểm nếu nhận dữ liệu chưa kiểm duyệt."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Safe Error Handling\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Ghi chi tiết lỗi kỹ thuật vào log nội bộ nhưng chỉ trả thông báo thân thiện, chung cho người dùng"
            ],
            "ans": 3,
            "exp": "\"Safe Error Handling\" được hiểu chính xác là: Ghi chi tiết lỗi kỹ thuật vào log nội bộ nhưng chỉ trả thông báo thân thiện, chung cho người dùng."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Secure Coding và kiểm tra mã nguồn\"?",
            "opts": [
              "Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Secure Coding và kiểm tra mã nguồn\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Thực thi trực tiếp chuỗi biểu thức người dùng nhập vào hoặc trả nguyên thông báo lỗi kèm đường dẫn máy chủ/câu lệnh SQL ra giao diện.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Thực thi trực tiếp chuỗi biểu thức người dùng nhập vào hoặc trả nguyên thông báo lỗi kèm đường dẫn máy chủ/câu lệnh SQL ra giao diện."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Secure Coding và kiểm tra mã nguồn\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Viết Mã Theo Chuẩn An toàn → IDE Linter + Pre-commit Check → Quét SAST (AST Analysis) → Peer Code Review & Merge",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Viết Mã Theo Chuẩn An toàn → IDE Linter + Pre-commit Check → Quét SAST (AST Analysis) → Peer Code Review & Merge."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Secure Coding và kiểm tra mã nguồn\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Secure Coding (Lập trình an toàn) ngăn chặn lỗ hổng ngay từ từng dòng lệnh: không bao giờ dùng cơ chế thực thi chuỗi mã tùy ý (eval / Function constructor), ghép chuỗi câu lệnh hệ thống shell với đầu vào người dùng hay nối chuỗi SQL; xử lý ngoại lệ an toàn không trả Stack Trace nội bộ ra màn hình người dùng; và dùng kiểu dữ liệu chặt chẽ."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Secure Coding (Lập trình an toàn) ngăn chặn lỗ hổng ngay từ từng dòng lệnh: không bao giờ dùng cơ chế thực thi chuỗi mã tùy ý (eval / Function constructor), ghép chuỗi câu lệnh hệ thống shell với đầu vào người dùng hay nối chuỗi SQL; xử lý ngoại lệ an toàn không trả Stack Trace nội bộ ra màn hình người dùng; và dùng kiểu dữ liệu chặt chẽ."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Secure Coding và kiểm tra mã nguồn\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Secure Coding và kiểm tra mã nguồn\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Secure Coding và kiểm tra mã nguồn là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Secure Coding Standards, SAST (Static Application Security Testing)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP Secure Coding Practices Quick Reference Guide",
          "SEI CERT Coding Standards"
        ]
      },
      {
        "id": 66,
        "title": "Bài 66. Quản lý bí mật trong Git và GitHub",
        "simId": "iss-sim-23",
        "labModule": "secret_mgmt",
        "domain": "devsecops",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý bí mật trong Git và GitHub\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý bí mật trong Git và GitHub\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kho mã nguồn Git là nơi xảy ra phần lớn các vụ rò rỉ khóa API và mật khẩu CSDL. Để phòng ngừa tận gốc, mọi dự án bắt buộc cấu hình tệp `.gitignore` ngay từ commit đầu tiên để loại trừ hoàn toàn `.env`, `.env.*`, `*.pem`, `*.key`, `secrets.json`, chỉ commit tệp mẫu rỗng `.env.example` ghi tên biến không chứa giá trị thật.",
          "Cần phân biệt cực rõ biến môi trường Backend với biến môi trường Frontend: các biến có tiền tố `VITE_`, `NEXT_PUBLIC_`, `REACT_APP_` sẽ được trình đóng gói **nhúng thẳng giá trị vào gói JavaScript tải về trình duyệt** — do đó chỉ được chứa cấu hình công khai, tuyệt đối không chứa khóa bí mật! Kết hợp thêm `pre-commit` secret hook và GitHub Push Protection để chặn đứng commit chứa khóa.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý bí mật trong Git và GitHub\" được liên kết trực tiếp với phân hệ \"secret_mgmt\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": ".gitignore & .env.example",
            "vi": "Cấu hình ngăn Git theo dõi tệp biến môi trường thật, chỉ chia sẻ khung tên biến rỗng"
          },
          {
            "en": "Frontend Bundled Env Risk",
            "vi": "Các biến VITE_ / NEXT_PUBLIC_ bị nhúng công khai vào mã JS phía trình duyệt, không hề bí mật"
          },
          {
            "en": "Pre-commit Secret Hook",
            "vi": "Công cụ chạy cục bộ trên máy lập trình viên chặn ngay thao tác git commit nếu phát hiện mẫu khóa"
          },
          {
            "en": "GitHub Push Protection",
            "vi": "Tính năng từ chối lệnh git push lên kho từ xa khi phát hiện chuỗi định dạng khóa dịch vụ"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý bí mật trong Git và GitHub",
          "nodes": [
            "Tạo .gitignore (.env, *.key)",
            "Chỉ Lưu Khóa ở Backend Vault",
            "Pre-commit Secret Scanner",
            "GitHub Push Protection"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý bí mật trong Git và GitHub",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý bí mật trong Git và GitHub: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Tạo .gitignore (.env, *.key)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Chỉ Lưu Khóa ở Backend Vault • Pre-commit Secret Scanner"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "GitHub Push Protection"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Quản lý bí mật trong Git và GitHub\": Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đặt khóa API trả phí vào biến `VITE_GEMINI_API_KEY` tưởng rằng `.env` sẽ ẩn được khóa, khiến khóa bị biên dịch nguyên văn vào tệp `dist/assets/index.js` công khai! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý bí mật trong Git và GitHub\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"secret_mgmt\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý bí mật trong Git và GitHub\", đối chiếu 4 thuật ngữ cốt lõi (.gitignore & .env.example, Frontend Bundled Env Risk, Pre-commit Secret Hook, GitHub Push Protection) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý bí mật trong Git và GitHub\": giả lập tình huống cấu hình lệch chuẩn (Đặt khóa API trả phí vào biến `VITE_GEMINI_API_KEY` tưởng rằng `.env` sẽ ẩn được khóa, khiến kh...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý bí mật trong Git và GitHub\" (Đặt khóa API trả phí vào biến `VITE_GEMINI_API_KEY` tưởng rằng `.env` sẽ ẩn được khóa, khiến khóa bị biên dịch nguyên văn vào tệp `dist/assets/index.js` công khai!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý bí mật trong Git và GitHub.",
          "Đã áp dụng cấu hình chuẩn: Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý bí mật trong Git và GitHub\", thuật ngữ chuyên ngành \".gitignore & .env.example\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cấu hình ngăn Git theo dõi tệp biến môi trường thật, chỉ chia sẻ khung tên biến rỗng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\".gitignore & .env.example\" được định nghĩa là: Cấu hình ngăn Git theo dõi tệp biến môi trường thật, chỉ chia sẻ khung tên biến rỗng. Đây là khái niệm nền tảng cần nắm vững trong Quản lý bí mật trong Git và GitHub."
          },
          {
            "q": "Khái niệm \"Frontend Bundled Env Risk\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Các biến VITE_ / NEXT_PUBLIC_ bị nhúng công khai vào mã JS phía trình duyệt, không hề bí mật",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Frontend Bundled Env Risk\" chính là: Các biến VITE_ / NEXT_PUBLIC_ bị nhúng công khai vào mã JS phía trình duyệt, không hề bí mật."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý bí mật trong Git và GitHub\", thành phần hoặc khái niệm \"Pre-commit Secret Hook\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Công cụ chạy cục bộ trên máy lập trình viên chặn ngay thao tác git commit nếu phát hiện mẫu khóa",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Pre-commit Secret Hook\" mang ý nghĩa chuyên môn: Công cụ chạy cục bộ trên máy lập trình viên chặn ngay thao tác git commit nếu phát hiện mẫu khóa."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"GitHub Push Protection\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tính năng từ chối lệnh git push lên kho từ xa khi phát hiện chuỗi định dạng khóa dịch vụ"
            ],
            "ans": 3,
            "exp": "\"GitHub Push Protection\" được hiểu chính xác là: Tính năng từ chối lệnh git push lên kho từ xa khi phát hiện chuỗi định dạng khóa dịch vụ."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý bí mật trong Git và GitHub\"?",
            "opts": [
              "Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý bí mật trong Git và GitHub\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đặt khóa API trả phí vào biến `VITE_GEMINI_API_KEY` tưởng rằng `.env` sẽ ẩn được khóa, khiến khóa bị biên dịch nguyên văn vào tệp `dist/assets/index.js` công khai!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đặt khóa API trả phí vào biến `VITE_GEMINI_API_KEY` tưởng rằng `.env` sẽ ẩn được khóa, khiến khóa bị biên dịch nguyên văn vào tệp `dist/assets/index.js` công khai!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý bí mật trong Git và GitHub\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Tạo .gitignore (.env, *.key) → Chỉ Lưu Khóa ở Backend Vault → Pre-commit Secret Scanner → GitHub Push Protection",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Tạo .gitignore (.env, *.key) → Chỉ Lưu Khóa ở Backend Vault → Pre-commit Secret Scanner → GitHub Push Protection."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý bí mật trong Git và GitHub\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kho mã nguồn Git là nơi xảy ra phần lớn các vụ rò rỉ khóa API và mật khẩu CSDL. Để phòng ngừa tận gốc, mọi dự án bắt buộc cấu hình tệp `.gitignore` ngay từ commit đầu tiên để loại trừ hoàn toàn `.env`, `.env.*`, `*.pem`, `*.key`, `secrets.json`, chỉ commit tệp mẫu rỗng `.env.example` ghi tên biến không chứa giá trị thật."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kho mã nguồn Git là nơi xảy ra phần lớn các vụ rò rỉ khóa API và mật khẩu CSDL. Để phòng ngừa tận gốc, mọi dự án bắt buộc cấu hình tệp `.gitignore` ngay từ commit đầu tiên để loại trừ hoàn toàn `.env`, `.env.*`, `*.pem`, `*.key`, `secrets.json`, chỉ commit tệp mẫu rỗng `.env.example` ghi tên biến không chứa giá trị thật."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý bí mật trong Git và GitHub\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý bí mật trong Git và GitHub\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Quản lý bí mật trong Git và GitHub là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (.gitignore & .env.example, Frontend Bundled Env Risk), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "GitHub Docs — About Secret Scanning & Push Protection",
          "OWASP Secrets Management Cheat Sheet"
        ]
      },
      {
        "id": 67,
        "title": "Bài 67. Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm",
        "simId": "iss-sim-27",
        "labModule": "devsecops",
        "domain": "devsecops",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Một ứng dụng hiện đại thường phụ thuộc vào hàng trăm thư viện mã nguồn mở trực tiếp và bắc cầu (Transitive Dependencies). Rủi ro Chuỗi cung ứng phần mềm (Software Supply Chain Attack) xuất hiện khi thư viện phụ thuộc tồn tại lỗ hổng CVE đã biết hoặc khi kẻ xấu tung gói giả tên gần giống (Typosquatting) / chiếm tài khoản tác giả gói.",
          "Công cụ Phân tích thành phần phần mềm (SCA — như Dependabot, OSV-Scanner, Snyk) đối chiếu tệp khóa phiên bản (`package-lock.json` có mã băm toàn vẹn SHA-512) với cơ sở dữ liệu lỗ hổng quốc gia/OSV, đồng thời xuất Danh mục thành phần phần mềm (SBOM — CycloneDX/SPDX) để ứng phó tức thì khi có CVE mới công bố.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\" được liên kết trực tiếp với phân hệ \"devsecops\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "SCA (Software Composition Analysis)",
            "vi": "Công cụ tự động quét cây thư viện phụ thuộc để phát hiện các phiên bản chứa lỗ hổng CVE"
          },
          {
            "en": "SBOM (Software Bill of Materials)",
            "vi": "Bản kê khai minh bạch toàn bộ thành phần và thư viện cấu thành nên một phần mềm"
          },
          {
            "en": "Typosquatting / Dependency Confusion",
            "vi": "Kỹ thuật phát tán gói độc hại đặt tên gần giống gói phổ biến hoặc trùng tên gói nội bộ"
          },
          {
            "en": "Lockfile Integrity",
            "vi": "Tập tin khóa cố định chính xác phiên bản và mã băm toàn vẹn của toàn bộ cây phụ thuộc"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm",
          "nodes": [
            "Cố định Lockfile & Hash",
            "Quét SCA (OSV / Dependabot)",
            "Sinh Danh mục SBOM",
            "Cập nhật Bản vá Thư viện"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Cố định Lockfile & Hash"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Quét SCA (OSV / Dependabot) • Sinh Danh mục SBOM"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cập nhật Bản vá Thư viện"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\": Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cài đặt gói thư viện gõ sai chính tả không kiểm tra nguồn gốc hoặc dùng thư viện xử lý xác thực đã ngừng bảo trì từ 5 năm trước mang nhiều CVE nghiêm trọng. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"devsecops\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\", đối chiếu 4 thuật ngữ cốt lõi (SCA (Software Composition Analysis), SBOM (Software Bill of Materials), Typosquatting / Dependency Confusion, Lockfile Integrity) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\": giả lập tình huống cấu hình lệch chuẩn (Cài đặt gói thư viện gõ sai chính tả không kiểm tra nguồn gốc hoặc dùng thư viện xử lý xác thực...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\" (Cài đặt gói thư viện gõ sai chính tả không kiểm tra nguồn gốc hoặc dùng thư viện xử lý xác thực đã ngừng bảo trì từ 5 năm trước mang nhiều CVE nghiêm trọng.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm.",
          "Đã áp dụng cấu hình chuẩn: Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\", thuật ngữ chuyên ngành \"SCA (Software Composition Analysis)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Công cụ tự động quét cây thư viện phụ thuộc để phát hiện các phiên bản chứa lỗ hổng CVE",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"SCA (Software Composition Analysis)\" được định nghĩa là: Công cụ tự động quét cây thư viện phụ thuộc để phát hiện các phiên bản chứa lỗ hổng CVE. Đây là khái niệm nền tảng cần nắm vững trong Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm."
          },
          {
            "q": "Khái niệm \"SBOM (Software Bill of Materials)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Bản kê khai minh bạch toàn bộ thành phần và thư viện cấu thành nên một phần mềm",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"SBOM (Software Bill of Materials)\" chính là: Bản kê khai minh bạch toàn bộ thành phần và thư viện cấu thành nên một phần mềm."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\", thành phần hoặc khái niệm \"Typosquatting / Dependency Confusion\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Kỹ thuật phát tán gói độc hại đặt tên gần giống gói phổ biến hoặc trùng tên gói nội bộ",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Typosquatting / Dependency Confusion\" mang ý nghĩa chuyên môn: Kỹ thuật phát tán gói độc hại đặt tên gần giống gói phổ biến hoặc trùng tên gói nội bộ."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Lockfile Integrity\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tập tin khóa cố định chính xác phiên bản và mã băm toàn vẹn của toàn bộ cây phụ thuộc"
            ],
            "ans": 3,
            "exp": "\"Lockfile Integrity\" được hiểu chính xác là: Tập tin khóa cố định chính xác phiên bản và mã băm toàn vẹn của toàn bộ cây phụ thuộc."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\"?",
            "opts": [
              "Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cài đặt gói thư viện gõ sai chính tả không kiểm tra nguồn gốc hoặc dùng thư viện xử lý xác thực đã ngừng bảo trì từ 5 năm trước mang nhiều CVE nghiêm trọng.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cài đặt gói thư viện gõ sai chính tả không kiểm tra nguồn gốc hoặc dùng thư viện xử lý xác thực đã ngừng bảo trì từ 5 năm trước mang nhiều CVE nghiêm trọng."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Cố định Lockfile & Hash → Quét SCA (OSV / Dependabot) → Sinh Danh mục SBOM → Cập nhật Bản vá Thư viện",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Cố định Lockfile & Hash → Quét SCA (OSV / Dependabot) → Sinh Danh mục SBOM → Cập nhật Bản vá Thư viện."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Một ứng dụng hiện đại thường phụ thuộc vào hàng trăm thư viện mã nguồn mở trực tiếp và bắc cầu (Transitive Dependencies). Rủi ro Chuỗi cung ứng phần mềm (Software Supply Chain Attack) xuất hiện khi thư viện phụ thuộc tồn tại lỗ hổng CVE đã biết hoặc khi kẻ xấu tung gói giả tên gần giống (Typosquatting) / chiếm tài khoản tác giả gói."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Một ứng dụng hiện đại thường phụ thuộc vào hàng trăm thư viện mã nguồn mở trực tiếp và bắc cầu (Transitive Dependencies). Rủi ro Chuỗi cung ứng phần mềm (Software Supply Chain Attack) xuất hiện khi thư viện phụ thuộc tồn tại lỗ hổng CVE đã biết hoặc khi kẻ xấu tung gói giả tên gần giống (Typosquatting) / chiếm tài khoản tác giả gói."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (SCA (Software Composition Analysis), SBOM (Software Bill of Materials)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-161 Rev. 1 — Cybersecurity Supply Chain Risk Management",
          "OWASP Top 10:2021 — A06 Vulnerable and Outdated Components"
        ]
      },
      {
        "id": 68,
        "title": "Bài 68. Tích hợp kiểm tra bảo mật vào CI/CD",
        "simId": "iss-sim-27",
        "labModule": "devsecops",
        "domain": "devsecops",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Tích hợp kiểm tra bảo mật vào CI/CD\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Tích hợp kiểm tra bảo mật vào CI/CD\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "DevSecOps đưa triết lý Shift-Left Security vào đường ống tích hợp và triển khai liên tục (CI/CD Pipeline): mỗi lần gửi mã nguồn lên đều tự động chạy các Cổng kiểm soát bảo mật (Security Gates) gồm Secret Scanning → SAST → SCA → Unit/Integration Security Tests → DAST trên môi trường Staging → Ký xác thực bản dựng → Phê duyệt triển khai Production.",
          "Bản thân hạ tầng CI/CD cũng phải được bảo vệ nghiêm ngặt: giới hạn quyền tối thiểu cho `GITHUB_TOKEN` (`permissions: contents: read`), ghim mã băm commit cho các Action bên thứ ba, dùng liên kết OIDC ngắn hạn thay cho khóa đám mây tĩnh dài hạn và bắt buộc phê duyệt con người (Manual Approval Gate) cho môi trường Production.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Tích hợp kiểm tra bảo mật vào CI/CD\" được liên kết trực tiếp với phân hệ \"devsecops\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Shift-Left Security",
            "vi": "Đưa các bước kiểm tra và phòng ngừa bảo mật về sớm nhất ngay từ giai đoạn thiết kế và viết mã"
          },
          {
            "en": "Security Gate in CI/CD",
            "vi": "Chốt chặn tự động dừng quá trình build/deploy nếu mã nguồn vi phạm ngưỡng an toàn bảo mật"
          },
          {
            "en": "DAST (Dynamic Application Security Testing)",
            "vi": "Kiểm thử bảo mật động trên ứng dụng đang chạy ở môi trường thử nghiệm Staging"
          },
          {
            "en": "CI/CD OIDC Federation",
            "vi": "Cơ chế cấp quyền triển khai đám mây tạm thời không cần lưu trữ khóa truy cập tĩnh trong CI"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Tích hợp kiểm tra bảo mật vào CI/CD",
          "nodes": [
            "Commit → Secret & SAST Gate",
            "SCA & Build Integrity",
            "Staging DAST + Approval Gate",
            "OIDC Deploy → Giám sát Runtime"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Tích hợp kiểm tra bảo mật vào CI/CD",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Tích hợp kiểm tra bảo mật vào CI/CD: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Commit → Secret & SAST Gate"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "SCA & Build Integrity • Staging DAST + Approval Gate"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "OIDC Deploy → Giám sát Runtime"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Tích hợp kiểm tra bảo mật vào CI/CD\": Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cho phép Pull Request từ nhánh bên ngoài tự động kích hoạt workflow có quyền truy cập toàn bộ Secret môi trường Production. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Tích hợp kiểm tra bảo mật vào CI/CD\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"devsecops\" trong System Security Lab, quan sát các tham số cấu hình của \"Tích hợp kiểm tra bảo mật vào CI/CD\", đối chiếu 4 thuật ngữ cốt lõi (Shift-Left Security, Security Gate in CI/CD, DAST (Dynamic Application Security Testing), CI/CD OIDC Federation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Tích hợp kiểm tra bảo mật vào CI/CD\": giả lập tình huống cấu hình lệch chuẩn (Cho phép Pull Request từ nhánh bên ngoài tự động kích hoạt workflow có quyền truy cập toàn bộ S...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Tích hợp kiểm tra bảo mật vào CI/CD\" (Cho phép Pull Request từ nhánh bên ngoài tự động kích hoạt workflow có quyền truy cập toàn bộ Secret môi trường Production.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Tích hợp kiểm tra bảo mật vào CI/CD.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Tích hợp kiểm tra bảo mật vào CI/CD\", thuật ngữ chuyên ngành \"Shift-Left Security\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Đưa các bước kiểm tra và phòng ngừa bảo mật về sớm nhất ngay từ giai đoạn thiết kế và viết mã",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Shift-Left Security\" được định nghĩa là: Đưa các bước kiểm tra và phòng ngừa bảo mật về sớm nhất ngay từ giai đoạn thiết kế và viết mã. Đây là khái niệm nền tảng cần nắm vững trong Tích hợp kiểm tra bảo mật vào CI/CD."
          },
          {
            "q": "Khái niệm \"Security Gate in CI/CD\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chốt chặn tự động dừng quá trình build/deploy nếu mã nguồn vi phạm ngưỡng an toàn bảo mật",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Security Gate in CI/CD\" chính là: Chốt chặn tự động dừng quá trình build/deploy nếu mã nguồn vi phạm ngưỡng an toàn bảo mật."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Tích hợp kiểm tra bảo mật vào CI/CD\", thành phần hoặc khái niệm \"DAST (Dynamic Application Security Testing)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Kiểm thử bảo mật động trên ứng dụng đang chạy ở môi trường thử nghiệm Staging",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"DAST (Dynamic Application Security Testing)\" mang ý nghĩa chuyên môn: Kiểm thử bảo mật động trên ứng dụng đang chạy ở môi trường thử nghiệm Staging."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"CI/CD OIDC Federation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cơ chế cấp quyền triển khai đám mây tạm thời không cần lưu trữ khóa truy cập tĩnh trong CI"
            ],
            "ans": 3,
            "exp": "\"CI/CD OIDC Federation\" được hiểu chính xác là: Cơ chế cấp quyền triển khai đám mây tạm thời không cần lưu trữ khóa truy cập tĩnh trong CI."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Tích hợp kiểm tra bảo mật vào CI/CD\"?",
            "opts": [
              "Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Tích hợp kiểm tra bảo mật vào CI/CD\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cho phép Pull Request từ nhánh bên ngoài tự động kích hoạt workflow có quyền truy cập toàn bộ Secret môi trường Production.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cho phép Pull Request từ nhánh bên ngoài tự động kích hoạt workflow có quyền truy cập toàn bộ Secret môi trường Production."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Tích hợp kiểm tra bảo mật vào CI/CD\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Commit → Secret & SAST Gate → SCA & Build Integrity → Staging DAST + Approval Gate → OIDC Deploy → Giám sát Runtime",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Commit → Secret & SAST Gate → SCA & Build Integrity → Staging DAST + Approval Gate → OIDC Deploy → Giám sát Runtime."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Tích hợp kiểm tra bảo mật vào CI/CD\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "DevSecOps đưa triết lý Shift-Left Security vào đường ống tích hợp và triển khai liên tục (CI/CD Pipeline): mỗi lần gửi mã nguồn lên đều tự động chạy các Cổng kiểm soát bảo mật (Security Gates) gồm Secret Scanning → SAST → SCA → Unit/Integration Security Tests → DAST trên môi trường Staging → Ký xác thực bản dựng → Phê duyệt triển khai Production."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: DevSecOps đưa triết lý Shift-Left Security vào đường ống tích hợp và triển khai liên tục (CI/CD Pipeline): mỗi lần gửi mã nguồn lên đều tự động chạy các Cổng kiểm soát bảo mật (Security Gates) gồm Secret Scanning → SAST → SCA → Unit/Integration Security Tests → DAST trên môi trường Staging → Ký xác thực bản dựng → Phê duyệt triển khai Production."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Tích hợp kiểm tra bảo mật vào CI/CD\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Tích hợp kiểm tra bảo mật vào CI/CD\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Tích hợp kiểm tra bảo mật vào CI/CD là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Shift-Left Security, Security Gate in CI/CD), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP CI/CD Security Top 10",
          "CISA & NSA Defending Continuous Integration/Continuous Delivery (CI/CD) Environments"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 17. BẢO MẬT MÃ NGUỒN VÀ DEVSECOPS",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 17] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Secure Coding và kiểm tra mã nguồn\"?",
          "opts": [
            "Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 65. Secure Coding và kiểm tra mã nguồn: Bước 2 (Thực thi Hardening): Cấm tuyệt đối cơ chế thực thi chuỗi động / nối chuỗi lệnh hệ thống trong quy chuẩn mã nguồn, kết hợp SAST tự động và bình duyệt mã (Peer Review) cho mọi Pull Request."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 17] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý bí mật trong Git và GitHub\"?",
          "opts": [
            "Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 66. Quản lý bí mật trong Git và GitHub: Bước 2 (Thực thi Hardening): Chuẩn hóa `.gitignore` chặn mọi tệp `.env`/`*.key`, bật Pre-commit Secret Scanner + GitHub Secret Scanning Push Protection và không đặt khóa mật vào biến `VITE_`/`NEXT_PUBLIC_`."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 17] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm\"?",
          "opts": [
            "Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 67. Kiểm tra thư viện phụ thuộc và chuỗi cung ứng phần mềm: Bước 2 (Thực thi Hardening): Commit tệp lockfile cố định phiên bản & mã băm, bật quét SCA tự động hàng ngày, kiểm tra kỹ tên gói chống Typosquatting và duy trì danh mục SBOM."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 17] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Tích hợp kiểm tra bảo mật vào CI/CD\"?",
          "opts": [
            "Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 68. Tích hợp kiểm tra bảo mật vào CI/CD: Bước 2 (Thực thi Hardening): Thiết lập cổng chặn tự động (Fail Pipeline) khi phát hiện Secret hoặc lỗ hổng Critical trong CI, ghim quyền tối thiểu cho CI Token và dùng OIDC khi deploy."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 17] Khi kết hợp \"Secure Coding Standards\" và \"Shift-Left Security\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (bộ quy tắc lập trình an toàn loại bỏ các hàm nguy hiểm và mẫu xử lý dữ liệu sai lầm) vừa kiểm soát chặt (đưa các bước kiểm tra và phòng ngừa bảo mật về sớm nhất ngay từ giai đoạn thiết kế và viết mã)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 17. BẢO MẬT MÃ NGUỒN VÀ DEVSECOPS giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 18,
    "title": "CHƯƠNG 18. BẢO MẬT ĐIỆN TOÁN ĐÁM MÂY",
    "desc": "Mô hình trách nhiệm chia sẻ trên Cloud, quản trị Cloud IAM, bảo mật Cloud Storage/Database và quản lý cấu hình CSPM & cảnh báo chi phí.",
    "lessons": [
      {
        "id": 69,
        "title": "Bài 69. Mô hình trách nhiệm chia sẻ",
        "simId": "iss-sim-26",
        "labModule": "cloud_sec",
        "domain": "cloud",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Mô hình trách nhiệm chia sẻ\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Mô hình trách nhiệm chia sẻ\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Mô hình Trách nhiệm Chia sẻ (Shared Responsibility Model) phân định rõ ranh giới giữa Nhà cung cấp đám mây (CSP — AWS, Azure, Google Cloud) và Khách hàng: CSP chịu trách nhiệm bảo mật **CỦA** đám mây (vật lý trung tâm dữ liệu, phần cứng, mạng lõi, lớp ảo hóa tùy theo IaaS/PaaS/SaaS); còn Khách hàng **LUÔN LUÔN** chịu trách nhiệm bảo mật **TRÊN** đám mây đối với Dữ liệu, Danh tính IAM, MFA, Phân quyền Bucket/RLS và Thiết bị đầu cuối!",
          "Theo thống kê an toàn đám mây toàn cầu, trên 95% sự cố rò rỉ dữ liệu trên Cloud bắt nguồn từ cấu hình sai phía khách hàng (mở Public Bucket, lộ Access Key, mở cổng Security Group `0.0.0.0/0`) chứ không phải lỗi phần cứng của nhà cung cấp.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Mô hình trách nhiệm chia sẻ\" được liên kết trực tiếp với phân hệ \"cloud_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Shared Responsibility Model",
            "vi": "Khung phân định nghĩa vụ bảo mật giữa nhà cung cấp dịch vụ đám mây và tổ chức sử dụng"
          },
          {
            "en": "IaaS / PaaS / SaaS Boundary",
            "vi": "Ba mô hình dịch vụ đám mây với phạm vi trách nhiệm quản trị OS và ứng dụng thay đổi tương ứng"
          },
          {
            "en": "Security OF vs Security IN the Cloud",
            "vi": "Nhà cung cấp bảo vệ hạ tầng nền đám mây; khách hàng bảo vệ dữ liệu, cấu hình và danh tính bên trong"
          },
          {
            "en": "Cloud Misconfiguration",
            "vi": "Lỗi cấu hình sai quyền truy cập, mạng hoặc lưu trữ từ phía người quản trị tài khoản đám mây"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Mô hình trách nhiệm chia sẻ",
          "nodes": [
            "Hạ tầng Vật lý (CSP Lo)",
            "Tầng Nền tảng IaaS/PaaS/SaaS",
            "Cấu hình Mạng / Storage / RLS",
            "Dữ liệu & IAM/MFA (Khách hàng Lo)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Mô hình trách nhiệm chia sẻ",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Mô hình trách nhiệm chia sẻ: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Hạ tầng Vật lý (CSP Lo)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Tầng Nền tảng IaaS/PaaS/SaaS • Cấu hình Mạng / Storage / RLS"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Dữ liệu & IAM/MFA (Khách hàng Lo)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Mô hình trách nhiệm chia sẻ\": Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Ngộ nhận rằng \"đã thuê Cloud lớn tức là nhà cung cấp tự bảo mật hết rồi\", dẫn đến để kho lưu trữ hồ sơ ở chế độ công khai ai cũng tải được. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Mô hình trách nhiệm chia sẻ\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"cloud_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Mô hình trách nhiệm chia sẻ\", đối chiếu 4 thuật ngữ cốt lõi (Shared Responsibility Model, IaaS / PaaS / SaaS Boundary, Security OF vs Security IN the Cloud, Cloud Misconfiguration) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Mô hình trách nhiệm chia sẻ\": giả lập tình huống cấu hình lệch chuẩn (Ngộ nhận rằng \"đã thuê Cloud lớn tức là nhà cung cấp tự bảo mật hết rồi\", dẫn đến để kho lưu tr...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Mô hình trách nhiệm chia sẻ\" (Ngộ nhận rằng \"đã thuê Cloud lớn tức là nhà cung cấp tự bảo mật hết rồi\", dẫn đến để kho lưu trữ hồ sơ ở chế độ công khai ai cũng tải được.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Mô hình trách nhiệm chia sẻ.",
          "Đã áp dụng cấu hình chuẩn: Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Mô hình trách nhiệm chia sẻ\", thuật ngữ chuyên ngành \"Shared Responsibility Model\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Khung phân định nghĩa vụ bảo mật giữa nhà cung cấp dịch vụ đám mây và tổ chức sử dụng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Shared Responsibility Model\" được định nghĩa là: Khung phân định nghĩa vụ bảo mật giữa nhà cung cấp dịch vụ đám mây và tổ chức sử dụng. Đây là khái niệm nền tảng cần nắm vững trong Mô hình trách nhiệm chia sẻ."
          },
          {
            "q": "Khái niệm \"IaaS / PaaS / SaaS Boundary\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Ba mô hình dịch vụ đám mây với phạm vi trách nhiệm quản trị OS và ứng dụng thay đổi tương ứng",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"IaaS / PaaS / SaaS Boundary\" chính là: Ba mô hình dịch vụ đám mây với phạm vi trách nhiệm quản trị OS và ứng dụng thay đổi tương ứng."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Mô hình trách nhiệm chia sẻ\", thành phần hoặc khái niệm \"Security OF vs Security IN the Cloud\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Nhà cung cấp bảo vệ hạ tầng nền đám mây; khách hàng bảo vệ dữ liệu, cấu hình và danh tính bên trong",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Security OF vs Security IN the Cloud\" mang ý nghĩa chuyên môn: Nhà cung cấp bảo vệ hạ tầng nền đám mây; khách hàng bảo vệ dữ liệu, cấu hình và danh tính bên trong."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Cloud Misconfiguration\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Lỗi cấu hình sai quyền truy cập, mạng hoặc lưu trữ từ phía người quản trị tài khoản đám mây"
            ],
            "ans": 3,
            "exp": "\"Cloud Misconfiguration\" được hiểu chính xác là: Lỗi cấu hình sai quyền truy cập, mạng hoặc lưu trữ từ phía người quản trị tài khoản đám mây."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Mô hình trách nhiệm chia sẻ\"?",
            "opts": [
              "Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Mô hình trách nhiệm chia sẻ\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Ngộ nhận rằng \"đã thuê Cloud lớn tức là nhà cung cấp tự bảo mật hết rồi\", dẫn đến để kho lưu trữ hồ sơ ở chế độ công khai ai cũng tải được.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Ngộ nhận rằng \"đã thuê Cloud lớn tức là nhà cung cấp tự bảo mật hết rồi\", dẫn đến để kho lưu trữ hồ sơ ở chế độ công khai ai cũng tải được."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Mô hình trách nhiệm chia sẻ\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Hạ tầng Vật lý (CSP Lo) → Tầng Nền tảng IaaS/PaaS/SaaS → Cấu hình Mạng / Storage / RLS → Dữ liệu & IAM/MFA (Khách hàng Lo)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Hạ tầng Vật lý (CSP Lo) → Tầng Nền tảng IaaS/PaaS/SaaS → Cấu hình Mạng / Storage / RLS → Dữ liệu & IAM/MFA (Khách hàng Lo)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Mô hình trách nhiệm chia sẻ\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Mô hình Trách nhiệm Chia sẻ (Shared Responsibility Model) phân định rõ ranh giới giữa Nhà cung cấp đám mây (CSP — AWS, Azure, Google Cloud) và Khách hàng: CSP chịu trách nhiệm bảo mật **CỦA** đám mây (vật lý trung tâm dữ liệu, phần cứng, mạng lõi, lớp ảo hóa tùy theo IaaS/PaaS/SaaS); còn Khách hàng **LUÔN LUÔN** chịu trách nhiệm bảo mật **TRÊN** đám mây đối với Dữ liệu, Danh tính IAM, MFA, Phân quyền Bucket/RLS và Thiết bị đầu cuối!"
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Mô hình Trách nhiệm Chia sẻ (Shared Responsibility Model) phân định rõ ranh giới giữa Nhà cung cấp đám mây (CSP — AWS, Azure, Google Cloud) và Khách hàng: CSP chịu trách nhiệm bảo mật **CỦA** đám mây (vật lý trung tâm dữ liệu, phần cứng, mạng lõi, lớp ảo hóa tùy theo IaaS/PaaS/SaaS); còn Khách hàng **LUÔN LUÔN** chịu trách nhiệm bảo mật **TRÊN** đám mây đối với Dữ liệu, Danh tính IAM, MFA, Phân quyền Bucket/RLS và Thiết bị đầu cuối!"
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Mô hình trách nhiệm chia sẻ\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Mô hình trách nhiệm chia sẻ\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Mô hình trách nhiệm chia sẻ là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Shared Responsibility Model, IaaS / PaaS / SaaS Boundary), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CISA Cloud Security Technical Reference Architecture",
          "AWS / Microsoft Azure / Google Cloud Shared Responsibility Documentation"
        ]
      },
      {
        "id": 70,
        "title": "Bài 70. Bảo mật IAM trên nền tảng đám mây",
        "simId": "iss-sim-07",
        "labModule": "cloud_sec",
        "domain": "cloud",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật IAM trên nền tảng đám mây\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật IAM trên nền tảng đám mây\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trên nền tảng điện toán đám mây, Cloud IAM là lớp tường lửa quan trọng bậc nhất vì chỉ một lệnh API có quyền cao cũng có thể xóa toàn bộ hạ tầng hoặc mở công khai kho dữ liệu. Tài khoản gốc (Root Account / Global Admin) bắt buộc phải gắn khóa MFA phần cứng, cất giữ an toàn và **tuyệt đối không tạo Access Key hay dùng cho vận hành hàng ngày**.",
          "Mọi máy chủ đám mây, hàm Serverless hoặc container khi cần gọi dịch vụ đám mây khác phải dùng **IAM Role / Workload Identity** cấp thông tin xác thực tạm thời tự xoay vòng (STS Short-lived Credentials), loại bỏ hoàn toàn việc tạo và chép Long-lived Static Access Keys vào tệp cấu hình.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật IAM trên nền tảng đám mây\" được liên kết trực tiếp với phân hệ \"cloud_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Cloud Root Account Protection",
            "vi": "Bảo vệ tối đa tài khoản chủ sở hữu gốc bằng MFA cứng và không sử dụng cho tác vụ thường nhật"
          },
          {
            "en": "IAM Policy (Action / Resource / Condition)",
            "vi": "Văn bản chính sách JSON định nghĩa chính xác thao tác, tài nguyên đích và điều kiện ngữ cảnh"
          },
          {
            "en": "Workload Identity / Instance Role",
            "vi": "Cơ chế cấp chứng chỉ tạm thời tự động cho ứng dụng đám mây mà không cần lưu khóa tĩnh"
          },
          {
            "en": "Wildcard Permission (`*`) Risk",
            "vi": "Nguy cơ toàn quyền leo thang đặc quyền khi dùng ký tự đại diện `*` trong chính sách IAM"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật IAM trên nền tảng đám mây",
          "nodes": [
            "Khóa Cất Root Account + MFA",
            "Tạo IAM Role Theo Nhiệm vụ",
            "Chính sách JSON Không Dùng `*`",
            "Cấp Token Tạm thời (STS/OIDC)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật IAM trên nền tảng đám mây",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật IAM trên nền tảng đám mây: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Khóa Cất Root Account + MFA"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Tạo IAM Role Theo Nhiệm vụ • Chính sách JSON Không Dùng `*`"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cấp Token Tạm thời (STS/OIDC)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật IAM trên nền tảng đám mây\": Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tạo Access Key tĩnh gắn quyền `AdministratorAccess` của tài khoản Root để chạy script rồi đẩy nhầm lên kho mã nguồn công khai. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật IAM trên nền tảng đám mây\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"cloud_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật IAM trên nền tảng đám mây\", đối chiếu 4 thuật ngữ cốt lõi (Cloud Root Account Protection, IAM Policy (Action / Resource / Condition), Workload Identity / Instance Role, Wildcard Permission (`*`) Risk) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật IAM trên nền tảng đám mây\": giả lập tình huống cấu hình lệch chuẩn (Tạo Access Key tĩnh gắn quyền `AdministratorAccess` của tài khoản Root để chạy script rồi đẩy n...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật IAM trên nền tảng đám mây\" (Tạo Access Key tĩnh gắn quyền `AdministratorAccess` của tài khoản Root để chạy script rồi đẩy nhầm lên kho mã nguồn công khai.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật IAM trên nền tảng đám mây.",
          "Đã áp dụng cấu hình chuẩn: Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật IAM trên nền tảng đám mây\", thuật ngữ chuyên ngành \"Cloud Root Account Protection\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Bảo vệ tối đa tài khoản chủ sở hữu gốc bằng MFA cứng và không sử dụng cho tác vụ thường nhật",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Cloud Root Account Protection\" được định nghĩa là: Bảo vệ tối đa tài khoản chủ sở hữu gốc bằng MFA cứng và không sử dụng cho tác vụ thường nhật. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật IAM trên nền tảng đám mây."
          },
          {
            "q": "Khái niệm \"IAM Policy (Action / Resource / Condition)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Văn bản chính sách JSON định nghĩa chính xác thao tác, tài nguyên đích và điều kiện ngữ cảnh",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"IAM Policy (Action / Resource / Condition)\" chính là: Văn bản chính sách JSON định nghĩa chính xác thao tác, tài nguyên đích và điều kiện ngữ cảnh."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật IAM trên nền tảng đám mây\", thành phần hoặc khái niệm \"Workload Identity / Instance Role\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Cơ chế cấp chứng chỉ tạm thời tự động cho ứng dụng đám mây mà không cần lưu khóa tĩnh",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Workload Identity / Instance Role\" mang ý nghĩa chuyên môn: Cơ chế cấp chứng chỉ tạm thời tự động cho ứng dụng đám mây mà không cần lưu khóa tĩnh."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Wildcard Permission (`*`) Risk\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Nguy cơ toàn quyền leo thang đặc quyền khi dùng ký tự đại diện `*` trong chính sách IAM"
            ],
            "ans": 3,
            "exp": "\"Wildcard Permission (`*`) Risk\" được hiểu chính xác là: Nguy cơ toàn quyền leo thang đặc quyền khi dùng ký tự đại diện `*` trong chính sách IAM."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật IAM trên nền tảng đám mây\"?",
            "opts": [
              "Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật IAM trên nền tảng đám mây\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tạo Access Key tĩnh gắn quyền `AdministratorAccess` của tài khoản Root để chạy script rồi đẩy nhầm lên kho mã nguồn công khai.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tạo Access Key tĩnh gắn quyền `AdministratorAccess` của tài khoản Root để chạy script rồi đẩy nhầm lên kho mã nguồn công khai."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật IAM trên nền tảng đám mây\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Khóa Cất Root Account + MFA → Tạo IAM Role Theo Nhiệm vụ → Chính sách JSON Không Dùng `*` → Cấp Token Tạm thời (STS/OIDC)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Khóa Cất Root Account + MFA → Tạo IAM Role Theo Nhiệm vụ → Chính sách JSON Không Dùng `*` → Cấp Token Tạm thời (STS/OIDC)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật IAM trên nền tảng đám mây\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trên nền tảng điện toán đám mây, Cloud IAM là lớp tường lửa quan trọng bậc nhất vì chỉ một lệnh API có quyền cao cũng có thể xóa toàn bộ hạ tầng hoặc mở công khai kho dữ liệu. Tài khoản gốc (Root Account / Global Admin) bắt buộc phải gắn khóa MFA phần cứng, cất giữ an toàn và **tuyệt đối không tạo Access Key hay dùng cho vận hành hàng ngày**."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trên nền tảng điện toán đám mây, Cloud IAM là lớp tường lửa quan trọng bậc nhất vì chỉ một lệnh API có quyền cao cũng có thể xóa toàn bộ hạ tầng hoặc mở công khai kho dữ liệu. Tài khoản gốc (Root Account / Global Admin) bắt buộc phải gắn khóa MFA phần cứng, cất giữ an toàn và **tuyệt đối không tạo Access Key hay dùng cho vận hành hàng ngày**."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật IAM trên nền tảng đám mây\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật IAM trên nền tảng đám mây\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo mật IAM trên nền tảng đám mây là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Cloud Root Account Protection, IAM Policy (Action / Resource / Condition)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CIS AWS / Azure / Google Cloud Foundations Benchmarks — Section 1 IAM",
          "NIST SP 800-210 — General Access Control Guidance for Cloud Systems"
        ]
      },
      {
        "id": 71,
        "title": "Bài 71. Bảo mật Cloud Storage và Cloud Database",
        "simId": "iss-sim-26",
        "labModule": "cloud_sec",
        "domain": "cloud",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật Cloud Storage và Cloud Database\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật Cloud Storage và Cloud Database\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kho lưu trữ đối tượng đám mây (Object Storage như S3 / Azure Blob / GCS / Supabase Storage) là nguồn gây rò rỉ dữ liệu hàng đầu khi cấu hình nhầm thành Public Bucket. Chuẩn an toàn bắt buộc bật tính năng **Block Public Access** ở cấp toàn tài khoản; khi cần cho phép người dùng tải tệp hợp lệ, máy chủ sau khi kiểm tra quyền sẽ cấp **Pre-signed URL** có thời hạn ngắn (ví dụ 5 phút).",
          "Đối với Cloud Database (RDS / Cloud SQL / Managed PostgreSQL): tắt hoàn toàn tùy chọn `Publicly Accessible`, đặt trong Private VPC Subnet, bật mã hóa KMS cho cả ổ đĩa dữ liệu lẫn bản Snapshot sao lưu (tránh chia sẻ nhầm Public Snapshot!) và bật chống xóa nhầm (`Deletion Protection`).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật Cloud Storage và Cloud Database\" được liên kết trực tiếp với phân hệ \"cloud_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Block Public Access",
            "vi": "Chốt chặn cấp tài khoản/kho lưu trữ ngăn mọi ACL hoặc chính sách vô tình mở công khai dữ liệu"
          },
          {
            "en": "Pre-signed / Signed URL",
            "vi": "Đường dẫn có chữ ký mật mã và thời gian hết hạn ngắn cho phép tải một tệp riêng tư cụ thể"
          },
          {
            "en": "Private VPC Endpoint",
            "vi": "Kết nối nội bộ trực tiếp tới kho lưu trữ/CSDL đám mây không đi ra mạng Internet công cộng"
          },
          {
            "en": "Snapshot Encryption & Privacy",
            "vi": "Mã hóa và khóa quyền riêng tư cho các bản chụp sao lưu ổ đĩa và cơ sở dữ liệu đám mây"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật Cloud Storage và Cloud Database",
          "nodes": [
            "Block Public Access = ON",
            "Mã hóa KMS + Versioning",
            "Ứng dụng Kiểm tra Quyền User",
            "Cấp Pre-signed URL Hạn 5 Phút"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật Cloud Storage và Cloud Database",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật Cloud Storage và Cloud Database: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Block Public Access = ON"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Mã hóa KMS + Versioning • Ứng dụng Kiểm tra Quyền User"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cấp Pre-signed URL Hạn 5 Phút"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật Cloud Storage và Cloud Database\": Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Mở quyền đọc công khai toàn bộ Bucket chứa ảnh chụp hồ sơ học sinh hoặc chia sẻ nhầm bản Snapshot CSDL ở chế độ Public. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật Cloud Storage và Cloud Database\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"cloud_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật Cloud Storage và Cloud Database\", đối chiếu 4 thuật ngữ cốt lõi (Block Public Access, Pre-signed / Signed URL, Private VPC Endpoint, Snapshot Encryption & Privacy) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật Cloud Storage và Cloud Database\": giả lập tình huống cấu hình lệch chuẩn (Mở quyền đọc công khai toàn bộ Bucket chứa ảnh chụp hồ sơ học sinh hoặc chia sẻ nhầm bản Snapsh...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật Cloud Storage và Cloud Database\" (Mở quyền đọc công khai toàn bộ Bucket chứa ảnh chụp hồ sơ học sinh hoặc chia sẻ nhầm bản Snapshot CSDL ở chế độ Public.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật Cloud Storage và Cloud Database.",
          "Đã áp dụng cấu hình chuẩn: Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật Cloud Storage và Cloud Database\", thuật ngữ chuyên ngành \"Block Public Access\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Chốt chặn cấp tài khoản/kho lưu trữ ngăn mọi ACL hoặc chính sách vô tình mở công khai dữ liệu",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Block Public Access\" được định nghĩa là: Chốt chặn cấp tài khoản/kho lưu trữ ngăn mọi ACL hoặc chính sách vô tình mở công khai dữ liệu. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật Cloud Storage và Cloud Database."
          },
          {
            "q": "Khái niệm \"Pre-signed / Signed URL\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Đường dẫn có chữ ký mật mã và thời gian hết hạn ngắn cho phép tải một tệp riêng tư cụ thể",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Pre-signed / Signed URL\" chính là: Đường dẫn có chữ ký mật mã và thời gian hết hạn ngắn cho phép tải một tệp riêng tư cụ thể."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật Cloud Storage và Cloud Database\", thành phần hoặc khái niệm \"Private VPC Endpoint\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Kết nối nội bộ trực tiếp tới kho lưu trữ/CSDL đám mây không đi ra mạng Internet công cộng",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Private VPC Endpoint\" mang ý nghĩa chuyên môn: Kết nối nội bộ trực tiếp tới kho lưu trữ/CSDL đám mây không đi ra mạng Internet công cộng."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Snapshot Encryption & Privacy\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Mã hóa và khóa quyền riêng tư cho các bản chụp sao lưu ổ đĩa và cơ sở dữ liệu đám mây"
            ],
            "ans": 3,
            "exp": "\"Snapshot Encryption & Privacy\" được hiểu chính xác là: Mã hóa và khóa quyền riêng tư cho các bản chụp sao lưu ổ đĩa và cơ sở dữ liệu đám mây."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật Cloud Storage và Cloud Database\"?",
            "opts": [
              "Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật Cloud Storage và Cloud Database\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Mở quyền đọc công khai toàn bộ Bucket chứa ảnh chụp hồ sơ học sinh hoặc chia sẻ nhầm bản Snapshot CSDL ở chế độ Public.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Mở quyền đọc công khai toàn bộ Bucket chứa ảnh chụp hồ sơ học sinh hoặc chia sẻ nhầm bản Snapshot CSDL ở chế độ Public."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật Cloud Storage và Cloud Database\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Block Public Access = ON → Mã hóa KMS + Versioning → Ứng dụng Kiểm tra Quyền User → Cấp Pre-signed URL Hạn 5 Phút",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Block Public Access = ON → Mã hóa KMS + Versioning → Ứng dụng Kiểm tra Quyền User → Cấp Pre-signed URL Hạn 5 Phút."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật Cloud Storage và Cloud Database\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kho lưu trữ đối tượng đám mây (Object Storage như S3 / Azure Blob / GCS / Supabase Storage) là nguồn gây rò rỉ dữ liệu hàng đầu khi cấu hình nhầm thành Public Bucket. Chuẩn an toàn bắt buộc bật tính năng **Block Public Access** ở cấp toàn tài khoản; khi cần cho phép người dùng tải tệp hợp lệ, máy chủ sau khi kiểm tra quyền sẽ cấp **Pre-signed URL** có thời hạn ngắn (ví dụ 5 phút)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kho lưu trữ đối tượng đám mây (Object Storage như S3 / Azure Blob / GCS / Supabase Storage) là nguồn gây rò rỉ dữ liệu hàng đầu khi cấu hình nhầm thành Public Bucket. Chuẩn an toàn bắt buộc bật tính năng **Block Public Access** ở cấp toàn tài khoản; khi cần cho phép người dùng tải tệp hợp lệ, máy chủ sau khi kiểm tra quyền sẽ cấp **Pre-signed URL** có thời hạn ngắn (ví dụ 5 phút)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật Cloud Storage và Cloud Database\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật Cloud Storage và Cloud Database\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo mật Cloud Storage và Cloud Database là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Block Public Access, Pre-signed / Signed URL), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CISA Securing Cloud Storage Guidance",
          "CIS Cloud Foundations Benchmark — Storage & Database Sections"
        ]
      },
      {
        "id": 72,
        "title": "Bài 72. Quản lý cấu hình và giám sát bảo mật đám mây",
        "simId": "iss-sim-26",
        "labModule": "cloud_sec",
        "domain": "cloud",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý cấu hình và giám sát bảo mật đám mây\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý cấu hình và giám sát bảo mật đám mây\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Do hạ tầng đám mây có thể thay đổi chỉ trong vài giây qua giao diện hoặc Infrastructure as Code (IaC — Terraform/Bicep), tổ chức cần triển khai Cloud Security Posture Management (CSPM) để liên tục kiểm tra tự động hàng trăm quy tắc cấu hình và bật nhật ký quản trị toàn diện (CloudTrail / Activity Log / Audit Logs) ghi sang kho lưu trữ bất biến tách biệt.",
          "Đặc biệt, bảo mật đám mây bắt buộc đi kèm **Cảnh báo ngân sách và bất thường chi phí (Billing & Cost Anomaly Alerts)**: nếu khóa đám mây hoặc API bị lạm dụng đào tiền ảo / spam gọi hàm Serverless, cảnh báo chi phí theo ngưỡng sớm sẽ giúp phát hiện và ngắt chặn ngay trước khi phát sinh thiệt hại tài chính lớn.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý cấu hình và giám sát bảo mật đám mây\" được liên kết trực tiếp với phân hệ \"cloud_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "CSPM (Cloud Security Posture Management)",
            "vi": "Hệ thống tự động rà soát liên tục các cấu hình lệch chuẩn an toàn trên môi trường đám mây"
          },
          {
            "en": "Control Plane Audit Log",
            "vi": "Nhật ký ghi lại toàn bộ lời gọi API tạo, sửa, xóa tài nguyên và thay đổi quyền trên Cloud"
          },
          {
            "en": "Infrastructure as Code (IaC) Scanning",
            "vi": "Kiểm tra lỗi bảo mật ngay trong tệp khai báo hạ tầng Terraform/CloudFormation trước khi áp dụng"
          },
          {
            "en": "Billing & Cost Anomaly Alert",
            "vi": "Cảnh báo tức thì khi mức tiêu thụ tài nguyên hoặc chi phí đám mây tăng đột biến bất thường"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý cấu hình và giám sát bảo mật đám mây",
          "nodes": [
            "Quét IaC Trước Khi Triển khai",
            "CSPM Giám sát Cấu hình 24/7",
            "Ghi Control Plane Log Bất biến",
            "Cảnh báo Bảo mật & Chi phí Đột biến"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý cấu hình và giám sát bảo mật đám mây",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý cấu hình và giám sát bảo mật đám mây: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Quét IaC Trước Khi Triển khai"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "CSPM Giám sát Cấu hình 24/7 • Ghi Control Plane Log Bất biến"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cảnh báo Bảo mật & Chi phí Đột biến"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Quản lý cấu hình và giám sát bảo mật đám mây\": Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Không bật nhật ký hoạt động đám mây và không đặt cảnh báo chi phí khiến tài khoản bị lạm dụng chạy máy ảo công suất lớn suốt nhiều ngày không hay biết. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý cấu hình và giám sát bảo mật đám mây\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"cloud_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý cấu hình và giám sát bảo mật đám mây\", đối chiếu 4 thuật ngữ cốt lõi (CSPM (Cloud Security Posture Management), Control Plane Audit Log, Infrastructure as Code (IaC) Scanning, Billing & Cost Anomaly Alert) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý cấu hình và giám sát bảo mật đám mây\": giả lập tình huống cấu hình lệch chuẩn (Không bật nhật ký hoạt động đám mây và không đặt cảnh báo chi phí khiến tài khoản bị lạm dụng c...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý cấu hình và giám sát bảo mật đám mây\" (Không bật nhật ký hoạt động đám mây và không đặt cảnh báo chi phí khiến tài khoản bị lạm dụng chạy máy ảo công suất lớn suốt nhiều ngày không hay biết.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý cấu hình và giám sát bảo mật đám mây.",
          "Đã áp dụng cấu hình chuẩn: Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý cấu hình và giám sát bảo mật đám mây\", thuật ngữ chuyên ngành \"CSPM (Cloud Security Posture Management)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hệ thống tự động rà soát liên tục các cấu hình lệch chuẩn an toàn trên môi trường đám mây",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"CSPM (Cloud Security Posture Management)\" được định nghĩa là: Hệ thống tự động rà soát liên tục các cấu hình lệch chuẩn an toàn trên môi trường đám mây. Đây là khái niệm nền tảng cần nắm vững trong Quản lý cấu hình và giám sát bảo mật đám mây."
          },
          {
            "q": "Khái niệm \"Control Plane Audit Log\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Nhật ký ghi lại toàn bộ lời gọi API tạo, sửa, xóa tài nguyên và thay đổi quyền trên Cloud",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Control Plane Audit Log\" chính là: Nhật ký ghi lại toàn bộ lời gọi API tạo, sửa, xóa tài nguyên và thay đổi quyền trên Cloud."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý cấu hình và giám sát bảo mật đám mây\", thành phần hoặc khái niệm \"Infrastructure as Code (IaC) Scanning\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Kiểm tra lỗi bảo mật ngay trong tệp khai báo hạ tầng Terraform/CloudFormation trước khi áp dụng",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Infrastructure as Code (IaC) Scanning\" mang ý nghĩa chuyên môn: Kiểm tra lỗi bảo mật ngay trong tệp khai báo hạ tầng Terraform/CloudFormation trước khi áp dụng."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Billing & Cost Anomaly Alert\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cảnh báo tức thì khi mức tiêu thụ tài nguyên hoặc chi phí đám mây tăng đột biến bất thường"
            ],
            "ans": 3,
            "exp": "\"Billing & Cost Anomaly Alert\" được hiểu chính xác là: Cảnh báo tức thì khi mức tiêu thụ tài nguyên hoặc chi phí đám mây tăng đột biến bất thường."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý cấu hình và giám sát bảo mật đám mây\"?",
            "opts": [
              "Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý cấu hình và giám sát bảo mật đám mây\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Không bật nhật ký hoạt động đám mây và không đặt cảnh báo chi phí khiến tài khoản bị lạm dụng chạy máy ảo công suất lớn suốt nhiều ngày không hay biết.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Không bật nhật ký hoạt động đám mây và không đặt cảnh báo chi phí khiến tài khoản bị lạm dụng chạy máy ảo công suất lớn suốt nhiều ngày không hay biết."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý cấu hình và giám sát bảo mật đám mây\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Quét IaC Trước Khi Triển khai → CSPM Giám sát Cấu hình 24/7 → Ghi Control Plane Log Bất biến → Cảnh báo Bảo mật & Chi phí Đột biến",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Quét IaC Trước Khi Triển khai → CSPM Giám sát Cấu hình 24/7 → Ghi Control Plane Log Bất biến → Cảnh báo Bảo mật & Chi phí Đột biến."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý cấu hình và giám sát bảo mật đám mây\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Do hạ tầng đám mây có thể thay đổi chỉ trong vài giây qua giao diện hoặc Infrastructure as Code (IaC — Terraform/Bicep), tổ chức cần triển khai Cloud Security Posture Management (CSPM) để liên tục kiểm tra tự động hàng trăm quy tắc cấu hình và bật nhật ký quản trị toàn diện (CloudTrail / Activity Log / Audit Logs) ghi sang kho lưu trữ bất biến tách biệt."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Do hạ tầng đám mây có thể thay đổi chỉ trong vài giây qua giao diện hoặc Infrastructure as Code (IaC — Terraform/Bicep), tổ chức cần triển khai Cloud Security Posture Management (CSPM) để liên tục kiểm tra tự động hàng trăm quy tắc cấu hình và bật nhật ký quản trị toàn diện (CloudTrail / Activity Log / Audit Logs) ghi sang kho lưu trữ bất biến tách biệt."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý cấu hình và giám sát bảo mật đám mây\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý cấu hình và giám sát bảo mật đám mây\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Quản lý cấu hình và giám sát bảo mật đám mây là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (CSPM (Cloud Security Posture Management), Control Plane Audit Log), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-144 — Guidelines on Security and Privacy in Public Cloud Computing",
          "CIS Cloud Foundations — Logging & Monitoring"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 18. BẢO MẬT ĐIỆN TOÁN ĐÁM MÂY",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 18] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Mô hình trách nhiệm chia sẻ\"?",
          "opts": [
            "Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 69. Mô hình trách nhiệm chia sẻ: Bước 2 (Thực thi Hardening): Lập bảng ma trận trách nhiệm rõ ràng cho từng dịch vụ IaaS, PaaS, SaaS đang dùng và kiểm tra toàn bộ cấu hình thuộc phần trách nhiệm của tổ chức."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 18] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật IAM trên nền tảng đám mây\"?",
          "opts": [
            "Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 70. Bảo mật IAM trên nền tảng đám mây: Bước 2 (Thực thi Hardening): Khóa chặt Root Account bằng MFA chống phishing, dùng IAM Roles với chính sách JSON đặc quyền tối thiểu (cấm `\"Action\": \"*\", \"Resource\": \"*\"`) và dùng Workload Identity."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 18] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật Cloud Storage và Cloud Database\"?",
          "opts": [
            "Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 71. Bảo mật Cloud Storage và Cloud Database: Bước 2 (Thực thi Hardening): Bật Block Public Access mặc định cho mọi Bucket lưu trữ, cấp phát tệp riêng tư qua Pre-signed URL ngắn hạn, đặt Cloud DB ở Private Subnet và bật KMS + Deletion Protection."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 18] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý cấu hình và giám sát bảo mật đám mây\"?",
          "opts": [
            "Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 72. Quản lý cấu hình và giám sát bảo mật đám mây: Bước 2 (Thực thi Hardening): Bật nhật ký kiểm toán Control Plane toàn vùng, quét IaC/CSPM liên tục, khóa Security Group cổng quản trị và thiết lập cảnh báo ngân sách/chi phí bất thường đa ngưỡng."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 18] Khi kết hợp \"Shared Responsibility Model\" và \"CSPM (Cloud Security Posture Management)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (khung phân định nghĩa vụ bảo mật giữa nhà cung cấp dịch vụ đám mây và tổ chức sử dụng) vừa kiểm soát chặt (hệ thống tự động rà soát liên tục các cấu hình lệch chuẩn an toàn trên môi trường đám mây)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 18. BẢO MẬT ĐIỆN TOÁN ĐÁM MÂY giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 19,
    "title": "CHƯƠNG 19. BẢO MẬT ẢO HÓA VÀ CONTAINER",
    "desc": "Bảo mật lớp ảo hóa Hypervisor, tăng cường an toàn Hyper-V, bảo mật Docker Container và tổng quan bảo mật cụm Kubernetes.",
    "lessons": [
      {
        "id": 73,
        "title": "Bài 73. Bảo mật máy ảo và Hypervisor",
        "simId": "iss-sim-03",
        "labModule": "hardening",
        "domain": "virtualization",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật máy ảo và Hypervisor\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật máy ảo và Hypervisor\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hypervisor (Type 1 chạy trực tiếp trên phần cứng máy chủ như Hyper-V, ESXi, KVM; Type 2 chạy trên hệ điều hành máy trạm) đóng vai trò cô lập CPU, RAM, lưu trữ và mạng giữa hàng chục máy ảo (VM). Nếu lớp quản trị Hypervisor bị xâm phạm, toàn bộ các máy ảo bên trên đều mất an toàn hoàn toàn.",
          "Nguyên tắc bảo vệ Hypervisor gồm: đặt giao diện quản trị Hypervisor vào VLAN Quản trị cô lập tuyệt đối khỏi mạng dịch vụ của các VM, cập nhật bản vá bảo mật Hypervisor chống lỗ hổng VM Escape, tắt tính năng chia sẻ Clipboard/Thư mục không cần thiết giữa Host và Guest, và mã hóa tệp đĩa ảo khi lưu trữ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật máy ảo và Hypervisor\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Type 1 Bare-Metal Hypervisor",
            "vi": "Trình quản lý ảo hóa chạy trực tiếp trên phần cứng máy chủ doanh nghiệp hiệu năng và cô lập cao"
          },
          {
            "en": "VM Escape Mitigation",
            "vi": "Cập nhật bản vá và cô lập phần cứng ngăn mã độc từ bên trong máy ảo thoát ra chiếm máy chủ vật lý"
          },
          {
            "en": "Management Plane Isolation",
            "vi": "Tách biệt hoàn toàn card mạng/VLAN quản trị Hypervisor khỏi lưu lượng của các máy ảo khách"
          },
          {
            "en": "VM Sprawl",
            "vi": "Tình trạng tạo tràn lan máy ảo không kiểm soát dẫn đến nhiều máy ảo bị bỏ quên không vá lỗi"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật máy ảo và Hypervisor",
          "nodes": [
            "Phần cứng + UEFI/TPM 2.0",
            "Type 1 Hypervisor Đã Vá Lỗi",
            "Cô lập Management VLAN + MFA",
            "Các Máy ảo Cô lập Tài nguyên"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật máy ảo và Hypervisor",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật máy ảo và Hypervisor: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Phần cứng + UEFI/TPM 2.0"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Type 1 Hypervisor Đã Vá Lỗi • Cô lập Management VLAN + MFA"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Các Máy ảo Cô lập Tài nguyên"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật máy ảo và Hypervisor\": Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đặt cổng quản trị Hypervisor ra mạng chung với máy ảo Web công khai và sử dụng mật khẩu mặc định không bật MFA. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật máy ảo và Hypervisor\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật máy ảo và Hypervisor\", đối chiếu 4 thuật ngữ cốt lõi (Type 1 Bare-Metal Hypervisor, VM Escape Mitigation, Management Plane Isolation, VM Sprawl) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật máy ảo và Hypervisor\": giả lập tình huống cấu hình lệch chuẩn (Đặt cổng quản trị Hypervisor ra mạng chung với máy ảo Web công khai và sử dụng mật khẩu mặc địn...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật máy ảo và Hypervisor\" (Đặt cổng quản trị Hypervisor ra mạng chung với máy ảo Web công khai và sử dụng mật khẩu mặc định không bật MFA.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật máy ảo và Hypervisor.",
          "Đã áp dụng cấu hình chuẩn: Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật máy ảo và Hypervisor\", thuật ngữ chuyên ngành \"Type 1 Bare-Metal Hypervisor\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Trình quản lý ảo hóa chạy trực tiếp trên phần cứng máy chủ doanh nghiệp hiệu năng và cô lập cao",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Type 1 Bare-Metal Hypervisor\" được định nghĩa là: Trình quản lý ảo hóa chạy trực tiếp trên phần cứng máy chủ doanh nghiệp hiệu năng và cô lập cao. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật máy ảo và Hypervisor."
          },
          {
            "q": "Khái niệm \"VM Escape Mitigation\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cập nhật bản vá và cô lập phần cứng ngăn mã độc từ bên trong máy ảo thoát ra chiếm máy chủ vật lý",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"VM Escape Mitigation\" chính là: Cập nhật bản vá và cô lập phần cứng ngăn mã độc từ bên trong máy ảo thoát ra chiếm máy chủ vật lý."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật máy ảo và Hypervisor\", thành phần hoặc khái niệm \"Management Plane Isolation\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tách biệt hoàn toàn card mạng/VLAN quản trị Hypervisor khỏi lưu lượng của các máy ảo khách",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Management Plane Isolation\" mang ý nghĩa chuyên môn: Tách biệt hoàn toàn card mạng/VLAN quản trị Hypervisor khỏi lưu lượng của các máy ảo khách."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"VM Sprawl\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tình trạng tạo tràn lan máy ảo không kiểm soát dẫn đến nhiều máy ảo bị bỏ quên không vá lỗi"
            ],
            "ans": 3,
            "exp": "\"VM Sprawl\" được hiểu chính xác là: Tình trạng tạo tràn lan máy ảo không kiểm soát dẫn đến nhiều máy ảo bị bỏ quên không vá lỗi."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật máy ảo và Hypervisor\"?",
            "opts": [
              "Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật máy ảo và Hypervisor\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đặt cổng quản trị Hypervisor ra mạng chung với máy ảo Web công khai và sử dụng mật khẩu mặc định không bật MFA.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đặt cổng quản trị Hypervisor ra mạng chung với máy ảo Web công khai và sử dụng mật khẩu mặc định không bật MFA."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật máy ảo và Hypervisor\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Phần cứng + UEFI/TPM 2.0 → Type 1 Hypervisor Đã Vá Lỗi → Cô lập Management VLAN + MFA → Các Máy ảo Cô lập Tài nguyên",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Phần cứng + UEFI/TPM 2.0 → Type 1 Hypervisor Đã Vá Lỗi → Cô lập Management VLAN + MFA → Các Máy ảo Cô lập Tài nguyên."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật máy ảo và Hypervisor\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hypervisor (Type 1 chạy trực tiếp trên phần cứng máy chủ như Hyper-V, ESXi, KVM; Type 2 chạy trên hệ điều hành máy trạm) đóng vai trò cô lập CPU, RAM, lưu trữ và mạng giữa hàng chục máy ảo (VM). Nếu lớp quản trị Hypervisor bị xâm phạm, toàn bộ các máy ảo bên trên đều mất an toàn hoàn toàn."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hypervisor (Type 1 chạy trực tiếp trên phần cứng máy chủ như Hyper-V, ESXi, KVM; Type 2 chạy trên hệ điều hành máy trạm) đóng vai trò cô lập CPU, RAM, lưu trữ và mạng giữa hàng chục máy ảo (VM). Nếu lớp quản trị Hypervisor bị xâm phạm, toàn bộ các máy ảo bên trên đều mất an toàn hoàn toàn."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật máy ảo và Hypervisor\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật máy ảo và Hypervisor\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo mật máy ảo và Hypervisor là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Type 1 Bare-Metal Hypervisor, VM Escape Mitigation), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-125 — Guide to Security for Full Virtualization Technologies",
          "CIS Virtualization / ESXi / KVM Security Guides"
        ]
      },
      {
        "id": 74,
        "title": "Bài 74. Bảo mật Hyper-V và môi trường ảo hóa",
        "simId": "iss-sim-13",
        "labModule": "hardening",
        "domain": "virtualization",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật Hyper-V và môi trường ảo hóa\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật Hyper-V và môi trường ảo hóa\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trên nền tảng Microsoft Hyper-V (Windows Server 2022 / 2025), nên luôn sử dụng **Generation 2 Virtual Machines** để tận dụng UEFI Secure Boot, Virtual TPM (vTPM) và bật BitLocker ngay bên trong máy ảo quan trọng như Domain Controller ảo hoặc Database Server ảo.",
          "Trên Virtual Switch của Hyper-V, cần kích hoạt các tính năng bảo vệ cổng mạng ảo gồm: `DHCP Guard` (chặn máy ảo trái phép giả làm DHCP Server), `Router Guard` (chặn quảng bá định tuyến giả), `MAC Address Spoofing = Off` và phân tách VLAN Tagging rõ ràng cho từng card mạng ảo.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật Hyper-V và môi trường ảo hóa\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Hyper-V Generation 2 VM",
            "vi": "Thế hệ máy ảo hiện đại hỗ trợ khởi động UEFI Secure Boot, vTPM và Shielded VM"
          },
          {
            "en": "Virtual TPM (vTPM)",
            "vi": "Chip TPM ảo hóa cho phép bật BitLocker và Credential Guard bên trong máy ảo"
          },
          {
            "en": "DHCP Guard & Router Guard",
            "vi": "Hai chốt bảo vệ trên cổng Hyper-V Virtual Switch chặn máy ảo phát gói DHCP và Router giả mạo"
          },
          {
            "en": "Checkpoint / VHDX Protection",
            "vi": "Bảo vệ phân quyền và mã hóa tệp ảnh ổ đĩa ảo cùng ảnh chụp trạng thái bộ nhớ RAM của VM"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật Hyper-V và môi trường ảo hóa",
          "nodes": [
            "Host Hyper-V (Server Core + BitLocker)",
            "Virtual Switch (DHCP/Router Guard)",
            "VM Gen 2 (Secure Boot + vTPM)",
            "Bảo vệ Tệp VHDX & Checkpoint"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật Hyper-V và môi trường ảo hóa",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật Hyper-V và môi trường ảo hóa: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Host Hyper-V (Server Core + BitLocker)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Virtual Switch (DHCP/Router Guard) • VM Gen 2 (Secure Boot + vTPM)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Bảo vệ Tệp VHDX & Checkpoint"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật Hyper-V và môi trường ảo hóa\": Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Lưu các tệp đĩa ảo `.vhdx` và tệp Checkpoint chứa ảnh chụp bộ nhớ RAM của máy chủ nhạy cảm trên thư mục chia sẻ mạng không mã hóa. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật Hyper-V và môi trường ảo hóa\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật Hyper-V và môi trường ảo hóa\", đối chiếu 4 thuật ngữ cốt lõi (Hyper-V Generation 2 VM, Virtual TPM (vTPM), DHCP Guard & Router Guard, Checkpoint / VHDX Protection) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật Hyper-V và môi trường ảo hóa\": giả lập tình huống cấu hình lệch chuẩn (Lưu các tệp đĩa ảo `.vhdx` và tệp Checkpoint chứa ảnh chụp bộ nhớ RAM của máy chủ nhạy cảm trên...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật Hyper-V và môi trường ảo hóa\" (Lưu các tệp đĩa ảo `.vhdx` và tệp Checkpoint chứa ảnh chụp bộ nhớ RAM của máy chủ nhạy cảm trên thư mục chia sẻ mạng không mã hóa.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật Hyper-V và môi trường ảo hóa.",
          "Đã áp dụng cấu hình chuẩn: Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật Hyper-V và môi trường ảo hóa\", thuật ngữ chuyên ngành \"Hyper-V Generation 2 VM\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Thế hệ máy ảo hiện đại hỗ trợ khởi động UEFI Secure Boot, vTPM và Shielded VM",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Hyper-V Generation 2 VM\" được định nghĩa là: Thế hệ máy ảo hiện đại hỗ trợ khởi động UEFI Secure Boot, vTPM và Shielded VM. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật Hyper-V và môi trường ảo hóa."
          },
          {
            "q": "Khái niệm \"Virtual TPM (vTPM)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chip TPM ảo hóa cho phép bật BitLocker và Credential Guard bên trong máy ảo",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Virtual TPM (vTPM)\" chính là: Chip TPM ảo hóa cho phép bật BitLocker và Credential Guard bên trong máy ảo."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật Hyper-V và môi trường ảo hóa\", thành phần hoặc khái niệm \"DHCP Guard & Router Guard\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Hai chốt bảo vệ trên cổng Hyper-V Virtual Switch chặn máy ảo phát gói DHCP và Router giả mạo",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"DHCP Guard & Router Guard\" mang ý nghĩa chuyên môn: Hai chốt bảo vệ trên cổng Hyper-V Virtual Switch chặn máy ảo phát gói DHCP và Router giả mạo."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Checkpoint / VHDX Protection\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Bảo vệ phân quyền và mã hóa tệp ảnh ổ đĩa ảo cùng ảnh chụp trạng thái bộ nhớ RAM của VM"
            ],
            "ans": 3,
            "exp": "\"Checkpoint / VHDX Protection\" được hiểu chính xác là: Bảo vệ phân quyền và mã hóa tệp ảnh ổ đĩa ảo cùng ảnh chụp trạng thái bộ nhớ RAM của VM."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật Hyper-V và môi trường ảo hóa\"?",
            "opts": [
              "Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật Hyper-V và môi trường ảo hóa\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Lưu các tệp đĩa ảo `.vhdx` và tệp Checkpoint chứa ảnh chụp bộ nhớ RAM của máy chủ nhạy cảm trên thư mục chia sẻ mạng không mã hóa.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Lưu các tệp đĩa ảo `.vhdx` và tệp Checkpoint chứa ảnh chụp bộ nhớ RAM của máy chủ nhạy cảm trên thư mục chia sẻ mạng không mã hóa."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật Hyper-V và môi trường ảo hóa\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Host Hyper-V (Server Core + BitLocker) → Virtual Switch (DHCP/Router Guard) → VM Gen 2 (Secure Boot + vTPM) → Bảo vệ Tệp VHDX & Checkpoint",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Host Hyper-V (Server Core + BitLocker) → Virtual Switch (DHCP/Router Guard) → VM Gen 2 (Secure Boot + vTPM) → Bảo vệ Tệp VHDX & Checkpoint."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật Hyper-V và môi trường ảo hóa\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trên nền tảng Microsoft Hyper-V (Windows Server 2022 / 2025), nên luôn sử dụng **Generation 2 Virtual Machines** để tận dụng UEFI Secure Boot, Virtual TPM (vTPM) và bật BitLocker ngay bên trong máy ảo quan trọng như Domain Controller ảo hoặc Database Server ảo."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trên nền tảng Microsoft Hyper-V (Windows Server 2022 / 2025), nên luôn sử dụng **Generation 2 Virtual Machines** để tận dụng UEFI Secure Boot, Virtual TPM (vTPM) và bật BitLocker ngay bên trong máy ảo quan trọng như Domain Controller ảo hoặc Database Server ảo."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật Hyper-V và môi trường ảo hóa\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật Hyper-V và môi trường ảo hóa\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo mật Hyper-V và môi trường ảo hóa là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Hyper-V Generation 2 VM, Virtual TPM (vTPM)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Plan for Hyper-V Security in Windows Server",
          "NIST SP 800-125A Rev. 1 — Hypervisor Security Recommendations"
        ]
      },
      {
        "id": 75,
        "title": "Bài 75. Bảo mật Docker Container",
        "simId": "iss-sim-12",
        "labModule": "devsecops",
        "domain": "virtualization",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật Docker Container\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật Docker Container\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Khác với máy ảo có nhân hệ điều hành riêng, các Container chia sẻ chung nhân Linux Kernel với máy chủ Host thông qua Namespaces và cgroups. Vì vậy, chạy tiến trình bên trong Container dưới quyền `root` hoặc gắn cờ `--privileged` / mount `/var/run/docker.sock` vào Container cực kỳ nguy hiểm vì cho phép thoát thẳng ra chiếm quyền root máy chủ Host!",
          "Chuẩn đóng gói Docker an toàn gồm: dùng Base Image tối giản chính chủ (Alpine / Distroless, ghim digest SHA-256), khai báo chỉ thị `USER nonroot` trong `Dockerfile`, bỏ hết Linux Capabilities thừa (`--cap-drop=ALL`), gắn hệ thống tệp gốc chỉ đọc (`--read-only`), không bao giờ nướng khóa bí mật vào lớp Image (`ENV`/`COPY .env`) và quét lỗ hổng Image bằng Trivy/Grype.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật Docker Container\" được liên kết trực tiếp với phân hệ \"devsecops\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Non-Root Container (`USER`)",
            "vi": "Chạy tiến trình ứng dụng trong Container bằng tài khoản quyền thấp thay vì UID 0"
          },
          {
            "en": "Distroless / Minimal Base Image",
            "vi": "Ảnh nền siêu gọn chỉ chứa thư viện chạy ứng dụng, không có shell hay công cụ thừa"
          },
          {
            "en": "Container Escape Risk (`--privileged`)",
            "vi": "Nguy cơ phá vỡ cô lập Namespace chiếm quyền máy chủ vật lý khi cấp đặc quyền hạt nhân cho Container"
          },
          {
            "en": "Image Layer Secret Leak",
            "vi": "Lỗi chép tệp bí mật ở lớp Dockerfile trước rồi xóa ở lớp sau — bí mật vẫn còn nguyên trong lịch sử lớp ảnh"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật Docker Container",
          "nodes": [
            "Minimal Base Image (Pinned Digest)",
            "Multi-stage Build + Không Chứa Secret",
            "Quét Lỗ hổng Image (Trivy)",
            "Chạy Non-Root + Drop Capabilities"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật Docker Container",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật Docker Container: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Minimal Base Image (Pinned Digest)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Multi-stage Build + Không Chứa Secret • Quét Lỗ hổng Image (Trivy)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Chạy Non-Root + Drop Capabilities"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật Docker Container\": Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Chạy Container Web công khai với cờ `--privileged -v /:/host` dưới quyền `root` hoặc dùng `COPY .env /app/.env` lưu vĩnh viễn khóa bí mật trong các lớp Docker Image. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật Docker Container\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"devsecops\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật Docker Container\", đối chiếu 4 thuật ngữ cốt lõi (Non-Root Container (`USER`), Distroless / Minimal Base Image, Container Escape Risk (`--privileged`), Image Layer Secret Leak) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật Docker Container\": giả lập tình huống cấu hình lệch chuẩn (Chạy Container Web công khai với cờ `--privileged -v /:/host` dưới quyền `root` hoặc dùng `COPY...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật Docker Container\" (Chạy Container Web công khai với cờ `--privileged -v /:/host` dưới quyền `root` hoặc dùng `COPY .env /app/.env` lưu vĩnh viễn khóa bí mật trong các lớp Docker Image.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật Docker Container.",
          "Đã áp dụng cấu hình chuẩn: Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật Docker Container\", thuật ngữ chuyên ngành \"Non-Root Container (`USER`)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Chạy tiến trình ứng dụng trong Container bằng tài khoản quyền thấp thay vì UID 0",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Non-Root Container (`USER`)\" được định nghĩa là: Chạy tiến trình ứng dụng trong Container bằng tài khoản quyền thấp thay vì UID 0. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật Docker Container."
          },
          {
            "q": "Khái niệm \"Distroless / Minimal Base Image\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Ảnh nền siêu gọn chỉ chứa thư viện chạy ứng dụng, không có shell hay công cụ thừa",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Distroless / Minimal Base Image\" chính là: Ảnh nền siêu gọn chỉ chứa thư viện chạy ứng dụng, không có shell hay công cụ thừa."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật Docker Container\", thành phần hoặc khái niệm \"Container Escape Risk (`--privileged`)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Nguy cơ phá vỡ cô lập Namespace chiếm quyền máy chủ vật lý khi cấp đặc quyền hạt nhân cho Container",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Container Escape Risk (`--privileged`)\" mang ý nghĩa chuyên môn: Nguy cơ phá vỡ cô lập Namespace chiếm quyền máy chủ vật lý khi cấp đặc quyền hạt nhân cho Container."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Image Layer Secret Leak\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Lỗi chép tệp bí mật ở lớp Dockerfile trước rồi xóa ở lớp sau — bí mật vẫn còn nguyên trong lịch sử lớp ảnh"
            ],
            "ans": 3,
            "exp": "\"Image Layer Secret Leak\" được hiểu chính xác là: Lỗi chép tệp bí mật ở lớp Dockerfile trước rồi xóa ở lớp sau — bí mật vẫn còn nguyên trong lịch sử lớp ảnh."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật Docker Container\"?",
            "opts": [
              "Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật Docker Container\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Chạy Container Web công khai với cờ `--privileged -v /:/host` dưới quyền `root` hoặc dùng `COPY .env /app/.env` lưu vĩnh viễn khóa bí mật trong các lớp Docker Image.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Chạy Container Web công khai với cờ `--privileged -v /:/host` dưới quyền `root` hoặc dùng `COPY .env /app/.env` lưu vĩnh viễn khóa bí mật trong các lớp Docker Image."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật Docker Container\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Minimal Base Image (Pinned Digest) → Multi-stage Build + Không Chứa Secret → Quét Lỗ hổng Image (Trivy) → Chạy Non-Root + Drop Capabilities",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Minimal Base Image (Pinned Digest) → Multi-stage Build + Không Chứa Secret → Quét Lỗ hổng Image (Trivy) → Chạy Non-Root + Drop Capabilities."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật Docker Container\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Khác với máy ảo có nhân hệ điều hành riêng, các Container chia sẻ chung nhân Linux Kernel với máy chủ Host thông qua Namespaces và cgroups. Vì vậy, chạy tiến trình bên trong Container dưới quyền `root` hoặc gắn cờ `--privileged` / mount `/var/run/docker.sock` vào Container cực kỳ nguy hiểm vì cho phép thoát thẳng ra chiếm quyền root máy chủ Host!"
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Khác với máy ảo có nhân hệ điều hành riêng, các Container chia sẻ chung nhân Linux Kernel với máy chủ Host thông qua Namespaces và cgroups. Vì vậy, chạy tiến trình bên trong Container dưới quyền `root` hoặc gắn cờ `--privileged` / mount `/var/run/docker.sock` vào Container cực kỳ nguy hiểm vì cho phép thoát thẳng ra chiếm quyền root máy chủ Host!"
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật Docker Container\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật Docker Container\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo mật Docker Container là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Non-Root Container (`USER`), Distroless / Minimal Base Image), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-190 — Application Container Security Guide",
          "CIS Docker Benchmark & OWASP Docker Security Cheat Sheet"
        ]
      },
      {
        "id": 76,
        "title": "Bài 76. Tổng quan bảo mật Kubernetes",
        "simId": "iss-sim-04",
        "labModule": "cloud_sec",
        "domain": "virtualization",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Tổng quan bảo mật Kubernetes\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Tổng quan bảo mật Kubernetes\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Bảo mật cụm điều phối Kubernetes (K8s) được mô hình hóa theo 4 lớp **4C (Cloud – Cluster – Container – Code)**: bảo vệ API Server (không mở công khai không kiểm soát, tắt anonymous auth), phân tách tài nguyên bằng `Namespace`, phân quyền chặt bằng `Kubernetes RBAC` (tránh gán `cluster-admin` tràn lan) và mã hóa `etcd` (nơi lưu toàn bộ trạng thái và `Secret` của cụm!).",
          "Mặc định trong Kubernetes, mọi Pod ở các Namespace khác nhau đều có thể giao tiếp mạng tự do với nhau! Do đó quản trị viên bắt buộc phải triển khai **`NetworkPolicy` Default-Deny** để cô lập mạng giữa các Pod, kết hợp `Pod Security Standards` (`Restricted` profile) và giới hạn `resources.limits` (CPU/RAM) chống cạn kiệt tài nguyên nút.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Tổng quan bảo mật Kubernetes\" được liên kết trực tiếp với phân hệ \"cloud_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "4Cs of Cloud Native Security",
            "vi": "Bốn tầng bảo mật lồng nhau của hệ thống hiện đại: Cloud/Data Center, Cluster, Container và Code"
          },
          {
            "en": "Kubernetes RBAC (`Role` / `ClusterRole`)",
            "vi": "Hệ thống phân quyền thao tác lên tài nguyên API của cụm theo từng Namespace hoặc toàn cụm"
          },
          {
            "en": "Kubernetes NetworkPolicy",
            "vi": "Quy tắc tường lửa tầng Pod kiểm soát Pod nào được phép gửi/nhận lưu lượng mạng với Pod nào"
          },
          {
            "en": "Pod Security Standards (Restricted)",
            "vi": "Chính sách tích hợp cưỡng chế Pod không được chạy quyền đặc quyền, root hay gắn thư mục Host"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Tổng quan bảo mật Kubernetes",
          "nodes": [
            "Bảo vệ K8s API Server & Mã hóa etcd",
            "K8s RBAC Theo Namespace",
            "NetworkPolicy Default-Deny",
            "Pod Security Standards (Restricted)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Tổng quan bảo mật Kubernetes",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Tổng quan bảo mật Kubernetes: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Bảo vệ K8s API Server & Mã hóa etcd"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "K8s RBAC Theo Namespace • NetworkPolicy Default-Deny"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Pod Security Standards (Restricted)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Tổng quan bảo mật Kubernetes\": Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Để mặc định không có `NetworkPolicy` khiến một Pod giao diện bị lỗi kết nối thẳng tới Pod CSDL nội bộ, hoặc để kho `etcd` không mã hóa. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Tổng quan bảo mật Kubernetes\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"cloud_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Tổng quan bảo mật Kubernetes\", đối chiếu 4 thuật ngữ cốt lõi (4Cs of Cloud Native Security, Kubernetes RBAC (`Role` / `ClusterRole`), Kubernetes NetworkPolicy, Pod Security Standards (Restricted)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Tổng quan bảo mật Kubernetes\": giả lập tình huống cấu hình lệch chuẩn (Để mặc định không có `NetworkPolicy` khiến một Pod giao diện bị lỗi kết nối thẳng tới Pod CSDL ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Tổng quan bảo mật Kubernetes\" (Để mặc định không có `NetworkPolicy` khiến một Pod giao diện bị lỗi kết nối thẳng tới Pod CSDL nội bộ, hoặc để kho `etcd` không mã hóa.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Tổng quan bảo mật Kubernetes.",
          "Đã áp dụng cấu hình chuẩn: Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Tổng quan bảo mật Kubernetes\", thuật ngữ chuyên ngành \"4Cs of Cloud Native Security\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Bốn tầng bảo mật lồng nhau của hệ thống hiện đại: Cloud/Data Center, Cluster, Container và Code",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"4Cs of Cloud Native Security\" được định nghĩa là: Bốn tầng bảo mật lồng nhau của hệ thống hiện đại: Cloud/Data Center, Cluster, Container và Code. Đây là khái niệm nền tảng cần nắm vững trong Tổng quan bảo mật Kubernetes."
          },
          {
            "q": "Khái niệm \"Kubernetes RBAC (`Role` / `ClusterRole`)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Hệ thống phân quyền thao tác lên tài nguyên API của cụm theo từng Namespace hoặc toàn cụm",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Kubernetes RBAC (`Role` / `ClusterRole`)\" chính là: Hệ thống phân quyền thao tác lên tài nguyên API của cụm theo từng Namespace hoặc toàn cụm."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Tổng quan bảo mật Kubernetes\", thành phần hoặc khái niệm \"Kubernetes NetworkPolicy\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy tắc tường lửa tầng Pod kiểm soát Pod nào được phép gửi/nhận lưu lượng mạng với Pod nào",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Kubernetes NetworkPolicy\" mang ý nghĩa chuyên môn: Quy tắc tường lửa tầng Pod kiểm soát Pod nào được phép gửi/nhận lưu lượng mạng với Pod nào."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Pod Security Standards (Restricted)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Chính sách tích hợp cưỡng chế Pod không được chạy quyền đặc quyền, root hay gắn thư mục Host"
            ],
            "ans": 3,
            "exp": "\"Pod Security Standards (Restricted)\" được hiểu chính xác là: Chính sách tích hợp cưỡng chế Pod không được chạy quyền đặc quyền, root hay gắn thư mục Host."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Tổng quan bảo mật Kubernetes\"?",
            "opts": [
              "Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Tổng quan bảo mật Kubernetes\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Để mặc định không có `NetworkPolicy` khiến một Pod giao diện bị lỗi kết nối thẳng tới Pod CSDL nội bộ, hoặc để kho `etcd` không mã hóa.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Để mặc định không có `NetworkPolicy` khiến một Pod giao diện bị lỗi kết nối thẳng tới Pod CSDL nội bộ, hoặc để kho `etcd` không mã hóa."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Tổng quan bảo mật Kubernetes\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Bảo vệ K8s API Server & Mã hóa etcd → K8s RBAC Theo Namespace → NetworkPolicy Default-Deny → Pod Security Standards (Restricted)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Bảo vệ K8s API Server & Mã hóa etcd → K8s RBAC Theo Namespace → NetworkPolicy Default-Deny → Pod Security Standards (Restricted)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Tổng quan bảo mật Kubernetes\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Bảo mật cụm điều phối Kubernetes (K8s) được mô hình hóa theo 4 lớp **4C (Cloud – Cluster – Container – Code)**: bảo vệ API Server (không mở công khai không kiểm soát, tắt anonymous auth), phân tách tài nguyên bằng `Namespace`, phân quyền chặt bằng `Kubernetes RBAC` (tránh gán `cluster-admin` tràn lan) và mã hóa `etcd` (nơi lưu toàn bộ trạng thái và `Secret` của cụm!)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Bảo mật cụm điều phối Kubernetes (K8s) được mô hình hóa theo 4 lớp **4C (Cloud – Cluster – Container – Code)**: bảo vệ API Server (không mở công khai không kiểm soát, tắt anonymous auth), phân tách tài nguyên bằng `Namespace`, phân quyền chặt bằng `Kubernetes RBAC` (tránh gán `cluster-admin` tràn lan) và mã hóa `etcd` (nơi lưu toàn bộ trạng thái và `Secret` của cụm!)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Tổng quan bảo mật Kubernetes\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Tổng quan bảo mật Kubernetes\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Tổng quan bảo mật Kubernetes là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (4Cs of Cloud Native Security, Kubernetes RBAC (`Role` / `ClusterRole`)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NSA & CISA Kubernetes Hardening Guide v1.2",
          "CIS Kubernetes Benchmark & Kubernetes Official Security Docs"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 19. BẢO MẬT ẢO HÓA VÀ CONTAINER",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 19] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật máy ảo và Hypervisor\"?",
          "opts": [
            "Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 73. Bảo mật máy ảo và Hypervisor: Bước 2 (Thực thi Hardening): Cô lập hoàn toàn giao diện quản trị Hypervisor ở Management VLAN có MFA, vá lỗi định kỳ, hạn chế tài nguyên từng VM và bảo vệ tệp ảnh đĩa ảo."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 19] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật Hyper-V và môi trường ảo hóa\"?",
          "opts": [
            "Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 74. Bảo mật Hyper-V và môi trường ảo hóa: Bước 2 (Thực thi Hardening): Dùng máy ảo Generation 2 bật Secure Boot + vTPM, bật DHCP Guard / Router Guard trên Hyper-V Virtual Switch và mã hóa ổ cứng chứa tệp `.vhdx`/Checkpoint."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 19] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật Docker Container\"?",
          "opts": [
            "Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 75. Bảo mật Docker Container: Bước 2 (Thực thi Hardening): Viết Dockerfile đa giai đoạn (Multi-stage build) chạy bằng `USER nonroot`, cấm cờ `--privileged`, không nhúng Secret vào Image và quét lỗ hổng Image trước khi chạy."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 19] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Tổng quan bảo mật Kubernetes\"?",
          "opts": [
            "Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 76. Tổng quan bảo mật Kubernetes: Bước 2 (Thực thi Hardening): Mã hóa kho `etcd` tại trạng thái lưu trữ, khóa quyền K8s RBAC tối thiểu, áp dụng `NetworkPolicy` Default-Deny giữa các Namespace và bật chuẩn Pod Security `Restricted`."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 19] Khi kết hợp \"Type 1 Bare-Metal Hypervisor\" và \"4Cs of Cloud Native Security\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (trình quản lý ảo hóa chạy trực tiếp trên phần cứng máy chủ doanh nghiệp hiệu năng và cô lập cao) vừa kiểm soát chặt (bốn tầng bảo mật lồng nhau của hệ thống hiện đại: cloud/data center, cluster, container và code)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 19. BẢO MẬT ẢO HÓA VÀ CONTAINER giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 20,
    "title": "CHƯƠNG 20. GIÁM SÁT VÀ KIỂM TOÁN BẢO MẬT",
    "desc": "Thu thập nhật ký bảo mật chuẩn hóa, kiểm toán quyền truy cập hệ thống, vận hành SIEM tập trung và phát hiện cấu hình bất thường.",
    "lessons": [
      {
        "id": 77,
        "title": "Bài 77. Nhật ký bảo mật hệ thống",
        "simId": "iss-sim-30",
        "labModule": "audit",
        "domain": "monitoring",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Nhật ký bảo mật hệ thống\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Nhật ký bảo mật hệ thống\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Nhật ký bảo mật (Security Logs) là \"hộp đen hàng không\" của hệ thống thông tin. Mỗi bản ghi nhật ký chuẩn cần trả lời đủ 5W: **Ai** (`Actor/User ID`), làm **Hành động gì** (`Action/Event ID`), trên **Tài nguyên nào** (`Target Resource`), vào **Thời điểm nào** (`Timestamp` đồng bộ chuẩn **NTP UTC**) và **Từ đâu / Kết quả ra sao** (`Source IP`, `Success/Failure`).",
          "Hai nguyên tắc sống còn khi thiết kế ghi log: (1) **Bảo vệ tính toàn vẹn của Log** — chuyển tiếp ngay sang máy chủ Log tập trung chỉ cho phép ghi nối tiếp (Append-Only), để quản trị viên máy nguồn bị chiếm quyền cũng không thể xóa dấu vết; và (2) **Vệ sinh dữ liệu Log (Log Sanitization)** — tuyệt đối KHÔNG bao giờ ghi mật khẩu, mã OTP, JWT/API Key hay số thẻ vào dòng log!",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Nhật ký bảo mật hệ thống\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "NTP Time Synchronization",
            "vi": "Đồng bộ thời gian mạng thống nhất giúp khớp chính xác chuỗi sự kiện giữa nhiều máy chủ"
          },
          {
            "en": "Append-Only Remote Logging",
            "vi": "Chuyển tiếp nhật ký tức thời sang kho lưu trữ từ xa chỉ ghi thêm, chống xóa dấu vết cục bộ"
          },
          {
            "en": "Log Sanitization / Redaction",
            "vi": "Che giấu hoặc loại bỏ mật khẩu, khóa bí mật và PII trước khi ghi bản ghi nhật ký"
          },
          {
            "en": "Log Injection Prevention",
            "vi": "Mã hóa ký tự xuống dòng từ đầu vào người dùng để ngăn chèn dòng nhật ký giả mạo"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Nhật ký bảo mật hệ thống",
          "nodes": [
            "Sự kiện Hệ thống (Đồng bộ NTP)",
            "Redaction (Ẩn Password/Token)",
            "Định dạng JSON Chuẩn 5W",
            "Đẩy Tức thời sang Kho Log Bất biến"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Nhật ký bảo mật hệ thống",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Nhật ký bảo mật hệ thống: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Sự kiện Hệ thống (Đồng bộ NTP)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Redaction (Ẩn Password/Token) • Định dạng JSON Chuẩn 5W"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Đẩy Tức thời sang Kho Log Bất biến"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Nhật ký bảo mật hệ thống\": Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Ghi toàn bộ nội dung body yêu cầu đăng nhập (gồm cả trường `password` và `Authorization` token) vào tệp văn bản nhật ký ứng dụng! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Nhật ký bảo mật hệ thống\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Nhật ký bảo mật hệ thống\", đối chiếu 4 thuật ngữ cốt lõi (NTP Time Synchronization, Append-Only Remote Logging, Log Sanitization / Redaction, Log Injection Prevention) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Nhật ký bảo mật hệ thống\": giả lập tình huống cấu hình lệch chuẩn (Ghi toàn bộ nội dung body yêu cầu đăng nhập (gồm cả trường `password` và `Authorization` token)...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Nhật ký bảo mật hệ thống\" (Ghi toàn bộ nội dung body yêu cầu đăng nhập (gồm cả trường `password` và `Authorization` token) vào tệp văn bản nhật ký ứng dụng!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Nhật ký bảo mật hệ thống.",
          "Đã áp dụng cấu hình chuẩn: Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Nhật ký bảo mật hệ thống\", thuật ngữ chuyên ngành \"NTP Time Synchronization\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Đồng bộ thời gian mạng thống nhất giúp khớp chính xác chuỗi sự kiện giữa nhiều máy chủ",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"NTP Time Synchronization\" được định nghĩa là: Đồng bộ thời gian mạng thống nhất giúp khớp chính xác chuỗi sự kiện giữa nhiều máy chủ. Đây là khái niệm nền tảng cần nắm vững trong Nhật ký bảo mật hệ thống."
          },
          {
            "q": "Khái niệm \"Append-Only Remote Logging\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chuyển tiếp nhật ký tức thời sang kho lưu trữ từ xa chỉ ghi thêm, chống xóa dấu vết cục bộ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Append-Only Remote Logging\" chính là: Chuyển tiếp nhật ký tức thời sang kho lưu trữ từ xa chỉ ghi thêm, chống xóa dấu vết cục bộ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Nhật ký bảo mật hệ thống\", thành phần hoặc khái niệm \"Log Sanitization / Redaction\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Che giấu hoặc loại bỏ mật khẩu, khóa bí mật và PII trước khi ghi bản ghi nhật ký",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Log Sanitization / Redaction\" mang ý nghĩa chuyên môn: Che giấu hoặc loại bỏ mật khẩu, khóa bí mật và PII trước khi ghi bản ghi nhật ký."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Log Injection Prevention\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Mã hóa ký tự xuống dòng từ đầu vào người dùng để ngăn chèn dòng nhật ký giả mạo"
            ],
            "ans": 3,
            "exp": "\"Log Injection Prevention\" được hiểu chính xác là: Mã hóa ký tự xuống dòng từ đầu vào người dùng để ngăn chèn dòng nhật ký giả mạo."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Nhật ký bảo mật hệ thống\"?",
            "opts": [
              "Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Nhật ký bảo mật hệ thống\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Ghi toàn bộ nội dung body yêu cầu đăng nhập (gồm cả trường `password` và `Authorization` token) vào tệp văn bản nhật ký ứng dụng!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Ghi toàn bộ nội dung body yêu cầu đăng nhập (gồm cả trường `password` và `Authorization` token) vào tệp văn bản nhật ký ứng dụng!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Nhật ký bảo mật hệ thống\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Sự kiện Hệ thống (Đồng bộ NTP) → Redaction (Ẩn Password/Token) → Định dạng JSON Chuẩn 5W → Đẩy Tức thời sang Kho Log Bất biến",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Sự kiện Hệ thống (Đồng bộ NTP) → Redaction (Ẩn Password/Token) → Định dạng JSON Chuẩn 5W → Đẩy Tức thời sang Kho Log Bất biến."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Nhật ký bảo mật hệ thống\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Nhật ký bảo mật (Security Logs) là \"hộp đen hàng không\" của hệ thống thông tin. Mỗi bản ghi nhật ký chuẩn cần trả lời đủ 5W: **Ai** (`Actor/User ID`), làm **Hành động gì** (`Action/Event ID`), trên **Tài nguyên nào** (`Target Resource`), vào **Thời điểm nào** (`Timestamp` đồng bộ chuẩn **NTP UTC**) và **Từ đâu / Kết quả ra sao** (`Source IP`, `Success/Failure`)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Nhật ký bảo mật (Security Logs) là \"hộp đen hàng không\" của hệ thống thông tin. Mỗi bản ghi nhật ký chuẩn cần trả lời đủ 5W: **Ai** (`Actor/User ID`), làm **Hành động gì** (`Action/Event ID`), trên **Tài nguyên nào** (`Target Resource`), vào **Thời điểm nào** (`Timestamp` đồng bộ chuẩn **NTP UTC**) và **Từ đâu / Kết quả ra sao** (`Source IP`, `Success/Failure`)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Nhật ký bảo mật hệ thống\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Nhật ký bảo mật hệ thống\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Nhật ký bảo mật hệ thống là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (NTP Time Synchronization, Append-Only Remote Logging), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-92 — Guide to Computer Security Log Management",
          "OWASP Logging Cheat Sheet"
        ]
      },
      {
        "id": 78,
        "title": "Bài 78. Security Audit và kiểm toán quyền truy cập",
        "simId": "iss-sim-15",
        "labModule": "audit",
        "domain": "monitoring",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Security Audit và kiểm toán quyền truy cập\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Security Audit và kiểm toán quyền truy cập\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Security Audit (Kiểm toán bảo mật) là quá trình đánh giá độc lập, có hệ thống dựa trên bằng chứng để đối chiếu trạng thái thực tế của hệ thống với chính sách nội bộ, chuẩn kỹ thuật (CIS/ISO 27001) và quy định pháp luật.",
          "Trọng tâm định kỳ quan trọng nhất là **Kiểm toán quyền truy cập (User Access Review / Entitlement Audit)**: liệt kê toàn bộ tài khoản đặc quyền, thành viên nhóm Admin, quyền `GRANT` trên CSDL, chính sách RLS, khóa API còn hoạt động và đối chiếu với danh sách nhân sự thực tế để thu hồi ngay các quyền thừa hoặc tài khoản mồ côi.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Security Audit và kiểm toán quyền truy cập\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Security Audit",
            "vi": "Hoạt động kiểm tra độc lập nhằm đánh giá mức độ tuân thủ và hiệu quả của các kiểm soát bảo mật"
          },
          {
            "en": "Access Entitlement Review",
            "vi": "Rà soát đối chiếu toàn bộ quyền đang cấp phát của từng tài khoản với nhiệm vụ công việc hiện tại"
          },
          {
            "en": "Audit Trail / Evidence",
            "vi": "Chuỗi bằng chứng nhật ký và biên bản xác minh quá trình kiểm tra và khắc phục điểm yếu"
          },
          {
            "en": "Compliance Gap Analysis",
            "vi": "Phân tích khoảng cách giữa cấu hình hệ thống hiện tại so với bộ tiêu chuẩn mục tiêu"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Security Audit và kiểm toán quyền truy cập",
          "nodes": [
            "Thu thập Danh sách Quyền & Cấu hình",
            "Đối chiếu Chuẩn Baseline & Nhân sự",
            "Phát hiện Lệch chuẩn (Gaps)",
            "Thu hồi Quyền Thừa & Tái Xác nhận"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Security Audit và kiểm toán quyền truy cập",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Security Audit và kiểm toán quyền truy cập: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Thu thập Danh sách Quyền & Cấu hình"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Đối chiếu Chuẩn Baseline & Nhân sự • Phát hiện Lệch chuẩn (Gaps)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Thu hồi Quyền Thừa & Tái Xác nhận"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Security Audit và kiểm toán quyền truy cập\": Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail). Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Suốt nhiều năm vận hành không bao giờ rà soát lại danh sách phân quyền khiến hàng chục tài khoản cũ vẫn giữ quyền truy cập kho dữ liệu nhạy cảm. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Security Audit và kiểm toán quyền truy cập\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail).",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Security Audit và kiểm toán quyền truy cập\", đối chiếu 4 thuật ngữ cốt lõi (Security Audit, Access Entitlement Review, Audit Trail / Evidence, Compliance Gap Analysis) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Security Audit và kiểm toán quyền truy cập\": giả lập tình huống cấu hình lệch chuẩn (Suốt nhiều năm vận hành không bao giờ rà soát lại danh sách phân quyền khiến hàng chục tài khoả...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Security Audit và kiểm toán quyền truy cập\" (Suốt nhiều năm vận hành không bao giờ rà soát lại danh sách phân quyền khiến hàng chục tài khoản cũ vẫn giữ quyền truy cập kho dữ liệu nhạy cảm.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail).\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Security Audit và kiểm toán quyền truy cập.",
          "Đã áp dụng cấu hình chuẩn: Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail).",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Security Audit và kiểm toán quyền truy cập\", thuật ngữ chuyên ngành \"Security Audit\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hoạt động kiểm tra độc lập nhằm đánh giá mức độ tuân thủ và hiệu quả của các kiểm soát bảo mật",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Security Audit\" được định nghĩa là: Hoạt động kiểm tra độc lập nhằm đánh giá mức độ tuân thủ và hiệu quả của các kiểm soát bảo mật. Đây là khái niệm nền tảng cần nắm vững trong Security Audit và kiểm toán quyền truy cập."
          },
          {
            "q": "Khái niệm \"Access Entitlement Review\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Rà soát đối chiếu toàn bộ quyền đang cấp phát của từng tài khoản với nhiệm vụ công việc hiện tại",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Access Entitlement Review\" chính là: Rà soát đối chiếu toàn bộ quyền đang cấp phát của từng tài khoản với nhiệm vụ công việc hiện tại."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Security Audit và kiểm toán quyền truy cập\", thành phần hoặc khái niệm \"Audit Trail / Evidence\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Chuỗi bằng chứng nhật ký và biên bản xác minh quá trình kiểm tra và khắc phục điểm yếu",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Audit Trail / Evidence\" mang ý nghĩa chuyên môn: Chuỗi bằng chứng nhật ký và biên bản xác minh quá trình kiểm tra và khắc phục điểm yếu."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Compliance Gap Analysis\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Phân tích khoảng cách giữa cấu hình hệ thống hiện tại so với bộ tiêu chuẩn mục tiêu"
            ],
            "ans": 3,
            "exp": "\"Compliance Gap Analysis\" được hiểu chính xác là: Phân tích khoảng cách giữa cấu hình hệ thống hiện tại so với bộ tiêu chuẩn mục tiêu."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Security Audit và kiểm toán quyền truy cập\"?",
            "opts": [
              "Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail).",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail)."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Security Audit và kiểm toán quyền truy cập\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Suốt nhiều năm vận hành không bao giờ rà soát lại danh sách phân quyền khiến hàng chục tài khoản cũ vẫn giữ quyền truy cập kho dữ liệu nhạy cảm.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Suốt nhiều năm vận hành không bao giờ rà soát lại danh sách phân quyền khiến hàng chục tài khoản cũ vẫn giữ quyền truy cập kho dữ liệu nhạy cảm."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Security Audit và kiểm toán quyền truy cập\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Thu thập Danh sách Quyền & Cấu hình → Đối chiếu Chuẩn Baseline & Nhân sự → Phát hiện Lệch chuẩn (Gaps) → Thu hồi Quyền Thừa & Tái Xác nhận",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Thu thập Danh sách Quyền & Cấu hình → Đối chiếu Chuẩn Baseline & Nhân sự → Phát hiện Lệch chuẩn (Gaps) → Thu hồi Quyền Thừa & Tái Xác nhận."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Security Audit và kiểm toán quyền truy cập\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Security Audit (Kiểm toán bảo mật) là quá trình đánh giá độc lập, có hệ thống dựa trên bằng chứng để đối chiếu trạng thái thực tế của hệ thống với chính sách nội bộ, chuẩn kỹ thuật (CIS/ISO 27001) và quy định pháp luật."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Security Audit (Kiểm toán bảo mật) là quá trình đánh giá độc lập, có hệ thống dựa trên bằng chứng để đối chiếu trạng thái thực tế của hệ thống với chính sách nội bộ, chuẩn kỹ thuật (CIS/ISO 27001) và quy định pháp luật."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Security Audit và kiểm toán quyền truy cập\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Security Audit và kiểm toán quyền truy cập\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Security Audit và kiểm toán quyền truy cập là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Security Audit, Access Entitlement Review), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail).\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "ISO/IEC 27001:2022 — Clause 9.2 Internal Audit",
          "CIS Controls v8.1 — Control 6 Access Control Management"
        ]
      },
      {
        "id": 79,
        "title": "Bài 79. SIEM và giám sát tập trung",
        "simId": "iss-sim-30",
        "labModule": "audit",
        "domain": "monitoring",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"SIEM và giám sát tập trung\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"SIEM và giám sát tập trung\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "SIEM (Security Information and Event Management) thu thập, chuẩn hóa (Normalization) và **Tương quan sự kiện (Event Correlation)** thời gian thực từ đa nguồn: Hệ điều hành Windows/Linux, Active Directory, Firewall, CSDL, Supabase/API Gateway và Cloud Control Plane.",
          "Sức mạnh của SIEM nằm ở khả năng xâu chuỗi các dấu hiệu đơn lẻ thành bức tranh toàn cảnh: ví dụ 15 sự kiện đăng nhập thất bại trên cổng API → 1 sự kiện đăng nhập thành công từ IP lạ lúc 02:30 sáng → 1 lệnh xuất 3.000 dòng dữ liệu từ CSDL sẽ kích hoạt ngay cảnh báo tương quan mức Critical!",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"SIEM và giám sát tập trung\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "SIEM",
            "vi": "Hệ thống quản lý thông tin và sự kiện bảo mật tập trung phục vụ giám sát, tương quan và điều tra"
          },
          {
            "en": "Log Normalization",
            "vi": "Chuyển đổi các định dạng nhật ký khác nhau từ nhiều hãng về lược đồ trường dữ liệu thống nhất"
          },
          {
            "en": "Correlation Rule",
            "vi": "Quy tắc xâu chuỗi nhiều sự kiện liên tiếp từ các tầng khác nhau để phát hiện hành vi xâm phạm"
          },
          {
            "en": "Log Retention Policy",
            "vi": "Quy định thời gian lưu giữ nhật ký trực tuyến và lưu trữ lạnh phục vụ điều tra và tuân thủ pháp lý"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: SIEM và giám sát tập trung",
          "nodes": [
            "Đa Nguồn Log (OS/AD/FW/DB/API/Cloud)",
            "Thu thập & Chuẩn hóa (Normalize)",
            "Bộ Máy Tương quan (Correlation)",
            "Cảnh báo SOC & Báo cáo Kiểm toán"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — SIEM và giám sát tập trung",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho SIEM và giám sát tập trung: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Đa Nguồn Log (OS/AD/FW/DB/API/Cloud)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Thu thập & Chuẩn hóa (Normalize) • Bộ Máy Tương quan (Correlation)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cảnh báo SOC & Báo cáo Kiểm toán"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"SIEM và giám sát tập trung\": Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Mỗi máy chủ lưu nhật ký rời rạc trên ổ cứng riêng không có giám sát tập trung, chỉ đến khi ổ đĩa đầy mới phát hiện log cũ đã bị ghi đè mất. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"SIEM và giám sát tập trung\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"SIEM và giám sát tập trung\", đối chiếu 4 thuật ngữ cốt lõi (SIEM, Log Normalization, Correlation Rule, Log Retention Policy) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"SIEM và giám sát tập trung\": giả lập tình huống cấu hình lệch chuẩn (Mỗi máy chủ lưu nhật ký rời rạc trên ổ cứng riêng không có giám sát tập trung, chỉ đến khi ổ đĩ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"SIEM và giám sát tập trung\" (Mỗi máy chủ lưu nhật ký rời rạc trên ổ cứng riêng không có giám sát tập trung, chỉ đến khi ổ đĩa đầy mới phát hiện log cũ đã bị ghi đè mất.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến SIEM và giám sát tập trung.",
          "Đã áp dụng cấu hình chuẩn: Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"SIEM và giám sát tập trung\", thuật ngữ chuyên ngành \"SIEM\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hệ thống quản lý thông tin và sự kiện bảo mật tập trung phục vụ giám sát, tương quan và điều tra",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"SIEM\" được định nghĩa là: Hệ thống quản lý thông tin và sự kiện bảo mật tập trung phục vụ giám sát, tương quan và điều tra. Đây là khái niệm nền tảng cần nắm vững trong SIEM và giám sát tập trung."
          },
          {
            "q": "Khái niệm \"Log Normalization\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chuyển đổi các định dạng nhật ký khác nhau từ nhiều hãng về lược đồ trường dữ liệu thống nhất",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Log Normalization\" chính là: Chuyển đổi các định dạng nhật ký khác nhau từ nhiều hãng về lược đồ trường dữ liệu thống nhất."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"SIEM và giám sát tập trung\", thành phần hoặc khái niệm \"Correlation Rule\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy tắc xâu chuỗi nhiều sự kiện liên tiếp từ các tầng khác nhau để phát hiện hành vi xâm phạm",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Correlation Rule\" mang ý nghĩa chuyên môn: Quy tắc xâu chuỗi nhiều sự kiện liên tiếp từ các tầng khác nhau để phát hiện hành vi xâm phạm."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Log Retention Policy\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Quy định thời gian lưu giữ nhật ký trực tuyến và lưu trữ lạnh phục vụ điều tra và tuân thủ pháp lý"
            ],
            "ans": 3,
            "exp": "\"Log Retention Policy\" được hiểu chính xác là: Quy định thời gian lưu giữ nhật ký trực tuyến và lưu trữ lạnh phục vụ điều tra và tuân thủ pháp lý."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"SIEM và giám sát tập trung\"?",
            "opts": [
              "Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"SIEM và giám sát tập trung\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Mỗi máy chủ lưu nhật ký rời rạc trên ổ cứng riêng không có giám sát tập trung, chỉ đến khi ổ đĩa đầy mới phát hiện log cũ đã bị ghi đè mất.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Mỗi máy chủ lưu nhật ký rời rạc trên ổ cứng riêng không có giám sát tập trung, chỉ đến khi ổ đĩa đầy mới phát hiện log cũ đã bị ghi đè mất."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"SIEM và giám sát tập trung\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Đa Nguồn Log (OS/AD/FW/DB/API/Cloud) → Thu thập & Chuẩn hóa (Normalize) → Bộ Máy Tương quan (Correlation) → Cảnh báo SOC & Báo cáo Kiểm toán",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Đa Nguồn Log (OS/AD/FW/DB/API/Cloud) → Thu thập & Chuẩn hóa (Normalize) → Bộ Máy Tương quan (Correlation) → Cảnh báo SOC & Báo cáo Kiểm toán."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"SIEM và giám sát tập trung\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "SIEM (Security Information and Event Management) thu thập, chuẩn hóa (Normalization) và **Tương quan sự kiện (Event Correlation)** thời gian thực từ đa nguồn: Hệ điều hành Windows/Linux, Active Directory, Firewall, CSDL, Supabase/API Gateway và Cloud Control Plane."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: SIEM (Security Information and Event Management) thu thập, chuẩn hóa (Normalization) và **Tương quan sự kiện (Event Correlation)** thời gian thực từ đa nguồn: Hệ điều hành Windows/Linux, Active Directory, Firewall, CSDL, Supabase/API Gateway và Cloud Control Plane."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"SIEM và giám sát tập trung\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"SIEM và giám sát tập trung\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "SIEM và giám sát tập trung là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (SIEM, Log Normalization), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-137 — Information Security Continuous Monitoring (ISCM)",
          "CISA Logging Made Easy / SIEM Architecture Guidance"
        ]
      },
      {
        "id": 80,
        "title": "Bài 80. Phân tích cảnh báo và phát hiện cấu hình bất thường",
        "simId": "iss-sim-30",
        "labModule": "audit",
        "domain": "monitoring",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Phân tích cảnh báo và phát hiện cấu hình bất thường\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Phân tích cảnh báo và phát hiện cấu hình bất thường\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Phân tích cảnh báo hiệu quả đòi hỏi xây dựng Đường cơ sở hành vi và cấu hình chuẩn (Baseline) kết hợp Giám sát toàn vẹn tệp (File Integrity Monitoring - FIM): bất kỳ thay đổi trái phép nào trên `/etc/ssh/sshd_config`, Registry bảo mật, luật Firewall, chính sách RLS hay thêm tài khoản Admin ngoài khung giờ bảo trì (Change Window) đều phải phát cảnh báo tức thì.",
          "Để tránh tình trạng Mệt mỏi vì cảnh báo (Alert Fatigue — quá nhiều cảnh báo rác khiến chuyên viên bỏ sót cảnh báo thật), đội ngũ bảo mật phải liên tục tinh chỉnh ngưỡng để giảm False Positive, phân hạng rõ 4 mức độ (`Critical, High, Medium, Low`) kèm biểu tượng trực quan và quy trình xử lý (Playbook) cụ thể cho từng cảnh báo.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Phân tích cảnh báo và phát hiện cấu hình bất thường\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "File Integrity Monitoring (FIM)",
            "vi": "Cơ chế theo dõi mã băm mật mã thời gian thực để báo động ngay khi tệp hệ thống/cấu hình bị sửa đổi"
          },
          {
            "en": "Alert Fatigue",
            "vi": "Hiện tượng quá tải cảnh báo nhiễu làm tê liệt khả năng phản ứng trước các cảnh báo nguy hiểm thật"
          },
          {
            "en": "False Positive vs False Negative",
            "vi": "Cảnh báo nhầm trên hoạt động hợp pháp so với bỏ lọt không phát hiện được hành vi nguy hiểm thật"
          },
          {
            "en": "Authorized Change Window",
            "vi": "Khung thời gian bảo trì đã được phê duyệt chính thức cho phép cập nhật cấu hình hệ thống"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Phân tích cảnh báo và phát hiện cấu hình bất thường",
          "nodes": [
            "Thiết lập Chuẩn FIM & Baseline",
            "Phát hiện Thay đổi Ngoài Change Window",
            "Phân hạng Triage (Loại Nhiễu FP)",
            "Kích hoạt Playbook Khắc phục"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Phân tích cảnh báo và phát hiện cấu hình bất thường",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Phân tích cảnh báo và phát hiện cấu hình bất thường: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Thiết lập Chuẩn FIM & Baseline"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Phát hiện Thay đổi Ngoài Change Window • Phân hạng Triage (Loại Nhiễu FP)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Kích hoạt Playbook Khắc phục"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Phân tích cảnh báo và phát hiện cấu hình bất thường\": Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Bật hàng trăm cảnh báo thô không phân loại mức độ ưu tiên dẫn tới hàng nghìn email cảnh báo mỗi ngày không ai kiểm tra. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Phân tích cảnh báo và phát hiện cấu hình bất thường\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Phân tích cảnh báo và phát hiện cấu hình bất thường\", đối chiếu 4 thuật ngữ cốt lõi (File Integrity Monitoring (FIM), Alert Fatigue, False Positive vs False Negative, Authorized Change Window) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Phân tích cảnh báo và phát hiện cấu hình bất thường\": giả lập tình huống cấu hình lệch chuẩn (Bật hàng trăm cảnh báo thô không phân loại mức độ ưu tiên dẫn tới hàng nghìn email cảnh báo mỗi...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Phân tích cảnh báo và phát hiện cấu hình bất thường\" (Bật hàng trăm cảnh báo thô không phân loại mức độ ưu tiên dẫn tới hàng nghìn email cảnh báo mỗi ngày không ai kiểm tra.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Phân tích cảnh báo và phát hiện cấu hình bất thường.",
          "Đã áp dụng cấu hình chuẩn: Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Phân tích cảnh báo và phát hiện cấu hình bất thường\", thuật ngữ chuyên ngành \"File Integrity Monitoring (FIM)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cơ chế theo dõi mã băm mật mã thời gian thực để báo động ngay khi tệp hệ thống/cấu hình bị sửa đổi",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"File Integrity Monitoring (FIM)\" được định nghĩa là: Cơ chế theo dõi mã băm mật mã thời gian thực để báo động ngay khi tệp hệ thống/cấu hình bị sửa đổi. Đây là khái niệm nền tảng cần nắm vững trong Phân tích cảnh báo và phát hiện cấu hình bất thường."
          },
          {
            "q": "Khái niệm \"Alert Fatigue\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Hiện tượng quá tải cảnh báo nhiễu làm tê liệt khả năng phản ứng trước các cảnh báo nguy hiểm thật",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Alert Fatigue\" chính là: Hiện tượng quá tải cảnh báo nhiễu làm tê liệt khả năng phản ứng trước các cảnh báo nguy hiểm thật."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Phân tích cảnh báo và phát hiện cấu hình bất thường\", thành phần hoặc khái niệm \"False Positive vs False Negative\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Cảnh báo nhầm trên hoạt động hợp pháp so với bỏ lọt không phát hiện được hành vi nguy hiểm thật",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"False Positive vs False Negative\" mang ý nghĩa chuyên môn: Cảnh báo nhầm trên hoạt động hợp pháp so với bỏ lọt không phát hiện được hành vi nguy hiểm thật."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Authorized Change Window\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Khung thời gian bảo trì đã được phê duyệt chính thức cho phép cập nhật cấu hình hệ thống"
            ],
            "ans": 3,
            "exp": "\"Authorized Change Window\" được hiểu chính xác là: Khung thời gian bảo trì đã được phê duyệt chính thức cho phép cập nhật cấu hình hệ thống."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Phân tích cảnh báo và phát hiện cấu hình bất thường\"?",
            "opts": [
              "Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Phân tích cảnh báo và phát hiện cấu hình bất thường\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Bật hàng trăm cảnh báo thô không phân loại mức độ ưu tiên dẫn tới hàng nghìn email cảnh báo mỗi ngày không ai kiểm tra.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Bật hàng trăm cảnh báo thô không phân loại mức độ ưu tiên dẫn tới hàng nghìn email cảnh báo mỗi ngày không ai kiểm tra."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Phân tích cảnh báo và phát hiện cấu hình bất thường\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Thiết lập Chuẩn FIM & Baseline → Phát hiện Thay đổi Ngoài Change Window → Phân hạng Triage (Loại Nhiễu FP) → Kích hoạt Playbook Khắc phục",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Thiết lập Chuẩn FIM & Baseline → Phát hiện Thay đổi Ngoài Change Window → Phân hạng Triage (Loại Nhiễu FP) → Kích hoạt Playbook Khắc phục."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Phân tích cảnh báo và phát hiện cấu hình bất thường\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Phân tích cảnh báo hiệu quả đòi hỏi xây dựng Đường cơ sở hành vi và cấu hình chuẩn (Baseline) kết hợp Giám sát toàn vẹn tệp (File Integrity Monitoring - FIM): bất kỳ thay đổi trái phép nào trên `/etc/ssh/sshd_config`, Registry bảo mật, luật Firewall, chính sách RLS hay thêm tài khoản Admin ngoài khung giờ bảo trì (Change Window) đều phải phát cảnh báo tức thì."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Phân tích cảnh báo hiệu quả đòi hỏi xây dựng Đường cơ sở hành vi và cấu hình chuẩn (Baseline) kết hợp Giám sát toàn vẹn tệp (File Integrity Monitoring - FIM): bất kỳ thay đổi trái phép nào trên `/etc/ssh/sshd_config`, Registry bảo mật, luật Firewall, chính sách RLS hay thêm tài khoản Admin ngoài khung giờ bảo trì (Change Window) đều phải phát cảnh báo tức thì."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Phân tích cảnh báo và phát hiện cấu hình bất thường\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Phân tích cảnh báo và phát hiện cấu hình bất thường\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Phân tích cảnh báo và phát hiện cấu hình bất thường là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (File Integrity Monitoring (FIM), Alert Fatigue), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-61 Rev. 2 — Incident Handling Guide (Detection & Analysis)",
          "CIS Controls v8.1 — Control 8 & Control 13"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 20. GIÁM SÁT VÀ KIỂM TOÁN BẢO MẬT",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 20] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Nhật ký bảo mật hệ thống\"?",
          "opts": [
            "Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 77. Nhật ký bảo mật hệ thống: Bước 2 (Thực thi Hardening): Đồng bộ đồng hồ NTP toàn hệ thống, ghi đầy đủ sự kiện xác thực/phân quyền/thay đổi cấu hình, lọc bỏ mọi mật khẩu/Token khỏi log và đẩy về máy chủ Log tập trung."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 20] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Security Audit và kiểm toán quyền truy cập\"?",
          "opts": [
            "Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail).",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 78. Security Audit và kiểm toán quyền truy cập: Bước 2 (Thực thi Hardening): Thực hiện kiểm toán quyền đặc quyền hàng tháng, kiểm toán toàn bộ tài khoản người dùng hàng quý và lưu hồ sơ bằng chứng khắc phục (Audit Trail)."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 20] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"SIEM và giám sát tập trung\"?",
          "opts": [
            "Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 79. SIEM và giám sát tập trung: Bước 2 (Thực thi Hardening): Kết nối đủ 7 nhóm nguồn log cốt lõi về SIEM, xây dựng các luật tương quan đa tầng và phân quyền chỉ đọc tách biệt trên kho dữ liệu SIEM."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 20] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Phân tích cảnh báo và phát hiện cấu hình bất thường\"?",
          "opts": [
            "Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 80. Phân tích cảnh báo và phát hiện cấu hình bất thường: Bước 2 (Thực thi Hardening): Triển khai FIM cho các tệp cấu hình trọng yếu, gắn cảnh báo thay đổi cấu hình với phiếu phê duyệt Change Management và tinh chỉnh giảm False Positive."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 20] Khi kết hợp \"NTP Time Synchronization\" và \"File Integrity Monitoring (FIM)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (đồng bộ thời gian mạng thống nhất giúp khớp chính xác chuỗi sự kiện giữa nhiều máy chủ) vừa kiểm soát chặt (cơ chế theo dõi mã băm mật mã thời gian thực để báo động ngay khi tệp hệ thống/cấu hình bị sửa đổi)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 20. GIÁM SÁT VÀ KIỂM TOÁN BẢO MẬT giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
