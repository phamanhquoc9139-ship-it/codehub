// CodeHub Windows Server Curriculum - Part 1 (Chapters 1-5, Lessons 1-20, 200 MCQs + 5 Chapter Tests)
window.WS_CHAPTERS_P1 = [
  {
    "id": 1,
    "title": "Chương 1. Tổng quan về quản trị hệ thống",
    "desc": "Nghề quản trị hệ thống (SysAdmin), kiến trúc Client–Server, các phiên bản Windows Server 2019/2022/2025 và thiết kế hạ tầng mạng doanh nghiệp.",
    "lessons": [
      {
        "id": 1,
        "title": "Bài 1. Giới thiệu nghề quản trị hệ thống",
        "simId": "ws-sim-client-server",
        "labModule": "dashboard",
        "objectives": [
          "Hiểu rõ vai trò, nhiệm vụ hàng ngày và năng lực cốt lõi của chuyên viên quản trị hệ thống (System Administrator – SysAdmin).",
          "Phân biệt công việc giữa Helpdesk/IT Support, System Administrator, Network Engineer và Cloud/DevOps Engineer.",
          "Nắm được tiêu chuẩn đạo đức nghề nghiệp, bảo mật thông tin và lộ trình phát triển nghề quản trị hệ thống."
        ],
        "coreTheory": [
          "Quản trị hệ thống (System Administration) là công việc thiết kế, cài đặt, cấu hình, vận hành, giám sát, bảo mật và khắc phục sự cố cho toàn bộ hạ tầng máy chủ, dịch vụ mạng và máy trạm trong trường học hoặc doanh nghiệp nhằm đảm bảo hệ thống hoạt động liên tục 24/7 với hiệu năng cao nhất.",
          "Bốn trụ cột công việc cốt lõi của một SysAdmin hiện đại: (1) Quản trị danh tính & truy cập (Active Directory, GPO); (2) Vận hành dịch vụ hạ tầng (DNS, DHCP, File Server, IIS, Hyper-V); (3) Tự động hóa tác vụ lặp lại bằng PowerShell; (4) Đảm bảo tính sẵn sàng cao, sao lưu 3-2-1 và ứng phó sự cố an toàn thông tin.",
          "Người quản trị hệ thống nắm giữ quyền truy cập cấp cao nhất trong tổ chức, do đó bắt buộc phải tuân thủ nghiêm ngặt Nguyên tắc Đặc quyền Tối thiểu (Least Privilege), ghi nhật ký thay đổi (Change Management) và bảo vệ quyền riêng tư dữ liệu người dùng."
        ],
        "versionDiff": "Trên Windows Server 2022 và 2025, vai trò SysAdmin dịch chuyển mạnh từ thao tác thủ công GUI sang quản trị tập trung bằng Windows Admin Center, PowerShell 5.1/7 và tích hợp quản trị lai (Azure Arc).",
        "glossary": [
          {
            "en": "System Administrator (SysAdmin)",
            "vi": "Chuyên viên quản trị hệ thống máy chủ và hạ tầng CNTT"
          },
          {
            "en": "SLA (Service Level Agreement)",
            "vi": "Cam kết mức độ sẵn sàng dịch vụ (ví dụ 99.9% uptime)"
          },
          {
            "en": "Change Management",
            "vi": "Quy trình quản lý thay đổi có phê duyệt và kế hoạch hoàn tác"
          },
          {
            "en": "IT Infrastructure",
            "vi": "Hạ tầng CNTT gồm phần cứng máy chủ, mạng, lưu trữ và phần mềm hệ thống"
          }
        ],
        "diagram": {
          "title": "Vòng đời vận hành của Quản trị viên Hệ thống (SysAdmin Lifecycle)",
          "nodes": [
            "1. Thiết kế & Lập kế hoạch",
            "2. Cài đặt & Cấu hình chuẩn",
            "3. Giám sát & Tự động hóa",
            "4. Bảo mật & Sao lưu 3-2-1",
            "5. Xử lý sự cố & Cải tiến"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Dashboard Tổng quan NOC",
          "desc": "Quan sát bảng điều khiển trung tâm hiển thị trạng thái máy chủ DC01, FILE01, WEB01, biểu đồ CPU/RAM/Disk và nhật ký sự kiện thời gian thực."
        },
        "steps": [
          "Mở Windows Server Lab từ nút phía trên để quan sát giao diện Trung tâm điều hành hệ thống (NOC).",
          "Kiểm tra danh sách máy chủ đang vận hành trong hệ thống trường học mẫu `school.example`.",
          "Xem Nhật ký hoạt động (Activity Log) để hiểu cách mọi thao tác quản trị đều được ghi nhận minh bạch."
        ],
        "powershell": {
          "cmd": "Get-ComputerInfo | Select-Object CsName, OsName, OsVersion, CsNumberOfLogicalProcessors",
          "desc": "Kiểm tra nhanh thông tin tên máy chủ, phiên bản hệ điều hành Windows Server và số luồng CPU bằng PowerShell."
        },
        "realExample": "Tại một trường THPT có 3 phòng máy (150 máy tính), một SysAdmin không thể đi cài phần mềm hay đổi mật khẩu từng máy bằng tay — thay vào đó, họ quản trị tập trung toàn bộ từ 1 Domain Controller trong vài phút.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Mở Windows Server Lab, quan sát thẻ Dashboard NOC và ghi lại tên, địa chỉ IP và vai trò của 5 máy chủ mẫu."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Lập bảng phân công quy trình trực vận hành 1 tuần (hàng ngày kiểm tra Event Log/Backup, hàng tuần kiểm tra dung lượng đĩa, hàng tháng cập nhật bản vá Patch Tuesday)."
        },
        "commonErrors": [
          {
            "err": "Thay đổi cấu hình trực tiếp trên máy chủ đang chạy chính thức (Production) mà không sao lưu trước.",
            "fix": "Luôn kiểm thử trên môi trường Lab/Staging và tạo bản sao lưu hoặc Checkpoint trước mọi thay đổi lớn."
          },
          {
            "err": "Dùng chung 1 tài khoản Administrator cho mọi nhân viên IT khiến không biết ai đã thực hiện thay đổi.",
            "fix": "Cấp tài khoản quản trị riêng cho từng cá nhân để nhật ký Event Log truy vết chính xác trách nhiệm."
          }
        ],
        "securityNotes": "Tuyệt đối không dùng tài khoản Domain Admin để lướt web hoặc đọc email; tách riêng tài khoản thường cho công việc hàng ngày và tài khoản đặc quyền chỉ dùng khi quản trị.",
        "quiz": [
          {
            "q": "Nhiệm vụ cốt lõi nhất của chuyên viên Quản trị hệ thống (System Administrator) là gì?",
            "opts": [
              "Thiết kế, vận hành, bảo mật, giám sát và đảm bảo tính liên tục cho hạ tầng máy chủ và dịch vụ CNTT",
              "Chỉ thiết kế áp phích quảng cáo",
              "Chỉ sửa chuột và bàn phím hỏng",
              "Chỉ viết bài đăng mạng xã hội"
            ],
            "ans": 0,
            "exp": "SysAdmin chịu trách nhiệm toàn diện về độ ổn định, bảo mật và hiệu năng hạ tầng máy chủ."
          },
          {
            "q": "Cam kết mức độ sẵn sàng dịch vụ 99.9% (SLA) trong quản trị hệ thống nhằm đo lường điều gì?",
            "opts": [
              "Tỉ lệ thời gian hệ thống/dịch vụ hoạt động ổn định, giới hạn thời gian ngừng hoạt động (downtime) tối đa cho phép",
              "Dung lượng ổ cứng còn trống",
              "Số lượng máy tính trong văn phòng",
              "Tốc độ gõ bàn phím của quản trị viên"
            ],
            "ans": 0,
            "exp": "SLA 99.9% tương đương thời gian gián đoạn tối đa khoảng 8.76 giờ/năm."
          },
          {
            "q": "Vì sao quản trị viên KHÔNG nên đăng nhập tài khoản quản trị cấp cao (Domain Admin) để duyệt web và mở tệp đính kèm email?",
            "opts": [
              "Nếu dính mã độc, mã độc sẽ kế thừa ngay toàn quyền quản trị cao nhất và chiếm quyền cả hệ thống mạng!",
              "Vì trình duyệt không mở được bằng tài khoản Admin",
              "Vì làm giảm độ sáng màn hình",
              "Vì Windows cấm Admin mở email"
            ],
            "ans": 0,
            "exp": "Tách biệt tài khoản người dùng thường và tài khoản quản trị là nguyên tắc an toàn hàng đầu."
          },
          {
            "q": "Quy trình Change Management (Quản lý thay đổi) yêu cầu điều gì trước khi nâng cấp dịch vụ trên máy chủ thật?",
            "opts": [
              "Ghi nhận kế hoạch thay đổi, kiểm thử trước trên Lab, thông báo lịch bảo trì và chuẩn bị phương án hoàn tác (Rollback)",
              "Sửa ngay trong giờ cao điểm không cần báo ai",
              "Tắt toàn bộ nhật ký hệ thống",
              "Xóa bản sao lưu cũ trước khi làm"
            ],
            "ans": 0,
            "exp": "Change Management giúp hạn chế tối đa rủi ro sập hệ thống ngoài ý muốn."
          },
          {
            "q": "Công cụ dòng lệnh chuẩn của Microsoft giúp quản trị viên Windows Server tự động hóa các tác vụ lặp lại là gì?",
            "opts": [
              "Windows PowerShell / PowerShell 7",
              "Microsoft Paint",
              "Notepad",
              "Calculator"
            ],
            "ans": 0,
            "exp": "PowerShell cho phép tự động hóa tạo hàng trăm tài khoản, kiểm tra dịch vụ và sao lưu cực nhanh."
          },
          {
            "q": "Câu lệnh PowerShell `Get-ComputerInfo` dùng để làm gì?",
            "opts": [
              "Thu thập thông tin chi tiết về phần cứng và hệ điều hành của máy chủ Windows",
              "Tắt nguồn máy tính ngay lập tức",
              "Xóa ổ cứng",
              "Đổi mật khẩu người dùng"
            ],
            "ans": 0,
            "exp": "Get-ComputerInfo là cmdlet chuẩn để kiểm kê cấu hình máy chủ."
          },
          {
            "q": "Trong tổ chức có 3 nhân viên quản trị hệ thống, cách cấp tài khoản quản trị nào đúng chuẩn kiểm toán (Audit)?",
            "opts": [
              "Tạo 3 tài khoản quản trị định danh riêng biệt cho từng người thay vì dùng chung 1 mật khẩu Administrator",
              "Dùng chung 1 tài khoản `admin` và ghi mật khẩu lên giấy dán màn hình",
              "Không đặt mật khẩu cho tiện",
              "Cấp quyền Admin cho toàn bộ học sinh/nhân viên"
            ],
            "ans": 0,
            "exp": "Tài khoản định danh riêng giúp Event Viewer ghi vết chính xác ai đã thực hiện thao tác nào."
          },
          {
            "q": "Lịch phát hành bản vá bảo mật định kỳ hàng tháng của Microsoft (Patch Tuesday) rơi vào ngày nào?",
            "opts": [
              "Thứ Ba tuần thứ hai của mỗi tháng",
              "Ngày 1 hàng tháng",
              "Chủ Nhật cuối tháng",
              "Mỗi năm 1 lần vào tháng 12"
            ],
            "ans": 0,
            "exp": "SysAdmin thường lên lịch kiểm thử bản vá sau Patch Tuesday trước khi triển khai rộng rãi."
          },
          {
            "q": "Thuật ngữ \"Uptime\" trong giám sát máy chủ biểu thị điều gì?",
            "opts": [
              "Khoảng thời gian liên tục máy chủ đã hoạt động ổn định kể từ lần khởi động gần nhất",
              "Tốc độ tải tệp lên mạng",
              "Nhiệt độ phòng máy chủ",
              "Số người đang ngồi trong phòng"
            ],
            "ans": 0,
            "exp": "Uptime cao và ổn định là chỉ số quan trọng đánh giá chất lượng vận hành hệ thống."
          },
          {
            "q": "Khi thực hành trên Windows Server Lab của CodeHub, nguyên tắc an toàn nào cần luôn ghi nhớ?",
            "opts": [
              "Đây là môi trường mô phỏng giáo dục độc lập chạy trong trình duyệt, không kết nối hay tác động tới máy chủ/mạng thật",
              "Cần nhập mật khẩu Windows thật của máy cá nhân",
              "Phải tải bộ cài ISO bản quyền lậu",
              "Sẽ tự động sửa IP thật của nhà trường"
            ],
            "ans": 0,
            "exp": "Windows Server Lab hoàn toàn cô lập, không thu thập mật khẩu thật và không quét mạng thật."
          }
        ],
        "summary": "Quản trị hệ thống là nghề xương sống bảo đảm hạ tầng số ổn định, bảo mật và sẵn sàng 24/7; kết hợp vững kiến thức mạng, Windows Server, PowerShell và đạo đức bảo mật."
      },
      {
        "id": 2,
        "title": "Bài 2. Kiến trúc Client – Server",
        "simId": "ws-sim-client-server",
        "labModule": "topology",
        "objectives": [
          "Phân biệt rõ mô hình mạng Ngang hàng (Peer-to-Peer / Workgroup) và mô hình Khách – Chủ (Client – Server / Domain).",
          "Giải thích cơ chế yêu cầu – phản hồi (Request – Response) giữa máy trạm Windows 11 và các máy chủ Windows Server.",
          "Đánh giá đúng quy mô mạng nào nên dùng Workgroup và quy mô nào bắt buộc chuyển sang kiến trúc Client – Server."
        ],
        "coreTheory": [
          "Trong mô hình **Ngang hàng (Peer-to-Peer / Workgroup)**, mỗi máy tính vừa là khách vừa là chủ, tự lưu trữ danh sách tài khoản cục bộ riêng (trong cơ sở dữ liệu SAM). Mô hình này chỉ phù hợp cho gia đình hoặc nhóm nhỏ dưới 10 máy; nếu áp dụng cho 100 máy, muốn đổi mật khẩu hay phân quyền thư mục phải thao tác thủ công trên từng máy!",
          "Trong mô hình **Khách – Chủ (Client – Server)**, các **Server (Máy chủ)** cấu hình phần cứng cao (CPU đa nhân Xeon/EPYC, RAM ECC, ổ đĩa RAID, nguồn dự phòng) đảm nhiệm tập trung các dịch vụ chuyên biệt (xác thực AD DS, DNS, DHCP, lưu trữ tệp, Web IIS), còn các **Client (Máy trạm Windows 11)** gửi yêu cầu (Request) qua mạng và nhận phản hồi (Response).",
          "Kiến trúc Client – Server tập trung mang lại 4 lợi thế vượt trội: (1) Đăng nhập một lần (Single Sign-On) tại bất kỳ máy nào trong mạng; (2) Quản lý bảo mật và chính sách GPO tập trung; (3) Sao lưu dữ liệu tập trung trên File Server; (4) Dễ dàng mở rộng từ 20 lên hàng nghìn máy trạm."
        ],
        "versionDiff": "Windows Server 2022/2025 tối ưu mạnh khả năng kết nối an toàn với máy trạm Windows 11 qua TLS 1.3 mặc định, SMB over QUIC (truy cập File Server an toàn không cần VPN truyền thống) và SMB signing mặc định trên Windows Server 2025.",
        "glossary": [
          {
            "en": "Client – Server Architecture",
            "vi": "Kiến trúc Khách – Chủ (máy trạm gửi yêu cầu, máy chủ xử lý và phản hồi)"
          },
          {
            "en": "Peer-to-Peer (Workgroup)",
            "vi": "Mạng ngang hàng (không có máy chủ quản lý tập trung)"
          },
          {
            "en": "Request / Response",
            "vi": "Chu trình gửi yêu cầu và trả kết quả qua giao thức mạng"
          },
          {
            "en": "Single Sign-On (SSO)",
            "vi": "Đăng nhập một lần bằng tài khoản tập trung để dùng nhiều dịch vụ"
          }
        ],
        "diagram": {
          "title": "Luồng Request – Response trong kiến trúc Client – Server",
          "nodes": [
            "Máy trạm Windows 11 (Client)",
            "Switch / Router Nội bộ",
            "Domain Controller (Xác thực)",
            "DNS / DHCP Server",
            "File / Web Server (Tài nguyên)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Sơ đồ mạng (Network Topology Designer)",
          "desc": "Quan sát kết nối giữa các máy trạm Windows 11 với cụm máy chủ DC01, DNS01, DHCP01, FILE01, WEB01."
        },
        "steps": [
          "Tương tác trên mô phỏng Client – Server bên dưới: chọn loại yêu cầu (Đăng nhập, Phân giải DNS, Tải tệp, Truy cập Web) và quan sát gói tin đi tới đúng máy chủ chuyên trách.",
          "Thử tắt 1 máy chủ trong mô phỏng để thấy khái niệm **Điểm lỗi đơn (Single Point of Failure – SPOF)** và lý do cần dự phòng.",
          "So sánh quản lý 150 máy phòng tin học bằng Workgroup vs Client–Server Domain."
        ],
        "powershell": {
          "cmd": "Test-NetConnection -ComputerName 192.168.10.10 -Port 445",
          "desc": "Kiểm tra kết nối từ máy trạm đến dịch vụ chia sẻ tệp SMB (cổng 445) trên File Server."
        },
        "realExample": "Học sinh ngồi máy số 05 ở Phòng máy 01 đăng nhập bằng tài khoản `hs_an@school.example`, lưu bài lên ổ đĩa mạng `Z:` trên File Server; hôm sau ngồi máy số 28 ở Phòng máy 02 vẫn đăng nhập đúng tài khoản đó và mở tiếp bài làm của mình!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên mô phỏng Client – Server bên dưới, thực hiện đủ 4 loại yêu cầu (AD Auth, DNS, File SMB, HTTP Web) và ghi lại số cổng TCP/UDP tương ứng của từng dịch vụ."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Mở Network Topology Designer trong Windows Server Lab, thiết kế một mô hình Client – Server nhỏ gồm 1 Switch, 1 Domain Controller, 1 File Server và 2 máy trạm Windows 11 rồi kiểm tra kết nối."
        },
        "commonErrors": [
          {
            "err": "Gộp tất cả mọi dịch vụ nặng (AD, File, Web, Database, Backup) vào duy nhất 1 máy chủ vật lý không có dự phòng.",
            "fix": "Phân tách vai trò bằng máy ảo Hyper-V hoặc nhiều máy chủ để giảm bán kính ảnh hưởng khi sự cố xảy ra (tránh SPOF)."
          },
          {
            "err": "Nhầm lẫn giữa phần cứng máy chủ (Server Hardware) và vai trò phần mềm dịch vụ (Server Role).",
            "fix": "Một máy chủ vật lý có thể chạy nhiều máy ảo, mỗi máy ảo đảm nhiệm 1–2 Server Roles chuyên biệt."
          }
        ],
        "securityNotes": "Luôn mã hóa kênh giao tiếp giữa Client và Server (HTTPS/TLS 1.3, SMB Encryption, LDAPS) để chống nghe lén gói tin trong mạng LAN.",
        "quiz": [
          {
            "q": "Trong kiến trúc Client – Server, vai trò chính của Server là gì?",
            "opts": [
              "Cung cấp tài nguyên, xử lý yêu cầu và quản lý dịch vụ tập trung cho nhiều máy trạm Client",
              "Chỉ dùng để soạn thảo văn bản cá nhân",
              "Thay thế dây cáp mạng",
              "Chỉ hoạt động khi không có điện"
            ],
            "ans": 0,
            "exp": "Server lắng nghe trên các cổng dịch vụ và phục vụ đồng thời nhiều Client."
          },
          {
            "q": "Mô hình mạng Workgroup (Peer-to-Peer) chỉ phù hợp trong trường hợp nào?",
            "opts": [
              "Mạng nhỏ gia đình hoặc nhóm làm việc dưới ~10 máy không cần quản lý chính sách tập trung",
              "Trường học có 200 máy tính",
              "Ngân hàng có 50 chi nhánh",
              "Hệ thống thương mại điện tử toàn cầu"
            ],
            "ans": 0,
            "exp": "Vượt quá ~10 máy, quản trị Workgroup thủ công trở nên cực kỳ tốn công và thiếu an toàn."
          },
          {
            "q": "Khái niệm \"Single Point of Failure (SPOF)\" trong hệ thống Client – Server là gì?",
            "opts": [
              "Một thành phần đơn lẻ mà nếu nó gặp sự cố sẽ làm gián đoạn toàn bộ hệ thống (ví dụ chỉ có 1 Domain Controller duy nhất)",
              "Cổng kết nối chuột máy tính",
              "Tài khoản có 1 ký tự mật khẩu",
              "Máy trạm không có loa"
            ],
            "ans": 0,
            "exp": "Để loại bỏ SPOF, hệ thống thực tế luôn triển khai ít nhất 2 Domain Controller và nguồn/mạng dự phòng."
          },
          {
            "q": "Tính năng mới nào trên Windows Server 2022/2025 cho phép máy trạm Windows 11 truy cập File Server an toàn qua giao thức UDP 443 mà không cần VPN truyền thống?",
            "opts": [
              "SMB over QUIC",
              "Telnet",
              "FTP không mã hóa",
              "NetBIOS"
            ],
            "ans": 0,
            "exp": "SMB over QUIC đóng gói lưu lượng SMB trong đường hầm mã hóa TLS 1.3 trên UDP 443."
          },
          {
            "q": "Trong Windows Server, cơ sở dữ liệu tài khoản cục bộ trên một máy Workgroup độc lập được lưu ở đâu?",
            "opts": [
              "SAM (Security Accounts Manager)",
              "DNS Zone",
              "DHCP Lease",
              "IIS Log"
            ],
            "ans": 0,
            "exp": "Máy Workgroup lưu user cục bộ trong SAM; máy Domain lưu tập trung trong Active Directory (NTDS.dit)."
          },
          {
            "q": "Đâu là đặc điểm phần cứng thường có ở máy chủ doanh nghiệp (Server Hardware) so với máy tính để bàn phổ thông?",
            "opts": [
              "RAM ECC tự sửa lỗi, ổ cứng RAID thay nóng (hot-swap) và bộ nguồn dự phòng kép",
              "Màn hình cong 240Hz chơi game",
              "Đèn LED RGB nhiều màu",
              "Chỉ có 1 cổng USB"
            ],
            "ans": 0,
            "exp": "Phần cứng máy chủ ưu tiên độ tin cậy liên tục 24/7 thay vì đồ họa giải trí."
          },
          {
            "q": "Lợi ích rõ rệt nhất của Single Sign-On (SSO) trong mô hình Client – Server Active Directory đối với phòng máy trường học là gì?",
            "opts": [
              "Học sinh dùng 1 tài khoản duy nhất đăng nhập bất kỳ máy nào trong 3 phòng máy và tự động kết nối ổ đĩa cá nhân",
              "Không cần nhập mật khẩu bao giờ",
              "Máy tính tự động giải bài tập",
              "Không cần kết nối dây mạng"
            ],
            "ans": 0,
            "exp": "SSO nâng cao trải nghiệm người dùng đồng thời giữ quyền kiểm soát tập trung."
          },
          {
            "q": "Lệnh PowerShell `Test-NetConnection -ComputerName FILE01 -Port 445` kiểm tra dịch vụ nào?",
            "opts": [
              "Dịch vụ chia sẻ tệp SMB trên cổng TCP 445 của máy chủ FILE01",
              "Dịch vụ gửi email SMTP",
              "Dịch vụ web HTTP cổng 80",
              "Dịch vụ DNS cổng 53"
            ],
            "ans": 0,
            "exp": "SMB hiện đại chạy trực tiếp trên cổng TCP 445."
          },
          {
            "q": "Vì sao Windows Server 2025 bật mặc định yêu cầu ký số SMB (SMB Signing) cho mọi kết nối đi?",
            "opts": [
              "Ngăn chặn tấn công xen giữa (NTLM Relay / Man-in-the-Middle) giả mạo gói tin chia sẻ tệp",
              "Để nén tệp nhỏ hơn 10 lần",
              "Để đổi tên thư mục tự động",
              "Để tắt tường lửa"
            ],
            "ans": 0,
            "exp": "SMB Signing xác thực tính toàn vẹn từng gói tin giữa Client và Server."
          },
          {
            "q": "Trong mô hình Client – Server, thiết bị nào đóng vai trò kết nối trực tiếp nhiều máy trạm và máy chủ trong cùng một mạng LAN nội bộ?",
            "opts": [
              "Switch (Bộ chuyển mạch)",
              "Máy in",
              "Bàn phím",
              "Chuột quang"
            ],
            "ans": 0,
            "exp": "Switch chuyển tiếp khung dữ liệu (Frame) theo địa chỉ MAC ở tầng 2 trong mạng LAN."
          }
        ],
        "summary": "Kiến trúc Client – Server là nền tảng của mọi hệ thống mạng trường học và doanh nghiệp: tập trung tài nguyên, chuẩn hóa bảo mật và mở rộng linh hoạt."
      },
      {
        "id": 3,
        "title": "Bài 3. Tổng quan Windows Server và các phiên bản",
        "simId": "ws-sim-install",
        "labModule": "setup",
        "objectives": [
          "So sánh chính xác các phiên bản **Windows Server 2019, 2022 và 2025** về tính năng, bảo mật và chu kỳ hỗ trợ.",
          "Phân biệt hai ấn bản thương mại chính **Standard** vs **Datacenter** (đặc biệt về giới hạn quyền ảo hóa OSE/Hyper-V VM và Storage Spaces Direct).",
          "Phân biệt hai tùy chọn cài đặt: **Server Core** (không GUI, nhẹ, bảo mật cao) vs **Server with Desktop Experience** (đầy đủ giao diện đồ họa)."
        ],
        "coreTheory": [
          "Microsoft phát hành Windows Server theo kênh dài hạn **LTSC (Long-Term Servicing Channel)** cứ khoảng 2–3 năm một lần với **5 năm hỗ trợ chính thức + 5 năm hỗ trợ mở rộng**: **Windows Server 2019** (nền tảng Windows 10 1809), **Windows Server 2022** (Secured-core server, TLS 1.3 mặc định, SMB AES-256) và **Windows Server 2025** (Hotpatching qua Azure Arc, AD nâng cấp trang cơ sở dữ liệu 32k, SMB over QUIC cho cả Standard, Wi-Fi/Bluetooth cải tiến, giao diện gần giống Windows 11).",
          "Hai ấn bản phổ biến nhất đều cấp phép theo **số nhân CPU vật lý (Core-based Licensing, tối thiểu 16 core/máy chủ)** kèm giấy phép truy cập **CAL (Client Access License)**: **Standard Edition** cho phép chạy tối đa **2 máy ảo Windows Server (2 OSE)** trên cùng 1 giấy phép; **Datacenter Edition** cho phép chạy **KHÔNG GIỚI HẠN máy ảo Windows Server** cùng các tính năng cao cấp như Storage Spaces Direct (S2D), Shielded VMs và Software-Defined Networking (SDN).",
          "Khi cài đặt, Microsoft khuyến nghị ưu tiên **Server Core** cho môi trường thật vì tiêu thụ ít RAM/ổ đĩa hơn, giảm mạnh số bản vá khởi động lại và thu hẹp bề mặt tấn công; còn **Desktop Experience** phù hợp cho người mới học, máy chủ RDS hoặc ứng dụng bắt buộc cần giao diện đồ họa."
        ],
        "versionDiff": "Windows Server 2025 nâng cấp lớn so với 2022/2019: Active Directory hỗ trợ trang CSDL 32k (tăng mạnh giới hạn đối tượng), bật SMB Signing mặc định, mở rộng SMB over QUIC sang cả bản Standard, hỗ trợ Hotpatching (vá lỗi bảo mật không cần reboot khi kết nối Azure Arc) và cải thiện hiệu năng NVMe.",
        "glossary": [
          {
            "en": "LTSC (Long-Term Servicing Channel)",
            "vi": "Kênh phát hành ổn định dài hạn (10 năm hỗ trợ)"
          },
          {
            "en": "Desktop Experience",
            "vi": "Chế độ cài đặt có đầy đủ giao diện đồ họa người dùng (GUI)"
          },
          {
            "en": "Server Core",
            "vi": "Chế độ cài đặt tối giản không GUI, quản trị qua PowerShell/WAC/SConfig"
          },
          {
            "en": "CAL (Client Access License)",
            "vi": "Giấy phép cho phép người dùng hoặc thiết bị truy cập dịch vụ Windows Server"
          }
        ],
        "diagram": {
          "title": "So sánh phân tầng ấn bản Windows Server",
          "nodes": [
            "Server Core (Tối giản, Bảo mật cao)",
            "Desktop Experience (Đầy đủ GUI)",
            "Standard (2 VM / Host)",
            "Datacenter (Không giới hạn VM + S2D)",
            "Windows Server 2022 / 2025 LTSC"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Trình mô phỏng cài đặt Windows Server",
          "desc": "Chọn trực tiếp giữa Windows Server 2022/2025 Standard/Datacenter (Server Core hoặc Desktop Experience) trong hộp thoại Setup."
        },
        "steps": [
          "Mở mô phỏng Cài đặt Windows Server bên dưới và so sánh danh sách 4 tùy chọn Edition trong màn hình \"Select the operating system you want to install\".",
          "Đối chiếu yêu cầu tài nguyên RAM/Disk giữa Server Core và Desktop Experience.",
          "Kiểm tra tình huống doanh nghiệp cần chạy 12 máy ảo Windows Server trên 1 máy chủ vật lý → tính toán nên chọn Standard hay Datacenter."
        ],
        "powershell": {
          "cmd": "(Get-ItemProperty \"HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\").ProductName",
          "desc": "Đọc tên chính xác phiên bản và ấn bản Windows Server đang chạy (hoặc dùng `Get-ComputerInfo | Select-Object WindowsProductName, OsVersion`)."
        },
        "realExample": "Một trường học nhỏ chỉ chạy 1 DC và 1 File Server trên 1 máy chủ vật lý (2 VM) → chọn **Windows Server 2022/2025 Standard** rất tiết kiệm chi phí. Một trung tâm dữ liệu chạy 18 VM Windows Server trên 1 host → chọn **Datacenter** tối ưu hơn hẳn.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Chạy mô phỏng cài đặt Windows Server 2025 Standard (Desktop Experience) ở khung bên dưới."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Tư vấn lựa chọn phiên bản (2022/2025, Standard/Datacenter, Core/Desktop) cho 2 kịch bản: (A) Văn phòng 30 máy cần 2 VM; (B) Cụm ảo hóa 15 VM dùng Storage Spaces Direct."
        },
        "commonErrors": [
          {
            "err": "Cài nhầm tùy chọn dòng đầu tiên trong bộ cài ISO (mặc định là **Server Core** không có chữ Desktop Experience) rồi ngỡ ngàng khi màn hình chỉ hiện dòng lệnh!",
            "fix": "Nếu muốn giao diện đồ họa, phải chọn đúng dòng có cụm từ **(Desktop Experience)** ngay từ bước cài đặt (từ Server 2016 trở đi không thể chuyển đổi qua lại giữa Core và Desktop mà không cài lại!)."
          },
          {
            "err": "Bỏ quên chi phí giấy phép CAL khi lập dự toán hạ tầng Windows Server cho doanh nghiệp.",
            "fix": "Ngoài giấy phép máy chủ theo số nhân CPU, mọi người dùng/thiết bị truy cập AD/DNS/DHCP/File đều cần User CAL hoặc Device CAL hợp lệ."
          }
        ],
        "securityNotes": "Tuyệt đối không dùng công cụ kích hoạt Windows trái phép (KMS lậu/crack) — đó là nguồn lây nhiễm ransomware hàng đầu trên máy chủ; học tập có thể dùng bản Evaluation chính thức 180 ngày từ Microsoft hoặc môi trường mô phỏng CodeHub.",
        "quiz": [
          {
            "q": "Sự khác biệt lớn nhất về quyền ảo hóa giữa Windows Server **Standard** và **Datacenter** là gì?",
            "opts": [
              "Standard cho phép tối đa 2 máy ảo Windows Server (2 OSE) trên mỗi giấy phép; Datacenter cho phép KHÔNG GIỚI HẠN máy ảo trên máy chủ vật lý đó",
              "Standard không cài được Active Directory",
              "Datacenter không có giao diện đồ họa",
              "Standard chỉ chạy được 1 người dùng"
            ],
            "ans": 0,
            "exp": "Khi mật độ máy ảo trên 1 host cao (thường > 10–12 VM), bản Datacenter kinh tế hơn nhiều."
          },
          {
            "q": "Tùy chọn cài đặt **Server Core** có ưu điểm nổi bật nào so với **Desktop Experience**?",
            "opts": [
              "Tiêu tốn ít tài nguyên RAM/đĩa hơn, ít bản vá phải khởi động lại hơn và giảm bề mặt tấn công bảo mật",
              "Có sẵn game và ứng dụng đồ họa 3D",
              "Không thể chạy PowerShell",
              "Không thể nâng cấp thành Domain Controller"
            ],
            "ans": 0,
            "exp": "Microsoft khuyến nghị Server Core cho hầu hết máy chủ sản xuất (DC, DNS, DHCP, File, Hyper-V)."
          },
          {
            "q": "Từ Windows Server 2016/2019/2022/2025, nếu bạn đã cài đặt bản **Server Core**, bạn có thể gõ lệnh cài thêm giao diện Desktop Experience đầy đủ mà không cài lại hệ điều hành không?",
            "opts": [
              "Không! Phải cài đặt lại mới hoàn toàn (Clean Install) với tùy chọn Desktop Experience",
              "Có, chỉ cần 1 dòng lệnh PowerShell",
              "Tự động hiện giao diện sau 24 giờ",
              "Nhấn F12 là bật GUI"
            ],
            "ans": 0,
            "exp": "Lựa chọn đúng Core vs Desktop Experience ngay lúc cài đặt là cực kỳ quan trọng."
          },
          {
            "q": "Tính năng nào sau đây CHỈ có trên ấn bản **Windows Server Datacenter** (không có trên Standard)?",
            "opts": [
              "Storage Spaces Direct (S2D), Shielded VMs và Software-Defined Networking (SDN)",
              "Active Directory Domain Services",
              "DNS Server và DHCP Server",
              "IIS Web Server"
            ],
            "ans": 0,
            "exp": "AD DS, DNS, DHCP, IIS và Hyper-V đều có đầy đủ ở cả Standard lẫn Datacenter."
          },
          {
            "q": "Cải tiến đáng chú ý nào xuất hiện trên **Windows Server 2025** so với Windows Server 2022?",
            "opts": [
              "Nâng cấp trang cơ sở dữ liệu AD lên 32k, bật SMB Signing mặc định, mở rộng SMB over QUIC cho bản Standard và hỗ trợ Hotpatching qua Azure Arc",
              "Loại bỏ hoàn toàn PowerShell",
              "Không hỗ trợ máy trạm Windows 11",
              "Chỉ chạy trên CPU 32-bit"
            ],
            "ans": 0,
            "exp": "Windows Server 2025 tăng cường mạnh cả bảo mật mặc định lẫn quản trị lai."
          },
          {
            "q": "Mô hình cấp phép (Licensing) hiện đại của Windows Server 2019/2022/2025 dựa trên yếu tố nào?",
            "opts": [
              "Số nhân CPU vật lý (Core-based, tối thiểu 16 core/server) kết hợp giấy phép truy cập CAL (User/Device CAL)",
              "Dung lượng màn hình (inch)",
              "Số lượng quạt tản nhiệt",
              "Tốc độ Internet"
            ],
            "ans": 0,
            "exp": "Hiểu đúng Core License + CAL giúp lập dự toán đúng pháp lý bản quyền."
          },
          {
            "q": "Tính năng bảo mật **Secured-core server** bắt đầu được giới thiệu nổi bật từ phiên bản nào?",
            "opts": [
              "Windows Server 2022 (và tiếp tục nâng cấp trên Windows Server 2025)",
              "Windows Server 2003",
              "Windows XP",
              "Windows 98"
            ],
            "ans": 0,
            "exp": "Secured-core bảo vệ từ tầng firmware/TPM 2.0, phần cứng đến hệ điều hành."
          },
          {
            "q": "Chu kỳ hỗ trợ chuẩn của một phiên bản Windows Server kênh **LTSC** là bao lâu?",
            "opts": [
              "10 năm (5 năm hỗ trợ chính Mainstream + 5 năm hỗ trợ mở rộng Extended)",
              "6 tháng",
              "1 năm",
              "30 ngày"
            ],
            "ans": 0,
            "exp": "Chu kỳ 10 năm mang lại sự ổn định cao cho hạ tầng trường học và doanh nghiệp."
          },
          {
            "q": "Để thực hành học tập Windows Server hợp pháp mà không tốn chi phí mua bản quyền, sinh viên nên làm gì?",
            "opts": [
              "Dùng bản Windows Server Evaluation 180 ngày chính thức từ Microsoft Evaluation Center hoặc thực hành trên Windows Server Lab của CodeHub",
              "Tải công cụ bẻ khóa crack trên diễn đàn lạ",
              "Dùng mật khẩu của công ty khác",
              "Tắt phần mềm diệt virus để chạy tool kích hoạt"
            ],
            "ans": 0,
            "exp": "Công cụ kích hoạt lậu là rủi ro mã độc cực kỳ nguy hiểm."
          },
          {
            "q": "Khi cài đặt Windows Server mà chọn nhầm dòng KHÔNG ghi chữ \"(Desktop Experience)\", màn hình sau khi đăng nhập sẽ hiển thị gì?",
            "opts": [
              "Cửa sổ dòng lệnh / công cụ cấu hình `SConfig` (chế độ Server Core)",
              "Màn hình xanh lỗi phần cứng",
              "Trình duyệt web Chrome",
              "Màn hình Start Menu đầy đủ"
            ],
            "ans": 0,
            "exp": "Server Core từ Windows Server 2022/2025 tự động khởi chạy công cụ `SConfig` cực tiện lợi ngay khi đăng nhập."
          }
        ],
        "summary": "Windows Server 2022 và 2025 kế thừa nền tảng LTSC vững chắc; chọn đúng giữa Standard vs Datacenter và Server Core vs Desktop Experience quyết định cả chi phí lẫn độ bảo mật."
      },
      {
        "id": 4,
        "title": "Bài 4. Thiết kế hệ thống mạng doanh nghiệp",
        "simId": "ws-sim-enterprise",
        "labModule": "topology",
        "objectives": [
          "Hiểu kiến trúc mạng phân tầng doanh nghiệp (Core – Distribution – Access) và phân vùng bảo mật (LAN nội bộ, Server VLAN, DMZ, Guest Wi-Fi).",
          "Quy hoạch chuẩn sơ đồ đặt tên máy chủ (Naming Convention), quy hoạch dải IP tĩnh cho máy chủ vs IP động DHCP cho máy trạm.",
          "Đọc hiểu thiết kế mẫu **Hệ thống mạng trường THPT thông minh (`school.example`)** dùng xuyên suốt khóa học."
        ],
        "coreTheory": [
          "Một hệ thống mạng chuyên nghiệp không bao giờ cắm lẫn lộn tất cả máy chủ, máy trạm, máy in và Wi-Fi khách vào chung một mạng phẳng duy nhất! Chuẩn thiết kế tách hệ thống thành các vùng chức năng (**VLAN / Subnet**) được kiểm soát bởi **Firewall & Router**: vùng **Server VLAN** (chứa DC, DNS, DHCP, File, Backup — cấp IP tĩnh), vùng **DMZ** (chứa Web Server công khai), vùng **User/Lab VLAN** (máy trạm Windows 11 nhận IP động qua DHCP) và vùng **Guest Wi-Fi** (tách biệt hoàn toàn khỏi mạng nội bộ).",
          "Quy ước đặt tên nhất quán (**Naming Convention**) giúp quản trị viên nhìn tên máy biết ngay vai trò và vị trí: ví dụ `DC01` (Domain Controller 1), `DNS01`, `DHCP01`, `FILE01`, `WEB01`, `BK01`, `PM01-PC01` (máy 01 Phòng máy 01), `GV-PC01` (máy Giáo viên). Tương tự, đặt tên miền nội bộ chuẩn theo **RFC 2606 / Microsoft khuyến nghị** dùng tên miền hợp lệ hoặc giả lập `school.example` / `ad.tenmien.vn` (tránh dùng đuôi `.local` vì dễ xung đột với giao thức mDNS/Bonjour!).",
          "Trong khóa học này, ta áp dụng thiết kế mẫu **Trường học thông minh `school.example`**: 1 cụm máy chủ (`192.168.10.0/24`), 3 phòng máy học sinh (`192.168.20.0/24`, 120 máy), khối giáo viên (`192.168.30.0/24`, 20 máy) và khối hành chính (`192.168.40.0/24`, 10 máy), bảo vệ bằng Firewall biên."
        ],
        "versionDiff": "Các hệ thống hiện đại kết hợp Windows Server 2022/2025 tại chỗ (On-Premises) với thiết kế định tuyến VLAN và bảo mật Zero Trust (không mặc nhiên tin cậy bất kỳ thiết bị nào dù nằm trong LAN).",
        "glossary": [
          {
            "en": "DMZ (Demilitarized Zone)",
            "vi": "Vùng mạng trung gian chứa máy chủ công khai (Web) tách biệt khỏi mạng nội bộ"
          },
          {
            "en": "VLAN (Virtual LAN)",
            "vi": "Mạng cục bộ ảo chia tách vùng quảng bá và tăng cường bảo mật trên Switch"
          },
          {
            "en": "Naming Convention",
            "vi": "Quy ước đặt tên chuẩn cho máy chủ, máy trạm, OU và nhóm người dùng"
          },
          {
            "en": "Static IP vs Dynamic IP",
            "vi": "Địa chỉ IP tĩnh cố định (cho máy chủ/máy in) vs IP động cấp bởi DHCP (cho máy trạm)"
          }
        ],
        "diagram": {
          "title": "Kiến trúc phân vùng mạng trường học thông minh (school.example)",
          "nodes": [
            "Internet Cloud",
            "Firewall Biên (FW01)",
            "DMZ: Web Server (WEB01)",
            "Server VLAN: DC01 / DNS / DHCP / FILE / BK",
            "Access VLANs: PM01–03 (120 PC), GV (20 PC), HC (10 PC)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Network Topology Designer → Nạp mẫu Trường học thông minh",
          "desc": "Xem trực quan toàn bộ 15 loại thiết bị, các phân mạng VLAN và đường truyền dữ liệu trong dự án mẫu."
        },
        "steps": [
          "Mở Network Topology Designer trong Windows Server Lab và nạp sơ đồ mẫu **Trường học thông minh (`school.example`)**.",
          "Kiểm tra quy hoạch IP tĩnh của các máy chủ (`192.168.10.10` – `.16`) và dải IP của các khu vực máy trạm.",
          "Bấm mô phỏng gói tin HTTP từ máy trạm đến WEB01 và kiểm tra không có cảnh báo trùng IP."
        ],
        "powershell": {
          "cmd": "Get-NetIPConfiguration | Format-Table InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer",
          "desc": "Kiểm tra nhanh toàn bộ thông số IP, Default Gateway và DNS của máy chủ theo quy hoạch mạng."
        },
        "realExample": "Quy hoạch rõ dải `.1–.50` cho hạ tầng (Router, Switch, Server, Printer) và `.100–.240` cho DHCP Pool giúp không bao giờ xảy ra sự cố xung đột IP khi mở rộng thêm máy mới.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Vẽ danh sách quy hoạch tên máy và IP tĩnh cho 6 máy chủ (DC01, DNS01, DHCP01, FILE01, WEB01, BK01) trong mạng `192.168.10.0/24`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Network Topology Designer, bổ sung thêm 1 Access Point cho khu vực thư viện và 1 Máy in mạng có IP tĩnh `192.168.10.30`, kiểm tra trùng IP và xuất sơ đồ sang ảnh SVG."
        },
        "commonErrors": [
          {
            "err": "Đặt tên miền Active Directory kết thúc bằng `.local` (ví dụ `truong.local`), gây xung đột phân giải tên với Apple Bonjour / Linux Avahi (mDNS).",
            "fix": "Dùng tên miền con của tên miền thật sở hữu (ví dụ `ad.company.vn`) hoặc tên miền dành riêng cho giáo dục/tài liệu chuẩn RFC 2606 như `school.example`."
          },
          {
            "err": "Cấp IP động DHCP cho Domain Controller và DNS Server khiến địa chỉ máy chủ tự đổi làm cả mạng mất kết nối!",
            "fix": "Mọi máy chủ hạ tầng (DC, DNS, DHCP, File, Web, Printer) BẮT BUỘC dùng địa chỉ IP tĩnh cố định."
          }
        ],
        "securityNotes": "Luôn tách Wi-Fi khách (Guest VLAN) hoàn toàn khỏi mạng nội bộ chứa Domain Controller và File Server; máy chủ web công khai phải đặt trong DMZ.",
        "quiz": [
          {
            "q": "Vùng mạng **DMZ (Demilitarized Zone)** trong thiết kế mạng doanh nghiệp dùng để đặt loại máy chủ nào?",
            "opts": [
              "Các máy chủ cung cấp dịch vụ công khai ra Internet (như Web Server IIS) nhằm cách ly rủi ro khỏi mạng LAN nội bộ",
              "Domain Controller chính chứa toàn bộ mật khẩu nội bộ",
              "Máy chủ sao lưu Backup chứa toàn bộ dữ liệu bí mật",
              "Các máy trạm học sinh"
            ],
            "ans": 0,
            "exp": "Nếu máy chủ Web trong DMZ bị tấn công, Firewall vẫn bảo vệ ngăn kẻ tấn công xâm nhập sâu vào Server VLAN nội bộ."
          },
          {
            "q": "Vì sao các máy chủ hạ tầng (Domain Controller, DNS, DHCP, File Server) BẮT BUỘC phải cấu hình địa chỉ IP tĩnh (Static IP)?",
            "opts": [
              "Để máy trạm và các dịch vụ khác luôn tìm đúng địa chỉ cố định của máy chủ, không bị gián đoạn khi hết hạn thuê IP",
              "Vì Windows Server không hỗ trợ card mạng nhận IP",
              "Để tăng tốc độ quạt CPU",
              "Vì IP tĩnh rẻ tiền hơn"
            ],
            "ans": 0,
            "exp": "Nếu DNS Server tự đổi IP, toàn bộ mạng nội bộ sẽ không thể phân giải tên miền và đăng nhập Domain."
          },
          {
            "q": "Vì sao Microsoft khuyến cáo tránh dùng hậu tố `.local` (như `corp.local`) khi đặt tên miền Active Directory mới?",
            "opts": [
              "Dễ gây xung đột với giao thức mDNS (Multicast DNS) của macOS/iOS/Linux và không cấp được chứng chỉ SSL công cộng",
              "Vì Windows Server 2022 báo lỗi màn hình xanh",
              "Vì chuỗi `.local` quá ngắn",
              "Vì DNS không cho phép dấu chấm"
            ],
            "ans": 0,
            "exp": "Nên dùng tên miền con chuẩn (như `ad.domain.vn`) hoặc tên miền chuẩn giả lập `school.example` trong môi trường học tập."
          },
          {
            "q": "Lợi ích chính của việc chia mạng trường học thành nhiều **VLAN** (Server VLAN, Phòng máy, Giáo viên, Guest Wi-Fi) là gì?",
            "opts": [
              "Thu hẹp miền quảng bá (Broadcast Domain), tăng hiệu năng và cách ly bảo mật giữa các nhóm người dùng",
              "Giảm số lượng dây nguồn điện",
              "Loại bỏ hoàn toàn nhu cầu dùng Router",
              "Tự động tăng dung lượng RAM của máy trạm"
            ],
            "ans": 0,
            "exp": "VLAN cho phép Firewall kiểm soát chặt luồng lưu lượng giữa các phân vùng."
          },
          {
            "q": "Kiến trúc mạng doanh nghiệp phân tầng kinh điển của Cisco gồm 3 lớp nào?",
            "opts": [
              "Core (Lõi) – Distribution (Phân phối) – Access (Truy cập)",
              "Input – Process – Output",
              "Top – Middle – Bottom",
              "RAM – CPU – SSD"
            ],
            "ans": 0,
            "exp": "Kiến trúc 3 tầng giúp mạng lớn dễ mở rộng, dự phòng và định tuyến tối ưu."
          },
          {
            "q": "Trong dự án mẫu \"Trường học thông minh\" (`school.example`) trên CodeHub, thiết bị nào đóng vai trò kiểm soát lưu lượng ra/vào giữa mạng trường học và Internet?",
            "opts": [
              "Firewall biên (FW01)",
              "Máy in mạng",
              "Ổ đĩa USB",
              "Máy chiếu"
            ],
            "ans": 0,
            "exp": "Firewall biên áp dụng các quy tắc Inbound/Outbound bảo vệ toàn bộ mạng nội bộ."
          },
          {
            "q": "Quy ước đặt tên máy tính kiểu `PM01-PC12` mang lại ưu điểm thực tế nào cho quản trị viên?",
            "opts": [
              "Nhìn tên máy trong Active Directory hoặc Event Log biết ngay vị trí vật lý (Phòng máy 01, máy số 12) để xử lý sự cố tức thì",
              "Làm máy chạy nhanh hơn 20%",
              "Tự động cài Windows 11",
              "Miễn nhiễm với virus"
            ],
            "ans": 0,
            "exp": "Naming Convention tốt tiết kiệm rất nhiều thời gian khi quản lý hàng trăm thiết bị."
          },
          {
            "q": "Khi thiết kế mạng doanh nghiệp vừa và nhỏ có sử dụng Active Directory, số lượng Domain Controller khuyến nghị tối thiểu để tránh điểm lỗi đơn là bao nhiêu?",
            "opts": [
              "Tối thiểu 02 Domain Controller (chạy song song đồng bộ Replication)",
              "Chỉ cần 01 là đủ mọi tình huống",
              "Phải có đúng 100 Domain Controller",
              "0 Domain Controller"
            ],
            "ans": 0,
            "exp": "Có tối thiểu 2 DC giúp người dùng vẫn đăng nhập và phân giải DNS bình thường khi 1 DC bảo trì hoặc gặp sự cố."
          },
          {
            "q": "Định hướng bảo mật hiện đại **Zero Trust** (Không tin cậy mặc định) áp dụng nguyên tắc nào?",
            "opts": [
              "Luôn xác thực danh tính, kiểm tra thiết bị và cấp quyền tối thiểu cho mọi kết nối bất kể đến từ ngoài Internet hay từ bên trong LAN",
              "Tin tưởng hoàn toàn mọi máy đã cắm dây mạng trong phòng",
              "Tắt hết mật khẩu trong mạng nội bộ",
              "Cho phép mọi cổng TCP mở tự do"
            ],
            "ans": 0,
            "exp": "Zero Trust giảm mạnh nguy cơ tấn công di chuyển ngang (Lateral Movement) bên trong mạng nội bộ."
          },
          {
            "q": "Trong bảng quy hoạch IP `192.168.10.0/24`, cách phân bổ nào sau đây là khoa học và tránh trùng lặp nhất?",
            "opts": [
              "Dành `.1–.50` cho Gateway/Server/Printer IP tĩnh; cấp phát DHCP Scope từ `.100–.240`",
              "Cho DHCP cấp từ `.1` đến `.254` trùng lên cả IP Gateway và Server",
              "Đặt tất cả các máy chung 1 địa chỉ `192.168.10.10`",
              "Không cần quy hoạch, ai thích gõ số nào thì gõ"
            ],
            "ans": 0,
            "exp": "Tách bạch dải IP tĩnh với dải DHCP Pool (hoặc đặt Exclusion) loại trừ triệt để lỗi trùng IP."
          }
        ],
        "summary": "Thiết kế mạng tốt ngay từ đầu (phân vùng VLAN/DMZ, quy hoạch IP tĩnh–động rõ ràng và quy ước đặt tên chuẩn) giúp vận hành và mở rộng hệ thống cực kỳ nhàn và an toàn."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 1 – Tổng quan Quản trị Hệ thống",
      "questions": [
        {
          "q": "Ưu điểm lớn nhất của mô hình Client – Server (Domain) so với Workgroup cho mạng 100 máy là gì?",
          "opts": [
            "Quản lý tài khoản, phân quyền, bảo mật và chính sách GPO tập trung một chỗ",
            "Không cần máy chủ",
            "Không cần dây mạng",
            "Không cần mật khẩu"
          ],
          "ans": 0,
          "exp": "Mô hình Domain giải quyết bài toán quản trị quy mô lớn hiệu quả."
        },
        {
          "q": "Khác biệt quyền ảo hóa giữa Windows Server Standard và Datacenter là gì?",
          "opts": [
            "Standard giới hạn 2 VM Windows Server/giấy phép; Datacenter cho phép không giới hạn VM trên host đó",
            "Standard không có Hyper-V",
            "Datacenter không có DNS",
            "Hai bản giống hệt nhau"
          ],
          "ans": 0,
          "exp": "Datacenter tối ưu cho cụm máy chủ ảo hóa mật độ cao."
        },
        {
          "q": "Chế độ cài đặt nào của Windows Server được Microsoft khuyến nghị ưu tiên để giảm bề mặt tấn công?",
          "opts": [
            "Server Core",
            "Desktop Experience",
            "Safe Mode",
            "Guest Mode"
          ],
          "ans": 0,
          "exp": "Server Core bỏ bớt GUI không cần thiết, nhẹ và ít phải reboot vá lỗi hơn."
        },
        {
          "q": "Vùng mạng nào chuyên dùng để đặt Web Server công khai ra Internet nhằm bảo vệ LAN nội bộ?",
          "opts": [
            "DMZ (Demilitarized Zone)",
            "Loopback",
            "Workgroup",
            "APIPA"
          ],
          "ans": 0,
          "exp": "DMZ tạo vùng đệm bảo mật giữa Internet và mạng nội bộ."
        },
        {
          "q": "Vì sao Domain Controller và DNS Server bắt buộc dùng IP tĩnh?",
          "opts": [
            "Để địa chỉ máy chủ luôn cố định, tránh làm đứt xác thực và phân giải tên của toàn mạng",
            "Vì DHCP không hỗ trợ Windows Server",
            "Để tăng dung lượng ổ cứng",
            "Vì IP tĩnh không cần Subnet Mask"
          ],
          "ans": 0,
          "exp": "Mọi hạ tầng cốt lõi đều cần địa chỉ IP cố định."
        }
      ]
    }
  },
  {
    "id": 2,
    "title": "Chương 2. Kiến thức mạng máy tính",
    "desc": "Mô hình OSI & TCP/IP, địa chỉ IPv4 & IPv6, Subnet Mask, CIDR, chia mạng con FLSM/VLSM và hoạt động của Gateway, Router, Switch.",
    "lessons": [
      {
        "id": 5,
        "title": "Bài 5. Mô hình OSI và TCP/IP",
        "simId": "ws-sim-osi-tcpip",
        "labModule": "topology",
        "objectives": [
          "Nắm vững 7 tầng của mô hình tham chiếu **OSI** và 4 tầng của bộ giao thức thực tế **TCP/IP** cùng đơn vị dữ liệu PDU từng tầng (Bit, Frame, Packet, Segment).",
          "Ánh xạ chính xác thiết bị mạng (Switch Tầng 2, Router Tầng 3) và giao thức/cổng phổ biến (HTTP 80, HTTPS 443, DNS 53, DHCP 67/68, SMB 445, RDP 3389, LDAP 389).",
          "Vận dụng tư duy phân tầng OSI để chẩn đoán sự cố mạng theo phương pháp Bottom-Up hoặc Top-Down."
        ],
        "coreTheory": [
          "Mô hình **OSI (Open Systems Interconnection)** chia quá trình truyền thông mạng thành **7 tầng** từ thấp đến cao: **1. Physical** (Bit, dây cáp/sóng) → **2. Data Link** (Frame, địa chỉ MAC, Switch) → **3. Network** (Packet, địa chỉ IP, Router, ICMP) → **4. Transport** (Segment/Datagram, cổng Port, **TCP** tin cậy 3-way handshake vs **UDP** nhanh không kết nối) → **5. Session** → **6. Presentation** (mã hóa TLS/SSL, nén) → **7. Application** (HTTP/S, DNS, DHCP, SMB, RDP).",
          "Mô hình **TCP/IP** (4 tầng thực tế trên Internet và Windows Server) gộp gọn lại thành: **Network Access** (OSI 1–2), **Internet** (OSI 3 – IP/ICMP/ARP), **Transport** (OSI 4 – TCP/UDP) và **Application** (OSI 5–7). Khi gửi dữ liệu đi, mỗi tầng bọc thêm tiêu đề Header (**Encapsulation**); khi nhận dữ liệu, máy đích bóc dần Header từ tầng 1 lên tầng 7 (**Decapsulation**).",
          "Hiểu rõ **TCP vs UDP** là chìa khóa cấu hình Firewall Windows Server: **TCP** thiết lập bắt tay 3 bước (`SYN → SYN-ACK → ACK`), đảm bảo truyền đủ gói tin theo thứ tự (dùng cho HTTP/S, SMB, RDP, LDAP); **UDP** gửi nhanh không bắt tay (dùng cho DNS query thông thường, DHCP, NTP, SMB over QUIC)."
        ],
        "versionDiff": "Windows Server 2022/2025 nâng cấp ngăn xếp TCP/IP với TLS 1.3 (Tầng 6/7) và giao thức QUIC chạy trên UDP 443 giúp tăng tốc và mã hóa kết nối hiện đại.",
        "glossary": [
          {
            "en": "Encapsulation / Decapsulation",
            "vi": "Đóng gói và mở gói tiêu đề dữ liệu qua các tầng mạng"
          },
          {
            "en": "TCP 3-Way Handshake",
            "vi": "Bắt tay 3 bước SYN → SYN-ACK → ACK thiết lập kết nối TCP tin cậy"
          },
          {
            "en": "PDU (Protocol Data Unit)",
            "vi": "Đơn vị dữ liệu đặc trưng ở mỗi tầng (Bit, Frame, Packet, Segment)"
          },
          {
            "en": "Port Number",
            "vi": "Số hiệu cổng (0–65535) định danh tiến trình/dịch vụ cụ thể trên máy chủ"
          }
        ],
        "diagram": {
          "title": "Đóng gói dữ liệu qua 7 tầng OSI & đối chiếu TCP/IP",
          "nodes": [
            "L7–L5 Application (Data: HTTP/DNS/SMB)",
            "L4 Transport (Segment: TCP/UDP Port)",
            "L3 Network (Packet: IP Nguồn/Đích)",
            "L2 Data Link (Frame: MAC + Switch)",
            "L1 Physical (Bit: Cáp đồng/Quang/Wi-Fi)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Bảng tra cứu Giao thức & Cổng + Mô phỏng OSI",
          "desc": "Bấm vào từng tầng OSI trong mô phỏng để xem tiêu đề gói tin, thiết bị hoạt động và các lỗi hay gặp tại tầng đó."
        },
        "steps": [
          "Tương tác trên mô phỏng OSI & TCP/IP bên dưới: theo dõi quá trình đóng gói (Encapsulation) một yêu cầu truy cập HTTPS cổng 443.",
          "Mở bảng tra cứu Cổng dịch vụ Windows Server (bấm `Ctrl+K` trên trang khóa học) để ghi nhớ 10 cổng vàng: 53, 67/68, 80, 88, 123, 389, 443, 445, 636, 3389.",
          "Chạy `Test-NetConnection` trên PowerShell Lab kiểm tra trạng thái cổng TCP 53 và 445."
        ],
        "powershell": {
          "cmd": "Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, State | Sort-Object LocalPort",
          "desc": "Liệt kê các cổng TCP mà máy chủ Windows Server đang mở lắng nghe dịch vụ (tương đương `netstat -ano`)."
        },
        "realExample": "Khi học sinh báo \"Không mở được trang web nội bộ `http://portal.school.example`\", SysAdmin kiểm tra theo tầng OSI: L1 (đèn cáp mạng sáng?), L3 (`ping 192.168.10.14` thông IP?), L4 (`Test-NetConnection -Port 80` cổng mở?), L7 (`nslookup` phân giải đúng DNS?).",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Ghép đúng 6 dịch vụ Windows Server (DNS, DHCP, IIS HTTPS, File SMB, RDP, Kerberos) với giao thức (TCP/UDP) và số hiệu cổng chuẩn."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Mô tả quy trình chẩn đoán sự cố theo hướng Bottom-Up (từ Tầng 1 lên Tầng 7) khi một máy trạm Windows 11 mất kết nối tới File Server."
        },
        "commonErrors": [
          {
            "err": "Nhầm lẫn Switch thông thường hoạt động ở Tầng 3 (IP) thay vì Tầng 2 (MAC).",
            "fix": "Switch L2 chuyển khung theo địa chỉ MAC; chỉ Router (hoặc Switch Layer 3) mới định tuyến gói tin IP giữa các mạng con khác nhau."
          },
          {
            "err": "Mở nhầm cổng UDP thay vì TCP (hoặc ngược lại) trên Firewall khi cấu hình dịch vụ (ví dụ RDP cần TCP 3389, còn DHCP cần UDP 67/68).",
            "fix": "Luôn kiểm tra kỹ giao thức tầng 4 (TCP vs UDP) trong bảng chuẩn IANA/Microsoft trước khi tạo Firewall Rule."
          }
        ],
        "securityNotes": "Chỉ mở đúng các cổng dịch vụ thực sự cần thiết trên Windows Defender Firewall; đóng hoàn toàn các giao thức truyền văn bản rõ không mã hóa như Telnet (23) hay FTP thường (21).",
        "quiz": [
          {
            "q": "Thứ tự ĐÚNG của 7 tầng mô hình OSI từ Tầng 1 (thấp nhất) lên Tầng 7 (cao nhất) là gì?",
            "opts": [
              "Physical → Data Link → Network → Transport → Session → Presentation → Application",
              "Application → Network → Transport → Physical → Data Link → Session → Presentation",
              "Physical → Network → Data Link → Transport → Presentation → Session → Application",
              "Data Link → Physical → Transport → Network → Session → Application → Presentation"
            ],
            "ans": 0,
            "exp": "Ghi nhớ nhanh: Please Do Not Throw Sausage Pizza Away (P-D-N-T-S-P-A)."
          },
          {
            "q": "Đơn vị dữ liệu (PDU) tại Tầng 2 (Data Link), Tầng 3 (Network) và Tầng 4 (Transport TCP) lần lượt là gì?",
            "opts": [
              "Frame, Packet và Segment",
              "Bit, Packet và Frame",
              "Segment, Frame và Bit",
              "Packet, Bit và Frame"
            ],
            "ans": 0,
            "exp": "L1: Bit • L2: Frame • L3: Packet • L4: Segment (TCP) / Datagram (UDP)."
          },
          {
            "q": "Switch L2 và Router hoạt động tương ứng ở hai tầng nào của mô hình OSI?",
            "opts": [
              "Switch L2 ở Tầng 2 (Data Link – MAC); Router ở Tầng 3 (Network – IP)",
              "Switch ở Tầng 7; Router ở Tầng 1",
              "Cả hai đều chỉ ở Tầng 1",
              "Switch ở Tầng 4; Router ở Tầng 2"
            ],
            "ans": 0,
            "exp": "Switch xử lý địa chỉ vật lý MAC trong LAN; Router định tuyến địa chỉ logic IP giữa các mạng."
          },
          {
            "q": "Quá trình thiết lập kết nối tin cậy của giao thức TCP gồm 3 bước (3-Way Handshake) theo thứ tự nào?",
            "opts": [
              "SYN → SYN-ACK → ACK",
              "ACK → FIN → RST",
              "DISCOVER → OFFER → REQUEST",
              "HELLO → OK → BYE"
            ],
            "ans": 0,
            "exp": "Bắt tay 3 bước đồng bộ số thứ tự và xác nhận hai chiều sẵn sàng trước khi truyền dữ liệu."
          },
          {
            "q": "Cặp giao thức và số hiệu cổng chuẩn cho dịch vụ chia sẻ tệp **SMB** và **Remote Desktop (RDP)** trên Windows Server lần lượt là gì?",
            "opts": [
              "TCP 445 (SMB) và TCP 3389 (RDP)",
              "UDP 53 và TCP 80",
              "TCP 25 và UDP 67",
              "TCP 21 và TCP 23"
            ],
            "ans": 0,
            "exp": "Nhớ chính xác cổng 445 và 3389 là yêu cầu cơ bản khi quản trị Windows Server & Firewall."
          },
          {
            "q": "Quá trình mỗi tầng mạng gắn thêm tiêu đề điều khiển (Header) vào dữ liệu trước khi truyền xuống tầng dưới được gọi là gì?",
            "opts": [
              "Encapsulation (Đóng gói dữ liệu)",
              "Decapsulation",
              "Fragmentation",
              "Broadcast"
            ],
            "ans": 0,
            "exp": "Ở máy nhận, quá trình ngược lại bóc dần Header gọi là Decapsulation."
          },
          {
            "q": "Giao thức **ICMP** (được lệnh `ping` sử dụng để kiểm tra thông mạch) hoạt động ở tầng nào của mô hình OSI?",
            "opts": [
              "Tầng 3 (Network)",
              "Tầng 7 (Application)",
              "Tầng 1 (Physical)",
              "Tầng 5 (Session)"
            ],
            "ans": 0,
            "exp": "ICMP đi kèm giao thức IP ở Tầng 3 để thông báo lỗi và chẩn đoán kết nối."
          },
          {
            "q": "Giao thức nào sau đây mặc định sử dụng **UDP** để tối ưu tốc độ phản hồi nhanh trong mạng LAN?",
            "opts": [
              "DHCP (UDP 67/68) và truy vấn DNS tiêu chuẩn (UDP 53)",
              "HTTPS (TCP 443)",
              "SMB truyền thống (TCP 445)",
              "SSH (TCP 22)"
            ],
            "ans": 0,
            "exp": "Truy vấn DNS nhỏ dùng UDP 53 (chuyển sang TCP 53 khi gói lớn hoặc Zone Transfer)."
          },
          {
            "q": "Phương pháp xử lý sự cố Bottom-Up bắt đầu kiểm tra từ tầng nào trước tiên?",
            "opts": [
              "Tầng 1 (Physical: kiểm tra cáp mạng, đèn card mạng NIC, nguồn điện Switch) rồi đi dần lên tầng trên",
              "Tầng 7 (cài lại ứng dụng ngay lập tức)",
              "Định dạng lại ổ cứng máy chủ",
              "Đổi tên miền Active Directory"
            ],
            "ans": 0,
            "exp": "Kiểm tra từ tầng vật lý giúp phát hiện ngay lỗi đơn giản như lỏng dây mạng mà không mất hàng giờ dò phần mềm!"
          },
          {
            "q": "Cổng chuẩn của dịch vụ **Kerberos** (xác thực Active Directory) và **LDAPS** (LDAP bảo mật qua TLS) lần lượt là bao nhiêu?",
            "opts": [
              "TCP/UDP 88 (Kerberos) và TCP 636 (LDAPS)",
              "TCP 80 và TCP 443",
              "UDP 67 và UDP 68",
              "TCP 110 và TCP 143"
            ],
            "ans": 0,
            "exp": "Kerberos 88, LDAP 389, LDAPS 636 là các cổng cốt lõi của Active Directory."
          }
        ],
        "summary": "Mô hình OSI và TCP/IP cung cấp ngôn ngữ chung và bản đồ phân tầng chuẩn xác để thiết kế mạng, cấu hình tường lửa và khoanh vùng xử lý sự cố nhanh chóng."
      },
      {
        "id": 6,
        "title": "Bài 6. Địa chỉ IPv4 và IPv6",
        "simId": "ws-sim-subnetting",
        "labModule": "netcalc",
        "objectives": [
          "Hiểu cấu trúc 32-bit (4 octet thập phân) của **IPv4** và cách chuyển đổi chính xác giữa hệ thập phân và nhị phân 8-bit.",
          "Phân biệt dải **IP Private (RFC 1918)**, **IP Public**, **Loopback (`127.0.0.1`)** và **APIPA (`169.254.x.x`)**.",
          "Hiểu cấu trúc 128-bit hệ thập lục phân của **IPv6**, quy tắc rút gọn địa chỉ IPv6 và các loại địa chỉ IPv6 phổ biến (`::1`, `fe80::`, `fc00::/7`)."
        ],
        "coreTheory": [
          "Địa chỉ **IPv4** dài **32 bit**, chia làm 4 nhóm 8 bit (octet) ngăn cách bởi dấu chấm, mỗi octet có giá trị từ `0` đến `255` (ví dụ `192.168.10.10` = `11000000.10101000.00001010.00001010`). Tổng không gian IPv4 chỉ khoảng 4,3 tỷ địa chỉ nên đã cạn kiệt trên Internet công cộng.",
          "Ba dải **IP Private (RFC 1918)** dùng miễn phí trong mạng nội bộ (không định tuyến trực tiếp trên Internet, cần NAT qua Router): **(1) `10.0.0.0/8`** (`10.0.0.0 – 10.255.255.255`), **(2) `172.16.0.0/12`** (`172.16.0.0 – 172.31.255.255`), **(3) `192.168.0.0/16`** (`192.168.0.0 – 192.168.255.255`). Hai dải đặc biệt cực quan trọng với SysAdmin: **`127.0.0.0/8` (`127.0.0.1`)** kiểm tra chính ngăn xếp TCP/IP cục bộ, và **`169.254.0.0/16` (APIPA)** mà Windows TỰ GÁN khi máy trạm không liên lạc được với DHCP Server!",
          "Địa chỉ **IPv6** dài **128 bit**, viết thành 8 nhóm 4 chữ số hệ 16 (hex) ngăn cách bởi dấu hai chấm `:`. Hai quy tắc rút gọn chuẩn: (1) bỏ các số `0` đứng đầu mỗi nhóm; (2) thay DUY NHẤT một chuỗi liên tiếp các nhóm `0000` bằng `::`. Các tiền tố cần nhớ: `::1/128` (Loopback), `fe80::/10` (Link-Local tự sinh trên mọi card mạng Windows Server), `fc00::/7` (Unique Local – tương đương IP Private) và `2000::/3` (Global Unicast)."
        ],
        "versionDiff": "Windows Server 2019/2022/2025 và Windows 11 bật sẵn **Dual-Stack (IPv4 + IPv6)** và ưu tiên IPv6 theo chuẩn Microsoft; không nên tắt hoàn toàn giao thức IPv6 trong Registry vì nhiều dịch vụ nội bộ Windows phụ thuộc vào IPv6 Loopback (`::1`).",
        "glossary": [
          {
            "en": "RFC 1918 Private IP",
            "vi": "Ba dải địa chỉ IPv4 nội bộ không định tuyến công khai trên Internet"
          },
          {
            "en": "APIPA (169.254.0.0/16)",
            "vi": "Địa chỉ IP tự cấp của Windows khi không liên lạc được với DHCP Server"
          },
          {
            "en": "Link-Local IPv6 (fe80::/10)",
            "vi": "Địa chỉ IPv6 nội bộ trên 1 liên kết, không đi qua Router"
          },
          {
            "en": "Dual-Stack",
            "vi": "Chế độ chạy song song đồng thời cả IPv4 và IPv6 trên cùng card mạng"
          }
        ],
        "diagram": {
          "title": "Phân loại không gian địa chỉ IPv4 & IPv6 trên Windows Server",
          "nodes": [
            "IPv4 32-bit (4 Octet)",
            "Private: 10/8, 172.16/12, 192.168/16",
            "Đặc biệt: 127.0.0.1 & APIPA 169.254/16",
            "IPv6 128-bit (8 nhóm Hex)",
            "IPv6: ::1, fe80:: (Link-Local), 2000::/3"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Công cụ tính toán mạng (Network Calculator)",
          "desc": "Nhập bất kỳ địa chỉ IPv4 nào để đổi tức thời sang nhị phân 32-bit và nhận diện Private/Public/APIPA/Loopback."
        },
        "steps": [
          "Mở Công cụ tính toán mạng (Network Calculator) trong Windows Server Lab hoặc ngay trên mô phỏng bên dưới.",
          "Nhập `192.168.10.10`, `172.20.5.1`, `169.254.12.8` và `8.8.8.8` để quan sát dạng nhị phân 32-bit và phân loại chính xác.",
          "Chạy `Get-NetIPAddress` trên PowerShell Lab để xem các địa chỉ IPv4 và IPv6 của máy chủ `DC01`."
        ],
        "powershell": {
          "cmd": "Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress, PrefixLength",
          "desc": "Hiển thị toàn bộ địa chỉ IPv4 và độ dài tiền tố CIDR trên máy chủ Windows Server."
        },
        "realExample": "Khi học sinh gọi báo \"Máy em có mạng chấm than vàng, không vào được file server\", bạn chạy `ipconfig` thấy máy mang IP `169.254.88.14` → kết luận ngay 99% máy không nhận được IP từ DHCP Server!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Đổi 3 địa chỉ IPv4 sang nhị phân 32-bit và phân loại Private/Public/APIPA: `10.10.1.5`, `169.254.45.9`, `172.32.1.1`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Rút gọn chính xác địa chỉ IPv6: `2001:0db8:0000:0000:0000:00a0:0000:0001` và chỉ ra vì sao không được dùng dấu `::` hai lần trong cùng một địa chỉ."
        },
        "commonErrors": [
          {
            "err": "Nhầm `172.32.0.1` là IP Private (thực tế dải Private chỉ từ `172.16.0.0` đến `172.31.255.255`!).",
            "fix": "Ghi nhớ chính xác giới hạn của 3 dải RFC 1918: `10.x`, `172.16–31.x`, `192.168.x`."
          },
          {
            "err": "Dùng ký hiệu `::` hai lần khi rút gọn IPv6 (ví dụ `2001:db8::a0::1`) gây mơ hồ độ dài 128 bit.",
            "fix": "Chuẩn RFC 5952 chỉ cho phép dùng `::` TỐI ĐA 1 lần duy nhất cho chuỗi nhóm `0` dài nhất."
          }
        ],
        "securityNotes": "Không dùng bừa bãi dải IP Public thật của tổ chức khác (như `8.8.8.0/24` hay `1.1.1.0/24`) cho mạng nội bộ vì sẽ gây lỗi định tuyến và sự cố truy cập dịch vụ công cộng!",
        "quiz": [
          {
            "q": "Địa chỉ nào dưới đây thuộc dải **IPv4 Private (RFC 1918)**?",
            "opts": [
              "172.24.10.5",
              "172.32.10.5",
              "192.169.1.1",
              "11.0.0.1"
            ],
            "ans": 0,
            "exp": "Dải Private lớp B chuẩn là `172.16.0.0 – 172.31.255.255`; `172.32.x.x` là IP Public!"
          },
          {
            "q": "Khi chạy `ipconfig` trên máy trạm Windows 11 và thấy địa chỉ `169.254.42.19`, điều đó cho biết dấu hiệu sự cố gì?",
            "opts": [
              "Máy trạm đã bật nhận IP động nhưng KHÔNG liên lạc được với DHCP Server nên tự gán địa chỉ APIPA",
              "Máy trạm đang kết nối Internet tốc độ cao",
              "Máy trạm là Domain Controller",
              "Ổ cứng máy trạm bị đầy"
            ],
            "ans": 0,
            "exp": "APIPA (`169.254.0.0/16`) là manh mối vàng trong xử lý sự cố DHCP."
          },
          {
            "q": "Địa chỉ IPv4 có độ dài bao nhiêu bit, còn địa chỉ IPv6 có độ dài bao nhiêu bit?",
            "opts": [
              "IPv4 dài 32 bit; IPv6 dài 128 bit",
              "IPv4 dài 16 bit; IPv6 dài 64 bit",
              "IPv4 dài 64 bit; IPv6 dài 128 bit",
              "Cả hai đều 32 bit"
            ],
            "ans": 0,
            "exp": "128 bit của IPv6 cung cấp không gian địa chỉ khổng lồ $2^{128}$."
          },
          {
            "q": "Biểu diễn nhị phân 8-bit của số thập phân `192` là gì?",
            "opts": [
              "11000000",
              "10101000",
              "11110000",
              "10000001"
            ],
            "ans": 0,
            "exp": "$192 = 128 + 64 = 2^7 + 2^6 \\rightarrow 11000000_2$."
          },
          {
            "q": "Địa chỉ Loopback dùng để kiểm tra ngăn xếp mạng cục bộ trên IPv4 và IPv6 lần lượt là gì?",
            "opts": [
              "`127.0.0.1` và `::1`",
              "`0.0.0.0` và `fe80::1`",
              "`192.168.1.1` và `2001::1`",
              "`255.255.255.255` và `ff02::1`"
            ],
            "ans": 0,
            "exp": "Ping `127.0.0.1` hoặc `::1` kiểm tra TCP/IP của chính máy hiện tại."
          },
          {
            "q": "Tiền tố địa chỉ IPv6 `fe80::/10` thuộc loại địa chỉ nào?",
            "opts": [
              "Link-Local (tự sinh cho giao tiếp nội bộ trên cùng phân đoạn mạng, không đi qua Router)",
              "Global Unicast công khai Internet",
              "Broadcast",
              "Loopback"
            ],
            "ans": 0,
            "exp": "Mọi card mạng Windows Server/Windows 11 đều tự có một địa chỉ `fe80::...`."
          },
          {
            "q": "Cách rút gọn HỢP LỆ của địa chỉ IPv6 `2001:0db8:0000:0000:0000:0000:0000:0005` là gì?",
            "opts": [
              "`2001:db8::5`",
              "`2001:db8:::5`",
              "`2001:db8::00::5`",
              "`2001:0db8:5`"
            ],
            "ans": 0,
            "exp": "Bỏ số 0 đầu nhóm (`0db8 → db8`, `0005 → 5`) và gộp chuỗi nhóm 0 liên tiếp bằng duy nhất một `::`."
          },
          {
            "q": "Tại sao Microsoft khuyến cáo KHÔNG nên vô hiệu hóa hoàn toàn giao thức IPv6 trong Registry của Windows Server?",
            "opts": [
              "Vì Windows Server được thiết kế và kiểm thử với IPv6 bật sẵn; tắt hoàn toàn có thể làm lỗi một số thành phần nội bộ",
              "Vì IPv4 đã bị xóa khỏi Windows Server 2022",
              "Vì tắt IPv6 làm mất màn hình",
              "Vì không ảnh hưởng gì nhưng tốn thời gian"
            ],
            "ans": 0,
            "exp": "Nếu chưa triển khai IPv6 toàn mạng, chỉ ưu tiên IPv4 thay vì vô hiệu hóa hoàn toàn IPv6."
          },
          {
            "q": "Địa chỉ nào sau đây KHÔNG hợp lệ trong chuẩn IPv4?",
            "opts": [
              "`192.168.256.1` (octet thứ 3 vượt quá giá trị tối đa 255)",
              "`10.0.0.1`",
              "`172.16.254.254`",
              "`192.168.0.1`"
            ],
            "ans": 0,
            "exp": "Mỗi octet 8-bit chỉ nhận giá trị từ `0` đến `255`."
          },
          {
            "q": "Lệnh PowerShell nào dùng để xem danh sách địa chỉ IP đang gán trên các card mạng của Windows Server?",
            "opts": [
              "`Get-NetIPAddress`",
              "`Show-AllIP`",
              "`Get-ADIP`",
              "`List-Network`"
            ],
            "ans": 0,
            "exp": "`Get-NetIPAddress` thuộc module `NetTCPIP` tích hợp sẵn từ Windows Server 2012 trở đi."
          }
        ],
        "summary": "Nắm vững nhị phân IPv4, 3 dải IP Private, dấu hiệu chẩn đoán APIPA `169.254.x.x` và cấu trúc IPv6 là nền tảng không thể thiếu của mọi quản trị viên Windows Server."
      },
      {
        "id": 7,
        "title": "Bài 7. Subnet Mask, CIDR và chia mạng con",
        "simId": "ws-sim-subnetting",
        "labModule": "netcalc",
        "objectives": [
          "Tính nhanh và chính xác **Network Address**, **Broadcast Address**, **Subnet Mask**, **số Host khả dụng** và **dải IP sử dụng** từ ký hiệu CIDR (`/n`).",
          "Thực hành chia mạng con theo **FLSM** (mặt nạ cố định) và **VLSM** (mặt nạ biến đổi tiết kiệm IP cho từng phòng ban/phòng máy).",
          "Xử lý chuẩn các trường hợp đặc biệt **`/31` (RFC 3021 Point-to-Point)** và **`/32` (Host Route)** cùng phép kiểm tra hai IP có cùng mạng hay không."
        ],
        "coreTheory": [
          "**Subnet Mask** (và dạng viết gọn **CIDR `/n`**) cho biết trong 32 bit IPv4 có bao nhiêu bit đầu (`n` bit 1) thuộc **Phần Mạng (Network ID)** và bao nhiêu bit còn lại (`h = 32 - n` bit 0) thuộc **Phần Máy Trạm (Host ID)**. Khi thực hiện phép toán bit **IP AND Subnet Mask**, ta thu được ngay **Network Address**! Ví dụ `/24` = `255.255.255.0` có `h = 8` bit host → $2^8 - 2 = 254$ địa chỉ khả dụng (trừ 1 địa chỉ mạng và 1 địa chỉ Broadcast).",
          "Hai phương pháp chia mạng con (Subnetting): **(1) FLSM (Fixed-Length Subnet Mask)** chia đều thành các mạng con bằng nhau (dễ tính nhưng dễ lãng phí IP); **(2) VLSM (Variable-Length Subnet Mask)** sắp xếp các yêu cầu từ **nhiều host nhất xuống ít host nhất** rồi chọn tiền tố `/n` vừa khít $2^{32-n} - 2 ge \text{số host}$ (ví dụ: Phòng máy 120 PC dùng `/25` = 126 host; Khối GV 20 PC dùng `/27` = 30 host; Liên kết giữa 2 Router chỉ cần 2 IP dùng `/30` hoặc `/31`!).",
          "**Trường hợp đặc biệt quan trọng**: Với **`/31`** (theo **RFC 3021** dùng cho kết nối điểm–điểm giữa 2 Router), không dùng địa chỉ Network/Broadcast nên có đúng **2 địa chỉ khả dụng**; với **`/32`** (`255.255.255.255`), chỉ định danh duy nhất **1 máy chủ cụ thể** (dùng trong quy tắc Firewall và bảng định tuyến Host Route)."
        ],
        "versionDiff": "Các cmdlet PowerShell của Windows Server (`New-NetIPAddress -PrefixLength 24`, `Add-DhcpServerv4Scope`) sử dụng trực tiếp ký hiệu CIDR hoặc Subnet Mask chuẩn, hỗ trợ đầy đủ cả `/31` và `/32` trong định tuyến và Firewall.",
        "glossary": [
          {
            "en": "CIDR (Classless Inter-Domain Routing)",
            "vi": "Định tuyến liên miền không phân lớp, biểu diễn bằng tiền tố `/n`"
          },
          {
            "en": "FLSM / VLSM",
            "vi": "Chia mạng con mặt nạ cố định (FLSM) và mặt nạ biến đổi độ dài (VLSM)"
          },
          {
            "en": "Network / Broadcast Address",
            "vi": "Địa chỉ đầu tiên (định danh mạng) và cuối cùng (quảng bá toàn mạng con)"
          },
          {
            "en": "RFC 3021 (/31)",
            "vi": "Chuẩn sử dụng mạng con /31 cho đường nối điểm–điểm 2 Router với 2 IP khả dụng"
          }
        ],
        "diagram": {
          "title": "Minh họa chia mạng con VLSM từ 192.168.100.0/24",
          "nodes": [
            "Gốc: 192.168.100.0/24 (254 host)",
            "Phòng máy (120 PC) → .0/25 (126 host)",
            "Giáo viên (25 PC) → .128/27 (30 host)",
            "Server (12 máy) → .160/28 (14 host)",
            "Link Router (2 IP) → .176/30 (2 host)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Network Calculator (IPv4 / FLSM / VLSM / Same-Subnet)",
          "desc": "Thử nhập IP + CIDR bất kỳ, chạy bộ chia VLSM tự động và xem lời giải từng bước bằng tiếng Việt."
        },
        "steps": [
          "Mở Công cụ tính toán mạng (Network Calculator) bên dưới hoặc trong Windows Server Lab.",
          "Thử tính `192.168.20.45/26`, sau đó thử các trường hợp đặc biệt `10.0.0.0/31` và `192.168.10.10/32`.",
          "Chuyển sang tab **Chia mạng con VLSM**, nhập mạng gốc `192.168.100.0/24` và danh sách nhu cầu `120, 25, 12, 2` để xem cách cấp phát từng bước không chồng lấn!"
        ],
        "powershell": {
          "cmd": "New-NetIPAddress -InterfaceAlias \"Ethernet0\" -IPAddress 192.168.10.10 -PrefixLength 24 -DefaultGateway 192.168.10.1",
          "desc": "Cấu hình địa chỉ IPv4 tĩnh kèm độ dài tiền tố CIDR `/24` và Default Gateway trên Windows Server."
        },
        "realExample": "Một trường học được cấp 1 dải `192.168.50.0/24` cần chia cho 4 khu vực: Phòng máy (100 máy), Văn phòng (28 máy), Máy chủ (10 máy), Liên kết WAN nội bộ (2 IP) → áp dụng VLSM (`/25`, `/27`, `/28`, `/30`) vừa đủ sạch đẹp và còn dư địa chỉ mở rộng!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Dùng Network Calculator tính Network Address, Broadcast Address và dải Host khả dụng cho `172.16.10.130/26` và kiểm tra xem nó có cùng mạng với `172.16.10.190/26` không."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Chia dải `10.20.0.0/24` bằng VLSM cho 4 phòng ban cần lần lượt: 60, 28, 12 và 6 máy trạm; đối chiếu kết quả bằng công cụ VLSM của CodeHub."
        },
        "commonErrors": [
          {
            "err": "Chia VLSM theo thứ tự ngẫu nhiên (chia mạng nhỏ trước mạng lớn) gây chồng lấn hoặc không căn đúng biên nhị phân!",
            "fix": "Nguyên tắc bất di bất dịch của VLSM: LUÔN sắp xếp nhu cầu từ **LỚN NHẤT xuống NHỎ NHẤT** trước khi cấp phát."
          },
          {
            "err": "Gán địa chỉ mạng (ví dụ `.0` hay `.64` ở `/26`) hoặc địa chỉ Broadcast (`.63` hay `.127` ở `/26`) cho máy chủ.",
            "fix": "Luôn kiểm tra Network Address và Broadcast Address của mạng con — chỉ gán các IP nằm giữa dải First Usable đến Last Usable."
          }
        ],
        "securityNotes": "Trong quy tắc Firewall Windows Server, dùng tiền tố `/32` (ví dụ `192.168.10.50/32`) để giới hạn quyền truy cập RDP/WinRM chỉ cho duy nhất 1 máy trạm quản trị (PAW) cụ thể!",
        "quiz": [
          {
            "q": "Mặt nạ mạng con (Subnet Mask) tương ứng với ký hiệu CIDR `/26` là gì?",
            "opts": [
              "255.255.255.192",
              "255.255.255.128",
              "255.255.255.224",
              "255.255.255.240"
            ],
            "ans": 0,
            "exp": "`/26` có thêm 2 bit 1 ở octet cuối: $128 + 64 = 192$."
          },
          {
            "q": "Một mạng con `/27` có bao nhiêu địa chỉ Host khả dụng tối đa cho các máy tính?",
            "opts": [
              "30 host ($2^5 - 2 = 30$)",
              "32 host",
              "62 host",
              "14 host"
            ],
            "ans": 0,
            "exp": "Số bit host $h = 32 - 27 = 5 \\Rightarrow 2^5 - 2 = 30$."
          },
          {
            "q": "Cho IP `192.168.1.75/26`. Địa chỉ mạng (Network Address) và Broadcast Address của mạng con này là gì?",
            "opts": [
              "Network: `192.168.1.64` • Broadcast: `192.168.1.127`",
              "Network: `192.168.1.0` • Broadcast: `192.168.1.255`",
              "Network: `192.168.1.64` • Broadcast: `192.168.1.128`",
              "Network: `192.168.1.72` • Broadcast: `192.168.1.79`"
            ],
            "ans": 0,
            "exp": "Bước nhảy `/26` là $256 - 192 = 64$; 75 nằm trong khối `64..127`."
          },
          {
            "q": "Hai máy `192.168.10.60/26` và `192.168.10.70/26` có nằm trong CÙNG một mạng con không?",
            "opts": [
              "KHÔNG! Máy 1 thuộc mạng `.0/26` (`0..63`), còn Máy 2 thuộc mạng `.64/26` (`64..127`)",
              "Có, vì cùng bắt đầu bằng `192.168.10`",
              "Có, vì cả hai đều là số chẵn",
              "Không thể xác định"
            ],
            "ans": 0,
            "exp": "Muốn giao tiếp giữa hai máy này bắt buộc phải đi qua Router / Default Gateway!"
          },
          {
            "q": "Quy tắc quan trọng nhất khi thực hiện chia mạng con **VLSM** là gì?",
            "opts": [
              "Luôn sắp xếp các mạng con theo nhu cầu số Host từ LỚN NHẤT đến NHỎ NHẤT trước khi chia",
              "Chia mạng nhỏ nhất trước",
              "Mọi mạng con đều phải có cùng Subnet Mask",
              "Không cần trừ địa chỉ mạng và Broadcast"
            ],
            "ans": 0,
            "exp": "Chia từ lớn đến nhỏ đảm bảo căn đúng ranh giới lũy thừa 2 không bao giờ chồng lấn."
          },
          {
            "q": "Để cấp đủ IP cho một phòng máy có **50 máy tính** mà tiết kiệm địa chỉ nhất, cần chọn tiền tố CIDR nào?",
            "opts": [
              "`/26` (62 host khả dụng)",
              "`/27` (chỉ có 30 host — thiếu!)",
              "`/25` (126 host — thừa nhiều)",
              "`/28` (14 host)"
            ],
            "ans": 0,
            "exp": "$2^6 - 2 = 62 \\ge 50 \\Rightarrow 32 - 6 = 26$."
          },
          {
            "q": "Theo chuẩn **RFC 3021**, mạng con `/31` được dùng trong tình huống nào và có bao nhiêu địa chỉ khả dụng?",
            "opts": [
              "Dùng cho liên kết điểm–điểm (Point-to-Point) giữa 2 Router với đúng 2 địa chỉ khả dụng",
              "Có 0 địa chỉ dùng được",
              "Có 4 địa chỉ dùng được",
              "Dùng cho phòng máy 31 máy"
            ],
            "ans": 0,
            "exp": "RFC 3021 loại bỏ nhu cầu địa chỉ Network/Broadcast trên liên kết điểm–điểm /31."
          },
          {
            "q": "Ký hiệu `192.168.10.10/32` trong quy tắc Firewall hoặc bảng định tuyến mang ý nghĩa gì?",
            "opts": [
              "Chỉ duy nhất đúng 1 địa chỉ máy chủ cụ thể `192.168.10.10` (Host Route)",
              "Toàn bộ mạng `192.168.10.0`",
              "32 máy trạm liên tiếp",
              "Địa chỉ Broadcast"
            ],
            "ans": 0,
            "exp": "`/32` khóa chặt tất cả 32 bit nên chỉ khớp duy nhất 1 host."
          },
          {
            "q": "Phép toán logic bit nào được máy tính thực hiện giữa **IP Address** và **Subnet Mask** để tìm ra **Network Address**?",
            "opts": [
              "Phép AND từng bit (`IP AND Mask`)",
              "Phép OR từng bit",
              "Phép XOR",
              "Phép cộng thập phân"
            ],
            "ans": 0,
            "exp": "Mọi bit host (ứng với 0 trong Mask) đều về 0, còn bit mạng giữ nguyên."
          },
          {
            "q": "Khác biệt chính giữa **FLSM** và **VLSM** là gì?",
            "opts": [
              "FLSM chia các mạng con có kích thước bằng nhau; VLSM cho phép mỗi mạng con có độ dài mặt nạ khác nhau tùy số lượng host thực tế",
              "FLSM chỉ dùng cho IPv6",
              "VLSM chỉ dùng trong Workgroup",
              "Hai phương pháp giống hệt nhau"
            ],
            "ans": 0,
            "exp": "VLSM tận dụng tối đa không gian địa chỉ IPv4."
          }
        ],
        "summary": "Subnet Mask, CIDR và chia mạng con FLSM/VLSM giúp quy hoạch IP khoa học, không lãng phí và hiểu tận gốc lý do hai máy có liên lạc trực tiếp được với nhau hay không."
      },
      {
        "id": 8,
        "title": "Bài 8. Gateway, Router, Switch và các dịch vụ mạng",
        "simId": "ws-sim-client-server",
        "labModule": "topology",
        "objectives": [
          "Giải thích chính xác vai trò của **Switch**, **Router**, **Default Gateway**, **ARP** và **NAT** khi gói tin đi trong LAN và ra ngoài mạng khác.",
          "Mô tả chính xác sự khác nhau giữa quá trình truyền gói tin **trong cùng Subnet** (dùng ARP trực tiếp) vs **khác Subnet** (chuyển tới MAC của Default Gateway).",
          "Nhận diện mối quan hệ phối hợp giữa 4 dịch vụ mạng hạ tầng thiết yếu: **ARP, DHCP, DNS và NAT/Routing**."
        ],
        "coreTheory": [
          "**Switch (Tầng 2)** học bảng địa chỉ **MAC (CAM Table)** để chuyển khung dữ liệu trực tiếp tới đúng cổng cắm máy đích trong cùng một mạng LAN (Broadcast Domain). Khi máy A muốn gửi gói tin cho máy B ở **cùng Subnet** nhưng chưa biết MAC của B, A phát gói quảng bá **ARP Request** (\"Ai có IP `192.168.10.12` hãy cho tôi MAC?\") và B trả lời **ARP Reply**.",
          "**Default Gateway** chính là địa chỉ IP cổng giao tiếp nội bộ của **Router** (ví dụ `192.168.10.1`) đóng vai trò \"cánh cửa\" đưa gói tin ra khỏi mạng LAN hiện tại sang mạng con khác hoặc ra Internet! Khi máy A kiểm tra thấy IP đích nằm **KHÁC Subnet**, A sẽ gói địa chỉ IP đích giữ nguyên nhưng đặt **MAC đích là MAC của Default Gateway**, nhờ Router tra **Bảng định tuyến (Routing Table)** để chuyển tiếp chặng kế tiếp!",
          "Để hàng trăm máy trạm dùng **IP Private** (`192.168.x.x`) truy cập được Internet công cộng, Router biên thực hiện **NAT / PAT (Network/Port Address Translation)** chuyển đổi nhiều IP Private ra 1 IP Public duy nhất của đường truyền ISP."
        ],
        "versionDiff": "Windows Server 2019/2022/2025 tích hợp sẵn vai trò **Routing and Remote Access Service (RRAS)** cho phép chính máy chủ Windows Server đóng vai trò Router, NAT hoặc VPN Gateway trong môi trường doanh nghiệp và Lab.",
        "glossary": [
          {
            "en": "Default Gateway",
            "vi": "Địa chỉ IP cổng Router mặc định đưa lưu lượng ra ngoài Subnet hiện tại"
          },
          {
            "en": "ARP (Address Resolution Protocol)",
            "vi": "Giao thức phân giải từ địa chỉ IP sang địa chỉ vật lý MAC trong LAN"
          },
          {
            "en": "NAT / PAT",
            "vi": "Dịch địa chỉ mạng giúp nhiều máy IP Private dùng chung IP Public ra Internet"
          },
          {
            "en": "Routing Table",
            "vi": "Bảng định tuyến quyết định đường đi tiếp theo (Next Hop) cho gói tin IP"
          }
        ],
        "diagram": {
          "title": "Đường đi gói tin qua Switch, Default Gateway (Router) & NAT",
          "nodes": [
            "PC (192.168.20.10)",
            "Switch L2 (Tra MAC)",
            "Default Gateway (192.168.20.1)",
            "Router + NAT",
            "Server VLAN / Internet"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Network Topology Designer → Mô phỏng gói tin ARP/ICMP",
          "desc": "Chọn giao thức ARP hoặc ICMP và bấm Chạy từng bước để xem gói tin đi qua Switch và Router."
        },
        "steps": [
          "Mở Network Topology Designer trong Windows Server Lab, chọn 1 máy trạm và kiểm tra trường `Default Gateway`.",
          "Thử chạy mô phỏng gói tin **ICMP (Ping)** giữa 2 máy cùng Subnet và giữa 2 máy khác Subnet qua Router.",
          "Thử cố tình sửa sai Default Gateway của máy trạm rồi kiểm tra kết nối sang mạng khác để hiểu lỗi kinh điển ngoài thực tế."
        ],
        "powershell": {
          "cmd": "Get-NetRoute -AddressFamily IPv4 | Where-Object DestinationPrefix -eq \"0.0.0.0/0\"",
          "desc": "Kiểm tra tuyến mặc định (Default Gateway `0.0.0.0/0`) đang cấu hình trên máy chủ Windows."
        },
        "realExample": "Phòng máy 01 vẫn ping được nhau và truy cập được máy in trong cùng phòng, nhưng KHÔNG vào được File Server ở VLAN khác lẫn Internet → kiểm tra ngay `ipconfig` phát hiện cấu hình thiếu hoặc sai **Default Gateway**!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Dùng lệnh `Get-NetIPConfiguration` trong PowerShell Lab để xác định địa chỉ IP, Subnet Mask, Default Gateway và DNS của máy chủ `DC01`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab (tình huống sai Default Gateway), chẩn đoán bằng `ipconfig`/`ping`/`tracert` mô phỏng và sửa lại đúng Gateway."
        },
        "commonErrors": [
          {
            "err": "Cấu hình địa chỉ Default Gateway nằm KHÁC Subnet với địa chỉ IP của máy tính (ví dụ IP `192.168.20.10/24` nhưng Gateway lại gõ `192.168.10.1`)!",
            "fix": "Default Gateway BẮT BUỘC phải là một địa chỉ nằm trong CÙNG Subnet với máy trạm."
          },
          {
            "err": "Quên rằng tắt Firewall sai cách hay chặn ICMP khiến `ping` không trả lời dù dịch vụ Web/File vẫn hoạt động.",
            "fix": "Dùng `Test-NetConnection -Port <cổng>` thay vì chỉ dựa vào mỗi ICMP `ping`."
          }
        ],
        "securityNotes": "Trên Switch doanh nghiệp, bật các tính năng bảo vệ tầng 2 như Dynamic ARP Inspection (DAI) và DHCP Snooping để chống giả mạo ARP Spoofing và Rogue DHCP Server.",
        "quiz": [
          {
            "q": "Khi máy trạm `192.168.20.10/24` gửi gói tin tới máy chủ `192.168.10.10/24` (khác mạng con), máy trạm sẽ chuyển gói tin tới địa chỉ MAC của thiết bị nào trước tiên?",
            "opts": [
              "Địa chỉ MAC của **Default Gateway** (`192.168.20.1`)",
              "Địa chỉ MAC trực tiếp của máy chủ `192.168.10.10`",
              "Địa chỉ MAC của DNS Server ở mạng khác",
              "Bỏ qua địa chỉ MAC"
            ],
            "ans": 0,
            "exp": "Khác Subnet luôn phải gửi tới Default Gateway để Router định tuyến sang mạng đích."
          },
          {
            "q": "Giao thức **ARP (Address Resolution Protocol)** thực hiện nhiệm vụ gì trong mạng IPv4?",
            "opts": [
              "Tìm địa chỉ vật lý **MAC** tương ứng với một địa chỉ **IP** đã biết trong cùng mạng LAN",
              "Phân giải tên miền thành địa chỉ IP",
              "Cấp phát địa chỉ IP động",
              "Mã hóa trang web HTTPS"
            ],
            "ans": 0,
            "exp": "ARP nối cầu giữa Tầng 3 (IP) và Tầng 2 (MAC)."
          },
          {
            "q": "Một máy trạm có IP `192.168.20.15/24`, nhưng cấu hình **Default Gateway bị bỏ trống**. Máy trạm này vẫn làm được việc nào sau đây?",
            "opts": [
              "Vẫn liên lạc bình thường với các máy tính khác nằm CÙNG mạng `192.168.20.0/24`, nhưng không ra được mạng khác hoặc Internet",
              "Không bật được nguồn Windows",
              "Vẫn truy cập Internet bình thường",
              "Không thể ping `127.0.0.1`"
            ],
            "ans": 0,
            "exp": "Giao tiếp nội bộ trong cùng Subnet không cần đi qua Default Gateway."
          },
          {
            "q": "Cơ chế **NAT / PAT** trên Router biên giúp giải quyết bài toán thực tế nào?",
            "opts": [
              "Cho phép hàng trăm máy dùng IP Private trong mạng nội bộ chia sẻ chung 1 địa chỉ IP Public để truy cập Internet",
              "Tăng tốc độ ổ cứng SSD",
              "Tự động tạo tài khoản Active Directory",
              "Chia nhỏ 1 ổ đĩa thành 4 phân vùng"
            ],
            "ans": 0,
            "exp": "NAT/PAT vừa giải quyết cạn kiệt IPv4 vừa che giấu cấu trúc IP nội bộ."
          },
          {
            "q": "Trong bảng định tuyến IPv4, tuyến mặc định (Default Route) trỏ ra Default Gateway có đích (Destination Prefix) là gì?",
            "opts": [
              "`0.0.0.0/0`",
              "`127.0.0.1/32`",
              "`255.255.255.255/32`",
              "`169.254.0.0/16`"
            ],
            "ans": 0,
            "exp": "`0.0.0.0/0` khớp với mọi địa chỉ không có tuyến cụ thể hơn."
          },
          {
            "q": "Điều kiện BẮT BUỘC đối với địa chỉ IP của Default Gateway được gán cho một máy trạm là gì?",
            "opts": [
              "Phải nằm trong CÙNG Subnet với địa chỉ IP của máy trạm đó",
              "Phải là một địa chỉ IP Public ở Mỹ",
              "Phải trùng hệt với IP của chính máy trạm",
              "Luôn phải kết thúc bằng `.255`"
            ],
            "ans": 0,
            "exp": "Máy trạm chỉ gửi được gói tin tới Gateway nằm cùng phân đoạn LAN với mình."
          },
          {
            "q": "Lệnh dòng lệnh nào hiển thị danh sách các chặng Router (hops) mà gói tin đi qua từ máy trạm đến máy chủ đích trên Windows?",
            "opts": [
              "`tracert <đích>` (hoặc `Test-NetConnection -TraceRoute`)",
              "`format c:`",
              "`mkdir`",
              "`dir`"
            ],
            "ans": 0,
            "exp": "Tracert tận dụng trường TTL của gói ICMP để dò từng chặng Router."
          },
          {
            "q": "Bảng địa chỉ MAC mà Switch xây dựng tự động bằng cách quan sát MAC nguồn của các khung tin đi vào từng cổng gọi là gì?",
            "opts": [
              "MAC Address Table (hay CAM Table)",
              "DNS Forward Zone",
              "DHCP Reservation Table",
              "Active Directory Schema"
            ],
            "ans": 0,
            "exp": "Nhờ bảng MAC, Switch gửi khung đích danh tới đúng cổng thay vì phát tràn như Hub cũ."
          },
          {
            "q": "Tính năng nào trên Windows Server cho phép chính máy chủ đóng vai trò định tuyến (Router) và NAT?",
            "opts": [
              "RRAS (Routing and Remote Access Service)",
              "IIS Web Server",
              "Print Server",
              "Windows Server Backup"
            ],
            "ans": 0,
            "exp": "RRAS thuộc Role Remote Access của Windows Server."
          },
          {
            "q": "Tấn công **ARP Spoofing** khai thác điểm yếu nào của giao thức ARP?",
            "opts": [
              "ARP không có cơ chế xác thực nên kẻ xấu trong LAN có thể phát gói ARP Reply giả mạo mình là Default Gateway để nghe lén (MITM)",
              "ARP dùng mật khẩu quá dài",
              "ARP chỉ chạy trên cáp quang",
              "ARP chỉ chạy trên IPv6"
            ],
            "ans": 0,
            "exp": "Dynamic ARP Inspection (DAI) trên Switch doanh nghiệp là biện pháp phòng chống hiệu quả."
          }
        ],
        "summary": "Switch kết nối nội bộ bằng MAC/ARP, còn Router và Default Gateway kết nối liên mạng bằng IP/Routing Table — nắm vững luồng gói tin này giúp giải quyết 70% sự cố mất mạng."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 2 – Kiến thức Mạng Máy Tính",
      "questions": [
        {
          "q": "Switch L2 và Router hoạt động tương ứng ở hai tầng nào của mô hình OSI?",
          "opts": [
            "Tầng 2 (Data Link) và Tầng 3 (Network)",
            "Tầng 1 và Tầng 4",
            "Tầng 3 và Tầng 7",
            "Tầng 5 và Tầng 6"
          ],
          "ans": 0,
          "exp": "Switch xử lý Frame/MAC; Router xử lý Packet/IP."
        },
        {
          "q": "Ba dải địa chỉ IPv4 Private theo RFC 1918 là gì?",
          "opts": [
            "`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`",
            "`10.0.0.0/8`, `172.32.0.0/12`, `192.169.0.0/16`",
            "`127.0.0.0/8`, `169.254.0.0/16`, `8.8.8.0/24`",
            "Chỉ có `192.168.1.0/24`"
          ],
          "ans": 0,
          "exp": "Ghi nhớ đúng giới hạn `172.16–31.x.x`."
        },
        {
          "q": "Mạng con `/25` có bao nhiêu địa chỉ Host khả dụng?",
          "opts": [
            "126 host ($2^7 - 2$)",
            "128 host",
            "62 host",
            "254 host"
          ],
          "ans": 0,
          "exp": "7 bit host cho $128 - 2 = 126$ host khả dụng."
        },
        {
          "q": "Địa chỉ `169.254.10.22` tự xuất hiện trên máy trạm Windows 11 chứng tỏ điều gì?",
          "opts": [
            "Máy không nhận được IP từ DHCP Server nên tự cấp APIPA",
            "Máy đã Join Domain thành công",
            "Máy có tốc độ mạng 10 Gbps",
            "Địa chỉ của DNS Server"
          ],
          "ans": 0,
          "exp": "APIPA là dấu hiệu chuẩn để kiểm tra dịch vụ DHCP hoặc cáp mạng."
        },
        {
          "q": "Giao thức phân giải địa chỉ IP sang địa chỉ MAC trong cùng mạng LAN là gì?",
          "opts": [
            "ARP",
            "DNS",
            "SMTP",
            "RDP"
          ],
          "ans": 0,
          "exp": "ARP phân giải IP → MAC; DNS phân giải Tên miền → IP."
        }
      ]
    }
  },
  {
    "id": 3,
    "title": "Chương 3. Cài đặt Windows Server",
    "desc": "Yêu cầu phần cứng, cài đặt Desktop Experience và Server Core, cùng danh sách cấu hình bắt buộc ngay sau khi cài đặt.",
    "lessons": [
      {
        "id": 9,
        "title": "Bài 9. Yêu cầu phần cứng và chuẩn bị môi trường",
        "simId": "ws-sim-install",
        "labModule": "setup",
        "objectives": [
          "Nắm chính xác yêu cầu phần cứng tối thiểu và khuyến nghị thực tế cho **Windows Server 2019, 2022 và 2025** theo tài liệu Microsoft Learn.",
          "Hiểu các yêu cầu firmware bảo mật hiện đại: **UEFI 2.3.1c**, **Secure Boot**, **TPM 2.0** và CPU 64-bit hỗ trợ SLAT/VT-x/AMD-V.",
          "Biết cách chuẩn bị môi trường thực hành an toàn bằng ảo hóa (Hyper-V/VMware/VirtualBox) hoặc thực hành ngay trên **Windows Server Lab** của CodeHub."
        ],
        "coreTheory": [
          "Theo tài liệu chính thức Microsoft Learn, yêu cầu tối thiểu của Windows Server 2022/2025 gồm: **CPU 64-bit 1.4 GHz** (hỗ trợ NX/DEP, CMPXCHG16b, LAHF/SAHF, PrefetchW — đặc biệt **Windows Server 2025 yêu cầu thêm tập lệnh SSE4.2 và POPCNT!**); **RAM tối thiểu 512 MB** cho Server Core / **2 GB** cho Desktop Experience (có ECC cho máy thật); **Ổ đĩa tối thiểu 32 GB**; card mạng Gigabit Ethernet và **UEFI + Secure Boot + TPM 2.0** (khuyến nghị mạnh cho bảo mật Secured-core và BitLocker).",
          "Cần phân biệt rõ **Cấu hình tối thiểu (để khởi động được)** với **Cấu hình khuyến nghị thực tế**: một Domain Controller chạy Desktop Experience nên có tối thiểu **4 GB RAM + 60–80 GB SSD**; máy chủ File Server hoặc máy chủ ảo hóa Hyper-V cần **16–64 GB RAM trở lên** và ổ đĩa RAID dự phòng.",
          "Trước khi cài đặt, luôn kiểm tra danh sách tương thích phần cứng (**Windows Server Catalog**), chuẩn bị sẵn bảng kế hoạch thông số (Hostname, IP tĩnh, Subnet Mask, Gateway, DNS, Múi giờ `UTC+07:00`) và kiểm tra mã băm **SHA-256** của tệp ISO tải trực tiếp từ Microsoft Evaluation Center."
        ],
        "versionDiff": "Windows Server 2025 bổ sung yêu cầu tập lệnh CPU **SSE4.2 & POPCNT** (các CPU quá cũ trước ~2009 sẽ không khởi động được), trong khi Server 2019/2022 không yêu cầu SSE4.2.",
        "glossary": [
          {
            "en": "UEFI & Secure Boot",
            "vi": "Giao diện firmware hiện đại và cơ chế khởi động an toàn chống mã độc bootkit"
          },
          {
            "en": "TPM 2.0 (Trusted Platform Module)",
            "vi": "Chip bảo mật phần cứng lưu khóa mã hóa BitLocker và chứng thực hệ thống"
          },
          {
            "en": "ECC RAM",
            "vi": "Bộ nhớ RAM có cơ chế tự phát hiện và sửa lỗi bit cho máy chủ 24/7"
          },
          {
            "en": "SHA-256 Checksum",
            "vi": "Mã băm kiểm tra tính toàn vẹn tệp ISO cài đặt không bị chỉnh sửa/hỏng"
          }
        ],
        "diagram": {
          "title": "Checklist chuẩn bị trước khi cài đặt Windows Server",
          "nodes": [
            "1. Kiểm tra CPU 64-bit / RAM / SSD",
            "2. Bật UEFI + Secure Boot + TPM 2.0",
            "3. Xác minh mã băm SHA-256 ISO chính hãng",
            "4. Chuẩn bị bảng IP tĩnh & Hostname",
            "5. Khởi chạy cài đặt (Lab / VM)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Cài đặt Windows Server → Bước 1: Chọn cấu hình & Phiên bản",
          "desc": "Xem kiểm tra tương thích phần cứng mô phỏng trước khi tiến hành cài đặt."
        },
        "steps": [
          "Đọc bảng đối chiếu cấu hình tối thiểu Microsoft Learn cho Server Core (512 MB RAM) vs Desktop Experience (2 GB RAM) và mức khuyến nghị thực tế.",
          "Khởi động trình mô phỏng Cài đặt Windows Server ở khung bên dưới để kiểm tra quy trình chuẩn bị.",
          "Tập thói quen kiểm tra mã băm tệp bằng PowerShell `Get-FileHash`."
        ],
        "powershell": {
          "cmd": "Get-FileHash -Path \"C:\\ISO\\WinServer2025.iso\" -Algorithm SHA256",
          "desc": "Kiểm tra mã băm SHA-256 đảm bảo tệp ISO cài đặt tải về nguyên vẹn, không bị hỏng hoặc chèn mã độc."
        },
        "realExample": "Trước khi triển khai máy chủ vật lý mới cho phòng tin học, kỹ thuật viên vào BIOS/UEFI bật sẵn chế độ **UEFI Only**, **Secure Boot**, **Intel VT-x/AMD-V** (để chạy Hyper-V) và cấu hình mảng ổ đĩa RAID 1 trước khi boot ISO.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Lập bảng kiểm 5 thông số cần chuẩn bị sẵn trước khi bấm cài đặt Windows Server cho máy chủ `DC01`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Tính toán nhu cầu CPU, RAM và dung lượng ổ đĩa cho 1 máy chủ vật lý chạy Hyper-V chứa 3 máy ảo: DC01 (4 GB RAM), FILE01 (8 GB RAM), WEB01 (4 GB RAM) cộng thêm 4 GB cho Host."
        },
        "commonErrors": [
          {
            "err": "Bật máy ảo cài Hyper-V hoặc Windows Server 2025 trên máy chủ cũ chưa bật Intel VT-x / AMD-V trong BIOS.",
            "fix": "Vào UEFI/BIOS bật công nghệ ảo hóa phần cứng (Virtualization Technology) trước khi tạo máy ảo."
          },
          {
            "err": "Cấp ổ đĩa C: đúng 32 GB tối thiểu khiến chỉ sau vài tháng cập nhật Windows Update ổ đĩa bị đầy cứng 100%!",
            "fix": "Cấp tối thiểu 60–100 GB cho phân vùng hệ điều hành C: và tách phân vùng dữ liệu D: riêng."
          }
        ],
        "securityNotes": "Chỉ tải bản dùng thử từ trang chính thức Microsoft Evaluation Center; tuyệt đối không tải tệp ISO \"đã kích hoạt sẵn\" từ nguồn không rõ gốc vì nguy cơ backdoor cực cao.",
        "quiz": [
          {
            "q": "Theo tài liệu Microsoft Learn, dung lượng RAM tối thiểu để cài đặt Windows Server 2022/2025 bản **Server Core** và **Desktop Experience** lần lượt là bao nhiêu?",
            "opts": [
              "512 MB (Server Core) và 2 GB (Desktop Experience)",
              "128 MB và 256 MB",
              "16 GB và 32 GB",
              "64 GB và 128 GB"
            ],
            "ans": 0,
            "exp": "Tuy tối thiểu 2 GB để khởi động Desktop Experience, thực tế nên cấp tối thiểu 4–8 GB cho vận hành ổn định."
          },
          {
            "q": "Yêu cầu tập lệnh CPU mới nào được bổ sung bắt buộc trên **Windows Server 2025** so với Windows Server 2022?",
            "opts": [
              "SSE4.2 và POPCNT",
              "Chỉ chạy CPU 32-bit x86",
              "Bắt buộc card đồ họa RTX 4090",
              "Bắt buộc có ổ đĩa mềm Floppy"
            ],
            "ans": 0,
            "exp": "Các CPU quá cũ không có SSE4.2/POPCNT không thể cài đặt Windows Server 2025."
          },
          {
            "q": "Cơ chế **Secure Boot** trên firmware UEFI giúp bảo vệ máy chủ chống lại mối đe dọa nào?",
            "opts": [
              "Ngăn mã độc cấp thấp (Bootkit/Rootkit) chưa được ký số hợp lệ chạy trước khi hệ điều hành Windows khởi động",
              "Tăng gấp đôi tốc độ Wi-Fi",
              "Tự động sao lưu Google Drive",
              "Ngăn mất điện"
            ],
            "ans": 0,
            "exp": "Secure Boot chỉ cho phép tải bootloader có chữ ký số tin cậy."
          },
          {
            "q": "Chip phần cứng **TPM 2.0** đóng vai trò chính gì trên máy chủ Windows Server hiện đại?",
            "opts": [
              "Lưu trữ an toàn khóa mã hóa phần cứng cho BitLocker, Credential Guard và Secured-core server",
              "Làm mát bộ vi xử lý",
              "Hiển thị hình ảnh ra màn hình",
              "Thay thế dây cáp mạng"
            ],
            "ans": 0,
            "exp": "TPM 2.0 là nền tảng gốc rễ phần cứng của bảo mật hiện đại."
          },
          {
            "q": "Lệnh PowerShell `Get-FileHash -Algorithm SHA256` được dùng trước khi cài đặt nhằm mục đích gì?",
            "opts": [
              "Xác minh tệp ảnh đĩa ISO tải về nguyên vẹn 100% khớp mã băm công bố từ nhà phát hành",
              "Cài đặt ngay Windows Server",
              "Tạo mật khẩu Administrator",
              "Định dạng ổ cứng"
            ],
            "ans": 0,
            "exp": "Kiểm tra SHA-256 phát hiện ngay tệp tải lỗi hoặc tệp bị chỉnh sửa trái phép."
          },
          {
            "q": "Dung lượng ổ đĩa tối thiểu theo yêu cầu kỹ thuật của Microsoft cho phân vùng hệ thống Windows Server 2022/2025 là bao nhiêu?",
            "opts": [
              "32 GB (nhưng khuyến nghị thực tế tối thiểu 60–100 GB cho bản vá và nhật ký)",
              "4 GB",
              "8 GB",
              "1 TB tối thiểu"
            ],
            "ans": 0,
            "exp": "Phân vùng hệ thống quá chật sẽ sớm bị đầy do Windows Update và WinSxS."
          },
          {
            "q": "Windows Server 2019, 2022 và 2025 có hỗ trợ cài đặt trên kiến trúc CPU 32-bit (x86) không?",
            "opts": [
              "Không! Chỉ hỗ trợ kiến trúc 64-bit (x64)",
              "Có hỗ trợ cả 32-bit và 64-bit",
              "Chỉ hỗ trợ 32-bit",
              "Chỉ hỗ trợ trên điện thoại"
            ],
            "ans": 0,
            "exp": "Microsoft đã ngừng Windows Server 32-bit từ sau Windows Server 2008."
          },
          {
            "q": "Tại sao trên máy chủ vật lý chạy liên tục 24/7 nên ưu tiên sử dụng **RAM ECC**?",
            "opts": [
              "RAM ECC tự động phát hiện và sửa lỗi bit đơn trong bộ nhớ, ngăn chặn treo hệ thống (BSOD) và hỏng dữ liệu âm thầm",
              "RAM ECC có đèn nhấp nháy đẹp hơn",
              "RAM ECC rẻ hơn RAM thường 5 lần",
              "RAM ECC thay thế hoàn toàn ổ cứng SSD"
            ],
            "ans": 0,
            "exp": "Độ tin cậy dữ liệu là ưu tiên số 1 của máy chủ."
          },
          {
            "q": "Khi dự định cài máy chủ làm Host ảo hóa Hyper-V, tính năng nào trong BIOS/UEFI bắt buộc phải được bật sẵn?",
            "opts": [
              "Công nghệ ảo hóa phần cứng (Intel VT-x / AMD-V và SLAT/EPT)",
              "Chế độ tiết kiệm pin Laptop",
              "Tắt toàn bộ card mạng",
              "Khóa cổng USB bàn phím"
            ],
            "ans": 0,
            "exp": "Hyper-V là Hypervisor Type-1 yêu cầu bắt buộc hỗ trợ ảo hóa phần cứng CPU."
          },
          {
            "q": "Để thực hành Windows Server an toàn trên máy tính cá nhân có RAM 16 GB mà không làm mất hệ điều hành Windows 11 đang dùng, cách tốt nhất là gì?",
            "opts": [
              "Cài đặt trên máy ảo (Hyper-V/VirtualBox/VMware) hoặc dùng phòng thực hành mô phỏng Windows Server Lab trên CodeHub",
              "Xóa sạch ổ C đang chứa Windows 11 để cài đè",
              "Cài Windows Server lên thẻ nhớ máy ảnh",
              "Không thể thực hành trên laptop"
            ],
            "ans": 0,
            "exp": "Ảo hóa hoặc phòng Lab mô phỏng giúp thực hành an toàn, dễ tạo Checkpoint và khôi phục."
          }
        ],
        "summary": "Chuẩn bị kỹ phần cứng (UEFI, Secure Boot, TPM 2.0, đủ RAM/SSD), kiểm tra mã băm ISO và bảng quy hoạch thông số giúp quá trình cài đặt Windows Server diễn ra trơn tru, không lỗi vặt."
      },
      {
        "id": 10,
        "title": "Bài 10. Cài đặt Windows Server với Desktop Experience",
        "simId": "ws-sim-install",
        "labModule": "setup",
        "objectives": [
          "Thực hiện thuần thục 8 bước cài đặt **Windows Server 2022 / 2025 với Desktop Experience** từ màn hình khởi động cho tới khi đăng nhập màn hình Desktop.",
          "Phân biệt tùy chọn cài mới (**Custom: Install Microsoft Server Operating System only**) với nâng cấp tại chỗ (**Upgrade**).",
          "Thiết lập mật khẩu Administrator đạt chuẩn độ phức tạp và hiểu phím tổ hợp đăng nhập an toàn `Ctrl + Alt + Del`."
        ],
        "coreTheory": [
          "Quy trình cài đặt chuẩn Windows Server (Desktop Experience) trải qua các bước chính: (1) Chọn ngôn ngữ, định dạng thời gian và bàn phím; (2) Chọn **Install Now** (trên Windows Server 2025 có thêm bước chọn cài mới với giao diện Wizard cải tiến giống Windows 11); (3) **Chọn đúng ấn bản có dòng `(Desktop Experience)`**; (4) Chấp nhận điều khoản bản quyền; (5) Chọn **Custom (Install only)** để cài mới sạch sẽ; (6) Tạo phân vùng trên ổ đĩa trống (trên UEFI hệ thống tự tạo phân vùng EFI, MSR và Primary); (7) Chờ sao chép tệp và tự khởi động lại; (8) Đặt **mật khẩu Administrator phức tạp** (tối thiểu 8 ký tự, gồm HOA, thường, số/ký tự đặc biệt).",
          "Điểm khác biệt bảo mật ngay ở màn hình đăng nhập Windows Server: bạn phải nhấn tổ hợp **`Ctrl + Alt + Del`** (Secure Attention Sequence – SAS) rồi mới nhập mật khẩu Administrator! Cơ chế này đảm bảo nhân hệ điều hành (Kernel) trực tiếp xử lý đăng nhập, ngăn phần mềm giả mạo màn hình đăng nhập đánh cắp mật khẩu.",
          "Ngay sau khi đăng nhập lần đầu vào Desktop Experience, ứng dụng **Server Manager** sẽ tự động mở lên làm trung tâm điều khiển toàn bộ cấu hình máy chủ."
        ],
        "versionDiff": "Trình cài đặt Windows Server 2025 được làm mới giao diện hiện đại (gần giống trình cài đặt Windows 11) và cho phép nâng cấp trực tiếp (In-Place Upgrade) lên tối đa cách 2–4 phiên bản tùy lộ trình hỗ trợ của Microsoft, nhưng Clean Install vẫn là lựa chọn sạch và ổn định nhất.",
        "glossary": [
          {
            "en": "Clean Install (Custom)",
            "vi": "Cài đặt mới hoàn toàn trên phân vùng sạch"
          },
          {
            "en": "In-Place Upgrade",
            "vi": "Nâng cấp trực tiếp từ phiên bản Windows Server cũ lên mới giữ lại ứng dụng/dữ liệu"
          },
          {
            "en": "SAS (Ctrl + Alt + Del)",
            "vi": "Tổ hợp phím bảo mật gọi trực tiếp màn hình đăng nhập của nhân Windows"
          },
          {
            "en": "EFI System Partition",
            "vi": "Phân vùng khởi động hệ thống chuẩn UEFI/GPT"
          }
        ],
        "diagram": {
          "title": "8 Bước cài đặt Windows Server (Desktop Experience)",
          "nodes": [
            "1. Boot ISO & Ngôn ngữ",
            "2. Chọn Edition (Desktop Experience)",
            "3. Chấp nhận EULA",
            "4. Chọn Custom & Phân vùng ổ đĩa",
            "5. Cài đặt & Reboot → Đặt mật khẩu Admin"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Trình mô phỏng Cài đặt Windows Server",
          "desc": "Thực hành từng bước bấm Next, chọn bản Desktop Experience, chia ổ đĩa và đặt mật khẩu giả lập."
        },
        "steps": [
          "Mở mô phỏng Cài đặt Windows Server bên dưới (hoặc tab Cài đặt trong Windows Server Lab).",
          "Chọn phiên bản **Windows Server 2025 Standard (Desktop Experience)**, tạo phân vùng ổ đĩa và hoàn tất tiến trình cài đặt.",
          "Thiết lập mật khẩu giả lập đạt yêu cầu độ phức tạp (ví dụ `Lab@2025!`) và đăng nhập vào màn hình Server Manager mô phỏng."
        ],
        "powershell": {
          "cmd": "Get-ComputerInfo | Select-Object WindowsProductName, WindowsInstallationType, OsBuildNumber",
          "desc": "Xác nhận sau cài đặt: `WindowsInstallationType` trả về `Server` (Desktop Experience) thay vì `Server Core`."
        },
        "realExample": "Trong lớp thực hành Tin học hoặc trung tâm dữ liệu nhỏ, quản trị viên cài bản Desktop Experience cho máy chủ đầu tiên để trực quan cấu hình ADUC, DNS, DHCP, GPMC và làm máy trạm quản trị trung tâm.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Hoàn thành trọn vẹn quy trình cài đặt mô phỏng **Windows Server 2022 Standard (Desktop Experience)** trong Windows Server Lab."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "So sánh ưu/nhược điểm giữa cài mới sạch (Clean Install) và nâng cấp tại chỗ (In-Place Upgrade) khi chuyển từ Windows Server 2019 lên Windows Server 2025."
        },
        "commonErrors": [
          {
            "err": "Đặt mật khẩu quá đơn giản (như `123456` hoặc `admin`) bị trình cài đặt từ chối ngay ở màn hình Customize Settings.",
            "fix": "Windows Server bắt buộc chính sách mật khẩu phức tạp mặc định (tối thiểu 3 trong 4 nhóm: chữ HOA, chữ thường, số, ký tự đặc biệt)."
          },
          {
            "err": "Nhấn `Ctrl + Alt + Del` thật trên bàn phím khi đang chạy máy ảo khiến Windows thật của bạn bị khóa thay vì máy ảo!",
            "fix": "Trong Hyper-V dùng `Ctrl + Alt + End` (hoặc nút biểu tượng Ctrl+Alt+Del trên thanh công cụ máy ảo); trong VMware dùng `Ctrl + Alt + Insert`."
          }
        ],
        "securityNotes": "Không bao giờ dùng mật khẩu thật của tài khoản cá nhân để thực hành; trong môi trường doanh nghiệp thật, sử dụng mật khẩu mạnh dài ≥ 14 ký tự lưu trong trình quản lý mật khẩu an toàn.",
        "quiz": [
          {
            "q": "Để có đầy đủ giao diện đồ họa (Start Menu, File Explorer, Server Manager), tại màn hình chọn hệ điều hành phải chọn dòng nào?",
            "opts": [
              "Dòng có ghi rõ `(Desktop Experience)` ở cuối",
              "Dòng đầu tiên không có ghi chú",
              "Dòng Windows PE",
              "Dòng Recovery Console"
            ],
            "ans": 0,
            "exp": "Dòng không ghi `(Desktop Experience)` là bản Server Core chỉ có dòng lệnh."
          },
          {
            "q": "Tổ hợp phím bảo mật `Ctrl + Alt + Del` ở màn hình đăng nhập Windows Server có tác dụng chính gì?",
            "opts": [
              "Kích hoạt Secure Attention Sequence đảm bảo nhân Windows trực tiếp tiếp nhận thông tin đăng nhập, chống phần mềm giả mạo màn hình login",
              "Khởi động lại nguồn điện ngay lập tức",
              "Xóa mật khẩu Administrator",
              "Mở trang web Microsoft"
            ],
            "ans": 0,
            "exp": "SAS ngăn chặn hiệu quả Trojan giả mạo giao diện đăng nhập."
          },
          {
            "q": "Khi cài đặt mới hoàn toàn Windows Server lên một ổ cứng trắng (chưa có hệ điều hành), ta phải chọn tùy chọn nào?",
            "opts": [
              "Custom: Install Microsoft Server Operating System only",
              "Upgrade: Install Windows and keep files",
              "Repair your computer",
              "Boot from USB only"
            ],
            "ans": 0,
            "exp": "Custom cài mới sạch sẽ trên phân vùng bạn chọn."
          },
          {
            "q": "Trên một máy ảo Hyper-V đang chạy Windows Server, tổ hợp phím nào gửi tín hiệu `Ctrl + Alt + Del` vào BÊN TRONG máy ảo?",
            "opts": [
              "`Ctrl + Alt + End`",
              "`Alt + F4`",
              "`Ctrl + S`",
              "`Windows + L`"
            ],
            "ans": 0,
            "exp": "Tránh bấm `Ctrl + Alt + Del` trực tiếp vì sẽ tác động lên máy thật (Host)."
          },
          {
            "q": "Mật khẩu Administrator đầu tiên khi hoàn tất cài đặt Windows Server bắt buộc đáp ứng yêu cầu nào?",
            "opts": [
              "Đạt yêu cầu độ phức tạp (kết hợp tối thiểu 3 nhóm ký tự: HOA, thường, số, ký tự đặc biệt)",
              "Chỉ cần 1 chữ số",
              "Có thể để trống không cần nhập",
              "Phải trùng với chữ `Administrator`"
            ],
            "ans": 0,
            "exp": "Chính sách độ phức tạp được bật sẵn mặc định để bảo vệ tài khoản đặc quyền cao nhất."
          },
          {
            "q": "Công cụ quản trị nào TỰ ĐỘNG mở ngay sau khi bạn đăng nhập lần đầu vào Windows Server (Desktop Experience)?",
            "opts": [
              "Server Manager",
              "Microsoft Word",
              "Paint",
              "Windows Media Player"
            ],
            "ans": 0,
            "exp": "Server Manager là bảng điều khiển trung tâm cài Roles/Features và giám sát máy chủ."
          },
          {
            "q": "Trên máy chủ dùng firmware **UEFI** và ổ đĩa mới, khi bạn bấm \"New\" tạo phân vùng cài Windows Server, hệ thống tự động tạo thêm phân vùng nhỏ ẩn nào?",
            "opts": [
              "Phân vùng hệ thống EFI (ESP) và Microsoft Reserved (MSR) trên chuẩn bảng phân vùng GPT",
              "Phân vùng FAT16 DOS",
              "Phân vùng SWAP Linux",
              "Không tạo thêm phân vùng nào"
            ],
            "ans": 0,
            "exp": "UEFI sử dụng chuẩn GPT với phân vùng EFI để khởi động an toàn."
          },
          {
            "q": "Sau khi cài đặt xong Windows Server bản Desktop Experience, thuộc tính `WindowsInstallationType` trong `Get-ComputerInfo` mang giá trị nào?",
            "opts": [
              "`Server` (còn bản Server Core mang giá trị `Server Core`)",
              "`Client`",
              "`DesktopGUI`",
              "`Linux`"
            ],
            "ans": 0,
            "exp": "Giúp kiểm tra nhanh kiểu cài đặt bằng PowerShell từ xa."
          },
          {
            "q": "Vì sao cài đặt mới sạch (**Clean Install**) rồi di chuyển dịch vụ (Migration) thường được khuyến nghị hơn nâng cấp đè (**In-Place Upgrade**) đối với Domain Controller cũ?",
            "opts": [
              "Loại bỏ sạch rác cấu hình cũ, giảm rủi ro lỗi phát sinh và luôn giữ máy chủ cũ làm phương án dự phòng an toàn",
              "Clean Install không cần mật khẩu",
              "In-Place Upgrade bị cấm hoàn toàn",
              "Clean Install tự động mua bản quyền"
            ],
            "ans": 0,
            "exp": "Dựng DC mới rồi đồng bộ AD và chuyển FSMO Roles là thực hành vàng (Best Practice) của Microsoft."
          },
          {
            "q": "Hành động nào sau đây cần thực hiện NGAY sau khi đăng nhập thành công lần đầu vào Windows Server mới cài?",
            "opts": [
              "Đổi tên máy chủ theo quy ước, đặt IP tĩnh, thiết lập đúng múi giờ và cập nhật bản vá bảo mật",
              "Cài ngay trò chơi giải trí",
              "Tắt hoàn toàn Windows Defender Firewall",
              "Chia sẻ toàn bộ ổ C: cho Everyone Full Control"
            ],
            "ans": 0,
            "exp": "Cấu hình nền tảng chuẩn trước khi cài bất kỳ Role nào là quy tắc bắt buộc."
          }
        ],
        "summary": "Cài đặt Windows Server Desktop Experience trực quan và nhanh gọn; luôn chọn đúng dòng có `(Desktop Experience)`, chia ổ đĩa hợp lý và đặt mật khẩu đạt chuẩn bảo mật."
      },
      {
        "id": 11,
        "title": "Bài 11. Cài đặt và làm quen với Server Core",
        "simId": "ws-sim-install",
        "labModule": "powershell",
        "objectives": [
          "Hiểu bản chất và 4 lợi ích vượt trội của **Windows Server Core** (nhẹ, ít bản vá, ít khởi động lại, bề mặt tấn công nhỏ).",
          "Sử dụng thành thạo công cụ cấu hình bằng menu số **`SConfig`** (tự khởi chạy mặc định trên Windows Server 2022 và 2025 Server Core!).",
          "Biết cách chuyển đổi giữa `SConfig`, `PowerShell` và quản trị từ xa Server Core bằng Windows Admin Center / Server Manager từ máy khác."
        ],
        "coreTheory": [
          "**Windows Server Core** là chế độ cài đặt tối giản loại bỏ toàn bộ giao diện Desktop (không Start Menu, không File Explorer, không trình duyệt Edge, không Server Manager cục bộ), nhưng vẫn chứa **đầy đủ 100% các vai trò máy chủ cốt lõi** như Active Directory, DNS, DHCP, File Server, Hyper-V, IIS và Failover Clustering!",
          "Trên **Windows Server 2022 và 2025**, ngay khi bạn đăng nhập vào Server Core, công cụ **`SConfig` (Server Configuration)** tự động chạy bằng nền PowerShell (cải tiến lớn so với Server 2019 dùng VBScript và phải tự gõ `sconfig`!). Chỉ cần bấm các phím số từ **1 đến 15** trên menu `SConfig`, bạn dễ dàng: **(1) Join Domain/Workgroup**, **(2) Đổi tên máy chủ**, **(4) Bật Remote Management**, **(5) Cấu hình Windows Update**, **(7) Bật Remote Desktop**, **(8) Cấu hình IP tĩnh & DNS**, **(9) Cài đặt Ngày/Giờ**, **(15) Thoát ra dòng lệnh PowerShell**!",
          "Trong thực tế, quản trị viên KHÔNG ngồi gõ mãi trên màn hình đen của Server Core — sau khi dùng `SConfig` đặt tên và IP tĩnh trong 2 phút, họ quản trị toàn bộ Server Core từ xa bằng giao diện đồ họa đẹp mắt của **Windows Admin Center**, **RSAT/Server Manager** hoặc **PowerShell Remoting**!"
        ],
        "versionDiff": "Trên Windows Server 2019 Server Core, sau đăng nhập chỉ hiện cửa sổ `cmd.exe` (phải tự gõ `sconfig` hoặc `powershell`). Từ Windows Server 2022 và 2025, `SConfig` được viết lại bằng PowerShell và TỰ ĐỘNG khởi chạy ngay khi đăng nhập!",
        "glossary": [
          {
            "en": "Server Core",
            "vi": "Chế độ Windows Server không GUI, tối ưu cho máy chủ sản xuất"
          },
          {
            "en": "SConfig",
            "vi": "Công cụ cấu hình nhanh bằng menu phím số tích hợp trong Server Core"
          },
          {
            "en": "Attack Surface",
            "vi": "Bề mặt tấn công — tổng số thành phần/dịch vụ có nguy cơ chứa lỗ hổng bảo mật"
          },
          {
            "en": "RSAT (Remote Server Administration Tools)",
            "vi": "Bộ công cụ cài trên Windows 11 để quản trị đồ họa từ xa các máy chủ Server Core"
          }
        ],
        "diagram": {
          "title": "Mô hình quản trị Windows Server Core hiện đại",
          "nodes": [
            "Máy chủ Server Core (Đặt IP bằng SConfig)",
            "Quản trị từ xa qua mạng nội bộ (WinRM)",
            "Windows Admin Center (Trình duyệt)",
            "Server Manager / RSAT (Trên Windows 11)",
            "PowerShell Remoting (Tự động hóa)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Cài đặt (Chọn Server Core) + PowerShell Lab",
          "desc": "Trải nghiệm menu SConfig 15 mục và chuyển sang PowerShell để cấu hình IP, đổi tên, cài Role."
        },
        "steps": [
          "Trong mô phỏng Cài đặt Windows Server, chọn chế độ **Server Core** và quan sát lượng RAM tiêu thụ giảm đáng kể so với Desktop Experience.",
          "Ghi nhớ 4 mục dùng nhiều nhất trong `SConfig`: mục `2` (Computer Name), mục `8` (Network Settings), mục `7` (Remote Desktop) và mục `15` (Exit to PowerShell).",
          "Mở PowerShell Lab chạy thử `Get-WindowsFeature` và `Install-WindowsFeature DNS`."
        ],
        "powershell": {
          "cmd": "Rename-Computer -NewName \"DC02-CORE\" -Restart",
          "desc": "Đổi tên máy chủ Server Core và khởi động lại ngay trong 1 dòng PowerShell."
        },
        "realExample": "Doanh nghiệp triển khai máy chủ Domain Controller dự phòng `DC02` bằng **Windows Server 2022 Server Core**: chỉ tốn 2 GB RAM, giảm tới ~40% số bản vá bảo mật không liên quan đến GUI và chạy ổn định nhiều tháng liền.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Dùng mô phỏng cài đặt chọn **Server Core**, đặt tên máy `CORE01` và cấu hình IP tĩnh `192.168.10.18/24`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Viết chuỗi 3 lệnh PowerShell chuẩn để cấu hình hoàn chỉnh một máy chủ Server Core mới: (1) Đặt IP tĩnh; (2) Đặt DNS; (3) Đổi tên máy và khởi động lại."
        },
        "commonErrors": [
          {
            "err": "Lỡ tay đóng mất cửa sổ dòng lệnh PowerShell/SConfig trên Server Core khiến màn hình chỉ còn một màu đen trơn!",
            "fix": "Nhấn `Ctrl + Alt + Del` (hoặc `Ctrl + Shift + Esc`) → Mở **Task Manager** → **Run new task** → gõ `powershell` hoặc `sconfig`!"
          },
          {
            "err": "Tưởng rằng Server Core không thể chạy giao diện quản trị từ xa.",
            "fix": "Mọi công cụ đồ họa (Server Manager, ADUC, DNS Manager, Hyper-V Manager, Windows Admin Center) chạy trên máy khác đều kết nối quản trị Server Core hoàn hảo!"
          }
        ],
        "securityNotes": "Server Core giảm mạnh bề mặt tấn công vì không chứa trình duyệt web và các thành phần GUI phức tạp — là lựa chọn hàng đầu cho Domain Controller và Hyper-V Host theo khuyến nghị Microsoft.",
        "quiz": [
          {
            "q": "Công cụ tích hợp sẵn dạng menu đánh số từ 1–15 giúp cấu hình nhanh tên máy, IP, Domain, Remote Desktop trên Server Core là gì?",
            "opts": [
              "`SConfig`",
              "`Control Panel`",
              "`Paint`",
              "`WinWord`"
            ],
            "ans": 0,
            "exp": "SConfig giúp cấu hình ban đầu Server Core chỉ trong 1–2 phút mà không cần nhớ lệnh dài."
          },
          {
            "q": "Điểm cải tiến tiện lợi của Server Core trên **Windows Server 2022 và 2025** so với Windows Server 2019 là gì?",
            "opts": [
              "`SConfig` tự động khởi chạy ngay khi đăng nhập và chạy trên nền PowerShell (thay vì phải tự gõ lệnh trên nền VBScript cũ)",
              "Tự động cài thêm trò chơi",
              "Hiển thị Start Menu đầy đủ",
              "Không cần đặt mật khẩu"
            ],
            "ans": 0,
            "exp": "Trải nghiệm Server Core từ bản 2022 trở đi thân thiện hơn hẳn."
          },
          {
            "q": "Nếu lỡ tay tắt nhầm cửa sổ dòng lệnh duy nhất trên màn hình Server Core khiến màn hình đen trơn, cách mở lại nhanh nhất là gì?",
            "opts": [
              "Mở Task Manager (`Ctrl + Shift + Esc` hoặc `Ctrl + Alt + Del`) → chọn Run new task → gõ `powershell` hoặc `sconfig`",
              "Rút phích cắm điện và cài lại Windows",
              "Mua ổ cứng mới",
              "Nhấn phím Space 10 lần"
            ],
            "ans": 0,
            "exp": "Task Manager luôn hoạt động sẵn sàng trên Server Core."
          },
          {
            "q": "Lý do bảo mật quan trọng nhất khiến Microsoft khuyến nghị dùng **Server Core** cho các máy chủ sản xuất (DC, Hyper-V, DNS) là gì?",
            "opts": [
              "Giảm bề mặt tấn công (Attack Surface), ít thành phần dư thừa nên giảm số lỗ hổng và số lần phải khởi động lại sau khi vá lỗi",
              "Vì Server Core không dùng mạng",
              "Vì Server Core tự động đổi mật khẩu mỗi phút",
              "Vì Server Core không có tài khoản Administrator"
            ],
            "ans": 0,
            "exp": "Càng ít thành phần không cần thiết, hệ thống càng an toàn và ổn định."
          },
          {
            "q": "Trong `SConfig`, mục số `15` dùng để làm gì?",
            "opts": [
              "Thoát khỏi menu `SConfig` ra cửa sổ dòng lệnh (Command Line / PowerShell)",
              "Xóa ổ cứng",
              "Tắt máy chủ",
              "Cài đặt Active Directory"
            ],
            "ans": 0,
            "exp": "Muốn quay lại menu từ PowerShell, chỉ cần gõ lại lệnh `sconfig`."
          },
          {
            "q": "Vai trò máy chủ nào sau đây VẪN ĐƯỢC HỖ TRỢ ĐẦY ĐỦ trên Windows Server Core?",
            "opts": [
              "Active Directory (AD DS), DNS, DHCP, File Server, IIS và Hyper-V",
              "Không hỗ trợ vai trò nào cả",
              "Chỉ hỗ trợ mỗi đồng hồ hệ thống",
              "Chỉ hỗ trợ xem ảnh"
            ],
            "ans": 0,
            "exp": "Hầu hết toàn bộ các vai trò hạ tầng cốt lõi đều chạy tối ưu trên Server Core."
          },
          {
            "q": "Công cụ nền web chính thức miễn phí của Microsoft dùng để quản trị máy chủ Server Core bằng giao diện đồ họa trực quan từ trình duyệt là gì?",
            "opts": [
              "Windows Admin Center (WAC)",
              "Internet Explorer 6",
              "Notepad++",
              "VLC Media Player"
            ],
            "ans": 0,
            "exp": "Windows Admin Center quản trị tập trung cả Server Core lẫn Desktop Experience cực tiện lợi."
          },
          {
            "q": "Lệnh PowerShell nào dùng để đổi tên máy chủ Server Core thành `FILE02` và khởi động lại ngay?",
            "opts": [
              "`Rename-Computer -NewName \"FILE02\" -Restart`",
              "`Set-Name FILE02`",
              "`Change-PC FILE02`",
              "`Update-Host FILE02`"
            ],
            "ans": 0,
            "exp": "`Rename-Computer` là cmdlet chuẩn của PowerShell."
          },
          {
            "q": "Trên Windows Server Core, câu lệnh `Install-WindowsFeature -Name DNS -IncludeManagementTools` thực hiện điều gì?",
            "opts": [
              "Cài đặt vai trò DNS Server cùng các công cụ quản trị dòng lệnh liên quan",
              "Gỡ bỏ card mạng",
              "Tắt dịch vụ DNS",
              "Chỉ hiển thị tên máy"
            ],
            "ans": 0,
            "exp": "Mọi Role/Feature đều cài đặt nhanh gọn bằng `Install-WindowsFeature`."
          },
          {
            "q": "Nếu một phần mềm kế toán nội bộ cũ BẮT BUỘC yêu cầu giao diện cửa sổ đồ họa cục bộ và trình duyệt để vận hành, bạn nên chọn chế độ cài đặt nào?",
            "opts": [
              "Server with Desktop Experience",
              "Server Core",
              "MS-DOS",
              "BIOS Setup"
            ],
            "ans": 0,
            "exp": "Luôn chọn chế độ phù hợp với yêu cầu tương thích của ứng dụng triển khai."
          }
        ],
        "summary": "Server Core gọn nhẹ, an toàn và rất dễ cấu hình ban đầu nhờ `SConfig` (mặc định trên 2022/2025) kết hợp quản trị đồ họa từ xa qua Windows Admin Center hoặc PowerShell."
      },
      {
        "id": 12,
        "title": "Bài 12. Cấu hình ban đầu sau khi cài đặt",
        "simId": "ws-sim-install",
        "labModule": "setup",
        "objectives": [
          "Thực hiện đầy đủ **6 bước cấu hình chuẩn sau cài đặt (Post-Installation Configuration)** trước khi cài bất kỳ Role máy chủ nào.",
          "Cấu hình chính xác: Đổi tên máy chủ, đặt IP tĩnh & DNS, đặt đúng múi giờ (`SE Asia Standard Time` – UTC+7), cấu hình Windows Update, kiểm tra Remote Management/RDP và kích hoạt hợp lệ.",
          "Hiểu tầm quan trọng đặc biệt của **đồng bộ thời gian (NTP/Time Sync)** đối với xác thực Kerberos trong Active Directory!"
        ],
        "coreTheory": [
          "Trước khi cài Active Directory, DNS hay IIS lên một máy chủ Windows Server mới tinh, quản trị viên chuyên nghiệp LUÔN hoàn thành **Checklist 6 bước cấu hình ban đầu**:\n1. **Đổi tên máy chủ (Hostname)** theo quy ước chuẩn (ví dụ `DC01`, `FILE01` — tránh để tên ngẫu nhiên `WIN-8K92J4X...`!) và khởi động lại.\n2. **Cấu hình Địa chỉ IP tĩnh, Subnet Mask, Default Gateway và Preferred DNS** (tắt DHCP trên máy chủ).\n3. **Thiết lập đúng Múi giờ & Đồng bộ thời gian NTP** (`UTC+07:00 Bangkok, Hanoi, Jakarta` — cực kỳ quan trọng vì giao thức Kerberos sẽ TỪ CHỐI đăng nhập nếu đồng hồ giữa máy trạm và Domain Controller lệch quá **5 phút**!).\n4. **Cập nhật các bản vá bảo mật (Windows Update)** mới nhất.\n5. **Cấu hình Remote Management (WinRM)** và **Remote Desktop (chỉ bật NLA + giới hạn Firewall)** nếu cần quản trị từ xa.\n6. **Đổi tên card mạng dễ nhớ** (ví dụ `LAN-Server`, `LAN-Storage`) và kiểm tra trạng thái Windows Defender Firewall.",
          "Tại sao nên đổi tên máy và đặt IP tĩnh TRƯỚC khi cài Active Directory? Vì đổi tên máy chủ sau khi đã nâng cấp lên Domain Controller phức tạp và dễ phát sinh lỗi bản ghi DNS/SPN hơn rất nhiều!"
        ],
        "versionDiff": "Trên Windows Server 2022/2025, `Set-TimeZone -Id \"SE Asia Standard Time\"` đặt chuẩn múi giờ Việt Nam (UTC+7); Remote Desktop mặc định yêu cầu **NLA (Network Level Authentication)** để chống tấn công trước khi xác thực.",
        "glossary": [
          {
            "en": "Hostname (Computer Name)",
            "vi": "Tên định danh máy chủ trong mạng và Active Directory"
          },
          {
            "en": "NTP (Network Time Protocol)",
            "vi": "Giao thức đồng bộ đồng hồ chuẩn qua mạng (cổng UDP 123)"
          },
          {
            "en": "NLA (Network Level Authentication)",
            "vi": "Yêu cầu xác thực người dùng trước khi mở phiên Remote Desktop đầy đủ"
          },
          {
            "en": "Post-Installation Checklist",
            "vi": "Danh mục kiểm tra cấu hình bắt buộc ngay sau khi cài hệ điều hành"
          }
        ],
        "diagram": {
          "title": "6 Bước cấu hình chuẩn ngay sau khi cài Windows Server",
          "nodes": [
            "1. Đổi tên máy (DC01)",
            "2. Đặt IP tĩnh + DNS",
            "3. Múi giờ UTC+7 & NTP",
            "4. Cập nhật Windows Update",
            "5. Bật WinRM / RDP (NLA)",
            "6. Kiểm tra Firewall & Reboot"
          ]
        },
        "uiGuide": {
          "path": "Server Manager → Local Server (hoặc SConfig trên Server Core)",
          "desc": "Quan sát bảng thuộc tính Local Server cho phép bấm trực tiếp vào Computer Name, Ethernet, Time Zone và Remote Desktop."
        },
        "steps": [
          "Mở mô phỏng Cài đặt & Cấu hình ban đầu trong Windows Server Lab.",
          "Đổi tên máy chủ thành `SRV-LAB01`, gán IP tĩnh `192.168.10.20/24`, Gateway `192.168.10.1`, DNS `192.168.10.10`, múi giờ `UTC+07:00` và bấm Khởi động lại mô phỏng.",
          "Kiểm chứng lại bằng `Get-NetIPConfiguration` trên PowerShell Lab."
        ],
        "powershell": {
          "cmd": "Set-TimeZone -Id \"SE Asia Standard Time\"; New-NetIPAddress -InterfaceAlias \"Ethernet0\" -IPAddress 192.168.10.10 -PrefixLength 24 -DefaultGateway 192.168.10.1; Set-DnsClientServerAddress -InterfaceAlias \"Ethernet0\" -ServerAddresses 192.168.10.10",
          "desc": "Bộ lệnh PowerShell thiết lập múi giờ Việt Nam (UTC+7), IP tĩnh và DNS cho máy chủ mới."
        },
        "realExample": "Một kỹ thuật viên quên chỉnh múi giờ khiến máy chủ mới lệch 7 tiếng so với các máy trạm — khi đưa máy trạm vào Domain gặp ngay lỗi xác thực Kerberos `Clock skew too great`!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Thực hiện bước cấu hình sau cài đặt trong trình mô phỏng Setup: đổi tên `DC01`, đặt IP `192.168.10.10/24`, múi giờ `UTC+07:00`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Viết một kịch bản PowerShell hoàn chỉnh thực hiện đủ 4 tác vụ sau cài đặt cho máy chủ `FILE01` (`192.168.10.13/24`, Gateway `.1`, DNS `.10`, múi giờ Việt Nam, đổi tên và khởi động lại)."
        },
        "commonErrors": [
          {
            "err": "Để nguyên tên máy ngẫu nhiên `WIN-AB12C3D4` rồi tiến hành cài ngay Active Directory Domain Services.",
            "fix": "LUÔN đổi tên máy chủ gọn gàng theo quy ước và khởi động lại TRƯỚC khi nâng cấp Domain Controller."
          },
          {
            "err": "Tắt hoàn toàn Windows Defender Firewall ngay sau khi cài để \"khỏi phải cấu hình cổng\".",
            "fix": "Tuyệt đối không tắt Firewall; chỉ mở đúng cổng/quy tắc cần thiết cho từng Role."
          }
        ],
        "securityNotes": "Khi bật Remote Desktop (RDP), luôn giữ bật tùy chọn **Network Level Authentication (NLA)** và giới hạn địa chỉ IP nguồn được phép kết nối trên Firewall.",
        "quiz": [
          {
            "q": "Vì sao việc đồng bộ thời gian chính xác (NTP & đúng múi giờ UTC+7) cực kỳ quan trọng đối với máy chủ Active Directory?",
            "opts": [
              "Vì giao thức xác thực Kerberos mặc định từ chối đăng nhập nếu đồng hồ giữa Client và Domain Controller lệch quá 5 phút!",
              "Vì Windows Server tự tắt nguồn lúc 12 giờ đêm",
              "Để ổ cứng quay nhanh hơn",
              "Không quan trọng gì cả"
            ],
            "ans": 0,
            "exp": "Lỗi `Clock skew too great` là lỗi rất hay gặp khi quên chỉnh múi giờ/NTP."
          },
          {
            "q": "Thao tác nào NÊN được thực hiện TRƯỚC khi nâng cấp máy chủ thành Domain Controller?",
            "opts": [
              "Đổi tên máy chủ theo quy ước chuẩn, khởi động lại và đặt địa chỉ IP tĩnh cố định",
              "Tắt toàn bộ card mạng",
              "Xóa sạch ổ C:",
              "Bật chế độ nhận IP động DHCP"
            ],
            "ans": 0,
            "exp": "Cấu hình tên máy và IP tĩnh sạch sẽ trước khi cài AD DS tránh rất nhiều lỗi DNS/Replication."
          },
          {
            "q": "Tên mã múi giờ chuẩn của Việt Nam (UTC+07:00) khi dùng lệnh PowerShell `Set-TimeZone -Id` là gì?",
            "opts": [
              "`\"SE Asia Standard Time\"`",
              "`\"Vietnam Time\"`",
              "`\"UTC+7\"`",
              "`\"Pacific Standard Time\"`"
            ],
            "ans": 0,
            "exp": "Có thể tra cứu toàn bộ mã múi giờ bằng lệnh `Get-TimeZone -ListAvailable`."
          },
          {
            "q": "Tính năng **NLA (Network Level Authentication)** khi bật Remote Desktop có tác dụng bảo mật gì?",
            "opts": [
              "Yêu cầu người dùng xác thực hợp lệ TRƯỚC khi máy chủ cấp phát phiên đồ họa RDP, giảm rủi ro tấn công DoS và lỗ hổng trước đăng nhập",
              "Tự động chia sẻ mật khẩu cho mọi người",
              "Tắt mã hóa đường truyền RDP",
              "Cho phép kết nối không cần mật khẩu"
            ],
            "ans": 0,
            "exp": "Microsoft luôn khuyến nghị giữ bật NLA cho mọi kết nối RDP."
          },
          {
            "q": "Trong giao diện **Server Manager** (Desktop Experience), thẻ nào hiển thị tổng hợp tên máy, IP, Firewall, RDP và Múi giờ của chính máy chủ đang ngồi?",
            "opts": [
              "Local Server",
              "All Printers",
              "Recycle Bin",
              "Paint Tools"
            ],
            "ans": 0,
            "exp": "Local Server gom mọi thiết lập nền tảng vào một trang duy nhất cực tiện."
          },
          {
            "q": "Lệnh PowerShell `Set-DnsClientServerAddress -InterfaceAlias \"Ethernet0\" -ServerAddresses 192.168.10.10` thực hiện việc gì?",
            "opts": [
              "Cấu hình địa chỉ DNS Server ưu tiên (`192.168.10.10`) cho card mạng `Ethernet0`",
              "Cài đặt vai trò DNS Server",
              "Xóa bộ nhớ đệm DNS",
              "Đổi địa chỉ MAC của card mạng"
            ],
            "ans": 0,
            "exp": "Thuộc module `DnsClient` dùng để thiết lập DNS cho card mạng."
          },
          {
            "q": "Giao thức đồng bộ thời gian chuẩn NTP sử dụng giao thức và cổng số bao nhiêu?",
            "opts": [
              "UDP 123",
              "TCP 80",
              "TCP 443",
              "TCP 3389"
            ],
            "ans": 0,
            "exp": "Cần đảm bảo Firewall cho phép máy chủ PDC Emulator đồng bộ nguồn thời gian chuẩn qua UDP 123."
          },
          {
            "q": "Sau khi đổi tên máy chủ từ `WIN-XYZ123` thành `DC01`, máy chủ cần làm gì để tên mới chính thức có hiệu lực?",
            "opts": [
              "Khởi động lại (Restart) máy chủ",
              "Rút dây mạng ra cắm lại",
              "Mở Notepad rồi đóng lại",
              "Không cần làm gì, có hiệu lực ngay lập tức"
            ],
            "ans": 0,
            "exp": "Đổi Computer Name luôn yêu cầu khởi động lại hệ điều hành."
          },
          {
            "q": "Trong 6 bước cấu hình ban đầu, hành động nào sau đây là SAI nguyên tắc bảo mật?",
            "opts": [
              "Tắt hoàn toàn Windows Defender Firewall để \"đỡ bị chặn kết nối\"",
              "Cập nhật bản vá Windows Update mới nhất",
              "Đặt IP tĩnh theo quy hoạch",
              "Đặt tên máy theo Naming Convention"
            ],
            "ans": 0,
            "exp": "Luôn giữ bật Firewall và cấu hình quy tắc mở cổng tối thiểu thay vì tắt hẳn."
          },
          {
            "q": "Trên máy chủ có 2 card mạng (1 nối LAN nội bộ, 1 nối mạng Lưu trữ Storage), thói quen quản trị tốt là gì?",
            "opts": [
              "Đổi tên card mạng rõ nghĩa (ví dụ `LAN-Corp`, `LAN-Storage`) bằng `Rename-NetAdapter` để tránh cấu hình nhầm card!",
              "Để nguyên `Ethernet`, `Ethernet 2` và đoán mò",
              "Rút bớt 1 dây cáp đi",
              "Đặt chung 1 địa chỉ IP cho cả hai card"
            ],
            "ans": 0,
            "exp": "Đặt tên card mạng rõ ràng tránh sai sót nghiêm trọng khi cấu hình IP/Switch ảo."
          }
        ],
        "summary": "Hoàn tất 6 bước cấu hình nền tảng (Tên máy, IP tĩnh, Múi giờ/NTP, Bản vá, WinRM/NLA, Firewall) tạo tiền đề sạch sẽ và an toàn cho mọi dịch vụ Windows Server phía sau."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 3 – Cài đặt Windows Server",
      "questions": [
        {
          "q": "Dung lượng RAM tối thiểu của Microsoft cho Windows Server 2022/2025 Desktop Experience là bao nhiêu?",
          "opts": [
            "2 GB (khuyến nghị thực tế ≥ 4–8 GB)",
            "256 MB",
            "512 MB",
            "32 GB"
          ],
          "ans": 0,
          "exp": "Server Core tối thiểu 512 MB; Desktop Experience tối thiểu 2 GB."
        },
        {
          "q": "Tập lệnh CPU mới bắt buộc trên Windows Server 2025 là gì?",
          "opts": [
            "SSE4.2 và POPCNT",
            "MMX 32-bit",
            "CUDA",
            "AVX-1024"
          ],
          "ans": 0,
          "exp": "Máy CPU quá cũ thiếu SSE4.2/POPCNT không chạy được Windows Server 2025."
        },
        {
          "q": "Công cụ cấu hình menu số tự chạy ngay khi đăng nhập vào Windows Server 2022/2025 Server Core là gì?",
          "opts": [
            "`SConfig`",
            "`Regedit`",
            "`MSPaint`",
            "`Winver`"
          ],
          "ans": 0,
          "exp": "SConfig giúp cấu hình ban đầu Server Core cực nhanh."
        },
        {
          "q": "Tổ hợp phím gửi `Ctrl + Alt + Del` vào bên trong máy ảo Hyper-V là gì?",
          "opts": [
            "`Ctrl + Alt + End`",
            "`Alt + Tab`",
            "`Ctrl + P`",
            "`F5`"
          ],
          "ans": 0,
          "exp": "Tránh khóa nhầm máy Host."
        },
        {
          "q": "Ngưỡng chênh lệch thời gian tối đa mặc định mà xác thực Kerberos cho phép giữa máy trạm và Domain Controller là bao nhiêu?",
          "opts": [
            "5 phút",
            "5 giờ",
            "5 ngày",
            "50 phút"
          ],
          "ans": 0,
          "exp": "Vì thế cấu hình đúng Múi giờ & NTP ngay sau khi cài đặt là cực kỳ quan trọng."
        }
      ]
    }
  },
  {
    "id": 4,
    "title": "Chương 4. Quản lý máy chủ",
    "desc": "Làm chủ Server Manager, cài đặt Roles & Features, quản trị từ xa bằng Windows Admin Center và giám sát Services, Processes & tài nguyên.",
    "lessons": [
      {
        "id": 13,
        "title": "Bài 13. Sử dụng Server Manager",
        "simId": "ws-sim-roles",
        "labModule": "server_manager",
        "objectives": [
          "Sử dụng thành thạo giao diện **Server Manager** để quản lý đồng thời nhiều máy chủ Windows Server từ một màn hình tập trung.",
          "Hiểu ý nghĩa các khối trạng thái (Manageability, Events, Services, Best Practices Analyzer, Performance) trong Server Manager Dashboard.",
          "Thêm máy chủ từ xa (Add Servers) và tạo nhóm máy chủ (Server Groups) theo chức năng."
        ],
        "coreTheory": [
          "**Server Manager** là bảng điều khiển quản trị tích hợp mặc định trên Windows Server (Desktop Experience) và có thể cài trên Windows 11 qua bộ RSAT. Điểm mạnh nhất của Server Manager là **quản trị đa máy chủ (Multi-Server Management)**: chỉ cần ngồi tại 1 máy quản trị, bạn có thể thêm toàn bộ `DC01`, `FILE01`, `WEB01`, `BK01` (kể cả máy chạy **Server Core**!) để theo dõi tập trung.",
          "Trên Dashboard, mỗi nhóm vai trò hiển thị 5 chỉ số màu trực quan: **Xanh lá (Online / Healthy)** là hoạt động bình thường; **Đỏ (Cảnh báo)** báo hiệu ngay có dịch vụ tự động đang bị dừng (Stopped), có lỗi nghiêm trọng trong Event Log, hoặc CPU/RAM vượt ngưỡng cảnh báo!",
          "**Best Practices Analyzer (BPA)** tích hợp trong Server Manager tự động quét cấu hình của các Role (như AD DS, DNS, DHCP, IIS) và đối chiếu với chuẩn khuyến nghị của Microsoft để chỉ ra các thiết lập tiềm ẩn rủi ro bảo mật hoặc hiệu năng."
        ],
        "versionDiff": "Giao diện Server Manager hầu như nhất quán xuyên suốt Windows Server 2019, 2022 và 2025; tuy nhiên Microsoft hiện bổ sung thêm khuyến nghị cài đặt **Windows Admin Center** ngay trên thanh thông báo của Server Manager để mở rộng quản trị qua trình duyệt web.",
        "glossary": [
          {
            "en": "Server Manager",
            "vi": "Bảng điều khiển trung tâm cài đặt Roles/Features và theo dõi nhiều máy chủ"
          },
          {
            "en": "Server Group",
            "vi": "Nhóm logic gom nhiều máy chủ cùng chức năng để giám sát chung"
          },
          {
            "en": "Best Practices Analyzer (BPA)",
            "vi": "Công cụ kiểm tra tự động cấu hình máy chủ theo chuẩn khuyến nghị Microsoft"
          },
          {
            "en": "Manageability Status",
            "vi": "Trạng thái khả năng kết nối quản trị từ xa (WinRM) của máy chủ"
          }
        ],
        "diagram": {
          "title": "Cấu trúc giao diện & Quản trị đa máy chủ của Server Manager",
          "nodes": [
            "Dashboard (Tổng quan Đỏ/Xanh)",
            "Local Server (Cấu hình cục bộ)",
            "All Servers (Thêm & Nhóm máy chủ)",
            "Roles Nodes (AD DS / DNS / DHCP / IIS)",
            "Menu Tools (Mở ADUC, GPMC, Event Viewer)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Server Manager",
          "desc": "Xem trạng thái sức khỏe máy chủ, thêm máy chủ mới vào danh sách quản lý và khởi động/dừng dịch vụ trực tiếp."
        },
        "steps": [
          "Mở thẻ **Server Manager** trong Windows Server Lab.",
          "Quan sát danh sách máy chủ (`DC01`, `FILE01`, `WEB01`, `BK01`) cùng thông số CPU, RAM và trạng thái Online.",
          "Thử bấm **Thêm máy chủ** để bổ sung `APP01` (`192.168.10.25`) vào bảng điều khiển quản lý tập trung."
        ],
        "powershell": {
          "cmd": "Get-Service -Name NTDS, DNS, DHCPServer, W3SVC -ErrorAction SilentlyContinue | Format-Table Name, Status, StartType",
          "desc": "Kiểm tra nhanh trạng thái hoạt động của các dịch vụ cốt lõi tương tự khối Services trong Server Manager."
        },
        "realExample": "Sáng thứ Hai, vừa mở Server Manager thấy ô **DNS** chuyển màu đỏ (1 Service Stopped) → quản trị viên bấm thẳng vào ô đỏ, xem chi tiết dịch vụ `DNS` đang dừng và nhấn `Start Services` chỉ trong 5 giây!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Mở Server Manager trong Windows Server Lab, kiểm tra danh sách dịch vụ của `DC01` và xem nhật ký sự kiện gần nhất."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Thêm một máy chủ mới `DB01` (`192.168.10.16`) vào Server Manager mô phỏng và cài đặt Role `File-Services` cho máy chủ đó."
        },
        "commonErrors": [
          {
            "err": "Thêm máy chủ từ xa vào Server Manager báo lỗi `WinRM Negotiate authentication error` hoặc `Target computer not accessible`.",
            "fix": "Đảm bảo 2 máy phân giải được tên DNS của nhau, bật `Enable-PSRemoting` (WinRM cổng 5985) và mở quy tắc Firewall Remote Management."
          },
          {
            "err": "Bỏ qua các ô cảnh báo màu đỏ trên Dashboard mà không kiểm tra chi tiết nguyên nhân.",
            "fix": "Luôn nhấp vào mục cảnh báo (Events/Services) để xử lý tận gốc lỗi dịch vụ đang dừng hoặc lỗi ổ đĩa."
          }
        ],
        "securityNotes": "Server Manager kết nối máy chủ từ xa thông qua giao thức WinRM được xác thực bằng Kerberos (trong môi trường Domain); tránh thêm máy chủ Workgroup bằng TrustedHosts `*` rộng rãi.",
        "quiz": [
          {
            "q": "Khả năng nổi bật nhất của **Server Manager** trên Windows Server 2019/2022/2025 là gì?",
            "opts": [
              "Quản lý tập trung nhiều máy chủ Windows Server (bao gồm cả Server Core) từ một giao diện duy nhất",
              "Chỉ quản lý được đúng 1 máy tính đang ngồi",
              "Chỉnh sửa ảnh bitmap",
              "Thiết kế mạch điện tử"
            ],
            "ans": 0,
            "exp": "Multi-Server Management là giá trị cốt lõi của Server Manager."
          },
          {
            "q": "Khi một ô vai trò (như `AD DS` hoặc `DNS`) trên Server Manager Dashboard chuyển sang màu ĐỎ, điều đó báo hiệu gì?",
            "opts": [
              "Có cảnh báo/lỗi cần xử lý (ví dụ dịch vụ tự động bị dừng, lỗi nghiêm trọng trong Event Log hoặc vượt ngưỡng hiệu năng)",
              "Máy chủ đang chạy nhanh hơn bình thường",
              "Đã hoàn thành sao lưu",
              "Card mạng vừa đổi sang 10 Gbps"
            ],
            "ans": 0,
            "exp": "Màu sắc trực quan kết hợp biểu tượng giúp phát hiện sự cố tức thì."
          },
          {
            "q": "Công cụ **Best Practices Analyzer (BPA)** trong Server Manager làm nhiệm vụ gì?",
            "opts": [
              "Tự động quét cấu hình các Role máy chủ và so sánh với chuẩn khuyến nghị bảo mật/vận hành của Microsoft",
              "Quét virus trên USB",
              "Tự động chia lại ổ cứng",
              "Đổi mật khẩu tất cả học sinh"
            ],
            "ans": 0,
            "exp": "BPA đưa ra danh sách khuyến nghị cụ thể giúp nâng cao độ ổn định và bảo mật."
          },
          {
            "q": "Giao thức nền tảng nào được Server Manager dùng để thu thập thông tin và quản lý máy chủ Windows từ xa?",
            "opts": [
              "WinRM (Windows Remote Management – cổng TCP 5985/5986)",
              "FTP cổng 21",
              "Telnet cổng 23",
              "SMTP cổng 25"
            ],
            "ans": 0,
            "exp": "WinRM là giao thức quản trị từ xa hiện đại, bảo mật của Windows."
          },
          {
            "q": "Trong Server Manager, menu nào ở góc trên bên phải cho phép mở nhanh các công cụ chuyên sâu như Active Directory Users and Computers, DNS, DHCP, Group Policy Management?",
            "opts": [
              "Menu **Tools**",
              "Menu **View**",
              "Menu **Help**",
              "Menu **File**"
            ],
            "ans": 0,
            "exp": "Menu Tools tự động bổ sung công cụ quản trị tương ứng khi bạn cài thêm Role mới."
          },
          {
            "q": "Để quản trị một máy chủ **Server Core** bằng giao diện đồ họa của Server Manager, bạn làm cách nào?",
            "opts": [
              "Mở Server Manager trên máy chủ Desktop Experience (hoặc Windows 11 cài RSAT) rồi chọn **Manage → Add Servers** để thêm máy Server Core vào",
              "Không thể quản trị Server Core bằng Server Manager",
              "Phải cài lại Server Core thành Windows 11",
              "Cắm thêm màn hình thứ 2 vào Server Core"
            ],
            "ans": 0,
            "exp": "Đây là cách vận hành Server Core phổ biến nhất trong doanh nghiệp."
          },
          {
            "q": "Mục **Server Groups** trong Server Manager giúp quản trị viên làm gì?",
            "opts": [
              "Gom nhóm nhiều máy chủ theo vai trò hoặc địa điểm (ví dụ nhóm `PhongMay-Servers`, `Web-Farm`) để xem chung sự kiện và hiệu năng",
              "Tạo nhóm người dùng Active Directory",
              "Chia dải IP DHCP",
              "Tạo máy ảo Hyper-V"
            ],
            "ans": 0,
            "exp": "Server Groups giúp quản lý khoa học khi hạ tầng có hàng chục máy chủ."
          },
          {
            "q": "Nếu một dịch vụ có kiểu khởi động `Automatic` (như `DNS`) bất ngờ bị dừng (`Stopped`), Server Manager cho phép bạn xử lý nhanh thế nào?",
            "opts": [
              "Nhấp vào mục Services màu đỏ → chuột phải vào dịch vụ bị dừng → chọn **Start Services**",
              "Phải gỡ cài đặt toàn bộ Windows Server",
              "Phải thay ổ cứng mới",
              "Không thể khởi động lại từ Server Manager"
            ],
            "ans": 0,
            "exp": "Bạn có thể khởi động lại dịch vụ ngay tại Dashboard chỉ với vài cú nhấp chuột."
          },
          {
            "q": "Lệnh PowerShell nào kiểm tra trạng thái các dịch vụ tương đương khối Services trong Server Manager?",
            "opts": [
              "`Get-Service`",
              "`Get-Disk`",
              "`Get-ADUser`",
              "`New-VM`"
            ],
            "ans": 0,
            "exp": "`Get-Service` liệt kê tên, trạng thái (`Running/Stopped`) và `StartType`."
          },
          {
            "q": "Nếu muốn ngăn Server Manager tự động bật lên mỗi khi đăng nhập vào máy chủ, ta chỉnh ở mục nào?",
            "opts": [
              "Manage → Server Manager Properties → tích chọn \"Do not start Server Manager automatically at logon\"",
              "Xóa tệp `ServerManager.exe`",
              "Tắt card mạng",
              "Gỡ bỏ Active Directory"
            ],
            "ans": 0,
            "exp": "Có thể bật lại bất cứ lúc nào từ Start Menu."
          }
        ],
        "summary": "Server Manager là trung tâm điều phối trực quan giúp một quản trị viên giám sát sức khỏe, dịch vụ và sự kiện của hàng chục máy chủ từ một bảng điều khiển duy nhất."
      },
      {
        "id": 14,
        "title": "Bài 14. Cài đặt Roles và Features",
        "simId": "ws-sim-roles",
        "labModule": "server_manager",
        "objectives": [
          "Phân biệt chính xác **Server Roles (Vai trò máy chủ)**, **Role Services (Dịch vụ thành phần)** và **Features (Tính năng bổ trợ)**.",
          "Cài đặt và gỡ bỏ Roles/Features bằng cả giao diện Wizard (**Add Roles and Features**) lẫn PowerShell (`Get-WindowsFeature`, `Install-WindowsFeature`, `Uninstall-WindowsFeature`).",
          "Hiểu nguyên tắc tối giản: chỉ cài đúng Roles và Features thực sự cần thiết cho chức năng của máy chủ."
        ],
        "coreTheory": [
          "Khi vừa cài xong, Windows Server là một nền tảng \"sạch\" chưa cung cấp dịch vụ mạng nào cho người dùng. Để biến nó thành máy chủ chuyên dụng, ta cài thêm **Roles (Vai trò)** và **Features (Tính năng)**:\n• **Role (Vai trò chính)**: là chức năng cốt lõi phục vụ nhiều người dùng/máy tính trong mạng — ví dụ: `AD-Domain-Services` (AD DS), `DNS`, `DHCP`, `File-Services`, `Web-Server` (IIS), `Hyper-V`.\n• **Role Service**: là các mô-đun con bên trong một Role (ví dụ bên trong `File-Services` có `FS-Resource-Manager` – FSRM, `FS-DFS-Namespace`).\n• **Feature (Tính năng bổ trợ)**: hỗ trợ chính hoạt động quản trị của bản thân máy chủ đó — ví dụ: `Windows-Server-Backup`, `Failover-Clustering`, `BitLocker`, `Telnet-Client`, bộ công cụ quản trị `RSAT`.",
          "Mỗi khi cài một Role mới (như `AD-Domain-Services`, `DHCP` hay `DNS`), hãy lưu ý **2 giai đoạn**: (1) Cài đặt tệp nhị phân của Role (`Install-WindowsFeature ... -IncludeManagementTools`); và (2) **Cấu hình sau cài đặt (Post-Deployment Configuration)** — ví dụ nâng cấp thành Domain Controller hoặc ủy quyền (Authorize) DHCP Server trong AD!"
        ],
        "versionDiff": "Các tên định danh PowerShell (`AD-Domain-Services`, `DNS`, `DHCP`, `Web-Server`, `Hyper-V`, `Windows-Server-Backup`) hoàn toàn thống nhất trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Server Role",
            "vi": "Vai trò dịch vụ chính mà máy chủ cung cấp cho toàn mạng (AD DS, DNS, DHCP, IIS...)"
          },
          {
            "en": "Server Feature",
            "vi": "Tính năng phần mềm hỗ trợ vận hành và quản trị máy chủ (Backup, Clustering...)"
          },
          {
            "en": "IncludeManagementTools",
            "vi": "Tham số PowerShell tự động cài kèm công cụ quản trị GUI/CLI của Role"
          },
          {
            "en": "Post-Deployment Configuration",
            "vi": "Bước cấu hình kích hoạt bắt buộc sau khi cài xong tệp nhị phân Role"
          }
        ],
        "diagram": {
          "title": "Quy trình biến Windows Server sạch thành Máy chủ dịch vụ",
          "nodes": [
            "1. Kiểm kê Role (Get-WindowsFeature)",
            "2. Cài đặt Role + Management Tools",
            "3. Khởi động lại nếu cần (-Restart)",
            "4. Post-Deployment Configuration",
            "5. Kiểm tra dịch vụ & Firewall"
          ]
        },
        "uiGuide": {
          "path": "Server Manager → Manage → Add Roles and Features (hoặc PowerShell Lab)",
          "desc": "Bấm chọn cài đặt từng Role và quan sát trạng thái chuyển từ Available sang Installed đồng bộ với PowerShell Lab!"
        },
        "steps": [
          "Mở PowerShell Lab trong Windows Server Lab và chạy `Get-WindowsFeature` để xem danh sách Roles & Features đang cài đặt và khả dụng.",
          "Chạy `Install-WindowsFeature -Name Web-Server -IncludeManagementTools` và kiểm tra ngay trong Server Manager UI thấy IIS đã chuyển sang trạng thái **Installed**!",
          "Thử cài đặt 1 Feature như `Windows-Server-Backup` trực tiếp từ giao diện Server Manager mô phỏng."
        ],
        "powershell": {
          "cmd": "Get-WindowsFeature | Where-Object Installed -eq $true; Install-WindowsFeature -Name Web-Server -IncludeManagementTools",
          "desc": "Liệt kê các Role/Feature đã cài và cài đặt mới máy chủ Web IIS kèm công cụ quản trị."
        },
        "realExample": "Triển khai một máy chủ chuyên làm Web Server nội bộ chỉ cần cài `Web-Server` (IIS) và `Windows-Server-Backup` — KHÔNG cài kèm DHCP, AD DS hay Hyper-V để giữ máy chủ nhẹ, ổn định và an toàn tối đa.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Dùng `Get-WindowsFeature` trong PowerShell Lab để kiểm tra xem vai trò `DNS`, `DHCP` và `Hyper-V` đã được cài hay chưa."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Cài đặt vai trò `Web-Server` và tính năng `Windows-Server-Backup` bằng PowerShell Lab, sau đó kiểm chứng trong giao diện Server Manager và IIS Manager mô phỏng."
        },
        "commonErrors": [
          {
            "err": "Cài xong Role `AD-Domain-Services` hoặc `DHCP` nhưng quên bước **Post-Deployment Configuration** (biểu tượng lá cờ vàng trên Server Manager) nên dịch vụ chưa hoạt động!",
            "fix": "Luôn kiểm tra biểu tượng lá cờ thông báo góc trên Server Manager sau khi cài Role để hoàn tất bước cấu hình kích hoạt."
          },
          {
            "err": "Gõ sai tên định danh kỹ thuật trong PowerShell (ví dụ gõ `Install-WindowsFeature \"Active Directory\"` thay vì `AD-Domain-Services`).",
            "fix": "Luôn chạy `Get-WindowsFeature *từ_khóa*` trước để tra đúng cột `Name` chuẩn."
          }
        ],
        "securityNotes": "Tuân thủ nguyên tắc \"Minimum Footprint\": gỡ bỏ ngay các Role/Feature không còn sử dụng bằng `Uninstall-WindowsFeature` để đóng bớt cổng mạng và thu hẹp bề mặt tấn công.",
        "quiz": [
          {
            "q": "Đâu là sự khác biệt cơ bản giữa **Server Role** và **Feature** trong Windows Server?",
            "opts": [
              "Server Role là vai trò dịch vụ chính phục vụ người dùng/máy tính trong mạng (AD DS, DNS, DHCP, IIS); Feature là tính năng bổ trợ cho bản thân máy chủ (Backup, Failover Clustering, BitLocker)",
              "Role chỉ chạy trên Windows 11",
              "Feature không thể cài bằng PowerShell",
              "Hai khái niệm hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Hiểu đúng Role vs Feature giúp tìm đúng mục khi cấu hình trên Wizard."
          },
          {
            "q": "Mục nào sau đây là một **Feature** (chứ không phải Server Role)?",
            "opts": [
              "Windows Server Backup và Failover Clustering",
              "Active Directory Domain Services (AD DS)",
              "DNS Server",
              "DHCP Server"
            ],
            "ans": 0,
            "exp": "Backup, Clustering, BitLocker nằm ở bước Select Features trong Wizard."
          },
          {
            "q": "Lệnh PowerShell chuẩn để cài đặt vai trò IIS Web Server kèm công cụ quản trị là gì?",
            "opts": [
              "`Install-WindowsFeature -Name Web-Server -IncludeManagementTools`",
              "`Add-IIS -All`",
              "`New-Role IIS`",
              "`Start-WebsiteServer`"
            ],
            "ans": 0,
            "exp": "Tên định danh chuẩn của IIS là `Web-Server`."
          },
          {
            "q": "Tham số `-IncludeManagementTools` trong lệnh `Install-WindowsFeature` có tác dụng gì?",
            "opts": [
              "Tự động cài đặt kèm các công cụ quản trị (GUI snap-ins và module PowerShell) cho Role vừa cài",
              "Tự động xóa dữ liệu cũ",
              "Tắt Firewall",
              "Cài đặt trên mọi máy trạm Windows 11"
            ],
            "ans": 0,
            "exp": "Thiếu tham số này bạn sẽ không thấy công cụ quản trị tương ứng trong menu Tools."
          },
          {
            "q": "Để tra cứu tên định danh kỹ thuật (`Name`) chính xác của các vai trò liên quan đến DHCP trước khi cài bằng PowerShell, ta dùng lệnh nào?",
            "opts": [
              "`Get-WindowsFeature *dhcp*`",
              "`Find-Role dhcp`",
              "`Show-DHCPName`",
              "`Get-ADUser dhcp`"
            ],
            "ans": 0,
            "exp": "Ký tự đại diện `*` giúp lọc nhanh trong danh sách hàng trăm Role/Feature."
          },
          {
            "q": "Biểu tượng **lá cờ có tam giác cảnh báo màu vàng** xuất hiện ở góc trên Server Manager ngay sau khi cài xong Role `AD-Domain-Services` báo hiệu điều gì?",
            "opts": [
              "Cần thực hiện bước cấu hình sau cài đặt (Post-Deployment Configuration — ví dụ nâng cấp thành Domain Controller)",
              "Ổ cứng bị hỏng",
              "Bản quyền Windows hết hạn",
              "Bị nhiễm mã độc"
            ],
            "ans": 0,
            "exp": "Cài xong nhị phân mới là bước 1; phải hoàn tất Post-Deployment dịch vụ mới thực sự vận hành."
          },
          {
            "q": "Lệnh PowerShell nào dùng để gỡ bỏ một vai trò hoặc tính năng không còn cần dùng nhằm tăng bảo mật?",
            "opts": [
              "`Uninstall-WindowsFeature -Name <TênRole>`",
              "`Delete-Role`",
              "`Drop-Feature`",
              "`Clear-Windows`"
            ],
            "ans": 0,
            "exp": "Gỡ bỏ tính năng thừa giúp thu hẹp bề mặt tấn công."
          },
          {
            "q": "Tên định danh chuẩn (`Name`) của vai trò Active Directory Domain Services trong PowerShell là gì?",
            "opts": [
              "`AD-Domain-Services`",
              "`Active-Directory`",
              "`ADDS-Role`",
              "`Domain-Controller`"
            ],
            "ans": 0,
            "exp": "Tên chuẩn dùng với `Install-WindowsFeature -Name AD-Domain-Services`."
          },
          {
            "q": "Tham số `-WhatIf` khi chạy thử `Install-WindowsFeature -Name Hyper-V -WhatIf` có tác dụng gì?",
            "opts": [
              "Mô phỏng xem trước những thành phần nào sẽ được cài và có cần khởi động lại không MÀ CHƯA thực sự thay đổi hệ thống!",
              "Bắt buộc khởi động lại ngay",
              "Xóa Hyper-V",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "`-WhatIf` là công cụ kiểm thử an toàn tuyệt vời trong PowerShell."
          },
          {
            "q": "Khi cài đặt Role `Hyper-V` lên một máy chủ vật lý, hệ thống có yêu cầu khởi động lại (Restart) không?",
            "opts": [
              "Có! Vì Hyper-V kích hoạt lớp ảo hóa Hypervisor Type-1 chạy ngay bên dưới hệ điều hành Host nên bắt buộc Restart",
              "Không bao giờ cần khởi động lại",
              "Chỉ cần đóng trình duyệt",
              "Chỉ cần rút dây mạng"
            ],
            "ans": 0,
            "exp": "Có thể thêm tham số `-Restart` để tự động khởi động lại sau khi cài."
          }
        ],
        "summary": "Phân biệt rạch ròi Role vs Feature và thành thạo bộ lệnh `Get/Install/Uninstall-WindowsFeature` là kỹ năng nền tảng để triển khai mọi dịch vụ trên Windows Server."
      },
      {
        "id": 15,
        "title": "Bài 15. Quản trị từ xa và Windows Admin Center",
        "simId": "ws-sim-roles",
        "labModule": "dashboard",
        "objectives": [
          "Hiểu kiến trúc không cần tác nhân (Agentless) chạy trên nền trình duyệt web của **Windows Admin Center (WAC)**.",
          "Phân biệt các công cụ quản trị từ xa chuẩn Microsoft: **Windows Admin Center**, **RSAT trên Windows 11**, **Server Manager**, **PowerShell Remoting (WinRM)** và **RDP**.",
          "Hiểu các yêu cầu kết nối (HTTPS 443 / 6516, WinRM 5985/5986) và nguyên tắc triển khai máy trạm quản trị chuyên dụng (PAW)."
        ],
        "coreTheory": [
          "**Windows Admin Center (WAC)** là nền tảng quản trị hiện đại miễn phí của Microsoft chạy hoàn toàn qua trình duyệt web (Edge/Chrome) với kiến trúc **Agentless** (không phải cài phần mềm nặng lên từng máy chủ đích — WAC giao tiếp từ xa bằng **PowerShell Remoting over WinRM** và **WMI/CIM**!).",
          "Một màn hình WAC thay thế gọn gàng hầu hết các công cụ MMC rải rác cũ: xem biểu đồ hiệu năng CPU/RAM/Network thời gian thực, quản lý Services, Processes, Event Viewer, File Explorer, Registry, Firewall, Certificates, Roles & Features, Hyper-V VM, Storage Spaces và thậm chí mở trực tiếp cửa sổ PowerShell hoặc RDP ngay trên trình duyệt — đặc biệt là **cứu cánh số 1 để quản trị trực quan các máy chủ Server Core**!",
          "Trên máy trạm **Windows 11**, kỹ thuật viên còn có thể cài **RSAT (Remote Server Administration Tools)** qua Settings → Optional Features để chạy trực tiếp ADUC, DNS Manager, DHCP Manager, GPMC ngay tại bàn làm việc mà không cần đăng nhập RDP vào Domain Controller!"
        ],
        "versionDiff": "Windows Admin Center phiên bản v2 (2410+) nâng cấp kiến trúc mô-đun hiện đại hỗ trợ quản lý tập trung đồng thời Windows Server 2019, 2022, 2025, máy trạm Windows 11 và cụm Azure Local / Azure Arc.",
        "glossary": [
          {
            "en": "Windows Admin Center (WAC)",
            "vi": "Công cụ quản trị Windows Server nền web miễn phí chính thức của Microsoft"
          },
          {
            "en": "Agentless Management",
            "vi": "Quản trị từ xa không cần cài thêm phần mềm đại lý (agent) trên máy đích"
          },
          {
            "en": "WinRM / WMI-CIM",
            "vi": "Giao thức và mô hình đối tượng tiêu chuẩn để quản trị Windows từ xa"
          },
          {
            "en": "PAW (Privileged Access Workstation)",
            "vi": "Máy trạm Windows 11 tăng cường bảo mật chuyên dùng cho quản trị viên"
          }
        ],
        "diagram": {
          "title": "Kiến trúc quản trị tập trung bằng Windows Admin Center (WAC)",
          "nodes": [
            "Trình duyệt Quản trị viên (HTTPS)",
            "WAC Gateway Server",
            "Giao thức WinRM / PowerShell Remoting",
            "Máy chủ đích: DC01 / CORE01 / HYPERV01",
            "Tích hợp tùy chọn: Azure Arc / Backup"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Dashboard NOC + Server Manager + PowerShell Lab",
          "desc": "Giao diện Windows Server Lab được thiết kế lấy cảm hứng trực tiếp từ trải nghiệm quản trị tập trung hiện đại của Windows Admin Center."
        },
        "steps": [
          "Khám phá các khu vực điều khiển trung tâm trong Windows Server Lab: Dashboard, Server Manager, Services, Event Viewer và PowerShell.",
          "So sánh ưu điểm quản trị máy chủ qua WAC/RSAT so với việc lúc nào cũng đăng nhập RDP trực tiếp vào máy chủ.",
          "Chạy `Test-NetConnection -ComputerName DC01 -Port 5985` trên PowerShell Lab kiểm tra cổng WinRM."
        ],
        "powershell": {
          "cmd": "Enable-PSRemoting -Force; Test-NetConnection -ComputerName 192.168.10.10 -Port 5985",
          "desc": "Bật dịch vụ quản trị từ xa PowerShell Remoting/WinRM và kiểm tra cổng HTTP WinRM (5985)."
        },
        "realExample": "Quản trị viên dùng laptop Windows 11 cài RSAT + truy cập cổng web HTTPS của Windows Admin Center để quản lý đồng bộ 6 máy chủ Server Core đặt trong phòng máy lạnh mà không cần bước vào phòng Server.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Liệt kê 5 tác vụ quản trị có thể thực hiện ngay trên trình duyệt bằng Windows Admin Center mà không cần mở RDP."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "So sánh 3 phương thức quản trị từ xa (Windows Admin Center, RSAT trên Windows 11, RDP) về tiêu chí: tài nguyên máy chủ tiêu tốn, khả năng quản trị Server Core và mức độ bảo mật."
        },
        "commonErrors": [
          {
            "err": "Đăng nhập RDP liên tục vào Domain Controller chỉ để tạo 1 tài khoản học sinh mới!",
            "fix": "Thực hành chuẩn bảo mật: cài RSAT hoặc dùng WAC từ máy trạm quản trị Windows 11 để giảm tối đa việc mở phiên đăng nhập trực tiếp trên DC."
          },
          {
            "err": "Để cổng web Windows Admin Center mở công khai thẳng ra Internet không qua VPN hay chứng chỉ HTTPS hợp lệ.",
            "fix": "Chỉ cho phép truy cập WAC trong mạng quản trị nội bộ (Management VLAN) hoặc qua VPN có xác thực đa yếu tố (MFA)."
          }
        ],
        "securityNotes": "Luôn dùng chứng chỉ TLS hợp lệ cho Windows Admin Center (thay chứng chỉ tự ký mặc định trong môi trường doanh nghiệp) và áp dụng phân quyền RBAC chỉ cho nhóm quản trị viên.",
        "quiz": [
          {
            "q": "Đặc điểm kiến trúc nổi bật nhất của **Windows Admin Center (WAC)** là gì?",
            "opts": [
              "Quản trị nền trình duyệt web theo cơ chế không cần tác nhân (Agentless), giao tiếp từ xa bằng PowerShell Remoting qua WinRM và WMI/CIM",
              "Phải cài phần mềm nặng 5 GB lên mọi máy chủ đích",
              "Chỉ chạy trên hệ điều hành MS-DOS",
              "Yêu cầu trả phí bản quyền riêng đắt hơn Windows Server"
            ],
            "ans": 0,
            "exp": "WAC hoàn toàn miễn phí đi kèm giấy phép Windows Server hợp lệ và không cần cài agent."
          },
          {
            "q": "Hai cổng TCP chuẩn của giao thức **WinRM** (HTTP và HTTPS) được Windows Admin Center và PowerShell Remoting sử dụng là gì?",
            "opts": [
              "TCP 5985 (HTTP – mã hóa nội dung Kerberos) và TCP 5986 (HTTPS)",
              "TCP 20 và TCP 21",
              "UDP 67 và UDP 68",
              "TCP 110 và TCP 995"
            ],
            "ans": 0,
            "exp": "5985 là cổng WinRM mặc định trong mạng Domain nội bộ."
          },
          {
            "q": "Để cài các công cụ quản trị đồ họa như ADUC, DNS, DHCP, GPMC ngay trên máy trạm **Windows 11** (không cần RDP vào máy chủ), ta cài bộ tính năng nào?",
            "opts": [
              "RSAT (Remote Server Administration Tools) trong Optional Features",
              "DirectX 12",
              "Windows Media Player",
              "Paint 3D"
            ],
            "ans": 0,
            "exp": "RSAT cho phép quản trị viên thao tác trực tiếp từ máy trạm Windows 11 an toàn hơn rất nhiều."
          },
          {
            "q": "Vì sao hạn chế đăng nhập **RDP trực tiếp vào Domain Controller** và ưu tiên quản trị qua RSAT/WAC là thực hành tốt?",
            "opts": [
              "Giảm nguy cơ lộ thông tin xác thực quản trị trong bộ nhớ máy chủ và hạn chế phiên đồ họa tốn RAM trên DC",
              "Vì Domain Controller không hỗ trợ chuột",
              "Vì RDP không chạy trên Windows Server 2022",
              "Để tiết kiệm điện bàn phím"
            ],
            "ans": 0,
            "exp": "Kết hợp PAW + RSAT/WAC là mô hình bảo vệ Tier-0 của Microsoft."
          },
          {
            "q": "**PAW (Privileged Access Workstation)** trong quản trị hệ thống an toàn là gì?",
            "opts": [
              "Máy trạm Windows 11 được khóa chặt bảo mật (không lướt web, không đọc email) dành riêng cho quản trị viên thao tác hệ thống máy chủ",
              "Máy tính công cộng ở thư viện trường",
              "Máy chủ in ấn",
              "Thiết bị phát Wi-Fi"
            ],
            "ans": 0,
            "exp": "PAW ngăn mã độc từ web/email đánh cắp tài khoản quản trị cấp cao."
          },
          {
            "q": "Windows Admin Center có hỗ trợ quản trị các máy chủ chạy **Windows Server Core** không?",
            "opts": [
              "Có! WAC cung cấp giao diện đồ họa đầy đủ qua trình duyệt cho cả Server Core lẫn Desktop Experience",
              "Không, chỉ quản trị được Desktop Experience",
              "Chỉ quản trị được máy in",
              "Chỉ xem được giờ hệ thống"
            ],
            "ans": 0,
            "exp": "WAC biến việc quản trị Server Core trở nên trực quan y hệt GUI."
          },
          {
            "q": "Để bật nhanh PowerShell Remoting / WinRM trên một máy chủ Windows Server, ta chạy lệnh PowerShell nào?",
            "opts": [
              "`Enable-PSRemoting -Force`",
              "`Start-RemoteWeb`",
              "`Open-WinRMAll`",
              "`Install-RDP`"
            ],
            "ans": 0,
            "exp": "Trên Windows Server 2012 R2 trở về sau, WinRM thực chất đã được bật sẵn mặc định!"
          },
          {
            "q": "Chứng chỉ số mặc định khi mới cài đặt Windows Admin Center là loại gì và cần xử lý ra sao khi đưa vào vận hành doanh nghiệp?",
            "opts": [
              "Chứng chỉ tự ký (Self-signed hết hạn sau 60 ngày); trong doanh nghiệp nên thay bằng chứng chỉ cấp từ Internal CA để tin cậy và không cảnh báo trình duyệt",
              "Chứng chỉ vĩnh viễn 100 năm",
              "Không sử dụng HTTPS",
              "Dùng mật khẩu văn bản rõ"
            ],
            "ans": 0,
            "exp": "Thay chứng chỉ CA nội bộ đảm bảo kênh HTTPS tới WAC đáng tin cậy."
          },
          {
            "q": "Có nên mở công khai cổng giao diện quản trị Windows Admin Center trực tiếp ra mạng Internet công cộng không?",
            "opts": [
              "Tuyệt đối KHÔNG! Chỉ cho phép truy cập từ mạng quản trị nội bộ hoặc qua VPN có xác thực đa yếu tố (MFA)",
              "Nên mở công khai cho mọi người xem",
              "Càng nhiều người vào càng tốt",
              "Bắt buộc mở cổng 80 không mã hóa"
            ],
            "ans": 0,
            "exp": "Cổng quản trị luôn là mục tiêu tấn công hàng đầu nếu lộ ra Internet."
          },
          {
            "q": "Windows Admin Center hỗ trợ quản trị tối ưu những hệ điều hành Windows Server nào sau đây?",
            "opts": [
              "Windows Server 2019, Windows Server 2022, Windows Server 2025 (cùng máy trạm Windows 10/11)",
              "Chỉ Windows Server 2000",
              "Chỉ Linux không hỗ trợ Windows",
              "Chỉ điện thoại di động"
            ],
            "ans": 0,
            "exp": "WAC là công cụ hợp nhất thế hệ mới của Microsoft cho toàn bộ hệ sinh thái Windows Server hiện đại."
          }
        ],
        "summary": "Windows Admin Center và RSAT trên Windows 11 hiện đại hóa hoàn toàn việc quản trị từ xa: nhẹ nhàng, tập trung, an toàn và tối ưu tuyệt đối cho Server Core."
      },
      {
        "id": 16,
        "title": "Bài 16. Quản lý Services, Processes và tài nguyên hệ thống",
        "simId": "ws-sim-troubleshoot",
        "labModule": "server_manager",
        "objectives": [
          "Phân biệt rõ **Service (Dịch vụ chạy nền hệ thống)** và **Process (Tiến trình ứng dụng)** trên Windows Server.",
          "Quản lý vòng đời dịch vụ (`Running`, `Stopped`, `Paused`), 4 chế độ khởi động (`Automatic`, `Automatic (Delayed Start)`, `Manual`, `Disabled`) và cấu hình tự phục hồi (**Recovery Actions**).",
          "Theo dõi trực quan 4 tài nguyên sống còn của máy chủ: **CPU, RAM, Disk I/O và Network** bằng Task Manager, Resource Monitor và PowerShell."
        ],
        "coreTheory": [
          "**Process (Tiến trình)** là một chương trình đang thực thi trong bộ nhớ RAM (có `PID` duy nhất, tiêu tốn CPU/RAM). **Windows Service (Dịch vụ)** là một loại tiến trình đặc biệt chạy liên tục dưới nền ngay cả khi **chưa có ai đăng nhập màn hình** (ví dụ: `NTDS` của AD DS, `DNS`, `DHCPServer`, `W3SVC` của IIS, `LanmanServer` chia sẻ tệp SMB, `vmms` quản lý Hyper-V).",
          "Bốn kiểu khởi động (`StartType`) của Service: **Automatic** (tự chạy ngay khi boot máy chủ), **Automatic (Delayed Start)** (chạy trễ ~2 phút sau boot để tránh nghẽn khởi động), **Manual** (chỉ chạy khi có người/dịch vụ khác gọi) và **Disabled** (vô hiệu hóa hoàn toàn). Trong thẻ **Recovery** của `services.msc`, quản trị viên có thể cấu hình tự động **Restart the Service** khi dịch vụ bất ngờ gặp lỗi sập lần 1 và lần 2!",
          "Giám sát 4 tài nguyên cốt lõi giúp phát hiện sớm \"nút cổ chai\" (**Bottleneck**): CPU duy trì > 85% kéo dài (thiếu vCPU hoặc tiến trình treo), RAM còn trống < 10% gây **Paging** nặng ra ổ đĩa, Disk Queue Length cao gây giật lag File/DB Server, hoặc băng thông Network bão hòa."
        ],
        "versionDiff": "Task Manager trên Windows Server 2025 được làm mới giao diện hiện đại giống Windows 11 (có thanh tìm kiếm tiến trình trực tiếp, chế độ tối và thẻ hiệu năng trực quan hơn hẳn Server 2019/2022).",
        "glossary": [
          {
            "en": "Windows Service",
            "vi": "Dịch vụ hệ thống chạy nền liên tục không phụ thuộc phiên đăng nhập người dùng"
          },
          {
            "en": "Process / PID",
            "vi": "Tiến trình đang chạy trong RAM với mã định danh số nguyên duy nhất"
          },
          {
            "en": "Service Dependencies",
            "vi": "Quan hệ phụ thuộc (dịch vụ A cần dịch vụ B chạy trước mới khởi động được)"
          },
          {
            "en": "Bottleneck",
            "vi": "Nút cổ chai tài nguyên (CPU/RAM/Disk/Network) làm chậm toàn hệ thống"
          }
        ],
        "diagram": {
          "title": "Vòng đời Dịch vụ (Service) & 4 Trụ cột Tài nguyên Máy chủ",
          "nodes": [
            "Services: NTDS / DNS / DHCP / W3SVC",
            "Trạng thái: Running ↔ Stopped (Recovery)",
            "CPU Usage (%)",
            "RAM & Pagefile (%)",
            "Disk I/O & Network Throughput"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Dashboard NOC (Biểu đồ CPU/RAM/Disk) & Server Manager → Services",
          "desc": "Theo dõi trực tiếp biểu đồ tài nguyên giả lập, bật/tắt dịch vụ và quan sát tác động tức thời sang các dịch vụ khác."
        },
        "steps": [
          "Mở PowerShell Lab chạy `Get-Service` và `Get-Process` để quan sát danh sách dịch vụ và tiến trình trên máy chủ mô phỏng.",
          "Thử chạy `Stop-Service -Name W3SVC` rồi kiểm tra trạng thái Website trên mô-đun IIS (Website lập tức ngừng phản hồi!), sau đó khôi phục lại bằng `Start-Service -Name W3SVC`!",
          "Quan sát biểu đồ CPU, RAM, Disk và Network tại Dashboard NOC."
        ],
        "powershell": {
          "cmd": "Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU, WorkingSet; Restart-Service -Name DNS",
          "desc": "Tìm Top 5 tiến trình tiêu thụ CPU cao nhất và khởi động lại dịch vụ DNS Server."
        },
        "realExample": "Dịch vụ in ấn `Print Spooler` (`Spooler`) trên Print Server bị treo khiến 40 lệnh in kẹt cứng → quản trị viên chạy `Restart-Service Spooler` từ xa xử lý xong trong 3 giây mà không cần khởi động lại cả máy chủ!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Dùng PowerShell Lab chạy `Get-Service` và `Get-Process` để tìm dịch vụ `DHCPServer` và tiến trình tốn RAM nhất."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Thực hiện kịch bản dừng dịch vụ `DNS` bằng `Stop-Service -Name DNS`, kiểm tra ảnh hưởng ở mô-đun DNS Server, rồi khởi động lại bằng `Start-Service -Name DNS`."
        },
        "commonErrors": [
          {
            "err": "Dừng nhầm dịch vụ cốt lõi như `RpcSs` (Remote Procedure Call) hoặc `NTDS` khiến hàng loạt dịch vụ phụ thuộc khác sập dây chuyền!",
            "fix": "Luôn kiểm tra tab **Dependencies** (hoặc `Get-Service -Name <tên> -DependentServices`) trước khi dừng bất kỳ dịch vụ hệ thống nào."
          },
          {
            "err": "Chỉ thấy RAM sử dụng 75% trên máy chủ SQL/File rồi tưởng bị rò rỉ bộ nhớ.",
            "fix": "Hệ điều hành và CSDL chủ động dùng RAM làm bộ nhớ đệm (Cache) để tăng tốc; chỉ đáng lo khi Available RAM cạn kiệt kèm Paging đĩa tăng vọt."
          }
        ],
        "securityNotes": "Vô hiệu hóa (`Disabled`) các dịch vụ không cần thiết trên máy chủ (như `Print Spooler` trên Domain Controller — bài học nổi tiếng từ lỗ hổng PrintNightmare!) để thu hẹp tối đa nguy cơ bị khai thác.",
        "quiz": [
          {
            "q": "Điểm khác biệt cốt lõi giữa **Windows Service** và ứng dụng người dùng thông thường là gì?",
            "opts": [
              "Windows Service chạy liên tục dưới nền ngay cả khi chưa có ai đăng nhập vào màn hình Windows",
              "Windows Service chỉ chạy khi mở trình duyệt",
              "Windows Service không tiêu thụ RAM",
              "Windows Service không có PID"
            ],
            "ans": 0,
            "exp": "Nhờ cơ chế Service, máy chủ vừa khởi động xong là DNS, DHCP, AD DS và IIS đã sẵn sàng phục vụ mạng."
          },
          {
            "q": "Tên kỹ thuật của dịch vụ cốt lõi cung cấp **Active Directory Domain Services** và **IIS Web Server** lần lượt là gì?",
            "opts": [
              "`NTDS` và `W3SVC`",
              "`WORD` và `EXCEL`",
              "`PING` và `TRACERT`",
              "`PAINT` và `CALC`"
            ],
            "ans": 0,
            "exp": "Biết tên kỹ thuật dịch vụ giúp kiểm soát nhanh bằng `Get/Start/Stop/Restart-Service`."
          },
          {
            "q": "Lệnh PowerShell nào tìm ra 5 tiến trình đang sử dụng nhiều CPU nhất trên máy chủ?",
            "opts": [
              "`Get-Process | Sort-Object CPU -Descending | Select-Object -First 5`",
              "`Get-Service -Top 5`",
              "`Stop-Process *`",
              "`Get-ADUser -CPU 5`"
            ],
            "ans": 0,
            "exp": "Kết hợp Pipeline (`|`) giữa `Get-Process`, `Sort-Object` và `Select-Object` cực kỳ mạnh mẽ."
          },
          {
            "q": "Chế độ khởi động dịch vụ **`Automatic (Delayed Start)`** có tác dụng gì?",
            "opts": [
              "Khởi động dịch vụ tự động nhưng trễ khoảng 1–2 phút sau khi hệ điều hành hoàn tất boot nhằm tránh nghẽn CPU/Disk lúc khởi động",
              "Không bao giờ khởi động dịch vụ",
              "Chỉ chạy vào Chủ Nhật",
              "Xóa dịch vụ sau 2 phút"
            ],
            "ans": 0,
            "exp": "Thường dùng cho các dịch vụ không cấp thiết ngay giây đầu tiên khi boot."
          },
          {
            "q": "Thẻ **Recovery** trong cấu hình thuộc tính của một Windows Service (`services.msc`) cho phép thiết lập gì?",
            "opts": [
              "Hành động tự động phục hồi (như tự động `Restart the Service`) khi dịch vụ gặp lỗi sập đột ngột",
              "Sao lưu ảnh cá nhân",
              "Đổi tên miền",
              "Định dạng ổ đĩa"
            ],
            "ans": 0,
            "exp": "Giúp tăng độ sẵn sàng tự phục hồi của dịch vụ trước sự cố tạm thời."
          },
          {
            "q": "Tại sao Microsoft khuyến nghị nên **vô hiệu hóa (`Disabled`) dịch vụ `Print Spooler`** trên các máy chủ Domain Controller?",
            "opts": [
              "Domain Controller không cần làm máy chủ in; tắt `Print Spooler` đóng hoàn toàn nguy cơ các lỗ hổng leo thang đặc quyền như PrintNightmare!",
              "Vì `Print Spooler` làm mất tên miền",
              "Vì `Print Spooler` chiếm hết 100% ổ cứng",
              "Vì Domain Controller cấm kết nối mạng"
            ],
            "ans": 0,
            "exp": "Đây là quy tắc bảo mật chuẩn công nghiệp (Hardening DC)."
          },
          {
            "q": "Khi bấm dừng một dịch vụ mà hệ thống cảnh báo có các dịch vụ khác đang phụ thuộc vào nó, khái niệm đó gọi là gì?",
            "opts": [
              "Service Dependencies (Quan hệ phụ thuộc dịch vụ)",
              "DHCP Lease",
              "Subnet Mask",
              "RAID Parity"
            ],
            "ans": 0,
            "exp": "Ví dụ nhiều dịch vụ mạng phụ thuộc chặt vào `RPC` (`RpcSs`)."
          },
          {
            "q": "Hiện tượng máy chủ bị chậm nghiêm trọng do thiếu RAM, phải liên tục đẩy dữ liệu từ RAM xuống tệp `pagefile.sys` trên ổ cứng gọi là gì?",
            "opts": [
              "Paging / Thrashing (nghẽn bộ nhớ ảo)",
              "Multicasting",
              "Subnetting",
              "Caching tối ưu"
            ],
            "ans": 0,
            "exp": "Nâng cấp RAM vật lý hoặc giảm ứng dụng chạy thừa sẽ giải quyết dứt điểm tình trạng này."
          },
          {
            "q": "Lệnh PowerShell nào dùng để khởi động lại ngay dịch vụ `DNS` sau khi thay đổi cấu hình nâng cao?",
            "opts": [
              "`Restart-Service -Name DNS`",
              "`Reboot-DNS`",
              "`Format-DNS`",
              "`Delete-Service DNS`"
            ],
            "ans": 0,
            "exp": "`Restart-Service` dừng và khởi động lại dịch vụ gọn trong 1 bước."
          },
          {
            "q": "Tổ hợp phím nhanh để mở trực tiếp **Task Manager** trên Windows Server (Desktop Experience) và Windows 11 là gì?",
            "opts": [
              "`Ctrl + Shift + Esc`",
              "`Ctrl + C`",
              "`Alt + F1`",
              "`Windows + P`"
            ],
            "ans": 0,
            "exp": "Mở thẳng Task Manager không cần qua màn hình Ctrl+Alt+Del."
          }
        ],
        "summary": "Làm chủ vòng đời Services, kiểm tra Dependencies, cấu hình tự phục hồi Recovery và đọc hiểu 4 chỉ số CPU/RAM/Disk/Network giúp vận hành máy chủ trơn tru không gián đoạn."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 4 – Quản lý Máy chủ",
      "questions": [
        {
          "q": "Giao thức chuẩn đứng sau quản trị từ xa của Server Manager và Windows Admin Center là gì?",
          "opts": [
            "WinRM (PowerShell Remoting, cổng TCP 5985/5986)",
            "Telnet (TCP 23)",
            "FTP (TCP 21)",
            "POP3 (TCP 110)"
          ],
          "ans": 0,
          "exp": "WinRM thay thế các giao thức cũ không an toàn."
        },
        {
          "q": "Lệnh PowerShell nào dùng để cài đặt vai trò `DNS` kèm công cụ quản trị?",
          "opts": [
            "`Install-WindowsFeature -Name DNS -IncludeManagementTools`",
            "`New-DNSServer`",
            "`Start-DNSRole`",
            "`Add-ADUser DNS`"
          ],
          "ans": 0,
          "exp": "Chuẩn cmdlet của module `ServerManager`."
        },
        {
          "q": "Mục nào sau đây là **Feature** (tính năng bổ trợ) chứ không phải **Server Role**?",
          "opts": [
            "Windows Server Backup",
            "Active Directory Domain Services",
            "IIS Web Server",
            "Hyper-V"
          ],
          "ans": 0,
          "exp": "Backup nằm trong danh mục Features."
        },
        {
          "q": "Dịch vụ nào nên được **Disabled** trên Domain Controller để tăng cường bảo mật theo khuyến nghị Microsoft?",
          "opts": [
            "`Print Spooler` (`Spooler`)",
            "`NTDS`",
            "`DNS`",
            "`KDC` (Kerberos)"
          ],
          "ans": 0,
          "exp": "Tắt Print Spooler trên DC phòng chống lỗ hổng PrintNightmare."
        },
        {
          "q": "Công cụ nền web miễn phí của Microsoft cho phép quản trị đồ họa máy chủ Server Core qua trình duyệt là gì?",
          "opts": [
            "Windows Admin Center (WAC)",
            "Internet Information Services",
            "Notepad",
            "Disk Cleanup"
          ],
          "ans": 0,
          "exp": "WAC hỗ trợ quản trị Agentless toàn diện qua trình duyệt."
        }
      ]
    }
  },
  {
    "id": 5,
    "title": "Chương 5. Active Directory Domain Services",
    "desc": "Kiến trúc Active Directory, Domain – Tree – Forest – Domain Controller, cài đặt vai trò AD DS và nâng cấp máy chủ thành Domain Controller.",
    "lessons": [
      {
        "id": 17,
        "title": "Bài 17. Giới thiệu Active Directory",
        "simId": "ws-sim-adds",
        "labModule": "ad",
        "objectives": [
          "Hiểu bản chất **Active Directory Domain Services (AD DS)** — dịch vụ thư mục trung tâm quản lý danh tính, xác thực và phân quyền trong mạng Windows doanh nghiệp.",
          "Nắm được 4 giao thức/thành phần lõi đứng sau Active Directory: **LDAP**, **Kerberos**, **DNS** và cơ sở dữ liệu **`NTDS.dit`** + thư mục **`SYSVOL`**.",
          "Phân biệt AD DS với các thành phần khác trong gia đình Active Directory (AD CS chứng chỉ số, AD FS liên kết danh tính) và với **Microsoft Entra ID** trên đám mây."
        ],
        "coreTheory": [
          "**Active Directory Domain Services (AD DS)** là \"bộ não quản trị danh tính\" của hệ thống mạng Windows Server: nó lưu trữ tập trung thông tin mọi đối tượng (**Objects**) trong tổ chức — gồm Người dùng (`User`), Máy tính (`Computer`), Nhóm (`Group`), Đơn vị tổ chức (`OU`), Máy in và Tài nguyên chia sẻ — trong một cơ sở dữ liệu phân cấp đặt tại **`C:\\Windows\\NTDS\\NTDS.dit`**!",
          "Bốn trụ cột kỹ thuật giúp AD DS vận hành mượt mà: **(1) Kerberos v5 (cổng 88)**: giao thức xác thực an toàn dùng vé mã hóa (TGT & Service Ticket) thay vì truyền mật khẩu rõ qua mạng; **(2) LDAP/LDAPS (389/636)**: giao thức truy vấn và cập nhật thông tin đối tượng trong cây thư mục; **(3) DNS (cổng 53)**: bản ghi **SRV** giúp máy trạm tự tìm thấy Domain Controller (AD DS KHÔNG THỂ hoạt động nếu thiếu DNS!); **(4) `SYSVOL`**: thư mục chia sẻ lưu trữ các kịch bản đăng nhập và tệp chính sách Group Policy được đồng bộ giữa mọi DC qua DFSR.",
          "Lưu ý phân biệt: **Active Directory (AD DS)** chạy tại chỗ (On-Premises) dùng Kerberos/LDAP/GPO, còn **Microsoft Entra ID** (tên cũ là Azure Active Directory) là dịch vụ định danh đám mây dùng OAuth2/OIDC/SAML — hai hệ thống này thường kết nối lai (Hybrid) với nhau trong doanh nghiệp hiện đại!"
        ],
        "versionDiff": "Windows Server 2025 mang lại bản nâng cấp AD DS lớn nhất trong nhiều năm: hỗ trợ kích thước trang cơ sở dữ liệu **32k** (so với 8k cũ từ thời Windows 2000), cải thiện mã hóa Kerberos AES-SHA256/384, hỗ trợ mật khẩu tài khoản quản trị máy chủ dMSA (Delegated Managed Service Accounts) và tăng bảo mật LDAP encryption mặc định.",
        "glossary": [
          {
            "en": "AD DS (Active Directory Domain Services)",
            "vi": "Dịch vụ thư mục trung tâm quản trị danh tính và tài nguyên mạng Windows"
          },
          {
            "en": "NTDS.dit",
            "vi": "Tệp cơ sở dữ liệu lõi của Active Directory lưu trữ toàn bộ đối tượng Domain"
          },
          {
            "en": "SYSVOL",
            "vi": "Thư mục chia sẻ công khai trên DC lưu tệp cấu hình GPO và Login Script"
          },
          {
            "en": "Kerberos v5",
            "vi": "Giao thức xác thực dựa trên vé mã hóa (Ticket) mặc định của Active Directory"
          }
        ],
        "diagram": {
          "title": "4 Thành phần lõi của Active Directory Domain Services",
          "nodes": [
            "Cơ sở dữ liệu NTDS.dit (User/Group/OU/PC)",
            "Thư mục SYSVOL (GPO & Scripts)",
            "Kerberos v5 (Xác thực vé - Port 88)",
            "LDAP / LDAPS (Truy vấn - Port 389/636)",
            "DNS SRV Records (Định vị DC - Port 53)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory (ADUC)",
          "desc": "Quan sát cấu trúc cây thư mục `school.example`, các OU, User, Group và máy tính gia nhập Domain."
        },
        "steps": [
          "Mở mô phỏng Active Directory bên dưới và quan sát cách máy trạm Windows 11 định vị DC qua DNS rồi xin vé Kerberos.",
          "Mở thẻ **Active Directory (ADUC)** trong Windows Server Lab để duyệt cấu trúc mẫu `school.example`.",
          "Chạy `Get-ADUser` và `Get-ADOrganizationalUnit` trên PowerShell Lab để xem dữ liệu đối tượng AD."
        ],
        "powershell": {
          "cmd": "Get-ADDomain | Select-Object DNSRoot, NetBIOSName, DomainMode, PDCEmulator",
          "desc": "Hiển thị thông tin tổng quan về Domain Active Directory hiện tại."
        },
        "realExample": "Toàn bộ 120 máy học sinh, 20 máy giáo viên và 10 máy hành chính của trường `school.example` đều xác thực tập trung về `DC01.school.example` thông qua Kerberos chỉ bằng 1 bộ tài khoản duy nhất.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Mở thẻ Active Directory trong Windows Server Lab, duyệt qua 7 OU của trường học mẫu `school.example` và đếm số lượng tài khoản hiện có."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích bằng sơ đồ trình tự 3 bước diễn ra khi một giáo viên gõ username/password đăng nhập trên máy trạm Windows 11 (DNS SRV lookup → Kerberos TGT → Tải GPO từ SYSVOL)."
        },
        "commonErrors": [
          {
            "err": "Nghĩ rằng có thể chạy Active Directory mà KHÔNG cần DNS Server.",
            "fix": "DNS là điều kiện sống còn của AD DS: máy trạm dùng bản ghi `SRV` trong DNS để tìm máy chủ KDC/LDAP xác thực."
          },
          {
            "err": "Sao chép thủ công tệp `NTDS.dit` bằng Windows Explorer khi dịch vụ NTDS đang chạy để sao lưu!",
            "fix": "`NTDS.dit` luôn bị khóa độc quyền; phải sao lưu chuẩn bằng **System State Backup** (Windows Server Backup / VSS)."
          }
        ],
        "securityNotes": "Bảo vệ tuyệt đối máy chủ chứa `NTDS.dit` (Tier-0): kẻ tấn công đánh cắp được tệp `NTDS.dit` cùng khóa SYSTEM có thể bẻ khóa ngoại tuyến toàn bộ mật khẩu băm của tổ chức!",
        "quiz": [
          {
            "q": "Cơ sở dữ liệu lưu trữ toàn bộ đối tượng (User, Group, Computer, OU) của Active Directory nằm trong tệp nào trên Domain Controller?",
            "opts": [
              "`C:\\Windows\\NTDS\\NTDS.dit`",
              "`C:\\Windows\\System32\\hosts`",
              "`C:\\inetpub\\wwwroot\\index.html`",
              "`C:\\Users\\ad.txt`"
            ],
            "ans": 0,
            "exp": "NTDS.dit (Directory Information Tree) là tệp CSDL lõi dựa trên công nghệ ESE."
          },
          {
            "q": "Thư mục chia sẻ `SYSVOL` trên mỗi Domain Controller dùng để lưu trữ nội dung quan trọng nào?",
            "opts": [
              "Các tệp cấu hình chính sách Group Policy (GPO) và kịch bản đăng nhập (Logon Scripts)",
              "Tệp nhạc và video giải trí",
              "Bản sao lưu toàn bộ máy trạm",
              "Bộ cài trình duyệt web"
            ],
            "ans": 0,
            "exp": "SYSVOL được đồng bộ tự động giữa các DC bằng DFSR."
          },
          {
            "q": "Giao thức xác thực mặc định dựa trên cơ chế cấp vé mã hóa (Ticket) của Active Directory là gì?",
            "opts": [
              "Kerberos v5 (cổng 88)",
              "Telnet (cổng 23)",
              "FTP (cổng 21)",
              "HTTP (cổng 80)"
            ],
            "ans": 0,
            "exp": "Kerberos không bao giờ gửi mật khẩu gốc dạng văn bản rõ qua mạng."
          },
          {
            "q": "Dịch vụ mạng nào là điều kiện BẮT BUỘC không thể thiếu để Active Directory hoạt động và để máy trạm tìm thấy Domain Controller?",
            "opts": [
              "DNS Server (chứa các bản ghi SRV định vị dịch vụ AD)",
              "IIS Web Server",
              "Print Server",
              "FTP Server"
            ],
            "ans": 0,
            "exp": "Không có DNS chuẩn, máy trạm không thể Join Domain hay đăng nhập AD."
          },
          {
            "q": "Giao thức dùng để truy vấn, tìm kiếm và chỉnh sửa các đối tượng bên trong cây thư mục Active Directory là gì?",
            "opts": [
              "LDAP (389) và phiên bản mã hóa LDAPS (636)",
              "SMTP (25)",
              "ICMP",
              "DHCP (67/68)"
            ],
            "ans": 0,
            "exp": "LDAP là chuẩn giao thức truy cập thư mục nhẹ."
          },
          {
            "q": "Nâng cấp kỹ thuật lớn về cơ sở dữ liệu Active Directory xuất hiện trên **Windows Server 2025** là gì?",
            "opts": [
              "Hỗ trợ kích thước trang cơ sở dữ liệu 32k (tăng mạnh quy mô thuộc tính và hiệu năng so với trang 8k truyền thống)",
              "Loại bỏ hoàn toàn DNS",
              "Lưu toàn bộ AD vào tệp Excel",
              "Giảm số tài khoản tối đa xuống 100"
            ],
            "ans": 0,
            "exp": "32k database pages là cải tiến nền tảng lớn nhất của AD DS sau hơn 20 năm."
          },
          {
            "q": "Sự khác nhau chính giữa **Active Directory Domain Services (AD DS)** và **Microsoft Entra ID** (tên cũ Azure AD) là gì?",
            "opts": [
              "AD DS chạy trên máy chủ Windows Server tại chỗ dùng Kerberos/LDAP/GPO; Microsoft Entra ID là dịch vụ định danh đám mây dùng OAuth2/OIDC/SAML",
              "Hai dịch vụ hoàn toàn giống hệt 100% và thay thế nhau không cần cấu hình",
              "Entra ID chỉ chạy offline không có Internet",
              "AD DS không chạy được trên Windows Server 2025"
            ],
            "ans": 0,
            "exp": "Trong thực tế nhiều tổ chức đồng bộ lai giữa AD DS và Microsoft Entra ID (Hybrid Identity)."
          },
          {
            "q": "Thành phần nào trong họ Active Directory chuyên cấp phát và quản lý chứng chỉ số nội bộ (PKI/SSL nội bộ)?",
            "opts": [
              "AD CS (Active Directory Certificate Services)",
              "AD DS",
              "DHCP",
              "Hyper-V"
            ],
            "ans": 0,
            "exp": "AD CS cấp chứng chỉ nội bộ cho HTTPS IIS, LDAPS và Wi-Fi 802.1X."
          },
          {
            "q": "Dịch vụ Windows nào chạy dưới nền đại diện cho chính nhân của Active Directory Domain Services?",
            "opts": [
              "`NTDS` (Active Directory Domain Services)",
              "`W3SVC`",
              "`Spooler`",
              "`DHCPServer`"
            ],
            "ans": 0,
            "exp": "Kiểm tra nhanh bằng `Get-Service NTDS`."
          },
          {
            "q": "Mọi đối tượng (User, Group, Computer) trong Active Directory đều được cấp một mã định danh bảo mật duy nhất không bao giờ tái sử dụng ngay cả khi đổi tên — mã đó gọi là gì?",
            "opts": [
              "SID (Security Identifier)",
              "MAC Address",
              "IP Address",
              "Port Number"
            ],
            "ans": 0,
            "exp": "Hệ thống phân quyền NTFS dựa vào SID chứ không dựa vào tên đăng nhập hiển thị!"
          }
        ],
        "summary": "Active Directory là trái tim quản trị mạng Windows doanh nghiệp, vận hành trên 4 trụ cột NTDS.dit, SYSVOL, Kerberos và DNS."
      },
      {
        "id": 18,
        "title": "Bài 18. Domain, Tree, Forest và Domain Controller",
        "simId": "ws-sim-forest",
        "labModule": "ad",
        "objectives": [
          "Phân biệt chính xác 4 khái niệm kiến trúc logic của Active Directory: **Domain**, **Tree**, **Forest** và **Organizational Unit (OU)**.",
          "Phân biệt thành phần logic (Domain/OU) với thành phần vật lý (**Domain Controller**, **Site**, **Global Catalog**).",
          "Hiểu ranh giới bảo mật thực sự của Active Directory là **Forest** (chứ không phải Domain) và nguyên tắc khuyến nghị dùng **mô hình Single-Forest, Single-Domain** cho đa số doanh nghiệp."
        ],
        "coreTheory": [
          "Cấu trúc logic của Active Directory được tổ chức theo phân cấp cây rõ ràng:\n• **Domain (Miền)**: đơn vị quản trị cốt lõi chứa tập đối tượng chia sẻ chung một CSDL AD và chính sách bảo mật tài khoản (ví dụ `school.example`).\n• **Tree (Cây miền)**: tập hợp một hoặc nhiều Domain chia sẻ **chung một không gian tên DNS phân cấp liên tục** (ví dụ `school.example` là miền gốc và `campus2.school.example` là miền con).\n• **Forest (Rừng miền)**: cấp cao nhất gồm một hoặc nhiều Tree (có thể khác hẳn tên miền, ví dụ `school.example` và `partner.example`), chia sẻ chung duy nhất một **Schema** (định nghĩa khuôn mẫu đối tượng), một **Configuration** và một **Global Catalog (GC)** — **Forest chính là ranh giới bảo mật tối thượng** của AD!",
          "Về mặt vật lý, **Domain Controller (DC)** là máy chủ Windows Server đã cài AD DS và lưu bản sao ghi được của CSDL Domain. **Global Catalog (GC)** lưu bản sao đầy đủ của Domain mình và tập thuộc tính rút gọn của mọi Domain khác trong Forest để tìm kiếm nhanh trên toàn Forest. **AD Sites** phản ánh các vị trí địa lý mạng (như Trụ sở chính – Chi nhánh) để tối ưu lưu lượng đồng bộ Replication.",
          "Khuyến nghị thực tế của Microsoft: 95% trường học và doanh nghiệp chỉ cần thiết kế **1 Forest – 1 Domain** duy nhất rồi dùng các **OU** để phân chia phòng ban/phòng máy — đơn giản, ít lỗi, tiết kiệm máy chủ và dễ bảo trì!"
        ],
        "versionDiff": "Trên Windows Server 2025, mức chức năng mới **Forest/Domain Functional Level 2025** được giới thiệu (trước đó Server 2019 và 2022 vẫn giữ nguyên mức chức năng cao nhất là Windows Server 2016 Functional Level!).",
        "glossary": [
          {
            "en": "Domain / Tree / Forest",
            "vi": "Miền / Cây miền (chung gốc DNS) / Rừng miền (ranh giới bảo mật & Schema cao nhất)"
          },
          {
            "en": "Domain Controller (DC)",
            "vi": "Máy chủ chạy AD DS thực hiện xác thực và lưu trữ cơ sở dữ liệu Domain"
          },
          {
            "en": "Global Catalog (GC)",
            "vi": "Danh mục toàn cục giúp tìm kiếm đối tượng nhanh xuyên suốt mọi Domain trong Forest"
          },
          {
            "en": "Functional Level (DFL / FFL)",
            "vi": "Mức chức năng Domain/Forest quyết định tập tính năng AD nâng cao được mở khóa"
          }
        ],
        "diagram": {
          "title": "Kiến trúc phân cấp Forest – Tree – Domain – OU – DC",
          "nodes": [
            "Forest (Ranh giới bảo mật & 1 Schema chung)",
            "Tree 1: school.example + sub.school.example",
            "Tree 2: edu-group.example (Khác gốc DNS)",
            "Domain Controller: DC01 & DC02 (Replication)",
            "OUs: BanGiamHieu / GiaoVien / HocSinh / PhongMay"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory → Xem sơ đồ Domain / Tree / Forest",
          "desc": "Quan sát trực quan mối quan hệ giữa Forest gốc, Domain, các Domain Controller và cây thư mục OU."
        },
        "steps": [
          "Tương tác trên mô phỏng **Domain, Tree và Forest** bên dưới: thử thêm Child Domain (tạo Tree) và thêm Domain khác tên miền (tạo Tree thứ 2 trong cùng Forest).",
          "Quan sát dấu hiệu phân biệt đâu là thành phần **Logic** (Domain, Tree, Forest, OU) và đâu là thành phần **Vật lý** (DC, Site).",
          "Chạy `Get-ADForest` và `Get-ADDomain` (mô phỏng kiến thức) để nắm các thuộc tính `RootDomain`, `Domains`, `GlobalCatalogs`."
        ],
        "powershell": {
          "cmd": "Get-ADForest | Select-Object Name, RootDomain, ForestMode, Domains, GlobalCatalogs",
          "desc": "Xem cấu trúc toàn bộ Forest, tên miền gốc, mức chức năng Forest Functional Level và danh sách Global Catalog."
        },
        "realExample": "Trường THPT có 3 cơ sở học tập kết nối VPN với nhau KHÔNG cần tạo 3 Domain phức tạp — chỉ cần tạo **1 Forest – 1 Domain (`school.example`)** với 3 **OU** cho 3 cơ sở và đặt thêm 1 **AD Site** tại mỗi cơ sở có kết nối WAN chậm!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Phân loại 8 khái niệm sau thành 2 cột (Cấu trúc Logic vs Cấu trúc Vật lý): Domain, Domain Controller, Tree, Forest, OU, AD Site, Subnet, Group."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao một doanh nghiệp có 3 phòng ban (Kinh doanh, Kỹ thuật, Kế toán) nên tạo 3 OU trong 1 Domain thay vì tạo 3 Domain riêng biệt."
        },
        "commonErrors": [
          {
            "err": "Nhầm tưởng **Domain** là ranh giới bảo mật tuyệt đối cách ly được Enterprise Admin của cùng Forest.",
            "fix": "Theo thiết kế chính thức của Microsoft, **Forest** mới là ranh giới bảo mật (Security Boundary); Domain chỉ là ranh giới quản trị và đồng bộ (Administrative/Replication Boundary)."
          },
          {
            "err": "Tạo quá nhiều Domain con không cần thiết gây tốn gấp bội máy chủ DC (mỗi Domain cần tối thiểu 2 DC dự phòng!).",
            "fix": "Áp dụng mô hình Single-Forest, Single-Domain và dùng OU + Ủy quyền (Delegation of Control) cho từng bộ phận."
          }
        ],
        "securityNotes": "Nếu hai công ty độc lập cần cách ly hoàn toàn quyền quản trị ở mức tuyệt đối (kể cả Enterprise Admin không chạm sang nhau được), phải tách thành 2 **Forest** riêng biệt!",
        "quiz": [
          {
            "q": "Trong kiến trúc Active Directory, đâu mới là **ranh giới bảo mật tối thượng (Security Boundary)** thực sự theo tài liệu chính thức của Microsoft?",
            "opts": [
              "Forest (Rừng miền)",
              "Organizational Unit (OU)",
              "Security Group",
              "Workgroup"
            ],
            "ans": 0,
            "exp": "Trong cùng 1 Forest, quản trị viên một Domain có thể leo thang ảnh hưởng sang toàn Forest; chỉ có Forest mới là ranh giới bảo mật."
          },
          {
            "q": "Sự khác nhau giữa một **Tree** và một **Forest** là gì?",
            "opts": [
              "Các Domain trong cùng 1 Tree chia sẻ chung một không gian tên DNS liên tục (như `a.school.example` và `school.example`); một Forest có thể chứa nhiều Tree có tên miền DNS khác hẳn nhau",
              "Tree lớn hơn Forest",
              "Forest không có Schema",
              "Tree chỉ chứa máy in"
            ],
            "ans": 0,
            "exp": "Mọi Tree trong cùng 1 Forest đều chia sẻ chung 1 Schema và 1 Configuration."
          },
          {
            "q": "Thành phần nào sau đây thuộc cấu trúc **Vật lý (Physical)** của Active Directory?",
            "opts": [
              "Domain Controller (DC) và AD Sites / Subnets",
              "Domain và Tree",
              "Organizational Unit (OU)",
              "Security Group"
            ],
            "ans": 0,
            "exp": "Cấu trúc vật lý mô tả nơi đặt máy chủ và băng thông mạng để tối ưu đồng bộ Replication."
          },
          {
            "q": "Mức chức năng mới **Windows Server 2025 Forest/Domain Functional Level** ra mắt trên phiên bản nào (sau khi 2019 và 2022 vẫn giữ mức 2016)?",
            "opts": [
              "Windows Server 2025",
              "Windows Server 2019",
              "Windows Server 2012",
              "Windows 11"
            ],
            "ans": 0,
            "exp": "Cả Windows Server 2019 và 2022 đều dừng ở mức Functional Level 2016; Windows Server 2025 chính thức mở Functional Level 2025!"
          },
          {
            "q": "Vai trò của **Global Catalog (GC)** trong Forest có nhiều Domain là gì?",
            "opts": [
              "Lưu bản sao đầy đủ của Domain mình và tập thuộc tính rút gọn của mọi đối tượng ở các Domain khác để hỗ trợ tìm kiếm toàn Forest và đăng nhập (Universal Group)",
              "Thay thế hoàn toàn DHCP Server",
              "Lưu trữ các trang web IIS",
              "Chạy máy ảo Hyper-V"
            ],
            "ans": 0,
            "exp": "Mặc định máy chủ DC đầu tiên trong Forest luôn là Global Catalog."
          },
          {
            "q": "Với một trường học hoặc doanh nghiệp 500 nhân sự có 5 phòng ban, thiết kế Active Directory khuyến nghị tốt nhất là gì?",
            "opts": [
              "1 Forest – 1 Domain duy nhất, phân tách 5 phòng ban bằng 5 Organizational Unit (OU)",
              "5 Forest riêng biệt",
              "5 Domain riêng biệt",
              "Dùng Workgroup không cần AD"
            ],
            "ans": 0,
            "exp": "Single-Forest, Single-Domain giúp quản lý gọn nhẹ và tiết kiệm tối đa hạ tầng máy chủ."
          },
          {
            "q": "Khi thêm một Domain mới có tên `branch.school.example` vào dưới Domain gốc `school.example`, Domain mới này được gọi là gì?",
            "opts": [
              "Child Domain (nằm trong cùng Tree `school.example`)",
              "Một Forest mới độc lập",
              "Một OU",
              "Một Workgroup"
            ],
            "ans": 0,
            "exp": "Tự động hình thành mối quan hệ tin cậy hai chiều bắc cầu (Two-Way Transitive Trust) với Parent Domain."
          },
          {
            "q": "Mọi Domain bên trong cùng một Forest đều chia sẻ chung thành phần lõi nào sau đây?",
            "opts": [
              "Cùng một **Schema** (định nghĩa cấu trúc mọi lớp đối tượng và thuộc tính) và cùng **Configuration Partition**",
              "Cùng một địa chỉ IP duy nhất",
              "Cùng một tên máy chủ",
              "Cùng một mật khẩu cho mọi học sinh"
            ],
            "ans": 0,
            "exp": "Nhờ chung 1 Schema, mọi đối tượng trong Forest tuân theo cùng quy chuẩn dữ liệu."
          },
          {
            "q": "Mối quan hệ tin cậy (Trust) tự động được tạo ra giữa Parent Domain và Child Domain trong cùng một Forest có tính chất nào?",
            "opts": [
              "Hai chiều và có tính bắc cầu (Two-Way, Transitive)",
              "Một chiều không bắc cầu",
              "Không có Trust nào",
              "Chỉ tồn tại 24 giờ"
            ],
            "ans": 0,
            "exp": "Nếu A tin B và B tin C thì A tự động tin C trong cùng Forest."
          },
          {
            "q": "Nếu một Domain chỉ có 1 Domain Controller duy nhất và máy chủ đó hỏng ổ cứng không có sao lưu, hậu quả là gì?",
            "opts": [
              "Toàn bộ người dùng mới không xác thực được, mất toàn bộ CSDL Active Directory và Group Policy của Domain!",
              "Máy trạm tự biến thành Domain Controller",
              "Không ảnh hưởng gì",
              "DHCP tự khôi phục AD"
            ],
            "ans": 0,
            "exp": "Luôn triển khai ít nhất 2 Domain Controller đồng bộ cho hệ thống sản xuất."
          }
        ],
        "summary": "Forest là ranh giới bảo mật cao nhất chia sẻ chung 1 Schema; Tree gom các Domain chung gốc DNS; mô hình Single-Forest Single-Domain với OU phân cấp là lựa chọn tối ưu cho hầu hết tổ chức."
      },
      {
        "id": 19,
        "title": "Bài 19. Cài đặt Active Directory Domain Services",
        "simId": "ws-sim-adds",
        "labModule": "server_manager",
        "objectives": [
          "Chuẩn bị đầy đủ điều kiện tiên quyết trước khi cài đặt vai trò **AD DS** (tên máy chuẩn, IP tĩnh, DNS trỏ đúng, ổ đĩa NTFS đủ dung lượng, cập nhật bản vá).",
          "Cài đặt thành công nhị phân vai trò **Active Directory Domain Services (`AD-Domain-Services`)** kèm công cụ quản trị bằng cả Server Manager và PowerShell.",
          "Hiểu rõ sự khác nhau giữa bước **Cài đặt Role AD DS** (Bài 19) và bước **Nâng cấp thành Domain Controller** (Bài 20)."
        ],
        "coreTheory": [
          "Cài đặt một Domain Controller hoàn chỉnh gồm đúng **2 giai đoạn tách biệt rõ ràng**:\n• **Giai đoạn 1 (Bài 19 – Cài đặt Role `AD-Domain-Services`)**: sao chép tệp nhị phân dịch vụ thư mục, module PowerShell `ActiveDirectory` và bộ công cụ quản trị (ADUC, ADAC, Sites and Services, Domains and Trusts) vào máy chủ. Lúc này máy chủ **VẪN CHƯA PHẢI** là Domain Controller và vẫn đang ở chế độ Workgroup (hoặc Member Server)!",
          "Trước khi chạy cài đặt AD DS, kiểm tra 4 điều kiện tiên quyết: (1) Tên máy chủ đã đổi gọn chuẩn (ví dụ `DC01`) và đã khởi động lại; (2) Card mạng đã cấu hình **IPv4 tĩnh** (`192.168.10.10/24`), không dùng DHCP; (3) Tài khoản đang đăng nhập có quyền Administrator cục bộ và mật khẩu đủ phức tạp; (4) Phân vùng lưu `NTDS.dit` và `SYSVOL` được định dạng **NTFS**.",
          "Chỉ với một dòng lệnh PowerShell `Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools`, toàn bộ gói cài đặt AD DS sẽ hoàn tất trong vài chục giây mà không cần bấm hàng loạt màn hình Wizard."
        ],
        "versionDiff": "Trên Windows Server 2019, 2022 và 2025, lệnh `Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools` hoàn toàn đồng nhất; từ Server 2012 trở đi lệnh cũ `dcpromo.exe` đã bị ngừng hỗ trợ và thay hoàn toàn bằng Server Manager / PowerShell `ADDSDeployment`!",
        "glossary": [
          {
            "en": "ADDSDeployment Module",
            "vi": "Module PowerShell chứa các cmdlet cài Forest, Domain và nâng cấp DC"
          },
          {
            "en": "ADUC",
            "vi": "Active Directory Users and Computers — công cụ quản trị đối tượng AD phổ biến nhất"
          },
          {
            "en": "ADAC",
            "vi": "Active Directory Administrative Center — giao diện quản trị AD hiện đại hỗ trợ Recycle Bin"
          },
          {
            "en": "Member Server",
            "vi": "Máy chủ đã gia nhập Domain nhưng không đóng vai trò Domain Controller"
          }
        ],
        "diagram": {
          "title": "Giai đoạn 1: Cài đặt Role AD DS trước khi Promote DC",
          "nodes": [
            "1. Kiểm tra IP tĩnh & Tên máy DC01",
            "2. Install-WindowsFeature AD-Domain-Services",
            "3. Cài kèm RSAT ADUC / ADAC / PowerShell AD",
            "4. Xuất hiện cờ vàng Promote to DC",
            "5. Sẵn sàng chuyển sang Bài 20"
          ]
        },
        "uiGuide": {
          "path": "Server Manager → Add Roles and Features → Tích chọn Active Directory Domain Services",
          "desc": "Thực hành cài Role AD DS trong Server Manager hoặc qua PowerShell Lab."
        },
        "steps": [
          "Mở PowerShell Lab trong Windows Server Lab, kiểm tra tên máy và IP tĩnh bằng `Get-NetIPConfiguration`.",
          "Chạy lệnh `Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools`.",
          "Kiểm tra lại bằng `Get-WindowsFeature AD-Domain-Services` thấy trạng thái `[X] Installed`."
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools",
          "desc": "Cài đặt vai trò Active Directory Domain Services cùng toàn bộ công cụ quản trị ADUC, ADAC và PowerShell AD."
        },
        "realExample": "Khi dựng phòng Lab 2 máy chủ `DC01` (Desktop Experience) và `DC02` (Server Core), kỹ thuật viên chỉ cần chạy đúng cùng 1 dòng lệnh PowerShell ở trên để hoàn tất Giai đoạn 1 trên cả hai máy chủ.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Chạy `Get-WindowsFeature AD-Domain-Services` và `Install-WindowsFeature -Name AD-Domain-Services` trên PowerShell Lab."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao sau khi cài xong Role `AD-Domain-Services` mà chưa bấm Promote, máy chủ vẫn chưa thể tạo User Domain trong ADUC."
        },
        "commonErrors": [
          {
            "err": "Gõ lệnh cũ `dcpromo` từ thời Windows Server 2008 và nhận thông báo lệnh đã bị loại bỏ.",
            "fix": "Từ Windows Server 2012/2019/2022/2025, luôn dùng Server Manager hoặc module PowerShell `ADDSDeployment` (`Install-ADDSForest`, `Install-ADDSDomainController`)."
          },
          {
            "err": "Chưa đặt mật khẩu cho tài khoản Administrator cục bộ hoặc để IP động DHCP trước khi cài AD DS.",
            "fix": "Đặt IP tĩnh cố định và mật khẩu phức tạp trước khi chạy Wizard cài đặt."
          }
        ],
        "securityNotes": "Không cài đặt thêm các ứng dụng web công khai (như IIS phục vụ Internet) hoặc phần mềm bên thứ ba không cần thiết lên cùng máy chủ sẽ làm Domain Controller.",
        "quiz": [
          {
            "q": "Ngay sau khi chạy xong `Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools`, máy chủ ĐÃ trở thành Domain Controller chưa?",
            "opts": [
              "Chưa! Mới chỉ cài đặt tệp nhị phân và công cụ quản trị; cần bước tiếp theo (Promote to Domain Controller) mới chính thức trở thành DC",
              "Đã tự động trở thành DC và tạo xong Domain",
              "Tự động xóa hết tài khoản cục bộ",
              "Tự động Join vào Internet"
            ],
            "ans": 0,
            "exp": "Luôn phân biệt rõ bước Install Role và bước Promote DC."
          },
          {
            "q": "Công cụ dòng lệnh cũ `dcpromo.exe` từ Windows Server 2008 đã được thay thế bằng gì trên Windows Server 2019/2022/2025?",
            "opts": [
              "Server Manager Wizard và các cmdlet PowerShell thuộc module `ADDSDeployment`",
              "Notepad",
              "Diskpart",
              "MSPaint"
            ],
            "ans": 0,
            "exp": "`Install-ADDSForest`, `Install-ADDSDomain` và `Install-ADDSDomainController` là chuẩn hiện đại."
          },
          {
            "q": "Hệ thống tập tin (File System) BẮT BUỘC cho phân vùng lưu thư mục `SYSVOL` của Active Directory là gì?",
            "opts": [
              "NTFS",
              "FAT32",
              "exFAT",
              "ext4"
            ],
            "ans": 0,
            "exp": "Chỉ NTFS hỗ trợ đầy đủ ACL bảo mật và DFSR cho SYSVOL."
          },
          {
            "q": "Công cụ đồ họa hiện đại nào được cài kèm `-IncludeManagementTools` giúp quản trị AD đồng thời hỗ trợ bật **Active Directory Recycle Bin** trực quan?",
            "opts": [
              "Active Directory Administrative Center (ADAC)",
              "Windows Media Player",
              "Paint",
              "Calculator"
            ],
            "ans": 0,
            "exp": "ADAC chạy trên nền PowerShell và hiển thị luôn lịch sử lệnh PowerShell tương ứng với mỗi cú click!"
          },
          {
            "q": "Điều kiện mạng nào cần thiết lập TRƯỚC khi cài đặt AD DS lên máy chủ mới?",
            "opts": [
              "Cấu hình địa chỉ IPv4 tĩnh cố định (tắt nhận IP động DHCP)",
              "Rút cáp mạng và tắt card mạng",
              "Đặt IP là `169.254.1.1`",
              "Tắt giao thức TCP/IP"
            ],
            "ans": 0,
            "exp": "IP tĩnh đảm bảo bản ghi DNS và cấu hình máy trạm không bị phá vỡ."
          },
          {
            "q": "Module PowerShell chứa các lệnh quản trị tài khoản như `Get-ADUser`, `New-ADUser`, `New-ADGroup` tên là gì?",
            "opts": [
              "`ActiveDirectory`",
              "`ADUserTools`",
              "`WinAccounts`",
              "`NetTCPIP`"
            ],
            "ans": 0,
            "exp": "Module `ActiveDirectory` được cài tự động khi kèm `-IncludeManagementTools`."
          },
          {
            "q": "Nếu bạn cài đặt AD DS trên **Server Core**, có thể dùng lệnh `Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools` không?",
            "opts": [
              "Có! Lệnh hoạt động hoàn toàn bình thường trên cả Server Core lẫn Desktop Experience",
              "Không, Server Core không cài được AD DS",
              "Chỉ dùng được chuột trên Server Core",
              "Phải cài thêm trình duyệt web trước"
            ],
            "ans": 0,
            "exp": "PowerShell là giao diện thống nhất giữa Server Core và Desktop Experience."
          },
          {
            "q": "Việc cài chung máy chủ Web công khai ra Internet (IIS Public) trên cùng máy chủ Domain Controller có được khuyến nghị không?",
            "opts": [
              "Tuyệt đối KHÔNG! Domain Controller là tài sản Tier-0 tối mật, nên chỉ chạy AD DS + DNS (và tùy chọn DHCP nội bộ)",
              "Rất khuyến nghị để tiết kiệm 1 máy ảo",
              "Bắt buộc cài IIS mới chạy được AD DS",
              "Không có bất kỳ rủi ro bảo mật nào"
            ],
            "ans": 0,
            "exp": "Cô lập vai trò Tier-0 bảo vệ toàn bộ danh tính của tổ chức."
          },
          {
            "q": "Tùy chọn kiểm tra xem vai trò `AD-Domain-Services` đã cài xong hay chưa bằng PowerShell là lệnh nào?",
            "opts": [
              "`Get-WindowsFeature AD-Domain-Services`",
              "`Test-ADInstall`",
              "`Ping AD-DS`",
              "`Show-Role`"
            ],
            "ans": 0,
            "exp": "Cột `Install State` hiển thị `Installed` khi cài thành công."
          },
          {
            "q": "Khi thêm một máy chủ Windows Server vào một Domain đã tồn tại mà KHÔNG cài vai trò AD DS, máy chủ đó được gọi là gì?",
            "opts": [
              "Member Server (Máy chủ thành viên — ví dụ File Server, Web Server)",
              "Domain Controller",
              "Forest Root",
              "Workgroup PC"
            ],
            "ans": 0,
            "exp": "Trong mạng doanh nghiệp chỉ có 2–3 Domain Controller, còn lại đa số là Member Server."
          }
        ],
        "summary": "Cài đặt Role `AD-Domain-Services` là bước đặt nền móng nhị phân và công cụ quản trị trước khi tiến hành nâng cấp máy chủ thành Domain Controller."
      },
      {
        "id": 20,
        "title": "Bài 20. Nâng cấp máy chủ thành Domain Controller",
        "simId": "ws-sim-adds",
        "labModule": "ad",
        "objectives": [
          "Thực hiện thành thạo quy trình nâng cấp máy chủ thành **Domain Controller (Promote)** cho 3 kịch bản: Tạo Forest mới (`Install-ADDSForest`), Tạo Domain mới trong Forest (`Install-ADDSDomain`), và Thêm DC dự phòng (`Install-ADDSDomainController`).",
          "Hiểu rõ ý nghĩa từng tham số quan trọng: **Root Domain Name**, **NetBIOS Name**, **DSRM Password**, tích hợp **DNS Server & Global Catalog** và kiểm tra **Prerequisites Check**.",
          "Xác minh Domain Controller hoạt động hoàn hảo sau khi khởi động lại (kiểm tra dịch vụ `NTDS`/`DNS`, thư mục `SYSVOL`/`NETLOGON` và bản ghi SRV)."
        ],
        "coreTheory": [
          "Ở **Giai đoạn 2 (Promote to a Domain Controller)**, ta chuyển máy chủ đã cài AD DS thành Domain Controller thực thụ. Ba kịch bản triển khai:\n1. **Add a new forest** (`Install-ADDSForest`): dùng cho DC ĐẦU TIÊN của tổ chức (ví dụ tạo miền `school.example`, tên NetBIOS `SCHOOL`).\n2. **Add a domain controller to an existing domain** (`Install-ADDSDomainController`): dùng để dựng **DC02 dự phòng** đồng bộ Replication với `DC01`!\n3. **Add a new domain to an existing forest** (`Install-ADDSDomain`): tạo Child Domain hoặc Tree Domain mới.",
          "Hai thiết lập cốt lõi trong quá trình Promote:\n• **DNS Server & Global Catalog**: Với DC đầu tiên của Forest, hệ thống BẮT BUỘC chọn cả **DNS Server** (tự động tạo Forward Lookup Zone tích hợp AD cho `school.example`) và **Global Catalog (GC)**.\n• **Mật khẩu DSRM (Directory Services Restore Mode)**: là mật khẩu khôi phục đặc biệt dùng khi khởi động vào chế độ phục hồi an toàn để khôi phục `NTDS.dit` từ bản sao lưu — hãy lưu trữ cực kỳ cẩn mật!",
          "Sau bước **Prerequisites Check** báo dấu tích xanh thành công và hoàn tất cài đặt, máy chủ tự động khởi động lại. Lúc này **tài khoản Administrator cục bộ được nâng thành `SCHOOL\\Administrator` (Domain Admin & Enterprise Admin)** và hai thư mục chia sẻ hệ thống `\\\\DC01\\SYSVOL` và `\\\\DC01\\NETLOGON` xuất hiện!"
        ],
        "versionDiff": "Trên Windows Server 2025, `Install-ADDSForest` hỗ trợ mức chức năng mới `-ForestMode Win2025 -DomainMode Win2025` (trên Windows Server 2019 và 2022 giá trị cao nhất là `WinThreshold` tương ứng Windows Server 2016 Functional Level!).",
        "glossary": [
          {
            "en": "Promote to Domain Controller",
            "vi": "Nâng cấp máy chủ cài AD DS thành Domain Controller thực thụ"
          },
          {
            "en": "DSRM Password",
            "vi": "Mật khẩu chế độ khôi phục Dịch vụ Thư mục khi sửa chữa/phục hồi AD"
          },
          {
            "en": "NetBIOS Name",
            "vi": "Tên miền ngắn (tối đa 15 ký tự, ví dụ SCHOOL) dùng trong dạng `SCHOOL\\user`"
          },
          {
            "en": "NETLOGON Share",
            "vi": "Thư mục chia sẻ bên trong SYSVOL phục vụ xác thực và kịch bản đăng nhập"
          }
        ],
        "diagram": {
          "title": "Quy trình nâng cấp máy chủ thành Domain Controller (Promote)",
          "nodes": [
            "1. Chọn Add a New Forest (school.example)",
            "2. Chọn FFL/DFL + Tích DNS & GC + Đặt DSRM",
            "3. Đường dẫn NTDS / Logs / SYSVOL",
            "4. Prerequisites Check (Xanh hợp lệ)",
            "5. Install & Auto-Reboot → DC01 Sẵn sàng!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory → Tạo Domain & Domain Controller",
          "desc": "Thực hành khởi tạo Domain `school.example`, kiểm tra DC01 và thêm DC02 dự phòng ngay trong phòng Lab."
        },
        "steps": [
          "Mở mô phỏng Active Directory bên dưới hoặc thẻ Active Directory trong Windows Server Lab.",
          "Kiểm tra các thông số của Domain `school.example`: Domain Controller `DC01`, NetBIOS `SCHOOL`, DNS tích hợp và Global Catalog.",
          "Kiểm chứng sau Promote bằng PowerShell Lab: kiểm tra `Get-Service NTDS, DNS` và `Get-DnsServerResourceRecord` thấy các bản ghi `_ldap` / `_kerberos`."
        ],
        "powershell": {
          "cmd": "Install-ADDSForest -DomainName \"school.example\" -DomainNetbiosName \"SCHOOL\" -InstallDns:$true -CreateDnsDelegation:$false -NoRebootOnCompletion:$false -Force",
          "desc": "Tạo Forest & Domain đầu tiên `school.example` kèm DNS Server (sẽ hỏi đặt mật khẩu DSRM an toàn khi chạy trên máy chủ thật)."
        },
        "realExample": "Dựng xong `DC01.school.example` (`192.168.10.10`), bước kiểm tra vàng của quản trị viên là gõ `net share` xác nhận có `SYSVOL` và `NETLOGON`, rồi trỏ Preferred DNS của `DC01` về chính nó (`127.0.0.1` hoặc `192.168.10.10`, và khi có `DC02` trỏ chéo sang `DC02` làm Primary, `127.0.0.1` làm Secondary!).",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab, kiểm tra trạng thái dịch vụ `NTDS` và `DNS`, sau đó tạo thêm 1 Domain Controller dự phòng `DC02` trong giao diện Active Directory mô phỏng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Phân tích sự khác biệt giữa 3 lệnh `Install-ADDSForest`, `Install-ADDSDomain` và `Install-ADDSDomainController`, và nêu quy tắc trỏ DNS chéo tối ưu giữa 2 Domain Controller `DC01` và `DC02`."
        },
        "commonErrors": [
          {
            "err": "Hoảng sợ khi màn hình Prerequisites Check hiện cảnh báo màu vàng: *\"A delegation for this DNS server cannot be created...\"*",
            "fix": "Cảnh báo vàng này HOÀN TOÀN BÌNH THƯỜNG khi bạn tạo Forest nội bộ độc lập mới (không có DNS cha ở ngoài); chỉ cần kiểm tra dòng cuối báo *\"All prerequisite checks passed successfully\"* là cài đặt được!"
          },
          {
            "err": "Trỏ DNS của `DC01` ra thẳng `8.8.8.8` (Google DNS) thay vì chính DNS nội bộ của Domain Controller!",
            "fix": "Google DNS không biết bất kỳ bản ghi nội bộ `school.example` nào! DC phải trỏ DNS về hệ thống DNS nội bộ (còn truy vấn Internet bên ngoài cấu hình qua **DNS Forwarders**!)."
          }
        ],
        "securityNotes": "Mật khẩu DSRM không nên đặt giống mật khẩu Domain Admin thông thường, cần được lưu trữ trong két bảo mật ngoại tuyến và kiểm tra thay đổi định kỳ bằng công cụ `ntdsutil`.",
        "quiz": [
          {
            "q": "Lệnh PowerShell nào được dùng để nâng cấp máy chủ đầu tiên lên làm Domain Controller và tạo một **Forest mới**?",
            "opts": [
              "`Install-ADDSForest`",
              "`Install-ADDSDomainController`",
              "`New-ADUser`",
              "`Start-ADDomain`"
            ],
            "ans": 0,
            "exp": "`Install-ADDSForest` tạo Forest gốc; `Install-ADDSDomainController` dùng để thêm DC phụ vào Domain đã có."
          },
          {
            "q": "Mật khẩu **DSRM (Directory Services Restore Mode)** được thiết lập trong quá trình Promote DC dùng để làm gì?",
            "opts": [
              "Đăng nhập vào chế độ khôi phục an toàn (không chạy dịch vụ NTDS) khi cần phục hồi hoặc sửa chữa cơ sở dữ liệu Active Directory",
              "Dùng cho học sinh đăng nhập hàng ngày",
              "Dùng để mở Wi-Fi",
              "Dùng thay thế cho khóa bản quyền Windows"
            ],
            "ans": 0,
            "exp": "DSRM là \"chìa khóa cứu hộ\" tối quan trọng khi AD gặp sự cố nghiêm trọng."
          },
          {
            "q": "Sau khi Promote máy chủ thành Domain Controller đầu tiên thành công, hai thư mục chia sẻ hệ thống nào BẮT BUỘC phải tồn tại trên DC?",
            "opts": [
              "`SYSVOL` và `NETLOGON`",
              "`Downloads` và `Pictures`",
              "`Temp` và `Music`",
              "`wwwroot` và `Backup`"
            ],
            "ans": 0,
            "exp": "Thiếu `SYSVOL` hoặc `NETLOGON` chứng tỏ quá trình Promote hoặc DFSR bị lỗi."
          },
          {
            "q": "Khi chạy bước **Prerequisites Check** để tạo một Forest nội bộ mới (`school.example`), cảnh báo vàng *\"A delegation for this DNS server cannot be created\"* có nghĩa là gì?",
            "opts": [
              "Hoàn toàn bình thường khi chưa có DNS vùng cha cho tên miền nội bộ đó; bạn vẫn có thể bấm **Install** bình thường nếu dòng tổng kết báo Passed!",
              "Lỗi nghiêm trọng làm hỏng ổ cứng",
              "Sai mật khẩu DSRM",
              "Card mạng bị cháy"
            ],
            "ans": 0,
            "exp": "Đây là cảnh báo phổ biến nhất khiến người mới học lo lắng không cần thiết."
          },
          {
            "q": "Khi hệ thống đã có 2 Domain Controller chạy DNS là `DC01` (`.10`) và `DC02` (`.11`), cấu hình Preferred/Alternate DNS chuẩn của Microsoft trên `DC01` là gì?",
            "opts": [
              "Preferred DNS: `192.168.10.11` (`DC02`) • Alternate DNS: `127.0.0.1` (chính `DC01`)",
              "Preferred DNS: `8.8.8.8` • Alternate DNS: `1.1.1.1`",
              "Để trống cả hai",
              "Preferred DNS: `169.254.1.1`"
            ],
            "ans": 0,
            "exp": "Trỏ chéo DNS tránh tình trạng \"DNS Island\" khi đồng bộ Replication sau khởi động lại."
          },
          {
            "q": "Để thêm máy chủ `DC02` làm Domain Controller dự phòng cho Domain `school.example` đã tồn tại, ta chọn tùy chọn nào trong Wizard?",
            "opts": [
              "Add a domain controller to an existing domain (`Install-ADDSDomainController`)",
              "Add a new forest",
              "Add a new tree",
              "Cài chế độ Workgroup"
            ],
            "ans": 0,
            "exp": "Tạo thêm DC dự phòng đảm bảo hệ thống không bị gián đoạn khi DC01 bảo trì."
          },
          {
            "q": "Tùy chọn **RODC (Read-Only Domain Controller)** trên Windows Server phù hợp nhất cho vị trí nào?",
            "opts": [
              "Chi nhánh từ xa có điều kiện an ninh vật lý kém (không có phòng máy chủ khóa kín), không muốn lưu bản sao mật khẩu ghi được của toàn công ty",
              "Trụ sở chính nơi tạo tài khoản hàng ngày",
              "Máy tính cá nhân học sinh",
              "Web Server công khai"
            ],
            "ans": 0,
            "exp": "RODC chỉ lưu bản sao chỉ đọc và chỉ cache mật khẩu của những người dùng chi nhánh được phép."
          },
          {
            "q": "Sau khi nâng cấp thành Domain Controller đầu tiên thành công, tên đăng nhập của tài khoản quản trị mặc định sẽ có dạng nào?",
            "opts": [
              "`SCHOOL\\Administrator` (hoặc `Administrator@school.example`)",
              "`WORKGROUP\\Guest`",
              "`root@localhost`",
              "`Admin123`"
            ],
            "ans": 0,
            "exp": "Tài khoản Administrator cục bộ được chuyển thành Domain Admin của miền mới."
          },
          {
            "q": "Nếu một Domain Controller bị trỏ Preferred DNS ra thẳng `8.8.8.8` thay vì DNS nội bộ của AD, chuyện gì sẽ xảy ra?",
            "opts": [
              "Các máy trạm không thể tìm thấy bản ghi SRV để Join Domain, đồng bộ Replication và áp dụng Group Policy đều gặp lỗi!",
              "Đăng nhập Domain nhanh gấp đôi",
              "Google tự lưu trữ tài khoản Active Directory giùm",
              "Không ảnh hưởng gì"
            ],
            "ans": 0,
            "exp": "DNS nội bộ quản lý tên miền AD; muốn phân giải tên miền Internet thì cấu hình **Forwarders** bên trong DNS Server!"
          },
          {
            "q": "Tên NetBIOS của Domain (ví dụ `SCHOOL`) có giới hạn tối đa bao nhiêu ký tự theo chuẩn Windows?",
            "opts": [
              "Tối đa 15 ký tự (không chứa dấu chấm hoặc khoảng trắng)",
              "Tối đa 255 ký tự",
              "Đúng 3 ký tự",
              "Không giới hạn độ dài"
            ],
            "ans": 0,
            "exp": "Tên NetBIOS dùng cho định dạng đăng nhập truyền thống `DOMAIN\\Username`."
          }
        ],
        "summary": "Hoàn tất bước Promote biến máy chủ Windows Server thành Domain Controller đầy đủ sức mạnh kèm DNS tích hợp, Global Catalog và thư mục SYSVOL sẵn sàng phục vụ toàn hệ thống."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 5 – Active Directory Domain Services",
      "questions": [
        {
          "q": "Tệp cơ sở dữ liệu lõi chứa toàn bộ đối tượng của Active Directory là gì?",
          "opts": [
            "`NTDS.dit`",
            "`SYSVOL.exe`",
            "`dns.cfg`",
            "`users.csv`"
          ],
          "ans": 0,
          "exp": "Lưu mặc định tại `C:\\Windows\\NTDS\\NTDS.dit`."
        },
        {
          "q": "Đâu là ranh giới bảo mật cao nhất của Active Directory?",
          "opts": [
            "Forest",
            "Domain",
            "OU",
            "Site"
          ],
          "ans": 0,
          "exp": "Mọi Domain trong cùng Forest chia sẻ chung 1 Schema và nằm trong cùng ranh giới bảo mật."
        },
        {
          "q": "Giao thức xác thực mặc định của Active Directory là gì và chạy ở cổng nào?",
          "opts": [
            "Kerberos v5 (cổng 88)",
            "HTTP (cổng 80)",
            "FTP (cổng 21)",
            "RDP (cổng 3389)"
          ],
          "ans": 0,
          "exp": "Kerberos sử dụng vé mã hóa an toàn."
        },
        {
          "q": "Lệnh PowerShell nào tạo Forest mới khi nâng cấp Domain Controller đầu tiên?",
          "opts": [
            "`Install-ADDSForest`",
            "`Install-WindowsFeature DNS`",
            "`New-ADUser`",
            "`Enable-PSRemoting`"
          ],
          "ans": 0,
          "exp": "Chạy sau bước cài Role `AD-Domain-Services`."
        },
        {
          "q": "Mật khẩu DSRM dùng trong tình huống nào?",
          "opts": [
            "Khởi động chế độ Directory Services Restore Mode để phục hồi/sửa chữa Active Directory",
            "Đăng nhập hàng ngày của học sinh",
            "Kết nối Wi-Fi khách",
            "Mở trình duyệt web"
          ],
          "ans": 0,
          "exp": "Mật khẩu khôi phục đặc biệt cần bảo quản rất cẩn thận."
        }
      ]
    }
  }
];
