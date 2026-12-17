// CodeHub Windows Server Curriculum - Part 2 (Chapters 6-10, Lessons 21-40, 200 MCQs + 5 Chapter Tests)
window.WS_CHAPTERS_P2 = [
  {
    "id": 6,
    "title": "Chương 6. Quản lý người dùng và máy tính",
    "desc": "Quản trị User Account, Security & Distribution Group (AGDLP), Organizational Unit (OU) và gia nhập máy trạm Windows 11 vào Domain.",
    "lessons": [
      {
        "id": 21,
        "title": "Bài 21. Tạo và quản lý User Account",
        "simId": "ws-sim-aduc",
        "labModule": "ad",
        "objectives": [
          "Phân biệt định dạng tên đăng nhập **UPN (`an.nv@school.example`)** và **SamAccountName (`SCHOOL\\an.nv`)** trong Active Directory.",
          "Thực hiện đầy đủ vòng đời quản trị User: tạo mới, đặt lại mật khẩu, mở khóa tài khoản (`Unlock`), vô hiệu hóa (`Disable`) và xóa/khôi phục qua AD Recycle Bin.",
          "Sử dụng các tùy chọn bảo mật tài khoản (User must change password at next logon, Account expires, Logon Hours)."
        ],
        "coreTheory": [
          "Mỗi người dùng trong Active Directory được đại diện bởi một đối tượng **User Account** mang một mã bảo mật duy nhất **SID** (`S-1-5-21-...`). Hai tên đăng nhập song song: **UPN (User Principal Name)** dạng email hiện đại (`an.hs@school.example` — dùng cho cả Windows 11 và đồng bộ Microsoft Entra ID) và **SamAccountName** (tên tiền Windows 2000, tối đa 20 ký tự, dạng `SCHOOL\\an.hs`).",
          "Các thao tác quản trị vòng đời tài khoản chuẩn: khi tạo mới luôn bật **\"User must change password at next logon\"** để ngay cả quản trị viên cũng không biết mật khẩu cuối cùng của người dùng! Khi nhân sự/học sinh tạm nghỉ hoặc ra trường, thực hành vàng là **Vô hiệu hóa (`Disable`)** thay vì xóa ngay lập tức để giữ lại SID phục vụ kiểm toán Event Log và thu hồi dữ liệu; khi nhập sai mật khẩu quá ngưỡng chính sách, tài khoản bị **Khóa (`Locked Out`)** và quản trị viên mở lại bằng `Unlock-ADAccount`!",
          "Ngoài ra, ta có thể giới hạn khung giờ đăng nhập (**Logon Hours** — ví dụ học sinh chỉ đăng nhập phòng máy từ 07:00 đến 17:30) và đặt ngày hết hạn tự động (**Account Expiration**) cho tài khoản học sinh thực tập hoặc khách mời."
        ],
        "versionDiff": "Windows Server 2019/2022/2025 thống nhất quản lý User bằng cả ADUC (`dsa.msc`), ADAC (`dsac.exe`) và PowerShell `New-ADUser / Set-ADUser / Disable-ADAccount / Unlock-ADAccount`; Windows Server 2025 bổ sung **dMSA (Delegated Managed Service Accounts)** cho tài khoản dịch vụ tự động xoay vòng mật khẩu an toàn hơn.",
        "glossary": [
          {
            "en": "UPN (User Principal Name)",
            "vi": "Tên đăng nhập chuẩn dạng `user@domain` dùng cho xác thực hiện đại"
          },
          {
            "en": "SamAccountName",
            "vi": "Tên đăng nhập truyền thống tối đa 20 ký tự (`DOMAIN\\user`)"
          },
          {
            "en": "Account Lockout vs Disable",
            "vi": "Khóa tạm do sai mật khẩu (Lockout) vs Vô hiệu hóa chủ động bởi Admin (Disable)"
          },
          {
            "en": "AD Recycle Bin",
            "vi": "Thùng rác Active Directory khôi phục nguyên vẹn đối tượng + SID bị xóa nhầm"
          }
        ],
        "diagram": {
          "title": "Vòng đời quản trị tài khoản người dùng Active Directory",
          "nodes": [
            "1. Khởi tạo (New-ADUser + Đổi MK lần đầu)",
            "2. Gán OU & Security Group",
            "3. Vận hành (Reset MK / Unlock khi khóa)",
            "4. Nghỉ việc / Ra trường → Disable (Giữ SID)",
            "5. Lưu trữ & Xóa an toàn (AD Recycle Bin)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory (ADUC) → Users",
          "desc": "Tạo User mới, đặt lại mật khẩu giả lập, khóa/mở khóa, vô hiệu hóa và di chuyển giữa các OU — đồng bộ trực tiếp với `Get-ADUser` trong PowerShell Lab!"
        },
        "steps": [
          "Mở thẻ **Active Directory (ADUC)** trong Windows Server Lab, chọn OU `HocSinh` và tạo tài khoản mới `hs_minh`.",
          "Thử bấm **Khóa / Mở khóa** và **Vô hiệu hóa** trên tài khoản vừa tạo để quan sát trạng thái thay đổi.",
          "Chuyển sang PowerShell Lab gõ `Get-ADUser` để xác nhận tài khoản vừa tạo bằng GUI xuất hiện ngay tức thì!"
        ],
        "powershell": {
          "cmd": "New-ADUser -Name \"Tran Van Minh\" -SamAccountName \"hs_minh\" -UserPrincipalName \"hs_minh@school.example\" -Path \"OU=HocSinh,DC=school,DC=example\" -Enabled $true",
          "desc": "Tạo tài khoản Active Directory mới trực tiếp trong OU HocSinh và kích hoạt sẵn sàng sử dụng."
        },
        "realExample": "Đầu năm học mới, nhà trường tiếp nhận 400 học sinh lớp 10: quản trị viên dùng kịch bản PowerShell đọc tệp CSV danh sách giả lập và chạy `New-ADUser` tạo đủ 400 tài khoản vào đúng OU `HocSinh` chỉ trong chưa đầy 10 giây!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trong Windows Server Lab (ADUC), tạo 2 tài khoản giả lập: `gv_huong` trong OU `GiaoVien` và `hs_khang` trong OU `HocSinh`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Dùng PowerShell Lab tạo tài khoản `hc_tuan` vào OU `HanhChinh` bằng `New-ADUser`, sau đó cập nhật thuộc tính phòng ban bằng `Set-ADUser` và kiểm tra lại trong ADUC UI."
        },
        "commonErrors": [
          {
            "err": "Xóa ngay tài khoản `gv_an` rồi tạo lại tài khoản mới cùng tên `gv_an` và thắc mắc vì sao không mở được các thư mục cũ!",
            "fix": "Tài khoản mới mang **SID hoàn toàn mới** khác với SID cũ lưu trong quyền NTFS! Luôn **Disable** thay vì xóa ngay, hoặc bật **AD Recycle Bin** để khôi phục đúng SID cũ."
          },
          {
            "err": "Tích chọn \"Password never expires\" cho toàn bộ người dùng để \"đỡ phải đổi mật khẩu\".",
            "fix": "Chỉ cân nhắc cho tài khoản dịch vụ đặc biệt (tốt nhất dùng gMSA/dMSA); tài khoản người dùng cần tuân thủ chính sách mật khẩu mạnh."
          }
        ],
        "securityNotes": "Luôn kiểm tra kỹ khi có tài khoản bị `Locked Out` liên tục — đó có thể là dấu hiệu tấn công dò mật khẩu (Password Spraying / Brute Force) hoặc một máy tính cũ còn lưu mật khẩu cũ đang tự kết nối lại!",
        "quiz": [
          {
            "q": "Nếu xóa một tài khoản `gv_hoa` trong Active Directory rồi tạo lại ngay tài khoản mới có CÙNG TÊN `gv_hoa`, tài khoản mới có tự động giữ lại toàn bộ quyền truy cập thư mục NTFS cũ không?",
            "opts": [
              "Không! Vì tài khoản mới được cấp một mã định danh **SID hoàn toàn mới** khác với SID cũ lưu trong ACL của thư mục",
              "Có, tự động giữ 100% quyền cũ",
              "Chỉ giữ quyền đọc",
              "Windows cấm tạo lại tên đó mãi mãi"
            ],
            "ans": 0,
            "exp": "Quyền NTFS và thành viên nhóm gắn với SID chứ không gắn với chuỗi tên đăng nhập."
          },
          {
            "q": "Định dạng tên đăng nhập **UPN (User Principal Name)** của tài khoản `hs_an` trong miền `school.example` là gì?",
            "opts": [
              "`hs_an@school.example`",
              "`SCHOOL\\hs_an`",
              "`http://hs_an.school.example`",
              "`192.168.10.10\\hs_an`"
            ],
            "ans": 0,
            "exp": "UPN có dạng email chuẩn hiện đại, còn `SCHOOL\\hs_an` là định dạng SamAccountName truyền thống."
          },
          {
            "q": "Khi một nhân viên nghỉ việc hoặc học sinh đã tốt nghiệp, thao tác đầu tiên ĐÚNG CHUẨN nhất đối với tài khoản AD của họ là gì?",
            "opts": [
              "Vô hiệu hóa tài khoản (`Disable-ADAccount`) để chặn đăng nhập ngay nhưng vẫn giữ nguyên SID, dữ liệu và nhật ký kiểm toán",
              "Xóa vĩnh viễn ngay lập tức",
              "Đổi tên tài khoản đó cho người mới dùng chung",
              "Để nguyên trạng thái hoạt động"
            ],
            "ans": 0,
            "exp": "Disable trước, lưu trữ/bàn giao xong dữ liệu rồi mới xóa theo chính sách lưu trữ."
          },
          {
            "q": "Tùy chọn bảo mật nào nên được tích chọn khi tạo mới tài khoản cho người dùng cuối để đảm bảo ngay cả quản trị viên cũng không biết mật khẩu sử dụng thực tế?",
            "opts": [
              "User must change password at next logon",
              "Password never expires",
              "User cannot change password",
              "Store password using reversible encryption"
            ],
            "ans": 0,
            "exp": "Buộc người dùng tự đặt mật khẩu bí mật riêng ngay lần đăng nhập đầu tiên."
          },
          {
            "q": "Sự khác nhau giữa tài khoản bị **Locked Out** và tài khoản bị **Disabled** là gì?",
            "opts": [
              "`Locked Out` là trạng thái hệ thống tự khóa tạm do nhập sai mật khẩu quá số lần cho phép; `Disabled` là trạng thái quản trị viên chủ động tắt tài khoản",
              "Hai trạng thái hoàn toàn giống nhau",
              "`Locked Out` tự động xóa dữ liệu người dùng",
              "`Disabled` chỉ kéo dài 15 phút"
            ],
            "ans": 0,
            "exp": "Dùng `Unlock-ADAccount` để mở khóa tài khoản bị Lockout."
          },
          {
            "q": "Tính năng nào trong Active Directory Administrative Center (ADAC) giúp khôi phục nguyên vẹn tài khoản User bị xóa nhầm (giữ nguyên SID và toàn bộ thành viên Group)?",
            "opts": [
              "Active Directory Recycle Bin",
              "Windows Disk Cleanup",
              "DHCP Lease",
              "IIS Cache"
            ],
            "ans": 0,
            "exp": "Bật AD Recycle Bin là việc nên làm ngay khi xây dựng Forest mới (lưu ý: đã bật thì không tắt lại được)."
          },
          {
            "q": "Thuộc tính **Logon Hours** trên User Account dùng để kiểm soát điều gì?",
            "opts": [
              "Khung giờ và các ngày trong tuần mà người dùng được phép đăng nhập vào hệ thống Domain",
              "Tốc độ tải xuống Internet",
              "Số lần được in tài liệu",
              "Độ sáng màn hình máy trạm"
            ],
            "ans": 0,
            "exp": "Rất hữu ích cho phòng máy học sinh hoặc nhân viên làm theo ca cố định."
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo mới một tài khoản người dùng Active Directory?",
            "opts": [
              "`New-ADUser`",
              "`Create-UserAD`",
              "`Add-Account`",
              "`Insert-ADUser`"
            ],
            "ans": 0,
            "exp": "`New-ADUser` hỗ trợ truyền đầy đủ tên, UPN, đường dẫn OU và mật khẩu."
          },
          {
            "q": "Khi dùng lệnh `New-ADUser` mà KHÔNG truyền tham số `-Enabled $true` và `-AccountPassword`, trạng thái mặc định của tài khoản vừa tạo là gì?",
            "opts": [
              "Tài khoản được tạo ở trạng thái **Disabled** (chưa thể đăng nhập cho tới khi đặt mật khẩu và bật Enabled)",
              "Hoạt động ngay không cần mật khẩu",
              "Tự động thành Domain Admin",
              "Tự động bị xóa sau 5 phút"
            ],
            "ans": 0,
            "exp": "Cơ chế an toàn mặc định của PowerShell AD tránh tạo tài khoản rỗng mật khẩu đang bật!"
          },
          {
            "q": "Tài khoản đặc biệt **dMSA (Delegated Managed Service Account)** mới trên Windows Server 2025 giúp giải quyết vấn đề bảo mật nào?",
            "opts": [
              "Thay thế tài khoản dịch vụ truyền thống bằng tài khoản tự động quản lý và xoay vòng mật khẩu an toàn, chỉ định rõ máy chủ được phép sử dụng",
              "Cho phép học sinh tự cài game",
              "Bỏ qua mật khẩu màn hình khóa",
              "Tự động tạo email cá nhân"
            ],
            "ans": 0,
            "exp": "dMSA nâng cấp mạnh từ gMSA giúp loại bỏ rủi ro mật khẩu tài khoản dịch vụ tĩnh bị lộ."
          }
        ],
        "summary": "Quản lý chặt vòng đời User Account (UPN, SID, Disable trước khi Delete, Unlock, AD Recycle Bin) là kỹ năng hàng ngày quan trọng nhất của quản trị viên AD."
      },
      {
        "id": 22,
        "title": "Bài 22. Security Group và Distribution Group",
        "simId": "ws-sim-aduc",
        "labModule": "ad",
        "objectives": [
          "Phân biệt chính xác **Security Group (Nhóm bảo mật)** và **Distribution Group (Nhóm phân phối thư)**.",
          "Phân biệt 3 phạm vi nhóm (**Group Scope**): **Domain Local**, **Global** và **Universal**.",
          "Áp dụng chuẩn thiết kế phân quyền vàng của Microsoft: mô hình **AGDLP (Account → Global Group → Domain Local Group → Permission)**!"
        ],
        "coreTheory": [
          "Trong Active Directory có 2 loại nhóm (**Group Type**): **(1) Security Group** có mã SID riêng, dùng để **cấp quyền truy cập thư mục/máy in/ứng dụng** (ACL) và lọc Group Policy (Security Filtering); **(2) Distribution Group** KHÔNG có chức năng phân quyền bảo mật mà chỉ dùng làm danh sách gửi email nhóm (ví dụ `all-teachers@school.example`).",
          "Ba phạm vi nhóm (**Group Scope**): **(1) Global Group (G)**: gom nhóm người dùng cùng vai trò trong cùng Domain (ví dụ `G_GiaoVien`, `G_HocSinh`); **(2) Domain Local Group (DL)**: đại diện cho **quyền trên một tài nguyên cụ thể** trong Domain (ví dụ `DL_TaiLieuGV_Modify`, `DL_TaiLieuGV_Read`); **(3) Universal Group (U)**: dùng trong môi trường nhiều Domain thuộc cùng Forest để gom các Global Group xuyên Domain (lưu thành viên trong Global Catalog).",
          "**Quy tắc vàng AGDLP** (Microsoft Best Practice): ĐỪNG BAO GIỜ cấp quyền thư mục trực tiếp cho từng cá nhân rời rạc! Hãy đưa **A (Account)** vào **G (Global Group)** theo chức danh → đưa **G** vào **DL (Domain Local Group)** theo tài nguyên → cấp **P (Permission)** trên thư mục cho **DL**! Khi một giáo viên chuyển tổ hoặc nghỉ việc, chỉ cần đổi thành viên nhóm trong AD mà không bao giờ phải đụng vào quyền hàng trăm thư mục!"
        ],
        "versionDiff": "Các khái niệm Security/Distribution Group, 3 phạm vi Domain Local/Global/Universal và mô hình AGDLP (hoặc AGUDLP cho đa Domain) hoàn toàn nhất quán trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Security Group",
            "vi": "Nhóm bảo mật có SID dùng để cấp quyền truy cập tài nguyên và áp dụng GPO"
          },
          {
            "en": "Distribution Group",
            "vi": "Nhóm danh sách phân phối email, không dùng để cấp quyền NTFS/Share"
          },
          {
            "en": "AGDLP",
            "vi": "Mô hình phân quyền chuẩn: Account → Global Group → Domain Local Group → Permission"
          },
          {
            "en": "Domain Admins / Enterprise Admins",
            "vi": "Các nhóm đặc quyền tích hợp cao nhất trong Domain và Forest"
          }
        ],
        "diagram": {
          "title": "Mô hình phân quyền chuẩn Microsoft – AGDLP",
          "nodes": [
            "Account (User: gv_lan, gv_hung)",
            "Global Group (G_GiaoVien)",
            "Domain Local Group (DL_DeThi_Modify)",
            "Permission (NTFS Modify trên D:\\DeThi)",
            "Kết quả: Dễ quản trị & kiểm toán!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory (ADUC) → Security Groups",
          "desc": "Tạo Security Group mới, chọn phạm vi Global/DomainLocal, thêm thành viên và kiểm chứng ngay trên File Server!"
        },
        "steps": [
          "Mở thẻ Active Directory trong Windows Server Lab, tạo Security Group `G_ToTinHoc` (phạm vi Global) và thêm `gv_lan` vào nhóm.",
          "Mở PowerShell Lab chạy `Get-ADGroup` và `Add-ADGroupMember -Identity \"G_GiaoVien\" -Members \"gv_huong\"`.",
          "Chuyển sang mô-đun File Server kiểm tra thấy nhóm vừa tạo đã sẵn sàng để gán quyền NTFS/Share!"
        ],
        "powershell": {
          "cmd": "New-ADGroup -Name \"G_ToTinHoc\" -GroupScope Global -GroupCategory Security -Path \"OU=GiaoVien,DC=school,DC=example\"; Add-ADGroupMember -Identity \"G_ToTinHoc\" -Members \"gv_lan\"",
          "desc": "Tạo Security Group phạm vi Global và thêm người dùng vào nhóm bằng PowerShell."
        },
        "realExample": "Trường học `school.example` có 120 học sinh: thay vì gán quyền thư mục `\\FILE01\\BaiTap` cho 120 cá nhân riêng lẻ, SysAdmin đưa toàn bộ vào nhóm `G_HocSinh`, gán vào `DL_BaiTap_Modify` và cấp quyền đúng 1 lần duy nhất!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Tạo 2 Security Group trong Windows Server Lab: `G_CLB_LapTrinh` (Global) và `DL_KhoCode_Modify` (DomainLocal)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Thực hành trọn vẹn quy trình AGDLP trên PowerShell Lab: tạo User `hs_nam`, tạo nhóm `G_12A1`, thêm `hs_nam` vào `G_12A1` và xác nhận bằng `Get-ADGroup`."
        },
        "commonErrors": [
          {
            "err": "Tạo nhầm **Distribution Group** rồi thắc mắc vì sao không thể chọn nhóm đó trong cửa sổ phân quyền NTFS của File Server!",
            "fix": "Phân quyền tài nguyên BẮT BUỘC phải dùng **Security Group** (có thể chuyển đổi Group Type từ Distribution sang Security trong Properties)."
          },
          {
            "err": "Thêm người dùng thông thường vào nhóm **Domain Admins** chỉ để \"cho mở được thư mục chia sẻ\"!",
            "fix": "Vi phạm nghiêm trọng nguyên tắc đặc quyền tối thiểu — chỉ cấp đúng quyền trên nhóm tài nguyên DL tương ứng!"
          }
        ],
        "securityNotes": "Kiểm soát cực chặt danh sách thành viên các nhóm đặc quyền tích hợp (`Domain Admins`, `Enterprise Admins`, `Schema Admins`, `Backup Operators`); giữ danh sách này tối giản nhất có thể.",
        "quiz": [
          {
            "q": "Loại nhóm nào trong Active Directory có thể dùng để cấp quyền truy cập thư mục NTFS và lọc Group Policy?",
            "opts": [
              "Security Group",
              "Distribution Group",
              "Email Alias Only",
              "Workgroup List"
            ],
            "ans": 0,
            "exp": "Distribution Group chỉ dùng cho hệ thống thư điện tử, không dùng cho ACL bảo mật."
          },
          {
            "q": "Trong mô hình phân quyền khuyến nghị **AGDLP** của Microsoft, thứ tự 4 bước chuẩn là gì?",
            "opts": [
              "Account → Global Group → Domain Local Group → Permission",
              "Account → Permission → Domain Local → Global",
              "Global → Account → Permission → Domain Local",
              "Permission → Account → Global → Domain Local"
            ],
            "ans": 0,
            "exp": "Gom người dùng vào Global Group theo vai trò; gán Global Group vào Domain Local Group gắn với quyền tài nguyên."
          },
          {
            "q": "Phạm vi nhóm (**Group Scope**) nào được dùng để gom các Global Group xuyên qua nhiều Domain khác nhau trong cùng một Forest?",
            "opts": [
              "Universal Group",
              "Local PC Group",
              "Workgroup",
              "Single Scope"
            ],
            "ans": 0,
            "exp": "Danh sách thành viên Universal Group được lưu trong Global Catalog để truy xuất nhanh toàn Forest."
          },
          {
            "q": "Nhóm tích hợp nào sau đây có toàn quyền quản trị trên TOÀN BỘ Forest (mọi Domain trong Forest)?",
            "opts": [
              "Enterprise Admins",
              "Domain Users",
              "Print Operators",
              "Guests"
            ],
            "ans": 0,
            "exp": "Enterprise Admins là nhóm quyền lực nhất trong Forest, chỉ có ở Forest Root Domain."
          },
          {
            "q": "Lệnh PowerShell nào dùng để thêm một người dùng (`hs_an`) vào một Security Group (`G_HocSinh`)?",
            "opts": [
              "`Add-ADGroupMember -Identity \"G_HocSinh\" -Members \"hs_an\"`",
              "`Insert-GroupUser`",
              "`Set-ADUser -Group`",
              "`Join-ADGroup`"
            ],
            "ans": 0,
            "exp": "`Add-ADGroupMember` và `Remove-ADGroupMember` là cặp lệnh chuẩn quản lý thành viên nhóm."
          },
          {
            "q": "Khi bạn thêm một người dùng đang đăng nhập vào một Security Group mới để cấp quyền thư mục, người dùng đó cần làm gì để quyền mới chính thức có hiệu lực?",
            "opts": [
              "Đăng xuất (Sign out) và đăng nhập lại (Sign in) để nhận Kerberos Access Token mới có chứa SID của nhóm vừa thêm!",
              "Chỉ cần đổi hình nền",
              "Đợi 10 giây rồi F5 màn hình Desktop",
              "Tắt màn hình bật lại"
            ],
            "ans": 0,
            "exp": "Access Token chỉ được cấp lúc đăng nhập — đây là câu hỏi thực tế cực hay gặp khi hỗ trợ người dùng!"
          },
          {
            "q": "Vì sao KHÔNG nên cấp quyền NTFS trực tiếp cho từng tài khoản cá nhân trên hàng chục thư mục chia sẻ?",
            "opts": [
              "Khó theo dõi kiểm toán, tốn thời gian cập nhật khi nhân sự đổi phòng ban và dễ để sót quyền thừa gây rò rỉ dữ liệu",
              "Vì Windows cấm cấp quyền cho cá nhân",
              "Vì làm giảm dung lượng ổ cứng đi một nửa",
              "Vì cá nhân không có SID"
            ],
            "ans": 0,
            "exp": "Quản lý quyền qua Security Group (RBAC / AGDLP) sạch và bền vững hơn gấp nhiều lần."
          },
          {
            "q": "Nhóm `Domain Users` mặc định trong Active Directory bao gồm những ai?",
            "opts": [
              "Tự động bao gồm tất cả các tài khoản người dùng bình thường được tạo trong Domain đó",
              "Chỉ bao gồm Administrator",
              "Chỉ bao gồm các máy in",
              "Không chứa ai cả"
            ],
            "ans": 0,
            "exp": "Cẩn thận khi cấp quyền cho `Domain Users` — vì ai trong trường/công ty cũng sẽ truy cập được!"
          },
          {
            "q": "Trong ADUC, nếu lỡ tạo nhầm nhóm loại **Distribution** thay vì **Security**, bạn có thể đổi sang **Security** mà không cần xóa đi tạo lại không?",
            "opts": [
              "Có! Mở Properties của nhóm → đổi Group Type sang **Security** (miễn Domain đang ở mức chức năng Native trở lên)",
              "Không bao giờ đổi được",
              "Phải cài lại Domain Controller",
              "Phải đổi tên Domain"
            ],
            "ans": 0,
            "exp": "Chuyển đổi giữa Distribution và Security rất nhanh gọn."
          },
          {
            "q": "Nhóm đặc quyền tích hợp nào chỉ được cấp cho những kỹ thuật viên cần thực hiện sao lưu và phục hồi máy chủ (nhưng lưu ý vẫn mang quyền rất cao nên cần bảo vệ chặt)?",
            "opts": [
              "Backup Operators",
              "Guests",
              "Users",
              "Remote Management Users"
            ],
            "ans": 0,
            "exp": "Backup Operators có thể đọc/ghi mọi tệp để sao lưu nên cũng cần quản lý chặt như nhóm Tier-0/1."
          }
        ],
        "summary": "Security Group là công cụ phân quyền trung tâm của Windows Server; áp dụng mô hình AGDLP giúp hệ thống phân quyền luôn sạch sẽ, dễ mở rộng và an toàn kiểm toán."
      },
      {
        "id": 23,
        "title": "Bài 23. Organizational Unit – OU",
        "simId": "ws-sim-aduc",
        "labModule": "ad",
        "objectives": [
          "Hiểu bản chất **Organizational Unit (OU)** — đơn vị tổ chức dùng cho 2 mục đích cốt lõi: **liên kết Group Policy (GPO)** và **ủy quyền quản trị (Delegation of Control)**.",
          "Phân biệt rõ **OU** (biểu tượng thư mục có hình sách nhỏ) với **Default Containers** như `Users` và `Computers` (KHÔNG thể liên kết GPO trực tiếp!).",
          "Thiết kế cây cấu trúc OU khoa học cho trường học `school.example` (`BanGiamHieu`, `GiaoVien`, `HocSinh`, `HanhChinh`, `PhongMay01`, `PhongMay02`, `PhongMay03`) kèm tính năng bảo vệ chống xóa nhầm."
        ],
        "coreTheory": [
          "**Organizational Unit (OU)** là \"thư mục chứa logic\" bên trong một Domain dùng để sắp xếp các đối tượng User, Group, Computer và OU con. Khác với Security Group (dùng để cấp quyền tài nguyên ACL), **OU có đúng 2 sứ mệnh chính**: **(1) Là đơn vị nhỏ nhất có thể gắn chính sách Group Policy (GPO)** (ví dụ gắn GPO khóa Control Panel chỉ riêng cho `PhongMay01..03`, không ảnh hưởng `GiaoVien`!); **(2) Cho phép ủy quyền quản trị cục bộ (Delegation of Control)** (ví dụ ủy quyền giáo viên phụ trách phòng máy chỉ được đặt lại mật khẩu học sinh trong OU `HocSinh` mà không cần cấp quyền Domain Admin!).",
          "**Điểm bẫy cực kỳ quan trọng**: Hai mục mặc định `Users` và `Computers` mới tạo sẵn trong ADUC KHÔNG PHẢI là OU — chúng là **Default Containers** nên **KHÔNG THỂ liên kết trực tiếp Group Policy (GPO)**! Vì vậy thực hành chuẩn là tạo cấu trúc OU riêng (như `HocSinh`, `GiaoVien`, `PhongMay01..03`) rồi di chuyển tài khoản người dùng và máy tính vào đúng OU của họ!",
          "Mỗi OU khi tạo mới mặc định bật cờ **\"Protect container from accidental deletion\"** (Chống xóa nhầm) để ngăn quản trị viên lỡ tay nhấn Delete làm bay sạch hàng trăm tài khoản bên trong."
        ],
        "versionDiff": "Cấu trúc OU, cờ chống xóa nhầm (`-ProtectedFromAccidentalDeletion $true`) và quy trình Ủy quyền (Delegation of Control Wizard) đồng nhất trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Organizational Unit (OU)",
            "vi": "Đơn vị tổ chức trong AD dùng để gắn GPO và ủy quyền quản trị"
          },
          {
            "en": "Delegation of Control",
            "vi": "Ủy quyền quản trị giới hạn (như Reset Password) trên một OU cụ thể"
          },
          {
            "en": "Default Container",
            "vi": "Thư mục mặc định (`Users`, `Computers`) trong AD không gắn trực tiếp được GPO"
          },
          {
            "en": "Distinguished Name (DN)",
            "vi": "Đường dẫn định danh đầy đủ của đối tượng trong AD, ví dụ `OU=HocSinh,DC=school,DC=example`"
          }
        ],
        "diagram": {
          "title": "Cây cấu trúc 7 OU chuẩn của Trường học thông minh (school.example)",
          "nodes": [
            "Domain: school.example",
            "OU: BanGiamHieu & HanhChinh",
            "OU: GiaoVien (GPO Giáo viên)",
            "OU: HocSinh (GPO Học sinh + Ủy quyền Reset MK)",
            "OU: PhongMay01 / PhongMay02 / PhongMay03 (GPO Phòng máy)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory (ADUC) → Cây OU",
          "desc": "Tạo OU mới, di chuyển User giữa các OU và xem đường dẫn Distinguished Name (DN) tự động cập nhật."
        },
        "steps": [
          "Mở thẻ **Active Directory (ADUC)** trong Windows Server Lab và kiểm tra đủ 7 OU chuẩn của trường học mẫu.",
          "Thử tạo thêm một OU mới `ThucTapSinh` bằng PowerShell Lab: `New-ADOrganizationalUnit -Name \"ThucTapSinh\"`.",
          "Di chuyển 1 User giữa hai OU trong giao diện ADUC và kiểm tra sự thay đổi trong `Get-ADUser`."
        ],
        "powershell": {
          "cmd": "New-ADOrganizationalUnit -Name \"PhongMay04\" -Path \"DC=school,DC=example\" -ProtectedFromAccidentalDeletion $true",
          "desc": "Tạo một OU mới kèm cờ bảo vệ chống xóa nhầm mặc định."
        },
        "realExample": "Tại trường THPT `school.example`, 120 máy tính học sinh được phân vào 3 OU `PhongMay01`, `PhongMay02`, `PhongMay03`: nhờ đó khi Phòng máy 03 thi tin học cần chặn truy cập Internet tạm thời, quản trị viên chỉ cần gắn GPO vào riêng `PhongMay03` mà không ảnh hưởng Phòng máy 01 và 02!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Dùng PowerShell Lab chạy `Get-ADOrganizationalUnit` kiểm kê danh sách OU hiện có và tạo thêm OU `ThuVien`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Thiết kế sơ đồ phân cấp OU tối ưu (tối đa 3 tầng sâu) cho một doanh nghiệp 200 nhân viên gồm 2 chi nhánh (Hà Nội, TP.HCM), mỗi chi nhánh có 3 phòng ban và máy tính riêng."
        },
        "commonErrors": [
          {
            "err": "Thiết kế cây OU quá sâu 6–7 tầng giống hệt sơ đồ nhân sự giấy khiến khó liên kết GPO và khó tìm đối tượng.",
            "fix": "Chỉ tạo OU khi thực sự cần gắn **GPO khác nhau** hoặc cần **Ủy quyền quản trị khác nhau**; giữ độ sâu lý tưởng ≤ 3–4 tầng."
          },
          {
            "err": "Để nguyên toàn bộ máy trạm mới Join Domain nằm trong container mặc định `Computers` rồi thắc mắc vì sao GPO phòng máy không áp dụng!",
            "fix": "Di chuyển đối tượng Computer vào đúng OU (`PhongMay01..03`) hoặc đổi vị trí mặc định bằng lệnh `redircmp`."
          }
        ],
        "securityNotes": "Tận dụng triệt để **Delegation of Control** trên OU: thay vì trao quyền Domain Admin cho kỹ thuật viên phòng máy, chỉ ủy quyền đúng 2 quyền: *Reset Password/Unlock* trên OU `HocSinh` và *Join Computer* trên OU `PhongMay01..03`!",
        "quiz": [
          {
            "q": "Hai mục đích cốt lõi quan trọng nhất của **Organizational Unit (OU)** trong Active Directory là gì?",
            "opts": [
              "Liên kết chính sách **Group Policy (GPO)** và **Ủy quyền quản trị (Delegation of Control)**",
              "Cấp quyền truy cập thư mục NTFS trực tiếp và gửi email hàng loạt",
              "Thay thế địa chỉ IP và Subnet Mask",
              "Lưu trữ các tệp video bài giảng"
            ],
            "ans": 0,
            "exp": "Cấp quyền thư mục là việc của Security Group; gắn GPO và ủy quyền quản trị là việc của OU!"
          },
          {
            "q": "Sự khác biệt lớn nhất giữa một **OU** và container mặc định **`Computers` / `Users`** trong ADUC là gì?",
            "opts": [
              "Có thể liên kết trực tiếp Group Policy (GPO) vào OU, còn Default Containers (`Users`, `Computers`) KHÔNG thể liên kết trực tiếp GPO",
              "Container `Computers` chứa được 1 triệu máy còn OU chỉ chứa 10 máy",
              "OU không chứa được tài khoản User",
              "Hai loại hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Luôn di chuyển máy tính và người dùng từ container mặc định sang các OU có tổ chức."
          },
          {
            "q": "Một đối tượng User trong Active Directory có thể nằm đồng thời bên trong bao nhiêu OU cùng lúc?",
            "opts": [
              "Chỉ duy nhất **1 OU** tại một thời điểm (nhưng có thể thuộc nhiều Security Group cùng lúc!)",
              "Tối đa 5 OU cùng lúc",
              "Không giới hạn số OU",
              "0 OU"
            ],
            "ans": 0,
            "exp": "Vì OU là cấu trúc cây phân cấp giống thư mục, mỗi đối tượng chỉ có 1 vị trí DN duy nhất."
          },
          {
            "q": "Tùy chọn bảo vệ nào được Microsoft bật mặc định khi tạo OU mới để tránh thảm họa lỡ tay bấm Delete?",
            "opts": [
              "Protect container from accidental deletion (`-ProtectedFromAccidentalDeletion $true`)",
              "Hide from DNS",
              "Read-only Mode",
              "Auto Delete after 30 days"
            ],
            "ans": 0,
            "exp": "Muốn xóa OU đó thật sự, quản trị viên phải bật Advanced Features và chủ động bỏ tích cờ bảo vệ này trước."
          },
          {
            "q": "Đường dẫn **Distinguished Name (DN)** chuẩn của OU `HocSinh` nằm trực tiếp dưới miền `school.example` là gì?",
            "opts": [
              "`OU=HocSinh,DC=school,DC=example`",
              "`CN=HocSinh,IP=192.168.10.10`",
              "`C:\\OU\\HocSinh`",
              "`http://school.example/HocSinh`"
            ],
            "ans": 0,
            "exp": "OU viết tắt bằng `OU=`, các thành phần tên miền viết bằng `DC=` (Domain Component)."
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo mới một Organizational Unit có tên `PhongMay04`?",
            "opts": [
              "`New-ADOrganizationalUnit -Name \"PhongMay04\"`",
              "`New-ADGroup -Name \"PhongMay04\"`",
              "`Add-OUFolder`",
              "`Create-Unit`"
            ],
            "ans": 0,
            "exp": "Thuộc module `ActiveDirectory`."
          },
          {
            "q": "Kỹ thuật viên trực phòng máy chỉ cần quyền đặt lại mật khẩu và mở khóa tài khoản cho học sinh (KHÔNG được chạm vào tài khoản Ban Giám Hiệu). Giải pháp an toàn nhất là gì?",
            "opts": [
              "Dùng **Delegation of Control** cấp riêng quyền Reset Password trên OU `HocSinh` cho tài khoản kỹ thuật viên đó",
              "Thêm kỹ thuật viên vào nhóm `Domain Admins`",
              "Đưa mật khẩu `SCHOOL\\Administrator` cho kỹ thuật viên",
              "Cấp quyền Full Control toàn bộ Forest"
            ],
            "ans": 0,
            "exp": "Ủy quyền ở mức OU thực thi hoàn hảo Nguyên tắc Đặc quyền Tối thiểu."
          },
          {
            "q": "Có thể cấp trực tiếp quyền truy cập thư mục NTFS (trong thẻ Security của File Server) cho một **OU** không?",
            "opts": [
              "Không! Quyền NTFS chỉ cấp được cho các đối tượng có SID (User, Computer, Security Group); muốn cấp quyền hãy dùng **Security Group**",
              "Có, cấp thẳng cho OU bình thường",
              "Chỉ cấp được quyền Read cho OU",
              "Chỉ làm được trên Windows Server 2025"
            ],
            "ans": 0,
            "exp": "Phân biệt rạch ròi vai trò của OU (GPO + Delegation) và Security Group (Permissions) là kiến thức nền tảng cực quan trọng!"
          },
          {
            "q": "Nếu một máy trạm mới vừa Join Domain vào `school.example` mà quản trị viên chưa làm gì thêm, đối tượng máy tính đó mặc định sẽ xuất hiện ở đâu?",
            "opts": [
              "Trong container mặc định `Computers` (cần di chuyển sang `OU=PhongMay01` để nhận GPO phòng máy!)",
              "Tự động vào `OU=BanGiamHieu`",
              "Trong thư mục `Recycle Bin`",
              "Trong DNS Zone"
            ],
            "ans": 0,
            "exp": "Có thể đổi container mặc định sang một OU chuẩn bằng công cụ `redircmp`."
          },
          {
            "q": "Khi thiết kế cây OU cho trường học `school.example`, tại sao nên tách riêng 3 OU `PhongMay01`, `PhongMay02`, `PhongMay03` thay vì gộp chung vào 1 OU duy nhất?",
            "opts": [
              "Cho phép áp dụng linh hoạt các chính sách GPO đặc thù cho từng phòng máy (ví dụ ổ đĩa mạng, máy in mặc định của phòng đó, hoặc chặn Internet khi phòng đó đang kiểm tra)",
              "Vì mỗi OU chỉ chứa tối đa 40 máy",
              "Để tăng tốc độ dây cáp mạng",
              "Vì AD cấm tạo 1 OU chứa trên 50 máy"
            ],
            "ans": 0,
            "exp": "Tổ chức OU phản ánh đúng nhu cầu phân tách chính sách GPO thực tế."
          }
        ],
        "summary": "OU là xương sống tổ chức của Active Directory để áp dụng Group Policy chính xác và ủy quyền quản trị an toàn mà không cần chia thêm Domain."
      },
      {
        "id": 24,
        "title": "Bài 24. Đưa máy trạm Windows 11 vào Domain",
        "simId": "ws-sim-joindomain",
        "labModule": "ad",
        "objectives": [
          "Nắm vững 4 điều kiện tiên quyết để đưa máy trạm **Windows 11 Pro/Enterprise** gia nhập Domain Active Directory thành công ngay lần đầu.",
          "Thực hiện Join Domain bằng cả giao diện Windows 11 (**Settings / `sysdm.cpl`**) và câu lệnh PowerShell (`Add-Computer`).",
          "Chẩn đoán và khắc phục 4 lỗi Join Domain phổ biến nhất (sai DNS, phiên bản Windows 11 Home, lệch đồng hồ Kerberos, sai quyền tài khoản)."
        ],
        "coreTheory": [
          "Để một máy trạm **Windows 11** gia nhập thành công vào miền `school.example` (**Join Domain**), phải thỏa mãn đủ **4 điều kiện bắt buộc**:\n1. **Phiên bản Windows 11 hỗ trợ Domain**: phải là **Windows 11 Pro, Education hoặc Enterprise** (bản **Windows 11 Home KHÔNG HỖ TRỢ Join Domain**!).\n2. **Kết nối mạng & Trỏ DNS đúng về Domain Controller**: máy trạm phải ping/kết nối được DC và **Preferred DNS BẮT BUỘC trỏ về DNS nội bộ (`192.168.10.10`)**, KHÔNG được trỏ ra `8.8.8.8`!\n3. **Thời gian đồng bộ**: đồng hồ không lệch quá 5 phút so với DC.\n4. **Tài khoản có quyền Join Domain**: tài khoản Domain Admin hoặc tài khoản được ủy quyền trên OU (mặc định tài khoản `Authenticated Users` được phép Join tối đa 10 máy — khuyến nghị bảo mật đặt giới hạn này về `0` và chỉ ủy quyền cho kỹ thuật viên IT!).",
          "Khi Join Domain thành công, một đối tượng **Computer Account** mới xuất hiện trong Active Directory, máy trạm khởi động lại và ở màn hình đăng nhập Windows 11 chọn **\"Other user\"** để đăng nhập bằng tài khoản Domain (`an.hs@school.example` hoặc `SCHOOL\\an.hs`)!",
          "Sau khi Join Domain, quản trị viên mở ADUC kéo đối tượng máy tính đó từ container `Computers` vào đúng OU (ví dụ `PhongMay01`) để máy tự động nhận toàn bộ Group Policy của phòng máy."
        ],
        "versionDiff": "Trên Windows 11, Microsoft có giao diện Settings mới (*Settings → System → About → Domain or workgroup* hoặc *Accounts → Access work or school → Join this device to a local Active Directory domain*), đồng thời vẫn giữ hộp thoại kinh điển **`sysdm.cpl`** (nhanh và ổn định nhất cho kỹ thuật viên) cùng lệnh PowerShell `Add-Computer`!",
        "glossary": [
          {
            "en": "Domain Join",
            "vi": "Quá trình kết nối máy trạm Windows vào quản lý tập trung của Domain Active Directory"
          },
          {
            "en": "Computer Account",
            "vi": "Đối tượng đại diện cho máy trạm bên trong Active Directory (tự xoay mật khẩu mỗi 30 ngày)"
          },
          {
            "en": "sysdm.cpl",
            "vi": "Lệnh mở nhanh hộp thoại System Properties cổ điển để đổi tên máy và Join Domain"
          },
          {
            "en": "ms-DS-MachineAccountQuota",
            "vi": "Thuộc tính AD quy định số máy tối đa user thường được phép Join Domain (mặc định 10, nên chỉnh về 0)"
          }
        ],
        "diagram": {
          "title": "Quy trình 5 bước đưa máy trạm Windows 11 vào Domain school.example",
          "nodes": [
            "1. Kiểm tra Windows 11 Pro/Edu/Ent",
            "2. Trỏ DNS về DC01 (192.168.10.10)",
            "3. Chạy sysdm.cpl / Add-Computer",
            "4. Xác thực tài khoản có quyền Join",
            "5. Reboot → Chuyển PC vào OU PhongMay01"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Active Directory → Đưa máy trạm Windows 11 vào Domain",
          "desc": "Kiểm tra trực tiếp điều kiện DNS/OS của máy trạm Windows 11 mô phỏng và thực hiện Join Domain thành công!"
        },
        "steps": [
          "Mở mô phỏng **Join Domain Windows 11** bên dưới: thử để DNS là `8.8.8.8` bấm Join để quan sát lỗi `\"An Active Directory Domain Controller could not be contacted\"`.",
          "Đổi DNS sang `192.168.10.10` (DNS nội bộ của `school.example`), chọn phiên bản Windows 11 Pro và thực hiện Join Domain thành công!",
          "Mở thẻ Active Directory trong Windows Server Lab, xác nhận máy trạm mới đã xuất hiện trong danh sách máy tính của Domain."
        ],
        "powershell": {
          "cmd": "Add-Computer -DomainName \"school.example\" -NewName \"PM01-PC05\" -OUPath \"OU=PhongMay01,DC=school,DC=example\" -Restart",
          "desc": "Vừa đổi tên máy trạm Windows 11, vừa Join Domain và đặt thẳng vào đúng OU `PhongMay01` chỉ trong 1 lệnh PowerShell!"
        },
        "realExample": "Triển khai 40 máy trạm Windows 11 Pro cho Phòng máy 01: DHCP tự động cấp sẵn IP + DNS `192.168.10.10`, kỹ thuật viên chạy lệnh `Add-Computer -OUPath \"OU=PhongMay01,...\"` đưa thẳng máy vào đúng OU mà không cần vào ADUC kéo thủ công từng máy!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên Windows Server Lab (thẻ Active Directory), đưa máy trạm `PM02-PC15` gia nhập miền `school.example` vào OU `PhongMay02`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab (tình huống máy trạm không Join Domain được), dùng `ipconfig` và `nslookup` mô phỏng để phát hiện lỗi DNS và khắc phục hoàn toàn."
        },
        "commonErrors": [
          {
            "err": "Báo lỗi *\"An Active Directory Domain Controller (AD DC) for the domain school.example could not be contacted\"* khi bấm Join Domain.",
            "fix": "90% nguyên nhân là máy trạm đang trỏ DNS ra ngoài (`8.8.8.8`) hoặc dịch vụ DNS/AD trên DC01 đang dừng — kiểm tra ngay bằng `ipconfig /all` và `nslookup school.example`!"
          },
          {
            "err": "Máy tính mới mua cài sẵn **Windows 11 Home** không tìm thấy nút Join Domain truyền thống.",
            "fix": "Phải nâng cấp giấy phép lên **Windows 11 Pro / Education / Enterprise** mới hỗ trợ Join Active Directory Domain."
          }
        ],
        "securityNotes": "Khuyến nghị bảo mật chuẩn CIS/Microsoft: chỉnh thuộc tính AD `ms-DS-MachineAccountQuota` từ mặc định `10` về **`0`** để ngăn người dùng thường tự ý Join thiết bị lạ vào Domain (chỉ cho phép quản trị viên hoặc tài khoản được ủy quyền).",
        "quiz": [
          {
            "q": "Phiên bản hệ điều hành máy trạm nào dưới đây **KHÔNG HỖ TRỢ** gia nhập vào Active Directory Domain cục bộ?",
            "opts": [
              "Windows 11 Home",
              "Windows 11 Pro",
              "Windows 11 Enterprise",
              "Windows 11 Education"
            ],
            "ans": 0,
            "exp": "Bắt buộc phải từ bản Pro trở lên để Join Domain."
          },
          {
            "q": "Nguyên nhân PHỔ BIẾN NHẤT gây ra lỗi *\"An Active Directory Domain Controller for the domain could not be contacted\"* khi thực hiện Join Domain là gì?",
            "opts": [
              "Máy trạm đang trỏ DNS Server ra ngoài Internet (như `8.8.8.8`) thay vì trỏ về DNS nội bộ của Domain Controller",
              "Màn hình máy trạm quá nhỏ",
              "Chưa cài phần mềm Microsoft Word",
              "Chuột không dây hết pin"
            ],
            "ans": 0,
            "exp": "Không tìm thấy bản ghi DNS SRV của miền thì Windows 11 không biết DC nằm ở IP nào!"
          },
          {
            "q": "Lệnh Run nhanh nào trên Windows 11 mở trực tiếp hộp thoại System Properties để đổi tên máy và Join Domain?",
            "opts": [
              "`sysdm.cpl`",
              "`calc.exe`",
              "`mspaint`",
              "`wordpad`"
            ],
            "ans": 0,
            "exp": "`sysdm.cpl` → nút Change là thao tác nhanh quen thuộc của mọi SysAdmin."
          },
          {
            "q": "Lệnh PowerShell nào trên máy trạm Windows 11 cho phép vừa Join Domain, vừa đổi tên máy và đặt thẳng vào đúng OU chỉ định?",
            "opts": [
              "`Add-Computer -DomainName ... -OUPath ... -Restart`",
              "`New-ADUser`",
              "`Install-WindowsFeature`",
              "`Set-DNS`"
            ],
            "ans": 0,
            "exp": "`Add-Computer` cực hữu ích khi tự động hóa triển khai hàng loạt máy phòng tin học."
          },
          {
            "q": "Nếu một máy trạm sau khi Join Domain bị mất quan hệ tin cậy (*\"The trust relationship between this workstation and the primary domain failed\"*), cách khắc phục nhanh bằng PowerShell là gì?",
            "opts": [
              "Chạy `Test-ComputerSecureChannel -Repair` (hoặc gỡ khỏi Domain rồi Join lại)",
              "Cài lại toàn bộ Windows Server",
              "Đổi màn hình",
              "Tắt DHCP Server"
            ],
            "ans": 0,
            "exp": "`Test-ComputerSecureChannel -Repair` thiết lập lại kênh bảo mật mật khẩu Computer Account rất nhanh."
          },
          {
            "q": "Thuộc tính mặc định `ms-DS-MachineAccountQuota = 10` trong Active Directory có ý nghĩa gì và khuyến nghị bảo mật là gì?",
            "opts": [
              "Cho phép mỗi người dùng thường tự Join tối đa 10 máy vào Domain; khuyến nghị bảo mật nên chỉnh về **`0`** và chỉ ủy quyền cho nhóm IT!",
              "Giới hạn toàn trường chỉ được có 10 máy tính",
              "Giới hạn mật khẩu 10 ký tự",
              "Giới hạn 10 nhóm bảo mật"
            ],
            "ans": 0,
            "exp": "Đưa `ms-DS-MachineAccountQuota` về `0` chặn lỗ hổng leo thang đặc quyền liên quan tới máy tính giả mạo."
          },
          {
            "q": "Trên Windows 11, để đăng nhập bằng tài khoản Domain lần đầu tiên sau khi Join Domain và khởi động lại, người dùng nhập tên đăng nhập theo định dạng nào?",
            "opts": [
              "`hs_an@school.example` hoặc `SCHOOL\\hs_an`",
              "Chỉ cần gõ mật khẩu không cần username",
              "`localhost\\hs_an`",
              "`192.168.10.10`"
            ],
            "ans": 0,
            "exp": "Dùng UPN hoặc `NetBIOS\\Username` đều hợp lệ."
          },
          {
            "q": "Mật khẩu nội bộ của đối tượng **Computer Account** (máy trạm đã Join Domain) tự động thay đổi định kỳ bao lâu một lần?",
            "opts": [
              "Mỗi **30 ngày** tự động qua kênh bảo mật với Domain Controller",
              "Không bao giờ đổi",
              "Mỗi 1 phút",
              "Người dùng phải tự nhớ và gõ mỗi sáng"
            ],
            "ans": 0,
            "exp": "Cơ chế tự xoay mật khẩu Computer Account đảm bảo xác thực máy trạm luôn an toàn."
          },
          {
            "q": "Trong quá trình Join Domain, tại sao ta nên kiểm tra kết nối trước bằng lệnh `nslookup school.example`?",
            "opts": [
              "Xác nhận chắc chắn máy trạm phân giải được tên miền AD về đúng địa chỉ IP của Domain Controller (`192.168.10.10`)",
              "Để đo dung lượng ổ C:",
              "Để tạo tài khoản học sinh",
              "Để cập nhật driver âm thanh"
            ],
            "ans": 0,
            "exp": "Nếu `nslookup` trả về NXDOMAIN hoặc trỏ sai IP thì chắc chắn Join Domain sẽ thất bại."
          },
          {
            "q": "Nếu dùng `sysdm.cpl` để Join Domain mà không dùng `-OUPath`, đối tượng máy tính mới sẽ được đặt mặc định ở đâu và cần làm bước gì tiếp theo?",
            "opts": [
              "Đặt trong container mặc định `Computers`; cần vào ADUC di chuyển sang đúng OU (như `PhongMay01`) để nhận GPO phòng máy",
              "Tự động vào `OU=BanGiamHieu`",
              "Không xuất hiện trong AD",
              "Tự động bị vô hiệu hóa"
            ],
            "ans": 0,
            "exp": "Nhớ di chuyển máy vào đúng OU sau khi Join bằng GUI!"
          }
        ],
        "summary": "Join Domain thành công dựa trên 4 yếu tố: Windows 11 Pro/Edu/Ent, DNS trỏ đúng DC nội bộ, đồng hồ đồng bộ và tài khoản đủ quyền — mở cánh cửa quản trị tập trung hoàn toàn qua AD & GPO."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 6 – Quản lý Người dùng và Máy tính",
      "questions": [
        {
          "q": "Tại sao tạo lại một tài khoản User mới trùng tên với tài khoản vừa bị xóa sẽ KHÔNG tự có lại quyền NTFS cũ?",
          "opts": [
            "Vì hệ thống gán quyền NTFS dựa trên mã định danh duy nhất **SID**, mà tài khoản mới có SID hoàn toàn khác",
            "Vì Windows cấm dùng lại tên cũ",
            "Vì ổ đĩa bị khóa",
            "Vì DNS chưa cập nhật"
          ],
          "ans": 0,
          "exp": "Luôn Disable tài khoản trước hoặc bật AD Recycle Bin."
        },
        {
          "q": "Mô hình phân quyền chuẩn khuyến nghị bởi Microsoft trên Active Directory là gì?",
          "opts": [
            "AGDLP (Account → Global Group → Domain Local Group → Permission)",
            "DORA",
            "OSI",
            "RAID"
          ],
          "ans": 0,
          "exp": "AGDLP tách biệt nhóm người dùng và nhóm tài nguyên."
        },
        {
          "q": "Vì sao KHÔNG thể liên kết trực tiếp Group Policy vào mục `Users` và `Computers` mặc định trong ADUC?",
          "opts": [
            "Vì chúng là Default Containers chứ không phải Organizational Unit (OU)",
            "Vì chúng chứa quá nhiều máy",
            "Vì thiếu bản quyền Datacenter",
            "Vì chúng ở ngoài Forest"
          ],
          "ans": 0,
          "exp": "Luôn tạo OU riêng cho từng nhóm người dùng và máy trạm."
        },
        {
          "q": "Phiên bản Windows 11 nào KHÔNG hỗ trợ Join vào Active Directory Domain?",
          "opts": [
            "Windows 11 Home",
            "Windows 11 Pro",
            "Windows 11 Enterprise",
            "Windows 11 Education"
          ],
          "ans": 0,
          "exp": "Cần từ bản Pro trở lên."
        },
        {
          "q": "Lỗi phổ biến nhất khi Join Domain báo không liên lạc được Domain Controller là do đâu?",
          "opts": [
            "Máy trạm trỏ sai DNS Server (trỏ ra ngoài thay vì DNS nội bộ của Domain)",
            "Thiếu loa ngoài",
            "Sai độ phân giải màn hình",
            "Thiếu phần mềm văn phòng"
          ],
          "ans": 0,
          "exp": "Kiểm tra ngay DNS bằng `ipconfig /all` và `nslookup`."
        }
      ]
    }
  },
  {
    "id": 7,
    "title": "Chương 7. Quản trị DNS Server",
    "desc": "Nguyên lý phân giải tên miền DNS, cài đặt DNS Server, Forward & Reverse Lookup Zones và quản trị các bản ghi A, AAAA, CNAME, MX, PTR, SRV.",
    "lessons": [
      {
        "id": 25,
        "title": "Bài 25. Nguyên lý hoạt động của DNS",
        "simId": "ws-sim-dns",
        "labModule": "dns",
        "objectives": [
          "Giải thích chính xác chuỗi phân giải tên miền từ máy trạm Windows 11 qua **DNS Cache**, **tệp `hosts`**, **Recursive Resolver (DNS nội bộ)** đến **Root Hint / TLD / Authoritative Server**.",
          "Phân biệt **Truy vấn Đệ quy (Recursive Query)** và **Truy vấn Lặp (Iterative Query)**.",
          "Hiểu cơ chế **DNS Caching & TTL (Time To Live)** và cách dùng `ipconfig /displaydns`, `ipconfig /flushdns`."
        ],
        "coreTheory": [
          "**DNS (Domain Name System)** là \"danh bạ điện thoại toàn cầu và nội bộ\" dịch tên miền thân thiện con người dễ nhớ (như `portal.school.example`) thành địa chỉ IP máy tính hiểu được (`192.168.10.14`) và ngược lại. DNS hoạt động trên **UDP cổng 53** cho truy vấn chuẩn và **TCP cổng 53** cho phản hồi lớn (> 512 byte không EDNS0) hoặc đồng bộ Zone Transfer.",
          "Trình tự tra cứu tên trên máy trạm Windows: **(1) Local DNS Client Cache** → **(2) Tệp `C:\\Windows\\System32\\drivers\\etc\\hosts`** → **(3) Gửi Truy vấn Đệ quy (Recursive Query)** lên DNS Server nội bộ (`192.168.10.10`). Nếu tên miền là nội bộ (`school.example`), DNS nội bộ (vốn là Authoritative Server của miền đó) trả lời ngay! Nếu là tên miền Internet bên ngoài (như `learn.microsoft.com`), DNS nội bộ chuyển tiếp qua **Forwarder** (như DNS nhà mạng / `1.1.1.1`) hoặc tự thực hiện **Truy vấn Lặp (Iterative Query)** đi hỏi lần lượt **Root Server (`.`) → TLD Server (`.com`) → Authoritative Server (`microsoft.com`)**!",
          "Kết quả sau khi phân giải được lưu tạm vào **DNS Cache** trong khoảng thời gian **TTL (Time To Live)** tính bằng giây để các truy vấn kế tiếp phản hồi trong chưa đầy 1 ms!"
        ],
        "versionDiff": "Windows Server 2022 và 2025 bổ sung hỗ trợ **DNS over HTTPS (DoH)** cho DNS Client (và DNS over TLS/HTTPS cải tiến), tăng cường mã hóa quyền riêng tư truy vấn DNS so với Windows Server 2019.",
        "glossary": [
          {
            "en": "Recursive vs Iterative Query",
            "vi": "Truy vấn đệ quy (Client → DNS Server đòi kết quả cuối) vs Truy vấn lặp (DNS Server hỏi tuần tự Root → TLD → Auth)"
          },
          {
            "en": "Authoritative DNS Server",
            "vi": "Máy chủ DNS nắm giữ bản gốc chính thức của vùng (Zone) tên miền đó"
          },
          {
            "en": "TTL (Time To Live)",
            "vi": "Thời gian (giây) cho phép lưu kết quả phân giải trong bộ nhớ đệm DNS Cache"
          },
          {
            "en": "DNS Forwarder",
            "vi": "Máy chủ DNS cấp trên mà DNS nội bộ nhờ giải đáp hộ các tên miền bên ngoài"
          }
        ],
        "diagram": {
          "title": "Luồng phân giải tên miền DNS (Client ↔ DNS Nội bộ ↔ Forwarder/Root)",
          "nodes": [
            "1. Client kiểm tra Cache & hosts",
            "2. Recursive Query (UDP 53) → DNS01",
            "3. Miền nội bộ? → Trả lời ngay!",
            "4. Miền ngoài? → Hỏi Forwarder / Root → TLD → Auth",
            "5. Lưu Cache theo TTL & Trả IP về Client"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → DNS Server → Công cụ truy vấn & Luồng phân giải động",
          "desc": "Nhập tên miền nội bộ hoặc ngoài Internet để xem gói tin phân giải chạy từng chặng và quan sát DNS Cache."
        },
        "steps": [
          "Tương tác trên mô phỏng DNS bên dưới: truy vấn `portal.school.example` (miền nội bộ) và `docs.example.org` (miền ngoài qua Forwarder).",
          "Truy vấn lại lần thứ 2 cùng tên miền để thấy phản hồi tức thì từ **DNS Cache (Cache HIT)**!",
          "Thử bấm **Flush DNS Cache** và chạy `nslookup` trong PowerShell Lab."
        ],
        "powershell": {
          "cmd": "Resolve-DnsName -Name \"portal.school.example\" -Server 192.168.10.10; Clear-DnsClientCache",
          "desc": "Phân giải tên miền trực tiếp trên máy chủ DNS chỉ định và xóa bộ nhớ đệm DNS cục bộ."
        },
        "realExample": "Khi đổi địa chỉ IP của trang web trường `portal.school.example` sang máy chủ mới, quản trị viên giảm TTL xuống `300` giây (5 phút) trước ngày chuyển đổi để mọi máy trạm cập nhật IP mới thật nhanh không bị dính cache cũ!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên PowerShell Lab, chạy `nslookup dc01.school.example` và `nslookup portal.school.example` để kiểm tra phản hồi phân giải."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao sau khi sửa IP một bản ghi A trên DNS Server, một số máy trạm vẫn còn truy cập vào IP cũ trong 15–30 phút và nêu 2 cách xử lý."
        },
        "commonErrors": [
          {
            "err": "Quên rằng máy trạm còn lưu bản ghi cũ trong tệp `hosts` cục bộ, ghi đè lên cả kết quả mới từ DNS Server!",
            "fix": "Kiểm tra `C:\\Windows\\System32\\drivers\\etc\\hosts` nếu thấy riêng 1 máy phân giải ra IP lạ khác toàn bộ các máy còn lại."
          },
          {
            "err": "Chặn mất TCP 53 trên Firewall, chỉ mở mỗi UDP 53.",
            "fix": "Mở cả **UDP 53** và **TCP 53** cho máy chủ DNS (TCP 53 dùng cho DNSSEC, gói lớn và Zone Transfer)."
          }
        ],
        "securityNotes": "Không bao giờ mở dịch vụ DNS nội bộ thành **Open Resolver** công khai ra Internet (dễ bị lợi dụng làm công cụ tấn công khuếch đại DDoS DNS Amplification!).",
        "quiz": [
          {
            "q": "Số hiệu cổng và giao thức chuẩn của dịch vụ **DNS** là gì?",
            "opts": [
              "UDP 53 (truy vấn chuẩn) và TCP 53 (Zone Transfer / phản hồi lớn / DNSSEC)",
              "TCP 80 và TCP 443",
              "UDP 67 và UDP 68",
              "TCP 445"
            ],
            "ans": 0,
            "exp": "DNS sử dụng cả UDP 53 và TCP 53."
          },
          {
            "q": "Sự khác nhau giữa **Recursive Query (Truy vấn đệ quy)** và **Iterative Query (Truy vấn lặp)** là gì?",
            "opts": [
              "Recursive: Client yêu cầu DNS Server trả về câu trả lời cuối cùng (hoặc lỗi); Iterative: DNS Server đi hỏi lần lượt từng cấp (Root → TLD → Authoritative) nhận chỉ dẫn tiếp theo",
              "Hai loại hoàn toàn giống nhau",
              "Recursive chỉ dùng cho IPv6",
              "Iterative chỉ dùng cho tệp hosts"
            ],
            "ans": 0,
            "exp": "Client luôn gửi Recursive Query lên DNS Resolver của mình."
          },
          {
            "q": "Giá trị **TTL (Time To Live)** gắn trên một bản ghi DNS quy định điều gì?",
            "opts": [
              "Thời gian tối đa (tính bằng giây) mà máy trạm hoặc DNS khác được phép lưu bản ghi đó trong bộ nhớ đệm Cache trước khi hỏi lại",
              "Số lượng máy tính được phép truy cập website",
              "Tốc độ đường truyền cáp quang",
              "Kích thước tệp tin trang web"
            ],
            "ans": 0,
            "exp": "Giảm TTL trước khi di chuyển máy chủ giúp chuyển đổi IP mượt mà không bị chờ cache cũ."
          },
          {
            "q": "Lệnh nào trên Windows xóa sạch bộ nhớ đệm phân giải tên miền cục bộ (DNS Client Cache)?",
            "opts": [
              "`ipconfig /flushdns` (hoặc PowerShell `Clear-DnsClientCache`)",
              "`ipconfig /release`",
              "`ping /clear`",
              "`net stop dhcp`"
            ],
            "ans": 0,
            "exp": "Rất hữu ích khi vừa cập nhật bản ghi DNS mới và muốn máy trạm nhận ngay."
          },
          {
            "q": "Khi máy trạm Windows phân giải một tên miền, nó kiểm tra nguồn nào TRƯỚC khi gửi truy vấn ra DNS Server?",
            "opts": [
              "DNS Client Cache cục bộ và tệp `C:\\Windows\\System32\\drivers\\etc\\hosts`",
              "Máy chủ Root DNS ở nước ngoài",
              "Bảng DHCP Lease",
              "File Server SMB"
            ],
            "ans": 0,
            "exp": "Nếu tệp `hosts` có dòng ánh xạ cứng, Windows sẽ ưu tiên dùng dòng đó trước khi hỏi DNS Server!"
          },
          {
            "q": "Cấu hình **DNS Forwarder** trên máy chủ DNS nội bộ `DC01` có tác dụng gì?",
            "opts": [
              "Chuyển tiếp các truy vấn tên miền Internet bên ngoài (không thuộc vùng nội bộ `school.example`) lên máy chủ DNS cấp trên như ISP/1.1.1.1/8.8.8.8 để phân giải nhanh",
              "Xóa toàn bộ tên miền nội bộ",
              "Chặn hoàn toàn Internet",
              "Tự động tạo User Active Directory"
            ],
            "ans": 0,
            "exp": "Forwarder giúp DNS nội bộ vừa quản lý miền nội bộ vừa giải đáp tên miền Internet gọn lẹ."
          },
          {
            "q": "Trong hệ thống phân cấp tên miền toàn cầu, máy chủ đứng ở cấp cao nhất (ký hiệu dấu chấm `.`) gọi là gì?",
            "opts": [
              "Root DNS Server (13 cụm máy chủ gốc A–M trên toàn cầu)",
              "TLD Server",
              "DHCP Server",
              "File Server"
            ],
            "ans": 0,
            "exp": "Root Hints trong Windows Server DNS lưu sẵn danh sách 13 cụm máy chủ gốc này."
          },
          {
            "q": "Công nghệ bảo mật nào trên Windows Server 2022/2025 mã hóa các truy vấn DNS đi qua giao thức HTTPS để chống nghe lén và giả mạo trên đường truyền?",
            "opts": [
              "DoH (DNS over HTTPS)",
              "Telnet DNS",
              "Plain UDP DNS",
              "ARP Cache"
            ],
            "ans": 0,
            "exp": "DoH mã hóa lưu lượng DNS trong kết nối HTTPS TLS 1.3."
          },
          {
            "q": "Vì sao máy chủ DNS nội bộ KHÔNG được phép mở công khai cổng 53 ra Internet như một Open Resolver?",
            "opts": [
              "Kẻ tấn công có thể lợi dụng máy chủ đó để khuếch đại lưu lượng tấn công từ chối dịch vụ (DNS Amplification DDoS) và làm lộ cấu trúc tên miền nội bộ",
              "Vì cổng 53 sẽ tự khóa sau 1 phút",
              "Để tiết kiệm chuột",
              "Vì Windows cấm dùng cổng 53"
            ],
            "ans": 0,
            "exp": "Chỉ cho phép mạng nội bộ truy vấn vào DNS nội bộ."
          },
          {
            "q": "Cmdlet PowerShell hiện đại thay thế cho `nslookup` cũ giúp trả về đối tượng bản ghi DNS rõ ràng là gì?",
            "opts": [
              "`Resolve-DnsName`",
              "`Get-DomainName`",
              "`Ping-DNS`",
              "`Find-IPHost`"
            ],
            "ans": 0,
            "exp": "`Resolve-DnsName -Name portal.school.example -Type A` trả về đối tượng xử lý dễ dàng qua Pipeline."
          }
        ],
        "summary": "DNS là dịch vụ phân giải tên cốt lõi vận hành trên cổng 53 với cơ chế truy vấn đệ quy/lặp, Forwarder và bộ nhớ đệm TTL."
      },
      {
        "id": 26,
        "title": "Bài 26. Cài đặt và cấu hình DNS Server",
        "simId": "ws-sim-dns",
        "labModule": "dns",
        "objectives": [
          "Cài đặt vai trò **DNS Server** (độc lập hoặc tích hợp sẵn cùng AD DS) và hiểu lợi thế vượt trội của **Active Directory-Integrated DNS Zone**.",
          "Cấu hình các thiết lập cốt lõi sau cài đặt: **Forwarders**, **Root Hints**, **Secure Dynamic Updates** và **DNS Aging & Scavenging**.",
          "Hiểu sự khác biệt giữa **Primary Zone**, **Secondary Zone** và **Stub Zone**."
        ],
        "coreTheory": [
          "Khi nâng cấp máy chủ thành Domain Controller, tùy chọn cài kèm **DNS Server** sẽ tạo ra **Active Directory-Integrated Zone**: toàn bộ dữ liệu vùng DNS của `school.example` được lưu thẳng bên trong cơ sở dữ liệu Active Directory (`NTDS.dit`) thay vì tệp văn bản rời! Ba lợi ích cực lớn: **(1) Multi-Master Replication** (sửa bản ghi trên bất kỳ DC nào cũng tự đồng bộ mã hóa sang mọi DC khác); **(2) Secure Dynamic Updates** (chỉ máy tính đã Join Domain hợp lệ mới được tự cập nhật IP của chính nó lên DNS); **(3) Không cần cấu hình Zone Transfer thủ công!**",
          "Với các môi trường cần bản sao DNS chỉ đọc (như máy chủ DNS độc lập không phải DC), ta dùng **Secondary Zone** nhận bản sao định kỳ từ Primary Zone thông qua giao thức **Zone Transfer (AXFR/IXFR trên TCP 53)**. Còn **Stub Zone** chỉ lưu các bản ghi NS/SOA trỏ tới máy chủ Authoritative của miền khác.",
          "Đừng quên cấu hình **DNS Forwarders** (ví dụ `1.1.1.1`, `8.8.8.8` hoặc DNS của ISP) để mọi máy trạm trỏ DNS về `192.168.10.10` vẫn lướt Internet bình thường, và bật **Aging & Scavenging** để tự động dọn dẹp các bản ghi máy trạm cũ đã ngưng hoạt động!"
        ],
        "versionDiff": "Trên Windows Server 2019/2022/2025, `Install-WindowsFeature DNS -IncludeManagementTools` và module `DnsServer` cung cấp toàn bộ lệnh tự động hóa cấu hình Zone, Forwarder, Scavenging và DNS Policies.",
        "glossary": [
          {
            "en": "AD-Integrated Zone",
            "vi": "Vùng DNS lưu trữ trực tiếp trong CSDL Active Directory, hỗ trợ Multi-Master & Secure Update"
          },
          {
            "en": "Secure Dynamic Updates",
            "vi": "Chỉ cho phép máy tính thuộc Domain có xác thực Kerberos tự động cập nhật bản ghi DNS của mình"
          },
          {
            "en": "Zone Transfer (AXFR/IXFR)",
            "vi": "Đồng bộ toàn bộ (AXFR) hoặc phần thay đổi (IXFR) dữ liệu vùng DNS từ Primary sang Secondary"
          },
          {
            "en": "Aging & Scavenging",
            "vi": "Cơ chế tự động dọn dẹp các bản ghi DNS động cũ đã quá hạn không còn sử dụng"
          }
        ],
        "diagram": {
          "title": "Kiến trúc AD-Integrated DNS giữa DC01 và DC02",
          "nodes": [
            "DC01 (AD + DNS Multi-Master)",
            "Đồng bộ AD Replication mã hóa",
            "DC02 (AD + DNS Multi-Master)",
            "Secure Dynamic Updates (Máy trạm Win 11)",
            "DNS Forwarders (Truy vấn Internet)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → DNS Server → Cấu hình Forwarders & Zone",
          "desc": "Cấu hình DNS Forwarder, tạo Zone mới và bật/tắt dịch vụ DNS để xem ảnh hưởng thực tế."
        },
        "steps": [
          "Mở thẻ **DNS Server** trong Windows Server Lab, kiểm tra vùng `school.example` và cấu hình **Forwarder** (`1.1.1.1`).",
          "Kiểm tra trạng thái dịch vụ `DNS` trong Server Manager / PowerShell Lab (`Get-Service DNS`).",
          "Chạy `Get-DnsServerResourceRecord` trên PowerShell Lab để kiểm kê toàn bộ bản ghi đang lưu trong vùng `school.example`."
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name DNS -IncludeManagementTools; Add-DnsServerForwarder -IPAddress 1.1.1.1",
          "desc": "Cài đặt vai trò DNS Server và cấu hình máy chủ chuyển tiếp Forwarder."
        },
        "realExample": "Tại trường học `school.example`, `DC01` lưu vùng AD-Integrated `school.example` bật *Secure only* cho Dynamic Updates và cấu hình Forwarder trỏ ra DNS ISP: máy trạm chỉ cần cấu hình duy nhất 1 DNS (`192.168.10.10`) là vừa đăng nhập Domain nhanh vừa vào web Internet mượt mà!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Mở mô-đun DNS Server trong Windows Server Lab, kiểm tra danh sách Zone hiện có và cấu hình thêm Forwarder `8.8.8.8`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "So sánh 3 điểm vượt trội của **AD-Integrated Primary Zone** so với Standard Primary Zone lưu tệp văn bản `.dns`."
        },
        "commonErrors": [
          {
            "err": "Cho phép Zone Transfer tới \"To any server\" trên máy chủ DNS gây lộ toàn bộ danh sách tên máy chủ và IP nội bộ ra ngoài!",
            "fix": "Giới hạn Zone Transfer chỉ tới các máy chủ Secondary được liệt kê tường minh trong thẻ Name Servers (hoặc dùng AD-Integrated Zone)."
          },
          {
            "err": "Đặt Dynamic Updates ở chế độ \"Nonsecure and secure\" cho miền nội bộ khiến bất kỳ thiết bị lạ nào cắm vào LAN cũng có thể tự đăng ký/ghi đè bản ghi DNS!",
            "fix": "Luôn chọn **\"Secure only\"** cho các AD-Integrated Zones."
          }
        ],
        "securityNotes": "Luôn bật **Secure only** cho Dynamic Updates, tắt Zone Transfer công khai và cân nhắc bật **DNSSEC** + **Response Rate Limiting (RRL)** trên các máy chủ DNS tiếp xúc bên ngoài.",
        "quiz": [
          {
            "q": "Lợi ích bảo mật nổi bật CHỈ CÓ ở **Active Directory-Integrated DNS Zone** so với Standard Primary Zone lưu tệp văn bản là gì?",
            "opts": [
              "Hỗ trợ **Secure Dynamic Updates** (chỉ máy thuộc Domain xác thực hợp lệ mới được cập nhật bản ghi) và đồng bộ mã hóa Multi-Master qua AD Replication",
              "Không cần cổng 53",
              "Tự động tạo website IIS",
              "Tăng gấp đôi RAM máy chủ"
            ],
            "ans": 0,
            "exp": "Lưu vùng DNS trong AD giúp tận dụng toàn bộ cơ chế bảo mật và đồng bộ sẵn có của AD DS."
          },
          {
            "q": "Chế độ Dynamic Updates nào được Microsoft khuyến nghị cho một vùng DNS tích hợp Active Directory (`school.example`)?",
            "opts": [
              "Secure only",
              "Nonsecure and secure",
              "Allow all anonymous",
              "Public write"
            ],
            "ans": 0,
            "exp": "Chế độ \"Secure only\" ngăn thiết bị lạ giả mạo bản ghi DNS trong mạng nội bộ."
          },
          {
            "q": "Cơ chế **Aging and Scavenging** trên Windows Server DNS dùng để giải quyết vấn đề gì?",
            "opts": [
              "Tự động phát hiện và xóa sạch các bản ghi DNS động cũ (stale records) của các máy trạm đã tắt lâu ngày hoặc không còn tồn tại",
              "Xóa các bản ghi tĩnh của máy chủ DC",
              "Tăng kích thước ổ cứng",
              "Đổi tên miền mỗi tuần"
            ],
            "ans": 0,
            "exp": "Lưu ý: Scavenging chỉ tác động lên bản ghi động có dấu thời gian, KHÔNG xóa các bản ghi tĩnh (Static)!"
          },
          {
            "q": "Sự khác biệt giữa **Primary Zone** và **Secondary Zone** là gì?",
            "opts": [
              "Primary Zone là bản gốc cho phép đọc/ghi chỉnh sửa bản ghi; Secondary Zone là bản sao chỉ đọc (Read-only) đồng bộ từ Primary qua Zone Transfer",
              "Secondary Zone cho phép xóa trực tiếp bản ghi",
              "Primary Zone không trả lời truy vấn Client",
              "Hai loại giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Secondary Zone giúp cân bằng tải truy vấn và dự phòng đọc."
          },
          {
            "q": "Giao thức **Zone Transfer (AXFR / IXFR)** đồng bộ dữ liệu giữa Primary DNS và Secondary DNS sử dụng cổng nào?",
            "opts": [
              "TCP 53",
              "UDP 67",
              "TCP 80",
              "UDP 123"
            ],
            "ans": 0,
            "exp": "Vì dữ liệu Zone Transfer có thể rất lớn và cần đảm bảo toàn vẹn, DNS bắt buộc dùng TCP 53."
          },
          {
            "q": "Tùy chọn nguy hiểm nào trong thẻ **Zone Transfers** cần tuyệt đối tránh chọn?",
            "opts": [
              "\"To any server\" (cho phép bất kỳ máy nào yêu cầu tải về toàn bộ danh sách máy chủ và IP nội bộ)",
              "\"Only to servers listed on the Name Servers tab\"",
              "\"Only to the following servers\"",
              "Tắt Zone Transfer khi đã dùng AD-Integrated"
            ],
            "ans": 0,
            "exp": "Cho phép Zone Transfer công khai giúp kẻ tấn công lập bản đồ toàn bộ mạng nội bộ chỉ bằng 1 lệnh!"
          },
          {
            "q": "Khi muốn chuyển tiếp RIÊNG các truy vấn cho miền đối tác `partner.example` thẳng tới DNS của đối tác (`10.50.0.10`), còn mọi miền Internet khác vẫn dùng Forwarder mặc định, ta cấu hình tính năng nào?",
            "opts": [
              "Conditional Forwarder (Chuyển tiếp có điều kiện)",
              "Reverse Zone",
              "DHCP Scope",
              "Stub Printer"
            ],
            "ans": 0,
            "exp": "Conditional Forwarder cực kỳ hữu ích khi kết nối VPN/Trust giữa hai tổ chức."
          },
          {
            "q": "**Stub Zone** lưu trữ thông tin gì của một miền DNS khác?",
            "opts": [
              "Chỉ lưu các bản ghi định vị máy chủ DNS (`SOA`, `NS` và `A` glue records) của miền kia để luôn biết địa chỉ mới nhất của máy chủ Authoritative miền đó",
              "Lưu toàn bộ hàng triệu bản ghi A của miền kia",
              "Lưu mật khẩu người dùng",
              "Không lưu bản ghi nào"
            ],
            "ans": 0,
            "exp": "Stub Zone nhẹ hơn nhiều so với Secondary Zone."
          },
          {
            "q": "Lệnh PowerShell nào cấu hình thêm máy chủ DNS chuyển tiếp (`1.1.1.1`) trên Windows Server?",
            "opts": [
              "`Add-DnsServerForwarder -IPAddress 1.1.1.1`",
              "`New-DNSGate 1.1.1.1`",
              "`Set-IPForward 1.1.1.1`",
              "`Install-Forwarder`"
            ],
            "ans": 0,
            "exp": "Thuộc module `DnsServer` chuẩn Microsoft."
          },
          {
            "q": "Vì sao khi cấu hình máy trạm trong mạng AD, ta KHÔNG nên điền `Preferred DNS = 192.168.10.10` và `Alternate DNS = 8.8.8.8`?",
            "opts": [
              "Nếu Windows tạm chuyển sang `8.8.8.8`, mọi truy vấn tên miền nội bộ `school.example` sẽ báo không tồn tại (NXDOMAIN) gây lỗi mất File Server và lỗi GPO ngẫu nhiên!",
              "Vì `8.8.8.8` không tồn tại",
              "Vì card mạng chỉ nhận 1 DNS",
              "Vì làm chậm chuột"
            ],
            "ans": 0,
            "exp": "Cả Preferred và Alternate DNS của máy trạm Domain đều phải là DNS nội bộ (`DC01` và `DC02`), còn Internet giải quyết bằng Forwarders trên DC!"
          }
        ],
        "summary": "AD-Integrated DNS kết hợp Secure Dynamic Updates, Forwarders và Scavenging tạo nên hệ thống phân giải tên miền tự động, dự phòng cao và an toàn cho mạng Windows Server."
      },
      {
        "id": 27,
        "title": "Bài 27. Forward Lookup Zone và Reverse Lookup Zone",
        "simId": "ws-sim-dns",
        "labModule": "dns",
        "objectives": [
          "Phân biệt dứt khoát chức năng của **Forward Lookup Zone** (Tên miền → IP) và **Reverse Lookup Zone** (IP → Tên miền).",
          "Hiểu chính xác cách đặt tên vùng ngược đảo ngược octet kết thúc bằng **`in-addr.arpa`** (IPv4) và **`ip6.arpa`** (IPv6).",
          "Tạo thành công cả Forward Lookup Zone (`school.example`) và Reverse Lookup Zone (`10.168.192.in-addr.arpa`) kèm tự động tạo bản ghi `PTR`."
        ],
        "coreTheory": [
          "**Forward Lookup Zone (Vùng tra cứu xuôi)** là vùng DNS phổ biến nhất, dịch từ **Tên miền (FQDN) → Địa chỉ IP** (ví dụ `file01.school.example` → `192.168.10.13`) thông qua bản ghi `A` (IPv4) và `AAAA` (IPv6). Mọi Domain Active Directory đều bắt buộc có tối thiểu 1 Forward Lookup Zone trùng tên miền AD.",
          "**Reverse Lookup Zone (Vùng tra cứu ngược)** làm chiều ngược lại: dịch từ **Địa chỉ IP → Tên miền (FQDN)** (ví dụ `192.168.10.13` → `file01.school.example`) thông qua bản ghi **`PTR` (Pointer)**. Vì DNS đọc phân cấp từ phải sang trái còn địa chỉ IP phân cấp mạng từ trái sang phải, tên vùng Reverse Lookup cho mạng `192.168.10.0/24` phải viết đảo ngược các octet mạng kèm hậu tố chuẩn **`in-addr.arpa`**: **`10.168.192.in-addr.arpa`** (đối với IPv6 dùng hậu tố **`ip6.arpa`**)!",
          "Tại sao Reverse Lookup Zone rất quan trọng trong quản trị thực tế? Nó giúp `nslookup` hiển thị tên máy chủ DNS thay vì `\"Unknown\"`, giúp các công cụ giám sát Event Log/Firewall hiển thị tên máy chủ rõ ràng thay vì dãy số IP khô khan, và là yêu cầu bắt buộc chống spam đối với máy chủ Email (kiểm tra rDNS)!"
        ],
        "versionDiff": "Trên Windows Server 2019/2022/2025, PowerShell cho phép truyền thẳng `-NetworkId \"192.168.10.0/24\"` vào `Add-DnsServerPrimaryZone` để hệ thống tự động đảo ngược thành `10.168.192.in-addr.arpa` mà không sợ gõ nhầm!",
        "glossary": [
          {
            "en": "Forward Lookup Zone",
            "vi": "Vùng DNS phân giải xuôi từ Tên miền (FQDN) sang địa chỉ IP"
          },
          {
            "en": "Reverse Lookup Zone",
            "vi": "Vùng DNS phân giải ngược từ địa chỉ IP sang Tên miền (FQDN)"
          },
          {
            "en": "in-addr.arpa / ip6.arpa",
            "vi": "Tên miền gốc chuẩn quốc tế dành riêng cho tra cứu ngược IPv4 và IPv6"
          },
          {
            "en": "FQDN (Fully Qualified Domain Name)",
            "vi": "Tên miền đầy đủ gồm Hostname + tên miền (ví dụ `dc01.school.example.`)"
          }
        ],
        "diagram": {
          "title": "Đối chiếu Forward Lookup Zone vs Reverse Lookup Zone",
          "nodes": [
            "Forward Zone: school.example",
            "Bản ghi A: file01 → 192.168.10.13",
            "Reverse Zone: 10.168.192.in-addr.arpa",
            "Bản ghi PTR: 13 → file01.school.example",
            "Ứng dụng: nslookup, Audit Log, Mail rDNS"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → DNS Server → Forward & Reverse Lookup Zones",
          "desc": "Tạo vùng tra cứu xuôi & ngược, tích chọn tự động tạo bản ghi PTR và thử truy vấn ngược bằng IP!"
        },
        "steps": [
          "Mở thẻ **DNS Server** trong Windows Server Lab, quan sát cả hai danh mục `Forward Lookup Zones` (`school.example`) và `Reverse Lookup Zones` (`10.168.192.in-addr.arpa`).",
          "Thử truy vấn ngược `192.168.10.10` để nhận về FQDN `dc01.school.example`.",
          "Tạo thêm một bản ghi A mới `app01` (`192.168.10.25`) có tích tạo kèm PTR rồi kiểm chứng ở cả hai chiều xuôi và ngược!"
        ],
        "powershell": {
          "cmd": "Add-DnsServerPrimaryZone -NetworkId \"192.168.20.0/24\" -ReplicationScope \"Domain\"",
          "desc": "Tạo tự động Reverse Lookup Zone `20.168.192.in-addr.arpa` tích hợp Active Directory chỉ bằng 1 dòng lệnh."
        },
        "realExample": "Khi mở `nslookup` trên máy trạm thấy dòng đầu ghi `Default Server: UnKnown`, quản trị viên lập tức tạo Reverse Lookup Zone `10.168.192.in-addr.arpa` kèm bản ghi PTR cho `192.168.10.10` → mở lại `nslookup` hiện ngay `Default Server: dc01.school.example` cực kỳ chuyên nghiệp!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Xác định tên Reverse Lookup Zone chuẩn `in-addr.arpa` cho 3 mạng: `192.168.20.0/24`, `10.50.0.0/16` và `172.16.5.0/24`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Trong Windows Server Lab (DNS Server), tạo mới Reverse Lookup Zone cho mạng `192.168.20.0/24` và thêm bản ghi `PTR` cho máy `pm01-pc01.school.example` (`192.168.20.101`)."
        },
        "commonErrors": [
          {
            "err": "Tích chọn \"Create associated pointer (PTR) record\" khi tạo bản ghi A nhưng bị báo lỗi không tạo được PTR!",
            "fix": "Bạn phải tạo sẵn **Reverse Lookup Zone** tương ứng với dải mạng của IP đó TRƯỚC thì nút tự tạo bản ghi PTR mới hoạt động."
          },
          {
            "err": "Viết nhầm thứ tự octet trong Reverse Zone thành `192.168.10.in-addr.arpa` thay vì đảo ngược `10.168.192.in-addr.arpa`.",
            "fix": "Luôn đảo ngược các octet mạng (hoặc dùng `-NetworkId` trong PowerShell để tránh nhầm lẫn)."
          }
        ],
        "securityNotes": "Kiểm soát chặt quyền ghi trên Reverse Lookup Zone (chọn `Secure only` cho AD-Integrated Zone) để tránh giả mạo tên máy chủ trong nhật ký giám sát bảo mật (SIEM).",
        "quiz": [
          {
            "q": "Tên chuẩn của **Reverse Lookup Zone** dành cho dải mạng IPv4 `192.168.10.0/24` là gì?",
            "opts": [
              "`10.168.192.in-addr.arpa`",
              "`192.168.10.in-addr.arpa`",
              "`10.168.192.ip6.arpa`",
              "`school.example.reverse`"
            ],
            "ans": 0,
            "exp": "Các octet phần mạng được viết theo thứ tự đảo ngược kèm hậu tố `in-addr.arpa`."
          },
          {
            "q": "Chức năng chính của **Reverse Lookup Zone** là gì?",
            "opts": [
              "Phân giải ngược từ Địa chỉ IP sang Tên miền đầy đủ (FQDN) bằng bản ghi `PTR`",
              "Phân giải từ Tên miền sang IP bằng bản ghi `A`",
              "Cấp phát địa chỉ IP động cho máy trạm",
              "Lưu trữ trang web HTTPS"
            ],
            "ans": 0,
            "exp": "Forward: Tên → IP; Reverse: IP → Tên."
          },
          {
            "q": "Hậu tố tên miền đặc biệt dành cho Reverse Lookup Zone của địa chỉ **IPv6** là gì?",
            "opts": [
              "`ip6.arpa`",
              "`in-addr.arpa`",
              "`ipv6.com`",
              "`v6.local`"
            ],
            "ans": 0,
            "exp": "IPv4 dùng `in-addr.arpa`; IPv6 dùng `ip6.arpa`."
          },
          {
            "q": "Khi chạy `nslookup` trên Windows và thấy dòng đầu báo `Default Server: UnKnown`, nguyên nhân thường gặp nhất là gì?",
            "opts": [
              "Chưa tạo **Reverse Lookup Zone** hoặc thiếu bản ghi **PTR** cho địa chỉ IP của máy chủ DNS đó",
              "Máy chủ DNS đã bị hỏng hoàn toàn",
              "Card mạng bị rút dây",
              "Thiếu bản ghi MX"
            ],
            "ans": 0,
            "exp": "Tạo Reverse Zone + PTR cho IP của DC01 sẽ hiển thị đúng `dc01.school.example`."
          },
          {
            "q": "Loại bản ghi DNS nào được lưu bên trong **Reverse Lookup Zone** để ánh xạ một địa chỉ IP về tên máy chủ?",
            "opts": [
              "`PTR` (Pointer Record)",
              "`A`",
              "`AAAA`",
              "`MX`"
            ],
            "ans": 0,
            "exp": "Bản ghi PTR chỉ tồn tại trong Reverse Lookup Zone."
          },
          {
            "q": "Lệnh PowerShell nào tự động tạo Reverse Lookup Zone AD-Integrated cho mạng `192.168.30.0/24` mà không cần tự đảo tay tên `in-addr.arpa`?",
            "opts": [
              "`Add-DnsServerPrimaryZone -NetworkId \"192.168.30.0/24\" -ReplicationScope \"Domain\"`",
              "`New-ReverseIP 192.168.30.0`",
              "`Set-PtrZone`",
              "`Add-ADReverse`"
            ],
            "ans": 0,
            "exp": "Tham số `-NetworkId` cực tiện và chống lỗi gõ ngược."
          },
          {
            "q": "Vì sao khi tạo mới bản ghi `A` trong Forward Lookup Zone và tích ô *\"Create associated pointer (PTR) record\"*, hệ thống đôi khi báo không thể tạo PTR?",
            "opts": [
              "Vì chưa tồn tại Reverse Lookup Zone tương ứng với dải Subnet của địa chỉ IP đó",
              "Vì bản ghi A không đi kèm PTR được",
              "Vì thiếu quyền IIS",
              "Vì IP không phải số chẵn"
            ],
            "ans": 0,
            "exp": "Phải tạo Reverse Lookup Zone trước."
          },
          {
            "q": "Hệ thống dịch vụ nào trên Internet thường kiểm tra bắt buộc bản ghi Reverse DNS (`PTR`) khớp với tên máy chủ gửi để chống thư rác (Spam)?",
            "opts": [
              "Hệ thống máy chủ Email (Mail Server / SMTP)",
              "Máy in văn phòng",
              "Trình duyệt xem PDF",
              "Phần mềm gõ tiếng Việt"
            ],
            "ans": 0,
            "exp": "Thiếu rDNS/PTR là lý do hàng đầu khiến email gửi đi bị rơi vào mục Spam."
          },
          {
            "q": "Tên chuẩn của Reverse Lookup Zone cho mạng `10.20.0.0/16` là gì?",
            "opts": [
              "`20.10.in-addr.arpa`",
              "`10.20.in-addr.arpa`",
              "`0.20.10.in-addr.arpa`",
              "`10.in-addr.arpa`"
            ],
            "ans": 0,
            "exp": "Phần mạng `/16` có 2 octet `10.20` → đảo thành `20.10.in-addr.arpa`."
          },
          {
            "q": "Trong tên miền đầy đủ FQDN `dc01.school.example`, phần `dc01` và phần `school.example` lần lượt gọi là gì?",
            "opts": [
              "Hostname (`dc01`) và Domain Suffix (`school.example`)",
              "Subnet và Gateway",
              "MAC và IP",
              "OU và Forest"
            ],
            "ans": 0,
            "exp": "Ghép Hostname + Domain Suffix tạo thành FQDN duy nhất."
          }
        ],
        "summary": "Forward Lookup Zone giải quyết bài toán Tên → IP và Reverse Lookup Zone (`in-addr.arpa`) giải quyết bài toán IP → Tên, hoàn thiện cặp tra cứu hai chiều chuẩn mực cho hạ tầng doanh nghiệp."
      },
      {
        "id": 28,
        "title": "Bài 28. Quản lý bản ghi A, AAAA, CNAME, MX, PTR và SRV",
        "simId": "ws-sim-dns",
        "labModule": "dns",
        "objectives": [
          "Phân biệt chính xác chức năng, cấu trúc và tình huống sử dụng của 8 loại bản ghi DNS thiết yếu: **`A`, `AAAA`, `CNAME`, `MX`, `PTR`, `SRV`, `NS`, `SOA`**.",
          "Tạo, chỉnh sửa và kiểm chứng các bản ghi DNS bằng cả giao diện DNS Manager lẫn PowerShell (`Add-DnsServerResourceRecordA`, `...CName`, `...MX`, `...Ptr`).",
          "Hiểu vai trò đặc biệt của bản ghi **`SRV`** trong việc giúp máy trạm tự động định vị Domain Controller (`_ldap._tcp`, `_kerberos._tcp`)."
        ],
        "coreTheory": [
          "Mỗi loại bản ghi tài nguyên DNS (**Resource Record**) đảm nhận một nhiệm vụ riêng cực kỳ rõ ràng:\n• **`A` (Host IPv4)**: ánh xạ tên miền → địa chỉ IPv4 (ví dụ `web01.school.example → 192.168.10.14`).\n• **`AAAA` (Host IPv6)**: ánh xạ tên miền → địa chỉ IPv6 128-bit (ví dụ `web01 → fd00:10::14`).\n• **`CNAME` (Canonical Name / Bí danh)**: ánh xạ một tên bí danh sang một tên miền khác (ví dụ `www.school.example → web01.school.example` — khi đổi IP của `web01`, mọi `CNAME` trỏ tới nó tự cập nhật theo!).\n• **`MX` (Mail Exchanger)**: chỉ định máy chủ nhận Email cho tên miền kèm số độ ưu tiên (**Priority càng NHỎ độ ưu tiên càng CAO**, ví dụ Priority `10` ưu tiên hơn `20`!).\n• **`PTR` (Pointer)**: ánh xạ ngược IP → FQDN trong Reverse Lookup Zone.\n• **`SRV` (Service Locator)**: định vị **máy chủ + số cổng** cung cấp một dịch vụ cụ thể (sống còn với Active Directory: `_ldap._tcp.dc._msdcs.school.example` trỏ tới `dc01.school.example` cổng `389`!).",
          "Ngoài ra, mỗi Zone luôn tự có 2 bản ghi quản trị gốc: **`SOA` (Start of Authority)** lưu tên máy chủ chính, số phiên bản Serial Number và thông số Refresh/Retry/Expire; **`NS` (Name Server)** liệt kê các máy chủ DNS có thẩm quyền quản lý vùng đó."
        ],
        "versionDiff": "Các loại bản ghi chuẩn RFC (`A`, `AAAA`, `CNAME`, `MX`, `PTR`, `SRV`, `TXT`, `NS`, `SOA`) và bộ lệnh `Add-DnsServerResourceRecord*` hoàn toàn thống nhất trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "A / AAAA Record",
            "vi": "Bản ghi ánh xạ tên máy chủ sang địa chỉ IPv4 (A) hoặc IPv6 (AAAA)"
          },
          {
            "en": "CNAME (Alias)",
            "vi": "Bản ghi bí danh trỏ từ một tên miền sang một tên miền chuẩn khác"
          },
          {
            "en": "MX Record & Priority",
            "vi": "Bản ghi định tuyến máy chủ Email (giá trị ưu tiên càng nhỏ càng được ưu tiên)"
          },
          {
            "en": "SRV Record",
            "vi": "Bản ghi định vị dịch vụ kèm số cổng — không thể thiếu cho Active Directory"
          }
        ],
        "diagram": {
          "title": "Bản đồ 6 loại bản ghi DNS cốt lõi trong school.example",
          "nodes": [
            "A: web01 → 192.168.10.14",
            "AAAA: web01 → fd00:10::14",
            "CNAME: portal → web01.school.example",
            "MX (10): school.example → mail.school.example",
            "PTR: 14 → web01.school.example",
            "SRV: _kerberos._tcp → dc01:88"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → DNS Server → Quản lý Resource Records",
          "desc": "Thêm trực tiếp bản ghi A, AAAA, CNAME, MX, PTR, SRV rồi truy vấn ngay để kiểm chứng độ chính xác!"
        },
        "steps": [
          "Mở thẻ **DNS Server** trong Windows Server Lab, thêm 1 bản ghi `A` cho `lms` → `192.168.10.14` và 1 bản ghi `CNAME` cho `hoctap` → `lms.school.example`.",
          "Chạy truy vấn `hoctap.school.example` để thấy quá trình DNS giải CNAME → A → `192.168.10.14`!",
          "Kiểm tra bản ghi `SRV` (`_ldap._tcp`, `_kerberos._tcp`) và chạy `Get-DnsServerResourceRecord` trên PowerShell Lab."
        ],
        "powershell": {
          "cmd": "Add-DnsServerResourceRecordA -ZoneName \"school.example\" -Name \"lms\" -IPv4Address \"192.168.10.14\" -CreatePtr; Add-DnsServerResourceRecordCName -ZoneName \"school.example\" -Name \"hoctap\" -HostNameAlias \"lms.school.example\"",
          "desc": "Tạo bản ghi A (kèm PTR) và bản ghi bí danh CNAME bằng PowerShell."
        },
        "realExample": "Trường học chạy 3 website (Cổng thông tin, Thư viện số, Thi trực tuyến) trên cùng 1 máy chủ `web01.school.example`: SysAdmin chỉ tạo 1 bản ghi `A` cho `web01` và 3 bản ghi `CNAME` (`portal`, `thuvien`, `thi`) trỏ về `web01` — sau này nâng cấp đổi IP `web01`, chỉ sửa ĐÚNG 1 chỗ là cả 3 website đều cập nhật!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Thêm đủ 4 loại bản ghi (`A`, `AAAA`, `CNAME`, `MX`) vào vùng `school.example` trong Windows Server Lab và kiểm tra bằng công cụ truy vấn DNS."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab (tình huống DNS không phân giải được trang web nội bộ), tìm ra bản ghi bị sai IP hoặc thiếu CNAME và sửa đúng để vượt qua bài kiểm tra."
        },
        "commonErrors": [
          {
            "err": "Tạo bản ghi `CNAME` trùng tên ngay tại đỉnh vùng (Zone Apex, ví dụ tạo CNAME cho chính `school.example`) — vi phạm chuẩn RFC 1034!",
            "fix": "Chuẩn DNS cấm đặt CNAME cùng tên với bản ghi SOA/NS tại gốc Zone; tại gốc Zone hãy dùng bản ghi `A/AAAA` (hoặc ALIAS trên DNS đám mây)."
          },
          {
            "err": "Hiểu ngược độ ưu tiên MX: đặt Priority `100` cho máy chủ Mail chính và `10` cho máy chủ Mail dự phòng!",
            "fix": "Với bản ghi `MX`, **số càng NHỎ ưu tiên càng CAO** (`10` luôn được thử gửi thư trước `20` hoặc `100`)."
          }
        ],
        "securityNotes": "Khi triển khai Email thật, ngoài bản ghi `MX`, luôn cấu hình đầy đủ bộ 3 bản ghi `TXT` chống giả mạo email: **SPF**, **DKIM** và **DMARC**!",
        "quiz": [
          {
            "q": "Loại bản ghi DNS nào ánh xạ tên máy chủ sang địa chỉ **IPv6** 128-bit?",
            "opts": [
              "`AAAA`",
              "`A`",
              "`CNAME`",
              "`PTR`"
            ],
            "ans": 0,
            "exp": "`A` dùng cho IPv4 (32-bit); `AAAA` (gấp 4 lần 32-bit = 128-bit) dùng cho IPv6!"
          },
          {
            "q": "Bản ghi DNS nào cho phép đặt một tên bí danh (`www.school.example`) trỏ tới một tên máy chủ chính (`web01.school.example`)?",
            "opts": [
              "`CNAME`",
              "`PTR`",
              "`MX`",
              "`SRV`"
            ],
            "ans": 0,
            "exp": "CNAME giúp quản lý nhiều tên dịch vụ trỏ về cùng một máy chủ cực gọn."
          },
          {
            "q": "Loại bản ghi DNS nào đóng vai trò SỐNG CÒN giúp máy trạm Windows 11 tự tìm ra Domain Controller cung cấp dịch vụ LDAP (389) và Kerberos (88)?",
            "opts": [
              "`SRV` (Service Record)",
              "`MX`",
              "`TXT`",
              "`AAAA`"
            ],
            "ans": 0,
            "exp": "Thiếu các bản ghi SRV trong `_msdcs`, máy trạm không thể Join Domain hoặc đăng nhập AD!"
          },
          {
            "q": "Một tên miền có 2 bản ghi `MX`: `mail1` có Priority = `10` và `mail2` có Priority = `20`. Máy chủ nào được ưu tiên nhận Email trước?",
            "opts": [
              "`mail1` (Priority `10` — số càng nhỏ độ ưu tiên càng cao!)",
              "`mail2` (Priority `20`)",
              "Ngẫu nhiên 50/50",
              "Cả hai đều bị bỏ qua"
            ],
            "ans": 0,
            "exp": "Chỉ khi `mail1` không phản hồi, máy gửi mới thử sang `mail2` (Priority 20)."
          },
          {
            "q": "Theo chuẩn DNS (RFC 1034), vì sao KHÔNG được tạo bản ghi `CNAME` cho chính tên gốc của Zone (ví dụ chính `school.example`)?",
            "opts": [
              "Vì một bản ghi CNAME không được phép tồn tại song song cùng tên với bất kỳ bản ghi nào khác (mà gốc Zone bắt buộc có `SOA` và `NS`)",
              "Vì CNAME không cho phép chứa dấu chấm",
              "Vì Windows Server không hỗ trợ CNAME",
              "Vì CNAME chỉ chạy với IPv6"
            ],
            "ans": 0,
            "exp": "Tại Zone Apex chỉ dùng `A`/`AAAA`, còn `CNAME` dùng cho tên miền con như `www`, `portal`."
          },
          {
            "q": "Bản ghi **`SOA` (Start of Authority)** ở đầu mỗi DNS Zone chứa thông số nào để Secondary DNS biết Zone vừa có thay đổi cần đồng bộ?",
            "opts": [
              "Serial Number (tự tăng lên mỗi khi có chỉnh sửa trên Primary Zone)",
              "Địa chỉ MAC của máy trạm",
              "Mật khẩu Administrator",
              "Số lượng người dùng AD"
            ],
            "ans": 0,
            "exp": "Khi Serial Number trên Primary lớn hơn Secondary, quá trình Zone Transfer được kích hoạt."
          },
          {
            "q": "Loại bản ghi nào thường dùng để lưu chuỗi xác thực quyền sở hữu tên miền và chính sách chống giả mạo email (SPF, DKIM, DMARC)?",
            "opts": [
              "`TXT`",
              "`PTR`",
              "`SRV`",
              "`A`"
            ],
            "ans": 0,
            "exp": "Bản ghi TXT lưu văn bản cấu hình bảo mật và xác minh tên miền."
          },
          {
            "q": "Nếu bạn có 1 bản ghi `A` cho `web01 → 192.168.10.14` và 4 bản ghi `CNAME` (`www`, `portal`, `lms`, `thuvien`) đều trỏ về `web01.school.example`, khi chuyển máy chủ Web sang IP `192.168.10.99`, bạn cần sửa bao nhiêu bản ghi DNS?",
            "opts": [
              "Chỉ cần sửa ĐÚNG 1 bản ghi `A` của `web01` sang `.99` (và PTR nếu có); cả 4 CNAME tự động theo IP mới!",
              "Phải sửa cả 5 bản ghi",
              "Phải xóa hết Zone tạo lại",
              "Phải đổi tên Domain"
            ],
            "ans": 0,
            "exp": "Đây chính là lợi ích quản trị tuyệt vời của CNAME."
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo một bản ghi `A` mới kèm tự động tạo bản ghi `PTR` trên Windows Server DNS?",
            "opts": [
              "`Add-DnsServerResourceRecordA -ZoneName ... -Name ... -IPv4Address ... -CreatePtr`",
              "`New-DNSRecord -All`",
              "`Set-ADHost`",
              "`Add-IPTable`"
            ],
            "ans": 0,
            "exp": "Tham số `-CreatePtr` tự động thêm bản ghi ngược nếu Reverse Zone đã tồn tại."
          },
          {
            "q": "Khi muốn trỏ một máy chủ Web sử dụng cân bằng tải đơn giản kiểu **DNS Round Robin**, bạn cấu hình các bản ghi DNS thế nào?",
            "opts": [
              "Tạo nhiều bản ghi `A` cùng tên (ví dụ `web.school.example`) nhưng trỏ tới các địa chỉ IP khác nhau của các máy chủ Web",
              "Tạo nhiều bản ghi PTR trùng nhau",
              "Xóa bản ghi SOA",
              "Tạo CNAME trỏ vòng về chính nó"
            ],
            "ans": 0,
            "exp": "DNS Round Robin quay vòng trả về các IP khác nhau cho từng lượt truy vấn (lưu ý: không tự kiểm tra health-check như Load Balancer chuyên dụng)."
          }
        ],
        "summary": "Thành thạo 6 bản ghi vàng A, AAAA, CNAME, MX, PTR, SRV giúp bạn cấu hình chuẩn xác từ Active Directory, Web IIS cho tới hệ thống Email doanh nghiệp."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 7 – Quản trị DNS Server",
      "questions": [
        {
          "q": "DNS sử dụng giao thức và cổng chuẩn nào?",
          "opts": [
            "UDP 53 (truy vấn chuẩn) và TCP 53 (Zone Transfer / gói lớn)",
            "TCP 445",
            "UDP 67/68",
            "TCP 3389"
          ],
          "ans": 0,
          "exp": "Luôn mở cả UDP 53 và TCP 53 cho DNS Server nội bộ."
        },
        {
          "q": "Tên Reverse Lookup Zone chuẩn của mạng `192.168.50.0/24` là gì?",
          "opts": [
            "`50.168.192.in-addr.arpa`",
            "`192.168.50.in-addr.arpa`",
            "`50.168.192.ip6.arpa`",
            "`school.example`"
          ],
          "ans": 0,
          "exp": "Đảo ngược octet mạng + `in-addr.arpa`."
        },
        {
          "q": "Bản ghi DNS nào định vị dịch vụ Active Directory (`_ldap._tcp`, `_kerberos._tcp`) kèm số cổng?",
          "opts": [
            "`SRV`",
            "`MX`",
            "`CNAME`",
            "`PTR`"
          ],
          "ans": 0,
          "exp": "Bản ghi SRV là xương sống định vị DC của AD DS."
        },
        {
          "q": "Với 2 bản ghi `MX` có Priority `5` và `20`, máy chủ nào được ưu tiên gửi Email trước?",
          "opts": [
            "Máy chủ có Priority `5` (số nhỏ ưu tiên cao)",
            "Máy chủ có Priority `20`",
            "Ngẫu nhiên",
            "Không máy nào"
          ],
          "ans": 0,
          "exp": "Giá trị Preference/Priority nhỏ hơn có độ ưu tiên cao hơn."
        },
        {
          "q": "Lệnh xóa bộ nhớ đệm DNS cục bộ trên máy trạm Windows là gì?",
          "opts": [
            "`ipconfig /flushdns` (hoặc `Clear-DnsClientCache`)",
            "`ipconfig /all`",
            "`tracert /flush`",
            "`netstat -r`"
          ],
          "ans": 0,
          "exp": "Dùng ngay khi cần cập nhật bản ghi DNS mới."
        }
      ]
    }
  },
  {
    "id": 8,
    "title": "Chương 8. Quản trị DHCP Server",
    "desc": "Quy trình DORA cấp phát IP động, cài đặt & ủy quyền DHCP Server trong AD, Scope/Exclusion/Reservation, Lease/Options và xử lý sự cố.",
    "lessons": [
      {
        "id": 29,
        "title": "Bài 29. Nguyên lý cấp phát địa chỉ IP động",
        "simId": "ws-sim-dhcp",
        "labModule": "dhcp",
        "objectives": [
          "Mô tả chính xác 4 bước bắt tay **DORA (Discover → Offer → Request → Acknowledge)** trong quy trình cấp phát IP tự động của DHCP.",
          "Hiểu rõ giao thức tầng 4 của DHCP (**UDP 67 cho Server, UDP 68 cho Client**) và lý do cần **DHCP Relay Agent (IP Helper)** khi máy trạm nằm ở VLAN khác DHCP Server.",
          "Nắm cơ chế gia hạn thời gian thuê IP tại mốc **T1 (50% Lease)** và **T2 (87.5% Lease)**."
        ],
        "coreTheory": [
          "**DHCP (Dynamic Host Configuration Protocol)** tự động cấp phát cho hàng trăm máy trạm Windows 11 đầy đủ bộ cấu hình mạng (**IP Address, Subnet Mask, Default Gateway, DNS Server, Domain Suffix**) mà quản trị viên không cần đi gõ tay từng máy — loại bỏ hoàn toàn lỗi gõ sai hoặc trùng IP!",
          "Quy trình 4 bước kinh điển **DORA** (chạy trên **UDP 67 – Server** và **UDP 68 – Client**):\n1. **D – Discover (Broadcast)**: Máy trạm mới bật nguồn chưa có IP gửi gói quảng bá `255.255.255.255` hỏi *\"Có DHCP Server nào ở đây không?\"*.\n2. **O – Offer**: DHCP Server nhận được, chọn 1 IP trống trong Scope và gửi đề nghị kèm Subnet Mask, Gateway, DNS, Lease Time.\n3. **R – Request (Broadcast)**: Máy trạm đồng ý nhận IP đó và phát thông báo để nếu có DHCP Server thứ 2 thì rút đề nghị lại.\n4. **A – Acknowledge (ACK)**: DHCP Server chốt cấp IP vào bảng Lease và xác nhận để máy trạm chính thức sử dụng!",
          "Vì gói `DHCP Discover` là gói Broadcast không tự vượt qua Router được, khi DHCP Server đặt ở `Server VLAN` còn máy trạm ở `PhongMay VLAN`, Router/Switch Layer 3 cần cấu hình **DHCP Relay Agent** (`ip helper-address 192.168.10.12`) chuyển gói Discover thành Unicast tới DHCP Server!"
        ],
        "versionDiff": "Nguyên lý DORA (RFC 2131), UDP 67/68 và cơ chế DHCP Failover (Load Balance / Hot Standby) được hỗ trợ đầy đủ và đồng nhất trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "DORA (Discover-Offer-Request-Ack)",
            "vi": "Chu trình 4 bước trao đổi gói tin cấp phát IP tự động của DHCP"
          },
          {
            "en": "DHCP Relay Agent",
            "vi": "Tác nhân trên Router/Switch chuyển tiếp yêu cầu DHCP qua các mạng con/VLAN khác nhau"
          },
          {
            "en": "T1 (50%) / T2 (87.5%)",
            "vi": "Hai mốc thời gian máy trạm tự động gia hạn (Renew / Rebind) thời gian thuê IP"
          },
          {
            "en": "Rogue DHCP Server",
            "vi": "Máy chủ DHCP giả mạo hoặc cắm nhầm (như router Wi-Fi cá nhân) cấp sai IP làm sập mạng LAN"
          }
        ],
        "diagram": {
          "title": "Quy trình 4 bước DHCP DORA giữa Client (UDP 68) và DHCP Server (UDP 67)",
          "nodes": [
            "1. DISCOVER (Client → Broadcast)",
            "2. OFFER (DHCP Server đề xuất IP)",
            "3. REQUEST (Client chốt chọn IP)",
            "4. ACK (Server xác nhận Lease)",
            "5. Gia hạn tự động tại 50% (T1) & 87.5% (T2)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → DHCP Server → Mô phỏng DORA trực quan",
          "desc": "Bấm \"Cấp phát IP cho máy trạm mới\" để quan sát chuyển động trực tiếp 4 gói tin Discover → Offer → Request → ACK!"
        },
        "steps": [
          "Chạy mô phỏng **DHCP DORA** bên dưới để nhìn trực quan từng gói tin di chuyển giữa máy trạm Windows 11 và `DHCP01`.",
          "Mở thẻ **DHCP Server** trong Windows Server Lab, bấm cấp IP cho 3 máy trạm và quan sát bảng **Address Leases** cập nhật tức thì.",
          "Thử cấp IP đến khi hết dải Scope để quan sát cảnh báo **Pool Exhausted** (máy trạm rơi về APIPA `169.254.x.x`)."
        ],
        "powershell": {
          "cmd": "Get-DhcpServerv4Scope | Format-Table ScopeId, Name, StartRange, EndRange, State",
          "desc": "Liệt kê các dải cấp phát IP (Scope) và trạng thái Active/Inactive trên DHCP Server."
        },
        "realExample": "Phòng máy 01–03 (120 máy) nằm ở VLAN 20 còn `DHCP01` đặt ở Server VLAN 10: kỹ thuật viên cấu hình `ip helper-address 192.168.10.12` trên cổng VLAN 20 của Router để duy nhất 1 cụm DHCP Server phục vụ gọn cho tất cả 4 VLAN!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên mô phỏng DHCP DORA bên dưới, thực hiện 1 chu kỳ cấp IP hoàn chỉnh và ghi lại tên đầy đủ + chiều truyền của 4 gói tin D–O–R–A."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích điều gì xảy ra tại mốc 50% (T1), 87.5% (T2) và 100% thời hạn thuê IP nếu DHCP Server bất ngờ gặp sự cố ngừng hoạt động."
        },
        "commonErrors": [
          {
            "err": "Một giáo viên cắm nhầm bộ phát Wi-Fi mua ngoài vào cổng mạng LAN (cắm vào cổng LAN thay vì WAN của router nhỏ) gây ra **Rogue DHCP Server** cấp IP `192.168.1.x` sai hàng loạt cho cả tầng!",
            "fix": "Bật **DHCP Snooping** trên Switch doanh nghiệp (chỉ tin cậy cổng nối tới DHCP Server thật) và rút ngay thiết bị phát DHCP trái phép."
          },
          {
            "err": "Đặt DHCP Server ở VLAN khác máy trạm nhưng quên cấu hình DHCP Relay Agent khiến toàn bộ máy trạm ở VLAN mới nhận `169.254.x.x`!",
            "fix": "Cấu hình DHCP Relay (`ip helper-address`) trên giao diện Router của từng VLAN máy trạm."
          }
        ],
        "securityNotes": "Bật **DHCP Snooping** trên Switch và **Ủy quyền DHCP (Authorize in AD)** trong Active Directory để ngăn máy chủ DHCP giả mạo cấp sai Gateway/DNS nhằm đánh cắp lưu lượng (MITM).",
        "quiz": [
          {
            "q": "Bốn bước trao đổi gói tin chuẩn của quy trình cấp phát IP **DHCP DORA** theo đúng thứ tự là gì?",
            "opts": [
              "Discover → Offer → Request → Acknowledge",
              "Download → Open → Run → Apply",
              "Direct → Order → Reply → Accept",
              "Detect → Obtain → Release → Assign"
            ],
            "ans": 0,
            "exp": "Client gửi Discover & Request; Server gửi Offer & Acknowledge (ACK)."
          },
          {
            "q": "Giao thức và số hiệu cổng mà **DHCP Server** và **DHCP Client** sử dụng lần lượt là gì?",
            "opts": [
              "UDP 67 (Server) và UDP 68 (Client)",
              "TCP 80 và TCP 443",
              "TCP 53 và UDP 53",
              "TCP 445 và TCP 3389"
            ],
            "ans": 0,
            "exp": "Ghi nhớ: Server nghe trên UDP 67, Client nghe trên UDP 68."
          },
          {
            "q": "Tại sao cần cấu hình **DHCP Relay Agent (`ip helper-address`)** trên Router khi DHCP Server nằm ở VLAN 10 còn máy trạm nằm ở VLAN 20?",
            "opts": [
              "Vì gói `DHCP Discover` là gói Broadcast không thể tự đi qua Router; Relay Agent chuyển tiếp nó thành gói Unicast tới DHCP Server",
              "Để tăng tốc độ CPU của máy trạm",
              "Để mã hóa mật khẩu Active Directory",
              "Vì DHCP không chạy trên IPv4"
            ],
            "ans": 0,
            "exp": "1 cụm DHCP Server kết hợp Relay Agent phục vụ gọn hàng chục VLAN."
          },
          {
            "q": "Một máy trạm nhận IP từ DHCP Server với thời gian thuê (Lease Duration) là **8 ngày**. Ở mốc thời gian nào máy trạm sẽ gửi yêu cầu gia hạn đầu tiên (**T1 – Renew**)?",
            "opts": [
              "Sau **4 ngày** (mốc 50% thời gian Lease)",
              "Sau 8 ngày khi đã mất mạng hoàn toàn",
              "Sau 1 giờ",
              "Sau 7 ngày"
            ],
            "ans": 0,
            "exp": "Tại 50% (T1), Client gửi Unicast Renew tới chính DHCP Server cũ; nếu không thấy trả lời, tới 87.5% (T2) nó phát Broadcast Rebind hỏi mọi DHCP Server."
          },
          {
            "q": "Nếu một máy trạm chạy `ipconfig /release` rồi `ipconfig /renew`, hành động đó thực hiện việc gì?",
            "opts": [
              "Trả lại địa chỉ IP hiện tại về kho DHCP rồi bắt đầu lại quy trình DORA xin cấp cấu hình IP mới",
              "Xóa sạch ổ cứng C:",
              "Tắt dịch vụ DNS trên DC01",
              "Thoát khỏi Domain"
            ],
            "ans": 0,
            "exp": "Cặp lệnh `release` / `renew` là công cụ kiểm thử DHCP cực kỳ quen thuộc."
          },
          {
            "q": "Hiện tượng **Rogue DHCP Server** (DHCP giả mạo) trong mạng trường học thường gây hậu quả nào?",
            "opts": [
              "Máy trạm nhận nhầm dải IP/Gateway/DNS giả (như `192.168.1.x` thay vì `192.168.20.x`) dẫn đến mất truy cập Domain/File Server hoặc bị nghe lén lưu lượng",
              "Tăng gấp đôi số lượng IP hợp lệ",
              "Tự động sửa lỗi DNS",
              "Không ảnh hưởng gì"
            ],
            "ans": 0,
            "exp": "Chống Rogue DHCP bằng tính năng **DHCP Snooping** trên Switch."
          },
          {
            "q": "Khi một máy trạm không nhận được bất kỳ gói `DHCP Offer` nào sau khi gửi `DHCP Discover`, Windows sẽ tự gán địa chỉ IP thuộc dải nào?",
            "opts": [
              "`169.254.0.0/16` (APIPA)",
              "`127.0.0.1`",
              "`192.168.10.10`",
              "`8.8.8.8`"
            ],
            "ans": 0,
            "exp": "APIPA giúp máy tính tối thiểu giao tiếp cục bộ nhưng không ra được mạng khác."
          },
          {
            "q": "Trong 4 gói tin DORA, gói tin đầu tiên (**DHCP Discover**) có địa chỉ IP nguồn và IP đích là gì?",
            "opts": [
              "IP nguồn: `0.0.0.0` • IP đích: `255.255.255.255` (Broadcast)",
              "IP nguồn: `127.0.0.1` • IP đích: `8.8.8.8`",
              "IP nguồn: `192.168.10.1` • IP đích: `192.168.10.10`",
              "Không có tiêu đề IP"
            ],
            "ans": 0,
            "exp": "Vì lúc mới khởi động máy trạm chưa hề có IP nào nên nguồn là `0.0.0.0`."
          },
          {
            "q": "Nếu trong một mạng LAN có 2 DHCP Server cùng gửi gói `DHCP Offer`, máy trạm biết gửi `DHCP Request` như thế nào để máy chủ thứ 2 không giữ khóa IP vô ích?",
            "opts": [
              "Gửi gói `DHCP Request` dạng **Broadcast** ghi rõ mã định danh của DHCP Server được chọn để máy chủ còn lại biết và thu hồi IP đã đề xuất",
              "Tự động lấy cả hai IP dùng song song",
              "Tắt card mạng",
              "Báo lỗi màn hình xanh"
            ],
            "ans": 0,
            "exp": "Thiết kế rất thông minh của giao thức DHCP (RFC 2131)."
          },
          {
            "q": "Công cụ nào của Windows Server giúp hai máy chủ DHCP chạy dự phòng đồng bộ bảng Lease cho nhau mà không sợ cấp trùng IP?",
            "opts": [
              "**DHCP Failover** (chế độ Load Balance hoặc Hot Standby)",
              "Workgroup Sync",
              "IIS Binding",
              "RAID 0"
            ],
            "ans": 0,
            "exp": "DHCP Failover đảm bảo cấp phát IP liên tục ngay cả khi 1 máy chủ DHCP bảo trì."
          }
        ],
        "summary": "DHCP tự động hóa hoàn toàn cấu hình mạng qua chu trình 4 bước DORA (UDP 67/68), hỗ trợ mở rộng đa VLAN nhờ DHCP Relay Agent và tự động gia hạn mượt mà tại mốc 50% Lease."
      },
      {
        "id": 30,
        "title": "Bài 30. Cài đặt và cấu hình DHCP Server",
        "simId": "ws-sim-dhcp",
        "labModule": "dhcp",
        "objectives": [
          "Cài đặt vai trò **DHCP Server** (`Install-WindowsFeature DHCP -IncludeManagementTools`) trên máy chủ có IP tĩnh.",
          "Hiểu ý nghĩa bắt buộc của bước **Ủy quyền DHCP trong Active Directory (Authorize DHCP Server)** để dịch vụ bắt đầu cấp phát IP.",
          "Biết cách thiết lập nhóm bảo mật mặc định (`DHCP Administrators`, `DHCP Users`) và kiểm chứng dịch vụ `DHCPServer` đang chạy."
        ],
        "coreTheory": [
          "Cài đặt DHCP Server trên Windows Server gồm 3 bước gọn gàng: **(1) Đảm bảo máy chủ mang địa chỉ IPv4 tĩnh cố định**; **(2) Cài đặt Role `DHCP`** bằng Server Manager hoặc `Install-WindowsFeature -Name DHCP -IncludeManagementTools`; **(3) Hoàn tất Post-Deployment Configuration**: tạo hai nhóm bảo mật `DHCP Administrators` / `DHCP Users` và **Ủy quyền (Authorize) máy chủ DHCP trong Active Directory**!",
          "**Cơ chế Authorize trong AD là gì?** Khi máy chủ Windows Server chạy DHCP nằm trong một Domain Active Directory, trước khi cấp bất kỳ địa chỉ IP nào, dịch vụ `DHCPServer` sẽ truy vấn Active Directory hỏi *\"Tôi có nằm trong danh sách các DHCP Server được Enterprise Admin cho phép không?\"*. Nếu **CHƯA được Authorize** (biểu tượng mũi tên ĐỎ hướng xuống trong DHCP Manager), dịch vụ sẽ **TỪ CHỐI cấp phát IP** — đây là cơ chế bảo vệ chống máy chủ Windows DHCP cài nhầm trái phép!",
          "Sau khi bấm **Authorize** thành công (biểu tượng chuyển sang dấu tích XANH), bạn sẵn sàng tạo các Scope cấp phát IP ở Bài 31."
        ],
        "versionDiff": "Trên Windows Server 2019, 2022 và 2025, quy trình cài đặt, ủy quyền bằng `Add-DhcpServerInDC` và cấu hình Failover hoàn toàn đồng nhất.",
        "glossary": [
          {
            "en": "Authorize DHCP Server",
            "vi": "Đăng ký ủy quyền máy chủ DHCP trong Active Directory để được phép cấp IP"
          },
          {
            "en": "DHCP Administrators",
            "vi": "Nhóm quản trị riêng dịch vụ DHCP mà không cần quyền Domain Admin"
          },
          {
            "en": "DHCP Failover",
            "vi": "Cơ chế chạy dự phòng 2 máy chủ DHCP đồng bộ Lease (Load Balance / Hot Standby)"
          },
          {
            "en": "Server Options",
            "vi": "Các tham số DHCP áp dụng chung cho TẤT CẢ các Scope trên máy chủ DHCP"
          }
        ],
        "diagram": {
          "title": "Quy trình triển khai DHCP Server trong mạng Active Directory",
          "nodes": [
            "1. Đặt IP tĩnh cho DHCP01 (.12)",
            "2. Install-WindowsFeature DHCP",
            "3. Tạo nhóm DHCP Administrators",
            "4. Authorize DHCP trong AD (Add-DhcpServerInDC)",
            "5. Tạo Scope & Kích hoạt (Activate)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Server Manager & DHCP Server",
          "desc": "Cài Role DHCP, kiểm tra trạng thái Authorized (Xanh) và theo dõi dịch vụ DHCPServer."
        },
        "steps": [
          "Mở PowerShell Lab chạy `Get-WindowsFeature DHCP` và `Get-Service DHCPServer` để kiểm tra trạng thái dịch vụ.",
          "Chuyển sang thẻ **DHCP Server** trong Windows Server Lab để xem cấu hình `DHCP01.school.example` đã được Authorize.",
          "Kiểm tra sự khác biệt giữa **Server Options** (áp dụng toàn máy chủ) và **Scope Options** (áp dụng riêng từng mạng con)."
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name DHCP -IncludeManagementTools; Add-DhcpServerInDC -DnsName \"dhcp01.school.example\" -IPAddress 192.168.10.12",
          "desc": "Cài đặt vai trò DHCP Server và ủy quyền máy chủ DHCP trong Active Directory."
        },
        "realExample": "Kỹ thuật viên dựng máy chủ `DHCP01` mới xong, tạo sẵn Scope đầy đủ nhưng quên bước **Authorize** → cả 3 phòng máy đều không nhận được IP! Chỉ cần chạy `Add-DhcpServerInDC` (cần quyền Enterprise Admin) và khởi động lại dịch vụ là cả 120 máy nhận IP ngay lập tức.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Kiểm tra trạng thái dịch vụ `DHCPServer` và các Scope đang có bằng lệnh `Get-DhcpServerv4Scope` trên PowerShell Lab."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Trình bày các bước cần thiết để thiết lập **DHCP Failover (Load Balance 50/50)** giữa `DHCP01` và `DHCP02` để không bị gián đoạn cấp IP."
        },
        "commonErrors": [
          {
            "err": "Cài xong Role DHCP và tạo xong Scope nhưng quên **Authorize** trong AD (hoặc quên **Activate** Scope) khiến DHCP không cấp bất kỳ IP nào!",
            "fix": "Kiểm tra cả 2 dấu tích XANH: máy chủ đã **Authorized** và từng Scope ở trạng thái **Active**!"
          },
          {
            "err": "Dùng tài khoản Domain Admin của một Child Domain để Authorize DHCP trong Forest nhiều Domain bị báo lỗi từ chối quyền.",
            "fix": "Ủy quyền DHCP ghi vào Configuration Partition của Forest nên yêu cầu quyền **Enterprise Admins**."
          }
        ],
        "securityNotes": "Ủy quyền quản trị dịch vụ DHCP hằng ngày cho nhóm **`DHCP Administrators`** thay vì trao quyền `Domain Admins`; bật tính năng ghi **DHCP Audit Logs** để truy vết thiết bị nào đã nhận IP nào vào thời điểm xảy ra sự cố an ninh!",
        "quiz": [
          {
            "q": "Điều gì xảy ra nếu bạn cài xong DHCP Server trên một máy chủ đã Join Domain nhưng **CHƯA thực hiện bước Authorize** trong Active Directory?",
            "opts": [
              "Dịch vụ DHCP Server sẽ **KHÔNG cấp phát bất kỳ địa chỉ IP nào** cho máy trạm (hiển thị mũi tên đỏ)",
              "Vẫn cấp phát IP bình thường",
              "Tự động xóa Active Directory",
              "Tự động chuyển sang chế độ Workgroup"
            ],
            "ans": 0,
            "exp": "Cơ chế Authorize ngăn máy chủ Windows DHCP trái phép hoạt động trong mạng Domain."
          },
          {
            "q": "Quyền hạn tối thiểu trong Active Directory cần có để thực hiện **Authorize DHCP Server** (ghi vào Configuration Partition của Forest) là gì?",
            "opts": [
              "Thành viên nhóm **Enterprise Admins**",
              "Domain Users",
              "Guests",
              "Print Operators"
            ],
            "ans": 0,
            "exp": "Vì danh sách DHCP được ủy quyền lưu ở mức Forest Configuration."
          },
          {
            "q": "Lệnh PowerShell chuẩn dùng để ủy quyền một máy chủ DHCP trong Active Directory là gì?",
            "opts": [
              "`Add-DhcpServerInDC -DnsName ... -IPAddress ...`",
              "`Enable-ADUserDHCP`",
              "`Start-DHCPAuth`",
              "`New-DNSZone`"
            ],
            "ans": 0,
            "exp": "Thuộc module `DhcpServer` của Windows Server."
          },
          {
            "q": "Trong 2 chế độ của **DHCP Failover** trên Windows Server, chế độ nào cho phép CẢ HAI máy chủ DHCP cùng tham gia cấp phát IP song song (ví dụ chia tỉ lệ 50/50 hoặc 80/20)?",
            "opts": [
              "Load Balance mode",
              "Hot Standby mode (1 máy chính chạy, 1 máy chờ dự phòng)",
              "Single Node mode",
              "Workgroup mode"
            ],
            "ans": 0,
            "exp": "Load Balance tối ưu cho 2 máy chủ đặt cùng một vị trí (Site); Hot Standby phù hợp giữa Trụ sở chính – Chi nhánh."
          },
          {
            "q": "Sự khác nhau giữa **Server Options** và **Scope Options** trên Windows Server DHCP là gì?",
            "opts": [
              "Server Options áp dụng chung cho MỌI Scope (như DNS Server nội bộ); Scope Options áp dụng riêng cho từng mạng con cụ thể (như Default Gateway của riêng VLAN đó, và ghi đè Server Options nếu trùng!)",
              "Hai mục giống hệt nhau",
              "Server Options ghi đè Scope Options",
              "Scope Options chỉ dùng cho máy chủ Linux"
            ],
            "ans": 0,
            "exp": "Luôn đặt Default Gateway (Option 003) ở **Scope Options** vì mỗi Subnet có một Gateway khác nhau!"
          },
          {
            "q": "Nhóm bảo mật nào được tạo khi hoàn tất Post-Deployment DHCP để cấp quyền quản trị riêng dịch vụ DHCP mà không cần cấp quyền Domain Admin?",
            "opts": [
              "`DHCP Administrators`",
              "`Schema Admins`",
              "`Enterprise Admins`",
              "`Account Operators`"
            ],
            "ans": 0,
            "exp": "Áp dụng chuẩn nguyên tắc phân tách đặc quyền."
          },
          {
            "q": "Mục đích bảo mật của việc bật **DHCP Audit Logging** (nhật ký cấp phát DHCP) trong trường học/doanh nghiệp là gì?",
            "opts": [
              "Lưu vết lịch sử chính xác địa chỉ MAC và tên máy nào đã giữ một địa chỉ IP cụ thể vào đúng khung giờ xảy ra sự cố an ninh mạng",
              "Để tăng số lượng IP trong Scope",
              "Để tắt Firewall",
              "Để tự động cài Windows 11"
            ],
            "ans": 0,
            "exp": "Kết hợp nhật ký Firewall + DHCP Audit Log giúp truy ra đúng thiết bị gây sự cố."
          },
          {
            "q": "Một máy chủ DHCP có bắt buộc phải được gán **địa chỉ IPv4 tĩnh** trước khi cài đặt vai trò DHCP Server không?",
            "opts": [
              "Có! Bắt buộc IP tĩnh để máy chủ có địa chỉ cố định phục vụ mạng và cho DHCP Relay Agent trỏ tới",
              "Không cần, để nhận IP động cũng được",
              "Chỉ cần địa chỉ APIPA",
              "Chỉ cần `127.0.0.1`"
            ],
            "ans": 0,
            "exp": "Máy chủ cấp IP không thể tự đi xin IP động."
          },
          {
            "q": "Lệnh PowerShell nào cài đặt vai trò DHCP Server kèm công cụ quản trị trên Windows Server 2022/2025?",
            "opts": [
              "`Install-WindowsFeature -Name DHCP -IncludeManagementTools`",
              "`Install-DHCPClient`",
              "`New-DhcpRole`",
              "`Enable-IPDynamic`"
            ],
            "ans": 0,
            "exp": "Chuẩn cmdlet thống nhất của ServerManager."
          },
          {
            "q": "Biểu tượng nào cạnh tên máy chủ trong cửa sổ **DHCP Manager** xác nhận máy chủ DHCP đã được Authorize và dịch vụ đang sẵn sàng cấp phát?",
            "opts": [
              "Mũi tên / Dấu tích màu **Xanh lá**",
              "Mũi tên đỏ hướng xuống",
              "Dấu X màu xám",
              "Biểu tượng thùng rác"
            ],
            "ans": 0,
            "exp": "Mũi tên đỏ báo hiệu chưa Authorize hoặc dịch vụ đang dừng."
          }
        ],
        "summary": "Sau khi cài Role DHCP trên máy chủ IP tĩnh, hai bước sống còn là Authorize trong Active Directory và Activate Scope trước khi đưa vào vận hành."
      },
      {
        "id": 31,
        "title": "Bài 31. DHCP Scope, Exclusion và Reservation",
        "simId": "ws-sim-dhcp",
        "labModule": "dhcp",
        "objectives": [
          "Tạo và quản lý thành công **DHCP Scope** (Start IP, End IP, Subnet Mask, State Active/Inactive).",
          "Phân biệt dứt khoát giữa **Exclusion Range (Dải loại trừ)** và **Reservation (Đặt trước cố định theo MAC)**.",
          "Áp dụng đúng Reservation cho máy in mạng, máy chấm công, camera hoặc máy chủ giáo viên cần IP cố định nhưng vẫn muốn quản trị tập trung tại DHCP!"
        ],
        "coreTheory": [
          "**DHCP Scope** là một dải liên tiếp các địa chỉ IPv4 thuộc cùng một Subnet mà DHCP Server được phép cấp phát cho máy trạm (ví dụ Scope `PhongMay`: từ `192.168.20.10` đến `192.168.20.200`, Subnet Mask `255.255.255.0`).",
          "Hai công cụ tinh chỉnh cực kỳ quan trọng bên trong mỗi Scope:\n• **Exclusion Range (Dải loại trừ)**: là những địa chỉ (hoặc khoảng IP) nằm BÊN TRONG dải Scope nhưng bạn **CẤM DHCP cấp phát** vì chúng đã được gán **IP tĩnh thủ công** cho Router, Switch, Access Point hoặc Server (ví dụ Scope `.10–.200`, loại trừ `.10–.30` dành riêng cho thiết bị mạng/AP!).\n• **Reservation (Đặt trước IP cố định theo địa chỉ MAC)**: gắn chặt một **địa chỉ IP cụ thể với duy nhất 1 địa chỉ vật lý MAC** của thiết bị (ví dụ Máy in Phòng Giáo vụ có MAC `00-1A-2B-3C-4D-5E` luôn nhận đúng IP `192.168.30.50` mọi lần khởi động!). Ưu điểm của Reservation so với đặt IP tĩnh thủ công là khi sau này đổi địa chỉ DNS Server toàn trường, chỉ cần đổi 1 lần trên DHCP là máy in tự nhận DNS mới!",
          "**Lưu ý hay nhầm**: địa chỉ IP đặt Reservation PHẢI nằm trong phạm vi của Scope và KHÔNG được trùng với địa chỉ đang nằm trong Exclusion Range (hoặc nếu đã cấp cho máy khác thì phải thu hồi trước)."
        ],
        "versionDiff": "Windows Server 2019/2022/2025 cung cấp đầy đủ bộ lệnh PowerShell `Add-DhcpServerv4Scope`, `Add-DhcpServerv4ExclusionRange` và `Add-DhcpServerv4Reservation` giúp tạo hàng chục Reservation từ tệp CSV chỉ trong vài giây.",
        "glossary": [
          {
            "en": "DHCP Scope",
            "vi": "Dải địa chỉ IPv4 liên tiếp trên 1 Subnet được DHCP quản lý cấp phát"
          },
          {
            "en": "Exclusion Range",
            "vi": "Khoảng IP nằm trong Scope nhưng bị loại trừ không cho DHCP cấp phát tự động"
          },
          {
            "en": "DHCP Reservation",
            "vi": "Cố định 1 địa chỉ IP duy nhất cho 1 thiết bị dựa trên địa chỉ phần cứng MAC"
          },
          {
            "en": "Superscope",
            "vi": "Nhóm logic gom nhiều Scope nằm trên cùng một mạng vật lý khi cạn IP"
          }
        ],
        "diagram": {
          "title": "Cấu trúc bên trong một DHCP Scope chuẩn (192.168.20.0/24)",
          "nodes": [
            "Scope Range: .10 → .200 (191 IP)",
            "Exclusion: .10 → .30 (Dành cho AP/Switch IP tĩnh)",
            "Reservation: .50 ↔ MAC Máy in Phòng máy",
            "Dynamic Pool: .31–.49 & .51–.200 (Cấp động cho 120 PC)",
            "Scope Options: GW .1 • DNS 192.168.10.10"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → DHCP Server → Scope / Exclusion / Reservation",
          "desc": "Tạo Scope mới, thêm dải Exclusion, gắn Reservation theo MAC và thử cấp IP để kiểm chứng máy có MAC khớp nhận đúng IP cố định!"
        },
        "steps": [
          "Mở thẻ **DHCP Server** trong Windows Server Lab, xem Scope `PhongMay` (`192.168.20.100 – 192.168.20.230`).",
          "Thêm một dải **Exclusion** (`192.168.20.100 – 192.168.20.105`) và thêm một **Reservation** (`192.168.20.110` cho MAC `AA-BB-CC-11-22-33`).",
          "Thử cấp IP cho thiết bị có MAC `AA-BB-CC-11-22-33` và xác nhận nó nhận chính xác `192.168.20.110`!"
        ],
        "powershell": {
          "cmd": "Add-DhcpServerv4Scope -Name \"PhongMay\" -StartRange 192.168.20.100 -EndRange 192.168.20.230 -SubnetMask 255.255.255.0; Add-DhcpServerv4ExclusionRange -ScopeId 192.168.20.0 -StartRange 192.168.20.100 -EndRange 192.168.20.105; Add-DhcpServerv4Reservation -ScopeId 192.168.20.0 -IPAddress 192.168.20.110 -ClientId \"AA-BB-CC-11-22-33\" -Name \"MayIn-PM01\"",
          "desc": "Tạo Scope, thêm dải loại trừ Exclusion và đặt cố định IP theo MAC bằng PowerShell."
        },
        "realExample": "Trường học có 12 máy in mạng và 8 bộ phát Wi-Fi: thay vì đi gõ IP tĩnh bằng tay trên từng thiết bị khó quản lý, quản trị viên tạo 20 **DHCP Reservations** gắn MAC → IP trên `DHCP01`, vừa đảm bảo IP không bao giờ thay đổi vừa xem tập trung toàn bộ trong 1 bảng duy nhất!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trong Windows Server Lab (DHCP Server), tạo mới Scope `GiaoVien` (`192.168.30.50 – 192.168.30.100`, Mask `/24`, GW `192.168.30.1`, DNS `192.168.10.10`)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Thêm Exclusion `192.168.30.50 – 192.168.30.55` và tạo Reservation `192.168.30.60` cho máy in `Printer-GV` (MAC `00-11-22-33-44-55`), sau đó thử cấp IP kiểm chứng."
        },
        "commonErrors": [
          {
            "err": "Nhầm lẫn công dụng của **Exclusion** và **Reservation**: đưa IP của máy in muốn dùng DHCP Reservation vào danh sách Exclusion rồi thắc mắc vì sao máy in không nhận được!",
            "fix": "**Exclusion** = CẤM DHCP cấp (dùng cho thiết bị gõ IP tĩnh bằng tay); **Reservation** = DHCP CHỦ ĐỘNG cấp đúng IP đó cho đúng địa chỉ MAC!"
          },
          {
            "err": "Gõ sai định dạng địa chỉ MAC khi tạo Reservation (thừa/thiếu ký tự hex, phải đủ 12 ký tự hex `0–9, A–F`).",
            "fix": "Lấy chính xác địa chỉ MAC bằng `getmac` hoặc `ipconfig /all` (mục Physical Address)."
          }
        ],
        "securityNotes": "Có thể kết hợp tính năng **DHCP Filters (Allow List / Deny List theo MAC)** trong phòng máy thi cử để chỉ cho phép các máy tính có MAC đã đăng ký mới được cấp IP.",
        "quiz": [
          {
            "q": "Sự khác nhau chính xác giữa **DHCP Exclusion** và **DHCP Reservation** là gì?",
            "opts": [
              "Exclusion loại trừ dải IP để DHCP KHÔNG BAO GIỜ cấp (dành cho thiết bị đặt IP tĩnh thủ công); Reservation gán cố định 1 IP cho 1 địa chỉ MAC cụ thể để DHCP luôn cấp đúng IP đó cho thiết bị ấy",
              "Hai tính năng hoàn toàn giống nhau",
              "Exclusion chỉ dùng cho máy in",
              "Reservation cấm máy trạm kết nối mạng"
            ],
            "ans": 0,
            "exp": "Phân biệt chính xác Exclusion vs Reservation tránh nhầm lẫn phổ biến nhất khi cấu hình DHCP."
          },
          {
            "q": "Để tạo một **DHCP Reservation** cho máy in mạng, thông số định danh phần cứng nào của máy in là BẮT BUỘC phải biết?",
            "opts": [
              "Địa chỉ vật lý **MAC Address** (12 ký tự hệ thập lục phân)",
              "Số sê-ri trên thùng carton",
              "Tên hãng sản xuất mực in",
              "Số trang đã in"
            ],
            "ans": 0,
            "exp": "DHCP Server đối chiếu MAC Address trong gói Discover để cấp đúng IP đã đặt trước."
          },
          {
            "q": "Một phòng máy có dải IP `192.168.20.0/24`. Kỹ thuật viên tạo Scope `.10 – .200`, nhưng các thiết bị Access Point đã gán IP tĩnh thủ công từ `.10` đến `.20`. Cần cấu hình thêm gì trên DHCP để không bao giờ bị trùng IP?",
            "opts": [
              "Thêm **Exclusion Range** từ `192.168.20.10` đến `192.168.20.20`",
              "Tắt toàn bộ DHCP Server",
              "Đổi Subnet Mask thành `/30`",
              "Xóa các Access Point"
            ],
            "ans": 0,
            "exp": "Exclusion chặn DHCP cấp trùng lên các IP tĩnh đang nằm bên trong dải Scope."
          },
          {
            "q": "Ưu điểm quản trị lớn nhất của việc dùng **DHCP Reservation** cho 15 máy in văn phòng so với gõ IP tĩnh thủ công trên từng máy in là gì?",
            "opts": [
              "Máy in vẫn luôn có IP cố định không đổi, nhưng khi đổi DNS hoặc Gateway toàn mạng chỉ cần sửa 1 lần ở DHCP Scope Options!",
              "Máy in in nhanh gấp đôi",
              "Không cần dây mạng hay Wi-Fi",
              "Tiết kiệm mực in"
            ],
            "ans": 0,
            "exp": "Vừa có tính ổn định của IP tĩnh vừa giữ sự quản trị tập trung của DHCP."
          },
          {
            "q": "Trong Windows Server DHCP, nếu bạn có sẵn 1 máy trạm đang thuê IP trong mục **Address Leases**, cách nhanh nhất để biến IP đó thành Reservation là gì?",
            "opts": [
              "Nhấp chuột phải vào dòng thuê đó trong Address Leases → chọn **Add to Reservation**",
              "Xóa Scope và tạo lại từ đầu",
              "Tắt máy chủ DHCP",
              "Rút dây mạng của máy trạm"
            ],
            "ans": 0,
            "exp": "Thao tác 1 cú click này tự động lấy chuẩn MAC Address không lo gõ nhầm!"
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo một DHCP Scope IPv4 mới?",
            "opts": [
              "`Add-DhcpServerv4Scope`",
              "`New-IPRange`",
              "`Create-DHCPPool`",
              "`Set-ADScope`"
            ],
            "ans": 0,
            "exp": "Đi kèm các tham số `-Name`, `-StartRange`, `-EndRange`, `-SubnetMask`."
          },
          {
            "q": "Nếu một Scope được tạo với dải `.100 – .150` (51 địa chỉ) và có Exclusion `.100 – .110` (11 địa chỉ), thì còn lại bao nhiêu địa chỉ IP có thể cấp phát động?",
            "opts": [
              "40 địa chỉ IP ($51 - 11 = 40$)",
              "51 địa chỉ",
              "62 địa chỉ",
              "11 địa chỉ"
            ],
            "ans": 0,
            "exp": "Luôn tính đúng số IP thực tế khả dụng sau khi trừ Exclusion để tránh cạn kiệt Pool!"
          },
          {
            "q": "Tính năng **DHCP Superscope** trên Windows Server được dùng trong tình huống nào?",
            "opts": [
              "Gom nhiều Scope IPv4 logic khác nhau nằm trên CÙNG một mạng vật lý để mở rộng thêm IP khi mạng con cũ bị cạn kiệt",
              "Tăng tốc độ băng thông Internet",
              "Chặn trang web xấu",
              "Thay thế DNS Server"
            ],
            "ans": 0,
            "exp": "Superscope là giải pháp mở rộng linh hoạt khi chưa muốn quy hoạch lại Subnet cũ."
          },
          {
            "q": "Trong một Scope đang `Active`, nếu bạn muốn tạm dừng cấp phát IP mới cho mạng con đó mà không xóa cấu hình, bạn chuyển trạng thái Scope sang gì?",
            "opts": [
              "`Inactive` (Deactivate)",
              "Xóa hoàn toàn Role DHCP",
              "Đổi tên miền AD",
              "Định dạng ổ cứng"
            ],
            "ans": 0,
            "exp": "Có thể `Activate` lại bất kỳ lúc nào."
          },
          {
            "q": "Lệnh PowerShell nào thêm một dải loại trừ Exclusion vào Scope `192.168.20.0`?",
            "opts": [
              "`Add-DhcpServerv4ExclusionRange -ScopeId 192.168.20.0 -StartRange ... -EndRange ...`",
              "`Remove-DhcpIP`",
              "`Block-IPRange`",
              "`Deny-DhcpLease`"
            ],
            "ans": 0,
            "exp": "Thuộc module `DhcpServer`."
          }
        ],
        "summary": "Scope định nghĩa kho IP cấp phát, Exclusion bảo vệ IP tĩnh thủ công không bị cấp trùng, còn Reservation cố định IP theo MAC giúp quản trị thiết bị ngoại vi tập trung và linh hoạt."
      },
      {
        "id": 32,
        "title": "Bài 32. DHCP Lease, Options và xử lý sự cố cấp phát IP",
        "simId": "ws-sim-dhcp",
        "labModule": "dhcp",
        "objectives": [
          "Lựa chọn thời gian thuê **Lease Duration** tối ưu theo từng loại mạng (phòng máy cố định vs Wi-Fi khách/hội trường di động nhiều).",
          "Nắm chính xác mã số các **DHCP Options** quan trọng nhất: **`003 Router (Default Gateway)`**, **`006 DNS Servers`**, **`015 DNS Domain Name`**.",
          "Chẩn đoán và khắc phục nhanh 5 sự cố DHCP thực tế: cạn kiệt dải IP (Pool Exhaustion), thiếu Option 003/006, Rogue DHCP, dịch vụ dừng và xung đột IP (`BAD_ADDRESS`)."
        ],
        "coreTheory": [
          "**Lease Duration (Thời gian thuê IP)** mặc định trên Windows Server DHCP là **8 ngày** — rất hợp lý cho mạng văn phòng hoặc phòng máy tính bàn cố định (giảm lưu lượng gia hạn). Tuy nhiên, với **mạng Wi-Fi hội trường, thư viện hoặc quán cà phê** nơi hàng trăm điện thoại/laptop ra vào liên tục trong ngày, để Lease 8 ngày sẽ làm **cạn sạch kho IP** chỉ sau vài giờ! Khi đó phải rút ngắn Lease xuống **2–8 giờ** để nhanh chóng thu hồi IP của thiết bị đã rời đi!",
          "Ba **DHCP Options** bắt buộc nắm thuộc lòng (phổ biến trong cả cấu hình Windows Server lẫn đề thi quản trị mạng):\n• **Option `003` (Router)**: cấp địa chỉ **Default Gateway** cho mạng con (LUÔN đặt ở Scope Options!).\n• **Option `006` (DNS Servers)**: cấp danh sách địa chỉ **DNS Server nội bộ** (`192.168.10.10`, `192.168.10.11`).\n• **Option `015` (DNS Domain Name)**: cấp hậu tố tên miền mặc định (`school.example`) giúp gõ ngắn `ping file01` tự hiểu thành `file01.school.example`!",
          "Khi thấy dòng **`BAD_ADDRESS`** xuất hiện trong bảng Address Leases, đó là dấu hiệu **xung đột IP (IP Conflict)** do có thiết bị gõ IP tĩnh trùng vào dải DHCP — bật **Conflict Detection Attempts** (1–2 lần) để DHCP Server ping kiểm tra trước khi cấp IP!"
        ],
        "versionDiff": "Các mã chuẩn DHCP Option 003/006/015, Conflict Detection và bảng Address Leases hoạt động nhất quán hoàn toàn trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Lease Duration",
            "vi": "Thời hạn hiệu lực của một địa chỉ IP được DHCP cấp trước khi phải gia hạn"
          },
          {
            "en": "Option 003 / 006 / 015",
            "vi": "Mã tùy chọn DHCP cấp Default Gateway (003), DNS Server (006) và Domain Name (015)"
          },
          {
            "en": "BAD_ADDRESS",
            "vi": "Nhãn cảnh báo trong DHCP Leases khi phát hiện địa chỉ IP bị trùng lặp trên mạng"
          },
          {
            "en": "Conflict Detection",
            "vi": "Cơ chế DHCP Server ping thử trước khi cấp IP nhằm tránh xung đột IP"
          }
        ],
        "diagram": {
          "title": "Chẩn đoán 4 sự cố DHCP phổ biến nhất",
          "nodes": [
            "Triệu chứng: Máy nhận 169.254.x.x (APIPA)",
            "Kiểm tra 1: Dịch vụ DHCPServer & Authorize?",
            "Kiểm tra 2: Scope còn IP trống (Pool Exhausted)?",
            "Kiểm tra 3: DHCP Relay Agent qua VLAN?",
            "Kiểm tra 4: Option 003 (GW) & 006 (DNS) + BAD_ADDRESS"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → DHCP Server & Troubleshooting Lab",
          "desc": "Điều chỉnh Lease Duration, sửa Option 003/006, thu hồi IP (Release) và thực hành sửa lỗi hết dải IP!"
        },
        "steps": [
          "Mở thẻ **DHCP Server** trong Windows Server Lab, chỉnh thời gian Lease từ `8 ngày` xuống `4 giờ` cho Scope Wi-Fi và kiểm tra Option `003`, `006`, `015`.",
          "Thử bấm **Thu hồi IP (Release)** cho một máy trạm trong bảng Leases để trả IP về kho cấp phát.",
          "Mở Troubleshooting Lab xử lý tình huống **\"Máy trạm không nhận được IP (DHCP Pool cạn kiệt / dịch vụ dừng)\"**!"
        ],
        "powershell": {
          "cmd": "Set-DhcpServerv4OptionValue -ScopeId 192.168.20.0 -Router 192.168.20.1 -DnsServer 192.168.10.10 -DnsDomain \"school.example\"",
          "desc": "Cấu hình đồng thời Option 003 (Gateway), 006 (DNS) và 015 (Domain Name) cho Scope `192.168.20.0`."
        },
        "realExample": "Hội thảo trường học có 200 khách dùng Wi-Fi trên Scope `/24` nhưng Lease vẫn để 8 ngày → đến sáng ngày thứ hai không ai vào được Wi-Fi do đầy 100% Scope! Rút ngắn Lease xuống `4 giờ` và xóa Lease cũ giải quyết ngay trong 1 phút.",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (DHCP Server), cấu hình đủ Option 003 (`192.168.20.1`), Option 006 (`192.168.10.10`) và Option 015 (`school.example`) cho Scope `PhongMay`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở Troubleshooting Lab, chẩn đoán và khắc phục đồng thời 2 sự cố DHCP: (1) Máy trạm nhận APIPA `169.254.x.x`; (2) Hai máy bị trùng địa chỉ IP."
        },
        "commonErrors": [
          {
            "err": "Để `Lease Duration = 8 ngày` cho mạng Wi-Fi khách đông người ra vào làm cạn kiệt kho IP nhanh chóng.",
            "fix": "Mạng di động/Wi-Fi khách nên đặt Lease ngắn (`2–8 giờ`); mạng PC văn phòng cố định giữ `8 ngày`."
          },
          {
            "err": "Cấu hình nhầm `Option 003 (Router)` ở mức **Server Options** thay vì **Scope Options** trong hệ thống có nhiều VLAN!",
            "fix": "Mỗi VLAN có một Default Gateway riêng nên Option 003 BẮT BUỘC đặt riêng trong từng Scope."
          }
        ],
        "securityNotes": "Bật cảnh báo giám sát khi tỷ lệ sử dụng Scope vượt ngưỡng **80%** (Event ID cảnh báo trên Event Viewer) để kịp thời mở rộng dải IP trước khi người dùng bị mất mạng.",
        "quiz": [
          {
            "q": "Ba mã **DHCP Option `003`, `006` và `015`** lần lượt cấp thông số mạng nào cho máy trạm?",
            "opts": [
              "`003`: Default Gateway (Router) • `006`: DNS Servers • `015`: DNS Domain Name",
              "`003`: DNS • `006`: Gateway • `015`: Mật khẩu Wi-Fi",
              "`003`: IPv6 • `006`: MAC • `015`: Port 80",
              "Cả ba đều cấp mật khẩu"
            ],
            "ans": 0,
            "exp": "Bộ ba Option 003 – 006 – 015 là kiến thức bắt buộc thuộc lòng của mọi SysAdmin."
          },
          {
            "q": "Mạng Wi-Fi thư viện/hội trường có hàng trăm sinh viên ra vào ngắn hạn mỗi ngày. Nên chọn **Lease Duration** nào thay cho mặc định 8 ngày?",
            "opts": [
              "Ngắn (ví dụ **2 đến 8 giờ**) để nhanh chóng thu hồi IP của thiết bị đã rời khỏi khu vực, tránh cạn kiệt Scope",
              "Tăng lên 365 ngày",
              "Đặt không giới hạn (Unlimited)",
              "Đặt 1 giây"
            ],
            "ans": 0,
            "exp": "Lease ngắn phù hợp mạng di động biến động cao; Lease 8 ngày phù hợp PC cố định."
          },
          {
            "q": "Khi thấy nhiều dòng mang tên **`BAD_ADDRESS`** trong bảng Address Leases của DHCP Manager, điều đó báo hiệu vấn đề gì?",
            "opts": [
              "Đang có xung đột trùng địa chỉ IP (Conflict) — thường do có thiết bị gán IP tĩnh thủ công đè lên dải cấp phát của DHCP",
              "Ổ cứng máy chủ bị hỏng bad sector",
              "Dịch vụ DNS bị tắt",
              "Cáp mạng bị đứt"
            ],
            "ans": 0,
            "exp": "Kiểm tra ngay các IP bị trùng, bổ sung Exclusion và bật Conflict Detection Attempts = 1 hoặc 2."
          },
          {
            "q": "Một máy trạm nhận được IP hợp lệ `192.168.20.105` và ping được IP `192.168.10.14`, nhưng KHÔNG thể mở web bằng tên `portal.school.example`. Nhiều khả năng Scope DHCP đang thiếu hoặc sai Option nào?",
            "opts": [
              "**Option 006 (DNS Servers)**",
              "Option 003 (Router)",
              "Option 001 (Subnet Mask)",
              "Không liên quan đến DHCP"
            ],
            "ans": 0,
            "exp": "Ping IP thành công nhưng không giải được tên → kiểm tra ngay Option 006 DNS!"
          },
          {
            "q": "Một máy trạm nhận được IP `192.168.20.105` và ping được các máy cùng phòng `192.168.20.x`, nhưng KHÔNG ping được máy chủ `192.168.10.10` ở VLAN khác. Nhiều khả năng Scope đang thiếu hoặc sai Option nào?",
            "opts": [
              "**Option 003 (Router / Default Gateway)**",
              "Option 015 (Domain Name)",
              "Option 006 (DNS)",
              "Option 044 (WINS)"
            ],
            "ans": 0,
            "exp": "Liên lạc được trong LAN nhưng không ra được Subnet khác → kiểm tra ngay Option 003 Default Gateway!"
          },
          {
            "q": "Tính năng **Conflict Detection Attempts** trên DHCP Server (mặc định là `0`) khi bật lên `1` hoặc `2` thực hiện việc gì?",
            "opts": [
              "DHCP Server tự động gửi gói ICMP Ping kiểm tra IP đó có đang được máy nào sử dụng không TRƯỚC khi cấp cho Client",
              "Tắt card mạng máy bị trùng",
              "Tự động xóa máy trạm khỏi AD",
              "Tăng gấp đôi thời gian Lease"
            ],
            "ans": 0,
            "exp": "Lưu ý không đặt quá cao (> 2) vì sẽ làm chậm tốc độ cấp phát IP."
          },
          {
            "q": "Khi tỷ lệ sử dụng IP của một DHCP Scope đạt `100%` (Pool Exhausted), máy trạm mới bật nguồn kết nối vào mạng sẽ nhận địa chỉ nào?",
            "opts": [
              "Địa chỉ APIPA `169.254.x.x` (không thể truy cập tài nguyên mạng)",
              "Tự động lấy IP của Domain Controller",
              "Nhận IP `0.0.0.0` và vào mạng bình thường",
              "Tự động tạo thêm 100 IP mới"
            ],
            "ans": 0,
            "exp": "Cần mở rộng dải Scope, rút ngắn Lease hoặc tạo Superscope khi cảnh báo vượt 80%."
          },
          {
            "q": "Lệnh PowerShell nào cấu hình Option 003 (Router) và Option 006 (DNS) cho một Scope IPv4?",
            "opts": [
              "`Set-DhcpServerv4OptionValue`",
              "`Add-ADOption`",
              "`Set-NetGatewayOption`",
              "`Update-IPOption`"
            ],
            "ans": 0,
            "exp": "Thuộc module `DhcpServer`."
          },
          {
            "q": "Nếu một Scope đang chạy bình thường nhưng quản trị viên vừa sửa **Option 006 (DNS Server)** từ IP cũ sang IP mới, các máy trạm đang bật có tự đổi DNS ngay trong 1 giây sau đó không?",
            "opts": [
              "Không tự đổi ngay tức thì! Chúng sẽ nhận Option mới ở lần gia hạn (50% Lease) hoặc nhận ngay lập tức khi chạy `ipconfig /renew` (hoặc khởi động lại)",
              "Tự đổi ngay lập tức trong 0.1 giây",
              "Không bao giờ đổi dù cài lại Windows",
              "Phải xóa toàn bộ Active Directory"
            ],
            "ans": 0,
            "exp": "Muốn máy trạm nhận ngay thay đổi Option có thể chạy `ipconfig /renew` hoặc giảm trước Lease."
          },
          {
            "q": "Khi xử lý sự cố 1 máy trạm không nhận được IP, lệnh kiểm tra đầy đủ IP, Subnet Mask, Gateway, DNS, DHCP Server và thời hạn Lease trên Windows là gì?",
            "opts": [
              "`ipconfig /all`",
              "`ipconfig /help`",
              "`dir /all`",
              "`cls`"
            ],
            "ans": 0,
            "exp": "`ipconfig /all` cho thấy ngay trường `DHCP Enabled`, `DHCP Server` và `Lease Obtained/Expires`."
          }
        ],
        "summary": "Chọn đúng Lease Duration, cấu hình chuẩn Option 003/006/015 và nắm quy trình xử lý APIPA/BAD_ADDRESS giúp dịch vụ DHCP vận hành bền bỉ không bao giờ nghẽn."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 8 – Quản trị DHCP Server",
      "questions": [
        {
          "q": "Trình tự 4 gói tin chuẩn trong quy trình cấp phát IP DHCP là gì?",
          "opts": [
            "Discover → Offer → Request → Acknowledge (DORA)",
            "Request → Discover → ACK → Offer",
            "SYN → SYN-ACK → ACK → FIN",
            "Query → Cache → Reply → Flush"
          ],
          "ans": 0,
          "exp": "DORA trên UDP 67/68."
        },
        {
          "q": "Bước bắt buộc sau khi cài DHCP Server trong mạng Active Directory để dịch vụ bắt đầu cấp IP là gì?",
          "opts": [
            "Authorize DHCP Server trong Active Directory (cần quyền Enterprise Admin)",
            "Tắt Firewall",
            "Cài IIS Web Server",
            "Tạo Forward Zone"
          ],
          "ans": 0,
          "exp": "Chưa Authorize thì DHCP Server trên AD sẽ từ chối cấp IP."
        },
        {
          "q": "Phân biệt nhanh Exclusion và Reservation?",
          "opts": [
            "Exclusion cấm DHCP cấp dải IP tĩnh thủ công; Reservation cố định 1 IP cho 1 địa chỉ MAC cụ thể",
            "Hai chức năng giống hệt nhau",
            "Exclusion dùng địa chỉ MAC",
            "Reservation cấm máy nhận IP"
          ],
          "ans": 0,
          "exp": "Nhớ rõ Exclusion ≠ Reservation."
        },
        {
          "q": "Mã DHCP Option `003` và `006` tương ứng với hai thông số nào?",
          "opts": [
            "Default Gateway (003) và DNS Servers (006)",
            "DNS Servers (003) và Default Gateway (006)",
            "NTP và SMTP",
            "Domain Name và WINS"
          ],
          "ans": 0,
          "exp": "Option 003 là Router/Gateway, Option 006 là DNS, Option 015 là Domain Name."
        },
        {
          "q": "Khi thấy nhãn `BAD_ADDRESS` trong bảng DHCP Leases, nguyên nhân là gì?",
          "opts": [
            "Phát hiện xung đột trùng địa chỉ IP trên mạng",
            "Hết hạn bản quyền Windows",
            "Lỗi DNS Forwarder",
            "Chưa bật IIS"
          ],
          "ans": 0,
          "exp": "Kiểm tra thiết bị đặt IP tĩnh trùng dải DHCP và thêm Exclusion."
        }
      ]
    }
  },
  {
    "id": 9,
    "title": "Chương 9. Quản lý ổ đĩa và lưu trữ",
    "desc": "Disk Management, bảng phân vùng MBR & GPT, hệ thống tệp NTFS & ReFS, công nghệ RAID 0/1/5/6/10, Storage Spaces và giám sát dung lượng.",
    "lessons": [
      {
        "id": 33,
        "title": "Bài 33. Disk Management, MBR và GPT",
        "simId": "ws-sim-raid",
        "labModule": "storage",
        "objectives": [
          "So sánh chính xác hai chuẩn bảng phân vùng **MBR (Master Boot Record)** và **GPT (GUID Partition Table)** về giới hạn dung lượng (2 TB vs hàng ZB), số lượng phân vùng và tương thích UEFI.",
          "Thực hiện thuần thục quy trình khởi tạo ổ đĩa mới trên Windows Server: **Online → Initialize (GPT) → New Simple Volume → Format → Assign Drive Letter**.",
          "Phân biệt **Basic Disk** và **Dynamic Disk** (và lưu ý Microsoft hiện đã đánh dấu Dynamic Disk lỗi thời, khuyến nghị dùng **Storage Spaces** thay thế!)."
        ],
        "coreTheory": [
          "Khi gắn một ổ cứng mới vào máy chủ Windows Server, trước khi tạo phân vùng lưu trữ bạn phải khởi tạo (**Initialize**) bảng phân vùng theo chuẩn **MBR** hoặc **GPT**:\n• **MBR (cũ)**: giới hạn dung lượng tối đa chỉ **2 TB** mỗi đĩa, tối đa **4 phân vùng chính** (hoặc 3 Primary + 1 Extended), lưu duy nhất 1 bảng phân vùng ở đầu đĩa (hỏng là mất hết cấu trúc!), dùng cho BIOS Legacy cũ.\n• **GPT (chuẩn hiện đại cho mọi Windows Server 2019/2022/2025)**: hỗ trợ ổ đĩa vượt xa **2 TB** (lên tới hàng tỷ TB / 9.4 ZB lý thuyết), hỗ trợ tới **128 phân vùng chính** trên Windows, lưu **bản sao dự phòng bảng phân vùng ở cả đầu và cuối đĩa** kèm mã kiểm tra CRC32 chống hỏng, và là chuẩn bắt buộc cho **UEFI & Secure Boot**!",
          "Khuyến nghị chính thức của Microsoft: luôn chọn **GPT** cho mọi ổ đĩa mới trên Windows Server! Ngoài ra, không cần chuyển sang **Dynamic Disk** cũ nữa (đã deprecated) — khi cần gộp nhiều ổ đĩa và chịu lỗi bằng phần mềm hãy dùng **Storage Spaces** (Bài 35)."
        ],
        "versionDiff": "Windows Server 2022 và 2025 cải tiến lớn ngăn xếp lưu trữ NVMe (tăng tới ~80% IOPS trên Windows Server 2025) và tiếp tục khuyến nghị mạnh GPT + Storage Spaces thay thế hoàn toàn MBR + Dynamic Disk.",
        "glossary": [
          {
            "en": "MBR (Master Boot Record)",
            "vi": "Chuẩn bảng phân vùng cũ, giới hạn tối đa 2 TB và 4 phân vùng chính"
          },
          {
            "en": "GPT (GUID Partition Table)",
            "vi": "Chuẩn bảng phân vùng hiện đại cho UEFI, hỗ trợ > 2 TB, 128 phân vùng và sao lưu CRC"
          },
          {
            "en": "Initialize Disk",
            "vi": "Thao tác ghi cấu trúc bảng phân vùng MBR/GPT lên ổ đĩa trắng mới gắn vào"
          },
          {
            "en": "Disk Management (diskmgmt.msc)",
            "vi": "Công cụ đồ họa quản lý ổ đĩa, phân vùng và ký tự ổ đĩa trên Windows"
          }
        ],
        "diagram": {
          "title": "Quy trình đưa ổ đĩa mới vào sử dụng trên Windows Server",
          "nodes": [
            "1. Gắn đĩa mới (Offline/Unknown)",
            "2. Bring Online",
            "3. Initialize Disk → Chọn GPT",
            "4. New Volume & Mở rộng/Thu nhỏ",
            "5. Format NTFS/ReFS & Gán ký tự (D:, E:)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Quản lý Ổ đĩa & RAID",
          "desc": "Thêm ổ đĩa mới, tạo phân vùng, thay đổi dung lượng phân vùng và định dạng NTFS/ReFS trực tiếp."
        },
        "steps": [
          "Mở thẻ **Ổ đĩa & RAID** trong Windows Server Lab.",
          "Bấm **+ Thêm ổ đĩa mới** (ví dụ 4 TB), khởi tạo chuẩn **GPT**, tạo phân vùng và định dạng **NTFS**.",
          "Thử thay đổi dung lượng phân vùng (Extend / Shrink) và quan sát biểu đồ dung lượng cập nhật tức thời."
        ],
        "powershell": {
          "cmd": "Get-Disk; Initialize-Disk -Number 1 -PartitionStyle GPT; New-Partition -DiskNumber 1 -UseMaximumSize -AssignDriveLetter | Format-Volume -FileSystem NTFS -NewFileSystemLabel \"Data\" -Confirm:$false",
          "desc": "Khởi tạo ổ đĩa số 1 theo chuẩn GPT, tạo phân vùng toàn đĩa, tự gán ký tự ổ và định dạng NTFS trong 1 chuỗi Pipeline!"
        },
        "realExample": "Kỹ thuật viên gắn ổ cứng mới **4 TB** vào File Server nhưng lỡ chọn chuẩn **MBR** → hệ thống chỉ dùng được 2 TB đầu tiên, còn 2 TB còn lại bị khóa xám \"Unallocated\" không tạo được phân vùng! Chuyển sang **GPT** lập tức mở khóa trọn vẹn 4 TB!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên Windows Server Lab (mô-đun Ổ đĩa & RAID), thêm 1 ổ đĩa 4 TB chuẩn GPT, tạo 2 phân vùng `Data (NTFS)` và `Backup (ReFS)`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "So sánh chi tiết 5 tiêu chí giữa MBR và GPT, và giải thích lệnh `mbr2gpt.exe` dùng trong trường hợp nào."
        },
        "commonErrors": [
          {
            "err": "Khởi tạo ổ cứng 4 TB hoặc 8 TB theo chuẩn **MBR** khiến bị khóa mất toàn bộ dung lượng vượt quá 2 TB!",
            "fix": "Mọi ổ đĩa lớn hơn 2 TB BẮT BUỘC dùng chuẩn **GPT** (thực tế nên dùng GPT cho TẤT CẢ các ổ đĩa mới kể cả dưới 2 TB!)."
          },
          {
            "err": "Bấm nhầm `Format` hoặc `Clear-Disk` trên nhầm số hiệu đĩa (`DiskNumber 0` thay vì `DiskNumber 1`).",
            "fix": "Luôn chạy `Get-Disk` kiểm tra kỹ cột `Number`, `FriendlyName` và `Size` trước khi chạy bất kỳ lệnh định dạng nào."
          }
        ],
        "securityNotes": "Khi thay thế hoặc thanh lý ổ cứng cũ của máy chủ chứa dữ liệu nhạy cảm, không chỉ xóa nhanh (Quick Format) mà phải xóa trắng an toàn (Zero-fill / Secure Erase) hoặc hủy vật lý theo quy chuẩn an toàn thông tin.",
        "quiz": [
          {
            "q": "Giới hạn dung lượng tối đa mỗi ổ đĩa và số phân vùng chính tối đa của chuẩn **MBR** cũ là bao nhiêu?",
            "opts": [
              "Tối đa **2 TB** và **4 phân vùng chính**",
              "Tối đa 100 TB và 128 phân vùng",
              "Không giới hạn dung lượng",
              "Tối đa 32 GB và 1 phân vùng"
            ],
            "ans": 0,
            "exp": "Đó là lý do ổ đĩa 4 TB chọn nhầm MBR sẽ bị bỏ phí 2 TB còn lại."
          },
          {
            "q": "Trên Windows Server 2022/2025, chuẩn **GPT** hỗ trợ tối đa bao nhiêu phân vùng chính và ưu điểm độ tin cậy nào?",
            "opts": [
              "Tối đa **128 phân vùng chính** (vượt xa giới hạn 2 TB), có bản sao dự phòng bảng phân vùng ở cuối đĩa và kiểm tra lỗi bằng **CRC32**",
              "Chỉ hỗ trợ tối đa 4 phân vùng",
              "Chỉ chạy với BIOS Legacy cũ",
              "Không hỗ trợ hệ điều hành Windows"
            ],
            "ans": 0,
            "exp": "GPT vượt trội hoàn toàn MBR về cả quy mô lẫn độ bền cấu trúc."
          },
          {
            "q": "Chuẩn bảng phân vùng nào là điều kiện BẮT BUỘC để cài đặt Windows Server ở chế độ **UEFI + Secure Boot**?",
            "opts": [
              "GPT (GUID Partition Table)",
              "MBR",
              "FAT12",
              "CDFS"
            ],
            "ans": 0,
            "exp": "UEFI boot dựa vào phân vùng EFI System Partition (ESP) trên đĩa GPT."
          },
          {
            "q": "Công cụ tích hợp sẵn của Windows cho phép chuyển đổi đĩa hệ thống từ MBR sang GPT mà KHÔNG làm mất dữ liệu hiện có là gì?",
            "opts": [
              "`mbr2gpt.exe`",
              "`format.com`",
              "`deltree`",
              "`chkdsk /erase`"
            ],
            "ans": 0,
            "exp": "`mbr2gpt /validate` rồi `mbr2gpt /convert` hỗ trợ chuyển đổi an toàn khi nâng cấp sang UEFI."
          },
          {
            "q": "Lệnh PowerShell nào dùng để khởi tạo ổ đĩa số `2` theo chuẩn GPT?",
            "opts": [
              "`Initialize-Disk -Number 2 -PartitionStyle GPT`",
              "`Start-Disk 2`",
              "`Create-GPTDisk 2`",
              "`Format-Disk -GPT 2`"
            ],
            "ans": 0,
            "exp": "Thuộc module `Storage` tích hợp sẵn trong Windows Server."
          },
          {
            "q": "Tại sao Microsoft hiện khuyến nghị KHÔNG sử dụng **Dynamic Disk** cho các triển khai Windows Server mới?",
            "opts": [
              "Dynamic Disk đã bị đánh dấu lỗi thời (Deprecated); Microsoft khuyến nghị dùng **Storage Spaces** linh hoạt và bền vững hơn nhiều",
              "Vì Dynamic Disk chỉ chạy trên đĩa mềm",
              "Vì không hỗ trợ chữ cái ổ đĩa",
              "Vì chỉ chạy được với FAT32"
            ],
            "ans": 0,
            "exp": "Storage Spaces là nền tảng lưu trữ phần mềm hiện đại của Windows Server."
          },
          {
            "q": "Để mở nhanh giao diện đồ họa **Disk Management** từ hộp thoại Run (`Win + R`), ta gõ lệnh nào?",
            "opts": [
              "`diskmgmt.msc`",
              "`dsa.msc`",
              "`gpmc.msc`",
              "`services.msc`"
            ],
            "ans": 0,
            "exp": "`diskmgmt.msc` mở trực tiếp quản lý đĩa; `dsa.msc` là ADUC; `gpmc.msc` là Group Policy."
          },
          {
            "q": "Điều kiện để mở rộng (Extend Volume) một phân vùng NTFS trong Disk Management là gì?",
            "opts": [
              "Phải có vùng dung lượng trống chưa cấp phát (**Unallocated Space**) nằm liền kề NGAY BÊN PHẢI phân vùng đó trên cùng ổ đĩa",
              "Phải có thêm 1 màn hình",
              "Phải định dạng lại sang FAT32",
              "Không cần dung lượng trống"
            ],
            "ans": 0,
            "exp": "Nếu có phân vùng Recovery chắn ở giữa, cần xử lý trước hoặc dùng Storage Pool."
          },
          {
            "q": "Đâu là sự khác nhau giữa **Quick Format** và **Full Format** khi định dạng ổ đĩa trên Windows Server?",
            "opts": [
              "Quick Format chỉ tạo lại bảng mục lục hệ thống tệp rất nhanh (không xóa đè từng sector); Full Format ghi đè toàn bộ số 0 lên từng sector và quét kiểm tra bad sector",
              "Full Format nhanh hơn 100 lần",
              "Quick Format làm giảm nửa dung lượng ổ đĩa",
              "Hai tùy chọn giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Full Format rất hữu ích khi kiểm tra đĩa mới hoặc xóa sạch dữ liệu cũ."
          },
          {
            "q": "Nếu một ổ đĩa 6 TB vừa gắn vào máy chủ hiển thị trạng thái **Offline** trong Disk Management, bước đầu tiên phải làm là gì?",
            "opts": [
              "Đưa đĩa sang trạng thái **Online** (`Set-Disk -Number X -IsOffline $false`), sau đó mới Initialize GPT và tạo Volume",
              "Tháo ổ cứng vứt đi",
              "Cài lại Windows Server",
              "Tắt Firewall"
            ],
            "ans": 0,
            "exp": "Đĩa SAN/iSCSI hoặc đĩa mới gắn thường ở chế độ Offline mặc định theo chính sách SAN Policy để bảo vệ dữ liệu."
          }
        ],
        "summary": "GPT là tiêu chuẩn bắt buộc cho ổ đĩa > 2 TB, UEFI và an toàn bảng phân vùng; kết hợp PowerShell `Get-Disk / Initialize-Disk / New-Partition / Format-Volume` giúp quản lý lưu trữ chính xác tuyệt đối."
      },
      {
        "id": 34,
        "title": "Bài 34. Phân vùng ổ đĩa, NTFS và ReFS",
        "simId": "ws-sim-raid",
        "labModule": "storage",
        "objectives": [
          "So sánh toàn diện hai hệ thống tệp chủ lực của Windows Server: **NTFS** và **ReFS (Resilient File System)**.",
          "Nắm rõ 6 tính năng vàng của **NTFS**: Phân quyền ACL chi tiết, Mã hóa EFS/BitLocker, Nén tệp (Compression), Disk Quota, Shadow Copies (VSS) và Journaling.",
          "Hiểu chính xác khi nào NÊN chọn **ReFS** (lưu trữ máy ảo Hyper-V VHDX, kho Backup, dữ liệu lớn cần chống hỏng bit tự động — Integrity Streams & Block Cloning) và những giới hạn của ReFS (không dùng cho ổ khởi động Windows C: và không hỗ trợ Disk Quota / EFS)."
        ],
        "coreTheory": [
          "**NTFS (New Technology File System)** là hệ thống tệp tiêu chuẩn, đa năng và ổn định nhất trên Windows Server suốt nhiều thập kỷ: nó BẮT BUỘC dùng cho phân vùng cài đặt hệ điều hành (`C:`) và thư mục `SYSVOL`, hỗ trợ đầy đủ **NTFS Permissions (ACL)**, **Disk Quota**, **Compression**, **EFS**, **Shadow Copies (VSS)** và khả năng tương thích 100% với mọi phần mềm.",
          "**ReFS (Resilient File System)** là hệ thống tệp thế hệ mới của Microsoft được thiết kế chuyên biệt cho **độ bền dữ liệu cực cao và quy mô lưu trữ khổng lồ** (hỗ trợ Volume tới **35 Petabytes**!): hai vũ khí đột phá của ReFS là **(1) Integrity Streams** (tự động tính mã kiểm tra checksum cho metadata/dữ liệu và tự chữa lành hỏng bit – *bit rot* – khi kết hợp với Storage Spaces Mirror/Parity!) và **(2) Block Cloning** (sao chép tệp VHDX hàng trăm GB hoặc gộp bản sao lưu Hyper-V/Veeam chỉ trong **vài giây** bằng cách nhân bản con trỏ siêu dữ liệu thay vì chép vật lý từng byte!).",
          "**Chọn NTFS hay ReFS?** Dùng **NTFS** cho ổ hệ điều hành `C:`, `SYSVOL` và File Server cần Disk Quota/nén tệp; dùng **ReFS** cho phân vùng lưu máy ảo **Hyper-V (VHDX)**, **kho Backup** và **Storage Spaces Direct**!"
        ],
        "versionDiff": "Windows Server 2025 bổ sung tính năng **ReFS Native Deduplication & Compression** cho khối lượng công việc ảo hóa và lưu trữ lớn, giúp tiết kiệm dung lượng đáng kể so với Windows Server 2019/2022.",
        "glossary": [
          {
            "en": "NTFS",
            "vi": "Hệ thống tệp tiêu chuẩn của Windows hỗ trợ ACL, Quota, EFS, VSS và khởi động hệ điều hành"
          },
          {
            "en": "ReFS (Resilient File System)",
            "vi": "Hệ thống tệp siêu bền chống hỏng bit (Integrity Streams) và sao chép siêu tốc (Block Cloning)"
          },
          {
            "en": "Integrity Streams",
            "vi": "Cơ chế checksum tự phát hiện và tự sửa lỗi dữ liệu âm thầm (bit rot) của ReFS"
          },
          {
            "en": "Block Cloning",
            "vi": "Kỹ thuật sao chép nhanh VHDX/Backup trong tích tắc bằng tham chiếu khối dữ liệu"
          }
        ],
        "diagram": {
          "title": "So sánh chọn hệ thống tệp NTFS vs ReFS trên Windows Server",
          "nodes": [
            "Ổ C: (Hệ điều hành + SYSVOL) → BẮT BUỘC NTFS",
            "File Server cần Disk Quota / EFS → Chọn NTFS",
            "Ổ chứa máy ảo Hyper-V (.vhdx) → Khuyến nghị ReFS",
            "Kho lưu trữ Backup lớn (Veeam/WSB) → Khuyến nghị ReFS"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Quản lý Ổ đĩa & RAID → Định dạng NTFS / ReFS",
          "desc": "Tạo phân vùng và chuyển đổi lựa chọn giữa NTFS và ReFS để xem các tính năng hỗ trợ tương ứng."
        },
        "steps": [
          "Mở mô-đun **Ổ đĩa & RAID** trong Windows Server Lab và tạo 2 phân vùng trên ổ dữ liệu: một phân vùng `NTFS` cho File Server, một phân vùng `ReFS` cho máy ảo Hyper-V.",
          "Đối chiếu bảng tính năng: NTFS hỗ trợ Boot/Quota/EFS/Compression; ReFS hỗ trợ Integrity Streams/Block Cloning/Volume siêu lớn.",
          "Kiểm tra tình huống thực tế chọn hệ thống tệp phù hợp cho từng máy chủ trong hệ thống trường học."
        ],
        "powershell": {
          "cmd": "Format-Volume -DriveLetter E -FileSystem ReFS -AllocationUnitSize 65536 -NewFileSystemLabel \"HyperV_Store\" -Confirm:$false",
          "desc": "Định dạng ổ E: sang hệ thống tệp ReFS với kích thước cụm 64 KB tối ưu cho máy ảo Hyper-V."
        },
        "realExample": "Khi sao chép một tệp đĩa ảo Hyper-V dung lượng 120 GB hoặc hợp nhất Checkpoint trên ổ **NTFS** mất tới 8–12 phút đọc/ghi đĩa; trên ổ **ReFS** nhờ **Block Cloning** thao tác hoàn tất trong **chưa đầy 3 giây**!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Ghép 5 kịch bản lưu trữ (Ổ C: Windows, Thư mục SYSVOL, Thư mục Home học sinh cần Disk Quota, Kho đĩa ảo Hyper-V, Kho Backup lớn) với hệ thống tệp tối ưu (NTFS hay ReFS)."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích cơ chế tự chữa lành lỗi bit âm thầm (Silent Data Corruption / Bit Rot) khi kết hợp **ReFS Integrity Streams** với **Storage Spaces Mirror**."
        },
        "commonErrors": [
          {
            "err": "Định dạng phân vùng lưu dữ liệu người dùng sang **ReFS** rồi tìm mãi không thấy thẻ **Disk Quota** để giới hạn dung lượng cho từng học sinh!",
            "fix": "ReFS không hỗ trợ Disk Quota truyền thống của NTFS; File Server cần hạn ngạch người dùng/FSRM hãy dùng **NTFS**!"
          },
          {
            "err": "Định dạng phân vùng lưu tệp sao lưu dung lượng lớn sang **FAT32** rồi bị báo lỗi không thể ghi tệp trên 4 GB!",
            "fix": "FAT32 giới hạn kích thước mỗi tệp tối đa 4 GB; trên máy chủ Windows Server chỉ dùng **NTFS** hoặc **ReFS**."
          }
        ],
        "securityNotes": "Cả NTFS và ReFS đều hỗ trợ mã hóa toàn phân vùng bằng **BitLocker Drive Encryption** (kết hợp TPM 2.0) để bảo vệ dữ liệu nếu ổ cứng máy chủ bị đánh cắp vật lý.",
        "quiz": [
          {
            "q": "Phân vùng cài đặt hệ điều hành Windows Server (`C:`) và thư mục `SYSVOL` của Active Directory BẮT BUỘC phải dùng hệ thống tệp nào?",
            "opts": [
              "NTFS",
              "ReFS",
              "FAT32",
              "exFAT"
            ],
            "ans": 0,
            "exp": "Windows Server không hỗ trợ khởi động (Boot) từ ReFS."
          },
          {
            "q": "Hai tính năng kỹ thuật đột phá khiến **ReFS** vượt trội hơn NTFS khi lưu trữ máy ảo Hyper-V (`.vhdx`) và kho Backup là gì?",
            "opts": [
              "**Integrity Streams** (checksum tự phát hiện/chữa lỗi bit rot) và **Block Cloning** (sao chép/gộp tệp cực lớn trong vài giây)",
              "Tự động tăng gấp đôi dung lượng ổ cứng vật lý",
              "Hỗ trợ khởi động MS-DOS",
              "Giới hạn mỗi tệp dưới 4 GB"
            ],
            "ans": 0,
            "exp": "Block Cloning và Integrity Streams biến ReFS thành chuẩn vàng cho lưu trữ ảo hóa Windows."
          },
          {
            "q": "Tính năng nào sau đây được hỗ trợ trên **NTFS** nhưng **KHÔNG hỗ trợ** trên **ReFS**?",
            "opts": [
              "Khởi động hệ điều hành (Boot), Disk Quota cổ điển và mã hóa tệp EFS",
              "Hỗ trợ phân quyền truy cập ACL",
              "Hỗ trợ BitLocker",
              "Hỗ trợ tệp lớn hơn 4 GB"
            ],
            "ans": 0,
            "exp": "Cả NTFS và ReFS đều hỗ trợ ACL bảo mật và BitLocker, nhưng Boot/EFS/NTFS Quota chỉ có trên NTFS."
          },
          {
            "q": "Kích thước tệp tin tối đa của hệ thống tệp **FAT32** là bao nhiêu (lý do không bao giờ dùng FAT32 cho máy chủ)?",
            "opts": [
              "4 GB (không thể chứa tệp ISO Windows Server hay đĩa ảo VHDX!)",
              "4 TB",
              "35 PB",
              "Không giới hạn"
            ],
            "ans": 0,
            "exp": "Mọi ổ đĩa dữ liệu máy chủ chỉ dùng NTFS hoặc ReFS."
          },
          {
            "q": "Cơ chế **Integrity Streams** của ReFS kết hợp với thành phần nào để có thể **tự động sửa chữa (auto-heal)** khối dữ liệu bị hỏng bit?",
            "opts": [
              "Storage Spaces ở chế độ có dự phòng (Mirror hoặc Parity)",
              "Một ổ cứng đơn lẻ không có dự phòng",
              "Card âm thanh",
              "Bàn phím USB"
            ],
            "ans": 0,
            "exp": "Khi checksum phát hiện bản sao 1 bị hỏng bit, ReFS tự đọc bản sao lành từ Storage Spaces Mirror để ghi sửa lại ngay lập tức!"
          },
          {
            "q": "Kích thước đơn vị phân bổ (**Allocation Unit Size**) khuyến nghị của Microsoft khi định dạng phân vùng **ReFS** cho Hyper-V hoặc lưu trữ tệp lớn là gì?",
            "opts": [
              "64 KB (`65536` bytes)",
              "512 bytes",
              "1 KB",
              "100 MB"
            ],
            "ans": 0,
            "exp": "Cluster 64 KB tối ưu cho các tệp đĩa ảo VHDX và tệp Backup dung lượng lớn."
          },
          {
            "q": "Tính năng mới nào về **ReFS** được Microsoft bổ sung trên **Windows Server 2025**?",
            "opts": [
              "ReFS Native Deduplication and Compression (khử trùng lặp và nén dữ liệu gốc trên ReFS)",
              "Xóa bỏ hoàn toàn ReFS",
              "Giảm giới hạn ReFS xuống 2 GB",
              "Chỉ cho phép đọc không cho ghi"
            ],
            "ans": 0,
            "exp": "Giúp giảm mạnh dung lượng lưu trữ thực tế cho kho máy ảo và bản sao lưu."
          },
          {
            "q": "Vì sao nên chọn **NTFS** cho ổ đĩa `D:\\Share` của File Server trường học nơi mỗi học sinh cần bị giới hạn dung lượng 2 GB?",
            "opts": [
              "Vì NTFS hỗ trợ đầy đủ NTFS Permissions, Disk Quota, FSRM và Shadow Copies (Previous Versions)",
              "Vì ReFS không lưu được tệp Word",
              "Vì NTFS không bao giờ bị đầy",
              "Vì ReFS chỉ chạy trên Linux"
            ],
            "ans": 0,
            "exp": "NTFS là lựa chọn chuẩn và đầy đủ tính năng nhất cho File Server tổng hợp."
          },
          {
            "q": "Công nghệ **Volume Shadow Copy Service (VSS)** trên NTFS mang lại tiện ích gì cho người dùng văn phòng?",
            "opts": [
              "Tạo bản chụp nhanh theo lịch cho phép người dùng tự khôi phục phiên bản tệp cũ (**Previous Versions**) khi lỡ sửa hoặc xóa nhầm mà không cần nhờ IT!",
              "Tự động xóa dữ liệu cũ",
              "Tăng tốc độ Internet",
              "Đổi font chữ tài liệu"
            ],
            "ans": 0,
            "exp": "VSS là lớp bảo vệ tuyến đầu siêu tiện lợi trước thao tác nhầm của người dùng."
          },
          {
            "q": "Công nghệ **BitLocker Drive Encryption** trên Windows Server bảo vệ máy chủ trước nguy cơ nào?",
            "opts": [
              "Ngăn kẻ xấu đọc trộm dữ liệu nếu ổ cứng vật lý bị tháo mang ra khỏi phòng máy chủ",
              "Chặn thư rác email",
              "Chặn lỗi cú pháp PowerShell",
              "Thay thế hoàn toàn Firewall"
            ],
            "ans": 0,
            "exp": "BitLocker mã hóa toàn bộ phân vùng ở trạng thái nghỉ (Data at Rest)."
          }
        ],
        "summary": "NTFS là chuẩn mực đa năng bắt buộc cho ổ hệ thống và File Server có Quota; ReFS là lựa chọn vượt trội về độ bền chống hỏng bit và tốc độ Block Cloning cho Hyper-V và kho Backup lớn."
      },
      {
        "id": 35,
        "title": "Bài 35. RAID và Storage Spaces",
        "simId": "ws-sim-raid",
        "labModule": "storage",
        "objectives": [
          "Tính chính xác **dung lượng khả dụng**, **số ổ tối thiểu** và **khả năng chịu lỗi hỏng ổ đĩa** của 5 cấp độ **RAID 0, RAID 1, RAID 5, RAID 6 và RAID 10**.",
          "Phân biệt rạch ròi **Hardware RAID** (card RAID chuyên dụng), **Software RAID** và **Windows Storage Spaces** (Simple / Mirror / Parity).",
          "Khắc ghi nguyên tắc vàng: **RAID tăng tính sẵn sàng (Uptime) khi hỏng đĩa vật lý — RAID TUYỆT ĐỐI KHÔNG THAY THẾ SAO LƯU DỮ LIỆU (Backup)!**"
        ],
        "coreTheory": [
          "**RAID (Redundant Array of Independent Disks)** kết hợp nhiều ổ đĩa vật lý thành một không gian lưu trữ logic duy nhất nhằm tăng tốc độ và/hoặc tăng khả năng chịu lỗi khi ổ đĩa hỏng:\n• **RAID 0 (Striping, ≥ 2 đĩa)**: tốc độ đọc/ghi cực nhanh, dung lượng = $N \times S$, **KHÔNG chịu lỗi (0 đĩa)** — hỏng 1 đĩa mất SẠCH 100% dữ liệu!\n• **RAID 1 (Mirroring, 2 đĩa)**: sao gương 1–1, dung lượng = $1 \times S$ (50% hiệu suất), chịu hỏng **1 đĩa**.\n• **RAID 5 (Striping + 1 Parity, ≥ 3 đĩa)**: dung lượng = $(N - 1) \times S$, chịu hỏng **1 đĩa** (rất phổ biến cho File Server, nhưng cảnh báo rủi ro hỏng đĩa thứ 2 khi Rebuild các ổ HDD dung lượng quá lớn > 8 TB!).\n• **RAID 6 (Striping + 2 Parity, ≥ 4 đĩa)**: dung lượng = $(N - 2) \times S$, chịu hỏng **2 đĩa bất kỳ**!\n• **RAID 10 (1+0, ≥ 4 đĩa chẵn)**: vừa Mirror vừa Stripe — tốc độ cực cao + chịu lỗi mạnh (hỏng ít nhất 1 đĩa mỗi cặp Mirror), dung lượng = $(N / 2) \times S$ (lựa chọn vàng cho CSDL SQL & Hyper-V!).",
          "**Storage Spaces** tích hợp sẵn trong Windows Server 2019/2022/2025 là công nghệ lưu trữ phần mềm hiện đại gộp các ổ đĩa vật lý vào **Storage Pool**, rồi tạo các **Virtual Disk** với 3 kiểu chịu lỗi tương đương: **Simple** (≈ RAID 0), **Two-way/Three-way Mirror** (≈ RAID 1/10) và **Single/Dual Parity** (≈ RAID 5/6). Trên bản Datacenter còn có **Storage Spaces Direct (S2D)** gộp ổ đĩa cục bộ của nhiều máy chủ trong cụm Cluster!",
          "**QUY TẮC SỐNG CÒN**: **RAID KHÔNG PHẢI LÀ BACKUP!** Nếu bạn lỡ chạy `DELETE`, xóa nhầm thư mục hay bị mã độc **Ransomware** mã hóa dữ liệu, RAID sẽ... **sao chép ngay hành động xóa/mã hóa đó sang tất cả các ổ đĩa gương trong 0.001 giây**! Luôn cần sao lưu độc lập 3-2-1!"
        ],
        "versionDiff": "Windows Server 2022/2025 bổ sung tốc độ điều chỉnh Rebuild (Storage Repair Speed) thông minh cho Storage Spaces và mở rộng năng lực Storage Spaces Direct (S2D) hỗ trợ quy mô cụm siêu hội tụ lớn hơn.",
        "glossary": [
          {
            "en": "RAID 0 / 1 / 5 / 6 / 10",
            "vi": "Các cấp độ mảng ổ đĩa độc lập tối ưu tốc độ và khả năng chịu lỗi phần cứng"
          },
          {
            "en": "Parity",
            "vi": "Thông tin chẵn lẻ dùng để tái tạo lại dữ liệu của ổ đĩa bị hỏng trong RAID 5/6"
          },
          {
            "en": "Storage Spaces",
            "vi": "Công nghệ ảo hóa lưu trữ phần mềm (Storage Pool → Virtual Disk) tích hợp trên Windows Server"
          },
          {
            "en": "Hot Spare",
            "vi": "Ổ đĩa dự phòng cắm sẵn tự động thế chỗ Rebuild ngay khi một ổ trong mảng RAID hỏng"
          }
        ],
        "diagram": {
          "title": "Bảng tóm tắt 5 cấp độ RAID (với ổ mẫu 2 TB/ổ)",
          "nodes": [
            "RAID 0 (2×2TB): 4TB khả dụng • Chịu 0 đĩa hỏng",
            "RAID 1 (2×2TB): 2TB khả dụng • Chịu 1 đĩa hỏng",
            "RAID 5 (4×2TB): 6TB khả dụng • Chịu 1 đĩa hỏng",
            "RAID 6 (4×2TB): 4TB khả dụng • Chịu 2 đĩa hỏng",
            "RAID 10 (4×2TB): 4TB khả dụng • Tốc độ cao & Chịu lỗi mạnh"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Quản lý Ổ đĩa & RAID → Mô phỏng RAID 0/1/5/6/10",
          "desc": "Chọn cấp RAID, điều chỉnh số lượng và dung lượng ổ đĩa, sau đó **bấm làm hỏng 1–2 ổ đĩa** để chứng kiến mảng sống sót hay mất dữ liệu ngay lập tức!"
        },
        "steps": [
          "Mở mô phỏng **RAID & Lưu trữ** bên dưới (hoặc trong Windows Server Lab).",
          "Thử cấu hình **4 ổ đĩa × 4 TB** lần lượt ở RAID 0, RAID 5, RAID 6 và RAID 10 để so sánh dung lượng khả dụng.",
          "Bấm nút **\"Giả lập hỏng 1 ổ đĩa\"** rồi **\"Hỏng ổ thứ 2\"** để kiểm chứng tận mắt khả năng chịu lỗi của từng cấp độ RAID!"
        ],
        "powershell": {
          "cmd": "Get-PhysicalDisk; Get-StoragePool; Get-VirtualDisk | Format-Table FriendlyName, ResiliencySettingName, Size, HealthStatus",
          "desc": "Kiểm tra danh sách ổ đĩa vật lý, Storage Pool và trạng thái sức khỏe (Healthy/Degraded) của Storage Spaces."
        },
        "realExample": "Máy chủ File Server của trường dùng **4 ổ SSD 2 TB cấu hình RAID 5** (dung lượng khả dụng **6 TB**): một ổ đĩa bị chết giữa buổi học, mảng chuyển trạng thái `Degraded` nhưng 120 học sinh vẫn nộp bài bình thường không hề gián đoạn — kỹ thuật viên rút nóng thay ổ mới để RAID tự Rebuild!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Tính dung lượng khả dụng và số ổ hỏng tối đa cho 6 ổ đĩa 4 TB khi cấu hình: (A) RAID 5; (B) RAID 6; (C) RAID 10."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Mở mô phỏng RAID trong Windows Server Lab, so sánh sự cố hỏng 2 ổ đĩa bất kỳ giữa RAID 5 và RAID 6, đồng thời giải thích vì sao RAID 1 vẫn mất sạch dữ liệu nếu dính Ransomware."
        },
        "commonErrors": [
          {
            "err": "Tin rằng đã mua máy chủ có **RAID 1 / RAID 5** là \"an toàn tuyệt đối, không cần mua ổ Backup nữa\"!",
            "fix": "RAID chỉ bảo vệ trước hỏng ổ đĩa vật lý; nó KHÔNG bảo vệ trước xóa nhầm, lỗi hệ thống tệp, cháy nổ hay Ransomware!"
          },
          {
            "err": "Dùng **RAID 0** cho ổ chứa dữ liệu quan trọng của trường học/doanh nghiệp vì thấy dung lượng lớn và nhanh.",
            "fix": "RAID 0 chỉ dùng cho dữ liệu tạm (cache/scratch) có thể mất mà không tiếc; tuyệt đối không dùng cho dữ liệu sản xuất!"
          }
        ],
        "securityNotes": "Luôn kết hợp RAID (đảm bảo tính sẵn sàng liên tục – High Availability) với **Sao lưu 3-2-1 ngoại tuyến/bất biến** (đảm bảo khả năng phục hồi dữ liệu trước Ransomware và thảm họa).",
        "quiz": [
          {
            "q": "Với **4 ổ đĩa dung lượng 2 TB** cấu hình **RAID 5**, dung lượng khả dụng tối đa và số ổ đĩa hỏng tối đa chịu được lần lượt là bao nhiêu?",
            "opts": [
              "**6 TB** khả dụng ($(4 - 1) \\times 2$) và chịu hỏng tối đa **1 ổ đĩa**",
              "8 TB và chịu 0 ổ",
              "4 TB và chịu 2 ổ",
              "2 TB và chịu 3 ổ"
            ],
            "ans": 0,
            "exp": "RAID 5 dùng tương đương 1 ổ cho dữ liệu chẵn lẻ (Parity)."
          },
          {
            "q": "Với **4 ổ đĩa dung lượng 2 TB** cấu hình **RAID 6**, dung lượng khả dụng và số ổ đĩa hỏng bất kỳ chịu được là bao nhiêu?",
            "opts": [
              "**4 TB** khả dụng ($(4 - 2) \\times 2$) và chịu hỏng **2 ổ đĩa bất kỳ**",
              "6 TB và chịu 1 ổ",
              "8 TB và chịu 2 ổ",
              "2 TB và chịu 1 ổ"
            ],
            "ans": 0,
            "exp": "RAID 6 sử dụng 2 khối Parity độc lập nên an toàn hơn hẳn RAID 5 khi dùng đĩa lớn."
          },
          {
            "q": "Câu khẳng định nào sau đây là **CHÍNH XÁC TUYỆT ĐỐI** về mối quan hệ giữa RAID và Sao lưu dữ liệu (Backup)?",
            "opts": [
              "**RAID KHÔNG THAY THẾ Backup!** RAID chỉ bảo vệ khi hỏng phần cứng ổ đĩa, không bảo vệ trước xóa nhầm, hỏng hệ điều hành hay Ransomware",
              "Dùng RAID 1 là không bao giờ cần sao lưu nữa",
              "RAID tự động khôi phục tệp bị xóa nhầm cách đây 1 tuần",
              "RAID 0 là phương pháp sao lưu tốt nhất"
            ],
            "ans": 0,
            "exp": "Đây là quy tắc vàng số 1 trong quản trị lưu trữ."
          },
          {
            "q": "Cấp độ RAID nào cho tốc độ cao nhất nhưng **KHÔNG có khả năng chịu lỗi** (chỉ cần hỏng 1 ổ là mất toàn bộ dữ liệu)?",
            "opts": [
              "RAID 0 (Striping)",
              "RAID 1",
              "RAID 5",
              "RAID 6"
            ],
            "ans": 0,
            "exp": "Không bao giờ lưu dữ liệu quan trọng trên RAID 0."
          },
          {
            "q": "Với máy chủ **Cơ sở dữ liệu (SQL Server)** hoặc **Hyper-V** có lượng ghi ngẫu nhiên rất lớn và cần hiệu năng + độ an toàn cao, cấp độ RAID nào được ưu tiên nhất?",
            "opts": [
              "RAID 10 (Mirror + Stripe, tối thiểu 4 ổ)",
              "RAID 0",
              "RAID 5 với ổ HDD chậm",
              "Không dùng RAID"
            ],
            "ans": 0,
            "exp": "RAID 10 tránh được chi phí tính toán ghi Parity (Write Penalty) của RAID 5/6."
          },
          {
            "q": "Trong **Windows Storage Spaces**, ba kiểu bố trí lưu trữ (**Simple**, **Mirror**, **Parity**) tương ứng gần nhất với 3 cấp RAID nào?",
            "opts": [
              "Simple ≈ RAID 0 • Mirror ≈ RAID 1/10 • Parity ≈ RAID 5/6",
              "Simple ≈ RAID 6 • Mirror ≈ RAID 0 • Parity ≈ RAID 1",
              "Cả ba đều là RAID 0",
              "Không liên quan đến RAID"
            ],
            "ans": 0,
            "exp": "Storage Spaces ảo hóa lưu trữ linh hoạt trực tiếp trong Windows Server."
          },
          {
            "q": "Số lượng ổ đĩa vật lý TỐI THIỂU để xây dựng RAID 1, RAID 5, RAID 6 và RAID 10 lần lượt là bao nhiêu?",
            "opts": [
              "2 (RAID 1), 3 (RAID 5), 4 (RAID 6), 4 (RAID 10)",
              "1, 2, 3, 4",
              "4, 4, 4, 4",
              "2, 2, 2, 2"
            ],
            "ans": 0,
            "exp": "Ghi nhớ số ổ tối thiểu giúp lập kế hoạch mua sắm phần cứng chính xác."
          },
          {
            "q": "Khi 1 ổ đĩa trong mảng **RAID 5** bị hỏng vật lý, trạng thái của mảng chuyển thành `Degraded`. Điều gì xảy ra nếu 1 ổ đĩa thứ hai tiếp tục hỏng trước khi kịp Rebuild xong?",
            "opts": [
              "Mất toàn bộ dữ liệu của mảng RAID 5 đó (phải khôi phục từ bản Backup!)",
              "Hệ thống tự tạo lại dữ liệu từ RAM",
              "Mảng vẫn hoạt động bình thường",
              "Tự chuyển sang RAID 10"
            ],
            "ans": 0,
            "exp": "Đó là lý do các ổ đĩa dung lượng rất lớn nên ưu tiên RAID 6 hoặc RAID 10 + ổ Hot Spare."
          },
          {
            "q": "Khác biệt chính giữa **Hardware RAID** và **Software RAID / Storage Spaces** là gì?",
            "opts": [
              "Hardware RAID dùng bo mạch điều khiển riêng có CPU/Cache/Pin riêng không tốn CPU máy chủ; Software RAID/Storage Spaces do hệ điều hành xử lý bằng CPU, linh hoạt không phụ thuộc card phần cứng độc quyền",
              "Hardware RAID miễn phí không cần phần cứng",
              "Software RAID không chạy được trên Windows Server",
              "Hardware RAID không hỗ trợ RAID 1"
            ],
            "ans": 0,
            "exp": "Storage Spaces (đặc biệt S2D) đang rất phổ biến trên hạ tầng siêu hội tụ hiện đại."
          },
          {
            "q": "Ổ đĩa **Hot Spare** cắm sẵn trong máy chủ RAID có vai trò gì?",
            "opts": [
              "Ở trạng thái chờ sẵn; ngay khi một ổ đĩa chính trong mảng gặp sự cố, hệ thống lập tức tự động dùng ổ Hot Spare thế chỗ và Rebuild ngay mà không cần chờ người chạy vào phòng máy chủ!",
              "Dùng để chứa nhạc nền",
              "Dùng làm quạt tản nhiệt",
              "Tăng gấp đôi xung nhịp CPU"
            ],
            "ans": 0,
            "exp": "Hot Spare rút ngắn tối đa khoảng thời gian nguy hiểm ở trạng thái Degraded."
          }
        ],
        "summary": "Chọn đúng cấp RAID (1 cho hệ điều hành, 5/6 cho File Server, 10 cho CSDL/Hyper-V) hoặc Storage Spaces giúp hệ thống vượt qua sự cố hỏng ổ cứng mà không dừng dịch vụ — nhưng luôn nhớ RAID không bao giờ thay thế Backup!"
      },
      {
        "id": 36,
        "title": "Bài 36. Quản lý dung lượng và giám sát thiết bị lưu trữ",
        "simId": "ws-sim-troubleshoot",
        "labModule": "storage",
        "objectives": [
          "Giám sát chủ động dung lượng trống, sức khỏe vật lý ổ đĩa (**SMART / `HealthStatus`**) và hiệu năng Disk I/O trên Windows Server.",
          "Hiểu công nghệ **Data Deduplication (Khử trùng lặp dữ liệu)** và **Thin Provisioning** giúp tiết kiệm tới 30–60% dung lượng lưu trữ trên File Server.",
          "Xử lý an toàn sự cố máy chủ đầy ổ đĩa C: hoặc ổ dữ liệu D: mà không làm gián đoạn dịch vụ."
        ],
        "coreTheory": [
          "Một trong những nguyên nhân gây sập máy chủ phổ biến nhất nhưng dễ phòng ngừa nhất là **hết dung lượng ổ đĩa (`Disk Full 0 Bytes Free`)**! Khi ổ `C:` của Domain Controller bị đầy 100%, dịch vụ `NTDS` không thể ghi nhật ký giao dịch và AD lập tức ngừng hoạt động; khi ổ dữ liệu File Server đầy, toàn bộ giáo viên và học sinh không thể lưu bài!",
          "Ba công cụ giám sát và tối ưu lưu trữ trên Windows Server:\n1. **Giám sát sức khỏe & dung lượng**: kiểm tra thường xuyên `Get-Volume` (cảnh báo ngay khi dung lượng trống < 15–20%), `Get-PhysicalDisk` (trạng thái `Healthy` vs `Warning` / `Unhealthy` từ cảm biến SMART) và chỉ số **Disk Queue Length / Disk Latency (ms)** trên Performance Monitor.\n2. **Data Deduplication** (cài qua `FS-Data-Deduplication`): tự động quét và chỉ lưu duy nhất 1 bản sao của các khối dữ liệu trùng lặp (ví dụ 120 học sinh cùng tải 1 tệp tài liệu PDF 50 MB về thư mục cá nhân → ổ đĩa chỉ tốn đúng 50 MB thay vì 6 GB!).\n3. **Thin Provisioning** (cấp phát mỏng trong Storage Spaces): khai báo ổ ảo 2 TB nhưng chỉ thực sự tiêu thụ dung lượng vật lý bằng lượng dữ liệu thực ghi, kèm cảnh báo ngưỡng 70% để gắn thêm ổ kịp thời!",
          "Khi xử lý sự cố đầy ổ đĩa C:, ưu tiên kiểm tra các \"thủ phạm\" quen thuộc: tệp nhật ký **IIS Logs** (`C:\\inetpub\\logs`) tích tụ nhiều năm, tệp tạm `Windows\\Temp`, bộ nhớ đệm bản vá cũ (dọn an toàn bằng `DISM /Online /Cleanup-Image /StartComponentCleanup`) hoặc tệp Dump sự cố lớn."
        ],
        "versionDiff": "Windows Server 2022/2025 cung cấp công cụ **Storage Insights** tích hợp trong Windows Admin Center sử dụng phân tích xu hướng để dự báo trước ngày ổ đĩa sẽ đầy, đồng thời Windows Server 2025 mở rộng Deduplication natively lên cả ReFS!",
        "glossary": [
          {
            "en": "Data Deduplication",
            "vi": "Công nghệ khử trùng lặp khối dữ liệu giúp tiết kiệm mạnh dung lượng lưu trữ"
          },
          {
            "en": "Thin Provisioning",
            "vi": "Cấp phát dung lượng lưu trữ mỏng theo mức sử dụng thực tế thay vì chiếm trước toàn bộ"
          },
          {
            "en": "SMART Health Status",
            "vi": "Hệ thống tự giám sát cảnh báo sớm lỗi phần cứng ổ cứng/SSD"
          },
          {
            "en": "Disk Latency (ms)",
            "vi": "Độ trễ phản hồi đọc/ghi của ổ đĩa (lý tưởng < 10–15 ms trên HDD, < 2 ms trên SSD)"
          }
        ],
        "diagram": {
          "title": "Quy trình Giám sát & Tối ưu Dung lượng Lưu trữ",
          "nodes": [
            "Theo dõi Get-Volume (Cảnh báo < 15%)",
            "Kiểm tra sức khỏe SMART (Get-PhysicalDisk)",
            "Tối ưu: Data Deduplication & Disk Quota",
            "Dọn log IIS / DISM WinSxS an toàn",
            "Mở rộng Pool / Gắn thêm đĩa không downtime"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → Dashboard NOC + Quản lý Ổ đĩa & Troubleshooting Lab",
          "desc": "Theo dõi biểu đồ Disk Usage và thực hành xử lý tình huống \"Ổ đĩa máy chủ hết dung lượng\" trong Troubleshooting Lab!"
        },
        "steps": [
          "Mở Dashboard NOC trong Windows Server Lab để theo dõi chỉ số sử dụng ổ đĩa của từng máy chủ.",
          "Mở mô-đun **Ổ đĩa & RAID**, thử tăng kích thước phân vùng đang sắp đầy (Extend Volume).",
          "Mở Troubleshooting Lab xử lý tình huống sự cố **\"Ổ đĩa máy chủ hết dung lượng\"**!"
        ],
        "powershell": {
          "cmd": "Get-Volume | Where-Object DriveLetter | Select-Object DriveLetter, FileSystemLabel, FileSystem, @{N=\"FreeGB\";E={[math]::Round($_.SizeRemaining/1GB,2)}}, @{N=\"TotalGB\";E={[math]::Round($_.Size/1GB,2)}}",
          "desc": "Báo cáo nhanh dung lượng trống và tổng dung lượng (GB) của tất cả các ổ đĩa trên máy chủ."
        },
        "realExample": "Máy chủ Web IIS chạy 2 năm bỗng ngừng hoạt động báo lỗi `Disk Full` trên ổ `C:` — kiểm tra phát hiện thư mục `C:\\inetpub\\logs\\LogFiles` phình tới 45 GB! Quản trị viên nén lưu trữ log cũ sang ổ `D:` và thiết lập Task Scheduler tự động dọn log quá 90 ngày.",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Mở mô-đun Ổ đĩa & RAID trên Windows Server Lab, kiểm tra dung lượng trống của tất cả phân vùng và thực hiện mở rộng phân vùng dữ liệu thêm 200 GB."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Viết quy trình 4 bước xử lý an toàn khi ổ `C:` máy chủ Web Server còn dưới 500 MB trống (tuyệt đối không xóa bừa tệp hệ thống trong `C:\\Windows\\System32`!)."
        },
        "commonErrors": [
          {
            "err": "Xóa tay trực tiếp các tệp trong thư mục `C:\\Windows\\WinSxS` bằng File Explorer để giải phóng dung lượng làm hỏng hoàn toàn Windows Update và hệ điều hành!",
            "fix": "Chỉ dọn dẹp WinSxS bằng công cụ chính thống của Microsoft: `DISM /Online /Cleanup-Image /StartComponentCleanup`!"
          },
          {
            "err": "Dùng Thin Provisioning cấp ảo 10 TB trên Storage Pool vật lý chỉ có 2 TB mà không bật giám sát ngưỡng dung lượng!",
            "fix": "Luôn theo dõi sát ngưỡng cảnh báo 70%–80% của Storage Pool để bổ sung ổ vật lý kịp lúc."
          }
        ],
        "securityNotes": "Giám sát sự tăng đột biến bất thường của dung lượng ghi đĩa trong thời gian ngắn — đây thường là dấu hiệu cảnh báo sớm của tấn công mã hóa hàng loạt (Ransomware) hoặc lỗi lặp vòng ghi log!",
        "quiz": [
          {
            "q": "Công nghệ **Data Deduplication** trên Windows Server mang lại lợi ích nổi bật nào cho File Server trường học?",
            "opts": [
              "Loại bỏ các khối dữ liệu trùng lặp (chỉ lưu 1 bản gốc + con trỏ tham chiếu), tiết kiệm thường 30%–60% dung lượng ổ đĩa",
              "Tự động xóa các tệp bài tập của học sinh",
              "Tăng tốc độ card mạng lên 100 Gbps",
              "Thay thế hoàn toàn RAID"
            ],
            "ans": 0,
            "exp": "Cực kỳ hiệu quả trên File Server chứa nhiều giáo án, tài liệu PDF và tệp ISO giống nhau."
          },
          {
            "q": "Khi ổ `C:` của máy chủ sắp đầy, cách dọn dẹp thư mục `C:\\Windows\\WinSxS` AN TOÀN và CHÍNH THỐNG nhất của Microsoft là gì?",
            "opts": [
              "Chạy lệnh `DISM /Online /Cleanup-Image /StartComponentCleanup`",
              "Mở File Explorer bôi đen xóa trực tiếp `C:\\Windows\\WinSxS`",
              "Định dạng ổ `C:`",
              "Tắt dịch vụ DNS"
            ],
            "ans": 0,
            "exp": "Không bao giờ tự tay xóa trực tiếp các tệp bên trong `WinSxS`!"
          },
          {
            "q": "Lệnh PowerShell nào kiểm tra tình trạng sức khỏe vật lý (`Healthy / Warning / Unhealthy`) của tất cả các ổ cứng/SSD trên máy chủ?",
            "opts": [
              "`Get-PhysicalDisk`",
              "`Get-ADUser`",
              "`Get-Service`",
              "`Get-VM`"
            ],
            "ans": 0,
            "exp": "`Get-PhysicalDisk` đọc trực tiếp thông số sức khỏe từ bộ điều khiển lưu trữ."
          },
          {
            "q": "Thủ phạm kinh điển thường làm đầy âm thầm ổ `C:` trên một máy chủ chạy **Web Server IIS** sau thời gian dài vận hành là gì?",
            "opts": [
              "Các tệp nhật ký truy cập web trong `C:\\inetpub\\logs\\LogFiles` tích tụ không được xoay vòng/nén định kỳ",
              "Tệp `notepad.exe`",
              "Bản ghi DNS A",
              "Hình nền Desktop"
            ],
            "ans": 0,
            "exp": "Thực hành tốt là chuyển thư mục IIS Logs sang phân vùng riêng `D:` và tự động nén/xóa log cũ theo chính sách lưu trữ."
          },
          {
            "q": "Khái niệm **Thin Provisioning** (Cấp phát mỏng) trong Storage Spaces có nghĩa là gì?",
            "opts": [
              "Khai báo dung lượng logic cho ổ ảo lớn hơn dung lượng đang dùng thực tế, nhưng chỉ thực sự cấp dung lượng vật lý khi có dữ liệu ghi vào",
              "Cắt mỏng ổ cứng vật lý",
              "Giới hạn mỗi tệp dưới 1 MB",
              "Tắt chế độ dự phòng Mirror"
            ],
            "ans": 0,
            "exp": "Thin Provisioning tối ưu đầu tư phần cứng nhưng bắt buộc phải giám sát dung lượng thực của Pool."
          },
          {
            "q": "Hậu quả nghiêm trọng nào xảy ra nếu ổ `C:` chứa cơ sở dữ liệu `NTDS.dit` của Domain Controller bị đầy cứng `0 Bytes Free`?",
            "opts": [
              "Dịch vụ Active Directory (`NTDS`) không thể ghi log giao dịch dẫn đến lỗi xác thực và có nguy cơ dừng dịch vụ toàn Domain!",
              "Không có ảnh hưởng gì",
              "Tự động giải phóng 500 GB mới",
              "Chỉ ảnh hưởng đến hình nền"
            ],
            "ans": 0,
            "exp": "Luôn đặt ngưỡng cảnh báo sớm khi ổ đĩa còn dưới 15–20% trống."
          },
          {
            "q": "Ngưỡng cảnh báo dung lượng trống tiêu chuẩn mà quản trị viên hệ thống thường thiết lập để có đủ thời gian xử lý trước khi sự cố xảy ra là bao nhiêu?",
            "opts": [
              "Cảnh báo (Warning) khi trống dưới **20%** và Nghiêm trọng (Critical) khi trống dưới **10%**",
              "Chỉ cảnh báo khi còn đúng 0 KB",
              "Cảnh báo khi trống 90%",
              "Không cần giám sát"
            ],
            "ans": 0,
            "exp": "Giám sát chủ động ngăn chặn downtime trước khi người dùng nhận ra."
          },
          {
            "q": "Khi một ổ đĩa SSD/HDD báo trạng thái SMART `Predictive Failure` / `Warning`, hành động đúng đắn nhất là gì?",
            "opts": [
              "Lên kế hoạch thay thế ổ đĩa ngay lập tức và kiểm tra bản sao lưu mới nhất trước khi ổ chết hẳn",
              "Bỏ qua vì vẫn còn mở được tệp",
              "Chạy Disk Defragment 10 lần liên tiếp",
              "Tắt cảnh báo đi"
            ],
            "ans": 0,
            "exp": "Cảnh báo SMART cho bạn khoảng thời gian vàng để thay ổ chủ động."
          },
          {
            "q": "Chỉ số **Disk Latency (Avg. Disk sec/Read & Write)** tăng vọt lên trên 50–100 ms phản ánh điều gì?",
            "opts": [
              "Hệ thống lưu trữ đang bị nghẽn cổ chai I/O nghiêm trọng (quá tải đọc/ghi hoặc ổ đĩa sắp hỏng)",
              "Ổ đĩa đang chạy siêu nhanh",
              "RAM đang dư quá nhiều",
              "Card mạng bị ngắt"
            ],
            "ans": 0,
            "exp": "Giám sát Disk Latency giúp phát hiện sớm nghẽn hiệu năng File/Database Server."
          },
          {
            "q": "Chức năng **Storage Insights** trong Windows Admin Center giúp ích gì cho quản trị viên lưu trữ?",
            "opts": [
              "Phân tích lịch sử tiêu thụ dung lượng và hiệu năng để dự báo trước thời điểm dự kiến ổ đĩa sẽ đầy",
              "Tự động mua ổ cứng giao tận nhà",
              "Thay thế hoàn toàn Active Directory",
              "Chặn truy cập mạng xã hội"
            ],
            "ans": 0,
            "exp": "Dự báo dung lượng (Capacity Planning) là kỹ năng quản trị hệ thống chuyên nghiệp."
          }
        ],
        "summary": "Chủ động giám sát dung lượng (< 15%), sức khỏe SMART, kết hợp Data Deduplication và dọn log định kỳ giúp ngăn chặn triệt để sự cố sập máy chủ vì hết ổ đĩa."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 9 – Quản lý Ổ đĩa và Lưu trữ",
      "questions": [
        {
          "q": "Tại sao ổ đĩa 4 TB gắn vào Windows Server BẮT BUỘC phải khởi tạo theo chuẩn **GPT** thay vì MBR?",
          "opts": [
            "Vì MBR bị giới hạn tối đa 2 TB, chọn MBR sẽ không thể dùng 2 TB còn lại",
            "Vì MBR chỉ chạy trên Linux",
            "Vì GPT chỉ dùng cho USB",
            "Vì Windows không hỗ trợ MBR"
          ],
          "ans": 0,
          "exp": "Luôn ưu tiên GPT cho mọi ổ đĩa hiện đại."
        },
        {
          "q": "Hệ thống tệp nào được khuyến nghị cho kho chứa máy ảo Hyper-V nhờ tính năng **Block Cloning** và **Integrity Streams**?",
          "opts": [
            "ReFS",
            "FAT32",
            "exFAT",
            "NTFS cho Boot nhưng ReFS cho kho VHDX"
          ],
          "ans": 0,
          "exp": "ReFS sao chép/gộp VHDX trong vài giây và chống hỏng bit."
        },
        {
          "q": "Với 4 ổ đĩa 4 TB cấu hình **RAID 5**, dung lượng khả dụng là bao nhiêu và chịu hỏng mấy ổ?",
          "opts": [
            "12 TB khả dụng và chịu hỏng 1 ổ",
            "16 TB và chịu 0 ổ",
            "8 TB và chịu 2 ổ",
            "4 TB và chịu 3 ổ"
          ],
          "ans": 0,
          "exp": "$(4 - 1) \\times 4 = 12$ TB."
        },
        {
          "q": "Khẳng định nào ĐÚNG nhất về RAID?",
          "opts": [
            "RAID tăng tính sẵn sàng khi hỏng ổ cứng vật lý nhưng KHÔNG thay thế cho sao lưu dữ liệu (Backup)",
            "RAID 1 thay thế hoàn toàn Backup",
            "RAID 0 chịu hỏng được 1 ổ",
            "RAID chống được Ransomware"
          ],
          "ans": 0,
          "exp": "Ransomware và xóa nhầm vẫn phá hủy dữ liệu trên mọi cấp RAID!"
        },
        {
          "q": "Công nghệ nào của Windows Server tự động loại bỏ các khối dữ liệu trùng lặp để tiết kiệm 30–60% dung lượng File Server?",
          "opts": [
            "Data Deduplication",
            "DHCP Failover",
            "DNS Forwarder",
            "WinRM"
          ],
          "ans": 0,
          "exp": "Cài đặt qua Role Service `FS-Data-Deduplication`."
        }
      ]
    }
  },
  {
    "id": 10,
    "title": "Chương 10. File Server và phân quyền",
    "desc": "Triển khai File Server, Share Permissions, NTFS Permissions, tính toán quyền truy cập hiệu lực (Effective Access), Disk Quota và FSRM.",
    "lessons": [
      {
        "id": 37,
        "title": "Bài 37. Cài đặt và cấu hình File Server",
        "simId": "ws-sim-permissions",
        "labModule": "fileserver",
        "objectives": [
          "Cài đặt vai trò **File and Storage Services** (`FS-FileServer`, `FS-Resource-Manager`, `FS-DFS-Namespace`) và hiểu giao thức chia sẻ tệp **SMB 3.1.1** (TCP 445).",
          "Hiểu các tính năng hiện đại của File Server: **Access-Based Enumeration (ABE)** (ẩn thư mục người dùng không có quyền đọc) và **SMB Encryption**.",
          "Tổ chức cây thư mục dữ liệu chuẩn trên ổ `D:\\Shares` cho trường học/doanh nghiệp (`BanGiamHieu`, `GiaoVien`, `HocSinh`, `TaiLieuChung`)."
        ],
        "coreTheory": [
          "**File Server** là kho lưu trữ dữ liệu tập trung của tổ chức, hoạt động qua giao thức **SMB (Server Message Block)** trên cổng **TCP 445** với đường dẫn mạng chuẩn **UNC (`\\\\FILE01\\TaiLieuChung`)**. Thay vì lưu tài liệu rải rác trên hàng trăm máy trạm dễ mất khi hỏng máy, dữ liệu được tập trung vào File Server có RAID, phân quyền chặt chẽ và sao lưu tự động hàng đêm!",
          "Hai tính năng cực kỳ hữu ích của Windows File Server:\n• **Access-Based Enumeration (ABE)**: chỉ hiển thị những thư mục và tệp tin mà người dùng hiện tại CÓ QUYỀN đọc — ví dụ khi học sinh mở `\\\\FILE01\\Shares`, học sinh chỉ thấy `BaiTap` và `TaiLieuChung`, hoàn toàn **KHÔNG nhìn thấy** sự tồn tại của thư mục `DeThi_Mat` hay `KeToan`!\n• **SMB Encryption (AES-256 trên Server 2022/2025)**: mã hóa đầu cuối dữ liệu tệp truyền qua mạng LAN mà không cần cài thêm VPN hay IPsec phức tạp; và **SMB over QUIC** (UDP 443) cho phép nhân viên làm việc từ xa truy cập File Server an toàn trực tiếp qua Internet!",
          "Ngoài ra, **DFS Namespaces (DFS-N)** cho phép gộp nhiều thư mục chia sẻ trên nhiều máy chủ khác nhau dưới một tên duy nhất dễ nhớ như `\\\\school.example\\Data\\...` — người dùng không cần nhớ tên máy chủ vật lý `FILE01` hay `FILE02`!"
        ],
        "versionDiff": "Windows Server 2022 giới thiệu SMB AES-256-GCM encryption & SMB Compression; **Windows Server 2025** bật mặc định SMB Signing, mở rộng **SMB over QUIC** cho cả bản Standard và hỗ trợ cấu hình cổng SMB tùy chỉnh!",
        "glossary": [
          {
            "en": "SMB 3.1.1 (TCP 445)",
            "vi": "Giao thức chia sẻ tệp và máy in chuẩn hiện đại có mã hóa của Windows"
          },
          {
            "en": "UNC Path",
            "vi": "Đường dẫn tài nguyên mạng chuẩn dạng `\\\\TenMayChu\\TenChiaSe`"
          },
          {
            "en": "Access-Based Enumeration (ABE)",
            "vi": "Tính năng ẩn hoàn toàn các thư mục/tệp mà người dùng không có quyền xem"
          },
          {
            "en": "DFS Namespaces",
            "vi": "Không gian tên phân tán hợp nhất nhiều thư mục chia sẻ dưới 1 đường dẫn theo tên miền"
          }
        ],
        "diagram": {
          "title": "Kiến trúc File Server tập trung trên FILE01 (SMB 3.1.1)",
          "nodes": [
            "Máy trạm Windows 11 (\\\\FILE01\\TaiLieu)",
            "Giao thức SMB 3.1.1 (TCP 445 + AES-256)",
            "Kiểm tra Share Permissions + NTFS Permissions",
            "Access-Based Enumeration (Ẩn thư mục không có quyền)",
            "Lưu trữ trên D:\\Shares (NTFS + RAID + Backup)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → File Server & Phân quyền",
          "desc": "Tạo thư mục chia sẻ mới, bật/tắt ABE, thiết lập quyền và đăng nhập bằng nhiều tài khoản khác nhau để kiểm thử!"
        },
        "steps": [
          "Mở thẻ **File Server & Phân quyền** trong Windows Server Lab để xem danh sách các thư mục chia sẻ mẫu của `school.example`.",
          "Thử bấm **+ Tạo thư mục mới** `DeThi_Toan` trên ổ `D:\\Shares` và bật chia sẻ SMB.",
          "Thử chuyển tài khoản kiểm thử giữa `gv_lan` (Giáo viên) và `hs_an` (Học sinh) để quan sát sự khác biệt quyền truy cập!"
        ],
        "powershell": {
          "cmd": "New-Item -Path \"D:\\Shares\\TaiLieuChung\" -ItemType Directory -Force; New-SmbShare -Name \"TaiLieuChung\" -Path \"D:\\Shares\\TaiLieuChung\" -FullAccess \"Authenticated Users\" -FolderEnumerationMode AccessBased",
          "desc": "Tạo thư mục vật lý và chia sẻ SMB mới có bật sẵn chế độ ẩn thư mục không có quyền (ABE)."
        },
        "realExample": "Tại trường `school.example`, quản trị viên chia sẻ thư mục gốc với **ABE bật sẵn** và dùng GPO tự động ánh xạ thành ổ đĩa `S:` (Shared) cho mọi máy trạm: giáo viên mở ổ `S:` thấy đủ 3 mục `GiaoAn`, `DeThi`, `TaiLieuChung`; học sinh mở ổ `S:` chỉ thấy duy nhất `TaiLieuChung`!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trong Windows Server Lab (File Server), tạo thư mục `D:\\Shares\\BaiTap_TinHoc` và tạo điểm chia sẻ SMB tên `BaiTap_TinHoc`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao không bao giờ nên lưu thư mục chia sẻ của người dùng chung trên phân vùng hệ điều hành `C:` và nêu lợi ích của việc kết hợp DFS Namespaces."
        },
        "commonErrors": [
          {
            "err": "Vẫn bật giao thức cổ **SMBv1** đã ngừng hỗ trợ từ lâu — mở toang cánh cửa cho mã độc tống tiền **WannaCry / NotPetya**!",
            "fix": "Từ Windows Server 2019/2022/2025, **SMBv1 đã bị gỡ/tắt mặc định** — tuyệt đối KHÔNG BAO GIỜ cài lại SMBv1!"
          },
          {
            "err": "Đặt thư mục chia sẻ `Shares` ngay trên ổ hệ điều hành `C:` khiến học sinh tải vài tệp video lớn làm đầy ổ `C:` và sập máy chủ!",
            "fix": "Luôn tách dữ liệu chia sẻ sang phân vùng/ổ đĩa riêng (`D:` hoặc `E:`) kèm giới hạn Disk Quota."
          }
        ],
        "securityNotes": "Tắt hoàn toàn SMBv1, bật **SMB Signing** và **SMB Encryption** (`Set-SmbShare -EncryptData $true`) cho các thư mục chứa dữ liệu tài chính, hồ sơ học sinh hoặc đề thi!",
        "quiz": [
          {
            "q": "Giao thức chia sẻ tệp chuẩn hiện đại trên Windows Server 2022/2025 sử dụng cổng TCP số mấy?",
            "opts": [
              "TCP 445 (SMB 3.1.1)",
              "TCP 21",
              "UDP 53",
              "TCP 3389"
            ],
            "ans": 0,
            "exp": "SMB hiện đại chạy trực tiếp trên TCP 445 (và SMB over QUIC chạy trên UDP 443)."
          },
          {
            "q": "Tính năng **Access-Based Enumeration (ABE)** trên Windows File Server mang lại lợi ích trực quan và bảo mật nào?",
            "opts": [
              "Ẩn hoàn toàn các thư mục và tệp tin mà người dùng không có quyền đọc khi họ duyệt thư mục chia sẻ",
              "Tự động xóa các tệp cũ hơn 30 ngày",
              "Nén toàn bộ hình ảnh thành PDF",
              "Cấp quyền Full Control cho mọi người"
            ],
            "ans": 0,
            "exp": "ABE vừa gọn giao diện người dùng vừa tránh lộ tên các thư mục nhạy cảm."
          },
          {
            "q": "Định dạng đường dẫn **UNC (Universal Naming Convention)** chuẩn để truy cập thư mục chia sẻ `TaiLieu` trên máy chủ `FILE01` là gì?",
            "opts": [
              "`\\\\FILE01\\TaiLieu`",
              "`http://FILE01/TaiLieu`",
              "`C:/FILE01/TaiLieu`",
              "`FILE01@TaiLieu`"
            ],
            "ans": 0,
            "exp": "Đường dẫn UNC luôn bắt đầu bằng hai dấu gạch chéo ngược `\\\\`."
          },
          {
            "q": "Vì sao giao thức cũ **SMBv1** tuyệt đối KHÔNG được phép kích hoạt lại trên Windows Server hiện đại?",
            "opts": [
              "SMBv1 chứa nhiều lỗ hổng nghiêm trọng (như EternalBlue bị mã độc WannaCry khai thác lây lan toàn mạng) và không hỗ trợ mã hóa hiện đại",
              "Vì SMBv1 quá nhanh",
              "Vì SMBv1 chỉ dùng cho IPv6",
              "Vì SMBv1 tốn quá nhiều điện"
            ],
            "ans": 0,
            "exp": "Luôn dùng SMB 3.1.1 với SMB Signing và SMB Encryption."
          },
          {
            "q": "Tính năng **DFS Namespaces (DFS-N)** giúp ích gì khi tổ chức có nhiều File Server (`FILE01`, `FILE02`, `FILE03`)?",
            "opts": [
              "Hợp nhất tất cả thư mục chia sẻ dưới một đường dẫn logic duy nhất theo tên miền (ví dụ `\\\\school.example\\Data`), giúp thay đổi máy chủ phía sau mà không ảnh hưởng người dùng",
              "Thay thế Active Directory",
              "Cấp địa chỉ IP thay DHCP",
              "Tự động sửa lỗi phần cứng ổ đĩa"
            ],
            "ans": 0,
            "exp": "DFS-N tạo lớp trừu tượng đường dẫn cực kỳ tiện lợi khi nâng cấp/di chuyển File Server."
          },
          {
            "q": "Lệnh PowerShell nào dùng để tạo nhanh một thư mục chia sẻ SMB mới trên Windows Server?",
            "opts": [
              "`New-SmbShare`",
              "`Add-FileShareAD`",
              "`Create-FolderNet`",
              "`Start-SMB`"
            ],
            "ans": 0,
            "exp": "Thuộc module `SmbShare` tích hợp sẵn."
          },
          {
            "q": "Để bật mã hóa dữ liệu truyền qua mạng cho riêng thư mục chia sẻ nhạy cảm `DeThi` trên Windows Server, ta chạy lệnh PowerShell nào?",
            "opts": [
              "`Set-SmbShare -Name \"DeThi\" -EncryptData $true`",
              "`Enable-ZipShare DeThi`",
              "`Lock-Folder DeThi`",
              "`Set-ADUser -Encrypt`"
            ],
            "ans": 0,
            "exp": "SMB Encryption bảo vệ nội dung tệp chống nghe lén trên toàn đường truyền LAN."
          },
          {
            "q": "Khi tạo một điểm chia sẻ kết thúc bằng dấu đô la `$` (ví dụ `DeThi$`), đặc điểm hiển thị của thư mục chia sẻ đó là gì?",
            "opts": [
              "Trở thành **Hidden Share (Chia sẻ ẩn)**: không tự hiển thị khi duyệt danh sách `\\\\FILE01`, chỉ truy cập được khi gõ chính xác đường dẫn `\\\\FILE01\\DeThi$` (nhưng vẫn cần phân quyền NTFS chặt!)",
              "Mọi người đều tự có quyền Full Control",
              "Bị xóa tự động sau 1 giờ",
              "Không thể lưu tệp lớn hơn 1 MB"
            ],
            "ans": 0,
            "exp": "Lưu ý: dấu `$` chỉ ẩn tên hiển thị, KHÔNG thay thế cho phân quyền bảo mật NTFS!"
          },
          {
            "q": "Tại sao KHÔNG nên đặt thư mục chia sẻ dữ liệu của hàng trăm người dùng trực tiếp trên ổ hệ điều hành `C:`?",
            "opts": [
              "Dữ liệu người dùng phình to có thể làm đầy cứng ổ `C:` khiến Windows Server ngừng hoạt động, đồng thời khó sao lưu và di chuyển riêng phân vùng dữ liệu",
              "Vì ổ `C:` không hỗ trợ chia sẻ SMB",
              "Vì ổ `C:` dùng FAT32",
              "Vì người dùng không mở được ổ `C:`"
            ],
            "ans": 0,
            "exp": "Luôn tách hệ điều hành (`C:`) và dữ liệu chia sẻ (`D:`/`E:`)."
          },
          {
            "q": "Cải tiến bảo mật mặc định nào về SMB được bật sẵn trên **Windows Server 2025**?",
            "opts": [
              "Bật mặc định **SMB Signing** cho mọi kết nối đi và mở rộng **SMB over QUIC** cho cả bản Standard",
              "Bật mặc định SMBv1",
              "Xóa bỏ cổng TCP 445",
              "Cho phép kết nối ẩn danh Guest mặc định"
            ],
            "ans": 0,
            "exp": "Windows Server 2025 nâng chuẩn bảo mật SMB mặc định lên mức rất cao."
          }
        ],
        "summary": "File Server SMB 3.1.1 kết hợp ABE, SMB Encryption và cấu trúc lưu trữ tách biệt trên ổ dữ liệu riêng tạo nên kho tài liệu tập trung an toàn và gọn gàng cho mọi tổ chức."
      },
      {
        "id": 38,
        "title": "Bài 38. Chia sẻ thư mục và Share Permissions",
        "simId": "ws-sim-permissions",
        "labModule": "fileserver",
        "objectives": [
          "Hiểu rõ phạm vi tác dụng và 3 mức quyền của **Share Permissions** (**Read**, **Change**, **Full Control**).",
          "Áp dụng chuẩn khuyến nghị thực chiến của Microsoft: cấu hình Share Permissions đơn giản (**Authenticated Users = Change** hoặc **Full Control**) và kiểm soát chi tiết tinh vi tại tầng **NTFS Permissions**!",
          "Nhận biết sự khác biệt giữa truy cập qua mạng (áp dụng cả Share ∩ NTFS) và đăng nhập trực tiếp cục bộ trên máy chủ (chỉ áp dụng NTFS)."
        ],
        "coreTheory": [
          "Khi một thư mục được chia sẻ qua mạng SMB, Windows bảo vệ nó bằng **2 lớp cửa bảo mật độc lập**: **Lớp 1 – Share Permissions** (kiểm soát người dùng đi qua mạng vào điểm chia sẻ) và **Lớp 2 – NTFS Permissions** (kiểm soát chi tiết trên từng thư mục con và từng tệp tin trong hệ thống tệp NTFS).",
          "**Share Permissions** chỉ có đúng **3 mức quyền đơn giản**:\n• **Read**: xem danh sách, đọc tệp và chạy chương trình (không sửa/xóa).\n• **Change**: gồm Read + tạo mới, chỉnh sửa và xóa tệp/thư mục con.\n• **Full Control**: gồm Change + quyền thay đổi chính quyền NTFS/sở hữu (Take Ownership).\nLưu ý quan trọng: Share Permissions chỉ áp dụng ở mức thư mục chia sẻ gốc (không chia chi tiết xuống từng tệp con) và **KHÔNG có tác dụng nếu ai đó đăng nhập trực tiếp cục bộ lên máy chủ**!",
          "**Thực hành vàng của Microsoft (Best Practice)**: Đặt Share Permissions ở mức rộng hợp lý — ví dụ **Authenticated Users = Change** (hoặc **Full Control** cho Admin, **Change** cho Authenticated Users; gỡ bỏ `Everyone`!) — rồi thực hiện toàn bộ việc phân quyền chi tiết (từng lớp, từng phòng ban, từng thư mục con) tại tầng **NTFS Permissions**! Cách làm này tránh tình trạng \"quên mở Share Read mà đi sửa NTFS Modify mãi vẫn không ghi được tệp\"!"
        ],
        "versionDiff": "Mô hình 2 lớp Share Permissions & NTFS Permissions hoàn toàn nhất quán trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "Share Permissions",
            "vi": "Lớp quyền mạng (Read / Change / Full Control) áp dụng tại điểm chia sẻ SMB"
          },
          {
            "en": "Authenticated Users",
            "vi": "Nhóm hệ thống gồm mọi tài khoản đã đăng nhập xác thực hợp lệ (an toàn hơn `Everyone`)"
          },
          {
            "en": "Everyone",
            "vi": "Bao gồm cả người dùng đã xác thực lẫn khách (nên thay bằng `Authenticated Users` trên Share)"
          },
          {
            "en": "Administrative Shares (C$, ADMIN$)",
            "vi": "Các điểm chia sẻ ẩn mặc định của Windows dành riêng cho Administrator cục bộ"
          }
        ],
        "diagram": {
          "title": "Cơ chế 2 lớp cửa bảo vệ khi truy cập File Server qua mạng",
          "nodes": [
            "Người dùng kết nối \\\\FILE01\\Share",
            "Cửa 1: Share Permissions (Read/Change/Full)",
            "Cửa 2: NTFS Permissions (Chi tiết từng thư mục con)",
            "Giao nhau: Chọn mức HẠN CHẾ HƠN (Most Restrictive)",
            "Truy cập cục bộ trên Server → Chỉ qua Cửa 2 (NTFS)"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → File Server & Phân quyền → Tab Share Permissions",
          "desc": "Cấu hình quyền Read/Change/Full Control ở lớp Share và thử kiểm chứng tác động khi kết hợp với NTFS."
        },
        "steps": [
          "Mở mô phỏng **Phân quyền Share & NTFS** bên dưới (hoặc thẻ File Server trong Windows Server Lab).",
          "Thử đặt Share Permission là **Read** và NTFS Permission là **Modify** cho `gv_lan` → kiểm tra quyền hiệu lực kết quả chỉ còn **Read**!",
          "Đổi Share Permission sang **Change** (theo chuẩn Microsoft) và giữ NTFS là **Modify** → kiểm tra `gv_lan` lập tức ghi/sửa tệp thành công!"
        ],
        "powershell": {
          "cmd": "Get-SmbShareAccess -Name \"TaiLieuChung\"; Grant-SmbShareAccess -Name \"TaiLieuChung\" -AccountName \"Authenticated Users\" -AccessRight Change -Force; Revoke-SmbShareAccess -Name \"TaiLieuChung\" -AccountName \"Everyone\" -Force",
          "desc": "Xem quyền Share, cấp quyền `Change` cho `Authenticated Users` và gỡ bỏ nhóm `Everyone` theo chuẩn bảo mật."
        },
        "realExample": "Nhiều kỹ thuật viên mới tạo Share xong mặc định Windows chỉ cấp `Everyone = Read` ở Share Permissions — sau đó họ cấp `Modify` rất kỹ ở NTFS cho giáo viên nhưng giáo viên vẫn báo **\"Access Denied khi lưu tệp\"**! Lý do chính là quên mở lớp cửa Share Permissions lên `Change`!",
        "practiceBasic": {
          "level": "Nhận biết",
          "task": "Trên mô phỏng File Server, cấu hình Share Permissions chuẩn cho thư mục `GiaoAn` (`Authenticated Users = Change`, `Domain Admins = Full Control`, gỡ `Everyone`)."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "task": "Giải thích vì sao dùng nhóm `Authenticated Users` ở Share Permissions an toàn hơn nhóm `Everyone`, và vì sao Microsoft không khuyên phân quyền chi tiết ở cả 2 lớp Share + NTFS chồng chéo nhau."
        },
        "commonErrors": [
          {
            "err": "Để nguyên Share Permission mặc định là `Read` rồi chỉ sửa NTFS Permission thành `Full Control` khiến người dùng qua mạng mãi không ghi được tệp!",
            "fix": "Luôn kiểm tra CẢ HAI lớp Share và NTFS; đặt Share là `Change` (hoặc `Full Control`) cho `Authenticated Users` và kiểm soát chi tiết tại NTFS."
          },
          {
            "err": "Cấp `Everyone = Full Control` cho cả Share lẫn NTFS!",
            "fix": "Tuyệt đối không để `Everyone = Full Control` ở cả 2 lớp — bất kỳ ai cũng có thể xóa sạch và thay đổi quyền sở hữu dữ liệu!"
          }
        ],
        "securityNotes": "Không bao giờ cấp quyền `Full Control` cho người dùng thông thường ở NTFS (vì `Full Control` cho phép họ tự thay đổi quyền ACL và tự khóa cả Administrator ra ngoài!) — với người dùng cần thêm/sửa/xóa tệp, quyền tối đa nên cấp chỉ là **`Modify`**!",
        "quiz": [
          {
            "q": "**Share Permissions** của thư mục chia sẻ SMB trên Windows Server có bao nhiêu mức quyền cơ bản và tên là gì?",
            "opts": [
              "3 mức quyền: **Read**, **Change** và **Full Control**",
              "2 mức: Open và Close",
              "5 mức: Read, Write, Execute, List, Audit",
              "Chỉ có 1 mức Full Control"
            ],
            "ans": 0,
            "exp": "Khác với NTFS có tới 6 quyền chuẩn + 14 quyền đặc biệt, Share chỉ có 3 mức cơ bản."
          },
          {
            "q": "Nếu một người dùng truy cập thư mục chia sẻ **qua mạng**, có Share Permission = **Read** và NTFS Permission = **Full Control**, quyền thực tế (Effective Permission) của họ là gì?",
            "opts": [
              "**Read** (khi kết hợp Share và NTFS luôn áp dụng mức **HẠN CHẾ HƠN**!)",
              "Full Control",
              "Modify",
              "Write"
            ],
            "ans": 0,
            "exp": "Cửa 1 (Share) chỉ cho Read nên dù Cửa 2 (NTFS) mở Full Control vẫn không thể ghi tệp qua mạng!"
          },
          {
            "q": "Nếu người dùng trên đăng nhập **trực tiếp cục bộ** ngay tại bàn phím máy chủ (không đi qua mạng SMB), quyền hiệu lực của họ trên thư mục đó (Share = Read, NTFS = Full Control) là gì?",
            "opts": [
              "**Full Control** (vì Share Permissions KHÔNG áp dụng cho truy cập cục bộ!)",
              "Read",
              "Không có quyền nào",
              "Bị khóa tài khoản"
            ],
            "ans": 0,
            "exp": "Share Permissions chỉ áp dụng cho kết nối qua mạng SMB."
          },
          {
            "q": "Thực hành cấu hình chuẩn (Best Practice) được Microsoft khuyến nghị khi kết hợp Share Permissions và NTFS Permissions là gì?",
            "opts": [
              "Đặt Share Permissions gọn ở mức `Authenticated Users = Change` (hoặc `Full Control`) và thực hiện toàn bộ phân quyền chi tiết tại tầng **NTFS Permissions**",
              "Chỉ dùng Share Permissions và xóa hết NTFS",
              "Cấp `Everyone = Full Control` ở cả hai lớp",
              "Đặt Share = Deny cho tất cả"
            ],
            "ans": 0,
            "exp": "Giúp quản lý tập trung 1 lớp NTFS duy nhất, không bị chồng chéo khó gỡ lỗi."
          },
          {
            "q": "Tại sao trên Share Permissions nên dùng nhóm **`Authenticated Users`** thay vì **`Everyone`**?",
            "opts": [
              "`Authenticated Users` đảm bảo chỉ các tài khoản đã xác thực danh tính hợp lệ trong Domain/máy chủ mới qua được cửa Share, loại bỏ hoàn toàn truy cập ẩn danh/Guest",
              "Hai nhóm hoàn toàn giống nhau",
              "`Everyone` không hỗ trợ quyền Read",
              "`Authenticated Users` chỉ chứa Administrator"
            ],
            "ans": 0,
            "exp": "Hạn chế tối đa truy cập vô danh."
          },
          {
            "q": "Lệnh PowerShell nào dùng để xem danh sách Share Permissions hiện có của thư mục chia sẻ `GiaoAn`?",
            "opts": [
              "`Get-SmbShareAccess -Name \"GiaoAn\"`",
              "`Get-ADShare`",
              "`Show-ShareACL`",
              "`Get-NTFSShare`"
            ],
            "ans": 0,
            "exp": "Cặp lệnh quản lý Share ACL là `Get/Grant/Revoke/Block-SmbShareAccess`."
          },
          {
            "q": "Các điểm chia sẻ mặc định ẩn có dấu `$` như `C$`, `D$`, `ADMIN$` trên Windows Server được gọi là gì?",
            "opts": [
              "Administrative Shares (dành riêng cho thành viên nhóm Administrators phục vụ quản trị từ xa)",
              "Public Shares",
              "Guest Folders",
              "Virus Shares"
            ],
            "ans": 0,
            "exp": "Được hệ thống tự tạo để phục vụ quản trị và cài đặt từ xa an toàn."
          },
          {
            "q": "Khi người dùng tạo mới một tệp trong thư mục `\\FILE01\\BaiTap`, họ cần tối thiểu mức Share Permission nào?",
            "opts": [
              "**Change** (hoặc Full Control)",
              "Chỉ cần **Read**",
              "Không cần Share Permission",
              "**Deny**"
            ],
            "ans": 0,
            "exp": "Share `Read` chỉ cho phép xem và mở đọc."
          },
          {
            "q": "Có thể thiết lập Share Permissions khác nhau cho từng tệp tin riêng lẻ bên trong một thư mục chia sẻ không?",
            "opts": [
              "Không! Share Permissions chỉ áp dụng chung ở cấp thư mục chia sẻ gốc; muốn phân quyền riêng từng thư mục con/tệp con BẮT BUỘC dùng **NTFS Permissions**",
              "Có, gán Share cho từng tệp bình thường",
              "Chỉ áp dụng cho tệp `.docx`",
              "Chỉ trên Windows Server 2025"
            ],
            "ans": 0,
            "exp": "Đây là lý do NTFS Permissions giữ vai trò kiểm soát chi tiết."
          },
          {
            "q": "Tại sao với người dùng cần đọc, tạo, sửa và xóa tệp trong thư mục làm việc chung, ta chỉ nên cấp NTFS **Modify** (và Share **Change**) chứ KHÔNG cấp NTFS **Full Control**?",
            "opts": [
              "Vì `Full Control` cho phép người dùng tự ý thay đổi quyền ACL của thư mục và thậm chí xóa mất quyền truy cập của chính đồng nghiệp hoặc quản trị viên!",
              "Vì `Modify` không cho xóa tệp",
              "Vì `Full Control` không cho đọc tệp",
              "Vì Windows cấm cấp Full Control"
            ],
            "ans": 0,
            "exp": "`Modify` đủ trọn vẹn nhu cầu làm việc mà không trao quyền sửa đổi bảo mật ACL."
          }
        ],
        "summary": "Share Permissions là lớp cửa mạng gồm 3 mức Read/Change/Full Control; thiết lập gọn `Authenticated Users = Change` ở Share và kiểm soát tinh vi ở NTFS là công thức chuẩn mực, ít lỗi nhất."
      },
      {
        "id": 39,
        "title": "Bài 39. NTFS Permissions và quyền truy cập hiệu lực",
        "simId": "ws-sim-permissions",
        "labModule": "fileserver",
        "objectives": [
          "Nắm chính xác 6 mức quyền NTFS chuẩn (`Read`, `Read & Execute`, `List Folder Contents`, `Write`, `Modify`, `Full Control`) và cơ chế **Kế thừa quyền (Inheritance)**.",
          "Tính toán chính xác 100% **Quyền truy cập hiệu lực (Effective Access)** theo 4 quy tắc vàng của Windows: **(1) Cộng dồn Allow trong cùng lớp (Cumulative)** → **(2) Explicit Deny thắng MỌI Allow** → **(3) Quyền gán trực tiếp (Explicit) ưu tiên hơn quyền kế thừa (Inherited)** → **(4) Giao giữa Share và NTFS lấy mức hạn chế hơn**!",
          "Phân biệt hành vi giữ hay kế thừa lại quyền NTFS khi **Copy** vs **Move** tệp trong cùng phân vùng hoặc khác phân vùng!"
        ],
        "coreTheory": [
          "**NTFS Permissions** kiểm soát bảo mật đến tận từng thư mục con và từng tệp tin riêng lẻ. Khi một người dùng đồng thời là thành viên của nhiều Security Group (ví dụ `gv_lan` vừa thuộc `G_GiaoVien` vừa thuộc `G_ToTruong`), Windows tính **Quyền truy cập hiệu lực (Effective Access)** theo đúng **4 quy tắc bất di bất dịch**:\n1. **Quyền Allow có tính cộng dồn (Cumulative)**: trong cùng lớp NTFS, nếu `G_GiaoVien` có `Read` và `G_ToTruong` có `Write` → người dùng nhận hợp `Read + Write`! (Tương tự trong lớp Share).\n2. **Deny LUÔN THẮNG Allow**: nếu bất kỳ nhóm nào người dùng tham gia có **Explicit Deny** (ví dụ `Deny Write`), quyền `Write` bị chặn tuyệt đối dù nhóm khác cấp `Full Control`!\n3. **Thứ tự ưu tiên Kế thừa (Inheritance)**: `Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow`.\n4. **Kết hợp qua mạng (Share ∩ NTFS)**: lấy phần **HẠN CHẾ HƠN (Most Restrictive)** giữa tổng quyền Share và tổng quyền NTFS!",
          "**Quy tắc Copy vs Move trên NTFS** (câu hỏi kinh điển trong cả thực tế lẫn thi chứng chỉ):\n• **Copy** (dù cùng ổ hay khác ổ) hoặc **Move SANG PHÂN VÙNG KHÁC** (`D:` → `E:`): tệp ở đích là bản mới nên **KẾ THỪA quyền NTFS của thư mục đích**!\n• **Move TRONG CÙNG PHÂN VÙNG NTFS** (`D:\\Mat` → `D:\\CongKhai`): Windows chỉ đổi con trỏ đường dẫn chứ không tạo tệp mới nên tệp **GIỮ NGUYÊN quyền NTFS cũ**!"
        ],
        "versionDiff": "Windows Server 2019/2022/2025 đều có tab **Effective Access** trong Advanced Security Settings của File Explorer cho phép chọn bất kỳ User nào để tính trước chính xác quyền hiệu lực (cả NTFS lẫn Share)!",
        "glossary": [
          {
            "en": "Effective Access",
            "vi": "Quyền truy cập thực tế cuối cùng sau khi tổng hợp mọi nhóm, Allow/Deny, Kế thừa và Share"
          },
          {
            "en": "Inheritance (Kế thừa)",
            "vi": "Cơ chế thư mục con tự động nhận bản sao quyền NTFS từ thư mục cha"
          },
          {
            "en": "Explicit vs Inherited",
            "vi": "Quyền gán trực tiếp lên đối tượng (Explicit) vs quyền kế thừa từ cha (Inherited)"
          },
          {
            "en": "ACL / ACE",
            "vi": "Access Control List (Danh sách điều khiển truy cập) gồm nhiều mục Access Control Entry"
          }
        ],
        "diagram": {
          "title": "4 Quy tắc vàng tính Quyền Truy Cập Hiệu Lực (Effective Access)",
          "nodes": [
            "1. Hợp tất cả Allow trong Share (S)",
            "2. Hợp tất cả Allow trong NTFS (N)",
            "3. Áp dụng Deny (Explicit Deny chặn tuyệt đối!)",
            "4. Qua mạng: Hiệu lực = Giao (S ∩ N)",
            "Kết quả: Kiểm chứng bằng đăng nhập User mô phỏng!"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → File Server & Phân quyền → Bộ tính Quyền hiệu lực & Test đăng nhập",
          "desc": "Cấu hình quyền Allow/Deny cho User & Group, bật/tắt Kế thừa và đăng nhập thử bằng tài khoản mô phỏng để kiểm chứng!"
        },
        "steps": [
          "Mở mô phỏng **Phân quyền Share & NTFS** bên dưới (hoặc trong Windows Server Lab).",
          "Thử cấp `G_HocSinh = Allow Modify` trên `BaiTap`, sau đó gán riêng cho `hs_cuong = Deny Write` → bấm kiểm tra quyền hiệu lực của `hs_cuong` để thấy **Deny thắng Allow**!",
          "Thử tắt tính năng **Kế thừa (Disable Inheritance)** trên thư mục `DeThi_Mat` để chặn không cho `G_HocSinh` kế thừa quyền Read từ thư mục cha."
        ],
        "powershell": {
          "cmd": "Get-Acl -Path \"D:\\Shares\\TaiLieuChung\" | Format-List Path, Owner, AccessToString",
          "desc": "Kiểm tra chủ sở hữu và toàn bộ danh sách quyền NTFS (ACL) của một thư mục bằng PowerShell."
        },
        "realExample": "Phòng Đào tạo di chuyển (`Move`) tệp `BangLuong.xlsx` từ `D:\\KeToan` sang `D:\\CongKhai` (cùng ổ `D:`): tệp vẫn giữ nguyên quyền cũ chỉ Kế toán đọc được! Ngược lại nếu họ `Copy` tệp đó sang `D:\\CongKhai`, tệp sẽ kế thừa quyền công khai khiến cả trường đọc được — hiểu rõ quy tắc Copy vs Move ngăn rò rỉ dữ liệu nghiêm trọng!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (File Server), cấu hình thư mục `DeThi` sao cho `G_GiaoVien` có quyền `Modify`, `Domain Admins` có `Full Control`, còn `G_HocSinh` bị chặn hoàn toàn (không có quyền đọc)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Giải bài toán Effective Access: User `an` thuộc nhóm `G_A` và `G_B`. Thư mục `DuAn` có Share: `G_A = Change`, `G_B = Read`; NTFS: `G_A = Read`, `G_B = Modify`, và `an` có `Explicit Deny Write` trên NTFS. Tính quyền hiệu lực cuối cùng khi `an` truy cập qua mạng và kiểm chứng trên mô phỏng!"
        },
        "commonErrors": [
          {
            "err": "Lạm dụng **Deny** khắp nơi thay vì chỉ đơn giản **không cấp Allow** (khi tắt kế thừa), làm bảng ACL rối rắm và dễ vô tình khóa cả nhóm Quản trị!",
            "fix": "Mặc định trong NTFS, không có Allow nghĩa là bị từ chối ngầm (Implicit Deny) — chỉ dùng **Explicit Deny** trong trường hợp ngoại lệ đặc biệt!"
          },
          {
            "err": "Bấm tắt kế thừa (Disable Inheritance) rồi chọn **\"Remove all inherited permissions\"** làm xóa luôn cả quyền `SYSTEM` và `Administrators`!",
            "fix": "Khi tắt kế thừa, luôn chọn **\"Convert inherited permissions into explicit permissions\"** rồi chỉ gỡ bỏ đúng nhóm không muốn cho truy cập (như `Users`/`G_HocSinh`)!"
          }
        ],
        "securityNotes": "Luôn kiểm tra bằng tab **Effective Access** sau khi thay đổi quyền các thư mục nhạy cảm (`DeThi`, `KeToan`, `NhanSu`) để xác nhận không có nhóm ẩn nào (như `Authenticated Users` kế thừa từ cha) vô tình có quyền đọc.",
        "quiz": [
          {
            "q": "User `minh` thuộc đồng thời 2 nhóm `G_Nhom1` và `G_Nhom2`. Trên thư mục `D:\\DuAn` (truy cập qua mạng): Share cấp `G_Nhom1 = Change`, `G_Nhom2 = Full Control`; NTFS cấp `G_Nhom1 = Read`, `G_Nhom2 = Modify`. Quyền hiệu lực cuối cùng của `minh` là gì?",
            "opts": [
              "**Modify** (Tổng Share = Full Control; Tổng NTFS = Modify; Giao hai lớp lấy mức hạn chế hơn = Modify)",
              "Read",
              "Full Control",
              "Không có quyền nào"
            ],
            "ans": 0,
            "exp": "Cộng dồn Allow trong từng lớp trước: Share = Full Control, NTFS = Modify → Giao (Full ∩ Modify) = Modify!"
          },
          {
            "q": "Trong tình huống trên, nếu quản trị viên gán thêm **`Explicit Deny Write`** cho riêng user `minh` trên NTFS, `minh` có còn sửa/ghi được tệp trong `D:\\DuAn` không?",
            "opts": [
              "**Không!** Explicit Deny luôn ghi đè và chặn mọi quyền Allow (kể cả Full Control); `minh` chỉ còn đọc được tệp",
              "Vẫn ghi được bình thường vì `G_Nhom2` có Modify",
              "Bị mất cả quyền đọc luôn",
              "Chỉ ghi được vào buổi sáng"
            ],
            "ans": 0,
            "exp": "Deny luôn thắng Allow trong cùng cấp độ."
          },
          {
            "q": "Khi bạn **Move (Di chuyển)** một tệp tin từ `D:\\ThuMucA` sang `D:\\ThuMucB` (TRONG CÙNG một phân vùng NTFS `D:`), quyền NTFS của tệp đó thay đổi thế nào?",
            "opts": [
              "**Giữ nguyên** quyền NTFS cũ của tệp tại `ThuMucA` (vì hệ thống chỉ cập nhật con trỏ mục lục)",
              "Kế thừa quyền mới của `ThuMucB`",
              "Bị xóa sạch toàn bộ quyền",
              "Tự chuyển thành Everyone Full Control"
            ],
            "ans": 0,
            "exp": "Nhớ câu thần chú: \"Same volume Move = Keep; Copy or Different volume Move = Inherit\"!"
          },
          {
            "q": "Khi bạn **Copy** một tệp tin (hoặc **Move sang phân vùng khác** từ `D:` sang `E:`), quyền NTFS của bản tệp ở thư mục đích sẽ như thế nào?",
            "opts": [
              "**Kế thừa** quyền NTFS của thư mục đích",
              "Luôn giữ nguyên quyền cũ ở thư mục nguồn",
              "Chỉ giữ quyền của Administrator",
              "Bị mã hóa tự động"
            ],
            "ans": 0,
            "exp": "Vì hệ thống tạo một đối tượng tệp mới hoàn toàn tại vị trí đích."
          },
          {
            "q": "Khi tắt tính năng kế thừa (**Disable Inheritance**) trên một thư mục con nhạy cảm (ví dụ `DeThi`), tùy chọn nào AN TOÀN hơn để không vô tình xóa mất quyền `SYSTEM` và `Administrators`?",
            "opts": [
              "**Convert inherited permissions into explicit permissions on this object** (chuyển thành quyền tường minh rồi xóa riêng nhóm không mong muốn)",
              "Remove all inherited permissions from this object",
              "Format ổ đĩa",
              "Xóa thư mục cha"
            ],
            "ans": 0,
            "exp": "Giữ lại các quyền hệ thống chuẩn tránh tự khóa mình ra khỏi thư mục."
          },
          {
            "q": "Thứ tự ưu tiên chính xác giữa quyền gán trực tiếp (Explicit) và quyền kế thừa (Inherited) trong NTFS là gì?",
            "opts": [
              "`Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow`",
              "`Inherited Allow > Explicit Deny`",
              "`Inherited Deny > Explicit Allow`",
              "Tất cả có độ ưu tiên bằng nhau"
            ],
            "ans": 0,
            "exp": "Quyền gán trực tiếp trên đối tượng luôn có độ ưu tiên cao hơn quyền kế thừa từ thư mục cha!"
          },
          {
            "q": "Vì sao khuyến nghị bảo mật khuyên HẠN CHẾ lạm dụng **Explicit Deny** mà chỉ nên gỡ bỏ quyền **Allow** khi không muốn cấp quyền?",
            "opts": [
              "Mặc định không có Allow đã là từ chối truy cập (Implicit Deny); lạm dụng Deny dễ gây xung đột khó gỡ lỗi và vô tình chặn nhầm người thuộc nhiều nhóm",
              "Vì Windows không hỗ trợ nút Deny",
              "Vì Deny làm chậm ổ cứng SSD",
              "Vì Deny không có tác dụng trên mạng"
            ],
            "ans": 0,
            "exp": "Thiết kế ACL sạch chỉ dùng Allow theo nhóm vai trò và chỉ dùng Deny cho ngoại lệ rất hẹp."
          },
          {
            "q": "Lệnh PowerShell tích hợp sẵn nào dùng để xem danh sách quyền NTFS (`ACL`) của một thư mục?",
            "opts": [
              "`Get-Acl -Path \"D:\\Shares\\GiaoAn\"`",
              "`Get-SmbShareAccess`",
              "`Get-ADUser`",
              "`Show-NTFS`"
            ],
            "ans": 0,
            "exp": "`Get-Acl` và `Set-Acl` (hoặc công cụ `icacls.exe`) quản lý quyền NTFS bằng dòng lệnh."
          },
          {
            "q": "Nếu một người dùng KHÔNG có quyền truy cập vào tệp nhưng lại là **Owner (Chủ sở hữu)** của tệp đó trên NTFS, họ có khả năng đặc biệt gì?",
            "opts": [
              "Chủ sở hữu luôn có quyền tự cấp lại quyền đọc/ghi trong ACL của chính tệp đó (vì vậy chỉ giao quyền Take Ownership cho quản trị viên!)",
              "Không làm được gì cả",
              "Tự động trở thành Domain Admin",
              "Xóa được cả Domain Controller"
            ],
            "ans": 0,
            "exp": "Quản lý chặt quyền Ownership ngăn người dùng tự sửa lại ACL."
          },
          {
            "q": "Công cụ đồ họa tích hợp trong cửa sổ *Properties → Security → Advanced* của Windows Server cho phép mô phỏng kiểm tra quyền thực tế của một tài khoản cụ thể trên thư mục tên là gì?",
            "opts": [
              "Tab **Effective Access**",
              "Tab **General**",
              "Tab **Customize**",
              "Tab **Hardware**"
            ],
            "ans": 0,
            "exp": "Effective Access tính sẵn cả Share, NTFS, Group và Central Access Policy cực chính xác."
          }
        ],
        "summary": "Nắm thuộc 4 quy tắc Effective Access (Cộng dồn Allow, Deny thắng Allow, Explicit > Inherited, Giao Share ∩ NTFS) và quy tắc Copy vs Move giúp kiểm soát bảo mật dữ liệu File Server chính xác 100%."
      },
      {
        "id": 40,
        "title": "Bài 40. Disk Quota, FSRM và quản lý tài nguyên dùng chung",
        "simId": "ws-sim-permissions",
        "labModule": "fileserver",
        "objectives": [
          "Phân biệt **NTFS Disk Quota** (giới hạn dung lượng theo từng User trên cả phân vùng) và **FSRM (File Server Resource Manager)** (giới hạn linh hoạt theo **từng thư mục**, chặn định dạng tệp **File Screening** và báo cáo lưu trữ!).",
          "Phân biệt hạn ngạch cứng (**Hard Quota** – chặn ghi khi đạt ngưỡng) và hạn ngạch mềm (**Soft Quota** – chỉ cảnh báo/giám sát).",
          "Triển khai **File Screening** trên FSRM để chặn lưu các tệp không phục vụ học tập/công việc (`.mp4`, `.exe`, `.iso`, hoặc các đuôi mở rộng đặc trưng của Ransomware!)."
        ],
        "coreTheory": [
          "Nếu chia sẻ ổ `D:\\Shares` cho 120 học sinh mà không đặt hạn ngạch, chỉ cần 2 học sinh chép vài bộ phim hoặc tệp game 50 GB là toàn bộ ổ đĩa File Server bị đầy cứng! Windows Server cung cấp hai công cụ mạnh mẽ:\n• **NTFS Disk Quota**: giới hạn dung lượng theo **từng User** trên phạm vi **toàn bộ 1 phân vùng NTFS** (đơn giản nhưng không phân biệt được thư mục nào với thư mục nào).\n• **FSRM (File Server Resource Manager – Role Service `FS-Resource-Manager`)**: công cụ quản trị tài nguyên chuyên nghiệp vượt trội với 3 vũ khí vàng:\n  1. **Quota Management (Hạn ngạch theo thư mục)**: đặt giới hạn riêng cho từng thư mục (ví dụ mỗi thư mục cá nhân học sinh tối đa **1 GB Hard Quota**, thư mục Tổ bộ môn **10 GB**) và tự áp dụng mẫu **Auto Apply Template** cho mọi thư mục con mới tạo!\n  2. **File Screening (Sàng lọc tệp)**: **Active Screening** chặn tuyệt đối không cho lưu tệp cấm (như `.mp3`, `.mp4`, `.exe`, hoặc nhóm đuôi mã độc ransomware); **Passive Screening** chỉ ghi log/gửi email cảnh báo.\n  3. **Storage Reports**: tự động xuất báo cáo tệp trùng lặp, tệp dung lượng lớn nhất và tệp lâu không truy cập!",
          "Phân biệt **Hard Quota vs Soft Quota**: **Hard Quota** từ chối thẳng thao tác lưu tệp vượt ngưỡng (kèm email cảnh báo ở mốc 80%/90%); **Soft Quota** cho phép lưu vượt nhưng gửi cảnh báo để quản trị viên theo dõi nhu cầu thực tế trước khi siết chặt."
        ],
        "versionDiff": "FSRM (`FS-Resource-Manager`) với Quota Templates, File Screening và Storage Reports có đầy đủ trên Windows Server 2019, 2022 và 2025.",
        "glossary": [
          {
            "en": "FSRM (File Server Resource Manager)",
            "vi": "Công cụ quản lý hạn ngạch thư mục, sàng lọc đuôi tệp và báo cáo File Server"
          },
          {
            "en": "Hard Quota vs Soft Quota",
            "vi": "Hạn ngạch cứng (chặn ghi vượt mức) vs Hạn ngạch mềm (chỉ cảnh báo theo dõi)"
          },
          {
            "en": "File Screening (Active / Passive)",
            "vi": "Chặn chủ động (Active) hoặc ghi cảnh báo (Passive) theo nhóm phần mở rộng tệp"
          },
          {
            "en": "Auto Apply Template",
            "vi": "Tự động gắn cùng 1 mẫu hạn ngạch cho mọi thư mục con mới tạo bên trong thư mục gốc"
          }
        ],
        "diagram": {
          "title": "3 Tính năng cốt lõi của File Server Resource Manager (FSRM)",
          "nodes": [
            "1. Quota Management (Hard/Soft theo từng thư mục)",
            "2. Auto Apply Template (Tự gán 1 GB/HS)",
            "3. File Screening (Chặn .exe, .mp4, đuôi Ransomware)",
            "4. Storage Reports (Tệp lớn nhất & Tệp trùng)",
            "5. Cảnh báo tự động Email / Event Log ở mốc 85%"
          ]
        },
        "uiGuide": {
          "path": "Windows Server Lab → File Server & Phân quyền → Giới hạn dung lượng (Disk Quota / FSRM)",
          "desc": "Thiết lập hạn ngạch dung lượng (MB/GB) và thử tải tệp giả lập vượt mức để quan sát hệ thống chặn Hard Quota!"
        },
        "steps": [
          "Mở thẻ **File Server & Phân quyền** trong Windows Server Lab, đặt **Hard Quota = 500 MB** cho thư mục `BaiTap_HocSinh`.",
          "Thử tạo tệp giả lập dung lượng vượt ngưỡng để thấy cơ chế Hard Quota chặn lại ngay lập tức kèm thông báo rõ ràng.",
          "Ghi nhớ cách dùng FSRM File Screening kết hợp PowerShell tạo lớp phòng vệ cảnh báo sớm chống Ransomware!"
        ],
        "powershell": {
          "cmd": "Install-WindowsFeature -Name FS-Resource-Manager -IncludeManagementTools; New-FsrmQuota -Path \"D:\\Shares\\HocSinh\" -Size 1GB -SoftLimit:$false",
          "desc": "Cài đặt FSRM và áp dụng Hard Quota 1 GB cho thư mục `D:\\Shares\\HocSinh`."
        },
        "realExample": "Phòng tin học trường `school.example` áp dụng FSRM Auto Apply Template **500 MB Hard Quota** cho mỗi thư mục cá nhân trong `D:\\Shares\\HocSinh\\*` và bật **Active File Screen** chặn `.exe`, `.bat`, `.mp4`, `.mkv` — chấm dứt hoàn toàn tình trạng đầy ổ đĩa vì học sinh lưu game/phim!",
        "practiceBasic": {
          "level": "Thông hiểu",
          "task": "Trên Windows Server Lab (File Server), thiết lập giới hạn dung lượng (Disk Quota) cho thư mục `TaiLieuChung` và kiểm thử tạo tệp vượt hạn mức."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "task": "Thiết kế chính sách FSRM hoàn chỉnh cho File Server trường học gồm: 2 mẫu Quota (Học sinh vs Giáo viên), 1 chính sách File Screening chặn tệp giải trí/thực thi và ngưỡng cảnh báo 85%."
        },
        "commonErrors": [
          {
            "err": "Chỉ bật **Soft Quota** rồi thắc mắc vì sao học sinh vẫn lưu được 20 GB vượt xa giới hạn 500 MB!",
            "fix": "Soft Quota chỉ ghi cảnh báo/giám sát; muốn chặn thực sự phải chọn **Hard Quota** (`-SoftLimit:$false`)."
          },
          {
            "err": "Nghĩ rằng chặn đuôi `.exe` bằng File Screening là chống được 100% mã độc (kẻ xấu có thể đổi tên tệp hoặc nén thành `.zip`).",
            "fix": "File Screening là lớp vệ sinh lưu trữ và cảnh báo sớm rất tốt (đặc biệt chặn đuôi Ransomware đã biết), nhưng luôn phải kết hợp với phần mềm chống mã độc (Microsoft Defender) và Backup!"
          }
        ],
        "securityNotes": "Một mẹo bảo mật cực hay của các SysAdmin chuyên nghiệp: cấu hình **FSRM Active File Screen** chặn các phần mở rộng đặc trưng của Ransomware kèm lệnh tự động ngắt kết nối SMB của user vi phạm ngay khi phát hiện dấu hiệu mã hóa hàng loạt!",
        "quiz": [
          {
            "q": "Ưu điểm vượt trội của **FSRM Quota** so với **NTFS Disk Quota** truyền thống là gì?",
            "opts": [
              "FSRM áp dụng hạn ngạch linh hoạt theo **từng thư mục cụ thể** (và tự động áp cho thư mục con), trong khi NTFS Disk Quota chỉ áp dụng theo User trên toàn bộ phân vùng",
              "FSRM chạy được trên FAT32",
              "NTFS Disk Quota chặn được tệp `.mp4`",
              "Hai công cụ hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "FSRM là tiêu chuẩn quản lý tài nguyên File Server hiện đại."
          },
          {
            "q": "Sự khác nhau giữa **Hard Quota** và **Soft Quota** trong FSRM là gì?",
            "opts": [
              "Hard Quota **chặn không cho người dùng lưu thêm dữ liệu** khi chạm ngưỡng; Soft Quota **cho phép vượt ngưỡng** và chỉ gửi thông báo/ghi nhật ký theo dõi",
              "Soft Quota xóa sạch ổ đĩa",
              "Hard Quota không gửi cảnh báo",
              "Hai chế độ giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Thường chạy Soft Quota 1 tháng để đo nhu cầu thật rồi chuyển sang Hard Quota."
          },
          {
            "q": "Tính năng **File Screening** của FSRM dùng để làm gì?",
            "opts": [
              "Kiểm soát (chặn chủ động hoặc cảnh báo thụ động) các loại tệp được phép lưu vào thư mục dựa trên phần mở rộng (như chặn `.mp4`, `.exe`, `.iso`)",
              "Quét màn hình chiếu",
              "Đổi tên toàn bộ tệp sang tiếng Anh",
              "Phân chia ổ cứng RAID"
            ],
            "ans": 0,
            "exp": "Giữ File Server sạch sẽ, chỉ lưu tài liệu học tập/công việc."
          },
          {
            "q": "Tùy chọn **Auto Apply Template and Create Quotas on Existing and New Subfolders** trong FSRM giải quyết bài toán nào?",
            "opts": [
              "Tự động áp dụng mẫu hạn ngạch (ví dụ 500 MB/em) cho TẤT CẢ thư mục cá nhân hiện có và mọi thư mục con mới tạo sau này mà không cần gán tay từng thư mục!",
              "Tự động xóa các thư mục con rỗng",
              "Tự động nâng cấp dung lượng ổ cứng",
              "Tự động đổi mật khẩu học sinh"
            ],
            "ans": 0,
            "exp": "Cực kỳ tiết kiệm công sức cho thư mục Home Folder của hàng trăm người dùng."
          },
          {
            "q": "Sự khác nhau giữa **Active Screening** và **Passive Screening** trong FSRM là gì?",
            "opts": [
              "Active Screening **chặn thẳng** không cho lưu tệp thuộc nhóm cấm; Passive Screening **vẫn cho lưu** nhưng ghi log/gửi email cảnh báo để quản trị viên giám sát",
              "Passive Screening chặn mạnh hơn Active Screening",
              "Active Screening tự động sửa nội dung tệp",
              "Cả hai đều không làm gì"
            ],
            "ans": 0,
            "exp": "Active dùng để thực thi kỷ luật; Passive dùng để thu thập thống kê trước khi chặn."
          },
          {
            "q": "Tên Role Service dùng trong PowerShell để cài đặt **File Server Resource Manager (FSRM)** là gì?",
            "opts": [
              "`FS-Resource-Manager`",
              "`AD-FSRM`",
              "`IIS-Quota`",
              "`HyperV-Disk`"
            ],
            "ans": 0,
            "exp": "Cài bằng `Install-WindowsFeature -Name FS-Resource-Manager -IncludeManagementTools`."
          },
          {
            "q": "Làm thế nào FSRM File Screening có thể đóng vai trò như một **\"bẫy cảnh báo sớm\" (Canary)** chống tấn công Ransomware trên File Server?",
            "opts": [
              "Cấu hình File Screen giám sát các phần mở rộng/tên tệp ghi chú đòi tiền chuộc đặc trưng của Ransomware để lập tức chặn ghi, ghi Event Log và chạy kịch bản ngắt phiên SMB của máy bị nhiễm!",
              "FSRM tự giải mã được mọi loại mã độc",
              "FSRM thay thế hoàn toàn sao lưu 3-2-1",
              "FSRM tắt nguồn điện tòa nhà"
            ],
            "ans": 0,
            "exp": "Phát hiện sớm ở giây đầu tiên giúp cứu hàng nghìn tệp chưa kịp bị mã hóa!"
          },
          {
            "q": "Tính năng **Storage Reports Management** của FSRM giúp quản trị viên nhanh chóng tìm ra thông tin hữu ích nào?",
            "opts": [
              "Danh sách các tệp dung lượng lớn nhất, tệp trùng lặp, tệp lâu ngày chưa truy cập và báo cáo mức sử dụng hạn ngạch của từng thư mục",
              "Mật khẩu Wi-Fi của học sinh",
              "Địa chỉ MAC của Router",
              "Nhiệt độ CPU"
            ],
            "ans": 0,
            "exp": "Rất hữu ích khi cần dọn dẹp và quy hoạch mở rộng File Server."
          },
          {
            "q": "Một thư mục con nằm bên trong thư mục có **Hard Quota 1 GB** nhưng được cấu hình ngoại lệ riêng là 500 MB; tổng dung lượng thư mục cha và tất cả thư mục con vẫn bị khống chế tối đa bởi mức nào?",
            "opts": [
              "**1 GB** (hạn ngạch ở thư mục cha luôn bao trùm tổng dung lượng của toàn bộ cây bên trong nó)",
              "1.5 GB",
              "Không giới hạn",
              "500 MB"
            ],
            "ans": 0,
            "exp": "Quota lồng nhau áp dụng đồng thời cả giới hạn của cha lẫn giới hạn của con."
          },
          {
            "q": "Hệ thống tệp nào là yêu cầu bắt buộc để sử dụng tính năng FSRM Quota Management trên Windows Server?",
            "opts": [
              "NTFS (lưu ý: ReFS không hỗ trợ đầy đủ mọi tính năng FSRM Quota cổ điển như NTFS)",
              "FAT32",
              "exFAT",
              "ISO 9660"
            ],
            "ans": 0,
            "exp": "NTFS là lựa chọn tối ưu cho File Server có FSRM."
          }
        ],
        "summary": "Kết hợp FSRM Quota Management (Hard/Soft + Auto Apply), File Screening và Storage Reports giúp File Server luôn ngăn nắp, công bằng dung lượng và an toàn hơn trước tệp nguy hại."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 10 – File Server và Phân quyền",
      "questions": [
        {
          "q": "Truy cập thư mục chia sẻ qua mạng với Share = `Change` và NTFS = `Read`. Quyền hiệu lực cuối cùng là gì?",
          "opts": [
            "`Read` (giao hai lớp lấy mức hạn chế hơn)",
            "`Change`",
            "`Full Control`",
            "`Modify`"
          ],
          "ans": 0,
          "exp": "Share ∩ NTFS luôn chọn quyền hạn chế hơn."
        },
        {
          "q": "Tính năng giúp ẩn hoàn toàn các thư mục mà người dùng không có quyền đọc trên File Server gọi là gì?",
          "opts": [
            "Access-Based Enumeration (ABE)",
            "Dynamic Updates",
            "DHCP Relay",
            "Thin Provisioning"
          ],
          "ans": 0,
          "exp": "ABE giữ giao diện chia sẻ sạch và bảo mật hơn."
        },
        {
          "q": "Di chuyển (`Move`) một tệp trong CÙNG một phân vùng NTFS sẽ làm gì với quyền NTFS của tệp đó?",
          "opts": [
            "Giữ nguyên quyền NTFS cũ",
            "Kế thừa quyền thư mục đích",
            "Xóa sạch quyền",
            "Chuyển thành Read-only"
          ],
          "ans": 0,
          "exp": "Move cùng phân vùng = Giữ nguyên; Copy hoặc Move khác phân vùng = Kế thừa đích."
        },
        {
          "q": "Công cụ cho phép giới hạn dung lượng theo từng thư mục và chặn lưu tệp `.mp4`/`.exe` trên File Server là gì?",
          "opts": [
            "FSRM (File Server Resource Manager)",
            "DNS Manager",
            "Hyper-V Manager",
            "Event Viewer"
          ],
          "ans": 0,
          "exp": "FSRM gồm Quota Management, File Screening và Storage Reports."
        },
        {
          "q": "Quy tắc ưu tiên quyền nào ĐÚNG nhất trong NTFS Permissions?",
          "opts": [
            "Explicit Deny luôn chặn mọi Allow (kể cả Full Control)",
            "Allow luôn thắng Deny",
            "Share Permissions áp dụng cả khi đăng nhập cục bộ",
            "Nên cấp `Everyone = Full Control`"
          ],
          "ans": 0,
          "exp": "Explicit Deny có mức ưu tiên cao nhất."
        }
      ]
    }
  }
];
