/* ============================================================================
   HỌC VIỆN CODEHUB — CRYPTOGRAPHY LAB, PASSWORD LAB & 15-TOOL SECURITY TOOLKIT
   100% Client-Side Local Execution — Uses Web Crypto API (crypto.subtle)
   Zero External Network Requests — Zero Storage/Transmission of User Inputs
   ============================================================================ */
(function (global) {
  'use strict';

  // ---- 1. Historical Ciphers (Educational Only) ----
  function caesar(text, shift, decrypt) {
    const s = ((decrypt ? -Number(shift || 0) : Number(shift || 0)) % 26 + 26) % 26;
    return String(text || '').replace(/[A-Za-z]/g, ch => {
      const base = ch <= 'Z' ? 65 : 97;
      return String.fromCharCode(((ch.charCodeAt(0) - base + s) % 26) + base);
    });
  }

  function vigenere(text, key, decrypt) {
    const cleanKey = String(key || 'CODEHUB').toUpperCase().replace(/[^A-Z]/g, '') || 'CODEHUB';
    let ki = 0;
    return String(text || '').replace(/[A-Za-z]/g, ch => {
      const base = ch <= 'Z' ? 65 : 97;
      const k = cleanKey.charCodeAt(ki++ % cleanKey.length) - 65;
      const delta = decrypt ? (26 - k) : k;
      return String.fromCharCode(((ch.charCodeAt(0) - base + delta) % 26) + base);
    });
  }

  // ---- 2. Pure JS SHA-256 Fallback + Web Crypto API SHA-256 ----
  function sha256Pure(inputStr) {
    const utf8 = unescape(encodeURIComponent(String(inputStr || '')));
    const bytes = [];
    for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));
    return sha256BytesPure(bytes);
  }

  function sha256BytesPure(bytes) {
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
    const msg = bytes.slice();
    const bitLen = msg.length * 8;
    msg.push(0x80);
    while ((msg.length % 64) !== 56) msg.push(0);
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    msg.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
    msg.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    const rotr = (n, x) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < msg.length; i += 64) {
      const W = new Array(64);
      for (let t = 0; t < 16; t++) {
        W[t] = ((msg[i + t * 4] << 24) | (msg[i + t * 4 + 1] << 16) | (msg[i + t * 4 + 2] << 8) | msg[i + t * 4 + 3]) >>> 0;
      }
      for (let t = 16; t < 64; t++) {
        const s0 = (rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3)) >>> 0;
        const s1 = (rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10)) >>> 0;
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = (rotr(6, e) ^ rotr(11, e) ^ rotr(25, e)) >>> 0;
        const ch = ((e & f) ^ ((~e) & g)) >>> 0;
        const temp1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
        const S0 = (rotr(2, a) ^ rotr(13, a) ^ rotr(22, a)) >>> 0;
        const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0; d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H = [(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
    }
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  }

  async function sha256Hex(data) {
    const subtle = typeof crypto !== 'undefined' && crypto.subtle;
    if (subtle && typeof TextEncoder !== 'undefined') {
      const buf = (data instanceof ArrayBuffer) ? data : (ArrayBuffer.isView(data) ? data.buffer : new TextEncoder().encode(String(data || '')));
      const digest = await subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    if (data instanceof ArrayBuffer) return sha256BytesPure(Array.from(new Uint8Array(data)));
    return sha256Pure(String(data || ''));
  }

  // ---- 3. Web Crypto API AES-256-GCM Encrypt/Decrypt (Sample Text) ----
  function bytesToB64(bytes) {
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return typeof btoa === 'function' ? btoa(bin) : Buffer.from(bytes).toString('base64');
  }
  function b64ToBytes(b64) {
    if (typeof atob === 'function') {
      const bin = atob(b64);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return arr;
    }
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }

  async function deriveAesKey(passphrase, saltBytes) {
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function aesGcmEncrypt(plaintext, passphrase) {
    if (typeof crypto === 'undefined' || !crypto.subtle) {
      return { ok: false, error: 'Trình duyệt hiện tại không hỗ trợ Web Crypto API (cần HTTPS hoặc localhost).' };
    }
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(String(passphrase || 'CodeHubDemoKey'), salt);
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(String(plaintext || '')));
    return {
      ok: true,
      algorithm: 'AES-256-GCM (PBKDF2-SHA256 100k)',
      saltB64: bytesToB64(salt),
      ivB64: bytesToB64(iv),
      cipherB64: bytesToB64(new Uint8Array(cipherBuf))
    };
  }

  async function aesGcmDecrypt(saltB64, ivB64, cipherB64, passphrase) {
    if (typeof crypto === 'undefined' || !crypto.subtle) {
      return { ok: false, error: 'Trình duyệt không hỗ trợ Web Crypto API.' };
    }
    try {
      const salt = b64ToBytes(saltB64);
      const iv = b64ToBytes(ivB64);
      const cipher = b64ToBytes(cipherB64);
      const key = await deriveAesKey(String(passphrase || ''), salt);
      const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
      return { ok: true, plaintext: new TextDecoder().decode(plainBuf) };
    } catch (e) {
      return { ok: false, error: 'Giải mã thất bại: sai khóa, sai IV hoặc bản mã đã bị chỉnh sửa (Auth Tag không hợp lệ)!' };
    }
  }

  // ---- 4. Educational RSA Modular Arithmetic Demo ----
  function modPow(base, exp, mod) {
    let r = 1n, b = BigInt(base) % BigInt(mod), e = BigInt(exp), m = BigInt(mod);
    while (e > 0n) {
      if (e & 1n) r = (r * b) % m;
      e >>= 1n;
      b = (b * b) % m;
    }
    return Number(r);
  }
  function rsaEduDemo(messageNum) {
    // Small primes strictly for teaching RSA mathematics (real RSA uses >= 2048-bit primes)
    const p = 61, q = 53, n = p * q, phi = (p - 1) * (q - 1), e = 17, d = 2753;
    const m = Math.max(1, Math.min(n - 1, parseInt(messageNum, 10) || 65));
    const c = modPow(m, e, n);
    const dec = modPow(c, d, n);
    return {
      p, q, n, phi, e, d, m, cipher: c, decrypted: dec,
      verified: dec === m,
      note: 'Minh họa toán học với số nguyên tố nhỏ (p=61, q=53, n=3233). Trong thực tế bảo mật bắt buộc dùng RSA ≥ 2048-bit hoặc ECC.'
    };
  }

  // ---- 5. Password Strength, Generator, Passphrase, TOTP & Salt ----
  const COMMON_PASSWORDS = new Set([
    '123456', '12345678', '123456789', 'password', 'qwerty', 'admin', 'admin123',
    '111111', 'abc123', 'iloveyou', 'matkhau', 'matkhau123', 'hocsinh123', '1234567890', 'p@ssword'
  ]);

  function checkPasswordStrength(pw) {
    const s = String(pw || '');
    const issues = [];
    if (s.length < 8) issues.push('Quá ngắn (< 8 ký tự).');
    else if (s.length < 12) issues.push('Nên dài tối thiểu 12–16 ký tự theo khuyến nghị NIST SP 800-63B.');
    if (COMMON_PASSWORDS.has(s.toLowerCase())) issues.push('Nằm trong danh sách mật khẩu phổ biến cực kỳ nguy hiểm!');
    if (/^(.)\1+$/.test(s) || /1234|abcd|qwerty|0000/i.test(s)) issues.push('Chứa chuỗi bàn phím hoặc dãy ký tự lặp dễ đoán.');
    if (/(19|20)\d{2}/.test(s)) issues.push('Có dấu hiệu chứa năm sinh/năm hiện tại dễ bị đoán.');

    let pool = 0;
    if (/[a-z]/.test(s)) pool += 26;
    if (/[A-Z]/.test(s)) pool += 26;
    if (/[0-9]/.test(s)) pool += 10;
    if (/[^A-Za-z0-9]/.test(s)) pool += 32;
    const entropyBits = s.length > 0 && pool > 0 ? Math.round(s.length * Math.log2(pool)) : 0;

    let score = Math.min(100, Math.round(entropyBits * 1.15));
    if (COMMON_PASSWORDS.has(s.toLowerCase())) score = Math.min(score, 10);
    if (s.length < 8) score = Math.min(score, 25);
    if (issues.length >= 2) score = Math.max(5, score - 25);

    const level = score >= 80 ? 'Rất mạnh (Very Strong)' : (score >= 60 ? 'Mạnh (Strong)' : (score >= 35 ? 'Trung bình (Fair)' : 'Yếu (Weak)'));
    return { length: s.length, pool, entropyBits, score, level, issues };
  }

  function randomInt(max) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const a = new Uint32Array(1);
      crypto.getRandomValues(a);
      return a[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function generatePassword(len, opts) {
    const length = Math.max(8, Math.min(64, parseInt(len, 10) || 16));
    const useSym = !opts || opts.symbols !== false;
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' + (useSym ? '!@#$%^&*-_=+' : '');
    let out = '';
    for (let i = 0; i < length; i++) out += chars[randomInt(chars.length)];
    return out;
  }

  const PASSPHRASE_WORDS = [
    'BienXanh', 'DenPin', 'SaoBang', 'RungThong', 'MayBay', 'CauVong', 'SuoiMat', 'HaiAu',
    'CamTuCau', 'DaQuy', 'TrangRam', 'GioBien', 'NuiCao', 'HoaSen', 'TraiDat', 'NgocTrai',
    'BinhMinh', 'HoangHon', 'ThacNuoc', 'LaoCai', 'PhuQuoc', 'TruongSa', 'HoangSa', 'VanPhong',
    'TinhVan', 'ThienHa', 'AnToan', 'VungChac', 'LanhManh', 'ThongMinh', 'SangTao', 'TriThuc'
  ];

  function generatePassphrase(wordCount) {
    const n = Math.max(3, Math.min(8, parseInt(wordCount, 10) || 4));
    const chosen = [];
    for (let i = 0; i < n; i++) chosen.push(PASSPHRASE_WORDS[randomInt(PASSPHRASE_WORDS.length)]);
    return chosen.join('-') + '-' + String(10 + randomInt(89));
  }

  function simulateTotp(seed) {
    const step = Math.floor(Date.now() / 30000);
    const remain = 30 - (Math.floor(Date.now() / 1000) % 30);
    const h = sha256Pure(String(seed || 'CODEHUB-MFA-DEMO') + ':' + step);
    const code = String(parseInt(h.slice(0, 8), 16) % 1000000).padStart(6, '0');
    return { code, remainingSeconds: remain };
  }

  // ---- 6. Offline URL Structure Analyzer (ZERO network calls!) ----
  function analyzeUrlText(rawUrl) {
    const input = String(rawUrl || '').trim();
    if (!input) return { valid: false, error: 'Hãy nhập một chuỗi URL mẫu để phân tích cấu trúc văn bản (không kết nối mạng).' };
    try {
      const normalized = /^https?:\/\//i.test(input) ? input : ('https://' + input);
      const u = new URL(normalized);
      const host = u.hostname.toLowerCase();
      const parts = host.split('.');
      const rootDomain = parts.length >= 2 ? parts.slice(-2).join('.') : host;
      const subdomain = parts.length > 2 ? parts.slice(0, -2).join('.') : '(Không có)';

      const warnings = [];
      if (u.protocol !== 'https:') warnings.push('Không dùng HTTPS (giao thức không mã hóa).');
      if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) warnings.push('Sử dụng địa chỉ IP trần thay vì tên miền chính thức.');
      if (input.includes('@')) warnings.push('Chứa ký tự "@" trong URL — kỹ thuật che giấu tên miền đích thực sự.');
      if (host.includes('xn--')) warnings.push('Tên miền Punycode (xn--) — cần kiểm tra nguy cơ giả mạo ký tự Homograph.');
      if (parts.length >= 4) warnings.push(`Tên miền có nhiều tầng phụ (${parts.length} phần) — cẩn thận kỹ thuật Subdomain Spoofing.`);
      if (/login|verify|secure|update|bank|prize|urgent|otp/i.test(subdomain)) {
        warnings.push(`Phần tên miền phụ ("${subdomain}") chứa từ khóa nhạy cảm trong khi tên miền gốc là "${rootDomain}"!`);
      }
      if (u.pathname.length > 80 || u.search.length > 100) warnings.push('Đường dẫn hoặc tham số truy vấn quá dài, cần kiểm tra kỹ.');

      const riskLevel = warnings.length >= 3 ? 'Cao (High)' : (warnings.length >= 1 ? 'Cảnh báo (Medium)' : 'Cấu trúc cơ bản bình thường (Cần xác minh chủ thể)');
      return {
        valid: true,
        protocol: u.protocol,
        hostname: host,
        subdomain,
        rootDomain,
        port: u.port || (u.protocol === 'https:' ? '443 (mặc định)' : '80 (mặc định)'),
        pathname: u.pathname,
        search: u.search || '(Không có)',
        warnings,
        riskLevel,
        offlineNotice: 'Phân tích hoàn toàn bằng chuỗi văn bản cục bộ — không truy cập hay gửi yêu cầu mạng tới URL này.'
      };
    } catch (e) {
      return { valid: false, error: 'Chuỗi không đúng cú pháp URL chuẩn: ' + e.message };
    }
  }

  // ---- 7. Risk Assessment & CVSS v3.1 Qualitative Estimator ----
  function calcRisk(likelihood, impact) {
    const l = Math.max(1, Math.min(5, parseInt(likelihood, 10) || 1));
    const i = Math.max(1, Math.min(5, parseInt(impact, 10) || 1));
    const score = l * i;
    const level = score >= 17 ? 'Critical (Nghiêm trọng)' : (score >= 11 ? 'High (Cao)' : (score >= 5 ? 'Medium (Trung bình)' : 'Low (Thấp)'));
    return { likelihood: l, impact: i, score, level };
  }

  function calcCvss31(m) {
    // Conceptual CVSS v3.1 Base Score estimator (FIRST CVSS v3.1 specification)
    const AV = { N: 0.85, A: 0.62, L: 0.55, P: 0.20 }[m.AV || 'N'] || 0.85;
    const AC = { L: 0.77, H: 0.44 }[m.AC || 'L'] || 0.77;
    const PR = { N: 0.85, L: 0.62, H: 0.27 }[m.PR || 'N'] || 0.85;
    const UI = { N: 0.85, R: 0.62 }[m.UI || 'N'] || 0.85;
    const C  = { H: 0.56, L: 0.22, N: 0.00 }[m.C  || 'H'];
    const I  = { H: 0.56, L: 0.22, N: 0.00 }[m.I  || 'H'];
    const A  = { H: 0.56, L: 0.22, N: 0.00 }[m.A  || 'H'];

    const iss = 1 - ((1 - C) * (1 - I) * (1 - A));
    const impact = 6.42 * iss;
    const exploitability = 8.22 * AV * AC * PR * UI;
    let base = 0;
    if (impact > 0) {
      base = Math.min(10, Math.ceil(Math.min(impact + exploitability, 10) * 10) / 10);
    }
    const severity = base === 0 ? 'None' : (base < 4.0 ? 'Low (Thấp)' : (base < 7.0 ? 'Medium (Trung bình)' : (base < 9.0 ? 'High (Cao)' : 'Critical (Nghiêm trọng)')));
    return { version: 'CVSS v3.1 (Ước lượng giáo dục)', score: Number(base.toFixed(1)), severity };
  }

  // ---- 8. IPv4 Subnet & CIDR Calculator ----
  function analyzeSubnet(ipStr, cidrVal) {
    const parts = String(ipStr || '').trim().split('.');
    if (parts.length !== 4 || parts.some(p => !/^\d{1,3}$/.test(p) || Number(p) > 255)) {
      return { valid: false, error: 'Địa chỉ IPv4 không hợp lệ.' };
    }
    const cidr = parseInt(String(cidrVal).replace('/', ''), 10);
    if (isNaN(cidr) || cidr < 0 || cidr > 32) return { valid: false, error: 'CIDR phải nằm trong khoảng /0 đến /32.' };
    const ipInt = (((+parts[0] << 24) | (+parts[1] << 16) | (+parts[2] << 8) | (+parts[3])) >>> 0);
    const maskInt = cidr === 0 ? 0 : ((0xffffffff << (32 - cidr)) >>> 0);
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | ((~maskInt) >>> 0)) >>> 0;
    const toIp = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
    const total = Math.pow(2, 32 - cidr);
    const usable = cidr === 32 ? 1 : (cidr === 31 ? 2 : Math.max(0, total - 2));
    return {
      valid: true,
      ip: toIp(ipInt),
      cidr,
      mask: toIp(maskInt),
      network: toIp(netInt),
      broadcast: cidr >= 31 ? `Không có (/${cidr})` : toIp(bcastInt),
      total,
      usable,
      range: cidr === 32 ? toIp(netInt) : (cidr === 31 ? `${toIp(netInt)} – ${toIp(bcastInt)} (RFC 3021)` : `${toIp((netInt + 1) >>> 0)} – ${toIp((bcastInt - 1) >>> 0)}`)
    };
  }

  function generateIncidentReportMd(f) {
    return [
      `# BÁO CÁO SỰ CỐ AN NINH MẠNG (MÔ PHỎNG CODEHUB)`,
      `- **Mã sự cố:** ${f.caseId || 'IR-2026-001'}`,
      `- **Tiêu đề:** ${f.title || 'Sự cố bảo mật mẫu'}`,
      `- **Mức độ nghiêm trọng:** ${f.severity || 'High'}`,
      `- **Thời điểm phát hiện:** ${f.detectedAt || new Date().toISOString().slice(0, 16).replace('T', ' ')}`,
      ``,
      `## 1. Tóm tắt điều hành`,
      f.summary || 'Ghi nhận sự kiện bất thường trên hệ thống mô phỏng và đã kích hoạt quy trình NIST SP 800-61.',
      ``,
      `## 2. Phạm vi ảnh hưởng & Nguyên nhân gốc`,
      `- **Hệ thống liên quan:** ${f.assets || 'WEB-DMZ01 / DC01'}`,
      `- **Nguyên nhân gốc (RCA):** ${f.rootCause || 'Cấu hình chưa đạt chuẩn đặc quyền tối thiểu hoặc thiếu kiểm soát lớp biên.'}`,
      ``,
      `## 3. Hành động cô lập & Khắc phục`,
      f.actions || '1. Cô lập thiết bị/tài khoản bị ảnh hưởng.\n2. Khắc phục cấu hình & xác minh nhật ký.\n3. Phục hồi dữ liệu sạch từ bản sao lưu 3-2-1.',
      ``,
      `## 4. Khuyến nghị phòng ngừa dài hạn`,
      f.prevention || '- Duy trì MFA, nguyên tắc đặc quyền tối thiểu và rà soát nhật ký SOC định kỳ.'
    ].join('\n');
  }

  global.CyberCryptoToolkit = {
    caesar,
    vigenere,
    sha256Pure,
    sha256Hex,
    aesGcmEncrypt,
    aesGcmDecrypt,
    rsaEduDemo,
    checkPasswordStrength,
    generatePassword,
    generatePassphrase,
    simulateTotp,
    analyzeUrlText,
    calcRisk,
    calcCvss31,
    analyzeSubnet,
    generateIncidentReportMd
  };
})(typeof window !== 'undefined' ? window : globalThis);
