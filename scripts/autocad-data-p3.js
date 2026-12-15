/**
 * AutoCAD Course Data - Part 3 (Chapters 11 to 15, Lessons 41 to 60)
 * Học Viện CodeHub - Chương trình AutoCAD từ Cơ bản đến Nâng cao
 * Gồm: Điện & Nước, AutoCAD 3D cơ bản, Hiệu chỉnh 3D, Trình bày & Xuất bản vẽ, Dự án thực hành tổng hợp.
 */
(function (root) {
  'use strict';

  const AUTOCAD_CHAPTERS_P3 = [
    { id: 11, title: 'CHƯƠNG 11. BẢN VẼ ĐIỆN VÀ NƯỚC', icon: 'fa-bolt', color: 'yellow', desc: 'Ký hiệu điện dân dụng chuẩn IEC/TCVN, triển khai sơ đồ điện chiếu sáng/ổ cắm, sơ đồ cấp thoát nước và bản vẽ tổng hợp MEP.' },
    { id: 12, title: 'CHƯƠNG 12. THIẾT KẾ AUTOCAD 3D CƠ BẢN', icon: 'fa-cube', color: 'blue', desc: 'Làm chủ không gian Oxyz, hệ tọa độ UCS, tạo khối cơ bản BOX/SPHERE/CYLINDER/CONE, EXTRUDE, PRESSPULL, REVOLVE, SWEEP, LOFT.' },
    { id: 13, title: 'CHƯƠNG 13. HIỆU CHỈNH MÔ HÌNH 3D', icon: 'fa-cubes', color: 'orange', desc: 'Thực hiện phép toán Boolean (UNION, SUBTRACT, INTERSECT), 3DMOVE/3DROTATE, quan sát bằng ORBIT/ViewCube, vật liệu và ánh sáng.' },
    { id: 14, title: 'CHƯƠNG 14. TRÌNH BÀY VÀ XUẤT BẢN VẼ', icon: 'fa-print', color: 'cyan', desc: 'Phân biệt Model Space & Paper Space, tạo Layout & Viewport đúng tỷ lệ, khung tên chuẩn khổ giấy và xuất bản vẽ PDF, DXF, SVG, PNG.' },
    { id: 15, title: 'CHƯƠNG 15. DỰ ÁN THỰC HÀNH TỔNG HỢP', icon: 'fa-trophy', color: 'emerald', desc: 'Hoàn thiện 4 dự án thực tế: Chi tiết cơ khí, Mặt bằng nhà ở, Mô hình nội thất 3D và Đồ án cuối khóa đánh giá năng lực toàn diện.' }
  ];

  const AUTOCAD_LESSONS_P3 = [
    // ==================== CHƯƠNG 11 ====================
    {
      id: 41, chapterId: 11, title: 'Bài 41. Ký hiệu điện dân dụng',
      labMode: '2d', labPreset: 'ex-electrical', diagram: 'mep-elec-symbols',
      objectives: [
        'Nhận diện và vẽ đúng bộ ký hiệu thiết bị điện dân dụng theo tiêu chuẩn TCVN 1613 / IEC 60617.',
        'Phân biệt ký hiệu các nhóm thiết bị: Nguồn & Tủ điện (CB/Aptomat), Thiết bị chiếu sáng (đèn âm trần, đèn tuýp, đèn tường), Điều khiển (công tắc 1 cực, 2 cực, đảo chiều) và Ổ cắm (đơn, đôi, chống nước).',
        'Hiểu cách tổ chức Layer màu sắc riêng cho các mạch điện (Chiếu sáng, Ổ cắm, Điều hòa, Tiếp địa).'
      ],
      coreKnowledge: [
        '<strong>Bộ ký hiệu điện dân dụng chuẩn hóa cần thuộc lòng:</strong><br/>• <strong>Tủ điện phân phối (DB / TĐ):</strong> Hình chữ nhật chia chéo, tô đặc 1 nửa tam giác.<br/>• <strong>Bóng đèn chiếu sáng (Downlight / Đèn trần):</strong> Vòng tròn có dấu chữ <code>X</code> bên trong (hoặc vòng tròn trắng kèm ký hiệu công suất W).<br/>• <strong>Đèn ống huỳnh quang / LED tuýp:</strong> Đoạn thẳng dày (hoặc hình chữ nhật dài) có hai vạch chặn ở hai đầu.<br/>• <strong>Công tắc 1 cực / 2 cực / 3 cực:</strong> Vòng tròn nhỏ + cần nghiêng 60° + số vạch móc tương ứng số cực (1 móc, 2 móc, 3 móc). Công tắc cầu thang (đảo chiều) có 2 móc đối ngược.<br/>• <strong>Ổ cắm điện đơn / đôi:</strong> Nửa vòng tròn úp vào tường kèm 1 (hoặc 2) đường chấu thẳng vuông góc (thêm chữ <code>WP</code> nếu chống nước trong WC/ban công).<br/>• <strong>Quạt trần / Điều hòa:</strong> Vòng tròn có 2 cánh elip đối xứng (quạt trần); hình chữ nhật ghi chữ <code>AC</code> hoặc <code>ML</code> (máy lạnh).',
        '<strong>Quy chuẩn cao độ lắp đặt thiết bị điện (ghi chú bắt buộc):</strong> Công tắc đèn cao <code>+1.200 m</code> (ngang tầm tay mở cửa); Ổ cắm phòng khách/ngủ cao <code>+0.300 – 0.400 m</code>; Ổ cắm mặt bếp cao <code>+1.100 m</code>; Tủ điện cao <code>+1.500 m</code>.'
      ],
      commands: [
        { cmd: 'CIRCLE / LINE / ARC', alias: 'C / L / A', desc: 'Dựng hình học các ký hiệu thiết bị điện chuẩn tỷ lệ' },
        { cmd: 'DONUT', alias: 'DO', desc: 'Tạo chấm tròn đặc cho mối nối rẽ nhánh và tâm công tắc' },
        { cmd: 'BLOCK', alias: 'B', desc: 'Đóng gói từng ký hiệu điện trên Layer 0 để thống kê khối lượng tự động' }
      ],
      syntaxDetails: [
        { cmd: 'Phân màu Layer bản vẽ Điện chuẩn MEP', syntax: 'EL_ChieuSang (Vàng/Cam) | EL_OCam (Đỏ/Hồng) | EL_DieuHoa (Xanh dương) | EL_TiepDia (Xanh lá nét chấm gạch)', detail: 'Phân màu khác nhau giúp không bao giờ đấu nhầm dây chiếu sáng (1.5 mm²) sang mạch ổ cắm công suất lớn (2.5 mm²)!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, chuyển sang Layer <code>Dien_Nuoc</code>.',
        'Bước 2: Vẽ lần lượt 4 ký hiệu chuẩn: Tủ điện (REC + LINE chéo + HATCH SOLID), Đèn trần (CIRCLE + 2 LINE chéo chữ X), Công tắc 1 cực (CIRCLE + LINE 60° + móc), Ổ cắm đôi (ARC 180° + 2 LINE chấu).',
        'Bước 3: Thêm nhãn TEXT rõ ràng (DB, Đ1, CT1, OC1) ngay bên cạnh mỗi ký hiệu.'
      ],
      interactiveHint: 'Mở Bài thực hành #6 (Sơ đồ điện dân dụng) trên AutoCAD Lab để vẽ trực tiếp bộ ký hiệu điện và nối dây dẫn đúng chuẩn!',
      example: 'Trong thiết kế điện cho một phòng ngủ: công tắc 1 cực đặt ngay bên phía tay nắm mở cửa ở độ cao +1.2 m để bước vào là bật đèn ngay; 2 ổ cắm đôi đặt hai bên đầu giường cao +0.6 m cho sạc điện thoại và đèn ngủ; tất cả đều có chú giải rõ trong Bảng Legend.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ bộ 4 ký hiệu điện dân dụng chuẩn (Tủ điện, Bóng đèn, Công tắc đơn, Ổ cắm đôi) trên AutoCAD Lab.' },
        { level: 'Trung bình', task: 'Lập bảng quy định cao độ lắp đặt tiêu chuẩn (mm) cho 6 thiết bị: Tủ điện tổng, Công tắc đèn, Ổ cắm thường, Ổ cắm bàn bếp, Bình nóng lạnh, Đèn gương WC.' },
        { level: 'Nâng cao', task: 'Phân biệt ký hiệu và mục đích sử dụng giữa dây đi âm trần (nét liền cong) và dây đi âm sàn (nét đứt) trên bản vẽ điện.' }
      ],
      quizzes: [
        { q: 'Ký hiệu một hình chữ nhật chia đôi theo đường chéo và tô đặc đen một nửa tam giác biểu thị thiết bị điện nào?', opts: ['Ổ cắm điện', 'Tủ điện phân phối (Distribution Board – DB)', 'Quạt hút gió', 'Đèn chùm'], ans: 1, exp: 'Hình chữ nhật chia chéo nửa đen nửa trắng là ký hiệu quốc tế của Tủ điện phân phối.' },
        { q: 'Độ cao lắp đặt tiêu chuẩn của CÔNG TẮC ĐÈN tính từ mặt sàn hoàn thiện trong nhà ở dân dụng là bao nhiêu?', opts: ['+0.300 m', '+1.200 m (ngang tầm tay tự nhiên khi mở cửa)', '+2.500 m', '+0.100 m'], ans: 1, exp: 'Công tắc đặt ở độ cao khoảng 1.15–1.25 m (tiêu chuẩn 1.2 m) rất thuận tiện thao tác.' },
        { q: 'Độ cao lắp đặt tiêu chuẩn của Ổ CẮM ĐIỆN thông thường trong phòng khách/phòng ngủ (tránh ngập nước lau nhà và gọn thẩm mỹ) là khoảng bao nhiêu?', opts: ['+0.300 – 0.400 m', '+2.200 m', '+0.050 m sát sàn', '+1.800 m'], ans: 0, exp: 'Ổ cắm phổ thông đặt cách sàn 300–400 mm đảm bảo an toàn khi lau sàn và dễ cắm thiết bị.' },
        { q: 'Khi lắp công tắc điều khiển đèn cho một căn phòng, vị trí đặt công tắc hợp lý nhất là ở đâu?', opts: ['Phía sau cánh cửa (bị cánh cửa che khuất khi mở)', 'Bên phía tay nắm cửa (đối diện bản lề), cách mép khuôn cửa 150–200 mm', 'Ở góc xa cửa ra vào nhất', 'Trên trần nhà'], ans: 1, exp: 'Đặt công tắc bên phía mở tay nắm giúp người bước vào bật đèn ngay tức thì mà không phải đi vòng qua cánh cửa.' },
        { q: 'Trên ký hiệu ổ cắm điện, chữ viết tắt "WP" (Weatherproof / Waterproof) đi kèm có ý nghĩa gì?', opts: ['Ổ cắm công suất yếu', 'Ổ cắm có nắp che chống nước/chống ẩm (dùng cho khu vực WC, ban công, ngoài trời)', 'Ổ cắm không có tiếp địa', 'Ổ cắm gắn trần'], ans: 1, exp: 'WP chỉ ổ cắm có nắp đậy chống bắn nước (thường chuẩn IP44–IP55) cho khu vực ẩm ướt.' },
        { q: 'Trong sơ đồ mặt bằng điện, ký hiệu công tắc đảo chiều (cầu thang – bật tầng 1 tắt tầng 2) khác công tắc 1 cực ở điểm nào?', opts: ['Không có vòng tròn', 'Có hai nhánh móc hướng ngược nhau (hoặc ký hiệu chữ S2/2-way)', 'Vẽ bằng hình vuông', 'Tô đặc màu đen'], ans: 1, exp: 'Công tắc 2 chiều (đảo chiều) có hai vạch móc đối xứng nhau biểu diễn 2 tiếp điểm chuyển mạch.' },
        { q: 'Tiết diện dây đồng bọc nhựa tiêu chuẩn thường dùng cho mạch ĐÈN CHIẾU SÁNG và mạch Ổ CẮM dân dụng lần lượt là bao nhiêu?', opts: ['0.5 mm² và 0.75 mm²', '1.5 mm² (chiếu sáng) và 2.5 mm² (ổ cắm)', '10 mm² và 16 mm²', 'Giống nhau 0.25 mm²'], ans: 1, exp: 'Tiêu chuẩn an toàn điện dân dụng: dây chiếu sáng ≥ 1.5 mm², dây ổ cắm ≥ 2.5 mm², dây cấp điều hòa/bếp từ ≥ 4.0 mm².' },
        { q: 'Ký hiệu nét dây nối điện vẽ dạng ĐƯỜNG CONG MỀM (ARC/SPLINE) trên mặt bằng kiến trúc nhằm mục đích gì?', opts: ['Vì thợ điện đi dây cong ngoài thực tế', 'Để mắt người đọc phân biệt ngay lập tức dây dẫn điện với các nét tường và đồ nội thất vốn toàn là đường thẳng', 'Để tốn ít mực in', 'Do quy định thẩm mỹ'], ans: 1, exp: 'Dùng cung cong (ARC/SPLINE) giúp đường điện nổi bật tách bạch hoàn toàn khỏi mạng lưới đường thẳng của tường và nội thất.' },
        { q: 'Ký hiệu "2×1.5 + 1×1.5E" ghi trên đường dây mạch chiếu sáng có ý nghĩa gì?', opts: ['2 bóng đèn và 1 công tắc', '2 dây cấp nguồn (pha + trung tính) tiết diện 1.5 mm² và 1 dây nối đất bảo vệ (E – Earth) 1.5 mm²', 'Dài 1.5 mét', 'Điện áp 1.5 Volt'], ans: 1, exp: 'Chữ E (Earth/PE) là dây tiếp địa an toàn chống giật (thường vỏ sọc vàng–xanh lá).' },
        { q: 'Ký hiệu vòng tròn có 3 vạch gạch ngắn song song hoặc chữ "CB" / "MCB" biểu thị thiết bị bảo vệ nào?', opts: ['Bóng đèn', 'Aptomat (Thiết bị đóng cắt bảo vệ quá tải & ngắn mạch)', 'Quạt thông gió', 'Chuông cửa'], ans: 1, exp: 'MCB (Miniature Circuit Breaker – Aptomat) tự động ngắt mạch khi xảy ra quá tải hoặc chập điện.' }
      ],
      summary: 'Nắm vững hệ thống ký hiệu điện chuẩn IEC/TCVN, quy chuẩn cao độ lắp đặt (+1.2m công tắc, +0.3–0.4m ổ cắm), tiết diện dây an toàn và quy tắc tách Layer màu riêng cho từng hệ thống mạch.'
    },
    {
      id: 42, chapterId: 11, title: 'Bài 42. Vẽ sơ đồ điện',
      labMode: '2d', labPreset: 'ex-electrical', diagram: 'mep-elec-plan',
      objectives: [
        'Phân biệt hai loại bản vẽ điện cốt lõi: Sơ đồ mặt bằng bố trí điện (Lighting & Power Layout) và Sơ đồ nguyên lý một sợi tủ điện (Single-Line Diagram).',
        'Thực hành triển khai bản vẽ mặt bằng chiếu sáng và ổ cắm trên nền mặt bằng kiến trúc mờ (XREF/Layer mờ).',
        'Hoàn thiện Bài thực hành #6 (Sơ đồ điện dân dụng) trên AutoCAD Lab và tự kiểm tra bằng hệ thống chấm điểm.'
      ],
      coreKnowledge: [
        '<strong>Quy trình 5 bước triển khai Bản vẽ Mặt bằng Điện chuyên nghiệp:</strong><br/>1) <em>Chuẩn bị nền kiến trúc mờ:</em> Chuyển toàn bộ nét tường, cửa, nội thất sang màu xám nhạt (Color 8/9) và <strong>khóa (Lock) Layer nền</strong> để không vô tình làm xê dịch tường nhà.<br/>2) <em>Tách riêng 2 bản vẽ:</em> Bản vẽ <strong>Mặt bằng Chiếu sáng</strong> riêng (đèn, công tắc, quạt) và <strong>Mặt bằng Ổ cắm & Điều hòa</strong> riêng để không bị rối dây chằng chịt!<br/>3) <em>Bố trí thiết bị hợp lý:</em> Căn đều khoảng cách đèn âm trần theo lưới đối xứng của phòng (vd: lưới 2×2 hoặc 2×3 đèn), đặt công tắc ngay cửa ra vào, đặt ổ cắm theo vị trí tivi, bàn học, đầu giường, bếp.<br/>4) <em>Đi dây nối thiết bị bằng <code>ARC</code> / <code>SPLINE</code>:</em> Nối các đèn cùng 1 lộ về công tắc điều khiển (ghi mã lộ như <code>L1, L2</code>), rồi kéo đường dẫn mũi tên về tủ điện tổng <code>DB</code>.<br/>5) <em>Vẽ Sơ đồ nguyên lý 1 sợi (Single-Line Diagram):</em> Thể hiện rõ Aptomat tổng (vd: 40A), Aptomat chống giật (RCBO/ELCB 30mA), và các nhánh con (Chiếu sáng 10A, Ổ cắm 16A/20A, Bình nóng lạnh 20A, Bếp từ 32A).'
      ],
      commands: [
        { cmd: 'ARC / SPLINE', alias: 'A / SPL', desc: 'Vẽ đường dây dẫn điện cong mềm nối đèn – công tắc – tủ điện' },
        { cmd: 'LAYER (Lock + Color 8)', alias: 'LA', desc: 'Làm mờ và khóa nền mặt bằng kiến trúc để làm nổi bật nét điện' },
        { cmd: 'ARRAY', alias: 'AR', desc: 'Bố trí lưới đèn âm trần (2×2, 2×3) cân đối đều đẹp trong trần phòng' }
      ],
      syntaxDetails: [
        { cmd: 'Vẽ dây điện nối 3 bóng đèn về công tắc', syntax: 'Chọn Layer Dien_Nuoc → Lệnh ARC nối Đèn 1 → Đèn 2 → Đèn 3 → Công tắc CT1 → Vẽ mũi tên về Tủ điện DB kèm nhãn "L1 (2×1.5)"', detail: 'Tất cả các đèn có chung mã <code>a</code> sẽ cùng sáng/tắt khi bấm công tắc mang mã <code>a</code>.' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Bài thực hành #6: Sơ đồ điện dân dụng</strong>.',
        'Bước 2: Chọn Layer <code>Dien_Nuoc</code>, đặt Tủ điện DB, 2 Bóng đèn chiếu sáng (có chữ X), 1 Công tắc điều khiển và 1 Ổ cắm điện.',
        'Bước 3: Vẽ đường dây dẫn nối từ Tủ điện → Công tắc → 2 Bóng đèn và nhánh riêng từ Tủ điện → Ổ cắm.',
        'Bước 4: Nhấn <strong>Kiểm tra bài vẽ</strong> để hệ thống xác nhận đủ các phần tử và kết nối cơ bản.'
      ],
      interactiveHint: 'Hãy thực hành trực tiếp Bài tập #6 (Sơ đồ điện dân dụng) trên AutoCAD Lab ngay trong trình duyệt!',
      example: 'Một căn hộ 2 phòng ngủ dùng tủ điện DB có: MCB tổng 40A → 1 RCCB chống giật 40A/30mA → 5 nhánh MCB con: L1 Chiếu sáng (10A, dây 1.5), P1 Ổ cắm phòng khách+ngủ (16A, dây 2.5), P2 Ổ cắm bếp (20A, dây 2.5), AC1–2 Điều hòa (16A, dây 2.5), WH Bình nóng lạnh (20A, dây 2.5).',
      exercises: [
        { level: 'Cơ bản', task: 'Hoàn thành Bài thực hành #6 (Sơ đồ điện dân dụng) trên AutoCAD Lab đạt 100%.' },
        { level: 'Trung bình', task: 'Vẽ mặt bằng bố trí chiếu sáng cho một phòng học rộng 6000×8000 mm gồm 6 bóng đèn LED bố trí lưới 2×3 chia thành 2 lộ công tắc riêng (3 đèn gần bảng + 3 đèn phía sau).' },
        { level: 'Nâng cao', task: 'Vẽ Sơ đồ nguyên lý một sợi (Single-Line Diagram) cho tủ điện căn hộ gồm 1 Aptomat tổng 40A và 4 nhánh con (Chiếu sáng 10A, Ổ cắm 16A, Điều hòa 16A, Bếp từ 32A).' }
      ],
      quizzes: [
        { q: 'Tại sao kỹ sư điện luôn làm MỜ (màu xám nhạt) và KHÓA (Lock) toàn bộ nền mặt bằng kiến trúc trước khi vẽ sơ đồ điện?', opts: ['Để xóa bớt tường', 'Để các đường dây và ký hiệu điện nổi bật rõ ràng khi in, đồng thời không vô tình xê dịch tường nhà khi chỉnh dây', 'Vì luật bắt buộc màu xám', 'Để máy tính đỡ nóng'], ans: 1, exp: 'Nền kiến trúc mờ giúp sơ đồ điện trở thành nhân vật chính nổi bật; khóa Layer tránh sai lệch kích thước kiến trúc.' },
        { q: 'Vì sao trong hồ sơ thiết kế điện chuyên nghiệp, người ta thường tách "Mặt bằng chiếu sáng" và "Mặt bằng ổ cắm" thành 2 bản vẽ riêng biệt?', opts: ['Để in tốn nhiều giấy hơn', 'Để tránh các đường dây chiếu sáng và ổ cắm chồng chéo rối mắt, dễ thi công và kiểm tra riêng từng hệ thống', 'Vì hai hệ thống dùng điện áp khác nhau', 'Không cần tách'], ans: 1, exp: 'Tách riêng chiếu sáng và ổ cắm giúp mỗi bản vẽ cực kỳ thông thoáng, rõ ràng cho thợ điện thi công.' },
        { q: 'Sơ đồ nguyên lý một sợi (Single-Line Diagram) của tủ điện thể hiện những thông tin quan trọng nào?', opts: ['Vị trí chính xác ổ cắm trên tường', 'Cấu trúc phân nhánh từ nguồn tổng qua các Aptomat (dòng định mức A), thiết bị chống giật (RCBO/ELCB), cỡ dây dẫn và công suất từng lộ', 'Màu sơn tường phòng', 'Kích thước cửa ra vào'], ans: 1, exp: 'Sơ đồ 1 sợi thể hiện toàn bộ logic cấp nguồn, bảo vệ quá tải/chống giật và phân tải của hệ thống điện.' },
        { q: 'Trên mặt bằng chiếu sáng, để biết công tắc nào điều khiển nhóm đèn nào khi một phòng có nhiều đèn, kỹ sư dùng cách đánh dấu nào?', opts: ['Ghi chữ cái hoặc mã nhóm giống nhau (vd: nhóm a, nhóm b) cạnh cả công tắc lẫn các bóng đèn tương ứng và vẽ dây nối', 'Tô màu giống nhau không cần chữ', 'Để thợ điện tự đoán', 'Chỉ lắp 1 công tắc cho cả nhà'], ans: 0, exp: 'Ký hiệu cặp mã chữ cái (a–a, b–b) kèm đường nối giúp xác định chính xác tuyệt đối đèn nào nối với công tắc nào.' },
        { q: 'Thiết bị nào trong tủ điện có chức năng tự động ngắt điện cực nhanh khi phát hiện dòng rò (người chạm phải dây điện hoặc rò điện bình nóng lạnh)?', opts: ['Công tắc 1 cực', 'Aptomat chống giật (RCCB / RCBO / ELCB dòng rò 30 mA)', 'Ổ cắm đơn', 'Bóng đèn LED'], ans: 1, exp: 'RCCB/RCBO 30 mA là thiết bị an toàn bắt buộc để bảo vệ tính mạng con người khỏi tai nạn điện giật.' },
        { q: 'Trong sơ đồ điện dân dụng, mạch cấp điện cho Bình nóng lạnh hoặc Bếp từ công suất lớn cần thiết kế như thế nào?', opts: ['Đấu chung vào mạch bóng đèn chiếu sáng', 'Kéo một lộ dây riêng biệt có Aptomat bảo vệ riêng trực tiếp từ tủ điện DB', 'Dùng dây 0.5 mm² cho tiết kiệm', 'Không cần Aptomat'], ans: 1, exp: 'Thiết bị công suất lớn (> 2000 W) bắt buộc đi dây tiết diện lớn riêng biệt và có CB/RCBO độc lập.' },
        { q: 'Khi bố trí 6 đèn âm trần cho phòng hình chữ nhật kích thước 4000×6000 mm theo lưới 2×3 đều đẹp, khoảng cách hợp lý từ hàng đèn ngoài đến tường bằng bao nhiêu so với khoảng cách giữa hai đèn?', opts: ['Bằng một nửa (1/2) khoảng cách giữa hai đèn liên tiếp', 'Bằng gấp đôi khoảng cách giữa hai đèn', 'Sát dính vào tường (0 mm)', 'Ngẫu nhiên'], ans: 0, exp: 'Quy tắc chiếu sáng chuẩn: khoảng cách đèn–tường = 1/2 khoảng cách đèn–đèn giúp phân bố độ rọi (Lux) đều khắp phòng.' },
        { q: 'Đường dây điện đi âm trong sàn (hoặc đi ngầm dưới đất) thường được phân biệt với dây đi âm trần bằng kiểu nét nào?', opts: ['Dây trần nét liền cong; dây âm sàn nét đứt (Dashed)', 'Cả hai đều không vẽ', 'Dây âm sàn vẽ nét chấm chấm màu trắng', 'Không phân biệt'], ans: 0, exp: 'Quy ước MEP: nét liền chỉ dây đi trên trần, nét đứt chỉ dây đi dưới sàn để thợ thi công đặt ống luồn đúng giai đoạn.' },
        { q: 'Ký hiệu "PVC Ø20" ghi chú cạnh đường dây điện trên bản vẽ có ý nghĩa là gì?', opts: ['Đường kính dây đồng 20 mm', 'Dây điện được luồn bảo vệ bên trong ống nhựa PVC chống cháy đường kính ngoài 20 mm', '20 sợi dây điện', 'Chiều dài 20 m'], ans: 1, exp: 'PVC Ø20 (hoặc HDPE Ø20) là ống gen cứng/mềm bảo vệ dây điện đi âm tường, âm trần.' },
        { q: 'Vì sao khi vẽ sơ đồ điện dân dụng trong AutoCAD, mỗi thiết bị (đèn, công tắc, ổ cắm) nên được tạo thành Block chuẩn?', opts: ['Để vẽ chậm hơn', 'Để đảm bảo ký hiệu đồng nhất 100%, dễ di chuyển/xoay và dùng lệnh BCOUNT đếm chính xác tổng số thiết bị lập dự toán vật tư', 'Vì không vẽ được bằng LINE', 'Để tăng kích thước tệp'], ans: 1, exp: 'Block giúp bản vẽ sạch đẹp và tự động hóa việc bóc tách khối lượng vật tư thiết bị điện.' }
      ],
      summary: 'Triển khai sơ đồ điện chuyên nghiệp: khóa mờ nền kiến trúc, tách riêng bản vẽ Chiếu sáng và Ổ cắm, đi dây cong bằng ARC/SPLINE rõ mã lộ, kèm Sơ đồ nguyên lý 1 sợi đảm bảo an toàn điện.'
    },
    {
      id: 43, chapterId: 11, title: 'Bài 43. Vẽ sơ đồ cấp thoát nước',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'mep-plumbing',
      objectives: [
        'Phân biệt và vẽ chuẩn hệ thống Cấp nước (Nước lạnh CW, Nước nóng HW) và hệ thống Thoát nước (Nước đen/xí, Nước xám/rửa, Nước mưa, Ống thông hơi).',
        'Nắm vững ký hiệu các phụ kiện ngành nước: Van khóa, Đồng hồ nước, Máy bơm, Bồn chứa, Phễu thu sàn (FD), Hố ga, Hộp kỹ thuật (Shaft).',
        'Hiểu cách vẽ Sơ đồ không gian (Sơ đồ trục đứng Isometric) cho hệ thống cấp thoát nước nhà nhiều tầng.'
      ],
      coreKnowledge: [
        '<strong>1. Phân màu & Kiểu nét hệ thống Cấp – Thoát nước chuẩn MEP:</strong><br/>• <strong>Ống cấp nước lạnh (CW – Cold Water):</strong> Màu <strong>Xanh dương</strong>, nét liền (hoặc gạch 1 chấm), đường kính phổ biến PPR Ø20, Ø25, Ø32 mm.<br/>• <strong>Ống cấp nước nóng (HW – Hot Water):</strong> Màu <strong>Đỏ / Cam</strong>, nét gạch 2 chấm, dùng ống chịu nhiệt PPR.<br/>• <strong>Ống thoát nước đen (Xí/Bồn cầu – WP/SOIL):</strong> Màu <strong>Nâu / Nét đậm</strong>, ống uPVC Ø110 mm, nối xuống bể tự hoại.<br/>• <strong>Ống thoát nước xám (Lavabo, tắm, bếp, giặt – WW):</strong> Màu <strong>Xanh lá / Tím</strong>, ống uPVC Ø60 – Ø90 mm.<br/>• <strong>Ống thông hơi (Vent – V):</strong> Nét đứt, nối lên mái giúp thoát nước êm không bị ọc khí/hôi mùi.<br/>• <strong>Ống thoát nước mưa (RW):</strong> Màu Cyan, ống uPVC Ø90 – Ø110 mm.',
        '<strong>2. Nguyên tắc kỹ thuật sống còn trong bản vẽ thoát nước:</strong><br/>• Ống thoát nước tự chảy phải có <strong>độ dốc tối thiểu $i = 1\\% \\text{ đến } 2\\%$</strong> (tức cứ đi ngang 1 m phải hạ thấp xuống 10–20 mm) theo chiều mũi tên chảy về hộp kỹ thuật / hố ga.<br/>• Chỗ rẽ nhánh ống thoát nước bắt buộc dùng <strong>chữ Y (chếch 45°)</strong> thay vì chữ T vuông 90° để chống tắc nghẽn!<br/>• Đặt các khu vệ sinh các tầng <strong>thẳng trục đứng</strong> chung 1 hộp kỹ thuật (Shaft) để tối ưu đường ống.'
      ],
      commands: [
        { cmd: 'PLINE', alias: 'PL', desc: 'Vẽ tuyến ống cấp/thoát nước liền mạch kèm độ rộng nét nổi bật' },
        { cmd: 'ISOPLANE', alias: 'F5', desc: 'Chuyển mặt phẳng Isometric 2D (30°/150°) để vẽ Sơ đồ không gian cấp thoát nước' },
        { cmd: 'MLEADER', alias: 'MLD', desc: 'Ghi chú đường kính ống, vật liệu và độ dốc (vd: uPVC Ø90, i=2%)' }
      ],
      syntaxDetails: [
        { cmd: 'Ghi chú chuẩn tuyến ống thoát nước', syntax: 'uPVC Ø110 - i = 2% → (kèm mũi tên chỉ rõ chiều nước chảy về bể phốt/hố ga)', detail: 'Mỗi đoạn ống phải ghi đủ 3 thông tin: Vật liệu (PPR/uPVC), Đường kính (Ø) và Độ dốc + chiều chảy.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, dựng mặt bằng 1 phòng vệ sinh (2400×1800 mm thu gọn 1:10 thành 240×180 mm) gồm Bồn cầu, Lavabo, Vòi sen tắm và Hộp kỹ thuật (Shaft).',
        'Bước 2: Dùng màu Xanh dương vẽ tuyến ống cấp nước lạnh (Ø25 nhánh Ø20) từ hộp kỹ thuật tới Bồn cầu, Lavabo, Sen tắm (có ký hiệu van khóa hình nơ bướm).',
        'Bước 3: Dùng màu Đỏ (nét đứt/gạch chấm) vẽ ống nước nóng từ Bình nóng lạnh tới Lavabo và Sen tắm.',
        'Bước 4: Dùng màu Cam/Nâu vẽ đường thoát xí Ø110 và thoát sàn/lavabo Ø60 nối bằng nhánh chếch 45° về hộp kỹ thuật.'
      ],
      interactiveHint: 'Bạn có thể dùng chế độ Polar Tracking 45° trong AutoCAD Lab để vẽ các nhánh nối ống thoát nước chếch 45° (chữ Y) chuẩn kỹ thuật!',
      example: 'Trong thiết kế phòng tắm hiện đại, ống thoát bồn cầu Ø110 đi thẳng ngắn nhất có độ dốc $i = 2\\%$ về ống trục đứng trong hộp kỹ thuật; ống thoát chậu rửa Ø60 và phễu thu sàn Ø60 ghép vào trục thoát xám bằng cút chữ Y 45° kèm xi-phông (bẫy nước chữ P) ngăn mùi tuyệt đối.',
      exercises: [
        { level: 'Cơ bản', task: 'Phân biệt vai trò và cỡ ống tiêu chuẩn (mm) giữa 4 hệ thống ống: Cấp nước lạnh, Cấp nước nóng, Thoát nước đen (xí) và Thoát nước xám (rửa/sàn).' },
        { level: 'Trung bình', task: 'Tính độ chênh cao độ giữa đầu và cuối một đoạn ống thoát nước dài 6 mét nếu thiết kế độ dốc chuẩn $i = 2\\%$.' },
        { level: 'Nâng cao', task: 'Vẽ mặt bằng bố trí cấp – thoát nước cho một phòng WC 2400×1800 mm trên AutoCAD Lab đầy đủ 3 thiết bị (Bồn cầu, Lavabo, Sen tắm) và hộp kỹ thuật.' }
      ],
      quizzes: [
        { q: 'Trong bản vẽ cấp thoát nước dân dụng, ống thoát nước thải từ bồn cầu (nước đen) thường sử dụng đường kính chuẩn nào?', opts: ['uPVC Ø20 mm', 'uPVC Ø110 mm (hoặc Ø90 mm)', 'uPVC Ø34 mm', 'PPR Ø25 mm'], ans: 1, exp: 'Ống thoát phân/bồn cầu tiêu chuẩn dùng ống nhựa uPVC đường kính Ø110 mm (tối thiểu Ø90 mm) để đảm bảo không tắc nghẽn.' },
        { q: 'Ống cấp nước nóng từ bình nước nóng năng lượng mặt trời hoặc bình nóng lạnh đến vòi sen thường dùng loại ống vật liệu nào?', opts: ['Ống giấy', 'Ống nhựa chịu nhiệt PPR (hàn nhiệt)', 'Ống PVC thoát nước thường', 'Ống cao su mỏng'], ans: 1, exp: 'Ống PPR chịu được nhiệt độ cao (tới 95°C) và áp suất lớn, mối nối hàn nhiệt kín tuyệt đối không rò rỉ.' },
        { q: 'Một đoạn ống thoát nước nằm ngang dài 5 m có ghi chú độ dốc i = 2%. Đầu cuối ống phải đặt thấp hơn đầu vào bao nhiêu milimét?', opts: ['10 mm', '50 mm', '100 mm (10 cm)', '200 mm'], ans: 2, exp: 'Độ chênh cao = 5000 mm × 2% = 100 mm.' },
        { q: 'Tại vị trí ghép nối hai đường ống thoát nước nằm ngang, ta nên dùng phụ kiện cút nối góc bao nhiêu độ để hạn chế tối đa tắc nghẽn?', opts: ['Cút chữ T vuông 90°', 'Cút chữ Y (chếch 45°) thuận theo chiều nước chảy', 'Cút gấp 180°', 'Gắn thẳng vuông góc bất kỳ'], ans: 1, exp: 'Cút chữ Y 45° giúp dòng chảy nhập lưu êm, giữ vận tốc tự làm sạch và tránh ứ đọng cặn bẩn.' },
        { q: 'Ký hiệu hình hai tam giác đối đỉnh nhau giống "chiếc nơ bướm" (⋈) nằm trên đường ống cấp nước biểu thị thiết bị gì?', opts: ['Bóng đèn', 'Van khóa nước (Gate Valve / Ball Valve)', 'Máy bơm tăng áp', 'Đồng hồ đo áp suất'], ans: 1, exp: 'Hình nơ bướm (hai tam giác chụm đỉnh) là ký hiệu quốc tế chuẩn của Van khóa nước.' },
        { q: 'Ống thông hơi (Vent pipe) trong hệ thống thoát nước nhà nhiều tầng có chức năng quan trọng nào?', opts: ['Cấp nước sạch lên mái', 'Cân bằng áp suất khí trong ống trục đứng, giúp nước thoát nhanh không bị hút cạn bẫy nước (xi-phông) gây mùi hôi', 'Làm mát mái nhà', 'Chứa nước dự phòng'], ans: 1, exp: 'Không có ống thông hơi, khi xả nước tầng trên sẽ tạo áp suất âm hút cạn nước trong bẫy mùi ở tầng dưới gây bốc mùi hôi.' },
        { q: 'Ký hiệu "FD" (Floor Drain) đặt ở góc thấp nhất của nền phòng tắm là thiết bị gì?', opts: ['Cửa chống cháy', 'Phễu thu sàn thoát nước (ga thoát sàn có ngăn mùi)', 'Quạt thông gió', 'Vòi hoa sen'], ans: 1, exp: 'FD = Floor Drain (Phễu thu sàn), nơi tập trung thoát nước mặt sàn phòng WC và ban công.' },
        { q: 'Hộp kỹ thuật (Shaft / Hộp gen) chạy thông suốt các tầng trong nhà ở dùng để làm gì?', opts: ['Chứa đồ cũ', 'Tập trung toàn bộ các trục ống đứng cấp nước, thoát nước, thông hơi và cáp điện gọn gàng, kín đáo và dễ bảo trì', 'Làm ống khói', 'Trang trí phòng khách'], ans: 1, exp: 'Hộp kỹ thuật gom tất cả đường ống đứng vào 1 vị trí cố định thẳng hàng giữa các tầng, vừa thẩm mỹ vừa giảm ồn.' },
        { q: 'Để vẽ Sơ đồ không gian (3D quy ước) đường ống cấp thoát nước của nhà 3 tầng trên AutoCAD 2D, ta bật chế độ hỗ trợ nào?', opts: ['ORTHO thường', 'Isometric Snap (chuyển trục bằng phím F5)', 'MIRROR', 'HATCH'], ans: 1, exp: 'Sơ đồ không gian cấp thoát nước truyền thống được vẽ rất nhanh và đẹp bằng chế độ Isometric 2D (góc trục 30° – 150° – 90°).' },
        { q: 'Đường ống thoát nước mưa mái nhà (RW) có nên đấu chung vào bể tự hoại (bể phốt) của bồn cầu không?', opts: ['Nên đấu chung cho gọn', 'TUYỆT ĐỐI KHÔNG — nước mưa phải thoát thẳng ra cống thoát nước chung/hố ga ngoài sân để không làm tràn và chết vi sinh trong bể tự hoại', 'Chỉ đấu chung mùa hè', 'Tùy ý'], ans: 1, exp: 'Nước mưa lưu lượng rất lớn sẽ làm tràn ngay lập tức và phá hủy hệ vi sinh phân hủy trong bể tự hoại.' }
      ],
      summary: 'Thiết kế cấp thoát nước phân tách rõ đường ống CW (xanh), HW (đỏ), nước đen Ø110, nước xám Ø60–90, thông hơi; luôn giữ độ dốc thoát $i=1\\%\\text{–}2\\%$, nối nhánh chữ Y 45° và bố trí thẳng trục hộp kỹ thuật.'
    },
    {
      id: 44, chapterId: 11, title: 'Bài 44. Thực hành bản vẽ kỹ thuật tổng hợp',
      labMode: '2d', labPreset: 'ex-electrical', diagram: 'mep-integrated',
      objectives: [
        'Phối hợp tổng hợp (Coordination) cả 3 hệ thống Kiến trúc – Nội thất – Điện & Nước trên cùng một mặt bằng công trình mà không xảy ra xung đột (Clash Detection).',
        'Rà soát toàn bộ vị trí xung đột thường gặp: ổ cắm vướng tủ áo, công tắc sau cánh cửa, đèn chiếu vào cánh quạt trần, ống thoát đâm qua dầm kết cấu.',
        'Thực hành kiểm tra chéo (Overlay) bằng quản lý Layer trên AutoCAD.'
      ],
      coreKnowledge: [
        '<strong>Phối hợp tổng hợp đa bộ môn (MEP Coordination) là gì?</strong> Trong thực tế xây dựng, lỗi đắt giá nhất là Kiến trúc vẽ 1 đằng, Điện vẽ 1 nẻo, Nước vẽ 1 kiểu! Trên AutoCAD, ta xếp chồng (Overlay) các lớp <code>KT_Tuong</code> + <code>KT_NoiThat</code> + <code>EL_Dien</code> + <code>PL_Nuoc</code> để kiểm tra xung đột <strong>trước khi đổ bê tông</strong>!',
        '<strong>5 kiểm tra xung đột (Clash Check) bắt buộc phải thực hiện:</strong><br/>1) <em>Nội thất vs Ổ cắm/Công tắc:</em> Tủ quần áo hay đầu giường có che lấp ổ cắm điện không?<br/>2) <em>Cánh cửa vs Công tắc:</em> Công tắc có bị nằm khuất sau cánh cửa khi mở 90° không?<br/>3) <em>Quạt trần vs Đèn trần:</em> Đèn âm trần có đặt ngay phía trên cánh quạt trần gây hiện tượng nhấp nháy bóng (hiệu ứng chớp quay rất hại mắt!) không?<br/>4) <em>Cột bê tông vs Ống nước/Tủ điện:</em> Tuyệt đối không đặt âm hộp tủ điện hay đục đường ống nước Ø110 xuyên ngang cột bê tông chịu lực!<br/>5) <em>Khu ướt vs Thiết bị điện:</em> Ổ cắm gần lavabo/tắm phải có nắp chống nước (WP) và cách xa vòi sen ≥ 600 mm.'
      ],
      commands: [
        { cmd: 'XREF', alias: 'XR', desc: 'Chồng tham chiếu mặt bằng Kiến trúc + Điện + Nước để kiểm tra xung đột' },
        { cmd: 'LAYER (State)', alias: 'LAS', desc: 'Lưu các cấu hình bật/tắt Layer (Layer States): View_KienTruc, View_Dien, View_Nuoc, View_TongHop' },
        { cmd: 'REVCLOUD', alias: 'REVCLOUD', desc: 'Khoanh đám mây chỉnh sửa (Revision Cloud) tại các vị trí phát hiện xung đột cần sửa' }
      ],
      syntaxDetails: [
        { cmd: 'Đánh dấu vị trí xung đột bằng REVCLOUD', syntax: 'Command: REVCLOUD ↵ → Kéo khoanh vùng đám mây đỏ bao quanh lỗi xung đột → Ghi chú MLEADER "Dịch ổ cắm sang phải 400mm tránh tủ áo"', detail: 'Phương pháp giao tiếp chuẩn chuyên nghiệp giữa kỹ sư kiểm tra (QA/QC) và họa viên thiết kế.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, bật đồng thời các Layer: <code>Net_Dam</code> (Tường), <code>Noi_That</code> (Bàn/Giường/Tủ) và <code>Dien_Nuoc</code> (Đèn/Ổ cắm/Ống nước).',
        'Bước 2: Dựng một phòng mẫu có cửa đi mở quay, 1 tủ áo, 1 bàn học, sau đó đặt công tắc ngay cạnh tay nắm cửa và ổ cắm ngay cạnh bàn học (không bị tủ che!).',
        'Bước 3: Thử tắt riêng Layer <code>Noi_That</code> để xem bản vẽ thi công điện thuần túy, rồi bật lại tất cả để kiểm tra phối hợp tổng thể.'
      ],
      interactiveHint: 'Sử dụng bảng bật/tắt Layer của AutoCAD Lab để trải nghiệm ngay việc kiểm tra chồng lớp Kiến trúc – Nội thất – Điện Nước!',
      example: 'Khi chồng bản vẽ Điện lên Nội thất của một phòng khách, kỹ sư phát hiện 2 đèn âm trần nằm ngay phía trên vùng cánh quạt trần Ø1400 mm → lập tức khoanh <code>REVCLOUD</code> và dịch chuyển hàng đèn ra ngoài vòng bán kính cánh quạt, giúp không gian chiếu sáng hoàn hảo không bị nhấp nháy.',
      exercises: [
        { level: 'Cơ bản', task: 'Nêu 5 lỗi xung đột phổ biến nhất khi phối hợp bản vẽ Kiến trúc – Nội thất – Điện – Nước và cách khắc phục từng lỗi.' },
        { level: 'Trung bình', task: 'Trên AutoCAD Lab, vẽ một phòng học/làm việc 4000×3000 mm (thu gọn 1:20 thành 200×150 mm) tích hợp đủ 3 Layer: Tường+Cửa, Bàn+Ghế+Tủ, và Đèn+Công tắc+Ổ cắm không xung đột.' },
        { level: 'Nâng cao', task: 'Trình bày công dụng của tính năng Layer States Manager (LAS) khi quản lý một bản vẽ tổng hợp chứa đồng thời 4 bộ môn trên cùng 1 tệp.' }
      ],
      quizzes: [
        { q: 'Hiện tượng nhấp nháy bóng khó chịu cho mắt xảy ra khi nào trong phối hợp thiết kế chiếu sáng phòng khách/phòng ngủ?', opts: ['Khi dùng đèn LED ánh sáng trắng', 'Khi đặt đèn âm trần nằm ngay phía trên phạm vi quay của cánh quạt trần', 'Khi lắp 2 công tắc', 'Khi tường sơn màu sáng'], ans: 1, exp: 'Cánh quạt quay cắt ngang chùm tia sáng từ đèn âm trần phía trên tạo hiệu ứng nhấp nháy (strobe effect) rất hại mắt.' },
        { q: 'Tại sao tuyệt đối KHÔNG được thiết kế đục âm hộp tủ điện tổng hoặc đường ống thoát Ø110 đi xuyên vào bên trong cột bê tông chịu lực?', opts: ['Vì khó vẽ trên AutoCAD', 'Vì làm suy giảm nghiêm trọng tiết diện chịu lực, cắt đứt cốt thép và gây mất an toàn kết cấu ngôi nhà', 'Vì tốn nhiều dây điện hơn', 'Vì xấu thẩm mỹ'], ans: 1, exp: 'Cột và dầm bê tông là bộ khung chịu lực chính của công trình; không bao giờ được đục cắt làm yếu kết cấu.' },
        { q: 'Lệnh REVCLOUD trong AutoCAD dùng để làm gì trong quá trình kiểm tra và phối hợp bản vẽ?', opts: ['Tô mây trời cho mặt đứng', 'Vẽ đường viền đám mây khoanh vùng đánh dấu những vị trí có thay đổi hoặc xung đột cần chỉnh sửa (Revision Cloud)', 'Xóa vùng chọn', 'Tạo khối 3D đám mây'], ans: 1, exp: 'Revision Cloud là tiêu chuẩn quốc tế để khoanh nổi bật các điểm chỉnh sửa/xung đột giữa các lần cập nhật hồ sơ.' },
        { q: 'Công cụ "Layer States Manager" (lệnh LAS) giúp ích gì trên một bản vẽ tổng hợp có hàng chục Layer?', opts: ['Tự động đổi màu ngẫu nhiên', 'Lưu trước nhiều kịch bản bật/tắt Layer (vd: trạng thái In Kiến Trúc, trạng thái In Điện, trạng thái In Nước) để chuyển đổi chỉ bằng 1 click', 'Xóa tất cả Layer', 'Tăng tốc độ Internet'], ans: 1, exp: 'Layer States giúp chuyển đổi nhanh trạng thái hiển thị của hàng chục Layer giữa các bộ môn.' },
        { q: 'Để đảm bảo an toàn điện trong nhà vệ sinh, ổ cắm điện đặt gần chậu rửa mặt (lavabo) phải thỏa mãn yêu cầu nào?', opts: ['Đặt ngay sát vòi nước', 'Sử dụng ổ cắm có nắp chống nước (WP), nối đất tiếp địa (PE), cấp qua Aptomat chống giật 30 mA và giữ khoảng cách an toàn với vùng tắm ướt', 'Đặt cao sát sàn 100 mm', 'Không cần nắp che'], ans: 1, exp: 'Khu vực ẩm ướt bắt buộc dùng ổ cắm chống nước + chống giật RCBO 30 mA + khoảng cách an toàn theo TCVN.' },
        { q: 'Nếu kiểm tra chồng lớp thấy một chiếc tủ quần áo cao 2.4 m đang đặt đè lên đúng vị trí của ổ cắm điện, cách xử lý đúng nhất là gì?', opts: ['Kệ đó khi nào thi công tính sau', 'Dịch chuyển ổ cắm sang mảng tường trống bên cạnh (hoặc đầu giường/bàn học) trước khi phát hành hồ sơ thi công', 'Bỏ luôn tủ quần áo', 'Xóa Layer nội thất đi cho khỏi thấy'], ans: 1, exp: 'Phát hiện và chỉnh sửa sớm trên bản vẽ CAD tốn 0 đồng; để ra công trường mới đục tường sửa lại sẽ cực kỳ tốn kém.' },
        { q: 'Quá trình phát hiện và giải quyết các va chạm giữa Kiến trúc, Kết cấu, Điện và Nước trước khi xây dựng được gọi là gì?', opts: ['Rendering', 'Phối hợp kiểm tra xung đột (Clash Detection / MEP Coordination)', 'Hatching', 'Dimensioning'], ans: 1, exp: 'Clash Detection là khâu kiểm soát chất lượng cực kỳ quan trọng trong thiết kế hiện đại.' },
        { q: 'Trên bản vẽ tổng hợp, làm sao để biết chắc chắn tất cả các hệ thống (Kiến trúc, Điện, Nước) đang khớp tọa độ 100% khi chồng lên nhau?', opts: ['Kéo tay căn bằng mắt', 'Tất cả bộ môn đều bám chung duy nhất 1 gốc tọa độ chuẩn (0,0) tại giao điểm trục 1–A của lưới trục định vị', 'Dùng lệnh SCALE chỉnh lại', 'Xoay ngẫu nhiên'], ans: 1, exp: 'Giữ cố định 1 gốc tọa độ chuẩn (ví dụ trục 1–A tại 0,0) đảm bảo khi XREF hoặc Copy Paste to Original Coordinates mọi bộ môn khớp tuyệt đối.' },
        { q: 'Lệnh nào trong AutoCAD cho phép dán đối tượng từ bản vẽ này sang bản vẽ khác vào CHÍNH XÁC ĐÚNG TỌA ĐỘ GỐC (X, Y) ban đầu?', opts: ['Ctrl + V thông thường', 'PASTEORIG (Paste to Original Coordinates)', 'MOVE', 'ROTATE'], ans: 1, exp: 'PASTEORIG dán đối tượng vào đúng tuyệt đối tọa độ X, Y, Z như ở tệp gốc — cực kỳ hữu dụng khi ghép bản vẽ đa bộ môn!' },
        { q: 'Vị trí lý tưởng để bố trí máy giặt và đường cấp/thoát nước cho máy giặt cần đảm bảo yếu tố đồng bộ nào?', opts: ['Chỉ cần có ổ cắm điện', 'Cần có đồng thời 3 đầu chờ đặt gọn cạnh nhau: 1 đầu cấp nước lạnh có van khóa, 1 ống thoát nước riêng có bẫy mùi và 1 ổ cắm chống nước có tiếp địa', 'Chỉ cần ống thoát nước', 'Đặt ở giữa phòng khách'], ans: 1, exp: 'Thiết bị dùng cả điện lẫn nước (máy giặt, máy rửa bát, bình nóng lạnh) đòi hỏi sự phối hợp chặt chẽ giữa bản vẽ Điện và bản vẽ Nước.' }
      ],
      summary: 'Bản vẽ kỹ thuật tổng hợp là bài kiểm tra tư duy hệ thống: dùng chung gốc tọa độ trục 1–A, kiểm tra xung đột chồng lớp Kiến trúc – Nội thất – Điện – Nước và sử dụng REVCLOUD + Layer States.'
    },

    // ==================== CHƯƠNG 12 ====================
    {
      id: 45, chapterId: 12, title: 'Bài 45. Làm quen với không gian 3D và hệ tọa độ UCS',
      labMode: '3d', labPreset: '3d-box', diagram: 'cad3d-ucs',
      objectives: [
        'Chuyển đổi tư duy từ không gian phẳng 2D (Oxy) sang không gian 3 chiều 3D (Oxyz) với chiều cao theo trục Z.',
        'Hiểu quy tắc bàn tay phải xác định chiều trục Z và chiều xoay dương quanh các trục X, Y, Z.',
        'Phân biệt Hệ tọa độ Thế giới (WCS – World Coordinate System) và Hệ tọa độ Người dùng (UCS – User Coordinate System), nắm vững lệnh UCS để vẽ trực tiếp lên bất kỳ mặt nghiêng/mặt bên nào.'
      ],
      coreKnowledge: [
        '<strong>1. Không gian 3D Oxyz & Quy tắc bàn tay phải:</strong> Thêm trục <strong>Z</strong> vuông góc với mặt phẳng Oxy (hướng lên trên). Mọi điểm trong 3D có 3 tọa độ <code>(X, Y, Z)</code>. Quy tắc bàn tay phải: Ngón cái chỉ chiều dương của trục quay → 4 ngón tay khum lại chỉ <strong>chiều quay dương</strong> quanh trục đó!',
        '<strong>2. Chuyển không gian làm việc (Workspace):</strong> Chuyển từ <em>Drafting & Annotation (2D)</em> sang <em>3D Basics</em> hoặc <strong>3D Modeling</strong> để hiển thị đầy đủ thanh công cụ khối rắn 3D (Solid, Mesh, Surface).',
        '<strong>3. Hệ tọa độ WCS và UCS (Chìa khóa dựng hình 3D!):</strong><br/>• <strong>WCS (World Coordinate System):</strong> Hệ tọa độ gốc cố định không bao giờ thay đổi của bản vẽ.<br/>• <strong>UCS (User Coordinate System):</strong> Hệ tọa độ linh hoạt bạn có thể <strong>dời gốc hoặc xoay mặt phẳng làm việc XY</strong> áp sát vào bất kỳ mặt đứng, mặt bên hay mặt nghiêng nào của vật thể 3D — bởi vì mọi lệnh vẽ 2D (CIRCLE, REC, TEXT) luôn mặc định vẽ trên mặt phẳng XY của UCS hiện hành!<br/>• <strong>Dynamic UCS (Phím F6):</strong> Tự động xoay tạm thời mặt phẳng XY bám vào bất kỳ bề mặt khối 3D nào khi bạn rê con trỏ chuột qua!'
      ],
      commands: [
        { cmd: 'UCS', alias: 'UCS', desc: 'Xoay, dời gốc hệ tọa độ làm việc (UCS → W về gốc World; UCS → F áp lên mặt phẳng)' },
        { cmd: 'DUCS', alias: 'F6', desc: 'Bật/tắt Dynamic UCS – tự động bám mặt phẳng vẽ vào mặt khối 3D khi rê chuột' },
        { cmd: 'PLAN', alias: 'PLAN', desc: 'Xoay camera nhìn thẳng vuông góc với mặt phẳng XY của UCS hiện tại' },
        { cmd: 'VPOINT / -VIEW', alias: 'V', desc: 'Chuyển nhanh các góc nhìn chuẩn (Top, Front, Right, SW Isometric, SE Isometric)' }
      ],
      syntaxDetails: [
        { cmd: 'Đưa UCS về gốc chuẩn Thế giới (WCS)', syntax: 'Command: UCS ↵ → W ↵ (hoặc Enter hai lần: UCS ↵ ↵)', detail: 'Bất cứ khi nào xoay UCS bị rối phương hướng, chỉ cần gõ <code>UCS ↵ ↵</code> là quay về hệ trục chuẩn WCS ngay lập tức!' },
        { cmd: 'Áp UCS lên 1 mặt bên của khối hộp', syntax: 'Command: UCS ↵ → F ↵ (Face) → Click vào mặt bên khối 3D → Enter', detail: 'Giờ đây bạn có thể vẽ đường tròn, chữ nhật ngay trực tiếp lên mặt đứng bên hông của khối hộp!' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Chuyển sang thẻ "3D CAD Studio"</strong>.',
        'Bước 2: Quan sát hệ trục tọa độ 3 màu chuẩn quốc tế: <strong>Trục X (Đỏ), Trục Y (Xanh lá), Trục Z (Xanh dương)</strong>.',
        'Bước 3: Nhấn giữ chuột trái kéo trên màn hình 3D để xoay quan sát không gian 360°, và thử bấm các góc nhìn chuẩn trên <strong>ViewCube</strong> (SW Iso, Top, Front, Right).'
      ],
      interactiveHint: 'Chuyển ngay sang thẻ 3D CAD Studio trong AutoCAD Lab để xoay tự do không gian Oxyz và trải nghiệm ViewCube tương tác trực tiếp!',
      example: 'Khi muốn khoét một lỗ tròn nằm ngang xuyên qua mặt bên hông của một khối lập phương: thay vì vẽ nằm ngang rồi xoay phức tạp, kỹ sư chỉ cần bật <code>Dynamic UCS (F6)</code> hoặc dùng <code>UCS → Face</code> áp vào mặt hông, vẽ đường tròn rồi <code>PRESSPULL</code> xuyên qua trong 3 giây!',
      exercises: [
        { level: 'Cơ bản', task: 'Mở 3D CAD Studio trên AutoCAD Lab, xác định đúng màu sắc quy ước của 3 trục tọa độ X, Y, Z và thử lần lượt 6 góc nhìn chuẩn.' },
        { level: 'Trung bình', task: 'Tính tọa độ 8 đỉnh của một khối hộp chữ nhật kích thước Dài X = 100, Rộng Y = 60, Cao Z = 40 đặt góc dưới tại gốc O(0,0,0).' },
        { level: 'Nâng cao', task: 'Giải thích tại sao việc hiểu rõ UCS là yếu tố quyết định khi dựng hình 3D phức tạp có nhiều mặt nghiêng.' }
      ],
      quizzes: [
        { q: 'Trong không gian 3D Oxyz chuẩn quốc tế (AutoCAD, Blender, Three.js), 3 trục X, Y, Z được quy ước lần lượt bằng 3 màu sắc nào?', opts: ['X: Đỏ, Y: Xanh lá, Z: Xanh dương (RGB)', 'X: Vàng, Y: Tím, Z: Đen', 'X: Xanh dương, Y: Đỏ, Z: Trắng', 'Cả 3 trục đều màu trắng'], ans: 0, exp: 'Quy ước toàn cầu RGB = XYZ: X = Red (Đỏ), Y = Green (Xanh lá), Z = Blue (Xanh dương).' },
        { q: 'Mọi lệnh vẽ hình học 2D cơ bản (CIRCLE, RECTANGLE, PLINE) trong không gian 3D mặc định luôn được vẽ trên mặt phẳng nào?', opts: ['Mặt phẳng XZ', 'Mặt phẳng YZ', 'Mặt phẳng XY của hệ tọa độ UCS hiện hành', 'Mặt phẳng màn hình bất kỳ'], ans: 2, exp: 'AutoCAD luôn vẽ các biên dạng 2D nằm trên mặt phẳng XY của hệ tọa độ UCS hiện hành.' },
        { q: 'Sự khác nhau giữa WCS và UCS trong AutoCAD 3D là gì?', opts: ['WCS là hệ tọa độ thế giới gốc cố định; UCS là hệ tọa độ người dùng có thể di chuyển và xoay linh hoạt theo mọi mặt phẳng vẽ', 'UCS chỉ dùng cho 2D', 'WCS có thể xóa đi được', 'Giống hệt nhau'], ans: 0, exp: 'WCS (World) cố định vĩnh viễn; UCS (User) xoay/dịch chuyển tự do để hỗ trợ vẽ trên các mặt đứng và mặt nghiêng.' },
        { q: 'Phím chức năng nào bật/tắt chế độ Dynamic UCS (tự động bám tạm thời mặt phẳng vẽ XY vào bề mặt phẳng của khối 3D khi rê chuột qua)?', opts: ['F3', 'F6', 'F8', 'F12'], ans: 1, exp: 'F6 là phím tắt bật/tắt Dynamic UCS (DUCS).' },
        { q: 'Để khôi phục nhanh hệ tọa độ UCS đang bị xoay nghiêng quay trở về đúng hệ tọa độ gốc chuẩn Thế giới (WCS), ta gõ lệnh gì?', opts: ['UCS ↵ W ↵ (hoặc UCS ↵ ↵)', 'ZOOM ↵ E ↵', 'RESET3D', 'ERASE'], ans: 0, exp: 'UCS → World (W) đưa ngay hệ trục về gốc WCS mặc định.' },
        { q: 'Góc nhìn "SW Isometric" (Trục đo Tây Nam) trong không gian 3D hiển thị vật thể như thế nào?', opts: ['Nhìn thẳng từ trên đỉnh xuống (2D)', 'Nhìn phối cảnh trục đo nghiêng từ hướng trước–trái–trên xuống, thấy rõ đồng thời cả 3 chiều X, Y, Z', 'Nhìn từ dưới đáy lên', 'Nhìn từ mặt sau'], ans: 1, exp: 'SW Isometric là góc nhìn tiêu chuẩn ưa chuộng nhất khi bắt đầu dựng hình 3D vì thấy rõ 3 mặt Đứng, Trái và Trên.' },
        { q: 'Trong không gian 3D, quy tắc bàn tay phải dùng để xác định điều gì?', opts: ['Độ dày nét vẽ', 'Chiều dương của trục Z và chiều xoay góc dương quanh các trục tọa độ', 'Tốc độ chuột', 'Đơn vị đo'], ans: 1, exp: 'Ngón cái chỉ chiều dương trục quay → chiều khum của 4 ngón tay chỉ chiều xoay dương (ngược chiều kim đồng hồ nhìn từ đỉnh mũi tên trục).' },
        { q: 'Khối hộp đặt góc gốc tại (0,0,0) có Dài X=80, Rộng Y=50, Cao Z=30 thì đỉnh đối diện cao nhất trên cùng có tọa độ (X,Y,Z) là bao nhiêu?', opts: ['(80, 50, 0)', '(80, 50, 30)', '(30, 50, 80)', '(40, 25, 15)'], ans: 1, exp: 'Đỉnh đối diện có tọa độ (0+80, 0+50, 0+30) = (80, 50, 30).' },
        { q: 'Tùy chọn "Face (F)" bên trong lệnh UCS có công dụng gì?', opts: ['Đổi màu bề mặt khối', 'Gán nhanh mặt phẳng làm việc XY của UCS áp khít lên đúng bề mặt phẳng của khối 3D được click chọn', 'Xóa bề mặt khối', 'Tạo khối mặt cầu'], ans: 1, exp: 'UCS → Face cực nhanh khi cần vẽ lỗ hoặc rãnh lên mặt bên nghiêng của khối 3D.' },
        { q: 'Lệnh PLAN ↵ ↵ có tác dụng gì trong không gian 3D?', opts: ['Vẽ mặt bằng nhà tự động', 'Xoay camera nhìn thẳng vuông góc từ trên xuống vào mặt phẳng XY của UCS hiện tại', 'Lưu bản vẽ', 'Tắt chế độ 3D'], ans: 1, exp: 'PLAN căn góc nhìn phẳng tuyệt đối vuông góc với hệ tọa độ UCS đang dùng.' }
      ],
      summary: 'Chuyển sang không gian 3D Oxyz (X-Đỏ, Y-Xanh lá, Z-Xanh dương), nắm vững WCS/UCS và Dynamic UCS (F6) giúp bạn làm chủ hoàn toàn mọi mặt phẳng vẽ trong không gian ba chiều.'
    },
    {
      id: 46, chapterId: 12, title: 'Bài 46. Tạo khối BOX, SPHERE, CYLINDER và CONE',
      labMode: '3d', labPreset: '3d-box', diagram: 'cad3d-primitives',
      objectives: [
        'Thành thạo nhóm lệnh khởi tạo khối rắn 3D cơ bản (3D Solid Primitives): BOX (hộp), SPHERE (cầu), CYLINDER (trụ), CONE (nón), WEDGE (nêm), TORUS (xuyến).',
        'Kiểm soát chính xác kích thước hình học (Dài, Rộng, Cao, Bán kính, Đường kính) và kiểm chứng thể tích, diện tích bề mặt của khối rắn.',
        'Thực hành ghép tổ hợp nhiều khối cơ bản thành sản phẩm thực tế trong 3D CAD Studio của AutoCAD Lab.'
      ],
      coreKnowledge: [
        '<strong>Nhóm khối rắn cơ sở (3D Solid Primitives) – "Những viên gạch Lego của thiết kế 3D":</strong><br/>1) <strong><code>BOX</code> (Khối hộp chữ nhật):</strong> Nhập góc 1 → tùy chọn <code>L</code> (Length: Dài X, Rộng Y, Cao Z) hoặc <code>C</code> (Cube – hình lập phương cạnh a). Thể tích $V = L \\cdot W \\cdot H$.<br/>2) <strong><code>CYLINDER</code> (CYL – Khối trụ tròn):</strong> Chọn tâm đáy → nhập bán kính <code>R</code> (hoặc <code>D</code> đường kính) → nhập chiều cao <code>H</code>. Thể tích $V = \\pi R^2 H$.<br/>3) <strong><code>SPHERE</code> (Khối cầu):</strong> Chọn tâm cầu → nhập bán kính <code>R</code> (hoặc <code>D</code> đường kính). Thể tích $V = \\frac{4}{3}\\pi R^3$.<br/>4) <strong><code>CONE</code> (Khối nón / nón cụt):</strong> Chọn tâm đáy → nhập bán kính đáy $R_1$ → tùy chọn <code>T</code> (Top radius $R_2$) nếu muốn tạo hình <strong>nón cụt</strong> → nhập chiều cao $H$. Thể tích nón: $V = \\frac{1}{3}\\pi R^2 H$.<br/>5) <strong><code>TORUS</code> (Khối hình xuyến / phao)</strong> & <strong><code>PYRAMID</code> (Khối chóp)</strong> & <strong><code>WEDGE</code> (Khối nêm vát)</strong>.'
      ],
      commands: [
        { cmd: 'BOX', alias: 'BOX', desc: 'Tạo khối hộp chữ nhật hoặc lập phương 3D đặc' },
        { cmd: 'CYLINDER', alias: 'CYL', desc: 'Tạo khối hình trụ tròn hoặc trụ elip 3D đặc' },
        { cmd: 'SPHERE', alias: 'SPHERE', desc: 'Tạo khối hình cầu 3D đặc theo tâm và bán kính/đường kính' },
        { cmd: 'CONE', alias: 'CONE', desc: 'Tạo khối hình nón hoặc hình nón cụt 3D đặc' },
        { cmd: 'MASSPROP', alias: 'MASSPROP', desc: 'Tính tự động Thể tích, Khối lượng, Trọng tâm và Mô-men quán tính của khối 3D' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo khối hộp BOX 100×60×40 chính xác', syntax: 'Command: BOX ↵ → 0,0,0 ↵ → L ↵ (Length) → 100 ↵ → 60 ↵ → 40 ↵', detail: 'Tùy chọn <code>L</code> (Length) cực kỳ rõ ràng và ít nhầm lẫn hơn so với kéo góc bằng chuột.' },
        { cmd: 'Tạo hình nón cụt bằng CONE', syntax: 'Command: CONE ↵ → Tâm đáy → R đáy: 30 ↵ → T ↵ (Top radius) → R đỉnh: 15 ↵ → Chiều cao: 50 ↵', detail: 'Tạo ngay chao đèn, phễu công nghiệp hoặc đoạn côn trục chỉ trong 1 lệnh!' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ 3D CAD Studio</strong>.',
        'Bước 2: Chọn lần lượt 4 khối cơ bản: <strong>BOX</strong>, <strong>CYLINDER</strong>, <strong>SPHERE</strong> và <strong>CONE</strong>.',
        'Bước 3: Kéo thanh trượt thay đổi trực tiếp Chiều dài (L), Chiều rộng (W), Chiều cao (H), Bán kính (R) và quan sát <strong>Thể tích ($V$)</strong> và <strong>Diện tích bề mặt ($S$)</strong> cập nhật tức thời!',
        'Bước 4: Xoay 360° và thử chuyển đổi giữa 3 kiểu hiển thị: Conceptual (Bóng khối), Wireframe (Khung dây) và X-Ray (Trong suốt).'
      ],
      interactiveHint: '3D CAD Studio trên AutoCAD Lab tích hợp đầy đủ BOX, SPHERE, CYLINDER, CONE với thanh trượt tham số và bảng tính Thể tích / Diện tích bề mặt chuẩn xác!',
      example: 'Để dựng nhanh mô hình 3D một chiếc đèn bàn: đế đèn dùng <code>CYLINDER</code> (R=80, H=15), thân trụ dùng <code>CYLINDER</code> (R=10, H=280), khớp xoay dùng <code>SPHERE</code> (R=18), chao đèn dùng <code>CONE</code> (nón cụt R1=90, R2=35, H=110).',
      exercises: [
        { level: 'Cơ bản', task: 'Trên 3D CAD Studio của AutoCAD Lab, tạo khối BOX 100×80×50 mm và kiểm chứng công thức thể tích $V = 400{,}000\\text{ mm}^3 = 400\\text{ cm}^3$.' },
        { level: 'Trung bình', task: 'Tạo khối CYLINDER bán kính R = 30 mm, cao H = 100 mm và khối CONE cùng đáy R = 30 mm, cao H = 100 mm; kiểm chứng tỷ lệ thể tích chính xác bằng đúng 3 : 1.' },
        { level: 'Nâng cao', task: 'Tính khối lượng (gam) của một viên bi thép đặc (khối lượng riêng thép $\\rho = 7.85\\text{ g/cm}^3$) có đường kính Ø40 mm (R = 2 cm) bằng công thức khối SPHERE.' }
      ],
      quizzes: [
        { q: 'Phím tắt nhanh của lệnh tạo khối hình trụ tròn 3D (CYLINDER) là gì?', opts: ['C', 'CY', 'CYL', 'CL'], ans: 2, exp: 'CYL là phím tắt chuẩn của lệnh CYLINDER (chữ C là CIRCLE 2D).' },
        { q: 'Trong lệnh BOX, muốn tạo nhanh một khối lập phương có cả 3 cạnh bằng nhau (a × a × a), ta chọn tùy chọn nào sau khi chọn điểm góc đầu tiên?', opts: ['Length (L)', 'Cube (C)', 'Center (CE)', 'Radius (R)'], ans: 1, exp: 'Tùy chọn Cube (C) chỉ yêu cầu nhập 1 giá trị độ dài cạnh duy nhất cho cả 3 chiều.' },
        { q: 'Để tạo một khối HÌNH NÓN CỤT (đỉnh phẳng bán kính r > 0) bằng lệnh CONE, sau khi nhập bán kính đáy ta gõ tùy chọn nào?', opts: ['A (Axis)', 'T (Top radius)', 'D (Diameter)', '2P'], ans: 1, exp: 'Tùy chọn Top radius (T) quy định bán kính mặt tròn trên của hình nón cụt.' },
        { q: 'Lệnh nào trong AutoCAD 3D tính toán tự động Thể tích (Volume), Trọng tâm (Centroid) và Mô-men quán tính của một khối 3D Solid?', opts: ['DIST', 'MASSPROP', 'AREA', 'UNITS'], ans: 1, exp: 'MASSPROP (Mass Properties) xuất trọn bộ đặc trưng hình học và vật lý của khối rắn 3D.' },
        { q: 'Một khối trụ CYLINDER và một khối nón CONE có cùng bán kính đáy R và cùng chiều cao H. Tỷ số thể tích giữa khối trụ và khối nón bằng bao nhiêu?', opts: ['2 : 1', '3 : 1', '4 : 1', '1.5 : 1'], ans: 1, exp: 'V_trụ = πR²H, V_nón = (1/3)πR²H → V_trụ / V_nón = 3.' },
        { q: 'Lệnh tạo khối hình xuyến (hình vòng phao tròn 3D, rất hay dùng vẽ gioăng cao su O-ring) có tên là gì?', opts: ['RING', 'DONUT', 'TORUS', 'WEDGE'], ans: 2, exp: 'TORUS tạo khối hình xuyến 3D xác định bởi bán kính vòng lớn và bán kính ống cắt ngang.' },
        { q: 'Lệnh tạo khối hình nêm vát (nửa khối hộp cắt chéo theo đường chéo mặt đứng) trong AutoCAD 3D là gì?', opts: ['PYRAMID', 'WEDGE', 'CONE', 'BOX'], ans: 1, exp: 'WEDGE tạo khối nêm 3D có mặt trên nghiêng vát.' },
        { q: 'Nếu nhập chiều cao H là một SỐ ÂM (vd: -50) khi tạo khối BOX hoặc CYLINDER, khối 3D sẽ phát triển theo hướng nào?', opts: ['Báo lỗi không cho tạo', 'Phát triển đi XUỐNG dưới theo chiều âm của trục Z (-Z)', 'Bị rỗng ruột', 'Tự lấy giá trị tuyệt đối đi lên'], ans: 1, exp: 'Chiều cao dương đi theo +Z, chiều cao âm đi theo -Z — rất tiện khi vẽ hố móng hoặc khoét lỗ xuống dưới mặt phẳng làm việc.' },
        { q: 'Khối cầu SPHERE có bán kính R = 30 mm sẽ có diện tích bề mặt ($4\\pi R^2$) xấp xỉ bằng bao nhiêu mm²? (lấy π ≈ 3.1416)', opts: ['2827 mm²', '11310 mm²', '3600 mm²', '113097 mm²'], ans: 1, exp: 'S = 4 × 3.1416 × 30² = 4 × 3.1416 × 900 ≈ 11,309.7 mm².' },
        { q: 'Khối 3D tạo bởi lệnh BOX, SPHERE, CYLINDER, CONE thuộc loại đối tượng 3D nào trong AutoCAD?', opts: ['3D Wireframe (chỉ có khung dây rỗng)', '3D Solid (Khối rắn đặc có thể tích thực, cắt gọt Boolean được)', '2D Polyline', 'Block 2D'], ans: 1, exp: 'Các lệnh này tạo ra 3D Solid thực thụ có thể tính thể tích và thực hiện phép toán Boolean.' }
      ],
      summary: 'BOX, CYLINDER (CYL), SPHERE và CONE là 4 khối rắn cơ bản (3D Solid) dễ điều khiển tham số nhất, cho phép kết hợp nhanh thành nhiều sản phẩm 3D và kiểm chứng thể tích bằng MASSPROP.'
    },
    {
      id: 47, chapterId: 12, title: 'Bài 47. Tạo khối bằng EXTRUDE và PRESSPULL',
      labMode: '3d', labPreset: '3d-extrude', diagram: 'cad3d-extrude',
      objectives: [
        'Thành thạo lệnh EXTRUDE (EXT) để đẩy một biên dạng 2D khép kín thành khối rắn 3D theo chiều cao, góc côn (Taper angle) hoặc dọc theo đường dẫn (Path).',
        'Làm chủ lệnh PRESSPULL (công cụ "ma thuật" số 1 của AutoCAD 3D) để kéo đùn nhanh bất kỳ vùng kín nào kể cả vẽ bằng LINE rời và đẩy xuyên thủng tạo lỗ tự động!',
        'Phân biệt chính xác khi nào EXTRUDE tạo 3D Solid (khối đặc) và khi nào tạo Surface (mặt rỗng).'
      ],
      coreKnowledge: [
        '<strong>1. Lệnh <code>EXTRUDE</code> (EXT):</strong> Đẩy một biên dạng 2D theo phương vuông góc (hoặc dọc theo một đường dẫn <code>Path</code>) để tạo vật thể 3D.<br/>• <em>Điều kiện vàng tạo 3D Solid (Khối đặc):</em> Biên dạng 2D bắt buộc phải <strong>khép kín và là 1 đối tượng thống nhất</strong> (Polyline khép kín, Circle, Ellipse, Region). Nếu chọn 4 đoạn LINE rời chưa nối bằng <code>JOIN</code>, EXTRUDE sẽ chỉ tạo 4 tấm vỏ rỗng (Surface) chứ không tạo khối đặc!<br/>• <em>Tùy chọn hay của EXTRUDE:</em> <code>T</code> (Taper angle – tạo độ côn vát thành cho khuôn đúc, vd 5°), <code>P</code> (Path – đẩy biên dạng chạy dọc theo 1 đường cong/đoạn xiên).',
        '<strong>2. Lệnh <code>PRESSPULL</code> (Kéo – Đẩy thông minh):</strong><br/>• Ưu điểm vượt trội 1: <strong>Không cần nối LINE thành Polyline!</strong> Chỉ cần click vào bên trong bất kỳ vùng kín nào (tạo bởi nhiều nét giao nhau) rồi kéo lên là tạo ngay 3D Solid đặc!<br/>• Ưu điểm vượt trội 2: Khi dùng PRESSPULL lên một hình tròn/chữ nhật vẽ ngay trên mặt một khối 3D có sẵn:<br/>  — Kéo <strong>ra ngoài</strong> → tự động <strong>cộng thêm (Union)</strong> phần lồi vào khối.<br/>  — Đẩy <strong>xuyên vào trong</strong> → tự động <strong>khoét rỗng (Subtract)</strong> tạo lỗ xuyên ngay lập tức mà không cần gõ thêm lệnh SUBTRACT!'
      ],
      commands: [
        { cmd: 'EXTRUDE', alias: 'EXT', desc: 'Đẩy biên dạng 2D khép kín thành khối rắn 3D (hỗ trợ Taper góc côn và Path)' },
        { cmd: 'PRESSPULL', alias: 'PRESSPULL', desc: 'Kéo/đẩy thông minh vùng kín tạo khối đặc hoặc đục lỗ xuyên tức thì' },
        { cmd: 'REGION', alias: 'REG', desc: 'Biến tập hợp nét 2D khép kín thành một miền phẳng để chuẩn bị Extrude' },
        { cmd: 'JOIN', alias: 'J', desc: 'Nối các đoạn LINE/ARC rời thành Polyline kín trước khi Extrude' }
      ],
      syntaxDetails: [
        { cmd: 'EXTRUDE (EXT) có góc côn khuôn đúc', syntax: 'Command: EXT ↵ → Chọn Polyline khép kín → Enter → T ↵ (Taper angle) → 8 ↵ → Nhập chiều cao: 50 ↵', detail: 'Góc côn dương (8°) làm mặt trên thu nhỏ vào trong giống khuôn đúc kim loại hoặc chậu cây.' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ 3D CAD Studio → Chọn chế độ EXTRUDE</strong>.',
        'Bước 2: Chọn biên dạng 2D cơ sở (Hình chữ L, Hình chữ T, Lục giác, Hoặc Bản mã có lỗ) và kéo thanh trượt thay đổi <strong>Chiều cao đùn (Extrude Height)</strong> và <strong>Góc vát (Taper)</strong>.',
        'Bước 3: Xoay 360° kiểm tra biên dạng mặt cắt ngang 2D ở đáy trùng khớp tuyệt đối với khối 3D vừa đùn lên!'
      ],
      interactiveHint: 'Chế độ EXTRUDE trong 3D CAD Studio của AutoCAD Lab cho phép bạn chọn nhiều mặt cắt 2D (Chữ L, Chữ I, Lục giác, Ngôi sao) và kéo thanh trượt đùn 3D mượt mà 60 FPS!',
      example: 'Để dựng toàn bộ hệ tường 3D cho một ngôi nhà từ mặt bằng 2D có sẵn: chỉ cần dùng <code>PRESSPULL</code> click vào vùng giữa hai nét tường rồi gõ chiều cao <code>3600 ↵</code> — toàn bộ tường nhà 3D dựng đứng lên hoàn chỉnh chỉ trong vài giây!',
      exercises: [
        { level: 'Cơ bản', task: 'Trên 3D CAD Studio của AutoCAD Lab, thử đùn EXTRUDE biên dạng Chữ L và Lục giác với các chiều cao 30, 60, 100 mm và quan sát sự thay đổi thể tích.' },
        { level: 'Trung bình', task: 'So sánh 3 điểm khác biệt chính giữa EXTRUDE và PRESSPULL khi dựng hình 3D.' },
        { level: 'Nâng cao', task: 'Giải thích tại sao một chi tiết nhựa ép khuôn thường phải có góc côn Taper angle từ 1°–3° khi tạo bằng EXTRUDE.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh đẩy biên dạng 2D thành khối 3D EXTRUDE là gì?', opts: ['EX', 'EXT', 'ET', 'X'], ans: 1, exp: 'EXT là phím tắt của EXTRUDE (còn EX là EXTEND, X là EXPLODE).' },
        { q: 'Điều gì xảy ra nếu bạn dùng lệnh EXTRUDE chọn trực tiếp 4 đoạn thẳng LINE rời nhau tạo thành hình vuông (chưa nối thành Polyline)?', opts: ['Tạo thành khối hộp 3D Solid đặc', 'Chỉ tạo ra 4 bề mặt vỏ rỗng (Surfaces) chứ không tạo thành khối đặc 3D Solid', 'Tự động xóa cả 4 đoạn', 'Tạo hình trụ'], ans: 1, exp: 'EXTRUDE đòi hỏi đối tượng 2D kín thống nhất (Polyline/Region/Circle) để tạo 3D Solid; nét LINE rời chỉ tạo Surface.' },
        { q: 'Ưu điểm nổi bật của lệnh PRESSPULL so với EXTRUDE khi dựng khối từ các nét LINE rời giao nhau là gì?', opts: ['PRESSPULL nhận diện trực tiếp miền kín bên trong các nét rời mà không cần nối JOIN trước', 'PRESSPULL vẽ nhanh hơn trên 2D', 'PRESSPULL không cần nhập chiều cao', 'PRESSPULL chỉ dùng cho hình tròn'], ans: 0, exp: 'PRESSPULL tự dò tìm ranh giới vùng kín quanh điểm click nên cực kỳ linh hoạt.' },
        { q: 'Khi vẽ 1 hình tròn trên mặt trên của một khối hộp 3D rồi dùng PRESSPULL đẩy mạnh xuống xuyên qua đáy hộp, kết quả là gì?', opts: ['Tạo thêm 1 hình trụ lồi bên dưới', 'Tự động khoét rỗng tạo thành lỗ tròn xuyên suốt qua khối hộp (tương đương SUBTRACT)', 'Khối hộp bị xóa mất', 'Không có gì xảy ra'], ans: 1, exp: 'Đẩy PRESSPULL vào trong vật liệu sẵn có sẽ tự động thực hiện phép trừ vật liệu (khoét lỗ/rãnh).' },
        { q: 'Tùy chọn "Taper angle (T)" bên trong lệnh EXTRUDE có chức năng gì?', opts: ['Xoay khối 3D quanh trục X', 'Tạo độ vát nghiêng (góc côn) cho các mặt bên khi đùn khối (thu nhỏ hoặc mở rộng lên trên)', 'Tô màu cho khối', 'Đo góc 2D'], ans: 1, exp: 'Taper angle tạo mặt bên nghiêng đều, cực kỳ cần thiết cho chi tiết đúc, khuôn nhựa (để rút sản phẩm khỏi khuôn).' },
        { q: 'Để nối 4 đoạn thẳng LINE rời chạm đầu mút nhau thành 1 Polyline khép kín trước khi chạy lệnh EXTRUDE, ta dùng lệnh nào?', opts: ['EXPLODE (X)', 'JOIN (J) hoặc REGION (REG)', 'TRIM (TR)', 'SCALE (SC)'], ans: 1, exp: 'JOIN (J) biến các nét rời thành Polyline kín; REGION (REG) biến thành miền kín — cả hai đều Extrude ra 3D Solid.' },
        { q: 'Tùy chọn "Path (P)" trong lệnh EXTRUDE dùng để làm gì?', opts: ['Đẩy biên dạng 2D chạy dọc theo một đường dẫn bất kỳ (đoạn nghiêng, cung cong, đa tuyến)', 'Lưu đường dẫn tệp', 'Xóa biên dạng gốc', 'Tạo mảng khối'], ans: 0, exp: 'Extrude theo Path cho phép tạo ống cong, tay vịn cầu thang hoặc gân nghiêng dễ dàng.' },
        { q: 'Khi dùng PRESSPULL lên một mặt phẳng có sẵn của khối 3D và kéo RA PHÍA NGOÀI khối, hình học thay đổi ra sao?', opts: ['Cắt bớt khối', 'Tự động kéo dài / cộng thêm vật liệu liền khối với vật thể gốc', 'Tạo ra bản sao tách rời', 'Làm trong suốt khối'], ans: 1, exp: 'PRESSPULL kéo ra ngoài mặt khối có sẵn sẽ tự kéo dài hoặc đùn lồi liền khối.' },
        { q: 'Nếu biên dạng 2D của bạn có hai cạnh tự cắt chéo nhau (hình số 8), lệnh EXTRUDE sẽ xử lý ra sao?', opts: ['Vẫn tạo khối Solid bình thường', 'Không thể tạo khối Solid hợp lệ vì biên dạng tự cắt (self-intersecting)', 'Tự động sửa thành hình tròn', 'Tạo khối cầu'], ans: 1, exp: 'Biên dạng kín hợp lệ để tạo 3D Solid không được hở và không được tự cắt chéo nhau.' },
        { q: 'Khi dựng mô hình tường 3D cao 3.6 m từ bản vẽ mặt bằng kiến trúc 2D bằng PRESSPULL, giá trị chiều cao cần nhập (với bản vẽ hệ mm) là bao nhiêu?', opts: ['3.6', '360', '3600', '36'], ans: 2, exp: 'Bản vẽ kiến trúc chuẩn hệ mm nên 3.6 m = 3600 mm.' }
      ],
      summary: 'EXTRUDE (EXT) với Taper/Path và PRESSPULL (đùn nhanh vùng kín + khoét lỗ trực tiếp) là hai công cụ tạo khối 3D được sử dụng nhiều nhất trong cả thiết kế Cơ khí lẫn Kiến trúc.'
    },
    {
      id: 48, chapterId: 12, title: 'Bài 48. Tạo hình bằng REVOLVE, SWEEP và LOFT',
      labMode: '3d', labPreset: '3d-revolve', diagram: 'cad3d-rev-sweep-loft',
      objectives: [
        'Tạo các vật thể tròn xoay phức tạp (trục bậc, puly, ly, lọ hoa, bánh xe, bích ống) chỉ từ 1 nửa mặt cắt 2D bằng lệnh REVOLVE (REV).',
        'Tạo các đối tượng chạy dọc theo đường cong 3D (ống nước uốn cong, lò xo xoắn ốc, khung thép uốn, tay vịn) bằng lệnh SWEEP.',
        'Tạo khối chuyển tiếp mượt mà giữa nhiều mặt cắt khác hình dạng nhau (như phễu vuông-tròn, cánh máy bay, thân tàu) bằng lệnh LOFT.'
      ],
      coreKnowledge: [
        '<strong>1. Lệnh xoay tạo khối <code>REVOLVE</code> (REV):</strong> Xoay một biên dạng 2D khép kín quanh một <strong>trục xoay (Axis)</strong> theo góc tùy chọn (1° đến 360°, mặc định 360°). <em>Quy tắc bắt buộc:</em> Biên dạng 2D chỉ được nằm về <strong>1 phía của trục xoay</strong> (không được cắt ngang trục xoay!). Dùng REVOLVE tạo trục bậc có rãnh, vòng bi, chai lọ, cột tròn kiến trúc cực nhanh chỉ bằng 1 lệnh!',
        '<strong>2. Lệnh quét dọc đường dẫn <code>SWEEP</code>:</strong> Quét một tiết diện 2D (Profile) chạy dọc theo một đường dẫn 2D hoặc 3D (Path – như <code>HELIX</code> để vẽ lò xo 3D!). Khác với Extrude Path, lệnh <strong>SWEEP tự động căn vuông góc tiết diện với đường dẫn</strong> dù bạn vẽ tiết diện nằm ở bất kỳ vị trí nào trên màn hình!',
        '<strong>3. Lệnh nối mặt cắt <code>LOFT</code>:</strong> Dựng khối rắn chuyển tiếp trơn mượt đi qua ít nhất 2 mặt cắt (Cross Sections) có hình dạng hoặc kích thước khác nhau đặt ở các cao độ Z khác nhau (ví dụ: đáy hình vuông 100×100 ở Z=0 nối mượt lên miệng hình tròn Ø60 ở Z=80 để tạo côn chuyển ống gió vuông–tròn!).'
      ],
      commands: [
        { cmd: 'REVOLVE', alias: 'REV', desc: 'Xoay biên dạng 2D quanh trục tạo khối tròn xoay 3D (trục bậc, puly, bình hoa)' },
        { cmd: 'SWEEP', alias: 'SWEEP', desc: 'Quét tiết diện 2D dọc theo đường dẫn 2D/3D (ống cong, lò xo, lan can)' },
        { cmd: 'LOFT', alias: 'LOFT', desc: 'Tạo khối chuyển tiếp trơn mượt qua chuỗi mặt cắt ngang khác nhau' },
        { cmd: 'HELIX', alias: 'HELIX', desc: 'Tạo đường xoắn ốc 3D làm đường dẫn cho SWEEP vẽ lò xo và ren vít 3D' }
      ],
      syntaxDetails: [
        { cmd: 'Vẽ lò xo 3D bằng HELIX + CIRCLE + SWEEP', syntax: '1) Command: HELIX ↵ (R đáy=20, R đỉnh=20, Số vòng Turns=8, Cao=100)\n2) Vẽ CIRCLE R=2.5 (tiết diện dây thép)\n3) Command: SWEEP ↵ → Chọn CIRCLE → Chọn HELIX', detail: 'Tạo thành một chiếc lò xo trụ xoắn ốc 3D siêu thực chỉ trong 30 giây!' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ 3D CAD Studio → Chọn chế độ REVOLVE</strong>.',
        'Bước 2: Chọn các biên dạng tròn xoay mẫu (Trục bậc cơ khí, Bích ống, Cốc/Bình hoa, Con tốt cờ vua).',
        'Bước 3: Kéo thanh trượt <strong>Góc xoay (Revolve Angle từ 45° đến 360°)</strong> để quan sát trực quan cách mặt cắt 2D quét tròn tạo thành khối rắn 3D (khi để 270° bạn còn nhìn rõ cả mặt cắt bổ 1/4 bên trong!).'
      ],
      interactiveHint: 'Chế độ REVOLVE trong 3D CAD Studio của AutoCAD Lab cho phép chỉnh trực tiếp góc quay 30°–360° giúp bạn quan sát cực rõ cấu tạo bên trong vật thể tròn xoay!',
      example: 'Một kỹ sư hệ thống điều hòa (HVAC) cần chế tạo ống chuyển tiếp từ miệng quạt hình vuông 400×400 mm sang ống gió tròn Ø300 mm dài 500 mm: chỉ cần vẽ hình vuông ở Z=0, hình tròn ở Z=500 rồi gõ <code>LOFT</code> chọn 2 hình là có ngay mô hình 3D chuẩn xác 100%!',
      exercises: [
        { level: 'Cơ bản', task: 'Trên 3D CAD Studio của AutoCAD Lab, chọn chế độ REVOLVE, đặt góc xoay 270° (bổ 1/4) và 360° để quan sát sự hình thành khối tròn xoay từ mặt cắt 2D.' },
        { level: 'Trung bình', task: 'Nêu quy trình 3 lệnh để tạo một chiếc lò xo 3D đường kính vòng Ø50 mm, đường kính dây thép Ø6 mm, cao 120 mm gồm 6 vòng xoắn.' },
        { level: 'Nâng cao', task: 'Phân biệt chính xác ứng dụng phù hợp nhất của cả 4 lệnh dựng hình nâng cao: EXTRUDE, REVOLVE, SWEEP và LOFT.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh tạo khối tròn xoay REVOLVE là gì?', opts: ['RO', 'REV', 'RV', 'RE'], ans: 1, exp: 'REV là phím tắt của REVOLVE (RO là ROTATE, RE là REGEN).' },
        { q: 'Điều kiện hình học bắt buộc đối với biên dạng 2D khi thực hiện lệnh REVOLVE là gì?', opts: ['Biên dạng phải nằm hoàn toàn về một phía của trục xoay (không được cắt ngang trục xoay)', 'Biên dạng phải là hình tròn', 'Biên dạng phải nằm trên cả hai phía trục xoay', 'Không có điều kiện gì'], ans: 0, exp: 'Nếu biên dạng cắt ngang trục xoay sẽ sinh ra khối tự giao không hợp lệ trong không gian 3D.' },
        { q: 'Để dựng mô hình 3D một chiếc lò xo trụ xoắn ốc hoặc rãnh ren thực tế, ta kết hợp bộ lệnh nào?', opts: ['BOX + FILLET', 'HELIX (đường dẫn xoắn ốc) + CIRCLE (tiết diện dây) + SWEEP', 'CONES + MIRROR', 'LOFT + HATCH'], ans: 1, exp: 'HELIX tạo đường xoắn ốc 3D làm Path, sau đó dùng SWEEP quét hình tròn tiết diện chạy dọc theo HELIX.' },
        { q: 'Lệnh nào phù hợp nhất để tạo ống chuyển tiếp mượt mà từ mặt cắt đáy HÌNH VUÔNG lên mặt cắt đỉnh HÌNH TRÒN?', opts: ['EXTRUDE', 'REVOLVE', 'LOFT', 'PRESSPULL'], ans: 2, exp: 'LOFT chuyên dụng để nối trơn tru giữa các mặt cắt ngang có hình dạng khác nhau.' },
        { q: 'Ưu điểm tiện lợi của lệnh SWEEP so với EXTRUDE Path khi quét một hình tròn chạy dọc theo đường ống cong 3D là gì?', opts: ['SWEEP tự động di chuyển và xoay tiết diện vuông góc chính xác với đầu đường dẫn bất kể vị trí vẽ tiết diện ở đâu', 'SWEEP không cần đường dẫn', 'SWEEP tự động tạo màu đỏ', 'Không có khác biệt'], ans: 0, exp: 'SWEEP tự động căn chỉnh vuông góc tiết diện với Path, tiết kiệm rất nhiều công xoay UCS.' },
        { q: 'Nếu thực hiện lệnh REVOLVE một hình chữ nhật cách trục xoay một khoảng r = 20 mm quay đủ 360°, ta thu được hình khối gì?', opts: ['Khối trụ đặc', 'Khối ống trụ rỗng (hình vành khăn trụ có lỗ trong R = 20 mm)', 'Khối cầu', 'Khối nón'], ans: 1, exp: 'Khoảng trống giữa hình chữ nhật và trục xoay tạo thành lỗ rỗng đồng trục bán kính 20 mm!' },
        { q: 'Khi REVOLVE một nửa hình tròn (cung 180° khép kín bởi đường kính nằm trên trục xoay) quay góc 360°, ta thu được khối gì?', opts: ['Khối trụ', 'Khối cầu (SPHERE)', 'Khối nón', 'Khối xuyến (TORUS)'], ans: 1, exp: 'Nửa hình tròn quay 360° quanh đường kính của chính nó tạo ra khối cầu đặc.' },
        { q: 'Để tạo mô hình 3D một chiếc puly dây đai hoặc trục bậc nhiều rãnh nhanh nhất trong AutoCAD, lệnh nào tối ưu nhất?', opts: ['Ghép 10 khối CYLINDER và CONE rời', 'Vẽ 1 nửa mặt cắt dọc của puly bằng PLINE rồi dùng REVOLVE 360°', 'Dùng lệnh LOFT 20 vòng tròn', 'Dùng lệnh SPHERE'], ans: 1, exp: 'Chỉ cần vẽ 1 biên dạng nửa mặt cắt duy nhất rồi REVOLVE 360° là hoàn thành toàn bộ puly/trục bậc với độ chính xác tuyệt đối.' },
        { q: 'Trong lệnh SWEEP, tùy chọn "Twist" cho phép tạo hiệu ứng hình học đặc biệt nào?', opts: ['Xoắn vặn tiết diện xoay dọc theo chiều dài đường dẫn (tạo mũi khoan xoắn, dây cáp bện, thanh sắt xoắn nghệ thuật)', 'Phóng to tiết diện', 'Cắt đôi đường dẫn', 'Đổi màu'], ans: 0, exp: 'Twist xoay tiết diện một góc lớn (vd: 720°) trong quá trình quét dọc Path.' },
        { q: 'Nếu muốn tạo hình cắt bổ 1/4 để quan sát cấu tạo bên trong của một chi tiết tròn xoay bằng lệnh REVOLVE, ta nhập góc xoay bằng bao nhiêu độ?', opts: ['90°', '180°', '270°', '360°'], ans: 2, exp: '360° - 90° = 270° sẽ để khuyết đúng 1/4 khối (90°), phô bày hoàn hảo mặt cắt bên trong vật thể!' }
      ],
      summary: 'REVOLVE (xoay tròn quanh trục), SWEEP (quét tiết diện dọc đường dẫn 3D/HELIX) và LOFT (nối mượt nhiều mặt cắt khác nhau) mở khóa khả năng tạo gần như mọi hình dáng 3D trong kỹ thuật.'
    },

    // ==================== CHƯƠNG 13 ====================
    {
      id: 49, chapterId: 13, title: 'Bài 49. UNION, SUBTRACT và INTERSECT',
      labMode: '3d', labPreset: '3d-boolean', diagram: 'cad3d-boolean',
      objectives: [
        'Thành thạo 3 phép toán tập hợp khối rắn 3D (Boolean Operations): Hợp khối (UNION – UNI), Trừ khối/Khoét lỗ (SUBTRACT – SU) và Giao khối (INTERSECT – IN).',
        'Hiểu chính xác thứ tự chọn đối tượng (khối bị trừ trước → Enter → khối đi trừ sau) trong lệnh SUBTRACT.',
        'Thực hành trực tiếp cả 3 phép toán Boolean trên 3D CAD Studio của AutoCAD Lab và kiểm chứng công thức thể tích.'
      ],
      coreKnowledge: [
        '<strong>3 phép toán Boolean – Trái tim của mô hình hóa khối rắn CSG (Constructive Solid Geometry):</strong><br/>1) <strong><code>UNION</code> (Phím tắt <code>UNI</code> – Phép HỢP $A \\cup B$):</strong> Gộp 2 hay nhiều khối rắn chồng/chạm nhau thành <strong>1 khối rắn liền mạch duy nhất</strong> (xóa bỏ hoàn toàn vách ngăn trùng bên trong).<br/>2) <strong><code>SUBTRACT</code> (Phím tắt <code>SU</code> – Phép TRỪ $A \\setminus B$):</strong> Lấy khối chính trừ đi phần thể tích của khối phụ — công cụ số 1 để <strong>khoét lỗ tròn, cắt rãnh then, đục cửa sổ tường 3D, tạo hốc khuôn</strong>!<br/>   <em>Thứ tự chọn cực kỳ quan trọng:</em> <code>SU ↵</code> → Chọn khối <strong>GIỮ LẠI (A)</strong> → <code>Enter</code> → Chọn khối <strong>ĐI TRỪ/CẮT BỎ (B)</strong> → <code>Enter</code>.<br/>3) <strong><code>INTERSECT</code> (Phím tắt <code>IN</code> – Phép GIAO $A \\cap B$):</strong> Chỉ giữ lại duy nhất <strong>phần thể tích chung</strong> nơi cả hai khối giao nhau (rất hay dùng tạo chi tiết giao giữa 2 hình chiếu đứng & cạnh hoặc bo vát đầu bu-lông lục giác bằng giao giữa lăng trụ lục giác với hình nón!).'
      ],
      commands: [
        { cmd: 'UNION', alias: 'UNI', desc: 'Hợp nhất nhiều khối 3D Solid thành một khối đặc duy nhất' },
        { cmd: 'SUBTRACT', alias: 'SU', desc: 'Trừ/cắt bỏ thể tích khối B ra khỏi khối A để tạo lỗ, rãnh, hốc' },
        { cmd: 'INTERSECT', alias: 'IN', desc: 'Lấy phần thể tích giao chung giữa các khối 3D Solid' },
        { cmd: 'INTERFERE', alias: 'INF', desc: 'Kiểm tra và tô đỏ phần va chạm giao nhau giữa các chi tiết trong cụm lắp 3D' }
      ],
      syntaxDetails: [
        { cmd: 'Khoét lỗ trụ Ø40 xuyên qua khối hộp 100×80×40 bằng SUBTRACT', syntax: '1) Dựng BOX 100×80×40\n2) Dựng CYLINDER R=20, H=60 xuyên qua tâm hộp\n3) Command: SU ↵ → Chọn BOX → Enter → Chọn CYLINDER → Enter', detail: 'Mẹo chuyên gia: luôn tạo khối đi trừ (CYLINDER) <strong>dài nhô hẳn ra hai đầu</strong> so với khối bị trừ (H=60 > 40) để tránh hiện tượng màng mỏng lỗi bề mặt (coplanar face)!' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ 3D CAD Studio → Chọn chế độ BOOLEAN (UNION / SUBTRACT / INTERSECT)</strong>.',
        'Bước 2: Chọn phép toán <strong>SUBTRACT</strong> (Khối hộp 100×80×40 trừ khối trụ R20), quan sát lỗ tròn xuyên thủng và thể tích thực giảm đúng bằng $\\pi R^2 H$.',
        'Bước 3: Chuyển lần lượt sang <strong>UNION</strong> (hợp nhất khối hộp + trụ lồi) và <strong>INTERSECT</strong> (chỉ giữ phần giao chung) để so sánh hình học và thể tích.',
        'Bước 4: Hoàn thành Bài thực hành #7 (Khối 3D có lỗ xuyên) trên AutoCAD Lab.'
      ],
      interactiveHint: '3D CAD Studio của AutoCAD Lab mô phỏng trực tiếp cả 3 phép toán UNION, SUBTRACT và INTERSECT với thanh trượt điều chỉnh kích thước khối A, khối B và tính toán thể tích thực thời gian thực!',
      example: 'Để tạo đầu bu-lông lục giác có mép vát côn 30° cực đẹp giống ngoài đời thật: dựng 1 khối lăng trụ lục giác (EXTRUDE Polygon 6 cạnh) và 1 khối hình nón (CONE) bọc vừa lấy phần đỉnh lục giác, rồi gõ <code>IN</code> (INTERSECT) chọn cả hai khối — phần giao chung tạo ngay 6 mặt cong vát mép đầu bu-lông hoàn hảo!',
      exercises: [
        { level: 'Cơ bản', task: 'Trên 3D CAD Studio của AutoCAD Lab, thực hành lần lượt 3 phép toán UNION, SUBTRACT và INTERSECT và ghi lại giá trị thể tích tương ứng.' },
        { level: 'Trung bình', task: 'Tính thể tích còn lại (mm³) của khối hộp 100×80×40 mm sau khi dùng SUBTRACT khoét 1 lỗ trụ xuyên suốt bán kính R = 20 mm (lấy π ≈ 3.1416).' },
        { level: 'Nâng cao', task: 'Mô tả quy trình dựng một bức tường 3D (dài 4000, dày 220, cao 3600) có đục 1 ô cửa sổ 1200×1400 mm bằng bộ lệnh BOX + SUBTRACT.' }
      ],
      quizzes: [
        { q: 'Phím tắt của 3 lệnh Boolean UNION, SUBTRACT và INTERSECT lần lượt là gì?', opts: ['U, S, I', 'UNI, SU, IN', 'UN, SB, IT', 'BO, SU, IN'], ans: 1, exp: 'UNI = UNION, SU = SUBTRACT, IN = INTERSECT (lưu ý U là UNDO, S là STRETCH, I là INSERT).' },
        { q: 'Trong lệnh SUBTRACT (SU), thứ tự chọn đối tượng nào là ĐÚNG?', opts: ['Chọn tất cả cùng một lúc rồi nhấn Enter', 'Chọn khối GIỮ LẠI (bị cắt) → Enter → Chọn khối ĐI CẮT (bị trừ bỏ) → Enter', 'Chọn khối đi cắt trước → Enter → Chọn khối giữ lại sau', 'Thứ tự nào cũng cho kết quả giống nhau'], ans: 1, exp: 'Phép trừ A \ B không có tính giao hoán: phải chọn A trước, Enter, rồi chọn B sau!' },
        { q: 'Muốn đục lỗ cửa sổ trên một bức tường 3D bằng lệnh SUBTRACT, chiều dày của khối hộp phụ đi đục nên đặt như thế nào so với chiều dày tường 220 mm?', opts: ['Mỏng hơn tường (100 mm)', 'Dày hơn tường hẳn ra hai phía (vd: 400 mm) để cắt xuyên sạch tuyệt đối không để lại màng mỏng lỗi', 'Đúng bằng 1 mm', 'Không cần tạo khối phụ'], ans: 1, exp: 'Cho khối cắt nhô ra ngoài cả hai mặt giúp tránh lỗi mặt phẳng trùng nhau (coplanar faces) và cắt xuyên dứt khoát.' },
        { q: 'Phép toán Boolean nào chỉ giữ lại duy nhất phần thể tích chung mà cả hai khối rắn A và B đều chiếm giữ?', opts: ['UNION', 'SUBTRACT', 'INTERSECT (IN)', 'SLICE'], ans: 2, exp: 'INTERSECT (A ∩ B) giữ lại phần giao nhau chung và loại bỏ mọi phần còn lại.' },
        { q: 'Thể tích còn lại của khối hộp 100×80×40 mm sau khi SUBTRACT 1 lỗ trụ xuyên suốt R = 10 mm cao 40 mm xấp xỉ bằng bao nhiêu? (π ≈ 3.14)', opts: ['320,000 mm³', '307,440 mm³', '318,744 mm³', '12,560 mm³'], ans: 1, exp: 'V = 100×80×40 - π×10²×40 = 320,000 - 12,560 = 307,440 mm³.' },
        { q: 'Sau khi dùng lệnh UNION hợp nhất 2 khối BOX chồng lên nhau thành 1 khối duy nhất, điều gì xảy ra với thể tích của khối mới?', opts: ['Bằng tổng V_A + V_B', 'Bằng V_A + V_B − V_(A∩B) (phần trùng lặp chỉ được tính 1 lần, không bị tính đúp)', 'Bằng 0', 'Gấp đôi tổng thể tích'], ans: 1, exp: 'Hợp khối 3D loại bỏ phần chồng lấn bên trong nên V(A ∪ B) = V(A) + V(B) − V(A ∩ B).' },
        { q: 'Lệnh INTERFERE (INF) trong lắp ráp 3D có tác dụng hữu ích nào?', opts: ['Tự động lắp bu-lông', 'Kiểm tra và đánh dấu vùng va chạm/xâm lấn nhau giữa các chi tiết 3D mà không xóa bỏ chi tiết gốc', 'Đổi màu nền 3D', 'Xuất file in'], ans: 1, exp: 'INTERFERE kiểm tra va chạm (interference check) giữa các chi tiết lắp ráp 3D trước khi chế tạo.' },
        { q: 'Nếu dùng lệnh UNION chọn hai khối rắn 3D nằm cách xa nhau hoàn toàn (không chạm nhau), AutoCAD sẽ xử lý thế nào?', opts: ['Báo lỗi thoát phần mềm', 'Vẫn gộp chúng thành 1 đối tượng Solid duy nhất (có thể tách lại bằng lệnh SEPARATE trong SOLIDEDIT)', 'Tự kéo chúng dính lại gần nhau', 'Xóa 1 khối'], ans: 1, exp: 'AutoCAD cho phép UNION các khối rời thành 1 thực thể Solid phức hợp; muốn tách rời lại dùng lệnh SOLIDEDIT → Body → Separate.' },
        { q: 'Để tạo nhanh phần vát côn 6 mặt đặc trưng trên đầu đai ốc lục giác 3D chuẩn kỹ thuật, phép toán Boolean nào tạo ra bề mặt chuẩn xác nhất?', opts: ['UNION hình hộp và hình cầu', 'INTERSECT giữa khối lăng trụ lục giác và khối hình nón (hoặc nón cụt)', 'SUBTRACT 2 hình cầu', 'EXTRUDE hình tròn'], ans: 1, exp: 'Giao giữa lăng trụ lục giác và hình nón đỉnh 120° tạo ra chính xác 6 đường hyperbol vát mép trên đầu đai ốc!' },
        { q: 'Trong lệnh SUBTRACT, bạn có thể chọn NHIỀU khối đi trừ (ví dụ 4 khối trụ của 4 lỗ bu-lông) cùng lúc ở bước thứ 2 để đục 4 lỗ chỉ trong 1 lần gọi lệnh không?', opts: ['Không, phải gọi SUBTRACT 4 lần', 'Có, chọn tất cả 4 khối trụ cùng lúc ở bước 2 rồi nhấn Enter', 'Chỉ trừ tối đa 2 khối', 'Báo lỗi'], ans: 1, exp: 'Bước 2 của SUBTRACT cho phép quét chọn đồng loạt hàng chục khối đi trừ trong 1 lần duy nhất.' }
      ],
      summary: 'UNION (UNI), SUBTRACT (SU) và INTERSECT (IN) là bộ ba phép toán Boolean cốt lõi giúp biến các khối cơ bản thành mọi chi tiết cơ khí và kiến trúc 3D phức tạp.'
    },
    {
      id: 50, chapterId: 13, title: 'Bài 50. Di chuyển, xoay và hiệu chỉnh vật thể 3D',
      labMode: '3d', labPreset: '3d-boolean', diagram: 'cad3d-modify',
      objectives: [
        'Thành thạo nhóm công cụ biến đổi chuyên dụng trong không gian 3D: 3DMOVE, 3DROTATE, 3DSCALE, 3DMIRROR và 3DARRAY.',
        'Sử dụng thành thạo công cụ cắt đôi khối rắn (SLICE), tạo vỏ rỗng (SHELL), bo tròn cạnh khối 3D (FILLETEDGE) và vát mép cạnh khối 3D (CHAMFEREDGE).',
        'Biết cách hiệu chỉnh nhanh trực tiếp từng mặt/cạnh khối 3D bằng tổ hợp phím Ctrl + Click (Sub-object Editing).'
      ],
      coreKnowledge: [
        '<strong>1. Bộ công cụ Gizmo 3D (<code>3DMOVE</code>, <code>3DROTATE</code>, <code>3DSCALE</code>):</strong> Khi chọn đối tượng trong 3D, xuất hiện biểu tượng 3 trục màu RGB (hoặc 3 vòng tròn xoay RGB): chỉ cần click vào <strong>trục màu Xanh dương (Z)</strong> để dịch chuyển thẳng đứng chính xác, hoặc click vào <strong>vòng màu Đỏ (trục X)</strong> rồi gõ <code>90 ↵</code> để dựng đứng một chi tiết đang nằm ngang!',
        '<strong>2. Cắt đôi khối rắn bằng <code>SLICE</code> (SL):</strong> Cắt 1 khối 3D thành 2 nửa độc lập dọc theo một mặt phẳng (3 điểm, mặt XY/YZ/ZX hoặc bề mặt cong) — có thể giữ cả 2 nửa (<code>Both</code>) hoặc chỉ giữ 1 phía (dùng tạo mô hình bổ cắt 3D trực quan!).',
        '<strong>3. Bo cạnh & Vát mép khối 3D (<code>FILLETEDGE</code> & <code>CHAMFEREDGE</code>):</strong> Chọn trực tiếp các cạnh sắc trên khối rắn 3D để bo tròn mượt hoặc vát mép 45° giống hệt chi tiết thật.',
        '<strong>4. Tạo vỏ rỗng đều thành bằng <code>SHELL</code> (trong SOLIDEDIT):</strong> Biến một khối đặc (như khối hộp hoặc cốc đặc) thành vỏ mỏng rỗng bên trong với bề dày thành đều nhau (vd: 3 mm) chỉ bằng 1 thao tác click bỏ mặt nắp trên!'
      ],
      commands: [
        { cmd: '3DMOVE', alias: '3M', desc: 'Di chuyển đối tượng dọc theo 3 trục X, Y, Z bằng Gizmo 3D' },
        { cmd: '3DROTATE', alias: '3R', desc: 'Xoay đối tượng quanh bất kỳ trục X, Y, Z nào bằng 3 vòng xoay RGB' },
        { cmd: 'MIRROR3D', alias: '3DMIRROR', desc: 'Lấy đối xứng khối 3D qua một MẶT PHẲNG gương (3 điểm hoặc XY/YZ/ZX)' },
        { cmd: 'SLICE', alias: 'SL', desc: 'Cắt khối rắn 3D thành hai phần theo một mặt phẳng cắt' },
        { cmd: 'FILLETEDGE / CHAMFEREDGE', alias: 'FILLETEDGE', desc: 'Bo tròn hoặc vát mép trực tiếp các cạnh của khối rắn 3D' }
      ],
      syntaxDetails: [
        { cmd: 'Dựng đứng chi tiết nằm ngang bằng 3DROTATE (3R)', syntax: 'Command: 3R ↵ → Chọn khối → Enter → Chọn điểm tâm xoay → Click vòng tròn màu ĐỎ (trục X) → Gõ 90 ↵', detail: 'Nhanh và trực quan hơn nhiều so với phải xoay UCS rồi dùng ROTATE 2D!' },
        { cmd: 'Tạo hộp vỏ nhựa dày 3 mm bằng SHELL', syntax: 'Command: SOLIDEDIT ↵ → B (Body) → S (Shell) → Chọn khối hộp → Click chọn mặt trên cần mở nắp → Enter → Nhập độ dày thành: 3 ↵', detail: 'Tạo tức thời vỏ hộp thiết bị điện tử, bể nước, chậu cây rỗng đều thành 3 mm.' }
      ],
      steps: [
        'Bước 1: Mở 3D CAD Studio trên AutoCAD Lab, chọn mô hình khối hộp có lỗ xuyên.',
        'Bước 2: Điều chỉnh tham số dịch chuyển vị trí lỗ khoét (Offset X/Y) và chiều cao/bán kính để thấy hình khối cập nhật tức thời.',
        'Bước 3: Chuyển sang chế độ hiển thị X-Ray để kiểm tra các cạnh bên trong và độ dày thành vỏ sau khi hiệu chỉnh.'
      ],
      interactiveHint: 'Trong 3D CAD Studio, bạn có thể thay đổi trực tiếp tọa độ lệch tâm của khối đi trừ (Offset X, Y) để quan sát sự dịch chuyển của lỗ cắt trên khối 3D!',
      example: 'Để thiết kế vỏ hộp nhựa đựng mạch Arduino (80×60×25 mm, thành dày 2.5 mm, bo tròn 4 góc đứng R5): dựng <code>BOX</code> 80×60×25 → dùng <code>FILLETEDGE</code> bo 4 cạnh đứng R5 → dùng <code>SHELL</code> mở nắp trên với độ dày 2.5 mm → đục lỗ cổng USB bên hông bằng <code>PRESSPULL</code>!',
      exercises: [
        { level: 'Cơ bản', task: 'Phân biệt rõ sự khác nhau giữa lệnh MIRROR (2D) và MIRROR3D (3D) về đối tượng làm gương phản chiếu.' },
        { level: 'Trung bình', task: 'Mô tả các bước dựng vỏ một chiếc cốc hình trụ rỗng đường kính ngoài Ø80 mm, cao 100 mm, thành dày đều 4 mm bằng đúng 2 lệnh (CYLINDER + SHELL).' },
        { level: 'Nâng cao', task: 'Giải thích công dụng của tổ hợp phím Ctrl + Click vào một mặt phẳng hoặc một cạnh của khối 3D Solid trong AutoCAD.' }
      ],
      quizzes: [
        { q: 'Phím tắt của hai lệnh di chuyển 3D (3DMOVE) và xoay 3D (3DROTATE) lần lượt là gì?', opts: ['M3 và R3', '3M và 3R', 'MV3 và RT3', 'DM và DR'], ans: 1, exp: '3M = 3DMOVE, 3R = 3DROTATE.' },
        { q: 'Trong lệnh 3DROTATE (3R), muốn dựng đứng một bức tường đang nằm phẳng trên mặt đất XY quay lên quanh trục X, ta chọn vòng tròn Gizmo màu nào?', opts: ['Vòng màu Đỏ (Trục X)', 'Vòng màu Xanh lá (Trục Y)', 'Vòng màu Xanh dương (Trục Z)', 'Vòng màu Trắng'], ans: 0, exp: 'Quy ước RGB = XYZ: vòng Đỏ quay quanh trục X, vòng Xanh lá quay quanh Y, vòng Xanh dương quay quanh Z.' },
        { q: 'Lệnh nào dùng để CẮT ĐÔI một khối rắn 3D thành hai khối độc lập dọc theo một mặt phẳng cắt?', opts: ['TRIM', 'BREAK', 'SLICE (SL)', 'ERASE'], ans: 2, exp: 'SLICE (SL) dùng mặt phẳng cắt để xẻ khối 3D Solid thành hai phần riêng biệt.' },
        { q: 'Lệnh SHELL (trong SOLIDEDIT) biến một khối rắn 3D đặc thành vật thể như thế nào?', opts: ['Phóng to gấp đôi', 'Biến khối đặc thành vật thể vỏ rỗng có bề dày thành đồng đều (như vỏ hộp, cốc, bồn chứa)', 'Cắt thành 10 lát mỏng', 'Đổi sang khung dây'], ans: 1, exp: 'SHELL khoét rỗng toàn bộ lõi bên trong khối đặc, chỉ giữ lại lớp vỏ có độ dày d chỉ định.' },
        { q: 'Khác với MIRROR 2D lấy đối xứng qua một đường thẳng (2 điểm), lệnh MIRROR3D lấy đối xứng qua yếu tố nào?', opts: ['Một điểm duy nhất', 'Một MẶT PHẲNG gương (xác định bởi 3 điểm hoặc các mặt phẳng XY, YZ, ZX)', 'Một đường tròn', 'Không lấy đối xứng được'], ans: 1, exp: 'Đối xứng trong không gian 3 chiều luôn được thực hiện qua một mặt phẳng gương.' },
        { q: 'Để bo tròn các cạnh sắc trực tiếp trên một khối rắn 3D Solid, ta dùng lệnh chuyên dụng nào?', opts: ['FILLETEDGE (hoặc FILLET chọn cạnh 3D)', 'TRIM', 'OFFSET', 'ARC'], ans: 0, exp: 'FILLETEDGE (có xem trước bán kính trực quan) chuyên dùng bo tròn các cạnh và chuỗi cạnh (Chain/Loop) của khối 3D.' },
        { q: 'Để vát phẳng 45° cho cạnh miệng lỗ hoặc cạnh ngoài của khối rắn 3D, ta dùng lệnh nào?', opts: ['CHAMFEREDGE', 'SLICE', 'STRETCH', 'BREAK'], ans: 0, exp: 'CHAMFEREDGE vát phẳng trực tiếp các cạnh của khối 3D Solid.' },
        { q: 'Giữ phím Ctrl rồi nhấp chuột trái vào duy nhất 1 bề mặt (Face) hoặc 1 cạnh (Edge) của khối hộp 3D có tác dụng gì?', opts: ['Xóa khối hộp', 'Chọn riêng thành phần con (Sub-object: Mặt/Cạnh/Đỉnh) để kéo dãn, di chuyển hoặc xoay trực tiếp biến dạng khối', 'Sao chép khối hộp', 'Khóa khối hộp'], ans: 1, exp: 'Ctrl + Click chọn Sub-object cho phép chỉnh sửa hình học trực tiếp cực nhanh mà không cần dựng lại khối.' },
        { q: 'Lệnh 3DARRAY (3A) mở rộng thêm thông số nào so với Rectangular Array 2D?', opts: ['Thêm số tầng theo phương trục Z (Levels)', 'Thêm màu sắc', 'Thêm phông chữ', 'Không thêm gì'], ans: 0, exp: '3DARRAY dạng chữ nhật có đủ 3 chiều: Rows (Y), Columns (X) và Levels (tầng theo trục Z).' },
        { q: 'Khi dùng lệnh SLICE cắt khối 3D xong, muốn giữ lại CẢ HAI nửa vừa cắt để tách ra quan sát nội thất bên trong, ta chọn tùy chọn nào?', opts: ['Delete', 'Both (B)', 'One', 'Cancel'], ans: 1, exp: 'Tùy chọn Both (B) giữ lại trọn vẹn cả hai nửa khối rắn ở hai phía mặt phẳng cắt.' }
      ],
      summary: '3DMOVE (3M), 3DROTATE (3R), MIRROR3D, SLICE (SL), SHELL và FILLETEDGE/CHAMFEREDGE là bộ công cụ hiệu chỉnh toàn năng giúp biến khối thô thành sản phẩm 3D tinh xảo, sẵn sàng in 3D hoặc gia công.'
    },
    {
      id: 51, chapterId: 13, title: 'Bài 51. Quan sát mô hình bằng ORBIT và ViewCube',
      labMode: '3d', labPreset: '3d-revolve', diagram: 'cad3d-orbit-viewcube',
      objectives: [
        'Điều hướng quan sát mô hình 3D mượt mà bằng thao tác chuột 3DORBIT (Shift + Nhấn giữ con lăn chuột).',
        'Sử dụng thành thạo khối lập phương điều hướng ViewCube (6 mặt chính, 12 cạnh, 8 góc trục đo và nút Home) và thanh điều hướng Navigation Bar.',
        'Phân biệt hai chế độ chiếu camera quan trọng: Chiếu song song (Parallel – dùng khi thiết kế kỹ thuật) và Chiếu phối cảnh (Perspective – dùng khi thuyết trình kiến trúc).'
      ],
      coreKnowledge: [
        '<strong>1. Thao tác xoay <code>3DORBIT</code> nhanh nhất (Phím tắt vàng của dân 3D!):</strong> Không cần bấm nút hay gõ lệnh — chỉ cần <strong>Nhấn giữ phím <code>Shift</code> + Nhấn giữ con lăn giữa chuột + Di chuyển chuột</strong> để xoay tự do 360° quanh mô hình ở bất kỳ thời điểm nào!',
        '<strong>2. Khối điều hướng <code>ViewCube</code> (Góc trên bên phải vùng vẽ 3D):</strong><br/>• Click vào <strong>6 mặt phẳng</strong> (Top, Bottom, Front, Back, Left, Right): chuyển ngay về 6 hình chiếu thẳng góc chuẩn.<br/>• Click vào <strong>8 góc đỉnh</strong> của ViewCube: chuyển tức thì về 4 góc nhìn trục đo trên (SW, SE, NE, NW Isometric) và 4 góc dưới.<br/>• Click biểu tượng <strong>Ngôi nhà (Home)</strong>: quay về góc nhìn chuẩn mặc định ban đầu.<br/>• Vòng la bàn (Compass) bên dưới: xoay góc nhìn ngang theo hướng Đông–Tây–Nam–Bắc.',
        '<strong>3. Phân biệt <code>Parallel</code> vs <code>Perspective</code>:</strong><br/>• <strong>Parallel (Chiếu song song):</strong> Các đường song song ngoài thực tế luôn song song trên màn hình (không tụ về điểm tụ) — <strong>luôn bật khi đang dựng hình và đo kiểm chính xác</strong>.<br/>• <strong>Perspective (Phối cảnh tụ):</strong> Vật ở gần to, ở xa nhỏ giống hệt mắt người và máy ảnh — bật khi chụp ảnh trình diễn nội thất/kiến trúc!'
      ],
      commands: [
        { cmd: '3DORBIT', alias: '3DO / Shift+MiddleDrag', desc: 'Xoay tự do góc nhìn camera 360° quanh mô hình 3D' },
        { cmd: '3DFORBIT', alias: '3DFO', desc: 'Xoay tự do không khóa phương đứng (Free Orbit)' },
        { cmd: 'PERSPECTIVE', alias: 'PERSPECTIVE', desc: 'Đặt = 0 cho chiếu song song (Parallel), = 1 cho chiếu phối cảnh (Perspective)' },
        { cmd: 'VPORTS', alias: 'VPORTS', desc: 'Chia màn hình Model thành 2–4 khung nhìn đồng thời (Top, Front, Right và 3D Iso)' }
      ],
      syntaxDetails: [
        { cmd: 'Chia 4 khung nhìn đồng thời bằng VPORTS', syntax: 'Command: VPORTS ↵ → Chọn "Four: Equal" → Setup: 3D → OK', detail: 'Vừa vẽ trên mặt bằng 2D ở góc trái vừa thấy ngay khối 3D dựng lên đồng thời ở góc phải!' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ 3D CAD Studio</strong>.',
        'Bước 2: Kéo chuột xoay mô hình 360° (Orbit) theo cả phương ngang (Azimuth) và phương đứng (Elevation), cuộn chuột để Zoom in/out.',
        'Bước 3: Click lần lượt các nút trên <strong>ViewCube</strong> (SW Iso, Top, Front, Right, Back, Reset) để cảm nhận tốc độ chuyển góc nhìn tức thì.'
      ],
      interactiveHint: '3D CAD Studio của AutoCAD Lab tích hợp sẵn ViewCube tương tác trực quan, hỗ trợ kéo chuột Orbit mượt mà và nút chuyển góc chiếu chuẩn!',
      example: 'Khi dựng mô hình nội thất phòng khách 3D: kiến trúc sư chia 2 khung nhìn bằng <code>VPORTS</code> (trái là mặt bằng Top chế độ Parallel để đặt bàn ghế chính xác; phải là góc nhìn 3D chế độ Perspective để kiểm tra độ đẹp mắt nhìn từ cửa ra vào).',
      exercises: [
        { level: 'Cơ bản', task: 'Trên 3D CAD Studio của AutoCAD Lab, xoay mô hình trục bậc sang đúng 3 hướng chiếu chuẩn: Top (Bằng), Front (Đứng) và Right (Cạnh) bằng ViewCube.' },
        { level: 'Trung bình', task: 'Phân biệt tình huống nên bật chế độ Parallel (song song) với chế độ Perspective (phối cảnh) khi làm việc 3D.' },
        { level: 'Nâng cao', task: 'Giải thích vì sao tổ hợp Shift + Nhấn giữ chuột giữa là thao tác quan trọng nhất khi làm việc trên mô hình 3D phức tạp.' }
      ],
      quizzes: [
        { q: 'Tổ hợp thao tác chuột–phím nhanh nhất để xoay tự do góc nhìn 3D Orbit mà không cần gọi lệnh là gì?', opts: ['Ctrl + Click trái', 'Shift + Nhấn giữ con lăn giữa chuột và kéo', 'Alt + Cuộn chuột', 'Nhấp đúp chuột phải'], ans: 1, exp: 'Shift + Middle Mouse Drag kích hoạt ngay 3DORBIT ở mọi lúc mọi nơi.' },
        { q: 'Khối lập phương điều hướng ở góc trên bên phải không gian 3D trong AutoCAD có tên là gì?', opts: ['UCS Icon', 'ViewCube', 'Gizmo', 'Compass'], ans: 1, exp: 'ViewCube cho phép click chọn nhanh 6 mặt, 12 cạnh, 8 góc nhìn 3D và nút Home.' },
        { q: 'Nút hình "Ngôi nhà" (Home) bên cạnh ViewCube có chức năng gì?', opts: ['Mở bản vẽ kiến trúc nhà ở', 'Đưa góc nhìn quay về góc nhìn mặc định chuẩn (thường là SW Isometric) và vừa khung hình', 'Đóng AutoCAD', 'Lưu tệp'], ans: 1, exp: 'Nút Home khôi phục ngay góc nhìn tổng thể chuẩn mặc định của mô hình.' },
        { q: 'Chế độ chiếu nào giữ các đường song song thực tế luôn song song trên màn hình, rất phù hợp khi đang thiết kế đo vẽ kỹ thuật?', opts: ['Perspective (Phối cảnh tụ)', 'Parallel (Chiếu song song)', 'X-Ray', 'Render'], ans: 1, exp: 'Parallel (PERSPECTIVE = 0) tránh biến dạng hội tụ giúp căn chỉnh và truy bắt điểm cực kỳ chuẩn xác.' },
        { q: 'Chế độ chiếu "Perspective" (Phối cảnh) tạo cảm giác thị giác như thế nào?', opts: ['Mọi vật ở xa và gần có kích thước bằng nhau', 'Vật ở gần nhìn to hơn, vật ở xa thu nhỏ dần về điểm tụ giống hệt mắt người và ống kính máy ảnh', 'Chỉ hiện khung dây 2D', 'Làm phẳng mô hình'], ans: 1, exp: 'Perspective mô phỏng thị giác tự nhiên của mắt người, rất ấn tượng khi trình bày kiến trúc/nội thất.' },
        { q: 'Khi thực hiện thao tác 3DORBIT xoay mô hình trên màn hình, tọa độ thật (X, Y, Z) của các vật thể 3D có bị thay đổi không?', opts: ['Có, tất cả vật thể bị xoay theo', 'Không, 3DORBIT chỉ di chuyển góc nhìn Camera xung quanh vật thể đứng yên', 'Chỉ thay đổi tọa độ Z', 'Làm biến dạng vật thể'], ans: 1, exp: 'Giống như PAN/ZOOM, 3DORBIT chỉ xoay vị trí người quan sát (Camera), không bao giờ làm xê dịch tọa độ thật của đối tượng (khác với 3DROTATE!).' },
        { q: 'Lệnh VPORTS (Model Viewports) dùng để làm gì khi dựng hình 3D?', opts: ['Xuất ảnh 3D', 'Chia màn hình làm việc thành nhiều khung nhìn đồng thời (vd: Top, Front, Right và 3D Isometric cùng lúc)', 'Tạo cổng kết nối mạng', 'Khóa góc nhìn'], ans: 1, exp: 'VPORTS cho phép quan sát và chỉnh sửa đồng thời trên cả hình chiếu 2D lẫn phối cảnh 3D.' },
        { q: 'Tổng số hướng nhìn cố định (mặt + cạnh + góc) có thể click trực tiếp trên 1 khối ViewCube là bao nhiêu?', opts: ['6 hướng', '12 hướng', '26 hướng (6 mặt + 12 cạnh + 8 góc đỉnh)', '4 hướng'], ans: 2, exp: 'ViewCube có 6 mặt + 12 cạnh + 8 đỉnh = 26 điểm nóng (hotspots) chuyển góc nhìn tức thì.' },
        { q: 'Nếu muốn đặt 1 điểm nhìn máy ảnh cố định bên trong phòng khách hướng nhìn ra cửa sổ để chụp ảnh Render, ta dùng lệnh nào?', opts: ['CAMERA (CAM)', 'LINE', 'OFFSET', 'HATCH'], ans: 0, exp: 'Lệnh CAMERA đặt máy ảnh ảo có tiêu cự (lens mm), vị trí đứng và điểm nhìn (Target) cố định trong không gian 3D.' },
        { q: 'Khi đang ở góc nhìn Top trên ViewCube, hai mũi tên cong xuất hiện ở góc trên phải của ViewCube dùng để làm gì?', opts: ['Phóng to/thu nhỏ', 'Xoay mặt nhìn hiện tại từng bước 90° cùng hoặc ngược chiều kim đồng hồ', 'Undo và Redo', 'Đổi sang chế độ 2D'], ans: 1, exp: 'Hai mũi tên cong (Roll arrows) xoay khung nhìn 90° ngay trên mặt phẳng hiện tại.' }
      ],
      summary: 'Thành thạo 3DORBIT (Shift + chuột giữa), ViewCube 26 góc nhìn, phân biệt Parallel vs Perspective và chia khung nhìn VPORTS giúp bạn kiểm soát hoàn toàn không gian 3D mà không bao giờ bị mất phương hướng.'
    },
    {
      id: 52, chapterId: 13, title: 'Bài 52. Vật liệu, ánh sáng và hiển thị mô hình 3D',
      labMode: '3d', labPreset: '3d-revolve', diagram: 'cad3d-materials',
      objectives: [
        'Phân biệt và sử dụng đúng mục đích các kiểu hiển thị trực quan (Visual Styles – VS): 2D Wireframe, Conceptual, Realistic, Shaded with Edges và X-Ray.',
        'Biết cách gán vật liệu thực tế từ thư viện (RMAT – Materials Browser: Thép, Nhôm, Đồng, Gỗ, Bê tông, Kính) và điều chỉnh ánh xạ bề mặt (Material Mapping).',
        'Thiết lập hệ thống chiếu sáng cơ bản (Ánh sáng mặt trời SUN, Point Light, Spot Light) và kết xuất hình ảnh Render (RR).'
      ],
      coreKnowledge: [
        '<strong>1. Các kiểu hiển thị trực quan (Visual Styles – Lệnh <code>VS</code>):</strong><br/>• <em>2D Wireframe:</em> Chỉ hiển thị đường viền khung dây — nhẹ nhất, nhanh nhất, truy bắt OSNAP chính xác nhất!<br/>• <em>Conceptual / Shaded with Edges:</em> Tô bóng mượt theo hướng sáng kèm nổi bật các cạnh sắc — <strong>đẹp và rõ nhất trong quá trình thiết kế kỹ thuật 3D</strong>.<br/>• <em>X-Ray:</em> Làm khối bán trong suốt nhìn xuyên thấu vào các lỗ khoan và chi tiết lắp bên trong.<br/>• <em>Realistic:</em> Hiển thị đầy đủ vân gỗ, độ bóng kim loại, độ trong suốt của kính và bóng đổ thực tế.',
        '<strong>2. Gán Vật liệu (Materials – Lệnh <code>RMAT</code> / <code>MAT</code>):</strong> Mở bảng thư viện hàng trăm vật liệu chuẩn vật lý (Autodesk Material Library: Metal, Wood, Glass, Concrete, Ceramic). Chỉ cần kéo-thả vật liệu thả lên khối 3D hoặc gán đồng bộ theo từng Layer (<code>MATERIALATTACH</code>)!',
        '<strong>3. Ánh sáng & Kết xuất ảnh (<code>LIGHT</code> & <code>RENDER</code> – RR):</strong><br/>• <em>Sun & Sky (Ánh sáng tự nhiên):</em> Đặt vị trí địa lý, ngày giờ (vd: 9h sáng) để kiểm tra hướng nắng và bóng đổ thực tế của công trình.<br/>• <em>Point Light (Đèn điểm bóng tròn), Spot Light (Đèn chiếu rọi có chùm nón), Distant Light (Ánh sáng song song).</em><br/>• <em>RENDER (RR):</em> Tính toán phản xạ, khúc xạ, bóng đổ mềm tạo ảnh phối cảnh chất lượng cao (PNG/JPG).'
      ],
      commands: [
        { cmd: 'VSCURRENT', alias: 'VS', desc: 'Chuyển đổi nhanh kiểu hiển thị 3D (Wireframe, Conceptual, Realistic, X-Ray)' },
        { cmd: 'MATERIALS', alias: 'MAT / RMAT', desc: 'Mở thư viện và gán vật liệu bề mặt (Kim loại, Gỗ, Kính, Bê tông)' },
        { cmd: 'POINTLIGHT / SPOTLIGHT', alias: 'LIGHT', desc: 'Đặt nguồn sáng nhân tạo chiếu sáng mô hình 3D' },
        { cmd: 'RENDER', alias: 'RR', desc: 'Kết xuất ảnh phối cảnh 3D chân thực có vật liệu và bóng đổ' }
      ],
      syntaxDetails: [
        { cmd: 'Chuyển nhanh chế độ hiển thị bằng VS', syntax: 'Command: VS ↵ → C (Conceptual) | R (Realistic) | X (X-Ray) | 2 (2D Wireframe)', detail: 'Chuyển sang <code>X-Ray</code> khi cần bắt điểm vào các lỗ khuất bên trong, sau đó chuyển lại <code>Conceptual</code> để ngắm tổng thể.' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ 3D CAD Studio</strong>.',
        'Bước 2: Chuyển đổi lần lượt 4 chế độ hiển thị (Visual Styles): <strong>Conceptual (Bóng khối)</strong>, <strong>Wireframe (Khung dây)</strong>, <strong>X-Ray (Xuyên thấu)</strong> và <strong>Realistic (Vật liệu)</strong>.',
        'Bước 3: Chọn lần lượt các vật liệu khác nhau trong danh sách (Thép không gỉ, Nhôm, Đồng thau, Gỗ sồi, Bê tông, Kính xanh) và xoay góc nhìn để quan sát sự thay đổi ánh sáng phản xạ trên từng bề mặt!'
      ],
      interactiveHint: '3D CAD Studio trên AutoCAD Lab hỗ trợ trực tiếp 4 Visual Styles (Conceptual, Wireframe, X-Ray, Realistic) và 6 vật liệu kỹ thuật thực tế với mô phỏng chiếu sáng định hướng!',
      example: 'Khi trình bày phương án thiết kế chiếc bàn học 3D cho khách hàng: gán vật liệu <em>Gỗ Sồi (Oak Wood)</em> cho mặt bàn và ngăn kéo, <em>Thép sơn tĩnh điện đen</em> cho khung chân bàn, bật <em>Realistic + Đèn Spot Light</em> và nhấn <code>RR</code> để xuất ảnh phối cảnh sắc nét.',
      exercises: [
        { level: 'Cơ bản', task: 'Trên 3D CAD Studio của AutoCAD Lab, thử áp dụng cả 6 vật liệu (Thép, Nhôm, Đồng, Gỗ, Bê tông, Kính) và cả 4 kiểu hiển thị cho một khối 3D.' },
        { level: 'Trung bình', task: 'Giải thích khi nào trong quá trình dựng hình 3D ta nên dùng 2D Wireframe, khi nào dùng X-Ray và khi nào dùng Realistic.' },
        { level: 'Nâng cao', task: 'Phân biệt sự khác nhau giữa 3 nguồn sáng trong 3D: Point Light, Spot Light và Sun Light.' }
      ],
      quizzes: [
        { q: 'Kiểu hiển thị (Visual Style) nào làm mô hình 3D trở nên bán trong suốt giúp quan sát được các lỗ rỗng và chi tiết nằm khuất bên trong?', opts: ['Realistic', 'X-Ray', 'Hidden', '2D Wireframe'], ans: 1, exp: 'Chế độ X-Ray hiển thị khối rắn dạng bán trong suốt (như tia X) để thấy rõ kết cấu nội bộ.' },
        { q: 'Phím tắt của lệnh chuyển đổi kiểu hiển thị (VSCURRENT) và lệnh mở bảng vật liệu (MATERIALS) lần lượt là gì?', opts: ['VS và MAT (hoặc RMAT)', 'V và M', 'ST và LA', 'RR và LI'], ans: 0, exp: 'VS = VSCURRENT (Visual Styles); MAT/RMAT = MATERIALS; RR = RENDER.' },
        { q: 'Khi đang cần dựng hình nhanh, truy bắt OSNAP chính xác và máy tính có cấu hình trung bình, ta nên dùng Visual Style nào?', opts: ['Realistic kèm bóng đổ toàn phần', '2D Wireframe hoặc Conceptual', 'Chỉ để chế độ Render', 'Tắt card đồ họa'], ans: 1, exp: '2D Wireframe và Conceptual cực nhẹ, giúp khung hình mượt mà và nhìn rõ các đỉnh/cạnh để bắt điểm.' },
        { q: 'Phím tắt lệnh kết xuất ảnh phối cảnh 3D chất lượng cao (RENDER) trong AutoCAD là gì?', opts: ['RE', 'RD', 'RR', 'RN'], ans: 2, exp: 'RR là phím tắt của lệnh RENDER (còn RE là REGEN).' },
        { q: 'Nguồn sáng nào phát tia sáng tỏa đều theo mọi hướng từ một điểm duy nhất giống như bóng đèn tròn treo trần?', opts: ['Spot Light', 'Point Light', 'Sun Light', 'Distant Light'], ans: 1, exp: 'Point Light tỏa sáng đẳng hướng 360° xung quanh vị trí đặt đèn.' },
        { q: 'Nguồn sáng nào chiếu theo một chùm tia hình nón có định hướng (giống đèn rọi sân khấu hoặc đèn rọi tranh)?', opts: ['Point Light', 'Spot Light', 'Ambient Light', 'Web Light'], ans: 1, exp: 'Spot Light có chùm sáng hình nón xác định điểm đặt, điểm chiếu (Target), góc chiếu sáng (Hotspot) và vùng chuyển mềm (Falloff).' },
        { q: 'Lệnh MATERIALATTACH cho phép gán vật liệu nhanh bằng phương pháp khoa học nào?', opts: ['Gán ngẫu nhiên', 'Gán vật liệu tự động theo từng LAYER (mọi khối trên Layer Gỗ tự nhận vật liệu Gỗ, Layer Thép tự nhận Thép)', 'Chỉ gán cho 1 cạnh', 'Không gán được'], ans: 1, exp: 'Gán vật liệu theo Layer giúp quản lý hàng trăm chi tiết cực kỳ đồng bộ và dễ thay đổi chỉ trong 1 click.' },
        { q: 'Vì sao khi mới bật chế độ hiển thị Realistic trên khối có vật liệu Kính hoặc Gỗ nhưng màu vẫn xám trơn, có thể ta quên bước nào?', opts: ['Chưa lưu tệp', 'Chưa gán vật liệu từ thư viện (RMAT) lên đối tượng hoặc đang tắt hiển thị Textures', 'Chưa bật ORTHO', 'Chưa ghi kích thước'], ans: 1, exp: 'Mặc định mọi khối mới có vật liệu Global xám trung tính cho tới khi bạn gán vật liệu cụ thể.' },
        { q: 'Tác dụng của việc bật tính năng "Sun Status" và cài đặt vị trí địa lý + giờ trong ngày khi thiết kế nhà 3D là gì?', opts: ['Làm sáng màn hình máy tính', 'Mô phỏng chính xác hướng chiếu nắng và bóng đổ thực tế của ngôi nhà vào từng thời điểm sáng/trưa/chiều', 'Tự động tính hóa đơn tiền điện', 'Đổi màu bầu trời thành màu xanh lá'], ans: 1, exp: 'Phân tích nắng – bóng đổ (Sun Study) giúp kiến trúc sư thiết kế lam chắn nắng hướng Tây hiệu quả.' },
        { q: 'Để các bề mặt cong của khối trụ/cầu hiển thị thật mịn màng không bị gấp khúc đa giác khi Render, ta cần điều chỉnh biến hệ thống nào?', opts: ['LTSCALE', 'FACETRES (tăng lên giá trị từ 5 đến 10)', 'MIRRTEXT', 'SNAP'], ans: 1, exp: 'FACETRES (mặc định 0.5, tối đa 10) kiểm soát độ mịn lưới chia bề mặt cong của khối 3D Solid.' }
      ],
      summary: 'Làm chủ Visual Styles (VS: Wireframe, Conceptual, X-Ray, Realistic), thư viện vật liệu (MAT/RMAT), nguồn sáng (Point/Spot/Sun) và Render (RR) giúp biến bản vẽ kỹ thuật thành mô hình trực quan sống động.'
    },

    // ==================== CHƯƠNG 14 ====================
    {
      id: 53, chapterId: 14, title: 'Bài 53. Model Space và Paper Space',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'plot-spaces',
      objectives: [
        'Hiểu rạch ròi bản chất và nhiệm vụ của 2 không gian trong AutoCAD: Model Space (Không gian mô hình) và Paper Space / Layout (Không gian tờ giấy in).',
        'Nắm vững nguyên tắc thiết kế chuyên nghiệp: Vẽ thật 1:1 trong Model Space — Đặt khung tên khổ giấy thật (A4/A3/A1) và chia tỷ lệ in trong Paper Space.',
        'Biết cách chuyển đổi giữa hai không gian và tránh sai lầm nghiệp dư "scale vỡ kích thước hình vẽ trong Model".'
      ],
      coreKnowledge: [
        '<strong>1. Model Space (Thẻ <code>Model</code> – Không gian mô hình vô tận):</strong><br/>• Nơi bạn dựng toàn bộ bản vẽ 2D và mô hình 3D theo <strong>kích thước THẬT 1:1</strong> (ngôi nhà dài 15 m vẽ đúng 15000 mm; chi tiết máy dài 80 mm vẽ đúng 80 mm).<br/>• Tuyệt đối KHÔNG dùng lệnh SCALE thu nhỏ hình vẽ trong Model để nhét vừa khung giấy (vì làm sai lệch mọi kích thước đo và khó sửa đổi sau này!).',
        '<strong>2. Paper Space (Các thẻ <code>Layout1, Layout2...</code> – Không gian tờ giấy thật):</strong><br/>• Đại diện cho <strong>chính tờ giấy in thực tế</strong> trên bàn làm việc của bạn (ví dụ A3 rộng đúng 420×297 mm, A4 rộng đúng 297×210 mm).<br/>• Khung bản vẽ, khung tên (Title Block) và ghi chú tiêu đề đặt ở Paper Space với tỷ lệ 1:1 đúng kích thước thật của tờ giấy.<br/>• Để nhìn thấy công trình nằm trong Model Space xuyên qua tờ giấy Layout, ta mở các "cửa sổ kính" gọi là <strong>Viewport (MV)</strong> — mỗi cửa sổ có thể phóng to/thu nhỏ theo một tỷ lệ riêng (1:100, 1:50, 1:20, 1:1) mà không hề làm thay đổi 1 milimét nào của hình vẽ gốc trong Model!'
      ],
      commands: [
        { cmd: 'MSPACE', alias: 'MS', desc: 'Kích hoạt đi vào bên trong không gian Model xuyên qua Viewport trên Layout' },
        { cmd: 'PSPACE', alias: 'PS', desc: 'Thoát ra ngoài không gian giấy Paper Space trên Layout' },
        { cmd: 'LAYOUT', alias: 'LO', desc: 'Tạo mới, nhân bản, đổi tên hoặc xóa các thẻ trang trình bày Layout' },
        { cmd: 'PAGESETUP', alias: 'PAGESETUP', desc: 'Thiết lập máy in, khổ giấy (A4/A3) và hướng giấy ngang/dọc cho từng Layout' }
      ],
      syntaxDetails: [
        { cmd: 'Chuyển đổi nhanh giữa Paper Space và Model Space trên Layout', syntax: 'Nhấp đúp chuột vào BÊN TRONG khung Viewport → vào Model Space (viền khung đậm lên) | Nhấp đúp chuột RA NGOÀI tờ giấy (hoặc gõ PS ↵) → quay về Paper Space', detail: 'Luôn chú ý nút trạng thái <code>MODEL / PAPER</code> ở góc dưới phải để không lỡ Zoom làm lệch tỷ lệ Viewport!' }
      ],
      steps: [
        'Bước 1: Đảm bảo mọi đối tượng trong Model Space đều vẽ đúng tỷ lệ thật 1:1 (mm).',
        'Bước 2: Chuyển sang thẻ Layout, thiết lập khổ giấy chuẩn (vd: ISO full bleed A3 420×297 mm) bằng <code>PAGESETUP</code>.',
        'Bước 3: Đặt khung tên A3 kích thước thật 420×297 mm (lề trái 20, 3 lề còn lại 5) ngay trên không gian giấy Paper Space.',
        'Bước 4: Quan sát sự tách biệt sạch sẽ giữa dữ liệu thiết kế (Model) và trình bày in ấn (Paper).'
      ],
      interactiveHint: 'Mở AutoCAD Lab, thử sử dụng nút In / Xuất PDF (Print) để trải nghiệm cách căn chỉnh toàn bộ vùng vẽ Model vừa khít trang giấy in!',
      example: 'Một bản vẽ cơ khí cần in trên cùng 1 tờ giấy A3: góc trái là tổng thể cụm máy tỷ lệ 1:2, góc phải là hình trích chi tiết rãnh then phóng to tỷ lệ 2:1. Nhờ Paper Space, kỹ sư chỉ cần vẽ cụm máy ĐÚNG 1 LẦN tỷ lệ 1:1 trong Model rồi mở 2 Viewport trên Layout (1 cái đặt 1:2, 1 cái đặt 2:1) — cực kỳ gọn gàng và đồng bộ tuyệt đối!',
      exercises: [
        { level: 'Cơ bản', task: 'Lập bảng so sánh 4 tiêu chí giữa Model Space và Paper Space (Mục đích, Tỷ lệ vẽ, Vị trí đặt khung tên, Số lượng trang).' },
        { level: 'Trung bình', task: 'Giải thích tại sao phương pháp "SCALE phóng to khung tên lên 100 lần rồi đặt vào Model" có nhiều nhược điểm hơn so với trình bày bằng Layout/Paper Space.' },
        { level: 'Nâng cao', task: 'Nếu bạn đang ở trong thẻ Layout, nhấp đúp vào trong Viewport rồi vô tình zoom quá sát không thấy viền Viewport để click ra ngoài nữa, hãy nêu 2 cách thoát ngay ra Paper Space.' }
      ],
      quizzes: [
        { q: 'Trong quy trình chuẩn của AutoCAD, mọi đối tượng hình học (tường nhà, chi tiết máy, khối 3D) luôn được vẽ với tỷ lệ nào trong Model Space?', opts: ['Tỷ lệ 1:100', 'Tỷ lệ thật 1:1', 'Tỷ lệ 1:50', 'Tỷ lệ bất kỳ tùy khổ giấy'], ans: 1, exp: 'Nguyên tắc bất di bất dịch: luôn vẽ đúng kích thước thực tế 1:1 trong Model Space.' },
        { q: 'Khung bản vẽ và Khung tên (Title Block) khổ A3 (420×297 mm) theo phương pháp chuyên nghiệp nên được đặt ở đâu?', opts: ['Trong Model Space và phóng to 100 lần', 'Trong Paper Space (thẻ Layout) với đúng kích thước thật 1:1 của tờ giấy (420×297 mm)', 'Không cần khung tên', 'Đặt ở Layer Defpoints'], ans: 1, exp: 'Đặt khung tên 1:1 trong Paper Space giúp mọi trang bản vẽ có kích thước chữ khung tên và lề giấy đồng nhất 100%.' },
        { q: 'Một tệp bản vẽ AutoCAD có thể chứa tối đa bao nhiêu không gian Model và bao nhiêu thẻ Layout?', opts: ['1 không gian Model và nhiều thẻ Layout (hàng chục/hàng trăm trang bản vẽ khác nhau)', '10 không gian Model và 1 Layout', 'Chỉ 1 Model và 1 Layout', 'Không giới hạn không gian Model'], ans: 0, exp: 'Mỗi tệp DWG chỉ có duy nhất 1 không gian Model chung, nhưng có thể tạo hàng chục thẻ Layout (KT-01, KT-02, KT-03...) cho từng tờ bản vẽ.' },
        { q: 'Lệnh PS (PSPACE) có công dụng gì khi bạn đang ở trong thẻ Layout?', opts: ['Tạo hình tròn mới', 'Thoát từ bên trong khung nhìn Viewport quay trở ra không gian giấy Paper Space', 'In ngay lập tức', 'Tắt máy tính'], ans: 1, exp: 'Gõ PS ↵ là cách nhanh và an toàn nhất để thoát khỏi chế độ chỉnh sửa bên trong Viewport (đặc biệt khi lỡ zoom ngập màn hình).' },
        { q: 'Lệnh MS (MSPACE) có tác dụng gì trên thẻ Layout?', opts: ['Xóa mô hình', 'Kích hoạt đi vào bên trong Viewport để thao tác trực tiếp với đối tượng trong Model Space', 'Mở bản vẽ mới', 'Đổi đơn vị sang mét'], ans: 1, exp: 'MS (hoặc nhấp đúp vào trong Viewport) cho phép bạn thao tác trực tiếp lên mô hình từ cửa sổ Viewport.' },
        { q: 'Khi muốn trình bày cùng lúc 1 mặt bằng tổng thể (tỷ lệ 1:100) và 1 chi tiết cầu thang (tỷ lệ 1:20) trên CÙNG MỘT tờ giấy A3, giải pháp nào chuẩn nhất?', opts: ['Copy cầu thang ra rồi dùng lệnh SCALE phóng to 5 lần trong Model', 'Dùng Paper Space tạo 2 Viewport riêng: Viewport 1 đặt tỷ lệ 1:100, Viewport 2 đặt tỷ lệ 1:20 cùng nhìn vào mô hình 1:1 trong Model', 'In ra 2 tờ rồi cắt dán bằng keo', 'Không làm được'], ans: 1, exp: 'Mỗi Viewport trên Layout có thể mang một tỷ lệ hiển thị độc lập trong khi vẫn chiếu từ duy nhất 1 mô hình gốc 1:1.' },
        { q: 'Lệnh PAGESETUP trên thẻ Layout dùng để thiết lập thông tin gì?', opts: ['Thiết lập font chữ', 'Chọn máy in (vd: DWG To PDF.pc3), khổ giấy (A4/A3/A1), hướng giấy (ngang/dọc) và bảng nét in (CTB)', 'Tạo Layer mới', 'Tạo khối 3D'], ans: 1, exp: 'PAGESETUP cấu hình toàn bộ kích thước tờ giấy trắng và máy in thực tế cho Layout.' },
        { q: 'Ưu điểm lớn nhất khi vẽ 1:1 trong Model và chia tỷ lệ trên Paper Space là gì?', opts: ['Không bao giờ bị sai lệch kích thước thật khi đo kiểm, cập nhật 1 lần trong Model tự động cập nhật mọi tờ Layout liên quan', 'File nhẹ hơn 100 lần', 'Không cần cài đơn vị', 'Không cần dùng Layer'], ans: 0, exp: 'Mọi thay đổi thiết kế trong Model Space tự động đồng bộ tức thời sang tất cả các Viewport và các tờ Layout!' },
        { q: 'Màu nền mặc định của thẻ Paper Space (Layout) thường mô phỏng hình ảnh gì?', opts: ['Màu đen hoàn toàn', 'Tờ giấy trắng có đường viền nét đứt biểu thị vùng giới hạn in được (Printable Area) của máy in', 'Màu xanh lá', 'Lưới 3D'], ans: 1, exp: 'Layout hiển thị trực quan hình ảnh tờ giấy trắng kèm đường nét đứt giới hạn lề máy in giúp căn bố cục cực kỳ dễ.' },
        { q: 'Đường viền nét đứt chạy dọc sát mép tờ giấy trắng trong thẻ Layout biểu thị điều gì?', opts: ['Khung tên bản vẽ', 'Phạm vi vùng có thể in được (Printable Area) của máy in — mọi nét nằm ra ngoài đường đứt này sẽ bị cắt mất khi in!', 'Vùng tô HATCH', 'Lưới trục công trình'], ans: 1, exp: 'Khung bản vẽ phải luôn nằm gọn bên trong đường nét đứt Printable Area để không bị mất cạnh khi xuất PDF/in giấy.' }
      ],
      summary: 'Model Space = vẽ kích thước thật 1:1; Paper Space (Layout) = sắp xếp khung tên 1:1 theo khổ giấy và chia tỷ lệ in qua Viewport. Tách bạch hai không gian là chuẩn mực vàng của kỹ sư CAD.'
    },
    {
      id: 54, chapterId: 14, title: 'Bài 54. Layout, Viewport và tỷ lệ bản vẽ',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'plot-viewport',
      objectives: [
        'Thành thạo lệnh MVIEW (MV) để tạo các khung nhìn Viewport hình chữ nhật, đa giác tự do hoặc từ hình tròn (trích chi tiết).',
        'Biết cách đặt chính xác tỷ lệ chuẩn cho Viewport (1:1, 1:2, 1:50, 1:100...) và KHÓA Viewport (Display Locked) để không bị lệch tỷ lệ khi cuộn chuột.',
        'Sử dụng tính năng VP Freeze để ẩn riêng từng Layer trong từng Viewport khác nhau (ví dụ Viewport 1 chỉ hiện Kiến trúc, Viewport 2 chỉ hiện Điện).'
      ],
      coreKnowledge: [
        '<strong>1. Tạo khung nhìn bằng lệnh <code>MVIEW</code> (MV):</strong> Trên thẻ Layout, gõ <code>MV ↵</code> rồi kéo một khung chữ nhật (hoặc chọn <code>P</code> – Polygonal vẽ khung đa giác, <code>O</code> – Object biến 1 đường tròn thành khung trích chi tiết tròn cực đẹp!).',
        '<strong>2. Đặt tỷ lệ chính xác cho Viewport (2 cách chuẩn):</strong><br/>• <em>Cách 1 (Trực quan):</em> Click chọn viền khung Viewport → nhìn góc dưới phải thanh trạng thái chọn ngay tỷ lệ chuẩn trong danh sách (<code>1:1</code>, <code>1:2</code>, <code>1:10</code>, <code>1:50</code>, <code>1:100</code>).<br/>• <em>Cách 2 (Lệnh Zoom XP truyền thống):</em> Nhấp đúp vào trong Viewport → gõ <code>Z ↵</code> → gõ <code>1/100XP ↵</code> (cho tỷ lệ 1:100) hoặc <code>2XP ↵</code> (cho tỷ lệ phóng to 2:1).',
        '<strong>3. Bước BẮT BUỘC sau khi chỉnh xong tỷ lệ – KHÓA VIEWPORT:</strong> Click chọn khung Viewport → bấm biểu tượng <strong>Ổ khóa (Lock Viewport)</strong> ở thanh trạng thái (hoặc chỉnh <code>Display locked = Yes</code> trong Properties Ctrl+1). Khi đã khóa, bạn cuộn chuột phóng to/thu nhỏ thoải mái mà tỷ lệ 1:100 tuyệt đối không bị xê dịch!',
        '<strong>4. Ẩn khung viền Viewport khi in:</strong> Đặt tất cả khung Viewport vào một Layer riêng tên <code>VP_KhungNhin</code> và bấm biểu tượng <strong>No Plot (Không in)</strong> — khi in ra giấy bản vẽ cực kỳ sạch sẽ không bị đóng khung thừa!',
        '<strong>5. Tuyệt chiêu <code>VP Freeze</code>:</strong> Cùng 1 mặt bằng trong Model, ở Viewport trang 1 bạn đóng băng Layer Điện (VP Freeze) để in mặt bằng Kiến trúc; sang Viewport trang 2 bạn bật Layer Điện và đóng băng Layer Nội thất để in mặt bằng Điện!'
      ],
      commands: [
        { cmd: 'MVIEW', alias: 'MV', desc: 'Tạo khung nhìn Viewport trên Layout (Chữ nhật, Đa giác, Đối tượng tròn)' },
        { cmd: 'ZOOM nXP', alias: 'Z ↵ 1/50XP', desc: 'Đặt chính xác tỷ lệ Viewport theo hệ số XP (vd: 1/50XP = tỷ lệ 1:50)' },
        { cmd: 'PROPERTIES (Display Locked)', alias: 'Ctrl+1', desc: 'Khóa tỷ lệ Viewport tránh bị lệch khi cuộn con lăn chuột' },
        { cmd: 'VPCLIP', alias: 'VPCLIP', desc: 'Cắt tỉa lại hình dáng khung viền của một Viewport có sẵn' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo Viewport hình tròn trích chi tiết', syntax: 'Trên Layout: C ↵ (vẽ đường tròn R40) → Command: MV ↵ → O ↵ (Object) → Click đường tròn → Đặt tỷ lệ 1:10 → Khóa Viewport', detail: 'Tạo ngay vòng tròn phóng to chi tiết góc tường hoặc chi tiết cơ khí cực kỳ chuyên nghiệp!' }
      ],
      steps: [
        'Bước 1: Tạo Layer riêng <code>00_Viewport</code> với thuộc tính <strong>No Plot</strong> (không in ra giấy).',
        'Bước 2: Dùng lệnh <code>MV</code> vẽ 1 Viewport lớn cho bản vẽ chính và 1 Viewport nhỏ bên cạnh cho hình trích chi tiết.',
        'Bước 3: Đặt chính xác tỷ lệ (vd: 1:100 cho hình chính, 1:20 cho hình trích) và khóa ổ khóa <strong>Display Locked = Yes</strong> cho cả hai.',
        'Bước 4: Kiểm tra chế độ Print Preview thấy hình sắc nét, đúng tỷ lệ và không hiện viền khung Viewport thừa.'
      ],
      interactiveHint: 'Nắm chắc công thức quy đổi tỷ lệ <code>1/nXP</code> và kỹ thuật khóa Viewport để không bao giờ bị sai tỷ lệ khi in bản vẽ!',
      example: 'Một kỹ sư dùng đúng 1 mô hình mặt bằng tầng 1 duy nhất trong Model Space, sau đó tạo 3 thẻ Layout: Layout 1 (KT-01) dùng <code>VP Freeze</code> ẩn Điện & Nước; Layout 2 (EL-01) ẩn Nội thất & Nước; Layout 3 (PL-01) ẩn Điện. Khi chủ nhà yêu cầu dịch bức tường phòng ngủ sang 200 mm, kỹ sư chỉ sửa đúng 1 lần ở Model là cả 3 tờ bản vẽ đều tự động đúng theo!',
      exercises: [
        { level: 'Cơ bản', task: 'Viết chính xác cú pháp lệnh ZOOM XP để đặt tỷ lệ Viewport lần lượt là: 1:1, 1:5, 1:50, 1:100 và 2:1.' },
        { level: 'Trung bình', task: 'Giải thích 2 lý do quan trọng vì sao phải (1) Khóa Display Locked cho Viewport và (2) Đặt khung Viewport vào Layer No Plot.' },
        { level: 'Nâng cao', task: 'Trình bày cách sử dụng cột VP Freeze trong bảng Layer để xuất 3 bản vẽ bộ môn khác nhau từ cùng 1 mô hình gốc.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh tạo khung nhìn Viewport mới trên thẻ Layout là gì?', opts: ['VP', 'MV (MVIEW)', 'LO', 'VW'], ans: 1, exp: 'MV là phím tắt chuẩn của lệnh MVIEW tạo Viewport trên Paper Space.' },
        { q: 'Để đặt tỷ lệ chính xác 1:50 cho một Viewport bằng lệnh Zoom XP bên trong Viewport, ta gõ chuỗi nào?', opts: ['Z ↵ 50XP ↵', 'Z ↵ 1/50XP ↵', 'Z ↵ 50 ↵', 'SC ↵ 0.02 ↵'], ans: 1, exp: 'Tỷ lệ thu nhỏ 1:50 tương ứng hệ số 1/50XP; phóng to 2:1 tương ứng 2XP.' },
        { q: 'Tại sao sau khi căn chỉnh xong đúng tỷ lệ 1:100 cho Viewport, ta BẮT BUỘC nên khóa Viewport (Display Locked = Yes)?', opts: ['Để không ai xem được bản vẽ', 'Để khi cuộn con lăn chuột hoặc đi vào bên trong chỉnh sửa, tỷ lệ 1:100 không bị vô tình phóng to/thu nhỏ làm lệch tỷ lệ in', 'Để giảm dung lượng tệp', 'Để hiện thêm màu sắc'], ans: 1, exp: 'Khóa Display Locked giúp giữ nguyên tuyệt đối tỷ lệ chuẩn 1:100 ngay cả khi bạn zoom màn hình.' },
        { q: 'Cách chuyên nghiệp nhất để khung viền hình chữ nhật của Viewport KHÔNG bị in ra giấy trong khi vẫn chọn/chỉnh sửa được trên màn hình là gì?', opts: ['Xóa khung Viewport đi', 'Đặt khung Viewport vào một Layer riêng có tắt biểu tượng máy in (No Plot)', 'Tô màu trắng cho khung', 'Đưa khung ra ngoài tờ giấy'], ans: 1, exp: 'Layer riêng với thuộc tính No Plot (hoặc dùng Layer Defpoints) giúp khung hiển thị rõ để quản lý trên máy nhưng biến mất hoàn toàn khi in.' },
        { q: 'Để tạo một Viewport có hình tròn (trích chi tiết) từ một đường tròn đã vẽ sẵn trên Layout, ta dùng tùy chọn nào của lệnh MVIEW (MV)?', opts: ['Fit (F)', 'Object (O)', 'Polygonal (P)', 'Lock (L)'], ans: 1, exp: 'MV → Object (O) biến bất kỳ hình tròn, elip hoặc Polyline khép kín nào thành một khung nhìn Viewport.' },
        { q: 'Tính năng "VP Freeze" trong hộp thoại Layer Manager (chỉ xuất hiện khi đang kích hoạt bên trong Viewport) có công dụng gì?', opts: ['Đóng băng Layer trên toàn bộ bản vẽ', 'Chỉ ẩn Layer đó bên trong DUY NHẤT Viewport hiện tại, còn các Viewport khác và Model Space vẫn hiển thị bình thường', 'Xóa Layer', 'Đổi màu Layer'], ans: 1, exp: 'VP Freeze là tính năng tuyệt vời giúp từ 1 bản vẽ Model xuất ra nhiều tờ bản vẽ chuyên ngành khác nhau.' },
        { q: 'Lệnh VPCLIP dùng để làm gì?', opts: ['Cắt xén hoặc thay đổi hình dạng khung bao của một Viewport đang có thành đa giác hoặc hình tròn mới', 'Cắt đối tượng trong Model', 'Dán hình ảnh vào Layout', 'Xóa Viewport'], ans: 0, exp: 'VPCLIP cắt tỉa lại ranh giới hiển thị của Viewport hiện hữu (ví dụ cắt vòng tránh góc khung tên).' },
        { q: 'Nếu trong Model một đoạn tường dài 5000 mm và được nhìn qua Viewport đặt tỷ lệ 1:100 trên Layout, chiều dài đo được bằng thước kẻ trên tờ giấy in ra sẽ bằng bao nhiêu milimét?', opts: ['500 mm', '50 mm (5 cm)', '5 mm', '5000 mm'], ans: 1, exp: '5000 / 100 = 50 mm (5 cm) trên giấy in thực tế.' },
        { q: 'Để vẽ nhanh một Viewport có đường biên hình chữ L vòng tránh khung tên bản vẽ, ta chọn tùy chọn nào của lệnh MVIEW?', opts: ['2', 'Polygonal (P)', 'Off', 'Shadeplot'], ans: 1, exp: 'MV → Polygonal (P) cho phép vẽ tự do khung Viewport dạng đa giác bất kỳ.' },
        { q: 'Nếu vô tình xóa mất khung viền của một Viewport trên Layout, các đối tượng bản vẽ gốc trong không gian Model có bị mất theo không?', opts: ['Mất hết toàn bộ', 'Không hề mất — Viewport chỉ là cửa sổ nhìn vào Model, chỉ cần tạo lại bằng lệnh MV là thấy lại ngay', 'Mất một nửa', 'Chỉ mất chữ'], ans: 1, exp: 'Viewport chỉ là cửa sổ quan sát; xóa Viewport không bao giờ xóa dữ liệu gốc trong Model Space.' }
      ],
      summary: 'MVIEW (MV), tỷ lệ chuẩn (1/nXP), khóa Display Locked, Layer No Plot và VP Freeze là 5 kỹ thuật làm chủ hoàn toàn bố cục đa trang trên Layout.'
    },
    {
      id: 55, chapterId: 14, title: 'Bài 55. Khung tên, khổ giấy và thiết lập in',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'plot-titleblock',
      objectives: [
        'Nắm vững tiêu chuẩn TCVN 7285 & TCVN 3821 về khung bản vẽ, lề đóng gáy và bố cục các ô thông tin trong Khung tên kỹ thuật.',
        'Thành thạo hộp thoại thiết lập in ấn PLOT (Ctrl+P): chọn máy in, khổ giấy, vùng in (Layout/Window/Extents), căn giữa (Center the plot) và bảng nét in (Plot Style Table .CTB).',
        'Phân biệt bảng nét in màu đen trắng kỹ thuật (monochrome.ctb) với in màu (acad.ctb) và biết cách kiểm tra bản in bằng Preview trước khi xuất.'
      ],
      coreKnowledge: [
        '<strong>1. Chuẩn Khung bản vẽ & Khung tên (TCVN):</strong><br/>• Khổ giấy ngang phổ biến: <strong>A4 (297×210 mm)</strong>, <strong>A3 (420×297 mm)</strong>, <strong>A1 (841×594 mm)</strong>.<br/>• Khoảng cách từ mép giấy đến khung bản vẽ: <strong>Lề trái = 20 mm</strong> (hoặc 25 mm để đóng gáy), <strong>3 lề Trên – Dưới – Phải = 5 mm</strong> (A4, A3) hoặc 10 mm (A2–A0).<br/>• Khung tên đặt sát góc dưới bên phải, chứa: Tên dự án/môn học, Tên bản vẽ, Vật liệu, Tỷ lệ, Số hiệu (vd: KT-01), Người vẽ, Người kiểm tra, Ngày lập.',
        '<strong>2. Cấu hình chuẩn hộp thoại <code>PLOT</code> (Ctrl + P):</strong><br/>1) <em>Printer/Plotter:</em> Chọn máy in vật lý hoặc <strong><code>DWG To PDF.pc3</code></strong> để xuất PDF sắc nét.<br/>2) <em>Paper size:</em> Chọn khổ giấy có chữ <strong>ISO full bleed</strong> (lề trắng bằng 0) để không bị cắt mất nét khung.<br/>3) <em>What to plot:</em> Chọn <code>Layout</code> (nếu in từ Layout với Scale 1:1) hoặc <code>Window</code> (quét 2 góc khung bản vẽ + tích <code>Center the plot</code>).<br/>4) <em>Plot style table (Góc trên phải – Rất quan trọng!):</em><br/>   • <strong><code>monochrome.ctb</code>:</strong> In toàn bộ nét vẽ màu sắc sặc sỡ thành <strong>đen trắng sắc nét chuẩn bản vẽ kỹ thuật</strong> (giữ nguyên độ dày nét của từng Layer)!<br/>   • <strong><code>grayscale.ctb</code>:</strong> In thang độ xám.<br/>   • <strong><code>acad.ctb</code> / <code>None</code>:</strong> In giữ nguyên màu sắc (dùng cho bản vẽ điện nước màu hoặc phối cảnh).<br/>5) <em>Luôn bấm <strong>Preview...</strong> kiểm tra kỹ</em> độ đậm nhạt, font tiếng Việt và khung viền trước khi bấm OK!'
      ],
      commands: [
        { cmd: 'PLOT', alias: 'Ctrl+P', desc: 'Mở hộp thoại thiết lập in ấn ra máy in hoặc xuất tệp PDF' },
        { cmd: 'PREVIEW', alias: 'PRE', desc: 'Xem trước chính xác trang bản vẽ sẽ được in ra giấy' },
        { cmd: 'PUBLISH', alias: 'PUBLISH', desc: 'In hàng loạt nhiều thẻ Layout thành một tệp PDF nhiều trang duy nhất' }
      ],
      syntaxDetails: [
        { cmd: 'In nhanh bản vẽ kỹ thuật đen trắng ra PDF', syntax: 'Ctrl+P → Printer: DWG To PDF.pc3 → Paper: ISO full bleed A3 (420x297) → Plot area: Layout → Scale: 1:1 → Plot style: monochrome.ctb → Preview → OK', detail: 'Tạo ra tệp PDF vector cực nét (phóng to 1000% không bị vỡ hạt) và đúng tỷ lệ từng milimét!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, hoàn thiện bản vẽ kỹ thuật cùng khung viền và khung tên.',
        'Bước 2: Nhấn nút <strong>In / PDF</strong> trên thanh công cụ để mở hộp thoại Print Preview của trình duyệt.',
        'Bước 3: Chọn đích lưu <em>Save as PDF</em>, chọn khổ giấy A4/A3 hướng ngang (Landscape) và kiểm tra khung bản vẽ cân đối giữa trang.'
      ],
      interactiveHint: 'Nút "In / PDF" tích hợp sẵn trên thanh công cụ AutoCAD Lab sử dụng stylesheet in chuyên biệt, tự động ẩn thanh công cụ và chỉ xuất phần bản vẽ sạch sẽ!',
      example: 'Một hồ sơ thiết kế nhà phố gồm 18 tờ Layout (từ KT-01 đến KT-18): thay vì nhấn Ctrl+P 18 lần, kỹ sư dùng lệnh <code>PUBLISH</code> chọn cả 18 thẻ Layout và xuất ra <strong>1 tệp PDF duy nhất gồm 18 trang</strong> sắp xếp theo đúng thứ tự mục lục!',
      exercises: [
        { level: 'Cơ bản', task: 'Liệt kê 5 thông số cốt lõi cần kiểm tra trong hộp thoại PLOT (Ctrl+P) trước khi bấm in một bản vẽ.' },
        { level: 'Trung bình', task: 'Phân biệt kết quả in khi chọn 3 bảng nét: monochrome.ctb, grayscale.ctb và None.' },
        { level: 'Nâng cao', task: 'Giải thích tại sao khi in khổ A3 bằng máy in ảo DWG To PDF.pc3 ta nên chọn "ISO full bleed A3 (420.00 x 297.00 MM)" thay vì "ISO A3" thông thường.' }
      ],
      quizzes: [
        { q: 'Tổ hợp phím tắt chuẩn để mở hộp thoại thiết lập in ấn PLOT là gì?', opts: ['Ctrl + S', 'Ctrl + P', 'Ctrl + L', 'Ctrl + I'], ans: 1, exp: 'Ctrl + P mở hộp thoại PLOT.' },
        { q: 'Để in một bản vẽ có nhiều Layer màu (đỏ, vàng, xanh lá, cyan) thành bản vẽ kỹ thuật ĐEN TRẮNG sắc nét, ta chọn Plot Style Table nào?', opts: ['acad.ctb', 'monochrome.ctb', 'color.ctb', 'None'], ans: 1, exp: 'monochrome.ctb chuyển toàn bộ các nét màu thành mực đen tuyền, giữ nguyên độ dày nét.' },
        { q: 'Máy in ảo tích hợp sẵn trong AutoCAD dùng để xuất bản vẽ ra định dạng PDF vector sắc nét có tên là gì?', opts: ['Microsoft Paint', 'DWG To PDF.pc3 (hoặc AutoCAD PDF)', 'Notepad.exe', 'PNG Exporter'], ans: 1, exp: 'DWG To PDF.pc3 là trình xuất PDF chuẩn chất lượng cao có sẵn của AutoCAD.' },
        { q: 'Lệnh nào cho phép in/xuất hàng loạt 20 thẻ Layout cùng lúc gộp vào duy nhất 1 tệp PDF nhiều trang?', opts: ['PLOT', 'PUBLISH', 'SAVEAS', 'EXPORT'], ans: 1, exp: 'PUBLISH (Batch Plot) chuyên xuất hàng loạt nhiều Layout vào 1 file PDF tổng hợp (Multi-sheet file).' },
        { q: 'Nếu khi in ra giấy từ Layout (tỷ lệ đã đặt ở Viewport), mục Plot Scale trong hộp thoại PLOT phải luôn đặt giá trị bằng bao nhiêu?', opts: ['Fit to paper', '1 : 1 (1 mm = 1 unit) để đảm bảo không làm sai lệch tỷ lệ Viewport', '1 : 100', '2 : 1'], ans: 1, exp: 'Nếu tích "Fit to paper" trên Layout, tờ giấy sẽ bị thu nhỏ nhẹ (vd 0.97×) làm sai lệch tỷ lệ thước đo thật! Luôn để Scale 1:1.' },
        { q: 'Tác dụng của tùy chọn "ISO full bleed" khi chọn khổ giấy trong hộp thoại PLOT là gì?', opts: ['In tràn lề tối đa với lề trống máy in = 0 mm, tránh bị cắt mất viền khung bản vẽ', 'Tự động tô nền màu đen', 'In ra khổ nhỏ hơn', 'In 2 mặt giấy'], ans: 0, exp: 'Khổ giấy "full bleed" loại bỏ khoảng lề chết mặc định của máy in ảo, giữ trọn vẹn khung bản vẽ.' },
        { q: 'Tùy chọn "Center the plot" trong hộp thoại PLOT dùng để làm gì?', opts: ['Vẽ đường tâm vào giữa bản vẽ', 'Tự động căn giữa vùng in (Window/Extents) cân đối vào chính giữa khổ giấy', 'Chỉ in phần trung tâm', 'Xoay giấy 90°'], ans: 1, exp: 'Center the plot đặt hình vẽ cân đối ở giữa tờ giấy, không bị lệch sang góc trái dưới.' },
        { q: 'Bước kiểm tra nào luôn được khuyến cáo thực hiện ngay trước khi nhấn OK in ra giấy để tránh tốn giấy in sai?', opts: ['Tắt màn hình', 'Bấm nút Preview (xem trước bản in) kiểm tra độ đậm nét, phông chữ và lề khung', 'Xóa các Layer', 'Lưu sang file .TXT'], ans: 1, exp: 'Preview hiển thị chính xác 100% hình ảnh thực tế khi ra giấy giúp phát hiện ngay lỗi lệch khung hay mất nét.' },
        { q: 'Khi in bản vẽ có nét mảnh màu xám cho nội thất và nét đen đậm cho tường, ta chọn tùy chọn Plot Style nào là phù hợp nhất?', opts: ['Tùy chỉnh file CTB (vd: Color 8/9 in màu xám nhạt 40% Screening, các màu khác in đen theo độ dày nét)', 'Không in nội thất', 'In toàn bộ màu vàng', 'Không dùng CTB'], ans: 0, exp: 'File CTB tùy chỉnh cho phép định nghĩa chính xác màu nào in đen đậm, màu nào in xám nhạt tạo đẳng cấp cho bản vẽ.' },
        { q: 'Trong hộp thoại PLOT, mục "Drawing orientation" gồm 2 lựa chọn Portrait và Landscape có nghĩa là gì?', opts: ['In màu và in đen trắng', 'Khổ giấy ĐỨNG (Portrait) và khổ giấy NGANG (Landscape)', 'In 2D và in 3D', 'In 1 mặt và in 2 mặt'], ans: 1, exp: 'Portrait là hướng dọc (thường cho A4 đứng), Landscape là hướng ngang (phổ biến nhất cho A4 ngang, A3, A1).' }
      ],
      summary: 'Khung bản vẽ chuẩn TCVN (lề trái 20 mm, khung tên góc dưới phải), thiết lập PLOT (Ctrl+P) với DWG To PDF.pc3, ISO full bleed, Scale 1:1, monochrome.ctb, Preview và PUBLISH hàng loạt.'
    },
    {
      id: 56, chapterId: 14, title: 'Bài 56. Xuất bản vẽ sang PDF, DXF và các định dạng được hỗ trợ',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'plot-export',
      objectives: [
        'Hiểu rõ đặc tính kỹ thuật và mục đích sử dụng của từng định dạng xuất bản vẽ: PDF (in ấn/trình bày), DXF (trao đổi CAD/CAM/CNC), SVG (vector web/đồ họa), PNG (hình ảnh báo cáo) và STL (in 3D).',
        'Biết cách xuất tệp DXF chuẩn (R12/2000/2018 ASCII) sạch sẽ không lỗi khi chuyển sang máy cắt CNC Laser, Plasma hoặc các phần mềm CAD khác.',
        'Thực hành xuất đồng thời cả 4 định dạng (JSON dự án, PNG, SVG, DXF) và in PDF trực tiếp từ AutoCAD Lab.'
      ],
      coreKnowledge: [
        '<strong>Bảng so sánh 5 định dạng xuất phổ biến nhất trong công việc thực tế:</strong><br/>1) <strong><code>.PDF</code> (Portable Document Format):</strong> Định dạng chuẩn để gửi khách hàng duyệt, nộp đồ án, mang ra tiệm in. Lưu vector sắc nét, giữ nguyên phông chữ và hỗ trợ bật/tắt Layer ngay trong trình đọc PDF.<br/>2) <strong><code>.DXF</code> (Drawing Exchange Format – chuẩn mở ASCII):</strong> Định dạng cầu nối quan trọng nhất để xuất bản vẽ 2D sang <strong>máy cắt CNC Laser, Plasma, khắc gỗ, hoặc mở chéo trên LibreCAD, QCAD, FreeCAD, SolidWorks, CorelDRAW</strong>. <em>Mẹo gia công CNC:</em> trước khi xuất DXF, hãy ẩn kích thước/khung tên, chạy <code>OVERKILL</code> xóa nét trùng và giữ duy nhất đường cắt tỷ lệ 1:1!<br/>3) <strong><code>.SVG</code> (Scalable Vector Graphics):</strong> Đồ họa vector chuẩn mở trên web và báo cáo khoa học — phóng to vô hạn không vỡ nét.<br/>4) <strong><code>.PNG</code> (Portable Network Graphics):</strong> Ảnh điểm ảnh độ phân giải cao, chèn ngay vào bài thuyết trình PowerPoint, tài liệu Word.<br/>5) <strong><code>.STL</code> (Stereolithography – dùng cho 3D):</strong> Xuất khối 3D Solid kín (watertight) sang phần mềm cắt lớp (Cura, PrusaSlicer) để <strong>in 3D nhựa</strong>!<br/><em>Lưu ý bản quyền:</em> Định dạng <code>.DWG</code> là định dạng độc quyền của Autodesk; các công cụ học tập mở tuân thủ sử dụng các định dạng mở tiêu chuẩn như <strong>DXF, SVG, JSON, PDF, PNG</strong>.'
      ],
      commands: [
        { cmd: 'EXPORTPDF', alias: 'EPDF', desc: 'Xuất nhanh bản vẽ ra tệp PDF vector chất lượng cao' },
        { cmd: 'DXFOUT', alias: 'DXFOUT', desc: 'Xuất bản vẽ (hoặc chỉ đối tượng được chọn) sang định dạng mở ASCII .DXF' },
        { cmd: 'STLOUT', alias: 'STLOUT', desc: 'Xuất khối rắn 3D Solid sang tệp lưới tam giác .STL phục vụ máy in 3D' },
        { cmd: 'PNGOUT / JPGOUT', alias: 'PNGOUT', desc: 'Xuất vùng vẽ hiện tại ra tệp ảnh độ phân giải cao' }
      ],
      syntaxDetails: [
        { cmd: 'Xuất DXF chuẩn cho máy cắt CNC (DXFOUT)', syntax: '1) Xóa/ẩn kích thước & Hatch, chỉ để lại biên dạng cắt 1:1\n2) Chạy OVERKILL ↵ và PURGE ↵\n3) SAVEAS / DXFOUT → Chọn định dạng AutoCAD R12/LT2 DXF hoặc 2004 DXF', detail: 'Chuẩn DXF R12/AC1009 tương thích với gần như 100% máy cắt CNC Laser và phần mềm CAD trên toàn thế giới!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, hoàn thiện bản vẽ tấm bản mã cơ khí hoặc mặt bằng nhà.',
        'Bước 2: Nhấn nút <strong>Xuất PNG</strong> để tải ảnh sắc nét và mở kiểm tra chất lượng hiển thị.',
        'Bước 3: Nhấn nút <strong>Xuất SVG</strong> để tải tệp đồ họa vector.',
        'Bước 4: Nhấn nút <strong>Xuất DXF</strong> để tải tệp <code>.dxf</code> chuẩn ASCII R12/AC1009 (chứa đầy đủ SECTION HEADER, TABLES/LAYER, ENTITIES: LINE, CIRCLE, ARC, LWPOLYLINE, TEXT) — mở thử bằng Notepad hoặc phần mềm CAD đọc DXF để kiểm chứng!'
      ],
      interactiveHint: 'AutoCAD Lab trên CodeHub hỗ trợ xuất trực tiếp cả 5 định dạng mở tiêu chuẩn: Dự án (.JSON), Ảnh (.PNG), Vector (.SVG), CAD chuẩn công nghiệp (.DXF R12) và In/PDF!',
      example: 'Một nhóm học sinh làm dự án STEM chế tạo xe robot dò line: các bạn vẽ khung gầm xe (có lỗ gắn động cơ và cảm biến) bằng AutoCAD Lab theo đúng đơn vị mm, sau đó bấm <strong>Xuất DXF</strong> mang tệp <code>.dxf</code> ra xưởng cắt mica Laser cắt chính xác từng lỗ ốc khớp hoàn hảo trong lần lắp đầu tiên!',
      exercises: [
        { level: 'Cơ bản', task: 'Mở AutoCAD Lab, vẽ 1 hình cơ khí bất kỳ và thực hành xuất đủ 4 tệp: .JSON (lưu dự án), .PNG, .SVG và .DXF.' },
        { level: 'Trung bình', task: 'So sánh mục đích sử dụng của 5 định dạng tệp: .PDF, .DXF, .SVG, .PNG và .STL.' },
        { level: 'Nâng cao', task: 'Lập danh sách 4 bước kiểm tra bắt buộc đối với một bản vẽ 2D trước khi xuất tệp .DXF gửi xưởng cắt Laser CNC.' }
      ],
      quizzes: [
        { q: 'Định dạng tệp mở nào được sử dụng rộng rãi nhất để gửi bản vẽ biên dạng 2D sang máy cắt CNC Laser, Plasma hoặc trao đổi giữa các phần mềm CAD khác nhau?', opts: ['.DOCX', '.DXF (Drawing Exchange Format)', '.MP4', '.PNG'], ans: 1, exp: 'DXF là chuẩn trao đổi bản vẽ CAD mở được hầu hết máy CNC và phần mềm CAD hỗ trợ.' },
        { q: 'Để gửi mô hình 3D Solid sang phần mềm cắt lớp (như Cura) phục vụ máy IN 3D, ta xuất sang định dạng nào?', opts: ['.STL (bằng lệnh STLOUT)', '.DXF', '.PDF', '.PNG'], ans: 0, exp: 'STL (Stereolithography) biểu diễn bề mặt khối 3D bằng lưới tam giác — chuẩn đầu vào của máy in 3D.' },
        { q: 'Trước khi xuất tệp DXF cho máy cắt Laser CNC, ta cần xử lý các đường kích thước (Dimension), khung tên và Hatch như thế nào?', opts: ['Giữ nguyên tất cả trong tệp DXF cắt', 'Loại bỏ/tách riêng hoàn toàn — tệp DXF cắt CNC chỉ nên chứa duy nhất các đường biên dạng cần cắt ở tỷ lệ 1:1', 'Phóng to gấp đôi', 'Chuyển thành ảnh PNG'], ans: 1, exp: 'Nếu để lẫn kích thước/khung tên, máy cắt laser có thể cắt nhầm cả chữ và đường gióng làm hỏng phôi!' },
        { q: 'Ưu điểm lớn nhất của định dạng .SVG và .PDF so với ảnh điểm ảnh .PNG là gì?', opts: ['Lưu trữ dưới dạng toán học Vector nên phóng to bao nhiêu lần cũng luôn sắc nét tuyệt đối, không bị vỡ hạt (pixelated)', 'Chơi được nhạc', 'Tự động chỉnh sửa 3D', 'Không cần máy tính mở'], ans: 0, exp: 'Vector (SVG, PDF, DXF) lưu phương trình tọa độ hình học nên giữ độ sắc nét hoàn hảo ở mọi mức phóng đại.' },
        { q: 'Lệnh nào trong AutoCAD cho phép xuất riêng các đối tượng được chọn sang tệp DXF?', opts: ['DXFOUT (hoặc SAVEAS chọn *.dxf → Tools → Options → Select objects)', 'PLOT', 'ERASE', 'HATCH'], ans: 0, exp: 'DXFOUT / SAVEAS với tùy chọn Select Objects giúp xuất gọn chỉ đúng chi tiết cần gia công.' },
        { q: 'Định dạng tệp ảnh nào phù hợp nhất để chèn minh họa bản vẽ sắc nét vào bài báo cáo Word hoặc slide PowerPoint?', opts: ['.PNG (nén không mất nét chữ và đường mảnh)', '.BMP chưa nén nặng hàng trăm MB', '.WAV', '.STL'], ans: 0, exp: 'PNG nén không tổn hao (lossless), giữ các đường nét mảnh và chữ viết kỹ thuật sắc nét hơn hẳn JPG.' },
        { q: 'Tệp DXF chuẩn ASCII mở bằng trình soạn thảo văn bản (Notepad) có cấu trúc phân chia theo các khối nào?', opts: ['HEADER, TABLES (Layer/Linetype), BLOCKS, ENTITIES (LINE, CIRCLE, ARC...) và EOF', 'Chỉ chứa ảnh nhị phân', 'Chỉ chứa mã HTML', 'Không đọc được'], ans: 0, exp: 'Chuẩn ASCII DXF có cấu trúc các SECTION rõ ràng (HEADER, TABLES, ENTITIES) rất dễ kiểm chứng và tương thích rộng.' },
        { q: 'Vì sao các công cụ giáo dục mở (như AutoCAD Lab của CodeHub) xuất định dạng mở DXF, SVG, JSON, PDF mà KHÔNG tuyên bố xuất trực tiếp DWG độc quyền?', opts: ['Vì DXF/SVG/PDF là các định dạng mở công khai, hợp pháp, tương thích rộng rãi mà không vi phạm định dạng độc quyền đóng của Autodesk', 'Vì DWG không vẽ được đường thẳng', 'Vì không cần thiết', 'Vì DWG là tệp âm thanh'], ans: 0, exp: 'Tôn trọng bản quyền phần mềm và chuẩn mở: DXF được mọi phần mềm CAD (kể cả AutoCAD) mở trực tiếp hoàn hảo.' },
        { q: 'Khi xuất tệp PDF để gửi đối tác in ấn bản vẽ kỹ thuật, nếu muốn người nhận có thể bật/tắt từng Layer ngay trong phần mềm Adobe Acrobat Reader, ta cần bật tùy chọn nào?', opts: ['Include layer information trong PDF Options', 'Tắt toàn bộ Layer', 'Đổi sang PNG', 'Nén chất lượng thấp nhất'], ans: 0, exp: 'Tích "Include layer information" nhúng trực tiếp danh sách Layer vào tệp PDF.' },
        { q: 'Khi xuất mô hình 3D bằng lệnh STLOUT để in 3D, điều kiện tọa độ quan trọng nhất trong AutoCAD là gì?', opts: ['Khối 3D phải nằm hoàn toàn trong góc phần tám dương (X > 0, Y > 0, Z > 0) và là khối đặc kín', 'Khối phải có tọa độ âm', 'Khối phải rỗng hở mặt', 'Phải ở chế độ 2D Wireframe'], ans: 0, exp: 'Lệnh STLOUT trong AutoCAD yêu cầu toàn bộ khối Solid nằm ở tọa độ dương (+X, +Y, +Z) và kín khít.' }
      ],
      summary: 'Chọn đúng định dạng xuất cho từng mục tiêu: PDF để in ấn/duyệt hồ sơ, DXF (R12 sạch nét trùng) cho CNC và trao đổi CAD, SVG cho vector web, PNG cho thuyết trình và STL cho in 3D.'
    },

    // ==================== CHƯƠNG 15 ====================
    {
      id: 57, chapterId: 15, title: 'Bài 57. Thiết kế bản vẽ chi tiết cơ khí',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'proj-mech',
      objectives: [
        'Thực hiện trọn vẹn Dự án #1: Lập bản vẽ chế tạo hoàn chỉnh cho một chi tiết cơ khí thực tế (Bản mã / Mặt bích gối đỡ có lỗ bu-lông, bo góc và hình cắt).',
        'Vận dụng tổng hợp toàn bộ kỹ năng 2D: Hệ Layer cơ khí, OSNAP/ORTHO, FILLET/ARRAY, HATCH hình cắt, ghi kích thước chuẩn ISO, độ nhám, dung sai và xuất tệp DXF + PDF.',
        'Tự kiểm định bản vẽ đạt chuẩn 100% theo tiêu chí nghiệm thu kỹ thuật.'
      ],
      coreKnowledge: [
        '<strong>Đề bài Dự án Cơ khí (Chi tiết: Tấm Mặt Bích Gối Đỡ – Vật liệu: Thép CT3, dày 16 mm):</strong><br/>• Kích thước bao ngoài: <strong>140 × 90 mm</strong>, bo tròn 4 góc bán kính <strong>R15</strong>.<br/>• Lỗ trục chính ở tâm (70, 45): đường kính <strong>Ø40 H7</strong> (R20) có vát mép miệng lỗ 1.5×45°.<br/>• 2 lỗ lắp bu-lông M12 đối xứng ngang qua tâm (cách tâm mỗi bên 45 mm, tức tại tọa độ (25, 45) và (115, 45)): đường kính lỗ xuyên <strong>Ø14</strong> (R7).<br/>• Yêu cầu trình bày: Đủ 2 hình biểu diễn (Hình chiếu bằng + Hình cắt đứng A–A có HATCH ANSI31), đầy đủ đường trục tâm, ghi kích thước theo chuẩn tâm lỗ, độ nhám bề mặt lỗ <code>Ra 1.6</code>, khung tên A4 ngang và xuất file <code>.DXF</code> sẵn sàng cắt Laser CNC!'
      ],
      commands: [
        { cmd: 'REC + F + C', alias: 'Dựng hình', desc: 'Dựng biên dạng bản mã 140×90, bo góc R15 và hệ thống lỗ' },
        { cmd: 'HATCH (ANSI31)', alias: 'H', desc: 'Tô vật liệu kim loại trên hình cắt đứng A–A' },
        { cmd: 'DLI / DDI / DRA', alias: 'DIM', desc: 'Ghi đầy đủ kích thước tổng, khoảng cách tâm lỗ, đường kính Ø và bán kính R' },
        { cmd: 'DXF / PNG Export', alias: 'Xuất file', desc: 'Xuất tệp bản vẽ hoàn chỉnh kiểm tra và lưu hồ sơ' }
      ],
      syntaxDetails: [
        { cmd: 'Kiểm tra khối lượng & diện tích dự án', syntax: 'Diện tích tấm sau bo góc & khoét 3 lỗ ≈ 140×90 − (4−π)×15² − π×20² − 2×π×7² ≈ 12600 − 193 − 1257 − 308 ≈ 10,842 mm²', detail: 'Với chiều dày 16 mm và khối lượng riêng thép 7.85 g/cm³ → khối lượng chi tiết xấp xỉ <strong>1.36 kg</strong> (ghi vào ô Khối lượng trên khung tên!).' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Bài thực hành #2 (Chi tiết cơ khí bản mã)</strong>.',
        'Bước 2: Chọn Layer <code>Net_Dam</code> dựng hình chiếu bằng 140×90, dùng <code>FILLET R15</code> bo 4 góc và vẽ các lỗ tròn đúng tọa độ.',
        'Bước 3: Chuyển sang Layer <code>Net_Tam</code> vẽ hệ trục đối xứng; gióng thẳng lên dựng Hình cắt đứng dày 16 mm và tô <code>HATCH ANSI31</code> (Layer <code>Mat_Cat</code>).',
        'Bước 4: Ghi đủ kích thước trên Layer <code>Kich_Thuoc</code>, bấm <strong>Kiểm tra bài vẽ</strong> và xuất tệp <strong>DXF + PNG</strong>.'
      ],
      interactiveHint: 'Mở ngay Bài thực hành #2 trên AutoCAD Lab để thực hiện Dự án Cơ khí và xuất tệp DXF cắt CNC thực thụ!',
      example: 'Bản vẽ chế tạo Tấm mặt bích gối đỡ hoàn chỉnh gồm 2 hình chiếu gióng thẳng hàng tuyệt đối, 5 Layer riêng biệt, không 1 đường kích thước cắt chéo nhau, kèm khung tên đầy đủ thông tin vật liệu CT3 và khối lượng 1.36 kg.',
      exercises: [
        { level: 'Cơ bản', task: 'Dựng chính xác hình chiếu bằng Tấm mặt bích 140×90 bo góc R15 kèm 3 lỗ tròn và đạt 100% điểm kiểm tra tự động trên AutoCAD Lab.' },
        { level: 'Trung bình', task: 'Bổ sung Hình cắt đứng A–A dày 16 mm phía trên hình chiếu bằng có tô HATCH ANSI31 và ghi đầy đủ kích thước.' },
        { level: 'Nâng cao', task: 'Chuyển sang 3D CAD Studio dựng mô hình 3D tương ứng của tấm bản mã (BOX/EXTRUDE trừ lỗ trụ bằng SUBTRACT) để kiểm chứng hình dáng không gian!' }
      ],
      quizzes: [
        { q: 'Trong dự án thiết kế Tấm mặt bích 140×90 mm dày 16 mm, để ghi kích thước 2 lỗ bu-lông Ø14 giống nhau đối xứng, cách ghi nào đúng chuẩn nhất?', opts: ['Ghi R7 ở cả 2 lỗ', 'Ghi 2×Ø14 tại 1 lỗ đại diện và ghi khoảng cách giữa hai tâm lỗ là 90 mm', 'Ghi Ø28', 'Không cần ghi đường kính lỗ'], ans: 1, exp: 'Ghi gọn số lượng kèm đường kính (2×Ø14) và định vị chính xác theo khoảng cách giữa các tâm lỗ.' },
        { q: 'Để lắp vừa bu-lông ren M12 (đường kính thân 12 mm) xuyên qua tấm bản mã mà dễ lắp ráp, lỗ trơn trên tấm thường được khoan rộng hơn 1 chút là bao nhiêu?', opts: ['Ø10 mm', 'Ø13.5 hoặc Ø14 mm (lỗ thoát bu-lông chuẩn ISO 273)', 'Ø12.00 mm chặt cứng', 'Ø25 mm'], ans: 1, exp: 'Theo tiêu chuẩn lỗ thoát bu-lông ISO 273 (cấp trung bình), bu-lông M12 dùng lỗ khoan Ø13.5 hoặc Ø14 mm.' },
        { q: 'Khi vẽ hình cắt đứng A–A đi qua tâm 3 lỗ của tấm bản mã, có tất cả bao nhiêu miền kim loại khép kín cần tô HATCH ANSI31?', opts: ['1 miền', '2 miền', '4 miền tách biệt (bị ngăn cách bởi 3 khoảng rỗng của 3 lỗ xuyên)', '6 miền'], ans: 2, exp: '3 lỗ xuyên chia mặt cắt dọc của tấm thành đúng 4 đoạn thành vật liệu đặc tách rời nhau.' },
        { q: 'Trên khung tên bản vẽ cơ khí, thông tin nào bắt buộc phải ghi rõ để xưởng biết mua đúng phôi gia công?', opts: ['Màu sắc Layer', 'Tên vật liệu (vd: Thép CT3 / C45 / Inox 304) và Khối lượng ước tính', 'Tên màn hình máy tính', 'Địa chỉ nhà người vẽ'], ans: 1, exp: 'Vật liệu là thông tin bắt buộc để bộ phận vật tư xuất đúng phôi thép/nhôm/đồng.' },
        { q: 'Nếu muốn gửi bản vẽ tấm bản mã này cho máy cắt Laser CNC cắt biên dạng ngoài và 3 lỗ tròn, ta cần xuất định dạng tệp nào?', opts: ['.DXF (tỷ lệ 1:1, chỉ giữ đường biên cắt sạch sẽ không có kích thước hay khung tên)', '.DOCX', '.MP3', '.JPG'], ans: 0, exp: 'Máy cắt CNC Laser nhận trực tiếp biên dạng vector 1:1 từ tệp DXF.' },
        { q: 'Khi bo tròn 4 góc tấm 140×90 bằng bán kính R15, tâm của cung bo góc trên-phải cách hai cạnh mép ngoài bao nhiêu mm?', opts: ['7.5 mm', '15 mm (đúng bằng bán kính bo R15)', '30 mm', '0 mm'], ans: 1, exp: 'Tâm cung tròn tiếp xúc hai cạnh vuông góc luôn cách mỗi cạnh đúng 1 khoảng bằng bán kính R.' },
        { q: 'Dung sai lỗ trục chính ghi "Ø40 H7" cho biết lỗ này có chức năng gì?', opts: ['Lỗ thoát bu-lông thô', 'Lỗ lắp ghép chính xác (ví dụ lắp ổ lăn hoặc trục định vị) cần gia công doa/mài tinh', 'Lỗ trang trí', 'Lỗ ren'], ans: 1, exp: 'Cấp chính xác IT7 (H7) dành cho lỗ lắp ghép cơ khí chính xác.' },
        { q: 'Trường hợp cần kiểm tra nhanh xem bản vẽ tấm bản mã có bị nét vẽ trùng chồng lên nhau trước khi xuất DXF CNC không, ta dùng lệnh nào?', opts: ['OVERKILL', 'ZOOM', 'HATCH', 'MIRROR'], ans: 0, exp: 'OVERKILL xóa sạch mọi nét vẽ chồng đè trùng lặp.' },
        { q: 'Thứ tự hợp lý nhất khi vẽ bản vẽ chi tiết cơ khí là gì?', opts: ['Khung tên → Hình chiếu chính → Hình cắt → Hatch → Kích thước & Ký hiệu → Kiểm tra xuất file', 'Ghi kích thước trước khi vẽ hình', 'Tô Hatch trước khi vẽ đường bao', 'Xuất PDF trước khi vẽ'], ans: 0, exp: 'Làm tuần tự từ hình học chính xác → hình cắt → Hatch → kích thước → rà soát xuất file giúp bản vẽ mạch lạc, ít sai sót.' },
        { q: 'Mác thép "CT3" (theo TCVN) là loại thép có đặc tính gì rất hay dùng làm bản mã, khung giá đỡ?', opts: ['Thép cacbon kết cấu thông thường, dễ hàn, dễ cắt gọt, dẻo dai và giá thành kinh tế', 'Thép không gỉ siêu cứng', 'Hợp kim nhôm', 'Gang giòn không hàn được'], ans: 0, exp: 'Thép CT3 (tương đương SS400) rất dễ hàn, cắt laser và phổ biến nhất cho kết cấu thép, bản mã.' }
      ],
      summary: 'Dự án #1 giúp bạn hoàn thiện trọn quy trình thiết kế chi tiết cơ khí từ dựng hình chiếu chính xác, hình cắt HATCH, ghi dung sai kích thước đến xuất tệp DXF sẵn sàng cắt Laser CNC.'
    },
    {
      id: 58, chapterId: 15, title: 'Bài 58. Thiết kế mặt bằng nhà ở',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'proj-house',
      objectives: [
        'Thực hiện trọn vẹn Dự án #2: Thiết kế Mặt bằng kiến trúc cho một ngôi nhà ở 1 tầng diện tích ~60 m² (rộng 6 m × dài 10 m).',
        'Vận dụng tổng hợp kỹ năng dựng lưới trục, cột, tường bao 220/tường ngăn 110, đục cửa đi/cửa sổ, bố trí nội thất hợp lý công năng và sơ đồ điện cơ bản.',
        'Trình bày đầy đủ 3 lớp kích thước chuẩn, tên phòng, diện tích m², cốt cao độ và xuất bản vẽ PDF/PNG.'
      ],
      coreKnowledge: [
        '<strong>Đề bài Dự án Kiến trúc (Nhà ở dân dụng 1 tầng – 6000 × 10000 mm):</strong><br/>• <strong>Công năng yêu cầu:</strong> 1 Phòng khách kết hợp bếp ăn (khoảng 28 m²), 2 Phòng ngủ (mỗi phòng ~12 m²), 1 Nhà vệ sinh chung (~4 m²), Sảnh vào có cửa chính rộng 1200 mm.<br/>• <strong>Thông số chuẩn:</strong> Lưới trục (Trục 1–2–3 ngang; Trục A–B–C dọc), Cột 220×220 mm, Tường bao 220 mm, Tường ngăn 110 mm, Cửa phòng ngủ 850 mm, Cửa WC 750 mm, Cửa sổ 1200–1400 mm.<br/>• <strong>Tiêu chuẩn kiểm tra công năng:</strong> Mọi phòng ngủ đều có cửa sổ thông thoáng ánh sáng tự nhiên; nhà vệ sinh đặt gọn cuối nhà tiện đấu nối hộp kỹ thuật nước; lối đi giao thông mạch lạc không xuyên qua phòng ngủ.'
      ],
      commands: [
        { cmd: 'XLINE + OFFSET + TRIM', alias: 'XL / O / TR', desc: 'Dựng khung trục, tường bao 220, tường ngăn 110 và đục lỗ cửa' },
        { cmd: 'ARC + LINE', alias: 'A / L', desc: 'Dựng hệ thống cửa đi mở quay 90° và cửa sổ' },
        { cmd: 'COPY / ROTATE / MIRROR', alias: 'CO / RO / MI', desc: 'Bố trí giường, tủ, sofa, bàn ăn, thiết bị vệ sinh hợp công năng' },
        { cmd: 'DIMLINEAR / DCO', alias: 'DLI / DCO', desc: 'Ghi đủ 3 lớp kích thước kiến trúc chuẩn xung quanh công trình' }
      ],
      syntaxDetails: [
        { cmd: 'Kiểm tra tỷ lệ diện tích công năng (60 m²)', syntax: 'Tổng diện tích sàn = 6 × 10 = 60 m² → Khách+Bếp ~45% | 2 Phòng ngủ ~40% | WC + Giao thông ~15%', detail: 'Tỷ lệ phân bổ công năng vàng đảm bảo không gian sinh hoạt chung rộng rãi và phòng ngủ yên tĩnh.' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Bài thực hành #3 (Mặt bằng nhà)</strong> làm khung khởi đầu.',
        'Bước 2: Chia không gian các phòng (Khách+Bếp, Phòng ngủ 1, Phòng ngủ 2, WC) bằng vách ngăn và dọn góc tường bằng <code>TRIM</code>.',
        'Bước 3: Đục lỗ cửa và vẽ ký hiệu cửa đi (mở quay 90°), cửa sổ trên Layer <code>Net_Manh</code>.',
        'Bước 4: Chuyển sang Layer <code>Noi_That</code> bố trí nội thất (Sofa, Bàn, Giường, Tủ), thêm nhãn tên phòng + kích thước và xuất bản vẽ PDF/PNG.'
      ],
      interactiveHint: 'Hãy tận dụng đầy đủ 8 Layer của AutoCAD Lab (Net_Dam cho tường, Noi_That cho bàn ghế giường tủ, Dien_Nuoc cho đèn/ổ cắm, Kich_Thuoc cho DIM) để hoàn thiện dự án nhà ở!',
      example: 'Ngôi nhà 6×10 m bố trí trục dọc chia đôi 3.2 m + 2.8 m: phía trước 4.5 m dành cho phòng khách + sảnh; giữa là bếp ăn + 1 phòng ngủ; phía sau là phòng ngủ 2 + WC góc phải đảm bảo cả 2 phòng ngủ và bếp đều tiếp xúc mặt thoáng tự nhiên.',
      exercises: [
        { level: 'Cơ bản', task: 'Dựng trọn vẹn tường bao, tường ngăn và hệ thống cửa đi/cửa sổ của ngôi nhà 6×10 m trên AutoCAD Lab (thu gọn tỷ lệ 1:50 thành 120×200 mm).' },
        { level: 'Trung bình', task: 'Bố trí đầy đủ đồ nội thất chuẩn kích thước cho phòng khách, bếp, 2 phòng ngủ và WC trên Layer Noi_That.' },
        { level: 'Nâng cao', task: 'Bổ sung thêm Layer Dien_Nuoc bố trí chiếu sáng cơ bản (mỗi phòng 2–4 đèn + công tắc cạnh cửa) và xuất trọn bộ 2 tệp PNG (1 bản Kiến trúc, 1 bản Điện).' }
      ],
      quizzes: [
        { q: 'Khi thiết kế mặt bằng nhà ở 6×10 m có 2 phòng ngủ, yêu cầu vi khí hậu quan trọng nhất đối với mỗi phòng ngủ là gì?', opts: ['Không cần cửa sổ cho kín gió', 'Mỗi phòng ngủ nên có cửa sổ thông gió và lấy sáng tự nhiên hợp lý', 'Đặt bếp nấu ngay cạnh giường ngủ', 'Cửa phòng ngủ rộng 400 mm'], ans: 1, exp: 'Ánh sáng tự nhiên và thông gió chéo quyết định sức khỏe và chất lượng sống trong phòng ngủ.' },
        { q: 'Để người đi vào phòng ngủ 2 không phải đi xuyên ngang qua giữa phòng ngủ 1, mặt bằng cần tổ chức bộ phận nào?', opts: ['Hành lang / sảnh đệm giao thông chung kết nối độc lập tới cửa từng phòng', 'Đục cửa thông thẳng 2 phòng', 'Đi ra ngoài sân rồi vòng vào', 'Bỏ phòng ngủ 2'], ans: 0, exp: 'Tổ chức giao thông hợp lý đảm bảo sự riêng tư độc lập cho từng phòng ngủ.' },
        { q: 'Bếp nấu và nhà vệ sinh (WC) nên bố trí có mối quan hệ vị trí như thế nào để tối ưu chi phí đường ống cấp thoát nước?', opts: ['Đặt cách xa nhau hai đầu nhà nhất có thể', 'Đặt gần nhau hoặc chung vách kỹ thuật (nhưng cửa WC không mở thẳng nhìn vào bếp ăn) để dùng chung trục cấp thoát nước gọn gàng', 'Đặt bếp bên trong WC', 'Không liên quan'], ans: 1, exp: 'Gom khu ướt (Bếp + WC) gần trục hộp kỹ thuật giúp đường ống ngắn, ít tắc, tiết kiệm chi phí mà vẫn giữ kín đáo hợp vệ sinh.' },
        { q: 'Cửa chính mặt tiền nhà ở 1 tầng thường nên thiết kế mở về phía nào và chiều rộng tối thiểu bao nhiêu?', opts: ['Rộng 600 mm', 'Rộng từ 1200 mm trở lên (cửa 2 cánh hoặc 4 cánh), mở gọn không chắn lối giao thông', 'Rộng 400 mm', 'Không cần cửa chính'], ans: 1, exp: 'Cửa chính ≥ 1200 mm (thường 1400–2400 mm) tạo cảm giác rộng rãi và dễ vận chuyển đồ nội thất lớn (sofa, tủ lạnh).' },
        { q: 'Diện tích sàn phủ bì của ngôi nhà kích thước 6000 × 10000 mm bằng bao nhiêu m²?', opts: ['600 m²', '60 m²', '16 m²', '6000 m²'], ans: 1, exp: '6 m × 10 m = 60 m².' },
        { q: 'Khi vẽ mặt bằng nhà có cột bê tông 220×220 mm nằm trên tường bao 220 mm, cách đặt cột thẩm mỹ nhất là gì?', opts: ['Đặt cột thò hẳn vào giữa phòng ngủ', 'Đặt cột phẳng giấu gọn hoàn toàn bên trong bề dày tường 220 mm để mặt tường trong phòng phẳng đẹp dễ kê tủ', 'Không cần cột', 'Đặt cột nghiêng 45°'], ans: 1, exp: 'Giấu cột 220×220 vừa khít tường bao 220 mm giúp không gian nội thất vuông vức, không có góc cột lồi xấu.' },
        { q: 'Trước khi ghi kích thước hoàn thiện mặt bằng nhà, ta kiểm tra tính khớp toán học của 3 lớp kích thước bằng cách nào?', opts: ['Cộng tổng tất cả các số ở Lớp 1 (mảng tường + cửa) và tổng Lớp 2 (khoảng trục) phải BẰNG CHÍNH XÁC con số tổng ở Lớp 3', 'Chỉ cần nhìn đẹp mắt', 'Không cần cộng kiểm tra', 'Làm tròn lên hàng mét'], ans: 0, exp: 'Kiểm tra tổng 3 lớp kích thước khớp tuyệt đối giúp loại bỏ hoàn toàn sai sót khi thợ xây định vị tường và cửa.' },
        { q: 'Cốt cao độ nền nhà tầng 1 (+0.000) so với mặt sân vườn bên ngoài thường được tôn cao hơn bao nhiêu bậc (mỗi bậc 150 mm) để chống ngập mưa?', opts: ['Thấp hơn mặt sân', 'Cao hơn 3 bậc (tức cốt sân khoảng -0.450 m)', 'Bằng mặt đường', 'Cao hơn 2 mét'], ans: 1, exp: 'Tôn nền nhà cao hơn sân 3 bậc (450 mm) hoặc 5 bậc (750 mm) giúp nhà khô ráo, thoáng và tránh ngập úng.' },
        { q: 'Khi bố trí bàn ăn và khu bếp, cần tránh điều nào sau đây?', opts: ['Có ánh sáng đầy đủ', 'Đặt cửa nhà vệ sinh mở thẳng trực diện vào bàn ăn hoặc bếp nấu', 'Có lối đi rộng ≥ 900 mm quanh bàn ăn', 'Có quạt hút mùi'], ans: 1, exp: 'Cửa WC cần đặt kín đáo, tránh hướng thẳng vào khu vực ăn uống để đảm bảo vệ sinh và thẩm mỹ.' },
        { q: 'Bản vẽ mặt bằng nhà hoàn chỉnh gửi chủ đầu tư nên được xuất định dạng nào để dễ xem trên điện thoại và in khổ A3 sắc nét?', opts: ['.PDF (và .PNG minh họa)', '.TXT', '.WAV', '.EXE'], ans: 0, exp: 'PDF là định dạng phổ quát nhất để duyệt hồ sơ trên mọi thiết bị và mang ra tiệm in đúng tỷ lệ.' }
      ],
      summary: 'Dự án #2 tổng hợp toàn bộ quy trình kiến trúc 2D: phân bổ công năng 60 m² khoa học, dựng hệ tường/cửa chuẩn xác, bố trí nội thất thoáng giao thông và kiểm tra khớp 3 lớp kích thước.'
    },
    {
      id: 59, chapterId: 15, title: 'Bài 59. Thiết kế mô hình nội thất 3D',
      labMode: '3d', labPreset: '3d-furniture', diagram: 'proj-3d-furniture',
      objectives: [
        'Thực hiện trọn vẹn Dự án #3: Thiết kế mô hình 3D một bộ bàn làm việc / bàn học hiện đại kèm ghế và kệ sách hoàn chỉnh.',
        'Vận dụng tổng hợp lệnh 3D: BOX, CYLINDER, EXTRUDE, SUBTRACT (tạo hốc ngăn kéo/kệ), FILLETEDGE, 3DMOVE/3DROTATE, gán vật liệu Gỗ + Thép + Kính và xoay ViewCube kiểm tra mọi góc độ.',
        'Hiểu cách xuất hình chiếu 2D (FLATSHOT / VIEWBASE) từ mô hình 3D để triển khai bản vẽ sản xuất xưởng mộc.'
      ],
      coreKnowledge: [
        '<strong>Đề bài Dự án Nội thất 3D (Bàn học thông minh hiện đại):</strong><br/>• <strong>Kích thước tổng thể:</strong> Dài <code>1200 mm</code> × Sâu <code>600 mm</code> × Cao <code>750 mm</code>.<br/>• <strong>Mặt bàn gỗ công nghiệp MDF phủ Melamine:</strong> Dày <code>25 mm</code> (bo nhẹ cạnh an toàn R3).<br/>• <strong>Khung chân thép hộp 40×40 mm:</strong> Cao <code>725 mm</code> sơn tĩnh điện đen mờ, có thanh giằng ngang chịu lực phía sau.<br/>• <strong>Hộc tủ 2 ngăn kéo bên phải:</strong> Rộng <code>400 mm</code> × Sâu <code>550 mm</code> × Cao <code>500 mm</code>, khoét rãnh tay nắm âm bằng <code>SUBTRACT</code>.<br/>• <strong>Lỗ luồn dây điện tròn Ø60 mm</strong> trên góc mặt bàn khoét bằng <code>SUBTRACT</code> (CYLINDER).',
        '<strong>Kỹ thuật xuất bản vẽ sản xuất 2D tự động từ mô hình 3D:</strong> Dùng lệnh <code>FLATSHOT</code> (hoặc <code>VIEWBASE</code> trên Layout) để AutoCAD tự động chiếu ra đủ 3 hình chiếu Đứng – Bằng – Cạnh chuẩn xác 100% có cả nét thấy lẫn nét khuất chỉ trong 3 giây!'
      ],
      commands: [
        { cmd: 'BOX + SUBTRACT', alias: 'BOX / SU', desc: 'Dựng mặt bàn, khung chân, hộc tủ và khoét lỗ luồn dây cáp Ø60' },
        { cmd: '3DMOVE / COPY', alias: '3M / CO', desc: 'Lắp ghép chính xác các thanh chân bàn, thanh giằng và ngăn kéo' },
        { cmd: 'MATERIALS', alias: 'MAT', desc: 'Gán vật liệu Gỗ sồi cho mặt bàn/hộc tủ và Thép đen cho khung chân' },
        { cmd: 'FLATSHOT / VIEWBASE', alias: 'FLATSHOT', desc: 'Tự động chiếu xuất 3 hình chiếu 2D từ mô hình 3D sang bản vẽ sản xuất' }
      ],
      syntaxDetails: [
        { cmd: 'Trích xuất hình chiếu 2D từ khối 3D bằng FLATSHOT', syntax: 'Chuyển góc nhìn chuẩn (Front/Top/Right) → Command: FLATSHOT ↵ → Tích "Show obscured lines" (nét đứt cho cạnh khuất) → Create', detail: 'Biến bất kỳ mô hình 3D phức tạp nào thành hình chiếu 2D chuẩn xác không cần dựng tay lại từ đầu!' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ 3D CAD Studio → Chọn mô hình Nội thất 3D (Bàn làm việc / Khối lắp ghép)</strong>.',
        'Bước 2: Điều chỉnh tham số chiều dài, chiều rộng, chiều cao chuẩn nhân trắc học (1200×600×750 mm) và quan sát độ cân đối của kết cấu.',
        'Bước 3: Chuyển đổi vật liệu sang <strong>Gỗ sồi (Wood)</strong> và <strong>Thép (Steel)</strong>, xoay Orbit 360° kiểm tra từ mặt trước, mặt sau, dưới gầm bàn và trên đỉnh.',
        'Bước 4: Hoàn thiện Bài thực hành #8 trên 3D CAD Studio và xuất ảnh PNG phối cảnh 3D.'
      ],
      interactiveHint: 'Mở 3D CAD Studio trên AutoCAD Lab và chọn mẫu "Nội thất 3D – Bàn học hiện đại" để tùy chỉnh kích thước, đổi vật liệu Gỗ/Kim loại và xoay ngắm 360°!',
      example: 'Một xưởng nội thất gỗ nhận đơn đặt đóng bàn học 1200×600×750 mm: kỹ sư dựng mô hình 3D gán vân Gỗ Sồi + Chân Thép để khách duyệt góc nhìn phối cảnh, sau đó dùng <code>VIEWBASE</code> xuất ngay 3 hình chiếu ghi kích thước cắt gỗ (Cut list) cho thợ mộc gia công chính xác từng milimét.',
      exercises: [
        { level: 'Cơ bản', task: 'Trên 3D CAD Studio của AutoCAD Lab, khám phá mô hình 3D Bàn học hiện đại, chỉnh thử chiều dài từ 1000 đến 1600 mm và xuất ảnh PNG góc nhìn SW Isometric.' },
        { level: 'Trung bình', task: 'Lập bảng thống kê cắt vật liệu (Cut List: Tên chi tiết, Số lượng, Kích thước D×R×Dày mm, Vật liệu) cho chiếc bàn học 1200×600×750 mm.' },
        { level: 'Nâng cao', task: 'Giải thích quy trình chuyển đổi từ mô hình nội thất 3D sang bản vẽ 2D triển khai sản xuất trên Layout bằng lệnh VIEWBASE hoặc FLATSHOT.' }
      ],
      quizzes: [
        { q: 'Chiều cao mặt bàn làm việc / bàn học tiêu chuẩn nhân trắc học cho người lớn và học sinh THPT là bao nhiêu mm?', opts: ['500 mm', '750 mm (từ 720 đến 750 mm)', '1100 mm', '450 mm'], ans: 1, exp: 'Chiều cao chuẩn bàn làm việc ngồi ghế là 750 mm (ghế ngồi cao 450 mm → chênh lệch 300 mm rất thoải mái cho đùi và cánh tay).' },
        { q: 'Lệnh nào trong AutoCAD 3D tự động chiếu tạo ra hình chiếu 2D (bao gồm cả nét thấy và nét đứt khuất) từ góc nhìn hiện tại của mô hình 3D?', opts: ['FLATSHOT (hoặc VIEWBASE)', 'HATCH', 'TRIM', 'OFFSET'], ans: 0, exp: 'FLATSHOT tạo Block 2D phẳng của góc nhìn 3D hiện tại; VIEWBASE tạo tự động bộ hình chiếu liên kết động trên Layout.' },
        { q: 'Để khoét lỗ tròn luồn dây điện Ø60 mm xuyên qua mặt bàn gỗ 3D dày 25 mm, ta dùng cặp lệnh nào?', opts: ['CYLINDER + UNION', 'CYLINDER (R=30, H=40) + SUBTRACT (trừ khỏi mặt bàn)', 'SPHERE + INTERSECT', 'ARC + TRIM'], ans: 1, exp: 'Tạo khối trụ R30 cao hơn chiều dày mặt bàn rồi dùng SUBTRACT khoét xuyên qua mặt bàn.' },
        { q: 'Khi dựng khung chân thép hộp cho bàn 3D, tại sao ta nên đặt Mặt bàn (Gỗ) và Khung chân (Thép) trên hai LAYER khác nhau?', opts: ['Để dễ gán vật liệu riêng (Gỗ sồi vs Thép sơn đen), dễ ẩn/hiện riêng từng bộ phận và dễ bóc tách khối lượng vật tư', 'Vì không thể vẽ cùng Layer', 'Để tăng kích thước bàn', 'Không cần tách Layer'], ans: 0, exp: 'Phân tách Layer theo vật liệu (NT_Go, NT_Thep, NT_Kinh) giúp quản lý vật liệu và sản xuất cực kỳ chuyên nghiệp.' },
        { q: 'Chiều cao mặt ghế ngồi tiêu chuẩn đi kèm với bàn làm việc cao 750 mm là bao nhiêu mm?', opts: ['250 mm', '450 mm', '700 mm', '900 mm'], ans: 1, exp: 'Mặt ghế ngồi cao ~450 mm (đùi song song mặt đất, bàn chân chạm sàn vững chãi).' },
        { q: 'Để tạo đường bo tròn nhẹ R3 dọc theo cạnh mặt bàn 3D giúp người dùng tì cổ tay không bị đau sắc, ta dùng lệnh nào?', opts: ['CHAMFER 2D', 'FILLETEDGE với R = 3', 'SLICE', 'EXPLODE'], ans: 1, exp: 'FILLETEDGE bo tròn mượt các cạnh của khối rắn 3D.' },
        { q: 'Ưu điểm lớn nhất của lệnh VIEWBASE (Drawing Views trên Layout) so với FLATSHOT khi thiết kế sản phẩm nội thất là gì?', opts: ['VIEWBASE giữ liên kết động: khi bạn sửa kích thước bàn trong 3D, tất cả các hình chiếu 2D trên Layout tự động cập nhật theo!', 'VIEWBASE không cần mô hình 3D', 'FLATSHOT không chạy được', 'VIEWBASE tự in ra giấy'], ans: 0, exp: 'VIEWBASE tạo liên kết tham chiếu hai chiều giữa mô hình 3D Model và các hình chiếu/mặt cắt 2D trên Layout.' },
        { q: 'Thanh giằng ngang liên kết hai chân bàn ở phía dưới gầm bàn có vai trò kết cấu gì?', opts: ['Chỉ để gác chân', 'Chống rung lắc ngang, tăng độ cứng vững khung chân bàn khi sử dụng', 'Làm nặng bàn', 'Không có tác dụng'], ans: 1, exp: 'Thanh giằng tạo khung cứng chữ H giúp bàn không bị xiêu vẹo theo phương ngang.' },
        { q: 'Vật liệu "MDF phủ Melamine dày 17–25 mm" thường được sử dụng làm bộ phận nào trong thiết kế nội thất hiện đại?', opts: ['Cột chịu lực ngôi nhà', 'Mặt bàn, cánh tủ quần áo, vách kệ sách với bề mặt chống trầy và nhiều vân gỗ đẹp', 'Ống thoát nước', 'Dây dẫn điện'], ans: 1, exp: 'Gỗ công nghiệp MDF phủ Melamine phẳng, không cong vênh, rất phổ biến trong sản xuất nội thất CNC.' },
        { q: 'Khi kiểm tra thẩm mỹ tổng thể chiếc bàn 3D bằng camera, góc nhìn nào giúp khách hàng dễ hình dung sản phẩm nhất?', opts: ['Chỉ nhìn thẳng từ dưới gầm lên', 'Góc nhìn phối cảnh 3/4 (Perspective Isometric) kết hợp xoay 360° và ánh sáng dịu', 'Chỉ nhìn 2D Wireframe', 'Nhìn từ phía sau tường'], ans: 1, exp: 'Góc nhìn 3/4 Perspective thể hiện trọn vẹn cả mặt bàn, mặt trước ngăn kéo và kết cấu khung chân.' }
      ],
      summary: 'Dự án #3 kết nối thiết kế 3D với sản xuất thực tế: dựng mô hình nội thất 3D chuẩn nhân trắc (1200×600×750), phân tách Layer theo vật liệu Gỗ/Thép và trích xuất hình chiếu 2D tự động.'
    },
    {
      id: 60, chapterId: 15, title: 'Bài 60. Dự án cuối khóa và đánh giá năng lực',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'proj-capstone',
      objectives: [
        'Tổng kết toàn bộ hệ thống kiến thức 15 Chương – 60 Bài học AutoCAD từ Cơ bản 2D đến Nâng cao 3D và Xuất bản hồ sơ.',
        'Thực hiện Dự án cuối khóa (Capstone Project) tích hợp: lựa chọn 1 trong 3 đề tài chuyên ngành (Cơ khí – Kiến trúc – Nội thất 3D) đạt đầy đủ bộ 10 tiêu chí chất lượng.',
        'Hoàn thành bài kiểm tra tổng hợp đánh giá năng lực chuẩn đầu ra thiết kế kỹ thuật CAD trên Học viện CodeHub.'
      ],
      coreKnowledge: [
        '<strong>Bộ 10 Tiêu chí Vàng đánh giá năng lực Hoàn thành Khóa học AutoCAD CodeHub:</strong><br/>1) <em>Chuẩn hệ đơn vị & tọa độ:</em> Vẽ đúng tỷ lệ thật 1:1 (mm), dùng thành thạo OSNAP (F3), ORTHO (F8), Polar (F10).<br/>2) <em>Làm chủ lệnh vẽ & hiệu chỉnh:</em> Phối hợp mượt mà LINE, CIRCLE, ARC, REC, POL, PLINE + MOVE, COPY, ROTATE, SCALE, MIRROR, OFFSET, TRIM, FILLET, ARRAY.<br/>3) <em>Quản lý Layer khoa học:</em> 100% đối tượng đặt đúng Layer và thuộc tính <code>ByLayer</code>, phân cấp độ đậm–mảnh rõ ràng.<br/>4) <em>Ghi kích thước & chú thích chuẩn TCVN:</em> Không chồng chéo, đúng R/Ø, cỡ chữ thống nhất theo tỷ lệ.<br/>5) <em>Mặt cắt & HATCH chính xác:</em> Đúng mẫu vật liệu, không tô nhầm vào lỗ rỗng, có ký hiệu A–A.<br/>6) <em>Tư duy Block & Thư viện:</em> Đóng gói đúng Base Point trên Layer 0, biết tái sử dụng nhanh.<br/>7) <em>Chuyên môn ứng dụng:</em> Đọc – vẽ tốt bản vẽ Cơ khí / Kiến trúc / Điện – Nước.<br/>8) <em>Mô hình hóa 3D:</em> Làm chủ UCS, khối cơ bản, EXTRUDE/REVOLVE/SWEEP/LOFT và Boolean UNION/SUBTRACT/INTERSECT.<br/>9) <em>Trình bày & Xuất hồ sơ:</em> Chuẩn hóa Layout, Viewport khóa tỷ lệ, khung tên TCVN, xuất PDF/DXF/SVG/PNG sạch lỗi.<br/>10) <em>Ý thức kiểm tra chất lượng:</em> Biết rà soát xung đột, chạy OVERKILL/PURGE và lưu trữ dự án gọn gàng.',
        '<strong>Lộ trình phát triển tiếp theo sau khóa học:</strong> Từ nền tảng AutoCAD vững chắc này, bạn đã hoàn toàn đủ năng lực tiến xa sang <em>SolidWorks / Inventor / Fusion 360</em> (cho Cơ khí chuyên sâu), <em>Revit / SketchUp / BIM</em> (cho Kiến trúc – Xây dựng) hoặc lập trình tự động hóa <em>AutoLISP</em>!'
      ],
      commands: [
        { cmd: 'Toàn bộ 50+ lệnh cốt lõi', alias: 'A → Z', desc: 'Sử dụng công cụ "Tra cứu lệnh AutoCAD" ngay trên trang môn học bất kỳ lúc nào' },
        { cmd: 'AutoCAD Lab 2D & 3D', alias: 'Thực hành', desc: 'Hoàn thành trọn vẹn 8 bài thực hành có chấm điểm tự động và xuất bộ sản phẩm dự án' }
      ],
      syntaxDetails: [
        { cmd: 'Bộ sản phẩm nộp Dự án cuối khóa', syntax: '1) Tệp dự án gốc (.JSON)\n2) Tệp trao đổi kỹ thuật (.DXF R12)\n3) Tệp ảnh & vector trình bày (.PNG / .SVG)\n4) Bản in hoàn chỉnh (.PDF có khung tên)', detail: 'Chúc mừng bạn đã hoàn thành trọn vẹn 60 bài học AutoCAD trên Học viện CodeHub!' }
      ],
      steps: [
        'Bước 1: Chọn 1 trong 3 đề tài Capstone: (A) Bộ chi tiết cơ khí + hình cắt + khối 3D; (B) Mặt bằng nhà ở 6×10 m + nội thất + sơ đồ điện; (C) Mô hình nội thất 3D + bản vẽ triển khai 2D.',
        'Bước 2: Mở AutoCAD Lab, hoàn thành đủ cả phần 2D CAD và 3D CAD, tự rà soát qua Bộ 10 Tiêu chí Vàng.',
        'Bước 3: Hoàn thành bài Trắc nghiệm đánh giá năng lực tổng hợp 10 câu ngay bên dưới để đạt 100% tiến độ khóa học AutoCAD!'
      ],
      interactiveHint: 'Hãy kiểm tra thanh tiến độ khóa học ở đầu trang và chinh phục trọn vẹn cả 8 Bài thực hành tự động chấm điểm trong AutoCAD Lab!',
      example: 'Học sinh hoàn thành xuất sắc Dự án cuối khóa sẽ sở hữu một Portfolio kỹ thuật số gồm đủ tệp dự án CAD, tệp cắt CNC DXF, bản vẽ PDF có khung tên mang tên chính mình và ảnh phối cảnh 3D ấn tượng!',
      exercises: [
        { level: 'Cơ bản', task: 'Hoàn thành đạt 100% ít nhất 4 bài thực hành tự động chấm điểm đầu tiên trong AutoCAD Lab.' },
        { level: 'Trung bình', task: 'Hoàn thành đạt 100% toàn bộ 8 bài thực hành (2D + 3D) trong AutoCAD Lab.' },
        { level: 'Nâng cao', task: 'Tự thiết kế hoàn chỉnh 1 Dự án Capstone cá nhân (Cơ khí hoặc Kiến trúc hoặc Nội thất 3D) và xuất đủ bộ 4 tệp JSON + DXF + SVG + PDF.' }
      ],
      quizzes: [
        { q: 'Nguyên tắc thiết kế quan trọng nhất xuyên suốt từ bài 1 đến bài 60 về tỷ lệ dựng hình trong Model Space là gì?', opts: ['Luôn chia nhỏ theo khổ giấy A4', 'Luôn vẽ theo kích thước THẬT 1:1 (mm) trong Model Space và chia tỷ lệ hiển thị bằng Viewport trên Paper Space', 'Luôn vẽ tỷ lệ 1:100', 'Vẽ bằng đơn vị inch rồi quy đổi'], ans: 1, exp: 'Vẽ thật 1:1 trong Model Space đảm bảo tính chính xác toán học tuyệt đối và dễ tái sử dụng cho CNC, 3D và Layout.' },
        { q: 'Chuỗi phím tắt nào tương ứng đúng với 5 lệnh: LINE, CIRCLE, OFFSET, TRIM và FILLET?', opts: ['L, C, O, TR, F', 'LN, CI, OF, TM, FI', 'L, CR, OS, T, FL', 'LI, C, O, TR, F'], ans: 0, exp: 'L = LINE, C = CIRCLE, O = OFFSET, TR = TRIM, F = FILLET.' },
        { q: 'Để đảm bảo bản vẽ khép kín hoàn hảo, không hở vi mô và các nét giao cắt chính xác tuyệt đối, 2 công cụ hỗ trợ nào luôn cần phối hợp?', opts: ['GRID và ZOOM', 'OSNAP (F3) kết hợp ORTHO (F8) hoặc Polar Tracking (F10)', 'SNAP và HATCH', 'PAN và REGEN'], ans: 1, exp: 'OSNAP (F3) kết hợp ORTHO/POLAR là nền tảng tạo ra mọi bản vẽ kỹ thuật chính xác.' },
        { q: 'Một đối tượng thuộc Layer "Net_Dam" muốn thay đổi đồng bộ màu sắc và độ dày theo bảng Layer thì thuộc tính Color, Linetype, Lineweight của nó phải để ở chế độ nào?', opts: ['ByBlock', 'ByLayer', 'Red', 'Continuous cứng'], ans: 1, exp: 'Chế độ ByLayer giúp kiểm soát đồng bộ 100% bản vẽ từ một bảng Layer duy nhất.' },
        { q: 'Theo TCVN (phương pháp chiếu góc thứ nhất), trên tờ bản vẽ cơ khí, Hình chiếu BẰNG và Hình chiếu CẠNH trái được đặt lần lượt ở đâu so với Hình chiếu ĐỨNG?', opts: ['Phía trên và bên trái', 'Phía DƯỚI và bên PHẢI', 'Phía dưới và bên trái', 'Phía trên và bên phải'], ans: 1, exp: 'Chiếu góc thứ nhất (TCVN/ISO-E): Hình chiếu bằng đặt dưới Hình chiếu đứng, Hình chiếu cạnh (nhìn từ trái sang) đặt bên phải.' },
        { q: 'Để tạo nhanh một khối trụ rỗng hoặc trục bậc 3D có nhiều vai và rãnh chỉ từ 1 biên dạng nửa mặt cắt 2D, lệnh nào tối ưu nhất?', opts: ['BOX', 'REVOLVE (REV)', 'SPHERE', 'SLICE'], ans: 1, exp: 'REVOLVE xoay biên dạng 2D quanh trục tạo ra mọi khối tròn xoay phức tạp trong 1 thao tác.' },
        { q: 'Để đục một lỗ tròn xuyên suốt qua một khối hộp 3D Solid bằng phép toán Boolean, ta thực hiện lệnh nào với thứ tự nào?', opts: ['UNION chọn cả hai', 'SUBTRACT (SU) → chọn Khối hộp → Enter → chọn Khối trụ đi trừ → Enter', 'INTERSECT chọn cả hai', 'SUBTRACT chọn Khối trụ trước rồi chọn Khối hộp'], ans: 1, exp: 'SUBTRACT luôn chọn đối tượng giữ lại (A) trước, Enter, rồi chọn đối tượng đi cắt (B) sau.' },
        { q: 'Sau khi đặt đúng tỷ lệ 1:50 cho một Viewport trên Layout, 2 việc bắt buộc cần làm để bản in sạch đẹp và đúng tỷ lệ là gì?', opts: ['Khóa Display Locked = Yes và đặt khung Viewport vào Layer No Plot', 'Xóa Viewport và phóng to Model', 'Chuyển sang 2D Wireframe', 'Dùng lệnh EXPLODE phá khung'], ans: 0, exp: 'Khóa Viewport chống lệch tỷ lệ khi zoom; Layer No Plot giấu viền khung thừa khi in.' },
        { q: 'Để xuất bản vẽ kỹ thuật sang máy cắt CNC Laser và sang máy in 3D, hai định dạng tệp tương ứng là gì?', opts: ['.PNG và .MP4', '.DXF (cho cắt CNC 2D) và .STL (cho in 3D)', '.DOCX và .PDF', '.HTML và .CSS'], ans: 1, exp: 'DXF là chuẩn mở cho gia công cắt 2D CNC; STL là chuẩn lưới tam giác cho máy in 3D.' },
        { q: 'Trên Học viện CodeHub, Phòng thực hành AutoCAD Lab có bản chất là gì?', opts: ['Phần mềm AutoCAD thương mại của hãng Autodesk', 'Công cụ mô phỏng học tập thiết kế kỹ thuật 2D/3D độc lập chạy trực tiếp trên trình duyệt giúp học sinh thực hành không cần cài đặt', 'Trò chơi giải trí', 'Phần mềm chỉnh sửa video'], ans: 1, exp: 'AutoCAD Lab trên CodeHub là công cụ mô phỏng học tập độc lập, miễn phí, chạy trực tiếp bằng HTML5 Canvas, không phải phần mềm thương mại của Autodesk.' }
      ],
      summary: 'Chúc mừng bạn đã hoàn thành trọn vẹn hành trình 15 Chương – 60 Bài học AutoCAD từ cơ bản đến nâng cao trên Học viện CodeHub! Hãy tiếp tục thực hành sáng tạo trên AutoCAD Lab và áp dụng vào các dự án kỹ thuật thực tế.'
    }
  ];

  root.AUTOCAD_CHAPTERS_P3 = AUTOCAD_CHAPTERS_P3;
  root.AUTOCAD_LESSONS_P3 = AUTOCAD_LESSONS_P3;
})(typeof window !== 'undefined' ? window : globalThis);
