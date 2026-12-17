/* Học viện CodeHub — Cybersecurity Curriculum (CYBER_CHAPTERS_P3) */
(function(g){
  g.CYBER_CHAPTERS_P3 = [
  {
    "id": 11,
    "title": "CHƯƠNG 11. BẢO MẬT WEBSITE VÀ ỨNG DỤNG WEB",
    "desc": "HTTPS/TLS, bảo mật Cookie & Session, phòng chống SQL Injection, XSS và CSRF theo OWASP Top 10.",
    "lessons": [
      {
        "id": 41,
        "title": "Bài 41. HTTP, HTTPS và TLS",
        "simId": "cy-sim-tls",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của HTTP, HTTPS và TLS.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến HTTP, HTTPS và TLS trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "HTTP truyền dữ liệu dạng bản rõ khiến mọi nội dung (mật khẩu, cookie, biểu mẫu) có thể bị đọc hoặc sửa đổi trên mạng trung gian. HTTPS bọc HTTP trong lớp mã hóa TLS (ưu tiên TLS 1.3 theo RFC 8446).",
          "Quá trình bắt tay TLS 1.3 xác thực danh tính máy chủ thông qua Chứng chỉ số (Digital Certificate do CA uy tín cấp), thỏa thuận khóa phiên bằng trao đổi khóa tạm thời (ECDHE — hỗ trợ Forward Secrecy) rồi mã hóa toàn bộ lưu lượng bằng AES-GCM hoặc ChaCha20.",
          "Tiêu đề phản hồi HSTS (Strict-Transport-Security) buộc trình duyệt luôn kết nối qua HTTPS, ngăn chặn nguy cơ hạ cấp xuống HTTP không mã hóa."
        ],
        "glossary": [
          {
            "en": "TLS 1.3",
            "vi": "Giao thức bảo mật tầng vận chuyển mới nhất mã hóa đường truyền web nhanh và an toàn"
          },
          {
            "en": "Certificate Authority (CA)",
            "vi": "Tổ chức chứng thực cấp phát và xác nhận chứng chỉ số cho tên miền"
          },
          {
            "en": "HSTS",
            "vi": "Header HTTP bắt buộc trình duyệt chỉ giao tiếp qua HTTPS với tên miền"
          },
          {
            "en": "Mixed Content",
            "vi": "Lỗi trang HTTPS nhưng vẫn nhúng tài nguyên con qua HTTP không mã hóa"
          }
        ],
        "diagram": {
          "title": "Bắt tay TLS 1.3 thiết lập Kết nối HTTPS",
          "nodes": [
            "1. ClientHello (Cipher + KeyShare)",
            "2. ServerHello + Certificate + Verify",
            "3. Sinh khóa phiên AES-GCM",
            "4. Dữ liệu HTTP mã hóa 2 chiều"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Website giáo dục bật tự động chuyển hướng HTTP → HTTPS, cấu hình TLS 1.3 và bật HSTS để bảo vệ phiên đăng nhập của học sinh và giáo viên.",
        "threatAnalysis": "Dùng chứng chỉ hết hạn, cho phép TLS 1.0/1.1 yếu hoặc quên chuyển hướng từ HTTP sang HTTPS làm lộ dữ liệu phiên đăng nhập.",
        "mitigations": [
          "Bắt buộc HTTPS toàn trang với TLS 1.2/1.3, tắt SSLv3/TLS 1.0/1.1 và bật header HSTS.",
          "Thiết lập tự động gia hạn chứng chỉ số và giám sát hạn sử dụng chứng chỉ trước 30 ngày."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Chạy mô phỏng HTTPS & TLS 1.3 để quan sát từng bước xác thực chứng chỉ và mã hóa gói tin."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Kiểm tra và bật đủ tiêu chuẩn HTTPS/HSTS/Security Headers trong dự án Đánh giá bảo mật Website giáo dục giả lập."
        },
        "incidentCase": "Trình duyệt báo lỗi chứng chỉ hết hạn trên cổng trường học → Gia hạn chứng chỉ từ CA hợp lệ, kiểm tra chuỗi chứng chỉ trung gian và cấu hình tự động gia hạn.",
        "quiz": [
          {
            "q": "Trong bài \"HTTP, HTTPS và TLS\", thuật ngữ \"TLS 1.3\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Giao thức bảo mật tầng vận chuyển mới nhất mã hóa đường truyền web nhanh và an toàn",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"TLS 1.3\" mang nghĩa \"Giao thức bảo mật tầng vận chuyển mới nhất mã hóa đường truyền web nhanh và an toàn\"."
          },
          {
            "q": "Thuật ngữ \"Certificate Authority (CA)\" trong nội dung \"HTTP, HTTPS và TLS\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Tổ chức chứng thực cấp phát và xác nhận chứng chỉ số cho tên miền",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Certificate Authority (CA)\" là \"Tổ chức chứng thực cấp phát và xác nhận chứng chỉ số cho tên miền\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"HTTP, HTTPS và TLS\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Dùng chứng chỉ hết hạn, cho phép TLS 1.0/1.1 yếu hoặc quên chuyển hướng từ HTTP sang HTTPS làm lộ dữ liệu phiên đăng nhập.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Dùng chứng chỉ hết hạn, cho phép TLS 1.0/1.1 yếu hoặc quên chuyển hướng từ HTTP sang HTTPS làm lộ dữ liệu phiên đăng nhập.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"HTTP, HTTPS và TLS\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Bắt buộc HTTPS toàn trang với TLS 1.2/1.3, tắt SSLv3/TLS 1.0/1.1 và bật header HSTS."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Bắt buộc HTTPS toàn trang với TLS 1.2/1.3, tắt SSLv3/TLS 1.0/1.1 và bật header HSTS.\"."
          },
          {
            "q": "Nội dung của bài \"HTTP, HTTPS và TLS\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"HTTP, HTTPS và TLS\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"HTTP, HTTPS và TLS\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "RFC 8446 (The Transport Layer Security Protocol Version 1.3)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: RFC 8446 (The Transport Layer Security Protocol Version 1.3)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"HTTP, HTTPS và TLS\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"HTTP, HTTPS và TLS\"?",
            "opts": [
              "HTTP truyền dữ liệu dạng bản rõ khiến mọi nội dung (mật khẩu, cookie, biểu mẫu) có thể bị đọc hoặc sửa đổi trên mạng trung gian. HTTPS bọc HTTP trong lớp mã hóa TLS (ưu tiên TLS 1.3 theo RFC 8446).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: HTTP truyền dữ liệu dạng bản rõ khiến mọi nội dung (mật khẩu, cookie, biểu mẫu) có thể bị đọc hoặc sửa đổi trên mạng trung gian. HTTPS bọc HTTP trong lớp mã hóa TLS (ưu tiên TLS 1.3 theo RFC 8446)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"HTTP, HTTPS và TLS\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Quá trình bắt tay TLS 1.3 xác thực danh tính máy chủ thông qua Chứng chỉ số (Digital Certificate do CA uy tín cấp), thỏa thuận khóa phiên bằng trao đổi khóa tạm thời (ECDHE — hỗ trợ Forward Secrecy) rồi mã hóa toàn bộ lưu lượng bằng AES-GCM hoặc ChaCha20.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Quá trình bắt tay TLS 1.3 xác thực danh tính máy chủ thông qua Chứng chỉ số (Digital Certificate do CA uy tín cấp), thỏa thuận khóa phiên bằng trao đổi khóa tạm thời (ECDHE — hỗ trợ Forward Secrecy) rồi mã hóa toàn bộ lưu lượng bằng AES-GCM hoặc ChaCha20."
          }
        ],
        "summary": "HTTPS với TLS 1.3 và HSTS bảo vệ tính bí mật và toàn vẹn dữ liệu trên toàn bộ đường truyền giữa trình duyệt và máy chủ web.",
        "references": [
          "RFC 8446 (The Transport Layer Security Protocol Version 1.3)",
          "OWASP Transport Layer Security Cheat Sheet"
        ]
      },
      {
        "id": 42,
        "title": "Bài 42. Cookie, Session và bảo mật phiên đăng nhập",
        "simId": "cy-sim-xss-csrf",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Cookie, Session và bảo mật phiên đăng nhập.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Cookie, Session và bảo mật phiên đăng nhập trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Vì HTTP là giao thức không trạng thái (Stateless), ứng dụng web dùng Session ID lưu trong Cookie (hoặc Token) để nhận diện người dùng sau khi đăng nhập.",
          "3 cờ bảo mật bắt buộc cho Session Cookie gồm: HttpOnly (chặn JavaScript đọc cookie, bảo vệ trước XSS), Secure (chỉ gửi cookie qua HTTPS) và SameSite=Lax hoặc Strict (chống gửi kèm cookie trái phép từ trang ngoài — phòng CSRF).",
          "Quản lý phiên an toàn còn yêu cầu: tạo Session ID mới sau khi đăng nhập (chống Session Fixation), đặt thời gian hết hạn hợp lý (Idle/Absolute Timeout) và hủy phiên phía máy chủ ngay khi người dùng nhấn Đăng xuất."
        ],
        "glossary": [
          {
            "en": "HttpOnly Flag",
            "vi": "Cờ Cookie ngăn mã JavaScript trên trình duyệt truy cập giá trị Cookie"
          },
          {
            "en": "Secure Flag",
            "vi": "Cờ Cookie chỉ cho phép gửi Cookie qua kết nối HTTPS mã hóa"
          },
          {
            "en": "SameSite Attribute",
            "vi": "Thuộc tính giới hạn việc gửi Cookie trong các yêu cầu liên trang (Lax/Strict)"
          },
          {
            "en": "Session Fixation",
            "vi": "Lỗ hổng giữ nguyên mã phiên cũ trước và sau khi người dùng đăng nhập"
          }
        ],
        "diagram": {
          "title": "3 Cờ Bảo vệ Session Cookie Chuẩn OWASP",
          "nodes": [
            "HttpOnly (Chống JS đọc)",
            "Secure (Chỉ gửi qua HTTPS)",
            "SameSite=Lax/Strict (Chống CSRF)",
            "Hết hạn & Hủy phiên khi Logout"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Cấu hình chuẩn cho cookie phiên đăng nhập: `Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`.",
        "threatAnalysis": "Lưu phiên đăng nhập trong Cookie thiếu HttpOnly/Secure hoặc quên hủy phiên phía máy chủ khi đăng xuất làm tăng nguy cơ chiếm đoạt phiên.",
        "mitigations": [
          "Bật đủ 3 thuộc tính HttpOnly, Secure và SameSite cho mọi cookie xác thực.",
          "Tái sinh mã phiên khi thay đổi trạng thái đăng nhập và hỗ trợ nút \"Đăng xuất tất cả thiết bị\"."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Web Security Lab → phần Kiểm tra cấu hình Cookie, bật/tắt từng cờ HttpOnly, Secure, SameSite và quan sát mức đánh giá bảo mật."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích sự khác nhau giữa lưu phiên trong HttpOnly Cookie so với lưu trong localStorage khi xảy ra lỗi XSS."
        },
        "incidentCase": "Phát hiện Cookie phiên thiếu cờ Secure và HttpOnly khi rà soát cấu hình → Cập nhật thiết lập phía máy chủ và buộc người dùng đăng nhập lại lấy phiên mới.",
        "quiz": [
          {
            "q": "Trong bài \"Cookie, Session và bảo mật phiên đăng nhập\", thuật ngữ \"HttpOnly Flag\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Cờ Cookie ngăn mã JavaScript trên trình duyệt truy cập giá trị Cookie",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"HttpOnly Flag\" mang nghĩa \"Cờ Cookie ngăn mã JavaScript trên trình duyệt truy cập giá trị Cookie\"."
          },
          {
            "q": "Thuật ngữ \"Secure Flag\" trong nội dung \"Cookie, Session và bảo mật phiên đăng nhập\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Cờ Cookie chỉ cho phép gửi Cookie qua kết nối HTTPS mã hóa",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Secure Flag\" là \"Cờ Cookie chỉ cho phép gửi Cookie qua kết nối HTTPS mã hóa\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Cookie, Session và bảo mật phiên đăng nhập\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Lưu phiên đăng nhập trong Cookie thiếu HttpOnly/Secure hoặc quên hủy phiên phía máy chủ khi đăng xuất làm tăng nguy cơ chiếm đoạt phiên.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Lưu phiên đăng nhập trong Cookie thiếu HttpOnly/Secure hoặc quên hủy phiên phía máy chủ khi đăng xuất làm tăng nguy cơ chiếm đoạt phiên.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Cookie, Session và bảo mật phiên đăng nhập\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Bật đủ 3 thuộc tính HttpOnly, Secure và SameSite cho mọi cookie xác thực."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Bật đủ 3 thuộc tính HttpOnly, Secure và SameSite cho mọi cookie xác thực.\"."
          },
          {
            "q": "Nội dung của bài \"Cookie, Session và bảo mật phiên đăng nhập\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Cookie, Session và bảo mật phiên đăng nhập\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Cookie, Session và bảo mật phiên đăng nhập\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP Session Management Cheat Sheet",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP Session Management Cheat Sheet."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Cookie, Session và bảo mật phiên đăng nhập\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Cookie, Session và bảo mật phiên đăng nhập\"?",
            "opts": [
              "Vì HTTP là giao thức không trạng thái (Stateless), ứng dụng web dùng Session ID lưu trong Cookie (hoặc Token) để nhận diện người dùng sau khi đăng nhập.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Vì HTTP là giao thức không trạng thái (Stateless), ứng dụng web dùng Session ID lưu trong Cookie (hoặc Token) để nhận diện người dùng sau khi đăng nhập."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Cookie, Session và bảo mật phiên đăng nhập\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "3 cờ bảo mật bắt buộc cho Session Cookie gồm: HttpOnly (chặn JavaScript đọc cookie, bảo vệ trước XSS), Secure (chỉ gửi cookie qua HTTPS) và SameSite=Lax hoặc Strict (chống gửi kèm cookie trái phép từ trang ngoài — phòng CSRF).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: 3 cờ bảo mật bắt buộc cho Session Cookie gồm: HttpOnly (chặn JavaScript đọc cookie, bảo vệ trước XSS), Secure (chỉ gửi cookie qua HTTPS) và SameSite=Lax hoặc Strict (chống gửi kèm cookie trái phép từ trang ngoài — phòng CSRF)."
          }
        ],
        "summary": "Bảo vệ Session Cookie với HttpOnly, Secure, SameSite và vòng đời hết hạn chặt chẽ là lớp giáp bảo vệ phiên đăng nhập người dùng.",
        "references": [
          "OWASP Session Management Cheat Sheet",
          "MDN Web Docs – Using HTTP Cookies"
        ]
      },
      {
        "id": 43,
        "title": "Bài 43. Nhận diện và phòng chống SQL Injection",
        "simId": "cy-sim-sqli-defense",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Nhận diện và phòng chống SQL Injection.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Nhận diện và phòng chống SQL Injection trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "SQL Injection (SQLi) xảy ra khi dữ liệu người dùng nhập vào bị ghép chuỗi trực tiếp vào câu lệnh SQL, khiến hệ quản trị cơ sở dữ liệu hiểu nhầm dữ liệu đó là một phần cú pháp lệnh SQL (thuộc nhóm A03 Injection — OWASP Top 10:2021).",
          "Biện pháp phòng chống triệt để và chuẩn mực nhất là sử dụng Truy vấn tham số hóa (Parameterized Queries / Prepared Statements): câu lệnh SQL được biên dịch tách biệt hoàn toàn với giá trị dữ liệu đầu vào.",
          "Kết hợp thêm phòng thủ chiều sâu: kiểm tra hợp lệ dữ liệu đầu vào (Allowlist Validation), dùng ORM an toàn, nguyên tắc đặc quyền tối thiểu cho tài khoản DB và không hiển thị thông báo lỗi SQL chi tiết ra trình duyệt."
        ],
        "glossary": [
          {
            "en": "SQL Injection (SQLi)",
            "vi": "Lỗ hổng chèn mã lệnh SQL khi ứng dụng ghép trực tiếp dữ liệu đầu vào vào truy vấn"
          },
          {
            "en": "Parameterized Query",
            "vi": "Truy vấn tham số hóa tách biệt cấu trúc lệnh SQL khỏi dữ liệu người dùng"
          },
          {
            "en": "Prepared Statement",
            "vi": "Câu lệnh SQL biên dịch sẵn nhận tham số an toàn, chống triệt để SQLi"
          },
          {
            "en": "Input Validation (Allowlist)",
            "vi": "Kiểm tra kiểu, độ dài và định dạng dữ liệu đầu vào theo danh sách cho phép"
          }
        ],
        "diagram": {
          "title": "So sánh Ghép chuỗi (Nguy hiểm) vs Tham số hóa (An toàn)",
          "nodes": [
            "Dữ liệu người dùng nhập",
            "❌ Ghép chuỗi → Lẫn mã lệnh & dữ liệu",
            "✅ Prepared Statement → Tách biệt tham số",
            "Truy vấn Cơ sở dữ liệu An toàn"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Thay vì ghép chuỗi không an toàn `\"SELECT * FROM students WHERE code = '\" + input + \"'\"`, lập trình viên viết chuẩn `\"SELECT id, full_name FROM students WHERE code = ?\"` và truyền `input` qua tham số riêng biệt.",
        "threatAnalysis": "Ghép chuỗi truy vấn trực tiếp từ biểu mẫu tìm kiếm hoặc đăng nhập có thể dẫn đến rò rỉ hoặc sai lệch toàn bộ dữ liệu trong bảng.",
        "mitigations": [
          "Bắt buộc 100% truy vấn cơ sở dữ liệu dùng Parameterized Queries / Prepared Statements.",
          "Kiểm tra định dạng đầu vào theo Allowlist, ẩn chi tiết lỗi SQL nội bộ và áp dụng đặc quyền tối thiểu cho tài khoản kết nối DB."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Web Security Lab → So sánh truy vấn ghép chuỗi và truy vấn tham số hóa với chuỗi kiểm thử mô phỏng an toàn."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thành thử thách sửa đoạn mã mẫu dễ bị SQLi sang Prepared Statement trong Cybersecurity Challenge."
        },
        "incidentCase": "Nhật ký Web/DB ghi nhận chuỗi truy vấn bất thường vào tham số tìm kiếm → Xác nhận đã dùng Prepared Statement chặn vô hiệu hóa, bổ sung kiểm tra đầu vào và luật WAF/Rate Limit.",
        "quiz": [
          {
            "q": "Trong bài \"Nhận diện và phòng chống SQL Injection\", thuật ngữ \"SQL Injection (SQLi)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Lỗ hổng chèn mã lệnh SQL khi ứng dụng ghép trực tiếp dữ liệu đầu vào vào truy vấn",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"SQL Injection (SQLi)\" mang nghĩa \"Lỗ hổng chèn mã lệnh SQL khi ứng dụng ghép trực tiếp dữ liệu đầu vào vào truy vấn\"."
          },
          {
            "q": "Thuật ngữ \"Parameterized Query\" trong nội dung \"Nhận diện và phòng chống SQL Injection\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Truy vấn tham số hóa tách biệt cấu trúc lệnh SQL khỏi dữ liệu người dùng",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Parameterized Query\" là \"Truy vấn tham số hóa tách biệt cấu trúc lệnh SQL khỏi dữ liệu người dùng\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Nhận diện và phòng chống SQL Injection\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Ghép chuỗi truy vấn trực tiếp từ biểu mẫu tìm kiếm hoặc đăng nhập có thể dẫn đến rò rỉ hoặc sai lệch toàn bộ dữ liệu trong bảng.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Ghép chuỗi truy vấn trực tiếp từ biểu mẫu tìm kiếm hoặc đăng nhập có thể dẫn đến rò rỉ hoặc sai lệch toàn bộ dữ liệu trong bảng.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Nhận diện và phòng chống SQL Injection\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Bắt buộc 100% truy vấn cơ sở dữ liệu dùng Parameterized Queries / Prepared Statements."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Bắt buộc 100% truy vấn cơ sở dữ liệu dùng Parameterized Queries / Prepared Statements.\"."
          },
          {
            "q": "Nội dung của bài \"Nhận diện và phòng chống SQL Injection\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Nhận diện và phòng chống SQL Injection\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Nhận diện và phòng chống SQL Injection\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP SQL Injection Prevention Cheat Sheet",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP SQL Injection Prevention Cheat Sheet."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Nhận diện và phòng chống SQL Injection\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Nhận diện và phòng chống SQL Injection\"?",
            "opts": [
              "SQL Injection (SQLi) xảy ra khi dữ liệu người dùng nhập vào bị ghép chuỗi trực tiếp vào câu lệnh SQL, khiến hệ quản trị cơ sở dữ liệu hiểu nhầm dữ liệu đó là một phần cú pháp lệnh SQL (thuộc nhóm A03 Injection — OWASP Top 10:2021).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: SQL Injection (SQLi) xảy ra khi dữ liệu người dùng nhập vào bị ghép chuỗi trực tiếp vào câu lệnh SQL, khiến hệ quản trị cơ sở dữ liệu hiểu nhầm dữ liệu đó là một phần cú pháp lệnh SQL (thuộc nhóm A03 Injection — OWASP Top 10:2021)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Nhận diện và phòng chống SQL Injection\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Biện pháp phòng chống triệt để và chuẩn mực nhất là sử dụng Truy vấn tham số hóa (Parameterized Queries / Prepared Statements): câu lệnh SQL được biên dịch tách biệt hoàn toàn với giá trị dữ liệu đầu vào.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Biện pháp phòng chống triệt để và chuẩn mực nhất là sử dụng Truy vấn tham số hóa (Parameterized Queries / Prepared Statements): câu lệnh SQL được biên dịch tách biệt hoàn toàn với giá trị dữ liệu đầu vào."
          }
        ],
        "summary": "Truy vấn tham số hóa (Prepared Statements) tách biệt mã lệnh và dữ liệu là lá chắn triệt để nhất chống SQL Injection.",
        "references": [
          "OWASP SQL Injection Prevention Cheat Sheet",
          "OWASP Top 10:2021 – A03 Injection"
        ]
      },
      {
        "id": 44,
        "title": "Bài 44. Nhận diện và phòng chống XSS, CSRF",
        "simId": "cy-sim-xss-csrf",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Nhận diện và phòng chống XSS, CSRF.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Nhận diện và phòng chống XSS, CSRF trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Cross-Site Scripting (XSS) xảy ra khi ứng dụng web hiển thị trực tiếp dữ liệu chưa được mã hóa đầu ra vào HTML (ví dụ dùng `innerHTML` với nội dung người dùng gửi), tạo nguy cơ chèn mã JavaScript ngoài ý muốn vào trình duyệt người xem.",
          "Phòng chống XSS triệt để dựa trên 3 lớp: (1) Mã hóa đầu ra theo ngữ cảnh (Output Encoding — đổi `<`, `>`, `&`, `\"`, `'` thành thực thể HTML an toàn) hoặc dùng `textContent`; (2) Thiết lập Content Security Policy (CSP) hạn chế nguồn script hợp lệ; (3) Gắn cờ `HttpOnly` cho Cookie phiên.",
          "Cross-Site Request Forgery (CSRF) xảy ra khi một trang ngoài lừa trình duyệt của người đang đăng nhập tự gửi yêu cầu thay đổi trạng thái (đổi email, xóa dữ liệu). Phòng chống CSRF bằng Anti-CSRF Token ngẫu nhiên theo phiên và thuộc tính Cookie `SameSite=Lax/Strict`."
        ],
        "glossary": [
          {
            "en": "XSS (Cross-Site Scripting)",
            "vi": "Lỗ hổng hiển thị dữ liệu chưa mã hóa cho phép chèn script ngoài ý muốn trên trình duyệt"
          },
          {
            "en": "Output Encoding",
            "vi": "Mã hóa ký tự đặc biệt HTML trước khi hiển thị để trình duyệt hiểu là văn bản thuần"
          },
          {
            "en": "CSP (Content Security Policy)",
            "vi": "Header bảo mật quy định rõ nguồn script/tài nguyên trình duyệt được phép nạp"
          },
          {
            "en": "CSRF Token",
            "vi": "Mã bí mật ngẫu nhiên gắn vào biểu mẫu để máy chủ xác minh yêu cầu xuất phát chính chủ"
          }
        ],
        "diagram": {
          "title": "Phòng thủ Chống XSS & CSRF trên Ứng dụng Web",
          "nodes": [
            "Dữ liệu người dùng",
            "Output Encoding (textContent / escapeHTML)",
            "CSP Header + HttpOnly Cookie",
            "CSRF Token + SameSite Cookie"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Khi hiển thị tên học sinh hoặc bình luận bài học, dùng `element.textContent = userName` hoặc hàm `escapeHtml(userName)` thay vì gán thẳng vào `innerHTML`.",
        "threatAnalysis": "Đưa trực tiếp dữ liệu người dùng vào `innerHTML` mà không escape và thiếu CSRF Token trên biểu mẫu thay đổi thông tin tài khoản.",
        "mitigations": [
          "Luôn dùng `textContent` hoặc Output Encoding chuẩn ngữ cảnh, không bao giờ dùng `eval` hay nối chuỗi thô vào `innerHTML`.",
          "Triển khai Content Security Policy (CSP), cờ Cookie `HttpOnly` + `SameSite` và xác minh Anti-CSRF Token ở mọi yêu cầu thay đổi trạng thái."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm trong Web Security Lab: nhập thẻ HTML mẫu vào ô bình luận và so sánh hiển thị khi bật Output Encoding + CSP + CSRF Token."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng chính sách Content-Security-Policy (CSP) và cấu hình CORS hợp lệ trong Web Security Lab."
        },
        "incidentCase": "Phát hiện một ô nhận xét trong ứng dụng nội bộ hiển thị thẻ HTML thô do dùng `innerHTML` → Chuyển ngay sang `textContent` / hàm escape chuẩn và bổ sung header CSP.",
        "quiz": [
          {
            "q": "Trong bài \"Nhận diện và phòng chống XSS, CSRF\", thuật ngữ \"XSS (Cross-Site Scripting)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Lỗ hổng hiển thị dữ liệu chưa mã hóa cho phép chèn script ngoài ý muốn trên trình duyệt",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"XSS (Cross-Site Scripting)\" mang nghĩa \"Lỗ hổng hiển thị dữ liệu chưa mã hóa cho phép chèn script ngoài ý muốn trên trình duyệt\"."
          },
          {
            "q": "Thuật ngữ \"Output Encoding\" trong nội dung \"Nhận diện và phòng chống XSS, CSRF\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Mã hóa ký tự đặc biệt HTML trước khi hiển thị để trình duyệt hiểu là văn bản thuần",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Output Encoding\" là \"Mã hóa ký tự đặc biệt HTML trước khi hiển thị để trình duyệt hiểu là văn bản thuần\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Nhận diện và phòng chống XSS, CSRF\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Đưa trực tiếp dữ liệu người dùng vào `innerHTML` mà không escape và thiếu CSRF Token trên biểu mẫu thay đổi thông tin tài khoản.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Đưa trực tiếp dữ liệu người dùng vào `innerHTML` mà không escape và thiếu CSRF Token trên biểu mẫu thay đổi thông tin tài khoản.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Nhận diện và phòng chống XSS, CSRF\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Luôn dùng `textContent` hoặc Output Encoding chuẩn ngữ cảnh, không bao giờ dùng `eval` hay nối chuỗi thô vào `innerHTML`."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Luôn dùng `textContent` hoặc Output Encoding chuẩn ngữ cảnh, không bao giờ dùng `eval` hay nối chuỗi thô vào `innerHTML`.\"."
          },
          {
            "q": "Nội dung của bài \"Nhận diện và phòng chống XSS, CSRF\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Nhận diện và phòng chống XSS, CSRF\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Nhận diện và phòng chống XSS, CSRF\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP Cross Site Scripting Prevention Cheat Sheet",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP Cross Site Scripting Prevention Cheat Sheet."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Nhận diện và phòng chống XSS, CSRF\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Nhận diện và phòng chống XSS, CSRF\"?",
            "opts": [
              "Cross-Site Scripting (XSS) xảy ra khi ứng dụng web hiển thị trực tiếp dữ liệu chưa được mã hóa đầu ra vào HTML (ví dụ dùng `innerHTML` với nội dung người dùng gửi), tạo nguy cơ chèn mã JavaScript ngoài ý muốn vào trình duyệt người xem.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Cross-Site Scripting (XSS) xảy ra khi ứng dụng web hiển thị trực tiếp dữ liệu chưa được mã hóa đầu ra vào HTML (ví dụ dùng `innerHTML` với nội dung người dùng gửi), tạo nguy cơ chèn mã JavaScript ngoài ý muốn vào trình duyệt người xem."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Nhận diện và phòng chống XSS, CSRF\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Phòng chống XSS triệt để dựa trên 3 lớp: (1) Mã hóa đầu ra theo ngữ cảnh (Output Encoding — đổi `<`, `>`, `&`, `\"`, `'` thành thực thể HTML an toàn) hoặc dùng `textContent`; (2) Thiết lập Content Security Policy (CSP) hạn chế nguồn script hợp lệ; (3) Gắn cờ `HttpOnly` cho Cookie phiên.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Phòng chống XSS triệt để dựa trên 3 lớp: (1) Mã hóa đầu ra theo ngữ cảnh (Output Encoding — đổi `<`, `>`, `&`, `\"`, `'` thành thực thể HTML an toàn) hoặc dùng `textContent`; (2) Thiết lập Content Security Policy (CSP) hạn chế nguồn script hợp lệ; (3) Gắn cờ `HttpOnly` cho Cookie phiên."
          }
        ],
        "summary": "Output Encoding + CSP ngăn chặn XSS; CSRF Token + SameSite Cookie ngăn chặn CSRF — bảo vệ vững chắc trình duyệt và phiên người dùng.",
        "references": [
          "OWASP Cross Site Scripting Prevention Cheat Sheet",
          "OWASP Cross-Site Request Forgery Prevention Cheat Sheet"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 11 – CHƯƠNG 11. BẢO MẬT WEBSITE VÀ ỨNG DỤNG WEB",
      "questions": [
        {
          "q": "[Chương 11 — Bài 41. HTTP, HTTPS và TLS] Trong bài \"HTTP, HTTPS và TLS\", thuật ngữ \"TLS 1.3\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Giao thức bảo mật tầng vận chuyển mới nhất mã hóa đường truyền web nhanh và an toàn",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"TLS 1.3\" mang nghĩa \"Giao thức bảo mật tầng vận chuyển mới nhất mã hóa đường truyền web nhanh và an toàn\"."
        },
        {
          "q": "[Chương 11 — Bài 42. Cookie, Session và bảo mật phiên đăng nhập] Trong bài \"Cookie, Session và bảo mật phiên đăng nhập\", thuật ngữ \"HttpOnly Flag\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Cờ Cookie ngăn mã JavaScript trên trình duyệt truy cập giá trị Cookie",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"HttpOnly Flag\" mang nghĩa \"Cờ Cookie ngăn mã JavaScript trên trình duyệt truy cập giá trị Cookie\"."
        },
        {
          "q": "[Chương 11 — Bài 43. Nhận diện và phòng chống SQL Injection] Trong bài \"Nhận diện và phòng chống SQL Injection\", thuật ngữ \"SQL Injection (SQLi)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Lỗ hổng chèn mã lệnh SQL khi ứng dụng ghép trực tiếp dữ liệu đầu vào vào truy vấn",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"SQL Injection (SQLi)\" mang nghĩa \"Lỗ hổng chèn mã lệnh SQL khi ứng dụng ghép trực tiếp dữ liệu đầu vào vào truy vấn\"."
        },
        {
          "q": "[Chương 11 — Bài 44. Nhận diện và phòng chống XSS, CSRF] Trong bài \"Nhận diện và phòng chống XSS, CSRF\", thuật ngữ \"XSS (Cross-Site Scripting)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Lỗ hổng hiển thị dữ liệu chưa mã hóa cho phép chèn script ngoài ý muốn trên trình duyệt",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"XSS (Cross-Site Scripting)\" mang nghĩa \"Lỗ hổng hiển thị dữ liệu chưa mã hóa cho phép chèn script ngoài ý muốn trên trình duyệt\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 11 (CHƯƠNG 11. BẢO MẬT WEBSITE VÀ ỨNG DỤNG WEB), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 11. BẢO MẬT WEBSITE VÀ ỨNG DỤNG WEB.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 11 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 12,
    "title": "CHƯƠNG 12. BẢO MẬT CƠ SỞ DỮ LIỆU",
    "desc": "Phân quyền DB, tham số hóa & kiểm tra đầu vào, mã hóa/sao lưu dữ liệu và bảo mật PostgreSQL/MySQL/Supabase.",
    "lessons": [
      {
        "id": 45,
        "title": "Bài 45. Phân quyền truy cập cơ sở dữ liệu",
        "simId": "cy-sim-rbac",
        "labModule": "db_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Phân quyền truy cập cơ sở dữ liệu.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Phân quyền truy cập cơ sở dữ liệu trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Cơ sở dữ liệu (Database) là nơi tập trung dữ liệu quý giá nhất của tổ chức. Bảo mật DB bắt đầu từ việc không bao giờ dùng tài khoản siêu quản trị (`sa`, `root`, `postgres`) cho kết nối ứng dụng.",
          "Cần tạo tài khoản riêng theo từng ứng dụng/vai trò và cấp đúng quyền tối thiểu ở mức bảng/cột (ví dụ `GRANT SELECT, INSERT, UPDATE ON grades TO app_teacher;`), thu hồi ngay quyền thừa bằng `REVOKE`.",
          "Kết hợp cô lập mạng (Database Server chỉ lắng nghe trong VLAN nội bộ, không mở cổng 3306/5432 ra Internet) để bảo vệ kép."
        ],
        "glossary": [
          {
            "en": "Database Role / Privilege",
            "vi": "Vai trò và tập quyền cụ thể (SELECT, INSERT, UPDATE, DELETE) trên đối tượng DB"
          },
          {
            "en": "GRANT / REVOKE",
            "vi": "Câu lệnh SQL cấp phát hoặc thu hồi quyền truy cập cho tài khoản/nhóm"
          },
          {
            "en": "Over-Privileged Account",
            "vi": "Tài khoản cơ sở dữ liệu được cấp quyền vượt quá nhu cầu nghiệp vụ"
          },
          {
            "en": "Database Auditing",
            "vi": "Ghi nhật ký các truy vấn nhạy cảm và thay đổi cấu trúc/quyền trên DB"
          }
        ],
        "diagram": {
          "title": "Phân tách Tài khoản Cơ sở dữ liệu theo Vai trò",
          "nodes": [
            "DB Admin (Chỉ quản trị cấu trúc)",
            "App Read-Write (SELECT/INSERT/UPDATE)",
            "Reporting Read-Only (Chỉ SELECT)",
            "Kiểm toán Nhật ký DB"
          ]
        },
        "visualGuide": "Mở phân hệ \"db_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Hệ thống báo cáo thống kê học tập chỉ kết nối bằng tài khoản `report_ro` có duy nhất quyền `SELECT` trên các khung nhìn (View) tổng hợp, không thấy bảng thông tin nhạy cảm.",
        "threatAnalysis": "Cấp quyền `ALL PRIVILEGES` cho tài khoản ứng dụng web hoặc mở cổng cơ sở dữ liệu công khai ra Internet.",
        "mitigations": [
          "Tách biệt rõ tài khoản quản trị (DDL) và tài khoản ứng dụng (DML giới hạn theo từng bảng).",
          "Định kỳ kiểm toán danh sách quyền trên DB để phát hiện và thu hồi quyền quá rộng."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Database Security Lab (mô phỏng cô lập), tạo tài khoản mới và phân quyền SELECT/INSERT/UPDATE hợp lý theo nguyên tắc đặc quyền tối thiểu."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Chạy công cụ kiểm tra cấu hình quyền quá rộng trong Database Security Lab và khắc phục tất cả cảnh báo về mức An toàn."
        },
        "incidentCase": "Báo cáo kiểm toán phát hiện tài khoản ứng dụng web có quyền `DROP TABLE` → Dùng lệnh `REVOKE` hạ về đúng quyền `SELECT, INSERT, UPDATE` trên các bảng nghiệp vụ.",
        "quiz": [
          {
            "q": "Trong bài \"Phân quyền truy cập cơ sở dữ liệu\", thuật ngữ \"Database Role / Privilege\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Vai trò và tập quyền cụ thể (SELECT, INSERT, UPDATE, DELETE) trên đối tượng DB",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Database Role / Privilege\" mang nghĩa \"Vai trò và tập quyền cụ thể (SELECT, INSERT, UPDATE, DELETE) trên đối tượng DB\"."
          },
          {
            "q": "Thuật ngữ \"GRANT / REVOKE\" trong nội dung \"Phân quyền truy cập cơ sở dữ liệu\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Câu lệnh SQL cấp phát hoặc thu hồi quyền truy cập cho tài khoản/nhóm",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"GRANT / REVOKE\" là \"Câu lệnh SQL cấp phát hoặc thu hồi quyền truy cập cho tài khoản/nhóm\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Phân quyền truy cập cơ sở dữ liệu\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Cấp quyền `ALL PRIVILEGES` cho tài khoản ứng dụng web hoặc mở cổng cơ sở dữ liệu công khai ra Internet.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Cấp quyền `ALL PRIVILEGES` cho tài khoản ứng dụng web hoặc mở cổng cơ sở dữ liệu công khai ra Internet.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Phân quyền truy cập cơ sở dữ liệu\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Tách biệt rõ tài khoản quản trị (DDL) và tài khoản ứng dụng (DML giới hạn theo từng bảng)."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Tách biệt rõ tài khoản quản trị (DDL) và tài khoản ứng dụng (DML giới hạn theo từng bảng).\"."
          },
          {
            "q": "Nội dung của bài \"Phân quyền truy cập cơ sở dữ liệu\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Phân quyền truy cập cơ sở dữ liệu\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Phân quyền truy cập cơ sở dữ liệu\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "CIS PostgreSQL & MySQL Benchmarks",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: CIS PostgreSQL & MySQL Benchmarks."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Phân quyền truy cập cơ sở dữ liệu\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Phân quyền truy cập cơ sở dữ liệu\"?",
            "opts": [
              "Cơ sở dữ liệu (Database) là nơi tập trung dữ liệu quý giá nhất của tổ chức. Bảo mật DB bắt đầu từ việc không bao giờ dùng tài khoản siêu quản trị (`sa`, `root`, `postgres`) cho kết nối ứng dụng.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Cơ sở dữ liệu (Database) là nơi tập trung dữ liệu quý giá nhất của tổ chức. Bảo mật DB bắt đầu từ việc không bao giờ dùng tài khoản siêu quản trị (`sa`, `root`, `postgres`) cho kết nối ứng dụng."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Phân quyền truy cập cơ sở dữ liệu\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Cần tạo tài khoản riêng theo từng ứng dụng/vai trò và cấp đúng quyền tối thiểu ở mức bảng/cột (ví dụ `GRANT SELECT, INSERT, UPDATE ON grades TO app_teacher;`), thu hồi ngay quyền thừa bằng `REVOKE`.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Cần tạo tài khoản riêng theo từng ứng dụng/vai trò và cấp đúng quyền tối thiểu ở mức bảng/cột (ví dụ `GRANT SELECT, INSERT, UPDATE ON grades TO app_teacher;`), thu hồi ngay quyền thừa bằng `REVOKE`."
          }
        ],
        "summary": "Phân quyền chặt chẽ bằng GRANT/REVOKE theo nguyên tắc đặc quyền tối thiểu và cô lập mạng là lớp bảo vệ cốt lõi của cơ sở dữ liệu.",
        "references": [
          "CIS PostgreSQL & MySQL Benchmarks",
          "OWASP Database Security Cheat Sheet"
        ]
      },
      {
        "id": 46,
        "title": "Bài 46. Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào",
        "simId": "cy-sim-sqli-defense",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Kiểm tra dữ liệu đầu vào (Input Validation) theo mô hình Allowlist (chỉ chấp nhận đúng kiểu dữ liệu, khoảng giá trị, độ dài và định dạng hợp lệ — ví dụ mã học sinh chỉ gồm chữ và số 6–12 ký tự) phải thực hiện ở phía máy chủ ngay cả khi đã kiểm tra ở trình duyệt.",
          "Khi tương tác với cơ sở dữ liệu, mọi giá trị biến đều phải truyền qua Truy vấn tham số hóa (Prepared Statements / Stored Procedures an toàn), đồng thời giới hạn kích thước trả về (Pagination/LIMIT) để chống truy vấn làm quá tải DB.",
          "Với các thành phần không thể tham số hóa trực tiếp như tên cột sắp xếp (`ORDER BY`), phải ánh xạ qua một danh sách cố định được phép (Static Allowlist Map) phía máy chủ."
        ],
        "glossary": [
          {
            "en": "Server-Side Validation",
            "vi": "Kiểm tra hợp lệ dữ liệu tại máy chủ — không thể bị bỏ qua từ trình duyệt"
          },
          {
            "en": "Allowlist Mapping",
            "vi": "Ánh xạ đầu vào tới danh sách giá trị cố định hợp lệ (ví dụ tên cột sắp xếp)"
          },
          {
            "en": "Schema Validation",
            "vi": "Xác thực cấu trúc JSON/dữ liệu theo lược đồ chặt chẽ trước khi xử lý"
          },
          {
            "en": "Query Timeout / Limit",
            "vi": "Giới hạn thời gian chạy và số dòng trả về để bảo vệ hiệu năng DB"
          }
        ],
        "diagram": {
          "title": "Chuỗi Xác thực Dữ liệu An toàn vào Cơ sở dữ liệu",
          "nodes": [
            "Yêu cầu từ Client",
            "Server-Side Allowlist Validation",
            "Prepared Statement ($1, $2)",
            "DB thực thi an toàn + LIMIT"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "API lọc danh sách lớp học kiểm tra `grade` phải thuộc `{10, 11, 12}` và `sort` ánh xạ từ bảng cố định `{ name: \"full_name\", score: \"avg_score\" }` trước khi truy vấn.",
        "threatAnalysis": "Tin tưởng dữ liệu gửi từ trình duyệt hoặc cho phép truyền trực tiếp tên bảng/tên cột do người dùng nhập vào câu lệnh SQL.",
        "mitigations": [
          "Kết hợp 3 lớp: Schema/Allowlist Validation phía máy chủ + Prepared Statements + Giới hạn số dòng trả về.",
          "Ghi nhận cảnh báo khi xuất hiện nhiều yêu cầu đầu vào sai định dạng liên tiếp."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm công cụ Kiểm tra dữ liệu đầu vào & Truy vấn tham số hóa trong Web Security Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Viết quy tắc Allowlist cho 4 trường dữ liệu học sinh (mã số, email, lớp, điểm 0–10) và kiểm chứng bằng các mẫu đầu vào biên."
        },
        "incidentCase": "Một truy vấn tìm kiếm không có LIMIT gây treo DB khi người dùng gửi chuỗi rỗng → Bổ sung kiểm tra độ dài tối thiểu và phân trang `LIMIT 50`.",
        "quiz": [
          {
            "q": "Trong bài \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\", thuật ngữ \"Server-Side Validation\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Kiểm tra hợp lệ dữ liệu tại máy chủ — không thể bị bỏ qua từ trình duyệt",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Server-Side Validation\" mang nghĩa \"Kiểm tra hợp lệ dữ liệu tại máy chủ — không thể bị bỏ qua từ trình duyệt\"."
          },
          {
            "q": "Thuật ngữ \"Allowlist Mapping\" trong nội dung \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Ánh xạ đầu vào tới danh sách giá trị cố định hợp lệ (ví dụ tên cột sắp xếp)",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Allowlist Mapping\" là \"Ánh xạ đầu vào tới danh sách giá trị cố định hợp lệ (ví dụ tên cột sắp xếp)\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Tin tưởng dữ liệu gửi từ trình duyệt hoặc cho phép truyền trực tiếp tên bảng/tên cột do người dùng nhập vào câu lệnh SQL.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Tin tưởng dữ liệu gửi từ trình duyệt hoặc cho phép truyền trực tiếp tên bảng/tên cột do người dùng nhập vào câu lệnh SQL.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Kết hợp 3 lớp: Schema/Allowlist Validation phía máy chủ + Prepared Statements + Giới hạn số dòng trả về."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Kết hợp 3 lớp: Schema/Allowlist Validation phía máy chủ + Prepared Statements + Giới hạn số dòng trả về.\"."
          },
          {
            "q": "Nội dung của bài \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP Input Validation Cheat Sheet",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP Input Validation Cheat Sheet."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\"?",
            "opts": [
              "Kiểm tra dữ liệu đầu vào (Input Validation) theo mô hình Allowlist (chỉ chấp nhận đúng kiểu dữ liệu, khoảng giá trị, độ dài và định dạng hợp lệ — ví dụ mã học sinh chỉ gồm chữ và số 6–12 ký tự) phải thực hiện ở phía máy chủ ngay cả khi đã kiểm tra ở trình duyệt.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Kiểm tra dữ liệu đầu vào (Input Validation) theo mô hình Allowlist (chỉ chấp nhận đúng kiểu dữ liệu, khoảng giá trị, độ dài và định dạng hợp lệ — ví dụ mã học sinh chỉ gồm chữ và số 6–12 ký tự) phải thực hiện ở phía máy chủ ngay cả khi đã kiểm tra ở trình duyệt."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Khi tương tác với cơ sở dữ liệu, mọi giá trị biến đều phải truyền qua Truy vấn tham số hóa (Prepared Statements / Stored Procedures an toàn), đồng thời giới hạn kích thước trả về (Pagination/LIMIT) để chống truy vấn làm quá tải DB.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Khi tương tác với cơ sở dữ liệu, mọi giá trị biến đều phải truyền qua Truy vấn tham số hóa (Prepared Statements / Stored Procedures an toàn), đồng thời giới hạn kích thước trả về (Pagination/LIMIT) để chống truy vấn làm quá tải DB."
          }
        ],
        "summary": "Kết hợp Allowlist Validation phía máy chủ với Truy vấn tham số hóa bảo vệ toàn vẹn và hiệu năng của cơ sở dữ liệu.",
        "references": [
          "OWASP Input Validation Cheat Sheet",
          "OWASP Query Parameterization Cheat Sheet"
        ]
      },
      {
        "id": 47,
        "title": "Bài 47. Mã hóa, sao lưu và bảo vệ dữ liệu",
        "simId": "cy-sim-backup",
        "labModule": "db_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Mã hóa, sao lưu và bảo vệ dữ liệu.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Mã hóa, sao lưu và bảo vệ dữ liệu trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Bảo vệ dữ liệu toàn diện cần bao phủ cả 3 trạng thái: Data in Transit (mã hóa đường truyền bằng TLS khi ứng dụng kết nối DB), Data at Rest (mã hóa đĩa/TDE và bản sao lưu bằng AES-256) và Data in Use (kiểm soát quyền và ẩn/mask dữ liệu nhạy cảm trên môi trường thử nghiệm).",
          "Sao lưu cơ sở dữ liệu cần tuân thủ chiến lược 3-2-1, mã hóa bản sao lưu, tách khóa giải mã khỏi tệp sao lưu và quan trọng nhất là kiểm thử phục hồi định kỳ (một bản sao lưu chưa từng thử khôi phục không thể coi là an toàn).",
          "Dữ liệu cá nhân nhạy cảm không bao giờ được sao chép nguyên bản sang môi trường phát triển/kiểm thử — phải dùng dữ liệu giả lập (Synthetic Data) hoặc ẩn danh hóa."
        ],
        "glossary": [
          {
            "en": "Data at Rest / in Transit",
            "vi": "Dữ liệu đang lưu trữ trên đĩa và dữ liệu đang truyền trên mạng"
          },
          {
            "en": "TDE (Transparent Data Encryption)",
            "vi": "Mã hóa trong suốt tệp dữ liệu và tệp sao lưu ở cấp cơ sở dữ liệu"
          },
          {
            "en": "Data Masking",
            "vi": "Che giấu một phần thông tin nhạy cảm (ví dụ chỉ hiện 4 số cuối)"
          },
          {
            "en": "Point-in-Time Recovery (PITR)",
            "vi": "Khôi phục cơ sở dữ liệu về đúng thời điểm trước khi xảy ra sự cố"
          }
        ],
        "diagram": {
          "title": "Bảo vệ Dữ liệu theo 3 Trạng thái",
          "nodes": [
            "In Transit (TLS 1.3)",
            "At Rest (AES-256 / TDE)",
            "Backup 3-2-1 Mã hóa",
            "Diễn tập Phục hồi (PITR)"
          ]
        },
        "visualGuide": "Mở phân hệ \"db_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Hệ thống DB trường học bật mã hóa ổ đĩa, bật TLS cho kết nối DB, sao lưu tự động mã hóa lúc 02:00 sáng hàng ngày và kiểm thử phục hồi mỗi tháng trên máy chủ tách biệt.",
        "threatAnalysis": "Lưu bản sao lưu DB dạng tệp `.sql` không mã hóa trên thư mục công cộng hoặc không kiểm tra bản sao lưu cho đến khi xảy ra sự cố mất dữ liệu.",
        "mitigations": [
          "Mã hóa toàn bộ bản sao lưu DB, kiểm soát chặt quyền truy cập kho lưu trữ Backup và bật PITR.",
          "Sử dụng hoàn toàn dữ liệu giả lập trong môi trường học tập và phát triển."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thực hiện quy trình Sao lưu & Phục hồi dữ liệu mẫu trong Database Security Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Tính toán chỉ số RPO và RTO cho hệ thống DB quản lý học tập khi kết hợp Full Backup hàng tuần và WAL/Incremental hàng giờ."
        },
        "incidentCase": "Một câu lệnh cập nhật nhầm làm sai lệch điểm cả khối → Khôi phục bản sao lưu PITR về thời điểm 5 phút trước khi chạy nhầm lệnh trên cơ sở dữ liệu mô phỏng.",
        "quiz": [
          {
            "q": "Trong bài \"Mã hóa, sao lưu và bảo vệ dữ liệu\", thuật ngữ \"Data at Rest / in Transit\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Dữ liệu đang lưu trữ trên đĩa và dữ liệu đang truyền trên mạng",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Data at Rest / in Transit\" mang nghĩa \"Dữ liệu đang lưu trữ trên đĩa và dữ liệu đang truyền trên mạng\"."
          },
          {
            "q": "Thuật ngữ \"TDE (Transparent Data Encryption)\" trong nội dung \"Mã hóa, sao lưu và bảo vệ dữ liệu\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Mã hóa trong suốt tệp dữ liệu và tệp sao lưu ở cấp cơ sở dữ liệu",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"TDE (Transparent Data Encryption)\" là \"Mã hóa trong suốt tệp dữ liệu và tệp sao lưu ở cấp cơ sở dữ liệu\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Mã hóa, sao lưu và bảo vệ dữ liệu\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Lưu bản sao lưu DB dạng tệp `.sql` không mã hóa trên thư mục công cộng hoặc không kiểm tra bản sao lưu cho đến khi xảy ra sự cố mất dữ liệu.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Lưu bản sao lưu DB dạng tệp `.sql` không mã hóa trên thư mục công cộng hoặc không kiểm tra bản sao lưu cho đến khi xảy ra sự cố mất dữ liệu.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Mã hóa, sao lưu và bảo vệ dữ liệu\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Mã hóa toàn bộ bản sao lưu DB, kiểm soát chặt quyền truy cập kho lưu trữ Backup và bật PITR."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Mã hóa toàn bộ bản sao lưu DB, kiểm soát chặt quyền truy cập kho lưu trữ Backup và bật PITR.\"."
          },
          {
            "q": "Nội dung của bài \"Mã hóa, sao lưu và bảo vệ dữ liệu\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Mã hóa, sao lưu và bảo vệ dữ liệu\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Mã hóa, sao lưu và bảo vệ dữ liệu\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-111 (Guide to Storage Encryption Technologies)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-111 (Guide to Storage Encryption Technologies)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Mã hóa, sao lưu và bảo vệ dữ liệu\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Mã hóa, sao lưu và bảo vệ dữ liệu\"?",
            "opts": [
              "Bảo vệ dữ liệu toàn diện cần bao phủ cả 3 trạng thái: Data in Transit (mã hóa đường truyền bằng TLS khi ứng dụng kết nối DB), Data at Rest (mã hóa đĩa/TDE và bản sao lưu bằng AES-256) và Data in Use (kiểm soát quyền và ẩn/mask dữ liệu nhạy cảm trên môi trường thử nghiệm).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Bảo vệ dữ liệu toàn diện cần bao phủ cả 3 trạng thái: Data in Transit (mã hóa đường truyền bằng TLS khi ứng dụng kết nối DB), Data at Rest (mã hóa đĩa/TDE và bản sao lưu bằng AES-256) và Data in Use (kiểm soát quyền và ẩn/mask dữ liệu nhạy cảm trên môi trường thử nghiệm)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Mã hóa, sao lưu và bảo vệ dữ liệu\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Sao lưu cơ sở dữ liệu cần tuân thủ chiến lược 3-2-1, mã hóa bản sao lưu, tách khóa giải mã khỏi tệp sao lưu và quan trọng nhất là kiểm thử phục hồi định kỳ (một bản sao lưu chưa từng thử khôi phục không thể coi là an toàn).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Sao lưu cơ sở dữ liệu cần tuân thủ chiến lược 3-2-1, mã hóa bản sao lưu, tách khóa giải mã khỏi tệp sao lưu và quan trọng nhất là kiểm thử phục hồi định kỳ (một bản sao lưu chưa từng thử khôi phục không thể coi là an toàn)."
          }
        ],
        "summary": "Mã hóa đường truyền, mã hóa lưu trữ và sao lưu 3-2-1 có diễn tập phục hồi bảo đảm dữ liệu luôn bí mật, toàn vẹn và không bao giờ mất trắng.",
        "references": [
          "NIST SP 800-111 (Guide to Storage Encryption Technologies)",
          "CIS Controls v8 – Control 3 & 11"
        ]
      },
      {
        "id": 48,
        "title": "Bài 48. Bảo mật PostgreSQL, MySQL và Supabase",
        "simId": "cy-sim-rls",
        "labModule": "db_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Bảo mật PostgreSQL, MySQL và Supabase.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Bảo mật PostgreSQL, MySQL và Supabase trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Trên PostgreSQL và MySQL, gia cố chuẩn gồm: chỉ lắng nghe nội bộ (`listen_addresses`/`bind-address`), bắt buộc TLS, vô hiệu hóa tài khoản mẫu không dùng và kiểm soát tệp `pg_hba.conf` bằng cơ chế xác thực `scram-sha-256`.",
          "Với các nền tảng BaaS dựa trên PostgreSQL như Supabase, **Row Level Security (RLS)** là tuyến phòng thủ cốt lõi: bật RLS trên mọi bảng công khai và viết chính sách rõ ràng (ví dụ `auth.uid() = user_id`) để mỗi người dùng chỉ truy cập đúng hàng dữ liệu thuộc về mình.",
          "Phân biệt tuyệt đối `anon key` (khóa công khai chỉ hoạt động trong khuôn khổ chính sách RLS) với `service_role key` (khóa bỏ qua RLS — TUYỆT ĐỐI KHÔNG BAO GIỜ đặt trong mã HTML/JS phía trình duyệt, chỉ dùng ở máy chủ/Edge Function an toàn)."
        ],
        "glossary": [
          {
            "en": "Row Level Security (RLS)",
            "vi": "Chính sách bảo mật cấp dòng trong PostgreSQL giới hạn hàng dữ liệu từng người dùng được thấy"
          },
          {
            "en": "Service Role Key",
            "vi": "Khóa đặc quyền máy chủ bỏ qua RLS — cấm tuyệt đối đưa lên frontend"
          },
          {
            "en": "pg_hba.conf / scram-sha-256",
            "vi": "Tệp kiểm soát kết nối và chuẩn xác thực mật khẩu mạnh của PostgreSQL"
          },
          {
            "en": "Edge Function / Backend Proxy",
            "vi": "Lớp xử lý phía máy chủ bảo vệ bí mật và kiểm tra logic nghiệp vụ"
          }
        ],
        "diagram": {
          "title": "Cơ chế Bảo mật Row Level Security (RLS)",
          "nodes": [
            "Người dùng đăng nhập (JWT auth.uid)",
            "Truy vấn bảng qua API",
            "PostgreSQL RLS Policy lọc đúng hàng",
            "Chỉ trả dữ liệu chính chủ"
          ]
        },
        "visualGuide": "Mở phân hệ \"db_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trong ứng dụng học tập giả lập: bật RLS trên bảng `submissions` với điều kiện `student_id = auth.uid()` giúp học sinh A chỉ xem được bài làm của chính mình.",
        "threatAnalysis": "Quên bật RLS trên bảng chứa thông tin cá nhân hoặc nhúng `service_role` key vào tệp JavaScript trình duyệt làm lộ toàn bộ cơ sở dữ liệu.",
        "mitigations": [
          "Bật RLS trên 100% bảng nghiệp vụ và kiểm thử chính sách RLS cho từng vai trò (Student, Teacher, Admin) trên môi trường mô phỏng riêng.",
          "Giữ mọi khóa đặc quyền (`service_role`, API key AI) tuyệt đối ở phía máy chủ / Edge Function."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm mô phỏng Row Level Security (RLS) trong Database Security Lab (mô phỏng cô lập, không kết nối Supabase thật) với 3 vai trò khác nhau."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Đánh giá toàn diện mục Bảo mật CSDL & RLS trong dự án Website giáo dục giả lập để đạt điểm an toàn tối đa."
        },
        "incidentCase": "Phát hiện một bảng dữ liệu mới tạo trên môi trường mẫu chưa bật RLS → Bật ngay `ENABLE ROW LEVEL SECURITY` và thiết lập policy kiểm tra chủ sở hữu.",
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật PostgreSQL, MySQL và Supabase\", thuật ngữ \"Row Level Security (RLS)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Chính sách bảo mật cấp dòng trong PostgreSQL giới hạn hàng dữ liệu từng người dùng được thấy",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Row Level Security (RLS)\" mang nghĩa \"Chính sách bảo mật cấp dòng trong PostgreSQL giới hạn hàng dữ liệu từng người dùng được thấy\"."
          },
          {
            "q": "Thuật ngữ \"Service Role Key\" trong nội dung \"Bảo mật PostgreSQL, MySQL và Supabase\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Khóa đặc quyền máy chủ bỏ qua RLS — cấm tuyệt đối đưa lên frontend",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Service Role Key\" là \"Khóa đặc quyền máy chủ bỏ qua RLS — cấm tuyệt đối đưa lên frontend\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Bảo mật PostgreSQL, MySQL và Supabase\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Quên bật RLS trên bảng chứa thông tin cá nhân hoặc nhúng `service_role` key vào tệp JavaScript trình duyệt làm lộ toàn bộ cơ sở dữ liệu.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Quên bật RLS trên bảng chứa thông tin cá nhân hoặc nhúng `service_role` key vào tệp JavaScript trình duyệt làm lộ toàn bộ cơ sở dữ liệu.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Bảo mật PostgreSQL, MySQL và Supabase\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Bật RLS trên 100% bảng nghiệp vụ và kiểm thử chính sách RLS cho từng vai trò (Student, Teacher, Admin) trên môi trường mô phỏng riêng."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Bật RLS trên 100% bảng nghiệp vụ và kiểm thử chính sách RLS cho từng vai trò (Student, Teacher, Admin) trên môi trường mô phỏng riêng.\"."
          },
          {
            "q": "Nội dung của bài \"Bảo mật PostgreSQL, MySQL và Supabase\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Bảo mật PostgreSQL, MySQL và Supabase\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Bảo mật PostgreSQL, MySQL và Supabase\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "PostgreSQL Official Documentation – Row Security Policies",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: PostgreSQL Official Documentation – Row Security Policies."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Bảo mật PostgreSQL, MySQL và Supabase\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Bảo mật PostgreSQL, MySQL và Supabase\"?",
            "opts": [
              "Trên PostgreSQL và MySQL, gia cố chuẩn gồm: chỉ lắng nghe nội bộ (`listen_addresses`/`bind-address`), bắt buộc TLS, vô hiệu hóa tài khoản mẫu không dùng và kiểm soát tệp `pg_hba.conf` bằng cơ chế xác thực `scram-sha-256`.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Trên PostgreSQL và MySQL, gia cố chuẩn gồm: chỉ lắng nghe nội bộ (`listen_addresses`/`bind-address`), bắt buộc TLS, vô hiệu hóa tài khoản mẫu không dùng và kiểm soát tệp `pg_hba.conf` bằng cơ chế xác thực `scram-sha-256`."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Bảo mật PostgreSQL, MySQL và Supabase\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Với các nền tảng BaaS dựa trên PostgreSQL như Supabase, **Row Level Security (RLS)** là tuyến phòng thủ cốt lõi: bật RLS trên mọi bảng công khai và viết chính sách rõ ràng (ví dụ `auth.uid() = user_id`) để mỗi người dùng chỉ truy cập đúng hàng dữ liệu thuộc về mình.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Với các nền tảng BaaS dựa trên PostgreSQL như Supabase, **Row Level Security (RLS)** là tuyến phòng thủ cốt lõi: bật RLS trên mọi bảng công khai và viết chính sách rõ ràng (ví dụ `auth.uid() = user_id`) để mỗi người dùng chỉ truy cập đúng hàng dữ liệu thuộc về mình."
          }
        ],
        "summary": "Bảo mật PostgreSQL, MySQL và Supabase dựa trên RLS cấp dòng, xác thực mạnh và tuyệt đối không lộ khóa đặc quyền phía trình duyệt.",
        "references": [
          "PostgreSQL Official Documentation – Row Security Policies",
          "Supabase Security & RLS Best Practices"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 12 – CHƯƠNG 12. BẢO MẬT CƠ SỞ DỮ LIỆU",
      "questions": [
        {
          "q": "[Chương 12 — Bài 45. Phân quyền truy cập cơ sở dữ liệu] Trong bài \"Phân quyền truy cập cơ sở dữ liệu\", thuật ngữ \"Database Role / Privilege\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Vai trò và tập quyền cụ thể (SELECT, INSERT, UPDATE, DELETE) trên đối tượng DB",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Database Role / Privilege\" mang nghĩa \"Vai trò và tập quyền cụ thể (SELECT, INSERT, UPDATE, DELETE) trên đối tượng DB\"."
        },
        {
          "q": "[Chương 12 — Bài 46. Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào] Trong bài \"Truy vấn tham số hóa và kiểm tra dữ liệu đầu vào\", thuật ngữ \"Server-Side Validation\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Kiểm tra hợp lệ dữ liệu tại máy chủ — không thể bị bỏ qua từ trình duyệt",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Server-Side Validation\" mang nghĩa \"Kiểm tra hợp lệ dữ liệu tại máy chủ — không thể bị bỏ qua từ trình duyệt\"."
        },
        {
          "q": "[Chương 12 — Bài 47. Mã hóa, sao lưu và bảo vệ dữ liệu] Trong bài \"Mã hóa, sao lưu và bảo vệ dữ liệu\", thuật ngữ \"Data at Rest / in Transit\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Dữ liệu đang lưu trữ trên đĩa và dữ liệu đang truyền trên mạng",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Data at Rest / in Transit\" mang nghĩa \"Dữ liệu đang lưu trữ trên đĩa và dữ liệu đang truyền trên mạng\"."
        },
        {
          "q": "[Chương 12 — Bài 48. Bảo mật PostgreSQL, MySQL và Supabase] Trong bài \"Bảo mật PostgreSQL, MySQL và Supabase\", thuật ngữ \"Row Level Security (RLS)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Chính sách bảo mật cấp dòng trong PostgreSQL giới hạn hàng dữ liệu từng người dùng được thấy",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Row Level Security (RLS)\" mang nghĩa \"Chính sách bảo mật cấp dòng trong PostgreSQL giới hạn hàng dữ liệu từng người dùng được thấy\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 12 (CHƯƠNG 12. BẢO MẬT CƠ SỞ DỮ LIỆU), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 12. BẢO MẬT CƠ SỞ DỮ LIỆU.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 12 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 13,
    "title": "CHƯƠNG 13. BẢO MẬT API VÀ ĐIỆN TOÁN ĐÁM MÂY",
    "desc": "Bảo mật REST API theo OWASP API Top 10, API Key/OAuth/JWT, cấu hình đám mây và quản lý bí mật.",
    "lessons": [
      {
        "id": 49,
        "title": "Bài 49. Tổng quan bảo mật REST API",
        "simId": "cy-sim-apikey",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Tổng quan bảo mật REST API.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Tổng quan bảo mật REST API trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "REST API là cầu nối trao đổi dữ liệu JSON giữa trình duyệt, ứng dụng di động và máy chủ. Theo OWASP API Security Top 10:2023, các rủi ro hàng đầu gồm: BOLA (Broken Object Level Authorization — truy cập sai đối tượng), thiếu xác thực, trả thừa trường dữ liệu nhạy cảm và thiếu giới hạn tần suất (Rate Limiting).",
          "Thiết kế API an toàn yêu cầu: truyền qua HTTPS, xác thực mọi endpoint bảo vệ, kiểm tra quyền sở hữu đối tượng ở từng truy vấn, chỉ trả đúng các trường dữ liệu cần thiết (DTO) và đặt giới hạn tốc độ gọi API.",
          "Cấu hình CORS (Cross-Origin Resource Sharing) cần chỉ định chính xác danh sách nguồn (`Origin`) được phép thay vì dùng `*` cho các API có xác thực."
        ],
        "glossary": [
          {
            "en": "BOLA (OWASP API1)",
            "vi": "Lỗi phân quyền cấp đối tượng khi API không kiểm tra quyền sở hữu ID yêu cầu"
          },
          {
            "en": "CORS",
            "vi": "Cơ chế trình duyệt kiểm soát tên miền nào được phép gọi API chéo nguồn"
          },
          {
            "en": "Rate Limiting / Throttling",
            "vi": "Giới hạn số yêu cầu API mỗi phút để chống lạm dụng và quá tải"
          },
          {
            "en": "Excessive Data Exposure",
            "vi": "Lỗi API trả về cả trường nhạy cảm (hash mật khẩu, email nội bộ) thừa thãi"
          }
        ],
        "diagram": {
          "title": "Lớp Bảo vệ Chuẩn cho REST API",
          "nodes": [
            "HTTPS + CORS Allowlist",
            "Rate Limiter",
            "AuthN (JWT/OAuth) + BOLA AuthZ",
            "Validation + Trả đúng trường cần thiết"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "API `/api/scores?studentId=105` phải so sánh `studentId` với định danh trong phiên đăng nhập phía máy chủ và chỉ trả về điểm số, không trả số điện thoại phụ huynh hay mật khẩu băm.",
        "threatAnalysis": "Mở `Access-Control-Allow-Origin: *` kèm credentials, thiếu Rate Limiting hoặc thiếu kiểm tra chủ sở hữu đối tượng (BOLA).",
        "mitigations": [
          "Kiểm tra quyền sở hữu đối tượng trên mọi API endpoint và lọc chặt trường JSON trả về.",
          "Cấu hình CORS đúng tên miền chính thức và áp dụng Rate Limiting theo IP/tài khoản."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Web Security Lab → kiểm tra cấu hình CORS và thử mô phỏng Rate Limiting để quan sát mã phản hồi HTTP 429 Too Many Requests."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Rà soát danh sách 6 tiêu chí bảo mật API trong dự án Website giáo dục giả lập và khắc phục các cấu hình chưa an toàn."
        },
        "incidentCase": "Nhật ký API ghi nhận một nguồn gửi 500 yêu cầu/phút tới endpoint đăng nhập → Kích hoạt Rate Limiting (ví dụ 10 lần/phút) và cảnh báo SOC.",
        "quiz": [
          {
            "q": "Trong bài \"Tổng quan bảo mật REST API\", thuật ngữ \"BOLA (OWASP API1)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Lỗi phân quyền cấp đối tượng khi API không kiểm tra quyền sở hữu ID yêu cầu",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"BOLA (OWASP API1)\" mang nghĩa \"Lỗi phân quyền cấp đối tượng khi API không kiểm tra quyền sở hữu ID yêu cầu\"."
          },
          {
            "q": "Thuật ngữ \"CORS\" trong nội dung \"Tổng quan bảo mật REST API\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Cơ chế trình duyệt kiểm soát tên miền nào được phép gọi API chéo nguồn",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"CORS\" là \"Cơ chế trình duyệt kiểm soát tên miền nào được phép gọi API chéo nguồn\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Tổng quan bảo mật REST API\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Mở `Access-Control-Allow-Origin: *` kèm credentials, thiếu Rate Limiting hoặc thiếu kiểm tra chủ sở hữu đối tượng (BOLA).",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Mở `Access-Control-Allow-Origin: *` kèm credentials, thiếu Rate Limiting hoặc thiếu kiểm tra chủ sở hữu đối tượng (BOLA).\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Tổng quan bảo mật REST API\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Kiểm tra quyền sở hữu đối tượng trên mọi API endpoint và lọc chặt trường JSON trả về."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Kiểm tra quyền sở hữu đối tượng trên mọi API endpoint và lọc chặt trường JSON trả về.\"."
          },
          {
            "q": "Nội dung của bài \"Tổng quan bảo mật REST API\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Tổng quan bảo mật REST API\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Tổng quan bảo mật REST API\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP API Security Top 10:2023",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP API Security Top 10:2023."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Tổng quan bảo mật REST API\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Tổng quan bảo mật REST API\"?",
            "opts": [
              "REST API là cầu nối trao đổi dữ liệu JSON giữa trình duyệt, ứng dụng di động và máy chủ. Theo OWASP API Security Top 10:2023, các rủi ro hàng đầu gồm: BOLA (Broken Object Level Authorization — truy cập sai đối tượng), thiếu xác thực, trả thừa trường dữ liệu nhạy cảm và thiếu giới hạn tần suất (Rate Limiting).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: REST API là cầu nối trao đổi dữ liệu JSON giữa trình duyệt, ứng dụng di động và máy chủ. Theo OWASP API Security Top 10:2023, các rủi ro hàng đầu gồm: BOLA (Broken Object Level Authorization — truy cập sai đối tượng), thiếu xác thực, trả thừa trường dữ liệu nhạy cảm và thiếu giới hạn tần suất (Rate Limiting)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Tổng quan bảo mật REST API\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Thiết kế API an toàn yêu cầu: truyền qua HTTPS, xác thực mọi endpoint bảo vệ, kiểm tra quyền sở hữu đối tượng ở từng truy vấn, chỉ trả đúng các trường dữ liệu cần thiết (DTO) và đặt giới hạn tốc độ gọi API.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Thiết kế API an toàn yêu cầu: truyền qua HTTPS, xác thực mọi endpoint bảo vệ, kiểm tra quyền sở hữu đối tượng ở từng truy vấn, chỉ trả đúng các trường dữ liệu cần thiết (DTO) và đặt giới hạn tốc độ gọi API."
          }
        ],
        "summary": "Bảo vệ REST API hiệu quả đòi hỏi kiểm soát quyền cấp đối tượng (BOLA), cấu hình CORS chặt, lọc dữ liệu trả về và giới hạn tần suất.",
        "references": [
          "OWASP API Security Top 10:2023",
          "OWASP REST Security Cheat Sheet"
        ]
      },
      {
        "id": 50,
        "title": "Bài 50. API Key, Token, OAuth và JWT",
        "simId": "cy-sim-apikey",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của API Key, Token, OAuth và JWT.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến API Key, Token, OAuth và JWT trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "API Key dùng để định danh ứng dụng gọi dịch vụ và tính hạn mức; nó KHÔNG thay thế cho xác thực người dùng và cần được giữ bí mật ở phía máy chủ khi có quyền ghi hoặc phát sinh chi phí (như API AI, thanh toán).",
          "OAuth 2.0 là khung ủy quyền tiêu chuẩn cho phép ứng dụng truy cập tài nguyên với phạm vi giới hạn (Scope) mà không cần chia sẻ mật khẩu gốc. OpenID Connect (OIDC) xây dựng trên OAuth 2.0 để cung cấp lớp xác thực danh tính người dùng.",
          "JWT (JSON Web Token) gồm 3 phần: Header, Payload (mã hóa Base64URL — đọc được, KHÔNG lưu bí mật trong Payload!) và Signature (chữ ký số). Máy chủ phải luôn xác minh chữ ký, thuật toán chuẩn (`alg`), nhà phát hành (`iss`) và hạn dùng ngắn (`exp`)."
        ],
        "glossary": [
          {
            "en": "JWT (JSON Web Token)",
            "vi": "Chuỗi token gọn nhẹ có chữ ký số mang thông tin xác thực phiên"
          },
          {
            "en": "OAuth 2.0 / OIDC",
            "vi": "Chuẩn ủy quyền theo phạm vi và xác thực danh tính hiện đại"
          },
          {
            "en": "Access / Refresh Token",
            "vi": "Token truy cập ngắn hạn (vài phút) và token làm mới lưu trữ bảo mật cao"
          },
          {
            "en": "Scope",
            "vi": "Phạm vi quyền cụ thể được cấp trong OAuth (ví dụ chỉ đọc hồ sơ)"
          }
        ],
        "diagram": {
          "title": "Cấu trúc JWT & Quy tắc Kiểm chứng An toàn",
          "nodes": [
            "Header (Thuật toán ký)",
            "Payload (Claims — Không chứa bí mật)",
            "Signature (Xác minh toàn vẹn)",
            "Kiểm tra chữ ký + Hạn dùng exp"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Ứng dụng web dùng Access Token thời hạn 15 phút kết hợp Refresh Token lưu trong HttpOnly Cookie để giảm thiểu rủi ro nếu token ngắn hạn bị lộ.",
        "threatAnalysis": "Nhúng khóa API trả phí trực tiếp vào mã nguồn HTML/JS trình duyệt hoặc tin tưởng Payload của JWT mà không xác minh chữ ký phía máy chủ.",
        "mitigations": [
          "Đặt API Key nhạy cảm phía máy chủ (Backend / Serverless / Edge Function) và đặt giới hạn hạn mức + thu hồi nhanh khi nghi ngờ rò rỉ.",
          "Luôn kiểm chứng chữ ký JWT, từ chối thuật toán `none` và đặt thời hạn token ngắn."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm mô phỏng Bảo mật API Key để phân biệt luồng gọi nguy hiểm (lộ khóa trên trình duyệt) và luồng an toàn qua Backend Proxy."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Thực hiện kịch bản Incident Response \"API Key bị công khai trong mã nguồn\" (thu hồi khóa ngay, xóa khỏi mã nguồn, chuyển sang biến môi trường máy chủ)."
        },
        "incidentCase": "Phát hiện chuỗi API Key bị vô tình đẩy vào tệp JS phía trình duyệt → Thu hồi khóa ngay trên trang nhà cung cấp, xóa khỏi mã nguồn và định tuyến lại qua Backend Proxy.",
        "quiz": [
          {
            "q": "Trong bài \"API Key, Token, OAuth và JWT\", thuật ngữ \"JWT (JSON Web Token)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Chuỗi token gọn nhẹ có chữ ký số mang thông tin xác thực phiên",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"JWT (JSON Web Token)\" mang nghĩa \"Chuỗi token gọn nhẹ có chữ ký số mang thông tin xác thực phiên\"."
          },
          {
            "q": "Thuật ngữ \"OAuth 2.0 / OIDC\" trong nội dung \"API Key, Token, OAuth và JWT\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Chuẩn ủy quyền theo phạm vi và xác thực danh tính hiện đại",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"OAuth 2.0 / OIDC\" là \"Chuẩn ủy quyền theo phạm vi và xác thực danh tính hiện đại\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"API Key, Token, OAuth và JWT\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Nhúng khóa API trả phí trực tiếp vào mã nguồn HTML/JS trình duyệt hoặc tin tưởng Payload của JWT mà không xác minh chữ ký phía máy chủ.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Nhúng khóa API trả phí trực tiếp vào mã nguồn HTML/JS trình duyệt hoặc tin tưởng Payload của JWT mà không xác minh chữ ký phía máy chủ.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"API Key, Token, OAuth và JWT\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Đặt API Key nhạy cảm phía máy chủ (Backend / Serverless / Edge Function) và đặt giới hạn hạn mức + thu hồi nhanh khi nghi ngờ rò rỉ."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Đặt API Key nhạy cảm phía máy chủ (Backend / Serverless / Edge Function) và đặt giới hạn hạn mức + thu hồi nhanh khi nghi ngờ rò rỉ.\"."
          },
          {
            "q": "Nội dung của bài \"API Key, Token, OAuth và JWT\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"API Key, Token, OAuth và JWT\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"API Key, Token, OAuth và JWT\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "RFC 7519 (JSON Web Token)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: RFC 7519 (JSON Web Token)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"API Key, Token, OAuth và JWT\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"API Key, Token, OAuth và JWT\"?",
            "opts": [
              "API Key dùng để định danh ứng dụng gọi dịch vụ và tính hạn mức; nó KHÔNG thay thế cho xác thực người dùng và cần được giữ bí mật ở phía máy chủ khi có quyền ghi hoặc phát sinh chi phí (như API AI, thanh toán).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: API Key dùng để định danh ứng dụng gọi dịch vụ và tính hạn mức; nó KHÔNG thay thế cho xác thực người dùng và cần được giữ bí mật ở phía máy chủ khi có quyền ghi hoặc phát sinh chi phí (như API AI, thanh toán)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"API Key, Token, OAuth và JWT\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "OAuth 2.0 là khung ủy quyền tiêu chuẩn cho phép ứng dụng truy cập tài nguyên với phạm vi giới hạn (Scope) mà không cần chia sẻ mật khẩu gốc. OpenID Connect (OIDC) xây dựng trên OAuth 2.0 để cung cấp lớp xác thực danh tính người dùng.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: OAuth 2.0 là khung ủy quyền tiêu chuẩn cho phép ứng dụng truy cập tài nguyên với phạm vi giới hạn (Scope) mà không cần chia sẻ mật khẩu gốc. OpenID Connect (OIDC) xây dựng trên OAuth 2.0 để cung cấp lớp xác thực danh tính người dùng."
          }
        ],
        "summary": "Giữ API Key nhạy cảm ở phía máy chủ, xác minh chặt chữ ký JWT và cấp quyền OAuth theo phạm vi tối thiểu giúp bảo vệ hệ sinh thái API.",
        "references": [
          "RFC 7519 (JSON Web Token)",
          "RFC 6749 (OAuth 2.0)",
          "OWASP JSON Web Token Cheat Sheet"
        ]
      },
      {
        "id": 51,
        "title": "Bài 51. Bảo mật cấu hình dịch vụ đám mây",
        "simId": "cy-sim-defense-depth",
        "labModule": "dashboard",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Bảo mật cấu hình dịch vụ đám mây.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Bảo mật cấu hình dịch vụ đám mây trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Điện toán đám mây vận hành theo Mô hình Trách nhiệm Chia sẻ (Shared Responsibility Model): nhà cung cấp đám mây bảo vệ hạ tầng vật lý, máy chủ gốc và mạng lõi; khách hàng chịu trách nhiệm bảo vệ dữ liệu, danh tính IAM, phân quyền, cấu hình lưu trữ và mã nguồn ứng dụng.",
          "Sai sót cấu hình đám mây (Cloud Misconfiguration) — điển hình như mở kho lưu trữ tệp (Storage Bucket) ở chế độ công khai toàn cầu, bật cổng quản trị rộng hoặc quên bật MFA cho tài khoản gốc (Root Account) — là nguyên nhân phổ biến nhất gây rò rỉ dữ liệu đám mây.",
          "Quản trị đám mây an toàn áp dụng: khóa chặt tài khoản Root bằng MFA phần cứng, tách tài khoản/môi trường Dev và Prod, bật nhật ký kiểm toán đám mây (Cloud Audit Logs) và kiểm tra cấu hình định kỳ."
        ],
        "glossary": [
          {
            "en": "Shared Responsibility Model",
            "vi": "Mô hình phân định rõ trách nhiệm bảo mật giữa nhà cung cấp và người dùng đám mây"
          },
          {
            "en": "Cloud Misconfiguration",
            "vi": "Lỗi thiết lập quyền công khai hoặc cấu hình bảo mật lỏng lẻo trên đám mây"
          },
          {
            "en": "Public Storage Bucket",
            "vi": "Kho lưu trữ đám mây bị bật công khai ngoài ý muốn gây rò rỉ tệp"
          },
          {
            "en": "CSPM",
            "vi": "Quản lý trạng thái bảo mật đám mây — rà soát tự động cấu hình sai"
          }
        ],
        "diagram": {
          "title": "Mô hình Trách nhiệm Chia sẻ trên Đám mây",
          "nodes": [
            "Nhà cung cấp: Hạ tầng vật lý & Hypervisor",
            "Khách hàng: Dữ liệu, IAM, MFA, Mã hóa",
            "Khách hàng: Firewall, Bucket & Cấu hình App",
            "Giám sát Audit Logs liên tục"
          ]
        },
        "visualGuide": "Mở phân hệ \"dashboard\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Kho lưu trữ bài nộp học sinh trên đám mây luôn đặt ở chế độ Private; khi giáo viên cần tải bài, máy chủ tạo đường dẫn ký tạm thời (Signed URL) chỉ có hiệu lực trong 5 phút.",
        "threatAnalysis": "Nhầm tưởng \"đưa lên đám mây là nhà cung cấp lo hết bảo mật\" dẫn đến để kho tệp Private thành Public hoặc bỏ quên MFA tài khoản quản trị.",
        "mitigations": [
          "Chặn quyền truy cập công khai mặc định đối với mọi kho lưu trữ dữ liệu nhạy cảm và dùng Signed URL ngắn hạn.",
          "Bật MFA cho mọi tài khoản quản trị đám mây, tách môi trường thử nghiệm khỏi môi trường chính thức."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Rà soát danh mục cấu hình đám mây an toàn trong Security Checklist của Security Toolkit."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân loại 8 trách nhiệm bảo mật vào 2 cột \"Nhà cung cấp Đám mây\" và \"Tổ chức sử dụng\" cho một nền tảng học tập trực tuyến."
        },
        "incidentCase": "Phát hiện một thư mục sao lưu đám mây bị bật chế độ đọc công khai → Chuyển ngay về Private, kiểm tra nhật ký truy cập để đánh giá phạm vi lộ lọt và thay đổi các bí mật có trong bản sao lưu.",
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật cấu hình dịch vụ đám mây\", thuật ngữ \"Shared Responsibility Model\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Mô hình phân định rõ trách nhiệm bảo mật giữa nhà cung cấp và người dùng đám mây",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Shared Responsibility Model\" mang nghĩa \"Mô hình phân định rõ trách nhiệm bảo mật giữa nhà cung cấp và người dùng đám mây\"."
          },
          {
            "q": "Thuật ngữ \"Cloud Misconfiguration\" trong nội dung \"Bảo mật cấu hình dịch vụ đám mây\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Lỗi thiết lập quyền công khai hoặc cấu hình bảo mật lỏng lẻo trên đám mây",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Cloud Misconfiguration\" là \"Lỗi thiết lập quyền công khai hoặc cấu hình bảo mật lỏng lẻo trên đám mây\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Bảo mật cấu hình dịch vụ đám mây\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Nhầm tưởng \"đưa lên đám mây là nhà cung cấp lo hết bảo mật\" dẫn đến để kho tệp Private thành Public hoặc bỏ quên MFA tài khoản quản trị.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Nhầm tưởng \"đưa lên đám mây là nhà cung cấp lo hết bảo mật\" dẫn đến để kho tệp Private thành Public hoặc bỏ quên MFA tài khoản quản trị.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Bảo mật cấu hình dịch vụ đám mây\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Chặn quyền truy cập công khai mặc định đối với mọi kho lưu trữ dữ liệu nhạy cảm và dùng Signed URL ngắn hạn."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Chặn quyền truy cập công khai mặc định đối với mọi kho lưu trữ dữ liệu nhạy cảm và dùng Signed URL ngắn hạn.\"."
          },
          {
            "q": "Nội dung của bài \"Bảo mật cấu hình dịch vụ đám mây\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Bảo mật cấu hình dịch vụ đám mây\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Bảo mật cấu hình dịch vụ đám mây\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-144 (Guidelines on Security and Privacy in Public Cloud Computing)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-144 (Guidelines on Security and Privacy in Public Cloud Computing)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Bảo mật cấu hình dịch vụ đám mây\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Bảo mật cấu hình dịch vụ đám mây\"?",
            "opts": [
              "Điện toán đám mây vận hành theo Mô hình Trách nhiệm Chia sẻ (Shared Responsibility Model): nhà cung cấp đám mây bảo vệ hạ tầng vật lý, máy chủ gốc và mạng lõi; khách hàng chịu trách nhiệm bảo vệ dữ liệu, danh tính IAM, phân quyền, cấu hình lưu trữ và mã nguồn ứng dụng.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Điện toán đám mây vận hành theo Mô hình Trách nhiệm Chia sẻ (Shared Responsibility Model): nhà cung cấp đám mây bảo vệ hạ tầng vật lý, máy chủ gốc và mạng lõi; khách hàng chịu trách nhiệm bảo vệ dữ liệu, danh tính IAM, phân quyền, cấu hình lưu trữ và mã nguồn ứng dụng."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Bảo mật cấu hình dịch vụ đám mây\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Sai sót cấu hình đám mây (Cloud Misconfiguration) — điển hình như mở kho lưu trữ tệp (Storage Bucket) ở chế độ công khai toàn cầu, bật cổng quản trị rộng hoặc quên bật MFA cho tài khoản gốc (Root Account) — là nguyên nhân phổ biến nhất gây rò rỉ dữ liệu đám mây.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Sai sót cấu hình đám mây (Cloud Misconfiguration) — điển hình như mở kho lưu trữ tệp (Storage Bucket) ở chế độ công khai toàn cầu, bật cổng quản trị rộng hoặc quên bật MFA cho tài khoản gốc (Root Account) — là nguyên nhân phổ biến nhất gây rò rỉ dữ liệu đám mây."
          }
        ],
        "summary": "Hiểu đúng Mô hình Trách nhiệm Chia sẻ và kiểm soát chặt cấu hình lưu trữ, IAM, MFA là chìa khóa an toàn trên đám mây.",
        "references": [
          "NIST SP 800-144 (Guidelines on Security and Privacy in Public Cloud Computing)",
          "CIS Cloud Provider Benchmarks"
        ]
      },
      {
        "id": 52,
        "title": "Bài 52. Quản lý bí mật, biến môi trường và giới hạn truy cập",
        "simId": "cy-sim-apikey",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Quản lý bí mật, biến môi trường và giới hạn truy cập.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Quản lý bí mật, biến môi trường và giới hạn truy cập trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Bí mật phần mềm (Secrets) bao gồm API Key, chuỗi kết nối cơ sở dữ liệu, khóa ký JWT và chứng chỉ riêng tư. Quy tắc bất di bất dịch: KHÔNG BAO GIỜ ghi cứng (hardcode) bí mật vào mã nguồn hay đưa tệp `.env` lên kho Git.",
          "Quản lý bí mật chuẩn sử dụng biến môi trường máy chủ (Environment Variables), tệp `.gitignore` loại trừ `.env`, công cụ quản lý bí mật chuyên dụng (Secret Manager / Key Vault) và cơ chế xoay vòng khóa định kỳ (Key Rotation).",
          "Bổ sung bước quét bí mật tự động (Secret Scanning) trước khi commit giúp phát hiện sớm nếu lập trình viên vô tình để sót khóa trong mã nguồn."
        ],
        "glossary": [
          {
            "en": "Secret Management",
            "vi": "Quy trình lưu trữ, phân phối và xoay vòng khóa bí mật an toàn"
          },
          {
            "en": "Hardcoded Secret",
            "vi": "Lỗi viết thẳng mật khẩu/API Key vào mã nguồn ứng dụng"
          },
          {
            "en": "Key Rotation",
            "vi": "Thay mới khóa bí mật định kỳ hoặc ngay lập tức khi có nghi ngờ rò rỉ"
          },
          {
            "en": "Secret Scanning",
            "vi": "Kiểm tra tự động mã nguồn để ngăn chặn rò rỉ API key/token"
          }
        ],
        "diagram": {
          "title": "Chu trình Quản lý Bí mật An toàn (Zero Hardcoded Secrets)",
          "nodes": [
            "Mã nguồn sạch (.gitignore .env)",
            "Secret Manager / Env Server",
            "Secret Scanning trước khi phát hành",
            "Xoay vòng & Thu hồi khóa nhanh"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trong dự án web: khóa API đặt trong biến môi trường phía máy chủ (`process.env.SERVICE_API_KEY`), còn tệp `.env.example` chỉ chứa tên biến mẫu rỗng không có giá trị thật.",
        "threatAnalysis": "Đẩy tệp `.env` lên kho lưu trữ công khai khiến các bot tự động quét thấy khóa chỉ trong vài giây.",
        "mitigations": [
          "Thêm `.env`, `*.pem`, `*.key` vào `.gitignore`, dùng Secret Manager và chỉ cấp quyền đọc bí mật cho đúng dịch vụ cần dùng.",
          "Khi phát hiện khóa bị lộ trong lịch sử Git, PHẢI thu hồi khóa ngay lập tức (xóa ở commit mới không đủ vì khóa vẫn còn trong lịch sử cũ)."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Dùng bộ quét mẫu Nhận diện nguy cơ lộ API Key trong Web Security Lab (quét văn bản giả lập cục bộ) để phát hiện khóa nhúng cứng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Thiết kế quy trình 4 bước xử lý khi phát hiện một API Key mẫu lỡ bị đưa vào tệp cấu hình công khai."
        },
        "incidentCase": "Kiểm tra mã nguồn phát hiện một chuỗi API Key mẫu nằm trong tệp JavaScript frontend → Thu hồi ngay khóa đó, loại bỏ khỏi frontend và chuyển toàn bộ lời gọi sang Backend Proxy.",
        "quiz": [
          {
            "q": "Trong bài \"Quản lý bí mật, biến môi trường và giới hạn truy cập\", thuật ngữ \"Secret Management\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Quy trình lưu trữ, phân phối và xoay vòng khóa bí mật an toàn",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Secret Management\" mang nghĩa \"Quy trình lưu trữ, phân phối và xoay vòng khóa bí mật an toàn\"."
          },
          {
            "q": "Thuật ngữ \"Hardcoded Secret\" trong nội dung \"Quản lý bí mật, biến môi trường và giới hạn truy cập\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Lỗi viết thẳng mật khẩu/API Key vào mã nguồn ứng dụng",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Hardcoded Secret\" là \"Lỗi viết thẳng mật khẩu/API Key vào mã nguồn ứng dụng\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Quản lý bí mật, biến môi trường và giới hạn truy cập\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Đẩy tệp `.env` lên kho lưu trữ công khai khiến các bot tự động quét thấy khóa chỉ trong vài giây.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Đẩy tệp `.env` lên kho lưu trữ công khai khiến các bot tự động quét thấy khóa chỉ trong vài giây.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Quản lý bí mật, biến môi trường và giới hạn truy cập\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Thêm `.env`, `*.pem`, `*.key` vào `.gitignore`, dùng Secret Manager và chỉ cấp quyền đọc bí mật cho đúng dịch vụ cần dùng."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Thêm `.env`, `*.pem`, `*.key` vào `.gitignore`, dùng Secret Manager và chỉ cấp quyền đọc bí mật cho đúng dịch vụ cần dùng.\"."
          },
          {
            "q": "Nội dung của bài \"Quản lý bí mật, biến môi trường và giới hạn truy cập\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Quản lý bí mật, biến môi trường và giới hạn truy cập\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Quản lý bí mật, biến môi trường và giới hạn truy cập\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP Secrets Management Cheat Sheet",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP Secrets Management Cheat Sheet."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Quản lý bí mật, biến môi trường và giới hạn truy cập\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Quản lý bí mật, biến môi trường và giới hạn truy cập\"?",
            "opts": [
              "Bí mật phần mềm (Secrets) bao gồm API Key, chuỗi kết nối cơ sở dữ liệu, khóa ký JWT và chứng chỉ riêng tư. Quy tắc bất di bất dịch: KHÔNG BAO GIỜ ghi cứng (hardcode) bí mật vào mã nguồn hay đưa tệp `.env` lên kho Git.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Bí mật phần mềm (Secrets) bao gồm API Key, chuỗi kết nối cơ sở dữ liệu, khóa ký JWT và chứng chỉ riêng tư. Quy tắc bất di bất dịch: KHÔNG BAO GIỜ ghi cứng (hardcode) bí mật vào mã nguồn hay đưa tệp `.env` lên kho Git."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Quản lý bí mật, biến môi trường và giới hạn truy cập\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Quản lý bí mật chuẩn sử dụng biến môi trường máy chủ (Environment Variables), tệp `.gitignore` loại trừ `.env`, công cụ quản lý bí mật chuyên dụng (Secret Manager / Key Vault) và cơ chế xoay vòng khóa định kỳ (Key Rotation).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Quản lý bí mật chuẩn sử dụng biến môi trường máy chủ (Environment Variables), tệp `.gitignore` loại trừ `.env`, công cụ quản lý bí mật chuyên dụng (Secret Manager / Key Vault) và cơ chế xoay vòng khóa định kỳ (Key Rotation)."
          }
        ],
        "summary": "Không hardcode bí mật, quản lý qua biến môi trường/Secret Manager và thu hồi tức thì khi rò rỉ là kỷ luật bắt buộc của mọi lập trình viên.",
        "references": [
          "OWASP Secrets Management Cheat Sheet",
          "NIST SP 800-57 (Recommendation for Key Management)"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 13 – CHƯƠNG 13. BẢO MẬT API VÀ ĐIỆN TOÁN ĐÁM MÂY",
      "questions": [
        {
          "q": "[Chương 13 — Bài 49. Tổng quan bảo mật REST API] Trong bài \"Tổng quan bảo mật REST API\", thuật ngữ \"BOLA (OWASP API1)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Lỗi phân quyền cấp đối tượng khi API không kiểm tra quyền sở hữu ID yêu cầu",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"BOLA (OWASP API1)\" mang nghĩa \"Lỗi phân quyền cấp đối tượng khi API không kiểm tra quyền sở hữu ID yêu cầu\"."
        },
        {
          "q": "[Chương 13 — Bài 50. API Key, Token, OAuth và JWT] Trong bài \"API Key, Token, OAuth và JWT\", thuật ngữ \"JWT (JSON Web Token)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Chuỗi token gọn nhẹ có chữ ký số mang thông tin xác thực phiên",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"JWT (JSON Web Token)\" mang nghĩa \"Chuỗi token gọn nhẹ có chữ ký số mang thông tin xác thực phiên\"."
        },
        {
          "q": "[Chương 13 — Bài 51. Bảo mật cấu hình dịch vụ đám mây] Trong bài \"Bảo mật cấu hình dịch vụ đám mây\", thuật ngữ \"Shared Responsibility Model\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Mô hình phân định rõ trách nhiệm bảo mật giữa nhà cung cấp và người dùng đám mây",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Shared Responsibility Model\" mang nghĩa \"Mô hình phân định rõ trách nhiệm bảo mật giữa nhà cung cấp và người dùng đám mây\"."
        },
        {
          "q": "[Chương 13 — Bài 52. Quản lý bí mật, biến môi trường và giới hạn truy cập] Trong bài \"Quản lý bí mật, biến môi trường và giới hạn truy cập\", thuật ngữ \"Secret Management\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Quy trình lưu trữ, phân phối và xoay vòng khóa bí mật an toàn",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Secret Management\" mang nghĩa \"Quy trình lưu trữ, phân phối và xoay vòng khóa bí mật an toàn\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 13 (CHƯƠNG 13. BẢO MẬT API VÀ ĐIỆN TOÁN ĐÁM MÂY), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 13. BẢO MẬT API VÀ ĐIỆN TOÁN ĐÁM MÂY.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 13 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 14,
    "title": "CHƯƠNG 14. QUẢN LÝ LỖ HỔNG BẢO MẬT",
    "desc": "Lỗ hổng & rủi ro, chuẩn định danh CVE, thang điểm CVSS v3.1, đánh giá cấu hình hợp pháp và ưu tiên vá.",
    "lessons": [
      {
        "id": 53,
        "title": "Bài 53. Khái niệm lỗ hổng và rủi ro bảo mật",
        "simId": "cy-sim-defense-depth",
        "labModule": "toolkit",
        "domain": "foundation",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Khái niệm lỗ hổng và rủi ro bảo mật.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Khái niệm lỗ hổng và rủi ro bảo mật trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Lỗ hổng bảo mật (Vulnerability) là một khiếm khuyết trong thiết kế, mã nguồn, cấu hình hệ thống hoặc quy trình vận hành có thể dẫn đến vi phạm chính sách an ninh. Không phải lỗ hổng nào cũng có mức độ nguy hiểm như nhau.",
          "Rủi ro bảo mật (Risk) được đánh giá dựa trên tổ hợp: Khả năng xảy ra (Likelihood — có dễ tiếp cận từ Internet không, đã có công cụ lợi dụng chưa) × Mức độ tác động (Impact — ảnh hưởng đến tài sản quan trọng cỡ nào).",
          "Quản lý lỗ hổng (Vulnerability Management) là vòng lặp liên tục: Kiểm kê tài sản → Phát hiện lỗ hổng → Đánh giá theo ngữ cảnh → Khắc phục → Xác minh lại."
        ],
        "glossary": [
          {
            "en": "Vulnerability Management",
            "vi": "Quy trình liên tục phát hiện, đánh giá và khắc phục lỗ hổng trên tài sản CNTT"
          },
          {
            "en": "Exposure",
            "vi": "Mức độ phơi bày của tài sản (công khai Internet hay cô lập trong mạng nội bộ)"
          },
          {
            "en": "Residual Risk",
            "vi": "Rủi ro còn lại sau khi đã áp dụng các biện pháp kiểm soát bảo mật"
          },
          {
            "en": "Asset Inventory",
            "vi": "Danh mục đầy đủ phần cứng, phần mềm và dịch vụ cần được bảo vệ"
          }
        ],
        "diagram": {
          "title": "Vòng đời Quản lý Lỗ hổng Bảo mật",
          "nodes": [
            "1. Kiểm kê Tài sản",
            "2. Phát hiện & Phân loại",
            "3. Ưu tiên theo Ngữ cảnh Rủi ro",
            "4. Vá lỗi & Xác minh"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Cùng một lỗ hổng phần mềm web, máy chủ đang mở công khai ra Internet sẽ có mức rủi ro cao hơn nhiều so với máy thử nghiệm bị cô lập hoàn toàn không có kết nối mạng.",
        "threatAnalysis": "Không có danh mục tài sản đầy đủ (Shadow IT — máy chủ/ứng dụng tự dựng ngoài tầm kiểm soát) khiến nhiều lỗ hổng bị bỏ sót hoàn toàn.",
        "mitigations": [
          "Duy trì danh mục tài sản CNTT cập nhật tự động và gán người chịu trách nhiệm cho từng hệ thống.",
          "Đánh giá rủi ro kết hợp cả điểm kỹ thuật lẫn ngữ cảnh kinh doanh/phơi bày mạng."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Sử dụng Risk Assessment Calculator trong Security Toolkit để tính ma trận rủi ro (Khả năng × Tác động) cho 4 tài sản trường học."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng bảng kiểm kê tài sản gồm 8 máy chủ/dịch vụ cho Secure Smart School kèm mức độ quan trọng."
        },
        "incidentCase": "Phát hiện một máy chủ thử nghiệm cũ quên tắt vẫn mở ra mạng ngoài → Cô lập ngay, rà soát nhật ký và cập nhật vào sổ kiểm kê tài sản.",
        "quiz": [
          {
            "q": "Trong bài \"Khái niệm lỗ hổng và rủi ro bảo mật\", thuật ngữ \"Vulnerability Management\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Quy trình liên tục phát hiện, đánh giá và khắc phục lỗ hổng trên tài sản CNTT",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Vulnerability Management\" mang nghĩa \"Quy trình liên tục phát hiện, đánh giá và khắc phục lỗ hổng trên tài sản CNTT\"."
          },
          {
            "q": "Thuật ngữ \"Exposure\" trong nội dung \"Khái niệm lỗ hổng và rủi ro bảo mật\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Mức độ phơi bày của tài sản (công khai Internet hay cô lập trong mạng nội bộ)",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Exposure\" là \"Mức độ phơi bày của tài sản (công khai Internet hay cô lập trong mạng nội bộ)\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Khái niệm lỗ hổng và rủi ro bảo mật\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Không có danh mục tài sản đầy đủ (Shadow IT — máy chủ/ứng dụng tự dựng ngoài tầm kiểm soát) khiến nhiều lỗ hổng bị bỏ sót hoàn toàn.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Không có danh mục tài sản đầy đủ (Shadow IT — máy chủ/ứng dụng tự dựng ngoài tầm kiểm soát) khiến nhiều lỗ hổng bị bỏ sót hoàn toàn.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Khái niệm lỗ hổng và rủi ro bảo mật\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Duy trì danh mục tài sản CNTT cập nhật tự động và gán người chịu trách nhiệm cho từng hệ thống."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Duy trì danh mục tài sản CNTT cập nhật tự động và gán người chịu trách nhiệm cho từng hệ thống.\"."
          },
          {
            "q": "Nội dung của bài \"Khái niệm lỗ hổng và rủi ro bảo mật\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Khái niệm lỗ hổng và rủi ro bảo mật\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Khái niệm lỗ hổng và rủi ro bảo mật\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-30 Rev. 1",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-30 Rev. 1."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Khái niệm lỗ hổng và rủi ro bảo mật\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Khái niệm lỗ hổng và rủi ro bảo mật\"?",
            "opts": [
              "Lỗ hổng bảo mật (Vulnerability) là một khiếm khuyết trong thiết kế, mã nguồn, cấu hình hệ thống hoặc quy trình vận hành có thể dẫn đến vi phạm chính sách an ninh. Không phải lỗ hổng nào cũng có mức độ nguy hiểm như nhau.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Lỗ hổng bảo mật (Vulnerability) là một khiếm khuyết trong thiết kế, mã nguồn, cấu hình hệ thống hoặc quy trình vận hành có thể dẫn đến vi phạm chính sách an ninh. Không phải lỗ hổng nào cũng có mức độ nguy hiểm như nhau."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Khái niệm lỗ hổng và rủi ro bảo mật\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Rủi ro bảo mật (Risk) được đánh giá dựa trên tổ hợp: Khả năng xảy ra (Likelihood — có dễ tiếp cận từ Internet không, đã có công cụ lợi dụng chưa) × Mức độ tác động (Impact — ảnh hưởng đến tài sản quan trọng cỡ nào).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Rủi ro bảo mật (Risk) được đánh giá dựa trên tổ hợp: Khả năng xảy ra (Likelihood — có dễ tiếp cận từ Internet không, đã có công cụ lợi dụng chưa) × Mức độ tác động (Impact — ảnh hưởng đến tài sản quan trọng cỡ nào)."
          }
        ],
        "summary": "Quản lý lỗ hổng hiệu quả bắt đầu từ kiểm kê tài sản đầy đủ và đánh giá rủi ro đúng ngữ cảnh thực tế.",
        "references": [
          "NIST SP 800-30 Rev. 1",
          "CIS Controls v8 – Control 7 (Continuous Vulnerability Management)"
        ]
      },
      {
        "id": 54,
        "title": "Bài 54. CVE, CVSS và phân loại mức độ nghiêm trọng",
        "simId": "cy-sim-siem",
        "labModule": "toolkit",
        "domain": "foundation",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của CVE, CVSS và phân loại mức độ nghiêm trọng.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến CVE, CVSS và phân loại mức độ nghiêm trọng trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "CVE (Common Vulnerabilities and Exposures) là hệ thống mã định danh công khai toàn cầu cho từng lỗ hổng bảo mật đã biết (ví dụ dạng `CVE-2025-XXXXX`), giúp các tổ chức và nhà sản xuất thống nhất cách gọi và theo dõi bản vá.",
          "CVSS (Common Vulnerability Scoring System — phiên bản phổ biến CVSS v3.1 và v4.0 của FIRST) chấm điểm mức độ nghiêm trọng kỹ thuật từ 0.0 đến 10.0, chia 4 mức: Thấp (0.1–3.9), Trung bình (4.0–6.9), Cao (7.0–8.9) và Nghiêm trọng/Critical (9.0–10.0).",
          "Các yếu tố nền tảng của CVSS v3.1 gồm: Vector tiếp cận (Network/Adjacent/Local), Độ phức tạp, Quyền yêu cầu, Tương tác người dùng và Tác động lên C-I-A. Ngoài điểm CVSS, cần kết hợp danh mục CISA KEV (đang bị lợi dụng thực tế) để xếp ưu tiên."
        ],
        "glossary": [
          {
            "en": "CVE",
            "vi": "Mã định danh chuẩn quốc tế cho từng lỗ hổng bảo mật đã công bố"
          },
          {
            "en": "CVSS v3.1",
            "vi": "Hệ thống chấm điểm mức độ nghiêm trọng lỗ hổng từ 0.0 đến 10.0"
          },
          {
            "en": "Critical Severity (9.0–10.0)",
            "vi": "Mức độ nghiêm trọng cao nhất, cần ưu tiên khắc phục khẩn cấp"
          },
          {
            "en": "CISA KEV",
            "vi": "Danh mục các lỗ hổng đã ghi nhận bị khai thác ngoài thực tế cần vá ưu tiên"
          }
        ],
        "diagram": {
          "title": "Thang Phân loại Mức độ Nghiêm trọng CVSS v3.1",
          "nodes": [
            "0.1–3.9: Thấp (Low)",
            "4.0–6.9: Trung bình (Medium)",
            "7.0–8.9: Cao (High)",
            "9.0–10.0: Nghiêm trọng (Critical)"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Lỗ hổng có vector tiếp cận qua mạng (AV:N), không cần quyền xác thực (PR:N), không cần tương tác người dùng (UI:N) và tác động cao lên cả C-I-A sẽ đạt điểm CVSS v3.1 Critical (9.8).",
        "threatAnalysis": "Chỉ nhìn vào số điểm CVSS mà bỏ qua yếu tố máy chủ có mở ra Internet hay có trong danh mục KEV không dẫn đến xếp sai thứ tự ưu tiên vá.",
        "mitigations": [
          "Theo dõi bản tin CVE chính thức từ NVD (NIST), nhà sản xuất phần mềm và Cục An toàn thông tin.",
          "Kết hợp điểm CVSS v3.1 + mức phơi bày tài sản + danh mục KEV để lập lịch khắc phục khoa học."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở CVSS v3.1 Calculator trong Security Toolkit, thay đổi các thông số Attack Vector, Privileges Required và CIA Impact để quan sát điểm số và mức độ thay đổi tức thời."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "So sánh điểm CVSS v3.1 của 2 tình huống giả lập: lỗ hổng từ xa không cần đăng nhập vs lỗ hổng cần truy cập cục bộ có quyền Admin."
        },
        "incidentCase": "Nhận thông báo CVE mức Critical (9.8) trên phần mềm máy chủ web DMZ → Kích hoạt quy trình vá khẩn cấp trong 24 giờ và tăng cường luật IPS tạm thời.",
        "quiz": [
          {
            "q": "Trong bài \"CVE, CVSS và phân loại mức độ nghiêm trọng\", thuật ngữ \"CVE\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Mã định danh chuẩn quốc tế cho từng lỗ hổng bảo mật đã công bố",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"CVE\" mang nghĩa \"Mã định danh chuẩn quốc tế cho từng lỗ hổng bảo mật đã công bố\"."
          },
          {
            "q": "Thuật ngữ \"CVSS v3.1\" trong nội dung \"CVE, CVSS và phân loại mức độ nghiêm trọng\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Hệ thống chấm điểm mức độ nghiêm trọng lỗ hổng từ 0.0 đến 10.0",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"CVSS v3.1\" là \"Hệ thống chấm điểm mức độ nghiêm trọng lỗ hổng từ 0.0 đến 10.0\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"CVE, CVSS và phân loại mức độ nghiêm trọng\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Chỉ nhìn vào số điểm CVSS mà bỏ qua yếu tố máy chủ có mở ra Internet hay có trong danh mục KEV không dẫn đến xếp sai thứ tự ưu tiên vá.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Chỉ nhìn vào số điểm CVSS mà bỏ qua yếu tố máy chủ có mở ra Internet hay có trong danh mục KEV không dẫn đến xếp sai thứ tự ưu tiên vá.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"CVE, CVSS và phân loại mức độ nghiêm trọng\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Theo dõi bản tin CVE chính thức từ NVD (NIST), nhà sản xuất phần mềm và Cục An toàn thông tin."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Theo dõi bản tin CVE chính thức từ NVD (NIST), nhà sản xuất phần mềm và Cục An toàn thông tin.\"."
          },
          {
            "q": "Nội dung của bài \"CVE, CVSS và phân loại mức độ nghiêm trọng\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"CVE, CVSS và phân loại mức độ nghiêm trọng\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"CVE, CVSS và phân loại mức độ nghiêm trọng\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "FIRST – CVSS v3.1 Specification Document",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: FIRST – CVSS v3.1 Specification Document."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"CVE, CVSS và phân loại mức độ nghiêm trọng\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"CVE, CVSS và phân loại mức độ nghiêm trọng\"?",
            "opts": [
              "CVE (Common Vulnerabilities and Exposures) là hệ thống mã định danh công khai toàn cầu cho từng lỗ hổng bảo mật đã biết (ví dụ dạng `CVE-2025-XXXXX`), giúp các tổ chức và nhà sản xuất thống nhất cách gọi và theo dõi bản vá.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: CVE (Common Vulnerabilities and Exposures) là hệ thống mã định danh công khai toàn cầu cho từng lỗ hổng bảo mật đã biết (ví dụ dạng `CVE-2025-XXXXX`), giúp các tổ chức và nhà sản xuất thống nhất cách gọi và theo dõi bản vá."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"CVE, CVSS và phân loại mức độ nghiêm trọng\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "CVSS (Common Vulnerability Scoring System — phiên bản phổ biến CVSS v3.1 và v4.0 của FIRST) chấm điểm mức độ nghiêm trọng kỹ thuật từ 0.0 đến 10.0, chia 4 mức: Thấp (0.1–3.9), Trung bình (4.0–6.9), Cao (7.0–8.9) và Nghiêm trọng/Critical (9.0–10.0).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: CVSS (Common Vulnerability Scoring System — phiên bản phổ biến CVSS v3.1 và v4.0 của FIRST) chấm điểm mức độ nghiêm trọng kỹ thuật từ 0.0 đến 10.0, chia 4 mức: Thấp (0.1–3.9), Trung bình (4.0–6.9), Cao (7.0–8.9) và Nghiêm trọng/Critical (9.0–10.0)."
          }
        ],
        "summary": "CVE chuẩn hóa định danh lỗ hổng, còn CVSS v3.1 kết hợp ngữ cảnh thực tế giúp xếp đúng thứ tự ưu tiên xử lý bảo mật.",
        "references": [
          "FIRST – CVSS v3.1 Specification Document",
          "NIST National Vulnerability Database (NVD)",
          "CVE Program (MITRE)"
        ]
      },
      {
        "id": 55,
        "title": "Bài 55. Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép",
        "simId": "cy-sim-defense-depth",
        "labModule": "web_eval",
        "domain": "ethics",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Đánh giá bảo mật hợp pháp (Authorized Security Assessment) gồm kiểm tra cấu hình theo chuẩn (Baseline Audit như CIS Benchmarks), rà soát mã nguồn an toàn (Secure Code Review) và kiểm thử đánh giá trong phạm vi được chủ sở hữu hệ thống phê duyệt rõ ràng bằng văn bản.",
          "Ranh giới pháp lý và đạo đức cực kỳ rõ ràng: MỌI hành động dò quét cổng, kiểm thử lỗ hổng hoặc truy cập hệ thống không có văn bản cho phép đều là vi phạm pháp luật (dù xuất phát từ tò mò hay ý định tốt).",
          "Trong môi trường học tập, người học thực hành rà soát cấu hình và khắc phục lỗ hổng hoàn toàn trên môi trường mô phỏng cô lập như Cybersecurity Lab."
        ],
        "glossary": [
          {
            "en": "Rules of Engagement (RoE)",
            "vi": "Văn bản quy định rõ phạm vi, thời gian và giới hạn được phép khi đánh giá bảo mật"
          },
          {
            "en": "Configuration Audit",
            "vi": "Kiểm tra đối chiếu cấu hình hệ thống thực tế với chuẩn an toàn CIS/NIST"
          },
          {
            "en": "Secure Code Review",
            "vi": "Đọc soát mã nguồn để phát hiện sớm lỗi SQLi, XSS, lộ bí mật trước khi phát hành"
          },
          {
            "en": "Responsible Disclosure",
            "vi": "Quy trình báo cáo lỗ hổng có trách nhiệm tới đơn vị chủ quản để họ kịp khắc phục"
          }
        ],
        "diagram": {
          "title": "Quy trình Đánh giá Cấu hình An toàn Hợp pháp",
          "nodes": [
            "1. Có ủy quyền bằng văn bản (RoE)",
            "2. Đối chiếu chuẩn CIS / OWASP",
            "3. Ghi nhận lỗ hổng & Đề xuất sửa",
            "4. Xác minh sau khắc phục"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_eval\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trước khi đưa website giáo dục giả lập vào hoạt động, đội ngũ kỹ thuật đối chiếu 12 hạng mục bảo mật (HTTPS, RLS, RBAC, Validation, Backup, Monitoring) trên môi trường thử nghiệm nội bộ.",
        "threatAnalysis": "Tự ý dùng công cụ quét hệ thống công cộng chưa được phép không chỉ vi phạm pháp luật mà còn có thể làm gián đoạn dịch vụ đang vận hành.",
        "mitigations": [
          "Luôn xin phép bằng văn bản rõ phạm vi trước mọi hoạt động đánh giá thực tế; trong học tập chỉ dùng phòng Lab mô phỏng cô lập.",
          "Tích hợp kiểm tra cấu hình và soát mã nguồn tự động vào quy trình phát triển phần mềm."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thực hiện đánh giá toàn bộ 12 hạng mục của dự án Website giáo dục giả lập trong Cybersecurity Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Lập mẫu văn bản Checklist rà soát cấu hình bảo mật trước ngày vận hành (Pre-Launch Security Checklist)."
        },
        "incidentCase": "Học sinh hỏi liệu có thể quét thử trang web bên ngoài để thực hành không → Giải thích rõ quy định pháp luật và hướng dẫn thực hành hoàn toàn trên Cybersecurity Lab cô lập.",
        "quiz": [
          {
            "q": "Trong bài \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\", thuật ngữ \"Rules of Engagement (RoE)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Văn bản quy định rõ phạm vi, thời gian và giới hạn được phép khi đánh giá bảo mật",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Rules of Engagement (RoE)\" mang nghĩa \"Văn bản quy định rõ phạm vi, thời gian và giới hạn được phép khi đánh giá bảo mật\"."
          },
          {
            "q": "Thuật ngữ \"Configuration Audit\" trong nội dung \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Kiểm tra đối chiếu cấu hình hệ thống thực tế với chuẩn an toàn CIS/NIST",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Configuration Audit\" là \"Kiểm tra đối chiếu cấu hình hệ thống thực tế với chuẩn an toàn CIS/NIST\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Tự ý dùng công cụ quét hệ thống công cộng chưa được phép không chỉ vi phạm pháp luật mà còn có thể làm gián đoạn dịch vụ đang vận hành.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Tự ý dùng công cụ quét hệ thống công cộng chưa được phép không chỉ vi phạm pháp luật mà còn có thể làm gián đoạn dịch vụ đang vận hành.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Luôn xin phép bằng văn bản rõ phạm vi trước mọi hoạt động đánh giá thực tế; trong học tập chỉ dùng phòng Lab mô phỏng cô lập."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Luôn xin phép bằng văn bản rõ phạm vi trước mọi hoạt động đánh giá thực tế; trong học tập chỉ dùng phòng Lab mô phỏng cô lập.\"."
          },
          {
            "q": "Nội dung của bài \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-115 (Technical Guide to Information Security Testing and Assessment)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-115 (Technical Guide to Information Security Testing and Assessment)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\"?",
            "opts": [
              "Đánh giá bảo mật hợp pháp (Authorized Security Assessment) gồm kiểm tra cấu hình theo chuẩn (Baseline Audit như CIS Benchmarks), rà soát mã nguồn an toàn (Secure Code Review) và kiểm thử đánh giá trong phạm vi được chủ sở hữu hệ thống phê duyệt rõ ràng bằng văn bản.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Đánh giá bảo mật hợp pháp (Authorized Security Assessment) gồm kiểm tra cấu hình theo chuẩn (Baseline Audit như CIS Benchmarks), rà soát mã nguồn an toàn (Secure Code Review) và kiểm thử đánh giá trong phạm vi được chủ sở hữu hệ thống phê duyệt rõ ràng bằng văn bản."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Ranh giới pháp lý và đạo đức cực kỳ rõ ràng: MỌI hành động dò quét cổng, kiểm thử lỗ hổng hoặc truy cập hệ thống không có văn bản cho phép đều là vi phạm pháp luật (dù xuất phát từ tò mò hay ý định tốt).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Ranh giới pháp lý và đạo đức cực kỳ rõ ràng: MỌI hành động dò quét cổng, kiểm thử lỗ hổng hoặc truy cập hệ thống không có văn bản cho phép đều là vi phạm pháp luật (dù xuất phát từ tò mò hay ý định tốt)."
          }
        ],
        "summary": "Kiểm tra cấu hình định kỳ giúp phát hiện điểm yếu từ sớm, và mọi hoạt động đánh giá bảo mật bắt buộc phải hợp pháp và có ủy quyền rõ ràng.",
        "references": [
          "NIST SP 800-115 (Technical Guide to Information Security Testing and Assessment)",
          "Luật An toàn thông tin mạng Việt Nam (86/2015/QH13)"
        ]
      },
      {
        "id": 56,
        "title": "Bài 56. Ưu tiên khắc phục lỗ hổng và quản lý bản vá",
        "simId": "cy-sim-ir",
        "labModule": "toolkit",
        "domain": "system",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Ưu tiên khắc phục lỗ hổng và quản lý bản vá.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Ưu tiên khắc phục lỗ hổng và quản lý bản vá trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Không tổ chức nào có thể sửa đồng thời hàng trăm phát hiện nhỏ lớn trong một ngày — nghệ thuật của quản trị an ninh là **ưu tiên khắc phục theo rủi ro** (Risk-Based Prioritization).",
          "Thứ tự ưu tiên chuẩn: (1) Lỗ hổng Critical/High đang có trong CISA KEV trên tài sản phơi bày Internet; (2) Lỗ hổng ảnh hưởng tài sản lõi (DC, DB, hệ thống xác thực); (3) Lỗ hổng mức Medium trên mạng nội bộ; (4) Các cải tiến gia cố cấu hình định kỳ.",
          "Nếu bản vá chưa thể áp dụng ngay (ví dụ ứng dụng di sản cần thời gian kiểm thử), phải triển khai biện pháp bù đắp tạm thời (Virtual Patching bằng Firewall/IPS, tắt tính năng lỗi hoặc giới hạn IP truy cập)."
        ],
        "glossary": [
          {
            "en": "Risk-Based Prioritization",
            "vi": "Xếp thứ tự xử lý lỗ hổng dựa trên mức rủi ro thực tế thay vì chỉ theo số lượng"
          },
          {
            "en": "SLA (Service Level Agreement)",
            "vi": "Cam kết thời hạn tối đa để khắc phục từng mức lỗ hổng (vd: Critical ≤ 48h)"
          },
          {
            "en": "Virtual Patching",
            "vi": "Dùng quy tắc Firewall/WAF/IPS chặn mẫu lưu lượng nguy hiểm trong lúc chờ bản vá gốc"
          },
          {
            "en": "Remediation Verification",
            "vi": "Kiểm chứng lại sau khi vá để chắc chắn lỗ hổng đã được đóng triệt để"
          }
        ],
        "diagram": {
          "title": "Ma trận Ưu tiên Khắc phục Lỗ hổng",
          "nodes": [
            "P1 (24–48h): Critical + Internet/KEV",
            "P2 (7 ngày): High nội bộ / Tài sản lõi",
            "P3 (30 ngày): Medium cấu hình",
            "P4 (Định kỳ): Low & Hardening"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trong cùng tuần, đội IT ưu tiên vá ngay lỗi xác thực trên Web Server DMZ trong 24 giờ trước khi xử lý lỗi hiển thị mức Low ở máy in nội bộ.",
        "threatAnalysis": "Dành toàn bộ thời gian sửa các cảnh báo mức Thấp trong khi lỗ hổng Nghiêm trọng trên máy chủ biên vẫn để mở nhiều tuần.",
        "mitigations": [
          "Ban hành SLA thời gian vá rõ ràng theo 4 mức ưu tiên P1–P4 và theo dõi tỷ lệ hoàn thành hàng tuần.",
          "Luôn kiểm chứng lại (Re-verify) sau khi triển khai bản vá hoặc biện pháp bù đắp."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Dùng CVSS v3.1 & Risk Calculator xếp hạng P1–P4 cho 4 sự cố bảo mật mẫu và giải thích lý do."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Thiết lập quy tắc Virtual Patching trên Firewall/IPS Lab để giảm thiểu tạm thời rủi ro cổng dịch vụ trong khi chờ lịch bảo trì."
        },
        "incidentCase": "Ứng dụng kế toán nội bộ có lỗ hổng High nhưng nhà cung cấp hẹn 3 ngày mới có bản vá → Cô lập VLAN, hạn chế chỉ 3 máy kế toán được truy cập và bật giám sát chặt nhật ký.",
        "quiz": [
          {
            "q": "Trong bài \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\", thuật ngữ \"Risk-Based Prioritization\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Xếp thứ tự xử lý lỗ hổng dựa trên mức rủi ro thực tế thay vì chỉ theo số lượng",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Risk-Based Prioritization\" mang nghĩa \"Xếp thứ tự xử lý lỗ hổng dựa trên mức rủi ro thực tế thay vì chỉ theo số lượng\"."
          },
          {
            "q": "Thuật ngữ \"SLA (Service Level Agreement)\" trong nội dung \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Cam kết thời hạn tối đa để khắc phục từng mức lỗ hổng (vd: Critical ≤ 48h)",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"SLA (Service Level Agreement)\" là \"Cam kết thời hạn tối đa để khắc phục từng mức lỗ hổng (vd: Critical ≤ 48h)\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Dành toàn bộ thời gian sửa các cảnh báo mức Thấp trong khi lỗ hổng Nghiêm trọng trên máy chủ biên vẫn để mở nhiều tuần.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Dành toàn bộ thời gian sửa các cảnh báo mức Thấp trong khi lỗ hổng Nghiêm trọng trên máy chủ biên vẫn để mở nhiều tuần.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Ban hành SLA thời gian vá rõ ràng theo 4 mức ưu tiên P1–P4 và theo dõi tỷ lệ hoàn thành hàng tuần."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Ban hành SLA thời gian vá rõ ràng theo 4 mức ưu tiên P1–P4 và theo dõi tỷ lệ hoàn thành hàng tuần.\"."
          },
          {
            "q": "Nội dung của bài \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "CISA Vulnerability Management Playbook",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: CISA Vulnerability Management Playbook."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\"?",
            "opts": [
              "Không tổ chức nào có thể sửa đồng thời hàng trăm phát hiện nhỏ lớn trong một ngày — nghệ thuật của quản trị an ninh là **ưu tiên khắc phục theo rủi ro** (Risk-Based Prioritization).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Không tổ chức nào có thể sửa đồng thời hàng trăm phát hiện nhỏ lớn trong một ngày — nghệ thuật của quản trị an ninh là **ưu tiên khắc phục theo rủi ro** (Risk-Based Prioritization)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Thứ tự ưu tiên chuẩn: (1) Lỗ hổng Critical/High đang có trong CISA KEV trên tài sản phơi bày Internet; (2) Lỗ hổng ảnh hưởng tài sản lõi (DC, DB, hệ thống xác thực); (3) Lỗ hổng mức Medium trên mạng nội bộ; (4) Các cải tiến gia cố cấu hình định kỳ.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Thứ tự ưu tiên chuẩn: (1) Lỗ hổng Critical/High đang có trong CISA KEV trên tài sản phơi bày Internet; (2) Lỗ hổng ảnh hưởng tài sản lõi (DC, DB, hệ thống xác thực); (3) Lỗ hổng mức Medium trên mạng nội bộ; (4) Các cải tiến gia cố cấu hình định kỳ."
          }
        ],
        "summary": "Ưu tiên theo rủi ro, áp dụng biện pháp bù đắp kịp thời và xác minh sau khắc phục giúp đội ngũ nhỏ vẫn bảo vệ hệ thống hiệu quả.",
        "references": [
          "CISA Vulnerability Management Playbook",
          "NIST SP 800-40 Rev. 4"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 14 – CHƯƠNG 14. QUẢN LÝ LỖ HỔNG BẢO MẬT",
      "questions": [
        {
          "q": "[Chương 14 — Bài 53. Khái niệm lỗ hổng và rủi ro bảo mật] Trong bài \"Khái niệm lỗ hổng và rủi ro bảo mật\", thuật ngữ \"Vulnerability Management\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Quy trình liên tục phát hiện, đánh giá và khắc phục lỗ hổng trên tài sản CNTT",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Vulnerability Management\" mang nghĩa \"Quy trình liên tục phát hiện, đánh giá và khắc phục lỗ hổng trên tài sản CNTT\"."
        },
        {
          "q": "[Chương 14 — Bài 54. CVE, CVSS và phân loại mức độ nghiêm trọng] Trong bài \"CVE, CVSS và phân loại mức độ nghiêm trọng\", thuật ngữ \"CVE\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Mã định danh chuẩn quốc tế cho từng lỗ hổng bảo mật đã công bố",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"CVE\" mang nghĩa \"Mã định danh chuẩn quốc tế cho từng lỗ hổng bảo mật đã công bố\"."
        },
        {
          "q": "[Chương 14 — Bài 55. Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép] Trong bài \"Kiểm tra cấu hình và đánh giá bảo mật có sự cho phép\", thuật ngữ \"Rules of Engagement (RoE)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Văn bản quy định rõ phạm vi, thời gian và giới hạn được phép khi đánh giá bảo mật",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Rules of Engagement (RoE)\" mang nghĩa \"Văn bản quy định rõ phạm vi, thời gian và giới hạn được phép khi đánh giá bảo mật\"."
        },
        {
          "q": "[Chương 14 — Bài 56. Ưu tiên khắc phục lỗ hổng và quản lý bản vá] Trong bài \"Ưu tiên khắc phục lỗ hổng và quản lý bản vá\", thuật ngữ \"Risk-Based Prioritization\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Xếp thứ tự xử lý lỗ hổng dựa trên mức rủi ro thực tế thay vì chỉ theo số lượng",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Risk-Based Prioritization\" mang nghĩa \"Xếp thứ tự xử lý lỗ hổng dựa trên mức rủi ro thực tế thay vì chỉ theo số lượng\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 14 (CHƯƠNG 14. QUẢN LÝ LỖ HỔNG BẢO MẬT), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 14. QUẢN LÝ LỖ HỔNG BẢO MẬT.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 14 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 15,
    "title": "CHƯƠNG 15. GIÁM SÁT AN NINH MẠNG",
    "desc": "Phân biệt IDS và IPS, phân tích nhật ký hệ thống, vận hành SIEM/SOC và phân loại cảnh báo bất thường.",
    "lessons": [
      {
        "id": 57,
        "title": "Bài 57. IDS và IPS",
        "simId": "cy-sim-ids-ips",
        "labModule": "ids_ips",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của IDS và IPS.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến IDS và IPS trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "IDS (Intrusion Detection System — Hệ thống phát hiện xâm nhập) giám sát bản sao lưu lượng mạng (thụ động, ngoài đường đi chính) để phát hiện dấu hiệu bất thường và gửi cảnh báo cho đội SOC mà không trực tiếp chặn gói tin.",
          "IPS (Intrusion Prevention System — Hệ thống ngăn chặn xâm nhập) đặt trực tiếp trên đường đi lưu lượng (Inline), có khả năng tự động chặn/hủy gói tin độc hại theo thời gian thực.",
          "Cả IDS và IPS dùng 2 phương pháp nhận diện chính: Signature-based (so khớp mẫu dấu hiệu đã biết — rất chính xác nhưng kém với mẫu mới) và Anomaly-based (phát hiện sai lệch so với đường cơ sở bình thường — phát hiện mẫu mới nhưng dễ có cảnh báo sai False Positive nếu chỉnh ngưỡng chưa hợp lý)."
        ],
        "glossary": [
          {
            "en": "IDS (Intrusion Detection System)",
            "vi": "Hệ thống phát hiện và cảnh báo lưu lượng bất thường (thụ động)"
          },
          {
            "en": "IPS (Intrusion Prevention System)",
            "vi": "Hệ thống đặt trên luồng mạng vừa phát hiện vừa chủ động chặn lưu lượng độc hại"
          },
          {
            "en": "False Positive / False Negative",
            "vi": "Cảnh báo sai (báo nhầm bình thường là xấu) và Bỏ lọt (không báo khi có nguy cơ thật)"
          },
          {
            "en": "Signature / Anomaly Detection",
            "vi": "Phát hiện theo mẫu dấu hiệu đã biết và theo hành vi lệch chuẩn"
          }
        ],
        "diagram": {
          "title": "So sánh Vị trí & Cơ chế IDS vs IPS",
          "nodes": [
            "Lưu lượng mạng vào",
            "IDS (Gương lưu lượng → Chỉ Cảnh báo)",
            "IPS (Inline → Cảnh báo + Chủ động Chặn)",
            "Tinh chỉnh giảm False Positive"
          ]
        },
        "visualGuide": "Mở phân hệ \"ids_ips\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Khi triển khai bộ luật mới trên mạng trường học, đội kỹ thuật thường chạy ở chế độ IDS trong 1 tuần để tinh chỉnh cảnh báo sai (False Positive) rồi mới chuyển các luật độ tin cậy cao sang chế độ IPS chặn tự động.",
        "threatAnalysis": "Đặt ngưỡng cảnh báo quá nhạy ở chế độ IPS gây chặn nhầm lưu lượng học tập hợp pháp (False Positive); ngược lại đặt quá lỏng sẽ bỏ lọt mối đe dọa (False Negative).",
        "mitigations": [
          "Tinh chỉnh ngưỡng cảnh báo theo đường cơ sở lưu lượng thực tế của tổ chức và cập nhật bộ dấu hiệu định kỳ.",
          "Đẩy toàn bộ cảnh báo IDS/IPS về trung tâm SIEM để tương quan với nhật ký máy chủ."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở IDS & IPS Lab, chuyển đổi giữa chế độ IDS và IPS, thay đổi thanh trượt ngưỡng cảnh báo và quan sát số cảnh báo thật vs False Positive."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Tạo một quy tắc phát hiện mới trong IDS & IPS Lab để chặn lưu lượng bất thường mà giữ tỷ lệ False Positive ở mức thấp nhất."
        },
        "incidentCase": "Luật IPS mới bật gây chặn nhầm giáo viên tải tài liệu lớn → Kiểm tra nhật ký IPS, điều chỉnh ngưỡng kích thước gói/tần suất cho VLAN Giáo viên và xác minh lại.",
        "quiz": [
          {
            "q": "Trong bài \"IDS và IPS\", thuật ngữ \"IDS (Intrusion Detection System)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Hệ thống phát hiện và cảnh báo lưu lượng bất thường (thụ động)",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"IDS (Intrusion Detection System)\" mang nghĩa \"Hệ thống phát hiện và cảnh báo lưu lượng bất thường (thụ động)\"."
          },
          {
            "q": "Thuật ngữ \"IPS (Intrusion Prevention System)\" trong nội dung \"IDS và IPS\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Hệ thống đặt trên luồng mạng vừa phát hiện vừa chủ động chặn lưu lượng độc hại",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"IPS (Intrusion Prevention System)\" là \"Hệ thống đặt trên luồng mạng vừa phát hiện vừa chủ động chặn lưu lượng độc hại\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"IDS và IPS\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Đặt ngưỡng cảnh báo quá nhạy ở chế độ IPS gây chặn nhầm lưu lượng học tập hợp pháp (False Positive); ngược lại đặt quá lỏng sẽ bỏ lọt mối đe dọa (False Negative).",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Đặt ngưỡng cảnh báo quá nhạy ở chế độ IPS gây chặn nhầm lưu lượng học tập hợp pháp (False Positive); ngược lại đặt quá lỏng sẽ bỏ lọt mối đe dọa (False Negative).\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"IDS và IPS\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Tinh chỉnh ngưỡng cảnh báo theo đường cơ sở lưu lượng thực tế của tổ chức và cập nhật bộ dấu hiệu định kỳ."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Tinh chỉnh ngưỡng cảnh báo theo đường cơ sở lưu lượng thực tế của tổ chức và cập nhật bộ dấu hiệu định kỳ.\"."
          },
          {
            "q": "Nội dung của bài \"IDS và IPS\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"IDS và IPS\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"IDS và IPS\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-94 (Guide to Intrusion Detection and Prevention Systems)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-94 (Guide to Intrusion Detection and Prevention Systems)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"IDS và IPS\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"IDS và IPS\"?",
            "opts": [
              "IDS (Intrusion Detection System — Hệ thống phát hiện xâm nhập) giám sát bản sao lưu lượng mạng (thụ động, ngoài đường đi chính) để phát hiện dấu hiệu bất thường và gửi cảnh báo cho đội SOC mà không trực tiếp chặn gói tin.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: IDS (Intrusion Detection System — Hệ thống phát hiện xâm nhập) giám sát bản sao lưu lượng mạng (thụ động, ngoài đường đi chính) để phát hiện dấu hiệu bất thường và gửi cảnh báo cho đội SOC mà không trực tiếp chặn gói tin."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"IDS và IPS\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "IPS (Intrusion Prevention System — Hệ thống ngăn chặn xâm nhập) đặt trực tiếp trên đường đi lưu lượng (Inline), có khả năng tự động chặn/hủy gói tin độc hại theo thời gian thực.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: IPS (Intrusion Prevention System — Hệ thống ngăn chặn xâm nhập) đặt trực tiếp trên đường đi lưu lượng (Inline), có khả năng tự động chặn/hủy gói tin độc hại theo thời gian thực."
          }
        ],
        "summary": "IDS cung cấp tầm nhìn cảnh báo an toàn còn IPS chủ động ngăn chặn trên đường truyền — tinh chỉnh hợp lý giúp cân bằng giữa độ nhạy và tránh chặn nhầm.",
        "references": [
          "NIST SP 800-94 (Guide to Intrusion Detection and Prevention Systems)",
          "CIS Controls v8 – Control 13"
        ]
      },
      {
        "id": 58,
        "title": "Bài 58. Phân tích nhật ký hệ thống",
        "simId": "cy-sim-siem",
        "labModule": "soc",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Phân tích nhật ký hệ thống.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Phân tích nhật ký hệ thống trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Nhật ký hệ thống (Logs) là \"hộp đen hàng không\" của hạ tầng CNTT. Các nguồn nhật ký quan trọng gồm: Nhật ký đăng nhập/xác thực (OS/AD), Nhật ký Firewall, Nhật ký DNS, Nhật ký Web Server, Nhật ký Database và Nhật ký ứng dụng.",
          "Một bản ghi log chuẩn chứa các trường 5W: Thời gian đồng bộ chuẩn (NTP/UTC), Thiết bị nguồn, Tài khoản/IP chủ thể, Hành động thực hiện và Kết quả (Thành công/Thất bại/Bị chặn).",
          "Đồng bộ thời gian (NTP) trên toàn bộ máy chủ và lưu trữ bản sao nhật ký tập trung ở chế độ chỉ nối thêm (Append-only) là điều kiện tiên quyết để ghép nối chính xác dòng thời gian sự cố."
        ],
        "glossary": [
          {
            "en": "Syslog / Windows Event Log",
            "vi": "Các chuẩn ghi nhận nhật ký sự kiện trên Linux, thiết bị mạng và Windows"
          },
          {
            "en": "NTP (Network Time Protocol)",
            "vi": "Giao thức đồng bộ đồng hồ chính xác giữa các máy chủ phục vụ phân tích log"
          },
          {
            "en": "Log Retention",
            "vi": "Thời gian lưu trữ nhật ký theo chính sách an ninh và quy định pháp luật"
          },
          {
            "en": "Event Correlation",
            "vi": "Liên kết nhiều bản ghi log từ các nguồn khác nhau thành một bức tranh sự cố hoàn chỉnh"
          }
        ],
        "diagram": {
          "title": "Thu thập & Chuẩn hóa Nhật ký Tập trung",
          "nodes": [
            "OS / Firewall / DNS / Web / DB Logs",
            "Đồng bộ Thời gian NTP",
            "Thu thập Tập trung (Chỉ đọc / Bảo vệ)",
            "Phân tích 5W & Phát hiện Bất thường"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Khi thấy một bản ghi đăng nhập thành công trên Web Admin lúc 02:15 sáng, chuyên viên phân tích đối chiếu ngay với nhật ký Firewall và nhật ký xác thực để xem trước đó có hàng chục lần thử sai mật khẩu hay không.",
        "threatAnalysis": "Không bật ghi nhật ký, để đồng hồ các máy chủ lệch nhau hàng chục phút hoặc chỉ lưu log cục bộ dễ bị mất khi sự cố xảy ra.",
        "mitigations": [
          "Bật đầy đủ nhật ký xác thực, Firewall, DNS, Web và DB; đồng bộ thời gian bằng NTP thống nhất.",
          "Chuyển tiếp nhật ký về máy chủ thu thập tập trung có phân quyền nghiêm ngặt."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở SOC & SIEM Lab, lọc nhật ký theo thiết bị, loại sự kiện (Login/Firewall/DNS/Web/DB) và mức độ nghiêm trọng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Sử dụng Log Analyzer trong Security Toolkit để tìm kiếm chuỗi 5 sự kiện liên quan đến cùng một IP nguồn bất thường."
        },
        "incidentCase": "Phát hiện 1 máy chủ không gửi log về SOC suốt 6 giờ → Kiểm tra trạng thái tác nhân thu thập log (Log Agent), đồng bộ NTP và khôi phục đường truyền log.",
        "quiz": [
          {
            "q": "Trong bài \"Phân tích nhật ký hệ thống\", thuật ngữ \"Syslog / Windows Event Log\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Các chuẩn ghi nhận nhật ký sự kiện trên Linux, thiết bị mạng và Windows",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Syslog / Windows Event Log\" mang nghĩa \"Các chuẩn ghi nhận nhật ký sự kiện trên Linux, thiết bị mạng và Windows\"."
          },
          {
            "q": "Thuật ngữ \"NTP (Network Time Protocol)\" trong nội dung \"Phân tích nhật ký hệ thống\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Giao thức đồng bộ đồng hồ chính xác giữa các máy chủ phục vụ phân tích log",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"NTP (Network Time Protocol)\" là \"Giao thức đồng bộ đồng hồ chính xác giữa các máy chủ phục vụ phân tích log\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Phân tích nhật ký hệ thống\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Không bật ghi nhật ký, để đồng hồ các máy chủ lệch nhau hàng chục phút hoặc chỉ lưu log cục bộ dễ bị mất khi sự cố xảy ra.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Không bật ghi nhật ký, để đồng hồ các máy chủ lệch nhau hàng chục phút hoặc chỉ lưu log cục bộ dễ bị mất khi sự cố xảy ra.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Phân tích nhật ký hệ thống\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Bật đầy đủ nhật ký xác thực, Firewall, DNS, Web và DB; đồng bộ thời gian bằng NTP thống nhất."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Bật đầy đủ nhật ký xác thực, Firewall, DNS, Web và DB; đồng bộ thời gian bằng NTP thống nhất.\"."
          },
          {
            "q": "Nội dung của bài \"Phân tích nhật ký hệ thống\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Phân tích nhật ký hệ thống\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Phân tích nhật ký hệ thống\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-92 (Guide to Computer Security Log Management)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-92 (Guide to Computer Security Log Management)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Phân tích nhật ký hệ thống\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Phân tích nhật ký hệ thống\"?",
            "opts": [
              "Nhật ký hệ thống (Logs) là \"hộp đen hàng không\" của hạ tầng CNTT. Các nguồn nhật ký quan trọng gồm: Nhật ký đăng nhập/xác thực (OS/AD), Nhật ký Firewall, Nhật ký DNS, Nhật ký Web Server, Nhật ký Database và Nhật ký ứng dụng.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Nhật ký hệ thống (Logs) là \"hộp đen hàng không\" của hạ tầng CNTT. Các nguồn nhật ký quan trọng gồm: Nhật ký đăng nhập/xác thực (OS/AD), Nhật ký Firewall, Nhật ký DNS, Nhật ký Web Server, Nhật ký Database và Nhật ký ứng dụng."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Phân tích nhật ký hệ thống\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Một bản ghi log chuẩn chứa các trường 5W: Thời gian đồng bộ chuẩn (NTP/UTC), Thiết bị nguồn, Tài khoản/IP chủ thể, Hành động thực hiện và Kết quả (Thành công/Thất bại/Bị chặn).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Một bản ghi log chuẩn chứa các trường 5W: Thời gian đồng bộ chuẩn (NTP/UTC), Thiết bị nguồn, Tài khoản/IP chủ thể, Hành động thực hiện và Kết quả (Thành công/Thất bại/Bị chặn)."
          }
        ],
        "summary": "Nhật ký đầy đủ, đồng bộ thời gian NTP và lưu trữ tập trung là nguồn dữ liệu không thể thiếu cho giám sát và điều tra sự cố.",
        "references": [
          "NIST SP 800-92 (Guide to Computer Security Log Management)",
          "CIS Controls v8 – Control 8 (Audit Log Management)"
        ]
      },
      {
        "id": 59,
        "title": "Bài 59. SIEM và trung tâm điều hành an ninh mạng SOC",
        "simId": "cy-sim-siem",
        "labModule": "soc",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của SIEM và trung tâm điều hành an ninh mạng SOC.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến SIEM và trung tâm điều hành an ninh mạng SOC trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "SIEM (Security Information and Event Management) là nền tảng thu thập, chuẩn hóa, lưu trữ, tương quan nhật ký từ toàn bộ hạ tầng và tự động kích hoạt cảnh báo theo luật tương quan (Correlation Rules).",
          "SOC (Security Operations Center) là trung tâm điều hành an ninh mạng kết hợp Con người (SOC Analyst Tier 1/2/3), Quy trình (Playbook ứng phó) và Công nghệ (SIEM, EDR, Firewall, Threat Intelligence) để giám sát liên tục.",
          "Trong SOC, quy trình phân loại ban đầu (Triage) giúp nhanh chóng tách cảnh báo thật cần xử lý khẩn cấp khỏi cảnh báo nhiễu, tránh hiện tượng \"mệt mỏi cảnh báo\" (Alert Fatigue)."
        ],
        "glossary": [
          {
            "en": "SIEM",
            "vi": "Hệ thống quản lý thông tin và sự kiện bảo mật, tương quan nhật ký tập trung"
          },
          {
            "en": "SOC (Security Operations Center)",
            "vi": "Trung tâm giám sát và điều hành ứng phó an ninh mạng"
          },
          {
            "en": "Alert Triage",
            "vi": "Phân loại, xác minh và xếp ưu tiên ban đầu đối với các cảnh báo bảo mật"
          },
          {
            "en": "Playbook",
            "vi": "Kịch bản hướng dẫn chuẩn từng bước để xử lý một loại sự cố cụ thể"
          }
        ],
        "diagram": {
          "title": "Chuỗi Vận hành SOC & SIEM",
          "nodes": [
            "Nguồn Log đa dạng",
            "SIEM Chuẩn hóa & Tương quan",
            "SOC Analyst Triage (Thật vs Giả)",
            "Kích hoạt Playbook Ứng phó & Báo cáo"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "SIEM tự động ghép 2 sự kiện: (1) 12 lần đăng nhập thất bại liên tiếp + (2) 1 lần đăng nhập thành công ngay sau đó từ IP lạ → Tạo 1 cảnh báo mức High cho SOC Analyst xử lý ngay.",
        "threatAnalysis": "Thu thập quá nhiều log rác nhưng không có luật tương quan rõ ràng gây quá tải cảnh báo (Alert Fatigue) khiến cảnh báo nghiêm trọng bị bỏ qua.",
        "mitigations": [
          "Xây dựng luật tương quan SIEM tập trung vào hành vi rủi ro cao và tinh chỉnh định kỳ giảm cảnh báo nhiễu.",
          "Chuẩn hóa Playbook xử lý cho từng nhóm cảnh báo phổ biến và xuất báo cáo sự cố định kỳ."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong SOC & SIEM Lab, sử dụng bộ lọc tương quan để liên kết các cảnh báo liên quan thành 1 sự cố và tạo báo cáo xuất CSV."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích toàn bộ chuỗi nhật ký sự cố trong SOC Lab để xác định mốc thời gian bắt đầu, tài khoản liên quan và dịch vụ bị ảnh hưởng."
        },
        "incidentCase": "SOC nhận cùng lúc 15 cảnh báo mức Low và 1 cảnh báo mức Critical (truy cập trái phép DB) → Áp dụng nguyên tắc Triage xử lý ngay cảnh báo Critical trước.",
        "quiz": [
          {
            "q": "Trong bài \"SIEM và trung tâm điều hành an ninh mạng SOC\", thuật ngữ \"SIEM\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Hệ thống quản lý thông tin và sự kiện bảo mật, tương quan nhật ký tập trung",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"SIEM\" mang nghĩa \"Hệ thống quản lý thông tin và sự kiện bảo mật, tương quan nhật ký tập trung\"."
          },
          {
            "q": "Thuật ngữ \"SOC (Security Operations Center)\" trong nội dung \"SIEM và trung tâm điều hành an ninh mạng SOC\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Trung tâm giám sát và điều hành ứng phó an ninh mạng",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"SOC (Security Operations Center)\" là \"Trung tâm giám sát và điều hành ứng phó an ninh mạng\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"SIEM và trung tâm điều hành an ninh mạng SOC\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Thu thập quá nhiều log rác nhưng không có luật tương quan rõ ràng gây quá tải cảnh báo (Alert Fatigue) khiến cảnh báo nghiêm trọng bị bỏ qua.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Thu thập quá nhiều log rác nhưng không có luật tương quan rõ ràng gây quá tải cảnh báo (Alert Fatigue) khiến cảnh báo nghiêm trọng bị bỏ qua.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"SIEM và trung tâm điều hành an ninh mạng SOC\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Xây dựng luật tương quan SIEM tập trung vào hành vi rủi ro cao và tinh chỉnh định kỳ giảm cảnh báo nhiễu."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Xây dựng luật tương quan SIEM tập trung vào hành vi rủi ro cao và tinh chỉnh định kỳ giảm cảnh báo nhiễu.\"."
          },
          {
            "q": "Nội dung của bài \"SIEM và trung tâm điều hành an ninh mạng SOC\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"SIEM và trung tâm điều hành an ninh mạng SOC\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"SIEM và trung tâm điều hành an ninh mạng SOC\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST CSF 2.0 – Detect Function (DE.CM / DE.AE)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST CSF 2.0 – Detect Function (DE.CM / DE.AE)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"SIEM và trung tâm điều hành an ninh mạng SOC\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"SIEM và trung tâm điều hành an ninh mạng SOC\"?",
            "opts": [
              "SIEM (Security Information and Event Management) là nền tảng thu thập, chuẩn hóa, lưu trữ, tương quan nhật ký từ toàn bộ hạ tầng và tự động kích hoạt cảnh báo theo luật tương quan (Correlation Rules).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: SIEM (Security Information and Event Management) là nền tảng thu thập, chuẩn hóa, lưu trữ, tương quan nhật ký từ toàn bộ hạ tầng và tự động kích hoạt cảnh báo theo luật tương quan (Correlation Rules)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"SIEM và trung tâm điều hành an ninh mạng SOC\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "SOC (Security Operations Center) là trung tâm điều hành an ninh mạng kết hợp Con người (SOC Analyst Tier 1/2/3), Quy trình (Playbook ứng phó) và Công nghệ (SIEM, EDR, Firewall, Threat Intelligence) để giám sát liên tục.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: SOC (Security Operations Center) là trung tâm điều hành an ninh mạng kết hợp Con người (SOC Analyst Tier 1/2/3), Quy trình (Playbook ứng phó) và Công nghệ (SIEM, EDR, Firewall, Threat Intelligence) để giám sát liên tục."
          }
        ],
        "summary": "SIEM hợp nhất và tương quan nhật ký, còn SOC biến dữ liệu cảnh báo thành hành động phòng thủ nhanh chóng và có tổ chức.",
        "references": [
          "NIST CSF 2.0 – Detect Function (DE.CM / DE.AE)",
          "Microsoft Learn – Modern SOC Operations"
        ]
      },
      {
        "id": 60,
        "title": "Bài 60. Phát hiện và phân loại hoạt động bất thường",
        "simId": "cy-sim-siem",
        "labModule": "soc",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Phát hiện và phân loại hoạt động bất thường.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Phát hiện và phân loại hoạt động bất thường trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Để nhận biết bất thường, trước hết phải hiểu \"bình thường\" là gì (Behavioral Baseline): giờ làm việc chuẩn, khối lượng tải dữ liệu trung bình, các cổng kết nối hợp lệ và vị trí đăng nhập quen thuộc.",
          "Các dấu hiệu hoạt động bất thường điển hình: đăng nhập ngoài giờ hành chính hoặc đồng thời từ hai nơi cách xa nhau (Impossible Travel), tăng vọt truy vấn DNS tới tên miền ngẫu nhiên, tải xuống lượng lớn dữ liệu đột ngột, hoặc tài khoản thường đột nhiên được thêm vào nhóm quản trị.",
          "Phân loại cảnh báo cần nhất quán theo 4 mức (Low, Medium, High, Critical) kèm cả biểu tượng, nhãn chữ và màu sắc rõ ràng để mọi thành viên SOC phản ứng đồng bộ."
        ],
        "glossary": [
          {
            "en": "Behavioral Baseline",
            "vi": "Mô hình hành vi bình thường làm chuẩn so sánh để phát hiện sai lệch"
          },
          {
            "en": "Impossible Travel",
            "vi": "Dấu hiệu đăng nhập từ hai địa điểm xa nhau trong khoảng thời gian không thể di chuyển"
          },
          {
            "en": "Data Exfiltration Indicator",
            "vi": "Dấu hiệu truyền tải lượng lớn dữ liệu ra ngoài mạng bất thường"
          },
          {
            "en": "Severity Classification",
            "vi": "Phân loại mức độ nghiêm trọng cảnh báo (Low / Medium / High / Critical)"
          }
        ],
        "diagram": {
          "title": "Quy trình Phát hiện & Phân loại Bất thường",
          "nodes": [
            "Xây dựng Đường cơ sở (Baseline)",
            "Phát hiện Lệch chuẩn (Giờ / Lưu lượng / Quyền)",
            "Xác minh Ngữ cảnh (True vs False Positive)",
            "Gán mức độ & Chuyển Ứng phó"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Tài khoản học sinh vốn chỉ truy cập từ phòng máy 07:00–17:00 bỗng xuất hiện truy vấn quản trị lúc 02:30 sáng → SOC phân loại High và yêu cầu xác minh, khóa phiên tạm thời.",
        "threatAnalysis": "Bỏ qua các bất thường nhỏ rời rạc (ví dụ một lần truy vấn DNS lạ + một lần đổi quyền nhỏ) có thể dẫn đến bỏ lỡ giai đoạn sớm của sự cố lớn.",
        "mitigations": [
          "Thiết lập cảnh báo cho các hành động đặc quyền (thêm vào Domain Admins, thay đổi luật Firewall, tắt log).",
          "Kết hợp kiểm tra ngữ cảnh nghiệp vụ trước khi kết luận là sự cố thật hay hoạt động bảo trì có lịch."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Hoàn thành 5 thử thách phân loại cảnh báo trong nhóm SOC Analyst của Cybersecurity Challenge."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng bảng tiêu chí phân loại 4 mức độ (Critical/High/Medium/Low) cho hệ thống giám sát SOC trường học."
        },
        "incidentCase": "Phát hiện lưu lượng Outbound tăng gấp 8 lần từ File Server lúc nửa đêm → Xác minh xem có phải lịch sao lưu Offsite định kỳ hay hoạt động bất thường; nếu không có lịch → Cô lập kiểm tra ngay.",
        "quiz": [
          {
            "q": "Trong bài \"Phát hiện và phân loại hoạt động bất thường\", thuật ngữ \"Behavioral Baseline\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Mô hình hành vi bình thường làm chuẩn so sánh để phát hiện sai lệch",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Behavioral Baseline\" mang nghĩa \"Mô hình hành vi bình thường làm chuẩn so sánh để phát hiện sai lệch\"."
          },
          {
            "q": "Thuật ngữ \"Impossible Travel\" trong nội dung \"Phát hiện và phân loại hoạt động bất thường\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Dấu hiệu đăng nhập từ hai địa điểm xa nhau trong khoảng thời gian không thể di chuyển",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Impossible Travel\" là \"Dấu hiệu đăng nhập từ hai địa điểm xa nhau trong khoảng thời gian không thể di chuyển\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Phát hiện và phân loại hoạt động bất thường\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Bỏ qua các bất thường nhỏ rời rạc (ví dụ một lần truy vấn DNS lạ + một lần đổi quyền nhỏ) có thể dẫn đến bỏ lỡ giai đoạn sớm của sự cố lớn.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Bỏ qua các bất thường nhỏ rời rạc (ví dụ một lần truy vấn DNS lạ + một lần đổi quyền nhỏ) có thể dẫn đến bỏ lỡ giai đoạn sớm của sự cố lớn.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Phát hiện và phân loại hoạt động bất thường\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Thiết lập cảnh báo cho các hành động đặc quyền (thêm vào Domain Admins, thay đổi luật Firewall, tắt log)."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Thiết lập cảnh báo cho các hành động đặc quyền (thêm vào Domain Admins, thay đổi luật Firewall, tắt log).\"."
          },
          {
            "q": "Nội dung của bài \"Phát hiện và phân loại hoạt động bất thường\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
            "opts": [
              "Phòng thủ, bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
              "Khai thác lỗ hổng tự động trên máy chủ công cộng",
              "Dò mật khẩu tài khoản của người dùng khác",
              "Phát tán lưu lượng lớn làm gián đoạn website bên ngoài"
            ],
            "ans": 0,
            "exp": "Mọi học liệu và phòng thực hành trên CodeHub đều tuân thủ nghiêm ngặt định hướng Blue Team — phòng thủ và bảo vệ hệ thống hợp pháp."
          },
          {
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Phát hiện và phân loại hoạt động bất thường\", cách làm đúng chuẩn an toàn là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên website bên ngoài không xin phép",
              "Thực hiện trên môi trường mô phỏng cô lập với dữ liệu giả lập và có thẩm quyền hợp pháp",
              "Sử dụng mật khẩu thật và dữ liệu thật của học sinh để thử nghiệm",
              "Vô hiệu hóa kiểm tra đầu vào để quan sát lỗi trên máy chủ thật"
            ],
            "ans": 1,
            "exp": "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập hoặc hệ thống có ủy quyền chính thức bằng văn bản."
          },
          {
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Phát hiện và phân loại hoạt động bất thường\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "MITRE ATT&CK – Detection & Analytics Overview",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: MITRE ATT&CK – Detection & Analytics Overview."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Phát hiện và phân loại hoạt động bất thường\" là gì?",
            "opts": [
              "Thay thế hoàn toàn việc đào tạo nhận thức người dùng",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Chỉ áp dụng cho doanh nghiệp lớn, không cần cho trường học",
              "Tạo thêm một lớp kiểm soát thiết yếu trong phòng thủ chiều sâu (Defense in Depth)"
            ],
            "ans": 3,
            "exp": "Không có một biện pháp đơn lẻ nào hoàn hảo — mỗi lớp bảo vệ trong Defense in Depth đều bổ trợ lẫn nhau."
          },
          {
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Phát hiện và phân loại hoạt động bất thường\"?",
            "opts": [
              "Để nhận biết bất thường, trước hết phải hiểu \"bình thường\" là gì (Behavioral Baseline): giờ làm việc chuẩn, khối lượng tải dữ liệu trung bình, các cổng kết nối hợp lệ và vị trí đăng nhập quen thuộc.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Để nhận biết bất thường, trước hết phải hiểu \"bình thường\" là gì (Behavioral Baseline): giờ làm việc chuẩn, khối lượng tải dữ liệu trung bình, các cổng kết nối hợp lệ và vị trí đăng nhập quen thuộc."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Phát hiện và phân loại hoạt động bất thường\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Các dấu hiệu hoạt động bất thường điển hình: đăng nhập ngoài giờ hành chính hoặc đồng thời từ hai nơi cách xa nhau (Impossible Travel), tăng vọt truy vấn DNS tới tên miền ngẫu nhiên, tải xuống lượng lớn dữ liệu đột ngột, hoặc tài khoản thường đột nhiên được thêm vào nhóm quản trị.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Các dấu hiệu hoạt động bất thường điển hình: đăng nhập ngoài giờ hành chính hoặc đồng thời từ hai nơi cách xa nhau (Impossible Travel), tăng vọt truy vấn DNS tới tên miền ngẫu nhiên, tải xuống lượng lớn dữ liệu đột ngột, hoặc tài khoản thường đột nhiên được thêm vào nhóm quản trị."
          }
        ],
        "summary": "So sánh liên tục với đường cơ sở bình thường và xác minh ngữ cảnh giúp phân loại chính xác hoạt động bất thường ngay từ giai đoạn sớm.",
        "references": [
          "MITRE ATT&CK – Detection & Analytics Overview",
          "NIST SP 800-137 (Information Security Continuous Monitoring)"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 15 – CHƯƠNG 15. GIÁM SÁT AN NINH MẠNG",
      "questions": [
        {
          "q": "[Chương 15 — Bài 57. IDS và IPS] Trong bài \"IDS và IPS\", thuật ngữ \"IDS (Intrusion Detection System)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Hệ thống phát hiện và cảnh báo lưu lượng bất thường (thụ động)",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"IDS (Intrusion Detection System)\" mang nghĩa \"Hệ thống phát hiện và cảnh báo lưu lượng bất thường (thụ động)\"."
        },
        {
          "q": "[Chương 15 — Bài 58. Phân tích nhật ký hệ thống] Trong bài \"Phân tích nhật ký hệ thống\", thuật ngữ \"Syslog / Windows Event Log\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Các chuẩn ghi nhận nhật ký sự kiện trên Linux, thiết bị mạng và Windows",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Syslog / Windows Event Log\" mang nghĩa \"Các chuẩn ghi nhận nhật ký sự kiện trên Linux, thiết bị mạng và Windows\"."
        },
        {
          "q": "[Chương 15 — Bài 59. SIEM và trung tâm điều hành an ninh mạng SOC] Trong bài \"SIEM và trung tâm điều hành an ninh mạng SOC\", thuật ngữ \"SIEM\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Hệ thống quản lý thông tin và sự kiện bảo mật, tương quan nhật ký tập trung",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"SIEM\" mang nghĩa \"Hệ thống quản lý thông tin và sự kiện bảo mật, tương quan nhật ký tập trung\"."
        },
        {
          "q": "[Chương 15 — Bài 60. Phát hiện và phân loại hoạt động bất thường] Trong bài \"Phát hiện và phân loại hoạt động bất thường\", thuật ngữ \"Behavioral Baseline\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Mô hình hành vi bình thường làm chuẩn so sánh để phát hiện sai lệch",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Behavioral Baseline\" mang nghĩa \"Mô hình hành vi bình thường làm chuẩn so sánh để phát hiện sai lệch\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 15 (CHƯƠNG 15. GIÁM SÁT AN NINH MẠNG), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 15. GIÁM SÁT AN NINH MẠNG.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 15 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
