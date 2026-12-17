/* ============================================================================
   HỌC VIỆN CODEHUB — INTERACTIVE NETWORK TOPOLOGY DESIGNER
   15 Device Types • Drag & Drop • Duplicate IP & Connectivity Validation
   Animated Packet Flow (ARP, ICMP, DNS, DHCP, HTTP, HTTPS, TCP, UDP)
   Save/Open JSON • Export SVG & PNG — 100% Isolated Client-Side SVG Engine
   ============================================================================ */
(function (global) {
  'use strict';

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const DEVICE_TYPES = [
    { type: 'windows-server', label: 'Windows Server', short: 'SRV', color: '#2563EB', icon: '🖥️' },
    { type: 'domain-controller', label: 'Domain Controller', short: 'DC', color: '#1D4ED8', icon: '🏛️' },
    { type: 'dns-server', label: 'DNS Server', short: 'DNS', color: '#0D9488', icon: '🧭' },
    { type: 'dhcp-server', label: 'DHCP Server', short: 'DHCP', color: '#0891B2', icon: '📡' },
    { type: 'file-server', label: 'File Server', short: 'FILE', color: '#0284C7', icon: '🗂️' },
    { type: 'web-server', label: 'Web Server (IIS)', short: 'IIS', color: '#7C3AED', icon: '🌐' },
    { type: 'backup-server', label: 'Backup Server', short: 'BK', color: '#059669', icon: '💾' },
    { type: 'database-server', label: 'Database Server', short: 'DB', color: '#4F46E5', icon: '🗄️' },
    { type: 'workstation', label: 'Windows 11 PC', short: 'PC', color: '#3B82F6', icon: '💻' },
    { type: 'router', label: 'Router', short: 'RTR', color: '#D97706', icon: '🔀' },
    { type: 'switch', label: 'Core Switch', short: 'SW', color: '#14B8A6', icon: '🔌' },
    { type: 'firewall', label: 'Firewall', short: 'FW', color: '#DC2626', icon: '🛡️' },
    { type: 'access-point', label: 'Access Point', short: 'AP', color: '#0EA5E9', icon: '📶' },
    { type: 'printer', label: 'Network Printer', short: 'PRT', color: '#64748B', icon: '🖨️' },
    { type: 'internet', label: 'Internet Cloud', short: 'WAN', color: '#475569', icon: '☁️' }
  ];

  const PROTOCOLS = {
    ARP:   { color: '#F59E0B', port: 'L2', desc: 'ARP Request (Broadcast FF:FF:FF:FF:FF:FF) → ARP Reply (Ánh xạ IP sang MAC)' },
    ICMP:  { color: '#10B981', port: 'L3', desc: 'ICMP Echo Request (Ping) → ICMP Echo Reply (Kiểm tra thông mạch)' },
    DNS:   { color: '#06B6D4', port: 'UDP/53', desc: 'DNS Query (portal.school.example) → DNS Response (192.168.10.14)' },
    DHCP:  { color: '#3B82F6', port: 'UDP/67-68', desc: 'DORA: Discover → Offer → Request → Acknowledge (Cấp phát IPv4)' },
    HTTP:  { color: '#8B5CF6', port: 'TCP/80', desc: 'TCP SYN/ACK → HTTP GET / → HTTP 200 OK (Không mã hóa)' },
    HTTPS: { color: '#22C55E', port: 'TCP/443', desc: 'TCP Handshake → TLS 1.3 Handshake → HTTPS Encrypted Data (SNI)' },
    TCP:   { color: '#EC4899', port: 'TCP', desc: 'TCP 3-Way Handshake: SYN → SYN-ACK → ACK → Truyền tin cậy' },
    UDP:   { color: '#F97316', port: 'UDP', desc: 'UDP Datagram không kết nối (Độ trễ thấp, không bắt tay 3 bước)' }
  };

  function createSchoolTopologyPreset() {
    return {
      name: 'Mạng Trường Học Thông Minh (school.example)',
      nodes: [
        { id: 'n-wan', type: 'internet', name: 'Internet', ip: '203.0.113.1', mask: '255.255.255.252', gateway: '', dns: '1.1.1.1', vlan: 0, x: 460, y: 46 },
        { id: 'n-fw', type: 'firewall', name: 'FW01', ip: '192.168.10.1', mask: '255.255.255.0', gateway: '203.0.113.1', dns: '192.168.10.10', vlan: 10, x: 460, y: 128 },
        { id: 'n-sw', type: 'switch', name: 'CORE-SW01', ip: '192.168.10.2', mask: '255.255.255.0', gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, x: 460, y: 222 },
        { id: 'n-dc', type: 'domain-controller', name: 'DC01 (AD+DNS)', ip: '192.168.10.10', mask: '255.255.255.0', gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, x: 120, y: 145 },
        { id: 'n-dhcp', type: 'dhcp-server', name: 'DHCP01', ip: '192.168.10.12', mask: '255.255.255.0', gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, x: 120, y: 235 },
        { id: 'n-file', type: 'file-server', name: 'FILE01', ip: '192.168.10.13', mask: '255.255.255.0', gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, x: 790, y: 145 },
        { id: 'n-web', type: 'web-server', name: 'WEB01 (IIS)', ip: '192.168.10.14', mask: '255.255.255.0', gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, x: 790, y: 235 },
        { id: 'n-bk', type: 'backup-server', name: 'BK01', ip: '192.168.10.15', mask: '255.255.255.0', gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10, x: 790, y: 330 },
        { id: 'n-pm1', type: 'workstation', name: 'PM01-PC01 (VLAN 20)', ip: '192.168.20.21', mask: '255.255.255.0', gateway: '192.168.20.1', dns: '192.168.10.10', vlan: 20, x: 220, y: 365 },
        { id: 'n-gv', type: 'workstation', name: 'GV-PC01 (VLAN 30)', ip: '192.168.30.21', mask: '255.255.255.0', gateway: '192.168.30.1', dns: '192.168.10.10', vlan: 30, x: 460, y: 365 },
        { id: 'n-hc', type: 'printer', name: 'PRINTER-HC01 (VLAN 40)', ip: '192.168.40.25', mask: '255.255.255.0', gateway: '192.168.40.1', dns: '192.168.10.10', vlan: 40, x: 675, y: 365 }
      ],
      links: [
        { id: 'l1', from: 'n-wan', to: 'n-fw', label: 'WAN /30' },
        { id: 'l2', from: 'n-fw', to: 'n-sw', label: 'Trunk' },
        { id: 'l3', from: 'n-sw', to: 'n-dc', label: 'VLAN 10' },
        { id: 'l4', from: 'n-sw', to: 'n-dhcp', label: 'VLAN 10' },
        { id: 'l5', from: 'n-sw', to: 'n-file', label: 'VLAN 10' },
        { id: 'l6', from: 'n-sw', to: 'n-web', label: 'VLAN 10' },
        { id: 'l7', from: 'n-sw', to: 'n-bk', label: 'VLAN 10' },
        { id: 'l8', from: 'n-sw', to: 'n-pm1', label: 'VLAN 20' },
        { id: 'l9', from: 'n-sw', to: 'n-gv', label: 'VLAN 30' },
        { id: 'l10', from: 'n-sw', to: 'n-hc', label: 'VLAN 40' }
      ]
    };
  }

  function detectDuplicateIps(topo) {
    const map = {};
    const dups = [];
    for (const n of topo.nodes) {
      if (!n.ip) continue;
      const ip = n.ip.trim();
      if (!map[ip]) map[ip] = [n];
      else map[ip].push(n);
    }
    for (const ip of Object.keys(map)) {
      if (map[ip].length > 1) dups.push({ ip, nodes: map[ip].map(n => n.name) });
    }
    return dups;
  }

  function findPath(topo, srcId, dstId) {
    if (srcId === dstId) return [srcId];
    const adj = {};
    topo.nodes.forEach(n => { adj[n.id] = []; });
    topo.links.forEach(l => {
      if (adj[l.from] && adj[l.to]) {
        adj[l.from].push(l.to);
        adj[l.to].push(l.from);
      }
    });
    const q = [[srcId]];
    const vis = new Set([srcId]);
    while (q.length) {
      const path = q.shift();
      const last = path[path.length - 1];
      for (const nxt of (adj[last] || [])) {
        if (nxt === dstId) return [...path, nxt];
        if (!vis.has(nxt)) {
          vis.add(nxt);
          q.push([...path, nxt]);
        }
      }
    }
    return null;
  }

  function validateTopology(topo) {
    const dups = detectDuplicateIps(topo);
    const isolated = topo.nodes.filter(n => !topo.links.some(l => l.from === n.id || l.to === n.id)).map(n => n.name);
    const issues = [];
    dups.forEach(d => issues.push(`Trùng địa chỉ IP ${d.ip} giữa: ${d.nodes.join(', ')}!`));
    if (isolated.length) issues.push(`Thiết bị chưa nối dây mạng: ${isolated.join(', ')}.`);
    return { ok: issues.length === 0, duplicates: dups, isolated, issues };
  }

  function buildSvgString(topo, selectedId, packetState) {
    const typeMap = {};
    DEVICE_TYPES.forEach(d => { typeMap[d.type] = d; });
    const nodeMap = {};
    topo.nodes.forEach(n => { nodeMap[n.id] = n; });
    const dupIps = new Set(detectDuplicateIps(topo).map(d => d.ip));

    const linksSvg = topo.links.map(l => {
      const a = nodeMap[l.from], b = nodeMap[l.to];
      if (!a || !b) return '';
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      return `
        <g class="topo-link" data-link-id="${escHtml(l.id)}">
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#475569" stroke-width="2.4" stroke-linecap="round"/>
          ${l.label ? `<rect x="${mx - 26}" y="${my - 9}" width="52" height="16" rx="4" fill="#0F172A" stroke="#334155" stroke-width="1"/><text x="${mx}" y="${my + 3}" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="monospace">${escHtml(l.label)}</text>` : ''}
        </g>
      `;
    }).join('');

    const nodesSvg = topo.nodes.map(n => {
      const meta = typeMap[n.type] || DEVICE_TYPES[0];
      const isSel = n.id === selectedId;
      const isDup = n.ip && dupIps.has(n.ip.trim());
      const stroke = isDup ? '#EF4444' : (isSel ? '#38BDF8' : meta.color);
      return `
        <g class="topo-node" data-node-id="${escHtml(n.id)}" transform="translate(${n.x},${n.y})" style="cursor:grab">
          <rect x="-56" y="-26" width="112" height="52" rx="10" fill="#0F172A" stroke="${stroke}" stroke-width="${isSel || isDup ? 3 : 2}"/>
          <rect x="-56" y="-26" width="112" height="16" rx="10" fill="${meta.color}" opacity="0.25"/>
          <text x="0" y="-14" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="700" font-family="sans-serif">${escHtml(meta.short)} • ${escHtml(n.name.slice(0, 14))}</text>
          <text x="0" y="5" text-anchor="middle" fill="${isDup ? '#FCA5A5' : '#5EEAD4'}" font-size="10" font-family="monospace">${escHtml(n.ip || 'No IP')}</text>
          <text x="0" y="19" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="monospace">VLAN ${n.vlan || 0}</text>
        </g>
      `;
    }).join('');

    let packetSvg = '';
    if (packetState && packetState.active && packetState.pos) {
      const pMeta = PROTOCOLS[packetState.protocol] || PROTOCOLS.ICMP;
      packetSvg = `
        <g transform="translate(${packetState.pos.x},${packetState.pos.y})">
          <circle r="13" fill="${pMeta.color}" opacity="0.25"/>
          <circle r="8" fill="${pMeta.color}" stroke="#FFFFFF" stroke-width="2"/>
          <text x="0" y="-14" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="800" font-family="monospace">${escHtml(packetState.protocol)}</text>
        </g>
      `;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 430" width="920" height="430" style="background:#0B1120;border-radius:12px;">
      <defs>
        <pattern id="wsTopoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E293B" stroke-width="0.7"/>
        </pattern>
      </defs>
      <rect width="920" height="430" fill="url(#wsTopoGrid)"/>
      ${linksSvg}
      ${nodesSvg}
      ${packetSvg}
    </svg>`;
  }

  function mountTopologyDesigner(containerEl) {
    if (!containerEl) return null;
    let topo = createSchoolTopologyPreset();
    let selectedId = topo.nodes[0].id;
    let linkMode = false;
    let linkStartId = null;
    let zoom = 1;
    let draggingId = null;

    // Packet animation state
    let pkt = { active: false, playing: false, protocol: 'DNS', path: [], hopIdx: 0, t: 0, speed: 1, pos: null, logs: [] };
    let rafId = null;

    containerEl.innerHTML = `
      <div class="ws-topo-root space-y-3">
        <!-- Toolbar -->
        <div class="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs">
          <select data-td-addtype class="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 font-semibold">
            ${DEVICE_TYPES.map(d => `<option value="${d.type}">${d.icon} ${escHtml(d.label)}</option>`).join('')}
          </select>
          <button type="button" data-td-add class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold">+ Thêm thiết bị</button>
          <button type="button" data-td-linkmode class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold border border-slate-600">🔗 Nối dây (Tắt)</button>
          <button type="button" data-td-check class="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold">✓ Kiểm tra IP &amp; Kết nối</button>
          <div class="flex items-center gap-1 ml-auto">
            <button type="button" data-td-zout class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold">−</button>
            <span data-td-zlabel class="font-mono text-slate-300 w-10 text-center">100%</span>
            <button type="button" data-td-zin class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold">+</button>
            <button type="button" data-td-reset class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold">Mẫu Trường học</button>
            <button type="button" data-td-savejson class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold">Lưu JSON</button>
            <button type="button" data-td-svg class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300 font-semibold">Xuất SVG</button>
            <button type="button" data-td-png class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold">Xuất PNG</button>
          </div>
        </div>

        <!-- Packet Simulator Bar -->
        <div class="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/70 text-xs">
          <span class="font-bold text-teal-300">📦 Mô phỏng gói tin:</span>
          <select data-td-proto class="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-amber-300 font-mono font-bold">
            ${Object.keys(PROTOCOLS).map(p => `<option value="${p}">${p} (${PROTOCOLS[p].port})</option>`).join('')}
          </select>
          <select data-td-src class="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200"></select>
          <span class="text-slate-400">→</span>
          <select data-td-dst class="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200"></select>
          <button type="button" data-td-play class="px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold">▶ Chạy</button>
          <button type="button" data-td-step class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold">⏭ Từng bước</button>
          <label class="flex items-center gap-1 text-slate-400">Tốc độ <input type="range" data-td-speed min="0.4" max="2.5" step="0.2" value="1" class="w-16 accent-teal-500"></label>
        </div>

        <!-- Main Canvas + Inspector -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div class="lg:col-span-8 overflow-auto rounded-xl border border-slate-700/80 bg-[#0B1120] p-1">
            <div data-td-stage style="transform-origin:top left;"></div>
          </div>
          <div class="lg:col-span-4 space-y-3">
            <div data-td-inspector class="p-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs space-y-2"></div>
            <div data-td-log class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 max-h-44 overflow-y-auto space-y-1">
              <div class="text-teal-400 font-bold">Nhật ký kiểm tra &amp; gói tin:</div>
            </div>
          </div>
        </div>
      </div>
    `;

    const stage = containerEl.querySelector('[data-td-stage]');
    const inspector = containerEl.querySelector('[data-td-inspector]');
    const logEl = containerEl.querySelector('[data-td-log]');
    const srcSel = containerEl.querySelector('[data-td-src]');
    const dstSel = containerEl.querySelector('[data-td-dst]');
    const protoSel = containerEl.querySelector('[data-td-proto]');
    const linkBtn = containerEl.querySelector('[data-td-linkmode]');
    const playBtn = containerEl.querySelector('[data-td-play]');
    const zLabel = containerEl.querySelector('[data-td-zlabel]');

    function appendLog(msg, cls) {
      const d = document.createElement('div');
      d.className = cls || 'text-slate-300';
      d.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${msg}`;
      logEl.appendChild(d);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function refreshSelectors() {
      const curS = srcSel.value || 'n-pm1';
      const curD = dstSel.value || 'n-web';
      const opts = topo.nodes.map(n => `<option value="${escHtml(n.id)}">${escHtml(n.name)} (${escHtml(n.ip)})</option>`).join('');
      srcSel.innerHTML = opts;
      dstSel.innerHTML = opts;
      if (topo.nodes.some(n => n.id === curS)) srcSel.value = curS;
      if (topo.nodes.some(n => n.id === curD)) dstSel.value = curD;
    }

    function renderInspector() {
      const node = topo.nodes.find(n => n.id === selectedId);
      if (!node) {
        inspector.innerHTML = '<div class="text-slate-400">Chọn một thiết bị trên sơ đồ để xem và cấu hình.</div>';
        return;
      }
      inspector.innerHTML = `
        <div class="flex items-center justify-between border-b border-slate-800 pb-2">
          <span class="font-bold text-slate-100 text-sm">Cấu hình thiết bị</span>
          <button type="button" data-td-delnode class="px-2 py-0.5 rounded bg-rose-900/60 hover:bg-rose-800 text-rose-200 text-[11px] font-bold">Xóa</button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div class="col-span-2"><label class="text-slate-400">Tên thiết bị</label><input data-f="name" value="${escHtml(node.name)}" class="w-full mt-0.5 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-100"></div>
          <div><label class="text-slate-400">IPv4</label><input data-f="ip" value="${escHtml(node.ip)}" class="w-full mt-0.5 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-teal-300 font-mono"></div>
          <div><label class="text-slate-400">Subnet Mask</label><input data-f="mask" value="${escHtml(node.mask)}" class="w-full mt-0.5 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono"></div>
          <div><label class="text-slate-400">Gateway</label><input data-f="gateway" value="${escHtml(node.gateway)}" class="w-full mt-0.5 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono"></div>
          <div><label class="text-slate-400">DNS</label><input data-f="dns" value="${escHtml(node.dns)}" class="w-full mt-0.5 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono"></div>
          <div><label class="text-slate-400">VLAN ID</label><input type="number" data-f="vlan" value="${node.vlan || 0}" class="w-full mt-0.5 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono"></div>
          <div class="flex items-end"><button type="button" data-td-apply class="w-full py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold">Áp dụng</button></div>
        </div>
      `;
      inspector.querySelector('[data-td-apply]').addEventListener('click', () => {
        node.name = inspector.querySelector('[data-f="name"]').value.trim() || node.name;
        node.ip = inspector.querySelector('[data-f="ip"]').value.trim();
        node.mask = inspector.querySelector('[data-f="mask"]').value.trim();
        node.gateway = inspector.querySelector('[data-f="gateway"]').value.trim();
        node.dns = inspector.querySelector('[data-f="dns"]').value.trim();
        node.vlan = parseInt(inspector.querySelector('[data-f="vlan"]').value, 10) || 0;
        appendLog(`Cập nhật ${node.name} (${node.ip}, VLAN ${node.vlan}).`, 'text-sky-300');
        refreshSelectors();
        renderStage();
      });
      inspector.querySelector('[data-td-delnode]').addEventListener('click', () => {
        topo.nodes = topo.nodes.filter(x => x.id !== node.id);
        topo.links = topo.links.filter(l => l.from !== node.id && l.to !== node.id);
        selectedId = topo.nodes[0] ? topo.nodes[0].id : null;
        refreshSelectors();
        renderInspector();
        renderStage();
      });
    }

    function renderStage() {
      stage.innerHTML = buildSvgString(topo, selectedId, pkt);
      stage.style.transform = `scale(${zoom})`;
      zLabel.textContent = Math.round(zoom * 100) + '%';
      const svg = stage.querySelector('svg');
      if (!svg) return;

      svg.querySelectorAll('.topo-node').forEach(g => {
        const nid = g.getAttribute('data-node-id');
        g.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          if (linkMode) {
            if (!linkStartId) {
              linkStartId = nid;
              appendLog(`Chọn thiết bị đích để nối từ ${nid}...`, 'text-amber-300');
            } else if (linkStartId !== nid) {
              const exists = topo.links.some(l => (l.from === linkStartId && l.to === nid) || (l.from === nid && l.to === linkStartId));
              if (!exists) {
                topo.links.push({ id: 'l-' + Date.now(), from: linkStartId, to: nid, label: 'Eth' });
                appendLog(`Đã nối dây giữa ${linkStartId} ↔ ${nid}.`, 'text-emerald-300');
              }
              linkStartId = null;
              renderStage();
            }
            return;
          }
          selectedId = nid;
          draggingId = nid;
          renderInspector();
          renderStage();
        });
      });

      svg.onmousemove = (e) => {
        if (!draggingId) return;
        const rect = svg.getBoundingClientRect();
        const x = Math.max(64, Math.min(856, (e.clientX - rect.left) * (920 / rect.width)));
        const y = Math.max(34, Math.min(396, (e.clientY - rect.top) * (430 / rect.height)));
        const node = topo.nodes.find(n => n.id === draggingId);
        if (node) {
          node.x = Math.round(x);
          node.y = Math.round(y);
          renderStage();
        }
      };
      svg.onmouseup = () => { draggingId = null; };
    }

    function updatePacketPos() {
      if (!pkt.active || pkt.path.length < 2) return;
      const a = topo.nodes.find(n => n.id === pkt.path[pkt.hopIdx]);
      const b = topo.nodes.find(n => n.id === pkt.path[pkt.hopIdx + 1]);
      if (!a || !b) return;
      pkt.pos = { x: a.x + (b.x - a.x) * pkt.t, y: a.y + (b.y - a.y) * pkt.t };
    }

    function tickPacket() {
      if (!pkt.playing || !pkt.active) return;
      pkt.t += 0.025 * pkt.speed;
      if (pkt.t >= 1) {
        pkt.t = 0;
        pkt.hopIdx++;
        if (pkt.hopIdx >= pkt.path.length - 1) {
          pkt.playing = false;
          pkt.active = false;
          playBtn.textContent = '▶ Chạy';
          appendLog(`✅ Gói tin ${pkt.protocol} đã đến đích thành công!`, 'text-emerald-300');
          renderStage();
          return;
        }
        const curNode = topo.nodes.find(n => n.id === pkt.path[pkt.hopIdx]);
        if (curNode) appendLog(`→ Chặng ${pkt.hopIdx}: đi qua ${curNode.name} (${curNode.ip})`, 'text-sky-300');
      }
      updatePacketPos();
      renderStage();
      rafId = requestAnimationFrame(tickPacket);
    }

    function startPacket(stepOnly) {
      const src = srcSel.value, dst = dstSel.value;
      const proto = protoSel.value;
      const path = findPath(topo, src, dst);
      if (!path || path.length < 2) {
        appendLog('❌ Không có đường nối vật lý giữa 2 thiết bị đã chọn!', 'text-rose-400');
        return;
      }
      if (!pkt.active || pkt.protocol !== proto || pkt.path[0] !== src || pkt.path[pkt.path.length - 1] !== dst) {
        pkt = { active: true, playing: !stepOnly, protocol: proto, path, hopIdx: 0, t: 0, speed: parseFloat(containerEl.querySelector('[data-td-speed]').value) || 1, pos: null };
        appendLog(`▶ Bắt đầu mô phỏng ${proto}: ${PROTOCOLS[proto].desc}`, 'text-amber-300');
      }
      if (stepOnly) {
        pkt.playing = false;
        pkt.t += 0.5;
        if (pkt.t >= 1) {
          pkt.t = 0;
          pkt.hopIdx++;
          if (pkt.hopIdx >= pkt.path.length - 1) {
            pkt.active = false;
            appendLog(`✅ Hoàn tất bước cuối gói tin ${pkt.protocol}.`, 'text-emerald-300');
          } else {
            const cn = topo.nodes.find(n => n.id === pkt.path[pkt.hopIdx]);
            if (cn) appendLog(`⏭ Bước tiếp: tại ${cn.name} (${cn.ip})`, 'text-sky-300');
          }
        }
        updatePacketPos();
        renderStage();
      } else {
        pkt.playing = true;
        playBtn.textContent = '⏸ Tạm dừng';
        cancelAnimationFrame(rafId);
        tickPacket();
      }
    }

    // Event wiring
    containerEl.querySelector('[data-td-add]').addEventListener('click', () => {
      const t = containerEl.querySelector('[data-td-addtype]').value;
      const meta = DEVICE_TYPES.find(d => d.type === t) || DEVICE_TYPES[0];
      const id = 'n-' + Date.now();
      const idx = topo.nodes.length + 1;
      topo.nodes.push({
        id, type: t, name: `${meta.short}-${idx}`, ip: `192.168.10.${50 + idx}`,
        mask: '255.255.255.0', gateway: '192.168.10.1', dns: '192.168.10.10', vlan: 10,
        x: 150 + ((idx * 65) % 620), y: 80 + ((idx * 45) % 280)
      });
      selectedId = id;
      appendLog(`Đã thêm thiết bị ${meta.label} (${meta.short}-${idx}).`, 'text-teal-300');
      refreshSelectors();
      renderInspector();
      renderStage();
    });

    linkBtn.addEventListener('click', () => {
      linkMode = !linkMode;
      linkStartId = null;
      linkBtn.textContent = linkMode ? '🔗 Nối dây (ĐANG BẬT)' : '🔗 Nối dây (Tắt)';
      linkBtn.className = linkMode
        ? 'px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold border border-amber-400'
        : 'px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold border border-slate-600';
    });

    containerEl.querySelector('[data-td-check]').addEventListener('click', () => {
      const v = validateTopology(topo);
      if (v.ok) appendLog('✅ Kiểm tra sơ đồ: Không trùng IP, toàn bộ thiết bị đã kết nối mạng.', 'text-emerald-300');
      else v.issues.forEach(i => appendLog('⚠️ ' + i, 'text-rose-400'));
    });

    containerEl.querySelector('[data-td-zin]').addEventListener('click', () => { zoom = Math.min(1.5, zoom + 0.1); renderStage(); });
    containerEl.querySelector('[data-td-zout]').addEventListener('click', () => { zoom = Math.max(0.6, zoom - 0.1); renderStage(); });
    containerEl.querySelector('[data-td-reset]').addEventListener('click', () => {
      topo = createSchoolTopologyPreset();
      selectedId = topo.nodes[0].id;
      pkt.active = false;
      refreshSelectors();
      renderInspector();
      renderStage();
      appendLog('Đã khôi phục sơ đồ mẫu Mạng Trường Học Thông Minh (school.example).', 'text-teal-300');
    });

    containerEl.querySelector('[data-td-savejson]').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(topo, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'codehub-windows-server-topology.json';
      a.click();
    });

    containerEl.querySelector('[data-td-svg]').addEventListener('click', () => {
      const svgStr = buildSvgString(topo, null, null);
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'codehub-windows-server-topology.svg';
      a.click();
    });

    containerEl.querySelector('[data-td-png]').addEventListener('click', () => {
      const svgStr = buildSvgString(topo, null, null);
      const img = new Image();
      const url = URL.createObjectURL(new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' }));
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = 920; c.height = 430;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const a = document.createElement('a');
        a.href = c.toDataURL('image/png');
        a.download = 'codehub-windows-server-topology.png';
        a.click();
      };
      img.src = url;
    });

    playBtn.addEventListener('click', () => {
      if (pkt.playing) {
        pkt.playing = false;
        cancelAnimationFrame(rafId);
        playBtn.textContent = '▶ Chạy';
      } else {
        startPacket(false);
      }
    });
    containerEl.querySelector('[data-td-step]').addEventListener('click', () => startPacket(true));
    containerEl.querySelector('[data-td-speed]').addEventListener('input', (e) => { pkt.speed = parseFloat(e.target.value) || 1; });

    refreshSelectors();
    renderInspector();
    renderStage();

    return {
      getTopology: () => topo,
      setTopology: (t) => { topo = t; refreshSelectors(); renderInspector(); renderStage(); }
    };
  }

  global.WsTopologyDesigner = {
    DEVICE_TYPES,
    PROTOCOLS,
    createSchoolTopologyPreset,
    detectDuplicateIps,
    findPath,
    validateTopology,
    buildSvgString,
    mount: mountTopologyDesigner
  };
})(typeof window !== 'undefined' ? window : globalThis);
