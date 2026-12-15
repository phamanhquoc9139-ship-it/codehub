/* ============================================================================
 * CodeHub CorelDRAW – Real 2D Vector Boolean Engine, 60 Visual SVG Diagrams,
 * and 12 Dedicated Inline Interactive Simulations (100% Pure HTML5 SVG/Canvas)
 * Independent educational simulation by Học viện CodeHub — zero external CDN.
 * ============================================================================ */
(function (global) {
  'use strict';

  // ==========================================================================
  // 1. REAL 2D VECTOR BOOLEAN GEOMETRY ENGINE (window.CodeHubVectorBool)
  // ==========================================================================
  const EPS = 1e-6;

  function signedArea(ring) {
    let a = 0;
    for (let i = 0, n = ring.length; i < n; i++) {
      const p1 = ring[i], p2 = ring[(i + 1) % n];
      a += p1[0] * p2[1] - p2[0] * p1[1];
    }
    return a * 0.5;
  }

  function ensureCCW(ring) {
    return signedArea(ring) < 0 ? ring.slice().reverse() : ring.slice();
  }

  function pointInRing(pt, ring) {
    let inside = false;
    const x = pt[0], y = pt[1];
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      const intersect = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-15) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointInMultiRing(pt, rings) {
    let parity = false;
    for (let r = 0; r < rings.length; r++) {
      if (pointInRing(pt, rings[r])) parity = !parity;
    }
    return parity;
  }

  function segIntersect(a1, a2, b1, b2) {
    const rX = a2[0] - a1[0], rY = a2[1] - a1[1];
    const sX = b2[0] - b1[0], sY = b2[1] - b1[1];
    const denom = rX * sY - rY * sX;
    if (Math.abs(denom) < 1e-10) return null;
    const qpX = b1[0] - a1[0], qpY = b1[1] - a1[1];
    const t = (qpX * sY - qpY * sX) / denom;
    const u = (qpX * rY - qpY * rX) / denom;
    if (t > 1e-7 && t < 1 - 1e-7 && u > 1e-7 && u < 1 - 1e-7) {
      return { t, u, x: a1[0] + t * rX, y: a1[1] + t * rY };
    }
    return null;
  }

  function splitRingSegments(ringsA, ringsB) {
    const segs = [];
    for (const ring of ringsA) {
      const n = ring.length;
      for (let i = 0; i < n; i++) {
        const p1 = ring[i], p2 = ring[(i + 1) % n];
        const ts = [0, 1];
        for (const other of ringsB) {
          const m = other.length;
          for (let j = 0; j < m; j++) {
            const hit = segIntersect(p1, p2, other[j], other[(j + 1) % m]);
            if (hit) ts.push(hit.t);
          }
        }
        ts.sort((a, b) => a - b);
        for (let k = 0; k < ts.length - 1; k++) {
          if (ts[k + 1] - ts[k] < 1e-6) continue;
          const t0 = ts[k], t1 = ts[k + 1];
          const s1 = [p1[0] + t0 * (p2[0] - p1[0]), p1[1] + t0 * (p2[1] - p1[1])];
          const s2 = [p1[0] + t1 * (p2[0] - p1[0]), p1[1] + t1 * (p2[1] - p1[1])];
          segs.push([s1, s2]);
        }
      }
    }
    return segs;
  }

  function stitchSegments(segments) {
    const unused = segments.map((s, idx) => ({ p1: s[0], p2: s[1], used: false, idx }));
    const loops = [];
    const tol = 0.35;

    function dist(a, b) {
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    }

    for (let i = 0; i < unused.length; i++) {
      if (unused[i].used) continue;
      unused[i].used = true;
      const loop = [unused[i].p1, unused[i].p2];
      let guard = 0;
      while (guard++ < unused.length + 5) {
        const tail = loop[loop.length - 1];
        if (loop.length >= 3 && dist(tail, loop[0]) < tol) {
          loop.pop();
          break;
        }
        let bestIdx = -1, bestDist = tol;
        for (let j = 0; j < unused.length; j++) {
          if (unused[j].used) continue;
          const d = dist(tail, unused[j].p1);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = j;
          }
        }
        if (bestIdx === -1) break;
        unused[bestIdx].used = true;
        loop.push(unused[bestIdx].p2);
      }
      if (loop.length >= 3 && Math.abs(signedArea(loop)) > 1) {
        loops.push(loop);
      }
    }
    return loops;
  }

  // Nudge ring B by tiny deterministic irrational offset to eliminate collinear degeneracies
  function nudgeRings(rings, dx, dy) {
    return rings.map(r => r.map(p => [p[0] + dx, p[1] + dy]));
  }

  function booleanOp(ringsAIn, ringsBIn, op) {
    const ringsA = ringsAIn.map(ensureCCW);
    const ringsB = nudgeRings(ringsBIn.map(ensureCCW), 0.000137, 0.000193);

    if (op === 'combine') {
      return { rings: ringsA.concat(ringsB), fillRule: 'evenodd' };
    }
    if (op === 'breakApart') {
      return { rings: ringsA.concat(ringsB), fillRule: 'nonzero', separate: true };
    }

    const segsA = splitRingSegments(ringsA, ringsB);
    const segsB = splitRingSegments(ringsB, ringsA);

    const aOut = [], aIn = [], bOut = [], bIn = [];
    for (const s of segsA) {
      const mid = [(s[0][0] + s[1][0]) * 0.5, (s[0][1] + s[1][1]) * 0.5];
      if (pointInMultiRing(mid, ringsB)) aIn.push(s);
      else aOut.push(s);
    }
    for (const s of segsB) {
      const mid = [(s[0][0] + s[1][0]) * 0.5, (s[0][1] + s[1][1]) * 0.5];
      if (pointInMultiRing(mid, ringsA)) bIn.push(s);
      else bOut.push(s);
    }

    const rev = segs => segs.map(s => [s[1], s[0]]);

    if (op === 'union' || op === 'weld') {
      return { rings: stitchSegments(aOut.concat(bOut)), fillRule: 'evenodd' };
    }
    if (op === 'intersect') {
      return { rings: stitchSegments(aIn.concat(bIn)), fillRule: 'evenodd' };
    }
    if (op === 'difference' || op === 'trim') {
      // A minus B
      return { rings: stitchSegments(aOut.concat(rev(bIn))), fillRule: 'evenodd' };
    }
    if (op === 'backMinusFront') {
      return { rings: stitchSegments(aOut.concat(rev(bIn))), fillRule: 'evenodd' };
    }
    if (op === 'frontMinusBack') {
      return { rings: stitchSegments(bOut.concat(rev(aIn))), fillRule: 'evenodd' };
    }
    if (op === 'exclusion') {
      const r1 = stitchSegments(aOut.concat(rev(bIn)));
      const r2 = stitchSegments(bOut.concat(rev(aIn)));
      return { rings: r1.concat(r2), fillRule: 'evenodd' };
    }
    return { rings: ringsA, fillRule: 'evenodd' };
  }

  function rotatePt(x, y, cx, cy, deg, flipX, flipY) {
    let lx = x - cx, ly = y - cy;
    if (flipX) lx = -lx;
    if (flipY) ly = -ly;
    const rad = (deg || 0) * Math.PI / 180;
    const c = Math.cos(rad), s = Math.sin(rad);
    return [cx + lx * c - ly * s, cy + lx * s + ly * c];
  }

  function shapeToRings(obj) {
    const cx = (obj.x || 0) + (obj.w || 0) / 2;
    const cy = (obj.y || 0) + (obj.h || 0) / 2;
    const rot = obj.rotation || 0;
    const fx = !!obj.flipX, fy = !!obj.flipY;
    const xform = (pts) => pts.map(p => rotatePt(p[0], p[1], cx, cy, rot, fx, fy));

    if (obj.type === 'boolean' && Array.isArray(obj.rings)) {
      // Already world rings, translate/rotate if moved
      const ox = obj.dx || 0, oy = obj.dy || 0;
      const b = ringsBounds(obj.rings);
      const bcx = (b.minX + b.maxX) / 2 + ox;
      const bcy = (b.minY + b.maxY) / 2 + oy;
      return obj.rings.map(ring => ring.map(p => rotatePt(p[0] + ox, p[1] + oy, bcx, bcy, rot, fx, fy)));
    }
    if (obj.type === 'rect') {
      const x = obj.x, y = obj.y, w = obj.w, h = obj.h;
      const r = Math.min(obj.rx || 0, w / 2, h / 2);
      if (r <= 0.5) {
        return [xform([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])];
      }
      const pts = [];
      const steps = 6;
      const corners = [
        [x + w - r, y + r, -Math.PI / 2, 0],
        [x + w - r, y + h - r, 0, Math.PI / 2],
        [x + r, y + h - r, Math.PI / 2, Math.PI],
        [x + r, y + r, Math.PI, Math.PI * 1.5]
      ];
      for (const [ccx, ccy, a0, a1] of corners) {
        for (let i = 0; i <= steps; i++) {
          const a = a0 + (a1 - a0) * (i / steps);
          pts.push([ccx + Math.cos(a) * r, ccy + Math.sin(a) * r]);
        }
      }
      return [xform(pts)];
    }
    if (obj.type === 'ellipse') {
      const rx = (obj.w || 80) / 2, ry = (obj.h || 80) / 2;
      const pts = [];
      const N = 48;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
      }
      return [xform(pts)];
    }
    if (obj.type === 'polygon') {
      const sides = Math.max(3, obj.sides || 6);
      const rx = (obj.w || 100) / 2, ry = (obj.h || 100) / 2;
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const a = -Math.PI / 2 + (i / sides) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
      }
      return [xform(pts)];
    }
    if (obj.type === 'star') {
      const spikes = Math.max(3, obj.sides || 5);
      const rx = (obj.w || 100) / 2, ry = (obj.h || 100) / 2;
      const inner = obj.innerRatio || 0.44;
      const pts = [];
      for (let i = 0; i < spikes * 2; i++) {
        const a = -Math.PI / 2 + (i / (spikes * 2)) * Math.PI * 2;
        const k = i % 2 === 0 ? 1 : inner;
        pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
      }
      return [xform(pts)];
    }
    if ((obj.type === 'bezier' || obj.type === 'freehand') && Array.isArray(obj.points) && obj.points.length >= 3) {
      const pts = [];
      const arr = obj.points;
      for (let i = 0; i < arr.length; i++) {
        const p0 = arr[i];
        const p1 = arr[(i + 1) % arr.length];
        if (i === arr.length - 1 && !obj.closed) break;
        const c1 = p0.out || [p0.x, p0.y];
        const c2 = p1.in || [p1.x, p1.y];
        const steps = 12;
        for (let s = 0; s < steps; s++) {
          const t = s / steps, mt = 1 - t;
          const x = mt * mt * mt * p0.x + 3 * mt * mt * t * c1[0] + 3 * mt * t * t * c2[0] + t * t * t * p1.x;
          const y = mt * mt * mt * p0.y + 3 * mt * mt * t * c1[1] + 3 * mt * t * t * c2[1] + t * t * t * p1.y;
          pts.push([x, y]);
        }
      }
      return pts.length >= 3 ? [pts] : [];
    }
    return [];
  }

  function ringsToSvgPath(rings) {
    return rings
      .filter(r => r.length >= 3)
      .map(ring => 'M ' + ring.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ') + ' Z')
      .join(' ');
  }

  function ringsBounds(rings) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const r of rings) {
      for (const p of r) {
        if (p[0] < minX) minX = p[0];
        if (p[1] < minY) minY = p[1];
        if (p[0] > maxX) maxX = p[0];
        if (p[1] > maxY) maxY = p[1];
      }
    }
    if (!isFinite(minX)) return { minX: 0, minY: 0, maxX: 0, maxY: 0, w: 0, h: 0 };
    return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
  }

  function computeRingsArea(rings, fillRule) {
    const areas = rings.map(r => Math.abs(signedArea(r)));
    if (fillRule === 'evenodd' && rings.length === 2) {
      // Exact visual area of even-odd fill = area of XOR (Exclusion)
      const xor = booleanOp([rings[0]], [rings[1]], 'exclusion');
      if (xor.rings.length > 0) {
        return xor.rings.reduce((s, r) => s + Math.abs(signedArea(r)), 0);
      }
    }
    if (fillRule === 'evenodd' && rings.length > 2) {
      let total = 0;
      for (let i = 0; i < rings.length; i++) {
        const sample = rings[i][0];
        let depth = 0;
        for (let j = 0; j < rings.length; j++) {
          if (i !== j && pointInRing(sample, rings[j])) depth++;
        }
        total += (depth % 2 === 0 ? 1 : -1) * Math.abs(signedArea(rings[i]));
      }
      return Math.max(0, total);
    }
    return areas.reduce((s, a) => s + a, 0);
  }

  global.CodeHubVectorBool = {
    booleanOp,
    shapeToRings,
    ringsToSvgPath,
    ringsBounds,
    computeRingsArea,
    signedArea
  };

  // ==========================================================================
  // 2. COLOR CONVERSION & HARMONY UTILITIES
  // ==========================================================================
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    if (clean.length === 3) {
      return {
        r: parseInt(clean[0] + clean[0], 16),
        g: parseInt(clean[1] + clean[1], 16),
        b: parseInt(clean[2] + clean[2], 16)
      };
    }
    if (clean.length !== 6) return { r: 16, g: 185, b: 129 };
    return {
      r: parseInt(clean.slice(0, 2), 16) || 0,
      g: parseInt(clean.slice(2, 4), 16) || 0,
      b: parseInt(clean.slice(4, 6), 16) || 0
    };
  }

  function rgbToCmyk(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const k = 1 - Math.max(rn, gn, bn);
    if (k >= 0.999) return { c: 0, m: 0, y: 0, k: 100 };
    return {
      c: Math.round(((1 - rn - k) / (1 - k)) * 100),
      m: Math.round(((1 - gn - k) / (1 - k)) * 100),
      y: Math.round(((1 - bn - k) / (1 - k)) * 100),
      k: Math.round(k * 100)
    };
  }

  function cmykToSimRgb(c, m, y, k) {
    // Realistic print-gamut attenuation simulation (not bright neon screen RGB)
    const cn = c / 100, mn = m / 100, yn = y / 100, kn = k / 100;
    const r = Math.round(255 * (1 - cn) * (1 - kn) * 0.94 + 8 * (1 - kn));
    const g = Math.round(255 * (1 - mn) * (1 - kn) * 0.92 + 6 * (1 - kn));
    const b = Math.round(255 * (1 - yn) * (1 - kn) * 0.90 + 10 * (1 - kn));
    return { r: clamp(r, 0, 255), g: clamp(g, 0, 255), b: clamp(b, 0, 255) };
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = clamp(s, 0, 100) / 100;
    l = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }

  function getHarmonies(hex) {
    const { r, g, b } = hexToRgb(hex);
    const { h, s, l } = rgbToHsl(r, g, b);
    return {
      analogous: [hslToHex(h - 30, s, l), hex, hslToHex(h + 30, s, l)],
      complementary: [hex, hslToHex(h + 180, s, l)],
      triadic: [hex, hslToHex(h + 120, s, l), hslToHex(h + 240, s, l)]
    };
  }

  global.CodeHubColorUtils = { rgbToHex, hexToRgb, rgbToCmyk, cmykToSimRgb, rgbToHsl, hslToHex, getHarmonies };

  // ==========================================================================
  // 3. BESPOKE SVG TECHNICAL / DESIGN DIAGRAMS FOR ALL 60 LESSONS
  // ==========================================================================
  function svgWrap(title, subtitle, body) {
    return `<svg viewBox="0 0 720 260" class="w-full h-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-950 shadow-sm" role="img" aria-label="${title}">
      <defs>
        <pattern id="cd-grid-${title.length}" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="0.7"/>
        </pattern>
        <linearGradient id="cd-grad-em" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#10B981"/><stop offset="100%" stop-color="#0D9488"/>
        </linearGradient>
        <linearGradient id="cd-grad-nv" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1E3A8A"/><stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
      </defs>
      <rect width="720" height="260" fill="#0B1220"/>
      <rect width="720" height="260" fill="url(#cd-grid-${title.length})"/>
      <rect x="14" y="12" width="692" height="32" rx="8" fill="rgba(15,23,42,0.85)" stroke="rgba(16,185,129,0.35)"/>
      <circle cx="30" cy="28" r="5" fill="#10B981"/>
      <text x="44" y="32" fill="#F8FAFC" font-size="13" font-weight="700" font-family="Be Vietnam Pro, sans-serif">${title}</text>
      <text x="694" y="32" text-anchor="end" fill="#5EEAD4" font-size="11" font-family="Be Vietnam Pro, sans-serif">${subtitle}</text>
      ${body}
    </svg>`;
  }

  function renderCorelDiagram(diagramId, lessonTitle) {
    const id = String(diagramId || '');
    const t = lessonTitle || 'Sơ đồ minh họa CorelDRAW';

    if (id.includes('l01') || id.includes('l02') || id.includes('l39') || id.includes('l53') || id.includes('l55')) {
      return svgWrap(t, 'Vector (Toán học) vs Bitmap (Pixel)', `
        <g transform="translate(36,60)">
          <rect width="300" height="176" rx="14" fill="#0F172A" stroke="#10B981" stroke-width="1.6"/>
          <text x="16" y="24" fill="#34D399" font-size="12" font-weight="700">VECTOR (SVG / PDF) — Sắc nét vô hạn</text>
          <path d="M 45 142 C 70 48, 165 48, 195 142 Z" fill="url(#cd-grad-em)" opacity="0.88" stroke="#A7F3D0" stroke-width="2.5"/>
          <circle cx="45" cy="142" r="4" fill="#F59E0B"/><circle cx="195" cy="142" r="4" fill="#F59E0B"/>
          <line x1="45" y1="142" x2="70" y2="54" stroke="#FBBF24" stroke-dasharray="3,2"/>
          <circle cx="70" cy="54" r="3.5" fill="#FBBF24"/>
          <text x="210" y="92" fill="#E2E8F0" font-size="11">Zoom 800%</text>
          <text x="210" y="110" fill="#6EE7B7" font-size="11">Không vỡ nét</text>
          <text x="210" y="128" fill="#94A3B8" font-size="10">Logo • Chữ • CNC</text>
        </g>
        <g transform="translate(384,60)">
          <rect width="300" height="176" rx="14" fill="#0F172A" stroke="#F97316" stroke-width="1.6"/>
          <text x="16" y="24" fill="#FB923C" font-size="12" font-weight="700">BITMAP (PNG / JPG) — Lưới Pixel</text>
          ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, c) => {
            const on = (r + c >= 4 && r + c <= 9 && r >= 1);
            return `<rect x="${24 + c * 18}" y="${44 + r * 18}" width="17" height="17" fill="${on ? (r < 3 ? '#10B981' : '#0D9488') : '#1E293B'}" stroke="#0F172A"/>`;
          }).join('')).join('')}
          <text x="182" y="92" fill="#E2E8F0" font-size="11">Zoom 800%</text>
          <text x="182" y="110" fill="#FCA5A5" font-size="11">Răng cưa Pixel</text>
          <text x="182" y="128" fill="#94A3B8" font-size="10">300 DPI (In) / 72 PPI</text>
        </g>`);
    }

    if (id.includes('l03') || id.includes('l04') || id.includes('l20')) {
      return svgWrap(t, 'Không gian làm việc & Quản lý Layer', `
        <rect x="34" y="56" width="652" height="186" rx="10" fill="#0F172A" stroke="#334155"/>
        <rect x="42" y="64" width="636" height="22" rx="4" fill="#1E293B"/>
        <text x="54" y="79" fill="#93C5FD" font-size="10.5" font-weight="600">Property Bar (Ngữ cảnh thay đổi theo công cụ: X, Y, W, H, Bo góc, Font...)</text>
        <rect x="42" y="92" width="46" height="142" rx="6" fill="#1E293B" stroke="#10B981"/>
        <text x="65" y="112" text-anchor="middle" fill="#6EE7B7" font-size="9">Toolbox</text>
        <circle cx="65" cy="130" r="7" fill="#10B981"/><rect x="58" y="148" width="14" height="14" fill="#38BDF8"/>
        <polygon points="65,172 73,186 57,186" fill="#F59E0B"/><text x="65" y="210" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="700">A</text>
        <rect x="102" y="92" width="390" height="142" rx="6" fill="#111827" stroke="#475569" stroke-dasharray="4,3"/>
        <rect x="150" y="106" width="294" height="114" rx="4" fill="#FFFFFF"/>
        <rect x="180" y="124" width="110" height="72" rx="10" fill="url(#cd-grad-em)"/>
        <circle cx="348" cy="160" r="36" fill="#0F172A" stroke="#10B981" stroke-width="4"/>
        <text x="297" y="214" text-anchor="middle" fill="#475569" font-size="10">Drawing Page (Vùng in) • Ngoài là Pasteboard</text>
        <rect x="504" y="92" width="174" height="142" rx="6" fill="#1E293B" stroke="#0D9488"/>
        <text x="516" y="110" fill="#5EEAD4" font-size="10.5" font-weight="700">Dockers: Layers &amp; Color</text>
        <rect x="514" y="120" width="154" height="24" rx="4" fill="#0F172A" stroke="#10B981"/><text x="524" y="136" fill="#E2E8F0" font-size="10">👁 Layer 3: Văn bản</text>
        <rect x="514" y="150" width="154" height="24" rx="4" fill="#0F172A" stroke="#38BDF8"/><text x="524" y="166" fill="#E2E8F0" font-size="10">👁 Layer 2: Đồ họa</text>
        <rect x="514" y="180" width="154" height="24" rx="4" fill="#0F172A" stroke="#64748B"/><text x="524" y="196" fill="#94A3B8" font-size="10">🔒 Layer 1: Nền (Khóa)</text>
        <g transform="translate(514,212)">
          ${['#059669','#0D9488','#0F172A','#F59E0B','#EF4444','#3B82F6','#8B5CF6'].map((c, i) => `<rect x="${i*22}" y="0" width="18" height="14" rx="2" fill="${c}"/>`).join('')}
        </g>`);
    }

    if (id.includes('l06') || id.includes('l07') || id.includes('l08')) {
      return svgWrap(t, 'Hình học tham số chuẩn (F6 • F7 • Y)', `
        <g transform="translate(36,64)">
          <rect x="0" y="10" width="120" height="100" rx="24" fill="url(#cd-grad-em)" stroke="#A7F3D0" stroke-width="2"/>
          <text x="60" y="138" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Rectangle (F6)</text>
          <text x="60" y="154" text-anchor="middle" fill="#94A3B8" font-size="10">Round / Scalloped / Chamfer</text>
        </g>
        <g transform="translate(208,64)">
          <path d="M 60 60 L 60 6 A 54 54 0 1 1 6 60 Z" fill="#0EA5E9" stroke="#BAE6FD" stroke-width="2"/>
          <path d="M 118 46 A 48 48 0 0 0 70 0" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
          <text x="66" y="138" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Ellipse / Pie / Arc (F7)</text>
          <text x="66" y="154" text-anchor="middle" fill="#94A3B8" font-size="10">Ctrl: Tròn • 0°–360°</text>
        </g>
        <g transform="translate(384,64)">
          <polygon points="60,8 106,34 106,86 60,112 14,86 14,34" fill="#14B8A6" stroke="#99F6E4" stroke-width="2"/>
          <text x="60" y="138" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Polygon (Y)</text>
          <text x="60" y="154" text-anchor="middle" fill="#94A3B8" font-size="10">3–N cạnh đối xứng động</text>
        </g>
        <g transform="translate(546,64)">
          <polygon points="62,6 76,42 114,44 84,68 94,106 62,84 30,106 40,68 10,44 48,42" fill="#F59E0B" stroke="#FDE68A" stroke-width="2"/>
          <text x="62" y="138" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Star &amp; Shapes</text>
          <text x="62" y="154" text-anchor="middle" fill="#94A3B8" font-size="10">Points + Sharpness</text>
        </g>`);
    }

    if (id.includes('l09') || id.includes('l10') || id.includes('l11') || id.includes('l13') || id.includes('l14') || id.includes('l16')) {
      return svgWrap(t, 'Cấu trúc Đường cong Bézier & 3 loại Điểm nút (F10)', `
        <path d="M 70 190 C 120 70, 260 70, 320 155 C 380 235, 520 75, 640 130" fill="none" stroke="#10B981" stroke-width="4" stroke-linecap="round"/>
        <line x1="70" y1="190" x2="120" y2="70" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="320" y1="155" x2="260" y2="70" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="320" y1="155" x2="380" y2="235" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="640" y1="130" x2="520" y2="75" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4,3"/>
        <circle cx="120" cy="70" r="5" fill="#F59E0B"/><circle cx="260" cy="70" r="5" fill="#F59E0B"/>
        <circle cx="380" cy="235" r="5" fill="#38BDF8"/><circle cx="520" cy="75" r="5" fill="#38BDF8"/>
        <rect x="64" y="184" width="12" height="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
        <rect x="314" y="149" width="12" height="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
        <rect x="634" y="124" width="12" height="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
        <text x="128" y="68" fill="#FDE68A" font-size="11" font-weight="600">Control Handle C₁</text>
        <text x="332" y="146" fill="#A7F3D0" font-size="11" font-weight="700">Smooth / Symmetrical Node</text>
        <text x="72" y="220" fill="#CBD5E1" font-size="11">Anchor P₀ (Ctrl+Q để Convert to Curves)</text>
        <text x="530" y="66" fill="#BAE6FD" font-size="11">Control Handle C₂</text>`);
    }

    if (id.includes('l15') || id.includes('l21') || id.includes('l22') || id.includes('l23') || id.includes('l24')) {
      return svgWrap(t, 'Phép toán hình học Vector (Shaping / Boolean)', `
        <g transform="translate(36,68)">
          <circle cx="48" cy="56" r="34" fill="#10B981"/><circle cx="84" cy="56" r="34" fill="#10B981"/>
          <text x="66" y="126" text-anchor="middle" fill="#6EE7B7" font-size="12" font-weight="700">Weld (Union)</text>
          <text x="66" y="144" text-anchor="middle" fill="#94A3B8" font-size="10">Hợp nhất liền khối</text>
        </g>
        <g transform="translate(204,68)">
          <path d="M 48 22 A 34 34 0 1 0 48 90 A 26 26 0 1 1 48 22 Z" fill="#0EA5E9" stroke="#BAE6FD" stroke-width="1.5"/>
          <circle cx="76" cy="56" r="28" fill="none" stroke="#94A3B8" stroke-dasharray="3,3"/>
          <text x="62" y="126" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="700">Trim (Difference)</text>
          <text x="62" y="144" text-anchor="middle" fill="#94A3B8" font-size="10">Cắt khuyết (A \\ B)</text>
        </g>
        <g transform="translate(372,68)">
          <circle cx="46" cy="56" r="34" fill="none" stroke="#64748B" stroke-dasharray="3,3"/>
          <circle cx="82" cy="56" r="34" fill="none" stroke="#64748B" stroke-dasharray="3,3"/>
          <path d="M 64 27 A 34 34 0 0 1 64 85 A 34 34 0 0 1 64 27 Z" fill="#F59E0B" stroke="#FDE68A" stroke-width="1.5"/>
          <text x="64" y="126" text-anchor="middle" fill="#FCD34D" font-size="12" font-weight="700">Intersect</text>
          <text x="64" y="144" text-anchor="middle" fill="#94A3B8" font-size="10">Lấy phần giao (A ∩ B)</text>
        </g>
        <g transform="translate(540,68)">
          <path fill-rule="evenodd" d="M 46 22 A 34 34 0 1 0 46 90 A 34 34 0 1 0 46 22 Z M 82 22 A 34 34 0 1 0 82 90 A 34 34 0 1 0 82 22 Z" fill="#14B8A6" stroke="#99F6E4" stroke-width="1.5"/>
          <text x="64" y="126" text-anchor="middle" fill="#5EEAD4" font-size="12" font-weight="700">Combine / XOR</text>
          <text x="64" y="144" text-anchor="middle" fill="#94A3B8" font-size="10">Đục lỗ vùng giao (Ctrl+L)</text>
        </g>`);
    }

    if (id.includes('l25') || id.includes('l26') || id.includes('l27') || id.includes('l28')) {
      return svgWrap(t, 'Hệ màu RGB • CMYK • Gradient • Outline F12', `
        <g transform="translate(55,66)">
          <circle cx="65" cy="54" r="38" fill="#EF4444" opacity="0.72"/>
          <circle cx="103" cy="54" r="38" fill="#10B981" opacity="0.72"/>
          <circle cx="84" cy="88" r="38" fill="#3B82F6" opacity="0.72"/>
          <text x="84" y="148" text-anchor="middle" fill="#E2E8F0" font-size="11.5" font-weight="700">RGB (Màn hình số)</text>
        </g>
        <g transform="translate(260,66)">
          <circle cx="65" cy="54" r="38" fill="#06B6D4" opacity="0.72"/>
          <circle cx="103" cy="54" r="38" fill="#EC4899" opacity="0.72"/>
          <circle cx="84" cy="88" r="38" fill="#FACC15" opacity="0.72"/>
          <text x="84" y="148" text-anchor="middle" fill="#E2E8F0" font-size="11.5" font-weight="700">CMYK (Mô phỏng in ấn)</text>
        </g>
        <g transform="translate(474,70)">
          <rect width="196" height="58" rx="12" fill="url(#cd-grad-em)" stroke="#FFFFFF" stroke-width="3"/>
          <text x="98" y="34" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">60% • 30% • 10% + F12</text>
          <rect x="0" y="72" width="116" height="34" rx="6" fill="#0F172A" stroke="#334155"/><text x="58" y="93" text-anchor="middle" fill="#CBD5E1" font-size="10">60% Nền</text>
          <rect x="122" y="72" width="46" height="34" rx="6" fill="#0D9488"/><text x="145" y="93" text-anchor="middle" fill="#FFF" font-size="10">30%</text>
          <rect x="172" y="72" width="24" height="34" rx="6" fill="#F59E0B"/><text x="184" y="93" text-anchor="middle" fill="#0F172A" font-size="9" font-weight="700">10</text>
          <text x="98" y="144" text-anchor="middle" fill="#5EEAD4" font-size="11">Behind Fill + Scale with Object</text>
        </g>`);
    }

    if (id.includes('l29') || id.includes('l30') || id.includes('l31') || id.includes('l32')) {
      return svgWrap(t, 'Typography • Fit Text to Path • Chữ nghệ thuật', `
        <defs><path id="cd-arc-demo" d="M 70 190 A 150 130 0 0 1 350 190"/></defs>
        <path d="M 70 190 A 150 130 0 0 1 350 190" fill="none" stroke="#334155" stroke-dasharray="4,4"/>
        <text fill="#34D399" font-size="18" font-weight="800" letter-spacing="2" font-family="Be Vietnam Pro, sans-serif">
          <textPath href="#cd-arc-demo" startOffset="50%" text-anchor="middle">FIT TEXT TO PATH • CODEHUB</textPath>
        </text>
        <g transform="translate(404,64)">
          <rect width="280" height="162" rx="12" fill="#0F172A" stroke="#10B981"/>
          <text x="20" y="34" fill="#5EEAD4" font-size="10" font-weight="700" letter-spacing="2">PHÂN CẤP TYPOGRAPHY</text>
          <text x="20" y="74" fill="#FFFFFF" font-size="26" font-weight="800">Headline Đậm</text>
          <text x="20" y="100" fill="#94A3B8" font-size="12">Leading (Giãn dòng 1.4x) • Tracking</text>
          <text x="20" y="122" fill="#CBD5E1" font-size="11">Artistic Text (F8 Click) ↔ Ctrl+F8</text>
          <text x="20" y="142" fill="#6EE7B7" font-size="11">Paragraph Text (F8 Kéo khung)</text>
        </g>`);
    }

    if (id.includes('l33') || id.includes('l34') || id.includes('l35') || id.includes('l36')) {
      return svgWrap(t, 'Hiệu ứng Transparency • Shadow • Blend • Contour • Extrude', `
        <g transform="translate(44,72)">
          <circle cx="48" cy="58" r="36" fill="#0EA5E9" opacity="0.65"/>
          <circle cx="84" cy="58" r="36" fill="#10B981" opacity="0.65"/>
          <text x="66" y="126" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Transparency</text>
        </g>
        <g transform="translate(212,72)">
          <rect x="22" y="28" width="84" height="62" rx="14" fill="#020617" opacity="0.7"/>
          <rect x="12" y="18" width="84" height="62" rx="14" fill="url(#cd-grad-em)" stroke="#A7F3D0"/>
          <text x="58" y="126" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Drop Shadow</text>
        </g>
        <g transform="translate(364,72)">
          ${[0,1,2,3,4,5].map(i => `<rect x="${10 + i*18}" y="${22 + i*3}" width="${46 - i*2}" height="${46 - i*2}" rx="${4 + i*4}" fill="hsl(${165 + i*14},75%,${46 + i*4}%)" opacity="0.88"/>`).join('')}
          <text x="74" y="126" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Blend &amp; Contour</text>
        </g>
        <g transform="translate(546,72)">
          <rect x="26" y="30" width="88" height="54" rx="8" fill="#065F46"/>
          <rect x="18" y="22" width="88" height="54" rx="8" fill="#059669"/>
          <rect x="10" y="14" width="88" height="54" rx="8" fill="#34D399" stroke="#ECFDF5"/>
          <text x="54" y="47" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">3D</text>
          <text x="60" y="126" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Extrude / Envelope</text>
        </g>`);
    }

    if (id.includes('l37') || id.includes('l38') || id.includes('l40')) {
      return svgWrap(t, 'PowerClip & Xử lý hình ảnh Bitmap (Ctrl+I)', `
        <defs>
          <clipPath id="cd-clip-star">
            <polygon points="110,16 134,68 190,74 148,112 158,166 110,138 62,166 72,112 30,74 86,68"/>
          </clipPath>
        </defs>
        <g transform="translate(50,58)">
          <rect x="10" y="14" width="180" height="140" rx="12" fill="url(#cd-grad-nv)" stroke="#38BDF8"/>
          <circle cx="70" cy="60" r="24" fill="#F59E0B"/>
          <polygon points="10,154 78,86 130,130 165,94 190,154" fill="#10B981"/>
          <text x="100" y="176" text-anchor="middle" fill="#CBD5E1" font-size="11">Ảnh Bitmap gốc (300 DPI)</text>
        </g>
        <text x="278" y="140" fill="#34D399" font-size="28" font-weight="800">→</text>
        <text x="292" y="160" text-anchor="middle" fill="#5EEAD4" font-size="10">PowerClip</text>
        <g transform="translate(335,54)">
          <g clip-path="url(#cd-clip-star)">
            <rect x="10" y="10" width="200" height="170" fill="url(#cd-grad-nv)"/>
            <circle cx="96" cy="70" r="30" fill="#F59E0B"/>
            <polygon points="10,170 90,94 140,134 176,92 210,170" fill="#10B981"/>
          </g>
          <polygon points="110,16 134,68 190,74 148,112 158,166 110,138 62,166 72,112 30,74 86,68" fill="none" stroke="#34D399" stroke-width="2.5"/>
          <text x="110" y="184" text-anchor="middle" fill="#6EE7B7" font-size="11" font-weight="700">Lồng khung không phá hủy (&lt;clipPath&gt;)</text>
        </g>
        <g transform="translate(555,74)">
          <rect width="136" height="122" rx="10" fill="#1E293B" stroke="#334155"/>
          <text x="12" y="24" fill="#5EEAD4" font-size="10.5" font-weight="700">Thao tác nhanh:</text>
          <text x="12" y="48" fill="#E2E8F0" font-size="10">• Ctrl+Click: Sửa</text>
          <text x="12" y="68" fill="#E2E8F0" font-size="10">• Fill Proportionally</text>
          <text x="12" y="88" fill="#E2E8F0" font-size="10">• Extract Contents</text>
          <text x="12" y="108" fill="#E2E8F0" font-size="10">• F10: Cắt khung</text>
        </g>`);
    }

    if (id.includes('l47') || id.includes('l50') || id.includes('l54') || id.includes('l59')) {
      return svgWrap(t, 'Kỹ thuật Prepress: Bleed • Trim • Safe Zone • Dieline', `
        <g transform="translate(50,58)">
          <rect x="0" y="0" width="320" height="172" rx="4" fill="#0F172A" stroke="#EF4444" stroke-width="2" stroke-dasharray="6,4"/>
          <rect x="16" y="16" width="288" height="140" fill="#134E4A" stroke="#FFFFFF" stroke-width="1.8"/>
          <rect x="34" y="34" width="252" height="104" fill="#0F172A" stroke="#10B981" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="120" y1="16" x2="120" y2="156" stroke="#38BDF8" stroke-dasharray="5,4" stroke-width="1.5"/>
          <line x1="210" y1="16" x2="210" y2="156" stroke="#38BDF8" stroke-dasharray="5,4" stroke-width="1.5"/>
          <text x="160" y="82" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">SAFE ZONE (Vùng an toàn)</text>
          <text x="160" y="102" text-anchor="middle" fill="#6EE7B7" font-size="10.5">Chữ &amp; Logo cách mép cắt ≥ 4–5 mm</text>
          <!-- Crop Marks -->
          <path d="M 16 -8 V 6 M -8 16 H 6 M 304 -8 V 6 M 314 16 H 328 M 16 166 V 180 M -8 156 H 6 M 304 166 V 180 M 314 156 H 328" stroke="#F59E0B" stroke-width="1.8"/>
        </g>
        <g transform="translate(410,64)">
          <rect width="270" height="162" rx="12" fill="#0F172A" stroke="#334155"/>
          <text x="16" y="26" fill="#F8FAFC" font-size="12" font-weight="700">Chú giải chuẩn xưởng in:</text>
          <line x1="16" y1="48" x2="48" y2="48" stroke="#EF4444" stroke-width="2" stroke-dasharray="5,3"/><text x="58" y="52" fill="#FCA5A5" font-size="11">Bleed (+2–3mm tràn nền)</text>
          <line x1="16" y1="74" x2="48" y2="74" stroke="#FFFFFF" stroke-width="2"/><text x="58" y="78" fill="#F8FAFC" font-size="11">Trim / Cut Line (Nét liền cắt)</text>
          <line x1="16" y1="100" x2="48" y2="100" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4,3"/><text x="58" y="104" fill="#7DD3FC" font-size="11">Crease / Fold (Nét đứt gấp)</text>
          <line x1="16" y1="126" x2="48" y2="126" stroke="#10B981" stroke-width="2" stroke-dasharray="3,3"/><text x="58" y="130" fill="#6EE7B7" font-size="11">Safe Zone (Lùi vào 4–5mm)</text>
          <line x1="16" y1="150" x2="48" y2="150" stroke="#F59E0B" stroke-width="2"/><text x="58" y="154" fill="#FDE68A" font-size="11">Crop Marks (Dấu xén 4 góc)</text>
        </g>`);
    }

    // Default: Geometric Logo, Layout, Align, Brand Identity & Capstone Blueprint
    return svgWrap(t, 'Hệ thống Bố cục • Căn chỉnh • Thiết kế thực tế', `
      <g transform="translate(42,60)">
        <rect width="290" height="174" rx="14" fill="#0F172A" stroke="#10B981" stroke-width="1.6"/>
        <circle cx="96" cy="88" r="46" fill="none" stroke="#334155" stroke-dasharray="3,3"/>
        <circle cx="96" cy="88" r="28" fill="none" stroke="#334155" stroke-dasharray="3,3"/>
        <polygon points="96,42 136,65 136,111 96,134 56,111 56,65" fill="url(#cd-grad-em)" opacity="0.9"/>
        <polygon points="96,42 136,65 96,88 56,65" fill="#6EE7B7" opacity="0.5"/>
        <text x="164" y="84" fill="#FFFFFF" font-size="18" font-weight="800">CODEHUB</text>
        <text x="164" y="104" fill="#5EEAD4" font-size="10" letter-spacing="1.5">VECTOR STUDIO</text>
        <line x1="164" y1="114" x2="262" y2="114" stroke="#10B981" stroke-width="2"/>
        <text x="145" y="158" text-anchor="middle" fill="#94A3B8" font-size="10">Lưới hình học • Lockup Ngang/Dọc</text>
      </g>
      <g transform="translate(362,60)">
        <rect width="318" height="174" rx="14" fill="#0F172A" stroke="#0D9488" stroke-width="1.6"/>
        <text x="18" y="28" fill="#5EEAD4" font-size="11.5" font-weight="700">Quy chuẩn Thiết kế &amp; Căn chỉnh</text>
        <rect x="18" y="42" width="130" height="52" rx="8" fill="#1E293B" stroke="#10B981"/>
        <text x="83" y="65" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">L • R • T • B</text>
        <text x="83" y="82" text-anchor="middle" fill="#94A3B8" font-size="9.5">Căn biên chuẩn xác</text>
        <rect x="162" y="42" width="138" height="52" rx="8" fill="#1E293B" stroke="#38BDF8"/>
        <text x="231" y="65" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">C • E • P</text>
        <text x="231" y="82" text-anchor="middle" fill="#94A3B8" font-size="9.5">Căn giữa &amp; Tâm trang</text>
        <rect x="18" y="106" width="282" height="52" rx="8" fill="#111827" stroke="#334155"/>
        <text x="30" y="128" fill="#6EE7B7" font-size="11" font-weight="700">Đầu ra chuẩn nghề:</text>
        <text x="30" y="146" fill="#CBD5E1" font-size="10">SVG Vector • PNG/JPG • PDF In CMYK • JSON Dự án</text>
      </g>`);
  }

  global.renderCorelDiagram = renderCorelDiagram;

  // ==========================================================================
  // 4. 12 DEDICATED INLINE INTERACTIVE SIMULATIONS (mountCorelInlineSim)
  // ==========================================================================
  const SIM_TITLES = {
    'sim-vector-vs-bitmap': 'Mô phỏng 1: So sánh đồ họa Vector và Bitmap khi phóng to',
    'sim-bezier-editor': 'Mô phỏng 2: Vẽ và chỉnh sửa trực tiếp Đường cong Bézier',
    'sim-transform': 'Mô phỏng 3: Biến đổi hình học đối tượng (Xoay – Lật – Tỉ lệ – Nghiêng)',
    'sim-boolean-ops': 'Mô phỏng 4: Cắt ghép hình Vector thực tế (Weld – Trim – Intersect – Combine)',
    'sim-color-rgb-cmyk': 'Mô phỏng 5: Phối màu RGB, Mô phỏng CMYK & Bánh xe hài hòa màu',
    'sim-gradient-fill': 'Mô phỏng 6: Tô màu Đơn sắc, Chuyển sắc Tuyến tính & Hướng tâm',
    'sim-outline-pen': 'Mô phỏng 7: Điều chỉnh Đường viền (Outline Pen F12 • Behind Fill • Scale)',
    'sim-transparency-shadow': 'Mô phỏng 8: Hiệu ứng Trong suốt (Transparency) & Đổ bóng (Drop Shadow)',
    'sim-blend-contour': 'Mô phỏng 9: Hiệu ứng Hòa chuyển hình (Blend) & Đường đồng tâm (Contour)',
    'sim-text-on-path': 'Mô phỏng 10: Văn bản chạy theo đường cong (Fit Text to Path)',
    'sim-powerclip': 'Mô phỏng 11: Lồng hình ảnh vào khung vector (PowerClip)',
    'sim-logo-layout': 'Mô phỏng 12: Thiết kế Logo, Lưới tỉ lệ & Căn chỉnh Bố cục'
  };

  function mountCorelInlineSim(simId, container) {
    if (!container) return;
    const title = SIM_TITLES[simId] || SIM_TITLES['sim-logo-layout'];
    container.innerHTML = `
      <div class="rounded-2xl border border-emerald-500/35 bg-slate-900 text-slate-100 overflow-hidden shadow-lg">
        <div class="px-4 py-3 bg-gradient-to-r from-slate-950 via-emerald-950/70 to-teal-950/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <h4 class="font-bold text-sm sm:text-base text-white">${title}</h4>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" data-sim-reset class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer">↺ Đặt lại</button>
            <a href="coreldraw_lab.html" class="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition">Mở CorelDRAW Lab →</a>
          </div>
        </div>
        <div data-sim-body class="p-4"></div>
      </div>`;
    const body = container.querySelector('[data-sim-body]');
    const resetBtn = container.querySelector('[data-sim-reset]');

    const renderers = {
      'sim-vector-vs-bitmap': initSimVectorVsBitmap,
      'sim-bezier-editor': initSimBezierEditor,
      'sim-transform': initSimTransform,
      'sim-boolean-ops': initSimBooleanOps,
      'sim-color-rgb-cmyk': initSimColorRgbCmyk,
      'sim-gradient-fill': initSimGradientFill,
      'sim-outline-pen': initSimOutlinePen,
      'sim-transparency-shadow': initSimTransparencyShadow,
      'sim-blend-contour': initSimBlendContour,
      'sim-text-on-path': initSimTextOnPath,
      'sim-powerclip': initSimPowerClip,
      'sim-logo-layout': initSimLogoLayout
    };
    const fn = renderers[simId] || initSimLogoLayout;
    const resetFn = fn(body);
    resetBtn.addEventListener('click', () => {
      if (typeof resetFn === 'function') resetFn();
      else fn(body);
    });
  }

  // --- SIM 1: Vector vs Bitmap Zoom Comparison ---
  function initSimVectorVsBitmap(el) {
    let zoom = 400, shape = 'logo';
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-4 space-y-3 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 text-xs">
          <div>
            <div class="flex justify-between mb-1"><span class="font-semibold text-slate-300">Mức phóng đại (Zoom):</span><span data-zv class="font-mono font-bold text-emerald-400">400%</span></div>
            <input type="range" data-z min="100" max="1400" step="50" value="400" class="w-full accent-emerald-500">
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1.5">Đối tượng kiểm thử:</label>
            <div class="grid grid-cols-3 gap-1.5">
              <button type="button" data-sh="logo" class="px-2 py-1.5 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer">Logo lá</button>
              <button type="button" data-sh="text" class="px-2 py-1.5 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">Chữ "A"</button>
              <button type="button" data-sh="star" class="px-2 py-1.5 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">Ngôi sao</button>
            </div>
          </div>
          <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1 text-[11px] text-slate-300">
            <div><strong class="text-emerald-400">Vector (SVG):</strong> Tính lại phương trình toán học nên cạnh luôn mượt tuyệt đối ở 1400%.</div>
            <div><strong class="text-amber-400">Bitmap (48×48 px):</strong> Phóng lớn làm lộ rõ lưới ô vuông pixel răng cưa.</div>
          </div>
        </div>
        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-xl bg-slate-950 border border-emerald-500/40 p-3">
            <div class="flex justify-between text-xs mb-2"><span class="font-bold text-emerald-400">VECTOR (SVG Toán học)</span><span class="text-slate-400 font-mono">∞ DPI</span></div>
            <div class="h-60 rounded-lg bg-white overflow-hidden flex items-center justify-center relative">
              <svg data-vec viewBox="0 0 200 200" class="w-full h-full"></svg>
            </div>
          </div>
          <div class="rounded-xl bg-slate-950 border border-amber-500/40 p-3">
            <div class="flex justify-between text-xs mb-2"><span class="font-bold text-amber-400">BITMAP (Ảnh 48×48 px)</span><span data-dpi class="text-slate-400 font-mono">72 DPI</span></div>
            <div class="h-60 rounded-lg bg-white overflow-hidden flex items-center justify-center relative">
              <canvas data-bmp width="240" height="240" class="w-full h-full object-contain"></canvas>
            </div>
          </div>
        </div>
      </div>`;

    const zIn = el.querySelector('[data-z]');
    const zVal = el.querySelector('[data-zv]');
    const vecSvg = el.querySelector('[data-vec]');
    const bmpCanvas = el.querySelector('[data-bmp]');
    const dpiEl = el.querySelector('[data-dpi]');

    function render() {
      zVal.textContent = zoom + '%';
      dpiEl.textContent = Math.max(8, Math.round(300 * 100 / zoom)) + ' eff. DPI';
      const scale = zoom / 100;
      // Vector side
      let shapeSvg = '';
      if (shape === 'logo') {
        shapeSvg = `<circle cx="100" cy="100" r="64" fill="#0F172A"/><path d="M 64 128 C 68 72, 114 58, 140 62 C 136 112, 108 138, 64 128 Z" fill="#10B981"/><path d="M 64 128 Q 98 98 134 66" fill="none" stroke="#ECFDF5" stroke-width="4" stroke-linecap="round"/>`;
      } else if (shape === 'text') {
        shapeSvg = `<circle cx="100" cy="100" r="66" fill="#0D9488"/><text x="100" y="132" text-anchor="middle" fill="#FFFFFF" font-size="96" font-weight="900" font-family="Be Vietnam Pro, sans-serif">A</text>`;
      } else {
        shapeSvg = `<polygon points="100,26 121,76 175,80 133,115 146,168 100,138 54,168 67,115 25,80 79,76" fill="#059669" stroke="#0F172A" stroke-width="5"/>`;
      }
      vecSvg.innerHTML = `<g transform="translate(100,100) scale(${scale}) translate(-100,-100)">${shapeSvg}</g>`;

      // Bitmap low-res offscreen -> pixelated upscale
      const off = document.createElement('canvas');
      off.width = 48; off.height = 48;
      const octx = off.getContext('2d');
      octx.fillStyle = '#FFFFFF'; octx.fillRect(0, 0, 48, 48);
      octx.save();
      octx.scale(48 / 200, 48 / 200);
      if (shape === 'logo') {
        octx.fillStyle = '#0F172A'; octx.beginPath(); octx.arc(100, 100, 64, 0, Math.PI * 2); octx.fill();
        octx.fillStyle = '#10B981'; octx.beginPath(); octx.moveTo(64, 128); octx.bezierCurveTo(68, 72, 114, 58, 140, 62); octx.bezierCurveTo(136, 112, 108, 138, 64, 128); octx.fill();
        octx.strokeStyle = '#ECFDF5'; octx.lineWidth = 4; octx.beginPath(); octx.moveTo(64, 128); octx.quadraticCurveTo(98, 98, 134, 66); octx.stroke();
      } else if (shape === 'text') {
        octx.fillStyle = '#0D9488'; octx.beginPath(); octx.arc(100, 100, 66, 0, Math.PI * 2); octx.fill();
        octx.fillStyle = '#FFFFFF'; octx.font = '900 96px sans-serif'; octx.textAlign = 'center'; octx.fillText('A', 100, 132);
      } else {
        const pts = [[100,26],[121,76],[175,80],[133,115],[146,168],[100,138],[54,168],[67,115],[25,80],[79,76]];
        octx.fillStyle = '#059669'; octx.strokeStyle = '#0F172A'; octx.lineWidth = 5;
        octx.beginPath(); pts.forEach((p, idx) => idx ? octx.lineTo(p[0], p[1]) : octx.moveTo(p[0], p[1])); octx.closePath(); octx.fill(); octx.stroke();
      }
      octx.restore();

      const ctx = bmpCanvas.getContext('2d');
      ctx.clearRect(0, 0, 240, 240);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 240, 240);
      ctx.imageSmoothingEnabled = false;
      const drawW = 240 * scale, drawH = 240 * scale;
      ctx.drawImage(off, (240 - drawW) / 2, (240 - drawH) / 2, drawW, drawH);
      // Draw subtle pixel grid when zoomed >= 350%
      if (zoom >= 350) {
        const pxSize = drawW / 48;
        ctx.strokeStyle = 'rgba(15,23,42,0.14)';
        ctx.lineWidth = 0.7;
        const startX = (240 - drawW) / 2, startY = (240 - drawH) / 2;
        for (let gx = startX % pxSize; gx < 240; gx += pxSize) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 240); ctx.stroke(); }
        for (let gy = startY % pxSize; gy < 240; gy += pxSize) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(240, gy); ctx.stroke(); }
      }
    }

    zIn.addEventListener('input', () => { zoom = +zIn.value; render(); });
    el.querySelectorAll('[data-sh]').forEach(btn => {
      btn.addEventListener('click', () => {
        shape = btn.dataset.sh;
        el.querySelectorAll('[data-sh]').forEach(b => b.className = b === btn ? 'px-2 py-1.5 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer' : 'px-2 py-1.5 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer');
        render();
      });
    });
    render();
    return () => { zoom = 400; shape = 'logo'; zIn.value = 400; render(); };
  }

  // --- SIM 2: Interactive Bézier Curve & Node Mode Editor ---
  function initSimBezierEditor(el) {
    let mode = 'smooth';
    let pts = { p0: [90, 220], c1: [160, 70], c2: [410, 70], p3: [490, 220], c3: [570, 310], p4: [620, 120] };
    el.innerHTML = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-bold text-slate-300 mr-1">Loại nút giữa P₃:</span>
            <button type="button" data-nm="cusp" class="px-2.5 py-1 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">Cusp (Góc nhọn)</button>
            <button type="button" data-nm="smooth" class="px-2.5 py-1 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer">Smooth (Mượt)</button>
            <button type="button" data-nm="symmetrical" class="px-2.5 py-1 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">Symmetrical (Đối xứng)</button>
          </div>
          <span class="text-slate-400">Kéo trực tiếp các điểm vuông (Neo) và chấm cam (Tay nắm)</span>
        </div>
        <div class="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
          <svg data-bz viewBox="0 0 680 320" class="w-full h-[320px] select-none touch-none"></svg>
        </div>
        <div data-bz-info class="text-[11px] font-mono text-emerald-300 bg-slate-950/70 px-3 py-2 rounded-lg border border-slate-800"></div>
      </div>`;

    const svg = el.querySelector('[data-bz]');
    const info = el.querySelector('[data-bz-info]');
    let dragging = null;

    function enforceMode(changedKey) {
      if (mode === 'cusp') return;
      const pivot = pts.p3;
      if (changedKey === 'c2') {
        const vx = pivot[0] - pts.c2[0], vy = pivot[1] - pts.c2[1];
        const len2 = Math.hypot(vx, vy) || 1;
        const len3 = mode === 'symmetrical' ? len2 : Math.hypot(pts.c3[0] - pivot[0], pts.c3[1] - pivot[1]);
        pts.c3 = [pivot[0] + (vx / len2) * len3, pivot[1] + (vy / len2) * len3];
      } else if (changedKey === 'c3') {
        const vx = pivot[0] - pts.c3[0], vy = pivot[1] - pts.c3[1];
        const len3 = Math.hypot(vx, vy) || 1;
        const len2 = mode === 'symmetrical' ? len3 : Math.hypot(pts.c2[0] - pivot[0], pts.c2[1] - pivot[1]);
        pts.c2 = [pivot[0] + (vx / len3) * len2, pivot[1] + (vy / len3) * len2];
      }
    }

    function render() {
      const { p0, c1, c2, p3, c3, p4 } = pts;
      const d = `M ${p0[0]} ${p0[1]} C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p3[0]} ${p3[1]} S ${c3[0]} ${c3[1]}, ${p4[0]} ${p4[1]}`;
      // Better explicit 2-segment cubic using c3 as out handle of p3
      const d2 = `M ${p0[0]} ${p0[1]} C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p3[0]} ${p3[1]} C ${c3[0]} ${c3[1]}, ${p4[0] - 40} ${p4[1] - 20}, ${p4[0]} ${p4[1]}`;
      void d;
      svg.innerHTML = `
        <defs><pattern id="bz-g" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.12)"/></pattern></defs>
        <rect width="680" height="320" fill="url(#bz-g)"/>
        <path d="${d2}" fill="none" stroke="#10B981" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="${p0[0]}" y1="${p0[1]}" x2="${c1[0]}" y2="${c1[1]}" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="${p3[0]}" y1="${p3[1]}" x2="${c2[0]}" y2="${c2[1]}" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="${p3[0]}" y1="${p3[1]}" x2="${c3[0]}" y2="${c3[1]}" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4,3"/>
        ${[['c1','#F59E0B','C1'],['c2','#F59E0B','C2'],['c3','#38BDF8','C3']].map(([k,col,lb]) => `
          <g data-pt="${k}" style="cursor:grab">
            <circle cx="${pts[k][0]}" cy="${pts[k][1]}" r="8" fill="${col}" stroke="#0F172A" stroke-width="2"/>
            <text x="${pts[k][0]+11}" y="${pts[k][1]+4}" fill="${col}" font-size="11" font-weight="700">${lb}</text>
          </g>`).join('')}
        ${[['p0','P0'],['p3','P3 (Giữa)'],['p4','P4']].map(([k,lb]) => `
          <g data-pt="${k}" style="cursor:grab">
            <rect x="${pts[k][0]-7}" y="${pts[k][1]-7}" width="14" height="14" rx="2" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5"/>
            <text x="${pts[k][0]+12}" y="${pts[k][1]-8}" fill="#F8FAFC" font-size="11" font-weight="700">${lb}</text>
          </g>`).join('')}`;
      info.textContent = `Chế độ P3: ${mode.toUpperCase()} | P0(${Math.round(p0[0])},${Math.round(p0[1])}) C1(${Math.round(c1[0])},${Math.round(c1[1])}) C2(${Math.round(c2[0])},${Math.round(c2[1])}) P3(${Math.round(p3[0])},${Math.round(p3[1])}) C3(${Math.round(c3[0])},${Math.round(c3[1])})`;
    }

    function toSvgCoords(e) {
      const r = svg.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return [clamp(((clientX - r.left) / r.width) * 680, 16, 664), clamp(((clientY - r.top) / r.height) * 320, 16, 304)];
    }

    const onDown = (e) => {
      const g = e.target.closest('[data-pt]');
      if (!g) return;
      dragging = g.dataset.pt;
      e.preventDefault();
    };
    const onMove = (e) => {
      if (!dragging) return;
      const [x, y] = toSvgCoords(e);
      if (dragging === 'p3') {
        const dx = x - pts.p3[0], dy = y - pts.p3[1];
        pts.p3 = [x, y];
        pts.c2 = [pts.c2[0] + dx, pts.c2[1] + dy];
        pts.c3 = [pts.c3[0] + dx, pts.c3[1] + dy];
      } else {
        pts[dragging] = [x, y];
        enforceMode(dragging);
      }
      render();
    };
    const onUp = () => { dragging = null; };

    svg.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    el.querySelectorAll('[data-nm]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.nm;
        el.querySelectorAll('[data-nm]').forEach(b => b.className = b === btn ? 'px-2.5 py-1 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer' : 'px-2.5 py-1 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer');
        enforceMode('c2');
        render();
      });
    });
    enforceMode('c2');
    render();
    return () => {
      mode = 'smooth';
      pts = { p0: [90, 220], c1: [160, 70], c2: [410, 70], p3: [490, 220], c3: [570, 310], p4: [620, 120] };
      enforceMode('c2');
      render();
    };
  }

  // --- SIM 3: Geometric Transformations (Rotate, Scale, Flip, Skew, Extrude) ---
  function initSimTransform(el) {
    let st = { rot: 0, sx: 1, sy: 1, skewX: 0, skewY: 0, flipX: false, flipY: false, extrude: 0 };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-5 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 text-xs">
          ${[
            ['rot', 'Xoay (Rotate 0°–360°)', 0, 360, 1, 0, '°'],
            ['sx', 'Co giãn ngang (Scale X)', 0.4, 1.8, 0.05, 1, 'x'],
            ['sy', 'Co giãn dọc (Scale Y)', 0.4, 1.8, 0.05, 1, 'x'],
            ['skewX', 'Nghiêng ngang (Skew X)', -35, 35, 1, 0, '°'],
            ['extrude', 'Chiều sâu 3D (Extrude)', 0, 28, 1, 0, 'px']
          ].map(([k, lb, mn, mx, step, val, u]) => `
            <div>
              <div class="flex justify-between mb-0.5"><span class="text-slate-300 font-semibold">${lb}</span><span data-v="${k}" class="font-mono text-emerald-400 font-bold">${val}${u}</span></div>
              <input type="range" data-k="${k}" data-u="${u}" min="${mn}" max="${mx}" step="${step}" value="${val}" class="w-full accent-emerald-500">
            </div>`).join('')}
          <div class="flex gap-2 pt-1">
            <button type="button" data-flip="x" class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold text-slate-200 cursor-pointer">⇄ Lật ngang</button>
            <button type="button" data-flip="y" class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold text-slate-200 cursor-pointer">⇅ Lật dọc</button>
          </div>
        </div>
        <div class="lg:col-span-7 rounded-xl bg-slate-950 border border-slate-800 p-2">
          <svg data-tr viewBox="0 0 460 310" class="w-full h-[310px]"></svg>
        </div>
      </div>`;

    const svg = el.querySelector('[data-tr]');
    function render() {
      const fx = st.flipX ? -1 : 1, fy = st.flipY ? -1 : 1;
      const tf = `translate(230,155) rotate(${-st.rot}) skewX(${st.skewX}) scale(${st.sx * fx}, ${st.sy * fy})`;
      let extLayers = '';
      for (let d = st.extrude; d >= 1; d--) {
        extLayers += `<g transform="translate(${d * 0.9}, ${d * 0.9})"><g transform="${tf}"><rect x="-78" y="-48" width="156" height="96" rx="14" fill="#065F46"/></g></g>`;
      }
      svg.innerHTML = `
        <line x1="230" y1="10" x2="230" y2="300" stroke="rgba(148,163,184,0.2)" stroke-dasharray="4,4"/>
        <line x1="10" y1="155" x2="450" y2="155" stroke="rgba(148,163,184,0.2)" stroke-dasharray="4,4"/>
        ${extLayers}
        <g transform="${tf}">
          <rect x="-78" y="-48" width="156" height="96" rx="14" fill="url(#tr-g)" stroke="#A7F3D0" stroke-width="2.5"/>
          <polygon points="-50,-20 -18,-20 -34,18" fill="#F59E0B"/>
          <text x="18" y="8" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900" font-family="Be Vietnam Pro, sans-serif">COREL</text>
          <circle cx="0" cy="0" r="4" fill="#F59E0B"/>
        </g>
        <defs><linearGradient id="tr-g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#10B981"/><stop offset="100%" stop-color="#0F172A"/></linearGradient></defs>
        <text x="14" y="294" fill="#94A3B8" font-size="11" font-family="monospace">Rotate: ${st.rot}° | Scale: (${st.sx.toFixed(2)}, ${st.sy.toFixed(2)}) | SkewX: ${st.skewX}° | Flip: ${st.flipX?'H':''}${st.flipY?'V':''||(!st.flipX?'None':'')}</text>`;
    }

    el.querySelectorAll('[data-k]').forEach(inp => {
      inp.addEventListener('input', () => {
        st[inp.dataset.k] = +inp.value;
        el.querySelector(`[data-v="${inp.dataset.k}"]`).textContent = inp.value + inp.dataset.u;
        render();
      });
    });
    el.querySelectorAll('[data-flip]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.flip === 'x') st.flipX = !st.flipX;
        else st.flipY = !st.flipY;
        render();
      });
    });
    render();
    return () => {
      st = { rot: 0, sx: 1, sy: 1, skewX: 0, skewY: 0, flipX: false, flipY: false, extrude: 0 };
      el.querySelectorAll('[data-k]').forEach(inp => { inp.value = st[inp.dataset.k]; el.querySelector(`[data-v="${inp.dataset.k}"]`).textContent = inp.value + inp.dataset.u; });
      render();
    };
  }

  // --- SIM 4: REAL Vector Boolean Operations (Weld, Trim, Intersect, Combine, Break Apart, Exclusion) ---
  function initSimBooleanOps(el) {
    let op = 'weld';
    let sA = { type: 'ellipse', x: 130, y: 75, w: 170, h: 170 };
    let sB = { type: 'rect', x: 225, y: 95, w: 165, h: 135, rx: 16 };
    el.innerHTML = `
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5 text-xs">
          ${[
            ['weld', 'Weld / Union'],
            ['trim', 'Trim / Difference (A \\ B)'],
            ['frontMinusBack', 'B \\ A'],
            ['intersect', 'Intersect (A ∩ B)'],
            ['exclusion', 'Exclusion (XOR)'],
            ['combine', 'Combine (Ctrl+L)'],
            ['breakApart', 'Break Apart (Ctrl+K)']
          ].map(([k, lb], i) => `<button type="button" data-op="${k}" class="px-2.5 py-1.5 rounded-lg font-bold cursor-pointer ${i === 0 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">${lb}</button>`).join('')}
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          <div class="lg:col-span-8 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
            <svg data-bool viewBox="0 0 540 310" class="w-full h-[310px] select-none touch-none"></svg>
          </div>
          <div class="lg:col-span-4 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 text-xs">
            <div class="font-bold text-emerald-400">Kéo thả trực tiếp hình A hoặc B!</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">Động cơ hình học 2D tính toán giao điểm thực sự giữa hai đa giác/đường cong và sinh ra <strong>đường dẫn SVG &lt;path&gt; vector thật</strong>.</p>
            <div data-bool-stats class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-[11px] text-teal-300 space-y-1"></div>
            <div class="flex gap-1.5">
              <button type="button" data-preset="circles" class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold cursor-pointer">2 Hình tròn</button>
              <button type="button" data-preset="star" class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold cursor-pointer">Tròn + Sao</button>
            </div>
          </div>
        </div>
      </div>`;

    const svg = el.querySelector('[data-bool]');
    const statsEl = el.querySelector('[data-bool-stats]');
    let dragTarget = null, dragOffset = [0, 0];

    function render() {
      const ringsA = global.CodeHubVectorBool.shapeToRings(sA);
      const ringsB = global.CodeHubVectorBool.shapeToRings(sB);
      const res = global.CodeHubVectorBool.booleanOp(ringsA, ringsB, op);
      const pathA = global.CodeHubVectorBool.ringsToSvgPath(ringsA);
      const pathB = global.CodeHubVectorBool.ringsToSvgPath(ringsB);
      const resultD = global.CodeHubVectorBool.ringsToSvgPath(res.rings);
      const area = Math.round(global.CodeHubVectorBool.computeRingsArea(res.rings, res.fillRule));
      const verts = res.rings.reduce((s, r) => s + r.length, 0);

      let resultMarkup = '';
      if (op === 'breakApart') {
        const colors = ['#10B981', '#0EA5E9', '#F59E0B', '#EC4899'];
        resultMarkup = res.rings.map((ring, idx) => {
          const shift = (idx - (res.rings.length - 1) / 2) * 18;
          return `<path d="${global.CodeHubVectorBool.ringsToSvgPath([ring])}" transform="translate(${shift},0)" fill="${colors[idx % colors.length]}" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="2"/>`;
        }).join('');
      } else {
        resultMarkup = `<path d="${resultD}" fill="#10B981" fill-opacity="0.82" fill-rule="${res.fillRule}" stroke="#ECFDF5" stroke-width="2.5"/>`;
      }

      svg.innerHTML = `
        <defs><pattern id="bl-g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.1)"/></pattern></defs>
        <rect width="540" height="310" fill="url(#bl-g)"/>
        <path data-drag="A" d="${pathA}" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="5,4" style="cursor:move"/>
        <path data-drag="B" d="${pathB}" fill="rgba(245,158,11,0.12)" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="5,4" style="cursor:move"/>
        <g style="pointer-events:none">${resultMarkup}</g>
        <text x="${sA.x + sA.w/2}" y="${sA.y - 6}" text-anchor="middle" fill="#7DD3FC" font-size="11" font-weight="700">Hình A (Kéo)</text>
        <text x="${sB.x + sB.w/2}" y="${sB.y - 6}" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="700">Hình B (Kéo)</text>`;

      statsEl.innerHTML = `
        <div>Phép toán: <strong class="text-white">${op.toUpperCase()}</strong></div>
        <div>Số đường con (Subpaths): <strong class="text-white">${res.rings.length}</strong></div>
        <div>Số đỉnh vector thật: <strong class="text-white">${verts}</strong></div>
        <div>Diện tích kết quả: <strong class="text-emerald-400">${area.toLocaleString('vi-VN')} px²</strong></div>`;
    }

    function ptFromEvt(e) {
      const r = svg.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * 540, ((e.clientY - r.top) / r.height) * 310];
    }

    svg.addEventListener('pointerdown', (e) => {
      const target = e.target.closest('[data-drag]');
      if (!target) return;
      dragTarget = target.dataset.drag === 'A' ? sA : sB;
      const [px, py] = ptFromEvt(e);
      dragOffset = [px - dragTarget.x, py - dragTarget.y];
      e.preventDefault();
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragTarget) return;
      const [px, py] = ptFromEvt(e);
      dragTarget.x = clamp(px - dragOffset[0], 10, 530 - dragTarget.w);
      dragTarget.y = clamp(py - dragOffset[1], 24, 300 - dragTarget.h);
      render();
    });
    window.addEventListener('pointerup', () => { dragTarget = null; });

    el.querySelectorAll('[data-op]').forEach(btn => {
      btn.addEventListener('click', () => {
        op = btn.dataset.op;
        el.querySelectorAll('[data-op]').forEach(b => b.className = b === btn ? 'px-2.5 py-1.5 rounded-lg font-bold cursor-pointer bg-emerald-600 text-white' : 'px-2.5 py-1.5 rounded-lg font-bold cursor-pointer bg-slate-800 text-slate-300 hover:bg-slate-700');
        render();
      });
    });
    el.querySelector('[data-preset="circles"]').addEventListener('click', () => {
      sA = { type: 'ellipse', x: 130, y: 75, w: 170, h: 170 };
      sB = { type: 'ellipse', x: 215, y: 75, w: 170, h: 170 };
      render();
    });
    el.querySelector('[data-preset="star"]').addEventListener('click', () => {
      sA = { type: 'ellipse', x: 140, y: 70, w: 180, h: 180 };
      sB = { type: 'star', x: 185, y: 115, w: 110, h: 110, sides: 5, innerRatio: 0.44 };
      render();
    });
    render();
    return () => {
      op = 'weld';
      sA = { type: 'ellipse', x: 130, y: 75, w: 170, h: 170 };
      sB = { type: 'rect', x: 225, y: 95, w: 165, h: 135, rx: 16 };
      render();
    };
  }

  // --- SIM 5: RGB, CMYK Simulation, HEX & Color Harmonies ---
  function initSimColorRgbCmyk(el) {
    let rgb = { r: 16, g: 185, b: 129 };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start text-xs">
        <div class="lg:col-span-5 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div class="flex items-center gap-2">
            <label class="font-bold text-slate-300">Mã HEX:</label>
            <input type="text" data-hex value="#10B981" class="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono font-bold text-emerald-400">
            <input type="color" data-pick value="#10B981" class="w-9 h-8 rounded cursor-pointer bg-transparent border-0">
          </div>
          ${[['r','Red (R)','#EF4444'],['g','Green (G)','#10B981'],['b','Blue (B)','#3B82F6']].map(([k,lb,col]) => `
            <div>
              <div class="flex justify-between mb-0.5"><span style="color:${col}" class="font-bold">${lb}</span><span data-rv="${k}" class="font-mono text-white">${rgb[k]}</span></div>
              <input type="range" data-rk="${k}" min="0" max="255" value="${rgb[k]}" class="w-full">
            </div>`).join('')}
          <div data-cmyk-readout class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-[11px] text-cyan-300"></div>
          <p class="text-[11px] text-amber-300/90 bg-amber-950/40 border border-amber-800/50 p-2 rounded-lg">⚠️ Lưu ý khoa học: Màu CMYK hiển thị trên màn hình chỉ mang tính mô phỏng gần đúng, không bảo đảm giống hoàn toàn 100% màu mực in thực tế.</p>
        </div>
        <div class="lg:col-span-7 space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div data-rgb-box class="h-32 rounded-xl border border-slate-700 p-3 flex flex-col justify-between shadow">
              <span class="px-2 py-0.5 rounded bg-black/45 text-white font-bold w-fit">Màn hình RGB</span>
              <span data-rgb-lbl class="px-2 py-0.5 rounded bg-black/45 text-white font-mono text-[11px] w-fit"></span>
            </div>
            <div data-cmyk-box class="h-32 rounded-xl border border-slate-700 p-3 flex flex-col justify-between shadow">
              <span class="px-2 py-0.5 rounded bg-black/45 text-white font-bold w-fit">Mô phỏng In CMYK</span>
              <span data-cmyk-lbl class="px-2 py-0.5 rounded bg-black/45 text-white font-mono text-[11px] w-fit"></span>
            </div>
          </div>
          <div data-harmonies class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"></div>
        </div>
      </div>`;

    const hexIn = el.querySelector('[data-hex]');
    const pickIn = el.querySelector('[data-pick]');
    function render() {
      const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      hexIn.value = hex; pickIn.value = hex;
      ['r', 'g', 'b'].forEach(k => {
        el.querySelector(`[data-rk="${k}"]`).value = rgb[k];
        el.querySelector(`[data-rv="${k}"]`).textContent = rgb[k];
      });
      const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);
      const sim = cmykToSimRgb(cmyk.c, cmyk.m, cmyk.y, cmyk.k);
      const simHex = rgbToHex(sim.r, sim.g, sim.b);
      const tic = cmyk.c + cmyk.m + cmyk.y + cmyk.k;
      el.querySelector('[data-cmyk-readout]').innerHTML = `CMYK: C=${cmyk.c}% M=${cmyk.m}% Y=${cmyk.y}% K=${cmyk.k}%<br>Tổng lượng mực (TIC): <strong class="${tic > 300 ? 'text-rose-400' : 'text-emerald-400'}">${tic}%</strong> ${tic > 300 ? '(Quá 300% - dễ ướt giấy!)' : '(An toàn in)'}`;
      el.querySelector('[data-rgb-box]').style.background = hex;
      el.querySelector('[data-rgb-lbl]').textContent = `${hex} • rgb(${rgb.r},${rgb.g},${rgb.b})`;
      el.querySelector('[data-cmyk-box]').style.background = simHex;
      el.querySelector('[data-cmyk-lbl]').textContent = `C${cmyk.c} M${cmyk.m} Y${cmyk.y} K${cmyk.k}`;
      const h = getHarmonies(hex);
      el.querySelector('[data-harmonies]').innerHTML = [
        ['Tương đồng (Analogous)', h.analogous],
        ['Bổ túc (Complementary)', h.complementary],
        ['Bộ ba (Triadic)', h.triadic]
      ].map(([name, cols]) => `
        <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
          <div class="font-bold text-slate-300 text-[11px]">${name}</div>
          <div class="flex gap-1 h-10">${cols.map(c => `<div class="flex-1 rounded-md border border-white/10" style="background:${c}" title="${c}"></div>`).join('')}</div>
          <div class="font-mono text-[10px] text-slate-400 truncate">${cols.join(' • ')}</div>
        </div>`).join('');
    }
    el.querySelectorAll('[data-rk]').forEach(inp => inp.addEventListener('input', () => { rgb[inp.dataset.rk] = +inp.value; render(); }));
    pickIn.addEventListener('input', () => { rgb = hexToRgb(pickIn.value); render(); });
    hexIn.addEventListener('change', () => { rgb = hexToRgb(hexIn.value); render(); });
    render();
    return () => { rgb = { r: 16, g: 185, b: 129 }; render(); };
  }

  // --- SIM 6: Gradient Fill (Uniform / Linear / Radial) ---
  function initSimGradientFill(el) {
    let st = { type: 'linear', c1: '#059669', c2: '#0D9488', c3: '#0F172A', angle: 135, mid: 50 };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div class="lg:col-span-5 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div class="grid grid-cols-3 gap-1.5">
            ${[['uniform','Đơn sắc'],['linear','Tuyến tính'],['radial','Hướng tâm']].map(([k,lb]) => `<button type="button" data-gt="${k}" class="py-1.5 rounded-lg font-bold cursor-pointer ${k==='linear'?'bg-emerald-600 text-white':'bg-slate-800 text-slate-300'}">${lb}</button>`).join('')}
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div><label class="block text-slate-400 mb-1">Màu 1</label><input type="color" data-gc="c1" value="${st.c1}" class="w-full h-8 rounded cursor-pointer"></div>
            <div><label class="block text-slate-400 mb-1">Màu giữa</label><input type="color" data-gc="c2" value="${st.c2}" class="w-full h-8 rounded cursor-pointer"></div>
            <div><label class="block text-slate-400 mb-1">Màu cuối</label><input type="color" data-gc="c3" value="${st.c3}" class="w-full h-8 rounded cursor-pointer"></div>
          </div>
          <div><div class="flex justify-between"><span>Góc hướng (Angle)</span><span data-gv="angle" class="font-mono text-emerald-400">135°</span></div><input type="range" data-gk="angle" min="0" max="360" value="135" class="w-full accent-emerald-500"></div>
          <div><div class="flex justify-between"><span>Điểm giữa (Midpoint)</span><span data-gv="mid" class="font-mono text-emerald-400">50%</span></div><input type="range" data-gk="mid" min="15" max="85" value="50" class="w-full accent-emerald-500"></div>
        </div>
        <div class="lg:col-span-7 rounded-xl bg-slate-950 border border-slate-800 p-3">
          <svg data-gsvg viewBox="0 0 460 280" class="w-full h-[280px]"></svg>
        </div>
      </div>`;
    const svg = el.querySelector('[data-gsvg]');
    function render() {
      const rad = st.angle * Math.PI / 180;
      const x1 = 50 - Math.cos(rad) * 50, y1 = 50 - Math.sin(rad) * 50;
      const x2 = 50 + Math.cos(rad) * 50, y2 = 50 + Math.sin(rad) * 50;
      const fillRef = st.type === 'uniform' ? st.c1 : (st.type === 'linear' ? 'url(#sg-lin)' : 'url(#sg-rad)');
      svg.innerHTML = `
        <defs>
          <linearGradient id="sg-lin" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">
            <stop offset="0%" stop-color="${st.c1}"/><stop offset="${st.mid}%" stop-color="${st.c2}"/><stop offset="100%" stop-color="${st.c3}"/>
          </linearGradient>
          <radialGradient id="sg-rad" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stop-color="${st.c1}"/><stop offset="${st.mid}%" stop-color="${st.c2}"/><stop offset="100%" stop-color="${st.c3}"/>
          </radialGradient>
        </defs>
        <rect x="24" y="24" width="210" height="232" rx="22" fill="${fillRef}" stroke="#334155" stroke-width="2"/>
        <circle cx="348" cy="140" r="88" fill="${fillRef}" stroke="#334155" stroke-width="2"/>
        <text x="129" y="240" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">${st.type.toUpperCase()} FILL</text>`;
    }
    el.querySelectorAll('[data-gt]').forEach(btn => btn.addEventListener('click', () => {
      st.type = btn.dataset.gt;
      el.querySelectorAll('[data-gt]').forEach(b => b.className = b === btn ? 'py-1.5 rounded-lg font-bold cursor-pointer bg-emerald-600 text-white' : 'py-1.5 rounded-lg font-bold cursor-pointer bg-slate-800 text-slate-300');
      render();
    }));
    el.querySelectorAll('[data-gc]').forEach(inp => inp.addEventListener('input', () => { st[inp.dataset.gc] = inp.value; render(); }));
    el.querySelectorAll('[data-gk]').forEach(inp => inp.addEventListener('input', () => {
      st[inp.dataset.gk] = +inp.value;
      el.querySelector(`[data-gv="${inp.dataset.gk}"]`).textContent = inp.value + (inp.dataset.gk === 'angle' ? '°' : '%');
      render();
    }));
    render();
    return () => { st = { type: 'linear', c1: '#059669', c2: '#0D9488', c3: '#0F172A', angle: 135, mid: 50 }; render(); };
  }

  // --- SIM 7: Outline Pen (F12: Width, Dash, Join, Behind Fill, Scale with Object) ---
  function initSimOutlinePen(el) {
    let st = { width: 10, dash: 'none', join: 'round', behind: true, scaleObj: true, zoom: 1, color: '#10B981' };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div class="lg:col-span-5 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div><div class="flex justify-between"><span>Độ dày viền (Width)</span><span data-ov="width" class="font-mono text-emerald-400">10 px</span></div><input type="range" data-ok="width" min="0" max="24" value="10" class="w-full accent-emerald-500"></div>
          <div><div class="flex justify-between"><span>Thu phóng thử hình (Scale Test)</span><span data-ov="zoom" class="font-mono text-emerald-400">100%</span></div><input type="range" data-ok="zoom" min="0.35" max="1.4" step="0.05" value="1" class="w-full accent-emerald-500"></div>
          <div class="grid grid-cols-2 gap-2">
            <div><label class="block text-slate-400 mb-1">Kiểu nét</label>
              <select data-os="dash" class="w-full p-1.5 rounded bg-slate-900 border border-slate-700 text-slate-200">
                <option value="none">Nét liền (Solid)</option><option value="10,6">Nét đứt dài</option><option value="4,5">Nét chấm (Dotted)</option><option value="14,5,3,5">Gạch-chấm</option>
              </select>
            </div>
            <div><label class="block text-slate-400 mb-1">Góc nối (Corners)</label>
              <select data-os="join" class="w-full p-1.5 rounded bg-slate-900 border border-slate-700 text-slate-200">
                <option value="round">Round (Bo tròn)</option><option value="miter">Miter (Góc nhọn)</option><option value="bevel">Bevel (Vát phẳng)</option>
              </select>
            </div>
          </div>
          <div class="flex items-center gap-3 pt-1">
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" data-oc="behind" checked class="accent-emerald-500"> <span>Behind Fill</span></label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" data-oc="scaleObj" checked class="accent-emerald-500"> <span>Scale with Object</span></label>
          </div>
        </div>
        <div class="lg:col-span-7 rounded-xl bg-slate-950 border border-slate-800 p-3">
          <svg data-osvg viewBox="0 0 460 280" class="w-full h-[280px]"></svg>
        </div>
      </div>`;
    const svg = el.querySelector('[data-osvg]');
    function render() {
      const effW = st.scaleObj ? st.width * st.zoom : st.width;
      const po = st.behind ? 'stroke fill' : 'fill stroke';
      svg.innerHTML = `
        <g transform="translate(230,130) scale(${st.zoom}) translate(-230,-130)">
          <polygon points="105,54 128,108 186,112 142,150 156,206 105,176 54,206 68,150 24,112 82,108"
            fill="#0F172A" stroke="${st.color}" stroke-width="${effW / st.zoom}" stroke-linejoin="${st.join}" stroke-dasharray="${st.dash === 'none' ? '' : st.dash}" style="paint-order:${po}"/>
          <text x="325" y="160" text-anchor="middle" fill="#F8FAFC" stroke="${st.color}" stroke-width="${effW / st.zoom}" stroke-linejoin="${st.join}" stroke-dasharray="${st.dash === 'none' ? '' : st.dash}"
            font-size="88" font-weight="900" font-family="Be Vietnam Pro, sans-serif" style="paint-order:${po}">A</text>
        </g>
        <text x="16" y="264" fill="#94A3B8" font-size="11" font-family="monospace">Behind Fill: ${st.behind ? 'BẬT (Giữ nguyên mặt chữ)' : 'TẮT (Viền ăn lẹm vào chữ)'} | Scale: ${st.scaleObj ? 'BẬT' : 'TẮT'}</text>`;
    }
    el.querySelectorAll('[data-ok]').forEach(inp => inp.addEventListener('input', () => {
      st[inp.dataset.ok] = +inp.value;
      el.querySelector(`[data-ov="${inp.dataset.ok}"]`).textContent = inp.dataset.ok === 'zoom' ? Math.round(st.zoom * 100) + '%' : st.width + ' px';
      render();
    }));
    el.querySelectorAll('[data-os]').forEach(sel => sel.addEventListener('change', () => { st[sel.dataset.os] = sel.value; render(); }));
    el.querySelectorAll('[data-oc]').forEach(chk => chk.addEventListener('change', () => { st[chk.dataset.oc] = chk.checked; render(); }));
    render();
    return () => { st = { width: 10, dash: 'none', join: 'round', behind: true, scaleObj: true, zoom: 1, color: '#10B981' }; render(); };
  }

  // --- SIM 8: Transparency & Drop Shadow ---
  function initSimTransparencyShadow(el) {
    let st = { opacity: 85, linearFade: false, sx: 10, sy: 12, blur: 14, sOp: 45, sCol: '#020617' };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div class="lg:col-span-5 space-y-2 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          ${[
            ['opacity', 'Độ rõ (Opacity %)', 15, 100, 85, '%'],
            ['sx', 'Lệch bóng ngang (Offset X)', -30, 30, 10, 'px'],
            ['sy', 'Lệch bóng dọc (Offset Y)', -30, 30, 12, 'px'],
            ['blur', 'Độ mềm nhòe bóng (Blur)', 0, 30, 14, 'px'],
            ['sOp', 'Độ đậm bóng (Shadow Opacity)', 0, 100, 45, '%']
          ].map(([k, lb, mn, mx, v, u]) => `
            <div><div class="flex justify-between"><span>${lb}</span><span data-sv="${k}" class="font-mono text-emerald-400">${v}${u}</span></div>
            <input type="range" data-sk="${k}" data-u="${u}" min="${mn}" max="${mx}" value="${v}" class="w-full accent-emerald-500"></div>`).join('')}
          <div class="flex items-center justify-between pt-1">
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" data-sf class="accent-emerald-500"> <span>Fountain Transparency</span></label>
            <label class="flex items-center gap-1.5">Màu bóng: <input type="color" data-sc value="#020617" class="w-7 h-6 rounded cursor-pointer"></label>
          </div>
        </div>
        <div class="lg:col-span-7 rounded-xl bg-gradient-to-br from-slate-100 to-teal-100 border border-slate-700 p-3">
          <svg data-ssvg viewBox="0 0 460 280" class="w-full h-[280px]"></svg>
        </div>
      </div>`;
    const svg = el.querySelector('[data-ssvg]');
    function render() {
      svg.innerHTML = `
        <defs>
          <filter id="sim-ds" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="${st.sx}" dy="${st.sy}" stdDeviation="${st.blur / 2}" flood-color="${st.sCol}" flood-opacity="${st.sOp / 100}"/>
          </filter>
          <linearGradient id="sim-fade-g" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="white" stop-opacity="1"/><stop offset="100%" stop-color="white" stop-opacity="0.08"/>
          </linearGradient>
          <mask id="sim-fade-m"><rect x="0" y="0" width="460" height="280" fill="url(#sim-fade-g)"/></mask>
        </defs>
        <circle cx="150" cy="140" r="76" fill="#0F172A"/>
        <text x="150" y="146" text-anchor="middle" fill="#5EEAD4" font-size="14" font-weight="800">NỀN SAU</text>
        <g filter="url(#sim-ds)" opacity="${st.opacity / 100}" ${st.linearFade ? 'mask="url(#sim-fade-m)"' : ''}>
          <rect x="175" y="72" width="220" height="136" rx="22" fill="#059669" stroke="#FFFFFF" stroke-width="3"/>
          <text x="285" y="136" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">CODEHUB</text>
          <text x="285" y="160" text-anchor="middle" fill="#D1FAE5" font-size="11">Shadow &amp; Transparency</text>
        </g>`;
    }
    el.querySelectorAll('[data-sk]').forEach(inp => inp.addEventListener('input', () => {
      st[inp.dataset.sk] = +inp.value;
      el.querySelector(`[data-sv="${inp.dataset.sk}"]`).textContent = inp.value + inp.dataset.u;
      render();
    }));
    el.querySelector('[data-sf]').addEventListener('change', (e) => { st.linearFade = e.target.checked; render(); });
    el.querySelector('[data-sc]').addEventListener('input', (e) => { st.sCol = e.target.value; render(); });
    render();
    return () => { st = { opacity: 85, linearFade: false, sx: 10, sy: 12, blur: 14, sOp: 45, sCol: '#020617' }; render(); };
  }

  // --- SIM 9: Blend & Contour ---
  function initSimBlendContour(el) {
    let tab = 'blend', steps = 10, cDir = 'outside', cSteps = 3, cOffset = 12;
    el.innerHTML = `
      <div class="space-y-3 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex gap-1.5">
            <button type="button" data-bt="blend" class="px-3 py-1.5 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer">Blend (Hòa chuyển hình)</button>
            <button type="button" data-bt="contour" class="px-3 py-1.5 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">Contour (Đường đồng tâm)</button>
          </div>
          <div data-bctrl class="flex flex-wrap items-center gap-3"></div>
        </div>
        <div class="rounded-xl bg-slate-950 border border-slate-800 p-2">
          <svg data-bcsv viewBox="0 0 660 280" class="w-full h-[280px]"></svg>
        </div>
      </div>`;
    const svg = el.querySelector('[data-bcsv]');
    const ctrl = el.querySelector('[data-bctrl]');

    function renderCtrl() {
      if (tab === 'blend') {
        ctrl.innerHTML = `<label class="flex items-center gap-2">Số bước Blend: <input type="range" data-bs min="2" max="22" value="${steps}" class="w-36 accent-emerald-500"><span data-bsv class="font-mono text-emerald-400 font-bold">${steps}</span></label>`;
        ctrl.querySelector('[data-bs]').addEventListener('input', (e) => { steps = +e.target.value; ctrl.querySelector('[data-bsv]').textContent = steps; render(); });
      } else {
        ctrl.innerHTML = `
          <select data-cd class="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-white">
            <option value="outside" ${cDir==='outside'?'selected':''}>Outside (Viền Sticker)</option>
            <option value="inside" ${cDir==='inside'?'selected':''}>Inside (Khung lùi trong)</option>
          </select>
          <label class="flex items-center gap-1.5">Số tầng: <input type="range" data-cs min="1" max="5" value="${cSteps}" class="w-24 accent-emerald-500"><span data-csv class="font-mono text-emerald-400">${cSteps}</span></label>
          <label class="flex items-center gap-1.5">Offset: <input type="range" data-co min="6" max="22" value="${cOffset}" class="w-24 accent-emerald-500"><span data-cov class="font-mono text-emerald-400">${cOffset}px</span></label>`;
        ctrl.querySelector('[data-cd]').addEventListener('change', (e) => { cDir = e.target.value; render(); });
        ctrl.querySelector('[data-cs]').addEventListener('input', (e) => { cSteps = +e.target.value; ctrl.querySelector('[data-csv]').textContent = cSteps; render(); });
        ctrl.querySelector('[data-co]').addEventListener('input', (e) => { cOffset = +e.target.value; ctrl.querySelector('[data-cov]').textContent = cOffset + 'px'; render(); });
      }
    }

    function render() {
      if (tab === 'blend') {
        const items = [];
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const x = 60 + t * 500;
          const y = 140 - Math.sin(t * Math.PI) * 55;
          const sz = 44 + t * 52;
          const rx = t * (sz / 2);
          const rot = t * 90;
          const r = Math.round(15 + t * (16 - 15));
          const g = Math.round(23 + t * (185 - 23));
          const b = Math.round(42 + t * (129 - 42));
          const col = rgbToHex(r, g, b);
          items.push(`<rect x="${x - sz/2}" y="${y - sz/2}" width="${sz}" height="${sz}" rx="${rx}" transform="rotate(${rot} ${x} ${y})" fill="${col}" stroke="rgba(255,255,255,0.55)" stroke-width="1.4"/>`);
        }
        svg.innerHTML = items.join('') + `<text x="330" y="264" text-anchor="middle" fill="#94A3B8" font-size="11">Nội suy ${steps + 1} đối tượng từ Hình vuông Navy → Hình tròn Xanh ngọc</text>`;
      } else {
        const baseW = 240, baseH = 120, cx = 330, cy = 132;
        const layers = [];
        const cols = ['#10B981', '#14B8A6', '#0EA5E9', '#38BDF8', '#A7F3D0'];
        if (cDir === 'outside') {
          for (let i = cSteps; i >= 1; i--) {
            const d = i * cOffset * 2;
            layers.push(`<rect x="${cx - (baseW + d)/2}" y="${cy - (baseH + d)/2}" width="${baseW + d}" height="${baseH + d}" rx="${20 + i * cOffset}" fill="${cols[(i-1)%cols.length]}" fill-opacity="${0.25 + (cSteps - i)*0.12}" stroke="${cols[(i-1)%cols.length]}" stroke-width="2"/>`);
          }
          layers.push(`<rect x="${cx - baseW/2}" y="${cy - baseH/2}" width="${baseW}" height="${baseH}" rx="20" fill="#0F172A" stroke="#FFFFFF" stroke-width="2.5"/>`);
        } else {
          layers.push(`<rect x="${cx - baseW/2}" y="${cy - baseH/2}" width="${baseW}" height="${baseH}" rx="20" fill="#0F172A" stroke="#FFFFFF" stroke-width="2.5"/>`);
          for (let i = 1; i <= cSteps; i++) {
            const d = i * cOffset * 2;
            if (baseW - d > 20 && baseH - d > 20) {
              layers.push(`<rect x="${cx - (baseW - d)/2}" y="${cy - (baseH - d)/2}" width="${baseW - d}" height="${baseH - d}" rx="${Math.max(4, 20 - i*3)}" fill="none" stroke="${cols[(i-1)%cols.length]}" stroke-width="2" stroke-dasharray="${i===cSteps?'5,3':''}"/>`);
            }
          }
        }
        svg.innerHTML = layers.join('') + `<text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="800">STICKER</text><text x="330" y="268" text-anchor="middle" fill="#94A3B8" font-size="11">${cDir === 'outside' ? 'Outside Contour: cách đều mọi cạnh làm viền cắt bế' : 'Inside Contour: khung lùi đều chuẩn 4 cạnh'}</text>`;
      }
    }

    el.querySelectorAll('[data-bt]').forEach(btn => btn.addEventListener('click', () => {
      tab = btn.dataset.bt;
      el.querySelectorAll('[data-bt]').forEach(b => b.className = b === btn ? 'px-3 py-1.5 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer' : 'px-3 py-1.5 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer');
      renderCtrl(); render();
    }));
    renderCtrl(); render();
    return () => { tab = 'blend'; steps = 10; cDir = 'outside'; cSteps = 3; cOffset = 12; renderCtrl(); render(); };
  }

  // --- SIM 10: Fit Text to Path ---
  function initSimTextOnPath(el) {
    let st = { text: 'HỌC VIỆN CODEHUB • ĐỒ HỌA VECTOR', pathType: 'arc', size: 22, offset: 50, dy: -8, mirrorBottom: true };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div class="lg:col-span-5 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div><label class="block text-slate-400 mb-1">Nội dung chữ:</label><input type="text" data-tx value="${st.text}" class="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white font-semibold"></div>
          <div class="grid grid-cols-3 gap-1.5">
            ${[['arc','Cung tròn'],['wave','Sóng sin'],['seal','Con dấu tròn']].map(([k,lb]) => `<button type="button" data-pt="${k}" class="py-1.5 rounded-lg font-bold cursor-pointer ${k==='arc'?'bg-emerald-600 text-white':'bg-slate-800 text-slate-300'}">${lb}</button>`).join('')}
          </div>
          <div><div class="flex justify-between"><span>Cỡ chữ (Font Size)</span><span data-tv="size" class="font-mono text-emerald-400">22 px</span></div><input type="range" data-tk="size" min="14" max="32" value="22" class="w-full accent-emerald-500"></div>
          <div><div class="flex justify-between"><span>Vị trí trượt (Offset)</span><span data-tv="offset" class="font-mono text-emerald-400">50%</span></div><input type="range" data-tk="offset" min="15" max="85" value="50" class="w-full accent-emerald-500"></div>
          <div><div class="flex justify-between"><span>Khoảng cách đường (Distance)</span><span data-tv="dy" class="font-mono text-emerald-400">-8 px</span></div><input type="range" data-tk="dy" min="-28" max="24" value="-8" class="w-full accent-emerald-500"></div>
        </div>
        <div class="lg:col-span-7 rounded-xl bg-slate-950 border border-slate-800 p-2">
          <svg data-tsvg viewBox="0 0 460 290" class="w-full h-[290px]"></svg>
        </div>
      </div>`;
    const svg = el.querySelector('[data-tsvg]');
    function render() {
      const uid = 'tp-' + Math.random().toString(36).slice(2, 7);
      if (st.pathType === 'seal') {
        svg.innerHTML = `
          <defs>
            <path id="${uid}-top" d="M 122 145 A 108 108 0 0 1 338 145"/>
            <path id="${uid}-bot" d="M 110 150 A 120 120 0 0 0 350 150"/>
          </defs>
          <circle cx="230" cy="145" r="128" fill="#0F172A" stroke="#10B981" stroke-width="3"/>
          <circle cx="230" cy="145" r="88" fill="none" stroke="#14B8A6" stroke-width="2" stroke-dasharray="4,3"/>
          <polygon points="230,96 244,128 278,131 252,153 260,186 230,168 200,186 208,153 182,131 216,128" fill="#10B981"/>
          <text fill="#F8FAFC" font-size="${Math.min(20, st.size)}" font-weight="800" letter-spacing="1.5" font-family="Be Vietnam Pro, sans-serif">
            <textPath href="#${uid}-top" startOffset="${st.offset}%" text-anchor="middle">${st.text.slice(0, 26)}</textPath>
          </text>
          <text fill="#5EEAD4" font-size="14" font-weight="700" letter-spacing="2" font-family="Be Vietnam Pro, sans-serif">
            <textPath href="#${uid}-bot" startOffset="50%" text-anchor="middle">★ SÁNG TẠO VECTOR ★</textPath>
          </text>`;
      } else {
        const d = st.pathType === 'arc'
          ? 'M 55 215 A 185 155 0 0 1 405 215'
          : 'M 36 165 Q 130 65, 230 165 T 424 165';
        svg.innerHTML = `
          <defs><path id="${uid}" d="${d}"/></defs>
          <path d="${d}" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="5,4"/>
          <text fill="#34D399" font-size="${st.size}" font-weight="800" dy="${st.dy}" font-family="Be Vietnam Pro, sans-serif">
            <textPath href="#${uid}" startOffset="${st.offset}%" text-anchor="middle">${st.text}</textPath>
          </text>`;
      }
    }
    el.querySelector('[data-tx]').addEventListener('input', (e) => { st.text = e.target.value || 'CODEHUB'; render(); });
    el.querySelectorAll('[data-pt]').forEach(btn => btn.addEventListener('click', () => {
      st.pathType = btn.dataset.pt;
      el.querySelectorAll('[data-pt]').forEach(b => b.className = b === btn ? 'py-1.5 rounded-lg font-bold cursor-pointer bg-emerald-600 text-white' : 'py-1.5 rounded-lg font-bold cursor-pointer bg-slate-800 text-slate-300');
      render();
    }));
    el.querySelectorAll('[data-tk]').forEach(inp => inp.addEventListener('input', () => {
      st[inp.dataset.tk] = +inp.value;
      el.querySelector(`[data-tv="${inp.dataset.tk}"]`).textContent = inp.value + (inp.dataset.tk === 'offset' ? '%' : ' px');
      render();
    }));
    render();
    return () => { st = { text: 'HỌC VIỆN CODEHUB • ĐỒ HỌA VECTOR', pathType: 'arc', size: 22, offset: 50, dy: -8, mirrorBottom: true }; render(); };
  }

  // --- SIM 11: PowerClip Frame Clipping ---
  function initSimPowerClip(el) {
    let st = { frame: 'star', ix: 0, iy: 0, zoom: 1.1, showGhost: true };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div class="lg:col-span-5 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div class="grid grid-cols-2 gap-1.5">
            ${[['circle','Hình tròn'],['star','Ngôi sao'],['hex','Lục giác'],['text','Chữ "ART"']].map(([k,lb]) => `<button type="button" data-pf="${k}" class="py-1.5 rounded-lg font-bold cursor-pointer ${k==='star'?'bg-emerald-600 text-white':'bg-slate-800 text-slate-300'}">${lb}</button>`).join('')}
          </div>
          <div><div class="flex justify-between"><span>Dịch ảnh ngang (X)</span><span data-pv="ix" class="font-mono text-emerald-400">0 px</span></div><input type="range" data-pk="ix" min="-90" max="90" value="0" class="w-full accent-emerald-500"></div>
          <div><div class="flex justify-between"><span>Dịch ảnh dọc (Y)</span><span data-pv="iy" class="font-mono text-emerald-400">0 px</span></div><input type="range" data-pk="iy" min="-70" max="70" value="0" class="w-full accent-emerald-500"></div>
          <div><div class="flex justify-between"><span>Phóng to nội dung</span><span data-pv="zoom" class="font-mono text-emerald-400">110%</span></div><input type="range" data-pk="zoom" min="0.6" max="1.8" step="0.05" value="1.1" class="w-full accent-emerald-500"></div>
          <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" data-pg checked class="accent-emerald-500"> <span>Hiện bóng mờ phần ảnh ẩn (Edit PowerClip)</span></label>
        </div>
        <div class="lg:col-span-7 rounded-xl bg-slate-950 border border-slate-800 p-2">
          <svg data-psvg viewBox="0 0 460 290" class="w-full h-[290px]"></svg>
        </div>
      </div>`;
    const svg = el.querySelector('[data-psvg]');
    function render() {
      const uid = 'pc-' + Math.random().toString(36).slice(2, 7);
      const frameMap = {
        circle: '<circle cx="230" cy="145" r="106"/>',
        star: '<polygon points="230,26 262,102 344,108 282,162 300,242 230,198 160,242 178,162 116,108 198,102"/>',
        hex: '<polygon points="230,34 328,90 328,200 230,256 132,200 132,90"/>',
        text: '<text x="230" y="192" text-anchor="middle" font-size="140" font-weight="900" font-family="Be Vietnam Pro, sans-serif">ART</text>'
      };
      const artwork = `
        <g transform="translate(${230 + st.ix},${145 + st.iy}) scale(${st.zoom}) translate(-230,-145)">
          <rect x="70" y="30" width="320" height="230" fill="url(#${uid}-sky)"/>
          <circle cx="170" cy="100" r="34" fill="#F59E0B"/>
          <polygon points="70,260 175,135 260,210 325,148 390,260" fill="#059669"/>
          <polygon points="70,260 155,175 235,235 310,185 390,260" fill="#0F172A"/>
        </g>`;
      svg.innerHTML = `
        <defs>
          <linearGradient id="${uid}-sky" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0F172A"/><stop offset="100%" stop-color="#14B8A6"/></linearGradient>
          <clipPath id="${uid}-clip">${frameMap[st.frame]}</clipPath>
        </defs>
        ${st.showGhost ? `<g opacity="0.2">${artwork}</g>` : ''}
        <g clip-path="url(#${uid}-clip)">${artwork}</g>
        <g fill="none" stroke="#34D399" stroke-width="2.5">${frameMap[st.frame]}</g>`;
    }
    el.querySelectorAll('[data-pf]').forEach(btn => btn.addEventListener('click', () => {
      st.frame = btn.dataset.pf;
      el.querySelectorAll('[data-pf]').forEach(b => b.className = b === btn ? 'py-1.5 rounded-lg font-bold cursor-pointer bg-emerald-600 text-white' : 'py-1.5 rounded-lg font-bold cursor-pointer bg-slate-800 text-slate-300');
      render();
    }));
    el.querySelectorAll('[data-pk]').forEach(inp => inp.addEventListener('input', () => {
      st[inp.dataset.pk] = +inp.value;
      el.querySelector(`[data-pv="${inp.dataset.pk}"]`).textContent = inp.dataset.pk === 'zoom' ? Math.round(st.zoom * 100) + '%' : inp.value + ' px';
      render();
    }));
    el.querySelector('[data-pg]').addEventListener('change', (e) => { st.showGhost = e.target.checked; render(); });
    render();
    return () => { st = { frame: 'star', ix: 0, iy: 0, zoom: 1.1, showGhost: true }; render(); };
  }

  // --- SIM 12: Logo Lockup, Grid & Layout Alignment ---
  function initSimLogoLayout(el) {
    let st = { lockup: 'horizontal', theme: 'dark', showGrid: true, gap: 22, brand: 'CODEHUB', tag: 'VECTOR GRAPHICS STUDIO' };
    el.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div class="lg:col-span-5 space-y-2.5 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" data-lk="horizontal" class="py-1.5 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer">Lockup Ngang</button>
            <button type="button" data-lk="stacked" class="py-1.5 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">Lockup Dọc</button>
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            <button type="button" data-th="dark" class="py-1 rounded-lg font-bold bg-slate-700 text-white cursor-pointer">Nền tối</button>
            <button type="button" data-th="light" class="py-1 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">Nền sáng</button>
            <button type="button" data-th="mono" class="py-1 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer">1 màu đen</button>
          </div>
          <div><label class="block text-slate-400 mb-1">Tên thương hiệu:</label><input type="text" data-br value="${st.brand}" class="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white font-bold"></div>
          <div><div class="flex justify-between"><span>Khoảng cách Icon ↔ Chữ (X)</span><span data-lv="gap" class="font-mono text-emerald-400">22 px</span></div><input type="range" data-lg min="8" max="44" value="22" class="w-full accent-emerald-500"></div>
          <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" data-lgrid checked class="accent-emerald-500"> <span>Hiển thị Lưới tỉ lệ &amp; Clear Space (X)</span></label>
        </div>
        <div class="lg:col-span-7 rounded-xl border border-slate-700 overflow-hidden">
          <svg data-lsvg viewBox="0 0 460 280" class="w-full h-[280px]"></svg>
        </div>
      </div>`;
    const svg = el.querySelector('[data-lsvg]');
    function render() {
      const bg = st.theme === 'dark' ? '#0B1220' : '#FFFFFF';
      const txtCol = st.theme === 'dark' ? '#FFFFFF' : '#0F172A';
      const iconC1 = st.theme === 'mono' ? '#0F172A' : '#10B981';
      const iconC2 = st.theme === 'mono' ? '#334155' : '#0D9488';
      const gridMarkup = st.showGrid ? `
        <rect x="44" y="42" width="372" height="196" fill="none" stroke="#EF4444" stroke-dasharray="4,3" opacity="0.65"/>
        <line x1="230" y1="20" x2="230" y2="260" stroke="#38BDF8" stroke-dasharray="3,3" opacity="0.45"/>
        <line x1="20" y1="140" x2="440" y2="140" stroke="#38BDF8" stroke-dasharray="3,3" opacity="0.45"/>
        <text x="52" y="56" fill="#EF4444" font-size="10" font-family="monospace">Clear Space = 2X</text>` : '';

      const icon = (cx, cy, r) => `
        <polygon points="${cx},${cy-r} ${cx+r*0.866},${cy-r/2} ${cx+r*0.866},${cy+r/2} ${cx},${cy+r} ${cx-r*0.866},${cy+r/2} ${cx-r*0.866},${cy-r/2}" fill="${iconC1}"/>
        <polygon points="${cx},${cy-r} ${cx+r*0.866},${cy-r/2} ${cx},${cy} ${cx-r*0.866},${cy-r/2}" fill="${iconC2}"/>
        <circle cx="${cx}" cy="${cy}" r="${r*0.32}" fill="${bg}"/>`;

      const content = st.lockup === 'horizontal'
        ? `${icon(120, 140, 40)}
           <text x="${160 + st.gap}" y="138" fill="${txtCol}" font-size="34" font-weight="900" font-family="Be Vietnam Pro, sans-serif">${st.brand}</text>
           <text x="${160 + st.gap}" y="162" fill="${iconC2}" font-size="11" font-weight="700" letter-spacing="2" font-family="Be Vietnam Pro, sans-serif">${st.tag}</text>`
        : `${icon(230, 102, 38)}
           <text x="230" y="${158 + st.gap * 0.7}" text-anchor="middle" fill="${txtCol}" font-size="30" font-weight="900" font-family="Be Vietnam Pro, sans-serif">${st.brand}</text>
           <text x="230" y="${180 + st.gap * 0.7}" text-anchor="middle" fill="${iconC2}" font-size="10.5" font-weight="700" letter-spacing="2" font-family="Be Vietnam Pro, sans-serif">${st.tag}</text>`;

      svg.innerHTML = `<rect width="460" height="280" fill="${bg}"/>${gridMarkup}${content}`;
    }
    el.querySelectorAll('[data-lk]').forEach(btn => btn.addEventListener('click', () => {
      st.lockup = btn.dataset.lk;
      el.querySelectorAll('[data-lk]').forEach(b => b.className = b === btn ? 'py-1.5 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer' : 'py-1.5 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer');
      render();
    }));
    el.querySelectorAll('[data-th]').forEach(btn => btn.addEventListener('click', () => {
      st.theme = btn.dataset.th;
      el.querySelectorAll('[data-th]').forEach(b => b.className = b === btn ? 'py-1 rounded-lg font-bold bg-emerald-600 text-white cursor-pointer' : 'py-1 rounded-lg font-bold bg-slate-800 text-slate-300 cursor-pointer');
      render();
    }));
    el.querySelector('[data-br]').addEventListener('input', (e) => { st.brand = (e.target.value || 'BRAND').toUpperCase(); render(); });
    el.querySelector('[data-lg]').addEventListener('input', (e) => { st.gap = +e.target.value; el.querySelector('[data-lv="gap"]').textContent = st.gap + ' px'; render(); });
    el.querySelector('[data-lgrid]').addEventListener('change', (e) => { st.showGrid = e.target.checked; render(); });
    render();
    return () => { st = { lockup: 'horizontal', theme: 'dark', showGrid: true, gap: 22, brand: 'CODEHUB', tag: 'VECTOR GRAPHICS STUDIO' }; render(); };
  }

  global.CORELDRAW_SIM_TITLES = SIM_TITLES;
  global.mountCorelInlineSim = mountCorelInlineSim;
})(window);
