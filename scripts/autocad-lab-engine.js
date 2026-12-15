/**
 * Học Viện CodeHub - AutoCAD Lab Interactive 2D & 3D Simulation Engine
 * 100% Pure HTML5 Canvas + Vanilla JavaScript (Zero Paid APIs, Zero External Proprietary Dependencies)
 * Lưu ý: Đây là công cụ mô phỏng học tập độc lập của Học viện CodeHub, không phải phần mềm AutoCAD chính thức của Autodesk.
 */
(function (root) {
  'use strict';

  const DEFAULT_LAYERS = [
    { id: '0', name: '0 (Mặc định)', color: '#e2e8f0', linetype: 'continuous', lineweight: 1.5, visible: true, locked: false },
    { id: 'Net_Dam', name: 'Net_Dam (Nét thấy 0.5)', color: '#f8fafc', linetype: 'continuous', lineweight: 2.6, visible: true, locked: false },
    { id: 'Net_Manh', name: 'Net_Manh (Nét mảnh 0.18)', color: '#38bdf8', linetype: 'continuous', lineweight: 1.2, visible: true, locked: false },
    { id: 'Net_Khuat', name: 'Net_Khuat (Nét đứt)', color: '#facc15', linetype: 'dashed', lineweight: 1.6, visible: true, locked: false },
    { id: 'Net_Tam', name: 'Net_Tam (Chấm gạch)', color: '#ef4444', linetype: 'center', lineweight: 1.2, visible: true, locked: false },
    { id: 'Kich_Thuoc', name: 'Kich_Thuoc (DIM)', color: '#4ade80', linetype: 'continuous', lineweight: 1.2, visible: true, locked: false },
    { id: 'Mat_Cat', name: 'Mat_Cat (HATCH)', color: '#f97316', linetype: 'continuous', lineweight: 1.1, visible: true, locked: false },
    { id: 'Noi_That', name: 'Noi_That (Nội thất)', color: '#a78bfa', linetype: 'continuous', lineweight: 1.4, visible: true, locked: false },
    { id: 'Dien_Nuoc', name: 'Dien_Nuoc (MEP)', color: '#22d3ee', linetype: 'continuous', lineweight: 1.8, visible: true, locked: false }
  ];

  // ============================================================================
  // GEOMETRY MATH HELPERS (2D CAD)
  // ============================================================================
  function dist2D(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function pointToSegmentDist(p, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const len2 = dx * dx + dy * dy;
    if (len2 < 1e-9) return dist2D(p, a);
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
    return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
  }

  function lineLineIntersect(p1, p2, p3, p4, segmentOnly = true) {
    const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
    const x3 = p3.x, y3 = p3.y, x4 = p4.x, y4 = p4.y;
    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (Math.abs(denom) < 1e-9) return null;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
    const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / denom;
    if (segmentOnly && (t < -1e-6 || t > 1 + 1e-6 || u < -1e-6 || u > 1 + 1e-6)) return null;
    return { x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1), t, u };
  }

  function lineCircleIntersect(p1, p2, cx, cy, r, segmentOnly = true) {
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const fx = p1.x - cx, fy = p1.y - cy;
    const a = dx * dx + dy * dy;
    if (a < 1e-9) return [];
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    const disc = b * b - 4 * a * c;
    if (disc < 0) return [];
    const sq = Math.sqrt(disc);
    const ts = [(-b - sq) / (2 * a), (-b + sq) / (2 * a)];
    const res = [];
    for (const t of ts) {
      if (!segmentOnly || (t >= -1e-6 && t <= 1 + 1e-6)) {
        res.push({ x: p1.x + t * dx, y: p1.y + t * dy, t });
      }
    }
    return res;
  }

  function circleFrom3Points(p1, p2, p3) {
    const ax = p1.x, ay = p1.y, bx = p2.x, by = p2.y, cx = p3.x, cy = p3.y;
    const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    if (Math.abs(d) < 1e-6) return null;
    const ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d;
    const uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
    const r = Math.hypot(ax - ux, ay - uy);
    const a1 = Math.atan2(ay - uy, ax - ux);
    const a2 = Math.atan2(by - uy, bx - ux);
    const a3 = Math.atan2(cy - uy, cx - ux);
    const norm = a => (a % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const n1 = norm(a1), n2 = norm(a2), n3 = norm(a3);
    const ccw = ((n2 - n1 + Math.PI * 2) % (Math.PI * 2)) < ((n3 - n1 + Math.PI * 2) % (Math.PI * 2));
    return { cx: ux, cy: uy, r, startAngle: a1, endAngle: a3, ccw };
  }

  function entityToSegments(ent) {
    if (ent.type === 'line') return [{ a: { x: ent.x1, y: ent.y1 }, b: { x: ent.x2, y: ent.y2 } }];
    if (ent.type === 'rect') {
      const p1 = { x: ent.x, y: ent.y }, p2 = { x: ent.x + ent.w, y: ent.y };
      const p3 = { x: ent.x + ent.w, y: ent.y + ent.h }, p4 = { x: ent.x, y: ent.y + ent.h };
      return [{ a: p1, b: p2 }, { a: p2, b: p3 }, { a: p3, b: p4 }, { a: p4, b: p1 }];
    }
    if (ent.type === 'pline' || ent.type === 'polygon') {
      const pts = ent.points || [];
      const segs = [];
      for (let i = 0; i < pts.length - 1; i++) segs.push({ a: pts[i], b: pts[i + 1] });
      if ((ent.closed || ent.type === 'polygon') && pts.length > 2) segs.push({ a: pts[pts.length - 1], b: pts[0] });
      return segs;
    }
    return [];
  }

  function mirrorPoint(p, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const l2 = dx * dx + dy * dy;
    if (l2 < 1e-9) return { ...p };
    const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2;
    const projX = a.x + t * dx, projY = a.y + t * dy;
    return { x: 2 * projX - p.x, y: 2 * projY - p.y };
  }

  function rotatePoint(p, c, rad) {
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const dx = p.x - c.x, dy = p.y - c.y;
    return { x: c.x + dx * cos - dy * sin, y: c.y + dx * sin + dy * cos };
  }

  function scalePoint(p, c, factor) {
    return { x: c.x + (p.x - c.x) * factor, y: c.y + (p.y - c.y) * factor };
  }

  function cloneEntity(e) {
    return JSON.parse(JSON.stringify(e));
  }

  function uid() {
    return 'e_' + Math.random().toString(36).slice(2, 10);
  }

  // ============================================================================
  // 2D CAD ENGINE CLASS
  // ============================================================================
  class CodeHubCad2D {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.onLog = options.onLog || (() => {});
      this.onStateChange = options.onStateChange || (() => {});
      this.onCoordChange = options.onCoordChange || (() => {});

      this.layers = JSON.parse(JSON.stringify(DEFAULT_LAYERS));
      this.currentLayer = 'Net_Dam';
      this.entities = [];
      this.selectedIds = new Set();

      this.undoStack = [];
      this.redoStack = [];

      // View transform: world (mm, Y-up) -> screen (px, Y-down)
      this.zoom = 2.6; // px per mm
      this.panX = 280; // screen x of world (0,0)
      this.panY = 340; // screen y of world (0,0)

      // Drafting aids
      this.aids = {
        grid: true,
        gridSpacing: 10,
        snap: false,
        ortho: false,
        polar: true,
        polarAngle: 45,
        osnap: true,
        lwt: true
      };

      // Tool settings
      this.tool = 'select';
      this.stepPoints = [];
      this.cmdState = {};
      this.polygonSides = 6;
      this.polygonMode = 'C'; // 'I' or 'C'
      this.offsetDist = 10;
      this.filletRadius = 15;
      this.chamferDist = 10;
      this.hatchPattern = 'ANSI31';
      this.dimMode = 'linear'; // 'linear' | 'radius' | 'diameter'

      // Pointer & interaction
      this.mouseWorld = { x: 0, y: 0 };
      this.mouseScreen = { x: 0, y: 0 };
      this.snapResult = null;
      this.isPanning = false;
      this.panStart = null;
      this.marquee = null;
      this.spaceDown = false;

      // Reference overlay for practice exercises
      this.ghostEntities = [];
      this.showGhost = true;

      if (this.canvas) {
        this._bindCanvasEvents();
        this.resize();
      }
    }

    resize() {
      if (!this.canvas || !this.canvas.parentElement) return;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(380, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
      this.viewW = w;
      this.viewH = h;
      this.dpr = dpr;
      this.render();
    }

    worldToScreen(wx, wy) {
      return { x: this.panX + wx * this.zoom, y: this.panY - wy * this.zoom };
    }

    screenToWorld(sx, sy) {
      return { x: (sx - this.panX) / this.zoom, y: (this.panY - sy) / this.zoom };
    }

    getLayer(id) {
      return this.layers.find(l => l.id === id) || this.layers[0];
    }

    addLayer(name, color = '#38bdf8', linetype = 'continuous', lineweight = 1.6) {
      const cleanId = name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_-]/g, '') || ('Layer_' + (this.layers.length + 1));
      if (this.layers.some(l => l.id === cleanId)) return false;
      this.layers.push({ id: cleanId, name, color, linetype, lineweight, visible: true, locked: false });
      this.currentLayer = cleanId;
      this.onStateChange();
      this.render();
      return true;
    }

    pushUndo() {
      this.undoStack.push(JSON.stringify(this.entities));
      if (this.undoStack.length > 80) this.undoStack.shift();
      this.redoStack = [];
    }

    undo() {
      if (!this.undoStack.length) { this.onLog('Không còn thao tác để hoàn tác (Undo).', 'warn'); return false; }
      this.redoStack.push(JSON.stringify(this.entities));
      this.entities = JSON.parse(this.undoStack.pop());
      this.selectedIds.clear();
      this.onLog('UNDO: Đã hoàn tác 1 bước.', 'info');
      this.onStateChange();
      this.render();
      return true;
    }

    redo() {
      if (!this.redoStack.length) { this.onLog('Không còn thao tác để khôi phục (Redo).', 'warn'); return false; }
      this.undoStack.push(JSON.stringify(this.entities));
      this.entities = JSON.parse(this.redoStack.pop());
      this.selectedIds.clear();
      this.onLog('REDO: Đã khôi phục 1 bước.', 'info');
      this.onStateChange();
      this.render();
      return true;
    }

    clearDrawing() {
      this.pushUndo();
      this.entities = [];
      this.selectedIds.clear();
      this.cancelTool();
      this.onLog('Đã xóa toàn bộ đối tượng trên vùng vẽ.', 'info');
      this.onStateChange();
      this.render();
    }

    zoomExtents() {
      const all = [...this.entities, ...(this.showGhost ? this.ghostEntities : [])];
      if (!all.length) {
        this.zoom = 2.6;
        this.panX = (this.viewW || 800) * 0.35;
        this.panY = (this.viewH || 540) * 0.68;
        this.render();
        return;
      }
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      const push = (x, y) => { minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); };
      for (const e of all) {
        if (e.type === 'line' || e.type === 'dim') { push(e.x1, e.y1); push(e.x2, e.y2); }
        else if (e.type === 'circle' || e.type === 'arc') { push(e.cx - e.r, e.cy - e.r); push(e.cx + e.r, e.cy + e.r); }
        else if (e.type === 'rect') { push(e.x, e.y); push(e.x + e.w, e.y + e.h); }
        else if (e.type === 'ellipse') { push(e.cx - e.rx, e.cy - e.ry); push(e.cx + e.rx, e.cy + e.ry); }
        else if (e.type === 'pline' || e.type === 'polygon') { (e.points || []).forEach(p => push(p.x, p.y)); }
        else if (e.type === 'text') { push(e.x, e.y); push(e.x + 40, e.y + 12); }
      }
      if (!isFinite(minX)) return;
      const bw = Math.max(20, maxX - minX);
      const bh = Math.max(20, maxY - minY);
      const vw = this.viewW || 800, vh = this.viewH || 540;
      this.zoom = Math.max(0.15, Math.min(20, Math.min((vw - 110) / bw, (vh - 110) / bh)));
      const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      this.panX = vw / 2 - cx * this.zoom;
      this.panY = vh / 2 + cy * this.zoom;
      this.render();
    }

    setTool(toolName) {
      this.tool = toolName;
      this.stepPoints = [];
      this.cmdState = {};
      const prompts = {
        select: 'SELECT: Click hoặc kéo khung chọn đối tượng (Trái→Phải: Window xanh dương | Phải→Trái: Crossing xanh lá).',
        pan: 'PAN: Nhấn giữ chuột trái và kéo để di chuyển vùng nhìn.',
        line: 'LINE: Chọn điểm đầu (hoặc nhập X,Y). Sau đó nhập @ΔX,ΔY hoặc @D<α, gõ C để đóng kín, U để lùi.',
        circle: 'CIRCLE: Chọn tâm đường tròn (sau đó click hoặc nhập bán kính R, hoặc gõ D rồi nhập đường kính).',
        arc: 'ARC: Chọn điểm đầu (Start) → điểm giữa (Second) → điểm cuối (End) của cung tròn.',
        rect: 'RECTANGLE: Chọn góc thứ nhất → chọn góc đối diện (hoặc nhập @Rộng,Cao ví dụ @120,80).',
        polygon: `POLYGON (${this.polygonSides} cạnh, ${this.polygonMode === 'C' ? 'Ngoại tiếp' : 'Nội tiếp'}): Chọn tâm đa giác → nhập bán kính R.`,
        pline: 'PLINE: Chọn lần lượt các đỉnh đa tuyến. Nhấn Enter để kết thúc hoặc gõ C để khép kín.',
        ellipse: 'ELLIPSE: Chọn tâm Elip → nhập/click bán trục ngang Rx → nhập/click bán trục đứng Ry.',
        text: 'TEXT: Chọn vị trí đặt nhãn văn bản rồi nhập nội dung.',
        dim: 'DIMENSION: Chọn điểm 1 → điểm 2 → kéo ra đặt đường kích thước (hoặc click thẳng vào đường tròn để ghi Ø/R!).',
        hatch: `HATCH (${this.hatchPattern}): Click vào bên trong hình kín (Hình chữ nhật, Đường tròn, Đa giác, Polyline kín) để tô vật liệu.`,
        move: 'MOVE: Chọn đối tượng (nếu chưa chọn) → chọn Base Point → chọn Second Point (hoặc nhập @ΔX,ΔY).',
        copy: 'COPY: Chọn đối tượng → chọn Base Point → click liên tiếp các điểm đích (Esc để kết thúc).',
        erase: 'ERASE: Click vào đối tượng muốn xóa (hoặc chọn trước rồi bấm Erase / phím Delete).',
        rotate: 'ROTATE: Chọn đối tượng → chọn tâm xoay → nhập góc xoay (độ, dương = ngược kim đồng hồ) hoặc kéo chuột.',
        scale: 'SCALE: Chọn đối tượng → chọn tâm tỷ lệ → nhập hệ số tỷ lệ (vd: 1.5 hoặc 0.5).',
        mirror: 'MIRROR: Chọn đối tượng → chọn điểm 1 và điểm 2 của trục đối xứng gương.',
        offset: `OFFSET (Khoảng cách d = ${this.offsetDist} mm): Nhập khoảng cách mới hoặc click đối tượng rồi click phía cần tạo song song.`,
        trim: 'TRIM: Click trực tiếp vào đoạn thừa cần cắt bỏ tại giao điểm với đối tượng khác.',
        extend: 'EXTEND: Click gần đầu mút đoạn thẳng muốn kéo dài chạm tới đường biên đối diện.',
        fillet: `FILLET (Bán kính R = ${this.filletRadius} mm): Click lần lượt 2 đoạn thẳng (hoặc góc hình chữ nhật) để bo tròn góc.`,
        chamfer: `CHAMFER (Khoảng cách d = ${this.chamferDist} mm): Click lần lượt 2 đoạn thẳng để vát phẳng góc 45°.`
      };
      if (toolName === 'erase' && this.selectedIds.size > 0) {
        this.deleteSelected();
        this.tool = 'select';
      } else {
        this.onLog(prompts[toolName] || ('Công cụ: ' + toolName.toUpperCase()), 'cmd');
      }
      this.onStateChange();
      this.render();
    }

    cancelTool() {
      this.stepPoints = [];
      this.cmdState = {};
      this.tool = 'select';
      this.selectedIds.clear();
      this.onStateChange();
      this.render();
    }

    // ---- SNAP COMPUTATION ----
    computeSnap(rawWorld, refPt = null) {
      let pt = { x: rawWorld.x, y: rawWorld.y };
      let snapInfo = null;

      // 1. OSNAP (highest priority)
      if (this.aids.osnap && this.tool !== 'pan') {
        const tolWorld = 12 / this.zoom;
        let bestDist = tolWorld;
        const candidates = [];

        for (const e of this.entities) {
          const lay = this.getLayer(e.layer);
          if (!lay.visible) continue;
          if (e.type === 'line') {
            candidates.push({ x: e.x1, y: e.y1, type: 'Endpoint' });
            candidates.push({ x: e.x2, y: e.y2, type: 'Endpoint' });
            candidates.push({ x: (e.x1 + e.x2) / 2, y: (e.y1 + e.y2) / 2, type: 'Midpoint' });
          } else if (e.type === 'circle') {
            candidates.push({ x: e.cx, y: e.cy, type: 'Center' });
            candidates.push({ x: e.cx + e.r, y: e.cy, type: 'Quadrant' });
            candidates.push({ x: e.cx - e.r, y: e.cy, type: 'Quadrant' });
            candidates.push({ x: e.cx, y: e.cy + e.r, type: 'Quadrant' });
            candidates.push({ x: e.cx, y: e.cy - e.r, type: 'Quadrant' });
          } else if (e.type === 'arc') {
            candidates.push({ x: e.cx, y: e.cy, type: 'Center' });
            candidates.push({ x: e.cx + e.r * Math.cos(e.startAngle), y: e.cy + e.r * Math.sin(e.startAngle), type: 'Endpoint' });
            candidates.push({ x: e.cx + e.r * Math.cos(e.endAngle), y: e.cy + e.r * Math.sin(e.endAngle), type: 'Endpoint' });
          } else if (e.type === 'rect') {
            const corners = [{ x: e.x, y: e.y }, { x: e.x + e.w, y: e.y }, { x: e.x + e.w, y: e.y + e.h }, { x: e.x, y: e.y + e.h }];
            corners.forEach(c => candidates.push({ ...c, type: 'Endpoint' }));
            for (let i = 0; i < 4; i++) {
              const a = corners[i], b = corners[(i + 1) % 4];
              candidates.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, type: 'Midpoint' });
            }
            candidates.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, type: 'Center' });
          } else if (e.type === 'pline' || e.type === 'polygon') {
            const pts = e.points || [];
            pts.forEach(p => candidates.push({ x: p.x, y: p.y, type: 'Endpoint' }));
            for (let i = 0; i < pts.length - 1; i++) {
              candidates.push({ x: (pts[i].x + pts[i + 1].x) / 2, y: (pts[i].y + pts[i + 1].y) / 2, type: 'Midpoint' });
            }
          } else if (e.type === 'ellipse') {
            candidates.push({ x: e.cx, y: e.cy, type: 'Center' });
            candidates.push({ x: e.cx + e.rx, y: e.cy, type: 'Quadrant' });
            candidates.push({ x: e.cx - e.rx, y: e.cy, type: 'Quadrant' });
            candidates.push({ x: e.cx, y: e.cy + e.ry, type: 'Quadrant' });
            candidates.push({ x: e.cx, y: e.cy - e.ry, type: 'Quadrant' });
          }
        }

        // Line-line intersections
        const allSegs = [];
        for (const e of this.entities) {
          if (!this.getLayer(e.layer).visible) continue;
          allSegs.push(...entityToSegments(e));
        }
        for (let i = 0; i < allSegs.length && i < 60; i++) {
          for (let j = i + 1; j < allSegs.length && j < 60; j++) {
            const inter = lineLineIntersect(allSegs[i].a, allSegs[i].b, allSegs[j].a, allSegs[j].b, true);
            if (inter) candidates.push({ x: inter.x, y: inter.y, type: 'Intersection' });
          }
        }

        for (const c of candidates) {
          const d = dist2D(rawWorld, c);
          if (d < bestDist) {
            bestDist = d;
            snapInfo = c;
          }
        }
        if (snapInfo) return { x: snapInfo.x, y: snapInfo.y, snap: snapInfo };
      }

      // 2. ORTHO or POLAR constraints relative to refPt
      if (refPt) {
        const dx = pt.x - refPt.x, dy = pt.y - refPt.y;
        const len = Math.hypot(dx, dy);
        if (len > 0.1) {
          if (this.aids.ortho) {
            if (Math.abs(dx) >= Math.abs(dy)) pt.y = refPt.y;
            else pt.x = refPt.x;
          } else if (this.aids.polar) {
            const angDeg = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
            const step = this.aids.polarAngle || 45;
            const nearest = Math.round(angDeg / step) * step;
            if (Math.abs(angDeg - nearest) < 5 || Math.abs(angDeg - nearest - 360) < 5) {
              const rad = nearest * Math.PI / 180;
              pt = { x: refPt.x + len * Math.cos(rad), y: refPt.y + len * Math.sin(rad) };
              snapInfo = { x: pt.x, y: pt.y, type: 'Polar ' + (nearest % 360) + '°', polarRef: refPt };
            }
          }
        }
      }

      // 3. Grid SNAP
      if (this.aids.snap) {
        const s = this.aids.gridSpacing || 10;
        pt.x = Math.round(pt.x / s) * s;
        pt.y = Math.round(pt.y / s) * s;
      }

      return { x: pt.x, y: pt.y, snap: snapInfo };
    }

    // ---- HIT TESTING ----
    hitTestEntity(worldPt, tolWorld) {
      let best = null, bestD = tolWorld;
      for (let i = this.entities.length - 1; i >= 0; i--) {
        const e = this.entities[i];
        const lay = this.getLayer(e.layer);
        if (!lay.visible) continue;
        let d = Infinity;
        if (e.type === 'line') {
          d = pointToSegmentDist(worldPt, { x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 });
        } else if (e.type === 'circle') {
          d = Math.abs(Math.hypot(worldPt.x - e.cx, worldPt.y - e.cy) - e.r);
        } else if (e.type === 'arc') {
          d = Math.abs(Math.hypot(worldPt.x - e.cx, worldPt.y - e.cy) - e.r);
        } else if (e.type === 'rect' || e.type === 'pline' || e.type === 'polygon') {
          for (const seg of entityToSegments(e)) {
            d = Math.min(d, pointToSegmentDist(worldPt, seg.a, seg.b));
          }
        } else if (e.type === 'ellipse') {
          const ang = Math.atan2((worldPt.y - e.cy) / (e.ry || 1), (worldPt.x - e.cx) / (e.rx || 1));
          const px = e.cx + e.rx * Math.cos(ang), py = e.cy + e.ry * Math.sin(ang);
          d = dist2D(worldPt, { x: px, y: py });
        } else if (e.type === 'text') {
          d = dist2D(worldPt, { x: e.x + (e.text.length * 2.5), y: e.y + 3 });
          if (d < tolWorld * 2.5) d = Math.min(d, tolWorld * 0.5);
        } else if (e.type === 'dim') {
          d = pointToSegmentDist(worldPt, { x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 });
        } else if (e.type === 'hatch') {
          const target = this.entities.find(x => x.id === e.targetId);
          if (target && this.isPointInsideClosedEntity(worldPt, target)) d = tolWorld * 0.8;
        }
        if (d < bestD) { bestD = d; best = e; }
      }
      return best;
    }

    isPointInsideClosedEntity(pt, e) {
      if (e.type === 'rect') {
        const minX = Math.min(e.x, e.x + e.w), maxX = Math.max(e.x, e.x + e.w);
        const minY = Math.min(e.y, e.y + e.h), maxY = Math.max(e.y, e.y + e.h);
        return pt.x >= minX && pt.x <= maxX && pt.y >= minY && pt.y <= maxY;
      }
      if (e.type === 'circle') {
        return Math.hypot(pt.x - e.cx, pt.y - e.cy) <= e.r;
      }
      if (e.type === 'ellipse') {
        const nx = (pt.x - e.cx) / (e.rx || 1), ny = (pt.y - e.cy) / (e.ry || 1);
        return nx * nx + ny * ny <= 1;
      }
      if ((e.type === 'polygon' || (e.type === 'pline' && e.closed)) && e.points && e.points.length >= 3) {
        let inside = false;
        const pts = e.points;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const xi = pts[i].x, yi = pts[i].y, xj = pts[j].x, yj = pts[j].y;
          const intersect = ((yi > pt.y) !== (yj > pt.y)) && (pt.x < (xj - xi) * (pt.y - yi) / (yj - yi + 1e-12) + xi);
          if (intersect) inside = !inside;
        }
        return inside;
      }
      return false;
    }

    // ---- ADDING & MODIFYING ENTITIES ----
    addEntity(ent) {
      const lay = this.getLayer(ent.layer || this.currentLayer);
      if (lay.locked) {
        this.onLog(`Layer "${lay.name}" đang bị KHÓA! Hãy mở khóa hoặc chuyển Layer khác.`, 'warn');
        return null;
      }
      this.pushUndo();
      const obj = { id: uid(), layer: ent.layer || this.currentLayer, ...ent };
      this.entities.push(obj);
      this.onStateChange();
      this.render();
      return obj;
    }

    deleteSelected() {
      if (!this.selectedIds.size) return 0;
      let removed = 0;
      const toKeep = [];
      for (const e of this.entities) {
        if (this.selectedIds.has(e.id)) {
          if (this.getLayer(e.layer).locked) {
            this.onLog(`Bỏ qua đối tượng thuộc Layer bị khóa (${e.layer}).`, 'warn');
            toKeep.push(e);
          } else {
            removed++;
          }
        } else {
          toKeep.push(e);
        }
      }
      if (removed > 0) {
        this.pushUndo();
        this.entities = toKeep;
        this.selectedIds.clear();
        this.onLog(`ERASE: Đã xóa ${removed} đối tượng.`, 'info');
        this.onStateChange();
        this.render();
      }
      return removed;
    }

    transformEntity(e, fn) {
      const ne = cloneEntity(e);
      if (ne.type === 'line') {
        const a = fn({ x: ne.x1, y: ne.y1 }), b = fn({ x: ne.x2, y: ne.y2 });
        ne.x1 = a.x; ne.y1 = a.y; ne.x2 = b.x; ne.y2 = b.y;
      } else if (ne.type === 'circle') {
        const c = fn({ x: ne.cx, y: ne.cy });
        const edge = fn({ x: ne.cx + ne.r, y: ne.cy });
        ne.cx = c.x; ne.cy = c.y; ne.r = dist2D(c, edge);
      } else if (ne.type === 'arc') {
        const p1 = fn({ x: ne.cx + ne.r * Math.cos(ne.startAngle), y: ne.cy + ne.r * Math.sin(ne.startAngle) });
        const midAng = ne.ccw
          ? ne.startAngle + (((ne.endAngle - ne.startAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)) / 2
          : ne.startAngle - (((ne.startAngle - ne.endAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)) / 2;
        const p2 = fn({ x: ne.cx + ne.r * Math.cos(midAng), y: ne.cy + ne.r * Math.sin(midAng) });
        const p3 = fn({ x: ne.cx + ne.r * Math.cos(ne.endAngle), y: ne.cy + ne.r * Math.sin(ne.endAngle) });
        const arc = circleFrom3Points(p1, p2, p3);
        if (arc) Object.assign(ne, arc);
      } else if (ne.type === 'rect') {
        const pts = [
          fn({ x: ne.x, y: ne.y }),
          fn({ x: ne.x + ne.w, y: ne.y }),
          fn({ x: ne.x + ne.w, y: ne.y + ne.h }),
          fn({ x: ne.x, y: ne.y + ne.h })
        ];
        // Check if axis-aligned still
        const axisAligned = Math.abs(pts[0].y - pts[1].y) < 1e-4 && Math.abs(pts[1].x - pts[2].x) < 1e-4;
        if (axisAligned) {
          ne.x = Math.min(pts[0].x, pts[2].x);
          ne.y = Math.min(pts[0].y, pts[2].y);
          ne.w = Math.abs(pts[2].x - pts[0].x);
          ne.h = Math.abs(pts[2].y - pts[0].y);
        } else {
          ne.type = 'pline';
          ne.points = pts;
          ne.closed = true;
          delete ne.x; delete ne.y; delete ne.w; delete ne.h;
        }
      } else if (ne.type === 'pline' || ne.type === 'polygon') {
        ne.points = (ne.points || []).map(p => fn(p));
      } else if (ne.type === 'ellipse') {
        const c = fn({ x: ne.cx, y: ne.cy });
        const ex = fn({ x: ne.cx + ne.rx, y: ne.cy });
        const ey = fn({ x: ne.cx, y: ne.cy + ne.ry });
        ne.cx = c.x; ne.cy = c.y; ne.rx = dist2D(c, ex); ne.ry = dist2D(c, ey);
      } else if (ne.type === 'text') {
        const p = fn({ x: ne.x, y: ne.y });
        ne.x = p.x; ne.y = p.y;
      } else if (ne.type === 'dim') {
        const a = fn({ x: ne.x1, y: ne.y1 }), b = fn({ x: ne.x2, y: ne.y2 });
        ne.x1 = a.x; ne.y1 = a.y; ne.x2 = b.x; ne.y2 = b.y;
        if (ne.ox !== undefined) { const o = fn({ x: ne.ox, y: ne.oy }); ne.ox = o.x; ne.oy = o.y; }
      }
      return ne;
    }

    applyTransformToSelected(fn, isCopy = false, label = 'TRANSFORM') {
      if (!this.selectedIds.size) return 0;
      this.pushUndo();
      let count = 0;
      const newOnes = [];
      this.entities = this.entities.map(e => {
        if (!this.selectedIds.has(e.id) || this.getLayer(e.layer).locked) return e;
        count++;
        const transformed = this.transformEntity(e, fn);
        if (isCopy) {
          transformed.id = uid();
          newOnes.push(transformed);
          return e;
        }
        return transformed;
      });
      if (isCopy && newOnes.length) this.entities.push(...newOnes);
      this.onLog(`${label}: Đã áp dụng lên ${count} đối tượng.`, 'info');
      this.onStateChange();
      this.render();
      return count;
    }

    // ---- OFFSET ----
    performOffset(ent, sidePt, dist) {
      if (!ent || dist <= 0) return null;
      if (ent.type === 'line') {
        const dx = ent.x2 - ent.x1, dy = ent.y2 - ent.y1;
        const len = Math.hypot(dx, dy);
        if (len < 1e-6) return null;
        const nx = -dy / len, ny = dx / len;
        const side = (sidePt.x - ent.x1) * nx + (sidePt.y - ent.y1) * ny >= 0 ? 1 : -1;
        return this.addEntity({
          type: 'line', layer: ent.layer,
          x1: ent.x1 + nx * side * dist, y1: ent.y1 + ny * side * dist,
          x2: ent.x2 + nx * side * dist, y2: ent.y2 + ny * side * dist
        });
      }
      if (ent.type === 'circle') {
        const dCenter = Math.hypot(sidePt.x - ent.cx, sidePt.y - ent.cy);
        const newR = dCenter >= ent.r ? ent.r + dist : ent.r - dist;
        if (newR <= 0.5) { this.onLog('OFFSET: Bán kính mới quá nhỏ!', 'warn'); return null; }
        return this.addEntity({ type: 'circle', layer: ent.layer, cx: ent.cx, cy: ent.cy, r: newR });
      }
      if (ent.type === 'rect') {
        const inside = this.isPointInsideClosedEntity(sidePt, ent);
        const d = inside ? dist : -dist;
        const nw = ent.w - 2 * d, nh = ent.h - 2 * d;
        if (nw <= 1 || nh <= 1) { this.onLog('OFFSET: Khoảng cách lớn hơn kích thước hình chữ nhật!', 'warn'); return null; }
        return this.addEntity({ type: 'rect', layer: ent.layer, x: ent.x + d, y: ent.y + d, w: nw, h: nh });
      }
      this.onLog('OFFSET hỗ trợ đối tượng LINE, CIRCLE và RECTANGLE.', 'warn');
      return null;
    }

    // ---- TRIM ----
    performTrim(target, clickPt) {
      if (!target || this.getLayer(target.layer).locked) return false;
      // If rect, explode first into 4 lines so individual sides can be trimmed cleanly
      if (target.type === 'rect') {
        this.pushUndo();
        const segs = entityToSegments(target);
        this.entities = this.entities.filter(e => e.id !== target.id);
        const created = segs.map(s => ({ id: uid(), type: 'line', layer: target.layer, x1: s.a.x, y1: s.a.y, x2: s.b.x, y2: s.b.y }));
        this.entities.push(...created);
        // Find closest line among created
        let best = created[0], bd = Infinity;
        for (const l of created) {
          const d = pointToSegmentDist(clickPt, { x: l.x1, y: l.y1 }, { x: l.x2, y: l.y2 });
          if (d < bd) { bd = d; best = l; }
        }
        target = best;
      }
      if (target.type !== 'line') {
        this.onLog('TRIM: Hãy click vào một đoạn thẳng (LINE) hoặc cạnh hình chữ nhật có giao điểm cắt ngang.', 'warn');
        return false;
      }

      const p1 = { x: target.x1, y: target.y1 }, p2 = { x: target.x2, y: target.y2 };
      const ts = [0, 1];
      for (const other of this.entities) {
        if (other.id === target.id || !this.getLayer(other.layer).visible) continue;
        if (other.type === 'circle' || other.type === 'arc') {
          const hits = lineCircleIntersect(p1, p2, other.cx, other.cy, other.r, true);
          hits.forEach(h => { if (h.t > 1e-4 && h.t < 1 - 1e-4) ts.push(h.t); });
        } else {
          for (const seg of entityToSegments(other)) {
            const hit = lineLineIntersect(p1, p2, seg.a, seg.b, true);
            if (hit && hit.t > 1e-4 && hit.t < 1 - 1e-4) ts.push(hit.t);
          }
        }
      }
      ts.sort((a, b) => a - b);
      // Remove duplicate t
      const uniq = [ts[0]];
      for (let i = 1; i < ts.length; i++) if (ts[i] - uniq[uniq.length - 1] > 1e-4) uniq.push(ts[i]);
      if (uniq.length <= 2) {
        this.onLog('TRIM: Không tìm thấy giao điểm cắt ngang đoạn thẳng này!', 'warn');
        return false;
      }

      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const tClick = Math.max(0, Math.min(1, ((clickPt.x - p1.x) * dx + (clickPt.y - p1.y) * dy) / (dx * dx + dy * dy + 1e-9)));
      let segIdx = 0;
      for (let i = 0; i < uniq.length - 1; i++) {
        if (tClick >= uniq[i] - 1e-4 && tClick <= uniq[i + 1] + 1e-4) { segIdx = i; break; }
      }

      this.pushUndo();
      this.entities = this.entities.filter(e => e.id !== target.id);
      // Keep parts before segIdx and after segIdx
      if (segIdx > 0) {
        const tEnd = uniq[segIdx];
        this.entities.push({ id: uid(), type: 'line', layer: target.layer, x1: p1.x, y1: p1.y, x2: p1.x + tEnd * dx, y2: p1.y + tEnd * dy });
      }
      if (segIdx < uniq.length - 2) {
        const tStart = uniq[segIdx + 1];
        this.entities.push({ id: uid(), type: 'line', layer: target.layer, x1: p1.x + tStart * dx, y1: p1.y + tStart * dy, x2: p2.x, y2: p2.y });
      }
      this.onLog('TRIM: Đã cắt gọn đoạn thừa tại giao điểm.', 'info');
      this.onStateChange();
      this.render();
      return true;
    }

    // ---- EXTEND ----
    performExtend(target, clickPt) {
      if (!target || target.type !== 'line' || this.getLayer(target.layer).locked) {
        this.onLog('EXTEND: Click gần đầu mút của đoạn thẳng (LINE) cần kéo dài.', 'warn');
        return false;
      }
      const p1 = { x: target.x1, y: target.y1 }, p2 = { x: target.x2, y: target.y2 };
      const extendEnd2 = dist2D(clickPt, p2) <= dist2D(clickPt, p1);
      const origin = extendEnd2 ? p1 : p2;
      const tip = extendEnd2 ? p2 : p1;
      let bestT = Infinity, bestPt = null;

      for (const other of this.entities) {
        if (other.id === target.id || !this.getLayer(other.layer).visible) continue;
        if (other.type === 'circle') {
          const hits = lineCircleIntersect(origin, tip, other.cx, other.cy, other.r, false);
          for (const h of hits) {
            if (h.t > 1 + 1e-4 && h.t < bestT) { bestT = h.t; bestPt = { x: h.x, y: h.y }; }
          }
        } else {
          for (const seg of entityToSegments(other)) {
            const hit = lineLineIntersect(origin, tip, seg.a, seg.b, false);
            if (hit && hit.t > 1 + 1e-4 && hit.u >= -1e-5 && hit.u <= 1 + 1e-5 && hit.t < bestT) {
              bestT = hit.t; bestPt = { x: hit.x, y: hit.y };
            }
          }
        }
      }
      if (!bestPt) {
        this.onLog('EXTEND: Không có đường biên nào chắn theo phương kéo dài!', 'warn');
        return false;
      }
      this.pushUndo();
      if (extendEnd2) { target.x2 = bestPt.x; target.y2 = bestPt.y; }
      else { target.x1 = bestPt.x; target.y1 = bestPt.y; }
      this.onLog('EXTEND: Đã kéo dài đoạn thẳng chạm khít biên giới hạn.', 'info');
      this.onStateChange();
      this.render();
      return true;
    }

    // ---- FILLET & CHAMFER ----
    performCornerModify(line1, line2, mode = 'fillet', val = 15) {
      if (!line1 || !line2 || line1.id === line2.id || line1.type !== 'line' || line2.type !== 'line') {
        this.onLog(`${mode.toUpperCase()}: Hãy chọn 2 đoạn thẳng (LINE) không song song.`, 'warn');
        return false;
      }
      const p1a = { x: line1.x1, y: line1.y1 }, p1b = { x: line1.x2, y: line1.y2 };
      const p2a = { x: line2.x1, y: line2.y1 }, p2b = { x: line2.x2, y: line2.y2 };
      const inter = lineLineIntersect(p1a, p1b, p2a, p2b, false);
      if (!inter) { this.onLog(`${mode.toUpperCase()}: Hai đoạn thẳng song song!`, 'warn'); return false; }

      // Determine farthest endpoints from intersection (kept ends)
      const keep1 = dist2D(inter, p1a) > dist2D(inter, p1b) ? p1a : p1b;
      const keep2 = dist2D(inter, p2a) > dist2D(inter, p2b) ? p2a : p2b;
      const d1 = dist2D(inter, keep1), d2 = dist2D(inter, keep2);
      const u1 = { x: (keep1.x - inter.x) / d1, y: (keep1.y - inter.y) / d1 };
      const u2 = { x: (keep2.x - inter.x) / d2, y: (keep2.y - inter.y) / d2 };

      this.pushUndo();
      if (val <= 1e-4) {
        // Sharp corner R=0
        line1.x1 = keep1.x; line1.y1 = keep1.y; line1.x2 = inter.x; line1.y2 = inter.y;
        line2.x1 = keep2.x; line2.y1 = keep2.y; line2.x2 = inter.x; line2.y2 = inter.y;
        this.onLog('FILLET R=0: Đã nối khít góc nhọn sắc nét.', 'info');
        this.onStateChange(); this.render(); return true;
      }

      if (mode === 'chamfer') {
        if (val >= d1 || val >= d2) { this.undoStack.pop(); this.onLog('CHAMFER: Khoảng cách vát lớn hơn chiều dài cạnh!', 'warn'); return false; }
        const t1 = { x: inter.x + u1.x * val, y: inter.y + u1.y * val };
        const t2 = { x: inter.x + u2.x * val, y: inter.y + u2.y * val };
        line1.x1 = keep1.x; line1.y1 = keep1.y; line1.x2 = t1.x; line1.y2 = t1.y;
        line2.x1 = keep2.x; line2.y1 = keep2.y; line2.x2 = t2.x; line2.y2 = t2.y;
        this.entities.push({ id: uid(), type: 'line', layer: line1.layer, x1: t1.x, y1: t1.y, x2: t2.x, y2: t2.y });
        this.onLog(`CHAMFER: Đã vát mép góc ${val}×${val} mm.`, 'info');
        this.onStateChange(); this.render(); return true;
      }

      // Fillet with radius val
      const dot = Math.max(-0.9999, Math.min(0.9999, u1.x * u2.x + u1.y * u2.y));
      const halfAngle = Math.acos(dot) / 2;
      const tanLen = val / Math.tan(halfAngle);
      if (tanLen >= d1 || tanLen >= d2) {
        this.undoStack.pop();
        this.onLog('FILLET: Bán kính bo quá lớn so với chiều dài đoạn thẳng!', 'warn');
        return false;
      }
      const t1 = { x: inter.x + u1.x * tanLen, y: inter.y + u1.y * tanLen };
      const t2 = { x: inter.x + u2.x * tanLen, y: inter.y + u2.y * tanLen };
      const bx = u1.x + u2.x, by = u1.y + u2.y;
      const bLen = Math.hypot(bx, by);
      const centerDist = val / Math.sin(halfAngle);
      const cx = inter.x + (bx / bLen) * centerDist;
      const cy = inter.y + (by / bLen) * centerDist;

      line1.x1 = keep1.x; line1.y1 = keep1.y; line1.x2 = t1.x; line1.y2 = t1.y;
      line2.x1 = keep2.x; line2.y1 = keep2.y; line2.x2 = t2.x; line2.y2 = t2.y;

      const a1 = Math.atan2(t1.y - cy, t1.x - cx);
      const a2 = Math.atan2(t2.y - cy, t2.x - cx);
      const diffCCW = ((a2 - a1) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const ccw = diffCCW < Math.PI;
      this.entities.push({ id: uid(), type: 'arc', layer: line1.layer, cx, cy, r: val, startAngle: a1, endAngle: a2, ccw });
      this.onLog(`FILLET: Đã bo tròn góc bán kính R = ${val} mm.`, 'info');
      this.onStateChange(); this.render(); return true;
    }

    filletAllRectCorners(rect, r) {
      if (!rect || rect.type !== 'rect') return false;
      const maxR = Math.min(Math.abs(rect.w), Math.abs(rect.h)) / 2 - 0.5;
      if (r <= 0 || r > maxR) { this.onLog('FILLET: Bán kính bo không hợp lệ cho hình chữ nhật này!', 'warn'); return false; }
      this.pushUndo();
      const x = Math.min(rect.x, rect.x + rect.w), y = Math.min(rect.y, rect.y + rect.h);
      const w = Math.abs(rect.w), h = Math.abs(rect.h), lay = rect.layer;
      this.entities = this.entities.filter(e => e.id !== rect.id);
      this.entities.push(
        { id: uid(), type: 'line', layer: lay, x1: x + r, y1: y, x2: x + w - r, y2: y },
        { id: uid(), type: 'line', layer: lay, x1: x + w, y1: y + r, x2: x + w, y2: y + h - r },
        { id: uid(), type: 'line', layer: lay, x1: x + w - r, y1: y + h, x2: x + r, y2: y + h },
        { id: uid(), type: 'line', layer: lay, x1: x, y1: y + h - r, x2: x, y2: y + r },
        { id: uid(), type: 'arc', layer: lay, cx: x + w - r, cy: y + r, r, startAngle: -Math.PI / 2, endAngle: 0, ccw: true },
        { id: uid(), type: 'arc', layer: lay, cx: x + w - r, cy: y + h - r, r, startAngle: 0, endAngle: Math.PI / 2, ccw: true },
        { id: uid(), type: 'arc', layer: lay, cx: x + r, cy: y + h - r, r, startAngle: Math.PI / 2, endAngle: Math.PI, ccw: true },
        { id: uid(), type: 'arc', layer: lay, cx: x + r, cy: y + r, r, startAngle: Math.PI, endAngle: 1.5 * Math.PI, ccw: true }
      );
      this.onLog(`FILLET: Đã bo tròn 4 góc hình chữ nhật với bán kính R = ${r} mm.`, 'info');
      this.onStateChange(); this.render(); return true;
    }

    // ---- COMMAND LINE PARSER ----
    executeCommand(raw) {
      const text = (raw || '').trim();
      if (!text) {
        if (this.tool === 'pline' && this.stepPoints.length >= 2) {
          this.addEntity({ type: 'pline', points: [...this.stepPoints], closed: false });
          this.stepPoints = [];
          this.onLog('PLINE: Đã hoàn tất đa tuyến.', 'info');
          return true;
        }
        if (this.tool === 'line' && this.stepPoints.length) {
          this.stepPoints = [];
          this.onLog('LINE: Đã kết thúc chuỗi đoạn thẳng.', 'info');
          return true;
        }
        return false;
      }

      const upper = text.toUpperCase();
      // Special sub-options while drawing
      if (this.tool === 'line' && upper === 'C' && this.stepPoints.length >= 2) {
        const first = this.stepPoints[0], last = this.stepPoints[this.stepPoints.length - 1];
        this.addEntity({ type: 'line', x1: last.x, y1: last.y, x2: first.x, y2: first.y });
        this.stepPoints = [];
        this.onLog('LINE (Close): Đã nối khép kín về điểm đầu tiên.', 'info');
        return true;
      }
      if (this.tool === 'line' && upper === 'U' && this.stepPoints.length >= 2) {
        this.undo();
        this.stepPoints.pop();
        return true;
      }
      if (this.tool === 'pline' && upper === 'C' && this.stepPoints.length >= 3) {
        this.addEntity({ type: 'pline', points: [...this.stepPoints], closed: true });
        this.stepPoints = [];
        this.onLog('PLINE (Close): Đã khép kín đa tuyến.', 'info');
        return true;
      }
      if (this.tool === 'circle' && upper === 'D' && this.stepPoints.length === 1) {
        this.cmdState.useDiameter = true;
        this.onLog('CIRCLE: Nhập giá trị đường kính Ø (mm):', 'cmd');
        return true;
      }

      // Check coordinate input: X,Y | @dX,dY | @D<angle
      const coordPt = this.parseCoordinateInput(text);
      if (coordPt) {
        this.handlePointInput(coordPt);
        return true;
      }

      // Check numeric scalar input for current active tool
      if (/^-?\d+(\.\d+)?$/.test(text)) {
        const num = parseFloat(text);
        return this.handleNumericInput(num);
      }

      // Alias map
      const aliases = {
        L: 'line', LINE: 'line',
        C: 'circle', CIRCLE: 'circle',
        A: 'arc', ARC: 'arc',
        REC: 'rect', RECTANGLE: 'rect',
        POL: 'polygon', POLYGON: 'polygon',
        PL: 'pline', PLINE: 'pline',
        EL: 'ellipse', ELLIPSE: 'ellipse',
        T: 'text', TEXT: 'text', MTEXT: 'text', DT: 'text',
        DIM: 'dim', DLI: 'dim', DAL: 'dim', DRA: 'dim', DDI: 'dim',
        H: 'hatch', HATCH: 'hatch',
        M: 'move', MOVE: 'move',
        CO: 'copy', CP: 'copy', COPY: 'copy',
        E: 'erase', ERASE: 'erase',
        RO: 'rotate', ROTATE: 'rotate',
        SC: 'scale', SCALE: 'scale',
        MI: 'mirror', MIRROR: 'mirror',
        O: 'offset', OFFSET: 'offset',
        TR: 'trim', TRIM: 'trim',
        EX: 'extend', EXTEND: 'extend',
        F: 'fillet', FILLET: 'fillet',
        CHA: 'chamfer', CHAMFER: 'chamfer',
        P: 'pan', PAN: 'pan'
      };

      if (upper === 'U' || upper === 'UNDO') return this.undo();
      if (upper === 'REDO') return this.redo();
      if (upper === 'Z' || upper === 'ZE' || upper === 'ZOOM') { this.zoomExtents(); this.onLog('ZOOM Extents: Đã căn giữa toàn bộ bản vẽ.', 'info'); return true; }
      if (upper === 'RE' || upper === 'REGEN') { this.render(); this.onLog('REGEN: Đã tái tạo hiển thị.', 'info'); return true; }
      if (upper === 'GRID') { this.aids.grid = !this.aids.grid; this.onStateChange(); this.render(); return true; }
      if (upper === 'SNAP') { this.aids.snap = !this.aids.snap; this.onStateChange(); this.render(); return true; }
      if (upper === 'ORTHO') { this.aids.ortho = !this.aids.ortho; if (this.aids.ortho) this.aids.polar = false; this.onStateChange(); this.render(); return true; }
      if (upper === 'OSNAP') { this.aids.osnap = !this.aids.osnap; this.onStateChange(); this.render(); return true; }

      if (aliases[upper]) {
        if (upper === 'DRA') this.dimMode = 'radius';
        else if (upper === 'DDI') this.dimMode = 'diameter';
        else if (upper === 'DLI' || upper === 'DAL') this.dimMode = 'linear';
        this.setTool(aliases[upper]);
        return true;
      }

      this.onLog(`Lệnh không hợp lệ: "${text}". Gõ L, C, A, REC, POL, PL, EL, M, CO, E, RO, SC, MI, O, TR, EX, F, CHA, H, DIM, U, Z...`, 'warn');
      return false;
    }

    parseCoordinateInput(str) {
      const ref = this.stepPoints.length ? this.stepPoints[this.stepPoints.length - 1] : { x: 0, y: 0 };
      // Polar relative @D<angle
      let m = str.match(/^@(-?\d+(?:\.\d+)?)<(-?\d+(?:\.\d+)?)$/);
      if (m) {
        const d = parseFloat(m[1]), rad = parseFloat(m[2]) * Math.PI / 180;
        return { x: ref.x + d * Math.cos(rad), y: ref.y + d * Math.sin(rad) };
      }
      // Cartesian relative @dx,dy
      m = str.match(/^@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/);
      if (m) {
        return { x: ref.x + parseFloat(m[1]), y: ref.y + parseFloat(m[2]) };
      }
      // Cartesian absolute x,y
      m = str.match(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/);
      if (m) {
        return { x: parseFloat(m[1]), y: parseFloat(m[2]) };
      }
      return null;
    }

    handleNumericInput(num) {
      if (this.tool === 'circle' && this.stepPoints.length === 1) {
        const r = this.cmdState.useDiameter ? Math.abs(num) / 2 : Math.abs(num);
        if (r > 0) {
          this.addEntity({ type: 'circle', cx: this.stepPoints[0].x, cy: this.stepPoints[0].y, r });
          this.onLog(`CIRCLE: Đã vẽ đường tròn R = ${r.toFixed(2)} mm (Ø = ${(r * 2).toFixed(2)} mm).`, 'info');
          this.stepPoints = []; this.cmdState = {};
          return true;
        }
      }
      if (this.tool === 'polygon' && this.stepPoints.length === 1 && num > 0) {
        this._createPolygon(this.stepPoints[0], num);
        this.stepPoints = [];
        return true;
      }
      if (this.tool === 'ellipse' && this.stepPoints.length === 1 && num > 0) {
        this.stepPoints.push({ x: this.stepPoints[0].x + num, y: this.stepPoints[0].y });
        this.onLog(`ELLIPSE: Đã đặt bán trục ngang Rx = ${num} mm. Nhập bán trục đứng Ry:`, 'cmd');
        return true;
      }
      if (this.tool === 'ellipse' && this.stepPoints.length === 2 && num > 0) {
        const c = this.stepPoints[0], rx = Math.abs(this.stepPoints[1].x - c.x) || 20;
        this.addEntity({ type: 'ellipse', cx: c.x, cy: c.y, rx, ry: num });
        this.onLog(`ELLIPSE: Đã vẽ hình Elip Rx=${rx.toFixed(1)}, Ry=${num.toFixed(1)} mm.`, 'info');
        this.stepPoints = [];
        return true;
      }
      if ((this.tool === 'line' || this.tool === 'pline') && this.stepPoints.length >= 1) {
        const ref = this.stepPoints[this.stepPoints.length - 1];
        const ang = Math.atan2(this.mouseWorld.y - ref.y, this.mouseWorld.x - ref.x);
        const dirAng = this.aids.ortho ? Math.round(ang / (Math.PI / 2)) * (Math.PI / 2) : ang;
        const nextPt = { x: ref.x + num * Math.cos(dirAng), y: ref.y + num * Math.sin(dirAng) };
        this.handlePointInput(nextPt);
        return true;
      }
      if (this.tool === 'rotate' && this.stepPoints.length === 1) {
        const c = this.stepPoints[0];
        this.applyTransformToSelected(p => rotatePoint(p, c, num * Math.PI / 180), false, `ROTATE ${num}°`);
        this.stepPoints = []; this.tool = 'select';
        return true;
      }
      if (this.tool === 'scale' && this.stepPoints.length === 1 && num > 0) {
        const c = this.stepPoints[0];
        this.applyTransformToSelected(p => scalePoint(p, c, num), false, `SCALE ×${num}`);
        this.stepPoints = []; this.tool = 'select';
        return true;
      }
      if (this.tool === 'offset' && num > 0) {
        this.offsetDist = num;
        this.onLog(`OFFSET: Đặt khoảng cách d = ${num} mm. Hãy click vào đối tượng rồi click phía song song.`, 'info');
        this.onStateChange();
        return true;
      }
      if (this.tool === 'fillet' && num >= 0) {
        this.filletRadius = num;
        this.onLog(`FILLET: Đặt bán kính R = ${num} mm. Click chọn 2 cạnh cần bo góc.`, 'info');
        this.onStateChange();
        return true;
      }
      if (this.tool === 'chamfer' && num > 0) {
        this.chamferDist = num;
        this.onLog(`CHAMFER: Đặt khoảng cách vát d = ${num} mm. Click chọn 2 cạnh cần vát.`, 'info');
        this.onStateChange();
        return true;
      }
      this.onLog(`Giá trị số ${num} chưa áp dụng được ở bước hiện tại.`, 'warn');
      return false;
    }

    _createPolygon(center, r) {
      const n = Math.max(3, Math.min(24, this.polygonSides || 6));
      const radActual = this.polygonMode === 'C' ? r / Math.cos(Math.PI / n) : r;
      const pts = [];
      for (let i = 0; i < n; i++) {
        const ang = (i * 2 * Math.PI) / n;
        pts.push({ x: center.x + radActual * Math.cos(ang), y: center.y + radActual * Math.sin(ang) });
      }
      this.addEntity({ type: 'polygon', points: pts, closed: true, sides: n });
      this.onLog(`POLYGON: Đã vẽ đa giác đều ${n} cạnh (${this.polygonMode === 'C' ? 'Ngoại tiếp' : 'Nội tiếp'} R=${r.toFixed(1)} mm).`, 'info');
    }

    handlePointInput(pt) {
      const tol = 10 / this.zoom;
      switch (this.tool) {
        case 'line':
          if (this.stepPoints.length >= 1) {
            const prev = this.stepPoints[this.stepPoints.length - 1];
            this.addEntity({ type: 'line', x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
          }
          this.stepPoints.push(pt);
          break;

        case 'pline':
          this.stepPoints.push(pt);
          this.render();
          break;

        case 'circle':
          if (this.stepPoints.length === 0) {
            this.stepPoints.push(pt);
            this.onLog(`CIRCLE: Tâm (${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}). Click điểm bán kính hoặc nhập R (gõ D để nhập đường kính):`, 'cmd');
          } else {
            const r = dist2D(this.stepPoints[0], pt);
            if (r > 0.2) {
              this.addEntity({ type: 'circle', cx: this.stepPoints[0].x, cy: this.stepPoints[0].y, r });
              this.onLog(`CIRCLE: Đã vẽ đường tròn R = ${r.toFixed(2)} mm.`, 'info');
            }
            this.stepPoints = []; this.cmdState = {};
          }
          break;

        case 'arc':
          this.stepPoints.push(pt);
          if (this.stepPoints.length === 3) {
            const arc = circleFrom3Points(this.stepPoints[0], this.stepPoints[1], this.stepPoints[2]);
            if (arc) {
              this.addEntity({ type: 'arc', ...arc });
              this.onLog(`ARC: Đã vẽ cung tròn R = ${arc.r.toFixed(2)} mm.`, 'info');
            } else {
              this.onLog('ARC: 3 điểm thẳng hàng, không thể tạo cung tròn!', 'warn');
            }
            this.stepPoints = [];
          }
          break;

        case 'rect':
          if (this.stepPoints.length === 0) {
            this.stepPoints.push(pt);
            this.onLog(`RECTANGLE: Góc 1 (${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}). Chọn góc 2 hoặc nhập @Rộng,Cao:`, 'cmd');
          } else {
            const p0 = this.stepPoints[0];
            const x = Math.min(p0.x, pt.x), y = Math.min(p0.y, pt.y);
            const w = Math.abs(pt.x - p0.x), h = Math.abs(pt.y - p0.y);
            if (w > 0.2 && h > 0.2) {
              this.addEntity({ type: 'rect', x, y, w, h });
              this.onLog(`RECTANGLE: Đã vẽ hình chữ nhật ${w.toFixed(1)} × ${h.toFixed(1)} mm.`, 'info');
            }
            this.stepPoints = [];
          }
          break;

        case 'polygon':
          if (this.stepPoints.length === 0) {
            this.stepPoints.push(pt);
            this.onLog(`POLYGON: Đã chọn tâm. Nhập bán kính R hoặc click ra ngoài:`, 'cmd');
          } else {
            const r = dist2D(this.stepPoints[0], pt);
            if (r > 0.5) this._createPolygon(this.stepPoints[0], r);
            this.stepPoints = [];
          }
          break;

        case 'ellipse':
          this.stepPoints.push(pt);
          if (this.stepPoints.length === 1) this.onLog('ELLIPSE: Chọn bán trục ngang (hoặc nhập Rx):', 'cmd');
          else if (this.stepPoints.length === 2) this.onLog('ELLIPSE: Chọn bán trục đứng (hoặc nhập Ry):', 'cmd');
          else if (this.stepPoints.length === 3) {
            const c = this.stepPoints[0];
            const rx = Math.max(1, dist2D(c, this.stepPoints[1]));
            const ry = Math.max(1, dist2D(c, this.stepPoints[2]));
            this.addEntity({ type: 'ellipse', cx: c.x, cy: c.y, rx, ry });
            this.onLog(`ELLIPSE: Đã vẽ Elip Rx=${rx.toFixed(1)}, Ry=${ry.toFixed(1)} mm.`, 'info');
            this.stepPoints = [];
          }
          break;

        case 'text': {
          const val = typeof window !== 'undefined' && window.prompt ? window.prompt('Nhập nội dung nhãn kỹ thuật (hỗ trợ %%C → Ø, %%D → °, %%P → ±):', 'PHÒNG KHÁCH') : 'NOTE';
          if (val && val.trim()) {
            const formatted = val.replace(/%%[cC]/g, 'Ø').replace(/%%[dD]/g, '°').replace(/%%[pP]/g, '±');
            this.addEntity({ type: 'text', x: pt.x, y: pt.y, text: formatted, size: 6 });
            this.onLog(`TEXT: Đã thêm nhãn "${formatted}".`, 'info');
          }
          break;
        }

        case 'dim': {
          // If user clicks a circle directly on step 0, auto-create Diameter/Radius dimension!
          if (this.stepPoints.length === 0) {
            const hit = this.hitTestEntity(pt, tol);
            if (hit && (hit.type === 'circle' || hit.type === 'arc')) {
              const isDia = hit.type === 'circle' && this.dimMode !== 'radius';
              const ang = Math.PI / 4;
              this.addEntity({
                type: 'dim', layer: 'Kich_Thuoc', dimType: isDia ? 'diameter' : 'radius',
                x1: hit.cx, y1: hit.cy,
                x2: hit.cx + hit.r * Math.cos(ang), y2: hit.cy + hit.r * Math.sin(ang),
                value: isDia ? hit.r * 2 : hit.r,
                label: (isDia ? 'Ø' : 'R') + (isDia ? hit.r * 2 : hit.r).toFixed(1)
              });
              this.onLog(`DIM: Đã ghi kích thước ${isDia ? 'Ø' + (hit.r * 2).toFixed(1) : 'R' + hit.r.toFixed(1)} mm.`, 'info');
              return;
            }
          }
          this.stepPoints.push(pt);
          if (this.stepPoints.length === 1) this.onLog('DIMENSION: Chọn điểm thứ 2:', 'cmd');
          else if (this.stepPoints.length === 2) this.onLog('DIMENSION: Kéo chuột ra vị trí đặt đường kích thước và click:', 'cmd');
          else if (this.stepPoints.length === 3) {
            const a = this.stepPoints[0], b = this.stepPoints[1], o = this.stepPoints[2];
            const val = dist2D(a, b);
            this.addEntity({
              type: 'dim', layer: 'Kich_Thuoc', dimType: 'linear',
              x1: a.x, y1: a.y, x2: b.x, y2: b.y, ox: o.x, oy: o.y,
              value: val, label: val.toFixed(1)
            });
            this.onLog(`DIMENSION: Đã ghi kích thước ${val.toFixed(1)} mm.`, 'info');
            this.stepPoints = [];
          }
          break;
        }

        case 'hatch': {
          // Find smallest closed shape containing pt
          let target = null;
          for (let i = this.entities.length - 1; i >= 0; i--) {
            const e = this.entities[i];
            if (!this.getLayer(e.layer).visible) continue;
            if (['rect', 'circle', 'ellipse', 'polygon', 'pline'].includes(e.type) && this.isPointInsideClosedEntity(pt, e)) {
              target = e; break;
            }
          }
          if (!target) {
            this.onLog('HATCH: Hãy click vào bên trong một biên dạng khép kín (Hình chữ nhật, Đường tròn, Đa giác, Polyline kín)!', 'warn');
          } else {
            this.addEntity({ type: 'hatch', layer: 'Mat_Cat', targetId: target.id, pattern: this.hatchPattern });
            this.onLog(`HATCH: Đã tô vật liệu mẫu ${this.hatchPattern}.`, 'info');
          }
          break;
        }

        case 'erase': {
          const hit = this.hitTestEntity(pt, tol);
          if (hit) { this.selectedIds.clear(); this.selectedIds.add(hit.id); this.deleteSelected(); }
          break;
        }

        case 'move':
        case 'copy': {
          if (!this.selectedIds.size) {
            const hit = this.hitTestEntity(pt, tol);
            if (hit) { this.selectedIds.add(hit.id); this.onLog('Đã chọn 1 đối tượng. Hãy click chọn Base Point:', 'cmd'); this.render(); }
            return;
          }
          if (this.stepPoints.length === 0) {
            this.stepPoints.push(pt);
            this.onLog(`${this.tool.toUpperCase()}: Chọn điểm đích (hoặc nhập @ΔX,ΔY):`, 'cmd');
          } else {
            const dx = pt.x - this.stepPoints[0].x, dy = pt.y - this.stepPoints[0].y;
            this.applyTransformToSelected(p => ({ x: p.x + dx, y: p.y + dy }), this.tool === 'copy', this.tool.toUpperCase());
            if (this.tool === 'move') { this.stepPoints = []; this.tool = 'select'; }
          }
          break;
        }

        case 'rotate': {
          if (!this.selectedIds.size) {
            const hit = this.hitTestEntity(pt, tol);
            if (hit) { this.selectedIds.add(hit.id); this.onLog('ROTATE: Chọn tâm xoay:', 'cmd'); this.render(); }
            return;
          }
          if (this.stepPoints.length === 0) {
            this.stepPoints.push(pt);
            this.onLog('ROTATE: Nhập góc xoay (độ) trên Command Line hoặc click hướng xoay:', 'cmd');
          } else {
            const c = this.stepPoints[0];
            const rad = Math.atan2(pt.y - c.y, pt.x - c.x);
            this.applyTransformToSelected(p => rotatePoint(p, c, rad), false, `ROTATE ${(rad * 180 / Math.PI).toFixed(1)}°`);
            this.stepPoints = []; this.tool = 'select';
          }
          break;
        }

        case 'scale': {
          if (!this.selectedIds.size) {
            const hit = this.hitTestEntity(pt, tol);
            if (hit) { this.selectedIds.add(hit.id); this.onLog('SCALE: Chọn điểm gốc tỷ lệ:', 'cmd'); this.render(); }
            return;
          }
          if (this.stepPoints.length === 0) {
            this.stepPoints.push(pt);
            this.onLog('SCALE: Nhập hệ số tỷ lệ (vd: 1.5 hoặc 0.5) trên Command Line:', 'cmd');
          } else {
            const factor = Math.max(0.1, dist2D(this.stepPoints[0], pt) / 40);
            this.applyTransformToSelected(p => scalePoint(p, this.stepPoints[0], factor), false, `SCALE ×${factor.toFixed(2)}`);
            this.stepPoints = []; this.tool = 'select';
          }
          break;
        }

        case 'mirror': {
          if (!this.selectedIds.size) {
            const hit = this.hitTestEntity(pt, tol);
            if (hit) { this.selectedIds.add(hit.id); this.onLog('MIRROR: Chọn điểm đầu trục đối xứng:', 'cmd'); this.render(); }
            return;
          }
          this.stepPoints.push(pt);
          if (this.stepPoints.length === 1) this.onLog('MIRROR: Chọn điểm thứ 2 của trục đối xứng:', 'cmd');
          else if (this.stepPoints.length === 2) {
            const a = this.stepPoints[0], b = this.stepPoints[1];
            this.applyTransformToSelected(p => mirrorPoint(p, a, b), true, 'MIRROR');
            this.stepPoints = []; this.tool = 'select';
          }
          break;
        }

        case 'offset': {
          if (!this.cmdState.target) {
            const hit = this.hitTestEntity(pt, tol);
            if (hit) {
              this.cmdState.target = hit;
              this.onLog(`OFFSET (d=${this.offsetDist} mm): Click về phía cần tạo đối tượng song song/đồng tâm.`, 'cmd');
            }
          } else {
            this.performOffset(this.cmdState.target, pt, this.offsetDist);
            this.cmdState.target = null;
          }
          break;
        }

        case 'trim': {
          const hit = this.hitTestEntity(pt, tol);
          if (hit) this.performTrim(hit, pt);
          break;
        }

        case 'extend': {
          const hit = this.hitTestEntity(pt, tol);
          if (hit) this.performExtend(hit, pt);
          break;
        }

        case 'fillet':
        case 'chamfer': {
          const hit = this.hitTestEntity(pt, tol);
          if (!hit) return;
          if (this.tool === 'fillet' && hit.type === 'rect' && !this.cmdState.firstLine) {
            this.filletAllRectCorners(hit, this.filletRadius);
            return;
          }
          if (!this.cmdState.firstLine) {
            this.cmdState.firstLine = hit;
            this.onLog(`${this.tool.toUpperCase()}: Đã chọn cạnh 1. Click chọn cạnh thứ 2:`, 'cmd');
          } else {
            const val = this.tool === 'fillet' ? this.filletRadius : this.chamferDist;
            this.performCornerModify(this.cmdState.firstLine, hit, this.tool, val);
            this.cmdState.firstLine = null;
          }
          break;
        }
      }
      this.render();
    }

    // ---- CANVAS EVENTS ----
    _bindCanvasEvents() {
      const getPos = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: clientX - rect.left, y: clientY - rect.top };
      };

      this.canvas.addEventListener('mousedown', (e) => {
        const pos = getPos(e);
        if (e.button === 1 || this.tool === 'pan' || this.spaceDown) {
          this.isPanning = true;
          this.panStart = { x: pos.x, y: pos.y, px: this.panX, py: this.panY };
          return;
        }
        if (e.button === 2) {
          // Right click finishes pline/line cleanly
          if (this.tool === 'pline' && this.stepPoints.length >= 2) this.executeCommand('');
          else if (this.stepPoints.length) this.stepPoints = [];
          this.render();
          return;
        }
        const rawW = this.screenToWorld(pos.x, pos.y);
        const refPt = this.stepPoints.length ? this.stepPoints[this.stepPoints.length - 1] : null;
        const snapped = this.computeSnap(rawW, refPt);

        if (this.tool === 'select') {
          const hit = this.hitTestEntity(rawW, 10 / this.zoom);
          if (hit) {
            if (!e.shiftKey) this.selectedIds.clear();
            if (this.selectedIds.has(hit.id)) this.selectedIds.delete(hit.id);
            else this.selectedIds.add(hit.id);
            this.onStateChange();
            this.render();
          } else {
            this.marquee = { x1: pos.x, y1: pos.y, x2: pos.x, y2: pos.y };
          }
        } else {
          this.handlePointInput({ x: snapped.x, y: snapped.y });
        }
      });

      this.canvas.addEventListener('mousemove', (e) => {
        const pos = getPos(e);
        this.mouseScreen = pos;
        if (this.isPanning && this.panStart) {
          this.panX = this.panStart.px + (pos.x - this.panStart.x);
          this.panY = this.panStart.py + (pos.y - this.panStart.y);
          this.render();
          return;
        }
        if (this.marquee) {
          this.marquee.x2 = pos.x;
          this.marquee.y2 = pos.y;
          this.render();
          return;
        }
        const rawW = this.screenToWorld(pos.x, pos.y);
        const refPt = this.stepPoints.length ? this.stepPoints[this.stepPoints.length - 1] : null;
        const res = this.computeSnap(rawW, refPt);
        this.mouseWorld = { x: res.x, y: res.y };
        this.snapResult = res.snap;
        this.onCoordChange(this.mouseWorld, refPt, this.snapResult);
        this.render();
      });

      window.addEventListener('mouseup', () => {
        if (this.isPanning) { this.isPanning = false; this.panStart = null; }
        if (this.marquee) {
          const w1 = this.screenToWorld(this.marquee.x1, this.marquee.y1);
          const w2 = this.screenToWorld(this.marquee.x2, this.marquee.y2);
          const isCrossing = this.marquee.x2 < this.marquee.x1; // right->left = Crossing
          const minX = Math.min(w1.x, w2.x), maxX = Math.max(w1.x, w2.x);
          const minY = Math.min(w1.y, w2.y), maxY = Math.max(w1.y, w2.y);
          if (Math.abs(this.marquee.x2 - this.marquee.x1) > 4) {
            this.selectedIds.clear();
            for (const ent of this.entities) {
              if (!this.getLayer(ent.layer).visible) continue;
              const pts = this._getEntitySamplePoints(ent);
              const insideAll = pts.every(p => p.x >= minX && p.x <= maxX && p.y >= minY && p.y <= maxY);
              const touchesAny = pts.some(p => p.x >= minX && p.x <= maxX && p.y >= minY && p.y <= maxY);
              if (isCrossing ? touchesAny : insideAll) this.selectedIds.add(ent.id);
            }
          } else {
            this.selectedIds.clear();
          }
          this.marquee = null;
          this.onStateChange();
          this.render();
        }
      });

      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const pos = getPos(e);
        const before = this.screenToWorld(pos.x, pos.y);
        const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
        this.zoom = Math.max(0.15, Math.min(35, this.zoom * factor));
        this.panX = pos.x - before.x * this.zoom;
        this.panY = pos.y + before.y * this.zoom;
        this.render();
      }, { passive: false });

      this.canvas.addEventListener('contextmenu', e => e.preventDefault());
      this.canvas.addEventListener('dblclick', (e) => {
        if (e.button === 1) this.zoomExtents();
      });
    }

    _getEntitySamplePoints(e) {
      if (e.type === 'line' || e.type === 'dim') return [{ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }];
      if (e.type === 'circle' || e.type === 'arc') return [{ x: e.cx, y: e.cy }, { x: e.cx + e.r, y: e.cy }, { x: e.cx - e.r, y: e.cy }, { x: e.cx, y: e.cy + e.r }, { x: e.cx, y: e.cy - e.r }];
      if (e.type === 'rect') return [{ x: e.x, y: e.y }, { x: e.x + e.w, y: e.y }, { x: e.x + e.w, y: e.y + e.h }, { x: e.x, y: e.y + e.h }];
      if (e.type === 'ellipse') return [{ x: e.cx - e.rx, y: e.cy }, { x: e.cx + e.rx, y: e.cy }, { x: e.cx, y: e.cy - e.ry }, { x: e.cx, y: e.cy + e.ry }];
      if (e.type === 'pline' || e.type === 'polygon') return e.points || [];
      if (e.type === 'text') return [{ x: e.x, y: e.y }];
      return [];
    }

    // ---- RENDERING ----
    render() {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const w = this.viewW || 800, h = this.viewH || 540;
      const isDark = typeof document === 'undefined' || document.documentElement.classList.contains('dark');

      ctx.save();
      ctx.setTransform(this.dpr || 1, 0, 0, this.dpr || 1, 0, 0);

      // Background
      ctx.fillStyle = isDark ? '#091120' : '#f8fafc';
      ctx.fillRect(0, 0, w, h);

      // Grid
      if (this.aids.grid) this._drawGrid(ctx, w, h, isDark);

      // World axes Oxy
      this._drawAxes(ctx, w, h);

      // Ghost reference overlay (for guided practice exercises)
      if (this.showGhost && this.ghostEntities.length) {
        ctx.save();
        ctx.globalAlpha = 0.35;
        for (const ge of this.ghostEntities) {
          this._drawEntity(ctx, ge, false, isDark, true);
        }
        ctx.restore();
      }

      // Draw Hatch entities first (underneath lines)
      for (const e of this.entities) {
        if (e.type === 'hatch' && this.getLayer(e.layer).visible) {
          this._drawEntity(ctx, e, this.selectedIds.has(e.id), isDark, false);
        }
      }
      // Draw all other entities
      for (const e of this.entities) {
        if (e.type !== 'hatch' && this.getLayer(e.layer).visible) {
          this._drawEntity(ctx, e, this.selectedIds.has(e.id), isDark, false);
        }
      }

      // Preview while drawing
      this._drawPreview(ctx, isDark);

      // Marquee selection box
      if (this.marquee) {
        const isCrossing = this.marquee.x2 < this.marquee.x1;
        const x = Math.min(this.marquee.x1, this.marquee.x2), y = Math.min(this.marquee.y1, this.marquee.y2);
        const bw = Math.abs(this.marquee.x2 - this.marquee.x1), bh = Math.abs(this.marquee.y2 - this.marquee.y1);
        ctx.fillStyle = isCrossing ? 'rgba(74, 222, 128, 0.14)' : 'rgba(56, 189, 248, 0.14)';
        ctx.strokeStyle = isCrossing ? '#4ade80' : '#38bdf8';
        ctx.setLineDash(isCrossing ? [6, 4] : []);
        ctx.lineWidth = 1.2;
        ctx.fillRect(x, y, bw, bh);
        ctx.strokeRect(x, y, bw, bh);
        ctx.setLineDash([]);
      }

      // OSNAP marker & Polar tracking guide
      if (this.snapResult) this._drawSnapMarker(ctx, this.snapResult);

      ctx.restore();
    }

    _drawGrid(ctx, w, h, isDark) {
      let step = this.aids.gridSpacing || 10;
      while (step * this.zoom < 12) step *= 2;
      const topLeft = this.screenToWorld(0, 0);
      const botRight = this.screenToWorld(w, h);
      const startX = Math.floor(topLeft.x / step) * step;
      const startY = Math.floor(botRight.y / step) * step;

      for (let x = startX; x <= botRight.x; x += step) {
        const sx = this.worldToScreen(x, 0).x;
        const isMajor = Math.abs(Math.round(x / step) % 5) === 0;
        ctx.strokeStyle = isDark ? (isMajor ? 'rgba(51,65,85,0.65)' : 'rgba(30,41,59,0.45)') : (isMajor ? 'rgba(148,163,184,0.45)' : 'rgba(203,213,225,0.45)');
        ctx.lineWidth = isMajor ? 1 : 0.6;
        ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, h); ctx.stroke();
      }
      for (let y = startY; y <= topLeft.y; y += step) {
        const sy = this.worldToScreen(0, y).y;
        const isMajor = Math.abs(Math.round(y / step) % 5) === 0;
        ctx.strokeStyle = isDark ? (isMajor ? 'rgba(51,65,85,0.65)' : 'rgba(30,41,59,0.45)') : (isMajor ? 'rgba(148,163,184,0.45)' : 'rgba(203,213,225,0.45)');
        ctx.lineWidth = isMajor ? 1 : 0.6;
        ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(w, sy); ctx.stroke();
      }
    }

    _drawAxes(ctx, w, h) {
      const o = this.worldToScreen(0, 0);
      ctx.lineWidth = 1.3;
      // X axis (Red)
      ctx.strokeStyle = 'rgba(239,68,68,0.55)';
      ctx.beginPath(); ctx.moveTo(0, o.y); ctx.lineTo(w, o.y); ctx.stroke();
      // Y axis (Green)
      ctx.strokeStyle = 'rgba(34,197,94,0.55)';
      ctx.beginPath(); ctx.moveTo(o.x, 0); ctx.lineTo(o.x, h); ctx.stroke();
      // Origin UCS square
      ctx.strokeStyle = '#38bdf8';
      ctx.strokeRect(o.x - 4, o.y - 4, 8, 8);
      ctx.fillStyle = '#ef4444'; ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText('X', Math.min(w - 16, o.x + 36), o.y - 6);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('Y', o.x + 8, Math.max(16, o.y - 30));
    }

    _drawEntity(ctx, e, selected, isDark, isGhost) {
      const lay = this.getLayer(e.layer);
      let stroke = isGhost ? '#38bdf8' : (selected ? '#38bdf8' : lay.color);
      if (!isDark && !selected && !isGhost && (stroke === '#f8fafc' || stroke === '#e2e8f0')) stroke = '#0f172a';
      ctx.strokeStyle = stroke;
      ctx.fillStyle = stroke;
      ctx.lineWidth = selected ? (lay.lineweight + 1.4) : (this.aids.lwt ? lay.lineweight : 1.4);

      if (isGhost) ctx.setLineDash([6, 4]);
      else if (lay.linetype === 'dashed') ctx.setLineDash([9, 5]);
      else if (lay.linetype === 'center') ctx.setLineDash([15, 4, 3, 4]);
      else ctx.setLineDash([]);

      if (e.type === 'line') {
        const a = this.worldToScreen(e.x1, e.y1), b = this.worldToScreen(e.x2, e.y2);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        if (selected) this._drawGrips(ctx, [a, b, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }]);
      } else if (e.type === 'circle') {
        const c = this.worldToScreen(e.cx, e.cy), r = e.r * this.zoom;
        ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.stroke();
        if (selected) this._drawGrips(ctx, [c, { x: c.x + r, y: c.y }, { x: c.x - r, y: c.y }, { x: c.x, y: c.y - r }, { x: c.x, y: c.y + r }]);
      } else if (e.type === 'arc') {
        const c = this.worldToScreen(e.cx, e.cy), r = e.r * this.zoom;
        // Screen Y is flipped relative to world Y, so negate angles and flip anticlockwise flag
        ctx.beginPath();
        ctx.arc(c.x, c.y, r, -e.startAngle, -e.endAngle, e.ccw);
        ctx.stroke();
        if (selected) this._drawGrips(ctx, [c]);
      } else if (e.type === 'rect') {
        const p1 = this.worldToScreen(e.x, e.y + e.h);
        ctx.strokeRect(p1.x, p1.y, e.w * this.zoom, e.h * this.zoom);
        if (selected) {
          this._drawGrips(ctx, [
            this.worldToScreen(e.x, e.y), this.worldToScreen(e.x + e.w, e.y),
            this.worldToScreen(e.x + e.w, e.y + e.h), this.worldToScreen(e.x, e.y + e.h)
          ]);
        }
      } else if (e.type === 'pline' || e.type === 'polygon') {
        const pts = (e.points || []).map(p => this.worldToScreen(p.x, p.y));
        if (pts.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        if (e.closed || e.type === 'polygon') ctx.closePath();
        ctx.stroke();
        if (selected) this._drawGrips(ctx, pts);
      } else if (e.type === 'ellipse') {
        const c = this.worldToScreen(e.cx, e.cy);
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, Math.max(1, e.rx * this.zoom), Math.max(1, e.ry * this.zoom), 0, 0, Math.PI * 2);
        ctx.stroke();
        if (selected) this._drawGrips(ctx, [c]);
      } else if (e.type === 'text') {
        const p = this.worldToScreen(e.x, e.y);
        ctx.setLineDash([]);
        ctx.font = `600 ${Math.max(10, Math.min(28, (e.size || 6) * this.zoom * 0.85))}px "Be Vietnam Pro", sans-serif`;
        ctx.fillText(e.text, p.x, p.y);
        if (selected) this._drawGrips(ctx, [p]);
      } else if (e.type === 'dim') {
        ctx.setLineDash([]);
        this._drawDimension(ctx, e, stroke);
      } else if (e.type === 'hatch') {
        ctx.setLineDash([]);
        this._drawHatch(ctx, e, stroke);
      }
      ctx.setLineDash([]);
    }

    _drawHatch(ctx, hEnt, color) {
      const target = this.entities.find(x => x.id === hEnt.targetId);
      if (!target) return;
      ctx.save();
      ctx.beginPath();
      let minX, minY, maxX, maxY;
      if (target.type === 'rect') {
        const p = this.worldToScreen(target.x, target.y + target.h);
        const sw = target.w * this.zoom, sh = target.h * this.zoom;
        ctx.rect(p.x, p.y, sw, sh);
        minX = p.x; minY = p.y; maxX = p.x + sw; maxY = p.y + sh;
      } else if (target.type === 'circle') {
        const c = this.worldToScreen(target.cx, target.cy), r = target.r * this.zoom;
        ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
        minX = c.x - r; minY = c.y - r; maxX = c.x + r; maxY = c.y + r;
      } else if (target.type === 'ellipse') {
        const c = this.worldToScreen(target.cx, target.cy), rx = target.rx * this.zoom, ry = target.ry * this.zoom;
        ctx.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2);
        minX = c.x - rx; minY = c.y - ry; maxX = c.x + rx; maxY = c.y + ry;
      } else if ((target.type === 'polygon' || target.type === 'pline') && target.points && target.points.length >= 3) {
        const pts = target.points.map(pt => this.worldToScreen(pt.x, pt.y));
        ctx.moveTo(pts[0].x, pts[0].y);
        minX = maxX = pts[0].x; minY = maxY = pts[0].y;
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
          minX = Math.min(minX, pts[i].x); maxX = Math.max(maxX, pts[i].x);
          minY = Math.min(minY, pts[i].y); maxY = Math.max(maxY, pts[i].y);
        }
        ctx.closePath();
      } else { ctx.restore(); return; }

      ctx.clip();
      if (hEnt.pattern === 'SOLID') {
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(minX, minY, maxX - minX, maxY - minY);
      } else if (hEnt.pattern === 'BRICK') {
        ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.globalAlpha = 0.7;
        const rowH = 12, colW = 24;
        for (let row = 0, y = minY; y <= maxY; y += rowH, row++) {
          ctx.beginPath(); ctx.moveTo(minX, y); ctx.lineTo(maxX, y); ctx.stroke();
          const off = (row % 2) * (colW / 2);
          for (let x = minX - colW + off; x <= maxX; x += colW) {
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + rowH); ctx.stroke();
          }
        }
      } else {
        ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.globalAlpha = 0.75;
        const step = 10;
        const span = (maxX - minX) + (maxY - minY);
        for (let d = -span; d <= span; d += step) {
          ctx.beginPath(); ctx.moveTo(minX + d, maxY); ctx.lineTo(minX + d + (maxY - minY), minY); ctx.stroke();
        }
        if (hEnt.pattern === 'ANSI37') {
          for (let d = -span; d <= span; d += step) {
            ctx.beginPath(); ctx.moveTo(minX + d, minY); ctx.lineTo(minX + d + (maxY - minY), maxY); ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    _drawDimension(ctx, d, color) {
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1.1;
      const a = this.worldToScreen(d.x1, d.y1), b = this.worldToScreen(d.x2, d.y2);

      if (d.dimType === 'radius' || d.dimType === 'diameter') {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        this._drawArrow(ctx, a, b, color);
        if (d.dimType === 'diameter') {
          const opp = { x: 2 * a.x - b.x, y: 2 * a.y - b.y };
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(opp.x, opp.y); ctx.stroke();
          this._drawArrow(ctx, a, opp, color);
        }
        ctx.font = '700 11px JetBrains Mono, monospace';
        ctx.fillText(d.label || d.value.toFixed(1), b.x + 6, b.y - 6);
        return;
      }

      // Linear/Aligned dimension with offset point (ox, oy)
      const o = d.ox !== undefined ? this.worldToScreen(d.ox, d.oy) : { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 24 };
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const proj = (o.x - a.x) * nx + (o.y - a.y) * ny;
      const da = { x: a.x + nx * proj, y: a.y + ny * proj };
      const db = { x: b.x + nx * proj, y: b.y + ny * proj };

      // Extension lines with small gap from origin
      const sign = proj >= 0 ? 1 : -1;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.moveTo(a.x + nx * sign * 4, a.y + ny * sign * 4); ctx.lineTo(da.x + nx * sign * 5, da.y + ny * sign * 5);
      ctx.moveTo(b.x + nx * sign * 4, b.y + ny * sign * 4); ctx.lineTo(db.x + nx * sign * 5, db.y + ny * sign * 5);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Dimension line + arrows
      ctx.beginPath(); ctx.moveTo(da.x, da.y); ctx.lineTo(db.x, db.y); ctx.stroke();
      this._drawArrow(ctx, db, da, color);
      this._drawArrow(ctx, da, db, color);

      const mx = (da.x + db.x) / 2, my = (da.y + db.y) / 2;
      ctx.font = '700 11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(d.label || d.value.toFixed(1), mx + nx * (sign > 0 ? 12 : -8), my + ny * (sign > 0 ? 12 : -8));
      ctx.textAlign = 'left';
    }

    _drawArrow(ctx, from, to, color) {
      const ang = Math.atan2(to.y - from.y, to.x - from.x);
      const sz = 7;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(to.x, to.y);
      ctx.lineTo(to.x - sz * Math.cos(ang - 0.35), to.y - sz * Math.sin(ang - 0.35));
      ctx.lineTo(to.x - sz * Math.cos(ang + 0.35), to.y - sz * Math.sin(ang + 0.35));
      ctx.closePath();
      ctx.fill();
    }

    _drawGrips(ctx, pts) {
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      for (const p of pts) {
        ctx.fillRect(p.x - 3.5, p.y - 3.5, 7, 7);
        ctx.strokeRect(p.x - 3.5, p.y - 3.5, 7, 7);
      }
    }

    _drawPreview(ctx, isDark) {
      if (!this.stepPoints.length) return;
      const cur = this.mouseWorld;
      ctx.save();
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);

      if (this.tool === 'line' || this.tool === 'pline' || this.tool === 'mirror') {
        const pts = this.tool === 'pline' ? [...this.stepPoints, cur] : [this.stepPoints[this.stepPoints.length - 1], cur];
        ctx.beginPath();
        const s0 = this.worldToScreen(pts[0].x, pts[0].y);
        ctx.moveTo(s0.x, s0.y);
        for (let i = 1; i < pts.length; i++) {
          const si = this.worldToScreen(pts[i].x, pts[i].y);
          ctx.lineTo(si.x, si.y);
        }
        ctx.stroke();
        // Live length readout
        const ref = this.stepPoints[this.stepPoints.length - 1];
        const d = dist2D(ref, cur);
        const ang = ((Math.atan2(cur.y - ref.y, cur.x - ref.x) * 180 / Math.PI) + 360) % 360;
        const sc = this.worldToScreen((ref.x + cur.x) / 2, (ref.y + cur.y) / 2);
        ctx.setLineDash([]);
        ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
        ctx.fillRect(sc.x + 6, sc.y - 20, 108, 18);
        ctx.fillStyle = '#f97316';
        ctx.font = '600 10.5px JetBrains Mono, monospace';
        ctx.fillText(`${d.toFixed(1)}mm ∠${ang.toFixed(0)}°`, sc.x + 10, sc.y - 7);
      } else if (this.tool === 'circle' && this.stepPoints.length === 1) {
        const c = this.worldToScreen(this.stepPoints[0].x, this.stepPoints[0].y);
        const r = dist2D(this.stepPoints[0], cur) * this.zoom;
        ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.stroke();
      } else if (this.tool === 'rect' && this.stepPoints.length === 1) {
        const p0 = this.stepPoints[0];
        const s = this.worldToScreen(Math.min(p0.x, cur.x), Math.max(p0.y, cur.y));
        ctx.strokeRect(s.x, s.y, Math.abs(cur.x - p0.x) * this.zoom, Math.abs(cur.y - p0.y) * this.zoom);
      } else if (this.tool === 'arc' && this.stepPoints.length === 2) {
        const arc = circleFrom3Points(this.stepPoints[0], this.stepPoints[1], cur);
        if (arc) {
          const c = this.worldToScreen(arc.cx, arc.cy);
          ctx.beginPath(); ctx.arc(c.x, c.y, arc.r * this.zoom, -arc.startAngle, -arc.endAngle, arc.ccw); ctx.stroke();
        }
      } else if (this.tool === 'polygon' && this.stepPoints.length === 1) {
        const r = dist2D(this.stepPoints[0], cur);
        const n = this.polygonSides || 6;
        const radActual = this.polygonMode === 'C' ? r / Math.cos(Math.PI / n) : r;
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const a = (i * 2 * Math.PI) / n;
          const sp = this.worldToScreen(this.stepPoints[0].x + radActual * Math.cos(a), this.stepPoints[0].y + radActual * Math.sin(a));
          if (i === 0) ctx.moveTo(sp.x, sp.y); else ctx.lineTo(sp.x, sp.y);
        }
        ctx.stroke();
      } else if (this.tool === 'dim' && this.stepPoints.length === 2) {
        this._drawDimension(ctx, { type: 'dim', dimType: 'linear', x1: this.stepPoints[0].x, y1: this.stepPoints[0].y, x2: this.stepPoints[1].x, y2: this.stepPoints[1].y, ox: cur.x, oy: cur.y, value: dist2D(this.stepPoints[0], this.stepPoints[1]) }, '#4ade80');
      }
      ctx.restore();
    }

    _drawSnapMarker(ctx, snap) {
      const p = this.worldToScreen(snap.x, snap.y);
      ctx.save();
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      if (snap.polarRef) {
        const r = this.worldToScreen(snap.polarRef.x, snap.polarRef.y);
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.setLineDash([]);
      } else if (snap.type === 'Endpoint') {
        ctx.strokeRect(p.x - 5, p.y - 5, 10, 10);
      } else if (snap.type === 'Midpoint') {
        ctx.beginPath(); ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x - 6, p.y + 5); ctx.lineTo(p.x + 6, p.y + 5); ctx.closePath(); ctx.stroke();
      } else if (snap.type === 'Center') {
        ctx.strokeStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); ctx.stroke();
      } else if (snap.type === 'Quadrant') {
        ctx.strokeStyle = '#facc15';
        ctx.beginPath(); ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x + 6, p.y); ctx.lineTo(p.x, p.y + 6); ctx.lineTo(p.x - 6, p.y); ctx.closePath(); ctx.stroke();
      } else if (snap.type === 'Intersection') {
        ctx.strokeStyle = '#f97316';
        ctx.beginPath(); ctx.moveTo(p.x - 5, p.y - 5); ctx.lineTo(p.x + 5, p.y + 5); ctx.moveTo(p.x + 5, p.y - 5); ctx.lineTo(p.x - 5, p.y + 5); ctx.stroke();
      }
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(p.x + 10, p.y - 16, snap.type.length * 6.5 + 10, 15);
      ctx.fillStyle = '#4ade80';
      ctx.font = '600 10px JetBrains Mono, monospace';
      ctx.fillText(snap.type, p.x + 14, p.y - 5);
      ctx.restore();
    }

    // ---- SAVE, LOAD & EXPORTS (JSON, PNG, SVG, DXF R12) ----
    exportProjectJSON() {
      return JSON.stringify({
        format: 'CodeHub-AutoCAD-Lab-Project',
        version: '1.0',
        savedAt: new Date().toISOString(),
        layers: this.layers,
        currentLayer: this.currentLayer,
        entities: this.entities
      }, null, 2);
    }

    loadProjectJSON(jsonStr) {
      const data = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      if (!data || !Array.isArray(data.entities)) throw new Error('Tệp dự án không đúng định dạng CodeHub CAD!');
      this.pushUndo();
      if (Array.isArray(data.layers) && data.layers.length) this.layers = data.layers;
      if (data.currentLayer) this.currentLayer = data.currentLayer;
      this.entities = data.entities;
      this.selectedIds.clear();
      this.zoomExtents();
      this.onStateChange();
      this.onLog(`Đã mở bản vẽ thành công (${this.entities.length} đối tượng).`, 'info');
      return true;
    }

    exportPNG() {
      if (!this.canvas) return null;
      return this.canvas.toDataURL('image/png');
    }

    exportSVG() {
      let minX = -20, minY = -20, maxX = 200, maxY = 160;
      const pts = [];
      this.entities.forEach(e => pts.push(...this._getEntitySamplePoints(e)));
      if (pts.length) {
        minX = Math.min(...pts.map(p => p.x)) - 20;
        maxX = Math.max(...pts.map(p => p.x)) + 20;
        minY = Math.min(...pts.map(p => p.y)) - 20;
        maxY = Math.max(...pts.map(p => p.y)) + 20;
      }
      const w = Math.max(100, maxX - minX), h = Math.max(100, maxY - minY);
      const fy = y => (maxY - y).toFixed(2);
      const fx = x => (x - minX).toFixed(2);
      const elems = [];

      for (const e of this.entities) {
        const lay = this.getLayer(e.layer);
        if (!lay.visible) continue;
        const dash = lay.linetype === 'dashed' ? ' stroke-dasharray="6,3"' : (lay.linetype === 'center' ? ' stroke-dasharray="10,3,2,3"' : '');
        const style = `fill="none" stroke="${lay.color}" stroke-width="${(lay.lineweight * 0.5).toFixed(2)}"${dash}`;
        if (e.type === 'line') {
          elems.push(`<line x1="${fx(e.x1)}" y1="${fy(e.y1)}" x2="${fx(e.x2)}" y2="${fy(e.y2)}" ${style}/>`);
        } else if (e.type === 'circle') {
          elems.push(`<circle cx="${fx(e.cx)}" cy="${fy(e.cy)}" r="${e.r.toFixed(2)}" ${style}/>`);
        } else if (e.type === 'rect') {
          elems.push(`<rect x="${fx(e.x)}" y="${fy(e.y + e.h)}" width="${e.w.toFixed(2)}" height="${e.h.toFixed(2)}" ${style}/>`);
        } else if (e.type === 'ellipse') {
          elems.push(`<ellipse cx="${fx(e.cx)}" cy="${fy(e.cy)}" rx="${e.rx.toFixed(2)}" ry="${e.ry.toFixed(2)}" ${style}/>`);
        } else if (e.type === 'pline' || e.type === 'polygon') {
          const pStr = (e.points || []).map(p => `${fx(p.x)},${fy(p.y)}`).join(' ');
          const tag = (e.closed || e.type === 'polygon') ? 'polygon' : 'polyline';
          elems.push(`<${tag} points="${pStr}" ${style}/>`);
        } else if (e.type === 'arc') {
          const sx = e.cx + e.r * Math.cos(e.startAngle), sy = e.cy + e.r * Math.sin(e.startAngle);
          const ex = e.cx + e.r * Math.cos(e.endAngle), ey = e.cy + e.r * Math.sin(e.endAngle);
          const sweep = e.ccw ? 0 : 1;
          const diff = e.ccw ? ((e.endAngle - e.startAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) : ((e.startAngle - e.endAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          const large = diff > Math.PI ? 1 : 0;
          elems.push(`<path d="M ${fx(sx)} ${fy(sy)} A ${e.r.toFixed(2)} ${e.r.toFixed(2)} 0 ${large} ${sweep} ${fx(ex)} ${fy(ey)}" ${style}/>`);
        } else if (e.type === 'text') {
          elems.push(`<text x="${fx(e.x)}" y="${fy(e.y)}" fill="${lay.color}" font-family="sans-serif" font-size="${e.size || 6}">${e.text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`);
        } else if (e.type === 'dim') {
          elems.push(`<line x1="${fx(e.x1)}" y1="${fy(e.y1)}" x2="${fx(e.x2)}" y2="${fy(e.y2)}" stroke="${lay.color}" stroke-width="0.6"/>`);
          elems.push(`<text x="${fx((e.x1 + e.x2) / 2)}" y="${fy((e.y1 + e.y2) / 2 + 3)}" fill="${lay.color}" font-family="monospace" font-size="5" text-anchor="middle">${e.label || e.value.toFixed(1)}</text>`);
        }
      }
      return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(2)} ${h.toFixed(2)}" width="${Math.round(w * 3)}" height="${Math.round(h * 3)}">\n  <rect width="100%" height="100%" fill="#091120"/>\n  ${elems.join('\n  ')}\n</svg>`;
    }

    exportDXF() {
      // Standards-compliant AutoCAD R12 (AC1009) ASCII DXF
      const lines = [
        '0', 'SECTION', '2', 'HEADER',
        '9', '$ACADVER', '1', 'AC1009',
        '9', '$INSUNITS', '70', '4', // 4 = Millimeters
        '0', 'ENDSEC',
        '0', 'SECTION', '2', 'TABLES',
        '0', 'TABLE', '2', 'LAYER', '70', String(this.layers.length)
      ];
      const aciMap = { '#f8fafc': 7, '#e2e8f0': 7, '#ef4444': 1, '#facc15': 2, '#4ade80': 3, '#22d3ee': 4, '#38bdf8': 5, '#a78bfa': 6, '#f97316': 30 };
      for (const l of this.layers) {
        const lt = l.linetype === 'dashed' ? 'DASHED' : (l.linetype === 'center' ? 'CENTER' : 'CONTINUOUS');
        lines.push('0', 'LAYER', '2', l.id, '70', '0', '62', String(aciMap[l.color] || 7), '6', lt);
      }
      lines.push('0', 'ENDTAB', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES');

      const pushLine = (lay, x1, y1, x2, y2) => {
        lines.push('0', 'LINE', '8', lay, '10', x1.toFixed(4), '20', y1.toFixed(4), '30', '0.0', '11', x2.toFixed(4), '21', y2.toFixed(4), '31', '0.0');
      };

      for (const e of this.entities) {
        if (!this.getLayer(e.layer).visible) continue;
        if (e.type === 'line') {
          pushLine(e.layer, e.x1, e.y1, e.x2, e.y2);
        } else if (e.type === 'circle') {
          lines.push('0', 'CIRCLE', '8', e.layer, '10', e.cx.toFixed(4), '20', e.cy.toFixed(4), '30', '0.0', '40', e.r.toFixed(4));
        } else if (e.type === 'arc') {
          const deg = a => ((a * 180 / Math.PI) % 360 + 360) % 360;
          const sa = e.ccw ? deg(e.startAngle) : deg(e.endAngle);
          const ea = e.ccw ? deg(e.endAngle) : deg(e.startAngle);
          lines.push('0', 'ARC', '8', e.layer, '10', e.cx.toFixed(4), '20', e.cy.toFixed(4), '30', '0.0', '40', e.r.toFixed(4), '50', sa.toFixed(4), '51', ea.toFixed(4));
        } else if (e.type === 'rect' || e.type === 'pline' || e.type === 'polygon') {
          const pts = e.type === 'rect'
            ? [{ x: e.x, y: e.y }, { x: e.x + e.w, y: e.y }, { x: e.x + e.w, y: e.y + e.h }, { x: e.x, y: e.y + e.h }]
            : (e.points || []);
          const closed = (e.type === 'rect' || e.type === 'polygon' || e.closed) ? 1 : 0;
          lines.push('0', 'POLYLINE', '8', e.layer, '66', '1', '70', String(closed));
          for (const p of pts) {
            lines.push('0', 'VERTEX', '8', e.layer, '10', p.x.toFixed(4), '20', p.y.toFixed(4), '30', '0.0');
          }
          lines.push('0', 'SEQEND');
        } else if (e.type === 'ellipse') {
          // Approximate ellipse as 48-vertex closed POLYLINE for universal R12 CNC compatibility
          lines.push('0', 'POLYLINE', '8', e.layer, '66', '1', '70', '1');
          for (let i = 0; i < 48; i++) {
            const a = (i * 2 * Math.PI) / 48;
            lines.push('0', 'VERTEX', '8', e.layer, '10', (e.cx + e.rx * Math.cos(a)).toFixed(4), '20', (e.cy + e.ry * Math.sin(a)).toFixed(4), '30', '0.0');
          }
          lines.push('0', 'SEQEND');
        } else if (e.type === 'text') {
          lines.push('0', 'TEXT', '8', e.layer, '10', e.x.toFixed(4), '20', e.y.toFixed(4), '30', '0.0', '40', String(e.size || 6), '1', e.text);
        } else if (e.type === 'dim') {
          pushLine(e.layer, e.x1, e.y1, e.x2, e.y2);
          lines.push('0', 'TEXT', '8', e.layer, '10', ((e.x1 + e.x2) / 2).toFixed(4), '20', ((e.y1 + e.y2) / 2 + 3).toFixed(4), '30', '0.0', '40', '4.0', '1', e.label || e.value.toFixed(1));
        }
      }
      lines.push('0', 'ENDSEC', '0', 'EOF');
      return lines.join('\r\n');
    }
  }

  // ============================================================================
  // 3D CAD ENGINE CLASS (Pure HTML5 Canvas 3D Solid & Wireframe Studio)
  // ============================================================================
  const MATERIALS_3D = {
    steel:    { name: 'Thép không gỉ (CT3/C45)', base: [148, 163, 184], edge: '#e2e8f0', density: 7.85 },
    aluminum: { name: 'Hợp kim Nhôm (6061)',     base: [186, 230, 253], edge: '#f0f9ff', density: 2.70 },
    brass:    { name: 'Đồng thau (Brass)',       base: [234, 179, 8],   edge: '#fef08a', density: 8.50 },
    wood:     { name: 'Gỗ Sồi tự nhiên (Oak)',   base: [217, 119, 6],   edge: '#fde68a', density: 0.75 },
    concrete: { name: 'Bê tông (Concrete)',      base: [100, 116, 139], edge: '#cbd5e1', density: 2.40 },
    glass:    { name: 'Kính cường lực (Glass)',  base: [56, 189, 248],  edge: '#bae6fd', density: 2.50, alpha: 0.42 }
  };

  class CodeHubCad3D {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.onMetrics = options.onMetrics || (() => {});

      this.mode = 'box'; // 'box' | 'cylinder' | 'sphere' | 'cone' | 'extrude' | 'revolve' | 'boolean' | 'furniture'
      this.visualStyle = 'conceptual'; // 'conceptual' | 'wireframe' | 'xray' | 'realistic'
      this.material = 'steel';

      this.params = {
        L: 100, W: 70, H: 50,
        R: 35, R2: 15,
        holeR: 18, boolOp: 'subtract', offsetX: 0, offsetY: 0,
        extrudeProfile: 'L-shape', taper: 0,
        revolveProfile: 'shaft', revolveAngle: 360
      };

      // Camera spherical angles (radians)
      this.yaw = -Math.PI / 4;     // SW Isometric
      this.pitch = 0.58;
      this.zoom = 2.4;
      this.dragging = false;
      this.lastMouse = null;

      if (this.canvas) {
        this._bindEvents();
        this.resize();
      }
    }

    resize() {
      if (!this.canvas || !this.canvas.parentElement) return;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(380, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
      this.viewW = w;
      this.viewH = h;
      this.dpr = dpr;
      this.render();
    }

    setView(preset) {
      const views = {
        sw:    { yaw: -Math.PI * 0.25, pitch: 0.58 },
        se:    { yaw: Math.PI * 0.25,  pitch: 0.58 },
        top:   { yaw: 0,               pitch: Math.PI / 2 - 0.01 },
        front: { yaw: 0,               pitch: 0.01 },
        right: { yaw: Math.PI / 2,     pitch: 0.01 },
        left:  { yaw: -Math.PI / 2,    pitch: 0.01 },
        back:  { yaw: Math.PI,         pitch: 0.01 }
      };
      const v = views[preset] || views.sw;
      this.yaw = v.yaw;
      this.pitch = v.pitch;
      this.render();
    }

    _bindEvents() {
      this.canvas.addEventListener('mousedown', (e) => {
        this.dragging = true;
        this.lastMouse = { x: e.clientX, y: e.clientY };
      });
      window.addEventListener('mousemove', (e) => {
        if (!this.dragging || !this.lastMouse) return;
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        this.yaw += dx * 0.01;
        this.pitch = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, this.pitch + dy * 0.01));
        this.lastMouse = { x: e.clientX, y: e.clientY };
        this.render();
      });
      window.addEventListener('mouseup', () => { this.dragging = false; });
      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.zoom = Math.max(0.4, Math.min(8, this.zoom * (e.deltaY < 0 ? 1.12 : 0.89)));
        this.render();
      }, { passive: false });
    }

    project(x, y, z) {
      // Rotate around Z (yaw), then tilt by pitch
      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
      const x1 = x * cy - y * sy;
      const y1 = x * sy + y * cy;
      const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
      const y2 = y1 * cp - z * sp;
      const z2 = y1 * sp + z * cp;
      const w = this.viewW || 720, h = this.viewH || 480;
      const persp = 950 / (950 - y2 * 0.7);
      return {
        x: w / 2 + x1 * this.zoom * persp,
        y: h / 2 - z2 * this.zoom * persp,
        depth: y2
      };
    }

    buildMesh() {
      const p = this.params;
      const faces = []; // { pts: [[x,y,z],...], tint?: [r,g,b] }
      const addQuad = (a, b, c, d, tint) => faces.push({ pts: [a, b, c, d], tint });
      const addTri = (a, b, c, tint) => faces.push({ pts: [a, b, c], tint });

      const addBox = (cx, cy, cz, L, W, H, tint) => {
        const x0 = cx - L / 2, x1 = cx + L / 2, y0 = cy - W / 2, y1 = cy + W / 2, z0 = cz, z1 = cz + H;
        addQuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], tint);
        addQuad([x0, y0, z1], [x0, y1, z1], [x1, y1, z1], [x1, y0, z1], tint);
        addQuad([x0, y0, z0], [x0, y0, z1], [x1, y0, z1], [x1, y0, z0], tint);
        addQuad([x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [x0, y1, z0], tint);
        addQuad([x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0], tint);
        addQuad([x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], tint);
      };

      const addFrustum = (cx, cy, z0, z1, rBot, rTop, segs = 28, tint) => {
        const bot = [], top = [];
        for (let i = 0; i < segs; i++) {
          const a = (i * 2 * Math.PI) / segs;
          bot.push([cx + rBot * Math.cos(a), cy + rBot * Math.sin(a), z0]);
          top.push([cx + rTop * Math.cos(a), cy + rTop * Math.sin(a), z1]);
        }
        for (let i = 0; i < segs; i++) {
          const n = (i + 1) % segs;
          if (rTop > 0.1) addQuad(bot[i], bot[n], top[n], top[i], tint);
          else addTri(bot[i], bot[n], [cx, cy, z1], tint);
        }
        if (rBot > 0.1) faces.push({ pts: [...bot].reverse(), tint });
        if (rTop > 0.1) faces.push({ pts: top, tint });
      };

      let vol = 0, area = 0, bbox = '';

      if (this.mode === 'box') {
        addBox(0, 0, -p.H / 2, p.L, p.W, p.H);
        vol = p.L * p.W * p.H;
        area = 2 * (p.L * p.W + p.L * p.H + p.W * p.H);
        bbox = `${p.L} × ${p.W} × ${p.H} mm`;
      } else if (this.mode === 'cylinder') {
        addFrustum(0, 0, -p.H / 2, p.H / 2, p.R, p.R, 30);
        vol = Math.PI * p.R * p.R * p.H;
        area = 2 * Math.PI * p.R * (p.R + p.H);
        bbox = `Ø${(p.R * 2).toFixed(0)} × Cao ${p.H} mm`;
      } else if (this.mode === 'cone') {
        const r2 = Math.min(p.R - 1, Math.max(0, p.R2));
        addFrustum(0, 0, -p.H / 2, p.H / 2, p.R, r2, 30);
        vol = (Math.PI * p.H / 3) * (p.R * p.R + p.R * r2 + r2 * r2);
        const slant = Math.hypot(p.H, p.R - r2);
        area = Math.PI * (p.R * p.R + r2 * r2 + (p.R + r2) * slant);
        bbox = `R₁=${p.R}, R₂=${r2}, Cao ${p.H} mm`;
      } else if (this.mode === 'sphere') {
        const stacks = 14, slices = 24;
        for (let i = 0; i < stacks; i++) {
          const phi1 = -Math.PI / 2 + (i * Math.PI) / stacks;
          const phi2 = -Math.PI / 2 + ((i + 1) * Math.PI) / stacks;
          for (let j = 0; j < slices; j++) {
            const th1 = (j * 2 * Math.PI) / slices;
            const th2 = ((j + 1) * 2 * Math.PI) / slices;
            const pt = (ph, th) => [p.R * Math.cos(ph) * Math.cos(th), p.R * Math.cos(ph) * Math.sin(th), p.R * Math.sin(ph)];
            addQuad(pt(phi1, th1), pt(phi1, th2), pt(phi2, th2), pt(phi2, th1));
          }
        }
        vol = (4 / 3) * Math.PI * Math.pow(p.R, 3);
        area = 4 * Math.PI * p.R * p.R;
        bbox = `Ø${(p.R * 2).toFixed(0)} mm (Khối cầu)`;
      } else if (this.mode === 'extrude') {
        let poly2D = [];
        if (p.extrudeProfile === 'L-shape') {
          poly2D = [[-50, -40], [50, -40], [50, -10], [-15, -10], [-15, 40], [-50, 40]];
        } else if (p.extrudeProfile === 'T-shape') {
          poly2D = [[-50, 15], [50, 15], [50, 40], [-50, 40], [-50, 15]];
          poly2D = [[-15, -40], [15, -40], [15, 15], [50, 15], [50, 40], [-50, 40], [-50, 15], [-15, 15]];
        } else {
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            poly2D.push([48 * Math.cos(a), 48 * Math.sin(a)]);
          }
        }
        const scaleTop = Math.max(0.35, 1 - (p.taper || 0) * 0.025);
        const z0 = -p.H / 2, z1 = p.H / 2;
        const bot = poly2D.map(([x, y]) => [x, y, z0]);
        const top = poly2D.map(([x, y]) => [x * scaleTop, y * scaleTop, z1]);
        for (let i = 0; i < bot.length; i++) {
          const n = (i + 1) % bot.length;
          addQuad(bot[i], bot[n], top[n], top[i]);
        }
        faces.push({ pts: [...bot].reverse() });
        faces.push({ pts: top });
        // Shoelace area
        let a2d = 0;
        for (let i = 0; i < poly2D.length; i++) {
          const [x1, y1] = poly2D[i], [x2, y2] = poly2D[(i + 1) % poly2D.length];
          a2d += x1 * y2 - x2 * y1;
        }
        a2d = Math.abs(a2d) / 2;
        vol = (p.H / 3) * (a2d + a2d * scaleTop * scaleTop + a2d * scaleTop);
        area = a2d * (1 + scaleTop * scaleTop) + 280 * p.H;
        bbox = `EXTRUDE (${p.extrudeProfile}) • Cao ${p.H} mm • Côn ${p.taper}°`;
      } else if (this.mode === 'revolve') {
        const profiles = {
          shaft: [[14, -45], [28, -45], [28, -20], [42, -20], [42, 20], [28, 20], [28, 45], [14, 45]],
          flange: [[18, -30], [52, -30], [52, -14], [30, -14], [30, 30], [18, 30]],
          vase: [[0, -48], [26, -48], [38, -15], [22, 18], [32, 48], [26, 48], [16, 18], [30, -15], [20, -40], [0, -40]]
        };
        const prof = profiles[p.revolveProfile] || profiles.shaft;
        const maxRad = (Math.max(30, Math.min(360, p.revolveAngle || 360)) * Math.PI) / 180;
        const steps = Math.max(8, Math.round((p.revolveAngle || 360) / 15));
        for (let s = 0; s < steps; s++) {
          const a1 = (s * maxRad) / steps, a2 = ((s + 1) * maxRad) / steps;
          for (let i = 0; i < prof.length; i++) {
            const [r1, z1] = prof[i], [r2, z2] = prof[(i + 1) % prof.length];
            addQuad(
              [r1 * Math.cos(a1), r1 * Math.sin(a1), z1],
              [r2 * Math.cos(a1), r2 * Math.sin(a1), z2],
              [r2 * Math.cos(a2), r2 * Math.sin(a2), z2],
              [r1 * Math.cos(a2), r1 * Math.sin(a2), z1]
            );
          }
        }
        // Cut caps if angle < 360
        if ((p.revolveAngle || 360) < 359) {
          faces.push({ pts: prof.map(([r, z]) => [r, 0, z]), tint: [249, 115, 22] });
          faces.push({ pts: prof.map(([r, z]) => [r * Math.cos(maxRad), r * Math.sin(maxRad), z]).reverse(), tint: [249, 115, 22] });
        }
        // Pappus centroid volume
        let vFull = 0;
        for (let i = 0; i < prof.length; i++) {
          const [r1, z1] = prof[i], [r2, z2] = prof[(i + 1) % prof.length];
          vFull += (Math.PI / 3) * (z2 - z1) * (r1 * r1 + r1 * r2 + r2 * r2);
        }
        vol = Math.abs(vFull) * ((p.revolveAngle || 360) / 360);
        area = Math.pow(vol, 2 / 3) * 6.8;
        bbox = `REVOLVE (${p.revolveProfile}) • Góc ${p.revolveAngle}°`;
      } else if (this.mode === 'boolean') {
        const L = p.L, W = p.W, H = p.H, r = Math.min(Math.min(L, W) / 2 - 4, Math.max(6, p.holeR));
        const ox = p.offsetX || 0, oy = p.offsetY || 0;
        const vBox = L * W * H, vCyl = Math.PI * r * r * H;
        if (p.boolOp === 'union') {
          addBox(0, 0, -H / 2, L, W, H);
          addFrustum(ox, oy, -H / 2, H / 2 + 28, r, r, 24, [56, 189, 248]);
          vol = vBox + Math.PI * r * r * 28;
          area = 2 * (L * W + L * H + W * H) + 2 * Math.PI * r * 28;
          bbox = `UNION (A ∪ B): BOX ${L}×${W}×${H} + CYL R${r}`;
        } else if (p.boolOp === 'intersect') {
          addFrustum(ox, oy, -H / 2, H / 2, r, r, 28, [74, 222, 128]);
          // Ghost wireframe of box drawn separately
          vol = vCyl;
          area = 2 * Math.PI * r * (r + H);
          bbox = `INTERSECT (A ∩ B): Phần giao trụ R${r} × Cao ${H}`;
        } else {
          // SUBTRACT: box with real through-hole ring faces!
          addBox(0, 0, -H / 2, L, W, H);
          // Draw contrasting inner hole cylinder wall & rings
          addFrustum(ox, oy, -H / 2 - 0.6, H / 2 + 0.6, r, r, 26, [15, 23, 42]);
          vol = Math.max(0, vBox - vCyl);
          area = 2 * (L * W + L * H + W * H) - 2 * Math.PI * r * r + 2 * Math.PI * r * H;
          bbox = `SUBTRACT (A \\ B): BOX ${L}×${W}×${H} − Lỗ Ø${r * 2}`;
        }
      } else if (this.mode === 'furniture') {
        // Modern study desk 3D model (scaled 1:10 visually from mm: L=120->1200mm, W=60->600mm, H=75->750mm)
        const dL = Math.max(80, p.L * 1.2), dW = Math.max(45, p.W * 0.85), dH = Math.max(55, p.H * 1.4);
        const woodTint = [217, 119, 6], steelTint = [71, 85, 105], drawerTint = [180, 83, 9];
        const legW = 5;
        // Tabletop
        addBox(0, 0, dH / 2 - 4, dL, dW, 4, woodTint);
        // 4 Steel legs
        addBox(-dL / 2 + legW, -dW / 2 + legW, -dH / 2, legW, legW, dH - 4, steelTint);
        addBox(dL / 2 - legW, -dW / 2 + legW, -dH / 2, legW, legW, dH - 4, steelTint);
        addBox(-dL / 2 + legW, dW / 2 - legW, -dH / 2, legW, legW, dH - 4, steelTint);
        addBox(dL / 2 - legW, dW / 2 - legW, -dH / 2, legW, legW, dH - 4, steelTint);
        // Back crossbeam
        addBox(0, dW / 2 - legW, -dH / 2 + 16, dL - 2 * legW, 3, 4, steelTint);
        // Right drawer cabinet
        const cabW = dL * 0.32, cabH = dH * 0.62;
        addBox(dL / 2 - cabW / 2 - legW - 1, 0, dH / 2 - 4 - cabH, cabW, dW - 6, cabH, drawerTint);
        // Real mm metrics (×10 scale)
        const rL = Math.round(dL * 10), rW = Math.round(dW * 10), rH = Math.round(dH * 10);
        vol = (rL * rW * 25) + (4 * 40 * 40 * (rH - 25)) + (400 * 550 * 450 * 0.25);
        area = (2 * rL * rW) * 1.8;
        bbox = `Bàn 3D: ${rL} × ${rW} × ${rH} mm (Gỗ MDF + Thép hộp)`;
      }

      const mat = MATERIALS_3D[this.material] || MATERIALS_3D.steel;
      const massKg = (vol / 1000) * mat.density / 1000;
      return { faces, metrics: { volumeMm3: vol, volumeCm3: vol / 1000, areaMm2: area, massKg, bbox, materialName: mat.name } };
    }

    render() {
      const { faces, metrics } = this.buildMesh();
      this.onMetrics(metrics);
      if (!this.ctx) return metrics;

      const ctx = this.ctx;
      const w = this.viewW || 720, h = this.viewH || 480;
      const isDark = typeof document === 'undefined' || document.documentElement.classList.contains('dark');

      ctx.save();
      ctx.setTransform(this.dpr || 1, 0, 0, this.dpr || 1, 0, 0);

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      if (isDark) { bg.addColorStop(0, '#0b1629'); bg.addColorStop(1, '#060c18'); }
      else { bg.addColorStop(0, '#eef2ff'); bg.addColorStop(1, '#e2e8f0'); }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Ground grid on Z = -params.H/2
      const gz = -this.params.H / 2;
      ctx.strokeStyle = isDark ? 'rgba(51,65,85,0.45)' : 'rgba(148,163,184,0.45)';
      ctx.lineWidth = 0.8;
      for (let i = -100; i <= 100; i += 20) {
        const a = this.project(i, -100, gz), b = this.project(i, 100, gz);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        const c = this.project(-100, i, gz), d = this.project(100, i, gz);
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke();
      }

      // Oxyz RGB Axes
      const o = this.project(0, 0, gz);
      const axX = this.project(95, 0, gz), axY = this.project(0, 95, gz), axZ = this.project(0, 0, gz + 95);
      const drawAxis = (end, color, label) => {
        ctx.strokeStyle = color; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(end.x, end.y); ctx.stroke();
        ctx.fillStyle = color; ctx.font = 'bold 12px JetBrains Mono, monospace';
        ctx.fillText(label, end.x + 5, end.y + 4);
      };
      drawAxis(axX, '#ef4444', '+X');
      drawAxis(axY, '#22c55e', '+Y');
      drawAxis(axZ, '#38bdf8', '+Z');

      // Project & depth-sort faces (Painter's algorithm)
      const lightDir = { x: 0.45, y: -0.6, z: 0.66 };
      const mat = MATERIALS_3D[this.material] || MATERIALS_3D.steel;
      const projFaces = faces.map(f => {
        const p2 = f.pts.map(([x, y, z]) => this.project(x, y, z));
        const depth = p2.reduce((s, p) => s + p.depth, 0) / p2.length;
        // Surface normal for directional shading
        const [a, b, c] = f.pts;
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
        const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const nl = Math.hypot(nx, ny, nz) || 1;
        const dot = Math.abs((nx * lightDir.x + ny * lightDir.y + nz * lightDir.z) / nl);
        return { p2, depth, shade: 0.42 + 0.58 * dot, tint: f.tint };
      }).sort((a, b) => a.depth - b.depth);

      for (const f of projFaces) {
        ctx.beginPath();
        ctx.moveTo(f.p2[0].x, f.p2[0].y);
        for (let i = 1; i < f.p2.length; i++) ctx.lineTo(f.p2[i].x, f.p2[i].y);
        ctx.closePath();

        const rgb = f.tint || mat.base;
        if (this.visualStyle === 'wireframe') {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        } else if (this.visualStyle === 'xray') {
          ctx.fillStyle = `rgba(${Math.round(rgb[0] * f.shade)}, ${Math.round(rgb[1] * f.shade)}, ${Math.round(rgb[2] * f.shade)}, 0.25)`;
          ctx.fill();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          const alpha = mat.alpha !== undefined ? mat.alpha : 0.94;
          const mult = this.visualStyle === 'realistic' ? (0.35 + 0.78 * f.shade) : f.shade;
          const r = Math.min(255, Math.round(rgb[0] * mult));
          const g = Math.min(255, Math.round(rgb[1] * mult));
          const b = Math.min(255, Math.round(rgb[2] * mult));
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
          ctx.fill();
          ctx.strokeStyle = this.visualStyle === 'realistic' ? `rgba(255,255,255,0.22)` : (isDark ? 'rgba(226,232,240,0.45)' : 'rgba(15,23,42,0.4)');
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      // HUD info overlay
      ctx.fillStyle = isDark ? 'rgba(15,23,42,0.75)' : 'rgba(255,255,255,0.85)';
      ctx.fillRect(14, 14, 245, 52);
      ctx.strokeStyle = 'rgba(56,189,248,0.4)';
      ctx.strokeRect(14, 14, 245, 52);
      ctx.fillStyle = isDark ? '#38bdf8' : '#1d4ed8';
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText(`3D ${this.mode.toUpperCase()} • ${this.visualStyle.toUpperCase()}`, 24, 34);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '10.5px Be Vietnam Pro, sans-serif';
      ctx.fillText('Kéo chuột: Orbit 360° • Cuộn: Zoom', 24, 54);

      ctx.restore();
      return metrics;
    }
  }

  // ============================================================================
  // 8 INTERACTIVE PRACTICE EXERCISES WITH AUTOMATED GEOMETRY GRADING
  // ============================================================================
  const AUTOCAD_PRACTICE_EXERCISES = [
    {
      id: 'ex-basic-rect', mode: '2d', level: 'Cơ bản', lesson: 12,
      title: 'Bài TH 1. Vẽ hình cơ bản theo kích thước',
      desc: 'Dựng tấm chữ nhật kích thước 120 × 80 mm đặt từ góc (0,0) và khoét 1 lỗ tròn đồng tâm bán kính R = 20 mm tại tâm (60,40).',
      ghost: [
        { type: 'rect', layer: 'Net_Dam', x: 0, y: 0, w: 120, h: 80 },
        { type: 'circle', layer: 'Net_Dam', cx: 60, cy: 40, r: 20 }
      ],
      starter: [],
      check(cad2d) {
        const ents = cad2d.entities;
        const hasRect = ents.some(e => e.type === 'rect' && Math.abs(e.w - 120) <= 4 && Math.abs(e.h - 80) <= 4);
        const hasCircle = ents.some(e => e.type === 'circle' && Math.abs(e.r - 20) <= 2.5);
        const concentric = ents.some(r => r.type === 'rect' && ents.some(c => c.type === 'circle' && Math.hypot(c.cx - (r.x + r.w / 2), c.cy - (r.y + r.h / 2)) <= 5));
        return [
          { label: 'Hình chữ nhật kích thước 120 × 80 mm (sai số ≤ 4 mm)', pass: hasRect },
          { label: 'Đường tròn bán kính R = 20 mm (Ø40 mm)', pass: hasCircle },
          { label: 'Đường tròn đặt đồng tâm chính giữa hình chữ nhật', pass: concentric }
        ];
      }
    },
    {
      id: 'ex-mech-plate', mode: '2d', level: 'Trung bình', lesson: 35,
      title: 'Bài TH 2. Chi tiết cơ khí – Tấm bản mã',
      desc: 'Vẽ tấm bản mã 140 × 90 mm (bo góc FILLET R15 càng tốt!), có 1 lỗ trục giữa Ø36 (R18) và ít nhất 2 lỗ bu-lông Ø14 (R7), kèm ít nhất 1 kích thước DIM.',
      ghost: [
        { type: 'rect', layer: 'Net_Dam', x: 0, y: 0, w: 140, h: 90 },
        { type: 'circle', layer: 'Net_Dam', cx: 70, cy: 45, r: 18 },
        { type: 'circle', layer: 'Net_Dam', cx: 25, cy: 45, r: 7 },
        { type: 'circle', layer: 'Net_Dam', cx: 115, cy: 45, r: 7 }
      ],
      starter: [{ id: 'st_m1', type: 'line', layer: 'Net_Tam', x1: -10, y1: 45, x2: 150, y2: 45 }],
      check(cad2d) {
        const ents = cad2d.entities;
        const hasBody = ents.some(e => e.type === 'rect' && Math.abs(e.w - 140) <= 8 && Math.abs(e.h - 90) <= 8) || (ents.filter(e => e.type === 'arc').length >= 4 && ents.filter(e => e.type === 'line').length >= 4);
        const circles = ents.filter(e => e.type === 'circle');
        const hasCenterHole = circles.some(c => c.r >= 15 && c.r <= 22);
        const hasBoltHoles = circles.filter(c => c.r >= 5 && c.r <= 10).length >= 2;
        const hasDim = ents.some(e => e.type === 'dim');
        return [
          { label: 'Khung bản mã 140 × 90 mm (hoặc đã bo góc FILLET)', pass: hasBody },
          { label: 'Lỗ trục chính Ø36 (R ≈ 18 mm)', pass: hasCenterHole },
          { label: 'Tối thiểu 2 lỗ bu-lông Ø14 (R ≈ 7 mm)', pass: hasBoltHoles },
          { label: 'Có ghi ít nhất 1 kích thước kỹ thuật (DIM)', pass: hasDim }
        ];
      }
    },
    {
      id: 'ex-floorplan', mode: '2d', level: 'Trung bình', lesson: 38,
      title: 'Bài TH 3. Mặt bằng nhà ở (Tường bao & Vách ngăn)',
      desc: 'Dựng tường bao ngoài 200 × 120 mm, dùng OFFSET khoảng 10 mm tạo tường trong và vẽ thêm ít nhất 1 vách ngăn chia phòng.',
      ghost: [
        { type: 'rect', layer: 'Net_Dam', x: 0, y: 0, w: 200, h: 120 },
        { type: 'rect', layer: 'Net_Dam', x: 10, y: 10, w: 180, h: 100 },
        { type: 'line', layer: 'Net_Dam', x1: 110, y1: 10, x2: 110, y2: 110 }
      ],
      starter: [],
      check(cad2d) {
        const rects = cad2d.entities.filter(e => e.type === 'rect');
        const lines = cad2d.entities.filter(e => e.type === 'line');
        const outer = rects.some(r => Math.abs(r.w - 200) <= 10 && Math.abs(r.h - 120) <= 10);
        const inner = rects.some(r => Math.abs(r.w - 180) <= 10 && Math.abs(r.h - 100) <= 10);
        const hasWall = lines.length >= 1;
        return [
          { label: 'Khung tường bao ngoài 200 × 120 mm', pass: outer },
          { label: 'Khung tường trong tạo bằng OFFSET (180 × 100 mm)', pass: inner },
          { label: 'Có ít nhất 1 đường vách ngăn chia phòng', pass: hasWall }
        ];
      }
    },
    {
      id: 'ex-door', mode: '2d', level: 'Cơ bản', lesson: 38,
      title: 'Bài TH 4. Vẽ ký hiệu Cửa đi mở quay 90° & Cửa sổ',
      desc: 'Vẽ cánh cửa đi rộng 80 mm (đoạn LINE đứng hoặc chữ nhật mỏng) kèm cung mở cánh 90° bằng lệnh ARC (bán kính R ≈ 80 mm).',
      ghost: [
        { type: 'line', layer: 'Net_Dam', x1: 0, y1: 0, x2: 0, y2: 80 },
        { type: 'arc', layer: 'Net_Manh', cx: 0, cy: 0, r: 80, startAngle: 0, endAngle: Math.PI / 2, ccw: true },
        { type: 'line', layer: 'Net_Dam', x1: -30, y1: 0, x2: 0, y2: 0 },
        { type: 'line', layer: 'Net_Dam', x1: 80, y1: 0, x2: 110, y2: 0 }
      ],
      starter: [
        { id: 'st_d1', type: 'line', layer: 'Net_Dam', x1: -30, y1: 0, x2: 0, y2: 0 },
        { id: 'st_d2', type: 'line', layer: 'Net_Dam', x1: 80, y1: 0, x2: 110, y2: 0 }
      ],
      check(cad2d) {
        const hasLeaf = cad2d.entities.some(e => (e.type === 'line' && Math.abs(dist2D({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }) - 80) <= 8) || (e.type === 'rect' && Math.abs(Math.max(e.w, e.h) - 80) <= 8));
        const hasArc = cad2d.entities.some(e => e.type === 'arc' && Math.abs(e.r - 80) <= 12);
        return [
          { label: 'Cánh cửa dài 80 mm xuất phát từ bản lề', pass: hasLeaf },
          { label: 'Cung tròn quỹ đạo mở cánh ARC bán kính R ≈ 80 mm', pass: hasArc }
        ];
      }
    },
    {
      id: 'ex-furniture', mode: '2d', level: 'Trung bình', lesson: 40,
      title: 'Bài TH 5. Bố trí Bàn học, Ghế & Tủ nội thất',
      desc: 'Chọn Layer Noi_That, vẽ Bàn học 120 × 60 mm, Ghế ngồi 45 × 45 mm đặt phía trước bàn và Tủ quần áo 140 × 60 mm.',
      ghost: [
        { type: 'rect', layer: 'Noi_That', x: 0, y: 80, w: 120, h: 60 },
        { type: 'rect', layer: 'Noi_That', x: 37.5, y: 25, w: 45, h: 45 },
        { type: 'rect', layer: 'Noi_That', x: 160, y: 40, w: 60, h: 140 }
      ],
      starter: [],
      check(cad2d) {
        const rects = cad2d.entities.filter(e => e.type === 'rect');
        const hasDesk = rects.some(r => (Math.abs(r.w - 120) <= 10 && Math.abs(r.h - 60) <= 10) || (Math.abs(r.h - 120) <= 10 && Math.abs(r.w - 60) <= 10));
        const hasChair = rects.some(r => Math.abs(r.w - 45) <= 8 && Math.abs(r.h - 45) <= 8);
        const hasWardrobe = rects.some(r => (Math.abs(r.w - 140) <= 12 && Math.abs(r.h - 60) <= 10) || (Math.abs(r.h - 140) <= 12 && Math.abs(r.w - 60) <= 10));
        const onLayer = rects.some(r => r.layer === 'Noi_That');
        return [
          { label: 'Bàn học chuẩn 120 × 60 mm', pass: hasDesk },
          { label: 'Ghế ngồi 45 × 45 mm', pass: hasChair },
          { label: 'Tủ quần áo 140 × 60 mm', pass: hasWardrobe },
          { label: 'Đặt đối tượng đúng Layer Noi_That', pass: onLayer }
        ];
      }
    },
    {
      id: 'ex-electrical', mode: '2d', level: 'Trung bình', lesson: 42,
      title: 'Bài TH 6. Vẽ Sơ đồ Điện Dân Dụng cơ bản',
      desc: 'Trên Layer Dien_Nuoc, vẽ 1 Tủ điện (hình chữ nhật), tối thiểu 2 Bóng đèn chiếu sáng (đường tròn) và các đường dây nối liên kết (LINE/ARC).',
      ghost: [
        { type: 'rect', layer: 'Dien_Nuoc', x: 0, y: 40, w: 30, h: 20 },
        { type: 'circle', layer: 'Dien_Nuoc', cx: 80, cy: 90, r: 12 },
        { type: 'circle', layer: 'Dien_Nuoc', cx: 150, cy: 90, r: 12 },
        { type: 'line', layer: 'Dien_Nuoc', x1: 30, y1: 50, x2: 80, y2: 78 },
        { type: 'line', layer: 'Dien_Nuoc', x1: 92, y1: 90, x2: 138, y2: 90 }
      ],
      starter: [{ id: 'st_e1', type: 'rect', layer: 'Net_Manh', x: -10, y: 0, w: 200, h: 130 }],
      check(cad2d) {
        const mep = cad2d.entities.filter(e => e.layer === 'Dien_Nuoc');
        const hasDB = mep.some(e => e.type === 'rect');
        const hasLamps = mep.filter(e => e.type === 'circle').length >= 2;
        const hasWires = mep.filter(e => e.type === 'line' || e.type === 'arc' || e.type === 'pline').length >= 2;
        return [
          { label: 'Vẽ Tủ điện phân phối (hình chữ nhật trên Layer Dien_Nuoc)', pass: hasDB },
          { label: 'Bố trí tối thiểu 2 bóng đèn chiếu sáng (đường tròn)', pass: hasLamps },
          { label: 'Vẽ tối thiểu 2 đoạn dây dẫn nối mạch', pass: hasWires }
        ];
      }
    },
    {
      id: 'ex-3d-boolean', mode: '3d', level: 'Nâng cao', lesson: 49,
      title: 'Bài TH 7. Dựng hình 3D Khối hộp khoét lỗ xuyên (SUBTRACT)',
      desc: 'Chuyển sang 3D CAD Studio → Chế độ BOOLEAN → Chọn phép trừ SUBTRACT, thiết lập Khối hộp 100 × 80 × 40 mm trừ Lỗ trụ bán kính R = 20 mm.',
      check3d(cad3d) {
        const p = cad3d.params;
        return [
          { label: 'Đang ở chế độ 3D BOOLEAN với phép toán SUBTRACT', pass: cad3d.mode === 'boolean' && p.boolOp === 'subtract' },
          { label: 'Kích thước khối hộp chuẩn 100 × 80 × 40 mm', pass: p.L === 100 && p.W === 80 && p.H === 40 },
          { label: 'Bán kính lỗ xuyên R = 20 mm (Ø40 mm)', pass: p.holeR === 20 }
        ];
      }
    },
    {
      id: 'ex-3d-revolve', mode: '3d', level: 'Nâng cao', lesson: 48,
      title: 'Bài TH 8. Tạo khối tròn xoay 3D – Trục bậc bổ 1/4 (REVOLVE)',
      desc: 'Chuyển sang 3D CAD Studio → Chế độ REVOLVE → Chọn biên dạng Trục bậc (shaft), đặt góc xoay 270° (bổ 1/4 lộ mặt cắt) và gán vật liệu Thép.',
      check3d(cad3d) {
        const p = cad3d.params;
        return [
          { label: 'Đang ở chế độ tạo khối tròn xoay REVOLVE', pass: cad3d.mode === 'revolve' },
          { label: 'Chọn mặt cắt Trục bậc (shaft) và góc quay 270° (bổ 1/4)', pass: p.revolveProfile === 'shaft' && p.revolveAngle === 270 },
          { label: 'Gán vật liệu Thép không gỉ (steel)', pass: cad3d.material === 'steel' }
        ];
      }
    }
  ];

  root.CodeHubAutoCAD = {
    DEFAULT_LAYERS,
    MATERIALS_3D,
    CodeHubCad2D,
    CodeHubCad3D,
    AUTOCAD_PRACTICE_EXERCISES
  };
})(typeof window !== 'undefined' ? window : globalThis);
