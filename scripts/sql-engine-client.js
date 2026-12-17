/* CodeHub SQL Lab - Engine Client, IndexedDB Persistence, Formatter & Export Utilities
 * Manages isolated Web Worker SQLite WASM execution with hard timeout + interrupt support.
 * Zero external network calls, zero Supabase access, zero AI APIs.
 */
(function (global) {
  'use strict';

  const IDB_NAME = 'codehub_sql_lab_v1';
  const IDB_STORE = 'workspace';

  function escapeHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatSql(sql) {
    if (!sql) return '';
    // Preserve string literals and line comments while formatting SQL keywords cleanly
    const strings = [];
    let masked = String(sql).replace(/'(?:''|[^'])*'/g, m => {
      strings.push(m);
      return `__SQLSTR_${strings.length - 1}__`;
    });

    const majorClauses = [
      'WITH RECURSIVE', 'WITH', 'SELECT', 'FROM', 'INNER JOIN', 'LEFT OUTER JOIN', 'LEFT JOIN',
      'RIGHT OUTER JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN', 'FULL JOIN', 'CROSS JOIN', 'JOIN',
      'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT', 'OFFSET', 'UNION ALL', 'UNION',
      'INTERSECT', 'EXCEPT', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM',
      'CREATE TABLE IF NOT EXISTS', 'CREATE TABLE', 'CREATE VIEW IF NOT EXISTS', 'CREATE VIEW',
      'CREATE INDEX IF NOT EXISTS', 'CREATE INDEX', 'CREATE TRIGGER IF NOT EXISTS', 'CREATE TRIGGER',
      'BEGIN TRANSACTION', 'COMMIT', 'ROLLBACK TO SAVEPOINT', 'ROLLBACK', 'SAVEPOINT', 'ON'
    ];

    // Normalize whitespace outside comments
    const lines = masked.split(/\r?\n/);
    const processed = lines.map(line => {
      const commentIdx = line.indexOf('--');
      const code = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
      const cmt = commentIdx >= 0 ? line.slice(commentIdx) : '';
      let c = code.replace(/\s+/g, ' ').trim();
      // Uppercase standard SQL keywords
      const kw = /\b(select|from|where|and|or|not|in|is|null|like|between|distinct|as|on|join|inner|left|right|full|outer|cross|group|by|having|order|asc|desc|limit|offset|union|all|intersect|except|with|recursive|case|when|then|else|end|insert|into|values|update|set|delete|create|alter|drop|table|view|index|trigger|primary|foreign|key|references|unique|check|default|autoincrement|integer|real|text|blob|numeric|begin|transaction|commit|rollback|savepoint|release|over|partition|row_number|rank|dense_rank|lag|lead|count|sum|avg|min|max|coalesce|nullif|round|substr|strftime|julianday|exists|explain|query|plan|pragma|if|for|each|row|after|before|of|old|new)\b/gi;
      c = c.replace(kw, m => m.toUpperCase());
      for (const clause of majorClauses) {
        const re = new RegExp(`(?<!^)\\s+(${clause.replace(/ /g, '\\s+')})\\b`, 'g');
        c = c.replace(re, '\n$1');
      }
      return (c + (cmt ? (c ? ' ' : '') + cmt : '')).trim();
    }).filter(Boolean).join('\n');

    return processed.replace(/__SQLSTR_(\d+)__/g, (_, i) => strings[Number(i)]);
  }

  function toCsvString(columns, rows) {
    const escCell = v => {
      if (v === null || v === undefined) return '';
      const s = String(v);
      if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
      return s;
    };
    const header = columns.map(escCell).join(',');
    const body = rows.map(r => r.map(escCell).join(',')).join('\r\n');
    // UTF-8 BOM so Microsoft Excel renders Vietnamese diacritics properly
    return '\uFEFF' + header + '\r\n' + body;
  }

  function toJsonString(columns, rows) {
    const arr = rows.map(r => {
      const obj = {};
      columns.forEach((c, i) => { obj[c] = r[i]; });
      return obj;
    });
    return JSON.stringify(arr, null, 2);
  }

  function downloadFile(filename, content, mime) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  // IndexedDB lightweight local persistence wrapper
  const LocalStore = {
    _open() {
      return new Promise((resolve, reject) => {
        if (!global.indexedDB) return reject(new Error('IndexedDB không khả dụng'));
        const req = global.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const idb = req.result;
          if (!idb.objectStoreNames.contains(IDB_STORE)) {
            idb.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    },
    async set(key, value) {
      try {
        const idb = await this._open();
        return await new Promise((resolve, reject) => {
          const tx = idb.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(value, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {
        return false;
      }
    },
    async get(key) {
      try {
        const idb = await this._open();
        return await new Promise((resolve, reject) => {
          const tx = idb.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).get(key);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      } catch (_) {
        return null;
      }
    }
  };

  class CodeHubSqlClient {
    constructor(opts) {
      opts = opts || {};
      this.workerPath = opts.workerPath || '../scripts/sql-worker.js';
      this.wasmDir = opts.wasmDir || '../assets/vendor/sqljs/';
      this.defaultTimeoutMs = opts.timeoutMs || 4500;
      this.worker = null;
      this.seq = 0;
      this.pending = new Map();
      this.version = '3.45.2';
      this.lastInitSql = '';
      this.isBusy = false;
      this.onBusyChange = opts.onBusyChange || function () {};
    }

    _setBusy(flag) {
      this.isBusy = flag;
      try { this.onBusyChange(flag); } catch (_) {}
    }

    _spawnWorker() {
      if (this.worker) {
        try { this.worker.terminate(); } catch (_) {}
      }
      this.worker = new Worker(this.workerPath);
      this.worker.onmessage = e => {
        const msg = e.data || {};
        const entry = this.pending.get(msg.id);
        if (!entry) return;
        clearTimeout(entry.timer);
        this.pending.delete(msg.id);
        if (this.pending.size === 0) this._setBusy(false);
        if (msg.ok) entry.resolve(msg.data);
        else entry.reject(new Error(msg.error || 'Lỗi thực thi SQL'));
      };
      this.worker.onerror = err => {
        const message = (err && err.message) ? err.message : 'Lỗi kết nối Web Worker SQLite';
        for (const [, entry] of this.pending) {
          clearTimeout(entry.timer);
          entry.reject(new Error(message));
        }
        this.pending.clear();
        this._setBusy(false);
      };
    }

    _call(action, payload, timeoutMs) {
      if (!this.worker) this._spawnWorker();
      const id = ++this.seq;
      const ms = timeoutMs || this.defaultTimeoutMs;
      this._setBusy(true);

      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          this.pending.delete(id);
          // Hard kill worker to stop runaway recursive CTEs or massive cross joins
          this.stopQuery(`Truy vấn vượt quá giới hạn thời gian ${(ms / 1000).toFixed(1)} giây và đã được tự động dừng để bảo vệ trình duyệt!`);
          reject(new Error(`Truy vấn bị ngắt do vượt quá ${(ms / 1000).toFixed(1)} giây (kiểm tra điều kiện dừng Recursive CTE hoặc tránh CROSS JOIN quá lớn).`));
        }, ms);

        this.pending.set(id, { resolve, reject, timer });
        this.worker.postMessage({ id, action, payload });
      });
    }

    async init() {
      this._spawnWorker();
      const res = await this._call('init', { wasmDir: this.wasmDir }, 15000);
      this.version = res.version || '3.45.2';
      return res;
    }

    async loadSql(sql) {
      this.lastInitSql = sql || '';
      return await this._call('loadSql', { sql: this.lastInitSql }, 10000);
    }

    async loadBinary(uint8Array) {
      return await this._call('loadBinary', { bytes: uint8Array }, 10000);
    }

    async exec(sql, timeoutMs) {
      return await this._call('exec', { sql }, timeoutMs || this.defaultTimeoutMs);
    }

    async exportBinary() {
      return await this._call('exportBinary', {}, 8000);
    }

    async exportSqlDump() {
      return await this._call('exportSqlDump', {}, 8000);
    }

    async importCsv(tableName, csvText) {
      return await this._call('importCsv', { tableName, csvText }, 10000);
    }

    async gradeExercise(exercise, studentSql, sampleDbObj) {
      const datasets = [{ label: 'Dữ liệu mẫu chính', sql: sampleDbObj.sql }];
      if (sampleDbObj.altSql) {
        datasets.push({ label: 'Dữ liệu kiểm thử phụ (Hidden Test)', sql: sampleDbObj.sql + '\n' + sampleDbObj.altSql });
      }
      return await this._call('grade', {
        studentSql,
        solutionSql: exercise.solutionSql,
        verifySql: exercise.verifySql || '',
        type: exercise.type || 'select',
        orderMatters: !!exercise.orderMatters,
        datasets
      }, 8000);
    }

    async stopQuery(reason) {
      const msg = reason || 'Người dùng đã dừng truy vấn.';
      for (const [, entry] of this.pending) {
        clearTimeout(entry.timer);
        entry.reject(new Error(msg));
      }
      this.pending.clear();
      if (this.worker) {
        try { this.worker.terminate(); } catch (_) {}
        this.worker = null;
      }
      this._setBusy(false);
      // Respawn clean worker and restore last initialized DB automatically
      try {
        await this.init();
        if (this.lastInitSql) await this.loadSql(this.lastInitSql);
      } catch (_) {}
    }
  }

  global.CodeHubSqlUtils = {
    escapeHtml,
    formatSql,
    toCsvString,
    toJsonString,
    downloadFile,
    LocalStore
  };
  global.CodeHubSqlClient = CodeHubSqlClient;
})(typeof window !== 'undefined' ? window : globalThis);
