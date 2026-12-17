/* Học viện CodeHub — Ngân hàng 60 Thử thách 5 Cấp độ, 50 Sự cố, 300 Bài tập, 19 Dự án & Auto-Grader (scripts/iss-labs-data.js)
 * Tự chấm 100% bằng JavaScript cục bộ — chấp nhận nhiều phương án khắc phục hợp lệ — KHÔNG gọi API AI.
 */
(function (global) {
  'use strict';

  const CHALLENGE_LEVELS = [
    'Cấp độ 1: Security Fundamentals',
    'Cấp độ 2: System Security Technician',
    'Cấp độ 3: System Security Administrator',
    'Cấp độ 4: Information Security Analyst',
    'Cấp độ 5: Security Architect'
  ];

  // 60 Bespoke Security Challenges (12 per level × 5 levels = 60)
  // Note: validIndices array supports MULTIPLE valid defensive remediation answers!
  const CHALLENGE_SEEDS = [
    // ---- LEVEL 1: Security Fundamentals (12) ----
    [0, 'Phân loại tài sản bảng điểm học sinh toàn trường', 'Bảng `student_grades` chứa điểm và nhận xét cá nhân chưa gắn nhãn phân loại.', 'file_sec', 'Bảng điểm gắn trực tiếp với quyền riêng tư học sinh.',
      ['Gắn nhãn Confidential + Mã hóa + Phân quyền RLS', 'Gắn nhãn Restricted/Confidential + Khóa truy cập công khai', 'Gắn nhãn Public để ai cũng tra được', 'Xóa bảng điểm khỏi hệ thống'], [0, 1],
      'Bảng điểm cá nhân phải xếp mức Confidential (hoặc Restricted nội bộ) đi kèm mã hóa và kiểm soát truy cập cấp dòng.', 'Ban hành quy chế phân loại dữ liệu 4 cấp ngay khi khởi tạo bảng mới.'],
    [0, 'Kiểm tra mật khẩu quản trị yếu trên máy trạm mẫu', 'Tài khoản quản trị mẫu đang đặt mật khẩu `admin123` không có MFA.', 'hardening', 'Đối chiếu chuẩn NIST SP 800-63B.',
      ['Đổi sang Passphrase ≥ 15 ký tự + Bật MFA', 'Sử dụng mật khẩu ngẫu nhiên CSPRNG ≥ 16 ký tự + Passkey FIDO2', 'Đổi thành `admin1234`', 'Giữ nguyên nhưng ẩn tên tài khoản'], [0, 1],
      'Kết hợp mật khẩu/Passphrase dài entropy cao với MFA chống Phishing giúp loại bỏ nguy cơ dò mật khẩu.', 'Chặn danh sách mật khẩu phổ biến và bắt buộc MFA cho mọi tài khoản quản trị.'],
    [0, 'Nhận diện ranh giới tin cậy Client – Server', 'Biểu mẫu chấm điểm chỉ ẩn nút "Lưu điểm" bằng thuộc tính CSS `display:none` đối với Học sinh.', 'web_sec', 'Người dùng có thể mở F12 xóa CSS hoặc gửi HTTP POST trực tiếp.',
      ['Bổ sung kiểm tra vai trò RBAC bắt buộc ở phía Backend/API', 'Kiểm tra quyền trên cả API Server lẫn chính sách RLS tại CSDL', 'Đổi màu nút sang màu xám', 'Mã hóa tên class CSS'], [0, 1],
      'Không bao giờ tin tưởng kiểm tra ở phía Client — mọi phân quyền bắt buộc thực thi tại Server và CSDL.', 'Đưa kiểm thử phân quyền phía máy chủ vào checklist bình duyệt mã nguồn.'],
    [0, 'Đảm bảo trụ cột Availability cho máy chủ học liệu', 'Máy chủ học liệu chạy trên 1 ổ cứng đơn lẻ không có bản sao lưu.', 'backup_dr', 'Điểm lỗi đơn lẻ (SPOF) sẽ gây mất dữ liệu khi hỏng ổ cứng.',
      ['Thiết lập RAID/HA kết hợp sao lưu 3-2-1 định kỳ', 'Triển khai sao lưu tự động sang kho Offsite bất biến & diễn tập Restore', 'Tắt máy chủ vào ban đêm', 'Chỉ nén thư mục trên cùng ổ đĩa'], [0, 1],
      'Dự phòng phần cứng kết hợp chiến lược sao lưu 3-2-1 khác vị trí bảo đảm tính sẵn sàng bền vững.', 'Giám sát sức khỏe ổ đĩa và kiểm tra tác vụ sao lưu tự động hàng ngày.'],
    [0, 'Xử lý màn hình máy tính phòng giáo vụ không khóa tự động', 'Máy tính chứa hồ sơ học vụ mở sẵn phiên đăng nhập khi nhân viên rời bàn 30 phút.', 'hardening', 'Truy cập vật lý trái phép khi không có mặt người dùng.',
      ['Cấu hình GPO/OS tự động khóa màn hình sau ≤ 5–10 phút không tương tác', 'Bật Screen Saver Lock yêu cầu xác thực lại + hướng dẫn phím Win+L', 'Tắt màn hình nhưng không khóa phiên', 'Gỡ mật khẩu đăng nhập máy'], [0, 1],
      'Khóa phiên tự động sau thời gian ngắn ngăn người lạ thao tác trực tiếp trên phiên đang mở.', 'Áp dụng chính sách khóa màn hình đồng bộ qua Group Policy / MDM.'],
    [0, 'Phân biệt vai trò Xác thực (AuthN) và Phân quyền (AuthZ)', 'Ứng dụng xác minh đúng JWT đăng nhập nhưng cho phép xem mọi hóa đơn khi đổi số ID trên URL.', 'iam', 'Đã biết người dùng là ai nhưng chưa kiểm tra quyền sở hữu bản ghi.',
      ['Bổ sung bước kiểm tra chủ sở hữu bản ghi (AuthZ / BOLA check) tại API', 'Áp dụng đồng thời kiểm tra AuthZ tại API và RLS `user_id = auth.uid()`', 'Tăng độ dài mật khẩu đăng nhập', 'Đổi cổng HTTP từ 8080 sang 8081'], [0, 1],
      'Lỗi IDOR/BOLA xảy ra do thiếu kiểm tra Authorization cấp đối tượng sau khi đã Authentication.', 'Viết Unit Test kiểm tra truy cập chéo tài khoản cho mọi endpoint.'],
    [0, 'Kiểm tra toàn vẹn gói cài đặt phần mềm nội bộ', 'Kỹ thuật viên tải gói công cụ quản trị cần chắc chắn tệp không bị chèn mã độc trên đường tải.', 'file_sec', 'Sử dụng hàm băm mật mã chuẩn hiện đại.',
      ['Tính và đối chiếu mã băm SHA-256 với giá trị công bố chính thức', 'Kiểm tra chữ ký số Code Signing hợp lệ kèm mã băm SHA-256', 'Chỉ kiểm tra tên tệp trùng khớp', 'Chỉ nhìn dung lượng MB xấp xỉ'], [0, 1],
      'SHA-256 và chữ ký số Code Signing phát hiện chính xác mọi biến đổi dù chỉ 1 bit.', 'Cấm cài đặt tệp thực thi không rõ nguồn gốc hoặc sai mã băm/chữ ký số.'],
    [0, 'Bảo vệ kênh truyền đăng nhập cổng thông tin', 'Trang đăng nhập nội bộ vẫn chạy giao thức `http://` thuần không mã hóa.', 'web_sec', 'Mật khẩu và Cookie phiên bị truyền dạng văn bản rõ trên mạng LAN/Wi-Fi.',
      ['Kích hoạt HTTPS (TLS 1.3) kèm chuyển hướng 301 và bật Header HSTS', 'Triển khai chứng chỉ TLS hợp lệ từ PKI/ACME + gắn cờ Cookie `Secure`', 'Đổi sang cổng HTTP 8000', 'Ẩn thanh địa chỉ trình duyệt'], [0, 1],
      'TLS 1.2/1.3 kèm HSTS mã hóa toàn bộ thông tin xác thực và chống tấn công hạ cấp giao thức.', 'Tự động hóa gia hạn chứng chỉ TLS và tắt hoàn toàn đăng nhập qua HTTP.'],
    [0, 'Áp dụng nguyên tắc Tối thiểu hóa dữ liệu (Data Minimization)', 'Biểu mẫu đăng ký câu lạc bộ đọc sách yêu cầu học sinh nhập cả số CCCD, thu nhập gia đình và mật khẩu email.', 'edu_platform', 'Thu thập dữ liệu nhạy cảm không cần thiết làm tăng rủi ro pháp lý.',
      ['Lược bỏ các trường nhạy cảm thừa, chỉ thu thập họ tên, lớp và mã học sinh cần thiết', 'Áp dụng Data Minimization + thông báo mục đích thu thập minh bạch', 'Thu thập tất cả rồi lưu vào tệp văn bản công khai', 'Bắt nhập thêm mã PIN ngân hàng'], [0, 1],
      'Không thu thập dữ liệu nhạy cảm dư thừa là cách tốt nhất để không bao giờ bị lộ dữ liệu đó.', 'Rà soát biểu mẫu theo Nghị định 13/2023/NĐ-CP trước khi phát hành.'],
    [0, 'Phòng tránh dùng chung tài khoản quản trị (Shared Account)', 'Ba quản trị viên cùng đăng nhập chung một tài khoản `admin_chung` để cấu hình máy chủ.', 'iam', 'Mất hoàn toàn tính giải trình (Accountability) trong nhật ký.',
      ['Tạo định danh tài khoản riêng cho từng cá nhân + bật MFA & ghi log theo user', 'Vô hiệu hóa việc dùng chung, cấp quyền qua nhóm vai trò RBAC/sudo cá nhân', 'Đặt mật khẩu dễ nhớ để cả 3 cùng thuộc', 'Ghi mật khẩu dán lên màn hình'], [0, 1],
      'Định danh cá nhân duy nhất đảm bảo truy vết chính xác ai đã thực hiện thay đổi nào.', 'Cấm tài khoản dùng chung trong Chính sách Kiểm soát Truy cập.'],
    [0, 'Nhận diện rủi ro thiết bị USB không rõ nguồn gốc', 'Nhặt được USB lạ tại hành lang phòng máy chủ có nhãn "Bảng lương mới".', 'hardening', 'Nguy cơ BadUSB hoặc mã độc thực thi tự động.',
      ['Tuyệt đối không cắm vào máy trạm/máy chủ vận hành; bàn giao bộ phận ATTT xử lý trên máy cách ly', 'Tắt AutoRun toàn hệ thống & kiểm soát cổng thiết bị ngoại vi qua Endpoint Policy', 'Cắm ngay vào Domain Controller để xem của ai', 'Cắm vào máy kế toán mở tệp .exe bên trong'], [0, 1],
      'Thiết bị USB lạ là vectơ phổ biến phát tán mã độc vượt qua tường lửa mạng biên.', 'Đào tạo nhận thức định kỳ và khóa AutoRun/USB trái phép trên máy chủ.'],
    [0, 'Thanh lý ổ cứng máy tính hành chính cũ an toàn', 'Phòng hành chính chuẩn bị thanh lý 5 máy tính cũ từng lưu hồ sơ nhân sự.', 'file_sec', 'Xóa vào thùng rác hoặc Quick Format vẫn khôi phục lại được dữ liệu.',
      ['Thực hiện Media Sanitization (NIST SP 800-88 Purge / Cryptographic Erase) có biên bản', 'Hủy khóa mã hóa ổ đĩa toàn phần (Crypto-Shredding) hoặc ghi đè chuẩn Purge', 'Chỉ xóa biểu tượng ngoài Desktop', 'Bán nguyên ổ cứng chưa xử lý'], [0, 1],
      'Chuẩn NIST SP 800-88 đảm bảo dữ liệu nhạy cảm không thể bị khôi phục bằng công cụ điều tra số.', 'Mã hóa BitLocker/LUKS ngay từ đầu vòng đời thiết bị và lập biên bản hủy dữ liệu.'],

    // ---- LEVEL 2: System Security Technician (12) ----
    [1, 'Tài khoản nhân viên đã nghỉ việc chưa bị vô hiệu hóa', 'Nhân viên `nv.cu_nghiviec` đã nghỉ việc 95 ngày nhưng tài khoản vẫn `Active` và có quyền VPN.', 'iam', 'Tài khoản mồ côi (Dormant/Orphan Account) cực kỳ dễ bị lợi dụng.',
      ['Vô hiệu hóa (Disable) ngay tài khoản, thu hồi toàn bộ phiên/Token & gỡ khỏi các nhóm quyền', 'Thực hiện quy trình Leaver Deprovisioning tức thì + kiểm tra log truy cập 95 ngày qua', 'Đợi hết năm mới xóa', 'Chỉ đổi tên hiển thị của tài khoản'], [0, 1],
      'Khóa ngay tài khoản và hủy phiên/token cắt đứt hoàn toàn khả năng truy cập trái phép.', 'Tích hợp quy trình nhân sự – CNTT tự động khóa tài khoản ngay ngày nghỉ việc.'],
    [1, 'Học sinh được cấp nhầm quyền sửa điểm', 'Trong đợt cấu hình thử nghiệm, nhóm `Students` bị gán nhầm quyền `grade:write_class`.', 'iam', 'Vi phạm nghiêm trọng tính Toàn vẹn điểm số và Least Privilege.',
      ['Thu hồi (REVOKE) ngay quyền `grade:write_class` khỏi vai trò Học sinh & kiểm toán lịch sử sửa điểm', 'Áp lại ma trận RBAC chuẩn + khóa RLS chỉ cho phép Giáo viên lớp phụ trách ghi điểm', 'Thông báo nhắc học sinh đừng bấm nút sửa', 'Tắt toàn bộ cổng xem điểm'], [0, 1],
      'Thu hồi quyền thừa ngay lập tức và đối chiếu Audit Log để phát hiện các bản ghi bị sửa trái phép.', 'Kiểm thử tự động ma trận quyền 3 vai trò trước mỗi lần cập nhật cấu hình.'],
    [1, 'Tập tin khóa riêng cấu hình quyền Linux `0777` quá rộng', 'Tệp `/etc/ssl/private/jwt_mock.key` đang có quyền `0777` (`rwxrwxrwx`).', 'file_sec', 'Bất kỳ user nào trên máy chủ Linux cũng đọc và ghi đè được khóa ký JWT.',
      ['Đặt lại quyền `chmod 0600` (hoặc `0400`) và gán đúng chủ sở hữu dịch vụ', 'Khóa quyền Others/Group về `0` + xoay vòng (Rotate) cặp khóa mới phòng trường hợp đã bị đọc', 'Đổi thành `chmod 0775`', 'Đổi đuôi tệp thành `.txt`'], [0, 1],
      'Khóa bí mật trên Linux bắt buộc chỉ cho phép Owner đọc (`0600`/`0400`) và nên xoay vòng khóa nếu từng lộ.', 'Thiết lập `umask 027` và quét kiểm toán quyền tệp nhạy cảm tự động.'],
    [1, 'Thư mục hồ sơ mật kế thừa nhầm quyền `Everyone: Read` trên NTFS', 'Thư mục `D:\\GiaoVu\\HoSoMat` kế thừa quyền `Everyone: Read` từ ổ `D:\\`.', 'file_sec', 'Cần cắt kế thừa quá rộng và chỉ cấp nhóm bảo mật chuyên trách.',
      ['Tắt kế thừa (Disable Inheritance), xóa ACE `Everyone` và chỉ cấp quyền cho nhóm `SG_GiaoVu`', 'Loại bỏ `Everyone`/`Users` chung khỏi ACL thư mục mật & kiểm tra Effective Access', 'Đặt thuộc tính Hidden cho thư mục', 'Đổi tên thư mục không dấu'], [0, 1],
      'Tắt kế thừa từ thư mục gốc công cộng và phân quyền theo Security Group đảm bảo đúng người đúng việc.', 'Không bao giờ gán `Everyone: Full Control/Read` ở thư mục gốc máy chủ File.'],
    [1, 'Máy chủ Linux mở đăng nhập SSH trực tiếp bằng `root` và mật khẩu', 'Tệp `sshd_config` đang để `PermitRootLogin yes` và bị bot dò mật khẩu liên tục.', 'hardening', 'Hardening dịch vụ OpenSSH và tường lửa máy chủ.',
      ['Đặt `PermitRootLogin no`, `PasswordAuthentication no` (dùng SSH Key Ed25519) + bật UFW/Fail2ban', 'Chuyển sang xác thực SSH Key qua tài khoản thường có `sudo` + giới hạn IP quản trị trên Firewall', 'Đổi mật khẩu root sang 8 chữ số', 'Tắt ghi nhật ký `/var/log/auth.log`'], [0, 1],
      'Khóa đăng nhập root trực tiếp và tắt mật khẩu SSH giúp vô hiệu hóa hoàn toàn tấn công Brute-force mật khẩu.', 'Áp dụng chuẩn CIS Linux Server Benchmark ngay khi khởi tạo máy chủ mới.'],
    [1, 'Máy chủ Windows Server chưa cập nhật bản vá và bật SMBv1', 'Máy chủ File Server chạy giao thức SMBv1 cũ và thiếu bản vá bảo mật 4 tháng.', 'hardening', 'SMBv1 là con đường lây lan kinh điển của mã độc mạng nội bộ.',
      ['Vô hiệu hóa hoàn toàn SMBv1, bật SMB Signing, sao lưu và cài đặt đầy đủ bản vá bảo mật', 'Áp dụng Windows Server Security Baseline tắt giao thức cũ + thiết lập lịch Patch Management', 'Tắt Windows Defender để máy chạy nhanh hơn', 'Mở thêm cổng 445 ra Internet'], [0, 1],
      'Gỡ bỏ SMBv1 và duy trì cập nhật bản vá định kỳ loại bỏ các lỗ hổng thực thi mã từ xa đã biết.', 'Duy trì chu trình vá lỗi hàng tháng có kiểm thử Staging.'],
    [1, 'Máy tính xách tay chứa dữ liệu công việc chưa bật mã hóa ổ đĩa', 'Laptop quản trị viên thường mang đi công tác nhưng ổ SSD chưa bật BitLocker/LUKS.', 'hardening', 'Rủi ro lộ toàn bộ dữ liệu At-Rest nếu thất lạc thiết bị.',
      ['Kích hoạt mã hóa toàn bộ ổ đĩa BitLocker (gắn TPM 2.0 + PIN) / LUKS và lưu Recovery Key an toàn', 'Bật Full Disk Encryption + chính sách tự động khóa máy qua MDM/GPO', 'Chỉ đặt mật khẩu file ZIP không mã hóa ổ', 'Dán tem cảnh báo ngoài vỏ máy'], [0, 1],
      'Mã hóa ổ đĩa toàn phần bảo vệ tuyệt đối dữ liệu lưu trữ ngay cả khi ổ cứng bị tháo rời vật lý.', 'Bắt buộc 100% thiết bị di động của tổ chức phải bật mã hóa ổ đĩa.'],
    [1, 'Firewall cấu hình sai với luật `Allow Inbound TCP Any → Any` ở dòng số 1', 'Một kỹ thuật viên thêm tạm luật `Allow Any → Any` lên đầu bảng Firewall làm vô hiệu hóa mọi luật chặn bên dưới.', 'cloud_sec', 'Firewall khớp luật từ trên xuống dưới (First-Match Wins).',
      ['Xóa ngay luật `Allow Any → Any`, chỉ giữ các luật mở cổng/IP cụ thể và đảm bảo Default-Deny Inbound', 'Khôi phục bộ luật Firewall tối thiểu (chỉ HTTPS 443 vào DMZ) + kiểm toán luật trùng/quá rộng', 'Thêm luật Block ở dòng cuối cùng dưới luật Allow Any', 'Tắt hẳn dịch vụ Firewall'], [0, 1],
      'Vì First-Match Wins nên luật `Allow Any → Any` ở đầu bảng sẽ cho toàn bộ lưu lượng đi qua trước khi chạm tới luật chặn.', 'Bắt buộc phê duyệt thay đổi Firewall và quét phát hiện luật `Any → Any` tự động.'],
    [1, 'Nhật ký bảo mật hệ thống chưa được bật và đồng hồ lệch 18 phút', 'Máy chủ ứng dụng tắt Audit Log và không đồng bộ thời gian NTP nên không thể truy vết sự kiện.', 'audit', 'Nhật ký cần đủ 5W, đồng bộ thời gian và không bị xóa cục bộ.',
      ['Bật Security Audit Log (lọc bỏ mật khẩu/Token), đồng bộ NTP UTC và đẩy về máy chủ Log tập trung', 'Kích hoạt chính sách kiểm toán xác thực/phân quyền + đồng bộ NTP + lưu trữ Append-Only', 'Chỉnh giờ thủ công ước chừng bằng tay', 'Ghi toàn bộ mật khẩu người dùng vào tệp log'], [0, 1],
      'Đồng bộ NTP và chuyển tiếp log tập trung đã lọc thông tin nhạy cảm giúp điều tra chính xác và an toàn.', 'Giám sát trạng thái luồng gửi log (Heartbeat) trên SIEM.'],
    [1, 'Mạng Wi-Fi phòng máy học sinh thông thẳng vào VLAN máy chủ CSDL', 'Mạng không dây của học sinh nằm chung dải mạng phẳng với máy chủ quản lý điểm và File Server.', 'smart_school', 'Thiếu phân đoạn mạng (Network Segmentation).',
      ['Tách mạng Wi-Fi học sinh sang VLAN riêng và đặt Inter-VLAN Firewall chặn kết nối tới VLAN Máy chủ', 'Phân vùng mạng theo Trust Zones (Học sinh / Giáo viên / Hành chính / Máy chủ / DMZ)', 'Giấu tên SSID Wi-Fi nhưng giữ chung một mạng phẳng', 'Đặt IP tĩnh cho máy chủ trên cùng lớp mạng Wi-Fi'], [0, 1],
      'Phân đoạn VLAN kèm tường lửa nội bộ ngăn chặn hiệu quả truy cập ngang trái phép vào vùng máy chủ lõi.', 'Áp dụng chuẩn WPA3 và cô lập hoàn toàn mạng khách/học sinh khỏi hạ tầng quản trị.'],
    [1, 'Dịch vụ Print Spooler đang chạy thừa trên Domain Controller', 'Kiểm tra dịch vụ phát hiện `Spooler` vẫn ở trạng thái `Running` trên máy chủ Domain Controller.', 'ad_sec', 'Domain Controller không bao giờ dùng để làm máy chủ in ấn.',
      ['Dừng và chuyển Startup Type của dịch vụ `Print Spooler` sang `Disabled` qua GPO Tier 0', 'Áp dụng chuẩn DC Hardening (Server Core / tắt mọi dịch vụ không phục vụ AD DS)', 'Cài thêm trình điều khiển máy in mới', 'Chia sẻ máy in từ Domain Controller'], [0, 1],
      'Vô hiệu hóa Print Spooler trên DC loại bỏ hoàn toàn nhóm lỗ hổng leo thang đặc quyền qua dịch vụ in.', 'Định kỳ đối chiếu danh sách dịch vụ đang chạy với chuẩn CIS Benchmark.'],
    [1, 'Ứng dụng Web ghi cả mật khẩu người dùng vào tệp nhật ký lỗi', 'Khi đăng nhập sai, hàm xử lý lỗi ghi nguyên chuỗi JSON chứa trường `password` vào `error.log`.', 'audit', 'Vi phạm nghiêm trọng quy tắc vệ sinh nhật ký (Log Sanitization).',
      ['Cập nhật bộ lọc Redaction loại bỏ hoàn toàn `password`, `token`, `secret` trước khi ghi log + xoay mật khẩu bị lộ', 'Chuẩn hóa Logger chỉ ghi mã sự kiện, user ID, IP và kết quả mà không bao giờ ghi thông tin xác thực', 'Đổi tên tệp `error.log` thành `system.txt`', 'Tắt toàn bộ chức năng đăng nhập'], [0, 1],
      'Tệp nhật ký thường được nhiều công cụ vận hành đọc nên tuyệt đối không được chứa mật khẩu hay khóa phiên.', 'Tích hợp bộ lọc tự động che các khóa nhạy cảm trong thư viện ghi log chuẩn.'],

    // ---- LEVEL 3: System Security Administrator (12) ----
    [2, 'Tài khoản quản trị chưa bật xác thực đa yếu tố (MFA)', 'Hai tài khoản `Admin` vận hành hệ thống đám mây và cổng quản trị chưa kích hoạt MFA.', 'iam', 'Tài khoản đặc quyền không có MFA là rủi ro mức Critical.',
      ['Bắt buộc kích hoạt Phishing-resistant MFA (Passkey/FIDO2 hoặc TOTP) cho 100% tài khoản Admin', 'Áp chính sách Conditional Access chặn mọi phiên quản trị nếu chưa hoàn tất xác thực MFA', 'Chỉ yêu cầu đổi mật khẩu thêm 1 ký tự số', 'Gửi mật khẩu qua tin nhắn văn bản'], [0, 1],
      'MFA bắt buộc cho Admin ngăn chặn hơn 99% các cuộc tấn công chiếm tài khoản tự động.', 'Không cấp quyền Admin cho bất kỳ tài khoản nào chưa đăng ký MFA thành công.'],
    [2, 'Cơ sở dữ liệu thiếu chính sách phân quyền — Web App dùng tài khoản Superuser', 'Ứng dụng Web đang kết nối PostgreSQL bằng tài khoản `postgres` có toàn quyền `SUPERUSER` và `DROP`.', 'db_sec', 'Một lỗi nhỏ ở tầng ứng dụng sẽ dẫn đến mất toàn bộ cụm CSDL.',
      ['Tạo tài khoản `app_web_svc` riêng chỉ `GRANT SELECT, INSERT, UPDATE` trên đúng bảng cần dùng', 'Tách biệt tài khoản Quản trị DBA, tài khoản Di trú Schema và tài khoản Ứng dụng Least Privilege', 'Giữ nguyên tài khoản `postgres` nhưng đổi cổng 5432 sang 5433', 'Thêm `WITH GRANT OPTION` cho ứng dụng'], [0, 1],
      'Tài khoản ứng dụng quyền tối thiểu giới hạn tối đa thiệt hại và không thể xóa cấu trúc bảng.', 'Kiểm toán bảng phân quyền CSDL tự động trước mỗi đợt triển khai.'],
    [2, 'Bảng dữ liệu Supabase `public.student_grades` có quyền truy cập công khai do quên bật RLS', 'Bảng `student_grades` nằm trong schema `public` nhưng `rlsEnabled = false` khiến khách `anon` đọc được toàn bộ điểm.', 'supabase_sec', 'Mọi bảng trong schema tiếp xúc Data API bắt buộc bật RLS.',
      ['Chạy `ALTER TABLE public.student_grades ENABLE ROW LEVEL SECURITY` và tạo Policy chặt cho Student/Teacher/Admin', 'Bật RLS + `REVOKE INSERT, UPDATE, DELETE` khỏi vai trò `anon` + kiểm tra bằng bảng ma trận quyền', 'Chỉ ẩn trang bảng điểm khỏi thanh menu HTML', 'Đổi tên cột `score` thành `s`'], [0, 1],
      'Bật RLS kèm Policy tường minh cưỡng chế kiểm soát truy cập tới từng bản ghi ngay trong nhân PostgreSQL.', 'Tạo Event Trigger hoặc kiểm tra CI chặn mọi migration tạo bảng `public` mà thiếu `ENABLE ROW LEVEL SECURITY`.'],
    [2, 'Chính sách RLS thiếu điều kiện `WITH CHECK` cho phép sửa dữ liệu sai phạm vi', 'Policy `UPDATE` trên bảng `profiles` có `USING (auth.uid() = id)` nhưng thiếu ràng buộc chặn người dùng tự đổi cột `role` thành `admin`.', 'supabase_sec', 'Cần kết hợp `WITH CHECK` và phân quyền cấp cột / Trigger bảo vệ cột nhạy cảm.',
      ['Bổ sung `WITH CHECK` chặt chẽ và khóa quyền cập nhật cột `role` bằng Column Privilege / Trigger phía DB', 'Tách cột phân quyền `role` sang bảng `user_roles` chỉ Admin mới có quyền ghi', 'Kiểm tra không cho đổi role bằng JavaScript trên trình duyệt', 'Tắt hẳn tính năng xem hồ sơ cá nhân'], [0, 1],
      'Bảo vệ cột `role` ở cấp CSDL ngăn chặn triệt để hành vi tự nâng quyền (Privilege Escalation) qua Data API.', 'Luôn kiểm thử các trường hợp người dùng gửi thêm trường nhạy cảm bất hợp pháp trong payload UPDATE.'],
    [2, 'Khóa đặc quyền `service_role` bị đưa nhầm xuống mã JavaScript Frontend', 'Tệp cấu hình giao diện web nhúng khóa `service_role` thay vì khóa công khai `anon`.', 'supabase_sec', 'Khóa `service_role` bỏ qua toàn bộ RLS — đây là lỗi Critical Blocker số 1!',
      ['Thu hồi & xoay vòng (Rotate) khóa `service_role` ngay lập tức, chuyển tác vụ đặc quyền về Edge Function và chỉ để khóa `anon` ở Frontend', 'Revoke khóa bị lộ + cất khóa mới vào Server Secrets + kiểm toán nhật ký truy cập CSDL', 'Mã hóa Base64 chuỗi khóa `service_role` trong tệp JS', 'Chỉ xóa dòng khóa trên nhánh mới mà không Rotate khóa'], [0, 1],
      'Frontend chỉ được phép giữ khóa `anon` (chịu kiểm soát của RLS); mọi khóa bỏ qua RLS phải xoay vòng ngay khi từng lộ.', 'Quét tự động tiền tố khóa máy chủ trong bước CI Secret Scanning.'],
    [2, 'API Key xuất hiện cứng trong mã nguồn mẫu và commit lên Git', 'Lập trình viên đặt khóa API dịch vụ trong biến `VITE_SECRET_API_KEY` và đẩy lên kho Git.', 'secret_mgmt', 'Biến `VITE_` bị đóng gói ra trình duyệt và lịch sử Git vẫn lưu khóa cũ.',
      ['Thu hồi (Revoke) ngay khóa trên cổng nhà cung cấp, tạo khóa mới đặt vào Backend Secret Manager, cập nhật `.gitignore` & bật Push Protection', 'Hủy hiệu lực khóa lộ + chuyển luồng gọi qua Backend Proxy/Edge Function có xác thực', 'Xóa tệp `.env` ở commit sau nhưng vẫn giữ nguyên khóa cũ', 'Đổi tên biến thành `VITE_INTERNAL_KEY`'], [0, 1],
      'Chỉ khi Revoke khóa cũ trên hệ thống nhà cung cấp thì chuỗi khóa trong lịch sử Git mới thực sự vô hại.', 'Bật Pre-commit Secret Hook và GitHub Push Protection cho toàn bộ kho mã.'],
    [2, 'Access Token không có thời hạn hợp lý (TTL 365 ngày) và thiếu cơ chế thu hồi', 'Hệ thống cấp JWT có hạn 1 năm và không kiểm tra trạng thái tài khoản khi người dùng bị khóa.', 'api_sec', 'Token quá dài hạn biến việc lộ token thành mất quyền kiểm soát dài hạn.',
      ['Rút ngắn TTL của Access Token xuống 5–15 phút, dùng Refresh Token Rotation và danh sách thu hồi phiên (Revocation)', 'Áp dụng Short-lived JWT + hủy toàn bộ Refresh Token ngay khi đăng xuất/đổi mật khẩu/khóa tài khoản', 'Giữ hạn 365 ngày nhưng lưu trong URL', 'Bỏ kiểm tra trường `exp` của JWT'], [0, 1],
      'Access Token ngắn hạn kết hợp xoay vòng Refresh Token cân bằng tốt giữa hiệu năng và khả năng thu hồi quyền nhanh.', 'Kiểm tra nghiêm ngặt `alg`, chữ ký, `iss`, `aud` và `exp` trên mọi API.'],
    [2, 'Cloud Storage Bucket chứa hồ sơ học tập được chia sẻ công khai quá rộng', 'Kho lưu trữ đám mây `student-submissions` đang tắt `Block Public Access`, cho phép liệt kê toàn bộ tệp.', 'cloud_sec', 'Tài liệu riêng tư trên Cloud Storage phải mặc định đóng kín.',
      ['Bật `Block Public Access`, chuyển sang Private Bucket kèm RLS và cấp quyền tải qua Pre-signed URL hạn 5 phút', 'Khóa quyền Public ACL + bật mã hóa KMS & ghi nhật ký truy cập đối tượng', 'Giữ Public Bucket nhưng đặt tên thư mục dài hơn', 'Nén tệp không đặt mật khẩu'], [0, 1],
      'Block Public Access kết hợp Pre-signed URL ngắn hạn đảm bảo chỉ người được ủy quyền mới tải được đúng tệp.', 'Bật chính sách Block Public Access ở cấp toàn tài khoản đám mây.'],
    [2, 'Tài khoản Domain Admin đăng nhập trực tiếp vào máy tính phòng máy học sinh', 'Quản trị viên dùng tài khoản `Domain Admin` (Tier 0) đăng nhập RDP xuống máy trạm Tier 2 để sửa máy in.', 'ad_sec', 'Vi phạm nghiêm trọng mô hình phân tầng Active Directory Tiering.',
      ['Áp GPO `Deny log on locally / through RDP` chặn tài khoản Tier 0 đăng nhập máy Tier 1/2, xoay mật khẩu & dùng tài khoản Tier 2 riêng', 'Tách biệt hoàn toàn tài khoản theo Tier 0/1/2 + đưa Domain Admin vào nhóm `Protected Users`', 'Chỉ xóa lịch sử hộp thoại Run trên máy trạm', 'Thêm tài khoản học sinh vào nhóm Local Admin'], [0, 1],
      'Chặn kỹ thuật bằng GPO đảm bảo quản trị viên không thể vô tình làm lộ vé Kerberos Tier 0 xuống máy trạm.', 'Sử dụng máy trạm quản trị chuyên dụng (PAW) cho các tác vụ Tier 0.'],
    [2, 'Dữ liệu nhạy cảm trong CSDL và bản sao lưu chưa được mã hóa', 'Ổ đĩa lưu trữ CSDL và các tệp dump sao lưu `.sql` đang lưu dạng văn bản thuần không mã hóa.', 'db_sec', 'Rủi ro lộ toàn bộ dữ liệu nếu phương tiện lưu trữ hoặc kho sao lưu bị tiếp cận.',
      ['Kích hoạt mã hóa TDE / KMS cho ổ đĩa CSDL, mã hóa AES-256 mọi bản sao lưu và cất khóa trong KMS tách biệt', 'Áp dụng mã hóa At-Rest (AES-256) + Envelope Encryption cho cột nhạy cảm + TLS In-Transit', 'Đổi phần mở rộng `.sql` thành `.dat`', 'Chỉ đặt quyền ẩn cho tệp sao lưu'], [0, 1],
      'Mã hóa AES-256 với khóa quản lý độc lập trong KMS bảo vệ dữ liệu ở cả trạng thái vận hành lẫn lưu trữ sao lưu.', 'Kiểm tra định kỳ khả năng giải mã bản sao lưu bằng khóa trong quy trình diễn tập DR.'],
    [2, 'Hệ thống không có bản sao lưu ngoại tuyến/bất biến chống Ransomware', 'Bản sao lưu duy nhất nằm trên thư mục chia sẻ SMB nối mạng trực tiếp với quyền ghi xóa mở cho máy chủ chính.', 'backup_dr', 'Mã độc tống tiền sẽ mã hóa luôn cả ổ mạng sao lưu này.',
      ['Triển khai chiến lược sao lưu 3-2-1 kèm lưu trữ bất biến (Immutable WORM) và bản Offsite cách ly mạng', 'Bật Object Lock Compliance Mode + tách riêng định danh quản trị hệ thống Backup kèm MFA', 'Tạo thêm bản copy thứ 2 trên cùng ổ đĩa C', 'Tắt cảnh báo dung lượng sao lưu'], [0, 1],
      'Lưu trữ bất biến (Immutable WORM) ngăn chặn cả tài khoản quản trị bị chiếm quyền xóa hoặc ghi đè bản sao lưu.', 'Tổ chức diễn tập khôi phục sạch (Clean-room Restore Drill) định kỳ hàng quý.'],
    [2, 'Cookie phiên đăng nhập thiếu cờ `HttpOnly`, `Secure` và `SameSite`', 'Ứng dụng Web đặt Session Cookie mặc định khiến mã JS đọc được qua `document.cookie` và dễ bị CSRF.', 'web_sec', 'Gia cố bảo mật phiên đăng nhập và Header trình duyệt.',
      ['Thiết lập đầy đủ `HttpOnly; Secure; SameSite=Lax/Strict` cho Cookie phiên kết hợp Anti-CSRF Token và CSP', 'Khóa chặt thuộc tính Cookie phiên + bật HTTPS HSTS + cấu hình CSP chống thực thi XSS', 'Lưu mật khẩu người dùng vào Cookie để tự đăng nhập lại', 'Mở CORS `Access-Control-Allow-Origin: *` với Credentials'], [0, 1],
      'Bộ ba cờ Cookie kết hợp CSP và CSRF Token tạo lớp khiên vững chắc bảo vệ phiên người dùng trên trình duyệt.', 'Quét kiểm tra HTTP Security Headers tự động trên môi trường Staging.'],

    // ---- LEVEL 4: Information Security Analyst (12) ----
    [3, 'Phát hiện 18 thành viên thừa trong nhóm `Domain Admins` của Active Directory', 'Kiểm toán AD phát hiện nhóm `Domain Admins` có tới 20 tài khoản, gồm cả tài khoản chạy dịch vụ web.', 'ad_sec', 'Nhóm Tier 0 chỉ nên giữ 2–3 tài khoản quản trị con người chuyên biệt.',
      ['Gỡ bỏ toàn bộ tài khoản thừa khỏi `Domain Admins`, chuyển dịch vụ sang `gMSA` và phân quyền ủy nhiệm theo OU (Delegation)', 'Thu gọn `Domain Admins` về tối thiểu + bật giám sát cảnh báo SIEM cho Event ID `4728/4732`', 'Đổi tên nhóm Domain Admins', 'Tắt ghi nhật ký trên Domain Controller'], [0, 1],
      'Thu hẹp nhóm đặc quyền Tier 0 và dùng gMSA cho dịch vụ giúp triệt tiêu nguy cơ Kerberoasting và lạm quyền.', 'Thiết lập cảnh báo tức thời mỗi khi có thay đổi thành viên nhóm đặc quyền.'],
    [3, 'Truy vấn SQL ghép chuỗi trực tiếp gây nguy cơ SQL Injection trên API tra cứu', 'Mã nguồn API đang viết `"SELECT * FROM exams WHERE title LIKE \'%" + q + "%\'"` không tham số hóa.', 'web_sec', 'Cần tách biệt hoàn toàn cấu trúc lệnh SQL khỏi dữ liệu người dùng.',
      ['Chuyển 100% sang Truy vấn tham số hóa (Prepared Statements / Parameterized Queries) kết hợp Allowlist Input Validation', 'Sử dụng tham số ràng buộc (`$1` / `?`) + tài khoản DB quyền tối thiểu không có quyền DDL', 'Chỉ lọc xóa từ khóa chữ hoa `SELECT` bằng hàm replace', 'Ẩn ô tìm kiếm trên giao diện di động'], [0, 1],
      'Prepared Statements đảm bảo bộ máy CSDL luôn coi đầu vào là giá trị dữ liệu thuần túy, không bao giờ thực thi như lệnh SQL.', 'Bật quy tắc SAST chặn mọi phép nối chuỗi động bên trong hàm truy vấn CSDL.'],
    [3, 'Endpoint API tạo đề kiểm tra không có Rate Limiting dẫn tới nguy cơ cạn kiệt hạn mức', 'Một tài khoản gửi tự động 2.500 yêu cầu/phút tới endpoint xử lý nặng làm nghẽn máy chủ và tăng chi phí.', 'api_sec', 'Áp dụng kiểm soát tiêu thụ tài nguyên OWASP API4:2023.',
      ['Thiết lập Rate Limiting theo User ID & IP (trả HTTP 429), giới hạn Quota ngày mỗi người dùng và bật cảnh báo chi phí', 'Triển khai Token Bucket Rate Limiter tại API Gateway/Edge Function + giới hạn kích thước Payload', 'Tắt xác thực JWT để giảm tải CPU', 'Tăng giới hạn thời gian chờ lên 10 phút'], [0, 1],
      'Rate Limiting kết hợp hạn ngạch theo người dùng bảo vệ cả tính sẵn sàng máy chủ lẫn ngân sách vận hành.', 'Giám sát biểu đồ tần suất gọi API và thiết lập trần chi phí cứng (Hard Spend Cap).'],
    [3, 'Đường ống CI/CD thiếu cổng kiểm tra bảo mật khiến thư viện dính CVE Critical lọt lên Production', 'Dự án triển khai thẳng từ nhánh code lên máy chủ thật mà không quét phụ thuộc hay bí mật.', 'devsecops', 'Tích hợp các cổng Security Gates tự động vào DevSecOps Pipeline.',
      ['Bổ sung cổng chặn tự động Secret Scanning + SAST + SCA (kiểm tra CVE lockfile) + Phê duyệt trước khi Deploy qua OIDC', 'Chuẩn hóa Pipeline 9 bước DevSecOps, sinh SBOM và dừng build ngay khi có lỗ hổng mức Critical', 'Tắt toàn bộ bước kiểm thử để deploy nhanh hơn', 'Lưu khóa đám mây root vĩnh viễn trong tệp script build'], [0, 1],
      'Các cổng kiểm tra tự động Shift-Left giúp chặn đứng lỗi bảo mật và thư viện nguy hiểm trước khi chạm tới môi trường thật.', 'Duy trì quét SCA định kỳ hàng ngày kể cả khi không có commit mới.'],
    [3, 'Hệ thống AI tạo câu hỏi xử lý dữ liệu cá nhân và khóa API thiếu kiểm soát', 'Giáo viên dán danh sách kèm CCCD học sinh vào prompt và trang web gọi thẳng API AI từ trình duyệt.', 'edu_platform', 'Kết hợp bảo vệ khóa API phía máy chủ và khử dữ liệu cá nhân (PII Redaction).',
      ['Chuyển lời gọi AI về Backend/Edge Function giữ khóa bí mật, bật bộ lọc ẩn danh PII trước khi gửi và mã hóa đầu ra chống XSS', 'Áp dụng Server-Side AI Proxy + Quota theo vai trò Giáo viên + chính sách cấm đưa PII thật vào AI ngoài', 'Đặt khóa API AI trong tệp HTML ẩn', 'Cho phép AI tự động chạy lệnh SQL trực tiếp trên CSDL điểm'], [0, 1],
      'Kiến trúc Backend AI Proxy kết hợp lọc PII và kiểm duyệt đầu ra giải quyết triệt để rủi ro lộ khóa, lộ dữ liệu cá nhân và Prompt Injection.', 'Ban hành quy chế sử dụng AI an toàn và cơ chế Human-in-the-Loop duyệt câu hỏi.'],
    [3, 'View thống kê điểm trên PostgreSQL/Supabase vô tình làm lộ dữ liệu vượt qua RLS', 'Một View tổng hợp điểm được tạo trong schema `public` với hành vi mặc định chạy theo quyền người tạo bảng.', 'supabase_sec', 'Trên PostgreSQL, View mặc định có thể bỏ qua RLS bảng gốc nếu không bật `security_invoker`.',
      ['Cấu hình View với `WITH (security_invoker = true)` và `REVOKE` quyền truy cập khỏi vai trò `anon`', 'Chuyển sang Security Invoker View hoặc chuyển View nội bộ sang schema riêng không phơi qua PostgREST', 'Tắt RLS trên bảng điểm gốc cho đồng bộ', 'Cho phép khách `anon` sửa dữ liệu qua View'], [0, 1],
      'Security Invoker đảm bảo mọi truy vấn qua View vẫn chịu sự kiểm soát nghiêm ngặt của RLS theo đúng JWT người gọi.', 'Kiểm thử truy vấn View dưới cả 4 ngữ cảnh: `anon`, `Student`, `Teacher` và `Admin`.'],
    [3, 'Container ứng dụng Web đang chạy quyền `root` kèm cờ `--privileged` và mount `docker.sock`', 'Kiểm toán môi trường container phát hiện cấu hình cho phép thoát khỏi container chiếm quyền máy chủ Host.', 'devsecops', 'Phá vỡ ranh giới cô lập Linux Namespace.',
      ['Bỏ hoàn toàn `--privileged` và mount `docker.sock`, chạy bằng `USER nonroot`, `--cap-drop=ALL` và hệ thống tệp gốc chỉ đọc', 'Đóng gói lại trên Minimal Base Image không root + áp dụng hồ sơ AppArmor/Seccomp chặt', 'Cài thêm SSH Server chạy root bên trong container', 'Tắt tường lửa máy chủ Host'], [0, 1],
      'Loại bỏ `--privileged`, `docker.sock` và quyền `root` ngăn chặn triệt để kịch bản Container Escape.', 'Chặn tự động các manifest/container đặc quyền bằng chính sách kiểm duyệt trước triển khai.'],
    [3, 'Cụm đám mây không bật cảnh báo chi phí và thiếu nhật ký Control Plane', 'Tài khoản Cloud của dự án chưa bật CloudTrail/Audit Log và không đặt hạn mức cảnh báo ngân sách.', 'cloud_sec', 'Mù thông tin khi xảy ra thay đổi cấu hình trái phép hoặc lạm dụng tài nguyên.',
      ['Bật Control Plane Audit Log đa vùng ghi sang kho bất biến và thiết lập Billing/Cost Anomaly Alerts đa ngưỡng (50%, 80%, 100%)', 'Kích hoạt CSPM quét cấu hình liên tục + Audit Log tập trung + cảnh báo chi phí đột biến tức thời', 'Chia sẻ tài khoản Root đám mây cho cả nhóm cùng theo dõi', 'Tắt thông báo email của tài khoản đám mây'], [0, 1],
      'Nhật ký Control Plane kết hợp cảnh báo chi phí bất thường giúp phát hiện sớm cả sự cố bảo mật lẫn rủi ro tài chính.', 'Thiết lập cảnh báo chi phí ngay trong bước đầu tiên khi mở tài khoản đám mây mới.'],
    [3, 'Phát hiện người dùng xuất hàng loạt 4.500 hồ sơ nhạy cảm gửi ra email ngoài lúc 01:45 sáng', 'SIEM và DLP ghi nhận hành vi tải toàn bộ danh sách hồ sơ Confidential ngoài giờ làm việc.', 'file_sec', 'Kết hợp DLP Prevent và ứng phó sự cố rò rỉ dữ liệu.',
      ['Chặn tự động qua chính sách DLP, tạm khóa phiên/tài khoản bất thường để xác minh và giới hạn tốc độ xuất dữ liệu hàng loạt', 'Kích hoạt DLP Prevent đối với tệp Confidential gửi ra ngoài + yêu cầu phê duyệt quản lý khi xuất báo cáo lớn', 'Tắt cảnh báo SIEM vào ban đêm', 'Gỡ bỏ nhãn phân loại Confidential khỏi hồ sơ'], [0, 1],
      'DLP kết hợp tương quan SIEM ngoài giờ và giới hạn Bulk Export ngăn chặn kịp thời thất thoát dữ liệu quy mô lớn.', 'Áp dụng nguyên tắc phê duyệt 2 người (Dual Authorization) cho thao tác xuất dữ liệu nhạy cảm.'],
    [3, 'Kế hoạch sao lưu hiện tại có chu kỳ 24 giờ trong khi yêu cầu nghiệp vụ đòi hỏi RPO ≤ 15 phút', 'Đánh giá DR phát hiện nếu sập CSDL lúc 16:00 sẽ mất toàn bộ dữ liệu giao dịch từ 00:00 (16 giờ > RPO 15 phút).', 'backup_dr', 'Chu kỳ sao lưu quyết định trực tiếp chỉ số RPO thực tế.',
      ['Bổ sung sao lưu Incremental / lưu trữ liên tục nhật ký WAL mỗi ≤ 5–15 phút kết hợp nhân bản dự phòng Warm/Hot Standby', 'Kích hoạt Point-in-Time Recovery (PITR) truyền WAL liên tục sang kho Offsite bất biến để đạt RPO ≤ 15 phút', 'Giữ nguyên sao lưu 24 giờ nhưng sửa con số trên giấy báo cáo thành 15 phút', 'Tắt ghi nhật ký giao dịch WAL của CSDL'], [0, 1],
      'Lưu trữ liên tục nhật ký WAL (PITR) rút ngắn RPO xuống chỉ còn vài phút hoặc vài giây mà không làm quá tải hệ thống.', 'Đo kiểm thực tế cả RPO và RTO trong các đợt diễn tập phục hồi định kỳ.'],
    [3, 'Cấu hình CORS mở `Access-Control-Allow-Origin: *` trên API trả dữ liệu cá nhân', 'Kiểm tra Header phản hồi API thấy cấu hình CORS cho phép mọi tên miền bên ngoài đọc phản hồi.', 'web_sec', 'CORS phải chỉ định tường minh danh sách tên miền Frontend hợp pháp.',
      ['Giới hạn `Access-Control-Allow-Origin` theo danh sách trắng chính xác tên miền cổng học tập chính thức', 'Khóa chặt CORS Allowlist + xác thực Bearer JWT/SameSite Cookie và kiểm tra Origin tại máy chủ', 'Tắt HTTPS để tránh lỗi CORS trên trình duyệt', 'Thêm `Access-Control-Allow-Credentials: true` chung với dấu `*`'], [0, 1],
      'Danh sách trắng Origin chính xác ngăn các trang web độc hại bên thứ ba đọc trộm dữ liệu API từ trình duyệt người dùng.', 'Không bao giờ phản chiếu (reflect) nguyên giá trị header `Origin` bất kỳ mà không kiểm tra danh sách trắng.'],
    [3, 'Phát hiện tệp cấu hình `/etc/pam.d/common-auth` thay đổi mã băm ngoài khung giờ bảo trì', 'Hệ thống FIM (File Integrity Monitoring) báo động mã băm SHA-256 của tệp xác thực máy chủ bị biến đổi lúc 03:12.', 'audit', 'Thay đổi tệp xác thực cốt lõi ngoài Change Window là chỉ dấu xâm phạm nghiêm trọng.',
      ['Cô lập mạng máy chủ ngay, bảo toàn chứng cứ RAM/Log, đối chiếu phiếu Change Management và khôi phục bản sạch đã xác minh', 'Kích hoạt quy trình ứng phó sự cố: Quarantine máy chủ → Điều tra Timeline SIEM → Dựng lại từ Image chuẩn & xoay khóa', 'Cập nhật đè mã băm mới làm chuẩn mà không kiểm tra nội dung thay đổi', 'Khởi động lại máy chủ nhiều lần rồi bỏ qua'], [0, 1],
      'Cảnh báo FIM trên tệp xác thực hệ điều hành ngoài lịch bảo trì phải được xử lý như sự cố mức Critical.', 'Kết hợp FIM tự động với quy trình quản lý thay đổi (Change Management) chặt chẽ.'],

    // ---- LEVEL 5: Security Architect (12) ----
    [4, 'Thiết kế kiến trúc phân quyền đa tầng cho Nền tảng Giáo dục 3 vai trò (Admin / Giáo viên / Học sinh)', 'Cần đảm bảo ngay cả khi giao diện Web có lỗi cũng không một học sinh nào sửa được điểm hay xem bài làm người khác.', 'edu_platform', 'Kết hợp Defense in Depth từ API đến hạt nhân PostgreSQL.',
      ['Kết hợp RBAC phía API/Edge Function + PostgreSQL RLS (`USING` & `WITH CHECK`) + Khóa quyền cấp cột + Tài khoản DB quyền tối thiểu + Audit Log', 'Áp dụng kiến trúc Zero Trust: xác minh JWT chữ ký chuẩn, kiểm tra BOLA cấp đối tượng và cưỡng chế RLS trực tiếp trên mọi bảng CSDL', 'Chỉ phân quyền ở tầng giao diện React/HTML', 'Dùng chung một khóa `service_role` cho mọi yêu cầu từ trình duyệt'], [0, 1],
      'Khi kết hợp RBAC ở tầng dịch vụ với RLS và phân quyền cột ở tầng CSDL, dữ liệu vẫn an toàn ngay cả khi một lớp phía trên gặp lỗi.', 'Kiểm định định kỳ bằng bộ test ma trận truy cập tự động cho cả 4 trạng thái (`anon`, `Student`, `Teacher`, `Admin`).'],
    [4, 'Thiết kế kiến trúc mạng & định danh cho Trường học số thông minh (Secure Smart School)', 'Trường học có 4 khối phòng ban, phòng máy học sinh, cổng LMS công khai và cụm máy chủ AD, DB, File, Backup.', 'smart_school', 'Kết hợp phân vùng VLAN, DMZ, Tiered AD và Backup cô lập.',
      ['Chia VLAN tách biệt BGH/HC/GV/Phòng máy, đặt Web LMS tại DMZ, đặt DB ở Private VLAN, AD Tier 0 + MFA/LAPS và Backup 3-2-1 Immutable tách định danh', 'Triển khai Dual-Firewall + Inter-VLAN ACL Default-Deny + Wi-Fi WPA3 cô lập + giám sát SIEM tập trung toàn trường', 'Nối toàn bộ máy tính phòng máy và máy chủ vào chung 1 Switch không chia VLAN', 'Đặt Domain Controller và Database Server ra vùng DMZ công khai'], [0, 1],
      'Kiến trúc phân vùng đa lớp cô lập hoàn toàn rủi ro từ phòng máy/Internet khỏi vùng định danh Tier 0 và kho dữ liệu điểm số.', 'Rà soát sơ đồ kiến trúc và diễn tập ứng phó sự cố trước mỗi năm học mới.'],
    [4, 'Xây dựng chiến lược quản trị rủi ro giảm điểm rủi ro từ Critical (20/25) xuống Low (4/25)', 'Rủi ro mất/lộ cơ sở dữ liệu hồ sơ đang ở mức Likelihood = 4, Impact = 5 (20/25 — Critical).', 'risk', 'Kết hợp kiểm soát phòng ngừa (giảm Likelihood) và kiểm soát giảm nhẹ (giảm Impact).',
      ['Triển khai tổ hợp kiểm soát: Cô lập Private DB + RLS + MFA/Least Privilege + Mã hóa AES-256/KMS + Backup Immutable 3-2-1 và phê duyệt Residual Risk', 'Áp dụng chiến lược Mitigate đa lớp hạ mạnh khả năng bị khai thác và phạm vi thiệt hại, kèm giám sát SIEM liên tục', 'Ký biên bản chấp nhận nguyên rủi ro 20/25 không cần làm gì', 'Tắt toàn bộ hệ thống công nghệ thông tin vĩnh viễn'], [0, 1],
      'Tổ hợp kiểm soát phòng ngừa + mã hóa + sao lưu bất biến giúp hạ sâu cả xác suất xảy ra lẫn mức độ tổn thất thực tế.', 'Định kỳ đánh giá lại Sổ đăng ký rủi ro (Risk Register) hàng quý hoặc khi có thay đổi kiến trúc lớn.'],
    [4, 'Xử lý tình huống hệ thống đạt 92/100 điểm kiểm định nhưng phát hiện 1 khóa bí mật lộ ở Frontend', 'Báo cáo tổng hợp đạt 92 điểm (mức cao), tuy nhiên mục Quản lý bí mật phát hiện 1 khóa đặc quyền nằm trong mã JS công khai.', 'assessment', 'Nguyên tắc bất di bất dịch của kiểm định bảo mật thực chất.',
      ['Phát ngay Cảnh báo Đỏ Nghiêm trọng (Critical Blocker), đình chỉ nghiệm thu cho đến khi Revoke khóa lộ và chuyển 100% về Backend Vault', 'Tách riêng lỗi Critical Blocker lên đầu báo cáo, tuyệt đối không để điểm trung bình 92/100 che lấp lỗ hổng chí mạng', 'Cấp chứng nhận đạt chuẩn 4 sao ngay vì 92 điểm đã vượt ngưỡng 85', 'Làm tròn điểm lên 95 để bỏ qua cảnh báo'], [0, 1],
      'Kẻ tấn công chỉ cần duy nhất 1 chìa khóa đặc quyền bị lộ để phá vỡ toàn bộ 19 lớp kiểm soát còn lại.', 'Cấu hình hệ thống kiểm định tự động gắn cờ Critical Blocker chặn phát hành khi có lỗi chí mạng.'],
    [4, 'Thiết kế kiến trúc tích hợp AI Tạo đề kiểm tra an toàn, bền vững chi phí cho nền tảng học tập', 'Cần cho phép hàng trăm giáo viên tạo câu hỏi trắc nghiệm bằng AI mà không lộ API Key, không lộ PII và không bị spam hóa đơn.', 'api_sec', 'Kiến trúc tham chiếu bảo mật AI trong giáo dục.',
      ['Xây dựng Supabase Edge Function làm AI Proxy: xác thực JWT vai trò Giáo viên, lọc bỏ PII, giới hạn Quota/Rate Limit, giữ khóa trong Server Secret và lọc JSON đầu ra', 'Kết hợp Server-Side Secret Vault + Per-User Daily Quota + Hard Billing Cap + Output Encoding + bước Giáo viên duyệt câu hỏi (HITL)', 'Để mỗi trình duyệt tự giữ khóa API chung của trường gọi thẳng lên hãng AI', 'Cho phép AI tự động lấy câu trả lời thực thi mã động trực tiếp trên trình duyệt học sinh'], [0, 1],
      'Edge Function AI Proxy bảo vệ tuyệt đối khóa API, kiểm soát chặt ngân sách và đảm bảo chất lượng, an toàn dữ liệu.', 'Theo dõi nhật ký hạn ngạch sử dụng AI hàng ngày và áp dụng trần chi phí cứng.'],
    [4, 'Xây dựng thứ tự ưu tiên khôi phục hệ thống (Dependency Recovery Order) trong kế hoạch BCP/DRP', 'Sau sự cố mất điện diện rộng tại phòng máy chủ, cả AD/DNS, Database, Storage, API và Web Frontend đều đang tắt.', 'backup_dr', 'Các dịch vụ tầng trên sẽ lỗi xác thực/kết nối nếu bật trước dịch vụ nền tảng.',
      ['Khôi phục theo đúng chuỗi phụ thuộc: Hạ tầng Mạng/Firewall → Định danh AD/DNS/KMS → Database & Storage (kiểm tra toàn vẹn) → API/Backend → Web Portal', 'Thực thi SOP khôi phục có kiểm tra sức khỏe (Health Check) từng tầng từ lõi hạ tầng/định danh lên dữ liệu rồi mới mở lưu lượng người dùng', 'Mở cổng Web Frontend đón người dùng vào trước rồi mới bật CSDL sau', 'Bật ngẫu nhiên tất cả cùng lúc không kiểm tra toàn vẹn dữ liệu'], [0, 1],
      'Khôi phục đúng thứ tự phụ thuộc kỹ thuật tránh lỗi treo kết nối dây chuyền và đảm bảo dữ liệu nhất quán trước khi mở dịch vụ.', 'Lưu trữ bản in/bản ngoại tuyến độc lập của SOP khôi phục ngoài hệ thống máy chủ chính.'],
    [4, 'Thiết kế mô hình đồng bộ định danh Hybrid giữa Active Directory nội bộ và nền tảng Đám mây', 'Tổ chức mở rộng dịch vụ lên Cloud nhưng không muốn tạo mật khẩu rời rạc hay để rủi ro đám mây lan ngược về Domain Controller.', 'cloud_sec', 'Bảo vệ ranh giới Tier 0 trong kiến trúc Hybrid.',
      ['Triển khai SSO liên kết (OIDC/SAML) kèm Phishing-resistant MFA, tách riêng hoàn toàn tài khoản Global Admin đám mây (Cloud-only) khỏi Domain Admin nội bộ', 'Áp dụng Zero Trust giữa On-Prem và Cloud, không đồng bộ mã băm của tài khoản Tier 0 AD lên đám mây và hợp nhất log về SIEM', 'Dùng chung 1 tài khoản mật khẩu tĩnh làm cả Domain Admin lẫn Cloud Root', 'Mở cổng LDAP 389 không mã hóa của DC ra thẳng Internet cho Cloud gọi về'], [0, 1],
      'Tách biệt tài khoản quản trị tối cao giữa hai môi trường ngăn chặn hiệu quả tấn công leo thang chéo Cloud ↔ On-Prem.', 'Kiểm toán định kỳ các ứng dụng OAuth/Enterprise Apps được cấp quyền trên IdP.'],
    [4, 'Thiết lập kiến trúc PKI và quản lý vòng đời khóa mật mã (KMS) cho hệ thống doanh nghiệp', 'Hệ thống có 30 dịch vụ microservices, CSDL mã hóa và cổng Web cần quản lý khóa và chứng chỉ không gián đoạn.', 'secret_mgmt', 'Kết hợp Offline Root CA, ACME tự động và Envelope Encryption trong KMS.',
      ['Vận hành PKI 2 tầng (Offline Root CA + Issuing CA), tự động xoay vòng chứng chỉ TLS ngắn hạn qua ACME và dùng Envelope Encryption với Master Key khóa trong KMS/HSM', 'Tách bạch khóa ký JWT, khóa mã hóa dữ liệu (DEK/KEK) và khóa sao lưu trong KMS có nhật ký kiểm toán mọi lệnh giải mã', 'Dùng chung 1 khóa RSA tự ký hạn 20 năm cho tất cả máy chủ và mã hóa CSDL', 'Lưu toàn bộ khóa gốc vào kho Git nội bộ để tiện chia sẻ'], [0, 1],
      'Tự động hóa chứng chỉ ACME kết hợp KMS Envelope Encryption vừa loại bỏ sự cố hết hạn chứng chỉ vừa bảo vệ tuyệt đối khóa gốc.', 'Diễn tập quy trình xoay vòng khóa khẩn cấp (Emergency Key Rotation) định kỳ hàng năm.'],
    [4, 'Tuân thủ quy định pháp luật Việt Nam khi thiết kế hệ thống lưu trữ dữ liệu học sinh dưới 16 tuổi', 'Nền tảng giáo dục xử lý thông tin học sinh THCS/THPT, kết quả học tập và thông tin liên hệ phụ huynh tại Việt Nam.', 'audit', 'Đối chiếu Luật ATTT mạng 86/2015/QH13, Luật An ninh mạng 24/2018/QH14 và Nghị định 13/2023/NĐ-CP.',
      ['Xác minh tuổi & sự đồng ý hợp lệ của cha mẹ/người giám hộ (Điều 20 NĐ 13/2023), phân loại dữ liệu nhạy cảm, mã hóa/RLS chặt và lập hồ sơ đánh giá tác động bảo vệ DLCN', 'Áp dụng phương án bảo vệ HTTT theo cấp độ (NĐ 85/2016) + tối thiểu hóa dữ liệu thu thập + quy trình ứng phó và thông báo vi phạm đúng hạn luật định', 'Công khai danh sách thông tin cá nhân học sinh lên mạng để phụ huynh dễ tìm', 'Chia sẻ dữ liệu học sinh cho đối tác quảng cáo bên ngoài không xin phép'], [0, 1],
      'Dữ liệu trẻ em và dữ liệu học tập được pháp luật bảo vệ đặc biệt nghiêm ngặt về cả căn cứ đồng ý lẫn biện pháp kỹ thuật.', 'Rà soát tuân thủ pháp lý định kỳ cùng bộ phận quản lý nhà trường.'],
    [4, 'Xây dựng kiến trúc bảo mật cụm Kubernetes vận hành dịch vụ API đa phân hệ', 'Các Pod giao diện, API xử lý và bộ nhớ đệm đang chạy chung một cụm Kubernetes mặc định phẳng.', 'cloud_sec', 'Áp dụng mô hình 4C và cô lập mạng/quyền bên trong cụm K8s.',
      ['Tách Namespace theo phân hệ, áp dụng `NetworkPolicy` Default-Deny, khóa K8s RBAC tối thiểu, bật Pod Security `Restricted` và mã hóa kho `etcd` bằng KMS', 'Chạy toàn bộ Container non-root, quét Image trong CI, gắn Secret từ Vault bên ngoài và hạn chế truy cập K8s API Server', 'Gán quyền `cluster-admin` cho mọi ServiceAccount của ứng dụng', 'Mở công khai cổng K8s API Server và `etcd` không xác thực'], [0, 1],
      'NetworkPolicy Default-Deny kết hợp Pod Security Restricted và mã hóa etcd khóa chặt khả năng di chuyển ngang trong cụm.', 'Kiểm toán cấu hình cụm bằng CIS Kubernetes Benchmark định kỳ.'],
    [4, 'Thiết kế hệ thống Kiểm toán & SIEM chống sửa đổi dấu vết ngay cả khi máy chủ thành viên bị chiếm quyền', 'Cần đảm bảo nếu kẻ tấn công chiếm được quyền root trên Web Server thì cũng không thể xóa nhật ký quá khứ để phi tang.', 'audit', 'Tách biệt hoàn toàn quyền ghi nhật ký và quyền quản trị kho nhật ký.',
      ['Đẩy log thời gian thực (Streaming) sang máy chủ SIEM/Log Vault độc lập chỉ cho phép ghi nối tiếp (Append-Only / WORM) với hệ thống định danh tách rời', 'Đồng bộ NTP chuẩn, ký/băm chuỗi khối nhật ký theo lô, vệ sinh PII/Secret khỏi log và phân tách nhiệm vụ (SoD) đội kiểm toán', 'Lưu tệp log ngay tại `/tmp/web.log` trên chính máy chủ Web đó', 'Cấp quyền xóa chỉ mục SIEM cho tài khoản chạy dịch vụ Web'], [0, 1],
      'Chuyển tiếp tức thời sang kho Append-Only/WORM độc lập đảm bảo bằng chứng điều tra trước thời điểm xâm nhập luôn nguyên vẹn.', 'Cảnh báo mức High ngay lập tức nếu một máy chủ ngừng gửi luồng log quá 3 phút.'],
    [4, 'Tổng kiểm định và xây dựng Lộ trình nâng cấp bảo mật theo khung NIST CSF 2.0 & ISO/IEC 27001:2022', 'Tổ chức cần lộ trình nâng cấp bài bản từ mức bảo mật sơ khai (48/100 điểm) lên chuẩn Xuất sắc 5 Sao (≥ 95/100 điểm).', 'assessment', 'Ưu tiên xử lý lỗ hổng chí mạng (IG1 / Critical Blockers) trước, sau đó hoàn thiện chiều sâu 6 chức năng CSF 2.0.',
      ['Giai đoạn 1: Xử lý 100% Critical Blockers & CIS IG1 (Thu hồi khóa lộ, bật RLS, MFA Admin, Backup 3-2-1 WORM) → Giai đoạn 2: Hardening OS/DB/API & DevSecOps → Giai đoạn 3: SIEM, Diễn tập DR & Kiểm toán ISMS liên tục', 'Đánh giá Current vs Target Profile trên 6 chức năng NIST CSF 2.0 (`Govern–Identify–Protect–Detect–Respond–Recover`) và lập Tuyên bố áp dụng SoA kèm đo điểm kiểm định định kỳ', 'Mua thiết bị đắt tiền nhất nhưng giữ nguyên khóa lộ ở Frontend và không bật MFA', 'Chỉ viết văn bản chính sách trên giấy mà không triển khai cấu hình kỹ thuật'], [0, 1],
      'Lộ trình theo mức độ ưu tiên rủi ro giúp triệt tiêu nhanh nhất các nguy cơ chí mạng và xây dựng năng lực bảo mật bền vững.', 'Duy trì chu trình đánh giá – khắc phục – diễn tập liên tục hàng quý.']
  ];

  const ISS_CHALLENGES = CHALLENGE_SEEDS.map((s, i) => ({
    id: `iss-ch-${String(i + 1).padStart(2, '0')}`,
    levelIndex: s[0] + 1,
    levelName: CHALLENGE_LEVELS[s[0]],
    title: s[1],
    scenario: s[2],
    objective: `Phân tích điểm yếu cấu hình trong tình huống "${s[1]}" và lựa chọn phương án khắc phục tuân thủ đúng nguyên tắc bảo mật hệ thống.`,
    mockData: `Môi trường giả lập: corp.secure-sys.example / smart-school.example • Phân hệ: ${s[3]}`,
    labTool: s[3],
    hint: s[4],
    criteria: 'Loại bỏ triệt để lỗ hổng cấu hình, tuân thủ Đặc quyền tối thiểu (Least Privilege) và không phát sinh cảnh báo Critical Blocker.',
    points: (s[0] + 1) * 10,
    options: s[5],
    validIndices: s[6],
    explanation: s[7],
    prevention: s[8]
  }));

  // ---- 50 INCIDENT RESPONSE SCENARIOS (15 Live Fault-Injection on IssLabState + 35 Structured Drills = 50) ----
  const LIVE_INCIDENTS = [
    {
      id: 'iss-ir-01', live: true, severity: 'Critical', module: 'supabase_sec',
      title: 'Khóa đặc quyền `service_role` bị cấu hình nhầm ở phía Frontend',
      summary: 'Hệ thống kiểm định báo động đỏ: cờ `serviceRoleInFrontend = true` làm vô hiệu hóa toàn bộ RLS trên Data API giả lập.',
      applyFault: st => { st.supabaseSec.serviceRoleInFrontend = true; },
      verifyFix: (st, api) => !st.supabaseSec.serviceRoleInFrontend && api.evaluateSupabaseSecurityOn(st).criticals.length === 0,
      quickFix: st => { st.supabaseSec.serviceRoleInFrontend = false; st.supabaseSec.keyRotationCount += 1; }
    },
    {
      id: 'iss-ir-02', live: true, severity: 'Critical', module: 'supabase_sec',
      title: 'Bảng `public.student_grades` bị tắt Row Level Security (RLS)',
      summary: 'Sau một đợt cập nhật cấu trúc bảng thử nghiệm, RLS trên bảng điểm bị tắt khiến dữ liệu phơi bày qua Data API.',
      applyFault: st => { const t = st.supabaseSec.tables.find(x => x.name === 'student_grades'); if (t) t.rlsEnabled = false; },
      verifyFix: st => { const t = st.supabaseSec.tables.find(x => x.name === 'student_grades'); return !!(t && t.rlsEnabled); },
      quickFix: st => { const t = st.supabaseSec.tables.find(x => x.name === 'student_grades'); if (t) t.rlsEnabled = true; }
    },
    {
      id: 'iss-ir-03', live: true, severity: 'Critical', module: 'iam',
      title: 'Tài khoản Quản trị viên `sys.admin01` bị tắt MFA và Học sinh bị gán nhầm quyền sửa điểm',
      summary: 'Kiểm toán IAM phát hiện tài khoản Admin mất bảo vệ MFA và tài khoản Học sinh có quyền `grade:write_class`.',
      applyFault: st => {
        const adm = st.iam.users.find(u => u.role === 'Admin'); if (adm) adm.mfa = false;
        const hs = st.iam.users.find(u => u.role === 'Student'); if (hs) hs.extraPrivs = ['grade:write_class'];
      },
      verifyFix: st => st.iam.users.filter(u => u.role === 'Admin').every(u => u.mfa) && st.iam.users.filter(u => u.role === 'Student').every(u => !(u.extraPrivs || []).includes('grade:write_class')),
      quickFix: st => {
        st.iam.users.forEach(u => { if (u.role === 'Admin') u.mfa = true; if (u.role === 'Student') u.extraPrivs = []; });
      }
    },
    {
      id: 'iss-ir-04', live: true, severity: 'High', module: 'iam',
      title: 'Tài khoản nhân viên đã nghỉ việc (`nv.cu_nghiviec`, 120 ngày) bị kích hoạt lại trái phép',
      summary: 'Phát hiện tài khoản không còn sử dụng (`lastLoginDays = 120`) đang ở trạng thái `active = true`.',
      applyFault: st => { const old = st.iam.users.find(u => u.lastLoginDays > 90); if (old) old.active = true; },
      verifyFix: st => st.iam.users.filter(u => u.lastLoginDays > 90).every(u => !u.active),
      quickFix: st => { st.iam.users.forEach(u => { if (u.lastLoginDays > 90) u.active = false; }); }
    },
    {
      id: 'iss-ir-05', live: true, severity: 'High', module: 'hardening',
      title: 'Máy chủ Windows Server 2025 tắt Firewall, tắt mã hóa ổ đĩa và bật lại giao thức SMBv1',
      summary: 'Điểm Hardening của Windows Server 2025 tụt mạnh do cấu hình lệch chuẩn Security Baseline.',
      applyFault: st => {
        const p = st.hardening.profiles['Windows Server 2025'];
        p.firewallEnabled = false; p.diskEncrypted = false; p.smb1Disabled = false;
      },
      verifyFix: st => {
        const p = st.hardening.profiles['Windows Server 2025'];
        return !!(p.firewallEnabled && p.diskEncrypted && p.smb1Disabled);
      },
      quickFix: st => {
        const p = st.hardening.profiles['Windows Server 2025'];
        p.firewallEnabled = true; p.diskEncrypted = true; p.smb1Disabled = true;
      }
    },
    {
      id: 'iss-ir-06', live: true, severity: 'Critical', module: 'ad_sec',
      title: 'Domain Controller bị tắt GPO phân tầng Tier 0 và tắt Windows LAPS',
      summary: 'Môi trường Active Directory mất chốt chặn đăng nhập xuôi tầng và mất cơ chế xoay mật khẩu Local Admin.',
      applyFault: st => { st.adSec.tierIsolationGpo = false; st.adSec.lapsEnabled = false; },
      verifyFix: st => !!(st.adSec.tierIsolationGpo && st.adSec.lapsEnabled),
      quickFix: st => { st.adSec.tierIsolationGpo = true; st.adSec.lapsEnabled = true; }
    },
    {
      id: 'iss-ir-07', live: true, severity: 'High', module: 'file_sec',
      title: 'Tệp bảng điểm `Confidential` bị mở quyền `Everyone Read` và hệ thống DLP bị tắt',
      summary: 'Tệp nhạy cảm trên File Server bị chia sẻ quá rộng đồng thời chốt chặn DLP Prevent đang bị vô hiệu hóa.',
      applyFault: st => {
        st.fileSec.dlpPreventActive = false;
        const f = st.fileSec.files.find(x => x.classification === 'Confidential');
        if (f) { f.ntfsEveryoneRead = true; f.linuxMode = '0644'; }
      },
      verifyFix: st => {
        const f = st.fileSec.files.find(x => x.classification === 'Confidential');
        return !!(st.fileSec.dlpPreventActive && f && !f.ntfsEveryoneRead && f.linuxMode === '0640');
      },
      quickFix: st => {
        st.fileSec.dlpPreventActive = true;
        const f = st.fileSec.files.find(x => x.classification === 'Confidential');
        if (f) { f.ntfsEveryoneRead = false; f.linuxMode = '0640'; }
      }
    },
    {
      id: 'iss-ir-08', live: true, severity: 'Critical', module: 'db_sec',
      title: 'Tài khoản CSDL ứng dụng `app_web_svc` bị cấp quyền `DROP` và tắt yêu cầu kết nối TLS',
      summary: 'Kiểm toán Database phát hiện tài khoản ứng dụng vi phạm Đặc quyền tối thiểu và cho phép kết nối không mã hóa.',
      applyFault: st => {
        st.dbSec.tlsRequired = false;
        const a = st.dbSec.accounts.find(x => x.name === 'app_web_svc');
        if (a && !a.privileges.includes('DROP')) a.privileges.push('DROP');
      },
      verifyFix: st => {
        const a = st.dbSec.accounts.find(x => x.name === 'app_web_svc');
        return !!(st.dbSec.tlsRequired && a && !a.privileges.includes('DROP'));
      },
      quickFix: st => {
        st.dbSec.tlsRequired = true;
        const a = st.dbSec.accounts.find(x => x.name === 'app_web_svc');
        if (a) a.privileges = ['SELECT', 'INSERT', 'UPDATE'];
      }
    },
    {
      id: 'iss-ir-09', live: true, severity: 'Critical', module: 'api_sec',
      title: 'REST API tắt xác minh chữ ký JWT, tắt kiểm tra BOLA và nâng TTL Token lên 720 phút',
      summary: 'Cấu hình API bị nới lỏng nguy hiểm cho phép giả mạo Token và truy cập chéo bản ghi người dùng khác.',
      applyFault: st => { st.apiSec.verifyJwtSignature = false; st.apiSec.bolaOwnershipCheck = false; st.apiSec.accessTokenTtlMin = 720; },
      verifyFix: st => !!(st.apiSec.verifyJwtSignature && st.apiSec.bolaOwnershipCheck && st.apiSec.accessTokenTtlMin <= 30),
      quickFix: st => { st.apiSec.verifyJwtSignature = true; st.apiSec.bolaOwnershipCheck = true; st.apiSec.accessTokenTtlMin = 15; }
    },
    {
      id: 'iss-ir-10', live: true, severity: 'Critical', module: 'secret_mgmt',
      title: 'Biến môi trường Frontend chứa khóa bí mật và `.gitignore` bỏ sót tệp `.env`',
      summary: 'Quét Secret Management phát hiện cờ `noFrontendSecretEnv = false` và `gitignoreHasEnv = false`.',
      applyFault: st => { st.secretMgmt.noFrontendSecretEnv = false; st.secretMgmt.gitignoreHasEnv = false; },
      verifyFix: st => !!(st.secretMgmt.noFrontendSecretEnv && st.secretMgmt.gitignoreHasEnv),
      quickFix: st => { st.secretMgmt.noFrontendSecretEnv = true; st.secretMgmt.gitignoreHasEnv = true; }
    },
    {
      id: 'iss-ir-11', live: true, severity: 'High', module: 'web_sec',
      title: 'Ứng dụng Web tắt Prepared Statements, tắt CSP và tắt bảo vệ Cookie HttpOnly/SameSite',
      summary: 'Ứng dụng giả lập phơi bày nguy cơ SQL Injection, XSS và đánh cắp Cookie phiên.',
      applyFault: st => { st.webSec.parameterizedSql = false; st.webSec.cspStrict = false; st.webSec.cookieHttpOnlySecureSameSite = false; },
      verifyFix: st => !!(st.webSec.parameterizedSql && st.webSec.cspStrict && st.webSec.cookieHttpOnlySecureSameSite),
      quickFix: st => { st.webSec.parameterizedSql = true; st.webSec.cspStrict = true; st.webSec.cookieHttpOnlySecureSameSite = true; }
    },
    {
      id: 'iss-ir-12', live: true, severity: 'Critical', module: 'cloud_sec',
      title: 'Cloud Storage bị tắt Block Public Access và Firewall đám mây tắt Default-Deny Inbound',
      summary: 'CSPM cảnh báo kho lưu trữ đám mây bị mở công khai và tường lửa biên mở rộng chiều vào.',
      applyFault: st => { st.cloudSec.storageBlockPublicAccess = false; st.cloudSec.firewallDefaultDenyInbound = false; },
      verifyFix: st => !!(st.cloudSec.storageBlockPublicAccess && st.cloudSec.firewallDefaultDenyInbound),
      quickFix: st => { st.cloudSec.storageBlockPublicAccess = true; st.cloudSec.firewallDefaultDenyInbound = true; }
    },
    {
      id: 'iss-ir-13', live: true, severity: 'High', module: 'devsecops',
      title: 'Đường ống CI/CD bỏ qua cổng Secret Scanning, SCA và cổng Phê duyệt triển khai',
      summary: 'Pipeline DevSecOps mất 3 chốt chặn quan trọng trước khi đưa bản dựng lên môi trường vận hành.',
      applyFault: st => { st.devsecops.s3SecretScanning = false; st.devsecops.s4DependencyScaSbom = false; st.devsecops.s7ManualApprovalGate = false; },
      verifyFix: st => !!(st.devsecops.s3SecretScanning && st.devsecops.s4DependencyScaSbom && st.devsecops.s7ManualApprovalGate),
      quickFix: st => { st.devsecops.s3SecretScanning = true; st.devsecops.s4DependencyScaSbom = true; st.devsecops.s7ManualApprovalGate = true; }
    },
    {
      id: 'iss-ir-14', live: true, severity: 'Critical', module: 'backup_dr',
      title: 'Kho sao lưu bị tắt khóa bất biến Immutable WORM và xảy ra tình huống mất dữ liệu mẫu',
      summary: 'Cần bật lại chế độ Immutable WORM, chuẩn 3-2-1 và thực hiện khôi phục sạch từ bản sao lưu.',
      applyFault: st => { st.backupDr.immutableWormLock = false; st.backupDr.dataLossSimulated = true; },
      verifyFix: st => !!(st.backupDr.immutableWormLock && !st.backupDr.dataLossSimulated),
      quickFix: st => { st.backupDr.immutableWormLock = true; st.backupDr.dataLossSimulated = false; }
    },
    {
      id: 'iss-ir-15', live: true, severity: 'Critical', module: 'edu_platform',
      title: 'Mô hình Secure Education Platform cho phép Học sinh sửa điểm và gọi AI không qua Proxy',
      summary: 'Hai chốt kiểm soát trọng yếu trong dự án Nền tảng Giáo dục bị tắt cần khắc phục ngay.',
      applyFault: st => { st.eduPlatform.gradeModifyLockedForStudent = false; st.eduPlatform.aiProxyQuotaAndFilter = false; },
      verifyFix: st => !!(st.eduPlatform.gradeModifyLockedForStudent && st.eduPlatform.aiProxyQuotaAndFilter),
      quickFix: st => { st.eduPlatform.gradeModifyLockedForStudent = true; st.eduPlatform.aiProxyQuotaAndFilter = true; }
    }
  ];

  const DRILL_CATEGORIES = [
    'Sai lệch phân quyền IAM / RBAC', 'Cấu hình hệ điều hành chưa hardening', 'Rủi ro lộ khóa bí mật trong mã nguồn',
    'Bảng CSDL / RLS cấu hình quá rộng', 'Cảnh báo truy cập API bất thường', 'Vi phạm chính sách DLP & dữ liệu cá nhân',
    'Sự cố chứng chỉ số TLS / PKI', 'Cấu hình Cloud Storage & Firewall sai', 'Cảnh báo thư viện phụ thuộc SCA trong CI/CD', 'Diễn tập phục hồi thảm họa RPO / RTO'
  ];

  const ISS_INCIDENTS = [...LIVE_INCIDENTS];
  for (let i = 16; i <= 50; i++) {
    const cat = DRILL_CATEGORIES[(i - 16) % DRILL_CATEGORIES.length];
    ISS_INCIDENTS.push({
      id: `iss-ir-${String(i).padStart(2, '0')}`,
      live: false,
      severity: i % 3 === 0 ? 'Critical' : 'High',
      module: 'audit',
      category: cat,
      title: `Tình huống ứng phó #${i}: Xử lý cảnh báo ${cat}`,
      summary: `Hệ thống giám sát tập trung ghi nhận cảnh báo liên quan đến "${cat}" trên môi trường giả lập. Thực hiện quy trình 8 bước chuẩn NIST SP 800-61 để cô lập, khắc phục nguyên nhân gốc và xác minh an toàn.`,
      steps: [
        '1. Tiếp nhận & Xác minh cảnh báo trên Security Dashboard / SIEM',
        '2. Đánh giá phạm vi ảnh hưởng tới Tính Bí mật – Toàn vẹn – Sẵn sàng',
        '3. Cô lập tài khoản, khóa phiên hoặc phân đoạn mạng liên quan',
        '4. Bảo toàn nhật ký kiểm toán và mã băm SHA-256 chứng cứ',
        '5. Thu hồi & Xoay vòng mọi khóa/token/quyền nghi ngờ bị lộ',
        '6. Áp dụng cấu hình Hardening / Least Privilege khắc phục tận gốc',
        '7. Khôi phục dữ liệu sạch từ bản sao lưu 3-2-1 Immutable nếu cần',
        '8. Kiểm định lại trên Security Assessment Center & xuất báo cáo'
      ]
    });
  }

  // ---- 300 PRACTICE EXERCISES (3 per lesson × 100 lessons = 300) ----
  function getIssPracticeExercises() {
    const chs = [
      ...(global.ISS_CHAPTERS_P1 || []),
      ...(global.ISS_CHAPTERS_P2 || []),
      ...(global.ISS_CHAPTERS_P3 || []),
      ...(global.ISS_CHAPTERS_P4 || []),
      ...(global.ISS_CHAPTERS_P5 || [])
    ];
    const out = [];
    if (chs.length === 25) {
      chs.forEach(ch => ch.lessons.forEach(l => {
        const mod = l.labModule || 'dashboard';
        out.push(
          { id: `iex-${l.id}-1`, lessonId: l.id, level: 'Cơ bản', module: mod, title: `[Cơ bản] ${l.title}`, task: (l.practiceBasic && l.practiceBasic.task) || `Thực hành nhận diện cấu hình chuẩn của ${l.title}.` },
          { id: `iex-${l.id}-2`, lessonId: l.id, level: 'Cấu hình Bảo mật', module: mod, title: `[Hardening] ${l.title}`, task: (l.hardeningGuide && l.hardeningGuide[1]) || `Áp dụng hướng dẫn cấu hình bảo mật cho ${l.title}.` },
          { id: `iex-${l.id}-3`, lessonId: l.id, level: 'Nâng cao & Kiểm định', module: mod, title: `[Kiểm định] ${l.title}`, task: (l.practiceAdvanced && l.practiceAdvanced.task) || l.incidentCase }
        );
      }));
    } else {
      for (let i = 1; i <= 100; i++) {
        out.push(
          { id: `iex-${i}-1`, lessonId: i, level: 'Cơ bản', module: 'dashboard', title: `Bài tập Cơ bản #${i}`, task: `Thực hành nội dung Bài ${i} trên System Security Lab.` },
          { id: `iex-${i}-2`, lessonId: i, level: 'Cấu hình Bảo mật', module: 'hardening', title: `Bài tập Hardening #${i}`, task: `Tăng cường cấu hình bảo mật Bài ${i} và đối chiếu Trước – Sau.` },
          { id: `iex-${i}-3`, lessonId: i, level: 'Nâng cao & Kiểm định', module: 'audit', title: `Bài tập Kiểm định #${i}`, task: `Rà soát bảng kiểm tra bảo mật và xử lý tình huống Bài ${i}.` }
        );
      }
    }
    return out;
  }

  // ---- 19 PROJECTS (15 Practical Projects + 4 Final Synthesis Capstone Projects) ----
  const ISS_PROJECTS = [
    { id: 'iprj-01', type: 'Dự án thực hành', module: 'dashboard', title: 'Dự án 1: Kiểm kê Tài sản Thông tin & Xác định Ranh giới Tin cậy', goal: 'Phân loại danh mục 5 nhóm tài sản cốt lõi, chỉ định Asset Owner và sơ đồ hóa Trust Boundaries.' },
    { id: 'iprj-02', type: 'Dự án thực hành', module: 'risk', title: 'Dự án 2: Đánh giá Rủi ro Ma trận 5×5 & Lập Kế hoạch Xử lý Rủi ro', goal: 'Định lượng Inherent Risk, lựa chọn kiểm soát giảm thiểu và đưa Residual Risk về ngưỡng an toàn.' },
    { id: 'iprj-03', type: 'Dự án thực hành', module: 'iam', title: 'Dự án 3: Thiết kế Hệ thống IAM, RBAC, ABAC & Vòng đời JML', goal: 'Chuẩn hóa vai trò Admin/Giáo viên/Học sinh, bật MFA, khóa tài khoản nghỉ việc và duyệt cấp quyền tạm thời.' },
    { id: 'iprj-04', type: 'Dự án thực hành', module: 'hardening', title: 'Dự án 4: Hardening Đa Hệ điều hành (Windows 11, Windows Server 2025 & Linux)', goal: 'Tắt dịch vụ thừa, bật Firewall, mã hóa BitLocker/LUKS, khóa SSH/SMBv1 và đạt 100/100 điểm Baseline.' },
    { id: 'iprj-05', type: 'Dự án thực hành', module: 'ad_sec', title: 'Dự án 5: Bảo mật Active Directory Tier 0/1/2, Windows LAPS & gMSA', goal: 'Cô lập Domain Controller, thu gọn nhóm Domain Admins và bật GPO chặn đăng nhập xuôi tầng.' },
    { id: 'iprj-06', type: 'Dự án thực hành', module: 'file_sec', title: 'Dự án 6: Phân quyền Tập tin NTFS/Linux, Kiểm tra SHA-256 & Chính sách DLP', goal: 'Khóa quyền tệp Confidential/Restricted, tắt kế thừa Everyone và kích hoạt DLP chặn rò rỉ dữ liệu.' },
    { id: 'iprj-07', type: 'Dự án thực hành', module: 'db_sec', title: 'Dự án 7: Bảo mật Cơ sở dữ liệu MySQL & PostgreSQL Đặc quyền Tối thiểu', goal: 'Tách tài khoản ứng dụng khỏi Superuser, bắt buộc kết nối TLS, bật TDE và ghi nhật ký DDL.' },
    { id: 'iprj-08', type: 'Dự án thực hành', module: 'supabase_sec', title: 'Dự án 8: Triển khai Chuyên sâu Supabase RLS, Data API & Storage Security', goal: 'Bật RLS (USING + WITH CHECK) trên toàn bộ bảng, kiểm chứng ma trận 3 vai trò và bảo vệ khóa service_role.' },
    { id: 'iprj-09', type: 'Dự án thực hành', module: 'api_sec', title: 'Dự án 9: Gia cố REST API, Xác thực JWT Ngắn hạn, Rate Limiting & Chống BOLA', goal: 'Ngăn chặn truy cập chéo bản ghi, đặt TTL Token 15 phút kèm danh sách thu hồi và giới hạn tần suất gọi.' },
    { id: 'iprj-10', type: 'Dự án thực hành', module: 'secret_mgmt', title: 'Dự án 10: Quản trị Vòng đời Bí mật, .gitignore & Xử lý Sự cố Lộ Khóa Git', goal: 'Loại bỏ khóa cứng khỏi Frontend/Git, chuyển 100% sang Backend Secret Manager và diễn tập Revoke & Rotate.' },
    { id: 'iprj-11', type: 'Dự án thực hành', module: 'web_sec', title: 'Dự án 11: Phòng thủ Ứng dụng Web chống SQLi, XSS, CSRF & Gia cố Cookie/CSP', goal: 'Đối chiếu mã nguồn an toàn (Prepared Statements + Output Encoding) và bật đủ cờ bảo vệ phiên đăng nhập.' },
    { id: 'iprj-12', type: 'Dự án thực hành', module: 'cloud_sec', title: 'Dự án 12: Bảo mật Hạ tầng Đám mây, Block Public Storage & Cảnh báo Chi phí', goal: 'Khóa Public Bucket, áp dụng IAM không dùng dấu `*`, bật Control Plane Log và đặt trần cảnh báo ngân sách.' },
    { id: 'iprj-13', type: 'Dự án thực hành', module: 'devsecops', title: 'Dự án 13: Xây dựng Đường ống DevSecOps 9 Giai đoạn (SAST, SCA, SBOM, OIDC)', goal: 'Kích hoạt đủ 9 cổng kiểm soát bảo mật tự động từ lúc viết mã đến phê duyệt triển khai và giám sát.' },
    { id: 'iprj-14', type: 'Dự án thực hành', module: 'backup_dr', title: 'Dự án 14: Thiết kế Chiến lược Sao lưu 3-2-1 Immutable WORM & Diễn tập RPO/RTO', goal: 'Bảo vệ bản sao lưu trước Ransomware, tính toán dung lượng lưu trữ và thực hành khôi phục dữ liệu sạch.' },
    { id: 'iprj-15', type: 'Dự án thực hành', module: 'audit', title: 'Dự án 15: Kiểm toán Toàn diện 13 Phân hệ & Bảo vệ Dữ liệu Cá nhân / Hệ thống AI', goal: 'Rà soát tuân thủ Nghị định 13/2023/NĐ-CP, bảo vệ cổng AI qua Backend Proxy và lập biên bản kiểm toán.' },
    { id: 'icap-01', type: 'Dự án tổng hợp cuối khóa (Capstone)', module: 'edu_platform', title: 'Capstone 1: Secure Education Platform — Bảo mật Toàn diện Nền tảng Học tập Trực tuyến', goal: 'Cấu hình trọn vẹn 14 chốt kiểm soát cho 10 phân hệ & 3 vai trò (Admin/Giáo viên/Học sinh), đạt 100/100 điểm và xuất báo cáo kiểm định.' },
    { id: 'icap-02', type: 'Dự án tổng hợp cuối khóa (Capstone)', module: 'smart_school', title: 'Capstone 2: Secure Smart School — Thiết kế Hệ thống Thông tin Trường học An toàn', goal: 'Bảo vệ đồng bộ 14 phòng ban & máy chủ trường học giả lập (smart-school.example), phân vùng VLAN/DMZ, bảo vệ điểm số & PII học sinh.' },
    { id: 'icap-03', type: 'Dự án tổng hợp cuối khóa (Capstone)', module: 'cloud_sec', title: 'Capstone 3: Kiến trúc Bảo mật Hệ thống Thông tin Doanh nghiệp Lai (Hybrid Zero Trust)', goal: 'Đồng bộ bảo mật On-Premises AD Tier 0, Cloud VPC/Storage, DevSecOps CI/CD, Secret Vault, SIEM và DR đa vùng.' },
    { id: 'icap-04', type: 'Dự án tổng hợp cuối khóa (Capstone)', module: 'assessment', title: 'Capstone 4: Tổng Kiểm định Bảo mật 100 Điểm (20 Tiêu chí) & Xử lý 15 Sự cố Trực tiếp', goal: 'Khắc phục 100% lỗi tiêm thực tế, đạt xếp hạng 5 Sao Xuất sắc (95–100đ) với 0 Critical Blocker và xuất hồ sơ nghiệm thu.' }
  ];

  // ---- XII. STATE-BASED PURE-JS AUTO-GRADER (8 Security Posture Dimensions, ZERO AI API) ----
  function gradeSystemSecurityState(state, stateApi) {
    const api = stateApi || global.IssLabState;
    const st = state || api.getState();
    const sbEval = api.evaluateSupabaseSecurityOn(st);
    const hardEval = api.evaluateHardeningOsOn(st, st.hardening.selectedOs);
    const asmt = api.evaluateAssessment100On(st);

    const dimensions = [
      {
        id: 'd1',
        question: '1. Quyền truy cập có đúng không?',
        passed: sbEval.criticals.length === 0 && st.eduPlatform.gradeModifyLockedForStudent && st.apiSec.bolaOwnershipCheck,
        detail: 'Kiểm tra ma trận phân quyền Học sinh / Giáo viên / Admin, khóa sửa điểm trái phép và chống BOLA.'
      },
      {
        id: 'd2',
        question: '2. Chính sách bảo mật có hợp lệ không?',
        passed: st.adSec.passwordPolicyMinLen >= 12 && hardEval.afterScore >= 85 && st.webSec.cspStrict,
        detail: 'Kiểm tra chính sách mật khẩu ≥ 12 ký tự, OS Security Baseline và chính sách trình duyệt CSP/Cookie.'
      },
      {
        id: 'd3',
        question: '3. Dữ liệu đã được bảo vệ chưa?',
        passed: st.dbSec.tdeEncrypted && st.dbSec.tlsRequired && st.fileSec.dlpPreventActive && st.cloudSec.storageBlockPublicAccess,
        detail: 'Kiểm tra mã hóa At-Rest (TDE/KMS), In-Transit (TLS), DLP Prevent và khóa Public Cloud Storage.'
      },
      {
        id: 'd4',
        question: '4. Cấu hình có tuân thủ nguyên tắc Đặc quyền tối thiểu không?',
        passed: !st.dbSec.accounts.some(a => a.isApp && a.privileges.includes('DROP')) && st.cloudSec.iamLeastPrivilegeNoWildcard && st.supabaseSec.anonWriteRevoked,
        detail: 'Kiểm tra tài khoản DB ứng dụng không giữ quyền DROP, Cloud IAM không dùng wildcard `*` và đã REVOKE quyền thừa của `anon`.'
      },
      {
        id: 'd5',
        question: '5. Tài khoản đặc quyền đã được bảo vệ chưa?',
        passed: st.iam.users.filter(u => u.role === 'Admin' && u.active).every(u => u.mfa) && st.adSec.tierIsolationGpo && st.adSec.lapsEnabled,
        detail: 'Kiểm tra 100% Admin bật MFA, phân tầng Active Directory Tier 0 GPO và Windows LAPS.'
      },
      {
        id: 'd6',
        question: '6. Rủi ro và thông tin bí mật đã được xử lý phù hợp chưa?',
        passed: !st.supabaseSec.serviceRoleInFrontend && st.secretMgmt.noFrontendSecretEnv && st.riskMgmt.risks.every(r => r.mitigated),
        detail: 'Kiểm tra không lộ khóa bí mật/service_role ở Frontend và toàn bộ mục rủi ro đã có kiểm soát giảm thiểu.'
      },
      {
        id: 'd7',
        question: '7. Hệ thống sao lưu có đáp ứng yêu cầu không?',
        passed: st.backupDr.rule321Compliant && st.backupDr.immutableWormLock && st.backupDr.restoreDrillVerified && !st.backupDr.dataLossSimulated,
        detail: 'Kiểm tra sao lưu 3-2-1, lưu trữ bất biến Immutable WORM và đã xác minh diễn tập khôi phục.'
      },
      {
        id: 'd8',
        question: '8. Các biện pháp kiểm soát giám sát & DevSecOps có hoạt động không?',
        passed: st.dbSec.auditDdlEnabled && st.cloudSec.controlPlaneAuditLog && Object.values(st.devsecops).filter(Boolean).length >= 8,
        detail: 'Kiểm tra nhật ký kiểm toán CSDL/Cloud đang hoạt động và các cổng bảo mật CI/CD được kích hoạt.'
      }
    ];

    const passedCount = dimensions.filter(d => d.passed).length;
    return {
      allPassed: passedCount === dimensions.length && !asmt.hasCriticalBlocker,
      passedCount,
      totalDimensions: dimensions.length,
      assessmentScore: asmt.total,
      rankLabel: asmt.rankLabel,
      hasCriticalBlocker: asmt.hasCriticalBlocker,
      dimensions
    };
  }

  global.CHALLENGE_LEVELS = CHALLENGE_LEVELS;
  global.ISS_CHALLENGES = ISS_CHALLENGES;
  global.ISS_INCIDENTS = ISS_INCIDENTS;
  global.getIssPracticeExercises = getIssPracticeExercises;
  global.ISS_PROJECTS = ISS_PROJECTS;
  global.gradeSystemSecurityState = gradeSystemSecurityState;
})(typeof window !== 'undefined' ? window : globalThis);
