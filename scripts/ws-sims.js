/* ============================================================================
   HỌC VIỆN CODEHUB — 20 DEDICATED WINDOWS SERVER INTERACTIVE SIMULATIONS
   Embedded directly into all 80 lessons of courses/windows_server.html
   100% Pure Client-Side JavaScript — Zero External APIs, Zero Real OS Access
   ============================================================================ */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const WS_SIM_META = {
    'ws-sim-client-server': { title: 'Mô phỏng Kiến trúc Client–Server & Workgroup vs Domain', icon: '🖥️', lab: 'dashboard' },
    'ws-sim-osi-tcpip':     { title: 'Mô phỏng Đóng gói dữ liệu 7 tầng OSI & TCP/IP', icon: '📦', lab: 'topology' },
    'ws-sim-subnetting':    { title: 'Mô phỏng Chia mạng con IPv4 / FLSM / VLSM', icon: '🧮', lab: 'netcalc' },
    'ws-sim-install':       { title: 'Mô phỏng Cài đặt Windows Server 2022/2025', icon: '💿', lab: 'setup' },
    'ws-sim-roles':         { title: 'Mô phỏng Cài đặt Roles, Features & Services', icon: '⚙️', lab: 'server_manager' },
    'ws-sim-adds':          { title: 'Mô phỏng Nâng cấp Domain Controller & Kerberos', icon: '🏛️', lab: 'ad' },
    'ws-sim-forest':        { title: 'Mô phỏng Forest, Tree, Domain & 5 FSMO Roles', icon: '🌳', lab: 'ad' },
    'ws-sim-aduc':          { title: 'Mô phỏng Quản lý OU, User & Nhóm AGDLP', icon: '👥', lab: 'ad' },
    'ws-sim-joindomain':    { title: 'Mô phỏng Đưa Windows 11 gia nhập Domain', icon: '🔗', lab: 'ad' },
    'ws-sim-dns':           { title: 'Mô phỏng Phân giải tên miền DNS & Bản ghi tài nguyên', icon: '🧭', lab: 'dns' },
    'ws-sim-dhcp':          { title: 'Mô phỏng Cấp phát IP động DHCP (4 bước DORA)', icon: '📡', lab: 'dhcp' },
    'ws-sim-permissions':   { title: 'Mô phỏng Tính quyền hiệu lực NTFS ∩ Share Permissions', icon: '🔐', lab: 'fileserver' },
    'ws-sim-gpo':           { title: 'Mô phỏng Group Policy (LSDOU, Block & Enforced)', icon: '📜', lab: 'gpo' },
    'ws-sim-raid':          { title: 'Mô phỏng Ổ đĩa, Dung lượng & Chịu lỗi RAID 0/1/5/6/10', icon: '💾', lab: 'storage' },
    'ws-sim-iis':           { title: 'Mô phỏng Máy chủ Web IIS, HTTPS/SNI & AppPool', icon: '🌐', lab: 'iis' },
    'ws-sim-hyperv':        { title: 'Mô phỏng Ảo hóa Hyper-V, vSwitch & Checkpoint', icon: '☁️', lab: 'hyperv' },
    'ws-sim-firewall':      { title: 'Mô phỏng Lọc gói tin Windows Defender Firewall', icon: '🛡️', lab: 'firewall' },
    'ws-sim-backup':        { title: 'Mô phỏng Chiến lược Sao lưu 3-2-1 & Phục hồi dữ liệu', icon: '🔄', lab: 'backup' },
    'ws-sim-troubleshoot':  { title: 'Mô phỏng Quy trình Chẩn đoán & Xử lý sự cố mạng', icon: '🩺', lab: 'troubleshoot' },
    'ws-sim-enterprise':    { title: 'Mô phỏng Kiến trúc Mạng Trường học & Doanh nghiệp', icon: '🏫', lab: 'topology' }
  };

  function mountWsInlineSim(simId, containerEl) {
    if (!containerEl) return;
    const meta = WS_SIM_META[simId] || WS_SIM_META['ws-sim-client-server'];

    containerEl.innerHTML = `
      <div class="rounded-2xl border border-slate-700/80 bg-slate-900/95 text-slate-100 overflow-hidden shadow-lg">
        <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-800/90 border-b border-slate-700/80">
          <div class="flex items-center gap-2 text-sm font-bold text-sky-300">
            <span>${meta.icon}</span>
            <span>${esc(meta.title)}</span>
          </div>
          <a href="windows_server_lab.html?module=${encodeURIComponent(meta.lab)}" target="_blank" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition">Mở toàn phần trong Lab ↗</a>
        </div>
        <div class="p-4" data-sim-body></div>
      </div>
    `;

    const body = containerEl.querySelector('[data-sim-body]');

    // 1. Client-Server vs Workgroup
    if (simId === 'ws-sim-client-server') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex flex-wrap gap-2">
            <button data-m="workgroup" class="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 font-bold">Workgroup (Peer-to-Peer)</button>
            <button data-m="domain" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold">Domain (Client–Server AD DS)</button>
            <label class="flex items-center gap-2 ml-auto text-slate-300">Số máy trạm: <input type="range" data-pc min="5" max="150" value="40" class="w-28 accent-teal-500"><span data-pcv class="font-mono font-bold text-teal-300">40 PC</span></label>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2"></div>
        </div>
      `;
      let mode = 'domain';
      const rng = body.querySelector('[data-pc]');
      const out = body.querySelector('[data-out]');
      function render() {
        const n = Number(rng.value);
        body.querySelector('[data-pcv]').textContent = n + ' PC';
        if (mode === 'workgroup') {
          out.innerHTML = `
            <div class="font-bold text-amber-300">Mô hình Workgroup (${n} máy trạm độc lập)</div>
            <div class="grid grid-cols-3 gap-2 text-center font-mono">
              <div class="p-2 rounded bg-slate-900 border border-slate-700">Số lần tạo 1 user mới:<br><strong class="text-rose-400 text-base">${n} lần</strong></div>
              <div class="p-2 rounded bg-slate-900 border border-slate-700">Triển khai chính sách:<br><strong class="text-rose-400 text-base">Thủ công từng máy</strong></div>
              <div class="p-2 rounded bg-slate-900 border border-slate-700">Khuyến nghị:<br><strong class="text-amber-300 text-base">${n <= 10 ? 'Phù hợp (≤10 PC)' : 'KHÔNG phù hợp!'}</strong></div>
            </div>
            <div class="text-slate-300">Mỗi máy tự lưu SAM database cục bộ → đổi mật khẩu hay khóa USB phải đi cấu hình trên cả ${n} máy.</div>
          `;
        } else {
          out.innerHTML = `
            <div class="font-bold text-emerald-300">Mô hình Domain Active Directory (${n} máy trạm + DC01)</div>
            <div class="grid grid-cols-3 gap-2 text-center font-mono">
              <div class="p-2 rounded bg-slate-900 border border-emerald-700/50">Số lần tạo 1 user mới:<br><strong class="text-emerald-400 text-base">1 lần trên DC01</strong></div>
              <div class="p-2 rounded bg-slate-900 border border-emerald-700/50">Áp GPO cho ${n} máy:<br><strong class="text-emerald-400 text-base">Tự động qua OU</strong></div>
              <div class="p-2 rounded bg-slate-900 border border-emerald-700/50">Đăng nhập một lần:<br><strong class="text-sky-300 text-base">Kerberos SSO</strong></div>
            </div>
            <div class="text-slate-300">Xác thực tập trung qua DC01.school.example: quản trị viên tạo tài khoản, phân quyền File Server và áp GPO đồng bộ cho cả ${n} máy chỉ trong vài giây.</div>
          `;
        }
      }
      body.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => {
        mode = b.getAttribute('data-m');
        body.querySelectorAll('[data-m]').forEach(x => x.className = x.getAttribute('data-m') === mode ? 'px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold' : 'px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 font-bold');
        render();
      }));
      rng.addEventListener('input', render);
      render();
      return;
    }

    // 2. OSI & TCP/IP Encapsulation
    if (simId === 'ws-sim-osi-tcpip') {
      const layers = [
        { osi: '7. Application', tcpip: 'Application', pdu: 'Data', proto: 'HTTPS / DNS / SMB', hdr: '[HTTP GET /portal]' },
        { osi: '6. Presentation', tcpip: 'Application', pdu: 'Data', proto: 'TLS 1.3 Encryption', hdr: '[TLS Ciphertext]' },
        { osi: '5. Session', tcpip: 'Application', pdu: 'Data', proto: 'Session ID / RPC', hdr: '[Session Token]' },
        { osi: '4. Transport', tcpip: 'Transport', pdu: 'Segment / Datagram', proto: 'TCP Port 443 / UDP 53', hdr: '[Src:51234 | Dst:443]' },
        { osi: '3. Network', tcpip: 'Internet', pdu: 'Packet', proto: 'IPv4 / ICMP / Router', hdr: '[192.168.20.21 → 192.168.10.14]' },
        { osi: '2. Data Link', tcpip: 'Network Access', pdu: 'Frame', proto: 'Ethernet / MAC / Switch', hdr: '[MAC Src → MAC GW | FCS]' },
        { osi: '1. Physical', tcpip: 'Network Access', pdu: 'Bits', proto: 'Cáp Cat6 / Quang / Wi-Fi', hdr: '10110010 01001101...' }
      ];
      let step = 0;
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex items-center gap-2">
            <button data-prev class="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 font-bold">◀ Tầng trên</button>
            <button data-next class="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold">Đóng gói tầng dưới ▶</button>
            <span data-lbl class="ml-auto font-mono text-teal-300 font-bold"></span>
          </div>
          <div data-list class="space-y-1.5"></div>
        </div>
      `;
      function render() {
        const cur = layers[step];
        body.querySelector('[data-lbl]').textContent = `PDU: ${cur.pdu} (${cur.tcpip})`;
        body.querySelector('[data-list]').innerHTML = layers.map((l, i) => `
          <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border ${i === step ? 'bg-blue-950/70 border-blue-400 text-white' : (i < step ? 'bg-slate-900/70 border-teal-800/60 text-slate-300' : 'bg-slate-950/60 border-slate-800 text-slate-500')}">
            <span class="font-bold w-36">${esc(l.osi)}</span>
            <span class="font-mono text-[11px] text-teal-300">${esc(l.pdu)}</span>
            <span class="text-slate-300">${esc(l.proto)}</span>
            <span class="font-mono text-[11px] text-amber-300">${i <= step ? esc(l.hdr) : '—'}</span>
          </div>
        `).join('');
      }
      body.querySelector('[data-prev]').addEventListener('click', () => { step = Math.max(0, step - 1); render(); });
      body.querySelector('[data-next]').addEventListener('click', () => { step = Math.min(layers.length - 1, step + 1); render(); });
      render();
      return;
    }

    // 3. Subnetting (reuses full WsNetCalc)
    if (simId === 'ws-sim-subnetting') {
      if (global.mountWsNetworkCalc) {
        global.mountWsNetworkCalc(body);
      } else {
        body.innerHTML = '<div class="text-xs text-slate-300">Đang nạp bộ tính mạng IPv4/FLSM/VLSM...</div>';
      }
      return;
    }

    // 4. Windows Server Install Wizard
    if (simId === 'ws-sim-install') {
      body.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="space-y-2">
            <div><label class="text-slate-400">Phiên bản:</label>
              <select data-ed class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700 text-slate-100">
                <option value="2025-de">Windows Server 2025 Datacenter (Desktop Experience)</option>
                <option value="2025-core">Windows Server 2025 Standard (Server Core)</option>
                <option value="2022-de">Windows Server 2022 Standard (Desktop Experience)</option>
                <option value="2019-core">Windows Server 2019 Standard (Server Core)</option>
              </select>
            </div>
            <div><label class="text-slate-400">Tên máy chủ (Hostname):</label><input data-hn value="DC01-LAB" class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700 font-mono"></div>
            <div><label class="text-slate-400">IPv4 tĩnh:</label><input data-ip value="192.168.10.20/24" class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700 font-mono text-teal-300"></div>
            <button data-go class="w-full py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold">▶ Chạy quy trình cài đặt &amp; Cấu hình ban đầu</button>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1 text-slate-300">
            <div class="text-sky-300 font-bold">Bảng so sánh &amp; Nhật ký cài đặt:</div>
            <div>Chọn phiên bản và nhấn Chạy để mô phỏng tiến trình cài đặt Windows Server.</div>
          </div>
        </div>
      `;
      body.querySelector('[data-go]').addEventListener('click', () => {
        const ed = body.querySelector('[data-ed]').value;
        const hn = body.querySelector('[data-hn]').value.trim() || 'SRV01';
        const ip = body.querySelector('[data-ip]').value.trim();
        const isCore = ed.includes('core');
        body.querySelector('[data-out]').innerHTML = `
          <div class="text-emerald-400 font-bold">✅ Cài đặt hoàn tất (${esc(ed.toUpperCase())})!</div>
          <div>1. Phân vùng GPT + NTFS (C:\\ 120 GB) — OK</div>
          <div>2. Giao diện quản trị: <strong class="text-amber-300">${isCore ? 'SConfig + PowerShell (Tiết kiệm ~45% RAM, ít bản vá hơn)' : 'GUI Desktop Experience + Server Manager'}</strong></div>
          <div>3. Đổi tên máy: Rename-Computer -NewName "${esc(hn)}" -Restart</div>
          <div>4. Gán IP tĩnh: ${esc(ip)} | TimeZone: UTC+07:00 Hanoi</div>
          <div class="text-sky-300 pt-1">Lưu ý thực tế: Server Core là khuyến nghị của Microsoft cho DC/DNS/DHCP trong môi trường sản xuất.</div>
        `;
      });
      return;
    }

    // 5. Roles & Services
    if (simId === 'ws-sim-roles') {
      const svcs = [
        { name: 'AD-Domain-Services', svc: 'NTDS', installed: true, running: true },
        { name: 'DNS', svc: 'DNS', installed: true, running: true },
        { name: 'DHCP', svc: 'DHCPServer', installed: true, running: true },
        { name: 'Web-Server (IIS)', svc: 'W3SVC', installed: false, running: false },
        { name: 'Hyper-V', svc: 'vmms', installed: false, running: false }
      ];
      function render() {
        body.innerHTML = `
          <div class="space-y-2 text-xs">
            <div class="text-slate-400">Nhấn để cài đặt Role hoặc Bật/Tắt dịch vụ và quan sát lệnh PowerShell tương ứng:</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${svcs.map((s, i) => `
                <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <div class="font-bold text-slate-100">${esc(s.name)}</div>
                    <div class="font-mono text-[11px] ${s.running ? 'text-emerald-400' : 'text-amber-400'}">Service ${s.svc}: ${s.installed ? (s.running ? 'Running' : 'Stopped') : 'Not Installed'}</div>
                  </div>
                  <button data-idx="${i}" class="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px]">${!s.installed ? 'Cài Role' : (s.running ? 'Stop' : 'Start')}</button>
                </div>
              `).join('')}
            </div>
            <div data-cmd class="p-2 rounded-lg bg-black/60 font-mono text-[11px] text-teal-300">PS C:\\&gt; Get-WindowsFeature | Where-Object {$_.Installed -eq $true}</div>
          </div>
        `;
        body.querySelectorAll('[data-idx]').forEach(btn => btn.addEventListener('click', () => {
          const s = svcs[Number(btn.getAttribute('data-idx'))];
          let cmdText = '';
          if (!s.installed) { s.installed = true; s.running = true; cmdText = `Install-WindowsFeature -Name ${s.name.split(' ')[0]} -IncludeManagementTools`; }
          else { s.running = !s.running; cmdText = `${s.running ? 'Start-Service' : 'Stop-Service'} -Name ${s.svc}`; }
          render();
          body.querySelector('[data-cmd]').textContent = 'PS C:\\> ' + cmdText;
        }));
      }
      render();
      return;
    }

    // 6. AD DS Promote & Kerberos
    if (simId === 'ws-sim-adds') {
      const steps = [
        '1. Cài đặt vai trò AD-Domain-Services + DNS Server trên máy chủ có IP tĩnh (192.168.10.10).',
        '2. Chạy Install-ADDSForest -DomainName "school.example" và đặt mật khẩu DSRM an toàn.',
        '3. Khởi tạo cơ sở dữ liệu NTDS.dit, thư mục chia sẻ SYSVOL và bản ghi DNS SRV (_ldap._tcp).',
        '4. Người dùng đăng nhập → KDC cấp vé TGT (Ticket Granting Ticket) theo giao thức Kerberos (Port 88).',
        '5. Người dùng truy cập \\\\FILE01\\TaiLieu → KDC cấp Service Ticket (TGS) xác thực không cần gửi lại mật khẩu!'
      ];
      let cur = 0;
      function render() {
        body.innerHTML = `
          <div class="space-y-2 text-xs">
            <div class="flex gap-2">
              <button data-st class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold">▶ Bước tiếp theo (${cur + 1}/${steps.length})</button>
              <button data-rs class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold">↺ Đặt lại</button>
            </div>
            <div class="space-y-1.5">
              ${steps.map((t, i) => `<div class="p-2.5 rounded-lg border ${i <= cur ? 'bg-teal-950/40 border-teal-600/60 text-slate-100' : 'bg-slate-950 border-slate-800 text-slate-500'}">${i <= cur ? '✅ ' : '⏳ '}${esc(t)}</div>`).join('')}
            </div>
          </div>
        `;
        body.querySelector('[data-st]').addEventListener('click', () => { cur = Math.min(steps.length - 1, cur + 1); render(); });
        body.querySelector('[data-rs]').addEventListener('click', () => { cur = 0; render(); });
      }
      render();
      return;
    }

    // 7. Forest, Tree, Domain & FSMO
    if (simId === 'ws-sim-forest') {
      const fsmo = [
        { role: 'Schema Master', scope: 'Forest-wide', impact: 'Quản lý định nghĩa lớp đối tượng và thuộc tính trong toàn Forest.' },
        { role: 'Domain Naming Master', scope: 'Forest-wide', impact: 'Kiểm soát việc thêm hoặc xóa Domain trong Forest.' },
        { role: 'PDC Emulator', scope: 'Domain-wide', impact: 'Đồng bộ thời gian miền, xử lý đổi mật khẩu & khóa tài khoản ưu tiên, chỉnh sửa GPO.' },
        { role: 'RID Master', scope: 'Domain-wide', impact: 'Cấp phát khối RID (500 ID/lần) cho các DC để tạo SID duy nhất.' },
        { role: 'Infrastructure Master', scope: 'Domain-wide', impact: 'Cập nhật tham chiếu đối tượng giữa các Domain khác nhau trong Forest.' }
      ];
      body.innerHTML = `
        <div class="space-y-2 text-xs">
          <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-teal-300">
            Forest: school.example ──┬── Tree 1: school.example (Root) ── Child: cs.school.example<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── Tree 2: lab.example (Two-way Transitive Trust)
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            ${fsmo.map(f => `<div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800"><div class="font-bold text-sky-300">${esc(f.role)}</div><div class="text-[10px] font-mono text-amber-300 mb-1">${esc(f.scope)}</div><div class="text-slate-300">${esc(f.impact)}</div></div>`).join('')}
          </div>
        </div>
      `;
      return;
    }

    // 8. ADUC OU, User & AGDLP
    if (simId === 'ws-sim-aduc') {
      const users = [{ sam: 'gv.minh', ou: 'GiaoVien', grp: 'GG_GiaoVien → DL_TaiLieu_RW' }];
      function render() {
        body.innerHTML = `
          <div class="space-y-3 text-xs">
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input data-u placeholder="SamAccountName (vd: gv.hoa)" class="px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 font-mono">
              <select data-o class="px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700"><option>GiaoVien</option><option>HocSinh</option><option>HanhChinh</option><option>BanGiamHieu</option></select>
              <select data-g class="px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700"><option>GG_GiaoVien → DL_TaiLieu_RW</option><option>GG_HocSinh → DL_TaiLieu_RO</option><option>GG_HanhChinh → DL_HoSo_RW</option></select>
              <button data-add class="px-3 py-1.5 rounded bg-teal-600 hover:bg-teal-500 text-white font-bold">+ Tạo theo AGDLP</button>
            </div>
            <div class="space-y-1 font-mono text-[11px]">
              ${users.map(u => `<div class="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between"><span class="text-sky-300">${esc(u.sam)}</span><span class="text-slate-400">OU=${esc(u.ou)}</span><span class="text-emerald-300">${esc(u.grp)}</span></div>`).join('')}
            </div>
          </div>
        `;
        body.querySelector('[data-add]').addEventListener('click', () => {
          const u = body.querySelector('[data-u]').value.trim() || ('user.' + (users.length + 1));
          users.push({ sam: u, ou: body.querySelector('[data-o]').value, grp: body.querySelector('[data-g]').value });
          render();
        });
      }
      render();
      return;
    }

    // 9. Join Domain Windows 11
    if (simId === 'ws-sim-joindomain') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div><label class="text-slate-400">Tên miền đích:</label><input data-dom value="school.example" class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700 font-mono"></div>
            <div><label class="text-slate-400">Preferred DNS trên Win 11:</label><input data-dns value="8.8.8.8" class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700 font-mono text-amber-300"></div>
            <div class="flex items-end"><button data-join class="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold">Gia nhập Domain</button></div>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">Thử nhấn "Gia nhập Domain" với DNS 8.8.8.8, sau đó sửa thành 192.168.10.10 (DC01) để quan sát sự khác biệt!</div>
        </div>
      `;
      body.querySelector('[data-join]').addEventListener('click', () => {
        const dom = body.querySelector('[data-dom]').value.trim().toLowerCase();
        const dns = body.querySelector('[data-dns]').value.trim();
        const out = body.querySelector('[data-out]');
        if (dns !== '192.168.10.10' && dns !== '192.168.10.11') {
          out.innerHTML = `<div class="text-rose-400 font-bold">❌ LỖI: An Active Directory Domain Controller (AD DC) for the domain "${esc(dom)}" could not be contacted!</div><div>Nguyên nhân: DNS ${esc(dns)} không có bản ghi SRV <code>_ldap._tcp.dc._msdcs.${esc(dom)}</code>. Hãy đổi Preferred DNS về <code>192.168.10.10</code>!</div>`;
        } else if (dom !== 'school.example') {
          out.innerHTML = `<div class="text-amber-300 font-bold">⚠️ Không tìm thấy miền "${esc(dom)}". Miền trong phòng Lab là <code>school.example</code>.</div>`;
        } else {
          out.innerHTML = `<div class="text-emerald-400 font-bold">✅ Welcome to the school.example domain!</div><div>Windows 11 đã truy vấn thành công bản ghi SRV trên DC01 (192.168.10.10), tạo Computer Account và yêu cầu khởi động lại.</div>`;
        }
      });
      return;
    }

    // 10. DNS Resolver
    if (simId === 'ws-sim-dns') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input data-q value="portal.school.example" class="sm:col-span-2 px-3 py-2 rounded bg-slate-950 border border-slate-700 font-mono text-teal-300">
            <select data-t class="px-2.5 py-2 rounded bg-slate-950 border border-slate-700 font-mono"><option>A</option><option>CNAME</option><option>AAAA</option><option>MX</option><option>SRV</option><option>PTR</option></select>
            <button data-go class="px-3 py-2 rounded bg-teal-600 hover:bg-teal-500 text-white font-bold">Truy vấn DNS</button>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1"></div>
        </div>
      `;
      function run() {
        const q = body.querySelector('[data-q]').value.trim();
        const t = body.querySelector('[data-t]').value;
        const res = global.WsLabState ? global.WsLabState.resolveDns(q, t) : { ok: true, status: 'NOERROR', answer: '192.168.10.14', trace: ['Phân giải mẫu: ' + q + ' → 192.168.10.14'] };
        body.querySelector('[data-out]').innerHTML = `
          <div class="${res.ok ? 'text-emerald-400' : 'text-rose-400'} font-bold">${res.ok ? '✅ ' + esc(res.status) + ' → ' + esc(res.answer) : '❌ ' + esc(res.status)}</div>
          ${res.trace.map(x => `<div class="text-slate-300">${esc(x)}</div>`).join('')}
        `;
      }
      body.querySelector('[data-go]').addEventListener('click', run);
      run();
      return;
    }

    // 11. DHCP DORA
    if (simId === 'ws-sim-dhcp') {
      const steps = [
        { k: 'D — DISCOVER', dir: 'Client → Broadcast (255.255.255.255:67)', msg: 'PM01-PC99 gửi gói Broadcast tìm DHCP Server khả dụng.' },
        { k: 'O — OFFER', dir: 'DHCP01 (192.168.10.12) → Client', msg: 'DHCP01 đề nghị IP 192.168.20.45/24, Gateway 192.168.20.1, DNS 192.168.10.10, Lease 8h.' },
        { k: 'R — REQUEST', dir: 'Client → Broadcast', msg: 'PM01-PC99 chấp nhận đề nghị từ DHCP01 và thông báo các DHCP khác biết.' },
        { k: 'A — ACKNOWLEDGE', dir: 'DHCP01 → Client', msg: 'DHCP01 xác nhận hoàn tất và ghi Lease vào cơ sở dữ liệu Scope_PhongMay.' }
      ];
      let idx = 0;
      function render() {
        body.innerHTML = `
          <div class="space-y-2 text-xs">
            <div class="flex gap-2">
              <button data-n class="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold">▶ Bước DORA kế tiếp (${idx + 1}/4)</button>
              <button data-fail class="px-3 py-1.5 rounded bg-rose-900/70 hover:bg-rose-800 text-rose-200 font-bold">Mô phỏng DHCP lỗi (APIPA)</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${steps.map((s, i) => `<div class="p-2.5 rounded-xl border ${i <= idx ? 'bg-blue-950/50 border-blue-500/60' : 'bg-slate-950 border-slate-800 opacity-50'}"><div class="font-bold text-teal-300">${esc(s.k)}</div><div class="font-mono text-[10px] text-amber-300">${esc(s.dir)}</div><div class="text-slate-200 mt-1">${esc(s.msg)}</div></div>`).join('')}
            </div>
            <div data-apipa></div>
          </div>
        `;
        body.querySelector('[data-n]').addEventListener('click', () => { idx = (idx + 1) % 4; render(); });
        body.querySelector('[data-fail]').addEventListener('click', () => {
          body.querySelector('[data-apipa]').innerHTML = '<div class="p-2.5 rounded-lg bg-rose-950/60 border border-rose-500/50 text-rose-200 font-mono">⚠️ Không nhận được DHCP Offer sau khi hết thời gian chờ → Windows tự gán địa chỉ APIPA 169.254.x.y/16 (chỉ giao tiếp nội bộ cục bộ, không ra mạng/Domain được).</div>';
        });
      }
      render();
      return;
    }

    // 12. Share ∩ NTFS Permissions
    if (simId === 'ws-sim-permissions') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div><label class="text-slate-400">Share Permission (Qua mạng):</label><select data-sh class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700"><option value="1">Read</option><option value="3" selected>Change</option><option value="4">Full Control</option><option value="0">Deny</option></select></div>
            <div><label class="text-slate-400">NTFS Permission (Thư mục):</label><select data-nt class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700"><option value="1">Read</option><option value="3">Modify</option><option value="4" selected>Full Control</option><option value="0">Explicit Deny</option></select></div>
            <div><label class="text-slate-400">Kiểu truy cập:</label><select data-md class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700"><option value="net">Qua mạng (\\\\FILE01\\Share)</option><option value="loc">Cục bộ trên FILE01</option></select></div>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800"></div>
        </div>
      `;
      const names = { 0: 'No Access (Bị chặn)', 1: 'Read (Chỉ đọc)', 3: 'Modify / Change (Đọc, Ghi, Sửa, Xóa)', 4: 'Full Control (Toàn quyền)' };
      function calc() {
        const sh = Number(body.querySelector('[data-sh]').value);
        const nt = Number(body.querySelector('[data-nt]').value);
        const net = body.querySelector('[data-md]').value === 'net';
        const eff = net ? Math.min(sh, nt) : nt;
        body.querySelector('[data-out]').innerHTML = `
          <div class="font-bold text-sm ${eff === 0 ? 'text-rose-400' : 'text-emerald-400'}">Quyền hiệu lực (Effective Access): ${names[eff]}</div>
          <div class="text-slate-300 mt-1">${net ? 'Truy cập qua mạng lấy phần GIAO HẸP NHẤT giữa Share và NTFS (Deny luôn thắng Allow).' : 'Truy cập cục bộ trên máy chủ bỏ qua Share Permissions, chỉ áp dụng NTFS.'}</div>
        `;
      }
      body.querySelectorAll('select').forEach(s => s.addEventListener('change', calc));
      calc();
      return;
    }

    // 13. GPO LSDOU / Block / Enforced
    if (simId === 'ws-sim-gpo') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex flex-wrap gap-4">
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" data-blk class="accent-amber-500"> Bật Block Inheritance trên OU PhongMay01</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" data-enf class="accent-rose-500"> Bật Enforced trên Default Domain Policy</label>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"></div>
        </div>
      `;
      function calc() {
        const blk = body.querySelector('[data-blk]').checked;
        const enf = body.querySelector('[data-enf]').checked;
        let win = 'OU PhongMay01 (thắng theo thứ tự LSDOU — gần đối tượng hơn)';
        if (enf) win = 'Default Domain Policy (ENFORCED luôn ghi đè cả Block Inheritance lẫn GPO của OU!)';
        else if (blk) win = 'OU PhongMay01 (Block Inheritance đã chặn kế thừa từ Domain Policy)';
        body.querySelector('[data-out]').innerHTML = `
          <div class="font-bold text-sky-300">Thứ tự áp dụng chuẩn: Local → Site → Domain → OU (LSDOU)</div>
          <div class="text-emerald-300 font-semibold">Chính sách thắng khi có xung đột: ${win}</div>
          <div class="text-slate-400 font-mono">Kiểm chứng trên Windows 11 bằng lệnh: gpupdate /force && gpresult /r</div>
        `;
      }
      body.querySelectorAll('input').forEach(i => i.addEventListener('change', calc));
      calc();
      return;
    }

    // 14. RAID Simulator
    if (simId === 'ws-sim-raid') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div><label class="text-slate-400">Mức RAID</label><select data-lv class="w-full mt-1 p-1.5 rounded bg-slate-950 border border-slate-700 font-mono"><option>RAID0</option><option>RAID1</option><option selected>RAID5</option><option>RAID6</option><option>RAID10</option></select></div>
            <div><label class="text-slate-400">Số ổ đĩa</label><input type="number" data-n min="2" max="12" value="4" class="w-full mt-1 p-1.5 rounded bg-slate-950 border border-slate-700 font-mono"></div>
            <div><label class="text-slate-400">Dung lượng/ổ (GB)</label><input type="number" data-s min="100" max="8000" step="100" value="500" class="w-full mt-1 p-1.5 rounded bg-slate-950 border border-slate-700 font-mono"></div>
            <div><label class="text-slate-400">Số ổ đang hỏng</label><input type="number" data-f min="0" max="4" value="0" class="w-full mt-1 p-1.5 rounded bg-slate-950 border border-slate-700 font-mono text-rose-300"></div>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"></div>
        </div>
      `;
      function calc() {
        const res = global.WsLabState
          ? global.WsLabState.calculateRaid(body.querySelector('[data-lv]').value, body.querySelector('[data-n]').value, body.querySelector('[data-s]').value, body.querySelector('[data-f]').value)
          : { valid: false, error: 'Chưa nạp WsLabState' };
        const out = body.querySelector('[data-out]');
        if (!res.valid) { out.innerHTML = `<div class="text-rose-400 font-bold">⚠️ ${esc(res.error)}</div>`; return; }
        out.innerHTML = `
          <div class="flex flex-wrap gap-3 font-mono">
            <span class="text-teal-300 font-bold">Dung lượng khả dụng: ${res.usableGB} GB / ${res.rawGB} GB (${res.efficiencyPct}%)</span>
            <span class="text-sky-300">Chịu lỗi tối đa: ${res.maxFault} ổ</span>
          </div>
          <div class="font-bold ${res.health.startsWith('FAILED') ? 'text-rose-400' : (res.health.startsWith('DEGRADED') ? 'text-amber-300' : 'text-emerald-400')}">Trạng thái: ${esc(res.health)}</div>
          <div class="text-slate-300">${esc(res.speedNote)}</div>
          <div class="text-amber-300/90 text-[11px] pt-1 border-t border-slate-800">${esc(res.backupReminder)}</div>
        `;
      }
      body.querySelectorAll('select,input').forEach(el => el.addEventListener('input', calc));
      calc();
      return;
    }

    // 15. IIS Bindings & AppPool
    if (simId === 'ws-sim-iis') {
      body.innerHTML = `
        <div class="space-y-2 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label class="flex items-center gap-2 p-2 rounded bg-slate-950 border border-slate-800 cursor-pointer"><input type="checkbox" data-pool checked class="accent-emerald-500"> SchoolPortalPool: Started</label>
            <label class="flex items-center gap-2 p-2 rounded bg-slate-950 border border-slate-800 cursor-pointer"><input type="checkbox" data-sni checked class="accent-emerald-500"> Bật SNI cho HTTPS :443</label>
            <label class="flex items-center gap-2 p-2 rounded bg-slate-950 border border-slate-800 cursor-pointer"><input type="checkbox" data-dup class="accent-rose-500"> Tạo trùng Binding cổng 80</label>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono"></div>
        </div>
      `;
      function calc() {
        const pool = body.querySelector('[data-pool]').checked;
        const sni = body.querySelector('[data-sni]').checked;
        const dup = body.querySelector('[data-dup]').checked;
        const errs = [];
        if (!pool) errs.push('❌ HTTP 503 Service Unavailable — Application Pool đang Stopped!');
        if (!sni) errs.push('⚠️ Thiếu SNI (Server Name Indication) — Không thể chạy nhiều chứng chỉ HTTPS cùng IP 192.168.10.14:443.');
        if (dup) errs.push('❌ Lỗi trùng Binding TCP *:80 giữa Default Web Site và Portal.school.example!');
        body.querySelector('[data-out]').innerHTML = errs.length
          ? errs.map(e => `<div class="text-rose-300">${e}</div>`).join('')
          : '<div class="text-emerald-400 font-bold">✅ HTTPS 200 OK — https://portal.school.example &amp; https://elearning.school.example hoạt động đồng thời qua SNI!</div>';
      }
      body.querySelectorAll('input').forEach(i => i.addEventListener('change', calc));
      calc();
      return;
    }

    // 16. Hyper-V Virtual Switch & Resource Allocation
    if (simId === 'ws-sim-hyperv') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div><label class="text-slate-400">Loại Virtual Switch:</label><select data-sw class="w-full mt-1 p-2 rounded bg-slate-950 border border-slate-700"><option value="ext">External vSwitch</option><option value="int">Internal vSwitch</option><option value="prv">Private vSwitch</option></select></div>
            <div><label class="text-slate-400">Số VM chạy đồng thời:</label><input type="range" data-vm min="1" max="12" value="3" class="w-full mt-2 accent-teal-500"></div>
            <div><label class="text-slate-400">RAM mỗi VM (GB):</label><input type="range" data-rm min="2" max="16" step="2" value="4" class="w-full mt-2 accent-blue-500"></div>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1"></div>
        </div>
      `;
      function calc() {
        const sw = body.querySelector('[data-sw]').value;
        const n = Number(body.querySelector('[data-vm]').value);
        const r = Number(body.querySelector('[data-rm]').value);
        const usedRam = n * r;
        const swInfo = sw === 'ext' ? 'VM ↔ VM ↔ Host HV01 ↔ Mạng LAN/Internet (gắn NIC vật lý)' : (sw === 'int' ? 'VM ↔ VM ↔ Host HV01 (KHÔNG ra mạng LAN vật lý)' : 'Chỉ VM ↔ VM cô lập hoàn toàn (Lab bảo mật)');
        body.querySelector('[data-out]').innerHTML = `
          <div class="font-bold text-sky-300">Phạm vi kết nối vSwitch: ${swInfo}</div>
          <div class="font-mono ${usedRam > 56 ? 'text-rose-400 font-bold' : 'text-emerald-300'}">Tài nguyên Host HV01 (64 GB RAM): Đang cấp ${n} VM × ${r} GB = ${usedRam} GB ${usedRam > 56 ? '⚠️ QUÁ TẢI RAM HOST!' : '(An toàn)'}</div>
        `;
      }
      body.querySelectorAll('select,input').forEach(el => el.addEventListener('input', calc));
      calc();
      return;
    }

    // 17. Firewall Packet Tester
    if (simId === 'ws-sim-firewall') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <select data-proto class="p-2 rounded bg-slate-950 border border-slate-700 font-mono"><option>TCP</option><option>UDP</option><option>ICMP</option></select>
            <input type="number" data-port value="443" class="p-2 rounded bg-slate-950 border border-slate-700 font-mono" placeholder="Port">
            <input data-src value="192.168.20.21" class="p-2 rounded bg-slate-950 border border-slate-700 font-mono" placeholder="Source IP">
            <button data-go class="p-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold">Kiểm tra gói tin</button>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800"></div>
        </div>
      `;
      function run() {
        const res = global.WsLabState
          ? global.WsLabState.testFirewallPacket('Inbound', body.querySelector('[data-proto]').value, body.querySelector('[data-port]').value, body.querySelector('[data-src]').value, '192.168.10.14')
          : { allowed: true, reason: 'Cho phép mẫu' };
        body.querySelector('[data-out]').innerHTML = `<div class="font-bold ${res.allowed ? 'text-emerald-400' : 'text-rose-400'}">${res.allowed ? '✅ ALLOW' : '🚫 BLOCK'} — ${esc(res.reason)}</div>`;
      }
      body.querySelector('[data-go]').addEventListener('click', run);
      run();
      return;
    }

    // 18. Backup 3-2-1 & RPO/RTO
    if (simId === 'ws-sim-backup') {
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex flex-wrap gap-2">
            <button data-tp="full" class="px-3 py-1.5 rounded bg-blue-600 text-white font-bold">Full Backup</button>
            <button data-tp="inc" class="px-3 py-1.5 rounded bg-slate-800 border border-slate-600 font-bold">Incremental</button>
            <button data-tp="diff" class="px-3 py-1.5 rounded bg-slate-800 border border-slate-600 font-bold">Differential</button>
          </div>
          <div data-out class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"></div>
        </div>
      `;
      const info = {
        full: { t: 'Full Backup (Sao lưu toàn bộ)', speed: 'Chậm nhất / Tốn dung lượng nhất', restore: 'Nhanh nhất (chỉ cần 1 bản Full gần nhất)', wsb: 'Quy tắc 3-2-1: 3 bản dữ liệu, 2 loại phương tiện lưu trữ, 1 bản ngoài cơ sở (Offsite/Offline).' },
        inc:  { t: 'Incremental Backup (Sao lưu gia tăng)', speed: 'Nhanh nhất / Nhỏ nhất (chỉ lưu thay đổi từ bản backup gần nhất)', restore: 'Cần bản Full + toàn bộ chuỗi bản Incremental kế tiếp', wsb: 'Windows Server Backup thực tế dùng cơ chế VSS Block-Level Incremental để tối ưu không gian lưu trữ.' },
        diff: { t: 'Differential Backup (Sao lưu sai khác)', speed: 'Trung bình (lưu mọi thay đổi tính từ bản Full gần nhất)', restore: 'Nhanh (chỉ cần bản Full + 1 bản Differential cuối cùng)', wsb: 'Phù hợp cân bằng giữa tốc độ sao lưu hằng đêm và thời gian phục hồi RTO ngắn.' }
      };
      function show(k) {
        const d = info[k];
        body.querySelector('[data-out]').innerHTML = `
          <div class="font-bold text-teal-300">${d.t}</div>
          <div>• Tốc độ sao lưu: <span class="text-slate-200">${d.speed}</span></div>
          <div>• Phục hồi (Restore): <span class="text-emerald-300">${d.restore}</span></div>
          <div class="text-amber-300/90 pt-1 border-t border-slate-800">${d.wsb}</div>
        `;
      }
      body.querySelectorAll('[data-tp]').forEach(b => b.addEventListener('click', () => {
        const k = b.getAttribute('data-tp');
        body.querySelectorAll('[data-tp]').forEach(x => x.className = x.getAttribute('data-tp') === k ? 'px-3 py-1.5 rounded bg-blue-600 text-white font-bold' : 'px-3 py-1.5 rounded bg-slate-800 border border-slate-600 font-bold');
        show(k);
      }));
      show('full');
      return;
    }

    // 19. Troubleshooting Diagnostic Flowchart
    if (simId === 'ws-sim-troubleshoot') {
      const checks = [
        { cmd: 'ipconfig /all', ok: 'IP 192.168.20.21/24 (Không phải APIPA 169.254.x.y)', fail: 'Nếu thấy 169.254.x.y → Kiểm tra DHCP Server/Scope/Cable.' },
        { cmd: 'ping 192.168.20.1', ok: 'Thông Default Gateway (Lớp 2/Switch & VLAN OK)', fail: 'Nếu Timeout → Kiểm tra VLAN, cáp mạng hoặc trùng IP.' },
        { cmd: 'nslookup portal.school.example', ok: 'Phân giải ra 192.168.10.14 (DNS OK)', fail: 'Nếu NXDOMAIN/SERVFAIL → Kiểm tra dịch vụ DNS & bản ghi A/CNAME.' },
        { cmd: 'Test-NetConnection web01 -Port 443', ok: 'TcpTestSucceeded: True (IIS & Firewall OK)', fail: 'Nếu False → Kiểm tra dịch vụ W3SVC, AppPool & Windows Firewall.' }
      ];
      let step = 0;
      function render() {
        body.innerHTML = `
          <div class="space-y-2 text-xs">
            <button data-run class="px-3 py-1.5 rounded bg-teal-600 hover:bg-teal-500 text-white font-bold">▶ Chạy bước chẩn đoán tiếp theo (${step + 1}/4)</button>
            <div class="space-y-1.5">
              ${checks.map((c, i) => `<div class="p-2.5 rounded-xl border ${i <= step ? 'bg-slate-950 border-teal-700/70' : 'bg-slate-950/50 border-slate-800 opacity-50'}"><div class="font-mono font-bold text-sky-300">PS&gt; ${esc(c.cmd)}</div><div class="text-emerald-300">✓ Đạt: ${esc(c.ok)}</div><div class="text-amber-300/90">✗ Nếu lỗi: ${esc(c.fail)}</div></div>`).join('')}
            </div>
          </div>
        `;
        body.querySelector('[data-run]').addEventListener('click', () => { step = (step + 1) % checks.length; render(); });
      }
      render();
      return;
    }

    // 20. Enterprise / Smart School Network Blueprint
    body.innerHTML = `
      <div class="space-y-3 text-xs">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          <div class="p-2.5 rounded-xl bg-blue-950/50 border border-blue-700/60"><div class="font-bold text-blue-300">VLAN 10 — Server</div><div class="font-mono text-[11px]">192.168.10.0/24</div><div class="text-slate-400">DC, DNS, DHCP, FILE, IIS, BK, HV</div></div>
          <div class="p-2.5 rounded-xl bg-teal-950/50 border border-teal-700/60"><div class="font-bold text-teal-300">VLAN 20 — Phòng máy</div><div class="font-mono text-[11px]">192.168.20.0/24</div><div class="text-slate-400">3 Phòng máy (120 PC mô phỏng)</div></div>
          <div class="p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-700/60"><div class="font-bold text-emerald-300">VLAN 30 — Giáo viên</div><div class="font-mono text-[11px]">192.168.30.0/24</div><div class="text-slate-400">20 PC + Ổ mạng T:\\</div></div>
          <div class="p-2.5 rounded-xl bg-amber-950/50 border border-amber-700/60"><div class="font-bold text-amber-300">VLAN 40 — Hành chính</div><div class="font-mono text-[11px]">192.168.40.0/24</div><div class="text-slate-400">10 PC + Máy in mạng</div></div>
        </div>
        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
          Mô hình chuẩn <strong>school.example</strong> áp dụng phân tách VLAN, xác thực tập trung Active Directory, phân quyền AGDLP (Share ∩ NTFS), chính sách khóa USB phòng máy bằng GPO và sao lưu định kỳ 3-2-1. Nhấn nút <strong>"Mở toàn phần trong Lab ↗"</strong> để chỉnh sửa sơ đồ và mô phỏng gói tin trực tiếp!
        </div>
      </div>
    `;
  }

  global.WS_SIM_META = WS_SIM_META;
  global.mountWsInlineSim = mountWsInlineSim;
})(typeof window !== 'undefined' ? window : globalThis);
