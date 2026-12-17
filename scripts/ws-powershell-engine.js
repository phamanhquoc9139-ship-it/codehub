/* ============================================================================
   HỌC VIỆN CODEHUB — WINDOWS SERVER POWERSHELL SIMULATION ENGINE
   Strict Allowlisted Parser — ZERO dynamic code execution, ZERO real OS / network access
   Synced 2-way with window.WsLabState
   ============================================================================ */
(function (global) {
  'use strict';

  const CMDLET_DOCS = {
    'Get-ComputerInfo': { syntax: 'Get-ComputerInfo', desc: 'Hiển thị thông tin hệ điều hành, tên máy chủ, miền và cấu hình phần cứng mô phỏng.' },
    'Get-Service': { syntax: 'Get-Service [-Name <String>]', desc: 'Liệt kê các dịch vụ Windows Server (NTDS, DNS, DHCPServer, W3SVC, vmms, WinRM...).' },
    'Start-Service': { syntax: 'Start-Service -Name <String>', desc: 'Khởi động một dịch vụ đang dừng và cập nhật ngay trạng thái Lab.' },
    'Stop-Service': { syntax: 'Stop-Service -Name <String>', desc: 'Dừng một dịch vụ đang chạy trên máy chủ mô phỏng.' },
    'Restart-Service': { syntax: 'Restart-Service -Name <String>', desc: 'Khởi động lại dịch vụ mô phỏng.' },
    'Get-Process': { syntax: 'Get-Process [-Name <String>]', desc: 'Liệt kê các tiến trình đang hoạt động và mức tiêu thụ CPU/RAM.' },
    'Get-NetIPAddress': { syntax: 'Get-NetIPAddress [-AddressFamily IPv4|IPv6]', desc: 'Xem địa chỉ IP và PrefixLength của các giao diện mạng.' },
    'Get-NetIPConfiguration': { syntax: 'Get-NetIPConfiguration', desc: 'Xem cấu hình mạng tổng hợp: IP, Default Gateway và DNS Server.' },
    'Get-WindowsFeature': { syntax: 'Get-WindowsFeature [-Name <String>]', desc: 'Kiểm tra danh sách Roles & Features đã cài đặt hoặc khả dụng.' },
    'Install-WindowsFeature': { syntax: 'Install-WindowsFeature -Name <Role> [-IncludeManagementTools]', desc: 'Cài đặt vai trò/tính năng Windows Server vào hệ thống mô phỏng.' },
    'Get-ADUser': { syntax: 'Get-ADUser -Filter * | -Identity <SamAccountName>', desc: 'Truy vấn danh sách hoặc chi tiết tài khoản người dùng Active Directory.' },
    'New-ADUser': { syntax: 'New-ADUser -Name "<Tên>" -SamAccountName "<user>" [-Path "<OU>"] [-Enabled $true]', desc: 'Tạo mới tài khoản người dùng trong Active Directory.' },
    'Set-ADUser': { syntax: 'Set-ADUser -Identity <user> [-Enabled $true|$false] [-Title "<Chức danh>"] [-DisplayName "<Tên>"]', desc: 'Cập nhật thuộc tính hoặc bật/tắt tài khoản người dùng AD.' },
    'Unlock-ADAccount': { syntax: 'Unlock-ADAccount -Identity <user>', desc: 'Mở khóa tài khoản Active Directory bị khóa (Locked Out).' },
    'Enable-ADAccount': { syntax: 'Enable-ADAccount -Identity <user>', desc: 'Kích hoạt tài khoản AD đang bị vô hiệu hóa.' },
    'Disable-ADAccount': { syntax: 'Disable-ADAccount -Identity <user>', desc: 'Vô hiệu hóa tài khoản AD.' },
    'Get-ADGroup': { syntax: 'Get-ADGroup -Filter * | -Identity <GroupName>', desc: 'Liệt kê các nhóm bảo mật (Security) và nhóm phân phối (Distribution) trong AD.' },
    'New-ADGroup': { syntax: 'New-ADGroup -Name "<TênNhóm>" [-GroupScope Global|DomainLocal|Universal] [-GroupCategory Security|Distribution]', desc: 'Tạo nhóm mới trong Active Directory.' },
    'Add-ADGroupMember': { syntax: 'Add-ADGroupMember -Identity "<TênNhóm>" -Members "<user1,user2>"', desc: 'Thêm thành viên vào nhóm Active Directory.' },
    'Get-ADOrganizationalUnit': { syntax: 'Get-ADOrganizationalUnit -Filter *', desc: 'Liệt kê toàn bộ Organizational Units (OU) trong miền.' },
    'New-ADOrganizationalUnit': { syntax: 'New-ADOrganizationalUnit -Name "<TênOU>" [-Description "<Mô tả>"]', desc: 'Tạo đơn vị tổ chức (OU) mới trong Active Directory.' },
    'Get-DnsServerResourceRecord': { syntax: 'Get-DnsServerResourceRecord -ZoneName <Zone> [-RRType A|AAAA|CNAME|MX|PTR|SRV]', desc: 'Hiển thị các bản ghi tài nguyên DNS trong một Zone.' },
    'Add-DnsServerResourceRecordA': { syntax: 'Add-DnsServerResourceRecordA -Name <Host> -ZoneName <Zone> -IPv4Address <IP>', desc: 'Thêm bản ghi A (Host IPv4) mới vào DNS Forward Lookup Zone.' },
    'Get-DhcpServerv4Scope': { syntax: 'Get-DhcpServerv4Scope [-ScopeId <IP>]', desc: 'Liệt kê các dải cấp phát IPv4 (DHCP Scopes) và trạng thái Active/Inactive.' },
    'Set-DhcpServerv4Scope': { syntax: 'Set-DhcpServerv4Scope -ScopeId <IP> -State Active|Inactive', desc: 'Kích hoạt hoặc tạm dừng một DHCP Scope.' },
    'Get-VM': { syntax: 'Get-VM [-Name <String>]', desc: 'Liệt kê các máy ảo Hyper-V, CPU, RAM và trạng thái.' },
    'New-VM': { syntax: 'New-VM -Name "<TênVM>" [-Generation 2] [-RamGB 4] [-SwitchName <vSwitch>]', desc: 'Tạo máy ảo Hyper-V mới trên Host HV01.' },
    'Start-VM': { syntax: 'Start-VM -Name "<TênVM>"', desc: 'Khởi động máy ảo Hyper-V.' },
    'Stop-VM': { syntax: 'Stop-VM -Name "<TênVM>"', desc: 'Tắt máy ảo Hyper-V.' },
    'Get-WinEvent': { syntax: 'Get-WinEvent -LogName System|Security|Application|Directory Service [-MaxEvents <N>]', desc: 'Đọc nhật ký sự kiện Event Viewer theo tên Log.' },
    'Test-NetConnection': { syntax: 'Test-NetConnection -ComputerName <Host|IP> [-Port <Number>]', desc: 'Kiểm tra kết nối ICMP hoặc cổng TCP kết hợp DNS, Service và Firewall.' },
    'New-NetFirewallRule': { syntax: 'New-NetFirewallRule -DisplayName "<Tên>" -Direction Inbound|Outbound -Protocol TCP|UDP -LocalPort <Port> -Action Allow|Block', desc: 'Tạo luật tường lửa mới trên Windows Defender Firewall.' },
    'Get-Help': { syntax: 'Get-Help [<Cmdlet>]', desc: 'Hiển thị hướng dẫn sử dụng tiếng Việt cho cmdlet.' },
    'ping': { syntax: 'ping <Host|IP>', desc: 'Gửi 4 gói ICMP Echo Request mô phỏng tới đích.' },
    'tracert': { syntax: 'tracert <Host|IP>', desc: 'Dò tuyến đường đi qua các chặng Router/Firewall mô phỏng.' },
    'ipconfig': { syntax: 'ipconfig [/all | /flushdns | /release | /renew]', desc: 'Hiển thị hoặc làm mới cấu hình IPv4 của máy chủ/máy trạm.' },
    'nslookup': { syntax: 'nslookup <FQDN>', desc: 'Truy vấn phân giải tên miền trực tiếp trên DNS Server mô phỏng.' },
    'gpupdate': { syntax: 'gpupdate [/force]', desc: 'Cập nhật lại chính sách nhóm Group Policy.' },
    'gpresult': { syntax: 'gpresult [/r] [/ou <OUName>]', desc: 'Hiển thị kết quả chính sách Group Policy hiệu lực (RSoP).' },
    'cls': { syntax: 'cls | Clear-Host', desc: 'Xóa sạch màn hình cửa sổ dòng lệnh.' }
  };

  const ALIASES = {
    'gsv': 'Get-Service',
    'sasv': 'Start-Service',
    'spsv': 'Stop-Service',
    'gps': 'Get-Process',
    'ps': 'Get-Process',
    'tnc': 'Test-NetConnection',
    'clear': 'cls',
    'clear-host': 'cls',
    '?': 'Where-Object',
    'where': 'Where-Object',
    'select': 'Select-Object',
    'sort': 'Sort-Object',
    'ft': 'Format-Table',
    'fl': 'Format-List',
    'measure': 'Measure-Object',
    'help': 'Get-Help',
    'man': 'Get-Help'
  };

  // Safe tokenizer respecting single/double quotes and curly braces { ... }
  function splitPipeline(line) {
    const stages = [];
    let cur = '';
    let inSingle = false, inDouble = false, braceDepth = 0;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "'" && !inDouble) { inSingle = !inSingle; cur += ch; }
      else if (ch === '"' && !inSingle) { inDouble = !inDouble; cur += ch; }
      else if (ch === '{' && !inSingle && !inDouble) { braceDepth++; cur += ch; }
      else if (ch === '}' && !inSingle && !inDouble && braceDepth > 0) { braceDepth--; cur += ch; }
      else if (ch === '|' && !inSingle && !inDouble && braceDepth === 0) {
        stages.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) stages.push(cur.trim());
    return stages;
  }

  function tokenizeStage(stage) {
    const tokens = [];
    let cur = '';
    let inSingle = false, inDouble = false, braceDepth = 0;
    for (let i = 0; i < stage.length; i++) {
      const ch = stage[i];
      if (ch === "'" && !inDouble && braceDepth === 0) { inSingle = !inSingle; }
      else if (ch === '"' && !inSingle && braceDepth === 0) { inDouble = !inDouble; }
      else if (ch === '{' && !inSingle && !inDouble) { braceDepth++; cur += ch; }
      else if (ch === '}' && !inSingle && !inDouble && braceDepth > 0) { braceDepth--; cur += ch; }
      else if (/\s/.test(ch) && !inSingle && !inDouble && braceDepth === 0) {
        if (cur.length > 0) { tokens.push(cur); cur = ''; }
      } else {
        cur += ch;
      }
    }
    if (cur.length > 0) tokens.push(cur);
    return tokens;
  }

  function parseParams(tokens) {
    const params = {};
    const positional = [];
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (/^-[A-Za-z][A-Za-z0-9]*$/.test(tok)) {
        const key = tok.slice(1).toLowerCase();
        const next = tokens[i + 1];
        if (next !== undefined && !/^-[A-Za-z][A-Za-z0-9]*$/.test(next)) {
          params[key] = next;
          i++;
        } else {
          params[key] = true;
        }
      } else {
        positional.push(tok);
      }
    }
    return { params, positional };
  }

  function wildcardMatch(text, pattern) {
    if (!pattern || pattern === '*') return true;
    const escaped = String(pattern).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
    return new RegExp('^' + escaped + '$', 'i').test(String(text || ''));
  }

  function parseBool(v, defVal) {
    if (v === undefined) return defVal;
    const s = String(v).toLowerCase();
    if (s === '$true' || s === 'true' || s === '1') return true;
    if (s === '$false' || s === 'false' || s === '0') return false;
    return defVal;
  }

  function formatTable(rows, cols) {
    if (!Array.isArray(rows) || rows.length === 0) return '(Không có kết quả nào phù hợp)';
    const keys = cols && cols.length ? cols : Object.keys(rows[0]);
    const widths = keys.map(k => Math.max(k.length, ...rows.map(r => String(r[k] == null ? '' : r[k]).length)));
    const header = keys.map((k, i) => k.padEnd(widths[i])).join('  ');
    const sep = keys.map((_, i) => '-'.repeat(widths[i])).join('  ');
    const body = rows.map(r => keys.map((k, i) => String(r[k] == null ? '' : r[k]).padEnd(widths[i])).join('  '));
    return [header, sep, ...body].join('\n');
  }

  function formatList(rows) {
    if (!Array.isArray(rows) || rows.length === 0) return '(Không có kết quả)';
    return rows.map(r => {
      const keys = Object.keys(r);
      const maxK = Math.max(...keys.map(k => k.length));
      return keys.map(k => `${k.padEnd(maxK)} : ${r[k] == null ? '' : r[k]}`).join('\n');
    }).join('\n\n');
  }

  function resolveCmdName(raw) {
    const low = String(raw || '').toLowerCase();
    if (ALIASES[low]) return ALIASES[low];
    const match = Object.keys(CMDLET_DOCS).find(k => k.toLowerCase() === low);
    return match || raw;
  }

  function applyPipelineStage(data, stageStr) {
    const tokens = tokenizeStage(stageStr);
    if (!tokens.length) return { data, format: null };
    const cmd = resolveCmdName(tokens[0]);
    const { params, positional } = parseParams(tokens.slice(1));
    const arr = Array.isArray(data) ? data : (data ? [data] : []);

    if (cmd === 'Where-Object') {
      const block = positional.join(' ').replace(/^\{|\}$/g, '').trim();
      // Safe expression parser: $_.Prop -op Value  OR  Prop -op Value
      const m = block.match(/^(?:\$_\.)?([A-Za-z0-9_]+)\s+-(eq|ne|like|notlike|gt|lt|ge|le|match)\s+(.+)$/i);
      if (!m) {
        return { error: `Cú pháp Where-Object chưa hợp lệ: "${block}". Ví dụ đúng: | Where-Object {$_.Status -eq 'Running'}` };
      }
      const prop = m[1].toLowerCase();
      const op = m[2].toLowerCase();
      let rhs = m[3].trim().replace(/^['"]|['"]$/g, '');
      const rhsBool = rhs.toLowerCase() === '$true' ? true : (rhs.toLowerCase() === '$false' ? false : null);

      const filtered = arr.filter(row => {
        const key = Object.keys(row).find(k => k.toLowerCase() === prop);
        if (!key) return false;
        const val = row[key];
        if (rhsBool !== null && typeof val === 'boolean') {
          return op === 'eq' ? val === rhsBool : val !== rhsBool;
        }
        const sv = String(val == null ? '' : val);
        const nv = Number(val), nr = Number(rhs);
        switch (op) {
          case 'eq': return sv.toLowerCase() === rhs.toLowerCase();
          case 'ne': return sv.toLowerCase() !== rhs.toLowerCase();
          case 'like': return wildcardMatch(sv, rhs);
          case 'notlike': return !wildcardMatch(sv, rhs);
          case 'match': try { return new RegExp(rhs, 'i').test(sv); } catch (e) { return false; }
          case 'gt': return !isNaN(nv) && !isNaN(nr) && nv > nr;
          case 'lt': return !isNaN(nv) && !isNaN(nr) && nv < nr;
          case 'ge': return !isNaN(nv) && !isNaN(nr) && nv >= nr;
          case 'le': return !isNaN(nv) && !isNaN(nr) && nv <= nr;
          default: return true;
        }
      });
      return { data: filtered };
    }

    if (cmd === 'Select-Object') {
      let out = arr.slice();
      const propRaw = params.property || positional.join(',');
      if (propRaw) {
        const wanted = String(propRaw).split(/[,\s]+/).map(s => s.trim()).filter(Boolean);
        out = out.map(row => {
          const obj = {};
          for (const w of wanted) {
            const k = Object.keys(row).find(rk => rk.toLowerCase() === w.toLowerCase());
            if (k) obj[k] = row[k];
          }
          return obj;
        });
      }
      if (params.first) out = out.slice(0, Math.max(0, parseInt(params.first, 10) || 0));
      if (params.last) out = out.slice(-Math.max(0, parseInt(params.last, 10) || 0));
      return { data: out };
    }

    if (cmd === 'Sort-Object') {
      const prop = (params.property || positional[0] || '').toLowerCase();
      const desc = !!params.descending;
      const out = arr.slice().sort((a, b) => {
        const ka = Object.keys(a).find(k => k.toLowerCase() === prop);
        const kb = Object.keys(b).find(k => k.toLowerCase() === prop);
        const va = ka ? a[ka] : '';
        const vb = kb ? b[kb] : '';
        let cmp = (typeof va === 'number' && typeof vb === 'number') ? (va - vb) : String(va).localeCompare(String(vb));
        return desc ? -cmp : cmp;
      });
      return { data: out };
    }

    if (cmd === 'Format-Table') {
      const cols = positional.length ? positional.join(',').split(/[,\s]+/).filter(Boolean) : null;
      return { data: arr, format: 'table', cols };
    }

    if (cmd === 'Format-List') {
      return { data: arr, format: 'list' };
    }

    if (cmd === 'Measure-Object') {
      return { data: [{ Count: arr.length }] };
    }

    return { error: `Lệnh pipeline "${tokens[0]}" chưa được hỗ trợ trong môi trường mô phỏng. Hỗ trợ: Where-Object, Select-Object, Sort-Object, Format-Table, Format-List, Measure-Object.` };
  }

  function execute(cmdLine, labStateApi) {
    const api = labStateApi || global.WsLabState;
    if (!api) return { ok: false, output: 'Lỗi nội bộ: Chưa nạp WsLabState.' };
    const state = api.getState();
    const trimmed = String(cmdLine || '').trim();
    if (!trimmed) return { ok: true, output: '', data: [] };

    const stages = splitPipeline(trimmed);
    const firstTokens = tokenizeStage(stages[0]);
    if (!firstTokens.length) return { ok: true, output: '', data: [] };

    const rawCmd = firstTokens[0];
    const cmd = resolveCmdName(rawCmd);
    const { params, positional } = parseParams(firstTokens.slice(1));

    let data = null;
    let textOut = null;
    let defaultFormat = 'table';

    switch (cmd) {
      case 'cls':
        return { ok: true, clear: true, output: '' };

      case 'hostname':
        textOut = 'DC01';
        break;

      case 'whoami':
        textOut = `${state.ad.netbios.toLowerCase()}\\administrator`;
        break;

      case 'Get-Help': {
        const target = positional[0] ? resolveCmdName(positional[0]) : null;
        if (target && CMDLET_DOCS[target]) {
          const d = CMDLET_DOCS[target];
          textOut = `LỆNH: ${target}\nCÚ PHÁP: ${d.syntax}\nMÔ TẢ: ${d.desc}`;
        } else {
          data = Object.keys(CMDLET_DOCS).map(k => ({ Cmdlet: k, Syntax: CMDLET_DOCS[k].syntax }));
        }
        break;
      }

      case 'Get-ComputerInfo': {
        const dc = state.servers[0];
        data = [{
          CsName: dc.name,
          CsDomain: state.ad.domain,
          OsName: dc.os,
          OsVersion: dc.os.includes('2025') ? '10.0.26100' : '10.0.20348',
          ForestFunctionalLevel: state.meta.forestLevel,
          IPv4Address: dc.ip,
          TimeZone: state.setupWizard.timezone
        }];
        defaultFormat = 'list';
        break;
      }

      case 'Get-Service': {
        const filter = params.name || positional[0] || '*';
        data = state.services
          .filter(s => wildcardMatch(s.name, filter) || wildcardMatch(s.displayName, filter))
          .map(s => ({ Status: s.status, Name: s.name, Server: s.server, DisplayName: s.displayName }));
        break;
      }

      case 'Start-Service':
      case 'Stop-Service':
      case 'Restart-Service': {
        const target = params.name || positional[0];
        if (!target) return { ok: false, output: `Thiếu tên dịch vụ. Ví dụ: ${cmd} -Name DNS` };
        const svc = state.services.find(s => s.name.toLowerCase() === target.toLowerCase());
        if (!svc) return { ok: false, output: `Không tìm thấy dịch vụ "${target}". Dùng Get-Service để xem danh sách dịch vụ.` };
        const nextStatus = cmd === 'Stop-Service' ? 'Stopped' : 'Running';
        api.mutate('PowerShell', `${cmd} -Name ${svc.name} → ${nextStatus}`, st => {
          const item = st.services.find(s => s.name === svc.name);
          if (item) item.status = nextStatus;
        });
        api.addEventLog('System', nextStatus === 'Running' ? 'Information' : 'Warning', 7036, 'Service Control Manager', `Dịch vụ ${svc.displayName} (${svc.name}) đã chuyển sang trạng thái ${nextStatus}.`);
        textOut = `Đã thực thi ${cmd}: Dịch vụ ${svc.name} (${svc.displayName}) hiện đang ${nextStatus}.`;
        data = [{ Status: nextStatus, Name: svc.name, DisplayName: svc.displayName }];
        break;
      }

      case 'Get-Process': {
        const filter = params.name || positional[0] || '*';
        data = state.processes
          .filter(p => wildcardMatch(p.name, filter))
          .map(p => ({ Id: p.id, ProcessName: p.name, CPU_Pct: p.cpu, WorkingSet_MB: p.workingSetMB }));
        break;
      }

      case 'Get-NetIPAddress': {
        const fam = (params.addressfamily || '').toLowerCase();
        const rows = [];
        state.servers.forEach(s => {
          if (!fam || fam === 'ipv4') {
            rows.push({ InterfaceAlias: `${s.name}-Ethernet0`, AddressFamily: 'IPv4', IPAddress: s.ip, PrefixLength: s.cidr, VLAN: s.vlan });
          }
          if (!fam || fam === 'ipv6') {
            rows.push({ InterfaceAlias: `${s.name}-Ethernet0`, AddressFamily: 'IPv6', IPAddress: `fd00:10::${s.ip.split('.')[3]}`, PrefixLength: 64, VLAN: s.vlan });
          }
        });
        data = rows;
        break;
      }

      case 'Get-NetIPConfiguration': {
        data = state.servers.map(s => ({
          ComputerName: s.name,
          InterfaceAlias: 'Ethernet0',
          IPv4Address: `${s.ip}/${s.cidr}`,
          IPv4DefaultGateway: s.gateway,
          DNSServer: s.dns
        }));
        break;
      }

      case 'Get-WindowsFeature': {
        const filter = params.name || positional[0] || '*';
        data = state.features
          .filter(f => wildcardMatch(f.name, filter) || wildcardMatch(f.displayName, filter))
          .map(f => ({ InstallState: f.installed ? '[X] Installed' : '[ ] Available', Name: f.name, DisplayName: f.displayName }));
        break;
      }

      case 'Install-WindowsFeature': {
        const target = params.name || positional[0];
        if (!target) return { ok: false, output: 'Thiếu tên vai trò/tính năng. Ví dụ: Install-WindowsFeature -Name Web-Server -IncludeManagementTools' };
        const feat = state.features.find(f => f.name.toLowerCase() === target.toLowerCase());
        if (!feat) return { ok: false, output: `Không tìm thấy Role/Feature "${target}". Chạy Get-WindowsFeature để kiểm tra tên chính xác.` };
        api.mutate('PowerShell', `Install-WindowsFeature -Name ${feat.name}`, st => {
          const item = st.features.find(f => f.name === feat.name);
          if (item) item.installed = true;
        });
        data = [{ Success: true, RestartNeeded: 'No', ExitCode: 'Success', FeatureResult: feat.displayName }];
        break;
      }

      case 'Get-ADUser': {
        const id = params.identity || positional[0];
        const sb = (params.searchbase || '').toLowerCase();
        let list = state.ad.users;
        if (id && id !== '*') {
          list = list.filter(u => wildcardMatch(u.samAccountName, id) || wildcardMatch(u.displayName, id));
        }
        if (sb) {
          list = list.filter(u => sb.includes(u.ou.toLowerCase()));
        }
        data = list.map(u => ({
          SamAccountName: u.samAccountName,
          DisplayName: u.displayName,
          OU: u.ou,
          Enabled: u.enabled,
          LockedOut: u.lockedOut,
          Groups: (u.groups || []).join(', ')
        }));
        break;
      }

      case 'New-ADUser': {
        const name = params.name || positional[0];
        const sam = params.samaccountname || (name ? name.toLowerCase().replace(/[^a-z0-9.]/g, '') : '');
        if (!name || !sam) return { ok: false, output: 'Thiếu tham số -Name và -SamAccountName. Ví dụ: New-ADUser -Name "Nguyen Van A" -SamAccountName "gv.a" -Path "OU=GiaoVien,DC=school,DC=example" -Enabled $true' };
        if (state.ad.users.some(u => u.samAccountName.toLowerCase() === sam.toLowerCase())) {
          return { ok: false, output: `Lỗi: Tài khoản "${sam}" đã tồn tại trong Active Directory.` };
        }
        let ouName = 'HocSinh';
        if (params.path) {
          const m = String(params.path).match(/OU=([^,]+)/i);
          ouName = m ? m[1] : params.path;
        }
        const enabled = parseBool(params.enabled, true);
        const title = params.title || 'Thành viên (Mẫu)';
        api.mutate('PowerShell', `New-ADUser ${sam} (OU=${ouName})`, st => {
          st.ad.users.push({ samAccountName: sam, displayName: name, ou: ouName, enabled, lockedOut: false, title, groups: [] });
        });
        api.addEventLog('Security', 'Audit Success', 4720, 'Microsoft-Windows-Security-Auditing', `Đã tạo tài khoản người dùng AD: ${sam} trong OU=${ouName}.`);
        textOut = `Đã tạo thành công tài khoản Active Directory: ${sam} (${name}) trong OU=${ouName}, Enabled=${enabled}.`;
        data = [{ SamAccountName: sam, DisplayName: name, OU: ouName, Enabled: enabled }];
        break;
      }

      case 'Set-ADUser':
      case 'Unlock-ADAccount':
      case 'Enable-ADAccount':
      case 'Disable-ADAccount': {
        const id = params.identity || positional[0];
        if (!id) return { ok: false, output: `Thiếu tham số -Identity. Ví dụ: ${cmd} -Identity hs.an01` };
        const user = state.ad.users.find(u => u.samAccountName.toLowerCase() === id.toLowerCase());
        if (!user) return { ok: false, output: `Không tìm thấy tài khoản AD "${id}".` };
        api.mutate('PowerShell', `${cmd} -Identity ${user.samAccountName}`, st => {
          const u = st.ad.users.find(x => x.samAccountName === user.samAccountName);
          if (!u) return;
          if (cmd === 'Unlock-ADAccount' || params.unlock) u.lockedOut = false;
          if (cmd === 'Enable-ADAccount') u.enabled = true;
          if (cmd === 'Disable-ADAccount') u.enabled = false;
          if (params.enabled !== undefined) u.enabled = parseBool(params.enabled, u.enabled);
          if (params.title) u.title = params.title;
          if (params.displayname) u.displayName = params.displayname;
        });
        textOut = `Đã cập nhật thành công tài khoản "${user.samAccountName}".`;
        break;
      }

      case 'Get-ADGroup': {
        const id = params.identity || positional[0];
        let list = state.ad.groups;
        if (id && id !== '*') list = list.filter(g => wildcardMatch(g.name, id));
        data = list.map(g => ({
          Name: g.name,
          GroupCategory: g.category,
          GroupScope: g.scope,
          MemberCount: state.ad.users.filter(u => (u.groups || []).includes(g.name)).length
        }));
        break;
      }

      case 'New-ADGroup': {
        const name = params.name || positional[0];
        if (!name) return { ok: false, output: 'Thiếu -Name. Ví dụ: New-ADGroup -Name "GG_CLB_TinHoc" -GroupScope Global -GroupCategory Security' };
        if (state.ad.groups.some(g => g.name.toLowerCase() === name.toLowerCase())) {
          return { ok: false, output: `Nhóm "${name}" đã tồn tại trong AD.` };
        }
        const scope = params.groupscope || 'Global';
        const cat = params.groupcategory || 'Security';
        const desc = params.description || 'Nhóm mới tạo từ PowerShell Lab';
        api.mutate('PowerShell', `New-ADGroup ${name}`, st => {
          st.ad.groups.push({ name, category: cat, scope, description: desc });
        });
        textOut = `Đã tạo nhóm AD "${name}" (${cat} / ${scope}).`;
        break;
      }

      case 'Add-ADGroupMember': {
        const gName = params.identity || positional[0];
        const mRaw = params.members || positional[1];
        if (!gName || !mRaw) return { ok: false, output: 'Thiếu -Identity hoặc -Members. Ví dụ: Add-ADGroupMember -Identity GG_GiaoVien -Members gv.minh' };
        const grp = state.ad.groups.find(g => g.name.toLowerCase() === gName.toLowerCase());
        if (!grp) return { ok: false, output: `Không tìm thấy nhóm AD "${gName}".` };
        const members = String(mRaw).split(',').map(s => s.trim()).filter(Boolean);
        const added = [];
        for (const m of members) {
          const u = state.ad.users.find(x => x.samAccountName.toLowerCase() === m.toLowerCase());
          if (!u) return { ok: false, output: `Không tìm thấy thành viên "${m}" trong AD Users.` };
          added.push(u.samAccountName);
        }
        api.mutate('PowerShell', `Add-ADGroupMember ${grp.name} += ${added.join(', ')}`, st => {
          added.forEach(sam => {
            const u = st.ad.users.find(x => x.samAccountName === sam);
            if (u && !u.groups.includes(grp.name)) u.groups.push(grp.name);
          });
        });
        textOut = `Đã thêm ${added.join(', ')} vào nhóm "${grp.name}".`;
        break;
      }

      case 'Get-ADOrganizationalUnit': {
        const id = params.identity || positional[0];
        let list = state.ad.ous;
        if (id && id !== '*') list = list.filter(o => wildcardMatch(o.name, id));
        data = list.map(o => ({ Name: o.name, DistinguishedName: o.dn, Description: o.description }));
        break;
      }

      case 'New-ADOrganizationalUnit': {
        const name = params.name || positional[0];
        if (!name) return { ok: false, output: 'Thiếu -Name. Ví dụ: New-ADOrganizationalUnit -Name "PhongMay04"' };
        if (state.ad.ous.some(o => o.name.toLowerCase() === name.toLowerCase())) {
          return { ok: false, output: `OU "${name}" đã tồn tại.` };
        }
        const dn = `OU=${name},DC=${state.ad.domain.split('.').join(',DC=')}`;
        const desc = params.description || 'OU mới tạo bằng PowerShell';
        api.mutate('PowerShell', `New-ADOrganizationalUnit ${name}`, st => {
          st.ad.ous.push({ name, dn, description: desc });
        });
        textOut = `Đã tạo OU mới: ${dn}`;
        break;
      }

      case 'Get-DnsServerResourceRecord': {
        const zoneName = params.zonename || positional[0] || state.ad.domain;
        const rrType = params.rrtype ? params.rrtype.toUpperCase() : null;
        const zone = state.dns.zones.find(z => z.name.toLowerCase() === zoneName.toLowerCase());
        if (!zone) return { ok: false, output: `Không tìm thấy DNS Zone "${zoneName}". Các Zone hiện có: ${state.dns.zones.map(z => z.name).join(', ')}` };
        let recs = zone.records;
        if (rrType) recs = recs.filter(r => r.type.toUpperCase() === rrType);
        data = recs.map(r => ({ HostName: r.name, RecordType: r.type, RecordData: r.data, TTL: r.ttl }));
        break;
      }

      case 'Add-DnsServerResourceRecordA': {
        const host = params.name || positional[0];
        const zoneName = params.zonename || state.ad.domain;
        const ip = params.ipv4address || params.ip;
        if (!host || !ip) return { ok: false, output: 'Thiếu -Name hoặc -IPv4Address. Ví dụ: Add-DnsServerResourceRecordA -Name app01 -ZoneName school.example -IPv4Address 192.168.10.25' };
        const zone = state.dns.zones.find(z => z.name.toLowerCase() === zoneName.toLowerCase());
        if (!zone) return { ok: false, output: `Không tìm thấy DNS Zone "${zoneName}".` };
        api.mutate('PowerShell', `Add DNS A record ${host}.${zone.name} -> ${ip}`, st => {
          const z = st.dns.zones.find(x => x.name === zone.name);
          z.records.push({ id: 'r-' + Date.now(), name: host, type: 'A', data: ip, ttl: 3600 });
        });
        textOut = `Đã thêm bản ghi DNS A: ${host}.${zone.name} → ${ip}.`;
        break;
      }

      case 'Get-DhcpServerv4Scope': {
        const sid = params.scopeid || positional[0];
        let list = state.dhcp.scopes;
        if (sid) list = list.filter(s => s.id === sid);
        data = list.map(s => ({
          ScopeId: s.id,
          Name: s.name,
          StartRange: s.startIp,
          EndRange: s.endIp,
          SubnetMask: s.mask,
          State: s.state,
          LeaseDuration: s.leaseHours + ':00:00'
        }));
        break;
      }

      case 'Set-DhcpServerv4Scope': {
        const sid = params.scopeid || positional[0];
        const stVal = params.state;
        if (!sid || !stVal) return { ok: false, output: 'Cú pháp: Set-DhcpServerv4Scope -ScopeId 192.168.20.0 -State Active' };
        const scope = state.dhcp.scopes.find(s => s.id === sid);
        if (!scope) return { ok: false, output: `Không tìm thấy DHCP Scope "${sid}".` };
        const norm = stVal.toLowerCase() === 'active' ? 'Active' : 'Inactive';
        api.mutate('PowerShell', `Set-DhcpServerv4Scope ${sid} -> ${norm}`, st => {
          const sc = st.dhcp.scopes.find(x => x.id === sid);
          if (sc) sc.state = norm;
        });
        textOut = `Đã chuyển DHCP Scope ${sid} (${scope.name}) sang trạng thái ${norm}.`;
        break;
      }

      case 'Get-VM': {
        const filter = params.name || positional[0] || '*';
        data = state.hyperv.vms
          .filter(v => wildcardMatch(v.name, filter))
          .map(v => ({ Name: v.name, State: v.state, Generation: v.generation, CPU: v.cpu, RamGB: v.ramGB, VSwitch: v.vSwitch, Checkpoints: v.checkpoints.length }));
        break;
      }

      case 'New-VM': {
        const name = params.name || positional[0];
        if (!name) return { ok: false, output: 'Thiếu -Name. Ví dụ: New-VM -Name "VM-Lab01" -Generation 2 -RamGB 4 -SwitchName vSwitch-External' };
        if (state.hyperv.vms.some(v => v.name.toLowerCase() === name.toLowerCase())) {
          return { ok: false, output: `Máy ảo "${name}" đã tồn tại trên Host HV01.` };
        }
        const gen = parseInt(params.generation || 2, 10);
        let ram = parseInt(params.ramgb || 4, 10);
        if (params.memorystartupbytes) {
          const m = String(params.memorystartupbytes).match(/^(\d+)GB$/i);
          if (m) ram = parseInt(m[1], 10);
        }
        const sw = params.switchname || 'vSwitch-External';
        api.mutate('PowerShell', `New-VM ${name} (Gen ${gen}, ${ram}GB RAM)`, st => {
          st.hyperv.vms.push({ name, generation: gen, cpu: 2, ramGB: ram, vhdxGB: 50, vSwitch: sw, state: 'Off', ip: 'DHCP', checkpoints: [] });
        });
        textOut = `Đã tạo máy ảo Hyper-V "${name}" (Generation ${gen}, ${ram} GB RAM, Switch: ${sw}).`;
        break;
      }

      case 'Start-VM':
      case 'Stop-VM': {
        const name = params.name || positional[0];
        if (!name) return { ok: false, output: `Thiếu -Name. Ví dụ: ${cmd} -Name VM-Win11Lab` };
        const vm = state.hyperv.vms.find(v => v.name.toLowerCase() === name.toLowerCase());
        if (!vm) return { ok: false, output: `Không tìm thấy máy ảo "${name}".` };
        const nextState = cmd === 'Start-VM' ? 'Running' : 'Off';
        api.mutate('PowerShell', `${cmd} ${vm.name} -> ${nextState}`, st => {
          const item = st.hyperv.vms.find(v => v.name === vm.name);
          if (item) item.state = nextState;
        });
        textOut = `Máy ảo "${vm.name}" đã chuyển sang trạng thái ${nextState}.`;
        break;
      }

      case 'Get-WinEvent': {
        const logName = params.logname || positional[0] || '';
        const maxEv = parseInt(params.maxevents || 15, 10);
        let list = state.eventLogs;
        if (logName) list = list.filter(e => e.log.toLowerCase() === logName.toLowerCase());
        data = list.slice(0, maxEv).map(e => ({ Time: e.time, Log: e.log, Level: e.level, Id: e.eventId, Source: e.source, Message: e.message }));
        break;
      }

      case 'Test-NetConnection': {
        const host = params.computername || positional[0] || 'dc01.school.example';
        const port = params.port ? parseInt(params.port, 10) : null;
        let ip = host;
        if (!/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
          const dnsRes = api.resolveDns(host, 'A');
          if (!dnsRes.ok) {
            data = [{ ComputerName: host, RemoteAddress: 'Unresolved', PingSucceeded: false, TcpTestSucceeded: false, Detail: `Lỗi DNS (${dnsRes.status}): Không phân giải được tên ${host}.` }];
            defaultFormat = 'list';
            break;
          }
          ip = dnsRes.answer;
        }
        const srv = state.servers.find(s => s.ip === ip);
        const ws = state.workstations.find(w => w.ip === ip);
        const online = srv ? srv.status === 'Online' : (ws ? ws.status === 'Online' : true);

        if (port) {
          const fwCheck = api.testFirewallPacket('Inbound', port === 53 ? 'UDP' : 'TCP', port, '192.168.10.10', ip);
          // Also check mapped service
          const portSvcMap = { 53: 'DNS', 80: 'W3SVC', 443: 'W3SVC', 445: 'LanmanServer', 5985: 'WinRM' };
          const mappedSvc = portSvcMap[port] ? state.services.find(s => s.name === portSvcMap[port]) : null;
          const svcUp = !mappedSvc || mappedSvc.status === 'Running';
          const tcpOk = online && fwCheck.allowed && svcUp;
          const detail = !online ? 'Máy đích đang Offline.' : (!svcUp ? `Dịch vụ ${mappedSvc.name} đang Stopped.` : (!fwCheck.allowed ? fwCheck.reason : 'Kết nối cổng thành công!'));
          data = [{ ComputerName: host, RemoteAddress: ip, RemotePort: port, TcpTestSucceeded: tcpOk, FirewallRule: fwCheck.matchedRule, Detail: detail }];
        } else {
          const icmpFw = api.testFirewallPacket('Inbound', 'ICMP', 0, '192.168.10.10', ip);
          const pingOk = online && icmpFw.allowed;
          data = [{ ComputerName: host, RemoteAddress: ip, PingSucceeded: pingOk, RTT_ms: pingOk ? 2 : 'Timeout', Detail: pingOk ? 'ICMP Echo Reply OK' : (!online ? 'Host Offline' : icmpFw.reason) }];
        }
        defaultFormat = 'list';
        break;
      }

      case 'New-NetFirewallRule': {
        const name = params.displayname || params.name || ('Rule-' + Date.now());
        const direction = (params.direction || 'Inbound').toLowerCase() === 'outbound' ? 'Outbound' : 'Inbound';
        const protocol = (params.protocol || 'TCP').toUpperCase();
        const port = parseInt(params.localport || params.port || 80, 10);
        const action = (params.action || 'Allow').toLowerCase() === 'block' ? 'Block' : 'Allow';
        api.mutate('PowerShell', `New-NetFirewallRule "${name}" (${direction} ${protocol}/${port} ${action})`, st => {
          st.firewall.rules.unshift({ id: 'fw-' + Date.now(), name, direction, protocol, port, srcIp: 'Any', dstIp: 'Any', action, enabled: true });
        });
        textOut = `Đã tạo luật tường lửa: "${name}" (${direction} ${protocol} cổng ${port} → ${action}).`;
        break;
      }

      case 'ping': {
        const host = positional[0] || 'dc01.school.example';
        const res = execute(`Test-NetConnection -ComputerName ${host}`, api);
        const r = res.data && res.data[0];
        if (!r || !r.PingSucceeded) {
          textOut = `Pinging ${host}...\nRequest timed out. (${r ? r.Detail : 'Không thể kết nối'})\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss)`;
        } else {
          textOut = `Pinging ${host} [${r.RemoteAddress}] with 32 bytes of data:\nReply from ${r.RemoteAddress}: bytes=32 time=1ms TTL=128\nReply from ${r.RemoteAddress}: bytes=32 time=2ms TTL=128\nReply from ${r.RemoteAddress}: bytes=32 time=1ms TTL=128\nReply from ${r.RemoteAddress}: bytes=32 time=2ms TTL=128\n\nPing statistics for ${r.RemoteAddress}: Sent = 4, Received = 4, Lost = 0 (0% loss)`;
        }
        break;
      }

      case 'tracert': {
        const host = positional[0] || 'web01.school.example';
        const dnsRes = /^\d+\.\d+\.\d+\.\d+$/.test(host) ? { ok: true, answer: host } : api.resolveDns(host, 'A');
        const dst = dnsRes.ok ? dnsRes.answer : host;
        textOut = `Tracing route to ${host} [${dst}] over a maximum of 30 hops:\n  1    <1 ms    <1 ms    <1 ms  fw01.school.example [192.168.10.1]\n  2     1 ms     1 ms     1 ms  ${dst}\n\nTrace complete (Mô phỏng mạng school.example).`;
        break;
      }

      case 'ipconfig': {
        const flag = (positional[0] || '').toLowerCase();
        if (flag === '/flushdns') {
          api.mutate('PowerShell', 'ipconfig /flushdns', st => { st.dns.cache = []; });
          textOut = 'Windows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache.';
        } else if (flag === '/renew') {
          const alloc = api.allocateDhcpIp('192.168.20.0', 'PM01-PC01', '00:15:5D:20:01:01');
          textOut = alloc.ok
            ? `Windows IP Configuration (Renew OK)\n   IPv4 Address: ${alloc.ip}\n   Subnet Mask: ${alloc.mask}\n   Default Gateway: ${alloc.gateway}\n   DNS Server: ${alloc.dns}`
            : `Lỗi DHCP Renew: ${alloc.error}`;
        } else {
          const dc = state.servers[0];
          textOut = `Windows IP Configuration (Mô phỏng trên ${dc.name})\n\n   Host Name . . . . . . . . . . . . : ${dc.name}\n   Primary Dns Suffix  . . . . . . . : ${state.ad.domain}\n\nEthernet adapter Ethernet0:\n   IPv4 Address. . . . . . . . . . . : ${dc.ip}\n   Subnet Mask . . . . . . . . . . . : ${dc.mask}\n   Default Gateway . . . . . . . . . : ${dc.gateway}\n   DNS Servers . . . . . . . . . . . : ${dc.dns}`;
        }
        break;
      }

      case 'nslookup': {
        const q = positional[0] || 'portal.school.example';
        const res = api.resolveDns(q, 'A');
        textOut = `Server:  dc01.school.example\nAddress:  192.168.10.10\n\n` +
          (res.ok ? `Name:    ${q}\nAddress:  ${res.answer}\n(${res.status})` : `*** dc01.school.example can't find ${q}: ${res.status}`);
        break;
      }

      case 'gpupdate': {
        textOut = 'Updating policy...\n\nComputer Policy update has completed successfully.\nUser Policy update has completed successfully.';
        break;
      }

      case 'gpresult': {
        const ou = params.ou || 'PhongMay01';
        const res = api.computeResultantGpo(ou);
        textOut = `RSOP data for OU=${res.ou} (${state.ad.domain}):\nApplied GPOs:\n  - ${res.appliedOrder.join('\n  - ') || '(Không có)'}\n\nEffective Settings:\n  MinPasswordLength : ${res.effective.minPasswordLength}\n  LockoutThreshold  : ${res.effective.lockoutThreshold}\n  BlockControlPanel : ${res.effective.blockControlPanel}\n  BlockUSB          : ${res.effective.blockUsb}\n  ScreenLockMinutes : ${res.effective.screenLockMinutes}\n  MappedDrive       : ${res.effective.mappedDrive}`;
        break;
      }

      default: {
        // Suggest closest cmdlet
        const low = rawCmd.toLowerCase();
        const suggestions = Object.keys(CMDLET_DOCS).filter(k => k.toLowerCase().includes(low) || low.includes(k.toLowerCase().split('-')[1] || '~~~')).slice(0, 4);
        return {
          ok: false,
          output: `Lệnh "${rawCmd}" không có trong danh sách lệnh mô phỏng an toàn (Allowlist) của CodeHub Windows Server Lab.\n` +
            (suggestions.length ? `Gợi ý lệnh gần giống: ${suggestions.join(', ')}\n` : '') +
            `Gõ "Get-Help" để xem toàn bộ ${Object.keys(CMDLET_DOCS).length} lệnh được hỗ trợ.`
        };
      }
    }

    // Apply pipeline stages if any
    let curData = data;
    let outFmt = defaultFormat;
    let outCols = null;
    if (stages.length > 1) {
      if (!curData) {
        return { ok: false, output: `Lệnh "${cmd}" không xuất đối tượng bảng để truyền qua pipeline "|".` };
      }
      for (let i = 1; i < stages.length; i++) {
        const res = applyPipelineStage(curData, stages[i]);
        if (res.error) return { ok: false, output: res.error };
        curData = res.data;
        if (res.format) outFmt = res.format;
        if (res.cols) outCols = res.cols;
      }
      textOut = outFmt === 'list' ? formatList(curData) : formatTable(curData, outCols);
    } else if (textOut === null && curData !== null) {
      textOut = outFmt === 'list' ? formatList(curData) : formatTable(curData);
    }

    return { ok: true, output: textOut || '', data: curData };
  }

  function getCompletions(prefix) {
    const p = String(prefix || '').trim().toLowerCase();
    if (!p) return Object.keys(CMDLET_DOCS).slice(0, 10);
    return Object.keys(CMDLET_DOCS).filter(k => k.toLowerCase().startsWith(p) || k.toLowerCase().includes(p)).slice(0, 8);
  }

  function highlightSyntax(line) {
    const esc = String(line || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return esc
      .replace(/^([A-Za-z]+-[A-Za-z]+|\b(?:ping|tracert|ipconfig|nslookup|gpupdate|gpresult|cls|whoami|hostname)\b)/i, '<span class="text-sky-400 font-bold">$1</span>')
      .replace(/(\s-[A-Za-z0-9]+)/g, '<span class="text-teal-300">$1</span>')
      .replace(/(\|\s*(?:Where-Object|Select-Object|Sort-Object|Format-Table|Format-List|Measure-Object))/gi, '<span class="text-amber-300 font-bold">$1</span>')
      .replace(/(&quot;[^&]*&quot;|'[^']*')/g, '<span class="text-emerald-300">$1</span>');
  }

  global.WsPowerShellEngine = {
    CMDLET_DOCS,
    execute,
    getCompletions,
    highlightSyntax
  };
})(typeof window !== 'undefined' ? window : globalThis);
