/* Học viện CodeHub — Cybersecurity Curriculum (CYBER_CHAPTERS_P4) */
(function(g){
  g.CYBER_CHAPTERS_P4 = [
  {
    "id": 16,
    "title": "CHƯƠNG 16. ỨNG PHÓ SỰ CỐ AN NINH MẠNG",
    "desc": "Quy trình NIST SP 800-61, phát hiện/cô lập, khắc phục/phục hồi và lập báo cáo sự cố chuyên nghiệp.",
    "lessons": [
      {
        "id": 61,
        "title": "Bài 61. Quy trình ứng phó sự cố",
        "simId": "cy-sim-ir",
        "labModule": "incident",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Quy trình ứng phó sự cố.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Quy trình ứng phó sự cố trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Theo chuẩn NIST SP 800-61 Rev. 2, vòng đời Ứng phó sự cố an ninh mạng (Incident Response — IR) gồm 4 giai đoạn khép kín: (1) Chuẩn bị (Preparation); (2) Phát hiện & Phân tích (Detection & Analysis); (3) Cô lập, Loại bỏ & Phục hồi (Containment, Eradication & Recovery); (4) Bài học sau sự cố (Post-Incident Activity).",
          "Giai đoạn Chuẩn bị là quan trọng nhất nhưng thường bị xem nhẹ: sẵn sàng danh bạ liên hệ khẩn cấp, kịch bản Playbook, bản sao lưu sạch và công cụ thu thập nhật ký trước khi sự cố xảy ra.",
          "Một quy trình IR rõ ràng giúp đội ngũ giữ bình tĩnh, tránh thao tác vội vàng làm mất chứng cứ hoặc gây gián đoạn dịch vụ nặng hơn."
        ],
        "glossary": [
          {
            "en": "Incident Response (IR)",
            "vi": "Quy trình có tổ chức để phát hiện, xử lý và phục hồi sau sự cố an ninh mạng"
          },
          {
            "en": "CSIRT",
            "vi": "Đội ứng cứu sự cố an ninh mạng của tổ chức"
          },
          {
            "en": "Containment",
            "vi": "Cô lập phạm vi ảnh hưởng để ngăn sự cố lan sang hệ thống khác"
          },
          {
            "en": "Lessons Learned",
            "vi": "Họp rút kinh nghiệm và cải tiến quy trình/cấu hình sau khi đóng sự cố"
          }
        ],
        "diagram": {
          "title": "Vòng đời Ứng phó Sự cố NIST SP 800-61",
          "nodes": [
            "1. Chuẩn bị (Preparation)",
            "2. Phát hiện & Phân tích",
            "3. Cô lập – Loại bỏ – Phục hồi",
            "4. Bài học & Cải tiến"
          ]
        },
        "visualGuide": "Mở phân hệ \"incident\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trường học chuẩn bị sẵn sổ tay liên hệ khẩn cấp (Ban giám hiệu, IT, đơn vị ứng cứu VNCERT/CC khi cần) và diễn tập kịch bản sự cố giả lập mỗi năm học.",
        "threatAnalysis": "Xử lý sự cố theo cảm tính không có quy trình dẫn đến xóa nhầm chứng cứ, phục hồi lại hệ thống còn lỗ hổng cũ hoặc chậm thông báo cho các bên liên quan.",
        "mitigations": [
          "Ban hành Kế hoạch Ứng phó Sự cố (IRP) ngắn gọn, dễ thực thi và tổ chức diễn tập bàn giấy (Tabletop Exercise) định kỳ.",
          "Phân công rõ đầu mối kỹ thuật, đầu mối truyền thông và đầu mối lãnh đạo phê duyệt."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Chạy mô phỏng Quy trình Ứng phó Sự cố NIST SP 800-61 và sắp xếp đúng thứ tự các bước xử lý."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thành 3 kịch bản ứng phó sự cố đầu tiên trong Incident Response Lab theo đúng quy trình 10 bước."
        },
        "incidentCase": "Phát hiện sự cố nghi ngờ rò rỉ dữ liệu → Kích hoạt ngay bước 1–2 (ghi nhận, phân tích phạm vi) thay vì tự ý khởi động lại máy chủ làm mất dữ liệu bộ nhớ.",
        "quiz": [
          {
            "q": "Trong bài \"Quy trình ứng phó sự cố\", thuật ngữ \"Incident Response (IR)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Quy trình có tổ chức để phát hiện, xử lý và phục hồi sau sự cố an ninh mạng",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Incident Response (IR)\" mang nghĩa \"Quy trình có tổ chức để phát hiện, xử lý và phục hồi sau sự cố an ninh mạng\"."
          },
          {
            "q": "Thuật ngữ \"CSIRT\" trong nội dung \"Quy trình ứng phó sự cố\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Đội ứng cứu sự cố an ninh mạng của tổ chức",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"CSIRT\" là \"Đội ứng cứu sự cố an ninh mạng của tổ chức\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Quy trình ứng phó sự cố\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Xử lý sự cố theo cảm tính không có quy trình dẫn đến xóa nhầm chứng cứ, phục hồi lại hệ thống còn lỗ hổng cũ hoặc chậm thông báo cho các bên liên quan.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Xử lý sự cố theo cảm tính không có quy trình dẫn đến xóa nhầm chứng cứ, phục hồi lại hệ thống còn lỗ hổng cũ hoặc chậm thông báo cho các bên liên quan.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Quy trình ứng phó sự cố\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Ban hành Kế hoạch Ứng phó Sự cố (IRP) ngắn gọn, dễ thực thi và tổ chức diễn tập bàn giấy (Tabletop Exercise) định kỳ."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Ban hành Kế hoạch Ứng phó Sự cố (IRP) ngắn gọn, dễ thực thi và tổ chức diễn tập bàn giấy (Tabletop Exercise) định kỳ.\"."
          },
          {
            "q": "Nội dung của bài \"Quy trình ứng phó sự cố\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Quy trình ứng phó sự cố\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Quy trình ứng phó sự cố\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-61 Rev. 2 (Computer Security Incident Handling Guide)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-61 Rev. 2 (Computer Security Incident Handling Guide)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Quy trình ứng phó sự cố\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Quy trình ứng phó sự cố\"?",
            "opts": [
              "Theo chuẩn NIST SP 800-61 Rev. 2, vòng đời Ứng phó sự cố an ninh mạng (Incident Response — IR) gồm 4 giai đoạn khép kín: (1) Chuẩn bị (Preparation); (2) Phát hiện & Phân tích (Detection & Analysis); (3) Cô lập, Loại bỏ & Phục hồi (Containment, Eradication & Recovery); (4) Bài học sau sự cố (Post-Incident Activity).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Theo chuẩn NIST SP 800-61 Rev. 2, vòng đời Ứng phó sự cố an ninh mạng (Incident Response — IR) gồm 4 giai đoạn khép kín: (1) Chuẩn bị (Preparation); (2) Phát hiện & Phân tích (Detection & Analysis); (3) Cô lập, Loại bỏ & Phục hồi (Containment, Eradication & Recovery); (4) Bài học sau sự cố (Post-Incident Activity)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Quy trình ứng phó sự cố\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Giai đoạn Chuẩn bị là quan trọng nhất nhưng thường bị xem nhẹ: sẵn sàng danh bạ liên hệ khẩn cấp, kịch bản Playbook, bản sao lưu sạch và công cụ thu thập nhật ký trước khi sự cố xảy ra.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Giai đoạn Chuẩn bị là quan trọng nhất nhưng thường bị xem nhẹ: sẵn sàng danh bạ liên hệ khẩn cấp, kịch bản Playbook, bản sao lưu sạch và công cụ thu thập nhật ký trước khi sự cố xảy ra."
          }
        ],
        "summary": "Tuân thủ 4 giai đoạn NIST SP 800-61 biến phản ứng hoảng loạn thành quy trình ứng phó kỷ luật, nhanh chóng và hiệu quả.",
        "references": [
          "NIST SP 800-61 Rev. 2 (Computer Security Incident Handling Guide)",
          "CISA Federal Government Cybersecurity Incident & Vulnerability Response Playbooks"
        ]
      },
      {
        "id": 62,
        "title": "Bài 62. Phát hiện, phân tích và cô lập sự cố",
        "simId": "cy-sim-ir",
        "labModule": "incident",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Phát hiện, phân tích và cô lập sự cố.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Phát hiện, phân tích và cô lập sự cố trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Khi tiếp nhận cảnh báo, bước đầu tiên là xác minh sự cố thật hay cảnh báo giả (True vs False Positive), xác định phạm vi ảnh hưởng (những máy nào, tài khoản nào, dữ liệu nào bị tác động) và ghi chép mốc thời gian chính xác.",
          "Cô lập (Containment) chia làm 2 bước: Cô lập ngắn hạn (ngắt máy trạm khỏi mạng/VLAN cách ly, chặn IP/tài khoản bị ảnh hưởng, thu hồi phiên/API key bị lộ) nhằm chặn thiệt hại lan rộng ngay lập tức; và Cô lập dài hạn trong khi chuẩn bị hệ thống sạch thay thế.",
          "Trong quá trình cô lập, cần giữ nguyên chứng cứ nhật ký và không tắt nguồn đột ngột nếu hệ thống cần phục vụ điều tra nguyên nhân gốc."
        ],
        "glossary": [
          {
            "en": "Short-Term Containment",
            "vi": "Biện pháp cô lập tức thời nhằm chặn sự cố lan rộng ngay lập tức"
          },
          {
            "en": "Quarantine VLAN",
            "vi": "Vùng mạng cách ly tạm thời cho thiết bị nghi nhiễm sự cố"
          },
          {
            "en": "Credential Revocation",
            "vi": "Thu hồi ngay mật khẩu, token phiên hoặc API Key nghi bị lộ"
          },
          {
            "en": "Scope Assessment",
            "vi": "Đánh giá đầy đủ phạm vi thiết bị, tài khoản và dữ liệu bị ảnh hưởng"
          }
        ],
        "diagram": {
          "title": "Chuỗi Phát hiện → Phân tích → Cô lập An toàn",
          "nodes": [
            "Xác minh Cảnh báo & Log",
            "Khoanh vùng Phạm vi ảnh hưởng",
            "Cách ly Thiết bị / Thu hồi Token",
            "Bảo toàn Chứng cứ"
          ]
        },
        "visualGuide": "Mở phân hệ \"incident\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Khi tài khoản quản trị bị đăng nhập lạ từ ngoài giờ: lập tức thu hồi phiên đăng nhập (Revoke Sessions), khóa tạm tài khoản, đổi mật khẩu + bật MFA rồi mới rà soát nhật ký thay đổi.",
        "threatAnalysis": "Cô lập quá chậm khiến sự cố lan sang toàn mạng, hoặc vội xóa máy mà không sao lưu log khiến không bao giờ tìm ra lỗ hổng ban đầu.",
        "mitigations": [
          "Chuẩn bị sẵn VLAN cách ly (Quarantine) và quyền thu hồi phiên/API Key nhanh cho đội SOC.",
          "Ghi nhật ký mọi hành động ứng phó theo mốc thời gian thực."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong Incident Response Lab, thực hiện cô lập thiết bị giả lập và thu hồi thông tin xác thực mẫu trên 2 tình huống."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích chéo nhật ký Firewall và Đăng nhập trong SOC Lab để xác định chính xác máy trạm khởi phát bất thường."
        },
        "incidentCase": "Máy trạm PM02-PC05 gửi nhiều yêu cầu kết nối bất thường sang Server Farm → Chuyển sang trạng thái Cô lập trong Lab, giữ nguyên log để phân tích nguồn gốc.",
        "quiz": [
          {
            "q": "Trong bài \"Phát hiện, phân tích và cô lập sự cố\", thuật ngữ \"Short-Term Containment\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Biện pháp cô lập tức thời nhằm chặn sự cố lan rộng ngay lập tức",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Short-Term Containment\" mang nghĩa \"Biện pháp cô lập tức thời nhằm chặn sự cố lan rộng ngay lập tức\"."
          },
          {
            "q": "Thuật ngữ \"Quarantine VLAN\" trong nội dung \"Phát hiện, phân tích và cô lập sự cố\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Vùng mạng cách ly tạm thời cho thiết bị nghi nhiễm sự cố",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Quarantine VLAN\" là \"Vùng mạng cách ly tạm thời cho thiết bị nghi nhiễm sự cố\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Phát hiện, phân tích và cô lập sự cố\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Cô lập quá chậm khiến sự cố lan sang toàn mạng, hoặc vội xóa máy mà không sao lưu log khiến không bao giờ tìm ra lỗ hổng ban đầu.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Cô lập quá chậm khiến sự cố lan sang toàn mạng, hoặc vội xóa máy mà không sao lưu log khiến không bao giờ tìm ra lỗ hổng ban đầu.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Phát hiện, phân tích và cô lập sự cố\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Chuẩn bị sẵn VLAN cách ly (Quarantine) và quyền thu hồi phiên/API Key nhanh cho đội SOC."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Chuẩn bị sẵn VLAN cách ly (Quarantine) và quyền thu hồi phiên/API Key nhanh cho đội SOC.\"."
          },
          {
            "q": "Nội dung của bài \"Phát hiện, phân tích và cô lập sự cố\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Phát hiện, phân tích và cô lập sự cố\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Phát hiện, phân tích và cô lập sự cố\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-61 Rev. 2 – Section 3.2 & 3.3",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-61 Rev. 2 – Section 3.2 & 3.3."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Phát hiện, phân tích và cô lập sự cố\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Phát hiện, phân tích và cô lập sự cố\"?",
            "opts": [
              "Khi tiếp nhận cảnh báo, bước đầu tiên là xác minh sự cố thật hay cảnh báo giả (True vs False Positive), xác định phạm vi ảnh hưởng (những máy nào, tài khoản nào, dữ liệu nào bị tác động) và ghi chép mốc thời gian chính xác.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Khi tiếp nhận cảnh báo, bước đầu tiên là xác minh sự cố thật hay cảnh báo giả (True vs False Positive), xác định phạm vi ảnh hưởng (những máy nào, tài khoản nào, dữ liệu nào bị tác động) và ghi chép mốc thời gian chính xác."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Phát hiện, phân tích và cô lập sự cố\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Cô lập (Containment) chia làm 2 bước: Cô lập ngắn hạn (ngắt máy trạm khỏi mạng/VLAN cách ly, chặn IP/tài khoản bị ảnh hưởng, thu hồi phiên/API key bị lộ) nhằm chặn thiệt hại lan rộng ngay lập tức; và Cô lập dài hạn trong khi chuẩn bị hệ thống sạch thay thế.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Cô lập (Containment) chia làm 2 bước: Cô lập ngắn hạn (ngắt máy trạm khỏi mạng/VLAN cách ly, chặn IP/tài khoản bị ảnh hưởng, thu hồi phiên/API key bị lộ) nhằm chặn thiệt hại lan rộng ngay lập tức; và Cô lập dài hạn trong khi chuẩn bị hệ thống sạch thay thế."
          }
        ],
        "summary": "Phân tích chính xác phạm vi và cô lập kịp thời vừa chặn đứng thiệt hại vừa bảo toàn chứng cứ phục vụ loại bỏ tận gốc.",
        "references": [
          "NIST SP 800-61 Rev. 2 – Section 3.2 & 3.3",
          "SANS Incident Handler's Handbook"
        ]
      },
      {
        "id": 63,
        "title": "Bài 63. Khắc phục, phục hồi và xác minh hệ thống",
        "simId": "cy-sim-backup",
        "labModule": "incident",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Khắc phục, phục hồi và xác minh hệ thống.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Khắc phục, phục hồi và xác minh hệ thống trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Loại bỏ nguyên nhân gốc (Eradication) đòi hỏi xử lý triệt để điểm yếu đã dẫn đến sự cố: vá lỗ hổng phần mềm, sửa cấu hình Firewall/RLS sai, gỡ bỏ phần mềm không hợp lệ, đổi toàn bộ khóa/mật khẩu bị ảnh hưởng và xây dựng lại máy từ bộ cài sạch nếu cần.",
          "Phục hồi (Recovery) đưa hệ thống trở lại vận hành từng bước từ bản sao lưu đã xác minh sạch, kiểm tra tính toàn vẹn dữ liệu (SHA-256) và ưu tiên khôi phục các dịch vụ trọng yếu trước.",
          "Xác minh sau phục hồi (Validation & Enhanced Monitoring) theo dõi sát nhật ký hệ thống trong nhiều ngày kế tiếp để bảo đảm sự cố không tái diễn."
        ],
        "glossary": [
          {
            "en": "Eradication",
            "vi": "Loại bỏ hoàn toàn nguyên nhân gốc và thành phần gây sự cố khỏi hệ thống"
          },
          {
            "en": "Clean Rebuild",
            "vi": "Cài đặt lại hệ thống từ nguồn sạch tin cậy thay vì chỉ dọn dẹp bề mặt"
          },
          {
            "en": "Recovery Validation",
            "vi": "Kiểm thử chức năng, phân quyền và toàn vẹn trước khi mở lại cho người dùng"
          },
          {
            "en": "Root Cause Analysis (RCA)",
            "vi": "Phân tích tìm ra nguyên nhân gốc rễ để ngăn sự cố lặp lại"
          }
        ],
        "diagram": {
          "title": "3 Bước Khắc phục – Phục hồi – Xác minh",
          "nodes": [
            "1. Sửa lỗ hổng / Cấu hình gốc",
            "2. Phục hồi từ Backup sạch",
            "3. Kiểm tra Toàn vẹn & Quyền",
            "4. Giám sát tăng cường sau mở lại"
          ]
        },
        "visualGuide": "Mở phân hệ \"incident\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Sau khi sửa cấu hình Firewall và khôi phục tệp dữ liệu từ bản Backup đêm trước, đội IT kiểm tra lại mã băm, chạy thử truy cập với từng vai trò và theo dõi SIEM liên tục 72 giờ.",
        "threatAnalysis": "Khôi phục dữ liệu từ bản sao lưu lên hệ thống chưa vá lỗ hổng gốc khiến sự cố nhanh chóng lặp lại y hệt.",
        "mitigations": [
          "Luôn khắc phục nguyên nhân gốc (vá lỗi, sửa cấu hình, đổi khóa) TRƯỚC khi mở lại kết nối dịch vụ.",
          "Xác minh toàn vẹn dữ liệu và kiểm thử hoạt động đầy đủ trước khi bàn giao lại cho người dùng."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Hoàn thành các bước Khắc phục cấu hình, Phục hồi và Xác minh trên 2 kịch bản trong Incident Response Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Kết hợp Database Security Lab (Backup/Restore) và Firewall Lab để đưa hệ thống mẫu từ trạng thái sự cố về 100% an toàn."
        },
        "incidentCase": "Website vừa phục hồi sau cấu hình sai quyền truy cập → Chạy lại bộ kiểm tra phân quyền, xác minh 403 cho tài khoản không đủ quyền và bật log cảnh báo.",
        "quiz": [
          {
            "q": "Trong bài \"Khắc phục, phục hồi và xác minh hệ thống\", thuật ngữ \"Eradication\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Loại bỏ hoàn toàn nguyên nhân gốc và thành phần gây sự cố khỏi hệ thống",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Eradication\" mang nghĩa \"Loại bỏ hoàn toàn nguyên nhân gốc và thành phần gây sự cố khỏi hệ thống\"."
          },
          {
            "q": "Thuật ngữ \"Clean Rebuild\" trong nội dung \"Khắc phục, phục hồi và xác minh hệ thống\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Cài đặt lại hệ thống từ nguồn sạch tin cậy thay vì chỉ dọn dẹp bề mặt",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Clean Rebuild\" là \"Cài đặt lại hệ thống từ nguồn sạch tin cậy thay vì chỉ dọn dẹp bề mặt\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Khắc phục, phục hồi và xác minh hệ thống\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Khôi phục dữ liệu từ bản sao lưu lên hệ thống chưa vá lỗ hổng gốc khiến sự cố nhanh chóng lặp lại y hệt.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Khôi phục dữ liệu từ bản sao lưu lên hệ thống chưa vá lỗ hổng gốc khiến sự cố nhanh chóng lặp lại y hệt.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Khắc phục, phục hồi và xác minh hệ thống\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Luôn khắc phục nguyên nhân gốc (vá lỗi, sửa cấu hình, đổi khóa) TRƯỚC khi mở lại kết nối dịch vụ."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Luôn khắc phục nguyên nhân gốc (vá lỗi, sửa cấu hình, đổi khóa) TRƯỚC khi mở lại kết nối dịch vụ.\"."
          },
          {
            "q": "Nội dung của bài \"Khắc phục, phục hồi và xác minh hệ thống\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Khắc phục, phục hồi và xác minh hệ thống\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Khắc phục, phục hồi và xác minh hệ thống\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-61 Rev. 2 – Section 3.3.4",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-61 Rev. 2 – Section 3.3.4."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Khắc phục, phục hồi và xác minh hệ thống\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Khắc phục, phục hồi và xác minh hệ thống\"?",
            "opts": [
              "Loại bỏ nguyên nhân gốc (Eradication) đòi hỏi xử lý triệt để điểm yếu đã dẫn đến sự cố: vá lỗ hổng phần mềm, sửa cấu hình Firewall/RLS sai, gỡ bỏ phần mềm không hợp lệ, đổi toàn bộ khóa/mật khẩu bị ảnh hưởng và xây dựng lại máy từ bộ cài sạch nếu cần.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Loại bỏ nguyên nhân gốc (Eradication) đòi hỏi xử lý triệt để điểm yếu đã dẫn đến sự cố: vá lỗ hổng phần mềm, sửa cấu hình Firewall/RLS sai, gỡ bỏ phần mềm không hợp lệ, đổi toàn bộ khóa/mật khẩu bị ảnh hưởng và xây dựng lại máy từ bộ cài sạch nếu cần."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Khắc phục, phục hồi và xác minh hệ thống\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Phục hồi (Recovery) đưa hệ thống trở lại vận hành từng bước từ bản sao lưu đã xác minh sạch, kiểm tra tính toàn vẹn dữ liệu (SHA-256) và ưu tiên khôi phục các dịch vụ trọng yếu trước.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Phục hồi (Recovery) đưa hệ thống trở lại vận hành từng bước từ bản sao lưu đã xác minh sạch, kiểm tra tính toàn vẹn dữ liệu (SHA-256) và ưu tiên khôi phục các dịch vụ trọng yếu trước."
          }
        ],
        "summary": "Phục hồi chỉ thực sự hoàn tất khi nguyên nhân gốc đã bị loại bỏ, dữ liệu sạch đã được xác minh và hệ thống được giám sát chặt sau vận hành lại.",
        "references": [
          "NIST SP 800-61 Rev. 2 – Section 3.3.4",
          "NIST SP 800-184 (Guide for Cybersecurity Event Recovery)"
        ]
      },
      {
        "id": 64,
        "title": "Bài 64. Viết báo cáo sự cố an ninh mạng",
        "simId": "cy-sim-ir",
        "labModule": "toolkit",
        "domain": "ethics",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Viết báo cáo sự cố an ninh mạng.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Viết báo cáo sự cố an ninh mạng trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Báo cáo sự cố an ninh mạng (Incident Report) là tài liệu chính thức ghi nhận toàn bộ diễn biến sự cố một cách khách quan, chính xác và có cấu trúc để lãnh đạo ra quyết định, đội kỹ thuật rút kinh nghiệm và đáp ứng yêu cầu tuân thủ pháp luật.",
          "Một báo cáo chuẩn gồm 7 phần: (1) Tóm tắt điều hành (Executive Summary); (2) Thông tin phân loại & Mức độ nghiêm trọng; (3) Dòng thời gian sự kiện (Timeline); (4) Nguyên nhân gốc (RCA); (5) Phạm vi tác động; (6) Các hành động cô lập & khắc phục đã thực hiện; (7) Khuyến nghị phòng ngừa dài hạn.",
          "Báo cáo phải phân biệt rõ giữa dữ kiện đã xác minh bằng log (Fact) với giả thuyết ban đầu, tuyệt đối không đổ lỗi cá nhân mà tập trung cải thiện hệ thống và quy trình."
        ],
        "glossary": [
          {
            "en": "Executive Summary",
            "vi": "Phần tóm tắt ngắn gọn, phi kỹ thuật dành cho lãnh đạo nắm nhanh tình hình"
          },
          {
            "en": "Incident Timeline",
            "vi": "Bảng diễn biến sự kiện theo trình tự thời gian chuẩn xác (UTC/UTC+7)"
          },
          {
            "en": "Blameless Postmortem",
            "vi": "Rút kinh nghiệm không đổ lỗi cá nhân, tập trung cải thiện hệ thống và quy trình"
          },
          {
            "en": "Corrective Action Plan",
            "vi": "Kế hoạch hành động khắc phục và phòng ngừa kèm người phụ trách, thời hạn"
          }
        ],
        "diagram": {
          "title": "Cấu trúc Báo cáo Sự cố An ninh mạng Chuẩn",
          "nodes": [
            "Tóm tắt & Phân loại mức độ",
            "Dòng thời gian (Timeline)",
            "Nguyên nhân gốc & Phạm vi",
            "Khắc phục & Kế hoạch Phòng ngừa"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Sau sự cố giả lập lộ API Key mẫu, chuyên viên hoàn thiện báo cáo sự cố chỉ rõ thời điểm phát hiện, thời điểm thu hồi khóa, tác động = 0 dữ liệu thật bị lộ và hành động phòng ngừa (thêm bước Secret Scanning).",
        "threatAnalysis": "Không lập báo cáo sau sự cố hoặc ghi nhận thiếu dòng thời gian làm mất cơ hội cải tiến khiến tổ chức liên tục lặp lại cùng một sai sót.",
        "mitigations": [
          "Sử dụng mẫu báo cáo sự cố chuẩn hóa ngay khi đóng mỗi sự cố mức Medium trở lên.",
          "Theo dõi tiến độ thực hiện các khuyến nghị phòng ngừa sau 30 ngày."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Incident Report Generator trong Security Toolkit, điền thông tin một sự cố giả lập và xuất báo cáo chuẩn."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thiện báo cáo đầy đủ 7 phần cho kịch bản \"Tài khoản quản trị đăng nhập bất thường\" từ dữ liệu SOC Lab."
        },
        "incidentCase": "Ban giám hiệu yêu cầu báo cáo nhanh trong 15 phút về sự cố gián đoạn cổng học tập → Viết Executive Summary ngắn gọn 5 dòng nêu rõ: chuyện gì xảy ra, mức ảnh hưởng, đang làm gì và dự kiến khôi phục.",
        "quiz": [
          {
            "q": "Trong bài \"Viết báo cáo sự cố an ninh mạng\", thuật ngữ \"Executive Summary\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Phần tóm tắt ngắn gọn, phi kỹ thuật dành cho lãnh đạo nắm nhanh tình hình",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Executive Summary\" mang nghĩa \"Phần tóm tắt ngắn gọn, phi kỹ thuật dành cho lãnh đạo nắm nhanh tình hình\"."
          },
          {
            "q": "Thuật ngữ \"Incident Timeline\" trong nội dung \"Viết báo cáo sự cố an ninh mạng\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Bảng diễn biến sự kiện theo trình tự thời gian chuẩn xác (UTC/UTC+7)",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Incident Timeline\" là \"Bảng diễn biến sự kiện theo trình tự thời gian chuẩn xác (UTC/UTC+7)\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Viết báo cáo sự cố an ninh mạng\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Không lập báo cáo sau sự cố hoặc ghi nhận thiếu dòng thời gian làm mất cơ hội cải tiến khiến tổ chức liên tục lặp lại cùng một sai sót.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Không lập báo cáo sau sự cố hoặc ghi nhận thiếu dòng thời gian làm mất cơ hội cải tiến khiến tổ chức liên tục lặp lại cùng một sai sót.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Viết báo cáo sự cố an ninh mạng\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Sử dụng mẫu báo cáo sự cố chuẩn hóa ngay khi đóng mỗi sự cố mức Medium trở lên."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Sử dụng mẫu báo cáo sự cố chuẩn hóa ngay khi đóng mỗi sự cố mức Medium trở lên.\"."
          },
          {
            "q": "Nội dung của bài \"Viết báo cáo sự cố an ninh mạng\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Viết báo cáo sự cố an ninh mạng\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Viết báo cáo sự cố an ninh mạng\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-61 Rev. 2 – Post-Incident Activity",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-61 Rev. 2 – Post-Incident Activity."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Viết báo cáo sự cố an ninh mạng\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Viết báo cáo sự cố an ninh mạng\"?",
            "opts": [
              "Báo cáo sự cố an ninh mạng (Incident Report) là tài liệu chính thức ghi nhận toàn bộ diễn biến sự cố một cách khách quan, chính xác và có cấu trúc để lãnh đạo ra quyết định, đội kỹ thuật rút kinh nghiệm và đáp ứng yêu cầu tuân thủ pháp luật.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Báo cáo sự cố an ninh mạng (Incident Report) là tài liệu chính thức ghi nhận toàn bộ diễn biến sự cố một cách khách quan, chính xác và có cấu trúc để lãnh đạo ra quyết định, đội kỹ thuật rút kinh nghiệm và đáp ứng yêu cầu tuân thủ pháp luật."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Viết báo cáo sự cố an ninh mạng\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Một báo cáo chuẩn gồm 7 phần: (1) Tóm tắt điều hành (Executive Summary); (2) Thông tin phân loại & Mức độ nghiêm trọng; (3) Dòng thời gian sự kiện (Timeline); (4) Nguyên nhân gốc (RCA); (5) Phạm vi tác động; (6) Các hành động cô lập & khắc phục đã thực hiện; (7) Khuyến nghị phòng ngừa dài hạn.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Một báo cáo chuẩn gồm 7 phần: (1) Tóm tắt điều hành (Executive Summary); (2) Thông tin phân loại & Mức độ nghiêm trọng; (3) Dòng thời gian sự kiện (Timeline); (4) Nguyên nhân gốc (RCA); (5) Phạm vi tác động; (6) Các hành động cô lập & khắc phục đã thực hiện; (7) Khuyến nghị phòng ngừa dài hạn."
          }
        ],
        "summary": "Báo cáo sự cố chuẩn mực, khách quan và định hướng cải tiến biến mỗi sự cố thành đòn bẩy nâng cấp sức đề kháng của tổ chức.",
        "references": [
          "NIST SP 800-61 Rev. 2 – Post-Incident Activity",
          "CISA Incident Reporting Guidelines"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 16 – CHƯƠNG 16. ỨNG PHÓ SỰ CỐ AN NINH MẠNG",
      "questions": [
        {
          "q": "[Chương 16 — Bài 61. Quy trình ứng phó sự cố] Trong bài \"Quy trình ứng phó sự cố\", thuật ngữ \"Incident Response (IR)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Quy trình có tổ chức để phát hiện, xử lý và phục hồi sau sự cố an ninh mạng",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Incident Response (IR)\" mang nghĩa \"Quy trình có tổ chức để phát hiện, xử lý và phục hồi sau sự cố an ninh mạng\"."
        },
        {
          "q": "[Chương 16 — Bài 62. Phát hiện, phân tích và cô lập sự cố] Trong bài \"Phát hiện, phân tích và cô lập sự cố\", thuật ngữ \"Short-Term Containment\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Biện pháp cô lập tức thời nhằm chặn sự cố lan rộng ngay lập tức",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Short-Term Containment\" mang nghĩa \"Biện pháp cô lập tức thời nhằm chặn sự cố lan rộng ngay lập tức\"."
        },
        {
          "q": "[Chương 16 — Bài 63. Khắc phục, phục hồi và xác minh hệ thống] Trong bài \"Khắc phục, phục hồi và xác minh hệ thống\", thuật ngữ \"Eradication\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nguyên nhân gốc và thành phần gây sự cố khỏi hệ thống",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Eradication\" mang nghĩa \"Loại bỏ hoàn toàn nguyên nhân gốc và thành phần gây sự cố khỏi hệ thống\"."
        },
        {
          "q": "[Chương 16 — Bài 64. Viết báo cáo sự cố an ninh mạng] Trong bài \"Viết báo cáo sự cố an ninh mạng\", thuật ngữ \"Executive Summary\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Phần tóm tắt ngắn gọn, phi kỹ thuật dành cho lãnh đạo nắm nhanh tình hình",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Executive Summary\" mang nghĩa \"Phần tóm tắt ngắn gọn, phi kỹ thuật dành cho lãnh đạo nắm nhanh tình hình\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 16 (CHƯƠNG 16. ỨNG PHÓ SỰ CỐ AN NINH MẠNG), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 16. ỨNG PHÓ SỰ CỐ AN NINH MẠNG.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 16 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 17,
    "title": "CHƯƠNG 17. ĐIỀU TRA SỐ CƠ BẢN",
    "desc": "Giới thiệu Digital Forensics, bảo toàn chứng cứ số, phân tích dòng thời gian nhật ký và lập báo cáo điều tra.",
    "lessons": [
      {
        "id": 65,
        "title": "Bài 65. Giới thiệu Digital Forensics",
        "simId": "cy-sim-hash",
        "labModule": "forensics",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Giới thiệu Digital Forensics.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Giới thiệu Digital Forensics trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Điều tra số (Digital Forensics) là lĩnh vực khoa học áp dụng các phương pháp chuẩn hóa để xác định, thu thập, bảo toàn, phân tích và trình bày chứng cứ điện tử từ máy tính, thiết bị mạng, nhật ký hoặc hệ thống lưu trữ.",
          "Khác với việc sửa lỗi IT thông thường (ưu tiên bật lại máy thật nhanh), điều tra số đặt **tính toàn vẹn của chứng cứ** lên hàng đầu: mọi phân tích phải thực hiện trên bản sao (Forensic Copy), không làm thay đổi dữ liệu gốc.",
          "Các nhánh phổ biến gồm Disk Forensics (ổ đĩa/tệp), Memory Forensics (RAM), Network Forensics (nhật ký mạng) và Log/Cloud Forensics."
        ],
        "glossary": [
          {
            "en": "Digital Forensics",
            "vi": "Khoa học điều tra, thu thập và phân tích chứng cứ điện tử"
          },
          {
            "en": "Forensic Integrity",
            "vi": "Bảo toàn nguyên trạng dữ liệu chứng cứ không bị thay đổi trong quá trình kiểm tra"
          },
          {
            "en": "Volatile Data",
            "vi": "Dữ liệu dễ bay hơi trong RAM, kết nối mạng đang mở — sẽ mất khi tắt nguồn"
          },
          {
            "en": "Artifact",
            "vi": "Dấu vết số lưu lại trên hệ thống (nhật ký, lịch sử, thuộc tính tệp)"
          }
        ],
        "diagram": {
          "title": "4 Bước Cơ bản của Điều tra số (NIST SP 800-86)",
          "nodes": [
            "1. Thu thập (Collection)",
            "2. Kiểm tra (Examination)",
            "3. Phân tích (Analysis)",
            "4. Báo cáo (Reporting)"
          ]
        },
        "visualGuide": "Mở phân hệ \"forensics\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Khi điều tra tệp báo cáo giả lập nghi bị chỉnh sửa, chuyên viên tính mã SHA-256 trước khi phân tích để chứng minh bản sao y hệt bản gốc.",
        "threatAnalysis": "Mở chỉnh sửa trực tiếp tệp gốc hoặc chạy nhiều công cụ lên máy nghi sự cố làm ghi đè mốc thời gian (Timestamp) và hủy hoại chứng cứ.",
        "mitigations": [
          "Luôn thao tác phân tích trên bản sao và đối chiếu mã băm SHA-256 ở mọi bước.",
          "Chỉ thu thập dữ liệu trong phạm vi hợp pháp, tuyệt đối không xâm phạm dữ liệu cá nhân trái phép."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Digital Forensics Lab (100% dữ liệu giả lập), xem thuộc tính tệp mẫu và kiểm tra mã băm SHA-256."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân biệt thứ tự ưu tiên thu thập (Order of Volatility — RFC 3227) giữa RAM, nhật ký mạng và ổ đĩa lưu trữ."
        },
        "incidentCase": "Phát hiện tệp bảng điểm mẫu có dấu hiệu bị sửa đổi lúc 23:10 → Kiểm tra thuộc tính Modified Time và đối chiếu mã SHA-256 với bản gốc lưu trữ.",
        "quiz": [
          {
            "q": "Trong bài \"Giới thiệu Digital Forensics\", thuật ngữ \"Digital Forensics\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Khoa học điều tra, thu thập và phân tích chứng cứ điện tử",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Digital Forensics\" mang nghĩa \"Khoa học điều tra, thu thập và phân tích chứng cứ điện tử\"."
          },
          {
            "q": "Thuật ngữ \"Forensic Integrity\" trong nội dung \"Giới thiệu Digital Forensics\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Bảo toàn nguyên trạng dữ liệu chứng cứ không bị thay đổi trong quá trình kiểm tra",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Forensic Integrity\" là \"Bảo toàn nguyên trạng dữ liệu chứng cứ không bị thay đổi trong quá trình kiểm tra\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Giới thiệu Digital Forensics\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Mở chỉnh sửa trực tiếp tệp gốc hoặc chạy nhiều công cụ lên máy nghi sự cố làm ghi đè mốc thời gian (Timestamp) và hủy hoại chứng cứ.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Mở chỉnh sửa trực tiếp tệp gốc hoặc chạy nhiều công cụ lên máy nghi sự cố làm ghi đè mốc thời gian (Timestamp) và hủy hoại chứng cứ.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Giới thiệu Digital Forensics\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Luôn thao tác phân tích trên bản sao và đối chiếu mã băm SHA-256 ở mọi bước."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Luôn thao tác phân tích trên bản sao và đối chiếu mã băm SHA-256 ở mọi bước.\"."
          },
          {
            "q": "Nội dung của bài \"Giới thiệu Digital Forensics\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Giới thiệu Digital Forensics\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Giới thiệu Digital Forensics\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-86 (Guide to Integrating Forensic Techniques into Incident Response)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-86 (Guide to Integrating Forensic Techniques into Incident Response)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Giới thiệu Digital Forensics\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Giới thiệu Digital Forensics\"?",
            "opts": [
              "Điều tra số (Digital Forensics) là lĩnh vực khoa học áp dụng các phương pháp chuẩn hóa để xác định, thu thập, bảo toàn, phân tích và trình bày chứng cứ điện tử từ máy tính, thiết bị mạng, nhật ký hoặc hệ thống lưu trữ.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Điều tra số (Digital Forensics) là lĩnh vực khoa học áp dụng các phương pháp chuẩn hóa để xác định, thu thập, bảo toàn, phân tích và trình bày chứng cứ điện tử từ máy tính, thiết bị mạng, nhật ký hoặc hệ thống lưu trữ."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Giới thiệu Digital Forensics\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Khác với việc sửa lỗi IT thông thường (ưu tiên bật lại máy thật nhanh), điều tra số đặt **tính toàn vẹn của chứng cứ** lên hàng đầu: mọi phân tích phải thực hiện trên bản sao (Forensic Copy), không làm thay đổi dữ liệu gốc.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Khác với việc sửa lỗi IT thông thường (ưu tiên bật lại máy thật nhanh), điều tra số đặt **tính toàn vẹn của chứng cứ** lên hàng đầu: mọi phân tích phải thực hiện trên bản sao (Forensic Copy), không làm thay đổi dữ liệu gốc."
          }
        ],
        "summary": "Điều tra số là quá trình khoa học dựa trên bảo toàn nguyên trạng chứng cứ, xác minh mã băm và phân tích khách quan.",
        "references": [
          "NIST SP 800-86 (Guide to Integrating Forensic Techniques into Incident Response)",
          "RFC 3227 (Guidelines for Evidence Collection and Archiving)"
        ]
      },
      {
        "id": 66,
        "title": "Bài 66. Thu thập và bảo toàn chứng cứ số",
        "simId": "cy-sim-hash",
        "labModule": "forensics",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Thu thập và bảo toàn chứng cứ số.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Thu thập và bảo toàn chứng cứ số trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Nguyên tắc thu thập theo độ bay hơi (Order of Volatility — RFC 3227) ưu tiên thu thập dữ liệu dễ mất trước (bộ nhớ RAM, bảng kết nối mạng, tiến trình đang chạy) rồi mới đến dữ liệu bền vững (tệp nhật ký, ảnh ổ đĩa).",
          "Chuỗi quản lý chứng cứ (Chain of Custody) là biên bản ghi chép liên tục: ai thu thập chứng cứ, thu thập lúc nào, ở đâu, mã băm SHA-256 là gì, và quá trình bàn giao lưu giữ qua từng người — bảo đảm chứng cứ có giá trị tin cậy và không bị can thiệp.",
          "Bất kỳ sự sai lệch 1 bit nào trong quá trình sao chép cũng bị phát hiện ngay khi so sánh mã băm SHA-256."
        ],
        "glossary": [
          {
            "en": "Chain of Custody",
            "vi": "Chuỗi quản lý chứng cứ ghi nhận đầy đủ quá trình thu thập, lưu giữ và bàn giao"
          },
          {
            "en": "Order of Volatility",
            "vi": "Thứ tự thu thập từ dữ liệu dễ mất nhất (RAM) đến bền vững nhất (đĩa/backup)"
          },
          {
            "en": "Write Blocker",
            "vi": "Thiết bị/cơ chế chặn ghi bảo vệ ổ đĩa chứng cứ không bị sửa đổi khi đọc"
          },
          {
            "en": "Cryptographic Verification",
            "vi": "Xác minh tính toàn vẹn chứng cứ bằng hàm băm SHA-256"
          }
        ],
        "diagram": {
          "title": "Bảo toàn Chứng cứ bằng SHA-256 & Chain of Custody",
          "nodes": [
            "Bản gốc (Chặn ghi)",
            "Sao lưu ảnh chứng cứ + Tính SHA-256",
            "Ghi biên bản Chain of Custody",
            "Phân tích trên Bản sao đã xác minh"
          ]
        },
        "visualGuide": "Mở phân hệ \"forensics\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trong Digital Forensics Lab, mỗi tập tin chứng cứ giả lập đều có mã SHA-256 chuẩn để học viên xác minh xem tệp có bị thay đổi hay không.",
        "threatAnalysis": "Bỏ quên biên bản Chain of Custody hoặc không tính mã băm ngay lúc thu thập khiến kết quả điều tra thiếu sức thuyết phục.",
        "mitigations": [
          "Tính và ghi nhận mã SHA-256 ngay tại thời điểm thu thập chứng cứ.",
          "Lưu giữ bản gốc an toàn tách biệt với bản sao dùng để phân tích."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thực hành ghi nhận chứng cứ và điền biểu mẫu Chain of Custody mẫu trong Digital Forensics Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Dùng File Integrity Checker kiểm tra và chứng minh tệp chứng cứ giả lập không bị chỉnh sửa sau khi sao chép."
        },
        "incidentCase": "Mã băm SHA-256 của bản sao log khác với mã băm lúc thu thập → Đánh dấu bản sao không hợp lệ và thực hiện sao chép lại từ bản gốc bảo quản.",
        "quiz": [
          {
            "q": "Trong bài \"Thu thập và bảo toàn chứng cứ số\", thuật ngữ \"Chain of Custody\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Chuỗi quản lý chứng cứ ghi nhận đầy đủ quá trình thu thập, lưu giữ và bàn giao",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Chain of Custody\" mang nghĩa \"Chuỗi quản lý chứng cứ ghi nhận đầy đủ quá trình thu thập, lưu giữ và bàn giao\"."
          },
          {
            "q": "Thuật ngữ \"Order of Volatility\" trong nội dung \"Thu thập và bảo toàn chứng cứ số\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Thứ tự thu thập từ dữ liệu dễ mất nhất (RAM) đến bền vững nhất (đĩa/backup)",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Order of Volatility\" là \"Thứ tự thu thập từ dữ liệu dễ mất nhất (RAM) đến bền vững nhất (đĩa/backup)\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Thu thập và bảo toàn chứng cứ số\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Bỏ quên biên bản Chain of Custody hoặc không tính mã băm ngay lúc thu thập khiến kết quả điều tra thiếu sức thuyết phục.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Bỏ quên biên bản Chain of Custody hoặc không tính mã băm ngay lúc thu thập khiến kết quả điều tra thiếu sức thuyết phục.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Thu thập và bảo toàn chứng cứ số\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Tính và ghi nhận mã SHA-256 ngay tại thời điểm thu thập chứng cứ."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Tính và ghi nhận mã SHA-256 ngay tại thời điểm thu thập chứng cứ.\"."
          },
          {
            "q": "Nội dung của bài \"Thu thập và bảo toàn chứng cứ số\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Thu thập và bảo toàn chứng cứ số\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Thu thập và bảo toàn chứng cứ số\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "ISO/IEC 27037:2012 (Guidelines for identification, collection, acquisition and preservation of digital evidence)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: ISO/IEC 27037:2012 (Guidelines for identification, collection, acquisition and preservation of digital evidence)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Thu thập và bảo toàn chứng cứ số\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Thu thập và bảo toàn chứng cứ số\"?",
            "opts": [
              "Nguyên tắc thu thập theo độ bay hơi (Order of Volatility — RFC 3227) ưu tiên thu thập dữ liệu dễ mất trước (bộ nhớ RAM, bảng kết nối mạng, tiến trình đang chạy) rồi mới đến dữ liệu bền vững (tệp nhật ký, ảnh ổ đĩa).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Nguyên tắc thu thập theo độ bay hơi (Order of Volatility — RFC 3227) ưu tiên thu thập dữ liệu dễ mất trước (bộ nhớ RAM, bảng kết nối mạng, tiến trình đang chạy) rồi mới đến dữ liệu bền vững (tệp nhật ký, ảnh ổ đĩa)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Thu thập và bảo toàn chứng cứ số\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Chuỗi quản lý chứng cứ (Chain of Custody) là biên bản ghi chép liên tục: ai thu thập chứng cứ, thu thập lúc nào, ở đâu, mã băm SHA-256 là gì, và quá trình bàn giao lưu giữ qua từng người — bảo đảm chứng cứ có giá trị tin cậy và không bị can thiệp.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Chuỗi quản lý chứng cứ (Chain of Custody) là biên bản ghi chép liên tục: ai thu thập chứng cứ, thu thập lúc nào, ở đâu, mã băm SHA-256 là gì, và quá trình bàn giao lưu giữ qua từng người — bảo đảm chứng cứ có giá trị tin cậy và không bị can thiệp."
          }
        ],
        "summary": "Thu thập đúng thứ tự bay hơi, xác minh SHA-256 và duy trì Chain of Custody bảo đảm giá trị khoa học của mọi chứng cứ số.",
        "references": [
          "ISO/IEC 27037:2012 (Guidelines for identification, collection, acquisition and preservation of digital evidence)",
          "RFC 3227"
        ]
      },
      {
        "id": 67,
        "title": "Bài 67. Phân tích nhật ký và dòng thời gian sự kiện",
        "simId": "cy-sim-siem",
        "labModule": "forensics",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Phân tích nhật ký và dòng thời gian sự kiện.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Phân tích nhật ký và dòng thời gian sự kiện trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Phân tích dòng thời gian (Timeline Analysis) là kỹ thuật sắp xếp toàn bộ sự kiện từ nhiều nguồn (nhật ký đăng nhập, Firewall, Web, DNS, mốc thời gian tệp MACB: Modified, Accessed, Created, Born) theo một trục thời gian chuẩn hóa duy nhất.",
          "Khi đặt các mảnh ghép lên cùng một trục thời gian, mối quan hệ nhân – quả hiện ra rõ ràng: ví dụ 09:01 nhận email đáng ngờ → 09:03 kết nối tên miền lạ trong DNS Log → 09:04 tải tệp → 09:05 xuất hiện tiến trình bất thường.",
          "Cần đặc biệt lưu ý chuẩn hóa múi giờ (ví dụ tất cả về UTC+7 hoặc UTC) trước khi ghép log từ các máy chủ khác nhau."
        ],
        "glossary": [
          {
            "en": "Timeline Analysis",
            "vi": "Dựng lại trình tự sự kiện theo thời gian từ nhiều nguồn nhật ký và dấu vết"
          },
          {
            "en": "MACB Timestamps",
            "vi": "4 mốc thời gian của tệp: Sửa đổi, Truy cập, Thay đổi thuộc tính, Tạo mới"
          },
          {
            "en": "Time Normalization (UTC)",
            "vi": "Quy đổi toàn bộ nhật ký về cùng một múi giờ thống nhất trước khi phân tích"
          },
          {
            "en": "Pivot Point",
            "vi": "Sự kiện mấu chốt (như IP, tài khoản, mã băm) dùng để lần theo các dấu vết liên quan"
          }
        ],
        "diagram": {
          "title": "Ghép nối Dòng thời gian Đa nguồn (Super Timeline)",
          "nodes": [
            "Chuẩn hóa múi giờ UTC+7",
            "Gộp Log Login + DNS + Firewall + File",
            "Sắp xếp trình tự thời gian",
            "Xác định Chuỗi Nguyên nhân – Kết quả"
          ]
        },
        "visualGuide": "Mở phân hệ \"forensics\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Dựa vào dòng thời gian trong Digital Forensics Lab, học viên xác định được chính xác thời điểm tài khoản giả lập bị đăng nhập lạ trước khi tệp cấu hình bị thay đổi 2 phút.",
        "threatAnalysis": "Đọc rời rạc từng tệp nhật ký không ghép trục thời gian dễ dẫn đến kết luận sai về điểm xâm nhập đầu tiên (Patient Zero).",
        "mitigations": [
          "Đồng bộ NTP toàn hệ thống và luôn chuẩn hóa múi giờ khi xuất/ghép nhật ký.",
          "Gắn thẻ các sự kiện bất thường trên dòng thời gian để dễ kiểm chứng chéo."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong Digital Forensics Lab, sắp xếp 8 sự kiện nhật ký giả lập theo dòng thời gian và đánh dấu 3 sự kiện bất thường."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Tìm điểm xoay (Pivot Point — IP và tài khoản chung) liên kết nhật ký đăng nhập với thay đổi tệp cấu hình mẫu."
        },
        "incidentCase": "Nhật ký Web hiển thị giờ UTC còn Firewall hiển thị giờ UTC+7 → Chuẩn hóa toàn bộ về UTC+7 trước khi kết luận trình tự sự cố.",
        "quiz": [
          {
            "q": "Trong bài \"Phân tích nhật ký và dòng thời gian sự kiện\", thuật ngữ \"Timeline Analysis\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Dựng lại trình tự sự kiện theo thời gian từ nhiều nguồn nhật ký và dấu vết",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Timeline Analysis\" mang nghĩa \"Dựng lại trình tự sự kiện theo thời gian từ nhiều nguồn nhật ký và dấu vết\"."
          },
          {
            "q": "Thuật ngữ \"MACB Timestamps\" trong nội dung \"Phân tích nhật ký và dòng thời gian sự kiện\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "4 mốc thời gian của tệp: Sửa đổi, Truy cập, Thay đổi thuộc tính, Tạo mới",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"MACB Timestamps\" là \"4 mốc thời gian của tệp: Sửa đổi, Truy cập, Thay đổi thuộc tính, Tạo mới\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Phân tích nhật ký và dòng thời gian sự kiện\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Đọc rời rạc từng tệp nhật ký không ghép trục thời gian dễ dẫn đến kết luận sai về điểm xâm nhập đầu tiên (Patient Zero).",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Đọc rời rạc từng tệp nhật ký không ghép trục thời gian dễ dẫn đến kết luận sai về điểm xâm nhập đầu tiên (Patient Zero).\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Phân tích nhật ký và dòng thời gian sự kiện\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Đồng bộ NTP toàn hệ thống và luôn chuẩn hóa múi giờ khi xuất/ghép nhật ký."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Đồng bộ NTP toàn hệ thống và luôn chuẩn hóa múi giờ khi xuất/ghép nhật ký.\"."
          },
          {
            "q": "Nội dung của bài \"Phân tích nhật ký và dòng thời gian sự kiện\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Phân tích nhật ký và dòng thời gian sự kiện\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Phân tích nhật ký và dòng thời gian sự kiện\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-86 – Performing Forensic Analysis",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-86 – Performing Forensic Analysis."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Phân tích nhật ký và dòng thời gian sự kiện\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Phân tích nhật ký và dòng thời gian sự kiện\"?",
            "opts": [
              "Phân tích dòng thời gian (Timeline Analysis) là kỹ thuật sắp xếp toàn bộ sự kiện từ nhiều nguồn (nhật ký đăng nhập, Firewall, Web, DNS, mốc thời gian tệp MACB: Modified, Accessed, Created, Born) theo một trục thời gian chuẩn hóa duy nhất.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Phân tích dòng thời gian (Timeline Analysis) là kỹ thuật sắp xếp toàn bộ sự kiện từ nhiều nguồn (nhật ký đăng nhập, Firewall, Web, DNS, mốc thời gian tệp MACB: Modified, Accessed, Created, Born) theo một trục thời gian chuẩn hóa duy nhất."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Phân tích nhật ký và dòng thời gian sự kiện\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Khi đặt các mảnh ghép lên cùng một trục thời gian, mối quan hệ nhân – quả hiện ra rõ ràng: ví dụ 09:01 nhận email đáng ngờ → 09:03 kết nối tên miền lạ trong DNS Log → 09:04 tải tệp → 09:05 xuất hiện tiến trình bất thường.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Khi đặt các mảnh ghép lên cùng một trục thời gian, mối quan hệ nhân – quả hiện ra rõ ràng: ví dụ 09:01 nhận email đáng ngờ → 09:03 kết nối tên miền lạ trong DNS Log → 09:04 tải tệp → 09:05 xuất hiện tiến trình bất thường."
          }
        ],
        "summary": "Timeline Analysis biến hàng trăm dòng nhật ký rời rạc thành câu chuyện sự kiện mạch lạc, chính xác và có thể kiểm chứng.",
        "references": [
          "NIST SP 800-86 – Performing Forensic Analysis",
          "SANS Digital Forensics & Incident Response (DFIR) Poster"
        ]
      },
      {
        "id": 68,
        "title": "Bài 68. Xây dựng báo cáo điều tra số từ dữ liệu giả lập",
        "simId": "cy-sim-ir",
        "labModule": "forensics",
        "domain": "ethics",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Xây dựng báo cáo điều tra số từ dữ liệu giả lập.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Xây dựng báo cáo điều tra số từ dữ liệu giả lập trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Báo cáo điều tra số tổng hợp toàn bộ phát hiện theo cấu trúc chặt chẽ, minh bạch và có khả năng tái lập (Reproducible): bất kỳ chuyên gia độc lập nào kiểm tra lại trên cùng bộ dữ liệu và mã băm đều đi đến kết quả nhất quán.",
          "Nội dung báo cáo gồm: Mục đích & Phạm vi điều tra, Danh mục chứng cứ kèm mã băm SHA-256 & Chain of Custody, Phương pháp phân tích, Dòng thời gian chi tiết, Phát hiện chính (chỉ nêu sự thật có bằng chứng), Kết luận và Khuyến nghị cải thiện bảo mật.",
          "Ngôn ngữ báo cáo cần trung lập, rõ ràng, giải thích thuật ngữ kỹ thuật để cả lãnh đạo không chuyên CNTT cũng hiểu đúng bản chất vấn đề."
        ],
        "glossary": [
          {
            "en": "Forensic Report",
            "vi": "Báo cáo kết quả điều tra số dựa trên bằng chứng đã xác minh"
          },
          {
            "en": "Reproducibility",
            "vi": "Tính tái lập — kết quả có thể được chuyên gia khác kiểm chứng lại độc lập"
          },
          {
            "en": "Evidence Hash Table",
            "vi": "Bảng liệt kê mọi tệp chứng cứ kèm mã băm SHA-256 tương ứng"
          },
          {
            "en": "Objective Findings",
            "vi": "Các phát hiện khách quan gắn trực tiếp với nguồn log/dấu vết cụ thể"
          }
        ],
        "diagram": {
          "title": "Tiêu chuẩn Chất lượng Báo cáo Điều tra số",
          "nodes": [
            "Danh mục Chứng cứ + SHA-256",
            "Dòng thời gian đã đối chiếu",
            "Phát hiện Khách quan (Fact-based)",
            "Khuyến nghị Phòng thủ rõ ràng"
          ]
        },
        "visualGuide": "Mở phân hệ \"forensics\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Học viên hoàn thành phân tích vụ việc giả lập trong Digital Forensics Lab và tạo bản báo cáo hoàn chỉnh gồm bảng mã băm, dòng thời gian 6 mốc và 3 khuyến nghị phòng ngừa.",
        "threatAnalysis": "Đưa suy đoán chủ quan không có bằng chứng log vào báo cáo hoặc bỏ sót mã băm chứng cứ làm giảm tính tin cậy của kết luận.",
        "mitigations": [
          "Mọi kết luận trong báo cáo đều phải trích dẫn cụ thể mốc thời gian, nguồn log hoặc mã băm tệp.",
          "Kiểm tra chéo (Peer Review) báo cáo trước khi bàn giao."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Sử dụng nút Tạo báo cáo điều tra trong Digital Forensics Lab để xuất báo cáo hoàn chỉnh từ bộ dữ liệu giả lập."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Tự viết phần Tóm tắt điều hành (100 chữ) và 4 khuyến nghị kỹ thuật từ kết quả điều tra trong Lab."
        },
        "incidentCase": "Báo cáo nháp chứa nhận định chủ quan không có log chứng minh → Chỉnh sửa lại chỉ giữ các phát hiện có chứng cứ trực tiếp và tách rõ mục \"Khuyến nghị\".",
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\", thuật ngữ \"Forensic Report\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Báo cáo kết quả điều tra số dựa trên bằng chứng đã xác minh",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Forensic Report\" mang nghĩa \"Báo cáo kết quả điều tra số dựa trên bằng chứng đã xác minh\"."
          },
          {
            "q": "Thuật ngữ \"Reproducibility\" trong nội dung \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Tính tái lập — kết quả có thể được chuyên gia khác kiểm chứng lại độc lập",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Reproducibility\" là \"Tính tái lập — kết quả có thể được chuyên gia khác kiểm chứng lại độc lập\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Đưa suy đoán chủ quan không có bằng chứng log vào báo cáo hoặc bỏ sót mã băm chứng cứ làm giảm tính tin cậy của kết luận.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Đưa suy đoán chủ quan không có bằng chứng log vào báo cáo hoặc bỏ sót mã băm chứng cứ làm giảm tính tin cậy của kết luận.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Mọi kết luận trong báo cáo đều phải trích dẫn cụ thể mốc thời gian, nguồn log hoặc mã băm tệp."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Mọi kết luận trong báo cáo đều phải trích dẫn cụ thể mốc thời gian, nguồn log hoặc mã băm tệp.\"."
          },
          {
            "q": "Nội dung của bài \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-86 – Reporting",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-86 – Reporting."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\"?",
            "opts": [
              "Báo cáo điều tra số tổng hợp toàn bộ phát hiện theo cấu trúc chặt chẽ, minh bạch và có khả năng tái lập (Reproducible): bất kỳ chuyên gia độc lập nào kiểm tra lại trên cùng bộ dữ liệu và mã băm đều đi đến kết quả nhất quán.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Báo cáo điều tra số tổng hợp toàn bộ phát hiện theo cấu trúc chặt chẽ, minh bạch và có khả năng tái lập (Reproducible): bất kỳ chuyên gia độc lập nào kiểm tra lại trên cùng bộ dữ liệu và mã băm đều đi đến kết quả nhất quán."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Nội dung báo cáo gồm: Mục đích & Phạm vi điều tra, Danh mục chứng cứ kèm mã băm SHA-256 & Chain of Custody, Phương pháp phân tích, Dòng thời gian chi tiết, Phát hiện chính (chỉ nêu sự thật có bằng chứng), Kết luận và Khuyến nghị cải thiện bảo mật.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Nội dung báo cáo gồm: Mục đích & Phạm vi điều tra, Danh mục chứng cứ kèm mã băm SHA-256 & Chain of Custody, Phương pháp phân tích, Dòng thời gian chi tiết, Phát hiện chính (chỉ nêu sự thật có bằng chứng), Kết luận và Khuyến nghị cải thiện bảo mật."
          }
        ],
        "summary": "Báo cáo điều tra số chuẩn mực phải khách quan, gắn chặt bằng chứng SHA-256/log và đưa ra khuyến nghị thiết thực nâng cao an toàn hệ thống.",
        "references": [
          "NIST SP 800-86 – Reporting",
          "ISO/IEC 27042:2015 (Guidelines for the analysis and interpretation of digital evidence)"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 17 – CHƯƠNG 17. ĐIỀU TRA SỐ CƠ BẢN",
      "questions": [
        {
          "q": "[Chương 17 — Bài 65. Giới thiệu Digital Forensics] Trong bài \"Giới thiệu Digital Forensics\", thuật ngữ \"Digital Forensics\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Khoa học điều tra, thu thập và phân tích chứng cứ điện tử",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Digital Forensics\" mang nghĩa \"Khoa học điều tra, thu thập và phân tích chứng cứ điện tử\"."
        },
        {
          "q": "[Chương 17 — Bài 66. Thu thập và bảo toàn chứng cứ số] Trong bài \"Thu thập và bảo toàn chứng cứ số\", thuật ngữ \"Chain of Custody\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Chuỗi quản lý chứng cứ ghi nhận đầy đủ quá trình thu thập, lưu giữ và bàn giao",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Chain of Custody\" mang nghĩa \"Chuỗi quản lý chứng cứ ghi nhận đầy đủ quá trình thu thập, lưu giữ và bàn giao\"."
        },
        {
          "q": "[Chương 17 — Bài 67. Phân tích nhật ký và dòng thời gian sự kiện] Trong bài \"Phân tích nhật ký và dòng thời gian sự kiện\", thuật ngữ \"Timeline Analysis\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Dựng lại trình tự sự kiện theo thời gian từ nhiều nguồn nhật ký và dấu vết",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Timeline Analysis\" mang nghĩa \"Dựng lại trình tự sự kiện theo thời gian từ nhiều nguồn nhật ký và dấu vết\"."
        },
        {
          "q": "[Chương 17 — Bài 68. Xây dựng báo cáo điều tra số từ dữ liệu giả lập] Trong bài \"Xây dựng báo cáo điều tra số từ dữ liệu giả lập\", thuật ngữ \"Forensic Report\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Báo cáo kết quả điều tra số dựa trên bằng chứng đã xác minh",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Forensic Report\" mang nghĩa \"Báo cáo kết quả điều tra số dựa trên bằng chứng đã xác minh\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 17 (CHƯƠNG 17. ĐIỀU TRA SỐ CƠ BẢN), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 17. ĐIỀU TRA SỐ CƠ BẢN.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 17 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 18,
    "title": "CHƯƠNG 18. QUẢN TRỊ AN TOÀN THÔNG TIN",
    "desc": "Quản trị rủi ro, khung chuẩn ISO/IEC 27001 & NIST CSF 2.0, kiến trúc Zero Trust và xây dựng chính sách ATTT.",
    "lessons": [
      {
        "id": 69,
        "title": "Bài 69. Quản trị rủi ro an ninh mạng",
        "simId": "cy-sim-cia",
        "labModule": "toolkit",
        "domain": "foundation",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Quản trị rủi ro an ninh mạng.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Quản trị rủi ro an ninh mạng trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Quản trị rủi ro an ninh mạng (Cyber Risk Management) là quá trình liên tục nhận diện tài sản, phân tích mối đe dọa/lỗ hổng, lượng hóa mức rủi ro và lựa chọn chiến lược xử lý phù hợp với nguồn lực tổ chức.",
          "4 chiến lược xử lý rủi ro kinh điển: (1) Giảm thiểu (Mitigate — áp dụng kiểm soát kỹ thuật/quy trình); (2) Tránh né (Avoid — ngừng hoạt động quá rủi ro); (3) Chuyển giao (Transfer — bảo hiểm/thuê dịch vụ chuyên nghiệp có SLA); (4) Chấp nhận có kiểm soát (Accept — với rủi ro thấp đã được lãnh đạo phê duyệt).",
          "Không tồn tại rủi ro bằng 0 tuyệt đối; mục tiêu là đưa rủi ro về dưới ngưỡng chấp nhận (Risk Appetite) với chi phí hợp lý nhất."
        ],
        "glossary": [
          {
            "en": "Risk Register",
            "vi": "Sổ theo dõi rủi ro ghi nhận toàn bộ rủi ro, mức độ, người phụ trách và tiến độ xử lý"
          },
          {
            "en": "Risk Mitigation",
            "vi": "Áp dụng biện pháp bảo mật để hạ thấp khả năng xảy ra hoặc mức độ tác động"
          },
          {
            "en": "Risk Appetite",
            "vi": "Ngưỡng rủi ro tối đa mà lãnh đạo tổ chức sẵn sàng chấp nhận"
          },
          {
            "en": "Qualitative Risk Matrix",
            "vi": "Ma trận đánh giá rủi ro định tính (Khả năng × Tác động)"
          }
        ],
        "diagram": {
          "title": "4 Chiến lược Xử lý Rủi ro An ninh mạng",
          "nodes": [
            "Giảm thiểu (Mitigate)",
            "Tránh né (Avoid)",
            "Chuyển giao (Transfer)",
            "Chấp nhận có kiểm soát (Accept)"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Nhà trường lập Sổ rủi ro với 5 rủi ro hàng đầu (mất dữ liệu điểm, lừa đảo giáo viên, lỗi Wi-Fi, sập web thi, lộ tài khoản) và ưu tiên đầu tư trước cho Backup 3-2-1 và MFA.",
        "threatAnalysis": "Đầu tư dàn trải mua thiết bị đắt tiền nhưng bỏ quên các rủi ro cơ bản như sao lưu dữ liệu và đào tạo nhận thức.",
        "mitigations": [
          "Duy trì Risk Register cập nhật mỗi quý và gắn mỗi rủi ro lớn với một biện pháp giảm thiểu đo lường được.",
          "Báo cáo mức rủi ro bằng ngôn ngữ rõ ràng để lãnh đạo phân bổ ngân sách đúng trọng tâm."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Sử dụng Risk Assessment Calculator trong Security Toolkit tính điểm rủi ro trước và sau khi áp dụng biện pháp giảm thiểu."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng Risk Register gồm 6 rủi ro chính cho mô hình Trường học số an toàn (Secure Smart School)."
        },
        "incidentCase": "Phát hiện hệ thống thi trực tuyến thiếu phương án dự phòng khi mất điện/mạng → Đưa vào Risk Register mức Cao và áp dụng chiến lược Giảm thiểu (UPS + đường truyền dự phòng).",
        "quiz": [
          {
            "q": "Trong bài \"Quản trị rủi ro an ninh mạng\", thuật ngữ \"Risk Register\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Sổ theo dõi rủi ro ghi nhận toàn bộ rủi ro, mức độ, người phụ trách và tiến độ xử lý",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Risk Register\" mang nghĩa \"Sổ theo dõi rủi ro ghi nhận toàn bộ rủi ro, mức độ, người phụ trách và tiến độ xử lý\"."
          },
          {
            "q": "Thuật ngữ \"Risk Mitigation\" trong nội dung \"Quản trị rủi ro an ninh mạng\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Áp dụng biện pháp bảo mật để hạ thấp khả năng xảy ra hoặc mức độ tác động",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Risk Mitigation\" là \"Áp dụng biện pháp bảo mật để hạ thấp khả năng xảy ra hoặc mức độ tác động\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Quản trị rủi ro an ninh mạng\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Đầu tư dàn trải mua thiết bị đắt tiền nhưng bỏ quên các rủi ro cơ bản như sao lưu dữ liệu và đào tạo nhận thức.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Đầu tư dàn trải mua thiết bị đắt tiền nhưng bỏ quên các rủi ro cơ bản như sao lưu dữ liệu và đào tạo nhận thức.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Quản trị rủi ro an ninh mạng\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Duy trì Risk Register cập nhật mỗi quý và gắn mỗi rủi ro lớn với một biện pháp giảm thiểu đo lường được."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Duy trì Risk Register cập nhật mỗi quý và gắn mỗi rủi ro lớn với một biện pháp giảm thiểu đo lường được.\"."
          },
          {
            "q": "Nội dung của bài \"Quản trị rủi ro an ninh mạng\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Quản trị rủi ro an ninh mạng\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Quản trị rủi ro an ninh mạng\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "ISO/IEC 27005:2022 (Information security risk management)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: ISO/IEC 27005:2022 (Information security risk management)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Quản trị rủi ro an ninh mạng\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Quản trị rủi ro an ninh mạng\"?",
            "opts": [
              "Quản trị rủi ro an ninh mạng (Cyber Risk Management) là quá trình liên tục nhận diện tài sản, phân tích mối đe dọa/lỗ hổng, lượng hóa mức rủi ro và lựa chọn chiến lược xử lý phù hợp với nguồn lực tổ chức.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Quản trị rủi ro an ninh mạng (Cyber Risk Management) là quá trình liên tục nhận diện tài sản, phân tích mối đe dọa/lỗ hổng, lượng hóa mức rủi ro và lựa chọn chiến lược xử lý phù hợp với nguồn lực tổ chức."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Quản trị rủi ro an ninh mạng\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "4 chiến lược xử lý rủi ro kinh điển: (1) Giảm thiểu (Mitigate — áp dụng kiểm soát kỹ thuật/quy trình); (2) Tránh né (Avoid — ngừng hoạt động quá rủi ro); (3) Chuyển giao (Transfer — bảo hiểm/thuê dịch vụ chuyên nghiệp có SLA); (4) Chấp nhận có kiểm soát (Accept — với rủi ro thấp đã được lãnh đạo phê duyệt).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: 4 chiến lược xử lý rủi ro kinh điển: (1) Giảm thiểu (Mitigate — áp dụng kiểm soát kỹ thuật/quy trình); (2) Tránh né (Avoid — ngừng hoạt động quá rủi ro); (3) Chuyển giao (Transfer — bảo hiểm/thuê dịch vụ chuyên nghiệp có SLA); (4) Chấp nhận có kiểm soát (Accept — với rủi ro thấp đã được lãnh đạo phê duyệt)."
          }
        ],
        "summary": "Quản trị rủi ro giúp tổ chức ra quyết định bảo mật dựa trên dữ liệu, tập trung nguồn lực vào các nguy cơ quan trọng nhất.",
        "references": [
          "ISO/IEC 27005:2022 (Information security risk management)",
          "NIST SP 800-30 Rev. 1"
        ]
      },
      {
        "id": 70,
        "title": "Bài 70. Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework",
        "simId": "cy-sim-defense-depth",
        "labModule": "dashboard",
        "domain": "foundation",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "ISO/IEC 27001:2022 là tiêu chuẩn quốc tế hàng đầu về Hệ thống Quản lý An toàn Thông tin (ISMS), vận hành theo chu trình cải tiến liên tục PDCA (Plan – Do – Check – Act) với bộ 93 biện pháp kiểm soát (Annex A) chia 4 nhóm: Tổ chức, Con người, Vật lý và Công nghệ.",
          "NIST Cybersecurity Framework (CSF) 2.0 (ban hành 2024) là khung quản trị an ninh mạng trực quan gồm 6 chức năng cốt lõi: **Govern** (Quản trị — trung tâm mới bổ sung), **Identify** (Nhận diện), **Protect** (Bảo vệ), **Detect** (Phát hiện), **Respond** (Ứng phó) và **Recover** (Phục hồi).",
          "Kết hợp ISO/IEC 27001, NIST CSF 2.0 và bộ tiêu chuẩn CIS Controls v8 giúp trường học và doanh nghiệp xây dựng chương trình an toàn thông tin bài bản, có thể đo lường."
        ],
        "glossary": [
          {
            "en": "ISMS (ISO/IEC 27001)",
            "vi": "Hệ thống quản lý an toàn thông tin chuẩn hóa theo chu trình PDCA"
          },
          {
            "en": "NIST CSF 2.0",
            "vi": "Khung an ninh mạng 6 chức năng: Govern, Identify, Protect, Detect, Respond, Recover"
          },
          {
            "en": "CIS Controls v8",
            "vi": "Bộ 18 nhóm biện pháp kỹ thuật phòng thủ ưu tiên thiết thực"
          },
          {
            "en": "PDCA Cycle",
            "vi": "Chu trình Lập kế hoạch – Thực hiện – Kiểm tra – Cải tiến liên tục"
          }
        ],
        "diagram": {
          "title": "6 Chức năng Cốt lõi của NIST CSF 2.0 (2024)",
          "nodes": [
            "GOVERN (Quản trị)",
            "IDENTIFY & PROTECT",
            "DETECT (Giám sát SOC)",
            "RESPOND & RECOVER"
          ]
        },
        "visualGuide": "Mở phân hệ \"dashboard\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Phòng thực hành Cybersecurity Lab trên CodeHub được tổ chức ánh xạ trực tiếp theo 6 chức năng NIST CSF 2.0: từ Identify/Protect (Network, Firewall, Crypto, Web/DB) đến Detect (IDS/SIEM) và Respond/Recover (IR & Backup).",
        "threatAnalysis": "Triển khai bảo mật rời rạc theo phong trào không có khung chuẩn dẫn đến chồng chéo công cụ nhưng vẫn hổng những khâu cơ bản.",
        "mitigations": [
          "Áp dụng 6 chức năng NIST CSF 2.0 làm bản đồ đánh giá hiện trạng và lộ trình nâng cấp từng bước.",
          "Thực hiện kiểm tra nội bộ định kỳ theo chu trình PDCA."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Ánh xạ 12 phân hệ trong Cybersecurity Lab vào 6 chức năng của khung NIST CSF 2.0."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Đánh giá mức độ sẵn sàng của một tổ chức giáo dục mẫu theo 6 chức năng NIST CSF 2.0 và chỉ ra 3 điểm cần ưu tiên cải thiện."
        },
        "incidentCase": "Tổ chức đã đầu tư Protect (Firewall) tốt nhưng yếu hoàn toàn ở Detect và Recover → Bổ sung giám sát log tập trung và diễn tập phục hồi Backup.",
        "quiz": [
          {
            "q": "Trong bài \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\", thuật ngữ \"ISMS (ISO/IEC 27001)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Hệ thống quản lý an toàn thông tin chuẩn hóa theo chu trình PDCA",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"ISMS (ISO/IEC 27001)\" mang nghĩa \"Hệ thống quản lý an toàn thông tin chuẩn hóa theo chu trình PDCA\"."
          },
          {
            "q": "Thuật ngữ \"NIST CSF 2.0\" trong nội dung \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Khung an ninh mạng 6 chức năng: Govern, Identify, Protect, Detect, Respond, Recover",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"NIST CSF 2.0\" là \"Khung an ninh mạng 6 chức năng: Govern, Identify, Protect, Detect, Respond, Recover\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Triển khai bảo mật rời rạc theo phong trào không có khung chuẩn dẫn đến chồng chéo công cụ nhưng vẫn hổng những khâu cơ bản.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Triển khai bảo mật rời rạc theo phong trào không có khung chuẩn dẫn đến chồng chéo công cụ nhưng vẫn hổng những khâu cơ bản.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Áp dụng 6 chức năng NIST CSF 2.0 làm bản đồ đánh giá hiện trạng và lộ trình nâng cấp từng bước."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Áp dụng 6 chức năng NIST CSF 2.0 làm bản đồ đánh giá hiện trạng và lộ trình nâng cấp từng bước.\"."
          },
          {
            "q": "Nội dung của bài \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST Cybersecurity Framework (CSF) 2.0 (Feb 2024)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST Cybersecurity Framework (CSF) 2.0 (Feb 2024)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\"?",
            "opts": [
              "ISO/IEC 27001:2022 là tiêu chuẩn quốc tế hàng đầu về Hệ thống Quản lý An toàn Thông tin (ISMS), vận hành theo chu trình cải tiến liên tục PDCA (Plan – Do – Check – Act) với bộ 93 biện pháp kiểm soát (Annex A) chia 4 nhóm: Tổ chức, Con người, Vật lý và Công nghệ.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: ISO/IEC 27001:2022 là tiêu chuẩn quốc tế hàng đầu về Hệ thống Quản lý An toàn Thông tin (ISMS), vận hành theo chu trình cải tiến liên tục PDCA (Plan – Do – Check – Act) với bộ 93 biện pháp kiểm soát (Annex A) chia 4 nhóm: Tổ chức, Con người, Vật lý và Công nghệ."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "NIST Cybersecurity Framework (CSF) 2.0 (ban hành 2024) là khung quản trị an ninh mạng trực quan gồm 6 chức năng cốt lõi: **Govern** (Quản trị — trung tâm mới bổ sung), **Identify** (Nhận diện), **Protect** (Bảo vệ), **Detect** (Phát hiện), **Respond** (Ứng phó) và **Recover** (Phục hồi).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: NIST Cybersecurity Framework (CSF) 2.0 (ban hành 2024) là khung quản trị an ninh mạng trực quan gồm 6 chức năng cốt lõi: **Govern** (Quản trị — trung tâm mới bổ sung), **Identify** (Nhận diện), **Protect** (Bảo vệ), **Detect** (Phát hiện), **Respond** (Ứng phó) và **Recover** (Phục hồi)."
          }
        ],
        "summary": "ISO/IEC 27001:2022 và NIST CSF 2.0 cung cấp khung quản trị chuẩn quốc tế giúp xây dựng hệ thống an toàn thông tin bền vững.",
        "references": [
          "NIST Cybersecurity Framework (CSF) 2.0 (Feb 2024)",
          "ISO/IEC 27001:2022",
          "CIS Critical Security Controls v8"
        ]
      },
      {
        "id": 71,
        "title": "Bài 71. Zero Trust và phòng thủ nhiều lớp",
        "simId": "cy-sim-defense-depth",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Zero Trust và phòng thủ nhiều lớp.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Zero Trust và phòng thủ nhiều lớp trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mô hình \"lâu đài và hào nước\" truyền thống (tin tưởng mọi thứ bên trong mạng nội bộ) không còn đủ khi người dùng làm việc từ xa, dùng thiết bị di động và dịch vụ đám mây.",
          "Kiến trúc Zero Trust (NIST SP 800-207) dựa trên 3 nguyên tắc vàng: **(1) Không bao giờ mặc định tin cậy, luôn xác minh (Never Trust, Always Verify)**; **(2) Áp dụng đặc quyền tối thiểu (Least Privilege)**; **(3) Luôn giả định có thể xảy ra xâm nhập (Assume Breach)** để phân đoạn nhỏ và giám sát liên tục.",
          "Zero Trust kết hợp chặt chẽ với Phòng thủ nhiều lớp (Defense in Depth): nếu một lớp bị vượt qua, các lớp kế tiếp (Danh tính, Thiết bị, Mạng vi phân đoạn, Ứng dụng, Dữ liệu) vẫn đứng vững ngăn chặn."
        ],
        "glossary": [
          {
            "en": "Zero Trust Architecture (ZTA)",
            "vi": "Kiến trúc không tin cậy mặc định — xác minh tường minh mọi yêu cầu truy cập"
          },
          {
            "en": "Defense in Depth",
            "vi": "Phòng thủ nhiều lớp bổ trợ nhau từ mạng, thiết bị, ứng dụng đến dữ liệu"
          },
          {
            "en": "Micro-Segmentation",
            "vi": "Vi phân đoạn mạng cô lập từng nhóm dịch vụ/máy chủ nhỏ nhất"
          },
          {
            "en": "Assume Breach",
            "vi": "Tư duy thiết kế hệ thống sẵn sàng phát hiện và hạn chế thiệt hại nếu một lớp bị vượt qua"
          }
        ],
        "diagram": {
          "title": "5 Trụ cột Kiến trúc Zero Trust (CISA ZTMM)",
          "nodes": [
            "Danh tính (MFA/IAM)",
            "Thiết bị (An toàn/Đã vá)",
            "Mạng (Vi phân đoạn)",
            "Ứng dụng & Dữ liệu (Mã hóa/RLS)"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Ngay cả khi giáo viên ngồi trong mạng LAN trường học, truy cập hệ thống điểm vẫn yêu cầu HTTPS, xác thực MFA, kiểm tra vai trò RBAC và chính sách RLS cấp dòng.",
        "threatAnalysis": "Cho phép máy tính cắm trong mạng nội bộ truy cập tự do mọi dịch vụ mà không cần xác thực bổ sung.",
        "mitigations": [
          "Triển khai từng bước lộ trình Zero Trust: bắt đầu từ MFA + Đặc quyền tối thiểu → Phân đoạn VLAN/DMZ → Mã hóa TLS/RLS → Giám sát SIEM.",
          "Không phụ thuộc vào duy nhất tường lửa biên để bảo vệ toàn bộ tổ chức."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm mô phỏng Kiến trúc bảo mật nhiều lớp để thấy hiệu quả bảo vệ tăng lên khi kết hợp đồng bộ 5 lớp."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Đề xuất lộ trình 3 giai đoạn chuyển đổi mạng Trường học số an toàn theo mô hình Zero Trust của CISA."
        },
        "incidentCase": "Một máy trạm nội bộ bị sự cố nhưng nhờ Micro-segmentation và yêu cầu xác thực riêng từng dịch vụ, toàn bộ máy chủ cốt lõi vẫn an toàn tuyệt đối.",
        "quiz": [
          {
            "q": "Trong bài \"Zero Trust và phòng thủ nhiều lớp\", thuật ngữ \"Zero Trust Architecture (ZTA)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Kiến trúc không tin cậy mặc định — xác minh tường minh mọi yêu cầu truy cập",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Zero Trust Architecture (ZTA)\" mang nghĩa \"Kiến trúc không tin cậy mặc định — xác minh tường minh mọi yêu cầu truy cập\"."
          },
          {
            "q": "Thuật ngữ \"Defense in Depth\" trong nội dung \"Zero Trust và phòng thủ nhiều lớp\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Phòng thủ nhiều lớp bổ trợ nhau từ mạng, thiết bị, ứng dụng đến dữ liệu",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Defense in Depth\" là \"Phòng thủ nhiều lớp bổ trợ nhau từ mạng, thiết bị, ứng dụng đến dữ liệu\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Zero Trust và phòng thủ nhiều lớp\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Cho phép máy tính cắm trong mạng nội bộ truy cập tự do mọi dịch vụ mà không cần xác thực bổ sung.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Cho phép máy tính cắm trong mạng nội bộ truy cập tự do mọi dịch vụ mà không cần xác thực bổ sung.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Zero Trust và phòng thủ nhiều lớp\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Triển khai từng bước lộ trình Zero Trust: bắt đầu từ MFA + Đặc quyền tối thiểu → Phân đoạn VLAN/DMZ → Mã hóa TLS/RLS → Giám sát SIEM."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Triển khai từng bước lộ trình Zero Trust: bắt đầu từ MFA + Đặc quyền tối thiểu → Phân đoạn VLAN/DMZ → Mã hóa TLS/RLS → Giám sát SIEM.\"."
          },
          {
            "q": "Nội dung của bài \"Zero Trust và phòng thủ nhiều lớp\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Zero Trust và phòng thủ nhiều lớp\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Zero Trust và phòng thủ nhiều lớp\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST SP 800-207 (Zero Trust Architecture)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST SP 800-207 (Zero Trust Architecture)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Zero Trust và phòng thủ nhiều lớp\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Zero Trust và phòng thủ nhiều lớp\"?",
            "opts": [
              "Mô hình \"lâu đài và hào nước\" truyền thống (tin tưởng mọi thứ bên trong mạng nội bộ) không còn đủ khi người dùng làm việc từ xa, dùng thiết bị di động và dịch vụ đám mây.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Mô hình \"lâu đài và hào nước\" truyền thống (tin tưởng mọi thứ bên trong mạng nội bộ) không còn đủ khi người dùng làm việc từ xa, dùng thiết bị di động và dịch vụ đám mây."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Zero Trust và phòng thủ nhiều lớp\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Kiến trúc Zero Trust (NIST SP 800-207) dựa trên 3 nguyên tắc vàng: **(1) Không bao giờ mặc định tin cậy, luôn xác minh (Never Trust, Always Verify)**; **(2) Áp dụng đặc quyền tối thiểu (Least Privilege)**; **(3) Luôn giả định có thể xảy ra xâm nhập (Assume Breach)** để phân đoạn nhỏ và giám sát liên tục.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Kiến trúc Zero Trust (NIST SP 800-207) dựa trên 3 nguyên tắc vàng: **(1) Không bao giờ mặc định tin cậy, luôn xác minh (Never Trust, Always Verify)**; **(2) Áp dụng đặc quyền tối thiểu (Least Privilege)**; **(3) Luôn giả định có thể xảy ra xâm nhập (Assume Breach)** để phân đoạn nhỏ và giám sát liên tục."
          }
        ],
        "summary": "Zero Trust (\"luôn xác minh, quyền tối thiểu, giả định có thể bị xâm nhập\") kết hợp phòng thủ nhiều lớp là chuẩn kiến trúc an ninh mạng hiện đại.",
        "references": [
          "NIST SP 800-207 (Zero Trust Architecture)",
          "CISA Zero Trust Maturity Model v2.0"
        ]
      },
      {
        "id": 72,
        "title": "Bài 72. Xây dựng chính sách an toàn thông tin",
        "simId": "cy-sim-cia",
        "labModule": "toolkit",
        "domain": "ethics",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Xây dựng chính sách an toàn thông tin.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Xây dựng chính sách an toàn thông tin trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Chính sách an toàn thông tin (Information Security Policy) là tập quy định bằng văn bản xác định các nguyên tắc, trách nhiệm và hành vi được phép/không được phép nhằm bảo vệ tài sản thông tin của nhà trường hoặc doanh nghiệp.",
          "Hệ thống văn bản chuẩn phân 4 tầng: Chính sách cấp cao (Policy — định hướng bắt buộc), Tiêu chuẩn kỹ thuật (Standards — thông số cụ thể như mật khẩu ≥ 12 ký tự, TLS 1.3), Quy trình thực hiện (Procedures — từng bước thao tác) và Hướng dẫn khuyến nghị (Guidelines).",
          "Các chính sách thiết yếu nhất với nhà trường: Chính sách sử dụng chấp nhận được (AUP), Chính sách mật khẩu & MFA, Chính sách sao lưu dữ liệu, Chính sách bảo vệ dữ liệu học sinh và Chính sách ứng phó sự cố."
        ],
        "glossary": [
          {
            "en": "AUP (Acceptable Use Policy)",
            "vi": "Quy định sử dụng tài nguyên mạng và máy tính đúng mục đích, an toàn"
          },
          {
            "en": "Security Standard",
            "vi": "Tiêu chuẩn kỹ thuật cụ thể bắt buộc tuân thủ (mã hóa, độ dài mật khẩu, bản vá)"
          },
          {
            "en": "SOP (Standard Operating Procedure)",
            "vi": "Quy trình thao tác chuẩn từng bước cho đội vận hành và ứng phó"
          },
          {
            "en": "Compliance",
            "vi": "Sự tuân thủ các chính sách nội bộ và quy định pháp luật hiện hành"
          }
        ],
        "diagram": {
          "title": "Tháp Văn bản Quản trị An toàn Thông tin",
          "nodes": [
            "Policy (Chính sách định hướng)",
            "Standards (Tiêu chuẩn kỹ thuật)",
            "Procedures (Quy trình từng bước)",
            "Guidelines (Hướng dẫn thực hành)"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Nội quy phòng máy tin học (AUP) quy định rõ học sinh sử dụng tài khoản cá nhân riêng, không tự cài phần mềm lạ, không cắm USB chưa kiểm duyệt và đăng xuất sau giờ thực hành.",
        "threatAnalysis": "Viết chính sách dài hàng trăm trang nhưng không phổ biến cho người dùng hoặc không có tiêu chuẩn kỹ thuật đi kèm khiến chính sách chỉ nằm trên giấy.",
        "mitigations": [
          "Soạn chính sách ngắn gọn, dễ hiểu, có ví dụ thực tế và đào tạo phổ biến đầu mỗi năm học.",
          "Rà soát và cập nhật chính sách ít nhất 1 lần/năm hoặc sau mỗi thay đổi lớn về công nghệ."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Sử dụng Security Checklist trong Security Toolkit để kiểm tra các hạng mục chính sách tối thiểu cho một tổ chức."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Soạn thảo bản dự thảo Chính sách AUP & Bảo mật mật khẩu (1 trang) áp dụng cho phòng máy trường học."
        },
        "incidentCase": "Nhân viên chia sẻ tài khoản dùng chung vì chưa có quy định rõ → Ban hành chính sách \"1 người – 1 tài khoản định danh riêng\", bật MFA và truyền thông toàn đơn vị.",
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng chính sách an toàn thông tin\", thuật ngữ \"AUP (Acceptable Use Policy)\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Quy định sử dụng tài nguyên mạng và máy tính đúng mục đích, an toàn",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"AUP (Acceptable Use Policy)\" mang nghĩa \"Quy định sử dụng tài nguyên mạng và máy tính đúng mục đích, an toàn\"."
          },
          {
            "q": "Thuật ngữ \"Security Standard\" trong nội dung \"Xây dựng chính sách an toàn thông tin\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Tiêu chuẩn kỹ thuật cụ thể bắt buộc tuân thủ (mã hóa, độ dài mật khẩu, bản vá)",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Security Standard\" là \"Tiêu chuẩn kỹ thuật cụ thể bắt buộc tuân thủ (mã hóa, độ dài mật khẩu, bản vá)\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Xây dựng chính sách an toàn thông tin\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Viết chính sách dài hàng trăm trang nhưng không phổ biến cho người dùng hoặc không có tiêu chuẩn kỹ thuật đi kèm khiến chính sách chỉ nằm trên giấy.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Viết chính sách dài hàng trăm trang nhưng không phổ biến cho người dùng hoặc không có tiêu chuẩn kỹ thuật đi kèm khiến chính sách chỉ nằm trên giấy.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Xây dựng chính sách an toàn thông tin\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Soạn chính sách ngắn gọn, dễ hiểu, có ví dụ thực tế và đào tạo phổ biến đầu mỗi năm học."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Soạn chính sách ngắn gọn, dễ hiểu, có ví dụ thực tế và đào tạo phổ biến đầu mỗi năm học.\"."
          },
          {
            "q": "Nội dung của bài \"Xây dựng chính sách an toàn thông tin\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Xây dựng chính sách an toàn thông tin\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Xây dựng chính sách an toàn thông tin\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "SANS Information Security Policy Templates",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: SANS Information Security Policy Templates."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Xây dựng chính sách an toàn thông tin\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Xây dựng chính sách an toàn thông tin\"?",
            "opts": [
              "Chính sách an toàn thông tin (Information Security Policy) là tập quy định bằng văn bản xác định các nguyên tắc, trách nhiệm và hành vi được phép/không được phép nhằm bảo vệ tài sản thông tin của nhà trường hoặc doanh nghiệp.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Chính sách an toàn thông tin (Information Security Policy) là tập quy định bằng văn bản xác định các nguyên tắc, trách nhiệm và hành vi được phép/không được phép nhằm bảo vệ tài sản thông tin của nhà trường hoặc doanh nghiệp."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Xây dựng chính sách an toàn thông tin\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Hệ thống văn bản chuẩn phân 4 tầng: Chính sách cấp cao (Policy — định hướng bắt buộc), Tiêu chuẩn kỹ thuật (Standards — thông số cụ thể như mật khẩu ≥ 12 ký tự, TLS 1.3), Quy trình thực hiện (Procedures — từng bước thao tác) và Hướng dẫn khuyến nghị (Guidelines).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Hệ thống văn bản chuẩn phân 4 tầng: Chính sách cấp cao (Policy — định hướng bắt buộc), Tiêu chuẩn kỹ thuật (Standards — thông số cụ thể như mật khẩu ≥ 12 ký tự, TLS 1.3), Quy trình thực hiện (Procedures — từng bước thao tác) và Hướng dẫn khuyến nghị (Guidelines)."
          }
        ],
        "summary": "Chính sách an toàn thông tin rõ ràng, thực tế và được truyền thông đều đặn tạo nền móng văn hóa bảo mật cho cả tổ chức.",
        "references": [
          "SANS Information Security Policy Templates",
          "ISO/IEC 27001:2022 – Clause 5.2 (Policy)"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 18 – CHƯƠNG 18. QUẢN TRỊ AN TOÀN THÔNG TIN",
      "questions": [
        {
          "q": "[Chương 18 — Bài 69. Quản trị rủi ro an ninh mạng] Trong bài \"Quản trị rủi ro an ninh mạng\", thuật ngữ \"Risk Register\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Sổ theo dõi rủi ro ghi nhận toàn bộ rủi ro, mức độ, người phụ trách và tiến độ xử lý",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Risk Register\" mang nghĩa \"Sổ theo dõi rủi ro ghi nhận toàn bộ rủi ro, mức độ, người phụ trách và tiến độ xử lý\"."
        },
        {
          "q": "[Chương 18 — Bài 70. Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework] Trong bài \"Tổng quan ISO/IEC 27001 và NIST Cybersecurity Framework\", thuật ngữ \"ISMS (ISO/IEC 27001)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Hệ thống quản lý an toàn thông tin chuẩn hóa theo chu trình PDCA",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"ISMS (ISO/IEC 27001)\" mang nghĩa \"Hệ thống quản lý an toàn thông tin chuẩn hóa theo chu trình PDCA\"."
        },
        {
          "q": "[Chương 18 — Bài 71. Zero Trust và phòng thủ nhiều lớp] Trong bài \"Zero Trust và phòng thủ nhiều lớp\", thuật ngữ \"Zero Trust Architecture (ZTA)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Kiến trúc không tin cậy mặc định — xác minh tường minh mọi yêu cầu truy cập",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Zero Trust Architecture (ZTA)\" mang nghĩa \"Kiến trúc không tin cậy mặc định — xác minh tường minh mọi yêu cầu truy cập\"."
        },
        {
          "q": "[Chương 18 — Bài 72. Xây dựng chính sách an toàn thông tin] Trong bài \"Xây dựng chính sách an toàn thông tin\", thuật ngữ \"AUP (Acceptable Use Policy)\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Quy định sử dụng tài nguyên mạng và máy tính đúng mục đích, an toàn",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"AUP (Acceptable Use Policy)\" mang nghĩa \"Quy định sử dụng tài nguyên mạng và máy tính đúng mục đích, an toàn\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 18 (CHƯƠNG 18. QUẢN TRỊ AN TOÀN THÔNG TIN), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 18. QUẢN TRỊ AN TOÀN THÔNG TIN.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 18 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 19,
    "title": "CHƯƠNG 19. AN NINH MẠNG TRONG THỜI ĐẠI AI",
    "desc": "Ứng dụng AI trong phòng thủ SOC, bảo mật dữ liệu khi dùng AI tạo sinh, Prompt Injection và đạo đức pháp luật.",
    "lessons": [
      {
        "id": 73,
        "title": "Bài 73. Ứng dụng AI trong phát hiện nguy cơ bảo mật",
        "simId": "cy-sim-siem",
        "labModule": "soc",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Ứng dụng AI trong phát hiện nguy cơ bảo mật.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Ứng dụng AI trong phát hiện nguy cơ bảo mật trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Trí tuệ nhân tạo (AI) và Học máy (Machine Learning) hỗ trợ đội ngũ phòng thủ xử lý khối lượng nhật ký khổng lồ: phát hiện hành vi lệch chuẩn (UEBA), phân loại email Phishing tinh vi, gom nhóm cảnh báo trùng lặp và rút ngắn thời gian điều tra sự cố (MTTR).",
          "Tuy nhiên, AI trong an ninh mạng đóng vai trò **trợ lý hỗ trợ quyết định (Human-in-the-Loop)**, không thay thế hoàn toàn chuyên gia con người vì mô hình có thể tạo ảo giác (Hallucination) hoặc cảnh báo sai.",
          "Một hệ thống phòng thủ vững chắc luôn kết hợp quy tắc kiểm soát xác định (Firewall, RLS, Prepared Statement, MFA) với khả năng phân tích thông minh có con người kiểm chứng."
        ],
        "glossary": [
          {
            "en": "UEBA",
            "vi": "Phân tích hành vi người dùng và thực thể bằng học máy để phát hiện bất thường"
          },
          {
            "en": "Human-in-the-Loop",
            "vi": "Nguyên tắc luôn có chuyên gia con người kiểm duyệt các quyết định bảo mật quan trọng"
          },
          {
            "en": "MTTR (Mean Time to Respond)",
            "vi": "Thời gian trung bình từ khi phát hiện đến khi xử lý xong sự cố"
          },
          {
            "en": "Model Hallucination",
            "vi": "Hiện tượng AI tạo ra thông tin nghe hợp lý nhưng không có thật trong dữ liệu gốc"
          }
        ],
        "diagram": {
          "title": "AI Hỗ trợ Phòng thủ SOC (Human-in-the-Loop)",
          "nodes": [
            "Dữ liệu Log & Cảnh báo",
            "Phân tích Bất thường & Gom nhóm",
            "Chuyên viên SOC Kiểm chứng",
            "Hành động Phòng thủ Chính xác"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trong hệ thống SOC hiện đại, bộ phân tích bất thường giúp gom 500 dòng log lặp thành 1 cảnh báo tóm tắt để SOC Analyst xác minh nhanh và ra quyết định cô lập.",
        "threatAnalysis": "Tin tưởng tuyệt đối vào kết luận tự động của AI mà không đối chiếu trực tiếp với nhật ký gốc có thể dẫn đến chặn nhầm hệ thống quan trọng hoặc bỏ lọt sự cố.",
        "mitigations": [
          "Luôn kiểm chứng chéo kết quả phân tích bằng nhật ký gốc và quy trình xác minh của con người.",
          "Không phụ thuộc hoàn toàn vào dịch vụ AI bên ngoài để vận hành các lớp bảo mật cốt lõi."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong SOC & SIEM Lab, sử dụng tính năng tương quan chuỗi sự kiện để giảm tải cảnh báo nhiễu và tự kiểm chứng từng dòng log gốc."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích 3 lợi ích và 3 giới hạn khi ứng dụng AI hỗ trợ vận hành trung tâm giám sát SOC."
        },
        "incidentCase": "Hệ thống phân tích tự động đề xuất chặn một IP nhưng kiểm tra log gốc cho thấy đó là IP máy chủ sao lưu nội bộ → Từ chối hành động chặn và bổ sung vào danh sách ngoại lệ.",
        "quiz": [
          {
            "q": "Trong bài \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\", thuật ngữ \"UEBA\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Phân tích hành vi người dùng và thực thể bằng học máy để phát hiện bất thường",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"UEBA\" mang nghĩa \"Phân tích hành vi người dùng và thực thể bằng học máy để phát hiện bất thường\"."
          },
          {
            "q": "Thuật ngữ \"Human-in-the-Loop\" trong nội dung \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Nguyên tắc luôn có chuyên gia con người kiểm duyệt các quyết định bảo mật quan trọng",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Human-in-the-Loop\" là \"Nguyên tắc luôn có chuyên gia con người kiểm duyệt các quyết định bảo mật quan trọng\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Tin tưởng tuyệt đối vào kết luận tự động của AI mà không đối chiếu trực tiếp với nhật ký gốc có thể dẫn đến chặn nhầm hệ thống quan trọng hoặc bỏ lọt sự cố.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Tin tưởng tuyệt đối vào kết luận tự động của AI mà không đối chiếu trực tiếp với nhật ký gốc có thể dẫn đến chặn nhầm hệ thống quan trọng hoặc bỏ lọt sự cố.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Luôn kiểm chứng chéo kết quả phân tích bằng nhật ký gốc và quy trình xác minh của con người."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Luôn kiểm chứng chéo kết quả phân tích bằng nhật ký gốc và quy trình xác minh của con người.\"."
          },
          {
            "q": "Nội dung của bài \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST AI Risk Management Framework (AI RMF 1.0)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST AI Risk Management Framework (AI RMF 1.0)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\"?",
            "opts": [
              "Trí tuệ nhân tạo (AI) và Học máy (Machine Learning) hỗ trợ đội ngũ phòng thủ xử lý khối lượng nhật ký khổng lồ: phát hiện hành vi lệch chuẩn (UEBA), phân loại email Phishing tinh vi, gom nhóm cảnh báo trùng lặp và rút ngắn thời gian điều tra sự cố (MTTR).",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Trí tuệ nhân tạo (AI) và Học máy (Machine Learning) hỗ trợ đội ngũ phòng thủ xử lý khối lượng nhật ký khổng lồ: phát hiện hành vi lệch chuẩn (UEBA), phân loại email Phishing tinh vi, gom nhóm cảnh báo trùng lặp và rút ngắn thời gian điều tra sự cố (MTTR)."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Tuy nhiên, AI trong an ninh mạng đóng vai trò **trợ lý hỗ trợ quyết định (Human-in-the-Loop)**, không thay thế hoàn toàn chuyên gia con người vì mô hình có thể tạo ảo giác (Hallucination) hoặc cảnh báo sai.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Tuy nhiên, AI trong an ninh mạng đóng vai trò **trợ lý hỗ trợ quyết định (Human-in-the-Loop)**, không thay thế hoàn toàn chuyên gia con người vì mô hình có thể tạo ảo giác (Hallucination) hoặc cảnh báo sai."
          }
        ],
        "summary": "AI là công cụ đắc lực giúp đội phòng thủ phát hiện nhanh bất thường, nhưng kiểm chứng của con người và lớp kiểm soát chuẩn vẫn là nền tảng quyết định.",
        "references": [
          "NIST AI Risk Management Framework (AI RMF 1.0)",
          "CISA Roadmap for Artificial Intelligence"
        ]
      },
      {
        "id": 74,
        "title": "Bài 74. Bảo mật dữ liệu khi sử dụng AI tạo sinh",
        "simId": "cy-sim-apikey",
        "labModule": "toolkit",
        "domain": "ethics",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Bảo mật dữ liệu khi sử dụng AI tạo sinh.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Bảo mật dữ liệu khi sử dụng AI tạo sinh trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Khi sử dụng các công cụ AI tạo sinh (ChatGPT, Gemini, Claude...), dữ liệu người dùng dán vào khung hội thoại có thể được lưu trữ trên máy chủ bên thứ ba hoặc dùng cải thiện mô hình nếu không tắt tùy chọn huấn luyện/không dùng gói doanh nghiệp.",
          "Quy tắc an toàn tuyệt đối: KHÔNG dán mật khẩu, API Key, mã nguồn độc quyền, danh sách thông tin cá nhân (CCCD, số điện thoại, bảng điểm thật của học sinh) hay tài liệu mật nội bộ vào công cụ AI công cộng.",
          "Trước khi nhờ AI hỗ trợ định dạng hay phân tích mẫu, hãy **ẩn danh hóa hoặc thay bằng dữ liệu giả lập** (Anonymization / Synthetic Data) và kiểm tra kỹ cài đặt quyền riêng tư."
        ],
        "glossary": [
          {
            "en": "Shadow AI",
            "vi": "Việc sử dụng công cụ AI bên ngoài không được tổ chức phê duyệt với dữ liệu nội bộ"
          },
          {
            "en": "Data Leakage via AI",
            "vi": "Rò rỉ thông tin nhạy cảm khi người dùng dán dữ liệu thật vào dịch vụ AI công cộng"
          },
          {
            "en": "Data Anonymization",
            "vi": "Loại bỏ hoặc thay thế toàn bộ thông tin định danh cá nhân trước khi xử lý"
          },
          {
            "en": "AI Acceptable Use Policy",
            "vi": "Chính sách quy định rõ những loại dữ liệu nào được phép và không được phép đưa vào AI"
          }
        ],
        "diagram": {
          "title": "Quy tắc 3 Bước Dùng AI Tạo sinh An toàn",
          "nodes": [
            "1. Phân loại dữ liệu (Cấm PII / Bí mật)",
            "2. Ẩn danh hóa / Dùng dữ liệu mẫu",
            "3. Kiểm chứng đầu ra (Chống ảo giác)",
            "4. Tuân thủ Chính sách AI tổ chức"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Giáo viên muốn nhờ AI tạo nhận xét mẫu đã thay toàn bộ tên thật học sinh bằng \"Học sinh A, Học sinh B\" và xóa hết mã định danh, số điện thoại trước khi nhập.",
        "threatAnalysis": "Dán thẳng tệp Excel chứa danh sách học sinh, mật khẩu hoặc API Key vào hộp thoại AI công cộng gây rò rỉ dữ liệu nghiêm trọng.",
        "mitigations": [
          "Ban hành hướng dẫn sử dụng AI an toàn trong trường học và tắt chế độ lưu lịch sử huấn luyện khi phù hợp.",
          "Luôn ẩn danh hóa dữ liệu đầu vào và kiểm tra kỹ mã nguồn/cấu hình do AI gợi ý trước khi sử dụng."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thực hành ẩn danh hóa một đoạn bảng dữ liệu mẫu (loại bỏ tên thật, số điện thoại, địa chỉ, khóa bí mật) trước khi xử lý."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng bộ quy tắc 6 điều sử dụng AI tạo sinh an toàn cho học sinh và giáo viên trong nhà trường."
        },
        "incidentCase": "Phát hiện một lập trình viên dán đoạn mã chứa API Key vào công cụ AI công cộng → Thu hồi và xoay vòng ngay API Key đó, rà soát quy trình quản lý bí mật.",
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\", thuật ngữ \"Shadow AI\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Việc sử dụng công cụ AI bên ngoài không được tổ chức phê duyệt với dữ liệu nội bộ",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Shadow AI\" mang nghĩa \"Việc sử dụng công cụ AI bên ngoài không được tổ chức phê duyệt với dữ liệu nội bộ\"."
          },
          {
            "q": "Thuật ngữ \"Data Leakage via AI\" trong nội dung \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Rò rỉ thông tin nhạy cảm khi người dùng dán dữ liệu thật vào dịch vụ AI công cộng",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Data Leakage via AI\" là \"Rò rỉ thông tin nhạy cảm khi người dùng dán dữ liệu thật vào dịch vụ AI công cộng\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Dán thẳng tệp Excel chứa danh sách học sinh, mật khẩu hoặc API Key vào hộp thoại AI công cộng gây rò rỉ dữ liệu nghiêm trọng.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Dán thẳng tệp Excel chứa danh sách học sinh, mật khẩu hoặc API Key vào hộp thoại AI công cộng gây rò rỉ dữ liệu nghiêm trọng.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Ban hành hướng dẫn sử dụng AI an toàn trong trường học và tắt chế độ lưu lịch sử huấn luyện khi phù hợp."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Ban hành hướng dẫn sử dụng AI an toàn trong trường học và tắt chế độ lưu lịch sử huấn luyện khi phù hợp.\"."
          },
          {
            "q": "Nội dung của bài \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP Top 10 for Large Language Model Applications (v2025) – LLM02 Sensitive Information Disclosure",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP Top 10 for Large Language Model Applications (v2025) – LLM02 Sensitive Information Disclosure."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\"?",
            "opts": [
              "Khi sử dụng các công cụ AI tạo sinh (ChatGPT, Gemini, Claude...), dữ liệu người dùng dán vào khung hội thoại có thể được lưu trữ trên máy chủ bên thứ ba hoặc dùng cải thiện mô hình nếu không tắt tùy chọn huấn luyện/không dùng gói doanh nghiệp.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Khi sử dụng các công cụ AI tạo sinh (ChatGPT, Gemini, Claude...), dữ liệu người dùng dán vào khung hội thoại có thể được lưu trữ trên máy chủ bên thứ ba hoặc dùng cải thiện mô hình nếu không tắt tùy chọn huấn luyện/không dùng gói doanh nghiệp."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Quy tắc an toàn tuyệt đối: KHÔNG dán mật khẩu, API Key, mã nguồn độc quyền, danh sách thông tin cá nhân (CCCD, số điện thoại, bảng điểm thật của học sinh) hay tài liệu mật nội bộ vào công cụ AI công cộng.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Quy tắc an toàn tuyệt đối: KHÔNG dán mật khẩu, API Key, mã nguồn độc quyền, danh sách thông tin cá nhân (CCCD, số điện thoại, bảng điểm thật của học sinh) hay tài liệu mật nội bộ vào công cụ AI công cộng."
          }
        ],
        "summary": "Dùng AI tạo sinh thông minh đi đôi với kỷ luật bảo vệ dữ liệu: tuyệt đối không đưa PII, mật khẩu hay bí mật tổ chức lên công cụ AI công cộng.",
        "references": [
          "OWASP Top 10 for Large Language Model Applications (v2025) – LLM02 Sensitive Information Disclosure",
          "NIST AI 600-1 (Generative AI Profile)"
        ]
      },
      {
        "id": 75,
        "title": "Bài 75. Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu",
        "simId": "cy-sim-xss-csrf",
        "labModule": "web_sec",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Prompt Injection (đứng #1 OWASP Top 10 for LLM Applications) xảy ra khi văn bản không tin cậy (từ người dùng hoặc từ trang web/tài liệu bên ngoài — Indirect Prompt Injection) chứa các câu lệnh ngụy trang đánh lừa mô hình AI bỏ qua chỉ dẫn ban đầu của hệ thống.",
          "Nguy cơ lớn nhất xảy ra khi ứng dụng AI được kết nối trực tiếp với công cụ đọc cơ sở dữ liệu, gửi email hoặc thực thi hành động có đặc quyền cao mà không có lớp kiểm soát phân quyền độc lập.",
          "Phòng thủ chuẩn cho ứng dụng tích hợp AI gồm: tách biệt rõ chỉ dẫn hệ thống với dữ liệu đầu vào không tin cậy, áp dụng đặc quyền tối thiểu cho các công cụ AI được gọi, kiểm duyệt đầu ra (Output Encoding/Validation) và yêu cầu con người xác nhận trước mọi hành động nhạy cảm."
        ],
        "glossary": [
          {
            "en": "Prompt Injection",
            "vi": "Kỹ thuật chèn chỉ dẫn ẩn vào dữ liệu đầu vào làm lệch hành vi hệ thống AI"
          },
          {
            "en": "Indirect Prompt Injection",
            "vi": "Chỉ dẫn ẩn nằm trong tài liệu/trang web bên ngoài mà AI tự động đọc vào"
          },
          {
            "en": "Excessive Agency",
            "vi": "Cấp quá nhiều quyền thực thi tự động cho tác nhân AI mà không có bước phê duyệt"
          },
          {
            "en": "AI Guardrails",
            "vi": "Các lớp lọc và giới hạn kỹ thuật kiểm soát đầu vào, quyền hạn và đầu ra của AI"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Phòng thủ Chống Prompt Injection",
          "nodes": [
            "Dữ liệu không tin cậy",
            "Tách biệt Ngữ cảnh + Guardrails",
            "Công cụ quyền tối thiểu (Least Privilege)",
            "Con người duyệt hành động nhạy cảm"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_sec\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Một ứng dụng tóm tắt văn bản AI luôn chạy ở chế độ chỉ đọc (không có quyền xóa dữ liệu hay gửi email) và mã hóa toàn bộ nội dung trả về trước khi hiển thị lên web để tránh XSS.",
        "threatAnalysis": "Cấp quyền ghi/xóa cơ sở dữ liệu trực tiếp cho trợ lý AI hoặc hiển thị trực tiếp đầu ra AI bằng `innerHTML` không qua xử lý an toàn.",
        "mitigations": [
          "Không bao giờ tin tưởng mù quáng đầu ra của LLM — luôn áp dụng Output Encoding và Validation phía máy chủ.",
          "Giới hạn quyền của tác nhân AI ở mức tối thiểu và bắt buộc xác nhận của người dùng cho mọi thao tác thay đổi dữ liệu."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Nhận diện 3 dấu hiệu rủi ro Prompt Injection & Excessive Agency trong bài tập tình huống của Web Security Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Thiết kế kiến trúc an toàn cho một tính năng tóm tắt tài liệu AI bảo đảm 4 nguyên tắc: Least Privilege, Input Isolation, Output Encoding, Human Confirmation."
        },
        "incidentCase": "Ứng dụng AI đọc một tệp tài liệu mẫu chứa đoạn văn cố yêu cầu tiết lộ cấu hình nội bộ → Kiểm tra lớp Guardrails, xác nhận hệ thống không chứa bí mật trong System Prompt và chặn truy cập công cụ ngoài phạm vi.",
        "quiz": [
          {
            "q": "Trong bài \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\", thuật ngữ \"Prompt Injection\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Kỹ thuật chèn chỉ dẫn ẩn vào dữ liệu đầu vào làm lệch hành vi hệ thống AI",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Prompt Injection\" mang nghĩa \"Kỹ thuật chèn chỉ dẫn ẩn vào dữ liệu đầu vào làm lệch hành vi hệ thống AI\"."
          },
          {
            "q": "Thuật ngữ \"Indirect Prompt Injection\" trong nội dung \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Chỉ dẫn ẩn nằm trong tài liệu/trang web bên ngoài mà AI tự động đọc vào",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Indirect Prompt Injection\" là \"Chỉ dẫn ẩn nằm trong tài liệu/trang web bên ngoài mà AI tự động đọc vào\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Cấp quyền ghi/xóa cơ sở dữ liệu trực tiếp cho trợ lý AI hoặc hiển thị trực tiếp đầu ra AI bằng `innerHTML` không qua xử lý an toàn.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Cấp quyền ghi/xóa cơ sở dữ liệu trực tiếp cho trợ lý AI hoặc hiển thị trực tiếp đầu ra AI bằng `innerHTML` không qua xử lý an toàn.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Không bao giờ tin tưởng mù quáng đầu ra của LLM — luôn áp dụng Output Encoding và Validation phía máy chủ."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Không bao giờ tin tưởng mù quáng đầu ra của LLM — luôn áp dụng Output Encoding và Validation phía máy chủ.\"."
          },
          {
            "q": "Nội dung của bài \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP Top 10 for LLM Applications (LLM01 Prompt Injection, LLM06 Excessive Agency)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP Top 10 for LLM Applications (LLM01 Prompt Injection, LLM06 Excessive Agency)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\"?",
            "opts": [
              "Prompt Injection (đứng #1 OWASP Top 10 for LLM Applications) xảy ra khi văn bản không tin cậy (từ người dùng hoặc từ trang web/tài liệu bên ngoài — Indirect Prompt Injection) chứa các câu lệnh ngụy trang đánh lừa mô hình AI bỏ qua chỉ dẫn ban đầu của hệ thống.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Prompt Injection (đứng #1 OWASP Top 10 for LLM Applications) xảy ra khi văn bản không tin cậy (từ người dùng hoặc từ trang web/tài liệu bên ngoài — Indirect Prompt Injection) chứa các câu lệnh ngụy trang đánh lừa mô hình AI bỏ qua chỉ dẫn ban đầu của hệ thống."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Nguy cơ lớn nhất xảy ra khi ứng dụng AI được kết nối trực tiếp với công cụ đọc cơ sở dữ liệu, gửi email hoặc thực thi hành động có đặc quyền cao mà không có lớp kiểm soát phân quyền độc lập.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Nguy cơ lớn nhất xảy ra khi ứng dụng AI được kết nối trực tiếp với công cụ đọc cơ sở dữ liệu, gửi email hoặc thực thi hành động có đặc quyền cao mà không có lớp kiểm soát phân quyền độc lập."
          }
        ],
        "summary": "Xem mọi văn bản bên ngoài đưa vào AI là dữ liệu không tin cậy, áp dụng đặc quyền tối thiểu và kiểm duyệt đầu ra giúp phòng chống Prompt Injection hiệu quả.",
        "references": [
          "OWASP Top 10 for LLM Applications (LLM01 Prompt Injection, LLM06 Excessive Agency)",
          "NCSC UK – Guidelines for Secure AI System Development"
        ]
      },
      {
        "id": 76,
        "title": "Bài 76. Đạo đức, trách nhiệm và pháp luật về an ninh mạng",
        "simId": "cy-sim-cia",
        "labModule": "dashboard",
        "domain": "ethics",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Đạo đức, trách nhiệm và pháp luật về an ninh mạng.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Đạo đức, trách nhiệm và pháp luật về an ninh mạng trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Kiến thức an ninh mạng giống như con dao hai lưỡi — giá trị của người chuyên gia được đo bằng đạo đức nghề nghiệp và sự thượng tôn pháp luật. Mọi kỹ năng học được chỉ được sử dụng để phòng thủ, bảo vệ hệ thống của mình hoặc đánh giá hệ thống khi có sự cho phép hợp pháp bằng văn bản.",
          "Tại Việt Nam, hoạt động trên không gian mạng được điều chỉnh bởi **Luật An ninh mạng (24/2018/QH14)**, **Luật An toàn thông tin mạng (86/2015/QH13)**, **Bộ luật Hình sự** (các điều về tội xâm nhập trái phép mạng máy tính, phát tán chương trình gây hại) và **Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân**.",
          "Trách nhiệm công dân số gồm: tôn trọng quyền riêng tư của người khác, không chia sẻ thông tin sai sự thật/lừa đảo, không tàng trữ hay phát tán mã độc, và kịp thời báo cáo lỗ hổng có trách nhiệm."
        ],
        "glossary": [
          {
            "en": "Cybersecurity Ethics",
            "vi": "Đạo đức nghề nghiệp an ninh mạng — bảo vệ lợi ích cộng đồng và tôn trọng quyền riêng tư"
          },
          {
            "en": "Authorized Scope",
            "vi": "Phạm vi hợp pháp được chủ sở hữu hệ thống phê duyệt chính thức"
          },
          {
            "en": "Personal Data Protection",
            "vi": "Trách nhiệm pháp lý bảo vệ dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP"
          },
          {
            "en": "Responsible Disclosure",
            "vi": "Thông báo lỗ hổng kín đáo, thiện chí cho đơn vị chủ quản để khắc phục an toàn"
          }
        ],
        "diagram": {
          "title": "La bàn Đạo đức & Pháp luật Chuyên viên An ninh mạng",
          "nodes": [
            "Tuân thủ Pháp luật Việt Nam & Quốc tế",
            "Chỉ hành động khi có Ủy quyền",
            "Bảo vệ Dữ liệu cá nhân & Quyền riêng tư",
            "Đóng góp An toàn Cộng đồng số"
          ]
        },
        "visualGuide": "Mở phân hệ \"dashboard\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Khi tình cờ phát hiện một đường dẫn công khai bị cấu hình sai trên một cổng thông tin, sinh viên không tải dữ liệu hay khai thác thêm mà gửi thư báo cáo có trách nhiệm ngay tới quản trị viên trang web đó.",
        "threatAnalysis": "Tò mò thử quét cổng, thử đăng nhập tài khoản người khác hoặc chia sẻ công cụ tấn công trên mạng có thể dẫn đến hậu quả pháp lý nghiêm trọng.",
        "mitigations": [
          "Thực hành 100% trên các phòng Lab mô phỏng hợp pháp (như CodeHub Cybersecurity Lab) với dữ liệu giả lập.",
          "Nắm vững và tuân thủ nghiêm các quy định pháp luật về an ninh mạng và bảo vệ dữ liệu cá nhân."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Hoàn thành bộ câu hỏi đánh giá năng lực Đạo đức & Trách nhiệm trong Bảng đánh giá 100 điểm của CodeHub."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích 4 tình huống đạo đức nghề nghiệp và đưa ra quyết định đúng pháp luật dựa trên Luật An toàn thông tin mạng và Nghị định 13/2023/NĐ-CP."
        },
        "incidentCase": "Phát hiện một bạn học dự định tải công cụ dò mật khẩu trên mạng → Kịp thời nhắc nhở về nguy cơ mã độc Trojan và trách nhiệm pháp lý, hướng dẫn học đúng định hướng phòng thủ.",
        "quiz": [
          {
            "q": "Trong bài \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\", thuật ngữ \"Cybersecurity Ethics\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Đạo đức nghề nghiệp an ninh mạng — bảo vệ lợi ích cộng đồng và tôn trọng quyền riêng tư",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Cybersecurity Ethics\" mang nghĩa \"Đạo đức nghề nghiệp an ninh mạng — bảo vệ lợi ích cộng đồng và tôn trọng quyền riêng tư\"."
          },
          {
            "q": "Thuật ngữ \"Authorized Scope\" trong nội dung \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Phạm vi hợp pháp được chủ sở hữu hệ thống phê duyệt chính thức",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Authorized Scope\" là \"Phạm vi hợp pháp được chủ sở hữu hệ thống phê duyệt chính thức\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Tò mò thử quét cổng, thử đăng nhập tài khoản người khác hoặc chia sẻ công cụ tấn công trên mạng có thể dẫn đến hậu quả pháp lý nghiêm trọng.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Tò mò thử quét cổng, thử đăng nhập tài khoản người khác hoặc chia sẻ công cụ tấn công trên mạng có thể dẫn đến hậu quả pháp lý nghiêm trọng.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Thực hành 100% trên các phòng Lab mô phỏng hợp pháp (như CodeHub Cybersecurity Lab) với dữ liệu giả lập."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Thực hành 100% trên các phòng Lab mô phỏng hợp pháp (như CodeHub Cybersecurity Lab) với dữ liệu giả lập.\"."
          },
          {
            "q": "Nội dung của bài \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "Luật An ninh mạng Việt Nam số 24/2018/QH14",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: Luật An ninh mạng Việt Nam số 24/2018/QH14."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\"?",
            "opts": [
              "Kiến thức an ninh mạng giống như con dao hai lưỡi — giá trị của người chuyên gia được đo bằng đạo đức nghề nghiệp và sự thượng tôn pháp luật. Mọi kỹ năng học được chỉ được sử dụng để phòng thủ, bảo vệ hệ thống của mình hoặc đánh giá hệ thống khi có sự cho phép hợp pháp bằng văn bản.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Kiến thức an ninh mạng giống như con dao hai lưỡi — giá trị của người chuyên gia được đo bằng đạo đức nghề nghiệp và sự thượng tôn pháp luật. Mọi kỹ năng học được chỉ được sử dụng để phòng thủ, bảo vệ hệ thống của mình hoặc đánh giá hệ thống khi có sự cho phép hợp pháp bằng văn bản."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Tại Việt Nam, hoạt động trên không gian mạng được điều chỉnh bởi **Luật An ninh mạng (24/2018/QH14)**, **Luật An toàn thông tin mạng (86/2015/QH13)**, **Bộ luật Hình sự** (các điều về tội xâm nhập trái phép mạng máy tính, phát tán chương trình gây hại) và **Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân**.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Tại Việt Nam, hoạt động trên không gian mạng được điều chỉnh bởi **Luật An ninh mạng (24/2018/QH14)**, **Luật An toàn thông tin mạng (86/2015/QH13)**, **Bộ luật Hình sự** (các điều về tội xâm nhập trái phép mạng máy tính, phát tán chương trình gây hại) và **Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân**."
          }
        ],
        "summary": "Đạo đức nghề nghiệp và tuân thủ pháp luật là ranh giới không thể vượt qua, định hình bản lĩnh của người bảo vệ không gian mạng chân chính.",
        "references": [
          "Luật An ninh mạng Việt Nam số 24/2018/QH14",
          "Luật An toàn thông tin mạng số 86/2015/QH13",
          "Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 19 – CHƯƠNG 19. AN NINH MẠNG TRONG THỜI ĐẠI AI",
      "questions": [
        {
          "q": "[Chương 19 — Bài 73. Ứng dụng AI trong phát hiện nguy cơ bảo mật] Trong bài \"Ứng dụng AI trong phát hiện nguy cơ bảo mật\", thuật ngữ \"UEBA\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Phân tích hành vi người dùng và thực thể bằng học máy để phát hiện bất thường",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"UEBA\" mang nghĩa \"Phân tích hành vi người dùng và thực thể bằng học máy để phát hiện bất thường\"."
        },
        {
          "q": "[Chương 19 — Bài 74. Bảo mật dữ liệu khi sử dụng AI tạo sinh] Trong bài \"Bảo mật dữ liệu khi sử dụng AI tạo sinh\", thuật ngữ \"Shadow AI\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Việc sử dụng công cụ AI bên ngoài không được tổ chức phê duyệt với dữ liệu nội bộ",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Shadow AI\" mang nghĩa \"Việc sử dụng công cụ AI bên ngoài không được tổ chức phê duyệt với dữ liệu nội bộ\"."
        },
        {
          "q": "[Chương 19 — Bài 75. Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu] Trong bài \"Nhận diện rủi ro Prompt Injection và rò rỉ dữ liệu\", thuật ngữ \"Prompt Injection\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Kỹ thuật chèn chỉ dẫn ẩn vào dữ liệu đầu vào làm lệch hành vi hệ thống AI",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Prompt Injection\" mang nghĩa \"Kỹ thuật chèn chỉ dẫn ẩn vào dữ liệu đầu vào làm lệch hành vi hệ thống AI\"."
        },
        {
          "q": "[Chương 19 — Bài 76. Đạo đức, trách nhiệm và pháp luật về an ninh mạng] Trong bài \"Đạo đức, trách nhiệm và pháp luật về an ninh mạng\", thuật ngữ \"Cybersecurity Ethics\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Đạo đức nghề nghiệp an ninh mạng — bảo vệ lợi ích cộng đồng và tôn trọng quyền riêng tư",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Cybersecurity Ethics\" mang nghĩa \"Đạo đức nghề nghiệp an ninh mạng — bảo vệ lợi ích cộng đồng và tôn trọng quyền riêng tư\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 19 (CHƯƠNG 19. AN NINH MẠNG TRONG THỜI ĐẠI AI), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 19. AN NINH MẠNG TRONG THỜI ĐẠI AI.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 19 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  },
  {
    "id": 20,
    "title": "CHƯƠNG 20. DỰ ÁN THỰC HÀNH TỔNG HỢP",
    "desc": "4 dự án Capstone: Trường học số an toàn, Bảo mật Website giáo dục, Trung tâm SOC mô phỏng và Ứng phó sự cố tổng hợp.",
    "lessons": [
      {
        "id": 77,
        "title": "Bài 77. Xây dựng hệ thống mạng trường học an toàn",
        "simId": "cy-sim-dmz",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Xây dựng hệ thống mạng trường học an toàn.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Xây dựng hệ thống mạng trường học an toàn trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Dự án tổng hợp **Secure Smart School – Trường học số an toàn** (`secure-school.example`, 100% dữ liệu giả lập) tích hợp trọn vẹn kiến thức từ Chương 1 đến Chương 19 vào một hạ tầng mạng giáo dục chuẩn mực.",
          "Kiến trúc phân tách rõ: Vùng DMZ (Web Server công khai), Vùng Máy chủ nội bộ VLAN 10 (Domain Controller, File Server, Database Server, Backup Server, SOC Server), VLAN 20 (3 Phòng máy tính), VLAN 30 (Phòng Giáo viên & Wi-Fi Giáo viên 802.1X), VLAN 40 (Ban Giám hiệu & Hành chính), VLAN 50 (Wi-Fi Học sinh cô lập).",
          "Kết hợp đồng bộ Firewall biên, IDS/IPS, phân quyền RBAC/AGDLP, MFA tài khoản quản trị, chính sách mật khẩu mạnh và sao lưu 3-2-1."
        ],
        "glossary": [
          {
            "en": "Secure Smart School Blueprint",
            "vi": "Bản thiết kế hạ tầng mạng trường học an toàn đa phân vùng giả lập"
          },
          {
            "en": "Zone-Based Security",
            "vi": "Kiểm soát truy cập theo vùng tin cậy (WAN / DMZ / Internal / Guest)"
          },
          {
            "en": "Security Architecture Review",
            "vi": "Thẩm định tổng thể sơ đồ mạng, tường lửa, phân quyền và sao lưu"
          },
          {
            "en": "Synthetic Lab Data",
            "vi": "Dữ liệu giả lập hoàn toàn dùng cho đào tạo, tách biệt với hệ thống thật"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Tổng thể Secure Smart School",
          "nodes": [
            "Internet → Firewall + IPS",
            "DMZ (Web Server :443)",
            "VLAN 10 (DC/DB/File/Backup/SOC)",
            "VLAN 20–50 (Phòng máy / GV / HC / Wi-Fi)"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Áp dụng sơ đồ chuẩn `secure-school.example` trong Network Security Lab và Firewall Lab, bảo đảm Wi-Fi học sinh không thấy Database Server nhưng vẫn truy cập mượt cổng học tập DMZ.",
        "threatAnalysis": "Thiết kế thiếu phân đoạn DMZ/VLAN hoặc để mở cổng DB/RDP ra mạng ngoài khiến toàn bộ hạ tầng trường học gặp rủi ro dây chuyền.",
        "mitigations": [
          "Kiểm tra tự động toàn bộ sơ đồ mạng và bộ luật Firewall bằng trình đánh giá của Cybersecurity Lab.",
          "Hoàn thiện đầy đủ tài liệu kiến trúc, chính sách mật khẩu/MFA và lịch sao lưu 3-2-1."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở dự án mẫu Secure Smart School trong Network Security Lab và chạy trình kiểm tra cấu hình chưa an toàn."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thiện đủ 12 yêu cầu thiết kế của Dự án Capstone 1 (VLAN, DMZ, Firewall, RBAC, MFA, Backup, SOC & Báo cáo ATTT)."
        },
        "incidentCase": "Kiểm định cuối cùng phát hiện một luật Firewall cho phép VLAN 50 Wi-Fi học sinh vào thẳng VLAN 10 Máy chủ → Xóa ngay luật sai, thay bằng luật chỉ cho phép truy cập Web DMZ cổng 443.",
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng hệ thống mạng trường học an toàn\", thuật ngữ \"Secure Smart School Blueprint\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Bản thiết kế hạ tầng mạng trường học an toàn đa phân vùng giả lập",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Secure Smart School Blueprint\" mang nghĩa \"Bản thiết kế hạ tầng mạng trường học an toàn đa phân vùng giả lập\"."
          },
          {
            "q": "Thuật ngữ \"Zone-Based Security\" trong nội dung \"Xây dựng hệ thống mạng trường học an toàn\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Kiểm soát truy cập theo vùng tin cậy (WAN / DMZ / Internal / Guest)",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Zone-Based Security\" là \"Kiểm soát truy cập theo vùng tin cậy (WAN / DMZ / Internal / Guest)\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Xây dựng hệ thống mạng trường học an toàn\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Thiết kế thiếu phân đoạn DMZ/VLAN hoặc để mở cổng DB/RDP ra mạng ngoài khiến toàn bộ hạ tầng trường học gặp rủi ro dây chuyền.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Thiết kế thiếu phân đoạn DMZ/VLAN hoặc để mở cổng DB/RDP ra mạng ngoài khiến toàn bộ hạ tầng trường học gặp rủi ro dây chuyền.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Xây dựng hệ thống mạng trường học an toàn\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Kiểm tra tự động toàn bộ sơ đồ mạng và bộ luật Firewall bằng trình đánh giá của Cybersecurity Lab."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Kiểm tra tự động toàn bộ sơ đồ mạng và bộ luật Firewall bằng trình đánh giá của Cybersecurity Lab.\"."
          },
          {
            "q": "Nội dung của bài \"Xây dựng hệ thống mạng trường học an toàn\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Xây dựng hệ thống mạng trường học an toàn\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Xây dựng hệ thống mạng trường học an toàn\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST CSF 2.0",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST CSF 2.0."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Xây dựng hệ thống mạng trường học an toàn\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Xây dựng hệ thống mạng trường học an toàn\"?",
            "opts": [
              "Dự án tổng hợp **Secure Smart School – Trường học số an toàn** (`secure-school.example`, 100% dữ liệu giả lập) tích hợp trọn vẹn kiến thức từ Chương 1 đến Chương 19 vào một hạ tầng mạng giáo dục chuẩn mực.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Dự án tổng hợp **Secure Smart School – Trường học số an toàn** (`secure-school.example`, 100% dữ liệu giả lập) tích hợp trọn vẹn kiến thức từ Chương 1 đến Chương 19 vào một hạ tầng mạng giáo dục chuẩn mực."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Xây dựng hệ thống mạng trường học an toàn\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Kiến trúc phân tách rõ: Vùng DMZ (Web Server công khai), Vùng Máy chủ nội bộ VLAN 10 (Domain Controller, File Server, Database Server, Backup Server, SOC Server), VLAN 20 (3 Phòng máy tính), VLAN 30 (Phòng Giáo viên & Wi-Fi Giáo viên 802.1X), VLAN 40 (Ban Giám hiệu & Hành chính), VLAN 50 (Wi-Fi Học sinh cô lập).",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Kiến trúc phân tách rõ: Vùng DMZ (Web Server công khai), Vùng Máy chủ nội bộ VLAN 10 (Domain Controller, File Server, Database Server, Backup Server, SOC Server), VLAN 20 (3 Phòng máy tính), VLAN 30 (Phòng Giáo viên & Wi-Fi Giáo viên 802.1X), VLAN 40 (Ban Giám hiệu & Hành chính), VLAN 50 (Wi-Fi Học sinh cô lập)."
          }
        ],
        "summary": "Dự án Secure Smart School hợp nhất tư duy phân vùng mạng, tường lửa, danh tính, sao lưu và giám sát SOC thành một kiến trúc phòng thủ hoàn chỉnh.",
        "references": [
          "NIST CSF 2.0",
          "CISA K-12 Cybersecurity Guide"
        ]
      },
      {
        "id": 78,
        "title": "Bài 78. Xây dựng phương án bảo mật website giáo dục",
        "simId": "cy-sim-rls",
        "labModule": "web_eval",
        "domain": "app_data",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Xây dựng phương án bảo mật website giáo dục.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Xây dựng phương án bảo mật website giáo dục trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Dự án tổng hợp số 2 mô phỏng đánh giá và gia cố một **Website giáo dục trực tuyến giả lập** (`SecureEdu Demo`) có đầy đủ vai trò Admin, Giáo viên và Học sinh — hoàn toàn độc lập, không kiểm thử website thật nào.",
          "12 trụ cột cần kiểm định gồm: (1) Xác thực mạnh & MFA; (2) Phân quyền RBAC 3 vai trò; (3) Bảo mật CSDL; (4) Row Level Security (RLS); (5) Bảo mật REST API & Rate Limit; (6) Quản lý API Key phía máy chủ; (7) Bảo vệ PII; (8) Input Validation & Prepared Statements; (9) HTTPS/TLS 1.3 & HSTS; (10) Session Cookie an toàn & chống XSS/CSRF; (11) Sao lưu 3-2-1; (12) Giám sát truy cập & cảnh báo.",
          "Hệ thống tự động chấm điểm mức độ hoàn thiện bảo mật (0–100%) theo từng cấu hình mà người học thiết lập."
        ],
        "glossary": [
          {
            "en": "Application Security Posture",
            "vi": "Trạng thái sẵn sàng bảo mật tổng thể của một ứng dụng web"
          },
          {
            "en": "OWASP ASVS",
            "vi": "Tiêu chuẩn xác minh bảo mật ứng dụng web của OWASP"
          },
          {
            "en": "Defense Matrix",
            "vi": "Bảng đối chiếu giữa từng mối đe dọa web và biện pháp phòng thủ tương ứng"
          },
          {
            "en": "Privacy by Design",
            "vi": "Tích hợp bảo vệ dữ liệu cá nhân ngay từ khâu thiết kế ứng dụng"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Bảo mật 4 Tầng cho Website Giáo dục",
          "nodes": [
            "Trình duyệt: HTTPS + CSP + HttpOnly",
            "API: Rate Limit + AuthN + RBAC",
            "Backend: Validation + Secret Env",
            "CSDL: Prepared Statements + RLS + Backup"
          ]
        },
        "visualGuide": "Mở phân hệ \"web_eval\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Trong phân hệ Đánh giá Website giáo dục của Cybersecurity Lab, bật đủ 12 cấu hình chuẩn giúp điểm đánh giá tăng từ 35/100 lên 100/100 kèm giải thích chi tiết từng mục.",
        "threatAnalysis": "Chỉ chú trọng giao diện đẹp mà bỏ qua RLS, lộ API Key frontend hoặc thiếu Output Encoding gây rủi ro nghiêm trọng cho người học.",
        "mitigations": [
          "Áp dụng OWASP ASVS cấp độ 1–2 ngay từ giai đoạn thiết kế và kiểm thử định kỳ trước mỗi bản cập nhật.",
          "Tách biệt hoàn toàn dữ liệu kiểm thử giả lập khỏi dữ liệu vận hành thật."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở dự án Đánh giá Website giáo dục trong Cybersecurity Lab, kiểm tra trạng thái ban đầu và sửa 6 lỗi cấu hình nghiêm trọng nhất."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Đạt điểm 100/100 trên trình đánh giá Website giáo dục giả lập và xuất bản báo cáo tổng hợp phương án bảo mật."
        },
        "incidentCase": "Đánh giá phát hiện mục quản lý API Key đang đặt ở frontend và bảng điểm thiếu RLS → Chuyển API Key sang Backend Proxy mô phỏng và bật chính sách RLS theo `user_id`.",
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng phương án bảo mật website giáo dục\", thuật ngữ \"Application Security Posture\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Trạng thái sẵn sàng bảo mật tổng thể của một ứng dụng web",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"Application Security Posture\" mang nghĩa \"Trạng thái sẵn sàng bảo mật tổng thể của một ứng dụng web\"."
          },
          {
            "q": "Thuật ngữ \"OWASP ASVS\" trong nội dung \"Xây dựng phương án bảo mật website giáo dục\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Tiêu chuẩn xác minh bảo mật ứng dụng web của OWASP",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"OWASP ASVS\" là \"Tiêu chuẩn xác minh bảo mật ứng dụng web của OWASP\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Xây dựng phương án bảo mật website giáo dục\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Chỉ chú trọng giao diện đẹp mà bỏ qua RLS, lộ API Key frontend hoặc thiếu Output Encoding gây rủi ro nghiêm trọng cho người học.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Chỉ chú trọng giao diện đẹp mà bỏ qua RLS, lộ API Key frontend hoặc thiếu Output Encoding gây rủi ro nghiêm trọng cho người học.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Xây dựng phương án bảo mật website giáo dục\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Áp dụng OWASP ASVS cấp độ 1–2 ngay từ giai đoạn thiết kế và kiểm thử định kỳ trước mỗi bản cập nhật."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Áp dụng OWASP ASVS cấp độ 1–2 ngay từ giai đoạn thiết kế và kiểm thử định kỳ trước mỗi bản cập nhật.\"."
          },
          {
            "q": "Nội dung của bài \"Xây dựng phương án bảo mật website giáo dục\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Xây dựng phương án bảo mật website giáo dục\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Xây dựng phương án bảo mật website giáo dục\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "OWASP Application Security Verification Standard (ASVS) 4.0",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: OWASP Application Security Verification Standard (ASVS) 4.0."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Xây dựng phương án bảo mật website giáo dục\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Xây dựng phương án bảo mật website giáo dục\"?",
            "opts": [
              "Dự án tổng hợp số 2 mô phỏng đánh giá và gia cố một **Website giáo dục trực tuyến giả lập** (`SecureEdu Demo`) có đầy đủ vai trò Admin, Giáo viên và Học sinh — hoàn toàn độc lập, không kiểm thử website thật nào.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Dự án tổng hợp số 2 mô phỏng đánh giá và gia cố một **Website giáo dục trực tuyến giả lập** (`SecureEdu Demo`) có đầy đủ vai trò Admin, Giáo viên và Học sinh — hoàn toàn độc lập, không kiểm thử website thật nào."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Xây dựng phương án bảo mật website giáo dục\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "12 trụ cột cần kiểm định gồm: (1) Xác thực mạnh & MFA; (2) Phân quyền RBAC 3 vai trò; (3) Bảo mật CSDL; (4) Row Level Security (RLS); (5) Bảo mật REST API & Rate Limit; (6) Quản lý API Key phía máy chủ; (7) Bảo vệ PII; (8) Input Validation & Prepared Statements; (9) HTTPS/TLS 1.3 & HSTS; (10) Session Cookie an toàn & chống XSS/CSRF; (11) Sao lưu 3-2-1; (12) Giám sát truy cập & cảnh báo.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: 12 trụ cột cần kiểm định gồm: (1) Xác thực mạnh & MFA; (2) Phân quyền RBAC 3 vai trò; (3) Bảo mật CSDL; (4) Row Level Security (RLS); (5) Bảo mật REST API & Rate Limit; (6) Quản lý API Key phía máy chủ; (7) Bảo vệ PII; (8) Input Validation & Prepared Statements; (9) HTTPS/TLS 1.3 & HSTS; (10) Session Cookie an toàn & chống XSS/CSRF; (11) Sao lưu 3-2-1; (12) Giám sát truy cập & cảnh báo."
          }
        ],
        "summary": "Bảo mật website giáo dục là sự phối hợp đồng bộ từ trình duyệt, API, mã nguồn máy chủ đến cơ sở dữ liệu RLS và sao lưu.",
        "references": [
          "OWASP Application Security Verification Standard (ASVS) 4.0",
          "OWASP Top 10:2021"
        ]
      },
      {
        "id": 79,
        "title": "Bài 79. Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng",
        "simId": "cy-sim-siem",
        "labModule": "soc",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Dự án Capstone 3 đưa học viên vào vai trò **SOC Analyst & Kỹ sư Giám sát** vận hành trung tâm SOC mô phỏng cho hạ tầng `secure-school.example`.",
          "Nhiệm vụ trọng tâm gồm: kết nối đủ 7 nguồn nhật ký (Login, Firewall, DNS, Web, DB, OS, App), cấu hình ngưỡng cảnh báo IDS/IPS hợp lý để giảm False Positive, xây dựng quy trình Triage phân loại 4 mức độ nghiêm trọng và lập báo cáo tuần/tháng.",
          "Kỹ năng cốt lõi là đọc hiểu chuỗi sự kiện đa nguồn (Event Correlation) để phân biệt hoạt động vận hành bình thường với dấu hiệu bất thường cần báo động."
        ],
        "glossary": [
          {
            "en": "SOC Dashboard",
            "vi": "Bảng điều khiển tập trung hiển thị cảnh báo, lưu lượng và sức khỏe phòng thủ"
          },
          {
            "en": "Alert Correlation",
            "vi": "Liên kết nhiều cảnh báo riêng lẻ thành một sự cố thống nhất có ngữ cảnh"
          },
          {
            "en": "False Positive Tuning",
            "vi": "Tinh chỉnh luật phát hiện để loại bỏ cảnh báo nhiễu lặp lại"
          },
          {
            "en": "Operational Metrics",
            "vi": "Các chỉ số vận hành SOC như MTTD (thời gian phát hiện) và MTTR (thời gian xử lý)"
          }
        ],
        "diagram": {
          "title": "Vận hành Trung tâm SOC Mô phỏng CodeHub",
          "nodes": [
            "7 Nguồn Log giả lập",
            "IDS/IPS + Luật tương quan SIEM",
            "Phân loại 4 mức Critical→Low",
            "Báo cáo CSV & Chuyển đội IR"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Học viên lọc nhật ký SOC Lab theo mức High/Critical, liên kết 3 sự kiện liên quan (Đăng nhập sai liên tiếp → Đổi quyền → Truy vấn DB bất thường) và xuất báo cáo sự cố CSV.",
        "threatAnalysis": "Để hệ thống giám sát tràn ngập cảnh báo nhiễu chưa tinh chỉnh khiến chuyên viên bỏ sót sự cố nghiêm trọng thật sự.",
        "mitigations": [
          "Thiết lập phân loại ưu tiên 4 cấp rõ ràng (kèm biểu tượng + chữ + màu) và tinh chỉnh luật IDS/IPS định kỳ.",
          "Ghi nhận đầy đủ trạng thái xử lý từng cảnh báo (Mới → Đang phân tích → Đã xử lý)."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở SOC & SIEM Lab, lọc toàn bộ sự kiện mức High & Critical và xác định thiết bị nguồn phát sinh nhiều cảnh báo nhất."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thành trọn bộ 10 thử thách cấp độ 4 (SOC Analyst) trong Cybersecurity Challenge và xuất báo cáo sự cố tổng hợp."
        },
        "incidentCase": "Biểu đồ lưu lượng và bảng cảnh báo SOC đồng loạt báo động mức Critical từ vùng DMZ → Thực hiện Triage nhanh, đối chiếu log Web/Firewall và chuyển giao hồ sơ sang Incident Response Lab.",
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\", thuật ngữ \"SOC Dashboard\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Bảng điều khiển tập trung hiển thị cảnh báo, lưu lượng và sức khỏe phòng thủ",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"SOC Dashboard\" mang nghĩa \"Bảng điều khiển tập trung hiển thị cảnh báo, lưu lượng và sức khỏe phòng thủ\"."
          },
          {
            "q": "Thuật ngữ \"Alert Correlation\" trong nội dung \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Liên kết nhiều cảnh báo riêng lẻ thành một sự cố thống nhất có ngữ cảnh",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Alert Correlation\" là \"Liên kết nhiều cảnh báo riêng lẻ thành một sự cố thống nhất có ngữ cảnh\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Để hệ thống giám sát tràn ngập cảnh báo nhiễu chưa tinh chỉnh khiến chuyên viên bỏ sót sự cố nghiêm trọng thật sự.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Để hệ thống giám sát tràn ngập cảnh báo nhiễu chưa tinh chỉnh khiến chuyên viên bỏ sót sự cố nghiêm trọng thật sự.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Thiết lập phân loại ưu tiên 4 cấp rõ ràng (kèm biểu tượng + chữ + màu) và tinh chỉnh luật IDS/IPS định kỳ."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Thiết lập phân loại ưu tiên 4 cấp rõ ràng (kèm biểu tượng + chữ + màu) và tinh chỉnh luật IDS/IPS định kỳ.\"."
          },
          {
            "q": "Nội dung của bài \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST CSF 2.0 – Detect Function",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST CSF 2.0 – Detect Function."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\"?",
            "opts": [
              "Dự án Capstone 3 đưa học viên vào vai trò **SOC Analyst & Kỹ sư Giám sát** vận hành trung tâm SOC mô phỏng cho hạ tầng `secure-school.example`.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Dự án Capstone 3 đưa học viên vào vai trò **SOC Analyst & Kỹ sư Giám sát** vận hành trung tâm SOC mô phỏng cho hạ tầng `secure-school.example`."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Nhiệm vụ trọng tâm gồm: kết nối đủ 7 nguồn nhật ký (Login, Firewall, DNS, Web, DB, OS, App), cấu hình ngưỡng cảnh báo IDS/IPS hợp lý để giảm False Positive, xây dựng quy trình Triage phân loại 4 mức độ nghiêm trọng và lập báo cáo tuần/tháng.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Nhiệm vụ trọng tâm gồm: kết nối đủ 7 nguồn nhật ký (Login, Firewall, DNS, Web, DB, OS, App), cấu hình ngưỡng cảnh báo IDS/IPS hợp lý để giảm False Positive, xây dựng quy trình Triage phân loại 4 mức độ nghiêm trọng và lập báo cáo tuần/tháng."
          }
        ],
        "summary": "Vận hành trung tâm SOC bài bản biến dữ liệu nhật ký phân tán thành khả năng phát hiện sớm và phản ứng kịp thời.",
        "references": [
          "NIST CSF 2.0 – Detect Function",
          "MITRE – Ten Strategies of a World-Class Cybersecurity Operations Center"
        ]
      },
      {
        "id": 80,
        "title": "Bài 80. Dự án phòng thủ và ứng phó sự cố tổng hợp",
        "simId": "cy-sim-ir",
        "labModule": "incident",
        "domain": "monitoring",
        "objectives": [
          "Hiểu rõ cơ chế hoạt động và ý nghĩa phòng thủ của Dự án phòng thủ và ứng phó sự cố tổng hợp.",
          "Phân tích được nguy cơ bảo mật điển hình liên quan đến Dự án phòng thủ và ứng phó sự cố tổng hợp trên hệ thống thực tế.",
          "Thực hành cấu hình phòng vệ, phát hiện bất thường và khắc phục an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Dự án tốt nghiệp (Capstone 4) tổng hợp toàn diện 7 miền năng lực an ninh mạng: Kiến thức nền tảng, Nhận diện nguy cơ, Bảo mật mạng, Bảo mật hệ thống, Bảo mật ứng dụng & dữ liệu, Giám sát & Xử lý sự cố, và Đạo đức & Trách nhiệm.",
          "Người học xử lý liên hoàn một kịch bản sự cố giả lập đa giai đoạn trên `secure-school.example`: nhận diện email Phishing khởi nguồn → phân tích nhật ký SIEM & Forensics → cô lập máy trạm → thu hồi API Key & phiên lộ → vá cấu hình Firewall/DB/RLS → khôi phục dữ liệu Backup → lập Báo cáo sự cố hoàn chỉnh.",
          "Kết quả được tổng hợp trên **Bảng đánh giá năng lực An ninh mạng thang 100 điểm** (chỉ đánh giá trong phạm vi chương trình CodeHub, không thay thế chứng chỉ nghề nghiệp quốc tế)."
        ],
        "glossary": [
          {
            "en": "End-to-End Defense Drill",
            "vi": "Diễn tập phòng thủ và ứng phó sự cố toàn trình từ phát hiện đến phục hồi"
          },
          {
            "en": "Competency Assessment",
            "vi": "Đánh giá năng lực theo 7 lĩnh vực trọng tâm trên thang 100 điểm"
          },
          {
            "en": "Post-Incident Hardening",
            "vi": "Gia cố hệ thống sau sự cố để ngăn chặn vĩnh viễn nguyên nhân gốc"
          },
          {
            "en": "Continuous Improvement",
            "vi": "Cải tiến không ngừng quy trình, kỹ năng và cấu hình an ninh mạng"
          }
        ],
        "diagram": {
          "title": "Hành trình Diễn tập Tổng hợp Capstone 4",
          "nodes": [
            "1. Nhận diện Phishing & Log SOC",
            "2. Cô lập & Điều tra Forensics",
            "3. Sửa Firewall / Web / DB / Backup",
            "4. Báo cáo & Đánh giá 100 điểm"
          ]
        },
        "visualGuide": "Mở phân hệ \"incident\" trong Cybersecurity Lab để thao tác trực quan cấu hình phòng thủ, kiểm thử trên dữ liệu giả lập và xem kết quả đánh giá tức thời.",
        "realExample": "Hoàn tất đồng thời dự án Secure Smart School, Website giáo dục an toàn, 10 kịch bản Incident Response và Đề thi cuối khóa 30 câu để mở khóa đầy đủ biểu đồ năng lực 7 trụ cột.",
        "threatAnalysis": "Giỏi riêng lẻ một công cụ nhưng thiếu tư duy phối hợp toàn trình giữa Mạng, Ứng dụng, Dữ liệu, Giám sát và Quy trình ứng phó.",
        "mitigations": [
          "Thực hành diễn tập liên hoàn kết hợp cả 12 phân hệ trong Cybersecurity Lab.",
          "Rà soát biểu đồ năng lực 7 miền để ôn tập đúng những bài học còn yếu."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Làm Đề thi đánh giá cuối khóa (30 câu) và kiểm tra điểm trên Bảng đánh giá năng lực 100 điểm."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thành kịch bản diễn tập tổng hợp 5 tình huống liên tiếp trong Incident Response Lab + xuất Incident Report hoàn chỉnh."
        },
        "incidentCase": "Kịch bản tổng hợp: Email Phishing + Lộ API Key + Firewall sai + Mất dữ liệu mẫu → Xử lý tuần tự không bỏ sót bước nào và xác minh hệ thống đạt 100% trạng thái Xanh.",
        "quiz": [
          {
            "q": "Trong bài \"Dự án phòng thủ và ứng phó sự cố tổng hợp\", thuật ngữ \"End-to-End Defense Drill\" có ý nghĩa chính xác là gì?",
            "opts": [
              "Diễn tập phòng thủ và ứng phó sự cố toàn trình từ phát hiện đến phục hồi",
              "Công cụ tăng tốc khung hình đồ họa 3D",
              "Giao thức nén âm thanh không tổn hao",
              "Chuẩn phân vùng ổ cứng vật lý"
            ],
            "ans": 0,
            "exp": "\"End-to-End Defense Drill\" mang nghĩa \"Diễn tập phòng thủ và ứng phó sự cố toàn trình từ phát hiện đến phục hồi\"."
          },
          {
            "q": "Thuật ngữ \"Competency Assessment\" trong nội dung \"Dự án phòng thủ và ứng phó sự cố tổng hợp\" đề cập đến cơ chế nào?",
            "opts": [
              "Phương pháp thiết kế bảng màu giao diện",
              "Đánh giá năng lực theo 7 lĩnh vực trọng tâm trên thang 100 điểm",
              "Tốc độ xung nhịp của bộ nhớ RAM",
              "Chuẩn kết nối màn hình ngoại vi"
            ],
            "ans": 1,
            "exp": "\"Competency Assessment\" là \"Đánh giá năng lực theo 7 lĩnh vực trọng tâm trên thang 100 điểm\", yếu tố then chốt trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong \"Dự án phòng thủ và ứng phó sự cố tổng hợp\" là gì?",
            "opts": [
              "Thay đổi ngôn ngữ hiển thị trang web",
              "Tối ưu kích thước tệp CSS tĩnh",
              "Giỏi riêng lẻ một công cụ nhưng thiếu tư duy phối hợp toàn trình giữa Mạng, Ứng dụng, Dữ liệu, Giám sát và Quy trình ứng phó.",
              "Cập nhật múi giờ hệ thống tự động"
            ],
            "ans": 2,
            "exp": "Nhận diện sớm nguy cơ \"Giỏi riêng lẻ một công cụ nhưng thiếu tư duy phối hợp toàn trình giữa Mạng, Ứng dụng, Dữ liệu, Giám sát và Quy trình ứng phó.\" giúp ngăn chặn thiệt hại trước khi xảy ra sự cố."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu trong \"Dự án phòng thủ và ứng phó sự cố tổng hợp\" là gì?",
            "opts": [
              "Tắt tường lửa và ghi nhật ký để hệ thống chạy nhẹ hơn",
              "Nhúng trực tiếp khóa bí mật vào mã HTML phía trình duyệt",
              "Cho phép mọi người dùng truy cập toàn quyền cơ sở dữ liệu",
              "Thực hành diễn tập liên hoàn kết hợp cả 12 phân hệ trong Cybersecurity Lab."
            ],
            "ans": 3,
            "exp": "Biện pháp phòng thủ chuẩn: \"Thực hành diễn tập liên hoàn kết hợp cả 12 phân hệ trong Cybersecurity Lab.\"."
          },
          {
            "q": "Nội dung của bài \"Dự án phòng thủ và ứng phó sự cố tổng hợp\" gắn liền với định hướng đào tạo nào trên Học viện CodeHub?",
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
            "q": "Khi kiểm chứng biện pháp bảo vệ liên quan đến \"Dự án phòng thủ và ứng phó sự cố tổng hợp\", cách làm đúng chuẩn an toàn là gì?",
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
            "q": "Nguồn tài liệu tham chiếu chuẩn quốc tế/chính thống phù hợp cho bài \"Dự án phòng thủ và ứng phó sự cố tổng hợp\" là gì?",
            "opts": [
              "Trang chia sẻ mã bẻ khóa không rõ nguồn gốc",
              "Tệp đính kèm lạ từ thư rác",
              "NIST CSF 2.0 (2024)",
              "Bài đăng chưa kiểm chứng trên mạng xã hội"
            ],
            "ans": 2,
            "exp": "Nội dung bám sát tài liệu chuẩn hóa chính thống: NIST CSF 2.0 (2024)."
          },
          {
            "q": "Trong kiến trúc bảo vệ hệ thống toàn diện, vai trò của \"Dự án phòng thủ và ứng phó sự cố tổng hợp\" là gì?",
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
            "q": "Phát biểu nào sau đây đúng nhất về nguyên lý cốt lõi của \"Dự án phòng thủ và ứng phó sự cố tổng hợp\"?",
            "opts": [
              "Dự án tốt nghiệp (Capstone 4) tổng hợp toàn diện 7 miền năng lực an ninh mạng: Kiến thức nền tảng, Nhận diện nguy cơ, Bảo mật mạng, Bảo mật hệ thống, Bảo mật ứng dụng & dữ liệu, Giám sát & Xử lý sự cố, và Đạo đức & Trách nhiệm.",
              "Mọi dữ liệu người dùng nhập vào trình duyệt đều mặc định an toàn",
              "Cấu hình mặc định của mọi phần mềm luôn đạt chuẩn bảo mật tối đa",
              "Nhật ký hệ thống không cần thiết khi đã cài tường lửa"
            ],
            "ans": 0,
            "exp": "Nguyên lý cốt lõi: Dự án tốt nghiệp (Capstone 4) tổng hợp toàn diện 7 miền năng lực an ninh mạng: Kiến thức nền tảng, Nhận diện nguy cơ, Bảo mật mạng, Bảo mật hệ thống, Bảo mật ứng dụng & dữ liệu, Giám sát & Xử lý sự cố, và Đạo đức & Trách nhiệm."
          },
          {
            "q": "Nhận định kỹ thuật nào sau đây chính xác theo nội dung \"Dự án phòng thủ và ứng phó sự cố tổng hợp\"?",
            "opts": [
              "Nên chia sẻ chung một tài khoản quản trị cho cả đội ngũ vận hành",
              "Người học xử lý liên hoàn một kịch bản sự cố giả lập đa giai đoạn trên `secure-school.example`: nhận diện email Phishing khởi nguồn → phân tích nhật ký SIEM & Forensics → cô lập máy trạm → thu hồi API Key & phiên lộ → vá cấu hình Firewall/DB/RLS → khôi phục dữ liệu Backup → lập Báo cáo sự cố hoàn chỉnh.",
              "Mã hóa đường truyền HTTPS giúp miễn nhiễm với mọi lỗi ứng dụng web",
              "Xóa nhật ký sau sự cố giúp hệ thống phục hồi nhanh hơn"
            ],
            "ans": 1,
            "exp": "Kiến thức trọng tâm: Người học xử lý liên hoàn một kịch bản sự cố giả lập đa giai đoạn trên `secure-school.example`: nhận diện email Phishing khởi nguồn → phân tích nhật ký SIEM & Forensics → cô lập máy trạm → thu hồi API Key & phiên lộ → vá cấu hình Firewall/DB/RLS → khôi phục dữ liệu Backup → lập Báo cáo sự cố hoàn chỉnh."
          }
        ],
        "summary": "Hoàn thành Dự án Capstone 4 khẳng định năng lực tư duy phòng thủ toàn diện, đạo đức vững vàng và khả năng ứng phó sự cố bài bản trên Học viện CodeHub.",
        "references": [
          "NIST CSF 2.0 (2024)",
          "NIST SP 800-61 Rev. 2",
          "OWASP Top 10:2021",
          "CIS Controls v8"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 20 – CHƯƠNG 20. DỰ ÁN THỰC HÀNH TỔNG HỢP",
      "questions": [
        {
          "q": "[Chương 20 — Bài 77. Xây dựng hệ thống mạng trường học an toàn] Trong bài \"Xây dựng hệ thống mạng trường học an toàn\", thuật ngữ \"Secure Smart School Blueprint\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Bản thiết kế hạ tầng mạng trường học an toàn đa phân vùng giả lập",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Secure Smart School Blueprint\" mang nghĩa \"Bản thiết kế hạ tầng mạng trường học an toàn đa phân vùng giả lập\"."
        },
        {
          "q": "[Chương 20 — Bài 78. Xây dựng phương án bảo mật website giáo dục] Trong bài \"Xây dựng phương án bảo mật website giáo dục\", thuật ngữ \"Application Security Posture\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Trạng thái sẵn sàng bảo mật tổng thể của một ứng dụng web",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"Application Security Posture\" mang nghĩa \"Trạng thái sẵn sàng bảo mật tổng thể của một ứng dụng web\"."
        },
        {
          "q": "[Chương 20 — Bài 79. Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng] Trong bài \"Xây dựng trung tâm giám sát an ninh mạng SOC mô phỏng\", thuật ngữ \"SOC Dashboard\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Bảng điều khiển tập trung hiển thị cảnh báo, lưu lượng và sức khỏe phòng thủ",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"SOC Dashboard\" mang nghĩa \"Bảng điều khiển tập trung hiển thị cảnh báo, lưu lượng và sức khỏe phòng thủ\"."
        },
        {
          "q": "[Chương 20 — Bài 80. Dự án phòng thủ và ứng phó sự cố tổng hợp] Trong bài \"Dự án phòng thủ và ứng phó sự cố tổng hợp\", thuật ngữ \"End-to-End Defense Drill\" có ý nghĩa chính xác là gì?",
          "opts": [
            "Diễn tập phòng thủ và ứng phó sự cố toàn trình từ phát hiện đến phục hồi",
            "Công cụ tăng tốc khung hình đồ họa 3D",
            "Giao thức nén âm thanh không tổn hao",
            "Chuẩn phân vùng ổ cứng vật lý"
          ],
          "ans": 0,
          "exp": "\"End-to-End Defense Drill\" mang nghĩa \"Diễn tập phòng thủ và ứng phó sự cố toàn trình từ phát hiện đến phục hồi\"."
        },
        {
          "q": "Khi triển khai thực tế nội dung Chương 20 (CHƯƠNG 20. DỰ ÁN THỰC HÀNH TỔNG HỢP), nguyên tắc nào luôn được ưu tiên hàng đầu?",
          "opts": [
            "Áp dụng chuẩn phòng thủ quốc tế, kiểm chứng trên môi trường mô phỏng cô lập và tuân thủ pháp luật trong phạm vi CHƯƠNG 20. DỰ ÁN THỰC HÀNH TỔNG HỢP.",
            "Bỏ qua kiểm tra nhật ký và phân quyền để giảm thời gian cấu hình.",
            "Sử dụng dữ liệu người dùng thật trong môi trường thử nghiệm công khai.",
            "Tắt các cơ chế cảnh báo để tránh thông báo nhiều."
          ],
          "ans": 0,
          "exp": "Chương 20 nhấn mạnh phòng thủ chủ động, bảo toàn bằng chứng và tuân thủ chuẩn an ninh mạng quốc tế."
        }
      ]
    }
  }
];
  g.CYBER_FINAL_EXAM = {
  "title": "Đề Thi Đánh Giá Tổng Hợp Cuối Khóa — An Ninh Mạng (30 câu)",
  "durationMinutes": 45,
  "passingScore": 70,
  "questions": [
    {
      "domain": "foundation",
      "q": "Ba trụ cột cốt lõi của mô hình CIA trong an toàn thông tin là gì?",
      "opts": [
        "Confidentiality, Integrity, Availability",
        "Control, Internet, Access",
        "Cipher, Identity, Audit",
        "Cloud, Interface, Architecture"
      ],
      "ans": 0,
      "exp": "Mô hình CIA gồm Tính bí mật (Confidentiality), Tính toàn vẹn (Integrity) và Tính sẵn sàng (Availability)."
    },
    {
      "domain": "foundation",
      "q": "Định hướng đào tạo của môn An ninh mạng trên Học viện CodeHub tập trung vào vai trò nào?",
      "opts": [
        "Phòng thủ (Blue Team), bảo vệ hệ thống, quản trị rủi ro và ứng phó sự cố hợp pháp",
        "Khai thác lỗ hổng tự động máy chủ bên ngoài",
        "Dò mật khẩu tài khoản mạng xã hội",
        "Gửi lưu lượng làm nghẽn website công cộng"
      ],
      "ans": 0,
      "exp": "Môn học xây dựng năng lực phòng thủ, đạo đức nghề nghiệp và tuân thủ pháp luật."
    },
    {
      "domain": "network",
      "q": "Trong mô hình OSI, tường lửa kiểm soát IP và cổng TCP/UDP hoạt động chủ yếu ở tầng nào?",
      "opts": [
        "Tầng 1 và Tầng 2",
        "Tầng 3 (Network) và Tầng 4 (Transport)",
        "Chỉ Tầng 6 (Presentation)",
        "Chỉ Tầng 1 (Physical)"
      ],
      "ans": 1,
      "exp": "Lọc địa chỉ IP nằm ở tầng 3 (Network) và lọc cổng TCP/UDP nằm ở tầng 4 (Transport)."
    },
    {
      "domain": "network",
      "q": "Cặp giao thức nào sau đây thay thế an toàn cho HTTP và Telnet bằng kết nối mã hóa?",
      "opts": [
        "FTP và SMTP",
        "HTTPS (443) và SSH (22)",
        "ICMP và ARP",
        "POP3 và SNMPv1"
      ],
      "ans": 1,
      "exp": "HTTPS (TLS) thay thế HTTP bản rõ và SSH thay thế Telnet bản rõ."
    },
    {
      "domain": "threats",
      "q": "Loại mã độc nào có khả năng tự nhân bản và lan truyền qua mạng mà không cần người dùng mở tệp?",
      "opts": [
        "Virus tệp đơn thuần",
        "Worm (Sâu máy tính)",
        "Adware hiển thị quảng cáo",
        "Cookie phiên"
      ],
      "ans": 1,
      "exp": "Worm tự lan truyền qua mạng bằng cách lợi dụng lỗ hổng hoặc chia sẻ không an toàn."
    },
    {
      "domain": "threats",
      "q": "Biện pháp phòng thủ hiệu quả và tin cậy nhất trước mã độc tống tiền Ransomware là gì?",
      "opts": [
        "Chuẩn bị sẵn tiền để trả chuộc",
        "Sao lưu 3-2-1 có bản ngoại tuyến/bất biến kết hợp MFA, phân đoạn mạng và đặc quyền tối thiểu",
        "Tắt phần mềm diệt virus để giảm tải CPU",
        "Chia sẻ quyền Full Control cho Everyone trên File Server"
      ],
      "ans": 1,
      "exp": "CISA khuyến cáo không trả tiền chuộc; sao lưu 3-2-1 bất biến là bảo đảm phục hồi chắc chắn nhất."
    },
    {
      "domain": "threats",
      "q": "Phương thức xác thực nào sau đây có khả năng chống lừa đảo Phishing tên miền giả tốt nhất?",
      "opts": [
        "Mật khẩu 6 chữ số",
        "SMS OTP",
        "Passkey / Khóa bảo mật FIDO2 (WebAuthn)",
        "Câu hỏi bảo mật ngày sinh"
      ],
      "ans": 2,
      "exp": "Passkey/FIDO2 gắn chặt với tên miền hợp pháp bằng mật mã khóa công khai nên không thể bị lừa trên trang giả."
    },
    {
      "domain": "threats",
      "q": "Trong địa chỉ \"https://portal.school.edu.vn.login-verify.example/auth\", tên miền chính (Root Domain) thực sự là gì?",
      "opts": [
        "portal.school.edu.vn",
        "school.edu.vn",
        "login-verify.example",
        "auth"
      ],
      "ans": 2,
      "exp": "Đọc ngược từ dấu \"/\" đầu tiên về bên trái, tên miền chính sở hữu trang này là \"login-verify.example\" → dấu hiệu giả mạo."
    },
    {
      "domain": "threats",
      "q": "Khi nhận cuộc gọi video nghi ngờ Deepfake AI yêu cầu chuyển tiền gấp, hành động an toàn nhất là gì?",
      "opts": [
        "Chuyển tiền ngay vì thấy khuôn mặt giống người thân",
        "Ngắt cuộc gọi, tự gọi lại số điện thoại chính chủ độc lập và kiểm tra bằng thông tin riêng tư",
        "Đọc mã OTP ngân hàng để xác minh",
        "Bấm vào đường dẫn lạ gửi kèm tin nhắn"
      ],
      "ans": 1,
      "exp": "Xác minh qua kênh độc lập (Out-of-Band Verification) phá vỡ triệt để kịch bản giả mạo Deepfake."
    },
    {
      "domain": "app_data",
      "q": "Nhận định nào đúng về Caesar Cipher và Vigenère Cipher?",
      "opts": [
        "An toàn tương đương AES-256",
        "Chỉ phục vụ giảng dạy lịch sử mật mã, không phù hợp bảo vệ dữ liệu hiện đại",
        "Là chuẩn mã hóa bắt buộc trong TLS 1.3",
        "Được dùng để lưu mật khẩu ngân hàng"
      ],
      "ans": 1,
      "exp": "Mật mã cổ điển rất dễ bị phá bằng phân tích tần suất, chỉ dùng minh họa lịch sử."
    },
    {
      "domain": "app_data",
      "q": "Thuật toán nào sau đây là chuẩn mã hóa đối xứng hiện đại cung cấp cả bí mật và xác thực toàn vẹn?",
      "opts": [
        "AES-GCM",
        "Caesar Cipher",
        "MD5",
        "Base64"
      ],
      "ans": 0,
      "exp": "AES-GCM (AEAD) vừa mã hóa tốc độ cao vừa xác thực tính toàn vẹn dữ liệu."
    },
    {
      "domain": "app_data",
      "q": "Tại sao hệ thống thực tế như HTTPS sử dụng Mã hóa lai (Hybrid Encryption)?",
      "opts": [
        "Vì RSA quá chậm khi mã hóa lượng dữ liệu lớn nên dùng bất đối xứng trao đổi khóa phiên rồi dùng đối xứng AES mã hóa dữ liệu",
        "Vì AES không thể giải mã được",
        "Vì hàm băm SHA-256 dùng để mã hóa video",
        "Để bỏ qua bước xác thực chứng chỉ"
      ],
      "ans": 0,
      "exp": "Mã hóa lai tận dụng thế mạnh trao đổi khóa của bất đối xứng và tốc độ cao của đối xứng."
    },
    {
      "domain": "app_data",
      "q": "Tính chất \"Hiệu ứng tuyết lở\" (Avalanche Effect) của hàm băm SHA-256 có ý nghĩa gì?",
      "opts": [
        "Chỉ thay đổi 1 bit ở đầu vào sẽ làm thay đổi hoàn toàn giá trị băm đầu ra",
        "Có thể giải ngược giá trị băm về dữ liệu gốc",
        "Tệp càng lớn thì chuỗi băm càng dài",
        "Cho phép nén dữ liệu còn 10% dung lượng"
      ],
      "ans": 0,
      "exp": "Hiệu ứng tuyết lở giúp phát hiện ngay lập tức bất kỳ chỉnh sửa nhỏ nào đối với tệp hoặc văn bản."
    },
    {
      "domain": "system",
      "q": "Sự khác nhau cốt lõi giữa Authentication (AuthN) và Authorization (AuthZ) là gì?",
      "opts": [
        "AuthN xác minh \"bạn là ai\", còn AuthZ quyết định \"bạn được phép làm gì\"",
        "AuthN dùng cho mạng, AuthZ dùng cho phần cứng",
        "Cả hai hoàn toàn giống nhau",
        "AuthZ luôn thực hiện trước AuthN"
      ],
      "ans": 0,
      "exp": "Xác thực danh tính (AuthN) phải hoàn thành trước khi kiểm tra phân quyền (AuthZ)."
    },
    {
      "domain": "system",
      "q": "Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege) nhằm mục đích chính là gì?",
      "opts": [
        "Cấp quyền tối thiểu cần thiết để thu hẹp phạm vi thiệt hại (Blast Radius) nếu tài khoản gặp sự cố",
        "Cấp quyền Admin cho mọi người dùng để tránh báo lỗi",
        "Tắt toàn bộ tài khoản người dùng thường",
        "Xóa bỏ mọi nhóm phân quyền RBAC"
      ],
      "ans": 0,
      "exp": "Thu hẹp quyền hạn xuống mức tối thiểu giảm thiểu rủi ro leo thang và lan rộng sự cố."
    },
    {
      "domain": "system",
      "q": "Cấu hình nào sau đây tăng cường bảo mật đúng chuẩn cho máy chủ Linux truy cập qua SSH?",
      "opts": [
        "Bật PermitRootLogin yes và dùng mật khẩu ngắn",
        "Tắt đăng nhập root trực tiếp, ưu tiên xác thực bằng SSH Key và dùng sudo khi cần",
        "Chuyển quyền toàn bộ /etc sang chmod 777",
        "Mở thêm cổng Telnet 23 để dự phòng"
      ],
      "ans": 1,
      "exp": "Khóa root SSH, dùng SSH Key + sudo + Firewall là chuẩn gia cố Linux."
    },
    {
      "domain": "network",
      "q": "Trong kiến trúc mạng trường học an toàn, Database Server và Domain Controller nên đặt ở vùng nào?",
      "opts": [
        "Đặt trực tiếp trên Internet công cộng",
        "Đặt trong vùng DMZ cùng máy chủ web công khai",
        "Đặt sâu trong vùng Internal LAN tách biệt, chỉ cho phép kết nối có kiểm soát qua Firewall",
        "Đặt chung VLAN với Wi-Fi khách miễn phí"
      ],
      "ans": 2,
      "exp": "Chỉ đặt dịch vụ tiếp xúc ngoài (Web/Proxy) ở DMZ; tài sản lõi như DB và DC phải bảo vệ sâu trong Internal LAN."
    },
    {
      "domain": "network",
      "q": "Chuẩn bảo mật mạng không dây nào hiện đại và an toàn nhất cho mạng Wi-Fi ngày nay?",
      "opts": [
        "WEP",
        "WPA-TKIP",
        "WPA3 (Personal SAE hoặc Enterprise 802.1X)",
        "Open Wi-Fi không mật khẩu"
      ],
      "ans": 2,
      "exp": "WPA3 khắc phục các điểm yếu của thế hệ cũ, chống dò mật khẩu ngoại tuyến và hỗ trợ Forward Secrecy."
    },
    {
      "domain": "app_data",
      "q": "Biện pháp phòng chống triệt để nhất đối với lỗ hổng SQL Injection là gì?",
      "opts": [
        "Chỉ kiểm tra độ dài chuỗi bằng HTML maxlength",
        "Sử dụng Truy vấn tham số hóa (Parameterized Queries / Prepared Statements) kết hợp kiểm tra đầu vào phía máy chủ",
        "Đổi tên bảng thành chữ hoa",
        "Tắt kết nối HTTPS"
      ],
      "ans": 1,
      "exp": "Prepared Statements tách biệt hoàn toàn cú pháp câu lệnh SQL với dữ liệu người dùng."
    },
    {
      "domain": "app_data",
      "q": "Cờ Cookie nào giúp ngăn mã JavaScript trên trình duyệt đọc giá trị Session Cookie (giảm tác hại XSS)?",
      "opts": [
        "HttpOnly",
        "PublicOnly",
        "NoCache",
        "AllowAll"
      ],
      "ans": 0,
      "exp": "Cờ HttpOnly ngăn truy cập `document.cookie` đối với cookie phiên."
    },
    {
      "domain": "app_data",
      "q": "Cơ chế nào trong PostgreSQL/Supabase bảo đảm mỗi người dùng chỉ truy vấn được đúng hàng dữ liệu thuộc về mình?",
      "opts": [
        "Row Level Security (RLS)",
        "Auto Increment",
        "Full Outer Join",
        "Public Bucket"
      ],
      "ans": 0,
      "exp": "RLS áp dụng chính sách lọc trực tiếp ở cấp hàng trong cơ sở dữ liệu."
    },
    {
      "domain": "app_data",
      "q": "Khóa đặc quyền máy chủ (như `service_role key` hoặc API Key trả phí) phải được quản lý như thế nào?",
      "opts": [
        "Nhúng thẳng vào mã HTML để trình duyệt gọi nhanh",
        "Giữ tuyệt đối ở phía máy chủ/Edge Function qua biến môi trường, không bao giờ đưa lên frontend hay đẩy lên Git",
        "Lưu trong bình luận của tệp CSS",
        "Chia sẻ trong tệp README công khai"
      ],
      "ans": 1,
      "exp": "Lộ khóa đặc quyền ở frontend cho phép bất kỳ ai sử dụng trái phép tài nguyên."
    },
    {
      "domain": "foundation",
      "q": "Theo thang điểm CVSS v3.1, lỗ hổng đạt 9.0 đến 10.0 thuộc mức độ nghiêm trọng nào?",
      "opts": [
        "Low (Thấp)",
        "Medium (Trung bình)",
        "High (Cao)",
        "Critical (Nghiêm trọng)"
      ],
      "ans": 3,
      "exp": "CVSS v3.1 phân 9.0–10.0 là mức Critical, cần ưu tiên khắc phục khẩn cấp."
    },
    {
      "domain": "monitoring",
      "q": "Sự khác biệt cơ bản giữa IDS và IPS là gì?",
      "opts": [
        "IDS giám sát thụ động và phát cảnh báo, còn IPS đặt trên đường truyền (Inline) có khả năng chủ động chặn lưu lượng độc hại",
        "IDS mã hóa dữ liệu, IPS sao lưu ổ đĩa",
        "IDS chỉ chạy trên điện thoại, IPS chỉ chạy trên máy in",
        "Không có sự khác biệt nào"
      ],
      "ans": 0,
      "exp": "IDS = Detection (phát hiện/cảnh báo); IPS = Prevention (phát hiện + chủ động ngăn chặn)."
    },
    {
      "domain": "monitoring",
      "q": "Vì sao đồng bộ thời gian (NTP) trên mọi máy chủ lại quan trọng khi vận hành SIEM và điều tra số?",
      "opts": [
        "Để ghép nối chính xác trình tự thời gian (Timeline) giữa nhật ký của nhiều máy chủ khác nhau",
        "Để tăng tốc độ mạng LAN lên gấp đôi",
        "Để thay thế chứng chỉ HTTPS",
        "Để tự động tạo mật khẩu mới"
      ],
      "ans": 0,
      "exp": "Đồng hồ lệch nhau sẽ làm sai lệch hoàn toàn thứ tự nhân – quả khi điều tra nhật ký đa nguồn."
    },
    {
      "domain": "monitoring",
      "q": "Theo NIST SP 800-61 Rev. 2, 4 giai đoạn của vòng đời Ứng phó sự cố là gì?",
      "opts": [
        "Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity",
        "Install → Run → Delete → Format",
        "Scan → Exploit → Hide → Exit",
        "Design → Print → Archive → Sell"
      ],
      "ans": 0,
      "exp": "Vòng đời chuẩn NIST gồm 4 giai đoạn khép kín từ Chuẩn bị đến Rút kinh nghiệm sau sự cố."
    },
    {
      "domain": "monitoring",
      "q": "Trong điều tra số (Digital Forensics), mục đích chính của biên bản Chain of Custody và mã băm SHA-256 là gì?",
      "opts": [
        "Chứng minh nguồn gốc, quá trình bảo quản liên tục và tính nguyên vẹn không bị thay đổi của chứng cứ số",
        "Tăng dung lượng ổ đĩa chứa nhật ký",
        "Nén dữ liệu để gửi qua mạng xã hội",
        "Xóa bớt các dòng log cũ"
      ],
      "ans": 0,
      "exp": "Chain of Custody + SHA-256 bảo đảm giá trị khách quan và toàn vẹn của chứng cứ."
    },
    {
      "domain": "foundation",
      "q": "Khung NIST Cybersecurity Framework (CSF) 2.0 bổ sung chức năng trung tâm nào bên cạnh 5 chức năng truyền thống?",
      "opts": [
        "Govern (Quản trị)",
        "Print (In ấn)",
        "Broadcast (Quảng bá)",
        "Compress (Nén)"
      ],
      "ans": 0,
      "exp": "NIST CSF 2.0 gồm 6 chức năng: Govern, Identify, Protect, Detect, Respond, Recover."
    },
    {
      "domain": "app_data",
      "q": "Nguyên tắc an toàn cốt lõi khi sử dụng các công cụ AI tạo sinh công cộng là gì?",
      "opts": [
        "Tuyệt đối không dán thông tin định danh cá nhân (PII), mật khẩu, API Key hoặc tài liệu mật thật; hãy dùng dữ liệu ẩn danh/giả lập",
        "Dán toàn bộ cơ sở dữ liệu thật để AI phân tích nhanh hơn",
        "Tắt toàn bộ xác thực trên ứng dụng AI",
        "Tin tưởng 100% đầu ra AI mà không cần kiểm chứng"
      ],
      "ans": 0,
      "exp": "Bảo vệ dữ liệu nhạy cảm và luôn kiểm chứng đầu ra là kỷ luật bắt buộc khi dùng AI tạo sinh."
    },
    {
      "domain": "ethics",
      "q": "Khi tình cờ phát hiện một lỗi cấu hình trên trang web bên ngoài không thuộc quyền quản lý của mình, hành động đúng đạo đức và pháp luật là gì?",
      "opts": [
        "Tải toàn bộ dữ liệu về máy để lưu làm kỷ niệm",
        "Không khai thác hay truy cập sâu hơn; báo cáo có trách nhiệm (Responsible Disclosure) cho đơn vị chủ quản khắc phục",
        "Đăng công khai cách khai thác lên diễn đàn",
        "Dùng công cụ quét tự động toàn bộ máy chủ đó"
      ],
      "ans": 1,
      "exp": "Tôn trọng pháp luật, không xâm nhập vượt phạm vi và báo cáo thiện chí là chuẩn mực đạo đức an ninh mạng."
    }
  ]
};
  g.CYBER_GLOSSARY_REF = [
  {
    "term": "CIA Triad",
    "vi": "Mô hình 3 trụ cột: Bí mật (Confidentiality), Toàn vẹn (Integrity), Sẵn sàng (Availability)",
    "cat": "Nền tảng"
  },
  {
    "term": "Blue Team",
    "vi": "Đội phòng thủ an ninh mạng phụ trách bảo vệ, giám sát và ứng phó sự cố",
    "cat": "Nền tảng"
  },
  {
    "term": "Defense in Depth",
    "vi": "Chiến lược phòng thủ nhiều lớp bổ trợ lẫn nhau",
    "cat": "Nền tảng"
  },
  {
    "term": "Zero Trust (ZTA)",
    "vi": "Kiến trúc không tin cậy mặc định — luôn xác minh tường minh mọi truy cập",
    "cat": "Kiến trúc"
  },
  {
    "term": "Attack Surface",
    "vi": "Tổng bề mặt các điểm tiếp xúc có thể bị lợi dụng trên hệ thống",
    "cat": "Rủi ro"
  },
  {
    "term": "VLAN (802.1Q)",
    "vi": "Mạng LAN ảo phân đoạn miền quảng bá tách biệt các nhóm thiết bị",
    "cat": "Mạng"
  },
  {
    "term": "DMZ",
    "vi": "Vùng mạng đệm đặt máy chủ công khai tách khỏi mạng nội bộ nhạy cảm",
    "cat": "Mạng"
  },
  {
    "term": "Default-Deny",
    "vi": "Chính sách tường lửa mặc định chặn mọi kết nối chưa được cho phép tường minh",
    "cat": "Mạng"
  },
  {
    "term": "VPN Tunnel",
    "vi": "Đường hầm mã hóa bảo vệ dữ liệu truyền từ xa qua mạng công cộng",
    "cat": "Mạng"
  },
  {
    "term": "WPA3-SAE / 802.1X",
    "vi": "Chuẩn bảo mật Wi-Fi hiện đại chống dò mật khẩu và xác thực doanh nghiệp",
    "cat": "Không dây"
  },
  {
    "term": "Phishing / Smishing / Quishing",
    "vi": "Lừa đảo giả mạo qua email, tin nhắn SMS hoặc mã QR",
    "cat": "Nguy cơ"
  },
  {
    "term": "Social Engineering",
    "vi": "Kỹ nghệ xã hội thao túng tâm lý con người để khai thác thông tin",
    "cat": "Nguy cơ"
  },
  {
    "term": "Ransomware",
    "vi": "Mã độc mã hóa dữ liệu và đòi tiền chuộc (phòng bằng Backup 3-2-1 bất biến)",
    "cat": "Nguy cơ"
  },
  {
    "term": "DDoS & Rate Limiting",
    "vi": "Làm quá tải dịch vụ phân tán và cơ chế giới hạn tần suất yêu cầu để phòng thủ",
    "cat": "Nguy cơ"
  },
  {
    "term": "Deepfake",
    "vi": "Nội dung video/giọng nói giả lập bằng AI cần xác minh qua kênh độc lập",
    "cat": "AI & Lừa đảo"
  },
  {
    "term": "AES-256-GCM",
    "vi": "Chuẩn mã hóa đối xứng hiện đại bảo đảm đồng thời bí mật và toàn vẹn (AEAD)",
    "cat": "Mật mã"
  },
  {
    "term": "RSA / ECC",
    "vi": "Mật mã bất đối xứng dùng cặp khóa công khai – riêng tư",
    "cat": "Mật mã"
  },
  {
    "term": "SHA-256",
    "vi": "Hàm băm một chiều 256-bit tạo dấu vân tay kiểm tra toàn vẹn dữ liệu",
    "cat": "Mật mã"
  },
  {
    "term": "Digital Signature",
    "vi": "Chữ ký số chứng thực nguồn gốc, toàn vẹn và chống chối bỏ",
    "cat": "Mật mã"
  },
  {
    "term": "TLS 1.3 & HSTS",
    "vi": "Giao thức mã hóa HTTPS hiện đại và header bắt buộc trình duyệt dùng HTTPS",
    "cat": "Web"
  },
  {
    "term": "MFA & Passkey",
    "vi": "Xác thực đa yếu tố và đăng nhập không mật khẩu chống Phishing (FIDO2/WebAuthn)",
    "cat": "Danh tính"
  },
  {
    "term": "Salt & Password Hashing",
    "vi": "Trộn chuỗi ngẫu nhiên Salt và băm chậm để bảo vệ mật khẩu phía máy chủ",
    "cat": "Danh tính"
  },
  {
    "term": "RBAC",
    "vi": "Phân quyền truy cập theo vai trò công việc",
    "cat": "Phân quyền"
  },
  {
    "term": "Principle of Least Privilege",
    "vi": "Nguyên tắc chỉ cấp đúng quyền tối thiểu cần thiết để thu hẹp phạm vi rủi ro",
    "cat": "Phân quyền"
  },
  {
    "term": "IAM",
    "vi": "Quản trị toàn bộ vòng đời danh tính và quyền truy cập (Joiner-Mover-Leaver)",
    "cat": "Phân quyền"
  },
  {
    "term": "SQL Injection & Prepared Statement",
    "vi": "Lỗ hổng ghép chuỗi SQL và giải pháp truy vấn tham số hóa triệt để",
    "cat": "Web & DB"
  },
  {
    "term": "XSS & Output Encoding",
    "vi": "Lỗ hổng chèn script trình duyệt và biện pháp mã hóa đầu ra + CSP",
    "cat": "Web & DB"
  },
  {
    "term": "CSRF Token & SameSite",
    "vi": "Cơ chế chống giả mạo yêu cầu liên trang trên trình duyệt",
    "cat": "Web & DB"
  },
  {
    "term": "HttpOnly / Secure Cookie",
    "vi": "Cờ bảo vệ cookie phiên khỏi bị JS đọc và chỉ gửi qua HTTPS",
    "cat": "Web & DB"
  },
  {
    "term": "Row Level Security (RLS)",
    "vi": "Chính sách bảo mật cấp dòng trong PostgreSQL/Supabase",
    "cat": "Web & DB"
  },
  {
    "term": "BOLA (OWASP API1)",
    "vi": "Lỗi thiếu kiểm tra quyền sở hữu đối tượng trong REST API",
    "cat": "API & Cloud"
  },
  {
    "term": "JWT & OAuth 2.0",
    "vi": "Chuẩn token phiên có chữ ký số và khung ủy quyền theo phạm vi",
    "cat": "API & Cloud"
  },
  {
    "term": "Shared Responsibility Model",
    "vi": "Phân định trách nhiệm bảo mật giữa nhà cung cấp và người dùng đám mây",
    "cat": "API & Cloud"
  },
  {
    "term": "CVE & CVSS v3.1",
    "vi": "Mã định danh lỗ hổng toàn cầu và thang điểm nghiêm trọng 0.0–10.0",
    "cat": "Lỗ hổng"
  },
  {
    "term": "IDS / IPS",
    "vi": "Hệ thống phát hiện (thụ động) và ngăn chặn (chủ động Inline) xâm nhập",
    "cat": "Giám sát SOC"
  },
  {
    "term": "SIEM & SOC",
    "vi": "Nền tảng tương quan nhật ký tập trung và Trung tâm điều hành an ninh mạng",
    "cat": "Giám sát SOC"
  },
  {
    "term": "Incident Response (NIST 800-61)",
    "vi": "Quy trình 4 giai đoạn: Chuẩn bị, Phát hiện/Phân tích, Cô lập/Phục hồi, Bài học",
    "cat": "Ứng phó"
  },
  {
    "term": "Chain of Custody",
    "vi": "Biên bản chuỗi bảo quản chứng cứ số kèm mã băm SHA-256",
    "cat": "Điều tra số"
  },
  {
    "term": "NIST CSF 2.0 & ISO 27001",
    "vi": "Khung quản trị 6 chức năng và tiêu chuẩn hệ thống quản lý ATTT ISMS",
    "cat": "Quản trị"
  },
  {
    "term": "Prompt Injection",
    "vi": "Rủi ro chèn chỉ dẫn ẩn vào dữ liệu đầu vào làm lệch hành vi ứng dụng AI",
    "cat": "AI & Đạo đức"
  }
];
  g.CYBER_STANDARDS_REF = [
  {
    "name": "NIST Cybersecurity Framework (CSF) 2.0",
    "org": "NIST (2024)",
    "scope": "Khung quản trị 6 chức năng: Govern, Identify, Protect, Detect, Respond, Recover."
  },
  {
    "name": "NIST SP 800-61 Rev. 2",
    "org": "NIST",
    "scope": "Hướng dẫn chuẩn quốc tế về quy trình ứng phó sự cố an ninh mạng."
  },
  {
    "name": "NIST SP 800-207",
    "org": "NIST",
    "scope": "Kiến trúc Zero Trust (Zero Trust Architecture)."
  },
  {
    "name": "OWASP Top 10:2021 & API Top 10:2023",
    "org": "OWASP Foundation",
    "scope": "10 rủi ro bảo mật hàng đầu trên ứng dụng Web, REST API và LLM (2025)."
  },
  {
    "name": "CIS Critical Security Controls v8",
    "org": "Center for Internet Security",
    "scope": "18 nhóm biện pháp kỹ thuật phòng thủ thực chiến ưu tiên theo quy mô."
  },
  {
    "name": "CISA #StopRansomware & KEV Catalog",
    "org": "CISA",
    "scope": "Hướng dẫn phòng ngừa Ransomware và danh mục lỗ hổng ưu tiên vá."
  },
  {
    "name": "ISO/IEC 27001:2022",
    "org": "ISO / IEC",
    "scope": "Tiêu chuẩn quốc tế về Hệ thống quản lý an toàn thông tin (ISMS)."
  },
  {
    "name": "MITRE ATT&CK (Defensive Matrix)",
    "org": "MITRE",
    "scope": "Cơ sở tri thức hành vi dùng cho phát hiện, phân tích SOC và kiểm định phòng thủ."
  },
  {
    "name": "Luật An ninh mạng 24/2018/QH14 & NĐ 13/2023/NĐ-CP",
    "org": "Quốc hội / Chính phủ Việt Nam",
    "scope": "Khung pháp lý về an ninh mạng, an toàn thông tin mạng và bảo vệ dữ liệu cá nhân tại Việt Nam."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
