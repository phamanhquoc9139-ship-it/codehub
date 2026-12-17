/* CodeHub SQL Course - 15 Dedicated Interactive Inline Simulations
 * All simulations run 100% locally in browser with synthetic data, zero AI API, strict XSS escaping.
 * Exposed API: window.SQL_SIM_META, window.mountSqlInlineSim(simId, container)
 */
(function (global) {
  'use strict';

  function esc(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function renderTable(cols, rows, rowClassFn) {
    let html = '<div class="sql-sim-table-wrap"><table class="sql-sim-table"><thead><tr>';
    for (const c of cols) html += `<th>${esc(c)}</th>`;
    html += '</tr></thead><tbody>';
    if (!rows.length) {
      html += `<tr><td colspan="${cols.length}" class="sim-empty">(0 bản ghi khớp)</td></tr>`;
    } else {
      rows.forEach((r, idx) => {
        const cls = rowClassFn ? rowClassFn(r, idx) : '';
        html += `<tr class="${cls}">`;
        for (const v of r) {
          if (v === null || v === undefined) html += '<td><span class="sim-null">NULL</span></td>';
          else html += `<td>${esc(v)}</td>`;
        }
        html += '</tr>';
      });
    }
    html += '</tbody></table></div>';
    return html;
  }

  const STUDENTS = [
    { ma_hs: 1, ho_ten: 'Trần Văn An', ma_lop: '10A1', gioi_tinh: 'Nam', diem_tb: 8.6, email: 'an.10a1@mock.edu' },
    { ma_hs: 2, ho_ten: 'Nguyễn Thị Bình', ma_lop: '10A1', gioi_tinh: 'Nữ', diem_tb: 9.1, email: 'binh.10a1@mock.edu' },
    { ma_hs: 3, ho_ten: 'Lê Hoàng Cường', ma_lop: '10A1', gioi_tinh: 'Nam', diem_tb: 7.1, email: null },
    { ma_hs: 4, ho_ten: 'Phạm Minh Dung', ma_lop: '10A2', gioi_tinh: 'Nữ', diem_tb: 8.4, email: 'dung.10a2@mock.edu' },
    { ma_hs: 5, ho_ten: 'Hoàng Gia Em', ma_lop: '10A2', gioi_tinh: 'Nam', diem_tb: 6.8, email: null },
    { ma_hs: 6, ho_ten: 'Võ Thị Giang', ma_lop: '10A2', gioi_tinh: 'Nữ', diem_tb: 8.1, email: 'giang.10a2@mock.edu' },
    { ma_hs: 7, ho_ten: 'Đỗ Minh Khoa', ma_lop: '11A1', gioi_tinh: 'Nam', diem_tb: 8.9, email: 'khoa.11a1@mock.edu' },
    { ma_hs: 8, ho_ten: 'Bùi Ngọc Hân', ma_lop: '12A1', gioi_tinh: 'Nữ', diem_tb: 9.4, email: 'han.12a1@mock.edu' }
  ];

  const SIM_META = {
    'sim-table-designer': { num: 1, title: 'Mô phỏng Cấu trúc Bảng & Sinh lệnh CREATE TABLE' },
    'sim-select': { num: 2, title: 'Mô phỏng SELECT – Chọn cột & Bí danh' },
    'sim-where': { num: 3, title: 'Mô phỏng WHERE – Lọc bản ghi theo điều kiện' },
    'sim-logic': { num: 4, title: 'Mô phỏng Toán tử Logic AND, OR, NOT' },
    'sim-orderby': { num: 5, title: 'Mô phỏng ORDER BY, DISTINCT & LIMIT' },
    'sim-groupby': { num: 6, title: 'Mô phỏng GROUP BY & HAVING' },
    'sim-join': { num: 7, title: 'Mô phỏng JOIN (INNER, LEFT, RIGHT, FULL OUTER, CROSS)' },
    'sim-pk-fk': { num: 8, title: 'Mô phỏng Khóa chính (PK) & Khóa ngoại (FK)' },
    'sim-erd': { num: 9, title: 'Mô phỏng Quan hệ ERD (1–1, 1–n, n–n)' },
    'sim-normalization': { num: 10, title: 'Mô phỏng Chuẩn hóa CSDL (0NF → 1NF → 2NF → 3NF)' },
    'sim-index': { num: 11, title: 'Mô phỏng INDEX B-Tree vs Quét toàn bảng (Full Scan)' },
    'sim-transaction': { num: 12, title: 'Mô phỏng Transaction ACID – COMMIT, ROLLBACK & SAVEPOINT' },
    'sim-trigger': { num: 13, title: 'Mô phỏng Trigger Tự động (INSERT / UPDATE / DELETE)' },
    'sim-security': { num: 14, title: 'Mô phỏng Bảo mật SQL – Ghép chuỗi vs Tham số hóa (Cô lập)' },
    'sim-analytics': { num: 15, title: 'Mô phỏng Phân tích dữ liệu & Biểu đồ trực quan (Cột / Đường / Tròn)' }
  };

  const SIMS = {
    // 1. Table Structure Designer
    'sim-table-designer'(el) {
      const state = {
        table: 'hoc_sinh',
        dialect: 'sqlite',
        cols: [
          { name: 'ma_hs', type: 'INTEGER', pk: true, nn: true, uq: false, fk: '' },
          { name: 'ho_ten', type: 'TEXT', pk: false, nn: true, uq: false, fk: '' },
          { name: 'ma_lop', type: 'TEXT', pk: false, nn: true, uq: false, fk: 'lop(ma_lop)' },
          { name: 'diem_tb', type: 'REAL', pk: false, nn: false, uq: false, fk: '' }
        ]
      };
      function mapType(t, d) {
        if (d === 'mysql') return t === 'INTEGER' ? 'INT' : t === 'TEXT' ? 'VARCHAR(120)' : t === 'REAL' ? 'DECIMAL(5,2)' : 'DATE';
        if (d === 'postgres') return t === 'INTEGER' ? 'INTEGER' : t === 'TEXT' ? 'VARCHAR(120)' : t === 'REAL' ? 'NUMERIC(5,2)' : 'DATE';
        return t === 'DATE' ? 'TEXT' : t;
      }
      function genSql() {
        const lines = [];
        const fks = [];
        state.cols.forEach(c => {
          let def = `  ${c.name} ${mapType(c.type, state.dialect)}`;
          if (c.pk) def += state.dialect === 'mysql' && c.type === 'INTEGER' ? ' AUTO_INCREMENT PRIMARY KEY' : ' PRIMARY KEY';
          if (c.nn && !c.pk) def += ' NOT NULL';
          if (c.uq && !c.pk) def += ' UNIQUE';
          lines.push(def);
          if (c.fk) fks.push(`  FOREIGN KEY (${c.name}) REFERENCES ${c.fk}`);
        });
        const all = lines.concat(fks).join(',\n');
        const tail = state.dialect === 'mysql' ? ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;' : ');';
        return `CREATE TABLE ${state.table} (\n${all}\n${tail}`;
      }
      function render() {
        el.innerHTML = `
          <div class="sim-controls-row">
            <label>Tên bảng: <input type="text" class="sim-input" data-act="tname" value="${esc(state.table)}"></label>
            <label>Hệ quản trị:
              <select class="sim-select" data-act="dialect">
                <option value="sqlite" ${state.dialect === 'sqlite' ? 'selected' : ''}>SQLite (SQL Lab)</option>
                <option value="mysql" ${state.dialect === 'mysql' ? 'selected' : ''}>MySQL (InnoDB)</option>
                <option value="postgres" ${state.dialect === 'postgres' ? 'selected' : ''}>PostgreSQL</option>
              </select>
            </label>
            <button type="button" class="sim-btn sim-btn-primary" data-act="add">+ Thêm cột</button>
          </div>
          <div class="sql-sim-table-wrap">
            <table class="sql-sim-table">
              <thead><tr><th>Tên cột</th><th>Kiểu</th><th>PK</th><th>NOT NULL</th><th>UNIQUE</th><th>Khóa ngoại (FK)</th><th>Xóa</th></tr></thead>
              <tbody>
                ${state.cols.map((c, i) => `
                  <tr>
                    <td><input class="sim-input-sm" data-idx="${i}" data-f="name" value="${esc(c.name)}"></td>
                    <td>
                      <select class="sim-select-sm" data-idx="${i}" data-f="type">
                        ${['INTEGER', 'TEXT', 'REAL', 'DATE'].map(t => `<option value="${t}" ${c.type === t ? 'selected' : ''}>${t}</option>`).join('')}
                      </select>
                    </td>
                    <td><input type="checkbox" data-idx="${i}" data-f="pk" ${c.pk ? 'checked' : ''}></td>
                    <td><input type="checkbox" data-idx="${i}" data-f="nn" ${c.nn ? 'checked' : ''}></td>
                    <td><input type="checkbox" data-idx="${i}" data-f="uq" ${c.uq ? 'checked' : ''}></td>
                    <td><input class="sim-input-sm" placeholder="vd: lop(ma_lop)" data-idx="${i}" data-f="fk" value="${esc(c.fk)}"></td>
                    <td><button type="button" class="sim-btn-icon" data-del="${i}" title="Xóa cột">✕</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <pre class="sim-sql-preview"><code>${esc(genSql())}</code></pre>
        `;
      }
      el.addEventListener('change', e => {
        const t = e.target;
        if (t.dataset.act === 'tname') { state.table = t.value.replace(/[^a-zA-Z0-9_]/g, '_') || 'bang_moi'; render(); return; }
        if (t.dataset.act === 'dialect') { state.dialect = t.value; render(); return; }
        if (t.dataset.idx !== undefined) {
          const c = state.cols[Number(t.dataset.idx)];
          const f = t.dataset.f;
          if (f === 'pk' || f === 'nn' || f === 'uq') c[f] = t.checked;
          else c[f] = f === 'name' ? (t.value.replace(/[^a-zA-Z0-9_]/g, '_') || 'cot') : t.value.trim();
          render();
        }
      });
      el.addEventListener('click', e => {
        const btn = e.target.closest('button');
        if (!btn) return;
        if (btn.dataset.act === 'add') {
          state.cols.push({ name: 'cot_' + (state.cols.length + 1), type: 'TEXT', pk: false, nn: false, uq: false, fk: '' });
          render();
        } else if (btn.dataset.del !== undefined && state.cols.length > 1) {
          state.cols.splice(Number(btn.dataset.del), 1);
          render();
        }
      });
      render();
    },

    // 2. SELECT column projection
    'sim-select'(el) {
      const allCols = ['ma_hs', 'ho_ten', 'ma_lop', 'gioi_tinh', 'diem_tb'];
      const state = { selected: ['ho_ten', 'ma_lop', 'diem_tb'], distinct: false };
      function render() {
        const cols = state.selected.length ? state.selected : ['ho_ten'];
        let rows = STUDENTS.map(s => cols.map(c => s[c]));
        if (state.distinct) {
          const seen = new Set();
          rows = rows.filter(r => { const k = JSON.stringify(r); if (seen.has(k)) return false; seen.add(k); return true; });
        }
        const sql = `SELECT ${state.distinct ? 'DISTINCT ' : ''}${cols.join(', ')}\nFROM hoc_sinh;`;
        el.innerHTML = `
          <div class="sim-controls-row">
            <span>Chọn cột:</span>
            ${allCols.map(c => `<label class="sim-chip"><input type="checkbox" data-col="${c}" ${cols.includes(c) ? 'checked' : ''}> ${c}</label>`).join('')}
            <label class="sim-chip sim-chip-accent"><input type="checkbox" data-act="dist" ${state.distinct ? 'checked' : ''}> DISTINCT</label>
          </div>
          <pre class="sim-sql-preview"><code>${esc(sql)}</code></pre>
          <div class="sim-meta-bar">Kết quả: <strong>${rows.length}</strong> bản ghi • <strong>${cols.length}</strong> cột hiển thị</div>
          ${renderTable(cols, rows)}
        `;
      }
      el.addEventListener('change', e => {
        const t = e.target;
        if (t.dataset.act === 'dist') { state.distinct = t.checked; render(); return; }
        if (t.dataset.col) {
          const c = t.dataset.col;
          if (t.checked && !state.selected.includes(c)) state.selected.push(c);
          else if (!t.checked && state.selected.length > 1) state.selected = state.selected.filter(x => x !== c);
          render();
        }
      });
      render();
    },

    // 3. WHERE interactive filter
    'sim-where'(el) {
      const state = { col: 'diem_tb', op: '>=', val: '8.4' };
      function testRow(s) {
        const v = s[state.col];
        if (state.op === 'IS NULL') return v === null;
        if (state.op === 'IS NOT NULL') return v !== null;
        if (v === null) return false;
        if (state.op === 'LIKE') {
          const pat = '^' + state.val.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$';
          return new RegExp(pat, 'i').test(String(v));
        }
        const num = Number(state.val);
        const cmpA = typeof v === 'number' && !Number.isNaN(num) ? v : String(v);
        const cmpB = typeof v === 'number' && !Number.isNaN(num) ? num : String(state.val);
        if (state.op === '=') return cmpA === cmpB;
        if (state.op === '<>') return cmpA !== cmpB;
        if (state.op === '>') return cmpA > cmpB;
        if (state.op === '>=') return cmpA >= cmpB;
        if (state.op === '<') return cmpA < cmpB;
        if (state.op === '<=') return cmpA <= cmpB;
        return false;
      }
      function render() {
        const isNullOp = state.op === 'IS NULL' || state.op === 'IS NOT NULL';
        const isNum = state.col === 'diem_tb' || state.col === 'ma_hs';
        const valLit = isNullOp ? '' : (isNum && !Number.isNaN(Number(state.val)) && state.op !== 'LIKE' ? state.val : `'${state.val}'`);
        const sql = `SELECT ma_hs, ho_ten, ma_lop, diem_tb, email\nFROM hoc_sinh\nWHERE ${state.col} ${state.op}${valLit ? ' ' + valLit : ''};`;
        const matched = STUDENTS.filter(testRow);
        const cols = ['ma_hs', 'ho_ten', 'ma_lop', 'diem_tb', 'email', 'Trạng thái lọc'];
        const rows = STUDENTS.map(s => {
          const ok = testRow(s);
          return [s.ma_hs, s.ho_ten, s.ma_lop, s.diem_tb, s.email, ok ? '✓ Khớp WHERE' : '✕ Loại'];
        });
        el.innerHTML = `
          <div class="sim-controls-row">
            <label>Cột:
              <select class="sim-select" data-f="col">
                ${['diem_tb', 'ma_lop', 'gioi_tinh', 'ho_ten', 'email'].map(c => `<option value="${c}" ${state.col === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </label>
            <label>Toán tử:
              <select class="sim-select" data-f="op">
                ${['>=', '>', '=', '<=', '<', '<>', 'LIKE', 'IS NULL', 'IS NOT NULL'].map(o => `<option value="${o}" ${state.op === o ? 'selected' : ''}>${o}</option>`).join('')}
              </select>
            </label>
            ${!isNullOp ? `<label>Giá trị: <input class="sim-input" data-f="val" value="${esc(state.val)}"></label>` : ''}
          </div>
          <pre class="sim-sql-preview"><code>${esc(sql)}</code></pre>
          <div class="sim-meta-bar">Khớp điều kiện: <strong>${matched.length} / ${STUDENTS.length}</strong> bản ghi</div>
          ${renderTable(cols, rows, (_, i) => testRow(STUDENTS[i]) ? 'sim-row-match' : 'sim-row-dim')}
        `;
      }
      el.addEventListener('change', e => {
        const f = e.target.dataset.f;
        if (!f) return;
        state[f] = e.target.value;
        if (f === 'col') {
          if (state.col === 'ma_lop') { state.op = '='; state.val = '10A1'; }
          else if (state.col === 'gioi_tinh') { state.op = '='; state.val = 'Nữ'; }
          else if (state.col === 'ho_ten') { state.op = 'LIKE'; state.val = '%Minh%'; }
          else if (state.col === 'email') { state.op = 'IS NULL'; }
          else { state.op = '>='; state.val = '8.4'; }
        }
        render();
      });
      render();
    },

    // 4. AND / OR / NOT logic simulator
    'sim-logic'(el) {
      const state = { logic: 'AND', notA: false, notB: false, minDiem: 8.5, targetLop: '10A1' };
      function evalRow(s) {
        const aRaw = s.ma_lop === state.targetLop;
        const bRaw = s.diem_tb >= state.minDiem;
        const a = state.notA ? !aRaw : aRaw;
        const b = state.notB ? !bRaw : bRaw;
        return { a, b, res: state.logic === 'AND' ? (a && b) : (a || b) };
      }
      function render() {
        const condA = `${state.notA ? 'NOT ' : ''}ma_lop = '${state.targetLop}'`;
        const condB = `${state.notB ? 'NOT ' : ''}diem_tb >= ${state.minDiem}`;
        const sql = `SELECT ho_ten, ma_lop, diem_tb\nFROM hoc_sinh\nWHERE (${condA}) ${state.logic} (${condB});`;
        let matchCount = 0;
        const rows = STUDENTS.map(s => {
          const ev = evalRow(s);
          if (ev.res) matchCount++;
          return [s.ho_ten, s.ma_lop, s.diem_tb, ev.a ? 'TRUE' : 'FALSE', ev.b ? 'TRUE' : 'FALSE', ev.res ? '✓ CHỌN' : '✕ LOẠI'];
        });
        el.innerHTML = `
          <div class="sim-controls-row">
            <label><input type="checkbox" data-f="notA" ${state.notA ? 'checked' : ''}> NOT (A: lớp =
              <select class="sim-select-sm" data-f="targetLop">
                ${['10A1', '10A2', '11A1', '12A1'].map(l => `<option value="${l}" ${state.targetLop === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>)
            </label>
            <select class="sim-select" data-f="logic">
              <option value="AND" ${state.logic === 'AND' ? 'selected' : ''}>AND (Cả hai đúng)</option>
              <option value="OR" ${state.logic === 'OR' ? 'selected' : ''}>OR (Ít nhất 1 đúng)</option>
            </select>
            <label><input type="checkbox" data-f="notB" ${state.notB ? 'checked' : ''}> NOT (B: điểm ≥ <strong>${state.minDiem}</strong>
              <input type="range" min="6.5" max="9.5" step="0.1" data-f="minDiem" value="${state.minDiem}">)
            </label>
          </div>
          <pre class="sim-sql-preview"><code>${esc(sql)}</code></pre>
          <div class="sim-meta-bar">Số bản ghi thỏa mãn: <strong>${matchCount} / ${STUDENTS.length}</strong></div>
          ${renderTable(['ho_ten', 'ma_lop', 'diem_tb', 'Điều kiện A', 'Điều kiện B', 'Kết quả'], rows, (_, i) => evalRow(STUDENTS[i]).res ? 'sim-row-match' : 'sim-row-dim')}
        `;
      }
      el.addEventListener('input', e => {
        const f = e.target.dataset.f;
        if (!f) return;
        if (f === 'notA' || f === 'notB') state[f] = e.target.checked;
        else if (f === 'minDiem') state.minDiem = Number(e.target.value);
        else state[f] = e.target.value;
        render();
      });
      render();
    },

    // 5. ORDER BY, DISTINCT, LIMIT, OFFSET
    'sim-orderby'(el) {
      const state = { sortCol: 'diem_tb', dir: 'DESC', limit: 5, offset: 0 };
      function render() {
        const sorted = [...STUDENTS].sort((a, b) => {
          const va = a[state.sortCol], vb = b[state.sortCol];
          const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb), 'vi');
          return state.dir === 'ASC' ? cmp : -cmp;
        });
        const sliced = sorted.slice(state.offset, state.offset + state.limit);
        const sql = `SELECT ma_hs, ho_ten, ma_lop, diem_tb\nFROM hoc_sinh\nORDER BY ${state.sortCol} ${state.dir}\nLIMIT ${state.limit} OFFSET ${state.offset};`;
        el.innerHTML = `
          <div class="sim-controls-row">
            <label>Sắp theo:
              <select class="sim-select" data-f="sortCol">
                <option value="diem_tb" ${state.sortCol === 'diem_tb' ? 'selected' : ''}>diem_tb</option>
                <option value="ho_ten" ${state.sortCol === 'ho_ten' ? 'selected' : ''}>ho_ten</option>
                <option value="ma_lop" ${state.sortCol === 'ma_lop' ? 'selected' : ''}>ma_lop</option>
                <option value="ma_hs" ${state.sortCol === 'ma_hs' ? 'selected' : ''}>ma_hs</option>
              </select>
            </label>
            <select class="sim-select" data-f="dir">
              <option value="DESC" ${state.dir === 'DESC' ? 'selected' : ''}>DESC (Giảm dần)</option>
              <option value="ASC" ${state.dir === 'ASC' ? 'selected' : ''}>ASC (Tăng dần)</option>
            </select>
            <label>LIMIT: <strong>${state.limit}</strong> <input type="range" min="1" max="8" data-f="limit" value="${state.limit}"></label>
            <label>OFFSET: <strong>${state.offset}</strong> <input type="range" min="0" max="6" data-f="offset" value="${state.offset}"></label>
          </div>
          <pre class="sim-sql-preview"><code>${esc(sql)}</code></pre>
          ${renderTable(['Hạng hiển thị', 'ma_hs', 'ho_ten', 'ma_lop', 'diem_tb'], sliced.map((s, i) => [state.offset + i + 1, s.ma_hs, s.ho_ten, s.ma_lop, s.diem_tb]))}
        `;
      }
      el.addEventListener('input', e => {
        const f = e.target.dataset.f;
        if (!f) return;
        state[f] = (f === 'limit' || f === 'offset') ? Number(e.target.value) : e.target.value;
        render();
      });
      render();
    },

    // 6. GROUP BY & HAVING
    'sim-groupby'(el) {
      const state = { groupCol: 'ma_lop', havingMin: 7.5 };
      function render() {
        const groups = new Map();
        STUDENTS.forEach(s => {
          const k = s[state.groupCol];
          if (!groups.has(k)) groups.set(k, []);
          groups.get(k).push(s);
        });
        const summary = [];
        groups.forEach((arr, key) => {
          const cnt = arr.length;
          const sum = arr.reduce((a, b) => a + b.diem_tb, 0);
          const avg = +(sum / cnt).toFixed(2);
          const min = Math.min(...arr.map(x => x.diem_tb));
          const max = Math.max(...arr.map(x => x.diem_tb));
          const pass = avg >= state.havingMin;
          summary.push({ key, cnt, avg, min, max, pass });
        });
        const sql = `SELECT ${state.groupCol}, COUNT(*) AS so_hs, ROUND(AVG(diem_tb), 2) AS diem_tb, MIN(diem_tb) AS thap_nhat, MAX(diem_tb) AS cao_nhat\nFROM hoc_sinh\nGROUP BY ${state.groupCol}\nHAVING AVG(diem_tb) >= ${state.havingMin};`;
        el.innerHTML = `
          <div class="sim-controls-row">
            <label>Nhóm theo (GROUP BY):
              <select class="sim-select" data-f="groupCol">
                <option value="ma_lop" ${state.groupCol === 'ma_lop' ? 'selected' : ''}>ma_lop (Lớp học)</option>
                <option value="gioi_tinh" ${state.groupCol === 'gioi_tinh' ? 'selected' : ''}>gioi_tinh (Giới tính)</option>
              </select>
            </label>
            <label>Lọc nhóm (HAVING AVG ≥ <strong>${state.havingMin}</strong>):
              <input type="range" min="6.5" max="9.5" step="0.1" data-f="havingMin" value="${state.havingMin}">
            </label>
          </div>
          <pre class="sim-sql-preview"><code>${esc(sql)}</code></pre>
          ${renderTable([state.groupCol, 'COUNT(*)', 'AVG(diem_tb)', 'MIN', 'MAX', 'HAVING'], summary.map(g => [g.key, g.cnt, g.avg, g.min, g.max, g.pass ? '✓ Giữ nhóm' : '✕ Loại']), (_, i) => summary[i].pass ? 'sim-row-match' : 'sim-row-dim')}
        `;
      }
      el.addEventListener('input', e => {
        const f = e.target.dataset.f;
        if (!f) return;
        state[f] = f === 'havingMin' ? Number(e.target.value) : e.target.value;
        render();
      });
      render();
    },

    // 7. JOIN interactive visualizer
    'sim-join'(el) {
      const left = [
        { ma_kh: 1, ho_ten: 'Minh Khôi' },
        { ma_kh: 2, ho_ten: 'Thảo Vy' },
        { ma_kh: 3, ho_ten: 'Thu Hà (Chưa mua)' }
      ];
      const right = [
        { ma_don: 101, ma_kh: 1, tong: '2.500.000₫' },
        { ma_don: 102, ma_kh: 2, tong: '7.800.000₫' },
        { ma_don: 103, ma_kh: 2, tong: '1.250.000₫' },
        { ma_don: 104, ma_kh: 9, tong: '500.000₫ (Khách vãng lai)' }
      ];
      const state = { type: 'INNER JOIN' };
      function compute() {
        const out = [];
        if (state.type === 'CROSS JOIN') {
          left.forEach(l => right.forEach(r => out.push([l.ma_kh, l.ho_ten, r.ma_don, r.ma_kh, r.tong, 'Tích Đề-các'])));
          return out;
        }
        const matchedRight = new Set();
        left.forEach(l => {
          const matches = right.filter(r => r.ma_kh === l.ma_kh);
          if (matches.length) {
            matches.forEach(r => {
              matchedRight.add(r.ma_don);
              out.push([l.ma_kh, l.ho_ten, r.ma_don, r.ma_kh, r.tong, '✓ Khớp cặp']);
            });
          } else if (state.type === 'LEFT JOIN' || state.type === 'FULL OUTER JOIN') {
            out.push([l.ma_kh, l.ho_ten, null, null, null, 'Giữ bảng trái (NULL phải)']);
          }
        });
        if (state.type === 'RIGHT JOIN' || state.type === 'FULL OUTER JOIN') {
          right.forEach(r => {
            if (!matchedRight.has(r.ma_don)) {
              out.push([null, null, r.ma_don, r.ma_kh, r.tong, 'Giữ bảng phải (NULL trái)']);
            }
          });
        }
        return out;
      }
      function render() {
        const out = compute();
        const sql = state.type === 'CROSS JOIN'
          ? 'SELECT kh.ma_kh, kh.ho_ten, dh.ma_don, dh.tong\nFROM khach_hang kh\nCROSS JOIN don_hang dh;'
          : `SELECT kh.ma_kh, kh.ho_ten, dh.ma_don, dh.tong\nFROM khach_hang kh\n${state.type} don_hang dh ON kh.ma_kh = dh.ma_kh;`;
        el.innerHTML = `
          <div class="sim-controls-row">
            ${['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'].map(t =>
              `<button type="button" class="sim-btn ${state.type === t ? 'sim-btn-primary' : ''}" data-j="${t}">${t}</button>`
            ).join('')}
          </div>
          <div class="sim-two-col">
            <div><div class="sim-subhead">Bảng trái: <code>khach_hang</code> (3 dòng)</div>${renderTable(['ma_kh', 'ho_ten'], left.map(x => [x.ma_kh, x.ho_ten]))}</div>
            <div><div class="sim-subhead">Bảng phải: <code>don_hang</code> (4 dòng)</div>${renderTable(['ma_don', 'ma_kh', 'tong'], right.map(x => [x.ma_don, x.ma_kh, x.tong]))}</div>
          </div>
          <pre class="sim-sql-preview"><code>${esc(sql)}</code></pre>
          <div class="sim-meta-bar">Kết quả <strong>${state.type}</strong>: <strong>${out.length}</strong> dòng</div>
          ${renderTable(['kh.ma_kh', 'kh.ho_ten', 'dh.ma_don', 'dh.ma_kh', 'dh.tong', 'Ghi chú'], out, r => r[0] === null || r[2] === null ? 'sim-row-warn' : 'sim-row-match')}
        `;
      }
      el.addEventListener('click', e => {
        const b = e.target.closest('button[data-j]');
        if (b) { state.type = b.dataset.j; render(); }
      });
      render();
    },

    // 8. Primary Key & Foreign Key Integrity Simulator
    'sim-pk-fk'(el) {
      const state = {
        onDelete: 'RESTRICT',
        classes: [{ ma_lop: '10A1', phong: 'P101' }, { ma_lop: '10A2', phong: 'P102' }],
        students: [{ ma_hs: 1, ten: 'Trần Văn An', ma_lop: '10A1' }, { ma_hs: 2, ten: 'Nguyễn Thị Bình', ma_lop: '10A1' }],
        log: 'Sẵn sàng kiểm thử ràng buộc Khóa chính (PK) & Khóa ngoại (FK).'
      };
      function render() {
        el.innerHTML = `
          <div class="sim-controls-row">
            <label>Chính sách ON DELETE:
              <select class="sim-select" data-act="policy">
                <option value="RESTRICT" ${state.onDelete === 'RESTRICT' ? 'selected' : ''}>ON DELETE RESTRICT (Chặn xóa cha đang có con)</option>
                <option value="CASCADE" ${state.onDelete === 'CASCADE' ? 'selected' : ''}>ON DELETE CASCADE (Xóa theo các con)</option>
              </select>
            </label>
            <button type="button" class="sim-btn sim-btn-primary" data-act="ins-ok">+ Chèn HS hợp lệ (10A2)</button>
            <button type="button" class="sim-btn sim-btn-danger" data-act="ins-pk">✕ Thử chèn trùng PK (ma_hs=1)</button>
            <button type="button" class="sim-btn sim-btn-danger" data-act="ins-fk">✕ Thử chèn sai FK (lớp 99Z)</button>
            <button type="button" class="sim-btn" data-act="del-parent">🗑 Thử xóa lớp 10A1</button>
            <button type="button" class="sim-btn" data-act="reset">↺ Đặt lại</button>
          </div>
          <div class="sim-status-box ${state.log.startsWith('❌') ? 'is-err' : 'is-ok'}">${esc(state.log)}</div>
          <div class="sim-two-col">
            <div><div class="sim-subhead">Bảng cha: <code>lop (PK: ma_lop)</code></div>${renderTable(['ma_lop (PK)', 'phong'], state.classes.map(c => [c.ma_lop, c.phong]))}</div>
            <div><div class="sim-subhead">Bảng con: <code>hoc_sinh (PK: ma_hs, FK: ma_lop)</code></div>${renderTable(['ma_hs (PK)', 'ho_ten', 'ma_lop (FK)'], state.students.map(s => [s.ma_hs, s.ten, s.ma_lop]))}</div>
          </div>
        `;
      }
      el.addEventListener('change', e => { if (e.target.dataset.act === 'policy') { state.onDelete = e.target.value; render(); } });
      el.addEventListener('click', e => {
        const act = e.target.dataset.act;
        if (!act) return;
        if (act === 'ins-ok') {
          const nextId = state.students.reduce((m, s) => Math.max(m, s.ma_hs), 0) + 1;
          state.students.push({ ma_hs: nextId, ten: 'Học sinh mới #' + nextId, ma_lop: '10A2' });
          state.log = `✅ Thành công: Chèn học sinh ma_hs=${nextId} vào lớp 10A2 (ma_lop tồn tại trong bảng cha).`;
        } else if (act === 'ins-pk') {
          state.log = '❌ BỊ CHẶN (UNIQUE/PRIMARY KEY constraint failed): ma_hs = 1 đã tồn tại, Khóa chính không cho phép trùng!';
        } else if (act === 'ins-fk') {
          state.log = '❌ BỊ CHẶN (FOREIGN KEY constraint failed): Lớp "99Z" không tồn tại trong bảng cha `lop`!';
        } else if (act === 'del-parent') {
          const hasChildren = state.students.some(s => s.ma_lop === '10A1');
          if (!state.classes.some(c => c.ma_lop === '10A1')) {
            state.log = 'ℹ️ Lớp 10A1 đã bị xóa trước đó. Bấm "Đặt lại" để thử lại.';
          } else if (hasChildren && state.onDelete === 'RESTRICT') {
            state.log = '❌ BỊ CHẶN (ON DELETE RESTRICT): Lớp 10A1 vẫn còn học sinh tham chiếu nên không được xóa!';
          } else {
            state.classes = state.classes.filter(c => c.ma_lop !== '10A1');
            state.students = state.students.filter(s => s.ma_lop !== '10A1');
            state.log = '✅ ON DELETE CASCADE: Đã xóa lớp 10A1 và tự động xóa đồng bộ toàn bộ học sinh thuộc lớp 10A1.';
          }
        } else if (act === 'reset') {
          state.classes = [{ ma_lop: '10A1', phong: 'P101' }, { ma_lop: '10A2', phong: 'P102' }];
          state.students = [{ ma_hs: 1, ten: 'Trần Văn An', ma_lop: '10A1' }, { ma_hs: 2, ten: 'Nguyễn Thị Bình', ma_lop: '10A1' }];
          state.log = '↺ Đã khôi phục dữ liệu ban đầu.';
        }
        render();
      });
      render();
    },

    // 9. ERD Relationships (1-1, 1-n, n-n)
    'sim-erd'(el) {
      const modes = {
        '1-1': {
          title: 'Quan hệ 1 – 1 (Một – Một)',
          desc: 'Mỗi Học sinh có duy nhất 1 Thẻ thư viện; mỗi Thẻ thư viện thuộc về duy nhất 1 Học sinh. Cài đặt bằng `FOREIGN KEY` kèm `UNIQUE`!',
          svg: `<svg viewBox="0 0 640 160" class="sim-svg"><rect x="20" y="25" width="200" height="110" rx="10" class="erd-box"/><text x="120" y="50" text-anchor="middle" class="erd-title">hoc_sinh</text><text x="36" y="78" class="erd-col">🔑 ma_hs (PK)</text><text x="36" y="102" class="erd-col">ho_ten TEXT</text><rect x="420" y="25" width="200" height="110" rx="10" class="erd-box"/><text x="520" y="50" text-anchor="middle" class="erd-title">the_thu_vien</text><text x="436" y="78" class="erd-col">🔑 ma_the (PK)</text><text x="436" y="102" class="erd-col">🔗 ma_hs (FK, UNIQUE)</text><line x1="220" y1="80" x2="420" y2="80" stroke="#14b8a6" stroke-width="2.5"/><text x="320" y="68" text-anchor="middle" class="erd-rel">1 ─────── 1</text></svg>`,
          sql: 'CREATE TABLE the_thu_vien (\n  ma_the INTEGER PRIMARY KEY,\n  ma_hs INTEGER UNIQUE NOT NULL,\n  FOREIGN KEY (ma_hs) REFERENCES hoc_sinh(ma_hs)\n);'
        },
        '1-n': {
          title: 'Quan hệ 1 – n (Một – Nhiều)',
          desc: 'Một Lớp học có nhiều Học sinh; mỗi Học sinh thuộc về 1 Lớp học. Đặt Khóa ngoại (`ma_lop`) ở bảng phía nhiều (`hoc_sinh`)!',
          svg: `<svg viewBox="0 0 640 160" class="sim-svg"><rect x="20" y="25" width="200" height="110" rx="10" class="erd-box"/><text x="120" y="50" text-anchor="middle" class="erd-title">lop (Phía 1)</text><text x="36" y="78" class="erd-col">🔑 ma_lop (PK)</text><text x="36" y="102" class="erd-col">phong_hoc TEXT</text><rect x="420" y="25" width="200" height="110" rx="10" class="erd-box"/><text x="520" y="50" text-anchor="middle" class="erd-title">hoc_sinh (Phía n)</text><text x="436" y="78" class="erd-col">🔑 ma_hs (PK)</text><text x="436" y="102" class="erd-col">🔗 ma_lop (FK)</text><line x1="220" y1="80" x2="420" y2="80" stroke="#3b82f6" stroke-width="2.5"/><line x1="400" y1="68" x2="420" y2="80" stroke="#3b82f6" stroke-width="2.5"/><line x1="400" y1="92" x2="420" y2="80" stroke="#3b82f6" stroke-width="2.5"/><text x="320" y="68" text-anchor="middle" class="erd-rel">1 ─────── n</text></svg>`,
          sql: 'CREATE TABLE hoc_sinh (\n  ma_hs INTEGER PRIMARY KEY,\n  ho_ten TEXT NOT NULL,\n  ma_lop TEXT NOT NULL,\n  FOREIGN KEY (ma_lop) REFERENCES lop(ma_lop)\n);'
        },
        'n-n': {
          title: 'Quan hệ n – n (Nhiều – Nhiều qua Bảng trung gian)',
          desc: 'Một Đơn hàng chứa nhiều Sản phẩm; một Sản phẩm nằm trong nhiều Đơn hàng. BẮT BUỘC tách bảng trung gian `chi_tiet_don` có 2 khóa ngoại!',
          svg: `<svg viewBox="0 0 640 160" class="sim-svg"><rect x="10" y="28" width="165" height="104" rx="10" class="erd-box"/><text x="92" y="52" text-anchor="middle" class="erd-title">don_hang</text><text x="22" y="80" class="erd-col">🔑 ma_don (PK)</text><text x="22" y="104" class="erd-col">ngay_dat TEXT</text><rect x="230" y="18" width="180" height="124" rx="10" class="erd-box erd-bridge"/><text x="320" y="42" text-anchor="middle" class="erd-title">chi_tiet_don</text><text x="242" y="68" class="erd-col">🔑🔗 ma_don (PK,FK)</text><text x="242" y="92" class="erd-col">🔑🔗 ma_sp (PK,FK)</text><text x="242" y="116" class="erd-col">so_luong INTEGER</text><rect x="465" y="28" width="165" height="104" rx="10" class="erd-box"/><text x="547" y="52" text-anchor="middle" class="erd-title">san_pham</text><text x="477" y="80" class="erd-col">🔑 ma_sp (PK)</text><text x="477" y="104" class="erd-col">ten_sp TEXT</text><line x1="175" y1="80" x2="230" y2="80" stroke="#14b8a6" stroke-width="2.5"/><line x1="410" y1="80" x2="465" y2="80" stroke="#14b8a6" stroke-width="2.5"/><text x="202" y="70" text-anchor="middle" class="erd-rel">1:n</text><text x="438" y="70" text-anchor="middle" class="erd-rel">n:1</text></svg>`,
          sql: 'CREATE TABLE chi_tiet_don (\n  ma_don INTEGER NOT NULL,\n  ma_sp INTEGER NOT NULL,\n  so_luong INTEGER NOT NULL,\n  PRIMARY KEY (ma_don, ma_sp),\n  FOREIGN KEY (ma_don) REFERENCES don_hang(ma_don),\n  FOREIGN KEY (ma_sp) REFERENCES san_pham(ma_sp)\n);'
        }
      };
      let cur = '1-n';
      function render() {
        const m = modes[cur];
        el.innerHTML = `
          <div class="sim-controls-row">
            ${['1-1', '1-n', 'n-n'].map(k => `<button type="button" class="sim-btn ${cur === k ? 'sim-btn-primary' : ''}" data-m="${k}">Quan hệ ${k}</button>`).join('')}
          </div>
          <div class="sim-status-box is-ok"><strong>${esc(m.title)}:</strong> ${esc(m.desc)}</div>
          ${m.svg}
          <pre class="sim-sql-preview"><code>${esc(m.sql)}</code></pre>
        `;
      }
      el.addEventListener('click', e => {
        const b = e.target.closest('button[data-m]');
        if (b) { cur = b.dataset.m; render(); }
      });
      render();
    },

    // 10. Normalization Stepper (0NF -> 1NF -> 2NF -> 3NF)
    'sim-normalization'(el) {
      const steps = [
        {
          id: '0NF', label: '0NF (Chưa chuẩn hóa)',
          note: '❌ Vi phạm nặng: Ô `ds_mon` chứa nhiều giá trị ngăn cách dấu phẩy; tên lớp, tên GVCN và tên môn lặp đi lặp lại gây 3 bất thường Chèn/Sửa/Xóa!',
          tables: [{ name: 'ho_so_gop (Lỗi)', cols: ['ma_hs', 'ho_ten', 'ma_lop', 'ten_gvcn', 'ds_mon_va_diem'], rows: [[1, 'Trần Văn An', '10A1', 'Cô Lan', 'Toán: 8.5, Tin: 9.2'], [2, 'Nguyễn Thị Bình', '10A1', 'Cô Lan', 'Toán: 9.0, Tin: 9.5']] }]
        },
        {
          id: '1NF', label: '1NF (Giá trị nguyên tố)',
          note: '⚠️ Đã tách ô đa trị thành từng dòng nguyên tố (PK tổ hợp `ma_hs, ma_mon`). Nhưng vẫn vi phạm 2NF vì `ho_ten`, `ma_lop`, `ten_gvcn` chỉ phụ thuộc bộ phận vào `ma_hs`!',
          tables: [{ name: 'bang_1nf (PK: ma_hs, ma_mon)', cols: ['ma_hs', 'ma_mon', 'ho_ten', 'ma_lop', 'ten_gvcn', 'ten_mon', 'diem'], rows: [[1, 'TOAN', 'Trần Văn An', '10A1', 'Cô Lan', 'Toán học', 8.5], [1, 'TIN', 'Trần Văn An', '10A1', 'Cô Lan', 'Tin học', 9.2], [2, 'TOAN', 'Nguyễn Thị Bình', '10A1', 'Cô Lan', 'Toán học', 9.0]] }]
        },
        {
          id: '2NF', label: '2NF (Bỏ phụ thuộc bộ phận)',
          note: '⚠️ Đã tách `mon_hoc` và `hoc_sinh`, bỏ hết phụ thuộc bộ phận. Nhưng bảng `hoc_sinh` vẫn còn phụ thuộc bắc cầu `ma_hs → ma_lop → ten_gvcn` (vi phạm 3NF)!',
          tables: [
            { name: 'hoc_sinh (Còn lỗi 3NF)', cols: ['ma_hs (PK)', 'ho_ten', 'ma_lop', 'ten_gvcn'], rows: [[1, 'Trần Văn An', '10A1', 'Cô Lan'], [2, 'Nguyễn Thị Bình', '10A1', 'Cô Lan']] },
            { name: 'mon_hoc', cols: ['ma_mon (PK)', 'ten_mon'], rows: [['TOAN', 'Toán học'], ['TIN', 'Tin học']] },
            { name: 'bang_diem', cols: ['ma_hs (PK,FK)', 'ma_mon (PK,FK)', 'diem'], rows: [[1, 'TOAN', 8.5], [1, 'TIN', 9.2], [2, 'TOAN', 9.0]] }
          ]
        },
        {
          id: '3NF', label: '3NF (Chuẩn sạch hoàn chỉnh!)',
          note: '✅ HOÀN HẢO 3NF: Tách riêng `lop(ma_lop, ten_gvcn)`! Không còn ô đa trị, không phụ thuộc bộ phận, không phụ thuộc bắc cầu — mỗi thông tin lưu đúng 1 chỗ duy nhất!',
          tables: [
            { name: 'lop', cols: ['ma_lop (PK)', 'ten_gvcn'], rows: [['10A1', 'Cô Lan']] },
            { name: 'hoc_sinh', cols: ['ma_hs (PK)', 'ho_ten', 'ma_lop (FK)'], rows: [[1, 'Trần Văn An', '10A1'], [2, 'Nguyễn Thị Bình', '10A1']] },
            { name: 'mon_hoc', cols: ['ma_mon (PK)', 'ten_mon'], rows: [['TOAN', 'Toán học'], ['TIN', 'Tin học']] },
            { name: 'bang_diem', cols: ['ma_hs (PK,FK)', 'ma_mon (PK,FK)', 'diem'], rows: [[1, 'TOAN', 8.5], [1, 'TIN', 9.2], [2, 'TOAN', 9.0]] }
          ]
        }
      ];
      let idx = 0;
      function render() {
        const s = steps[idx];
        el.innerHTML = `
          <div class="sim-controls-row">
            ${steps.map((st, i) => `<button type="button" class="sim-btn ${i === idx ? 'sim-btn-primary' : ''}" data-i="${i}">${st.label}</button>`).join('')}
          </div>
          <div class="sim-status-box ${idx === 3 ? 'is-ok' : 'is-warn'}">${esc(s.note)}</div>
          <div class="sim-norm-grid">
            ${s.tables.map(t => `<div><div class="sim-subhead"><code>${esc(t.name)}</code></div>${renderTable(t.cols, t.rows)}</div>`).join('')}
          </div>
        `;
      }
      el.addEventListener('click', e => {
        const b = e.target.closest('button[data-i]');
        if (b) { idx = Number(b.dataset.i); render(); }
      });
      render();
    },

    // 11. INDEX Simulator (Clearly distinguishing theoretical B-Tree model vs EXPLAIN QUERY PLAN)
    'sim-index'(el) {
      const state = { rowsExp: 5, hasIndex: true }; // 10^5 = 100,000 rows
      function render() {
        const n = Math.pow(10, state.rowsExp);
        const fullScanSteps = n;
        const btreeSteps = Math.max(1, Math.ceil(Math.log2(n)));
        const speedup = Math.round(fullScanSteps / btreeSteps);
        const pctBar = Math.max(2, Math.min(100, Math.round((btreeSteps / 30) * 100)));
        el.innerHTML = `
          <div class="sim-controls-row">
            <label>Quy mô bảng (Mô hình minh họa): <strong>${n.toLocaleString('vi-VN')} dòng</strong>
              <input type="range" min="3" max="7" step="1" data-f="rowsExp" value="${state.rowsExp}">
            </label>
            <label class="sim-chip sim-chip-accent"><input type="checkbox" data-f="hasIndex" ${state.hasIndex ? 'checked' : ''}> Bật B-Tree INDEX trên <code>ma_kh</code></label>
          </div>
          <div class="sim-status-box is-ok">
            <strong>Kế hoạch SQLite tương ứng (<code>EXPLAIN QUERY PLAN</code>):</strong>
            <code>${state.hasIndex ? 'SEARCH don_hang USING INDEX idx_don_kh (ma_kh=?)' : 'SCAN don_hang (Quét tuần tự toàn bảng)'}</code>
          </div>
          <div class="sim-index-bars">
            <div class="sim-bar-row"><span>Không Index — Full Table Scan O(N):</span><div class="sim-bar-track"><div class="sim-bar-fill is-red" style="width:100%"></div></div><strong>~${fullScanSteps.toLocaleString('vi-VN')} bước đọc</strong></div>
            <div class="sim-bar-row"><span>Có B-Tree Index — O(log₂ N):</span><div class="sim-bar-track"><div class="sim-bar-fill is-teal" style="width:${pctBar}%"></div></div><strong>~${btreeSteps} bước nhảy</strong></div>
          </div>
          <div class="sim-meta-bar">
            <em>Lưu ý khoa học:</em> Số bước trên là <strong>mô hình minh họa độ phức tạp lý thuyết</strong> (nhanh hơn xấp xỉ <strong>${speedup.toLocaleString('vi-VN')}×</strong> ở mức ${n.toLocaleString('vi-VN')} dòng). Để đo kế hoạch thực tế trên dữ liệu thật, hãy chạy <code>EXPLAIN QUERY PLAN</code> trong SQL Lab!
          </div>
        `;
      }
      el.addEventListener('input', e => {
        const f = e.target.dataset.f;
        if (f === 'rowsExp') state.rowsExp = Number(e.target.value);
        if (f === 'hasIndex') state.hasIndex = e.target.checked;
        render();
      });
      render();
    },

    // 12. Transaction ACID & SAVEPOINT Simulator
    'sim-transaction'(el) {
      const state = {
        committed: { an: 1000000, binh: 500000 },
        draft: null,
        savepoint: null,
        step: 0,
        log: ['Nhấn "BEGIN TRANSACTION" để bắt đầu giao dịch chuyển 300.000₫ từ An sang Bình.']
      };
      function cur() { return state.draft || state.committed; }
      function render() {
        const v = cur();
        const total = v.an + v.binh;
        const inTx = !!state.draft;
        el.innerHTML = `
          <div class="sim-controls-row">
            <button type="button" class="sim-btn sim-btn-primary" data-a="begin" ${inTx ? 'disabled' : ''}>1. BEGIN TRANSACTION</button>
            <button type="button" class="sim-btn" data-a="step1" ${!inTx || state.step >= 1 ? 'disabled' : ''}>2. Trừ 300k của An</button>
            <button type="button" class="sim-btn" data-a="sp" ${!inTx || state.step < 1 || state.savepoint ? 'disabled' : ''}>★ SAVEPOINT sp1</button>
            <button type="button" class="sim-btn" data-a="step2" ${!inTx || state.step !== 1 ? 'disabled' : ''}>3. Cộng 300k cho Bình</button>
            <button type="button" class="sim-btn sim-btn-danger" data-a="err" ${!inTx ? 'disabled' : ''}>⚡ Giả lập lỗi & ROLLBACK</button>
            <button type="button" class="sim-btn" data-a="rb-sp" ${!state.savepoint ? 'disabled' : ''}>↩ ROLLBACK TO sp1</button>
            <button type="button" class="sim-btn sim-btn-success" data-a="commit" ${!inTx ? 'disabled' : ''}>✓ COMMIT</button>
            <button type="button" class="sim-btn" data-a="reset">↺ Đặt lại</button>
          </div>
          <div class="sim-two-col">
            <div class="sim-card-mini">
              <div class="sim-subhead">Trạng thái hiện hành (${inTx ? 'ĐANG TRONG TRANSACTION — Chưa lưu' : 'ĐÃ LƯU BỀN VỮNG'})</div>
              ${renderTable(['Tài khoản', 'Số dư hiện tại', 'Số dư đã COMMIT'], [
                ['Nguyễn Văn An', v.an.toLocaleString('vi-VN') + '₫', state.committed.an.toLocaleString('vi-VN') + '₫'],
                ['Trần Thị Bình', v.binh.toLocaleString('vi-VN') + '₫', state.committed.binh.toLocaleString('vi-VN') + '₫'],
                ['TỔNG TIỀN HỆ THỐNG', total.toLocaleString('vi-VN') + '₫', (state.committed.an + state.committed.binh).toLocaleString('vi-VN') + '₫']
              ], (_, i) => i === 2 ? (total === 1500000 ? 'sim-row-match' : 'sim-row-warn') : '')}
            </div>
            <div class="sim-card-mini">
              <div class="sim-subhead">Nhật ký Transaction (WAL Log)</div>
              <div class="sim-log-box">${state.log.map(l => `<div>${esc(l)}</div>`).join('')}</div>
            </div>
          </div>
        `;
      }
      el.addEventListener('click', e => {
        const a = e.target.dataset.a;
        if (!a) return;
        if (a === 'begin') {
          state.draft = { ...state.committed }; state.step = 0; state.savepoint = null;
          state.log.push('▶ BEGIN TRANSACTION; (Mở vùng giao dịch cô lập)');
        } else if (a === 'step1') {
          state.draft.an -= 300000; state.step = 1;
          state.log.push('• UPDATE tai_khoan SET so_du = so_du - 300000 WHERE ten = "An"; (Tạm thời tổng lệch 1.2M!)');
        } else if (a === 'sp') {
          state.savepoint = { ...state.draft, step: state.step };
          state.log.push('★ SAVEPOINT sp1; (Đã lưu mốc sau khi trừ tiền An)');
        } else if (a === 'step2') {
          state.draft.binh += 300000; state.step = 2;
          state.log.push('• UPDATE tai_khoan SET so_du = so_du + 300000 WHERE ten = "Bình"; (Tổng bảo toàn 1.5M!)');
        } else if (a === 'rb-sp' && state.savepoint) {
          state.draft = { an: state.savepoint.an, binh: state.savepoint.binh }; state.step = state.savepoint.step;
          state.log.push('↩ ROLLBACK TO SAVEPOINT sp1; (Đã lùi về đúng mốc sp1, giao dịch vẫn đang mở)');
        } else if (a === 'err') {
          state.draft = null; state.savepoint = null; state.step = 0;
          state.log.push('⚡ Sự cố! ROLLBACK; → Hoàn tác toàn bộ, bảo toàn nguyên vẹn 1.500.000₫ (Atomicity)!');
        } else if (a === 'commit') {
          state.committed = { ...state.draft }; state.draft = null; state.savepoint = null; state.step = 0;
          state.log.push('✅ COMMIT; → Ghi bền vững (Durability) xuống CSDL!');
        } else if (a === 'reset') {
          state.committed = { an: 1000000, binh: 500000 }; state.draft = null; state.savepoint = null; state.step = 0;
          state.log = ['↺ Đã đặt lại số dư ban đầu (An: 1.000.000₫, Bình: 500.000₫).'];
        }
        render();
      });
      render();
    },

    // 13. Trigger Event & Audit Log Simulator
    'sim-trigger'(el) {
      const state = {
        products: [
          { ma_sp: 1, ten_sp: 'Chuột không dây M1', don_gia: 280000 },
          { ma_sp: 2, ten_sp: 'Bàn phím cơ K8', don_gia: 1250000 }
        ],
        logs: [],
        lastTrigger: 'Hãy bấm một thao tác INSERT / UPDATE / DELETE để xem Trigger tự động ghi nhật ký!'
      };
      function render() {
        el.innerHTML = `
          <div class="sim-controls-row">
            <button type="button" class="sim-btn sim-btn-primary" data-a="ins">+ INSERT sản phẩm mới</button>
            <button type="button" class="sim-btn" data-a="upd">✎ UPDATE tăng giá M1 (+50k)</button>
            <button type="button" class="sim-btn sim-btn-danger" data-a="del">🗑 DELETE sản phẩm cuối</button>
            <button type="button" class="sim-btn" data-a="reset">↺ Đặt lại</button>
          </div>
          <div class="sim-status-box is-ok">${esc(state.lastTrigger)}</div>
          <div class="sim-two-col">
            <div><div class="sim-subhead">Bảng chính: <code>san_pham</code></div>${renderTable(['ma_sp', 'ten_sp', 'don_gia'], state.products.map(p => [p.ma_sp, p.ten_sp, p.don_gia.toLocaleString('vi-VN') + '₫']))}</div>
            <div><div class="sim-subhead">Bảng tự động ghi bởi TRIGGER: <code>audit_log</code></div>${renderTable(['Sự kiện', 'OLD.don_gia', 'NEW.don_gia', 'Sản phẩm'], state.logs)}</div>
          </div>
        `;
      }
      el.addEventListener('click', e => {
        const a = e.target.dataset.a;
        if (!a) return;
        if (a === 'ins') {
          const id = state.products.reduce((m, p) => Math.max(m, p.ma_sp), 0) + 1;
          const p = { ma_sp: id, ten_sp: 'Phụ kiện mới #' + id, don_gia: 450000 };
          state.products.push(p);
          state.logs.unshift(['AFTER INSERT', null, '450.000₫', p.ten_sp]);
          state.lastTrigger = `⚡ Trigger AFTER INSERT kích hoạt! OLD không tồn tại, NEW.ma_sp=${id}, NEW.don_gia=450000 → Tự ghi audit_log.`;
        } else if (a === 'upd') {
          if (!state.products.length) return;
          const p = state.products[0];
          const oldG = p.don_gia;
          p.don_gia += 50000;
          state.logs.unshift(['AFTER UPDATE', oldG.toLocaleString('vi-VN') + '₫', p.don_gia.toLocaleString('vi-VN') + '₫', p.ten_sp]);
          state.lastTrigger = `⚡ Trigger AFTER UPDATE kích hoạt! OLD.don_gia=${oldG} → NEW.don_gia=${p.don_gia} → Tự ghi audit_log.`;
        } else if (a === 'del') {
          if (!state.products.length) return;
          const p = state.products.pop();
          state.logs.unshift(['AFTER DELETE', p.don_gia.toLocaleString('vi-VN') + '₫', null, p.ten_sp]);
          state.lastTrigger = `⚡ Trigger AFTER DELETE kích hoạt! OLD.ten_sp="${p.ten_sp}", NEW không tồn tại → Tự ghi audit_log.`;
        } else if (a === 'reset') {
          state.products = [
            { ma_sp: 1, ten_sp: 'Chuột không dây M1', don_gia: 280000 },
            { ma_sp: 2, ten_sp: 'Bàn phím cơ K8', don_gia: 1250000 }
          ];
          state.logs = [];
          state.lastTrigger = '↺ Đã đặt lại bảng sản phẩm và xóa nhật ký.';
        }
        render();
      });
      render();
    },

    // 14. SQL Security (String Concatenation vs Parameterized Query on isolated mock data)
    'sim-security'(el) {
      const mockUsers = [
        { id: 1, username: 'an_hs', role: 'Học sinh', lop: '10A1' },
        { id: 2, username: 'binh_hs', role: 'Học sinh', lop: '10A1' },
        { id: 3, username: 'gv_lan', role: 'Giáo viên', lop: 'Quản lý' }
      ];
      const state = { mode: 'safe', input: "' OR '1'='1" };
      function render() {
        const isSafe = state.mode === 'safe';
        const isInjectionPattern = /'\s*OR\s*'1'\s*=\s*'1|'\s*OR\s*1\s*=\s*1/i.test(state.input);
        let matched = [];
        let queryHtml = '';
        let verdict = '';
        if (isSafe) {
          matched = mockUsers.filter(u => u.username === state.input);
          queryHtml = `SELECT id, username, role, lop FROM tai_khoan_gia_lap WHERE username = <span class="sim-tok-param">?</span>\n-- Tham số bind an toàn: [ <span class="sim-tok-data">"${esc(state.input)}"</span> ]`;
          verdict = `✅ AN TOÀN (Parameterized Query): Toàn bộ chuỗi "${state.input}" được xử lý thuần túy như DỮ LIỆU VĂN BẢN, không thay đổi cấu trúc SQL → Trả về đúng ${matched.length} bản ghi khớp chính xác!`;
        } else {
          matched = isInjectionPattern ? mockUsers : mockUsers.filter(u => u.username === state.input);
          queryHtml = `SELECT id, username, role, lop FROM tai_khoan_gia_lap WHERE username = '<span class="sim-tok-danger">${esc(state.input)}</span>'`;
          verdict = isInjectionPattern
            ? `⚠️ LỖ HỔNG SQL INJECTION (Ghép chuỗi): Ký tự nháy đơn và mệnh đề OR đã bị diễn giải thành MÃ LỆNH SQL, làm lộ toàn bộ ${matched.length} tài khoản giả lập! Hãy chuyển ngay sang chế độ Tham số hóa!`
            : `ℹ️ Ghép chuỗi trả về ${matched.length} dòng với đầu vào bình thường — hãy thử nút mẫu chứa ký tự đặc biệt để thấy nguy cơ tiềm ẩn!`;
        }
        el.innerHTML = `
          <div class="sim-controls-row">
            <button type="button" class="sim-btn ${isSafe ? 'sim-btn-success' : ''}" data-m="safe">🛡 Chế độ Tham số hóa (An toàn)</button>
            <button type="button" class="sim-btn ${!isSafe ? 'sim-btn-danger' : ''}" data-m="unsafe">⚠ Chế độ Ghép chuỗi (Lỗ hổng)</button>
            <label>Đầu vào mô phỏng: <input class="sim-input" data-f="input" value="${esc(state.input)}"></label>
            <button type="button" class="sim-btn" data-preset="an_hs">Mẫu thường: an_hs</button>
            <button type="button" class="sim-btn" data-preset="' OR '1'='1">Mẫu kiểm thử ký tự đặc biệt</button>
          </div>
          <pre class="sim-sql-preview"><code>${queryHtml}</code></pre>
          <div class="sim-status-box ${isSafe ? 'is-ok' : (isInjectionPattern ? 'is-err' : 'is-warn')}">${esc(verdict)}</div>
          ${renderTable(['id', 'username (giả lập)', 'role', 'lop'], matched.map(u => [u.id, u.username, u.role, u.lop]))}
          <div class="sim-meta-bar"><em>Môi trường học tập phòng thủ 100% cô lập trên mảng dữ liệu giả lập — chỉ dùng để hiểu vì sao bắt buộc phải dùng Prepared Statement!</em></div>
        `;
      }
      el.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.m) { state.mode = b.dataset.m; render(); }
        if (b.dataset.preset) { state.input = b.dataset.preset; render(); }
      });
      el.addEventListener('input', e => {
        if (e.target.dataset.f === 'input') { state.input = e.target.value; render(); }
      });
      render();
    },

    // 15. Data Analytics & SVG Charts (Bar / Line / Pie / Summary Report)
    'sim-analytics'(el) {
      const datasets = {
        revenue: {
          title: 'Doanh thu theo tháng (triệu VNĐ)',
          unit: 'tr₫',
          sql: "SELECT STRFTIME('%Y-%m', ngay_dat) AS thang, ROUND(SUM(so_luong*don_gia_ban)/1e6, 2) AS doanh_thu_tr FROM don_hang JOIN chi_tiet_don USING(ma_don) WHERE trang_thai='Hoàn thành' GROUP BY thang;",
          items: [
            { label: '2026-01', value: 16.56, color: '#2563eb' },
            { label: '2026-02', value: 17.60, color: '#0d9488' },
            { label: '2026-03', value: 15.90, color: '#6366f1' },
            { label: '2026-04*', value: 21.40, color: '#f59e0b' }
          ]
        },
        grades: {
          title: 'Điểm trung bình theo lớp học',
          unit: 'đ',
          sql: 'SELECT ma_lop, ROUND(AVG(diem_tb), 2) AS tb_lop FROM hoc_sinh GROUP BY ma_lop ORDER BY ma_lop;',
          items: [
            { label: '10A1', value: 8.27, color: '#2563eb' },
            { label: '10A2', value: 7.77, color: '#0d9488' },
            { label: '11A1', value: 8.20, color: '#6366f1' },
            { label: '12A1', value: 8.60, color: '#10b981' }
          ]
        },
        category: {
          title: 'Doanh thu theo nhóm sản phẩm (triệu VNĐ)',
          unit: 'tr₫',
          sql: "SELECT nhom_sp, ROUND(SUM(so_luong*don_gia_ban)/1e6, 2) AS doanh_thu FROM san_pham JOIN chi_tiet_don USING(ma_sp) GROUP BY nhom_sp;",
          items: [
            { label: 'Máy tính', value: 31.0, color: '#2563eb' },
            { label: 'Màn hình', value: 15.6, color: '#0d9488' },
            { label: 'Âm thanh', value: 2.1, color: '#f59e0b' },
            { label: 'Phụ kiện', value: 1.36, color: '#8b5cf6' }
          ]
        }
      };
      const state = { ds: 'revenue', chart: 'bar' };

      function buildChart(d) {
        const items = d.items;
        const maxV = Math.max(...items.map(x => x.value), 1);
        const total = items.reduce((a, b) => a + b.value, 0);

        if (state.chart === 'bar') {
          const W = 560, H = 220, padL = 48, padB = 34, padT = 22;
          const bw = 64, gap = (W - padL - 20 - bw * items.length) / (items.length + 1);
          const bars = items.map((it, i) => {
            const x = padL + gap + i * (bw + gap);
            const h = Math.round((it.value / maxV) * (H - padB - padT));
            const y = H - padB - h;
            return `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="6" fill="${it.color}"/><text x="${x + bw / 2}" y="${y - 6}" text-anchor="middle" class="chart-val">${it.value}${d.unit}</text><text x="${x + bw / 2}" y="${H - 12}" text-anchor="middle" class="chart-lbl">${esc(it.label)}</text>`;
          }).join('');
          return `<svg viewBox="0 0 ${W} ${H}" class="sim-svg"><line x1="${padL}" y1="${H - padB}" x2="${W - 10}" y2="${H - padB}" stroke="#64748b"/><line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#64748b"/>${bars}</svg>`;
        }
        if (state.chart === 'line') {
          const W = 560, H = 220, padL = 52, padB = 34, padT = 24;
          const stepX = (W - padL - 40) / Math.max(1, items.length - 1);
          const pts = items.map((it, i) => ({
            x: padL + 20 + i * stepX,
            y: H - padB - Math.round((it.value / maxV) * (H - padB - padT)),
            ...it
          }));
          const poly = pts.map(p => `${p.x},${p.y}`).join(' ');
          const dots = pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="6" fill="${p.color}" stroke="#fff" stroke-width="2"/><text x="${p.x}" y="${p.y - 11}" text-anchor="middle" class="chart-val">${p.value}${d.unit}</text><text x="${p.x}" y="${H - 12}" text-anchor="middle" class="chart-lbl">${esc(p.label)}</text>`).join('');
          return `<svg viewBox="0 0 ${W} ${H}" class="sim-svg"><line x1="${padL}" y1="${H - padB}" x2="${W - 10}" y2="${H - padB}" stroke="#64748b"/><line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#64748b"/><polyline fill="none" stroke="#14b8a6" stroke-width="3" points="${poly}"/>${dots}</svg>`;
        }
        if (state.chart === 'pie') {
          let acc = 0;
          const cx = 140, cy = 110, r = 82;
          const slices = items.map(it => {
            const frac = it.value / total;
            const a0 = acc * Math.PI * 2 - Math.PI / 2;
            acc += frac;
            const a1 = acc * Math.PI * 2 - Math.PI / 2;
            const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const large = frac > 0.5 ? 1 : 0;
            return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${it.color}" stroke="#0f172a" stroke-width="1.5"/>`;
          }).join('');
          const legend = items.map((it, i) => `<rect x="275" y="${36 + i * 36}" width="14" height="14" rx="3" fill="${it.color}"/><text x="298" y="${48 + i * 36}" class="chart-lbl">${esc(it.label)}: ${it.value}${d.unit} (${(100 * it.value / total).toFixed(1)}%)</text>`).join('');
          return `<svg viewBox="0 0 560 220" class="sim-svg">${slices}${legend}</svg>`;
        }
        // Summary report table
        const avg = (total / items.length).toFixed(2);
        const top = [...items].sort((a, b) => b.value - a.value)[0];
        return `
          <div class="sim-status-box is-ok"><strong>Báo cáo tổng hợp:</strong> Tổng = ${total.toFixed(2)}${d.unit} • Trung bình = ${avg}${d.unit} • Dẫn đầu: <strong>${esc(top.label)}</strong> (${top.value}${d.unit})</div>
          ${renderTable(['Nhãn phân tích', 'Giá trị', 'Tỷ trọng (%)'], items.map(it => [it.label, it.value + d.unit, (100 * it.value / total).toFixed(1) + '%']))}
        `;
      }

      function render() {
        const d = datasets[state.ds];
        el.innerHTML = `
          <div class="sim-controls-row">
            <label>Bộ dữ liệu:
              <select class="sim-select" data-f="ds">
                <option value="revenue" ${state.ds === 'revenue' ? 'selected' : ''}>Doanh thu theo tháng</option>
                <option value="grades" ${state.ds === 'grades' ? 'selected' : ''}>Điểm TB theo lớp</option>
                <option value="category" ${state.ds === 'category' ? 'selected' : ''}>Thị phần nhóm sản phẩm</option>
              </select>
            </label>
            ${[['bar', '📊 Biểu đồ Cột'], ['line', '📈 Biểu đồ Đường'], ['pie', '🥧 Biểu đồ Tròn'], ['report', '📋 Báo cáo Tổng hợp']].map(([k, lbl]) =>
              `<button type="button" class="sim-btn ${state.chart === k ? 'sim-btn-primary' : ''}" data-c="${k}">${lbl}</button>`
            ).join('')}
          </div>
          <pre class="sim-sql-preview"><code>${esc(d.sql)}</code></pre>
          <div class="sim-chart-stage">${buildChart(d)}</div>
        `;
      }
      el.addEventListener('change', e => { if (e.target.dataset.f === 'ds') { state.ds = e.target.value; render(); } });
      el.addEventListener('click', e => { const b = e.target.closest('button[data-c]'); if (b) { state.chart = b.dataset.c; render(); } });
      render();
    }
  };

  function mountSqlInlineSim(simId, containerEl) {
    if (!containerEl) return false;
    const fn = SIMS[simId] || SIMS['sim-select'];
    const meta = SIM_META[simId] || SIM_META['sim-select'];
    containerEl.innerHTML = `
      <div class="sql-sim-shell">
        <div class="sql-sim-header">
          <span class="sql-sim-badge">Mô phỏng #${meta.num}/15</span>
          <strong>${esc(meta.title)}</strong>
        </div>
        <div class="sql-sim-body"></div>
      </div>
    `;
    const body = containerEl.querySelector('.sql-sim-body');
    fn(body);
    return true;
  }

  global.SQL_SIM_META = SIM_META;
  global.mountSqlInlineSim = mountSqlInlineSim;
})(typeof window !== 'undefined' ? window : globalThis);
