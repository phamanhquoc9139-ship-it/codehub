/**
 * AutoCAD Technical SVG Diagrams & Command Reference Dictionary
 * Học Viện CodeHub - 60 sơ đồ kỹ thuật SVG riêng biệt cho 60 bài học + Từ điển 85+ lệnh AutoCAD
 */
(function (root) {
  'use strict';

  function wrapSvg(title, subtitle, body) {
    return `<svg viewBox="0 0 680 280" class="w-full h-auto rounded-xl border border-slate-700/80 shadow-inner" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
      <defs>
        <pattern id="cadGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" stroke-width="0.8"/>
        </pattern>
        <pattern id="hatch45" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#f97316" stroke-width="1.2"/>
        </pattern>
        <pattern id="hatch135" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#38bdf8" stroke-width="1.2"/>
        </pattern>
        <pattern id="hatchCross" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M 0 0 L 0 8 M 0 0 L 8 0" stroke="#a78bfa" stroke-width="1"/>
        </pattern>
        <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
        </marker>
        <marker id="arrOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f97316"/>
        </marker>
        <marker id="arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#4ade80"/>
        </marker>
      </defs>
      <rect width="680" height="280" fill="#0b1526"/>
      <rect width="680" height="280" fill="url(#cadGrid)"/>
      <rect x="8" y="8" width="664" height="264" fill="none" stroke="#334155" stroke-width="1" rx="6"/>
      <rect x="16" y="14" width="648" height="26" fill="#0f1f3a" rx="4" stroke="#1e3a5f" stroke-width="0.8"/>
      <text x="26" y="31" fill="#f8fafc" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700">${title}</text>
      <text x="654" y="31" text-anchor="end" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10">${subtitle}</text>
      <g transform="translate(0, 6)">${body}</g>
    </svg>`;
  }

  function renderAutoCadDiagram(id) {
    switch (id) {
      case 'cad-overview':
        return wrapSvg('Hệ sinh thái ứng dụng AutoCAD trong Kỹ thuật', 'ISO / TCVN • 2D & 3D', `
          <rect x="30" y="60" width="140" height="175" rx="8" fill="#13233f" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="100" y="84" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">1. CƠ KHÍ</text>
          <circle cx="100" cy="145" r="34" fill="none" stroke="#e2e8f0" stroke-width="2"/>
          <circle cx="100" cy="145" r="14" fill="none" stroke="#f97316" stroke-width="1.8"/>
          <line x1="56" y1="145" x2="144" y2="145" stroke="#ef4444" stroke-dasharray="8,3,2,3" stroke-width="1"/>
          <line x1="100" y1="102" x2="100" y2="188" stroke="#ef4444" stroke-dasharray="8,3,2,3" stroke-width="1"/>
          <text x="100" y="216" text-anchor="middle" fill="#94a3b8" font-size="10">Chi tiết máy • CNC DXF</text>

          <rect x="190" y="60" width="140" height="175" rx="8" fill="#13233f" stroke="#f97316" stroke-width="1.5"/>
          <text x="260" y="84" text-anchor="middle" fill="#f97316" font-size="12" font-weight="700">2. KIẾN TRÚC</text>
          <rect x="215" y="108" width="90" height="72" fill="none" stroke="#e2e8f0" stroke-width="2.5"/>
          <line x1="260" y1="108" x2="260" y2="155" stroke="#e2e8f0" stroke-width="2"/>
          <path d="M 260 155 A 25 25 0 0 1 285 180" fill="none" stroke="#38bdf8" stroke-width="1.3"/>
          <line x1="260" y1="180" x2="260" y2="155" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="260" y="216" text-anchor="middle" fill="#94a3b8" font-size="10">Mặt bằng • Mặt cắt</text>

          <rect x="350" y="60" width="140" height="175" rx="8" fill="#13233f" stroke="#4ade80" stroke-width="1.5"/>
          <text x="420" y="84" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">3. ĐIỆN – NƯỚC</text>
          <circle cx="395" cy="135" r="14" fill="none" stroke="#facc15" stroke-width="1.8"/>
          <path d="M 385 125 L 405 145 M 405 125 L 385 145" stroke="#facc15" stroke-width="1.5"/>
          <circle cx="448" cy="168" r="10" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
          <path d="M 409 135 Q 440 135 448 158" fill="none" stroke="#4ade80" stroke-width="1.6"/>
          <text x="420" y="216" text-anchor="middle" fill="#94a3b8" font-size="10">Sơ đồ MEP • Cấp thoát</text>

          <rect x="510" y="60" width="140" height="175" rx="8" fill="#13233f" stroke="#a78bfa" stroke-width="1.5"/>
          <text x="580" y="84" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700">4. MÔ HÌNH 3D</text>
          <polygon points="580,104 622,126 580,148 538,126" fill="#3b82f6" fill-opacity="0.35" stroke="#93c5fd" stroke-width="1.5"/>
          <polygon points="538,126 580,148 580,192 538,170" fill="#1d4ed8" fill-opacity="0.45" stroke="#93c5fd" stroke-width="1.5"/>
          <polygon points="622,126 580,148 580,192 622,170" fill="#2563eb" fill-opacity="0.6" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="580" y="216" text-anchor="middle" fill="#94a3b8" font-size="10">Solid 3D • In 3D STL</text>
        `);

      case 'cad-interface':
        return wrapSvg('Cấu trúc giao diện làm việc AutoCAD tiêu chuẩn', 'Ribbon • Drawing Area • Command Line', `
          <rect x="30" y="52" width="620" height="30" fill="#1e3a5f" stroke="#38bdf8" rx="4"/>
          <text x="340" y="71" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">Thanh Ribbon (Draw • Modify • Annotation • Layers • Block)</text>
          <rect x="30" y="88" width="510" height="118" fill="#091120" stroke="#475569"/>
          <text x="285" y="136" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="700">VÙNG VẼ (DRAWING AREA)</text>
          <path d="M 275 152 L 295 152 M 285 142 L 285 162" stroke="#f97316" stroke-width="1.5"/>
          <rect x="281" y="148" width="8" height="8" fill="none" stroke="#f97316" stroke-width="1"/>
          <text x="304" y="156" fill="#f97316" font-size="10">Con trỏ Crosshair</text>
          <path d="M 48 192 L 48 164 M 48 192 L 76 192" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrBlue)"/>
          <text x="42" y="162" fill="#4ade80" font-size="10" font-weight="700">Y</text>
          <text x="80" y="196" fill="#ef4444" font-size="10" font-weight="700">X (UCS)</text>
          <rect x="492" y="96" width="38" height="32" fill="#1e293b" stroke="#38bdf8" rx="4"/>
          <text x="511" y="116" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">TOP</text>
          <rect x="548" y="88" width="102" height="118" fill="#13233f" stroke="#64748b" rx="4"/>
          <text x="599" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">Properties</text>
          <text x="599" y="136" text-anchor="middle" fill="#94a3b8" font-size="9.5">&amp; Layers</text>
          <text x="599" y="156" text-anchor="middle" fill="#38bdf8" font-size="9.5">(Ctrl + 1)</text>
          <rect x="30" y="212" width="620" height="22" fill="#0f172a" stroke="#f97316" rx="3"/>
          <text x="40" y="227" fill="#f97316" font-family="JetBrains Mono, monospace" font-size="10.5">Command: LINE ↵ Specify first point: 0,0</text>
          <rect x="30" y="238" width="620" height="18" fill="#1e293b" rx="3"/>
          <text x="40" y="251" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="9.5">X: 120.00  Y: 80.00  |  GRID(F7)  SNAP(F9)  ORTHO(F8)  POLAR(F10)  OSNAP(F3)  LWT</text>
        `);

      case 'cad-units':
        return wrapSvg('Hệ khổ giấy tiêu chuẩn ISO 216 (Đơn vị: mm)', 'UNITS = Millimeters • Tỷ lệ 1 : √2', `
          <rect x="50" y="56" width="280" height="196" fill="#13233f" stroke="#38bdf8" stroke-width="2"/>
          <text x="120" y="160" text-anchor="middle" fill="#38bdf8" font-size="22" font-weight="800">A1</text>
          <text x="120" y="178" text-anchor="middle" fill="#94a3b8" font-size="10">594 × 841 mm</text>
          <line x1="190" y1="56" x2="190" y2="252" stroke="#f97316" stroke-width="1.5"/>
          <text x="260" y="108" text-anchor="middle" fill="#f97316" font-size="18" font-weight="800">A2</text>
          <text x="260" y="124" text-anchor="middle" fill="#94a3b8" font-size="10">420 × 594</text>
          <line x1="190" y1="154" x2="330" y2="154" stroke="#4ade80" stroke-width="1.5"/>
          <text x="225" y="206" text-anchor="middle" fill="#4ade80" font-size="15" font-weight="800">A3</text>
          <text x="225" y="220" text-anchor="middle" fill="#94a3b8" font-size="9">297×420</text>
          <line x1="260" y1="154" x2="260" y2="252" stroke="#facc15" stroke-width="1.5"/>
          <text x="295" y="185" text-anchor="middle" fill="#facc15" font-size="13" font-weight="800">A4</text>
          <text x="295" y="198" text-anchor="middle" fill="#94a3b8" font-size="8.5">210×297</text>
          <line x1="260" y1="203" x2="330" y2="203" stroke="#a78bfa" stroke-width="1.2"/>
          <text x="295" y="232" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">A5</text>

          <g transform="translate(380, 62)">
            <rect x="0" y="0" width="265" height="186" rx="8" fill="#0f1f3a" stroke="#334155"/>
            <text x="132" y="26" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">CHIỀU DƯƠNG GÓC CHUẨN (UNITS)</text>
            <circle cx="132" cy="112" r="56" fill="none" stroke="#334155" stroke-dasharray="4,4"/>
            <line x1="65" y1="112" x2="205" y2="112" stroke="#64748b" stroke-width="1"/>
            <line x1="132" y1="45" x2="132" y2="178" stroke="#64748b" stroke-width="1"/>
            <line x1="132" y1="112" x2="188" y2="112" stroke="#ef4444" stroke-width="2" marker-end="url(#arrOrange)"/>
            <path d="M 168 112 A 36 36 0 0 0 132 76" fill="none" stroke="#4ade80" stroke-width="2" marker-end="url(#arrGreen)"/>
            <text x="210" y="116" fill="#f97316" font-size="10.5" font-weight="700">0° (+X)</text>
            <text x="132" y="42" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">90° (+Y)</text>
            <text x="44" y="116" fill="#94a3b8" font-size="10">180°</text>
            <text x="172" y="84" fill="#4ade80" font-size="9.5">+CCW</text>
          </g>
        `);

      case 'cad-coords':
        return wrapSvg('So sánh 3 hệ tọa độ nhập điểm trong AutoCAD 2D', 'X,Y  |  @ΔX,ΔY  |  @D<α', `
          <line x1="70" y1="225" x2="610" y2="225" stroke="#475569" stroke-width="1.5" marker-end="url(#arrBlue)"/>
          <line x1="70" y1="225" x2="70" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#arrBlue)"/>
          <text x="618" y="229" fill="#38bdf8" font-size="11" font-weight="700">X</text>
          <text x="64" y="52" fill="#38bdf8" font-size="11" font-weight="700">Y</text>
          <circle cx="70" cy="225" r="4" fill="#ef4444"/>
          <text x="48" y="242" fill="#ef4444" font-size="10" font-weight="700">O(0,0)</text>

          <line x1="70" y1="225" x2="190" y2="165" stroke="#94a3b8" stroke-dasharray="4,4"/>
          <circle cx="190" cy="165" r="5" fill="#38bdf8"/>
          <text x="135" y="155" fill="#38bdf8" font-size="10.5" font-weight="700">A(60,30) — Tuyệt đối</text>

          <line x1="190" y1="165" x2="370" y2="165" stroke="#f97316" stroke-width="2.5" marker-end="url(#arrOrange)"/>
          <circle cx="370" cy="165" r="5" fill="#f97316"/>
          <text x="280" y="184" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">@90,0 (Tương đối ΔX=90)</text>

          <line x1="370" y1="165" x2="480" y2="85" stroke="#4ade80" stroke-width="2.5" marker-end="url(#arrGreen)"/>
          <line x1="370" y1="165" x2="460" y2="165" stroke="#64748b" stroke-dasharray="3,3"/>
          <path d="M 412 165 A 42 42 0 0 0 403 140" fill="none" stroke="#facc15" stroke-width="1.5"/>
          <text x="424" y="154" fill="#facc15" font-size="10" font-weight="700">α = 36°</text>
          <text x="495" y="92" fill="#4ade80" font-size="10.5" font-weight="700">C: @D&lt;α (Cực tương đối)</text>
          <circle cx="480" cy="85" r="5" fill="#4ade80"/>
        `);

      case 'cmd-line':
        return wrapSvg('Lệnh LINE (L) — Chuỗi đoạn thẳng độc lập, Undo (U) & Close (C)', 'Command: L ↵', `
          <polyline points="80,210 230,210 230,130 330,130 330,85 80,85" fill="none" stroke="#38bdf8" stroke-width="3"/>
          <line x1="80" y1="85" x2="80" y2="210" stroke="#f97316" stroke-width="3" stroke-dasharray="6,4"/>
          <circle cx="80" cy="210" r="5" fill="#4ade80"/><text x="58" y="228" fill="#4ade80" font-size="10">P1 (0,0)</text>
          <circle cx="230" cy="210" r="4" fill="#e2e8f0"/><text x="218" y="228" fill="#e2e8f0" font-size="10">P2</text>
          <circle cx="230" cy="130" r="4" fill="#e2e8f0"/><text x="238" y="142" fill="#e2e8f0" font-size="10">P3</text>
          <circle cx="330" cy="130" r="4" fill="#e2e8f0"/><text x="338" y="134" fill="#e2e8f0" font-size="10">P4</text>
          <circle cx="330" cy="85" r="4" fill="#e2e8f0"/><text x="338" y="88" fill="#e2e8f0" font-size="10">P5</text>
          <circle cx="80" cy="85" r="5" fill="#f97316"/><text x="48" y="78" fill="#f97316" font-size="10">P6 → C ↵</text>
          <text x="92" y="152" fill="#f97316" font-size="10.5" font-weight="700">Close (C) khép kín về P1</text>

          <rect x="420" y="72" width="225" height="150" rx="8" fill="#13233f" stroke="#334155"/>
          <text x="532" y="96" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">3 ĐẶC ĐIỂM CỦA LINE</text>
          <text x="434" y="122" fill="#cbd5e1" font-size="10.5">• Mỗi đoạn thẳng là 1 đối tượng rời</text>
          <text x="434" y="146" fill="#cbd5e1" font-size="10.5">• Có 3 điểm Grip: 2 mút + 1 giữa</text>
          <text x="434" y="170" fill="#4ade80" font-size="10.5">• Gõ U ↵ để lùi lại 1 đoạn sai</text>
          <text x="434" y="194" fill="#f97316" font-size="10.5">• Gõ C ↵ để nối khép kín về P1</text>
        `);

      case 'cmd-circle-arc':
        return wrapSvg('6 Chế độ CIRCLE (C) và Cung tròn ARC (A) ngược kim đồng hồ', 'Radius • Diameter • TTR • ARC CCW', `
          <circle cx="115" cy="155" r="58" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
          <circle cx="115" cy="155" r="3" fill="#f97316"/>
          <line x1="115" y1="155" x2="165" y2="126" stroke="#f97316" stroke-width="1.8" marker-end="url(#arrOrange)"/>
          <text x="135" y="132" fill="#f97316" font-size="10.5" font-weight="700">R</text>
          <text x="115" y="232" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Center – Radius / Diameter</text>

          <line x1="230" y1="100" x2="365" y2="100" stroke="#94a3b8" stroke-width="2"/>
          <line x1="230" y1="210" x2="365" y2="210" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="298" cy="155" r="55" fill="none" stroke="#4ade80" stroke-width="2.5"/>
          <circle cx="298" cy="100" r="4" fill="#facc15"/>
          <circle cx="298" cy="210" r="4" fill="#facc15"/>
          <text x="298" y="159" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">TTR</text>
          <text x="298" y="232" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Tiếp xúc 2 cạnh + Bán kính</text>

          <path d="M 575 190 A 75 75 0 0 0 500 115" fill="none" stroke="#f97316" stroke-width="3" marker-end="url(#arrOrange)"/>
          <line x1="500" y1="190" x2="575" y2="190" stroke="#64748b" stroke-dasharray="4,4"/>
          <line x1="500" y1="190" x2="500" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
          <circle cx="500" cy="190" r="4" fill="#38bdf8"/>
          <text x="466" y="195" fill="#38bdf8" font-size="10">Center</text>
          <text x="582" y="195" fill="#4ade80" font-size="10">Start</text>
          <text x="500" y="106" text-anchor="middle" fill="#f97316" font-size="10">End (CCW)</text>
          <text x="535" y="232" text-anchor="middle" fill="#cbd5e1" font-size="10.5">ARC (A) — Cung mở cửa 90°</text>
        `);

      case 'cmd-rect-poly':
        return wrapSvg('RECTANGLE (REC) & POLYGON (POL): Phân biệt Nội tiếp (I) vs Ngoại tiếp (C)', 'Polyline khép kín', `
          <rect x="48" y="88" width="150" height="100" rx="14" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="123" y="138" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">REC + Fillet R15</text>
          <text x="123" y="156" text-anchor="middle" fill="#94a3b8" font-size="10">@150,100</text>
          <text x="123" y="220" text-anchor="middle" fill="#38bdf8" font-size="10.5">1 đối tượng Polyline kín</text>

          <circle cx="330" cy="142" r="56" fill="none" stroke="#64748b" stroke-dasharray="4,4" stroke-width="1.5"/>
          <polygon points="386,142 358,190.5 302,190.5 274,142 302,93.5 358,93.5" fill="none" stroke="#4ade80" stroke-width="2.5"/>
          <line x1="330" y1="142" x2="386" y2="142" stroke="#f97316" stroke-width="1.8" marker-end="url(#arrOrange)"/>
          <text x="358" y="136" text-anchor="middle" fill="#f97316" font-size="10">R</text>
          <text x="330" y="222" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">Nội tiếp (I): Đỉnh chạm tròn</text>

          <circle cx="535" cy="142" r="48" fill="none" stroke="#64748b" stroke-dasharray="4,4" stroke-width="1.5"/>
          <polygon points="590.4,142 562.7,190 507.3,190 479.6,142 507.3,94 562.7,94" fill="none" stroke="#f97316" stroke-width="2.5"/>
          <line x1="535" y1="142" x2="535" y2="94" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arrBlue)"/>
          <text x="548" y="122" fill="#38bdf8" font-size="10">R=S/2</text>
          <text x="535" y="222" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">Ngoại tiếp (C): Cạnh chạm tròn</text>
        `);

      case 'cmd-pline-ellipse':
        return wrapSvg('Đa tuyến PLINE (PL), Hình Elip (EL) và Đường cong SPLINE (SPL)', 'Biên dạng liền khối', `
          <path d="M 45 170 L 125 170 A 35 35 0 0 1 195 170 L 220 170" fill="none" stroke="#38bdf8" stroke-width="3"/>
          <polygon points="220,162 246,170 220,178" fill="#38bdf8"/>
          <text x="145" y="216" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">PLINE: Thẳng + Cung + Width mũi tên</text>

          <ellipse cx="370" cy="145" rx="75" ry="42" fill="none" stroke="#f97316" stroke-width="2.5"/>
          <line x1="295" y1="145" x2="445" y2="145" stroke="#64748b" stroke-dasharray="4,3"/>
          <line x1="370" y1="103" x2="370" y2="187" stroke="#64748b" stroke-dasharray="4,3"/>
          <text x="410" y="138" fill="#4ade80" font-size="10">a (Trục lớn)</text>
          <text x="376" y="120" fill="#facc15" font-size="10">b</text>
          <text x="370" y="216" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">ELLIPSE (EL)</text>

          <path d="M 490 185 C 520 75, 580 215, 635 90" fill="none" stroke="#4ade80" stroke-width="2.5"/>
          <circle cx="490" cy="185" r="4" fill="#facc15"/>
          <circle cx="545" cy="142" r="4" fill="#facc15"/>
          <circle cx="595" cy="152" r="4" fill="#facc15"/>
          <circle cx="635" cy="90" r="4" fill="#facc15"/>
          <text x="562" y="216" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">SPLINE (NURBS Fit Points)</text>
        `);

      case 'aid-grid-snap':
        return wrapSvg('Hệ lưới hiển thị GRID (F7) và Bước nhảy SNAP (F9)', 'Drafting Settings (DS)', `
          <g stroke="#1e3a5f" stroke-width="1">
            <rect x="60" y="65" width="240" height="160" fill="#0d1b33" stroke="#38bdf8" stroke-width="1.5"/>
            <line x1="120" y1="65" x2="120" y2="225"/><line x1="180" y1="65" x2="180" y2="225"/><line x1="240" y1="65" x2="240" y2="225"/>
            <line x1="60" y1="105" x2="300" y2="105"/><line x1="60" y1="145" x2="300" y2="145"/><line x1="60" y1="185" x2="300" y2="185"/>
          </g>
          <circle cx="120" cy="145" r="5" fill="#f97316"/>
          <circle cx="180" cy="145" r="5" fill="#f97316"/>
          <circle cx="180" cy="105" r="5" fill="#4ade80"/>
          <path d="M 120 145 L 180 145 L 180 105" fill="none" stroke="#4ade80" stroke-width="2.5"/>
          <text x="180" y="244" text-anchor="middle" fill="#38bdf8" font-size="10.5">GRID = 10 mm • SNAP = 10 mm (Nhảy chẵn nút lưới)</text>

          <rect x="355" y="75" width="285" height="145" rx="8" fill="#13233f" stroke="#334155"/>
          <text x="498" y="102" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">LƯU Ý THỰC CHIẾN</text>
          <text x="372" y="128" fill="#4ade80" font-size="10.5">✓ F7 (GRID): Không bao giờ in ra giấy</text>
          <text x="372" y="152" fill="#f97316" font-size="10.5">✓ F9 (SNAP): Khóa bước nhảy tọa độ chẵn</text>
          <text x="372" y="176" fill="#facc15" font-size="10.5">⚠ Chuột bị giật cục? → Bấm F9 để tắt SNAP!</text>
          <text x="372" y="200" fill="#38bdf8" font-size="10.5">✓ Gõ DS ↵ để chỉnh khoảng cách X/Y</text>
        `);

      case 'aid-ortho-polar':
        return wrapSvg('Khóa vuông góc ORTHO (F8) vs Dóng góc thông minh POLAR (F10)', 'Loại trừ lẫn nhau (F8 ↔ F10)', `
          <g transform="translate(175, 150)">
            <line x1="-100" y1="0" x2="100" y2="0" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arrBlue)" marker-start="url(#arrBlue)"/>
            <line x1="0" y1="-75" x2="0" y2="75" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arrBlue)" marker-start="url(#arrBlue)"/>
            <rect x="0" y="-14" width="14" height="14" fill="none" stroke="#f97316" stroke-width="1.5"/>
            <text x="0" y="96" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">ORTHO (F8): Chỉ 0°, 90°, 180°, 270°</text>
          </g>
          <g transform="translate(495, 150)">
            <circle cx="0" cy="0" r="70" fill="none" stroke="#334155" stroke-dasharray="3,3"/>
            <line x1="-85" y1="0" x2="85" y2="0" stroke="#4ade80" stroke-dasharray="5,3"/>
            <line x1="0" y1="-75" x2="0" y2="75" stroke="#4ade80" stroke-dasharray="5,3"/>
            <line x1="-60" y1="-60" x2="60" y2="60" stroke="#f97316" stroke-dasharray="5,3"/>
            <line x1="-60" y1="60" x2="60" y2="-60" stroke="#f97316" stroke-width="2.5" marker-end="url(#arrOrange)"/>
            <text x="48" y="-44" fill="#f97316" font-size="10" font-weight="700">45° (Tia dóng)</text>
            <text x="0" y="96" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">POLAR (F10): Dóng 0°, 30°, 45°, 60°, 90°...</text>
          </g>
        `);

      case 'aid-osnap':
        return wrapSvg('6 Ký hiệu Truy bắt điểm đối tượng OSNAP (F3) cốt lõi', 'Chính xác tuyệt đối 0.000 mm', `
          <g font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#e2e8f0" text-anchor="middle">
            <rect x="40" y="65" width="95" height="82" rx="6" fill="#13233f" stroke="#334155"/>
            <rect x="78" y="88" width="18" height="18" fill="none" stroke="#4ade80" stroke-width="2.5"/>
            <text x="87" y="132" fill="#4ade80" font-weight="700">Endpoint □</text>

            <rect x="148" y="65" width="95" height="82" rx="6" fill="#13233f" stroke="#334155"/>
            <polygon points="195,86 184,106 206,106" fill="none" stroke="#4ade80" stroke-width="2.5"/>
            <text x="195" y="132" fill="#4ade80" font-weight="700">Midpoint △</text>

            <rect x="256" y="65" width="95" height="82" rx="6" fill="#13233f" stroke="#334155"/>
            <circle cx="303" cy="97" r="10" fill="none" stroke="#4ade80" stroke-width="2.5"/>
            <text x="303" y="132" fill="#4ade80" font-weight="700">Center ○</text>

            <rect x="364" y="65" width="95" height="82" rx="6" fill="#13233f" stroke="#334155"/>
            <polygon points="411,85 423,97 411,109 399,97" fill="none" stroke="#4ade80" stroke-width="2.5"/>
            <text x="411" y="132" fill="#4ade80" font-weight="700">Quadrant ◇</text>

            <rect x="472" y="65" width="95" height="82" rx="6" fill="#13233f" stroke="#334155"/>
            <path d="M 510 87 L 528 105 M 528 87 L 510 105" stroke="#4ade80" stroke-width="2.5"/>
            <text x="519" y="132" fill="#4ade80" font-weight="700">Intersect ×</text>

            <rect x="580" y="65" width="76" height="82" rx="6" fill="#13233f" stroke="#334155"/>
            <path d="M 608 86 L 608 108 L 630 108 M 608 98 L 618 98 L 618 108" fill="none" stroke="#4ade80" stroke-width="2.2"/>
            <text x="618" y="132" fill="#4ade80" font-weight="700">Perp ∟</text>
          </g>
          <rect x="40" y="168" width="616" height="72" rx="8" fill="#0f1f3a" stroke="#f97316"/>
          <text x="348" y="194" text-anchor="middle" fill="#f97316" font-size="11.5" font-weight="700">Mẹo chuyên gia: Shift + Chuột phải để chọn nhanh truy bắt 1 lần (TAN, M2P, PER)</text>
          <text x="348" y="218" text-anchor="middle" fill="#cbd5e1" font-size="10.5">KHÔNG bật thường trực Nearest (⧖) vì dễ hút nhầm lệch khỏi đầu mút chuẩn!</text>
        `);

      case 'practice-precision':
      case 'mech-part':
      case 'proj-mech':
        return wrapSvg('Bản vẽ kỹ thuật Tấm Bản Mã Cơ Khí chuẩn TCVN (140 × 90 mm)', 'Fillet R15 • Ø40 • 2×Ø14', `
          <rect x="120" y="75" width="280" height="160" rx="24" fill="none" stroke="#f8fafc" stroke-width="2.5"/>
          <circle cx="260" cy="155" r="36" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="170" cy="155" r="14" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="350" cy="155" r="14" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <line x1="100" y1="155" x2="420" y2="155" stroke="#ef4444" stroke-dasharray="12,4,2,4" stroke-width="1"/>
          <line x1="260" y1="60" x2="260" y2="250" stroke="#ef4444" stroke-dasharray="12,4,2,4" stroke-width="1"/>
          <line x1="170" y1="130" x2="170" y2="180" stroke="#ef4444" stroke-dasharray="8,3,2,3" stroke-width="1"/>
          <line x1="350" y1="130" x2="350" y2="180" stroke="#ef4444" stroke-dasharray="8,3,2,3" stroke-width="1"/>

          <line x1="120" y1="252" x2="400" y2="252" stroke="#4ade80" stroke-width="1.2" marker-start="url(#arrGreen)" marker-end="url(#arrGreen)"/>
          <text x="260" y="248" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">140.0</text>
          <line x1="435" y1="75" x2="435" y2="235" stroke="#4ade80" stroke-width="1.2" marker-start="url(#arrGreen)" marker-end="url(#arrGreen)"/>
          <text x="456" y="158" fill="#4ade80" font-size="10.5" font-weight="700">90.0</text>
          <text x="285" y="114" fill="#f97316" font-size="10.5" font-weight="700">Ø40 H7</text>
          <text x="366" y="138" fill="#facc15" font-size="10">2×Ø14</text>
          <text x="128" y="92" fill="#38bdf8" font-size="10">4×R15</text>

          <rect x="490" y="78" width="160" height="154" rx="6" fill="#13233f" stroke="#334155"/>
          <text x="570" y="100" text-anchor="middle" fill="#f97316" font-size="11" font-weight="700">HÌNH CẮT A–A</text>
          <rect x="510" y="125" width="120" height="32" fill="url(#hatch45)" stroke="#f8fafc" stroke-width="2"/>
          <rect x="554" y="125" width="32" height="32" fill="#0b1526" stroke="#f8fafc" stroke-width="1.8"/>
          <rect x="522" y="125" width="14" height="32" fill="#0b1526" stroke="#f8fafc" stroke-width="1.5"/>
          <rect x="604" y="125" width="14" height="32" fill="#0b1526" stroke="#f8fafc" stroke-width="1.5"/>
          <text x="570" y="182" text-anchor="middle" fill="#cbd5e1" font-size="10">Chiều dày: 16 mm</text>
          <text x="570" y="200" text-anchor="middle" fill="#4ade80" font-size="10">Vật liệu: Thép CT3</text>
          <text x="570" y="218" text-anchor="middle" fill="#94a3b8" font-size="9.5">Độ nhám lỗ: Ra 1.6</text>
        `);

      case 'cmd-move-copy':
        return wrapSvg('Nguyên lý Vector Dịch chuyển: MOVE (M) & COPY (CO)', 'Base Point → Second Point', `
          <rect x="65" y="110" width="90" height="75" fill="#1e3a5f" fill-opacity="0.4" stroke="#94a3b8" stroke-dasharray="5,4" stroke-width="2"/>
          <circle cx="65" cy="185" r="5" fill="#f97316"/>
          <text x="110" y="152" text-anchor="middle" fill="#94a3b8" font-size="10.5">Đối tượng gốc</text>
          <text x="65" y="204" text-anchor="middle" fill="#f97316" font-size="10">Base Point</text>

          <line x1="65" y1="185" x2="255" y2="185" stroke="#4ade80" stroke-width="2" marker-end="url(#arrGreen)"/>
          <text x="160" y="178" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">ΔX = 120 mm</text>

          <rect x="255" y="110" width="90" height="75" fill="#1e3a5f" fill-opacity="0.6" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="300" y="152" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Bản sao 1</text>

          <line x1="345" y1="147" x2="425" y2="147" stroke="#f97316" stroke-width="2" marker-end="url(#arrOrange)"/>
          <rect x="425" y="110" width="90" height="75" fill="#1e3a5f" fill-opacity="0.6" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="470" y="152" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Bản sao 2</text>

          <rect x="545" y="110" width="90" height="75" fill="#1e3a5f" fill-opacity="0.6" stroke="#4ade80" stroke-width="2.5"/>
          <text x="590" y="152" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">Bản sao 3</text>
          <text x="340" y="236" text-anchor="middle" fill="#cbd5e1" font-size="10.5">MOVE (M): Dời đối tượng gốc • COPY (CO): Giữ gốc + tạo nhiều bản sao • ERASE (E): Xóa</text>
        `);

      case 'cmd-rot-sca-mir':
        return wrapSvg('Biến đổi hình học: ROTATE (RO), SCALE (SC) & MIRROR (MI)', 'Giữ đồng dạng và đối xứng tuyệt đối', `
          <g transform="translate(110, 150)">
            <rect x="-35" y="-22" width="70" height="44" fill="none" stroke="#64748b" stroke-dasharray="4,3"/>
            <rect x="-35" y="-22" width="70" height="44" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2" transform="rotate(-35)"/>
            <circle cx="0" cy="0" r="4" fill="#f97316"/>
            <text x="0" y="68" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">ROTATE +35° (CCW)</text>
          </g>
          <g transform="translate(335, 150)">
            <rect x="-50" y="-45" width="50" height="35" fill="none" stroke="#64748b" stroke-dasharray="4,3"/>
            <rect x="-50" y="-45" width="100" height="70" fill="#4ade80" fill-opacity="0.2" stroke="#4ade80" stroke-width="2"/>
            <circle cx="-50" cy="-45" r="4" fill="#f97316"/>
            <text x="0" y="68" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">SCALE (Factor = 2.0)</text>
          </g>
          <g transform="translate(555, 150)">
            <line x1="0" y1="-65" x2="0" y2="55" stroke="#ef4444" stroke-dasharray="8,3,2,3" stroke-width="1.5"/>
            <polygon points="-68,35 -18,35 -18,-35 -48,-35" fill="#f97316" fill-opacity="0.25" stroke="#f97316" stroke-width="2"/>
            <polygon points="68,35 18,35 18,-35 48,-35" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2"/>
            <text x="0" y="68" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">MIRROR qua trục gương</text>
          </g>
        `);

      case 'cmd-trim-offset':
        return wrapSvg('Bộ ba dựng tường & biên dạng: OFFSET (O), TRIM (TR), EXTEND (EX)', 'Nhấn giữ Shift đổi nhanh TRIM ↔ EXTEND', `
          <rect x="50" y="85" width="150" height="105" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
          <rect x="68" y="103" width="114" height="69" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="5,3"/>
          <text x="125" y="142" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">OFFSET d = 220</text>
          <text x="125" y="218" text-anchor="middle" fill="#38bdf8" font-size="10.5">Tạo song song cả 4 cạnh</text>

          <line x1="265" y1="138" x2="415" y2="138" stroke="#38bdf8" stroke-width="2.5"/>
          <line x1="340" y1="80" x2="340" y2="138" stroke="#4ade80" stroke-width="2.5"/>
          <line x1="340" y1="138" x2="340" y2="195" stroke="#ef4444" stroke-dasharray="4,4" stroke-width="2"/>
          <text x="352" y="176" fill="#ef4444" font-size="10">Đoạn thừa bị TRIM</text>
          <text x="340" y="218" text-anchor="middle" fill="#4ade80" font-size="10.5">TRIM (TR) cắt gọn tại giao</text>

          <line x1="595" y1="80" x2="595" y2="195" stroke="#f97316" stroke-width="2.5"/>
          <line x1="470" y1="138" x2="540" y2="138" stroke="#38bdf8" stroke-width="2.5"/>
          <line x1="540" y1="138" x2="595" y2="138" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="5,3" marker-end="url(#arrGreen)"/>
          <text x="535" y="218" text-anchor="middle" fill="#f97316" font-size="10.5">EXTEND (EX) kéo chạm biên</text>
        `);

      case 'cmd-fillet-array':
        return wrapSvg('FILLET (F), CHAMFER (CHA) và Mảng tròn Polar ARRAY (AR)', 'Giảm tập trung ứng suất & Nhân bản', `
          <path d="M 55 190 L 55 110 Q 55 85 80 85 L 160 85" fill="none" stroke="#38bdf8" stroke-width="3"/>
          <path d="M 55 110 L 55 85 L 80 85" fill="none" stroke="#64748b" stroke-dasharray="3,3"/>
          <text x="115" y="135" fill="#38bdf8" font-size="11" font-weight="700">FILLET R25</text>
          <text x="110" y="218" text-anchor="middle" fill="#cbd5e1" font-size="10">Bo tròn góc mượt</text>

          <path d="M 245 190 L 245 115 L 275 85 L 360 85" fill="none" stroke="#f97316" stroke-width="3"/>
          <path d="M 245 115 L 245 85 L 275 85" fill="none" stroke="#64748b" stroke-dasharray="3,3"/>
          <text x="295" y="135" fill="#f97316" font-size="11" font-weight="700">CHAMFER 30×30</text>
          <text x="300" y="218" text-anchor="middle" fill="#cbd5e1" font-size="10">Vát mép 45° chuẩn</text>

          <g transform="translate(530, 140)">
            <circle cx="0" cy="0" r="56" fill="none" stroke="#475569" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="38" fill="none" stroke="#ef4444" stroke-dasharray="6,3,2,3" stroke-width="1"/>
            <circle cx="38" cy="0" r="7" fill="none" stroke="#4ade80" stroke-width="2"/>
            <circle cx="19" cy="32.9" r="7" fill="none" stroke="#4ade80" stroke-width="2"/>
            <circle cx="-19" cy="32.9" r="7" fill="none" stroke="#4ade80" stroke-width="2"/>
            <circle cx="-38" cy="0" r="7" fill="none" stroke="#4ade80" stroke-width="2"/>
            <circle cx="-19" cy="-32.9" r="7" fill="none" stroke="#4ade80" stroke-width="2"/>
            <circle cx="19" cy="-32.9" r="7" fill="none" stroke="#4ade80" stroke-width="2"/>
            <text x="0" y="78" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">Polar ARRAY (6 lỗ • 60°)</text>
          </g>
        `);

      case 'mgmt-layer':
        return wrapSvg('Tổ chức phân lớp LAYER (LA) — Chồng lớp trong suốt độc lập', 'On/Off • Freeze • Lock • No Plot', `
          <g transform="translate(70, 62)">
            <polygon points="0,35 170,10 250,45 80,70" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1.8"/>
            <text x="265" y="46" fill="#fca5a5" font-size="10.5" font-weight="700">Layer 4: Dien_Nuoc (Cyan/Đỏ)</text>

            <polygon points="0,78 170,53 250,88 80,113" fill="#4ade80" fill-opacity="0.2" stroke="#4ade80" stroke-width="1.8"/>
            <text x="265" y="90" fill="#86efac" font-size="10.5" font-weight="700">Layer 3: Kich_Thuoc (Xanh lá • 0.15 mm)</text>

            <polygon points="0,121 170,96 250,131 80,156" fill="#a78bfa" fill-opacity="0.2" stroke="#a78bfa" stroke-width="1.8"/>
            <text x="265" y="134" fill="#c4b5fd" font-size="10.5" font-weight="700">Layer 2: Noi_That (Tím • Nét mảnh 0.13)</text>

            <polygon points="0,164 170,139 250,174 80,199" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2.2"/>
            <text x="265" y="178" fill="#7dd3fc" font-size="10.5" font-weight="700">Layer 1: Net_Dam / Tuong (Trắng • 0.50 mm)</text>
          </g>
        `);

      case 'mgmt-linetypes':
        return wrapSvg('Tiêu chuẩn 5 loại nét vẽ kỹ thuật (TCVN 8-24 / ISO 128)', 'Linetype • LTSCALE (LTS) • LWT', `
          <g font-family="Be Vietnam Pro, sans-serif" font-size="11">
            <text x="40" y="84" fill="#f8fafc" font-weight="700">1. Nét liền đậm (0.50 mm)</text>
            <line x1="250" y1="80" x2="500" y2="80" stroke="#f8fafc" stroke-width="3.5"/>
            <text x="515" y="84" fill="#94a3b8" font-size="10">Đường bao thấy</text>

            <text x="40" y="120" fill="#38bdf8" font-weight="700">2. Nét liền mảnh (0.18 mm)</text>
            <line x1="250" y1="116" x2="500" y2="116" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="515" y="120" fill="#94a3b8" font-size="10">Kích thước, Hatch</text>

            <text x="40" y="156" fill="#facc15" font-weight="700">3. Nét đứt HIDDEN (0.25 mm)</text>
            <line x1="250" y1="152" x2="500" y2="152" stroke="#facc15" stroke-width="1.8" stroke-dasharray="10,5"/>
            <text x="515" y="156" fill="#94a3b8" font-size="10">Cạnh khuất, lỗ khuất</text>

            <text x="40" y="192" fill="#ef4444" font-weight="700">4. Nét chấm gạch CENTER</text>
            <line x1="250" y1="188" x2="500" y2="188" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="16,4,2,4"/>
            <text x="515" y="192" fill="#94a3b8" font-size="10">Trục tâm, đối xứng</text>

            <text x="40" y="228" fill="#4ade80" font-weight="700">5. Nét lượn sóng SPLINE</text>
            <path d="M 250 224 Q 275 214 300 224 T 350 224 T 400 224 T 450 224 T 500 224" fill="none" stroke="#4ade80" stroke-width="1.3"/>
            <text x="515" y="228" fill="#94a3b8" font-size="10">Giới hạn cắt cục bộ</text>
          </g>
        `);

      case 'annot-dim-linear':
      case 'annot-dim-rad-dia':
      case 'annot-dimstyle':
        return wrapSvg('Cấu tạo đường kích thước chuẩn TCVN & Quy ước R / Ø / Góc', 'DLI • DAL • DAN • DRA • DDI', `
          <rect x="70" y="110" width="180" height="90" fill="none" stroke="#f8fafc" stroke-width="2.5"/>
          <line x1="70" y1="106" x2="70" y2="68" stroke="#4ade80" stroke-width="1"/>
          <line x1="250" y1="106" x2="250" y2="68" stroke="#4ade80" stroke-width="1"/>
          <line x1="70" y1="78" x2="250" y2="78" stroke="#4ade80" stroke-width="1.3" marker-start="url(#arrGreen)" marker-end="url(#arrGreen)"/>
          <text x="160" y="72" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">180 (DLI ngang)</text>
          <text x="160" y="224" text-anchor="middle" fill="#94a3b8" font-size="10">Offset hở chân đường gióng 1.5 mm</text>

          <circle cx="380" cy="155" r="46" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
          <line x1="342" y1="178" x2="418" y2="132" stroke="#f97316" stroke-width="1.5" marker-start="url(#arrOrange)" marker-end="url(#arrOrange)"/>
          <text x="425" y="128" fill="#f97316" font-size="11" font-weight="700">Ø92 (DDI)</text>
          <text x="380" y="224" text-anchor="middle" fill="#cbd5e1" font-size="10">Đường tròn 360° → Ghi Ø</text>

          <path d="M 520 200 L 520 130 A 55 55 0 0 1 575 75 L 625 75" fill="none" stroke="#f8fafc" stroke-width="2.5"/>
          <line x1="575" y1="130" x2="536" y2="91" stroke="#facc15" stroke-width="1.5" marker-end="url(#arrOrange)"/>
          <text x="580" y="138" fill="#facc15" font-size="11" font-weight="700">R55 (DRA)</text>
          <text x="572" y="224" text-anchor="middle" fill="#cbd5e1" font-size="10">Cung ≤ 180° → Ghi R</text>
        `);

      case 'sec-hatch':
      case 'sec-views':
      case 'sec-practice':
        return wrapSvg('Biểu diễn Hình cắt & Tô vật liệu HATCH chuẩn TCVN', 'ANSI31 • ANSI37 • Phân biệt 2 chi tiết ghép', `
          <rect x="45" y="80" width="120" height="110" fill="url(#hatch45)" stroke="#f8fafc" stroke-width="2"/>
          <rect x="85" y="80" width="40" height="110" fill="#0b1526" stroke="#f8fafc" stroke-width="2"/>
          <line x1="105" y1="68" x2="105" y2="205" stroke="#ef4444" stroke-dasharray="10,3,2,3"/>
          <text x="105" y="224" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">ANSI31 (Kim loại • Lỗ để trắng!)</text>

          <rect x="225" y="80" width="170" height="55" fill="url(#hatch45)" stroke="#f8fafc" stroke-width="2"/>
          <rect x="225" y="135" width="170" height="55" fill="url(#hatch135)" stroke="#f8fafc" stroke-width="2"/>
          <rect x="296" y="70" width="28" height="130" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
          <text x="310" y="140" text-anchor="middle" fill="#facc15" font-size="9.5" font-weight="700">Trục</text>
          <text x="310" y="224" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">2 tấm ghép: Gạch 45° &amp; 135° • Trục đặc trắng</text>

          <rect x="465" y="80" width="160" height="110" fill="url(#hatchCross)" stroke="#a78bfa" stroke-width="2"/>
          <text x="545" y="224" text-anchor="middle" fill="#a78bfa" font-size="10.5" font-weight="700">ANSI37 (Phi kim / Nhựa / Đồng)</text>
        `);

      case 'mech-standards':
      case 'mech-orthographic':
        return wrapSvg('Phương pháp Chiếu góc thứ nhất (TCVN / ISO-E) & Đường phân giác 45°', 'Đứng – Bằng – Cạnh', `
          <rect x="75" y="65" width="150" height="75" fill="#13233f" stroke="#f8fafc" stroke-width="2.2"/>
          <path d="M 75 95 L 165 95 L 165 65" fill="none" stroke="#f8fafc" stroke-width="2.2"/>
          <line x1="115" y1="95" x2="115" y2="140" stroke="#facc15" stroke-dasharray="5,3" stroke-width="1.5"/>
          <text x="150" y="128" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">HÌNH CHIẾU ĐỨNG</text>

          <rect x="75" y="165" width="150" height="70" fill="#13233f" stroke="#f8fafc" stroke-width="2.2"/>
          <line x1="165" y1="165" x2="165" y2="235" stroke="#f8fafc" stroke-width="2"/>
          <circle cx="115" cy="200" r="14" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="150" y="250" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">HÌNH CHIẾU BẰNG (Dưới Đứng)</text>

          <rect x="275" y="65" width="70" height="75" fill="#13233f" stroke="#f8fafc" stroke-width="2.2"/>
          <line x1="275" y1="95" x2="345" y2="95" stroke="#f8fafc" stroke-width="2"/>
          <text x="310" y="58" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">HÌNH CHIẾU CẠNH</text>

          <line x1="225" y1="165" x2="345" y2="165" stroke="#64748b" stroke-dasharray="3,3"/>
          <line x1="225" y1="235" x2="275" y2="235" stroke="#64748b" stroke-dasharray="3,3"/>
          <line x1="250" y1="250" x2="365" y2="135" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6,3"/>
          <text x="348" y="218" fill="#ef4444" font-size="10.5" font-weight="700">Đường phân giác 45°</text>

          <rect x="435" y="75" width="215" height="150" rx="8" fill="#0f1f3a" stroke="#38bdf8"/>
          <text x="542" y="102" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">KÝ HIỆU CHIẾU GÓC THỨ 1</text>
          <polygon points="465,138 520,126 520,174 465,162" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="585" cy="150" r="24" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="585" cy="150" r="12" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <line x1="452" y1="150" x2="622" y2="150" stroke="#ef4444" stroke-dasharray="8,3,2,3"/>
          <line x1="585" y1="118" x2="585" y2="182" stroke="#ef4444" stroke-dasharray="8,3,2,3"/>
          <text x="542" y="206" text-anchor="middle" fill="#94a3b8" font-size="10">TCVN / ISO-E (Việt Nam &amp; Châu Âu)</text>
        `);

      case 'arch-overview':
      case 'arch-floorplan':
      case 'proj-house':
        return wrapSvg('Mặt bằng Kiến trúc nhà ở 6×10 m — Tường 220/110, Cửa mở 90° & Lưới trục', 'Tỷ lệ vẽ Model 1:1 (mm)', `
          <g stroke="#ef4444" stroke-dasharray="8,3,2,3" stroke-width="0.9">
            <line x1="110" y1="55" x2="110" y2="245"/><line x1="310" y1="55" x2="310" y2="245"/><line x1="470" y1="55" x2="470" y2="245"/>
            <line x1="75" y1="75" x2="510" y2="75"/><line x1="75" y1="225" x2="510" y2="225"/>
          </g>
          <circle cx="110" cy="54" r="9" fill="#0f1f3a" stroke="#ef4444"/><text x="110" y="58" text-anchor="middle" fill="#fca5a5" font-size="9">1</text>
          <circle cx="310" cy="54" r="9" fill="#0f1f3a" stroke="#ef4444"/><text x="310" y="58" text-anchor="middle" fill="#fca5a5" font-size="9">2</text>
          <circle cx="470" cy="54" r="9" fill="#0f1f3a" stroke="#ef4444"/><text x="470" y="58" text-anchor="middle" fill="#fca5a5" font-size="9">3</text>
          <circle cx="65" cy="75" r="9" fill="#0f1f3a" stroke="#ef4444"/><text x="65" y="79" text-anchor="middle" fill="#fca5a5" font-size="9">B</text>
          <circle cx="65" cy="225" r="9" fill="#0f1f3a" stroke="#ef4444"/><text x="65" y="229" text-anchor="middle" fill="#fca5a5" font-size="9">A</text>

          <rect x="110" y="75" width="360" height="150" fill="none" stroke="#f8fafc" stroke-width="6"/>
          <line x1="310" y1="75" x2="310" y2="180" stroke="#f8fafc" stroke-width="3.5"/>
          <line x1="310" y1="150" x2="470" y2="150" stroke="#f8fafc" stroke-width="3.5"/>

          <rect x="130" y="95" width="85" height="36" fill="#a78bfa" fill-opacity="0.2" stroke="#a78bfa"/>
          <text x="210" y="160" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">PHÒNG KHÁCH + BẾP</text>
          <text x="210" y="176" text-anchor="middle" fill="#94a3b8" font-size="9.5">28 m² • ±0.000</text>
          <text x="390" y="116" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">PHÒNG NGỦ 1</text>
          <text x="390" y="192" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">WC (-0.030)</text>

          <path d="M 310 180 A 38 38 0 0 1 348 218" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="310" y1="218" x2="310" y2="180" stroke="#38bdf8" stroke-width="2"/>

          <rect x="520" y="78" width="136" height="145" rx="6" fill="#13233f" stroke="#334155"/>
          <text x="588" y="100" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">THÔNG SỐ CHUẨN</text>
          <text x="530" y="122" fill="#cbd5e1" font-size="9.5">• Tường bao: 220 mm</text>
          <text x="530" y="142" fill="#cbd5e1" font-size="9.5">• Tường ngăn: 110 mm</text>
          <text x="530" y="162" fill="#38bdf8" font-size="9.5">• Cửa ngủ: 850 mm</text>
          <text x="530" y="182" fill="#f97316" font-size="9.5">• Cửa WC: 750 mm</text>
          <text x="530" y="202" fill="#4ade80" font-size="9.5">• Cột BT: 220×220</text>
        `);

      case 'mep-elec-symbols':
      case 'mep-elec-plan':
      case 'blk-tech-lib':
        return wrapSvg('Hệ thống Ký hiệu Điện Dân Dụng chuẩn IEC 60617 / TCVN', 'Chiếu sáng • Ổ cắm • Tủ điện DB', `
          <g font-family="Be Vietnam Pro, sans-serif" font-size="10.5" text-anchor="middle">
            <rect x="45" y="75" width="125" height="90" rx="6" fill="#13233f" stroke="#334155"/>
            <circle cx="107" cy="112" r="18" fill="none" stroke="#facc15" stroke-width="2.2"/>
            <path d="M 94 99 L 120 125 M 120 99 L 94 125" stroke="#facc15" stroke-width="2"/>
            <text x="107" y="152" fill="#facc15" font-weight="700">Bóng đèn (Đ1)</text>

            <rect x="195" y="75" width="125" height="90" rx="6" fill="#13233f" stroke="#334155"/>
            <circle cx="246" cy="122" r="6" fill="none" stroke="#38bdf8" stroke-width="2"/>
            <path d="M 250 117 L 270 92 L 280 98" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
            <text x="257" y="152" fill="#38bdf8" font-weight="700">Công tắc đơn (+1.2m)</text>

            <rect x="345" y="75" width="125" height="90" rx="6" fill="#13233f" stroke="#334155"/>
            <path d="M 388 122 A 18 18 0 0 1 424 122" fill="none" stroke="#f97316" stroke-width="2.2"/>
            <line x1="380" y1="122" x2="432" y2="122" stroke="#f97316" stroke-width="2"/>
            <line x1="406" y1="104" x2="406" y2="90" stroke="#f97316" stroke-width="2"/>
            <text x="407" y="152" fill="#f97316" font-weight="700">Ổ cắm (+0.35m)</text>

            <rect x="495" y="75" width="140" height="90" rx="6" fill="#13233f" stroke="#334155"/>
            <rect x="537" y="96" width="56" height="28" fill="none" stroke="#4ade80" stroke-width="2"/>
            <polygon points="537,96 593,96 537,124" fill="#4ade80"/>
            <text x="565" y="152" fill="#4ade80" font-weight="700">Tủ điện DB (+1.5m)</text>
          </g>
          <path d="M 107 190 Q 250 235 407 195 T 565 195" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6,3"/>
          <text x="340" y="242" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Dây dẫn vẽ cong ARC/SPLINE tách biệt nét tường • Chiếu sáng 2×1.5 mm² • Ổ cắm 2×2.5 mm²</text>
        `);

      case 'mep-plumbing':
        return wrapSvg('Hệ thống Cấp – Thoát nước chuẩn MEP (Độ dốc i = 1–2% & Chữ Y 45°)', 'CW (Xanh) • HW (Đỏ) • Thoát Ø110/Ø60', `
          <rect x="45" y="70" width="590" height="165" rx="8" fill="#0f1f3a" stroke="#334155"/>
          <line x1="80" y1="108" x2="440" y2="108" stroke="#38bdf8" stroke-width="3"/>
          <polygon points="210,100 226,108 210,116 242,100 242,116 226,108" fill="#38bdf8"/>
          <text x="455" y="112" fill="#38bdf8" font-size="10.5" font-weight="700">Cấp nước lạnh CW (PPR Ø25)</text>

          <line x1="80" y1="145" x2="440" y2="145" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="12,4,2,4,2,4"/>
          <text x="455" y="149" fill="#fca5a5" font-size="10.5" font-weight="700">Cấp nước nóng HW (PPR Ø20)</text>

          <line x1="80" y1="196" x2="440" y2="196" stroke="#f97316" stroke-width="4" marker-end="url(#arrOrange)"/>
          <line x1="200" y1="164" x2="232" y2="196" stroke="#4ade80" stroke-width="3"/>
          <text x="242" y="176" fill="#4ade80" font-size="10" font-weight="700">Chữ Y 45° (Chống tắc!)</text>
          <text x="455" y="200" fill="#f97316" font-size="10.5" font-weight="700">Thoát xí uPVC Ø110 (i = 2%)</text>
        `);

      case 'cad3d-ucs':
      case 'cad3d-primitives':
      case 'cad3d-extrude':
      case 'cad3d-rev-sweep-loft':
        return wrapSvg('Không gian 3D Oxyz (RGB), Khối cơ bản & EXTRUDE / REVOLVE / LOFT', '3D Solid Modeling', `
          <g transform="translate(115, 195)">
            <line x1="0" y1="0" x2="80" y2="28" stroke="#ef4444" stroke-width="2.5" marker-end="url(#arrOrange)"/>
            <line x1="0" y1="0" x2="72" y2="-36" stroke="#4ade80" stroke-width="2.5" marker-end="url(#arrGreen)"/>
            <line x1="0" y1="0" x2="0" y2="-95" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arrBlue)"/>
            <text x="86" y="34" fill="#ef4444" font-size="11" font-weight="700">+X</text>
            <text x="76" y="-36" fill="#4ade80" font-size="11" font-weight="700">+Y</text>
            <text x="-6" y="-102" fill="#38bdf8" font-size="11" font-weight="700">+Z</text>
            <text x="15" y="48" text-anchor="middle" fill="#cbd5e1" font-size="10">Hệ trục WCS / UCS</text>
          </g>

          <g transform="translate(275, 150)">
            <polygon points="0,-45 55,-20 0,5 -55,-20" fill="#38bdf8" fill-opacity="0.4" stroke="#7dd3fc" stroke-width="1.8"/>
            <polygon points="-55,-20 0,5 0,55 -55,30" fill="#2563eb" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="1.8"/>
            <polygon points="55,-20 0,5 0,55 55,30" fill="#1d4ed8" fill-opacity="0.6" stroke="#7dd3fc" stroke-width="1.8"/>
            <text x="0" y="82" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">BOX / EXTRUDE</text>
          </g>

          <g transform="translate(430, 150)">
            <ellipse cx="0" cy="-35" rx="38" ry="15" fill="#f97316" fill-opacity="0.4" stroke="#fdba74" stroke-width="1.8"/>
            <path d="M -38 -35 L -38 38 A 38 15 0 0 0 38 38 L 38 -35" fill="#ea580c" fill-opacity="0.35" stroke="#fdba74" stroke-width="1.8"/>
            <line x1="0" y1="-55" x2="0" y2="58" stroke="#ef4444" stroke-dasharray="5,3"/>
            <text x="0" y="82" text-anchor="middle" fill="#f97316" font-size="10.5" font-weight="700">CYLINDER / REVOLVE</text>
          </g>

          <g transform="translate(575, 150)">
            <circle cx="0" cy="0" r="44" fill="#4ade80" fill-opacity="0.25" stroke="#86efac" stroke-width="1.8"/>
            <ellipse cx="0" cy="0" rx="44" ry="16" fill="none" stroke="#86efac" stroke-dasharray="4,3"/>
            <ellipse cx="0" cy="0" rx="16" ry="44" fill="none" stroke="#86efac" stroke-dasharray="4,3"/>
            <text x="0" y="82" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="700">SPHERE / CONE</text>
          </g>
        `);

      case 'cad3d-boolean':
      case 'cad3d-modify':
        return wrapSvg('Phép toán Boolean 3D Solid: UNION (A∪B), SUBTRACT (A\\B), INTERSECT (A∩B)', 'CSG Constructive Solid Geometry', `
          <g transform="translate(120, 148)">
            <rect x="-56" y="-36" width="76" height="68" rx="4" fill="#38bdf8" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="2"/>
            <circle cx="28" cy="-4" r="34" fill="#38bdf8" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="2"/>
            <text x="0" y="64" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">UNION (UNI): A ∪ B</text>
            <text x="0" y="80" text-anchor="middle" fill="#94a3b8" font-size="9.5">Gộp thành 1 khối đặc</text>
          </g>
          <g transform="translate(340, 148)">
            <rect x="-56" y="-36" width="84" height="68" rx="4" fill="#f97316" fill-opacity="0.45" stroke="#fdba74" stroke-width="2"/>
            <circle cx="22" cy="-4" r="30" fill="#0b1526" stroke="#ef4444" stroke-dasharray="4,3" stroke-width="1.8"/>
            <text x="0" y="64" text-anchor="middle" fill="#f97316" font-size="11" font-weight="700">SUBTRACT (SU): A \ B</text>
            <text x="0" y="80" text-anchor="middle" fill="#94a3b8" font-size="9.5">Khoét lỗ / cắt rãnh</text>
          </g>
          <g transform="translate(555, 148)">
            <rect x="-56" y="-36" width="76" height="68" rx="4" fill="none" stroke="#64748b" stroke-dasharray="4,3"/>
            <circle cx="24" cy="-4" r="34" fill="none" stroke="#64748b" stroke-dasharray="4,3"/>
            <path d="M 20 -36 L 20 30 A 34 34 0 0 1 -10 -4 A 34 34 0 0 1 20 -36 Z" fill="#4ade80" fill-opacity="0.6" stroke="#4ade80" stroke-width="2"/>
            <text x="0" y="64" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">INTERSECT (IN): A ∩ B</text>
            <text x="0" y="80" text-anchor="middle" fill="#94a3b8" font-size="9.5">Giữ phần thể tích chung</text>
          </g>
        `);

      case 'cad3d-orbit-viewcube':
      case 'cad3d-materials':
      case 'proj-3d-furniture':
        return wrapSvg('Điều hướng ViewCube 3D, Visual Styles & Mô hình Nội thất 3D', 'ORBIT • Conceptual • X-Ray • Realistic', `
          <g transform="translate(155, 152)">
            <polygon points="0,-60 72,-28 0,4 -72,-28" fill="#d97706" fill-opacity="0.7" stroke="#fde68a" stroke-width="1.8"/>
            <polygon points="-72,-28 0,4 0,16 -72,-16" fill="#92400e" stroke="#fde68a" stroke-width="1.5"/>
            <polygon points="72,-28 0,4 0,16 72,-16" fill="#b45309" stroke="#fde68a" stroke-width="1.5"/>
            <line x1="-62" y1="-12" x2="-62" y2="62" stroke="#94a3b8" stroke-width="5"/>
            <line x1="0" y1="16" x2="0" y2="85" stroke="#94a3b8" stroke-width="5"/>
            <line x1="62" y1="-12" x2="62" y2="62" stroke="#94a3b8" stroke-width="5"/>
            <text x="0" y="102" text-anchor="middle" fill="#facc15" font-size="10.5" font-weight="700">Bàn làm việc 3D (1200×600×750)</text>
          </g>
          <g transform="translate(410, 145)">
            <circle cx="0" cy="0" r="64" fill="none" stroke="#38bdf8" stroke-dasharray="4,4"/>
            <polygon points="0,-36 32,-18 0,0 -32,-18" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
            <polygon points="-32,-18 0,0 0,36 -32,18" fill="#0f294a" stroke="#38bdf8" stroke-width="2"/>
            <polygon points="32,-18 0,0 0,36 32,18" fill="#172554" stroke="#38bdf8" stroke-width="2"/>
            <text x="0" y="-14" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="700">TOP</text>
            <text x="-16" y="14" text-anchor="middle" fill="#cbd5e1" font-size="8">FRONT</text>
            <text x="16" y="14" text-anchor="middle" fill="#cbd5e1" font-size="8">RIGHT</text>
            <text x="0" y="88" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">ViewCube (26 hướng nhìn)</text>
          </g>
          <rect x="520" y="75" width="132" height="145" rx="6" fill="#13233f" stroke="#334155"/>
          <text x="586" y="98" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">VISUAL STYLES</text>
          <text x="532" y="122" fill="#38bdf8" font-size="10">• 2D Wireframe</text>
          <text x="532" y="146" fill="#4ade80" font-size="10">• Conceptual</text>
          <text x="532" y="170" fill="#a78bfa" font-size="10">• X-Ray (Xuyên)</text>
          <text x="532" y="194" fill="#f97316" font-size="10">• Realistic (Vật liệu)</text>
        `);

      case 'plot-spaces':
      case 'plot-viewport':
      case 'plot-titleblock':
      case 'plot-export':
        return wrapSvg('Trình bày Layout (Paper Space), Viewport tỷ lệ & Khung tên TCVN', 'Model 1:1 → Layout A3 (420×297) → PDF / DXF', `
          <rect x="38" y="68" width="180" height="160" rx="6" fill="#0f1f3a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="128" y="88" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">MODEL SPACE (1:1)</text>
          <rect x="65" y="105" width="126" height="82" fill="none" stroke="#f8fafc" stroke-width="2"/>
          <circle cx="128" cy="146" r="24" fill="none" stroke="#f97316" stroke-width="2"/>
          <text x="128" y="212" text-anchor="middle" fill="#94a3b8" font-size="9.5">Luôn vẽ kích thước thật mm</text>

          <line x1="226" y1="148" x2="274" y2="148" stroke="#4ade80" stroke-width="2.5" marker-end="url(#arrGreen)"/>
          <text x="250" y="138" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="700">MVIEW</text>

          <rect x="282" y="64" width="360" height="172" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
          <rect x="304" y="72" width="330" height="156" fill="none" stroke="#0f172a" stroke-width="2"/>
          <rect x="314" y="82" width="190" height="136" fill="#eff6ff" stroke="#3b82f6" stroke-dasharray="4,3"/>
          <text x="409" y="100" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">Viewport 1 (Tỷ lệ 1:50 • Locked)</text>
          <rect x="352" y="114" width="114" height="72" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="409" cy="150" r="20" fill="none" stroke="#ea580c" stroke-width="1.6"/>

          <circle cx="570" cy="122" r="36" fill="#fff7ed" stroke="#ea580c" stroke-dasharray="4,3"/>
          <text x="570" y="126" text-anchor="middle" fill="#c2410c" font-size="9" font-weight="700">Trích 1:10</text>

          <rect x="514" y="182" width="120" height="46" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="514" y1="198" x2="634" y2="198" stroke="#0f172a"/>
          <line x1="514" y1="213" x2="634" y2="213" stroke="#0f172a"/>
          <text x="574" y="194" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">KHUNG TÊN TCVN</text>
          <text x="574" y="209" text-anchor="middle" fill="#334155" font-size="8">Tỷ lệ: 1:50 | Khổ A3</text>
          <text x="574" y="224" text-anchor="middle" fill="#334155" font-size="8">Học Viện CodeHub</text>
        `);

      default:
        // Tailored schematic fallback for remaining specific lesson diagrams (mgmt-properties, mgmt-template, annot-text, sec-symbols, blk-*, mech-assembly, arch-elev-sec, arch-furniture, mep-integrated, proj-capstone)
        const metaMap = {
          'mgmt-properties': ['Thuộc tính đối tượng (Ctrl+1) & MATCHPROP (MA)', 'ByLayer • QSELECT • PURGE • OVERKILL', 'Quét thuộc tính nguồn (MA) → Đồng bộ Layer, Màu, Kiểu nét, Style'],
          'mgmt-template': ['Cấu trúc Bản vẽ mẫu chuẩn .DWT / .JSON', '6 thành phần cốt lõi chuẩn TCVN', 'Units (mm) → Layers → Linetypes → Text/Dim Styles → Layout & Khung tên'],
          'annot-text': ['Văn bản TEXT (DT), MTEXT (T) & Mã kỹ thuật', '%%C → Ø | %%D → ° | %%P → ±', 'Chiều cao chữ Model = Cỡ chữ trên giấy (2.5 mm) × Mẫu số tỷ lệ in'],
          'sec-symbols': ['Ký hiệu Kỹ thuật Cơ khí & Kiến trúc chuẩn ISO/TCVN', 'Độ nhám Ra • Dung sai GD&T (TOL) • Cốt ±0.000', 'Ra 1.6 (Bóng mịn) | Ø30 H7/g6 | ⊥ 0.02 A | Cốt sàn ±0.000 / +3.600'],
          'blk-create': ['Đóng gói đối tượng thông minh BLOCK (B)', 'Layer 0 • Base Point • Block Editor (BE)', 'Sửa 1 định nghĩa gốc → Cập nhật đồng loạt 100 bản sao + Đếm bằng BCOUNT'],
          'blk-library': ['Xuất thư viện WBLOCK (W) & Liên kết XREF (XR)', 'INSERT (I) • Tool Palettes (Ctrl+3) • DesignCenter', 'BLOCK (nội bộ) | WBLOCK (tệp thư viện dùng chung) | XREF (nền tham chiếu động)'],
          'blk-dynamic': ['Attribute Block (ATT) & Dynamic Block thông minh', 'Flip • Stretch • Rotate • Visibility', '1 Dynamic Block cửa đa kích thước thay thế 16 Block tĩnh + Xuất thống kê Excel'],
          'mech-assembly': ['Bản vẽ Lắp Cơ Khí (Assembly Drawing)', '4 nhóm kích thước • Đánh số Balloon • Bảng kê BOM', 'Kích thước khuôn khổ + lắp ghép + lắp đặt + đặc tính | Bảng kê đặt trên khung tên'],
          'arch-elev-sec': ['Mặt đứng & Mặt cắt Kiến trúc công trình', 'Gióng XLINE • Công thức cầu thang 2h+b = 600–630', 'Phân cấp nét gần đậm – xa mảnh | Sàn BTCT 120 mm | Bậc thang h=170, b=260 mm'],
          'arch-furniture': ['Bố trí Nội thất chuẩn Nhân trắc học (mm)', 'Bàn 1200×600 • Tủ sâu 600 • Lối đi ≥ 600', 'Giường đôi 1600×2000 | Bếp sâu 600 (Tam giác công năng) | Không vướng cánh cửa'],
          'mep-integrated': ['Phối hợp Tổng hợp Đa bộ môn (Clash Detection)', 'Kiến trúc + Nội thất + Điện + Nước chung gốc 1–A', 'Khóa mờ nền kiến trúc • Tránh xung đột tủ/ổ cắm, đèn/quạt trần, ống/cột BTCT'],
          'proj-capstone': ['Dự án Cuối khóa & Chuẩn đầu ra AutoCAD CodeHub', '15 Chương • 60 Bài • 2D + 3D + Xuất PDF/DXF', 'Bộ hồ sơ hoàn thiện: File Dự án (.JSON) + CNC (.DXF) + Vector (.SVG) + In (.PDF)']
        };
        const m = metaMap[id] || ['Sơ đồ kỹ thuật AutoCAD chuẩn ISO/TCVN', 'Học Viện CodeHub CAD', 'Thực hành trực tiếp trên Phòng thí nghiệm AutoCAD Lab 2D/3D'];
        return wrapSvg(m[0], m[1], `
          <rect x="40" y="68" width="180" height="115" rx="8" fill="#13233f" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="130" y="102" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">1. CHUẨN HÓA</text>
          <text x="130" y="128" text-anchor="middle" fill="#cbd5e1" font-size="10">Đơn vị mm • Tỷ lệ 1:1</text>
          <text x="130" y="148" text-anchor="middle" fill="#94a3b8" font-size="10">Layer &amp; OSNAP F3</text>
          <line x1="226" y1="125" x2="250" y2="125" stroke="#f97316" stroke-width="2" marker-end="url(#arrOrange)"/>

          <rect x="255" y="68" width="180" height="115" rx="8" fill="#13233f" stroke="#f97316" stroke-width="1.8"/>
          <text x="345" y="102" text-anchor="middle" fill="#f97316" font-size="11.5" font-weight="700">2. THIẾT KẾ &amp; KÝ HIỆU</text>
          <text x="345" y="128" text-anchor="middle" fill="#cbd5e1" font-size="10">Dựng hình 2D / 3D</text>
          <text x="345" y="148" text-anchor="middle" fill="#94a3b8" font-size="10">DIM • HATCH • BLOCK</text>
          <line x1="441" y1="125" x2="465" y2="125" stroke="#4ade80" stroke-width="2" marker-end="url(#arrGreen)"/>

          <rect x="470" y="68" width="170" height="115" rx="8" fill="#13233f" stroke="#4ade80" stroke-width="1.8"/>
          <text x="555" y="102" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="700">3. KIỂM ĐỊNH &amp; XUẤT</text>
          <text x="555" y="128" text-anchor="middle" fill="#cbd5e1" font-size="10">Rà soát kỹ thuật</text>
          <text x="555" y="148" text-anchor="middle" fill="#94a3b8" font-size="10">PDF • DXF • SVG • PNG</text>

          <rect x="40" y="202" width="600" height="40" rx="6" fill="#0f1f3a" stroke="#334155"/>
          <text x="340" y="226" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="600">${m[2]}</text>
        `);
    }
  }

  // Comprehensive AutoCAD Command Search Dictionary (85+ commands)
  const AUTOCAD_COMMAND_DICT = [
    // Hệ thống & Tệp
    { cmd: 'NEW', alias: 'Ctrl+N', cat: 'Hệ thống', lesson: 1, desc: 'Tạo bản vẽ mới từ tệp mẫu (.DWT)' },
    { cmd: 'OPEN', alias: 'Ctrl+O', cat: 'Hệ thống', lesson: 1, desc: 'Mở tệp bản vẽ có sẵn' },
    { cmd: 'QSAVE', alias: 'Ctrl+S', cat: 'Hệ thống', lesson: 1, desc: 'Lưu nhanh bản vẽ hiện hành' },
    { cmd: 'SAVEAS', alias: 'Ctrl+Shift+S', cat: 'Hệ thống', lesson: 1, desc: 'Lưu bản vẽ sang tên hoặc định dạng mới (.DXF, .DWT)' },
    { cmd: 'ZOOM', alias: 'Z', cat: 'Hiển thị', lesson: 2, desc: 'Phóng to / thu nhỏ vùng nhìn (Z ↵ E ↵ xem toàn bộ)' },
    { cmd: 'PAN', alias: 'P', cat: 'Hiển thị', lesson: 2, desc: 'Di chuyển khung nhìn (giữ con lăn giữa chuột)' },
    { cmd: 'REGEN', alias: 'RE', cat: 'Hiển thị', lesson: 2, desc: 'Tái tạo hiển thị đồ họa làm mịn đường cong/tròn' },
    { cmd: 'UNDO', alias: 'U / Ctrl+Z', cat: 'Hệ thống', lesson: 2, desc: 'Hoàn tác thao tác vừa thực hiện' },
    { cmd: 'REDO', alias: 'Ctrl+Y', cat: 'Hệ thống', lesson: 2, desc: 'Khôi phục thao tác vừa Undo' },
    { cmd: 'UNITS', alias: 'UN', cat: 'Thiết lập', lesson: 3, desc: 'Cài đặt đơn vị đo (mm, m), độ chính xác và chiều góc' },
    { cmd: 'LIMITS', alias: 'LIMITS', cat: 'Thiết lập', lesson: 3, desc: 'Đặt giới hạn khung lưới bản vẽ theo khổ giấy' },
    { cmd: 'OPTIONS', alias: 'OP', cat: 'Thiết lập', lesson: 3, desc: 'Cấu hình màu nền, sợi tóc con trỏ, tự động lưu Autosave' },
    { cmd: 'ID', alias: 'ID', cat: 'Đo kiểm', lesson: 4, desc: 'Xem tọa độ X, Y, Z chính xác của một điểm' },
    { cmd: 'DIST', alias: 'DI', cat: 'Đo kiểm', lesson: 12, desc: 'Đo khoảng cách, ΔX, ΔY và góc giữa 2 điểm' },
    { cmd: 'AREA', alias: 'AA', cat: 'Đo kiểm', lesson: 12, desc: 'Tính diện tích và chu vi vùng kín' },
    { cmd: 'LIST', alias: 'LI', cat: 'Đo kiểm', lesson: 12, desc: 'Hiển thị đầy đủ thông số toán học của đối tượng chọn' },
    // Vẽ 2D
    { cmd: 'LINE', alias: 'L', cat: 'Vẽ 2D', lesson: 5, desc: 'Vẽ đoạn thẳng hoặc chuỗi đoạn thẳng độc lập (C đóng, U lùi)' },
    { cmd: 'XLINE', alias: 'XL', cat: 'Vẽ 2D', lesson: 5, desc: 'Vẽ đường gióng dài vô hạn (H ngang, V dọc, A góc 45°)' },
    { cmd: 'RAY', alias: 'RAY', cat: 'Vẽ 2D', lesson: 5, desc: 'Vẽ tia gióng vô hạn về một phía' },
    { cmd: 'CIRCLE', alias: 'C', cat: 'Vẽ 2D', lesson: 6, desc: 'Vẽ đường tròn (R bán kính, D đường kính, 2P, 3P, TTR)' },
    { cmd: 'ARC', alias: 'A', cat: 'Vẽ 2D', lesson: 6, desc: 'Vẽ cung tròn ngược chiều kim đồng hồ (3 điểm / Tâm–Đầu–Cuối)' },
    { cmd: 'DONUT', alias: 'DO', cat: 'Vẽ 2D', lesson: 6, desc: 'Vẽ hình vành khăn đặc hoặc chấm tròn mối nối điện' },
    { cmd: 'RECTANGLE', alias: 'REC', cat: 'Vẽ 2D', lesson: 7, desc: 'Vẽ hình chữ nhật Polyline kín (hỗ trợ Fillet, Chamfer, Dimensions)' },
    { cmd: 'POLYGON', alias: 'POL', cat: 'Vẽ 2D', lesson: 7, desc: 'Vẽ đa giác đều 3–1024 cạnh (Nội tiếp I / Ngoại tiếp C / Cạnh E)' },
    { cmd: 'PLINE', alias: 'PL', cat: 'Vẽ 2D', lesson: 8, desc: 'Vẽ đa tuyến liền khối kết hợp thẳng + cung tròn + độ rộng nét' },
    { cmd: 'ELLIPSE', alias: 'EL', cat: 'Vẽ 2D', lesson: 8, desc: 'Vẽ hình elip hoặc cung elip' },
    { cmd: 'SPLINE', alias: 'SPL', cat: 'Vẽ 2D', lesson: 8, desc: 'Vẽ đường cong mượt NURBS (nét cắt cục bộ, đường cong tự do)' },
    { cmd: 'MLINE', alias: 'ML', cat: 'Vẽ 2D', lesson: 37, desc: 'Vẽ nét đôi song song (tường kiến trúc)' },
    { cmd: 'REVCLOUD', alias: 'REVCLOUD', cat: 'Vẽ 2D', lesson: 44, desc: 'Vẽ đám mây khoanh vùng thay đổi / xung đột (Revision Cloud)' },
    // Hỗ trợ chính xác
    { cmd: 'GRID', alias: 'F7', cat: 'Hỗ trợ', lesson: 9, desc: 'Bật/tắt lưới tọa độ tham chiếu trên màn hình' },
    { cmd: 'SNAP', alias: 'F9', cat: 'Hỗ trợ', lesson: 9, desc: 'Bật/tắt bước nhảy tọa độ con trỏ theo ô lưới' },
    { cmd: 'DSETTINGS', alias: 'DS', cat: 'Hỗ trợ', lesson: 9, desc: 'Mở bảng cấu hình Drafting Settings (Grid, Snap, Polar, Osnap)' },
    { cmd: 'ORTHO', alias: 'F8', cat: 'Hỗ trợ', lesson: 10, desc: 'Bật/tắt khóa vẽ vuông góc ngang – dọc 0°/90°/180°/270°' },
    { cmd: 'POLAR', alias: 'F10', cat: 'Hỗ trợ', lesson: 10, desc: 'Bật/tắt tia dóng góc nghiêng chuẩn (15°, 30°, 45°...)' },
    { cmd: 'OTRACK', alias: 'F11', cat: 'Hỗ trợ', lesson: 10, desc: 'Bật/tắt dóng thẳng hàng từ điểm truy bắt OSNAP' },
    { cmd: 'OSNAP', alias: 'OS / F3', cat: 'Hỗ trợ', lesson: 11, desc: 'Bật/tắt truy bắt điểm hình học (End, Mid, Cen, Quad, Int, Per, Tan)' },
    { cmd: 'ISOPLANE', alias: 'F5', cat: 'Hỗ trợ', lesson: 9, desc: 'Chuyển đổi mặt phẳng chiếu trục đo 2D (Left / Top / Right)' },
    // Hiệu chỉnh 2D
    { cmd: 'MOVE', alias: 'M', cat: 'Hiệu chỉnh', lesson: 13, desc: 'Di chuyển đối tượng từ Base Point tới Second Point' },
    { cmd: 'COPY', alias: 'CO / CP', cat: 'Hiệu chỉnh', lesson: 13, desc: 'Sao chép một hoặc hàng loạt bản sao đối tượng' },
    { cmd: 'ERASE', alias: 'E / Del', cat: 'Hiệu chỉnh', lesson: 13, desc: 'Xóa bỏ đối tượng được chọn' },
    { cmd: 'OOPS', alias: 'OOPS', cat: 'Hiệu chỉnh', lesson: 13, desc: 'Khôi phục đối tượng vừa bị lệnh ERASE xóa gần nhất' },
    { cmd: 'ROTATE', alias: 'RO', cat: 'Hiệu chỉnh', lesson: 14, desc: 'Xoay đối tượng quanh tâm (dương = ngược kim đồng hồ)' },
    { cmd: 'SCALE', alias: 'SC', cat: 'Hiệu chỉnh', lesson: 14, desc: 'Phóng to / thu nhỏ đồng dạng theo hệ số hoặc Reference (R)' },
    { cmd: 'MIRROR', alias: 'MI', cat: 'Hiệu chỉnh', lesson: 14, desc: 'Lấy đối xứng đối tượng qua trục gương 2 điểm' },
    { cmd: 'ALIGN', alias: 'AL', cat: 'Hiệu chỉnh', lesson: 14, desc: 'Kết hợp di chuyển + xoay + căn tỷ lệ theo 2 cặp điểm' },
    { cmd: 'OFFSET', alias: 'O', cat: 'Hiệu chỉnh', lesson: 15, desc: 'Tạo đối tượng song song / đồng tâm ở khoảng cách d' },
    { cmd: 'TRIM', alias: 'TR', cat: 'Hiệu chỉnh', lesson: 15, desc: 'Cắt bỏ phần nét thừa tại giao điểm (giữ Shift đổi sang Extend)' },
    { cmd: 'EXTEND', alias: 'EX', cat: 'Hiệu chỉnh', lesson: 15, desc: 'Kéo dài đối tượng chạm tới đường biên giới hạn' },
    { cmd: 'BREAK', alias: 'BR', cat: 'Hiệu chỉnh', lesson: 15, desc: 'Ngắt đứt đối tượng tại 1 hoặc 2 điểm bất kỳ' },
    { cmd: 'FILLET', alias: 'F', cat: 'Hiệu chỉnh', lesson: 16, desc: 'Bo tròn góc nối với bán kính R (R=0 để nối góc vuông sắc nét)' },
    { cmd: 'CHAMFER', alias: 'CHA', cat: 'Hiệu chỉnh', lesson: 16, desc: 'Vát phẳng góc giao theo 2 khoảng cách (D) hoặc khoảng cách + góc' },
    { cmd: 'STRETCH', alias: 'S', cat: 'Hiệu chỉnh', lesson: 16, desc: 'Kéo dãn / thu ngắn cục bộ bằng khung Crossing (xanh lá)' },
    { cmd: 'ARRAY', alias: 'AR', cat: 'Hiệu chỉnh', lesson: 16, desc: 'Nhân bản hàng loạt theo Mảng chữ nhật, Mảng tròn hoặc Đường dẫn' },
    { cmd: 'EXPLODE', alias: 'X', cat: 'Hiệu chỉnh', lesson: 7, desc: 'Phá vỡ Polyline, Block hoặc Hatch thành các đối tượng rời' },
    { cmd: 'JOIN', alias: 'J', cat: 'Hiệu chỉnh', lesson: 8, desc: 'Nối các đoạn thẳng/cung chạm đầu mút thành 1 Polyline thống nhất' },
    { cmd: 'DIVIDE', alias: 'DIV', cat: 'Hiệu chỉnh', lesson: 39, desc: 'Chia đều đối tượng thành N phần bằng nhau bằng các điểm Node' },
    // Quản lý Layer & Thuộc tính
    { cmd: 'LAYER', alias: 'LA', cat: 'Quản lý', lesson: 17, desc: 'Mở hộp thoại quản lý Layer (On/Off, Freeze, Lock, No Plot)' },
    { cmd: 'LAYISO', alias: 'LAYISO', cat: 'Quản lý', lesson: 17, desc: 'Cô lập chỉ hiển thị Layer của đối tượng được chọn' },
    { cmd: 'LAYUNISO', alias: 'LAYUNISO', cat: 'Quản lý', lesson: 17, desc: 'Bỏ cô lập, hiện lại toàn bộ các Layer' },
    { cmd: 'LINETYPE', alias: 'LT', cat: 'Quản lý', lesson: 18, desc: 'Nạp thêm kiểu nét đứt HIDDEN, nét tâm CENTER từ acadiso.lin' },
    { cmd: 'LTSCALE', alias: 'LTS', cat: 'Quản lý', lesson: 18, desc: 'Chỉnh tỷ lệ độ dày thưa của các kiểu nét đứt toàn bản vẽ' },
    { cmd: 'PROPERTIES', alias: 'PR / Ctrl+1', cat: 'Quản lý', lesson: 19, desc: 'Mở bảng xem và chỉnh sửa trực tiếp mọi thuộc tính đối tượng' },
    { cmd: 'MATCHPROP', alias: 'MA', cat: 'Quản lý', lesson: 19, desc: 'Chổi quét sao chép nhanh thuộc tính từ đối tượng chuẩn sang đối tượng đích' },
    { cmd: 'QSELECT', alias: 'QSELECT', cat: 'Quản lý', lesson: 19, desc: 'Lọc chọn nhanh hàng loạt đối tượng theo điều kiện thuộc tính' },
    { cmd: 'PURGE', alias: 'PU', cat: 'Quản lý', lesson: 19, desc: 'Dọn sạch Layer, Block, Style rỗng giúp giảm dung lượng tệp' },
    { cmd: 'OVERKILL', alias: 'OVERKILL', cat: 'Quản lý', lesson: 19, desc: 'Xóa bỏ các nét vẽ bị trùng lặp chồng đè lên nhau (quan trọng cho CNC)' },
    { cmd: 'AUDIT', alias: 'AUDIT', cat: 'Quản lý', lesson: 20, desc: 'Kiểm tra và tự động sửa lỗi cấu trúc dữ liệu tệp bản vẽ' },
    // Chú thích, Kích thước, Mặt cắt & Block
    { cmd: 'STYLE', alias: 'ST', cat: 'Chú thích', lesson: 21, desc: 'Tạo và quản lý kiểu phông chữ Unicode chuẩn tiếng Việt' },
    { cmd: 'MTEXT', alias: 'T / MT', cat: 'Chú thích', lesson: 21, desc: 'Tạo đoạn văn bản đa dòng có định dạng và nền che Background Mask' },
    { cmd: 'DTEXT', alias: 'DT', cat: 'Chú thích', lesson: 21, desc: 'Tạo chữ đơn dòng nhẹ và nhanh' },
    { cmd: 'DIMLINEAR', alias: 'DLI', cat: 'Kích thước', lesson: 22, desc: 'Ghi kích thước thẳng theo phương ngang hoặc đứng' },
    { cmd: 'DIMALIGNED', alias: 'DAL', cat: 'Kích thước', lesson: 22, desc: 'Ghi kích thước song song đo chiều dài thực của cạnh nghiêng' },
    { cmd: 'DIMANGULAR', alias: 'DAN', cat: 'Kích thước', lesson: 22, desc: 'Ghi kích thước góc (độ) giữa hai đoạn thẳng hoặc cung tròn' },
    { cmd: 'DIMCONTINUE', alias: 'DCO', cat: 'Kích thước', lesson: 22, desc: 'Ghi nối tiếp tự động chuỗi kích thước thẳng hàng' },
    { cmd: 'DIMRADIUS', alias: 'DRA', cat: 'Kích thước', lesson: 23, desc: 'Ghi kích thước bán kính (R) cho cung tròn ≤ 180°' },
    { cmd: 'DIMDIAMETER', alias: 'DDI', cat: 'Kích thước', lesson: 23, desc: 'Ghi kích thước đường kính (Ø) cho đường tròn đầy đủ/lỗ khoan' },
    { cmd: 'DIMSTYLE', alias: 'D', cat: 'Kích thước', lesson: 24, desc: 'Thiết lập kiểu kích thước chuẩn TCVN (Fit Overall Scale, Mũi tên/Gạch xiên)' },
    { cmd: 'MLEADER', alias: 'MLD', cat: 'Chú thích', lesson: 24, desc: 'Tạo đường dẫn mũi tên kèm chú thích hoặc bóng số bản vẽ lắp' },
    { cmd: 'TOLERANCE', alias: 'TOL', cat: 'Chú thích', lesson: 27, desc: 'Tạo khung ký hiệu dung sai hình học và vị trí GD&T chuẩn ISO' },
    { cmd: 'HATCH', alias: 'H', cat: 'Mặt cắt', lesson: 25, desc: 'Tô ký hiệu vật liệu (ANSI31, ANSI37, AR-CONC, SOLID) trong vùng kín' },
    { cmd: 'BOUNDARY', alias: 'BO', cat: 'Mặt cắt', lesson: 25, desc: 'Tạo nhanh đường Polyline khép kín bao quanh miền kín' },
    { cmd: 'BLOCK', alias: 'B', cat: 'Block', lesson: 29, desc: 'Đóng gói đối tượng thành Block nội bộ dùng chung định nghĩa' },
    { cmd: 'BEDIT', alias: 'BE', cat: 'Block', lesson: 29, desc: 'Mở Block Editor chỉnh sửa Block & tạo Dynamic Block' },
    { cmd: 'INSERT', alias: 'I', cat: 'Block', lesson: 30, desc: 'Chèn Block từ bản vẽ hiện hành hoặc thư viện ngoài' },
    { cmd: 'WBLOCK', alias: 'W', cat: 'Block', lesson: 30, desc: 'Xuất Block thành tệp độc lập để xây dựng kho thư viện dùng chung' },
    { cmd: 'ATTDEF', alias: 'ATT', cat: 'Block', lesson: 31, desc: 'Tạo thuộc tính văn bản biến thiên bên trong Block' },
    { cmd: 'TABLE', alias: 'TB', cat: 'Chú thích', lesson: 32, desc: 'Tạo bảng thống kê BOM / bảng chú giải Legend' },
    { cmd: 'XREF', alias: 'XR', cat: 'Block', lesson: 30, desc: 'Liên kết tham chiếu ngoài bản vẽ của bộ môn khác làm nền' },
    // 3D Modeling
    { cmd: 'UCS', alias: 'UCS', cat: '3D', lesson: 45, desc: 'Xoay, dời gốc hệ tọa độ làm việc trong không gian 3D (UCS ↵ W ↵ về gốc)' },
    { cmd: 'BOX', alias: 'BOX', cat: '3D', lesson: 46, desc: 'Tạo khối hộp chữ nhật hoặc lập phương 3D Solid đặc' },
    { cmd: 'CYLINDER', alias: 'CYL', cat: '3D', lesson: 46, desc: 'Tạo khối hình trụ tròn 3D Solid đặc' },
    { cmd: 'SPHERE', alias: 'SPHERE', cat: '3D', lesson: 46, desc: 'Tạo khối hình cầu 3D Solid đặc' },
    { cmd: 'CONE', alias: 'CONE', cat: '3D', lesson: 46, desc: 'Tạo khối hình nón hoặc hình nón cụt 3D Solid đặc' },
    { cmd: 'EXTRUDE', alias: 'EXT', cat: '3D', lesson: 47, desc: 'Đẩy biên dạng 2D khép kín thành khối rắn 3D (hỗ trợ Taper, Path)' },
    { cmd: 'PRESSPULL', alias: 'PRESSPULL', cat: '3D', lesson: 47, desc: 'Kéo đùn vùng kín thành khối 3D hoặc đẩy xuyên tạo lỗ tức thì' },
    { cmd: 'REVOLVE', alias: 'REV', cat: '3D', lesson: 48, desc: 'Xoay biên dạng 2D quanh trục tạo khối tròn xoay 3D' },
    { cmd: 'SWEEP', alias: 'SWEEP', cat: '3D', lesson: 48, desc: 'Quét tiết diện 2D dọc theo đường dẫn 2D/3D (HELIX vẽ lò xo)' },
    { cmd: 'LOFT', alias: 'LOFT', cat: '3D', lesson: 48, desc: 'Tạo khối chuyển tiếp trơn mượt qua nhiều mặt cắt khác hình dạng' },
    { cmd: 'UNION', alias: 'UNI', cat: '3D', lesson: 49, desc: 'Hợp nhất nhiều khối rắn 3D thành một khối liền duy nhất (A ∪ B)' },
    { cmd: 'SUBTRACT', alias: 'SU', cat: '3D', lesson: 49, desc: 'Trừ/cắt bỏ thể tích khối B ra khỏi khối A để khoét lỗ, rãnh (A \\ B)' },
    { cmd: 'INTERSECT', alias: 'IN', cat: '3D', lesson: 49, desc: 'Giữ lại phần thể tích giao chung giữa các khối 3D (A ∩ B)' },
    { cmd: '3DMOVE', alias: '3M', cat: '3D', lesson: 50, desc: 'Di chuyển vật thể 3D theo trục X, Y, Z bằng Gizmo' },
    { cmd: '3DROTATE', alias: '3R', cat: '3D', lesson: 50, desc: 'Xoay vật thể 3D quanh vòng tròn trục X, Y, Z' },
    { cmd: 'SLICE', alias: 'SL', cat: '3D', lesson: 50, desc: 'Cắt đôi khối rắn 3D theo một mặt phẳng cắt' },
    { cmd: 'FILLETEDGE', alias: 'FILLETEDGE', cat: '3D', lesson: 50, desc: 'Bo tròn trực tiếp các cạnh sắc trên khối rắn 3D Solid' },
    { cmd: '3DORBIT', alias: '3DO', cat: '3D', lesson: 51, desc: 'Xoay camera quan sát mô hình 3D 360° (Shift + chuột giữa)' },
    { cmd: 'VSCURRENT', alias: 'VS', cat: '3D', lesson: 52, desc: 'Chuyển kiểu hiển thị 3D (Wireframe, Conceptual, X-Ray, Realistic)' },
    { cmd: 'MATERIALS', alias: 'MAT', cat: '3D', lesson: 52, desc: 'Gán vật liệu thực tế (Thép, Gỗ, Kính, Bê tông) cho khối 3D' },
    { cmd: 'RENDER', alias: 'RR', cat: '3D', lesson: 52, desc: 'Kết xuất ảnh phối cảnh 3D có ánh sáng và bóng đổ' },
    { cmd: 'MASSPROP', alias: 'MASSPROP', cat: '3D', lesson: 46, desc: 'Tính thể tích, trọng tâm và mô-men quán tính khối 3D Solid' },
    { cmd: 'FLATSHOT', alias: 'FLATSHOT', cat: '3D', lesson: 59, desc: 'Chiếu tự động mô hình 3D ra hình chiếu 2D có nét thấy/khuất' },
    // Layout & Xuất bản vẽ
    { cmd: 'MVIEW', alias: 'MV', cat: 'Xuất bản', lesson: 54, desc: 'Tạo khung nhìn Viewport trên trang trình bày Layout' },
    { cmd: 'MSPACE / PSPACE', alias: 'MS / PS', cat: 'Xuất bản', lesson: 53, desc: 'Chuyển vào trong Model Space hoặc thoát ra ngoài Paper Space' },
    { cmd: 'PLOT', alias: 'Ctrl+P', cat: 'Xuất bản', lesson: 55, desc: 'Thiết lập máy in, khổ giấy, monochrome.ctb và in/xuất PDF' },
    { cmd: 'PUBLISH', alias: 'PUBLISH', cat: 'Xuất bản', lesson: 55, desc: 'Xuất hàng loạt nhiều Layout gộp thành 1 tệp PDF nhiều trang' },
    { cmd: 'DXFOUT', alias: 'DXFOUT', cat: 'Xuất bản', lesson: 56, desc: 'Xuất bản vẽ 2D sang tệp mở ASCII .DXF cho CNC và phần mềm CAD' },
    { cmd: 'STLOUT', alias: 'STLOUT', cat: 'Xuất bản', lesson: 56, desc: 'Xuất khối rắn 3D sang tệp .STL cho máy in 3D' }
  ];

  root.renderAutoCadDiagram = renderAutoCadDiagram;
  root.AUTOCAD_COMMAND_DICT = AUTOCAD_COMMAND_DICT;
})(typeof window !== 'undefined' ? window : globalThis);
