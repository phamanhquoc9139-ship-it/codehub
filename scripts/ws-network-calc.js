/* ============================================================================
   HỌC VIỆN CODEHUB — WINDOWS SERVER NETWORK CALCULATOR (IPv4 / FLSM / VLSM)
   100% Pure JavaScript Educational Simulator — Zero External Network Access
   ============================================================================ */
(function (global) {
  'use strict';

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseIp(ipStr) {
    if (typeof ipStr !== 'string') return null;
    const trimmed = ipStr.trim();
    const parts = trimmed.split('.');
    if (parts.length !== 4) return null;
    let num = 0;
    for (let i = 0; i < 4; i++) {
      if (!/^\d{1,3}$/.test(parts[i])) return null;
      const oct = parseInt(parts[i], 10);
      if (oct < 0 || oct > 255) return null;
      num = ((num << 8) | oct) >>> 0;
    }
    return num >>> 0;
  }

  function intToIp(n) {
    const u = n >>> 0;
    return [
      (u >>> 24) & 255,
      (u >>> 16) & 255,
      (u >>> 8) & 255,
      u & 255
    ].join('.');
  }

  function intToBinary(n) {
    const u = n >>> 0;
    return [
      ((u >>> 24) & 255).toString(2).padStart(8, '0'),
      ((u >>> 16) & 255).toString(2).padStart(8, '0'),
      ((u >>> 8) & 255).toString(2).padStart(8, '0'),
      (u & 255).toString(2).padStart(8, '0')
    ].join('.');
  }

  function cidrToMaskInt(cidr) {
    const c = Number(cidr);
    if (!Number.isInteger(c) || c < 0 || c > 32) return null;
    if (c === 0) return 0;
    return ((0xffffffff << (32 - c)) >>> 0);
  }

  function maskStrToCidr(maskStr) {
    const m = parseIp(maskStr);
    if (m === null) return null;
    // Check contiguous 1s then 0s
    const bin = m.toString(2).padStart(32, '0');
    if (!/^1*0*$/.test(bin)) return null;
    return (bin.match(/1/g) || []).length;
  }

  function normalizeCidr(cidrOrMask) {
    if (typeof cidrOrMask === 'number') {
      return Number.isInteger(cidrOrMask) && cidrOrMask >= 0 && cidrOrMask <= 32 ? cidrOrMask : null;
    }
    if (typeof cidrOrMask === 'string') {
      const s = cidrOrMask.trim().replace(/^\//, '');
      if (/^\d{1,2}$/.test(s)) {
        const c = parseInt(s, 10);
        return c >= 0 && c <= 32 ? c : null;
      }
      return maskStrToCidr(s);
    }
    return null;
  }

  function classifyIp(ipInt) {
    const o1 = (ipInt >>> 24) & 255;
    const o2 = (ipInt >>> 16) & 255;
    let ipClass = 'E (Dự phòng)';
    if (o1 >= 0 && o1 <= 127) ipClass = 'Lớp A (0–127)';
    else if (o1 <= 191) ipClass = 'Lớp B (128–191)';
    else if (o1 <= 223) ipClass = 'Lớp C (192–223)';
    else if (o1 <= 239) ipClass = 'Lớp D (Multicast 224–239)';

    let scope = 'Public (Công cộng — định tuyến trên Internet)';
    let isPrivate = false;
    let badge = 'public';

    if (o1 === 10) {
      scope = 'Private (RFC 1918 — 10.0.0.0/8)';
      isPrivate = true;
      badge = 'private';
    } else if (o1 === 172 && o2 >= 16 && o2 <= 31) {
      scope = 'Private (RFC 1918 — 172.16.0.0/12)';
      isPrivate = true;
      badge = 'private';
    } else if (o1 === 192 && o2 === 168) {
      scope = 'Private (RFC 1918 — 192.168.0.0/16)';
      isPrivate = true;
      badge = 'private';
    } else if (o1 === 127) {
      scope = 'Loopback (127.0.0.0/8 — kiểm tra nội bộ máy)';
      badge = 'special';
    } else if (o1 === 169 && o2 === 254) {
      scope = 'APIPA / Link-Local (169.254.0.0/16 — tự cấp khi không thấy DHCP)';
      badge = 'apipa';
    } else if (o1 === 100 && o2 >= 64 && o2 <= 127) {
      scope = 'CGNAT / Shared Address Space (RFC 6598 — 100.64.0.0/10)';
      badge = 'special';
    } else if (o1 >= 224 && o1 <= 239) {
      scope = 'Multicast (224.0.0.0/4)';
      badge = 'special';
    } else if (o1 >= 240 || o1 === 0) {
      scope = 'Reserved / Đặc biệt (0.0.0.0/8 hoặc 240.0.0.0/4)';
      badge = 'special';
    }

    return { ipClass, scope, isPrivate, badge };
  }

  function analyze(ipStr, cidrOrMask) {
    let rawIp = String(ipStr || '').trim();
    let rawCidr = cidrOrMask;
    if (rawIp.includes('/') && (rawCidr === undefined || rawCidr === null || rawCidr === '')) {
      const sp = rawIp.split('/');
      rawIp = sp[0];
      rawCidr = sp[1];
    }
    const ipInt = parseIp(rawIp);
    if (ipInt === null) {
      return { valid: false, error: 'Địa chỉ IPv4 không hợp lệ (cần dạng x.x.x.x với mỗi octet từ 0 đến 255).' };
    }
    const cidr = normalizeCidr(rawCidr);
    if (cidr === null) {
      return { valid: false, error: 'Prefix CIDR (/0 đến /32) hoặc Subnet Mask không hợp lệ.' };
    }

    const maskInt = cidrToMaskInt(cidr);
    const wildcardInt = (~maskInt) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | wildcardInt) >>> 0;
    const hostBits = 32 - cidr;
    const totalAddresses = Math.pow(2, hostBits);

    let usableHosts, firstUsable, lastUsable, broadcastAddress, specialNote = '';
    if (cidr === 32) {
      usableHosts = 1;
      firstUsable = intToIp(netInt);
      lastUsable = intToIp(netInt);
      broadcastAddress = 'Không có (/32 — Host Route đơn lẻ)';
      specialNote = 'Mạng /32 đại diện cho đúng 1 địa chỉ máy chủ duy nhất (thường dùng cho Loopback, Router ID hoặc rule tường lửa).';
    } else if (cidr === 31) {
      usableHosts = 2;
      firstUsable = intToIp(netInt);
      lastUsable = intToIp(bcastInt);
      broadcastAddress = 'Không có (/31 — Liên kết điểm-điểm RFC 3021)';
      specialNote = 'Theo RFC 3021, mạng /31 dành cho liên kết điểm-điểm giữa 2 Router nên cả 2 địa chỉ đều dùng được cho host (không dành Network/Broadcast).';
    } else {
      usableHosts = Math.max(0, totalAddresses - 2);
      firstUsable = intToIp((netInt + 1) >>> 0);
      lastUsable = intToIp((bcastInt - 1) >>> 0);
      broadcastAddress = intToIp(bcastInt);
    }

    const cls = classifyIp(ipInt);
    const steps = [
      `Bước 1 — Đổi IP sang nhị phân 32-bit: ${intToIp(ipInt)} = ${intToBinary(ipInt)}.`,
      `Bước 2 — Tạo Subnet Mask từ /${cidr}: ${cidr} bit 1 đầu + ${hostBits} bit 0 cuối = ${intToIp(maskInt)} (${intToBinary(maskInt)}).`,
      `Bước 3 — Tính Network Address (IP AND Mask): ${intToIp(netInt)} (${intToBinary(netInt)}).`,
      cidr >= 31
        ? `Bước 4 — Xử lý trường hợp đặc biệt /${cidr}: ${specialNote}`
        : `Bước 4 — Tính Broadcast Address (đặt ${hostBits} bit host = 1): ${broadcastAddress} (${intToBinary(bcastInt)}).`,
      cidr >= 31
        ? `Bước 5 — Số host khả dụng: ${usableHosts} (${firstUsable} – ${lastUsable}).`
        : `Bước 5 — Số host khả dụng: 2^${hostBits} − 2 = ${totalAddresses.toLocaleString('en-US')} − 2 = ${usableHosts.toLocaleString('en-US')} host (${firstUsable} → ${lastUsable}).`
    ];

    return {
      valid: true,
      ip: intToIp(ipInt),
      ipInt,
      ipBin: intToBinary(ipInt),
      cidr,
      hostBits,
      subnetMask: intToIp(maskInt),
      subnetMaskBin: intToBinary(maskInt),
      wildcardMask: intToIp(wildcardInt),
      networkAddress: intToIp(netInt),
      networkInt: netInt,
      networkBin: intToBinary(netInt),
      broadcastAddress,
      broadcastInt: bcastInt,
      broadcastBin: intToBinary(bcastInt),
      totalAddresses,
      usableHosts,
      firstUsable,
      lastUsable,
      specialNote,
      ipClass: cls.ipClass,
      scope: cls.scope,
      isPrivate: cls.isPrivate,
      badge: cls.badge,
      steps
    };
  }

  function isSameSubnet(ipAStr, ipBStr, cidrOrMask) {
    const a = analyze(ipAStr, cidrOrMask);
    const b = analyze(ipBStr, cidrOrMask);
    if (!a.valid) return { valid: false, error: 'IP A: ' + a.error };
    if (!b.valid) return { valid: false, error: 'IP B: ' + b.error };
    const sameSubnet = a.networkInt === b.networkInt;
    return {
      valid: true,
      sameSubnet,
      cidr: a.cidr,
      subnetMask: a.subnetMask,
      netA: a.networkAddress,
      netB: b.networkAddress,
      explanation: sameSubnet
        ? `CÙNG MẠNG CON (${a.networkAddress}/${a.cidr}): Hai máy giao tiếp trực tiếp ở Lớp 2 (Switch/ARP), không cần đi qua Default Gateway.`
        : `KHÁC MẠNG CON (${a.networkAddress}/${a.cidr} ≠ ${b.networkAddress}/${a.cidr}): Gói tin bắt buộc phải gửi tới Default Gateway (Router Lớp 3) để định tuyến.`
    };
  }

  function flsm(baseIpStr, baseCidrInput, numSubnets) {
    const base = analyze(baseIpStr, baseCidrInput);
    if (!base.valid) return { valid: false, error: base.error };
    const count = parseInt(numSubnets, 10);
    if (!Number.isInteger(count) || count < 1 || count > 256) {
      return { valid: false, error: 'Số mạng con cần chia phải là số nguyên từ 1 đến 256.' };
    }
    const bitsBorrowed = count === 1 ? 0 : Math.ceil(Math.log2(count));
    const newCidr = base.cidr + bitsBorrowed;
    if (newCidr > 32) {
      return { valid: false, error: `Không đủ bit host để chia /${base.cidr} thành ${count} mạng con (cần mượn ${bitsBorrowed} bit → /${newCidr} > /32).` };
    }
    const actualSubnets = Math.pow(2, bitsBorrowed);
    const stepSize = Math.pow(2, 32 - newCidr);
    const subnets = [];
    const maxList = Math.min(actualSubnets, 256);
    for (let i = 0; i < maxList; i++) {
      const subNetInt = (base.networkInt + i * stepSize) >>> 0;
      const info = analyze(intToIp(subNetInt), newCidr);
      subnets.push({
        index: i + 1,
        network: info.networkAddress + '/' + newCidr,
        networkAddress: info.networkAddress,
        subnetMask: info.subnetMask,
        firstUsable: info.firstUsable,
        lastUsable: info.lastUsable,
        broadcast: info.broadcastAddress,
        usableHosts: info.usableHosts
      });
    }
    return {
      valid: true,
      baseNetwork: base.networkAddress + '/' + base.cidr,
      requestedSubnets: count,
      bitsBorrowed,
      newCidr,
      newMask: intToIp(cidrToMaskInt(newCidr)),
      actualSubnets,
      hostsPerSubnet: subnets[0] ? subnets[0].usableHosts : 0,
      subnets,
      steps: [
        `Mạng gốc: ${base.networkAddress}/${base.cidr} (${base.totalAddresses} địa chỉ).`,
        `Cần ${count} mạng con → chọn k = ${bitsBorrowed} bit mượn vì 2^${bitsBorrowed} = ${actualSubnets} ≥ ${count}.`,
        `Prefix mới: /${base.cidr} + ${bitsBorrowed} = /${newCidr} (Mask: ${intToIp(cidrToMaskInt(newCidr))}).`,
        `Bước nhảy mỗi mạng con: ${stepSize} địa chỉ (${subnets[0].usableHosts} host khả dụng/mạng).`
      ]
    };
  }

  function vlsm(baseIpStr, baseCidrInput, requirements, opts) {
    const base = analyze(baseIpStr, baseCidrInput);
    if (!base.valid) return { valid: false, error: base.error };
    if (!Array.isArray(requirements) || requirements.length === 0) {
      return { valid: false, error: 'Cần ít nhất 1 phân đoạn mạng cần chia VLSM.' };
    }
    const allowRfc3021 = !!(opts && opts.allowRfc3021);
    const cleaned = [];
    for (let i = 0; i < requirements.length; i++) {
      const r = requirements[i];
      const hosts = parseInt(r.hosts, 10);
      if (!Number.isInteger(hosts) || hosts < 1) {
        return { valid: false, error: `Phân đoạn "${r.name || '#' + (i + 1)}" phải có số host nguyên dương (≥ 1).` };
      }
      cleaned.push({ name: String(r.name || `Subnet ${i + 1}`).trim(), hosts });
    }
    // Sort largest to smallest — core VLSM rule
    cleaned.sort((a, b) => b.hosts - a.hosts);

    const endLimit = base.networkInt + base.totalAddresses; // exclusive upper bound
    let cursor = base.networkInt;
    const allocated = [];
    let usedAddresses = 0;
    const steps = [
      `Mạng gốc: ${base.networkAddress}/${base.cidr} (tổng ${base.totalAddresses.toLocaleString('en-US')} địa chỉ).`,
      `Sắp xếp nhu cầu host giảm dần: ${cleaned.map(c => `${c.name} (${c.hosts})`).join(' → ')}.`
    ];

    for (const req of cleaned) {
      let cidr;
      if (req.hosts === 1 && !allowRfc3021) {
        // Standard LAN subnet minimum /30 (2 usable) unless P2P/host-route requested
        cidr = 30;
      } else if (req.hosts === 2 && allowRfc3021) {
        cidr = 31;
      } else {
        // Find smallest hostBits where 2^h - 2 >= req.hosts
        let h = 2;
        while ((Math.pow(2, h) - 2) < req.hosts && h <= 30) h++;
        cidr = 32 - h;
      }
      const blockSize = Math.pow(2, 32 - cidr);
      // Align cursor to blockSize boundary
      if (cursor % blockSize !== 0) {
        cursor = Math.ceil(cursor / blockSize) * blockSize;
      }
      if (cursor + blockSize > endLimit) {
        return {
          valid: false,
          error: `Không đủ không gian địa chỉ trong ${base.networkAddress}/${base.cidr} khi cấp phát cho "${req.name}" (${req.hosts} host, cần /${cidr} = ${blockSize} IP).`,
          allocated
        };
      }
      const info = analyze(intToIp(cursor >>> 0), cidr);
      allocated.push({
        name: req.name,
        requestedHosts: req.hosts,
        cidr,
        network: info.networkAddress + '/' + cidr,
        networkAddress: info.networkAddress,
        subnetMask: info.subnetMask,
        firstUsable: info.firstUsable,
        lastUsable: info.lastUsable,
        broadcast: info.broadcastAddress,
        usableHosts: info.usableHosts,
        wastedHosts: Math.max(0, info.usableHosts - req.hosts),
        blockSize
      });
      steps.push(`Cấp ${req.name} (${req.hosts} host): chọn /${cidr} (${info.usableHosts} host khả dụng) → ${info.networkAddress}/${cidr} [${info.firstUsable} – ${info.lastUsable}].`);
      cursor += blockSize;
      usedAddresses += blockSize;
    }

    const remainingAddresses = Math.max(0, base.totalAddresses - usedAddresses);
    const utilizationPct = Number(((usedAddresses / base.totalAddresses) * 100).toFixed(1));
    return {
      valid: true,
      baseNetwork: base.networkAddress + '/' + base.cidr,
      totalAddresses: base.totalAddresses,
      usedAddresses,
      remainingAddresses,
      utilizationPct,
      allocated,
      steps
    };
  }

  function mountWsNetworkCalc(containerEl) {
    if (!containerEl) return;
    containerEl.innerHTML = `
      <div class="ws-nc-root space-y-4">
        <div class="flex flex-wrap gap-2 border-b border-slate-700/60 pb-3">
          <button type="button" data-nc-tab="analyze" class="ws-nc-tab px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white">1. Phân tích IPv4 &amp; Nhị phân</button>
          <button type="button" data-nc-tab="flsm" class="ws-nc-tab px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700">2. Chia mạng FLSM</button>
          <button type="button" data-nc-tab="vlsm" class="ws-nc-tab px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700">3. Chia mạng VLSM</button>
          <button type="button" data-nc-tab="compare" class="ws-nc-tab px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700">4. Kiểm tra cùng Subnet</button>
        </div>
        <div data-nc-body></div>
      </div>
    `;

    const bodyEl = containerEl.querySelector('[data-nc-body]');
    const tabBtns = containerEl.querySelectorAll('.ws-nc-tab');
    let activeTab = 'analyze';

    function setTabStyle() {
      tabBtns.forEach(b => {
        const on = b.getAttribute('data-nc-tab') === activeTab;
        b.className = 'ws-nc-tab px-3 py-1.5 rounded-lg text-xs font-bold transition ' +
          (on ? 'bg-blue-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700');
      });
    }

    function renderAnalyze() {
      bodyEl.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5 text-[11px]">
            <span class="text-slate-400 self-center mr-1">Mẫu nhanh:</span>
            <button type="button" data-preset="192.168.10.10|24" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-mono">192.168.10.10/24</button>
            <button type="button" data-preset="172.16.45.100|22" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-mono">172.16.45.100/22</button>
            <button type="button" data-preset="10.0.0.1|31" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-mono">10.0.0.1/31 (RFC 3021)</button>
            <button type="button" data-preset="192.168.10.10|32" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-mono">192.168.10.10/32</button>
            <button type="button" data-preset="169.254.18.42|16" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-rose-300 font-mono">169.254.18.42/16 (APIPA)</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">Địa chỉ IPv4</label>
              <input type="text" data-nc-ip value="192.168.10.10" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">CIDR (/0–/32) hoặc Subnet Mask</label>
              <input type="text" data-nc-cidr value="24" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div class="flex items-end">
              <button type="button" data-nc-run class="w-full px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm">Phân tích ngay</button>
            </div>
          </div>
          <div data-nc-out></div>
        </div>
      `;
      const ipIn = bodyEl.querySelector('[data-nc-ip]');
      const cidrIn = bodyEl.querySelector('[data-nc-cidr]');
      const out = bodyEl.querySelector('[data-nc-out]');

      function calc() {
        const res = analyze(ipIn.value, cidrIn.value);
        if (!res.valid) {
          out.innerHTML = `<div class="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs">${escHtml(res.error)}</div>`;
          return;
        }
        out.innerHTML = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-700/70 space-y-1.5">
              <div class="flex justify-between"><span class="text-slate-400">Network Address:</span><span class="font-mono font-bold text-teal-300">${escHtml(res.networkAddress)}/${res.cidr}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Broadcast Address:</span><span class="font-mono font-bold text-amber-300">${escHtml(res.broadcastAddress)}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Subnet Mask:</span><span class="font-mono text-slate-100">${escHtml(res.subnetMask)}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Wildcard Mask:</span><span class="font-mono text-slate-300">${escHtml(res.wildcardMask)}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Tổng địa chỉ / Host khả dụng:</span><span class="font-mono font-bold text-blue-300">${res.totalAddresses.toLocaleString('en-US')} / ${res.usableHosts.toLocaleString('en-US')}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Dải IP khả dụng:</span><span class="font-mono text-emerald-300">${escHtml(res.firstUsable)} – ${escHtml(res.lastUsable)}</span></div>
            </div>
            <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-700/70 space-y-1.5">
              <div class="flex justify-between"><span class="text-slate-400">Phân loại IP:</span><span class="font-semibold text-sky-300">${escHtml(res.scope)}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Phân lớp cổ điển:</span><span class="text-slate-200">${escHtml(res.ipClass)}</span></div>
              <div class="pt-1 border-t border-slate-800">
                <div class="text-[11px] text-slate-400">IPv4 (Nhị phân 32-bit):</div>
                <div class="font-mono text-[11px] text-teal-300 break-all">${escHtml(res.ipBin)}</div>
                <div class="text-[11px] text-slate-400 mt-1">Mask (Nhị phân 32-bit):</div>
                <div class="font-mono text-[11px] text-blue-300 break-all">${escHtml(res.subnetMaskBin)}</div>
                <div class="text-[11px] text-slate-400 mt-1">Network (IP AND Mask):</div>
                <div class="font-mono text-[11px] text-emerald-300 break-all">${escHtml(res.networkBin)}</div>
              </div>
            </div>
          </div>
          <div class="mt-3 p-3 rounded-xl bg-slate-900/70 border border-slate-700/60 text-xs space-y-1">
            <div class="font-bold text-slate-200 mb-1">Giải thích từng bước:</div>
            ${res.steps.map(s => `<div class="text-slate-300">• ${escHtml(s)}</div>`).join('')}
          </div>
        `;
      }

      bodyEl.querySelectorAll('[data-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [ip, c] = btn.getAttribute('data-preset').split('|');
          ipIn.value = ip;
          cidrIn.value = c;
          calc();
        });
      });
      bodyEl.querySelector('[data-nc-run]').addEventListener('click', calc);
      ipIn.addEventListener('input', calc);
      cidrIn.addEventListener('input', calc);
      calc();
    }

    function renderFlsm() {
      bodyEl.innerHTML = `
        <div class="space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">Mạng gốc</label>
              <input type="text" data-fl-ip value="192.168.10.0" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">CIDR gốc</label>
              <input type="number" min="8" max="30" data-fl-cidr value="24" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">Số mạng con cần chia</label>
              <input type="number" min="2" max="128" data-fl-cnt value="4" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div class="flex items-end">
              <button type="button" data-fl-run class="w-full px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm">Chia FLSM</button>
            </div>
          </div>
          <div data-fl-out></div>
        </div>
      `;
      const ipIn = bodyEl.querySelector('[data-fl-ip]');
      const cIn = bodyEl.querySelector('[data-fl-cidr]');
      const nIn = bodyEl.querySelector('[data-fl-cnt]');
      const out = bodyEl.querySelector('[data-fl-out]');

      function calc() {
        const res = flsm(ipIn.value, cIn.value, nIn.value);
        if (!res.valid) {
          out.innerHTML = `<div class="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs">${escHtml(res.error)}</div>`;
          return;
        }
        out.innerHTML = `
          <div class="p-3 rounded-xl bg-slate-900/70 border border-slate-700/60 text-xs mb-3 space-y-1">
            ${res.steps.map(s => `<div class="text-slate-300">• ${escHtml(s)}</div>`).join('')}
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-700/70">
            <table class="w-full text-xs text-left">
              <thead class="bg-slate-800/90 text-slate-300">
                <tr><th class="p-2">#</th><th class="p-2">Mạng con</th><th class="p-2">Subnet Mask</th><th class="p-2">Dải Host khả dụng</th><th class="p-2">Broadcast</th><th class="p-2">Số Host</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-800 font-mono">
                ${res.subnets.map(s => `
                  <tr class="hover:bg-slate-800/40">
                    <td class="p-2 text-slate-400">${s.index}</td>
                    <td class="p-2 text-teal-300 font-bold">${escHtml(s.network)}</td>
                    <td class="p-2 text-slate-300">${escHtml(s.subnetMask)}</td>
                    <td class="p-2 text-emerald-300">${escHtml(s.firstUsable)} – ${escHtml(s.lastUsable)}</td>
                    <td class="p-2 text-amber-300">${escHtml(s.broadcast)}</td>
                    <td class="p-2 text-blue-300">${s.usableHosts}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      }
      bodyEl.querySelector('[data-fl-run]').addEventListener('click', calc);
      calc();
    }

    function renderVlsm() {
      bodyEl.innerHTML = `
        <div class="space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">Mạng gốc VLSM</label>
              <input type="text" data-vl-ip value="192.168.20.0" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">CIDR gốc</label>
              <input type="number" min="8" max="29" data-vl-cidr value="24" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div class="flex items-end gap-2">
              <label class="flex items-center gap-1.5 text-xs text-slate-300 mb-2 cursor-pointer">
                <input type="checkbox" data-vl-p2p class="accent-teal-500"> Dùng /31 (RFC 3021) cho 2 host
              </label>
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-400 mb-1">Danh sách phân đoạn (mỗi dòng: Tên, Số Host — mẫu mạng Trường học thông minh school.example)</label>
            <textarea rows="5" data-vl-reqs class="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-xs">PhongMay_HocSinh, 120
GiaoVien, 25
MayChu_Server, 12
HanhChinh, 10
LienKet_WAN_Router, 2</textarea>
          </div>
          <button type="button" data-vl-run class="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm">Tính phân bổ VLSM tối ưu</button>
          <div data-vl-out></div>
        </div>
      `;
      const ipIn = bodyEl.querySelector('[data-vl-ip]');
      const cIn = bodyEl.querySelector('[data-vl-cidr]');
      const p2pIn = bodyEl.querySelector('[data-vl-p2p]');
      const reqIn = bodyEl.querySelector('[data-vl-reqs]');
      const out = bodyEl.querySelector('[data-vl-out]');

      function calc() {
        const lines = reqIn.value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        const reqs = lines.map((l, idx) => {
          const parts = l.split(/[,:;\t]+/).map(x => x.trim());
          return { name: parts[0] || ('VLAN ' + (idx + 1)), hosts: parseInt(parts[1], 10) };
        });
        const res = vlsm(ipIn.value, cIn.value, reqs, { allowRfc3021: p2pIn.checked });
        if (!res.valid) {
          out.innerHTML = `<div class="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs">${escHtml(res.error)}</div>`;
          return;
        }
        out.innerHTML = `
          <div class="flex flex-wrap gap-3 text-xs mb-2">
            <span class="px-2.5 py-1 rounded bg-slate-800 text-teal-300 font-mono">Đã dùng: ${res.usedAddresses}/${res.totalAddresses} IP (${res.utilizationPct}%)</span>
            <span class="px-2.5 py-1 rounded bg-slate-800 text-emerald-300 font-mono">Còn dư: ${res.remainingAddresses} IP</span>
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-700/70">
            <table class="w-full text-xs text-left">
              <thead class="bg-slate-800/90 text-slate-300">
                <tr><th class="p-2">Phân đoạn</th><th class="p-2">Yêu cầu</th><th class="p-2">Subnet cấp</th><th class="p-2">Mask</th><th class="p-2">Dải Host khả dụng</th><th class="p-2">Broadcast</th><th class="p-2">Khả dụng (Dư)</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-800 font-mono">
                ${res.allocated.map(a => `
                  <tr class="hover:bg-slate-800/40">
                    <td class="p-2 font-sans font-bold text-slate-100">${escHtml(a.name)}</td>
                    <td class="p-2 text-slate-300">${a.requestedHosts}</td>
                    <td class="p-2 text-teal-300 font-bold">${escHtml(a.network)}</td>
                    <td class="p-2 text-slate-300">${escHtml(a.subnetMask)}</td>
                    <td class="p-2 text-emerald-300">${escHtml(a.firstUsable)} – ${escHtml(a.lastUsable)}</td>
                    <td class="p-2 text-amber-300">${escHtml(a.broadcast)}</td>
                    <td class="p-2 text-blue-300">${a.usableHosts} (${a.wastedHosts})</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="mt-3 p-3 rounded-xl bg-slate-900/70 border border-slate-700/60 text-xs space-y-1">
            ${res.steps.map(s => `<div class="text-slate-300">• ${escHtml(s)}</div>`).join('')}
          </div>
        `;
      }
      bodyEl.querySelector('[data-vl-run]').addEventListener('click', calc);
      p2pIn.addEventListener('change', calc);
      calc();
    }

    function renderCompare() {
      bodyEl.innerHTML = `
        <div class="space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">IP Máy A</label>
              <input type="text" data-cm-a value="192.168.10.25" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">IP Máy B</label>
              <input type="text" data-cm-b value="192.168.10.70" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-400 mb-1">CIDR / Mask chung</label>
              <input type="text" data-cm-m value="/26" class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-mono text-sm">
            </div>
            <div class="flex items-end">
              <button type="button" data-cm-run class="w-full px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm">Kiểm tra</button>
            </div>
          </div>
          <div data-cm-out></div>
        </div>
      `;
      const aIn = bodyEl.querySelector('[data-cm-a]');
      const bIn = bodyEl.querySelector('[data-cm-b]');
      const mIn = bodyEl.querySelector('[data-cm-m]');
      const out = bodyEl.querySelector('[data-cm-out]');

      function calc() {
        const res = isSameSubnet(aIn.value, bIn.value, mIn.value);
        if (!res.valid) {
          out.innerHTML = `<div class="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs">${escHtml(res.error)}</div>`;
          return;
        }
        out.innerHTML = `
          <div class="p-4 rounded-xl border text-xs space-y-2 ${res.sameSubnet ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-200' : 'bg-amber-950/50 border-amber-500/50 text-amber-200'}">
            <div class="font-bold text-sm">${res.sameSubnet ? '✅ CÙNG MẠNG CON (Same Subnet)' : '🔀 KHÁC MẠNG CON (Different Subnet — Cần Router)'}</div>
            <div>Network A: <span class="font-mono font-bold">${escHtml(res.netA)}/${res.cidr}</span> | Network B: <span class="font-mono font-bold">${escHtml(res.netB)}/${res.cidr}</span> | Mask: <span class="font-mono">${escHtml(res.subnetMask)}</span></div>
            <div class="text-slate-200">${escHtml(res.explanation)}</div>
          </div>
        `;
      }
      bodyEl.querySelector('[data-cm-run]').addEventListener('click', calc);
      aIn.addEventListener('input', calc);
      bIn.addEventListener('input', calc);
      mIn.addEventListener('input', calc);
      calc();
    }

    function renderActive() {
      setTabStyle();
      if (activeTab === 'analyze') renderAnalyze();
      else if (activeTab === 'flsm') renderFlsm();
      else if (activeTab === 'vlsm') renderVlsm();
      else renderCompare();
    }

    tabBtns.forEach(b => {
      b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-nc-tab');
        renderActive();
      });
    });

    renderActive();
  }

  global.WsNetCalc = {
    parseIp,
    intToIp,
    intToBinary,
    cidrToMaskInt,
    maskStrToCidr,
    normalizeCidr,
    classifyIp,
    analyze,
    isSameSubnet,
    flsm,
    vlsm
  };
  global.mountWsNetworkCalc = mountWsNetworkCalc;
})(typeof window !== 'undefined' ? window : globalThis);
