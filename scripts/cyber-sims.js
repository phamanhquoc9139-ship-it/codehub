/* ============================================================================
   HỌC VIỆN CODEHUB — 25 DEDICATED CYBERSECURITY INTERACTIVE SIMULATIONS
   Embedded directly in all 80 lessons of courses/cybersecurity.html
   100% Defensive Client-Side JavaScript — Play / Pause / Reset Controls
   ============================================================================ */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const CYBER_SIM_META = {
    'cy-sim-cia':           { title: '1. Mô phỏng Mô hình CIA (Confidentiality – Integrity – Availability)', icon: '🔺', lab: 'dashboard' },
    'cy-sim-defense-depth': { title: '2. Mô phỏng Kiến trúc Bảo mật Nhiều lớp (Defense in Depth)', icon: '🛡️', lab: 'network' },
    'cy-sim-osi':           { title: '3. Mô phỏng Mô hình OSI & TCP/IP dưới góc độ Bảo mật', icon: '📦', lab: 'network' },
    'cy-sim-vlan':          { title: '4. Mô phỏng Phân đoạn Mạng VLAN & Kiểm soát Liên VLAN', icon: '🔀', lab: 'network' },
    'cy-sim-firewall':      { title: '5. Mô phỏng Firewall & Lọc Gói tin Trực quan', icon: '🧱', lab: 'firewall' },
    'cy-sim-dmz':           { title: '6. Mô phỏng Kiến trúc DMZ Tách biệt Mạng Nội bộ', icon: '🏰', lab: 'network' },
    'cy-sim-vpn':           { title: '7. Mô phỏng VPN & Đường hầm Mã hóa', icon: '🚇', lab: 'network' },
    'cy-sim-symmetric':     { title: '8. Mô phỏng Mã hóa Đối xứng (Caesar lịch sử & AES)', icon: '🔑', lab: 'crypto' },
    'cy-sim-asymmetric':    { title: '9. Mô phỏng Mã hóa Bất đối xứng & Trao đổi khóa RSA', icon: '🔐', lab: 'crypto' },
    'cy-sim-hash':          { title: '10. Mô phỏng Hàm băm SHA-256 & Hiệu ứng Tuyết lở', icon: '🧬', lab: 'crypto' },
    'cy-sim-signature':     { title: '11. Mô phỏng Chữ ký số & Xác minh Toàn vẹn', icon: '✍️', lab: 'crypto' },
    'cy-sim-tls':           { title: '12. Mô phỏng HTTPS & Bắt tay TLS 1.3', icon: '🔒', lab: 'web_sec' },
    'cy-sim-password':      { title: '13. Mô phỏng Mật khẩu Mạnh, Salt & Password Hashing', icon: '🗝️', lab: 'password' },
    'cy-sim-mfa':           { title: '14. Mô phỏng Xác thực Đa yếu tố (MFA TOTP) & Passkey', icon: '📱', lab: 'password' },
    'cy-sim-phishing':      { title: '15. Mô phỏng Nhận diện Dấu hiệu Phishing', icon: '🎣', lab: 'phishing' },
    'cy-sim-malware':       { title: '16. Mô phỏng Nhận diện Nguy cơ Mã độc & Phòng ngừa', icon: '🦠', lab: 'soc' },
    'cy-sim-sqli-defense':  { title: '17. Mô phỏng Phòng chống SQL Injection (Prepared Statement)', icon: '🛡️', lab: 'web_sec' },
    'cy-sim-xss-csrf':      { title: '18. Mô phỏng Phòng chống XSS (Output Encoding) & CSRF Token', icon: '🧹', lab: 'web_sec' },
    'cy-sim-rbac':          { title: '19. Mô phỏng Phân quyền RBAC & Đặc quyền Tối thiểu', icon: '👥', lab: 'db_sec' },
    'cy-sim-rls':           { title: '20. Mô phỏng Row Level Security (RLS) Cô lập Dữ liệu', icon: '📋', lab: 'db_sec' },
    'cy-sim-apikey':        { title: '21. Mô phỏng Bảo mật API Key & Backend Proxy', icon: '🔑', lab: 'web_sec' },
    'cy-sim-ids-ips':       { title: '22. Mô phỏng So sánh IDS (Phát hiện) & IPS (Ngăn chặn)', icon: '👁️', lab: 'ids_ips' },
    'cy-sim-siem':          { title: '23. Mô phỏng Phân tích & Tương quan Nhật ký SIEM', icon: '📊', lab: 'soc' },
    'cy-sim-backup':        { title: '24. Mô phỏng Chiến lược Sao lưu 3-2-1 & Phục hồi', icon: '💾', lab: 'db_sec' },
    'cy-sim-ir':            { title: '25. Mô phỏng Quy trình Ứng phó Sự cố NIST SP 800-61', icon: '🚨', lab: 'incident' }
  };

  function mountCyberInlineSim(simId, containerEl) {
    if (!containerEl) return;
    const meta = CYBER_SIM_META[simId] || CYBER_SIM_META['cy-sim-cia'];
    let running = true;
    let speed = 1;
    let timerId = null;

    containerEl.innerHTML = `
      <div class="rounded-2xl border border-slate-700/80 bg-slate-900/95 text-slate-100 overflow-hidden shadow-lg">
        <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-800/90 border-b border-slate-700/80">
          <div class="flex items-center gap-2 text-sm font-bold text-teal-300">
            <span>${meta.icon}</span>
            <span>${esc(meta.title)}</span>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <button type="button" data-sim-toggle class="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold">⏸ Tạm dừng</button>
            <button type="button" data-sim-reset class="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold">↺ Đặt lại</button>
            <a href="cybersecurity_lab.html?module=${encodeURIComponent(meta.lab)}" target="_blank" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold">Mở toàn phần trong Lab ↗</a>
          </div>
        </div>
        <div class="p-4 text-xs space-y-3" data-sim-body></div>
      </div>
    `;

    const body = containerEl.querySelector('[data-sim-body]');
    const toggleBtn = containerEl.querySelector('[data-sim-toggle]');
    const resetBtn = containerEl.querySelector('[data-sim-reset]');

    function clearTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

    function initSim() {
      clearTimer();
      running = true;
      toggleBtn.textContent = '⏸ Tạm dừng';

      if (simId === 'cy-sim-cia') {
        const scenarios = [
          { name: 'Mã hóa TLS + RBAC chặt', c: 95, i: 88, a: 85, note: 'Cân bằng cả 3 trụ cột CIA: bảo mật đường truyền, kiểm soát sửa đổi và duy trì vận hành.' },
          { name: 'Tệp điểm bị lộ công khai', c: 15, i: 80, a: 90, note: 'Vi phạm nghiêm trọng Tính bí mật (Confidentiality)!' },
          { name: 'Dữ liệu bị chỉnh sửa 1 byte', c: 85, i: 10, a: 90, note: 'Vi phạm nghiêm trọng Tính toàn vẹn (Integrity) — cần SHA-256 & chữ ký số!' },
          { name: 'Quá tải DDoS làm sập cổng thi', c: 90, i: 90, a: 10, note: 'Vi phạm nghiêm trọng Tính sẵn sàng (Availability) — cần Rate Limit & dự phòng!' }
        ];
        let idx = 0;
        const draw = () => {
          const s = scenarios[idx];
          body.innerHTML = `
            <div class="flex flex-wrap gap-1.5">${scenarios.map((x, i) => `<button data-i="${i}" class="px-2.5 py-1 rounded-lg font-bold ${i === idx ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}">${esc(x.name)}</button>`).join('')}</div>
            <div class="grid grid-cols-3 gap-3 font-mono">
              ${[['Confidentiality (C)', s.c, 'bg-sky-500'], ['Integrity (I)', s.i, 'bg-teal-500'], ['Availability (A)', s.a, 'bg-emerald-500']].map(([l, v, col]) => `
                <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div class="flex justify-between"><span>${l}</span><strong class="${v < 40 ? 'text-rose-400' : 'text-teal-300'}">${v}%</strong></div>
                  <div class="h-2.5 bg-slate-800 rounded-full overflow-hidden"><div class="h-full ${v < 40 ? 'bg-rose-500' : col}" style="width:${v}%"></div></div>
                </div>
              `).join('')}
            </div>
            <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200">${esc(s.note)}</div>
          `;
          body.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { idx = Number(b.getAttribute('data-i')); draw(); }));
        };
        draw();
        return;
      }

      if (simId === 'cy-sim-defense-depth') {
        const layers = [
          { name: '1. Đào tạo Nhận thức & Chống Phishing', on: true, val: 20 },
          { name: '2. Firewall Biên & Phân đoạn VLAN/DMZ', on: true, val: 20 },
          { name: '3. MFA + Nguyên tắc Đặc quyền tối thiểu', on: true, val: 20 },
          { name: '4. Mã hóa TLS/AES + Prepared Statements/RLS', on: true, val: 20 },
          { name: '5. Giám sát SOC/SIEM + Sao lưu 3-2-1 Bất biến', on: true, val: 20 }
        ];
        const draw = () => {
          const total = layers.filter(l => l.on).reduce((a, b) => a + b.val, 0);
          body.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="space-y-1.5">${layers.map((l, i) => `<label class="flex items-center gap-2 p-2 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer"><input type="checkbox" data-li="${i}" ${l.on ? 'checked' : ''} class="accent-teal-500"><span>${esc(l.name)}</span></label>`).join('')}</div>
              <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center items-center text-center space-y-2">
                <div class="text-slate-400">Chỉ số Phòng thủ Chiều sâu</div>
                <div class="text-3xl font-extrabold ${total >= 80 ? 'text-emerald-400' : (total >= 50 ? 'text-amber-300' : 'text-rose-400')}">${total}/100</div>
                <div class="w-full h-3 rounded-full bg-slate-800 overflow-hidden"><div class="h-full ${total >= 80 ? 'bg-emerald-500' : (total >= 50 ? 'bg-amber-400' : 'bg-rose-500')}" style="width:${total}%"></div></div>
                <div class="text-[11px] text-slate-300">${total === 100 ? '✅ Hoàn chỉnh 5 lớp: vượt qua 1 lớp vẫn còn 4 lớp kế tiếp chặn đứng!' : '⚠️ Thiếu lớp bảo vệ tạo khoảng trống rủi ro trong hệ thống.'}</div>
              </div>
            </div>
          `;
          body.querySelectorAll('[data-li]').forEach(c => c.addEventListener('change', () => { layers[Number(c.getAttribute('data-li'))].on = c.checked; draw(); }));
        };
        draw();
        return;
      }

      if (simId === 'cy-sim-osi') {
        const layers = [
          ['7. Application', 'WAF, HTTPS, Output Encoding, Input Validation'],
          ['6. Presentation', 'Mã hóa TLS 1.3 (AES-GCM), Chứng chỉ số'],
          ['5. Session', 'Session Cookie (HttpOnly, Secure, SameSite), Timeout'],
          ['4. Transport', 'TCP/UDP Port Firewall, Rate Limiting'],
          ['3. Network', 'IPsec VPN, Router ACL, DMZ Routing'],
          ['2. Data Link', 'VLAN 802.1Q, Port Security, WPA3-Enterprise'],
          ['1. Physical', 'Khóa tủ mạng, kiểm soát thẻ ra vào phòng máy chủ']
        ];
        let step = 0;
        const draw = () => {
          body.innerHTML = `
            <div class="flex items-center gap-2"><button data-nx class="px-3 py-1 rounded bg-blue-600 text-white font-bold">Kiểm tra tầng kế tiếp (${step + 1}/7)</button></div>
            <div class="space-y-1">${layers.map((l, i) => `<div class="p-2 rounded-lg border flex justify-between gap-2 ${i === step ? 'bg-blue-950/70 border-sky-400 text-white font-bold' : 'bg-slate-950 border-slate-800 text-slate-300'}"><span>${l[0]}</span><span class="text-teal-300 text-right">${l[1]}</span></div>`).join('')}</div>
          `;
          body.querySelector('[data-nx]').addEventListener('click', () => { step = (step + 1) % 7; draw(); });
        };
        draw();
        return;
      }

      if (simId === 'cy-sim-vlan' || simId === 'cy-sim-dmz') {
        body.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label class="flex items-center gap-2 p-2 rounded bg-slate-950 border border-slate-800 cursor-pointer"><input type="checkbox" data-v checked class="accent-teal-500"> Tách VLAN 50 Wi-Fi HS khỏi VLAN 10 Server</label>
            <label class="flex items-center gap-2 p-2 rounded bg-slate-950 border border-slate-800 cursor-pointer"><input type="checkbox" data-d checked class="accent-teal-500"> Đặt Web Server vào DMZ, giữ DB ở Internal</label>
            <label class="flex items-center gap-2 p-2 rounded bg-slate-950 border border-slate-800 cursor-pointer"><input type="checkbox" data-a checked class="accent-teal-500"> Bật ACL chỉ mở TCP 5432 từ Web DMZ → DB</label>
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800"></div>
        `;
        const calc = () => {
          const v = body.querySelector('[data-v]').checked, d = body.querySelector('[data-d]').checked, a = body.querySelector('[data-a]').checked;
          const issues = [];
          if (!v) issues.push('❌ Mạng phẳng: Wi-Fi học sinh tiếp cận trực tiếp máy chủ nội bộ!');
          if (!d) issues.push('❌ Nguy hiểm: Database Server đặt chung vùng công khai với Web Server!');
          if (!a) issues.push('⚠️ Thiếu ACL liên vùng: không kiểm soát chặt cổng 5432 tới DB.');
          body.querySelector('[data-o]').innerHTML = issues.length ? issues.map(x => `<div class="text-rose-400 font-bold">${x}</div>`).join('') : '<div class="text-emerald-400 font-bold">✅ Kiến trúc Phân đoạn VLAN + DMZ đạt chuẩn an toàn (Chặn di chuyển ngang Lateral Movement)!</div>';
        };
        body.querySelectorAll('input').forEach(i => i.addEventListener('change', calc));
        calc();
        return;
      }

      if (simId === 'cy-sim-firewall') {
        body.innerHTML = `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <select data-pr class="p-2 rounded bg-slate-950 border border-slate-700 font-mono"><option>TCP</option><option>UDP</option></select>
            <input type="number" data-pt value="443" class="p-2 rounded bg-slate-950 border border-slate-700 font-mono" placeholder="Port">
            <input data-sr value="198.51.100.12" class="p-2 rounded bg-slate-950 border border-slate-700 font-mono" placeholder="Source IP">
            <button data-go class="p-2 rounded bg-blue-600 text-white font-bold">Thử lọc gói tin</button>
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800"></div>
        `;
        const run = () => {
          const p = Number(body.querySelector('[data-pt]').value);
          const pr = body.querySelector('[data-pr]').value;
          const sr = body.querySelector('[data-sr]').value.trim();
          const dst = p === 5432 ? '10.10.10.20' : (p === 53 ? '10.10.10.10' : '10.10.99.10');
          const res = global.CyberLabState ? global.CyberLabState.evaluateFirewallPacket('Inbound', pr, p, sr, dst) : { allowed: p === 443, reason: 'Kiểm tra mẫu' };
          body.querySelector('[data-o]').innerHTML = `<div class="font-bold ${res.allowed ? 'text-emerald-400' : 'text-rose-400'}">${res.allowed ? '✅ ALLOW (Cho đi qua)' : '🚫 BLOCK (Bị chặn)'} — ${esc(res.reason)}</div>`;
        };
        body.querySelector('[data-go]').addEventListener('click', run);
        run();
        return;
      }

      if (simId === 'cy-sim-vpn' || simId === 'cy-sim-tls') {
        const isVpn = simId === 'cy-sim-vpn';
        body.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <label class="flex items-center gap-2 cursor-pointer font-bold text-teal-300"><input type="checkbox" data-enc checked class="accent-teal-500"> ${isVpn ? 'Bật đường hầm mã hóa VPN (WireGuard/IPsec)' : 'Bật HTTPS (TLS 1.3 + HSTS)'}</label>
            <input data-msg value="user=gv.minh&action=view_schedule" class="flex-1 px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 font-mono">
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px]"></div>
        `;
        const draw = () => {
          const on = body.querySelector('[data-enc]').checked;
          const msg = body.querySelector('[data-msg]').value;
          const encHex = global.CyberCryptoToolkit ? global.CyberCryptoToolkit.sha256Pure(msg).slice(0, 48) : 'a94f1c8e2b...';
          body.querySelector('[data-o]').innerHTML = on
            ? `<div class="text-emerald-400 font-bold">🔒 ĐANG MÃ HÓA AN TOÀN TRÊN ĐƯỜNG TRUYỀN:</div><div class="text-sky-300 break-all mt-1">Ciphertext: 0x${encHex}... [AEAD Authenticated]</div>`
            : `<div class="text-rose-400 font-bold">⚠️ BẢN RÕ KHÔNG MÃ HÓA (Nguy cơ bị đọc trộm trên Wi-Fi công cộng!):</div><div class="text-amber-300 break-all mt-1">Cleartext: ${esc(msg)}</div>`;
        };
        body.querySelectorAll('input').forEach(i => i.addEventListener('input', draw));
        draw();
        return;
      }

      if (simId === 'cy-sim-symmetric') {
        body.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input data-txt value="CodeHub Defense 2026" class="sm:col-span-2 p-2 rounded bg-slate-950 border border-slate-700 font-mono">
            <label class="flex items-center gap-2 bg-slate-950 p-2 rounded border border-slate-700">Dịch Caesar: <input type="range" data-sh min="1" max="25" value="3" class="flex-1 accent-teal-500"><span data-shv class="font-mono font-bold">3</span></label>
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1"></div>
        `;
        const draw = () => {
          const t = body.querySelector('[data-txt]').value;
          const s = Number(body.querySelector('[data-sh]').value);
          body.querySelector('[data-shv]').textContent = s;
          const c = global.CyberCryptoToolkit ? global.CyberCryptoToolkit.caesar(t, s, false) : t;
          body.querySelector('[data-o]').innerHTML = `
            <div>Caesar (+${s}): <span class="text-amber-300 font-bold">${esc(c)}</span></div>
            <div class="text-rose-300 text-[10px]">⚠️ Lưu ý: Caesar &amp; Vigenère chỉ phục vụ giảng dạy lịch sử mật mã — không an toàn cho dữ liệu hiện đại. Dùng AES-256-GCM trong Cryptography Lab!</div>
          `;
        };
        body.querySelectorAll('input').forEach(i => i.addEventListener('input', draw));
        draw();
        return;
      }

      if (simId === 'cy-sim-asymmetric') {
        body.innerHTML = `
          <div class="flex flex-wrap items-center gap-2">
            <label class="text-slate-300">Số thông điệp mẫu M (1–3000):</label>
            <input type="number" data-m value="65" min="1" max="3000" class="w-28 p-1.5 rounded bg-slate-950 border border-slate-700 font-mono">
            <button data-go class="px-3 py-1.5 rounded bg-blue-600 text-white font-bold">Mã hóa (Public e) &amp; Giải mã (Private d)</button>
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1"></div>
        `;
        const run = () => {
          const r = global.CyberCryptoToolkit.rsaEduDemo(body.querySelector('[data-m]').value);
          body.querySelector('[data-o]').innerHTML = `
            <div class="text-sky-300">Public Key (e=${r.e}, n=${r.n}) | Private Key (d=${r.d}, n=${r.n})</div>
            <div>Mã hóa: C = M^e mod n = ${r.m}^${r.e} mod ${r.n} = <strong class="text-amber-300">${r.cipher}</strong></div>
            <div>Giải mã: M' = C^d mod n = ${r.cipher}^${r.d} mod ${r.n} = <strong class="text-emerald-400">${r.decrypted}</strong> (${r.verified ? '✅ Khớp tuyệt đối!' : '❌'})</div>
            <div class="text-slate-400 text-[10px]">${esc(r.note)}</div>
          `;
        };
        body.querySelector('[data-go]').addEventListener('click', run);
        run();
        return;
      }

      if (simId === 'cy-sim-hash' || simId === 'cy-sim-signature') {
        body.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div><label class="text-slate-400">Văn bản gốc:</label><input data-a value="Bang diem lop 11A1: 9.0" class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700 font-mono"></div>
            <div><label class="text-slate-400">Văn bản so sánh (thử sửa 1 ký tự):</label><input data-b value="Bang diem lop 11A1: 9.5" class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700 font-mono"></div>
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1"></div>
        `;
        const run = () => {
          const ha = global.CyberCryptoToolkit.sha256Pure(body.querySelector('[data-a]').value);
          const hb = global.CyberCryptoToolkit.sha256Pure(body.querySelector('[data-b]').value);
          const same = ha === hb;
          body.querySelector('[data-o]').innerHTML = `
            <div>SHA-256 gốc: <span class="text-teal-300 break-all">${ha}</span></div>
            <div>SHA-256 sau: <span class="text-amber-300 break-all">${hb}</span></div>
            <div class="font-bold pt-1 ${same ? 'text-emerald-400' : 'text-rose-400'}">${same ? '✅ TOÀN VẸN HỢP LỆ — Chữ ký số & SHA-256 khớp 100%!' : '❌ PHÁT HIỆN THAY ĐỔI DỮ LIỆU — Hiệu ứng tuyết lở làm đổi hoàn toàn mã băm!'}</div>
          `;
        };
        body.querySelectorAll('input').forEach(i => i.addEventListener('input', run));
        run();
        return;
      }

      if (simId === 'cy-sim-password') {
        body.innerHTML = `
          <div class="space-y-2">
            <div class="flex gap-2">
              <input data-pw value="HocSinh2026" placeholder="Nhập mật khẩu MẪU (không nhập mật khẩu thật!)" class="flex-1 p-2 rounded bg-slate-950 border border-slate-700 font-mono">
              <button data-gen class="px-3 py-2 rounded bg-teal-600 text-white font-bold">Sinh Passphrase mạnh</button>
            </div>
            <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"></div>
          </div>
        `;
        const calc = () => {
          const pw = body.querySelector('[data-pw]').value;
          const res = global.CyberCryptoToolkit.checkPasswordStrength(pw);
          const h1 = global.CyberCryptoToolkit.sha256Pure('saltA91:' + pw).slice(0, 32);
          const h2 = global.CyberCryptoToolkit.sha256Pure('saltZ42:' + pw).slice(0, 32);
          body.querySelector('[data-o]').innerHTML = `
            <div class="flex justify-between font-bold"><span class="${res.score >= 70 ? 'text-emerald-400' : (res.score >= 40 ? 'text-amber-300' : 'text-rose-400')}">${esc(res.level)} (${res.score}/100)</span><span class="font-mono text-sky-300">Entropy: ${res.entropyBits} bits | Dài: ${res.length}</span></div>
            ${res.issues.length ? `<div class="text-rose-300 text-[11px]">${res.issues.map(i => '• ' + esc(i)).join(' ')}</div>` : '<div class="text-emerald-300 text-[11px]">✅ Đạt khuyến nghị mật khẩu mạnh NIST SP 800-63B!</div>'}
            <div class="font-mono text-[10px] text-slate-400 pt-1 border-t border-slate-800">Minh họa Salt khác nhau → Hash khác nhau: Salt1=${h1}... | Salt2=${h2}...</div>
          `;
        };
        body.querySelector('[data-pw]').addEventListener('input', calc);
        body.querySelector('[data-gen]').addEventListener('click', () => { body.querySelector('[data-pw]').value = global.CyberCryptoToolkit.generatePassphrase(4); calc(); });
        calc();
        return;
      }

      if (simId === 'cy-sim-mfa') {
        const draw = () => {
          const t = global.CyberCryptoToolkit.simulateTotp('CODEHUB-SCHOOL-DEMO');
          body.innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <div class="font-bold text-sky-300">Authenticator App (TOTP 30 giây)</div>
                <div class="text-2xl font-mono font-extrabold tracking-widest text-teal-300">${t.code.slice(0, 3)} ${t.code.slice(3)}</div>
                <div class="text-slate-400">Đổi mã sau: <strong class="text-amber-300">${t.remainingSeconds}s</strong> — Không bao giờ chia sẻ mã này cho người khác!</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <div class="font-bold text-emerald-300">Passkey (WebAuthn / FIDO2)</div>
                <div class="text-slate-300">Khóa riêng tư giữ trong chip bảo mật thiết bị và chỉ ký xác thực đúng tên miền <code>secure-school.example</code> → Chống lừa đảo trang giả 100%.</div>
              </div>
            </div>
          `;
        };
        draw();
        timerId = setInterval(() => { if (running) draw(); }, 1000);
        return;
      }

      if (simId === 'cy-sim-phishing') {
        body.innerHTML = `
          <div class="p-3 rounded-xl bg-slate-950 border border-amber-600/50 space-y-2">
            <div class="font-mono text-[11px] text-amber-300">Từ: PhongDaoTao &lt;admin@school-alert-verify.example&gt; | Chủ đề: [KHẨN CẤP] Khóa tài khoản trong 10 phút!</div>
            <div class="text-slate-200">"Nhấn ngay http://portal.secure-school.example.verify-now.example/login và nhập mật khẩu + mã OTP để giữ kết quả học tập."</div>
            <div class="flex flex-wrap gap-2 pt-1">
              <button data-ans="phish" class="px-3 py-1.5 rounded bg-rose-600 hover:bg-rose-500 text-white font-bold">🚩 Đây là Phishing (4 dấu hiệu)</button>
              <button data-ans="legit" class="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold">✓ Email hợp lệ</button>
            </div>
            <div data-o></div>
          </div>
        `;
        body.querySelectorAll('[data-ans]').forEach(b => b.addEventListener('click', () => {
          const ok = b.getAttribute('data-ans') === 'phish';
          body.querySelector('[data-o]').innerHTML = ok
            ? '<div class="text-emerald-400 font-bold">✅ Chính xác! 4 dấu hiệu rõ ràng: (1) Miền gửi lạ; (2) Đe dọa khẩn cấp 10 phút; (3) Subdomain spoofing (miền gốc là verify-now.example); (4) Đòi mật khẩu + OTP.</div>'
            : '<div class="text-rose-400 font-bold">❌ Chưa đúng! Hãy nhìn kỹ tên miền gốc "verify-now.example" và yêu cầu cung cấp OTP bất thường.</div>';
        }));
        return;
      }

      if (simId === 'cy-sim-malware') {
        const types = [
          { n: 'Virus', m: 'Gắn vào tệp thực thi, cần người dùng mở tệp để lây nhiễm.', def: 'Không mở tệp lạ, bật Defender/EDR.' },
          { n: 'Worm', m: 'Tự nhân bản và lan nhanh qua mạng lợi dụng lỗ hổng chưa vá.', def: 'Vá lỗ hổng kịp thời, phân đoạn VLAN + Firewall.' },
          { n: 'Trojan', m: 'Ngụy trang thành phần mềm miễn phí/bẻ khóa (crack) hữu ích.', def: 'Tuyệt đối không cài phần mềm crack, chỉ tải nguồn chính thức.' },
          { n: 'Ransomware', m: 'Mã hóa dữ liệu quan trọng và đòi tiền chuộc.', def: 'Sao lưu 3-2-1 bất biến/ngoại tuyến + MFA + đặc quyền tối thiểu.' }
        ];
        body.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${types.map(t => `<div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800"><div class="font-bold text-rose-400">${t.n}</div><div class="text-slate-300 mt-0.5">${t.m}</div><div class="text-emerald-400 mt-1">🛡️ Phòng ngừa: ${t.def}</div></div>`).join('')}</div>`;
        return;
      }

      if (simId === 'cy-sim-sqli-defense') {
        body.innerHTML = `
          <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-slate-400">Dữ liệu đầu vào kiểm thử mẫu:</span>
              <input data-in value="HS01' OR '1'='1" class="flex-1 p-1.5 rounded bg-slate-950 border border-slate-700 font-mono text-amber-300">
            </div>
            <div data-o class="grid grid-cols-1 md:grid-cols-2 gap-2 font-mono text-[11px]"></div>
          </div>
        `;
        const draw = () => {
          const v = body.querySelector('[data-in]').value;
          body.querySelector('[data-o]').innerHTML = `
            <div class="p-3 rounded-xl bg-rose-950/40 border border-rose-700/60 space-y-1">
              <div class="font-sans font-bold text-rose-400">❌ Ghép chuỗi không an toàn (Bị SQLi)</div>
              <div class="text-slate-200 break-all">SELECT * FROM students WHERE code = '${esc(v)}'</div>
              <div class="font-sans text-rose-300">Cú pháp SQL bị trộn lẫn với dữ liệu đầu vào!</div>
            </div>
            <div class="p-3 rounded-xl bg-emerald-950/40 border border-emerald-700/60 space-y-1">
              <div class="font-sans font-bold text-emerald-400">✅ Truy vấn Tham số hóa (Prepared Statement)</div>
              <div class="text-teal-300">SELECT id, name FROM students WHERE code = $1</div>
              <div class="font-sans text-emerald-300">Tham số $1 = "${esc(v)}" được xử lý thuần túy là chuỗi văn bản → Chặn SQLi 100%!</div>
            </div>
          `;
        };
        body.querySelector('[data-in]').addEventListener('input', draw);
        draw();
        return;
      }

      if (simId === 'cy-sim-xss-csrf') {
        body.innerHTML = `
          <div class="space-y-2">
            <input data-x value="<b>Xin chào</b> &lt;script&gt;demo&lt;/script&gt;" class="w-full p-2 rounded bg-slate-950 border border-slate-700 font-mono">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div class="p-3 rounded-xl bg-emerald-950/40 border border-emerald-700/60"><div class="font-bold text-emerald-400 mb-1">✅ Output Encoding (Chống XSS)</div><div data-safe class="font-mono text-slate-200 break-all"></div></div>
              <div class="p-3 rounded-xl bg-blue-950/40 border border-blue-700/60"><div class="font-bold text-sky-300 mb-1">✅ Anti-CSRF Token + SameSite=Lax</div><div class="font-mono text-[11px] text-teal-300">X-CSRF-Token: 9f4e2a8c7b10... (Khớp phiên hợp lệ → Cho phép; Thiếu token → 403 Forbidden)</div></div>
            </div>
          </div>
        `;
        const draw = () => { body.querySelector('[data-safe]').textContent = body.querySelector('[data-x]').value; };
        body.querySelector('[data-x]').addEventListener('input', draw);
        draw();
        return;
      }

      if (simId === 'cy-sim-rbac' || simId === 'cy-sim-rls') {
        body.innerHTML = `
          <div class="flex flex-wrap items-center gap-2">
            <select data-r class="p-1.5 rounded bg-slate-950 border border-slate-700"><option value="Student">Học sinh (hs_01)</option><option value="Teacher">Giáo viên (gv.minh)</option><option value="Admin">Quản trị viên (Admin)</option></select>
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" data-rls checked class="accent-teal-500"> Bật Row Level Security (RLS) &amp; RBAC Server-side</label>
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"></div>
        `;
        const draw = () => {
          const role = body.querySelector('[data-r]').value;
          const on = body.querySelector('[data-rls]').checked;
          const rows = (!on || role !== 'Student') ? ['hs_01 (9.0)', 'hs_02 (8.5)', 'hs_03 (9.5)'] : ['hs_01 (9.0)'];
          body.querySelector('[data-o]').innerHTML = `
            <div class="font-bold ${on ? 'text-emerald-400' : 'text-rose-400'}">${on ? '✅ Chính sách RBAC + RLS đang bảo vệ dữ liệu' : '⚠️ CẢNH BÁO: Tắt RLS khiến Học sinh đọc được điểm của toàn bộ lớp!'}</div>
            <div class="font-mono text-teal-300">Bản ghi trả về cho ${role}: [ ${rows.join(' | ')} ]</div>
          `;
        };
        body.querySelectorAll('select,input').forEach(el => el.addEventListener('change', draw));
        draw();
        return;
      }

      if (simId === 'cy-sim-apikey') {
        body.innerHTML = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3 rounded-xl bg-rose-950/40 border border-rose-700/60 space-y-1">
              <div class="font-bold text-rose-400">❌ Sai: Đặt API Key trong HTML/JS trình duyệt</div>
              <div class="font-mono text-[11px] text-slate-300">Browser → (Lộ API_KEY trong DevTools!) → External API</div>
              <div class="text-rose-300">Bất kỳ ai nhấn F12 đều đọc được khóa và sử dụng trái phép.</div>
            </div>
            <div class="p-3 rounded-xl bg-emerald-950/40 border border-emerald-700/60 space-y-1">
              <div class="font-bold text-emerald-400">✅ Đúng: Backend / Edge Function Proxy</div>
              <div class="font-mono text-[11px] text-teal-300">Browser (Session/JWT) → Backend Proxy (Env Secret + Rate Limit) → External API</div>
              <div class="text-emerald-300">Khóa bí mật luôn an toàn phía máy chủ, có giới hạn hạn mức.</div>
            </div>
          </div>
        `;
        return;
      }

      if (simId === 'cy-sim-ids-ips') {
        body.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <select data-md class="p-1.5 rounded bg-slate-950 border border-slate-700 font-bold"><option value="IDS">Chế độ IDS (Thụ động — Chỉ cảnh báo)</option><option value="IPS" selected>Chế độ IPS (Inline — Chủ động chặn)</option></select>
            <label class="flex items-center gap-2">Ngưỡng cảnh báo: <input type="range" data-th min="20" max="90" value="60" class="w-28 accent-teal-500"><span data-thv class="font-mono text-teal-300">60</span></label>
          </div>
          <div data-o class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"></div>
        `;
        const draw = () => {
          const md = body.querySelector('[data-md]').value;
          const th = Number(body.querySelector('[data-th]').value);
          body.querySelector('[data-thv]').textContent = th;
          const fp = th < 40 ? 'Cao (dễ chặn nhầm lưu lượng hợp lệ!)' : (th > 75 ? 'Rất thấp (nhưng dễ bỏ lọt cảnh báo tinh vi!)' : 'Cân bằng tối ưu');
          body.querySelector('[data-o]').innerHTML = `
            <div class="font-bold text-sky-300">${md === 'IPS' ? '🚧 IPS Inline: Tự động CHẶN gói tin vượt ngưỡng và gửi cảnh báo về SIEM.' : '👁️ IDS Passive: Phát cảnh báo về SOC nhưng KHÔNG trực tiếp chặn gói tin.'}</div>
            <div class="text-amber-300">Đánh giá False Positive ở ngưỡng ${th}: ${fp}</div>
          `;
        };
        body.querySelectorAll('select,input').forEach(el => el.addEventListener('input', draw));
        draw();
        return;
      }

      if (simId === 'cy-sim-siem') {
        body.innerHTML = `
          <div class="space-y-1.5 font-mono text-[11px]">
            <div class="p-2 rounded bg-slate-950 border border-amber-600/50">[08:40:10] AuthLog: 14 lần đăng nhập sai liên tiếp vào admin.ops từ 198.51.100.91</div>
            <div class="p-2 rounded bg-slate-950 border border-rose-600/60">[08:41:11] SIEM CORRELATION (CRITICAL): Chuỗi Brute-Force bất thường ngoài giờ → Tự động khóa tạm tài khoản &amp; mở Ticket SOC #AL-1!</div>
            <div class="p-2 rounded bg-slate-950 border border-emerald-600/50">[08:42:00] Response: Đã thu hồi phiên, bật MFA và chặn IP 198.51.100.91 tại Firewall biên.</div>
          </div>
        `;
        return;
      }

      if (simId === 'cy-sim-backup') {
        body.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
            <div class="p-3 rounded-xl bg-slate-950 border border-blue-700/60"><div class="text-xl font-extrabold text-sky-400">3</div><div class="font-bold">3 Bản dữ liệu</div><div class="text-slate-400">1 bản chính + 2 bản sao lưu mã hóa</div></div>
            <div class="p-3 rounded-xl bg-slate-950 border border-teal-700/60"><div class="text-xl font-extrabold text-teal-400">2</div><div class="font-bold">2 Loại phương tiện</div><div class="text-slate-400">NAS cục bộ + Lưu trữ tách biệt</div></div>
            <div class="p-3 rounded-xl bg-slate-950 border border-emerald-700/60"><div class="text-xl font-extrabold text-emerald-400">1</div><div class="font-bold">1 Bản Ngoại tuyến / Bất biến</div><div class="text-slate-400">Chống Ransomware &amp; kiểm thử phục hồi định kỳ</div></div>
          </div>
        `;
        return;
      }

      // Default / cy-sim-ir
      const irSteps = [
        '1. Chuẩn bị (Preparation): Sẵn sàng Playbook, Backup 3-2-1, danh bạ khẩn cấp.',
        '2. Phát hiện & Phân tích (Detection & Analysis): Xác minh log SIEM, khoanh vùng phạm vi.',
        '3. Cô lập, Loại bỏ & Phục hồi (Containment, Eradication & Recovery): Cách ly máy, thu hồi khóa, vá lỗi, Restore sạch.',
        '4. Bài học sau sự cố (Post-Incident Activity): Lập báo cáo sự cố & nâng cấp phòng thủ.'
      ];
      let cur = 0;
      const drawIr = () => {
        body.innerHTML = `
          <button data-nx class="px-3 py-1.5 rounded bg-blue-600 text-white font-bold">Chuyển giai đoạn tiếp theo (${cur + 1}/4)</button>
          <div class="space-y-1.5">${irSteps.map((s, i) => `<div class="p-2.5 rounded-xl border ${i <= cur ? 'bg-teal-950/40 border-teal-600/60 text-slate-100' : 'bg-slate-950 border-slate-800 text-slate-500'}">${i <= cur ? '✅ ' : '⏳ '}${esc(s)}</div>`).join('')}</div>
        `;
        body.querySelector('[data-nx]').addEventListener('click', () => { cur = (cur + 1) % 4; drawIr(); });
      };
      drawIr();
    }

    toggleBtn.addEventListener('click', () => {
      running = !running;
      toggleBtn.textContent = running ? '⏸ Tạm dừng' : '▶ Tiếp tục';
    });
    resetBtn.addEventListener('click', initSim);
    initSim();
  }

  global.CYBER_SIM_META = CYBER_SIM_META;
  global.mountCyberInlineSim = mountCyberInlineSim;
})(typeof window !== 'undefined' ? window : globalThis);
