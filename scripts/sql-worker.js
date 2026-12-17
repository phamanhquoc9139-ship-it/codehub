/* CodeHub SQL Lab - Isolated SQLite WASM Web Worker
 * Runs 100% locally inside browser Web Worker using vendored sql.js (SQLite 3.45.2, MIT).
 * ZERO network calls to CodeHub backend or Supabase. ZERO AI APIs.
 */
'use strict';

let SQL = null;
let db = null;
const MAX_ROWS_PER_RESULT = 5000;
const MAX_DB_BYTES = 10 * 1024 * 1024; // 10 MB safety cap

function translateSqlError(raw) {
  const msg = String(raw || 'Lỗi thực thi SQL không xác định');
  let m;
  if ((m = msg.match(/no such table:\s*([^\s]+)/i))) {
    return `Không tìm thấy bảng "${m[1]}". Hãy kiểm tra lại chính tả tên bảng hoặc chọn đúng CSDL mẫu ở cột bên trái. (${msg})`;
  }
  if ((m = msg.match(/no such column:\s*([^\s]+)/i))) {
    return `Không tìm thấy cột "${m[1]}". Kiểm tra lại tên cột trong sơ đồ bảng bên trái; lưu ý chuỗi văn bản phải đặt trong dấu nháy đơn '...'. (${msg})`;
  }
  if ((m = msg.match(/ambiguous column name:\s*([^\s]+)/i))) {
    return `Tên cột "${m[1]}" bị trùng ở nhiều bảng trong phép JOIN. Hãy ghi rõ tiền tố bí danh bảng (ví dụ: hs.${m[1]}). (${msg})`;
  }
  if (/UNIQUE constraint failed/i.test(msg)) {
    return `Vi phạm ràng buộc DUY NHẤT (UNIQUE / PRIMARY KEY): Giá trị khóa bạn vừa chèn/sửa đã tồn tại trong bảng. (${msg})`;
  }
  if (/FOREIGN KEY constraint failed/i.test(msg)) {
    return `Vi phạm ràng buộc KHÓA NGOẠI (FOREIGN KEY): Giá trị tham chiếu không tồn tại ở bảng cha, hoặc bản ghi đang được bảng con tham chiếu nên không thể xóa. (${msg})`;
  }
  if (/NOT NULL constraint failed/i.test(msg)) {
    return `Vi phạm ràng buộc NOT NULL: Một cột bắt buộc không được để trống (NULL). (${msg})`;
  }
  if (/CHECK constraint failed/i.test(msg)) {
    return `Vi phạm ràng buộc kiểm tra (CHECK): Dữ liệu nằm ngoài miền giá trị hợp lệ của bảng (ví dụ điểm ngoài [0..10] hoặc tồn kho < 0). (${msg})`;
  }
  if (/misuse of aggregate/i.test(msg)) {
    return `Lỗi dùng sai hàm tổng hợp (COUNT/SUM/AVG/MIN/MAX): Không được đặt trực tiếp hàm tổng hợp trong WHERE — hãy chuyển sang HAVING hoặc dùng Subquery/CTE. (${msg})`;
  }
  if (/misuse of window function/i.test(msg)) {
    return `Lỗi dùng sai Window Function: Không được đặt hàm cửa sổ trực tiếp trong WHERE — hãy tính trong CTE (WITH) rồi lọc ở truy vấn ngoài. (${msg})`;
  }
  if (/near\s+"([^"]+)":\s*syntax error/i.test(msg)) {
    m = msg.match(/near\s+"([^"]+)":\s*syntax error/i);
    return `Lỗi cú pháp SQL gần từ "${m[1]}". Kiểm tra thiếu dấu phẩy, ngoặc tròn, dấu nháy đơn hoặc sai thứ tự mệnh đề (SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT). (${msg})`;
  }
  if (/SELECTs to the left and right of (UNION|INTERSECT|EXCEPT)/i.test(msg)) {
    return `Lỗi phép toán tập hợp (UNION/INTERSECT/EXCEPT): Các câu SELECT tham gia phải có CÙNG số lượng cột. (${msg})`;
  }
  if (/no such function:\s*([^\s]+)/i.test(msg)) {
    m = msg.match(/no such function:\s*([^\s]+)/i);
    return `Hàm "${m[1]}()" không có sẵn trong SQLite. Gợi ý: dùng STRFTIME('%Y', ngay) thay YEAR(), JULIANDAY(d2)-JULIANDAY(d1) thay DATEDIFF(), toán tử || thay CONCAT(). (${msg})`;
  }
  if (/cannot start a transaction within a transaction/i.test(msg)) {
    return `Đang có một Transaction chưa được đóng (COMMIT/ROLLBACK). Hãy chạy COMMIT; hoặc ROLLBACK; trước khi mở giao dịch mới. (${msg})`;
  }
  if (/cannot (commit|rollback) - no transaction is active/i.test(msg)) {
    return `Hiện không có giao dịch nào đang mở để COMMIT/ROLLBACK. Hãy mở giao dịch trước bằng BEGIN TRANSACTION;. (${msg})`;
  }
  return `Lỗi SQL: ${msg}`;
}

function detectServerOnlyStatement(sql) {
  const cleaned = String(sql || '')
    .replace(/--[^\n]*/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .trim();
  if (!cleaned) return null;

  if (/^\s*SHOW\s+TABLES\b/i.test(cleaned)) {
    return {
      command: 'SHOW TABLES (MySQL)',
      explanation: 'Lệnh SHOW TABLES là cú pháp tiện ích riêng của MySQL/MariaDB. SQL Lab đang chạy bộ máy SQLite 3.45.2 thực tế trên trình duyệt.',
      equivalentSqlite: "SELECT name AS ten_bang FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
    };
  }
  if (/^\s*SHOW\s+DATABASES\b/i.test(cleaned)) {
    return {
      command: 'SHOW DATABASES (MySQL)',
      explanation: 'MySQL quản lý nhiều CSDL trên cùng một máy chủ bằng lệnh SHOW DATABASES. Trong SQLite, mỗi tệp cơ sở dữ liệu là một CSDL độc lập (bạn có thể chuyển đổi giữa 10 CSDL mẫu ở cột bên trái).',
      equivalentSqlite: 'PRAGMA database_list;'
    };
  }
  const descMatch = cleaned.match(/^\s*(?:DESC|DESCRIBE)\s+([a-zA-Z0-9_"`]+)\s*;?\s*$/i);
  if (descMatch) {
    const tbl = descMatch[1].replace(/["`]/g, '');
    return {
      command: `DESCRIBE ${tbl} (MySQL)`,
      explanation: 'DESCRIBE là lệnh xem cấu trúc cột của MySQL. Trong SQLite (SQL Lab), bạn dùng PRAGMA table_info(...) để xem đầy đủ cột, kiểu dữ liệu, NOT NULL và Khóa chính.',
      equivalentSqlite: `PRAGMA table_info(${tbl});`
    };
  }
  if (/\b(CREATE|DROP)\s+DATABASE\b/i.test(cleaned) || /^\s*USE\s+[a-zA-Z0-9_]+\s*;?\s*$/i.test(cleaned)) {
    return {
      command: 'CREATE DATABASE / DROP DATABASE / USE (MySQL & PostgreSQL Server)',
      explanation: 'SQLite là CSDL nhúng lưu trữ theo tệp nên KHÔNG sử dụng lệnh CREATE DATABASE hay USE như máy chủ MySQL/PostgreSQL. Trên SQL Lab, hãy chọn 1 trong 10 CSDL mẫu ở khung bên trái hoặc tạo bảng mới trực tiếp bằng CREATE TABLE.',
      equivalentSqlite: null
    };
  }
  if (/\b(GRANT|REVOKE)\b[\s\S]*\b(TO|FROM)\b/i.test(cleaned) || /\bCREATE\s+(USER|ROLE)\b/i.test(cleaned)) {
    return {
      command: 'CREATE USER / ROLE / GRANT / REVOKE (DCL – MySQL & PostgreSQL Server)',
      explanation: 'Hệ thống tài khoản và phân quyền DCL (GRANT/REVOKE) chỉ tồn tại trên các hệ quản trị máy chủ đa người dùng như MySQL và PostgreSQL (hoặc RLS trên Supabase). SQLite chạy cục bộ một tệp nên không có quản trị tài khoản. Hãy xem thẻ "Hướng dẫn Server SQL" để thực hành mô phỏng phân quyền an toàn!',
      equivalentSqlite: null
    };
  }
  if (/\bCREATE\s+(OR\s+REPLACE\s+)?(PROCEDURE|FUNCTION)\b/i.test(cleaned) || /^\s*DELIMITER\b/i.test(cleaned) || /^\s*CALL\s+[a-zA-Z0-9_]+\s*\(/i.test(cleaned)) {
    return {
      command: 'CREATE PROCEDURE / FUNCTION / DELIMITER / CALL (MySQL & PostgreSQL Server)',
      explanation: 'Theo thiết kế, SQLite KHÔNG hỗ trợ Stored Procedure/Function viết bằng ngôn ngữ SQL (chỉ MySQL/PostgreSQL/SQL Server hỗ trợ). Tuy nhiên SQL Lab hỗ trợ THẬT đầy đủ VIEW, TRIGGER, CTE, Window Functions và Transaction! Xem thẻ "Hướng dẫn Server SQL" để đối chiếu cú pháp MySQL & PostgreSQL.',
      equivalentSqlite: null
    };
  }
  if (/\bENABLE\s+ROW\s+LEVEL\s+SECURITY\b/i.test(cleaned) || /\bCREATE\s+POLICY\b/i.test(cleaned)) {
    return {
      command: 'Row Level Security / CREATE POLICY (PostgreSQL & Supabase)',
      explanation: 'RLS (Row Level Security) là tính năng bảo mật cấp dòng chuyên biệt của PostgreSQL và Supabase, không tồn tại trong SQLite. Môi trường SQL Lab chạy cô lập hoàn toàn trên trình duyệt để bạn học tập an toàn mà không kết nối tới Supabase thật.',
      equivalentSqlite: null
    };
  }
  return null;
}

function inspectSchema(database) {
  const schema = { tables: [], views: [], indexes: [], triggers: [] };
  if (!database) return schema;

  const master = database.exec(
    "SELECT type, name, tbl_name, sql FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY type, name;"
  );
  if (!master.length) return schema;

  for (const row of master[0].values) {
    const [type, name, tblName, sql] = row;
    if (type === 'table') {
      let columns = [];
      let fks = [];
      let rowCount = 0;
      const safeName = '"' + String(name).replace(/"/g, '""') + '"';
      try {
        const colRes = database.exec(`PRAGMA table_info(${safeName});`);
        if (colRes.length) {
          columns = colRes[0].values.map(c => ({
            cid: c[0], name: c[1], type: c[2] || 'ANY', notnull: !!c[3], dflt: c[4], pk: c[5] > 0
          }));
        }
        const fkRes = database.exec(`PRAGMA foreign_key_list(${safeName});`);
        if (fkRes.length) {
          fks = fkRes[0].values.map(f => ({
            from: f[3], toTable: f[2], toCol: f[4], onUpdate: f[5], onDelete: f[6]
          }));
          const fkMap = new Map(fks.map(f => [f.from, `${f.toTable}.${f.toCol}`]));
          columns.forEach(c => { if (fkMap.has(c.name)) c.fk = fkMap.get(c.name); });
        }
        const cntRes = database.exec(`SELECT COUNT(*) FROM ${safeName};`);
        if (cntRes.length && cntRes[0].values.length) rowCount = cntRes[0].values[0][0];
      } catch (_) {}
      schema.tables.push({ name, columns, fks, rowCount, sql });
    } else if (type === 'view') {
      schema.views.push({ name, sql });
    } else if (type === 'index') {
      schema.indexes.push({ name, table: tblName, sql });
    } else if (type === 'trigger') {
      schema.triggers.push({ name, table: tblName, sql });
    }
  }
  return schema;
}

function sqlLiteral(val) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return Number.isFinite(val) ? String(val) : 'NULL';
  if (val instanceof Uint8Array) return "X'" + Array.from(val).map(b => b.toString(16).padStart(2, '0')).join('') + "'";
  return "'" + String(val).replace(/'/g, "''") + "'";
}

function exportSqlDump(database) {
  if (!database) return '';
  const lines = [
    '-- Exported from Hoc vien CodeHub - SQL Lab (SQLite 3.45.2)',
    'PRAGMA foreign_keys = OFF;',
    'BEGIN TRANSACTION;',
    ''
  ];
  const master = database.exec(
    "SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' ORDER BY CASE type WHEN 'table' THEN 1 WHEN 'index' THEN 2 WHEN 'view' THEN 3 WHEN 'trigger' THEN 4 ELSE 5 END, name;"
  );
  if (master.length) {
    for (const [type, name, sql] of master[0].values) {
      lines.push(sql.trim().replace(/;+$/, '') + ';');
      if (type === 'table') {
        const safeName = '"' + String(name).replace(/"/g, '""') + '"';
        const data = database.exec(`SELECT * FROM ${safeName};`);
        if (data.length) {
          const cols = data[0].columns.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(', ');
          for (const row of data[0].values) {
            lines.push(`INSERT INTO ${safeName} (${cols}) VALUES (${row.map(sqlLiteral).join(', ')});`);
          }
        }
      }
      lines.push('');
    }
  }
  lines.push('COMMIT;', 'PRAGMA foreign_keys = ON;');
  return lines.join('\n');
}

function parseCsvText(text) {
  const clean = String(text || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') { inQuotes = false; }
      else { cell += ch; }
    } else {
      if (ch === '"') { inQuotes = true; }
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\r') { /* ignore */ }
      else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else { cell += ch; }
    }
  }
  if (cell.length > 0 || row.length > 0) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim() !== ''));
}

function sanitizeIdent(name, fallback) {
  const s = String(name || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9_]/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
  if (!s || /^[0-9]/.test(s)) return (fallback || 'col') + (s ? '_' + s : '');
  return s.slice(0, 48);
}

// Canonical value normalizer for semantic auto-grading
function normalizeVal(v) {
  if (v === null || v === undefined) return '__NULL__';
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) return '__NAN__';
    return 'N:' + (Math.round(v * 1e5) / 1e5).toString();
  }
  const s = String(v).trim();
  if (s !== '' && /^-?\d+(\.\d+)?$/.test(s)) {
    const n = Number(s);
    if (Number.isFinite(n)) return 'N:' + (Math.round(n * 1e5) / 1e5).toString();
  }
  return 'S:' + s;
}

function compareResultSets(studentRes, expectedRes, orderMatters) {
  const sCols = studentRes ? studentRes.columns : [];
  const eCols = expectedRes ? expectedRes.columns : [];
  const sRows = studentRes ? studentRes.values : [];
  const eRows = expectedRes ? expectedRes.values : [];

  if (sCols.length !== eCols.length) {
    return {
      ok: false,
      reason: `Số lượng cột chưa khớp: truy vấn của bạn trả về ${sCols.length} cột (${sCols.join(', ') || 'trống'}), trong khi đáp án yêu cầu ${eCols.length} cột (${eCols.join(', ')}).`
    };
  }
  if (sRows.length !== eRows.length) {
    return {
      ok: false,
      reason: `Số lượng dòng chưa khớp: truy vấn của bạn trả về ${sRows.length} dòng, trong khi đáp án chuẩn có ${eRows.length} dòng. Hãy kiểm tra lại điều kiện WHERE, JOIN hoặc GROUP BY!`
    };
  }

  const sNorm = sRows.map(r => r.map(normalizeVal).join('\u001F'));
  const eNorm = eRows.map(r => r.map(normalizeVal).join('\u001F'));

  if (orderMatters) {
    for (let i = 0; i < eNorm.length; i++) {
      if (sNorm[i] !== eNorm[i]) {
        return {
          ok: false,
          reason: `Dữ liệu hoặc thứ tự sắp xếp tại dòng thứ ${i + 1} chưa khớp đáp án (bài này yêu cầu đúng thứ tự ORDER BY).`
        };
      }
    }
    return { ok: true, reason: 'Khớp chính xác dữ liệu và thứ tự sắp xếp!' };
  } else {
    const sSorted = [...sNorm].sort();
    const eSorted = [...eNorm].sort();
    for (let i = 0; i < eSorted.length; i++) {
      if (sSorted[i] !== eSorted[i]) {
        return {
          ok: false,
          reason: 'Tập giá trị các dòng kết quả chưa khớp hoàn toàn với đáp án chuẩn (kiểm tra lại điều kiện lọc, công thức tính toán, làm tròn ROUND hoặc xử lý NULL).'
        };
      }
    }
    return { ok: true, reason: 'Khớp chính xác tập dữ liệu đáp án (chấp nhận mọi cách viết SQL tương đương)!' };
  }
}

function gradeExerciseInWorker(payload) {
  const { studentSql, solutionSql, verifySql, type, orderMatters, datasets } = payload;
  const t0 = performance.now();

  const serverNotice = detectServerOnlyStatement(studentSql);
  if (serverNotice) {
    return {
      passed: false,
      datasetsPassed: 0,
      datasetsTotal: datasets.length,
      diagnosis: `Câu lệnh của bạn thuộc nhóm lệnh máy chủ (${serverNotice.command}) không chạy trực tiếp trong bài tập SQLite này. ${serverNotice.explanation}`,
      elapsedMs: +(performance.now() - t0).toFixed(2)
    };
  }

  let passedCount = 0;
  let firstFailure = null;
  let primaryStudentOut = null;
  let primaryExpectedOut = null;

  for (let i = 0; i < datasets.length; i++) {
    const ds = datasets[i];
    const sDb = new SQL.Database();
    const eDb = new SQL.Database();
    try {
      sDb.run('PRAGMA foreign_keys = ON;');
      eDb.run('PRAGMA foreign_keys = ON;');
      sDb.run(ds.sql);
      eDb.run(ds.sql);

      let sOut = null;
      let eOut = null;

      if (type === 'dml' || type === 'ddl') {
        sDb.run(studentSql);
        const sv = sDb.exec(verifySql);
        sOut = sv.length ? sv[sv.length - 1] : { columns: [], values: [] };

        eDb.run(solutionSql);
        const ev = eDb.exec(verifySql);
        eOut = ev.length ? ev[ev.length - 1] : { columns: [], values: [] };
      } else {
        const sr = sDb.exec(studentSql);
        sOut = sr.length ? sr[sr.length - 1] : { columns: [], values: [] };

        const er = eDb.exec(solutionSql);
        eOut = er.length ? er[er.length - 1] : { columns: [], values: [] };
      }

      if (i === 0) {
        primaryStudentOut = { columns: sOut.columns, values: sOut.values.slice(0, 50) };
        primaryExpectedOut = { columns: eOut.columns, values: eOut.values.slice(0, 50) };
      }

      const cmp = compareResultSets(sOut, eOut, !!orderMatters);
      if (cmp.ok) {
        passedCount++;
      } else if (!firstFailure) {
        firstFailure = {
          datasetLabel: ds.label,
          reason: i === 0
            ? cmp.reason
            : `Đúng trên bộ dữ liệu mẫu chính, nhưng CHƯA ĐÚNG trên bộ kiểm thử ẩn "${ds.label}": ${cmp.reason} (Tránh viết cứng giá trị/ID trong câu lệnh SQL!)`
        };
      }
    } catch (err) {
      if (!firstFailure) {
        firstFailure = {
          datasetLabel: ds.label,
          reason: translateSqlError(err && err.message ? err.message : String(err))
        };
      }
    } finally {
      sDb.close();
      eDb.close();
    }
  }

  return {
    passed: passedCount === datasets.length && datasets.length > 0,
    datasetsPassed: passedCount,
    datasetsTotal: datasets.length,
    diagnosis: firstFailure
      ? firstFailure.reason
      : `Xuất sắc! Câu lệnh SQL của bạn vượt qua toàn bộ ${passedCount}/${datasets.length} bộ dữ liệu kiểm thử (bao gồm dữ liệu kiểm thử bổ sung)!`,
    studentResult: primaryStudentOut,
    expectedResult: primaryExpectedOut,
    elapsedMs: +(performance.now() - t0).toFixed(2)
  };
}

async function initEngine(wasmDir) {
  if (SQL) return;
  const base = wasmDir || '../assets/vendor/sqljs/';
  importScripts(base + 'sql-wasm.js');
  SQL = await initSqlJs({
    locateFile: file => base + file
  });
}

self.onmessage = async function (e) {
  const { id, action, payload } = e.data || {};
  try {
    if (action === 'init') {
      await initEngine(payload && payload.wasmDir);
      const tmp = new SQL.Database();
      const verRes = tmp.exec('SELECT sqlite_version();');
      const version = verRes.length ? verRes[0].values[0][0] : '3.45.2';
      tmp.close();
      self.postMessage({ id, ok: true, data: { version } });
      return;
    }

    if (!SQL) await initEngine();

    if (action === 'loadSql') {
      if (db) { try { db.close(); } catch (_) {} }
      db = new SQL.Database();
      db.run('PRAGMA foreign_keys = ON;');
      if (payload && payload.sql) db.run(payload.sql);
      const schema = inspectSchema(db);
      self.postMessage({ id, ok: true, data: { schema } });
      return;
    }

    if (action === 'loadBinary') {
      const bytes = payload && payload.bytes ? new Uint8Array(payload.bytes) : null;
      if (!bytes || !bytes.length) throw new Error('Tệp SQLite rỗng hoặc không hợp lệ.');
      if (bytes.length > MAX_DB_BYTES) throw new Error('Tệp vượt quá giới hạn an toàn 10 MB của trình duyệt.');
      if (db) { try { db.close(); } catch (_) {} }
      db = new SQL.Database(bytes);
      db.run('PRAGMA foreign_keys = ON;');
      const schema = inspectSchema(db);
      self.postMessage({ id, ok: true, data: { schema } });
      return;
    }

    if (action === 'exec') {
      if (!db) {
        db = new SQL.Database();
        db.run('PRAGMA foreign_keys = ON;');
      }
      const sql = String((payload && payload.sql) || '').trim();
      if (!sql) {
        self.postMessage({ id, ok: true, data: { results: [], rowsModified: 0, elapsedMs: 0, schema: inspectSchema(db) } });
        return;
      }

      const notice = detectServerOnlyStatement(sql);
      if (notice) {
        self.postMessage({
          id, ok: true,
          data: {
            serverOnlyNotice: notice,
            results: [],
            rowsModified: 0,
            elapsedMs: 0,
            schema: inspectSchema(db)
          }
        });
        return;
      }

      const t0 = performance.now();
      const rawResults = db.exec(sql);
      const elapsedMs = +(performance.now() - t0).toFixed(2);
      const rowsModified = db.getRowsModified();

      const results = rawResults.map(r => {
        const truncated = r.values.length > MAX_ROWS_PER_RESULT;
        return {
          columns: r.columns,
          values: truncated ? r.values.slice(0, MAX_ROWS_PER_RESULT) : r.values,
          totalRows: r.values.length,
          truncated
        };
      });

      const schema = inspectSchema(db);
      self.postMessage({ id, ok: true, data: { results, rowsModified, elapsedMs, schema } });
      return;
    }

    if (action === 'exportBinary') {
      if (!db) throw new Error('Chưa có CSDL nào đang mở.');
      const bytes = db.export();
      self.postMessage({ id, ok: true, data: { bytes } }, [bytes.buffer]);
      return;
    }

    if (action === 'exportSqlDump') {
      if (!db) throw new Error('Chưa có CSDL nào đang mở.');
      const dump = exportSqlDump(db);
      self.postMessage({ id, ok: true, data: { sql: dump } });
      return;
    }

    if (action === 'importCsv') {
      if (!db) { db = new SQL.Database(); db.run('PRAGMA foreign_keys = ON;'); }
      const { tableName, csvText } = payload || {};
      if (!csvText || csvText.length > 2 * 1024 * 1024) {
        throw new Error('Tệp CSV rỗng hoặc vượt quá giới hạn an toàn 2 MB.');
      }
      const rows = parseCsvText(csvText);
      if (rows.length < 2) throw new Error('Tệp CSV cần có ít nhất 1 dòng tiêu đề cột và 1 dòng dữ liệu.');

      const safeTable = sanitizeIdent(tableName, 'bang_csv');
      const rawHeaders = rows[0];
      const used = new Set();
      const cols = rawHeaders.map((h, idx) => {
        let c = sanitizeIdent(h, 'cot_' + (idx + 1));
        while (used.has(c)) c += '_' + (idx + 1);
        used.add(c);
        return c;
      });

      const dataRows = rows.slice(1, 5001);
      // Infer types per column
      const colTypes = cols.map((_, ci) => {
        let allInt = true;
        let allNum = true;
        let hasVal = false;
        for (const r of dataRows) {
          const v = (r[ci] || '').trim();
          if (v === '' || v.toUpperCase() === 'NULL') continue;
          hasVal = true;
          if (!/^-?\d+$/.test(v)) allInt = false;
          if (!/^-?\d+(\.\d+)?$/.test(v)) allNum = false;
        }
        if (!hasVal) return 'TEXT';
        if (allInt) return 'INTEGER';
        if (allNum) return 'REAL';
        return 'TEXT';
      });

      db.run(`DROP TABLE IF EXISTS "${safeTable}";`);
      const defs = cols.map((c, i) => `"${c}" ${colTypes[i]}`).join(', ');
      db.run(`CREATE TABLE "${safeTable}" (${defs});`);

      db.run('BEGIN TRANSACTION;');
      try {
        const placeholders = cols.map(() => '?').join(', ');
        const stmt = db.prepare(`INSERT INTO "${safeTable}" VALUES (${placeholders});`);
        for (const r of dataRows) {
          const vals = cols.map((_, ci) => {
            const raw = (r[ci] !== undefined ? String(r[ci]) : '').trim();
            if (raw === '' || raw.toUpperCase() === 'NULL') return null;
            if (colTypes[ci] === 'INTEGER') return parseInt(raw, 10);
            if (colTypes[ci] === 'REAL') return parseFloat(raw);
            return raw;
          });
          stmt.run(vals);
        }
        stmt.free();
        db.run('COMMIT;');
      } catch (e2) {
        try { db.run('ROLLBACK;'); } catch (_) {}
        throw e2;
      }

      self.postMessage({
        id, ok: true,
        data: { tableName: safeTable, inserted: dataRows.length, columns: cols, schema: inspectSchema(db) }
      });
      return;
    }

    if (action === 'grade') {
      const report = gradeExerciseInWorker(payload);
      self.postMessage({ id, ok: true, data: report });
      return;
    }

    throw new Error('Hành động không được hỗ trợ: ' + action);
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: translateSqlError(err && err.message ? err.message : String(err)),
      rawError: err && err.message ? err.message : String(err)
    });
  }
};
