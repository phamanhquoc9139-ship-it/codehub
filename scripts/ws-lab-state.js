/* ============================================================================
   HỌC VIỆN CODEHUB — WINDOWS SERVER LAB UNIFIED STATE ENGINE (ws-lab-state.js)
   100% Isolated Client-Side Educational Simulation — Zero Real OS / Network Access
   Preset: Smart School Network (school.example) — 100% Synthetic Data
   ============================================================================ */
(function (global) {
  'use strict';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowTimeStr() {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }

  function createSmartSchoolPreset() {
    return {
      meta: {
        presetName: 'Mạng Trường Học Thông Minh (school.example)',
        domain: 'school.example',
        netbios: 'SCHOOL',
        forestLevel: 'Windows Server 2022',
        primaryOs: 'Windows Server 2025 Datacenter',
        createdAt: '2026-04-16T08:00:00Z',
        syntheticNotice: 'Dữ liệu giả lập hoàn toàn (school.example), phục vụ học tập trên CodeHub.'
      },
      setupWizard: {
        edition: 'Windows Server 2025 Datacenter (Desktop Experience)',
        language: 'English (United States) / Giao diện hướng dẫn Tiếng Việt',
        installType: 'Custom: Install Microsoft Server Operating System only',
        installMode: 'Desktop Experience',
        diskPartitioned: true,
        diskSizeGB: 120,
        hostname: 'SRV-NEW01',
        staticIp: '192.168.10.20',
        subnetMask: '255.255.255.0',
        gateway: '192.168.10.1',
        dns: '192.168.10.10',
        timezone: '(UTC+07:00) Bangkok, Hanoi, Jakarta',
        adminPasswordSet: true,
        completed: false
      },
      servers: [
        { name: 'DC01', fqdn: 'dc01.school.example', roleSummary: 'AD DS, DNS (Primary)', ip: '192.168.10.10', mask: '255.255.255.0', cidr: 24, gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, os: 'Windows Server 2025 Datacenter', status: 'Online', cpu: 18, ramPct: 42, diskPct: 36, uptimeHours: 412 },
        { name: 'DNS01', fqdn: 'dns01.school.example', roleSummary: 'DNS Secondary', ip: '192.168.10.11', mask: '255.255.255.0', cidr: 24, gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, os: 'Windows Server 2022 Standard', status: 'Online', cpu: 11, ramPct: 28, diskPct: 24, uptimeHours: 412 },
        { name: 'DHCP01', fqdn: 'dhcp01.school.example', roleSummary: 'DHCP Server', ip: '192.168.10.12', mask: '255.255.255.0', cidr: 24, gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, os: 'Windows Server 2022 Standard', status: 'Online', cpu: 14, ramPct: 31, diskPct: 29, uptimeHours: 398 },
        { name: 'FILE01', fqdn: 'file01.school.example', roleSummary: 'File Server, FSRM', ip: '192.168.10.13', mask: '255.255.255.0', cidr: 24, gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, os: 'Windows Server 2025 Standard', status: 'Online', cpu: 24, ramPct: 48, diskPct: 62, uptimeHours: 380 },
        { name: 'WEB01', fqdn: 'web01.school.example', roleSummary: 'IIS Web Server', ip: '192.168.10.14', mask: '255.255.255.0', cidr: 24, gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, os: 'Windows Server 2022 Standard', status: 'Online', cpu: 22, ramPct: 45, diskPct: 41, uptimeHours: 365 },
        { name: 'BK01', fqdn: 'bk01.school.example', roleSummary: 'Backup Server (WSB)', ip: '192.168.10.15', mask: '255.255.255.0', cidr: 24, gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, os: 'Windows Server 2022 Standard', status: 'Online', cpu: 9, ramPct: 34, diskPct: 58, uptimeHours: 412 },
        { name: 'HV01', fqdn: 'hv01.school.example', roleSummary: 'Hyper-V Host', ip: '192.168.10.16', mask: '255.255.255.0', cidr: 24, gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, os: 'Windows Server 2025 Datacenter', status: 'Online', cpu: 35, ramPct: 56, diskPct: 52, uptimeHours: 310 },
        { name: 'FW01', fqdn: 'fw01.school.example', roleSummary: 'Perimeter Firewall & Gateway', ip: '192.168.10.1', mask: '255.255.255.0', cidr: 24, gateway: '203.0.113.1', dns: '192.168.10.10', vlan: 10, os: 'Firewall Appliance (Sim)', status: 'Online', cpu: 16, ramPct: 29, diskPct: 18, uptimeHours: 720 }
      ],
      fleetSummary: {
        studentLabs: 3,
        studentPcs: 120,
        teacherPcs: 20,
        adminPcs: 10
      },
      workstations: [
        { name: 'PM01-PC01', os: 'Windows 11 Pro 24H2', ip: '192.168.20.21', mask: '255.255.255.0', gateway: '192.168.20.1', dns: '192.168.10.10', vlan: 20, mac: '00:15:5D:20:01:01', ipMode: 'dhcp', domainJoined: true, domain: 'school.example', ou: 'PhongMay01', status: 'Online', loggedInUser: 'hs.an01' },
        { name: 'PM01-PC02', os: 'Windows 11 Pro 24H2', ip: '192.168.20.22', mask: '255.255.255.0', gateway: '192.168.20.1', dns: '192.168.10.10', vlan: 20, mac: '00:15:5D:20:01:02', ipMode: 'dhcp', domainJoined: true, domain: 'school.example', ou: 'PhongMay01', status: 'Online', loggedInUser: 'hs.binh02' },
        { name: 'PM02-PC01', os: 'Windows 11 Pro 24H2', ip: '192.168.20.61', mask: '255.255.255.0', gateway: '192.168.20.1', dns: '192.168.10.10', vlan: 20, mac: '00:15:5D:20:02:01', ipMode: 'dhcp', domainJoined: true, domain: 'school.example', ou: 'PhongMay02', status: 'Online', loggedInUser: '' },
        { name: 'PM03-PC01', os: 'Windows 11 Pro 24H2', ip: '192.168.20.101', mask: '255.255.255.0', gateway: '192.168.20.1', dns: '192.168.10.10', vlan: 20, mac: '00:15:5D:20:03:01', ipMode: 'dhcp', domainJoined: true, domain: 'school.example', ou: 'PhongMay03', status: 'Online', loggedInUser: '' },
        { name: 'GV-PC01', os: 'Windows 11 Pro 24H2', ip: '192.168.30.21', mask: '255.255.255.0', gateway: '192.168.30.1', dns: '192.168.10.10', vlan: 30, mac: '00:15:5D:30:00:01', ipMode: 'dhcp', domainJoined: true, domain: 'school.example', ou: 'GiaoVien', status: 'Online', loggedInUser: 'gv.minh' },
        { name: 'HC-PC01', os: 'Windows 11 Pro 24H2', ip: '192.168.40.21', mask: '255.255.255.0', gateway: '192.168.40.1', dns: '192.168.10.10', vlan: 40, mac: '00:15:5D:40:00:01', ipMode: 'static', domainJoined: true, domain: 'school.example', ou: 'HanhChinh', status: 'Online', loggedInUser: 'hc.ketoan' },
        { name: 'WIN11-NEW01', os: 'Windows 11 Pro 24H2', ip: '192.168.20.25', mask: '255.255.255.0', gateway: '192.168.20.1', dns: '192.168.10.10', vlan: 20, mac: '00:15:5D:20:99:01', ipMode: 'dhcp', domainJoined: false, domain: 'WORKGROUP', ou: '', status: 'Online', loggedInUser: 'LocalAdmin' }
      ],
      features: [
        { name: 'AD-Domain-Services', displayName: 'Active Directory Domain Services', installed: true },
        { name: 'DNS', displayName: 'DNS Server', installed: true },
        { name: 'DHCP', displayName: 'DHCP Server', installed: true },
        { name: 'FS-FileServer', displayName: 'File Server', installed: true },
        { name: 'FS-Resource-Manager', displayName: 'File Server Resource Manager (FSRM)', installed: true },
        { name: 'Web-Server', displayName: 'Web Server (IIS)', installed: true },
        { name: 'Hyper-V', displayName: 'Hyper-V', installed: true },
        { name: 'Windows-Server-Backup', displayName: 'Windows Server Backup', installed: true },
        { name: 'GPMC', displayName: 'Group Policy Management', installed: true },
        { name: 'RSAT-AD-Tools', displayName: 'AD DS and AD LDS Tools', installed: true },
        { name: 'Failover-Clustering', displayName: 'Failover Clustering', installed: false },
        { name: 'RemoteAccess', displayName: 'Remote Access (VPN / Routing)', installed: false }
      ],
      services: [
        { name: 'NTDS', displayName: 'Active Directory Domain Services', status: 'Running', startType: 'Automatic', server: 'DC01' },
        { name: 'DNS', displayName: 'DNS Server', status: 'Running', startType: 'Automatic', server: 'DC01' },
        { name: 'DHCPServer', displayName: 'DHCP Server', status: 'Running', startType: 'Automatic', server: 'DHCP01' },
        { name: 'LanmanServer', displayName: 'Server (SMB File Sharing)', status: 'Running', startType: 'Automatic', server: 'FILE01' },
        { name: 'W3SVC', displayName: 'World Wide Web Publishing Service (IIS)', status: 'Running', startType: 'Automatic', server: 'WEB01' },
        { name: 'WAS', displayName: 'Windows Process Activation Service', status: 'Running', startType: 'Automatic', server: 'WEB01' },
        { name: 'vmms', displayName: 'Hyper-V Virtual Machine Management', status: 'Running', startType: 'Automatic', server: 'HV01' },
        { name: 'WinRM', displayName: 'Windows Remote Management (WS-Management)', status: 'Running', startType: 'Automatic', server: 'DC01' },
        { name: 'MpsSvc', displayName: 'Windows Defender Firewall', status: 'Running', startType: 'Automatic', server: 'DC01' },
        { name: 'Spooler', displayName: 'Print Spooler', status: 'Running', startType: 'Automatic', server: 'FILE01' },
        { name: 'W32Time', displayName: 'Windows Time', status: 'Running', startType: 'Automatic', server: 'DC01' },
        { name: 'wbengine', displayName: 'Block Level Backup Engine Service', status: 'Running', startType: 'Manual', server: 'BK01' }
      ],
      processes: [
        { id: 4, name: 'System', cpu: 1.2, workingSetMB: 18 },
        { id: 620, name: 'lsass', cpu: 3.4, workingSetMB: 142 },
        { id: 884, name: 'dns', cpu: 2.1, workingSetMB: 96 },
        { id: 1024, name: 'svchost', cpu: 1.8, workingSetMB: 112 },
        { id: 1440, name: 'w3wp', cpu: 4.6, workingSetMB: 215 },
        { id: 1712, name: 'vmms', cpu: 2.9, workingSetMB: 164 },
        { id: 2108, name: 'powershell', cpu: 0.5, workingSetMB: 78 }
      ],
      ad: {
        domain: 'school.example',
        netbios: 'SCHOOL',
        replicationHealthy: true,
        fsmo: {
          schemaMaster: 'DC01.school.example',
          domainNamingMaster: 'DC01.school.example',
          pdcEmulator: 'DC01.school.example',
          ridMaster: 'DC01.school.example',
          infrastructureMaster: 'DC01.school.example'
        },
        ous: [
          { name: 'BanGiamHieu', dn: 'OU=BanGiamHieu,DC=school,DC=example', description: 'Ban Giám hiệu nhà trường' },
          { name: 'GiaoVien', dn: 'OU=GiaoVien,DC=school,DC=example', description: 'Tài khoản & máy trạm Giáo viên (20 PC)' },
          { name: 'HocSinh', dn: 'OU=HocSinh,DC=school,DC=example', description: 'Tài khoản Học sinh thực hành' },
          { name: 'HanhChinh', dn: 'OU=HanhChinh,DC=school,DC=example', description: 'Phòng Hành chính – Kế toán (10 PC)' },
          { name: 'PhongMay01', dn: 'OU=PhongMay01,DC=school,DC=example', description: 'Phòng máy tính 01 (40 PC)' },
          { name: 'PhongMay02', dn: 'OU=PhongMay02,DC=school,DC=example', description: 'Phòng máy tính 02 (40 PC)' },
          { name: 'PhongMay03', dn: 'OU=PhongMay03,DC=school,DC=example', description: 'Phòng máy tính 03 (40 PC)' }
        ],
        users: [
          { samAccountName: 'Administrator', displayName: 'Domain Administrator', ou: 'BanGiamHieu', enabled: true, lockedOut: false, title: 'System Admin', groups: ['Domain Admins', 'GG_BanGiamHieu'] },
          { samAccountName: 'bgh.hieutruong', displayName: 'Nguyễn Minh Tâm (BGH)', ou: 'BanGiamHieu', enabled: true, lockedOut: false, title: 'Hiệu trưởng (Mẫu)', groups: ['GG_BanGiamHieu'] },
          { samAccountName: 'gv.minh', displayName: 'Trần Quang Minh (GV)', ou: 'GiaoVien', enabled: true, lockedOut: false, title: 'Giáo viên Tin học (Mẫu)', groups: ['GG_GiaoVien', 'DL_TaiLieu_RW'] },
          { samAccountName: 'gv.lan', displayName: 'Lê Thu Lan (GV)', ou: 'GiaoVien', enabled: true, lockedOut: false, title: 'Giáo viên Toán (Mẫu)', groups: ['GG_GiaoVien', 'DL_TaiLieu_RW'] },
          { samAccountName: 'hs.an01', displayName: 'Phạm Gia An (HS)', ou: 'HocSinh', enabled: true, lockedOut: false, title: 'Học sinh Lớp 11A1 (Mẫu)', groups: ['GG_HocSinh', 'DL_TaiLieu_RO'] },
          { samAccountName: 'hs.binh02', displayName: 'Võ Hải Bình (HS)', ou: 'HocSinh', enabled: true, lockedOut: false, title: 'Học sinh Lớp 11A2 (Mẫu)', groups: ['GG_HocSinh', 'DL_TaiLieu_RO'] },
          { samAccountName: 'hc.ketoan', displayName: 'Đỗ Ngọc Hà (HC)', ou: 'HanhChinh', enabled: true, lockedOut: false, title: 'Chuyên viên Hành chính (Mẫu)', groups: ['GG_HanhChinh'] }
        ],
        groups: [
          { name: 'Domain Admins', category: 'Security', scope: 'Global', description: 'Quản trị toàn quyền miền school.example' },
          { name: 'GG_BanGiamHieu', category: 'Security', scope: 'Global', description: 'Nhóm Ban Giám hiệu' },
          { name: 'GG_GiaoVien', category: 'Security', scope: 'Global', description: 'Nhóm Giáo viên' },
          { name: 'GG_HocSinh', category: 'Security', scope: 'Global', description: 'Nhóm Học sinh' },
          { name: 'GG_HanhChinh', category: 'Security', scope: 'Global', description: 'Nhóm Hành chính' },
          { name: 'DL_TaiLieu_RW', category: 'Security', scope: 'DomainLocal', description: 'Quyền Đọc/Ghi thư mục Tài liệu' },
          { name: 'DL_TaiLieu_RO', category: 'Security', scope: 'DomainLocal', description: 'Quyền Chỉ đọc thư mục Tài liệu' },
          { name: 'DG_ThongBaoToanTruong', category: 'Distribution', scope: 'Universal', description: 'Nhóm phân phối email nội bộ' }
        ]
      },
      dns: {
        forwarders: ['1.1.1.1', '8.8.8.8'],
        zones: [
          {
            name: 'school.example',
            type: 'Forward',
            adIntegrated: true,
            records: [
              { id: 'r1', name: 'dc01', type: 'A', data: '192.168.10.10', ttl: 3600 },
              { id: 'r2', name: 'dns01', type: 'A', data: '192.168.10.11', ttl: 3600 },
              { id: 'r3', name: 'dhcp01', type: 'A', data: '192.168.10.12', ttl: 3600 },
              { id: 'r4', name: 'file01', type: 'A', data: '192.168.10.13', ttl: 3600 },
              { id: 'r5', name: 'web01', type: 'A', data: '192.168.10.14', ttl: 3600 },
              { id: 'r6', name: 'bk01', type: 'A', data: '192.168.10.15', ttl: 3600 },
              { id: 'r7', name: 'hv01', type: 'A', data: '192.168.10.16', ttl: 3600 },
              { id: 'r8', name: 'portal', type: 'CNAME', data: 'web01.school.example', ttl: 3600 },
              { id: 'r9', name: 'elearning', type: 'CNAME', data: 'web01.school.example', ttl: 3600 },
              { id: 'r10', name: 'dc01', type: 'AAAA', data: 'fd00:10::10', ttl: 3600 },
              { id: 'r11', name: '@', type: 'MX', data: '10 mail.school.example', ttl: 3600 },
              { id: 'r12', name: '_ldap._tcp.dc._msdcs', type: 'SRV', data: '0 100 389 dc01.school.example', ttl: 600 }
            ]
          },
          {
            name: '10.168.192.in-addr.arpa',
            type: 'Reverse',
            adIntegrated: true,
            records: [
              { id: 'p1', name: '10', type: 'PTR', data: 'dc01.school.example', ttl: 3600 },
              { id: 'p2', name: '13', type: 'PTR', data: 'file01.school.example', ttl: 3600 },
              { id: 'p3', name: '14', type: 'PTR', data: 'web01.school.example', ttl: 3600 }
            ]
          }
        ],
        cache: [
          { fqdn: 'dc01.school.example', type: 'A', data: '192.168.10.10', ttlRemaining: 3200 },
          { fqdn: 'portal.school.example', type: 'A', data: '192.168.10.14', ttlRemaining: 2800 }
        ]
      },
      dhcp: {
        authorized: true,
        scopes: [
          {
            id: '192.168.20.0',
            name: 'Scope_PhongMay_HocSinh',
            startIp: '192.168.20.10',
            endIp: '192.168.20.200',
            mask: '255.255.255.0',
            gateway: '192.168.20.1',
            dns: '192.168.10.10',
            domainName: 'school.example',
            leaseHours: 8,
            state: 'Active',
            exclusions: [{ start: '192.168.20.10', end: '192.168.20.20' }]
          },
          {
            id: '192.168.30.0',
            name: 'Scope_GiaoVien',
            startIp: '192.168.30.20',
            endIp: '192.168.30.100',
            mask: '255.255.255.0',
            gateway: '192.168.30.1',
            dns: '192.168.10.10',
            domainName: 'school.example',
            leaseHours: 24,
            state: 'Active',
            exclusions: []
          },
          {
            id: '192.168.40.0',
            name: 'Scope_HanhChinh',
            startIp: '192.168.40.20',
            endIp: '192.168.40.60',
            mask: '255.255.255.0',
            gateway: '192.168.40.1',
            dns: '192.168.10.10',
            domainName: 'school.example',
            leaseHours: 24,
            state: 'Active',
            exclusions: []
          }
        ],
        reservations: [
          { scopeId: '192.168.30.0', ip: '192.168.30.21', mac: '00:15:5D:30:00:01', name: 'GV-PC01' },
          { scopeId: '192.168.40.0', ip: '192.168.40.25', mac: '00:15:5D:40:00:99', name: 'PRINTER-HC01' }
        ],
        leases: [
          { scopeId: '192.168.20.0', ip: '192.168.20.21', mac: '00:15:5D:20:01:01', clientName: 'PM01-PC01', expires: '8h' },
          { scopeId: '192.168.20.0', ip: '192.168.20.22', mac: '00:15:5D:20:01:02', clientName: 'PM01-PC02', expires: '8h' },
          { scopeId: '192.168.20.0', ip: '192.168.20.61', mac: '00:15:5D:20:02:01', clientName: 'PM02-PC01', expires: '8h' },
          { scopeId: '192.168.30.0', ip: '192.168.30.21', mac: '00:15:5D:30:00:01', clientName: 'GV-PC01 (Reservation)', expires: 'Infinite' }
        ]
      },
      fileserver: {
        shares: [
          {
            name: 'TaiLieuGiaoVien',
            path: 'D:\\Shares\\TaiLieuGiaoVien',
            quotaMB: 2048,
            usedMB: 620,
            abeEnabled: true,
            inheritance: false,
            shareAcl: [
              { principal: 'Authenticated Users', access: 'Full', effect: 'Allow' }
            ],
            ntfsAcl: [
              { principal: 'Domain Admins', access: 'Full', effect: 'Allow', inherited: false },
              { principal: 'GG_GiaoVien', access: 'Modify', effect: 'Allow', inherited: false },
              { principal: 'GG_HocSinh', access: 'Read', effect: 'Allow', inherited: false }
            ],
            files: ['GiaoAn_TinHoc11.docx', 'DeCuong_OnTap.pdf', 'Slide_WindowsServer.pptx']
          },
          {
            name: 'BaiTapHocSinh',
            path: 'D:\\Shares\\BaiTapHocSinh',
            quotaMB: 1024,
            usedMB: 410,
            abeEnabled: true,
            inheritance: true,
            shareAcl: [
              { principal: 'Authenticated Users', access: 'Change', effect: 'Allow' }
            ],
            ntfsAcl: [
              { principal: 'Domain Admins', access: 'Full', effect: 'Allow', inherited: true },
              { principal: 'GG_GiaoVien', access: 'Full', effect: 'Allow', inherited: false },
              { principal: 'GG_HocSinh', access: 'Modify', effect: 'Allow', inherited: false }
            ],
            files: ['NopBai_Lab01_An.zip', 'BaoCao_Mang_Binh.pdf']
          },
          {
            name: 'HoSoHanhChinh',
            path: 'D:\\Shares\\HoSoHanhChinh',
            quotaMB: 512,
            usedMB: 185,
            abeEnabled: true,
            inheritance: false,
            shareAcl: [
              { principal: 'GG_HanhChinh', access: 'Full', effect: 'Allow' },
              { principal: 'GG_BanGiamHieu', access: 'Full', effect: 'Allow' },
              { principal: 'Domain Admins', access: 'Full', effect: 'Allow' }
            ],
            ntfsAcl: [
              { principal: 'Domain Admins', access: 'Full', effect: 'Allow', inherited: false },
              { principal: 'GG_BanGiamHieu', access: 'Full', effect: 'Allow', inherited: false },
              { principal: 'GG_HanhChinh', access: 'Modify', effect: 'Allow', inherited: false },
              { principal: 'GG_HocSinh', access: 'Full', effect: 'Deny', inherited: false }
            ],
            files: ['KeHoachNamHoc_Mau.xlsx', 'ThongKeThietBi_Mau.docx']
          }
        ]
      },
      gpo: {
        ouBlockInheritance: {},
        gpos: [
          {
            id: 'gpo-default',
            name: 'Default Domain Policy',
            links: [{ target: 'Domain', order: 1, enforced: false, enabled: true }],
            settings: {
              minPasswordLength: 10,
              lockoutThreshold: 5,
              wallpaper: '',
              blockControlPanel: false,
              blockUsb: false,
              screenLockMinutes: 15,
              mappedDrive: ''
            }
          },
          {
            id: 'gpo-lab-sec',
            name: 'GPO_BaoMatPhongMay',
            links: [
              { target: 'PhongMay01', order: 1, enforced: false, enabled: true },
              { target: 'PhongMay02', order: 1, enforced: false, enabled: true },
              { target: 'PhongMay03', order: 1, enforced: false, enabled: true }
            ],
            settings: {
              minPasswordLength: null,
              lockoutThreshold: null,
              wallpaper: '\\\\FILE01\\Shares\\Wallpaper_School.jpg',
              blockControlPanel: true,
              blockUsb: true,
              screenLockMinutes: 5,
              mappedDrive: 'Z: -> \\\\FILE01\\BaiTapHocSinh'
            }
          },
          {
            id: 'gpo-gv-drive',
            name: 'GPO_GiaoVien_DriveMap',
            links: [{ target: 'GiaoVien', order: 1, enforced: false, enabled: true }],
            settings: {
              minPasswordLength: null,
              lockoutThreshold: null,
              wallpaper: '',
              blockControlPanel: false,
              blockUsb: false,
              screenLockMinutes: 10,
              mappedDrive: 'T: -> \\\\FILE01\\TaiLieuGiaoVien'
            }
          }
        ]
      },
      iis: {
        appPools: [
          { name: 'DefaultAppPool', state: 'Started', clrVersion: 'v4.0' },
          { name: 'SchoolPortalPool', state: 'Started', clrVersion: 'No Managed Code' },
          { name: 'ElearningPool', state: 'Started', clrVersion: 'No Managed Code' }
        ],
        sites: [
          {
            id: 1,
            name: 'Default Web Site',
            physicalPath: 'C:\\inetpub\\wwwroot',
            appPool: 'DefaultAppPool',
            state: 'Started',
            sslCert: '',
            bindings: [{ protocol: 'http', ip: '*', port: 80, hostName: '' }]
          },
          {
            id: 2,
            name: 'Portal.school.example',
            physicalPath: 'D:\\Websites\\SchoolPortal',
            appPool: 'SchoolPortalPool',
            state: 'Started',
            sslCert: 'CN=portal.school.example (Internal CA)',
            bindings: [
              { protocol: 'http', ip: '192.168.10.14', port: 80, hostName: 'portal.school.example' },
              { protocol: 'https', ip: '192.168.10.14', port: 443, hostName: 'portal.school.example', sni: true }
            ]
          },
          {
            id: 3,
            name: 'Elearning.school.example',
            physicalPath: 'D:\\Websites\\Elearning',
            appPool: 'ElearningPool',
            state: 'Started',
            sslCert: 'CN=elearning.school.example (Internal CA)',
            bindings: [
              { protocol: 'https', ip: '192.168.10.14', port: 443, hostName: 'elearning.school.example', sni: true }
            ]
          }
        ]
      },
      hyperv: {
        host: { name: 'HV01', totalCores: 16, totalRamGB: 64, totalStorageGB: 2000 },
        vSwitches: [
          { name: 'vSwitch-External', type: 'External', notes: 'Kết nối ra mạng LAN trường học (NIC vật lý)' },
          { name: 'vSwitch-Internal', type: 'Internal', notes: 'Giao tiếp giữa các VM và Host HV01' },
          { name: 'vSwitch-Private', type: 'Private', notes: 'Mạng cô lập chỉ giữa các VM thực hành' }
        ],
        vms: [
          { name: 'VM-WebTest01', generation: 2, cpu: 2, ramGB: 4, vhdxGB: 60, vSwitch: 'vSwitch-External', state: 'Running', ip: '192.168.10.51', checkpoints: ['Clean-Install-2026'] },
          { name: 'VM-Win11Lab', generation: 2, cpu: 2, ramGB: 4, vhdxGB: 50, vSwitch: 'vSwitch-External', state: 'Off', ip: 'DHCP', checkpoints: ['Before-GPO-Test'] },
          { name: 'VM-LinuxDNS', generation: 2, cpu: 2, ramGB: 2, vhdxGB: 40, vSwitch: 'vSwitch-Internal', state: 'Running', ip: '192.168.100.10', checkpoints: [] }
        ]
      },
      storage: {
        disks: [
          { id: 0, style: 'GPT', sizeGB: 120, status: 'Online', failed: false, partitions: [{ letter: 'C:', label: 'OS_Server', fs: 'NTFS', sizeGB: 120, usedGB: 48 }] },
          { id: 1, style: 'GPT', sizeGB: 500, status: 'Online', failed: false, partitions: [{ letter: 'D:', label: 'Shares_Data', fs: 'NTFS', sizeGB: 500, usedGB: 210 }] },
          { id: 2, style: 'GPT', sizeGB: 500, status: 'Online', failed: false, partitions: [] },
          { id: 3, style: 'GPT', sizeGB: 500, status: 'Online', failed: false, partitions: [] },
          { id: 4, style: 'GPT', sizeGB: 500, status: 'Online', failed: false, partitions: [] }
        ],
        raidConfig: {
          level: 'RAID5',
          diskCount: 4,
          diskSizeGB: 500,
          failedDisks: 0,
          implementation: 'Hardware RAID / Storage Spaces Parity'
        }
      },
      firewall: {
        profiles: { Domain: true, Private: true, Public: true },
        defaultInbound: 'Block',
        defaultOutbound: 'Allow',
        rules: [
          { id: 'fw1', name: 'Allow DNS (UDP/TCP 53)', direction: 'Inbound', protocol: 'UDP', port: 53, srcIp: 'Any', dstIp: '192.168.10.10', action: 'Allow', enabled: true },
          { id: 'fw2', name: 'Allow HTTP (TCP 80)', direction: 'Inbound', protocol: 'TCP', port: 80, srcIp: 'Any', dstIp: '192.168.10.14', action: 'Allow', enabled: true },
          { id: 'fw3', name: 'Allow HTTPS (TCP 443)', direction: 'Inbound', protocol: 'TCP', port: 443, srcIp: 'Any', dstIp: '192.168.10.14', action: 'Allow', enabled: true },
          { id: 'fw4', name: 'Allow SMB File Server (TCP 445)', direction: 'Inbound', protocol: 'TCP', port: 445, srcIp: '192.168.0.0/16', dstIp: '192.168.10.13', action: 'Allow', enabled: true },
          { id: 'fw5', name: 'Allow WinRM (TCP 5985)', direction: 'Inbound', protocol: 'TCP', port: 5985, srcIp: '192.168.10.0/24', dstIp: 'Any', action: 'Allow', enabled: true },
          { id: 'fw6', name: 'Allow RDP Admin Subnet Only (TCP 3389)', direction: 'Inbound', protocol: 'TCP', port: 3389, srcIp: '192.168.10.0/24', dstIp: 'Any', action: 'Allow', enabled: true },
          { id: 'fw7', name: 'Allow ICMPv4 Echo (Ping)', direction: 'Inbound', protocol: 'ICMP', port: 0, srcIp: '192.168.0.0/16', dstIp: 'Any', action: 'Allow', enabled: true },
          { id: 'fw8', name: 'Block Telnet Insecure (TCP 23)', direction: 'Inbound', protocol: 'TCP', port: 23, srcIp: 'Any', dstIp: 'Any', action: 'Block', enabled: true }
        ]
      },
      backup: {
        schedule: 'Hàng ngày 02:00 AM (3-2-1 Strategy)',
        rpoMinutes: 1440,
        rtoMinutes: 45,
        selectedTargets: ['System State (AD DS)', 'D:\\Shares\\TaiLieuGiaoVien', 'D:\\Shares\\HoSoHanhChinh'],
        backups: [
          { id: 'bk-101', type: 'Full', timestamp: '2026-04-15 02:00', sizeGB: 42.5, status: 'Succeeded', targets: ['System State (AD DS)', 'D:\\Shares\\TaiLieuGiaoVien', 'D:\\Shares\\HoSoHanhChinh'] },
          { id: 'bk-102', type: 'Incremental', timestamp: '2026-04-16 02:00', sizeGB: 2.1, status: 'Succeeded', targets: ['D:\\Shares\\TaiLieuGiaoVien', 'D:\\Shares\\HoSoHanhChinh'] }
        ],
        protectedFiles: [
          { path: 'D:\\Shares\\HoSoHanhChinh\\KeHoachNamHoc_Mau.xlsx', sizeKB: 420, deleted: false },
          { path: 'D:\\Shares\\TaiLieuGiaoVien\\GiaoAn_TinHoc11.docx', sizeKB: 890, deleted: false },
          { path: 'C:\\Windows\\NTDS\\ntds.dit (System State)', sizeKB: 32768, deleted: false }
        ]
      },
      eventLogs: [
        { id: 1, log: 'System', level: 'Information', eventId: 7036, source: 'Service Control Manager', time: '08:00:12', message: 'Dịch vụ Active Directory Domain Services (NTDS) đã chuyển sang trạng thái Running.' },
        { id: 2, log: 'Directory Service', level: 'Information', eventId: 1000, source: 'NTDS General', time: '08:00:18', message: 'Domain Controller DC01.school.example khởi tạo hoàn tất.' },
        { id: 3, log: 'Security', level: 'Audit Success', eventId: 4624, source: 'Microsoft-Windows-Security-Auditing', time: '08:05:44', message: 'Đăng nhập thành công: tài khoản gv.minh từ máy trạm GV-PC01 (192.168.30.21).' },
        { id: 4, log: 'Application', level: 'Information', eventId: 1001, source: 'IIS-W3SVC', time: '08:10:02', message: 'Website Portal.school.example đã lắng nghe HTTPS trên cổng 443 (SNI).' }
      ],
      activityLog: [
        { time: '08:00:00', actor: 'System', message: 'Đã nạp mô hình Mạng Trường Học Thông Minh (school.example — 100% dữ liệu giả lập).' }
      ],
      activeTroubleshootId: null
    };
  }

  // ---- Pure Calculation Engines ----

  const SHARE_RANK = { None: 0, Read: 1, Change: 2, Full: 3 };
  const NTFS_RANK = { None: 0, Read: 1, Write: 2, Modify: 3, Full: 4 };

  function getUserPrincipals(state, samAccountName) {
    const u = state.ad.users.find(x => x.samAccountName.toLowerCase() === String(samAccountName || '').toLowerCase());
    if (!u) return null;
    const set = new Set([u.samAccountName, 'Everyone', 'Authenticated Users']);
    (u.groups || []).forEach(g => set.add(g));
    return { user: u, principals: set };
  }

  function computeEffectiveAccess(state, samAccountName, shareName, viaNetwork) {
    const info = getUserPrincipals(state, samAccountName);
    if (!info) return { valid: false, error: `Không tìm thấy tài khoản "${samAccountName}".` };
    if (!info.user.enabled) return { valid: true, effective: 'None', canRead: false, canWrite: false, canDelete: false, reason: 'Tài khoản đang bị vô hiệu hóa (Disabled).' };
    if (info.user.lockedOut) return { valid: true, effective: 'None', canRead: false, canWrite: false, canDelete: false, reason: 'Tài khoản đang bị khóa (Locked Out).' };

    const share = state.fileserver.shares.find(s => s.name.toLowerCase() === String(shareName || '').toLowerCase());
    if (!share) return { valid: false, error: `Không tìm thấy thư mục chia sẻ "${shareName}".` };

    const smbSvc = state.services.find(s => s.name === 'LanmanServer');
    if (viaNetwork !== false && smbSvc && smbSvc.status !== 'Running') {
      return { valid: true, effective: 'None', canRead: false, canWrite: false, canDelete: false, shareLevel: 'None', ntfsLevel: 'N/A', reason: 'Dịch vụ Server (LanmanServer / SMB) đang dừng — không thể truy cập qua mạng.' };
    }

    const pSet = info.principals;
    const matchP = p => Array.from(pSet).some(x => x.toLowerCase() === String(p).toLowerCase());

    // 1. Evaluate NTFS ACL (Explicit Deny > Explicit Allow > Inherited Deny > Inherited Allow)
    let ntfsExplicitDeny = 0, ntfsExplicitAllow = 0, ntfsInhDeny = 0, ntfsInhAllow = 0;
    for (const ace of share.ntfsAcl) {
      if (!matchP(ace.principal)) continue;
      if (ace.inherited && !share.inheritance) continue;
      const r = NTFS_RANK[ace.access] || 0;
      if (!ace.inherited) {
        if (ace.effect === 'Deny') ntfsExplicitDeny = Math.max(ntfsExplicitDeny, r);
        else ntfsExplicitAllow = Math.max(ntfsExplicitAllow, r);
      } else {
        if (ace.effect === 'Deny') ntfsInhDeny = Math.max(ntfsInhDeny, r);
        else ntfsInhAllow = Math.max(ntfsInhAllow, r);
      }
    }
    let ntfsRank = 0;
    let ntfsNote = '';
    if (ntfsExplicitDeny > 0) {
      ntfsRank = 0;
      ntfsNote = 'Bị chặn bởi Explicit Deny trên NTFS (Deny luôn thắng Allow).';
    } else if (ntfsExplicitAllow > 0) {
      ntfsRank = ntfsExplicitAllow;
      ntfsNote = 'Được cấp từ Explicit Allow trên NTFS.';
    } else if (ntfsInhDeny > 0) {
      ntfsRank = 0;
      ntfsNote = 'Bị chặn bởi Inherited Deny trên NTFS.';
    } else if (ntfsInhAllow > 0) {
      ntfsRank = ntfsInhAllow;
      ntfsNote = 'Được cấp từ Inherited Allow trên NTFS.';
    } else {
      ntfsNote = 'Không có mục Allow NTFS nào khớp với người dùng/nhóm.';
    }

    const ntfsNames = ['None', 'Read', 'Write', 'Modify', 'Full'];
    const ntfsLevel = ntfsNames[ntfsRank];

    // 2. Evaluate Share ACL (only if accessing via network)
    let shareLevel = 'Local (Bỏ qua Share)';
    let effectiveRank = ntfsRank;
    let shareNote = 'Truy cập cục bộ trên máy chủ — chỉ áp dụng NTFS.';

    if (viaNetwork !== false) {
      let shDeny = 0, shAllow = 0;
      for (const ace of share.shareAcl) {
        if (!matchP(ace.principal)) continue;
        const r = SHARE_RANK[ace.access] || 0;
        if (ace.effect === 'Deny') shDeny = Math.max(shDeny, r);
        else shAllow = Math.max(shAllow, r);
      }
      const shRank = shDeny > 0 ? 0 : shAllow;
      const shNames = ['None', 'Read', 'Change', 'Full'];
      shareLevel = shNames[shRank];
      shareNote = shDeny > 0 ? 'Bị chặn bởi Deny ở Share Permissions.' : (shRank > 0 ? `Share cấp quyền ${shareLevel}.` : 'Không có quyền Share Permissions.');

      // Map Share rank to NTFS comparable ceiling: None->0, Read->1, Change->3 (Modify), Full->4
      const shCeiling = shRank === 0 ? 0 : (shRank === 1 ? 1 : (shRank === 2 ? 3 : 4));
      effectiveRank = Math.min(ntfsRank, shCeiling);
    }

    const effective = ntfsNames[effectiveRank];
    const quotaExceeded = share.usedMB >= share.quotaMB;
    const canRead = effectiveRank >= 1;
    const canWrite = effectiveRank >= 2 && !quotaExceeded;
    const canDelete = effectiveRank >= 3;

    let reason = `NTFS = ${ntfsLevel} (${ntfsNote}) | Share = ${shareLevel} (${shareNote}) → Quyền hiệu lực = giao hẹp nhất: ${effective}.`;
    if (effectiveRank >= 2 && quotaExceeded) {
      reason += ` Lưu ý: Đã chạm ngưỡng Disk Quota (${share.usedMB}/${share.quotaMB} MB) nên không thể ghi thêm dữ liệu.`;
    }

    return {
      valid: true,
      user: info.user.samAccountName,
      groups: Array.from(info.principals),
      shareName: share.name,
      viaNetwork: viaNetwork !== false,
      ntfsLevel,
      shareLevel,
      effective,
      canRead,
      canWrite,
      canDelete,
      quotaExceeded,
      reason
    };
  }

  function computeResultantGpo(state, ouName) {
    // LSDOU precedence: Domain first, then OU.
    // Within each level, higher order number applies earlier, order 1 applies last (wins).
    // Enforced Domain GPO overrides OU settings and bypasses Block Inheritance.
    const blocked = !!(state.gpo.ouBlockInheritance && state.gpo.ouBlockInheritance[ouName]);
    const domainLinks = [];
    const ouLinks = [];

    for (const g of state.gpo.gpos) {
      for (const l of (g.links || [])) {
        if (!l.enabled) continue;
        if (l.target === 'Domain') domainLinks.push({ gpo: g, link: l });
        else if (l.target.toLowerCase() === String(ouName || '').toLowerCase()) ouLinks.push({ gpo: g, link: l });
      }
    }

    // Apply in reverse link order (highest order number applied first, order 1 wins)
    domainLinks.sort((a, b) => b.link.order - a.link.order);
    ouLinks.sort((a, b) => b.link.order - a.link.order);

    const effective = {
      minPasswordLength: 8,
      lockoutThreshold: 0,
      wallpaper: '(Mặc định Windows 11)',
      blockControlPanel: false,
      blockUsb: false,
      screenLockMinutes: 0,
      mappedDrive: '(Không có)'
    };
    const sources = {};
    const appliedOrder = [];

    function applySettings(gpo, tag) {
      appliedOrder.push(`${gpo.name} [${tag}]`);
      for (const k of Object.keys(effective)) {
        const val = gpo.settings[k];
        if (val !== null && val !== undefined && val !== '') {
          if (typeof val === 'boolean' && val === false && sources[k]) continue;
          effective[k] = val;
          sources[k] = gpo.name + ' (' + tag + ')';
        }
      }
    }

    // 1. Non-enforced Domain GPOs (skipped if OU has Block Inheritance)
    for (const item of domainLinks) {
      if (!item.link.enforced && !blocked) applySettings(item.gpo, 'Domain');
    }
    // 2. OU GPOs
    for (const item of ouLinks) {
      if (!item.link.enforced) applySettings(item.gpo, 'OU:' + ouName);
    }
    // 3. Enforced OU GPOs
    for (const item of ouLinks) {
      if (item.link.enforced) applySettings(item.gpo, 'OU-Enforced');
    }
    // 4. Enforced Domain GPOs (highest priority — overrides Block Inheritance and OU!)
    for (const item of domainLinks) {
      if (item.link.enforced) applySettings(item.gpo, 'Domain-Enforced');
    }

    return { ou: ouName, blockInheritance: blocked, effective, sources, appliedOrder };
  }

  function resolveDns(state, queryName, queryType) {
    const dnsSvc = state.services.find(s => s.name === 'DNS');
    if (dnsSvc && dnsSvc.status !== 'Running') {
      return { ok: false, status: 'SERVFAIL', answer: null, trace: ['1. Gửi truy vấn tới DC01 (192.168.10.10:53)', '2. LỖI: Dịch vụ DNS Server đang dừng (Stopped) → Không phản hồi!'] };
    }
    const q = String(queryName || '').trim().toLowerCase().replace(/\.$/, '');
    const t = String(queryType || 'A').toUpperCase();
    const trace = [`1. Client kiểm tra DNS Resolver Cache cho ${q} (${t}).`];
    const domain = state.ad.domain.toLowerCase();

    // Reverse lookup (PTR)
    if (t === 'PTR') {
      const revZone = state.dns.zones.find(z => z.type === 'Reverse');
      const parts = q.split('.');
      const lastOct = parts.length === 4 ? parts[3] : q;
      const rec = revZone && revZone.records.find(r => r.type === 'PTR' && r.name === lastOct);
      if (rec) {
        trace.push(`2. Tìm thấy bản ghi PTR trong ${revZone.name}: ${rec.name} → ${rec.data}.`);
        return { ok: true, status: 'NOERROR', answer: rec.data, record: rec, trace };
      }
      trace.push('2. Không có bản ghi PTR phù hợp trong Reverse Lookup Zone (NXDOMAIN).');
      return { ok: false, status: 'NXDOMAIN', answer: null, trace };
    }

    // Forward lookup
    const fwdZone = state.dns.zones.find(z => z.type === 'Forward' && z.name.toLowerCase() === domain);
    if (fwdZone && (q === domain || q.endsWith('.' + domain) || !q.includes('.'))) {
      let host = q === domain ? '@' : q.replace('.' + domain, '');
      trace.push(`2. Truy vấn Forward Lookup Zone nội bộ "${fwdZone.name}" cho nhãn "${host}" (${t}).`);
      let rec = fwdZone.records.find(r => r.name.toLowerCase() === host && r.type === t);
      if (rec) {
        trace.push(`3. Khớp trực tiếp bản ghi ${rec.type}: ${host}.${domain} → ${rec.data} (TTL ${rec.ttl}s).`);
        return { ok: true, status: 'NOERROR', answer: rec.data, record: rec, trace };
      }
      // Follow CNAME if querying A/AAAA
      if (t === 'A' || t === 'AAAA') {
        const cname = fwdZone.records.find(r => r.name.toLowerCase() === host && r.type === 'CNAME');
        if (cname) {
          trace.push(`3. Tìm thấy CNAME: ${host}.${domain} → ${cname.data}. Tiếp tục phân giải đích.`);
          const targetHost = cname.data.toLowerCase().replace('.' + domain, '');
          const targetRec = fwdZone.records.find(r => r.name.toLowerCase() === targetHost && r.type === t);
          if (targetRec) {
            trace.push(`4. Phân giải đích ${cname.data} → ${targetRec.data}.`);
            return { ok: true, status: 'NOERROR', answer: targetRec.data, cname: cname.data, record: targetRec, trace };
          }
        }
      }
      trace.push(`3. Không tìm thấy bản ghi "${host}" (${t}) trong zone "${fwdZone.name}" → NXDOMAIN.`);
      return { ok: false, status: 'NXDOMAIN', answer: null, trace };
    }

    // External domain via Forwarders (simulated educational answer)
    if (state.dns.forwarders && state.dns.forwarders.length > 0) {
      trace.push(`2. Miền ngoài nội bộ → Chuyển tiếp (Forwarder) tới ${state.dns.forwarders[0]}.`);
      const mockExternal = {
        'learn.microsoft.com': '203.0.113.50',
        'codehub.example': '198.51.100.10',
        'update.example': '198.51.100.25'
      };
      const ans = mockExternal[q] || '198.51.100.88';
      trace.push(`3. Forwarder trả về địa chỉ mô phỏng ${ans} (dải RFC 5737 TEST-NET an toàn).`);
      return { ok: true, status: 'NOERROR (Simulated External)', answer: ans, trace };
    }

    trace.push('2. Không có Forwarder được cấu hình → Không phân giải được tên miền ngoài.');
    return { ok: false, status: 'SERVFAIL', answer: null, trace };
  }

  function ipToIntSafe(ip) {
    if (global.WsNetCalc) return global.WsNetCalc.parseIp(ip);
    const p = String(ip || '').split('.').map(Number);
    if (p.length !== 4 || p.some(x => isNaN(x) || x < 0 || x > 255)) return null;
    return (((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0);
  }
  function intToIpSafe(n) {
    if (global.WsNetCalc) return global.WsNetCalc.intToIp(n);
    const u = n >>> 0;
    return [(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255].join('.');
  }

  function allocateDhcpIp(state, scopeId, clientName, mac) {
    const svc = state.services.find(s => s.name === 'DHCPServer');
    if (svc && svc.status !== 'Running') {
      return { ok: false, apipa: '169.254.14.22', error: 'Dịch vụ DHCPServer đang dừng → Client tự nhận APIPA 169.254.14.22.' };
    }
    if (!state.dhcp.authorized) {
      return { ok: false, apipa: '169.254.19.88', error: 'DHCP Server chưa được Authorize trong Active Directory → Từ chối cấp IP (APIPA).' };
    }
    const scope = state.dhcp.scopes.find(s => s.id === scopeId);
    if (!scope) return { ok: false, error: `Không tìm thấy DHCP Scope ${scopeId}.` };
    if (scope.state !== 'Active') {
      return { ok: false, apipa: '169.254.22.15', error: `Scope ${scope.name} đang ở trạng thái Inactive → Client rơi về APIPA.` };
    }

    const normMac = String(mac || '').trim().toUpperCase();
    // Check reservation first
    const res = state.dhcp.reservations.find(r => r.scopeId === scopeId && r.mac.toUpperCase() === normMac);
    if (res) {
      return {
        ok: true,
        reserved: true,
        ip: res.ip,
        mask: scope.mask,
        gateway: scope.gateway,
        dns: scope.dns,
        dora: [
          `1. DISCOVER (Broadcast 255.255.255.255) từ MAC ${normMac}`,
          `2. OFFER: DHCP01 khớp Reservation → đề nghị IP cố định ${res.ip}`,
          `3. REQUEST: ${clientName} xác nhận chọn ${res.ip}`,
          `4. ACK: DHCP01 cấp ${res.ip}/${scope.mask}, GW ${scope.gateway}, DNS ${scope.dns}`
        ]
      };
    }

    const startInt = ipToIntSafe(scope.startIp);
    const endInt = ipToIntSafe(scope.endIp);
    const usedSet = new Set(state.dhcp.leases.filter(l => l.scopeId === scopeId).map(l => l.ip));
    state.dhcp.reservations.filter(r => r.scopeId === scopeId).forEach(r => usedSet.add(r.ip));

    function isExcluded(ipInt) {
      return (scope.exclusions || []).some(ex => {
        const s = ipToIntSafe(ex.start);
        const e = ipToIntSafe(ex.end);
        return s !== null && e !== null && ipInt >= s && ipInt <= e;
      });
    }

    for (let cur = startInt; cur <= endInt; cur++) {
      const candidate = intToIpSafe(cur);
      if (!isExcluded(cur) && !usedSet.has(candidate)) {
        state.dhcp.leases.push({
          scopeId,
          ip: candidate,
          mac: normMac || '00:15:5D:99:AA:01',
          clientName: clientName || 'WIN11-CLIENT',
          expires: scope.leaseHours + 'h'
        });
        return {
          ok: true,
          reserved: false,
          ip: candidate,
          mask: scope.mask,
          gateway: scope.gateway,
          dns: scope.dns,
          dora: [
            `1. DISCOVER (Broadcast UDP 68→67): ${clientName} tìm DHCP Server`,
            `2. OFFER (UDP 67→68): DHCP01 đề nghị IP ${candidate} từ ${scope.name}`,
            `3. REQUEST: ${clientName} yêu cầu chính thức thuê ${candidate}`,
            `4. ACK: DHCP01 xác nhận cấp ${candidate} (Lease ${scope.leaseHours}h, GW ${scope.gateway}, DNS ${scope.dns})`
          ]
        };
      }
    }
    return { ok: false, exhausted: true, apipa: '169.254.99.10', error: `Scope ${scope.name} đã HẾT ĐỊA CHỈ IP KHẢ DỤNG (Pool Exhausted)! Client rơi về APIPA 169.254.99.10.` };
  }

  function validateIisSite(state, siteId) {
    const w3 = state.services.find(s => s.name === 'W3SVC');
    const site = state.iis.sites.find(s => s.id === siteId);
    if (!site) return { ok: false, issues: ['Không tìm thấy website.'] };
    const issues = [];
    if (w3 && w3.status !== 'Running') issues.push('Dịch vụ W3SVC (IIS) đang dừng → Toàn bộ website không thể phản hồi.');
    if (site.state !== 'Started') issues.push(`Website "${site.name}" đang ở trạng thái Stopped.`);
    const pool = state.iis.appPools.find(p => p.name === site.appPool);
    if (!pool || pool.state !== 'Started') issues.push(`Application Pool "${site.appPool}" đang dừng → Lỗi HTTP 503 Service Unavailable.`);

    for (const b of site.bindings) {
      if (b.protocol === 'https' && !site.sslCert) {
        issues.push(`Binding HTTPS cổng ${b.port} thiếu chứng chỉ số SSL/TLS Certificate.`);
      }
      // Check duplicate binding with other started sites
      for (const other of state.iis.sites) {
        if (other.id === site.id || other.state !== 'Started') continue;
        for (const ob of other.bindings) {
          const samePort = Number(ob.port) === Number(b.port) && ob.protocol === b.protocol;
          const sameHost = (ob.hostName || '').toLowerCase() === (b.hostName || '').toLowerCase();
          const sameIp = ob.ip === b.ip || ob.ip === '*' || b.ip === '*';
          if (samePort && sameHost && sameIp) {
            issues.push(`Trùng Binding (${b.protocol}://${b.ip}:${b.port} ${b.hostName || '[no-host]'}) với website "${other.name}"!`);
          }
        }
      }
    }
    return { ok: issues.length === 0, issues };
  }

  function calculateRaid(level, diskCount, diskSizeGB, failedCount) {
    const n = Math.max(1, parseInt(diskCount, 10) || 1);
    const s = Math.max(1, parseInt(diskSizeGB, 10) || 100);
    const f = Math.max(0, parseInt(failedCount, 10) || 0);
    const lv = String(level || 'RAID5').toUpperCase();
    let minDisks = 2, usableGB = 0, maxFault = 0, speedNote = '';

    if (lv === 'RAID0') {
      minDisks = 2;
      usableGB = n * s;
      maxFault = 0;
      speedNote = 'Hiệu năng Đọc/Ghi rất cao (Striping), KHÔNG có khả năng chịu lỗi.';
    } else if (lv === 'RAID1') {
      minDisks = 2;
      usableGB = s;
      maxFault = n - 1;
      speedNote = 'Nhân bản dữ liệu (Mirroring), hiệu suất sử dụng 50% (với 2 ổ).';
    } else if (lv === 'RAID5') {
      minDisks = 3;
      usableGB = (n - 1) * s;
      maxFault = 1;
      speedNote = 'Striping + 1 Parity phân tán — cân bằng dung lượng và chịu lỗi 1 ổ.';
    } else if (lv === 'RAID6') {
      minDisks = 4;
      usableGB = (n - 2) * s;
      maxFault = 2;
      speedNote = 'Striping + Dual Parity — chịu hỏng đồng thời 2 ổ cứng.';
    } else if (lv === 'RAID10') {
      minDisks = 4;
      if (n % 2 !== 0) return { valid: false, error: 'RAID 10 yêu cầu số ổ đĩa là số chẵn (≥ 4 ổ).' };
      usableGB = (n / 2) * s;
      maxFault = 1; // guaranteed 1 disk per mirror pair
      speedNote = 'Kết hợp Mirror + Stripe — tốc độ cao và phục hồi nhanh, dung lượng khả dụng 50%.';
    } else {
      return { valid: false, error: 'Mức RAID không hỗ trợ.' };
    }

    if (n < minDisks) {
      return { valid: false, error: `${lv} yêu cầu tối thiểu ${minDisks} ổ đĩa.` };
    }
    const rawGB = n * s;
    const efficiencyPct = Number(((usableGB / rawGB) * 100).toFixed(1));
    let health = 'Healthy (Hoạt động bình thường)';
    if (f > maxFault) health = 'FAILED (Mất toàn bộ dữ liệu mảng — cần phục hồi từ Backup!)';
    else if (f > 0) health = `DEGRADED (Suy giảm — đã hỏng ${f}/${maxFault} ổ cho phép, cần thay ổ ngay!)`;

    return {
      valid: true,
      level: lv,
      diskCount: n,
      diskSizeGB: s,
      rawGB,
      usableGB,
      efficiencyPct,
      maxFault,
      failedCount: f,
      health,
      speedNote,
      backupReminder: 'LƯU Ý QUAN TRỌNG: RAID chỉ giúp hệ thống chạy liên tục khi hỏng phần cứng ổ đĩa — RAID KHÔNG THAY THẾ SAO LƯU DỮ LIỆU (Backup) trước xóa nhầm, lỗi phần mềm hoặc mã độc ransomware.'
    };
  }

  function ipMatchesFilter(ip, filter) {
    if (!filter || filter === 'Any' || filter === '*') return true;
    if (filter === ip) return true;
    if (filter.includes('/') && global.WsNetCalc) {
      const [net, cidr] = filter.split('/');
      const cmp = global.WsNetCalc.isSameSubnet(ip, net, Number(cidr));
      return cmp.valid && cmp.sameSubnet;
    }
    return false;
  }

  function testFirewallPacket(state, direction, protocol, port, srcIp, dstIp) {
    const fwSvc = state.services.find(s => s.name === 'MpsSvc');
    if (fwSvc && fwSvc.status !== 'Running') {
      return { allowed: true, matchedRule: null, reason: 'Windows Defender Firewall đang tắt (Stopped) → Gói tin đi qua không bị lọc (rủi ro bảo mật!).' };
    }
    if (!state.firewall.profiles.Domain) {
      return { allowed: true, matchedRule: null, reason: 'Domain Profile Firewall đang tắt → Gói tin đi qua.' };
    }
    const dir = String(direction || 'Inbound');
    const proto = String(protocol || 'TCP').toUpperCase();
    const p = Number(port) || 0;

    const matching = state.firewall.rules.filter(r => {
      if (!r.enabled) return false;
      if (r.direction !== dir) return false;
      if (r.protocol.toUpperCase() !== proto && r.protocol !== 'Any') return false;
      if (proto !== 'ICMP' && Number(r.port) !== p && r.port !== 'Any') return false;
      if (!ipMatchesFilter(srcIp, r.srcIp)) return false;
      if (!ipMatchesFilter(dstIp, r.dstIp)) return false;
      return true;
    });

    // Block rules take precedence over Allow rules in Windows Defender Firewall
    const blockRule = matching.find(r => r.action === 'Block');
    if (blockRule) {
      return { allowed: false, matchedRule: blockRule.name, reason: `BỊ CHẶN (BLOCK) bởi luật "${blockRule.name}" (Luật Block luôn ưu tiên hơn Allow).` };
    }
    const allowRule = matching.find(r => r.action === 'Allow');
    if (allowRule) {
      return { allowed: true, matchedRule: allowRule.name, reason: `ĐƯỢC PHÉP (ALLOW) theo luật "${allowRule.name}".` };
    }
    const defAction = dir === 'Inbound' ? state.firewall.defaultInbound : state.firewall.defaultOutbound;
    const allowed = defAction === 'Allow';
    return {
      allowed,
      matchedRule: `Default ${dir} Policy (${defAction})`,
      reason: allowed
        ? `Không khớp luật tường minh nào → Áp dụng chính sách mặc định ${dir}: Allow.`
        : `Không khớp luật Allow nào → BỊ CHẶN theo chính sách mặc định ${dir}: Block (Default-Deny).`
    };
  }

  // ---- Reactive State Manager + Undo/Redo + IndexedDB ----

  const DB_NAME = 'codehub_ws_lab_v1';
  const STORE_NAME = 'snapshots';
  const listeners = new Set();
  let state = createSmartSchoolPreset();
  const undoStack = [];
  const redoStack = [];
  const MAX_HISTORY = 40;

  function notify(eventTag) {
    listeners.forEach(fn => {
      try { fn(state, eventTag || 'update'); } catch (e) { /* safe isolation */ }
    });
    saveToIndexedDB();
  }

  function pushUndo() {
    undoStack.push(deepClone(state));
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack.length = 0;
  }

  function addActivity(actor, message) {
    state.activityLog.unshift({ time: nowTimeStr(), actor: actor || 'Admin', message });
    if (state.activityLog.length > 80) state.activityLog.pop();
  }

  function addEventLog(log, level, eventId, source, message) {
    const nextId = state.eventLogs.length ? Math.max(...state.eventLogs.map(e => e.id)) + 1 : 1;
    state.eventLogs.unshift({ id: nextId, log, level, eventId, source, time: nowTimeStr(), message });
    if (state.eventLogs.length > 100) state.eventLogs.pop();
  }

  function mutate(actor, description, mutatorFn) {
    pushUndo();
    const res = mutatorFn(state);
    if (description) addActivity(actor, description);
    notify('mutate');
    return res;
  }

  function undo() {
    if (!undoStack.length) return false;
    redoStack.push(deepClone(state));
    state = undoStack.pop();
    notify('undo');
    return true;
  }

  function redo() {
    if (!redoStack.length) return false;
    undoStack.push(deepClone(state));
    state = redoStack.pop();
    notify('redo');
    return true;
  }

  function resetToPreset() {
    pushUndo();
    state = createSmartSchoolPreset();
    addActivity('System', 'Đã đặt lại phòng Lab về trạng thái chuẩn Mạng Trường Học Thông Minh (school.example).');
    notify('reset');
    return state;
  }

  function exportJson() {
    return JSON.stringify({ format: 'codehub-ws-lab', version: 1, exportedAt: new Date().toISOString(), state }, null, 2);
  }

  function importJson(jsonText) {
    try {
      const parsed = JSON.parse(jsonText);
      const next = parsed && parsed.state ? parsed.state : parsed;
      if (!next || !next.ad || !next.dns || !next.dhcp || !Array.isArray(next.servers)) {
        return { ok: false, error: 'Tệp JSON không đúng cấu trúc dự án Windows Server Lab.' };
      }
      pushUndo();
      state = next;
      addActivity('Admin', 'Đã nạp dự án Windows Server Lab từ tệp JSON.');
      notify('import');
      return { ok: true };
    } catch (e) {
      return { ok: false, error: 'Lỗi phân tích tệp JSON: ' + e.message };
    }
  }

  function openDb(cb) {
    if (typeof indexedDB === 'undefined') return cb(null);
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = () => cb(req.result);
      req.onerror = () => cb(null);
    } catch (e) {
      cb(null);
    }
  }

  function saveToIndexedDB() {
    openDb(db => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(deepClone(state), 'current');
      } catch (e) { /* ignore quota errors */ }
    });
  }

  function loadFromIndexedDB(cb) {
    openDb(db => {
      if (!db) return cb && cb(false);
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get('current');
        req.onsuccess = () => {
          if (req.result && req.result.ad && req.result.dns && Array.isArray(req.result.servers)) {
            state = req.result;
            notify('loaded');
            cb && cb(true);
          } else {
            cb && cb(false);
          }
        };
        req.onerror = () => cb && cb(false);
      } catch (e) {
        cb && cb(false);
      }
    });
  }

  global.WsLabState = {
    createSmartSchoolPreset,
    getState: () => state,
    setStateDirect: (next) => { state = next; notify('direct'); },
    mutate,
    addActivity,
    addEventLog,
    undo,
    redo,
    canUndo: () => undoStack.length > 0,
    canRedo: () => redoStack.length > 0,
    resetToPreset,
    exportJson,
    importJson,
    loadFromIndexedDB,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    computeEffectiveAccess: (user, share, viaNet) => computeEffectiveAccess(state, user, share, viaNet),
    computeEffectiveAccessOn: computeEffectiveAccess,
    computeResultantGpo: (ou) => computeResultantGpo(state, ou),
    computeResultantGpoOn: computeResultantGpo,
    resolveDns: (q, t) => resolveDns(state, q, t),
    resolveDnsOn: resolveDns,
    allocateDhcpIp: (scopeId, client, mac) => allocateDhcpIp(state, scopeId, client, mac),
    validateIisSite: (siteId) => validateIisSite(state, siteId),
    calculateRaid,
    testFirewallPacket: (dir, proto, port, src, dst) => testFirewallPacket(state, dir, proto, port, src, dst)
  };
})(typeof window !== 'undefined' ? window : globalThis);
