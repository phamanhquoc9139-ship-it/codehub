// CodeHub Windows Server Curriculum - Part 4 (Chapters 16-20, Lessons 61-80, 200 MCQs + 5 Chapter Tests + 30-Q Final Exam + PowerShell & Port Refs)
window.WS_CHAPTERS_P4 = [
  {
    "id": 16,
    "title": "Chương 16. Bảo mật Windows Server",
    "desc": "Windows Defender Firewall, quản lý bản vá (WSUS/Hotpatching), bảo vệ tài khoản đặc quyền tối thiểu, Security Baseline và Audit Policy.",
    "lessons": [
      {
        "id": 61,
        "title": "Bài 61. Windows Defender Firewall",
        "simId": "ws-sim-firewall",
        "labModule": "firewall",
        "objectives": [
          "Hiểu cơ chế lọc gói tin có trạng thái (**Stateful Firewall**) của **Windows Defender Firewall with Advanced Security (`wf.msc`)** và 3 hồ sơ mạng (**Domain**, **Private**, **Public**).",
          "Tạo và kiểm thử chính xác **Inbound Rules** (luồng vào — mặc định Chặn) và **Outbound Rules** (luồng ra — mặc định Cho phép) theo giao thức TCP/UDP, cổng và IP nguồn/đích.",
          "Áp dụng quy tắc ưu tiên (Explicit Block thắng Allow) và quản lý tập trung cấu hình Firewall qua Group Policy."
        ],
        "coreTheory": [
          "**Windows Defender Firewall with Advanced Security (`wf.msc`)** là tường lửa tích hợp cấp máy chủ hoạt động theo cơ chế **Stateful Inspection** (ghi nhớ phiên kết nối hợp lệ để tự động cho gói phản hồi đi qua). Nó chia 3 hồ sơ mạng độc lập: **Domain Profile** (tự kích hoạt khi máy xác thực với Domain Controller), **Private Profile** (mạng tin cậy) và **Public Profile** (mạng không tin cậy, khóa chặt nhất!).",
          "Hành vi mặc định của Windows Firewall trên cả 3 Profile: **Inbound Connections = Block** (chặn tất cả kết nối lạ từ ngoài đi vào, trừ các quy tắc mở tường minh cho từng Role như DNS 53, HTTP 80, HTTPS 443, SMB 445) và **Outbound Connections = Allow** (nhưng bạn vẫn có thể tạo Outbound Block Rules để chặn phần mềm độc hại gọi ra ngoài!).",
          "**Quy tắc xử lý xung đột**: Trong Windows Defender Firewall, một quy tắc **Block (Chặn)** luôn có độ ưu tiên cao hơn quy tắc **Allow (Cho phép)** khớp cùng lưu lượng! Luôn ghi rõ **Remote IP Scope** (chỉ mở cổng quản trị cho IP quản trị thay vì `Any`!)."
        ],
        "versionDiff": "Trên Windows Server 2022/2025, `New-NetFirewallRule` thuộc module `NetSecurity` hỗ trợ đẩy quy tắc tập trung qua GPO và hỗ trợ kiểm soát cả các quy tắc cho giao thức QUIC (UDP 443).",
        "glossary": [
          {
            "en": "Stateful Firewall",
            "vi": "Tường lửa theo dõi trạng thái phiên kết nối, tự cho phép gói phản hồi của kết nối hợp lệ"
          },
          {
            "en": "Inbound / Outbound Rule",
            "vi": "Quy tắc kiểm soát lưu lượng đi vào máy chủ (Inbound) và đi ra từ máy chủ (Outbound)"
          },
          {
            "en": "Domain / Private / Public Profile",
            "vi": "Ba hồ sơ mạng áp dụng mức quy tắc tường lửa phù hợp với môi trường kết nối"
          },
          {
            "en": "wf.msc",
            "vi": "Lệnh mở nhanh giao diện Windows Defender Firewall with Advanced Security"
          }
        ],
        "diagram": {
          "title": "Luồng kiểm lọc gói tin qua Windows Defender Firewall (wf.msc)",
          "nodes": [
            "Gói tin đi vào (Inbound: TCP/UDP, Port, Source IP)",
            "Xác định Profile (Domain / Private / Public)",
            "Kiểm tra quy tắc BLOCK trước (Block thắng Allow!)",
            "Kiểm tra quy tắc ALLOW khớp Port + Remote IP",
            "Không khớp quy tắc nào → Mặc định BLOCK!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Windows Defender Firewall",
          "desc": "Tạo quy tắc Inbound/Outbound (TCP/UDP, Port, IP, Allow/Block) và gửi gói tin kiểm thử trực tiếp để xem quy tắc nào chặn hoặc cho phép!"
        },
        "steps": [
          "Mở thẻ **Firewall** trong Windows Server Lab để xem bảng quy tắc Inbound & Outbound hiện có.",
          "Tạo quy tắc Inbound **Allow TCP 443 (HTTPS)** cho `WEB01` từ `Any`, và quy tắc **Block TCP 3389 (RDP)** từ IP công cộng.",
          "Chạy bộ kiểm thử gói tin (Packet Tester) ngay trong thẻ Firewall để xác nhận gói HTTPS được phép còn gói RDP lạ bị chặn!"
        ],
        "powershell": {
          "cmd": "New-NetFirewallRule -DisplayName \"Allow-HTTPS-Web01\" -Direction Inbound -Protocol TCP -LocalPort 443 -Action Allow; New-NetFirewallRule -DisplayName \"Allow-RDP-PAW-Only\" -Direction Inbound -Protocol TCP -LocalPort 3389 -RemoteAddress 192.168.10.50/32 -Action Allow",
          "desc": "Mở cổng HTTPS 443 và chỉ cho phép RDP 3389 từ duy nhất 1 địa chỉ IP máy quản trị `/32`."
        },
        "realExample": "Sau khi cài dịch vụ Web cổng tùy chỉnh `8080` trên `WEB01`, máy cục bộ mở được `http://localhost:8080` nhưng mọi máy trạm trong trường báo Timeout → tạo ngay 1 quy tắc Inbound Allow TCP 8080 trong `wf.msc` là cả trường truy cập mượt mà trong 1 giây!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (Firewall), tạo 1 quy tắc Inbound Allow TCP 80 cho Web Server và 1 quy tắc Outbound Block TCP 23 (Telnet), sau đó kiểm thử bằng Packet Tester."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab xử lý tình huống **\"Firewall chặn kết nối tới dịch vụ máy chủ\"** để khôi phục kết nối hợp lệ mà KHÔNG tắt toàn bộ tường lửa."
        },
        "commonErrors": [
          {
            "err": "Bấm **Turn Windows Defender Firewall off** cho cả 3 Profile mỗi khi gặp lỗi kết nối mạng!",
            "fix": "Tắt Firewall phá bỏ toàn bộ phòng thủ biên máy chủ (chống di chuyển ngang trong LAN)! Luôn giữ bật Firewall và chỉ mở đúng cổng/IP cần thiết."
          },
          {
            "err": "Tạo quy tắc Allow cho Profile `Private` trong khi card mạng máy chủ Domain đang áp Profile `Domain` → gói tin vẫn bị chặn!",
            "fix": "Kiểm tra Profile đang Active của card mạng trước khi gán quy tắc."
          }
        ],
        "securityNotes": "Chỉ mở đúng các cổng dịch vụ thực sự cần thiết theo nguyên tắc Default-Deny và giới hạn tham số `RemoteAddress` cho các cổng quản trị (3389, 5985, 1433).",
        "quiz": [
          {
            "q": "Hành vi mặc định của **Windows Defender Firewall** đối với kết nối đi vào (**Inbound**) và đi ra (**Outbound**) lần lượt là gì?",
            "opts": [
              "Inbound mặc định **Block** (trừ các quy tắc Allow cụ thể); Outbound mặc định **Allow**",
              "Cả hai đều Allow tất cả",
              "Cả hai đều Block tất cả",
              "Inbound Allow, Outbound Block"
            ],
            "ans": 0,
            "exp": "Cơ chế Default-Deny Inbound chặn mọi truy cập trái phép từ bên ngoài vào máy chủ."
          },
          {
            "q": "Nếu trên Windows Firewall có đồng thời 1 quy tắc **Allow TCP 445** và 1 quy tắc **Block TCP 445** đều khớp với gói tin đang tới, hành động nào sẽ được thực thi?",
            "opts": [
              "**Block** (quy tắc Chặn luôn có độ ưu tiên cao hơn quy tắc Cho phép)",
              "Allow",
              "Hỏi người dùng bấm OK",
              "Tắt card mạng"
            ],
            "ans": 0,
            "exp": "Giống nguyên tắc Explicit Deny trong NTFS."
          },
          {
            "q": "Ba hồ sơ mạng (**Firewall Profiles**) của Windows Defender Firewall là gì?",
            "opts": [
              "**Domain**, **Private** và **Public**",
              "Local, Global và Universal",
              "Primary, Secondary và Stub",
              "Basic, Dynamic và RAID"
            ],
            "ans": 0,
            "exp": "Khi máy gia nhập AD và liên lạc được DC, Windows tự kích hoạt **Domain Profile**."
          },
          {
            "q": "Lệnh gõ trong Run (`Win + R`) mở trực tiếp giao diện **Windows Defender Firewall with Advanced Security** là gì?",
            "opts": [
              "`wf.msc`",
              "`gpmc.msc`",
              "`diskmgmt.msc`",
              "`inetmgr`"
            ],
            "ans": 0,
            "exp": "`wf.msc` cho phép quản lý chi tiết Inbound/Outbound Rules và Connection Security Rules."
          },
          {
            "q": "Khi tạo quy tắc Firewall cho phép Remote Desktop (`TCP 3389`), cách cấu hình AN TOÀN nhất là gì?",
            "opts": [
              "Giới hạn trường **Remote IP Address** chỉ cho phép từ IP máy quản trị PAW (`192.168.10.50/32`) hoặc Management VLAN, áp dụng trên Domain Profile",
              "Mở `Any IP` trên cả 3 Profile Domain/Private/Public",
              "Tắt hẳn Firewall cho tiện",
              "Mở luôn cổng 1–65535"
            ],
            "ans": 0,
            "exp": "Thu hẹp Remote IP Scope chặn đứng phần lớn nguy cơ di chuyển ngang trong LAN."
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo mới một quy tắc tường lửa trên Windows Server?",
            "opts": [
              "`New-NetFirewallRule`",
              "`Add-FirewallPort`",
              "`Create-WinBlock`",
              "`Set-ADFirewall`"
            ],
            "ans": 0,
            "exp": "Thuộc module `NetSecurity`."
          },
          {
            "q": "Tại sao khi một máy chủ mở dịch vụ web nội bộ ở cổng `8080`, trình duyệt tại chính máy chủ mở `http://localhost:8080` thành công nhưng máy trạm khác mở `http://192.168.10.14:8080` lại bị Timeout?",
            "opts": [
              "Chưa tạo quy tắc **Inbound Allow TCP 8080** trên Windows Defender Firewall của máy chủ đó (kết nối Loopback cục bộ không đi qua lọc Inbound ngoài)",
              "Cổng 8080 không tồn tại",
              "HTML viết sai",
              "Thiếu ổ đĩa RAID"
            ],
            "ans": 0,
            "exp": "Kiểm tra bằng `Test-NetConnection -Port 8080` từ máy trạm sẽ phát hiện ngay `TcpTestSucceeded : False`."
          },
          {
            "q": "Tính chất **Stateful Inspection** của Windows Defender Firewall có nghĩa là gì?",
            "opts": [
              "Theo dõi bảng trạng thái kết nối: khi máy chủ chủ động gửi yêu cầu TCP ra ngoài hợp lệ, tường lửa tự động cho phép các gói phản hồi thuộc đúng phiên đó quay về mà không cần mở Inbound rộng rãi",
              "Không cần lưu trạng thái gói tin",
              "Tự động xóa nhật ký mỗi phút",
              "Chỉ lọc theo địa chỉ MAC"
            ],
            "ans": 0,
            "exp": "Stateful Firewall vừa an toàn vừa giúp cấu hình gọn hơn nhiều so với Stateless ACL."
          },
          {
            "q": "Vì sao quản trị viên KHÔNG nên tắt hoàn toàn Windows Defender Firewall của các máy chủ bên trong LAN ngay cả khi đã có Firewall biên ngoài Internet?",
            "opts": [
              "Theo kiến trúc **Phòng thủ chiều sâu (Defense in Depth / Zero Trust)**, Host Firewall chặn đứng mã độc lây lan ngang từ một máy trạm bị nhiễm trong LAN sang các máy chủ!",
              "Vì Windows Server không cho phép tắt",
              "Vì tắt Firewall làm mất màn hình",
              "Vì tắt Firewall làm đầy ổ cứng"
            ],
            "ans": 0,
            "exp": "Host Firewall là bức tường ngăn cháy lan cực kỳ quan trọng bên trong nội bộ."
          },
          {
            "q": "Để triển khai đồng bộ cùng một bộ quy tắc Windows Firewall xuống toàn bộ 120 máy trạm Windows 11 của 3 phòng máy, công cụ nào hiệu quả nhất?",
            "opts": [
              "**Group Policy (GPO)** → *Computer Config → Policies → Windows Settings → Security Settings → Windows Defender Firewall with Advanced Security*",
              "Đi từng máy gõ lệnh bằng tay",
              "Gửi email hướng dẫn học sinh tự cấu hình",
              "Cấu hình trong DHCP Scope"
            ],
            "ans": 0,
            "exp": "Quản trị Firewall tập trung bằng GPO đảm bảo 100% máy trạm tuân thủ đúng chuẩn an ninh."
          }
        ],
        "summary": "Windows Defender Firewall là lớp phòng vệ bắt buộc trên từng máy chủ; nắm rõ 3 Profile, Default-Deny Inbound, Block > Allow và Remote IP Scope giúp kiểm soát lưu lượng chính xác tuyệt đối."
      },
      {
        "id": 62,
        "title": "Bài 62. Quản lý bản cập nhật và bản vá bảo mật",
        "simId": "ws-sim-roles",
        "labModule": "server_manager",
        "objectives": [
          "Hiểu quy trình quản lý bản vá (**Patch Management Lifecycle**): Phát hiện → Kiểm thử trên nhóm Pilot → Triển khai theo đợt → Giám sát tuân thủ.",
          "Phân biệt các công cụ quản lý bản vá của Microsoft: **WSUS**, **Windows Update for Business (WUfB)**, **Azure Update Manager** và tính năng đột phá **Hotpatching** trên **Windows Server 2025**!",
          "Hiểu lịch **Patch Tuesday** và các loại bản vá (Security Update, Cumulative Update, Out-of-Band Emergency Patch)."
        ],
        "coreTheory": [
          "Hầu hết các cuộc tấn công máy chủ gây thiệt hại nặng nhất (như WannaCry, ProxyLogon, ZeroLogon) đều khai thác những lỗ hổng **ĐÃ CÓ BẢN VÁ TỪ MICROSOFT** nhưng quản trị viên chậm hoặc quên cập nhật! Quy trình **Patch Management** chuyên nghiệp không phải là \"để tự động khởi động lại máy chủ giữa giờ học\", mà là **kiểm soát có kế hoạch**: nhận bản vá vào **Patch Tuesday** (Thứ Ba tuần thứ 2 hàng tháng) → cài thử trước lên nhóm **Test/Pilot** trong 48–72 giờ → triển khai ngoài giờ hành chính lên máy chủ Production theo cụm (vá `DC02` trước, kiểm tra ổn định rồi mới vá `DC01`!) → theo dõi báo cáo tuân thủ!",
          "Các công cụ cập nhật của Microsoft: **(1) WSUS (Windows Server Update Services)** — máy chủ nội bộ tải bản vá một lần về phân phối cho hàng trăm máy LAN tiết kiệm băng thông (lưu ý: Microsoft đã đánh dấu WSUS là *deprecated* không phát triển thêm tính năng mới từ 2024, nhưng vẫn tiếp tục hoạt động trên Server 2022/2025); **(2) Azure Update Manager** — quản lý bản vá tập trung hiện đại cho cả máy chủ tại chỗ (qua Azure Arc) lẫn đám mây; **(3) Windows Update for Business / Intune** cho máy trạm Windows 11!",
          "**Đột phá trên Windows Server 2025**: Tính năng **Hotpatching (qua Azure Arc)** cho phép áp dụng các bản vá bảo mật hằng tháng trực tiếp vào bộ nhớ đang chạy **MÀ KHÔNG CẦN KHỞI ĐỘNG LẠI MÁY CHỦ**, giảm số lần reboot từ 12 lần/năm xuống chỉ còn **4 lần/năm** (mỗi quý 1 bản cơ sở)!"
        ],
        "versionDiff": "Windows Server 2025 mang **Hotpatching** (trước đây chỉ có riêng trên Azure Edition) xuống cho cả máy chủ Standard/Datacenter tại chỗ khi kết nối Azure Arc — cải tiến vận hành cực kỳ lớn so với Windows Server 2019 và 2022!",
        "glossary": [
          {
            "en": "Patch Tuesday",
            "vi": "Ngày Thứ Ba tuần thứ hai hàng tháng khi Microsoft phát hành bản vá bảo mật định kỳ"
          },
          {
            "en": "Cumulative Update",
            "vi": "Bản cập nhật tích lũy chứa toàn bộ bản vá tháng hiện tại cộng mọi bản vá tháng trước"
          },
          {
            "en": "Hotpatching (Server 2025)",
            "vi": "Công nghệ vá lỗi bảo mật trực tiếp vào bộ nhớ mà không cần khởi động lại máy chủ"
          },
          {
            "en": "Maintenance Window",
            "vi": "Khung giờ bảo trì ngoài giờ làm việc được phê duyệt để cài bản vá và khởi động lại"
          }
        ],
        "diagram": {
          "title": "Vòng đời Quản lý Bản vá An toàn (Patch Management Lifecycle)",
          "nodes": [
            "1. Patch Tuesday (Tiếp nhận bản vá bảo mật)",
            "2. Đánh giá mức độ nghiêm trọng (CVE / Critical)",
            "3. Thử nghiệm trên nhóm Pilot / Lab (48–72h)",
            "4. Triển khai theo đợt trong Maintenance Window (DC02 → DC01)",
            "5. Xác minh dịch vụ & Báo cáo tuân thủ (Compliance)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Server Manager & PowerShell Lab",
          "desc": "Kiểm tra lịch sử bản vá (`Get-HotFix`) và mô phỏng quy trình bảo trì từng máy chủ không gián đoạn dịch vụ."
        },
        "steps": [
          "Nắm rõ 4 bước của quy trình Patch Management và lý do không bao giờ reboot đồng thời cả `DC01` và `DC02` cùng lúc.",
          "Tìm hiểu lệnh PowerShell kiểm tra danh sách bản vá đã cài: `Get-HotFix | Sort-Object InstalledOn -Descending`.",
          "So sánh chiến lược cập nhật trên Windows Server 2019/2022 (reboot hàng tháng) với Windows Server 2025 Hotpatching (4 lần reboot/năm)."
        ],
        "powershell": {
          "cmd": "Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10 HotFixID, Description, InstalledOn",
          "desc": "Kiểm kê 10 bản vá bảo mật (KB) mới nhất đã được cài đặt trên máy chủ Windows Server."
        },
        "realExample": "Vào tối Thứ Sáu tuần thứ hai hàng tháng (Maintenance Window 21:00–23:00), quản trị viên trường học vá `DC02` trước, đợi 15 phút kiểm tra `NTDS`/`DNS` chạy xanh rồi mới vá `DC01` — toàn bộ hệ thống không hề có một giây nào gián đoạn dịch vụ!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Sắp xếp đúng thứ tự 5 bước của quy trình Patch Management và nêu sự khác biệt giữa Cumulative Update với Out-of-Band Patch."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Lập kế hoạch bảo trì bản vá hàng tháng cho hạ tầng 6 máy chủ (`DC01`, `DC02`, `DHCP01`, `FILE01`, `WEB01`, `BK01`) đảm bảo không xảy ra gián đoạn trong giờ học."
        },
        "commonErrors": [
          {
            "err": "Đặt cấu hình tự động cài và tự động khởi động lại cho tất cả các máy chủ vào cùng 1 khung giờ (làm cả `DC01` và `DC02` cùng tắt cùng lúc!).",
            "fix": "Chia máy chủ thành **2 đợt (Ring A và Ring B)** lệch khung giờ để luôn có tối thiểu 1 Domain Controller và 1 DNS Server đang chạy!"
          },
          {
            "err": "Không bao giờ cập nhật máy chủ suốt 3–4 năm vì \"sợ cập nhật gây lỗi ứng dụng\"!",
            "fix": "Trì hoãn vô thời hạn để mở hàng chục lỗ hổng nghiêm trọng (CVE Critical) còn nguy hiểm gấp bội; giải pháp đúng là kiểm thử trên Pilot + tạo Backup/Checkpoint trước khi vá!"
          }
        ],
        "securityNotes": "Khi Microsoft phát hành bản vá khẩn cấp ngoài lịch (**Out-of-Band Security Patch**) cho lỗ hổng đang bị khai thác thực tế (Zero-Day), cần ưu tiên triển khai trong vòng 24–72 giờ!",
        "quiz": [
          {
            "q": "Tính năng đột phá **Hotpatching** (khi kết nối Azure Arc) trên **Windows Server 2025** mang lại lợi ích vận hành lớn nào?",
            "opts": [
              "Áp dụng các bản vá bảo mật hàng tháng trực tiếp vào bộ nhớ **mà không cần khởi động lại máy chủ**, giảm số lần reboot từ 12 xuống chỉ còn ~4 lần/năm",
              "Không cần tải bản vá nữa",
              "Tự động sửa phần cứng ổ cứng hỏng",
              "Tắt toàn bộ Windows Defender"
            ],
            "ans": 0,
            "exp": "Hotpatching giảm mạnh thời gian bảo trì và gián đoạn dịch vụ."
          },
          {
            "q": "Khi hệ thống có 2 Domain Controller (`DC01` và `DC02`), nguyên tắc triển khai bản vá hàng tháng an toàn nhất là gì?",
            "opts": [
              "Chia thành 2 đợt lệch giờ: vá và kiểm tra `DC02` hoạt động ổn định trước, sau đó mới vá `DC01` để mạng không bao giờ mất đồng thời cả 2 DC",
              "Bấm Restart cả `DC01` và `DC02` cùng đúng 1 giây giữa giờ làm việc",
              "Chỉ vá `DC01`, không bao giờ vá `DC02`",
              "Gỡ AD DS ra trước khi vá"
            ],
            "ans": 0,
            "exp": "Phân đợt Ring A / Ring B là nguyên tắc vàng duy trì tính sẵn sàng cao."
          },
          {
            "q": "Lệnh PowerShell tích hợp sẵn nào liệt kê danh sách các mã bản vá (KB) đã được cài đặt trên máy chủ Windows Server?",
            "opts": [
              "`Get-HotFix`",
              "`Get-ADPatch`",
              "`Show-KBList`",
              "`Test-Update`"
            ],
            "ans": 0,
            "exp": "`Get-HotFix` trả về mã `HotFixID` (ví dụ `KB5044284`), mô tả và ngày cài đặt."
          },
          {
            "q": "Bản vá bảo mật khẩn cấp mà Microsoft phát hành đột xuất NGOÀI lịch Patch Tuesday để xử lý lỗ hổng Zero-Day cực kỳ nghiêm trọng gọi là gì?",
            "opts": [
              "**Out-of-Band (OOB) Security Update**",
              "Feature Pack",
              "Service Pack 2003",
              "Driver Optional"
            ],
            "ans": 0,
            "exp": "Bản vá OOB cần được quản trị viên ưu tiên xử lý khẩn cấp trong 24–72 giờ."
          },
          {
            "q": "Vì sao nên kiểm thử bản vá mới trên một nhóm máy **Pilot / Test** khoảng 48–72 giờ trước khi đẩy đồng loạt lên toàn bộ máy chủ sản xuất?",
            "opts": [
              "Phát hiện sớm khả năng xung đột hiếm gặp giữa bản vá mới với phần mềm chuyên dụng hoặc driver đặc thù trước khi ảnh hưởng toàn tổ chức",
              "Để kéo dài thời gian cho vui",
              "Vì Microsoft cấm cài ngay ngày đầu",
              "Để tăng dung lượng tải về"
            ],
            "ans": 0,
            "exp": "Giảm tối đa rủi ro gián đoạn ứng dụng nghiệp vụ."
          },
          {
            "q": "Khái niệm **Cumulative Update (Bản cập nhật tích lũy)** trên Windows Server 2019/2022/2025 có nghĩa là gì?",
            "opts": [
              "Mỗi bản cập nhật tháng mới đã bao gồm toàn bộ các bản vá sửa lỗi của các tháng trước đó trong cùng phiên bản — chỉ cần cài duy nhất bản mới nhất!",
              "Phải cài từng bản lẻ của 36 tháng trước lần lượt",
              "Chỉ vá lỗi màn hình xanh",
              "Chỉ chạy trên Windows 11"
            ],
            "ans": 0,
            "exp": "Mô hình tích lũy giúp quá trình cập nhật máy mới gọn nhẹ hơn rất nhiều."
          },
          {
            "q": "Trước khi chạy bản cập nhật tích lũy lớn trên máy chủ ảo quan trọng (như `WEB01` hay `APP01`), thao tác bảo hiểm nhanh nên làm là gì?",
            "opts": [
              "Xác nhận có bản Backup sạch gần nhất (hoặc tạo một Production Checkpoint ngắn hạn và nhớ xóa sau khi ổn định)",
              "Xóa toàn bộ bản sao lưu cũ",
              "Tắt quạt tản nhiệt máy chủ",
              "Đổi tên miền Active Directory"
            ],
            "ans": 0,
            "exp": "Luôn chuẩn bị phương án hoàn tác trước khi thay đổi hệ thống."
          },
          {
            "q": "Hiện trạng định hướng của Microsoft đối với công cụ **WSUS (Windows Server Update Services)** từ năm 2024 là gì?",
            "opts": [
              "Đã được đánh dấu *Deprecated* (vẫn hoạt động ổn định trên 2022/2025 nhưng không phát triển tính năng mới); Microsoft khuyến khích chuyển dần sang **Azure Update Manager** (cho Server) và **Windows Update for Business / Intune** (cho Client)",
              "Bị xóa sạch khỏi Windows Server 2022",
              "Được đổi tên thành IIS",
              "Bắt buộc trả phí 10.000 USD"
            ],
            "ans": 0,
            "exp": "Cập nhật đúng lộ trình Microsoft Learn giúp kiến thức luôn sát thực tế 2025–2026!"
          },
          {
            "q": "Chế độ **Maintenance Window (Khung giờ bảo trì)** trong quản lý bản vá giúp giải quyết vấn đề gì?",
            "opts": [
              "Giới hạn việc cài đặt bản vá và tự động khởi động lại chỉ diễn ra trong khung giờ ngoài giờ học/giờ làm việc đã thông báo trước",
              "Mở cửa sổ phòng máy chủ cho thoáng",
              "Tắt toàn bộ Firewall vào ban đêm",
              "Xóa tài khoản học sinh"
            ],
            "ans": 0,
            "exp": "Tránh cảnh máy chủ tự reboot ngay giữa tiết thi tin học!"
          },
          {
            "q": "Mã định danh chuẩn quốc tế dùng để định danh từng lỗ hổng bảo mật đã công bố (ví dụ `CVE-2020-1472` – ZeroLogon) là gì?",
            "opts": [
              "**CVE (Common Vulnerabilities and Exposures)** kèm điểm mức độ nguy hiểm **CVSS**",
              "IPv4",
              "CIDR",
              "UNC"
            ],
            "ans": 0,
            "exp": "Theo dõi điểm CVSS giúp quản trị viên ưu tiên vá trước các lỗ hổng Critical (9.0–10.0)."
          }
        ],
        "summary": "Quản lý bản vá theo quy trình (Pilot → Maintenance Window → Ring A/B → Kiểm tra tuân thủ) và tận dụng Hotpatching trên Windows Server 2025 giúp hệ thống vừa an toàn trước lỗ hổng vừa đạt uptime cao."
      },
      {
        "id": 63,
        "title": "Bài 63. Bảo vệ tài khoản quản trị và nguyên tắc đặc quyền tối thiểu",
        "simId": "ws-sim-aduc",
        "labModule": "ad",
        "objectives": [
          "Áp dụng triệt để **Nguyên tắc Đặc quyền Tối thiểu (Principle of Least Privilege – PoLP)** và **Tách biệt tài khoản thường vs tài khoản quản trị**.",
          "Hiểu các biện pháp bảo vệ tài khoản đặc quyền cốt lõi trong Windows Server: nhóm **`Protected Users`**, **Credential Guard**, **Windows LAPS**, **Fine-Grained PSO** và **Just-In-Time (JIT) / PAM**.",
          "Nhận diện các rủi ro đánh cắp thông tin xác thực trong AD (NTLM Relay, Kerberoasting, Pass-the-Hash) ở mức độ phòng thủ."
        ],
        "coreTheory": [
          "Tài khoản quản trị (`Domain Admins`, `Enterprise Admins`, `Administrators`) là \"chìa khóa vương quốc\" của cả hệ thống. **Nguyên tắc Đặc quyền Tối thiểu (PoLP)** khẳng định: mọi người dùng, quản trị viên và dịch vụ chỉ được cấp ĐÚNG mức quyền tối thiểu để làm việc và chỉ trong ĐÚNG khoảng thời gian cần thiết!",
          "Năm lớp giáp bảo vệ tài khoản quản trị chuẩn Microsoft:\n1. **Tách đôi tài khoản**: Quản trị viên có 2 tài khoản riêng — `quoc.pa` (tài khoản thường đọc email, làm văn bản, lướt web) và `adm_quoc.pa` (tài khoản quản trị CHỈ dùng khi đăng nhập từ PAW để cấu hình máy chủ).\n2. **Nhóm bảo mật `Protected Users`**: thêm toàn bộ tài khoản quản trị cấp cao vào nhóm tích hợp `Protected Users` trong AD! Nhóm này tự động áp hàng loạt biện pháp bảo vệ cứng: **CẤM xác thực yếu NTLM**, buộc dùng **Kerberos AES**, **KHÔNG lưu mật khẩu đệm (No cached credentials)** và rút ngắn thời hạn vé TGT còn 4 giờ!\n3. **Windows Defender Credential Guard**: dùng ảo hóa phần cứng (VBS) cô lập bí mật NTLM/Kerberos khỏi tiến trình `lsass.exe`, vô hiệu hóa các công cụ đọc trộm mật khẩu trong RAM!\n4. **Vô hiệu hóa/đổi tên và hạn chế tối đa dùng tài khoản built-in `Administrator` (RID 500)**, giữ số lượng thành viên `Domain Admins` càng ít càng tốt (lý tưởng 2–3 tài khoản định danh + 1 tài khoản dự phòng khẩn cấp Break-Glass lưu két sắt!).\n5. **Áp dụng Fine-Grained PSO (≥ 16 ký tự) + Windows LAPS + JEA**!",
          "Mọi thao tác trên tài khoản đặc quyền phải được giám sát chặt qua Event Viewer (nhóm `AdminSDHolder` tự động bảo vệ ACL của tài khoản đặc quyền mỗi 60 phút!)."
        ],
        "versionDiff": "Trên **Windows Server 2025**, Microsoft tiếp tục tăng cường bảo vệ danh tính với **Credential Guard bật mặc định** trên phần cứng đạt chuẩn VBS, **dMSA** thay thế tài khoản dịch vụ cũ và hỗ trợ mã hóa Kerberos AES-SHA256/384 mạnh hơn.",
        "glossary": [
          {
            "en": "Protected Users Group",
            "vi": "Nhóm bảo mật tích hợp AD tự động cấm NTLM, cấm cache mật khẩu và ép Kerberos AES cho thành viên"
          },
          {
            "en": "Credential Guard",
            "vi": "Tính năng bảo mật dùng ảo hóa phần cứng (VBS) bảo vệ bí mật xác thực chống đánh cắp từ RAM"
          },
          {
            "en": "Break-Glass Account",
            "vi": "Tài khoản quản trị khẩn cấp dự phòng lưu ngoại tuyến chỉ dùng khi mọi phương thức đăng nhập khác gặp sự cố"
          },
          {
            "en": "Principle of Least Privilege",
            "vi": "Nguyên tắc chỉ cấp quyền tối thiểu vừa đủ để hoàn thành công việc"
          }
        ],
        "diagram": {
          "title": "5 Lớp Giáp Bảo Vệ Tài Khoản Đặc Quyền Active Directory",
          "nodes": [
            "1. Tách tài khoản thường (Email/Web) ≠ Tài khoản Admin (PAW)",
            "2. Đưa Admin vào nhóm Protected Users (Cấm NTLM, No Cache)",
            "3. Bật Credential Guard (Cô lập bí mật khỏi RAM)",
            "4. Windows LAPS + Fine-Grained PSO (≥ 16 ký tự)",
            "5. Giữ Domain Admins tối thiểu + Tài khoản Break-Glass ngoại tuyến"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory → Quản lý nhóm đặc quyền & Protected Users",
          "desc": "Rà soát thành viên nhóm Domain Admins, thêm tài khoản quản trị vào `Protected Users` và kiểm tra tính tuân thủ!"
        },
        "steps": [
          "Mở thẻ **Active Directory** trong Windows Server Lab và kiểm tra danh sách thành viên nhóm `Domain Admins` (đảm bảo không có tài khoản học sinh/giáo viên thường bị thêm nhầm!).",
          "Tạo tài khoản quản trị định danh riêng `adm_sys01` thay vì dùng chung `Administrator` và rà soát chính sách khóa tài khoản.",
          "Kiểm tra tình huống rà soát quyền thừa bằng PowerShell Lab `Get-ADGroup`."
        ],
        "powershell": {
          "cmd": "Add-ADGroupMember -Identity \"Protected Users\" -Members \"adm_sys01\"; Get-ADGroupMember -Identity \"Domain Admins\" | Select-Object Name, SamAccountName",
          "desc": "Bổ sung tài khoản quản trị vào nhóm bảo vệ `Protected Users` và kiểm toán danh sách thành viên `Domain Admins`."
        },
        "realExample": "Khi kiểm toán bảo mật hàng quý, quản trị viên chạy `Get-ADGroupMember \"Domain Admins\"` phát hiện còn sót 2 tài khoản cũ của cựu kỹ thuật viên thực tập → lập tức gỡ bỏ và vô hiệu hóa, đóng ngay một lỗ hổng cực kỳ nghiêm trọng!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trình bày 5 lớp bảo vệ tài khoản quản trị AD và giải thích vì sao tài khoản `Protected Users` không bị đánh cắp mật khẩu đệm khi máy mất mạng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Thiết kế quy trình kiểm toán quyền quản trị hàng tháng bằng PowerShell (kiểm tra danh sách `Domain Admins`, `Enterprise Admins`, `Backup Operators` và các tài khoản không đăng nhập quá 90 ngày)."
        },
        "commonErrors": [
          {
            "err": "Đưa tài khoản dịch vụ tự động (Service Account) cũ vẫn dùng NTLM vào nhóm `Protected Users` khiến ứng dụng ngừng xác thực!",
            "fix": "Kiểm thử kỹ ứng dụng trước khi thêm tài khoản dịch vụ vào `Protected Users`; với tài khoản dịch vụ nên dùng **gMSA / dMSA** chuyên dụng!"
          },
          {
            "err": "Đưa toàn bộ nhân viên IT (kể cả thực tập sinh Helpdesk) vào nhóm `Domain Admins` cho \"đỡ phải phân quyền\".",
            "fix": "Dùng **Delegation of Control** trên OU, **JEA** và **Tiered Model** — chỉ giữ 2–3 người chịu trách nhiệm cao nhất trong `Domain Admins`."
          }
        ],
        "securityNotes": "Tuyệt đối không dùng tài khoản thực tế của bất kỳ cá nhân nào hay lưu mật khẩu thật trong tài liệu/mã nguồn; tuân thủ nghiêm ngặt quy trình kiểm toán định kỳ các nhóm đặc quyền.",
        "quiz": [
          {
            "q": "Nhóm bảo mật tích hợp nào trong Active Directory tự động áp dụng các biện pháp bảo vệ cứng (cấm NTLM, ép Kerberos AES, không lưu cache mật khẩu, vé TGT 4 giờ) cho tài khoản quản trị?",
            "opts": [
              "**`Protected Users`**",
              "`Domain Guests`",
              "`Everyone`",
              "`Print Operators`"
            ],
            "ans": 0,
            "exp": "Thêm các tài khoản quản trị con người vào `Protected Users` là khuyến nghị hàng đầu của Microsoft."
          },
          {
            "q": "Công nghệ **Windows Defender Credential Guard** bảo vệ thông tin xác thực trong bộ nhớ bằng cơ chế nào?",
            "opts": [
              "Sử dụng **ảo hóa phần cứng (Virtualization-Based Security – VBS)** để cô lập các bí mật Kerberos/NTLM khỏi tiến trình `lsass.exe`, ngăn công cụ đọc trộm RAM đánh cắp hash mật khẩu",
              "Ẩn biểu tượng bàn phím",
              "Đổi màu phông chữ mật khẩu",
              "Tắt toàn bộ xác thực Kerberos"
            ],
            "ans": 0,
            "exp": "Credential Guard vô hiệu hóa hiệu quả kiểu tấn công Pass-the-Hash kinh điển."
          },
          {
            "q": "Tại sao quản trị viên hệ thống chuyên nghiệp LUÔN sử dụng **2 tài khoản tách biệt** (một tài khoản thường để đọc email/lướt web, một tài khoản quản trị chỉ để vận hành máy chủ)?",
            "opts": [
              "Nếu vô tình mở tệp đính kèm độc hại trong email hoặc truy cập web nhiễm mã độc, mã độc chỉ có quyền người dùng thường chứ không chiếm được quyền quản trị máy chủ!",
              "Để tốn gấp đôi giấy phép",
              "Vì tài khoản Admin không gõ được tiếng Việt",
              "Để đăng nhập cùng lúc 2 màn hình"
            ],
            "ans": 0,
            "exp": "Tách biệt danh tính là kỷ luật cơ bản nhất của mọi chuyên gia bảo mật."
          },
          {
            "q": "Tài khoản **Break-Glass Account** (Tài khoản phá kính khẩn cấp) trong quản trị hệ thống là gì?",
            "opts": [
              "Một tài khoản quản trị dự phòng đặc biệt có mật khẩu cực mạnh lưu niêm phong ngoại tuyến, chỉ lấy ra dùng trong tình huống khẩn cấp mất quyền truy cập hệ thống thông thường (có cảnh báo giám sát tức thì nếu ai đăng nhập nó!)",
              "Tài khoản khách dùng thử miễn phí",
              "Tài khoản dùng để chơi game giờ nghỉ trưa",
              "Tài khoản không có mật khẩu"
            ],
            "ans": 0,
            "exp": "Đảm bảo tổ chức không bao giờ tự khóa mình vĩnh viễn khỏi hạ tầng."
          },
          {
            "q": "Tiến trình nội bộ nào trong Active Directory tự động chạy mỗi 60 phút để bảo vệ và khôi phục lại quyền ACL chuẩn trên tất cả các tài khoản thuộc nhóm đặc quyền (như `Domain Admins`)?",
            "opts": [
              "`AdminSDHolder` (SDProp)",
              "`DHCPServer`",
              "`Print Spooler`",
              "`W3SVC`"
            ],
            "ans": 0,
            "exp": "Ngăn việc ủy quyền nhầm quyền sửa đổi trên tài khoản Admin."
          },
          {
            "q": "Nhóm tích hợp nào dưới đây KHÔNG NÊN có quá nhiều thành viên vì nắm giữ quyền kiểm soát tối cao đối với toàn bộ Domain/Forest?",
            "opts": [
              "`Domain Admins`, `Enterprise Admins`, `Schema Admins`, `Administrators`",
              "`Domain Users`",
              "`Authenticated Users`",
              "`Guests`"
            ],
            "ans": 0,
            "exp": "Luôn giữ danh sách các nhóm Tier-0 ở mức tối thiểu tuyệt đối."
          },
          {
            "q": "Tại sao cần tắt dần và hạn chế xác thực **NTLM v1/v2** trong mạng Active Directory hiện đại, chuyển hoàn toàn sang **Kerberos**?",
            "opts": [
              "NTLM dễ bị tấn công chuyển tiếp (NTLM Relay) và bẻ khóa ngoại tuyến hơn nhiều so với Kerberos v5 AES",
              "NTLM chỉ chạy trên Linux",
              "NTLM không hỗ trợ tiếng Việt",
              "Kerberos không cần mật khẩu"
            ],
            "ans": 0,
            "exp": "Microsoft đang tiến tới lộ trình loại bỏ dần NTLM trên các bản Windows Server mới (bắt đầu mạnh từ Server 2025)."
          },
          {
            "q": "Hành động định kỳ nào nên chạy hàng tháng trên Active Directory để giảm nguy cơ tài khoản \"ma\" bị kẻ xấu lợi dụng?",
            "opts": [
              "Tìm và vô hiệu hóa (`Disable`) các tài khoản không đăng nhập quá 90 ngày bằng `Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00` và rà soát thành viên `Domain Admins`",
              "Xóa ngẫu nhiên 10 tài khoản mỗi tháng",
              "Tắt toàn bộ Account Lockout",
              "Đổi tên miền mỗi quý"
            ],
            "ans": 0,
            "exp": "Dọn sạch tài khoản không hoạt động đóng bớt cánh cửa xâm nhập thầm lặng."
          },
          {
            "q": "Việc dùng **tài khoản dịch vụ được quản lý (`gMSA` / `dMSA`)** thay vì tài khoản người dùng thường để chạy các dịch vụ máy chủ mang lại ưu điểm bảo mật nào?",
            "opts": [
              "Hệ thống Active Directory tự động sinh mật khẩu cực dài (120–240 ký tự) và tự động xoay vòng định kỳ — con người không cần biết và không thể lộ mật khẩu dịch vụ!",
              "Tài khoản dịch vụ không có mật khẩu",
              "Tự động cấp quyền Domain Admin cho ứng dụng",
              "Giảm giá điện máy chủ"
            ],
            "ans": 0,
            "exp": "Eliminates static service account password leaks."
          },
          {
            "q": "Khi một kỹ thuật viên Helpdesk chỉ cần quyền mở khóa tài khoản và đổi mật khẩu cho học sinh, phương án nào tuân thủ **Nguyên tắc Đặc quyền Tối thiểu (PoLP)**?",
            "opts": [
              "Ủy quyền đúng quyền Reset Password/Unlock trên riêng `OU=HocSinh` bằng Delegation of Control",
              "Thêm kỹ thuật viên đó vào `Domain Admins`",
              "Đưa mật khẩu tài khoản `Break-Glass` cho kỹ thuật viên",
              "Cấp quyền Full Control toàn bộ `NTDS.dit`"
            ],
            "ans": 0,
            "exp": "Đúng người – Đúng việc – Đúng phạm vi OU."
          }
        ],
        "summary": "Tách biệt tài khoản, đưa Admin vào `Protected Users`, bật Credential Guard, áp dụng Windows LAPS và kiểm toán chặt `Domain Admins` là bức tường thép bảo vệ trái tim hệ thống Windows Server."
      },
      {
        "id": 64,
        "title": "Bài 64. Security Baseline, Audit Policy và tăng cường bảo mật máy chủ",
        "simId": "ws-sim-firewall",
        "labModule": "firewall",
        "objectives": [
          "Hiểu khái niệm **Security Baseline (Chuẩn bảo mật nền tảng)** từ **Microsoft Security Compliance Toolkit (SCT)** và **CIS Benchmarks** để gia cố (Hardening) hàng loạt máy chủ đồng nhất qua GPO.",
          "Cấu hình đúng **Advanced Audit Policy** để ghi lại các sự kiện bảo mật quan trọng nhất vào Security Event Log (đăng nhập thất bại, tạo/sửa tài khoản, thay đổi nhóm `Domain Admins`, chỉnh sửa GPO, bật/tắt dịch vụ).",
          "Nắm được 8 hạng mục cốt lõi trong danh mục kiểm tra tăng cường bảo mật (**Server Hardening Checklist**)."
        ],
        "coreTheory": [
          "Cài xong Windows Server mặc định là cài đặt hướng đến tính tương thích rộng, CHƯA phải cấu hình bảo mật chặt nhất! **Server Hardening (Tăng cường bảo mật máy chủ)** là quá trình khóa chặt cấu hình theo các bộ chuẩn quốc tế đã được kiểm chứng: **Microsoft Security Compliance Toolkit (Security Baseline cho Windows Server 2022/2025 & Windows 11)** và **CIS Benchmarks** — bạn có thể tải trực tiếp các tệp GPO Baseline mẫu từ Microsoft, nhập vào GPMC và kiểm thử áp xuống các OU máy chủ!",
          "**Advanced Audit Policy (Chính sách kiểm toán nâng cao)** trả lời 4 câu hỏi sống còn khi điều tra sự cố: *Ai? Làm gì? Khi nào? Từ máy nào?*. Luôn bật ghi nhật ký thành công & thất bại cho: **Account Logon / Logon Events** (Event ID `4624` thành công, `4625` thất bại), **Account Management** (`4720` tạo user, `4728/4732` thêm thành viên vào nhóm quản trị, `4740` khóa tài khoản), **Policy Change** (`4719` đổi chính sách Audit) và **Process Creation (`4688` kèm dòng lệnh)**!",
          "**Checklist 8 điểm vàng Hardening Windows Server**: (1) Dùng Server Core khi có thể; (2) Chỉ cài đúng Role/Feature cần thiết, tắt Print Spooler trên DC; (3) Bật Windows Defender Firewall & Microsoft Defender Antivirus; (4) Tắt SMBv1, bật SMB Signing/Encryption & TLS 1.3; (5) Bật Credential Guard + Secure Boot + BitLocker; (6) Protected Users + Windows LAPS + Tiered Model; (7) Bật Advanced Audit Policy + tăng kích thước Security Log (≥ 1 GB) + đẩy về máy chủ gom log WEF; (8) Vá lỗi định kỳ & Sao lưu 3-2-1 bất biến!"
        ],
        "versionDiff": "Microsoft phát hành bộ **Security Baseline** riêng biệt cập nhật liên tục cho từng phiên bản Windows Server 2019, Windows Server 2022, **Windows Server 2025** và Windows 11 (kèm công cụ **Policy Analyzer** để so sánh sai lệch cấu hình!).",
        "glossary": [
          {
            "en": "Server Hardening",
            "vi": "Quá trình gia cố cấu hình máy chủ, tắt thành phần thừa và siết chặt bảo mật theo chuẩn"
          },
          {
            "en": "Security Baseline (Microsoft SCT)",
            "vi": "Bộ mẫu cấu hình GPO bảo mật khuyến nghị chính thức của Microsoft cho từng bản Windows"
          },
          {
            "en": "Advanced Audit Policy",
            "vi": "Chính sách ghi nhật ký chi tiết các sự kiện đăng nhập, thay đổi quyền và đối tượng hệ thống"
          },
          {
            "en": "Policy Analyzer",
            "vi": "Công cụ miễn phí trong Microsoft SCT dùng đối chiếu cấu hình GPO hiện tại với chuẩn Security Baseline"
          }
        ],
        "diagram": {
          "title": "Quy trình Gia cố Bảo mật Máy chủ (Server Hardening & Audit)",
          "nodes": [
            "1. Tải Microsoft Security Baseline (SCT)",
            "2. So sánh bằng Policy Analyzer & Tùy chỉnh Pilot",
            "3. Áp GPO Hardening (Tắt SMBv1/TLS cũ, Bật Firewall/VBS)",
            "4. Bật Advanced Audit Policy (4624/4625/4720/4728/4740)",
            "5. Đẩy log ra WEF/SIEM & Kiểm toán định kỳ!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Event Viewer & Firewall & Group Policy",
          "desc": "Quan sát các Event ID bảo mật giả lập, đối chiếu bảng Audit Policy và rà soát quy tắc Firewall!"
        },
        "steps": [
          "Mở **PowerShell Lab** chạy `Get-WinEvent` để quan sát các bản ghi nhật ký bảo mật và hệ thống mô phỏng.",
          "Kiểm tra danh mục 8 điểm Hardening trên hệ thống trường học `school.example` trong Windows Server Lab.",
          "Ghi nhớ 5 Event ID bảo mật vàng: `4624` (Logon OK), `4625` (Logon Fail), `4720` (Tạo User), `4728` (Thêm vào Global Group), `4740` (Khóa tài khoản)."
        ],
        "powershell": {
          "cmd": "Get-WinEvent -LogName Security -MaxEvents 15 | Select-Object TimeCreated, Id, LevelDisplayName, Message",
          "desc": "Đọc 15 sự kiện bảo mật mới nhất trong Security Event Log để kiểm tra dấu hiệu đăng nhập bất thường."
        },
        "realExample": "Nhờ bật **Advanced Audit Policy** cho sự kiện `4625` (Logon Failed) và tăng dung lượng Security Log lên 1 GB, quản trị viên phát hiện ngay lúc 02:00 sáng có 350 lần đăng nhập thất bại liên tục vào tài khoản `adm_sys01` từ một máy trạm bị bỏ quên mở cửa — kịp thời cô lập máy trước khi xảy ra thiệt hại!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Ghép đúng 5 Event ID bảo mật quan trọng (`4624`, `4625`, `4720`, `4740`, `1102`) với ý nghĩa sự kiện tương ứng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Xây dựng bảng Checklist Hardening 8 hạng mục cụ thể áp dụng cho cụm máy chủ trường học `school.example` (`DC01`, `FILE01`, `WEB01`)."
        },
        "commonErrors": [
          {
            "err": "Để kích thước mặc định Security Event Log quá nhỏ (chỉ 20 MB trên nhiều máy) khiến nhật ký bị ghi đè mất sạch chỉ sau 2–3 giờ khi xảy ra tấn công!",
            "fix": "Tăng dung lượng Maximum Security Log Size lên tối thiểu **512 MB – 2 GB** trên máy chủ và đẩy bản sao về máy chủ gom log tập trung (WEF/SIEM)!"
          },
          {
            "err": "Áp thẳng 100% Microsoft Security Baseline lên Production mà không kiểm thử trên Pilot làm một phần mềm kế toán cũ bị chặn không chạy được!",
            "fix": "Luôn kiểm thử Baseline trong OU Pilot trước, ghi nhận ngoại lệ cần thiết bằng tài liệu rõ ràng rồi mới triển khai rộng."
          }
        ],
        "securityNotes": "Event ID **`1102`** (\"The audit log was cleared\") là một trong những cảnh báo đỏ nguy hiểm nhất — thường xuất hiện khi kẻ tấn công cố xóa dấu vết sau khi xâm nhập; luôn thiết lập cảnh báo tức thì cho Event ID 1102!",
        "quiz": [
          {
            "q": "Bộ công cụ miễn phí chính thức của Microsoft cung cấp các tệp GPO mẫu chuẩn bảo mật (**Security Baseline**) và công cụ so sánh **Policy Analyzer** tên là gì?",
            "opts": [
              "**Microsoft Security Compliance Toolkit (SCT)**",
              "Microsoft Office Suite",
              "Windows Media Kit",
              "DirectX SDK"
            ],
            "ans": 0,
            "exp": "SCT được cập nhật riêng cho từng phiên bản Windows Server 2019, 2022, 2025 và Windows 11."
          },
          {
            "q": "Event ID **`4625`** xuất hiện dồn dập hàng trăm lần trong Security Event Log của Domain Controller là dấu hiệu cảnh báo điều gì?",
            "opts": [
              "Đăng nhập **thất bại** liên tục (Logon Failed — dấu hiệu điển hình của tấn công dò mật khẩu Brute Force / Password Spraying!)",
              "Đăng nhập thành công bình thường",
              "Cập nhật Windows thành công",
              "Sao lưu hoàn tất"
            ],
            "ans": 0,
            "exp": "`4624` là đăng nhập thành công; `4625` là đăng nhập thất bại."
          },
          {
            "q": "Event ID **`1102`** trong Security Event Log mang ý nghĩa đặc biệt nghiêm trọng nào cần cảnh báo đỏ ngay lập tức?",
            "opts": [
              "Nhật ký kiểm toán bảo mật vừa bị **xóa sạch** (*The audit log was cleared*) — dấu hiệu thường gặp khi kẻ xâm nhập xóa dấu vết!",
              "Máy chủ vừa bật nguồn",
              "Người dùng vừa đổi hình nền",
              "DNS vừa làm mới Cache"
            ],
            "ans": 0,
            "exp": "Kết hợp WEF đẩy log ra máy chủ riêng giúp vẫn giữ nguyên bằng chứng ngay cả khi kẻ xấu xóa log cục bộ!"
          },
          {
            "q": "Tại sao cần tăng dung lượng tối đa (Maximum Log Size) của **Security Event Log** trên Domain Controller từ mức mặc định nhỏ lên 512 MB – 2 GB?",
            "opts": [
              "Tránh tình trạng nhật ký bị ghi đè quá nhanh (chỉ giữ được vài giờ) làm mất bằng chứng quan trọng khi điều tra sự cố bảo mật",
              "Để làm chậm ổ cứng",
              "Để thay thế cho Backup",
              "Để tăng tốc độ chuột"
            ],
            "ans": 0,
            "exp": "Cần đủ lịch sử log tối thiểu nhiều ngày/tuần để truy vết sự cố."
          },
          {
            "q": "Sự kiện bảo mật nào trong Security Event Log cho biết có một tài khoản người dùng mới vừa được tạo ra trong Active Directory?",
            "opts": [
              "**Event ID `4720`** (A user account was created)",
              "Event ID `80`",
              "Event ID `404`",
              "Event ID `53`"
            ],
            "ans": 0,
            "exp": "Giám sát Event ID `4720` và `4728` (thêm vào nhóm đặc quyền) phát hiện ngay tài khoản backdoor trái phép!"
          },
          {
            "q": "Khi áp dụng **Microsoft Security Baseline** cho hệ thống máy chủ doanh nghiệp, quy trình chuẩn nào tránh làm lỗi các ứng dụng đang chạy?",
            "opts": [
              "Nhập vào GPO kiểm thử trước trên nhóm **Pilot/Staging**, đối chiếu sai lệch bằng **Policy Analyzer**, kiểm tra ứng dụng rồi mới triển khai Production",
              "Áp thẳng lập tức lên toàn bộ 100% máy chủ giữa giờ cao điểm",
              "Tắt toàn bộ Firewall trước khi áp",
              "Xóa hết các ứng dụng cũ trước"
            ],
            "ans": 0,
            "exp": "Kiểm thử Pilot giúp cân bằng hoàn hảo giữa bảo mật chặt và vận hành ổn định."
          },
          {
            "q": "Bật ghi log **`Audit Process Creation` (Event ID 4688)** kèm tùy chọn *\"Include command line in process creation events\"* mang lại giá trị gì?",
            "opts": [
              "Ghi lại nguyên văn từng câu lệnh và tham số (như lệnh `powershell`, `cmd`, `net user`) đã chạy trên máy chủ — cực kỳ hữu ích khi điều tra mã độc!",
              "Tự động sửa lỗi cú pháp PowerShell",
              "Tăng gấp đôi RAM",
              "Chặn mở trình duyệt"
            ],
            "ans": 0,
            "exp": "Là nguồn dữ liệu không thể thiếu cho đội ngũ SOC / điều tra sự cố."
          },
          {
            "q": "Chuẩn hướng dẫn gia cố bảo mật độc lập uy tín toàn cầu thường được tham chiếu song song với Microsoft Security Baseline tên là gì?",
            "opts": [
              "**CIS Benchmarks** (Center for Internet Security)",
              "HTML5 Spec",
              "JPEG Standard",
              "ASCII Table"
            ],
            "ans": 0,
            "exp": "CIS Benchmarks chia rõ Level 1 (cơ bản ít ảnh hưởng vận hành) và Level 2 (bảo mật rất cao)."
          },
          {
            "q": "Mục tiêu cốt lõi của hoạt động **Server Hardening** là gì?",
            "opts": [
              "Thu hẹp tối đa bề mặt tấn công (tắt dịch vụ/giao thức cũ không dùng, khóa cổng thừa, bật mã hóa & ghi log kiểm toán) để giảm nguy cơ bị xâm nhập",
              "Cài càng nhiều phần mềm lên máy chủ càng tốt",
              "Mở hết mọi cổng Firewall",
              "Xóa hết mật khẩu để đăng nhập nhanh"
            ],
            "ans": 0,
            "exp": "Càng tối giản và chặt chẽ, máy chủ càng vững chắc trước tấn công."
          },
          {
            "q": "Trong quy trình cấu hình Audit Policy trên Windows Server hiện đại, Microsoft khuyến nghị dùng mục nào thay vì mục Audit Policy cổ điển cũ?",
            "opts": [
              "**Advanced Audit Policy Configuration** (cho phép kiểm soát tinh chi tiết từng danh mục con thay vì bật tràn lan gây nhiễu log)",
              "Tắt hoàn toàn Audit Policy",
              "Chỉ dùng tệp ghi chú Notepad",
              "Chỉ xem Task Manager"
            ],
            "ans": 0,
            "exp": "Advanced Audit Policy tránh tình trạng \"ngập rác log\" mà vẫn bắt đủ mọi sự kiện quan trọng."
          }
        ],
        "summary": "Áp dụng Security Baseline (Microsoft SCT/CIS), bật Advanced Audit Policy đúng trọng tâm và tăng dung lượng/gom log tập trung giúp máy chủ vừa khó bị xâm nhập vừa có \"hộp đen\" rõ ràng khi cần điều tra."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 16 – Bảo mật Windows Server",
      "questions": [
        {
          "q": "Nếu trên Windows Firewall cùng lúc có 1 quy tắc Allow và 1 quy tắc Block khớp cùng lưu lượng, quy tắc nào thắng?",
          "opts": [
            "Quy tắc **Block** thắng",
            "Quy tắc Allow thắng",
            "Bỏ qua cả hai",
            "Mở ngẫu nhiên"
          ],
          "ans": 0,
          "exp": "Block luôn ưu tiên cao hơn Allow."
        },
        {
          "q": "Tính năng mới trên **Windows Server 2025** (qua Azure Arc) cho phép vá bảo mật hằng tháng không cần khởi động lại máy chủ là gì?",
          "opts": [
            "**Hotpatching**",
            "SMBv1",
            "Disk Cleanup",
            "Dynamic Disk"
          ],
          "ans": 0,
          "exp": "Giảm mạnh số lần reboot máy chủ trong năm."
        },
        {
          "q": "Nhóm tích hợp nào của AD tự động cấm NTLM và không cache mật khẩu cho các tài khoản quản trị cấp cao?",
          "opts": [
            "**Protected Users**",
            "Everyone",
            "Domain Users",
            "Guests"
          ],
          "ans": 0,
          "exp": "Khuyến nghị bảo vệ bắt buộc cho tài khoản Admin."
        },
        {
          "q": "Event ID **`4625`** và **`1102`** trong Security Event Log lần lượt biểu thị sự kiện gì?",
          "opts": [
            "Đăng nhập thất bại (`4625`) và Nhật ký kiểm toán vừa bị xóa sạch (`1102`)",
            "Bật nguồn và Tắt nguồn",
            "Cài DNS và Cài DHCP",
            "Tạo VM và Xóa VM"
          ],
          "ans": 0,
          "exp": "Hai Event ID cực kỳ quan trọng trong giám sát an ninh."
        },
        {
          "q": "Để bảo vệ bí mật xác thực trong RAM khỏi công cụ đánh cắp hash mật khẩu, tính năng dựa trên ảo hóa phần cứng (VBS) nào của Windows Server được sử dụng?",
          "opts": [
            "**Windows Defender Credential Guard**",
            "Directory Browsing",
            "RAID 0",
            "APIPA"
          ],
          "ans": 0,
          "exp": "Credential Guard cô lập bí mật khỏi tiến trình `lsass.exe`."
        }
      ]
    }
  },
  {
    "id": 17,
    "title": "Chương 17. Sao lưu và phục hồi",
    "desc": "Nguyên tắc sao lưu 3-2-1, RPO & RTO, Windows Server Backup, System State Backup & phục hồi Active Directory và kế hoạch phục hồi thảm họa (DRP).",
    "lessons": [
      {
        "id": 65,
        "title": "Bài 65. Nguyên tắc sao lưu dữ liệu 3-2-1",
        "simId": "ws-sim-backup",
        "labModule": "backup",
        "objectives": [
          "Hiểu sâu **Quy tắc Sao lưu 3-2-1 (và mở rộng 3-2-1-1-0 chống Ransomware)** trong bảo vệ dữ liệu doanh nghiệp và trường học.",
          "Phân biệt chính xác 3 kiểu sao lưu cơ bản: **Full Backup**, **Incremental Backup** và **Differential Backup** về tốc độ sao lưu, dung lượng lưu trữ và tốc độ phục hồi!",
          "Tính toán và phân biệt hai chỉ số sống còn của kế hoạch khôi phục: **RPO (Recovery Point Objective)** và **RTO (Recovery Time Objective)**."
        ],
        "coreTheory": [
          "**Quy tắc Sao lưu 3-2-1** (và phiên bản hiện đại chống Ransomware **3-2-1-1-0**) là tiêu chuẩn vàng toàn cầu:\n• **3** bản sao dữ liệu (1 bản đang chạy + 2 bản sao lưu).\n• Lưu trên **2** loại phương tiện/thiết bị lưu trữ khác nhau (ví dụ ổ RAID cục bộ + thiết bị NAS/Cloud).\n• Có ít nhất **1** bản đặt **ngoài vị trí vật lý (Offsite)** phòng cháy nổ/trộm cắp.\n• Mở rộng **+1** bản **Ngoại tuyến (Air-gapped) hoặc Bất biến (Immutable)** để mã độc Ransomware KHÔNG THỂ mã hóa hay xóa bản sao lưu!\n• Và **0** lỗi sau khi **diễn tập phục hồi kiểm chứng (Restore Test)** định kỳ!",
          "Phân biệt 3 chế độ sao lưu lý thuyết tổng quát:\n1. **Full Backup (Sao lưu toàn phần)**: chép 100% dữ liệu — tốn thời gian & dung lượng nhất, nhưng **phục hồi nhanh nhất** (chỉ cần đúng 1 bản Full!).\n2. **Incremental Backup (Sao lưu gia tăng)**: chỉ chép phần dữ liệu thay đổi kể từ **bản sao lưu gần nhất** (Full hoặc Incremental trước đó) — **sao lưu nhanh & gọn nhất**, nhưng khi phục hồi phải có đủ bản Full + **TOÀN BỘ chuỗi Incremental** liên tiếp (hỏng 1 mắt xích ở giữa là đứt chuỗi!).\n3. **Differential Backup (Sao lưu vi phân)**: chép mọi thay đổi kể từ **bản Full gần nhất** — dung lượng tăng dần mỗi ngày nhưng khi phục hồi **chỉ cần đúng 2 bản: Full gần nhất + Differential cuối cùng**!",
          "Hai chỉ số mục tiêu thiết kế hệ thống sao lưu:\n• **RPO (Recovery Point Objective – Mục tiêu điểm khôi phục)**: lượng dữ liệu mất mát tối đa chấp nhận được tính bằng thời gian (ví dụ RPO = 1 giờ → phải sao lưu tối thiểu mỗi 1 giờ!).\n• **RTO (Recovery Time Objective – Mục tiêu thời gian khôi phục)**: thời gian gián đoạn tối đa cho phép để đưa hệ thống hoạt động trở lại (ví dụ RTO = 30 phút!)."
        ],
        "versionDiff": "**Lưu ý phân biệt quan trọng**: Kiến thức Full / Incremental / Differential là lý thuyết sao lưu tổng quát (áp dụng trên các phần mềm chuyên dụng như Veeam, Commvault); riêng công cụ tích hợp **Windows Server Backup (WSB)** dùng công nghệ **VSS Block-Level Incremental** (cơ chế *Incremental Forever* kết hợp tổng hợp Full tự động) chứ không tạo Differential truyền thống!",
        "glossary": [
          {
            "en": "3-2-1-1-0 Backup Rule",
            "vi": "3 bản sao – 2 loại phương tiện – 1 bản ngoài cơ sở – 1 bản ngoại tuyến/bất biến – 0 lỗi khi test phục hồi"
          },
          {
            "en": "Full / Incremental / Differential",
            "vi": "Sao lưu toàn phần / gia tăng (nhanh nhất) / vi phân (chỉ cần Full + bản cuối)"
          },
          {
            "en": "RPO (Recovery Point Objective)",
            "vi": "Mức mất mát dữ liệu tối đa chấp nhận được (quyết định tần suất sao lưu)"
          },
          {
            "en": "RTO (Recovery Time Objective)",
            "vi": "Thời gian tối đa cho phép để khôi phục hệ thống chạy lại bình thường"
          }
        ],
        "diagram": {
          "title": "So sánh RPO, RTO và Chuỗi Phục hồi Full / Incremental / Differential",
          "nodes": [
            "Sự cố xảy ra tại 14:00",
            "RPO = Khoảng dữ liệu mất từ bản Backup cuối (13:00 → 14:00 = 1h)",
            "RTO = Thời gian khôi phục chạy lại (14:00 → 14:30 = 30m)",
            "Incremental Restore: Full + Inc1 + Inc2 + Inc3",
            "Differential Restore: CHỈ cần Full + Diff cuối!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Sao lưu & Phục hồi (Backup & Recovery)",
          "desc": "Chạy thử Full / Incremental / Differential Backup, tạo tình huống mất dữ liệu và đo RPO / RTO khi phục hồi!"
        },
        "steps": [
          "Mở mô phỏng **Sao lưu & Phục hồi** bên dưới (hoặc trong Windows Server Lab).",
          "Thực hiện chạy lần lượt **Full Backup** (Chủ Nhật), **Incremental** (Thứ 2, Thứ 3) và đối chiếu dung lượng + thời gian phục hồi với **Differential**.",
          "Bấm **\"Giả lập sự cố mất dữ liệu\"** rồi thực hiện **Khôi phục** và kiểm tra mục tiêu **RPO / RTO**."
        ],
        "powershell": {
          "cmd": "Get-WBJob -Previous 5; Get-WBSummary",
          "desc": "Xem trạng thái 5 tác vụ Windows Server Backup gần nhất và kiểm tra thời điểm bản sao lưu thành công cuối cùng (đối chiếu RPO)."
        },
        "realExample": "Trường học cấu hình: Full Backup Chủ Nhật hàng tuần + Incremental mỗi đêm 23:00 sang thiết bị NAS riêng (cách ly quyền) + 1 bản sao ngoại tuyến xoay vòng mỗi tuần lưu két bảo mật của hiệu trưởng → đạt chuẩn 3-2-1-1 chống Ransomware triệt để!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên mô phỏng Backup trong Windows Server Lab, thực hiện 1 bản Full Backup, 1 bản Incremental Backup, giả lập xóa mất thư mục `GiaoAn` rồi khôi phục lại nguyên vẹn."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Một phòng đào tạo yêu cầu: không được mất quá 4 giờ dữ liệu nhập điểm mới và hệ thống phải hoạt động lại tối đa trong 1 giờ nếu máy chủ hỏng. Hãy xác định RPO, RTO và đề xuất lịch sao lưu phù hợp."
        },
        "commonErrors": [
          {
            "err": "Để ổ đĩa NAS chứa Backup gắn thường trực dưới dạng ổ đĩa mạng `Z:` mà tài khoản Domain Admin có quyền Full Control — khi dính Ransomware, mã độc mã hóa luôn cả bản Backup!",
            "fix": "Áp dụng chuẩn **3-2-1-1**: tách biệt tài khoản quản trị Backup khỏi AD Domain và dùng lưu trữ **Immutable (không thể xóa/sửa trong thời hạn lưu trữ)** hoặc **Air-gapped ngoại tuyến**!"
          },
          {
            "err": "Nhầm lẫn giữa **RPO** (mất bao nhiêu dữ liệu tính ngược về quá khứ) với **RTO** (mất bao lâu để khôi phục chạy lại về phía tương lai).",
            "fix": "Nhớ mẹo: **P = Point in time** (điểm dữ liệu quá khứ); **T = Time to recover** (thời gian khôi phục dịch vụ)."
          }
        ],
        "securityNotes": "Bản sao lưu chứa toàn bộ dữ liệu mật của tổ chức (kể cả `NTDS.dit`!), do đó mọi bản sao lưu offsite/cloud BẮT BUỘC phải được **mã hóa (Backup Encryption)** bằng thuật toán AES-256!",
        "quiz": [
          {
            "q": "Quy tắc sao lưu **3-2-1** tiêu chuẩn gồm những yêu cầu nào?",
            "opts": [
              "Ít nhất **3** bản sao dữ liệu, trên **2** loại phương tiện lưu trữ khác nhau, và ít nhất **1** bản đặt **ngoài vị trí vật lý chính (Offsite)**",
              "Sao lưu 3 lần/phút trên cùng 1 ổ đĩa",
              "Giữ 3 mật khẩu trên 1 tờ giấy",
              "Dùng RAID 3, RAID 2, RAID 1"
            ],
            "ans": 0,
            "exp": "Mở rộng hiện đại **3-2-1-1-0** bổ sung 1 bản ngoại tuyến/bất biến chống Ransomware và 0 lỗi khi diễn tập phục hồi."
          },
          {
            "q": "Giữa **Incremental Backup** và **Differential Backup**, kiểu sao lưu nào cần ít tệp hơn và phục hồi NHANH hơn (chỉ cần đúng bản Full gần nhất + bản sao lưu cuối cùng)?",
            "opts": [
              "**Differential Backup** (còn Incremental cần Full + toàn bộ các bản Incremental nối tiếp)",
              "Incremental Backup",
              "RAID 0",
              "Shadow Copy"
            ],
            "ans": 0,
            "exp": "Ngược lại, Incremental sao lưu hàng ngày nhanh và tốn ít dung lượng đĩa hơn Differential."
          },
          {
            "q": "Nếu một hệ thống thanh toán có **RPO = 15 phút** và **RTO = 1 giờ**, hai con số này có ý nghĩa chính xác là gì?",
            "opts": [
              "Lượng dữ liệu mới phát sinh mất mát tối đa chấp nhận được là **15 phút** (nên phải sao lưu/đồng bộ tối thiểu mỗi 15 phút), và thời gian tối đa để khôi phục dịch vụ chạy lại là **1 giờ**",
              "Sao lưu mỗi 1 giờ và mất tối đa 15 phút để chạy lại",
              "Dung lượng ổ cứng 15 GB",
              "Chạy tối đa 1 giờ mỗi ngày"
            ],
            "ans": 0,
            "exp": "RPO quyết định tần suất Backup; RTO quyết định tốc độ công nghệ Restore/Cluster!"
          },
          {
            "q": "Số **`1`** thứ hai trong quy tắc mở rộng hiện đại **3-2-1-1-0** nhấn mạnh yếu tố chống **Ransomware** sống còn nào?",
            "opts": [
              "Ít nhất **1 bản sao lưu Ngoại tuyến (Air-gapped) hoặc Bất biến (Immutable)** không thể bị mã độc trên mạng sửa hay xóa!",
              "Chỉ cần 1 người quản trị",
              "Chỉ dùng 1 mật khẩu duy nhất",
              "Chỉ sao lưu 1 thư mục"
            ],
            "ans": 0,
            "exp": "Kẻ tấn công Ransomware hiện đại luôn tìm xóa/mã hóa bản Backup online trước khi mã hóa máy chủ!"
          },
          {
            "q": "Số **`0`** ở cuối quy tắc **3-2-1-1-0** nhắc nhở quản trị viên thực hiện hành động quan trọng nào?",
            "opts": [
              "**0 lỗi** sau khi thực hiện **diễn tập kiểm thử phục hồi (Restore Test)** định kỳ — không bao giờ tin vào một bản sao lưu chưa từng thử khôi phục!",
              "0 bản sao lưu",
              "0 mật khẩu",
              "0 ổ đĩa dự phòng"
            ],
            "ans": 0,
            "exp": "Bản sao lưu bị hỏng không đọc được lúc xảy ra sự cố coi như không có sao lưu."
          },
          {
            "q": "Nếu bạn chạy Full Backup Chủ Nhật, rồi chạy **Incremental Backup** vào Thứ 2, Thứ 3, Thứ 4, Thứ 5. Nếu tệp Incremental của **Thứ 3 bị hỏng**, điều gì xảy ra khi cần khôi phục dữ liệu của ngày **Thứ 5**?",
            "opts": [
              "Chuỗi Incremental bị đứt từ Thứ 3 → bạn **chỉ khôi phục được tối đa tới Thứ 2**, không thể khôi phục các bản Thứ 4 và Thứ 5!",
              "Vẫn khôi phục Thứ 5 bình thường không ảnh hưởng",
              "Tự động tái tạo Thứ 3 từ DNS",
              "Mất cả bản Full Chủ Nhật"
            ],
            "ans": 0,
            "exp": "Đây là đánh đổi rủi ro chuỗi phụ thuộc cần lưu ý của Incremental Backup."
          },
          {
            "q": "Vì sao **Windows Server Backup (WSB)** khi sao lưu định kỳ lên đĩa chuyên dụng được ghi chú khác với mô hình Differential truyền thống?",
            "opts": [
              "WSB sử dụng cơ chế **VSS Block-Level Incremental** (chỉ ghi các khối dữ liệu thay đổi và tạo ảnh chụp điểm khôi phục nhanh như Full) chứ không có tùy chọn Differential truyền thống",
              "WSB chỉ hỗ trợ sao lưu tệp `.txt`",
              "WSB chỉ chạy trên Windows XP",
              "WSB không hỗ trợ lịch tự động"
            ],
            "ans": 0,
            "exp": "Phân biệt lý thuyết tổng quát với cơ chế thực tế của từng phần mềm Backup là điểm rất quan trọng!"
          },
          {
            "q": "Vì sao bản sao lưu gửi ra ngoài cơ sở (Offsite / Cloud Backup) BẮT BUỘC phải được bật mã hóa (**AES-256 Encryption**)?",
            "opts": [
              "Đảm bảo ngay cả khi ổ đĩa offsite bị mất trộm hoặc tài khoản lưu trữ bị rò rỉ, kẻ xấu vẫn không thể đọc được dữ liệu bí mật bên trong",
              "Để giảm tốc độ mạng",
              "Để bỏ qua mật khẩu Windows",
              "Vì Cloud cấm tệp tiếng Việt"
            ],
            "ans": 0,
            "exp": "Bảo mật dữ liệu ở trạng thái nghỉ (Data at Rest) cực kỳ quan trọng."
          },
          {
            "q": "Giữa **RAID 10** và **Sao lưu 3-2-1**, công nghệ nào bảo vệ được dữ liệu trường học khi một học sinh/nhân viên vô tình xóa sạch thư mục dữ liệu chung hoặc máy chủ bị cháy?",
            "opts": [
              "Chỉ có **Sao lưu 3-2-1** (đặc biệt bản Offsite) mới khôi phục lại được dữ liệu!",
              "RAID 10 khôi phục được cả khi máy chủ cháy rụi",
              "Cả hai đều không khôi phục được",
              "RAID 0 khôi phục được"
            ],
            "ans": 0,
            "exp": "RAID bảo vệ Uptime phần cứng; Backup bảo vệ dữ liệu trước mọi thảm họa."
          },
          {
            "q": "Chi phí đầu tư hạ tầng sẽ thay đổi thế nào khi tổ chức yêu cầu **RPO và RTO tiến gần về 0** (gần như không mất dữ liệu và khôi phục tức thì)?",
            "opts": [
              "Chi phí tăng lên rất nhanh (đòi hỏi đồng bộ thời gian thực, Failover Clustering, Storage Replication đa Site)",
              "Chi phí giảm về 0 đồng",
              "Không thay đổi chi phí gì",
              "Chỉ cần 1 ổ USB 8 GB"
            ],
            "ans": 0,
            "exp": "Thiết kế DRP luôn phải cân đối hợp lý giữa giá trị dữ liệu và ngân sách đầu tư."
          }
        ],
        "summary": "Quy tắc 3-2-1-1-0, hiểu rõ Full/Incremental/Differential và thiết kế đúng mục tiêu RPO/RTO là tuyến phòng thủ cuối cùng bảo đảm tổ chức luôn sống sót sau mọi thảm họa hay Ransomware."
      },
      {
        "id": 66,
        "title": "Bài 66. Windows Server Backup",
        "simId": "ws-sim-backup",
        "labModule": "backup",
        "objectives": [
          "Cài đặt tính năng **Windows Server Backup (`Windows-Server-Backup`)** và sử dụng thành thạo giao diện `wbadmin.msc` cùng công cụ dòng lệnh `wbadmin` / PowerShell `WBPolicy`.",
          "Phân biệt các mức phạm vi sao lưu của WSB: **Full Server (Bare Metal Recovery – BMR)**, **System State**, **Volume** và **Files/Folders**.",
          "Hiểu rõ các tùy chọn đích lưu trữ của WSB (Dedicated Backup Disk, Volume khác, Remote Shared Folder) và những hạn chế thực tế cần biết."
        ],
        "coreTheory": [
          "**Windows Server Backup (WSB)** là tính năng sao lưu tích hợp sẵn, miễn phí đi kèm mọi phiên bản Windows Server 2019, 2022 và 2025 (cài qua `Install-WindowsFeature Windows-Server-Backup`). WSB tận dụng công nghệ **VSS (Volume Shadow Copy Service)** để sao lưu nóng các tệp đang mở (kể cả `NTDS.dit`, Registry, IIS, Hyper-V VM!) mà **không cần tắt dịch vụ**!",
          "Bốn phạm vi sao lưu linh hoạt trong WSB:\n• **Full Server (Bare Metal Recovery – BMR)**: sao lưu trọn vẹn toàn bộ máy chủ (hệ điều hành, System State, ứng dụng và tất cả các phân vùng) cho phép phục hồi lên máy chủ trắng mới hoàn toàn khi phần cứng cũ cháy hỏng!\n• **System State**: sao lưu riêng cấu hình lõi hệ điều hành, Registry, Boot Files, **Active Directory (`NTDS.dit` + `SYSVOL`)** và IIS Metabase.\n• **Volume / Custom Files & Folders**: sao lưu chọn lọc ổ dữ liệu (`D:\\Shares`) hoặc thư mục cụ thể.",
          "**Hạn chế thực tế của WSB cần nắm rõ**: (1) Khi sao lưu định kỳ lên thư mục chia sẻ mạng (**Remote Shared Folder**), WSB chỉ giữ được **DUY NHẤT 1 phiên bản sao lưu mới nhất** (bản mới ghi đè bản cũ!) — muốn lưu lịch sử nhiều ngày/tuần phải sao lưu ra **ổ đĩa chuyên dụng gắn cục bộ / iSCSI Dedicated Disk**!; (2) Không có tính năng quản lý tập trung hàng chục máy chủ như Veeam hay Azure Backup."
        ],
        "versionDiff": "Tính năng `Windows-Server-Backup`, lệnh `wbadmin` và các cmdlet `New-WBPolicy / Start-WBBackup / Get-WBJob` hoạt động thống nhất xuyên suốt Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Windows Server Backup (WSB)",
            "vi": "Tính năng sao lưu và phục hồi tích hợp miễn phí của Windows Server"
          },
          {
            "en": "Bare Metal Recovery (BMR)",
            "vi": "Phục hồi toàn bộ hệ điều hành, cấu hình và dữ liệu lên một máy chủ phần cứng trắng mới"
          },
          {
            "en": "VSS (Volume Shadow Copy Service)",
            "vi": "Dịch vụ chụp nhanh nhất quán cho phép sao lưu nóng tệp đang mở mà không tắt ứng dụng"
          },
          {
            "en": "wbadmin",
            "vi": "Công cụ dòng lệnh chuẩn quản lý sao lưu và phục hồi của Windows Server Backup"
          }
        ],
        "diagram": {
          "title": "Cơ chế Sao lưu Nóng bằng Windows Server Backup (VSS)",
          "nodes": [
            "1. Lập lịch WSB (wbadmin / PowerShell WBPolicy)",
            "2. Gọi VSS Writers (NTDS / Hyper-V / File) đóng băng khoảnh khắc",
            "3. Đọc Block-Level Incremental không gián đoạn dịch vụ",
            "4. Ghi ra Dedicated Backup Disk (Lưu nhiều phiên bản)",
            "5. Kiểm thử khôi phục tệp / Bare Metal định kỳ!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Sao lưu & Phục hồi (Windows Server Backup)",
          "desc": "Chọn dữ liệu cần sao lưu (Full Server / System State / Files), chạy lịch sao lưu và thực hành khôi phục trực quan."
        },
        "steps": [
          "Mở thẻ **Sao lưu & Phục hồi** trong Windows Server Lab, chọn nguồn sao lưu (`System State` + `D:\\Shares`) và đặt lịch sao lưu hàng đêm lúc 23:00.",
          "Chạy tác vụ sao lưu và quan sát nhật ký tiến trình hoàn tất.",
          "Thử giả lập mất tệp tài liệu quan trọng và thực hiện **Phục hồi (Recover Files & Folders)** để kiểm tra RPO/RTO!"
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name Windows-Server-Backup; wbadmin start backup -backupTarget:F: -include:C:,D: -allCritical -vssFull -quiet",
          "desc": "Cài đặt tính năng Windows Server Backup và chạy lệnh sao lưu toàn bộ phân vùng trọng yếu (`-allCritical`) sang ổ đích F:."
        },
        "realExample": "Trường học dùng WSB trên `FILE01` sao lưu định kỳ mỗi tối ra một ổ cứng rời/iSCSI chuyên dụng gắn riêng (không gán chữ cái ổ đĩa để ẩn khỏi Explorer!), giúp giữ trọn 30 ngày lịch sử phục hồi sạch đẹp và hoàn toàn miễn phí bản quyền!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên PowerShell Lab, cài đặt tính năng `Windows-Server-Backup` bằng `Install-WindowsFeature` và kiểm tra bằng `Get-WindowsFeature`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao Microsoft khuyến nghị sao lưu WSB định kỳ lên **Dedicated Local Disk** (đĩa chuyên dụng) thay vì chỉ sao lưu lên **Remote Shared Folder**."
        },
        "commonErrors": [
          {
            "err": "Sao lưu bằng Windows Server Backup vào ngay trên **chính phân vùng `C:`** đang sao lưu (hoặc cùng ổ đĩa vật lý với dữ liệu gốc)!",
            "fix": "Không bao giờ đặt đích Backup trên cùng ổ đĩa vật lý với nguồn dữ liệu; luôn sao lưu sang ổ đĩa vật lý khác, thiết bị NAS hoặc Cloud!"
          },
          {
            "err": "Cấu hình WSB sao lưu định kỳ lên thư mục mạng chia sẻ rồi nghĩ mình có 30 bản lịch sử — đến lúc bị lỗi mới phát hiện bản mới đã ghi đè mất bản cũ!",
            "fix": "Với Remote Shared Folder, WSB chỉ lưu duy nhất 1 bản cuối cùng; muốn giữ nhiều phiên bản lịch sử phải dùng Dedicated Disk hoặc phần mềm chuyên dụng / Azure Backup!"
          }
        ],
        "securityNotes": "Khi dùng Dedicated Disk cho WSB, WSB sẽ định dạng ổ đĩa đích và ẩn khỏi File Explorer (không có ký tự ổ đĩa), giúp giảm đáng kể nguy cơ mã độc phổ thông quét theo ký tự ổ đĩa mã hóa nhầm bản sao lưu!",
        "quiz": [
          {
            "q": "Công nghệ lõi nào của Windows cho phép **Windows Server Backup** sao lưu \"nóng\" các tệp đang mở độc quyền (như `NTDS.dit` hay đĩa ảo Hyper-V) mà KHÔNG cần tắt dịch vụ?",
            "opts": [
              "**VSS (Volume Shadow Copy Service)**",
              "DHCP Relay",
              "ARP",
              "SMBv1"
            ],
            "ans": 0,
            "exp": "VSS Writers tạm dừng ghi trong tích tắc để tạo ảnh chụp nhất quán giao dịch (application-consistent)."
          },
          {
            "q": "Hạn chế quan trọng cần biết khi đặt đích sao lưu định kỳ của **Windows Server Backup** là một **thư mục chia sẻ mạng (Remote Shared Folder)** là gì?",
            "opts": [
              "Chỉ lưu giữ được **DUY NHẤT 1 phiên bản sao lưu gần nhất** (mỗi lần chạy mới sẽ ghi đè bản cũ trước đó!)",
              "Không cho phép sao lưu tệp Word",
              "Không chạy được trên Windows Server 2022",
              "Tự động xóa dữ liệu gốc"
            ],
            "ans": 0,
            "exp": "Muốn giữ nhiều phiên bản theo ngày bằng WSB, cần dùng ổ đĩa chuyên dụng (Dedicated Backup Disk / iSCSI)."
          },
          {
            "q": "Tùy chọn phục hồi **Bare Metal Recovery (BMR)** của Windows Server Backup cho phép làm gì?",
            "opts": [
              "Khôi phục toàn bộ hệ điều hành, cấu hình, System State và các phân vùng trọng yếu lên một máy chủ phần cứng trắng hoàn toàn mới (boot từ đĩa cài Windows Server)",
              "Chỉ khôi phục 1 tệp Excel",
              "Chỉ sửa lỗi DNS",
              "Định dạng USB"
            ],
            "ans": 0,
            "exp": "BMR là cứu cánh khi máy chủ vật lý cũ bị cháy hỏng hoàn toàn."
          },
          {
            "q": "Công cụ dòng lệnh tích hợp chính thức của Windows Server Backup dùng trong kịch bản tự động là gì?",
            "opts": [
              "`wbadmin` (cùng các cmdlet PowerShell `*-WB*`)",
              "`diskpart`",
              "`nslookup`",
              "`gpupdate`"
            ],
            "ans": 0,
            "exp": "Ví dụ `wbadmin start systemstatebackup -backupTarget:E:`."
          },
          {
            "q": "Tên tính năng (Feature) để cài đặt Windows Server Backup bằng `Install-WindowsFeature` là gì?",
            "opts": [
              "`Windows-Server-Backup`",
              "`AD-Backup`",
              "`File-Backup-Role`",
              "`IIS-Backup`"
            ],
            "ans": 0,
            "exp": "Windows Server Backup nằm ở mục **Features** chứ không phải Server Roles."
          },
          {
            "q": "Ưu điểm bảo mật bất ngờ khi chọn **Dedicated Hard Disk** làm đích cho Windows Server Backup là gì?",
            "opts": [
              "WSB ẩn ổ đĩa đích khỏi File Explorer (bỏ ký tự ổ đĩa) nên người dùng thường và nhiều mã độc quét theo chữ cái ổ đĩa (`C:`, `D:`, `Z:`) khó chạm tới bản sao lưu hơn",
              "Ổ đĩa tự biến thành RAM",
              "Không cần điện vẫn chạy",
              "Tự động ngăn mọi lỗi phần cứng"
            ],
            "ans": 0,
            "exp": "Tuy nhiên vẫn cần thêm bản sao Offsite/Air-gapped để đạt chuẩn 3-2-1-1!"
          },
          {
            "q": "Trong lệnh `wbadmin start backup -allCritical`, tham số `-allCritical` có ý nghĩa gì?",
            "opts": [
              "Tự động chọn tất cả các phân vùng trọng yếu chứa hệ điều hành, EFI/Boot và dữ liệu trạng thái hệ thống đủ để thực hiện Bare Metal Recovery",
              "Chỉ sao lưu các tệp có chữ Critical",
              "Xóa tất cả lỗi Critical trong Event Viewer",
              "Chỉ sao lưu hình ảnh"
            ],
            "ans": 0,
            "exp": "Đảm bảo không bỏ sót phân vùng ẩn khởi động EFI/System Reserved."
          },
          {
            "q": "Windows Server Backup hỗ trợ sao lưu ở tối đa những phạm vi nào?",
            "opts": [
              "Full Server (BMR), System State, Selected Volumes và Selected Files/Folders (kể cả máy ảo Hyper-V qua VSS!)",
              "Chỉ sao lưu mỗi ổ `C:`",
              "Chỉ sao lưu danh bạ email",
              "Không sao lưu được Active Directory"
            ],
            "ans": 0,
            "exp": "WSB bao phủ đủ mọi nhu cầu cơ bản của doanh nghiệp vừa và nhỏ."
          },
          {
            "q": "Lệnh PowerShell nào kiểm tra nhanh trạng thái bản sao lưu gần nhất của Windows Server Backup?",
            "opts": [
              "`Get-WBSummary` và `Get-WBJob`",
              "`Get-ADUser`",
              "`Get-VM`",
              "`Get-DnsServerZone`"
            ],
            "ans": 0,
            "exp": "Dễ dàng tích hợp vào kịch bản kiểm tra sáng sớm (Morning Health Check)."
          },
          {
            "q": "Để bảo vệ bản sao lưu trước nguy cơ cháy nổ phòng máy chủ, quản trị viên dùng WSB có thể kết hợp thêm giải pháp đám mây chính thức nào của Microsoft?",
            "opts": [
              "**Azure Backup (MARS Agent / Azure Backup Server)** để đẩy bản sao mã hóa ra vùng Offsite đám mây",
              "Lưu thêm 1 bản vào ổ `C:\\Temp`",
              "In toàn bộ dữ liệu ra giấy",
              "Chép vào màn hình Desktop của `DC01`"
            ],
            "ans": 0,
            "exp": "Kết hợp WSB cục bộ (khôi phục nhanh RTO thấp) + Offsite Cloud/Air-gapped hoàn thiện trọn vẹn chuẩn 3-2-1-1."
          }
        ],
        "summary": "Windows Server Backup là công cụ tích hợp gọn nhẹ, miễn phí dùng VSS sao lưu nóng hỗ trợ từ từng tệp đến Bare Metal Recovery — hiểu đúng giới hạn đích lưu trữ giúp khai thác hiệu quả tối đa."
      },
      {
        "id": 67,
        "title": "Bài 67. System State Backup và phục hồi Active Directory",
        "simId": "ws-sim-backup",
        "labModule": "backup",
        "objectives": [
          "Hiểu rõ **System State Backup** trên Domain Controller bao gồm những thành phần sống còn nào (`NTDS.dit`, `SYSVOL`, Registry, COM+, Boot Files, AD CS).",
          "Phân biệt dứt khoát 3 cấp độ khôi phục Active Directory: **(1) Active Directory Recycle Bin** (nhanh nhất, online không cần reboot!), **(2) Non-Authoritative Restore** (khôi phục 1 DC hỏng rồi để nó nhận bản mới nhất từ các DC khác) và **(3) Authoritative Restore** (`ntdsutil` — đánh dấu đối tượng vừa khôi phục là \"bản gốc có thẩm quyền\" để ghi đè ngược sang mọi DC khác!).",
          "Hiểu rõ quy trình khởi động vào **DSRM (Directory Services Restore Mode)** và lý do **Tombstone Lifetime (180 ngày)** quy định tuổi thọ tối đa của bản Backup AD!"
        ],
        "coreTheory": [
          "Sao lưu **System State** trên Domain Controller là bản sao lưu quan trọng bậc nhất của toàn hạ tầng: nó gom trọn **cơ sở dữ liệu Active Directory (`NTDS.dit`)**, thư mục **`SYSVOL`**, **Registry**, **Boot Files** và **Certificate Services (nếu có)** thông qua VSS nhất quán!",
          "Khi xảy ra sự cố xóa nhầm hoặc hỏng Domain Controller, quản trị viên chọn đúng 1 trong 3 phương pháp khôi phục chuẩn Microsoft:\n1. **Cấp 1 – Active Directory Recycle Bin (ƯU TIÊN SỐ 1 — Online, 5 giây!)**: Nếu đã bật AD Recycle Bin và lỡ xóa nhầm OU `HocSinh` (120 tài khoản), bạn khôi phục nguyên vẹn toàn bộ OU, User, mật khẩu, SID và thành viên nhóm ngay trong ADAC mà **KHÔNG CẦN khởi động lại DC**!\n2. **Cấp 2 – Non-Authoritative Restore (Khôi phục không có thẩm quyền)**: Dùng khi 1 DC bị hỏng ổ cứng trong khi `DC02` vẫn bình thường — khởi động vào **DSRM**, phục hồi System State lên `DC01`, sau đó `DC01` tự động nhận dữ liệu mới nhất qua AD Replication từ `DC02`!\n3. **Cấp 3 – Authoritative Restore (Khôi phục có thẩm quyền)**: Dùng khi chưa bật AD Recycle Bin mà lỡ xóa nhầm OU quan trọng và lệnh xóa đã đồng bộ sang MỌI DC! Khởi động vào **DSRM**, phục hồi System State rồi dùng công cụ **`ntdsutil`** chạy `authoritative restore` đánh dấu tăng cao số phiên bản thuộc tính của OU vừa khôi phục để ép đồng bộ ngược khôi phục lại trên TẤT CẢ các DC khác!",
          "**Giới hạn sống còn – Tombstone Lifetime (mặc định 180 ngày)**: KHÔNG BAO GIỜ phục hồi một bản Backup AD cũ quá 180 ngày vào Forest đang chạy vì sẽ sinh ra các đối tượng ma (**Lingering Objects**) phá hỏng AD Replication!"
        ],
        "versionDiff": "Trên Windows Server 2019, 2022 và 2025, bật **Active Directory Recycle Bin** qua `Enable-ADOptionalFeature` là bước chuẩn bắt buộc ngay sau khi dựng Forest, giúp xử lý 95% tình huống xóa nhầm chỉ trong vài giây thay vì phải vào DSRM!",
        "glossary": [
          {
            "en": "System State Backup",
            "vi": "Bản sao lưu các thành phần lõi hệ thống, đặc biệt `NTDS.dit` và `SYSVOL` của DC"
          },
          {
            "en": "Non-Authoritative Restore",
            "vi": "Phục hồi DC rồi để nó tự cập nhật dữ liệu mới hơn từ các DC đối tác qua Replication"
          },
          {
            "en": "Authoritative Restore",
            "vi": "Dùng `ntdsutil` tăng số phiên bản đối tượng vừa phục hồi để ép ghi đè khôi phục sang mọi DC khác"
          },
          {
            "en": "Tombstone Lifetime (180 days)",
            "vi": "Tuổi thọ tối đa của đối tượng đã xóa — cũng là tuổi thọ hợp lệ tối đa của bản sao lưu AD"
          }
        ],
        "diagram": {
          "title": "Cây quyết định 3 cấp độ Phục hồi Active Directory",
          "nodes": [
            "Sự cố AD: Xóa nhầm OU hay Hỏng toàn bộ DC?",
            "Xóa nhầm & Đã bật AD Recycle Bin → Khôi phục Online trong 5 giây!",
            "Hỏng 1 DC (còn DC khác sống) → Non-Authoritative Restore (DSRM)",
            "Xóa nhầm (chưa bật Recycle Bin) → Authoritative Restore (DSRM + ntdsutil)",
            "Hỏng sạch mọi DC → Forest Recovery từ System State Backup!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Sao lưu & Phục hồi → System State & AD Recovery",
          "desc": "Thực hành chọn System State Backup cho `DC01`, giả lập sự cố và chọn đúng phương án khôi phục!"
        },
        "steps": [
          "Mở mô-đun **Sao lưu & Phục hồi** trong Windows Server Lab, chọn **System State Backup** cho máy chủ `DC01` và chạy sao lưu.",
          "So sánh quy trình khôi phục 1 OU bị xóa nhầm giữa 2 trường hợp: Đã bật AD Recycle Bin vs Chưa bật (Authoritative Restore).",
          "Ghi nhớ lệnh bật AD Recycle Bin chuẩn PowerShell và lệnh chạy System State Backup bằng `wbadmin`."
        ],
        "powershell": {
          "cmd": "Enable-ADOptionalFeature \"Recycle Bin Feature\" -Scope ForestOrConfigurationSet -Target \"school.example\"; wbadmin start systemstatebackup -backupTarget:F: -quiet",
          "desc": "Bật tính năng Active Directory Recycle Bin cho Forest và chạy lệnh sao lưu System State ngay lập tức."
        },
        "realExample": "Một nhân viên IT mới vô tình xóa nhầm cả nhóm bảo mật `G_GiaoVien` (30 thành viên) trong giờ học! Nhờ trường đã bật sẵn **AD Recycle Bin**, quản trị viên mở ADAC → Deleted Objects → chuột phải `Restore` trong đúng **10 giây**, không ai bị mất quyền và không cần reboot DC!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Phân biệt chính xác khi nào dùng **Non-Authoritative Restore** và khi nào bắt buộc dùng **Authoritative Restore**."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Trình bày chi tiết từng bước quy trình **Authoritative Restore** một OU bị xóa nhầm bằng DSRM, `wbadmin` và `ntdsutil`."
        },
        "commonErrors": [
          {
            "err": "Chỉ thực hiện Non-Authoritative Restore trên `DC01` khi muốn cứu lại một OU bị xóa nhầm (khi chưa bật AD Recycle Bin) → ngay khi `DC01` khởi động lại bình thường, `DC02` lập tức đồng bộ lệnh xóa sang xóa sạch lại OU đó lần nữa!",
            "fix": "Để cứu đối tượng đã bị xóa đồng bộ sang DC khác (khi chưa có Recycle Bin), BẮT BUỘC phải dùng **Authoritative Restore** (`ntdsutil`) tăng số phiên bản thuộc tính!"
          },
          {
            "err": "Quên mật khẩu DSRM đặt từ lúc dựng DC 3 năm trước đến khi cần phục hồi AD thì không đăng nhập vào chế độ DSRM được!",
            "fix": "Lưu mật khẩu DSRM an toàn trong két mật khẩu và kiểm tra/đặt lại định kỳ bằng `ntdsutil` → `set dsrm password`."
          }
        ],
        "securityNotes": "Kiểm soát chặt các bản System State Backup của Domain Controller ở cấp độ **Tier 0** — tuyệt đối không để bản sao lưu `NTDS.dit` nằm trên thư mục chia sẻ mà nhân viên thường có quyền đọc!",
        "quiz": [
          {
            "q": "Nếu quản trị viên vô tình xóa nhầm một OU chứa 50 người dùng và Forest **ĐÃ bật Active Directory Recycle Bin**, phương pháp khôi phục NHANH NHẤT và KHÔNG làm gián đoạn DC là gì?",
            "opts": [
              "Khôi phục trực tiếp **Online** trong ADAC (Deleted Objects) hoặc bằng PowerShell `Restore-ADObject` — không cần khởi động lại DC vào DSRM!",
              "Phải tắt nguồn toàn bộ DC vào DSRM",
              "Cài lại toàn bộ Windows Server từ đầu",
              "Tạo tay lại 50 tài khoản với SID mới"
            ],
            "ans": 0,
            "exp": "AD Recycle Bin khôi phục nguyên vẹn cả SID, mật khẩu, thành viên nhóm và mọi thuộc tính chỉ trong vài giây."
          },
          {
            "q": "Bản sao lưu **System State Backup** trên một Domain Controller bao gồm hai thành phần đặc trưng sống còn nào của Active Directory?",
            "opts": [
              "Cơ sở dữ liệu **`NTDS.dit`** và thư mục **`SYSVOL`** (cùng Registry và Boot Files)",
              "Chỉ hình nền Desktop và trình duyệt Edge",
              "Chỉ tệp nhạc MP3",
              "Chỉ bộ nhớ đệm DNS Client"
            ],
            "ans": 0,
            "exp": "Đó là lý do System State Backup của DC được xếp bảo mật cấp Tier-0."
          },
          {
            "q": "Trong tình huống chưa bật AD Recycle Bin và lỡ xóa nhầm một OU đã kịp đồng bộ lệnh xóa sang `DC02`, nếu bạn chỉ khôi phục System State kiểu **Non-Authoritative** trên `DC01` rồi bật lại bình thường thì chuyện gì sẽ xảy ra?",
            "opts": [
              "`DC02` có số phiên bản xóa mới hơn sẽ lập tức đồng bộ sang `DC01` và **xóa lại sạch OU đó một lần nữa**! Phải dùng **Authoritative Restore (`ntdsutil`)**!",
              "OU sẽ tự động sống lại trên cả `DC01` và `DC02`",
              "`DC02` tự động tắt nguồn",
              "Không có gì xảy ra"
            ],
            "ans": 0,
            "exp": "Authoritative Restore tăng số phiên bản thuộc tính thêm +100.000 để ghi đè ngược sang mọi DC đối tác!"
          },
          {
            "q": "Khi nào ta sử dụng **Non-Authoritative Restore** trên một Domain Controller?",
            "opts": [
              "Khi 1 DC (ví dụ `DC01`) bị hỏng ổ cứng hoặc lỗi hệ điều hành, ta phục hồi lại từ bản System State Backup rồi để nó tự đồng bộ mọi thay đổi mới nhất từ `DC02` đang hoạt động bình thường",
              "Khi muốn khôi phục 1 OU đã bị xóa trên toàn bộ các DC",
              "Khi muốn xóa toàn bộ Forest",
              "Khi muốn đổi mật khẩu học sinh"
            ],
            "ans": 0,
            "exp": "Non-Authoritative là chế độ mặc định khi phục hồi System State trong DSRM."
          },
          {
            "q": "Để thực hiện phục hồi ngoại tuyến cơ sở dữ liệu Active Directory (`NTDS.dit`), bạn phải khởi động máy chủ Domain Controller vào chế độ đặc biệt nào?",
            "opts": [
              "**DSRM (Directory Services Restore Mode)**",
              "Windows 11 Home Mode",
              "IIS Maintenance Mode",
              "Hyper-V Enhanced Mode"
            ],
            "ans": 0,
            "exp": "Trong DSRM, dịch vụ `NTDS` không chạy nên tệp `NTDS.dit` được mở khóa để phục hồi an toàn."
          },
          {
            "q": "Công cụ dòng lệnh chuẩn của Microsoft dùng trong DSRM để đánh dấu một OU hoặc đối tượng vừa khôi phục là **Authoritative (có thẩm quyền)** là gì?",
            "opts": [
              "`ntdsutil` (`activate instance ntds` → `authoritative restore` → `restore subtree ...`)",
              "`ipconfig`",
              "`ping`",
              "`diskpart`"
            ],
            "ans": 0,
            "exp": "`ntdsutil` là công cụ quản trị cấp thấp quyền lực nhất của Active Directory."
          },
          {
            "q": "Tại sao tuyệt đối KHÔNG ĐƯỢC phục hồi một bản sao lưu System State của Domain Controller đã quá **180 ngày** (vượt quá **Tombstone Lifetime**) vào một Forest đang vận hành?",
            "opts": [
              "Gây ra lỗi **Lingering Objects** (các đối tượng đã bị xóa lâu hơn 180 ngày sống lại bất hợp pháp) làm gãy đổ quá trình AD Replication!",
              "Vì tệp backup tự bốc hơi sau 180 ngày",
              "Vì mật khẩu Windows chỉ dài 180 ngày",
              "Vì ổ cứng không đọc được ngày cũ"
            ],
            "ans": 0,
            "exp": "Luôn sao lưu System State hàng ngày hoặc hàng tuần để bản backup luôn tươi mới."
          },
          {
            "q": "Lệnh dòng lệnh `wbadmin` nào dùng để chạy nhanh một bản sao lưu System State lên ổ đích `F:`?",
            "opts": [
              "`wbadmin start systemstatebackup -backupTarget:F: -quiet`",
              "`wbadmin delete ad`",
              "`wbadmin format F:`",
              "`wbadmin start dns`"
            ],
            "ans": 0,
            "exp": "Có thể đưa trực tiếp vào Task Scheduler để chạy tự động mỗi đêm."
          },
          {
            "q": "Khi đã bật tính năng **Active Directory Recycle Bin** trên Forest, bạn có thể tắt (Disable) tính năng đó đi sau này không?",
            "opts": [
              "**Không!** Một khi đã bật AD Recycle Bin, tính năng này là **vĩnh viễn không thể đảo ngược** (nhưng đó là điều hoàn toàn có lợi nên Microsoft luôn khuyên bật ngay!)",
              "Có, bật tắt thoải mái mỗi ngày",
              "Tự tắt sau 30 ngày",
              "Chỉ dùng được cho 1 User"
            ],
            "ans": 0,
            "exp": "Yêu cầu Forest Functional Level tối thiểu Windows Server 2008 R2 trở lên (tất cả 2019/2022/2025 đều thừa chuẩn!)."
          },
          {
            "q": "Nếu một tổ chức quên mất mật khẩu **DSRM** của `DC01`, quản trị viên (đang đăng nhập Domain Admin bình thường) có thể đặt lại mật khẩu DSRM mới không?",
            "opts": [
              "**Có!** Dùng công cụ `ntdsutil` → `set dsrm password` → `reset password on server null` ngay khi DC đang chạy bình thường mà không cần khởi động lại!",
              "Không bao giờ đổi lại được, phải xóa cả Forest",
              "Phải gọi điện cho nhà sản xuất ổ cứng",
              "Đổi mật khẩu tài khoản Guest là tự đổi DSRM"
            ],
            "ans": 0,
            "exp": "Kiểm tra và xoay vòng mật khẩu DSRM định kỳ là thực hành vận hành chuyên nghiệp."
          }
        ],
        "summary": "Luôn bật AD Recycle Bin, chạy System State Backup định kỳ (trong giới hạn < 180 ngày), lưu giữ an toàn mật khẩu DSRM và nắm vững 3 cấp độ phục hồi giúp Active Directory bất khả xâm phạm trước mọi sự cố."
      },
      {
        "id": 68,
        "title": "Bài 68. Xây dựng kế hoạch phục hồi sau sự cố",
        "simId": "ws-sim-backup",
        "labModule": "backup",
        "objectives": [
          "Phân biệt **DRP (Disaster Recovery Plan – Kế hoạch phục hồi thảm họa CNTT)** và **BCP (Business Continuity Plan – Kế hoạch duy trì hoạt động liên tục của tổ chức)**.",
          "Xây dựng được một **Kế hoạch DRP thực tế** gồm 6 hạng mục chuẩn: Phân tích tác động nghiệp vụ (BIA), Thứ tự ưu tiên phục hồi (Tier 0 AD/DNS trước → File/DB → Web), Danh bạ ứng cứu, Quy trình từng bước (Runbook), Lưu trữ ngoại tuyến và Lịch diễn tập định kỳ.",
          "Nắm được quy trình phản ứng đúng khi gặp sự cố **Ransomware** (Cô lập mạng ngay lập tức — KHÔNG rút nguồn vội nếu cần điều tra RAM — Không trả tiền chuộc — Khôi phục từ bản sạch đã kiểm chứng!)."
        ],
        "coreTheory": [
          "Một hệ thống sao lưu tốt nhưng **không có Kế hoạch phục hồi sau sự cố (DRP – Disaster Recovery Plan)** thì khi thảm họa thực sự xảy ra (cháy phòng máy chủ, ngập nước, sự cố điện lớn hoặc tấn công Ransomware toàn mạng), đội ngũ IT sẽ lúng túng, khôi phục sai thứ tự và bỏ lỡ mục tiêu **RTO**!",
          "Sáu trụ cột của một bản **DRP chuẩn chuyên nghiệp**:\n1. **BIA (Business Impact Analysis)**: phân loại hệ thống theo mức độ sống còn và chốt rõ **RPO / RTO** cho từng dịch vụ.\n2. **Thứ tự ưu tiên khôi phục (Recovery Order)**: BẮT BUỘC phục hồi theo cây phụ thuộc — **(1) Hạ tầng mạng & Firewall** → **(2) Domain Controller & DNS (Tier 0)** → **(3) DHCP & File Server / CSDL** → **(4) Web IIS & Ứng dụng phụ trợ**! (Không thể khôi phục Web/File nối Domain trước khi AD & DNS sống lại!).\n3. **Runbook chi tiết lưu cả bản in giấy ngoại tuyến**: nếu toàn mạng và wiki nội bộ đều sập thì tài liệu hướng dẫn khôi phục, sơ đồ IP và danh bạ ứng cứu phải có bản lưu ngoài mạng/bản in niêm phong!\n4. **Kịch bản ứng phó Ransomware**: Cô lập ngay máy/VLAN bị nhiễm (rút cáp mạng / chặn cổng Switch), giữ nguyên bằng chứng điều tra, xác định mốc thời gian nhiễm ban đầu để chọn đúng bản Backup **sạch (trước khi mã độc xâm nhập)**, cài lại sạch hệ điều hành và vá lỗ hổng gốc trước khi mở lại kết nối!\n5. **Diễn tập định kỳ (Tabletop Exercise & Full Restore Drill)** tối thiểu mỗi 6 tháng và cập nhật lại tài liệu sau mỗi lần diễn tập!",
          "Phân biệt nhanh: **DRP** tập trung khôi phục hạ tầng CNTT sau sự cố; **BCP** bao trùm rộng hơn — đảm bảo toàn trường/doanh nghiệp vẫn duy trì dạy học/kinh doanh được trong lúc CNTT đang khôi phục!"
        ],
        "versionDiff": "Trên hạ tầng lai Windows Server 2022/2025, có thể kết hợp **Hyper-V Replica** (sao chép không đồng bộ máy ảo sang Host dự phòng mỗi 30 giây / 5 phút / 15 phút) hoặc **Azure Site Recovery** để đưa RTO giảm mạnh xuống chỉ còn vài phút!",
        "glossary": [
          {
            "en": "DRP (Disaster Recovery Plan)",
            "vi": "Kế hoạch chi tiết phục hồi hạ tầng và dữ liệu CNTT sau thảm họa"
          },
          {
            "en": "BCP (Business Continuity Plan)",
            "vi": "Kế hoạch tổng thể duy trì hoạt động cốt lõi của tổ chức khi có sự cố lớn"
          },
          {
            "en": "Runbook",
            "vi": "Tài liệu hướng dẫn thao tác từng bước chuẩn xác cho tình huống khẩn cấp"
          },
          {
            "en": "Hyper-V Replica",
            "vi": "Tính năng tích hợp sao chép định kỳ máy ảo sang một máy chủ Hyper-V dự phòng khác (DR Site)"
          }
        ],
        "diagram": {
          "title": "Thứ tự Ưu tiên Phục hồi Sau Thảm họa (DRP Recovery Sequence)",
          "nodes": [
            "Bước 1: Hạ tầng Mạng, Switch, Router & Firewall",
            "Bước 2: Tier 0 – Domain Controller (AD DS) & DNS",
            "Bước 3: Dịch vụ Lõi – DHCP, File Server & Database",
            "Bước 4: Ứng dụng – IIS Web Server & Cổng thông tin",
            "Bước 5: Xác minh Toàn vẹn, Quét Sạch & Mở lại cho Người dùng"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Sao lưu & Phục hồi → Diễn tập Khôi phục RPO/RTO",
          "desc": "Chạy kịch bản mô phỏng sự cố tổng hợp và đo thời gian khôi phục theo đúng thứ tự ưu tiên DRP."
        },
        "steps": [
          "Mở mô-đun **Sao lưu & Phục hồi** trong Windows Server Lab, thực hiện diễn tập tạo sự cố mất dữ liệu và đo xem thời gian khôi phục có đạt mục tiêu RTO đề ra không.",
          "Kiểm tra thứ tự khởi động/khôi phục 5 máy chủ mẫu (`FW01` → `DC01` → `DHCP01` → `FILE01` → `WEB01`).",
          "Lập danh mục 5 tài liệu tối quan trọng cần có bản sao ngoại tuyến trong bộ hồ sơ DRP của trường học."
        ],
        "powershell": {
          "cmd": "Get-VMReplication | Format-Table VMName, State, Mode, Health, LastReplicationTime",
          "desc": "Kiểm tra tình trạng đồng bộ dự phòng thảm họa của các máy ảo **Hyper-V Replica**."
        },
        "realExample": "Doanh nghiệp triển khai **Hyper-V Replica** đẩy bản sao máy ảo mỗi 5 phút từ Trụ sở chính sang máy chủ dự phòng tại Chi nhánh: khi Trụ sở mất điện diện rộng và máy phát gặp sự cố, đội IT thực hiện **Failover** bật toàn bộ hệ thống tại Chi nhánh trong vòng 10 phút (RPO 5 phút, RTO 10 phút)!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Sắp xếp đúng thứ tự khôi phục 5 thành phần sau khi xảy ra sự cố toàn phòng máy chủ: (A) Web IIS; (B) Switch/Firewall; (C) Domain Controller & DNS; (D) File Server; (E) Máy trạm Windows 11."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Soạn thảo một bản **DRP Mini (1 trang)** cho Hệ thống mạng trường học `school.example` gồm: RPO/RTO từng máy chủ, thứ tự phục hồi, danh sách bản sao 3-2-1-1 và 4 bước ứng phó nếu phát hiện Ransomware."
        },
        "commonErrors": [
          {
            "err": "Chỉ lưu tài liệu DRP và mật khẩu khẩn cấp trên chính File Server nội bộ — đến lúc File Server sập thì không ai đọc được hướng dẫn phục hồi!",
            "fix": "Luôn giữ bản sao DRP ngoại tuyến an toàn (USB mã hóa / bản in giấy niêm phong trong két bảo mật / hệ thống ngoài mạng)."
          },
          {
            "err": "Khi bị Ransomware, vội vàng khôi phục ngay bản Backup lên mạng đang nhiễm mà KHÔNG tìm và đóng lỗ hổng ban đầu → bị mã hóa lại lần thứ 2 chỉ sau vài giờ!",
            "fix": "Phải cô lập sạch, tìm nguyên nhân gốc (Root Cause), vá lỗ hổng/đổi mật khẩu đặc quyền rồi mới phục hồi từ bản sạch trước ngày bị xâm nhập!"
          }
        ],
        "securityNotes": "Khuyến nghị nhất quán của các cơ quan an ninh mạng quốc tế: KHÔNG khuyến khích trả tiền chuộc Ransomware (không có gì bảo đảm lấy lại được dữ liệu và tiếp tay cho tội phạm) — đầu tư chuẩn **Backup 3-2-1-1-0 + Diễn tập DRP** mới là giải pháp căn cơ!",
        "quiz": [
          {
            "q": "Khi phải khôi phục toàn bộ phòng máy chủ từ đầu sau thảm họa, thứ tự ưu tiên phục hồi ĐÚNG theo cây phụ thuộc kỹ thuật là gì?",
            "opts": [
              "Hạ tầng Mạng/Firewall → **Domain Controller & DNS (Tier 0)** → DHCP/File Server/CSDL → Web IIS & Ứng dụng",
              "Web IIS trước → Máy trạm → Cuối cùng mới dựng Domain Controller",
              "Phục hồi ngẫu nhiên máy nào nhẹ trước",
              "Chỉ cần khôi phục máy in"
            ],
            "ans": 0,
            "exp": "Các dịch vụ File, Web, DHCP và xác thực đều phụ thuộc vào Mạng, AD DS và DNS."
          },
          {
            "q": "Sự khác nhau chính giữa **DRP (Disaster Recovery Plan)** và **BCP (Business Continuity Plan)** là gì?",
            "opts": [
              "DRP tập trung vào việc khôi phục kỹ thuật hạ tầng và dữ liệu CNTT; BCP rộng hơn, bao gồm cả quy trình đảm bảo hoạt động cốt lõi của tổ chức vẫn tiếp diễn trong lúc CNTT đang khôi phục",
              "Hai khái niệm hoàn toàn trái ngược nhau",
              "BCP chỉ là danh sách địa chỉ IP",
              "DRP không liên quan tới Backup"
            ],
            "ans": 0,
            "exp": "DRP là một phần thiết yếu nằm bên trong tổng thể BCP."
          },
          {
            "q": "Tại sao tài liệu **Runbook hướng dẫn phục hồi (DRP)** KHÔNG ĐƯỢC chỉ lưu duy nhất trên máy chủ File Server hoặc Wiki nội bộ của trường?",
            "opts": [
              "Khi toàn bộ mạng nội bộ hoặc File Server bị sập/mã hóa, đội ngũ IT sẽ không thể mở được chính tài liệu hướng dẫn cách khôi phục nó!",
              "Vì tệp PDF quá nặng",
              "Vì File Server không lưu được chữ",
              "Để giảm dung lượng ổ cứng"
            ],
            "ans": 0,
            "exp": "Luôn giữ bản sao ngoại tuyến được bảo vệ nghiêm ngặt."
          },
          {
            "q": "Khi phát hiện một máy trạm hoặc máy chủ đang bị **Ransomware** mã hóa dữ liệu lan rộng, phản xạ ĐẦU TIÊN đúng chuẩn ứng phó sự cố là gì?",
            "opts": [
              "**Cô lập ngay lập tức khỏi mạng** (rút dây mạng / tắt cổng Switch / cách ly VLAN) để chặn lây lan sang các máy chủ khác và bản sao lưu!",
              "Khởi động lại liên tục 5 lần",
              "Gửi tệp đó qua email cho đồng nghiệp xem hộ",
              "Tắt toàn bộ Windows Defender Firewall"
            ],
            "ans": 0,
            "exp": "Cô lập nhanh giúp hạn chế tối đa bán kính thiệt hại."
          },
          {
            "q": "Tính năng tích hợp miễn phí nào trên **Hyper-V Windows Server** cho phép tự động sao chép định kỳ (30 giây / 5 phút / 15 phút) máy ảo sang một Host dự phòng ở vị trí khác để sẵn sàng chuyển đổi khi thảm họa?",
            "opts": [
              "**Hyper-V Replica**",
              "DHCP Scope",
              "DNS Scavenging",
              "IIS Compression"
            ],
            "ans": 0,
            "exp": "Hyper-V Replica là giải pháp DR cực kỳ kinh tế và hiệu quả cho doanh nghiệp vừa và nhỏ."
          },
          {
            "q": "Khái niệm **BIA (Business Impact Analysis)** ở bước đầu tiên khi xây dựng DRP nhằm xác định điều gì?",
            "opts": [
              "Xác định hệ thống/dịch vụ nào tối quan trọng nhất đối với tổ chức, mức độ thiệt hại nếu ngừng hoạt động và từ đó chốt chỉ tiêu **RPO / RTO** phù hợp",
              "Đo tốc độ quạt tản nhiệt máy chủ",
              "Đặt tên miền DNS",
              "Thiết kế logo công ty"
            ],
            "ans": 0,
            "exp": "BIA giúp phân bổ ngân sách dự phòng đúng vào những hệ thống quan trọng nhất."
          },
          {
            "q": "Trong 3 loại hình địa điểm dự phòng thảm họa (**Cold Site**, **Warm Site**, **Hot Site**), loại nào có chi phí cao nhất nhưng thời gian khôi phục **RTO ngắn nhất** (gần như tức thì)?",
            "opts": [
              "**Hot Site** (đầy đủ phần cứng, mạng, điện và dữ liệu đồng bộ gần thời gian thực sẵn sàng tiếp nhận ngay)",
              "Cold Site (chỉ có mặt bằng trống, điện nước, chưa có máy chủ)",
              "Warm Site (có sẵn phần cứng cơ bản, cần nạp bản backup mới chạy)",
              "Không có địa điểm nào"
            ],
            "ans": 0,
            "exp": "Lựa chọn Cold/Warm/Hot Site phụ thuộc trực tiếp vào mục tiêu RTO và ngân sách."
          },
          {
            "q": "Sai lầm nguy hiểm nào xảy ra nếu sau khi bị tấn công Ransomware, quản trị viên vội khôi phục ngay bản sao lưu lên hệ thống mà KHÔNG điều tra nguyên nhân gốc (Root Cause) và vá lỗ hổng?",
            "opts": [
              "Kẻ tấn công vẫn còn lỗ hổng/tài khoản backdoor cũ sẽ tiếp tục xâm nhập và mã hóa lại toàn bộ hệ thống lần thứ 2!",
              "Hệ thống sẽ tự động miễn nhiễm",
              "RPO tự động về 0",
              "Không có rủi ro nào"
            ],
            "ans": 0,
            "exp": "Luôn làm sạch, vá lỗi gốc và đổi toàn bộ thông tin xác thực quản trị trước khi đưa hệ thống trở lại mạng!"
          },
          {
            "q": "Tần suất khuyến nghị để tổ chức **diễn tập DRP / kiểm thử phục hồi thực tế** là bao lâu?",
            "opts": [
              "Định kỳ tối thiểu **mỗi 6 tháng hoặc hàng năm** (và ngay sau mỗi thay đổi lớn về hạ tầng máy chủ)",
              "Chỉ làm 1 lần rồi cất tủ 10 năm",
              "Không bao giờ cần diễn tập",
              "Mỗi 10 phút"
            ],
            "ans": 0,
            "exp": "Diễn tập phát hiện những lỗ hổng trong Runbook mà trên giấy không bao giờ thấy được."
          },
          {
            "q": "Khi đánh giá một kế hoạch DRP có thành công sau buổi diễn tập hay không, tiêu chí đo lường khách quan nhất là gì?",
            "opts": [
              "Hệ thống khôi phục hoạt động đầy đủ chức năng, dữ liệu toàn vẹn không lỗi và thời gian thực tế **đạt trong giới hạn RPO & RTO đã cam kết**",
              "Tài liệu in ra dày trên 200 trang",
              "Không ai đọc tài liệu nhưng vẫn đoán được",
              "Tắt được hết các đèn cảnh báo"
            ],
            "ans": 0,
            "exp": "Số liệu đo thực tế so với RPO/RTO là thước đo chuẩn xác nhất."
          }
        ],
        "summary": "Một bản DRP xuất sắc kết hợp thứ tự phục hồi chuẩn (Mạng → AD/DNS → File/DB → Web), tài liệu Runbook ngoại tuyến, Hyper-V Replica và diễn tập định kỳ biến thảm họa thành một quy trình xử lý trong tầm kiểm soát."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 17 – Sao lưu và Phục hồi",
      "questions": [
        {
          "q": "Ý nghĩa của quy tắc sao lưu chống Ransomware **3-2-1-1-0** là gì?",
          "opts": [
            "3 bản sao, 2 phương tiện khác nhau, 1 bản Offsite, 1 bản Ngoại tuyến/Bất biến (Immutable) và 0 lỗi khi test phục hồi",
            "3 ổ RAID, 2 nguồn điện, 1 mạng LAN",
            "Xóa 3 tệp, giữ 2 tệp",
            "Sao lưu 3 năm 1 lần"
          ],
          "ans": 0,
          "exp": "Đây là tiêu chuẩn bảo vệ dữ liệu hiện đại nhất hiện nay."
        },
        {
          "q": "Phân biệt nhanh **RPO** và **RTO**?",
          "opts": [
            "RPO là mức mất dữ liệu tối đa chấp nhận được (tần suất backup); RTO là thời gian khôi phục tối đa cho phép để dịch vụ chạy lại",
            "RTO là dung lượng ổ cứng; RPO là tốc độ mạng",
            "Hai khái niệm giống nhau",
            "Chỉ áp dụng cho máy in"
          ],
          "ans": 0,
          "exp": "RPO nhìn về quá khứ; RTO nhìn về thời gian phục hồi."
        },
        {
          "q": "Phương pháp nhanh nhất, không cần khởi động lại DC để cứu một OU vừa bị xóa nhầm (khi Forest đã cấu hình sẵn) là gì?",
          "opts": [
            "Khôi phục trực tiếp Online từ **Active Directory Recycle Bin**",
            "Cài lại toàn bộ Forest",
            "Dùng `format c:`",
            "Tắt DNS Server"
          ],
          "ans": 0,
          "exp": "AD Recycle Bin giữ nguyên vẹn SID và thành viên nhóm chỉ trong vài giây."
        },
        {
          "q": "Khi khôi phục 1 OU đã bị xóa đồng bộ sang mọi DC (trong trường hợp chưa bật AD Recycle Bin), ta phải thực hiện loại phục hồi nào trong DSRM?",
          "opts": [
            "**Authoritative Restore** (dùng `ntdsutil` tăng số phiên bản thuộc tính để ghi đè ngược sang các DC khác)",
            "Non-Authoritative Restore đơn thuần",
            "Quick Format",
            "DHCP Release"
          ],
          "ans": 0,
          "exp": "Nếu dùng Non-Authoritative, DC đối tác sẽ lại đồng bộ lệnh xóa sang xóa tiếp OU đó!"
        },
        {
          "q": "Trong thứ tự khôi phục sau thảm họa (DRP), dịch vụ nào phải được phục hồi trước File Server và Web IIS?",
          "opts": [
            "Hạ tầng Mạng/Firewall và **Domain Controller + DNS (Tier 0)**",
            "Máy trạm Windows 11",
            "Máy in mạng",
            "Hình nền Desktop"
          ],
          "ans": 0,
          "exp": "Mọi dịch vụ trong Domain đều phụ thuộc vào Mạng, AD DS và DNS."
        }
      ]
    }
  },
  {
    "id": 18,
    "title": "Chương 18. Giám sát và xử lý sự cố",
    "desc": "Event Viewer & nhật ký hệ thống, Performance Monitor & Resource Monitor, bộ công cụ CLI (Ping/Tracert/Ipconfig/Nslookup/Test-NetConnection) và xử lý sự cố mạng.",
    "lessons": [
      {
        "id": 69,
        "title": "Bài 69. Event Viewer và nhật ký hệ thống",
        "simId": "ws-sim-troubleshoot",
        "labModule": "troubleshoot",
        "objectives": [
          "Làm chủ công cụ **Event Viewer (`eventvwr.msc`)** và 4 nhóm nhật ký cốt lõi: **Application**, **Security**, **System** và **Applications and Services Logs** (DNS, DFS Replication, Directory Service, Microsoft-Windows-GroupPolicy).",
          "Phân biệt 5 cấp độ sự kiện (**Critical**, **Error**, **Warning**, **Information**, **Audit Success/Failure**) và biết cách tạo **Custom View** lọc nhanh theo Event ID và khung giờ.",
          "Truy vấn nhật ký sự kiện cực nhanh bằng PowerShell **`Get-WinEvent`** (hiện đại, thay thế `Get-EventLog` cũ!)."
        ],
        "coreTheory": [
          "**Event Viewer (`eventvwr.msc`)** chính là **\"hộp đen máy bay\"** của Windows Server: mọi lỗi dịch vụ bị dừng, ổ cứng sắp hỏng, xung đột IP, khóa tài khoản, lỗi đồng bộ AD hay sự cố khởi động lại bất ngờ đều để lại dấu vết rõ ràng kèm **Event ID, Nguồn (Source), Thời gian và Thông báo chi tiết**!",
          "Bốn kho nhật ký SysAdmin kiểm tra hàng ngày:\n• **System Log**: lỗi phần cứng/driver, dịch vụ dừng bất ngờ (Event ID `7031`/`7034`), tắt nguồn đột ngột (`41` Kernel-Power / `6008`), lỗi đĩa (`7` Bad Block).\n• **Application Log**: lỗi sập phần mềm, IIS, SQL Server, Backup.\n• **Security Log**: toàn bộ sự kiện xác thực và kiểm toán (`4624`, `4625`, `4720`, `4740`, `1102`).\n• **Applications and Services Logs**: nhật ký chuyên sâu từng vai trò như **Directory Service** (AD DS), **DNS Server**, **DFS Replication** và **GroupPolicy/Operational**!",
          "Trong PowerShell hiện đại (PowerShell 5.1 và 7+), luôn dùng **`Get-WinEvent`** (với tham số `-FilterHashtable` lọc ngay từ nhân hệ thống cực nhanh!) thay vì `Get-EventLog` cũ đã lỗi thời (vì `Get-EventLog` không đọc được kho *Applications and Services Logs*!)."
        ],
        "versionDiff": "Trên Windows Server 2019, 2022 và 2025, `Get-WinEvent -FilterHashtable` là tiêu chuẩn duy nhất đọc được toàn bộ các kênh nhật ký hiện đại (bao gồm cả Windows Defender, PowerShell Operational và GroupPolicy Operational).",
        "glossary": [
          {
            "en": "Event Viewer (eventvwr.msc)",
            "vi": "Công cụ xem và lọc toàn bộ nhật ký hoạt động, lỗi và bảo mật của Windows"
          },
          {
            "en": "Event ID",
            "vi": "Mã số định danh từng loại sự kiện cụ thể giúp tra cứu nguyên nhân chính xác trên Microsoft Learn"
          },
          {
            "en": "Custom View",
            "vi": "Bộ lọc lưu sẵn gom các lỗi Critical/Error từ nhiều kênh log khác nhau vào 1 màn hình"
          },
          {
            "en": "Get-WinEvent",
            "vi": "Cmdlet PowerShell hiện đại truy vấn nhanh mọi kênh nhật ký Windows"
          }
        ],
        "diagram": {
          "title": "Bản đồ 4 Kho Nhật ký Cốt lõi trong Event Viewer",
          "nodes": [
            "System Log (Dịch vụ, Driver, Đĩa, Kernel-Power 41)",
            "Security Log (4624, 4625, 4720, 4740, 1102)",
            "Application Log (Lỗi IIS, Ứng dụng, Backup)",
            "Services Logs (AD DS, DNS, GPO Operational)",
            "Truy vấn siêu tốc: Get-WinEvent -FilterHashtable"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Nhật ký hoạt động & PowerShell Lab (`Get-WinEvent`) & Troubleshooting Lab",
          "desc": "Đọc nhật ký lỗi giả lập trong từng tình huống sự cố để tìm ra chính xác Event ID và nguyên nhân gốc!"
        },
        "steps": [
          "Mở **PowerShell Lab** trong Windows Server Lab và chạy `Get-WinEvent` (hoặc `Get-WinEvent -LogName System`) để đọc các bản ghi sự kiện của hệ thống mô phỏng.",
          "Mở thẻ **Troubleshooting Lab**, chọn 1 tình huống bất kỳ và đọc phần **Nhật ký lỗi (Event Log)** trước khi sửa lỗi.",
          "Ghi nhớ mẹo lọc bằng `-FilterHashtable @{LogName=\"System\"; Level=1,2}` (Level 1 = Critical, Level 2 = Error, Level 3 = Warning)."
        ],
        "powershell": {
          "cmd": "Get-WinEvent -FilterHashtable @{LogName=\"System\"; Level=1,2} -MaxEvents 10 | Format-Table TimeCreated, Id, ProviderName, Message",
          "desc": "Lọc cực nhanh 10 sự kiện mức Critical (1) và Error (2) mới nhất trong System Log."
        },
        "realExample": "Máy chủ File Server tự khởi động lại lúc 03:15 sáng: quản trị viên mở Event Viewer lọc System Log quanh mốc 03:15 thấy **Event ID `41` (Kernel-Power)** kết hợp **Event ID `6008`** → xác định ngay là mất nguồn điện/lỗi UPS đột ngột chứ không phải Windows Update tự reboot!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Chạy `Get-WinEvent` trên PowerShell Lab để xem các sự kiện mới nhất và phân loại theo mức độ `Information / Warning / Error`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Tra cứu và lập bảng 8 Event ID kinh điển nhất cho quản trị viên Windows Server (gồm `41`, `6008`, `7034`, `4624`, `4625`, `4720`, `4740`, `1102`)."
        },
        "commonErrors": [
          {
            "err": "Bắt đầu sửa sự cố bằng cách \"đoán mò và khởi động lại máy chủ ngay lập tức\" mà chưa hề đọc Event Viewer!",
            "fix": "Khởi động lại có thể tạm giấu triệu chứng nhưng không chữa tận gốc nguyên nhân; luôn đọc **Event Viewer** đầu tiên!"
          },
          {
            "err": "Dùng `Get-WinEvent -LogName Security | Where-Object Id -eq 4625` kéo toàn bộ 1 triệu dòng log lên rồi mới lọc bằng `Where-Object` (chậm mất cả phút!).",
            "fix": "Áp dụng *Filter Left*: dùng **`Get-WinEvent -FilterHashtable @{LogName=\"Security\"; Id=4625}`** lọc ngay ở tầng nhân nhanh gấp 50 lần!"
          }
        ],
        "securityNotes": "Đừng để log nằm cô lập trên từng máy chủ — kết hợp **Windows Event Forwarding (WEF)** hoặc SIEM giúp phát hiện tương quan tấn công xuyên suốt nhiều máy chủ cùng lúc.",
        "quiz": [
          {
            "q": "Cmdlet PowerShell hiện đại nào nên dùng để truy vấn nhanh cả Windows Logs lẫn *Applications and Services Logs* (thay thế `Get-EventLog` cũ)?",
            "opts": [
              "**`Get-WinEvent`** (kèm `-FilterHashtable`)",
              "`Get-TextLog`",
              "`Read-EventOld`",
              "`Show-Errors`"
            ],
            "ans": 0,
            "exp": "`Get-EventLog` cũ thậm chí đã bị loại bỏ hoàn toàn trên PowerShell 7+."
          },
          {
            "q": "Trong tham số `-FilterHashtable @{LogName=\"System\"; Level=1,2}` của `Get-WinEvent`, hai con số `1` và `2` đại diện cho hai mức độ sự kiện nào?",
            "opts": [
              "**1 = Critical (Nghiêm trọng)** và **2 = Error (Lỗi)** (còn 3 = Warning, 4 = Information)",
              "1 = Information và 2 = Warning",
              "1 = Success và 2 = Failure",
              "1 = Low và 2 = High"
            ],
            "ans": 0,
            "exp": "Nhớ mã Level 1–4 giúp viết bộ lọc PowerShell siêu tốc."
          },
          {
            "q": "Khi một máy chủ Windows Server bất ngờ tắt phụp nguồn không qua quy trình Shutdown chuẩn (mất điện / lỗi nguồn / màn hình xanh BSOD), Event ID nào xuất hiện trong **System Log** khi máy bật lại?",
            "opts": [
              "**Event ID `41` (Kernel-Power)** và **`6008` (Unexpected Shutdown)**",
              "Event ID `4624`",
              "Event ID `80`",
              "Event ID `53`"
            ],
            "ans": 0,
            "exp": "Dấu hiệu nhận diện chính xác sự cố nguồn/phần cứng vs khởi động lại có chủ đích."
          },
          {
            "q": "Để điều tra chi tiết lý do một Group Policy không áp dụng được trên máy trạm Windows 11, kênh nhật ký chuyên sâu nào trong Event Viewer chứa thông tin đầy đủ nhất?",
            "opts": [
              "*Applications and Services Logs → Microsoft → Windows → **GroupPolicy → Operational***",
              "PrintService Log",
              "Media Player Log",
              "DNS Forwarder Log"
            ],
            "ans": 0,
            "exp": "Kênh `GroupPolicy/Operational` ghi chi tiết từng mili-giây của quá trình xử lý GPO."
          },
          {
            "q": "Trong 4 nhóm nhật ký chính của Event Viewer, lỗi một dịch vụ Windows (như `DNS` hoặc `W3SVC`) bị dừng bất ngờ (Event ID `7031/7034`) được ghi vào kho nào?",
            "opts": [
              "**System** Log",
              "Security Log",
              "Setup Log",
              "Forwarded Events"
            ],
            "ans": 0,
            "exp": "Mọi sự kiện của Service Control Manager và driver phần cứng đều nằm trong System Log."
          },
          {
            "q": "Vì sao nên dùng `Get-WinEvent -FilterHashtable @{LogName=\"Security\"; Id=4740}` thay vì `Get-WinEvent -LogName Security | Where-Object Id -eq 4740`?",
            "opts": [
              "`-FilterHashtable` đẩy điều kiện lọc xuống ngay tầng API đọc tệp `.evtx` (Filter Left) giúp chạy nhanh hơn hàng chục lần và không tốn RAM!",
              "Hai cách có tốc độ giống hệt nhau",
              "`Where-Object` không lọc được số",
              "`-FilterHashtable` xóa bớt log"
            ],
            "ans": 0,
            "exp": "Luôn ưu tiên `-FilterHashtable` hoặc `-FilterXPath` với các tệp log lớn."
          },
          {
            "q": "Công cụ **Custom View** trong Event Viewer dùng để làm gì?",
            "opts": [
              "Tạo và lưu sẵn một chế độ xem tùy chỉnh gom toàn bộ lỗi `Critical` và `Error` từ nhiều kho log khác nhau (System + Application + AD DS + DNS) vào chung một màn hình theo dõi!",
              "Xóa toàn bộ nhật ký",
              "Đổi màu giao diện Windows",
              "Tạo máy ảo mới"
            ],
            "ans": 0,
            "exp": "Tiết kiệm rất nhiều thời gian kiểm tra sức khỏe máy chủ mỗi sáng."
          },
          {
            "q": "Tệp nhật ký vật lý của Event Viewer trên Windows Server có phần mở rộng đuôi là gì?",
            "opts": [
              "**`.evtx`** (lưu mặc định tại `C:\\Windows\\System32\\winevt\\Logs`)",
              "`.docx`",
              "`.vhdx`",
              "`.xlsx`"
            ],
            "ans": 0,
            "exp": "Có thể xuất tệp `.evtx` gửi chuyên gia phân tích ngoại tuyến."
          },
          {
            "q": "Nếu trong System Log xuất hiện liên tiếp các lỗi `Disk` – Event ID **`7`** (*\"The device has a bad block\"*) hoặc Event ID **`51`**, cảnh báo đó báo hiệu điều gì?",
            "opts": [
              "Ổ cứng vật lý đang có dấu hiệu lỗi bề mặt/hỏng hóc nghiêm trọng — cần sao lưu khẩn cấp và thay ổ ngay lập tức!",
              "Mật khẩu sai",
              "DNS bị đầy Cache",
              "Hết dải IP DHCP"
            ],
            "ans": 0,
            "exp": "Bỏ qua cảnh báo Disk trong System Log rất dễ dẫn đến mất dữ liệu."
          },
          {
            "q": "Lệnh mở nhanh giao diện **Event Viewer** từ hộp thoại Run (`Win + R`) là gì?",
            "opts": [
              "`eventvwr.msc`",
              "`services.msc`",
              "`wf.msc`",
              "`gpmc.msc`"
            ],
            "ans": 0,
            "exp": "Ghi nhớ bộ lệnh `.msc` giúp quản trị viên thao tác cực kỳ chuyên nghiệp."
          }
        ],
        "summary": "Event Viewer và `Get-WinEvent -FilterHashtable` biến việc xử lý sự cố từ đoán mò thành phân tích bằng chứng khoa học chính xác đến từng giây."
      },
      {
        "id": 70,
        "title": "Bài 70. Performance Monitor và Resource Monitor",
        "simId": "ws-sim-troubleshoot",
        "labModule": "dashboard",
        "objectives": [
          "Phân biệt 3 công cụ giám sát hiệu năng tích hợp sẵn của Windows Server: **Task Manager** (nhanh tổng quan), **Resource Monitor (`resmon`)** (chi tiết thời gian thực từng tiến trình đang đọc tệp/cổng mạng nào) và **Performance Monitor (`perfmon`)** (thu thập dữ liệu dài hạn **Data Collector Sets** lập đường cơ sở Baseline!).",
          "Đọc hiểu 4 nhóm bộ đếm hiệu năng vàng (**Performance Counters**): CPU (`% Processor Time`, `Processor Queue Length`), RAM (`Available MBytes`, `Pages/sec`), Disk (`Avg. Disk sec/Read & Write`, `Current Disk Queue Length`) và Network (`Bytes Total/sec`).",
          "Hiểu tầm quan trọng của **Performance Baseline (Đường cơ sở hiệu năng)** để biết thế nào là \"bình thường\" vs \"quá tải\"."
        ],
        "coreTheory": [
          "Khi người dùng kêu *\"Hôm nay hệ thống File Server và Website chậm quá!\"*, bạn không thể nhìn bằng mắt thường mà phải đo bằng 3 kính hiển vi hiệu năng tích hợp trong Windows Server:\n1. **Task Manager (`Ctrl+Shift+Esc`)**: xem nhanh trong 5 giây tiến trình nào đang ăn 95% CPU hay RAM.\n2. **Resource Monitor (`resmon`)**: soi sâu **thời gian thực** xem đúng tiến trình nào đang ghi hàng trăm MB/s vào ĐÚNG đường dẫn tệp nào trên ổ `D:`, hoặc đang mở kết nối TCP tới IP/Cổng nào!\n3. **Performance Monitor (`perfmon`)**: ghi lại dữ liệu theo lịch dài hạn nhiều ngày bằng **Data Collector Sets** để xây dựng **Performance Baseline (Đường cơ sở hiệu năng bình thường)** và tạo cảnh báo tự động khi vượt ngưỡng!",
          "Bốn cặp chỉ số vàng giúp chẩn đoán chính xác \"nút cổ chai\" (**Bottleneck**):\n• **CPU**: `% Processor Time` duy trì > 85% kèm `Processor Queue Length > 2 × số nhân CPU` → nghẽn CPU.\n• **Memory (RAM)**: `Available MBytes` tụt quá thấp (< 10%) kèm `Pages/sec` tăng vọt liên tục → thiếu RAM trầm trọng (Paging nặng).\n• **Disk I/O**: `Avg. Disk sec/Read` hoặc `Write > 0.020s (20 ms)` kéo dài và `Avg. Disk Queue Length > 2` mỗi ổ đĩa → nghẽn lưu trữ.\n• **Network**: `Bytes Total/sec` tiệm cận 70–80% tốc độ băng thông card mạng (`Current Bandwidth`) → nghẽn mạng!"
        ],
        "versionDiff": "Trên Windows Server 2022/2025, ngoài `perfmon` và `resmon` truyền thống, **Windows Admin Center** cung cấp sẵn biểu đồ trực tiếp hiện đại rất dễ theo dõi từ trình duyệt — tương tự biểu đồ CPU/RAM/Disk/Network trực quan trên Dashboard NOC của Windows Server Lab!",
        "glossary": [
          {
            "en": "Performance Monitor (perfmon)",
            "vi": "Công cụ đo đạc hàng trăm bộ đếm hiệu năng và ghi lịch sử bằng Data Collector Sets"
          },
          {
            "en": "Resource Monitor (resmon)",
            "vi": "Công cụ soi chi tiết thời gian thực từng tệp đĩa và kết nối TCP mà tiến trình đang dùng"
          },
          {
            "en": "Performance Baseline",
            "vi": "Bộ số liệu đo khi hệ thống hoạt động bình thường dùng làm chuẩn so sánh khi có sự cố chậm"
          },
          {
            "en": "Data Collector Set",
            "vi": "Gói cấu hình thu thập định kỳ các bộ đếm hiệu năng, nhật ký và báo cáo chẩn đoán"
          }
        ],
        "diagram": {
          "title": "4 Bộ đếm Hiệu năng Vàng chẩn đoán Nút cổ chai (Bottleneck)",
          "nodes": [
            "CPU: % Processor Time (>85%) & Queue Length",
            "RAM: Available MBytes (<10%) & Pages/sec",
            "Disk: Avg. Disk sec/Transfer (>20ms) & Disk Queue",
            "Network: Bytes Total/sec vs Current Bandwidth",
            "So sánh với Performance Baseline → Xử lý đúng gốc!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Dashboard NOC (Biểu đồ CPU / RAM / Disk / Network)",
          "desc": "Quan sát trực quan 4 đồ thị tài nguyên thời gian thực giả lập trên Dashboard NOC và phát hiện máy chủ quá tải!"
        },
        "steps": [
          "Mở **Dashboard NOC** trong Windows Server Lab để theo dõi 4 chỉ số CPU, RAM, Disk và Network.",
          "Mở **Hyper-V** bật thêm máy ảo hoặc chạy tải mô phỏng để quan sát biểu đồ RAM & CPU tăng lên tương ứng.",
          "Chạy `Get-Process` trong PowerShell Lab để tìm tiến trình tiêu thụ CPU/RAM lớn nhất."
        ],
        "powershell": {
          "cmd": "Get-Counter -Counter \"\\Processor(_Total)\\% Processor Time\",\"\\Memory\\Available MBytes\" -SampleInterval 2 -MaxSamples 5",
          "desc": "Đọc trực tiếp bộ đếm hiệu năng CPU (%) và RAM trống (MB) mỗi 2 giây bằng PowerShell!"
        },
        "realExample": "File Server bị chậm đúng vào 09:00 sáng mỗi Thứ Hai: quản trị viên bật **Resource Monitor → thẻ Disk** phát hiện ngay phần mềm diệt virus đang lên lịch Full Scan quét hàng triệu tệp đúng lúc 09:00 sáng! Đổi lịch Full Scan sang 02:00 sáng lập tức đưa Disk Latency về dưới 2 ms!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Đọc và chỉ ra nút cổ chai từ số liệu đo: CPU 22%, Available RAM 400 MB / 16 GB, Pages/sec = 850, Disk Queue = 6, Network 5%."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Thiết kế một **Data Collector Set** (chọn 6 Performance Counters cụ thể cho 4 tài nguyên) để đo **Performance Baseline** trong 7 ngày cho máy chủ `FILE01`."
        },
        "commonErrors": [
          {
            "err": "Chỉ đo hiệu năng đúng 10 giây lúc nửa đêm không có người dùng rồi kết luận máy chủ \"dư tải\", không có **Performance Baseline** vào giờ cao điểm!",
            "fix": "Thu thập Baseline vào cả giờ thấp điểm lẫn giờ cao điểm (như 3 phòng máy cùng mở bài thực hành) để có dữ liệu so sánh chính xác."
          },
          {
            "err": "Nhầm lẫn giữa `Task Manager` và `Performance Monitor` — bật PerfMon ghi log 1 giây/lần suốt cả tháng lên ổ `C:` làm đầy ổ `C:`!",
            "fix": "Chọn chu kỳ lấy mẫu hợp lý (ví dụ 15–60 giây cho thu thập dài hạn) và lưu tệp `.blg` sang ổ dữ liệu riêng có giới hạn dung lượng."
          }
        ],
        "securityNotes": "Nếu biểu đồ CPU đột ngột vọt lên 100% liên tục vào lúc đêm khuya không có tác vụ lịch trình nào, hãy dùng Resource Monitor kiểm tra ngay tiến trình lạ — đó là dấu hiệu điển hình của mã độc đào tiền ảo (Cryptojacking)!",
        "quiz": [
          {
            "q": "Công cụ nào tích hợp sẵn trong Windows Server cho phép nhìn thấy ngay **đường dẫn tệp cụ thể** trên ổ đĩa mà từng tiến trình đang đọc/ghi mạnh nhất theo thời gian thực?",
            "opts": [
              "**Resource Monitor (`resmon`)**",
              "DNS Manager",
              "ADUC",
              "Notepad"
            ],
            "ans": 0,
            "exp": "Thẻ Disk và Network trong `resmon` soi cực chi tiết tới từng tệp và từng cổng TCP."
          },
          {
            "q": "Công cụ nào cho phép ghi lại hàng trăm bộ đếm hiệu năng tự động trong nhiều ngày thành tệp báo cáo (**Data Collector Sets**) để xây dựng đường cơ sở **Baseline**?",
            "opts": [
              "**Performance Monitor (`perfmon`)**",
              "Paint",
              "Calculator",
              "Disk Cleanup"
            ],
            "ans": 0,
            "exp": "PerfMon là chuẩn đo lường hiệu năng dài hạn của Windows Server."
          },
          {
            "q": "Một máy chủ có `CPU = 25%`, `Available RAM = 200 MB / 16 GB`, `Pages/sec` liên tục rất cao và ổ đĩa đọc/ghi dày đặc. Nút cổ chai gốc rễ nằm ở tài nguyên nào?",
            "opts": [
              "**Thiếu RAM** (gây hiện tượng Paging đẩy dữ liệu xuống tệp `pagefile.sys` làm kéo theo nghẽn cả ổ đĩa!)",
              "Nghẽn card mạng",
              "Thiếu CPU",
              "Hỏng màn hình"
            ],
            "ans": 0,
            "exp": "Nâng cấp thêm RAM vật lý sẽ giải quyết đồng thời cả tình trạng nghẽn RAM lẫn nghẽn Disk do Paging."
          },
          {
            "q": "Lệnh PowerShell tích hợp nào đọc trực tiếp các bộ đếm của Performance Monitor (như `\\% Processor Time`, `\\Memory\\Available MBytes`) từ dòng lệnh?",
            "opts": [
              "`Get-Counter`",
              "`Get-Speed`",
              "`Show-Perf`",
              "`Measure-RAM`"
            ],
            "ans": 0,
            "exp": "`Get-Counter` thậm chí hỗ trợ đọc từ xa qua `-ComputerName`!"
          },
          {
            "q": "Ý nghĩa của **Performance Baseline (Đường cơ sở hiệu năng)** trong quản trị hệ thống là gì?",
            "opts": [
              "Bộ số liệu hiệu năng đo được khi hệ thống vận hành bình thường, dùng làm mốc so sánh để phát hiện sớm bất thường và lập kế hoạch nâng cấp",
              "Đường kẻ trang trí trên đồ thị",
              "Tốc độ tối đa của quạt tản nhiệt",
              "Mật khẩu mặc định của máy chủ"
            ],
            "ans": 0,
            "exp": "Không có Baseline, bạn rất khó kết luận 60% CPU hiện tại là bình thường hay bất thường."
          },
          {
            "q": "Chỉ số **`Avg. Disk sec/Read`** và **`Avg. Disk sec/Write`** trong Performance Monitor đo lường đại lượng nào?",
            "opts": [
              "Độ trễ trung bình (Latency tính bằng giây) để hoàn thành 1 thao tác đọc/ghi đĩa (càng nhỏ càng tốt; trên SSD lý tưởng < 0.005s = 5 ms!)",
              "Dung lượng ổ đĩa còn trống tính bằng GB",
              "Số lần khởi động máy",
              "Nhiệt độ ổ đĩa"
            ],
            "ans": 0,
            "exp": "Độ trễ vượt trên 20–25 ms kéo dài là dấu hiệu lưu trữ đang quá tải."
          },
          {
            "q": "Nếu chỉ số **`% Processor Time`** luôn chạm `95–100%` kéo dài kèm **`Processor Queue Length`** lớn hơn gấp nhiều lần số nhân CPU, hệ thống đang gặp nút cổ chai ở đâu?",
            "opts": [
              "**CPU** (quá nhiều luồng đang xếp hàng chờ đến lượt CPU xử lý)",
              "Ổ đĩa cứng",
              "Card âm thanh",
              "Chuột máy tính"
            ],
            "ans": 0,
            "exp": "Cần tối ưu tiến trình ăn CPU hoặc bổ sung thêm vCPU/nâng cấp CPU."
          },
          {
            "q": "Biểu hiện CPU tăng vọt lên 99–100% đều đặn suốt đêm khuya (khi không có ai sử dụng và không có tác vụ Backup nào) là dấu hiệu đáng nghi của loại sự cố bảo mật nào?",
            "opts": [
              "Mã độc đào tiền ảo (**Cryptojacking**) hoặc tiến trình độc hại chạy ngầm",
              "Hết giấy máy in",
              "DHCP hết IP",
              "Chưa đặt hình nền"
            ],
            "ans": 0,
            "exp": "Luôn kiểm tra bằng Resource Monitor + Security Log khi thấy bất thường tài nguyên ngoài giờ."
          },
          {
            "q": "Lệnh gõ trong Run (`Win + R`) để mở nhanh **Resource Monitor** và **Performance Monitor** lần lượt là gì?",
            "opts": [
              "`resmon` và `perfmon`",
              "`wf.msc` và `dsa.msc`",
              "`inetmgr` và `virtmgmt.msc`",
              "`cmd` và `mstsc`"
            ],
            "ans": 0,
            "exp": "Hai lệnh ngắn cực dễ nhớ cho mọi quản trị viên Windows."
          },
          {
            "q": "Báo cáo tổng hợp chẩn đoán sức khỏe 60 giây tích hợp sẵn cực hay bên trong *Performance Monitor → Data Collector Sets → System* tên là gì?",
            "opts": [
              "**System Diagnostics** (tự kiểm tra CPU, RAM, Disk, Network, Driver và xuất báo cáo cảnh báo xanh/vàng/đỏ rõ ràng!)",
              "System Paint",
              "System Format",
              "System Delete"
            ],
            "ans": 0,
            "exp": "Chạy System Diagnostics trong 60 giây giúp đánh giá nhanh toàn diện tình trạng một máy chủ Windows Server."
          }
        ],
        "summary": "Kết hợp bộ ba Task Manager, Resource Monitor và Performance Monitor (cùng `Get-Counter`) giúp bạn nhìn thấu nguyên nhân gốc của mọi vấn đề hiệu năng thay vì nâng cấp phần cứng mù quáng."
      },
      {
        "id": 71,
        "title": "Bài 71. Ping, Tracert, Ipconfig, Nslookup và Test-NetConnection",
        "simId": "ws-sim-troubleshoot",
        "labModule": "powershell",
        "objectives": [
          "Sử dụng thuần thạo 5 công cụ dòng lệnh chẩn đoán mạng kinh điển nhất trên Windows Server & Windows 11: **`ipconfig`**, **`ping`**, **`tracert`**, **`nslookup`** và cmdlet PowerShell hiện đại **`Test-NetConnection`** (`tnc`)!",
          "Đọc hiểu chính xác từng dòng đầu ra (`TTL`, `Request timed out` vs `Destination host unreachable`, `Non-existent domain`, `TcpTestSucceeded: True/False`).",
          "Kết hợp chuỗi 5 lệnh theo đúng thứ tự logic để khoanh vùng mọi lỗi mạng trong dưới 60 giây!"
        ],
        "coreTheory": [
          "Trước khi mở bất kỳ phần mềm đắt tiền nào, 90% sự cố mạng Windows Server được chẩn đoán gọn gàng chỉ bằng **Bộ 5 công cụ CLI vàng**:\n1. **`ipconfig /all`**: kiểm tra IP, Subnet Mask, MAC, Default Gateway, DNS Server, DHCP Enabled & Lease (kèm `/release`, `/renew`, `/flushdns`).\n2. **`ping <đích>`** (ICMP Echo): kiểm tra thông mạch Tầng 3 và độ trễ (ms). Phân biệt hai thông báo lỗi cực quan trọng: **`Destination host unreachable`** (thường chưa tìm được tuyến đi hoặc không thấy MAC trong LAN/Gateway!) vs **`Request timed out`** (gói tin đi được nhưng máy đích tắt, Firewall chặn ICMP hoặc đứt đường về!).\n3. **`tracert <đích>`**: lần vết từng chặng Router (Hop) mà gói tin đi qua để chỉ rõ đứt mạch ở đúng Router nào!\n4. **`nslookup <tên_miền> [DNS_Server]`**: kiểm tra phân giải tên miền trực tiếp trên máy chủ DNS cụ thể (thấy rõ `NXDOMAIN / Non-existent domain` hay `DNS request timed out`).\n5. **`Test-NetConnection` (viết tắt `tnc`) — Vũ khí \"tất cả trong một\" của PowerShell**: vừa thay `ping`, vừa thay `tracert` (`-TraceRoute`), vừa kiểm tra chính xác **một cổng TCP cụ thể có mở hay bị Firewall chặn không** (`Test-NetConnection -ComputerName 192.168.10.14 -Port 443` → trả về **`TcpTestSucceeded : True / False`**)!",
          "Chuỗi kiểm tra 4 bước kinh điển (60 giây): (1) `ipconfig /all` → (2) `ping 127.0.0.1` & `ping <Gateway>` → (3) `nslookup <tên_miền>` → (4) `Test-NetConnection -ComputerName <đích> -Port <cổng dịch vụ>`!"
        ],
        "versionDiff": "`Test-NetConnection` (alias `tnc`) tích hợp sẵn trên Windows Server 2019, 2022, 2025 và Windows 11 — thay thế hoàn toàn nhu cầu phải cài thêm `Telnet Client` cũ chỉ để kiểm tra xem cổng TCP có mở hay không!",
        "glossary": [
          {
            "en": "ipconfig /all",
            "vi": "Hiển thị đầy đủ cấu hình TCP/IP, MAC, DHCP và DNS của mọi card mạng"
          },
          {
            "en": "ICMP Ping / Tracert",
            "vi": "Kiểm tra thông mạch Tầng 3 (Ping) và dò từng chặng Router (Tracert)"
          },
          {
            "en": "nslookup / Resolve-DnsName",
            "vi": "Kiểm tra truy vấn bản ghi DNS trực tiếp tới một DNS Server chỉ định"
          },
          {
            "en": "Test-NetConnection (tnc)",
            "vi": "Cmdlet PowerShell đa năng kiểm tra Ping, TraceRoute và trạng thái mở cổng TCP"
          }
        ],
        "diagram": {
          "title": "Chuỗi 4 bước chẩn đoán mạng 60 giây bằng Bộ 5 Lệnh Vàng",
          "nodes": [
            "1. ipconfig /all (Kiểm tra IP, APIPA?, Gateway, DNS)",
            "2. ping Gateway & IP Đích (Thông mạch Tầng 3?)",
            "3. tracert Đích (Đứt ở chặng Router nào?)",
            "4. nslookup TênMiền (Phân giải DNS đúng?)",
            "5. Test-NetConnection -Port X (Cổng dịch vụ mở?)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → PowerShell Lab (`ping`, `tracert`, `ipconfig`, `nslookup`, `Test-NetConnection`)",
          "desc": "Chạy thực tế cả 5 công cụ mạng ngay trên cửa sổ PowerShell Lab đối chiếu với trạng thái máy chủ & Firewall mô phỏng!"
        },
        "steps": [
          "Mở **PowerShell Lab** trong Windows Server Lab.",
          "Chạy lần lượt 5 lệnh trên hệ thống `school.example`: `ipconfig`, `ping 192.168.10.10`, `tracert 192.168.10.14`, `nslookup portal.school.example`, và `Test-NetConnection -ComputerName 192.168.10.14 -Port 443`.",
          "Thử tắt dịch vụ `W3SVC` (hoặc chặn cổng 443 trong Firewall) rồi chạy lại `Test-NetConnection -Port 443` để thấy kết quả đổi ngay sang `TcpTestSucceeded : False`!"
        ],
        "powershell": {
          "cmd": "Test-NetConnection -ComputerName 192.168.10.14 -Port 443; nslookup portal.school.example",
          "desc": "Kiểm tra cổng HTTPS 443 của máy chủ Web và xác minh phân giải DNS cho `portal.school.example`."
        },
        "realExample": "Học sinh báo không mở được `https://portal.school.example`: SysAdmin chạy `nslookup` ra đúng `192.168.10.14` (DNS OK!), chạy `ping 192.168.10.14` thông mạch (Mạng OK!), chạy `Test-NetConnection 192.168.10.14 -Port 443` trả về `False` → khoanh vùng chuẩn 100% lỗi nằm ở **Firewall chặn cổng 443 hoặc IIS/Website đang dừng**!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên PowerShell Lab, thực thi thành công đủ 5 lệnh: `ipconfig`, `ping`, `tracert`, `nslookup` và `Test-NetConnection`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab, dùng bộ 5 công cụ dòng lệnh trên PowerShell Lab để chẩn đoán và khắc phục 3 tình huống mạng liên tiếp."
        },
        "commonErrors": [
          {
            "err": "Thấy `ping` máy chủ Web báo `Request timed out` rồi vội kết luận \"máy chủ bị sập mạng\" (trong khi thực tế Firewall chỉ chặn gói ICMP Ping nhưng cổng HTTPS 443 vẫn mở bình thường!).",
            "fix": "Luôn kiểm tra trực tiếp cổng dịch vụ thực tế bằng **`Test-NetConnection -Port 443`** thay vì chỉ dựa duy nhất vào ICMP Ping!"
          },
          {
            "err": "Gõ `ipconfig` không có `/all` nên không nhìn thấy địa chỉ DNS Server, địa chỉ MAC và thông tin DHCP Server!",
            "fix": "Khi chẩn đoán sự cố luôn gõ đầy đủ **`ipconfig /all`** (hoặc `Get-NetIPConfiguration`)."
          }
        ],
        "securityNotes": "Trong môi trường Windows Server Lab của CodeHub, mọi lệnh `ping`, `tracert`, `nslookup` và `Test-NetConnection` chỉ chạy 100% trên sơ đồ mạng mô phỏng — tuyệt đối không quét IP hay cổng mạng thật ngoài đời!",
        "quiz": [
          {
            "q": "Lệnh PowerShell hiện đại nào vừa kiểm tra thông mạch mạng vừa kiểm tra chính xác một **cổng TCP cụ thể** (ví dụ cổng 445 hoặc 443) có mở hay bị Firewall chặn không?",
            "opts": [
              "**`Test-NetConnection -ComputerName <IP> -Port <Cổng>`** (viết tắt `tnc`)",
              "`ping -port 443`",
              "`ipconfig /port`",
              "`nslookup -tcp`"
            ],
            "ans": 0,
            "exp": "Trả về thuộc tính `TcpTestSucceeded : True / False` cực kỳ rõ ràng!"
          },
          {
            "q": "Nếu bạn chạy `ping 192.168.10.14` thành công (1 ms), nhưng mở trình duyệt gõ `http://portal.school.example` báo không tìm thấy địa chỉ, công cụ dòng lệnh nào cần chạy NGAY tiếp theo để kiểm tra?",
            "opts": [
              "**`nslookup portal.school.example`** (hoặc `Resolve-DnsName`)",
              "`format c:`",
              "`diskpart`",
              "`chkdsk`"
            ],
            "ans": 0,
            "exp": "Ping IP được mà gọi tên miền không được là dấu hiệu kinh điển của lỗi DNS."
          },
          {
            "q": "Trong lệnh `ipconfig`, tùy chọn nào hiển thị ĐẦY ĐỦ địa chỉ MAC (Physical Address), DNS Server, DHCP Server và thời gian Lease?",
            "opts": [
              "**`ipconfig /all`**",
              "`ipconfig /flushdns`",
              "`ipconfig /release`",
              "`ipconfig` không tham số"
            ],
            "ans": 0,
            "exp": "`ipconfig` trần chỉ hiện IP, Subnet Mask và Gateway."
          },
          {
            "q": "Nếu một máy chủ bật tường lửa chặn riêng giao thức **ICMP**, chuyện gì xảy ra khi bạn chạy `ping` tới máy chủ đó dù dịch vụ Web HTTPS của nó vẫn đang hoạt động hoàn hảo?",
            "opts": [
              "`ping` báo `Request timed out`, nhưng `Test-NetConnection -Port 443` vẫn báo `TcpTestSucceeded : True`!",
              "Cả Website lẫn Ping đều chết",
              "Ping vẫn trả về 1 ms",
              "Máy chủ tự khởi động lại"
            ],
            "ans": 0,
            "exp": "Đừng bao giờ kết luận máy chủ chết chỉ dựa vào mỗi 1 lệnh `ping`!"
          },
          {
            "q": "Công cụ dòng lệnh **`tracert`** (hoặc `Test-NetConnection -TraceRoute`) sử dụng trường nào trong gói tin IP để phát hiện từng chặng Router trên đường đi?",
            "opts": [
              "Trường **TTL (Time To Live)** tăng dần từ 1, 2, 3... để từng Router trả về thông báo ICMP Time Exceeded",
              "Địa chỉ MAC",
              "Cổng TCP 80",
              "Tên tài khoản User"
            ],
            "ans": 0,
            "exp": "Giúp nhìn rõ gói tin bị đứt hoặc tăng độ trễ đột biến ở đúng chặng Router số mấy."
          },
          {
            "q": "Khi chạy `ping 127.0.0.1` trên máy trạm Windows 11, bạn đang kiểm tra thành phần nào?",
            "opts": [
              "Kiểm tra ngăn xếp giao thức **TCP/IP cục bộ** của chính máy tính đó có hoạt động bình thường không",
              "Kiểm tra kết nối tới Router nhà mạng",
              "Kiểm tra DNS Server",
              "Kiểm tra Internet quốc tế"
            ],
            "ans": 0,
            "exp": "`127.0.0.1` là địa chỉ Loopback nội bộ."
          },
          {
            "q": "Phản hồi **`Non-existent domain` (NXDOMAIN)** khi chạy `nslookup test.school.example 192.168.10.10` cho biết điều gì?",
            "opts": [
              "Máy chủ DNS `192.168.10.10` vẫn hoạt động và trả lời bình thường, nhưng **không có bản ghi nào tên `test.school.example`** trong vùng DNS của nó!",
              "Máy chủ DNS đã tắt nguồn",
              "Cáp mạng bị đứt",
              "Card mạng hỏng"
            ],
            "ans": 0,
            "exp": "Rất khác với `DNS request timed out` (máy chủ DNS không phản hồi hoặc Firewall chặn cổng 53)!"
          },
          {
            "q": "Để kiểm tra xem bản ghi `MX` (máy chủ Email) của một tên miền bằng `nslookup`, ta viết thế nào?",
            "opts": [
              "`nslookup -type=MX school.example`",
              "`nslookup /email school.example`",
              "`ping -mx school.example`",
              "`tracert -mx school.example`"
            ],
            "ans": 0,
            "exp": "Tham số `-type=` (hoặc `-q=`) kiểm tra được mọi loại bản ghi `A`, `AAAA`, `CNAME`, `MX`, `PTR`, `SRV`, `TXT`."
          },
          {
            "q": "Khi một máy trạm chạy `ping 192.168.20.99` (trong cùng LAN) và nhận thông báo **`Reply from 192.168.20.15: Destination host unreachable`** (từ chính IP của máy mình), thông báo đó thường có nghĩa là gì?",
            "opts": [
              "Máy trạm đã gửi gói ARP hỏi nhưng không nhận được phản hồi MAC nào trong mạng LAN (máy đích tắt nguồn, sai Subnet hoặc chưa cắm mạng)",
              "Kết nối thành công tốc độ cao",
              "DNS bị lỗi",
              "DHCP hết hạn"
            ],
            "ans": 0,
            "exp": "Phân biệt `Destination host unreachable` với `Request timed out` giúp chẩn đoán mạng nhanh hơn rất nhiều."
          },
          {
            "q": "Tên viết tắt (Alias) cực ngắn của cmdlet `Test-NetConnection` trong PowerShell là gì?",
            "opts": [
              "**`tnc`** (ví dụ `tnc 192.168.10.10 -Port 53`)",
              "`ping2`",
              "`nettest`",
              "`checkip`"
            ],
            "ans": 0,
            "exp": "Gõ `tnc` siêu nhanh khi xử lý sự cố khẩn cấp!"
          }
        ],
        "summary": "Thành thạo bộ 5 lệnh `ipconfig`, `ping`, `tracert`, `nslookup` và `Test-NetConnection` giúp bạn khoanh vùng mọi lỗi từ lớp vật lý, định tuyến, DNS đến Firewall/dịch vụ chỉ trong chưa đầy 1 phút."
      },
      {
        "id": 72,
        "title": "Bài 72. Phân tích và xử lý sự cố hệ thống mạng",
        "simId": "ws-sim-troubleshoot",
        "labModule": "troubleshoot",
        "objectives": [
          "Áp dụng quy trình **Xử lý sự cố khoa học 6 bước (Systematic Troubleshooting Methodology)**: (1) Thu thập triệu chứng & Phạm vi; (2) Khoanh vùng tầng OSI & Kiểm tra thay đổi gần nhất; (3) Đưa ra giả thuyết nguyên nhân gốc; (4) Kiểm chứng giả thuyết; (5) Khắc phục & Xác minh toàn diện; (6) Ghi tài liệu phòng ngừa tái diễn.",
          "Kết nối thành thạo giữa **triệu chứng người dùng báo** với **nguyên nhân kỹ thuật** trên toàn bộ hệ thống (DHCP, DNS, Gateway, AD, GPO, File Server, IIS, Firewall, Hyper-V, Storage).",
          "Thực hành trực tiếp trên **Troubleshooting Lab (30 tình huống thực tế)** của Windows Server Lab!"
        ],
        "coreTheory": [
          "Khi cả phòng máy báo mất mạng hoặc không đăng nhập được, kỹ thuật viên thiếu kinh nghiệm sẽ hoảng loạn bấm sửa lung tung nhiều thứ cùng lúc khiến lỗi chồng lỗi! Chuyên gia hệ thống luôn giữ cái đầu lạnh và đi theo **Quy trình 6 bước khoa học**:\n1. **Xác định phạm vi sự cố (Scope)**: Chỉ **1 người/1 máy** bị (→ lỗi cục bộ máy trạm/tài khoản), **cả 1 phòng/1 VLAN** bị (→ Switch/Gateway/DHCP Scope/GPO OU), hay **toàn trường** bị (→ Domain Controller, DNS, Core Router, Firewall biên)?\n2. **Hỏi câu hỏi vàng: *\"Có gì vừa mới thay đổi không?\"*** (vừa cài bản vá, vừa thêm quy tắc Firewall, vừa sửa GPO hay vừa cắm thêm thiết bị mạng mới?).\n3. **Đọc bằng chứng thực tế**: Event Viewer, `ipconfig /all`, `nslookup`, `Test-NetConnection`, `gpresult /r`, `Get-Service`.\n4. **Khoanh vùng & Kiểm chứng từng giả thuyết độc lập** (chỉ đổi 1 thứ mỗi lần!).\n5. **Áp dụng sửa lỗi & Xác minh lại từ phía người dùng** (End-to-End Verification).\n6. **Ghi lại Nguyên nhân gốc (Root Cause Analysis – RCA)** vào sổ tri thức (Knowledge Base) để lần sau xử lý trong 30 giây hoặc sửa tận gốc tránh tái diễn!",
          "Mọi tình huống trong **Troubleshooting Lab (30 kịch bản)** của Windows Server Lab đều mô phỏng trung thực quy trình này: đọc triệu chứng → soi Event Log & chạy lệnh chẩn đoán → trực tiếp sửa cấu hình trên Lab → bấm kiểm tra xác minh hệ thống hoạt động lại bình thường!"
        ],
        "versionDiff": "Phương pháp luận 6 bước và tư duy khoanh vùng theo phạm vi (1 user / 1 subnet / toàn mạng) là kỹ năng bất biến xuyên suốt mọi thế hệ Windows Server và hạ tầng Cloud.",
        "glossary": [
          {
            "en": "Root Cause Analysis (RCA)",
            "vi": "Phân tích tìm nguyên nhân gốc rễ để xử lý dứt điểm tránh tái phát"
          },
          {
            "en": "Divide and Conquer",
            "vi": "Chiến lược chia đôi bài toán (ví dụ bắt đầu kiểm tra từ Tầng 3 `ping`) để thu hẹp nhanh lỗi"
          },
          {
            "en": "Scope Isolation",
            "vi": "Khoanh vùng phạm vi ảnh hưởng (1 máy vs 1 phòng vs toàn tổ chức)"
          },
          {
            "en": "Knowledge Base (KB)",
            "vi": "Kho tri thức lưu trữ các sự cố đã xử lý và cách khắc phục chuẩn của đội IT"
          }
        ],
        "diagram": {
          "title": "Quy trình Xử lý Sự cố Hệ thống Khoa học 6 Bước",
          "nodes": [
            "1. Xác định Phạm vi (1 PC / 1 VLAN / Toàn mạng)",
            "2. Kiểm tra Thay đổi gần nhất & Đọc Event Log",
            "3. Khoanh vùng (CLI: ipconfig/ping/nslookup/tnc)",
            "4. Đặt & Kiểm chứng từng giả thuyết độc lập",
            "5. Khắc phục + Kiểm tra lại + Ghi tài liệu RCA!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Troubleshooting Lab (30 Tình huống Thực tế)",
          "desc": "Mở bất kỳ tình huống nào trong 30 bài tập sự cố, nạp trạng thái lỗi vào Lab, tự tay chẩn đoán sửa lỗi và bấm Chấm tự động!"
        },
        "steps": [
          "Mở thẻ **Troubleshooting Lab** trong Windows Server Lab.",
          "Chọn 3 tình huống tiêu biểu: (1) Máy trạm không nhận được IP; (2) Tài khoản người dùng bị khóa; (3) Website IIS ngừng hoạt động — tự tay tìm và sửa cấu hình rồi bấm **Kiểm tra khắc phục**!",
          "Đọc kỹ phần giải thích nguyên nhân gốc (RCA) sau mỗi tình huống đạt."
        ],
        "powershell": {
          "cmd": "Get-Service | Where-Object Status -eq \"Stopped\"; Get-WinEvent -LogName System -MaxEvents 5; Test-NetConnection -ComputerName 192.168.10.10 -Port 53",
          "desc": "Bộ 3 lệnh kiểm tra nhanh khi tiếp nhận sự cố: dịch vụ bị dừng, lỗi hệ thống mới nhất và kết nối cổng DNS 53."
        },
        "realExample": "Cả 40 máy Phòng máy 02 không vào được Internet nhưng vẫn vào được File Server nội bộ (`192.168.10.13`), còn Phòng máy 01 và 03 vẫn vào Internet bình thường → khoanh vùng ngay trong 10 giây: DNS và Internet biên vẫn tốt, lỗi chắc chắn nằm ở **quy tắc Firewall hoặc GPO / Proxy áp riêng cho VLAN/OU `PhongMay02`**!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Hoàn thành tối thiểu 5 tình huống đầu tiên trong **Troubleshooting Lab (30 tình huống)** của Windows Server Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Hoàn thành 5 tình huống nâng cao trong **Troubleshooting Lab** (lỗi GPO, lỗi quyền NTFS/Share, lỗi Firewall, lỗi IIS Binding, lỗi Hyper-V Switch)."
        },
        "commonErrors": [
          {
            "err": "Thay đổi đồng thời 4 cấu hình cùng một lúc (vừa sửa DNS, vừa tắt Firewall, vừa đổi IP, vừa xóa GPO) nên khi chạy được cũng không biết cái nào là nguyên nhân gốc và để lại lỗ hổng bảo mật!",
            "fix": "Quy tắc vàng: **Thay đổi từng thứ MỘT**, kiểm tra kết quả sau mỗi bước, và hoàn trả lại những thay đổi thử nghiệm không liên quan!"
          },
          {
            "err": "Quên kiểm tra lại ở phía người dùng sau khi sửa xong phía máy chủ.",
            "fix": "Luôn xác nhận đầu cuối (End-to-End) và ghi nhận RCA trước khi đóng phiếu sự cố."
          }
        ],
        "securityNotes": "Luôn giữ cảnh giác: một số sự cố tưởng như trục trặc kỹ thuật thông thường (dịch vụ tắt hàng loạt, khóa tài khoản diện rộng, đĩa đầy bất thường, log bị xóa) thực chất có thể là **dấu hiệu đang bị tấn công mạng**!",
        "quiz": [
          {
            "q": "Khi tiếp nhận báo cáo *\"Không truy cập được File Server\"*, câu hỏi ĐẦU TIÊN thông minh nhất giúp thu hẹp nhanh 80% không gian tìm lỗi là gì?",
            "opts": [
              "**Xác định phạm vi ảnh hưởng**: Chỉ riêng 1 người/1 máy bị, cả 1 phòng bị hay toàn bộ tổ chức bị?",
              "Hỏi người dùng thích màu gì",
              "Cài lại Windows Server ngay lập tức",
              "Tắt cầu dao phòng máy chủ"
            ],
            "ans": 0,
            "exp": "1 máy bị → kiểm tra cục bộ; cả phòng bị → kiểm tra Switch/VLAN/OU; toàn trường bị → kiểm tra File Server/DC/DNS!"
          },
          {
            "q": "Tại sao trong quá trình xử lý sự cố, nguyên tắc vàng là **CHỈ thay đổi từng thông số một** rồi kiểm thử trước khi thử thay đổi tiếp theo?",
            "opts": [
              "Để xác định chính xác nguyên nhân gốc (Root Cause), dễ hoàn tác nếu sai và tránh vô tình tạo thêm lỗi mới chồng chéo",
              "Vì Windows chỉ cho sửa 1 lần/ngày",
              "Để kéo dài thời gian xử lý",
              "Vì chuột chỉ bấm được 1 lần"
            ],
            "ans": 0,
            "exp": "Thay đổi nhiều thứ cùng lúc là thói quen tai hại nhất khi gỡ lỗi hệ thống."
          },
          {
            "q": "Triệu chứng: Cả 3 phòng máy đều đăng nhập Domain được, truy cập `\\\\FILE01\\TaiLieu` được, nhưng **KHÔNG mở được bất kỳ trang web Internet nào** (trong khi vẫn ping được `1.1.1.1`!). Nguyên nhân khả dĩ nhất là gì?",
            "opts": [
              "Lỗi **DNS Forwarder** trên máy chủ DNS nội bộ `DC01` (hoặc Firewall chặn truy vấn DNS ra ngoài cổng 53)",
              "Hỏng dây cáp của 120 máy trạm",
              "Hỏng dịch vụ DHCP",
              "Hỏng ổ cứng File Server"
            ],
            "ans": 0,
            "exp": "Ping IP ngoài `1.1.1.1` được → mạng & định tuyến Internet thông; chỉ lỗi phân giải tên miền ngoài → kiểm tra ngay DNS Forwarder!"
          },
          {
            "q": "Triệu chứng: Duy nhất **1 người dùng** báo không lưu được tệp vào thư mục chia sẻ `GiaoAn` trong khi 20 đồng nghiệp khác cùng nhóm vẫn lưu bình thường. Bạn nên kiểm tra gì trước tiên?",
            "opts": [
              "Quyền **Explicit Deny** gán riêng cho tài khoản đó, **Hạn ngạch Disk Quota** cá nhân của họ đã đầy, hoặc họ quên đăng xuất/đăng nhập lại sau khi mới được thêm vào nhóm!",
              "Cài lại toàn bộ File Server",
              "Đổi địa chỉ IP của Router",
              "Tắt Active Directory"
            ],
            "ans": 0,
            "exp": "Sự cố chỉ xảy ra với 1 cá nhân luôn tập trung kiểm tra tài khoản/quyền/quota riêng của cá nhân đó."
          },
          {
            "q": "Chiến lược xử lý sự cố **\"Divide and Conquer\" (Chia để trị)** trên mô hình OSI thường bắt đầu kiểm tra từ tầng nào trước?",
            "opts": [
              "Từ tầng giữa (**Tầng 3 Network** bằng lệnh `ping`): nếu `ping` thông lập tức loại bỏ toàn bộ tầng 1–3 và tập trung tìm lên tầng 4–7; nếu `ping` rớt thì tìm xuống tầng 1–3!",
              "Bắt đầu từ việc thay bàn phím",
              "Luôn bắt đầu bằng cài lại Windows",
              "Chỉ kiểm tra Tầng 6"
            ],
            "ans": 0,
            "exp": "Chia đôi không gian tìm kiếm giúp rút ngắn một nửa thời gian chẩn đoán."
          },
          {
            "q": "Tài liệu **RCA (Root Cause Analysis)** viết sau khi khắc phục xong một sự cố lớn có giá trị gì?",
            "opts": [
              "Ghi nhận nguyên nhân gốc rễ, quá trình xử lý và **hành động khắc phục lâu dài** để sự cố tương tự không bao giờ lặp lại trong tương lai",
              "Để đổ lỗi cho người dùng",
              "Để tăng dung lượng ổ cứng",
              "Không có giá trị thực tế"
            ],
            "ans": 0,
            "exp": "Học từ sự cố giúp hệ thống ngày càng bền vững hơn."
          },
          {
            "q": "Triệu chứng: Một máy trạm Windows 11 vừa mới đổi mật khẩu quản trị, sau đó bị khóa tài khoản lặp lại đúng mỗi 15 phút dù người dùng không gõ sai gì cả! Công cụ nào giúp tìm ra đúng thiết bị/dịch vụ đang lưu mật khẩu cũ gây khóa?",
            "opts": [
              "Xem **Event ID `4740`** trong Security Log trên PDC Emulator (kiểm tra trường `Caller Computer Name`) để tìm máy tính/điện thoại/ổ đĩa mạng cũ đang lưu mật khẩu cũ!",
              "Cài lại DNS",
              "Đổi dây cáp mạng",
              "Tăng RAM cho DC01"
            ],
            "ans": 0,
            "exp": "Đây là một trong những tình huống xử lý sự cố AD thực tế kinh điển nhất ngoài đời!"
          },
          {
            "q": "Khi nhận thấy đồng loạt nhiều máy chủ có dấu hiệu dịch vụ Backup bị dừng, Security Log bị xóa (Event ID `1102`) và CPU tăng vọt 100%, bạn phải xử lý theo kịch bản nào?",
            "opts": [
              "Kích hoạt ngay **Quy trình Ứng phó Sự cố An ninh mạng (Incident Response)** — cô lập mạng khẩn cấp vì đây là dấu hiệu rõ rệt của tấn công xâm nhập/Ransomware!",
              "Chỉ khởi động lại dịch vụ rồi đi ngủ",
              "Tắt Windows Defender cho đỡ tốn CPU",
              "Gửi mật khẩu Admin vào nhóm chat"
            ],
            "ans": 0,
            "exp": "Phân biệt sự cố kỹ thuật thường với sự cố tấn công an ninh mạng là kỹ năng sống còn."
          },
          {
            "q": "Bước cuối cùng không thể bỏ qua sau khi bạn đã sửa xong cấu hình trên máy chủ trong quy trình 6 bước là gì?",
            "opts": [
              "**Xác minh đầu cuối (End-to-End Verification)** từ phía người dùng và **ghi chép tài liệu (Documentation / RCA)**",
              "Tắt máy chủ luôn",
              "Xóa sạch Event Log",
              "Không cần kiểm tra lại"
            ],
            "ans": 0,
            "exp": "Đảm bảo lỗi đã thực sự được giải quyết hoàn toàn và có thể lặp lại cách sửa nếu cần."
          },
          {
            "q": "Điểm mạnh của **Troubleshooting Lab** trên Windows Server Lab CodeHub so với việc chỉ đọc lý thuyết là gì?",
            "opts": [
              "Tải trực tiếp cấu hình lỗi và nhật ký thật vào môi trường mô phỏng để học sinh tự dùng PowerShell/GUI chẩn đoán, sửa cấu hình và được **Chấm tự động theo trạng thái thực tế sau khi sửa**!",
              "Chỉ hiện sẵn đáp án để đọc thuộc lòng",
              "Chạy sửa trực tiếp mạng thật ở nhà học sinh",
              "Cần API AI trả phí"
            ],
            "ans": 0,
            "exp": "Thực hành tự chẩn đoán và tự sửa tạo nên phản xạ nghề nghiệp thực thụ."
          }
        ],
        "summary": "Tư duy khoanh vùng theo phạm vi, đọc bằng chứng từ Event Viewer & bộ 5 lệnh CLI, kiểm chứng từng giả thuyết độc lập và ghi tài liệu RCA biến bạn thành bậc thầy xử lý sự cố hệ thống."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 18 – Giám sát và Xử lý sự cố",
      "questions": [
        {
          "q": "Cmdlet PowerShell hiện đại dùng để lọc nhanh sự kiện trong Event Viewer bằng `-FilterHashtable` là gì?",
          "opts": [
            "`Get-WinEvent`",
            "`Get-EventOld`",
            "`Read-LogFile`",
            "`Show-Events`"
          ],
          "ans": 0,
          "exp": "`Get-WinEvent` hỗ trợ mọi kênh log hiện đại và lọc siêu nhanh."
        },
        {
          "q": "Công cụ nào cho thấy chi tiết theo thời gian thực tiến trình nào đang đọc/ghi mạnh nhất vào đúng tệp tin nào trên ổ đĩa?",
          "opts": [
            "Resource Monitor (`resmon`)",
            "DNS Manager",
            "ADUC",
            "DHCP Manager"
          ],
          "ans": 0,
          "exp": "Rất hữu ích khi máy chủ bị nghẽn Disk I/O bất ngờ."
        },
        {
          "q": "Lệnh PowerShell nào kiểm tra chính xác cổng TCP `445` trên máy chủ `FILE01` có mở hay bị Firewall chặn không?",
          "opts": [
            "`Test-NetConnection -ComputerName FILE01 -Port 445`",
            "`ping -port 445 FILE01`",
            "`ipconfig /445`",
            "`tracert /445`"
          ],
          "ans": 0,
          "exp": "Trả về `TcpTestSucceeded : True/False`."
        },
        {
          "q": "Nếu máy trạm ping được IP `192.168.10.14` nhưng không mở được tên miền `portal.school.example`, cần kiểm tra dịch vụ nào đầu tiên?",
          "opts": [
            "**DNS** (bằng `nslookup portal.school.example` và `ipconfig /all`)",
            "Ổ đĩa RAID",
            "Hyper-V Switch",
            "Chuột máy tính"
          ],
          "ans": 0,
          "exp": "Thông IP nhưng không giải được tên là lỗi DNS."
        },
        {
          "q": "Bước ĐẦU TIÊN khi tiếp nhận bất kỳ sự cố mạng nào theo quy trình 6 bước là gì?",
          "opts": [
            "Thu thập triệu chứng và **xác định phạm vi ảnh hưởng** (1 máy, 1 phòng hay toàn trường)",
            "Cài lại Windows Server ngay",
            "Tắt hết tường lửa",
            "Sửa cùng lúc 5 cấu hình"
          ],
          "ans": 0,
          "exp": "Khoanh vùng phạm vi đúng tiết kiệm 80% thời gian xử lý sự cố."
        }
      ]
    }
  },
  {
    "id": 19,
    "title": "Chương 19. Quản trị hệ thống nâng cao",
    "desc": "AD Replication & 5 FSMO Roles, Domain Trust & đa Domain, Failover Clustering (HA) và quản trị hệ thống lai Hybrid Cloud (Azure Arc & Microsoft Entra ID).",
    "lessons": [
      {
        "id": 73,
        "title": "Bài 73. Active Directory Replication và FSMO Roles",
        "simId": "ws-sim-enterprise",
        "labModule": "ad",
        "objectives": [
          "Hiểu cơ chế đồng bộ đa chủ **Multi-Master Replication** giữa các Domain Controller (qua số chuỗi cập nhật **USN** và thuật toán **KCC** tự tạo sơ đồ đồng bộ trong cùng Site vs giữa các Site).",
          "Thuộc lòng và phân biệt chính xác **5 vai trò đặc biệt FSMO (Flexible Single Master Operations)**: **2 vai trò cấp Forest** (`Schema Master`, `Domain Naming Master`) và **3 vai trò cấp Domain** (`PDC Emulator`, `RID Master`, `Infrastructure Master`)!",
          "Phân biệt **Transfer FSMO** (chuyển êm ái khi DC cũ còn sống) và **Seize FSMO** (cưỡng chế giành lại khi DC cũ hỏng vĩnh viễn — lưu ý DC cũ đã bị Seize KHÔNG BAO GIỜ được cắm lại mạng!)."
        ],
        "coreTheory": [
          "Active Directory vận hành theo mô hình **Multi-Master Replication**: bạn có thể tạo User hay đổi mật khẩu trên bất kỳ Domain Controller ghi được nào (`DC01` hay `DC02`), và hệ thống tự động đồng bộ các thay đổi (dựa trên **USN – Update Sequence Number**) sang mọi DC khác! Trong cùng một **AD Site** (mạng LAN nhanh), đồng bộ diễn ra gần như tức thì (**15 giây**); giữa các **Site khác nhau** qua WAN, đồng bộ được nén và chạy theo lịch (mặc định **180 phút**, có thể rút xuống 15 phút).",
          "Tuy nhiên, có đúng **5 tác vụ đặc biệt** nếu để 2 DC làm đồng thời sẽ gây xung đột nghiêm trọng nên Microsoft giao độc quyền cho 1 DC tại một thời điểm — gọi là **5 FSMO Roles**:\n• **2 vai trò cấp Forest (chỉ có 1 trong toàn Forest)**:\n  1. **Schema Master**: kiểm soát duy nhất việc sửa đổi lược đồ AD Schema.\n  2. **Domain Naming Master**: kiểm soát việc thêm hoặc xóa Domain khỏi Forest.\n• **3 vai trò cấp Domain (mỗi Domain có 1 bộ riêng)**:\n  3. **PDC Emulator** *(bận rộn nhất!)*: xử lý thay đổi mật khẩu khẩn cấp, khóa tài khoản (Lockout), chỉnh sửa GPO mặc định và là nguồn **đồng bộ thời gian chuẩn (NTP)** của toàn Domain!\n  4. **RID Master**: cấp phát các khối mã **RID Pool** (mỗi khối 500 số) cho từng DC để tạo mã SID duy nhất không bao giờ trùng nhau!\n  5. **Infrastructure Master**: cập nhật tham chiếu đối tượng xuyên Domain (lưu ý trong môi trường đa Domain không nên đặt chung với Global Catalog, trừ khi TẤT CẢ DC đều là Global Catalog!).",
          "Kiểm tra nhanh tình trạng đồng bộ AD bằng `repadmin /replsummary` và xem ai đang giữ 5 vai trò FSMO bằng `netdom query fsmo`!"
        ],
        "versionDiff": "Các vai trò 5 FSMO Roles, `repadmin`, `dcdiag` và lệnh PowerShell `Move-ADDirectoryServerOperationMasterRole` đồng nhất hoàn toàn trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "FSMO Roles (5 Roles)",
            "vi": "5 vai trò chủ duy nhất (2 cấp Forest + 3 cấp Domain) xử lý các tác vụ không thể Multi-Master"
          },
          {
            "en": "PDC Emulator",
            "vi": "Vai trò FSMO bận rộn nhất: đồng bộ thời gian NTP, xử lý đổi/khóa mật khẩu và sửa GPO"
          },
          {
            "en": "Transfer vs Seize FSMO",
            "vi": "Chuyển vai trò êm ái khi DC cũ còn sống vs Cưỡng chế giành quyền khi DC cũ chết hẳn"
          },
          {
            "en": "repadmin / dcdiag",
            "vi": "Hai công cụ dòng lệnh chuyên sâu kiểm tra sức khỏe đồng bộ Replication và chẩn đoán DC"
          }
        ],
        "diagram": {
          "title": "5 Vai trò FSMO Roles & Cơ chế AD Replication",
          "nodes": [
            "Forest-Wide (2): Schema Master & Domain Naming Master",
            "Domain-Wide (3): PDC Emulator (NTP/Password/GPO)",
            "Domain-Wide: RID Master (Cấp khối SID 500)",
            "Domain-Wide: Infrastructure Master",
            "Kiểm tra sức khỏe: repadmin /replsummary & dcdiag"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory & Troubleshooting Lab",
          "desc": "Xem trạng thái đồng bộ Replication giữa DC01 và DC02 và thực hành xử lý tình huống lỗi AD Replication!"
        },
        "steps": [
          "Ghi nhớ bảng phân loại 5 FSMO Roles (2 Forest + 3 Domain) và vai trò đặc biệt của **PDC Emulator**.",
          "Mở **Troubleshooting Lab** xử lý tình huống **\"Active Directory Replication gặp lỗi giữa DC01 và DC02\"**!",
          "Ghi nhớ bộ 3 lệnh kiểm tra chuyên sâu AD: `netdom query fsmo`, `repadmin /replsummary`, `dcdiag`."
        ],
        "powershell": {
          "cmd": "Get-ADForest | Select-Object SchemaMaster, DomainNamingMaster; Get-ADDomain | Select-Object PDCEmulator, RIDMaster, InfrastructureMaster",
          "desc": "Kiểm tra ngay máy chủ DC nào đang nắm giữ toàn bộ 5 vai trò FSMO bằng PowerShell."
        },
        "realExample": "Trước khi cho máy chủ `DC01` cũ (Windows Server 2019) nghỉ hưu thay bằng `DC03` (Windows Server 2025), quản trị viên chạy 1 dòng lệnh PowerShell `Move-ADDirectoryServerOperationMasterRole -Identity DC03 -OperationMasterRole 0,1,2,3,4` chuyển êm ái cả 5 vai trò FSMO sang `DC03` rồi mới hạ cấp (Demote) `DC01`!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Liệt kê đầy đủ 5 vai trò FSMO, phân nhóm rõ 2 vai trò cấp Forest và 3 vai trò cấp Domain, nêu chức năng chính của từng vai trò."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao sau khi thực hiện **Seize (Cưỡng chế giành quyền)** vai trò `RID Master` hoặc `PDC Emulator` từ một DC cũ bị hỏng sang DC mới, bạn **TUYỆT ĐỐI KHÔNG ĐƯỢC** cắm lại máy DC cũ đó vào mạng!"
        },
        "commonErrors": [
          {
            "err": "Gỡ bỏ đột ngột `DC01` đang giữ 5 vai trò FSMO mà chưa thực hiện `Transfer` sang `DC02` trước!",
            "fix": "Luôn kiểm tra `netdom query fsmo` và dùng `Move-ADDirectoryServerOperationMasterRole` chuyển sạch FSMO trước khi Demote bất kỳ DC nào."
          },
          {
            "err": "Bỏ quên không kiểm tra lỗi đồng bộ Replication trong nhiều tháng cho đến khi 2 DC lệch nhau quá 180 ngày (vượt Tombstone Lifetime)!",
            "fix": "Chạy `repadmin /replsummary` định kỳ trong kịch bản giám sát hàng tuần (0 lỗi fail là chuẩn xanh!)."
          }
        ],
        "securityNotes": "Kiểm tra sức khỏe đồng bộ `SYSVOL` (DFSR) song song với `NTDS` — nếu `SYSVOL` ngừng đồng bộ giữa `DC01` và `DC02`, một nửa số máy trạm trong trường sẽ không nhận được các GPO bảo mật mới!",
        "quiz": [
          {
            "q": "Trong **5 vai trò FSMO**, hai vai trò nào tồn tại duy nhất ở cấp độ **Forest** (chỉ có 1 máy chủ giữ trong toàn bộ Forest)?",
            "opts": [
              "**Schema Master** và **Domain Naming Master**",
              "PDC Emulator và RID Master",
              "RID Master và Infrastructure Master",
              "DNS Master và DHCP Master"
            ],
            "ans": 0,
            "exp": "Ba vai trò còn lại (PDC Emulator, RID Master, Infrastructure Master) có riêng cho từng Domain."
          },
          {
            "q": "Vai trò FSMO nào chịu trách nhiệm làm nguồn **đồng bộ thời gian chuẩn (NTP)** cho toàn Domain, ưu tiên xử lý đổi mật khẩu, khóa tài khoản (Lockout) và mặc định là nơi GPMC chỉnh sửa GPO?",
            "opts": [
              "**PDC Emulator**",
              "Schema Master",
              "Domain Naming Master",
              "Infrastructure Master"
            ],
            "ans": 0,
            "exp": "PDC Emulator là vai trò FSMO hoạt động bận rộn và nhạy cảm nhất!"
          },
          {
            "q": "Vai trò FSMO nào cấp phát các khối số định danh tương đối (**RID Pools** — mỗi khối 500 số) cho từng Domain Controller để đảm bảo không bao giờ tạo ra hai tài khoản trùng **SID**?",
            "opts": [
              "**RID Master**",
              "Schema Master",
              "PDC Emulator",
              "Domain Naming Master"
            ],
            "ans": 0,
            "exp": "Nếu RID Master chết lâu ngày đến khi DC khác dùng hết 500 số RID dự trữ, DC đó sẽ không thể tạo thêm User/Group mới!"
          },
          {
            "q": "Sự khác nhau cốt lõi giữa **Transfer FSMO** và **Seize FSMO** là gì?",
            "opts": [
              "**Transfer** là chuyển giao êm ái có đồng bộ khi DC đang giữ vai trò vẫn còn sống; **Seize** là cưỡng chế giành lại vai trò trên DC khác khi DC cũ đã chết vĩnh viễn không thể khôi phục!",
              "Hai thao tác giống hệt nhau",
              "Transfer dùng khi DC đã cháy hỏng",
              "Seize chỉ dùng cho DNS"
            ],
            "ans": 0,
            "exp": "Lưu ý: DC cũ đã bị Seize FSMO thì TUYỆT ĐỐI KHÔNG BAO GIỜ được cắm trở lại mạng!"
          },
          {
            "q": "Công cụ dòng lệnh chuẩn của Microsoft dùng để kiểm tra nhanh tóm tắt tình trạng lỗi đồng bộ **Active Directory Replication** trên tất cả các DC là gì?",
            "opts": [
              "**`repadmin /replsummary`**",
              "`ipconfig /repl`",
              "`ping /ad`",
              "`format /ad`"
            ],
            "ans": 0,
            "exp": "Cột `fails` phải bằng `0` trên mọi DC."
          },
          {
            "q": "Công cụ dòng lệnh chẩn đoán tổng thể sức khỏe của một Domain Controller (kiểm tra DNS, Advertising, Services, SYSVOL, Replication, FSMO) là gì?",
            "opts": [
              "**`dcdiag`**",
              "`chkdsk`",
              "`tracert`",
              "`mspaint`"
            ],
            "ans": 0,
            "exp": "`dcdiag /v` là công cụ khám sức khỏe tổng quát không thể thiếu cho mọi DC."
          },
          {
            "q": "Trong CÙNG một **AD Site** (mạng LAN tốc độ cao), độ trễ đồng bộ thông báo thay đổi (Intrasite Replication) mặc định giữa `DC01` và `DC02` là khoảng bao lâu?",
            "opts": [
              "Khoảng **15 giây** (gần như tức thời nhờ cơ chế Change Notification)",
              "24 giờ",
              "7 ngày",
              "1 tháng"
            ],
            "ans": 0,
            "exp": "Còn giữa các Site khác nhau qua mạng WAN (Intersite), lịch đồng bộ nén mặc định là 180 phút (có thể rút xuống 15 phút)."
          },
          {
            "q": "Lệnh PowerShell nào dùng để chuyển êm ái cả 5 vai trò FSMO (`0,1,2,3,4`) sang máy chủ `DC02` mới trước khi cho `DC01` nghỉ hưu?",
            "opts": [
              "`Move-ADDirectoryServerOperationMasterRole -Identity DC02 -OperationMasterRole 0,1,2,3,4`",
              "`Copy-ADFsmo DC02`",
              "`Set-ADUser -Fsmo DC02`",
              "`Start-Fsmo DC02`"
            ],
            "ans": 0,
            "exp": "Thêm tham số `-Force` chỉ khi thực sự phải cưỡng chế **Seize**!"
          },
          {
            "q": "Thuật toán tự động chạy định kỳ trên các Domain Controller để tính toán và xây dựng sơ đồ kết nối đồng bộ tối ưu (Replication Topology) tên là gì?",
            "opts": [
              "**KCC (Knowledge Consistency Checker)**",
              "DORA",
              "SNI",
              "LAPS"
            ],
            "ans": 0,
            "exp": "KCC tự động tạo các liên kết đồng bộ ít nhất 2 đường dự phòng và tự định tuyến lại khi 1 DC tắt."
          },
          {
            "q": "Thay đổi nào sau đây được đồng bộ **NGAY LẬP TỨC (Urgent Replication)** sang PDC Emulator mà không cần chờ chu kỳ 15 giây thông thường?",
            "opts": [
              "Thay đổi mật khẩu người dùng và sự kiện khóa tài khoản (**Account Lockout**)",
              "Đổi hình nền máy trạm",
              "Đổi mô tả (Description) của một thư mục",
              "Cập nhật ngày sinh"
            ],
            "ans": 0,
            "exp": "Đảm bảo tài khoản vừa bị khóa hay vừa đổi mật khẩu có hiệu lực ngay lập tức trên toàn mạng!"
          }
        ],
        "summary": "Nắm vững cơ chế Multi-Master Replication, 5 FSMO Roles (đặc biệt PDC Emulator & RID Master) cùng `repadmin / dcdiag` là dấu ấn trình độ chuyên gia quản trị Active Directory."
      },
      {
        "id": 74,
        "title": "Bài 74. Domain Trust và quản lý nhiều Domain",
        "simId": "ws-sim-forest",
        "labModule": "ad",
        "objectives": [
          "Hiểu bản chất **Active Directory Trust (Quan hệ tin cậy)** giúp người dùng ở Domain/Forest A xác thực và truy cập tài nguyên hợp pháp tại Domain/Forest B (ví dụ sau sáp nhập 2 công ty hoặc liên kết 2 trường).",
          "Phân biệt chính xác chiều tin cậy (**One-Way** vs **Two-Way**), tính bắc cầu (**Transitive** vs **Non-Transitive**) và các loại Trust: **Parent–Child**, **Tree-Root**, **Forest Trust**, **External Trust**, **Shortcut Trust**.",
          "Hiểu cơ chế bảo mật **SID Filtering (Quarantine)** và **Selective Authentication** khi thiết lập Trust xuyên Forest với tổ chức đối tác!"
        ],
        "coreTheory": [
          "Trong cùng một Forest, mọi Domain tự động tin cậy lẫn nhau (**Two-Way Transitive Trust**). Nhưng khi hai tổ chức độc lập (hai Forest riêng biệt, ví dụ `school.example` và `partner.example`) sáp nhập hoặc hợp tác dự án chung cần cho phép giáo viên bên `school.example` truy cập kho học liệu trên File Server của `partner.example`, ta thiết lập **Domain/Forest Trust**!",
          "**Quy tắc nhớ chiều mũi tên Trust cực dễ không bao giờ nhầm**: Nếu **Domain A tin cậy Domain B** (*A trusts B* — A là Trusting Domain, B là Trusted Domain), thì **Người dùng bên B có thể truy cập Tài nguyên bên A**! (Nói ngắn gọn: *Tài nguyên tin Người dùng* — chiều truy cập đi NGƯỢC chiều mũi tên tin cậy!).",
          "Các loại Trust chính cần phân biệt:\n• **Parent–Child & Tree-Root Trust**: tự động sinh ra trong cùng Forest, luôn **Two-Way & Transitive**.\n• **Forest Trust**: tạo thủ công giữa 2 Forest Root Domain khác nhau — có tính **Transitive giữa toàn bộ các Domain của 2 Forest** (nhưng không bắc cầu sang Forest thứ 3!).\n• **External Trust**: nối trực tiếp 2 Domain riêng lẻ thuộc 2 Forest khác nhau — **Non-Transitive** (chỉ áp dụng riêng 2 Domain đó).\n• **Shortcut Trust**: nối tắt 2 Domain nằm ở hai nhánh sâu xa nhau trong cùng 1 Forest lớn để rút ngắn đường xác thực Kerberos!",
          "**Bảo vệ an toàn khi tạo Trust với đối tác ngoài**: LUÔN giữ bật **SID Filtering** (ngăn kẻ tấn công từ Forest đối tác chèn SID giả của `Enterprise Admins` sang chiếm quyền Forest mình!) và chọn **Selective Authentication** (chỉ cho phép truy cập đúng các máy chủ được chỉ định thay vì mở toàn bộ Forest!)."
        ],
        "versionDiff": "Các cơ chế Trust, Conditional Forwarder DNS, SID Filtering và Selective Authentication hoạt động đồng nhất trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Trusting vs Trusted Domain",
            "vi": "Miền tin cậy (chứa tài nguyên) vs Miền được tin cậy (chứa tài khoản người dùng truy cập)"
          },
          {
            "en": "Transitive vs Non-Transitive",
            "vi": "Tin cậy bắc cầu (A tin B, B tin C → A tin C) vs Không bắc cầu"
          },
          {
            "en": "Forest Trust / External Trust",
            "vi": "Tin cậy giữa toàn bộ 2 Forest vs Tin cậy chỉ giữa 2 Domain đơn lẻ khác Forest"
          },
          {
            "en": "SID Filtering & Selective Auth",
            "vi": "Hai cơ chế bảo vệ bắt buộc chống tấn công leo thang xuyên Trust giữa hai tổ chức"
          }
        ],
        "diagram": {
          "title": "Cơ chế Forest Trust An toàn giữa school.example và partner.example",
          "nodes": [
            "1. Thiết lập DNS Conditional Forwarder hai chiều",
            "2. Tạo Forest Trust (One-Way hoặc Two-Way)",
            "3. Bật SID Filtering (Chống giả mạo SID Admin!)",
            "4. Chọn Selective Authentication (Chỉ mở đúng máy chủ học liệu)",
            "5. Người dùng Trusted Domain truy cập tài nguyên Trusting Domain"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory → Xem cấu trúc Forest & Trust",
          "desc": "Quan sát mô hình đa Domain/Tree và kiểm tra điều kiện DNS Conditional Forwarder cho Trust."
        },
        "steps": [
          "Mở mô phỏng **Domain, Tree và Forest** để quan sát trực quan quan hệ tin cậy tự động trong cùng Forest vs Forest Trust giữa 2 Forest.",
          "Ghi nhớ điều kiện tiên quyết số 1 trước khi bấm tạo Trust giữa 2 Forest: cấu hình **DNS Conditional Forwarder** để 2 bên phân giải được tên miền của nhau!",
          "Phân biệt câu hỏi kinh điển: Domain A tin Domain B → tài khoản bên nào truy cập được thư mục bên nào?"
        ],
        "powershell": {
          "cmd": "Get-ADTrust -Filter * | Format-Table Name, Direction, TrustType, ForestTransitive, SelectiveAuthentication",
          "desc": "Kiểm kê toàn bộ các mối quan hệ Trust hiện có cùng chiều tin cậy và chế độ bảo mật Selective Authentication."
        },
        "realExample": "Trường THPT A (`schoolA.example`) hợp tác liên trường với Trung tâm B (`centerB.example`) chia sẻ duy nhất 1 máy chủ Thư viện số: quản trị viên cấu hình **One-Way Incoming/Outgoing External Trust** kèm **Selective Authentication** và chỉ cấp quyền `Allowed to Authenticate` trên đúng máy chủ Thư viện số đó!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Xác định đúng người dùng bên nào truy cập được tài nguyên bên nào khi: (A) `school.example` có One-Way Trust tin cậy `partner.example`; (B) Two-Way Forest Trust."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Liệt kê 4 bước kỹ thuật (từ Firewall, DNS đến AD Domains and Trusts và bảo mật) để thiết lập thành công một Forest Trust an toàn giữa 2 tổ chức."
        },
        "commonErrors": [
          {
            "err": "Bấm tạo Forest Trust ngay mà chưa cấu hình **DNS Conditional Forwarder** (hoặc Stub Zone) giữa 2 Forest → báo lỗi không tìm thấy Domain kia!",
            "fix": "Phải kiểm tra `nslookup` phân giải được tên miền của nhau giữa 2 DNS Server TRƯỚC khi tạo Trust!"
          },
          {
            "err": "Tắt **SID Filtering** vì muốn di chuyển nhanh tài khoản mà quên bật lại sau khi hoàn tất!",
            "fix": "Tắt SID Filtering cho phép quản trị viên Forest đối tác toàn quyền giả mạo SID chiếm luôn Forest của bạn; tuyệt đối giữ bật SID Filtering cho mọi Trust với bên ngoài!"
          }
        ],
        "securityNotes": "Chỉ tạo **One-Way Trust** (nếu chỉ cần 1 chiều truy cập) kết hợp **Selective Authentication** và **SID Filtering** — không bao giờ tạo Two-Way Domain-Wide Authentication rộng rãi với đối tác ngoài nếu không thực sự cần!",
        "quiz": [
          {
            "q": "Nếu **Domain A tin cậy Domain B** (*A trusts B*, One-Way Trust), điều đó cho phép hành động nào diễn ra?",
            "opts": [
              "Người dùng thuộc **Domain B** có thể xác thực để truy cập tài nguyên (thư mục/ứng dụng) đặt tại **Domain A**",
              "Người dùng Domain A truy cập tài nguyên Domain B",
              "Hai bên tự gộp thành 1 Domain",
              "Không ai truy cập được gì"
            ],
            "ans": 0,
            "exp": "Nhớ nguyên tắc vàng: \"Tài nguyên (A) tin cậy Người dùng (B)\" — chiều truy cập ngược chiều mũi tên Trust!"
          },
          {
            "q": "Điều kiện mạng/dịch vụ tiên quyết PHẢI cấu hình xong trước khi tạo **Forest Trust** giữa `school.example` và `partner.example` là gì?",
            "opts": [
              "Cấu hình phân giải tên miền hai chiều (thường bằng **DNS Conditional Forwarder** hoặc Stub Zone) và mở các cổng AD/Kerberos/DNS cần thiết qua Firewall/VPN",
              "Cài IIS trên cả hai bên",
              "Tắt toàn bộ DHCP",
              "Xóa tất cả OU hiện có"
            ],
            "ans": 0,
            "exp": "Hai bên không giải được tên DNS của nhau thì không thể thiết lập Trust."
          },
          {
            "q": "Cơ chế bảo mật mặc định nào trên External Trust và Forest Trust giúp ngăn chặn kẻ tấn công ở Forest đối tác chèn mã SID giả của `Enterprise Admins` sang chiếm quyền Forest của bạn?",
            "opts": [
              "**SID Filtering (Quarantine)**",
              "DHCP Snooping",
              "BitLocker",
              "Block Cloning"
            ],
            "ans": 0,
            "exp": "SID Filtering loại bỏ mọi SID lạ không thuộc phạm vi hợp lệ của Forest đối tác."
          },
          {
            "q": "Giữa hai tùy chọn xác thực **Forest-Wide Authentication** và **Selective Authentication** khi nối Trust với một công ty đối tác ngoài, tùy chọn nào AN TOÀN hơn?",
            "opts": [
              "**Selective Authentication** (bắt buộc phải cấp quyền `Allowed to Authenticate` tường minh trên từng máy chủ cụ thể mà đối tác được phép truy cập)",
              "Forest-Wide Authentication (mở xác thực tới mọi máy chủ trong toàn Forest)",
              "Cả hai an toàn như nhau",
              "Tắt xác thực Kerberos"
            ],
            "ans": 0,
            "exp": "Selective Authentication tuân thủ đúng Nguyên tắc Đặc quyền Tối thiểu."
          },
          {
            "q": "Loại Trust nào dùng để tạo đường dẫn xác thực trực tiếp rút ngắn thời gian đăng nhập giữa 2 Domain nằm ở hai nhánh rất sâu khác nhau trong CÙNG một Forest lớn?",
            "opts": [
              "**Shortcut Trust**",
              "External Trust",
              "Workgroup Trust",
              "Public Trust"
            ],
            "ans": 0,
            "exp": "Shortcut Trust tối ưu hiệu năng Kerberos trong các Forest lớn có nhiều tầng cây."
          },
          {
            "q": "Tính chất của **External Trust** tạo giữa 1 Domain ở Forest A và 1 Domain ở Forest B là gì?",
            "opts": [
              "**Non-Transitive** (không bắc cầu — chỉ có hiệu lực giữa đúng 2 Domain đó, không lan sang các Child Domain khác)",
              "Luôn bắc cầu toàn bộ 2 Forest",
              "Tự động sinh ra không cần cấu hình",
              "Chỉ chạy qua HTTP 80"
            ],
            "ans": 0,
            "exp": "Muốn bắc cầu cho mọi Domain trong 2 Forest thì dùng **Forest Trust**."
          },
          {
            "q": "Nếu Forest A thiết lập Forest Trust với Forest B, và Forest B thiết lập Forest Trust với Forest C, thì Forest A có **tự động** tin cậy Forest C không?",
            "opts": [
              "**Không!** Forest Trust chỉ có tính bắc cầu bên trong nội bộ 2 Forest được nối trực tiếp, KHÔNG bắc cầu sang Forest thứ 3!",
              "Có, tự động tin cậy vô hạn Forest",
              "Chỉ tin cậy vào ban đêm",
              "Tự gộp 3 Forest thành 1"
            ],
            "ans": 0,
            "exp": "Đảm bảo tổ chức A không bị mất kiểm soát bảo mật khi đối tác B đi nối thêm với đối tác C!"
          },
          {
            "q": "Công cụ MMC chuẩn trên Windows Server dùng để tạo, kiểm tra xác minh (Validate) và quản lý các mối quan hệ Trust tên là gì?",
            "opts": [
              "**Active Directory Domains and Trusts** (`domain.msc`)",
              "Disk Management (`diskmgmt.msc`)",
              "IIS Manager (`inetmgr`)",
              "DHCP Manager"
            ],
            "ans": 0,
            "exp": "Có thể quản lý song song bằng PowerShell `Get-ADTrust`."
          },
          {
            "q": "Lệnh PowerShell nào liệt kê tất cả các mối quan hệ Trust hiện đang tồn tại trong Domain?",
            "opts": [
              "`Get-ADTrust -Filter *`",
              "`Show-TrustAll`",
              "`Get-NetTrust`",
              "`Test-ADForest`"
            ],
            "ans": 0,
            "exp": "Hiển thị rõ tên miền đối tác, chiều Trust và trạng thái Selective Authentication."
          },
          {
            "q": "Vì sao đa số doanh nghiệp vừa và nhỏ vẫn được khuyên tránh tạo nhiều Domain/Forest nếu không có lý do pháp lý hoặc sáp nhập bắt buộc?",
            "opts": [
              "Quản trị nhiều Domain & Trust làm tăng mạnh chi phí máy chủ DC, độ phức tạp DNS/GPO và mở rộng bề mặt rủi ro bảo mật",
              "Vì Windows Server 2025 chỉ hỗ trợ 1 Domain",
              "Vì Trust không chạy được trên mạng LAN",
              "Vì người dùng không đăng nhập được"
            ],
            "ans": 0,
            "exp": "Chỉ triển khai đa Domain/Forest khi thực sự cần thiết về ranh giới bảo mật hoặc cấu trúc tập đoàn."
          }
        ],
        "summary": "Domain Trust mở rộng hợp tác xuyên Domain và xuyên Forest an toàn khi được xây dựng trên nền DNS Conditional Forwarder, SID Filtering và Selective Authentication."
      },
      {
        "id": 75,
        "title": "Bài 75. Failover Clustering và tính sẵn sàng cao",
        "simId": "ws-sim-enterprise",
        "labModule": "hyperv",
        "objectives": [
          "Hiểu bản chất **High Availability (Tính sẵn sàng cao – HA)** và cơ chế **Failover Clustering** trên Windows Server (tự động chuyển đổi dịch vụ/máy ảo sang Node dự phòng khi 1 máy chủ vật lý gặp sự cố!).",
          "Nắm rõ 4 thành phần cốt lõi của một Windows Failover Cluster: **Cluster Nodes** (tối thiểu 2 máy chủ), **Shared Storage / CSV** (SAN/iSCSI hoặc **Storage Spaces Direct – S2D**), **Cluster Network (Heartbeat & Live Migration)** và **Quorum + Witness** (chống lỗi chia tách **Split-Brain**!).",
          "Phân biệt **High Availability (Cluster)** vs **Load Balancing (NLB)** vs **Disaster Recovery (Backup/Replica)**."
        ],
        "coreTheory": [
          "Nếu một máy chủ vật lý chạy Hyper-V (chứa 6 máy ảo quan trọng) bất ngờ chết bo mạch chủ, thời gian mua linh kiện thay thế có thể mất cả ngày! **Windows Server Failover Clustering (WSFC)** loại bỏ nỗi lo đó bằng cách kết nối từ **2 đến 64 máy chủ vật lý (Nodes)** thành một **Cụm (Cluster)** dùng chung kho lưu trữ (**Shared Storage / Cluster Shared Volumes – CSV** hoặc **Storage Spaces Direct – S2D**): ngay khi Node 1 mất nhịp tim (**Heartbeat**), cụm tự động khởi động lại toàn bộ các máy ảo/dịch vụ của Node 1 sang chạy trên Node 2 chỉ trong vài chục giây — người dùng hầu như không cảm nhận được sự gián đoạn!",
          "**Khái niệm tối quan trọng – Quorum & Witness (Chống Split-Brain)**: Giả sử cụm có đúng **2 Node** và dây mạng giữa 2 Node bị đứt (cả hai Node vẫn sống nhưng không thấy nhau). Nếu cả 2 Node đều tưởng bên kia đã chết và cùng giành quyền ghi vào chung 1 ổ đĩa → phá nát toàn bộ dữ liệu (gọi là hiện tượng **Split-Brain**)! Để ngăn Split-Brain, Cluster áp dụng cơ chế bỏ phiếu đa số (**Quorum** > 50% phiếu) và bổ sung thêm **1 phiếu thứ 3 độc lập gọi là Witness** (**Disk Witness**, **File Share Witness** trên máy chủ thứ 3, hoặc **Cloud Witness** trên Azure Storage cực nhẹ và rẻ)!",
          "Phân biệt nhanh 3 khái niệm hay nhầm: **Failover Clustering** tập trung vào **High Availability** cho dịch vụ có trạng thái (Hyper-V, SQL Server, File Server); **NLB / Load Balancer** chia tải lưu lượng cho dịch vụ không trạng thái (Web Farm IIS); **Backup 3-2-1** bảo vệ dữ liệu trước xóa nhầm/Ransomware/cháy tòa nhà!"
        ],
        "versionDiff": "Windows Server 2022 và 2025 hỗ trợ **Cluster-Aware Updating (CAU)** tự động vá lỗi từng Node một (tự Live Migrate hết VM khỏi Node A → vá & reboot Node A → chuyển lại → vá Node B) mà không hề dừng dịch vụ, cùng hỗ trợ **Cloud Witness** và nâng cấp S2D mạnh mẽ trên bản Datacenter!",
        "glossary": [
          {
            "en": "Failover Cluster (WSFC)",
            "vi": "Cụm nhiều máy chủ vật lý phối hợp tự động chuyển đổi dịch vụ khi 1 Node gặp sự cố"
          },
          {
            "en": "Quorum & Witness",
            "vi": "Cơ chế bỏ phiếu quá bán kèm trọng tài thứ 3 (File Share/Disk/Cloud Witness) chống lỗi Split-Brain"
          },
          {
            "en": "CSV (Cluster Shared Volumes)",
            "vi": "Ổ đĩa dùng chung cho phép nhiều Node Hyper-V đọc/ghi đồng thời các máy ảo khác nhau"
          },
          {
            "en": "CAU (Cluster-Aware Updating)",
            "vi": "Tính năng tự động vá lỗi và khởi động lại luân phiên từng Node trong Cluster không downtime"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Windows Failover Cluster 2 Node + Witness + Shared Storage",
          "nodes": [
            "Node 1 (Hyper-V) ↔ Mạng Heartbeat & Live Migration ↔ Node 2 (Hyper-V)",
            "Trọng tài thứ 3: File Share / Cloud Witness (Bỏ phiếu Quorum chống Split-Brain)",
            "Kho lưu trữ chung: SAN / iSCSI / Storage Spaces Direct (CSV)",
            "Node 1 sự cố → Failover tự động sang Node 2!",
            "Bảo trì bản vá → CAU + Live Migration (Zero Downtime!)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Hyper-V & Dashboard NOC",
          "desc": "Quan sát mô hình cụm máy chủ sẵn sàng cao và hiểu cách dự phòng phần cứng kết hợp dự phòng dữ liệu."
        },
        "steps": [
          "Kiểm tra lại sơ đồ Cluster 2 Node + Witness ở trên để hiểu rõ nguyên lý bỏ phiếu quá bán `2/3` chống Split-Brain.",
          "Ghi nhớ quy trình kiểm thử bắt buộc trước khi tạo Cluster thật: chạy **Validate Cluster (`Test-Cluster`)** để xác nhận phần cứng, mạng và lưu trữ đạt 100% chuẩn hỗ trợ Microsoft!",
          "Phân biệt rõ vai trò bổ trợ nhau của 3 lớp: RAID (bảo vệ hỏng đĩa) → Failover Cluster (bảo vệ hỏng máy chủ) → Backup 3-2-1 (bảo vệ dữ liệu & thảm họa)."
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name Failover-Clustering -IncludeManagementTools; Test-Cluster -Node Node01, Node02",
          "desc": "Cài đặt tính năng Failover Clustering và chạy bài kiểm tra xác thực tương thích cụm trước khi khởi tạo Cluster."
        },
        "realExample": "Trung tâm dữ liệu trường đại học vận hành cụm 3 máy chủ Hyper-V chạy **Cluster-Aware Updating (CAU)**: vào đêm Thứ Bảy, hệ thống tự động Live Migrate máy ảo khỏi `Node01`, cài bản vá Windows Update, reboot `Node01` xong rồi chuyển tiếp sang `Node02` và `Node03` — toàn bộ cổng sinh viên chạy suốt 365 ngày không tắt!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Giải thích bằng ví dụ cụ thể sự cố **Split-Brain** trên cụm 2 Node và cách **File Share Witness / Cloud Witness** ngăn chặn hoàn toàn sự cố này."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Phân biệt vai trò và giới hạn của 4 lớp bảo vệ hệ thống: **RAID**, **Failover Clustering**, **Hyper-V Replica** và **Backup 3-2-1-1**."
        },
        "commonErrors": [
          {
            "err": "Dựng Cluster 2 Node nhưng KHÔNG cấu hình **Witness** (chỉ có 2 phiếu) → khi 1 Node chết chỉ còn 1/2 phiếu (không đạt quá bán > 50%), cả cụm tự tắt luôn!",
            "fix": "Với mọi Cluster số Node chẵn (đặc biệt cụm 2 Node), BẮT BUỘC phải thêm **Witness** (File Share Witness, Disk Witness hoặc Cloud Witness)!"
          },
          {
            "err": "Bỏ qua bước chạy **Cluster Validation Wizard (`Test-Cluster`)** trước khi tạo Cluster sản xuất.",
            "fix": "Microsoft chỉ hỗ trợ kỹ thuật chính thức cho các Cluster vượt qua bài kiểm tra Validation (`Test-Cluster`)!"
          }
        ],
        "securityNotes": "Luôn tách riêng mạng **Cluster Heartbeat / Live Migration** vào một VLAN riêng biệt tách khỏi mạng người dùng phổ thông và bật mã hóa cho lưu lượng SMB Live Migration.",
        "quiz": [
          {
            "q": "Hiện tượng **\"Split-Brain\"** nguy hiểm trong một cụm Failover Cluster 2 Node xảy ra khi nào?",
            "opts": [
              "Khi kết nối mạng giữa 2 Node bị đứt (cả hai Node vẫn đang chạy nhưng không thấy nhau) và cả hai đều tự nhận mình là chủ cùng ghi đè vào chung 1 ổ đĩa làm hỏng dữ liệu!",
              "Khi 1 Node có nhiều RAM hơn Node kia",
              "Khi cài 2 trình duyệt web",
              "Khi DNS có 2 bản ghi A"
            ],
            "ans": 0,
            "exp": "Cơ chế bỏ phiếu **Quorum + Witness** được sinh ra chính để ngăn chặn tuyệt đối Split-Brain!"
          },
          {
            "q": "Trong một cụm Failover Cluster gồm **2 Node vật lý**, thành phần thứ 3 nào BẮT BUỘC nên cấu hình thêm để đảm bảo khi 1 Node hỏng thì Node còn lại vẫn đạt quá bán phiếu (`2/3`) để tiếp tục chạy?",
            "opts": [
              "**Witness** (Disk Witness, File Share Witness hoặc Cloud Witness)",
              "Thêm 1 máy in",
              "Thêm 1 tài khoản Guest",
              "Đổi tên miền"
            ],
            "ans": 0,
            "exp": "Tổng 3 phiếu (Node 1 + Node 2 + Witness): mất 1 Node vẫn còn 2/3 phiếu (> 50%) nên cụm sống sót hoàn hảo!"
          },
          {
            "q": "**Cluster Shared Volumes (CSV)** mang lại lợi thế đặc biệt gì cho cụm Failover Cluster chạy máy ảo Hyper-V?",
            "opts": [
              "Cho phép nhiều Node Hyper-V trong cụm cùng truy cập đọc/ghi đồng thời lên chung một phân vùng LUN để chạy và Live Migrate nhiều máy ảo khác nhau mượt mà",
              "Thay thế hoàn toàn Active Directory",
              "Cấp phát IP cho máy trạm",
              "Tự động giảm giá tiền điện"
            ],
            "ans": 0,
            "exp": "Trước khi có CSV, mỗi LUN chỉ thuộc 1 Node duy nhất nên quản lý hàng chục máy ảo rất cồng kềnh."
          },
          {
            "q": "Tính năng **Cluster-Aware Updating (CAU)** của Windows Server tự động hóa tác vụ vận hành quan trọng nào?",
            "opts": [
              "Tự động di chuyển nóng (Live Migrate) máy ảo khỏi từng Node, cài bản vá Windows Update, khởi động lại Node đó rồi lần lượt chuyển sang Node kế tiếp **không làm gián đoạn dịch vụ**",
              "Tự động xóa máy ảo cũ",
              "Tự động mua máy chủ mới",
              "Tắt tường lửa cả cụm"
            ],
            "ans": 0,
            "exp": "CAU biến việc vá lỗi hàng tháng trên Cluster trở nên nhàn nhã và zero-downtime."
          },
          {
            "q": "Bước kiểm tra bắt buộc bằng PowerShell trước khi tạo một Failover Cluster chuẩn được Microsoft hỗ trợ là lệnh nào?",
            "opts": [
              "`Test-Cluster -Node Node01, Node02`",
              "`Ping-Cluster`",
              "`Check-RAID`",
              "`Get-ADCluster`"
            ],
            "ans": 0,
            "exp": "Validation kiểm tra toàn diện cấu hình mạng, lưu trữ, bản vá và tương thích phần cứng giữa các Node."
          },
          {
            "q": "Tùy chọn **Cloud Witness** trong Quorum sử dụng dịch vụ đám mây cực nhẹ và chi phí gần như không đáng kể nào để giữ lá phiếu trọng tài thứ 3?",
            "opts": [
              "Một tài khoản lưu trữ **Azure Storage Account (Blob)**",
              "Phải thuê nguyên một máy chủ vật lý 128 GB RAM trên Cloud",
              "Tài khoản mạng xã hội",
              "Ổ đĩa USB cắm tại Node 1"
            ],
            "ans": 0,
            "exp": "Cloud Witness chỉ lưu 1 tệp siêu nhỏ vài KB, rất lý tưởng cho cụm 2 Node đặt tại 2 tòa nhà khác nhau!"
          },
          {
            "q": "**Storage Spaces Direct (S2D)** cho phép xây dựng Failover Cluster mà KHÔNG cần mua thiết bị lưu trữ ngoài SAN đắt tiền bằng cách nào? (Và yêu cầu ấn bản Windows Server nào?)",
            "opts": [
              "Gộp trực tiếp các ổ SSD/NVMe gắn bên trong các Node thành kho lưu trữ chung đồng bộ qua mạng tốc độ cao (**Hyper-Converged Infrastructure – HCI**); yêu cầu bản **Datacenter**",
              "Dùng chung 1 USB 16 GB trên bản Standard",
              "Lưu vào RAM tạm không cần ổ cứng",
              "Chỉ chạy trên Windows 11 Home"
            ],
            "ans": 0,
            "exp": "HCI với S2D là kiến trúc hiện đại cực mạnh của Windows Server Datacenter."
          },
          {
            "q": "Một Failover Cluster bảo vệ hệ thống trước sự cố hỏng máy chủ vật lý rất tốt, nhưng nó có thay thế được **Backup 3-2-1** không?",
            "opts": [
              "**Không!** Nếu dữ liệu trên kho lưu trữ chung (CSV) bị xóa nhầm hoặc bị Ransomware mã hóa thì toàn bộ các Node đều thấy dữ liệu đã hỏng — vẫn bắt buộc phải có Backup 3-2-1 độc lập!",
              "Có, có Cluster là bỏ luôn Backup",
              "Cluster tự phục hồi tệp đã xóa 1 tháng trước",
              "Cluster chống được hỏa hoạn toàn phòng máy chủ"
            ],
            "ans": 0,
            "exp": "HA (Cluster) ≠ Backup!"
          },
          {
            "q": "Số lượng Node tối đa mà một cụm Windows Server Failover Cluster (2019/2022/2025) hỗ trợ là bao nhiêu?",
            "opts": [
              "Tối đa **64 Nodes** (và lên tới 8.000 máy ảo trong 1 cụm)",
              "Tối đa 2 Nodes",
              "Tối đa 4 Nodes",
              "Tối đa 5 Nodes"
            ],
            "ans": 0,
            "exp": "Đáp ứng từ quy mô doanh nghiệp vừa (2–3 Nodes) tới trung tâm dữ liệu cỡ lớn."
          },
          {
            "q": "Sự khác nhau chính giữa **Failover Clustering** và **Network Load Balancing (NLB)** là gì?",
            "opts": [
              "Failover Clustering dành cho dịch vụ có trạng thái cần lưu trữ chung (Hyper-V, SQL Server, File Server); NLB phân tán lưu lượng TCP/IP cho các máy chủ ứng dụng web không trạng thái (Stateless Web Farm)",
              "NLB dùng cho CSDL SQL Server",
              "Failover Cluster chỉ chia tải web tĩnh",
              "Hai công nghệ giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Chọn đúng công nghệ HA theo đặc tính Stateful vs Stateless của ứng dụng."
          }
        ],
        "summary": "Failover Clustering với Shared Storage/CSV, Quorum+Witness và Cluster-Aware Updating đưa hạ tầng Windows Server lên đẳng cấp sẵn sàng cao (High Availability) gần như không gián đoạn."
      },
      {
        "id": 76,
        "title": "Bài 76. Tổng quan quản trị hệ thống Hybrid Cloud, Azure Arc và Microsoft Entra ID",
        "simId": "ws-sim-enterprise",
        "labModule": "dashboard",
        "objectives": [
          "Hiểu kiến trúc **Hybrid Cloud (Đám mây lai)** — kết hợp sức mạnh kiểm soát dữ liệu tại chỗ (**On-Premises Windows Server**) với khả năng mở rộng linh hoạt của đám mây (Microsoft Azure / Microsoft 365).",
          "Hiểu chính xác vai trò của **Microsoft Entra ID** (tên mới của Azure AD), **Microsoft Entra Connect** (đồng bộ danh tính lai giữa AD nội bộ và Đám mây) và **Azure Arc** (quản trị tập trung máy chủ tại chỗ, kích hoạt **Hotpatching** trên Windows Server 2025, giám sát & bảo mật đồng nhất!).",
          "Định hướng lộ trình phát triển từ SysAdmin Windows Server truyền thống lên **Hybrid Cloud Systems Engineer**."
        ],
        "coreTheory": [
          "Thực tế tại hầu hết các trường học và doanh nghiệp Việt Nam ngày nay KHÔNG phải là \"100% tại chỗ\" hay \"100% bỏ hết lên mây\", mà là mô hình **Hybrid Cloud (Đám mây lai)**: các máy chủ nhạy cảm, tốc độ LAN cao (Domain Controller, File Server phòng máy, máy chủ thi nội bộ) vẫn đặt tại chỗ trên **Windows Server 2022/2025**, đồng thời kết nối liền mạch với dịch vụ đám mây như **Microsoft 365 (Teams, OneDrive, Email)** và **Azure Backup**!",
          "Hai cầu nối cốt lõi của kiến trúc lai Microsoft:\n1. **Microsoft Entra ID** (tên cũ *Azure Active Directory*) kết hợp **Microsoft Entra Connect (Cloud Sync)**: đồng bộ tài khoản người dùng từ Active Directory nội bộ (`school.example`) lên đám mây bằng cơ chế **Password Hash Synchronization (PHS)** (hoặc Pass-through Auth) để giáo viên và học sinh dùng **DUY NHẤT 1 tài khoản + mật khẩu (SSO)** cho cả đăng nhập máy tính phòng máy Windows 11 lẫn đăng nhập Microsoft Teams, Email và cổng học trực tuyến (có bảo vệ **MFA + Conditional Access** trên đám mây!).\n2. **Azure Arc**: cài một tác nhân nhẹ (*Azure Connected Machine Agent*) lên máy chủ Windows Server tại chỗ (hoặc thậm chí máy chủ Linux / máy chủ đặt tại trung tâm dữ liệu khác) để đưa chúng lên quản lý tập trung thống nhất: **Azure Update Manager**, **Hotpatching Windows Server 2025**, **Microsoft Defender for Cloud**, **Azure Policy** và giám sát tập trung!",
          "Một chuyên viên quản trị hệ thống giỏi hiện nay vừa làm chủ nền tảng lõi On-Premises (AD, DNS, DHCP, GPO, PowerShell, Hyper-V) vừa hiểu rõ bức tranh Hybrid Cloud!"
        ],
        "versionDiff": "Trên **Windows Server 2025**, tính năng kết nối **Azure Arc Setup** được tích hợp ngay vào khay hệ thống (System Tray) và Server Manager, giúp kết nối quản trị lai và bật **Hotpatching** chỉ trong vài phút.",
        "glossary": [
          {
            "en": "Hybrid Cloud",
            "vi": "Mô hình hạ tầng lai kết hợp máy chủ tại chỗ (On-Premises) với dịch vụ đám mây công cộng"
          },
          {
            "en": "Microsoft Entra ID",
            "vi": "Dịch vụ quản trị danh tính và truy cập đám mây của Microsoft (tên cũ là Azure AD)"
          },
          {
            "en": "Microsoft Entra Connect",
            "vi": "Công cụ đồng bộ tài khoản và mật khẩu băm từ AD tại chỗ lên Microsoft Entra ID"
          },
          {
            "en": "Azure Arc",
            "vi": "Nền tảng mở rộng quyền quản trị, bảo mật và cập nhật đám mây xuống máy chủ đặt tại chỗ"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Hệ thống Lai (Hybrid Cloud: Windows Server + Entra ID + Azure Arc)",
          "nodes": [
            "On-Premises: Windows Server 2025 (AD DS, File, Hyper-V)",
            "Entra Connect / Cloud Sync (Đồng bộ danh tính SSO)",
            "Microsoft Entra ID (MFA + Conditional Access + M365)",
            "Azure Arc Agent (Quản trị tập trung, Hotpatching, Policy)",
            "Azure Backup / Site Recovery (Dự phòng Offsite an toàn!)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Dashboard NOC (Góc nhìn Quản trị tập trung hiện đại)",
          "desc": "Liên hệ mô hình điều hành tập trung đa máy chủ trên Windows Server Lab với kiến trúc quản trị lai Azure Arc & Entra ID."
        },
        "steps": [
          "Đối chiếu sự khác biệt kiến trúc giữa AD DS tại chỗ (Kerberos/LDAP/GPO) và Microsoft Entra ID (OAuth2/OIDC/Conditional Access/Intune).",
          "Hiểu cơ chế **Password Hash Synchronization (PHS)** — chỉ đồng bộ giá trị băm an toàn (hash của hash), KHÔNG BAO GIỜ gửi mật khẩu văn bản rõ lên đám mây!",
          "Xem lại tổng thể lộ trình 19 chương đã học để sẵn sàng bước vào **Chương 20 – Dự án thực hành tổng hợp**!"
        ],
        "powershell": {
          "cmd": "Get-ComputerInfo | Select-Object CsName, CsDomain, OsName; Get-Service -Name NTDS, DNS, DHCPServer, W3SVC",
          "desc": "Kiểm kê trạng thái máy chủ tại chỗ trước khi lập kế hoạch kết nối đồng bộ danh tính lai hoặc quản trị qua Azure Arc."
        },
        "realExample": "Một trường THPT dùng Windows Server AD DS tại chỗ quản trị 150 máy phòng tin học, đồng thời đồng bộ qua **Entra Connect** lên **Microsoft 365 Education**: mỗi giáo viên và học sinh chỉ nhớ 1 tài khoản duy nhất cho cả máy tính phòng máy lẫn lớp học trực tuyến Microsoft Teams và kho OneDrive!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Phân biệt vai trò của 3 dịch vụ Microsoft hiện đại: **Active Directory (AD DS)**, **Microsoft Entra ID** và **Azure Arc**."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Trình bày 3 lợi ích thực tế của việc kết hợp **Windows Server On-Premises** với **Microsoft Entra ID (SSO + MFA)** và **Azure Backup** cho một trường học hoặc doanh nghiệp vừa."
        },
        "commonErrors": [
          {
            "err": "Nghĩ rằng **Microsoft Entra ID** chỉ là \"đem nguyên máy chủ Active Directory cài lên máy ảo trên mạng\" và có đầy đủ GPO truyền thống y hệt AD DS!",
            "fix": "Microsoft Entra ID là dịch vụ định danh đám mây kiến trúc hoàn toàn khác (dùng OAuth2/SAML/REST API, quản lý cấu hình thiết bị bằng **Microsoft Intune** thay cho GPO truyền thống!)."
          },
          {
            "err": "Hiểu lầm **Password Hash Synchronization (PHS)** gửi mật khẩu văn bản rõ của người dùng lên đám mây.",
            "fix": "Microsoft không bao giờ biết mật khẩu gốc: Entra Connect băm lại (SHA-256 nhiều vòng + salt) từ mã băm NTLM để xác thực an toàn trên đám mây."
          }
        ],
        "securityNotes": "Khi kết nối Hybrid giữa AD nội bộ và Entra ID, máy chủ cài **Entra Connect** PHẢI được xếp vào nhóm **Tier 0** (bảo vệ ngang hàng Domain Controller) và bật **MFA + Conditional Access** cho 100% tài khoản đám mây!",
        "quiz": [
          {
            "q": "Tên gọi chính thức mới của dịch vụ đám mây **Azure Active Directory (Azure AD)** từ năm 2023 trở đi là gì?",
            "opts": [
              "**Microsoft Entra ID**",
              "Microsoft Paint ID",
              "Windows Workgroup Cloud",
              "Hyper-V Directory"
            ],
            "ans": 0,
            "exp": "Cập nhật thuật ngữ mới chuẩn Microsoft Learn giúp đọc tài liệu và làm việc chuyên nghiệp."
          },
          {
            "q": "Nền tảng nào của Microsoft cho phép đưa các máy chủ Windows Server đang đặt **tại chỗ (On-Premises)** hoặc ở nhiều chi nhánh lên quản lý tập trung bản vá (kể cả **Hotpatching** Windows Server 2025), chính sách và bảo mật từ cổng đám mây?",
            "opts": [
              "**Azure Arc**",
              "DHCP Relay",
              "SMBv1",
              "Diskpart"
            ],
            "ans": 0,
            "exp": "Azure Arc nối liền quản trị tại chỗ và đám mây thành một mặt phẳng điều khiển thống nhất."
          },
          {
            "q": "Công cụ nào đồng bộ tài khoản người dùng từ Active Directory nội bộ (`school.example`) lên **Microsoft Entra ID** để dùng chung 1 tài khoản đăng nhập cả phòng máy lẫn Microsoft 365/Teams?",
            "opts": [
              "**Microsoft Entra Connect** (hoặc **Entra Cloud Sync**)",
              "Windows Media Player",
              "IIS Manager",
              "Task Manager"
            ],
            "ans": 0,
            "exp": "Giúp người dùng trải nghiệm Single Sign-On mượt mà giữa nội bộ và đám mây."
          },
          {
            "q": "Khi dùng chế độ **Password Hash Synchronization (PHS)** trong Entra Connect, dữ liệu mật khẩu nào được gửi lên đám mây?",
            "opts": [
              "Một giá trị băm đã được băm lại nhiều vòng có muối (salted SHA-256 hash của hash) — **KHÔNG BAO GIỜ gửi mật khẩu văn bản rõ**!",
              "Mật khẩu dạng văn bản rõ nguyên bản",
              "Không đồng bộ bất kỳ thông tin xác thực nào",
              "Tệp Word chứa mật khẩu"
            ],
            "ans": 0,
            "exp": "PHS còn giúp người dùng vẫn đăng nhập dịch vụ đám mây bình thường ngay cả khi đường mạng văn phòng tại chỗ bị đứt!"
          },
          {
            "q": "Trong môi trường thuần đám mây **Microsoft Entra ID** (không có AD DS tại chỗ), công cụ quản lý cấu hình và chính sách cho máy trạm Windows 11 tương đương với Group Policy (GPO) truyền thống tên là gì?",
            "opts": [
              "**Microsoft Intune** (MDM – Mobile Device Management)",
              "DHCP Scope",
              "DNS Forwarder",
              "RAID 5"
            ],
            "ans": 0,
            "exp": "Intune quản trị thiết bị hiện đại qua Internet mà không cần VPN về văn phòng."
          },
          {
            "q": "Tại sao máy chủ cài đặt **Microsoft Entra Connect** bắt buộc phải được bảo vệ ở cấp độ **Tier 0** (ngang hàng Domain Controller)?",
            "opts": [
              "Vì tài khoản đồng bộ của nó có quyền đọc thay đổi danh tính toàn Domain và đồng bộ đặc quyền lên hạ tầng đám mây của tổ chức!",
              "Vì nó cần nhiều màn hình",
              "Vì nó chạy Web công khai",
              "Vì nó làm máy chủ in"
            ],
            "ans": 0,
            "exp": "Bất kỳ thành phần nào kết nối sâu vào danh tính AD đều thuộc Tier 0."
          },
          {
            "q": "Chính sách bảo mật nổi bật trên **Microsoft Entra ID** cho phép ra quyết định thông minh kiểu *\"Nếu đăng nhập từ quốc gia lạ hoặc thiết bị chưa quản lý → Bắt buộc MFA hoặc Chặn truy cập\"* tên là gì?",
            "opts": [
              "**Conditional Access (Truy cập có điều kiện)**",
              "Directory Browsing",
              "Disk Quota",
              "Round Robin"
            ],
            "ans": 0,
            "exp": "Conditional Access là trái tim của kiến trúc bảo mật Zero Trust hiện đại."
          },
          {
            "q": "Mô hình **Hybrid Cloud** đặc biệt phù hợp với trường học và doanh nghiệp Việt Nam vì lý do nào?",
            "opts": [
              "Vẫn giữ được tốc độ LAN siêu nhanh, kiểm soát dữ liệu nội bộ trên Windows Server tại chỗ, đồng thời tận dụng được Email/Teams/MFA/Offsite Backup linh hoạt của đám mây",
              "Bắt buộc vứt bỏ toàn bộ máy chủ hiện có",
              "Không cần kết nối mạng LAN",
              "Miễn phí 100% mọi dung lượng máy chủ"
            ],
            "ans": 0,
            "exp": "Kết hợp thế mạnh của cả On-Premises lẫn Cloud."
          },
          {
            "q": "Tính năng **Azure File Sync** kết hợp với Windows File Server tại chỗ mang lại lợi ích gì?",
            "opts": [
              "Đồng bộ tập trung nhiều File Server ở các chi nhánh qua đám mây Azure Files và tự động đẩy tệp ít dùng lên mây (Cloud Tiering) để ổ đĩa tại chỗ không bao giờ đầy!",
              "Thay thế hoàn toàn Active Directory",
              "Cấp phát IP cho máy trạm",
              "Chặn USB"
            ],
            "ans": 0,
            "exp": "Rất hữu ích cho tổ chức có nhiều cơ sở cần dùng chung kho tài liệu đồng bộ."
          },
          {
            "q": "Trên **Windows Server 2025**, việc kết nối máy chủ tại chỗ vào **Azure Arc** giúp mở khóa tính năng vận hành đột phá nào đã học ở Chương 16?",
            "opts": [
              "**Hotpatching** (cài bản vá bảo mật hàng tháng không cần khởi động lại máy chủ!)",
              "SMBv1",
              "MBR 2 TB",
              "PPTP VPN"
            ],
            "ans": 0,
            "exp": "Kết hợp Azure Arc + Windows Server 2025 mang lại trải nghiệm vận hành hiện đại bậc nhất."
          }
        ],
        "summary": "Hybrid Cloud kết hợp ưu thế tốc độ nội bộ của Windows Server 2022/2025 với bảo mật MFA/SSO của Microsoft Entra ID và quản trị tập trung Azure Arc chính là tương lai thực tế của nghề quản trị hệ thống."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 19 – Quản trị Hệ thống Nâng cao",
      "questions": [
        {
          "q": "Hai vai trò FSMO cấp Forest duy nhất là gì?",
          "opts": [
            "**Schema Master** và **Domain Naming Master**",
            "PDC Emulator và RID Master",
            "RID Master và Infrastructure Master",
            "DNS và DHCP"
          ],
          "ans": 0,
          "exp": "3 vai trò còn lại thuộc cấp Domain."
        },
        {
          "q": "Vai trò FSMO nào chịu trách nhiệm đồng bộ thời gian NTP và xử lý đổi/khóa mật khẩu khẩn cấp của Domain?",
          "opts": [
            "**PDC Emulator**",
            "Schema Master",
            "Domain Naming Master",
            "Infrastructure Master"
          ],
          "ans": 0,
          "exp": "PDC Emulator là vai trò FSMO bận rộn nhất."
        },
        {
          "q": "Nếu Domain A tin cậy Domain B (One-Way Trust), tài khoản bên nào truy cập được tài nguyên bên nào?",
          "opts": [
            "Người dùng **Domain B** truy cập tài nguyên **Domain A**",
            "Người dùng Domain A truy cập tài nguyên Domain B",
            "Không bên nào truy cập được",
            "Chỉ áp dụng cho máy in"
          ],
          "ans": 0,
          "exp": "Tài nguyên tin Người dùng (A trusts B → B accesses A)."
        },
        {
          "q": "Trong cụm Failover Cluster 2 Node, thành phần trọng tài thứ 3 giúp ngăn chặn hiện tượng **Split-Brain** tên là gì?",
          "opts": [
            "**Witness** (Disk / File Share / Cloud Witness)",
            "DNS Cache",
            "DHCP Exclusion",
            "IIS Binding"
          ],
          "ans": 0,
          "exp": "Tạo tổng 3 phiếu bỏ phiếu Quorum quá bán."
        },
        {
          "q": "Tên mới của Azure Active Directory và nền tảng mở rộng quản trị đám mây xuống máy chủ Windows Server tại chỗ lần lượt là gì?",
          "opts": [
            "**Microsoft Entra ID** và **Azure Arc**",
            "Hyper-V và IIS",
            "WSUS và WSB",
            "RSAT và NLA"
          ],
          "ans": 0,
          "exp": "Hai trụ cột của kiến trúc Hybrid Cloud Microsoft."
        }
      ]
    }
  },
  {
    "id": 20,
    "title": "Chương 20. Dự án thực hành tổng hợp",
    "desc": "4 Dự án thực tế toàn diện: Mạng phòng máy trường THPT thông minh (school.example), Mạng doanh nghiệp SME, Hạ tầng Ảo hóa–Lưu trữ–Backup và Dự án tổng hợp cuối khóa.",
    "lessons": [
      {
        "id": 77,
        "title": "Bài 77. Xây dựng hệ thống mạng phòng máy tính trường học",
        "simId": "ws-sim-enterprise",
        "labModule": "topology",
        "objectives": [
          "Triển khai trọn vẹn **Dự án mẫu: Quản trị hệ thống mạng trường học thông minh (`school.example`)** với đầy đủ hạ tầng mạng, 7 máy chủ/thiết bị lõi, 3 phòng máy (120 PC học sinh mô phỏng), 20 PC giáo viên và 10 PC hành chính!",
          "Xây dựng đầy đủ **7 OU** (`BanGiamHieu`, `GiaoVien`, `HocSinh`, `HanhChinh`, `PhongMay01`, `PhongMay02`, `PhongMay03`), nhóm quyền AGDLP, DNS nội bộ, DHCP theo VLAN, File Server phân quyền + Quota, GPO phòng máy (chặn USB, khóa Control Panel, ổ đĩa mạng `S:`) và Backup 3-2-1.",
          "Kiểm chứng toàn bộ hệ thống bằng **Bộ chấm tự động cấu hình Lab** trong Windows Server Lab (100% dữ liệu giả lập `school.example`, không dùng bất kỳ thông tin thật nào!)."
        ],
        "coreTheory": [
          "**Kiến trúc Dự án 1 – Hệ thống mạng trường học thông minh (`school.example`)**:\n• **Hạ tầng lõi (Server VLAN `192.168.10.0/24`)**: `DC01` (`.10` – AD DS + DNS chính), `DNS01` (`.11`), `DHCP01` (`.12`), `FILE01` (`.13` – File Server + FSRM), `WEB01` (`.14` – IIS DMZ `portal.school.example`), `BK01` (`.15` – Backup Server) và Firewall biên `FW01` (`.1`).\n• **Phân mạng máy trạm**: VLAN 20 `192.168.20.0/24` (**3 Phòng máy tính – 120 máy học sinh**), VLAN 30 `192.168.30.0/24` (**20 máy Giáo viên**), VLAN 40 `192.168.40.0/24` (**10 máy Hành chính**).\n• **Active Directory 7 OU chuẩn**: `BanGiamHieu`, `GiaoVien`, `HocSinh`, `HanhChinh`, `PhongMay01`, `PhongMay02`, `PhongMay03` cùng các Security Group (`G_BanGiamHieu`, `G_GiaoVien`, `G_HocSinh`, `G_HanhChinh`)!",
          "**6 hạng mục nghiệm thu dự án trường học**:\n1. Toàn bộ 150 máy trạm nhận IP đúng VLAN qua DHCP (có Reservation cho máy in giáo vụ) và phân giải đúng `dc01`, `file01`, `portal.school.example`.\n2. File Server chia sẻ `TaiLieuChung` (GV Modify, HS Read), `DeThi` (chỉ GV & BGH, ẩn với HS bằng ABE!), `BaiTap_HS` (HS Modify + Hard Quota 500 MB + chặn `.exe`/`.mp4`).\n3. GPO `GPO-PhongMay` liên kết `PhongMay01..03`: chặn ổ đĩa USB, khóa Control Panel/regedit, hình nền nội quy, tự gắn ổ đĩa mạng `S:`.\n4. Chính sách mật khẩu Domain ≥ 10 ký tự, khóa 15 phút sau 5 lần sai.\n5. Website `https://portal.school.example` chạy IIS cổng 443 với SNI.\n6. Lịch sao lưu System State + dữ liệu `D:\\Shares` chuẩn 3-2-1 và kiểm tra không còn lỗi trong Event Viewer!"
        ],
        "versionDiff": "Toàn bộ dự án `school.example` được nạp sẵn như kịch bản mặc định trong **Windows Server Lab** để học sinh thực hành, tùy biến, lưu dự án `.json` và chấm điểm tự động ngay trên trình duyệt!",
        "glossary": [
          {
            "en": "school.example",
            "vi": "Tên miền giả lập chuẩn RFC 2606 dùng xuyên suốt dự án Trường học thông minh"
          },
          {
            "en": "VLAN Segmentation",
            "vi": "Phân tách lưu lượng Server, Phòng máy, Giáo viên và Hành chính thành 4 phân mạng riêng"
          },
          {
            "en": "Lab Lockdown GPO",
            "vi": "Bộ chính sách khóa chặt phòng máy học sinh chống virus USB và giữ ổn định phần mềm"
          },
          {
            "en": "End-to-End Verification",
            "vi": "Kiểm thử nghiệm thu toàn trình từ cấp IP, đăng nhập, phân quyền, GPO đến Backup"
          }
        ],
        "diagram": {
          "title": "Tổng quan Dự án Mạng Trường Học Thông Minh (school.example)",
          "nodes": [
            "FW01 (Biên) + DMZ: WEB01 (portal.school.example)",
            "Server VLAN .10.0/24: DC01, DNS01, DHCP01, FILE01, BK01",
            "7 OUs AD: BanGiamHieu, GiaoVien, HocSinh, HanhChinh, PhongMay01–03",
            "VLAN 20: 120 PC Học sinh • VLAN 30: 20 PC GV • VLAN 40: 10 PC HC",
            "Bảo vệ: GPO Chặn USB + ABE + Hard Quota + Backup 3-2-1"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Nạp Dự án Trường học thông minh (`school.example`)",
          "desc": "Toàn bộ 7 máy chủ, 7 OU, DNS, DHCP, File Server, GPO, IIS, Firewall và Sơ đồ mạng đều đang vận hành đồng bộ trong Lab!"
        },
        "steps": [
          "Mở **Windows Server Lab** và kiểm tra lần lượt các mô-đun của dự án `school.example`: Topology Designer → Active Directory (7 OU) → DNS → DHCP → File Server → Group Policy → IIS → Firewall → Backup.",
          "Thử dùng **PowerShell Lab** tạo thêm 1 tài khoản học sinh mới vào `OU=HocSinh`, thêm vào `G_HocSinh` rồi qua File Server đăng nhập thử kiểm tra quyền đọc `TaiLieuChung` và bị chặn ở `DeThi`!",
          "Xuất sơ đồ mạng trường học sang **SVG/PNG** và lưu tệp dự án `.json` về máy tính để nộp báo cáo."
        ],
        "powershell": {
          "cmd": "Get-ADOrganizationalUnit; Get-DhcpServerv4Scope; Get-DnsServerResourceRecord; Get-Service",
          "desc": "Kiểm kê nhanh toàn bộ cấu trúc OU, DHCP Scope, bản ghi DNS và dịch vụ của hệ thống mạng trường học."
        },
        "realExample": "Đây chính là bản thiết kế tham chiếu chuẩn để áp dụng thực tế cho phòng máy tin học trường THPT mà vẫn đảm bảo 100% dùng dữ liệu giả lập an toàn trên CodeHub!",
        "practiceBasic": {
          "level": "Vận dụng",
          "task": "Mở Windows Server Lab, hoàn thành kiểm tra nghiệm thu 6 hạng mục của dự án `school.example` và lưu bản dự án `.json`."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "task": "Mở rộng dự án `school.example`: thêm Phòng máy 04 (`OU=PhongMay04`, liên kết GPO khóa USB), thêm 1 máy chủ `APP01` (`192.168.10.16`), tạo bản ghi DNS `app01` và xuất ảnh sơ đồ mạng SVG."
        },
        "commonErrors": [
          {
            "err": "Đặt nhầm tất cả 150 máy học sinh, giáo viên và 6 máy chủ chung vào một mạng phẳng duy nhất không chia VLAN và không bật ABE trên File Server!",
            "fix": "Phân vùng VLAN rõ ràng + bật ABE + tách quyền NTFS theo nhóm `G_GiaoVien` và `G_HocSinh`."
          },
          {
            "err": "Đưa dữ liệu thật của trường học hoặc danh sách họ tên/CCCD học sinh thật vào bài thực hành công khai!",
            "fix": "Tuyệt đối chỉ sử dụng tên miền giả lập `school.example` và dữ liệu nhân tạo!"
          }
        ],
        "securityNotes": "Dự án trường học mẫu đảm bảo 4 lớp bảo mật cốt lõi: Chặn USB bằng GPO chống virus, Tách biệt quyền `DeThi` với ABE, Bật Firewall Inbound chuẩn và Sao lưu 3-2-1-1 độc lập.",
        "quiz": [
          {
            "q": "Trong dự án mẫu **Trường học thông minh (`school.example`)**, tại sao cần tạo 7 OU (`BanGiamHieu`, `GiaoVien`, `HocSinh`, `HanhChinh`, `PhongMay01..03`)?",
            "opts": [
              "Để phân tách chính sách Group Policy phù hợp cho từng đối tượng/phòng máy và ủy quyền quản trị cục bộ (ví dụ Reset mật khẩu học sinh)",
              "Vì Active Directory bắt buộc mọi Domain có đúng 7 OU",
              "Để giảm dung lượng ổ cứng",
              "Để thay thế DNS"
            ],
            "ans": 0,
            "exp": "Tổ chức OU khoa học là nền tảng của quản trị tập trung."
          },
          {
            "q": "Trên File Server `FILE01` của trường học, cấu hình chuẩn cho thư mục `DeThi` (chỉ Giáo viên và Ban Giám Hiệu truy cập, học sinh không nhìn thấy) là gì?",
            "opts": [
              "Tắt kế thừa NTFS (Convert), gỡ nhóm `G_HocSinh`, cấp `Modify` cho `G_GiaoVien`/`G_BanGiamHieu` và bật **Access-Based Enumeration (ABE)** trên Share!",
              "Cấp `Everyone = Full Control`",
              "Chỉ đổi tên thư mục thành `DeThi_An`",
              "Lưu vào thư mục `TaiLieuChung`"
            ],
            "ans": 0,
            "exp": "Kết hợp NTFS chặt + ABE bảo vệ tuyệt đối bảo mật đề thi."
          },
          {
            "q": "Trong mạng trường học gồm 120 máy học sinh (VLAN 20), 20 máy giáo viên (VLAN 30) và 10 máy hành chính (VLAN 40), để 1 máy chủ `DHCP01` ở Server VLAN (VLAN 10) cấp phát IP chuẩn cho cả 3 VLAN kia cần thiết lập gì trên Router?",
            "opts": [
              "Cấu hình **DHCP Relay Agent (`ip helper-address 192.168.10.12`)** trên các cổng giao diện của VLAN 20, 30, 40 và tạo 3 Scope tương ứng trên `DHCP01`",
              "Cắm dây mạng nối tắt tất cả các VLAN lại với nhau",
              "Đặt IP tĩnh bằng tay cho cả 150 máy",
              "Tắt Router đi"
            ],
            "ans": 0,
            "exp": "DHCP Relay + đa Scope là kiến trúc chuẩn cho mạng nhiều VLAN."
          },
          {
            "q": "Chính sách nào trong GPO Phòng máy (`PhongMay01..03`) ngăn hiệu quả nhất việc học sinh cắm USB lạ mang virus vào máy nhưng vẫn giữ chuột và bàn phím USB hoạt động?",
            "opts": [
              "*Removable Storage Access → All Removable Storage classes: Deny all access*",
              "Ngắt nguồn điện cổng USB trong BIOS",
              "Xóa trình điều khiển màn hình",
              "Tắt card mạng"
            ],
            "ans": 0,
            "exp": "Chặn đúng lớp thiết bị lưu trữ Storage."
          },
          {
            "q": "Để 120 học sinh không lưu phim/game làm đầy ổ đĩa File Server `FILE01`, hai tính năng nào của **FSRM** nên được triển khai đồng thời?",
            "opts": [
              "**Hard Quota (Auto Apply Template 500 MB/thư mục)** và **Active File Screening** chặn `.exe`, `.mp4`, `.mkv`, `.iso`",
              "Soft Quota 10 TB",
              "Directory Browsing",
              "SMBv1"
            ],
            "ans": 0,
            "exp": "Giữ File Server trường học luôn sạch và ổn định nhiều năm."
          },
          {
            "q": "Cổng thông tin điện tử `https://portal.school.example` trên `WEB01` nên được đặt ở phân vùng mạng nào để bảo vệ các máy chủ nội bộ như `DC01` và `FILE01`?",
            "opts": [
              "Vùng **DMZ** tách biệt qua Firewall biên `FW01`",
              "Cài chung trên máy chủ `DC01`",
              "Cài trên máy học sinh số 1",
              "Không cần Firewall"
            ],
            "ans": 0,
            "exp": "Cô lập Web Server công khai trong DMZ là nguyên tắc an toàn cơ bản."
          },
          {
            "q": "Với 120 máy tính học sinh ở VLAN 20 (`192.168.20.0/24`), nếu đặt dải DHCP Scope `.50 – .220` (171 IP), liệu có đủ dự phòng cho 120 máy và mở rộng thêm không?",
            "opts": [
              "Hoàn toàn dư dả (còn trống hơn 50 IP dự phòng) đồng thời chừa sạch dải `.1 – .49` cho Gateway, Switch, Access Point và Máy in đặt IP tĩnh/Reservation!",
              "Thiếu IP nghiêm trọng",
              "Bị trùng với IP `.1` của Gateway",
              "Không dùng được cho Windows 11"
            ],
            "ans": 0,
            "exp": "Quy hoạch dải IP sạch sẽ tránh xung đột ngay từ đầu."
          },
          {
            "q": "Tại sao trong toàn bộ dự án mẫu trên CodeHub, tên miền được chọn là **`school.example`** với toàn bộ dữ liệu nhân tạo?",
            "opts": [
              "Tuân thủ chuẩn **RFC 2606** (`.example` dành riêng cho giáo dục/tài liệu) và bảo vệ tuyệt đối quyền riêng tư, không sử dụng dữ liệu thật của bất kỳ trường học hay cá nhân nào!",
              "Vì không biết đặt tên gì khác",
              "Vì Windows chỉ nhận mỗi chữ `example`",
              "Để kết nối ra Internet thật"
            ],
            "ans": 0,
            "exp": "Tôn trọng quyền riêng tư dữ liệu thật là chuẩn mực bắt buộc."
          },
          {
            "q": "Khi một giáo viên muốn lưu lại danh sách điểm hoặc giáo án dùng chung ở Phòng máy 01 rồi sang Phòng máy 03 mở tiếp, tính năng nào của hệ thống giúp việc này tự động 100%?",
            "opts": [
              "Đăng nhập tài khoản Domain `gv_...@school.example` (SSO) + GPP Drive Maps tự động gắn ổ đĩa mạng `S:` / `H:` trỏ về `FILE01`!",
              "Tự chép ra đĩa CD mang theo",
              "Nhờ IT gõ lệnh mỗi tiết học",
              "Gửi qua Bluetooth"
            ],
            "ans": 0,
            "exp": "Mang lại trải nghiệm trường học thông minh hiện đại thực sự."
          },
          {
            "q": "Hạng mục nào sau đây đảm bảo trường học vẫn khôi phục được toàn bộ dữ liệu học tập và Active Directory ngay cả khi phòng máy chủ gặp sự cố cháy nổ hay Ransomware?",
            "opts": [
              "Hệ thống sao lưu **3-2-1-1-0** (System State + `D:\\Shares`, có bản Offsite/Immutable) kết hợp **diễn tập DRP định kỳ**",
              "Chỉ cần dùng RAID 0",
              "Chỉ cần đặt hình nền đẹp",
              "Tắt toàn bộ mật khẩu"
            ],
            "ans": 0,
            "exp": "Backup 3-2-1-1-0 + DRP là lớp bảo hiểm cuối cùng của mọi hệ thống."
          }
        ],
        "summary": "Dự án 1 kết tinh toàn bộ kiến thức mạng, AD 7 OU, DNS, DHCP, File Server, GPO phòng máy, IIS và Backup thành một hệ thống mạng trường học thông minh hoàn chỉnh."
      },
      {
        "id": 78,
        "title": "Bài 78. Xây dựng hệ thống mạng doanh nghiệp vừa và nhỏ",
        "simId": "ws-sim-enterprise",
        "labModule": "topology",
        "objectives": [
          "Thiết kế hoàn chỉnh hạ tầng CNTT cho **Doanh nghiệp vừa và nhỏ (SME – 80 nhân viên, 2 chi nhánh)** với tính dự phòng (2 Domain Controller `DC01/DC02`, DHCP Failover, VPN Site-to-Site / Remote Access VPN + MFA).",
          "Áp dụng chuẩn phân quyền **AGDLP** cho 5 phòng ban (Ban Giám Đốc, Kế toán, Nhân sự, Kinh doanh, Kỹ thuật), bật **SMB Encryption** cho thư mục Kế toán/Nhân sự và phân tầng bảo mật **Tier 0 / Tier 1 / Tier 2**.",
          "Triển khai Web nội bộ + Cổng khách hàng HTTPS trên IIS (DMZ) và giám sát tập trung bằng Windows Admin Center / PowerShell Health Check."
        ],
        "coreTheory": [
          "**Bài toán Dự án 2 – Doanh nghiệp SME (`corp.example`, 80 nhân viên)**: khác với phòng máy trường học, mạng doanh nghiệp yêu cầu cao hơn về **tính liên tục 24/7 (không có SPOF)**, **bảo mật tuyệt đối dữ liệu tài chính/nhân sự** và **hỗ trợ nhân viên kinh doanh làm việc từ xa qua VPN + MFA**!",
          "Kiến trúc chuẩn hóa doanh nghiệp SME:\n1. **Dự phòng lõi (Zero SPOF)**: **02 Domain Controller (`DC01` Desktop + `DC02` Server Core)** đồng bộ AD & AD-Integrated DNS; **DHCP Failover (Load Balance 50/50)** để mất 1 máy chủ không làm rớt bất kỳ dịch vụ lõi nào.\n2. **Bảo vệ dữ liệu nhạy cảm**: File Server áp dụng **AGDLP**, bật **ABE** và bật **SMB Encryption (AES-256)** riêng cho 2 thư mục `KeToan$` và `NhanSu$`! Áp dụng **Windows LAPS** trên 100% laptop Windows 11 của nhân viên + **BitLocker** chống mất cắp laptop!\n3. **Làm việc từ xa an toàn**: Triển khai **IKEv2 / SSTP VPN + NPS + MFA** (tuyệt đối đóng cổng RDP 3389 ra ngoài Internet!) và kết nối **Microsoft Entra Connect** cho Email/Teams.\n4. **Phân tách bảo mật**: DMZ cho máy chủ Web IIS (`https://www.corp.example`), Management VLAN + PAW cho quản trị viên Tier 0!",
          "Chi phí đầu tư tối ưu: toàn bộ 6–8 máy chủ chạy trên **2 máy chủ vật lý Hyper-V** có **Hyper-V Replica** hoặc **Failover Cluster 2 Node + Cloud Witness**!"
        ],
        "versionDiff": "Trên Windows Server 2022/2025, doanh nghiệp SME còn có thể dùng **SMB over QUIC** (hỗ trợ cả bản Standard trên Server 2025!) giúp nhân viên kinh doanh truy cập File Server an toàn từ mọi nơi chỉ qua UDP 443 mà không cần mở VPN truyền thống!",
        "glossary": [
          {
            "en": "SME Infrastructure",
            "vi": "Hạ tầng CNTT chuẩn cho doanh nghiệp vừa và nhỏ cân bằng chi phí và độ tin cậy"
          },
          {
            "en": "Zero SPOF",
            "vi": "Thiết kế loại bỏ điểm lỗi đơn bằng dự phòng tối thiểu 2 DC, 2 DNS và DHCP Failover"
          },
          {
            "en": "Data Classification",
            "vi": "Phân loại mức độ mật của dữ liệu (Công khai / Nội bộ / Mật) để áp dụng mã hóa phù hợp"
          },
          {
            "en": "BitLocker + LAPS",
            "vi": "Bộ đôi bảo vệ laptop nhân viên chống lộ dữ liệu khi mất máy và chống di chuyển ngang"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Hạ tầng Doanh nghiệp SME Chuẩn (Zero SPOF)",
          "nodes": [
            "2 Host Hyper-V (Cluster/Replica + Cloud Witness)",
            "Dự phòng Lõi: DC01 + DC02 (Core) + DHCP Failover",
            "Bảo mật Dữ liệu: File Server AGDLP + SMB Encryption + BitLocker",
            "Truy cập Từ xa: VPN (IKEv2/SSTP) + MFA / SMB over QUIC",
            "DMZ: Web IIS HTTPS (TLS 1.3) + Backup 3-2-1-1 Offsite"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Sơ đồ mạng + File Server + Active Directory + Firewall",
          "desc": "Tùy biến sơ đồ và cấu hình dự án doanh nghiệp SME hoàn chỉnh trong Windows Server Lab."
        },
        "steps": [
          "Dùng **Network Topology Designer** thiết kế mô hình mạng doanh nghiệp có 2 DC, 1 File Server, 1 Web Server (DMZ), 1 Firewall biên và 3 phòng ban.",
          "Dùng **Network Calculator (VLSM)** chia dải `10.10.0.0/22` hợp lý cho Server VLAN, DMZ, 5 phòng ban và VPN Pool.",
          "Kiểm tra cấu hình Firewall biên: chỉ mở TCP 443 (HTTPS DMZ + SSTP VPN) hoặc UDP 500/4500 (IKEv2), chặn tuyệt đối TCP 3389 và TCP 445 từ Internet!"
        ],
        "powershell": {
          "cmd": "Get-ADDomainController -Filter * | Select-Object Name, IPv4Address, IsGlobalCatalog, OperatingSystem",
          "desc": "Xác nhận doanh nghiệp đã có tối thiểu 2 Domain Controller hoạt động song song (loại bỏ SPOF)."
        },
        "realExample": "Một công ty kế toán 80 nhân viên triển khai 2 máy chủ Hyper-V chạy 2 DC + File Server bật SMB Encryption + BitLocker trên toàn bộ laptop Windows 11: khi 1 nhân viên bị mất cắp laptop tại sân bay, IT lập tức vô hiệu hóa tài khoản AD và thu hồi phiên đăng nhập — toàn bộ dữ liệu trên ổ cứng laptop được BitLocker khóa cứng an toàn 100%!",
        "practiceBasic": {
          "level": "Vận dụng",
          "task": "Chia dải IP bằng công cụ **VLSM** trong Network Calculator cho doanh nghiệp gồm: Kinh doanh (45 máy), Kỹ thuật (30 máy), Kế toán & Nhân sự (20 máy), Server VLAN (14 máy), DMZ (6 máy)."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "task": "Xây dựng trên Windows Server Lab cấu trúc OU, nhóm AGDLP và phân quyền thư mục `KeToan` (chỉ Kế toán + Giám đốc, bật ABE, chặn nhóm Kinh doanh) rồi kiểm thử đăng nhập tài khoản mô phỏng."
        },
        "commonErrors": [
          {
            "err": "Chỉ đầu tư 1 máy chủ vật lý duy nhất cho toàn công ty dù đã mua đủ phần mềm dự phòng bên trong!",
            "fix": "Nếu 1 máy chủ vật lý cháy nguồn/bo mạch chủ thì mọi VM bên trong đều tắt cùng lúc — doanh nghiệp cần tối thiểu **2 Host vật lý** chạy song song."
          },
          {
            "err": "Cho phép nhân viên truy cập thẳng vào ổ đĩa `\\\\FILE01\\KeToan` từ nhà bằng cách mở chuyển tiếp cổng `TCP 445` ra Internet!",
            "fix": "Mở cổng TCP 445 ra Internet là lỗi bảo mật chí mạng (thậm chí hầu hết ISP đã chặn cổng 445); phải đi qua **VPN + MFA** hoặc **SMB over QUIC (UDP 443)**!"
          }
        ],
        "securityNotes": "Áp dụng bắt buộc **BitLocker** cho 100% laptop nhân viên di chuyển bên ngoài (lưu Recovery Key tự động vào Active Directory/Entra ID) và **MFA** cho mọi truy cập từ xa!",
        "quiz": [
          {
            "q": "Để loại bỏ **Điểm lỗi đơn (SPOF)** đối với xác thực đăng nhập và phân giải tên miền trong doanh nghiệp SME, yêu cầu tối thiểu là gì?",
            "opts": [
              "Triển khai tối thiểu **02 Domain Controller** tích hợp DNS (`DC01` và `DC02`) đặt trên 2 máy chủ vật lý khác nhau",
              "Chỉ cần 1 DC có 2 màn hình",
              "Tăng dung lượng ổ đĩa trên 1 DC duy nhất",
              "Chuyển sang Workgroup"
            ],
            "ans": 0,
            "exp": "Đặt 2 DC trên 2 Host vật lý riêng biệt đảm bảo mất 1 Host toàn công ty vẫn làm việc bình thường."
          },
          {
            "q": "Để bảo vệ dữ liệu trên **laptop Windows 11** của nhân viên kinh doanh nếu không may bị thất lạc hoặc mất cắp ngoài đường, công nghệ mã hóa nào của Windows là bắt buộc?",
            "opts": [
              "**BitLocker Drive Encryption** (tự động sao lưu Recovery Key vào Active Directory / Entra ID qua GPO)",
              "Directory Browsing",
              "DHCP Reservation",
              "DNS CNAME"
            ],
            "ans": 0,
            "exp": "BitLocker ngăn kẻ trộm đọc dữ liệu dù tháo ổ SSD sang máy tính khác."
          },
          {
            "q": "Với 2 thư mục cực kỳ nhạy cảm là `KeToan` và `NhanSu` trên File Server, ngoài phân quyền NTFS + ABE, nên bật thêm tính năng nào của SMB 3.1.1?",
            "opts": [
              "**SMB Encryption (AES-256)** để mã hóa dữ liệu ngay trên đường truyền mạng LAN",
              "SMBv1",
              "Guest Anonymous Read",
              "Tắt NTFS"
            ],
            "ans": 0,
            "exp": "Ngăn chặn nghe lén gói tin tài chính/bảng lương bên trong mạng nội bộ."
          },
          {
            "q": "Cách nào AN TOÀN và HIỆN ĐẠI trên **Windows Server 2025 Standard/Datacenter** cho phép nhân viên kinh doanh từ xa truy cập File Server mà không mở cổng TCP 445 ra Internet?",
            "opts": [
              "Dùng **VPN + MFA** hoặc dùng **SMB over QUIC (UDP 443 mã hóa TLS 1.3)**",
              "Mở Port Forwarding cổng TCP 445 thẳng ra Internet",
              "Mở cổng Telnet 23",
              "Gửi toàn bộ ổ D: qua trang web công khai"
            ],
            "ans": 0,
            "exp": "Không bao giờ mở thẳng TCP 445 hay TCP 3389 ra Internet!"
          },
          {
            "q": "Mô hình **DHCP Failover (Load Balance 50/50)** giữa `DC01` và `DC02` trong doanh nghiệp SME mang lại lợi ích gì?",
            "opts": [
              "Cả hai máy chủ cùng chia sẻ cấp phát IP và đồng bộ bảng Lease cho nhau; nếu 1 máy chủ bảo trì, máy còn lại lập tức gánh 100% việc cấp IP không gây xung đột",
              "Tự động chia lại Subnet Mask",
              "Tăng gấp đôi số lượng IP trong `/24` lên 512 IP",
              "Tắt nhu cầu dùng Gateway"
            ],
            "ans": 0,
            "exp": "Loại bỏ hoàn toàn điểm lỗi đơn của dịch vụ DHCP."
          },
          {
            "q": "Trong doanh nghiệp có 5 phòng ban, việc áp dụng **Windows LAPS** trên toàn bộ 80 máy Windows 11 giúp ngăn chặn kịch bản tấn công nào?",
            "opts": [
              "Kẻ tấn công chiếm được 1 laptop rồi dùng mật khẩu Local Admin giống hệt nhau để đăng nhập ngang hàng vào 79 máy còn lại (Lateral Movement)",
              "Chặn mất điện văn phòng",
              "Chặn lỗi gõ sai chính tả",
              "Chặn hỏng ổ cứng SSD"
            ],
            "ans": 0,
            "exp": "Mỗi máy có 1 mật khẩu Local Admin ngẫu nhiên riêng tự động xoay vòng."
          },
          {
            "q": "Để 2 văn phòng (Trụ sở chính và Chi nhánh) của doanh nghiệp kết nối mạng nội bộ với nhau liên tục 24/7 qua Internet an toàn, ta triển khai loại VPN nào?",
            "opts": [
              "**Site-to-Site VPN (IPsec/IKEv2)** giữa 2 Firewall/Router biên của hai văn phòng",
              "Chia sẻ Wi-Fi không mật khẩu",
              "FTP công khai",
              "Chỉ dùng Bluetooth"
            ],
            "ans": 0,
            "exp": "Site-to-Site VPN giúp nhân viên ở Chi nhánh dùng tài nguyên Trụ sở mượt như ngồi cùng tòa nhà."
          },
          {
            "q": "Khi thiết kế phần cứng cho 2 máy chủ Hyper-V chạy dự phòng trong doanh nghiệp SME, công suất CPU và RAM của MỖI máy chủ nên được tính toán tối thiểu theo nguyên tắc **N+1** như thế nào?",
            "opts": [
              "Mỗi máy chủ bình thường chỉ nên chạy tải khoảng **≤ 40–50%** để khi 1 Host gặp sự cố, 1 Host còn lại vẫn đủ RAM và CPU gánh trọn toàn bộ 100% máy ảo của cả hai!",
              "Mỗi máy chạy sẵn 98% RAM mới tiết kiệm",
              "Chỉ cần mua 1 máy chủ duy nhất",
              "Không cần tính dung lượng RAM"
            ],
            "ans": 0,
            "exp": "Nguyên tắc dự phòng N+1 đảm bảo Failover diễn ra thực sự chứ không bị treo vì thiếu RAM!"
          },
          {
            "q": "Trên Firewall biên của doanh nghiệp SME, cổng nào sau đây BẮT BUỘC phải **CHẶN** từ Internet đi vào mạng nội bộ?",
            "opts": [
              "**TCP 3389 (RDP)**, **TCP 445 (SMB)**, **TCP/UDP 389 (LDAP)**, **TCP 5985 (WinRM)** và **TCP 1433 (SQL)**",
              "TCP 443 đi vào Web Server trong DMZ",
              "Các gói phản hồi của kết nối Outbound hợp lệ",
              "Cổng VPN IKEv2 đã cấu hình MFA"
            ],
            "ans": 0,
            "exp": "Mọi dịch vụ nội bộ tuyệt đối không bao giờ mở thẳng ra Internet."
          },
          {
            "q": "Vì sao doanh nghiệp SME nên kết hợp **GPO + Microsoft Security Baseline** ngay từ ngày đầu đưa máy trạm Windows 11 vào Domain?",
            "opts": [
              "Đảm bảo 100% máy tính nhân viên đồng bộ chuẩn bảo mật (Firewall, BitLocker, Screen Lock, Defender, LAPS) ngay lập tức khi Join Domain mà không bỏ sót máy nào",
              "Để làm máy khởi động chậm hơn",
              "Để cấm nhân viên gửi email",
              "Để bỏ qua bản vá hàng tháng"
            ],
            "ans": 0,
            "exp": "Chuẩn hóa tự động từ đầu tiết kiệm rất nhiều chi phí xử lý sự cố về sau."
          }
        ],
        "summary": "Hạ tầng doanh nghiệp SME chuẩn kết hợp 2 Host dự phòng (Zero SPOF), 2 DC, AGDLP + SMB Encryption, BitLocker + LAPS và VPN + MFA giúp doanh nghiệp vận hành liên tục và an toàn tuyệt đối."
      },
      {
        "id": 79,
        "title": "Bài 79. Xây dựng hệ thống máy chủ ảo hóa, lưu trữ và sao lưu",
        "simId": "ws-sim-hyperv",
        "labModule": "hyperv",
        "objectives": [
          "Thiết kế tích hợp 3 tầng hạ tầng cốt lõi của trung tâm dữ liệu mini: **Ảo hóa Hyper-V (Gen 2 + Virtual Switch + Live Migration/Replica)** + **Lưu trữ RAID/Storage Spaces (NTFS/ReFS)** + **Sao lưu 3-2-1-1-0 (RPO/RTO)**.",
          "Thực hành phân bổ tài nguyên vật lý chuẩn xác (CPU, RAM, RAID 1 cho OS Host, RAID 10/ReFS cho kho VHDX, Dedicated Backup Disk + Offsite).",
          "Kiểm thử mô phỏng chuỗi kịch bản sự cố kép: **Hỏng 1 ổ đĩa RAID** (hệ thống vẫn chạy!) → **Tạo Checkpoint bảo trì** → **Sự cố xóa nhầm dữ liệu** → **Phục hồi từ bản Backup đạt đúng RPO/RTO**!"
        ],
        "coreTheory": [
          "**Bài toán Dự án 3 – Thiết kế Trung tâm dữ liệu ảo hóa, lưu trữ và sao lưu bền vững**: một kỹ sư hệ thống giỏi biết ghép đúng từng công nghệ vào đúng lớp nhiệm vụ để chúng bảo vệ chéo lẫn nhau mà không chồng chéo hay bỏ hổng:\n• **Lớp 1 – Phần cứng & Lưu trữ (Chống hỏng đĩa vật lý)**: 2 SSD RAID 1 (NTFS) cho hệ điều hành **Hyper-V Host (Server Core)**; 4–6 SSD/NVMe **RAID 10** hoặc **Storage Spaces Mirror** định dạng **ReFS (64 KB cluster)** cho kho đĩa ảo `.vhdx` — tận dụng **Integrity Streams** chống hỏng bit và **Block Cloning** sao chép/gộp Checkpoint siêu tốc!\n• **Lớp 2 – Ảo hóa & Tính sẵn sàng (Chống hỏng máy chủ vật lý)**: Toàn bộ máy ảo **Generation 2** (UEFI, Secure Boot, vTPM), tách riêng `vSwitch-Management` (cho Host), `vSwitch-LAN` (External SET cho dịch vụ) và `vSwitch-Replica` (riêng cho đồng bộ **Hyper-V Replica** hoặc **Failover Cluster** giữa 2 Host!).\n• **Lớp 3 – Sao lưu 3-2-1-1-0 (Chống xóa nhầm, Ransomware & Thảm họa)**: Bản sao lưu máy chủ Backup độc lập ngoài Domain (không Join AD chung để tránh bị đánh cắp cùng tài khoản Domain Admin!) + **1 bản Offsite / Immutable** + **diễn tập Restore hàng quý**!",
          "**Điểm tinh hoa bảo mật**: Máy chủ Backup (`BK01`) nên được đặt ở **Workgroup độc lập** (hoặc Forest quản trị riêng) với mật khẩu riêng biệt + MFA, tách khỏi Active Directory chính — ngay cả trong kịch bản tồi tệ nhất khi AD chính bị chiếm quyền, kẻ tấn công vẫn KHÔNG thể dùng Domain Admin để xóa các bản sao lưu trên `BK01`!"
        ],
        "versionDiff": "Trên Windows Server 2025, sự kết hợp **ReFS Native Deduplication & Compression + Hyper-V Gen 2 + NVMe cải tiến + Hotpatching** mang lại hiệu năng lưu trữ ảo hóa và mật độ máy ảo cao vượt trội so với các thế hệ trước.",
        "glossary": [
          {
            "en": "Storage Tiering",
            "vi": "Phân tầng lưu trữ: đặt dữ liệu nóng (VM/CSDL) trên NVMe/SSD và dữ liệu nguội/Backup trên HDD dung lượng lớn"
          },
          {
            "en": "Out-of-Band Backup Server",
            "vi": "Đặt máy chủ Backup tách khỏi AD Domain chính để kẻ tấn công chiếm Domain vẫn không xóa được Backup"
          },
          {
            "en": "Fixed VHDX on ReFS",
            "vi": "Tổ hợp tối ưu nhất về hiệu năng và độ bền cho các máy ảo Production trên Hyper-V"
          },
          {
            "en": "Recovery Drill",
            "vi": "Buổi diễn tập phục hồi máy ảo thực tế lên môi trường cô lập (Private Switch) để kiểm chứng bản Backup"
          }
        ],
        "diagram": {
          "title": "Kiến trúc 3 Lớp Tích Hợp: Lưu trữ – Ảo hóa – Sao lưu Bất biến",
          "nodes": [
            "Lớp 1 Lưu trữ: RAID 1 (OS Host) + RAID 10/ReFS 64KB (Kho VHDX)",
            "Lớp 2 Ảo hóa: 2 Host Hyper-V Server Core + Gen 2 VMs + SET Switch",
            "Lớp Dự phòng HA: Failover Cluster (Cloud Witness) / Hyper-V Replica",
            "Lớp 3 Sao lưu: BK01 Tách khỏi AD + Bản Immutable Offsite (3-2-1-1-0)",
            "Kiểm chứng: Diễn tập Restore VM lên Private Switch định kỳ!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Kết hợp 3 mô-đun: Ổ đĩa & RAID + Hyper-V + Sao lưu & Phục hồi",
          "desc": "Thực hành liên hoàn trên cả 3 mô-đun để kiểm chứng độ bền của toàn bộ kiến trúc hạ tầng!"
        },
        "steps": [
          "Mở mô-đun **Ổ đĩa & RAID** trong Windows Server Lab: cấu hình mảng **RAID 10 (4×4 TB = 8 TB khả dụng)** định dạng **ReFS**, thử giả lập hỏng 1 ổ đĩa xác nhận mảng vẫn sống sót!",
          "Mở mô-đun **Hyper-V**: tạo 3 máy ảo Gen 2 (`DC01`, `FILE01`, `WEB01`), gắn External Switch, tạo Checkpoint thử nghiệm rồi khôi phục.",
          "Mở mô-đun **Sao lưu & Phục hồi**: thiết lập lịch sao lưu toàn diện (Full + Incremental), giả lập mất dữ liệu và khôi phục đạt chuẩn RPO/RTO!"
        ],
        "powershell": {
          "cmd": "Get-VM; Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, Size; Get-WBSummary",
          "desc": "Kiểm tra tổng hợp đồng thời cả 3 tầng: Máy ảo Hyper-V, Sức khỏe đĩa vật lý và Trạng thái Sao lưu!"
        },
        "realExample": "Khi diễn tập khôi phục định kỳ hàng quý, quản trị viên khôi phục thử máy ảo `DC01` và `FILE01` từ bản sao lưu lên một **Private Virtual Switch** cô lập hoàn toàn — kiểm tra đăng nhập và mở tệp thành công 100% mà không hề làm ảnh hưởng hệ thống đang chạy thật!",
        "practiceBasic": {
          "level": "Vận dụng",
          "task": "Trên Windows Server Lab, thực hiện kịch bản liên hoàn 3 bước: (1) Thiết lập RAID 10 + test hỏng 1 ổ; (2) Tạo & khởi động 1 VM mới trên Hyper-V + tạo Checkpoint; (3) Chạy 1 bản Backup và Restore thành công."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "task": "Giải thích vì sao một máy chủ **Backup Server (`BK01`)** chuyên dụng trong doanh nghiệp được khuyến nghị **KHÔNG Join vào cùng Active Directory Domain** đang được nó sao lưu!"
        },
        "commonErrors": [
          {
            "err": "Join máy chủ Backup `BK01` vào chung Domain `school.example` và cấp quyền quản trị kho Backup cho nhóm `Domain Admins` → khi kẻ tấn công chiếm được Domain Admin, việc đầu tiên chúng làm là đăng nhập `BK01` xóa sạch toàn bộ bản sao lưu rồi mới kích hoạt Ransomware!",
            "fix": "Tách hoàn toàn máy chủ Backup và kho lưu trữ Immutable khỏi Active Directory chính với tài khoản riêng + MFA!"
          },
          {
            "err": "Diễn tập phục hồi bản Backup của `DC01` nhưng lại gắn nhầm vào **External Virtual Switch** nối thẳng ra mạng LAN thật gây xung đột hai `DC01` trùng IP và phá hỏng AD!",
            "fix": "Mọi bài diễn tập Restore máy ảo BẮT BUỘC phải gắn vào một **Private Virtual Switch** cô lập hoàn toàn khỏi mạng sản xuất!"
          }
        ],
        "securityNotes": "Cô lập danh tính Backup Server + Immutable Storage + Diễn tập Restore trên Private Switch là 3 bí quyết bảo vệ dữ liệu tối thượng của các kiến trúc sư hạ tầng hàng đầu.",
        "quiz": [
          {
            "q": "Tại sao các chuyên gia an ninh mạng khuyên **KHÔNG nên Join máy chủ Backup chuyên dụng (`BK01`) vào chung Active Directory Domain** mà nó đang sao lưu?",
            "opts": [
              "Để ngay cả trong kịch bản xấu nhất khi kẻ tấn công chiếm được tài khoản `Domain Admin`, chúng vẫn không thể dùng tài khoản đó đăng nhập vào `BK01` để xóa sạch toàn bộ bản sao lưu!",
              "Vì Windows Server không cho Join máy chủ Backup",
              "Để tăng tốc độ mạng LAN",
              "Để tiết kiệm 1 địa chỉ IP"
            ],
            "ans": 0,
            "exp": "Tách biệt ranh giới tin cậy (Trust Boundary) của hạ tầng Backup là quy tắc vàng chống Ransomware."
          },
          {
            "q": "Khi muốn **diễn tập kiểm thử phục hồi (Restore Drill)** một máy ảo Domain Controller `DC01` từ bản sao lưu để kiểm chứng bản backup dùng được mà KHÔNG làm sập mạng thật, phải gắn máy ảo khôi phục đó vào loại Virtual Switch nào?",
            "opts": [
              "**Private Virtual Switch** cô lập hoàn toàn khỏi mạng LAN sản xuất",
              "External Virtual Switch nối thẳng ra LAN thật",
              "Cắm thẳng ra Internet công cộng",
              "Không cần tạo máy ảo"
            ],
            "ans": 0,
            "exp": "Gắn nhầm External Switch sẽ gây trùng IP và phá vỡ mạng thật ngay lập tức!"
          },
          {
            "q": "Tổ hợp lưu trữ nào được đánh giá tối ưu nhất cho phân vùng chứa các tệp đĩa ảo `.vhdx` sản xuất của Hyper-V?",
            "opts": [
              "**RAID 10 (hoặc Storage Spaces Mirror)** + Hệ thống tệp **ReFS (64 KB cluster)** + Đĩa ảo **Fixed VHDX**",
              "RAID 0 + FAT32 + Dynamic VHD cũ",
              "1 ổ HDD đơn lẻ + MBR + FAT16",
              "Ổ đĩa USB gắn ngoài"
            ],
            "ans": 0,
            "exp": "Vừa đạt IOPS cao, chịu lỗi phần cứng tốt, vừa có Integrity Streams và Block Cloning siêu tốc."
          },
          {
            "q": "Hệ điều hành của máy chủ vật lý **Hyper-V Host** nên được cài trên phân vùng riêng như thế nào?",
            "opts": [
              "Cài **Windows Server Core** lên mảng **RAID 1 (2 ổ SSD riêng)** định dạng **NTFS**, tách biệt hoàn toàn với mảng dữ liệu chứa máy ảo VHDX",
              "Cài chung trên mảng RAID 0 chứa toàn bộ máy ảo",
              "Cài lên thẻ nhớ SD",
              "Cài chung với Web Server công khai"
            ],
            "ans": 0,
            "exp": "Tách biệt OS Host và kho VM giúp dễ dàng cài lại Host mà không mất dữ liệu các máy ảo."
          },
          {
            "q": "Trong kiến trúc 3 lớp bảo vệ, từng lớp **RAID 10**, **Failover Cluster** và **Backup 3-2-1-1** lần lượt chống lại loại sự cố nào?",
            "opts": [
              "RAID 10 chống **hỏng ổ đĩa vật lý** • Cluster chống **hỏng máy chủ vật lý** • Backup 3-2-1-1 chống **xóa nhầm, Ransomware và thảm họa tòa nhà**",
              "Cả ba đều chỉ chống hỏng ổ đĩa",
              "RAID chống Ransomware còn Backup chống hỏng quạt",
              "Cluster thay thế hoàn toàn cả RAID lẫn Backup"
            ],
            "ans": 0,
            "exp": "Mỗi lớp bảo vệ một kịch bản rủi ro khác nhau — không lớp nào thay thế hoàn toàn lớp nào."
          },
          {
            "q": "Kỹ thuật **Storage Tiering** trong Storage Spaces tối ưu chi phí và hiệu năng như thế nào?",
            "opts": [
              "Kết hợp tầng SSD/NVMe siêu nhanh cho dữ liệu truy cập nóng (hot data) và tầng HDD dung lượng lớn giá rẻ cho dữ liệu ít dùng (cold data), hệ thống tự động di chuyển khối dữ liệu theo tần suất truy cập",
              "Bắt buộc mua 100% ổ HDD tốc độ chậm",
              "Xóa dữ liệu ít dùng sau 1 tuần",
              "Tắt toàn bộ bộ nhớ Cache"
            ],
            "ans": 0,
            "exp": "Tối ưu hoàn hảo giữa tốc độ và chi phí đầu tư trên mỗi Terabyte."
          },
          {
            "q": "Nếu một máy chủ Hyper-V vật lý có 4 card mạng, cách phân bổ mạng nào chuẩn mực nhất cho cụm ảo hóa sản xuất?",
            "opts": [
              "Tách riêng mạng **Host Management**, mạng **VM Traffic (External SET)** và mạng **Live Migration / Storage / Heartbeat** trên các card/VLAN độc lập",
              "Gộp tất cả vào 1 dây mạng tốc độ 100 Mbps duy nhất",
              "Rút bỏ 3 card mạng cất tủ",
              "Dùng chung Wi-Fi với khách"
            ],
            "ans": 0,
            "exp": "Tránh hiện tượng sao lưu hoặc Live Migration chiếm hết băng thông làm rớt kết nối của người dùng."
          },
          {
            "q": "Vì sao khi sao lưu máy ảo Hyper-V đang chạy (như `DC01`, `SQL01`), giải pháp sao lưu PHẢI hỗ trợ **VSS Application-Consistent Backup** thay vì chỉ copy thô tệp `.vhdx`?",
            "opts": [
              "VSS phối hợp với dịch vụ bên trong Guest VM tạm dừng ghi sạch bộ đệm giao dịch trước khi chụp ảnh đĩa, đảm bảo CSDL/AD khi phục hồi không bị hỏng cấu trúc!",
              "Để giảm kích thước tệp xuống 1 KB",
              "Vì tệp `.vhdx` không thể copy được",
              "Để tự động đổi tên máy ảo"
            ],
            "ans": 0,
            "exp": "Crash-consistent backup dễ gây lỗi cho cơ sở dữ liệu có giao dịch cao."
          },
          {
            "q": "Lợi ích của việc bật **ReFS Native Deduplication & Compression** trên kho lưu trữ máy ảo Windows Server 2025 là gì?",
            "opts": [
              "Giảm đáng kể dung lượng thực chiếm dụng khi lưu hàng chục máy ảo chạy cùng hệ điều hành Windows Server / Windows 11 có nhiều khối dữ liệu hệ thống giống hệt nhau!",
              "Làm giảm số lượng máy ảo được tạo",
              "Xóa bỏ mọi bản Checkpoint",
              "Thay thế card mạng 10 Gbps"
            ],
            "ans": 0,
            "exp": "Tiết kiệm rất lớn chi phí ổ SSD/NVMe cao cấp."
          },
          {
            "q": "Mục tiêu cốt lõi của việc đo đạc thời gian khôi phục trong buổi **Recovery Drill** định kỳ là gì?",
            "opts": [
              "Chứng minh bằng số liệu thực tế rằng bản Backup nguyên vẹn không lỗi và đội ngũ IT có thể khôi phục thành công trong giới hạn **RPO / RTO** đã cam kết",
              "Chỉ để ghi báo cáo cho đủ thủ tục",
              "Để làm đầy ổ cứng",
              "Để kiểm tra tốc độ gõ phím"
            ],
            "ans": 0,
            "exp": "Chỉ có kiểm thử thực tế mới bảo chứng khả năng phục hồi khi thảm họa thật xảy ra."
          }
        ],
        "summary": "Kết hợp chặt chẽ 3 lớp Lưu trữ (RAID 10 + ReFS), Ảo hóa (Hyper-V Gen 2 + HA) và Sao lưu bất biến (3-2-1-1-0 tách khỏi AD) kiến tạo nên một hạ tầng máy chủ gần như không thể đánh gục."
      },
      {
        "id": 80,
        "title": "Bài 80. Dự án quản trị hệ thống tổng hợp và đánh giá cuối khóa",
        "simId": "ws-sim-enterprise",
        "labModule": "troubleshoot",
        "objectives": [
          "Tổng hợp toàn diện toàn bộ kiến thức **20 Chương – 80 Bài học** từ mạng TCP/IP & VLSM, Windows Server 2019/2022/2025, AD DS, DNS, DHCP, File Server, GPO, IIS, PowerShell, Hyper-V, Firewall, Backup 3-2-1-1 đến Giám sát, Xử lý sự cố, FSMO, Failover Cluster và Hybrid Cloud!",
          "Hoàn thành **Dự án Tổng hợp Cuối khóa (Capstone)** trên Windows Server Lab (thiết kế Topology + cấu hình AD/DNS/DHCP/File/GPO/IIS/Hyper-V/Firewall/Backup + tự động hóa PowerShell + xử lý sạch sự cố Troubleshooting Lab).",
          "Chinh phục **Bài kiểm tra năng lực Quản trị Hệ thống Windows Server Cuối khóa (30 câu tổng hợp)** để đánh giá toàn diện năng lực của bản thân!"
        ],
        "coreTheory": [
          "Chúc mừng bạn đã hoàn thành trọn vẹn hành trình **20 Chương – 80 Bài học** môn **Quản trị hệ thống – Windows Server** trên Học viện CodeHub! Từ một người mới làm quen với địa chỉ IP và kiến trúc Client–Server, giờ đây bạn đã nắm trọn bản đồ kỹ thuật của một **Chuyên viên Quản trị Hệ thống (System Administrator)** chuyên nghiệp.",
          "**Bảng kiểm nghiệm thu Dự án Tổng hợp Cuối khóa (Capstone Checklist)** thực hiện ngay trên **Windows Server Lab**:\n1. **Kiến trúc & Quy hoạch mạng**: Chia mạng con VLSM không chồng lấn; vẽ hoàn chỉnh sơ đồ mạng trên **Network Topology Designer** (0 lỗi trùng IP, thông mạch mọi phân vùng, xuất ảnh SVG/PNG).\n2. **Danh tính & Dịch vụ lõi**: Domain `school.example` (hoặc miền doanh nghiệp giả lập), đủ OU + User + Security Group AGDLP, máy trạm Windows 11 Join Domain thành công; DNS đủ Forward + Reverse + A/CNAME/MX/PTR/SRV; DHCP Scope + Exclusion + Reservation + Options 003/006/015 hoạt động chuẩn.\n3. **Tài nguyên, Chính sách & Web**: File Server bật ABE + quyền Share/NTFS đúng chuẩn + Hard Quota; GPO liên kết đúng OU + kiểm chứng `gpresult`; IIS chạy Website HTTPS cổng 443 + SNI + AppPool riêng.\n4. **Tự động hóa, Ảo hóa, Bảo mật & Dự phòng**: Thực thi thành công kịch bản PowerShell; Hyper-V Gen 2 + Virtual Switch + Checkpoint; RAID 5/6/10 + Backup 3-2-1-1-0; Firewall chặn cổng quản trị từ ngoài; vượt qua các kịch bản **Troubleshooting Lab** và **Auto-Grader**!",
          "Hãy chuyển ngay sang thẻ **Đề kiểm tra cuối khóa (30 câu)** và **Windows Server Lab** để hoàn thành bài đánh giá năng lực tổng kết khóa học!"
        ],
        "versionDiff": "Nền tảng kiến thức Windows Server 2019 / 2022 / 2025 + Windows 11 + PowerShell + Hybrid Cloud Azure Arc / Entra ID trong khóa học này bám sát sát sườn khung năng lực chứng chỉ quốc tế **Microsoft Certified: Windows Server Hybrid Administrator Associate (AZ-800 & AZ-801)**!",
        "glossary": [
          {
            "en": "AZ-800 & AZ-801",
            "vi": "Hai kỳ thi chứng chỉ quốc tế chính thức của Microsoft dành cho Windows Server Hybrid Administrator"
          },
          {
            "en": "Capstone Project",
            "vi": "Dự án tổng hợp cuối khóa kết hợp mọi dịch vụ mạng, bảo mật, tự động hóa và xử lý sự cố"
          },
          {
            "en": "Documentation & Handover",
            "vi": "Tài liệu hóa sơ đồ mạng, quy hoạch IP, bảng phân quyền và Runbook bàn giao vận hành"
          },
          {
            "en": "Continuous Learning",
            "vi": "Tinh thần tự học liên tục theo sự phát triển của Windows Server, PowerShell và Cloud"
          }
        ],
        "diagram": {
          "title": "Bản đồ Năng lực Toàn diện của Chuyên viên Quản trị Windows Server",
          "nodes": [
            "Nền tảng Mạng: OSI, IPv4/IPv6, VLSM, VLAN, Routing",
            "Hạ tầng Lõi: AD DS, OU, GPO, DNS, DHCP, File Server, IIS",
            "Tự động hóa & Ảo hóa: PowerShell, Hyper-V, RAID/ReFS",
            "An ninh & Bền vững: Firewall, LAPS, Tier 0/1/2, Backup 3-2-1-1",
            "Nâng cao & Hybrid: Event Log, RCA, FSMO, Cluster, Entra ID / Arc"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Hoàn thiện Dự án Capstone & Xuất tệp .JSON + Ảnh Sơ đồ SVG",
          "desc": "Sử dụng đầy đủ 13 mô-đun Lab, PowerShell Lab, Topology Designer, Network Calculator và 30 bài Troubleshooting!"
        },
        "steps": [
          "Mở **Windows Server Lab**, chọn 1 trong **4 Dự án Tổng hợp Cuối khóa (Capstone)** ở danh sách dự án.",
          "Triển khai trọn vẹn cấu hình trên tất cả các mô-đun Lab, kiểm chứng bằng hệ thống **Chấm tự động** và giải tối thiểu 10 tình huống **Troubleshooting Lab**.",
          "Quay lại trang khóa học thực hiện **Đề kiểm tra năng lực Quản trị Hệ thống Cuối khóa (30 câu)** và lưu lại kết quả!"
        ],
        "powershell": {
          "cmd": "Get-ComputerInfo; Get-Service; Get-ADUser; Get-DhcpServerv4Scope; Get-DnsServerResourceRecord; Get-VM; Get-WinEvent",
          "desc": "Chuỗi tổng kiểm tra toàn diện toàn bộ hạ tầng máy chủ mô phỏng trước khi bàn giao nghiệm thu dự án cuối khóa!"
        },
        "realExample": "Sau khi hoàn thiện khóa học và thực hành thuần thục trên Windows Server Lab, bạn đã sẵn sàng xây dựng hồ sơ dự án thực tế (Portfolio gồm sơ đồ mạng SVG, bảng quy hoạch VLSM, kịch bản PowerShell và tài liệu DRP) hoặc tự tin ôn thi chứng chỉ quốc tế **AZ-800 / AZ-801**!",
        "practiceBasic": {
          "level": "Vận dụng",
          "task": "Hoàn thành tối thiểu 1 trong 4 Dự án Capstone cuối khóa trên Windows Server Lab và xuất tệp dự án `.json` + sơ đồ mạng `.svg`."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "task": "Đạt tối thiểu 80% điểm **Đề kiểm tra năng lực Cuối khóa (30 câu)** và hoàn thành ít nhất 15/30 tình huống **Troubleshooting Lab** trên Windows Server Lab."
        },
        "commonErrors": [
          {
            "err": "Chỉ cấu hình cho chạy xong mà không viết tài liệu bàn giao (sơ đồ IP, danh sách OU/Group, bảng Firewall, lịch Backup và mật khẩu DSRM ngoại tuyến).",
            "fix": "Một hệ thống chưa được tài liệu hóa là một hệ thống chưa hoàn thiện; luôn xuất sơ đồ Topology và lưu hồ sơ cấu hình sạch sẽ!"
          },
          {
            "err": "Bỏ quên kiểm thử toàn trình từ góc nhìn người dùng cuối (đăng nhập Windows 11, mở ổ đĩa mạng, mở Website HTTPS, kiểm tra chặn USB).",
            "fix": "Luôn nghiệm thu End-to-End bằng cả công cụ kỹ thuật lẫn tài khoản người dùng giả lập!"
          }
        ],
        "securityNotes": "Luôn tuân thủ nguyên tắc đạo đức nghề nghiệp quản trị hệ thống: bảo mật dữ liệu tổ chức, tôn trọng quyền riêng tư người dùng, không dùng công cụ kích hoạt trái phép và không bao giờ thử nghiệm trái phép trên mạng ngoài phạm vi được ủy quyền!",
        "quiz": [
          {
            "q": "Hai mã kỳ thi chứng chỉ quốc tế chính thức của Microsoft tương ứng với lộ trình quản trị **Windows Server Hybrid Administrator Associate** là gì?",
            "opts": [
              "**AZ-800** và **AZ-801**",
              "IC3 GS3 và MOS Word",
              "HTML1 và CSS2",
              "SQL-101 và CAD-202"
            ],
            "ans": 0,
            "exp": "AZ-800 tập trung vận hành hạ tầng lõi; AZ-801 tập trung bảo mật, HA, Backup, Monitoring và Migration."
          },
          {
            "q": "Khi thiết kế một hệ thống mạng mới hoàn toàn từ đầu cho trường học hoặc doanh nghiệp, thứ tự triển khai chuẩn xác nhất là gì?",
            "opts": [
              "Quy hoạch IP/VLAN/Firewall → Cài đặt & Cấu hình nền Windows Server → Dựng AD DS & DNS → Cấu hình DHCP → File Server/GPO/IIS → Hardening, Backup 3-2-1-1 & Giám sát",
              "Cài IIS và tạo Website trước khi đặt địa chỉ IP",
              "Áp dụng GPO trước khi cài Active Directory",
              "Cấu hình Backup trước khi cài hệ điều hành"
            ],
            "ans": 0,
            "exp": "Triển khai đúng thứ tự phụ thuộc tránh lỗi dây chuyền và tiết kiệm rất nhiều thời gian."
          },
          {
            "q": "Tổ hợp 4 biện pháp nào tạo nên hàng rào chống **Ransomware** vững chắc nhất cho hạ tầng Windows Server hiện đại?",
            "opts": [
              "Đóng cổng RDP 3389 ra Internet (dùng VPN+MFA) + Vá lỗi định kỳ (Hotpatching/Update) + Phân tầng Tier 0/1/2 (LAPS + Protected Users) + **Backup 3-2-1-1-0 bất biến/tách AD**",
              "Chỉ cài thêm hình nền chống virus",
              "Chỉ dùng RAID 5 là đủ 100%",
              "Mở cổng 445 ra Internet cho tiện sao lưu"
            ],
            "ans": 0,
            "exp": "Phòng thủ chiều sâu đa lớp (Defense in Depth) là nguyên lý an ninh mạng cốt lõi."
          },
          {
            "q": "Khi người dùng báo đồng thời không truy cập được Website nội bộ lẫn không đăng nhập được bằng tài khoản mới, cặp công cụ nào nên dùng đầu tiên để chẩn đoán?",
            "opts": [
              "**Event Viewer (`Get-WinEvent`)** kết hợp bộ lệnh mạng **`ipconfig /all`, `nslookup`, `Test-NetConnection`**",
              "Microsoft Paint và Calculator",
              "Disk Cleanup và Defragment",
              "WordPad"
            ],
            "ans": 0,
            "exp": "Chẩn đoán dựa trên bằng chứng nhật ký và kiểm tra kết nối cổng thực tế."
          },
          {
            "q": "Để bảo đảm 100% tính tuân thủ cấu hình bảo mật đồng nhất trên 150 máy trạm Windows 11 và dễ dàng thay đổi tập trung chỉ trong vài phút, công nghệ nền tảng nào của AD được dùng?",
            "opts": [
              "**Group Policy (GPO)** kết hợp **Microsoft Security Baseline** và **OU phân cấp hợp lý**",
              "Đi từng máy cắm USB sửa tay",
              "Nhắn tin hướng dẫn từng người tự làm",
              "Tắt Active Directory"
            ],
            "ans": 0,
            "exp": "Quản trị tập trung bằng GPO là sức mạnh vô địch của Windows Domain."
          },
          {
            "q": "Trong phân quyền File Server qua mạng SMB, công thức tính **Quyền hiệu lực cuối cùng** chuẩn nhất là gì?",
            "opts": [
              "Cộng dồn Allow trong Share, cộng dồn Allow trong NTFS, áp dụng **Explicit Deny thắng mọi Allow**, sau đó lấy phần **hạn chế hơn giữa Share và NTFS**",
              "Chỉ cần xem Share Permissions là đủ",
              "Allow luôn thắng Deny",
              "Cấp `Everyone = Full Control` cho mọi thư mục"
            ],
            "ans": 0,
            "exp": "Nắm chắc Effective Access đảm bảo phân quyền không bao giờ lọt lỗ hổng."
          },
          {
            "q": "Để tự động hóa quản trị hàng chục máy chủ Windows Server 2022/2025 một cách nhẹ nhàng, nhanh chóng và an toàn hơn mở hàng chục phiên RDP, chuyên gia sử dụng cặp công cụ nào?",
            "opts": [
              "**PowerShell Remoting (`Invoke-Command` qua WinRM/JEA)** và **Windows Admin Center (WAC)**",
              "Telnet và FTP",
              "SMBv1 và PPTP",
              "MSPaint và Notepad"
            ],
            "ans": 0,
            "exp": "Tự động hóa và quản trị tập trung là chìa khóa vận hành quy mô lớn."
          },
          {
            "q": "Sự khác biệt then chốt giữa **RAID**, **Failover Clustering** và **Sao lưu 3-2-1-1** trong hồ sơ thiết kế hạ tầng là gì?",
            "opts": [
              "RAID chịu lỗi **ổ đĩa** • Failover Cluster chịu lỗi **máy chủ vật lý** • Backup 3-2-1-1 khôi phục **dữ liệu trước xóa nhầm, Ransomware và thảm họa**",
              "Ba công nghệ hoàn toàn giống nhau, chọn 1 trong 3 là đủ",
              "RAID thay thế hoàn toàn Cluster và Backup",
              "Backup làm tăng tốc độ đọc đĩa"
            ],
            "ans": 0,
            "exp": "Một kiến trúc trưởng thành luôn thiết kế đủ cả 3 lớp bảo vệ độc lập này."
          },
          {
            "q": "Trước khi bàn giao nghiệm thu một dự án quản trị hệ thống cho nhà trường hoặc doanh nghiệp, bộ hồ sơ bàn giao tối thiểu cần có những gì?",
            "opts": [
              "Sơ đồ mạng Topology, bảng quy hoạch IP/VLAN, tài liệu cấu trúc AD/OU/Group/GPO, danh sách quy tắc Firewall, lịch Backup & tài liệu DRP Runbook (có bản lưu ngoại tuyến)",
              "Chỉ gửi 1 dòng tin nhắn \"Đã xong\"",
              "Không cần tài liệu để giữ bí mật riêng mình",
              "Ghi mật khẩu Admin lên bảng tin công khai"
            ],
            "ans": 0,
            "exp": "Tài liệu hóa chuyên nghiệp đảm bảo hệ thống vận hành bền vững lâu dài."
          },
          {
            "q": "Vì sao **Windows Server Lab trên Học viện CodeHub** ghi rõ là công cụ mô phỏng giáo dục độc lập và chạy hoàn toàn cục bộ trong trình duyệt?",
            "opts": [
              "Để học sinh, sinh viên thực hành an toàn mọi thao tác quản trị (kể cả xóa đối tượng, tắt dịch vụ, gây lỗi đĩa/mạng) mà không ảnh hưởng thiết bị thật, không cần máy chủ đắt tiền và không lộ dữ liệu thật!",
              "Vì trình duyệt tự biến thành máy chủ Microsoft thật",
              "Để kết nối tự động vào máy chủ công ty khác",
              "Để thu thập mật khẩu cá nhân"
            ],
            "ans": 0,
            "exp": "An toàn, trung thực, trực quan và dễ tiếp cận cho mọi người học Việt Nam!"
          }
        ],
        "summary": "Hoàn thành 80 bài học và Dự án Tổng hợp Cuối khóa đánh dấu bước trưởng thành vững chắc trên con đường trở thành chuyên viên quản trị hệ thống Windows Server và hạ tầng mạng chuyên nghiệp!"
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 20 – Dự án Quản trị Hệ thống Tổng hợp",
      "questions": [
        {
          "q": "Trong dự án Trường học thông minh `school.example`, 3 công cụ nào phối hợp chặt chẽ để quản lý 120 máy trạm học sinh an toàn, không dính virus USB và không bị đầy ổ File Server?",
          "opts": [
            "**GPO (Chặn Removable Storage + Khóa UI)** + **FSRM (Hard Quota + File Screening)** + **ABE & NTFS Permissions**",
            "SMBv1 + FAT32 + Workgroup",
            "PPTP + Telnet + RAID 0",
            "Tắt Firewall + Everyone Full Control"
          ],
          "ans": 0,
          "exp": "Bộ ba bảo vệ toàn diện phòng máy tính hiện đại."
        },
        {
          "q": "Để loại bỏ điểm lỗi đơn (SPOF) cho doanh nghiệp SME, tối thiểu cần bao nhiêu Domain Controller trên bao nhiêu máy chủ vật lý?",
          "opts": [
            "Tối thiểu **2 Domain Controller** trên **2 máy chủ vật lý độc lập** (kèm DHCP Failover)",
            "1 DC trên 1 ổ cứng",
            "1 DC cài chung với Web công khai",
            "0 DC"
          ],
          "ans": 0,
          "exp": "Dự phòng cả phần cứng lẫn dịch vụ lõi."
        },
        {
          "q": "Tại sao máy chủ Backup (`BK01`) nên tách biệt khỏi Active Directory Domain chính và dùng kho lưu trữ bất biến (Immutable)?",
          "opts": [
            "Ngăn kẻ tấn công nếu chiếm được tài khoản Domain Admin vẫn không thể xóa hay mã hóa các bản sao lưu dự phòng",
            "Để giảm tốc độ sao lưu",
            "Vì Windows cấm Backup máy chủ Domain",
            "Để không cần đặt mật khẩu"
          ],
          "ans": 0,
          "exp": "Tách biệt ranh giới tin cậy bảo vệ tuyến phòng thủ cuối cùng."
        },
        {
          "q": "Khi diễn tập phục hồi máy ảo Domain Controller từ bản Backup, phải gắn máy ảo đó vào loại Hyper-V Virtual Switch nào?",
          "opts": [
            "**Private Virtual Switch** cô lập hoàn toàn khỏi mạng thật",
            "External Virtual Switch nối thẳng ra LAN thật",
            "Cắm trực tiếp ra Internet",
            "Không gắn Switch"
          ],
          "ans": 0,
          "exp": "Tránh gây xung đột IP và phá hỏng AD đang vận hành."
        },
        {
          "q": "Hai mã chứng chỉ quản trị hệ thống Windows Server lai chính thức của Microsoft là gì?",
          "opts": [
            "**AZ-800** và **AZ-801**",
            "MOS và IC3",
            "A+ và HTML",
            "SQL và CAD"
          ],
          "ans": 0,
          "exp": "Bộ đôi chứng chỉ chuẩn quốc tế cho Windows Server Hybrid Administrator."
        }
      ]
    }
  }
];
window.WS_FINAL_EXAM = {
  "title": "Đề Kiểm Tra Năng Lực Quản Trị Hệ Thống Windows Server Cuối Khóa (30 Câu – 20 Chương)",
  "durationMinutes": 45,
  "passingScore": 70,
  "questions": [
    {
      "q": "[Ch.1] Khác biệt bản quyền ảo hóa cốt lõi giữa Windows Server **Standard** và **Datacenter** là gì?",
      "opts": [
        "Standard cho phép tối đa 2 máy ảo Windows Server (2 OSE)/giấy phép; Datacenter cho phép KHÔNG GIỚI HẠN máy ảo trên máy chủ vật lý đó kèm S2D/SDN",
        "Standard không cài được AD DS",
        "Datacenter không có GUI",
        "Hai bản giống nhau hoàn toàn"
      ],
      "ans": 0,
      "exp": "Datacenter tối ưu khi mật độ máy ảo trên Host cao."
    },
    {
      "q": "[Ch.2] Mạng con `192.168.20.70/26` có Network Address, Broadcast Address và số Host khả dụng là gì?",
      "opts": [
        "Network `192.168.20.64`, Broadcast `192.168.20.127`, 62 Host khả dụng",
        "Network `192.168.20.0`, Broadcast `192.168.20.255`, 254 Host",
        "Network `192.168.20.64`, Broadcast `192.168.20.95`, 30 Host",
        "Network `192.168.20.68`, Broadcast `192.168.20.71`, 2 Host"
      ],
      "ans": 0,
      "exp": "Bước nhảy `/26` = 64 → khối `64..127` ($2^6 - 2 = 62$ host)."
    },
    {
      "q": "[Ch.2] Địa chỉ `169.254.33.12` (APIPA) trên máy trạm Windows 11 báo hiệu sự cố nào?",
      "opts": [
        "Máy trạm không liên lạc được với DHCP Server nên tự gán IP cục bộ",
        "Máy trạm đang chạy rất nhanh",
        "Địa chỉ của Domain Controller",
        "Địa chỉ Public Internet"
      ],
      "ans": 0,
      "exp": "Kiểm tra ngay cáp mạng, dịch vụ DHCP, Authorize hoặc DHCP Relay Agent."
    },
    {
      "q": "[Ch.3] Công cụ menu phím số tự động chạy ngay khi đăng nhập vào **Windows Server 2022/2025 Server Core** là gì?",
      "opts": [
        "`SConfig`",
        "`Regedit`",
        "`MSPaint`",
        "`WinWord`"
      ],
      "ans": 0,
      "exp": "SConfig giúp đặt tên máy, IP tĩnh, Join Domain, bật RDP cực nhanh trên Server Core."
    },
    {
      "q": "[Ch.3] Mức lệch đồng hồ tối đa mặc định mà xác thực Kerberos cho phép giữa máy trạm và Domain Controller là bao nhiêu?",
      "opts": [
        "**5 phút**",
        "5 giờ",
        "5 ngày",
        "60 phút"
      ],
      "ans": 0,
      "exp": "Vì thế đồng bộ NTP và đúng múi giờ UTC+7 là bắt buộc."
    },
    {
      "q": "[Ch.4] Giao thức nền tảng được **Windows Admin Center** và **Server Manager** dùng để quản trị máy chủ từ xa (Agentless) là gì?",
      "opts": [
        "**WinRM** (PowerShell Remoting, cổng TCP 5985/5986)",
        "Telnet (TCP 23)",
        "FTP (TCP 21)",
        "SMBv1"
      ],
      "ans": 0,
      "exp": "WinRM là chuẩn quản trị từ xa bảo mật của Windows."
    },
    {
      "q": "[Ch.5] Ranh giới bảo mật cao nhất của Active Directory là gì, và tệp CSDL lõi lưu đối tượng AD tên là gì?",
      "opts": [
        "**Forest** và tệp **`C:\\Windows\\NTDS\\NTDS.dit`**",
        "OU và tệp `hosts`",
        "Workgroup và tệp `index.html`",
        "Site và tệp `dhcp.txt`"
      ],
      "ans": 0,
      "exp": "Forest là Security Boundary; NTDS.dit là kho lưu trữ lõi."
    },
    {
      "q": "[Ch.6] Theo mô hình phân quyền chuẩn **AGDLP**, trình tự gán quyền đúng là gì?",
      "opts": [
        "Account → Global Group → Domain Local Group → Permission",
        "Account → Permission → OU → Global Group",
        "OU → Global Group → Account",
        "Domain Local → Account → Permission"
      ],
      "ans": 0,
      "exp": "Tách biệt nhóm vai trò (Global) và nhóm tài nguyên (Domain Local)."
    },
    {
      "q": "[Ch.6] Phiên bản Windows 11 nào KHÔNG thể Join vào Active Directory Domain, và lỗi hay gặp nhất khi Join báo *\"AD DC could not be contacted\"* là do đâu?",
      "opts": [
        "**Windows 11 Home** không hỗ trợ Join Domain; lỗi trên thường do máy trạm **trỏ sai DNS Server** (trỏ ra `8.8.8.8` thay vì DNS nội bộ)",
        "Windows 11 Pro; lỗi do thiếu loa",
        "Windows 11 Enterprise; lỗi do thiếu Word",
        "Mọi bản đều không Join được"
      ],
      "ans": 0,
      "exp": "DNS nội bộ chứa bản ghi SRV định vị Domain Controller."
    },
    {
      "q": "[Ch.7] Tên chuẩn của **Reverse Lookup Zone** cho mạng `192.168.30.0/24` và loại bản ghi lưu bên trong vùng đó là gì?",
      "opts": [
        "`30.168.192.in-addr.arpa` và bản ghi **`PTR`**",
        "`192.168.30.in-addr.arpa` và bản ghi `A`",
        "`30.168.192.ip6.arpa` và bản ghi `MX`",
        "`school.example` và bản ghi `SRV`"
      ],
      "ans": 0,
      "exp": "Đảo ngược octet mạng + `in-addr.arpa` chứa các bản ghi PTR."
    },
    {
      "q": "[Ch.7] Với 2 bản ghi `MX` có Priority `10` và `30`, máy chủ nào được ưu tiên nhận Email trước?",
      "opts": [
        "Máy chủ có Priority **`10`** (giá trị nhỏ hơn có độ ưu tiên cao hơn)",
        "Máy chủ có Priority `30`",
        "Ngẫu nhiên",
        "Cả hai bị bỏ qua"
      ],
      "ans": 0,
      "exp": "Priority thấp = ưu tiên cao."
    },
    {
      "q": "[Ch.8] Bốn bước bắt tay cấp phát IP của DHCP theo đúng thứ tự là gì và chạy ở cổng UDP nào?",
      "opts": [
        "**Discover → Offer → Request → Acknowledge (DORA)** trên **UDP 67 (Server) / UDP 68 (Client)**",
        "Request → Discover → ACK → Offer trên TCP 80",
        "SYN → SYN-ACK → ACK trên TCP 445",
        "Query → Cache → Reply trên UDP 53"
      ],
      "ans": 0,
      "exp": "Nhớ rõ DORA và yêu cầu Authorize DHCP trong AD."
    },
    {
      "q": "[Ch.8] Ba mã DHCP Options **`003`**, **`006`** và **`015`** lần lượt cấp thông số nào?",
      "opts": [
        "`003` Default Gateway • `006` DNS Servers • `015` DNS Domain Name",
        "`003` DNS • `006` Gateway • `015` Subnet Mask",
        "`003` MAC • `006` NTP • `015` HTTP",
        "Cả ba cấp mật khẩu"
      ],
      "ans": 0,
      "exp": "Option 003 phải cấu hình ở mức Scope Options cho từng VLAN."
    },
    {
      "q": "[Ch.9] Với **4 ổ đĩa × 4 TB** cấu hình **RAID 5**, dung lượng khả dụng là bao nhiêu và chịu hỏng tối đa mấy ổ? RAID có thay thế Backup không?",
      "opts": [
        "**12 TB** khả dụng, chịu hỏng **1 ổ**; và **RAID TUYỆT ĐỐI KHÔNG THAY THẾ Backup**!",
        "16 TB, chịu 0 ổ; thay thế Backup hoàn toàn",
        "8 TB, chịu 2 ổ; chống được Ransomware",
        "4 TB, chịu 3 ổ; không cần Backup"
      ],
      "ans": 0,
      "exp": "RAID chỉ chịu lỗi phần cứng ổ đĩa, không chống xóa nhầm hay Ransomware."
    },
    {
      "q": "[Ch.9] Hệ thống tệp nào được khuyến nghị cho phân vùng chứa kho đĩa ảo **Hyper-V (`.vhdx`)** nhờ **Block Cloning** và **Integrity Streams**?",
      "opts": [
        "**ReFS** (còn ổ hệ điều hành `C:` vẫn bắt buộc dùng **NTFS**)",
        "FAT32",
        "exFAT",
        "NTFS không hỗ trợ Boot"
      ],
      "ans": 0,
      "exp": "Chọn đúng NTFS vs ReFS theo vai trò phân vùng."
    },
    {
      "q": "[Ch.10] User `an` truy cập thư mục qua mạng với Share Permission = `Change` và NTFS Permission = `Read` (và thuộc nhóm khác có NTFS `Modify`, nhưng riêng `an` bị gắn `Explicit Deny Write`). Quyền hiệu lực cuối cùng của `an` là gì?",
      "opts": [
        "**Read** (Tổng NTFS Allow = Modify, nhưng `Explicit Deny Write` chặn quyền ghi/sửa; giao với Share Change còn lại chỉ đọc Read)",
        "Modify",
        "Full Control",
        "Bị chặn cả đọc lẫn ghi"
      ],
      "ans": 0,
      "exp": "Explicit Deny luôn thắng mọi Allow trên quyền bị từ chối."
    },
    {
      "q": "[Ch.10] Di chuyển (`Move`) một tệp trong CÙNG một phân vùng NTFS sẽ làm gì với quyền NTFS của tệp đó?",
      "opts": [
        "**Giữ nguyên** quyền NTFS cũ (chỉ Copy hoặc Move sang phân vùng khác mới kế thừa quyền thư mục đích)",
        "Kế thừa quyền thư mục đích",
        "Xóa sạch quyền",
        "Tự chuyển thành Everyone Full Control"
      ],
      "ans": 0,
      "exp": "Quy tắc vàng NTFS Copy vs Move."
    },
    {
      "q": "[Ch.11] Thứ tự áp dụng Group Policy chuẩn **LSDOU** là gì, và khi Domain GPO bật **Enforced** còn OU con bật **Block Inheritance** thì ai thắng?",
      "opts": [
        "Local → Site → Domain → OU; **Enforced thắng Block Inheritance**",
        "OU → Domain → Site → Local; Block Inheritance thắng Enforced",
        "Domain thắng mọi thứ kể cả không bật Enforced",
        "Local thắng mọi cấp"
      ],
      "ans": 0,
      "exp": "Enforced dùng cho chính sách bắt buộc toàn miền."
    },
    {
      "q": "[Ch.11] Để áp dụng chính sách mật khẩu mạnh hơn (≥ 16 ký tự) riêng cho nhóm `Domain Admins` so với mặc định Domain (10 ký tự), ta dùng gì?",
      "opts": [
        "**Fine-Grained Password Policy (PSO)** gắn vào Security Group",
        "Tạo GPO mật khẩu gắn vào OU Admin",
        "Chỉnh tệp `hosts`",
        "Chỉnh DHCP Scope"
      ],
      "ans": 0,
      "exp": "GPO mật khẩu chỉ áp ở cấp Domain; muốn theo nhóm dùng PSO."
    },
    {
      "q": "[Ch.12] Khi Website IIS báo **`HTTP 503 Service Unavailable`** cần kiểm tra thành phần nào đầu tiên, và công nghệ nào cho phép nhiều Website HTTPS dùng chung 1 IP cổng 443?",
      "opts": [
        "Kiểm tra **Application Pool** (thường đang Stopped); công nghệ chạy nhiều chứng chỉ HTTPS trên 1 IP:443 là **SNI (Server Name Indication)**",
        "Kiểm tra chuột; dùng SMBv1",
        "Kiểm tra ổ DVD; dùng ARP",
        "Kiểm tra màn hình; dùng NAT"
      ],
      "ans": 0,
      "exp": "Nắm chắc AppPool + SNI là chìa khóa vận hành IIS."
    },
    {
      "q": "[Ch.13] Trong PowerShell, lý do không đặt `Format-Table` ngay trước `Export-Csv` và toán tử so sánh \"Bằng\" chuẩn là gì?",
      "opts": [
        "`Format-Table` phá hủy cấu trúc đối tượng gốc (phải tuân thủ *Filter Left, Format Right*); toán tử so sánh bằng là **`-eq`**",
        "Không có lý do gì; toán tử bằng là `==`",
        "`Export-Csv` không chạy được với Pipeline; dùng `=`",
        "Phải đặt `Format-Table` ở đầu lệnh"
      ],
      "ans": 0,
      "exp": "Dùng `Select-Object ... | Export-Csv -NoTypeInformation`."
    },
    {
      "q": "[Ch.14] Để cài máy ảo **Windows 11** trên Hyper-V cần chọn thế hệ nào và bật gì? Muốn cô lập hoàn toàn phòng Lab DHCP không lọt ra LAN thật lẫn Host chọn Virtual Switch nào?",
      "opts": [
        "**Generation 2** + bật **vTPM**; chọn **Private Virtual Switch**",
        "Generation 1 + tắt Secure Boot; chọn External Switch",
        "Generation 1; chọn Internal Switch",
        "Generation 2; chọn External Switch"
      ],
      "ans": 0,
      "exp": "Private Switch cô lập tuyệt đối chỉ cho các VM bên trong thấy nhau."
    },
    {
      "q": "[Ch.15] Phương án truy cập quản trị từ xa an toàn nhất thay thế việc mở cổng **RDP 3389** trực tiếp ra Internet là gì?",
      "opts": [
        "Đi qua **VPN (IKEv2/SSTP) có MFA** hoặc **Remote Desktop Gateway (HTTPS 443)** + bật **NLA** + giới hạn IP trên Firewall",
        "Đổi cổng 3389 sang 3390 rồi mở thẳng ra Internet",
        "Tắt NLA và tắt Firewall",
        "Dùng PPTP không mật khẩu"
      ],
      "ans": 0,
      "exp": "Không bao giờ phơi cổng 3389 ra ngoài Internet."
    },
    {
      "q": "[Ch.16] Nhóm tích hợp AD nào tự động cấm NTLM và không lưu cache mật khẩu cho Admin, và tính năng mới nào của **Windows Server 2025** (qua Azure Arc) vá bảo mật không cần reboot?",
      "opts": [
        "Nhóm **`Protected Users`** và tính năng **Hotpatching**",
        "Nhóm `Everyone` và SMBv1",
        "Nhóm `Guests` và Disk Cleanup",
        "Nhóm `Domain Users` và FAT32"
      ],
      "ans": 0,
      "exp": "Kết hợp bảo vệ danh tính mạnh và giảm downtime bảo trì."
    },
    {
      "q": "[Ch.17] Số `1` thứ hai và số `0` ở cuối quy tắc sao lưu chống Ransomware **3-2-1-1-0** nhấn mạnh hai điều gì?",
      "opts": [
        "Ít nhất **1 bản sao lưu Ngoại tuyến / Bất biến (Air-gapped/Immutable)** và **0 lỗi** sau khi **diễn tập kiểm thử phục hồi (Restore Test)** định kỳ",
        "1 mật khẩu duy nhất và 0 bản sao lưu",
        "1 ổ đĩa RAID 0 và 0 Firewall",
        "1 năm sao lưu 1 lần"
      ],
      "ans": 0,
      "exp": "Tuyến phòng thủ tối thượng chống Ransomware."
    },
    {
      "q": "[Ch.17] Để cứu một OU bị xóa nhầm đã đồng bộ lệnh xóa sang `DC02` trong trường hợp Forest **CHƯA bật AD Recycle Bin**, ta dùng phương pháp nào trong DSRM?",
      "opts": [
        "**Authoritative Restore** bằng `ntdsutil` (tăng số phiên bản thuộc tính để ép ghi đè khôi phục sang các DC khác)",
        "Non-Authoritative Restore đơn thuần",
        "Quick Format ổ đĩa",
        "Chạy `ipconfig /flushdns`"
      ],
      "ans": 0,
      "exp": "Nếu đã bật AD Recycle Bin thì chỉ cần khôi phục Online trong 5 giây!"
    },
    {
      "q": "[Ch.18] Lệnh PowerShell hiện đại kiểm tra chính xác cổng TCP `443` trên `192.168.10.14` có mở không, và cmdlet hiện đại lọc nhanh Event Viewer là gì?",
      "opts": [
        "**`Test-NetConnection -ComputerName 192.168.10.14 -Port 443`** và **`Get-WinEvent -FilterHashtable`**",
        "`ping -443` và `Read-TextLog`",
        "`ipconfig /443` và `Show-WinError`",
        "`tracert /443` và `Get-ADLog`"
      ],
      "ans": 0,
      "exp": "Hai công cụ chẩn đoán nhanh nhất trên Windows Server hiện đại."
    },
    {
      "q": "[Ch.19] Trong **5 vai trò FSMO**, hai vai trò nào là duy nhất cấp **Forest** và vai trò nào là nguồn đồng bộ thời gian NTP của toàn Domain?",
      "opts": [
        "Cấp Forest: **Schema Master & Domain Naming Master**; Nguồn NTP: **PDC Emulator**",
        "Cấp Forest: PDC & RID; Nguồn NTP: Schema Master",
        "Cấp Forest: DNS & DHCP; Nguồn NTP: RID Master",
        "Tất cả 5 vai trò đều cấp Domain"
      ],
      "ans": 0,
      "exp": "Nắm thuộc 5 FSMO Roles là yêu cầu chuẩn của quản trị AD nâng cao."
    },
    {
      "q": "[Ch.19] Trong Failover Cluster 2 Node, thành phần trọng tài chống **Split-Brain** tên là gì? Và tên mới của Azure AD là gì?",
      "opts": [
        "**Witness** (Disk / File Share / Cloud Witness) và **Microsoft Entra ID**",
        "DNS Forwarder và Windows Workgroup",
        "DHCP Scope và Internet Explorer",
        "NTFS Quota và Paint"
      ],
      "ans": 0,
      "exp": "Witness bảo đảm Quorum quá bán `2/3`."
    },
    {
      "q": "[Ch.20] Nguyên tắc vàng của Mô hình Phân tầng bảo mật (Tier 0/1/2) và vị trí của máy chủ Backup (`BK01`) là gì?",
      "opts": [
        "**Cấm đăng nhập tài khoản Tier 0 (Domain Admin) xuống máy trạm Tier 2**; và nên **tách máy chủ Backup khỏi AD Domain chính** với bản lưu trữ bất biến!",
        "Dùng chung 1 tài khoản Domain Admin cho mọi máy trạm và Join Backup vào Domain cho tiện",
        "Tắt toàn bộ tường lửa nội bộ",
        "Cấp quyền `Domain Admins` cho tất cả giáo viên"
      ],
      "ans": 0,
      "exp": "Tư duy phòng thủ đa lớp của chuyên gia quản trị hệ thống."
    }
  ]
};
window.WS_POWERSHELL_REF = [
  {
    "cmd": "Get-ComputerInfo",
    "cat": "Hệ thống",
    "syntax": "Get-ComputerInfo | Select-Object CsName, OsName, OsVersion",
    "desc": "Hiển thị thông tin phần cứng, tên máy và phiên bản Windows Server.",
    "labSupported": true
  },
  {
    "cmd": "Get-Service",
    "cat": "Dịch vụ",
    "syntax": "Get-Service [-Name NTDS,DNS,W3SVC]",
    "desc": "Liệt kê trạng thái Running/Stopped và kiểu khởi động các Windows Services.",
    "labSupported": true
  },
  {
    "cmd": "Start-Service",
    "cat": "Dịch vụ",
    "syntax": "Start-Service -Name DNS",
    "desc": "Khởi động một dịch vụ Windows đang dừng (đồng bộ trực tiếp với Lab).",
    "labSupported": true
  },
  {
    "cmd": "Stop-Service",
    "cat": "Dịch vụ",
    "syntax": "Stop-Service -Name W3SVC",
    "desc": "Dừng một dịch vụ Windows đang chạy (đồng bộ trực tiếp với Lab).",
    "labSupported": true
  },
  {
    "cmd": "Get-Process",
    "cat": "Tiến trình",
    "syntax": "Get-Process | Sort-Object CPU -Descending",
    "desc": "Hiển thị danh sách tiến trình, PID, mức sử dụng CPU và RAM.",
    "labSupported": true
  },
  {
    "cmd": "Get-NetIPAddress",
    "cat": "Mạng TCP/IP",
    "syntax": "Get-NetIPAddress -AddressFamily IPv4",
    "desc": "Xem địa chỉ IPv4/IPv6 và PrefixLength CIDR trên các card mạng.",
    "labSupported": true
  },
  {
    "cmd": "Get-NetIPConfiguration",
    "cat": "Mạng TCP/IP",
    "syntax": "Get-NetIPConfiguration",
    "desc": "Xem tổng hợp IP, Subnet, Default Gateway và DNS Server của từng card mạng.",
    "labSupported": true
  },
  {
    "cmd": "Get-WindowsFeature",
    "cat": "Roles & Features",
    "syntax": "Get-WindowsFeature [*dns*]",
    "desc": "Kiểm kê trạng thái cài đặt các Server Roles và Features.",
    "labSupported": true
  },
  {
    "cmd": "Install-WindowsFeature",
    "cat": "Roles & Features",
    "syntax": "Install-WindowsFeature -Name Web-Server -IncludeManagementTools",
    "desc": "Cài đặt Role hoặc Feature mới vào máy chủ (đồng bộ Server Manager Lab).",
    "labSupported": true
  },
  {
    "cmd": "Get-ADUser",
    "cat": "Active Directory",
    "syntax": "Get-ADUser [-Filter * | -Identity hs_an]",
    "desc": "Liệt kê hoặc tìm kiếm tài khoản người dùng Active Directory.",
    "labSupported": true
  },
  {
    "cmd": "New-ADUser",
    "cat": "Active Directory",
    "syntax": "New-ADUser -Name \"Tran An\" -SamAccountName \"hs_an\" -Path \"OU=HocSinh,DC=school,DC=example\"",
    "desc": "Tạo tài khoản User mới (tự động xuất hiện ngay trong ADUC mô phỏng!).",
    "labSupported": true
  },
  {
    "cmd": "Set-ADUser",
    "cat": "Active Directory",
    "syntax": "Set-ADUser -Identity \"hs_an\" -Enabled $true -Department \"Lop 10A1\"",
    "desc": "Chỉnh sửa thuộc tính hoặc bật/tắt tài khoản người dùng AD.",
    "labSupported": true
  },
  {
    "cmd": "Get-ADGroup",
    "cat": "Active Directory",
    "syntax": "Get-ADGroup [-Filter *]",
    "desc": "Liệt kê các Security Group và Distribution Group trong Domain.",
    "labSupported": true
  },
  {
    "cmd": "New-ADGroup",
    "cat": "Active Directory",
    "syntax": "New-ADGroup -Name \"G_ToTin\" -GroupScope Global -GroupCategory Security",
    "desc": "Tạo mới một Security Group trong Active Directory.",
    "labSupported": true
  },
  {
    "cmd": "Add-ADGroupMember",
    "cat": "Active Directory",
    "syntax": "Add-ADGroupMember -Identity \"G_GiaoVien\" -Members \"gv_lan\"",
    "desc": "Thêm người dùng vào nhóm bảo mật (đồng bộ ngay với ADUC & File Server!).",
    "labSupported": true
  },
  {
    "cmd": "Get-ADOrganizationalUnit",
    "cat": "Active Directory",
    "syntax": "Get-ADOrganizationalUnit -Filter *",
    "desc": "Liệt kê cây Organizational Unit (OU) của Domain.",
    "labSupported": true
  },
  {
    "cmd": "New-ADOrganizationalUnit",
    "cat": "Active Directory",
    "syntax": "New-ADOrganizationalUnit -Name \"PhongMay04\"",
    "desc": "Tạo một Organizational Unit mới có bảo vệ chống xóa nhầm.",
    "labSupported": true
  },
  {
    "cmd": "Get-DnsServerResourceRecord",
    "cat": "DNS Server",
    "syntax": "Get-DnsServerResourceRecord -ZoneName \"school.example\"",
    "desc": "Liệt kê toàn bộ bản ghi DNS (A, AAAA, CNAME, MX, PTR, SRV) của vùng.",
    "labSupported": true
  },
  {
    "cmd": "Get-DhcpServerv4Scope",
    "cat": "DHCP Server",
    "syntax": "Get-DhcpServerv4Scope",
    "desc": "Xem danh sách các dải cấp phát IPv4 (Scope), dải IP và trạng thái Active.",
    "labSupported": true
  },
  {
    "cmd": "Get-VM",
    "cat": "Hyper-V",
    "syntax": "Get-VM",
    "desc": "Xem danh sách máy ảo Hyper-V, trạng thái Running/Off, vCPU và RAM.",
    "labSupported": true
  },
  {
    "cmd": "New-VM",
    "cat": "Hyper-V",
    "syntax": "New-VM -Name \"APP01\" -MemoryStartupBytes 4GB -SwitchName \"vSwitch-LAN\"",
    "desc": "Tạo máy ảo Generation 2 mới (đồng bộ ngay vào Hyper-V Manager Lab!).",
    "labSupported": true
  },
  {
    "cmd": "Start-VM",
    "cat": "Hyper-V",
    "syntax": "Start-VM -Name \"WEB01\"",
    "desc": "Khởi động một máy ảo Hyper-V đang tắt.",
    "labSupported": true
  },
  {
    "cmd": "Stop-VM",
    "cat": "Hyper-V",
    "syntax": "Stop-VM -Name \"WEB01\"",
    "desc": "Tắt an toàn một máy ảo Hyper-V đang chạy.",
    "labSupported": true
  },
  {
    "cmd": "Get-WinEvent",
    "cat": "Giám sát & Log",
    "syntax": "Get-WinEvent -LogName System -MaxEvents 10",
    "desc": "Truy vấn nhật ký sự kiện System, Security, Application và dịch vụ.",
    "labSupported": true
  },
  {
    "cmd": "Test-NetConnection",
    "cat": "Chẩn đoán mạng",
    "syntax": "Test-NetConnection -ComputerName 192.168.10.14 -Port 443",
    "desc": "Kiểm tra thông mạch IP, TraceRoute và trạng thái mở cổng TCP cụ thể.",
    "labSupported": true
  },
  {
    "cmd": "ipconfig /all",
    "cat": "CLI Mạng",
    "syntax": "ipconfig /all | ipconfig /flushdns | ipconfig /renew",
    "desc": "Xem cấu hình IP/MAC/Gateway/DNS, xóa DNS Cache hoặc gia hạn DHCP.",
    "labSupported": true
  },
  {
    "cmd": "ping",
    "cat": "CLI Mạng",
    "syntax": "ping 192.168.10.10",
    "desc": "Kiểm tra kết nối ICMP Tầng 3 và độ trễ (ms) tới đích mô phỏng.",
    "labSupported": true
  },
  {
    "cmd": "tracert",
    "cat": "CLI Mạng",
    "syntax": "tracert 192.168.10.14",
    "desc": "Lần vết từng chặng Router (hops) từ nguồn tới máy đích.",
    "labSupported": true
  },
  {
    "cmd": "nslookup",
    "cat": "CLI Mạng",
    "syntax": "nslookup portal.school.example",
    "desc": "Truy vấn phân giải tên miền trực tiếp trên DNS Server nội bộ.",
    "labSupported": true
  },
  {
    "cmd": "gpupdate /force",
    "cat": "Group Policy",
    "syntax": "gpupdate /force",
    "desc": "Ép làm mới và áp dụng ngay lập tức các Group Policy mới nhất.",
    "labSupported": true
  },
  {
    "cmd": "gpresult /r",
    "cat": "Group Policy",
    "syntax": "gpresult /r",
    "desc": "Hiển thị báo cáo các GPO đang áp dụng cho máy tính và người dùng.",
    "labSupported": true
  },
  {
    "cmd": "Pipeline (| Where-Object / Select-Object)",
    "cat": "Xử lý đối tượng",
    "syntax": "Get-Service | Where-Object Status -eq \"Running\" | Select-Object Name, Status",
    "desc": "Lọc, chọn cột, định dạng bảng và đếm đối tượng qua đường ống Pipeline.",
    "labSupported": true
  }
];
window.WS_PORTS_REF = [
  {
    "port": "22",
    "proto": "TCP",
    "service": "SSH / OpenSSH",
    "desc": "Quản trị dòng lệnh mã hóa đa nền tảng (PowerShell over SSH / Linux)."
  },
  {
    "port": "25",
    "proto": "TCP",
    "service": "SMTP",
    "desc": "Truyền tải thư điện tử giữa các Mail Server (cần STARTTLS)."
  },
  {
    "port": "53",
    "proto": "UDP / TCP",
    "service": "DNS",
    "desc": "Phân giải tên miền (UDP chuẩn; TCP cho Zone Transfer / gói lớn / DNSSEC)."
  },
  {
    "port": "67 / 68",
    "proto": "UDP",
    "service": "DHCP",
    "desc": "Cấp phát địa chỉ IP động tự động (Server 67, Client 68)."
  },
  {
    "port": "80",
    "proto": "TCP",
    "service": "HTTP (IIS Web)",
    "desc": "Truy cập Web không mã hóa (nên tự động Redirect sang HTTPS 443)."
  },
  {
    "port": "88",
    "proto": "TCP / UDP",
    "service": "Kerberos v5",
    "desc": "Xác thực trung tâm bằng vé mã hóa của Active Directory."
  },
  {
    "port": "123",
    "proto": "UDP",
    "service": "NTP (W32Time)",
    "desc": "Đồng bộ thời gian chuẩn toàn mạng (bắt buộc cho Kerberos < 5 phút)."
  },
  {
    "port": "135",
    "proto": "TCP",
    "service": "MS RPC Endpoint Mapper",
    "desc": "Điều phối kết nối RPC của Active Directory Replication và quản trị Windows."
  },
  {
    "port": "389",
    "proto": "TCP / UDP",
    "service": "LDAP",
    "desc": "Truy vấn và thao tác cây thư mục Active Directory."
  },
  {
    "port": "443",
    "proto": "TCP / UDP",
    "service": "HTTPS / SSTP / SMB over QUIC",
    "desc": "Web mã hóa TLS 1.3 (TCP), HTTP/3 & SMB over QUIC (UDP), SSTP VPN & RD Gateway."
  },
  {
    "port": "445",
    "proto": "TCP",
    "service": "SMB 3.1.1 (File Server)",
    "desc": "Chia sẻ tệp tin, thư mục SYSVOL/NETLOGON và quản trị từ xa (CẤM mở ra Internet!)."
  },
  {
    "port": "464",
    "proto": "TCP / UDP",
    "service": "Kerberos Change Password",
    "desc": "Đổi và đặt lại mật khẩu tài khoản Active Directory."
  },
  {
    "port": "500 / 4500",
    "proto": "UDP",
    "service": "IKEv2 / IPsec NAT-T",
    "desc": "Thiết lập đường hầm mã hóa VPN IKEv2 và Site-to-Site IPsec."
  },
  {
    "port": "636",
    "proto": "TCP",
    "service": "LDAPS (LDAP over TLS)",
    "desc": "Truy vấn thư mục Active Directory được mã hóa SSL/TLS an toàn."
  },
  {
    "port": "1433",
    "proto": "TCP",
    "service": "Microsoft SQL Server",
    "desc": "Cổng kết nối mặc định máy chủ cơ sở dữ liệu SQL Server (chỉ mở nội bộ)."
  },
  {
    "port": "1812 / 1813",
    "proto": "UDP",
    "service": "RADIUS (NPS)",
    "desc": "Xác thực và kế toán tập trung cho VPN và Wi-Fi doanh nghiệp 802.1X."
  },
  {
    "port": "3268 / 3269",
    "proto": "TCP",
    "service": "Global Catalog / GC-SSL",
    "desc": "Truy vấn danh mục toàn cục Global Catalog xuyên suốt Forest AD."
  },
  {
    "port": "3389",
    "proto": "TCP / UDP",
    "service": "RDP (Remote Desktop)",
    "desc": "Điều khiển màn hình từ xa (TUYỆT ĐỐI KHÔNG mở công khai ra Internet!)."
  },
  {
    "port": "5985 / 5986",
    "proto": "TCP",
    "service": "WinRM (PowerShell Remoting)",
    "desc": "Quản trị từ xa Server Manager, Windows Admin Center & PowerShell (HTTP Kerberos / HTTPS)."
  },
  {
    "port": "6516",
    "proto": "TCP",
    "service": "Windows Admin Center (Tùy chọn)",
    "desc": "Cổng web quản trị phổ biến khi cài Windows Admin Center trên máy trạm/gateway."
  },
  {
    "port": "8530 / 8531",
    "proto": "TCP",
    "service": "WSUS (HTTP / HTTPS)",
    "desc": "Phân phối bản vá Windows Update nội bộ từ máy chủ WSUS."
  },
  {
    "port": "49152–65535",
    "proto": "TCP",
    "service": "Dynamic RPC Ports",
    "desc": "Dải cổng động cho AD Replication, File Replication và giao tiếp RPC Windows hiện đại."
  },
  {
    "port": "21 (Tránh)",
    "proto": "TCP",
    "service": "FTP thường (Không mã hóa)",
    "desc": "Truyền mật khẩu văn bản rõ — khuyến nghị thay bằng SFTP (22) hoặc FTPS."
  },
  {
    "port": "23 (Cấm)",
    "proto": "TCP",
    "service": "Telnet (Không mã hóa)",
    "desc": "Lỗi thời mất an toàn — luôn chặn và thay bằng SSH (22) hoặc WinRM (5985/5986)."
  },
  {
    "port": "1723 (Cấm)",
    "proto": "TCP",
    "service": "PPTP VPN (Đã bị bẻ gãy)",
    "desc": "Giao thức VPN cũ mất an toàn — luôn thay bằng IKEv2 (500/4500) hoặc SSTP (443)."
  },
  {
    "port": "ICMP",
    "proto": "Layer 3",
    "service": "Ping / Tracert",
    "desc": "Giao thức thông báo lỗi và chẩn đoán thông mạch Tầng 3 (không dùng số cổng TCP/UDP)."
  }
];
