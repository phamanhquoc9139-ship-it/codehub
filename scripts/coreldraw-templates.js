/* ============================================================================
 * CodeHub CorelDRAW — 100 Editable Vector Templates (10 Categories × 10)
 * + 12 Guided Interactive Practice Projects with Technical Rubric Specs
 * All templates are 100% original educational vector designs by CodeHub.
 * ============================================================================ */
(function (global) {
  'use strict';

  const PALETTES = [
    { name: 'Emerald Navy', bg: '#0F172A', p1: '#10B981', p2: '#0D9488', acc: '#F59E0B', txt: '#FFFFFF', sub: '#94A3B8' },
    { name: 'Mint Clean', bg: '#F8FAFC', p1: '#059669', p2: '#0F172A', acc: '#14B8A6', txt: '#0F172A', sub: '#475569' },
    { name: 'Teal Tech', bg: '#042F2E', p1: '#14B8A6', p2: '#0EA5E9', acc: '#FBBF24', txt: '#F0FDFA', sub: '#99F6E4' },
    { name: 'Royal Gold', bg: '#1E1B4B', p1: '#3B82F6', p2: '#06B6D4', acc: '#F59E0B', txt: '#FFFFFF', sub: '#CBD5E1' },
    { name: 'Forest Organic', bg: '#ECFDF5', p1: '#047857', p2: '#065F46', acc: '#D97706', txt: '#064E3B', sub: '#047857' },
    { name: 'Sunset Event', bg: '#18181B', p1: '#F97316', p2: '#EF4444', acc: '#FACC15', txt: '#FFFFFF', sub: '#D4D4D8' },
    { name: 'Ocean Modern', bg: '#F0F9FF', p1: '#0284C7', p2: '#0F172A', acc: '#10B981', txt: '#0C4A6E', sub: '#334155' },
    { name: 'Violet Studio', bg: '#1E1038', p1: '#8B5CF6', p2: '#14B8A6', acc: '#F472B6', txt: '#FFFFFF', sub: '#DDD6FE' },
    { name: 'Warm Craft', bg: '#FFFBEB', p1: '#B45309', p2: '#065F46', acc: '#0F172A', txt: '#451A03', sub: '#78350F' },
    { name: 'Slate Pro', bg: '#0B1220', p1: '#22C55E', p2: '#0EA5E9', acc: '#38BDF8', txt: '#F8FAFC', sub: '#94A3B8' }
  ];

  function makeLayers() {
    return [
      { id: 'layer_bg', name: 'Layer 1 – Nền', visible: true, locked: false },
      { id: 'layer_gfx', name: 'Layer 2 – Đồ họa', visible: true, locked: false },
      { id: 'layer_txt', name: 'Layer 3 – Văn bản', visible: true, locked: false }
    ];
  }

  function obj(id, type, layerId, props) {
    return Object.assign({
      id, type, name: props.name || type, layerId, groupId: null,
      x: 0, y: 0, w: 100, h: 100, rx: 0, rotation: 0, flipX: false, flipY: false,
      fillType: 'solid', fill: '#10B981', fill2: '#0F172A', gradAngle: 135,
      stroke: 'none', strokeWidth: 0, strokeDash: 'none', behindFill: false, opacity: 1,
      shadow: { enabled: false, dx: 6, dy: 8, blur: 10, opacity: 0.35, color: '#020617' },
      blur: 0, extrude: { enabled: false, depth: 10, angle: 135, color: '#065F46' },
      envelope: 'none', contour: { enabled: false, dir: 'outside', steps: 2, offset: 8, color: '#0D9488' },
      clipFrame: null
    }, props);
  }

  // Builders per category (10 unique variations each = 100 total templates)
  function buildLogoDoc(idx, title, brand, tag, pal) {
    const shapes = ['polygon', 'star', 'ellipse', 'rect', 'polygon', 'ellipse', 'star', 'rect', 'polygon', 'ellipse'];
    const mainShape = shapes[idx % shapes.length];
    const isStacked = idx % 2 === 1;
    const objects = [
      obj('bg1', 'rect', 'layer_bg', { name: 'Nền trình bày', x: 0, y: 0, w: 900, h: 580, fill: pal.bg }),
      obj('bg2', 'ellipse', 'layer_bg', { name: 'Vòng ánh sáng nền', x: 560, y: -80, w: 420, h: 420, fill: pal.p1, opacity: 0.12 }),
      obj('ic_outer', mainShape, 'layer_gfx', {
        name: 'Biểu tượng chính',
        x: isStacked ? 370 : 185, y: isStacked ? 120 : 210, w: 160, h: 160,
        rx: mainShape === 'rect' ? 32 : 0, sides: mainShape === 'star' ? 5 : (idx % 3 === 0 ? 6 : 8),
        fillType: 'linear', fill: pal.p1, fill2: pal.p2, gradAngle: 135,
        shadow: { enabled: true, dx: 0, dy: 12, blur: 20, opacity: 0.3, color: '#020617' }
      }),
      obj('ic_inner', idx % 3 === 0 ? 'ellipse' : 'polygon', 'layer_gfx', {
        name: 'Lõi biểu tượng',
        x: isStacked ? 414 : 229, y: isStacked ? 164 : 254, w: 72, h: 72, sides: 3,
        fill: pal.bg, rotation: idx * 15
      }),
      obj('ic_acc', 'ellipse', 'layer_gfx', {
        name: 'Điểm nhấn màu',
        x: isStacked ? 436 : 251, y: isStacked ? 186 : 276, w: 28, h: 28, fill: pal.acc
      }),
      obj('tx_brand', 'text', 'layer_txt', {
        name: 'Tên thương hiệu',
        x: isStacked ? 280 : 385, y: isStacked ? 355 : 292,
        text: brand, fontSize: 54, fontWeight: '900', fill: pal.txt
      }),
      obj('tx_tag', 'text', 'layer_txt', {
        name: 'Khẩu hiệu',
        x: isStacked ? 295 : 388, y: isStacked ? 392 : 332,
        text: tag, fontSize: 16, fontWeight: '700', letterSpacing: 3, fill: pal.p1
      }),
      obj('ln_bar', 'rect', 'layer_gfx', {
        name: 'Thanh nhấn',
        x: isStacked ? 375 : 388, y: isStacked ? 412 : 352, w: 150, h: 5, rx: 3, fill: pal.acc
      })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: pal.bg, layers: makeLayers(), activeLayerId: 'layer_gfx', objects };
  }

  function buildBusinessCardDoc(idx, title, person, role, pal) {
    const objects = [
      obj('card_bg', 'rect', 'layer_bg', { name: 'Nền danh thiếp (90x55mm)', x: 90, y: 80, w: 720, h: 420, rx: 18, fill: pal.bg, stroke: pal.p1, strokeWidth: 2, shadow: { enabled: true, dx: 0, dy: 14, blur: 24, opacity: 0.25, color: '#020617' } }),
      obj('accent_side', 'rect', 'layer_gfx', { name: 'Dải nhận diện', x: idx % 2 === 0 ? 90 : 580, y: 80, w: 230, h: 420, rx: 14, fillType: 'linear', fill: pal.p1, fill2: pal.p2, gradAngle: 150 }),
      obj('logo_mark', idx % 2 === 0 ? 'polygon' : 'ellipse', 'layer_gfx', { name: 'Logo nhỏ', x: idx % 2 === 0 ? 160 : 650, y: 210, w: 90, h: 90, sides: 6, fill: '#FFFFFF', opacity: 0.95 }),
      obj('logo_dot', 'star', 'layer_gfx', { name: 'Tâm logo', x: idx % 2 === 0 ? 185 : 675, y: 235, w: 40, h: 40, sides: 5, fill: pal.acc }),
      obj('t_name', 'text', 'layer_txt', { name: 'Họ và tên', x: idx % 2 === 0 ? 360 : 135, y: 185, text: person, fontSize: 34, fontWeight: '900', fill: pal.txt }),
      obj('t_role', 'text', 'layer_txt', { name: 'Chức danh', x: idx % 2 === 0 ? 360 : 135, y: 218, text: role, fontSize: 16, fontWeight: '700', fill: pal.p1 }),
      obj('t_sep', 'rect', 'layer_gfx', { name: 'Đường gạch phân tách', x: idx % 2 === 0 ? 360 : 135, y: 238, w: 120, h: 4, rx: 2, fill: pal.acc }),
      obj('t_tel', 'text', 'layer_txt', { name: 'Điện thoại', x: idx % 2 === 0 ? 360 : 135, y: 295, text: 'ĐT: 0900 123 456', fontSize: 15, fontWeight: '600', fill: pal.sub }),
      obj('t_mail', 'text', 'layer_txt', { name: 'Email', x: idx % 2 === 0 ? 360 : 135, y: 328, text: 'Email: design@codehub.edu.vn', fontSize: 15, fontWeight: '600', fill: pal.sub }),
      obj('t_web', 'text', 'layer_txt', { name: 'Website', x: idx % 2 === 0 ? 360 : 135, y: 361, text: 'Web: hocviencodehub.vn', fontSize: 15, fontWeight: '700', fill: pal.p1 }),
      obj('safe_box', 'rect', 'layer_bg', { name: 'Khung Safe Zone tham chiếu', x: 118, y: 108, w: 664, h: 364, fillType: 'none', stroke: pal.p1, strokeWidth: 1, strokeDash: 'dashed', opacity: 0.35 })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: '#E2E8F0', layers: makeLayers(), activeLayerId: 'layer_txt', objects };
  }

  function buildPosterDoc(idx, title, headline, sub, pal) {
    const objects = [
      obj('p_bg', 'rect', 'layer_bg', { name: 'Nền Poster', x: 220, y: 20, w: 460, h: 540, rx: 12, fillType: 'linear', fill: pal.bg, fill2: pal.p2, gradAngle: 160, shadow: { enabled: true, dx: 0, dy: 12, blur: 24, opacity: 0.3, color: '#020617' } }),
      obj('p_orb', 'ellipse', 'layer_gfx', { name: 'Họa tiết nền tròn', x: 470, y: 40, w: 210, h: 210, fill: pal.p1, opacity: 0.28 }),
      obj('p_badge', 'rect', 'layer_gfx', { name: 'Nhãn sự kiện', x: 256, y: 58, w: 185, h: 32, rx: 16, fill: pal.acc }),
      obj('p_btxt', 'text', 'layer_txt', { name: 'Chữ nhãn', x: 274, y: 79, text: 'SỰ KIỆN NỔI BẬT 2026', fontSize: 12, fontWeight: '800', fill: '#0F172A' }),
      obj('p_head', 'text', 'layer_txt', { name: 'Tiêu đề chính', x: 256, y: 154, text: headline, fontSize: 36, fontWeight: '900', fill: pal.txt }),
      obj('p_sub', 'text', 'layer_txt', { name: 'Tiêu đề phụ', x: 256, y: 192, text: sub, fontSize: 16, fontWeight: '600', fill: pal.sub }),
      obj('p_hero', idx % 2 === 0 ? 'polygon' : 'star', 'layer_gfx', { name: 'Đồ họa trung tâm', x: 370, y: 228, w: 160, h: 160, sides: idx % 2 === 0 ? 6 : 8, fill: pal.p1, stroke: '#FFFFFF', strokeWidth: 3 }),
      obj('p_card', 'rect', 'layer_gfx', { name: 'Hộp thông tin', x: 256, y: 416, w: 388, h: 64, rx: 12, fill: '#FFFFFF', opacity: 0.12 }),
      obj('p_info', 'text', 'layer_txt', { name: 'Thời gian & Địa điểm', x: 274, y: 454, text: '08:00 • Thứ Bảy • Hội trường CodeHub', fontSize: 14, fontWeight: '700', fill: pal.txt }),
      obj('p_cta', 'rect', 'layer_gfx', { name: 'Nút CTA', x: 340, y: 498, w: 220, h: 42, rx: 21, fill: pal.acc }),
      obj('p_ctatxt', 'text', 'layer_txt', { name: 'Chữ nút CTA', x: 382, y: 524, text: 'ĐĂNG KÝ NGAY →', fontSize: 14, fontWeight: '900', fill: '#0F172A' })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: '#0B1220', layers: makeLayers(), activeLayerId: 'layer_gfx', objects };
  }

  function buildBannerDoc(idx, title, headline, sub, pal) {
    const objects = [
      obj('b_bg', 'rect', 'layer_bg', { name: 'Nền Banner ngang', x: 40, y: 120, w: 820, h: 340, rx: 18, fillType: 'linear', fill: pal.bg, fill2: pal.p2, gradAngle: 120, shadow: { enabled: true, dx: 0, dy: 12, blur: 22, opacity: 0.3, color: '#020617' } }),
      obj('b_shape', 'polygon', 'layer_gfx', { name: 'Khối trang trí phải', x: 600, y: 165, w: 220, h: 220, sides: 6, fill: pal.p1, opacity: 0.85, rotation: 15 }),
      obj('b_star', 'star', 'layer_gfx', { name: 'Điểm nhấn sao', x: 660, y: 225, w: 100, h: 100, sides: 5, fill: pal.acc }),
      obj('b_tag', 'rect', 'layer_gfx', { name: 'Badge', x: 82, y: 162, w: 170, h: 30, rx: 15, fill: pal.p1 }),
      obj('b_tagt', 'text', 'layer_txt', { name: 'Chữ Badge', x: 102, y: 182, text: 'CODEHUB SPECIAL', fontSize: 12, fontWeight: '800', fill: '#FFFFFF' }),
      obj('b_head', 'text', 'layer_txt', { name: 'Tiêu đề Banner', x: 82, y: 250, text: headline, fontSize: 40, fontWeight: '900', fill: pal.txt }),
      obj('b_sub', 'text', 'layer_txt', { name: 'Mô tả ngắn', x: 82, y: 292, text: sub, fontSize: 17, fontWeight: '600', fill: pal.sub }),
      obj('b_btn', 'rect', 'layer_gfx', { name: 'Nút hành động', x: 82, y: 342, w: 200, h: 46, rx: 23, fill: pal.acc }),
      obj('b_btnt', 'text', 'layer_txt', { name: 'Chữ nút', x: 118, y: 371, text: 'KHÁM PHÁ NGAY', fontSize: 15, fontWeight: '900', fill: '#0F172A' })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: '#111827', layers: makeLayers(), activeLayerId: 'layer_gfx', objects };
  }

  function buildLabelDoc(idx, title, prod, vol, pal) {
    const isRound = idx % 2 === 0;
    const objects = isRound ? [
      obj('lb_cut', 'ellipse', 'layer_bg', { name: 'Đường cắt bế CutContour', x: 260, y: 100, w: 380, h: 380, fill: pal.bg, stroke: '#EC4899', strokeWidth: 2, strokeDash: 'dashed' }),
      obj('lb_ring', 'ellipse', 'layer_gfx', { name: 'Vòng viền trang trí', x: 288, y: 128, w: 324, h: 324, fillType: 'none', stroke: pal.p1, strokeWidth: 6 }),
      obj('lb_arc', 'text', 'layer_txt', { name: 'Chữ chạy vòng trên', x: 315, y: 215, text: '★ SẢN PHẨM CHẤT LƯỢNG CAO ★', fontSize: 16, fontWeight: '800', fill: pal.p1, textPath: 'arcTop' }),
      obj('lb_name', 'text', 'layer_txt', { name: 'Tên sản phẩm', x: 332, y: 296, text: prod, fontSize: 30, fontWeight: '900', fill: pal.txt }),
      obj('lb_vol', 'text', 'layer_txt', { name: 'Khối lượng/Thể tích', x: 386, y: 344, text: vol, fontSize: 18, fontWeight: '800', fill: pal.acc }),
      obj('lb_star', 'star', 'layer_gfx', { name: 'Biểu tượng nhỏ', x: 430, y: 374, w: 40, h: 40, sides: 5, fill: pal.p1 })
    ] : [
      obj('lb_box', 'rect', 'layer_bg', { name: 'Khung tem thân chai', x: 70, y: 160, w: 760, h: 260, rx: 14, fill: pal.bg, stroke: pal.p1, strokeWidth: 3 }),
      obj('lb_mid', 'rect', 'layer_gfx', { name: 'Vùng chính diện', x: 270, y: 160, w: 360, h: 260, fillType: 'linear', fill: pal.p1, fill2: pal.p2, gradAngle: 145 }),
      obj('lb_t1', 'text', 'layer_txt', { name: 'Tên chính diện', x: 315, y: 285, text: prod, fontSize: 30, fontWeight: '900', fill: '#FFFFFF' }),
      obj('lb_t2', 'text', 'layer_txt', { name: 'Định lượng', x: 388, y: 330, text: vol, fontSize: 18, fontWeight: '800', fill: pal.acc }),
      obj('lb_left', 'text', 'layer_txt', { name: 'Thành phần', x: 96, y: 245, text: 'THÀNH PHẦN TỰ NHIÊN', fontSize: 13, fontWeight: '800', fill: pal.txt }),
      obj('lb_l2', 'text', 'layer_txt', { name: 'Chi tiết TP', x: 96, y: 278, text: '100% nguyên chất sạch', fontSize: 12, fontWeight: '600', fill: pal.sub }),
      obj('lb_barbg', 'rect', 'layer_gfx', { name: 'Nền trắng Mã vạch', x: 660, y: 280, w: 142, h: 90, rx: 6, fill: '#FFFFFF' }),
      obj('lb_bar', 'text', 'layer_txt', { name: 'Mã vạch chuẩn K=100', x: 672, y: 336, text: '||| || |||| |||', fontSize: 22, fontWeight: '900', fill: '#000000' })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: '#0F172A', layers: makeLayers(), activeLayerId: 'layer_gfx', objects };
  }

  function buildCardDoc(idx, title, wish, sub, pal) {
    const objects = [
      obj('c_bg', 'rect', 'layer_bg', { name: 'Khung thiệp chúc mừng', x: 140, y: 65, w: 620, h: 450, rx: 20, fill: pal.bg, stroke: pal.acc, strokeWidth: 4 }),
      obj('c_in', 'rect', 'layer_gfx', { name: 'Viền lùi Inside Contour', x: 168, y: 93, w: 564, h: 394, rx: 14, fillType: 'none', stroke: pal.p1, strokeWidth: 2, strokeDash: 'dashed' }),
      obj('c_star1', 'star', 'layer_gfx', { name: 'Họa tiết sao trên', x: 416, y: 126, w: 68, h: 68, sides: 8, fill: pal.acc }),
      obj('c_wish', 'text', 'layer_txt', { name: 'Lời chúc chính', x: 245, y: 270, text: wish, fontSize: 38, fontWeight: '900', fill: pal.txt }),
      obj('c_sub', 'text', 'layer_txt', { name: 'Nội dung thiệp', x: 255, y: 325, text: sub, fontSize: 18, fontWeight: '600', fill: pal.sub }),
      obj('c_line', 'rect', 'layer_gfx', { name: 'Thanh trang trí', x: 350, y: 360, w: 200, h: 4, rx: 2, fill: pal.p1 }),
      obj('c_from', 'text', 'layer_txt', { name: 'Chữ ký tặng', x: 340, y: 412, text: 'Trân trọng gửi tặng • 2026', fontSize: 14, fontWeight: '700', fill: pal.p1 })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: '#0B1220', layers: makeLayers(), activeLayerId: 'layer_txt', objects };
  }

  function buildPackagingDoc(idx, title, prod, pal) {
    const layers = [
      { id: 'layer_bg', name: 'Layer 1 – Đồ họa nền (Bleed)', visible: true, locked: false },
      { id: 'layer_gfx', name: 'Layer 2 – Nội dung 4 mặt hộp', visible: true, locked: false },
      { id: 'layer_dieline', name: 'Layer 3 – Khuôn bế Dieline', visible: true, locked: false }
    ];
    const objects = [
      obj('pk_bleed', 'rect', 'layer_bg', { name: 'Mảng màu nền Bleed', x: 130, y: 150, w: 640, h: 280, fill: pal.bg }),
      obj('pk_front', 'rect', 'layer_bg', { name: 'Mảng mặt chính diện', x: 170, y: 150, w: 160, h: 280, fillType: 'linear', fill: pal.p1, fill2: pal.p2, gradAngle: 160 }),
      obj('pk_icon', 'polygon', 'layer_gfx', { name: 'Biểu tượng mặt trước', x: 215, y: 190, w: 70, h: 70, sides: 6, fill: pal.acc }),
      obj('pk_title', 'text', 'layer_gfx', { name: 'Tên sản phẩm hộp', x: 185, y: 310, text: prod, fontSize: 20, fontWeight: '900', fill: '#FFFFFF' }),
      obj('pk_back', 'text', 'layer_gfx', { name: 'Mặt sau HDSD', x: 515, y: 240, text: 'HƯỚNG DẪN SỬ DỤNG', fontSize: 12, fontWeight: '800', fill: pal.txt }),
      obj('pk_bcbg', 'rect', 'layer_gfx', { name: 'Ô mã vạch trắng', x: 525, y: 345, w: 110, h: 55, fill: '#FFFFFF' }),
      obj('pk_bc', 'text', 'layer_gfx', { name: 'Mã vạch', x: 536, y: 382, text: '||| || ||||', fontSize: 18, fontWeight: '900', fill: '#000000' }),
      // Dieline Cut (solid red) & Fold (dashed cyan)
      obj('dl_glue', 'rect', 'layer_dieline', { name: 'Tai dán keo (Glue Tab)', x: 130, y: 165, w: 40, h: 250, fillType: 'none', stroke: '#EF4444', strokeWidth: 2 }),
      obj('dl_body', 'rect', 'layer_dieline', { name: 'Đường cắt thân hộp (Cut)', x: 170, y: 150, w: 600, h: 280, fillType: 'none', stroke: '#EF4444', strokeWidth: 2 }),
      obj('dl_top', 'rect', 'layer_dieline', { name: 'Nắp gài trên', x: 170, y: 55, w: 160, h: 95, rx: 10, fillType: 'none', stroke: '#EF4444', strokeWidth: 2 }),
      obj('dl_bot', 'rect', 'layer_dieline', { name: 'Nắp đáy dưới', x: 490, y: 430, w: 160, h: 95, rx: 10, fillType: 'none', stroke: '#EF4444', strokeWidth: 2 }),
      obj('dl_f1', 'line', 'layer_dieline', { name: 'Đường cấn gấp 1 (Fold)', x: 330, y: 150, x2: 330, y2: 430, stroke: '#06B6D4', strokeWidth: 2, strokeDash: 'dashed' }),
      obj('dl_f2', 'line', 'layer_dieline', { name: 'Đường cấn gấp 2 (Fold)', x: 490, y: 150, x2: 490, y2: 430, stroke: '#06B6D4', strokeWidth: 2, strokeDash: 'dashed' }),
      obj('dl_f3', 'line', 'layer_dieline', { name: 'Đường cấn gấp 3 (Fold)', x: 650, y: 150, x2: 650, y2: 430, stroke: '#06B6D4', strokeWidth: 2, strokeDash: 'dashed' })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: '#FFFFFF', layers, activeLayerId: 'layer_gfx', objects };
  }

  function buildInfographicDoc(idx, title, heading, pal) {
    const objects = [
      obj('ig_bg', 'rect', 'layer_bg', { name: 'Nền Infographic', x: 0, y: 0, w: 900, h: 580, fill: pal.bg }),
      obj('ig_h', 'text', 'layer_txt', { name: 'Tiêu đề Infographic', x: 60, y: 74, text: heading, fontSize: 30, fontWeight: '900', fill: pal.txt }),
      obj('ig_line', 'rect', 'layer_gfx', { name: 'Trục nối quy trình', x: 100, y: 225, w: 700, h: 6, rx: 3, fill: pal.p1, opacity: 0.45 }),
      ...[0, 1, 2, 3].flatMap(s => {
        const x = 68 + s * 204;
        return [
          obj(`ig_c${s}`, 'ellipse', 'layer_gfx', { name: `Vòng bước ${s+1}`, x: x + 46, y: 175, w: 80, h: 80, fill: s % 2 === 0 ? pal.p1 : pal.p2, stroke: '#FFFFFF', strokeWidth: 3 }),
          obj(`ig_n${s}`, 'text', 'layer_txt', { name: `Số bước ${s+1}`, x: x + 74, y: 227, text: '0' + (s + 1), fontSize: 22, fontWeight: '900', fill: '#FFFFFF' }),
          obj(`ig_b${s}`, 'rect', 'layer_gfx', { name: `Thẻ bước ${s+1}`, x, y: 282, w: 172, h: 210, rx: 14, fill: '#FFFFFF', opacity: pal.bg.startsWith('#F') || pal.bg.startsWith('#E') || pal.bg.startsWith('#W') ? 0.92 : 0.08, stroke: pal.p1, strokeWidth: 1.5 }),
          obj(`ig_t${s}`, 'text', 'layer_txt', { name: `Nhãn bước ${s+1}`, x: x + 22, y: 332, text: `GIAI ĐOẠN ${s + 1}`, fontSize: 15, fontWeight: '800', fill: pal.txt }),
          obj(`ig_d${s}`, 'text', 'layer_txt', { name: `Mô tả bước ${s+1}`, x: x + 22, y: 368, text: 'Phân tích & Triển khai', fontSize: 12, fontWeight: '600', fill: pal.sub })
        ];
      })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: pal.bg, layers: makeLayers(), activeLayerId: 'layer_gfx', objects };
  }

  function buildPatternDoc(idx, title, pal) {
    const shapes = ['polygon', 'ellipse', 'star', 'rect'];
    const stype = shapes[idx % shapes.length];
    const objects = [obj('pt_bg', 'rect', 'layer_bg', { name: 'Nền Họa tiết', x: 0, y: 0, w: 900, h: 580, fill: pal.bg })];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const x = 65 + c * 136 + (r % 2 === 1 ? 45 : 0);
        const y = 52 + r * 128;
        objects.push(obj(`pt_${r}_${c}`, stype, 'layer_gfx', {
          name: `Họa tiết (${r+1},${c+1})`,
          x, y, w: 74, h: 74, sides: stype === 'star' ? 6 : 6, rx: stype === 'rect' ? 16 : 0,
          rotation: ((r + c) * 15) % 90,
          fill: (r + c) % 3 === 0 ? pal.p1 : ((r + c) % 3 === 1 ? pal.p2 : pal.acc),
          opacity: 0.78
        }));
      }
    }
    return { docWidth: 900, docHeight: 580, bgColor: pal.bg, layers: makeLayers(), activeLayerId: 'layer_gfx', objects };
  }

  function buildCustomDoc(idx, title, label, pal) {
    const objects = [
      obj('cu_bg', 'rect', 'layer_bg', { name: 'Nền tự chọn', x: 0, y: 0, w: 900, h: 580, fill: pal.bg }),
      obj('cu_frame', 'rect', 'layer_gfx', { name: 'Khung thiết kế', x: 110, y: 75, w: 680, h: 430, rx: 24, fillType: 'linear', fill: pal.p2, fill2: pal.p1, gradAngle: 135 }),
      obj('cu_orb', 'ellipse', 'layer_gfx', { name: 'Vòng sáng điểm nhấn', x: 530, y: 130, w: 210, h: 210, fill: pal.acc, opacity: 0.88 }),
      obj('cu_poly', 'polygon', 'layer_gfx', { name: 'Đa giác trang trí', x: 585, y: 185, w: 100, h: 100, sides: 6, fill: pal.bg }),
      obj('cu_txt', 'text', 'layer_txt', { name: 'Tiêu đề chính', x: 158, y: 260, text: label, fontSize: 38, fontWeight: '900', fill: '#FFFFFF' }),
      obj('cu_sub', 'text', 'layer_txt', { name: 'Dòng mô tả', x: 158, y: 310, text: 'Tự do chỉnh sửa mọi đối tượng vector trong CorelDRAW Lab', fontSize: 16, fontWeight: '600', fill: '#E2E8F0' }),
      obj('cu_btn', 'rect', 'layer_gfx', { name: 'Nút sáng tạo', x: 158, y: 362, w: 190, h: 44, rx: 22, fill: pal.acc }),
      obj('cu_btnt', 'text', 'layer_txt', { name: 'Chữ nút', x: 192, y: 390, text: 'SÁNG TẠO NGAY', fontSize: 14, fontWeight: '900', fill: '#0F172A' })
    ];
    return { docWidth: 900, docHeight: 580, bgColor: pal.bg, layers: makeLayers(), activeLayerId: 'layer_gfx', objects };
  }

  // ==========================================================================
  // GENERATE ALL 100 TEMPLATES (10 Categories × 10 Templates)
  // ==========================================================================
  const TEMPLATE_CATEGORIES = [
    { id: 'logo', label: '10 Mẫu Logo' },
    { id: 'business-card', label: '10 Mẫu Danh thiếp' },
    { id: 'poster', label: '10 Mẫu Poster' },
    { id: 'banner', label: '10 Mẫu Banner' },
    { id: 'label', label: '10 Mẫu Tem nhãn' },
    { id: 'greeting-card', label: '10 Mẫu Thiệp' },
    { id: 'packaging', label: '10 Mẫu Bao bì' },
    { id: 'infographic', label: '10 Mẫu Infographic' },
    { id: 'pattern', label: '10 Mẫu Họa tiết vector' },
    { id: 'custom', label: '10 Mẫu Thiết kế tự chọn' }
  ];

  const LOGO_META = [
    ['Logo Học viện Công nghệ', 'CODEHUB', 'DIGITAL ACADEMY'],
    ['Logo Trà Sinh Thái Xanh', 'GREENTEA', 'NATURAL ORGANIC'],
    ['Logo Câu lạc bộ STEM', 'STEM LAB', 'INNOVATE FUTURE'],
    ['Logo Kiến trúc Hình học', 'ARCHLINE', 'MODERN STUDIO'],
    ['Logo Cà phê Rang Xay', 'AROMA', 'COFFEE ROASTERS'],
    ['Logo Năng lượng Sạch', 'SOLARIX', 'CLEAN ENERGY'],
    ['Logo Thời trang Tối giản', 'VELORA', 'CONTEMPORARY'],
    ['Logo Studio Sáng tạo', 'PIXVECTOR', 'DESIGN AGENCY'],
    ['Logo Thực phẩm Nông sản', 'VIETFRESH', 'FARM TO TABLE'],
    ['Logo Giải đấu Thể thao', 'APEX RUN', 'ATHLETIC CLUB']
  ];
  const CARD_META = [
    ['Danh thiếp Chuyên gia Đồ họa', 'Nguyễn Minh Anh', 'Chuyên viên Thiết kế Đồ họa'],
    ['Danh thiếp Giáo viên Tin học', 'Phạm Anh Quốc', 'Sáng lập & Giảng dạy CodeHub'],
    ['Danh thiếp Kiến trúc sư', 'Trần Hoàng Nam', 'Kiến trúc sư Chủ trì'],
    ['Danh thiếp Khởi nghiệp Xanh', 'Lê Thu Hà', 'Giám đốc Sản phẩm'],
    ['Danh thiếp Kỹ sư Phần mềm', 'Đỗ Quang Huy', 'Kỹ sư Full-Stack'],
    ['Danh thiếp Quán Cà phê', 'Vũ Bảo Ngọc', 'Quản lý Thương hiệu'],
    ['Danh thiếp Nhiếp ảnh gia', 'Hoàng Gia Bảo', 'Creative Photographer'],
    ['Danh thiếp Trung tâm Ngoại ngữ', 'Phạm Lan Phương', 'Trưởng phòng Đào tạo'],
    ['Danh thiếp Xưởng In Ấn', 'Bùi Đức Thành', 'Kỹ thuật Chế bản CMYK'],
    ['Danh thiếp Câu lạc bộ Học sinh', 'Ngô Khánh Linh', 'Chủ nhiệm CLB Thiết kế']
  ];
  const POSTER_META = [
    ['Poster Tuyển sinh CNTT', 'TUYỂN SINH 2026', 'Khởi đầu sự nghiệp Công nghệ & Đồ họa'],
    ['Poster Hội thảo Thiết kế', 'VECTOR DESIGN DAY', 'Thực hành CorelDRAW & Sáng tạo số'],
    ['Poster Ngày hội STEM', 'STEM FESTIVAL', 'Khám phá Khoa học – Công nghệ – Kỹ thuật'],
    ['Poster Bảo vệ Môi trường', 'HÀNH TINH XANH', 'Chung tay giảm rác thải nhựa hôm nay'],
    ['Poster Đêm nhạc Học đường', 'MELODY NIGHT', 'Giai điệu tuổi trẻ & Sáng tạo 2026'],
    ['Poster Cuộc thi Lập trình', 'CODE ARENA', 'Đấu trường Thuật toán học sinh THPT'],
    ['Poster Triển lãm Mỹ thuật', 'ART & VECTOR', 'Không gian tác phẩm đồ họa học viên'],
    ['Poster Khai trương Cửa hàng', 'GRAND OPENING', 'Ưu đãi 30% tuần lễ ra mắt sản phẩm'],
    ['Poster Chiến dịch Đọc sách', 'NGÀY HỘI SÁCH', 'Mở trang sách – Mở tương lai tri thức'],
    ['Poster Giải chạy Thanh niên', 'GREEN MARATHON', 'Chạy vì sức khỏe & Cộng đồng bền vững']
  ];
  const BANNER_META = [
    ['Banner Khóa học CorelDRAW', 'LÀM CHỦ CORELDRAW', 'Từ cơ bản đến thiết kế in ấn chuyên nghiệp'],
    ['Banner Sự kiện Khai giảng', 'KHAI GIẢNG KHÓA MỚI', 'Ưu đãi học bổng dành cho học sinh – sinh viên'],
    ['Banner Website Công nghệ', 'PHÒNG LAB TRỰC TUYẾN', 'Thực hành đồ họa vector ngay trên trình duyệt'],
    ['Banner Khuyến mãi Mùa hè', 'SUMMER CREATIVE', 'Bộ 100 mẫu thiết kế chuẩn in ấn miễn phí'],
    ['Banner Livestream Hướng nghiệp', 'NGHỀ DESIGN 4.0', 'Giao lưu chuyên gia thương hiệu & bao bì'],
    ['Banner Tuyển thành viên CLB', 'GIA NHẬP CLB ĐỒ HỌA', 'Nơi kết nối đam mê sáng tạo & công nghệ'],
    ['Banner Hội chợ Sách & Học cụ', 'BACK TO SCHOOL', 'Hành trang sáng tạo cho năm học mới 2026'],
    ['Banner Cuộc thi Thiết kế Logo', 'LOGO CHALLENGE', 'Thử thách sáng tạo nhận diện thương hiệu'],
    ['Banner Thông báo Workshop', 'WORKSHOP IN ẤN', 'Bí quyết xuất PDF CMYK – Bleed – Crop Marks'],
    ['Banner Tri ân Thầy Cô 20/11', 'TRI ÂN NGƯỜI LÁI ĐÒ', 'Học viện CodeHub kính chúc quý Thầy Cô']
  ];
  const LABEL_META = [
    ['Tem tròn Trà Xanh Hữu Cơ', 'TRÀ XANH', 'NET 100G'],
    ['Nhãn chai Mật Ong Rừng', 'MẬT ONG RỪNG', '500 ML'],
    ['Tem tròn Cà Phê Arabica', 'ARABICA', '250 GRAM'],
    ['Nhãn chai Nước Ép Cam', 'FRESH ORANGE', '350 ML'],
    ['Tem tròn Bánh Thủ Công', 'HANDMADE', 'ORGANIC'],
    ['Nhãn hũ Hạt Điều Rang', 'HẠT ĐIỀU', '500 GRAM'],
    ['Tem tròn Mỹ Phẩm Thiên Nhiên', 'HERBAL CARE', '150 ML'],
    ['Nhãn chai Nước Suối Khoáng', 'PURE WATER', '500 ML'],
    ['Tem tròn Sticker CLB STEM', 'STEM CLUB', 'EST. 2026'],
    ['Nhãn hộp Mứt Đặc Sản', 'MỨT GỪNG', '300 GRAM']
  ];
  const CARD_WISH_META = [
    ['Thiệp Chúc Mừng Năm Mới', 'CHÚC MỪNG NĂM MỚI', 'An Khang – Thịnh Vượng – Vạn Sự Như Ý'],
    ['Thiệp Chúc Mừng Sinh Nhật', 'HAPPY BIRTHDAY', 'Chúc bạn một tuổi mới rực rỡ & hạnh phúc'],
    ['Thiệp Tri Ân 20/11', 'TRI ÂN THẦY CÔ', 'Kính chúc quý Thầy Cô sức khỏe & niềm vui'],
    ['Thiệp Mời Hội Thảo', 'THIỆP MỜI THAM DỰ', 'Trân trọng kính mời Quý khách tới dự sự kiện'],
    ['Thiệp Cảm Ơn Khách Hàng', 'XIN CHÂN THÀNH CẢM ƠN', 'Cảm ơn bạn đã tin tưởng đồng hành cùng chúng tôi'],
    ['Thiệp Chúc Mừng Tốt Nghiệp', 'CHÚC MỪNG TỐT NGHIỆP', 'Vững bước tương lai – Chinh phục ước mơ'],
    ['Thiệp Quốc Tế Phụ Nữ 8/3', 'CHÚC MỪNG 8/3', 'Gửi ngàn lời chúc yêu thương và tươi đẹp nhất'],
    ['Thiệp Giáng Sinh An Lành', 'MERRY CHRISTMAS', 'Chúc mùa lễ hội ấm áp bình an bên gia đình'],
    ['Thiệp Khai Trương Hồng Phát', 'KHAI TRƯƠNG HỒNG PHÁT', 'Chúc doanh nghiệp khởi đầu thuận lợi rực rỡ'],
    ['Thiệp Chúc Mừng Thành Tích', 'CHÚC MỪNG CHIẾN THẮNG', 'Ghi nhận nỗ lực xuất sắc và tinh thần sáng tạo']
  ];
  const PACK_META = [
    ['Khuôn hộp Trà Thảo Mộc', 'TRÀ THẢO MỘC'],
    ['Khuôn hộp Cà Phê Phin', 'CÀ PHÊ PHIN'],
    ['Khuôn hộp Bánh Quy Bơ', 'BÁNH QUY BƠ'],
    ['Khuôn hộp Mỹ Phẩm Serum', 'GREEN SERUM'],
    ['Khuôn hộp Quà Tặng STEM', 'STEM GIFT BOX'],
    ['Khuôn hộp Mật Ong Cao Cấp', 'HONEY GOLD'],
    ['Khuôn hộp Dược Phẩm', 'VITA HEALTH'],
    ['Khuôn hộp Sô-cô-la Thủ Công', 'CACAO ART'],
    ['Khuôn hộp Tinh Dầu Thiên Nhiên', 'PURE OIL'],
    ['Khuôn hộp Phụ Kiện Công Nghệ', 'TECH ACCESSORY']
  ];
  const INFO_META = [
    ['Infographic 4 Bước Thiết kế Logo', 'QUY TRÌNH 4 BƯỚC THIẾT KẾ LOGO'],
    ['Infographic Chuẩn Xuất In CMYK', '4 BƯỚC CHUẨN BỊ FILE IN AN TOÀN'],
    ['Infographic Lộ trình Học CorelDRAW', 'LỘ TRÌNH CHINH PHỤC ĐỒ HỌA VECTOR'],
    ['Infographic Quy tắc Phối màu', 'NGUYÊN TẮC PHỐI MÀU 60 – 30 – 10'],
    ['Infographic Phân biệt Vector & Bitmap', 'SO SÁNH VECTOR VÀ BITMAP'],
    ['Infographic An toàn Thông tin Số', '4 NGUYÊN TẮC AN TOÀN MẠNG'],
    ['Infographic Bảo vệ Môi trường', '4 HÀNH ĐỘNG SỐNG XANH MỖI NGÀY'],
    ['Infographic Quy trình Dựng Bao bì', '4 BƯỚC THIẾT KẾ KHUÔN BẾ HỘP'],
    ['Infographic Phương pháp Tự học', '4 BƯỚC HỌC TẬP HIỆU QUẢ CODEHUB'],
    ['Infographic Cấu trúc Bộ Nhận Diện', '4 TRỤ CỘT NHẬN DIỆN THƯƠNG HIỆU']
  ];
  const PATTERN_META = [
    'Họa tiết Lục giác Tổ ong', 'Họa tiết Chấm tròn Hiện đại', 'Họa tiết Ngôi sao Lễ hội', 'Họa tiết Ô vuông Bauhaus',
    'Họa tiết Hình học Bắc Âu', 'Họa tiết Sóng xanh Nhiệt đới', 'Họa tiết Tinh thể Công nghệ', 'Họa tiết Kim cương Sang trọng',
    'Họa tiết Lá xanh Hữu cơ', 'Họa tiết Bìa sổ CodeHub'
  ];
  const CUSTOM_META = [
    ['Áo thun CLB Công nghệ', 'CODEHUB TEAM'],
    ['Bảng hiệu Cửa hàng Cà phê', 'AROMA COFFEE'],
    ['Bìa Sổ tay Học viên', 'NOTEBOOK 2026'],
    ['Giấy Chứng nhận Hoàn thành', 'CERTIFICATE'],
    ['Thẻ Thành viên CLB', 'MEMBER PASS'],
    ['Voucher Ưu đãi 30%', 'VOUCHER 30%'],
    ['Menu Đồ uống Tối giản', 'DRINK MENU'],
    ['Vé mời Đêm nhạc', 'VIP TICKET'],
    ['Ảnh bìa Kênh Giáo dục', 'VECTOR ACADEMY'],
    ['Khung Portfolio Cá nhân', 'MY PORTFOLIO']
  ];

  const CORELDRAW_TEMPLATES = [];
  LOGO_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-logo-${i+1}`, cat: 'logo', title: m[0], desc: 'Mẫu logo vector có thể sửa biểu tượng, chữ và màu sắc.', doc: buildLogoDoc(i, m[0], m[1], m[2], PALETTES[i % PALETTES.length]) }));
  CARD_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-card-${i+1}`, cat: 'business-card', title: m[0], desc: 'Mẫu danh thiếp 90×55mm kèm khung an toàn Safe Zone.', doc: buildBusinessCardDoc(i, m[0], m[1], m[2], PALETTES[(i + 1) % PALETTES.length]) }));
  POSTER_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-poster-${i+1}`, cat: 'poster', title: m[0], desc: 'Mẫu poster khổ dọc chuẩn 3 tầng phân cấp thị giác.', doc: buildPosterDoc(i, m[0], m[1], m[2], PALETTES[(i + 2) % PALETTES.length]) }));
  BANNER_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-banner-${i+1}`, cat: 'banner', title: m[0], desc: 'Mẫu banner ngang tối ưu truyền thông sự kiện và web.', doc: buildBannerDoc(i, m[0], m[1], m[2], PALETTES[(i + 3) % PALETTES.length]) }));
  LABEL_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-label-${i+1}`, cat: 'label', title: m[0], desc: 'Mẫu tem nhãn tròn/ngang kèm đường cắt bế và mã vạch.', doc: buildLabelDoc(i, m[0], m[1], m[2], PALETTES[(i + 4) % PALETTES.length]) }));
  CARD_WISH_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-wish-${i+1}`, cat: 'greeting-card', title: m[0], desc: 'Mẫu thiệp chúc mừng cân đối có viền lùi Inside Contour.', doc: buildCardDoc(i, m[0], m[1], m[2], PALETTES[(i + 5) % PALETTES.length]) }));
  PACK_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-pack-${i+1}`, cat: 'packaging', title: m[0], desc: 'Mẫu khuôn bế hộp 4 mặt phân tách riêng Layer Dieline.', doc: buildPackagingDoc(i, m[0], m[1], PALETTES[(i + 6) % PALETTES.length]) }));
  INFO_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-info-${i+1}`, cat: 'infographic', title: m[0], desc: 'Mẫu infographic 4 giai đoạn căn hàng đều chuẩn xác.', doc: buildInfographicDoc(i, m[0], m[1], PALETTES[(i + 7) % PALETTES.length]) }));
  PATTERN_META.forEach((name, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-pat-${i+1}`, cat: 'pattern', title: name, desc: 'Mẫu họa tiết vector lặp ứng dụng nền bao bì và bìa sổ.', doc: buildPatternDoc(i, name, PALETTES[(i + 8) % PALETTES.length]) }));
  CUSTOM_META.forEach((m, i) => CORELDRAW_TEMPLATES.push({ id: `tpl-cust-${i+1}`, cat: 'custom', title: m[0], desc: 'Mẫu thiết kế đa dụng mở chỉnh sửa tự do trong Lab.', doc: buildCustomDoc(i, m[0], m[1], PALETTES[(i + 9) % PALETTES.length]) }));

  // ==========================================================================
  // 12 GUIDED INTERACTIVE PRACTICE PROJECTS (Section V.8)
  // ==========================================================================
  const CORELDRAW_PRACTICES = [
    {
      id: 'prac-1', title: '1. Thiết kế logo trường học', level: 'Cơ bản', templateId: 'tpl-logo-1',
      requirements: 'Dạng huy hiệu tròn hoặc khiên (Emblem), tối đa 3 màu chủ đạo, có biểu tượng tri thức và tên trường rõ ràng khi thu nhỏ.',
      steps: ['Vẽ vòng tròn/khiên chính làm khung ngoài và đường viền trong bằng Ellipse/Polygon.', 'Tạo biểu tượng trung tâm (ngôi sao/quyển sách/lục giác) và căn đồng tâm bằng Align C + E.', 'Thêm chữ tên trường uốn cong theo cung tròn (Fit Text to Path) và kiểm tra bản đơn sắc.'],
      spec: { minObjects: 5, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-2', title: '2. Thiết kế logo doanh nghiệp', level: 'Trung bình', templateId: 'tpl-logo-4',
      requirements: 'Logo dạng Combination Mark (Biểu tượng hình học + Tên thương hiệu + Tagline), căn thẳng trục ngang (Horizontal Lockup) với tỉ lệ cân đối.',
      steps: ['Dựng biểu tượng hình học bên trái bằng Polygon/Ellipse và phép toán Boolean (Weld/Trim/Intersect).', 'Đặt tên thương hiệu in đậm và Tagline nhỏ hơn bên phải.', 'Dùng Align căn thẳng hàng và kiểm tra khoảng trống an toàn Clear Space.'],
      spec: { minObjects: 5, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-3', title: '3. Thiết kế danh thiếp cá nhân', level: 'Cơ bản', templateId: 'tpl-card-1',
      requirements: 'Tỉ lệ chuẩn 90×55mm, có khung Safe Zone, đầy đủ Họ tên, Chức danh, SĐT, Email và Website thẳng hàng lề trái.',
      steps: ['Tạo nền danh thiếp và dải màu nhận diện thương hiệu trên Layer Nền.', 'Đặt logo nhỏ ở vùng nổi bật và nhập đầy đủ thông tin cá nhân trên Layer Văn bản.', 'Căn thẳng lề trái toàn bộ cột liên hệ và đảm bảo mọi chữ nằm gọn trong Safe Zone.'],
      spec: { minObjects: 6, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-4', title: '4. Thiết kế poster tuyển sinh', level: 'Trung bình', templateId: 'tpl-poster-1',
      requirements: 'Khổ dọc phân cấp 3 tầng rõ rệt: Nhãn & Tiêu đề lớn – Hình ảnh/Đồ họa trung tâm – Hộp thời gian & Nút CTA nổi bật.',
      steps: ['Tạo nền chuyển sắc Linear Gradient xanh navy – xanh ngọc.', 'Dựng tiêu đề lớn tương phản cao, đồ họa trung tâm và hộp thông tin thời gian.', 'Tạo nút "ĐĂNG KÝ NGAY" bằng màu nhấn 10% (cam/vàng) có bo góc mềm.'],
      spec: { minObjects: 7, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-5', title: '5. Thiết kế banner sự kiện', level: 'Cơ bản', templateId: 'tpl-banner-1',
      requirements: 'Bố cục ngang chia 2 vùng Trái (Tiêu đề + Mô tả + CTA) và Phải (Đồ họa điểm nhấn), phối màu 60–30–10.',
      steps: ['Tạo khung banner ngang nền tối hoặc chuyển sắc hiện đại.', 'Sắp xếp nhãn sự kiện, tiêu đề đậm, mô tả ngắn và nút CTA bên trái thẳng mép.', 'Tạo khối đồ họa hình học cân bằng không gian phía bên phải.'],
      spec: { minObjects: 6, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-6', title: '6. Thiết kế thiệp chúc mừng', level: 'Cơ bản', templateId: 'tpl-wish-1',
      requirements: 'Khung thiệp cân đối, có đường viền lùi Inside Contour nét đứt, họa tiết trang trí và lời chúc rõ đẹp tiếng Việt.',
      steps: ['Dựng khung thiệp chính và khung viền trang trí nét đứt lùi đều 4 cạnh.', 'Thêm họa tiết ngôi sao/hoa văn ở đỉnh thiệp làm điểm nhấn.', 'Trình bày lời chúc chính, lời nhắn và chữ ký căn giữa trục dọc hoàn hảo.'],
      spec: { minObjects: 5, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-7', title: '7. Thiết kế tem nhãn sản phẩm', level: 'Trung bình', templateId: 'tpl-label-2',
      requirements: 'Tem nhãn rõ 3 vùng thông tin (Thành phần – Mặt chính diện – Mã vạch nền trắng) hoặc tem tròn có đường cắt bế CutContour.',
      steps: ['Dựng khung nhãn kèm đường viền cắt bế rõ ràng.', 'Tạo mảng chính diện nổi bật tên sản phẩm và khối lượng tịnh.', 'Bổ sung vùng thành phần bên trái và ô nền trắng chứa mã vạch đen chuẩn tương phản bên phải.'],
      spec: { minObjects: 6, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-8', title: '8. Thiết kế bao bì hộp', level: 'Nâng cao', templateId: 'tpl-pack-1',
      requirements: 'Phân tách riêng Layer khuôn bế Dieline (nét liền đỏ đường cắt, nét đứt xanh đường gấp) với Layer đồ họa 4 mặt hộp.',
      steps: ['Tạo Layer "Dieline" trên cùng vẽ 4 mặt thân hộp, tai dán keo và nắp gài trên/dưới.', 'Phân biệt chính xác nét liền (Cut) và nét đứt (Fold) trên Layer Dieline.', 'Thiết kế đồ họa mặt trước, mặt sau có mã vạch trên Layer bên dưới và kiểm tra Bleed.'],
      spec: { minObjects: 8, requireText: true, minLayers: 3 }
    },
    {
      id: 'prac-9', title: '9. Thiết kế áo thun', level: 'Trung bình', templateId: 'tpl-cust-1',
      requirements: 'Đồ họa vector mảng phẳng tối đa 3 màu nổi bật trên nền tối, chữ nghệ thuật rõ nét (có thể dùng Extrude hoặc Contour) không dính nền trắng thừa.',
      steps: ['Tạo phom nền áo tối màu trên Layer Nền và khóa lại.', 'Thiết kế cụm biểu tượng + Typography mạnh mẽ đặt giữa ngực áo.', 'Áp dụng hiệu ứng Extrude hoặc viền nổi tạo điểm nhấn in ấn sắc nét.'],
      spec: { minObjects: 5, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-10', title: '10. Thiết kế bảng hiệu', level: 'Trung bình', templateId: 'tpl-cust-2',
      requirements: 'Khung ngang siêu tương phản, tên thương hiệu thật lớn dễ đọc từ xa, có ngành hàng chính và dòng địa chỉ/hotline gọn dưới đáy.',
      steps: ['Dựng khung bảng hiệu tỉ lệ ngang rộng nền đậm (xanh navy hoặc xanh lá đậm).', 'Đặt logo bên trái và tên cửa hàng cực đậm cỡ lớn ở trung tâm.', 'Thêm thanh chân biển ghi địa chỉ và số hotline rõ ràng dễ đọc.'],
      spec: { minObjects: 5, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-11', title: '11. Thiết kế infographic', level: 'Nâng cao', templateId: 'tpl-info-1',
      requirements: 'Trình bày quy trình 4 bước rõ ràng với số thứ tự lớn, trục kết nối, 4 thẻ nội dung căn đều nhau bằng Distribute.',
      steps: ['Đặt tiêu đề lớn ở đỉnh trang và vẽ trục ngang kết nối 4 mốc giai đoạn.', 'Tạo 4 vòng tròn đánh số 01–04 và 4 thẻ nội dung bên dưới căn thẳng hàng.', 'Sử dụng Distribute Horizontally để khoảng cách 4 thẻ đều nhau tuyệt đối.'],
      spec: { minObjects: 10, requireText: true, minLayers: 2 }
    },
    {
      id: 'prac-12', title: '12. Thiết kế bộ nhận diện thương hiệu', level: 'Nâng cao', templateId: 'tpl-logo-1',
      requirements: 'Tổng hợp Logo + Bảng 3 ô màu thương hiệu + Bộ chữ + Ít nhất 1 ấn phẩm ứng dụng (Danh thiếp/Thẻ) đồng bộ 100% trên 3 Layer sạch.',
      steps: ['Tạo 3 Layer chuẩn (Nền – Đồ họa – Văn bản) và chốt 3 mã màu thương hiệu.', 'Thiết kế cụm Logo hoàn chỉnh ở nửa trên và 3 ô quy chuẩn màu bên cạnh.', 'Triển khai mẫu Danh thiếp hoặc Thẻ thành viên đồng bộ ở nửa dưới và chạy kiểm tra kỹ thuật.'],
      spec: { minObjects: 8, requireText: true, minLayers: 3 }
    }
  ];

  // Lightweight SVG Thumbnail Generator for Template Gallery cards
  function renderTemplateThumb(tpl) {
    const d = tpl.doc;
    const items = (d.objects || []).slice(0, 18).map(o => {
      const f = o.fillType === 'none' ? 'none' : (o.fill || '#10B981');
      const st = o.strokeWidth > 0 && o.stroke !== 'none' ? ` stroke="${o.stroke}" stroke-width="${o.strokeWidth}"${o.strokeDash === 'dashed' ? ' stroke-dasharray="10,6"' : ''}` : '';
      const op = o.opacity != null && o.opacity < 1 ? ` opacity="${o.opacity}"` : '';
      if (o.type === 'rect') return `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="${o.rx || 0}" fill="${f}"${st}${op}/>`;
      if (o.type === 'ellipse') return `<ellipse cx="${o.x + o.w / 2}" cy="${o.y + o.h / 2}" rx="${o.w / 2}" ry="${o.h / 2}" fill="${f}"${st}${op}/>`;
      if ((o.type === 'polygon' || o.type === 'star') && global.CodeHubVectorBool) {
        const rings = global.CodeHubVectorBool.shapeToRings(o);
        if (rings.length) return `<polygon points="${rings[0].map(p => `${p[0].toFixed(0)},${p[1].toFixed(0)}`).join(' ')}" fill="${f}"${st}${op}/>`;
      }
      if (o.type === 'line') return `<line x1="${o.x}" y1="${o.y}" x2="${o.x2}" y2="${o.y2}" stroke="${o.stroke || '#06B6D4'}" stroke-width="${o.strokeWidth || 2}"${o.strokeDash === 'dashed' ? ' stroke-dasharray="8,5"' : ''}/>`;
      if (o.type === 'text') return `<text x="${o.x}" y="${o.y}" fill="${f}" font-size="${o.fontSize || 24}" font-weight="${o.fontWeight || '800'}" font-family="Be Vietnam Pro, sans-serif">${String(o.text || '').replace(/</g, '&lt;')}</text>`;
      return '';
    }).join('');
    return `<svg viewBox="0 0 ${d.docWidth} ${d.docHeight}" class="w-full h-full block"><rect width="${d.docWidth}" height="${d.docHeight}" fill="${d.bgColor || '#0F172A'}"/>${items}</svg>`;
  }

  global.CORELDRAW_TEMPLATE_CATEGORIES = TEMPLATE_CATEGORIES;
  global.CORELDRAW_TEMPLATES = CORELDRAW_TEMPLATES;
  global.CORELDRAW_PRACTICES = CORELDRAW_PRACTICES;
  global.renderCorelTemplateThumb = renderTemplateThumb;
})(window);
