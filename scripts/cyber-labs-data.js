/* ============================================================================
   HỌC VIỆN CODEHUB — CYBERSECURITY INTERACTIVE DATASETS & AUTO-GRADER
   - 30 Phishing Awareness Scenarios (10 categories × 3)
   - 50 Blue-Team Cybersecurity Challenges (5 Levels × 10)
   - 50 Incident Response Scenarios (10 categories × 5, with live state checks)
   - 240 Practice Exercises (Nhận biết / Thông hiểu / Vận dụng / Nâng cao)
   - 14 Projects (10 Practical + 4 Capstone)
   - 100-Point Competency Assessment Engine (7 Domains)
   ============================================================================ */
(function (global) {
  'use strict';

  // ---- 1. 30 PHISHING AWARENESS SCENARIOS (10 Categories × 3) ----
  const PHISHING_TEMPLATES = [
    ['Email giả mạo ngân hàng', 'High', 'Ngân hàng Mẫu <alert@bank-verify-urgent.example>', 'Tài khoản của bạn sẽ bị khóa sau 15 phút nếu không bấm http://bank-login.verify-urgent.example để xác nhận OTP.', ['Tên miền gửi không phải ngân hàng chính thức', 'Tạo áp lực khẩn cấp 15 phút', 'Yêu cầu cung cấp mã OTP qua đường dẫn lạ'], 'Gọi trực tiếp số hotline in trên mặt sau thẻ ngân hàng hoặc mở ứng dụng ngân hàng chính thức.'],
    ['Email giả mạo nhà trường', 'High', 'Phòng Đào tạo <daotao@school-update-free.example>', 'Học sinh cần nhập mật khẩu cổng trường vào biểu mẫu ngoài để giữ điểm thi học kỳ.', ['Địa chỉ email miễn phí không thuộc miền trường học', 'Yêu cầu nhập mật khẩu tài khoản qua biểu mẫu lạ', 'Đe dọa hủy điểm học kỳ'], 'Kiểm tra thông báo trực tiếp trên cổng trường chính thức hoặc hỏi giáo viên chủ nhiệm.'],
    ['Tin nhắn thông báo trúng thưởng', 'Medium', 'SMS: QUATANG-VIP', 'Chúc mừng bạn trúng thưởng điện thoại cao cấp! Chuyển phí xác nhận 500.000đ và bấm link rút gọn ngay hôm nay.', ['Trúng thưởng bất ngờ dù không tham gia chương trình', 'Yêu cầu nộp phí nhận thưởng trước', 'Sử dụng đường dẫn rút gọn che giấu tên miền thật'], 'Không bấm link, không chuyển tiền; chặn và báo cáo tin nhắn rác tới nhà mạng.'],
    ['Tin nhắn yêu cầu cung cấp OTP', 'Critical', 'Zalo/SMS người lạ tự xưng nhân viên hỗ trợ', 'Hệ thống đang nâng cấp, vui lòng đọc ngay mã OTP 6 số vừa gửi về điện thoại để hoàn tất bảo vệ tài khoản.', ['Yêu cầu cung cấp mã OTP cá nhân', 'Mạo danh nhân viên kỹ thuật', 'Thúc giục thao tác ngay lập tức'], 'Tuyệt đối KHÔNG cung cấp mã OTP cho bất kỳ ai; nhân viên thật không bao giờ hỏi OTP.'],
    ['Website đăng nhập giả lập', 'Critical', 'https://portal.secure-school.example.auth-check.example/login', 'Giao diện giống hệt trang đăng nhập trường học nhưng địa chỉ thanh trình duyệt kết thúc bằng auth-check.example.', ['Subdomain Spoofing (miền gốc là auth-check.example)', 'Khóa HTTPS không chứng minh trang là chính chủ', 'Trình quản lý mật khẩu/Passkey không tự nhận diện'], 'Đóng ngay tab đó, tự gõ đúng tên miền chính thức hoặc mở từ Bookmark đã lưu.'],
    ['Đường dẫn đáng ngờ', 'High', 'http://198.51.100.75/school/update-pass.html', 'Đường dẫn dùng địa chỉ IP trần, không có HTTPS (http://) và chứa biểu mẫu đòi nhập thông tin đăng nhập.', ['Không sử dụng HTTPS (http:// bản rõ)', 'Dùng địa chỉ IP thay vì tên miền tổ chức', 'Đường dẫn yêu cầu cập nhật mật khẩu bất thường'], 'Dùng URL Structure Analyzer kiểm tra văn bản; tuyệt đối không nhập thông tin vào trang HTTP/IP lạ.'],
    ['Mã QR giả lập (Quishing)', 'High', 'Tờ rơi dán đè mã QR tại bảng thông báo', 'Mã QR hứa hẹn "Tải tài liệu ôn thi miễn phí" nhưng xem trước đường dẫn trỏ về free-gift-steal.example.', ['Mã QR có dấu hiệu dán đè bất thường', 'Đích URL không thuộc tên miền giáo dục chính thức', 'Yêu cầu đăng nhập tài khoản để tải tệp'], 'Luôn bật chế độ xem trước URL của trình quét QR và chỉ tải học liệu từ nguồn chính thống.'],
    ['Tin nhắn mạo danh người thân', 'Critical', 'Tài khoản mạng xã hội nhắn vay tiền gấp', 'Nhắn tin "Mình đang có việc gấp ở bệnh viện, chuyển ngay 5 triệu vào tài khoản tên người lạ này, chiều trả lại ngay!".', ['Thúc giục chuyển tiền ngay lập tức', 'Số tài khoản nhận mang tên người lạ khác hẳn', 'Né tránh gọi điện thoại trực tiếp xác nhận'], 'Gọi điện thoại trực tiếp qua số di động thật để xác minh giọng nói và hoàn cảnh trước khi chuyển tiền.'],
    ['Nội dung Deepfake giả lập', 'Critical', 'Cuộc gọi video 5 giây hình mờ chập chờn', 'Hình ảnh giống người quen nhờ chuyển tiền gấp rồi ngắt máy ngay với lý do "mạng yếu" và nhắn số tài khoản lạ.', ['Video ngắn bất thường, hình mờ giật, chuyển động miệng thiếu tự nhiên', 'Nhanh chóng ngắt máy tránh trả lời câu hỏi riêng', 'Yêu cầu chuyển tiền khẩn cấp vào tài khoản không khớp tên'], 'Gọi lại bằng cuộc gọi thoại thường và hỏi câu hỏi bí mật gia đình để xác minh 2 chiều.'],
    ['Tình huống lừa đảo bằng AI', 'High', 'Email tiếng Việt trau chuốt viết bằng AI mạo danh đối tác', 'Email không còn lỗi chính tả, trích dẫn đúng tên lớp/tên trường từ mạng xã hội công khai để lừa mở tệp hóa đơn `.zip`.', ['Cá nhân hóa bằng thông tin công khai trên mạng xã hội', 'Đính kèm tệp nén lạ yêu cầu giải nén có mật khẩu', 'Tên miền người gửi sai lệch 1 ký tự (Typosquatting)'], 'Không mở tệp nén lạ; xác minh trực tiếp qua kênh liên lạc chính thức độc lập.']
  ];

  const CYBER_PHISHING_SCENARIOS = [];
  for (let variant = 1; variant <= 3; variant++) {
    PHISHING_TEMPLATES.forEach((t, idx) => {
      const id = `ph-${String((variant - 1) * 10 + idx + 1).padStart(2, '0')}`;
      const suffix = variant === 1 ? ' (Mẫu cơ bản)' : (variant === 2 ? ' (Biến thể nâng cao)' : ' (Tình huống tổng hợp)');
      CYBER_PHISHING_SCENARIOS.push({
        id,
        category: t[0],
        risk: t[1],
        title: `${t[0]}${suffix}`,
        sender: t[2],
        content: t[3],
        redFlags: t[4],
        decoyFlag: 'Giao diện sử dụng phông chữ tiếng Việt có dấu thông thường',
        verifyStep: t[5],
        safeAction: 'Không bấm liên kết/không gửi OTP/không chuyển tiền → Xác minh kênh độc lập → Báo cáo bộ phận IT/SOC hoặc cơ quan chức năng.'
      });
    });
  }

  // ---- 2. 50 BLUE-TEAM CYBERSECURITY CHALLENGES (5 Levels × 10) ----
  const CHALLENGE_LEVELS = [
    'Cấp độ 1: Cybersecurity Beginner',
    'Cấp độ 2: Security Analyst',
    'Cấp độ 3: Network Defender',
    'Cấp độ 4: SOC Analyst',
    'Cấp độ 5: Cybersecurity Specialist'
  ];

  const CHALLENGE_SEEDS = [
    // Level 1: Beginner (10)
    [0, 'Nhận diện trụ cột CIA bị vi phạm khi dữ liệu bị sửa 1 byte', 'Integrity', ['Confidentiality', 'Integrity', 'Availability', 'Authentication'], 'Sửa đổi dữ liệu trái phép vi phạm Tính toàn vẹn (Integrity).'],
    [0, 'Chọn độ dài mật khẩu tối thiểu khuyến nghị theo NIST SP 800-63B', '12–16 ký tự hoặc Passphrase', ['6 ký tự số', '8 ký tự ngày sinh', '12–16 ký tự hoặc Passphrase', '4 chữ cái thường'], 'Độ dài tối thiểu 12–16 ký tự hoặc Passphrase tăng mạnh entropy.'],
    [0, 'Xác định phương thức MFA chống Phishing tên miền giả tốt nhất', 'Passkey / FIDO2', ['SMS OTP', 'Passkey / FIDO2', 'Câu hỏi bảo mật', 'Mật khẩu ngắn'], 'Passkey/FIDO2 gắn mật mã với tên miền thật nên chống Phishing vượt trội.'],
    [0, 'Phát hiện tên miền gốc thực sự của https://bank.vn.verify-alert.example/login', 'verify-alert.example', ['bank.vn', 'verify-alert.example', 'login', 'https'], 'Tên miền gốc nằm ngay trước dấu "/" đầu tiên: verify-alert.example.'],
    [0, 'Hành động đúng khi nhận cuộc gọi Deepfake đòi chuyển tiền gấp', 'Ngắt máy gọi lại số thật & xác minh', ['Chuyển ngay 50%', 'Đọc mã OTP', 'Ngắt máy gọi lại số thật & xác minh', 'Bấm link đính kèm'], 'Luôn xác minh qua kênh độc lập trước mọi giao dịch tài chính.'],
    [0, 'Nhận định đúng về mã hóa cổ điển Caesar & Vigenère', 'Chỉ dùng giảng dạy lịch sử, không an toàn hiện đại', ['Dùng bảo vệ mật khẩu ngân hàng', 'Chỉ dùng giảng dạy lịch sử, không an toàn hiện đại', 'Mạnh hơn AES-256', 'Là chuẩn của TLS 1.3'], 'Caesar/Vigenère dễ phá bằng phân tích tần suất, chỉ minh họa lịch sử.'],
    [0, 'Lựa chọn chuẩn mã hóa Wi-Fi an toàn nhất hiện nay', 'WPA3', ['WEP', 'WPA-TKIP', 'WPA3', 'Open Wi-Fi'], 'WPA3 (SAE/Enterprise) khắc phục điểm yếu của các thế hệ cũ.'],
    [0, 'Biện pháp phòng ngừa Ransomware hiệu quả nhất', 'Sao lưu 3-2-1 có bản ngoại tuyến/bất biến', ['Trả tiền chuộc ngay', 'Sao lưu 3-2-1 có bản ngoại tuyến/bất biến', 'Tắt phần mềm chống mã độc', 'Cấp quyền Full cho Everyone'], 'Sao lưu 3-2-1 bất biến bảo đảm phục hồi dữ liệu mà không cần thỏa hiệp.'],
    [0, 'Nhận diện hành vi đúng đạo đức khi thấy lỗi cấu hình web bên ngoài', 'Báo cáo có trách nhiệm cho chủ quản, không khai thác', ['Tải toàn bộ dữ liệu về xem', 'Quét thêm toàn bộ máy chủ', 'Báo cáo có trách nhiệm cho chủ quản, không khai thác', 'Đăng cách khai thác lên mạng'], 'Tuân thủ pháp luật và báo cáo có trách nhiệm (Responsible Disclosure).'],
    [0, 'Dữ liệu nào TUYỆT ĐỐI không được dán vào công cụ AI công cộng', 'Mật khẩu, API Key, PII thật của học sinh', ['Định nghĩa mô hình OSI', 'Mật khẩu, API Key, PII thật của học sinh', 'Câu hỏi trắc nghiệm công khai', 'Cú pháp câu lệnh mẫu'], 'Cấm đưa bí mật, khóa API và dữ liệu định danh cá nhân thật lên AI công cộng.'],
    // Level 2: Security Analyst (10)
    [1, 'Đánh giá cơ chế ngăn chặn triệt để SQL Injection', 'Prepared Statements (Truy vấn tham số hóa)', ['Ẩn khung tìm kiếm bằng CSS', 'Prepared Statements (Truy vấn tham số hóa)', 'Đổi tên bảng thành chữ hoa', 'Tắt HTTPS'], 'Truy vấn tham số hóa tách biệt hoàn toàn cấu trúc SQL khỏi dữ liệu.'],
    [1, 'Chọn tổ hợp phòng chống XSS chuẩn OWASP', 'Output Encoding + CSP + Cookie HttpOnly', ['dùng innerHTML trực tiếp', 'Output Encoding + CSP + Cookie HttpOnly', 'Tắt tường lửa', 'Lưu token vào URL'], 'Output Encoding ngăn chèn script; CSP và HttpOnly tạo lớp bảo vệ chiều sâu.'],
    [1, 'Cơ chế chống giả mạo yêu cầu liên trang CSRF hiệu quả', 'Anti-CSRF Token + Cookie SameSite=Lax/Strict', ['Dùng HTTP thường', 'Anti-CSRF Token + Cookie SameSite=Lax/Strict', 'Mở CORS *', 'Bỏ qua xác thực'], 'CSRF Token và SameSite ngăn trang ngoài gửi yêu cầu trái phép bằng phiên người dùng.'],
    [1, 'Cơ chế bảo mật cấp dòng cô lập dữ liệu từng học sinh trên PostgreSQL/Supabase', 'Row Level Security (RLS)', ['Full Outer Join', 'Row Level Security (RLS)', 'Public Bucket', 'Auto Increment'], 'RLS kiểm tra `auth.uid()` trên từng hàng dữ liệu ngay trong cơ sở dữ liệu.'],
    [1, 'Vị trí an toàn để lưu trữ `service_role` key hoặc API Key trả phí', 'Biến môi trường phía máy chủ / Edge Function', ['Mã HTML trang chủ', 'Tệp JS frontend', 'Biến môi trường phía máy chủ / Edge Function', 'Tệp README GitHub'], 'Khóa đặc quyền chỉ được phép nằm ở backend/Edge Function.'],
    [1, 'Phát hiện lỗi bảo mật trong `Access-Control-Allow-Origin: *` kèm credentials', 'Quá rộng — cần liệt kê Allowlist nguồn chính xác', ['Cấu hình tối ưu nhất', 'Quá rộng — cần liệt kê Allowlist nguồn chính xác', 'Bắt buộc cho mọi API', 'Không ảnh hưởng bảo mật'], 'CORS cho API xác thực phải chỉ định rõ tên miền hợp lệ.'],
    [1, 'Tính chất giúp SHA-256 phát hiện tệp bị sửa dù chỉ 1 bit', 'Hiệu ứng tuyết lở (Avalanche Effect)', ['Khả năng giải ngược', 'Hiệu ứng tuyết lở (Avalanche Effect)', 'Nén dữ liệu', 'Mã hóa đối xứng'], 'Sửa 1 bit ở đầu vào tạo chuỗi băm đầu ra khác hoàn toàn.'],
    [1, 'Thứ tự đúng của 2 bước kiểm tra truy cập phía máy chủ', 'Authentication (401) trước → Authorization (403) sau', ['Authorization trước → Authentication sau', 'Authentication (401) trước → Authorization (403) sau', 'Chỉ kiểm tra ở giao diện JS', 'Bỏ qua cả hai'], 'Phải xác minh danh tính trước rồi mới kiểm tra quyền trên tài nguyên.'],
    [1, 'Phân loại điểm CVSS v3.1 đạt 9.4 thuộc mức độ nào', 'Critical (Nghiêm trọng)', ['Low', 'Medium', 'High', 'Critical (Nghiêm trọng)'], 'CVSS v3.1 quy định 9.0–10.0 là mức Critical cần vá khẩn cấp.'],
    [1, 'Xử lý đúng khi phát hiện API Key lỡ đẩy vào lịch sử Git', 'Thu hồi khóa ngay, xóa khỏi mã nguồn và đổi khóa mới', ['Chỉ sửa ở commit sau mà giữ nguyên khóa cũ', 'Thu hồi khóa ngay, xóa khỏi mã nguồn và đổi khóa mới', 'Đổi tên biến nhưng giữ nguyên giá trị khóa', 'Không cần làm gì'], 'Khóa đã lộ trong lịch sử Git phải được thu hồi (Revoke) ngay lập tức.'],
    // Level 3: Network Defender (10)
    [2, 'Vị trí đặt Web Server công khai và Database Server chuẩn kiến trúc an toàn', 'Web Server trong DMZ; Database trong Internal LAN', ['Cả hai đặt chung trong DMZ', 'Web Server trong DMZ; Database trong Internal LAN', 'Cả hai mở trực tiếp Internet', 'Đặt DB trong VLAN Wi-Fi khách'], 'DMZ cô lập máy chủ tiếp xúc Internet; DB phải nằm sâu trong Internal LAN.'],
    [2, 'Chính sách mặc định chuẩn cho lưu lượng Inbound trên Firewall biên', 'Default-Deny (Block tất cả trừ luật Allow tường minh)', ['Allow Any → Any', 'Default-Deny (Block tất cả trừ luật Allow tường minh)', 'Chỉ chặn cổng 80', 'Tắt Firewall'], 'Default-Deny thu hẹp bề mặt tấn công về đúng dịch vụ cần thiết.'],
    [2, 'Cổng nào KHÔNG BAO GIỜ nên mở công khai trực tiếp từ Internet (Any)', 'TCP 23 (Telnet), TCP 3389 (RDP), TCP 5432 (DB)', ['TCP 443 (HTTPS)', 'TCP 23 (Telnet), TCP 3389 (RDP), TCP 5432 (DB)', 'Không có cổng nào', 'Cổng 443 Web DMZ'], 'Cổng quản trị và cổng DB phải cô lập nội bộ hoặc đi qua VPN + MFA.'],
    [2, 'Kỹ thuật chia Switch vật lý thành VLAN 10/20/30/50 giúp ngăn chặn điều gì', 'Di chuyển ngang (Lateral Movement) trong mạng phẳng', ['Tăng điện năng tiêu thụ', 'Di chuyển ngang (Lateral Movement) trong mạng phẳng', 'Tắt kết nối HTTPS', 'Xóa bản ghi DNS'], 'Phân đoạn VLAN giới hạn phạm vi lan truyền khi một thiết bị gặp sự cố.'],
    [2, 'Tính năng cần bật trên Wi-Fi học sinh để máy này không quét được máy khác', 'Client Isolation (AP Isolation)', ['WPS PIN', 'Client Isolation (AP Isolation)', 'Telnet Remote', 'Open Sharing'], 'Client Isolation cô lập các máy khách trên cùng SSID Wi-Fi.'],
    [2, 'Phát hiện lỗi trong luật Firewall: Allow Inbound TCP Any → Any', 'Luật quá rộng vô hiệu hóa toàn bộ tường lửa', ['Luật tối ưu tốc độ', 'Luật quá rộng vô hiệu hóa toàn bộ tường lửa', 'Luật chuẩn cho DMZ', 'Luật bảo vệ DB'], 'Cho phép Any → Any mở toang mọi cổng vào hệ thống.'],
    [2, 'Kiểm tra mạng con 10.10.20.0/24 có bao nhiêu địa chỉ IP host khả dụng', '254 host (10.10.20.1 – 10.10.20.254)', ['256 host', '254 host (10.10.20.1 – 10.10.20.254)', '126 host', '62 host'], '2^8 − 2 = 254 địa chỉ host khả dụng.'],
    [2, 'Giao thức VPN mã hóa hiện đại khuyến nghị thay thế cho PPTP cũ', 'WireGuard hoặc IPsec (IKEv2)', ['PPTP', 'WireGuard hoặc IPsec (IKEv2)', 'Telnet', 'HTTP'], 'WireGuard và IPsec IKEv2 cung cấp mã hóa mạnh và hiệu năng cao.'],
    [2, 'Chế độ IDS và IPS khác nhau ở điểm cốt lõi nào khi phát hiện gói tin xấu', 'IPS đặt Inline có thể tự chặn; IDS thụ động chỉ cảnh báo', ['IDS tự chặn còn IPS không', 'IPS đặt Inline có thể tự chặn; IDS thụ động chỉ cảnh báo', 'Cả hai đều là phần mềm sao lưu', 'Không khác nhau'], 'IPS chủ động ngăn chặn lưu lượng độc hại theo thời gian thực.'],
    [2, 'Biện pháp phòng thủ chống quá tải yêu cầu API/Web ở lớp ứng dụng', 'Rate Limiting + CDN/WAF', ['Tắt ghi nhật ký', 'Rate Limiting + CDN/WAF', 'Mở thêm cổng 21', 'Dùng mật khẩu ngắn'], 'Rate Limiting giới hạn tần suất yêu cầu từ từng nguồn bất thường.'],
    // Level 4: SOC Analyst (10)
    [3, 'Phát hiện chuỗi 14 lần đăng nhập sai liên tiếp lúc 02:40 vào admin.ops thuộc mức cảnh báo nào', 'Critical / High — cần xác minh & khóa tạm ngay', ['Thông tin bình thường (Low)', 'Critical / High — cần xác minh & khóa tạm ngay', 'Bỏ qua không cần xem', 'Tắt cảnh báo đăng nhập'], 'Tấn công dò mật khẩu vào tài khoản quản trị ngoài giờ là cảnh báo ưu tiên cao.'],
    [3, 'Điều kiện kỹ thuật bắt buộc để ghép chính xác dòng thời gian log từ 5 máy chủ khác nhau', 'Đồng bộ thời gian NTP thống nhất (UTC/UTC+7)', ['Dùng chung 1 màn hình', 'Đồng bộ thời gian NTP thống nhất (UTC/UTC+7)', 'Xóa log cũ mỗi giờ', 'Tắt Firewall nội bộ'], 'Lệch đồng hồ làm sai hoàn toàn thứ tự nhân – quả trong Timeline Analysis.'],
    [3, 'Hiện tượng hệ thống IPS chặn nhầm lưu lượng hợp pháp của giáo viên gọi là gì', 'False Positive (Cảnh báo sai)', ['True Negative', 'False Positive (Cảnh báo sai)', 'Zero-Day', 'Chain of Custody'], 'False Positive cần được tinh chỉnh ngưỡng/ngoại lệ hợp lý.'],
    [3, 'Hành động ĐẦU TIÊN khi nghi ngờ một máy trạm bị nhiễm mã độc trong mạng trường học', 'Cô lập mạng máy trạm (Quarantine) và bảo toàn log', ['Format ngay lập tức làm mất mọi log', 'Cô lập mạng máy trạm (Quarantine) và bảo toàn log', 'Rút cáp chia sẻ sang máy khác', 'Tắt SIEM'], 'Cô lập nhanh chặn lây lan ngang đồng thời giữ nguyên chứng cứ phục vụ điều tra.'],
    [3, 'Ý nghĩa của bước Triage trong trung tâm vận hành SOC', 'Phân loại, xác minh và ưu tiên cảnh báo nghiêm trọng thật', ['Xóa toàn bộ cảnh báo mỗi sáng', 'Phân loại, xác minh và ưu tiên cảnh báo nghiêm trọng thật', 'Cài đặt lại hệ điều hành', 'Thay dây cáp mạng'], 'Alert Triage giúp tập trung xử lý cảnh báo Critical/High trước tiên.'],
    [3, 'Trong điều tra số (RFC 3227), dữ liệu nào cần thu thập trước dữ liệu ổ đĩa', 'Dữ liệu dễ bay hơi (RAM, kết nối mạng đang mở)', ['Tệp lưu trữ trên băng từ', 'Dữ liệu dễ bay hơi (RAM, kết nối mạng đang mở)', 'Sổ sách giấy tờ', 'Ảnh chụp màn hình nền'], 'Order of Volatility ưu tiên thu thập dữ liệu dễ mất trước.'],
    [3, 'Mã băm SHA-256 của tệp cấu hình mẫu không khớp giá trị gốc chứng tỏ điều gì', 'Tệp đã bị thay đổi nội dung (vi phạm Integrity)', ['Ổ đĩa sắp đầy', 'Tệp đã bị thay đổi nội dung (vi phạm Integrity)', 'Tệp đang được mã hóa TLS', 'Mạng đang mất DNS'], 'Sai lệch SHA-256 khẳng định nội dung tệp đã bị biến đổi.'],
    [3, 'Mục đích của biên bản Chain of Custody trong Digital Forensics', 'Chứng minh quá trình thu thập, bảo quản và bàn giao chứng cứ liên tục', ['Tăng tốc độ CPU', 'Chứng minh quá trình thu thập, bảo quản và bàn giao chứng cứ liên tục', 'Cấp phát địa chỉ IP động', 'Quản lý danh sách học sinh'], 'Chain of Custody bảo đảm tính toàn vẹn và khách quan của chứng cứ số.'],
    [3, 'Dấu hiệu "Impossible Travel" trong nhật ký đăng nhập biểu thị điều gì', 'Đăng nhập liên tiếp từ 2 vị trí địa lý xa nhau bất khả thi trong thời gian ngắn', ['Mạng Wi-Fi tốc độ cao', 'Đăng nhập liên tiếp từ 2 vị trí địa lý xa nhau bất khả thi trong thời gian ngắn', 'Người dùng đổi hình nền', 'Hệ thống đang cập nhật bản vá'], 'Impossible Travel là chỉ dấu mạnh của chiếm đoạt phiên/tài khoản.'],
    [3, 'Khi AI hỗ trợ SOC đưa ra gợi ý chặn một máy chủ nội bộ, chuyên viên SOC cần làm gì', 'Kiểm chứng trực tiếp với nhật ký gốc và ngữ cảnh (Human-in-the-Loop)', ['Chặn ngay không cần kiểm tra', 'Kiểm chứng trực tiếp với nhật ký gốc và ngữ cảnh (Human-in-the-Loop)', 'Tắt hoàn toàn SIEM', 'Xóa tài khoản quản trị'], 'Human-in-the-Loop ngăn quyết định sai do ảo giác hoặc thiếu ngữ cảnh.'],
    // Level 5: Cybersecurity Specialist (10)
    [4, 'Ba nguyên tắc cốt lõi của kiến trúc Zero Trust (NIST SP 800-207) là gì', 'Luôn xác minh, Đặc quyền tối thiểu, Giả định có thể bị xâm nhập', ['Tin cậy nội bộ, Quyền tối đa, Tắt log', 'Luôn xác minh, Đặc quyền tối thiểu, Giả định có thể bị xâm nhập', 'Chỉ dùng tường lửa biên', 'Mở toàn bộ cổng nội bộ'], 'Zero Trust loại bỏ niềm tin ngầm định dựa trên vị trí mạng.'],
    [4, 'Chức năng trung tâm mới được bổ sung trong NIST CSF 2.0 (2024) là gì', 'Govern (Quản trị)', ['Exploit', 'Govern (Quản trị)', 'Broadcast', 'Compress'], 'Govern định hướng chiến lược, quản trị rủi ro và trách nhiệm toàn tổ chức.'],
    [4, 'Thứ tự chuẩn khi khôi phục hệ thống sau sự cố lỗ hổng phần mềm', 'Vá lỗ hổng/Sửa cấu hình gốc → Phục hồi từ Backup sạch → Xác minh & Giám sát', ['Phục hồi ngay khi chưa vá lỗ hổng', 'Vá lỗ hổng/Sửa cấu hình gốc → Phục hồi từ Backup sạch → Xác minh & Giám sát', 'Tắt nhật ký rồi mở lại web', 'Chỉ khởi động lại máy chủ'], 'Khôi phục lên hệ thống chưa vá sẽ khiến sự cố lặp lại tức thì.'],
    [4, 'Trong Mô hình Trách nhiệm Chia sẻ đám mây, khách hàng luôn chịu trách nhiệm phần nào', 'Dữ liệu, danh tính IAM/MFA, phân quyền RLS và cấu hình lưu trữ', ['Bảo vệ cửa vật lý trung tâm dữ liệu nhà cung cấp', 'Dữ liệu, danh tính IAM/MFA, phân quyền RLS và cấu hình lưu trữ', 'Bảo trì phần cứng máy chủ vật lý của hãng Cloud', 'Không phải chịu trách nhiệm gì'], 'Khách hàng luôn chịu trách nhiệm bảo mật dữ liệu và cấu hình bên trong đám mây.'],
    [4, 'Giải pháp giảm thiểu tạm thời khi lỗ hổng nghiêm trọng chưa kịp có bản vá chính thức', 'Biện pháp bù đắp (Virtual Patching / Cô lập VLAN / Giới hạn IP)', ['Đợi vài tháng không làm gì', 'Biện pháp bù đắp (Virtual Patching / Cô lập VLAN / Giới hạn IP)', 'Mở rộng quyền cho mọi người', 'Tắt giám sát SOC'], 'Compensating Controls thu hẹp ngay nguy cơ trong lúc chờ bản vá gốc.'],
    [4, 'Phòng thủ ứng dụng tích hợp LLM chống Prompt Injection hiệu quả nhất', 'Tách biệt dữ liệu không tin cậy + Đặc quyền tối thiểu + Kiểm duyệt đầu ra + Con người duyệt', ['Cấp quyền xóa DB trực tiếp cho AI', 'Tách biệt dữ liệu không tin cậy + Đặc quyền tối thiểu + Kiểm duyệt đầu ra + Con người duyệt', 'Đặt bí mật trong System Prompt công khai', 'Hiển thị đầu ra AI qua innerHTML thô'], 'Không tin dữ liệu ngoài, giới hạn Agency và luôn có bước xác nhận an toàn.'],
    [4, 'Hạng mục KHÔNG ĐƯỢC THIẾU trong Báo cáo sự cố an ninh mạng chuẩn', 'Tóm tắt, Dòng thời gian, Nguyên nhân gốc, Phạm vi, Hành động đã làm & Phòng ngừa', ['Chỉ ghi 1 câu "Đã sửa xong"', 'Tóm tắt, Dòng thời gian, Nguyên nhân gốc, Phạm vi, Hành động đã làm & Phòng ngừa', 'Chỉ trích cá nhân sai sót', 'Bỏ qua mốc thời gian'], 'Báo cáo khách quan đầy đủ 7 phần giúp lãnh đạo ra quyết định và cải tiến dài hạn.'],
    [4, 'Chiến lược xử lý rủi ro phù hợp nhất đối với rủi ro mất dữ liệu điểm số học sinh', 'Giảm thiểu (Mitigate) bằng Backup 3-2-1 bất biến + RBAC + RLS', ['Chấp nhận không làm gì (Accept)', 'Giảm thiểu (Mitigate) bằng Backup 3-2-1 bất biến + RBAC + RLS', 'Công khai toàn bộ dữ liệu', 'Tắt hệ thống vĩnh viễn'], 'Tài sản cốt lõi tác động cao bắt buộc áp dụng các kiểm soát giảm thiểu mạnh.'],
    [4, 'Nguyên tắc thiết kế phân quyền DB + API cho Website giáo dục 3 vai trò (Admin/GV/HS)', 'RBAC phía máy chủ + RLS cấp dòng + Tài khoản DB quyền tối thiểu + API Proxy', ['Dùng tài khoản superuser cho tất cả', 'RBAC phía máy chủ + RLS cấp dòng + Tài khoản DB quyền tối thiểu + API Proxy', 'Chỉ ẩn nút bằng CSS', 'Đưa service_role key vào frontend'], 'Kết hợp nhiều lớp kiểm soát phía máy chủ và CSDL chặn đứng Broken Access Control.'],
    [4, 'Chỉ số RPO = 1 giờ và RTO = 30 phút trong kế hoạch phục hồi có ý nghĩa gì', 'Mất dữ liệu tối đa 1 giờ gần nhất và khôi phục hoạt động trong vòng 30 phút', ['Sao lưu 30 bản mỗi giờ', 'Mất dữ liệu tối đa 1 giờ gần nhất và khôi phục hoạt động trong vòng 30 phút', 'Mật khẩu đổi mỗi 30 phút', 'Firewall chặn 1 giờ'], 'RPO đo lượng dữ liệu tối đa chấp nhận mất; RTO đo thời gian khôi phục dịch vụ mục tiêu.']
  ];

  const CYBER_CHALLENGES = CHALLENGE_SEEDS.map((c, idx) => ({
    id: `ch-${String(idx + 1).padStart(2, '0')}`,
    levelIndex: c[0] + 1,
    levelName: CHALLENGE_LEVELS[c[0]],
    points: (c[0] + 1) * 10,
    title: c[1],
    answer: c[2],
    options: c[3],
    explanation: c[4],
    hint: `Đối chiếu nguyên tắc phòng thủ chuẩn (NIST / OWASP / CIS) liên quan đến "${c[1]}".`
  }));

  // ---- 3. 50 INCIDENT RESPONSE SCENARIOS (10 Categories × 5, including Live Lab Fault Scenarios) ----
  const LIVE_IR_SCENARIOS = [
    {
      id: 'ir-01', category: 'Firewall cấu hình sai', severity: 'Critical', module: 'firewall',
      title: 'Firewall mở nhầm cổng cơ sở dữ liệu 5432 công khai từ Internet (Any)',
      summary: 'Luật Firewall biên bị cấu hình nhầm cho phép Any truy cập trực tiếp TCP 5432 tới DB01 (10.10.10.20).',
      applyFault: (st) => { st.firewall.rules.unshift({ id: 'f-bad-db', name: 'TEMP Allow DB Public (BAD)', dir: 'Inbound', proto: 'TCP', port: 5432, src: 'Any', dst: '10.10.10.20', action: 'Allow', enabled: true }); },
      verifyFix: (st) => !global.CyberLabState.evaluateFirewallPacketOn(st, 'Inbound', 'TCP', 5432, '198.51.100.20', '10.10.10.20').allowed && global.CyberLabState.evaluateFirewallPacketOn(st, 'Inbound', 'TCP', 5432, '10.10.99.10', '10.10.10.20').allowed,
      quickFix: (st) => { st.firewall.rules = st.firewall.rules.filter(r => r.id !== 'f-bad-db'); }
    },
    {
      id: 'ir-02', category: 'Cơ sở dữ liệu có quyền truy cập quá rộng', severity: 'Critical', module: 'db_sec',
      title: 'Tài khoản ứng dụng app_portal bị cấp nhầm quyền DROP và RLS bị tắt',
      summary: 'Kiểm toán phát hiện RLS bị tắt trên bảng điểm và tài khoản ứng dụng có quyền DROP TABLE.',
      applyFault: (st) => { st.dbSec.rlsEnabled = false; const a = st.dbSec.accounts.find(x => x.name === 'app_portal'); if (a && !a.privileges.includes('DROP')) a.privileges.push('DROP'); },
      verifyFix: (st) => global.CyberLabState.auditDbSecurityOn(st).ok,
      quickFix: (st) => { st.dbSec.rlsEnabled = true; const a = st.dbSec.accounts.find(x => x.name === 'app_portal'); if (a) a.privileges = ['SELECT', 'INSERT', 'UPDATE']; }
    },
    {
      id: 'ir-03', category: 'Website có cấu hình bảo mật chưa phù hợp', severity: 'High', module: 'web_sec',
      title: 'Ứng dụng web tắt truy vấn tham số hóa, tắt Output Encoding và mở CORS *',
      summary: 'Cấu hình web thử nghiệm bị đưa nhầm lên vận hành làm giảm nghiêm trọng điểm bảo mật Web.',
      applyFault: (st) => { st.webSec.parameterizedQueries = false; st.webSec.outputEncoding = false; st.webSec.corsOrigin = '*'; },
      verifyFix: (st) => st.webSec.parameterizedQueries && st.webSec.outputEncoding && st.webSec.corsOrigin !== '*',
      quickFix: (st) => { st.webSec.parameterizedQueries = true; st.webSec.outputEncoding = true; st.webSec.corsOrigin = 'https://portal.secure-school.example'; }
    },
    {
      id: 'ir-04', category: 'API Key bị công khai', severity: 'Critical', module: 'web_sec',
      title: 'API Key dịch vụ bị đặt trên frontend trình duyệt thay vì Backend Proxy',
      summary: 'Phát hiện cờ apiKeyOnServer = false và eduWebEval.apiKeyServerSide = false trên ứng dụng mẫu.',
      applyFault: (st) => { st.webSec.apiKeyOnServer = false; st.eduWebEval.apiKeyServerSide = false; },
      verifyFix: (st) => st.webSec.apiKeyOnServer === true && st.eduWebEval.apiKeyServerSide === true,
      quickFix: (st) => { st.webSec.apiKeyOnServer = true; st.eduWebEval.apiKeyServerSide = true; }
    },
    {
      id: 'ir-05', category: 'Hệ thống mất dữ liệu', severity: 'Critical', module: 'db_sec',
      title: 'Sự cố mất dữ liệu bảng điểm mẫu — Cần khôi phục từ bản sao lưu 3-2-1',
      summary: 'Dữ liệu bảng mẫu trong Database Security Lab bị đánh dấu hỏng (dataCorrupted = true).',
      applyFault: (st) => { st.dbSec.dataCorrupted = true; },
      verifyFix: (st) => st.dbSec.dataCorrupted === false,
      quickFix: (st) => { st.dbSec.dataCorrupted = false; }
    },
    {
      id: 'ir-06', category: 'Tài khoản quản trị chưa bật MFA', severity: 'High', module: 'db_sec',
      title: 'Tài khoản quản trị db_admin và cổng EduWeb đang tắt xác thực đa yếu tố MFA',
      summary: 'Phát hiện tài khoản quản trị chỉ dùng mật khẩu đơn lẻ không có MFA.',
      applyFault: (st) => { const a = st.dbSec.accounts.find(x => x.name === 'db_admin'); if (a) a.mfa = false; st.eduWebEval.authMfa = false; },
      verifyFix: (st) => { const a = st.dbSec.accounts.find(x => x.name === 'db_admin'); return !!(a && a.mfa && st.eduWebEval.authMfa); },
      quickFix: (st) => { const a = st.dbSec.accounts.find(x => x.name === 'db_admin'); if (a) a.mfa = true; st.eduWebEval.authMfa = true; }
    },
    {
      id: 'ir-07', category: 'Máy tính xuất hiện cảnh báo mã độc', severity: 'Critical', module: 'network',
      title: 'Máy trạm Phòng máy (VLAN 20) phát cảnh báo mã độc cần cô lập mạng ngay',
      summary: 'Cần đánh dấu cô lập (isolated = true) cho nút "3 Phòng máy (VLAN20)" trên Network Security Lab để chặn lây lan.',
      applyFault: (st) => { const n = st.network.nodes.find(x => x.id === 'c-lab'); if (n) n.isolated = false; },
      verifyFix: (st) => { const n = st.network.nodes.find(x => x.id === 'c-lab'); return !!(n && n.isolated === true); },
      quickFix: (st) => { const n = st.network.nodes.find(x => x.id === 'c-lab'); if (n) n.isolated = true; }
    },
    {
      id: 'ir-08', category: 'Máy chủ xuất hiện lưu lượng bất thường', severity: 'High', module: 'ids_ips',
      title: 'Hệ thống đang ở chế độ IDS thụ động khi lưu lượng bất thường vượt ngưỡng',
      summary: 'Chuyển chế độ sang IPS (chủ động chặn) và hạ ngưỡng Rate Limit hợp lý (≤ 60) để bảo vệ dịch vụ.',
      applyFault: (st) => { st.idsIps.mode = 'IDS'; st.idsIps.threshold = 95; },
      verifyFix: (st) => st.idsIps.mode === 'IPS' && st.idsIps.threshold <= 75,
      quickFix: (st) => { st.idsIps.mode = 'IPS'; st.idsIps.threshold = 65; }
    },
    {
      id: 'ir-09', category: 'Tài khoản có hoạt động đăng nhập bất thường', severity: 'Critical', module: 'soc',
      title: 'Cảnh báo Critical đăng nhập sai liên tiếp vào admin.ops chưa được xử lý',
      summary: 'Mở SOC & SIEM Lab, điều tra cảnh báo al-1 và chuyển trạng thái sang Resolved sau khi xác minh đã khóa/bật MFA.',
      applyFault: (st) => { const al = st.alerts.find(a => a.id === 'al-1'); if (al) al.status = 'Open'; },
      verifyFix: (st) => { const al = st.alerts.find(a => a.id === 'al-1'); return !!(al && al.status === 'Resolved'); },
      quickFix: (st) => { const al = st.alerts.find(a => a.id === 'al-1'); if (al) al.status = 'Resolved'; }
    },
    {
      id: 'ir-10', category: 'Người dùng nhận được email lừa đảo', severity: 'High', module: 'forensics',
      title: 'Tệp cấu hình mẫu portal_config_sample.json nghi bị chỉnh sửa sau email Phishing',
      summary: 'Mở Digital Forensics Lab, kiểm tra tệp có mã băm không khớp và khôi phục bản sạch đã xác minh SHA-256.',
      applyFault: (st) => { const a = st.forensics.artifacts.find(x => x.id === 'art-2'); if (a) a.tampered = true; },
      verifyFix: (st) => { const a = st.forensics.artifacts.find(x => x.id === 'art-2'); return !!(a && a.tampered === false); },
      quickFix: (st) => { const a = st.forensics.artifacts.find(x => x.id === 'art-2'); if (a) a.tampered = false; }
    }
  ];

  // Expand cleanly to 50 Incident Response scenarios (10 live state-verified + 40 structured 10-step NIST IR tabletop scenarios)
  const IR_EXTRA_CATEGORIES = [
    'Tài khoản có hoạt động đăng nhập bất thường',
    'Máy tính xuất hiện cảnh báo mã độc',
    'Website có cấu hình bảo mật chưa phù hợp',
    'Cơ sở dữ liệu có quyền truy cập quá rộng',
    'Máy chủ xuất hiện lưu lượng bất thường',
    'API Key bị công khai',
    'Người dùng nhận được email lừa đảo',
    'Hệ thống mất dữ liệu',
    'Firewall cấu hình sai',
    'Tài khoản quản trị chưa bật MFA'
  ];

  const CYBER_INCIDENTS = LIVE_IR_SCENARIOS.map(s => ({ ...s, live: true }));
  for (let i = 11; i <= 50; i++) {
    const cat = IR_EXTRA_CATEGORIES[(i - 1) % IR_EXTRA_CATEGORIES.length];
    const wave = Math.ceil((i - 10) / 10);
    const sev = i % 3 === 0 ? 'Critical' : (i % 2 === 0 ? 'High' : 'Medium');
    CYBER_INCIDENTS.push({
      id: `ir-${String(i).padStart(2, '0')}`,
      live: false,
      category: cat,
      severity: sev,
      module: 'incident',
      title: `[Kịch bản #${i}] ${cat} — Tình huống diễn tập cấp ${wave}`,
      summary: `Hệ thống giám sát SOC ghi nhận sự cố giả lập thuộc nhóm "${cat}" trên môi trường secure-school.example cần xử lý theo đủ 10 bước quy trình ứng phó NIST SP 800-61.`,
      expectedSteps: [
        '1. Nhận diện sự cố & xác minh cảnh báo',
        '2. Phân tích nhật ký đa nguồn (SIEM/Auth/Firewall)',
        '3. Đánh giá mức độ ảnh hưởng lên C-I-A',
        '4. Cô lập thiết bị/tài khoản giả lập bị ảnh hưởng',
        '5. Thu hồi thông tin xác thực/phiên/API Key nghi lộ',
        '6. Khắc phục cấu hình & vá nguyên nhân gốc',
        '7. Phục hồi hệ thống từ bản sao lưu sạch 3-2-1',
        '8. Kiểm tra kết quả & xác minh toàn vẹn SHA-256',
        '9. Viết báo cáo sự cố an ninh mạng chuẩn',
        '10. Đề xuất biện pháp phòng ngừa dài hạn'
      ]
    });
  }

  // ---- 4. 240 PRACTICE EXERCISES (3 per lesson × 80 lessons, 4 Bloom levels) ----
  function getCyberPracticeExercises() {
    const chs = [
      ...(global.CYBER_CHAPTERS_P1 || []),
      ...(global.CYBER_CHAPTERS_P2 || []),
      ...(global.CYBER_CHAPTERS_P3 || []),
      ...(global.CYBER_CHAPTERS_P4 || [])
    ];
    const out = [];
    if (chs.length > 0) {
      chs.forEach(ch => ch.lessons.forEach(l => {
        const mod = l.labModule || 'dashboard';
        out.push(
          { id: `cex-${l.id}-1`, lessonId: l.id, level: 'Nhận biết', module: mod, title: `[Nhận biết] ${l.title}`, task: (l.practiceBasic && l.practiceBasic.task) || `Nhận diện kiến thức cốt lõi của ${l.title}.` },
          { id: `cex-${l.id}-2`, lessonId: l.id, level: 'Thông hiểu / Vận dụng', module: mod, title: `[Vận dụng] ${l.title} — Phân tích nguy cơ & Phòng thủ`, task: `Phân tích nguy cơ "${l.threatAnalysis}" và thực hành biện pháp phòng ngừa "${(l.mitigations && l.mitigations[0]) || ''}" trên Cybersecurity Lab.` },
          { id: `cex-${l.id}-3`, lessonId: l.id, level: 'Nâng cao', module: mod, title: `[Nâng cao] ${l.title} — Xử lý tình huống`, task: (l.practiceAdvanced && l.practiceAdvanced.task) || l.incidentCase }
        );
      }));
    } else {
      for (let i = 1; i <= 80; i++) {
        out.push(
          { id: `cex-${i}-1`, lessonId: i, level: 'Nhận biết', module: 'dashboard', title: `Bài tập Nhận biết #${i}`, task: `Thực hành nội dung cơ bản Bài ${i} trên Cybersecurity Lab.` },
          { id: `cex-${i}-2`, lessonId: i, level: 'Vận dụng', module: 'firewall', title: `Bài tập Vận dụng #${i}`, task: `Cấu hình phòng thủ và kiểm chứng kết quả Bài ${i}.` },
          { id: `cex-${i}-3`, lessonId: i, level: 'Nâng cao', module: 'incident', title: `Bài tập Nâng cao #${i}`, task: `Xử lý sự cố mở rộng và viết khuyến nghị Bài ${i}.` }
        );
      }
    }
    return out;
  }

  // ---- 5. 14 PROJECTS (10 Practical + 4 Capstone) ----
  const CYBER_PROJECTS = [
    { id: 'cprj-01', type: 'Dự án thực hành', level: 'Nhận biết', module: 'toolkit', title: 'Dự án 1: Đánh giá rủi ro CIA & Lập Sổ rủi ro trường học số', goal: 'Phân loại 6 tài sản thông tin trọng yếu và lượng hóa rủi ro bằng Risk Assessment Calculator.' },
    { id: 'cprj-02', type: 'Dự án thực hành', level: 'Thông hiểu', module: 'network', title: 'Dự án 2: Thiết kế phân đoạn mạng VLAN & Vùng đệm DMZ', goal: 'Dựng sơ đồ 4 VLAN tách biệt + vùng DMZ cho Web Server, cô lập Database Server và Domain Controller.' },
    { id: 'cprj-03', type: 'Dự án thực hành', level: 'Thông hiểu', module: 'firewall', title: 'Dự án 3: Xây dựng bộ luật Firewall Default-Deny sạch 0 cảnh báo', goal: 'Thiết lập luật Inbound/Outbound chuẩn, chặn cổng 23/3389/5432 từ Internet và kiểm thử lọc gói tin.' },
    { id: 'cprj-04', type: 'Dự án thực hành', level: 'Thông hiểu', module: 'crypto', title: 'Dự án 4: Ứng dụng AES-256-GCM, SHA-256 & Kiểm tra Toàn vẹn tệp', goal: 'Thực hành mã hóa/giải mã Web Crypto API, đối chiếu mã băm SHA-256 và minh họa chữ ký số.' },
    { id: 'cprj-05', type: 'Dự án thực hành', level: 'Vận dụng', module: 'password', title: 'Dự án 5: Chính sách Mật khẩu mạnh, Passphrase, MFA & Passkey', goal: 'Đánh giá entropy mật khẩu giả lập, sinh Passphrase an toàn và minh họa luồng TOTP + Salt/Hash.' },
    { id: 'cprj-06', type: 'Dự án thực hành', level: 'Vận dụng', module: 'phishing', title: 'Dự án 6: Chiến dịch Nhận diện Lừa đảo & Deepfake (30 tình huống)', goal: 'Hoàn thành phân tích dấu hiệu đáng ngờ trên Email, SMS, URL, QR và cuộc gọi Deepfake giả lập.' },
    { id: 'cprj-07', type: 'Dự án thực hành', level: 'Vận dụng', module: 'web_sec', title: 'Dự án 7: Gia cố Ứng dụng Web chống SQLi, XSS, CSRF & Lộ API Key', goal: 'Đạt 100/100 điểm phòng thủ Web Security Lab với Prepared Statement, Output Encoding, CSP, Cookie & Proxy.' },
    { id: 'cprj-08', type: 'Dự án thực hành', level: 'Vận dụng', module: 'db_sec', title: 'Dự án 8: Phân quyền CSDL Đặc quyền tối thiểu, RLS & Sao lưu 3-2-1', goal: 'Khắc phục tài khoản thừa quyền, bật chính sách RLS theo chủ sở hữu và diễn tập Restore dữ liệu.' },
    { id: 'cprj-09', type: 'Dự án thực hành', level: 'Nâng cao', module: 'soc', title: 'Dự án 9: Vận hành Giám sát IDS/IPS & Tương quan Nhật ký SIEM', goal: 'Tinh chỉnh ngưỡng IPS giảm False Positive, lọc 7 nguồn log SOC và xuất báo cáo cảnh báo CSV.' },
    { id: 'cprj-10', type: 'Dự án thực hành', level: 'Nâng cao', module: 'forensics', title: 'Dự án 10: Điều tra số, Bảo toàn Chứng cứ SHA-256 & Lập Dòng thời gian', goal: 'Xác minh mã băm tệp chứng cứ mẫu, dựng Timeline sự cố và hoàn thiện biên bản Chain of Custody.' },
    { id: 'ccap-01', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', module: 'network', title: 'Capstone 1: Secure Smart School – Trường học số an toàn (secure-school.example)', goal: 'Hoàn thiện trọn gói kiến trúc mạng, VLAN, DMZ, Firewall, IDS/IPS, RBAC, MFA, Backup 3-2-1 và Báo cáo ATTT trên dữ liệu giả lập.' },
    { id: 'ccap-02', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', module: 'web_eval', title: 'Capstone 2: Bảo mật toàn diện Website Giáo dục trực tuyến (SecureEdu Demo)', goal: 'Đạt 100/100 trên cả 12 tiêu chí bảo mật Web, CSDL, RLS, API Key, HTTPS, Session, PII và Giám sát truy cập.' },
    { id: 'ccap-03', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', module: 'soc', title: 'Capstone 3: Vận hành Trung tâm Giám sát An ninh mạng SOC mô phỏng', goal: 'Triage cảnh báo 4 cấp độ, tương quan chuỗi log đa nguồn, xử lý 10 thử thách SOC Analyst và xuất báo cáo chuẩn.' },
    { id: 'ccap-04', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', module: 'incident', title: 'Capstone 4: Diễn tập Phòng thủ & Ứng phó Sự cố Tổng hợp (NIST SP 800-61)', goal: 'Xử lý thành công 10 kịch bản sự cố trực tiếp liên hoàn (Firewall, DB/RLS, Web, API Key, Backup, MFA, Cô lập, IPS, SOC, Forensics).' }
  ];

  // ---- 6. 100-POINT COMPETENCY ASSESSMENT ENGINE (7 DOMAINS) ----
  const COMPETENCY_DOMAINS = [
    { id: 'foundation', name: 'Kiến thức nền tảng', max: 15, recLessons: [1, 3, 53, 54, 70] },
    { id: 'threats',    name: 'Nhận diện nguy cơ', max: 15, recLessons: [9, 11, 17, 19, 20] },
    { id: 'network',    name: 'Bảo mật mạng', max: 15, recLessons: [5, 33, 34, 35, 38] },
    { id: 'system',     name: 'Bảo mật hệ thống', max: 15, recLessons: [14, 15, 25, 29, 30] },
    { id: 'app_data',   name: 'Bảo mật ứng dụng và dữ liệu', max: 15, recLessons: [22, 41, 43, 44, 48, 50] },
    { id: 'monitoring', name: 'Giám sát và xử lý sự cố', max: 15, recLessons: [57, 59, 61, 65, 67] },
    { id: 'ethics',     name: 'Đạo đức và trách nhiệm', max: 10, recLessons: [4, 55, 64, 72, 76] }
  ];

  function computeCyberCompetency(metrics) {
    const m = metrics || {};
    const domainScores = COMPETENCY_DOMAINS.map(d => {
      const ratio = Math.max(0, Math.min(1, Number(m[d.id] != null ? m[d.id] : 0.6)));
      const score = Math.round(ratio * d.max);
      return { ...d, score, pct: Math.round((score / d.max) * 100) };
    });
    const total = domainScores.reduce((a, b) => a + b.score, 0);
    const strengths = domainScores.filter(d => d.pct >= 75).map(d => d.name);
    const improve = domainScores.filter(d => d.pct < 75).sort((a, b) => a.pct - b.pct);
    const recommendedLessons = Array.from(new Set(improve.flatMap(d => d.recLessons.slice(0, 2))));
    return {
      total,
      maxTotal: 100,
      domains: domainScores,
      strengths: strengths.length ? strengths : ['Đang xây dựng nền tảng — hãy hoàn thành thêm bài học và thử thách!'],
      improvements: improve.map(d => `${d.name} (${d.score}/${d.max} điểm)`),
      recommendedLessons,
      disclaimer: 'Bảng đánh giá năng lực chỉ áp dụng trong phạm vi chương trình học tập của Học viện CodeHub, không tương đương chứng chỉ an ninh mạng chuyên nghiệp quốc tế.'
    };
  }

  global.CYBER_PHISHING_SCENARIOS = CYBER_PHISHING_SCENARIOS;
  global.CYBER_CHALLENGES = CYBER_CHALLENGES;
  global.CYBER_INCIDENTS = CYBER_INCIDENTS;
  global.getCyberPracticeExercises = getCyberPracticeExercises;
  global.CYBER_PROJECTS = CYBER_PROJECTS;
  global.COMPETENCY_DOMAINS = COMPETENCY_DOMAINS;
  global.computeCyberCompetency = computeCyberCompetency;
})(typeof window !== 'undefined' ? window : globalThis);
