/* Học viện CodeHub — System Security Toolkit (20 Công cụ Hỗ trợ Học tập Cục bộ — scripts/iss-toolkit.js)
 * Hoạt động 100% offline trên trình duyệt — Sử dụng Web Crypto API — KHÔNG gửi dữ liệu ra ngoài, KHÔNG thu thập mật khẩu/API Key thật.
 */
(function (global) {
  'use strict';

  // Pure JS SHA-256 fallback + Web Crypto SHA-256
  function rotr(n, x) { return (x >>> n) | (x << (32 - n)); }
  function sha256Pure(ascii) {
    const utf8 = unescape(encodeURIComponent(String(ascii || '')));
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const msgLen = utf8.length;
    const bitLen = msgLen * 8;
    const bytes = [];
    for (let i = 0; i < msgLen; i++) bytes.push(utf8.charCodeAt(i));
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    bytes.push((hi>>>24)&255,(hi>>>16)&255,(hi>>>8)&255,hi&255,(lo>>>24)&255,(lo>>>16)&255,(lo>>>8)&255,lo&255);

    const W = new Array(64);
    for (let i = 0; i < bytes.length; i += 64) {
      for (let t = 0; t < 16; t++) {
        const j = i + t * 4;
        W[t] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0;
      }
      for (let t = 16; t < 64; t++) {
        const s0 = (rotr(7,W[t-15]) ^ rotr(18,W[t-15]) ^ (W[t-15]>>>3))>>>0;
        const s1 = (rotr(17,W[t-2]) ^ rotr(19,W[t-2]) ^ (W[t-2]>>>10))>>>0;
        W[t] = (W[t-16] + s0 + W[t-7] + s1)>>>0;
      }
      let [a,b,c,d,e,f,g,h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = (rotr(6,e) ^ rotr(11,e) ^ rotr(25,e))>>>0;
        const ch = ((e & f) ^ ((~e) & g))>>>0;
        const t1 = (h + S1 + ch + K[t] + W[t])>>>0;
        const S0 = (rotr(2,a) ^ rotr(13,a) ^ rotr(22,a))>>>0;
        const maj = ((a & b) ^ (a & c) ^ (b & c))>>>0;
        const t2 = (S0 + maj)>>>0;
        h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
      }
      H = [(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
    }
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  }

  function randInt(max) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return arr[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  // 1. Password Strength Checker
  const WEAK_LIST = new Set(['123456','12345678','password','admin','admin123','qwerty','111111','matkhau','hocsinh123']);
  function checkPasswordStrength(samplePw) {
    const s = String(samplePw || '');
    const warnings = [];
    if (s.length < 12) warnings.push('Độ dài < 12 ký tự (NIST SP 800-63B khuyến nghị ≥ 12–16 ký tự).');
    if (WEAK_LIST.has(s.toLowerCase())) warnings.push('Trùng mật khẩu yếu phổ biến cực kỳ nguy hiểm!');
    if (/1234|abcd|qwerty|0000/i.test(s)) warnings.push('Chứa chuỗi ký tự tuần tự dễ đoán.');
    let pool = 0;
    if (/[a-z]/.test(s)) pool += 26;
    if (/[A-Z]/.test(s)) pool += 26;
    if (/[0-9]/.test(s)) pool += 10;
    if (/[^A-Za-z0-9]/.test(s)) pool += 32;
    const entropyBits = s.length && pool ? Math.round(s.length * Math.log2(pool)) : 0;
    let score = Math.min(100, Math.round(entropyBits * 1.15));
    if (WEAK_LIST.has(s.toLowerCase())) score = Math.min(score, 10);
    if (s.length < 8) score = Math.min(score, 25);
    const level = score >= 80 ? 'Rất mạnh' : (score >= 60 ? 'Mạnh' : (score >= 35 ? 'Trung bình' : 'Yếu'));
    return { length: s.length, entropyBits, score, level, warnings };
  }

  // 2. Password Generator (CSPRNG)
  function generatePassword(length, useSymbols) {
    const len = Math.max(8, Math.min(64, parseInt(length, 10) || 16));
    const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' + (useSymbols !== false ? '!@#$%^&*()-_=+' : '');
    let out = '';
    for (let i = 0; i < len; i++) out += alphabet[randInt(alphabet.length)];
    return out;
  }

  // 3. Passphrase Generator
  const WORDS = ['HaiDang','BienXanh','RungThong','SaoBang','NuiCao','MayTrang','NgocTrai','ThienHa','TriThuc','AnToan','KienTruc','BaoMat','VungVang','BinhMinh','PhuongHoang','TinhVan'];
  function generatePassphrase(wordCount) {
    const n = Math.max(3, Math.min(8, parseInt(wordCount, 10) || 4));
    const list = [];
    for (let i = 0; i < n; i++) list.push(WORDS[randInt(WORDS.length)]);
    return list.join('-') + '-' + String(10 + randInt(90));
  }

  // 4. SHA-256 Hash Calculator
  async function sha256Hex(text) {
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      const buf = new TextEncoder().encode(String(text || ''));
      const digest = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return sha256Pure(String(text || ''));
  }

  // 5. File Integrity Checker
  async function verifyFileIntegrity(content, expectedHashHex) {
    const actual = await sha256Hex(content);
    const cleanExp = String(expectedHashHex || '').trim().toLowerCase();
    const matched = actual === cleanExp;
    return { actualHash: actual, expectedHash: cleanExp, matched, verdict: matched ? 'TOÀN VẸN HỢP LỆ (SHA-256 khớp 100%)' : 'CẢNH BÁO: Nội dung đã bị thay đổi hoặc mã băm không khớp!' };
  }

  // 6. Permission Calculator (Linux chmod + Windows NTFS Effective)
  function calcPermissions(ownerDigit, groupDigit, othersDigit, ntfsOpts) {
    const toRwx = d => ((d & 4) ? 'r' : '-') + ((d & 2) ? 'w' : '-') + ((d & 1) ? 'x' : '-');
    const u = Math.max(0, Math.min(7, parseInt(ownerDigit, 10) || 0));
    const g = Math.max(0, Math.min(7, parseInt(groupDigit, 10) || 0));
    const o = Math.max(0, Math.min(7, parseInt(othersDigit, 10) || 0));
    const octal = `0${u}${g}${o}`;
    const symbolic = toRwx(u) + toRwx(g) + toRwx(o);
    const n = ntfsOpts || {};
    const ntfsEffective = n.explicitDeny ? 'DENIED (Explicit Deny ưu tiên cao nhất)' : (n.groupAllow ? (n.inheritEveryone ? 'Allow + CẢNH BÁO kế thừa Everyone!' : 'Allow theo Nhóm bảo mật chuẩn') : 'Implicit Deny (Không có ACE cho phép)');
    return { octal, symbolic, worldAccessible: o > 0, safeForSecrets: g === 0 && o === 0, ntfsEffective };
  }

  // 7. RBAC Designer
  function designRbacMatrix(roleName, grantedPerms) {
    const perms = Array.isArray(grantedPerms) ? grantedPerms : [];
    const warnings = [];
    if (roleName === 'Student' && perms.some(p => /write|delete|admin|grade:edit/i.test(p))) {
      warnings.push('VI PHẠM LEAST PRIVILEGE: Học sinh được cấp quyền ghi/sửa điểm hoặc quản trị!');
    }
    if (roleName === 'Teacher' && perms.some(p => /system:config|iam:manage|db:drop/i.test(p))) {
      warnings.push('THỪA QUYỀN: Giáo viên không cần quyền cấu hình hệ thống hoặc xóa bảng CSDL.');
    }
    return { role: roleName, permissions: perms, leastPrivilegeOk: warnings.length === 0, warnings };
  }

  // 8. RLS Policy Simulator
  function simulateRlsPolicy(cfg) {
    const rlsOn = cfg.rlsEnabled !== false;
    if (!rlsOn) return { allowed: true, safe: false, note: 'NGUY HIỂM: RLS đang TẮT — mọi vai trò kể cả anon đều truy cập toàn bộ bản ghi!' };
    if (cfg.actorRole === 'anon') return { allowed: false, safe: true, note: 'RLS CHẶN: Khách chưa đăng nhập không vượt qua được điều kiện auth.uid().' };
    if (cfg.actorRole === 'Student') {
      const ok = cfg.operation === 'SELECT' && cfg.actorId === cfg.rowOwnerId;
      return { allowed: ok, safe: true, note: ok ? 'RLS CHO PHÉP: Học sinh đọc đúng bản ghi của chính mình.' : 'RLS CHẶN: Học sinh không đọc/sửa được bản ghi của người khác hoặc sửa điểm.' };
    }
    if (cfg.actorRole === 'Teacher') {
      const ok = cfg.actorClass === cfg.rowClass;
      return { allowed: ok, safe: true, note: ok ? 'RLS CHO PHÉP: Giáo viên thao tác đúng lớp được phân công.' : 'RLS CHẶN: Lớp không thuộc phạm vi phân công của giáo viên.' };
    }
    return { allowed: true, safe: true, note: 'RLS CHO PHÉP Admin theo chính sách quản trị kèm Audit Log.' };
  }

  // 9. Database Permission Checker
  function checkDbPermissions(accountRole, privileges, hasGrantOption) {
    const privs = Array.isArray(privileges) ? privileges : [];
    const issues = [];
    if (accountRole === 'AppService' && (privs.includes('DROP') || privs.includes('ALTER') || privs.includes('SUPERUSER'))) {
      issues.push('Tài khoản ứng dụng Web không được giữ quyền DDL (DROP/ALTER) hoặc SUPERUSER!');
    }
    if (accountRole === 'ReadOnly' && privs.some(p => p !== 'SELECT')) {
      issues.push('Tài khoản báo cáo ReadOnly đang có quyền thay đổi dữ liệu!');
    }
    if (hasGrantOption) issues.push('WITH GRANT OPTION tiềm ẩn nguy cơ phát tán quyền mất kiểm soát.');
    return { compliant: issues.length === 0, issues };
  }

  // 10. API Permission Simulator
  function simulateApiRequest(req) {
    if (!req.hasValidJwt) return { status: 401, allowed: false, message: '401 Unauthorized — Thiếu hoặc sai chữ ký Bearer JWT.' };
    if (Number(req.requestsPerMin) > Number(req.rateLimit || 60)) return { status: 429, allowed: false, message: '429 Too Many Requests — Vượt ngưỡng Rate Limiting.' };
    if (req.actorRole === 'Student' && (req.method !== 'GET' || req.actorId !== req.resourceOwnerId)) {
      return { status: 403, allowed: false, message: '403 Forbidden (Chống BOLA/RBAC) — Không có quyền thao tác tài nguyên này.' };
    }
    return { status: 200, allowed: true, message: '200 OK — Yêu cầu API hợp lệ, đúng quyền và trong ngưỡng tần suất.' };
  }

  // 11. Token Lifetime Simulator
  function simulateTokenLifecycle(ttlMinutes, elapsedMinutes, isRevoked) {
    const ttl = Number(ttlMinutes) || 15;
    const elapsed = Number(elapsedMinutes) || 0;
    if (isRevoked) return { valid: false, status: 'REVOKED', advice: 'Token đã bị thu hồi tức thì trong danh sách chặn phiên.' };
    if (elapsed >= ttl) return { valid: false, status: 'EXPIRED', advice: `Token đã hết hạn (${elapsed}p ≥ ${ttl}p) — cần dùng Refresh Token xoay vòng.` };
    return { valid: true, status: 'ACTIVE', remainingMin: ttl - elapsed, advice: ttl <= 30 ? 'TTL ngắn hạn đạt chuẩn an toàn (5–30 phút).' : 'Cảnh báo: Access Token có TTL quá dài, nên rút ngắn xuống ≤ 15–30 phút.' };
  }

  // 12. Secret Management Simulator
  function scanMockSecrets(codeSample, gitignoreText) {
    const code = String(codeSample || '');
    const gi = String(gitignoreText || '');
    const findings = [];
    if (/(VITE_|NEXT_PUBLIC_|REACT_APP_)[A-Z0-9_]*(SECRET|PRIVATE|SERVICE_ROLE|API_KEY)/i.test(code)) {
      findings.push('CRITICAL: Đặt khóa bí mật trong biến môi trường Frontend (`VITE_` / `NEXT_PUBLIC_`) làm lộ khóa trong bundle JS!');
    }
    if (/service_role|PRIVATE KEY|MOCK_SECRET_KEY|password\s*=\s*['"][^'"]{4,}/i.test(code)) {
      findings.push('HIGH: Phát hiện chuỗi khóa/mật khẩu nhúng cứng (Hardcoded Secret) trong mã nguồn mẫu!');
    }
    if (!/^\s*\.env\b/m.test(gi)) {
      findings.push('MEDIUM: Tệp `.gitignore` chưa có dòng chặn `.env`!');
    }
    return { clean: findings.length === 0, findings };
  }

  // 13. Firewall Rule Simulator
  function simulateFirewallRule(rule) {
    const warnings = [];
    if (rule.action === 'Allow' && rule.dir === 'Inbound' && rule.src === 'Any' && (rule.port === 'Any' || Number(rule.port) === 3389 || Number(rule.port) === 5432 || Number(rule.port) === 3306 || Number(rule.port) === 22)) {
      warnings.push(`NGUY HIỂM: Mở công khai Inbound từ Any tới cổng ${rule.port} (Quản trị / CSDL)!`);
    }
    return { safe: warnings.length === 0, warnings };
  }

  // 14. Network Security Designer
  function evaluateNetworkZones(zones) {
    const z = zones || {};
    const issues = [];
    if (!z.webInDmz) issues.push('Web Server tiếp xúc Internet cần đặt trong vùng đệm DMZ.');
    if (!z.dbInPrivateVlan) issues.push('Database Server bắt buộc đặt trong Private VLAN không kết nối thẳng Internet.');
    if (!z.guestWifiIsolated) issues.push('Mạng Wi-Fi khách/học sinh chưa được tách khỏi VLAN máy chủ & hành chính.');
    return { score: Math.max(0, 100 - issues.length * 30), ok: issues.length === 0, issues };
  }

  // 15. Risk Matrix Calculator (5 × 5)
  function calcRisk5x5(likelihood, impact, controlReductionPct) {
    const l = Math.max(1, Math.min(5, parseInt(likelihood, 10) || 1));
    const i = Math.max(1, Math.min(5, parseInt(impact, 10) || 1));
    const inherent = l * i;
    const red = Math.max(0, Math.min(85, Number(controlReductionPct) || 0));
    const residual = Math.max(1, Math.round(inherent * (1 - red / 100)));
    const classify = s => s >= 17 ? 'Critical' : (s >= 11 ? 'High' : (s >= 5 ? 'Medium' : 'Low'));
    return { likelihood: l, impact: i, inherentScore: inherent, inherentLevel: classify(inherent), residualScore: residual, residualLevel: classify(residual) };
  }

  // 16. Security Baseline Checker
  function checkOsBaseline(checksObj) {
    const vals = Object.values(checksObj || {});
    const total = Math.max(1, vals.length);
    const passed = vals.filter(Boolean).length;
    const score = Math.round((passed / total) * 100);
    return { passed, total, score, status: score >= 90 ? 'Đạt chuẩn Hardening' : (score >= 70 ? 'Cần bổ sung' : 'Rủi ro cao') };
  }

  // 17. Backup Capacity Calculator
  function calcBackupStorage(fullSizeGb, dailyChangePct, retentionWeeks) {
    const full = Math.max(1, Number(fullSizeGb) || 100);
    const chg = Math.max(1, Math.min(100, Number(dailyChangePct) || 10)) / 100;
    const weeks = Math.max(1, Math.min(52, parseInt(retentionWeeks, 10) || 4));
    const weeklyIncGb = full + (6 * full * chg); // 1 Full + 6 Incrementals
    const weeklyDiffGb = full + ((1 + 2 + 3 + 4 + 5 + 6) * full * chg); // Cumulative Differentials
    return {
      fullGb: full,
      retentionWeeks: weeks,
      totalIncrementalStrategyGb: Math.round(weeklyIncGb * weeks * 10) / 10,
      totalDifferentialStrategyGb: Math.round(weeklyDiffGb * weeks * 10) / 10
    };
  }

  // 18. RPO and RTO Calculator
  function calcRpoRto(backupIntervalMin, targetRpoMin, standbyMode, targetRtoMin) {
    const actualRpo = Math.max(1, Number(backupIntervalMin) || 60);
    const estRto = standbyMode === 'Hot Standby' ? 5 : (standbyMode === 'Warm Standby' ? 35 : 240);
    const rpoMet = actualRpo <= Number(targetRpoMin || 30);
    const rtoMet = estRto <= Number(targetRtoMin || 60);
    return { actualRpoMin: actualRpo, estRtoMin: estRto, rpoMet, rtoMet, overallCompliant: rpoMet && rtoMet };
  }

  // 19. Security Checklist Generator
  function generateSecurityChecklist(systemType) {
    const base = [
      'Bật MFA chống Phishing cho 100% tài khoản Quản trị (Admin)',
      'Áp dụng Đặc quyền tối thiểu (Least Privilege) & khóa tài khoản không còn sử dụng',
      'Bật mã hóa TLS 1.3 trên đường truyền & AES-256 khi lưu trữ',
      'Đặt 100% khóa bí mật / API Key trả phí ở Backend Secret Manager / Edge Function',
      'Thiết lập sao lưu 3-2-1 kèm khóa bất biến (Immutable WORM) & diễn tập Restore'
    ];
    if (systemType === 'Supabase / Web App') {
      base.push(
        'Bật ENABLE ROW LEVEL SECURITY (USING + WITH CHECK) trên 100% bảng schema public',
        'Tuyệt đối KHÔNG đưa khóa service_role xuống mã HTML/JS trình duyệt',
        'Sử dụng Prepared Statements, Output Encoding, CSP và Cookie HttpOnly/Secure/SameSite'
      );
    } else if (systemType === 'Windows Server / AD') {
      base.push(
        'Phân tầng quản trị Tier 0 / Tier 1 / Tier 2 và bật GPO chặn đăng nhập xuôi tầng',
        'Triển khai Windows LAPS, gMSA, tắt SMBv1/Print Spooler và chặn RDP 3389 từ Internet'
      );
    } else {
      base.push(
        'Bật Block Public Access trên mọi Cloud Storage Bucket & cấp Pre-signed URL ngắn hạn',
        'Kích hoạt cảnh báo ngân sách/chi phí bất thường & ghi nhật ký Control Plane tập trung'
      );
    }
    return base;
  }

  // 20. Security Audit Report Generator
  function generateAuditReport(assessmentResult, systemName) {
    const ev = assessmentResult || { total: 100, rankLabel: '5 sao – Xuất sắc', criticalWarnings: [], failedCriteria: [], disclaimer: '' };
    return [
      `# BÁO CÁO KIỂM ĐỊNH BẢO MẬT HỆ THỐNG THÔNG TIN (MÔ PHỎNG CODEHUB)`,
      `- **Hệ thống giả lập:** ${systemName || 'Secure Education & Smart School System'}`,
      `- **Tổng điểm kiểm định:** ${ev.total} / 100 điểm (${ev.rankLabel})`,
      `- **Trạng thái lỗi nghiêm trọng:** ${ev.criticalWarnings.length === 0 ? '0 lỗi Critical Blocker' : ev.criticalWarnings.length + ' CẢNH BÁO NGHIÊM TRỌNG!'}`,
      ``,
      `## 1. Cảnh báo Nghiêm trọng (Critical Blockers)`,
      ev.criticalWarnings.length ? ev.criticalWarnings.map(w => `- 🚨 ${w}`).join('\n') : '- ✅ Không phát hiện lỗi bảo mật chí mạng.',
      ``,
      `## 2. Các Nhóm Tiêu chí Cần Cải thiện`,
      ev.failedCriteria && ev.failedCriteria.length
        ? ev.failedCriteria.map(c => `- **${c.name}:** ${c.score}/${c.max} điểm — Cần tăng cường cấu hình đạt mức 5/5.`).join('\n')
        : '- ✅ Toàn bộ 20/20 nhóm tiêu chí đạt điểm tối đa 5/5.',
      ``,
      `> ${ev.disclaimer || 'Báo cáo phục vụ học tập nội bộ trên Học viện CodeHub.'}`
    ].join('\n');
  }

  const TOOLKIT_CATALOG = [
    { id: 'tk-01', name: '1. Password Strength Checker' },
    { id: 'tk-02', name: '2. Password Generator (CSPRNG)' },
    { id: 'tk-03', name: '3. Passphrase Generator' },
    { id: 'tk-04', name: '4. SHA-256 Hash Calculator' },
    { id: 'tk-05', name: '5. File Integrity Checker' },
    { id: 'tk-06', name: '6. Permission Calculator (Linux & NTFS)' },
    { id: 'tk-07', name: '7. RBAC Designer' },
    { id: 'tk-08', name: '8. RLS Policy Simulator' },
    { id: 'tk-09', name: '9. Database Permission Checker' },
    { id: 'tk-10', name: '10. API Permission Simulator' },
    { id: 'tk-11', name: '11. Token Lifetime Simulator' },
    { id: 'tk-12', name: '12. Secret Management Simulator' },
    { id: 'tk-13', name: '13. Firewall Rule Simulator' },
    { id: 'tk-14', name: '14. Network Security Designer' },
    { id: 'tk-15', name: '15. Risk Matrix Calculator (5×5)' },
    { id: 'tk-16', name: '16. Security Baseline Checker' },
    { id: 'tk-17', name: '17. Backup Capacity Calculator' },
    { id: 'tk-18', name: '18. RPO & RTO Calculator' },
    { id: 'tk-19', name: '19. Security Checklist Generator' },
    { id: 'tk-20', name: '20. Security Audit Report Generator' }
  ];

  global.IssSecurityToolkit = {
    TOOLKIT_CATALOG,
    sha256Pure,
    sha256Hex,
    checkPasswordStrength,
    generatePassword,
    generatePassphrase,
    verifyFileIntegrity,
    calcPermissions,
    designRbacMatrix,
    simulateRlsPolicy,
    checkDbPermissions,
    simulateApiRequest,
    simulateTokenLifecycle,
    scanMockSecrets,
    simulateFirewallRule,
    evaluateNetworkZones,
    calcRisk5x5,
    checkOsBaseline,
    calcBackupStorage,
    calcRpoRto,
    generateSecurityChecklist,
    generateAuditReport
  };
})(typeof window !== 'undefined' ? window : globalThis);
