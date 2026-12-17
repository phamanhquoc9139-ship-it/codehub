/* Học viện CodeHub — Bảo mật Hệ thống Thông tin (ISS_CHAPTERS_P2) */
(function(g){
  g.ISS_CHAPTERS_P2 = [
  {
    "id": 6,
    "title": "CHƯƠNG 6. BẢO MẬT HỆ ĐIỀU HÀNH WINDOWS",
    "desc": "Kiến trúc bảo mật hạt nhân Windows, UAC, tài khoản cục bộ, Microsoft Defender, Firewall, BitLocker và hardening Windows 11.",
    "lessons": [
      {
        "id": 21,
        "title": "Bài 21. Kiến trúc bảo mật Windows",
        "simId": "iss-sim-11",
        "labModule": "hardening",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc bảo mật Windows\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc bảo mật Windows\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kiến trúc bảo mật Windows tách biệt rõ User Mode (ứng dụng chạy giới hạn) và Kernel Mode (nhân hệ điều hành), quản lý quyền thông qua Security Reference Monitor (SRM), Local Security Authority Subsystem Service (LSASS) và Security Identifier (SID) gắn trong Access Token của mỗi tiến trình.",
          "Trên Windows 11 hiện đại, Virtualization-Based Security (VBS) cùng Hypervisor-Protected Code Integrity (HVCI) và Credential Guard sử dụng ảo hóa phần cứng + chip TPM 2.0 để cô lập vùng nhớ chứa thông tin xác thực khỏi cả các tiến trình có quyền quản trị cục bộ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc bảo mật Windows\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Security Identifier (SID)",
            "vi": "Mã định danh bảo mật duy nhất cấp cho người dùng, nhóm hoặc máy tính Windows"
          },
          {
            "en": "LSASS",
            "vi": "Tiến trình hệ thống xác thực người dùng, thực thi chính sách bảo mật và tạo Access Token"
          },
          {
            "en": "Virtualization-Based Security (VBS)",
            "vi": "Sử dụng lớp ảo hóa phần cứng tạo vùng nhớ an toàn tách biệt khỏi hệ điều hành chính"
          },
          {
            "en": "TPM 2.0 (Trusted Platform Module)",
            "vi": "Vi mạch mật mã phần cứng lưu trữ khóa khởi động an toàn và khóa mã hóa ổ đĩa"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc bảo mật Windows",
          "nodes": [
            "UEFI Secure Boot + TPM 2.0",
            "VBS & Credential Guard",
            "LSASS & Access Token (SID)",
            "SRM Kiểm tra ACL Đối tượng"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc bảo mật Windows",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc bảo mật Windows: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "UEFI Secure Boot + TPM 2.0"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "VBS & Credential Guard • LSASS & Access Token (SID)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "SRM Kiểm tra ACL Đối tượng"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc bảo mật Windows\": Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tắt Secure Boot hoặc VBS/Credential Guard khiến thông tin băm xác thực trong bộ nhớ tiến trình dễ bị trích xuất khi máy nhiễm mã độc. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc bảo mật Windows\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc bảo mật Windows\", đối chiếu 4 thuật ngữ cốt lõi (Security Identifier (SID), LSASS, Virtualization-Based Security (VBS), TPM 2.0 (Trusted Platform Module)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc bảo mật Windows\": giả lập tình huống cấu hình lệch chuẩn (Tắt Secure Boot hoặc VBS/Credential Guard khiến thông tin băm xác thực trong bộ nhớ tiến trình ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc bảo mật Windows\" (Tắt Secure Boot hoặc VBS/Credential Guard khiến thông tin băm xác thực trong bộ nhớ tiến trình dễ bị trích xuất khi máy nhiễm mã độc.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc bảo mật Windows.",
          "Đã áp dụng cấu hình chuẩn: Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc bảo mật Windows\", thuật ngữ chuyên ngành \"Security Identifier (SID)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mã định danh bảo mật duy nhất cấp cho người dùng, nhóm hoặc máy tính Windows",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Security Identifier (SID)\" được định nghĩa là: Mã định danh bảo mật duy nhất cấp cho người dùng, nhóm hoặc máy tính Windows. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc bảo mật Windows."
          },
          {
            "q": "Khái niệm \"LSASS\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tiến trình hệ thống xác thực người dùng, thực thi chính sách bảo mật và tạo Access Token",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"LSASS\" chính là: Tiến trình hệ thống xác thực người dùng, thực thi chính sách bảo mật và tạo Access Token."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc bảo mật Windows\", thành phần hoặc khái niệm \"Virtualization-Based Security (VBS)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Sử dụng lớp ảo hóa phần cứng tạo vùng nhớ an toàn tách biệt khỏi hệ điều hành chính",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Virtualization-Based Security (VBS)\" mang ý nghĩa chuyên môn: Sử dụng lớp ảo hóa phần cứng tạo vùng nhớ an toàn tách biệt khỏi hệ điều hành chính."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"TPM 2.0 (Trusted Platform Module)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Vi mạch mật mã phần cứng lưu trữ khóa khởi động an toàn và khóa mã hóa ổ đĩa"
            ],
            "ans": 3,
            "exp": "\"TPM 2.0 (Trusted Platform Module)\" được hiểu chính xác là: Vi mạch mật mã phần cứng lưu trữ khóa khởi động an toàn và khóa mã hóa ổ đĩa."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc bảo mật Windows\"?",
            "opts": [
              "Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc bảo mật Windows\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tắt Secure Boot hoặc VBS/Credential Guard khiến thông tin băm xác thực trong bộ nhớ tiến trình dễ bị trích xuất khi máy nhiễm mã độc.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tắt Secure Boot hoặc VBS/Credential Guard khiến thông tin băm xác thực trong bộ nhớ tiến trình dễ bị trích xuất khi máy nhiễm mã độc."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc bảo mật Windows\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "UEFI Secure Boot + TPM 2.0 → VBS & Credential Guard → LSASS & Access Token (SID) → SRM Kiểm tra ACL Đối tượng",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: UEFI Secure Boot + TPM 2.0 → VBS & Credential Guard → LSASS & Access Token (SID) → SRM Kiểm tra ACL Đối tượng."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc bảo mật Windows\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kiến trúc bảo mật Windows tách biệt rõ User Mode (ứng dụng chạy giới hạn) và Kernel Mode (nhân hệ điều hành), quản lý quyền thông qua Security Reference Monitor (SRM), Local Security Authority Subsystem Service (LSASS) và Security Identifier (SID) gắn trong Access Token của mỗi tiến trình."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kiến trúc bảo mật Windows tách biệt rõ User Mode (ứng dụng chạy giới hạn) và Kernel Mode (nhân hệ điều hành), quản lý quyền thông qua Security Reference Monitor (SRM), Local Security Authority Subsystem Service (LSASS) và Security Identifier (SID) gắn trong Access Token của mỗi tiến trình."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc bảo mật Windows\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc bảo mật Windows\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc bảo mật Windows là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Security Identifier (SID), LSASS), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Windows Security Architecture Overview",
          "CIS Microsoft Windows 11 Enterprise Benchmark"
        ]
      },
      {
        "id": 22,
        "title": "Bài 22. User Account Control và quản lý tài khoản",
        "simId": "iss-sim-11",
        "labModule": "hardening",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"User Account Control và quản lý tài khoản\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"User Account Control và quản lý tài khoản\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "User Account Control (UAC) ngăn các ứng dụng tự ý chạy với đặc quyền quản trị bằng cách cấp Filtered Token (quyền chuẩn) cho phiên làm việc thường ngày và yêu cầu xác nhận tường minh trên Secure Desktop trước khi nâng quyền ( Administrative Elevation).",
          "Quy tắc quan trọng nhất trên máy trạm Windows là người dùng hàng ngày (kể cả nhân viên IT khi đọc email, duyệt web) chỉ đăng nhập bằng tài khoản Standard User; tài khoản Local Administrator riêng biệt chỉ dùng khi bảo trì kỹ thuật và được quản lý mật khẩu ngẫu nhiên qua Windows LAPS.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"User Account Control và quản lý tài khoản\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "User Account Control (UAC)",
            "vi": "Cơ chế kiểm soát và yêu cầu xác nhận trên màn hình bảo mật trước khi nâng đặc quyền"
          },
          {
            "en": "Secure Desktop",
            "vi": "Màn hình riêng biệt tạm khóa tiến trình thường khi hiển thị hộp thoại xác nhận UAC"
          },
          {
            "en": "Standard User",
            "vi": "Tài khoản người dùng chuẩn không được tự ý cài trình điều khiển hay sửa cấu hình hệ thống"
          },
          {
            "en": "Windows LAPS",
            "vi": "Giải pháp tự động xoay vòng và lưu trữ an toàn mật khẩu Local Administrator riêng cho từng máy"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: User Account Control và quản lý tài khoản",
          "nodes": [
            "Đăng nhập Standard User",
            "Yêu cầu Tác vụ Quản trị",
            "UAC Secure Desktop Prompt",
            "Xác thực Tài khoản Admin LAPS"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — User Account Control và quản lý tài khoản",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho User Account Control và quản lý tài khoản: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Đăng nhập Standard User"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Yêu cầu Tác vụ Quản trị • UAC Secure Desktop Prompt"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Xác thực Tài khoản Admin LAPS"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"User Account Control và quản lý tài khoản\": Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cho toàn bộ nhân viên dùng quyền Local Administrator mặc định trên máy trạm hoặc đặt chung một mật khẩu Local Admin trên hàng trăm máy. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"User Account Control và quản lý tài khoản\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"User Account Control và quản lý tài khoản\", đối chiếu 4 thuật ngữ cốt lõi (User Account Control (UAC), Secure Desktop, Standard User, Windows LAPS) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"User Account Control và quản lý tài khoản\": giả lập tình huống cấu hình lệch chuẩn (Cho toàn bộ nhân viên dùng quyền Local Administrator mặc định trên máy trạm hoặc đặt chung một ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"User Account Control và quản lý tài khoản\" (Cho toàn bộ nhân viên dùng quyền Local Administrator mặc định trên máy trạm hoặc đặt chung một mật khẩu Local Admin trên hàng trăm máy.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến User Account Control và quản lý tài khoản.",
          "Đã áp dụng cấu hình chuẩn: Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"User Account Control và quản lý tài khoản\", thuật ngữ chuyên ngành \"User Account Control (UAC)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cơ chế kiểm soát và yêu cầu xác nhận trên màn hình bảo mật trước khi nâng đặc quyền",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"User Account Control (UAC)\" được định nghĩa là: Cơ chế kiểm soát và yêu cầu xác nhận trên màn hình bảo mật trước khi nâng đặc quyền. Đây là khái niệm nền tảng cần nắm vững trong User Account Control và quản lý tài khoản."
          },
          {
            "q": "Khái niệm \"Secure Desktop\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Màn hình riêng biệt tạm khóa tiến trình thường khi hiển thị hộp thoại xác nhận UAC",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Secure Desktop\" chính là: Màn hình riêng biệt tạm khóa tiến trình thường khi hiển thị hộp thoại xác nhận UAC."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"User Account Control và quản lý tài khoản\", thành phần hoặc khái niệm \"Standard User\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tài khoản người dùng chuẩn không được tự ý cài trình điều khiển hay sửa cấu hình hệ thống",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Standard User\" mang ý nghĩa chuyên môn: Tài khoản người dùng chuẩn không được tự ý cài trình điều khiển hay sửa cấu hình hệ thống."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Windows LAPS\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Giải pháp tự động xoay vòng và lưu trữ an toàn mật khẩu Local Administrator riêng cho từng máy"
            ],
            "ans": 3,
            "exp": "\"Windows LAPS\" được hiểu chính xác là: Giải pháp tự động xoay vòng và lưu trữ an toàn mật khẩu Local Administrator riêng cho từng máy."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"User Account Control và quản lý tài khoản\"?",
            "opts": [
              "Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"User Account Control và quản lý tài khoản\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cho toàn bộ nhân viên dùng quyền Local Administrator mặc định trên máy trạm hoặc đặt chung một mật khẩu Local Admin trên hàng trăm máy.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cho toàn bộ nhân viên dùng quyền Local Administrator mặc định trên máy trạm hoặc đặt chung một mật khẩu Local Admin trên hàng trăm máy."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"User Account Control và quản lý tài khoản\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Đăng nhập Standard User → Yêu cầu Tác vụ Quản trị → UAC Secure Desktop Prompt → Xác thực Tài khoản Admin LAPS",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Đăng nhập Standard User → Yêu cầu Tác vụ Quản trị → UAC Secure Desktop Prompt → Xác thực Tài khoản Admin LAPS."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"User Account Control và quản lý tài khoản\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "User Account Control (UAC) ngăn các ứng dụng tự ý chạy với đặc quyền quản trị bằng cách cấp Filtered Token (quyền chuẩn) cho phiên làm việc thường ngày và yêu cầu xác nhận tường minh trên Secure Desktop trước khi nâng quyền ( Administrative Elevation)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: User Account Control (UAC) ngăn các ứng dụng tự ý chạy với đặc quyền quản trị bằng cách cấp Filtered Token (quyền chuẩn) cho phiên làm việc thường ngày và yêu cầu xác nhận tường minh trên Secure Desktop trước khi nâng quyền ( Administrative Elevation)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"User Account Control và quản lý tài khoản\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"User Account Control và quản lý tài khoản\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "User Account Control và quản lý tài khoản là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (User Account Control (UAC), Secure Desktop), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — How User Account Control Works",
          "Microsoft Learn — Windows LAPS Documentation"
        ]
      },
      {
        "id": 23,
        "title": "Bài 23. Microsoft Defender, Firewall và BitLocker",
        "simId": "iss-sim-11",
        "labModule": "hardening",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Microsoft Defender, Firewall và BitLocker\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Microsoft Defender, Firewall và BitLocker\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Ba trụ cột bảo vệ máy trạm Windows 11 gồm: Microsoft Defender Antivirus + Attack Surface Reduction (ASR) bảo vệ thời gian thực kèm Tamper Protection; Windows Defender Firewall lọc lưu lượng theo 3 hồ sơ mạng (Domain, Private, Public); và BitLocker mã hóa toàn bộ ổ đĩa gắn với chip TPM 2.0.",
          "Mã hóa ổ đĩa BitLocker đảm bảo rằng ngay cả khi laptop bị thất lạc hoặc ổ cứng bị tháo rời gắn sang máy khác, toàn bộ dữ liệu bên trong vẫn không thể đọc được nếu không có khóa TPM/PIN hoặc Recovery Key 48 chữ số.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Microsoft Defender, Firewall và BitLocker\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "BitLocker Drive Encryption",
            "vi": "Tính năng mã hóa toàn bộ phân vùng ổ đĩa tích hợp sẵn trên Windows gắn với TPM"
          },
          {
            "en": "Tamper Protection",
            "vi": "Cơ chế ngăn ứng dụng hoặc lệnh trái phép tự ý tắt Microsoft Defender"
          },
          {
            "en": "Attack Surface Reduction (ASR)",
            "vi": "Bộ quy tắc chặn hành vi nguy hiểm như macro Office gọi tiến trình con đáng ngờ"
          },
          {
            "en": "Firewall Network Profile",
            "vi": "Ba chế độ tường lửa Domain, Private và Public áp dụng quy tắc lọc theo môi trường mạng"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Microsoft Defender, Firewall và BitLocker",
          "nodes": [
            "Defender + ASR + Tamper",
            "Firewall (Block Inbound Public)",
            "BitLocker AES-XTS + TPM 2.0",
            "Máy trạm Được Bảo vệ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Microsoft Defender, Firewall và BitLocker",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Microsoft Defender, Firewall và BitLocker: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Defender + ASR + Tamper"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Firewall (Block Inbound Public) • BitLocker AES-XTS + TPM 2.0"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Máy trạm Được Bảo vệ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Microsoft Defender, Firewall và BitLocker\": Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tắt Windows Firewall để \"chia sẻ file cho tiện\" hoặc sử dụng laptop chứa hồ sơ nhạy cảm nhưng không bật mã hóa ổ đĩa BitLocker. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Microsoft Defender, Firewall và BitLocker\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Microsoft Defender, Firewall và BitLocker\", đối chiếu 4 thuật ngữ cốt lõi (BitLocker Drive Encryption, Tamper Protection, Attack Surface Reduction (ASR), Firewall Network Profile) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Microsoft Defender, Firewall và BitLocker\": giả lập tình huống cấu hình lệch chuẩn (Tắt Windows Firewall để \"chia sẻ file cho tiện\" hoặc sử dụng laptop chứa hồ sơ nhạy cảm nhưng k...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Microsoft Defender, Firewall và BitLocker\" (Tắt Windows Firewall để \"chia sẻ file cho tiện\" hoặc sử dụng laptop chứa hồ sơ nhạy cảm nhưng không bật mã hóa ổ đĩa BitLocker.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Microsoft Defender, Firewall và BitLocker.",
          "Đã áp dụng cấu hình chuẩn: Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Microsoft Defender, Firewall và BitLocker\", thuật ngữ chuyên ngành \"BitLocker Drive Encryption\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Tính năng mã hóa toàn bộ phân vùng ổ đĩa tích hợp sẵn trên Windows gắn với TPM",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"BitLocker Drive Encryption\" được định nghĩa là: Tính năng mã hóa toàn bộ phân vùng ổ đĩa tích hợp sẵn trên Windows gắn với TPM. Đây là khái niệm nền tảng cần nắm vững trong Microsoft Defender, Firewall và BitLocker."
          },
          {
            "q": "Khái niệm \"Tamper Protection\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cơ chế ngăn ứng dụng hoặc lệnh trái phép tự ý tắt Microsoft Defender",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Tamper Protection\" chính là: Cơ chế ngăn ứng dụng hoặc lệnh trái phép tự ý tắt Microsoft Defender."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Microsoft Defender, Firewall và BitLocker\", thành phần hoặc khái niệm \"Attack Surface Reduction (ASR)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bộ quy tắc chặn hành vi nguy hiểm như macro Office gọi tiến trình con đáng ngờ",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Attack Surface Reduction (ASR)\" mang ý nghĩa chuyên môn: Bộ quy tắc chặn hành vi nguy hiểm như macro Office gọi tiến trình con đáng ngờ."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Firewall Network Profile\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Ba chế độ tường lửa Domain, Private và Public áp dụng quy tắc lọc theo môi trường mạng"
            ],
            "ans": 3,
            "exp": "\"Firewall Network Profile\" được hiểu chính xác là: Ba chế độ tường lửa Domain, Private và Public áp dụng quy tắc lọc theo môi trường mạng."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Microsoft Defender, Firewall và BitLocker\"?",
            "opts": [
              "Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Microsoft Defender, Firewall và BitLocker\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tắt Windows Firewall để \"chia sẻ file cho tiện\" hoặc sử dụng laptop chứa hồ sơ nhạy cảm nhưng không bật mã hóa ổ đĩa BitLocker.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tắt Windows Firewall để \"chia sẻ file cho tiện\" hoặc sử dụng laptop chứa hồ sơ nhạy cảm nhưng không bật mã hóa ổ đĩa BitLocker."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Microsoft Defender, Firewall và BitLocker\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Defender + ASR + Tamper → Firewall (Block Inbound Public) → BitLocker AES-XTS + TPM 2.0 → Máy trạm Được Bảo vệ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Defender + ASR + Tamper → Firewall (Block Inbound Public) → BitLocker AES-XTS + TPM 2.0 → Máy trạm Được Bảo vệ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Microsoft Defender, Firewall và BitLocker\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Ba trụ cột bảo vệ máy trạm Windows 11 gồm: Microsoft Defender Antivirus + Attack Surface Reduction (ASR) bảo vệ thời gian thực kèm Tamper Protection; Windows Defender Firewall lọc lưu lượng theo 3 hồ sơ mạng (Domain, Private, Public); và BitLocker mã hóa toàn bộ ổ đĩa gắn với chip TPM 2.0."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Ba trụ cột bảo vệ máy trạm Windows 11 gồm: Microsoft Defender Antivirus + Attack Surface Reduction (ASR) bảo vệ thời gian thực kèm Tamper Protection; Windows Defender Firewall lọc lưu lượng theo 3 hồ sơ mạng (Domain, Private, Public); và BitLocker mã hóa toàn bộ ổ đĩa gắn với chip TPM 2.0."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Microsoft Defender, Firewall và BitLocker\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Microsoft Defender, Firewall và BitLocker\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Microsoft Defender, Firewall và BitLocker là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (BitLocker Drive Encryption, Tamper Protection), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — BitLocker Countermeasures",
          "CISA Securing Windows Workstations Guide"
        ]
      },
      {
        "id": 24,
        "title": "Bài 24. Tăng cường cấu hình bảo mật Windows 11",
        "simId": "iss-sim-11",
        "labModule": "hardening",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Tăng cường cấu hình bảo mật Windows 11\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Tăng cường cấu hình bảo mật Windows 11\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Tăng cường bảo mật (OS Hardening) Windows 11 là quá trình thu hẹp tối đa bề mặt tấn công: gỡ bỏ dịch vụ/giao thức lỗi thời (SMBv1, Telnet Client, NetBIOS/LLMNR), tắt AutoRun thiết bị USB, giới hạn thực thi script bằng AppLocker/WDAC và bật ghi nhật ký PowerShell Script Block Logging.",
          "Việc áp dụng Microsoft Security Compliance Toolkit hoặc CIS Benchmark giúp chuẩn hóa hàng trăm thiết lập bảo mật đồng nhất, tránh bỏ sót thủ công và dễ dàng so sánh cấu hình Trước – Sau khi hardening.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Tăng cường cấu hình bảo mật Windows 11\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "OS Hardening",
            "vi": "Quá trình tinh gọn, khóa chặt cấu hình hệ điều hành nhằm giảm thiểu bề mặt tấn công"
          },
          {
            "en": "Windows Defender Application Control",
            "vi": "Cơ chế danh sách trắng chỉ cho phép thực thi phần mềm có chữ ký tin cậy"
          },
          {
            "en": "SMBv1 Deprecation",
            "vi": "Loại bỏ hoàn toàn giao thức chia sẻ tệp SMBv1 lỗi thời nhiều lỗ hổng nghiêm trọng"
          },
          {
            "en": "Security Compliance Toolkit",
            "vi": "Bộ công cụ và mẫu cấu hình chuẩn bảo mật chính thức từ Microsoft"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Tăng cường cấu hình bảo mật Windows 11",
          "nodes": [
            "Kiểm tra Cấu hình Mặc định",
            "Tắt Dịch vụ Thừa (SMBv1/LLMNR)",
            "Áp dụng Baseline & WDAC",
            "Đối chiếu Điểm Hardening"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Tăng cường cấu hình bảo mật Windows 11",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Tăng cường cấu hình bảo mật Windows 11: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Kiểm tra Cấu hình Mặc định"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Tắt Dịch vụ Thừa (SMBv1/LLMNR) • Áp dụng Baseline & WDAC"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Đối chiếu Điểm Hardening"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Tăng cường cấu hình bảo mật Windows 11\": Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Để bật giao thức SMBv1 cũ, không khóa màn hình tự động và tắt Windows Update trong thời gian dài. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Tăng cường cấu hình bảo mật Windows 11\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Tăng cường cấu hình bảo mật Windows 11\", đối chiếu 4 thuật ngữ cốt lõi (OS Hardening, Windows Defender Application Control, SMBv1 Deprecation, Security Compliance Toolkit) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Tăng cường cấu hình bảo mật Windows 11\": giả lập tình huống cấu hình lệch chuẩn (Để bật giao thức SMBv1 cũ, không khóa màn hình tự động và tắt Windows Update trong thời gian dà...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Tăng cường cấu hình bảo mật Windows 11\" (Để bật giao thức SMBv1 cũ, không khóa màn hình tự động và tắt Windows Update trong thời gian dài.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Tăng cường cấu hình bảo mật Windows 11.",
          "Đã áp dụng cấu hình chuẩn: Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Tăng cường cấu hình bảo mật Windows 11\", thuật ngữ chuyên ngành \"OS Hardening\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Quá trình tinh gọn, khóa chặt cấu hình hệ điều hành nhằm giảm thiểu bề mặt tấn công",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"OS Hardening\" được định nghĩa là: Quá trình tinh gọn, khóa chặt cấu hình hệ điều hành nhằm giảm thiểu bề mặt tấn công. Đây là khái niệm nền tảng cần nắm vững trong Tăng cường cấu hình bảo mật Windows 11."
          },
          {
            "q": "Khái niệm \"Windows Defender Application Control\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cơ chế danh sách trắng chỉ cho phép thực thi phần mềm có chữ ký tin cậy",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Windows Defender Application Control\" chính là: Cơ chế danh sách trắng chỉ cho phép thực thi phần mềm có chữ ký tin cậy."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Tăng cường cấu hình bảo mật Windows 11\", thành phần hoặc khái niệm \"SMBv1 Deprecation\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Loại bỏ hoàn toàn giao thức chia sẻ tệp SMBv1 lỗi thời nhiều lỗ hổng nghiêm trọng",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"SMBv1 Deprecation\" mang ý nghĩa chuyên môn: Loại bỏ hoàn toàn giao thức chia sẻ tệp SMBv1 lỗi thời nhiều lỗ hổng nghiêm trọng."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Security Compliance Toolkit\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Bộ công cụ và mẫu cấu hình chuẩn bảo mật chính thức từ Microsoft"
            ],
            "ans": 3,
            "exp": "\"Security Compliance Toolkit\" được hiểu chính xác là: Bộ công cụ và mẫu cấu hình chuẩn bảo mật chính thức từ Microsoft."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Tăng cường cấu hình bảo mật Windows 11\"?",
            "opts": [
              "Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Tăng cường cấu hình bảo mật Windows 11\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Để bật giao thức SMBv1 cũ, không khóa màn hình tự động và tắt Windows Update trong thời gian dài.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Để bật giao thức SMBv1 cũ, không khóa màn hình tự động và tắt Windows Update trong thời gian dài."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Tăng cường cấu hình bảo mật Windows 11\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Kiểm tra Cấu hình Mặc định → Tắt Dịch vụ Thừa (SMBv1/LLMNR) → Áp dụng Baseline & WDAC → Đối chiếu Điểm Hardening",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Kiểm tra Cấu hình Mặc định → Tắt Dịch vụ Thừa (SMBv1/LLMNR) → Áp dụng Baseline & WDAC → Đối chiếu Điểm Hardening."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Tăng cường cấu hình bảo mật Windows 11\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Tăng cường bảo mật (OS Hardening) Windows 11 là quá trình thu hẹp tối đa bề mặt tấn công: gỡ bỏ dịch vụ/giao thức lỗi thời (SMBv1, Telnet Client, NetBIOS/LLMNR), tắt AutoRun thiết bị USB, giới hạn thực thi script bằng AppLocker/WDAC và bật ghi nhật ký PowerShell Script Block Logging."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Tăng cường bảo mật (OS Hardening) Windows 11 là quá trình thu hẹp tối đa bề mặt tấn công: gỡ bỏ dịch vụ/giao thức lỗi thời (SMBv1, Telnet Client, NetBIOS/LLMNR), tắt AutoRun thiết bị USB, giới hạn thực thi script bằng AppLocker/WDAC và bật ghi nhật ký PowerShell Script Block Logging."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Tăng cường cấu hình bảo mật Windows 11\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Tăng cường cấu hình bảo mật Windows 11\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Tăng cường cấu hình bảo mật Windows 11 là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (OS Hardening, Windows Defender Application Control), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Security Compliance Toolkit 1.0 (Windows 11 Baseline)",
          "CIS Microsoft Windows 11 Benchmark v3.0"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 6. BẢO MẬT HỆ ĐIỀU HÀNH WINDOWS",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 6] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc bảo mật Windows\"?",
          "opts": [
            "Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 21. Kiến trúc bảo mật Windows: Bước 2 (Thực thi Hardening): Kích hoạt Secure Boot, TPM 2.0, Memory Integrity (HVCI) và Credential Guard trên toàn bộ máy trạm Windows 11 của tổ chức."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 6] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"User Account Control và quản lý tài khoản\"?",
          "opts": [
            "Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 22. User Account Control và quản lý tài khoản: Bước 2 (Thực thi Hardening): Chuyển tài khoản làm việc hàng ngày về Standard User, bật UAC ở mức Secure Desktop và quản lý mật khẩu quản trị cục bộ bằng Windows LAPS."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 6] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Microsoft Defender, Firewall và BitLocker\"?",
          "opts": [
            "Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 23. Microsoft Defender, Firewall và BitLocker: Bước 2 (Thực thi Hardening): Bật Microsoft Defender + Tamper Protection, đặt Windows Firewall chặn mọi kết nối Inbound mặc định ở mạng Public và bật BitLocker lưu Recovery Key an toàn."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 6] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Tăng cường cấu hình bảo mật Windows 11\"?",
          "opts": [
            "Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 24. Tăng cường cấu hình bảo mật Windows 11: Bước 2 (Thực thi Hardening): Vô hiệu hóa SMBv1/LLMNR, bật tự động khóa màn hình sau ≤ 10 phút không tương tác, bật cập nhật tự động và kích hoạt nhật ký kiểm toán sự kiện bảo mật."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 6] Khi kết hợp \"Security Identifier (SID)\" và \"OS Hardening\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (mã định danh bảo mật duy nhất cấp cho người dùng, nhóm hoặc máy tính windows) vừa kiểm soát chặt (quá trình tinh gọn, khóa chặt cấu hình hệ điều hành nhằm giảm thiểu bề mặt tấn công)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 6. BẢO MẬT HỆ ĐIỀU HÀNH WINDOWS giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 7,
    "title": "CHƯƠNG 7. BẢO MẬT HỆ ĐIỀU HÀNH LINUX",
    "desc": "Kiến trúc hạt nhân Linux, phân quyền người dùng/tập tin rwx, kiểm soát Sudo/SELinux/AppArmor và hardening máy chủ Linux.",
    "lessons": [
      {
        "id": 25,
        "title": "Bài 25. Kiến trúc bảo mật Linux",
        "simId": "iss-sim-12",
        "labModule": "hardening",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc bảo mật Linux\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc bảo mật Linux\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hệ điều hành Linux tổ chức bảo mật xoay quanh Hạt nhân (Kernel Space) tách biệt hoàn toàn với User Space, định danh mọi người dùng/tiến trình bằng UID/GID (trong đó `UID 0` là siêu quản trị `root`), kết hợp Linux Capabilities để chia nhỏ quyền hạt nhân thay vì cấp trọn quyền root.",
          "Mọi cấu hình trên Linux đều biểu diễn dưới dạng tập tin (`/etc/passwd`, `/etc/shadow` chứa mật khẩu băm yescrypt/SHA-512 chỉ root đọc được, `/etc/ssh/sshd_config`), kết hợp Namespaces và cgroups làm nền tảng cô lập tiến trình.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc bảo mật Linux\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "UID / GID",
            "vi": "Mã số định danh người dùng và nhóm trên hạt nhân Linux (UID 0 dành riêng cho root)"
          },
          {
            "en": "/etc/shadow",
            "vi": "Tập tin hệ thống lưu mật khẩu đã băm kèm Salt và chính sách hạn dùng mật khẩu"
          },
          {
            "en": "Linux Capabilities",
            "vi": "Cơ chế chia nhỏ quyền root thành từng quyền hẹp độc lập (như CAP_NET_BIND_SERVICE)"
          },
          {
            "en": "Kernel Space vs User Space",
            "vi": "Sự phân tách vùng nhớ đặc quyền của nhân hệ điều hành với vùng nhớ ứng dụng"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc bảo mật Linux",
          "nodes": [
            "User Space Process (UID/GID)",
            "System Call Interface",
            "DAC + Capabilities + MAC",
            "Linux Kernel & Tài nguyên"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc bảo mật Linux",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc bảo mật Linux: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "User Space Process (UID/GID)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "System Call Interface • DAC + Capabilities + MAC"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Linux Kernel & Tài nguyên"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc bảo mật Linux\": Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Chạy dịch vụ web hoặc ứng dụng người dùng trực tiếp bằng tài khoản `root` khiến lỗ hổng ứng dụng dẫn thẳng tới chiếm quyền toàn máy chủ. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc bảo mật Linux\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc bảo mật Linux\", đối chiếu 4 thuật ngữ cốt lõi (UID / GID, /etc/shadow, Linux Capabilities, Kernel Space vs User Space) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc bảo mật Linux\": giả lập tình huống cấu hình lệch chuẩn (Chạy dịch vụ web hoặc ứng dụng người dùng trực tiếp bằng tài khoản `root` khiến lỗ hổng ứng dụn...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc bảo mật Linux\" (Chạy dịch vụ web hoặc ứng dụng người dùng trực tiếp bằng tài khoản `root` khiến lỗ hổng ứng dụng dẫn thẳng tới chiếm quyền toàn máy chủ.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc bảo mật Linux.",
          "Đã áp dụng cấu hình chuẩn: Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc bảo mật Linux\", thuật ngữ chuyên ngành \"UID / GID\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mã số định danh người dùng và nhóm trên hạt nhân Linux (UID 0 dành riêng cho root)",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"UID / GID\" được định nghĩa là: Mã số định danh người dùng và nhóm trên hạt nhân Linux (UID 0 dành riêng cho root). Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc bảo mật Linux."
          },
          {
            "q": "Khái niệm \"/etc/shadow\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tập tin hệ thống lưu mật khẩu đã băm kèm Salt và chính sách hạn dùng mật khẩu",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"/etc/shadow\" chính là: Tập tin hệ thống lưu mật khẩu đã băm kèm Salt và chính sách hạn dùng mật khẩu."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc bảo mật Linux\", thành phần hoặc khái niệm \"Linux Capabilities\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Cơ chế chia nhỏ quyền root thành từng quyền hẹp độc lập (như CAP_NET_BIND_SERVICE)",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Linux Capabilities\" mang ý nghĩa chuyên môn: Cơ chế chia nhỏ quyền root thành từng quyền hẹp độc lập (như CAP_NET_BIND_SERVICE)."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Kernel Space vs User Space\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Sự phân tách vùng nhớ đặc quyền của nhân hệ điều hành với vùng nhớ ứng dụng"
            ],
            "ans": 3,
            "exp": "\"Kernel Space vs User Space\" được hiểu chính xác là: Sự phân tách vùng nhớ đặc quyền của nhân hệ điều hành với vùng nhớ ứng dụng."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc bảo mật Linux\"?",
            "opts": [
              "Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc bảo mật Linux\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Chạy dịch vụ web hoặc ứng dụng người dùng trực tiếp bằng tài khoản `root` khiến lỗ hổng ứng dụng dẫn thẳng tới chiếm quyền toàn máy chủ.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Chạy dịch vụ web hoặc ứng dụng người dùng trực tiếp bằng tài khoản `root` khiến lỗ hổng ứng dụng dẫn thẳng tới chiếm quyền toàn máy chủ."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc bảo mật Linux\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "User Space Process (UID/GID) → System Call Interface → DAC + Capabilities + MAC → Linux Kernel & Tài nguyên",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: User Space Process (UID/GID) → System Call Interface → DAC + Capabilities + MAC → Linux Kernel & Tài nguyên."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc bảo mật Linux\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hệ điều hành Linux tổ chức bảo mật xoay quanh Hạt nhân (Kernel Space) tách biệt hoàn toàn với User Space, định danh mọi người dùng/tiến trình bằng UID/GID (trong đó `UID 0` là siêu quản trị `root`), kết hợp Linux Capabilities để chia nhỏ quyền hạt nhân thay vì cấp trọn quyền root."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hệ điều hành Linux tổ chức bảo mật xoay quanh Hạt nhân (Kernel Space) tách biệt hoàn toàn với User Space, định danh mọi người dùng/tiến trình bằng UID/GID (trong đó `UID 0` là siêu quản trị `root`), kết hợp Linux Capabilities để chia nhỏ quyền hạt nhân thay vì cấp trọn quyền root."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc bảo mật Linux\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc bảo mật Linux\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc bảo mật Linux là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (UID / GID, /etc/shadow), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Linux Kernel Security Documentation",
          "CIS Ubuntu Linux 22.04 / 24.04 LTS Benchmark"
        ]
      },
      {
        "id": 26,
        "title": "Bài 26. User, Group và quyền tập tin",
        "simId": "iss-sim-16",
        "labModule": "file_sec",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"User, Group và quyền tập tin\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"User, Group và quyền tập tin\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kiểm soát truy cập tùy nghi (DAC) trên Linux gán mỗi tập tin/thư mục cho 3 chủ thể: Owner (`u`), Group (`g`), Others (`o`) với 3 quyền cơ bản: Read (`r=4`), Write (`w=2`), Execute (`x=1`), tạo thành mã bát phân như `0640` (`rw-r-----`) hoặc `0750` (`rwxr-x---`).",
          "Ngoài ra, Linux có 3 bit đặc biệt: SUID (`4000` — chạy với quyền chủ sở hữu tập tin), SGID (`2000` — kế thừa nhóm trên thư mục dùng chung) và Sticky Bit (`1000` — như trên `/tmp`, chỉ chủ sở hữu mới xóa được tập tin của mình). Quản trị viên phải thường xuyên rà soát các tập tin có bit SUID bất thường và tuyệt đối tránh quyền `0777` (World-Writable).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"User, Group và quyền tập tin\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Discretionary Access Control (DAC)",
            "vi": "Mô hình phân quyền dựa trên chủ sở hữu tập tin và nhóm người dùng (u/g/o)"
          },
          {
            "en": "Octal Permission (chmod)",
            "vi": "Biểu diễn quyền đọc (4), ghi (2), thực thi (1) bằng hệ bát phân như 0600, 0640, 0750"
          },
          {
            "en": "umask",
            "vi": "Mặt nạ xác định các quyền mặc định bị lược bỏ khi tạo tập tin hoặc thư mục mới"
          },
          {
            "en": "SUID / Sticky Bit",
            "vi": "Các bit quyền đặc biệt điều khiển ngữ cảnh thực thi và chống xóa chéo trong thư mục chung"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: User, Group và quyền tập tin",
          "nodes": [
            "Kiểm tra UID/GID Tiến trình",
            "Đối chiếu Owner → Group → Others",
            "Áp dụng r(4) w(2) x(1) + Sticky",
            "Quyết định Cho phép / Từ chối"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — User, Group và quyền tập tin",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho User, Group và quyền tập tin: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Kiểm tra UID/GID Tiến trình"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Đối chiếu Owner → Group → Others • Áp dụng r(4) w(2) x(1) + Sticky"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Quyết định Cho phép / Từ chối"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"User, Group và quyền tập tin\": Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đặt lệnh `chmod 777` cho thư mục mã nguồn web hoặc tập tin cấu hình chứa mật khẩu cơ sở dữ liệu. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"User, Group và quyền tập tin\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"User, Group và quyền tập tin\", đối chiếu 4 thuật ngữ cốt lõi (Discretionary Access Control (DAC), Octal Permission (chmod), umask, SUID / Sticky Bit) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"User, Group và quyền tập tin\": giả lập tình huống cấu hình lệch chuẩn (Đặt lệnh `chmod 777` cho thư mục mã nguồn web hoặc tập tin cấu hình chứa mật khẩu cơ sở dữ liệu...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"User, Group và quyền tập tin\" (Đặt lệnh `chmod 777` cho thư mục mã nguồn web hoặc tập tin cấu hình chứa mật khẩu cơ sở dữ liệu.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến User, Group và quyền tập tin.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"User, Group và quyền tập tin\", thuật ngữ chuyên ngành \"Discretionary Access Control (DAC)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mô hình phân quyền dựa trên chủ sở hữu tập tin và nhóm người dùng (u/g/o)",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Discretionary Access Control (DAC)\" được định nghĩa là: Mô hình phân quyền dựa trên chủ sở hữu tập tin và nhóm người dùng (u/g/o). Đây là khái niệm nền tảng cần nắm vững trong User, Group và quyền tập tin."
          },
          {
            "q": "Khái niệm \"Octal Permission (chmod)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Biểu diễn quyền đọc (4), ghi (2), thực thi (1) bằng hệ bát phân như 0600, 0640, 0750",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Octal Permission (chmod)\" chính là: Biểu diễn quyền đọc (4), ghi (2), thực thi (1) bằng hệ bát phân như 0600, 0640, 0750."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"User, Group và quyền tập tin\", thành phần hoặc khái niệm \"umask\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Mặt nạ xác định các quyền mặc định bị lược bỏ khi tạo tập tin hoặc thư mục mới",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"umask\" mang ý nghĩa chuyên môn: Mặt nạ xác định các quyền mặc định bị lược bỏ khi tạo tập tin hoặc thư mục mới."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"SUID / Sticky Bit\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Các bit quyền đặc biệt điều khiển ngữ cảnh thực thi và chống xóa chéo trong thư mục chung"
            ],
            "ans": 3,
            "exp": "\"SUID / Sticky Bit\" được hiểu chính xác là: Các bit quyền đặc biệt điều khiển ngữ cảnh thực thi và chống xóa chéo trong thư mục chung."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"User, Group và quyền tập tin\"?",
            "opts": [
              "Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"User, Group và quyền tập tin\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đặt lệnh `chmod 777` cho thư mục mã nguồn web hoặc tập tin cấu hình chứa mật khẩu cơ sở dữ liệu.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đặt lệnh `chmod 777` cho thư mục mã nguồn web hoặc tập tin cấu hình chứa mật khẩu cơ sở dữ liệu."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"User, Group và quyền tập tin\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Kiểm tra UID/GID Tiến trình → Đối chiếu Owner → Group → Others → Áp dụng r(4) w(2) x(1) + Sticky → Quyết định Cho phép / Từ chối",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Kiểm tra UID/GID Tiến trình → Đối chiếu Owner → Group → Others → Áp dụng r(4) w(2) x(1) + Sticky → Quyết định Cho phép / Từ chối."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"User, Group và quyền tập tin\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kiểm soát truy cập tùy nghi (DAC) trên Linux gán mỗi tập tin/thư mục cho 3 chủ thể: Owner (`u`), Group (`g`), Others (`o`) với 3 quyền cơ bản: Read (`r=4`), Write (`w=2`), Execute (`x=1`), tạo thành mã bát phân như `0640` (`rw-r-----`) hoặc `0750` (`rwxr-x---`)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kiểm soát truy cập tùy nghi (DAC) trên Linux gán mỗi tập tin/thư mục cho 3 chủ thể: Owner (`u`), Group (`g`), Others (`o`) với 3 quyền cơ bản: Read (`r=4`), Write (`w=2`), Execute (`x=1`), tạo thành mã bát phân như `0640` (`rw-r-----`) hoặc `0750` (`rwxr-x---`)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"User, Group và quyền tập tin\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"User, Group và quyền tập tin\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "User, Group và quyền tập tin là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Discretionary Access Control (DAC), Octal Permission (chmod)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Debian Administrator’s Handbook — Unix Permissions",
          "CIS Debian Linux 12 Benchmark"
        ]
      },
      {
        "id": 27,
        "title": "Bài 27. Sudo, SELinux và AppArmor",
        "simId": "iss-sim-12",
        "labModule": "hardening",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Sudo, SELinux và AppArmor\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Sudo, SELinux và AppArmor\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Thay vì đăng nhập trực tiếp `root`, công cụ `sudo` (cấu hình qua `visudo` tại `/etc/sudoers`) cho phép cấp quyền thực thi từng lệnh quản trị cụ thể kèm ghi nhật ký đầy đủ người gọi, lệnh gọi và thời gian.",
          "Để vượt qua giới hạn của DAC, Linux triển khai Kiểm soát truy cập bắt buộc (MAC) thông qua SELinux (RHEL/Rocky) hoặc AppArmor (Ubuntu/Debian): ngay cả khi tiến trình Web Server bị chiếm quyền chạy dưới user cao, hồ sơ MAC vẫn giam tiến trình chỉ được đọc đúng thư mục `/var/www` và cấm chạm vào `/etc/shadow` hay mở kết nối lạ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Sudo, SELinux và AppArmor\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "sudo (/etc/sudoers)",
            "vi": "Cơ chế ủy quyền thực thi lệnh quản trị có kiểm soát và ghi nhật ký giải trình"
          },
          {
            "en": "Mandatory Access Control (MAC)",
            "vi": "Kiểm soát truy cập bắt buộc do hạt nhân cưỡng chế theo chính sách nhãn/hồ sơ bảo mật"
          },
          {
            "en": "SELinux (Security-Enhanced Linux)",
            "vi": "Hệ thống MAC gắn nhãn ngữ cảnh bảo mật cho mọi tiến trình, tập tin và cổng mạng"
          },
          {
            "en": "AppArmor",
            "vi": "Mô-đun bảo mật hạt nhân Linux giới hạn quyền của từng chương trình theo đường dẫn hồ sơ"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Sudo, SELinux và AppArmor",
          "nodes": [
            "Tài khoản Thường + sudo Hẹp",
            "Kiểm tra Quyền DAC (rwx)",
            "Kiểm tra Hồ sơ MAC (SELinux/AppArmor)",
            "Ghi Nhật ký Auditd"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Sudo, SELinux và AppArmor",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Sudo, SELinux và AppArmor: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Tài khoản Thường + sudo Hẹp"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kiểm tra Quyền DAC (rwx) • Kiểm tra Hồ sơ MAC (SELinux/AppArmor)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Ghi Nhật ký Auditd"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Sudo, SELinux và AppArmor\": Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tắt hẳn SELinux (`SELINUX=disabled`) hoặc cấp `ALL=(ALL) NOPASSWD: ALL` tràn lan cho tài khoản ứng dụng. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Sudo, SELinux và AppArmor\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Sudo, SELinux và AppArmor\", đối chiếu 4 thuật ngữ cốt lõi (sudo (/etc/sudoers), Mandatory Access Control (MAC), SELinux (Security-Enhanced Linux), AppArmor) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Sudo, SELinux và AppArmor\": giả lập tình huống cấu hình lệch chuẩn (Tắt hẳn SELinux (`SELINUX=disabled`) hoặc cấp `ALL=(ALL) NOPASSWD: ALL` tràn lan cho tài khoản ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Sudo, SELinux và AppArmor\" (Tắt hẳn SELinux (`SELINUX=disabled`) hoặc cấp `ALL=(ALL) NOPASSWD: ALL` tràn lan cho tài khoản ứng dụng.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Sudo, SELinux và AppArmor.",
          "Đã áp dụng cấu hình chuẩn: Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Sudo, SELinux và AppArmor\", thuật ngữ chuyên ngành \"sudo (/etc/sudoers)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cơ chế ủy quyền thực thi lệnh quản trị có kiểm soát và ghi nhật ký giải trình",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"sudo (/etc/sudoers)\" được định nghĩa là: Cơ chế ủy quyền thực thi lệnh quản trị có kiểm soát và ghi nhật ký giải trình. Đây là khái niệm nền tảng cần nắm vững trong Sudo, SELinux và AppArmor."
          },
          {
            "q": "Khái niệm \"Mandatory Access Control (MAC)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Kiểm soát truy cập bắt buộc do hạt nhân cưỡng chế theo chính sách nhãn/hồ sơ bảo mật",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Mandatory Access Control (MAC)\" chính là: Kiểm soát truy cập bắt buộc do hạt nhân cưỡng chế theo chính sách nhãn/hồ sơ bảo mật."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Sudo, SELinux và AppArmor\", thành phần hoặc khái niệm \"SELinux (Security-Enhanced Linux)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Hệ thống MAC gắn nhãn ngữ cảnh bảo mật cho mọi tiến trình, tập tin và cổng mạng",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"SELinux (Security-Enhanced Linux)\" mang ý nghĩa chuyên môn: Hệ thống MAC gắn nhãn ngữ cảnh bảo mật cho mọi tiến trình, tập tin và cổng mạng."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"AppArmor\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Mô-đun bảo mật hạt nhân Linux giới hạn quyền của từng chương trình theo đường dẫn hồ sơ"
            ],
            "ans": 3,
            "exp": "\"AppArmor\" được hiểu chính xác là: Mô-đun bảo mật hạt nhân Linux giới hạn quyền của từng chương trình theo đường dẫn hồ sơ."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Sudo, SELinux và AppArmor\"?",
            "opts": [
              "Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Sudo, SELinux và AppArmor\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tắt hẳn SELinux (`SELINUX=disabled`) hoặc cấp `ALL=(ALL) NOPASSWD: ALL` tràn lan cho tài khoản ứng dụng.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tắt hẳn SELinux (`SELINUX=disabled`) hoặc cấp `ALL=(ALL) NOPASSWD: ALL` tràn lan cho tài khoản ứng dụng."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Sudo, SELinux và AppArmor\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Tài khoản Thường + sudo Hẹp → Kiểm tra Quyền DAC (rwx) → Kiểm tra Hồ sơ MAC (SELinux/AppArmor) → Ghi Nhật ký Auditd",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Tài khoản Thường + sudo Hẹp → Kiểm tra Quyền DAC (rwx) → Kiểm tra Hồ sơ MAC (SELinux/AppArmor) → Ghi Nhật ký Auditd."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Sudo, SELinux và AppArmor\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Thay vì đăng nhập trực tiếp `root`, công cụ `sudo` (cấu hình qua `visudo` tại `/etc/sudoers`) cho phép cấp quyền thực thi từng lệnh quản trị cụ thể kèm ghi nhật ký đầy đủ người gọi, lệnh gọi và thời gian."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Thay vì đăng nhập trực tiếp `root`, công cụ `sudo` (cấu hình qua `visudo` tại `/etc/sudoers`) cho phép cấp quyền thực thi từng lệnh quản trị cụ thể kèm ghi nhật ký đầy đủ người gọi, lệnh gọi và thời gian."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Sudo, SELinux và AppArmor\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Sudo, SELinux và AppArmor\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Sudo, SELinux và AppArmor là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (sudo (/etc/sudoers), Mandatory Access Control (MAC)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Red Hat Enterprise Linux — Using SELinux Documentation",
          "Ubuntu Server Guide — AppArmor & Sudo Security"
        ]
      },
      {
        "id": 28,
        "title": "Bài 28. Tăng cường cấu hình bảo mật máy chủ Linux",
        "simId": "iss-sim-12",
        "labModule": "hardening",
        "domain": "os",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Tăng cường cấu hình bảo mật máy chủ Linux\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Tăng cường cấu hình bảo mật máy chủ Linux\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hardening máy chủ Ubuntu/Debian tập trung vào 5 hạng mục thiết yếu: (1) Bảo mật OpenSSH (`PermitRootLogin no`, `PasswordAuthentication no`, chỉ dùng khóa Ed25519/RSA-4096); (2) Bật tường lửa `ufw` hoặc `nftables` theo nguyên tắc Default-Deny Inbound; (3) Bật tự động cập nhật bản vá bảo mật (`unattended-upgrades`); (4) Vô hiệu hóa dịch vụ mạng không dùng; và (5) Bật `auditd` + `fail2ban` chống dò mật khẩu.",
          "Mọi thay đổi cấu hình máy chủ cần được kiểm chứng tự động thông qua hồ sơ CIS Benchmark hoặc kịch bản kiểm toán cấu hình trước khi mở lưu lượng thực tế.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Tăng cường cấu hình bảo mật máy chủ Linux\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "SSH Key-Based Authentication",
            "vi": "Xác thực quản trị từ xa bằng cặp khóa mật mã Ed25519 thay cho mật khẩu truyền thống"
          },
          {
            "en": "UFW / nftables",
            "vi": "Khung lọc gói tin tường lửa tích hợp trong hạt nhân Linux"
          },
          {
            "en": "unattended-upgrades",
            "vi": "Dịch vụ tự động tải và cài đặt các bản cập nhật vá lỗi bảo mật trên Debian/Ubuntu"
          },
          {
            "en": "auditd (Linux Auditing System)",
            "vi": "Trình nền ghi nhật ký kiểm toán cấp hệ thống theo dõi truy cập tập tin và lời gọi hệ thống"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Tăng cường cấu hình bảo mật máy chủ Linux",
          "nodes": [
            "Khóa SSH Root & Password",
            "UFW Default-Deny Inbound",
            "Tắt Daemon Thừa & Vá Tự động",
            "Bật Auditd & Giám sát Log"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Tăng cường cấu hình bảo mật máy chủ Linux",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Tăng cường cấu hình bảo mật máy chủ Linux: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Khóa SSH Root & Password"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "UFW Default-Deny Inbound • Tắt Daemon Thừa & Vá Tự động"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Bật Auditd & Giám sát Log"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Tăng cường cấu hình bảo mật máy chủ Linux\": Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Mở cổng SSH 22 ra toàn Internet cho phép đăng nhập trực tiếp `root` bằng mật khẩu ngắn và không cài bản vá hạt nhân. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Tăng cường cấu hình bảo mật máy chủ Linux\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Tăng cường cấu hình bảo mật máy chủ Linux\", đối chiếu 4 thuật ngữ cốt lõi (SSH Key-Based Authentication, UFW / nftables, unattended-upgrades, auditd (Linux Auditing System)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Tăng cường cấu hình bảo mật máy chủ Linux\": giả lập tình huống cấu hình lệch chuẩn (Mở cổng SSH 22 ra toàn Internet cho phép đăng nhập trực tiếp `root` bằng mật khẩu ngắn và không...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Tăng cường cấu hình bảo mật máy chủ Linux\" (Mở cổng SSH 22 ra toàn Internet cho phép đăng nhập trực tiếp `root` bằng mật khẩu ngắn và không cài bản vá hạt nhân.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Tăng cường cấu hình bảo mật máy chủ Linux.",
          "Đã áp dụng cấu hình chuẩn: Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Tăng cường cấu hình bảo mật máy chủ Linux\", thuật ngữ chuyên ngành \"SSH Key-Based Authentication\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Xác thực quản trị từ xa bằng cặp khóa mật mã Ed25519 thay cho mật khẩu truyền thống",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"SSH Key-Based Authentication\" được định nghĩa là: Xác thực quản trị từ xa bằng cặp khóa mật mã Ed25519 thay cho mật khẩu truyền thống. Đây là khái niệm nền tảng cần nắm vững trong Tăng cường cấu hình bảo mật máy chủ Linux."
          },
          {
            "q": "Khái niệm \"UFW / nftables\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Khung lọc gói tin tường lửa tích hợp trong hạt nhân Linux",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"UFW / nftables\" chính là: Khung lọc gói tin tường lửa tích hợp trong hạt nhân Linux."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Tăng cường cấu hình bảo mật máy chủ Linux\", thành phần hoặc khái niệm \"unattended-upgrades\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Dịch vụ tự động tải và cài đặt các bản cập nhật vá lỗi bảo mật trên Debian/Ubuntu",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"unattended-upgrades\" mang ý nghĩa chuyên môn: Dịch vụ tự động tải và cài đặt các bản cập nhật vá lỗi bảo mật trên Debian/Ubuntu."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"auditd (Linux Auditing System)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Trình nền ghi nhật ký kiểm toán cấp hệ thống theo dõi truy cập tập tin và lời gọi hệ thống"
            ],
            "ans": 3,
            "exp": "\"auditd (Linux Auditing System)\" được hiểu chính xác là: Trình nền ghi nhật ký kiểm toán cấp hệ thống theo dõi truy cập tập tin và lời gọi hệ thống."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Tăng cường cấu hình bảo mật máy chủ Linux\"?",
            "opts": [
              "Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Tăng cường cấu hình bảo mật máy chủ Linux\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Mở cổng SSH 22 ra toàn Internet cho phép đăng nhập trực tiếp `root` bằng mật khẩu ngắn và không cài bản vá hạt nhân.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Mở cổng SSH 22 ra toàn Internet cho phép đăng nhập trực tiếp `root` bằng mật khẩu ngắn và không cài bản vá hạt nhân."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Tăng cường cấu hình bảo mật máy chủ Linux\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Khóa SSH Root & Password → UFW Default-Deny Inbound → Tắt Daemon Thừa & Vá Tự động → Bật Auditd & Giám sát Log",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Khóa SSH Root & Password → UFW Default-Deny Inbound → Tắt Daemon Thừa & Vá Tự động → Bật Auditd & Giám sát Log."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Tăng cường cấu hình bảo mật máy chủ Linux\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hardening máy chủ Ubuntu/Debian tập trung vào 5 hạng mục thiết yếu: (1) Bảo mật OpenSSH (`PermitRootLogin no`, `PasswordAuthentication no`, chỉ dùng khóa Ed25519/RSA-4096); (2) Bật tường lửa `ufw` hoặc `nftables` theo nguyên tắc Default-Deny Inbound; (3) Bật tự động cập nhật bản vá bảo mật (`unattended-upgrades`); (4) Vô hiệu hóa dịch vụ mạng không dùng; và (5) Bật `auditd` + `fail2ban` chống dò mật khẩu."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hardening máy chủ Ubuntu/Debian tập trung vào 5 hạng mục thiết yếu: (1) Bảo mật OpenSSH (`PermitRootLogin no`, `PasswordAuthentication no`, chỉ dùng khóa Ed25519/RSA-4096); (2) Bật tường lửa `ufw` hoặc `nftables` theo nguyên tắc Default-Deny Inbound; (3) Bật tự động cập nhật bản vá bảo mật (`unattended-upgrades`); (4) Vô hiệu hóa dịch vụ mạng không dùng; và (5) Bật `auditd` + `fail2ban` chống dò mật khẩu."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Tăng cường cấu hình bảo mật máy chủ Linux\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Tăng cường cấu hình bảo mật máy chủ Linux\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Tăng cường cấu hình bảo mật máy chủ Linux là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (SSH Key-Based Authentication, UFW / nftables), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CIS Ubuntu Linux 24.04 LTS Server Benchmark",
          "NIST SP 800-123 — Guide to General Server Security"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 7. BẢO MẬT HỆ ĐIỀU HÀNH LINUX",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 7] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc bảo mật Linux\"?",
          "opts": [
            "Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 25. Kiến trúc bảo mật Linux: Bước 2 (Thực thi Hardening): Hạn chế tối đa tiến trình chạy dưới UID 0, kiểm tra tập tin `/etc/shadow` đạt quyền `0640` hoặc `0600` và sử dụng Linux Capabilities tối thiểu."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 7] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"User, Group và quyền tập tin\"?",
          "opts": [
            "Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 26. User, Group và quyền tập tin: Bước 2 (Thực thi Hardening): Thiết lập `umask 027`, đặt quyền khóa bí mật `0600`, thư mục cấu hình `0750` và kiểm toán định kỳ các tập tin World-Writable hoặc SUID."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 7] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Sudo, SELinux và AppArmor\"?",
          "opts": [
            "Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 27. Sudo, SELinux và AppArmor: Bước 2 (Thực thi Hardening): Cấu hình `sudo` theo danh sách lệnh cụ thể (tránh `NOPASSWD: ALL`) và giữ SELinux ở chế độ `Enforcing` hoặc AppArmor ở chế độ `enforce`."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 7] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Tăng cường cấu hình bảo mật máy chủ Linux\"?",
          "opts": [
            "Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 28. Tăng cường cấu hình bảo mật máy chủ Linux: Bước 2 (Thực thi Hardening): Tắt đăng nhập SSH bằng root và mật khẩu, bật UFW chỉ mở cổng cần thiết, kích hoạt `unattended-upgrades` và `auditd`."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 7] Khi kết hợp \"UID / GID\" và \"SSH Key-Based Authentication\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (mã số định danh người dùng và nhóm trên hạt nhân linux (uid 0 dành riêng cho root)) vừa kiểm soát chặt (xác thực quản trị từ xa bằng cặp khóa mật mã ed25519 thay cho mật khẩu truyền thống)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 7. BẢO MẬT HỆ ĐIỀU HÀNH LINUX giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 8,
    "title": "CHƯƠNG 8. BẢO MẬT WINDOWS SERVER",
    "desc": "Thiết lập Security Baseline, bảo vệ tài khoản Administrator, an toàn quản trị từ xa và rà soát hardening máy chủ Windows Server.",
    "lessons": [
      {
        "id": 29,
        "title": "Bài 29. Security Baseline dành cho Windows Server",
        "simId": "iss-sim-13",
        "labModule": "hardening",
        "domain": "server",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Security Baseline dành cho Windows Server\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Security Baseline dành cho Windows Server\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Security Baseline trên Windows Server 2022 / 2025 là tập hợp các thiết lập Group Policy và Registry chuẩn đã được kiểm chứng nhằm tắt các giao thức yếu (NTLMv1, SMBv1, TLS 1.0/1.1), bật SMB Signing, ép buộc mật khẩu mạnh và kích hoạt kiểm toán nâng cao.",
          "Lựa chọn cài đặt chế độ Server Core (không có giao diện đồ họa nặng nề, trình duyệt hay ứng dụng thừa) giúp giảm đáng kể dung lượng ổ đĩa, giảm số lần phải khởi động lại vá lỗi và thu hẹp mạnh bề mặt tấn công của máy chủ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Security Baseline dành cho Windows Server\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Windows Server Security Baseline",
            "vi": "Bộ cấu hình bảo mật chuẩn do Microsoft khuyến nghị cho từng phiên bản Windows Server"
          },
          {
            "en": "Server Core",
            "vi": "Tùy chọn cài đặt Windows Server tối giản không giao diện GUI giúp giảm bề mặt tấn công"
          },
          {
            "en": "SMB Signing",
            "vi": "Cơ chế ký số từng gói tin chia sẻ tệp SMB chống nghe lén và giả mạo trung gian (Relay)"
          },
          {
            "en": "NTLM Relay Mitigation",
            "vi": "Các thiết lập loại bỏ xác thực NTLM cũ dễ bị chuyển tiếp trái phép sang Kerberos/SMB Signing"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Security Baseline dành cho Windows Server",
          "nodes": [
            "Cài đặt Tối giản (Server Core)",
            "Áp GPO Security Baseline",
            "Bật SMB Signing & TLS 1.2/1.3",
            "Kiểm chứng Tuân thủ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Security Baseline dành cho Windows Server",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Security Baseline dành cho Windows Server: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Cài đặt Tối giản (Server Core)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Áp GPO Security Baseline • Bật SMB Signing & TLS 1.2/1.3"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Kiểm chứng Tuân thủ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Security Baseline dành cho Windows Server\": Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đưa máy chủ Windows Server cài đặt mặc định kèm nhiều tính năng thừa ra vận hành mà không áp chuẩn Security Baseline. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Security Baseline dành cho Windows Server\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Security Baseline dành cho Windows Server\", đối chiếu 4 thuật ngữ cốt lõi (Windows Server Security Baseline, Server Core, SMB Signing, NTLM Relay Mitigation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Security Baseline dành cho Windows Server\": giả lập tình huống cấu hình lệch chuẩn (Đưa máy chủ Windows Server cài đặt mặc định kèm nhiều tính năng thừa ra vận hành mà không áp ch...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Security Baseline dành cho Windows Server\" (Đưa máy chủ Windows Server cài đặt mặc định kèm nhiều tính năng thừa ra vận hành mà không áp chuẩn Security Baseline.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Security Baseline dành cho Windows Server.",
          "Đã áp dụng cấu hình chuẩn: Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Security Baseline dành cho Windows Server\", thuật ngữ chuyên ngành \"Windows Server Security Baseline\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Bộ cấu hình bảo mật chuẩn do Microsoft khuyến nghị cho từng phiên bản Windows Server",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Windows Server Security Baseline\" được định nghĩa là: Bộ cấu hình bảo mật chuẩn do Microsoft khuyến nghị cho từng phiên bản Windows Server. Đây là khái niệm nền tảng cần nắm vững trong Security Baseline dành cho Windows Server."
          },
          {
            "q": "Khái niệm \"Server Core\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tùy chọn cài đặt Windows Server tối giản không giao diện GUI giúp giảm bề mặt tấn công",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Server Core\" chính là: Tùy chọn cài đặt Windows Server tối giản không giao diện GUI giúp giảm bề mặt tấn công."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Security Baseline dành cho Windows Server\", thành phần hoặc khái niệm \"SMB Signing\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Cơ chế ký số từng gói tin chia sẻ tệp SMB chống nghe lén và giả mạo trung gian (Relay)",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"SMB Signing\" mang ý nghĩa chuyên môn: Cơ chế ký số từng gói tin chia sẻ tệp SMB chống nghe lén và giả mạo trung gian (Relay)."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"NTLM Relay Mitigation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Các thiết lập loại bỏ xác thực NTLM cũ dễ bị chuyển tiếp trái phép sang Kerberos/SMB Signing"
            ],
            "ans": 3,
            "exp": "\"NTLM Relay Mitigation\" được hiểu chính xác là: Các thiết lập loại bỏ xác thực NTLM cũ dễ bị chuyển tiếp trái phép sang Kerberos/SMB Signing."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Security Baseline dành cho Windows Server\"?",
            "opts": [
              "Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Security Baseline dành cho Windows Server\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đưa máy chủ Windows Server cài đặt mặc định kèm nhiều tính năng thừa ra vận hành mà không áp chuẩn Security Baseline.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đưa máy chủ Windows Server cài đặt mặc định kèm nhiều tính năng thừa ra vận hành mà không áp chuẩn Security Baseline."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Security Baseline dành cho Windows Server\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Cài đặt Tối giản (Server Core) → Áp GPO Security Baseline → Bật SMB Signing & TLS 1.2/1.3 → Kiểm chứng Tuân thủ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Cài đặt Tối giản (Server Core) → Áp GPO Security Baseline → Bật SMB Signing & TLS 1.2/1.3 → Kiểm chứng Tuân thủ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Security Baseline dành cho Windows Server\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Security Baseline trên Windows Server 2022 / 2025 là tập hợp các thiết lập Group Policy và Registry chuẩn đã được kiểm chứng nhằm tắt các giao thức yếu (NTLMv1, SMBv1, TLS 1.0/1.1), bật SMB Signing, ép buộc mật khẩu mạnh và kích hoạt kiểm toán nâng cao."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Security Baseline trên Windows Server 2022 / 2025 là tập hợp các thiết lập Group Policy và Registry chuẩn đã được kiểm chứng nhằm tắt các giao thức yếu (NTLMv1, SMBv1, TLS 1.0/1.1), bật SMB Signing, ép buộc mật khẩu mạnh và kích hoạt kiểm toán nâng cao."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Security Baseline dành cho Windows Server\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Security Baseline dành cho Windows Server\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Security Baseline dành cho Windows Server là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Windows Server Security Baseline, Server Core), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Windows Server 2022 & 2025 Security Baselines",
          "CIS Microsoft Windows Server 2022 Benchmark"
        ]
      },
      {
        "id": 30,
        "title": "Bài 30. Bảo mật tài khoản Administrator",
        "simId": "iss-sim-13",
        "labModule": "ad_sec",
        "domain": "server",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật tài khoản Administrator\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật tài khoản Administrator\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Tài khoản Built-in Administrator (`RID 500`) là mục tiêu số một của mọi cuộc tấn công dò quyền trên Windows Server. Quản trị viên cần tách riêng hoàn toàn tài khoản quản trị (ví dụ `adm_quoc`) với tài khoản làm việc văn phòng/email thường ngày.",
          "Kết hợp Windows LAPS để mỗi máy chủ thành viên có một mật khẩu Local Administrator dài ngẫu nhiên hoàn toàn khác nhau, lưu mã hóa trong Active Directory, chấm dứt triệt để nguy cơ dùng một mã băm quản trị di chuyển ngang sang máy chủ khác (Pass-the-Hash).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật tài khoản Administrator\" được liên kết trực tiếp với phân hệ \"ad_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "RID 500 (Built-in Administrator)",
            "vi": "Định danh tương đối cố định của tài khoản quản trị gốc mặc định trên Windows"
          },
          {
            "en": "Pass-the-Hash Mitigation",
            "vi": "Biện pháp ngăn chặn tái sử dụng mã băm mật khẩu để xác thực ngang sang máy khác"
          },
          {
            "en": "Privileged Access Workstation (PAW)",
            "vi": "Máy trạm cứng hóa chuyên biệt chỉ dùng cho các phiên đăng nhập quản trị hệ thống"
          },
          {
            "en": "Credential Isolation",
            "vi": "Cô lập thông tin xác thực đặc quyền khỏi vùng nhớ và máy trạm thông thường"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật tài khoản Administrator",
          "nodes": [
            "Máy trạm Quản trị (PAW)",
            "Tài khoản Admin Tách biệt + MFA",
            "Windows LAPS Xoay Mật khẩu Riêng",
            "Ghi Nhật ký Đặc quyền"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật tài khoản Administrator",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật tài khoản Administrator: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Máy trạm Quản trị (PAW)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Tài khoản Admin Tách biệt + MFA • Windows LAPS Xoay Mật khẩu Riêng"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Ghi Nhật ký Đặc quyền"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Bảo mật tài khoản Administrator\": Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Dùng chung một mật khẩu Local Administrator giống hệt nhau trên toàn bộ 20 máy chủ hoặc dùng tài khoản Domain Admin để duyệt web. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật tài khoản Administrator\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"ad_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật tài khoản Administrator\", đối chiếu 4 thuật ngữ cốt lõi (RID 500 (Built-in Administrator), Pass-the-Hash Mitigation, Privileged Access Workstation (PAW), Credential Isolation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật tài khoản Administrator\": giả lập tình huống cấu hình lệch chuẩn (Dùng chung một mật khẩu Local Administrator giống hệt nhau trên toàn bộ 20 máy chủ hoặc dùng tà...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật tài khoản Administrator\" (Dùng chung một mật khẩu Local Administrator giống hệt nhau trên toàn bộ 20 máy chủ hoặc dùng tài khoản Domain Admin để duyệt web.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật tài khoản Administrator.",
          "Đã áp dụng cấu hình chuẩn: Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật tài khoản Administrator\", thuật ngữ chuyên ngành \"RID 500 (Built-in Administrator)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Định danh tương đối cố định của tài khoản quản trị gốc mặc định trên Windows",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"RID 500 (Built-in Administrator)\" được định nghĩa là: Định danh tương đối cố định của tài khoản quản trị gốc mặc định trên Windows. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật tài khoản Administrator."
          },
          {
            "q": "Khái niệm \"Pass-the-Hash Mitigation\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Biện pháp ngăn chặn tái sử dụng mã băm mật khẩu để xác thực ngang sang máy khác",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Pass-the-Hash Mitigation\" chính là: Biện pháp ngăn chặn tái sử dụng mã băm mật khẩu để xác thực ngang sang máy khác."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật tài khoản Administrator\", thành phần hoặc khái niệm \"Privileged Access Workstation (PAW)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Máy trạm cứng hóa chuyên biệt chỉ dùng cho các phiên đăng nhập quản trị hệ thống",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Privileged Access Workstation (PAW)\" mang ý nghĩa chuyên môn: Máy trạm cứng hóa chuyên biệt chỉ dùng cho các phiên đăng nhập quản trị hệ thống."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Credential Isolation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cô lập thông tin xác thực đặc quyền khỏi vùng nhớ và máy trạm thông thường"
            ],
            "ans": 3,
            "exp": "\"Credential Isolation\" được hiểu chính xác là: Cô lập thông tin xác thực đặc quyền khỏi vùng nhớ và máy trạm thông thường."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật tài khoản Administrator\"?",
            "opts": [
              "Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật tài khoản Administrator\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Dùng chung một mật khẩu Local Administrator giống hệt nhau trên toàn bộ 20 máy chủ hoặc dùng tài khoản Domain Admin để duyệt web.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Dùng chung một mật khẩu Local Administrator giống hệt nhau trên toàn bộ 20 máy chủ hoặc dùng tài khoản Domain Admin để duyệt web."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật tài khoản Administrator\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Máy trạm Quản trị (PAW) → Tài khoản Admin Tách biệt + MFA → Windows LAPS Xoay Mật khẩu Riêng → Ghi Nhật ký Đặc quyền",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Máy trạm Quản trị (PAW) → Tài khoản Admin Tách biệt + MFA → Windows LAPS Xoay Mật khẩu Riêng → Ghi Nhật ký Đặc quyền."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật tài khoản Administrator\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Tài khoản Built-in Administrator (`RID 500`) là mục tiêu số một của mọi cuộc tấn công dò quyền trên Windows Server. Quản trị viên cần tách riêng hoàn toàn tài khoản quản trị (ví dụ `adm_quoc`) với tài khoản làm việc văn phòng/email thường ngày."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Tài khoản Built-in Administrator (`RID 500`) là mục tiêu số một của mọi cuộc tấn công dò quyền trên Windows Server. Quản trị viên cần tách riêng hoàn toàn tài khoản quản trị (ví dụ `adm_quoc`) với tài khoản làm việc văn phòng/email thường ngày."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật tài khoản Administrator\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật tài khoản Administrator\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo mật tài khoản Administrator là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (RID 500 (Built-in Administrator), Pass-the-Hash Mitigation), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Securing Privileged Access",
          "CISA Protecting Against Pass-the-Hash"
        ]
      },
      {
        "id": 31,
        "title": "Bài 31. Bảo mật dịch vụ và quản trị từ xa",
        "simId": "iss-sim-13",
        "labModule": "hardening",
        "domain": "server",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật dịch vụ và quản trị từ xa\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật dịch vụ và quản trị từ xa\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Mỗi Role hoặc Windows Service chạy trên máy chủ đều mở thêm cổng mạng hoặc tiến trình nền. Nguyên tắc hardening yêu cầu mỗi máy chủ chỉ đảm nhận vai trò rõ ràng (Single-Role Server), tắt và chuyển Startup Type sang `Disabled` đối với mọi dịch vụ không cần thiết (như Print Spooler trên Domain Controller!).",
          "Với quản trị từ xa (WinRM / PowerShell Remoting / Windows Admin Center / RDP): tuyệt đối không bao giờ mở cổng RDP `3389` hoặc WinRM trực tiếp ra Internet; bắt buộc đi qua VPN/Bastion Host, bật Network Level Authentication (NLA), dùng HTTPS/TLS và giới hạn IP nguồn quản trị trên Firewall.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật dịch vụ và quản trị từ xa\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Network Level Authentication (NLA)",
            "vi": "Yêu cầu hoàn tất xác thực người dùng trước khi khởi tạo phiên màn hình từ xa RDP"
          },
          {
            "en": "PowerShell Just Enough Administration",
            "vi": "Khung JEA giới hạn phiên PowerShell từ xa chỉ chạy được đúng danh sách lệnh cho phép"
          },
          {
            "en": "Bastion / Jump Host",
            "vi": "Máy chủ trung gian được bảo vệ nghiêm ngặt làm cổng duy nhất đi vào vùng quản trị"
          },
          {
            "en": "Print Spooler Hardening",
            "vi": "Vô hiệu hóa dịch vụ in trên các máy chủ cốt lõi để loại bỏ bề mặt leo thang đặc quyền"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật dịch vụ và quản trị từ xa",
          "nodes": [
            "Quản trị viên qua VPN / PAW",
            "Bastion Host + Firewall IP Allowlist",
            "WinRM HTTPS / RDP + NLA",
            "Máy chủ Đã Tắt Dịch vụ Thừa"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật dịch vụ và quản trị từ xa",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật dịch vụ và quản trị từ xa: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Quản trị viên qua VPN / PAW"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Bastion Host + Firewall IP Allowlist • WinRM HTTPS / RDP + NLA"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Máy chủ Đã Tắt Dịch vụ Thừa"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Bảo mật dịch vụ và quản trị từ xa\": Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Phơi cổng RDP 3389 trực tiếp ra IP công cộng hoặc giữ dịch vụ Print Spooler chạy trên Domain Controller. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật dịch vụ và quản trị từ xa\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật dịch vụ và quản trị từ xa\", đối chiếu 4 thuật ngữ cốt lõi (Network Level Authentication (NLA), PowerShell Just Enough Administration, Bastion / Jump Host, Print Spooler Hardening) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật dịch vụ và quản trị từ xa\": giả lập tình huống cấu hình lệch chuẩn (Phơi cổng RDP 3389 trực tiếp ra IP công cộng hoặc giữ dịch vụ Print Spooler chạy trên Domain Co...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật dịch vụ và quản trị từ xa\" (Phơi cổng RDP 3389 trực tiếp ra IP công cộng hoặc giữ dịch vụ Print Spooler chạy trên Domain Controller.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật dịch vụ và quản trị từ xa.",
          "Đã áp dụng cấu hình chuẩn: Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật dịch vụ và quản trị từ xa\", thuật ngữ chuyên ngành \"Network Level Authentication (NLA)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Yêu cầu hoàn tất xác thực người dùng trước khi khởi tạo phiên màn hình từ xa RDP",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Network Level Authentication (NLA)\" được định nghĩa là: Yêu cầu hoàn tất xác thực người dùng trước khi khởi tạo phiên màn hình từ xa RDP. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật dịch vụ và quản trị từ xa."
          },
          {
            "q": "Khái niệm \"PowerShell Just Enough Administration\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Khung JEA giới hạn phiên PowerShell từ xa chỉ chạy được đúng danh sách lệnh cho phép",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"PowerShell Just Enough Administration\" chính là: Khung JEA giới hạn phiên PowerShell từ xa chỉ chạy được đúng danh sách lệnh cho phép."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật dịch vụ và quản trị từ xa\", thành phần hoặc khái niệm \"Bastion / Jump Host\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Máy chủ trung gian được bảo vệ nghiêm ngặt làm cổng duy nhất đi vào vùng quản trị",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Bastion / Jump Host\" mang ý nghĩa chuyên môn: Máy chủ trung gian được bảo vệ nghiêm ngặt làm cổng duy nhất đi vào vùng quản trị."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Print Spooler Hardening\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Vô hiệu hóa dịch vụ in trên các máy chủ cốt lõi để loại bỏ bề mặt leo thang đặc quyền"
            ],
            "ans": 3,
            "exp": "\"Print Spooler Hardening\" được hiểu chính xác là: Vô hiệu hóa dịch vụ in trên các máy chủ cốt lõi để loại bỏ bề mặt leo thang đặc quyền."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật dịch vụ và quản trị từ xa\"?",
            "opts": [
              "Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật dịch vụ và quản trị từ xa\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Phơi cổng RDP 3389 trực tiếp ra IP công cộng hoặc giữ dịch vụ Print Spooler chạy trên Domain Controller.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Phơi cổng RDP 3389 trực tiếp ra IP công cộng hoặc giữ dịch vụ Print Spooler chạy trên Domain Controller."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật dịch vụ và quản trị từ xa\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Quản trị viên qua VPN / PAW → Bastion Host + Firewall IP Allowlist → WinRM HTTPS / RDP + NLA → Máy chủ Đã Tắt Dịch vụ Thừa",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Quản trị viên qua VPN / PAW → Bastion Host + Firewall IP Allowlist → WinRM HTTPS / RDP + NLA → Máy chủ Đã Tắt Dịch vụ Thừa."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật dịch vụ và quản trị từ xa\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Mỗi Role hoặc Windows Service chạy trên máy chủ đều mở thêm cổng mạng hoặc tiến trình nền. Nguyên tắc hardening yêu cầu mỗi máy chủ chỉ đảm nhận vai trò rõ ràng (Single-Role Server), tắt và chuyển Startup Type sang `Disabled` đối với mọi dịch vụ không cần thiết (như Print Spooler trên Domain Controller!)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Mỗi Role hoặc Windows Service chạy trên máy chủ đều mở thêm cổng mạng hoặc tiến trình nền. Nguyên tắc hardening yêu cầu mỗi máy chủ chỉ đảm nhận vai trò rõ ràng (Single-Role Server), tắt và chuyển Startup Type sang `Disabled` đối với mọi dịch vụ không cần thiết (như Print Spooler trên Domain Controller!)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật dịch vụ và quản trị từ xa\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật dịch vụ và quản trị từ xa\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo mật dịch vụ và quản trị từ xa là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Network Level Authentication (NLA), PowerShell Just Enough Administration), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Just Enough Administration (JEA)",
          "NIST SP 800-46 Rev. 2 — Enterprise Telework & Remote Access Security"
        ]
      },
      {
        "id": 32,
        "title": "Bài 32. Kiểm tra và tăng cường bảo mật máy chủ",
        "simId": "iss-sim-13",
        "labModule": "hardening",
        "domain": "server",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiểm tra và tăng cường bảo mật máy chủ\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiểm tra và tăng cường bảo mật máy chủ\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Tăng cường bảo mật máy chủ không phải công việc làm một lần rồi bỏ đấy mà là vòng lặp liên tục: Thiết lập Baseline → Rà soát độ lệch cấu hình (Configuration Drift) → Quản lý bản vá định kỳ có kiểm thử → Kiểm toán nhật ký sự kiện.",
          "Công cụ như Microsoft Policy Analyzer và Desired State Configuration (DSC) giúp đối chiếu tự động cấu hình thực tế của máy chủ với chuẩn an toàn, phát hiện kịp thời nếu ai đó tạm mở cổng tường lửa hay hạ mức mã hóa rồi quên đóng lại.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiểm tra và tăng cường bảo mật máy chủ\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Configuration Drift",
            "vi": "Sự sai lệch dần dần của cấu hình máy chủ thực tế so với chuẩn bảo mật ban đầu"
          },
          {
            "en": "Policy Analyzer",
            "vi": "Công cụ so sánh và phát hiện xung đột/thiếu sót giữa các bộ Group Policy và Baseline"
          },
          {
            "en": "Patch Management Lifecycle",
            "vi": "Quy trình thu thập thông tin, đánh giá mức độ khẩn, kiểm thử Staging và triển khai bản vá"
          },
          {
            "en": "Advanced Audit Policy",
            "vi": "Chính sách ghi nhật ký chi tiết 9 nhóm sự kiện bảo mật trên Windows Server"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiểm tra và tăng cường bảo mật máy chủ",
          "nodes": [
            "Chuẩn Baseline Chuẩn hóa",
            "Quét Phát hiện Drift & Thiếu Vá",
            "Khắc phục & Kiểm thử Staging",
            "Xác nhận Điểm An toàn Máy chủ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiểm tra và tăng cường bảo mật máy chủ",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiểm tra và tăng cường bảo mật máy chủ: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Chuẩn Baseline Chuẩn hóa"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Quét Phát hiện Drift & Thiếu Vá • Khắc phục & Kiểm thử Staging"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Xác nhận Điểm An toàn Máy chủ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiểm tra và tăng cường bảo mật máy chủ\": Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Thay đổi nóng cấu hình tường lửa/dịch vụ để xử lý sự cố tạm thời nhưng không ghi chép và không khôi phục lại chuẩn an toàn. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiểm tra và tăng cường bảo mật máy chủ\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiểm tra và tăng cường bảo mật máy chủ\", đối chiếu 4 thuật ngữ cốt lõi (Configuration Drift, Policy Analyzer, Patch Management Lifecycle, Advanced Audit Policy) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiểm tra và tăng cường bảo mật máy chủ\": giả lập tình huống cấu hình lệch chuẩn (Thay đổi nóng cấu hình tường lửa/dịch vụ để xử lý sự cố tạm thời nhưng không ghi chép và không ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiểm tra và tăng cường bảo mật máy chủ\" (Thay đổi nóng cấu hình tường lửa/dịch vụ để xử lý sự cố tạm thời nhưng không ghi chép và không khôi phục lại chuẩn an toàn.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiểm tra và tăng cường bảo mật máy chủ.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiểm tra và tăng cường bảo mật máy chủ\", thuật ngữ chuyên ngành \"Configuration Drift\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Sự sai lệch dần dần của cấu hình máy chủ thực tế so với chuẩn bảo mật ban đầu",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Configuration Drift\" được định nghĩa là: Sự sai lệch dần dần của cấu hình máy chủ thực tế so với chuẩn bảo mật ban đầu. Đây là khái niệm nền tảng cần nắm vững trong Kiểm tra và tăng cường bảo mật máy chủ."
          },
          {
            "q": "Khái niệm \"Policy Analyzer\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Công cụ so sánh và phát hiện xung đột/thiếu sót giữa các bộ Group Policy và Baseline",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Policy Analyzer\" chính là: Công cụ so sánh và phát hiện xung đột/thiếu sót giữa các bộ Group Policy và Baseline."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiểm tra và tăng cường bảo mật máy chủ\", thành phần hoặc khái niệm \"Patch Management Lifecycle\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy trình thu thập thông tin, đánh giá mức độ khẩn, kiểm thử Staging và triển khai bản vá",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Patch Management Lifecycle\" mang ý nghĩa chuyên môn: Quy trình thu thập thông tin, đánh giá mức độ khẩn, kiểm thử Staging và triển khai bản vá."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Advanced Audit Policy\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Chính sách ghi nhật ký chi tiết 9 nhóm sự kiện bảo mật trên Windows Server"
            ],
            "ans": 3,
            "exp": "\"Advanced Audit Policy\" được hiểu chính xác là: Chính sách ghi nhật ký chi tiết 9 nhóm sự kiện bảo mật trên Windows Server."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiểm tra và tăng cường bảo mật máy chủ\"?",
            "opts": [
              "Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiểm tra và tăng cường bảo mật máy chủ\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Thay đổi nóng cấu hình tường lửa/dịch vụ để xử lý sự cố tạm thời nhưng không ghi chép và không khôi phục lại chuẩn an toàn.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Thay đổi nóng cấu hình tường lửa/dịch vụ để xử lý sự cố tạm thời nhưng không ghi chép và không khôi phục lại chuẩn an toàn."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiểm tra và tăng cường bảo mật máy chủ\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Chuẩn Baseline Chuẩn hóa → Quét Phát hiện Drift & Thiếu Vá → Khắc phục & Kiểm thử Staging → Xác nhận Điểm An toàn Máy chủ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Chuẩn Baseline Chuẩn hóa → Quét Phát hiện Drift & Thiếu Vá → Khắc phục & Kiểm thử Staging → Xác nhận Điểm An toàn Máy chủ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiểm tra và tăng cường bảo mật máy chủ\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Tăng cường bảo mật máy chủ không phải công việc làm một lần rồi bỏ đấy mà là vòng lặp liên tục: Thiết lập Baseline → Rà soát độ lệch cấu hình (Configuration Drift) → Quản lý bản vá định kỳ có kiểm thử → Kiểm toán nhật ký sự kiện."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Tăng cường bảo mật máy chủ không phải công việc làm một lần rồi bỏ đấy mà là vòng lặp liên tục: Thiết lập Baseline → Rà soát độ lệch cấu hình (Configuration Drift) → Quản lý bản vá định kỳ có kiểm thử → Kiểm toán nhật ký sự kiện."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiểm tra và tăng cường bảo mật máy chủ\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiểm tra và tăng cường bảo mật máy chủ\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiểm tra và tăng cường bảo mật máy chủ là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Configuration Drift, Policy Analyzer), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Security Compliance Toolkit & Policy Analyzer",
          "CIS Controls v8.1 — Control 4 & Control 7"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 8. BẢO MẬT WINDOWS SERVER",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 8] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Security Baseline dành cho Windows Server\"?",
          "opts": [
            "Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 29. Security Baseline dành cho Windows Server: Bước 2 (Thực thi Hardening): Áp dụng Microsoft Security Baseline cho Windows Server 2022/2025, ưu tiên triển khai Server Core và bật SMB Signing bắt buộc."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 8] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật tài khoản Administrator\"?",
          "opts": [
            "Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 30. Bảo mật tài khoản Administrator: Bước 2 (Thực thi Hardening): Tách biệt tài khoản Admin chuyên dụng khỏi tài khoản email, bật MFA/Smartcard, triển khai Windows LAPS và hạn chế đăng nhập tương tác không cần thiết."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 8] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật dịch vụ và quản trị từ xa\"?",
          "opts": [
            "Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 31. Bảo mật dịch vụ và quản trị từ xa: Bước 2 (Thực thi Hardening): Tắt dịch vụ Print Spooler trên máy chủ không in ấn, chặn RDP 3389 từ Internet, bật NLA và chỉ cho phép quản trị từ VLAN Quản trị qua HTTPS/VPN."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 8] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiểm tra và tăng cường bảo mật máy chủ\"?",
          "opts": [
            "Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 32. Kiểm tra và tăng cường bảo mật máy chủ: Bước 2 (Thực thi Hardening): Thiết lập kiểm tra tự động Configuration Drift hàng tuần, lịch vá lỗi hàng tháng (Patch Tuesday) kèm môi trường Staging và sao lưu trước khi vá."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 8] Khi kết hợp \"Windows Server Security Baseline\" và \"Configuration Drift\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (bộ cấu hình bảo mật chuẩn do microsoft khuyến nghị cho từng phiên bản windows server) vừa kiểm soát chặt (sự sai lệch dần dần của cấu hình máy chủ thực tế so với chuẩn bảo mật ban đầu)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 8. BẢO MẬT WINDOWS SERVER giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 9,
    "title": "CHƯƠNG 9. BẢO MẬT ACTIVE DIRECTORY",
    "desc": "Kiến trúc phân tầng Tiering AD, bảo vệ Domain Controller, quản trị nhóm đặc quyền và giám sát Group Policy / nhật ký AD.",
    "lessons": [
      {
        "id": 33,
        "title": "Bài 33. Kiến trúc bảo mật Active Directory",
        "simId": "iss-sim-14",
        "labModule": "ad_sec",
        "domain": "ad",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc bảo mật Active Directory\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc bảo mật Active Directory\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Active Directory Domain Services (AD DS) là \"trái tim định danh\" của mạng doanh nghiệp và trường học. Để ngăn leo thang đặc quyền từ máy trạm lên toàn miền, Microsoft khuyến nghị mô hình Phân tầng Quản trị (Administrative Tier Model / Enterprise Access Model): Tier 0 (Domain Controller, PKI, Identity), Tier 1 (Máy chủ ứng dụng, CSDL, File) và Tier 2 (Máy trạm người dùng).",
          "Quy tắc sống còn của mô hình phân tầng: Tài khoản quản trị Tier 0 tuyệt đối KHÔNG BAO GIỜ được đăng nhập vào máy chủ Tier 1 hoặc máy trạm Tier 2, vì làm vậy sẽ để lại vé Kerberos TGT trong bộ nhớ máy cấp thấp.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc bảo mật Active Directory\" được liên kết trực tiếp với phân hệ \"ad_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Administrative Tier Model",
            "vi": "Mô hình phân tách rạch ròi tài khoản và thiết bị quản trị theo 3 tầng Tier 0, Tier 1, Tier 2"
          },
          {
            "en": "Kerberos TGT (Ticket Granting Ticket)",
            "vi": "Vé xác thực phiên làm việc do KDC trên Domain Controller cấp sau khi đăng nhập thành công"
          },
          {
            "en": "Security Boundary (Forest)",
            "vi": "Ranh giới bảo mật thực sự trong Active Directory (là cấp Forest, không phải từng Domain con)"
          },
          {
            "en": "Control Path",
            "vi": "Chuỗi quan hệ quyền hạn cho phép một tài khoản cấp thấp chiếm quyền kiểm soát tài sản Tier 0"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc bảo mật Active Directory",
          "nodes": [
            "Tier 0: Domain Controller & PKI",
            "Chặn Đăng nhập Xuôi Tầng",
            "Tier 1: App / DB / File Servers",
            "Tier 2: Máy trạm Người dùng"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc bảo mật Active Directory",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc bảo mật Active Directory: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Tier 0: Domain Controller & PKI"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Chặn Đăng nhập Xuôi Tầng • Tier 1: App / DB / File Servers"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Tier 2: Máy trạm Người dùng"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Kiến trúc bảo mật Active Directory\": Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Dùng tài khoản Domain Admin (Tier 0) đăng nhập trực tiếp vào máy tính phòng máy học sinh (Tier 2) để cài phần mềm. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc bảo mật Active Directory\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"ad_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc bảo mật Active Directory\", đối chiếu 4 thuật ngữ cốt lõi (Administrative Tier Model, Kerberos TGT (Ticket Granting Ticket), Security Boundary (Forest), Control Path) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc bảo mật Active Directory\": giả lập tình huống cấu hình lệch chuẩn (Dùng tài khoản Domain Admin (Tier 0) đăng nhập trực tiếp vào máy tính phòng máy học sinh (Tier ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc bảo mật Active Directory\" (Dùng tài khoản Domain Admin (Tier 0) đăng nhập trực tiếp vào máy tính phòng máy học sinh (Tier 2) để cài phần mềm.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc bảo mật Active Directory.",
          "Đã áp dụng cấu hình chuẩn: Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc bảo mật Active Directory\", thuật ngữ chuyên ngành \"Administrative Tier Model\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mô hình phân tách rạch ròi tài khoản và thiết bị quản trị theo 3 tầng Tier 0, Tier 1, Tier 2",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Administrative Tier Model\" được định nghĩa là: Mô hình phân tách rạch ròi tài khoản và thiết bị quản trị theo 3 tầng Tier 0, Tier 1, Tier 2. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc bảo mật Active Directory."
          },
          {
            "q": "Khái niệm \"Kerberos TGT (Ticket Granting Ticket)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Vé xác thực phiên làm việc do KDC trên Domain Controller cấp sau khi đăng nhập thành công",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Kerberos TGT (Ticket Granting Ticket)\" chính là: Vé xác thực phiên làm việc do KDC trên Domain Controller cấp sau khi đăng nhập thành công."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc bảo mật Active Directory\", thành phần hoặc khái niệm \"Security Boundary (Forest)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Ranh giới bảo mật thực sự trong Active Directory (là cấp Forest, không phải từng Domain con)",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Security Boundary (Forest)\" mang ý nghĩa chuyên môn: Ranh giới bảo mật thực sự trong Active Directory (là cấp Forest, không phải từng Domain con)."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Control Path\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Chuỗi quan hệ quyền hạn cho phép một tài khoản cấp thấp chiếm quyền kiểm soát tài sản Tier 0"
            ],
            "ans": 3,
            "exp": "\"Control Path\" được hiểu chính xác là: Chuỗi quan hệ quyền hạn cho phép một tài khoản cấp thấp chiếm quyền kiểm soát tài sản Tier 0."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc bảo mật Active Directory\"?",
            "opts": [
              "Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc bảo mật Active Directory\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Dùng tài khoản Domain Admin (Tier 0) đăng nhập trực tiếp vào máy tính phòng máy học sinh (Tier 2) để cài phần mềm.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Dùng tài khoản Domain Admin (Tier 0) đăng nhập trực tiếp vào máy tính phòng máy học sinh (Tier 2) để cài phần mềm."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc bảo mật Active Directory\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Tier 0: Domain Controller & PKI → Chặn Đăng nhập Xuôi Tầng → Tier 1: App / DB / File Servers → Tier 2: Máy trạm Người dùng",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Tier 0: Domain Controller & PKI → Chặn Đăng nhập Xuôi Tầng → Tier 1: App / DB / File Servers → Tier 2: Máy trạm Người dùng."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc bảo mật Active Directory\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Active Directory Domain Services (AD DS) là \"trái tim định danh\" của mạng doanh nghiệp và trường học. Để ngăn leo thang đặc quyền từ máy trạm lên toàn miền, Microsoft khuyến nghị mô hình Phân tầng Quản trị (Administrative Tier Model / Enterprise Access Model): Tier 0 (Domain Controller, PKI, Identity), Tier 1 (Máy chủ ứng dụng, CSDL, File) và Tier 2 (Máy trạm người dùng)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Active Directory Domain Services (AD DS) là \"trái tim định danh\" của mạng doanh nghiệp và trường học. Để ngăn leo thang đặc quyền từ máy trạm lên toàn miền, Microsoft khuyến nghị mô hình Phân tầng Quản trị (Administrative Tier Model / Enterprise Access Model): Tier 0 (Domain Controller, PKI, Identity), Tier 1 (Máy chủ ứng dụng, CSDL, File) và Tier 2 (Máy trạm người dùng)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc bảo mật Active Directory\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc bảo mật Active Directory\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Kiến trúc bảo mật Active Directory là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Administrative Tier Model, Kerberos TGT (Ticket Granting Ticket)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Securing Active Directory / Enterprise Access Model",
          "ANSSI & CISA Active Directory Security Guidelines"
        ]
      },
      {
        "id": 34,
        "title": "Bài 34. Bảo vệ Domain Controller",
        "simId": "iss-sim-14",
        "labModule": "ad_sec",
        "domain": "ad",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo vệ Domain Controller\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo vệ Domain Controller\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Domain Controller (DC) lưu trữ tập tin cơ sở dữ liệu `NTDS.dit` chứa mã băm mật khẩu của toàn bộ người dùng và máy tính trong miền. Vì vậy DC phải được bảo vệ ở mức nghiêm ngặt nhất (Tier 0): đặt trong VLAN riêng có Firewall kiểm soát, chạy Server Core, mã hóa ổ đĩa BitLocker, cấm truy cập Internet trực tiếp và không cài thêm bất kỳ dịch vụ phụ nào (như IIS, SQL hay Print Spooler).",
          "Tại các chi nhánh từ xa không có phòng máy chủ vật lý an toàn, chỉ nên triển khai Read-Only Domain Controller (RODC) không lưu trữ toàn bộ mật khẩu miền.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo vệ Domain Controller\" được liên kết trực tiếp với phân hệ \"ad_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "NTDS.dit",
            "vi": "Tập tin cơ sở dữ liệu cốt lõi của Active Directory lưu đối tượng và mã băm xác thực toàn miền"
          },
          {
            "en": "Read-Only Domain Controller (RODC)",
            "vi": "Máy chủ DC chỉ đọc dùng cho chi nhánh xa nhằm hạn chế rủi ro lộ thông tin xác thực"
          },
          {
            "en": "System State Backup",
            "vi": "Bản sao lưu trạng thái hệ thống chuyên biệt bao gồm AD NTDS, SYSVOL và Registry"
          },
          {
            "en": "Protected Users Security Group",
            "vi": "Nhóm bảo mật tích hợp ép buộc chỉ dùng Kerberos AES, cấm NTLM và không lưu cache thông tin nhạy cảm"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo vệ Domain Controller",
          "nodes": [
            "Cô lập VLAN Tier 0 + BitLocker",
            "Chặn DC Ra Internet Trực tiếp",
            "Server Core (Không Dịch vụ Phụ)",
            "Sao lưu System State Mã hóa"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo vệ Domain Controller",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo vệ Domain Controller: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Cô lập VLAN Tier 0 + BitLocker"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Chặn DC Ra Internet Trực tiếp • Server Core (Không Dịch vụ Phụ)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Sao lưu System State Mã hóa"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Bảo vệ Domain Controller\": Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Cài đặt chung phần mềm Web công cộng trên cùng máy Domain Controller hoặc cho phép DC duyệt Internet tự do. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo vệ Domain Controller\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"ad_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo vệ Domain Controller\", đối chiếu 4 thuật ngữ cốt lõi (NTDS.dit, Read-Only Domain Controller (RODC), System State Backup, Protected Users Security Group) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo vệ Domain Controller\": giả lập tình huống cấu hình lệch chuẩn (Cài đặt chung phần mềm Web công cộng trên cùng máy Domain Controller hoặc cho phép DC duyệt Int...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo vệ Domain Controller\" (Cài đặt chung phần mềm Web công cộng trên cùng máy Domain Controller hoặc cho phép DC duyệt Internet tự do.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo vệ Domain Controller.",
          "Đã áp dụng cấu hình chuẩn: Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo vệ Domain Controller\", thuật ngữ chuyên ngành \"NTDS.dit\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Tập tin cơ sở dữ liệu cốt lõi của Active Directory lưu đối tượng và mã băm xác thực toàn miền",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"NTDS.dit\" được định nghĩa là: Tập tin cơ sở dữ liệu cốt lõi của Active Directory lưu đối tượng và mã băm xác thực toàn miền. Đây là khái niệm nền tảng cần nắm vững trong Bảo vệ Domain Controller."
          },
          {
            "q": "Khái niệm \"Read-Only Domain Controller (RODC)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Máy chủ DC chỉ đọc dùng cho chi nhánh xa nhằm hạn chế rủi ro lộ thông tin xác thực",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Read-Only Domain Controller (RODC)\" chính là: Máy chủ DC chỉ đọc dùng cho chi nhánh xa nhằm hạn chế rủi ro lộ thông tin xác thực."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo vệ Domain Controller\", thành phần hoặc khái niệm \"System State Backup\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bản sao lưu trạng thái hệ thống chuyên biệt bao gồm AD NTDS, SYSVOL và Registry",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"System State Backup\" mang ý nghĩa chuyên môn: Bản sao lưu trạng thái hệ thống chuyên biệt bao gồm AD NTDS, SYSVOL và Registry."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Protected Users Security Group\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Nhóm bảo mật tích hợp ép buộc chỉ dùng Kerberos AES, cấm NTLM và không lưu cache thông tin nhạy cảm"
            ],
            "ans": 3,
            "exp": "\"Protected Users Security Group\" được hiểu chính xác là: Nhóm bảo mật tích hợp ép buộc chỉ dùng Kerberos AES, cấm NTLM và không lưu cache thông tin nhạy cảm."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo vệ Domain Controller\"?",
            "opts": [
              "Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo vệ Domain Controller\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Cài đặt chung phần mềm Web công cộng trên cùng máy Domain Controller hoặc cho phép DC duyệt Internet tự do.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Cài đặt chung phần mềm Web công cộng trên cùng máy Domain Controller hoặc cho phép DC duyệt Internet tự do."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo vệ Domain Controller\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Cô lập VLAN Tier 0 + BitLocker → Chặn DC Ra Internet Trực tiếp → Server Core (Không Dịch vụ Phụ) → Sao lưu System State Mã hóa",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Cô lập VLAN Tier 0 + BitLocker → Chặn DC Ra Internet Trực tiếp → Server Core (Không Dịch vụ Phụ) → Sao lưu System State Mã hóa."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo vệ Domain Controller\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Domain Controller (DC) lưu trữ tập tin cơ sở dữ liệu `NTDS.dit` chứa mã băm mật khẩu của toàn bộ người dùng và máy tính trong miền. Vì vậy DC phải được bảo vệ ở mức nghiêm ngặt nhất (Tier 0): đặt trong VLAN riêng có Firewall kiểm soát, chạy Server Core, mã hóa ổ đĩa BitLocker, cấm truy cập Internet trực tiếp và không cài thêm bất kỳ dịch vụ phụ nào (như IIS, SQL hay Print Spooler)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Domain Controller (DC) lưu trữ tập tin cơ sở dữ liệu `NTDS.dit` chứa mã băm mật khẩu của toàn bộ người dùng và máy tính trong miền. Vì vậy DC phải được bảo vệ ở mức nghiêm ngặt nhất (Tier 0): đặt trong VLAN riêng có Firewall kiểm soát, chạy Server Core, mã hóa ổ đĩa BitLocker, cấm truy cập Internet trực tiếp và không cài thêm bất kỳ dịch vụ phụ nào (như IIS, SQL hay Print Spooler)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo vệ Domain Controller\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo vệ Domain Controller\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Bảo vệ Domain Controller là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (NTDS.dit, Read-Only Domain Controller (RODC)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Securing Domain Controllers Against Attack",
          "CIS Microsoft Windows Server 2022 Domain Controller Benchmark"
        ]
      },
      {
        "id": 35,
        "title": "Bài 35. Quản lý tài khoản đặc quyền và nhóm bảo mật",
        "simId": "iss-sim-14",
        "labModule": "ad_sec",
        "domain": "ad",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý tài khoản đặc quyền và nhóm bảo mật\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý tài khoản đặc quyền và nhóm bảo mật\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Các nhóm đặc quyền tối cao trong AD (`Enterprise Admins`, `Domain Admins`, `Schema Admins`, `Administrators`, `Backup Operators`) cần được giữ số lượng thành viên tối thiểu tuyệt đối (chỉ 2–3 tài khoản quản trị Tier 0 chuyên trách, đưa vào nhóm `Protected Users`).",
          "Đối với tài khoản dịch vụ chạy ứng dụng, nên sử dụng Group Managed Service Accounts (gMSA) — hệ thống tự động tạo và xoay vòng mật khẩu dài 120 ký tự định kỳ mà không ai cần biết mật khẩu thủ công, giúp ngăn chặn tấn công Kerberoasting.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý tài khoản đặc quyền và nhóm bảo mật\" được liên kết trực tiếp với phân hệ \"ad_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Domain Admins / Enterprise Admins",
            "vi": "Các nhóm bảo mật quyền năng cao nhất kiểm soát toàn bộ miền và rừng Active Directory"
          },
          {
            "en": "Group Managed Service Account (gMSA)",
            "vi": "Tài khoản dịch vụ miền do hệ thống tự động quản lý và xoay vòng mật khẩu phức tạp"
          },
          {
            "en": "Kerberoasting Defense",
            "vi": "Phòng chống trích xuất vé dịch vụ để dò mật khẩu bằng cách dùng mật khẩu rất dài hoặc gMSA"
          },
          {
            "en": "AdminSDHolder / SDProp",
            "vi": "Cơ chế bảo vệ tự động áp lại ACL chuẩn cho các tài khoản và nhóm đặc quyền mỗi 60 phút"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý tài khoản đặc quyền và nhóm bảo mật",
          "nodes": [
            "Kiểm toán Nhóm Đặc quyền",
            "Đưa Admin vào Protected Users",
            "Chuyển Dịch vụ sang gMSA",
            "Thu hồi Tài khoản Thừa Quyền"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý tài khoản đặc quyền và nhóm bảo mật",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý tài khoản đặc quyền và nhóm bảo mật: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Kiểm toán Nhóm Đặc quyền"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Đưa Admin vào Protected Users • Chuyển Dịch vụ sang gMSA"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Thu hồi Tài khoản Thừa Quyền"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Quản lý tài khoản đặc quyền và nhóm bảo mật\": Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đưa 15 nhân viên kỹ thuật và tài khoản dịch vụ sao lưu dùng mật khẩu yếu không bao giờ đổi vào nhóm `Domain Admins`. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý tài khoản đặc quyền và nhóm bảo mật\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"ad_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý tài khoản đặc quyền và nhóm bảo mật\", đối chiếu 4 thuật ngữ cốt lõi (Domain Admins / Enterprise Admins, Group Managed Service Account (gMSA), Kerberoasting Defense, AdminSDHolder / SDProp) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý tài khoản đặc quyền và nhóm bảo mật\": giả lập tình huống cấu hình lệch chuẩn (Đưa 15 nhân viên kỹ thuật và tài khoản dịch vụ sao lưu dùng mật khẩu yếu không bao giờ đổi vào ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý tài khoản đặc quyền và nhóm bảo mật\" (Đưa 15 nhân viên kỹ thuật và tài khoản dịch vụ sao lưu dùng mật khẩu yếu không bao giờ đổi vào nhóm `Domain Admins`.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý tài khoản đặc quyền và nhóm bảo mật.",
          "Đã áp dụng cấu hình chuẩn: Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý tài khoản đặc quyền và nhóm bảo mật\", thuật ngữ chuyên ngành \"Domain Admins / Enterprise Admins\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Các nhóm bảo mật quyền năng cao nhất kiểm soát toàn bộ miền và rừng Active Directory",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Domain Admins / Enterprise Admins\" được định nghĩa là: Các nhóm bảo mật quyền năng cao nhất kiểm soát toàn bộ miền và rừng Active Directory. Đây là khái niệm nền tảng cần nắm vững trong Quản lý tài khoản đặc quyền và nhóm bảo mật."
          },
          {
            "q": "Khái niệm \"Group Managed Service Account (gMSA)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tài khoản dịch vụ miền do hệ thống tự động quản lý và xoay vòng mật khẩu phức tạp",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Group Managed Service Account (gMSA)\" chính là: Tài khoản dịch vụ miền do hệ thống tự động quản lý và xoay vòng mật khẩu phức tạp."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý tài khoản đặc quyền và nhóm bảo mật\", thành phần hoặc khái niệm \"Kerberoasting Defense\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Phòng chống trích xuất vé dịch vụ để dò mật khẩu bằng cách dùng mật khẩu rất dài hoặc gMSA",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Kerberoasting Defense\" mang ý nghĩa chuyên môn: Phòng chống trích xuất vé dịch vụ để dò mật khẩu bằng cách dùng mật khẩu rất dài hoặc gMSA."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"AdminSDHolder / SDProp\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cơ chế bảo vệ tự động áp lại ACL chuẩn cho các tài khoản và nhóm đặc quyền mỗi 60 phút"
            ],
            "ans": 3,
            "exp": "\"AdminSDHolder / SDProp\" được hiểu chính xác là: Cơ chế bảo vệ tự động áp lại ACL chuẩn cho các tài khoản và nhóm đặc quyền mỗi 60 phút."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý tài khoản đặc quyền và nhóm bảo mật\"?",
            "opts": [
              "Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý tài khoản đặc quyền và nhóm bảo mật\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đưa 15 nhân viên kỹ thuật và tài khoản dịch vụ sao lưu dùng mật khẩu yếu không bao giờ đổi vào nhóm `Domain Admins`.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đưa 15 nhân viên kỹ thuật và tài khoản dịch vụ sao lưu dùng mật khẩu yếu không bao giờ đổi vào nhóm `Domain Admins`."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý tài khoản đặc quyền và nhóm bảo mật\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Kiểm toán Nhóm Đặc quyền → Đưa Admin vào Protected Users → Chuyển Dịch vụ sang gMSA → Thu hồi Tài khoản Thừa Quyền",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Kiểm toán Nhóm Đặc quyền → Đưa Admin vào Protected Users → Chuyển Dịch vụ sang gMSA → Thu hồi Tài khoản Thừa Quyền."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý tài khoản đặc quyền và nhóm bảo mật\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Các nhóm đặc quyền tối cao trong AD (`Enterprise Admins`, `Domain Admins`, `Schema Admins`, `Administrators`, `Backup Operators`) cần được giữ số lượng thành viên tối thiểu tuyệt đối (chỉ 2–3 tài khoản quản trị Tier 0 chuyên trách, đưa vào nhóm `Protected Users`)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Các nhóm đặc quyền tối cao trong AD (`Enterprise Admins`, `Domain Admins`, `Schema Admins`, `Administrators`, `Backup Operators`) cần được giữ số lượng thành viên tối thiểu tuyệt đối (chỉ 2–3 tài khoản quản trị Tier 0 chuyên trách, đưa vào nhóm `Protected Users`)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý tài khoản đặc quyền và nhóm bảo mật\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý tài khoản đặc quyền và nhóm bảo mật\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Quản lý tài khoản đặc quyền và nhóm bảo mật là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Domain Admins / Enterprise Admins, Group Managed Service Account (gMSA)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Appendix B: Privileged Accounts and Groups in Active Directory",
          "Microsoft Learn — Group Managed Service Accounts Overview"
        ]
      },
      {
        "id": 36,
        "title": "Bài 36. Group Policy và giám sát hoạt động Active Directory",
        "simId": "iss-sim-14",
        "labModule": "ad_sec",
        "domain": "ad",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Group Policy và giám sát hoạt động Active Directory\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Group Policy và giám sát hoạt động Active Directory\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Group Policy Object (GPO) cho phép áp đặt chính sách bảo mật thống nhất tới hàng nghìn máy tính và người dùng theo cấu trúc Organizational Unit (OU): chính sách mật khẩu/khóa tài khoản (Fine-Grained Password Policy), chặn tài khoản Tier 0 đăng nhập xuống máy trạm (`Deny log on locally / through RDP`), cấu hình Firewall và bật kiểm toán.",
          "Song song với GPO, cần giám sát chặt các mã sự kiện bảo mật trọng yếu trên DC: `4624` (Đăng nhập thành công), `4625` (Đăng nhập thất bại liên tiếp), `4720` (Tạo tài khoản mới), `4728/4732` (Thêm thành viên vào nhóm đặc quyền!) và `4662/5136` (Sửa đổi đối tượng AD/GPO).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Group Policy và giám sát hoạt động Active Directory\" được liên kết trực tiếp với phân hệ \"ad_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Group Policy Object (GPO)",
            "vi": "Đối tượng chứa tập hợp chính sách cấu hình và bảo mật liên kết tới Domain hoặc OU"
          },
          {
            "en": "Fine-Grained Password Policy (FGPP)",
            "vi": "Cơ chế áp dụng chính sách mật khẩu nghiêm ngặt hơn riêng cho nhóm tài khoản quản trị"
          },
          {
            "en": "Event ID 4728 / 4732",
            "vi": "Sự kiện kiểm toán quan trọng ghi nhận hành động thêm tài khoản vào nhóm bảo mật"
          },
          {
            "en": "User Rights Assignment",
            "vi": "Chính sách GPO quy định nhóm nào được phép đăng nhập cục bộ, qua mạng hoặc qua RDP"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Group Policy và giám sát hoạt động Active Directory",
          "nodes": [
            "Thiết kế OU Theo Tầng",
            "Liên kết GPO Hardening & FGPP",
            "Khóa Quyền Sửa Đổi GPO",
            "Giám sát Event ID 4625/4720/4728"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Group Policy và giám sát hoạt động Active Directory",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Group Policy và giám sát hoạt động Active Directory: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Thiết kế OU Theo Tầng"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Liên kết GPO Hardening & FGPP • Khóa Quyền Sửa Đổi GPO"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Giám sát Event ID 4625/4720/4728"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Group Policy và giám sát hoạt động Active Directory\": Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Phân quyền sửa GPO quá rộng khiến tài khoản cấp thấp có thể chèn kịch bản khởi động độc hại chạy trên toàn bộ máy trạm trong OU. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Group Policy và giám sát hoạt động Active Directory\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"ad_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Group Policy và giám sát hoạt động Active Directory\", đối chiếu 4 thuật ngữ cốt lõi (Group Policy Object (GPO), Fine-Grained Password Policy (FGPP), Event ID 4728 / 4732, User Rights Assignment) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Group Policy và giám sát hoạt động Active Directory\": giả lập tình huống cấu hình lệch chuẩn (Phân quyền sửa GPO quá rộng khiến tài khoản cấp thấp có thể chèn kịch bản khởi động độc hại chạ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Group Policy và giám sát hoạt động Active Directory\" (Phân quyền sửa GPO quá rộng khiến tài khoản cấp thấp có thể chèn kịch bản khởi động độc hại chạy trên toàn bộ máy trạm trong OU.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Group Policy và giám sát hoạt động Active Directory.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Group Policy và giám sát hoạt động Active Directory\", thuật ngữ chuyên ngành \"Group Policy Object (GPO)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Đối tượng chứa tập hợp chính sách cấu hình và bảo mật liên kết tới Domain hoặc OU",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Group Policy Object (GPO)\" được định nghĩa là: Đối tượng chứa tập hợp chính sách cấu hình và bảo mật liên kết tới Domain hoặc OU. Đây là khái niệm nền tảng cần nắm vững trong Group Policy và giám sát hoạt động Active Directory."
          },
          {
            "q": "Khái niệm \"Fine-Grained Password Policy (FGPP)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cơ chế áp dụng chính sách mật khẩu nghiêm ngặt hơn riêng cho nhóm tài khoản quản trị",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Fine-Grained Password Policy (FGPP)\" chính là: Cơ chế áp dụng chính sách mật khẩu nghiêm ngặt hơn riêng cho nhóm tài khoản quản trị."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Group Policy và giám sát hoạt động Active Directory\", thành phần hoặc khái niệm \"Event ID 4728 / 4732\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Sự kiện kiểm toán quan trọng ghi nhận hành động thêm tài khoản vào nhóm bảo mật",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Event ID 4728 / 4732\" mang ý nghĩa chuyên môn: Sự kiện kiểm toán quan trọng ghi nhận hành động thêm tài khoản vào nhóm bảo mật."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"User Rights Assignment\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Chính sách GPO quy định nhóm nào được phép đăng nhập cục bộ, qua mạng hoặc qua RDP"
            ],
            "ans": 3,
            "exp": "\"User Rights Assignment\" được hiểu chính xác là: Chính sách GPO quy định nhóm nào được phép đăng nhập cục bộ, qua mạng hoặc qua RDP."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Group Policy và giám sát hoạt động Active Directory\"?",
            "opts": [
              "Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Group Policy và giám sát hoạt động Active Directory\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Phân quyền sửa GPO quá rộng khiến tài khoản cấp thấp có thể chèn kịch bản khởi động độc hại chạy trên toàn bộ máy trạm trong OU.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Phân quyền sửa GPO quá rộng khiến tài khoản cấp thấp có thể chèn kịch bản khởi động độc hại chạy trên toàn bộ máy trạm trong OU."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Group Policy và giám sát hoạt động Active Directory\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Thiết kế OU Theo Tầng → Liên kết GPO Hardening & FGPP → Khóa Quyền Sửa Đổi GPO → Giám sát Event ID 4625/4720/4728",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Thiết kế OU Theo Tầng → Liên kết GPO Hardening & FGPP → Khóa Quyền Sửa Đổi GPO → Giám sát Event ID 4625/4720/4728."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Group Policy và giám sát hoạt động Active Directory\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Group Policy Object (GPO) cho phép áp đặt chính sách bảo mật thống nhất tới hàng nghìn máy tính và người dùng theo cấu trúc Organizational Unit (OU): chính sách mật khẩu/khóa tài khoản (Fine-Grained Password Policy), chặn tài khoản Tier 0 đăng nhập xuống máy trạm (`Deny log on locally / through RDP`), cấu hình Firewall và bật kiểm toán."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Group Policy Object (GPO) cho phép áp đặt chính sách bảo mật thống nhất tới hàng nghìn máy tính và người dùng theo cấu trúc Organizational Unit (OU): chính sách mật khẩu/khóa tài khoản (Fine-Grained Password Policy), chặn tài khoản Tier 0 đăng nhập xuống máy trạm (`Deny log on locally / through RDP`), cấu hình Firewall và bật kiểm toán."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Group Policy và giám sát hoạt động Active Directory\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Group Policy và giám sát hoạt động Active Directory\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Group Policy và giám sát hoạt động Active Directory là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Group Policy Object (GPO), Fine-Grained Password Policy (FGPP)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Microsoft Learn — Audit Policy Recommendations for Active Directory",
          "NSA & CISA Spotting the Adversary with Windows Event Log Monitoring"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 9. BẢO MẬT ACTIVE DIRECTORY",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 9] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc bảo mật Active Directory\"?",
          "opts": [
            "Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 33. Kiến trúc bảo mật Active Directory: Bước 2 (Thực thi Hardening): Áp dụng mô hình phân tầng Tier 0 / Tier 1 / Tier 2 với các tài khoản quản trị tách biệt hoàn toàn cho từng tầng."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 9] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo vệ Domain Controller\"?",
          "opts": [
            "Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 34. Bảo vệ Domain Controller: Bước 2 (Thực thi Hardening): Cô lập vật lý và mạng cho Domain Controller, tắt truy cập Internet chiều ra từ DC, gỡ bỏ dịch vụ thừa và sao lưu System State định kỳ."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 9] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý tài khoản đặc quyền và nhóm bảo mật\"?",
          "opts": [
            "Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 35. Quản lý tài khoản đặc quyền và nhóm bảo mật: Bước 2 (Thực thi Hardening): Rà soát làm sạch nhóm Domain Admins hàng tuần, đưa tài khoản Tier 0 vào `Protected Users` và thay tài khoản dịch vụ thường bằng `gMSA`."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 9] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Group Policy và giám sát hoạt động Active Directory\"?",
          "opts": [
            "Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 36. Group Policy và giám sát hoạt động Active Directory: Bước 2 (Thực thi Hardening): Thiết lập GPO chặn đăng nhập chéo tầng, phân quyền sửa GPO chặt chẽ và chuyển tiếp thời gian thực các Event ID 4625, 4720, 4728, 5136 về SIEM."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 9] Khi kết hợp \"Administrative Tier Model\" và \"Group Policy Object (GPO)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (mô hình phân tách rạch ròi tài khoản và thiết bị quản trị theo 3 tầng tier 0, tier 1, tier 2) vừa kiểm soát chặt (đối tượng chứa tập hợp chính sách cấu hình và bảo mật liên kết tới domain hoặc ou)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 9. BẢO MẬT ACTIVE DIRECTORY giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 10,
    "title": "CHƯƠNG 10. BẢO MẬT HỆ THỐNG MẠNG",
    "desc": "Phân đoạn mạng theo vùng tin cậy, kiểm soát truy cập Firewall, kiến trúc DMZ/VPN và thiết kế hạ tầng mạng an toàn.",
    "lessons": [
      {
        "id": 37,
        "title": "Bài 37. Phân đoạn mạng và vùng tin cậy",
        "simId": "iss-sim-03",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Phân đoạn mạng và vùng tin cậy\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Phân đoạn mạng và vùng tin cậy\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Phân đoạn mạng (Network Segmentation) chia một mạng phẳng lớn thành nhiều vùng tin cậy (Trust Zones / VLANs / Subnets) tách biệt nhau theo chức năng và mức độ nhạy cảm: Vùng Quản trị, Vùng Máy chủ CSDL, Vùng DMZ Công khai, Vùng Nhân sự/Giáo viên và Vùng Khách/Học sinh Wi-Fi.",
          "Giữa các VLAN không được định tuyến mở tự do mà phải đi qua Tường lửa nội bộ (Inter-VLAN Firewall) để kiểm soát đúng cặp địa chỉ nguồn – đích – giao thức – cổng cần thiết, ngăn chặn triệt để lây lan mã độc tống tiền (Ransomware Lateral Movement).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Phân đoạn mạng và vùng tin cậy\" được liên kết trực tiếp với phân hệ \"network\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Network Segmentation",
            "vi": "Chia tách hạ tầng mạng thành các phân đoạn độc lập nhằm giới hạn phạm vi lây lan sự cố"
          },
          {
            "en": "Security Zone / Trust Zone",
            "vi": "Vùng mạng tập hợp các hệ thống có cùng mức độ tin cậy và chính sách bảo vệ tương đồng"
          },
          {
            "en": "VLAN (IEEE 802.1Q)",
            "vi": "Mạng cục bộ ảo tách biệt miền quảng bá ở tầng liên kết dữ liệu trên thiết bị chuyển mạch"
          },
          {
            "en": "East-West Traffic",
            "vi": "Lưu lượng giao tiếp chiều ngang giữa các máy chủ và máy trạm bên trong trung tâm dữ liệu"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Phân đoạn mạng và vùng tin cậy",
          "nodes": [
            "VLAN Khách / Học sinh",
            "Inter-VLAN Firewall ACL",
            "VLAN Nghiệp vụ & Ứng dụng",
            "VLAN Dữ liệu & Quản trị Tier 0"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Phân đoạn mạng và vùng tin cậy",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Phân đoạn mạng và vùng tin cậy: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "VLAN Khách / Học sinh"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Inter-VLAN Firewall ACL • VLAN Nghiệp vụ & Ứng dụng"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "VLAN Dữ liệu & Quản trị Tier 0"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Phân đoạn mạng và vùng tin cậy\": Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Sử dụng một mạng phẳng `/16` duy nhất cho cả Wi-Fi công cộng, phòng máy học sinh lẫn máy chủ cơ sở dữ liệu. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Phân đoạn mạng và vùng tin cậy\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"network\" trong System Security Lab, quan sát các tham số cấu hình của \"Phân đoạn mạng và vùng tin cậy\", đối chiếu 4 thuật ngữ cốt lõi (Network Segmentation, Security Zone / Trust Zone, VLAN (IEEE 802.1Q), East-West Traffic) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Phân đoạn mạng và vùng tin cậy\": giả lập tình huống cấu hình lệch chuẩn (Sử dụng một mạng phẳng `/16` duy nhất cho cả Wi-Fi công cộng, phòng máy học sinh lẫn máy chủ cơ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Phân đoạn mạng và vùng tin cậy\" (Sử dụng một mạng phẳng `/16` duy nhất cho cả Wi-Fi công cộng, phòng máy học sinh lẫn máy chủ cơ sở dữ liệu.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Phân đoạn mạng và vùng tin cậy.",
          "Đã áp dụng cấu hình chuẩn: Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Phân đoạn mạng và vùng tin cậy\", thuật ngữ chuyên ngành \"Network Segmentation\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Chia tách hạ tầng mạng thành các phân đoạn độc lập nhằm giới hạn phạm vi lây lan sự cố",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Network Segmentation\" được định nghĩa là: Chia tách hạ tầng mạng thành các phân đoạn độc lập nhằm giới hạn phạm vi lây lan sự cố. Đây là khái niệm nền tảng cần nắm vững trong Phân đoạn mạng và vùng tin cậy."
          },
          {
            "q": "Khái niệm \"Security Zone / Trust Zone\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Vùng mạng tập hợp các hệ thống có cùng mức độ tin cậy và chính sách bảo vệ tương đồng",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Security Zone / Trust Zone\" chính là: Vùng mạng tập hợp các hệ thống có cùng mức độ tin cậy và chính sách bảo vệ tương đồng."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Phân đoạn mạng và vùng tin cậy\", thành phần hoặc khái niệm \"VLAN (IEEE 802.1Q)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Mạng cục bộ ảo tách biệt miền quảng bá ở tầng liên kết dữ liệu trên thiết bị chuyển mạch",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"VLAN (IEEE 802.1Q)\" mang ý nghĩa chuyên môn: Mạng cục bộ ảo tách biệt miền quảng bá ở tầng liên kết dữ liệu trên thiết bị chuyển mạch."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"East-West Traffic\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Lưu lượng giao tiếp chiều ngang giữa các máy chủ và máy trạm bên trong trung tâm dữ liệu"
            ],
            "ans": 3,
            "exp": "\"East-West Traffic\" được hiểu chính xác là: Lưu lượng giao tiếp chiều ngang giữa các máy chủ và máy trạm bên trong trung tâm dữ liệu."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Phân đoạn mạng và vùng tin cậy\"?",
            "opts": [
              "Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Phân đoạn mạng và vùng tin cậy\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Sử dụng một mạng phẳng `/16` duy nhất cho cả Wi-Fi công cộng, phòng máy học sinh lẫn máy chủ cơ sở dữ liệu.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Sử dụng một mạng phẳng `/16` duy nhất cho cả Wi-Fi công cộng, phòng máy học sinh lẫn máy chủ cơ sở dữ liệu."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Phân đoạn mạng và vùng tin cậy\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "VLAN Khách / Học sinh → Inter-VLAN Firewall ACL → VLAN Nghiệp vụ & Ứng dụng → VLAN Dữ liệu & Quản trị Tier 0",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: VLAN Khách / Học sinh → Inter-VLAN Firewall ACL → VLAN Nghiệp vụ & Ứng dụng → VLAN Dữ liệu & Quản trị Tier 0."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Phân đoạn mạng và vùng tin cậy\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Phân đoạn mạng (Network Segmentation) chia một mạng phẳng lớn thành nhiều vùng tin cậy (Trust Zones / VLANs / Subnets) tách biệt nhau theo chức năng và mức độ nhạy cảm: Vùng Quản trị, Vùng Máy chủ CSDL, Vùng DMZ Công khai, Vùng Nhân sự/Giáo viên và Vùng Khách/Học sinh Wi-Fi."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Phân đoạn mạng (Network Segmentation) chia một mạng phẳng lớn thành nhiều vùng tin cậy (Trust Zones / VLANs / Subnets) tách biệt nhau theo chức năng và mức độ nhạy cảm: Vùng Quản trị, Vùng Máy chủ CSDL, Vùng DMZ Công khai, Vùng Nhân sự/Giáo viên và Vùng Khách/Học sinh Wi-Fi."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Phân đoạn mạng và vùng tin cậy\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Phân đoạn mạng và vùng tin cậy\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Phân đoạn mạng và vùng tin cậy là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Network Segmentation, Security Zone / Trust Zone), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CISA Layering Network Security Through Segmentation",
          "NIST SP 800-53 Rev. 5 — SC-7 Boundary Protection"
        ]
      },
      {
        "id": 38,
        "title": "Bài 38. Firewall và kiểm soát truy cập",
        "simId": "iss-sim-03",
        "labModule": "firewall",
        "domain": "network",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Firewall và kiểm soát truy cập\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Firewall và kiểm soát truy cập\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Stateful Firewall và Next-Generation Firewall (NGFW) theo dõi bảng trạng thái phiên kết nối (Connection State Table) và đánh giá gói tin theo danh sách luật từ trên xuống dưới (First-Match Wins), kết thúc bằng luật mặc định Chặn toàn bộ (Implicit Deny All).",
          "Một bộ luật Firewall chuẩn an toàn phải đặc tả chặt 5 thông số (Chiều lưu lượng, Giao thức, IP/Subnet nguồn, IP/Subnet đích, Cổng đích), tuyệt đối tránh các luật `Allow Any → Any`, có ghi chú mục đích nghiệp vụ và rà soát dọn dẹp luật hết hạn định kỳ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Firewall và kiểm soát truy cập\" được liên kết trực tiếp với phân hệ \"firewall\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Stateful Inspection",
            "vi": "Cơ chế tường lửa theo dõi ngữ cảnh trạng thái kết nối TCP/UDP thay vì chỉ xét từng gói rời"
          },
          {
            "en": "Implicit Deny All",
            "vi": "Nguyên tắc từ chối mặc định mọi lưu lượng không khớp tường minh với bất kỳ luật cho phép nào"
          },
          {
            "en": "First-Match Wins",
            "vi": "Quy tắc khớp lệnh đầu tiên từ trên xuống dưới trong bảng luật tường lửa"
          },
          {
            "en": "Egress Filtering",
            "vi": "Kiểm soát chặt cả lưu lượng chiều đi ra Internet nhằm ngăn máy chủ bị lợi dụng kết nối C2"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Firewall và kiểm soát truy cập",
          "nodes": [
            "Gói tin Đi tới Firewall",
            "Tra Bảng Trạng thái Kết nối",
            "Duyệt Luật Từ Trên Xuống",
            "Implicit Deny + Ghi Log"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Firewall và kiểm soát truy cập",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Firewall và kiểm soát truy cập: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Gói tin Đi tới Firewall"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Tra Bảng Trạng thái Kết nối • Duyệt Luật Từ Trên Xuống"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Implicit Deny + Ghi Log"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Firewall và kiểm soát truy cập\": Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Thêm tạm luật `Allow TCP Any → Any` lên dòng số 1 để kiểm tra kết nối rồi bỏ quên, vô hiệu hóa toàn bộ các luật chặn phía dưới. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Firewall và kiểm soát truy cập\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"firewall\" trong System Security Lab, quan sát các tham số cấu hình của \"Firewall và kiểm soát truy cập\", đối chiếu 4 thuật ngữ cốt lõi (Stateful Inspection, Implicit Deny All, First-Match Wins, Egress Filtering) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Firewall và kiểm soát truy cập\": giả lập tình huống cấu hình lệch chuẩn (Thêm tạm luật `Allow TCP Any → Any` lên dòng số 1 để kiểm tra kết nối rồi bỏ quên, vô hiệu hóa ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Firewall và kiểm soát truy cập\" (Thêm tạm luật `Allow TCP Any → Any` lên dòng số 1 để kiểm tra kết nối rồi bỏ quên, vô hiệu hóa toàn bộ các luật chặn phía dưới.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Firewall và kiểm soát truy cập.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Firewall và kiểm soát truy cập\", thuật ngữ chuyên ngành \"Stateful Inspection\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cơ chế tường lửa theo dõi ngữ cảnh trạng thái kết nối TCP/UDP thay vì chỉ xét từng gói rời",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Stateful Inspection\" được định nghĩa là: Cơ chế tường lửa theo dõi ngữ cảnh trạng thái kết nối TCP/UDP thay vì chỉ xét từng gói rời. Đây là khái niệm nền tảng cần nắm vững trong Firewall và kiểm soát truy cập."
          },
          {
            "q": "Khái niệm \"Implicit Deny All\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Nguyên tắc từ chối mặc định mọi lưu lượng không khớp tường minh với bất kỳ luật cho phép nào",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Implicit Deny All\" chính là: Nguyên tắc từ chối mặc định mọi lưu lượng không khớp tường minh với bất kỳ luật cho phép nào."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Firewall và kiểm soát truy cập\", thành phần hoặc khái niệm \"First-Match Wins\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy tắc khớp lệnh đầu tiên từ trên xuống dưới trong bảng luật tường lửa",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"First-Match Wins\" mang ý nghĩa chuyên môn: Quy tắc khớp lệnh đầu tiên từ trên xuống dưới trong bảng luật tường lửa."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Egress Filtering\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Kiểm soát chặt cả lưu lượng chiều đi ra Internet nhằm ngăn máy chủ bị lợi dụng kết nối C2"
            ],
            "ans": 3,
            "exp": "\"Egress Filtering\" được hiểu chính xác là: Kiểm soát chặt cả lưu lượng chiều đi ra Internet nhằm ngăn máy chủ bị lợi dụng kết nối C2."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Firewall và kiểm soát truy cập\"?",
            "opts": [
              "Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Firewall và kiểm soát truy cập\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Thêm tạm luật `Allow TCP Any → Any` lên dòng số 1 để kiểm tra kết nối rồi bỏ quên, vô hiệu hóa toàn bộ các luật chặn phía dưới.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Thêm tạm luật `Allow TCP Any → Any` lên dòng số 1 để kiểm tra kết nối rồi bỏ quên, vô hiệu hóa toàn bộ các luật chặn phía dưới."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Firewall và kiểm soát truy cập\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Gói tin Đi tới Firewall → Tra Bảng Trạng thái Kết nối → Duyệt Luật Từ Trên Xuống → Implicit Deny + Ghi Log",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Gói tin Đi tới Firewall → Tra Bảng Trạng thái Kết nối → Duyệt Luật Từ Trên Xuống → Implicit Deny + Ghi Log."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Firewall và kiểm soát truy cập\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Stateful Firewall và Next-Generation Firewall (NGFW) theo dõi bảng trạng thái phiên kết nối (Connection State Table) và đánh giá gói tin theo danh sách luật từ trên xuống dưới (First-Match Wins), kết thúc bằng luật mặc định Chặn toàn bộ (Implicit Deny All)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Stateful Firewall và Next-Generation Firewall (NGFW) theo dõi bảng trạng thái phiên kết nối (Connection State Table) và đánh giá gói tin theo danh sách luật từ trên xuống dưới (First-Match Wins), kết thúc bằng luật mặc định Chặn toàn bộ (Implicit Deny All)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Firewall và kiểm soát truy cập\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Firewall và kiểm soát truy cập\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Firewall và kiểm soát truy cập là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Stateful Inspection, Implicit Deny All), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-41 Rev. 1 — Guidelines on Firewalls and Firewall Policy",
          "CIS Controls v8.1 — Control 13 Network Monitoring and Defense"
        ]
      },
      {
        "id": 39,
        "title": "Bài 39. DMZ, VPN và bảo mật kết nối",
        "simId": "iss-sim-03",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"DMZ, VPN và bảo mật kết nối\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"DMZ, VPN và bảo mật kết nối\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Vùng phi quân sự DMZ (Demilitarized Zone / Screened Subnet) là vùng mạng đệm đặt giữa Internet và mạng nội bộ để chứa các dịch vụ bắt buộc đón kết nối bên ngoài (Reverse Proxy, Web Frontend). Nếu máy chủ tại DMZ gặp sự cố, tường lửa lớp trong vẫn chặn không cho tấn công xuyên thẳng vào mạng LAN/DB.",
          "Đối với làm việc và quản trị từ xa, kết nối VPN hiện đại (IPsec IKEv2 hoặc WireGuard, xác thực kèm MFA) thiết lập đường hầm mã hóa an toàn thay thế hoàn toàn việc mở cổng quản trị nội bộ trực tiếp ra Internet.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"DMZ, VPN và bảo mật kết nối\" được liên kết trực tiếp với phân hệ \"network\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "DMZ (Screened Subnet)",
            "vi": "Phân vùng mạng đệm cô lập các máy chủ phục vụ truy cập từ bên ngoài khỏi mạng nội bộ"
          },
          {
            "en": "WireGuard / IPsec IKEv2",
            "vi": "Các giao thức đường hầm mạng riêng ảo hiện đại sử dụng thuật toán mật mã mạnh"
          },
          {
            "en": "Split Tunneling Risk",
            "vi": "Rủi ro khi thiết bị từ xa vừa nối VPN nội bộ vừa truy cập Internet không kiểm soát làm cầu nối mã độc"
          },
          {
            "en": "Jump Box / Bastion",
            "vi": "Điểm trung chuyển duy nhất được giám sát ghi nhật ký phiên để quản trị máy chủ từ VPN"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: DMZ, VPN và bảo mật kết nối",
          "nodes": [
            "Internet → Firewall Ngoài",
            "Vùng Đệm DMZ (Reverse Proxy)",
            "Firewall Trong (Chỉ Mở Cổng Hẹp)",
            "Mạng Nội bộ & CSDL"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — DMZ, VPN và bảo mật kết nối",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho DMZ, VPN và bảo mật kết nối: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Internet → Firewall Ngoài"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Vùng Đệm DMZ (Reverse Proxy) • Firewall Trong (Chỉ Mở Cổng Hẹp)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Mạng Nội bộ & CSDL"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"DMZ, VPN và bảo mật kết nối\": Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đặt máy chủ Web công khai ngay trong mạng LAN nội bộ chung với máy chủ File và Database dùng giao thức VPN PPTP cũ đã lỗi thời. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"DMZ, VPN và bảo mật kết nối\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"network\" trong System Security Lab, quan sát các tham số cấu hình của \"DMZ, VPN và bảo mật kết nối\", đối chiếu 4 thuật ngữ cốt lõi (DMZ (Screened Subnet), WireGuard / IPsec IKEv2, Split Tunneling Risk, Jump Box / Bastion) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"DMZ, VPN và bảo mật kết nối\": giả lập tình huống cấu hình lệch chuẩn (Đặt máy chủ Web công khai ngay trong mạng LAN nội bộ chung với máy chủ File và Database dùng gi...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"DMZ, VPN và bảo mật kết nối\" (Đặt máy chủ Web công khai ngay trong mạng LAN nội bộ chung với máy chủ File và Database dùng giao thức VPN PPTP cũ đã lỗi thời.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến DMZ, VPN và bảo mật kết nối.",
          "Đã áp dụng cấu hình chuẩn: Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"DMZ, VPN và bảo mật kết nối\", thuật ngữ chuyên ngành \"DMZ (Screened Subnet)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Phân vùng mạng đệm cô lập các máy chủ phục vụ truy cập từ bên ngoài khỏi mạng nội bộ",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"DMZ (Screened Subnet)\" được định nghĩa là: Phân vùng mạng đệm cô lập các máy chủ phục vụ truy cập từ bên ngoài khỏi mạng nội bộ. Đây là khái niệm nền tảng cần nắm vững trong DMZ, VPN và bảo mật kết nối."
          },
          {
            "q": "Khái niệm \"WireGuard / IPsec IKEv2\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Các giao thức đường hầm mạng riêng ảo hiện đại sử dụng thuật toán mật mã mạnh",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"WireGuard / IPsec IKEv2\" chính là: Các giao thức đường hầm mạng riêng ảo hiện đại sử dụng thuật toán mật mã mạnh."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"DMZ, VPN và bảo mật kết nối\", thành phần hoặc khái niệm \"Split Tunneling Risk\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Rủi ro khi thiết bị từ xa vừa nối VPN nội bộ vừa truy cập Internet không kiểm soát làm cầu nối mã độc",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Split Tunneling Risk\" mang ý nghĩa chuyên môn: Rủi ro khi thiết bị từ xa vừa nối VPN nội bộ vừa truy cập Internet không kiểm soát làm cầu nối mã độc."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Jump Box / Bastion\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Điểm trung chuyển duy nhất được giám sát ghi nhật ký phiên để quản trị máy chủ từ VPN"
            ],
            "ans": 3,
            "exp": "\"Jump Box / Bastion\" được hiểu chính xác là: Điểm trung chuyển duy nhất được giám sát ghi nhật ký phiên để quản trị máy chủ từ VPN."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"DMZ, VPN và bảo mật kết nối\"?",
            "opts": [
              "Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"DMZ, VPN và bảo mật kết nối\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đặt máy chủ Web công khai ngay trong mạng LAN nội bộ chung với máy chủ File và Database dùng giao thức VPN PPTP cũ đã lỗi thời.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đặt máy chủ Web công khai ngay trong mạng LAN nội bộ chung với máy chủ File và Database dùng giao thức VPN PPTP cũ đã lỗi thời."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"DMZ, VPN và bảo mật kết nối\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Internet → Firewall Ngoài → Vùng Đệm DMZ (Reverse Proxy) → Firewall Trong (Chỉ Mở Cổng Hẹp) → Mạng Nội bộ & CSDL",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Internet → Firewall Ngoài → Vùng Đệm DMZ (Reverse Proxy) → Firewall Trong (Chỉ Mở Cổng Hẹp) → Mạng Nội bộ & CSDL."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"DMZ, VPN và bảo mật kết nối\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Vùng phi quân sự DMZ (Demilitarized Zone / Screened Subnet) là vùng mạng đệm đặt giữa Internet và mạng nội bộ để chứa các dịch vụ bắt buộc đón kết nối bên ngoài (Reverse Proxy, Web Frontend). Nếu máy chủ tại DMZ gặp sự cố, tường lửa lớp trong vẫn chặn không cho tấn công xuyên thẳng vào mạng LAN/DB."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Vùng phi quân sự DMZ (Demilitarized Zone / Screened Subnet) là vùng mạng đệm đặt giữa Internet và mạng nội bộ để chứa các dịch vụ bắt buộc đón kết nối bên ngoài (Reverse Proxy, Web Frontend). Nếu máy chủ tại DMZ gặp sự cố, tường lửa lớp trong vẫn chặn không cho tấn công xuyên thẳng vào mạng LAN/DB."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"DMZ, VPN và bảo mật kết nối\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"DMZ, VPN và bảo mật kết nối\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "DMZ, VPN và bảo mật kết nối là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (DMZ (Screened Subnet), WireGuard / IPsec IKEv2), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-77 Rev. 1 — Guide to IPsec VPNs",
          "CISA Selecting and Hardening Remote Access VPN Solutions"
        ]
      },
      {
        "id": 40,
        "title": "Bài 40. Thiết kế kiến trúc mạng an toàn",
        "simId": "iss-sim-01",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Thiết kế kiến trúc mạng an toàn\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Thiết kế kiến trúc mạng an toàn\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Thiết kế kiến trúc mạng an toàn toàn diện kết hợp Phân vùng nhiều tầng, Tường lửa kép, Cảm biến phát hiện/ngăn chặn xâm nhập (IDS/IPS), Bảo mật DNS nội bộ, Bảo mật Wi-Fi chuẩn WPA3-Enterprise (802.1X RADIUS) và Dự phòng cao (High Availability) loại bỏ điểm lỗi đơn.",
          "Ở tầng chuyển mạch LAN, cần kích hoạt các cơ chế chống giả mạo nội bộ như DHCP Snooping (chặn DHCP giả), Dynamic ARP Inspection (chống ARP Spoofing) và Port Security.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Thiết kế kiến trúc mạng an toàn\" được liên kết trực tiếp với phân hệ \"network\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "High Availability (HA)",
            "vi": "Thiết kế dự phòng chủ động hai thiết bị/đường truyền đảm bảo dịch vụ không gián đoạn"
          },
          {
            "en": "DHCP Snooping",
            "vi": "Tính năng trên Switch chỉ cho phép cổng tin cậy được gửi gói cấp phát DHCP Offer/ACK"
          },
          {
            "en": "Dynamic ARP Inspection (DAI)",
            "vi": "Cơ chế xác minh bảng ánh xạ IP–MAC hợp lệ nhằm chặn đứng tấn công ARP Spoofing"
          },
          {
            "en": "WPA3-Enterprise (IEEE 802.1X)",
            "vi": "Chuẩn bảo mật không dây xác thực từng người dùng riêng biệt qua máy chủ RADIUS"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Thiết kế kiến trúc mạng an toàn",
          "nodes": [
            "Biên Internet + Firewall HA",
            "DMZ & IPS Inline",
            "Core Switch (DHCP Snooping/DAI)",
            "Các VLAN Tách biệt + SIEM"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Thiết kế kiến trúc mạng an toàn",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Thiết kế kiến trúc mạng an toàn: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Biên Internet + Firewall HA"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "DMZ & IPS Inline • Core Switch (DHCP Snooping/DAI)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Các VLAN Tách biệt + SIEM"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý trường học quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ quản trị áp dụng \"Thiết kế kiến trúc mạng an toàn\": Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Mạng nội bộ không bật DHCP Snooping/DAI khiến một thiết bị cắm nhầm bộ phát Wi-Fi cấp phát IP sai làm tê liệt hoặc nghe lén cả tầng. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Thiết kế kiến trúc mạng an toàn\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"network\" trong System Security Lab, quan sát các tham số cấu hình của \"Thiết kế kiến trúc mạng an toàn\", đối chiếu 4 thuật ngữ cốt lõi (High Availability (HA), DHCP Snooping, Dynamic ARP Inspection (DAI), WPA3-Enterprise (IEEE 802.1X)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Thiết kế kiến trúc mạng an toàn\": giả lập tình huống cấu hình lệch chuẩn (Mạng nội bộ không bật DHCP Snooping/DAI khiến một thiết bị cắm nhầm bộ phát Wi-Fi cấp phát IP s...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Thiết kế kiến trúc mạng an toàn\" (Mạng nội bộ không bật DHCP Snooping/DAI khiến một thiết bị cắm nhầm bộ phát Wi-Fi cấp phát IP sai làm tê liệt hoặc nghe lén cả tầng.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Thiết kế kiến trúc mạng an toàn.",
          "Đã áp dụng cấu hình chuẩn: Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Thiết kế kiến trúc mạng an toàn\", thuật ngữ chuyên ngành \"High Availability (HA)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Thiết kế dự phòng chủ động hai thiết bị/đường truyền đảm bảo dịch vụ không gián đoạn",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"High Availability (HA)\" được định nghĩa là: Thiết kế dự phòng chủ động hai thiết bị/đường truyền đảm bảo dịch vụ không gián đoạn. Đây là khái niệm nền tảng cần nắm vững trong Thiết kế kiến trúc mạng an toàn."
          },
          {
            "q": "Khái niệm \"DHCP Snooping\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tính năng trên Switch chỉ cho phép cổng tin cậy được gửi gói cấp phát DHCP Offer/ACK",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"DHCP Snooping\" chính là: Tính năng trên Switch chỉ cho phép cổng tin cậy được gửi gói cấp phát DHCP Offer/ACK."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Thiết kế kiến trúc mạng an toàn\", thành phần hoặc khái niệm \"Dynamic ARP Inspection (DAI)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Cơ chế xác minh bảng ánh xạ IP–MAC hợp lệ nhằm chặn đứng tấn công ARP Spoofing",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Dynamic ARP Inspection (DAI)\" mang ý nghĩa chuyên môn: Cơ chế xác minh bảng ánh xạ IP–MAC hợp lệ nhằm chặn đứng tấn công ARP Spoofing."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"WPA3-Enterprise (IEEE 802.1X)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Chuẩn bảo mật không dây xác thực từng người dùng riêng biệt qua máy chủ RADIUS"
            ],
            "ans": 3,
            "exp": "\"WPA3-Enterprise (IEEE 802.1X)\" được hiểu chính xác là: Chuẩn bảo mật không dây xác thực từng người dùng riêng biệt qua máy chủ RADIUS."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Thiết kế kiến trúc mạng an toàn\"?",
            "opts": [
              "Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Thiết kế kiến trúc mạng an toàn\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Mạng nội bộ không bật DHCP Snooping/DAI khiến một thiết bị cắm nhầm bộ phát Wi-Fi cấp phát IP sai làm tê liệt hoặc nghe lén cả tầng.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Mạng nội bộ không bật DHCP Snooping/DAI khiến một thiết bị cắm nhầm bộ phát Wi-Fi cấp phát IP sai làm tê liệt hoặc nghe lén cả tầng."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Thiết kế kiến trúc mạng an toàn\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Biên Internet + Firewall HA → DMZ & IPS Inline → Core Switch (DHCP Snooping/DAI) → Các VLAN Tách biệt + SIEM",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Biên Internet + Firewall HA → DMZ & IPS Inline → Core Switch (DHCP Snooping/DAI) → Các VLAN Tách biệt + SIEM."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Thiết kế kiến trúc mạng an toàn\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Thiết kế kiến trúc mạng an toàn toàn diện kết hợp Phân vùng nhiều tầng, Tường lửa kép, Cảm biến phát hiện/ngăn chặn xâm nhập (IDS/IPS), Bảo mật DNS nội bộ, Bảo mật Wi-Fi chuẩn WPA3-Enterprise (802.1X RADIUS) và Dự phòng cao (High Availability) loại bỏ điểm lỗi đơn."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Thiết kế kiến trúc mạng an toàn toàn diện kết hợp Phân vùng nhiều tầng, Tường lửa kép, Cảm biến phát hiện/ngăn chặn xâm nhập (IDS/IPS), Bảo mật DNS nội bộ, Bảo mật Wi-Fi chuẩn WPA3-Enterprise (802.1X RADIUS) và Dự phòng cao (High Availability) loại bỏ điểm lỗi đơn."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Thiết kế kiến trúc mạng an toàn\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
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
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Thiết kế kiến trúc mạng an toàn\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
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
        "summary": "Thiết kế kiến trúc mạng an toàn là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (High Availability (HA), DHCP Snooping), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CIS Cisco / Network Infrastructure Security Guide",
          "NSA Network Infrastructure Security Guide"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 10. BẢO MẬT HỆ THỐNG MẠNG",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 10] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Phân đoạn mạng và vùng tin cậy\"?",
          "opts": [
            "Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 37. Phân đoạn mạng và vùng tin cậy: Bước 2 (Thực thi Hardening): Chia tối thiểu 5 VLAN tách biệt theo vai trò, tắt giao tiếp trực tiếp từ Wi-Fi khách sang toàn bộ mạng máy chủ và quản trị."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 10] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Firewall và kiểm soát truy cập\"?",
          "opts": [
            "Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 38. Firewall và kiểm soát truy cập: Bước 2 (Thực thi Hardening): Thiết lập chính sách Default-Deny Inbound, đặt các luật chặn/cho phép cụ thể lên trên và kiểm toán xóa bỏ mọi luật trùng lặp hoặc quá rộng."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 10] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"DMZ, VPN và bảo mật kết nối\"?",
          "opts": [
            "Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 39. DMZ, VPN và bảo mật kết nối: Bước 2 (Thực thi Hardening): Triển khai kiến trúc Dual-Firewall DMZ cho dịch vụ Web công khai và bắt buộc VPN kèm MFA + Split/Full-Tunnel có kiểm soát cho truy cập từ xa."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 10] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Thiết kế kiến trúc mạng an toàn\"?",
          "opts": [
            "Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 40. Thiết kế kiến trúc mạng an toàn: Bước 2 (Thực thi Hardening): Thiết kế sơ đồ mạng chuẩn gồm Biên Firewall HA, Vùng DMZ, Cảm biến IPS Inline, Switch bật DHCP Snooping/DAI, Wi-Fi WPA3 tách VLAN và máy chủ Log tập trung."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 10] Khi kết hợp \"Network Segmentation\" và \"High Availability (HA)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (chia tách hạ tầng mạng thành các phân đoạn độc lập nhằm giới hạn phạm vi lây lan sự cố) vừa kiểm soát chặt (thiết kế dự phòng chủ động hai thiết bị/đường truyền đảm bảo dịch vụ không gián đoạn)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 10. BẢO MẬT HỆ THỐNG MẠNG giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
