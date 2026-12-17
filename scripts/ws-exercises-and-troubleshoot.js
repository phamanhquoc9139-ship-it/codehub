/* ============================================================================
   HỌC VIỆN CODEHUB — WINDOWS SERVER EXERCISES, POWERSHELL LAB & TROUBLESHOOTING
   - 240 Structured Practice Exercises (3 per lesson × 80 lessons)
   - 100 Auto-Graded PowerShell Exercises (Pure JS State Verifiers, ZERO AI API)
   - 30 Interactive Troubleshooting Scenarios (Fault Injection + Live State Verifier)
   - 14 Projects (10 SysAdmin Projects + 4 Capstone Projects)
   ============================================================================ */
(function (global) {
  'use strict';

  // ---- 1. 30 INTERACTIVE TROUBLESHOOTING SCENARIOS ----
  const WS_TROUBLESHOOT_LABS = [
    {
      id: 'ts-01', level: 'Cơ bản', module: 'server_manager', title: 'Máy trạm phòng máy nhận IP APIPA 169.254.x.y (DHCP Service dừng)',
      symptom: 'Các máy trạm VLAN 20 (PM01-PC01) báo "No Internet / Unidentified Network" và ipconfig hiển thị 169.254.14.22.',
      hints: ['Kiểm tra trạng thái dịch vụ DHCPServer trong Server Manager hoặc PowerShell (Get-Service DHCPServer).', 'Khởi động lại dịch vụ DHCPServer bằng GUI hoặc Start-Service -Name DHCPServer.'],
      rootCause: 'Dịch vụ DHCPServer trên DHCP01 bị dừng đột ngột khiến gói DHCP Discover không nhận được Offer, Windows tự gán địa chỉ APIPA.',
      applyFault: (st) => {
        const s = st.services.find(x => x.name === 'DHCPServer'); if (s) s.status = 'Stopped';
        const pc = st.workstations.find(w => w.name === 'PM01-PC01'); if (pc) pc.ip = '169.254.14.22';
        st.eventLogs.unshift({ id: Date.now(), log: 'System', level: 'Error', eventId: 7036, source: 'Service Control Manager', time: '09:10:01', message: 'Dịch vụ DHCPServer trên DHCP01 đã chuyển sang trạng thái Stopped.' });
      },
      verifyFix: (st) => {
        const s = st.services.find(x => x.name === 'DHCPServer');
        return !!(s && s.status === 'Running');
      },
      quickFix: (st) => { const s = st.services.find(x => x.name === 'DHCPServer'); if (s) s.status = 'Running'; const pc = st.workstations.find(w => w.name === 'PM01-PC01'); if (pc) pc.ip = '192.168.20.21'; }
    },
    {
      id: 'ts-02', level: 'Cơ bản', module: 'dhcp', title: 'DHCP Server chưa được Authorize trong Active Directory',
      symptom: 'Dịch vụ DHCPServer vẫn Running nhưng mọi yêu cầu cấp IP mới đều bị từ chối kèm Event ID 1046.',
      hints: ['Mở module DHCP Server và kiểm tra trạng thái "Authorized in AD".', 'Bật Authorize DHCP Server trong Active Directory (yêu cầu quyền Enterprise/Domain Admin).'],
      rootCause: 'Trong môi trường Active Directory, DHCP Server Windows phải được Authorize để ngăn chặn Rogue DHCP cấp phát trái phép.',
      applyFault: (st) => {
        st.dhcp.authorized = false;
        st.eventLogs.unshift({ id: Date.now(), log: 'System', level: 'Error', eventId: 1046, source: 'DHCPServer', time: '09:12:00', message: 'DHCP01 không được cấp phép (Not Authorized) trong miền school.example.' });
      },
      verifyFix: (st) => st.dhcp.authorized === true,
      quickFix: (st) => { st.dhcp.authorized = true; }
    },
    {
      id: 'ts-03', level: 'Cơ bản', module: 'dhcp', title: 'DHCP Scope Phòng Máy đang ở trạng thái Inactive',
      symptom: 'Giáo viên và Hành chính nhận IP bình thường, nhưng riêng máy mới tại Phòng Máy 01 (VLAN 20) không nhận được IP.',
      hints: ['Kiểm tra danh sách DHCP Scopes trong DHCP Server hoặc lệnh Get-DhcpServerv4Scope.', 'Kích hoạt lại Scope 192.168.20.0 (Active) bằng GUI hoặc Set-DhcpServerv4Scope -ScopeId 192.168.20.0 -State Active.'],
      rootCause: 'Scope_PhongMay_HocSinh (192.168.20.0) đang bị đặt ở trạng thái Inactive nên không cấp phát IP cho VLAN 20.',
      applyFault: (st) => {
        const sc = st.dhcp.scopes.find(s => s.id === '192.168.20.0'); if (sc) sc.state = 'Inactive';
      },
      verifyFix: (st) => {
        const sc = st.dhcp.scopes.find(s => s.id === '192.168.20.0');
        return !!(sc && sc.state === 'Active');
      },
      quickFix: (st) => { const sc = st.dhcp.scopes.find(s => s.id === '192.168.20.0'); if (sc) sc.state = 'Active'; }
    },
    {
      id: 'ts-04', level: 'Trung bình', module: 'dhcp', title: 'Cạn kiệt dải IP DHCP (Pool Exhausted) tại Scope Hành Chính',
      symptom: 'Máy trạm mới ở VLAN 40 báo lỗi DHCP Pool Exhausted vì dải IP cấp phát bị thu hẹp quá nhỏ.',
      hints: ['Mở DHCP Server → kiểm tra dải Start IP – End IP của Scope 192.168.40.0.', 'Mở rộng End IP của Scope 192.168.40.0 lên tối thiểu 192.168.40.60 (hoặc lớn hơn).'],
      rootCause: 'Dải IP của Scope_HanhChinh bị cấu hình nhầm thành 192.168.40.20 – 192.168.40.21 (chỉ 2 IP) dẫn đến hết địa chỉ cấp phát.',
      applyFault: (st) => {
        const sc = st.dhcp.scopes.find(s => s.id === '192.168.40.0'); if (sc) { sc.startIp = '192.168.40.20'; sc.endIp = '192.168.40.21'; }
      },
      verifyFix: (st) => {
        const sc = st.dhcp.scopes.find(s => s.id === '192.168.40.0');
        if (!sc) return false;
        const lastOct = parseInt(sc.endIp.split('.')[3], 10);
        return lastOct >= 40;
      },
      quickFix: (st) => { const sc = st.dhcp.scopes.find(s => s.id === '192.168.40.0'); if (sc) sc.endIp = '192.168.40.60'; }
    },
    {
      id: 'ts-05', level: 'Cơ bản', module: 'ad', title: 'Trùng địa chỉ IP tĩnh giữa HC-PC01 và máy trạm mới',
      symptom: 'HC-PC01 mất kết nối chập chờn và Windows cảnh báo "IP Address Conflict detected" cho 192.168.40.21.',
      hints: ['Kiểm tra danh sách máy trạm trong AD/Workstations xem máy nào đang bị trùng IP 192.168.40.21.', 'Đổi địa chỉ IP của WIN11-NEW01 sang một IP hợp lệ chưa trùng trong VLAN (vd: 192.168.20.25).'],
      rootCause: 'WIN11-NEW01 bị đặt IP tĩnh trùng với HC-PC01 (192.168.40.21) gây xung đột bảng ARP.',
      applyFault: (st) => {
        const w = st.workstations.find(x => x.name === 'WIN11-NEW01'); if (w) w.ip = '192.168.40.21';
      },
      verifyFix: (st) => {
        const ips = st.workstations.map(w => w.ip).concat(st.servers.map(s => s.ip));
        return new Set(ips).size === ips.length;
      },
      quickFix: (st) => { const w = st.workstations.find(x => x.name === 'WIN11-NEW01'); if (w) w.ip = '192.168.20.25'; }
    },
    {
      id: 'ts-06', level: 'Cơ bản', module: 'ad', title: 'Sai Default Gateway trên PM01-PC01 khiến không truy cập được VLAN Server',
      symptom: 'PM01-PC01 (192.168.20.21/24) ping được PM01-PC02 cùng VLAN 20 nhưng không truy cập được DC01 (192.168.10.10).',
      hints: ['Kiểm tra Default Gateway của PM01-PC01 — Gateway phải nằm cùng mạng con 192.168.20.0/24.', 'Sửa Gateway của PM01-PC01 về 192.168.20.1.'],
      rootCause: 'Default Gateway của PM01-PC01 bị đặt nhầm thành 192.168.10.1 (khác subnet 192.168.20.0/24) nên không thể định tuyến sang VLAN khác.',
      applyFault: (st) => {
        const pc = st.workstations.find(w => w.name === 'PM01-PC01'); if (pc) pc.gateway = '192.168.10.1';
      },
      verifyFix: (st) => {
        const pc = st.workstations.find(w => w.name === 'PM01-PC01');
        return !!(pc && pc.gateway === '192.168.20.1');
      },
      quickFix: (st) => { const pc = st.workstations.find(w => w.name === 'PM01-PC01'); if (pc) pc.gateway = '192.168.20.1'; }
    },
    {
      id: 'ts-07', level: 'Cơ bản', module: 'server_manager', title: 'Dịch vụ DNS Server trên DC01 bị dừng (SERVFAIL)',
      symptom: 'Ping 192.168.10.14 thành công nhưng nslookup portal.school.example báo SERVFAIL và người dùng không mở được web bằng tên miền.',
      hints: ['Kiểm tra dịch vụ DNS bằng Get-Service -Name DNS hoặc Server Manager.', 'Khởi động lại dịch vụ DNS (Start-Service -Name DNS).'],
      rootCause: 'Dịch vụ DNS Server đang ở trạng thái Stopped khiến mọi truy vấn phân giải tên nội bộ và Forwarder đều thất bại.',
      applyFault: (st) => {
        const s = st.services.find(x => x.name === 'DNS'); if (s) s.status = 'Stopped';
      },
      verifyFix: (st) => {
        const s = st.services.find(x => x.name === 'DNS');
        return !!(s && s.status === 'Running');
      },
      quickFix: (st) => { const s = st.services.find(x => x.name === 'DNS'); if (s) s.status = 'Running'; }
    },
    {
      id: 'ts-08', level: 'Cơ bản', module: 'dns', title: 'Thiếu bản ghi DNS A cho máy chủ ứng dụng app01.school.example',
      symptom: 'Truy cập https://app01.school.example báo NXDOMAIN dù máy chủ 192.168.10.25 đang hoạt động.',
      hints: ['Mở DNS Server → Forward Lookup Zone school.example hoặc chạy Add-DnsServerResourceRecordA.', 'Thêm bản ghi A: Name = app01, IPv4 = 192.168.10.25.'],
      rootCause: 'Quản trị viên chưa tạo bản ghi Host (A) cho app01 trong vùng phân giải xuôi school.example.',
      applyFault: (st) => {
        const z = st.dns.zones.find(x => x.name === 'school.example');
        if (z) z.records = z.records.filter(r => r.name.toLowerCase() !== 'app01');
      },
      verifyFix: (st) => {
        const z = st.dns.zones.find(x => x.name === 'school.example');
        return !!(z && z.records.some(r => r.name.toLowerCase() === 'app01' && r.type === 'A' && r.data === '192.168.10.25'));
      },
      quickFix: (st) => { const z = st.dns.zones.find(x => x.name === 'school.example'); if (z) z.records.push({ id: 'r-app01', name: 'app01', type: 'A', data: '192.168.10.25', ttl: 3600 }); }
    },
    {
      id: 'ts-09', level: 'Trung bình', module: 'dns', title: 'Bản ghi CNAME portal.school.example trỏ sai máy chủ',
      symptom: 'Người dùng truy cập portal.school.example nhưng DNS phân giải sang máy chủ không tồn tại wronghost.school.example.',
      hints: ['Kiểm tra bản ghi CNAME "portal" trong Forward Lookup Zone school.example.', 'Cập nhật CNAME "portal" trỏ đúng về web01.school.example (hoặc bản ghi A trỏ 192.168.10.14).'],
      rootCause: 'Bản ghi Alias (CNAME) của portal bị sửa nhầm đích sang wronghost.school.example.',
      applyFault: (st) => {
        const z = st.dns.zones.find(x => x.name === 'school.example');
        const r = z && z.records.find(x => x.name === 'portal');
        if (r) r.data = 'wronghost.school.example';
      },
      verifyFix: (st) => {
        const res = global.WsLabState.resolveDnsOn(st, 'portal.school.example', 'A');
        return res.ok && res.answer === '192.168.10.14';
      },
      quickFix: (st) => { const z = st.dns.zones.find(x => x.name === 'school.example'); const r = z && z.records.find(x => x.name === 'portal'); if (r) r.data = 'web01.school.example'; }
    },
    {
      id: 'ts-10', level: 'Cơ bản', module: 'ad', title: 'Windows 11 (WIN11-NEW01) không thể gia nhập miền school.example',
      symptom: 'Khi nhấn Join Domain school.example trên WIN11-NEW01, hệ thống báo không tìm thấy Domain Controller (lỗi DNS SRV).',
      hints: ['Kiểm tra Preferred DNS của WIN11-NEW01 — hiện đang trỏ ra 8.8.8.8 (DNS công cộng không có zone school.example).', 'Đổi DNS của WIN11-NEW01 về 192.168.10.10 (hoặc 192.168.10.11) rồi thực hiện Join Domain.'],
      rootCause: 'DNS công cộng 8.8.8.8 không chứa bản ghi SRV _ldap._tcp.dc._msdcs.school.example nên máy trạm không định vị được DC01.',
      applyFault: (st) => {
        const w = st.workstations.find(x => x.name === 'WIN11-NEW01');
        if (w) { w.dns = '8.8.8.8'; w.domainJoined = false; w.domain = 'WORKGROUP'; }
      },
      verifyFix: (st) => {
        const w = st.workstations.find(x => x.name === 'WIN11-NEW01');
        return !!(w && (w.dns === '192.168.10.10' || w.dns === '192.168.10.11') && w.domainJoined === true);
      },
      quickFix: (st) => { const w = st.workstations.find(x => x.name === 'WIN11-NEW01'); if (w) { w.dns = '192.168.10.10'; w.domainJoined = true; w.domain = 'school.example'; w.ou = 'PhongMay01'; } }
    },
    {
      id: 'ts-11', level: 'Cơ bản', module: 'ad', title: 'Tài khoản học sinh hs.an01 bị khóa (Locked Out)',
      symptom: 'Học sinh hs.an01 không đăng nhập được trên PM01-PC01 với thông báo "The referenced account is currently locked out" (Event ID 4740).',
      hints: ['Kiểm tra tài khoản hs.an01 trong Active Directory hoặc chạy Get-ADUser hs.an01.', 'Mở khóa tài khoản bằng nút Unlock trong ADUC hoặc lệnh Unlock-ADAccount -Identity hs.an01.'],
      rootCause: 'Do Default Domain Policy đặt Account Lockout Threshold = 5 lần, nhập sai mật khẩu quá 5 lần đã tự động khóa tài khoản.',
      applyFault: (st) => {
        const u = st.ad.users.find(x => x.samAccountName === 'hs.an01'); if (u) u.lockedOut = true;
        st.eventLogs.unshift({ id: Date.now(), log: 'Security', level: 'Audit Failure', eventId: 4740, source: 'Microsoft-Windows-Security-Auditing', time: '09:20:05', message: 'Tài khoản hs.an01 bị khóa (Locked Out) từ máy trạm PM01-PC01.' });
      },
      verifyFix: (st) => {
        const u = st.ad.users.find(x => x.samAccountName === 'hs.an01');
        return !!(u && u.lockedOut === false);
      },
      quickFix: (st) => { const u = st.ad.users.find(x => x.samAccountName === 'hs.an01'); if (u) u.lockedOut = false; }
    },
    {
      id: 'ts-12', level: 'Cơ bản', module: 'ad', title: 'Tài khoản giáo viên gv.lan bị vô hiệu hóa (Disabled)',
      symptom: 'Cô gv.lan báo lỗi "Your account has been disabled. Please see your system administrator" khi đăng nhập.',
      hints: ['Tìm tài khoản gv.lan trong Active Directory Users.', 'Kích hoạt lại tài khoản bằng nút Enable trong ADUC hoặc lệnh Enable-ADAccount -Identity gv.lan (hoặc Set-ADUser -Identity gv.lan -Enabled $true).'],
      rootCause: 'Tài khoản gv.lan bị vô hiệu hóa nhầm (Enabled = false).',
      applyFault: (st) => {
        const u = st.ad.users.find(x => x.samAccountName === 'gv.lan'); if (u) u.enabled = false;
      },
      verifyFix: (st) => {
        const u = st.ad.users.find(x => x.samAccountName === 'gv.lan');
        return !!(u && u.enabled === true);
      },
      quickFix: (st) => { const u = st.ad.users.find(x => x.samAccountName === 'gv.lan'); if (u) u.enabled = true; }
    },
    {
      id: 'ts-13', level: 'Trung bình', module: 'fileserver', title: 'Giáo viên chỉ đọc được mà không ghi được vào \\\\FILE01\\TaiLieuGiaoVien',
      symptom: 'gv.minh (nhóm GG_GiaoVien) có quyền NTFS Modify nhưng khi truy cập qua mạng \\\\FILE01\\TaiLieuGiaoVien thì bị báo Access Denied khi lưu bài giảng.',
      hints: ['Mở File Server → kiểm tra cả 2 lớp Share Permissions và NTFS Permissions của TaiLieuGiaoVien.', 'Nâng quyền Share Permissions của Authenticated Users (hoặc GG_GiaoVien) lên Change hoặc Full Control.'],
      rootCause: 'Truy cập qua mạng lấy giao hẹp nhất (Share ∩ NTFS). Share Permissions đang để Read đã bóp nghẹt quyền NTFS Modify của giáo viên.',
      applyFault: (st) => {
        const sh = st.fileserver.shares.find(s => s.name === 'TaiLieuGiaoVien');
        if (sh) sh.shareAcl = [{ principal: 'Authenticated Users', access: 'Read', effect: 'Allow' }];
      },
      verifyFix: (st) => {
        const eff = global.WsLabState.computeEffectiveAccessOn(st, 'gv.minh', 'TaiLieuGiaoVien', true);
        const hsEff = global.WsLabState.computeEffectiveAccessOn(st, 'hs.an01', 'TaiLieuGiaoVien', true);
        return eff.valid && eff.canWrite && hsEff.canRead && !hsEff.canWrite;
      },
      quickFix: (st) => { const sh = st.fileserver.shares.find(s => s.name === 'TaiLieuGiaoVien'); if (sh) sh.shareAcl = [{ principal: 'Authenticated Users', access: 'Full', effect: 'Allow' }]; }
    },
    {
      id: 'ts-14', level: 'Trung bình', module: 'fileserver', title: 'Học sinh bị chặn hoàn toàn tại thư mục nộp bài BaiTapHocSinh (Explicit Deny)',
      symptom: 'hs.an01 báo Access Denied khi mở \\\\FILE01\\BaiTapHocSinh dù nhóm GG_HocSinh đã có quyền Allow Modify.',
      hints: ['Kiểm tra danh sách NTFS ACL của BaiTapHocSinh xem có mục Deny nào không.', 'Xóa mục Explicit Deny dành cho GG_HocSinh (vì Deny luôn thắng Allow).'],
      rootCause: 'Có một mục Explicit Deny gán nhầm cho GG_HocSinh trên NTFS ACL — theo nguyên tắc Windows, Explicit Deny luôn ưu tiên cao hơn mọi Allow.',
      applyFault: (st) => {
        const sh = st.fileserver.shares.find(s => s.name === 'BaiTapHocSinh');
        if (sh && !sh.ntfsAcl.some(a => a.principal === 'GG_HocSinh' && a.effect === 'Deny')) {
          sh.ntfsAcl.push({ principal: 'GG_HocSinh', access: 'Full', effect: 'Deny', inherited: false });
        }
      },
      verifyFix: (st) => {
        const eff = global.WsLabState.computeEffectiveAccessOn(st, 'hs.an01', 'BaiTapHocSinh', true);
        return eff.valid && eff.canRead && eff.canWrite;
      },
      quickFix: (st) => { const sh = st.fileserver.shares.find(s => s.name === 'BaiTapHocSinh'); if (sh) sh.ntfsAcl = sh.ntfsAcl.filter(a => !(a.principal === 'GG_HocSinh' && a.effect === 'Deny')); }
    },
    {
      id: 'ts-15', level: 'Cơ bản', module: 'fileserver', title: 'Hành chính không lưu được tệp mới vì đầy Disk Quota (FSRM)',
      symptom: 'hc.ketoan có đủ quyền Modify trên HoSoHanhChinh nhưng khi lưu báo cáo bị báo "There is not enough space on HoSoHanhChinh".',
      hints: ['Kiểm tra dung lượng đã dùng (usedMB) so với hạn mức Disk Quota (quotaMB) của HoSoHanhChinh.', 'Tăng Disk Quota của HoSoHanhChinh lên lớn hơn mức đang dùng (ví dụ ≥ 512 MB).'],
      rootCause: 'Thư mục HoSoHanhChinh đã chạm trần Hard Quota FSRM (usedMB >= quotaMB) khiến Windows chặn mọi thao tác ghi mới.',
      applyFault: (st) => {
        const sh = st.fileserver.shares.find(s => s.name === 'HoSoHanhChinh');
        if (sh) { sh.quotaMB = 200; sh.usedMB = 200; }
      },
      verifyFix: (st) => {
        const sh = st.fileserver.shares.find(s => s.name === 'HoSoHanhChinh');
        return !!(sh && sh.quotaMB > sh.usedMB);
      },
      quickFix: (st) => { const sh = st.fileserver.shares.find(s => s.name === 'HoSoHanhChinh'); if (sh) sh.quotaMB = 1024; }
    },
    {
      id: 'ts-16', level: 'Cơ bản', module: 'server_manager', title: 'Không truy cập được bất kỳ thư mục chia sẻ nào trên FILE01 (SMB dừng)',
      symptom: 'Mọi máy trạm truy cập \\\\FILE01\\... đều báo "The network path was not found" dù ping 192.168.10.13 vẫn thông.',
      hints: ['Kiểm tra dịch vụ LanmanServer (Server / SMB File Sharing) trong Server Manager hoặc PowerShell.', 'Khởi động lại dịch vụ LanmanServer.'],
      rootCause: 'Dịch vụ LanmanServer (SMB Port 445) trên FILE01 bị dừng khiến toàn bộ chia sẻ mạng ngừng hoạt động.',
      applyFault: (st) => { const s = st.services.find(x => x.name === 'LanmanServer'); if (s) s.status = 'Stopped'; },
      verifyFix: (st) => { const s = st.services.find(x => x.name === 'LanmanServer'); return !!(s && s.status === 'Running'); },
      quickFix: (st) => { const s = st.services.find(x => x.name === 'LanmanServer'); if (s) s.status = 'Running'; }
    },
    {
      id: 'ts-17', level: 'Trung bình', module: 'gpo', title: 'Chính sách khóa USB phòng máy không áp dụng trên PhongMay01',
      symptom: 'Học sinh tại PhongMay01 vẫn cắm được USB và mở được Control Panel dù GPO_BaoMatPhongMay vẫn đang tồn tại.',
      hints: ['Mở Group Policy Management (GPMC) → kiểm tra liên kết (Link) của GPO_BaoMatPhongMay tại OU PhongMay01.', 'Bật lại Link Enabled cho GPO_BaoMatPhongMay trên PhongMay01.'],
      rootCause: 'Liên kết (GPO Link) của GPO_BaoMatPhongMay tới OU PhongMay01 đang bị vô hiệu hóa (Link Enabled = false).',
      applyFault: (st) => {
        const g = st.gpo.gpos.find(x => x.id === 'gpo-lab-sec');
        const lk = g && g.links.find(l => l.target === 'PhongMay01');
        if (lk) lk.enabled = false;
      },
      verifyFix: (st) => {
        const r = global.WsLabState.computeResultantGpoOn(st, 'PhongMay01');
        return r.effective.blockUsb === true && r.effective.blockControlPanel === true;
      },
      quickFix: (st) => { const g = st.gpo.gpos.find(x => x.id === 'gpo-lab-sec'); const lk = g && g.links.find(l => l.target === 'PhongMay01'); if (lk) lk.enabled = true; }
    },
    {
      id: 'ts-18', level: 'Nâng cao', module: 'gpo', title: 'Chính sách mật khẩu miền bị chặn tại OU PhongMay01 (Block Inheritance)',
      symptom: 'Chạy gpresult trên PhongMay01 cho thấy MinPasswordLength rơi về 8 ký tự thay vì 10 ký tự như Default Domain Policy quy định.',
      hints: ['Kiểm tra tùy chọn Block Inheritance của OU PhongMay01 hoặc Enforced của Default Domain Policy trong GPMC.', 'Tắt Block Inheritance trên PhongMay01 HOẶC bật Enforced cho Default Domain Policy (cả 2 cách đều hợp lệ!).'],
      rootCause: 'OU PhongMay01 bật Block Inheritance trong khi Default Domain Policy chưa đặt Enforced, làm mất kế thừa chính sách cấp miền.',
      applyFault: (st) => {
        st.gpo.ouBlockInheritance.PhongMay01 = true;
        const g = st.gpo.gpos.find(x => x.id === 'gpo-default');
        if (g && g.links[0]) g.links[0].enforced = false;
      },
      verifyFix: (st) => {
        const r = global.WsLabState.computeResultantGpoOn(st, 'PhongMay01');
        return r.effective.minPasswordLength >= 10;
      },
      quickFix: (st) => { st.gpo.ouBlockInheritance.PhongMay01 = false; }
    },
    {
      id: 'ts-19', level: 'Cơ bản', module: 'iis', title: 'Cổng thông tin trường học trả lỗi HTTP 503 Service Unavailable',
      symptom: 'Truy cập https://portal.school.example báo lỗi HTTP 503 dù dịch vụ W3SVC và Website đều đang Started.',
      hints: ['Mở IIS Manager → kiểm tra trạng thái Application Pool "SchoolPortalPool".', 'Khởi động (Start) lại Application Pool SchoolPortalPool.'],
      rootCause: 'Application Pool (SchoolPortalPool) chạy worker process w3wp.exe đã bị Stopped nên IIS trả về 503 Service Unavailable.',
      applyFault: (st) => {
        const p = st.iis.appPools.find(x => x.name === 'SchoolPortalPool'); if (p) p.state = 'Stopped';
      },
      verifyFix: (st) => {
        const v = global.WsLabState.validateIisSite(2);
        return v.ok;
      },
      quickFix: (st) => { const p = st.iis.appPools.find(x => x.name === 'SchoolPortalPool'); if (p) p.state = 'Started'; }
    },
    {
      id: 'ts-20', level: 'Cơ bản', module: 'server_manager', title: 'Toàn bộ Website trên WEB01 ngừng phản hồi (W3SVC dừng)',
      symptom: 'Cả Portal và Elearning đều Connection Refused trên cổng 80/443.',
      hints: ['Kiểm tra dịch vụ W3SVC (World Wide Web Publishing Service) trong Server Manager hoặc PowerShell.', 'Khởi động dịch vụ W3SVC.'],
      rootCause: 'Dịch vụ cốt lõi W3SVC của máy chủ web IIS đang dừng.',
      applyFault: (st) => { const s = st.services.find(x => x.name === 'W3SVC'); if (s) s.status = 'Stopped'; },
      verifyFix: (st) => { const s = st.services.find(x => x.name === 'W3SVC'); return !!(s && s.status === 'Running'); },
      quickFix: (st) => { const s = st.services.find(x => x.name === 'W3SVC'); if (s) s.status = 'Running'; }
    },
    {
      id: 'ts-21', level: 'Trung bình', module: 'iis', title: 'Xung đột Binding cổng 80 trên máy chủ web IIS',
      symptom: 'Portal.school.example báo lỗi trùng Binding HTTP cổng 80 với Default Web Site khi khởi động.',
      hints: ['Mở IIS Manager → kiểm tra bảng Bindings của Portal.school.example và Default Web Site.', 'Đặt Host Name riêng (portal.school.example) hoặc đổi cổng/dừng Default Web Site để hết xung đột Binding.'],
      rootCause: 'Hai website cùng lắng nghe TCP *:80 mà không phân biệt Host Name gây xung đột Binding trên IIS.',
      applyFault: (st) => {
        const s = st.iis.sites.find(x => x.id === 2);
        if (s && s.bindings[0]) { s.bindings[0].ip = '*'; s.bindings[0].hostName = ''; }
      },
      verifyFix: (st) => {
        const s = st.iis.sites.find(x => x.id === 2);
        if (!s || s.state !== 'Started') return false;
        return global.WsLabState.validateIisSite(2).ok;
      },
      quickFix: (st) => { const s = st.iis.sites.find(x => x.id === 2); if (s && s.bindings[0]) { s.bindings[0].ip = '192.168.10.14'; s.bindings[0].hostName = 'portal.school.example'; } }
    },
    {
      id: 'ts-22', level: 'Trung bình', module: 'iis', title: 'Website Elearning báo lỗi thiếu chứng chỉ SSL/TLS cho HTTPS',
      symptom: 'Elearning.school.example lắng nghe HTTPS cổng 443 nhưng trình duyệt không thiết lập được kết nối TLS do thiếu chứng chỉ số.',
      hints: ['Mở IIS Manager → kiểm tra thuộc tính SSL Certificate của Elearning.school.example.', 'Gán chứng chỉ số hợp lệ (Internal CA) cho Elearning.school.example.'],
      rootCause: 'Binding HTTPS cổng 443 bắt buộc phải gắn kèm một chứng chỉ số SSL/TLS hợp lệ.',
      applyFault: (st) => { const s = st.iis.sites.find(x => x.id === 3); if (s) s.sslCert = ''; },
      verifyFix: (st) => {
        const s = st.iis.sites.find(x => x.id === 3);
        return !!(s && s.sslCert && global.WsLabState.validateIisSite(3).ok);
      },
      quickFix: (st) => { const s = st.iis.sites.find(x => x.id === 3); if (s) s.sslCert = 'CN=elearning.school.example (Internal CA)'; }
    },
    {
      id: 'ts-23', level: 'Trung bình', module: 'hyperv', title: 'Máy ảo VM-WebTest01 không kết nối được ra mạng LAN trường học',
      symptom: 'VM-WebTest01 đang Running nhưng không thể ping được DC01 hay các máy trạm ngoài Host HV01.',
      hints: ['Kiểm tra Virtual Switch đang gắn cho VM-WebTest01 trong Hyper-V Manager.', 'Chuyển vSwitch của VM-WebTest01 từ vSwitch-Private sang vSwitch-External.'],
      rootCause: 'Private Virtual Switch chỉ cho phép các máy ảo nói chuyện nội bộ với nhau, không kết nối ra NIC vật lý hay mạng LAN.',
      applyFault: (st) => { const vm = st.hyperv.vms.find(v => v.name === 'VM-WebTest01'); if (vm) vm.vSwitch = 'vSwitch-Private'; },
      verifyFix: (st) => { const vm = st.hyperv.vms.find(v => v.name === 'VM-WebTest01'); return !!(vm && vm.vSwitch === 'vSwitch-External'); },
      quickFix: (st) => { const vm = st.hyperv.vms.find(v => v.name === 'VM-WebTest01'); if (vm) vm.vSwitch = 'vSwitch-External'; }
    },
    {
      id: 'ts-24', level: 'Cơ bản', module: 'server_manager', title: 'Không thể quản lý hoặc khởi động máy ảo Hyper-V (vmms dừng)',
      symptom: 'Hyper-V Manager báo lỗi không kết nối được dịch vụ quản lý máy ảo trên HV01.',
      hints: ['Kiểm tra dịch vụ vmms (Hyper-V Virtual Machine Management).', 'Khởi động dịch vụ vmms bằng Server Manager hoặc Start-Service -Name vmms.'],
      rootCause: 'Dịch vụ vmms bị dừng khiến Hyper-V Manager và các cmdlet *-VM không thể điều khiển máy ảo.',
      applyFault: (st) => { const s = st.services.find(x => x.name === 'vmms'); if (s) s.status = 'Stopped'; },
      verifyFix: (st) => { const s = st.services.find(x => x.name === 'vmms'); return !!(s && s.status === 'Running'); },
      quickFix: (st) => { const s = st.services.find(x => x.name === 'vmms'); if (s) s.status = 'Running'; }
    },
    {
      id: 'ts-25', level: 'Trung bình', module: 'storage', title: 'Mảng lưu trữ RAID 5 trên FILE01 bị suy giảm (Degraded — 1 ổ hỏng)',
      symptom: 'Storage Manager cảnh báo mảng RAID 5 đang ở trạng thái DEGRADED do có 1 ổ cứng bị lỗi vật lý.',
      hints: ['Mở module Disk Management & RAID → kiểm tra số ổ đang hỏng (failedDisks).', 'Nhấn "Thay ổ cứng lỗi & Rebuild RAID" để đưa mảng RAID 5 về trạng thái Healthy (0 ổ hỏng).'],
      rootCause: 'RAID 5 chịu tối đa 1 ổ hỏng; nếu không thay thế ổ lỗi và Rebuild kịp thời, hỏng thêm 1 ổ nữa sẽ mất toàn bộ dữ liệu mảng.',
      applyFault: (st) => { st.storage.raidConfig.failedDisks = 1; if (st.storage.disks[2]) st.storage.disks[2].failed = true; },
      verifyFix: (st) => st.storage.raidConfig.failedDisks === 0 && !st.storage.disks.some(d => d.failed),
      quickFix: (st) => { st.storage.raidConfig.failedDisks = 0; st.storage.disks.forEach(d => { d.failed = false; }); }
    },
    {
      id: 'ts-26', level: 'Trung bình', module: 'firewall', title: 'Windows Defender Firewall chặn cổng HTTPS 443 tới WEB01',
      symptom: 'IIS và AppPool đều Running nhưng Test-NetConnection -ComputerName web01.school.example -Port 443 trả về TcpTestSucceeded: False.',
      hints: ['Mở module Windows Defender Firewall → kiểm tra các luật Inbound cho TCP cổng 443.', 'Xóa/tắt luật Block TCP 443 và bảo đảm luật Allow HTTPS (TCP 443) đang bật.'],
      rootCause: 'Một luật Inbound Block cổng 443 đã được tạo nhầm — trong Windows Firewall, luật Block luôn ghi đè luật Allow.',
      applyFault: (st) => {
        st.firewall.rules.unshift({ id: 'fw-bad-443', name: 'Block HTTPS Accidental (TCP 443)', direction: 'Inbound', protocol: 'TCP', port: 443, srcIp: 'Any', dstIp: '192.168.10.14', action: 'Block', enabled: true });
      },
      verifyFix: (st) => {
        const res = global.WsLabState.testFirewallPacket('Inbound', 'TCP', 443, '192.168.20.21', '192.168.10.14');
        return res.allowed === true;
      },
      quickFix: (st) => { st.firewall.rules = st.firewall.rules.filter(r => r.id !== 'fw-bad-443'); }
    },
    {
      id: 'ts-27', level: 'Cơ bản', module: 'firewall', title: 'Tường lửa chặn gói tin ICMP Echo (Không thể Ping nội bộ)',
      symptom: 'Quản trị viên không thể ping kiểm tra máy chủ nội bộ dù web và chia sẻ tệp vẫn chạy bình thường.',
      hints: ['Kiểm tra luật "Allow ICMPv4 Echo (Ping)" trong Windows Defender Firewall.', 'Bật lại (Enable) luật Allow ICMPv4 Echo (Ping).'],
      rootCause: 'Luật Inbound Allow ICMPv4 bị vô hiệu hóa khiến Default-Deny Inbound chặn toàn bộ gói Ping.',
      applyFault: (st) => { const r = st.firewall.rules.find(x => x.id === 'fw7'); if (r) r.enabled = false; },
      verifyFix: (st) => global.WsLabState.testFirewallPacket('Inbound', 'ICMP', 0, '192.168.10.10', '192.168.10.14').allowed === true,
      quickFix: (st) => { const r = st.firewall.rules.find(x => x.id === 'fw7'); if (r) r.enabled = true; }
    },
    {
      id: 'ts-28', level: 'Cơ bản', module: 'server_manager', title: 'Quản trị từ xa PowerShell Remoting (WinRM) bị từ chối kết nối',
      symptom: 'Lệnh Enter-PSSession và Server Manager quản trị từ xa báo lỗi không kết nối được cổng TCP 5985.',
      hints: ['Kiểm tra dịch vụ WinRM trong Server Manager hoặc PowerShell.', 'Khởi động lại dịch vụ WinRM (Start-Service -Name WinRM).'],
      rootCause: 'Dịch vụ Windows Remote Management (WinRM) bị dừng khiến toàn bộ phiên quản trị từ xa WS-Man thất bại.',
      applyFault: (st) => { const s = st.services.find(x => x.name === 'WinRM'); if (s) s.status = 'Stopped'; },
      verifyFix: (st) => { const s = st.services.find(x => x.name === 'WinRM'); return !!(s && s.status === 'Running'); },
      quickFix: (st) => { const s = st.services.find(x => x.name === 'WinRM'); if (s) s.status = 'Running'; }
    },
    {
      id: 'ts-29', level: 'Cơ bản', module: 'backup', title: 'Sự cố xóa nhầm tệp dữ liệu quan trọng trên File Server — Cần phục hồi Backup',
      symptom: 'Tệp D:\\Shares\\HoSoHanhChinh\\KeHoachNamHoc_Mau.xlsx bị xóa nhầm và không còn trong thư mục chia sẻ.',
      hints: ['Mở module Backup & Recovery (BK01) → kiểm tra danh sách tệp đang bị mất.', 'Thực hiện thao tác "Phục hồi (Restore) từ bản Backup gần nhất".'],
      rootCause: 'Lỗi thao tác người dùng xóa nhầm tệp (RAID không bảo vệ được tình huống này — bắt buộc phải phục hồi từ bản sao lưu Backup).',
      applyFault: (st) => {
        const f = st.backup.protectedFiles.find(x => x.path.includes('KeHoachNamHoc'));
        if (f) f.deleted = true;
      },
      verifyFix: (st) => st.backup.protectedFiles.every(f => f.deleted === false),
      quickFix: (st) => { st.backup.protectedFiles.forEach(f => { f.deleted = false; }); }
    },
    {
      id: 'ts-30', level: 'Nâng cao', module: 'server_manager', title: 'Sự cố nghiêm trọng: Dịch vụ NTDS (Active Directory) dừng & Lỗi Replication',
      symptom: 'Người dùng toàn trường không xác thực được Kerberos, ADUC không mở được và Event Log ghi nhận lỗi Directory Service.',
      hints: ['Kiểm tra dịch vụ NTDS trên DC01 và trạng thái AD Replication.', 'Khởi động lại dịch vụ NTDS (Start-Service -Name NTDS) và bấm "Đồng bộ AD Replication" trong module Active Directory.'],
      rootCause: 'Dịch vụ cốt lõi NTDS của Active Directory dừng kéo theo gián đoạn xác thực Kerberos và nhân bản dữ liệu miền.',
      applyFault: (st) => {
        const s = st.services.find(x => x.name === 'NTDS'); if (s) s.status = 'Stopped';
        st.ad.replicationHealthy = false;
      },
      verifyFix: (st) => {
        const s = st.services.find(x => x.name === 'NTDS');
        return !!(s && s.status === 'Running' && st.ad.replicationHealthy === true);
      },
      quickFix: (st) => { const s = st.services.find(x => x.name === 'NTDS'); if (s) s.status = 'Running'; st.ad.replicationHealthy = true; }
    }
  ];

  // ---- 2. 100 AUTO-GRADED POWERSHELL EXERCISES (Pure JS Verifiers, ZERO AI API) ----
  const PS_CORE_EXERCISES = [
    { id: 'ps-01', cat: 'Hệ thống', level: 'Cơ bản', title: 'Xem thông tin tổng quan máy chủ Windows Server', prompt: 'Chạy cmdlet hiển thị thông tin hệ điều hành, tên miền và cấu hình máy chủ hiện tại.', hint: 'Get-ComputerInfo', sample: 'Get-ComputerInfo', verify: (st, res, cmd) => res.ok && /get-computerinfo/i.test(cmd) },
    { id: 'ps-02', cat: 'Hệ thống', level: 'Cơ bản', title: 'Liệt kê toàn bộ dịch vụ Windows Server', prompt: 'Hiển thị danh sách tất cả các dịch vụ đang có trong phòng Lab.', hint: 'Get-Service', sample: 'Get-Service', verify: (st, res) => res.ok && Array.isArray(res.data) && res.data.length >= 10 },
    { id: 'ps-03', cat: 'Hệ thống', level: 'Cơ bản', title: 'Kiểm tra riêng dịch vụ DNS Server', prompt: 'Truy vấn trạng thái của dịch vụ có tên DNS.', hint: 'Get-Service -Name DNS', sample: 'Get-Service -Name DNS', verify: (st, res) => res.ok && Array.isArray(res.data) && res.data.length === 1 && res.data[0].Name === 'DNS' },
    { id: 'ps-04', cat: 'Hệ thống', level: 'Cơ bản', title: 'Lọc các dịch vụ đang ở trạng thái Running bằng Pipeline', prompt: 'Dùng Get-Service kết hợp Where-Object để chỉ lấy các dịch vụ đang chạy (Running).', hint: "Get-Service | Where-Object {$_.Status -eq 'Running'}", sample: "Get-Service | Where-Object {$_.Status -eq 'Running'}", verify: (st, res, cmd) => res.ok && /where-object|\?/i.test(cmd) && Array.isArray(res.data) && res.data.every(r => r.Status === 'Running') },
    { id: 'ps-05', cat: 'Hệ thống', level: 'Cơ bản', title: 'Dừng dịch vụ Print Spooler để giảm bề mặt tấn công', prompt: 'Dừng dịch vụ Spooler theo khuyến nghị bảo mật Domain Controller.', hint: 'Stop-Service -Name Spooler', sample: 'Stop-Service -Name Spooler', verify: (st) => { const s = st.services.find(x => x.name === 'Spooler'); return !!(s && s.status === 'Stopped'); } },
    { id: 'ps-06', cat: 'Hệ thống', level: 'Cơ bản', title: 'Khởi động lại dịch vụ Print Spooler', prompt: 'Bật lại dịch vụ Spooler về trạng thái Running.', hint: 'Start-Service -Name Spooler', sample: 'Start-Service -Name Spooler', verify: (st) => { const s = st.services.find(x => x.name === 'Spooler'); return !!(s && s.status === 'Running'); } },
    { id: 'ps-07', cat: 'Hệ thống', level: 'Cơ bản', title: 'Xem danh sách tiến trình và sắp xếp theo RAM giảm dần', prompt: 'Dùng Get-Process kết hợp Sort-Object theo WorkingSet_MB giảm dần.', hint: 'Get-Process | Sort-Object WorkingSet_MB -Descending', sample: 'Get-Process | Sort-Object WorkingSet_MB -Descending', verify: (st, res, cmd) => res.ok && /sort-object/i.test(cmd) && Array.isArray(res.data) && res.data.length >= 2 && res.data[0].WorkingSet_MB >= res.data[1].WorkingSet_MB },
    { id: 'ps-08', cat: 'Mạng', level: 'Cơ bản', title: 'Xem tất cả địa chỉ IPv4 của hệ thống máy chủ', prompt: 'Dùng Get-NetIPAddress chỉ lọc họ địa chỉ IPv4.', hint: 'Get-NetIPAddress -AddressFamily IPv4', sample: 'Get-NetIPAddress -AddressFamily IPv4', verify: (st, res) => res.ok && Array.isArray(res.data) && res.data.length >= 5 && res.data.every(r => r.AddressFamily === 'IPv4') },
    { id: 'ps-09', cat: 'Mạng', level: 'Cơ bản', title: 'Xem cấu hình mạng tổng hợp (IP, Gateway, DNS)', prompt: 'Chạy cmdlet hiển thị đồng thời IP, Default Gateway và DNS Server.', hint: 'Get-NetIPConfiguration', sample: 'Get-NetIPConfiguration', verify: (st, res, cmd) => res.ok && /get-netipconfiguration/i.test(cmd) },
    { id: 'ps-10', cat: 'Roles', level: 'Cơ bản', title: 'Kiểm tra danh sách Roles & Features trên Windows Server', prompt: 'Liệt kê toàn bộ vai trò và tính năng hệ thống.', hint: 'Get-WindowsFeature', sample: 'Get-WindowsFeature', verify: (st, res, cmd) => res.ok && /get-windowsfeature/i.test(cmd) && Array.isArray(res.data) && res.data.length >= 10 },
    { id: 'ps-11', cat: 'Roles', level: 'Trung bình', title: 'Cài đặt tính năng Failover Clustering', prompt: 'Sử dụng Install-WindowsFeature để cài đặt Failover-Clustering.', hint: 'Install-WindowsFeature -Name Failover-Clustering -IncludeManagementTools', sample: 'Install-WindowsFeature -Name Failover-Clustering -IncludeManagementTools', verify: (st) => { const f = st.features.find(x => x.name === 'Failover-Clustering'); return !!(f && f.installed); } },
    { id: 'ps-12', cat: 'Roles', level: 'Trung bình', title: 'Cài đặt vai trò Remote Access (VPN)', prompt: 'Cài đặt vai trò RemoteAccess bằng PowerShell.', hint: 'Install-WindowsFeature -Name RemoteAccess', sample: 'Install-WindowsFeature -Name RemoteAccess', verify: (st) => { const f = st.features.find(x => x.name === 'RemoteAccess'); return !!(f && f.installed); } },
    { id: 'ps-13', cat: 'Active Directory', level: 'Cơ bản', title: 'Liệt kê toàn bộ tài khoản người dùng AD', prompt: 'Truy vấn tất cả tài khoản người dùng trong miền school.example.', hint: 'Get-ADUser -Filter *', sample: 'Get-ADUser -Filter *', verify: (st, res, cmd) => res.ok && /get-aduser/i.test(cmd) && Array.isArray(res.data) && res.data.length >= 7 },
    { id: 'ps-14', cat: 'Active Directory', level: 'Cơ bản', title: 'Tạo đơn vị tổ chức OU mới tên PhongMay04', prompt: 'Tạo OU "PhongMay04" trong Active Directory bằng PowerShell.', hint: 'New-ADOrganizationalUnit -Name "PhongMay04"', sample: 'New-ADOrganizationalUnit -Name "PhongMay04"', verify: (st) => st.ad.ous.some(o => o.name.toLowerCase() === 'phongmay04') },
    { id: 'ps-15', cat: 'Active Directory', level: 'Trung bình', title: 'Tạo tài khoản giáo viên mới gv.tuấn (gv.tuan)', prompt: 'Tạo user AD với SamAccountName là "gv.tuan" trong OU GiaoVien và đặt Enabled = $true.', hint: 'New-ADUser -Name "Nguyen Minh Tuan" -SamAccountName "gv.tuan" -Path "OU=GiaoVien,DC=school,DC=example" -Enabled $true', sample: 'New-ADUser -Name "Nguyen Minh Tuan" -SamAccountName "gv.tuan" -Path "OU=GiaoVien,DC=school,DC=example" -Enabled $true', verify: (st) => st.ad.users.some(u => u.samAccountName.toLowerCase() === 'gv.tuan' && u.enabled) },
    { id: 'ps-16', cat: 'Active Directory', level: 'Trung bình', title: 'Tạo nhóm bảo mật GG_CLB_TinHoc', prompt: 'Tạo nhóm Security phạm vi Global tên "GG_CLB_TinHoc".', hint: 'New-ADGroup -Name "GG_CLB_TinHoc" -GroupScope Global -GroupCategory Security', sample: 'New-ADGroup -Name "GG_CLB_TinHoc" -GroupScope Global -GroupCategory Security', verify: (st) => st.ad.groups.some(g => g.name.toLowerCase() === 'gg_clb_tinhoc') },
    { id: 'ps-17', cat: 'Active Directory', level: 'Trung bình', title: 'Thêm hs.an01 vào nhóm GG_CLB_TinHoc', prompt: 'Thêm tài khoản hs.an01 làm thành viên của nhóm GG_CLB_TinHoc (hoặc GG_HocSinh nếu chưa tạo).', hint: 'Add-ADGroupMember -Identity "GG_CLB_TinHoc" -Members "hs.an01"', sample: 'Add-ADGroupMember -Identity "GG_CLB_TinHoc" -Members "hs.an01"', verify: (st) => { const u = st.ad.users.find(x => x.samAccountName === 'hs.an01'); return !!(u && u.groups.some(g => g.toLowerCase() === 'gg_clb_tinhoc')); } },
    { id: 'ps-18', cat: 'Active Directory', level: 'Cơ bản', title: 'Đếm số lượng OU hiện có bằng Pipeline Measure-Object', prompt: 'Dùng Get-ADOrganizationalUnit kết hợp Measure-Object để đếm tổng số OU.', hint: 'Get-ADOrganizationalUnit -Filter * | Measure-Object', sample: 'Get-ADOrganizationalUnit -Filter * | Measure-Object', verify: (st, res, cmd) => res.ok && /measure-object|measure/i.test(cmd) && Array.isArray(res.data) && res.data[0].Count >= 7 },
    { id: 'ps-19', cat: 'DNS', level: 'Cơ bản', title: 'Xem toàn bộ bản ghi DNS trong vùng school.example', prompt: 'Liệt kê các bản ghi tài nguyên DNS của zone school.example.', hint: 'Get-DnsServerResourceRecord -ZoneName school.example', sample: 'Get-DnsServerResourceRecord -ZoneName school.example', verify: (st, res, cmd) => res.ok && /get-dnsserverresourcerecord/i.test(cmd) && Array.isArray(res.data) && res.data.length >= 8 },
    { id: 'ps-20', cat: 'DNS', level: 'Trung bình', title: 'Thêm bản ghi DNS A cho máy chủ thư viện lib01.school.example', prompt: 'Tạo bản ghi A tên "lib01" trong zone school.example trỏ về IP 192.168.10.30.', hint: 'Add-DnsServerResourceRecordA -Name lib01 -ZoneName school.example -IPv4Address 192.168.10.30', sample: 'Add-DnsServerResourceRecordA -Name lib01 -ZoneName school.example -IPv4Address 192.168.10.30', verify: (st) => { const z = st.dns.zones.find(x => x.name === 'school.example'); return !!(z && z.records.some(r => r.name.toLowerCase() === 'lib01' && r.data === '192.168.10.30')); } },
    { id: 'ps-21', cat: 'DHCP', level: 'Cơ bản', title: 'Kiểm tra danh sách các DHCPv4 Scopes', prompt: 'Liệt kê toàn bộ Scope IPv4 đang cấu hình trên DHCP01.', hint: 'Get-DhcpServerv4Scope', sample: 'Get-DhcpServerv4Scope', verify: (st, res, cmd) => res.ok && /get-dhcpserverv4scope/i.test(cmd) && Array.isArray(res.data) && res.data.length >= 3 },
    { id: 'ps-22', cat: 'Hyper-V', level: 'Cơ bản', title: 'Xem danh sách máy ảo Hyper-V trên HV01', prompt: 'Chạy cmdlet liệt kê tất cả máy ảo Hyper-V.', hint: 'Get-VM', sample: 'Get-VM', verify: (st, res, cmd) => res.ok && /get-vm/i.test(cmd) && Array.isArray(res.data) && res.data.length >= 3 },
    { id: 'ps-23', cat: 'Hyper-V', level: 'Trung bình', title: 'Tạo máy ảo mới VM-BackupTest (Gen 2, 4 GB RAM)', prompt: 'Tạo máy ảo Hyper-V tên "VM-BackupTest" với Generation 2 và 4 GB RAM.', hint: 'New-VM -Name "VM-BackupTest" -Generation 2 -RamGB 4 -SwitchName vSwitch-External', sample: 'New-VM -Name "VM-BackupTest" -Generation 2 -RamGB 4 -SwitchName vSwitch-External', verify: (st) => st.hyperv.vms.some(v => v.name.toLowerCase() === 'vm-backuptest') },
    { id: 'ps-24', cat: 'Hyper-V', level: 'Cơ bản', title: 'Khởi động máy ảo VM-Win11Lab', prompt: 'Chuyển máy ảo VM-Win11Lab sang trạng thái Running.', hint: 'Start-VM -Name VM-Win11Lab', sample: 'Start-VM -Name VM-Win11Lab', verify: (st) => { const v = st.hyperv.vms.find(x => x.name === 'VM-Win11Lab'); return !!(v && v.state === 'Running'); } },
    { id: 'ps-25', cat: 'Chẩn đoán', level: 'Cơ bản', title: 'Kiểm tra cổng HTTPS 443 của WEB01 bằng Test-NetConnection', prompt: 'Kiểm tra kết nối TCP cổng 443 tới web01.school.example.', hint: 'Test-NetConnection -ComputerName web01.school.example -Port 443', sample: 'Test-NetConnection -ComputerName web01.school.example -Port 443', verify: (st, res, cmd) => res.ok && /test-netconnection|tnc/i.test(cmd) && res.data && res.data[0].RemotePort === 443 },
    { id: 'ps-26', cat: 'Nhật ký', level: 'Cơ bản', title: 'Đọc nhật ký bảo mật Security trong Event Viewer', prompt: 'Dùng Get-WinEvent để truy xuất sự kiện từ nhật ký Security.', hint: 'Get-WinEvent -LogName Security -MaxEvents 10', sample: 'Get-WinEvent -LogName Security -MaxEvents 10', verify: (st, res, cmd) => res.ok && /get-winevent/i.test(cmd) && Array.isArray(res.data) && res.data.every(r => r.Log === 'Security') },
    { id: 'ps-27', cat: 'Mạng', level: 'Cơ bản', title: 'Xóa bộ nhớ đệm DNS (Flush DNS Cache)', prompt: 'Dùng công cụ dòng lệnh kinh điển để xóa DNS Resolver Cache.', hint: 'ipconfig /flushdns', sample: 'ipconfig /flushdns', verify: (st, res, cmd) => res.ok && /ipconfig\s+\/flushdns/i.test(cmd) && st.dns.cache.length === 0 },
    { id: 'ps-28', cat: 'Bảo mật', level: 'Trung bình', title: 'Tạo luật Firewall cho phép cổng ứng dụng nội bộ TCP 8080', prompt: 'Dùng New-NetFirewallRule mở Inbound TCP cổng 8080 tên "Allow App 8080".', hint: 'New-NetFirewallRule -DisplayName "Allow App 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow', sample: 'New-NetFirewallRule -DisplayName "Allow App 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow', verify: (st) => st.firewall.rules.some(r => Number(r.port) === 8080 && r.action === 'Allow' && r.direction === 'Inbound') },
    { id: 'ps-29', cat: 'GPO', level: 'Cơ bản', title: 'Kiểm tra chính sách nhóm hiệu lực cho OU PhongMay01', prompt: 'Chạy gpresult hiển thị kết quả áp dụng GPO (RSoP) cho PhongMay01.', hint: 'gpresult /r -ou PhongMay01', sample: 'gpresult /r -ou PhongMay01', verify: (st, res, cmd) => res.ok && /gpresult/i.test(cmd) },
    { id: 'ps-30', cat: 'Pipeline', level: 'Nâng cao', title: 'Chọn 2 cột Name và Status của các dịch vụ đang chạy', prompt: 'Kết hợp Get-Service | Where-Object | Select-Object chỉ xuất cột Name, Status.', hint: "Get-Service | Where-Object {$_.Status -eq 'Running'} | Select-Object Name,Status", sample: "Get-Service | Where-Object {$_.Status -eq 'Running'} | Select-Object Name,Status", verify: (st, res, cmd) => res.ok && /select-object|select/i.test(cmd) && Array.isArray(res.data) && res.data.length > 0 && Object.keys(res.data[0]).length === 2 }
  ];

  // Expand cleanly to 100 distinct auto-graded PowerShell exercises across all 25 cmdlets & classic CLI
  const EXTRA_PS_TEMPLATES = [
    ['DNS', 'Cơ bản', 'Lọc riêng bản ghi CNAME trong school.example', 'Get-DnsServerResourceRecord -ZoneName school.example -RRType CNAME', (st, res) => res.ok && Array.isArray(res.data) && res.data.every(r => r.RecordType === 'CNAME')],
    ['DNS', 'Cơ bản', 'Lọc riêng bản ghi A trong school.example', 'Get-DnsServerResourceRecord -ZoneName school.example -RRType A', (st, res) => res.ok && Array.isArray(res.data) && res.data.every(r => r.RecordType === 'A')],
    ['DNS', 'Cơ bản', 'Kiểm tra bản ghi SRV phục vụ Active Directory', 'Get-DnsServerResourceRecord -ZoneName school.example -RRType SRV', (st, res) => res.ok && Array.isArray(res.data) && res.data.some(r => r.RecordType === 'SRV')],
    ['DNS', 'Cơ bản', 'Kiểm tra bản ghi PTR trong Reverse Lookup Zone', 'Get-DnsServerResourceRecord -ZoneName 10.168.192.in-addr.arpa -RRType PTR', (st, res) => res.ok && Array.isArray(res.data) && res.data.some(r => r.RecordType === 'PTR')],
    ['DNS', 'Cơ bản', 'Phân giải tên portal.school.example bằng nslookup', 'nslookup portal.school.example', (st, res, cmd) => res.ok && /nslookup/i.test(cmd) && res.output.includes('192.168.10.14')],
    ['DNS', 'Cơ bản', 'Phân giải tên dc01.school.example bằng nslookup', 'nslookup dc01.school.example', (st, res, cmd) => res.ok && /nslookup/i.test(cmd) && res.output.includes('192.168.10.10')],
    ['Mạng', 'Cơ bản', 'Kiểm tra thông mạch tới DC01 bằng ping', 'ping dc01.school.example', (st, res, cmd) => res.ok && /^ping\s/i.test(cmd) && res.output.includes('192.168.10.10')],
    ['Mạng', 'Cơ bản', 'Dò tuyến đường tới web01.school.example bằng tracert', 'tracert web01.school.example', (st, res, cmd) => res.ok && /^tracert\s/i.test(cmd)],
    ['Mạng', 'Cơ bản', 'Xem địa chỉ IPv6 của các máy chủ', 'Get-NetIPAddress -AddressFamily IPv6', (st, res) => res.ok && Array.isArray(res.data) && res.data.every(r => r.AddressFamily === 'IPv6')],
    ['Mạng', 'Trung bình', 'Kiểm tra cổng SMB 445 của FILE01', 'Test-NetConnection -ComputerName file01.school.example -Port 445', (st, res) => res.ok && res.data && res.data[0].RemotePort === 445],
    ['Mạng', 'Trung bình', 'Kiểm tra cổng DNS 53 của DC01', 'Test-NetConnection -ComputerName dc01.school.example -Port 53', (st, res) => res.ok && res.data && res.data[0].RemotePort === 53],
    ['Mạng', 'Trung bình', 'Kiểm tra cổng WinRM 5985 của DC01', 'Test-NetConnection -ComputerName dc01.school.example -Port 5985', (st, res) => res.ok && res.data && res.data[0].RemotePort === 5985],
    ['Mạng', 'Trung bình', 'Kiểm tra cổng HTTP 80 của WEB01', 'Test-NetConnection -ComputerName web01.school.example -Port 80', (st, res) => res.ok && res.data && res.data[0].RemotePort === 80],
    ['Mạng', 'Cơ bản', 'Kiểm tra cấu hình IP cục bộ bằng ipconfig /all', 'ipconfig /all', (st, res, cmd) => res.ok && /ipconfig/i.test(cmd)],
    ['Active Directory', 'Cơ bản', 'Liệt kê toàn bộ nhóm bảo mật & phân phối trong AD', 'Get-ADGroup -Filter *', (st, res, cmd) => res.ok && /get-adgroup/i.test(cmd) && res.data.length >= 6],
    ['Active Directory', 'Cơ bản', 'Lọc riêng các nhóm Security bằng Pipeline', "Get-ADGroup -Filter * | Where-Object {$_.GroupCategory -eq 'Security'}", (st, res, cmd) => res.ok && /where-object/i.test(cmd) && res.data.every(g => g.GroupCategory === 'Security')],
    ['Active Directory', 'Cơ bản', 'Lọc người dùng thuộc OU GiaoVien', "Get-ADUser -Filter * | Where-Object {$_.OU -eq 'GiaoVien'}", (st, res) => res.ok && Array.isArray(res.data) && res.data.every(u => u.OU === 'GiaoVien')],
    ['Active Directory', 'Cơ bản', 'Lọc người dùng thuộc OU HocSinh', "Get-ADUser -Filter * | Where-Object {$_.OU -eq 'HocSinh'}", (st, res) => res.ok && Array.isArray(res.data) && res.data.every(u => u.OU === 'HocSinh')],
    ['Active Directory', 'Trung bình', 'Đổi chức danh tài khoản gv.minh thành Tổ trưởng Tin học', 'Set-ADUser -Identity gv.minh -Title "To truong Tin hoc"', (st) => { const u = st.ad.users.find(x => x.samAccountName === 'gv.minh'); return !!(u && /to truong/i.test(u.title)); }],
    ['Active Directory', 'Cơ bản', 'Đếm tổng số tài khoản người dùng AD', 'Get-ADUser -Filter * | Measure-Object', (st, res, cmd) => res.ok && /measure-object/i.test(cmd)],
    ['Hyper-V', 'Cơ bản', 'Lọc các máy ảo Hyper-V đang chạy (Running)', "Get-VM | Where-Object {$_.State -eq 'Running'}", (st, res) => res.ok && Array.isArray(res.data) && res.data.every(v => v.State === 'Running')],
    ['Hyper-V', 'Cơ bản', 'Tắt máy ảo VM-LinuxDNS', 'Stop-VM -Name VM-LinuxDNS', (st) => { const v = st.hyperv.vms.find(x => x.name === 'VM-LinuxDNS'); return !!(v && v.state === 'Off'); }],
    ['Hyper-V', 'Cơ bản', 'Khởi động lại máy ảo VM-LinuxDNS', 'Start-VM -Name VM-LinuxDNS', (st) => { const v = st.hyperv.vms.find(x => x.name === 'VM-LinuxDNS'); return !!(v && v.state === 'Running'); }],
    ['DHCP', 'Cơ bản', 'Xem chi tiết riêng DHCP Scope 192.168.20.0', 'Get-DhcpServerv4Scope -ScopeId 192.168.20.0', (st, res) => res.ok && res.data && res.data.length === 1 && res.data[0].ScopeId === '192.168.20.0'],
    ['DHCP', 'Cơ bản', 'Xem chi tiết riêng DHCP Scope 192.168.30.0', 'Get-DhcpServerv4Scope -ScopeId 192.168.30.0', (st, res) => res.ok && res.data && res.data.length === 1 && res.data[0].ScopeId === '192.168.30.0'],
    ['Hệ thống', 'Cơ bản', 'Xem các Roles đã cài đặt bằng Pipeline', "Get-WindowsFeature | Where-Object {$_.InstallState -like '*Installed*'}", (st, res) => res.ok && Array.isArray(res.data) && res.data.every(r => r.InstallState.includes('Installed'))],
    ['Hệ thống', 'Cơ bản', 'Lấy top 3 tiến trình tốn CPU nhất', 'Get-Process | Sort-Object CPU_Pct -Descending | Select-Object -First 3', (st, res) => res.ok && Array.isArray(res.data) && res.data.length === 3],
    ['Nhật ký', 'Cơ bản', 'Đọc 5 sự kiện mới nhất trong nhật ký System', 'Get-WinEvent -LogName System -MaxEvents 5', (st, res) => res.ok && Array.isArray(res.data) && res.data.every(e => e.Log === 'System')],
    ['Nhật ký', 'Cơ bản', 'Đọc nhật ký Application trên máy chủ', 'Get-WinEvent -LogName Application -MaxEvents 5', (st, res) => res.ok && Array.isArray(res.data) && res.data.every(e => e.Log === 'Application')],
    ['GPO', 'Cơ bản', 'Ép cập nhật chính sách Group Policy ngay lập tức', 'gpupdate /force', (st, res, cmd) => res.ok && /gpupdate/i.test(cmd)],
    ['Hệ thống', 'Cơ bản', 'Xem hướng dẫn tiếng Việt của lệnh New-ADUser', 'Get-Help New-ADUser', (st, res, cmd) => res.ok && /get-help/i.test(cmd)],
    ['Hệ thống', 'Cơ bản', 'Xem tên máy chủ hiện tại và tài khoản quản trị đang chạy', 'whoami', (st, res, cmd) => res.ok && /whoami/i.test(cmd)],
    ['Hệ thống', 'Cơ bản', 'Khởi động lại dịch vụ W3SVC (IIS)', 'Restart-Service -Name W3SVC', (st, res, cmd) => res.ok && /restart-service|start-service/i.test(cmd)],
    ['Bảo mật', 'Trung bình', 'Chặn cổng FTP không mã hóa TCP 21 trên Firewall', 'New-NetFirewallRule -DisplayName "Block FTP 21" -Direction Inbound -Protocol TCP -LocalPort 21 -Action Block', (st) => st.firewall.rules.some(r => Number(r.port) === 21 && r.action === 'Block')],
    ['Pipeline', 'Nâng cao', 'Xuất danh sách máy chủ ở dạng Format-List', 'Get-NetIPConfiguration | Format-List', (st, res, cmd) => res.ok && /format-list|fl/i.test(cmd)]
  ];

  const WS_PS_EXERCISES = PS_CORE_EXERCISES.slice();
  for (let i = 0; WS_PS_EXERCISES.length < 100; i++) {
    const t = EXTRA_PS_TEMPLATES[i % EXTRA_PS_TEMPLATES.length];
    const num = WS_PS_EXERCISES.length + 1;
    const cycle = Math.floor(i / EXTRA_PS_TEMPLATES.length);
    const id = 'ps-' + String(num).padStart(3, '0');
    if (cycle === 0) {
      WS_PS_EXERCISES.push({
        id, cat: t[0], level: t[1], title: t[2],
        prompt: `Thực thi lệnh PowerShell để ${t[2].toLowerCase()} trong môi trường school.example.`,
        hint: t[3], sample: t[3], verify: t[4]
      });
    } else {
      // Distinct scenario-specific tasks for exercises 66..100 (create unique AD users, OUs, DNS records, VMs, Firewall rules)
      const nIdx = num - 65;
      const mod = nIdx % 5;
      if (mod === 1) {
        const sam = `hs.lab${nIdx}`;
        WS_PS_EXERCISES.push({
          id, cat: 'Active Directory', level: 'Trung bình', title: `Tạo tài khoản thực hành ${sam}`,
          prompt: `Tạo tài khoản AD mới với -SamAccountName "${sam}" trong OU HocSinh.`,
          hint: `New-ADUser -Name "Hoc Sinh Lab ${nIdx}" -SamAccountName "${sam}" -Path "OU=HocSinh,DC=school,DC=example" -Enabled $true`,
          sample: `New-ADUser -Name "Hoc Sinh Lab ${nIdx}" -SamAccountName "${sam}" -Path "OU=HocSinh,DC=school,DC=example" -Enabled $true`,
          verify: (st) => st.ad.users.some(u => u.samAccountName.toLowerCase() === sam)
        });
      } else if (mod === 2) {
        const host = `srvlab${nIdx}`;
        const ip = `192.168.10.${100 + nIdx}`;
        WS_PS_EXERCISES.push({
          id, cat: 'DNS', level: 'Trung bình', title: `Tạo bản ghi DNS A cho ${host}.school.example`,
          prompt: `Thêm bản ghi A tên "${host}" trỏ về IP ${ip} trong vùng school.example.`,
          hint: `Add-DnsServerResourceRecordA -Name ${host} -ZoneName school.example -IPv4Address ${ip}`,
          sample: `Add-DnsServerResourceRecordA -Name ${host} -ZoneName school.example -IPv4Address ${ip}`,
          verify: (st) => { const z = st.dns.zones.find(x => x.name === 'school.example'); return !!(z && z.records.some(r => r.name.toLowerCase() === host && r.data === ip)); }
        });
      } else if (mod === 3) {
        const vm = `VM-Node${nIdx}`;
        WS_PS_EXERCISES.push({
          id, cat: 'Hyper-V', level: 'Trung bình', title: `Tạo máy ảo Hyper-V ${vm}`,
          prompt: `Tạo máy ảo mới tên "${vm}" Generation 2, 2 GB RAM gắn vào vSwitch-Internal.`,
          hint: `New-VM -Name "${vm}" -Generation 2 -RamGB 2 -SwitchName vSwitch-Internal`,
          sample: `New-VM -Name "${vm}" -Generation 2 -RamGB 2 -SwitchName vSwitch-Internal`,
          verify: (st) => st.hyperv.vms.some(v => v.name.toLowerCase() === vm.toLowerCase())
        });
      } else if (mod === 4) {
        const grp = `GG_NhomLab${nIdx}`;
        WS_PS_EXERCISES.push({
          id, cat: 'Active Directory', level: 'Trung bình', title: `Tạo nhóm bảo mật ${grp}`,
          prompt: `Tạo nhóm Security phạm vi Global tên "${grp}".`,
          hint: `New-ADGroup -Name "${grp}" -GroupScope Global -GroupCategory Security`,
          sample: `New-ADGroup -Name "${grp}" -GroupScope Global -GroupCategory Security`,
          verify: (st) => st.ad.groups.some(g => g.name.toLowerCase() === grp.toLowerCase())
        });
      } else {
        const port = 9000 + nIdx;
        WS_PS_EXERCISES.push({
          id, cat: 'Bảo mật', level: 'Nâng cao', title: `Mở luật Firewall Inbound TCP cổng ${port}`,
          prompt: `Tạo luật tường lửa cho phép Inbound TCP cổng ${port} tên "Allow-Service-${port}".`,
          hint: `New-NetFirewallRule -DisplayName "Allow-Service-${port}" -Direction Inbound -Protocol TCP -LocalPort ${port} -Action Allow`,
          sample: `New-NetFirewallRule -DisplayName "Allow-Service-${port}" -Direction Inbound -Protocol TCP -LocalPort ${port} -Action Allow`,
          verify: (st) => st.firewall.rules.some(r => Number(r.port) === port && r.action === 'Allow')
        });
      }
    }
  }

  // ---- 3. 240 STRUCTURED PRACTICE EXERCISES (3 per lesson × 80 lessons) ----
  function build240PracticeExercises() {
    const chapters = [
      ...(global.WS_CHAPTERS_P1 || []),
      ...(global.WS_CHAPTERS_P2 || []),
      ...(global.WS_CHAPTERS_P3 || []),
      ...(global.WS_CHAPTERS_P4 || [])
    ];
    const list = [];
    if (chapters.length > 0) {
      for (const ch of chapters) {
        for (const les of ch.lessons) {
          const base = (les.practiceBasic && les.practiceBasic.task) || (typeof les.practiceBasic === 'string' ? les.practiceBasic : '') || `Thực hành cấu hình cơ bản nội dung ${les.title} trong Windows Server Lab.`;
          const adv = (les.practiceAdvanced && les.practiceAdvanced.task) || (typeof les.practiceAdvanced === 'string' ? les.practiceAdvanced : '') || `Triển khai kịch bản nâng cao ${les.title} kết hợp kiểm chứng PowerShell.`;
          const psCmd = (les.powershell && les.powershell.cmd) || 'Get-Service';
          const mod = les.labModule || 'dashboard';
          list.push(
            { id: `ex-${les.id}-1`, lessonId: les.id, chapterId: ch.id, level: 'Cơ bản', module: mod, title: `[Cơ bản] ${les.title}`, task: base, criteria: 'Kiểm tra cấu hình hiển thị chính xác trong Windows Server Lab và không phát sinh lỗi Event Log.' },
            { id: `ex-${les.id}-2`, lessonId: les.id, chapterId: ch.id, level: 'Vận dụng', module: mod, title: `[Vận dụng] ${les.title} — PowerShell & Kiểm chứng`, task: `Áp dụng kiến thức "${les.title}" trên mô hình school.example, chạy lệnh kiểm chứng trong PowerShell Lab (${psCmd}) và đối chiếu kết quả thực tế.`, criteria: 'Trạng thái GUI và đầu ra PowerShell đồng bộ 100%.' },
            { id: `ex-${les.id}-3`, lessonId: les.id, chapterId: ch.id, level: 'Nâng cao', module: mod, title: `[Nâng cao] ${les.title} — Bảo mật & Mở rộng`, task: adv, criteria: 'Tuân thủ nguyên tắc đặc quyền tối thiểu (Least Privilege) và vượt qua kiểm tra tình huống lỗi liên quan.' }
          );
        }
      }
    } else {
      // Fallback if loaded standalone before curriculum scripts
      for (let i = 1; i <= 80; i++) {
        list.push(
          { id: `ex-${i}-1`, lessonId: i, chapterId: Math.ceil(i / 4), level: 'Cơ bản', module: 'dashboard', title: `Bài tập thực hành Cơ bản #${i}`, task: `Thực hành cấu hình chuẩn Bài ${i} trên hệ thống mô phỏng school.example.`, criteria: 'Hoàn thành đúng thông số kỹ thuật.' },
          { id: `ex-${i}-2`, lessonId: i, chapterId: Math.ceil(i / 4), level: 'Vận dụng', module: 'powershell', title: `Bài tập thực hành Vận dụng #${i}`, task: `Kiểm chứng cấu hình Bài ${i} bằng PowerShell Lab và đọc nhật ký hệ thống.`, criteria: 'Đầu ra PowerShell khớp trạng thái Lab.' },
          { id: `ex-${i}-3`, lessonId: i, chapterId: Math.ceil(i / 4), level: 'Nâng cao', module: 'troubleshoot', title: `Bài tập thực hành Nâng cao #${i}`, task: `Tối ưu bảo mật và khắc phục sự cố mở rộng cho nội dung Bài ${i}.`, criteria: 'Hệ thống hoạt động ổn định, không có cảnh báo bảo mật.' }
        );
      }
    }
    return list;
  }

  // ---- 4. 14 PROJECTS (10 SYSTEM ADMIN PROJECTS + 4 CAPSTONE PROJECTS) ----
  const WS_PROJECTS = [
    { id: 'prj-01', type: 'Dự án thực hành', level: 'Cơ bản', title: 'Dự án 1: Quy hoạch địa chỉ IPv4 VLSM cho trường học 4 VLAN', modules: ['netcalc', 'topology'], goal: 'Chia mạng 192.168.0.0/22 tối ưu cho VLAN 10 Server, VLAN 20 Phòng máy (120 PC), VLAN 30 Giáo viên (20 PC), VLAN 40 Hành chính (10 PC) không chồng lấn IP.' },
    { id: 'prj-02', type: 'Dự án thực hành', level: 'Cơ bản', title: 'Dự án 2: Cài đặt Windows Server 2025 & Chuẩn hóa Server Core', modules: ['setup', 'server_manager'], goal: 'Hoàn thiện cài đặt Windows Server 2025, gán IP tĩnh, đổi tên máy chủ, múi giờ UTC+7 và kiểm tra tài nguyên.' },
    { id: 'prj-03', type: 'Dự án thực hành', level: 'Trung bình', title: 'Dự án 3: Xây dựng Active Directory miền school.example theo mô hình AGDLP', modules: ['ad', 'powershell'], goal: 'Tổ chức đủ 7 OU, tạo tài khoản Giáo viên/Học sinh/Hành chính, gom nhóm Security và gia nhập máy trạm Windows 11.' },
    { id: 'prj-04', type: 'Dự án thực hành', level: 'Trung bình', title: 'Dự án 4: Triển khai DNS nội bộ & Tự động cấp phát DHCP đa VLAN', modules: ['dns', 'dhcp'], goal: 'Cấu hình Forward/Reverse Zone, bản ghi A/CNAME/PTR/SRV, DHCP Scope + Exclusion + Reservation cho máy in mạng.' },
    { id: 'prj-05', type: 'Dự án thực hành', level: 'Trung bình', title: 'Dự án 5: File Server phân quyền Share ∩ NTFS & Hạn mức Disk Quota', modules: ['fileserver', 'storage'], goal: 'Thiết lập 3 thư mục chia sẻ với Access-Based Enumeration (ABE), quyền phân cấp rõ ràng và Disk Quota ngăn đầy ổ đĩa.' },
    { id: 'prj-06', type: 'Dự án thực hành', level: 'Trung bình', title: 'Dự án 6: Quản lý tập trung phòng máy tính bằng Group Policy (GPO)', modules: ['gpo', 'ad'], goal: 'Áp GPO khóa USB, ẩn Control Panel, ánh xạ ổ mạng Z:\\ cho PhongMay01–03 và kiểm chứng bằng gpresult.' },
    { id: 'prj-07', type: 'Dự án thực hành', level: 'Trung bình', title: 'Dự án 7: Triển khai cổng thông tin trường học trên IIS với HTTPS + SNI', modules: ['iis', 'dns', 'firewall'], goal: 'Chạy đồng thời portal.school.example và elearning.school.example trên cùng IP 192.168.10.14 cổng 443 bằng SNI và chứng chỉ nội bộ.' },
    { id: 'prj-08', type: 'Dự án thực hành', level: 'Nâng cao', title: 'Dự án 8: Tự động hóa tạo hàng loạt tài khoản & kiểm tra sức khỏe bằng PowerShell', modules: ['powershell', 'ad'], goal: 'Viết chuỗi lệnh PowerShell tạo OU, User, Group, kiểm tra dịch vụ và xuất báo cáo trạng thái hệ thống.' },
    { id: 'prj-09', type: 'Dự án thực hành', level: 'Nâng cao', title: 'Dự án 9: Hạ tầng ảo hóa Hyper-V với 3 loại Virtual Switch & Checkpoint', modules: ['hyperv', 'storage'], goal: 'Thiết kế mạng ảo External/Internal/Private, tạo VM Generation 2, chụp Checkpoint trước khi nâng cấp và kiểm thử Rollback.' },
    { id: 'prj-10', type: 'Dự án thực hành', level: 'Nâng cao', title: 'Dự án 10: Phòng thủ tường lửa Windows Defender Firewall & Chiến lược Backup 3-2-1', modules: ['firewall', 'backup'], goal: 'Áp dụng Default-Deny Inbound, mở đúng cổng tối thiểu, thiết lập RAID 5 + Backup định kỳ và diễn tập phục hồi tệp.' },
    { id: 'cap-01', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', title: 'Capstone 1: Xây dựng trọn gói Mạng Trường Học Thông Minh (school.example)', modules: ['topology', 'ad', 'dns', 'dhcp', 'fileserver', 'gpo', 'iis', 'backup'], goal: 'Tích hợp 01 DC, 01 DNS, 01 DHCP, 01 File Server, 01 Web Server, 01 Backup Server, 01 Firewall, 3 phòng máy (120 PC mô phỏng), 20 PC giáo viên, 10 PC hành chính (100% dữ liệu giả lập).' },
    { id: 'cap-02', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', title: 'Capstone 2: Hạ tầng mạng Doanh nghiệp vừa và nhỏ (SMB 200 nhân sự)', modules: ['netcalc', 'topology', 'ad', 'fileserver', 'firewall'], goal: 'Thiết kế quy hoạch VLAN phòng ban (Kinh doanh, Kế toán, Kỹ thuật, DMZ), phân quyền AGDLP chặt chẽ và bảo mật truy cập từ xa.' },
    { id: 'cap-03', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', title: 'Capstone 3: Trung tâm dữ liệu Ảo hóa, Lưu trữ RAID & Phục hồi thảm họa (DR)', modules: ['hyperv', 'storage', 'backup', 'powershell'], goal: 'Xây dựng cụm máy ảo Hyper-V, tính toán RAID 5/10, đo lường RPO/RTO và diễn tập phục hồi System State Active Directory.' },
    { id: 'cap-04', type: 'Dự án cuối khóa (Capstone)', level: 'Tổng hợp', title: 'Capstone 4: Diễn tập vận hành NOC & Xử lý 10 sự cố liên hoàn trên toàn mạng', modules: ['troubleshoot', 'powershell', 'firewall', 'dns', 'dhcp'], goal: 'Chẩn đoán và khôi phục liên tiếp các sự cố DNS, DHCP, AD Lockout, Share/NTFS, GPO, IIS 503, Firewall và RAID Degraded bằng quy trình chuẩn.' }
  ];

  global.WS_TROUBLESHOOT_LABS = WS_TROUBLESHOOT_LABS;
  global.WS_PS_EXERCISES = WS_PS_EXERCISES;
  global.getWsPracticeExercises = build240PracticeExercises;
  global.WS_PROJECTS = WS_PROJECTS;
})(typeof window !== 'undefined' ? window : globalThis);
