/* ============================================================================
   HỌC VIỆN CODEHUB — CYBERSECURITY LAB UNIFIED STATE ENGINE (cyber-lab-state.js)
   100% Isolated Client-Side Defensive Simulation — Zero Real Network / Supabase
   Default Preset: Secure Smart School (secure-school.example) — 100% Synthetic
   ============================================================================ */
(function (global) {
  'use strict';

  function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function nowTime() { return new Date().toTimeString().slice(0, 8); }

  const NETWORK_DEVICE_TYPES = [
    { type: 'internet', label: 'Internet Cloud', short: 'WAN', zone: 'WAN', color: '#475569', icon: '☁️' },
    { type: 'router', label: 'Router', short: 'RTR', zone: 'Perimeter', color: '#D97706', icon: '🔀' },
    { type: 'firewall', label: 'Firewall', short: 'FW', zone: 'Perimeter', color: '#DC2626', icon: '🛡️' },
    { type: 'ids', label: 'IDS Sensor', short: 'IDS', zone: 'Security', color: '#0284C7', icon: '👁️' },
    { type: 'ips', label: 'IPS Inline', short: 'IPS', zone: 'Security', color: '#7C3AED', icon: '🚧' },
    { type: 'switch', label: 'Core Switch (VLAN)', short: 'SW', zone: 'Internal', color: '#0D9488', icon: '🔌' },
    { type: 'web-server', label: 'Web Server', short: 'WEB', zone: 'DMZ', color: '#2563EB', icon: '🌐' },
    { type: 'db-server', label: 'Database Server', short: 'DB', zone: 'Internal', color: '#4F46E5', icon: '🗄️' },
    { type: 'dns-server', label: 'DNS Server', short: 'DNS', zone: 'Internal', color: '#0891B2', icon: '🧭' },
    { type: 'dhcp-server', label: 'DHCP Server', short: 'DHCP', zone: 'Internal', color: '#0EA5E9', icon: '📡' },
    { type: 'dc', label: 'Domain Controller', short: 'DC', zone: 'Internal', color: '#1D4ED8', icon: '🏛️' },
    { type: 'backup-server', label: 'Backup Server (3-2-1)', short: 'BK', zone: 'Internal', color: '#059669', icon: '💾' },
    { type: 'soc-server', label: 'SOC / SIEM Server', short: 'SOC', zone: 'Security', color: '#14B8A6', icon: '📊' },
    { type: 'access-point', label: 'Wi-Fi Access Point', short: 'AP', zone: 'Wireless', color: '#06B6D4', icon: '📶' },
    { type: 'workstation', label: 'Máy trạm (Workstation)', short: 'PC', zone: 'Users', color: '#3B82F6', icon: '💻' }
  ];

  function createSecureSchoolPreset() {
    return {
      meta: {
        presetName: 'Secure Smart School – Trường học số an toàn (secure-school.example)',
        domain: 'secure-school.example',
        syntheticNotice: 'Môi trường mô phỏng giáo dục phòng thủ độc lập (100% dữ liệu giả lập, không kết nối mạng hay hệ thống thật).'
      },
      network: {
        nodes: [
          { id: 'c-wan', type: 'internet', name: 'Internet', ip: '203.0.113.1', vlan: 0, zone: 'WAN', x: 460, y: 38, isolated: false },
          { id: 'c-fw', type: 'firewall', name: 'FW-Edge01', ip: '10.10.0.1', vlan: 1, zone: 'Perimeter', x: 460, y: 112, isolated: false },
          { id: 'c-ips', type: 'ips', name: 'IPS-Core01', ip: '10.10.0.2', vlan: 1, zone: 'Security', x: 460, y: 184, isolated: false },
          { id: 'c-web', type: 'web-server', name: 'WEB-DMZ01', ip: '10.10.99.10', vlan: 99, zone: 'DMZ', x: 140, y: 148, isolated: false },
          { id: 'c-soc', type: 'soc-server', name: 'SOC-SIEM01', ip: '10.10.10.50', vlan: 10, zone: 'Security', x: 780, y: 148, isolated: false },
          { id: 'c-sw', type: 'switch', name: 'CORE-SW01', ip: '10.10.10.2', vlan: 10, zone: 'Internal', x: 460, y: 262, isolated: false },
          { id: 'c-dc', type: 'dc', name: 'DC01 (AD+DNS)', ip: '10.10.10.10', vlan: 10, zone: 'Internal', x: 115, y: 262, isolated: false },
          { id: 'c-db', type: 'db-server', name: 'DB01 (Internal)', ip: '10.10.10.20', vlan: 10, zone: 'Internal', x: 115, y: 348, isolated: false },
          { id: 'c-bk', type: 'backup-server', name: 'BK01 (3-2-1)', ip: '10.10.10.30', vlan: 10, zone: 'Internal', x: 780, y: 262, isolated: false },
          { id: 'c-lab', type: 'workstation', name: '3 Phòng máy (VLAN20)', ip: '10.10.20.15', vlan: 20, zone: 'Users', x: 270, y: 372, isolated: false },
          { id: 'c-gv', type: 'access-point', name: 'Wi-Fi GV & PC (VLAN30)', ip: '10.10.30.10', vlan: 30, zone: 'Wireless', x: 460, y: 372, isolated: false },
          { id: 'c-hc', type: 'workstation', name: 'BGH & Hành chính (VLAN40)', ip: '10.10.40.10', vlan: 40, zone: 'Internal', x: 645, y: 372, isolated: false },
          { id: 'c-wifi-hs', type: 'access-point', name: 'Wi-Fi HS (VLAN50)', ip: '10.10.50.10', vlan: 50, zone: 'Guest', x: 795, y: 372, isolated: false }
        ],
        links: [
          { id: 'cl1', from: 'c-wan', to: 'c-fw', label: 'WAN' },
          { id: 'cl2', from: 'c-fw', to: 'c-web', label: 'DMZ V99' },
          { id: 'cl3', from: 'c-fw', to: 'c-ips', label: 'Inline' },
          { id: 'cl4', from: 'c-ips', to: 'c-sw', label: 'Trunk' },
          { id: 'cl5', from: 'c-ips', to: 'c-soc', label: 'Mirror' },
          { id: 'cl6', from: 'c-sw', to: 'c-dc', label: 'V10' },
          { id: 'cl7', from: 'c-sw', to: 'c-db', label: 'V10' },
          { id: 'cl8', from: 'c-sw', to: 'c-bk', label: 'V10' },
          { id: 'cl9', from: 'c-sw', to: 'c-lab', label: 'V20' },
          { id: 'cl10', from: 'c-sw', to: 'c-gv', label: 'V30' },
          { id: 'cl11', from: 'c-sw', to: 'c-hc', label: 'V40' },
          { id: 'cl12', from: 'c-sw', to: 'c-wifi-hs', label: 'V50' }
        ]
      },
      firewall: {
        defaultInbound: 'Block',
        defaultOutbound: 'Allow',
        rules: [
          { id: 'f1', name: 'Allow HTTPS to DMZ Web', dir: 'Inbound', proto: 'TCP', port: 443, src: 'Any', dst: '10.10.99.10', action: 'Allow', enabled: true },
          { id: 'f2', name: 'Allow DMZ Web to Internal DB (5432)', dir: 'Inbound', proto: 'TCP', port: 5432, src: '10.10.99.10', dst: '10.10.10.20', action: 'Allow', enabled: true },
          { id: 'f3', name: 'Block Direct Internet to DB (5432)', dir: 'Inbound', proto: 'TCP', port: 5432, src: 'Any', dst: '10.10.10.20', action: 'Block', enabled: true },
          { id: 'f4', name: 'Allow DNS Internal (UDP 53)', dir: 'Inbound', proto: 'UDP', port: 53, src: '10.10.0.0/16', dst: '10.10.10.10', action: 'Allow', enabled: true },
          { id: 'f5', name: 'Allow Admin SSH/RDP from VLAN 10/40 Only', dir: 'Inbound', proto: 'TCP', port: 3389, src: '10.10.40.0/24', dst: '10.10.10.10', action: 'Allow', enabled: true },
          { id: 'f6', name: 'Block Telnet Insecure (TCP 23)', dir: 'Inbound', proto: 'TCP', port: 23, src: 'Any', dst: 'Any', action: 'Block', enabled: true },
          { id: 'f7', name: 'Block Student Wi-Fi to Internal Servers', dir: 'Inbound', proto: 'Any', port: 'Any', src: '10.10.50.0/24', dst: '10.10.10.0/24', action: 'Block', enabled: true }
        ]
      },
      idsIps: {
        mode: 'IPS',
        threshold: 65,
        rules: [
          { id: 'sig-1', name: 'Phát hiện đăng nhập thất bại lặp lại (>10 lần/phút)', severity: 'High', enabled: true, hits: 3 },
          { id: 'sig-2', name: 'Phát hiện lưu lượng truy vấn vượt ngưỡng Rate Limit', severity: 'High', enabled: true, hits: 2 },
          { id: 'sig-3', name: 'Phát hiện mẫu chuỗi bất thường hướng vào biểu mẫu Web', severity: 'Critical', enabled: true, hits: 1 },
          { id: 'sig-4', name: 'Phát hiện truy vấn DNS tới tên miền đáng ngờ', severity: 'Medium', enabled: true, hits: 4 }
        ],
        trafficSeries: [22, 28, 31, 26, 34, 48, 39, 32, 29, 35, 41, 30]
      },
      webSec: {
        parameterizedQueries: true,
        outputEncoding: true,
        csrfToken: true,
        cookieHttpOnly: true,
        cookieSecure: true,
        cookieSameSite: 'Lax',
        cspEnabled: true,
        corsOrigin: 'https://portal.secure-school.example',
        rateLimitPerMin: 60,
        apiKeyOnServer: true
      },
      dbSec: {
        rlsEnabled: true,
        apiProxyProtected: true,
        encryptedBackup: true,
        accounts: [
          { name: 'db_admin', role: 'Admin', privileges: ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'ALTER'], active: true, mfa: true, isAppAccount: false },
          { name: 'app_portal', role: 'AppService', privileges: ['SELECT', 'INSERT', 'UPDATE'], active: true, mfa: false, isAppAccount: true },
          { name: 'report_viewer', role: 'ReadOnly', privileges: ['SELECT'], active: true, mfa: true, isAppAccount: true },
          { name: 'teacher_svc', role: 'TeacherApp', privileges: ['SELECT', 'INSERT', 'UPDATE'], active: true, mfa: true, isAppAccount: true }
        ],
        sampleRows: [
          { id: 1, ownerId: 'hs_01', ownerName: 'Học sinh A (Mẫu)', className: '11A1', score: 9.0 },
          { id: 2, ownerId: 'hs_02', ownerName: 'Học sinh B (Mẫu)', className: '11A1', score: 8.5 },
          { id: 3, ownerId: 'hs_03', ownerName: 'Học sinh C (Mẫu)', className: '11A2', score: 9.5 }
        ],
        backups: [
          { id: 'dbk-1', time: '2026-04-16 02:00', type: 'Full (AES-256)', verified: true },
          { id: 'dbk-2', time: '2026-04-16 08:00', type: 'Incremental (WAL)', verified: true }
        ],
        dataCorrupted: false
      },
      eduWebEval: {
        authMfa: true,
        rbacStrict: true,
        dbLeastPriv: true,
        rlsPolicy: true,
        apiRateLimit: true,
        apiKeyServerSide: true,
        piiProtected: true,
        inputValidation: true,
        httpsHsts: true,
        sessionSecure: true,
        backup321: true,
        accessMonitoring: true
      },
      socLogs: [
        { id: 101, time: '08:05:12', device: 'DC01', type: 'Login', severity: 'Low', actor: 'gv.minh', srcIp: '10.10.30.15', message: 'Đăng nhập thành công kèm xác thực MFA (TOTP).' },
        { id: 102, time: '08:12:40', device: 'FW-Edge01', type: 'Firewall', severity: 'Medium', actor: 'External', srcIp: '198.51.100.44', message: 'BLOCK Inbound TCP 23 (Telnet) theo luật Default/Block Telnet.' },
        { id: 103, time: '08:18:05', device: 'WEB-DMZ01', type: 'Web', severity: 'High', actor: 'Anonymous', srcIp: '203.0.113.77', message: 'Phát hiện chuỗi đầu vào bất thường tại /search — Đã vô hiệu hóa bởi Prepared Statement & IPS.' },
        { id: 104, time: '08:25:19', device: 'DC01', type: 'DNS', severity: 'Medium', actor: 'PM01-PC08', srcIp: '10.10.20.28', message: 'Truy vấn DNS tới tên miền đáng ngờ verify-prize-now.example — Đã chặn bởi bộ lọc DNS.' },
        { id: 105, time: '08:30:01', device: 'DB01', type: 'Database', severity: 'Low', actor: 'app_portal', srcIp: '10.10.99.10', message: 'Truy vấn bảng scores có áp dụng chính sách RLS thành công.' },
        { id: 106, time: '08:34:50', device: 'FW-Edge01', type: 'Firewall', severity: 'High', actor: 'GuestWiFi', srcIp: '10.10.50.88', message: 'BLOCK lưu lượng từ VLAN 50 Wi-Fi học sinh tới VLAN 10 DB01 (10.10.10.20:5432).' },
        { id: 107, time: '08:41:11', device: 'DC01', type: 'Login', severity: 'Critical', actor: 'admin.ops', srcIp: '198.51.100.91', message: '14 lần đăng nhập thất bại liên tiếp ngoài giờ vào tài khoản quản trị — Đã tự động khóa tạm thời.' },
        { id: 108, time: '08:45:00', device: 'BK01', type: 'OS', severity: 'Low', actor: 'System', srcIp: '10.10.10.30', message: 'Hoàn tất kiểm thử toàn vẹn SHA-256 cho bản sao lưu 3-2-1 hằng đêm.' },
        { id: 109, time: '08:52:16', device: 'WEB-DMZ01', type: 'App', severity: 'Medium', actor: 'hs_02', srcIp: '10.10.20.42', message: 'HTTP 403 Forbidden: chặn nỗ lực truy cập đường dẫn /teacher/grades không đủ quyền RBAC.' }
      ],
      alerts: [
        { id: 'al-1', severity: 'Critical', status: 'Open', title: '14 lần đăng nhập thất bại liên tiếp vào admin.ops', device: 'DC01', time: '08:41:11' },
        { id: 'al-2', severity: 'High', status: 'Investigating', title: 'Lưu lượng Wi-Fi học sinh cố gắng chạm VLAN 10 DB01 (Đã chặn)', device: 'FW-Edge01', time: '08:34:50' },
        { id: 'al-3', severity: 'High', status: 'Resolved', title: 'Chuỗi đầu vào bất thường tới /search (Đã chặn bởi Prepared Statement)', device: 'WEB-DMZ01', time: '08:18:05' },
        { id: 'al-4', severity: 'Medium', status: 'Open', title: 'Truy vấn DNS tên miền đáng ngờ từ PM01-PC08', device: 'DC01', time: '08:25:19' }
      ],
      forensics: {
        artifacts: [
          { id: 'art-1', name: 'auth_audit_20260416.log', sizeKB: 128, owner: 'root', modified: '2026-04-16 08:42:00 UTC+7', expectedSha256: 'a4b9e2c10f44883d92ab7c5e1100f3a9d84b1c2e7710a9e4b52c3f6e90d112ab', tampered: false, notes: 'Nhật ký xác thực máy chủ DC01 (mô phỏng)' },
          { id: 'art-2', name: 'portal_config_sample.json', sizeKB: 14, owner: 'web_svc', modified: '2026-04-16 08:19:12 UTC+7', expectedSha256: '7c31d8f9e4012ab55c82e7b90a14d2f6e118b3c09d44f2a7c8910e3b55a204cd', tampered: true, notes: 'Tệp cấu hình mẫu nghi bị sửa đổi trái phép — mã băm không khớp!' },
          { id: 'art-3', name: 'backup_manifest_321.txt', sizeKB: 6, owner: 'bk_svc', modified: '2026-04-16 02:05:00 UTC+7', expectedSha256: 'e902f4b1a7c8332d0194b7e5c62a8f31d4409b2c17e85a3f0612d9c4b77831ef', tampered: false, notes: 'Danh sách kiểm tra toàn vẹn bản sao lưu 3-2-1' }
        ],
        timeline: [
          { id: 'tl-1', time: '08:12:40', source: 'Firewall', event: 'Chặn quét cổng Telnet 23 từ 198.51.100.44', anomaly: false },
          { id: 'tl-2', time: '08:18:05', source: 'Web Log', event: 'Phát hiện đầu vào bất thường vào /search từ 203.0.113.77', anomaly: true },
          { id: 'tl-3', time: '08:19:12', source: 'File System', event: 'Tệp portal_config_sample.json thay đổi mtime ngoài khung bảo trì', anomaly: true },
          { id: 'tl-4', time: '08:25:19', source: 'DNS Log', event: 'PM01-PC08 truy vấn tên miền Phishing verify-prize-now.example', anomaly: true },
          { id: 'tl-5', time: '08:41:11', source: 'Auth Log', event: '14 lần đăng nhập sai liên tiếp vào admin.ops từ 198.51.100.91', anomaly: true },
          { id: 'tl-6', time: '08:45:00', source: 'Backup Log', event: 'Xác minh thành công bản sao lưu sạch 3-2-1', anomaly: false }
        ],
        custody: {
          caseId: 'CASE-2026-EDU-001',
          collector: 'SOC Analyst (Mẫu)',
          collectedAt: '2026-04-16 09:00 UTC+7',
          storageLocation: 'Kho chứng cứ mô phỏng (Read-Only)',
          verified: true
        }
      },
      activityLog: [
        { time: '08:00:00', actor: 'SOC', message: 'Khởi tạo môi trường mô phỏng Secure Smart School (secure-school.example — 100% dữ liệu giả lập).' }
      ]
    };
  }

  // ---- Pure Defensive Auditors & Evaluators ----

  function ipMatchesCidr(ip, filter) {
    if (!filter || filter === 'Any' || filter === '*') return true;
    if (filter === ip) return true;
    if (filter.includes('/')) {
      const [net, cStr] = filter.split('/');
      const cidr = parseInt(cStr, 10);
      const toInt = s => {
        const p = String(s || '').split('.').map(Number);
        if (p.length !== 4 || p.some(x => isNaN(x) || x < 0 || x > 255)) return null;
        return (((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0);
      };
      const a = toInt(ip), b = toInt(net);
      if (a === null || b === null || isNaN(cidr) || cidr < 0 || cidr > 32) return false;
      const mask = cidr === 0 ? 0 : ((0xffffffff << (32 - cidr)) >>> 0);
      return ((a & mask) >>> 0) === ((b & mask) >>> 0);
    }
    return false;
  }

  function evaluateFirewallPacket(state, dir, proto, port, srcIp, dstIp) {
    const p = port === 'Any' ? 'Any' : Number(port);
    const pr = String(proto || 'TCP').toUpperCase();
    for (const r of state.firewall.rules) {
      if (!r.enabled) continue;
      if (r.dir !== dir) continue;
      if (r.proto !== 'Any' && r.proto.toUpperCase() !== pr) continue;
      if (r.port !== 'Any' && Number(r.port) !== p) continue;
      if (!ipMatchesCidr(srcIp, r.src)) continue;
      if (!ipMatchesCidr(dstIp, r.dst)) continue;
      return {
        allowed: r.action === 'Allow',
        action: r.action,
        matchedRule: r.name,
        reason: `Khớp luật #${r.id} "${r.name}" (${r.dir} ${r.proto}/${r.port} ${r.src} → ${r.dst}) ⇒ ${r.action.toUpperCase()}.`
      };
    }
    const def = dir === 'Inbound' ? state.firewall.defaultInbound : state.firewall.defaultOutbound;
    return {
      allowed: def === 'Allow',
      action: def,
      matchedRule: `Default ${dir} Policy`,
      reason: `Không khớp luật tường minh nào ⇒ Áp dụng chính sách mặc định ${dir}: ${def.toUpperCase()}.`
    };
  }

  function auditFirewallRules(state) {
    const issues = [];
    const seen = new Set();
    for (const r of state.firewall.rules) {
      if (!r.enabled) continue;
      const sig = `${r.dir}|${r.proto}|${r.port}|${r.src}|${r.dst}`;
      if (seen.has(sig)) issues.push(`Luật trùng lặp: "${r.name}" trùng khớp hoàn toàn với luật phía trên.`);
      seen.add(sig);
      if (r.action === 'Allow' && r.dir === 'Inbound' && r.src === 'Any' && (r.dst === 'Any' || r.port === 'Any')) {
        issues.push(`Luật quá rộng nguy hiểm: "${r.name}" cho phép Inbound từ Any tới Any!`);
      }
      if (r.action === 'Allow' && r.dir === 'Inbound' && r.src === 'Any' && [23, 3389, 5432, 3306, 445].includes(Number(r.port))) {
        issues.push(`Cổng nhạy cảm mở công khai: "${r.name}" mở cổng ${r.port} từ Any (Internet)!`);
      }
    }
    if (state.firewall.defaultInbound !== 'Block') {
      issues.push('Chính sách mặc định Inbound nên đặt là Block (Default-Deny).');
    }
    return { ok: issues.length === 0, issues };
  }

  function auditNetwork(state) {
    const nodes = state.network.nodes;
    const links = state.network.links;
    const issues = [];
    const recs = [];

    const ipMap = {};
    nodes.forEach(n => { if (n.ip) ipMap[n.ip] = (ipMap[n.ip] || 0) + 1; });
    Object.keys(ipMap).forEach(ip => {
      if (ipMap[ip] > 1) issues.push(`Trùng địa chỉ IP ${ip} giữa nhiều thiết bị.`);
    });

    const hasFw = nodes.some(n => n.type === 'firewall');
    const hasIdsIps = nodes.some(n => n.type === 'ids' || n.type === 'ips');
    const hasSoc = nodes.some(n => n.type === 'soc-server');
    const hasBk = nodes.some(n => n.type === 'backup-server');
    if (!hasFw) { issues.push('Thiếu Firewall biên bảo vệ mạng.'); recs.push('Thêm Firewall giữa Internet và mạng nội bộ.'); }
    if (!hasIdsIps) { issues.push('Thiếu cảm biến IDS hoặc IPS giám sát lưu lượng.'); recs.push('Bổ sung IPS Inline hoặc IDS Mirror.'); }
    if (!hasSoc) { recs.push('Bổ sung máy chủ SOC/SIEM để lưu trữ và tương quan nhật ký tập trung.'); }
    if (!hasBk) { recs.push('Bổ sung Backup Server tuân thủ quy tắc sao lưu 3-2-1.'); }

    // Check DB or DC mistakenly placed in DMZ
    nodes.forEach(n => {
      if ((n.type === 'db-server' || n.type === 'dc') && n.zone === 'DMZ') {
        issues.push(`Cấu hình nguy hiểm: "${n.name}" không được đặt trong vùng DMZ!`);
        recs.push(`Chuyển "${n.name}" vào vùng Internal (VLAN 10).`);
      }
    });

    // Check VLAN segmentation
    const vlans = new Set(nodes.filter(n => n.vlan > 0).map(n => n.vlan));
    if (vlans.size < 3) {
      issues.push('Mạng phân đoạn chưa đủ (ít hơn 3 VLAN) — nguy cơ lan rộng sự cố ngang.');
      recs.push('Tách tối thiểu VLAN Máy chủ, VLAN Người dùng/Phòng máy, VLAN DMZ và VLAN Wi-Fi khách.');
    }

    // Check isolated / unlinked devices
    const unlinked = nodes.filter(n => !links.some(l => l.from === n.id || l.to === n.id));
    if (unlinked.length) {
      issues.push(`Thiết bị chưa nối dây: ${unlinked.map(x => x.name).join(', ')}.`);
    }

    const score = Math.max(0, 100 - issues.length * 18);
    return { ok: issues.length === 0, score, issues, recommendations: recs };
  }

  function auditDbSecurity(state) {
    const issues = [];
    if (!state.dbSec.rlsEnabled) issues.push('Row Level Security (RLS) đang TẮT — người dùng có thể truy cập hàng dữ liệu ngoài phạm vi!');
    if (!state.dbSec.apiProxyProtected) issues.push('API truy cập DB chưa bảo vệ khóa đặc quyền phía máy chủ!');
    if (!state.dbSec.encryptedBackup) issues.push('Bản sao lưu cơ sở dữ liệu chưa bật mã hóa!');
    if (state.dbSec.dataCorrupted) issues.push('Dữ liệu mẫu đang bị hỏng/xóa — cần phục hồi từ bản sao lưu gần nhất!');
    for (const acc of state.dbSec.accounts) {
      if (acc.isAppAccount && (acc.privileges.includes('DROP') || acc.privileges.includes('ALTER') || acc.privileges.includes('DELETE'))) {
        issues.push(`Tài khoản ứng dụng "${acc.name}" có quyền quá rộng (${acc.privileges.join(', ')}) — vi phạm nguyên tắc đặc quyền tối thiểu!`);
      }
      if (acc.role === 'Admin' && !acc.mfa) {
        issues.push(`Tài khoản quản trị "${acc.name}" chưa bật MFA!`);
      }
    }
    return { ok: issues.length === 0, score: Math.max(0, 100 - issues.length * 20), issues };
  }

  function simulateRlsQuery(state, actorRole, actorId) {
    if (state.dbSec.dataCorrupted) return { ok: false, rows: [], note: 'Dữ liệu bảng đang bị hỏng — hãy thực hiện Restore từ Backup!' };
    if (!state.dbSec.rlsEnabled || actorRole === 'Admin' || actorRole === 'Teacher') {
      return {
        ok: true,
        rows: state.dbSec.sampleRows,
        note: !state.dbSec.rlsEnabled
          ? `⚠️ RLS ĐANG TẮT: Tài khoản ${actorRole} (${actorId}) đọc được TOÀN BỘ ${state.dbSec.sampleRows.length} bản ghi của học sinh khác!`
          : `✅ Vai trò ${actorRole} được phép xem toàn bộ ${state.dbSec.sampleRows.length} bản ghi lớp phụ trách.`
      };
    }
    const filtered = state.dbSec.sampleRows.filter(r => r.ownerId === actorId);
    return {
      ok: true,
      rows: filtered,
      note: `✅ RLS BẬT (owner_id = '${actorId}'): Chỉ trả về đúng ${filtered.length} bản ghi thuộc về chính chủ.`
    };
  }

  function evaluateWebSecPosture(state) {
    const w = state.webSec;
    const checks = [
      { key: 'parameterizedQueries', ok: !!w.parameterizedQueries, label: 'Truy vấn tham số hóa (Chống SQLi)' },
      { key: 'outputEncoding', ok: !!w.outputEncoding, label: 'Mã hóa đầu ra (Chống XSS)' },
      { key: 'csrfToken', ok: !!w.csrfToken, label: 'Anti-CSRF Token' },
      { key: 'cookieHttpOnly', ok: !!w.cookieHttpOnly, label: 'Cookie HttpOnly' },
      { key: 'cookieSecure', ok: !!w.cookieSecure, label: 'Cookie Secure (HTTPS)' },
      { key: 'cookieSameSite', ok: w.cookieSameSite === 'Lax' || w.cookieSameSite === 'Strict', label: 'Cookie SameSite (Lax/Strict)' },
      { key: 'cspEnabled', ok: !!w.cspEnabled, label: 'Content Security Policy (CSP)' },
      { key: 'corsOrigin', ok: w.corsOrigin && w.corsOrigin !== '*', label: 'CORS Allowlist (Không dùng *)' },
      { key: 'rateLimitPerMin', ok: Number(w.rateLimitPerMin) > 0 && Number(w.rateLimitPerMin) <= 120, label: 'Rate Limiting (≤ 120 req/phút)' },
      { key: 'apiKeyOnServer', ok: !!w.apiKeyOnServer, label: 'API Key bảo vệ phía máy chủ (Không lộ Frontend)' }
    ];
    const passed = checks.filter(c => c.ok).length;
    return { score: Math.round((passed / checks.length) * 100), passed, total: checks.length, checks };
  }

  function evaluateEduWebsite(state) {
    const e = state.eduWebEval;
    const items = [
      ['authMfa', 'Hệ thống đăng nhập mạnh & MFA', 'Bắt buộc mật khẩu dài + MFA cho Admin/Giáo viên.'],
      ['rbacStrict', 'Phân quyền Admin / Giáo viên / Học sinh (RBAC)', 'Kiểm tra vai trò nghiêm ngặt ở phía máy chủ.'],
      ['dbLeastPriv', 'Bảo mật cơ sở dữ liệu (Đặc quyền tối thiểu)', 'Không dùng tài khoản siêu quản trị cho ứng dụng web.'],
      ['rlsPolicy', 'Row Level Security (RLS)', 'Mỗi học sinh chỉ đọc được dữ liệu thuộc về mình.'],
      ['apiRateLimit', 'Bảo mật API & Giới hạn tần suất', 'Chống lạm dụng endpoint đăng nhập và truy vấn.'],
      ['apiKeyServerSide', 'Quản lý API Key phía máy chủ', 'Tuyệt đối không lộ khóa API nhạy cảm trong HTML/JS.'],
      ['piiProtected', 'Bảo vệ dữ liệu cá nhân (PII)', 'Ẩn danh dữ liệu mẫu, không phơi bày thông tin riêng tư.'],
      ['inputValidation', 'Kiểm tra đầu vào & Prepared Statements', 'Chặn SQLi và dữ liệu sai định dạng từ gốc.'],
      ['httpsHsts', 'Cấu hình HTTPS (TLS 1.3) & HSTS', 'Mã hóa toàn bộ đường truyền, chống hạ cấp HTTP.'],
      ['sessionSecure', 'Quản lý phiên, Cookie an toàn, XSS/CSRF', 'Bật HttpOnly, Secure, SameSite, CSP và CSRF Token.'],
      ['backup321', 'Sao lưu dữ liệu 3-2-1 & Kiểm thử phục hồi', 'Có bản sao lưu mã hóa ngoại tuyến và diễn tập Restore.'],
      ['accessMonitoring', 'Giám sát truy cập & Cảnh báo SOC', 'Ghi nhật ký xác thực, hành động nhạy cảm và cảnh báo bất thường.']
    ];
    const passed = items.filter(([k]) => !!e[k]).length;
    return {
      score: Math.round((passed / items.length) * 100),
      passed,
      total: items.length,
      items: items.map(([k, title, desc]) => ({ key: k, title, desc, ok: !!e[k] }))
    };
  }

  // ---- Reactive Manager + Undo/Redo + IndexedDB ----
  const DB_NAME = 'codehub_cyber_lab_v1';
  const STORE_NAME = 'snapshots';
  const listeners = new Set();
  let state = createSecureSchoolPreset();
  const undoStack = [];
  const redoStack = [];
  const MAX_HISTORY = 40;

  function notify(tag) {
    listeners.forEach(fn => { try { fn(state, tag || 'update'); } catch (e) {} });
    saveToIndexedDB();
  }

  function pushUndo() {
    undoStack.push(deepClone(state));
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack.length = 0;
  }

  function mutate(actor, msg, fn) {
    pushUndo();
    const out = fn(state);
    if (msg) {
      state.activityLog.unshift({ time: nowTime(), actor: actor || 'Analyst', message: msg });
      if (state.activityLog.length > 80) state.activityLog.pop();
    }
    notify('mutate');
    return out;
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
    state = createSecureSchoolPreset();
    notify('reset');
    return state;
  }

  function exportJson() {
    return JSON.stringify({ format: 'codehub-cyber-lab', version: 1, exportedAt: new Date().toISOString(), state }, null, 2);
  }

  function importJson(text) {
    try {
      const parsed = JSON.parse(text);
      const next = parsed && parsed.state ? parsed.state : parsed;
      if (!next || !next.network || !next.firewall || !next.dbSec || !next.webSec) {
        return { ok: false, error: 'Tệp JSON không đúng định dạng dự án Cybersecurity Lab.' };
      }
      pushUndo();
      state = next;
      notify('import');
      return { ok: true };
    } catch (e) {
      return { ok: false, error: 'Lỗi đọc JSON: ' + e.message };
    }
  }

  function openDb(cb) {
    if (typeof indexedDB === 'undefined') return cb(null);
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) req.result.createObjectStore(STORE_NAME);
      };
      req.onsuccess = () => cb(req.result);
      req.onerror = () => cb(null);
    } catch (e) { cb(null); }
  }

  function saveToIndexedDB() {
    openDb(db => {
      if (!db) return;
      try { db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(deepClone(state), 'current'); } catch (e) {}
    });
  }

  function loadFromIndexedDB(cb) {
    openDb(db => {
      if (!db) return cb && cb(false);
      try {
        const req = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get('current');
        req.onsuccess = () => {
          if (req.result && req.result.network && req.result.firewall) {
            state = req.result;
            notify('loaded');
            cb && cb(true);
          } else cb && cb(false);
        };
        req.onerror = () => cb && cb(false);
      } catch (e) { cb && cb(false); }
    });
  }

  global.CyberLabState = {
    NETWORK_DEVICE_TYPES,
    createSecureSchoolPreset,
    getState: () => state,
    mutate,
    undo,
    redo,
    canUndo: () => undoStack.length > 0,
    canRedo: () => redoStack.length > 0,
    resetToPreset,
    exportJson,
    importJson,
    loadFromIndexedDB,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    evaluateFirewallPacket: (d, pr, pt, s, ds) => evaluateFirewallPacket(state, d, pr, pt, s, ds),
    evaluateFirewallPacketOn: evaluateFirewallPacket,
    auditFirewallRules: () => auditFirewallRules(state),
    auditFirewallRulesOn: auditFirewallRules,
    auditNetwork: () => auditNetwork(state),
    auditNetworkOn: auditNetwork,
    auditDbSecurity: () => auditDbSecurity(state),
    auditDbSecurityOn: auditDbSecurity,
    simulateRlsQuery: (role, id) => simulateRlsQuery(state, role, id),
    evaluateWebSecPosture: () => evaluateWebSecPosture(state),
    evaluateEduWebsite: () => evaluateEduWebsite(state)
  };
})(typeof window !== 'undefined' ? window : globalThis);
