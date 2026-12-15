/* ============================================================================
 * CodeHubCorelLab — Browser-Based Interactive Vector Design Studio Engine
 * Pure HTML5 SVG + Canvas + Vanilla JS (zero paid APIs, zero external CDN deps)
 * Independent educational simulation tool by Học viện CodeHub.
 * ============================================================================ */
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const XLINK_NS = 'http://www.w3.org/1999/xlink';

  function uid(prefix) {
    return (prefix || 'obj') + '_' + Math.random().toString(36).slice(2, 9);
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function deepClone(x) { return JSON.parse(JSON.stringify(x)); }
  function escXml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function lerpColor(hex1, hex2, t) {
    const u = global.CodeHubColorUtils;
    if (!u) return hex1;
    const a = u.hexToRgb(hex1), b = u.hexToRgb(hex2);
    return u.rgbToHex(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t);
  }

  class CodeHubCorelLab {
    constructor(opts) {
      this.svgEl = opts.svgEl;
      this.rulerTopEl = opts.rulerTopEl || null;
      this.rulerLeftEl = opts.rulerLeftEl || null;
      this.onChange = opts.onChange || (() => {});
      this.onCursorMove = opts.onCursorMove || (() => {});
      this.onStatus = opts.onStatus || (() => {});

      this.docWidth = opts.width || 900;
      this.docHeight = opts.height || 580;
      this.bgColor = '#FFFFFF';
      this.zoom = 1;
      this.panX = 0;
      this.panY = 0;
      this.showGrid = true;
      this.snapToGrid = false;
      this.gridStep = 20;
      this.guidelines = []; // { id, axis: 'x'|'y', pos }

      this.layers = [
        { id: 'layer_bg', name: 'Layer 1 – Nền', visible: true, locked: false },
        { id: 'layer_gfx', name: 'Layer 2 – Đồ họa', visible: true, locked: false },
        { id: 'layer_txt', name: 'Layer 3 – Văn bản', visible: true, locked: false }
      ];
      this.activeLayerId = 'layer_gfx';

      this.objects = [];
      this.selectedIds = [];
      this.tool = 'pick';

      this.defaultStyle = {
        fillType: 'solid', // 'solid' | 'linear' | 'radial' | 'none'
        fill: '#10B981',
        fill2: '#0F172A',
        gradAngle: 135,
        stroke: '#0F172A',
        strokeWidth: 2,
        strokeDash: 'none',
        behindFill: false,
        opacity: 1,
        sides: 6,
        starSpikes: 5,
        fontSize: 32,
        fontFamily: 'Be Vietnam Pro, sans-serif',
        fontWeight: '800',
        fontStyle: 'normal'
      };

      this.history = [];
      this.historyIdx = -1;
      this.maxHistory = 50;

      // Transient drawing/interaction states
      this.interaction = null;
      this.pathDraft = null; // for bezier / pen
      this.cursorDoc = { x: 0, y: 0 };

      this._bindEvents();
      this._pushHistory();
      this.render();
    }

    // ========================================================================
    // HISTORY (UNDO / REDO)
    // ========================================================================
    _snapshot() {
      return deepClone({
        docWidth: this.docWidth,
        docHeight: this.docHeight,
        bgColor: this.bgColor,
        layers: this.layers,
        activeLayerId: this.activeLayerId,
        objects: this.objects,
        guidelines: this.guidelines
      });
    }

    _pushHistory() {
      const snap = this._snapshot();
      if (this.historyIdx < this.history.length - 1) {
        this.history = this.history.slice(0, this.historyIdx + 1);
      }
      this.history.push(snap);
      if (this.history.length > this.maxHistory) this.history.shift();
      this.historyIdx = this.history.length - 1;
      try {
        localStorage.setItem('codehub_coreldraw_lab_autosave', JSON.stringify(snap));
      } catch (_) {}
    }

    undo() {
      if (this.historyIdx <= 0) {
        this.onStatus('Không còn bước để hoàn tác (Undo).');
        return false;
      }
      this.historyIdx--;
      this._restoreSnapshot(this.history[this.historyIdx]);
      this.onStatus('Đã hoàn tác (Undo).');
      return true;
    }

    redo() {
      if (this.historyIdx >= this.history.length - 1) {
        this.onStatus('Không còn bước để làm lại (Redo).');
        return false;
      }
      this.historyIdx++;
      this._restoreSnapshot(this.history[this.historyIdx]);
      this.onStatus('Đã làm lại (Redo).');
      return true;
    }

    _restoreSnapshot(snap) {
      const s = deepClone(snap);
      this.docWidth = s.docWidth || 900;
      this.docHeight = s.docHeight || 580;
      this.bgColor = s.bgColor || '#FFFFFF';
      this.layers = s.layers && s.layers.length ? s.layers : this.layers;
      this.activeLayerId = s.activeLayerId || this.layers[0].id;
      this.objects = s.objects || [];
      this.guidelines = s.guidelines || [];
      this.selectedIds = this.selectedIds.filter(id => this.objects.some(o => o.id === id));
      this.render();
      this.onChange();
    }

    // ========================================================================
    // TOOL & LAYER MANAGEMENT
    // ========================================================================
    setTool(toolName) {
      if (this.pathDraft) this.finishPathDraft(false);
      this.tool = toolName;
      this.render();
      this.onChange();
    }

    addLayer(name) {
      const id = uid('layer');
      this.layers.push({ id, name: name || ('Layer ' + (this.layers.length + 1)), visible: true, locked: false });
      this.activeLayerId = id;
      this._pushHistory();
      this.render();
      this.onChange();
      return id;
    }

    renameLayer(layerId, newName) {
      const l = this.layers.find(x => x.id === layerId);
      if (!l || !newName) return;
      l.name = String(newName).trim();
      this._pushHistory();
      this.onChange();
    }

    toggleLayerVisible(layerId) {
      const l = this.layers.find(x => x.id === layerId);
      if (!l) return;
      l.visible = !l.visible;
      if (!l.visible) {
        this.selectedIds = this.selectedIds.filter(id => {
          const o = this.getObject(id);
          return o && o.layerId !== layerId;
        });
      }
      this._pushHistory();
      this.render();
      this.onChange();
    }

    toggleLayerLock(layerId) {
      const l = this.layers.find(x => x.id === layerId);
      if (!l) return;
      l.locked = !l.locked;
      if (l.locked) {
        this.selectedIds = this.selectedIds.filter(id => {
          const o = this.getObject(id);
          return o && o.layerId !== layerId;
        });
      }
      this._pushHistory();
      this.render();
      this.onChange();
    }

    moveLayer(layerId, dir) {
      const idx = this.layers.findIndex(x => x.id === layerId);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= this.layers.length) return;
      const [item] = this.layers.splice(idx, 1);
      this.layers.splice(target, 0, item);
      this._pushHistory();
      this.render();
      this.onChange();
    }

    deleteLayer(layerId) {
      if (this.layers.length <= 1) {
        this.onStatus('Cần giữ lại ít nhất 1 Layer.');
        return;
      }
      this.layers = this.layers.filter(x => x.id !== layerId);
      this.objects = this.objects.filter(o => o.layerId !== layerId);
      if (this.activeLayerId === layerId) this.activeLayerId = this.layers[0].id;
      this.selectedIds = this.selectedIds.filter(id => this.objects.some(o => o.id === id));
      this._pushHistory();
      this.render();
      this.onChange();
    }

    isLayerEditable(layerId) {
      const l = this.layers.find(x => x.id === layerId);
      return l ? (l.visible && !l.locked) : true;
    }

    // ========================================================================
    // OBJECT CREATION & SELECTION
    // ========================================================================
    createBaseObject(type, extra) {
      const obj = Object.assign({
        id: uid(type),
        type,
        name: extra && extra.name ? extra.name : this._defaultName(type),
        layerId: this.activeLayerId,
        groupId: null,
        x: 100, y: 100, w: 120, h: 90,
        rx: 0,
        rotation: 0,
        flipX: false,
        flipY: false,
        fillType: this.defaultStyle.fillType,
        fill: this.defaultStyle.fill,
        fill2: this.defaultStyle.fill2,
        gradAngle: this.defaultStyle.gradAngle,
        stroke: this.defaultStyle.stroke,
        strokeWidth: this.defaultStyle.strokeWidth,
        strokeDash: this.defaultStyle.strokeDash,
        behindFill: this.defaultStyle.behindFill,
        opacity: this.defaultStyle.opacity,
        shadow: { enabled: false, dx: 6, dy: 8, blur: 10, opacity: 0.35, color: '#020617' },
        blur: 0,
        extrude: { enabled: false, depth: 12, angle: 135, color: '#065F46' },
        envelope: 'none', // 'none' | 'archUp' | 'archDown' | 'wave'
        contour: { enabled: false, dir: 'outside', steps: 2, offset: 8, color: '#0D9488' },
        clipFrame: null // { shape: 'circle'|'star'|'hex'|'rect', x, y, w, h }
      }, extra || {});
      return obj;
    }

    _defaultName(type) {
      const map = {
        rect: 'Hình chữ nhật', ellipse: 'Hình tròn/Ellipse', polygon: 'Đa giác',
        star: 'Ngôi sao', line: 'Đoạn thẳng', curve: 'Đường cong', freehand: 'Nét tự do',
        bezier: 'Đường Bézier', text: 'Văn bản', boolean: 'Hình cắt ghép', image: 'Hình ảnh', svgRaw: 'Đồ họa SVG'
      };
      return (map[type] || 'Đối tượng') + ' #' + (this.objects.length + 1);
    }

    addObject(obj, selectNew = true) {
      if (!this.layers.some(l => l.id === obj.layerId)) {
        obj.layerId = this.activeLayerId || this.layers[0].id;
      }
      this.objects.push(obj);
      if (selectNew) this.selectedIds = [obj.id];
      this._pushHistory();
      this.render();
      this.onChange();
      return obj;
    }

    getObject(id) {
      return this.objects.find(o => o.id === id) || null;
    }

    getSelectedObjects() {
      return this.selectedIds.map(id => this.getObject(id)).filter(Boolean);
    }

    selectObject(id, additive = false) {
      const obj = this.getObject(id);
      if (!obj || !this.isLayerEditable(obj.layerId)) return;
      const idsToAdd = obj.groupId
        ? this.objects.filter(o => o.groupId === obj.groupId && this.isLayerEditable(o.layerId)).map(o => o.id)
        : [id];
      if (additive) {
        const set = new Set(this.selectedIds);
        const allPresent = idsToAdd.every(x => set.has(x));
        idsToAdd.forEach(x => allPresent ? set.delete(x) : set.add(x));
        this.selectedIds = Array.from(set);
      } else {
        this.selectedIds = idsToAdd;
      }
      this.render();
      this.onChange();
    }

    clearSelection() {
      this.selectedIds = [];
      this.render();
      this.onChange();
    }

    selectAll() {
      this.selectedIds = this.objects.filter(o => this.isLayerEditable(o.layerId)).map(o => o.id);
      this.render();
      this.onChange();
    }

    // ========================================================================
    // EDITING, TRANSFORM, ALIGN, DISTRIBUTE, GROUP, ORDER
    // ========================================================================
    updateSelected(patch, recordHistory = true) {
      const sel = this.getSelectedObjects();
      if (!sel.length) return;
      for (const obj of sel) {
        Object.keys(patch).forEach(k => {
          if (patch[k] && typeof patch[k] === 'object' && !Array.isArray(patch[k]) && obj[k] && typeof obj[k] === 'object') {
            obj[k] = Object.assign({}, obj[k], patch[k]);
          } else {
            obj[k] = patch[k];
          }
        });
      }
      if (recordHistory) this._pushHistory();
      this.render();
      this.onChange();
    }

    deleteSelected() {
      if (!this.selectedIds.length) return;
      const set = new Set(this.selectedIds);
      this.objects = this.objects.filter(o => !set.has(o.id));
      this.selectedIds = [];
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus('Đã xóa đối tượng đã chọn.');
    }

    duplicateSelected(dx = 20, dy = 20) {
      const sel = this.getSelectedObjects();
      if (!sel.length) return [];
      const newGroupMap = {};
      const clones = sel.map(o => {
        const c = deepClone(o);
        c.id = uid(c.type);
        c.name = o.name + ' (Bản sao)';
        if (c.groupId) {
          if (!newGroupMap[c.groupId]) newGroupMap[c.groupId] = uid('grp');
          c.groupId = newGroupMap[c.groupId];
        }
        this._translateObject(c, dx, dy);
        return c;
      });
      this.objects.push(...clones);
      this.selectedIds = clones.map(c => c.id);
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus(`Đã nhân bản ${clones.length} đối tượng (Ctrl+D).`);
      return clones;
    }

    _translateObject(obj, dx, dy) {
      obj.x = (obj.x || 0) + dx;
      obj.y = (obj.y || 0) + dy;
      if (obj.type === 'line') {
        obj.x2 = (obj.x2 || 0) + dx;
        obj.y2 = (obj.y2 || 0) + dy;
      } else if (obj.type === 'curve') {
        obj.x2 += dx; obj.y2 += dy; obj.cx += dx; obj.cy += dy;
      } else if ((obj.type === 'bezier' || obj.type === 'freehand') && Array.isArray(obj.points)) {
        obj.points.forEach(p => {
          p.x += dx; p.y += dy;
          if (p.in) { p.in[0] += dx; p.in[1] += dy; }
          if (p.out) { p.out[0] += dx; p.out[1] += dy; }
        });
      } else if (obj.type === 'boolean' && Array.isArray(obj.rings)) {
        obj.rings = obj.rings.map(r => r.map(p => [p[0] + dx, p[1] + dy]));
      }
    }

    getObjectBounds(obj) {
      if (obj.type === 'line') {
        const minX = Math.min(obj.x, obj.x2), maxX = Math.max(obj.x, obj.x2);
        const minY = Math.min(obj.y, obj.y2), maxY = Math.max(obj.y, obj.y2);
        return { x: minX, y: minY, w: Math.max(4, maxX - minX), h: Math.max(4, maxY - minY) };
      }
      if (obj.type === 'curve') {
        const xs = [obj.x, obj.cx, obj.x2], ys = [obj.y, obj.cy, obj.y2];
        const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
        return { x: minX, y: minY, w: Math.max(8, maxX - minX), h: Math.max(8, maxY - minY) };
      }
      if ((obj.type === 'bezier' || obj.type === 'freehand') && obj.points && obj.points.length) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        obj.points.forEach(p => {
          if (p.x < minX) minX = p.x; if (p.y < minY) minY = p.y;
          if (p.x > maxX) maxX = p.x; if (p.y > maxY) maxY = p.y;
        });
        return { x: minX, y: minY, w: Math.max(8, maxX - minX), h: Math.max(8, maxY - minY) };
      }
      if (obj.type === 'boolean' && obj.rings && global.CodeHubVectorBool) {
        const b = global.CodeHubVectorBool.ringsBounds(obj.rings);
        return { x: b.minX, y: b.minY, w: Math.max(8, b.w), h: Math.max(8, b.h) };
      }
      if (obj.type === 'text') {
        const fs = obj.fontSize || 32;
        const estW = Math.max(40, (obj.text || 'Text').length * fs * 0.62);
        const estH = fs * 1.25;
        return { x: obj.x, y: obj.y - fs * 0.92, w: estW, h: estH };
      }
      return { x: obj.x || 0, y: obj.y || 0, w: Math.max(4, obj.w || 80), h: Math.max(4, obj.h || 60) };
    }

    groupSelected() {
      const sel = this.getSelectedObjects();
      if (sel.length < 2) { this.onStatus('Chọn ít nhất 2 đối tượng để nhóm (Group).'); return; }
      const gid = uid('grp');
      sel.forEach(o => { o.groupId = gid; });
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus(`Đã nhóm ${sel.length} đối tượng (Ctrl+G).`);
    }

    ungroupSelected() {
      const sel = this.getSelectedObjects();
      if (!sel.length) return;
      sel.forEach(o => { o.groupId = null; });
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus('Đã bỏ nhóm đối tượng (Ctrl+U).');
    }

    reorderSelected(mode) {
      if (!this.selectedIds.length) return;
      const set = new Set(this.selectedIds);
      if (mode === 'front') {
        const rest = this.objects.filter(o => !set.has(o.id));
        const moved = this.objects.filter(o => set.has(o.id));
        this.objects = rest.concat(moved);
      } else if (mode === 'back') {
        const rest = this.objects.filter(o => !set.has(o.id));
        const moved = this.objects.filter(o => set.has(o.id));
        this.objects = moved.concat(rest);
      } else if (mode === 'forward') {
        for (let i = this.objects.length - 2; i >= 0; i--) {
          if (set.has(this.objects[i].id) && !set.has(this.objects[i + 1].id)) {
            [this.objects[i], this.objects[i + 1]] = [this.objects[i + 1], this.objects[i]];
          }
        }
      } else if (mode === 'backward') {
        for (let i = 1; i < this.objects.length; i++) {
          if (set.has(this.objects[i].id) && !set.has(this.objects[i - 1].id)) {
            [this.objects[i], this.objects[i - 1]] = [this.objects[i - 1], this.objects[i]];
          }
        }
      }
      this._pushHistory();
      this.render();
      this.onChange();
    }

    alignSelected(mode) {
      const sel = this.getSelectedObjects();
      if (!sel.length) return;
      if (mode === 'page') {
        // Center selection bounding box to page (P)
        const boxes = sel.map(o => this.getObjectBounds(o));
        const minX = Math.min(...boxes.map(b => b.x));
        const minY = Math.min(...boxes.map(b => b.y));
        const maxX = Math.max(...boxes.map(b => b.x + b.w));
        const maxY = Math.max(...boxes.map(b => b.y + b.h));
        const dx = (this.docWidth / 2) - (minX + maxX) / 2;
        const dy = (this.docHeight / 2) - (minY + maxY) / 2;
        sel.forEach(o => this._translateObject(o, dx, dy));
      } else {
        // Anchor = last selected object (or page if only 1 selected)
        const anchor = sel.length > 1
          ? this.getObjectBounds(sel[sel.length - 1])
          : { x: 0, y: 0, w: this.docWidth, h: this.docHeight };
        for (const o of sel) {
          const b = this.getObjectBounds(o);
          let dx = 0, dy = 0;
          if (mode === 'left') dx = anchor.x - b.x;
          else if (mode === 'right') dx = (anchor.x + anchor.w) - (b.x + b.w);
          else if (mode === 'centerH') dx = (anchor.x + anchor.w / 2) - (b.x + b.w / 2);
          else if (mode === 'top') dy = anchor.y - b.y;
          else if (mode === 'bottom') dy = (anchor.y + anchor.h) - (b.y + b.h);
          else if (mode === 'centerV') dy = (anchor.y + anchor.h / 2) - (b.y + b.h / 2);
          if (dx || dy) this._translateObject(o, dx, dy);
        }
      }
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus(`Đã căn chỉnh (${mode}).`);
    }

    distributeSelected(axis) {
      const sel = this.getSelectedObjects();
      if (sel.length < 3) { this.onStatus('Chọn ít nhất 3 đối tượng để phân bố đều (Distribute).'); return; }
      const items = sel.map(o => ({ o, b: this.getObjectBounds(o) }));
      if (axis === 'h') {
        items.sort((a, b) => a.b.x - b.b.x);
        const first = items[0].b.x;
        const lastRight = items[items.length - 1].b.x + items[items.length - 1].b.w;
        const totalW = items.reduce((s, it) => s + it.b.w, 0);
        const gap = ((lastRight - first) - totalW) / (items.length - 1);
        let cur = first;
        for (const it of items) {
          this._translateObject(it.o, cur - it.b.x, 0);
          cur += it.b.w + gap;
        }
      } else {
        items.sort((a, b) => a.b.y - b.b.y);
        const first = items[0].b.y;
        const lastBot = items[items.length - 1].b.y + items[items.length - 1].b.h;
        const totalH = items.reduce((s, it) => s + it.b.h, 0);
        const gap = ((lastBot - first) - totalH) / (items.length - 1);
        let cur = first;
        for (const it of items) {
          this._translateObject(it.o, 0, cur - it.b.y);
          cur += it.b.h + gap;
        }
      }
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus('Đã phân bố khoảng cách đều (Distribute Spacing).');
    }

    // ========================================================================
    // REAL VECTOR BOOLEAN OPERATIONS + BLEND + POWERCLIP
    // ========================================================================
    applyBoolean(op) {
      const B = global.CodeHubVectorBool;
      if (!B) return false;
      const sel = this.getSelectedObjects();
      if (op === 'breakApart') {
        if (sel.length !== 1 || sel[0].type !== 'boolean' || !sel[0].rings || sel[0].rings.length < 2) {
          this.onStatus('Chọn 1 đối tượng đã Combine/Exclusion (có ≥ 2 đường con) để Break Apart.');
          return false;
        }
        const orig = sel[0];
        this.objects = this.objects.filter(o => o.id !== orig.id);
        const created = orig.rings.map((ring, idx) => {
          const b = B.ringsBounds([ring]);
          const o = this.createBaseObject('boolean', {
            name: orig.name + ' #' + (idx + 1),
            layerId: orig.layerId,
            rings: [ring],
            fillRule: 'nonzero',
            x: b.minX, y: b.minY, w: b.w, h: b.h,
            fill: orig.fill, fill2: orig.fill2, fillType: orig.fillType,
            stroke: orig.stroke, strokeWidth: orig.strokeWidth
          });
          this.objects.push(o);
          return o.id;
        });
        this.selectedIds = created;
        this._pushHistory();
        this.render();
        this.onChange();
        this.onStatus(`Break Apart thành công thành ${created.length} đối tượng độc lập!`);
        return true;
      }

      if (sel.length < 2) {
        this.onStatus('Giữ Shift chọn ít nhất 2 hình vector để thực hiện phép toán Boolean.');
        return false;
      }
      let accRings = B.shapeToRings(sel[0]);
      if (!accRings.length) { this.onStatus('Đối tượng đầu tiên không phải hình khép kín vector.'); return false; }
      let fillRule = 'evenodd';
      for (let i = 1; i < sel.length; i++) {
        const rB = B.shapeToRings(sel[i]);
        if (!rB.length) continue;
        const res = B.booleanOp(accRings, rB, op);
        accRings = res.rings;
        fillRule = res.fillRule;
      }
      if (!accRings.length) {
        this.onStatus(`Phép ${op.toUpperCase()} cho kết quả rỗng (hai hình không chồng lấn phù hợp).`);
        return false;
      }
      const target = sel[sel.length - 1];
      const b = B.ringsBounds(accRings);
      const newObj = this.createBaseObject('boolean', {
        name: `Vector ${op.toUpperCase()}`,
        layerId: target.layerId,
        rings: accRings,
        fillRule,
        x: b.minX, y: b.minY, w: b.w, h: b.h,
        fillType: target.fillType,
        fill: target.fill,
        fill2: target.fill2,
        gradAngle: target.gradAngle,
        stroke: target.stroke,
        strokeWidth: target.strokeWidth,
        opacity: target.opacity
      });
      const removeSet = new Set(sel.map(o => o.id));
      if (op === 'intersect') {
        // Keep original shapes on Intersect? Keep target + add result or replace cleanly: add result on top!
        this.objects.push(newObj);
      } else {
        this.objects = this.objects.filter(o => !removeSet.has(o.id));
        this.objects.push(newObj);
      }
      this.selectedIds = [newObj.id];
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus(`Đã tạo hình vector thật bằng phép ${op.toUpperCase()} (${accRings.reduce((s, r) => s + r.length, 0)} đỉnh).`);
      return true;
    }

    applyBlend(steps = 6) {
      const sel = this.getSelectedObjects();
      if (sel.length !== 2) {
        this.onStatus('Giữ Shift chọn đúng 2 đối tượng để tạo chuỗi hòa chuyển hình (Blend).');
        return false;
      }
      const [a, b] = sel;
      const ba = this.getObjectBounds(a), bb = this.getObjectBounds(b);
      const gid = uid('blend');
      const created = [];
      for (let i = 1; i <= steps; i++) {
        const t = i / (steps + 1);
        const w = ba.w + (bb.w - ba.w) * t;
        const h = ba.h + (bb.h - ba.h) * t;
        const x = (ba.x + ba.w / 2) + ((bb.x + bb.w / 2) - (ba.x + ba.w / 2)) * t - w / 2;
        const y = (ba.y + ba.h / 2) + ((bb.y + bb.h / 2) - (ba.y + ba.h / 2)) * t - h / 2;
        const rot = (a.rotation || 0) + ((b.rotation || 0) - (a.rotation || 0)) * t;
        const col = lerpColor(a.fill || '#10B981', b.fill || '#0F172A', t);
        const mid = this.createBaseObject(a.type === 'ellipse' && b.type === 'ellipse' ? 'ellipse' : 'rect', {
          name: `Blend #${i}`,
          layerId: a.layerId,
          groupId: gid,
          x, y, w, h,
          rx: a.type === 'ellipse' || b.type === 'ellipse' ? Math.round((Math.min(w, h) / 2) * (b.type === 'ellipse' ? t : 1 - t)) : Math.round((a.rx || 0) + ((b.rx || 0) - (a.rx || 0)) * t),
          rotation: rot,
          fillType: 'solid',
          fill: col,
          stroke: a.stroke,
          strokeWidth: a.strokeWidth,
          opacity: (a.opacity || 1) + ((b.opacity || 1) - (a.opacity || 1)) * t
        });
        this.objects.push(mid);
        created.push(mid.id);
      }
      this.selectedIds = created;
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus(`Đã tạo hiệu ứng Blend gồm ${steps} bước trung gian.`);
      return true;
    }

    applyPowerClip() {
      const sel = this.getSelectedObjects();
      if (sel.length !== 2) {
        this.onStatus('Chọn đối tượng nội dung trước, giữ Shift chọn khung vector (hình tròn/sao/chữ nhật) sau rồi nhấn PowerClip.');
        return false;
      }
      const content = sel[0], frame = sel[1];
      if (!['rect', 'ellipse', 'polygon', 'star'].includes(frame.type)) {
        this.onStatus('Khung PowerClip cần là hình chữ nhật, hình tròn, đa giác hoặc ngôi sao.');
        return false;
      }
      content.clipFrame = {
        type: frame.type, x: frame.x, y: frame.y, w: frame.w, h: frame.h,
        rx: frame.rx || 0, sides: frame.sides || 5, stroke: frame.stroke || '#10B981', strokeWidth: Math.max(2, frame.strokeWidth || 2)
      };
      // Remove standalone frame object now that it clips content
      this.objects = this.objects.filter(o => o.id !== frame.id);
      this.selectedIds = [content.id];
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus('Đã lồng đối tượng vào khung PowerClip! (Nhấn Extract để tách lại bất cứ lúc nào)');
      return true;
    }

    extractPowerClip() {
      const sel = this.getSelectedObjects();
      let count = 0;
      for (const o of sel) {
        if (o.clipFrame) {
          o.clipFrame = null;
          count++;
        }
      }
      if (!count) { this.onStatus('Đối tượng đang chọn không có khung PowerClip.'); return false; }
      this._pushHistory();
      this.render();
      this.onChange();
      this.onStatus('Đã giải phóng nội dung khỏi khung PowerClip (Extract Contents).');
      return true;
    }

    // ========================================================================
    // GUIDELINES, ZOOM, PAN, IMPORT, EXPORT, LOAD/SAVE JSON
    // ========================================================================
    addGuideline(axis, pos) {
      const p = pos != null ? pos : (axis === 'x' ? Math.round(this.docWidth / 2) : Math.round(this.docHeight / 2));
      this.guidelines.push({ id: uid('guide'), axis, pos: p });
      this._pushHistory();
      this.render();
      this.onChange();
    }

    clearGuidelines() {
      this.guidelines = [];
      this._pushHistory();
      this.render();
      this.onChange();
    }

    setZoom(z) {
      this.zoom = clamp(z, 0.25, 4);
      this.render();
      this.onChange();
    }

    resetView() {
      this.zoom = 1; this.panX = 0; this.panY = 0;
      this.render();
      this.onChange();
    }

    loadDocument(docObj, announce) {
      if (!docObj) return;
      this.docWidth = docObj.docWidth || 900;
      this.docHeight = docObj.docHeight || 580;
      this.bgColor = docObj.bgColor || '#FFFFFF';
      this.layers = Array.isArray(docObj.layers) && docObj.layers.length
        ? deepClone(docObj.layers)
        : [
            { id: 'layer_bg', name: 'Layer 1 – Nền', visible: true, locked: false },
            { id: 'layer_gfx', name: 'Layer 2 – Đồ họa', visible: true, locked: false },
            { id: 'layer_txt', name: 'Layer 3 – Văn bản', visible: true, locked: false }
          ];
      this.activeLayerId = docObj.activeLayerId || this.layers[this.layers.length - 1].id;
      this.objects = deepClone(docObj.objects || []);
      this.guidelines = deepClone(docObj.guidelines || []);
      this.selectedIds = [];
      this._pushHistory();
      this.render();
      this.onChange();
      if (announce) this.onStatus(announce);
    }

    exportJSON() {
      return JSON.stringify({
        format: 'codehub-coreldraw-lab-v1',
        exportedAt: new Date().toISOString(),
        ...this._snapshot()
      }, null, 2);
    }

    importImageDataUrl(dataUrl, name) {
      const obj = this.createBaseObject('image', {
        name: name || 'Ảnh nhập vào',
        href: dataUrl,
        x: Math.round(this.docWidth / 2 - 140),
        y: Math.round(this.docHeight / 2 - 100),
        w: 280,
        h: 200,
        fillType: 'none',
        stroke: 'none',
        strokeWidth: 0
      });
      this.addObject(obj, true);
      this.onStatus(`Đã nhập hình ảnh "${obj.name}" vào bản thiết kế.`);
    }

    importSvgText(svgText, name) {
      const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
      const obj = this.createBaseObject('image', {
        name: name || 'SVG nhập vào',
        href: encoded,
        x: Math.round(this.docWidth / 2 - 130),
        y: Math.round(this.docHeight / 2 - 100),
        w: 260,
        h: 200,
        fillType: 'none',
        stroke: 'none',
        strokeWidth: 0
      });
      this.addObject(obj, true);
      this.onStatus(`Đã nhập đồ họa SVG "${obj.name}" vào bản thiết kế.`);
    }

    exportSVGString() {
      const inner = this._buildSceneSvgMarkup(false);
      return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="${SVG_NS}" xmlns:xlink="${XLINK_NS}" viewBox="0 0 ${this.docWidth} ${this.docHeight}" width="${this.docWidth}" height="${this.docHeight}">\n${inner}\n</svg>`;
    }

    exportRasterDataUrl(mime = 'image/png', scale = 2, cb) {
      const svgStr = this.exportSVGString();
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(this.docWidth * scale);
        canvas.height = Math.round(this.docHeight * scale);
        const ctx = canvas.getContext('2d');
        if (mime === 'image/jpeg') {
          ctx.fillStyle = this.bgColor || '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        cb(canvas.toDataURL(mime, 0.94));
      };
      img.onerror = () => { URL.revokeObjectURL(url); cb(null); };
      img.src = url;
    }

    // ========================================================================
    // TECHNICAL AUTO-RUBRIC EVALUATION (Measurable properties only!)
    // ========================================================================
    evaluateDesign(spec) {
      const objs = this.objects;
      const types = new Set(objs.map(o => o.type));
      const usedLayers = new Set(objs.map(o => o.layerId));
      const textObjs = objs.filter(o => o.type === 'text');
      const colors = new Set();
      objs.forEach(o => { if (o.fill && o.fillType !== 'none') colors.add(o.fill.toUpperCase()); });
      const hasEffect = objs.some(o =>
        (o.shadow && o.shadow.enabled) || (o.extrude && o.extrude.enabled) ||
        (o.contour && o.contour.enabled) || o.fillType === 'linear' || o.fillType === 'radial' ||
        o.clipFrame || o.type === 'boolean' || (o.textPath && o.textPath !== 'none')
      );
      const inBoundsCount = objs.filter(o => {
        const b = this.getObjectBounds(o);
        return b.x >= -10 && b.y >= -10 && (b.x + b.w) <= this.docWidth + 10 && (b.y + b.h) <= this.docHeight + 10;
      }).length;
      const boundsRatio = objs.length ? inBoundsCount / objs.length : 0;

      const minObjs = (spec && spec.minObjects) || 4;
      const needText = spec ? spec.requireText !== false : true;
      const minLayers = (spec && spec.minLayers) || 2;

      const checks = [
        { name: 'Đáp ứng số lượng thành phần tối thiểu', pass: objs.length >= minObjs, detail: `${objs.length}/${minObjs} đối tượng vector` },
        { name: 'Phân bố nội dung gọn trong khung thiết kế (Bố cục)', pass: objs.length > 0 && boundsRatio >= 0.85, detail: `${Math.round(boundsRatio * 100)}% đối tượng nằm gọn trong trang` },
        { name: 'Kiểm soát bảng màu hài hòa (1–6 màu chủ đạo)', pass: colors.size >= 1 && colors.size <= 7, detail: `Đang dùng ${colors.size} sắc màu nền` },
        { name: 'Có thành phần Typography / Văn bản rõ ràng', pass: !needText || textObjs.length >= 1, detail: `${textObjs.length} đối tượng văn bản` },
        { name: 'Đa dạng công cụ & hiệu ứng đồ họa', pass: types.size >= 2 || hasEffect, detail: `${types.size} loại đối tượng • Hiệu ứng/Boolean: ${hasEffect ? 'Có' : 'Chưa'}` },
        { name: 'Tổ chức phân tầng Layer khoa học', pass: usedLayers.size >= Math.min(minLayers, this.layers.length), detail: `Sử dụng ${usedLayers.size}/${this.layers.length} Layer` }
      ];
      const passed = checks.filter(c => c.pass).length;
      return {
        passed,
        total: checks.length,
        percent: Math.round((passed / checks.length) * 100),
        checks,
        disclaimer: 'Lưu ý đánh giá minh bạch: Hệ thống tự động chỉ kiểm tra các tiêu chí kỹ thuật đo lường được từ tọa độ hình học và thuộc tính đối tượng; chất lượng thẩm mỹ và tính sáng tạo cần được đánh giá thêm bởi người học và giáo viên.'
      };
    }

    // ========================================================================
    // SVG RENDERING ENGINE
    // ========================================================================
    _buildObjectShapePath(obj) {
      if (obj.type === 'rect') {
        return `<rect x="${obj.x}" y="${obj.y}" width="${obj.w}" height="${obj.h}" rx="${obj.rx || 0}"/>`;
      }
      if (obj.type === 'ellipse') {
        return `<ellipse cx="${obj.x + obj.w / 2}" cy="${obj.y + obj.h / 2}" rx="${obj.w / 2}" ry="${obj.h / 2}"/>`;
      }
      if (obj.type === 'polygon' || obj.type === 'star') {
        const rings = global.CodeHubVectorBool ? global.CodeHubVectorBool.shapeToRings(Object.assign({}, obj, { rotation: 0, flipX: false, flipY: false })) : [];
        if (rings.length) {
          const pts = rings[0].map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          return `<polygon points="${pts}"/>`;
        }
      }
      if (obj.type === 'boolean' && Array.isArray(obj.rings) && global.CodeHubVectorBool) {
        return `<path d="${global.CodeHubVectorBool.ringsToSvgPath(obj.rings)}" fill-rule="${obj.fillRule || 'evenodd'}"/>`;
      }
      return '';
    }

    _renderSingleObjectSvg(obj, defsArr) {
      const b = this.getObjectBounds(obj);
      const cx = b.x + b.w / 2, cy = b.y + b.h / 2;

      // Fill definition
      let fillAttr = obj.fillType === 'none' ? 'none' : (obj.fill || '#10B981');
      if (obj.fillType === 'linear') {
        const gid = 'lg_' + obj.id;
        const rad = ((obj.gradAngle || 135) * Math.PI) / 180;
        const x1 = 50 - Math.cos(rad) * 50, y1 = 50 - Math.sin(rad) * 50;
        const x2 = 50 + Math.cos(rad) * 50, y2 = 50 + Math.sin(rad) * 50;
        defsArr.push(`<linearGradient id="${gid}" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%"><stop offset="0%" stop-color="${obj.fill || '#10B981'}"/><stop offset="100%" stop-color="${obj.fill2 || '#0F172A'}"/></linearGradient>`);
        fillAttr = `url(#${gid})`;
      } else if (obj.fillType === 'radial') {
        const gid = 'rg_' + obj.id;
        defsArr.push(`<radialGradient id="${gid}" cx="38%" cy="35%" r="68%"><stop offset="0%" stop-color="${obj.fill || '#10B981'}"/><stop offset="100%" stop-color="${obj.fill2 || '#0F172A'}"/></radialGradient>`);
        fillAttr = `url(#${gid})`;
      }

      // Filter (Drop Shadow + Gaussian Blur)
      let filterAttr = '';
      const hasShadow = obj.shadow && obj.shadow.enabled;
      const hasBlur = obj.blur && obj.blur > 0;
      if (hasShadow || hasBlur) {
        const fid = 'flt_' + obj.id;
        const parts = [];
        if (hasBlur) parts.push(`<feGaussianBlur stdDeviation="${obj.blur / 2}"/>`);
        if (hasShadow) parts.push(`<feDropShadow dx="${obj.shadow.dx || 6}" dy="${obj.shadow.dy || 8}" stdDeviation="${(obj.shadow.blur || 10) / 2}" flood-color="${obj.shadow.color || '#020617'}" flood-opacity="${obj.shadow.opacity != null ? obj.shadow.opacity : 0.35}"/>`);
        defsArr.push(`<filter id="${fid}" x="-40%" y="-40%" width="180%" height="180%">${parts.join('')}</filter>`);
        filterAttr = ` filter="url(#${fid})"`;
      }

      // PowerClip clipPath
      let clipAttr = '';
      let clipOutline = '';
      if (obj.clipFrame) {
        const cid = 'clp_' + obj.id;
        const cf = obj.clipFrame;
        const frameMarkup = this._buildObjectShapePath(cf);
        defsArr.push(`<clipPath id="${cid}">${frameMarkup}</clipPath>`);
        clipAttr = ` clip-path="url(#${cid})"`;
        clipOutline = `<g fill="none" stroke="${cf.stroke || '#10B981'}" stroke-width="${cf.strokeWidth || 2}" style="pointer-events:none">${frameMarkup}</g>`;
      }

      // Transform
      const transforms = [];
      if (obj.rotation) transforms.push(`rotate(${obj.rotation} ${cx.toFixed(1)} ${cy.toFixed(1)})`);
      if (obj.flipX || obj.flipY) {
        transforms.push(`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${obj.flipX ? -1 : 1} ${obj.flipY ? -1 : 1}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`);
      }
      if (obj.envelope && obj.envelope !== 'none') {
        if (obj.envelope === 'archUp') transforms.push(`translate(${cx} ${cy}) skewX(-12) scale(1.04, 0.94) translate(${-cx} ${-cy})`);
        else if (obj.envelope === 'archDown') transforms.push(`translate(${cx} ${cy}) skewX(12) scale(1.04, 0.94) translate(${-cx} ${-cy})`);
        else if (obj.envelope === 'wave') transforms.push(`translate(${cx} ${cy}) skewY(-8) translate(${-cx} ${-cy})`);
      }
      const tfAttr = transforms.length ? ` transform="${transforms.join(' ')}"` : '';

      const dashAttr = obj.strokeDash === 'dashed' ? ' stroke-dasharray="10,6"' : (obj.strokeDash === 'dotted' ? ' stroke-dasharray="3,5"' : '');
      const paintOrder = obj.behindFill ? ' style="paint-order:stroke fill"' : '';
      const strokeAttr = obj.strokeWidth > 0 && obj.stroke !== 'none'
        ? ` stroke="${obj.stroke || '#0F172A'}" stroke-width="${obj.strokeWidth}" stroke-linejoin="round" stroke-linecap="round"${dashAttr}${paintOrder}`
        : ' stroke="none"';

      let body = '';
      if (obj.type === 'rect') {
        body = `<rect x="${obj.x}" y="${obj.y}" width="${obj.w}" height="${obj.h}" rx="${obj.rx || 0}" fill="${fillAttr}"${strokeAttr}/>`;
      } else if (obj.type === 'ellipse') {
        body = `<ellipse cx="${obj.x + obj.w / 2}" cy="${obj.y + obj.h / 2}" rx="${obj.w / 2}" ry="${obj.h / 2}" fill="${fillAttr}"${strokeAttr}/>`;
      } else if (obj.type === 'polygon' || obj.type === 'star') {
        const rings = global.CodeHubVectorBool ? global.CodeHubVectorBool.shapeToRings(Object.assign({}, obj, { rotation: 0, flipX: false, flipY: false })) : [];
        const pts = rings.length ? rings[0].map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') : '';
        body = `<polygon points="${pts}" fill="${fillAttr}"${strokeAttr}/>`;
      } else if (obj.type === 'boolean' && Array.isArray(obj.rings) && global.CodeHubVectorBool) {
        const d = global.CodeHubVectorBool.ringsToSvgPath(obj.rings);
        body = `<path d="${d}" fill="${fillAttr}" fill-rule="${obj.fillRule || 'evenodd'}"${strokeAttr}/>`;
      } else if (obj.type === 'line') {
        body = `<line x1="${obj.x}" y1="${obj.y}" x2="${obj.x2}" y2="${obj.y2}" stroke="${obj.stroke || '#0F172A'}" stroke-width="${Math.max(1, obj.strokeWidth || 3)}" stroke-linecap="round"${dashAttr}/>`;
      } else if (obj.type === 'curve') {
        body = `<path d="M ${obj.x} ${obj.y} Q ${obj.cx} ${obj.cy} ${obj.x2} ${obj.y2}" fill="none" stroke="${obj.stroke || '#0F172A'}" stroke-width="${Math.max(1, obj.strokeWidth || 3)}" stroke-linecap="round"${dashAttr}/>`;
      } else if ((obj.type === 'bezier' || obj.type === 'freehand') && Array.isArray(obj.points) && obj.points.length >= 2) {
        const pts = obj.points;
        let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1], cur = pts[i];
          if (prev.out || cur.in) {
            const c1 = prev.out || [prev.x, prev.y], c2 = cur.in || [cur.x, cur.y];
            d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${cur.x.toFixed(1)} ${cur.y.toFixed(1)}`;
          } else {
            d += ` L ${cur.x.toFixed(1)} ${cur.y.toFixed(1)}`;
          }
        }
        if (obj.closed) {
          const prev = pts[pts.length - 1], cur = pts[0];
          if (prev.out || cur.in) {
            const c1 = prev.out || [prev.x, prev.y], c2 = cur.in || [cur.x, cur.y];
            d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${cur.x.toFixed(1)} ${cur.y.toFixed(1)} Z`;
          } else d += ' Z';
        }
        const f = obj.closed ? fillAttr : 'none';
        body = `<path d="${d}" fill="${f}"${strokeAttr}/>`;
      } else if (obj.type === 'text') {
        const fs = obj.fontSize || 32;
        const ff = escXml(obj.fontFamily || 'Be Vietnam Pro, sans-serif');
        const fw = obj.fontWeight || '800';
        const fst = obj.fontStyle || 'normal';
        const ls = obj.letterSpacing ? ` letter-spacing="${obj.letterSpacing}"` : '';
        const textStroke = obj.strokeWidth > 0 && obj.stroke !== 'none'
          ? ` stroke="${obj.stroke}" stroke-width="${obj.strokeWidth}" stroke-linejoin="round"${paintOrder}`
          : '';
        if (obj.textPath && obj.textPath !== 'none') {
          const pid = 'tp_' + obj.id;
          const span = Math.max(220, (obj.text || '').length * fs * 0.72);
          const d = obj.textPath === 'arcTop'
            ? `M ${obj.x} ${obj.y} A ${span * 0.55} ${span * 0.45} 0 0 1 ${obj.x + span} ${obj.y}`
            : obj.textPath === 'arcBottom'
            ? `M ${obj.x} ${obj.y} A ${span * 0.55} ${span * 0.45} 0 0 0 ${obj.x + span} ${obj.y}`
            : `M ${obj.x} ${obj.y} Q ${obj.x + span * 0.25} ${obj.y - 48}, ${obj.x + span * 0.5} ${obj.y} T ${obj.x + span} ${obj.y}`;
          defsArr.push(`<path id="${pid}" d="${d}"/>`);
          body = `<text fill="${fillAttr}"${textStroke} font-size="${fs}" font-family="${ff}" font-weight="${fw}" font-style="${fst}"${ls}><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(obj.text || 'Văn bản')}</textPath></text>`;
        } else {
          body = `<text x="${obj.x}" y="${obj.y}" fill="${fillAttr}"${textStroke} font-size="${fs}" font-family="${ff}" font-weight="${fw}" font-style="${fst}"${ls}>${escXml(obj.text || 'Văn bản')}</text>`;
        }
      } else if (obj.type === 'image') {
        body = `<image href="${obj.href}" x="${obj.x}" y="${obj.y}" width="${obj.w}" height="${obj.h}" preserveAspectRatio="xMidYMid slice"/>`;
      }

      // Contour effect (Outside / Inside rings)
      let contourMarkup = '';
      if (obj.contour && obj.contour.enabled && ['rect', 'ellipse'].includes(obj.type)) {
        const steps = clamp(obj.contour.steps || 2, 1, 5);
        const off = clamp(obj.contour.offset || 8, 2, 30);
        const cCol = obj.contour.color || '#0D9488';
        for (let i = steps; i >= 1; i--) {
          const delta = (obj.contour.dir === 'inside' ? -1 : 1) * i * off;
          const nw = obj.w + delta * 2, nh = obj.h + delta * 2;
          if (nw < 8 || nh < 8) continue;
          if (obj.type === 'rect') {
            contourMarkup += `<rect x="${obj.x - delta}" y="${obj.y - delta}" width="${nw}" height="${nh}" rx="${Math.max(0, (obj.rx || 0) + delta * 0.4)}" fill="${obj.contour.dir === 'inside' ? 'none' : cCol}" fill-opacity="${0.22 + (steps - i) * 0.1}" stroke="${cCol}" stroke-width="1.8"/>`;
          } else {
            contourMarkup += `<ellipse cx="${obj.x + obj.w / 2}" cy="${obj.y + obj.h / 2}" rx="${nw / 2}" ry="${nh / 2}" fill="${obj.contour.dir === 'inside' ? 'none' : cCol}" fill-opacity="${0.22 + (steps - i) * 0.1}" stroke="${cCol}" stroke-width="1.8"/>`;
          }
        }
      }

      // 3D Extrude depth projection
      let extrudeMarkup = '';
      if (obj.extrude && obj.extrude.enabled) {
        const depth = clamp(obj.extrude.depth || 12, 2, 32);
        const rad = ((obj.extrude.angle || 135) * Math.PI) / 180;
        const stepX = Math.cos(rad), stepY = Math.sin(rad);
        const eCol = obj.extrude.color || '#065F46';
        for (let d = depth; d >= 1; d--) {
          const ex = (d * stepX).toFixed(1), ey = (d * stepY).toFixed(1);
          const solidBody = body.replace(/fill="[^"]*"/g, `fill="${eCol}"`).replace(/stroke="[^"]*"/g, `stroke="${eCol}"`);
          extrudeMarkup += `<g transform="translate(${ex} ${ey})" opacity="${(0.55 + (1 - d / depth) * 0.4).toFixed(2)}">${solidBody}</g>`;
        }
      }

      const contentGroup = obj.contour && obj.contour.dir === 'inside'
        ? `${extrudeMarkup}${body}${contourMarkup}`
        : `${contourMarkup}${extrudeMarkup}${body}`;

      return `<g data-obj-id="${obj.id}" opacity="${obj.opacity != null ? obj.opacity : 1}"${filterAttr}${clipAttr}${tfAttr} style="cursor:${this.tool === 'pick' ? 'move' : this.tool === 'eraser' ? 'crosshair' : 'default'}">${contentGroup}</g>${clipOutline}`;
    }

    _buildSceneSvgMarkup(includeEditorChrome = true) {
      const defs = [];
      if (includeEditorChrome && this.showGrid) {
        defs.push(`<pattern id="lab-grid" width="${this.gridStep}" height="${this.gridStep}" patternUnits="userSpaceOnUse"><path d="M ${this.gridStep} 0 L 0 0 0 ${this.gridStep}" fill="none" stroke="rgba(100,116,139,0.22)" stroke-width="0.8"/></pattern>`);
      }

      const layerChunks = [];
      for (const layer of this.layers) {
        if (!layer.visible) continue;
        const layerObjs = this.objects.filter(o => o.layerId === layer.id);
        const objSvg = layerObjs.map(o => this._renderSingleObjectSvg(o, defs)).join('');
        layerChunks.push(`<g data-layer-id="${layer.id}">${objSvg}</g>`);
      }

      let chrome = '';
      if (includeEditorChrome) {
        // Guidelines
        chrome += this.guidelines.map(g => g.axis === 'x'
          ? `<line x1="${g.pos}" y1="0" x2="${g.pos}" y2="${this.docHeight}" stroke="#06B6D4" stroke-width="1.2" stroke-dasharray="6,4" style="pointer-events:none"/>`
          : `<line x1="0" y1="${g.pos}" x2="${this.docWidth}" y2="${g.pos}" stroke="#06B6D4" stroke-width="1.2" stroke-dasharray="6,4" style="pointer-events:none"/>`
        ).join('');

        // Path draft preview (Bezier / Pen)
        if (this.pathDraft && this.pathDraft.points.length) {
          const pts = this.pathDraft.points;
          let d = `M ${pts[0].x} ${pts[0].y}`;
          for (let i = 1; i < pts.length; i++) {
            const pr = pts[i - 1], cu = pts[i];
            const c1 = pr.out || [pr.x, pr.y], c2 = cu.in || [cu.x, cu.y];
            d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${cu.x} ${cu.y}`;
          }
          if (this.tool === 'pen') {
            const last = pts[pts.length - 1];
            const c1 = last.out || [last.x, last.y];
            d += ` Q ${c1[0]} ${c1[1]}, ${this.cursorDoc.x} ${this.cursorDoc.y}`;
          }
          chrome += `<path d="${d}" fill="none" stroke="#10B981" stroke-width="2.5" stroke-dasharray="5,3" style="pointer-events:none"/>`;
          chrome += pts.map((p, idx) => `<circle cx="${p.x}" cy="${p.y}" r="${idx === 0 ? 6 : 4.5}" fill="${idx === 0 ? '#F59E0B' : '#FFFFFF'}" stroke="#10B981" stroke-width="2"/>`).join('');
        }

        // Selection handles or Shape Tool node handles
        const sel = this.getSelectedObjects();
        if (sel.length && this.tool === 'shape' && sel.length === 1) {
          const o = sel[0];
          if ((o.type === 'bezier' || o.type === 'freehand') && o.points) {
            o.points.forEach((p, idx) => {
              if (p.in) {
                chrome += `<line x1="${p.x}" y1="${p.y}" x2="${p.in[0]}" y2="${p.in[1]}" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3,2"/>`;
                chrome += `<circle data-node-handle="${idx}:in" cx="${p.in[0]}" cy="${p.in[1]}" r="5" fill="#F59E0B" stroke="#0F172A" stroke-width="1.5" style="cursor:grab"/>`;
              }
              if (p.out) {
                chrome += `<line x1="${p.x}" y1="${p.y}" x2="${p.out[0]}" y2="${p.out[1]}" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="3,2"/>`;
                chrome += `<circle data-node-handle="${idx}:out" cx="${p.out[0]}" cy="${p.out[1]}" r="5" fill="#38BDF8" stroke="#0F172A" stroke-width="1.5" style="cursor:grab"/>`;
              }
              chrome += `<rect data-node-pt="${idx}" x="${p.x - 5}" y="${p.y - 5}" width="10" height="10" fill="#FFFFFF" stroke="#10B981" stroke-width="2" style="cursor:move"/>`;
            });
          } else if (o.type === 'curve') {
            chrome += `<line x1="${o.x}" y1="${o.y}" x2="${o.cx}" y2="${o.cy}" stroke="#F59E0B" stroke-dasharray="3,2"/>`;
            chrome += `<line x1="${o.x2}" y1="${o.y2}" x2="${o.cx}" y2="${o.cy}" stroke="#F59E0B" stroke-dasharray="3,2"/>`;
            chrome += `<rect data-curve-pt="p1" x="${o.x-5}" y="${o.y-5}" width="10" height="10" fill="#FFF" stroke="#10B981" stroke-width="2" style="cursor:move"/>`;
            chrome += `<circle data-curve-pt="cp" cx="${o.cx}" cy="${o.cy}" r="6" fill="#F59E0B" stroke="#0F172A" stroke-width="1.5" style="cursor:grab"/>`;
            chrome += `<rect data-curve-pt="p2" x="${o.x2-5}" y="${o.y2-5}" width="10" height="10" fill="#FFF" stroke="#10B981" stroke-width="2" style="cursor:move"/>`;
          } else if (o.type === 'rect') {
            const hx = o.x + Math.min(o.w / 2, Math.max(8, o.rx || 0));
            chrome += `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="none" stroke="#10B981" stroke-dasharray="4,3"/>`;
            chrome += `<circle data-rect-rx="1" cx="${hx}" cy="${o.y}" r="6.5" fill="#F59E0B" stroke="#0F172A" stroke-width="2" style="cursor:ew-resize"/>`;
          }
        } else if (sel.length) {
          const boxes = sel.map(o => this.getObjectBounds(o));
          const minX = Math.min(...boxes.map(b => b.x));
          const minY = Math.min(...boxes.map(b => b.y));
          const maxX = Math.max(...boxes.map(b => b.x + b.w));
          const maxY = Math.max(...boxes.map(b => b.y + b.h));
          const bw = maxX - minX, bh = maxY - minY;
          chrome += `<rect x="${minX}" y="${minY}" width="${bw}" height="${bh}" fill="none" stroke="#10B981" stroke-width="1.5" stroke-dasharray="5,3" style="pointer-events:none"/>`;
          if (sel.length === 1) {
            const handles = [
              ['nw', minX, minY, 'nwse-resize'], ['n', minX + bw / 2, minY, 'ns-resize'], ['ne', maxX, minY, 'nesw-resize'],
              ['e', maxX, minY + bh / 2, 'ew-resize'], ['se', maxX, maxY, 'nwse-resize'], ['s', minX + bw / 2, maxY, 'ns-resize'],
              ['sw', minX, maxY, 'nesw-resize'], ['w', minX, minY + bh / 2, 'ew-resize']
            ];
            handles.forEach(([h, hx, hy, cur]) => {
              chrome += `<rect data-resize="${h}" x="${hx - 4.5}" y="${hy - 4.5}" width="9" height="9" rx="1.5" fill="#FFFFFF" stroke="#059669" stroke-width="2" style="cursor:${cur}"/>`;
            });
            // Rotation handle on top
            chrome += `<line x1="${minX + bw / 2}" y1="${minY}" x2="${minX + bw / 2}" y2="${minY - 24}" stroke="#10B981" stroke-width="1.5"/>`;
            chrome += `<circle data-rotate="1" cx="${minX + bw / 2}" cy="${minY - 26}" r="6" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8" style="cursor:grab"/>`;
          }
        }
      }

      return `<defs>${defs.join('')}</defs>
        <rect x="0" y="0" width="${this.docWidth}" height="${this.docHeight}" fill="${this.bgColor}" stroke="${includeEditorChrome ? '#334155' : 'none'}" stroke-width="1"/>
        ${includeEditorChrome && this.showGrid ? `<rect x="0" y="0" width="${this.docWidth}" height="${this.docHeight}" fill="url(#lab-grid)" style="pointer-events:none"/>` : ''}
        ${layerChunks.join('')}
        ${chrome}`;
    }

    render() {
      if (!this.svgEl) return;
      const vw = this.docWidth / this.zoom;
      const vh = this.docHeight / this.zoom;
      const vx = (this.docWidth - vw) / 2 - this.panX;
      const vy = (this.docHeight - vh) / 2 - this.panY;
      this.svgEl.setAttribute('viewBox', `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
      this.svgEl.innerHTML = this._buildSceneSvgMarkup(true);
      this._renderRulers(vx, vy, vw, vh);
    }

    _renderRulers(vx, vy, vw, vh) {
      if (this.rulerTopEl) {
        const step = vw > 1200 ? 100 : 50;
        const start = Math.floor(vx / step) * step;
        let html = '';
        for (let x = start; x <= vx + vw; x += step) {
          const pct = ((x - vx) / vw) * 100;
          if (pct < -2 || pct > 102) continue;
          html += `<span style="position:absolute;left:${pct.toFixed(2)}%;top:0;height:100%;border-left:1px solid rgba(148,163,184,0.45);padding-left:2px;font-size:9px;line-height:18px;color:#94A3B8;font-family:monospace;pointer-events:none">${x}</span>`;
        }
        this.rulerTopEl.innerHTML = html;
      }
      if (this.rulerLeftEl) {
        const step = vh > 900 ? 100 : 50;
        const start = Math.floor(vy / step) * step;
        let html = '';
        for (let y = start; y <= vy + vh; y += step) {
          const pct = ((y - vy) / vh) * 100;
          if (pct < -2 || pct > 102) continue;
          html += `<span style="position:absolute;top:${pct.toFixed(2)}%;left:0;width:100%;border-top:1px solid rgba(148,163,184,0.45);padding-top:1px;font-size:8px;color:#94A3B8;font-family:monospace;text-align:center;pointer-events:none">${y}</span>`;
        }
        this.rulerLeftEl.innerHTML = html;
      }
    }

    // ========================================================================
    // POINTER & KEYBOARD INTERACTION ENGINE
    // ========================================================================
    _clientToDoc(e) {
      const rect = this.svgEl.getBoundingClientRect();
      const vw = this.docWidth / this.zoom;
      const vh = this.docHeight / this.zoom;
      const vx = (this.docWidth - vw) / 2 - this.panX;
      const vy = (this.docHeight - vh) / 2 - this.panY;
      let x = vx + ((e.clientX - rect.left) / rect.width) * vw;
      let y = vy + ((e.clientY - rect.top) / rect.height) * vh;
      if (this.snapToGrid) {
        x = Math.round(x / this.gridStep) * this.gridStep;
        y = Math.round(y / this.gridStep) * this.gridStep;
      }
      return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
    }

    finishPathDraft(closePath = false) {
      if (!this.pathDraft) return;
      const pts = this.pathDraft.points;
      if (pts.length >= 2) {
        const obj = this.createBaseObject('bezier', {
          name: this.tool === 'pen' ? 'Đường Pen' : 'Đường Bézier',
          points: pts,
          closed: closePath,
          fillType: closePath ? this.defaultStyle.fillType : 'none',
          strokeWidth: Math.max(2, this.defaultStyle.strokeWidth || 2)
        });
        this.pathDraft = null;
        this.addObject(obj, true);
        this.onStatus(closePath ? 'Đã khép kín đường cong vector!' : 'Đã hoàn thành đường cong hở.');
      } else {
        this.pathDraft = null;
        this.render();
      }
    }

    _bindEvents() {
      if (!this.svgEl) return;

      this.svgEl.addEventListener('pointerdown', (e) => {
        if (e.button === 2) return;
        const pt = this._clientToDoc(e);
        this.cursorDoc = pt;

        // Pan tool or middle click
        if (this.tool === 'pan' || e.button === 1) {
          this.interaction = { mode: 'pan', startClient: [e.clientX, e.clientY], startPan: [this.panX, this.panY] };
          return;
        }

        // Shape tool node editing
        if (this.tool === 'shape') {
          const nodePt = e.target.closest('[data-node-pt]');
          const nodeHandle = e.target.closest('[data-node-handle]');
          const curvePt = e.target.closest('[data-curve-pt]');
          const rectRx = e.target.closest('[data-rect-rx]');
          if (nodePt && this.selectedIds.length === 1) {
            this.interaction = { mode: 'nodePt', obj: this.getObject(this.selectedIds[0]), idx: +nodePt.dataset.nodePt };
            return;
          }
          if (nodeHandle && this.selectedIds.length === 1) {
            const [idx, side] = nodeHandle.dataset.nodeHandle.split(':');
            this.interaction = { mode: 'nodeHandle', obj: this.getObject(this.selectedIds[0]), idx: +idx, side };
            return;
          }
          if (curvePt && this.selectedIds.length === 1) {
            this.interaction = { mode: 'curvePt', obj: this.getObject(this.selectedIds[0]), which: curvePt.dataset.curvePt };
            return;
          }
          if (rectRx && this.selectedIds.length === 1) {
            this.interaction = { mode: 'rectRx', obj: this.getObject(this.selectedIds[0]) };
            return;
          }
          const hitObj = e.target.closest('[data-obj-id]');
          if (hitObj) { this.selectObject(hitObj.dataset.objId, false); return; }
          return;
        }

        // Eraser tool
        if (this.tool === 'eraser') {
          const hit = e.target.closest('[data-obj-id]');
          if (hit) {
            const o = this.getObject(hit.dataset.objId);
            if (o && this.isLayerEditable(o.layerId)) {
              this.objects = this.objects.filter(x => x.id !== o.id);
              this.selectedIds = this.selectedIds.filter(id => id !== o.id);
              this._pushHistory();
              this.render();
              this.onChange();
              this.onStatus(`Eraser: Đã xóa "${o.name}".`);
            }
          }
          return;
        }

        // Text tool
        if (this.tool === 'text') {
          const txt = this.createBaseObject('text', {
            x: pt.x, y: pt.y,
            text: 'Học Viện CodeHub',
            fontSize: this.defaultStyle.fontSize,
            fontFamily: this.defaultStyle.fontFamily,
            fontWeight: this.defaultStyle.fontWeight,
            fontStyle: this.defaultStyle.fontStyle,
            fill: this.defaultStyle.fill,
            fillType: 'solid',
            stroke: 'none',
            strokeWidth: 0,
            textPath: 'none'
          });
          this.addObject(txt, true);
          this.setTool('pick');
          this.onStatus('Đã tạo văn bản (chỉnh nội dung & font ở thanh thuộc tính trên).');
          return;
        }

        // Bezier & Pen tools
        if (this.tool === 'bezier' || this.tool === 'pen') {
          if (!this.pathDraft) {
            this.pathDraft = { points: [{ x: pt.x, y: pt.y, in: null, out: null }] };
            this.interaction = { mode: 'bezierDrag', idx: 0 };
            this.render();
          } else {
            const first = this.pathDraft.points[0];
            if (this.pathDraft.points.length >= 3 && Math.hypot(pt.x - first.x, pt.y - first.y) < 14) {
              this.finishPathDraft(true);
              return;
            }
            const idx = this.pathDraft.points.length;
            this.pathDraft.points.push({ x: pt.x, y: pt.y, in: null, out: null });
            this.interaction = { mode: 'bezierDrag', idx };
            this.render();
          }
          return;
        }

        // Pick tool: resize, rotate, or move
        if (this.tool === 'pick') {
          const rHandle = e.target.closest('[data-resize]');
          if (rHandle && this.selectedIds.length === 1) {
            const o = this.getObject(this.selectedIds[0]);
            this.interaction = { mode: 'resize', handle: rHandle.dataset.resize, obj: o, orig: deepClone(o), origBounds: this.getObjectBounds(o), start: pt };
            return;
          }
          const rotHandle = e.target.closest('[data-rotate]');
          if (rotHandle && this.selectedIds.length === 1) {
            const o = this.getObject(this.selectedIds[0]);
            const b = this.getObjectBounds(o);
            this.interaction = { mode: 'rotate', obj: o, cx: b.x + b.w / 2, cy: b.y + b.h / 2 };
            return;
          }
          const hit = e.target.closest('[data-obj-id]');
          if (hit) {
            const id = hit.dataset.objId;
            if (!this.selectedIds.includes(id) || e.shiftKey) {
              this.selectObject(id, e.shiftKey);
            }
            if (this.selectedIds.length) {
              this.interaction = { mode: 'move', last: pt, moved: false };
            }
          } else {
            this.clearSelection();
          }
          return;
        }

        // Drawing tools: rect, ellipse, polygon, star, line, curve, freehand
        if (!this.isLayerEditable(this.activeLayerId)) {
          this.onStatus('Layer hiện tại đang bị khóa hoặc ẩn. Hãy chọn Layer khác!');
          return;
        }

        if (this.tool === 'freehand') {
          const fh = this.createBaseObject('freehand', {
            points: [{ x: pt.x, y: pt.y }],
            closed: false,
            fillType: 'none',
            strokeWidth: Math.max(2, this.defaultStyle.strokeWidth || 3)
          });
          this.objects.push(fh);
          this.selectedIds = [fh.id];
          this.interaction = { mode: 'freehand', obj: fh };
          this.render();
          return;
        }

        if (this.tool === 'line') {
          const ln = this.createBaseObject('line', {
            x: pt.x, y: pt.y, x2: pt.x + 2, y2: pt.y + 2,
            fillType: 'none', strokeWidth: Math.max(2, this.defaultStyle.strokeWidth || 3)
          });
          this.objects.push(ln);
          this.selectedIds = [ln.id];
          this.interaction = { mode: 'drawLine', obj: ln, start: pt };
          this.render();
          return;
        }

        if (this.tool === 'curve') {
          const cv = this.createBaseObject('curve', {
            x: pt.x, y: pt.y, cx: pt.x + 1, cy: pt.y - 30, x2: pt.x + 2, y2: pt.y + 2,
            fillType: 'none', strokeWidth: Math.max(2, this.defaultStyle.strokeWidth || 3)
          });
          this.objects.push(cv);
          this.selectedIds = [cv.id];
          this.interaction = { mode: 'drawCurve', obj: cv, start: pt };
          this.render();
          return;
        }

        if (['rect', 'ellipse', 'polygon', 'star'].includes(this.tool)) {
          const sh = this.createBaseObject(this.tool, {
            x: pt.x, y: pt.y, w: 4, h: 4,
            sides: this.tool === 'star' ? this.defaultStyle.starSpikes : this.defaultStyle.sides,
            innerRatio: 0.44
          });
          this.objects.push(sh);
          this.selectedIds = [sh.id];
          this.interaction = { mode: 'drawBox', obj: sh, start: pt };
          this.render();
        }
      });

      window.addEventListener('pointermove', (e) => {
        if (this.svgEl) {
          const pt = this._clientToDoc(e);
          this.cursorDoc = pt;
          this.onCursorMove(pt.x, pt.y);
          if (this.pathDraft && this.tool === 'pen' && !this.interaction) {
            this.render();
          }
        }
        if (!this.interaction) return;
        const inter = this.interaction;
        const pt = this._clientToDoc(e);

        if (inter.mode === 'pan') {
          const rect = this.svgEl.getBoundingClientRect();
          const scale = (this.docWidth / this.zoom) / rect.width;
          this.panX = inter.startPan[0] + (e.clientX - inter.startClient[0]) * scale;
          this.panY = inter.startPan[1] + (e.clientY - inter.startClient[1]) * scale;
          this.render();
        } else if (inter.mode === 'move') {
          const dx = pt.x - inter.last.x, dy = pt.y - inter.last.y;
          if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
            this.getSelectedObjects().forEach(o => this._translateObject(o, dx, dy));
            inter.last = pt;
            inter.moved = true;
            this.render();
          }
        } else if (inter.mode === 'drawBox') {
          let w = pt.x - inter.start.x, h = pt.y - inter.start.y;
          if (e.ctrlKey || e.shiftKey) {
            const m = Math.max(Math.abs(w), Math.abs(h));
            w = Math.sign(w || 1) * m; h = Math.sign(h || 1) * m;
          }
          inter.obj.x = w >= 0 ? inter.start.x : inter.start.x + w;
          inter.obj.y = h >= 0 ? inter.start.y : inter.start.y + h;
          inter.obj.w = Math.max(4, Math.abs(w));
          inter.obj.h = Math.max(4, Math.abs(h));
          this.render();
        } else if (inter.mode === 'drawLine') {
          let x2 = pt.x, y2 = pt.y;
          if (e.ctrlKey || e.shiftKey) {
            const ang = Math.round(Math.atan2(y2 - inter.start.y, x2 - inter.start.x) / (Math.PI / 12)) * (Math.PI / 12);
            const len = Math.hypot(x2 - inter.start.x, y2 - inter.start.y);
            x2 = inter.start.x + Math.cos(ang) * len;
            y2 = inter.start.y + Math.sin(ang) * len;
          }
          inter.obj.x2 = x2; inter.obj.y2 = y2;
          this.render();
        } else if (inter.mode === 'drawCurve') {
          inter.obj.x2 = pt.x; inter.obj.y2 = pt.y;
          const mx = (inter.start.x + pt.x) / 2, my = (inter.start.y + pt.y) / 2;
          const dx = pt.x - inter.start.x, dy = pt.y - inter.start.y;
          inter.obj.cx = mx - dy * 0.35;
          inter.obj.cy = my + dx * 0.35;
          this.render();
        } else if (inter.mode === 'freehand') {
          const pts = inter.obj.points;
          const last = pts[pts.length - 1];
          if (Math.hypot(pt.x - last.x, pt.y - last.y) >= 5) {
            pts.push({ x: pt.x, y: pt.y });
            this.render();
          }
        } else if (inter.mode === 'bezierDrag' && this.pathDraft) {
          const p = this.pathDraft.points[inter.idx];
          if (Math.hypot(pt.x - p.x, pt.y - p.y) > 4) {
            p.out = [pt.x, pt.y];
            p.in = [2 * p.x - pt.x, 2 * p.y - pt.y];
            this.render();
          }
        } else if (inter.mode === 'resize') {
          const o = inter.obj, ob = inter.origBounds;
          const dx = pt.x - inter.start.x, dy = pt.y - inter.start.y;
          let nx = ob.x, ny = ob.y, nw = ob.w, nh = ob.h;
          if (inter.handle.includes('e')) nw = Math.max(10, ob.w + dx);
          if (inter.handle.includes('s')) nh = Math.max(10, ob.h + dy);
          if (inter.handle.includes('w')) { nw = Math.max(10, ob.w - dx); nx = ob.x + (ob.w - nw); }
          if (inter.handle.includes('n')) { nh = Math.max(10, ob.h - dy); ny = ob.y + (ob.h - nh); }
          if (o.type === 'text') {
            o.fontSize = clamp(Math.round((inter.orig.fontSize || 32) * (nw / ob.w)), 8, 160);
          } else if (o.type === 'boolean' && Array.isArray(inter.orig.rings)) {
            const sx = nw / ob.w, sy = nh / ob.h;
            o.rings = inter.orig.rings.map(r => r.map(p => [nx + (p[0] - ob.x) * sx, ny + (p[1] - ob.y) * sy]));
            o.x = nx; o.y = ny; o.w = nw; o.h = nh;
          } else {
            o.x = nx; o.y = ny; o.w = nw; o.h = nh;
          }
          this.render();
        } else if (inter.mode === 'rotate') {
          let deg = Math.round((Math.atan2(pt.y - inter.cy, pt.x - inter.cx) * 180) / Math.PI + 90);
          if (e.ctrlKey || e.shiftKey) deg = Math.round(deg / 15) * 15;
          inter.obj.rotation = ((deg % 360) + 360) % 360;
          this.render();
        } else if (inter.mode === 'nodePt') {
          const p = inter.obj.points[inter.idx];
          const dx = pt.x - p.x, dy = pt.y - p.y;
          p.x = pt.x; p.y = pt.y;
          if (p.in) { p.in[0] += dx; p.in[1] += dy; }
          if (p.out) { p.out[0] += dx; p.out[1] += dy; }
          this.render();
        } else if (inter.mode === 'nodeHandle') {
          const p = inter.obj.points[inter.idx];
          p[inter.side] = [pt.x, pt.y];
          this.render();
        } else if (inter.mode === 'curvePt') {
          if (inter.which === 'p1') { inter.obj.x = pt.x; inter.obj.y = pt.y; }
          else if (inter.which === 'cp') { inter.obj.cx = pt.x; inter.obj.cy = pt.y; }
          else { inter.obj.x2 = pt.x; inter.obj.y2 = pt.y; }
          this.render();
        } else if (inter.mode === 'rectRx') {
          inter.obj.rx = Math.round(clamp(pt.x - inter.obj.x, 0, Math.min(inter.obj.w, inter.obj.h) / 2));
          this.render();
        }
      });

      window.addEventListener('pointerup', () => {
        if (!this.interaction) return;
        const inter = this.interaction;
        this.interaction = null;
        if (inter.mode === 'bezierDrag') return;
        if (inter.mode === 'drawBox' && inter.obj.w < 6 && inter.obj.h < 6) {
          inter.obj.w = 120; inter.obj.h = inter.obj.type === 'rect' ? 84 : 120;
        }
        if (inter.mode !== 'pan' && (inter.mode !== 'move' || inter.moved)) {
          this._pushHistory();
          this.render();
          this.onChange();
        }
      });

      this.svgEl.addEventListener('dblclick', () => {
        if (this.pathDraft) this.finishPathDraft(false);
      });
    }
  }

  global.CodeHubCorelLab = CodeHubCorelLab;
})(window);
