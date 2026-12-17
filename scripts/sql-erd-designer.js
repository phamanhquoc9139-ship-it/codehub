/* CodeHub SQL Lab - Interactive Online ERD Designer
 * Features: Drag-and-drop tables, column constraints (PK/FK/NOT NULL/UNIQUE/DEFAULT),
 * relationship connectors (1-1, 1-n, n-n bridge generator), Zoom/Pan, Design Linter,
 * Multi-Dialect CREATE TABLE generator (SQLite / MySQL / PostgreSQL), SVG/PNG export, JSON Save/Open.
 */
(function (global) {
  'use strict';

  function esc(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function sanitizeIdent(s, fb) {
    const out = String(s || '').replace(/[^a-zA-Z0-9_]/g, '_').replace(/^_+/, '');
    return out && !/^[0-9]/.test(out) ? out : (fb || 'obj');
  }

  function mapSqlType(type, dialect) {
    const t = String(type || 'TEXT').toUpperCase();
    if (dialect === 'mysql') {
      if (t === 'INTEGER' || t === 'INT') return 'INT';
      if (t === 'TEXT') return 'VARCHAR(150)';
      if (t === 'REAL') return 'DOUBLE';
      if (t === 'DECIMAL') return 'DECIMAL(12,2)';
      if (t === 'DATE') return 'DATE';
      if (t === 'BOOLEAN') return 'TINYINT(1)';
      return 'VARCHAR(150)';
    }
    if (dialect === 'postgres') {
      if (t === 'INTEGER' || t === 'INT') return 'INTEGER';
      if (t === 'TEXT') return 'VARCHAR(150)';
      if (t === 'REAL') return 'DOUBLE PRECISION';
      if (t === 'DECIMAL') return 'NUMERIC(12,2)';
      if (t === 'DATE') return 'DATE';
      if (t === 'BOOLEAN') return 'BOOLEAN';
      return 'TEXT';
    }
    // sqlite
    if (t === 'INTEGER' || t === 'INT' || t === 'BOOLEAN') return 'INTEGER';
    if (t === 'REAL' || t === 'DECIMAL') return 'REAL';
    return 'TEXT';
  }

  function lintSchema(model) {
    const issues = [];
    const tables = model.tables || [];
    if (!tables.length) {
      issues.push({ level: 'error', msg: 'Sơ đồ chưa có bảng nào. Hãy bấm "+ Thêm bảng".' });
      return issues;
    }
    const nameSet = new Set();
    const tableMap = new Map();
    tables.forEach(t => {
      if (nameSet.has(t.name)) issues.push({ level: 'error', msg: `Trùng tên bảng "${t.name}".` });
      nameSet.add(t.name);
      tableMap.set(t.name, t);
    });

    tables.forEach(t => {
      if (!t.columns || !t.columns.length) {
        issues.push({ level: 'error', msg: `Bảng "${t.name}" chưa có cột nào.` });
        return;
      }
      const pks = t.columns.filter(c => c.pk);
      if (!pks.length) {
        issues.push({ level: 'warn', msg: `Bảng "${t.name}" chưa có Khóa chính (PRIMARY KEY) — nên chỉ định ít nhất 1 cột PK để đạt chuẩn 1NF.` });
      }
      const colNames = new Set();
      t.columns.forEach(c => {
        if (colNames.has(c.name)) issues.push({ level: 'error', msg: `Bảng "${t.name}" có cột bị trùng tên "${c.name}".` });
        colNames.add(c.name);
        if (c.fkTable) {
          const target = tableMap.get(c.fkTable);
          if (!target) {
            issues.push({ level: 'error', msg: `Khóa ngoại "${t.name}.${c.name}" trỏ tới bảng không tồn tại "${c.fkTable}".` });
          } else {
            const targetCol = target.columns.find(tc => tc.name === c.fkCol);
            if (!targetCol) {
              issues.push({ level: 'error', msg: `Khóa ngoại "${t.name}.${c.name}" trỏ tới cột không tồn tại "${c.fkTable}.${c.fkCol}".` });
            } else {
              if (!targetCol.pk && !targetCol.unique) {
                issues.push({ level: 'warn', msg: `Khóa ngoại "${t.name}.${c.name}" đang trỏ tới "${c.fkTable}.${c.fkCol}" chưa phải PK hoặc UNIQUE.` });
              }
              if (targetCol.type !== c.type) {
                issues.push({ level: 'warn', msg: `Lệch kiểu dữ liệu giữa "${t.name}.${c.name}" (${c.type}) và "${c.fkTable}.${c.fkCol}" (${targetCol.type}).` });
              }
            }
          }
        }
      });
    });

    if (!issues.length) {
      issues.push({ level: 'ok', msg: `Thiết kế sạch! Đã kiểm tra ${tables.length} bảng — hợp lệ Khóa chính, Khóa ngoại và kiểu dữ liệu.` });
    }
    return issues;
  }

  function generateSql(model, dialect) {
    dialect = dialect || 'sqlite';
    const tables = [...(model.tables || [])];
    // Topological sort so parent tables are created before child tables with FKs
    const ordered = [];
    const placed = new Set();
    for (let pass = 0; pass <= tables.length; pass++) {
      tables.forEach(t => {
        if (placed.has(t.name)) return;
        const deps = (t.columns || [])
          .filter(c => c.fkTable && c.fkTable !== t.name)
          .map(c => c.fkTable);
        if (deps.every(d => placed.has(d)) || pass === tables.length) {
          ordered.push(t);
          placed.add(t.name);
        }
      });
    }

    const headerNotes = {
      sqlite: '-- Sinh tự động từ ERD Designer (CodeHub SQL Lab) | Hệ quản trị: SQLite 3.45.2\nPRAGMA foreign_keys = ON;\n',
      mysql: '-- Sinh tự động từ ERD Designer (CodeHub SQL Lab) | Hệ quản trị: MySQL 8.0+ (InnoDB, utf8mb4)\n-- Lưu ý: Chạy trong MySQL/HeidiSQL sau lệnh USE ten_csdl;\n',
      postgres: '-- Sinh tự động từ ERD Designer (CodeHub SQL Lab) | Hệ quản trị: PostgreSQL 15+\n-- Sử dụng chuẩn ANSI GENERATED BY DEFAULT AS IDENTITY cho khóa tự tăng.\n'
    };

    const blocks = [headerNotes[dialect] || headerNotes.sqlite];

    ordered.forEach(t => {
      const tName = sanitizeIdent(t.name, 'bang');
      const cols = t.columns || [];
      const pks = cols.filter(c => c.pk);
      const singlePk = pks.length === 1 ? pks[0] : null;
      const lines = [];
      const fks = [];

      cols.forEach(c => {
        const cName = sanitizeIdent(c.name, 'cot');
        const sqlType = mapSqlType(c.type, dialect);
        let def = `  ${cName} ${sqlType}`;

        if (singlePk && singlePk === c) {
          if (c.type === 'INTEGER' && c.autoInc !== false) {
            if (dialect === 'sqlite') def += ' PRIMARY KEY AUTOINCREMENT';
            else if (dialect === 'mysql') def += ' AUTO_INCREMENT PRIMARY KEY';
            else if (dialect === 'postgres') def += ' GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY';
          } else {
            def += ' PRIMARY KEY';
          }
        } else {
          if (c.notNull) def += ' NOT NULL';
          if (c.unique || c.relType === '1-1') def += ' UNIQUE';
        }
        if (c.defaultVal !== undefined && c.defaultVal !== null && String(c.defaultVal).trim() !== '') {
          const dv = String(c.defaultVal).trim();
          const isNum = /^-?\d+(\.\d+)?$/.test(dv);
          def += ' DEFAULT ' + (isNum || /^'.*'$/.test(dv) ? dv : `'${dv.replace(/'/g, "''")}'`);
        }
        lines.push(def);

        if (c.fkTable && c.fkCol) {
          fks.push(`  FOREIGN KEY (${cName}) REFERENCES ${sanitizeIdent(c.fkTable, 'cha')}(${sanitizeIdent(c.fkCol, 'id')})`);
        }
      });

      if (pks.length > 1) {
        lines.push(`  PRIMARY KEY (${pks.map(p => sanitizeIdent(p.name, 'id')).join(', ')})`);
      }

      const body = lines.concat(fks).join(',\n');
      const tail = dialect === 'mysql' ? ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;' : ');';
      blocks.push(`CREATE TABLE IF NOT EXISTS ${tName} (\n${body}\n${tail}`);
    });

    return blocks.join('\n\n');
  }

  function buildErdSvgString(model) {
    const tables = model.tables || [];
    const W = 1100, H = 640;
    const cardW = 220;
    const rowH = 24;
    const headH = 34;

    const posMap = new Map();
    tables.forEach(t => {
      const h = headH + Math.max(1, t.columns.length) * rowH + 10;
      posMap.set(t.name, { x: t.x, y: t.y, w: cardW, h, t });
    });

    let paths = '';
    tables.forEach(t => {
      const src = posMap.get(t.name);
      t.columns.forEach((c, idx) => {
        if (!c.fkTable || !posMap.has(c.fkTable)) return;
        const dst = posMap.get(c.fkTable);
        const y1 = src.y + headH + idx * rowH + 14;
        const y2 = dst.y + headH + 14;
        const srcRight = src.x + src.w < dst.x;
        const x1 = srcRight ? src.x + src.w : src.x;
        const x2 = srcRight ? dst.x : dst.x + dst.w;
        const mx = (x1 + x2) / 2;
        const label = c.relType === '1-1' ? '1 : 1' : 'n : 1';
        paths += `<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="#14b8a6" stroke-width="2.2" marker-end="url(#erdArrow)"/>`;
        paths += `<rect x="${mx - 22}" y="${(y1 + y2) / 2 - 11}" width="44" height="20" rx="5" fill="#0f172a" stroke="#14b8a6" stroke-width="1"/>`;
        paths += `<text x="${mx}" y="${(y1 + y2) / 2 + 3}" text-anchor="middle" fill="#5eead4" font-size="11" font-family="JetBrains Mono, monospace">${label}</text>`;
      });
    });

    let rects = '';
    tables.forEach(t => {
      const b = posMap.get(t.name);
      rects += `<g transform="translate(${b.x},${b.y})">`;
      rects += `<rect width="${b.w}" height="${b.h}" rx="10" fill="#1e293b" stroke="#3b82f6" stroke-width="1.8"/>`;
      rects += `<path d="M 0 10 Q 0 0 10 0 L ${b.w - 10} 0 Q ${b.w} 0 ${b.w} 10 L ${b.w} ${headH} L 0 ${headH} Z" fill="#1d4ed8"/>`;
      rects += `<text x="12" y="22" fill="#ffffff" font-size="13" font-weight="700" font-family="Be Vietnam Pro, sans-serif">${esc(t.name)}</text>`;
      t.columns.forEach((c, idx) => {
        const cy = headH + idx * rowH + 18;
        const badge = (c.pk ? 'PK ' : '') + (c.fkTable ? 'FK ' : '');
        rects += `<text x="10" y="${cy}" fill="${c.pk ? '#fbbf24' : c.fkTable ? '#5eead4' : '#e2e8f0'}" font-size="11.5" font-family="JetBrains Mono, monospace">${esc(badge + c.name)}</text>`;
        rects += `<text x="${b.w - 10}" y="${cy}" text-anchor="end" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono, monospace">${esc(c.type)}</text>`;
      });
      rects += '</g>';
    });

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="background:#0b1220">
      <defs><marker id="erdArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#14b8a6"/></marker></defs>
      ${paths}
      ${rects}
    </svg>`;
  }

  function defaultModel() {
    return {
      dialect: 'sqlite',
      tables: [
        {
          id: 't1', name: 'khach_hang', x: 40, y: 40,
          columns: [
            { name: 'ma_kh', type: 'INTEGER', pk: true, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' },
            { name: 'ho_ten', type: 'TEXT', pk: false, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' },
            { name: 'email', type: 'TEXT', pk: false, notNull: false, unique: true, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' }
          ]
        },
        {
          id: 't2', name: 'don_hang', x: 360, y: 40,
          columns: [
            { name: 'ma_don', type: 'INTEGER', pk: true, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' },
            { name: 'ma_kh', type: 'INTEGER', pk: false, notNull: true, unique: false, defaultVal: '', fkTable: 'khach_hang', fkCol: 'ma_kh', relType: '1-n' },
            { name: 'ngay_dat', type: 'DATE', pk: false, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' },
            { name: 'trang_thai', type: 'TEXT', pk: false, notNull: true, unique: false, defaultVal: 'Mới tạo', fkTable: '', fkCol: '', relType: '1-n' }
          ]
        },
        {
          id: 't3', name: 'san_pham', x: 40, y: 260,
          columns: [
            { name: 'ma_sp', type: 'INTEGER', pk: true, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' },
            { name: 'ten_sp', type: 'TEXT', pk: false, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' },
            { name: 'don_gia', type: 'DECIMAL', pk: false, notNull: true, unique: false, defaultVal: '0', fkTable: '', fkCol: '', relType: '1-n' }
          ]
        },
        {
          id: 't4', name: 'chi_tiet_don', x: 360, y: 260,
          columns: [
            { name: 'ma_don', type: 'INTEGER', pk: true, notNull: true, unique: false, defaultVal: '', fkTable: 'don_hang', fkCol: 'ma_don', relType: '1-n' },
            { name: 'ma_sp', type: 'INTEGER', pk: true, notNull: true, unique: false, defaultVal: '', fkTable: 'san_pham', fkCol: 'ma_sp', relType: '1-n' },
            { name: 'so_luong', type: 'INTEGER', pk: false, notNull: true, unique: false, defaultVal: '1', fkTable: '', fkCol: '', relType: '1-n' }
          ]
        }
      ]
    };
  }

  class CodeHubErdDesigner {
    constructor(containerEl, opts) {
      this.el = containerEl;
      this.opts = opts || {};
      this.model = defaultModel();
      this.selectedTableId = this.model.tables[0].id;
      this.zoom = 1;
      this.dragState = null;
      this.render();
    }

    loadFromSampleDb(dbObj) {
      if (!dbObj || !dbObj.erd || !dbObj.erd.length) return;
      const colsPerRow = 2;
      this.model.tables = dbObj.erd.map((t, i) => ({
        id: 'tb_' + i,
        name: t.name,
        x: 35 + (i % colsPerRow) * 320,
        y: 35 + Math.floor(i / colsPerRow) * 210,
        columns: (t.cols || []).map(c => {
          const isPk = /PK/.test(c);
          const fkMatch = c.match(/FK\s*→\s*([a-zA-Z0-9_]+)\.([a-zA-Z0-9_]+)/);
          const colName = c.split(/\s+/)[0];
          return {
            name: colName,
            type: /id|ma_|so_|sl|nam|tuoi|luong|gia|ton|khoi|suc/.test(colName) ? 'INTEGER' : (/diem|phi/.test(colName) ? 'REAL' : 'TEXT'),
            pk: isPk,
            notNull: isPk,
            unique: false,
            defaultVal: '',
            fkTable: fkMatch ? fkMatch[1] : '',
            fkCol: fkMatch ? fkMatch[2] : '',
            relType: '1-n'
          };
        })
      }));
      this.selectedTableId = this.model.tables[0] ? this.model.tables[0].id : null;
      this.render();
    }

    exportSvg() {
      const svg = buildErdSvgString(this.model);
      if (global.CodeHubSqlUtils) {
        global.CodeHubSqlUtils.downloadFile('codehub-erd.svg', svg, 'image/svg+xml;charset=utf-8');
      }
      return svg;
    }

    exportPng() {
      const svg = buildErdSvgString(this.model);
      const img = new Image();
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 1100;
        canvas.height = 640;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#0b1220';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        canvas.toBlob(pngBlob => {
          if (pngBlob && global.CodeHubSqlUtils) {
            global.CodeHubSqlUtils.downloadFile('codehub-erd.png', pngBlob, 'image/png');
          }
        }, 'image/png');
      };
      img.src = url;
    }

    exportJson() {
      const text = JSON.stringify(this.model, null, 2);
      if (global.CodeHubSqlUtils) {
        global.CodeHubSqlUtils.downloadFile('codehub-erd.json', text, 'application/json;charset=utf-8');
      }
      return text;
    }

    importJsonText(text) {
      const parsed = JSON.parse(text);
      if (!parsed || !Array.isArray(parsed.tables)) throw new Error('Tệp JSON ERD không hợp lệ.');
      this.model = parsed;
      this.selectedTableId = parsed.tables[0] ? parsed.tables[0].id : null;
      this.render();
    }

    render() {
      const selected = this.model.tables.find(t => t.id === this.selectedTableId) || this.model.tables[0] || null;
      const issues = lintSchema(this.model);
      const sqlOut = generateSql(this.model, this.model.dialect);

      this.el.innerHTML = `
        <div class="erd-toolbar">
          <button type="button" class="erd-btn erd-btn-primary" data-a="add-table">+ Thêm bảng</button>
          <button type="button" class="erd-btn" data-a="zoom-in">🔍+</button>
          <button type="button" class="erd-btn" data-a="zoom-out">🔍−</button>
          <button type="button" class="erd-btn" data-a="zoom-reset">${Math.round(this.zoom * 100)}%</button>
          <select class="erd-select" data-a="dialect" title="Chọn hệ quản trị sinh mã SQL">
            <option value="sqlite" ${this.model.dialect === 'sqlite' ? 'selected' : ''}>Sinh SQL: SQLite</option>
            <option value="mysql" ${this.model.dialect === 'mysql' ? 'selected' : ''}>Sinh SQL: MySQL</option>
            <option value="postgres" ${this.model.dialect === 'postgres' ? 'selected' : ''}>Sinh SQL: PostgreSQL</option>
          </select>
          <button type="button" class="erd-btn erd-btn-teal" data-a="apply-lab">▶ Nạp vào SQL Lab</button>
          <button type="button" class="erd-btn" data-a="exp-svg">⬇ SVG</button>
          <button type="button" class="erd-btn" data-a="exp-png">⬇ PNG</button>
          <button type="button" class="erd-btn" data-a="exp-json">💾 Lưu JSON</button>
          <label class="erd-btn" style="cursor:pointer;">📂 Mở JSON<input type="file" accept=".json" data-a="imp-json" style="display:none;"></label>
        </div>

        <div class="erd-stage-wrap">
          <div class="erd-canvas" style="transform:scale(${this.zoom});transform-origin:0 0;">
            <svg class="erd-lines-svg" width="1200" height="720"></svg>
            ${this.model.tables.map(t => `
              <div class="erd-card ${selected && selected.id === t.id ? 'is-selected' : ''}" data-tid="${esc(t.id)}" style="left:${t.x}px;top:${t.y}px;">
                <div class="erd-card-head" data-drag="${esc(t.id)}">
                  <span>📋 ${esc(t.name)}</span>
                  <button type="button" class="erd-del-btn" data-del-t="${esc(t.id)}" title="Xóa bảng">✕</button>
                </div>
                <div class="erd-card-body">
                  ${t.columns.map(c => `
                    <div class="erd-card-row">
                      <span>${c.pk ? '🔑' : ''}${c.fkTable ? '🔗' : ''} <strong>${esc(c.name)}</strong>${c.notNull ? '<em class="erd-nn">*</em>' : ''}</span>
                      <span class="erd-type">${esc(c.type)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="erd-inspector">
          ${selected ? `
            <div class="erd-insp-head">
              <label>Tên bảng đang chọn: <input class="erd-input" data-e="tname" value="${esc(selected.name)}"></label>
              <button type="button" class="erd-btn erd-btn-primary" data-a="add-col">+ Thêm cột</button>
            </div>
            <div class="sql-sim-table-wrap">
              <table class="sql-sim-table">
                <thead><tr><th>Cột</th><th>Kiểu</th><th>PK</th><th>NN</th><th>UQ</th><th>Default</th><th>Khóa ngoại (FK → Bảng.Cột)</th><th>Quan hệ</th><th></th></tr></thead>
                <tbody>
                  ${selected.columns.map((c, i) => `
                    <tr>
                      <td><input class="sim-input-sm" data-ci="${i}" data-cf="name" value="${esc(c.name)}"></td>
                      <td>
                        <select class="sim-select-sm" data-ci="${i}" data-cf="type">
                          ${['INTEGER', 'TEXT', 'REAL', 'DECIMAL', 'DATE', 'BOOLEAN'].map(tp => `<option value="${tp}" ${c.type === tp ? 'selected' : ''}>${tp}</option>`).join('')}
                        </select>
                      </td>
                      <td><input type="checkbox" data-ci="${i}" data-cf="pk" ${c.pk ? 'checked' : ''}></td>
                      <td><input type="checkbox" data-ci="${i}" data-cf="notNull" ${c.notNull ? 'checked' : ''}></td>
                      <td><input type="checkbox" data-ci="${i}" data-cf="unique" ${c.unique ? 'checked' : ''}></td>
                      <td><input class="sim-input-sm" style="width:72px" data-ci="${i}" data-cf="defaultVal" value="${esc(c.defaultVal || '')}"></td>
                      <td>
                        <select class="sim-select-sm" data-ci="${i}" data-cf="fkTarget">
                          <option value="">(Không FK)</option>
                          ${this.model.tables.filter(ot => ot.id !== selected.id).flatMap(ot =>
                            ot.columns.map(oc => {
                              const v = `${ot.name}.${oc.name}`;
                              const sel = c.fkTable === ot.name && c.fkCol === oc.name ? 'selected' : '';
                              return `<option value="${esc(v)}" ${sel}>${esc(v)}</option>`;
                            })
                          ).join('')}
                        </select>
                      </td>
                      <td>
                        <select class="sim-select-sm" data-ci="${i}" data-cf="relType">
                          <option value="1-n" ${c.relType !== '1-1' ? 'selected' : ''}>1–n</option>
                          <option value="1-1" ${c.relType === '1-1' ? 'selected' : ''}>1–1</option>
                        </select>
                      </td>
                      <td><button type="button" class="sim-btn-icon" data-del-c="${i}">✕</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : '<div class="sim-meta-bar">Chọn một bảng trên sơ đồ để chỉnh sửa các cột.</div>'}

          <div class="erd-lint-box">
            <strong>Kiểm tra lỗi thiết kế (Linter):</strong>
            ${issues.map(it => `<div class="erd-lint-item is-${it.level}">${it.level === 'error' ? '❌' : it.level === 'warn' ? '⚠️' : '✅'} ${esc(it.msg)}</div>`).join('')}
          </div>

          <div class="erd-sql-box">
            <div class="sim-subhead">Mã SQL CREATE TABLE tự sinh (${this.model.dialect.toUpperCase()}):</div>
            <pre class="sim-sql-preview"><code>${esc(sqlOut)}</code></pre>
          </div>
        </div>
      `;

      this._drawLines();
      this._bindEvents();
    }

    _drawLines() {
      const svg = this.el.querySelector('.erd-lines-svg');
      if (!svg) return;
      const cardW = 210, headH = 34, rowH = 26;
      const byName = new Map(this.model.tables.map(t => [t.name, t]));
      let content = '<defs><marker id="erdLiveArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#14b8a6"/></marker></defs>';

      this.model.tables.forEach(t => {
        t.columns.forEach((c, idx) => {
          if (!c.fkTable || !byName.has(c.fkTable)) return;
          const dst = byName.get(c.fkTable);
          const y1 = t.y + headH + idx * rowH + 13;
          const y2 = dst.y + headH + 14;
          const toRight = t.x + cardW < dst.x;
          const x1 = toRight ? t.x + cardW : t.x;
          const x2 = toRight ? dst.x : dst.x + cardW;
          const mx = (x1 + x2) / 2;
          content += `<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="#14b8a6" stroke-width="2.2" marker-end="url(#erdLiveArr)"/>`;
          content += `<rect x="${mx - 19}" y="${(y1 + y2) / 2 - 10}" width="38" height="18" rx="4" fill="#0f172a" stroke="#14b8a6" stroke-width="1"/>`;
          content += `<text x="${mx}" y="${(y1 + y2) / 2 + 3}" text-anchor="middle" fill="#5eead4" font-size="10" font-family="JetBrains Mono, monospace">${c.relType === '1-1' ? '1:1' : 'n:1'}</text>`;
        });
      });
      svg.innerHTML = content;
    }

    _bindEvents() {
      if (this._bound) return;
      this._bound = true;

      this.el.addEventListener('click', e => {
        const card = e.target.closest('.erd-card');
        const delT = e.target.closest('[data-del-t]');
        const delC = e.target.closest('[data-del-c]');
        const btn = e.target.closest('[data-a]');

        if (delT) {
          e.stopPropagation();
          const tid = delT.dataset.delT;
          this.model.tables = this.model.tables.filter(t => t.id !== tid);
          if (this.selectedTableId === tid) this.selectedTableId = this.model.tables[0] ? this.model.tables[0].id : null;
          this.render();
          return;
        }
        if (delC) {
          const sel = this.model.tables.find(t => t.id === this.selectedTableId);
          if (sel && sel.columns.length > 1) {
            sel.columns.splice(Number(delC.dataset.delC), 1);
            this.render();
          }
          return;
        }
        if (btn) {
          const a = btn.dataset.a;
          if (a === 'add-table') {
            const n = this.model.tables.length + 1;
            const id = 't_' + Date.now();
            this.model.tables.push({
              id, name: 'bang_moi_' + n,
              x: 60 + ((n * 45) % 420), y: 60 + ((n * 35) % 240),
              columns: [
                { name: 'id', type: 'INTEGER', pk: true, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' },
                { name: 'ten', type: 'TEXT', pk: false, notNull: true, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' }
              ]
            });
            this.selectedTableId = id;
            this.render();
          } else if (a === 'add-col') {
            const sel = this.model.tables.find(t => t.id === this.selectedTableId);
            if (sel) {
              sel.columns.push({ name: 'cot_' + (sel.columns.length + 1), type: 'TEXT', pk: false, notNull: false, unique: false, defaultVal: '', fkTable: '', fkCol: '', relType: '1-n' });
              this.render();
            }
          } else if (a === 'zoom-in') { this.zoom = Math.min(1.5, +(this.zoom + 0.1).toFixed(2)); this.render(); }
          else if (a === 'zoom-out') { this.zoom = Math.max(0.6, +(this.zoom - 0.1).toFixed(2)); this.render(); }
          else if (a === 'zoom-reset') { this.zoom = 1; this.render(); }
          else if (a === 'exp-svg') { this.exportSvg(); }
          else if (a === 'exp-png') { this.exportPng(); }
          else if (a === 'exp-json') { this.exportJson(); }
          else if (a === 'apply-lab') {
            const sql = generateSql(this.model, 'sqlite');
            if (this.opts.onApplySql) this.opts.onApplySql(sql, this.model.dialect);
          }
          return;
        }
        if (card && card.dataset.tid && card.dataset.tid !== this.selectedTableId) {
          this.selectedTableId = card.dataset.tid;
          this.render();
        }
      });

      this.el.addEventListener('change', e => {
        const t = e.target;
        if (t.dataset.a === 'dialect') {
          this.model.dialect = t.value;
          this.render();
          return;
        }
        if (t.dataset.a === 'imp-json' && t.files && t.files[0]) {
          const reader = new FileReader();
          reader.onload = () => {
            try { this.importJsonText(reader.result); }
            catch (err) { alert('Lỗi mở tệp JSON ERD: ' + err.message); }
          };
          reader.readAsText(t.files[0]);
          return;
        }
        const sel = this.model.tables.find(tb => tb.id === this.selectedTableId);
        if (!sel) return;
        if (t.dataset.e === 'tname') {
          const oldName = sel.name;
          const newName = sanitizeIdent(t.value, 'bang');
          sel.name = newName;
          // Update FKs pointing to renamed table
          this.model.tables.forEach(tb => tb.columns.forEach(c => { if (c.fkTable === oldName) c.fkTable = newName; }));
          this.render();
          return;
        }
        if (t.dataset.ci !== undefined) {
          const col = sel.columns[Number(t.dataset.ci)];
          const f = t.dataset.cf;
          if (f === 'pk' || f === 'notNull' || f === 'unique') col[f] = t.checked;
          else if (f === 'fkTarget') {
            if (!t.value) { col.fkTable = ''; col.fkCol = ''; }
            else { const [ft, fc] = t.value.split('.'); col.fkTable = ft; col.fkCol = fc; }
          } else if (f === 'name') {
            col.name = sanitizeIdent(t.value, 'cot');
          } else {
            col[f] = t.value;
          }
          this.render();
        }
      });

      // Drag-and-drop table cards smoothly
      this.el.addEventListener('pointerdown', e => {
        const handle = e.target.closest('[data-drag]');
        if (!handle || e.target.closest('[data-del-t]')) return;
        const tid = handle.dataset.drag;
        const tbl = this.model.tables.find(tb => tb.id === tid);
        if (!tbl) return;
        this.selectedTableId = tid;
        this.dragState = { tid, startX: e.clientX, startY: e.clientY, origX: tbl.x, origY: tbl.y };
        handle.setPointerCapture && handle.setPointerCapture(e.pointerId);
      });
      this.el.addEventListener('pointermove', e => {
        if (!this.dragState) return;
        const tbl = this.model.tables.find(tb => tb.id === this.dragState.tid);
        if (!tbl) return;
        tbl.x = Math.max(8, Math.round(this.dragState.origX + (e.clientX - this.dragState.startX) / this.zoom));
        tbl.y = Math.max(8, Math.round(this.dragState.origY + (e.clientY - this.dragState.startY) / this.zoom));
        const cardEl = this.el.querySelector(`.erd-card[data-tid="${tbl.id}"]`);
        if (cardEl) { cardEl.style.left = tbl.x + 'px'; cardEl.style.top = tbl.y + 'px'; }
        this._drawLines();
      });
      const endDrag = () => { this.dragState = null; };
      this.el.addEventListener('pointerup', endDrag);
      this.el.addEventListener('pointercancel', endDrag);
    }
  }

  global.CodeHubErdUtils = { lintSchema, generateSql, buildErdSvgString, defaultModel };
  global.CodeHubErdDesigner = CodeHubErdDesigner;
})(typeof window !== 'undefined' ? window : globalThis);
