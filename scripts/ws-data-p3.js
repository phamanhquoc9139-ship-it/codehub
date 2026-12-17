// CodeHub Windows Server Curriculum - Part 3 (Chapters 11-15, Lessons 41-60, 200 MCQs + 5 Chapter Tests)
window.WS_CHAPTERS_P3 = [
  {
    "id": 11,
    "title": "Chương 11. Group Policy",
    "desc": "Group Policy Object (GPO), thứ tự áp dụng LSDOU, chính sách mật khẩu, bảo mật máy trạm và triển khai chính sách phòng máy tính.",
    "lessons": [
      {
        "id": 41,
        "title": "Bài 41. Giới thiệu Group Policy Object – GPO",
        "simId": "ws-sim-gpo",
        "labModule": "gpo",
        "objectives": [
          "Hiểu bản chất **Group Policy Object (GPO)** — công cụ cấu hình tập trung hàng nghìn thiết lập cho máy tính và người dùng trong Active Directory.",
          "Phân biệt hai nhánh cấu hình bên trong mỗi GPO (**Computer Configuration** vs **User Configuration**) và cấu trúc lưu trữ gồm **GPC** (trong AD) + **GPT** (trong SYSVOL).",
          "Nắm chính xác thứ tự áp dụng chính sách kinh điển **LSDOU (Local → Site → Domain → OU → Child OU)** cùng cơ chế **Block Inheritance** và **Enforced**."
        ],
        "coreTheory": [
          "**Group Policy Object (GPO)** là tập hợp các quy tắc cấu hình hệ điều hành, bảo mật, phần mềm và giao diện được quản trị viên tạo một lần tại **GPMC (`gpmc.msc`)** và tự động áp xuống hàng trăm máy trạm Windows 11 gia nhập Domain! Mỗi GPO gồm 2 phần vật lý: **GPC (Group Policy Container)** lưu siêu dữ liệu trong Active Directory và **GPT (Group Policy Template)** lưu tệp cấu hình trong `\\\\domain\\SYSVOL\\...\\Policies\\{GUID}`.",
          "Bên trong mỗi GPO có 2 nhánh lớn: **(1) Computer Configuration** (áp dụng cho đối tượng **Computer** đặt trong OU, có hiệu lực ngay lúc khởi động máy trước khi ai đăng nhập — như Firewall, màn hình khóa, chặn USB); **(2) User Configuration** (áp dụng cho đối tượng **User** đặt trong OU, có hiệu lực lúc người dùng đăng nhập — như hình nền, ổ đĩa mạng `Z:`, khóa Control Panel).",
          "**Quy tắc thứ tự áp dụng vàng – LSDOU**: Windows áp dụng chính sách lần lượt từ **Local → Site → Domain → Parent OU → Child OU**; khi hai GPO xung đột cùng một thiết lập, **GPO áp dụng SAU CÙNG sẽ THẮNG** (ví dụ GPO ở Child OU `PhongMay01` ghi đè GPO ở mức Domain!). Nếu bật **Enforced (Bắt buộc)** ở cấp cha, GPO cha sẽ thắng cả **Block Inheritance (Chặn kế thừa)** lẫn GPO cấp con!"
        ],
        "versionDiff": "Trên Windows Server 2022/2025 kết hợp máy trạm Windows 11, quản trị viên cần tải bộ **Administrative Templates (`.admx` / `.adml`)** phiên bản Windows 11 mới nhất đặt vào **Central Store** (`\\\\school.example\\SYSVOL\\school.example\\Policies\\PolicyDefinitions`) để thấy đầy đủ các chính sách mới của Windows 11!",
        "glossary": [
          {
            "en": "GPO (Group Policy Object)",
            "vi": "Đối tượng chính sách nhóm quản trị tập trung cấu hình Windows trong AD"
          },
          {
            "en": "LSDOU",
            "vi": "Thứ tự áp dụng GPO: Local → Site → Domain → OU (áp sau cùng thắng)"
          },
          {
            "en": "Block Inheritance / Enforced",
            "vi": "Chặn kế thừa GPO từ cấp trên vs Ép buộc áp dụng GPO cấp trên"
          },
          {
            "en": "Central Store",
            "vi": "Kho mẫu `.admx` dùng chung lưu trong SYSVOL cho mọi máy quản trị GPMC"
          }
        ],
        "diagram": {
          "title": "Thứ tự xử lý & Ghi đè Group Policy (LSDOU)",
          "nodes": [
            "1. Local Policy (Ưu tiên thấp nhất)",
            "2. Site GPO",
            "3. Domain GPO (Default Domain Policy)",
            "4. Parent OU GPO",
            "5. Child OU GPO (Thắng trừ khi Cha bật Enforced!)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Group Policy (GPMC)",
          "desc": "Quan sát cây Domain/OU, các GPO đang liên kết, thứ tự ưu tiên LSDOU và mô phỏng `gpresult`!"
        },
        "steps": [
          "Mở mô phỏng **Group Policy (LSDOU)** bên dưới hoặc thẻ **Group Policy** trong Windows Server Lab.",
          "Quan sát sự xung đột giữa GPO ở mức Domain và GPO ở mức OU `PhongMay01`, sau đó thử bật cờ **Enforced** để thấy kết quả thay đổi ngay lập tức!",
          "Kiểm tra xem `Default Domain Policy` đang cấu hình chính sách mật khẩu ở đâu."
        ],
        "powershell": {
          "cmd": "Get-GPO -All | Select-Object DisplayName, GpoStatus, ModificationTime",
          "desc": "Liệt kê toàn bộ các Group Policy Object hiện có trong Domain Active Directory."
        },
        "realExample": "Domain `school.example` có GPO mức Domain đặt hình nền chung toàn trường, nhưng OU `PhongMay01` gắn GPO riêng đặt hình nền nội quy phòng tin học: theo quy tắc LSDOU, máy ở Phòng máy 01 sẽ hiển thị hình nền nội quy phòng máy!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Xác định GPO nào sẽ thắng trong 2 tình huống xung đột: (A) Domain GPO đặt khóa màn hình 15 phút vs OU `PhongMay01` GPO đặt 5 phút; (B) Tương tự nhưng Domain GPO bật **Enforced**."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao Microsoft khuyến nghị KHÔNG sửa trực tiếp tràn lan vào `Default Domain Policy` mà nên tạo các GPO mới theo từng chức năng riêng biệt."
        },
        "commonErrors": [
          {
            "err": "Gắn GPO chứa **User Configuration** (như hình nền, ẩn Control Panel) vào một OU chỉ chứa đối tượng **Computer** (`PhongMay01`) mà không bật Loopback Processing → chính sách không chạy!",
            "fix": "GPO nhánh `User Configuration` phải gắn vào OU chứa `User` (như `OU=HocSinh`), hoặc bật **User Group Policy Loopback Processing** khi muốn áp theo vị trí máy phòng máy!"
          },
          {
            "err": "Sửa hàng chục thiết lập tùy tiện vào `Default Domain Policy` khiến sau này cực khó gỡ lỗi hoặc khôi phục chuẩn mặc định.",
            "fix": "Chỉ giữ chính sách mật khẩu/Kerberos gốc trong `Default Domain Policy`; mọi chính sách mới hãy tạo GPO riêng đặt tên rõ ràng (ví dụ `GPO-PhongMay-Lockdown`)."
          }
        ],
        "securityNotes": "Kiểm soát chặt quyền chỉnh sửa trên các GPO gắn ở mức Domain (như `Default Domain Policy`), vì ai có quyền sửa GPO mức Domain có thể tự chèn kịch bản chạy với quyền `SYSTEM` trên mọi máy tính toàn mạng!",
        "quiz": [
          {
            "q": "Thứ tự áp dụng chính sách Group Policy chuẩn **LSDOU** (từ áp dụng đầu tiên đến áp dụng sau cùng — và sau cùng thắng khi xung đột) là gì?",
            "opts": [
              "Local → Site → Domain → Parent OU → Child OU",
              "OU → Domain → Site → Local",
              "Domain → Local → OU → Site",
              "Site → OU → Local → Domain"
            ],
            "ans": 0,
            "exp": "Khi không có Enforced, GPO càng gần đối tượng (Child OU) sẽ ghi đè các mức cao hơn."
          },
          {
            "q": "Khi một OU bật **Block Inheritance (Chặn kế thừa)** nhưng một GPO ở mức Domain cha lại bật **Enforced (Bắt buộc)**, GPO ở mức Domain cha có áp dụng xuống OU đó không?",
            "opts": [
              "**Có!** Quyền **Enforced** luôn thắng cả Block Inheritance lẫn các thiết lập xung đột ở GPO cấp con",
              "Không, Block Inheritance luôn thắng Enforced",
              "Cả hai GPO đều bị xóa",
              "Chỉ áp dụng cho máy in"
            ],
            "ans": 0,
            "exp": "Enforced dùng cho các chính sách bảo mật bắt buộc toàn trường không được phép ngoại lệ."
          },
          {
            "q": "Các tệp cấu hình vật lý (**GPT – Group Policy Template**) của GPO được lưu trữ ở đâu để mọi Domain Controller đồng bộ cho máy trạm tải về?",
            "opts": [
              "Bên trong thư mục chia sẻ `SYSVOL` (`\\\\domain\\SYSVOL\\domain\\Policies\\{GUID}`)",
              "Trên ổ đĩa D: của máy trạm",
              "Trong cơ sở dữ liệu DHCP",
              "Trong tệp `hosts`"
            ],
            "ans": 0,
            "exp": "Thiếu đồng bộ SYSVOL là nguyên nhân kinh điển làm máy trạm báo lỗi không tải được GPO."
          },
          {
            "q": "GPO chứa các thiết lập thuộc nhánh **Computer Configuration** được áp dụng cho loại đối tượng nào và vào thời điểm nào?",
            "opts": [
              "Áp dụng cho đối tượng **Computer** nằm trong phạm vi OU/Domain liên kết, có hiệu lực ngay khi máy tính khởi động (và làm mới định kỳ 90 phút)",
              "Chỉ áp dụng cho User",
              "Chỉ áp dụng khi mở Word",
              "Chỉ áp dụng khi chạy `ping`"
            ],
            "ans": 0,
            "exp": "Computer Configuration không phụ thuộc vào việc ai là người đăng nhập."
          },
          {
            "q": "Để công cụ GPMC trên Windows Server quản trị được đầy đủ các thiết lập mới nhất của máy trạm **Windows 11**, quản trị viên cần làm gì?",
            "opts": [
              "Chép các tệp mẫu `.admx` / `.adml` mới nhất của Windows 11 vào **Central Store** (`PolicyDefinitions`) trong `SYSVOL`",
              "Cài Windows 11 lên Domain Controller",
              "Xóa `Default Domain Policy`",
              "Tắt DNS"
            ],
            "ans": 0,
            "exp": "Central Store giúp mọi máy quản trị nhìn thấy chung một bộ mẫu chính sách mới nhất."
          },
          {
            "q": "Lệnh dòng lệnh nào trên máy trạm Windows 11 dùng để ép tải và áp dụng ngay lập tức các thay đổi Group Policy mới mà không cần chờ 90 phút?",
            "opts": [
              "`gpupdate /force`",
              "`ipconfig /flushdns`",
              "`netstat -an`",
              "`sfc /scannow`"
            ],
            "ans": 0,
            "exp": "Với một số chính sách Computer/User đặc biệt (như cài phần mềm hoặc Mapped Drive), máy sẽ nhắc đăng xuất hoặc khởi động lại."
          },
          {
            "q": "Lệnh nào trên máy trạm Windows 11 hiển thị báo cáo chi tiết (Resultant Set of Policy) những GPO nào ĐÃ áp dụng thành công cho máy và người dùng hiện tại?",
            "opts": [
              "`gpresult /r` (hoặc xuất HTML đẹp: `gpresult /h C:\\gpo.html`)",
              "`get-dhcp`",
              "`ping -t`",
              "`tracert`"
            ],
            "ans": 0,
            "exp": "`gpresult` là công cụ chẩn đoán lỗi GPO số 1 trên máy trạm!"
          },
          {
            "q": "Thời gian tự động làm mới (Background Refresh Interval) mặc định của Group Policy trên máy trạm Windows 11 là bao lâu?",
            "opts": [
              "Mỗi **90 phút** (cộng thêm khoảng ngẫu nhiên 0–30 phút để tránh hàng trăm máy tải cùng 1 giây gây quá tải DC!)",
              "Mỗi 1 giây",
              "Mỗi 30 ngày",
              "Không bao giờ tự làm mới"
            ],
            "ans": 0,
            "exp": "Riêng trên chính các Domain Controller, GPO tự làm mới mỗi 5 phút!"
          },
          {
            "q": "Để một GPO thuộc nhánh **User Configuration** (như khóa Control Panel) chỉ áp dụng khi học sinh ngồi tại **Phòng máy 01** (dựa trên OU chứa Computer) chứ không áp dụng khi ngồi nơi khác, ta dùng tính năng nào?",
            "opts": [
              "User Group Policy **Loopback Processing Mode** (Merge hoặc Replace)",
              "DHCP Exclusion",
              "RAID 5",
              "DNS CNAME"
            ],
            "ans": 0,
            "exp": "Loopback Processing là kỹ thuật kinh điển của quản trị phòng máy tính và máy chủ Kiosk/RDS!"
          },
          {
            "q": "Công cụ MMC chuẩn để tạo, chỉnh sửa và liên kết Group Policy là gì?",
            "opts": [
              "GPMC – Group Policy Management Console (`gpmc.msc`)",
              "Disk Management (`diskmgmt.msc`)",
              "DNS Manager (`dnsmgmt.msc`)",
              "Task Manager"
            ],
            "ans": 0,
            "exp": "Mở nhanh bằng `gpmc.msc` hoặc Server Manager → Tools → Group Policy Management."
          }
        ],
        "summary": "Group Policy là công cụ quản trị tập trung siêu mạnh của AD; nắm vững Computer vs User Configuration và quy tắc LSDOU/Enforced giúp kiểm soát chính xác hàng trăm máy trạm."
      },
      {
        "id": 42,
        "title": "Bài 42. Tạo và liên kết Group Policy với OU",
        "simId": "ws-sim-gpo",
        "labModule": "gpo",
        "objectives": [
          "Tạo mới GPO, đặt tên chuẩn, chỉnh sửa thiết lập và liên kết (**Link**) cùng 1 GPO tới một hoặc nhiều OU.",
          "Hiểu sự khác nhau giữa **Xóa liên kết (Unlink)** và **Xóa đối tượng GPO (Delete GPO)**.",
          "Áp dụng **Security Filtering** và **WMI Filtering** để nhắm chính xác đối tượng áp dụng GPO (ví dụ chỉ áp cho nhóm `G_HocSinh` hoặc chỉ áp cho máy chạy Windows 11)."
        ],
        "coreTheory": [
          "Trong **GPMC (`gpmc.msc`)**, mọi GPO thực chất được lưu tập trung trong thư mục **`Group Policy Objects`** của Domain. Khi bạn bấm **\"Link an Existing GPO...\"** vào `OU=PhongMay01`, bạn chỉ tạo một **liên kết (Link)** trỏ tới GPO đó — nghĩa là 1 GPO duy nhất có thể liên kết đồng thời tới cả 3 OU `PhongMay01`, `PhongMay02`, `PhongMay03`! Nếu gỡ bỏ Link (Unlink) ở `PhongMay03`, GPO gốc vẫn còn nguyên vẹn cho 2 phòng máy kia!",
          "Hai công cụ tinh lọc phạm vi siêu linh hoạt của GPO:\n• **Security Filtering**: mặc định mỗi GPO áp cho `Authenticated Users`. Bạn có thể thay bằng một nhóm cụ thể (ví dụ `G_HocSinh`) — **LƯU Ý BẢO MẬT QUAN TRỌNG (MS16-072)**: khi gỡ `Authenticated Users` khỏi Security Filtering, BẮT BUỘC phải giữ lại quyền **Read** (không tích Apply) cho `Authenticated Users` hoặc `Domain Computers` ở thẻ Delegation, nếu không máy trạm sẽ KHÔNG thể đọc được GPO!\n• **WMI Filtering**: lọc bằng truy vấn phần cứng/hệ điều hành (ví dụ chỉ áp GPO cho máy cài Windows 11 hoặc chỉ áp cho máy tính xách tay!).",
          "Để kiểm tra trước xem GPO mới sẽ tác động thế nào mà không ảnh hưởng người dùng thật, ta tạo một OU thử nghiệm (`OU=Test_GPO`) chứa 1–2 máy thử nghiệm rồi chạy **Group Policy Modeling Wizard** hoặc kiểm chứng bằng `gpupdate /force` + `gpresult /r`!"
        ],
        "versionDiff": "Các lệnh PowerShell `New-GPO`, `New-GPLink`, `Set-GPLink`, `Remove-GPLink` thuộc module `GroupPolicy` hoạt động nhất quán trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "GPO Link / Unlink",
            "vi": "Liên kết hoặc gỡ liên kết một GPO tới Domain/OU mà không xóa GPO gốc"
          },
          {
            "en": "Security Filtering",
            "vi": "Lọc phạm vi áp dụng GPO theo Security Group cụ thể"
          },
          {
            "en": "WMI Filter",
            "vi": "Bộ lọc truy vấn thuộc tính hệ điều hành/phần cứng của máy đích trước khi áp GPO"
          },
          {
            "en": "Link Order",
            "vi": "Thứ tự ưu tiên giữa nhiều GPO cùng gắn vào MỘT OU (Link Order = 1 có độ ưu tiên cao nhất!)"
          }
        ],
        "diagram": {
          "title": "Cơ chế Link GPO, Link Order & Security Filtering",
          "nodes": [
            "Kho GPO: GPO-PhongMay-Standard",
            "Link tới: PhongMay01, PhongMay02, PhongMay03",
            "Link Order = 1 thắng Link Order = 2",
            "Security Filtering: Chỉ áp cho G_HocSinh (+ Read cho Domain Computers)",
            "Kiểm chứng: gpupdate /force & gpresult /r"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Group Policy (GPMC) → Tạo & Liên kết GPO",
          "desc": "Tạo GPO mới, chọn các chính sách bên trong, liên kết tới bất kỳ OU nào và kiểm tra kết quả áp dụng trên từng máy trạm!"
        },
        "steps": [
          "Mở thẻ **Group Policy (GPMC)** trong Windows Server Lab, bấm **+ Tạo GPO mới** tên `GPO-PhongMay-Chuan`.",
          "Chọn cấu hình bên trong GPO (khóa Control Panel, đặt hình nền trường học, gắn ổ đĩa mạng `S:`), sau đó liên kết tới OU `PhongMay01`.",
          "Chạy mô phỏng `gpupdate /force` và `gpresult /r` cho máy trạm `PM01-PC01` để xác nhận GPO đã có hiệu lực!"
        ],
        "powershell": {
          "cmd": "New-GPO -Name \"GPO-PhongMay-Chuan\" | New-GPLink -Target \"OU=PhongMay01,DC=school,DC=example\" -LinkEnabled Yes",
          "desc": "Tạo mới GPO và liên kết ngay vào OU `PhongMay01` bằng Pipeline PowerShell."
        },
        "realExample": "Quản trị viên tạo 1 GPO `GPO-O-Dia-Chung` ánh xạ ổ `S: → \\\\FILE01\\TaiLieuChung` và liên kết tới cả `OU=GiaoVien` lẫn `OU=HocSinh`. Khi cần đổi tên máy chủ File Server sau này, chỉ sửa đúng 1 GPO duy nhất là cả hai khối tự cập nhật!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên Windows Server Lab (Group Policy), tạo GPO `GPO-HocSinh-Base`, bật chính sách khóa màn hình 5 phút và liên kết vào OU `HocSinh`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Tạo thêm 1 GPO thứ 2 gắn vào cùng OU `PhongMay01`, kiểm tra cách hoạt động của thứ tự ưu tiên (**Link Order 1 vs 2**) và mô phỏng kết quả bằng `gpresult`."
        },
        "commonErrors": [
          {
            "err": "Gỡ bỏ hoàn toàn `Authenticated Users` khỏi Security Filtering để chỉ áp GPO cho `G_GiaoVien` mà quên cấp quyền **Read** cho `Domain Computers` → GPO ngừng hoạt động hoàn toàn!",
            "fix": "Từ bản vá MS16-072 trở đi, ngữ cảnh máy tính đọc GPO trước khi áp cho user; luôn giữ quyền **Read** (không Apply) cho `Authenticated Users` hoặc `Domain Computers` trong thẻ Delegation!"
          },
          {
            "err": "Hiểu nhầm thứ tự **Link Order** trong cùng một OU: tưởng Link Order = 2 ghi đè Link Order = 1.",
            "fix": "Trong cùng 1 OU, **Link Order số NHỎ NHẤT (số 1) có ĐỘ ƯU TIÊN CAO NHẤT** (vì Windows xử lý từ số lớn về số 1)!"
          }
        ],
        "securityNotes": "Luôn kiểm thử GPO mới trên một OU thử nghiệm (`OU=IT_Test`) trước khi liên kết rộng rãi lên toàn trường để tránh khóa nhầm cả Ban Giám Hiệu hoặc máy chủ!",
        "quiz": [
          {
            "q": "Nếu một GPO được liên kết tới 3 OU (`PhongMay01`, `PhongMay02`, `PhongMay03`) và bạn xóa liên kết (**Delete Link / Unlink**) ở `PhongMay03`, chuyện gì xảy ra với `PhongMay01` và `PhongMay02`?",
            "opts": [
              "Không ảnh hưởng gì! GPO gốc vẫn tồn tại nguyên vẹn và tiếp tục áp dụng cho `PhongMay01` và `PhongMay02`",
              "GPO gốc bị xóa sạch khỏi toàn Domain",
              "Cả 3 phòng máy mất chính sách",
              "Các máy tính ở Phòng máy 03 bị xóa khỏi AD"
            ],
            "ans": 0,
            "exp": "Unlink chỉ gỡ đường liên kết tại OU đó; chỉ xóa trong mục `Group Policy Objects` mới xóa hẳn GPO gốc."
          },
          {
            "q": "Trong CÙNG một OU có 3 GPO liên kết với **Link Order = 1, 2, 3**. Khi chúng xung đột cùng một thiết lập, GPO nào có độ ưu tiên cao nhất (thắng)?",
            "opts": [
              "GPO có **Link Order = 1**",
              "GPO có Link Order = 3",
              "GPO có tên dài nhất",
              "Ngẫu nhiên"
            ],
            "ans": 0,
            "exp": "Windows xử lý từ thứ tự lớn nhất về 1, nên Link Order 1 được áp sau cùng và giành chiến thắng!"
          },
          {
            "q": "Vì sao khi dùng **Security Filtering** gỡ `Authenticated Users` ra để chỉ áp GPO cho nhóm `G_GiaoVien`, quản trị viên vẫn phải giữ quyền **Read** cho `Domain Computers` (hoặc `Authenticated Users`) ở thẻ Delegation?",
            "opts": [
              "Theo cơ chế bảo mật MS16-072 của Microsoft, tài khoản máy tính cần quyền Read để tải tệp GPO từ SYSVOL trước khi áp dụng cho người dùng",
              "Để tất cả mọi người đều bị áp GPO đó",
              "Để tắt DNS",
              "Không cần giữ quyền Read"
            ],
            "ans": 0,
            "exp": "Đây là lỗi kinh điển nhất khi cấu hình Security Filtering khiến GPO \"im bặt\" không chạy!"
          },
          {
            "q": "Công cụ lọc nào cho phép một GPO chỉ áp dụng cho các máy trạm đang chạy đúng hệ điều hành **Windows 11** (bỏ qua Windows 10)?",
            "opts": [
              "**WMI Filter** (truy vấn `Win32_OperatingSystem`)",
              "DHCP Exclusion",
              "DNS PTR Record",
              "RAID Mirror"
            ],
            "ans": 0,
            "exp": "WMI Filter đánh giá điều kiện hệ thống ngay trên máy đích trước khi áp GPO."
          },
          {
            "q": "Lệnh PowerShell nào tạo một GPO mới có tên `GPO-USB-Block` và liên kết nó vào `OU=PhongMay01,DC=school,DC=example`?",
            "opts": [
              "`New-GPO -Name \"GPO-USB-Block\" | New-GPLink -Target \"OU=PhongMay01,DC=school,DC=example\"`",
              "`Add-ADUserGPO`",
              "`Create-PolicyLink`",
              "`Set-OU -GPO`"
            ],
            "ans": 0,
            "exp": "Module `GroupPolicy` hỗ trợ truyền trực tiếp đối tượng GPO qua Pipeline."
          },
          {
            "q": "Mục đích của việc đặt thuộc tính **GPO Status = User configuration settings disabled** trên một GPO chỉ cấu hình nhánh Computer là gì?",
            "opts": [
              "Bỏ qua không phải xử lý nhánh User trống, giúp tăng tốc độ đăng nhập máy trạm và gọn gàng hơn khi chẩn đoán",
              "Vô hiệu hóa toàn bộ GPO",
              "Xóa tài khoản người dùng",
              "Tắt card mạng"
            ],
            "ans": 0,
            "exp": "Tắt nhánh không sử dụng là mẹo tối ưu thời gian đăng nhập Windows rất hữu ích."
          },
          {
            "q": "Khi cần tìm hiểu trước xem một User giả định ngồi tại một máy tính giả định sẽ nhận những GPO nào mà KHÔNG cần ra tận phòng máy ngồi đăng nhập thử, bạn dùng tính năng nào trong GPMC?",
            "opts": [
              "Group Policy Modeling Wizard (hoặc Group Policy Results Wizard cho máy đang bật)",
              "Disk Cleanup",
              "Paint",
              "DHCP Lease"
            ],
            "ans": 0,
            "exp": "Group Policy Modeling mô phỏng cực chính xác kết quả kết hợp LSDOU."
          },
          {
            "q": "Đặt một GPO liên kết ở trạng thái **Link Enabled = No** khác gì với xóa GPO?",
            "opts": [
              "Tạm thời tắt hiệu lực của GPO trên OU đó để kiểm thử/bảo trì, vẫn giữ nguyên đường liên kết và cấu hình để bật lại ngay khi cần",
              "Xóa vĩnh viễn GPO khỏi SYSVOL",
              "Xóa toàn bộ tài khoản trong OU",
              "Cả hai hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Link Enabled = No rất tiện khi muốn tạm mở quyền cho một phòng máy trong buổi thi đặc biệt."
          },
          {
            "q": "Trước khi triển khai một GPO bảo mật mới có mức ảnh hưởng lớn xuống toàn bộ 150 máy của trường, bước an toàn bắt buộc là gì?",
            "opts": [
              "Liên kết và kiểm thử trước trên một **OU Pilot/Test** chứa 1–2 máy thử nghiệm để xác nhận không gây lỗi ứng dụng rồi mới mở rộng",
              "Áp thẳng lên toàn Domain lúc giữa giờ thi",
              "Xóa hết bản sao lưu AD trước",
              "Tắt Event Viewer"
            ],
            "ans": 0,
            "exp": "Kiểm thử theo từng vòng (Pilot → Department → All) tránh thảm họa diện rộng."
          },
          {
            "q": "Trong quy ước đặt tên GPO chuyên nghiệp, tên nào dưới đây dễ quản trị nhất?",
            "opts": [
              "`GPO-PM01-C-BlockUSB` (chỉ rõ Phạm vi + Nhánh Computer/User + Chức năng)",
              "`New GPO 1`",
              "`Test_abc_xyz`",
              "`Policy_123`"
            ],
            "ans": 0,
            "exp": "Đặt tên rõ nghĩa giúp nhìn danh sách 50 GPO trong GPMC là hiểu ngay mục đích từng chính sách."
          }
        ],
        "summary": "Tách biệt việc tạo GPO khỏi việc liên kết (Link) tới OU kết hợp Security/WMI Filtering và kiểm thử từng bước giúp quản trị chính sách linh hoạt, tái sử dụng cao và không gây sự cố diện rộng."
      },
      {
        "id": 43,
        "title": "Bài 43. Chính sách mật khẩu và bảo mật máy trạm",
        "simId": "ws-sim-gpo",
        "labModule": "gpo",
        "objectives": [
          "Cấu hình chuẩn **Chính sách mật khẩu (Password Policy)** và **Khóa tài khoản (Account Lockout Policy)** cho Domain trong `Default Domain Policy`.",
          "Hiểu giới hạn \"1 Password Policy duy nhất ở mức Domain\" của GPO truyền thống và cách dùng **Fine-Grained Password Policies (PSO)** để áp mật khẩu chặt hơn riêng cho nhóm `Domain Admins`!",
          "Triển khai các chính sách bảo mật máy trạm thiết yếu: khóa màn hình tự động (Screen Lock), Windows Defender, UAC và **Windows LAPS** (quản lý mật khẩu Local Admin tự động xoay vòng)."
        ],
        "coreTheory": [
          "Chính sách mật khẩu toàn miền gồm 2 nhóm thiết lập bắt buộc cấu hình tại **Default Domain Policy** (`Computer Configuration → Policies → Windows Settings → Security Settings → Account Policies`):\n• **Password Policy**: Độ dài tối thiểu (`Minimum password length ≥ 10–12` ký tự), Độ phức tạp (`Password must meet complexity requirements = Enabled`), Lịch sử mật khẩu (`Enforce password history = 12–24` lần để chống đặt lại mật khẩu cũ), Tuổi thọ tối thiểu/tối đa (`Minimum/Maximum password age`).\n• **Account Lockout Policy**: Chống tấn công dò mật khẩu Brute Force! Ví dụ: Khóa tài khoản sau **5 lần nhập sai liên tiếp (`Account lockout threshold = 5`)**, thời gian khóa **15 phút (`Account lockout duration = 15`)** và đặt lại bộ đếm sau **15 phút**!",
          "**Bẫy kinh điển của Password Policy trong GPO**: Một Domain Active Directory chỉ áp dụng **DUY NHẤT 1 Password Policy ở cấp Domain** (nếu bạn tạo GPO mật khẩu gắn vào `OU=GiaoVien`, nó sẽ KHÔNG có tác dụng với tài khoản Domain — chỉ áp lên Local Account trên máy trạm!). Muốn áp chính sách mật khẩu **nghiêm ngặt hơn riêng cho nhóm `Domain Admins`** (ví dụ dài ≥ 16 ký tự) so với học sinh (≥ 10 ký tự), ta dùng **Fine-Grained Password Policies (PSO – Password Settings Object)** trong ADAC!",
          "**Windows LAPS (Local Administrator Password Solution)** — tích hợp gốc cực mạnh trên **Windows 11 và Windows Server 2022/2025**: tự động sinh mật khẩu Local Administrator **ngẫu nhiên, duy nhất cho từng máy trạm**, lưu mã hóa an toàn vào Active Directory và tự động xoay vòng định kỳ — chấm dứt hoàn toàn thảm họa \"150 máy cùng chung 1 mật khẩu Local Admin\"!"
        ],
        "versionDiff": "**Windows LAPS** đã được tích hợp sẵn trực tiếp vào hệ điều hành trên Windows Server 2019 (bản vá 4/2023+), Windows Server 2022, **Windows Server 2025** và Windows 11 (không còn cần cài phần mềm Legacy LAPS rời nữa), hỗ trợ mã hóa mật khẩu ngay trong AD!",
        "glossary": [
          {
            "en": "Account Lockout Policy",
            "vi": "Chính sách tự động khóa tạm tài khoản khi nhập sai mật khẩu quá ngưỡng để chống Brute Force"
          },
          {
            "en": "Fine-Grained Password Policy (PSO)",
            "vi": "Chính sách mật khẩu chi tiết áp riêng cho từng Security Group/User khác với mặc định Domain"
          },
          {
            "en": "Windows LAPS",
            "vi": "Giải pháp tích hợp của Microsoft tự động tạo và xoay vòng mật khẩu Local Admin duy nhất cho từng máy"
          },
          {
            "en": "Interactive Logon Lock",
            "vi": "Chính sách tự động khóa màn hình sau một khoảng thời gian không thao tác"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Bảo mật Mật khẩu & Máy trạm nhiều lớp bằng GPO + PSO + LAPS",
          "nodes": [
            "Default Domain Policy (MK ≥ 10 ký tự, Khóa sau 5 lần sai)",
            "Fine-Grained PSO (Riêng Domain Admins: MK ≥ 16 ký tự)",
            "Windows LAPS (Local Admin duy nhất từng máy Win 11)",
            "Screen Lock Policy (Tự khóa sau 10 phút)",
            "Firewall & Defender GPO (Bật bảo vệ thời gian thực)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Group Policy (GPMC) → Chính sách Mật khẩu & Bảo mật",
          "desc": "Tùy chỉnh độ dài mật khẩu tối thiểu, ngưỡng khóa tài khoản, thời gian khóa màn hình và kiểm tra hiệu lực!"
        },
        "steps": [
          "Mở thẻ **Group Policy** trong Windows Server Lab, chỉnh chính sách mật khẩu trong `Default Domain Policy` (tối thiểu 10 ký tự, khóa sau 5 lần sai).",
          "Bật chính sách tự động khóa màn hình (Screen Lock) sau 10 phút không hoạt động cho OU `GiaoVien` và `HanhChinh`.",
          "Chạy `Get-ADDefaultDomainPasswordPolicy` (tham khảo PowerShell) để nhớ đúng tên các thuộc tính chính sách mật khẩu."
        ],
        "powershell": {
          "cmd": "Set-ADDefaultDomainPasswordPolicy -Identity \"school.example\" -MinPasswordLength 10 -ComplexityEnabled $true -LockoutThreshold 5 -LockoutDuration \"00:15:00\" -PasswordHistoryCount 12",
          "desc": "Thiết lập chuẩn chính sách mật khẩu tối thiểu 10 ký tự, độ phức tạp, lưu lịch sử 12 mật khẩu và khóa 15 phút sau 5 lần nhập sai."
        },
        "realExample": "Nhờ bật **Account Lockout Threshold = 5** kết hợp **Windows LAPS**, ngay cả khi một học sinh nghịch ngợm thử dò mật khẩu tài khoản giáo viên trên máy phòng tin học, hệ thống lập tức khóa tạm 15 phút và ghi Event ID `4740` báo cho quản trị viên — đồng thời không thể dùng mật khẩu Local Admin của máy này để xâm nhập sang 149 máy còn lại!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Cấu hình trong Windows Server Lab (GPO): Chính sách mật khẩu tối thiểu 10 ký tự, độ phức tạp Bật, khóa tài khoản sau 5 lần sai và khóa màn hình 10 phút."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Phân tích kịch bản: trường học muốn học sinh dùng mật khẩu tối thiểu 8 ký tự, còn nhóm `G_AdminIT` dùng mật khẩu tối thiểu 16 ký tự và khóa sau 3 lần sai — trình bày giải pháp dùng `Default Domain Policy` + `PSO` (Fine-Grained Password Policy)."
        },
        "commonErrors": [
          {
            "err": "Tạo GPO đặt `Minimum password length = 16` rồi liên kết vào `OU=BanGiamHieu` nhưng thử đổi mật khẩu user trong OU đó vẫn không thấy áp dụng!",
            "fix": "GPO mật khẩu chỉ có tác dụng với tài khoản Domain khi đặt tại **mức Domain** (`Default Domain Policy`); muốn phân tách theo nhóm bắt buộc dùng **Fine-Grained Password Policy (PSO)**!"
          },
          {
            "err": "Đặt `Account lockout duration = 0` (khóa vĩnh viễn cho tới khi Admin mở tay) khiến kẻ xấu dễ gây từ chối dịch vụ (DoS) khóa sạch tài khoản cả trường!",
            "fix": "Đặt thời gian tự mở khóa hợp lý (ví dụ **15–30 phút**) để vừa chặn Brute Force vừa tránh quá tải Helpdesk và chống DoS."
          }
        ],
        "securityNotes": "Theo hướng dẫn hiện đại của NIST và Microsoft Security Baseline: ưu tiên độ dài mật khẩu mạnh (passphrase ≥ 12–14 ký tự) + bật MFA trên dịch vụ đám mây + triển khai **Windows LAPS** trên 100% máy trạm Windows 11!",
        "quiz": [
          {
            "q": "Nếu bạn muốn áp dụng chính sách mật khẩu **nghiêm ngặt hơn riêng cho nhóm `Domain Admins`** (16 ký tự) trong khi học sinh dùng 10 ký tự, bạn PHẢI sử dụng cơ chế nào của Active Directory?",
            "opts": [
              "**Fine-Grained Password Policy (PSO – Password Settings Object)** gắn vào Security Group",
              "Tạo một GPO mật khẩu mới liên kết vào OU chứa Admin",
              "Sửa tệp `hosts` trên máy Admin",
              "Cấu hình trong DHCP Scope Options"
            ],
            "ans": 0,
            "exp": "GPO mật khẩu truyền thống chỉ áp ở mức toàn Domain; chỉ PSO mới phân tách theo Group/User được."
          },
          {
            "q": "Công nghệ **Windows LAPS** tích hợp sẵn trên Windows Server 2022/2025 và Windows 11 giải quyết lỗ hổng bảo mật lớn nào?",
            "opts": [
              "Ngăn nguy cơ dùng chung 1 mật khẩu Local Administrator giống nhau trên hàng trăm máy trạm (Pass-the-Hash / Lateral Movement) bằng cách tự tạo và xoay vòng mật khẩu ngẫu nhiên duy nhất cho từng máy lưu mã hóa trong AD",
              "Tự động tạo bản ghi DNS",
              "Thay thế hoàn toàn Firewall",
              "Nén dung lượng ổ cứng"
            ],
            "ans": 0,
            "exp": "Windows LAPS là công cụ bắt buộc phải có trong mọi hạ tầng Windows doanh nghiệp hiện đại."
          },
          {
            "q": "Thiết lập **`Account lockout threshold = 5`** và **`Account lockout duration = 15 minutes`** nhằm ngăn chặn kiểu tấn công nào?",
            "opts": [
              "Tấn công dò mật khẩu tự động (Brute Force / Password Guessing)",
              "Tấn công ARP Spoofing",
              "Hỏng phần cứng ổ đĩa RAID",
              "Xung đột IP DHCP"
            ],
            "ans": 0,
            "exp": "Tự động khóa tạm 15 phút làm vô hiệu hóa mọi nỗ lực thử hàng nghìn mật khẩu."
          },
          {
            "q": "Vì sao KHÔNG nên đặt `Account lockout duration = 0` (khóa vĩnh viễn chờ Admin mở tay) cho toàn bộ tài khoản người dùng phổ thông?",
            "opts": [
              "Kẻ xấu có thể cố tình nhập sai 5 lần cho hàng loạt tài khoản để gây khóa hàng loạt (Account Lockout DoS) làm tê liệt công việc toàn trường",
              "Vì số 0 không hợp lệ",
              "Vì tài khoản sẽ bị xóa luôn",
              "Vì Windows không hỗ trợ mở khóa"
            ],
            "ans": 0,
            "exp": "Thời gian tự mở 15–30 phút cân bằng tốt giữa bảo mật và vận hành."
          },
          {
            "q": "Thiết lập **`Enforce password history = 12`** trong Password Policy có tác dụng gì?",
            "opts": [
              "Hệ thống ghi nhớ 12 mật khẩu gần nhất và ngăn người dùng đặt lại trùng mật khẩu cũ đã từng dùng",
              "Bắt buộc mật khẩu dài đúng 12 ký tự",
              "Đổi mật khẩu sau 12 giờ",
              "Khóa tài khoản sau 12 lần đăng nhập"
            ],
            "ans": 0,
            "exp": "Kết hợp với `Minimum password age = 1 day` ngăn người dùng đổi vòng 12 lần trong 1 phút để quay về mật khẩu cũ!"
          },
          {
            "q": "Chính sách **`Interactive logon: Machine inactivity limit = 600 seconds`** trên GPO giúp tăng cường bảo mật vật lý như thế nào?",
            "opts": [
              "Tự động khóa màn hình máy trạm Windows 11 sau 10 phút không có thao tác chuột/bàn phím để người lạ đi ngang không truy cập trộm phiên làm việc",
              "Tự động tắt nguồn máy chủ",
              "Xóa dữ liệu người dùng sau 10 phút",
              "Ngắt kết nối mạng LAN"
            ],
            "ans": 0,
            "exp": "Cực kỳ quan trọng đối với máy tính khối Giáo viên và Hành chính."
          },
          {
            "q": "Khi một GPO mật khẩu (`Minimum password length = 12`) được tạo và liên kết nhầm vào `OU=GiaoVien` (không phải mức Domain), chính sách đó thực sự tác động lên loại tài khoản nào?",
            "opts": [
              "Chỉ tác động lên các **tài khoản cục bộ (Local Accounts)** trên các máy tính nằm trong OU đó — KHÔNG tác động lên tài khoản Domain!",
              "Tác động lên toàn bộ Domain",
              "Xóa sạch OU GiaoVien",
              "Tự động chuyển sang PSO"
            ],
            "ans": 0,
            "exp": "Đây là kiến thức phân biệt cực kỳ quan trọng về phạm vi Account Policies trong GPO."
          },
          {
            "q": "Lệnh PowerShell nào dùng để cập nhật nhanh chính sách mật khẩu mặc định của Domain `school.example`?",
            "opts": [
              "`Set-ADDefaultDomainPasswordPolicy`",
              "`Set-ADUser -AllPassword`",
              "`Update-GPO -Password`",
              "`New-ADPassword`"
            ],
            "ans": 0,
            "exp": "Thuộc module `ActiveDirectory`."
          },
          {
            "q": "Đâu là lý do thiết lập **`Minimum password age = 1 day`** nên đi kèm cùng **`Enforce password history`**?",
            "opts": [
              "Ngăn người dùng lách luật bằng cách đổi mật khẩu liên tục nhiều lần trong vài phút để đẩy mật khẩu cũ ra khỏi lịch sử rồi đặt lại mật khẩu cũ!",
              "Để bắt người dùng đổi mật khẩu mỗi ngày",
              "Để tăng tốc độ đăng nhập",
              "Không có tác dụng gì"
            ],
            "ans": 0,
            "exp": "Hai chính sách này luôn đi cặp với nhau."
          },
          {
            "q": "Khi một tài khoản bị khóa do nhập sai mật khẩu quá ngưỡng, Event ID kinh điển nào được ghi lại trên Domain Controller (PDC Emulator) giúp quản trị viên tìm ra chính xác máy tính nào đang gõ sai mật khẩu?",
            "opts": [
              "**Event ID `4740`** (A user account was locked out — ghi rõ tên máy `Caller Computer Name`)",
              "Event ID `100`",
              "Event ID `80`",
              "Event ID `404`"
            ],
            "ans": 0,
            "exp": "Tra cứu Event ID `4740` trong Security Log của PDC Emulator giúp xác định ngay nguồn khóa tài khoản!"
          }
        ],
        "summary": "Kết hợp Default Domain Policy, Fine-Grained Password Policy (PSO), Screen Lock và Windows LAPS dựng nên lá chắn bảo mật toàn diện cho tài khoản và máy trạm."
      },
      {
        "id": 44,
        "title": "Bài 44. Triển khai chính sách quản lý phòng máy tính",
        "simId": "ws-sim-gpo",
        "labModule": "gpo",
        "objectives": [
          "Thiết kế trọn bộ **GPO chuẩn hóa Phòng máy tính trường học** áp dụng cho 3 OU `PhongMay01`, `PhongMay02`, `PhongMay03` (120 máy trạm Windows 11).",
          "Cấu hình 6 chính sách phòng máy thực chiến: (1) Hạn chế truy cập **Control Panel & Settings**; (2) Chặn **USB Removable Storage** chống lây mã độc; (3) Tự động ánh xạ **Ổ đĩa mạng (`S:`, `Z:`)** bằng Group Policy Preferences; (4) Đặt hình nền nội quy thống nhất; (5) Chặn chạy Command Prompt/Registry Editor (`regedit`); (6) Bật Windows Defender Firewall & khóa thay đổi mạng.",
          "Kiểm chứng toàn bộ chính sách bằng `gpupdate /force` và `gpresult /r` trong Windows Server Lab."
        ],
        "coreTheory": [
          "Quản lý 120 máy tính học sinh ở 3 phòng tin học là bài toán kinh điển chứng minh sức mạnh kỳ diệu của **Group Policy**: thay vì đi cấu hình từng máy rồi vài hôm học sinh lại đổi hình nền, cài phần mềm rác hay cắm USB nhiễm virus, bạn chỉ cần thiết lập **1 bộ GPO Phòng máy** gắn vào `OU=PhongMay01..03` và `OU=HocSinh`!",
          "Sáu thiết lập vàng cho GPO Phòng máy học sinh:\n1. **Chặn thiết bị lưu trữ USB** (*Computer Config → Admin Templates → System → Removable Storage Access → All Removable Storage classes: Deny all access*) — ngăn lây lan mã độc qua USB và chống chép tài liệu thi trái phép (nhưng chuột và bàn phím USB vẫn hoạt động bình thường!).\n2. **Cấm mở Control Panel & PC Settings** (*User Config → Admin Templates → Control Panel → Prohibit access to Control Panel and PC settings*) và cấm `regedit` / `cmd`.\n3. **Ánh xạ tự động ổ đĩa mạng (Drive Maps)** qua **Group Policy Preferences** (ví dụ ổ `S:` → `\\\\FILE01\\TaiLieuChung`, ổ `H:` → `\\\\FILE01\\Home\\%LogonUser%` dùng biến môi trường tự động cho từng học sinh!).\n4. **Đồng bộ hình nền nội quy phòng máy** (*Desktop Wallpaper* lưu trên `\\\\FILE01\\TaiLieuChung\\wallpaper.jpg`).\n5. **Khóa màn hình / Tắt tự động sau giờ học** tiết kiệm điện.\n6. **Bật **Loopback Processing (Merge)**** trên OU `PhongMay01..03` để đảm bảo chính sách phòng máy luôn nhất quán trên các máy phòng tin học!",
          "Điểm khác biệt quan trọng giữa **Group Policy Policies** (khóa cứng, người dùng không thể sửa lại) và **Group Policy Preferences (GPP)** (linh hoạt, cung cấp ổ đĩa mạng, máy in, shortcut và hỗ trợ **Item-Level Targeting** cực thông minh!)."
        ],
        "versionDiff": "Các đường dẫn GPO phòng máy (`Removable Storage Access`, `Prohibit access to Control Panel and PC settings`, `GPP Drive Maps`) hoạt động ổn định trên Windows Server 2019/2022/2025 áp xuống máy trạm Windows 11 (nhớ cập nhật bộ `.admx` Windows 11 vào Central Store!).",
        "glossary": [
          {
            "en": "Removable Storage Access Policy",
            "vi": "Chính sách GPO chặn đọc/ghi ổ đĩa USB mà vẫn giữ nguyên chuột/bàn phím USB"
          },
          {
            "en": "Group Policy Preferences (GPP)",
            "vi": "Mở rộng của GPO dùng ánh xạ ổ đĩa mạng, cài máy in, tạo shortcut linh hoạt"
          },
          {
            "en": "Item-Level Targeting",
            "vi": "Bộ lọc chi tiết trong GPP cho phép nhắm từng mục theo nhóm, dải IP hoặc tên máy"
          },
          {
            "en": "%LogonUser%",
            "vi": "Biến động tự động thay bằng tên tài khoản đang đăng nhập khi ánh xạ ổ đĩa cá nhân"
          }
        ],
        "diagram": {
          "title": "Bộ GPO Chuẩn hóa 120 Máy Tính Phòng Tin Học (school.example)",
          "nodes": [
            "GPO-PM-USB-Block (Chặn ổ USB, giữ chuột/phím)",
            "GPO-PM-LockUI (Cấm Control Panel / regedit)",
            "GPO-PM-DriveMap (Tự gắn ổ S: Chung & H: Cá nhân)",
            "GPO-PM-Wallpaper (Hình nền nội quy thống nhất)",
            "Kiểm chứng: gpupdate /force & gpresult /r trên PM01-PC01"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Group Policy (GPMC) → Chính sách Phòng máy tính",
          "desc": "Bật đồng thời các công tắc Hình nền, Khóa Control Panel, Chặn USB, Khóa màn hình và Ổ đĩa mạng rồi xem kết quả trên máy trạm!"
        },
        "steps": [
          "Mở thẻ **Group Policy (GPMC)** trong Windows Server Lab, tạo GPO `GPO-PhongMay-ToanDien`.",
          "Bật đủ 5 chính sách phòng máy: Hình nền trường học, Hạn chế Control Panel, Chặn USB lưu trữ, Khóa màn hình 5 phút và Ánh xạ ổ đĩa mạng `S: → \\\\FILE01\\TaiLieuChung`.",
          "Liên kết GPO vào `OU=PhongMay01`, chạy `gpupdate /force` và `gpresult /r` để kiểm tra áp dụng thành công 100%!"
        ],
        "powershell": {
          "cmd": "Invoke-GPUpdate -Computer \"PM01-PC01.school.example\" -Force -RandomDelayInMinutes 0",
          "desc": "Chủ động đẩy lệnh làm mới Group Policy từ xa xuống máy trạm phòng máy ngay lập tức từ Domain Controller!"
        },
        "realExample": "Trước mỗi kỳ thi Tin học cấp trường, quản trị viên chỉ cần kích hoạt thêm 1 liên kết GPO `GPO-CheDoThi-BlockWeb` trên `OU=PhongMay01` và chạy `Invoke-GPUpdate` — sau 30 giây, tất cả 40 máy Phòng máy 01 đồng loạt khóa USB, khóa Internet ngoài và chỉ mở đúng trang thi nội bộ `http://thi.school.example`!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (Group Policy), hoàn thiện cấu hình GPO phòng máy liên kết tới `OU=PhongMay01` và kiểm tra kết quả trên `PM01-PC01`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Áp dụng chế độ ánh xạ ổ đĩa mạng cá nhân `H: → \\\\FILE01\\HocSinh\\%LogonUser%` và giải thích cách tránh làm GPO phòng máy ảnh hưởng nhầm sang tài khoản `Domain Admins` khi Admin ra phòng máy sửa máy!"
        },
        "commonErrors": [
          {
            "err": "Gắn GPO chặn Control Panel / cmd / regedit lên cả mức Domain làm khóa luôn chính tài khoản Quản trị viên trên mọi máy!",
            "fix": "Chỉ liên kết GPO hạn chế người dùng vào `OU=HocSinh` / `OU=PhongMay01..03`, hoặc dùng Security Filtering / Deny Apply Group Policy cho nhóm `Domain Admins`!"
          },
          {
            "err": "Chặn nhầm toàn bộ cổng USB ở tầng BIOS làm tắt cả chuột và bàn phím USB của học sinh!",
            "fix": "Dùng chính sách **Removable Storage Access** của Windows GPO chỉ chặn lớp thiết bị lưu trữ (`USB Flash Drive / Disk`), giữ nguyên chuột và bàn phím hoạt động bình thường!"
          }
        ],
        "securityNotes": "Chặn USB lưu trữ bằng GPO là một trong những biện pháp hiệu quả nhất ngăn chặn mã độc từ bên ngoài lây vào mạng phòng máy trường học và ngăn rò rỉ đề thi!",
        "quiz": [
          {
            "q": "Chính sách GPO **`All Removable Storage classes: Deny all access`** tác động lên thiết bị nào của máy trạm Windows 11?",
            "opts": [
              "Chặn truy cập đọc/ghi các thiết bị lưu trữ di động (USB Flash Drive, ổ cứng gắn ngoài, thẻ nhớ), còn chuột và bàn phím USB vẫn hoạt động bình thường!",
              "Ngắt nguồn toàn bộ các cổng USB làm liệt cả chuột và bàn phím",
              "Xóa ổ cứng `C:` bên trong máy",
              "Tắt màn hình"
            ],
            "ans": 0,
            "exp": "Windows phân loại lớp thiết bị (Device Class) rất rõ ràng nên chỉ chặn nhóm Storage."
          },
          {
            "q": "Để tự động gắn ổ đĩa mạng `S:` trỏ tới `\\\\FILE01\\TaiLieuChung` cho 120 máy trạm mà không cần viết kịch bản `.bat` thủ công, tính năng nào của GPO được dùng?",
            "opts": [
              "**Group Policy Preferences (GPP) → Drive Maps**",
              "Password Policy",
              "DNS Forwarder",
              "Hyper-V Switch"
            ],
            "ans": 0,
            "exp": "GPP Drive Maps trực quan, hỗ trợ đặt nhãn ổ đĩa và lọc Item-Level Targeting."
          },
          {
            "q": "Khi dùng GPP Drive Maps ánh xạ ổ đĩa cá nhân riêng cho từng học sinh với đường dẫn `\\\\FILE01\\Home\\%LogonUser%`, biến `%LogonUser%` có tác dụng gì?",
            "opts": [
              "Tự động thay thế bằng tên tài khoản người đang đăng nhập (ví dụ `hs_an` gắn ổ tới `\\\\FILE01\\Home\\hs_an`) chỉ bằng 1 quy tắc GPO duy nhất!",
              "Gắn tất cả học sinh vào cùng 1 thư mục tên `%LogonUser%`",
              "Đổi mật khẩu người dùng",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Biến động trong GPP tiết kiệm công sức tạo hàng trăm quy tắc riêng lẻ."
          },
          {
            "q": "Lệnh PowerShell nào trên Windows Server cho phép quản trị viên **đẩy lệnh làm mới Group Policy (`gpupdate`) từ xa** xuống các máy trạm trong một OU?",
            "opts": [
              "`Invoke-GPUpdate`",
              "`Start-ADPolicy`",
              "`Push-GPOAll`",
              "`Send-PolicyNow`"
            ],
            "ans": 0,
            "exp": "Rất hữu ích khi cần kích hoạt chính sách phòng thi ngay lập tức cho 40 máy."
          },
          {
            "q": "Cách tốt nhất để ngăn một GPO khóa giao diện (`Prohibit Control Panel & cmd`) không tự khóa nhầm chính quản trị viên IT khi họ ra phòng máy hỗ trợ kỹ thuật là gì?",
            "opts": [
              "Chỉ gắn GPO vào `OU=HocSinh` (hoặc cấp quyền **Apply Group Policy = Deny** riêng cho nhóm quản trị IT trên GPO đó)",
              "Không dùng GPO nữa",
              "Xóa tài khoản Domain Admin",
              "Cài lại Windows mỗi lần sửa máy"
            ],
            "ans": 0,
            "exp": "Tách bạch OU và dùng Security Filtering giúp IT luôn giữ toàn quyền xử lý sự cố."
          },
          {
            "q": "Sự khác nhau chính giữa **Group Policy Policies** và **Group Policy Preferences (GPP)** là gì?",
            "opts": [
              "Policies khóa chặt cấu hình (làm mờ nút chỉnh trên máy trạm); Preferences linh hoạt hơn, dùng cho thiết lập tiện ích như ổ đĩa mạng, máy in, shortcut và hỗ trợ Item-Level Targeting",
              "Preferences không chạy trên Windows 11",
              "Policies chỉ dùng cho hình nền",
              "Hai khái niệm giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Kết hợp Policies (bảo mật/khóa chặt) và Preferences (tiện ích người dùng) là công thức hoàn hảo."
          },
          {
            "q": "Khi cấu hình chính sách đặt **Desktop Wallpaper** thống nhất cho 120 máy phòng máy, tệp ảnh hình nền (`noiquy.jpg`) nên được lưu ở đâu?",
            "opts": [
              "Trên một thư mục chia sẻ mạng có quyền đọc cho `Authenticated Users` (ví dụ `\\\\FILE01\\TaiLieuChung\\noiquy.jpg` hoặc trong `NETLOGON`)",
              "Trên ổ `C:\\Users\\Admin\\Desktop` của riêng máy chủ DC01 (máy trạm không truy cập được!)",
              "Trên USB cá nhân của kỹ thuật viên",
              "Trong thùng rác"
            ],
            "ans": 0,
            "exp": "Máy trạm cần đọc được tệp ảnh đó qua đường dẫn UNC hợp lệ."
          },
          {
            "q": "Nếu một máy trạm ở Phòng máy 01 báo không nhận được GPO mới vừa tạo, trình tự kiểm tra nhanh chuẩn nhất trên máy trạm đó là gì?",
            "opts": [
              "Kiểm tra máy đã nằm đúng `OU=PhongMay01` chưa → kiểm tra DNS/kết nối DC → chạy `gpupdate /force` → kiểm tra báo cáo bằng `gpresult /r`",
              "Định dạng lại ổ đĩa C:",
              "Đổi màn hình máy tính",
              "Cài lại IIS Web Server"
            ],
            "ans": 0,
            "exp": "95% lỗi GPO nằm ở vị trí OU, lỗi DNS hoặc Security Filtering."
          },
          {
            "q": "Chính sách **Prevent access to registry editing tools** trong GPO giúp bảo vệ máy trạm phòng máy khỏi hành vi nào?",
            "opts": [
              "Ngăn học sinh mở `regedit.exe` để tự ý chỉnh sửa Registry phá vỡ cấu hình Windows hoặc vượt rào giới hạn",
              "Ngăn lưu tệp Word",
              "Ngăn bật loa",
              "Ngăn kết nối máy in"
            ],
            "ans": 0,
            "exp": "Kết hợp khóa Control Panel + cmd + regedit giữ phòng máy luôn sạch và ổn định."
          },
          {
            "q": "Trong GPP Drive Maps, hai chế độ hành động **`Update`** và **`Replace`** khác nhau như thế nào?",
            "opts": [
              "`Update` giữ nguyên ổ đĩa mạng nếu đã tồn tại và chỉ cập nhật thuộc tính mới (không ngắt tệp đang mở); `Replace` ngắt kết nối ổ đĩa cũ rồi tạo lại mới hoàn toàn (có thể làm đứt tệp đang làm việc!)",
              "Hai chế độ giống hệt nhau",
              "`Replace` không cần đường dẫn UNC",
              "`Update` sẽ xóa ổ đĩa mạng"
            ],
            "ans": 0,
            "exp": "Microsoft khuyến nghị luôn ưu tiên chọn **Update** cho Drive Maps để tránh làm gián đoạn người dùng đang mở tệp!"
          }
        ],
        "summary": "Triển khai bộ GPO Phòng máy kết hợp Group Policy Preferences biến việc vận hành 120 máy trạm trở nên đồng nhất, sạch sẽ, an toàn và chỉ mất vài cú nhấp chuột khi cần thay đổi."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 11 – Group Policy",
      "questions": [
        {
          "q": "Thứ tự xử lý chuẩn **LSDOU** của Group Policy là gì?",
          "opts": [
            "Local → Site → Domain → OU (áp sau cùng thắng khi không có Enforced)",
            "OU → Domain → Site → Local",
            "Domain → Site → OU → Local",
            "Local thắng mọi cấp"
          ],
          "ans": 0,
          "exp": "GPO càng gần đối tượng càng được ưu tiên áp dụng sau cùng."
        },
        {
          "q": "Khi Domain GPO bật **Enforced** còn Child OU bật **Block Inheritance**, chính sách nào thắng?",
          "opts": [
            "Domain GPO bật **Enforced** thắng",
            "Block Inheritance thắng",
            "Cả hai đều bị hủy",
            "Máy trạm tự chọn ngẫu nhiên"
          ],
          "ans": 0,
          "exp": "Enforced luôn vượt qua Block Inheritance."
        },
        {
          "q": "Để áp dụng chính sách mật khẩu mạnh riêng cho nhóm `Domain Admins` khác với mặc định Domain, ta dùng tính năng nào?",
          "opts": [
            "Fine-Grained Password Policy (PSO)",
            "GPO gắn vào OU Admin",
            "DHCP Options",
            "DNS CNAME"
          ],
          "ans": 0,
          "exp": "Chỉ PSO mới áp chính sách mật khẩu riêng theo Group/User trong AD."
        },
        {
          "q": "Hai lệnh dòng lệnh cơ bản nhất trên máy trạm Windows 11 để ép cập nhật và kiểm tra GPO đã áp dụng là gì?",
          "opts": [
            "`gpupdate /force` và `gpresult /r`",
            "`ipconfig /all` và `ping`",
            "`chkdsk` và `format`",
            "`netstat` và `arp`"
          ],
          "ans": 0,
          "exp": "Cặp lệnh không thể thiếu khi triển khai và gỡ lỗi GPO."
        },
        {
          "q": "Giải pháp tích hợp sẵn trên Windows Server 2022/2025 và Windows 11 tự sinh mật khẩu Local Admin riêng cho từng máy lưu mã hóa trong AD là gì?",
          "opts": [
            "Windows LAPS",
            "SMBv1",
            "Telnet",
            "APIPA"
          ],
          "ans": 0,
          "exp": "Windows LAPS chấm dứt lỗ hổng dùng chung mật khẩu Local Admin toàn mạng."
        }
      ]
    }
  },
  {
    "id": 12,
    "title": "Chương 12. Quản trị máy chủ Web IIS",
    "desc": "Kiến trúc IIS, cài đặt & cấu hình IIS, tạo Website – Application Pool – Virtual Directory và cấu hình HTTPS, chứng chỉ số & Website Bindings.",
    "lessons": [
      {
        "id": 45,
        "title": "Bài 45. Giới thiệu Internet Information Services",
        "simId": "ws-sim-iis",
        "labModule": "iis",
        "objectives": [
          "Hiểu kiến trúc lõi của máy chủ web **IIS (Internet Information Services 10.0)** trên Windows Server 2019/2022/2025.",
          "Phân biệt chính xác vai trò của 3 thành phần nền tảng: **`HTTP.sys`** (lắng nghe nhân Kernel), **`WAS` (Windows Process Activation Service)** và **`w3wp.exe` (Worker Process)** bên trong Application Pool.",
          "So sánh IIS với Apache/Nginx và nhận diện các kịch bản triển khai tối ưu cho IIS (ASP.NET Core, cổng thông tin nội bộ, tích hợp xác thực Windows/AD)."
        ],
        "coreTheory": [
          "**IIS (Internet Information Services 10.0)** là máy chủ Web mạnh mẽ, tích hợp sẵn và miễn phí bản quyền đi kèm mọi phiên bản Windows Server 2019, 2022 và 2025. IIS phục vụ hoàn hảo cả trang web tĩnh (HTML/CSS/JS), ứng dụng doanh nghiệp **ASP.NET / ASP.NET Core** lẫn PHP, đồng thời tích hợp mượt mà với **Windows Authentication (Active Directory/Kerberos)** và **TLS 1.3 / HTTP/3**!",
          "Kiến trúc xử lý yêu cầu thông minh của IIS giúp 1 máy chủ chạy an toàn hàng chục website độc lập:\n1. **`HTTP.sys` (Kernel-mode Driver)**: lắng nghe mọi kết nối HTTP/HTTPS trên cổng 80/443 ngay trong nhân hệ điều hành, giải mã TLS, lưu cache siêu tốc và đưa yêu cầu vào đúng hàng đợi của từng website.\n2. **`WAS` (Windows Process Activation Service)**: đọc cấu hình từ tệp trung tâm `applicationHost.config`, khởi chạy và giám sát sức khỏe các tiến trình xử lý.\n3. **`w3wp.exe` (Worker Process)**: chạy bên trong một **Application Pool cô lập**! Nhờ cô lập này, nếu Website A bị lỗi mã nguồn treo tiến trình `w3wp.exe`, Website B chạy ở Application Pool khác vẫn hoạt động bình thường 100%!",
          "Thư mục gốc mặc định khi mới cài IIS nằm tại **`C:\\inetpub\\wwwroot`** và dịch vụ Windows lõi đại diện cho IIS là **`W3SVC`** (World Wide Web Publishing Service)."
        ],
        "versionDiff": "IIS 10.0 trên **Windows Server 2022 và 2025** bổ sung hỗ trợ giao thức hiện đại **TLS 1.3** và **HTTP/3 (chạy trên QUIC UDP 443)** vượt trội về tốc độ và bảo mật so với IIS 10.0 trên Windows Server 2019 (chỉ HTTP/2 & TLS 1.2).",
        "glossary": [
          {
            "en": "IIS (Internet Information Services)",
            "vi": "Máy chủ ứng dụng Web chính thức tích hợp trong Windows Server"
          },
          {
            "en": "HTTP.sys",
            "vi": "Trình điều khiển tầng nhân (Kernel) tiếp nhận và định tuyến mọi gói tin HTTP/HTTPS của IIS"
          },
          {
            "en": "Worker Process (w3wp.exe)",
            "vi": "Tiến trình thực thi mã nguồn website chạy cô lập trong từng Application Pool"
          },
          {
            "en": "W3SVC",
            "vi": "Tên dịch vụ Windows cốt lõi của World Wide Web Publishing Service"
          }
        ],
        "diagram": {
          "title": "Kiến trúc xử lý yêu cầu bên trong máy chủ Web IIS 10.0",
          "nodes": [
            "Trình duyệt Client (HTTP 80 / HTTPS 443)",
            "HTTP.sys (Kernel Listener & TLS 1.3)",
            "WAS (Đọc applicationHost.config)",
            "Application Pool A → w3wp.exe (Cổng thông tin)",
            "Application Pool B → w3wp.exe (Thư viện số)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → IIS Web Server",
          "desc": "Quan sát các Website, Application Pool, cổng HTTP/HTTPS và trạng thái dịch vụ W3SVC đang chạy."
        },
        "steps": [
          "Mở thẻ **IIS Web Server** trong Windows Server Lab để quan sát danh sách Website đang chạy trên `WEB01` (`portal.school.example`, `thuvien.school.example`).",
          "Kiểm tra trạng thái dịch vụ `W3SVC` trong PowerShell Lab bằng `Get-Service W3SVC`.",
          "Quan sát mô phỏng luồng xử lý từ Client → `HTTP.sys` → Application Pool → `w3wp.exe` ở khung bên dưới."
        ],
        "powershell": {
          "cmd": "Get-Service -Name W3SVC, WAS | Format-Table Name, DisplayName, Status",
          "desc": "Kiểm tra hai dịch vụ sống còn của IIS Web Server: `W3SVC` và `WAS`."
        },
        "realExample": "Trường THPT đặt máy chủ `WEB01` trong vùng **DMZ** chạy đồng thời 3 cổng web (Trang chủ trường, Thư viện số, Cổng tra cứu điểm) trên 3 Application Pool cô lập riêng — bảo trì hoặc khởi động lại 1 cổng hoàn toàn không làm gián đoạn 2 cổng còn lại!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Kiểm tra dịch vụ `W3SVC` bằng PowerShell Lab và liệt kê các Website hiện có trong thẻ IIS Web Server của Windows Server Lab."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích cơ chế cô lập lỗi của `Application Pool` (`w3wp.exe`) và nêu 2 nâng cấp lớn của IIS trên Windows Server 2022/2025 so với 2019."
        },
        "commonErrors": [
          {
            "err": "Để tất cả 10 website cùng dùng chung `DefaultAppPool` khiến 1 website lỗi rò rỉ bộ nhớ làm sập đồng loạt cả 9 website kia!",
            "fix": "Mỗi website quan trọng PHẢI chạy trên một **Application Pool riêng biệt**."
          },
          {
            "err": "Chạy một phần mềm khác (như Skype cũ, Apache hoặc dịch vụ phụ) chiếm mất cổng `TCP 80` trước khiến IIS báo không thể Start Website!",
            "fix": "Kiểm tra tiến trình đang chiếm cổng 80 bằng `Get-NetTCPConnection -LocalPort 80`."
          }
        ],
        "securityNotes": "Luôn đặt máy chủ Web IIS công khai trong vùng **DMZ**, bật chế độ ẩn header tiết lộ phiên bản máy chủ (`X-Powered-By`, `Server`) và không bao giờ cấp quyền ghi (`Write`) lên thư mục mã nguồn cho tài khoản ẩn danh!",
        "quiz": [
          {
            "q": "Thành phần tầng nhân (Kernel-mode) nào của IIS chịu trách nhiệm trực tiếp lắng nghe cổng 80/443, giải mã TLS và định tuyến yêu cầu HTTP vào đúng hàng đợi?",
            "opts": [
              "`HTTP.sys`",
              "`NTDS.dit`",
              "`DHCPServer`",
              "`Explorer.exe`"
            ],
            "ans": 0,
            "exp": "`HTTP.sys` giúp IIS đạt hiệu năng rất cao và bảo vệ các tiến trình người dùng."
          },
          {
            "q": "Tên tệp tiến trình thực thi (**Worker Process**) chạy bên trong mỗi Application Pool của IIS là gì?",
            "opts": [
              "`w3wp.exe`",
              "`svchost.exe`",
              "`notepad.exe`",
              "`cmd.exe`"
            ],
            "ans": 0,
            "exp": "Khi xem Task Manager trên Web Server thấy nhiều tiến trình `w3wp.exe` tức là nhiều Application Pool đang chạy cô lập."
          },
          {
            "q": "Thư mục gốc mặc định chứa tệp trang web khi vừa cài xong IIS trên Windows Server là gì?",
            "opts": [
              "`C:\\inetpub\\wwwroot`",
              "`C:\\Windows\\NTDS`",
              "`C:\\Program Files\\DNS`",
              "`D:\\DHCP`"
            ],
            "ans": 0,
            "exp": "Nên chuyển thư mục chứa mã nguồn website thật sang phân vùng dữ liệu riêng như `D:\\Websites`!"
          },
          {
            "q": "Hai cải tiến giao thức hiện đại nổi bật của IIS 10.0 trên **Windows Server 2022 và 2025** so với Windows Server 2019 là gì?",
            "opts": [
              "Hỗ trợ **TLS 1.3** mặc định và **HTTP/3 (trên QUIC UDP 443)**",
              "Quay lại dùng HTTP/0.9",
              "Loại bỏ HTTPS",
              "Chỉ hỗ trợ Telnet"
            ],
            "ans": 0,
            "exp": "TLS 1.3 và HTTP/3 tăng tốc độ tải trang và tăng cường bảo mật mã hóa."
          },
          {
            "q": "Tên dịch vụ Windows cốt lõi của IIS Web Server dùng với lệnh `Get-Service` / `Restart-Service` là gì?",
            "opts": [
              "`W3SVC` (World Wide Web Publishing Service)",
              "`IISRUN`",
              "`HTTPWEB`",
              "`NTDS`"
            ],
            "ans": 0,
            "exp": "Kết hợp cùng `WAS` (Windows Process Activation Service)."
          },
          {
            "q": "Tệp cấu hình XML trung tâm lưu toàn bộ thông tin Website, Bindings và Application Pool của IIS nằm ở đâu?",
            "opts": [
              "`C:\\Windows\\System32\\inetsrv\\config\\applicationHost.config`",
              "`C:\\Windows\\hosts`",
              "`C:\\web.txt`",
              "`C:\\inetpub\\config.ini`"
            ],
            "ans": 0,
            "exp": "Sao lưu `applicationHost.config` giúp khôi phục cấu hình IIS rất nhanh!"
          },
          {
            "q": "Lợi ích lớn nhất của việc tách mỗi Website chạy trên một **Application Pool** riêng biệt là gì?",
            "opts": [
              "**Cô lập lỗi và bảo mật**: nếu 1 website bị treo/rò rỉ RAM, chỉ riêng tiến trình `w3wp.exe` của nó bị ảnh hưởng, các website khác vẫn hoạt động bình thường",
              "Không cần mua tên miền",
              "Tự động viết mã HTML",
              "Giảm số cổng TCP về 0"
            ],
            "ans": 0,
            "exp": "Cô lập tiến trình là nguyên lý vàng khi host nhiều website trên 1 máy chủ."
          },
          {
            "q": "Kiến trúc mạng chuẩn nên đặt máy chủ Web IIS phục vụ người dùng bên ngoài Internet ở vùng nào?",
            "opts": [
              "Vùng **DMZ (Demilitarized Zone)** tách biệt với mạng LAN nội bộ bằng Firewall",
              "Đặt chung trên máy chủ Domain Controller",
              "Đặt chung trên máy tính học sinh",
              "Không cần Firewall"
            ],
            "ans": 0,
            "exp": "Cô lập máy chủ tiếp xúc Internet trong DMZ bảo vệ toàn bộ mạng nội bộ."
          },
          {
            "q": "Tính năng **Request Filtering** tích hợp sẵn trong IIS dùng để làm gì?",
            "opts": [
              "Chặn các yêu cầu HTTP bất thường, giới hạn kích thước tải lên, chặn phần mở rộng tệp nguy hiểm (như `.config`, `.bak`) bị tải trộm",
              "Lọc thư rác email",
              "Cấp địa chỉ IP động",
              "Chia phân vùng ổ cứng"
            ],
            "ans": 0,
            "exp": "Request Filtering là lớp phòng thủ ứng dụng cơ bản rất hữu ích trên IIS."
          },
          {
            "q": "IIS có hỗ trợ tích hợp xác thực tự động bằng tài khoản Active Directory (Windows Authentication / Kerberos) cho các cổng thông tin nội bộ không?",
            "opts": [
              "Có! Đó là một trong những thế mạnh lớn nhất của IIS trong môi trường mạng Windows Domain",
              "Không, chỉ hỗ trợ tài khoản ẩn danh",
              "Chỉ hỗ trợ trên Linux",
              "Chỉ hỗ trợ trên bản Datacenter"
            ],
            "ans": 0,
            "exp": "Người dùng đã đăng nhập Domain có thể vào trang nội bộ mà không cần gõ lại mật khẩu."
          }
        ],
        "summary": "IIS 10.0 kết hợp nhân `HTTP.sys` hiệu năng cao, `WAS` và các Application Pool (`w3wp.exe`) cô lập tạo nền tảng Web Server doanh nghiệp an toàn, hỗ trợ đầy đủ TLS 1.3 và HTTP/3."
      },
      {
        "id": 46,
        "title": "Bài 46. Cài đặt và cấu hình IIS",
        "simId": "ws-sim-iis",
        "labModule": "iis",
        "objectives": [
          "Cài đặt vai trò **Web Server (IIS)** với đúng các Role Services cần thiết (Static Content, Default Document, HTTP Errors, Logging, Compression, Security, Management Console).",
          "Kiểm tra hoạt động trang mặc định `Default Web Site` (`http://localhost`) và cấu hình các thiết lập cốt lõi: **Default Document**, **Directory Browsing (Tắt!)**, **Logging** và **Dynamic/Static Compression**.",
          "Hiểu nguyên tắc tối giản Role Services của IIS để đạt hiệu năng cao và bảo mật tối đa."
        ],
        "coreTheory": [
          "Cài đặt IIS trên Windows Server 2022/2025 cực kỳ nhanh gọn qua Server Manager (*Add Roles and Features → Web Server (IIS)*) hoặc 1 dòng PowerShell: `Install-WindowsFeature -Name Web-Server -IncludeManagementTools`. Tùy nhu cầu ứng dụng, bạn chỉ tích thêm đúng các mô-đun cần dùng (ví dụ `Web-Asp-Net45`, `Web-Windows-Auth`, `Web-Dyn-Compression`, hoặc cài thêm **ASP.NET Core Hosting Bundle** nếu chạy web .NET hiện đại!).",
          "Bốn cấu hình chuẩn ngay sau khi cài xong IIS:\n1. **Default Document**: thứ tự trang chủ ưu tiên (`index.html`, `default.aspx`, `index.php`) khi người dùng chỉ gõ tên miền gốc.\n2. **Directory Browsing**: LUÔN giữ **Disabled (Tắt)** để ngăn khách vãng lai nhìn thấy danh sách toàn bộ thư mục/tệp tin trên máy chủ!\n3. **Logging**: chuyển thư mục lưu nhật ký truy cập (`W3C Extended Log Format`) từ `C:\\inetpub\\logs` sang ổ dữ liệu `D:\\IISLogs` để tránh làm đầy ổ `C:`.\n4. **HTTP Compression**: bật nén Static & Dynamic (Gzip/Brotli) giúp giảm 60–75% dung lượng băng thông tải trang HTML/CSS/JS!",
          "Mở IIS Manager nhanh từ hộp thoại Run bằng lệnh **`inetmgr`**."
        ],
        "versionDiff": "Các lệnh PowerShell cài đặt `Install-WindowsFeature Web-Server` và module quản trị hiện đại `IISAdministration` (`Get-IISSite`, `New-IISSite`) đồng nhất trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "inetmgr",
            "vi": "Lệnh mở nhanh giao diện đồ họa Internet Information Services (IIS) Manager"
          },
          {
            "en": "Default Document",
            "vi": "Danh sách tên tệp trang chủ mặc định (`index.html`, `default.htm`...) ưu tiên mở tự động"
          },
          {
            "en": "Directory Browsing",
            "vi": "Chức năng liệt kê danh sách tệp trong thư mục (cần luôn TẮT trên website thật!)"
          },
          {
            "en": "W3C Log Format",
            "vi": "Định dạng chuẩn ghi nhật ký mọi lượt truy cập HTTP (IP, URL, mã 200/404/500)"
          }
        ],
        "diagram": {
          "title": "Quy trình Cài đặt & Tinh chỉnh Chuẩn sau khi cài IIS",
          "nodes": [
            "1. Install-WindowsFeature Web-Server",
            "2. Kiểm tra http://localhost (200 OK)",
            "3. Đặt Default Document (index.html)",
            "4. Tắt Directory Browsing & Bật Compression",
            "5. Chuyển IIS Logs sang ổ D:\\IISLogs"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → IIS Web Server & Server Manager",
          "desc": "Cài đặt Role Web-Server, khởi động dịch vụ W3SVC và xem trạng thái sẵn sàng của Default Web Site."
        },
        "steps": [
          "Mở PowerShell Lab chạy `Install-WindowsFeature -Name Web-Server -IncludeManagementTools` và `Get-Service W3SVC`.",
          "Mở thẻ **IIS Web Server** trong Windows Server Lab để xem cấu hình `Default Web Site` và `portal.school.example`.",
          "Thử tắt dịch vụ `W3SVC` rồi kiểm tra lỗi website không truy cập được, sau đó khởi động lại để xác nhận phục hồi."
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name Web-Server, Web-Mgmt-Console, Web-Windows-Auth, Web-Dyn-Compression; Start-Service W3SVC",
          "desc": "Cài đặt IIS kèm bảng điều khiển quản trị, xác thực Windows và nén nội dung động."
        },
        "realExample": "Sau khi cài IIS trên `WEB01`, kỹ thuật viên lập tức chuyển IIS Logs sang `D:\\Logs\\IIS`, tắt `Directory Browsing` và cấu hình trang lỗi tùy chỉnh (Custom Error Pages) để không lộ đường dẫn vật lý máy chủ khi có lỗi 404/500.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Cài đặt Role `Web-Server` qua PowerShell Lab và xác minh dịch vụ `W3SVC` ở trạng thái `Running`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích ý nghĩa 4 mã trạng thái HTTP kinh điển mà quản trị viên IIS phải đọc hiểu trong W3C Log: `200`, `301`, `403`, `404` và `500`."
        },
        "commonErrors": [
          {
            "err": "Quên cài **ASP.NET Core Hosting Bundle** khi triển khai ứng dụng web .NET 8/9 lên IIS khiến trang báo lỗi `HTTP 500.19` hoặc `502.5`!",
            "fix": "IIS gốc chạy web tĩnh và .NET Framework; triển khai ASP.NET Core cần cài thêm gói Hosting Bundle chính thức từ Microsoft."
          },
          {
            "err": "Bật `Directory Browsing` để \"tiện xem danh sách tệp\" làm lộ toàn bộ tệp cấu hình/tệp sao lưu lên trình duyệt!",
            "fix": "Luôn tắt `Directory Browsing` trừ những kho tải tài liệu công khai được chủ đích thiết kế riêng."
          }
        ],
        "securityNotes": "Chỉ cài đúng Role Services cần thiết (tránh cài FTP không mã hóa hay WebDAV nếu không dùng); bật Custom Error Pages (chế độ `Detailed errors for local requests and custom error pages for remote requests`) để không lộ thông tin lỗi kỹ thuật ra ngoài.",
        "quiz": [
          {
            "q": "Lệnh gõ trong hộp thoại Run (`Win + R`) để mở nhanh công cụ đồ họa **IIS Manager** là gì?",
            "opts": [
              "`inetmgr`",
              "`dsa.msc`",
              "`diskmgmt.msc`",
              "`gpmc.msc`"
            ],
            "ans": 0,
            "exp": "`inetmgr` mở trực tiếp Internet Information Services Manager."
          },
          {
            "q": "Tùy chọn **`Directory Browsing`** trong IIS nên được thiết lập ở trạng thái nào trên một website sản xuất và vì sao?",
            "opts": [
              "**Disabled (Tắt)** để ngăn người dùng xem liệt kê toàn bộ danh sách tệp và thư mục con trên máy chủ",
              "Enabled (Bật) mặc định cho mọi website",
              "Chỉ bật trên trang đăng nhập Admin",
              "Tắt thì website không mở được `index.html`"
            ],
            "ans": 0,
            "exp": "Tắt Directory Browsing đóng một lỗ hổng lộ thông tin rất phổ biến."
          },
          {
            "q": "Khi người dùng gõ `http://portal.school.example/` mà không ghi tên tệp cụ thể, thiết lập nào trong IIS quyết định tự động mở tệp `index.html`?",
            "opts": [
              "**Default Document**",
              "Directory Browsing",
              "FTP Authorization",
              "DHCP Scope"
            ],
            "ans": 0,
            "exp": "IIS tìm tuần tự từ trên xuống trong danh sách Default Document."
          },
          {
            "q": "Mã trạng thái HTTP **`403 Forbidden`** và **`500 Internal Server Error`** trong nhật ký IIS W3C Log lần lượt báo hiệu điều gì?",
            "opts": [
              "`403`: Máy chủ hiểu yêu cầu nhưng từ chối quyền truy cập (ví dụ sai quyền NTFS/tắt Directory Browsing không có trang chủ); `500`: Lỗi thực thi bên trong mã nguồn/cấu hình máy chủ",
              "`403`: Thành công; `500`: Chuyển hướng trang",
              "`403`: Không tìm thấy DNS; `500`: Mất điện",
              "Cả hai đều là trạng thái bình thường"
            ],
            "ans": 0,
            "exp": "Đọc hiểu mã 2xx/3xx/4xx/5xx là kỹ năng sống còn khi vận hành Web Server."
          },
          {
            "q": "Vì sao nên chuyển thư mục lưu nhật ký truy cập **IIS Logs** ra khỏi đường dẫn mặc định `C:\\inetpub\\logs` sang ổ `D:\\IISLogs`?",
            "opts": [
              "Ngăn tệp nhật ký tích tụ lâu ngày làm đầy cứng phân vùng hệ điều hành `C:` khiến máy chủ treo dịch vụ",
              "Vì ổ `C:` không ghi được tệp văn bản",
              "Để xóa bỏ hoàn toàn việc ghi log",
              "Để tăng tốc độ CPU"
            ],
            "ans": 0,
            "exp": "Kết hợp với tác vụ nén/xóa log cũ định kỳ giữ máy chủ bền bỉ nhiều năm."
          },
          {
            "q": "Chức năng **HTTP Compression (Static & Dynamic)** trong IIS mang lại lợi ích gì?",
            "opts": [
              "Nén dữ liệu phản hồi (HTML, CSS, JS, JSON) trước khi gửi qua mạng giúp giảm mạnh băng thông và tăng tốc độ tải trang cho người dùng",
              "Nén tệp video MP4 nhỏ đi 90%",
              "Mã hóa mật khẩu Active Directory",
              "Tăng dung lượng RAM"
            ],
            "ans": 0,
            "exp": "Rất hiệu quả cho các trang web nhiều văn bản và mã JavaScript."
          },
          {
            "q": "Lệnh PowerShell hiện đại để cài đặt IIS kèm giao diện quản trị IIS Manager trên Windows Server 2022/2025 là gì?",
            "opts": [
              "`Install-WindowsFeature -Name Web-Server -IncludeManagementTools`",
              "`New-WebsiteServer`",
              "`Add-IISAll`",
              "`Start-HttpRole`"
            ],
            "ans": 0,
            "exp": "Tên Role chuẩn là `Web-Server`."
          },
          {
            "q": "Chế độ cấu hình trang báo lỗi (**Error Pages**) an toàn nhất khuyến nghị cho máy chủ IIS công khai là gì?",
            "opts": [
              "`Detailed errors for local requests and custom error pages for remote requests` (chi tiết khi xem tại máy chủ, thông báo thân thiện gọn cho khách từ xa)",
              "Hiển thị toàn bộ Stack Trace lỗi kỹ thuật cho mọi khách Internet",
              "Tắt toàn bộ trang lỗi",
              "Chuyển hướng sang trang quản trị Admin"
            ],
            "ans": 0,
            "exp": "Tránh lộ tên tệp mã nguồn, phiên bản thư viện hay cấu trúc CSDL ra cho kẻ tấn công."
          },
          {
            "q": "Module PowerShell mới của Microsoft dùng để quản trị IIS (với các lệnh `Get-IISSite`, `Start-IISSite`) tên là gì?",
            "opts": [
              "`IISAdministration` (bên cạnh module cũ `WebAdministration`)",
              "`NetTCPIP`",
              "`ActiveDirectory`",
              "`Hyper-V`"
            ],
            "ans": 0,
            "exp": "`IISAdministration` nhanh hơn và tương thích tốt hơn với PowerShell hiện đại."
          },
          {
            "q": "Để kiểm tra nhanh máy chủ IIS vừa cài xong đã phản hồi HTTP 200 ngay tại chính máy chủ đó chưa, ta mở trình duyệt truy cập địa chỉ nào?",
            "opts": [
              "`http://localhost` (hoặc `http://127.0.0.1`)",
              "`http://169.254.1.1`",
              "`ftp://dc01`",
              "`\\\\localhost\\C$`"
            ],
            "ans": 0,
            "exp": "Nếu thấy trang chào mừng xanh IIS nghĩa là `W3SVC` và `HTTP.sys` đã hoạt động hoàn hảo!"
          }
        ],
        "summary": "Cài đặt gọn nhẹ Role `Web-Server`, tắt Directory Browsing, chuyển thư mục Log sang ổ dữ liệu riêng và bật nén HTTP là 4 bước chuẩn hóa bắt buộc của mọi máy chủ IIS."
      },
      {
        "id": 47,
        "title": "Bài 47. Tạo Website, Application Pool và Virtual Directory",
        "simId": "ws-sim-iis",
        "labModule": "iis",
        "objectives": [
          "Tạo và cấu hình hoàn chỉnh nhiều **Website** độc lập trên cùng một máy chủ IIS (đường dẫn vật lý, Application Pool riêng, cổng/Host Name).",
          "Hiểu cấu trúc và cấu hình **Application Pool**: danh tính thực thi (**ApplicationPoolIdentity**), chế độ **Recycling** (tái tạo tiến trình định kỳ chống rò rỉ RAM) và **.NET CLR Version**.",
          "Phân biệt chính xác **Virtual Directory (Thư mục ảo)** và **Web Application** bên trong một Website."
        ],
        "coreTheory": [
          "Một máy chủ IIS duy nhất có thể vận hành hàng chục Website khác nhau (ví dụ `portal.school.example` tại `D:\\Websites\\Portal` và `thuvien.school.example` tại `D:\\Websites\\ThuVien`). Mỗi Website gồm 3 thành phần gắn kết: **(1) Thư mục vật lý (Physical Path)** chứa mã nguồn; **(2) Application Pool** cung cấp tiến trình `w3wp.exe` cô lập; **(3) Bindings** định nghĩa IP + Cổng + Tên miền (Host Name) để `HTTP.sys` phân luồng yêu cầu!",
          "**Application Pool Identity (`ApplicationPoolIdentity`)** là tính năng bảo mật xuất sắc của IIS: thay vì chạy tất cả website dưới một tài khoản chung, IIS tự tạo một **tài khoản ảo riêng biệt** dạng `IIS AppPool\\TenPool` (ví dụ `IIS AppPool\\PortalPool`) cho từng Application Pool! Nhờ đó bạn chỉ cần cấp quyền NTFS **Read** thư mục `D:\\Websites\\Portal` cho đúng `IIS AppPool\\PortalPool` — nếu website khác bị xâm nhập cũng KHÔNG thể đọc sang thư mục của `Portal`!",
          "**Virtual Directory (Thư mục ảo)** ánh xạ một đường dẫn URL con (ví dụ `http://portal.school.example/tailieu`) tới một thư mục nằm ở vị trí vật lý khác (như `E:\\KhoTaiLieuPDF`) mà không cần chép dữ liệu vào thư mục gốc của website! Khác với Virtual Directory (chỉ chia sẻ tệp/đường dẫn), **Web Application** là một ứng dụng độc lập có thể chạy trên một **Application Pool riêng** bên dưới cùng một tên miền Website."
        ],
        "versionDiff": "Các khái niệm Website, `ApplicationPoolIdentity`, Recycling, Virtual Directory và Web Application đồng nhất xuyên suốt Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Application Pool",
            "vi": "Nhóm cô lập tiến trình `w3wp.exe` cho một hoặc nhiều ứng dụng web trong IIS"
          },
          {
            "en": "ApplicationPoolIdentity",
            "vi": "Tài khoản ảo riêng biệt (`IIS AppPool\\TenPool`) dùng phân quyền NTFS cô lập cho từng Website"
          },
          {
            "en": "Recycling",
            "vi": "Cơ chế IIS tạo tiến trình `w3wp.exe` mới sạch sẽ thay thế tiến trình cũ mà không rớt kết nối đang xử lý"
          },
          {
            "en": "Virtual Directory",
            "vi": "Bí danh đường dẫn URL ánh xạ tới một thư mục vật lý nằm ngoài thư mục gốc của Website"
          }
        ],
        "diagram": {
          "title": "Cô lập nhiều Website & Virtual Directory trên 1 máy chủ IIS",
          "nodes": [
            "Website 1: portal.school.example → AppPool: PortalPool",
            "Physical: D:\\Websites\\Portal (NTFS: IIS AppPool\\PortalPool)",
            "Virtual Dir: /tailieu → E:\\KhoTaiLieuPDF",
            "Website 2: thuvien.school.example → AppPool: ThuVienPool",
            "Recycling tự động giữ ổn định bộ nhớ RAM"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → IIS Web Server → Tạo Website & Application Pool",
          "desc": "Tạo Website mới, gắn Application Pool riêng, khởi động/dừng từng site và kiểm tra phản hồi!"
        },
        "steps": [
          "Mở thẻ **IIS Web Server** trong Windows Server Lab, bấm **+ Tạo Website mới** tên `ThiTrucTuyen`, thư mục `D:\\Websites\\Thi`, Host Name `thi.school.example`, cổng `80` kèm Application Pool riêng `ThiPool`.",
          "Thử bấm **Dừng Application Pool (`ThiPool`)** để chứng kiến riêng website `ThiTrucTuyen` trả về mã lỗi **`503 Service Unavailable`** trong khi `portal.school.example` vẫn chạy bình thường!",
          "Khởi động lại `ThiPool` và xác nhận Website khôi phục trạng thái `200 OK`."
        ],
        "powershell": {
          "cmd": "New-IISSite -Name \"ThiTrucTuyen\" -PhysicalPath \"D:\\Websites\\Thi\" -BindingInformation \"*:80:thi.school.example\"",
          "desc": "Tạo nhanh một Website IIS mới với Host Header `thi.school.example` trên cổng 80."
        },
        "realExample": "Trường học muốn đưa kho 200 GB học liệu số đang lưu trên ổ `E:\\HocLieu` lên trang web `portal.school.example/hoclieu` mà không đủ chỗ trên ổ `D:` để copy: quản trị viên chỉ cần tạo một **Virtual Directory `/hoclieu`** trỏ thẳng tới `E:\\HocLieu` trong 10 giây!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (IIS Web Server), tạo Website `LmsTruong` (Host `lms.school.example`, thư mục `D:\\Websites\\LMS`, AppPool riêng `LMSPool`) và khởi chạy thành công."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Phân tích nguyên nhân và cách xử lý khi một Website IIS bất ngờ trả về mã lỗi **`503 Service Unavailable`** hoặc **`401.3 Unauthorized`**."
        },
        "commonErrors": [
          {
            "err": "Gặp lỗi **`HTTP 503 Service Unavailable`** ngay khi truy cập Website IIS!",
            "fix": "99% nguyên nhân là **Application Pool** của Website đó đang ở trạng thái **Stopped** (có thể do dừng tay hoặc sai mật khẩu tài khoản tùy chỉnh dẫn đến Rapid-Fail Protection tự dừng Pool)!"
          },
          {
            "err": "Đặt quyền thư mục website quá rộng (`Everyone = Full Control`) thay vì cấp đúng quyền Read cho `IIS AppPool\\TenPool`.",
            "fix": "Chỉ cấp `Read & Execute` cho `IIS AppPool\\TenPool` (và chỉ cấp `Modify` trên riêng thư mục con `Uploads` nếu ứng dụng cần lưu ảnh tải lên)."
          }
        ],
        "securityNotes": "Luôn dùng danh tính mặc định **`ApplicationPoolIdentity`** (không chạy AppPool bằng tài khoản `LocalSystem` hay `Domain Admin` — nếu website bị lỗ hổng tải mã độc lên sẽ mất toàn quyền máy chủ ngay lập tức!).",
        "quiz": [
          {
            "q": "Khi truy cập một website trên IIS và trình duyệt hiển thị mã lỗi **`HTTP 503 Service Unavailable`**, nguyên nhân phổ biến nhất cần kiểm tra đầu tiên là gì?",
            "opts": [
              "**Application Pool** gắn với Website đó đang ở trạng thái **Stopped** (bị dừng)",
              "Tệp `index.html` sai chính tả HTML",
              "Cáp màn hình lỏng",
              "Thiếu bản ghi MX"
            ],
            "ans": 0,
            "exp": "Mở IIS Manager → Application Pools kiểm tra và Start lại Pool bị dừng (kèm xem Event Viewer tìm nguyên nhân dừng)."
          },
          {
            "q": "Tài khoản danh tính mặc định được Microsoft khuyến nghị chạy cho từng Application Pool nhằm đảm bảo cô lập bảo mật tốt nhất là gì?",
            "opts": [
              "`ApplicationPoolIdentity` (tạo tài khoản ảo riêng `IIS AppPool\\<TênPool>`)",
              "`LocalSystem`",
              "`Domain Administrator`",
              "`Guest`"
            ],
            "ans": 0,
            "exp": "Không bao giờ chạy Website dưới quyền `LocalSystem` hay `Domain Admin`!"
          },
          {
            "q": "Chức năng của **Virtual Directory (Thư mục ảo)** trong IIS là gì?",
            "opts": [
              "Ánh xạ một đường dẫn URL con (như `/tailieu`) tới một thư mục vật lý nằm ở vị trí/ổ đĩa khác mà không cần sao chép dữ liệu vào thư mục gốc Website",
              "Tạo một tên miền mới trên Internet",
              "Tạo một ổ cứng ảo VHDX",
              "Nén toàn bộ Website thành tệp ZIP"
            ],
            "ans": 0,
            "exp": "Rất hữu ích khi dữ liệu tĩnh lớn nằm trên ổ đĩa lưu trữ riêng."
          },
          {
            "q": "Cơ chế **Application Pool Recycling** (mặc định mỗi 1740 phút = 29 giờ) trên IIS thực hiện việc gì?",
            "opts": [
              "Khởi tạo một tiến trình `w3wp.exe` mới sạch sẽ thay thế tiến trình cũ theo kiểu gối đầu (Overlapped) để giải phóng bộ nhớ rò rỉ mà không làm rớt yêu cầu đang xử lý",
              "Xóa sạch mã nguồn website mỗi 29 giờ",
              "Khởi động lại toàn bộ Windows Server",
              "Đổi địa chỉ IP máy chủ"
            ],
            "ans": 0,
            "exp": "Overlapped Recycling giữ dịch vụ hoạt động mượt mà liên tục."
          },
          {
            "q": "Với một trang web thuần HTML/CSS/JavaScript tĩnh hoặc ứng dụng **ASP.NET Core** (chạy ngoài tiến trình / không dùng .NET Framework cũ), thiết lập **.NET CLR Version** của Application Pool nên chọn gì?",
            "opts": [
              "**No Managed Code**",
              ".NET CLR v2.0",
              "Bắt buộc cài Java Runtime",
              "Tắt Application Pool"
            ],
            "ans": 0,
            "exp": "Chọn `No Managed Code` giảm đáng kể RAM tiêu thụ của tiến trình `w3wp.exe`."
          },
          {
            "q": "Khác biệt chính giữa **Virtual Directory** và **Web Application** bên trong một Website IIS là gì?",
            "opts": [
              "Web Application có ranh giới ứng dụng riêng và có thể gắn vào một **Application Pool độc lập**; Virtual Directory chỉ là đường dẫn ánh xạ thư mục chạy chung Application Pool của Website chứa nó",
              "Virtual Directory có IP riêng",
              "Web Application không cần thư mục vật lý",
              "Hai khái niệm giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Dùng Convert to Application khi ứng dụng con cần chạy trên AppPool tách biệt."
          },
          {
            "q": "Nếu một Website bị lỗi **`HTTP 401.3 Unauthorized`** khi truy cập tệp tĩnh `index.html`, nguyên nhân chính xác là gì?",
            "opts": [
              "Tài khoản danh tính của Website (`IIS AppPool\\...` hoặc `IUSR`) **thiếu quyền đọc NTFS** trên thư mục vật lý chứa `index.html`!",
              "Application Pool bị dừng",
              "Sai cổng TCP 443",
              "Chưa cài DHCP"
            ],
            "ans": 0,
            "exp": "Kiểm tra ngay thẻ Security (NTFS) của thư mục vật lý chứa website."
          },
          {
            "q": "Cơ chế **Rapid-Fail Protection** trong Application Pool tự động làm gì nếu tiến trình `w3wp.exe` bị sập liên tiếp 5 lần trong 5 phút?",
            "opts": [
              "Tự động **dừng (Stop) Application Pool** đó (trả về lỗi 503) để ngăn vòng lặp sập liên tục làm treo toàn bộ CPU của máy chủ",
              "Tự động xóa website",
              "Tự động tắt nguồn máy chủ",
              "Tự động gửi email cho Microsoft"
            ],
            "ans": 0,
            "exp": "Giúp bảo vệ các website khác đang chạy cùng máy chủ."
          },
          {
            "q": "Khi cấp quyền NTFS cho thư mục chứa mã nguồn Website `D:\\Websites\\Portal` cho tài khoản `IIS AppPool\\PortalPool`, mức quyền tối thiểu an toàn nhất là gì?",
            "opts": [
              "`Read & Execute` (chỉ cấp `Modify` trên riêng thư mục con chuyên dùng lưu tải lên như `Uploads` nếu cần)",
              "`Full Control` toàn bộ ổ `D:`",
              "`Deny Read`",
              "`Write` trên toàn bộ tệp thực thi `.dll`/`.aspx`"
            ],
            "ans": 0,
            "exp": "Cấm ghi vào thư mục mã nguồn giúp ngăn kẻ tấn công chèn web shell."
          },
          {
            "q": "Trên máy chủ chạy đồng thời 3 website ở cổng `80` dùng chung 1 địa chỉ IP (`192.168.10.14`), yếu tố nào bắt buộc phải KHÁC NHAU trong Bindings để không bị xung đột cổng?",
            "opts": [
              "**Host Name** (tên miền như `portal.school.example`, `thuvien.school.example`, `thi.school.example`)",
              "Địa chỉ MAC",
              "Subnet Mask",
              "Múi giờ"
            ],
            "ans": 0,
            "exp": "Chi tiết về Website Bindings và SNI sẽ được thực hành sâu ngay ở Bài 48!"
          }
        ],
        "summary": "Tách riêng Application Pool với `ApplicationPoolIdentity`, tận dụng Recycling và Virtual Directory giúp vận hành nhiều Website trên 1 máy chủ IIS vừa tiết kiệm vừa cực kỳ an toàn."
      },
      {
        "id": 48,
        "title": "Bài 48. Cấu hình HTTPS, chứng chỉ số và Website Bindings",
        "simId": "ws-sim-iis",
        "labModule": "iis",
        "objectives": [
          "Hiểu chính xác cấu trúc **Website Bindings** (gồm bộ 3: **IP Address + Port + Host Name**) cho phép lưu trữ hàng chục website trên duy nhất 1 địa chỉ IP.",
          "Phân biệt **HTTP (cổng 80)** và **HTTPS (cổng 443, mã hóa TLS 1.2/1.3)**, vai trò của **Chứng chỉ số SSL/TLS (Certificate)** và công nghệ **SNI (Server Name Indication)**.",
          "Phát hiện và xử lý lỗi xung đột Binding (`Duplicate Binding`), chứng chỉ hết hạn và chuyển hướng tự động HTTP → HTTPS."
        ],
        "coreTheory": [
          "Một **Website Binding** trong IIS xác định chính xác địa chỉ mạng nào sẽ đi vào Website nào dựa trên **bộ 3 thông số duy nhất**: **(1) IP Address** (thường để `*` = All Unassigned hoặc IP cụ thể), **(2) Port** (mặc định `80` cho HTTP, `443` cho HTTPS) và **(3) Host Name** (ví dụ `portal.school.example`). Không bao giờ được phép có 2 Website đang cùng chạy mang bộ 3 `(IP, Port, Host Name)` giống hệt nhau — nếu trùng, Website thứ 2 sẽ báo lỗi xung đột Binding và không khởi động được!",
          "Để bảo vệ mật khẩu và dữ liệu người dùng bằng **HTTPS (cổng 443)**, Website cần được gắn một **Chứng chỉ số SSL/TLS (Server Certificate)** (cấp bởi Tổ chức CA công cộng uy tín như Let's Encrypt/DigiCert cho web Internet, hoặc cấp bởi **Internal AD CS CA** cho mạng nội bộ `school.example`, còn Self-Signed Certificate chỉ dùng tạm để thử nghiệm Lab!).",
          "Nhờ công nghệ **SNI (Server Name Indication)** — tích chọn *\"Require Server Name Indication\"* trong hộp thoại Add Site Binding HTTPS — **một địa chỉ IP duy nhất trên cổng 443** có thể chạy đồng thời nhiều Website HTTPS (`https://portal.school.example`, `https://thuvien.school.example`) với các chứng chỉ số hoàn toàn khác nhau!"
        ],
        "versionDiff": "Windows Server 2022 và 2025 bật mặc định **TLS 1.3** ngay trong ngăn xếp Schannel của IIS (nhanh hơn, ít vòng bắt tay hơn và loại bỏ các thuật toán mã hóa yếu cũ), đồng thời vô hiệu hóa các giao thức lỗi thời SSL 2.0/3.0 và khuyến nghị tắt TLS 1.0/1.1!",
        "glossary": [
          {
            "en": "Website Binding",
            "vi": "Bộ 3 thông số (IP, Port, Host Name) định tuyến yêu cầu HTTP/HTTPS vào đúng Website"
          },
          {
            "en": "SSL/TLS Certificate",
            "vi": "Chứng chỉ số xác thực danh tính máy chủ web và thiết lập kênh mã hóa HTTPS"
          },
          {
            "en": "SNI (Server Name Indication)",
            "vi": "Mở rộng TLS cho phép chạy nhiều Website HTTPS với nhiều chứng chỉ khác nhau trên cùng 1 IP:443"
          },
          {
            "en": "HSTS",
            "vi": "Chính sách bắt buộc trình duyệt luôn kết nối bằng HTTPS, chống tấn công hạ cấp xuống HTTP"
          }
        ],
        "diagram": {
          "title": "Định tuyến Website Bindings & HTTPS (SNI + TLS 1.3) trên 1 IP duy nhất",
          "nodes": [
            "1 IP duy nhất: 192.168.10.14 : 443 (HTTPS)",
            "TLS 1.3 + SNI kiểm tra Host Name",
            "portal.school.example → Cert Portal → Site 1",
            "thuvien.school.example → Cert ThuVien → Site 2",
            "HTTP Cổng 80 → Tự động Redirect 301 sang HTTPS 443!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → IIS Web Server → Bindings & Chứng chỉ HTTPS",
          "desc": "Cấu hình HTTP/HTTPS Binding, bật SNI, thử tạo lỗi trùng Binding để quan sát hệ thống phát hiện lỗi tức thì!"
        },
        "steps": [
          "Mở thẻ **IIS Web Server** trong Windows Server Lab, chỉnh cấu hình Website `portal.school.example` thêm Binding **HTTPS cổng 443** kèm chứng chỉ nội bộ và bật **SNI**.",
          "Thử cố tình tạo 2 Website khác nhau cùng dùng `*:80:portal.school.example` để xem hệ thống phát hiện ngay lỗi **Duplicate Binding**!",
          "Sửa lại Host Name hợp lệ (`thuvien.school.example`) và xác nhận cả hai Website đều ở trạng thái `Started`."
        ],
        "powershell": {
          "cmd": "New-IISSiteBinding -Name \"PortalTruong\" -BindingInformation \"*:443:portal.school.example\" -Protocol https -SslFlag \"Sni\"",
          "desc": "Thêm Binding HTTPS cổng 443 có bật SNI cho Website trên IIS."
        },
        "realExample": "Trường học nâng cấp toàn bộ cổng tra cứu điểm từ `http://` sang `https://` bằng chứng chỉ cấp từ máy chủ CA nội bộ (AD CS) đã được phân phối tin cậy tự động qua GPO cho cả 150 máy trạm → mọi máy Windows 11 đều hiện ổ khóa xanh an toàn không hề có cảnh báo đỏ!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (IIS Web Server), thiết lập đồng thời 2 Website HTTPS (`portal.school.example` và `thi.school.example`) dùng chung IP `192.168.10.14` cổng `443` nhờ bật **SNI**."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab xử lý sự cố **\"Website IIS không thể khởi động do xung đột Binding / cổng 80 bị trùng\"**."
        },
        "commonErrors": [
          {
            "err": "Quên tích chọn **Require Server Name Indication (SNI)** khi gắn Website HTTPS thứ 2 trên cùng cổng 443 khiến chứng chỉ của 2 site bị đè lên nhau!",
            "fix": "Luôn tích chọn **SNI** (`-SslFlag \"Sni\"`) khi host nhiều tên miền HTTPS trên cùng 1 địa chỉ IP."
          },
          {
            "err": "Quên theo dõi ngày hết hạn chứng chỉ SSL/TLS khiến đúng một ngày đẹp trời toàn bộ người dùng nhận cảnh báo đỏ `\"Your connection is not private / CERT_DATE_INVALID\"`!",
            "fix": "Ghi lịch gia hạn sớm trước 30 ngày hoặc dùng cơ chế tự động gia hạn (ACME / Auto-Enrollment của AD CS)."
          }
        ],
        "securityNotes": "Luôn chuyển hướng tự động toàn bộ lưu lượng HTTP (80) sang HTTPS (443), bật HSTS và vô hiệu hóa các giao thức mã hóa lỗi thời SSL 3.0, TLS 1.0, TLS 1.1 trong Schannel!",
        "quiz": [
          {
            "q": "Một **Website Binding** trên IIS được xác định duy nhất bởi bộ 3 thông số nào?",
            "opts": [
              "**IP Address + Port + Host Name**",
              "MAC Address + Subnet Mask + Gateway",
              "Username + Password + OU",
              "CPU + RAM + Disk"
            ],
            "ans": 0,
            "exp": "Hai Website cùng chạy không được có bộ 3 (IP, Port, Host Name) trùng hệt nhau."
          },
          {
            "q": "Công nghệ nào cho phép một máy chủ IIS có duy nhất 1 địa chỉ IP chạy đồng thời nhiều Website **HTTPS cổng 443** với nhiều chứng chỉ SSL/TLS riêng biệt?",
            "opts": [
              "**SNI (Server Name Indication)**",
              "DHCP Relay",
              "ARP Cache",
              "RAID 0"
            ],
            "ans": 0,
            "exp": "SNI gửi tên miền đích ngay trong gói tin TLS ClientHello đầu tiên để IIS chọn đúng chứng chỉ."
          },
          {
            "q": "Vì sao chứng chỉ **Self-Signed Certificate** (tự ký) chỉ nên dùng cho mục đích thử nghiệm Lab chứ KHÔNG dùng cho website công khai?",
            "opts": [
              "Vì không được bất kỳ Tổ chức Chứng thực (CA) nào trình duyệt tin cậy xác nhận nên trình duyệt sẽ hiện màn hình cảnh báo bảo mật đỏ cho người dùng",
              "Vì Self-Signed không mã hóa được HTTPS",
              "Vì hết hạn sau 5 phút",
              "Vì IIS không cho gắn Self-Signed"
            ],
            "ans": 0,
            "exp": "Website Internet dùng CA công cộng (Let's Encrypt/DigiCert); mạng nội bộ dùng AD CS Internal CA."
          },
          {
            "q": "Nếu Website A đang chạy với Binding `*:80:` (không ghi Host Name) và bạn cố gắng Start Website B cũng dùng `*:80:`, điều gì sẽ xảy ra?",
            "opts": [
              "IIS báo lỗi xung đột Binding (**Duplicate Binding**) và không cho khởi động Website B đồng thời",
              "Cả hai chạy song song trộn nội dung vào nhau",
              "Website B tự đổi sang cổng 9999",
              "Windows Server tự khởi động lại"
            ],
            "ans": 0,
            "exp": "Phải khác ít nhất 1 trong 3 yếu tố: IP, Port hoặc Host Name!"
          },
          {
            "q": "Cơ chế **HSTS (HTTP Strict Transport Security)** trong IIS mang lại lợi ích bảo mật gì?",
            "opts": [
              "Yêu cầu trình duyệt ghi nhớ và luôn tự động kết nối tới website bằng **HTTPS**, chống tấn công hạ cấp kết nối (SSL Stripping)",
              "Tự động tắt HTTPS",
              "Tăng tốc độ ổ cứng",
              "Thay thế DNS Server"
            ],
            "ans": 0,
            "exp": "IIS 10.0 trên Windows Server 2019/2022/2025 tích hợp sẵn nút cấu hình HSTS ngay trong thanh Actions!"
          },
          {
            "q": "Phiên bản giao thức bảo mật tầng truyền tải nào là chuẩn mới nhất, nhanh nhất và được bật mặc định trên Windows Server 2022/2025?",
            "opts": [
              "**TLS 1.3**",
              "SSL 2.0",
              "SSL 3.0",
              "TLS 1.0"
            ],
            "ans": 0,
            "exp": "TLS 1.3 giảm độ trễ bắt tay và loại bỏ các bộ mã hóa yếu cũ."
          },
          {
            "q": "Khi bạn cấu hình Website nội bộ `portal.school.example` chạy HTTPS bằng chứng chỉ từ **Internal CA (AD CS)** của trường, làm sao để 150 máy trạm Windows 11 tự động tin cậy chứng chỉ mà không hiện cảnh báo đỏ?",
            "opts": [
              "Phân phối tự động chứng chỉ gốc Root CA của trường xuống kho `Trusted Root Certification Authorities` của mọi máy trạm thông qua **Group Policy (GPO)**!",
              "Đi cài tay trên từng máy",
              "Bảo học sinh bấm \"Proceed anyway\"",
              "Tắt HTTPS quay về HTTP"
            ],
            "ans": 0,
            "exp": "Kết hợp AD CS + GPO là giải pháp chuẩn doanh nghiệp cực kỳ chuyên nghiệp."
          },
          {
            "q": "Để khi người dùng gõ `http://portal.school.example` (cổng 80) tự động chuyển sang `https://portal.school.example` (cổng 443), mã chuyển hướng chuẩn SEO và bảo mật là gì?",
            "opts": [
              "**301 Moved Permanently** (hoặc 308 Permanent Redirect)",
              "404 Not Found",
              "500 Internal Server Error",
              "503 Service Unavailable"
            ],
            "ans": 0,
            "exp": "Có thể cấu hình gọn bằng module URL Rewrite hoặc HSTS Redirect tích hợp trong IIS."
          },
          {
            "q": "Nếu chứng chỉ HTTPS trên máy chủ Web hết hạn (Expired), trình duyệt của người dùng sẽ hiển thị cảnh báo lỗi gì?",
            "opts": [
              "Cảnh báo chứng chỉ hết hạn (`NET::ERR_CERT_DATE_INVALID`) và chặn truy cập trang web",
              "Tự động gia hạn miễn phí 10 năm",
              "Chuyển thành trang trắng 200 OK",
              "Xóa Website khỏi IIS"
            ],
            "ans": 0,
            "exp": "Luôn đặt lịch nhắc hoặc cấu hình tự động gia hạn chứng chỉ trước khi hết hạn."
          },
          {
            "q": "Ngoài cấu hình Binding trên IIS cho tên miền mới `thi.school.example`, điều kiện tiên quyết nào bên phía mạng phải được tạo thì máy trạm mới gõ `https://thi.school.example` truy cập được?",
            "opts": [
              "Tạo bản ghi DNS (`A` hoặc `CNAME`) cho `thi.school.example` trỏ về đúng IP của máy chủ IIS `WEB01` và mở cổng TCP 443 trên Firewall!",
              "Chỉ cần tạo Website trên IIS là tự có DNS",
              "Tắt DHCP Server",
              "Tạo thêm 1 Forest mới"
            ],
            "ans": 0,
            "exp": "Quản trị hệ thống luôn là sự phối hợp nhịp nhàng giữa DNS + Firewall + IIS!"
          }
        ],
        "summary": "Làm chủ Website Bindings (IP + Port + Host Name), SNI và chứng chỉ số TLS 1.3 giúp bạn triển khai nhiều trang web HTTPS chuyên nghiệp, an toàn trên duy nhất một máy chủ IIS."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 12 – Quản trị Máy chủ Web IIS",
      "questions": [
        {
          "q": "Tên dịch vụ Windows cốt lõi của máy chủ web IIS và tên tiến trình Worker Process lần lượt là gì?",
          "opts": [
            "`W3SVC` và `w3wp.exe`",
            "`NTDS` và `lsass.exe`",
            "`DNS` và `dns.exe`",
            "`DHCPServer` và `calc.exe`"
          ],
          "ans": 0,
          "exp": "Biết rõ tên dịch vụ và tiến trình giúp kiểm tra nhanh bằng PowerShell."
        },
        {
          "q": "Khi Website IIS trả về lỗi `HTTP 503 Service Unavailable`, cần kiểm tra thành phần nào trước tiên?",
          "opts": [
            "Trạng thái của **Application Pool** (thường đang bị Stopped)",
            "Tên tệp hình nền Desktop",
            "Chuột máy tính",
            "Ổ đĩa DVD"
          ],
          "ans": 0,
          "exp": "Application Pool bị dừng là nguyên nhân số 1 của lỗi 503."
        },
        {
          "q": "Công nghệ nào giúp chạy nhiều Website HTTPS cổng 443 có chứng chỉ khác nhau trên cùng 1 địa chỉ IP?",
          "opts": [
            "SNI (Server Name Indication)",
            "SMBv1",
            "APIPA",
            "RAID 1"
          ],
          "ans": 0,
          "exp": "Luôn tích chọn SNI trong HTTPS Site Binding."
        },
        {
          "q": "Thiết lập **`Directory Browsing`** trong IIS nên để ở trạng thái nào để đảm bảo an toàn?",
          "opts": [
            "Disabled (Tắt)",
            "Enabled (Bật)",
            "Chỉ bật cho khách vãng lai",
            "Không có tùy chọn này"
          ],
          "ans": 0,
          "exp": "Tắt Directory Browsing ngăn lộ danh sách tệp thư mục trên máy chủ."
        },
        {
          "q": "Tài khoản danh tính mặc định an toàn nhất để chạy từng Application Pool độc lập là gì?",
          "opts": [
            "`ApplicationPoolIdentity` (`IIS AppPool\\<TênPool>`)",
            "`Domain Admins`",
            "`LocalSystem`",
            "`Everyone`"
          ],
          "ans": 0,
          "exp": "Giúp cô lập hoàn toàn quyền NTFS giữa các website trên cùng 1 máy chủ."
        }
      ]
    }
  },
  {
    "id": 13,
    "title": "Chương 13. Quản trị hệ thống bằng PowerShell",
    "desc": "Làm chủ Windows PowerShell, cấu trúc Verb-Noun, Pipeline xử lý đối tượng, quản trị Active Directory và tự động hóa công việc SysAdmin.",
    "lessons": [
      {
        "id": 49,
        "title": "Bài 49. Làm quen với Windows PowerShell",
        "simId": "ws-sim-roles",
        "labModule": "powershell",
        "objectives": [
          "Hiểu sự vượt trội của **Windows PowerShell** so với `cmd.exe` cổ điển: **xử lý Đối tượng .NET có cấu trúc (Objects)** thay vì chuỗi văn bản thô (Plain Text)!",
          "Nắm quy tắc đặt tên chuẩn **`Verb-Noun`** (`Get-Service`, `New-ADUser`, `Stop-VM`) và bộ 3 lệnh tự học kinh điển: **`Get-Help`**, **`Get-Command`**, **`Get-Member`**.",
          "Hiểu sự khác nhau giữa **Windows PowerShell 5.1** (tích hợp sẵn trên Windows Server 2019/2022/2025) và **PowerShell 7+ (Cross-platform)** cùng chính sách **Execution Policy**."
        ],
        "coreTheory": [
          "**Windows PowerShell** không chỉ là một màn hình gõ lệnh — nó là ngôn ngữ tự động hóa quản trị hệ thống quyền năng nhất trên Windows Server! Trong khi `cmd.exe` cũ chỉ xuất ra dòng chữ văn bản thô (muốn lọc cột phải cắt chuỗi thủ công rất dễ lỗi), **PowerShell xuất ra các Đối tượng .NET (Objects)** có sẵn thuộc tính (`Properties`) và phương thức (`Methods`) rõ ràng!",
          "Mọi lệnh trong PowerShell (gọi là **Cmdlet**) tuân thủ tuyệt đối quy ước đặt tên **`Động-từ - Danh-từ` (`Verb-Noun`)** bằng danh từ số ít: ví dụ `Get-Service` (xem dịch vụ), `Start-Service` (chạy), `Stop-Service` (dừng), `New-ADUser` (tạo mới user), `Set-ADUser` (sửa user), `Remove-ADUser` (xóa user). Chỉ cần nhớ 6 động từ vàng (`Get`, `New`, `Set`, `Add`, `Remove`, `Test`), bạn có thể đoán ra hàng trăm câu lệnh!",
          "**Bộ 3 lệnh \"vạn năng\" giúp tự học mọi lệnh PowerShell mà không cần học thuộc lòng**:\n1. **`Get-Command *từ_khóa*`**: tìm tên cmdlet.\n2. **`Get-Help <TênCmdlet> -Examples`**: xem cú pháp và ví dụ thực tế.\n3. **`<Lệnh> | Get-Member`**: xem toàn bộ thuộc tính và hành động của đối tượng trả về!"
        ],
        "versionDiff": "Windows Server 2019, 2022 và 2025 đều tích hợp sẵn **Windows PowerShell 5.1** (`powershell.exe`) tương thích 100% các module quản trị nội bộ (AD, DNS, DHCP, IIS, Hyper-V); đồng thời có thể cài song song **PowerShell 7.4+ (`pwsh.exe`)** để có tốc độ cao hơn và tính năng hiện đại.",
        "glossary": [
          {
            "en": "Cmdlet (Command-let)",
            "vi": "Lệnh gốc của PowerShell đặt tên theo quy chuẩn Verb-Noun (ví dụ `Get-Service`)"
          },
          {
            "en": "Object-Oriented Shell",
            "vi": "Môi trường dòng lệnh truyền và xử lý đối tượng có cấu trúc thay vì văn bản thuần"
          },
          {
            "en": "Execution Policy",
            "vi": "Cơ chế an toàn kiểm soát việc chạy tệp kịch bản `.ps1` (như `RemoteSigned`, `AllSigned`)"
          },
          {
            "en": "Alias",
            "vi": "Tên viết tắt tiện lợi của cmdlet (ví dụ `ls` / `dir` → `Get-ChildItem`, `cls` → `Clear-Host`)"
          }
        ],
        "diagram": {
          "title": "Bộ 3 công cụ tự khám phá PowerShell & Quy chuẩn Verb-Noun",
          "nodes": [
            "Quy ước Verb-Noun: Get / New / Set / Start / Stop / Remove",
            "1. Get-Command *aduser* (Tìm lệnh)",
            "2. Get-Help New-ADUser -Examples (Xem hướng dẫn)",
            "3. Get-Service | Get-Member (Soi thuộc tính đối tượng)",
            "Thực hành an toàn trên PowerShell Lab CodeHub!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → PowerShell Lab (Tô màu cú pháp, Gợi ý Tab & Lịch sử ↑↓)",
          "desc": "Thực hành ngay 25+ cmdlet quản trị được hỗ trợ trên dữ liệu mô phỏng cô lập, đồng bộ trực tiếp với toàn bộ giao diện Lab!"
        },
        "steps": [
          "Mở cửa sổ **PowerShell Lab** trong Windows Server Lab.",
          "Gõ `Get-Help` để xem toàn bộ danh sách 25+ cmdlet và công cụ mạng được hỗ trợ trong môi trường mô phỏng an toàn.",
          "Chạy thử `Get-ComputerInfo`, `Get-Service`, `Get-NetIPAddress` và dùng phím mũi tên `↑ / ↓` để gọi lại lịch sử lệnh!"
        ],
        "powershell": {
          "cmd": "Get-ComputerInfo; Get-Service | Where-Object Status -eq \"Running\"",
          "desc": "Xem thông tin máy chủ và lọc ra tất cả các dịch vụ đang ở trạng thái Running."
        },
        "realExample": "Quản trị viên mới tiếp nhận 1 máy chủ Server Core chưa từng gặp bao giờ: chỉ cần gõ 3 lệnh `Get-ComputerInfo`, `Get-WindowsFeature | Where-Object Installed`, và `Get-NetIPConfiguration` là nắm trọn toàn bộ hiện trạng máy chủ trong 5 giây!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Mở PowerShell Lab trong Windows Server Lab, chạy lần lượt `Get-ComputerInfo`, `Get-Process` và `Get-NetIPConfiguration`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao Microsoft đặt `ExecutionPolicy = Restricted` (trên Windows 11) hoặc `RemoteSigned` (trên Windows Server) và vì sao Execution Policy KHÔNG phải ranh giới bảo mật chống hacker mà là lớp chống chạy nhầm kịch bản."
        },
        "commonErrors": [
          {
            "err": "Viết danh từ số nhiều trong tên cmdlet (ví dụ gõ `Get-Services` hoặc `Get-ADUsers` có chữ `s` ở cuối) gây lỗi không tìm thấy lệnh!",
            "fix": "Quy tắc chuẩn PowerShell luôn dùng **danh từ số ít**: `Get-Service`, `Get-ADUser`, `Get-Process`, `Get-VM`!"
          },
          {
            "err": "Gặp lỗi không chạy được tệp kịch bản `.ps1` tự viết do chính sách Execution Policy đang ở mức `Restricted`.",
            "fix": "Đặt `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` (cho phép chạy kịch bản viết cục bộ, nhưng kịch bản tải từ Internet bắt buộc phải có chữ ký số!)."
          }
        ],
        "securityNotes": "Trên môi trường thật, bật tính năng **PowerShell Script Block Logging** (qua GPO) để ghi vết mọi kịch bản PowerShell chạy trên máy chủ vào Event Viewer phục vụ phát hiện mã độc không tệp (Fileless Malware)!",
        "quiz": [
          {
            "q": "Ưu điểm mang tính cách mạng của **PowerShell** so với `cmd.exe` truyền thống là gì?",
            "opts": [
              "PowerShell truyền và xử lý các **Đối tượng .NET (Objects)** có thuộc tính và phương thức rõ ràng thay vì chỉ chuỗi văn bản thô",
              "PowerShell chỉ chạy được trên Windows 98",
              "PowerShell không cần bàn phím",
              "PowerShell tự động sửa hỏng phần cứng"
            ],
            "ans": 0,
            "exp": "Xử lý đối tượng giúp lọc, sắp xếp và xuất báo cáo CSV/JSON cực kỳ chính xác."
          },
          {
            "q": "Quy ước đặt tên chuẩn của mọi Cmdlet trong PowerShell là gì?",
            "opts": [
              "**`Verb-Noun`** (Động từ – Danh từ số ít), ví dụ `Get-Service`, `New-ADUser`, `Stop-VM`",
              "Danh từ số nhiều viết liền",
              "Chỉ gồm số nguyên",
              "`Noun-Verb`"
            ],
            "ans": 0,
            "exp": "Luôn nhớ danh từ số ít: `Get-Service` (không phải `Get-Services`)!"
          },
          {
            "q": "Bộ 3 cmdlet \"vạn năng\" giúp quản trị viên tự khám phá cú pháp, tìm kiếm lệnh và xem thuộc tính đối tượng trong PowerShell là gì?",
            "opts": [
              "`Get-Command`, `Get-Help` và `Get-Member`",
              "`Ping`, `Ipconfig` và `Tracert`",
              "`Format`, `Delete` và `Reboot`",
              "`Start`, `Stop` và `Pause`"
            ],
            "ans": 0,
            "exp": "Thành thạo bộ 3 này giúp bạn làm chủ mọi module PowerShell mới."
          },
          {
            "q": "Mức chính sách **`RemoteSigned`** trong PowerShell Execution Policy quy định điều gì?",
            "opts": [
              "Cho phép chạy các tệp kịch bản `.ps1` tạo cục bộ trên máy, nhưng mọi kịch bản tải từ Internet xuống BẮT BUỘC phải có chữ ký số tin cậy",
              "Chặn chạy tất cả mọi lệnh",
              "Cho phép chạy tự do mọi tệp không kiểm tra gì",
              "Chỉ cho chạy vào ban đêm"
            ],
            "ans": 0,
            "exp": "`RemoteSigned` là mức mặc định hợp lý trên Windows Server."
          },
          {
            "q": "Câu lệnh nào dưới đây viết ĐÚNG chuẩn danh từ số ít của PowerShell?",
            "opts": [
              "`Get-Process`",
              "`Get-Processes`",
              "`Get-ADUsers`",
              "`Get-Services`"
            ],
            "ans": 0,
            "exp": "Mọi cmdlet chuẩn đều dùng danh từ số ít."
          },
          {
            "q": "Trên Windows Server 2019, 2022 và 2025, phiên bản Windows PowerShell nào được tích hợp sẵn mặc định ngay khi cài hệ điều hành?",
            "opts": [
              "Windows PowerShell **5.1** (`powershell.exe`)",
              "PowerShell 1.0",
              "Bash 5.0",
              "Python 3.12"
            ],
            "ans": 0,
            "exp": "Có thể cài thêm PowerShell 7 (`pwsh.exe`) chạy song song khi cần tính năng đa nền tảng."
          },
          {
            "q": "Tham số an toàn nào có mặt trên hầu hết các lệnh thay đổi/xóa dữ liệu (như `Remove-ADUser`, `Stop-Service`) để xem trước tác động mà KHÔNG thực thi thật?",
            "opts": [
              "`-WhatIf`",
              "`-ForceDelete`",
              "`-Silent`",
              "`-IgnoreAll`"
            ],
            "ans": 0,
            "exp": "Luôn chạy thử với `-WhatIf` trước khi chạy lệnh xóa/sửa hàng loạt trên máy chủ thật!"
          },
          {
            "q": "Trên **PowerShell Lab của CodeHub**, câu lệnh PowerShell của người học được thực thi theo cơ chế an toàn nào?",
            "opts": [
              "Chạy hoàn toàn cô lập bằng bộ phân tích lệnh danh sách cho phép (Allowlisted Parser) trên dữ liệu mô phỏng trong trình duyệt — KHÔNG chạy PowerShell thật trên máy tính người học và KHÔNG dùng `eval`!",
              "Chạy trực tiếp PowerShell quyền Admin trên máy tính của học sinh",
              "Gửi lệnh tới máy chủ thật của CodeHub",
              "Gửi qua API AI trả phí"
            ],
            "ans": 0,
            "exp": "Đảm bảo an toàn tuyệt đối cho cả thiết bị học sinh lẫn hệ thống CodeHub."
          },
          {
            "q": "Để xem nhanh các ví dụ mẫu cách dùng của lệnh `New-ADUser` trong PowerShell thật, ta gõ lệnh nào?",
            "opts": [
              "`Get-Help New-ADUser -Examples`",
              "`Show-Example New-ADUser`",
              "`Read-Manual New-ADUser`",
              "`Ping New-ADUser`"
            ],
            "ans": 0,
            "exp": "`-Examples` in ra ngay các đoạn mã mẫu thực chiến từ Microsoft."
          },
          {
            "q": "Tính năng nhật ký bảo mật nào nên được bật qua GPO để ghi nhận toàn bộ nội dung kịch bản PowerShell chạy trên máy chủ Windows Server?",
            "opts": [
              "**PowerShell Script Block Logging** (Event ID 4104)",
              "Tắt hoàn toàn Event Viewer",
              "Xóa `powershell.exe`",
              "Bật Directory Browsing"
            ],
            "ans": 0,
            "exp": "Script Block Logging là lớp giám sát cốt lõi giúp phát hiện sớm tấn công bằng PowerShell độc hại."
          }
        ],
        "summary": "PowerShell hướng đối tượng chuẩn Verb-Noun với `Get-Help / Get-Command / Get-Member` là kỹ năng phân biệt giữa kỹ thuật viên thao tác thủ công và chuyên gia quản trị hệ thống hiện đại."
      },
      {
        "id": 50,
        "title": "Bài 50. Cmdlet, Pipeline, biến và xử lý đối tượng",
        "simId": "ws-sim-roles",
        "labModule": "powershell",
        "objectives": [
          "Sử dụng thành thạo đường ống **Pipeline (`|`)** để truyền đối tượng trực tiếp từ cmdlet này sang cmdlet tiếp theo.",
          "Kết hợp nhuần nhuyễn 5 cmdlet xử lý đối tượng quan trọng nhất: **`Where-Object`** (lọc), **`Select-Object`** (chọn cột), **`Sort-Object`** (sắp xếp), **`Format-Table`** (hiển thị bảng) và **`Measure-Object` / `Export-Csv`**.",
          "Nắm cách khai báo biến (`$bien`), mảng, toán tử so sánh chuẩn PowerShell (`-eq`, `-ne`, `-gt`, `-lt`, `-like`) và vòng lặp `ForEach-Object`."
        ],
        "coreTheory": [
          "**Pipeline (`|`)** là \"phép màu\" của PowerShell: nó đẩy trực tiếp toàn bộ tập **Đối tượng (Objects)** đầu ra của lệnh bên trái làm đầu vào cho lệnh bên phải! Ví dụ: `Get-Service | Where-Object Status -eq \"Stopped\" | Select-Object Name, DisplayName | Sort-Object Name` lọc đúng các dịch vụ đang dừng, chỉ lấy 2 cột cần xem và sắp xếp theo tên chỉ trên 1 dòng duy nhất!",
          "**Lưu ý cực hay nhầm với lập trình thông thường**: PowerShell KHÔNG dùng `==`, `>`, `<` để so sánh (vì dấu `>` dùng để chuyển hướng ghi ra tệp!), mà dùng bộ **toán tử gạch ngang**: **`-eq`** (bằng), **`-ne`** (khác), **`-gt`** (lớn hơn), **`-ge`** (lớn hơn hoặc bằng), **`-lt`** (nhỏ hơn), **`-like`** (khớp mẫu `*`), **`-and` / `-or` / `-not`**! Các biến trong PowerShell luôn bắt đầu bằng dấu **`$`** (ví dụ `$tenLop = \"10A1\"`, biến hiện hành trong Pipeline là **`$_`** hay `$PSItem`).",
          "**Quy tắc vàng khi xuất dữ liệu (`Filter Left, Format Right`)**: LUÔN lọc dữ liệu càng sớm càng tốt ở bên trái (ví dụ `Get-ADUser -Filter ...`) và chỉ đặt `Format-Table` ở **CUỐI CÙNG bên phải** để hiển thị màn hình — TUYỆT ĐỐI không đẩy kết quả của `Format-Table` vào `Export-Csv` (vì `Format-Table` biến đối tượng thành mã định dạng màn hình làm hỏng tệp CSV!)."
        ],
        "versionDiff": "Toán tử `-eq/-gt/-like`, cú pháp rút gọn `Where-Object Status -eq \"Running\"` và `Export-Csv -NoTypeInformation -Encoding UTF8` hoạt động nhất quán trên PowerShell 5.1 (Server 2019/2022/2025) và PowerShell 7+.",
        "glossary": [
          {
            "en": "Pipeline (|)",
            "vi": "Đường ống truyền đối tượng đầu ra của cmdlet trước làm đầu vào cmdlet sau"
          },
          {
            "en": "Where-Object / Select-Object",
            "vi": "Cmdlet lọc bản ghi theo điều kiện và chọn thuộc tính cần giữ lại"
          },
          {
            "en": "Filter Left, Format Right",
            "vi": "Nguyên tắc tối ưu: lọc sớm bên trái, chỉ định dạng hiển thị `Format-Table` ở cuối cùng bên phải"
          },
          {
            "en": "$_ ($PSItem)",
            "vi": "Biến tự động đại diện cho đối tượng hiện tại đang chảy qua Pipeline"
          }
        ],
        "diagram": {
          "title": "Luồng đối tượng qua PowerShell Pipeline (Filter Left, Format Right)",
          "nodes": [
            "1. Nguồn: Get-Service / Get-ADUser",
            "2. Lọc: | Where-Object Status -eq \"Running\"",
            "3. Chọn cột: | Select-Object Name, Status",
            "4. Sắp xếp: | Sort-Object Name",
            "5. Đích: | Format-Table hoặc | Export-Csv"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → PowerShell Lab → Thực hành Pipeline",
          "desc": "Chạy trực tiếp các câu lệnh kết hợp Pipeline `| Where-Object`, `| Select-Object`, `| Format-Table`, `| Measure-Object` ngay trong trình duyệt!"
        },
        "steps": [
          "Mở **PowerShell Lab** trong Windows Server Lab.",
          "Chạy thử `Get-Service | Where-Object Status -eq \"Running\" | Select-Object Name, Status | Format-Table`.",
          "Thử đếm số tài khoản AD hiện có bằng `Get-ADUser | Measure-Object` và lọc tiến trình theo tên bằng `Get-Process | Select-Object Name, CPU`."
        ],
        "powershell": {
          "cmd": "Get-Service | Where-Object Status -eq \"Running\" | Select-Object Name, DisplayName, Status | Format-Table",
          "desc": "Lọc các dịch vụ đang hoạt động, chọn 3 thuộc tính và trình bày dạng bảng gọn đẹp qua Pipeline."
        },
        "realExample": "Ban Giám Hiệu yêu cầu xuất danh sách tất cả các tài khoản học sinh đang bị khóa hoặc vô hiệu hóa ra tệp Excel trong 2 phút: chỉ cần 1 dòng `Get-ADUser -Filter \"Enabled -eq $false\" | Select-Object Name, SamAccountName | Export-Csv C:\\BaoCao.csv -NoTypeInformation -Encoding UTF8`!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên PowerShell Lab, dùng Pipeline lọc tất cả dịch vụ đang ở trạng thái `Stopped` (hoặc `Running`) và chỉ hiển thị 2 cột `Name`, `Status`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Giải thích lý do vì sao chuỗi lệnh `Get-Service | Format-Table | Export-Csv out.csv` tạo ra tệp CSV chứa toàn mã GUID vô nghĩa thay vì tên dịch vụ, và viết lại cho đúng chuẩn!"
        },
        "commonErrors": [
          {
            "err": "Viết `Where-Object Status == \"Running\"` hoặc `CPU > 10` theo thói quen C/Python gây lỗi cú pháp (hoặc vô tình tạo ra tệp tên `10` vì dấu `>` là ghi tệp!).",
            "fix": "Trong PowerShell BẮT BUỘC dùng `-eq`, `-ne`, `-gt`, `-ge`, `-lt`, `-le`!"
          },
          {
            "err": "Đặt `Format-Table` ở giữa Pipeline trước `Export-Csv` hoặc `Where-Object`.",
            "fix": "Tuân thủ **Filter Left, Format Right**: chỉ dùng `Format-Table` ở bước cuối cùng khi in ra màn hình; khi xuất CSV dùng `Select-Object ... | Export-Csv`!"
          }
        ],
        "securityNotes": "Khi lưu mật khẩu tạm trong kịch bản tự động hóa, không bao giờ lưu mật khẩu văn bản rõ trong biến chuỗi thường — hãy dùng `Read-Host -AsSecureString` hoặc kho bí mật chuyên dụng (`Microsoft.PowerShell.SecretManagement`).",
        "quiz": [
          {
            "q": "Trong PowerShell, tại sao KHÔNG dùng dấu `>` để so sánh lớn hơn mà phải dùng toán tử `-gt`?",
            "opts": [
              "Vì dấu `>` trong PowerShell là toán tử chuyển hướng ghi đầu ra ra tệp tin (Redirection); so sánh lớn hơn phải viết `-gt`",
              "Vì bàn phím không có dấu `>`",
              "Vì dấu `>` là phép chia",
              "Vì PowerShell không so sánh được số"
            ],
            "ans": 0,
            "exp": "Bộ toán tử so sánh chuẩn PowerShell: `-eq`, `-ne`, `-gt`, `-ge`, `-lt`, `-le`, `-like`."
          },
          {
            "q": "Ý nghĩa của quy tắc vàng **\"Filter Left, Format Right\"** trong PowerShell là gì?",
            "opts": [
              "Lọc dữ liệu càng sớm càng tốt ở bên trái (giảm tải mạng/RAM) và chỉ dùng các lệnh định dạng màn hình (`Format-Table`, `Format-List`) ở cuối cùng bên phải",
              "Luôn viết lệnh từ phải sang trái",
              "Đặt `Format-Table` trước `Export-Csv`",
              "Không bao giờ dùng Pipeline"
            ],
            "ans": 0,
            "exp": "Đặt `Format-Table` trước `Export-Csv` sẽ phá hỏng cấu trúc đối tượng xuất ra CSV!"
          },
          {
            "q": "Ký tự bắt buộc đứng đầu tên mọi biến (Variable) trong PowerShell là gì?",
            "opts": [
              "Dấu đô la `$` (ví dụ `$tenMayChu = \"DC01\"`)",
              "Dấu `@`",
              "Dấu `#`",
              "Dấu `&`"
            ],
            "ans": 0,
            "exp": "Biến đặc biệt `$_` đại diện cho phần tử hiện tại trong Pipeline."
          },
          {
            "q": "Lệnh nào trong Pipeline dùng để lọc giữ lại các đối tượng thỏa mãn điều kiện (ví dụ chỉ lấy dịch vụ đang `Stopped`)?",
            "opts": [
              "`Where-Object`",
              "`Select-Object`",
              "`Sort-Object`",
              "`Measure-Object`"
            ],
            "ans": 0,
            "exp": "`Get-Service | Where-Object Status -eq \"Stopped\"`."
          },
          {
            "q": "Lệnh nào trong Pipeline dùng để đếm tổng số đối tượng trả về (hoặc tính tổng, trung bình, min, max)?",
            "opts": [
              "`Measure-Object`",
              "`Count-All`",
              "`Format-Table`",
              "`Out-Null`"
            ],
            "ans": 0,
            "exp": "Ví dụ `Get-ADUser | Measure-Object` trả về chính xác thuộc tính `Count`."
          },
          {
            "q": "Điều gì xảy ra nếu bạn chạy `Get-Process | Format-Table | Export-Csv C:\\proc.csv`?",
            "opts": [
              "Tệp CSV chứa toàn dữ liệu định dạng nội bộ (`FormatEntryData`) vô nghĩa thay vì tên và CPU của tiến trình!",
              "Xuất ra tệp Excel hoàn hảo",
              "Tự động sửa lại thành `Select-Object`",
              "Khởi động lại máy"
            ],
            "ans": 0,
            "exp": "Muốn xuất CSV sạch phải dùng `Get-Process | Select-Object Name, Id, CPU | Export-Csv ... -NoTypeInformation`!"
          },
          {
            "q": "Biến tự động `$_` (hoặc `$PSItem`) bên trong cặp ngoặc nhọn `{ ... }` của `Where-Object` hoặc `ForEach-Object` đại diện cho gì?",
            "opts": [
              "Đối tượng hiện tại đang đi qua đường ống Pipeline tại bước lặp đó",
              "Tên của máy chủ Domain Controller",
              "Mật khẩu Administrator",
              "Số lượng ổ cứng"
            ],
            "ans": 0,
            "exp": "Ví dụ: `Get-Service | Where-Object { $_.Status -eq \"Running\" -and $_.Name -like \"D*\" }`."
          },
          {
            "q": "Toán tử so sánh mẫu chuỗi có hỗ trợ ký tự đại diện `*` (ví dụ tên bắt đầu bằng `\"hs_\"`) trong PowerShell là gì?",
            "opts": [
              "`-like` (ví dụ `$name -like \"hs_*\"`)",
              "`-match_sql`",
              "`-equals_star`",
              "`-in_str`"
            ],
            "ans": 0,
            "exp": "`-like` dùng wildcard `*` và `?` rất quen thuộc; `-match` dùng Regular Expression (Regex)."
          },
          {
            "q": "Lệnh nào dùng để xuất danh sách đối tượng PowerShell ra tệp CSV chuẩn UTF-8 không có dòng tiêu đề kiểu `#TYPE` ở đầu?",
            "opts": [
              "`Export-Csv -Path \"ds.csv\" -NoTypeInformation -Encoding UTF8`",
              "`Save-Excel ds.csv`",
              "`Print-Csv ds.csv`",
              "`Write-Host ds.csv`"
            ],
            "ans": 0,
            "exp": "Tệp xuất ra mở đẹp bằng cả Excel và script tự động."
          },
          {
            "q": "Lệnh nào dùng để đọc ngược dữ liệu từ tệp CSV danh sách học sinh vào thành mảng đối tượng PowerShell để lặp tạo tài khoản hàng loạt?",
            "opts": [
              "`Import-Csv -Path \"hocsinh.csv\"`",
              "`Open-Text hocsinh.csv`",
              "`Read-Sql hocsinh.csv`",
              "`Load-File hocsinh.csv`"
            ],
            "ans": 0,
            "exp": "`Import-Csv` kết hợp `ForEach-Object` và `New-ADUser` là bộ công cụ tự động hóa kinh điển nhất của SysAdmin!"
          }
        ],
        "summary": "Pipeline (`|`) kết hợp `Where-Object`, `Select-Object`, `Sort-Object`, toán tử `-eq/-gt/-like` và quy tắc Filter Left, Format Right biến PowerShell thành công cụ khai thác và tự động hóa siêu tốc."
      },
      {
        "id": 51,
        "title": "Bài 51. Quản lý User, Group và Active Directory bằng PowerShell",
        "simId": "ws-sim-aduc",
        "labModule": "powershell",
        "objectives": [
          "Sử dụng thành thạo bộ cmdlet cốt lõi của module `ActiveDirectory`: **`Get-ADUser`, `New-ADUser`, `Set-ADUser`, `Get-ADGroup`, `New-ADGroup`, `Add-ADGroupMember`, `Get-ADOrganizationalUnit`, `New-ADOrganizationalUnit`**.",
          "Trực tiếp quan sát sự **đồng bộ hai chiều tức thời** giữa PowerShell Lab và giao diện Active Directory (ADUC) trong Windows Server Lab.",
          "Viết kịch bản nhập danh sách hàng loạt học sinh/nhân viên từ CSV để tạo tài khoản và gán nhóm tự động không sai sót."
        ],
        "coreTheory": [
          "Khi trường học tiếp nhận 300 học sinh mới đầu năm hoặc doanh nghiệp tuyển 50 nhân sự mới, nhấp chuột tạo tay trong ADUC mất cả buổi chiều và cực kỳ dễ gõ sai chính tả! Với module **`ActiveDirectory`** trên PowerShell, quản trị viên hoàn thành trọn vẹn tạo OU → tạo Security Group → tạo 300 User → thêm toàn bộ vào đúng Group chỉ trong **chưa đầy 15 giây với độ chính xác 100%**!",
          "Các nhóm lệnh AD quan trọng nhất cần thành thạo:\n• **OU**: `Get-ADOrganizationalUnit`, `New-ADOrganizationalUnit -Name \"Lop10A1\"`.\n• **User**: `Get-ADUser`, `New-ADUser -Name \"...\" -SamAccountName \"...\" -Path \"OU=...\" -Enabled $true`, `Set-ADUser -Identity \"...\" -Department \"...\"`, `Disable-ADAccount`, `Unlock-ADAccount`.\n• **Group**: `Get-ADGroup`, `New-ADGroup -Name \"G_10A1\" -GroupScope Global -GroupCategory Security`, `Add-ADGroupMember -Identity \"G_10A1\" -Members \"hs_an\"`.",
          "Trong **Windows Server Lab của CodeHub**, mọi lệnh `New-ADUser`, `Set-ADUser`, `New-ADGroup`, `Add-ADGroupMember`, `New-ADOrganizationalUnit` bạn gõ trong **PowerShell Lab** đều cập nhật **trực tiếp vào cơ sở dữ liệu AD mô phỏng chung** — mở thẻ ADUC ngay lập tức sẽ thấy đối tượng mới xuất hiện!"
        ],
        "versionDiff": "Toàn bộ bộ lệnh `*-ADUser`, `*-ADGroup`, `*-ADOrganizationalUnit` của module `ActiveDirectory` hoàn toàn tương thích và ổn định từ Windows Server 2019, 2022 đến Windows Server 2025.",
        "glossary": [
          {
            "en": "New-ADUser / Set-ADUser",
            "vi": "Tạo mới và cập nhật thuộc tính tài khoản người dùng Active Directory"
          },
          {
            "en": "New-ADGroup / Add-ADGroupMember",
            "vi": "Tạo nhóm bảo mật mới và thêm thành viên vào nhóm bằng PowerShell"
          },
          {
            "en": "Bulk Provisioning",
            "vi": "Tạo và cấp phát hàng loạt hàng trăm tài khoản tự động từ tệp nguồn CSV"
          },
          {
            "en": "Identity Parameter",
            "vi": "Tham số định danh đối tượng AD (chấp nhận SamAccountName, DN, GUID hoặc SID)"
          }
        ],
        "diagram": {
          "title": "Quy trình Bulk Provisioning (Tự động hóa AD bằng PowerShell + CSV)",
          "nodes": [
            "1. Chuẩn bị tệp CSV (Tên, Username, OU, Nhóm)",
            "2. Import-Csv đọc từng dòng đối tượng",
            "3. New-ADUser tạo tài khoản vào đúng OU",
            "4. Add-ADGroupMember gán vào Security Group",
            "5. Đồng bộ tức thì lên ADUC & Báo cáo kết quả!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → PowerShell Lab ↔ Active Directory (Đồng bộ 2 chiều)",
          "desc": "Gõ `New-ADUser` hoặc `New-ADGroup` trong PowerShell Lab rồi chuyển sang thẻ Active Directory để kiểm chứng đối tượng mới hiện lên ngay lập tức!"
        },
        "steps": [
          "Mở **PowerShell Lab** trong Windows Server Lab.",
          "Chạy lần lượt 3 lệnh: `New-ADOrganizationalUnit -Name \"CLB_Robot\"`, `New-ADGroup -Name \"G_Robot\" -GroupScope Global`, `New-ADUser -Name \"Le Gia Bao\" -SamAccountName \"hs_bao\" -Path \"OU=CLB_Robot,DC=school,DC=example\"`, và `Add-ADGroupMember -Identity \"G_Robot\" -Members \"hs_bao\"`.",
          "Chuyển sang thẻ **Active Directory (ADUC)** xác nhận OU `CLB_Robot`, nhóm `G_Robot` và tài khoản `hs_bao` đã đồng bộ đầy đủ!"
        ],
        "powershell": {
          "cmd": "New-ADOrganizationalUnit -Name \"CLB_Robot\"; New-ADGroup -Name \"G_Robot\" -GroupScope Global; New-ADUser -Name \"Le Gia Bao\" -SamAccountName \"hs_bao\" -Path \"OU=CLB_Robot,DC=school,DC=example\"; Add-ADGroupMember -Identity \"G_Robot\" -Members \"hs_bao\"",
          "desc": "Tạo trọn bộ OU, Security Group, User và gán thành viên đồng bộ vào Active Directory."
        },
        "realExample": "Đầu năm học mới, phòng Giáo vụ gửi danh sách lớp 10 (dữ liệu chuẩn hóa): thay vì gõ tay 400 lần trong ADUC, quản trị viên chạy 1 kịch bản PowerShell 12 dòng tạo xong toàn bộ 400 tài khoản, tự gán nhóm `G_HocSinh` và xuất danh sách kiểm tra hoàn hảo.",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trong PowerShell Lab, tạo mới User `gv_trung` vào OU `GiaoVien` bằng `New-ADUser`, sau đó thêm `gv_trung` vào nhóm `G_GiaoVien` bằng `Add-ADGroupMember`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Làm 5 bài tập PowerShell Active Directory trong danh sách **100 bài tập PowerShell chấm tự động** của Windows Server Lab."
        },
        "commonErrors": [
          {
            "err": "Gõ sai đường dẫn `-Path` của OU (ví dụ thiếu `DC=school,DC=example` hoặc viết tên OU chưa được tạo trước đó) gây lỗi `Directory object not found`.",
            "fix": "Kiểm tra chính xác `DistinguishedName` bằng `Get-ADOrganizationalUnit` trước khi truyền vào `-Path`."
          },
          {
            "err": "Quên tham số `-Filter *` khi chạy `Get-ADUser` trên Windows Server thật (PowerShell yêu cầu bắt buộc có `-Identity` hoặc `-Filter`).",
            "fix": "Luôn viết rõ `Get-ADUser -Filter *` (hoặc lọc cụ thể `-Filter \"Enabled -eq $true\"` để tối ưu tốc độ trên Domain lớn!)."
          }
        ],
        "securityNotes": "Khi tạo tài khoản hàng loạt bằng kịch bản, luôn bật `-ChangePasswordAtLogon $true` và không bao giờ lưu lại tệp kịch bản chứa mật khẩu cố định ở thư mục chia sẻ công khai!",
        "quiz": [
          {
            "q": "Lệnh PowerShell nào dùng để cập nhật thuộc tính (như phòng ban, chức danh, email) của một tài khoản người dùng Active Directory đã tồn tại?",
            "opts": [
              "`Set-ADUser`",
              "`New-ADUser`",
              "`Get-ADUser`",
              "`Remove-ADUser`"
            ],
            "ans": 0,
            "exp": "Quy chuẩn Verb-Noun: `Get` (xem), `New` (tạo), `Set` (sửa), `Remove` (xóa)."
          },
          {
            "q": "Để thêm đồng thời hai tài khoản `hs_an` và `hs_binh` vào Security Group `G_HocSinh` bằng PowerShell, câu lệnh nào ĐÚNG?",
            "opts": [
              "`Add-ADGroupMember -Identity \"G_HocSinh\" -Members \"hs_an\",\"hs_binh\"`",
              "`New-ADGroupMember G_HocSinh`",
              "`Set-ADUser -AddGroup`",
              "`Join-ADUser`"
            ],
            "ans": 0,
            "exp": "Tham số `-Members` nhận một hoặc danh sách nhiều tài khoản cách nhau bởi dấu phẩy."
          },
          {
            "q": "Trên máy chủ Windows Server thật, vì sao chạy lệnh `Get-ADUser` trống không có tham số sẽ bị hỏi tham số bắt buộc?",
            "opts": [
              "Vì `Get-ADUser` yêu cầu chỉ định rõ `-Identity <user>` hoặc `-Filter <điều kiện>` (như `-Filter *`) để tránh vô tình kéo hàng trăm nghìn tài khoản làm nghẽn Domain Controller",
              "Vì lệnh `Get-ADUser` bị lỗi",
              "Vì thiếu quyền IIS",
              "Vì phải dùng `Get-ADUsers`"
            ],
            "ans": 0,
            "exp": "Thực hành tốt là lọc cụ thể bằng `-Filter` hoặc `-SearchBase \"OU=...\"` thay vì kéo toàn bộ Domain."
          },
          {
            "q": "Tham số `-SearchBase \"OU=HocSinh,DC=school,DC=example\"` trong lệnh `Get-ADUser` có tác dụng gì?",
            "opts": [
              "Giới hạn phạm vi tìm kiếm chỉ nằm bên trong `OU=HocSinh` (nhanh hơn và gọn hơn rất nhiều so với quét cả Domain)",
              "Xóa toàn bộ OU HocSinh",
              "Đổi tên Domain",
              "Chỉ tìm các máy in"
            ],
            "ans": 0,
            "exp": "Kết hợp `-SearchBase` và `-Filter` là chuẩn tối ưu truy vấn AD."
          },
          {
            "q": "Lệnh PowerShell nào liệt kê tất cả các thành viên hiện đang nằm bên trong nhóm `Domain Admins` phục vụ kiểm toán bảo mật định kỳ?",
            "opts": [
              "`Get-ADGroupMember -Identity \"Domain Admins\"`",
              "`Get-ADUser -Admin`",
              "`Show-Admins`",
              "`Test-ADGroup`"
            ],
            "ans": 0,
            "exp": "Kiểm tra định kỳ thành viên `Domain Admins` là tác vụ bảo mật bắt buộc của SysAdmin."
          },
          {
            "q": "Để tìm tất cả tài khoản người dùng đang bị khóa do nhập sai mật khẩu (Locked Out) trong toàn Domain, cmdlet chuyên dụng nào của module `ActiveDirectory` chạy nhanh nhất?",
            "opts": [
              "`Search-ADAccount -LockedOut`",
              "`Find-BrokenUser`",
              "`Get-Service -Locked`",
              "`Ping-ADUser`"
            ],
            "ans": 0,
            "exp": "`Search-ADAccount` còn hỗ trợ tìm tài khoản hết hạn (`-AccountExpired`) và tài khoản lâu không đăng nhập (`-AccountInactive`)!"
          },
          {
            "q": "Lệnh PowerShell nào mở khóa ngay một tài khoản đang bị Locked Out?",
            "opts": [
              "`Unlock-ADAccount -Identity \"gv_lan\"`",
              "`Open-ADUser gv_lan`",
              "`Start-ADUser gv_lan`",
              "`Reset-ADLock gv_lan`"
            ],
            "ans": 0,
            "exp": "Cặp lệnh quản lý trạng thái gồm `Enable-ADAccount`, `Disable-ADAccount`, `Unlock-ADAccount`."
          },
          {
            "q": "Lệnh nào di chuyển một đối tượng người dùng hoặc máy tính sang một OU mới bằng PowerShell?",
            "opts": [
              "`Move-ADObject -Identity ... -TargetPath \"OU=PhongMay02,DC=school,DC=example\"`",
              "`Copy-ADUser`",
              "`Rename-ADOU`",
              "`Set-ADPath`"
            ],
            "ans": 0,
            "exp": "`Move-ADObject` áp dụng cho cả User, Group lẫn Computer Account."
          },
          {
            "q": "Trong Windows Server Lab của CodeHub, sau khi bạn gõ lệnh `New-ADUser` trong PowerShell Lab thành công, dữ liệu sẽ thay đổi ở đâu?",
            "opts": [
              "Đồng bộ tức thì vào hệ thống Active Directory mô phỏng (hiển thị ngay trong thẻ ADUC và File Server ACL Picker)",
              "Chỉ in chữ lên màn hình rồi mất đi",
              "Tạo tài khoản thật trên Windows của máy bạn",
              "Gửi dữ liệu lên máy chủ ngoài Internet"
            ],
            "ans": 0,
            "exp": "Đồng bộ dữ liệu xuyên suốt giữa PowerShell Lab và giao diện GUI mô phỏng giúp học tập sát thực tế nhất."
          },
          {
            "q": "Cặp lệnh nào kết hợp với `New-ADUser` để tạo hàng loạt 200 tài khoản từ một tệp CSV chuẩn hóa?",
            "opts": [
              "`Import-Csv` kết hợp `ForEach-Object`",
              "`Export-Csv` kết hợp `Format-Table`",
              "`Get-Service` kết hợp `Stop-Service`",
              "`Ping` kết hợp `Tracert`"
            ],
            "ans": 0,
            "exp": "`Import-Csv users.csv | ForEach-Object { New-ADUser ... }` là mẫu kịch bản vàng của mọi quản trị viên AD."
          }
        ],
        "summary": "Quản trị Active Directory bằng PowerShell biến công việc tạo/sửa hàng trăm tài khoản, nhóm và OU từ nhiều giờ thủ công thành vài giây tự động hóa chuẩn xác."
      },
      {
        "id": 52,
        "title": "Bài 52. Tự động hóa công việc quản trị hệ thống",
        "simId": "ws-sim-troubleshoot",
        "labModule": "powershell",
        "objectives": [
          "Viết kịch bản PowerShell (`.ps1`) có cấu trúc sạch: cấu trúc điều kiện `if/else`, vòng lặp `foreach`, xử lý lỗi **`try / catch`** và ghi nhật ký log.",
          "Kết hợp kịch bản PowerShell với **Task Scheduler** để tự động hóa các tác vụ định kỳ (kiểm tra sức khỏe máy chủ mỗi sáng, dọn dẹp log IIS cũ, kiểm tra dung lượng đĩa < 15% gửi báo cáo, kiểm kê tài khoản không hoạt động).",
          "Hiểu nguyên tắc kiểm thử an toàn (`-WhatIf`, thử trên môi trường Lab trước khi lập lịch Production)."
        ],
        "coreTheory": [
          "Sự khác biệt giữa một người quản trị luôn \"chạy chữa cháy\" mệt mỏi và một kỹ sư hệ thống chuyên nghiệp nằm ở **Tự động hóa (Automation)**: bất kỳ công việc nào bạn phải làm lặp lại quá 2 lần (kiểm tra dịch vụ, dọn log cũ, báo cáo dung lượng ổ đĩa, rà soát tài khoản quá hạn), hãy viết thành kịch bản **PowerShell `.ps1`** và giao cho **Task Scheduler** tự chạy định kỳ!",
          "Một kịch bản quản trị PowerShell chuyên nghiệp gồm 4 mảnh ghép chuẩn:\n1. **Tham số rõ ràng (`param(...)`)** để tái sử dụng nhiều máy chủ.\n2. **Xử lý lỗi chuẩn (`try { ... } catch { Write-Warning ... }`)** kèm `-ErrorAction Stop` để kịch bản không dừng đột ngột hoặc chạy sai âm thầm khi 1 máy chủ không phản hồi.\n3. **Ghi nhật ký thực thi (`Start-Transcript` / ghi tệp log kèm ngày giờ)** để kiểm tra lịch sử tự chạy.\n4. **Lập lịch bằng Task Scheduler** (`Register-ScheduledTask`) chạy dưới tài khoản dịch vụ có **quyền tối thiểu đủ dùng** (ưu tiên gMSA/dMSA thay vì lưu mật khẩu Admin cố định!).",
          "Cần luôn kiểm tra kịch bản bằng tham số **`-WhatIf`** trên tập mẫu nhỏ trước khi cho phép chạy tự động lên toàn bộ hệ thống."
        ],
        "versionDiff": "Task Scheduler kết hợp PowerShell 5.1/7 hoạt động đồng nhất trên Windows Server 2019, 2022 và 2025; trên quy mô lớn đa máy chủ kết hợp thêm **PowerShell DSC (Desired State Configuration)** hoặc **Azure Automation**.",
        "glossary": [
          {
            "en": "Task Scheduler",
            "vi": "Trình lập lịch tích hợp Windows tự động chạy kịch bản theo giờ hoặc theo sự kiện Event ID"
          },
          {
            "en": "try / catch / finally",
            "vi": "Cấu trúc bắt và xử lý ngoại lệ an toàn trong kịch bản PowerShell"
          },
          {
            "en": "Start-Transcript",
            "vi": "Ghi lại toàn bộ đầu vào và đầu ra phiên chạy PowerShell thành tệp nhật ký kiểm toán"
          },
          {
            "en": "Idempotent Script",
            "vi": "Kịch bản an toàn: chạy 1 lần hay chạy lặp lại 10 lần đều cho đúng trạng thái mong muốn mà không gây lỗi trùng"
          }
        ],
        "diagram": {
          "title": "Chu trình Tự động hóa Quản trị Hệ thống (PowerShell + Task Scheduler)",
          "nodes": [
            "1. Viết Script .ps1 (param + try/catch)",
            "2. Kiểm thử an toàn (-WhatIf trên Lab)",
            "3. Đăng ký lịch chạy Task Scheduler (06:00 hàng ngày)",
            "4. Ghi nhật ký Transcript / Xuất báo cáo CSV",
            "5. Cảnh báo sớm sự cố trước giờ làm việc!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → PowerShell Lab & 100 Bài tập PowerShell tự động",
          "desc": "Thực hành viết chuỗi lệnh kiểm tra dịch vụ, tài khoản AD, DNS, DHCP và Hyper-V rồi chấm điểm tự động!"
        },
        "steps": [
          "Mở **PowerShell Lab** trong Windows Server Lab, thực hành viết chuỗi kiểm tra nhanh sức khỏe toàn hệ thống: `Get-Service`, `Get-NetIPAddress`, `Get-DhcpServerv4Scope`, `Get-VM`.",
          "Thử dùng bộ **100 bài tập PowerShell chấm tự động** ở cột bên phải Windows Server Lab.",
          "Thiết kế ý tưởng 1 tác vụ kiểm tra sáng sớm (Morning Health Check) tự động báo cáo 4 chỉ số: Dịch vụ Stopped, Ổ đĩa trống < 15%, Tài khoản LockedOut, VM Stopped."
        ],
        "powershell": {
          "cmd": "Get-Service -Name NTDS, DNS, DHCPServer, W3SVC | Where-Object Status -ne \"Running\" | Select-Object Name, Status",
          "desc": "Kịch bản Morning Health Check gọn nhẹ: chỉ báo động những dịch vụ cốt lõi đang KHÔNG ở trạng thái Running!"
        },
        "realExample": "Mỗi 06:30 sáng trước giờ vào học, Task Scheduler trên máy chủ quản trị tự chạy kịch bản PowerShell kiểm tra 5 máy chủ: kiểm tra dịch vụ `NTDS/DNS/DHCP/W3SVC`, kiểm tra dung lượng ổ `C:/D:` và kiểm tra trạng thái Backup đêm qua → xuất báo cáo tổng quan gọn sạch cho quản trị viên!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên PowerShell Lab, chạy chuỗi kiểm kê tự động kiểm tra đồng thời danh sách dịch vụ đang dừng, danh sách máy ảo VM và nhật ký sự kiện lỗi (`Get-WinEvent`)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Viết mã giả/kịch bản PowerShell hoàn chỉnh có khối `try / catch` để tự động tìm các tệp log IIS cũ hơn 90 ngày trong `D:\\IISLogs` và xóa an toàn (chạy thử với `-WhatIf` trước!)."
        },
        "commonErrors": [
          {
            "err": "Đặt lệnh bên trong `try { Get-Service \"KhongTonTai\" } catch { ... }` nhưng khối `catch` KHÔNG BAO GIỜ chạy!",
            "fix": "Mặc định nhiều lỗi PowerShell là **Non-Terminating Error** nên không nhảy vào `catch`; phải thêm tham số **`-ErrorAction Stop`** để ép chuyển sang `catch`!"
          },
          {
            "err": "Lập lịch chạy kịch bản tự động dưới tài khoản cá nhân của mình — đến khi đổi mật khẩu cá nhân thì toàn bộ tác vụ tự động ngừng chạy!",
            "fix": "Dùng tài khoản dịch vụ chuyên dụng (tốt nhất là **gMSA / dMSA** tự xoay mật khẩu) có quyền tối thiểu đủ thực hiện tác vụ."
          }
        ],
        "securityNotes": "Ký số các kịch bản `.ps1` nội bộ bằng chứng chỉ Code Signing từ Internal CA và bảo vệ thư mục chứa kịch bản tự động (chỉ Admin được ghi — nếu user thường sửa được tệp `.ps1` mà Task Scheduler chạy bằng quyền `SYSTEM` thì đó là lỗ hổng leo thang đặc quyền nghiêm trọng!).",
        "quiz": [
          {
            "q": "Để đảm bảo một lỗi thông thường (Non-Terminating Error) bên trong khối `try { ... }` của PowerShell nhảy vào khối `catch { ... }` xử lý an toàn, ta cần thêm tham số nào?",
            "opts": [
              "`-ErrorAction Stop`",
              "`-Force`",
              "`-Verbose`",
              "`-NoError`"
            ],
            "ans": 0,
            "exp": "Thiếu `-ErrorAction Stop` là lý do phổ biến nhất khiến khối `catch` trong PowerShell không kích hoạt!"
          },
          {
            "q": "Công cụ tích hợp sẵn trên Windows Server dùng để tự động chạy các kịch bản PowerShell `.ps1` theo khung giờ cố định hoặc khi xuất hiện một Event ID cụ thể là gì?",
            "opts": [
              "**Task Scheduler** (`taskschd.msc`)",
              "Paint",
              "Disk Cleanup",
              "Notepad"
            ],
            "ans": 0,
            "exp": "Có thể tạo lịch bằng cả GUI Task Scheduler lẫn cmdlet `Register-ScheduledTask`."
          },
          {
            "q": "Tính chất **\"Idempotent\" (Lũy đẳng)** của một kịch bản tự động hóa quản trị hệ thống có ý nghĩa gì?",
            "opts": [
              "Chạy kịch bản đó 1 lần hay chạy lặp lại nhiều lần đều đưa hệ thống về đúng trạng thái chuẩn mong muốn mà không tạo bản sao trùng hay báo lỗi hỏng",
              "Kịch bản chỉ chạy được duy nhất 1 lần trong đời",
              "Kịch bản tự xóa chính nó sau khi chạy",
              "Kịch bản không cần biến"
            ],
            "ans": 0,
            "exp": "Viết kịch bản Idempotent (kiểm tra tồn tại trước khi tạo) là kỹ năng của kỹ sư tự động hóa chuyên nghiệp."
          },
          {
            "q": "Vì sao thư mục lưu các tệp kịch bản `.ps1` được chạy tự động bởi Task Scheduler dưới quyền cao (`SYSTEM` hoặc dịch vụ) PHẢI khóa chặt quyền ghi NTFS chỉ dành cho Administrators?",
            "opts": [
              "Nếu người dùng thường có quyền sửa tệp `.ps1` đó, họ có thể chèn lệnh tự thêm mình vào nhóm Administrators khi Task Scheduler chạy (lỗ hổng leo thang đặc quyền!)",
              "Để tệp chạy nhanh hơn",
              "Để tránh đầy RAM",
              "Vì Windows không chạy được tệp đọc-ghi"
            ],
            "ans": 0,
            "exp": "Bảo vệ tính toàn vẹn của kịch bản tự động là nguyên tắc bảo mật tối quan trọng."
          },
          {
            "q": "Lệnh nào dùng để ghi lại toàn bộ nhật ký phiên làm việc PowerShell (mọi lệnh đã gõ và kết quả in ra) vào một tệp log phục vụ kiểm toán?",
            "opts": [
              "`Start-Transcript -Path \"C:\\Logs\\run.log\"` (và kết thúc bằng `Stop-Transcript`)",
              "`Record-Screen`",
              "`Save-HistoryOnly`",
              "`Export-Log`"
            ],
            "ans": 0,
            "exp": "Transcript cực kỳ tiện lợi để gỡ lỗi các tác vụ chạy tự động vào ban đêm."
          },
          {
            "q": "Khi dùng Task Scheduler chạy một kịch bản tự động trên máy chủ Domain, loại tài khoản nào an toàn và bền vững nhất thay vì dùng tài khoản cá nhân của quản trị viên?",
            "opts": [
              "**gMSA / dMSA** (Group / Delegated Managed Service Account) tự động quản lý mật khẩu, không bị gián đoạn khi Admin đổi mật khẩu hoặc nghỉ việc",
              "Tài khoản cá nhân của một học sinh",
              "Tài khoản Guest",
              "Tài khoản Administrator kèm ghi mật khẩu ra tệp `.txt`"
            ],
            "ans": 0,
            "exp": "Tránh triệt để việc tác vụ đêm ngừng chạy mỗi khi nhân sự đổi mật khẩu."
          },
          {
            "q": "Công nghệ nào của Microsoft cho phép mô tả trạng thái cấu hình mong muốn của máy chủ bằng mã (Infrastructure as Code) để tự động kiểm tra và tự sửa lệch cấu hình?",
            "opts": [
              "**PowerShell DSC (Desired State Configuration)**",
              "Windows Media Player",
              "DHCP Scope",
              "ARP Table"
            ],
            "ans": 0,
            "exp": "DSC giúp đảm bảo hàng chục máy chủ luôn giữ đúng cấu hình chuẩn không bị trôi lệch (Configuration Drift)."
          },
          {
            "q": "Trước khi đưa một kịch bản PowerShell xóa tệp log cũ hơn 90 ngày vào chạy tự động mỗi đêm, cách kiểm thử an toàn nhất là gì?",
            "opts": [
              "Chạy thử thủ công trước với tham số `-WhatIf` để xem danh sách chính xác những tệp SẼ bị xóa mà chưa xóa thật",
              "Bỏ qua bước kiểm thử và gắn thẳng vào ổ `C:\\Windows`",
              "Tắt toàn bộ ghi log trước",
              "Chạy bằng `-Force` trên toàn ổ đĩa"
            ],
            "ans": 0,
            "exp": "`-WhatIf` đã cứu vô số quản trị viên khỏi những kịch bản xóa nhầm tai hại!"
          },
          {
            "q": "Khi lập lịch chạy tệp `.ps1` trong Task Scheduler, ô *Program/script* và ô *Add arguments* điền chuẩn thế nào?",
            "opts": [
              "Program: `powershell.exe` • Arguments: `-NoProfile -ExecutionPolicy Bypass -File \"D:\\Scripts\\HealthCheck.ps1\"`",
              "Program: `notepad.exe` • Arguments: `HealthCheck.ps1`",
              "Program: `cmd.exe` • Arguments: `ping`",
              "Chỉ gõ tên tệp vào ô mô tả"
            ],
            "ans": 0,
            "exp": "Dùng `-NoProfile` giúp kịch bản chạy nhanh, sạch không bị ảnh hưởng bởi profile cá nhân."
          },
          {
            "q": "Một kịch bản **Morning Health Check** tốt cho hệ thống trường học nên ưu tiên kiểm tra 4 nhóm chỉ số nào?",
            "opts": [
              "Trạng thái dịch vụ cốt lõi (`NTDS/DNS/DHCP/W3SVC`), dung lượng đĩa trống (< 15%), kết quả Backup đêm qua và các lỗi Critical trong Event Viewer",
              "Độ sáng màn hình, màu chuột, âm lượng loa và hình nền",
              "Tốc độ gõ phím của giáo viên",
              "Số lượng tab trình duyệt đã mở"
            ],
            "ans": 0,
            "exp": "Tự động hóa kiểm tra buổi sáng giúp phát hiện và khắc phục sự cố trước khi giờ học bắt đầu!"
          }
        ],
        "summary": "Tự động hóa bằng PowerShell kết hợp `try/catch`, `-WhatIf` và Task Scheduler nâng tầm quản trị hệ thống từ phản ứng thủ công lên vận hành chủ động, nhất quán và chính xác."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 13 – Quản trị bằng PowerShell",
      "questions": [
        {
          "q": "Khác biệt cốt lõi giúp PowerShell vượt trội hơn `cmd.exe` là gì?",
          "opts": [
            "PowerShell xử lý các **Đối tượng .NET (Objects)** có cấu trúc thay vì chuỗi văn bản thuần",
            "PowerShell chỉ chạy trên Linux",
            "PowerShell không cần gõ chữ",
            "PowerShell thay thế ổ đĩa cứng"
          ],
          "ans": 0,
          "exp": "Xử lý đối tượng giúp lọc, sắp xếp và tự động hóa cực kỳ chính xác."
        },
        {
          "q": "Toán tử so sánh \"Bằng\" và \"Lớn hơn\" chuẩn trong PowerShell là gì?",
          "opts": [
            "`-eq` và `-gt`",
            "`==` và `>`",
            "`=` và `>>`",
            "`eq` và `gt` không có dấu gạch ngang"
          ],
          "ans": 0,
          "exp": "Nhớ: dấu `>` trong PowerShell là ghi tệp, không phải so sánh!"
        },
        {
          "q": "Tại sao KHÔNG được đặt `Format-Table` ngay trước `Export-Csv` trong một chuỗi Pipeline?",
          "opts": [
            "Vì `Format-Table` biến đối tượng thành cấu trúc định dạng màn hình làm hỏng tệp CSV xuất ra",
            "Vì `Export-Csv` không chạy được cùng `Get-Service`",
            "Vì làm xóa dữ liệu gốc",
            "Vì chỉ chạy được trên Windows 11"
          ],
          "ans": 0,
          "exp": "Tuân thủ nguyên tắc **Filter Left, Format Right**."
        },
        {
          "q": "Cặp lệnh PowerShell tạo người dùng AD mới và thêm họ vào nhóm bảo mật là gì?",
          "opts": [
            "`New-ADUser` và `Add-ADGroupMember`",
            "`Create-User` và `Join-Group`",
            "`Insert-AD` và `Update-Group`",
            "`Start-User` và `Set-Member`"
          ],
          "ans": 0,
          "exp": "Thuộc module `ActiveDirectory`."
        },
        {
          "q": "Tham số nào giúp chạy thử an toàn một lệnh PowerShell thay đổi/xóa dữ liệu để xem trước kết quả mà chưa tác động thật?",
          "opts": [
            "`-WhatIf`",
            "`-Force`",
            "`-DeleteAll`",
            "`-Quiet`"
          ],
          "ans": 0,
          "exp": "`-WhatIf` là người bạn thân của mọi SysAdmin khi viết kịch bản tự động."
        }
      ]
    }
  },
  {
    "id": 14,
    "title": "Chương 14. Ảo hóa với Hyper-V",
    "desc": "Tổng quan ảo hóa Hypervisor Type-1/Type-2, cài đặt Hyper-V, tạo máy ảo Gen 1/Gen 2, Virtual Switch (External/Internal/Private), VHDX và Checkpoint.",
    "lessons": [
      {
        "id": 53,
        "title": "Bài 53. Tổng quan công nghệ ảo hóa",
        "simId": "ws-sim-hyperv",
        "labModule": "hyperv",
        "objectives": [
          "Hiểu bản chất **Ảo hóa máy chủ (Server Virtualization)** và 4 lợi ích lớn (hợp nhất phần cứng, tiết kiệm điện/không gian, cô lập dịch vụ, sao lưu/di chuyển cực nhanh).",
          "Phân biệt chính xác **Type-1 Hypervisor (Bare-Metal như Hyper-V, VMware ESXi, KVM/Proxmox)** và **Type-2 Hypervisor (Hosted như VirtualBox, VMware Workstation)**.",
          "Hiểu các khái niệm nền tảng: Host, Guest VM, vCPU, Dynamic Memory và Nested Virtualization."
        ],
        "coreTheory": [
          "Trước khi có ảo hóa, một trường học cần 5 máy chủ riêng (DC, File, Web, Backup, App) phải mua 5 máy chủ vật lý cồng kềnh, mỗi máy chỉ chạy 10–15% CPU gây lãng phí điện năng và diện tích cực lớn! **Ảo hóa (Virtualization)** cho phép 1 máy chủ vật lý mạnh (gọi là **Host**) chia sẻ tài nguyên CPU, RAM, Disk và Card mạng cho nhiều máy chủ ảo độc lập (gọi là **Guest VM**) chạy song song cùng lúc!",
          "Phân biệt 2 loại **Hypervisor (Trình giám sát máy ảo)**:\n• **Type-1 Hypervisor (Bare-Metal)**: chạy TRỰC TIẾP trên lớp phần cứng vật lý (ví dụ: **Microsoft Hyper-V**, VMware ESXi, KVM/Proxmox) cho hiệu năng gần bằng máy thật, độ tin cậy cực cao — chuẩn mực của mọi trung tâm dữ liệu!\n• **Type-2 Hypervisor (Hosted)**: chạy như một phần mềm ứng dụng nằm trên hệ điều hành thông thường (ví dụ: VirtualBox, VMware Workstation) — rất tiện cho sinh viên thực hành Lab trên laptop cá nhân nhưng có độ trễ cao hơn Type-1.",
          "Lưu ý thú vị: ngay cả khi bạn cài Role Hyper-V trên Windows Server Desktop Experience, sau khi khởi động lại, **Hyper-V thực chất là Type-1 Hypervisor** chèn xuống chạy trực tiếp trên phần cứng (nhân Windows Server ban đầu trở thành *Parent Partition* quản lý đặc quyền)!"
        ],
        "versionDiff": "Hyper-V trên **Windows Server 2022 và 2025** hỗ trợ **Nested Virtualization** cho cả CPU Intel lẫn AMD (Server 2019 cũ chỉ hỗ trợ Intel!), hỗ trợ **GPU Partitioning (GPU-P)** chia sẻ GPU cho máy ảo trên Windows Server 2025 và hỗ trợ quy mô VM cực lớn (lên tới 240 vCPU / 12 TB RAM trên Gen 2!).",
        "glossary": [
          {
            "en": "Hypervisor (Type-1 / Type-2)",
            "vi": "Lớp phần mềm ảo hóa chia tài nguyên phần cứng cho nhiều máy ảo chạy song song"
          },
          {
            "en": "Host vs Guest VM",
            "vi": "Máy chủ vật lý gốc (Host) vs Máy ảo chạy bên trên (Guest Virtual Machine)"
          },
          {
            "en": "Server Consolidation",
            "vi": "Hợp nhất nhiều máy chủ vật lý chạy non tải thành nhiều máy ảo trên ít Host mạnh"
          },
          {
            "en": "Nested Virtualization",
            "vi": "Ảo hóa lồng nhau — chạy được máy ảo Hyper-V bên trong một máy ảo Hyper-V khác"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Type-1 Hypervisor (Microsoft Hyper-V)",
          "nodes": [
            "Phần cứng Máy chủ Vật lý (CPU VT-x/AMD-V, RAM ECC, RAID SSD)",
            "Lớp Microsoft Hyper-V Hypervisor (Type-1)",
            "Parent Partition (Windows Server Host quản trị)",
            "Guest VM 1 (DC01) • Guest VM 2 (FILE01) • Guest VM 3 (WEB01)",
            "Cô lập hoàn toàn tài nguyên & hệ điều hành!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Hyper-V Manager",
          "desc": "Quan sát tài nguyên CPU/RAM của máy Host được phân bổ trực quan cho các máy ảo đang chạy!"
        },
        "steps": [
          "Mở mô phỏng **Hyper-V** bên dưới (hoặc thẻ Hyper-V trong Windows Server Lab).",
          "Quan sát thanh đo tài nguyên Host (vCPU và RAM khả dụng) thay đổi tức thì khi bạn bật/tắt hoặc tạo thêm máy ảo.",
          "Chạy `Get-VM` trong PowerShell Lab để xem danh sách máy ảo đang vận hành."
        ],
        "powershell": {
          "cmd": "Get-VM | Format-Table Name, State, ProcessorCount, @{N=\"RAM_GB\";E={[math]::Round($_.MemoryAssigned/1GB,2)}}, Uptime",
          "desc": "Kiểm kê nhanh tên, trạng thái Running/Off, số vCPU và RAM đang cấp của toàn bộ máy ảo Hyper-V."
        },
        "realExample": "Trường THPT đầu tư 2 máy chủ vật lý mạnh (mỗi máy 64 GB RAM, RAID 10 SSD) cài Hyper-V chạy toàn bộ 6 máy ảo (`DC01/DC02`, `FILE01`, `WEB01`, `DHCP01`, `BK01`) — vừa tiết kiệm 60% chi phí điện & thiết bị, vừa có thể di chuyển nóng máy ảo (**Live Migration**) khi cần bảo trì phần cứng!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "So sánh 3 điểm khác nhau giữa Hypervisor Type-1 (Hyper-V) và Type-2 (VirtualBox), và chạy `Get-VM` trên PowerShell Lab."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Lập bảng tính phân bổ vCPU và RAM an toàn cho 4 máy ảo (DC01, FILE01, WEB01, APP01) trên 1 máy chủ vật lý có 16 nhân CPU và 32 GB RAM (nhớ chừa tối thiểu 4–6 GB RAM cho Host!)."
        },
        "commonErrors": [
          {
            "err": "Cấp tổng RAM cứng của các máy ảo vượt quá tổng RAM vật lý của máy Host khiến máy ảo cuối cùng không thể khởi động!",
            "fix": "Luôn chừa dự phòng 15–20% RAM cho hệ điều hành Host và cân nhắc **Dynamic Memory** cho các máy ảo không yêu cầu RAM cố định (lưu ý: SQL Server/Exchange thường khuyến nghị RAM tĩnh!)."
          },
          {
            "err": "Nghĩ rằng Hyper-V là Type-2 Hypervisor chỉ vì thấy nó được cài từ Server Manager bên trong Windows.",
            "fix": "Khi cài xong và khởi động lại, Hyper-V chạy trực tiếp trên phần cứng nên là **Type-1 (Bare-Metal) Hypervisor** thực thụ!"
          }
        ],
        "securityNotes": "Không cấp quyền đăng nhập cho người dùng thông thường lên máy chủ vật lý **Hyper-V Host** — nếu kẻ tấn công chiếm được Host, chúng nắm trọn toàn bộ các máy ảo Guest đang chạy bên trên!",
        "quiz": [
          {
            "q": "**Microsoft Hyper-V** thuộc loại Hypervisor nào?",
            "opts": [
              "**Type-1 Hypervisor (Bare-Metal)** chạy trực tiếp trên phần cứng máy chủ",
              "Type-2 Hypervisor chạy như ứng dụng văn phòng",
              "Trình duyệt web",
              "Phần mềm diệt virus"
            ],
            "ans": 0,
            "exp": "Sau khi cài Role Hyper-V và khởi động lại, Hypervisor chèn trực tiếp xuống lớp dưới hệ điều hành Host."
          },
          {
            "q": "Lợi ích kinh tế và vận hành lớn nhất của **Server Consolidation (Hợp nhất máy chủ)** bằng ảo hóa là gì?",
            "opts": [
              "Chạy nhiều máy chủ dịch vụ cô lập trên ít phần cứng vật lý hơn, tiết kiệm điện, làm mát, không gian tủ rack và dễ sao lưu/di chuyển",
              "Làm tăng số lượng dây cáp nguồn điện",
              "Loại bỏ hoàn toàn nhu cầu dùng RAM",
              "Bắt buộc mỗi dịch vụ mua 1 máy chủ vật lý riêng"
            ],
            "ans": 0,
            "exp": "Hợp nhất máy chủ giảm đáng kể chi phí sở hữu tổng thể (TCO)."
          },
          {
            "q": "Cải tiến về **Nested Virtualization (Ảo hóa lồng nhau)** trên **Windows Server 2022 và 2025** so với Windows Server 2019 là gì?",
            "opts": [
              "Hỗ trợ Nested Virtualization trên **cả CPU Intel lẫn CPU AMD** (Server 2019 chỉ hỗ trợ Intel)",
              "Bỏ hoàn toàn hỗ trợ Intel",
              "Chỉ hỗ trợ trên CPU 32-bit",
              "Cấm tạo máy ảo bên trong máy ảo"
            ],
            "ans": 0,
            "exp": "Cực kỳ tiện lợi để dựng phòng Lab thực hành Hyper-V ngay bên trong một máy ảo!"
          },
          {
            "q": "Yêu cầu phần cứng CPU bắt buộc phải bật trong BIOS/UEFI để cài đặt và chạy được Hyper-V là gì?",
            "opts": [
              "Công nghệ ảo hóa phần cứng (**Intel VT-x** hoặc **AMD-V**) kèm **SLAT (Second Level Address Translation)** và **DEP**",
              "Card âm thanh 7.1",
              "Ổ đĩa quang DVD-RW",
              "Bluetooth 5.0"
            ],
            "ans": 0,
            "exp": "Thiếu VT-x/AMD-V hoặc SLAT thì trình cài đặt Hyper-V sẽ báo lỗi ngay lập tức."
          },
          {
            "q": "Ví dụ nào sau đây là **Type-2 Hypervisor (Hosted)** phổ biến trên máy tính cá nhân?",
            "opts": [
              "Oracle VirtualBox và VMware Workstation",
              "Microsoft Hyper-V Server",
              "VMware ESXi",
              "Proxmox VE (KVM)"
            ],
            "ans": 0,
            "exp": "Type-2 chạy bên trên hệ điều hành chủ như Windows 11 hoặc macOS."
          },
          {
            "q": "Tính năng **Dynamic Memory** trong Hyper-V giúp tối ưu tài nguyên nào?",
            "opts": [
              "Tự động co giãn dung lượng **RAM** cấp cho máy ảo trong khoảng `Minimum – Maximum` tùy theo tải thực tế của ứng dụng bên trong",
              "Tự động tăng số nhân CPU vật lý",
              "Tự động tăng tốc độ Internet",
              "Tự động mua thêm SSD"
            ],
            "ans": 0,
            "exp": "Hữu ích cho nhiều máy ảo có mức tải thay đổi theo khung giờ."
          },
          {
            "q": "Tính năng **Live Migration** trong Hyper-V cho phép quản trị viên thực hiện thao tác ấn tượng nào?",
            "opts": [
              "Di chuyển một máy ảo **đang chạy** từ Host vật lý A sang Host vật lý B gần như **không gián đoạn dịch vụ (zero downtime)** để bảo trì phần cứng Host A!",
              "Xóa máy ảo từ xa",
              "Cài Windows 11 không cần file ISO",
              "Tắt toàn bộ mạng LAN"
            ],
            "ans": 0,
            "exp": "Live Migration là nền tảng của bảo trì phần cứng không gián đoạn."
          },
          {
            "q": "Tại sao KHÔNG nên cài đặt thêm nhiều Role ứng dụng khác (như AD DS, IIS, File Server) chạy trực tiếp lên hệ điều hành **Hyper-V Host**?",
            "opts": [
              "Giữ Host tối giản chuyên trách ảo hóa để tối đa bảo mật, giảm bề mặt tấn công, tránh xung đột tài nguyên và không làm gián đoạn mọi Guest VM khi phải vá lỗi Host!",
              "Vì Windows cấm cài thêm Role",
              "Vì Host không có ổ cứng",
              "Vì Guest VM sẽ tự đổi tên"
            ],
            "ans": 0,
            "exp": "Microsoft khuyến nghị chạy các vai trò AD/File/Web bên trong từng Guest VM riêng, giữ Host thật \"sạch\" (lý tưởng là Server Core!)."
          },
          {
            "q": "Lệnh PowerShell nào liệt kê tất cả các máy ảo hiện có trên máy chủ Hyper-V kèm trạng thái `Running / Off`?",
            "opts": [
              "`Get-VM`",
              "`Get-ADComputer`",
              "`Get-Service VM`",
              "`Show-HyperV`"
            ],
            "ans": 0,
            "exp": "Module `Hyper-V` cung cấp trọn bộ cmdlet `Get/New/Start/Stop/Checkpoint-VM`."
          },
          {
            "q": "Tính năng mới nào trên **Hyper-V Windows Server 2025** giúp chia sẻ một card đồ họa vật lý (GPU) cho nhiều máy ảo dùng đồng thời?",
            "opts": [
              "**GPU Partitioning (GPU-P)**",
              "SMBv1",
              "FAT32 GPU",
              "Dynamic DNS"
            ],
            "ans": 0,
            "exp": "GPU-P mở ra khả năng chạy đồ họa/AI trên nhiều máy ảo Windows Server 2025 hiệu quả hơn hẳn."
          }
        ],
        "summary": "Ảo hóa với Hyper-V Type-1 tối ưu hóa đầu tư phần cứng, cô lập hoàn hảo từng dịch vụ và tạo nền tảng cho tính sẵn sàng cao và khôi phục thảm họa siêu tốc."
      },
      {
        "id": 54,
        "title": "Bài 54. Cài đặt và cấu hình Hyper-V",
        "simId": "ws-sim-hyperv",
        "labModule": "hyperv",
        "objectives": [
          "Kiểm tra tính tương thích phần cứng (`systeminfo` — 4 mục Hyper-V Requirements) và cài đặt vai trò **Hyper-V** bằng Server Manager hoặc PowerShell.",
          "Cấu hình chuẩn đường dẫn lưu trữ mặc định của Hyper-V (**Virtual Hard Disks** và **Virtual Machine Configuration Files**) tách khỏi ổ hệ điều hành `C:`.",
          "Hiểu các thiết lập quan trọng của Hyper-V Host: **Enhanced Session Mode**, **NUMA Spanning** và tách biệt card mạng quản trị Host vs card mạng cho VM."
        ],
        "coreTheory": [
          "Trước khi cài đặt vai trò Hyper-V, chạy lệnh `systeminfo` kiểm tra 4 dòng cuối mục **Hyper-V Requirements** (VM Monitor Mode Extensions, Virtualization Enabled In Firmware, Second Level Address Translation, Data Execution Prevention Available) đều phải báo **`Yes`**! Sau đó chạy `Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart` (máy chủ sẽ tự khởi động lại 1–2 lần để kích hoạt lớp Type-1 Hypervisor).",
          "Ngay sau khi mở **Hyper-V Manager (`virtmgmt.msc`)**, cấu hình đầu tiên bắt buộc trong **Hyper-V Settings** là đổi 2 đường dẫn mặc định khỏi ổ `C:` sang ổ lưu trữ tốc độ cao chuyên dụng (ví dụ ổ **ReFS** `E:\\HyperV\\VHDs` và `E:\\HyperV\\VMs`) để tránh tệp đĩa ảo hàng trăm GB làm đầy ổ hệ điều hành `C:`!",
          "Mẹo hạ tầng thực chiến: Nếu máy chủ vật lý có từ 2 card mạng trở lên, hãy tách riêng **1 card mạng dành riêng cho Quản trị Host** (không tạo External Switch chia sẻ cho VM) và **card mạng còn lại gán cho External Virtual Switch** của các máy ảo — đảm bảo lưu lượng lớn của máy ảo không bao giờ làm đứt kết nối quản trị của Host!"
        ],
        "versionDiff": "Trên Windows Server 2022/2025, Microsoft sử dụng **SET (Switch Embedded Teaming)** thay thế hoàn toàn công cụ LBFO Teaming cũ để gộp nhiều card mạng tốc độ cao cho Hyper-V Virtual Switch.",
        "glossary": [
          {
            "en": "Hyper-V Settings",
            "vi": "Cấu hình chung của máy chủ Host (đường dẫn VHDX, VM, Live Migration, Enhanced Session)"
          },
          {
            "en": "Enhanced Session Mode",
            "vi": "Chế độ kết nối bảng điều khiển VM hỗ trợ sao chép clipboard, chỉnh độ phân giải và chia sẻ tài nguyên qua VMBus"
          },
          {
            "en": "SET (Switch Embedded Teaming)",
            "vi": "Công nghệ gộp nhiều card mạng vật lý trực tiếp vào Hyper-V Virtual Switch để dự phòng và tăng băng thông"
          },
          {
            "en": "virtmgmt.msc",
            "vi": "Lệnh mở nhanh giao diện quản trị Hyper-V Manager"
          }
        ],
        "diagram": {
          "title": "Cấu hình chuẩn hóa máy chủ Hyper-V Host sau khi cài Role",
          "nodes": [
            "1. Kiểm tra 4 mục Hyper-V Requirements = Yes",
            "2. Install-WindowsFeature Hyper-V -Restart",
            "3. Đổi đường dẫn VHDX & VM sang ổ E:\\HyperV (ReFS)",
            "4. Tách card mạng Host Management vs VM Switch (SET)",
            "5. Bật Enhanced Session Mode & Sẵn sàng tạo VM!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Hyper-V Manager → Cài đặt Role & Tạo Virtual Switch",
          "desc": "Cài Role Hyper-V qua Server Manager/PowerShell và kiểm tra cấu hình Host trong Hyper-V Manager."
        },
        "steps": [
          "Mở PowerShell Lab kiểm tra trạng thái Role `Hyper-V` bằng `Get-WindowsFeature Hyper-V` và dịch vụ quản lý `Get-Service vmms`.",
          "Mở thẻ **Hyper-V** trong Windows Server Lab để xem thông số tài nguyên Host và các Virtual Switch đã tạo.",
          "Ghi nhớ quy tắc tách đường dẫn lưu đĩa ảo sang phân vùng ReFS riêng tách khỏi ổ `C:`."
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart; Set-VMHost -VirtualHardDiskPath \"E:\\HyperV\\VHDs\" -VirtualMachinePath \"E:\\HyperV\\VMs\"",
          "desc": "Cài đặt Hyper-V kèm công cụ quản trị và đổi đường dẫn lưu trữ mặc định của Host sang ổ E:."
        },
        "realExample": "Máy chủ vật lý có 2 ổ SSD 480 GB RAID 1 (`C:` cho Windows Server Host) và 4 ổ SSD 2 TB RAID 10 (`E:` ReFS cho Hyper-V): bằng lệnh `Set-VMHost`, mọi máy ảo mới tạo tự động nằm gọn trên ổ `E:` tốc độ cao mà không bao giờ đe dọa ổ `C:`!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Kiểm tra trạng thái Role `Hyper-V` và dịch vụ `vmms` trên PowerShell Lab."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao Microsoft thay thế công cụ NIC Teaming cũ (LBFO) bằng **Switch Embedded Teaming (SET)** khi cấu hình mạng cho Hyper-V trên Windows Server 2022/2025."
        },
        "commonErrors": [
          {
            "err": "Để nguyên đường dẫn lưu VHDX mặc định ở `C:\\Users\\Public\\Documents\\Hyper-V\\Virtual Hard Disks` làm ổ `C:` hết dung lượng chỉ sau khi tạo 2 máy ảo!",
            "fix": "Luôn đổi ngay `VirtualHardDiskPath` và `VirtualMachinePath` sang ổ dữ liệu riêng bằng `Set-VMHost`."
          },
          {
            "err": "Chỉ có 1 card mạng trên máy Host nhưng lại bỏ tích ô *\"Allow management operating system to share this network adapter\"* khi tạo External Switch → tự cắt đứt hoàn toàn kết nối mạng quản trị từ xa của Host!",
            "fix": "Nếu chỉ có 1 NIC vật lý, BẮT BUỘC giữ tích chọn chia sẻ cho hệ điều hành quản trị Host!"
          }
        ],
        "securityNotes": "Nếu cài Hyper-V lên máy chủ Server Core (khuyến nghị của Microsoft), dùng Windows Admin Center hoặc Hyper-V Manager từ máy trạm quản trị Windows 11 để điều khiển từ xa an toàn.",
        "quiz": [
          {
            "q": "Lệnh dòng lệnh nào kiểm tra nhanh xem CPU và BIOS máy chủ có thỏa mãn đủ 4 yêu cầu ảo hóa phần cứng của Hyper-V không?",
            "opts": [
              "`systeminfo` (xem mục `Hyper-V Requirements` ở cuối)",
              "`ipconfig /all`",
              "`nslookup`",
              "`gpresult /r`"
            ],
            "ans": 0,
            "exp": "Cả 4 dòng trong mục Hyper-V Requirements phải là `Yes`."
          },
          {
            "q": "Tên dịch vụ Windows cốt lõi quản lý các máy ảo Hyper-V là gì?",
            "opts": [
              "`vmms` (Hyper-V Virtual Machine Management)",
              "`W3SVC`",
              "`NTDS`",
              "`Spooler`"
            ],
            "ans": 0,
            "exp": "Nếu dịch vụ `vmms` bị dừng, Hyper-V Manager không thể kết nối quản lý VM (dù các VM đang chạy vẫn tiếp tục chạy dưới Hypervisor!)."
          },
          {
            "q": "Vì sao ngay sau khi cài đặt Hyper-V, việc đầu tiên quản trị viên nên làm là đổi đường dẫn lưu mặc định `VirtualHardDiskPath` sang ổ dữ liệu riêng (như `E:\\HyperV\\VHDs`)?",
            "opts": [
              "Tránh các tệp đĩa ảo `.vhdx` dung lượng lớn làm đầy ổ hệ điều hành `C:` và tận dụng tốc độ ổ RAID/ReFS chuyên dụng",
              "Vì Hyper-V cấm lưu tệp trên ổ `C:`",
              "Để giảm số nhân CPU",
              "Để tắt Firewall"
            ],
            "ans": 0,
            "exp": "Lệnh PowerShell: `Set-VMHost -VirtualHardDiskPath ...`."
          },
          {
            "q": "Nếu máy chủ Hyper-V vật lý chỉ có DUY NHẤT 1 card mạng mà bạn tạo External Virtual Switch nhưng **bỏ tích** *\"Allow management operating system to share this network adapter\"*, chuyện gì xảy ra?",
            "opts": [
              "Hệ điều hành Host mất hoàn toàn kết nối mạng (không thể RDP hay quản trị từ xa vào Host được nữa!)",
              "Host có mạng nhanh gấp đôi",
              "Tự động sinh ra card mạng thứ 2",
              "Các máy ảo bị xóa"
            ],
            "ans": 0,
            "exp": "Chỉ bỏ tích tùy chọn đó khi Host có ít nhất 1 card mạng quản trị riêng khác!"
          },
          {
            "q": "Công nghệ gộp card mạng dự phòng hiện đại thay thế cho LBFO Teaming cũ trên Hyper-V Windows Server 2022/2025 là gì?",
            "opts": [
              "**SET (Switch Embedded Teaming)**",
              "SMBv1",
              "APIPA",
              "NetBIOS"
            ],
            "ans": 0,
            "exp": "SET tích hợp trực tiếp vào tầng Virtual Switch, hỗ trợ RDMA và VMQ tối ưu."
          },
          {
            "q": "Lệnh mở nhanh giao diện **Hyper-V Manager** từ hộp thoại Run (`Win + R`) là gì?",
            "opts": [
              "`virtmgmt.msc`",
              "`inetmgr`",
              "`dsa.msc`",
              "`diskmgmt.msc`"
            ],
            "ans": 0,
            "exp": "`virtmgmt.msc` mở ngay Hyper-V Manager."
          },
          {
            "q": "Chế độ **Enhanced Session Mode** trên Hyper-V mang lại tiện ích gì khi mở màn hình máy ảo Guest?",
            "opts": [
              "Hỗ trợ sao chép Clipboard 2 chiều, tự co giãn độ phân giải màn hình và chia sẻ ổ đĩa/máy in cục bộ qua VMBus giống RDP mà không cần mạng VM!",
              "Tăng tốc độ ổ cứng gấp 10 lần",
              "Tự động kích hoạt bản quyền Windows",
              "Xóa mật khẩu máy ảo"
            ],
            "ans": 0,
            "exp": "Rất tiện lợi khi cần sao chép lệnh hoặc tệp cấu hình vào máy ảo chưa có mạng."
          },
          {
            "q": "Lệnh PowerShell cài đặt Hyper-V kèm công cụ quản trị và tự khởi động lại máy chủ là gì?",
            "opts": [
              "`Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart`",
              "`New-HyperVHost`",
              "`Start-VMHost`",
              "`Enable-VirtualBox`"
            ],
            "ans": 0,
            "exp": "Quá trình cài Hyper-V luôn yêu cầu khởi động lại."
          },
          {
            "q": "Nếu dịch vụ `vmms` trên máy chủ Hyper-V bất ngờ cần khởi động lại (`Restart-Service vmms`), các máy ảo Guest đang ở trạng thái `Running` có bị tắt nguồn theo không?",
            "opts": [
              "**Không!** Các máy ảo đang chạy vẫn tiếp tục vận hành bình thường bên dưới Hypervisor; `Restart-Service vmms` chỉ khởi động lại dịch vụ quản trị!",
              "Tất cả máy ảo bị tắt nguồn ngay lập tức",
              "Tất cả ổ đĩa ảo bị xóa",
              "Máy Host bị màn hình xanh"
            ],
            "ans": 0,
            "exp": "Đây là đặc tính kiến trúc tuyệt vời giúp gỡ lỗi quản trị Hyper-V mà không làm sập máy ảo."
          },
          {
            "q": "Hệ thống tệp nào được khuyến nghị nhất cho phân vùng chuyên chứa tệp đĩa ảo `.vhdx` của Hyper-V trên Windows Server 2022/2025?",
            "opts": [
              "**ReFS** (nhờ tính năng Block Cloning và Integrity Streams)",
              "FAT32",
              "exFAT",
              "CDFS"
            ],
            "ans": 0,
            "exp": "ReFS giúp tạo/gộp Checkpoint và sao chép VHDX nhanh hơn gấp nhiều lần NTFS."
          }
        ],
        "summary": "Cấu hình Host Hyper-V bài bản ngay từ đầu (đủ VT-x/SLAT, tách đường dẫn lưu trữ ReFS, tách mạng quản trị Host và SET) giúp toàn bộ hệ thống máy ảo chạy bền bỉ lâu dài."
      },
      {
        "id": 55,
        "title": "Bài 55. Tạo máy ảo và Virtual Switch",
        "simId": "ws-sim-hyperv",
        "labModule": "hyperv",
        "objectives": [
          "Phân biệt rõ **Generation 1 (BIOS cũ)** và **Generation 2 (UEFI, Secure Boot, vTPM, SCSI boot — CHUẨN KHUYẾN NGHỊ cho Windows Server 2019/2022/2025 & Windows 11!)**.",
          "Phân biệt chính xác 3 loại **Hyper-V Virtual Switch**: **External** (nối ra mạng vật lý LAN/Internet), **Internal** (VM ↔ VM ↔ Host) và **Private** (chỉ VM ↔ VM cô lập hoàn toàn!).",
          "Tạo máy ảo mới, gắn Virtual Switch và vận hành Start/Pause/Stop bằng cả Hyper-V Manager và PowerShell (`New-VM`, `Start-VM`, `Stop-VM`)."
        ],
        "coreTheory": [
          "Khi tạo một máy ảo mới (**New Virtual Machine**), quyết định quan trọng đầu tiên (không thể đổi lại sau khi tạo!) là chọn thế hệ máy ảo:\n• **Generation 1**: giả lập BIOS cũ, IDE controller, hỗ trợ hệ điều hành 32-bit cổ xưa.\n• **Generation 2 (BẮT BUỘC cho Windows 11 và KHUYẾN NGHỊ cho Windows Server 2019/2022/2025)**: khởi động bằng **UEFI + Secure Boot**, hỗ trợ **vTPM** (điều kiện cài Windows 11 & BitLocker!), khởi động từ bộ điều khiển SCSI siêu nhanh, hỗ trợ gắn/mở rộng đĩa nóng (**Online VHDX Resize**) và hỗ trợ mạng PXE IPv6!",
          "Để máy ảo giao tiếp mạng, Hyper-V cung cấp đúng **3 loại Virtual Switch** cực kỳ rõ ràng:\n1. **External Virtual Switch**: nối trực tiếp vào card mạng vật lý (NIC) của Host → máy ảo giao tiếp được với **nhau, với Host, với mạng LAN thật và ra Internet** (dùng cho máy chủ sản xuất `DC01`, `FILE01`, `WEB01`!).\n2. **Internal Virtual Switch**: KHÔNG gắn NIC vật lý → các máy ảo giao tiếp được với **nhau và với chính Host** (dùng cho phòng Lab cô lập cần chia sẻ tệp từ Host).\n3. **Private Virtual Switch**: cô lập tuyệt đối → **CHỈ các máy ảo nối chung Private Switch mới thấy nhau**, thậm chí Host cũng không thấy (lý tưởng cho mạng phân tích mã độc hoặc cụm Cluster Heartbeat cô lập!).",
          "Mỗi máy ảo có thể gắn nhiều card mạng ảo khác nhau và gán thẻ **VLAN ID** trực tiếp trong cài đặt Network Adapter của Hyper-V!"
        ],
        "versionDiff": "Trên Windows Server 2022/2025, cài đặt máy ảo **Windows 11** BẮT BUỘC phải chọn **Generation 2** và tích bật **Enable Trusted Platform Module (vTPM)** trong mục Security của VM!",
        "glossary": [
          {
            "en": "Generation 2 VM",
            "vi": "Máy ảo Hyper-V thế hệ mới hỗ trợ UEFI, Secure Boot, vTPM và khởi động SCSI siêu nhanh"
          },
          {
            "en": "External Virtual Switch",
            "vi": "Switch ảo gắn card mạng vật lý cho phép VM ra mạng LAN và Internet"
          },
          {
            "en": "Internal / Private Switch",
            "vi": "Switch ảo nội bộ (VM ↔ Host) vs Switch ảo riêng tư cô lập hoàn toàn (chỉ VM ↔ VM)"
          },
          {
            "en": "vTPM",
            "vi": "Chip bảo mật TPM 2.0 ảo hóa bắt buộc để cài Windows 11 và mã hóa BitLocker trong VM"
          }
        ],
        "diagram": {
          "title": "So sánh phạm vi kết nối của 3 loại Hyper-V Virtual Switch",
          "nodes": [
            "External Switch: VM ↔ VM ↔ Host ↔ LAN/Internet (Gắn NIC vật lý)",
            "Internal Switch: VM ↔ VM ↔ Host (Cô lập khỏi LAN ngoài)",
            "Private Switch: CHỈ VM ↔ VM (Cô lập cả Host!)",
            "Generation 2 VM: UEFI + Secure Boot + vTPM + SCSI"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Hyper-V Manager → Tạo VM & Virtual Switch",
          "desc": "Tạo Virtual Switch (External/Internal/Private), tạo máy ảo mới chọn vCPU/RAM/VHDX, gắn mạng và bật/tắt máy ảo đồng bộ với PowerShell Lab!"
        },
        "steps": [
          "Mở thẻ **Hyper-V** trong Windows Server Lab, tạo một **External Virtual Switch** tên `vSwitch-LAN` và một **Private Switch** tên `vSwitch-Lab`.",
          "Bấm **+ Tạo máy ảo mới** `APP01` (2 vCPU, 4 GB RAM, 80 GB VHDX, gắn `vSwitch-LAN`) rồi bấm **Start**.",
          "Chuyển sang **PowerShell Lab** chạy `Get-VM`, `Stop-VM -Name \"APP01\"` và `Start-VM -Name \"APP01\"` để kiểm chứng đồng bộ 2 chiều!"
        ],
        "powershell": {
          "cmd": "New-VM -Name \"APP01\" -MemoryStartupBytes 4GB -Generation 2 -SwitchName \"vSwitch-LAN\" -NewVHDPath \"E:\\HyperV\\VHDs\\APP01.vhdx\" -NewVHDSizeBytes 80GB; Start-VM -Name \"APP01\"",
          "desc": "Tạo hoàn chỉnh một máy ảo Generation 2 kèm đĩa ảo VHDX 80 GB gắn vào `vSwitch-LAN` và khởi động ngay!"
        },
        "realExample": "Giáo viên muốn dựng phòng Lab thử nghiệm DHCP/AD mà KHÔNG được phép phát gói DHCP tràn ra làm hỏng mạng thật của trường → chỉ cần tạo một **Private Virtual Switch** cho 2 máy ảo `DC-Lab` và `Win11-Lab` giao tiếp an toàn 100% bên trong!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (PowerShell Lab hoặc Hyper-V Manager), tạo máy ảo mới `WEB02` (2 vCPU, 4 GB RAM) gắn vào Virtual Switch mạng LAN và khởi động lên trạng thái `Running`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab xử lý tình huống **\"Máy ảo Hyper-V không kết nối được mạng LAN\"** (phát hiện máy ảo đang gắn nhầm Private Switch / chưa gắn Switch và sửa lại đúng External Switch)."
        },
        "commonErrors": [
          {
            "err": "Chọn nhầm **Generation 1** khi cài Windows 11 hoặc Windows Server mới dẫn đến không có Secure Boot và vTPM (Windows 11 báo *\"This PC can't run Windows 11\"*!).",
            "fix": "Luôn chọn **Generation 2** và bật **Enable Trusted Platform Module** cho Windows 11 và Windows Server 2019/2022/2025!"
          },
          {
            "err": "Gắn máy ảo thực hành DHCP mới lên **External Switch** nối thẳng ra mạng LAN công ty gây ra sự cố Rogue DHCP Server làm sập mạng cả tòa nhà!",
            "fix": "Phòng Lab thực hành DHCP/AD thử nghiệm BẮT BUỘC dùng **Private** hoặc **Internal Virtual Switch** cô lập!"
          }
        ],
        "securityNotes": "Trong môi trường nhiều máy ảo chia sẻ cùng một External Switch, bật tính năng bảo vệ **DHCP Guard** và **Router Guard** trong cài đặt nâng cao card mạng ảo của VM để ngăn máy ảo giả mạo DHCP hoặc Router trong mạng!",
        "quiz": [
          {
            "q": "Loại **Hyper-V Virtual Switch** nào cho phép máy ảo giao tiếp trực tiếp với nhau, với Host, với mạng LAN vật lý và ra ngoài Internet?",
            "opts": [
              "**External Virtual Switch**",
              "Internal Virtual Switch",
              "Private Virtual Switch",
              "Loopback Switch"
            ],
            "ans": 0,
            "exp": "External Switch liên kết trực tiếp với card mạng vật lý (NIC) của Host."
          },
          {
            "q": "Loại Virtual Switch nào cô lập hoàn toàn sao cho **CHỈ các máy ảo nối chung vào đó mới nhìn thấy nhau** (ngay cả máy Host cũng không giao tiếp qua Switch đó)?",
            "opts": [
              "**Private Virtual Switch**",
              "External Virtual Switch",
              "Internal Virtual Switch",
              "Bridge Switch"
            ],
            "ans": 0,
            "exp": "Private Switch là lựa chọn an toàn tuyệt đối cho mạng thử nghiệm DHCP/AD hoặc mạng phân tích mã độc cô lập."
          },
          {
            "q": "Khi tạo máy ảo cài đặt **Windows 11** trên Hyper-V Windows Server 2022/2025, hai thiết lập nào là BẮT BUỘC?",
            "opts": [
              "Chọn **Generation 2** (UEFI/Secure Boot) và tích bật **vTPM (Enable Trusted Platform Module)**",
              "Chọn Generation 1 và tắt Secure Boot",
              "Chỉ cấp 512 MB RAM",
              "Dùng ổ đĩa FAT32"
            ],
            "ans": 0,
            "exp": "Windows 11 yêu cầu bắt buộc UEFI Secure Boot và TPM 2.0."
          },
          {
            "q": "Có thể chuyển đổi một máy ảo đã tạo ở **Generation 1** lên **Generation 2** chỉ bằng 1 nút bấm trong Settings không?",
            "opts": [
              "Không! Thế hệ máy ảo (Gen 1 vs Gen 2) chỉ được chọn lúc tạo mới và không thể chuyển đổi trực tiếp trong Settings",
              "Có, bấm 1 nút là đổi ngay",
              "Tự động nâng cấp sau 7 ngày",
              "Chỉ cần đổi tên máy ảo"
            ],
            "ans": 0,
            "exp": "Vì vậy luôn chọn đúng **Generation 2** ngay từ đầu cho các hệ điều hành 64-bit hiện đại."
          },
          {
            "q": "Sự khác nhau giữa **Internal Virtual Switch** và **Private Virtual Switch** là gì?",
            "opts": [
              "Internal Switch cho phép máy ảo giao tiếp với nhau VÀ với **máy chủ Host**; Private Switch CHỈ cho phép các máy ảo giao tiếp với nhau (tách biệt cả Host)",
              "Internal Switch nối ra Internet còn Private thì không",
              "Hai loại giống hệt nhau",
              "Private Switch chạy nhanh gấp 10 lần"
            ],
            "ans": 0,
            "exp": "Internal rất tiện khi cần tạo NAT Switch cho VM ra Internet qua Host."
          },
          {
            "q": "Để ngăn một máy ảo của sinh viên thực hành vô tình bật dịch vụ DHCP gây phá rối mạng LAN thật khi nối trên External Switch, tính năng bảo vệ nào của Hyper-V Network Adapter giúp chặn ngay?",
            "opts": [
              "**Enable DHCP Guard**",
              "Enable MAC Spoofing",
              "Disable VLAN",
              "Enable RAID 0"
            ],
            "ans": 0,
            "exp": "DHCP Guard chặn toàn bộ gói DHCP Offer/ACK phát ra từ máy ảo đó."
          },
          {
            "q": "Lệnh PowerShell chuẩn dùng để khởi động và tắt an toàn (Shut down hệ điều hành Guest) một máy ảo tên `FILE01` lần lượt là gì?",
            "opts": [
              "`Start-VM -Name \"FILE01\"` và `Stop-VM -Name \"FILE01\"`",
              "`Run-VM` và `Kill-VM`",
              "`Open-VM` và `Delete-VM`",
              "`Boot-HyperV` và `End-HyperV`"
            ],
            "ans": 0,
            "exp": "`Stop-VM` mặc định gửi lệnh Shutdown êm ái tới Guest OS (chỉ khi thêm `-TurnOff` mới cắt nguồn đột ngột)."
          },
          {
            "q": "Một máy ảo Hyper-V có thể gắn đồng thời bao nhiêu card mạng ảo (ví dụ 1 nối LAN nội bộ, 1 nối mạng DMZ)?",
            "opts": [
              "Có thể gắn nhiều card mạng ảo (tối đa 8 synthetic NIC trên mỗi VM), mỗi card nối vào một Virtual Switch và VLAN ID khác nhau!",
              "Tối đa duy nhất 1 card mạng",
              "Không thể gắn card mạng",
              "Bắt buộc phải có 4 card mạng"
            ],
            "ans": 0,
            "exp": "Nhờ vậy 1 máy ảo có thể đóng vai trò Router/Firewall nối giữa nhiều phân mạng ảo!"
          },
          {
            "q": "Khi một máy ảo mới tạo xong hiển thị lỗi không kết nối được mạng nội bộ dù Windows bên trong đã đặt đúng IP, nguyên nhân phổ biến trên Hyper-V là gì?",
            "opts": [
              "Card mạng ảo của VM đang để `Not connected`, gắn nhầm sang `Private Switch`, hoặc gán sai `VLAN ID`!",
              "Sai hình nền máy ảo",
              "Thiếu ứng dụng Paint",
              "Ổ đĩa định dạng NTFS"
            ],
            "ans": 0,
            "exp": "Luôn kiểm tra phần Network Adapter của VM trong Hyper-V Settings."
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo một máy ảo mới trên Hyper-V?",
            "opts": [
              "`New-VM`",
              "`Add-ADComputer`",
              "`Create-VirtualPC`",
              "`Install-VM`"
            ],
            "ans": 0,
            "exp": "Kết hợp tham số `-Name`, `-Generation 2`, `-MemoryStartupBytes`, `-SwitchName` và `-NewVHDPath`."
          }
        ],
        "summary": "Chọn Generation 2 (UEFI + vTPM) cho hệ điều hành hiện đại và chọn đúng 1 trong 3 loại Virtual Switch (External/Internal/Private) giúp kiểm soát hoàn toàn kiến trúc mạng ảo hóa."
      },
      {
        "id": 56,
        "title": "Bài 56. Checkpoint, Virtual Hard Disk và quản lý máy ảo",
        "simId": "ws-sim-hyperv",
        "labModule": "hyperv",
        "objectives": [
          "Phân biệt định dạng đĩa ảo **VHDX** (chuẩn hiện đại lên tới 64 TB, chống mất điện, mở rộng trực tuyến) vs **VHD** cũ (giới hạn 2 TB) và 3 kiểu cấp phát đĩa (**Fixed**, **Dynamically Expanding**, **Differencing**).",
          "Phân biệt **Standard Checkpoint** và **Production Checkpoint** (sử dụng VSS bên trong máy ảo — được Microsoft hỗ trợ chính thức cho môi trường thực tế!).",
          "Khắc ghi nguyên tắc vàng: **Checkpoint KHÔNG PHẢI LÀ BACKUP** và cảnh báo nghiêm trọng khi tạo/khôi phục Checkpoint trên **Domain Controller** hoặc giữ Checkpoint quá lâu!"
        ],
        "coreTheory": [
          "**Virtual Hard Disk (`.vhdx`)** là tệp đóng vai trò ổ cứng cho máy ảo Hyper-V. Luôn chọn định dạng **`.vhdx`** (hỗ trợ tối đa **64 TB**, có nhật ký chống hỏng khi mất điện đột ngột và cho phép mở rộng dung lượng khi máy ảo đang chạy!) thay cho `.vhd` cũ (giới hạn 2 TB). Ba kiểu đĩa ảo:\n• **Fixed Size**: chiếm trọn dung lượng ngay khi tạo — hiệu năng cao nhất, ít phân mảnh (khuyến nghị cho máy chủ sản xuất & CSDL!).\n• **Dynamically Expanding**: khởi đầu rất nhỏ (~4 MB) và phình to dần theo dữ liệu thực ghi — cực tiết kiệm cho phòng Lab.\n• **Differencing**: lưu riêng phần thay đổi dựa trên một đĩa cha chỉ đọc (Parent VHDX) — cực nhanh để nhân bản 20 máy Lab từ 1 bản mẫu chuẩn!",
          "**Checkpoint** (tên cũ là Snapshot) chụp lại trạng thái máy ảo tại một thời điểm (tạo ra tệp khác biệt `.avhdx`) để quay lui nhanh trước khi cài bản vá hoặc nâng cấp phần mềm:\n• **Standard Checkpoint**: chụp cả trạng thái bộ nhớ RAM đang chạy (phù hợp cho Lab).\n• **Production Checkpoint (Mặc định từ Server 2016/2019/2022/2025)**: dùng cơ chế **VSS** bên trong máy ảo để chụp trạng thái đồng nhất dữ liệu sạch sẽ như một bản sao lưu (KHÔNG lưu trạng thái RAM cũ dễ gây lệch thời gian/lỗi ứng dụng!).",
          "**2 CẢNH BÁO SỐNG CÒN**: (1) **Checkpoint KHÔNG THAY THẾ Backup** vì tệp `.avhdx` nằm chung ổ đĩa với `.vhdx` gốc — hỏng ổ là mất cả hai, và để chuỗi `.avhdx` kéo dài nhiều tháng sẽ làm phình đầy ổ đĩa và giảm mạnh tốc độ I/O!; (2) Luôn **xóa (Delete/Merge) Checkpoint** ngay sau khi kiểm thử bản vá thành công (trong vòng 24–72 giờ)!"
        ],
        "versionDiff": "Trên Windows Server 2019/2022/2025, **Production Checkpoint** là mặc định an toàn, kết hợp với **VM-GenerationID** giúp ngăn chặn lỗi USN Rollback khi khôi phục Domain Controller từ bản sao lưu/Production Checkpoint (tuy nhiên Microsoft vẫn khuyến nghị sao lưu AD bằng Windows Server Backup chuẩn!).",
        "glossary": [
          {
            "en": "VHDX (Virtual Hard Disk v2)",
            "vi": "Định dạng đĩa ảo chuẩn của Hyper-V hỗ trợ tới 64 TB, chống hỏng khi mất điện"
          },
          {
            "en": "Fixed vs Dynamic VHDX",
            "vi": "Đĩa ảo cấp cứng toàn bộ (nhanh, cho Production) vs phình dần theo dữ liệu (tiết kiệm, cho Lab)"
          },
          {
            "en": "Production Checkpoint",
            "vi": "Điểm chụp trạng thái máy ảo dùng VSS đồng nhất dữ liệu, thay thế Standard Checkpoint cho hệ thống thật"
          },
          {
            "en": ".avhdx (Differencing File)",
            "vi": "Tệp lưu riêng dữ liệu thay đổi phát sinh sau khi tạo Checkpoint"
          }
        ],
        "diagram": {
          "title": "Cơ chế hoạt động của Đĩa ảo VHDX & Checkpoint (.avhdx)",
          "nodes": [
            "Đĩa gốc: FILE01.vhdx (Chỉ đọc khi có Checkpoint)",
            "Tạo Checkpoint (Trước khi nâng cấp)",
            "Ghi dữ liệu mới vào tệp con: FILE01_xxx.avhdx",
            "Nâng cấp lỗi → Apply Checkpoint (Quay về tức thì!)",
            "Nâng cấp thành công → Delete Checkpoint (Tự gộp Merge vào .vhdx!)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Hyper-V Manager → Tạo & Khôi phục Checkpoint",
          "desc": "Tạo Checkpoint trước khi thay đổi, thử gây lỗi rồi khôi phục lại trạng thái sạch chỉ bằng 1 cú nhấp chuột!"
        },
        "steps": [
          "Mở thẻ **Hyper-V** trong Windows Server Lab, chọn máy ảo `WEB01` và bấm **+ Tạo Checkpoint** đặt tên `\"Truoc-Cap-Nhat-IIS\"`.",
          "Thử thay đổi cấu hình (hoặc tắt máy ảo), sau đó bấm **Khôi phục (Apply Checkpoint)** để quay về nguyên vẹn trạng thái ban đầu.",
          "Ghi nhớ quy tắc xóa (Merge) Checkpoint sau khi kiểm thử xong để giải phóng tệp `.avhdx`."
        ],
        "powershell": {
          "cmd": "Checkpoint-VM -Name \"WEB01\" -SnapshotName \"Pre-Patch-2026\"; Get-VMSnapshot -VMName \"WEB01\"; Remove-VMSnapshot -VMName \"WEB01\" -Name \"Pre-Patch-2026\"",
          "desc": "Tạo Checkpoint trước khi vá lỗi, kiểm tra danh sách Checkpoint và xóa (tự gộp) sau khi đã kiểm thử thành công."
        },
        "realExample": "Trước khi nâng cấp phiên bản lớn phần mềm quản lý thư viện trên `WEB01`, quản trị viên tạo 1 **Production Checkpoint** trong 5 giây → nâng cấp thành công, theo dõi ổn định 48 giờ rồi xóa Checkpoint để Hyper-V tự động gộp `.avhdx` lại vào `.vhdx` sạch sẽ!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (Hyper-V), tạo một Checkpoint cho máy ảo `DC01` hoặc `WEB01`, kiểm tra danh sách Checkpoint rồi thực hiện khôi phục (Restore)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Phân tích vì sao giữ 10 tầng Checkpoint nối tiếp nhau trong suốt 6 tháng trên một máy chủ File Server lại cực kỳ nguy hiểm về hiệu năng và dung lượng lưu trữ."
        },
        "commonErrors": [
          {
            "err": "Dùng Checkpoint thay cho giải pháp Backup dài hạn và tích tụ hàng chục tệp `.avhdx` khiến ổ cứng Host đầy cứng 100% làm dừng toàn bộ mọi máy ảo!",
            "fix": "Checkpoint chỉ là \"lưới an toàn ngắn hạn\" (24–72 giờ) trước khi cập nhật/thử nghiệm; sao lưu dài hạn phải dùng hệ thống Backup độc lập 3-2-1!"
          },
          {
            "err": "Xóa tay trực tiếp tệp `.avhdx` trong File Explorer thay vì bấm Delete Checkpoint trong Hyper-V Manager → làm hỏng hoàn toàn chuỗi đĩa ảo mất sạch dữ liệu!",
            "fix": "TUYỆT ĐỐI KHÔNG tự tay xóa tệp `.avhdx` bằng File Explorer; phải dùng nút **Delete Checkpoint** (hoặc `Remove-VMSnapshot`) để Hyper-V thực hiện gộp dữ liệu (Merge) an toàn!"
          }
        ],
        "securityNotes": "Khi xuất (**Export-VM**) hoặc sao lưu tệp `.vhdx` của máy ảo chứa dữ liệu nhạy cảm, cần bảo vệ tệp đó ngang cấp với ổ đĩa vật lý (khuyến nghị mã hóa BitLocker bên trong VM với vTPM!).",
        "quiz": [
          {
            "q": "Giới hạn dung lượng tối đa của định dạng đĩa ảo hiện đại **`.vhdx`** so với định dạng **`.vhd`** cũ lần lượt là bao nhiêu?",
            "opts": [
              "**64 TB** (`.vhdx`) so với **2 TB** (`.vhd`)",
              "2 TB so với 64 TB",
              "500 GB so với 1 TB",
              "Cả hai đều 4 GB"
            ],
            "ans": 0,
            "exp": "`.vhdx` còn có khả năng chống hỏng dữ liệu khi mất điện và hỗ trợ mở rộng đĩa nóng (Online Resize)."
          },
          {
            "q": "Sự khác nhau chính giữa **Production Checkpoint** (mặc định trên Windows Server 2019/2022/2025) và **Standard Checkpoint** là gì?",
            "opts": [
              "Production Checkpoint dùng công nghệ **VSS** bên trong hệ điều hành Guest để chụp trạng thái đồng nhất dữ liệu sạch sẽ (không lưu trạng thái RAM); Standard Checkpoint chụp cả bộ nhớ RAM đang chạy",
              "Standard Checkpoint không dùng được cho Lab",
              "Production Checkpoint không hỗ trợ Windows Server",
              "Hai loại giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Production Checkpoint được Microsoft hỗ trợ chính thức cho môi trường vận hành thực tế."
          },
          {
            "q": "Kiểu đĩa ảo VHDX nào mang lại hiệu năng cao nhất và ít phân mảnh nhất, được khuyến nghị cho máy chủ CSDL hoặc File Server sản xuất?",
            "opts": [
              "**Fixed Size** (cấp phát cứng toàn bộ dung lượng ngay lúc tạo)",
              "Dynamically Expanding",
              "Differencing Disk",
              "Floppy Image"
            ],
            "ans": 0,
            "exp": "Dynamically Expanding phù hợp nhất cho phòng Lab và môi trường thử nghiệm tiết kiệm đĩa."
          },
          {
            "q": "Khi bạn tạo một Checkpoint mới cho máy ảo `WEB01`, Hyper-V sẽ tạo ra loại tệp tin mới nào để ghi các thay đổi phát sinh từ thời điểm đó trở đi?",
            "opts": [
              "Tệp đĩa khác biệt có đuôi **`.avhdx`** (còn tệp `.vhdx` gốc chuyển sang chế độ chỉ đọc)",
              "Tệp `.docx`",
              "Tệp `.iso`",
              "Tệp `.exe`"
            ],
            "ans": 0,
            "exp": "Khi xóa Checkpoint qua Hyper-V Manager, Hyper-V sẽ tự động gộp (Merge) `.avhdx` vào `.vhdx` gốc."
          },
          {
            "q": "Hậu quả thảm khốc nào xảy ra nếu quản trị viên mở File Explorer và **xóa tay trực tiếp tệp `.avhdx`** đang hoạt động để \"giải phóng dung lượng\"?",
            "opts": [
              "Phá vỡ chuỗi đĩa ảo làm máy ảo không khởi động được và **mất toàn bộ dữ liệu thay đổi** kể từ khi tạo Checkpoint!",
              "Hyper-V tự động gộp dữ liệu sạch đẹp",
              "Tăng tốc độ máy ảo",
              "Không có ảnh hưởng gì"
            ],
            "ans": 0,
            "exp": "Luôn xóa Checkpoint thông qua Hyper-V Manager hoặc `Remove-VMSnapshot` để hệ thống Merge an toàn!"
          },
          {
            "q": "Khẳng định nào sau đây ĐÚNG về **Hyper-V Checkpoint**?",
            "opts": [
              "Checkpoint chỉ dùng làm điểm quay lui ngắn hạn trước khi cập nhật/thử nghiệm và **KHÔNG THAY THẾ cho Sao lưu dữ liệu (Backup)**",
              "Tạo Checkpoint mỗi tuần là thay thế hoàn toàn hệ thống Backup",
              "Càng giữ nhiều tầng Checkpoint liên tiếp thì máy ảo chạy càng nhanh",
              "Checkpoint bảo vệ được dữ liệu khi ổ đĩa Host hỏng hoàn toàn"
            ],
            "ans": 0,
            "exp": "Hỏng ổ đĩa Host sẽ mất đồng thời cả `.vhdx` lẫn mọi `.avhdx` nằm trên đó!"
          },
          {
            "q": "Kiểu đĩa ảo **Differencing Disk** hữu ích nhất trong tình huống nào?",
            "opts": [
              "Tạo nhanh hàng chục máy ảo phòng Lab thực hành dùng chung 1 tệp đĩa cha mẫu (Parent VHDX chuẩn đã Sysprep) mà chỉ tốn dung lượng rất nhỏ cho phần khác biệt riêng của từng máy!",
              "Chạy máy chủ ngân hàng chính thức",
              "Lưu trữ bản sao lưu 5 năm",
              "Thay thế RAID 10"
            ],
            "ans": 0,
            "exp": "Giúp giáo viên triển khai phòng Lab 20 máy ảo chỉ tốn vài GB dung lượng đĩa!"
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo một Checkpoint cho máy ảo `FILE01`?",
            "opts": [
              "`Checkpoint-VM -Name \"FILE01\" -SnapshotName \"BeforeUpdate\"`",
              "`Save-VMImage FILE01`",
              "`Backup-HyperV FILE01`",
              "`Copy-VMDisk FILE01`"
            ],
            "ans": 0,
            "exp": "Dùng `Restore-VMSnapshot` để quay lui và `Remove-VMSnapshot` để xóa/gộp."
          },
          {
            "q": "Ưu điểm của tính năng **Online VHDX Resize** trên máy ảo Hyper-V Generation 2 là gì?",
            "opts": [
              "Cho phép mở rộng (hoặc thu nhỏ) dung lượng đĩa ảo `.vhdx` gắn trên bộ điều khiển SCSI ngay khi máy ảo **đang chạy Online** mà không cần tắt máy!",
              "Tự động sửa phần cứng RAM",
              "Đổi tên Domain không cần khởi động lại",
              "Tăng xung nhịp CPU"
            ],
            "ans": 0,
            "exp": "Rất hữu ích khi phân vùng dữ liệu trên File Server ảo sắp đầy cần mở rộng ngay trong giờ hành chính."
          },
          {
            "q": "Để sao chép nguyên vẹn một máy ảo (gồm cấu hình, đĩa ảo và Checkpoint) sang một máy chủ Hyper-V khác một cách chính thống, ta dùng chức năng nào?",
            "opts": [
              "**Export Virtual Machine (`Export-VM`)** rồi **Import Virtual Machine (`Import-VM`)** ở Host mới",
              "Chỉ chép mỗi tệp shortcut ngoài Desktop",
              "Dùng `ping`",
              "Dùng `ipconfig`"
            ],
            "ans": 0,
            "exp": "Export/Import đảm bảo đầy đủ tệp cấu hình `.vmcx` và chuỗi đĩa ảo hợp lệ."
          }
        ],
        "summary": "VHDX 64 TB kết hợp Production Checkpoint mang lại sự linh hoạt tuyệt vời khi quản trị máy ảo — hãy chọn Fixed VHDX cho Production, Dynamic cho Lab và luôn Merge Checkpoint sau khi hoàn tất bảo trì!"
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 14 – Ảo hóa với Hyper-V",
      "questions": [
        {
          "q": "Microsoft Hyper-V thuộc kiến trúc Hypervisor nào?",
          "opts": [
            "Type-1 Hypervisor (Bare-Metal)",
            "Type-2 Hypervisor",
            "Phần mềm bảng tính",
            "Ứng dụng nền trình duyệt"
          ],
          "ans": 0,
          "exp": "Chạy trực tiếp trên tầng phần cứng máy chủ."
        },
        {
          "q": "Để cài đặt máy ảo **Windows 11** trên Hyper-V, bắt buộc chọn thế hệ máy ảo nào và bật tính năng bảo mật nào?",
          "opts": [
            "**Generation 2** (UEFI/Secure Boot) và bật **vTPM**",
            "Generation 1 và tắt Secure Boot",
            "Generation 1 và FAT32",
            "Không thể cài Windows 11 trên Hyper-V"
          ],
          "ans": 0,
          "exp": "Windows 11 yêu cầu bắt buộc UEFI Secure Boot và TPM 2.0."
        },
        {
          "q": "Muốn dựng 3 máy ảo thử nghiệm DHCP và Active Directory cô lập hoàn toàn không ảnh hưởng mạng LAN thật lẫn máy Host, chọn loại Virtual Switch nào?",
          "opts": [
            "**Private Virtual Switch**",
            "External Virtual Switch",
            "Public Switch",
            "DMZ Bridge"
          ],
          "ans": 0,
          "exp": "Private Switch chỉ cho các VM bên trong giao tiếp với nhau."
        },
        {
          "q": "Định dạng đĩa ảo nào hỗ trợ tới 64 TB và chống hỏng dữ liệu khi mất điện trên Hyper-V?",
          "opts": [
            "`.vhdx`",
            "`.vhd`",
            "`.fat`",
            "`.txt`"
          ],
          "ans": 0,
          "exp": "Luôn ưu tiên `.vhdx` thay cho `.vhd` cũ (giới hạn 2 TB)."
        },
        {
          "q": "Tại sao tuyệt đối không xóa tay tệp `.avhdx` trong File Explorer và không dùng Checkpoint thay Backup?",
          "opts": [
            "Xóa tay làm hỏng chuỗi đĩa mất dữ liệu (phải xóa qua Hyper-V Manager để Merge); Checkpoint nằm chung ổ với `.vhdx` gốc nên không bảo vệ được khi hỏng ổ Host!",
            "Vì tệp `.avhdx` chứa mật khẩu Wi-Fi",
            "Vì Hyper-V không cho tạo Checkpoint",
            "Vì Checkpoint làm tắt mạng LAN"
          ],
          "ans": 0,
          "exp": "Checkpoint chỉ là điểm quay lui ngắn hạn trước khi bảo trì/cập nhật."
        }
      ]
    }
  },
  {
    "id": 15,
    "title": "Chương 15. Quản trị và truy cập từ xa",
    "desc": "Remote Desktop (RDP) an toàn, PowerShell Remoting & WinRM, tổng quan VPN & Remote Access (RRAS) và mô hình quản trị đa máy chủ tập trung.",
    "lessons": [
      {
        "id": 57,
        "title": "Bài 57. Remote Desktop và nguyên tắc truy cập an toàn",
        "simId": "ws-sim-firewall",
        "labModule": "firewall",
        "objectives": [
          "Hiểu cơ chế giao thức **RDP (Remote Desktop Protocol – TCP/UDP 3389)** và giới hạn mặc định **2 phiên quản trị đồng thời** trên Windows Server (không cần mua giấy phép RDS CAL).",
          "Nắm vững **5 nguyên tắc vàng bảo mật RDP**: (1) TUYỆT ĐỐI KHÔNG mở thẳng cổng 3389 ra Internet; (2) Luôn bật **NLA**; (3) Giới hạn nhóm `Remote Desktop Users`; (4) Chặn IP nguồn trên Firewall chỉ cho phép Management VLAN/PAW; (5) Dùng **RD Gateway** hoặc **VPN + MFA** khi truy cập từ xa!",
          "Thực hành kiểm tra cổng RDP và cấu hình quy tắc Firewall giới hạn RDP trong Windows Server Lab."
        ],
        "coreTheory": [
          "**Remote Desktop (RDP)** cho phép quản trị viên điều khiển trực tiếp màn hình đồ họa của máy chủ từ xa thông qua giao thức RDP trên cổng **TCP 3389** (và kết hợp UDP 3389 tăng mượt hình ảnh). Mặc định mọi máy chủ Windows Server cho phép tối đa **2 phiên quản trị RDP đồng thời** miễn phí (nếu muốn hàng chục người dùng cùng làm việc trên 1 máy chủ ứng dụng phải cài vai trò **Remote Desktop Services – RDS** kèm giấy phép RDS CAL!).",
          "**CẢNH BÁO AN TOÀN THÔNG TIN SỐ 1**: Cổng **TCP 3389 mở trực tiếp ra Internet công cộng** là **mục tiêu số 1 bị các mạng botnet rà quét Brute Force và phát tán mã độc tống tiền (Ransomware) toàn cầu**! Hàng nghìn tổ chức đã bị mã hóa toàn bộ máy chủ chỉ vì kỹ thuật viên mở NAT cổng 3389 thẳng ra Internet cho tiện làm việc tại nhà!",
          "**Mô hình truy cập RDP chuẩn an toàn doanh nghiệp**:\n1. **Không bao giờ NAT cổng 3389 thẳng ra Internet!** Phải đi qua **VPN có xác thực đa yếu tố (MFA)** hoặc **Remote Desktop Gateway** (bọc RDP trong HTTPS cổng 443!).\n2. **Bật bắt buộc NLA (Network Level Authentication)** và đặt mức mã hóa TLS cao.\n3. **Giới hạn Firewall Inbound 3389** chỉ cho phép từ đúng dải IP quản trị (`192.168.10.0/24` hoặc IP `/32` của máy PAW).\n4. **Kích hoạt Account Lockout Policy** chặn dò mật khẩu và bật **Restricted Admin Mode** khi cần bảo vệ thông tin xác thực trên máy đích!"
        ],
        "versionDiff": "Windows Server 2022 và 2025 tăng cường bảo mật RDP với TLS 1.3 và **Windows Defender Credential Guard** (bật mặc định trên nhiều cấu hình Windows 11/Server 2025) giúp bảo vệ thông tin đăng nhập phiên từ xa.",
        "glossary": [
          {
            "en": "RDP (Remote Desktop Protocol)",
            "vi": "Giao thức điều khiển màn hình đồ họa từ xa của Microsoft (cổng TCP/UDP 3389)"
          },
          {
            "en": "NLA (Network Level Authentication)",
            "vi": "Bắt buộc xác thực người dùng trước khi cấp phiên màn hình đăng nhập RDP đầy đủ"
          },
          {
            "en": "RD Gateway",
            "vi": "Cổng trung gian bọc lưu lượng RDP bên trong đường hầm HTTPS (TCP 443) an toàn"
          },
          {
            "en": "RDP Brute Force",
            "vi": "Kiểu tấn công tự động thử hàng nghìn mật khẩu liên tục vào cổng 3389 bị lộ ra Internet"
          }
        ],
        "diagram": {
          "title": "Mô hình Truy cập RDP An toàn (Chặn tuyệt đối 3389 công khai!)",
          "nodes": [
            "Quản trị viên từ xa (Xác thực MFA)",
            "VPN Gateway / RD Gateway (HTTPS 443)",
            "Firewall Nội bộ (Chỉ cho IP quản trị → TCP 3389)",
            "NLA Xác thực Kerberos / TLS",
            "Phiên RDP Quản trị trên Máy chủ đích"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Windows Defender Firewall → Quy tắc giới hạn cổng RDP 3389",
          "desc": "Tạo quy tắc Inbound chỉ cho phép cổng TCP 3389 từ IP máy quản trị và chặn các IP lạ khác!"
        },
        "steps": [
          "Mở thẻ **Firewall** trong Windows Server Lab, tạo quy tắc **Allow TCP 3389** chỉ cho phép nguồn từ `192.168.10.50` (máy PAW) và **Block TCP 3389** từ `Any` bên ngoài!",
          "Dùng công cụ kiểm tra gói tin trên Firewall mô phỏng: thử gửi gói `TCP 3389` từ `192.168.10.50` (Được phép) và từ `203.113.50.9` (Bị chặn!).",
          "Chạy `Test-NetConnection -ComputerName 192.168.10.10 -Port 3389` trên PowerShell Lab."
        ],
        "powershell": {
          "cmd": "Test-NetConnection -ComputerName 192.168.10.13 -Port 3389",
          "desc": "Kiểm tra kết nối cổng TCP 3389 (Remote Desktop) tới máy chủ `FILE01` trong mạng nội bộ."
        },
        "realExample": "Trường học cần cho quản trị viên xử lý sự cố máy chủ vào cuối tuần từ nhà: thay vì mở cổng 3389 trên Router nhà trường, kỹ thuật viên thiết lập **VPN có MFA** kết nối vào mạng quản trị nội bộ rồi mới mở RDP tới máy chủ!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên Windows Server Lab (Firewall), thiết lập quy tắc chỉ cho phép TCP 3389 từ mạng quản trị nội bộ và kiểm thử chặn gói 3389 từ IP công cộng."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao đổi cổng RDP từ `3389` sang một cổng lạ như `33899` (Security by Obscurity) vẫn KHÔNG đủ an toàn nếu mở thẳng ra Internet, và nêu giải pháp chuẩn thực sự."
        },
        "commonErrors": [
          {
            "err": "Nghĩ rằng chỉ cần đổi cổng RDP từ `3389` sang `43389` rồi mở NAT thẳng ra Internet là \"hacker không tìm thấy\"!",
            "fix": "Các công cụ quét tự động (như Shodan/Masscan) quét toàn bộ 65.535 cổng chỉ trong vài phút và nhận diện ngay chữ ký giao thức RDP! Giải pháp đúng là **VPN + MFA** hoặc **RD Gateway**!"
          },
          {
            "err": "Bỏ dấu tích NLA để \"máy cũ kết nối dễ hơn\".",
            "fix": "Tắt NLA mở rộng bề mặt cho các lỗ hổng Pre-Authentication nghiêm trọng (như bài học BlueKeep); luôn giữ bật NLA!"
          }
        ],
        "securityNotes": "Trong Windows Server Lab của CodeHub, mọi kiểm tra cổng và kết nối RDP chỉ chạy trên dữ liệu mô phỏng cô lập, tuyệt đối không kết nối RDP hay quét cổng thiết bị thật nào!",
        "quiz": [
          {
            "q": "Cổng mạng mặc định của giao thức **Remote Desktop Protocol (RDP)** là bao nhiêu?",
            "opts": [
              "TCP 3389 (kèm UDP 3389 tăng hiệu năng hiển thị)",
              "TCP 22",
              "TCP 80",
              "UDP 53"
            ],
            "ans": 0,
            "exp": "Cổng 3389 là dấu hiệu nhận diện chuẩn của dịch vụ RDP."
          },
          {
            "q": "Mặc định một máy chủ Windows Server (không cài vai trò RDS Session Host) cho phép tối đa bao nhiêu phiên đăng nhập quản trị RDP **đồng thời**?",
            "opts": [
              "**2 phiên** quản trị đồng thời",
              "100 phiên đồng thời",
              "10 phiên đồng thời",
              "0 phiên"
            ],
            "ans": 0,
            "exp": "Để cho hàng chục người dùng cùng làm việc từ xa, phải triển khai vai trò Remote Desktop Services (RDS) kèm RDS CAL."
          },
          {
            "q": "Hành động nào sau đây là **NGUY HIỂM NHẤT**, thường xuyên dẫn đến thảm họa bị nhiễm Ransomware toàn hệ thống?",
            "opts": [
              "Mở chuyển tiếp cổng (Port Forwarding / NAT) cổng **TCP 3389** trực tiếp ra mạng Internet công cộng",
              "Bật Network Level Authentication (NLA)",
              "Kết nối qua VPN có xác thực đa yếu tố MFA rồi mới mở RDP",
              "Giới hạn Firewall chỉ cho IP quản trị truy cập 3389"
            ],
            "ans": 0,
            "exp": "Cổng 3389 lộ thiên là con đường xâm nhập số 1 của mã độc tống tiền trên thế giới."
          },
          {
            "q": "Vì sao việc chỉ \"đổi số cổng RDP từ `3389` sang `39999`\" khi mở ra Internet KHÔNG được coi là biện pháp bảo mật thực sự?",
            "opts": [
              "Vì các hệ thống quét cổng tự động phát hiện giao thức RDP trên mọi cổng chỉ trong vài phút; đổi cổng chỉ là che giấu tạm thời (Security by Obscurity), không thay thế VPN + MFA!",
              "Vì Windows cấm đổi cổng",
              "Vì cổng `39999` không chạy được TCP",
              "Vì làm hỏng màn hình"
            ],
            "ans": 0,
            "exp": "Luôn đóng hoàn toàn cổng RDP từ Internet và đi qua VPN + MFA hoặc RD Gateway."
          },
          {
            "q": "**Remote Desktop Gateway (RD Gateway)** bảo vệ lưu lượng RDP đi từ ngoài Internet bằng cách nào?",
            "opts": [
              "Đóng gói (tunnel) toàn bộ phiên RDP bên trong giao thức **HTTPS (TCP 443)** có xác thực chứng chỉ SSL/TLS và kiểm soát chính sách truy cập CAP/RAP",
              "Gửi mật khẩu dạng văn bản rõ qua cổng 80",
              "Tắt mã hóa để tăng tốc",
              "Xóa tài khoản Administrator"
            ],
            "ans": 0,
            "exp": "Chỉ cần mở cổng HTTPS 443 tới RD Gateway thay vì phơi cổng 3389 của hàng chục máy chủ nội bộ."
          },
          {
            "q": "Lệnh gõ trong hộp thoại Run (`Win + R`) để mở ứng dụng khách Remote Desktop Connection trên Windows 11 là gì?",
            "opts": [
              "`mstsc`",
              "`inetmgr`",
              "`dsa.msc`",
              "`cmd`"
            ],
            "ans": 0,
            "exp": "`mstsc` viết tắt của Microsoft Terminal Services Client."
          },
          {
            "q": "Vai trò bảo mật của **NLA (Network Level Authentication)** trên Remote Desktop là gì?",
            "opts": [
              "Bắt buộc người dùng xác thực hợp lệ TRƯỚC khi thiết lập phiên đồ họa RDP, ngăn chặn tấn công khai thác lỗ hổng trước đăng nhập (Pre-Auth) và chống cạn kiệt RAM",
              "Tự động lưu mật khẩu ra màn hình",
              "Cho phép kết nối không cần mật khẩu",
              "Tắt tường lửa máy chủ"
            ],
            "ans": 0,
            "exp": "Luôn giữ bật NLA trên mọi máy chủ Windows Server."
          },
          {
            "q": "Nhóm bảo mật mặc định nào trên Windows Server cho phép một tài khoản không phải Administrator được phép đăng nhập từ xa qua RDP?",
            "opts": [
              "`Remote Desktop Users`",
              "`Guests`",
              "`Print Operators`",
              "`DHCP Users`"
            ],
            "ans": 0,
            "exp": "Lưu ý trên Domain Controller, mặc định chỉ cho phép nhóm quản trị viên đăng nhập RDP — tuyệt đối không thêm người dùng thường vào RDP trên DC!"
          },
          {
            "q": "Chế độ **`mstsc /restrictedAdmin`** (Restricted Admin Mode) giúp bảo vệ quản trị viên khi buộc phải RDP vào một máy chủ nghi ngờ bị nhiễm mã độc bằng cách nào?",
            "opts": [
              "Không gửi mật khẩu văn bản rõ sang bộ nhớ máy chủ đích (dùng xác thực mạng), hạn chế nguy cơ kẻ tấn công đánh cắp thông tin đăng nhập từ RAM máy đích",
              "Tự động diệt sạch virus trên máy đích",
              "Tắt màn hình máy đích",
              "Không cần kết nối mạng"
            ],
            "ans": 0,
            "exp": "Rất hữu ích khi ứng phó sự cố trên máy chủ nghi bị xâm nhập."
          },
          {
            "q": "Khi bạn cần chạy 1 câu lệnh kiểm tra dịch vụ hoặc khởi động lại DNS trên máy chủ từ xa, phương pháp nào nhẹ nhàng và an toàn hơn việc mở hẳn một phiên đồ họa RDP?",
            "opts": [
              "Dùng **PowerShell Remoting (`Invoke-Command` / `Enter-PSSession`)** hoặc **Windows Admin Center**",
              "Mở RDP rồi cài thêm trình duyệt",
              "Đi xe ra tận phòng máy chủ",
              "Tắt cầu dao điện khởi động lại"
            ],
            "ans": 0,
            "exp": "PowerShell Remoting tiết kiệm tài nguyên và không tạo phiên đồ họa nặng trên máy chủ."
          }
        ],
        "summary": "RDP cực kỳ tiện lợi cho quản trị máy chủ Windows, nhưng bắt buộc tuân thủ kỷ luật thép: không bao giờ phơi cổng 3389 ra Internet, luôn bật NLA, đi qua VPN+MFA và giới hạn IP trên Firewall."
      },
      {
        "id": 58,
        "title": "Bài 58. PowerShell Remoting và WinRM",
        "simId": "ws-sim-roles",
        "labModule": "powershell",
        "objectives": [
          "Hiểu cơ chế **PowerShell Remoting** chạy trên giao thức chuẩn mở **WS-Management (WinRM – TCP 5985/5986)** và hỗ trợ song song **PowerShell over SSH**.",
          "Phân biệt hai mô hình làm việc cốt lõi: **1-to-1 Interactive (`Enter-PSSession`)** và **1-to-Many Fan-Out (`Invoke-Command -ComputerName DC01, FILE01, WEB01`)**!",
          "Hiểu vấn đề **\"Double-Hop\"** trong Kerberos và các giải pháp an toàn (**JEA – Just Enough Administration**, HTTPS WinRM)."
        ],
        "coreTheory": [
          "Nếu bạn cần kiểm tra trạng thái dịch vụ hoặc cập nhật cấu hình trên **20 máy chủ Windows Server cùng một lúc**, mở 20 cửa sổ RDP là cực hình! **PowerShell Remoting** giải quyết việc này trong **3 giây** nhờ chạy qua giao thức **WinRM** (cổng **TCP 5985** – HTTP nhưng **toàn bộ nội dung được mã hóa AES bởi Kerberos trong Domain**, và **TCP 5986** – HTTPS dùng chứng chỉ TLS!).",
          "Hai mô hình sử dụng hàng ngày:\n• **1-to-1 Tương tác (`Enter-PSSession -ComputerName FILE01`)**: mở một dấu nhắc lệnh trực tiếp bên trong `FILE01` (`[FILE01]: PS C:\\>`) y hệt như đang ngồi trước bàn phím của `FILE01` (gõ `Exit-PSSession` để quay về).\n• **1-to-Many Thực thi song song (`Invoke-Command -ComputerName DC01,FILE01,WEB01 -ScriptBlock { Get-Service }`)**: gửi cùng 1 khối lệnh chạy **đồng thời song song** trên hàng chục máy chủ và gom toàn bộ đối tượng kết quả trả về 1 bảng duy nhất kèm cột `PSComputerName`!",
          "**JEA (Just Enough Administration)** là tính năng bảo mật đỉnh cao của PowerShell Remoting: cho phép một nhân viên hỗ trợ chỉ chạy được ĐÚNG 2 lệnh (ví dụ `Restart-Service Spooler` và `Get-Service`) trên máy chủ in ấn mà **KHÔNG cần cấp quyền Administrator cục bộ**!"
        ],
        "versionDiff": "Trên Windows Server 2019, 2022 và 2025, dịch vụ WinRM (`WinRM`) đã được **bật sẵn mặc định**; đồng thời Windows Server 2019+ tích hợp thêm tùy chọn **OpenSSH Server** cho phép chạy PowerShell 7 Remoting qua SSH (TCP 22) đa nền tảng!",
        "glossary": [
          {
            "en": "WinRM (Windows Remote Management)",
            "vi": "Dịch vụ thực thi giao thức WS-Management của Microsoft cho quản trị từ xa (5985/5986)"
          },
          {
            "en": "Enter-PSSession (1-to-1)",
            "vi": "Mở phiên dòng lệnh PowerShell tương tác trực tiếp trên 1 máy chủ từ xa"
          },
          {
            "en": "Invoke-Command (1-to-Many)",
            "vi": "Chạy song song một khối lệnh trên nhiều máy chủ cùng lúc và gom kết quả về"
          },
          {
            "en": "JEA (Just Enough Administration)",
            "vi": "Cơ chế PowerShell giới hạn người dùng chỉ chạy đúng danh sách cmdlet được phép mà không cần quyền Admin"
          }
        ],
        "diagram": {
          "title": "Quản trị đồng loạt 1-to-Many bằng PowerShell Remoting (WinRM)",
          "nodes": [
            "Máy trạm Quản trị (Invoke-Command)",
            "Giao thức WinRM (TCP 5985 Kerberos / 5986 HTTPS)",
            "Chạy song song: DC01 + FILE01 + WEB01 + BK01",
            "Trả đối tượng kết quả kèm PSComputerName",
            "Tổng hợp 1 bảng báo cáo trong 2 giây!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → PowerShell Lab",
          "desc": "Thực hành cú pháp PowerShell Remoting và kiểm tra cổng WinRM (5985) với `Test-NetConnection`."
        },
        "steps": [
          "Mở PowerShell Lab trong Windows Server Lab và kiểm tra dịch vụ `WinRM` cùng cổng 5985 bằng `Test-NetConnection -ComputerName 192.168.10.10 -Port 5985`.",
          "So sánh thời gian thao tác kiểm tra dịch vụ trên 5 máy chủ bằng RDP thủ công so với 1 dòng `Invoke-Command`.",
          "Tìm hiểu ý nghĩa của **JEA** trong bảo mật đặc quyền tối thiểu."
        ],
        "powershell": {
          "cmd": "Invoke-Command -ComputerName DC01, FILE01, WEB01 -ScriptBlock { Get-Service | Where-Object Status -eq \"Stopped\" }",
          "desc": "Kiểm tra đồng thời tất cả dịch vụ đang dừng trên cả 3 máy chủ chỉ bằng một lệnh duy nhất!"
        },
        "realExample": "Sau bản vá Patch Tuesday hàng tháng, quản trị viên chạy 1 dòng `Invoke-Command` trên danh sách 15 máy chủ để kiểm tra đồng loạt xem mọi máy đã cài xong mã bản vá KB mới nhất và dịch vụ đã khởi động đủ hay chưa!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên PowerShell Lab, kiểm tra cổng WinRM (`5985`) và xem trạng thái dịch vụ hệ thống bằng `Test-NetConnection` và `Get-Service`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích bài toán **\"Double-Hop\"** trong PowerShell Remoting (từ máy Admin → nhảy sang Server A → từ Server A lại muốn đọc tệp trên Server B bị báo Access Denied) và kể tên 2 cách xử lý chuẩn."
        },
        "commonErrors": [
          {
            "err": "Đặt `TrustedHosts = \"*\"` trên môi trường Workgroup bừa bãi khiến máy trạm tin tưởng mù quáng mọi máy chủ giả mạo (rủi ro MITM).",
            "fix": "Trong môi trường Domain dùng xác thực **Kerberos** tự động không cần `TrustedHosts`; nếu buộc phải dùng Workgroup thì cấu hình WinRM qua **HTTPS (5986)** có chứng chỉ hoặc chỉ định rõ đúng IP cụ thể trong `TrustedHosts`."
          },
          {
            "err": "Gõ `Enter-PSSession` khi muốn chạy lệnh tự động trên 10 máy chủ trong một kịch bản `.ps1`!",
            "fix": "`Enter-PSSession` chỉ dùng cho tương tác 1-1 thủ công; để chạy tự động 1-nhiều trong kịch bản luôn dùng **`Invoke-Command`**!"
          }
        ],
        "securityNotes": "Triển khai **JEA (Just Enough Administration)** cho các tác vụ vận hành thường ngày (như khởi động lại IIS hoặc Print Spooler) để loại bỏ nhu cầu cấp quyền Local Administrator tràn lan!",
        "quiz": [
          {
            "q": "Lệnh PowerShell nào được dùng để thực thi **song song cùng lúc** một khối lệnh trên 10 máy chủ từ xa (mô hình 1-to-Many)?",
            "opts": [
              "`Invoke-Command -ComputerName ... -ScriptBlock { ... }`",
              "`Enter-PSSession`",
              "`Ping-All`",
              "`Get-ComputerInfo`"
            ],
            "ans": 0,
            "exp": "`Invoke-Command` chạy đa luồng mặc định tới 32 máy cùng lúc và gom kết quả gọn gàng."
          },
          {
            "q": "Lệnh PowerShell nào mở phiên làm việc tương tác trực tiếp **1-to-1** trên một máy chủ từ xa cụ thể (ví dụ `FILE01`)?",
            "opts": [
              "`Enter-PSSession -ComputerName FILE01`",
              "`Invoke-File01`",
              "`Open-RDP FILE01`",
              "`Start-WinRM`"
            ],
            "ans": 0,
            "exp": "Gõ `Exit-PSSession` để thoát về máy cục bộ."
          },
          {
            "q": "Trong mạng Active Directory Domain, dữ liệu truyền qua cổng WinRM mặc định **TCP 5985 (HTTP)** có bị truyền văn bản rõ dễ nghe lén không?",
            "opts": [
              "**Không!** Trong Domain, WinRM tự động dùng **Kerberos** để mã hóa (AES) toàn bộ nội dung payload ngay cả trên cổng 5985!",
              "Có, toàn bộ mật khẩu truyền ở dạng văn bản rõ",
              "Cổng 5985 không hoạt động trong Domain",
              "Phải tắt Active Directory mới mã hóa được"
            ],
            "ans": 0,
            "exp": "Tuy nhiên vẫn có thể nâng lên WinRM HTTPS (cổng 5986) kèm chứng chỉ TLS để tăng thêm lớp xác thực máy chủ."
          },
          {
            "q": "Công nghệ **JEA (Just Enough Administration)** trong PowerShell Remoting mang lại lợi ích bảo mật đột phá nào?",
            "opts": [
              "Cho phép người dùng không phải Admin chỉ thực thi đúng một tập nhỏ các cmdlet/tham số được duyệt sẵn trên máy chủ (ví dụ chỉ được chạy `Restart-Service Spooler`)",
              "Cấp quyền Domain Admin vĩnh viễn cho mọi người",
              "Tắt toàn bộ mật khẩu",
              "Xóa lịch sử dòng lệnh"
            ],
            "ans": 0,
            "exp": "JEA là hiện thực hóa xuất sắc Nguyên tắc Đặc quyền Tối thiểu."
          },
          {
            "q": "Hiện tượng **\"Double-Hop\"** trong PowerShell Remoting xảy ra khi nào?",
            "opts": [
              "Khi bạn Remote từ Máy Admin → sang Server A (hop 1), rồi từ phiên đó trên Server A lại truy cập tài nguyên mạng trên Server B (hop 2) và bị từ chối vì Kerberos mặc định không cho chuyển tiếp vé xác thực thêm 1 chặng",
              "Khi máy tính có 2 màn hình",
              "Khi mạng có 2 Switch",
              "Khi chạy 2 lệnh `Get-Service` liên tiếp"
            ],
            "ans": 0,
            "exp": "Giải pháp an toàn hiện đại cho Double-Hop là **Resource-Based Constrained Delegation (RBCD)** hoặc truyền trực tiếp từ máy Admin."
          },
          {
            "q": "Trạng thái mặc định của dịch vụ **WinRM / PowerShell Remoting** trên Windows Server 2019, 2022 và 2025 mới cài đặt là gì?",
            "opts": [
              "Đã được **bật sẵn mặc định** (khác với máy trạm Windows 11 mặc định tắt, cần chạy `Enable-PSRemoting` nếu muốn quản trị từ xa vào máy trạm)",
              "Bị xóa bỏ hoàn toàn",
              "Chỉ bật khi cài IIS",
              "Chỉ bật khi cài Game"
            ],
            "ans": 0,
            "exp": "Giúp Server Manager và Windows Admin Center kết nối quản trị ngay lập tức."
          },
          {
            "q": "Cổng TCP mặc định của **WinRM qua HTTPS** là bao nhiêu?",
            "opts": [
              "TCP 5986",
              "TCP 5985",
              "TCP 3389",
              "TCP 445"
            ],
            "ans": 0,
            "exp": "5985 là WinRM HTTP (mã hóa Kerberos); 5986 là WinRM HTTPS (TLS)."
          },
          {
            "q": "Khi chạy `Invoke-Command` tới 5 máy chủ cùng lúc, PowerShell tự động bổ sung thuộc tính nào vào mỗi đối tượng kết quả trả về để bạn biết dòng nào đến từ máy chủ nào?",
            "opts": [
              "`PSComputerName`",
              "`MACAddress`",
              "`BIOSVersion`",
              "`HostColor`"
            ],
            "ans": 0,
            "exp": "Giúp lọc và sắp xếp kết quả gom từ hàng chục máy chủ cực kỳ dễ dàng."
          },
          {
            "q": "Từ Windows Server 2019/2022/2025, ngoài giao thức WinRM, PowerShell 7 còn hỗ trợ quản trị từ xa đa nền tảng (Windows ↔ Linux) qua giao thức chuẩn nào?",
            "opts": [
              "**SSH (OpenSSH – cổng TCP 22)**",
              "Telnet (TCP 23)",
              "FTP (TCP 21)",
              "SMBv1"
            ],
            "ans": 0,
            "exp": "PowerShell over SSH cho phép quản trị đồng nhất cả cụm máy chủ Windows lẫn Linux."
          },
          {
            "q": "Lệnh nhanh nhất để kiểm tra dịch vụ WinRM trên một máy chủ từ xa `FILE01` có đang phản hồi hay không là gì?",
            "opts": [
              "`Test-WSMan -ComputerName FILE01` (hoặc `Test-NetConnection FILE01 -Port 5985`)",
              "`Get-ADUser FILE01`",
              "`Format-Volume`",
              "`New-VM`"
            ],
            "ans": 0,
            "exp": "`Test-WSMan` xác nhận trực tiếp ngăn xếp giao thức WS-Management đang sẵn sàng."
          }
        ],
        "summary": "PowerShell Remoting qua WinRM (`Enter-PSSession`, `Invoke-Command` và JEA) là công cụ quản trị đa máy chủ tốc độ cao, nhẹ và bảo mật vượt trội so với RDP thủ công."
      },
      {
        "id": 59,
        "title": "Bài 59. Tổng quan VPN và Remote Access",
        "simId": "ws-sim-firewall",
        "labModule": "topology",
        "objectives": [
          "Hiểu bản chất **VPN (Virtual Private Network)** — tạo đường hầm mã hóa an toàn xuyên qua Internet công cộng nối người dùng từ xa hoặc chi nhánh vào mạng nội bộ.",
          "Phân biệt hai mô hình triển khai chính (**Remote Access VPN / Client-to-Site** vs **Site-to-Site VPN**) và so sánh các giao thức VPN trên Windows Server (**IKEv2**, **SSTP**, **L2TP/IPsec** vs giao thức cũ **PPTP** đã lỗi thời mất an toàn!).",
          "Hiểu vai trò **RRAS (Routing and Remote Access)**, **NPS (Network Policy Server / RADIUS)** và xu hướng hiện đại **Always On VPN** kết hợp xác thực **MFA**."
        ],
        "coreTheory": [
          "Khi giáo viên hoặc nhân viên làm việc ở nhà cần truy cập hệ thống nội bộ (`FILE01`, `portal.school.example`, RDP quản trị), giải pháp an toàn chuẩn mực là **VPN (Virtual Private Network)**: thiết lập một **đường hầm mã hóa (Encrypted Tunnel)** đi xuyên qua Internet công cộng (Wi-Fi quán cà phê, 4G/5G) thẳng vào **VPN Gateway** ở biên mạng trường học/doanh nghiệp!",
          "Hai mô hình VPN phổ biến:\n• **Remote Access VPN (Client-to-Site)**: kết nối từng laptop Windows 11 của người dùng làm việc từ xa về văn phòng.\n• **Site-to-Site VPN**: kết nối cố định 24/7 giữa 2 Router/Firewall của Trụ sở chính và Chi nhánh (ví dụ Cơ sở 1 ↔ Cơ sở 2 của trường học) thành một mạng nội bộ mở rộng liền mạch!",
          "So sánh giao thức VPN trên Windows Server (**RRAS**):\n• **IKEv2 (UDP 500/4500)**: tốc độ nhanh, mã hóa mạnh và có khả năng **tự nối lại mượt mà (MOBIKE)** khi laptop chuyển giữa Wi-Fi và 4G — giao thức ưu tiên hàng đầu cho **Always On VPN**!\n• **SSTP (TCP 443)**: bọc VPN trong HTTPS cổng 443 nên dễ dàng xuyên qua hầu hết các tường lửa khách sạn/sân bay!\n• **L2TP/IPsec**: an toàn nhưng cấu hình phức tạp hơn IKEv2.\n• **PPTP (TCP 1723)**: **ĐÃ BỊ BẺ GÃY MÃ HÓA — TUYỆT ĐỐI KHÔNG SỬ DỤNG!**"
        ],
        "versionDiff": "Windows Server 2019, 2022 và 2025 cung cấp giải pháp **Always On VPN** thay thế cho DirectAccess cũ, tích hợp xác thực chứng chỉ/EAP-TLS và RADIUS/NPS + MFA.",
        "glossary": [
          {
            "en": "VPN (Virtual Private Network)",
            "vi": "Mạng riêng ảo tạo đường hầm mã hóa xuyên Internet vào mạng nội bộ"
          },
          {
            "en": "IKEv2 / SSTP",
            "vi": "Hai giao thức VPN an toàn hiện đại trên Windows Server (IKEv2 nhanh ổn định; SSTP chạy TCP 443)"
          },
          {
            "en": "Split Tunneling vs Force Tunneling",
            "vi": "Chỉ đẩy lưu lượng nội bộ qua VPN (Split) vs Đẩy 100% cả Internet qua VPN (Force)"
          },
          {
            "en": "NPS (Network Policy Server)",
            "vi": "Máy chủ RADIUS của Windows Server kiểm soát xác thực và chính sách truy cập VPN/Wi-Fi"
          }
        ],
        "diagram": {
          "title": "Mô hình Remote Access VPN (Client-to-Site) & Site-to-Site VPN",
          "nodes": [
            "Laptop Win 11 từ xa (IKEv2 / SSTP + MFA)",
            "Đường hầm mã hóa qua Internet công cộng",
            "Firewall Biên / VPN Gateway (RRAS)",
            "NPS / Active Directory (Kiểm tra quyền & Chính sách)",
            "Mạng Nội bộ (FILE01 / DC01 / Portal)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Network Topology Designer & Firewall",
          "desc": "Xem vị trí đặt VPN Gateway/Firewall ở vùng biên và kiểm tra quy tắc mở cổng VPN an toàn (UDP 500/4500 hoặc TCP 443)."
        },
        "steps": [
          "Mở Network Topology Designer trong Windows Server Lab để quan sát đường đi lưu lượng từ Internet Cloud qua Firewall biên vào Server VLAN.",
          "Mở thẻ Firewall thử cấu hình quy tắc cho phép **IKEv2 (UDP 500, UDP 4500)** hoặc **SSTP (TCP 443)** và chặn hoàn toàn **PPTP (TCP 1723)**.",
          "So sánh ưu/nhược điểm giữa Split Tunneling và Force Tunneling khi 100 nhân viên làm việc từ xa."
        ],
        "powershell": {
          "cmd": "Get-VpnConnection; Test-NetConnection -ComputerName 192.168.10.1 -Port 443",
          "desc": "Liệt kê các cấu hình kết nối VPN trên máy trạm Windows và kiểm tra cổng TCP 443 cho SSTP."
        },
        "realExample": "Trường học triển khai **SSTP VPN (TCP 443)** kết hợp xác thực **NPS + nhóm `G_VPN_GiaoVien` + MFA**: giáo viên công tác xa ở bất kỳ khách sạn nào vẫn kết nối an toàn về truy cập kho giáo án trên `FILE01` mà không lo bị chặn cổng UDP!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Phân loại 4 giao thức VPN (IKEv2, SSTP, L2TP/IPsec, PPTP) theo cổng sử dụng và mức độ khuyến nghị an toàn hiện nay."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Phân tích sự khác biệt về hiệu năng băng thông và bảo mật giữa **Split Tunneling** và **Force Tunneling** trong kịch bản 200 nhân viên làm việc từ xa họp video trực tuyến."
        },
        "commonErrors": [
          {
            "err": "Bật giao thức cổ **PPTP** vì \"dễ cấu hình, chỉ cần gõ username/password\" — gây lỗ hổng bảo mật nghiêm trọng do mã hóa MS-CHAPv2 trên PPTP đã bị bẻ gãy hoàn toàn!",
            "fix": "Tắt hoàn toàn PPTP; chỉ sử dụng **IKEv2** hoặc **SSTP** (hoặc WireGuard/OpenVPN trên Firewall biên) kết hợp **MFA**!"
          },
          {
            "err": "Cấp quyền kết nối VPN cho toàn bộ `Domain Users` thay vì giới hạn trong nhóm được duyệt riêng (ví dụ `G_VPN_Allowed`).",
            "fix": "Cấu hình chính sách trên **NPS (Network Policy Server)** chỉ cho phép các thành viên thuộc nhóm `G_VPN_Allowed` được thiết lập phiên VPN."
          }
        ],
        "securityNotes": "VPN chỉ là đường hầm mã hóa — nếu kẻ tấn công đánh cắp được mật khẩu nhân viên mà VPN không bật **MFA (Xác thực đa yếu tố)**, chúng sẽ đi thẳng vào mạng nội bộ! Luôn bật MFA cho mọi cổng VPN từ xa.",
        "quiz": [
          {
            "q": "Giao thức VPN cũ nào trên Windows Server **đã bị bẻ gãy bảo mật và TUYỆT ĐỐI KHÔNG NÊN SỬ DỤNG** trong hệ thống hiện đại?",
            "opts": [
              "**PPTP** (cổng TCP 1723)",
              "IKEv2",
              "SSTP",
              "IPsec"
            ],
            "ans": 0,
            "exp": "Microsoft khuyến nghị ngừng hoàn toàn PPTP và chuyển sang IKEv2 hoặc SSTP."
          },
          {
            "q": "Ưu điểm đặc trưng của giao thức **SSTP (Secure Socket Tunneling Protocol)** khi giáo viên/nhân viên công tác ở khách sạn hoặc quán cà phê là gì?",
            "opts": [
              "Chạy trên cổng **TCP 443 (HTTPS)** nên dễ dàng đi xuyên qua hầu hết các tường lửa công cộng hay chặn cổng VPN khác",
              "Không cần mã hóa",
              "Không cần kết nối Internet",
              "Thay thế DNS Server"
            ],
            "ans": 0,
            "exp": "SSTP vừa bảo mật bằng TLS vừa có khả năng xuyên tường lửa cực tốt."
          },
          {
            "q": "Giao thức VPN nào được Microsoft ưu tiên hàng đầu cho **Always On VPN** nhờ tốc độ cao và khả năng tự nối lại liền mạch (**MOBIKE**) khi đổi giữa Wi-Fi và 4G?",
            "opts": [
              "**IKEv2** (UDP 500 / 4500)",
              "PPTP",
              "Telnet",
              "SMBv1"
            ],
            "ans": 0,
            "exp": "IKEv2 hỗ trợ di động tuyệt vời cho máy tính xách tay Windows 11."
          },
          {
            "q": "Sự khác nhau giữa **Remote Access VPN (Client-to-Site)** và **Site-to-Site VPN** là gì?",
            "opts": [
              "Remote Access nối từng máy tính cá nhân làm việc từ xa về văn phòng; Site-to-Site nối cố định giữa 2 hệ thống mạng văn phòng/chi nhánh với nhau qua hai Gateway",
              "Site-to-Site chỉ dành cho 1 điện thoại",
              "Remote Access không mã hóa",
              "Hai mô hình giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Chọn đúng mô hình tùy theo nhu cầu kết nối cá nhân hay kết nối chi nhánh."
          },
          {
            "q": "Cơ chế **Split Tunneling** (Chia đường hầm) trong cấu hình VPN hoạt động như thế nào?",
            "opts": [
              "Chỉ lưu lượng đi tới các mạng nội bộ doanh nghiệp mới đi qua đường hầm VPN, còn lưu lượng lướt web Internet thường đi thẳng ra đường truyền tại nhà để giảm tải băng thông cho VPN Gateway",
              "Gửi tất cả 100% lưu lượng kể cả xem YouTube qua văn phòng",
              "Chia đôi tốc độ ổ cứng",
              "Tắt mã hóa 50% gói tin"
            ],
            "ans": 0,
            "exp": "Split Tunneling giúp tránh nghẽn băng thông văn phòng khi nhiều người họp video trực tuyến từ xa."
          },
          {
            "q": "Máy chủ nào trong Windows Server đóng vai trò **RADIUS Server** xác thực tập trung người dùng VPN và kiểm tra điều kiện nhóm/giờ truy cập trước khi cho phép vào mạng?",
            "opts": [
              "**NPS (Network Policy Server)**",
              "IIS Web Server",
              "Print Server",
              "Windows Server Backup"
            ],
            "ans": 0,
            "exp": "NPS phối hợp chặt với RRAS và Active Directory."
          },
          {
            "q": "Tại sao việc bật **MFA (Xác thực đa yếu tố)** cho kết nối VPN từ xa được xem là yêu cầu bảo mật sống còn hiện nay?",
            "opts": [
              "Ngay cả khi kẻ xấu đánh cắp được mật khẩu của nhân viên qua email lừa đảo (Phishing), chúng vẫn bị chặn đứng ngoài cổng VPN vì không có yếu tố xác thực thứ hai",
              "Để làm đường truyền nhanh hơn",
              "Để bỏ qua mật khẩu",
              "Để không cần IP"
            ],
            "ans": 0,
            "exp": "Rất nhiều vụ xâm nhập doanh nghiệp bắt nguồn từ tài khoản VPN chỉ bảo vệ bằng mật khẩu đơn."
          },
          {
            "q": "Hai cổng UDP tiêu chuẩn cần mở trên Firewall biên cho giao thức **IKEv2 / IPsec** là gì?",
            "opts": [
              "**UDP 500** và **UDP 4500** (NAT-T)",
              "TCP 80 và TCP 21",
              "UDP 67 và UDP 68",
              "TCP 3389"
            ],
            "ans": 0,
            "exp": "UDP 4500 cực kỳ quan trọng để IPsec đi xuyên qua thiết bị NAT."
          },
          {
            "q": "Vai trò nào của Windows Server tích hợp cả chức năng định tuyến (Router), NAT và máy chủ VPN Gateway?",
            "opts": [
              "**Remote Access (RRAS – Routing and Remote Access Service)**",
              "Hyper-V",
              "FSRM",
              "AD CS"
            ],
            "ans": 0,
            "exp": "RRAS mang đầy đủ năng lực mạng định tuyến và VPN ngay trên Windows Server."
          },
          {
            "q": "Khi dùng chế độ **Force Tunneling** (đẩy 100% mọi lưu lượng từ laptop về Firewall công ty), lợi ích bảo mật lớn nhất là gì?",
            "opts": [
              "Toàn bộ lưu lượng lướt web của nhân viên khi dùng Wi-Fi công cộng đều được kiểm lọc bởi Firewall/Proxy trung tâm công ty, giảm nguy cơ mã độc và nghe lén tại Wi-Fi lạ",
              "Tiết kiệm 100% băng thông văn phòng",
              "Không cần kết nối Internet tại nhà",
              "Tăng tốc độ máy in"
            ],
            "ans": 0,
            "exp": "Tổ chức sẽ cân nhắc chọn Split vs Force Tunneling tùy băng thông và chính sách an ninh."
          }
        ],
        "summary": "VPN (IKEv2/SSTP) kết hợp NPS/RADIUS và MFA tạo cầu nối truy cập từ xa an toàn tuyệt đối, loại bỏ hoàn toàn nhu cầu phơi cổng RDP/SMB nội bộ ra Internet."
      },
      {
        "id": 60,
        "title": "Bài 60. Quản trị nhiều máy chủ từ xa",
        "simId": "ws-sim-enterprise",
        "labModule": "dashboard",
        "objectives": [
          "Tổng hợp chiến lược quản trị tập trung nhiều máy chủ Windows Server (**Server Manager**, **Windows Admin Center**, **RSAT trên Windows 11**, **PowerShell Remoting**).",
          "Hiểu kiến trúc **Quản trị phân tầng bảo mật (Tiered Administration Model: Tier 0 – Tier 1 – Tier 2)** chống leo thang đặc quyền toàn hệ thống.",
          "Thực hành vận hành đồng thời nhiều máy chủ (`DC01`, `DNS01`, `DHCP01`, `FILE01`, `WEB01`, `BK01`) ngay trên Trung tâm điều hành NOC của Windows Server Lab."
        ],
        "coreTheory": [
          "Khi hạ tầng phát triển từ 1 máy chủ lên 10, 50 hay 500 máy chủ, bạn KHÔNG THỂ quản trị từng máy rời rạc bằng cách nhớ 50 mật khẩu và mở 50 cửa sổ RDP! Chiến lược quản trị đa máy chủ chuyên nghiệp gồm 3 lớp công cụ phối hợp:\n1. **Windows Admin Center (WAC)** & **Server Manager**: giám sát trạng thái tập trung, biểu đồ tài nguyên, dịch vụ, Event Log và cài bản vá.\n2. **RSAT trên máy trạm quản trị chuyên dụng (PAW Windows 11)**: chạy ADUC, DNS, DHCP, GPMC từ xa an toàn không cần RDP lên DC.\n3. **PowerShell Remoting (`Invoke-Command`)**: tự động hóa đồng loạt trên hàng chục máy chủ chỉ trong vài giây!",
          "**Mô hình Phân tầng Đặc quyền (Enterprise Access / Tiered Model)** bảo vệ tổ chức trước tấn công di chuyển ngang:\n• **Tier 0 (Lõi danh tính)**: Domain Controllers, AD CS, máy chủ Backup AD — chỉ tài khoản **Tier 0 Admin** đăng nhập từ máy **PAW** mới chạm tới được!\n• **Tier 1 (Máy chủ ứng dụng)**: File Server, Web IIS, SQL Server — quản trị bằng tài khoản **Tier 1 Admin** riêng biệt!\n• **Tier 2 (Máy trạm người dùng)**: 150 máy Windows 11 — hỗ trợ kỹ thuật bằng tài khoản **Tier 2 Helpdesk** (tuyệt đối KHÔNG BAO GIỜ dùng tài khoản Domain Admin đăng nhập lên máy trạm học sinh đang nghi nhiễm virus!).",
          "Nguyên tắc vàng: **Không bao giờ đăng nhập tài khoản cấp cao hơn (Tier 0) xuống máy cấp thấp hơn (Tier 2)**!"
        ],
        "versionDiff": "Trên Windows Server 2022 và 2025, quản trị đa máy chủ mở rộng mượt mà lên quy mô lai (Hybrid) bằng **Azure Arc**, cho phép quản lý tập trung hàng trăm máy chủ Windows Server tại chỗ, tại chi nhánh và trên đám mây từ cùng một bảng điều khiển.",
        "glossary": [
          {
            "en": "Tiered Administration (Tier 0/1/2)",
            "vi": "Mô hình phân tách rạch ròi tài khoản quản trị theo 3 mức nhạy cảm để chống chiếm quyền toàn mạng"
          },
          {
            "en": "Lateral Movement",
            "vi": "Kỹ thuật kẻ tấn công di chuyển ngang từ máy trạm bị nhiễm sang chiếm quyền Domain Controller"
          },
          {
            "en": "Multi-Server Management",
            "vi": "Quản trị đồng thời nhiều máy chủ tập trung qua WAC, Server Manager và PowerShell Remoting"
          },
          {
            "en": "Event Forwarding (WEF)",
            "vi": "Cơ chế thu thập tập trung nhật ký Event Viewer từ nhiều máy chủ về 1 máy chủ gom log"
          }
        ],
        "diagram": {
          "title": "Mô hình Quản trị Đa Máy chủ & Phân tầng Bảo mật (Tier 0 / 1 / 2)",
          "nodes": [
            "PAW Windows 11 (WAC + RSAT + PowerShell Remoting)",
            "Tier 0 (Tối mật): DC01, DC02, AD CS, Backup AD",
            "Tier 1 (Dịch vụ): FILE01, WEB01, DHCP01, Hyper-V",
            "Tier 2 (Máy trạm): 150 PC Windows 11 (Helpdesk riêng)",
            "Nguyên tắc thép: CẤM đăng nhập Tier 0 Admin lên máy Tier 2!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Dashboard NOC & Server Manager (Tất cả máy chủ)",
          "desc": "Điều hành đồng thời cụm máy chủ `DC01`, `DNS01`, `DHCP01`, `FILE01`, `WEB01`, `BK01` từ cùng một bảng điều khiển."
        },
        "steps": [
          "Mở **Dashboard NOC** và **Server Manager** trong Windows Server Lab để theo dõi sức khỏe đồng thời tất cả các máy chủ.",
          "Dùng PowerShell Lab chạy tổ hợp kiểm tra nhanh toàn cụm: `Get-Service`, `Get-ADUser`, `Get-DhcpServerv4Scope`, `Get-VM`, `Get-WinEvent`.",
          "Thiết lập danh sách phân quyền 3 tầng (Tier 0 / Tier 1 / Tier 2) cho đội ngũ IT trường học mẫu."
        ],
        "powershell": {
          "cmd": "$servers = @(\"DC01\",\"FILE01\",\"WEB01\"); Invoke-Command -ComputerName $servers -ScriptBlock { [PSCustomObject]@{ Host=$env:COMPUTERNAME; RunningSvc=(Get-Service | Where-Object Status -eq \"Running\").Count } }",
          "desc": "Thu thập báo cáo tóm tắt tình trạng dịch vụ từ đồng loạt nhiều máy chủ về một bảng duy nhất!"
        },
        "realExample": "Một máy học sinh Phòng máy 02 bị nhiễm phần mềm gián điệp đánh cắp mật khẩu trong RAM: nhờ trường áp dụng **Tiered Model**, kỹ thuật viên chỉ dùng tài khoản Helpdesk Tier 2 (hoặc mật khẩu LAPS cục bộ của riêng máy đó) để xử lý — kẻ tấn công hoàn toàn không thể chạm tới Domain Admin Tier 0!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Xếp 8 thiết bị sau vào đúng 3 tầng bảo mật (Tier 0 / Tier 1 / Tier 2): `DC01`, `DC02`, `FILE01`, `WEB01`, `BK01 (Backup AD)`, `PM01-PC01`, `GV-PC05`, `Printer-01`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Trình bày kịch bản rủi ro cụ thể xảy ra khi một quản trị viên dùng trực tiếp tài khoản `SCHOOL\\Administrator` (Domain Admin) đăng nhập vào một máy học sinh bị nhiễm mã độc, và cách phòng tránh bằng Tiered Model + LAPS."
        },
        "commonErrors": [
          {
            "err": "Dùng duy nhất 1 tài khoản `Domain Admin` để đăng nhập sửa lỗi trên mọi máy trạm Windows 11 của học sinh/nhân viên!",
            "fix": "Mỗi lần đăng nhập Domain Admin lên máy trạm bị nhiễm mã độc, mã độc có thể trích xuất vé Kerberos/Hash trong RAM (`lsass.exe`) và chiếm toàn bộ Domain trong vài giây! Luôn tách tài khoản Tier 0 / Tier 1 / Tier 2!"
          },
          {
            "err": "Không gom tập trung nhật ký hệ thống (Event Forwarding / SIEM), đến khi máy chủ bị tấn công kẻ xấu xóa sạch Event Log cục bộ là mất hết dấu vết.",
            "fix": "Cấu hình **Windows Event Forwarding (WEF)** đẩy bản sao log an toàn về máy chủ tập trung riêng."
          }
        ],
        "securityNotes": "Áp dụng **Tiered Administration + PAW + Windows LAPS + MFA + JEA** là bộ 5 lớp phòng thủ chuẩn vàng của Microsoft giúp chống lại 99% kịch bản tấn công leo thang đặc quyền chiếm Domain!",
        "quiz": [
          {
            "q": "Trong **Mô hình Quản trị Phân tầng (Tiered Administration Model)** của Microsoft, những máy chủ nào thuộc **Tier 0** (mức nhạy cảm tối cao)?",
            "opts": [
              "Domain Controllers (`DC01/DC02`), máy chủ chứng chỉ AD CS và hệ thống sao lưu AD (Backup AD)",
              "Máy tính phòng học sinh",
              "Máy in văn phòng",
              "Máy trạm lễ tân"
            ],
            "ans": 0,
            "exp": "Bất kỳ hệ thống nào có thể kiểm soát trực tiếp danh tính toàn Domain đều thuộc Tier 0."
          },
          {
            "q": "Nguyên tắc bảo mật tối quan trọng nhất của Mô hình Phân tầng Tier 0 / Tier 1 / Tier 2 là gì?",
            "opts": [
              "**TUYỆT ĐỐI KHÔNG đăng nhập tài khoản quản trị cấp cao (như Tier 0 Domain Admin) xuống các máy tính cấp thấp hơn (như máy trạm Tier 2)**",
              "Dùng chung 1 mật khẩu Domain Admin cho cả 3 tầng để dễ nhớ",
              "Cấp quyền Domain Admin cho máy in",
              "Tắt hết tài khoản Tier 2"
            ],
            "ans": 0,
            "exp": "Ngăn kẻ tấn công từ 1 máy trạm bị nhiễm đánh cắp thông tin đăng nhập chiếm quyền toàn bộ Domain!"
          },
          {
            "q": "Máy chủ **File Server (`FILE01`)** và **Web Server (`WEB01`)** thuộc tầng nào trong mô hình phân tầng bảo mật?",
            "opts": [
              "**Tier 1** (Máy chủ ứng dụng & dữ liệu doanh nghiệp)",
              "Tier 0",
              "Tier 2",
              "Ngoài phạm vi quản trị"
            ],
            "ans": 0,
            "exp": "Quản trị viên Tier 1 chỉ quản lý máy chủ ứng dụng mà không có quyền trên Domain Controller Tier 0."
          },
          {
            "q": "Khi cần hỗ trợ kỹ thuật trực tiếp trên một máy trạm Windows 11 của học sinh (Tier 2), quản trị viên nên dùng tài khoản nào?",
            "opts": [
              "Tài khoản Helpdesk Tier 2 hoặc mật khẩu Local Admin riêng của máy đó lấy từ **Windows LAPS**",
              "Tài khoản `SCHOOL\\Administrator` (Domain Admin)",
              "Tài khoản `Enterprise Admin`",
              "Tài khoản `Schema Admin`"
            ],
            "ans": 0,
            "exp": "Giữ sạch hoàn toàn dấu vết đặc quyền Tier 0 khỏi mọi máy trạm."
          },
          {
            "q": "Tính năng tích hợp miễn phí nào của Windows Server giúp thu thập tự động nhật ký Event Log từ hàng chục máy chủ về một máy chủ gom log trung tâm?",
            "opts": [
              "**Windows Event Forwarding (WEF)**",
              "DHCP Failover",
              "DNS Scavenging",
              "IIS Compression"
            ],
            "ans": 0,
            "exp": "WEF dùng giao thức WinRM để chuyển tiếp log an toàn, chống việc kẻ tấn công xóa log cục bộ che giấu dấu vết."
          },
          {
            "q": "Bộ 3 công cụ nào của Microsoft tạo nên tam giác quản trị đa máy chủ hiện đại không cần phải mở hàng chục phiên RDP?",
            "opts": [
              "**Windows Admin Center (WAC)** + **RSAT trên PAW Windows 11** + **PowerShell Remoting (`Invoke-Command`)**",
              "Paint + WordPad + Calculator",
              "Telnet + FTP + SMBv1",
              "BIOS + Floppy + CD-ROM"
            ],
            "ans": 0,
            "exp": "Kết hợp GUI trực quan từ xa với sức mạnh tự động hóa đồng loạt của PowerShell."
          },
          {
            "q": "Nếu một tổ chức có cả máy chủ Windows Server tại chỗ (On-Premises) và máy chủ ở nhiều chi nhánh khác nhau muốn quản lý tập trung bản vá & bảo mật qua cổng đám mây, nền tảng nào của Microsoft hỗ trợ?",
            "opts": [
              "**Azure Arc**",
              "Microsoft Paint",
              "Workgroup",
              "APIPA"
            ],
            "ans": 0,
            "exp": "Azure Arc kết nối quản trị lai các máy chủ đặt ở bất kỳ đâu."
          },
          {
            "q": "Kỹ thuật kẻ tấn công sau khi chiếm được 1 máy trạm thường tìm cách đánh cắp thông tin xác thực để nhảy dần sang các máy chủ quan trọng hơn gọi là gì?",
            "opts": [
              "**Lateral Movement (Di chuyển ngang)**",
              "Live Migration",
              "Block Cloning",
              "Round Robin"
            ],
            "ans": 0,
            "exp": "Phân tầng Tier + Windows LAPS + Firewall nội bộ cắt đứt đường di chuyển ngang này."
          },
          {
            "q": "Chế độ quản trị nhiều máy chủ trong **Server Manager** cho phép bạn gom `WEB01`, `WEB02`, `WEB03` vào một nhóm riêng để theo dõi chung — tính năng đó tên là gì?",
            "opts": [
              "**Server Groups** (`Create Server Group`)",
              "Active Directory Forest",
              "DHCP Superscope",
              "RAID 5"
            ],
            "ans": 0,
            "exp": "Giúp xem nhanh cảnh báo và hiệu năng theo từng cụm dịch vụ."
          },
          {
            "q": "Lợi ích lớn nhất của việc áp dụng **Quản trị đa máy chủ qua kịch bản chuẩn hóa** so với thao tác click tay từng máy là gì?",
            "opts": [
              "Tốc độ cực nhanh, đảm bảo 100% cấu hình đồng nhất giữa mọi máy chủ (tránh sai sót thủ công) và lưu vết rõ ràng để kiểm toán",
              "Không cần hiểu kiến thức mạng",
              "Không cần bản quyền Windows",
              "Giảm số lượng ổ cứng về 0"
            ],
            "ans": 0,
            "exp": "Nhất quán và tự động hóa là nền tảng của vận hành hạ tầng hiện đại."
          }
        ],
        "summary": "Quản trị đa máy chủ chuyên nghiệp kết hợp công cụ tập trung (WAC, RSAT, PowerShell Remoting) với kỷ luật phân tầng bảo mật Tier 0/1/2 giúp mở rộng quy mô dễ dàng mà vẫn an toàn tuyệt đối."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 15 – Quản trị và Truy cập từ xa",
      "questions": [
        {
          "q": "Tại sao tuyệt đối KHÔNG mở trực tiếp cổng RDP (`TCP 3389`) ra Internet công cộng?",
          "opts": [
            "Vì cổng 3389 công khai là mục tiêu số 1 của tấn công dò mật khẩu Brute Force và phát tán Ransomware; phải đi qua VPN + MFA hoặc RD Gateway",
            "Vì Windows không hỗ trợ cổng 3389",
            "Vì cổng 3389 chỉ chạy UDP",
            "Vì làm giảm độ phân giải màn hình"
          ],
          "ans": 0,
          "exp": "Đóng 3389 ra ngoài Internet là nguyên tắc bảo mật tối thượng."
        },
        {
          "q": "Lệnh PowerShell thực thi song song 1 khối lệnh trên nhiều máy chủ cùng lúc qua WinRM là gì?",
          "opts": [
            "`Invoke-Command`",
            "`Enter-PSSession`",
            "`Get-Help`",
            "`Ping`"
          ],
          "ans": 0,
          "exp": "`Invoke-Command` hỗ trợ 1-to-Many; `Enter-PSSession` là 1-to-1."
        },
        {
          "q": "Giao thức VPN cũ nào đã mất an toàn và tuyệt đối không nên dùng trên Windows Server?",
          "opts": [
            "PPTP",
            "IKEv2",
            "SSTP",
            "IPsec"
          ],
          "ans": 0,
          "exp": "Ưu tiên IKEv2 hoặc SSTP kết hợp MFA."
        },
        {
          "q": "Trong Mô hình Phân tầng bảo mật (Tier 0 / Tier 1 / Tier 2), nguyên tắc cấm kỵ nhất là gì?",
          "opts": [
            "Cấm đăng nhập tài khoản quản trị cấp cao (Tier 0 Domain Admin) xuống các máy tính cấp thấp hơn (Tier 2 máy trạm)",
            "Cấm dùng PowerShell",
            "Cấm cài Antivirus",
            "Cấm sao lưu AD"
          ],
          "ans": 0,
          "exp": "Ngăn kẻ tấn công đánh cắp vé quản trị cao nhất từ máy trạm bị nhiễm."
        },
        {
          "q": "Công nghệ PowerShell cho phép nhân viên chỉ chạy đúng 2 lệnh được phép trên máy chủ mà không cần quyền Admin là gì?",
          "opts": [
            "JEA (Just Enough Administration)",
            "SMBv1",
            "APIPA",
            "FAT32"
          ],
          "ans": 0,
          "exp": "JEA thu hẹp tối đa đặc quyền quản trị từ xa."
        }
      ]
    }
  }
];
