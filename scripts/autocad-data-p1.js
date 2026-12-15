/**
 * AutoCAD Course Data - Part 1 (Chapters 1 to 5, Lessons 1 to 20)
 * Học Viện CodeHub - Chương trình AutoCAD từ Cơ bản đến Nâng cao
 * Mỗi bài học gồm đủ 11 thành phần chuẩn + 10 câu hỏi trắc nghiệm chuyên sâu có giải thích.
 */
(function (root) {
  'use strict';

  const AUTOCAD_CHAPTERS_P1 = [
    { id: 1, title: 'CHƯƠNG 1. TỔNG QUAN VỀ AUTOCAD', icon: 'fa-compass-drafting', color: 'blue', desc: 'Hiểu bản chất thiết kế kỹ thuật CAD, làm chủ giao diện, hệ đơn vị chuẩn ISO/TCVN và các hệ tọa độ nền tảng.' },
    { id: 2, title: 'CHƯƠNG 2. CÁC LỆNH VẼ CƠ BẢN', icon: 'fa-pen-ruler', color: 'cyan', desc: 'Thành thạo nhóm lệnh khởi tạo hình học 2D: LINE, CIRCLE, ARC, RECTANGLE, POLYGON, PLINE, ELLIPSE, SPLINE.' },
    { id: 3, title: 'CHƯƠNG 3. CÔNG CỤ HỖ TRỢ VẼ CHÍNH XÁC', icon: 'fa-crosshairs', color: 'orange', desc: 'Sử dụng GRID, SNAP, ORTHO, Polar Tracking và hệ thống truy bắt điểm OSNAP để đạt độ chính xác tuyệt đối.' },
    { id: 4, title: 'CHƯƠNG 4. CÁC LỆNH HIỆU CHỈNH', icon: 'fa-sliders', color: 'indigo', desc: 'Chỉnh sửa, nhân bản và biến đổi đối tượng linh hoạt với MOVE, COPY, ROTATE, SCALE, MIRROR, TRIM, OFFSET, FILLET, ARRAY.' },
    { id: 5, title: 'CHƯƠNG 5. QUẢN LÝ BẢN VẼ', icon: 'fa-layer-group', color: 'emerald', desc: 'Tổ chức Layer chuyên nghiệp, thiết lập màu sắc, kiểu nét, độ dày nét, MATCHPROP và tạo file mẫu DWT chuẩn.' }
  ];

  // Compact lesson builder: every single lesson has bespoke, non-repetitive, technically accurate content + 10 unique MCQs.
  const AUTOCAD_LESSONS_P1 = [
    // ==================== CHƯƠNG 1 ====================
    {
      id: 1, chapterId: 1, title: 'Bài 1. Giới thiệu AutoCAD và ứng dụng thực tế',
      labMode: '2d', labPreset: 'demo-intro', diagram: 'cad-overview',
      objectives: [
        'Hiểu khái niệm CAD (Computer-Aided Design) và vai trò của phần mềm thiết kế kỹ thuật 2D/3D trong công nghiệp hiện đại.',
        'Phân biệt các lĩnh vực ứng dụng thực tế: Cơ khí chế tạo, Kiến trúc – Xây dựng, Hệ thống Cơ Điện (MEP) và Quy hoạch.',
        'Nhận biết định dạng tệp bản vẽ kỹ thuật phổ biến (.DWG, .DXF, .DWT, .PDF) và quy trình làm việc chuẩn.'
      ],
      coreKnowledge: [
        '<strong>CAD (Computer-Aided Design)</strong> là công nghệ thiết kế có sự hỗ trợ của máy tính, thay thế phương pháp vẽ tay truyền thống bằng bút mực và thước kẻ, giúp tăng độ chính xác tới hàng phần nghìn milimét và dễ dàng chỉnh sửa, nhân bản, lưu trữ.',
        '<strong>AutoCAD</strong> là phần mềm CAD đa ngành hàng đầu cho phép dựng bản vẽ kỹ thuật 2D theo tiêu chuẩn quốc tế (ISO, TCVN, ANSI) và mô hình hóa khối rắn/bề mặt 3D.',
        '<strong>Ứng dụng 4 ngành trọng điểm:</strong> (1) <em>Cơ khí</em>: vẽ chi tiết máy, dung sai, bản vẽ lắp, xuất file cắt CNC/Laser; (2) <em>Kiến trúc – Xây dựng</em>: mặt bằng, mặt đứng, mặt cắt, kết cấu thép/bê tông; (3) <em>Điện – Nước (MEP)</em>: sơ đồ cấp điện, chiếu sáng, cấp thoát nước, PCCC; (4) <em>Nội thất</em>: bố trí công năng, kích thước tủ kệ và phối cảnh 3D.',
        '<strong>Các định dạng tệp quan trọng:</strong> <code>.DWG</code> (định dạng gốc lưu trữ đầy đủ đối tượng), <code>.DXF</code> (Drawing Exchange Format – định dạng trao đổi mở giữa các phần mềm CAD/CAM/CNC), <code>.DWT</code> (Drawing Template – bản vẽ mẫu chứa sẵn Layer, kiểu chữ, khung tên), <code>.BAK</code> (tệp sao lưu tự động).'
      ],
      commands: [
        { cmd: 'NEW', alias: 'Ctrl+N', desc: 'Tạo một bản vẽ mới từ tệp mẫu (.DWT)' },
        { cmd: 'OPEN', alias: 'Ctrl+O', desc: 'Mở một tệp bản vẽ đã lưu trên máy tính' },
        { cmd: 'QSAVE', alias: 'Ctrl+S', desc: 'Lưu nhanh bản vẽ hiện hành' },
        { cmd: 'SAVEAS', alias: 'Ctrl+Shift+S', desc: 'Lưu bản vẽ với tên mới hoặc định dạng khác (.DXF, .DWT)' },
        { cmd: 'ABOUT', alias: 'ABOUT', desc: 'Xem thông tin phiên bản và cấu hình môi trường CAD' }
      ],
      syntaxDetails: [
        { cmd: 'NEW (Ctrl+N)', syntax: 'Command: NEW ↵ → Chọn file mẫu (vd: acadiso.dwt) → Open', detail: 'Luôn ưu tiên chọn mẫu hệ mét <code>acadiso.dwt</code> khi thiết kế theo tiêu chuẩn Việt Nam (TCVN) và quốc tế (ISO) dùng đơn vị milimét (mm).' },
        { cmd: 'SAVEAS (Ctrl+Shift+S)', syntax: 'Command: SAVEAS ↵ → Chọn thư mục → Chọn Files of type (.DXF / .DWT) → Save', detail: 'Dùng khi cần xuất tệp <code>.DXF</code> để gửi máy cắt CNC/Laser hoặc lưu làm bản vẽ mẫu chuẩn <code>.DWT</code> cho các dự án sau.' },
        { cmd: 'QSAVE (Ctrl+S)', syntax: 'Command: QSAVE ↵ (hoặc nhấn tổ hợp phím Ctrl + S)', detail: 'Tạo thói quen nhấn <code>Ctrl+S</code> mỗi 5–10 phút để tránh mất dữ liệu khi mất điện hoặc treo máy.' }
      ],
      steps: [
        'Bước 1: Mở môi trường thực hành CAD (hoặc mở Phòng thực hành AutoCAD Lab trên CodeHub).',
        'Bước 2: Chọn tạo bản vẽ mới với hệ đơn vị chuẩn hệ mét (mm – ISO).',
        'Bước 3: Quan sát quy trình thiết kế kỹ thuật chuẩn gồm 5 giai đoạn: Thiết lập môi trường → Vẽ hình học 2D/3D → Quản lý Layer & Ký hiệu → Ghi kích thước & Chú thích → Trình bày Layout & Xuất bản vẽ.',
        'Bước 4: Thử lưu bản vẽ hiện tại ra tệp dự án và mở lại để kiểm tra tính toàn vẹn dữ liệu.'
      ],
      interactiveHint: 'Mở AutoCAD Lab ở chế độ 2D để khám phá trực tiếp không gian mô hình, lưới tọa độ và lưu thử một bản vẽ mẫu.',
      example: 'Một kỹ sư cơ khí cần thiết kế tấm bản mã thép kích thước 120×80 mm có 4 lỗ bu-lông Ø10 mm để đưa vào máy cắt CNC Laser. Thay vì vẽ tay, kỹ sư dựng hình chính xác 1:1 trên CAD, kiểm tra khoảng cách tâm lỗ rồi xuất trực tiếp tệp <code>.DXF</code> gửi xưởng gia công với sai số bằng 0.',
      exercises: [
        { level: 'Cơ bản', task: 'Phân loại 6 loại bản vẽ sau vào đúng ngành (Cơ khí / Kiến trúc / MEP): Mặt bằng tầng 1, Bản vẽ trục khuỷu, Sơ đồ cấp điện chiếu sáng, Bản vẽ lắp hộp giảm tốc, Mặt cắt cầu thang, Sơ đồ cấp nước sinh hoạt.' },
        { level: 'Trung bình', task: 'Mở AutoCAD Lab, vẽ thử 1 hình chữ nhật và 1 hình tròn, sau đó sử dụng chức năng Lưu bản vẽ (.json) và xuất tệp .DXF, .PNG.' },
        { level: 'Nâng cao', task: 'Lập sơ đồ quy trình 5 bước để hoàn thiện một bản vẽ kỹ thuật đạt chuẩn nộp xưởng sản xuất từ ý tưởng ban đầu.' }
      ],
      quizzes: [
        { q: 'CAD là viết tắt của cụm từ tiếng Anh nào sau đây?', opts: ['Computer-Aided Design', 'Computer-Automated Drawing', 'Central Architecture Data', 'Calculated Axis Diagram'], ans: 0, exp: 'CAD là viết tắt của Computer-Aided Design – Thiết kế có sự hỗ trợ của máy tính.' },
        { q: 'Định dạng tệp nào được dùng phổ biến để trao đổi dữ liệu bản vẽ giữa nhiều phần mềm CAD và máy cắt CNC?', opts: ['.DOCX', '.DXF', '.MP4', '.XLSX'], ans: 1, exp: 'DXF (Drawing Exchange Format) là định dạng mở chuyên dùng trao đổi bản vẽ kỹ thuật giữa các hệ thống CAD/CAM/CNC.' },
        { q: 'Khi tạo bản vẽ mới theo hệ mét (mm) chuẩn TCVN/ISO, ta nên chọn tệp mẫu nào?', opts: ['acad.dwt (hệ Inch)', 'acadiso.dwt (hệ Mét)', 'normal.dotx', 'blank.txt'], ans: 1, exp: 'acadiso.dwt được thiết lập sẵn đơn vị milimét (mm) và tiêu chuẩn ISO phù hợp với TCVN.' },
        { q: 'Phần mở rộng .DWT trong AutoCAD dùng để chỉ loại tệp nào?', opts: ['Tệp sao lưu tự động', 'Tệp ảnh chụp màn hình', 'Tệp bản vẽ mẫu (Drawing Template)', 'Tệp phông chữ'], ans: 2, exp: 'DWT là Drawing Template – tệp mẫu lưu sẵn Layer, Text Style, Dim Style và khung tên.' },
        { q: 'Tệp có đuôi .BAK trong thư mục lưu bản vẽ có tác dụng gì?', opts: ['Tệp chứa virus cần xóa ngay', 'Tệp sao lưu tự động phiên bản trước đó', 'Tệp xuất sang máy in 3D', 'Tệp chứa thư viện Block'], ans: 1, exp: 'Tệp .BAK (Backup) được tạo tự động khi lưu bản vẽ để khôi phục dữ liệu khi tệp chính bị lỗi.' },
        { q: 'Tổ hợp phím tắt chuẩn để lưu nhanh bản vẽ hiện tại là gì?', opts: ['Ctrl + P', 'Ctrl + Z', 'Ctrl + S', 'Ctrl + A'], ans: 2, exp: 'Ctrl + S tương ứng với lệnh QSAVE dùng để lưu nhanh bản vẽ hiện hành.' },
        { q: 'Trong bản vẽ kỹ thuật, hệ thống MEP đề cập đến mảng nào?', opts: ['Cơ khí chính xác', 'Điện – Nước – Điều hòa thông gió', 'Quy hoạch đô thị', 'Thiết kế đồ họa quảng cáo'], ans: 1, exp: 'MEP viết tắt của Mechanical, Electrical and Plumbing (Hệ thống cơ điện, cấp thoát nước, thông gió trong công trình).' },
        { q: 'Ưu điểm lớn nhất của thiết kế CAD so với vẽ kỹ thuật thủ công trên giấy là gì?', opts: ['Không cần biết đọc bản vẽ', 'Độ chính xác cao, dễ chỉnh sửa, tái sử dụng thư viện và kết nối sản xuất', 'Tự động xây nhà mà không cần kỹ sư', 'Chỉ dùng để vẽ tranh nghệ thuật'], ans: 1, exp: 'CAD mang lại độ chính xác tuyệt đối, dễ sửa đổi, quản lý lớp đối tượng và xuất trực tiếp cho gia công CNC/in ấn.' },
        { q: 'Trong quy trình vẽ CAD chuẩn, ta nên vẽ đối tượng trong không gian Model với tỷ lệ nào?', opts: ['Tỷ lệ thu nhỏ 1:100', 'Tỷ lệ thật 1:1', 'Tỷ lệ phóng to 2:1', 'Tỷ lệ tùy ý không cần quan tâm'], ans: 1, exp: 'Nguyên tắc vàng trong CAD là luôn vẽ theo kích thước thật 1:1 trong Model Space, sau đó mới đặt tỷ lệ hiển thị trên Paper Space/Layout.' },
        { q: 'Lệnh nào dùng để lưu bản vẽ hiện tại sang một tên tệp mới hoặc định dạng khác như DXF?', opts: ['NEW', 'OPEN', 'SAVEAS', 'CLOSE'], ans: 2, exp: 'SAVEAS (Ctrl+Shift+S) cho phép đổi tên tệp hoặc chọn định dạng lưu mới như .DXF, .DWT.' }
      ],
      summary: 'AutoCAD là công cụ CAD thiết yếu cho Cơ khí, Kiến trúc và MEP. Luôn vẽ tỷ lệ thật 1:1 theo hệ mét (mm), phân biệt rõ các định dạng .DWG, .DXF, .DWT, .BAK và lưu bản vẽ thường xuyên bằng Ctrl+S.'
    },
    {
      id: 2, chapterId: 1, title: 'Bài 2. Làm quen với giao diện AutoCAD',
      labMode: '2d', labPreset: 'demo-intro', diagram: 'cad-interface',
      objectives: [
        'Nhận diện đầy đủ các khu vực chính trên giao diện làm việc CAD: Ribbon, Vùng vẽ (Drawing Area), Dòng lệnh (Command Line), Thanh trạng thái (Status Bar), ViewCube.',
        'Sử dụng thành thạo chuột (Trái, Phải, Con lăn giữa) và các phím chức năng cơ bản (ESC, ENTER, SPACE).',
        'Thực hiện thao tác điều hướng vùng vẽ (Zoom, Pan) nhanh chóng và chính xác.'
      ],
      coreKnowledge: [
        '<strong>Khu vực 1 – Thanh Ribbon & Quick Access Toolbar:</strong> Tập hợp các thẻ công cụ theo nhóm chức năng như <em>Home</em> (Draw, Modify, Annotation, Layers), <em>Insert</em>, <em>Annotate</em>, <em>View</em>.',
        '<strong>Khu vực 2 – Vùng vẽ (Drawing Area) & Con trỏ chữ thập (Crosshair):</strong> Chiếm diện tích lớn nhất, nền tối (xanh navy/xám đậm) giúp bảo vệ mắt và làm nổi bật nét vẽ. Góc dưới trái hiển thị biểu tượng hệ trục tọa độ <strong>UCS</strong> (Oxy).',
        '<strong>Khu vực 3 – Dòng lệnh (Command Line):</strong> "Trái tim" của AutoCAD. Mọi thao tác gõ phím tắt lệnh, nhập tọa độ, bán kính hoặc đọc nhắc lệnh (prompt) đều diễn ra tại đây. Nhấn <code>Ctrl+9</code> để bật/tắt dòng lệnh.',
        '<strong>Khu vực 4 – Thanh trạng thái (Status Bar):</strong> Nằm ở cạnh dưới cùng, hiển thị tọa độ con trỏ thời gian thực và các nút công tắc hỗ trợ vẽ chính xác (GRID, SNAP, ORTHO, POLAR, OSNAP, LWT).',
        '<strong>Thao tác chuột chuẩn kỹ sư CAD:</strong> (1) <em>Chuột trái</em>: chọn điểm, chọn đối tượng; (2) <em>Cuộn con lăn</em>: phóng to / thu nhỏ (Zoom); (3) <em>Nhấn giữ con lăn + kéo</em>: di chuyển vùng nhìn (Pan); (4) <em>Nhấp đúp con lăn</em>: Zoom Extents (hiển thị toàn bộ bản vẽ); (5) <em>Phím Space / Enter</em>: xác nhận lệnh hoặc gọi lại lệnh vừa dùng; (6) <em>Phím Esc</em>: hủy bỏ lệnh đang chạy.'
      ],
      commands: [
        { cmd: 'ZOOM', alias: 'Z', desc: 'Phóng to / thu nhỏ vùng quan sát (Z ↵ E ↵ để xem toàn bộ bản vẽ)' },
        { cmd: 'PAN', alias: 'P', desc: 'Di chuyển khung nhìn bản vẽ mà không thay đổi vị trí đối tượng' },
        { cmd: 'REGEN', alias: 'RE', desc: 'Tái tạo hiển thị màn hình giúp đường tròn, cung tròn mượt trở lại' },
        { cmd: 'UNDO', alias: 'U / Ctrl+Z', desc: 'Hoàn tác thao tác vừa thực hiện' },
        { cmd: 'REDO', alias: 'Ctrl+Y', desc: 'Khôi phục lại thao tác vừa Undo' }
      ],
      syntaxDetails: [
        { cmd: 'ZOOM Extents', syntax: 'Command: Z ↵ → E ↵ (hoặc nhấp đúp nút cuộn giữa chuột)', detail: 'Thu phóng tự động để toàn bộ các đối tượng trên bản vẽ vừa khít khung màn hình. Cực kỳ hữu ích khi bị "lạc" trên không gian vẽ.' },
        { cmd: 'PAN', syntax: 'Command: P ↵ (hoặc nhấn giữ con lăn giữa chuột và kéo)', detail: 'Thao tác PAN chỉ dịch chuyển góc nhìn giống như kéo tờ giấy trên bàn, tuyệt đối không làm thay đổi tọa độ thật của đối tượng.' },
        { cmd: 'Selection Window vs Crossing', syntax: 'Kéo chuột trái→phải: Khung Xanh dương (Window) | Kéo phải→trái: Khung Xanh lá (Crossing)', detail: '<strong>Khung xanh dương</strong> chỉ chọn đối tượng nằm trọn 100% bên trong; <strong>Khung xanh lá</strong> chọn mọi đối tượng chỉ cần chạm vào biên khung.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab và xác định vị trí 5 khu vực: Thanh công cụ vẽ (trái), Thanh hiệu chỉnh, Vùng vẽ chính giữa, Dòng lệnh Command Line (dưới), và Bảng thuộc tính/Layer (phải).',
        'Bước 2: Di chuyển con trỏ chuột trên vùng vẽ và quan sát tọa độ X, Y thay đổi tức thời ở thanh trạng thái.',
        'Bước 3: Dùng con lăn chuột để phóng to lên 200%, thu nhỏ về 50%, nhấn giữ chuột giữa (hoặc chọn công cụ Pan) để trượt vùng nhìn.',
        'Bước 4: Gõ <code>Z</code> nhấn Enter rồi <code>E</code> nhấn Enter (hoặc bấm nút Zoom Extents) để đưa bản vẽ về trung tâm.'
      ],
      interactiveHint: 'Thử gõ lệnh trực tiếp vào thanh Command Line của AutoCAD Lab: gõ L rồi nhấn Enter hoặc Space để kích hoạt lệnh vẽ đoạn thẳng.',
      example: 'Khi vẽ mặt bằng một ngôi nhà rộng 20 mét, bạn cần phóng to vào khu vực phòng vệ sinh để vẽ bồn rửa (Zoom), sau đó nhấn giữ con lăn chuột kéo sang phòng bếp (Pan), rồi nhấp đúp con lăn chuột để nhìn lại tổng thể cả ngôi nhà.',
      exercises: [
        { level: 'Cơ bản', task: 'Thực hành trên AutoCAD Lab: Phóng to đến khi lưới nhìn rõ từng ô nhỏ, dịch chuyển gốc tọa độ (0,0) ra chính giữa màn hình, rồi bấm Zoom Extents.' },
        { level: 'Trung bình', task: 'Vẽ 4 đường thẳng ngẫu nhiên, sau đó thử chọn đối tượng bằng cả 2 cách: kéo từ trái sang phải (Window) và từ phải sang trái (Crossing) để thấy sự khác biệt.' },
        { level: 'Nâng cao', task: 'Thực hành gọi lệnh LINE bằng phím tắt L + Space, vẽ 2 đoạn rồi bấm Esc để thoát, sau đó bấm lại Space để gọi nhanh lại lệnh LINE mà không cần gõ chữ L.' }
      ],
      quizzes: [
        { q: 'Phím nào trên bàn phím dùng để hủy bỏ hoàn toàn lệnh đang thực thi và bỏ chọn đối tượng?', opts: ['Tab', 'Esc', 'Shift', 'Alt'], ans: 1, exp: 'Phím Esc (Escape) luôn dùng để thoát lệnh hiện tại và hủy vùng chọn trong AutoCAD.' },
        { q: 'Ngoài phím Enter, phím nào thường được kỹ sư CAD dùng bằng tay trái để xác nhận lệnh và gọi lại lệnh gần nhất?', opts: ['Phím cách (Spacebar)', 'Phím Caps Lock', 'Phím Home', 'Phím Insert'], ans: 0, exp: 'Trong AutoCAD, Spacebar có chức năng tương đương Enter (trừ khi đang gõ văn bản Text), rất tiện cho tay trái.' },
        { q: 'Thao tác nhấp đúp (double-click) vào con lăn giữa của chuột có tác dụng gì?', opts: ['Xóa toàn bộ bản vẽ', 'Lưu bản vẽ', 'Zoom Extents (hiển thị vừa khít toàn bộ đối tượng)', 'Xoay bản vẽ 90 độ'], ans: 2, exp: 'Nhấp đúp con lăn giữa thực hiện Zoom Extents, giúp hiển thị toàn bộ bản vẽ ngay giữa màn hình.' },
        { q: 'Khi kéo khung chọn từ PHẢI sang TRÁI (khung nét đứt màu xanh lá – Crossing), những đối tượng nào sẽ được chọn?', opts: ['Chỉ đối tượng nằm hoàn toàn bên trong khung', 'Mọi đối tượng nằm trong hoặc chỉ cần chạm vào biên khung', 'Chỉ chọn đường tròn', 'Không chọn đối tượng nào'], ans: 1, exp: 'Khung Crossing (kéo phải sang trái, màu xanh lá) chọn cả đối tượng nằm trong lẫn đối tượng cắt ngang biên khung.' },
        { q: 'Khi kéo khung chọn từ TRÁI sang PHẢI (khung nét liền màu xanh dương – Window), điều kiện để đối tượng được chọn là gì?', opts: ['Chỉ cần chạm nhẹ vào cạnh khung', 'Đối tượng phải nằm trọn vẹn 100% bên trong khung', 'Đối tượng phải có màu xanh dương', 'Đối tượng phải nằm trên Layer 0'], ans: 1, exp: 'Khung Window (kéo trái sang phải, màu xanh dương) chỉ chọn những đối tượng nằm hoàn toàn bên trong nó.' },
        { q: 'Thao tác PAN (nhấn giữ con lăn chuột và kéo) có làm thay đổi tọa độ thật (X, Y) của đối tượng trên bản vẽ không?', opts: ['Có, dịch chuyển toàn bộ tọa độ', 'Không, chỉ di chuyển góc nhìn quan sát', 'Chỉ thay đổi tọa độ X', 'Làm phóng to đối tượng lên 2 lần'], ans: 1, exp: 'PAN chỉ di chuyển khung nhìn của người dùng trên bản vẽ, không hề thay đổi tọa độ thật của đối tượng.' },
        { q: 'Khu vực nào trên giao diện dùng để gõ tên lệnh, nhập số liệu kích thước và đọc câu nhắc của phần mềm?', opts: ['ViewCube', 'Command Line (Dòng lệnh)', 'Title Bar', 'Layout Tab'], ans: 1, exp: 'Command Line (Dòng lệnh) là nơi giao tiếp hai chiều trực tiếp giữa người dùng và AutoCAD.' },
        { q: 'Tổ hợp phím tắt nào dùng để ẩn hoặc hiện thanh Command Line?', opts: ['Ctrl + 1', 'Ctrl + 9', 'Ctrl + 0', 'Ctrl + 5'], ans: 1, exp: 'Ctrl + 9 là phím tắt bật/tắt cửa sổ Command Line trong AutoCAD.' },
        { q: 'Lệnh REGEN (RE) có chức năng gì?', opts: ['Xóa các Layer rỗng', 'Tái tạo lại hiển thị đồ họa trên màn hình cho mượt hơn', 'Chèn hình ảnh vào bản vẽ', 'Đổi màu nền vùng vẽ'], ans: 1, exp: 'REGEN tính toán lại tọa độ hiển thị trên màn hình, giúp các cung tròn/đường tròn bị gãy khúc mịn trở lại.' },
        { q: 'Biểu tượng hai mũi tên vuông góc X, Y ở góc dưới bên trái vùng vẽ là gì?', opts: ['ViewCube', 'UCS Icon (Biểu tượng hệ tọa độ người dùng)', 'Thanh công cụ vẽ', 'La bàn Bắc – Nam'], ans: 1, exp: 'UCS Icon (User Coordinate System) biểu thị phương hướng của các trục tọa độ X, Y (và Z trong 3D).' }
      ],
      summary: 'Làm chủ giao diện CAD bắt đầu từ việc phối hợp chuột phải/trái/giữa, phím Space/Esc, phân biệt chọn khung Window (trái→phải) với Crossing (phải→trái), và luôn theo dõi dòng nhắc ở Command Line.'
    },
    {
      id: 3, chapterId: 1, title: 'Bài 3. Thiết lập môi trường làm việc và đơn vị bản vẽ',
      labMode: '2d', labPreset: 'demo-intro', diagram: 'cad-units',
      objectives: [
        'Biết cách thiết lập đơn vị đo chiều dài (mm, cm, m), góc (độ thập phân, độ-phút-giây) và độ chính xác thập phân bằng lệnh UNITS.',
        'Thiết lập giới hạn vùng vẽ (LIMITS) theo khổ giấy chuẩn ISO (A4, A3, A2, A1, A0).',
        'Cấu hình các tùy chọn môi trường làm việc (OPTIONS): màu nền, độ dài sợi tóc con trỏ, tự động lưu (Autosave).'
      ],
      coreKnowledge: [
        '<strong>Thiết lập đơn vị bằng lệnh <code>UNITS</code> (UN):</strong> Trong thiết kế kỹ thuật Việt Nam (TCVN), đơn vị chiều dài phổ biến là <strong>Decimal</strong> (Thập phân) với <em>Insertion scale</em> là <strong>Millimeters (mm)</strong>; độ chính xác (Precision) chọn <code>0</code> hoặc <code>0.00</code> tùy ngành (Kiến trúc thường dùng <code>0</code> mm, Cơ khí chính xác dùng <code>0.00</code> mm).',
        '<strong>Đơn vị góc:</strong> Mặc định dùng <strong>Decimal Degrees</strong> (Độ thập phân), chiều dương góc tính <strong>ngược chiều kim đồng hồ (Counter-clockwise)</strong> bắt đầu từ trục +X (hướng Đông = 0°).',
        '<strong>Giới hạn bản vẽ <code>LIMITS</code> & Khổ giấy chuẩn ISO 216:</strong> A4 (210×297 mm), A3 (297×420 mm), A2 (420×594 mm), A1 (594×841 mm), A0 (841×1189 mm). Mỗi khổ giấy lớn hơn có diện tích gấp đôi khổ liền trước.',
        '<strong>Thiết lập môi trường <code>OPTIONS</code> (OP):</strong> Điều chỉnh màu nền (Display → Colors), kích thước sợi tóc con trỏ Crosshair size (thường 15–100%), đặt thời gian lưu tự động Automatic Save mỗi 10 phút (Open and Save), và tùy chỉnh độ lớn ô bắt điểm Aperture/Pickbox.'
      ],
      commands: [
        { cmd: 'UNITS', alias: 'UN', desc: 'Mở hộp thoại Drawing Units để cài đặt đơn vị chiều dài, góc và độ chính xác' },
        { cmd: 'LIMITS', alias: 'LIMITS', desc: 'Thiết lập giới hạn khung lưới vùng vẽ theo khổ giấy (vd: 0,0 đến 420,297)' },
        { cmd: 'OPTIONS', alias: 'OP', desc: 'Mở hộp thoại cấu hình hệ thống: hiển thị, lưu tự động, chuột phải, truy bắt' },
        { cmd: 'DWGUNITS', alias: '-DWGUNITS', desc: 'Chuyển đổi đơn vị hệ thống của toàn bộ tệp bản vẽ (mm ↔ m ↔ inch)' },
        { cmd: 'DIST', alias: 'DI', desc: 'Đo nhanh khoảng cách và góc giữa hai điểm bất kỳ để kiểm chứng đơn vị' }
      ],
      syntaxDetails: [
        { cmd: 'UNITS (UN)', syntax: 'Command: UN ↵ → Length Type: Decimal | Precision: 0.00 | Insertion scale: Millimeters → OK', detail: 'Đảm bảo các Block khi chèn từ thư viện vào bản vẽ tự động khớp đúng kích thước mm.' },
        { cmd: 'LIMITS', syntax: 'Command: LIMITS ↵ → Lower left corner: 0,0 ↵ → Upper right corner: 420,297 ↵ → Z ↵ A ↵', detail: 'Sau khi đặt LIMITS (ví dụ khổ A3 ngang 420×297), dùng <code>Z ↵ A ↵</code> (Zoom All) để hiển thị trọn vùng giới hạn.' },
        { cmd: 'OPTIONS (OP)', syntax: 'Command: OP ↵ → Tab Display (Colors, Crosshair) | Tab Open and Save (Autosave = 10 min)', detail: 'Giúp cá nhân hóa giao diện thoải mái nhất cho mắt và phòng ngừa mất bài khi máy tính gặp sự cố.' }
      ],
      steps: [
        'Bước 1: Khởi tạo bản vẽ mới theo hệ mét (mm).',
        'Bước 2: Gõ lệnh <code>UN</code> để kiểm tra hệ đơn vị: Length = Decimal, Precision = 0.00, Angle = Decimal Degrees, Insertion Scale = Millimeters.',
        'Bước 3: Xác định kích thước vùng làm việc phù hợp (ví dụ chi tiết cơ khí nhỏ 420×297 mm hay mặt bằng nhà 15000×20000 mm).',
        'Bước 4: Dùng lệnh đo <code>DI</code> hoặc thước đo trong AutoCAD Lab để kiểm chứng 1 ô lưới tương ứng đúng 10 mm.'
      ],
      interactiveHint: 'Trong AutoCAD Lab, bạn có thể thay đổi khoảng cách lưới (Grid spacing: 5, 10, 20, 50 mm) và bật/tắt chế độ sáng/tối ở thanh tiêu đề.',
      example: 'Khi một bản vẽ kiến trúc dùng đơn vị mét (m) chèn một Block cánh cửa vẽ bằng milimét (mm) mà chưa cài đúng Insertion Scale, cánh cửa sẽ bị phóng to gấp 1000 lần! Thiết lập chuẩn <code>UNITS = Millimeters</code> giúp tránh hoàn toàn lỗi lệch tỷ lệ này.',
      exercises: [
        { level: 'Cơ bản', task: 'Ghi nhớ và đối chiếu kích thước chuẩn (mm) của 5 khổ giấy ISO từ A4 đến A0.' },
        { level: 'Trung bình', task: 'Trên AutoCAD Lab, thiết lập lưới 10 mm và vẽ khung chữ nhật bằng đúng kích thước khổ giấy A4 nằm ngang (297×210 mm).' },
        { level: 'Nâng cao', task: 'Tính chiều dài đường chéo của khổ giấy A3 (420×297 mm) bằng định lý Pythagoras và kiểm chứng trực tiếp bằng công cụ đo kích thước trong AutoCAD Lab.' }
      ],
      quizzes: [
        { q: 'Lệnh nào dùng để mở hộp thoại thiết lập đơn vị chiều dài và đơn vị góc trong AutoCAD?', opts: ['LIMITS', 'UNITS (UN)', 'LAYER', 'STYLE'], ans: 1, exp: 'Lệnh UNITS (phím tắt UN) mở hộp thoại Drawing Units để cài đặt đơn vị đo và độ chính xác.' },
        { q: 'Kích thước tiêu chuẩn của khổ giấy A4 theo ISO 216 là bao nhiêu milimét?', opts: ['210 × 297 mm', '297 × 420 mm', '420 × 594 mm', '148 × 210 mm'], ans: 0, exp: 'Khổ giấy A4 chuẩn quốc tế có kích thước 210 × 297 mm.' },
        { q: 'Kích thước tiêu chuẩn của khổ giấy A3 là bao nhiêu milimét?', opts: ['210 × 297 mm', '297 × 420 mm', '594 × 841 mm', '841 × 1189 mm'], ans: 1, exp: 'Khổ A3 gấp đôi khổ A4, có kích thước 297 × 420 mm.' },
        { q: 'Mặc định trong AutoCAD, góc 0° nằm ở hướng nào và chiều dương của góc xoay theo chiều nào?', opts: ['Hướng Bắc (12h), cùng chiều kim đồng hồ', 'Hướng Đông (+X, 3h), ngược chiều kim đồng hồ', 'Hướng Tây (-X, 9h), cùng chiều kim đồng hồ', 'Hướng Nam (-Y, 6h), ngược chiều kim đồng hồ'], ans: 1, exp: 'Góc 0° mặc định hướng theo trục +X (hướng Đông) và tăng dương theo chiều ngược chiều kim đồng hồ (CCW).' },
        { q: 'Phím tắt lệnh OPTIONS để cấu hình màu nền, độ lớn con trỏ và thời gian tự động lưu là gì?', opts: ['OPT', 'OP', 'SET', 'CFG'], ans: 1, exp: 'OP là lệnh tắt chuẩn của OPTIONS.' },
        { q: 'Độ chính xác thập phân (Precision) nào phù hợp nhất cho bản vẽ cơ khí chế tạo cần hiển thị tới phần trăm milimét?', opts: ['0', '0.0', '0.00', '0.00000000'], ans: 2, exp: 'Bản vẽ cơ khí thường đặt Precision = 0.00 (2 chữ số sau dấu phẩy) để thể hiện chính xác dung sai và kích thước.' },
        { q: 'Mục Insertion Scale trong hộp thoại Drawing Units có vai trò gì?', opts: ['Đổi màu nét vẽ', 'Tự động quy đổi tỷ lệ khi chèn Block hoặc bản vẽ ngoài vào', 'Thay đổi tốc độ chuột', 'Quy định cỡ chữ tiêu đề'], ans: 1, exp: 'Insertion Scale xác định đơn vị thực tế của bản vẽ để AutoCAD tự động quy đổi kích thước khi chèn đối tượng từ tệp khác.' },
        { q: 'Thời gian lưu tự động (Automatic Save) được khuyến nghị thiết lập trong OPTIONS là bao nhiêu phút?', opts: ['120 phút', '10 phút', 'Không cần bật', '60 phút'], ans: 1, exp: 'Đặt Autosave khoảng 5–10 phút giúp giảm thiểu tối đa rủi ro mất công sức khi xảy ra sự cố phần cứng hoặc mất điện.' },
        { q: 'Lệnh LIMITS dùng để làm gì?', opts: ['Giới hạn số lượng Layer tối đa', 'Thiết lập tọa độ góc dưới trái và trên phải của vùng lưới làm việc', 'Giới hạn tốc độ CPU', 'Khóa không cho lưu bản vẽ'], ans: 1, exp: 'LIMITS xác định phạm vi hình chữ nhật của vùng bản vẽ (ví dụ từ 0,0 tới 420,297).' },
        { q: 'Tỷ lệ giữa chiều dài và chiều rộng của mọi khổ giấy dòng A (A0, A1, A2, A3, A4) xấp xỉ bằng bao nhiêu?', opts: ['2 : 1', '1.5 : 1', '√2 : 1 (≈ 1.414)', '1 : 1'], ans: 2, exp: 'Theo chuẩn ISO 216, tỷ lệ cạnh của giấy dòng A là √2 : 1 ≈ 1.414, đảm bảo khi cắt đôi luôn giữ nguyên tỷ lệ.' }
      ],
      summary: 'Thiết lập đúng UNITS (Decimal, Millimeters), chiều dương góc ngược chiều kim đồng hồ, nhớ kích thước khổ giấy ISO và cấu hình OPTIONS (Autosave) là bước chuẩn bị không thể thiếu trước khi vẽ.'
    },
    {
      id: 4, chapterId: 1, title: 'Bài 4. Hệ tọa độ và phương pháp nhập tọa độ',
      labMode: '2d', labPreset: 'ex-basic-rect', diagram: 'cad-coords',
      objectives: [
        'Hiểu rõ hệ trục tọa độ Descartes (Oxy) và tọa độ cực (khoảng cách – góc) trong không gian 2D.',
        'Phân biệt và vận dụng thành thạo 4 phương pháp nhập tọa độ: Tuyệt đối (X,Y), Tương đối (@ΔX,ΔY), Cực tương đối (@D<α) và Nhập trực tiếp (Direct Distance Entry).',
        'Tính toán chính xác tọa độ các đỉnh của đa giác, đường gấp khúc và chi tiết kỹ thuật.'
      ],
      coreKnowledge: [
        '<strong>1. Tọa độ Đề-các tuyệt đối <code>X,Y</code>:</strong> Tính so với gốc tọa độ chung <code>O(0,0)</code> của bản vẽ. Ví dụ: <code>100,50</code> là điểm có hoành độ X = 100 và tung độ Y = 50 tính từ gốc O.',
        '<strong>2. Tọa độ Đề-các tương đối <code>@ΔX,ΔY</code>:</strong> Ký hiệu <code>@</code> nghĩa là "tính từ điểm vừa chấm liền trước". Ví dụ: từ điểm A(20,30), nhập <code>@80,0</code> sẽ vẽ đoạn thẳng ngang sang phải dài 80 mm tới điểm B(100,30).',
        '<strong>3. Tọa độ cực tương đối <code>@D&lt;α</code>:</strong> Xác định điểm tiếp theo cách điểm trước một khoảng cách <code>D</code> theo phương hợp với trục +X một góc <code>α</code> (độ). Ví dụ: <code>@100&lt;45</code> vẽ đoạn dài 100 mm nghiêng lên trên góc 45°; <code>@60&lt;-30</code> (hoặc <code>@60&lt;330</code>) vẽ đoạn dài 60 mm nghiêng xuống dưới 30°.',
        '<strong>4. Nhập khoảng cách trực tiếp (Direct Distance Entry):</strong> Bật ORTHO (F8) hoặc Polar (F10), rê chuột về hướng mong muốn rồi gõ trực tiếp chiều dài (ví dụ <code>80 ↵</code>). Đây là phương pháp nhanh nhất trong thực tế!'
      ],
      commands: [
        { cmd: 'X,Y', alias: 'Tuyệt đối', desc: 'Nhập tọa độ tính từ gốc O(0,0), ví dụ: 50,40' },
        { cmd: '@dX,dY', alias: 'Tương đối', desc: 'Nhập độ dời ΔX, ΔY tính từ điểm liền trước, ví dụ: @100,0' },
        { cmd: '@D<α', alias: 'Cực tương đối', desc: 'Nhập chiều dài D và góc α (độ) từ điểm trước, ví dụ: @80<60' },
        { cmd: 'ID', alias: 'ID', desc: 'Kiểm tra và hiển thị tọa độ chính xác (X, Y, Z) của một điểm bất kỳ' },
        { cmd: 'DYNMODE', alias: 'F12', desc: 'Bật/tắt chế độ nhập động Dynamic Input ngay bên cạnh con trỏ' }
      ],
      syntaxDetails: [
        { cmd: 'Vẽ hình chữ nhật 100×60 bằng tọa độ tương đối', syntax: 'L ↵ → 0,0 ↵ → @100,0 ↵ → @0,60 ↵ → @-100,0 ↵ → C ↵', detail: 'Tùy chọn <code>C</code> (Close) tự động nối điểm hiện tại khép kín về điểm đầu tiên của chuỗi LINE.' },
        { cmd: 'Vẽ tam giác đều cạnh 80 mm bằng tọa độ cực', syntax: 'L ↵ → 0,0 ↵ → @80<0 ↵ → @80<120 ↵ → C ↵', detail: 'Cạnh 1 hướng 0° dài 80; cạnh 2 quay góc trong 60° nên góc so với trục +X là 180° − 60° = 120°.' },
        { cmd: 'Lưu ý dấu phẩy (,) và dấu chấm (.)', syntax: 'Tọa độ thập phân dùng dấu CHẤM (vd: 12.5, 30.25) — ngăn cách X và Y bằng dấu PHẨY (,)', detail: 'Tuyệt đối không dùng dấu phẩy cho phần thập phân vì AutoCAD hiểu dấu phẩy là chuyển từ ô X sang ô Y!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, nhấn vào ô Command Line bên dưới vùng vẽ.',
        'Bước 2: Gõ <code>L</code> nhấn Enter để bắt đầu lệnh LINE.',
        'Bước 3: Gõ <code>0,0</code> nhấn Enter → gõ <code>@120,0</code> nhấn Enter → gõ <code>@0,80</code> nhấn Enter → gõ <code>@-120,0</code> nhấn Enter → gõ <code>C</code> nhấn Enter.',
        'Bước 4: Quan sát hình chữ nhật 120×80 mm hiện ra với độ chính xác từng milimét!'
      ],
      interactiveHint: 'Command Line của AutoCAD Lab hỗ trợ đầy đủ cả 3 cú pháp X,Y — @dX,dY — @D<angle! Hãy gõ trực tiếp để kiểm chứng.',
      example: 'Để vẽ mái nhà nghiêng 30° dài 5000 mm từ đỉnh tường A, bạn không cần tính $\\cos 30^\\circ$ hay $\\sin 30^\\circ$ thủ công: chỉ cần chấm điểm A rồi gõ <code>@5000&lt;30</code> là AutoCAD tự tính tọa độ chính xác tuyệt đối.',
      exercises: [
        { level: 'Cơ bản', task: 'Dùng Command Line trên AutoCAD Lab vẽ hình vuông cạnh 60 mm xuất phát từ điểm (20,20) bằng tọa độ tương đối.' },
        { level: 'Trung bình', task: 'Vẽ một tam giác đều cạnh 100 mm hoàn toàn bằng tọa độ cực tương đối (@100<0, @100<120, C).' },
        { level: 'Nâng cao', task: 'Vẽ biên dạng chữ L có đáy ngang 120 mm, cao trái 80 mm, bề dày cánh đều 30 mm bằng chuỗi tọa độ tương đối khép kín.' }
      ],
      quizzes: [
        { q: 'Ký tự nào đặt ở đầu chuỗi tọa độ để báo cho AutoCAD biết đây là tọa độ TƯƠNG ĐỐI tính từ điểm vừa nhập trước đó?', opts: ['#', '@', '$', '%'], ans: 1, exp: 'Ký tự @ (a còng) biểu thị tọa độ tương đối tính từ điểm cuối cùng vừa xác định.' },
        { q: 'Từ điểm A(30, 40), nếu nhập tọa độ @50,-20 thì điểm B mới sẽ có tọa độ tuyệt đối là bao nhiêu?', opts: ['(50, -20)', '(80, 20)', '(80, 60)', '(-20, 60)'], ans: 1, exp: 'X_B = 30 + 50 = 80; Y_B = 40 + (-20) = 20. Vậy B(80, 20).' },
        { q: 'Cú pháp nào biểu thị tọa độ cực tương đối có chiều dài 75 mm và hợp với trục +X một góc 45°?', opts: ['75,45', '@75,45', '@75<45', '@45<75'], ans: 2, exp: 'Cú pháp tọa độ cực tương đối là @Khoảng_cách<Góc, tức @75<45.' },
        { q: 'Trong AutoCAD, ký tự nào dùng để ngăn cách giá trị hoành độ X và tung độ Y khi nhập tọa độ Đề-các?', opts: ['Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm phẩy (;)', 'Dấu hai chấm (:)'], ans: 1, exp: 'Dấu phẩy (,) ngăn cách X và Y; dấu chấm (.) dùng cho phần thập phân của số.' },
        { q: 'Nhập @100<90 sẽ vẽ đoạn thẳng dài 100 mm theo hướng nào?', opts: ['Ngang sang phải (+X)', 'Ngang sang trái (-X)', 'Thẳng đứng đi lên (+Y)', 'Thẳng đứng đi xuống (-Y)'], ans: 2, exp: 'Góc 90° ngược chiều kim đồng hồ từ trục +X chính là hướng thẳng đứng đi lên (+Y).' },
        { q: 'Nhập @60<180 tương đương với tọa độ Đề-các tương đối nào sau đây?', opts: ['@60,0', '@-60,0', '@0,60', '@0,-60'], ans: 1, exp: 'Góc 180° hướng theo trục âm -X nên ΔX = -60 và ΔY = 0.' },
        { q: 'Để vẽ một đoạn thẳng đi xuống dưới 50 mm từ điểm hiện tại, cách nhập nào sau đây SAI?', opts: ['@0,-50', '@50<270', '@50<-90', '@-50,0'], ans: 3, exp: '@-50,0 vẽ sang trái theo trục X, không phải đi xuống dưới theo trục Y.' },
        { q: 'Khi đang vẽ chuỗi đoạn thẳng bằng lệnh LINE, gõ chữ C rồi nhấn Enter có tác dụng gì?', opts: ['Copy đoạn thẳng', 'Close – nối khép kín về điểm xuất phát đầu tiên', 'Cancel – hủy bỏ lệnh', 'Circle – chuyển sang vẽ đường tròn'], ans: 1, exp: 'Tùy chọn C (Close) tự động vẽ đoạn thẳng cuối cùng nối về điểm đầu tiên để khép kín hình.' },
        { q: 'Từ gốc (0,0), vẽ đoạn 1 là @100<0 đến điểm P1(100,0). Để vẽ cạnh thứ hai của tam giác đều nằm phía trên trục X, ta cần nhập tọa độ cực nào?', opts: ['@100<60', '@100<120', '@100<150', '@100<30'], ans: 1, exp: 'Tại P1(100,0), vector hướng ngược về đỉnh trên tạo với chiều dương +X một góc bù với 60° là 180° - 60° = 120°.' },
        { q: 'Lệnh nào giúp xem nhanh tọa độ X, Y, Z chính xác của một điểm đã có trên bản vẽ?', opts: ['DIST', 'ID', 'AREA', 'LIMITS'], ans: 1, exp: 'Lệnh ID hiển thị tọa độ chính xác X, Y, Z của điểm được chọn ngay trên dòng lệnh.' }
      ],
      summary: 'Thành thạo 4 cách nhập tọa độ: Tuyệt đối (X,Y), Tương đối (@ΔX,ΔY), Cực tương đối (@D<α) và Direct Distance Entry giúp bạn vẽ chính xác mọi hình học mà không cần tính tay hàm lượng giác.'
    },

    // ==================== CHƯƠNG 2 ====================
    {
      id: 5, chapterId: 2, title: 'Bài 5. Vẽ đường thẳng – LINE',
      labMode: '2d', labPreset: 'ex-basic-rect', diagram: 'cmd-line',
      objectives: [
        'Thành thạo lệnh LINE (L) để vẽ đoạn thẳng đơn lẻ và chuỗi đoạn thẳng liên tiếp.',
        'Sử dụng hiệu quả các tùy chọn phụ Undo (U) và Close (C) ngay trong lúc đang chạy lệnh LINE.',
        'Phân biệt đặc điểm hình học của chuỗi đoạn thẳng tạo bởi LINE (các đối tượng rời nhau).'
      ],
      coreKnowledge: [
        '<strong>Bản chất của lệnh <code>LINE</code> (L):</strong> Mỗi đoạn thẳng được vẽ bằng lệnh LINE là một đối tượng độc lập (chỉ có 2 điểm mút Endpoint và 1 trung điểm Midpoint). Khi bạn vẽ 4 cạnh của hình vuông bằng LINE, bản vẽ chứa 4 đối tượng rời nhau.',
        '<strong>Tùy chọn <code>U</code> (Undo) trong lệnh:</strong> Nếu bạn vừa chấm nhầm điểm cuối cùng khi đang vẽ chuỗi nhiều đoạn, chỉ cần gõ <code>U ↵</code> để lùi lại 1 đoạn mà không cần thoát lệnh.',
        '<strong>Tùy chọn <code>C</code> (Close):</strong> Sau khi vẽ ít nhất 2 đoạn thẳng liên tiếp, gõ <code>C ↵</code> để nối chính xác về điểm đầu tiên và kết thúc lệnh.',
        '<strong>Tiếp nối nhanh từ điểm cuối:</strong> Sau khi kết thúc lệnh LINE, nếu nhấn Enter/Space 2 lần liên tiếp, AutoCAD tự động bắt đầu đoạn thẳng mới ngay tại điểm cuối cùng vừa vẽ.'
      ],
      commands: [
        { cmd: 'LINE', alias: 'L', desc: 'Vẽ đoạn thẳng hoặc chuỗi đoạn thẳng liên tiếp' },
        { cmd: 'CLOSE (trong LINE)', alias: 'C', desc: 'Khép kín chuỗi đoạn thẳng về điểm bắt đầu' },
        { cmd: 'UNDO (trong LINE)', alias: 'U', desc: 'Hủy đoạn thẳng vừa vẽ mà không thoát khỏi lệnh LINE' },
        { cmd: 'XLINE', alias: 'XL', desc: 'Vẽ đường thẳng gióng dài vô hạn (Construction Line)' },
        { cmd: 'RAY', alias: 'RAY', desc: 'Vẽ tia thẳng xuất phát từ 1 điểm kéo dài vô hạn về 1 phía' }
      ],
      syntaxDetails: [
        { cmd: 'LINE (L)', syntax: 'Command: L ↵ → Specify first point: (chọn/nhập P1) → Specify next point [Undo]: (P2) → [Close/Undo]: (P3 hoặc C/Enter)', detail: 'Mỗi phân đoạn độc lập, rất dễ cắt tỉa (TRIM), xóa riêng 1 cạnh hoặc gán Layer khác nhau cho từng cạnh.' },
        { cmd: 'XLINE (XL)', syntax: 'Command: XL ↵ → [Hor/Ver/Ang/Bisect/Offset]', detail: 'Thường dùng làm đường gióng (gióng hình chiếu đứng sang hình chiếu bằng và cạnh trong vẽ cơ khí/kiến trúc).' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, chọn công cụ LINE (hoặc gõ <code>L ↵</code>).',
        'Bước 2: Nhập điểm đầu <code>0,0 ↵</code>, bật chế độ ORTHO (F8) để khóa phương ngang/dọc.',
        'Bước 3: Đưa chuột sang phải nhập <code>100 ↵</code>, lên trên nhập <code>50 ↵</code>, sang trái nhập <code>40 ↵</code>, lên trên nhập <code>30 ↵</code>, sang trái nhập <code>60 ↵</code>.',
        'Bước 4: Gõ <code>C ↵</code> để khép kín hình bậc thang hoàn chỉnh.'
      ],
      interactiveHint: 'Mở AutoCAD Lab, thử vẽ một biên dạng bậc thang bằng lệnh LINE và kiểm tra xem từng cạnh có thể chọn độc lập không.',
      example: 'Khi dựng khung tên bản vẽ khổ A4, ta dùng LINE vẽ các đường chia ô ngang dọc cho tên bản vẽ, người vẽ, tỷ lệ, ngày tháng để dễ dàng căn chỉnh độ dày nét từng vạch.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ hình chữ nhật 120×70 mm bằng lệnh LINE kết hợp ORTHO và tùy chọn Close (C).' },
        { level: 'Trung bình', task: 'Vẽ hình chữ T đối xứng: thanh ngang trên rộng 100 mm dày 20 mm, thân đứng giữa rộng 30 mm cao 70 mm.' },
        { level: 'Nâng cao', task: 'Vẽ hình ngôi sao 5 cánh khép kín hoặc biên dạng tấm gá có cạnh vát góc 45° dùng LINE và tọa độ cực.' }
      ],
      quizzes: [
        { q: 'Phím tắt chuẩn của lệnh vẽ đường thẳng LINE là gì?', opts: ['LI', 'L', 'LN', 'LINE'], ans: 1, exp: 'Phím tắt của lệnh LINE là L.' },
        { q: 'Nếu vẽ một hình chữ nhật bằng lệnh LINE gồm 4 cạnh liên tiếp, ta thu được bao nhiêu đối tượng độc lập?', opts: ['1 đối tượng duy nhất', '2 đối tượng', '4 đối tượng rời nhau', '8 đối tượng'], ans: 2, exp: 'Lệnh LINE tạo ra từng phân đoạn độc lập, nên 4 cạnh hình chữ nhật là 4 đối tượng LINE riêng biệt.' },
        { q: 'Đang vẽ chuỗi 5 đoạn thẳng bằng lệnh LINE nhưng đoạn thứ 5 bị sai, cách sửa nhanh nhất mà không thoát lệnh là gì?', opts: ['Nhấn Esc rồi xóa đi vẽ lại từ đầu', 'Gõ U rồi nhấn Enter', 'Tắt AutoCAD mở lại', 'Gõ E rồi nhấn Enter'], ans: 1, exp: 'Trong lúc lệnh LINE đang hoạt động, gõ U (Undo) sẽ hủy đoạn vừa vẽ để bạn chọn lại điểm mới.' },
        { q: 'Điều kiện để tùy chọn Close (C) xuất hiện và hoạt động trong lệnh LINE là gì?', opts: ['Chỉ cần chấm 1 điểm', 'Đã vẽ ít nhất 2 đoạn thẳng liên tiếp trong cùng một lần gọi lệnh', 'Phải bật chế độ 3D', 'Phải tắt OSNAP'], ans: 1, exp: 'Cần ít nhất 2 đoạn thẳng (3 điểm) thì mới có thể nối khép kín về điểm đầu tạo thành hình phẳng.' },
        { q: 'Lệnh XLINE (XL) tạo ra đối tượng nào sau đây?', opts: ['Đoạn thẳng dài đúng 100 mm', 'Đường thẳng gióng dài vô hạn về hai phía', 'Đường tròn tâm O', 'Đa tuyến khép kín'], ans: 1, exp: 'XLINE (Construction Line) là đường thẳng vô hạn về hai phía, chuyên dùng để gióng hình chiếu.' },
        { q: 'Tùy chọn nào của lệnh XLINE cho phép vẽ nhanh đường gióng nằm ngang?', opts: ['V (Ver)', 'H (Hor)', 'B (Bisect)', 'O (Offset)'], ans: 1, exp: 'H (Horizontal) tạo đường XLINE nằm ngang đi qua điểm chọn.' },
        { q: 'Một đối tượng LINE đơn lẻ có bao nhiêu điểm nút (Grips) khi bạn nhấp chuột chọn nó?', opts: ['1 điểm', '2 điểm', '3 điểm (2 đầu mút và 1 trung điểm)', '4 điểm'], ans: 2, exp: 'Đoạn thẳng LINE có 3 điểm Grip: 2 điểm đầu mút (kéo dài/đổi hướng) và 1 trung điểm (di chuyển cả đoạn).' },
        { q: 'Lệnh RAY khác lệnh XLINE ở điểm nào?', opts: ['RAY có độ dày gấp đôi', 'RAY chỉ kéo dài vô hạn về 1 phía từ điểm gốc', 'RAY vẽ đường cong', 'Không có gì khác nhau'], ans: 1, exp: 'RAY là tia có 1 điểm gốc cố định và kéo dài vô hạn về một phía, còn XLINE vô hạn cả hai phía.' },
        { q: 'Sau khi kết thúc lệnh LINE, muốn tiếp tục vẽ đoạn thẳng nối tiếp ngay từ điểm cuối vừa dừng, ta làm thế nào?', opts: ['Nhấn Space (gọi lại LINE) rồi nhấn Space lần nữa', 'Gõ CONTINUE', 'Nhấn Ctrl+L', 'Bắt buộc phải gõ lại tọa độ điểm cuối'], ans: 0, exp: 'Gọi lại lệnh LINE rồi nhấn Enter/Space ngay ở bước chọn điểm đầu sẽ tự động nối từ điểm cuối vừa vẽ.' },
        { q: 'Khi vẽ đoạn thẳng nằm ngang dài 85 mm bằng cách bật ORTHO, kéo chuột sang phải và gõ 85 ↵, kỹ thuật này gọi là gì?', opts: ['Tọa độ tuyệt đối', 'Nhập khoảng cách trực tiếp (Direct Distance Entry)', 'Truy bắt điểm', 'Tỷ lệ bản vẽ'], ans: 1, exp: 'Kỹ thuật chỉ hướng chuột và gõ trực tiếp chiều dài gọi là Direct Distance Entry.' }
      ],
      summary: 'Lệnh LINE (L) tạo các đoạn thẳng độc lập. Kết hợp Direct Distance Entry, phím tắt U (Undo) và C (Close) giúp vẽ biên dạng thẳng nhanh, chính xác và linh hoạt.'
    },
    {
      id: 6, chapterId: 2, title: 'Bài 6. Vẽ đường tròn và cung tròn – CIRCLE, ARC',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'cmd-circle-arc',
      objectives: [
        'Thành thạo 6 phương pháp vẽ đường tròn (CIRCLE): Tâm–Bán kính, Tâm–Đường kính, 2P, 3P, TTR (Tiếp tuyến–Tiếp tuyến–Bán kính) và TTT.',
        'Nắm vững cấu trúc và các cách vẽ cung tròn (ARC) phổ biến nhất: 3 điểm, Tâm–Đầu–Cuối, Đầu–Cuối–Bán kính.',
        'Áp dụng vẽ đường tròn và cung tròn vào chi tiết cơ khí (lỗ bu-lông, rãnh then) và kiến trúc (cung mở cánh cửa).'
      ],
      coreKnowledge: [
        '<strong>Lệnh vẽ đường tròn <code>CIRCLE</code> (C) – 6 chế độ:</strong><br/>1) <em>Center, Radius (mặc định)</em>: Chọn tâm → nhập bán kính R.<br/>2) <em>Center, Diameter (D)</em>: Chọn tâm → gõ <code>D ↵</code> → nhập đường kính Ø.<br/>3) <em>2P</em>: Đường tròn đi qua 2 đầu mút của một đường kính.<br/>4) <em>3P</em>: Đường tròn đi qua 3 điểm bất kỳ không thẳng hàng.<br/>5) <em>TTR (Tan, Tan, Radius)</em>: Tiếp xúc với 2 đối tượng và có bán kính R cho trước — cực kỳ hữu dụng khi vẽ cung chuyển tiếp cơ khí!<br/>6) <em>TTT</em>: Tiếp xúc đồng thời 3 đối tượng.',
        '<strong>Lệnh vẽ cung tròn <code>ARC</code> (A):</strong> Mặc định AutoCAD luôn vẽ cung tròn theo chiều <strong>ngược chiều kim đồng hồ (CCW)</strong> từ điểm đầu (Start) tới điểm cuối (End).',
        '<strong>Các chế độ ARC hay dùng nhất:</strong> <em>3-Point</em> (đi qua 3 điểm), <em>Start–Center–End</em> (rất hay dùng vẽ cánh cửa mở 90°), <em>Start–End–Radius</em> (vẽ vòm cong kiến trúc khi biết nhịp và bán kính).'
      ],
      commands: [
        { cmd: 'CIRCLE', alias: 'C', desc: 'Vẽ đường tròn (mặc định nhập Tâm và Bán kính R)' },
        { cmd: 'CIRCLE Diameter', alias: 'C ↵ tâm → D ↵', desc: 'Vẽ đường tròn bằng cách nhập đường kính Ø thay vì bán kính' },
        { cmd: 'CIRCLE TTR', alias: 'C ↵ T ↵', desc: 'Vẽ đường tròn tiếp xúc 2 đối tượng với bán kính R' },
        { cmd: 'ARC', alias: 'A', desc: 'Vẽ cung tròn (mặc định 3 điểm hoặc tùy chọn Center)' },
        { cmd: 'DONUT', alias: 'DO', desc: 'Vẽ hình vành khăn tô đặc (dùng làm chấm mối nối sơ đồ điện)' }
      ],
      syntaxDetails: [
        { cmd: 'CIRCLE (C) – Bán kính / Đường kính', syntax: 'Command: C ↵ → Center point: 0,0 ↵ → Radius (hoặc D ↵ Diameter): 25 ↵', detail: 'Nếu bản vẽ ghi Ø50, bạn nên gõ <code>D ↵ 50 ↵</code> thay vì tự chia nhẩm ra 25 để tránh nhầm lẫn với số lẻ như Ø37.5.' },
        { cmd: 'CIRCLE TTR', syntax: 'Command: C ↵ → T ↵ → Chọn đối tượng tiếp xúc 1 → Chọn đối tượng tiếp xúc 2 → Nhập bán kính R ↵', detail: 'Tạo cung tiếp tuyến trơn tru giữa hai đường tròn hoặc hai đoạn thẳng (sau đó dùng TRIM cắt phần thừa).' },
        { cmd: 'ARC (A)', syntax: 'Command: A ↵ → Start point → Second point (hoặc C ↵ Center) → End point', detail: 'Mẹo: Để đổi chiều vẽ cung từ ngược kim đồng hồ sang cùng kim đồng hồ, giữ phím <code>Ctrl</code> khi kéo điểm cuối.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, gõ <code>C ↵</code> → nhập tâm <code>0,0 ↵</code> → nhập bán kính <code>40 ↵</code> để vẽ đường tròn ngoài R40.',
        'Bước 2: Nhấn Space gọi lại lệnh CIRCLE → chọn lại tâm <code>0,0 ↵</code> → gõ <code>D ↵</code> → nhập <code>30 ↵</code> để vẽ lỗ đồng tâm Ø30.',
        'Bước 3: Chọn công cụ ARC (gõ <code>A ↵</code>), chấm 3 điểm để tạo cung cong mở cánh cửa 90°.'
      ],
      interactiveHint: 'Trong AutoCAD Lab, bật OSNAP (F3) để tự động bắt chính xác tâm (Center) và 4 điểm 1/4 đường tròn (Quadrant) khi vẽ vòng tròn đồng tâm.',
      example: 'Bản vẽ mặt bích ống dẫn có đường tròn chia lỗ Ø100 và 6 lỗ bu-lông Ø12. Dùng CIRCLE vẽ vòng ngoài Ø140, vòng tâm Ø100 (chuyển sang nét tâm), rồi vẽ các lỗ Ø12 tại vị trí giao điểm.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ 3 đường tròn đồng tâm tại (0,0) có bán kính lần lượt là R20, R35 và đường kính Ø100.' },
        { level: 'Trung bình', task: 'Vẽ ký hiệu cánh cửa đi rộng 900 mm: 1 đoạn LINE thẳng đứng dài 900 mm làm cánh cửa và 1 cung ARC góc 90° biểu diễn quỹ đạo mở cửa.' },
        { level: 'Nâng cao', task: 'Vẽ hình móc cẩu hoặc cờ-lê đơn giản gồm 2 đường tròn R25 và R15 cách tâm nhau 80 mm, nối tiếp nhau bằng 2 cung tròn chuyển tiếp mượt mà.' }
      ],
      quizzes: [
        { q: 'Mặc định sau khi chọn tâm của lệnh CIRCLE (C), giá trị số mà AutoCAD yêu cầu nhập là gì?', opts: ['Đường kính (Diameter)', 'Chu vi', 'Bán kính (Radius)', 'Diện tích'], ans: 2, exp: 'Mặc định lệnh CIRCLE yêu cầu nhập bán kính (Radius). Muốn nhập đường kính phải gõ thêm D ↵.' },
        { q: 'Để vẽ đường tròn có đường kính Ø45 mm mà không cần tự chia đôi nhẩm, sau khi chọn tâm ta gõ gì?', opts: ['R ↵ 45 ↵', 'D ↵ 45 ↵', '2P ↵ 45 ↵', 'T ↵ 45 ↵'], ans: 1, exp: 'Tùy chọn D (Diameter) cho phép nhập trực tiếp giá trị đường kính.' },
        { q: 'Tùy chọn TTR trong lệnh CIRCLE là viết tắt của cụm từ nào?', opts: ['Top, Top, Right', 'Tan, Tan, Radius (Tiếp tuyến – Tiếp tuyến – Bán kính)', 'Three, Two, Radius', 'Trim, Trim, Rotate'], ans: 1, exp: 'TTR = Tangent, Tangent, Radius, dùng để vẽ đường tròn tiếp xúc 2 đối tượng với bán kính R xác định.' },
        { q: 'Mặc định AutoCAD vẽ cung tròn (ARC) theo chiều nào?', opts: ['Cùng chiều kim đồng hồ', 'Ngược chiều kim đồng hồ (Counter-clockwise)', 'Ngẫu nhiên theo hướng chuột', 'Từ trên xuống dưới'], ans: 1, exp: 'Theo quy ước toán học và CAD, cung tròn ARC luôn vẽ ngược chiều kim đồng hồ từ Start đến End.' },
        { q: 'Muốn vẽ nhanh đường tròn đi qua 2 điểm đầu mút của một đoạn thẳng có sẵn (coi đoạn đó là đường kính), ta chọn chế độ CIRCLE nào?', opts: ['3P', '2P', 'TTR', 'Center-Radius'], ans: 1, exp: 'Chế độ 2P (2 Points) dựng đường tròn nhận đoạn nối 2 điểm đã chọn làm đường kính.' },
        { q: 'Phím tắt của lệnh vẽ cung tròn ARC là gì?', opts: ['AR', 'AC', 'A', 'ARC'], ans: 2, exp: 'A là phím tắt của lệnh ARC (còn AR là lệnh ARRAY).' },
        { q: 'Một đường tròn có bao nhiêu điểm bắt Quadrant (điểm góc phần tư 0°, 90°, 180°, 270°)?', opts: ['1 điểm', '2 điểm', '4 điểm', '8 điểm'], ans: 2, exp: 'Mỗi đường tròn có đúng 4 điểm Quadrant tại các góc 0°, 90°, 180°, 270°.' },
        { q: 'Lệnh DONUT (DO) thường được ứng dụng vào việc gì trên bản vẽ điện?', opts: ['Vẽ dây dẫn cong', 'Vẽ chấm tròn đặc biểu diễn mối nối rẽ nhánh dây dẫn', 'Vẽ bóng đèn huỳnh quang', 'Ghi kích thước góc'], ans: 1, exp: 'Đặt đường kính trong = 0 và đường kính ngoài nhỏ (vd: 2 mm) bằng DONUT tạo chấm tròn đặc chuẩn cho mối nối mạch điện.' },
        { q: 'Để vẽ đường tròn đi qua 3 đỉnh của một tam giác (đường tròn ngoại tiếp tam giác), ta dùng chế độ nào?', opts: ['2P', '3P', 'TTR', 'Center-Diameter'], ans: 1, exp: 'Chế độ 3P (3 Points) dựng duy nhất 1 đường tròn đi qua 3 điểm không thẳng hàng.' },
        { q: 'Để vẽ đường tròn nội tiếp một tam giác (tiếp xúc cả 3 cạnh tam giác), ta dùng chế độ CIRCLE nào?', opts: ['2P', '3P', 'TTT (Tan, Tan, Tan)', 'Center-Radius'], ans: 2, exp: 'Chế độ TTT (Tangent, Tangent, Tangent) tạo đường tròn tiếp xúc đồng thời 3 cạnh của tam giác.' }
      ],
      summary: 'Lệnh CIRCLE (C) với 6 tùy chọn (đặc biệt Radius, Diameter, 2P, 3P, TTR) và lệnh ARC (A) vẽ ngược chiều kim đồng hồ là bộ đôi thiết yếu cho mọi chi tiết tròn, lỗ bu-lông và vòm cong.'
    },
    {
      id: 7, chapterId: 2, title: 'Bài 7. Vẽ hình chữ nhật và đa giác – RECTANGLE, POLYGON',
      labMode: '2d', labPreset: 'ex-basic-rect', diagram: 'cmd-rect-poly',
      objectives: [
        'Vẽ hình chữ nhật chính xác theo kích thước bằng lệnh RECTANGLE (REC) và các tùy chọn vát góc (Chamfer), bo góc (Fillet).',
        'Vẽ đa giác đều (tam giác đều, ngũ giác, lục giác đầu bu-lông/đai ốc) bằng lệnh POLYGON (POL).',
        'Phân biệt rõ sự khác nhau giữa đa giác nội tiếp đường tròn (Inscribed – I) và ngoại tiếp đường tròn (Circumscribed – C).'
      ],
      coreKnowledge: [
        '<strong>Lệnh <code>RECTANGLE</code> (REC):</strong> Tạo ra một hình chữ nhật là <strong>1 đối tượng đa tuyến (Polyline) khép kín duy nhất</strong>. Có thể nhập kích thước bằng tọa độ tương đối <code>@Chiều_rộng,Chiều_cao</code> (vd: <code>@120,80</code>) hoặc dùng tùy chọn <code>D</code> (Dimensions).',
        '<strong>Các tùy chọn mạnh của RECTANGLE:</strong> <code>C</code> (Chamfer – vát mép 4 góc), <code>F</code> (Fillet – bo tròn 4 góc với bán kính R), <code>W</code> (Width – đặt độ rộng nét cho toàn bộ khung chữ nhật).',
        '<strong>Lệnh <code>POLYGON</code> (POL):</strong> Vẽ đa giác đều từ 3 đến 1024 cạnh. Hai phương pháp vẽ theo tâm quan trọng nhất trong cơ khí:<br/>• <strong>Inscribed in circle (I – Nội tiếp):</strong> Các <em>đỉnh</em> đa giác nằm trên đường tròn bán kính R.<br/>• <strong>Circumscribed about circle (C – Ngoại tiếp):</strong> Các <em>cạnh</em> đa giác tiếp xúc ngoài đường tròn bán kính R (tức khoảng cách giữa 2 cạnh song song của lục giác đầu bu-lông = 2R = kích thước khóa cờ-lê S!).',
        '<strong>Phương pháp Edge (E):</strong> Vẽ đa giác đều khi biết chính xác độ dài 1 cạnh mà không cần biết bán kính.'
      ],
      commands: [
        { cmd: 'RECTANGLE', alias: 'REC', desc: 'Vẽ hình chữ nhật khép kín (Polyline)' },
        { cmd: 'POLYGON', alias: 'POL', desc: 'Vẽ đa giác đều (3 đến 1024 cạnh)' },
        { cmd: 'EXPLODE', alias: 'X', desc: 'Phá vỡ hình chữ nhật/đa giác thành các đoạn LINE rời nhau khi cần' }
      ],
      syntaxDetails: [
        { cmd: 'RECTANGLE (REC) theo kích thước', syntax: 'Command: REC ↵ → Điểm góc 1 → @150,90 ↵ (hoặc D ↵ 150 ↵ 90 ↵ → click xác nhận góc phần tư)', detail: 'Nhanh hơn gấp 4 lần so với vẽ 4 đoạn LINE rời và đảm bảo 4 góc luôn vuông 90° tuyệt đối.' },
        { cmd: 'POLYGON (POL) – Vẽ đầu bu-lông lục giác S = 24 mm', syntax: 'Command: POL ↵ → Number of sides: 6 ↵ → Chọn tâm → C (Circumscribed) ↵ → Radius: 12 ↵', detail: 'Vì khóa cờ-lê đo khoảng cách giữa 2 mặt phẳng song song của đai ốc (S = 24 mm), ta PHẢI chọn <strong>C (Ngoại tiếp)</strong> với bán kính R = S/2 = 12 mm!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, gõ <code>REC ↵</code> → nhập điểm đầu <code>0,0 ↵</code> → nhập <code>@140,90 ↵</code> để tạo khung chữ nhật 140×90 mm.',
        'Bước 2: Gõ <code>POL ↵</code> → nhập số cạnh <code>6 ↵</code> → chọn tâm tại <code>70,45 ↵</code> → chọn Ngoại tiếp (C) → nhập bán kính <code>15 ↵</code> để vẽ đầu đai ốc lục giác giữa tấm.',
        'Bước 3: Thử dùng lệnh POL vẽ thêm một ngũ giác đều nội tiếp (I) có R = 25 mm để so sánh.'
      ],
      interactiveHint: 'Công cụ RECTANGLE và POLYGON trong AutoCAD Lab cho phép chỉnh số cạnh (3–12) và chế độ nội tiếp/ngoại tiếp trực tiếp.',
      example: 'Khi thiết kế đầu đai ốc M16 có kích thước bề rộng khóa cờ-lê S = 24 mm, kỹ sư vẽ vòng tròn ren Ø16 ở tâm rồi dùng lệnh <code>POL</code>, 6 cạnh, chế độ Ngoại tiếp (C), bán kính R = 12 mm để khớp hoàn hảo với tiêu chuẩn TCVN.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ khung tên khổ A4 đứng (210×297 mm) và khung lề trong (lề trái 20 mm, 3 lề còn lại 5 mm) bằng lệnh RECTANGLE.' },
        { level: 'Trung bình', task: 'Vẽ đầu bu-lông lục giác M12: đường tròn lỗ ren Ø12, vòng tròn vát mép Ø18 và đa giác 6 cạnh ngoại tiếp đường tròn Ø18 (R = 9 mm).' },
        { level: 'Nâng cao', task: 'Vẽ mặt bằng bàn ăn chữ nhật 1600×900 mm với 6 chiếc ghế (hình chữ nhật 420×420 mm) xếp đều hai bên và hai đầu.' }
      ],
      quizzes: [
        { q: 'Phím tắt chuẩn của lệnh vẽ hình chữ nhật RECTANGLE là gì?', opts: ['R', 'RE', 'REC', 'RECT'], ans: 2, exp: 'REC là phím tắt của RECTANGLE (còn RE là REGEN, R là REDRAW).' },
        { q: 'Đối tượng tạo ra bởi lệnh RECTANGLE có bản chất là gì?', opts: ['4 đoạn LINE rời nhau', '1 đối tượng Polyline khép kín duy nhất', '1 đối tượng Block', '1 đường tròn bị kéo dãn'], ans: 1, exp: 'RECTANGLE tạo ra 1 đối tượng Polyline khép kín duy nhất gồm 4 đỉnh.' },
        { q: 'Phím tắt của lệnh vẽ đa giác đều POLYGON là gì?', opts: ['P', 'PL', 'POL', 'PG'], ans: 2, exp: 'POL là phím tắt của POLYGON (P là PAN, PL là PLINE).' },
        { q: 'Để vẽ đai ốc lục giác có khoảng cách giữa hai cạnh song song bằng 30 mm, ta chọn chế độ nào và bán kính bao nhiêu?', opts: ['Nội tiếp (I), R = 30', 'Ngoại tiếp (C), R = 15', 'Nội tiếp (I), R = 15', 'Ngoại tiếp (C), R = 30'], ans: 1, exp: 'Khoảng cách giữa 2 cạnh song song chính là đường kính đường tròn nội tiếp đa giác → chọn Ngoại tiếp (C) với R = 30/2 = 15 mm.' },
        { q: 'Trong lệnh POLYGON, tùy chọn "Inscribed in circle (I)" có nghĩa là gì?', opts: ['Các cạnh đa giác tiếp xúc đường tròn', 'Các đỉnh của đa giác nằm trên đường tròn bán kính R', 'Đa giác có diện tích bằng đường tròn', 'Đa giác bị cắt bỏ 1 cạnh'], ans: 1, exp: 'Inscribed (Nội tiếp) nghĩa là mọi đỉnh của đa giác đều nằm trên đường tròn bán kính R.' },
        { q: 'Số cạnh tối thiểu và tối đa của một đa giác đều trong lệnh POLYGON AutoCAD là bao nhiêu?', opts: ['3 đến 12 cạnh', '3 đến 100 cạnh', '3 đến 1024 cạnh', '4 đến 360 cạnh'], ans: 2, exp: 'AutoCAD cho phép lệnh POLYGON tạo đa giác đều từ 3 cạnh đến tối đa 1024 cạnh.' },
        { q: 'Tùy chọn nào của lệnh RECTANGLE cho phép bo tròn tự động cả 4 góc của hình chữ nhật?', opts: ['Chamfer (C)', 'Fillet (F)', 'Elevation (E)', 'Thickness (T)'], ans: 1, exp: 'Tùy chọn F (Fillet) thiết lập bán kính bo tròn tự động cho cả 4 góc hình chữ nhật.' },
        { q: 'Khi muốn phá vỡ một hình chữ nhật (tạo bằng REC) thành 4 đoạn thẳng LINE rời nhau để xóa riêng 1 cạnh, ta dùng lệnh gì?', opts: ['ERASE (E)', 'EXPLODE (X)', 'TRIM (TR)', 'JOIN (J)'], ans: 1, exp: 'Lệnh EXPLODE (X) tách Polyline/Block thành các đối tượng đơn lẻ cơ bản.' },
        { q: 'Để vẽ một ngũ giác đều khi chỉ biết chiều dài mỗi cạnh bằng 50 mm, ta dùng tùy chọn nào trong lệnh POLYGON?', opts: ['Inscribed (I)', 'Circumscribed (C)', 'Edge (E)', 'Radius (R)'], ans: 2, exp: 'Tùy chọn Edge (E) cho phép xác định trực tiếp 2 điểm đầu mút của một cạnh đa giác.' },
        { q: 'Tùy chọn Chamfer (C) trong lệnh RECTANGLE dùng để làm gì?', opts: ['Tô màu nền hình chữ nhật', 'Vát phẳng 4 góc hình chữ nhật theo khoảng cách cho trước', 'Xoay hình chữ nhật', 'Tạo hình chữ nhật 3D'], ans: 1, exp: 'Chamfer tạo góc vát thẳng ở cả 4 góc hình chữ nhật.' }
      ],
      summary: 'RECTANGLE (REC) và POLYGON (POL) tạo các đa giác Polyline khép kín cực nhanh. Hãy luôn phân biệt Nội tiếp (I – đỉnh chạm tròn) và Ngoại tiếp (C – cạnh chạm tròn) khi vẽ bu-lông, đai ốc.'
    },
    {
      id: 8, chapterId: 2, title: 'Bài 8. Vẽ đa tuyến, ellipse và đường cong – PLINE, ELLIPSE, SPLINE',
      labMode: '2d', labPreset: 'demo-intro', diagram: 'cmd-pline-ellipse',
      objectives: [
        'Làm chủ lệnh PLINE (PL) để tạo đường đa tuyến liền mạch kết hợp đoạn thẳng, cung tròn và độ rộng nét tùy biến (vẽ mũi tên, đường giao thông).',
        'Vẽ hình elip (ELLIPSE – EL) đúng trục lớn/trục nhỏ dùng cho hình chiếu trục đo của đường tròn.',
        'Tạo đường cong trơn tự do (SPLINE – SPL) cho đường đồng mức, nét cắt lìa hoặc thiết kế kiểu dáng công nghiệp.'
      ],
      coreKnowledge: [
        '<strong>Lệnh đa tuyến <code>PLINE</code> (PL):</strong> Khác với LINE, toàn bộ chuỗi các đoạn thẳng và cung tròn vẽ bằng PLINE liên kết thành <strong>một đối tượng duy nhất</strong>. Có thể dễ dàng tính ngay diện tích, chu vi bằng lệnh <code>LIST</code> hoặc tạo khối 3D bằng <code>EXTRUDE</code>.',
        '<strong>Các tùy chọn đắt giá của PLINE:</strong> <code>A</code> (Arc – chuyển sang vẽ cung tròn nối tiếp mượt), <code>L</code> (Line – quay về vẽ đoạn thẳng), <code>W</code> (Width – đặt độ rộng đầu/cuối, ví dụ đầu 0 và cuối 4 mm tạo ngay đầu mũi tên chỉ hướng!), <code>C</code> (Close).',
        '<strong>Lệnh <code>ELLIPSE</code> (EL):</strong> Tạo hình elip bằng cách chọn 2 đầu mút của trục thứ nhất và bán trục thứ hai (hoặc chọn Tâm <code>C</code> → bán trục 1 → bán trục 2). Rất quan trọng trong vẽ hình chiếu trục đo (đường tròn nghiêng trở thành elip).',
        '<strong>Lệnh <code>SPLINE</code> (SPL):</strong> Vẽ đường cong bậc ba NURBS đi qua các điểm fit (Fit Points) hoặc điều khiển bằng các đỉnh (Control Vertices). Trong bản vẽ cơ khí, SPLINE dùng vẽ <em>nét lượn sóng</em> biểu diễn ranh giới hình cắt cục bộ.'
      ],
      commands: [
        { cmd: 'PLINE', alias: 'PL', desc: 'Vẽ đa tuyến (Polyline) liền khối gồm đoạn thẳng và cung tròn' },
        { cmd: 'PEDIT', alias: 'PE', desc: 'Chỉnh sửa Polyline, nối (Join) các đoạn LINE rời thành 1 Polyline' },
        { cmd: 'JOIN', alias: 'J', desc: 'Nối nhanh các đoạn thẳng/cung tròn chạm đầu mút thành 1 Polyline duy nhất' },
        { cmd: 'ELLIPSE', alias: 'EL', desc: 'Vẽ hình elip hoặc cung elip theo trục và tâm' },
        { cmd: 'SPLINE', alias: 'SPL', desc: 'Vẽ đường cong trơn tự do (NURBS) dùng cho nét cắt lìa, địa hình' }
      ],
      syntaxDetails: [
        { cmd: 'Vẽ mũi tên bằng PLINE', syntax: 'PL ↵ → Điểm 1 → W ↵ → Starting width: 0 ↵ → Ending width: 5 ↵ → @15,0 ↵ → W ↵ 1 ↵ 1 ↵ → @30,0 ↵', detail: 'Đoạn đầu rộng dần từ 0 đến 5 mm tạo đầu mũi tên tam giác sắc nét, đoạn sau rộng đều 1 mm làm thân mũi tên.' },
        { cmd: 'ELLIPSE (EL) từ Tâm', syntax: 'Command: EL ↵ → C ↵ (Center) → Chọn tâm → Nhập bán trục ngang (vd: 60) → Nhập bán trục đứng (vd: 35)', detail: 'Mặc định lệnh EL yêu cầu nhập 2 đầu mút cả trục (đường kính trục 1), sau đó mới nhập bán trục 2; thêm <code>C ↵</code> giúp nhập bán trục từ tâm rất trực quan.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, chọn công cụ PLINE (gõ <code>PL ↵</code>) vẽ một biên dạng khép kín gồm 4 đỉnh rồi nhấn Enter để kết thúc.',
        'Bước 2: Chọn đối tượng vừa vẽ và quan sát toàn bộ đường gấp khúc sáng lên như một khối thống nhất (khác với LINE rời rạc).',
        'Bước 3: Chọn công cụ ELLIPSE (gõ <code>EL ↵</code>), vẽ hình elip có bán trục ngang 60 mm và bán trục đứng 30 mm (mô phỏng mặt bàn họp oval hoặc lỗ tròn chiếu nghiêng).'
      ],
      interactiveHint: 'Trong AutoCAD Lab, cả PLINE và ELLIPSE đều hoạt động trực tiếp trên Canvas 2D và xuất chuẩn sang tệp SVG/DXF!',
      example: 'Trong thiết kế kiến trúc cảnh quan, ta dùng <code>PLINE</code> vẽ đường bao ranh giới khu đất để tự động tính chính xác diện tích $m^2$, dùng <code>ELLIPSE</code> vẽ bồn rửa mặt (lavabo) hình bầu dục, và dùng <code>SPLINE</code> vẽ lối đi uốn lượn trong sân vườn.',
      exercises: [
        { level: 'Cơ bản', task: 'Dùng PLINE vẽ một đa giác khép kín 5 đỉnh và dùng ELLIPSE vẽ 1 hình elip 100×50 mm trên AutoCAD Lab.' },
        { level: 'Trung bình', task: 'Vẽ mặt bàn họp hình bầu dục kích thước dài 2400 mm, rộng 1200 mm bằng lệnh ELLIPSE kết hợp 8 chiếc ghế xung quanh.' },
        { level: 'Nâng cao', task: 'Giải thích tại sao trước khi dùng lệnh EXTRUDE dựng tường nhà 3D, ta nên nối các đoạn LINE rời thành Polyline khép kín bằng lệnh JOIN (J).' }
      ],
      quizzes: [
        { q: 'Điểm khác biệt quan trọng nhất giữa chuỗi đoạn thẳng vẽ bằng PLINE (PL) và LINE (L) là gì?', opts: ['PLINE không thể vẽ đoạn thẳng', 'PLINE tạo thành một đối tượng liên kết duy nhất, có thể chỉnh độ rộng nét và tính diện tích nhanh', 'PLINE chỉ vẽ được màu đỏ', 'LINE không nhập được tọa độ'], ans: 1, exp: 'PLINE liên kết mọi phân đoạn thành 1 đối tượng duy nhất, hỗ trợ độ rộng (Width) và dễ dàng dùng cho HATCH/EXTRUDE/AREA.' },
        { q: 'Phím tắt chuẩn của lệnh vẽ đa tuyến PLINE là gì?', opts: ['P', 'PL', 'POL', 'PN'], ans: 1, exp: 'PL là phím tắt của PLINE.' },
        { q: 'Để chuyển từ vẽ đoạn thẳng sang vẽ cung tròn liên tiếp ngay trong lúc đang dùng lệnh PLINE, ta gõ tùy chọn nào?', opts: ['C', 'W', 'A (Arc)', 'R'], ans: 2, exp: 'Gõ A (Arc) trong lệnh PLINE để chuyển sang chế độ vẽ cung tròn nối tiếp trơn tru.' },
        { q: 'Lệnh nào giúp nối các đoạn LINE rời chạm đầu mút nhau thành một đối tượng Polyline duy nhất?', opts: ['EXPLODE (X)', 'JOIN (J)', 'TRIM (TR)', 'SCALE (SC)'], ans: 1, exp: 'Lệnh JOIN (J) hoặc PEDIT → Join nối các đối tượng chạm đầu mút thành một Polyline thống nhất.' },
        { q: 'Phím tắt của lệnh vẽ hình Elip (ELLIPSE) là gì?', opts: ['E', 'EL', 'EP', 'OV'], ans: 1, exp: 'EL là phím tắt của ELLIPSE (chữ E là phím tắt lệnh xóa ERASE).' },
        { q: 'Trong lệnh ELLIPSE mặc định (Axis, End), hai điểm đầu tiên bạn chọn xác định yếu tố nào?', opts: ['Tâm và bán trục 1', 'Hai đầu mút của trục thứ nhất', 'Hai tiêu điểm của elip', 'Góc xoay elip'], ans: 1, exp: 'Mặc định Axis-End chọn 2 đầu mút của trục 1, điểm thứ 3 xác định nửa độ dài (bán trục) của trục 2.' },
        { q: 'Trong bản vẽ kỹ thuật cơ khí, đường cong SPLINE thường được dùng để vẽ yếu tố nào?', opts: ['Đường tâm trục', 'Nét lượn sóng giới hạn hình cắt cục bộ', 'Đường gióng kích thước', 'Khung tên bản vẽ'], ans: 1, exp: 'Nét lượn sóng mảnh vẽ bằng SPLINE là ký hiệu chuẩn cho ranh giới hình cắt cục bộ.' },
        { q: 'Tùy chọn Width (W) trong lệnh PLINE có tác dụng gì?', opts: ['Thay đổi chiều rộng khổ giấy', 'Đặt độ rộng bề dày cho đoạn đa tuyến (có thể khác nhau giữa đầu và cuối)', 'Đổi sang chế độ khung dây', 'Đo chiều rộng màn hình'], ans: 1, exp: 'Width trong PLINE cho phép tạo các nét có bề dày hình học thực tế (kể cả hình tam giác mũi tên khi đầu = 0, cuối > 0).' },
        { q: 'Một đa tuyến PLINE khép kín khi thực hiện lệnh EXTRUDE trong không gian 3D sẽ tạo ra đối tượng gì?', opts: ['Khối đặc (3D Solid)', 'Chỉ tạo các mặt phẳng rời (Surfaces)', 'Không thể Extrude được', 'Tạo ra hình cầu'], ans: 0, exp: 'Polyline khép kín khi Extrude tạo thành khối rắn đặc (3D Solid), còn các đoạn LINE rời chỉ tạo thành bề mặt rỗng (Surface).' },
        { q: 'Để vẽ hình Elip xuất phát từ TÂM bằng lệnh ELLIPSE, ngay sau khi gõ EL ↵ ta cần gõ thêm chữ gì?', opts: ['A', 'C (Center)', 'R', 'D'], ans: 1, exp: 'Gõ C (Center) cho phép chọn tâm elip trước, rồi nhập lần lượt bán trục 1 và bán trục 2.' }
      ],
      summary: 'PLINE (PL) tạo biên dạng khép kín liền mạch phục vụ tính diện tích và dựng 3D; ELLIPSE (EL) vẽ hình bầu dục/chiếu trục đo; SPLINE (SPL) vẽ đường cong trơn mượt.'
    },

    // ==================== CHƯƠNG 3 ====================
    {
      id: 9, chapterId: 3, title: 'Bài 9. GRID và SNAP',
      labMode: '2d', labPreset: 'ex-basic-rect', diagram: 'aid-grid-snap',
      objectives: [
        'Hiểu chức năng của lưới hiển thị (GRID – F7) và bước nhảy tọa độ (SNAP – F9).',
        'Biết cách thiết lập khoảng cách ô lưới (Grid Spacing) và bước nhảy (Snap Spacing) phù hợp với từng loại bản vẽ.',
        'Nhận biết khi nào nên bật và khi nào cần tắt SNAP để tránh con trỏ bị "khựng" khi vẽ chi tiết tự do.'
      ],
      coreKnowledge: [
        '<strong>GRID (Phím F7) – Lưới tọa độ hiển thị:</strong> Tạo hệ thống đường lưới ô vuông giúp người vẽ ước lượng trực quan tỷ lệ, kích thước và độ thẳng hàng giống như giấy kẻ ô ly. <em>Lưu ý quan trọng:</em> Lưới GRID chỉ hiển thị trên màn hình hỗ trợ mắt, <strong>tuyệt đối không xuất hiện khi in bản vẽ</strong>.',
        '<strong>SNAP (Phím F9) – Bước nhảy con trỏ:</strong> Ép con trỏ chuột chỉ di chuyển nhảy cóc theo những bội số cố định (ví dụ: 5 mm, 10 mm). Nhờ đó bạn dễ dàng chấm chính xác các điểm có tọa độ tròn (10,20), (50,80) mà không cần gõ phím.',
        '<strong>Phối hợp GRID và SNAP:</strong> Thông thường đặt Snap Spacing bằng 1/2 hoặc bằng chính Grid Spacing (vd: Grid = 10 mm, Snap = 5 mm hoặc 10 mm).',
        '<strong>Lỗi phổ biến của người mới học:</strong> Vô tình bấm nhầm phím <code>F9</code> bật SNAP khi đang vẽ chi tiết lẻ (vd: 13.7 mm) khiến chuột bị giật cục không chấm được vào vị trí mong muốn. Khi gặp tình trạng này, chỉ cần bấm <code>F9</code> để tắt SNAP!'
      ],
      commands: [
        { cmd: 'GRID', alias: 'F7', desc: 'Bật/tắt hiển thị lưới tọa độ trên vùng vẽ' },
        { cmd: 'SNAP', alias: 'F9', desc: 'Bật/tắt chế độ nhảy cóc con trỏ theo bước lưới' },
        { cmd: 'DSETTINGS', alias: 'DS', desc: 'Mở hộp thoại Drafting Settings cấu hình đồng bộ GRID, SNAP, POLAR, OSNAP' }
      ],
      syntaxDetails: [
        { cmd: 'Cấu hình trong Drafting Settings (DS)', syntax: 'Command: DS ↵ → Tab Snap and Grid → Snap X/Y spacing: 5 | Grid X/Y spacing: 10 | Major line every: 5', detail: 'Đường lưới chính (Major line) đậm hơn xuất hiện sau mỗi 5 ô nhỏ (50 mm), giúp đọc nhanh kích thước lớn.' },
        { cmd: 'Isometric Snap (Chế độ vẽ hình chiếu trục đo 2D)', syntax: 'DS ↵ → Snap type → Isometric snap (chuyển mặt phẳng chiếu bằng phím F5)', detail: 'Chuyển hệ lưới sang góc nghiêng 30°/150° giúp dựng hình chiếu trục đo đẳng giác ngay trên không gian 2D.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, quan sát nút <strong>GRID (F7)</strong> và <strong>SNAP (F9)</strong> trên thanh trạng thái.',
        'Bước 2: Bật cả GRID và SNAP, đặt bước lưới là 10 mm.',
        'Bước 3: Chọn lệnh LINE và di chuyển chuột trên vùng vẽ: quan sát tọa độ X, Y luôn nhảy chẵn theo bội số của 10 (0, 10, 20, 30...).',
        'Bước 4: Tắt SNAP để thấy con trỏ di chuyển tự do mượt mà tới từng 0.1 mm.'
      ],
      interactiveHint: 'Trong AutoCAD Lab, bấm phím F7 (hoặc nút GRID) và F9 (hoặc nút SNAP) để trải nghiệm ngay sự khác biệt khi rê chuột!',
      example: 'Khi vẽ sơ đồ nguyên lý mạch điện dân dụng (vị trí các ký hiệu công tắc, bóng đèn, ổ cắm cần thẳng hàng và cách đều theo ô mô-đun 20 mm), bật GRID = 20 mm và SNAP = 10 mm giúp sơ đồ thẳng tắp, cực kỳ thẩm mỹ.',
      exercises: [
        { level: 'Cơ bản', task: 'Bật GRID (10 mm) và SNAP (10 mm) trên AutoCAD Lab, vẽ một hình chữ thập đều mỗi nhánh dài 30 mm rộng 20 mm chỉ bằng thao tác click chuột.' },
        { level: 'Trung bình', task: 'Vẽ lưới cột của một ngôi nhà gồm 3 nhịp ngang (mỗi nhịp 40 mm mô phỏng 4 m) và 2 nhịp dọc (mỗi nhịp 50 mm mô phỏng 5 m) nhờ GRID + SNAP.' },
        { level: 'Nâng cao', task: 'Giải thích tại sao một kỹ sư cơ khí chuyên nghiệp thường giữ GRID bật nhẹ nhưng tắt SNAP (F9) và ưu tiên dùng OSNAP (F3) + nhập số trực tiếp.' }
      ],
      quizzes: [
        { q: 'Phím chức năng nào dùng để bật hoặc tắt lưới hiển thị GRID?', opts: ['F3', 'F7', 'F8', 'F9'], ans: 1, exp: 'F7 bật/tắt lưới GRID.' },
        { q: 'Phím chức năng nào dùng để bật hoặc tắt chế độ bước nhảy con trỏ SNAP?', opts: ['F3', 'F7', 'F8', 'F9'], ans: 3, exp: 'F9 bật/tắt SNAP.' },
        { q: 'Khi in bản vẽ ra giấy hoặc xuất PDF, các đường lưới GRID có bị in ra theo không?', opts: ['Có, luôn in ra màu đen', 'Không, GRID chỉ là công cụ tham chiếu trên màn hình', 'Chỉ in ra trên khổ A4', 'In ra thành nét đứt màu đỏ'], ans: 1, exp: 'GRID là lưới hiển thị ảo trên màn hình, không phải đối tượng hình học nên không bao giờ bị in ra.' },
        { q: 'Nếu khi vẽ thấy con trỏ chuột bị giật cục theo từng ô vuông và không chấm được vào vị trí lẻ, nguyên nhân thường do chế độ nào đang bật?', opts: ['GRID (F7)', 'SNAP (F9)', 'DYNMODE (F12)', 'LWT'], ans: 1, exp: 'Chế độ SNAP (F9) khóa con trỏ vào các bước nhảy rời rạc. Nhấn F9 để tắt sẽ khắc phục ngay.' },
        { q: 'Lệnh tắt nào mở hộp thoại Drafting Settings chứa đầy đủ cài đặt cho Snap, Grid, Polar và Object Snap?', opts: ['OP', 'DS', 'UN', 'LA'], ans: 1, exp: 'DS (DSETTINGS) mở hộp thoại Drafting Settings.' },
        { q: 'Chế độ Isometric Snap trong Drafting Settings dùng để hỗ trợ vẽ dạng bản vẽ nào?', opts: ['Bản vẽ đồ thị hàm số', 'Hình chiếu trục đo (đẳng giác nghiêng 30°) trên mặt phẳng 2D', 'Bản đồ vệ tinh', 'Sơ đồ mạng máy tính'], ans: 1, exp: 'Isometric Snap xoay sợi tóc con trỏ theo góc 30°/150°/90° để vẽ hình chiếu trục đo 2D.' },
        { q: 'Trong chế độ vẽ Isometric 2D, phím chức năng nào dùng để chuyển đổi giữa 3 mặt phẳng chiếu (Top, Left, Right)?', opts: ['F1', 'F5', 'F8', 'F11'], ans: 1, exp: 'Phím F5 (ISOPLANE) chuyển đổi luân phiên giữa Isoplane Left, Top và Right.' },
        { q: 'Khi đặt Grid Spacing = 10 mm và Major line every = 5, khoảng cách giữa hai đường lưới đậm (Major line) liên tiếp là bao nhiêu?', opts: ['10 mm', '15 mm', '50 mm', '500 mm'], ans: 2, exp: 'Mỗi 5 ô lưới 10 mm có 1 đường đậm → khoảng cách = 5 × 10 = 50 mm.' },
        { q: 'SNAP và OSNAP khác nhau cơ bản ở điểm nào?', opts: ['Giống hệt nhau', 'SNAP bắt theo lưới tọa độ cố định, còn OSNAP bắt vào các điểm hình học đặc biệt của đối tượng có sẵn', 'SNAP dùng cho 3D, OSNAP dùng cho 2D', 'OSNAP chỉ bắt vào đường thẳng ngang'], ans: 1, exp: 'SNAP nhảy theo bước lưới tọa độ; OSNAP (Object Snap) truy bắt vào điểm đầu mút, trung điểm, tâm... của đối tượng đã vẽ.' },
        { q: 'Khi thiết kế sơ đồ nguyên lý điện dạng lưới chuẩn, cách kết hợp nào giúp bố trí các ký hiệu thẳng hàng nhanh nhất?', opts: ['Tắt GRID và tắt SNAP', 'Bật GRID và bật SNAP với bước nhảy bằng 1/2 ô lưới', 'Chỉ dùng lệnh SPLINE', 'Tắt màn hình'], ans: 1, exp: 'Kết hợp GRID và SNAP theo mô-đun thống nhất giúp đặt các ký hiệu điện/thủy lực cực kỳ thẳng hàng và cân đối.' }
      ],
      summary: 'GRID (F7) hiển thị lưới trực quan (không in ra giấy), SNAP (F9) khóa bước nhảy con trỏ theo bội số đều. Dùng DS để tinh chỉnh cả hai trong hộp thoại Drafting Settings.'
    },
    {
      id: 10, chapterId: 3, title: 'Bài 10. ORTHO và Polar Tracking',
      labMode: '2d', labPreset: 'ex-basic-rect', diagram: 'aid-ortho-polar',
      objectives: [
        'Sử dụng chế độ ORTHO (F8) để khóa hướng vẽ vuông góc 0° – 90° – 180° – 270° tuyệt đối.',
        'Sử dụng Polar Tracking (F10) để dóng góc nghiêng chuẩn (15°, 30°, 45°, 60°...) nhanh mà không cần tính tọa độ.',
        'Phối hợp ORTHO/POLAR với kỹ thuật nhập khoảng cách trực tiếp để tăng tốc độ vẽ lên gấp 3 lần.'
      ],
      coreKnowledge: [
        '<strong>ORTHO Mode (Phím F8):</strong> Ép mọi đoạn thẳng vẽ ra hoặc hướng di chuyển/copy đối tượng phải tuyệt đối <strong>nằm ngang (0°, 180°)</strong> hoặc <strong>thẳng đứng (90°, 270°)</strong>. Đặc biệt hữu ích khi vẽ tường nhà, khung máy, đường gióng hình chiếu.',
        '<strong>Phím tắt tạm thời <code>Shift</code>:</strong> Khi đang tắt ORTHO, chỉ cần giữ phím <code>Shift</code> trong lúc vẽ là ORTHO tự bật tạm thời (và ngược lại).',
        '<strong>Polar Tracking (Phím F10):</strong> Phiên bản nâng cấp linh hoạt hơn của ORTHO! Khi rê chuột gần các góc cài sẵn (ví dụ bội số của 45°: 0°, 45°, 90°, 135°... hoặc bội số 30°: 0°, 30°, 60°, 90°...), một tia dóng nét đứt màu xanh sẽ tự động "hút" con trỏ vào đúng góc đó để bạn gõ trực tiếp chiều dài.',
        '<strong>Quan hệ giữa ORTHO và POLAR:</strong> Tại một thời điểm chỉ bật được <strong>một trong hai</strong> chế độ (bật F8 sẽ tự tắt F10 và ngược lại).'
      ],
      commands: [
        { cmd: 'ORTHO', alias: 'F8', desc: 'Bật/tắt chế độ khóa vẽ vuông góc ngang – dọc' },
        { cmd: 'POLAR', alias: 'F10', desc: 'Bật/tắt chế độ dóng góc nghiêng định trước (15°, 30°, 45°...)' },
        { cmd: 'OTRACK', alias: 'F11', desc: 'Bật/tắt Object Snap Tracking – dóng thẳng hàng từ các điểm truy bắt OSNAP' }
      ],
      syntaxDetails: [
        { cmd: 'Vẽ tường nhà cực nhanh bằng ORTHO + Direct Distance', syntax: 'Bật F8 → L ↵ → Click điểm đầu → Kéo sang phải gõ 8000 ↵ → Kéo lên gõ 5000 ↵ → Kéo sang trái gõ 8000 ↵ → C ↵', detail: 'Không cần gõ ký tự <code>@</code> hay dấu phẩy, tay phải chỉ hướng, tay trái gõ kích thước và nhấn Space!' },
        { cmd: 'Vẽ đường vát 45° bằng Polar Tracking (F10)', syntax: 'Bật F10 (chọn bước góc 45°) → L ↵ → Rê chuột hướng 45° đến khi hiện tia dóng xanh → gõ 50 ↵', detail: 'Vừa hỗ trợ ngang/dọc (0°, 90°) vừa hỗ trợ ngay các góc chéo 45°, 135°, 225°, 315°.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, bật chế độ <strong>ORTHO (F8)</strong> ở thanh trạng thái.',
        'Bước 2: Chọn lệnh LINE, vẽ đường bao hình chữ U rộng 100 mm, cao 60 mm bằng cách di chuột theo phương ngang/dọc và gõ độ dài trực tiếp.',
        'Bước 3: Chuyển sang bật chế độ <strong>POLAR (F10)</strong> (bước góc 45°), vẽ thêm hai cạnh vát góc 45° dài 30 mm.'
      ],
      interactiveHint: 'Nút ORTHO (F8) và POLAR (F10) trên AutoCAD Lab hoạt động tức thì và hiển thị tia dóng dẫn hướng trực quan trên Canvas!',
      example: 'Khi vẽ mặt cắt mái ngói dốc 30° của nhà cấp 4, bật Polar Tracking với góc tăng 30° giúp bạn kéo thẳng hai cánh mái dốc đúng 30° và 150° chỉ trong 2 giây.',
      exercises: [
        { level: 'Cơ bản', task: 'Bật ORTHO (F8) trên AutoCAD Lab, vẽ biên dạng hình chữ E đối xứng với chiều cao 100 mm, chiều rộng 70 mm, bề dày nét 20 mm.' },
        { level: 'Trung bình', task: 'Dùng Polar Tracking góc 45° vẽ hình bát giác (hoặc hình vuông vát 4 góc 45°).' },
        { level: 'Nâng cao', task: 'Kết hợp ORTHO và tọa độ cực vẽ mặt cắt cầu thang 5 bậc, mỗi bậc cao 170 mm (vẽ tỷ lệ 1:10 là 17 mm) và rộng mặt bậc 260 mm (26 mm).' }
      ],
      quizzes: [
        { q: 'Phím tắt chức năng bật/tắt chế độ vẽ vuông góc ORTHO là gì?', opts: ['F3', 'F7', 'F8', 'F10'], ans: 2, exp: 'F8 là phím tắt chuẩn của chế độ ORTHO.' },
        { q: 'Phím tắt bật/tắt chế độ dóng góc Polar Tracking là gì?', opts: ['F7', 'F8', 'F9', 'F10'], ans: 3, exp: 'F10 bật/tắt Polar Tracking.' },
        { q: 'Điều gì xảy ra nếu bạn đang bật ORTHO (F8) rồi nhấn F10 để bật Polar Tracking?', opts: ['Cả hai cùng hoạt động song song', 'ORTHO sẽ tự động tắt vì hai chế độ loại trừ nhau', 'Bản vẽ bị khóa không vẽ được', 'Con trỏ biến mất'], ans: 1, exp: 'ORTHO và Polar Tracking loại trừ lẫn nhau: bật cái này sẽ tự tắt cái kia.' },
        { q: 'Khi ORTHO đang bật, bạn chỉ có thể vẽ đoạn thẳng theo những góc nào?', opts: ['Mọi góc bất kỳ', 'Chỉ các góc 0°, 90°, 180°, 270°', 'Chỉ góc 45°', 'Chỉ góc 30° và 60°'], ans: 1, exp: 'ORTHO khóa tuyệt đối phương con trỏ theo hai trục ngang (0°, 180°) và dọc (90°, 270°).' },
        { q: 'Phím nào trên bàn phím có thể nhấn giữ để bật/tắt tạm thời chế độ ORTHO trong lúc đang kéo chuột?', opts: ['Ctrl', 'Shift', 'Alt', 'Caps Lock'], ans: 1, exp: 'Nhấn giữ Shift bật tạm thời ORTHO (nếu đang tắt) hoặc tắt tạm thời ORTHO (nếu đang bật).' },
        { q: 'Nếu muốn vẽ nhiều cạnh nghiêng 30°, 60°, 90°, 120° một cách thuận tiện nhất, ta nên cấu hình Polar Tracking với bước góc (Increment angle) bằng bao nhiêu?', opts: ['90°', '45°', '30°', '18°'], ans: 2, exp: 'Đặt bước góc 30° sẽ tự động dóng tại các góc bội của 30°: 0°, 30°, 60°, 90°, 120°, 150°, 180°...' },
        { q: 'Chế độ OTRACK (F11 – Object Snap Tracking) dùng để làm gì?', opts: ['Xóa đối tượng trùng', 'Tạo tia dóng tạm thời xuất phát từ các điểm truy bắt OSNAP để căn thẳng hàng đối tượng', 'Tự động lưu bản vẽ', 'Phóng to đối tượng'], ans: 1, exp: 'OTRACK (F11) kết hợp với OSNAP giúp dóng thẳng hàng ngang/dọc từ một điểm có sẵn mà không cần vẽ đường gióng phụ.' },
        { q: 'Nếu bật ORTHO nhưng vẫn nhập tọa độ cực @50<37 vào dòng lệnh thì AutoCAD sẽ vẽ đoạn thẳng góc bao nhiêu độ?', opts: ['0° vì ORTHO đang khóa', '37° vì tọa độ nhập bằng bàn phím luôn được ưu tiên cao hơn ORTHO', '90°', 'Báo lỗi không cho vẽ'], ans: 1, exp: 'Tọa độ tường minh nhập từ bàn phím luôn có độ ưu tiên cao nhất, vượt qua ràng buộc ORTHO của chuột.' },
        { q: 'Ngoài lệnh vẽ LINE, chế độ ORTHO còn phát huy tác dụng cực mạnh khi sử dụng nhóm lệnh hiệu chỉnh nào?', opts: ['ERASE', 'MOVE, COPY, STRETCH, MIRROR', 'HATCH', 'ZOOM'], ans: 1, exp: 'ORTHO giúp di chuyển (MOVE), sao chép (COPY), kéo dãn (STRETCH) thẳng hàng tuyệt đối hoặc lấy đối xứng (MIRROR) đúng trục ngang/dọc.' },
        { q: 'Ưu điểm lớn của Polar Tracking (F10) so với ORTHO (F8) là gì?', opts: ['Hỗ trợ cả góc ngang/dọc 0°/90° lẫn các góc nghiêng tùy chọn 30°/45° mà vẫn cho phép tự do ở các góc khác', 'Không cần dùng chuột', 'Tự động tô vật liệu', 'Không cần nhập kích thước'], ans: 0, exp: 'Polar Tracking linh hoạt hơn ORTHO vì vừa "hút" tại các góc chuẩn (0°, 45°, 90°...) vừa không khóa cứng chuột khi cần chọn điểm góc lẻ.' }
      ],
      summary: 'ORTHO (F8) khóa vuông góc tuyệt đối, Polar Tracking (F10) dóng góc nghiêng chuẩn thông minh. Kết hợp với nhập khoảng cách trực tiếp giúp bạn vẽ nhanh gấp nhiều lần mà vẫn chuẩn xác tuyệt đối.'
    },
    {
      id: 11, chapterId: 3, title: 'Bài 11. Object Snap – OSNAP',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'aid-osnap',
      objectives: [
        'Hiểu tầm quan trọng sống còn của truy bắt điểm đối tượng OSNAP (F3) để đảm bảo các nét vẽ khép kín tuyệt đối (không hở vi mô).',
        'Nhận diện chính xác ký hiệu hình học của 10 chế độ OSNAP cốt lõi: Endpoint, Midpoint, Center, Quadrant, Intersection, Perpendicular, Tangent, Nearest, Node, Extension.',
        'Sử dụng linh hoạt truy bắt thường trực (Running OSNAP) và truy bắt tạm thời một lần (Shift + Chuột phải).'
      ],
      coreKnowledge: [
        '<strong>Tại sao OSNAP (Phím F3) là kỹ năng quan trọng nhất trong AutoCAD?</strong> Nếu bạn chỉ nhìn bằng mắt thường để chấm nối 2 đoạn thẳng, khi phóng to 1000 lần hai đầu mút vẫn bị hở hoặc lệch nhau — gây lỗi không thể tô HATCH, tính sai kích thước và không thể dựng khối 3D! <strong>OSNAP</strong> tự động "hút" chính xác đến tọa độ toán học tuyệt đối của các điểm đặc biệt.',
        '<strong>Bảng ký hiệu OSNAP chuẩn cần thuộc lòng:</strong><br/>• <strong>Endpoint (Hình vuông □):</strong> Điểm đầu mút của đoạn thẳng, cung tròn.<br/>• <strong>Midpoint (Tam giác △):</strong> Trung điểm chính xác của đoạn thẳng, cung tròn.<br/>• <strong>Center (Vòng tròn ○):</strong> Tâm của đường tròn, cung tròn, elip.<br/>• <strong>Quadrant (Hình thoi ◇):</strong> 4 điểm góc phần tư 0°, 90°, 180°, 270° của đường tròn.<br/>• <strong>Intersection (Dấu chéo ×):</strong> Giao điểm của hai đối tượng cắt nhau.<br/>• <strong>Perpendicular (Góc vuông ∟):</strong> Chân đường vuông góc hạ xuống đối tượng.<br/>• <strong>Tangent (Vòng tròn có gạch trên ⏢):</strong> Tiếp điểm của đường tròn/cung tròn.',
        '<strong>Khuyến nghị thực chiến:</strong> Chỉ nên bật thường trực 6–7 chế độ cốt lõi (<em>Endpoint, Midpoint, Center, Quadrant, Intersection, Perpendicular</em>). <strong>KHÔNG nên bật thường trực Nearest</strong> vì nó hút vào mọi vị trí trên nét vẽ gây bắt nhầm điểm! Khi cần bắt đặc biệt (như Tangent hoặc Mid Between 2 Points – M2P), giữ <code>Shift + Chuột phải</code> để chọn tạm thời 1 lần.'
      ],
      commands: [
        { cmd: 'OSNAP', alias: 'OS / F3', desc: 'Bật/tắt (F3) hoặc mở hộp thoại chọn các điểm truy bắt đối tượng (OS)' },
        { cmd: 'END / MID / CEN', alias: 'Gõ khi đang vẽ', desc: 'Ép truy bắt duy nhất Đầu mút / Trung điểm / Tâm cho lần chọn tiếp theo' },
        { cmd: 'TAN / PER / INT', alias: 'Gõ khi đang vẽ', desc: 'Ép truy bắt Tiếp tuyến / Vuông góc / Giao điểm' },
        { cmd: 'M2P', alias: 'Shift+RightClick', desc: 'Truy bắt trung điểm ảo giữa 2 điểm bất kỳ (Mid Between 2 Points)' }
      ],
      syntaxDetails: [
        { cmd: 'Vẽ tiếp tuyến chung của 2 đường tròn', syntax: 'L ↵ → gõ TAN ↵ → chọn đường tròn 1 → gõ TAN ↵ → chọn đường tròn 2 → Enter', detail: 'Kỹ thuật <code>TAN → TAN</code> tạo đoạn thẳng tiếp xúc toán học chính xác với cả hai vòng tròn (dùng vẽ dây đai truyền động cơ khí).' },
        { cmd: 'Tìm tâm hình chữ nhật không cần vẽ đường chéo bằng M2P', syntax: 'C ↵ → gõ M2P ↵ → bắt góc dưới trái hình chữ nhật → bắt góc trên phải → nhập bán kính R ↵', detail: 'Tâm đường tròn nằm chính giữa hình chữ nhật mà không tốn công vẽ rồi xóa đường chéo phụ!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, đảm bảo nút <strong>OSNAP (F3)</strong> đang sáng (ON).',
        'Bước 2: Vẽ một hình chữ nhật bất kỳ, sau đó chọn lệnh LINE và rê chuột lại gần góc, cạnh giữa: quan sát ký hiệu hình vuông (Endpoint) và tam giác (Midpoint) tự động xuất hiện.',
        'Bước 3: Nối 4 trung điểm của 4 cạnh hình chữ nhật để tạo thành một hình thoi nội tiếp chính xác tuyệt đối.',
        'Bước 4: Chọn lệnh CIRCLE, bắt vào giao điểm 2 đường chéo (Intersection) để vẽ đường tròn đồng tâm.'
      ],
      interactiveHint: 'AutoCAD Lab tích hợp bộ truy bắt điểm OSNAP thực thời gian thực cho Endpoint (□), Midpoint (△), Center (○), Quadrant (◇) và Intersection (×)!',
      example: 'Khi vẽ bộ truyền đai gồm puly chủ động Ø120 và puly bị động Ø60 cách tâm nhau 200 mm, kỹ sư dùng lệnh LINE kết hợp truy bắt <code>TAN</code> hai lần để dựng hai nhánh dây đai tiếp xúc mượt mà với cả hai puly.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ hình vuông cạnh 100 mm, sau đó dùng OSNAP Midpoint nối 4 trung điểm cạnh thành hình vuông xoay 45°, rồi vẽ đường tròn tiếp xúc đi qua các điểm đó.' },
        { level: 'Trung bình', task: 'Vẽ 2 đường tròn R30 tâm (0,0) và R20 tâm (100,0), vẽ đường tâm nối 2 tâm bằng OSNAP Center và vẽ 2 đường nối các điểm Quadrant trên/dưới.' },
        { level: 'Nâng cao', task: 'Vẽ một tam giác bất kỳ, sau đó dùng OSNAP Midpoint vẽ 3 đường trung tuyến và chứng minh chúng đồng quy tại trọng tâm G bằng OSNAP Intersection.' }
      ],
      quizzes: [
        { q: 'Phím chức năng bật/tắt nhanh chế độ truy bắt điểm đối tượng OSNAP là phím nào?', opts: ['F1', 'F3', 'F7', 'F8'], ans: 1, exp: 'F3 là phím tắt bật/tắt chế độ OSNAP.' },
        { q: 'Ký hiệu hình TAM GIÁC (△) xuất hiện khi rê chuột vào đoạn thẳng biểu thị điểm truy bắt nào?', opts: ['Endpoint (Đầu mút)', 'Midpoint (Trung điểm)', 'Intersection (Giao điểm)', 'Center (Tâm)'], ans: 1, exp: 'Tam giác biểu thị Midpoint (Trung điểm); hình vuông biểu thị Endpoint (Đầu mút).' },
        { q: 'Ký hiệu hình THOI (◇) xuất hiện trên đường tròn biểu thị điểm truy bắt nào?', opts: ['Center', 'Tangent', 'Quadrant (4 điểm góc phần tư)', 'Nearest'], ans: 2, exp: 'Hình thoi biểu thị Quadrant – 4 điểm tại 0°, 90°, 180°, 270° của đường tròn hoặc elip.' },
        { q: 'Vì sao các kỹ sư CAD khuyên KHÔNG nên bật thường trực chế độ truy bắt "Nearest" (điểm gần nhất)?', opts: ['Vì nó làm máy tính chạy chậm', 'Vì nó hút con trỏ vào mọi điểm bất kỳ trên nét vẽ, rất dễ làm bắt nhầm khỏi đầu mút/giao điểm chính xác', 'Vì nó chỉ hoạt động trong 3D', 'Vì nó tự động xóa đối tượng'], ans: 1, exp: 'Nearest bắt mọi điểm trên đường vẽ nên rất dễ gây lệch vài phần trăm milimét so với Endpoint/Intersection chuẩn.' },
        { q: 'Để mở bảng chọn nhanh chế độ truy bắt điểm tạm thời cho 1 lần click duy nhất, ta nhấn tổ hợp nào?', opts: ['Ctrl + Click trái', 'Shift + Click phải', 'Alt + Click giữa', 'Tab + Enter'], ans: 1, exp: 'Shift + Chuột phải (hoặc Ctrl + Chuột phải) mở menu OSNAP Override để chọn truy bắt tạm thời 1 lần.' },
        { q: 'Chế độ truy bắt M2P (Mid Between 2 Points) có tác dụng gì?', opts: ['Vẽ 2 đường thẳng song song', 'Bắt chính xác trung điểm ảo nằm giữa 2 điểm bất kỳ được chọn', 'Chuyển đổi từ mét sang milimét', 'Xóa điểm ở giữa'], ans: 1, exp: 'M2P tính chính xác tọa độ trung điểm giữa 2 điểm bạn chọn mà không cần vẽ đoạn nối phụ.' },
        { q: 'Muốn vẽ đoạn thẳng từ 1 điểm hạ vuông góc chính xác xuống một đường thẳng nghiêng có sẵn, ta dùng chế độ OSNAP nào?', opts: ['Tangent', 'Perpendicular', 'Quadrant', 'Node'], ans: 1, exp: 'Perpendicular (biểu tượng góc vuông ∟) bắt chính xác chân đường vuông góc.' },
        { q: 'Chế độ truy bắt "Tangent" dùng để bắt vào vị trí nào của đường tròn?', opts: ['Tâm đường tròn', 'Điểm tiếp xúc (tiếp điểm) tạo tiếp tuyến', 'Điểm cao nhất 90°', 'Điểm bất kỳ bên trong đường tròn'], ans: 1, exp: 'Tangent tạo tiếp tuyến chính xác chạm đường tròn tại duy nhất 1 tiếp điểm.' },
        { q: 'Ký hiệu dấu chéo (×) xuất hiện tại nơi hai đường cắt nhau là điểm truy bắt nào?', opts: ['Endpoint', 'Midpoint', 'Intersection (Giao điểm)', 'Extension'], ans: 2, exp: 'Dấu chéo (×) là ký hiệu chuẩn của Intersection – giao điểm giữa các đối tượng.' },
        { q: 'Hậu quả gì dễ xảy ra nhất nếu bạn tắt OSNAP và chỉ dùng mắt thường chấm nối các đỉnh của một hình kín?', opts: ['Hình vẽ có thể bị hở li ti không thể tô HATCH hoặc tính sai diện tích/kích thước', 'Hình vẽ tự đổi màu', 'File không lưu được', 'Không ảnh hưởng gì cả'], ans: 0, exp: 'Chỉ cần hở 0.01 mm do không dùng OSNAP, biên dạng sẽ không kín, gây lỗi HATCH, lỗi EXTRUDE 3D và sai lệch khi gia công CNC.' }
      ],
      summary: 'OSNAP (F3) là nền tảng của độ chính xác trong CAD. Hãy thuộc ký hiệu Endpoint (□), Midpoint (△), Center (○), Quadrant (◇), Intersection (×), Perpendicular (∟), Tangent và tránh bật thường trực Nearest.'
    },
    {
      id: 12, chapterId: 3, title: 'Bài 12. Thực hành vẽ hình chính xác theo kích thước',
      labMode: '2d', labPreset: 'ex-basic-rect', diagram: 'practice-precision',
      objectives: [
        'Tổng hợp toàn bộ kiến thức Chương 1–3: hệ tọa độ, lệnh vẽ cơ bản (LINE, CIRCLE, REC, POL, ARC) và công cụ chính xác (GRID, ORTHO, POLAR, OSNAP).',
        'Rèn luyện tư duy phân tích hình học trước khi vẽ: chọn gốc chuẩn, dựng đường tâm, vẽ biên dạng ngoài rồi vẽ lỗ/chi tiết trong.',
        'Hoàn thiện bài thực hành vẽ hình kỹ thuật chính xác và tự kiểm chứng bằng hệ thống chấm điểm tự động trên AutoCAD Lab.'
      ],
      coreKnowledge: [
        '<strong>Quy trình 4 bước vàng khi phân tích & dựng một hình kỹ thuật chuẩn:</strong><br/>1) <em>Chọn gốc tọa độ chuẩn (Datum):</em> Chọn giao điểm trục đối xứng hoặc góc dưới trái của chi tiết làm điểm (0,0).<br/>2) <em>Dựng hệ đường tâm / đường trục trước:</em> Vẽ các trục đối xứng ngang/dọc để định vị tất cả tâm lỗ và cung tròn.<br/>3) <em>Dựng các hình học cơ sở biết rõ tọa độ:</em> Vẽ hình chữ nhật bao, các đường tròn có tâm xác định.<br/>4) <em>Nối các cung tiếp tuyến, vát góc và kiểm tra lại toàn bộ kích thước</em> bằng công cụ đo <code>DIST</code> / <code>DIM</code>.',
        '<strong>Kỹ thuật kiểm tra lỗi sau khi vẽ:</strong> Kiểm tra độ khép kín ở mọi góc nối (zoom sát hoặc dùng HATCH kiểm tra), đo kiểm chéo tổng chiều dài, tổng chiều cao và khoảng cách giữa các tâm lỗ.'
      ],
      commands: [
        { cmd: 'DIST', alias: 'DI', desc: 'Đo kiểm tra khoảng cách thực tế ΔX, ΔY và chiều dài D giữa hai điểm' },
        { cmd: 'AREA', alias: 'AA', desc: 'Tính nhanh diện tích và chu vi của hình vừa vẽ để đối chiếu kết quả toán học' },
        { cmd: 'LIST', alias: 'LI', desc: 'Xem toàn bộ thông số toán học chi tiết của đối tượng được chọn' }
      ],
      syntaxDetails: [
        { cmd: 'Kiểm chứng hình vẽ bằng DIST (DI)', syntax: 'Command: DI ↵ → Bắt điểm 1 (OSNAP) → Bắt điểm 2 (OSNAP) → Đọc Distance, Delta X, Delta Y trên Command Line', detail: 'Nếu hình chữ nhật 120×80 mm chuẩn xác thì đường chéo đo được bằng DIST phải bằng đúng $\\sqrt{120^2 + 80^2} = 144.222\\text{ mm}$.' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Thẻ Bài thực hành có chấm điểm → Chọn Bài 1: Hình cơ bản theo kích thước</strong>.',
        'Bước 2: Bật OSNAP (F3) và ORTHO (F8). Dùng lệnh <code>REC</code> vẽ hình chữ nhật <code>0,0</code> đến <code>120,80</code>.',
        'Bước 3: Tìm tâm hình chữ nhật tại tọa độ <code>60,40</code>, dùng lệnh <code>C</code> vẽ đường tròn tâm <code>60,40</code> bán kính <code>R = 20</code>.',
        'Bước 4: Nhấn nút <strong>Kiểm tra bài vẽ</strong> trong AutoCAD Lab để hệ thống tự động đối chiếu tọa độ, bán kính và chấm điểm 100/100!'
      ],
      interactiveHint: 'Bài học này kết nối trực tiếp với Bài thực hành #1 có chấm điểm tự động trên AutoCAD Lab! Bấm nút "Mở thực hành ngay" bên dưới.',
      example: 'Bản vẽ tấm mặt bích chữ nhật 120×80 mm có lỗ trung tâm Ø40 (R20) và 4 lỗ bắt vít Ø10 cách mép 15 mm: Tâm 4 lỗ lần lượt tại (15,15), (105,15), (105,65), (15,65). Kiểm tra bằng DIST thấy khoảng cách ngang giữa 2 lỗ là 90 mm, dọc là 50 mm.',
      exercises: [
        { level: 'Cơ bản', task: 'Hoàn thành Bài thực hành #1 trên AutoCAD Lab (Hình chữ nhật 120×80 mm + Đường tròn R20 đồng tâm) đạt 100% tiêu chí chấm tự động.' },
        { level: 'Trung bình', task: 'Bổ sung thêm 4 lỗ tròn R5 tại 4 góc cách mép tấm 15 mm và vẽ 2 đường tâm vuông góc đi qua tâm (60,40).' },
        { level: 'Nâng cao', task: 'Vẽ chi tiết thanh nối (Tay biên) gồm 2 đầu tròn: đầu lớn R30 tâm (0,0) có lỗ R15, đầu nhỏ R20 tâm (120,0) có lỗ R10, nối bằng 2 cạnh thẳng đối xứng dày 20 mm.' }
      ],
      quizzes: [
        { q: 'Bước đầu tiên hợp lý nhất khi bắt đầu dựng một bản vẽ chi tiết đối xứng là gì?', opts: ['Ghi kích thước trước', 'Tô HATCH trước', 'Xác định gốc chuẩn và dựng hệ đường trục/đường tâm trước', 'In bản vẽ thử'], ans: 2, exp: 'Dựng hệ trục chuẩn/đường tâm trước giúp định vị mọi tâm lỗ và biên dạng đối xứng một cách chính xác tuyệt đối.' },
        { q: 'Một hình chữ nhật đặt góc dưới trái tại (0,0), rộng 120 mm, cao 80 mm thì tâm của nó có tọa độ là bao nhiêu?', opts: ['(120, 80)', '(60, 40)', '(40, 60)', '(30, 20)'], ans: 1, exp: 'Tâm hình chữ nhật có tọa độ (120/2, 80/2) = (60, 40).' },
        { q: 'Trên tấm 120×80 mm đặt từ (0,0), nếu có 4 lỗ bu-lông cách đều các mép ngoài 15 mm thì khoảng cách giữa hai tâm lỗ theo chiều ngang là bao nhiêu?', opts: ['120 mm', '105 mm', '90 mm', '75 mm'], ans: 2, exp: 'Khoảng cách ngang = 120 - 15 - 15 = 90 mm.' },
        { q: 'Lệnh nào dùng để kiểm tra nhanh diện tích (Area) và chu vi (Perimeter) của một vùng kín trên bản vẽ?', opts: ['DIST (DI)', 'AREA (AA)', 'ID', 'ZOOM'], ans: 1, exp: 'Lệnh AREA (AA) tính chính xác diện tích và chu vi.' },
        { q: 'Lệnh LIST (LI) khi chọn một đường tròn sẽ cung cấp những thông tin gì?', opts: ['Chỉ cho biết màu sắc', 'Tâm (X,Y,Z), bán kính, chu vi, diện tích và Layer', 'Chỉ cho biết tên người vẽ', 'Không hiển thị gì'], ans: 1, exp: 'LIST xuất đầy đủ thuộc tính hình học (tâm, bán kính, chu vi, diện tích) và Layer của đối tượng.' },
        { q: 'Độ dài đường chéo của một hình chữ nhật kích thước 60×80 mm là bao nhiêu?', opts: ['140 mm', '100 mm', '70 mm', '120 mm'], ans: 1, exp: 'Theo định lý Pythagoras: √(60² + 80²) = √(3600 + 6400) = √10000 = 100 mm.' },
        { q: 'Nếu vẽ một lỗ đường kính Ø40 mm ở giữa tấm 120×80 mm, khoảng thịt kim loại nhỏ nhất từ mép lỗ đến cạnh ngang của tấm là bao nhiêu?', opts: ['40 mm', '20 mm', '60 mm', '80 mm'], ans: 1, exp: 'Chiều cao tấm 80 mm, đường kính lỗ 40 mm → mỗi bên còn (80 - 40)/2 = 20 mm.' },
        { q: 'Tại sao khi đo kiểm tra khoảng cách bằng lệnh DIST ta bắt buộc phải bật OSNAP?', opts: ['Để màu chữ đẹp hơn', 'Để bắt đúng điểm hình học thay vì ước lượng mắt thường gây sai số', 'Để lệnh DIST không bị lỗi thoát phần mềm', 'Để tự động đổi đơn vị'], ans: 1, exp: 'Chỉ khi bắt đúng điểm bằng OSNAP, giá trị đo của DIST mới phản ánh chính xác kích thước thực.' },
        { q: 'Diện tích phần vật liệu còn lại của tấm chữ nhật 100×50 mm sau khi khoét 1 lỗ tròn bán kính R = 10 mm xấp xỉ bằng bao nhiêu? (lấy π ≈ 3.14)', opts: ['5000 mm²', '4686 mm²', '4968.6 mm²', '314 mm²'], ans: 1, exp: 'Diện tích = 100×50 - π×10² = 5000 - 314 = 4686 mm².' },
        { q: 'Khi phát hiện hai đoạn thẳng lẽ ra phải gặp nhau ở góc nhưng bị hở 0.5 mm, công cụ nào giúp ngăn ngừa lỗi này ngay từ lúc vẽ?', opts: ['Tăng độ sáng màn hình', 'Luôn bật OSNAP Endpoint (F3)', 'Tắt lưới GRID', 'Dùng chuột không dây'], ans: 1, exp: 'Bật OSNAP Endpoint đảm bảo các đầu mút luôn trùng khít tuyệt đối với sai số bằng 0.' }
      ],
      summary: 'Vẽ chính xác không chỉ là thuộc lệnh mà là quy trình tư duy khoa học: chọn gốc chuẩn → dựng trục tâm → dựng hình cơ sở bằng tọa độ + OSNAP/ORTHO → kiểm chứng bằng DIST/AREA.'
    },

    // ==================== CHƯƠNG 4 ====================
    {
      id: 13, chapterId: 4, title: 'Bài 13. MOVE, COPY và ERASE',
      labMode: '2d', labPreset: 'ex-furniture', diagram: 'cmd-move-copy',
      objectives: [
        'Sử dụng thành thạo 3 lệnh hiệu chỉnh cơ bản nhất: Di chuyển (MOVE – M), Sao chép (COPY – CO) và Xóa (ERASE – E).',
        'Hiểu khái niệm điểm gốc (Base Point) và điểm đích (Second Point / Displacement) để dịch chuyển hoặc nhân bản đối tượng chính xác từng milimét.',
        'Biết cách nhân bản hàng loạt theo khoảng cách đều trong lệnh COPY (tùy chọn Array).'
      ],
      coreKnowledge: [
        '<strong>Lệnh di chuyển <code>MOVE</code> (M):</strong> Dời một hoặc nhiều đối tượng sang vị trí mới theo vector dịch chuyển xác định bởi <em>Điểm gốc (Base point)</em> và <em>Điểm đích (Second point)</em>. Mẹo quan trọng: Bạn có thể chọn Base point ở <strong>bất kỳ đâu</strong> (không nhất thiết trên đối tượng) rồi bật F8, kéo hướng và gõ khoảng cách (vd: <code>50 ↵</code>)!',
        '<strong>Lệnh sao chép <code>COPY</code> (CO hoặc CP):</strong> Nhân bản đối tượng gốc sang một hoặc nhiều vị trí mới liên tiếp (Multiple mode mặc định). Lệnh COPY còn có tùy chọn <code>A</code> (Array) cho phép nhân bản liền <em>N</em> bản sao cách đều nhau theo 1 phương chỉ trong 1 thao tác!',
        '<strong>Lệnh xóa <code>ERASE</code> (E hoặc phím Delete):</strong> Xóa bỏ các đối tượng đã chọn. Nếu lỡ xóa nhầm, gõ <code>OOPS ↵</code> để khôi phục lại đúng đối tượng vừa xóa gần nhất ngay cả khi bạn đã vẽ thêm vài nét mới (khác với Undo làm mất cả nét mới vẽ!).'
      ],
      commands: [
        { cmd: 'MOVE', alias: 'M', desc: 'Di chuyển đối tượng theo điểm gốc – điểm đích hoặc khoảng cách' },
        { cmd: 'COPY', alias: 'CO / CP', desc: 'Sao chép một hoặc nhiều bản sao đối tượng' },
        { cmd: 'ERASE', alias: 'E / Del', desc: 'Xóa bỏ đối tượng được chọn' },
        { cmd: 'OOPS', alias: 'OOPS', desc: 'Khôi phục đối tượng vừa bị lệnh ERASE xóa gần nhất' }
      ],
      syntaxDetails: [
        { cmd: 'MOVE (M) chính xác theo khoảng cách', syntax: 'Command: M ↵ → Chọn đối tượng → Enter → Chọn Base point → Bật F8, kéo chuột sang phải → gõ 100 ↵', detail: 'Nếu muốn đưa tâm hình tròn khớp đúng vào tâm hình chữ nhật, hãy chọn Base point là Center của hình tròn và Second point là tâm hình chữ nhật.' },
        { cmd: 'COPY (CO) liên tiếp nhiều đối tượng', syntax: 'Command: CO ↵ → Chọn đối tượng → Enter → Base point → Click các điểm đích liên tiếp (hoặc gõ A ↵ nhập số bản sao) → Esc', detail: 'Cực kỳ nhanh khi bố trí hàng ghế, dãy cột nhà hoặc hàng lỗ bu-lông thẳng hàng.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ 1 chiếc ghế hình vuông 40×40 mm bằng lệnh REC.',
        'Bước 2: Chọn công cụ <strong>COPY (CO)</strong>, chọn chiếc ghế, nhấn Enter, chọn điểm góc trái dưới, bật ORTHO và sao chép sang phải khoảng cách 60 mm, 120 mm, 180 mm.',
        'Bước 3: Chọn công cụ <strong>MOVE (M)</strong> để di chuyển cả dãy ghế lên trên 50 mm.',
        'Bước 4: Chọn công cụ <strong>ERASE (E)</strong> để xóa chiếc ghế ngoài cùng rồi thử nhấn Undo (Ctrl+Z).'
      ],
      interactiveHint: 'MOVE, COPY và ERASE đều hoạt động trực quan trong AutoCAD Lab kèm khung xem trước (preview) khi kéo chuột!',
      example: 'Khi bố trí bàn ghế cho một phòng học có 4 dãy bàn, kiến trúc sư chỉ vẽ tỉ mỉ 1 bộ bàn ghế chuẩn rồi dùng lệnh <code>COPY</code> nhân bản thành 20 bộ thẳng hàng trong chưa đầy 10 giây.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ một đường tròn R15 tại (0,0), dùng COPY tạo thành hàng 5 đường tròn cách tâm nhau đúng 50 mm theo trục X.' },
        { level: 'Trung bình', task: 'Vẽ 1 hình chữ nhật 120×60 mm (bàn) và 1 hình vuông 40×40 mm (ghế) ở vị trí bất kỳ, dùng MOVE kết hợp OSNAP Midpoint đặt chiếc ghế vào chính giữa cạnh dưới bàn, cách cạnh bàn 10 mm.' },
        { level: 'Nâng cao', task: 'Tạo một lưới 3×4 = 12 cột nhà hình vuông 20×20 mm cách nhau 100 mm theo trục X và 80 mm theo trục Y chỉ bằng 2 lần gọi lệnh COPY.' }
      ],
      quizzes: [
        { q: 'Phím tắt chuẩn của lệnh di chuyển MOVE là gì?', opts: ['MO', 'MV', 'M', 'MI'], ans: 2, exp: 'M là phím tắt của MOVE (còn MI là MIRROR).' },
        { q: 'Phím tắt chuẩn của lệnh sao chép COPY là gì?', opts: ['C', 'CO (hoặc CP)', 'CY', 'CC'], ans: 1, exp: 'CO hoặc CP là phím tắt của COPY (còn C là phím tắt của CIRCLE!).' },
        { q: 'Phím tắt lệnh xóa ERASE là gì?', opts: ['ER', 'D', 'E', 'EX'], ans: 2, exp: 'E là phím tắt của ERASE (còn EX là EXTEND, D là DIMSTYLE).' },
        { q: 'Khi di chuyển đối tượng sang phải đúng 50 mm bằng lệnh MOVE, điểm Base point có bắt buộc phải nằm trên đối tượng không?', opts: ['Bắt buộc phải nằm ở tâm đối tượng', 'Không bắt buộc, có thể chọn điểm bất kỳ miễn hướng và khoảng cách dịch chuyển đúng 50 mm', 'Phải chọn ở gốc (0,0)', 'Phải chọn ở góc trên phải'], ans: 1, exp: 'Vector dịch chuyển chỉ phụ thuộc vào hiệu tọa độ giữa điểm đích và điểm gốc, nên Base point chọn ở đâu cũng cho cùng kết quả khi dùng khoảng cách tương đối.' },
        { q: 'Để đặt chính xác đỉnh A của tam giác trùng khít vào trung điểm M của đoạn thẳng, khi dùng lệnh MOVE ta chọn Base point và Second point như thế nào?', opts: ['Base point ở bất kỳ đâu, Second point ở M', 'Base point bắt vào đỉnh A (Endpoint), Second point bắt vào trung điểm M (Midpoint)', 'Base point ở M, Second point ở A', 'Không làm được bằng MOVE'], ans: 1, exp: 'Muốn điểm A trùng vào M thì phải chọn A làm Base point và M làm Second point.' },
        { q: 'Lệnh OOPS khác lệnh UNDO ở điểm nào?', opts: ['OOPS xóa toàn bộ bản vẽ', 'OOPS chỉ khôi phục đối tượng vừa bị xóa gần nhất mà không làm mất các nét vẽ bạn vừa vẽ thêm sau đó', 'OOPS dùng để sao chép', 'Không có lệnh OOPS'], ans: 1, exp: 'OOPS khôi phục đối tượng bị ERASE gần nhất trong khi vẫn giữ nguyên các thao tác vẽ bạn thực hiện sau khi xóa.' },
        { q: 'Tùy chọn Array (A) bên trong lệnh COPY có tác dụng gì?', opts: ['Xoay đối tượng', 'Tạo nhanh nhiều bản sao cách đều nhau theo một hướng xác định', 'Đổi màu các bản sao', 'Thu nhỏ bản sao'], ans: 1, exp: 'COPY → Array cho phép nhập số lượng N để nhân bản đồng loạt N đối tượng cách đều nhau.' },
        { q: 'Trong quy trình thực hiện lệnh hiệu chỉnh, bạn có thể chọn đối tượng TRƯỚC rồi mới gõ lệnh (Noun-Verb selection) không?', opts: ['Không bao giờ được', 'Có, AutoCAD hỗ trợ cả chọn trước gõ lệnh lẫn gõ lệnh trước chọn sau', 'Chỉ áp dụng cho lệnh ERASE', 'Chỉ áp dụng trong 3D'], ans: 1, exp: 'AutoCAD cho phép cả hai cách (miễn biến PICKFIRST = 1, mặc định bật).' },
        { q: 'Sự khác nhau giữa lệnh COPY (CO) và tổ hợp Ctrl+C / Ctrl+V là gì?', opts: ['Không có gì khác', 'COPY (CO) cho phép kiểm soát chính xác điểm gốc OSNAP và khoảng cách ngay trong bản vẽ; Ctrl+C/V thường dùng để copy sang tệp bản vẽ khác', 'Ctrl+C không dùng được trong AutoCAD', 'COPY làm mất đối tượng gốc'], ans: 1, exp: 'Lệnh COPY nội bộ dùng điểm gốc chính xác cao; Ctrl+C/V (hoặc Ctrl+Shift+C copy có điểm gốc) hay dùng chuyển đối tượng giữa hai tệp DWG.' },
        { q: 'Nếu muốn giữ nguyên đối tượng ban đầu và tạo thêm 3 đối tượng giống hệt ở vị trí mới, ta dùng lệnh nào?', opts: ['MOVE', 'COPY', 'ERASE', 'STRETCH'], ans: 1, exp: 'COPY giữ nguyên đối tượng gốc và tạo thêm các bản sao mới.' }
      ],
      summary: 'MOVE (M), COPY (CO) và ERASE (E) là bộ ba thao tác hằng ngày. Luôn chọn Base Point thông minh kết hợp OSNAP và ORTHO để định vị đối tượng chính xác tuyệt đối.'
    },
    {
      id: 14, chapterId: 4, title: 'Bài 14. ROTATE, SCALE và MIRROR',
      labMode: '2d', labPreset: 'ex-door', diagram: 'cmd-rot-sca-mir',
      objectives: [
        'Xoay đối tượng quanh một điểm tâm chính xác bằng ROTATE (RO), kể cả tùy chọn Copy (C) và Reference (R).',
        'Phóng to/thu nhỏ đối tượng theo hệ số tỷ lệ hoặc theo chiều dài tham chiếu bằng SCALE (SC).',
        'Lấy đối xứng qua trục bất kỳ bằng MIRROR (MI) để tiết kiệm 50% thời gian vẽ các chi tiết và mặt bằng đối xứng.'
      ],
      coreKnowledge: [
        '<strong>Lệnh xoay <code>ROTATE</code> (RO):</strong> Xoay đối tượng quanh một <em>Base Point</em> theo góc xoay (dương = ngược chiều kim đồng hồ, âm = cùng chiều kim đồng hồ). Tùy chọn <code>C</code> (Copy) giữ lại bản gốc và xoay bản sao; tùy chọn <code>R</code> (Reference) xoay một cạnh nghiêng chưa rõ góc về đúng góc mong muốn (vd: xoay về 0° nằm ngang).',
        '<strong>Lệnh tỷ lệ <code>SCALE</code> (SC):</strong> Phóng to (hệ số > 1, vd: 2) hoặc thu nhỏ (0 < hệ số < 1, vd: 0.5) đồng dạng đối tượng quanh Base Point. <strong>Tuyệt chiêu <code>SC → Reference (R)</code>:</strong> Biến một đối tượng (hoặc ảnh mặt bằng) đang có chiều dài lẻ thành chính xác kích thước mong muốn mà không cần bấm máy tính chia tỷ số!',
        '<strong>Lệnh đối xứng <code>MIRROR</code> (MI):</strong> Lật đối xứng đối tượng qua một đường thẳng gương xác định bởi 2 điểm. Bước cuối AutoCAD hỏi <em>Erase source objects? [Yes/No] &lt;N&gt;</em>: chọn <strong>No</strong> (mặc định) để giữ cả 2 nửa đối xứng, chọn <strong>Yes</strong> để lật bỏ bản gốc.',
        '<strong>Lưu ý biến <code>MIRRTEXT</code>:</strong> Đặt <code>MIRRTEXT = 0</code> (mặc định) để chữ viết khi lấy đối xứng không bị lật ngược như soi gương!'
      ],
      commands: [
        { cmd: 'ROTATE', alias: 'RO', desc: 'Xoay đối tượng quanh điểm tâm (hỗ trợ Copy và Reference)' },
        { cmd: 'SCALE', alias: 'SC', desc: 'Phóng to / thu nhỏ đối tượng theo hệ số hoặc kích thước tham chiếu' },
        { cmd: 'MIRROR', alias: 'MI', desc: 'Lấy đối xứng đối tượng qua một trục gương' },
        { cmd: 'ALIGN', alias: 'AL', desc: 'Kết hợp đồng thời di chuyển + xoay + phóng to/thu nhỏ theo 2 cặp điểm' }
      ],
      syntaxDetails: [
        { cmd: 'ROTATE (RO) có giữ lại bản gốc', syntax: 'Command: RO ↵ → Chọn đối tượng → Enter → Chọn tâm xoay → C ↵ (Copy) → Nhập góc 45 ↵', detail: 'Tạo ngay 1 bản sao xoay 45° mà bản gốc vẫn giữ nguyên vị trí.' },
        { cmd: 'SCALE Reference (SC → R)', syntax: 'Command: SC ↵ → Chọn đối tượng → Enter → Chọn Base point (P1) → R ↵ → Chọn P1 → Chọn P2 (cạnh cũ) → Nhập chiều dài mới (vd: 100) ↵', detail: 'AutoCAD tự động tính hệ số tỷ lệ cực chính xác để đoạn P1–P2 trở thành đúng 100 mm.' },
        { cmd: 'MIRROR (MI)', syntax: 'Command: MI ↵ → Chọn đối tượng → Enter → Chọn điểm 1 trục gương → Chọn điểm 2 trục gương → Enter (giữ bản gốc)', detail: 'Nhớ bật ORTHO (F8) khi chọn 2 điểm trục gương để trục đối xứng hoàn toàn thẳng đứng hoặc nằm ngang.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ nửa bên trái của một chi tiết đối xứng hoặc 1 cánh cửa đi.',
        'Bước 2: Chọn công cụ <strong>MIRROR (MI)</strong>, chọn đối tượng, chấm 2 điểm trên trục đối xứng thẳng đứng để tạo ngay cánh cửa đôi đối xứng hoàn hảo!',
        'Bước 3: Chọn công cụ <strong>ROTATE (RO)</strong> xoay một bộ bàn ghế góc 90° để kê dọc theo bức tường khác.',
        'Bước 4: Dùng <strong>SCALE (SC)</strong> với hệ số <code>1.5</code> để phóng to chi tiết lên 1.5 lần.'
      ],
      interactiveHint: 'Cả 3 lệnh ROTATE, SCALE và MIRROR đã được triển khai đầy đủ trên thanh Modify và Command Line của AutoCAD Lab!',
      example: 'Khi vẽ mặt đứng một ngôi nhà đối xứng hoặc một chi tiết trục đối xứng, kỹ sư chỉ cần vẽ cẩn thận 1 nửa bên trái rồi dùng lệnh <code>MIRROR</code> lật sang bên phải — đảm bảo hai bên giống nhau 100% và giảm một nửa thời gian làm việc.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ một cánh cửa đơn rộng 80 mm mở sang phải, sau đó dùng MIRROR tạo thành bộ cửa đi 2 cánh mở đối xứng.' },
        { level: 'Trung bình', task: 'Vẽ một hình chữ nhật 60×30 mm, dùng ROTATE xoay góc 30° quanh góc trái dưới, sau đó dùng SCALE phóng to gấp đôi (hệ số 2).' },
        { level: 'Nâng cao', task: 'Vẽ nửa bên trái của một hình mũi tên hoặc bản lề đối xứng gồm 5 đoạn, sau đó dùng MIRROR ghép thành hình hoàn chỉnh.' }
      ],
      quizzes: [
        { q: 'Phím tắt của 3 lệnh ROTATE, SCALE và MIRROR lần lượt là gì?', opts: ['R, S, M', 'RO, SC, MI', 'RT, SL, MR', 'ROT, SCA, MIR'], ans: 1, exp: 'RO = ROTATE, SC = SCALE, MI = MIRROR.' },
        { q: 'Trong lệnh ROTATE, để xoay đối tượng theo chiều CÙNG chiều kim đồng hồ một góc 45°, ta nhập giá trị góc bao nhiêu?', opts: ['45', '-45', '135', '90'], ans: 1, exp: 'Chiều dương góc trong AutoCAD là ngược chiều kim đồng hồ, nên xoay cùng chiều kim đồng hồ phải nhập số âm (-45).' },
        { q: 'Để thu nhỏ một đối tượng xuống còn đúng 1/4 kích thước ban đầu bằng lệnh SCALE, ta nhập hệ số tỷ lệ (Scale factor) là bao nhiêu?', opts: ['4', '-4', '0.25', '0.4'], ans: 2, exp: '1/4 = 0.25. Hệ số < 1 thu nhỏ, hệ số > 1 phóng to.' },
        { q: 'Khi đang thực hiện lệnh SCALE một đối tượng có cạnh dài 73.42 mm muốn đổi thành đúng 100 mm mà không tính tay, ta dùng tùy chọn nào?', opts: ['Copy (C)', 'Reference (R)', 'Base (B)', 'Exact (E)'], ans: 1, exp: 'Tùy chọn Reference (R) cho phép chọn chiều dài tham chiếu cũ rồi nhập trực tiếp chiều dài mới 100.' },
        { q: 'Ở bước cuối của lệnh MIRROR, câu hỏi "Erase source objects? [Yes/No] <N>" có ý nghĩa gì?', opts: ['Có xóa trục đối xứng không?', 'Có xóa đối tượng gốc ban đầu sau khi lật đối xứng không?', 'Có lưu bản vẽ không?', 'Có đổi màu đối tượng mới không?'], ans: 1, exp: 'Chọn No (N) để giữ lại cả đối tượng gốc lẫn bản đối xứng; chọn Yes (Y) để xóa đối tượng gốc.' },
        { q: 'Để chữ viết không bị lật ngược đọc không được khi dùng lệnh MIRROR, biến hệ thống MIRRTEXT phải đặt giá trị bằng bao nhiêu?', opts: ['0', '1', '2', '100'], ans: 0, exp: 'MIRRTEXT = 0 giữ nguyên chiều đọc tự nhiên của chữ khi lấy đối xứng.' },
        { q: 'Nếu dùng lệnh SCALE với hệ số bằng 2 lên một hình vuông cạnh 50 mm, diện tích hình vuông mới sẽ tăng lên bao nhiêu lần?', opts: ['2 lần', '4 lần', '8 lần', 'Không đổi'], ans: 1, exp: 'Cạnh tăng 2 lần (thành 100 mm) nên diện tích tăng 2² = 4 lần (từ 2500 lên 10000 mm²).' },
        { q: 'Tùy chọn Copy (C) bên trong lệnh ROTATE có công dụng gì?', opts: ['Xóa đối tượng gốc', 'Giữ nguyên đối tượng gốc và tạo một bản sao đã được xoay', 'Phóng to đối tượng', 'Đưa đối tượng về gốc tọa độ'], ans: 1, exp: 'ROTATE → Copy tạo ra bản sao xoay mà không làm mất bản gốc.' },
        { q: 'Lệnh nào cho phép vừa di chuyển, vừa xoay và có thể phóng to/thu nhỏ khớp đối tượng theo 2 cặp điểm nguồn–đích?', opts: ['OFFSET', 'ALIGN (AL)', 'TRIM', 'FILLET'], ans: 1, exp: 'Lệnh ALIGN (AL) tích hợp Move + Rotate + Scale rất mạnh trong cả 2D và 3D.' },
        { q: 'Khi lấy đối xứng một chi tiết sang bên phải bằng MIRROR, ta cần xác định trục gương bằng bao nhiêu điểm?', opts: ['1 điểm', '2 điểm', '3 điểm', '4 điểm'], ans: 1, exp: 'Một đường thẳng trục đối xứng trong mặt phẳng được xác định bởi đúng 2 điểm.' }
      ],
      summary: 'ROTATE (RO), SCALE (SC) và MIRROR (MI) là nhóm lệnh biến hình chủ lực. Tùy chọn Reference (R) và Copy (C) giúp giải quyết nhanh mọi bài toán căn chỉnh góc, tỷ lệ và hình đối xứng.'
    },
    {
      id: 15, chapterId: 4, title: 'Bài 15. TRIM, EXTEND và OFFSET',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'cmd-trim-offset',
      objectives: [
        'Tạo nhanh các đường song song và đường đồng tâm bằng lệnh OFFSET (O) — công cụ số 1 để vẽ tường nhà và độ dày thành chi tiết.',
        'Cắt bỏ phần nét thừa chính xác tại giao điểm bằng lệnh TRIM (TR).',
        'Kéo dài đoạn thẳng/cung tròn chạm tới đường giới hạn bằng lệnh EXTEND (EX).'
      ],
      coreKnowledge: [
        '<strong>Lệnh song song <code>OFFSET</code> (O):</strong> Tạo ra đối tượng mới song song với đoạn thẳng/Polyline hoặc đồng tâm với đường tròn/cung tròn ở một khoảng cách <code>d</code> cho trước. Ví dụ: vẽ tim tường nhà rồi OFFSET sang mỗi bên 110 mm để tạo tường gạch dày 220 mm cực nhanh!',
        '<strong>Lệnh cắt xén <code>TRIM</code> (TR):</strong> Cắt bỏ phần thừa của đối tượng nằm vượt quá giao điểm với các đối tượng khác. Mẹo thao tác nhanh: Gõ <code>TR ↵ ↵</code> (Enter 2 lần ở các bản cổ điển, hoặc 1 lần ở AutoCAD 2021+) để coi <em>mọi đối tượng trên màn hình đều là dao cắt</em>, sau đó chỉ việc click vào các đoạn thừa muốn cắt!',
        '<strong>Lệnh kéo dài <code>EXTEND</code> (EX):</strong> Ngược lại với TRIM — kéo dài đoạn thẳng hoặc cung tròn cho tới khi chạm vào đường biên gần nhất.',
        '<strong>Mẹo chuyên gia:</strong> Khi đang ở trong lệnh <code>TRIM</code>, nhấn giữ phím <code>Shift</code> sẽ tạm thời biến thành <code>EXTEND</code> (và ngược lại, đang ở <code>EXTEND</code> giữ <code>Shift</code> sẽ biến thành <code>TRIM</code>)!'
      ],
      commands: [
        { cmd: 'OFFSET', alias: 'O', desc: 'Tạo đối tượng song song / đồng tâm cách một khoảng cho trước' },
        { cmd: 'TRIM', alias: 'TR', desc: 'Cắt bỏ phần đối tượng thừa tại vị trí giao cắt' },
        { cmd: 'EXTEND', alias: 'EX', desc: 'Kéo dài đối tượng tới chạm đường biên giới hạn' },
        { cmd: 'BREAK', alias: 'BR', desc: 'Ngắt đứt một đối tượng thành hai phần tại 1 hoặc 2 điểm chỉ định' }
      ],
      syntaxDetails: [
        { cmd: 'OFFSET (O) vẽ bề dày tường 200 mm', syntax: 'Command: O ↵ → Nhập khoảng cách: 200 ↵ → Click tường ngoài → Click vào phía bên trong → Esc', detail: 'Tùy chọn <code>T</code> (Through) cho phép OFFSET đi qua một điểm bất kỳ mà không cần nhập số khoảng cách.' },
        { cmd: 'TRIM (TR) dọn ngã tư giao tường', syntax: 'Command: TR ↵ → Click trực tiếp vào các đoạn giao cắt bên trong góc tường → Enter', detail: 'Giúp hai bức tường cắt nhau liên thông sạch sẽ đúng chuẩn bản vẽ mặt bằng kiến trúc.' },
        { cmd: 'EXTEND (EX) nối tường chưa chạm biên', syntax: 'Command: EX ↵ → Click vào đầu đoạn thẳng muốn kéo dài về phía đường biên → Enter', detail: 'Lưu ý: đường thẳng chỉ kéo dài được nếu phương kéo dài của nó có cắt đường biên giới hạn.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ hình chữ nhật 160×100 mm mô phỏng biên ngoài một căn phòng.',
        'Bước 2: Chọn công cụ <strong>OFFSET (O)</strong>, nhập khoảng cách <code>10</code> (mô phỏng bề dày tường), click vào hình chữ nhật rồi click vào phía trong để tạo nét tường trong.',
        'Bước 3: Vẽ 1 vách ngăn thẳng đứng ở giữa phòng và dùng <strong>OFFSET</strong> tạo bề dày tường ngăn.',
        'Bước 4: Dùng <strong>TRIM (TR)</strong> cắt sạch nét giao cắt tại chỗ vách ngăn nối vào tường bao.'
      ],
      interactiveHint: 'OFFSET, TRIM và EXTEND hoạt động trực tiếp trên AutoCAD Lab! Rất hữu ích cho Bài thực hành #3 (Vẽ mặt bằng nhà).',
      example: 'Bản vẽ mặt bằng căn hộ 80 $m^2$ có hàng chục giao điểm tường chữ T và chữ L. Nhờ bộ ba <code>OFFSET</code> (tạo dày tường 110/220 mm) + <code>TRIM</code> (cắt sạch giao điểm) + <code>EXTEND</code> (nối tường thiếu), kiến trúc sư hoàn thành toàn bộ hệ tường chỉ trong vài phút.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ đường tròn R50, dùng OFFSET với khoảng cách 10 mm tạo liên tiếp 3 vòng tròn đồng tâm vào bên trong.' },
        { level: 'Trung bình', task: 'Vẽ hai hình chữ nhật cắt chéo nhau thành hình chữ thập, sau đó dùng TRIM cắt sạch toàn bộ nét giao ở phần lõi trung tâm.' },
        { level: 'Nâng cao', task: 'Hoàn thành Bài thực hành #3 (Mặt bằng nhà có tường bao + vách ngăn) trên AutoCAD Lab bằng bộ lệnh REC + OFFSET + TRIM.' }
      ],
      quizzes: [
        { q: 'Phím tắt chuẩn của 3 lệnh TRIM, EXTEND và OFFSET lần lượt là gì?', opts: ['T, E, O', 'TR, EX, O', 'TM, ET, OF', 'TR, X, OS'], ans: 1, exp: 'TR = TRIM, EX = EXTEND, O = OFFSET.' },
        { q: 'Khi dùng lệnh OFFSET (O) với khoảng cách 10 mm ra phía ngoài cho một đường tròn bán kính R30, ta thu được đối tượng gì?', opts: ['Đường tròn đồng tâm bán kính R40', 'Đường tròn đồng tâm bán kính R20', 'Đường tròn dịch sang phải 10 mm', 'Hình elip'], ans: 0, exp: 'OFFSET đường tròn ra phía ngoài khoảng d sẽ tạo đường tròn đồng tâm bán kính R + d = 30 + 10 = 40 mm.' },
        { q: 'Trong khi đang thực hiện lệnh TRIM, giữ phím nào trên bàn phím sẽ tạm thời chuyển sang chức năng kéo dài EXTEND?', opts: ['Ctrl', 'Shift', 'Alt', 'Space'], ans: 1, exp: 'Giữ Shift giúp hoán đổi tức thời giữa TRIM và EXTEND mà không cần thoát lệnh.' },
        { q: 'Lệnh OFFSET (O) trên một hình chữ nhật khép kín (Polyline) sẽ tạo ra kết quả như thế nào?', opts: ['Chỉ dịch 1 cạnh duy nhất', 'Tạo đồng thời một hình chữ nhật đồng dạng song song cả 4 cạnh vào trong hoặc ra ngoài', 'Làm vỡ hình chữ nhật', 'Không thực hiện được'], ans: 1, exp: 'Do hình chữ nhật là 1 Polyline khép kín, OFFSET sẽ nhân song song toàn bộ cả 4 cạnh cùng lúc.' },
        { q: 'Điều kiện để lệnh TRIM cắt bỏ được một đoạn thừa của đối tượng là gì?', opts: ['Đối tượng đó phải có đường biên khác cắt ngang tạo giao điểm', 'Đối tượng đó phải là đường tròn', 'Đối tượng đó phải nằm ở Layer 0', 'Phải bật chế độ 3D'], ans: 0, exp: 'TRIM chỉ cắt đoạn thừa bị giới hạn bởi giao điểm cắt ngang với đối tượng khác (nếu không có giao điểm sẽ không cắt được, phải dùng ERASE).' },
        { q: 'Tùy chọn Through (T) trong lệnh OFFSET có ý nghĩa gì?', opts: ['Xóa đối tượng gốc sau khi Offset', 'Tạo đường song song đi qua một điểm chỉ định trên màn hình mà không cần nhập số khoảng cách', 'Tạo 10 đường song song cùng lúc', 'Chỉ Offset đường thẳng ngang'], ans: 1, exp: 'Through (T) cho phép đối tượng song song đi qua chính xác 1 điểm truy bắt OSNAP bất kỳ.' },
        { q: 'Để vẽ nhanh cặp đường tường bao song song cách nhau 220 mm từ đường trục tim tường, lệnh nào phù hợp nhất?', opts: ['SCALE', 'ROTATE', 'OFFSET với khoảng cách 110 mm về mỗi phía', 'CHAMFER'], ans: 2, exp: 'Từ tim tường, OFFSET 110 mm sang hai phía tạo ngay tường dày đúng 220 mm cân đối quanh trục.' },
        { q: 'Nếu muốn kéo dài một đoạn thẳng dừng lơ lửng cho chạm khít vào bức tường phía trước, ta dùng lệnh nào?', opts: ['TRIM', 'EXTEND (EX)', 'ERASE', 'MIRROR'], ans: 1, exp: 'EXTEND (EX) kéo dài đoạn thẳng/cung tròn chạm khít tới đối tượng biên.' },
        { q: 'Tùy chọn Multiple (M) bên trong lệnh OFFSET cho phép làm gì?', opts: ['Tạo nhiều đường song song liên tiếp bằng cách click nhiều lần mà không cần chọn lại đối tượng', 'Nhân đôi kích thước khoảng cách', 'Mở nhiều bản vẽ', 'Tạo mảng tròn'], ans: 0, exp: 'Tùy chọn Multiple cho phép click liên tục để tạo hàng loạt đường song song cách đều.' },
        { q: 'Lệnh BREAK (BR) khác lệnh TRIM (TR) ở điểm nào?', opts: ['BREAK ngắt đứt 1 đối tượng tại 2 điểm bất kỳ mà không cần có đường dao cắt giao ngang', 'BREAK chỉ dùng cho đường tròn', 'TRIM không cắt được đường thẳng', 'Hai lệnh hoàn toàn giống nhau'], ans: 0, exp: 'BREAK có thể tạo khoảng hở đứt đoạn ngay giữa một đường thẳng đơn lẻ không có đường nào cắt qua.' }
      ],
      summary: 'OFFSET (O), TRIM (TR) và EXTEND (EX) là "bộ ba quyền lực" khi dựng tường kiến trúc và biên dạng cơ khí. Nhớ mẹo nhấn giữ Shift để chuyển đổi tức thời giữa TRIM và EXTEND.'
    },
    {
      id: 16, chapterId: 4, title: 'Bài 16. FILLET, CHAMFER, STRETCH và ARRAY',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'cmd-fillet-array',
      objectives: [
        'Bo tròn góc nối bằng FILLET (F) và vát phẳng góc bằng CHAMFER (CHA) theo đúng tiêu chuẩn cơ khí.',
        'Kéo dãn hoặc co ngắn cục bộ một phần chi tiết/mặt bằng bằng STRETCH (S) mà không làm biến dạng phần còn lại.',
        'Nhân bản đối tượng theo mảng chữ nhật (Rectangular), mảng tròn (Polar) và mảng theo đường dẫn (Path) bằng ARRAY (AR).'
      ],
      coreKnowledge: [
        '<strong>Lệnh bo góc <code>FILLET</code> (F):</strong> Nối hai cạnh bằng một cung tròn bán kính <code>R</code>. <strong>Mẹo cực hay:</strong> Đặt <code>Radius = 0</code> (hoặc giữ phím <code>Shift</code> khi click 2 đoạn thẳng) để tự động nối khít góc vuông sắc nét thay cho cả TRIM lẫn EXTEND!',
        '<strong>Lệnh vát mép <code>CHAMFER</code> (CHA):</strong> Vát phẳng góc giao giữa hai cạnh theo 2 khoảng cách (<code>D</code> – Distance: vd vát 2×2 mm ở đầu trục để dễ lắp ráp và tránh sắc tay) hoặc theo khoảng cách + góc (<code>A</code> – Angle: vd 2×45°).',
        '<strong>Lệnh kéo dãn <code>STRETCH</code> (S):</strong> Kéo dài/thu ngắn một phần bản vẽ (ví dụ nới rộng phòng ngủ thêm 500 mm mà cửa sổ và đồ nội thất dịch theo nguyên vẹn). <em>Quy tắc bắt buộc:</em> Phải chọn đối tượng bằng <strong>khung Crossing (kéo từ phải sang trái, màu xanh lá)</strong> cắt qua các cạnh cần kéo dài và bao trọn các đỉnh cần di chuyển!',
        '<strong>Lệnh mảng <code>ARRAY</code> (AR) – 3 dạng:</strong><br/>• <em>Rectangular Array:</em> Nhân bản theo số hàng (Rows) và số cột (Columns) — dùng bố trí bàn học, lưới cột.<br/>• <em>Polar Array:</em> Nhân bản xoay tròn quanh 1 tâm — dùng vẽ 6 lỗ bu-lông mặt bích, răng bánh răng.<br/>• <em>Path Array:</em> Nhân bản rải đều dọc theo đường cong SPLINE/ARC — dùng vẽ hàng cây dọc đường cong.'
      ],
      commands: [
        { cmd: 'FILLET', alias: 'F', desc: 'Bo tròn góc nối với bán kính R (R = 0 để nối khít góc nhọn)' },
        { cmd: 'CHAMFER', alias: 'CHA', desc: 'Vát phẳng góc nối theo 2 khoảng cách hoặc khoảng cách + góc' },
        { cmd: 'STRETCH', alias: 'S', desc: 'Kéo dãn / thu ngắn cục bộ đối tượng (bắt buộc chọn bằng Crossing)' },
        { cmd: 'ARRAY', alias: 'AR', desc: 'Nhân bản hàng loạt theo mảng chữ nhật, mảng tròn hoặc đường dẫn' }
      ],
      syntaxDetails: [
        { cmd: 'FILLET (F) bo góc R10', syntax: 'Command: F ↵ → R ↵ → 10 ↵ → Click cạnh 1 → Click cạnh 2 (thêm M ↵ để bo liên tục nhiều góc)', detail: 'Trong cơ khí, bo góc lượn (Fillet) giúp giảm tập trung ứng suất, tránh nứt gãy chi tiết khi chịu tải.' },
        { cmd: 'CHAMFER (CHA) vát 5×5 mm', syntax: 'Command: CHA ↵ → D ↵ → Distance 1: 5 ↵ → Distance 2: 5 ↵ → Click cạnh 1 → Click cạnh 2', detail: 'Vát mép 45° (d1 = d2) giúp dễ lắp chốt, bu-lông vào lỗ và loại bỏ ba-via sắc bén.' },
        { cmd: 'Polar ARRAY vẽ 6 lỗ mặt bích', syntax: 'Command: AR ↵ → Chọn lỗ bu-lông 1 → Enter → PO (Polar) ↵ → Chọn tâm mặt bích → I (Items) ↵ → 6 ↵ → Enter', detail: 'Tự động chia đều góc 360°/6 = 60° cực kỳ chuẩn xác.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ tấm bản mã hình chữ nhật 140×90 mm bằng lệnh REC.',
        'Bước 2: Chọn lệnh <strong>FILLET (F)</strong>, đặt bán kính <code>R = 15</code>, click lần lượt các cặp cạnh để bo tròn 4 góc tấm.',
        'Bước 3: Thử lệnh <strong>CHAMFER (CHA)</strong> với khoảng cách <code>10</code> trên một hình chữ nhật khác để so sánh góc vát thẳng và góc bo tròn.',
        'Bước 4: Hoàn thiện Bài thực hành #2 (Chi tiết cơ khí bản mã) và bấm chấm điểm tự động.'
      ],
      interactiveHint: 'FILLET và CHAMFER đều hoạt động trực tiếp trên AutoCAD Lab! Hãy thử bo tròn 4 góc của tấm bản mã trong Bài thực hành #2.',
      example: 'Một mặt bích máy bơm có 8 lỗ bu-lông Ø14 phân bố đều trên vòng chia Ø160. Thay vì tính tọa độ lượng giác 8 lần, kỹ sư chỉ vẽ 1 lỗ tại điểm Quadrant 90° rồi dùng <code>ARRAY → Polar</code> với 8 phần tử (Items = 8) là xong ngay trong 3 giây!',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ hình chữ nhật 120×80 mm, dùng FILLET bo tròn 2 góc trên R15 và dùng CHAMFER vát 2 góc dưới 10×10 mm.' },
        { level: 'Trung bình', task: 'Vẽ một mặt bích tròn ngoài Ø140, lỗ trục Ø50 và 6 lỗ bu-lông Ø12 nằm trên vòng chia Ø100.' },
        { level: 'Nâng cao', task: 'Giải thích tại sao khi dùng STRETCH (S) nếu chọn bằng khung xanh dương (Window) thì lệnh lại hoạt động giống như MOVE chứ không kéo dãn được.' }
      ],
      quizzes: [
        { q: 'Phím tắt của 4 lệnh FILLET, CHAMFER, STRETCH, ARRAY lần lượt là gì?', opts: ['FI, CH, ST, A', 'F, CHA, S, AR', 'FL, CF, SR, AY', 'F, C, S, A'], ans: 1, exp: 'F = FILLET, CHA = CHAMFER, S = STRETCH, AR = ARRAY.' },
        { q: 'Khi đặt bán kính R = 0 trong lệnh FILLET rồi chọn 2 đoạn thẳng không song song, kết quả thu được là gì?', opts: ['Báo lỗi không làm được', 'Hai đoạn thẳng tự động kéo dài hoặc cắt gọn để gặp nhau thành góc nhọn sắc nét', 'Cả hai đoạn bị xóa', 'Tạo ra hình tròn'], ans: 1, exp: 'FILLET với R = 0 (hoặc giữ Shift khi chọn cạnh) nối khít góc giao sắc nét cực kỳ nhanh.' },
        { q: 'Để vát phẳng một góc 45° với chiều dài cạnh vát là 3 mm bằng lệnh CHAMFER, ta chọn tùy chọn nào?', opts: ['Radius (R) = 3', 'Distance (D) với d1 = 3 và d2 = 3', 'Polyline (P)', 'Trim (T)'], ans: 1, exp: 'Đặt hai khoảng cách bằng nhau d1 = d2 = 3 tạo góc vát chính xác 45°.' },
        { q: 'Khi sử dụng lệnh STRETCH (S) để kéo dài 1 đầu hình chữ nhật, ta BẮT BUỘC phải chọn đối tượng theo kiểu nào?', opts: ['Click chọn từng cạnh', 'Kéo khung Crossing (phải sang trái, màu xanh lá) cắt ngang cạnh cần kéo dài', 'Kéo khung Window (trái sang phải, màu xanh dương)', 'Nhấn Ctrl + A'], ans: 1, exp: 'STRETCH chỉ kéo dãn những đoạn thẳng bị khung Crossing cắt ngang và di chuyển các đỉnh nằm trọn trong khung.' },
        { q: 'Để rải đều 8 lỗ bu-lông xung quanh tâm của một mặt bích tròn, ta dùng dạng ARRAY nào?', opts: ['Rectangular Array', 'Polar Array (Mảng cực/tròn)', 'Path Array', 'Linear Array'], ans: 1, exp: 'Polar Array nhân bản các đối tượng phân bố đều theo vòng tròn quanh một điểm tâm.' },
        { q: 'Để bố trí hàng cây xanh cách đều nhau 5 m dọc theo một con đường cong vẽ bằng SPLINE, ta dùng dạng ARRAY nào?', opts: ['Rectangular Array', 'Polar Array', 'Path Array (Mảng theo đường dẫn)', 'Mirror Array'], ans: 2, exp: 'Path Array rải các bản sao dọc theo một đường dẫn bất kỳ (LINE, ARC, PLINE, SPLINE).' },
        { q: 'Tùy chọn Multiple (M) bên trong lệnh FILLET có ích lợi gì?', opts: ['Cho phép bo liên tiếp nhiều góc mà không phải gọi lại lệnh FILLET sau mỗi góc', 'Bo đồng thời góc trong và ngoài', 'Nhân đôi bán kính bo', 'Tạo mảng bo góc'], ans: 0, exp: 'M (Multiple) giữ lệnh FILLET tiếp tục chạy để bạn bo lần lượt nhiều góc liên tiếp.' },
        { q: 'Trong lệnh Rectangular Array, hai thông số Rows và Columns biểu thị điều gì?', opts: ['Số hàng ngang và số cột dọc', 'Bán kính và góc xoay', 'Chiều dày và chiều cao', 'Màu sắc và kiểu nét'], ans: 0, exp: 'Rows là số hàng ngang, Columns là số cột dọc của mảng chữ nhật.' },
        { q: 'Khi bo góc bằng FILLET với bán kính R quá lớn (lớn hơn chiều dài 1 trong 2 đoạn thẳng), điều gì sẽ xảy ra?', opts: ['AutoCAD tự kéo dài đoạn thẳng gấp 10 lần', 'AutoCAD báo bán kính quá lớn không thể tạo cung bo hợp lệ', 'Đoạn thẳng biến thành hình vuông', 'File bị hỏng'], ans: 1, exp: 'Bán kính bo R không được vượt quá khả năng tiếp xúc hình học của 2 cạnh.' },
        { q: 'Mục đích kỹ thuật của việc bo góc lượn (Fillet) ở các góc trong của chi tiết máy là gì?', opts: ['Chỉ để trang trí cho đẹp', 'Giảm ứng suất tập trung, tăng độ bền mỏi và thuận tiện cho công nghệ đúc/gia công', 'Làm nặng chi tiết hơn', 'Tăng ma sát'], ans: 1, exp: 'Góc nhọn sắc dễ gây tập trung ứng suất dẫn đến nứt gãy; bo cung lượn Fillet giúp phân bố lực đều và dễ đúc/phay CNC.' }
      ],
      summary: 'FILLET (F) bo góc mượt (hoặc R=0 nối góc nhanh), CHAMFER (CHA) vát mép chuẩn cơ khí, STRETCH (S) co dãn linh hoạt bằng khung Crossing và ARRAY (AR) nhân bản nhanh theo lưới, vòng tròn hay đường cong.'
    },

    // ==================== CHƯƠNG 5 ====================
    {
      id: 17, chapterId: 5, title: 'Bài 17. Tạo và quản lý Layer',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'mgmt-layer',
      objectives: [
        'Hiểu khái niệm Layer (Lớp quản lý đối tượng) — công cụ cốt lõi phân biệt bản vẽ chuyên nghiệp với bản vẽ nghiệp dư.',
        'Thành thạo tạo mới, đổi tên, đặt Layer hiện hành (Set Current) và quản lý các trạng thái: On/Off, Freeze/Thaw, Lock/Unlock, Plot/No Plot.',
        'Phân chia hệ thống Layer khoa học cho bản vẽ Cơ khí và bản vẽ Kiến trúc.'
      ],
      coreKnowledge: [
        '<strong>Layer (Lớp bản vẽ) là gì?</strong> Hãy tưởng tượng mỗi Layer giống như một <em>tờ giấy bóng kính trong suốt</em> xếp chồng lên nhau: tờ 1 vẽ tường, tờ 2 vẽ nội thất, tờ 3 vẽ kích thước, tờ 4 vẽ đường điện. Bạn có thể ẩn riêng tờ nội thất để gửi bản vẽ xây thô cho thợ hồ mà không phải xóa bất kỳ nét nào!',
        '<strong>5 trạng thái điều khiển Layer quan trọng:</strong><br/>1) <em>On/Off (Bóng đèn):</em> Tắt/bật hiển thị nhanh.<br/>2) <em>Freeze/Thaw (Mặt trời/Bông tuyết):</em> Đóng băng — vừa ẩn đối tượng vừa giải phóng bộ nhớ tính toán (Zoom Extents bỏ qua Layer bị Freeze).<br/>3) <em>Lock/Unlock (Ổ khóa):</em> Khóa bảo vệ — vẫn nhìn thấy mờ để truy bắt điểm nhưng <strong>không thể vô tình xóa hay sửa</strong>.<br/>4) <em>Plot/No Plot (Máy in):</em> Chọn Layer chỉ hiển thị trên màn hình (như khung Viewport, nét gióng phụ) mà không in ra giấy.<br/>5) <em>Layer 0 & Defpoints:</em> Layer <code>0</code> là lớp mặc định hệ thống (không xóa được, chuyên dùng tạo Block); Layer <code>Defpoints</code> tự sinh khi ghi kích thước và mặc định không in ra giấy.',
        '<strong>Quy tắc đặt tên Layer chuẩn:</strong> Không dấu, dễ lọc theo tiền tố, ví dụ: <code>01_Net_Dam</code>, <code>02_Net_Manh</code>, <code>03_Net_Khuat</code>, <code>04_Net_Tam</code>, <code>05_Kich_Thuoc</code>, <code>06_Mat_Cat</code>.'
      ],
      commands: [
        { cmd: 'LAYER', alias: 'LA', desc: 'Mở bảng quản lý Layer Properties Manager' },
        { cmd: 'LAYISO', alias: 'LAYISO', desc: 'Cô lập – chỉ hiển thị duy nhất Layer của đối tượng được chọn' },
        { cmd: 'LAYUNISO', alias: 'LAYUNISO', desc: 'Bỏ cô lập – hiển thị lại toàn bộ các Layer trước đó' },
        { cmd: 'LAYOFF', alias: 'LAYOFF', desc: 'Tắt nhanh Layer bằng cách click trực tiếp vào đối tượng' },
        { cmd: 'LAYON', alias: 'LAYON', desc: 'Bật hiển thị lại tất cả các Layer đang tắt' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo hệ Layer Cơ khí chuẩn bằng LA', syntax: 'Command: LA ↵ → Alt+N (New Layer) → Đặt tên, chọn Color, Linetype, Lineweight → Nhấp đúp để Set Current', detail: 'Luôn để màu sắc, kiểu nét, độ dày của đối tượng ở chế độ <strong>ByLayer</strong> để kiểm soát đồng bộ 100% từ bảng Layer!' },
        { cmd: 'Cô lập Layer chỉnh sửa nhanh (LAYISO)', syntax: 'Command: LAYISO ↵ → Click vào đường kích thước → Enter → Sửa sạch kích thước không sợ đụng tường → LAYUNISO ↵', detail: 'Tiết kiệm rất nhiều thời gian trên các bản vẽ lớn có hàng chục Layer chồng chéo.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, quan sát bảng <strong>Quản lý Layer</strong> bên cột phải.',
        'Bước 2: Chọn Layer <code>Net_Dam</code> vẽ khung bao hình chữ nhật, sau đó chuyển sang Layer <code>Net_Tam</code> (đỏ, chấm gạch) vẽ 2 đường trục đối xứng, và Layer <code>Kich_Thuoc</code> (xanh lá) ghi kích thước.',
        'Bước 3: Thử nhấn biểu tượng <strong>Con mắt (Ẩn/Hiện)</strong> ở Layer <code>Kich_Thuoc</code> và biểu tượng <strong>Ổ khóa (Lock)</strong> ở Layer <code>Net_Dam</code> để quan sát tác dụng thực tế.'
      ],
      interactiveHint: 'AutoCAD Lab tích hợp sẵn 8 Layer kỹ thuật chuẩn (Net_Dam, Net_Manh, Net_Khuat, Net_Tam, Kich_Thuoc, Mat_Cat, Noi_That, Dien_Nuoc) và cho phép tạo thêm Layer tùy ý!',
      example: 'Trên một bản vẽ mặt bằng nhà đầy đủ tường, cửa, nội thất, kích thước và đường điện, khi cần xuất bản vẽ cho đội thi công điện, kỹ sư chỉ cần khóa Layer tường (Lock), ẩn Layer nội thất (Off) là có ngay bản vẽ thi công điện sạch đẹp không cần vẽ lại.',
      exercises: [
        { level: 'Cơ bản', task: 'Trên AutoCAD Lab, vẽ 3 đối tượng trên 3 Layer khác nhau (Net_Dam, Net_Khuat, Net_Tam), sau đó thực hành ẩn từng Layer và khóa Layer Net_Dam.' },
        { level: 'Trung bình', task: 'Tạo thêm 1 Layer mới tên "Tuong_Xay" màu cam, nét liền, dày 0.5 mm trong AutoCAD Lab và vẽ mặt bằng phòng hình chữ nhật trên Layer đó.' },
        { level: 'Nâng cao', task: 'So sánh chi tiết sự khác biệt giữa 3 trạng thái: Off (Tắt), Freeze (Đóng băng) và Lock (Khóa) của một Layer.' }
      ],
      quizzes: [
        { q: 'Phím tắt chuẩn để mở hộp thoại quản lý Layer Properties Manager là gì?', opts: ['L', 'LA', 'LY', 'LP'], ans: 1, exp: 'LA là phím tắt của lệnh LAYER.' },
        { q: 'Trạng thái nào của Layer cho phép ta VẪN NHÌN THẤY đối tượng để truy bắt điểm nhưng KHÔNG THỂ vô tình xóa hoặc chỉnh sửa?', opts: ['Off (Tắt)', 'Freeze (Đóng băng)', 'Lock (Khóa)', 'No Plot (Không in)'], ans: 2, exp: 'Lock (Khóa) bảo vệ đối tượng khỏi bị chỉnh sửa/xóa trong khi vẫn hiển thị để tham chiếu.' },
        { q: 'Layer nào tồn tại mặc định trong mọi bản vẽ AutoCAD và KHÔNG THỂ xóa bỏ hay đổi tên?', opts: ['Layer 1', 'Layer 0', 'Layer Wall', 'Layer Main'], ans: 1, exp: 'Layer 0 là lớp hệ thống mặc định không bao giờ xóa hoặc đổi tên được.' },
        { q: 'Tác dụng của biểu tượng "Không in" (No Plot – hình máy in gạch chéo đỏ) trên một Layer là gì?', opts: ['Ẩn đối tượng trên màn hình', 'Đối tượng vẫn hiển thị trên màn hình làm việc nhưng sẽ không xuất hiện khi in giấy/PDF', 'Xóa đối tượng khi lưu file', 'Khóa không cho chọn'], ans: 1, exp: 'No Plot rất hữu ích cho khung Viewport, ghi chú nội bộ hay đường gióng chỉ cần xem trên máy.' },
        { q: 'Lệnh LAYISO có chức năng gì?', opts: ['Xóa toàn bộ Layer', 'Cô lập – chỉ giữ lại Layer của đối tượng được chọn và ẩn/khóa tạm thời các Layer khác', 'Sắp xếp Layer theo bảng chữ cái', 'Đổi tất cả đối tượng về Layer 0'], ans: 1, exp: 'LAYISO (Layer Isolate) cô lập nhanh Layer đang cần thao tác.' },
        { q: 'Để khôi phục hiển thị các Layer sau khi vừa dùng lệnh LAYISO, ta gõ lệnh nào?', opts: ['LAYOFF', 'LAYUNISO', 'UNDO', 'LAYDEL'], ans: 1, exp: 'LAYUNISO (Layer Unisolate) trả lại đúng trạng thái trước khi cô lập.' },
        { q: 'Layer tự động sinh ra tên "Defpoints" có đặc tính mặc định gì đặc biệt?', opts: ['Luôn in nét đậm nhất', 'Mặc định không in ra giấy (No Plot)', 'Tự động xóa sau 5 phút', 'Chỉ chứa văn bản'], ans: 1, exp: 'Defpoints chứa điểm định nghĩa của kích thước và luôn có thuộc tính không in ra giấy.' },
        { q: 'Sự khác biệt chính giữa tắt Layer (Off) và đóng băng Layer (Freeze) là gì?', opts: ['Không có gì khác nhau', 'Freeze vừa ẩn đối tượng vừa bỏ qua trong quá trình tính toán tái tạo hiển thị và Zoom Extents', 'Off làm xóa đối tượng còn Freeze thì không', 'Freeze chỉ dùng cho nét đứt'], ans: 1, exp: 'Freeze giúp tăng tốc đáng kể trên bản vẽ cực lớn và Zoom Extents sẽ bỏ qua các đối tượng bị Freeze.' },
        { q: 'Tại sao ta nên để thuộc tính Color, Linetype, Lineweight của mọi đối tượng là "ByLayer"?', opts: ['Để khi cần đổi màu hay độ dày của cả nhóm đối tượng, chỉ cần sửa 1 lần duy nhất tại bảng Layer', 'Vì AutoCAD không cho đổi màu riêng', 'Để giảm dung lượng ổ cứng', 'Vì bắt buộc mới lưu được file'], ans: 0, exp: 'ByLayer giúp quản lý tập trung toàn bộ bản vẽ, sửa 1 chỗ cập nhật đồng bộ hàng nghìn đối tượng.' },
        { q: 'Khi vẽ đối tượng mới, đối tượng đó sẽ tự động thuộc về Layer nào?', opts: ['Luôn thuộc Layer 0', 'Thuộc Layer đang được chọn làm hiện hành (Current Layer)', 'Thuộc Layer tạo đầu tiên', 'Tự chia ngẫu nhiên'], ans: 1, exp: 'Mọi đối tượng mới tạo ra luôn nằm trên Layer hiện hành (Current Layer).' }
      ],
      summary: 'Quản lý Layer (LA) theo nguyên tắc ByLayer và sử dụng linh hoạt On/Off, Freeze, Lock, No Plot, LAYISO là chìa khóa tạo nên bản vẽ kỹ thuật sạch, dễ sửa và chuyên nghiệp.'
    },
    {
      id: 18, chapterId: 5, title: 'Bài 18. Màu sắc, kiểu nét và độ dày nét vẽ',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'mgmt-linetypes',
      objectives: [
        'Nắm vững tiêu chuẩn TCVN 8-24:2002 / ISO 128 về các loại nét vẽ kỹ thuật: nét liền đậm, nét liền mảnh, nét đứt, nét chấm gạch mảnh.',
        'Biết cách nạp (Load) kiểu nét (HIDDEN, CENTER, DASHED) và điều chỉnh tỷ lệ nét đứt bằng LTSCALE (LTS).',
        'Thiết lập độ dày nét (Lineweight) hợp lý và bật hiển thị độ dày nét (LWT) trên màn hình.'
      ],
      coreKnowledge: [
        '<strong>Tiêu chuẩn các loại nét vẽ kỹ thuật (TCVN / ISO 128):</strong><br/>• <strong>Nét liền đậm (Continuous, 0.35 – 0.50 mm):</strong> Đường bao thấy, cạnh thấy của chi tiết/tường cắt.<br/>• <strong>Nét liền mảnh (Continuous, 0.13 – 0.18 mm):</strong> Đường kích thước, đường gióng, nét gạch mặt cắt (HATCH), đường bao thấy xa.<br/>• <strong>Nét đứt mảnh (HIDDEN / DASHED, 0.18 – 0.25 mm):</strong> Đường bao khuất, cạnh khuất bên trong vật thể.<br/>• <strong>Nét gạch chấm mảnh (CENTER / DASHDOT, 0.13 – 0.18 mm):</strong> Đường tâm đường tròn, trục đối xứng.<br/>• <strong>Nét cắt (PHANTOM / đậm ở 2 đầu):</strong> Vị trí mặt phẳng cắt.',
        '<strong>Tại sao gán kiểu nét đứt (HIDDEN) nhưng nhìn trên màn hình vẫn thấy nét liền?</strong> Đây là lỗi kinh điển do <strong>tỷ lệ kiểu nét (LTSCALE)</strong> quá lớn hoặc quá nhỏ so với kích thước hình vẽ! Hãy dùng lệnh <code>LTS</code> để tăng/giảm tỷ lệ nét đứt (ví dụ bản vẽ kiến trúc tỷ lệ 1:100 thường đặt <code>LTS = 10</code> đến <code>50</code>, còn chi tiết cơ khí 1:1 đặt <code>LTS = 0.5</code> đến <code>1</code>).',
        '<strong>Hiển thị độ dày nét (LWT):</strong> Mặc định AutoCAD hiển thị mọi nét mỏng đều 1 pixel cho dễ bắt điểm; bật công tắc <strong>LWT (Lineweight Display)</strong> trên thanh trạng thái để quan sát ngay nét đậm/mảnh giống như khi in ra giấy.'
      ],
      commands: [
        { cmd: 'LINETYPE', alias: 'LT', desc: 'Mở bảng quản lý và nạp (Load) thêm kiểu nét đứt, chấm gạch từ tệp acadiso.lin' },
        { cmd: 'LTSCALE', alias: 'LTS', desc: 'Điều chỉnh tỷ lệ phóng to/thu nhỏ khoảng cách nét đứt trên toàn bản vẽ' },
        { cmd: 'LWEIGHT', alias: 'LW', desc: 'Thiết lập độ dày nét vẽ và bật/tắt chế độ hiển thị độ dày nét' },
        { cmd: 'COLOR', alias: 'COL', desc: 'Xem/chọn bảng màu chuẩn 255 màu ACI (AutoCAD Color Index)' }
      ],
      syntaxDetails: [
        { cmd: 'Nạp kiểu nét đứt và nét tâm', syntax: 'Command: LT ↵ → Load... → Chọn CENTER2, HIDDEN2, DASHED2 → OK', detail: 'Tệp định nghĩa kiểu nét chuẩn hệ mét là <code>acadiso.lin</code> (không dùng <code>acad.lin</code> hệ inch sẽ bị chênh 25.4 lần!).' },
        { cmd: 'Chỉnh tỷ lệ nét đứt bằng LTSCALE', syntax: 'Command: LTS ↵ → Nhập hệ số mới (vd: 0.5 hoặc 10) ↵ → RE ↵', detail: 'Thay đổi tức thời độ thưa/dày của mọi đường nét đứt và nét chấm gạch trong bản vẽ.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ 4 đoạn thẳng song song dài 120 mm.',
        'Bước 2: Gán lần lượt 4 đoạn thẳng vào 4 Layer: <code>Net_Dam</code> (liền đậm), <code>Net_Manh</code> (liền mảnh), <code>Net_Khuat</code> (nét đứt vàng), <code>Net_Tam</code> (nét chấm gạch đỏ).',
        'Bước 3: Quan sát sự phân cấp rõ ràng giữa nét chính, nét khuất và đường trục tâm ngay trên vùng vẽ.'
      ],
      interactiveHint: 'AutoCAD Lab hỗ trợ hiển thị thực tế cả kiểu nét liền, nét đứt (dashed), nét chấm gạch (center) và độ dày nét (lineweight) theo từng Layer!',
      example: 'Trên một bản vẽ chi tiết trục thép, đường bao trục dùng nét liền đậm 0.50 mm, lỗ khoan sâu bên trong dùng nét đứt 0.25 mm, đường trục trung tâm dùng nét chấm gạch 0.18 mm, đường kích thước dùng nét mảnh 0.15 mm — nhìn vào bản vẽ lập tức phân biệt rõ ràng hình dáng vật thể.',
      exercises: [
        { level: 'Cơ bản', task: 'Trên AutoCAD Lab, vẽ 1 hình chiếu của ống trụ rỗng: đường bao ngoài bằng Net_Dam, 2 đường lỗ trong bằng Net_Khuat, đường trục giữa bằng Net_Tam.' },
        { level: 'Trung bình', task: 'Giải thích vì sao tỷ số giữa độ dày nét liền đậm và nét liền mảnh theo TCVN thường chọn bằng 2 : 1 (ví dụ 0.5 mm và 0.25 mm, hoặc 0.35 mm và 0.18 mm).' },
        { level: 'Nâng cao', task: 'Nêu quy trình khắc phục khi một đường nét đứt HIDDEN trên bản vẽ tỷ lệ 1:50 bị hiển thị trông giống như nét liền.' }
      ],
      quizzes: [
        { q: 'Theo tiêu chuẩn bản vẽ kỹ thuật TCVN / ISO 128, đường bao khuất và cạnh khuất bên trong vật thể được vẽ bằng loại nét nào?', opts: ['Nét liền đậm', 'Nét đứt (Hidden / Dashed)', 'Nét chấm gạch mảnh', 'Nét lượn sóng'], ans: 1, exp: 'Cạnh khuất, đường bao khuất luôn được biểu diễn bằng nét đứt.' },
        { q: 'Đường tâm đường tròn và trục đối xứng được biểu diễn bằng loại nét nào?', opts: ['Nét liền đậm', 'Nét đứt đều', 'Nét gạch chấm mảnh (Center)', 'Nét đôi'], ans: 2, exp: 'Đường tâm và trục đối xứng dùng nét gạch chấm mảnh (CENTER).' },
        { q: 'Lệnh nào dùng để điều chỉnh tỷ lệ độ dài vạch và khoảng trống của nét đứt trên toàn bản vẽ?', opts: ['SCALE (SC)', 'LTSCALE (LTS)', 'DIMSCALE', 'ZOOM'], ans: 1, exp: 'LTSCALE (LTS) điều chỉnh tỷ lệ kiểu nét (Linetype Scale) trên toàn bản vẽ.' },
        { q: 'Khi đã gán kiểu nét HIDDEN nhưng trên màn hình vẫn nhìn thấy như nét liền, nguyên nhân phổ biến nhất là gì?', opts: ['Màn hình bị hỏng', 'Giá trị LTSCALE quá lớn hoặc quá nhỏ so với kích thước đối tượng', 'Chưa bật OSNAP', 'Màu nét bị sai'], ans: 1, exp: 'Nếu LTSCALE quá lớn (vạch dài hơn cả đoạn thẳng) hoặc quá nhỏ (vạch sát nhau thành nét liền), mắt sẽ thấy như nét liền.' },
        { q: 'Tệp định nghĩa kiểu nét chuẩn dành cho bản vẽ hệ mét (mm) là tệp nào?', opts: ['acad.lin', 'acadiso.lin', 'fonts.shx', 'plot.ctb'], ans: 1, exp: 'acadiso.lin được định nghĩa theo milimét chuẩn ISO, còn acad.lin theo hệ Inch.' },
        { q: 'Nút công tắc LWT trên thanh trạng thái dùng để làm gì?', opts: ['Khóa Layer', 'Bật/tắt hiển thị độ dày nét vẽ (Lineweight) trực tiếp trên màn hình', 'Bật lưới tọa độ', 'Chuyển sang 3D'], ans: 1, exp: 'LWT (Lineweight) cho phép xem trước độ đậm/mảnh tương đối của các nét vẽ ngay trên màn hình.' },
        { q: 'Trong bản vẽ kỹ thuật, tỷ lệ độ dày giữa nét liền đậm và nét liền mảnh theo tiêu chuẩn ISO thường là bao nhiêu?', opts: ['1 : 1', '2 : 1 (nét đậm gấp đôi nét mảnh)', '10 : 1', '1 : 5'], ans: 1, exp: 'Theo TCVN/ISO 128, nét đậm có bề rộng gấp đôi nét mảnh (vd: 0.5 mm vs 0.25 mm, 0.35 mm vs 0.18 mm) để tạo độ tương phản rõ ràng khi in.' },
        { q: 'Đường kích thước, đường gióng và nét gạch mặt cắt (Hatch) dùng loại nét nào?', opts: ['Nét liền đậm (0.5 mm)', 'Nét liền mảnh (0.13 – 0.18 mm)', 'Nét đứt đậm', 'Nét chấm gạch đậm'], ans: 1, exp: 'Kích thước, đường gióng và gạch mặt cắt đều dùng nét liền mảnh để không lấn át đường bao chính của vật thể.' },
        { q: 'Phím tắt của lệnh mở hộp thoại Linetype Manager để nạp kiểu nét mới là gì?', opts: ['L', 'LT', 'LA', 'LW'], ans: 1, exp: 'LT là phím tắt lệnh LINETYPE.' },
        { q: 'Khi in bản vẽ theo bảng nét CTB (Color-Dependent Plot Style), yếu tố nào quyết định độ dày nét in ra giấy?', opts: ['Tên người vẽ', 'Màu sắc (Index Color 1–255) của đối tượng/Layer', 'Ngày tạo tệp', 'Độ phân giải màn hình'], ans: 1, exp: 'Với CTB, mỗi mã màu (đỏ, vàng, xanh, trắng...) được gán sẵn một độ dày nét in và màu mực (thường in ra đen trắng kỹ thuật).' }
      ],
      summary: 'Phân cấp rõ 4 loại nét (liền đậm, liền mảnh, nét đứt, nét chấm gạch), nạp kiểu nét từ acadiso.lin, tinh chỉnh LTSCALE (LTS) và bật LWT giúp bản vẽ đạt chuẩn in ấn TCVN/ISO.'
    },
    {
      id: 19, chapterId: 5, title: 'Bài 19. Thuộc tính đối tượng và MATCHPROP',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'mgmt-properties',
      objectives: [
        'Sử dụng bảng Properties (Ctrl+1 / PR) để xem và chỉnh sửa trực tiếp mọi thuộc tính hình học (tọa độ, bán kính, chiều dài, góc) và thuộc tính chung (Layer, màu, kiểu nét, Linetype scale) của đối tượng.',
        'Thành thạo lệnh MATCHPROP (MA) để sao chép nhanh thuộc tính từ một đối tượng chuẩn sang hàng loạt đối tượng khác.',
        'Sử dụng lệnh Quick Select (QSELECT) để lọc chọn nhanh hàng loạt đối tượng cùng đặc điểm.'
      ],
      coreKnowledge: [
        '<strong>Bảng <code>PROPERTIES</code> (Ctrl+1 hoặc PR):</strong> Là "bảng điều khiển vạn năng" của mọi đối tượng trong AutoCAD. Chọn 1 đường tròn → mở Ctrl+1 → bạn có thể gõ thẳng bán kính mới, đổi tâm X/Y, đổi Layer hoặc kiểm tra diện tích tức thì!',
        '<strong>Lệnh sao chép thuộc tính <code>MATCHPROP</code> (MA – "Chổi quét định dạng"):</strong> Giống hệt nút Format Painter trong Word/Excel. Chỉ cần quét 1 nét tường chuẩn rồi click vào các nét chưa đúng Layer/màu/kiểu nét, chúng lập tức chuyển sang giống hệt đối tượng chuẩn! Có thể gõ <code>S ↵</code> (Settings) để tùy chọn chỉ copy Layer, chỉ copy Color hay cả Text/Dim Style.',
        '<strong>Lệnh lọc chọn nhanh <code>QSELECT</code>:</strong> Trên bản vẽ có 500 đường tròn đủ kích cỡ, bạn muốn chọn đúng tất cả đường tròn có bán kính R = 5 mm để đổi sang R = 6 mm? Dùng <code>QSELECT</code> lọc Object type = Circle, Property = Radius, Operator = Equals, Value = 5 → tất cả được chọn trong 1 giây!'
      ],
      commands: [
        { cmd: 'PROPERTIES', alias: 'PR / Ctrl+1', desc: 'Mở/đóng bảng thuộc tính chi tiết của đối tượng đang chọn' },
        { cmd: 'MATCHPROP', alias: 'MA', desc: 'Sao chép nhanh thuộc tính (Layer, màu, nét, style) từ đối tượng nguồn sang đối tượng đích' },
        { cmd: 'QSELECT', alias: 'QSELECT', desc: 'Lọc chọn nhanh các đối tượng thỏa mãn điều kiện thuộc tính' },
        { cmd: 'PURGE', alias: 'PU', desc: 'Dọn dẹp các Layer, Block, Style không sử dụng để giảm dung lượng tệp' },
        { cmd: 'OVERKILL', alias: 'OVERKILL', desc: 'Xóa các nét vẽ bị chồng đè trùng lặp lên nhau' }
      ],
      syntaxDetails: [
        { cmd: 'MATCHPROP (MA)', syntax: 'Command: MA ↵ → Chọn 1 đối tượng NGUỒN (chuẩn) → Click hoặc quét chọn các đối tượng ĐÍCH → Enter', detail: 'Áp dụng được cho cả LINE, CIRCLE, TEXT, DIMENSION và HATCH!' },
        { cmd: 'Chỉnh nhanh bán kính hàng loạt bằng Properties', syntax: 'Chọn 4 đường tròn lỗ bu-lông → Nhấn Ctrl+1 → Mục Radius gõ 6 ↵', detail: 'Cả 4 đường tròn lập tức đổi đồng loạt thành R6 mà giữ nguyên đúng vị trí tâm!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ 1 đường tròn trên Layer <code>Net_Dam</code> và 3 đoạn thẳng trên Layer <code>0</code>.',
        'Bước 2: Chọn 1 đối tượng trên Canvas và quan sát bảng <strong>Thuộc tính đối tượng</strong> hiển thị tọa độ, kích thước, Layer ngay cột bên phải.',
        'Bước 3: Đổi Layer hoặc màu sắc trực tiếp trong bảng thuộc tính để cập nhật đối tượng tức thời.'
      ],
      interactiveHint: 'Bảng Thuộc tính (Inspector) bên phải AutoCAD Lab cho phép xem và đổi Layer, kiểu nét của đối tượng đang chọn chỉ bằng 1 cú click!',
      example: 'Sau khi vẽ xong 30 đường kích thước nhưng quên đổi Layer (tất cả đang nằm trên Layer 0), thay vì sửa từng cái, bạn chỉ cần đổi 1 đường về Layer <code>Kich_Thuoc</code> rồi dùng <code>MA</code> (MATCHPROP) quét qua 29 đường còn lại trong 2 giây.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ 4 đường tròn R10, dùng bảng thuộc tính đổi Layer của 2 đường tròn sang Net_Khuat và 2 đường tròn sang Net_Dam.' },
        { level: 'Trung bình', task: 'Nêu 2 bước sử dụng lệnh QSELECT để chọn toàn bộ văn bản TEXT có chiều cao nhỏ hơn 2.5 mm trên một bản vẽ lớn.' },
        { level: 'Nâng cao', task: 'Giải thích công dụng của cặp lệnh dọn dẹp bản vẽ PURGE (PU) và OVERKILL trước khi gửi tệp DXF cho xưởng cắt Laser CNC.' }
      ],
      quizzes: [
        { q: 'Tổ hợp phím tắt nào dùng để bật/tắt bảng thuộc tính PROPERTIES trong AutoCAD?', opts: ['Ctrl + 1', 'Ctrl + 2', 'Ctrl + 8', 'Ctrl + 9'], ans: 0, exp: 'Ctrl + 1 (hoặc lệnh PR/MO) bật/tắt bảng Properties.' },
        { q: 'Phím tắt của lệnh sao chép thuộc tính MATCHPROP là gì?', opts: ['MP', 'MA', 'MC', 'MT'], ans: 1, exp: 'MA là phím tắt chuẩn của MATCHPROP.' },
        { q: 'Thứ tự chọn đối tượng trong lệnh MATCHPROP (MA) là như thế nào?', opts: ['Chọn đối tượng đích trước, nguồn sau', 'Chọn 1 đối tượng NGUỒN (mẫu chuẩn) trước, sau đó chọn các đối tượng ĐÍCH cần áp dụng', 'Chọn tất cả cùng lúc', 'Chỉ chọn được 1 đối tượng đích'], ans: 1, exp: 'Luôn chọn 1 đối tượng nguồn chuẩn trước, sau đó quét/click thoải mái bao nhiêu đối tượng đích tùy ý.' },
        { q: 'Lệnh QSELECT giúp giải quyết bài toán nào nhanh nhất?', opts: ['Lưu nhanh bản vẽ', 'Chọn lọc tự động tất cả đối tượng cùng loại hoặc cùng thông số (vd: tất cả đường tròn R=10)', 'Vẽ nhanh hình chữ nhật', 'Tắt toàn bộ Layer'], ans: 1, exp: 'QSELECT (Quick Select) lọc chọn thông minh theo loại đối tượng, Layer, màu, bán kính, chiều dài...' },
        { q: 'Lệnh OVERKILL có tác dụng cực kỳ quan trọng gì trước khi xuất file cắt CNC Laser?', opts: ['Tô màu nền bản vẽ', 'Xóa bỏ các nét vẽ bị trùng lặp chồng đè lên nhau (tránh đầu cắt laser cắt 2 lần làm cháy vật liệu)', 'Phóng to bản vẽ 2 lần', 'Đổi tên tệp'], ans: 1, exp: 'OVERKILL loại bỏ các đoạn thẳng/cung trùng đè nhau, giúp file gọn sạch và bảo vệ phôi cắt CNC.' },
        { q: 'Lệnh PURGE (PU) dùng để làm gì?', opts: ['Xóa toàn bộ hình vẽ đang có', 'Dọn dẹp các Layer, Block, Text Style, Dim Style không còn dùng trong bản vẽ để làm nhẹ tệp', 'Cắt gọn nét thừa', 'Khóa bản vẽ'], ans: 1, exp: 'PURGE chỉ xóa các định nghĩa rỗng/không sử dụng, giúp giảm dung lượng và làm sạch cấu trúc tệp.' },
        { q: 'Khi chọn đồng thời 5 đường tròn khác tâm và mở bảng Properties (Ctrl+1) sửa ô Radius = 12, điều gì xảy ra?', opts: ['Chỉ 1 đường tròn đổi bán kính', 'Cả 5 đường tròn đều đổi thành R12 và giữ nguyên vị trí tâm riêng của từng hình', 'Cả 5 đường tròn dồn về 1 tâm chung', 'Không sửa được'], ans: 1, exp: 'Sửa Radius trong Properties thay đổi đồng loạt bán kính của tất cả đường tròn đang chọn mà không dịch chuyển tâm của chúng.' },
        { q: 'Nếu muốn dùng MATCHPROP nhưng chỉ sao chép Layer và KHÔNG muốn sao chép kiểu kích thước, ta chọn tùy chọn nào sau khi pick đối tượng nguồn?', opts: ['Settings (S)', 'Undo (U)', 'All (A)', 'Layer (L)'], ans: 0, exp: 'Gõ S (Settings) mở hộp thoại Property Settings cho phép tích chọn chính xác thuộc tính nào được phép copy.' },
        { q: 'Nếu một đối tượng có màu sắc bị chỉnh trực tiếp thành Red thay vì ByLayer, điều gì xảy ra khi bạn đổi màu Layer của nó sang Blue?', opts: ['Đối tượng đổi sang Blue', 'Đối tượng vẫn giữ nguyên màu Red (không nghe theo bảng Layer)', 'Đối tượng biến mất', 'Bản vẽ báo lỗi'], ans: 1, exp: 'Thuộc tính gán cứng (Override) luôn ghi đè lên ByLayer; vì vậy cần giữ thuộc tính là ByLayer để quản lý tập trung.' },
        { q: 'Tổ hợp phím Ctrl + 2 mở công cụ quản lý tài nguyên nào trong AutoCAD?', opts: ['Properties', 'DesignCenter (copy Layer/Block/Dimstyle từ bản vẽ khác)', 'Command Line', 'Calculator'], ans: 1, exp: 'Ctrl + 2 mở DesignCenter (ADCENTER), rất tiện lấy nhanh Layer, Block, Style từ các bản vẽ mẫu có sẵn.' }
      ],
      summary: 'PROPERTIES (Ctrl+1) kiểm soát mọi thông số đối tượng, MATCHPROP (MA) đồng bộ định dạng trong nháy mắt, QSELECT lọc chọn thông minh, còn PURGE & OVERKILL giúp bản vẽ sạch chuẩn công nghiệp.'
    },
    {
      id: 20, chapterId: 5, title: 'Bài 20. Tạo bản vẽ mẫu và tổ chức bản vẽ',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'mgmt-template',
      objectives: [
        'Hiểu giá trị của tệp bản vẽ mẫu (.DWT – Drawing Template) trong quy trình thiết kế chuyên nghiệp.',
        'Biết danh mục 6 thành phần bắt buộc cần thiết lập sẵn trong một tệp mẫu chuẩn TCVN (Units, Layers, Text Styles, Dim Styles, Linetypes, Title Block).',
        'Áp dụng quy tắc tổ chức thư mục dự án CAD khoa học (Drawings, Xrefs, Library, PDF_Export).'
      ],
      coreKnowledge: [
        '<strong>Tại sao phải tạo bản vẽ mẫu <code>.DWT</code>?</strong> Thay vì mỗi lần mở bản vẽ mới phải mất 15 phút tạo lại 10 Layer, nạp nét đứt/nét tâm, cài đặt kiểu chữ tiếng Việt, tạo kiểu kích thước và vẽ khung tên, bạn chỉ cần làm chuẩn <strong>1 lần duy nhất</strong> rồi dùng <code>SAVEAS → AutoCAD Drawing Template (*.dwt)</code>!',
        '<strong>6 thành phần cốt lõi trong 1 file mẫu chuẩn CodeHub/TCVN:</strong><br/>1) <em>Units:</em> Decimal, Millimeters (mm).<br/>2) <em>Linetypes:</em> Đã nạp sẵn Continuous, HIDDEN2, CENTER2, PHANTOM2.<br/>3) <em>Layers:</em> Hệ thống Layer chuẩn theo chuyên ngành (Cơ khí hoặc Kiến trúc).<br/>4) <em>Text Styles:</em> Font Unicode (Arial / Be Vietnam / ISOCP) hỗ trợ tiếng Việt có dấu sắc nét.<br/>5) <em>Dimension Styles:</em> Tỷ lệ 1:1, 1:10, 1:50, 1:100 theo chuẩn TCVN.<br/>6) <em>Layout & Khung tên (Title Block):</em> Sẵn khổ giấy A4/A3 có khung tên chuẩn (140×32 mm góc dưới phải).',
        '<strong>Tổ chức thư mục dự án thực tế:</strong> Chia rõ thư mục con: <code>01_BanVe_Goc (DWG/JSON)</code>, <code>02_ThuVien_Block</code>, <code>03_Xuat_In (PDF/PNG)</code>, <code>04_GiaCong_CNC (DXF)</code>. Đặt tên file theo quy chuẩn: <code>MaDuAn_BoMon_TenBanVe_Ngay_Rev01</code> (không dấu, không khoảng trắng).'
      ],
      commands: [
        { cmd: 'SAVEAS (.DWT)', alias: 'Ctrl+Shift+S', desc: 'Lưu bản vẽ đã chuẩn hóa thành tệp mẫu Drawing Template (.dwt)' },
        { cmd: 'QNEW', alias: 'QNEW', desc: 'Tạo nhanh bản vẽ mới tự động dùng tệp mẫu mặc định đã cấu hình trong OPTIONS' },
        { cmd: 'ADCENTER', alias: 'ADC / Ctrl+2', desc: 'Kéo thả nhanh Layer, Style, Layout từ một tệp mẫu có sẵn sang bản vẽ hiện hành' },
        { cmd: 'AUDIT', alias: 'AUDIT', desc: 'Kiểm tra và tự động sửa các lỗi cấu trúc dữ liệu bên trong tệp bản vẽ' }
      ],
      syntaxDetails: [
        { cmd: 'Lưu tệp mẫu chuẩn', syntax: 'Thiết lập đủ Units + Layers + Styles → Xóa hết hình nháp → PU ↵ (Purge rác) → SAVEAS → chọn *.dwt → đặt tên TCVN_Chuan.dwt', detail: 'Tệp mẫu nên hoàn toàn trống không gian Model nhưng chứa đầy đủ cấu hình tiêu chuẩn.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, thiết lập hệ Layer và lưới phù hợp cho dự án của bạn.',
        'Bước 2: Dựng khung viền khổ giấy A4 nằm ngang (297×210 mm) với lề trái 20 mm, 3 lề còn lại 5 mm và khung tên góc dưới phải (140×32 mm) bằng lệnh REC + LINE.',
        'Bước 3: Bấm nút <strong>Lưu bản vẽ (.json)</strong> trên thanh công cụ để lưu thành tệp mẫu chuẩn trên máy tính của bạn.',
        'Bước 4: Bấm Đặt lại (Clear), sau đó bấm <strong>Mở bản vẽ</strong> chọn lại tệp vừa lưu để tái sử dụng ngay lập tức!'
      ],
      interactiveHint: 'AutoCAD Lab hỗ trợ lưu toàn bộ bản vẽ (bao gồm cả đối tượng và danh sách Layer) ra tệp .JSON trên máy để dùng làm bản vẽ mẫu bất cứ lúc nào!',
      example: 'Một nhóm học sinh thiết kế mô hình nhà thông minh thống nhất dùng chung 1 file mẫu <code>NhaThongMinh_Template.dwt</code>: bạn A vẽ mặt bằng, bạn B vẽ sơ đồ điện, bạn C vẽ nội thất — khi ghép lại tất cả đều đồng bộ 100% nét vẽ, màu sắc và cỡ chữ!',
      exercises: [
        { level: 'Cơ bản', task: 'Liệt kê 6 thành phần cần chuẩn bị trước khi lưu một tệp bản vẽ mẫu (.DWT).' },
        { level: 'Trung bình', task: 'Dựng khung bản vẽ khổ A4 ngang (297×210 mm, lề trái 20, lề trên/dưới/phải 5, khung tên 140×32 mm góc dưới phải) trên AutoCAD Lab và lưu thành tệp mẫu A4_TCVN.json.' },
        { level: 'Nâng cao', task: 'Thiết kế cấu trúc đặt tên tệp và cây thư mục cho một đồ án thiết kế nhà ở 2 tầng gồm 3 bộ môn: Kiến trúc, Kết cấu, Điện – Nước.' }
      ],
      quizzes: [
        { q: 'Phần mở rộng của tệp bản vẽ mẫu trong AutoCAD là gì?', opts: ['.DWG', '.DWT', '.DXF', '.DWS'], ans: 1, exp: '.DWT (Drawing Template) là định dạng chuẩn cho tệp bản vẽ mẫu.' },
        { q: 'Khung tên kỹ thuật tiêu chuẩn TCVN luôn được đặt ở vị trí nào trên tờ bản vẽ?', opts: ['Góc trên bên trái', 'Chính giữa bản vẽ', 'Góc dưới bên phải, sát khung bản vẽ', 'Góc trên bên phải'], ans: 2, exp: 'Theo TCVN 3821:2008, khung tên đặt ở góc dưới bên phải tờ giấy để khi gấp bản vẽ khổ lớn vẫn đọc được tiêu đề ngay mặt ngoài.' },
        { q: 'Theo TCVN, bề rộng lề trái (phía đóng gáy lưu hồ sơ) của khung bản vẽ bằng bao nhiêu milimét?', opts: ['5 mm', '10 mm', '20 mm (hoặc 25 mm)', '50 mm'], ans: 2, exp: 'Lề trái luôn rộng 20 mm (hoặc 25 mm) để đục lỗ đóng thành tập hồ sơ, 3 lề còn lại rộng 5 mm (với A4, A3) hoặc 10 mm.' },
        { q: 'Lệnh nào kiểm tra và tự động sửa các lỗi hỏng cấu trúc cơ sở dữ liệu bên trong một tệp bản vẽ đang mở?', opts: ['AUDIT', 'PURGE', 'ZOOM', 'MATCHPROP'], ans: 0, exp: 'AUDIT quét toàn bộ cơ sở dữ liệu của bản vẽ hiện tại và sửa lỗi tự động nếu người dùng chọn Yes.' },
        { q: 'Công cụ DesignCenter (Ctrl+2) hỗ trợ tổ chức bản vẽ bằng cách nào?', opts: ['Tự động dịch tiếng Anh sang tiếng Việt', 'Cho phép kéo thả Layer, Dimstyle, Textstyle, Block từ tệp mẫu khác sang bản vẽ hiện hành', 'Tạo mật khẩu khóa máy tính', 'Vẽ tự động hình 3D'], ans: 1, exp: 'DesignCenter giúp tái sử dụng nhanh mọi tài nguyên tiêu chuẩn từ bản vẽ khác mà không cần tạo lại từ đầu.' },
        { q: 'Tại sao khi đặt tên tệp bản vẽ CAD nên tránh dùng tiếng Việt có dấu và ký tự đặc biệt?', opts: ['Vì AutoCAD không đọc được tiếng Việt', 'Để tránh lỗi mất đường dẫn liên kết (Xref), lỗi phông tên tệp khi gửi qua máy CNC hoặc nhiều hệ điều hành khác nhau', 'Để file đẹp hơn', 'Để tăng dung lượng file'], ans: 1, exp: 'Tên file không dấu, dùng dấu gạch dưới (_) giúp tương thích 100% giữa Windows, macOS, máy chủ đám mây và máy cắt CNC.' },
        { q: 'Kích thước chuẩn chiều dài × chiều cao của khung tên trường học (TCVN) là bao nhiêu?', opts: ['100 × 20 mm', '140 × 32 mm', '200 × 50 mm', '80 × 15 mm'], ans: 1, exp: 'Khung tên bản vẽ học tập chuẩn TCVN thường có kích thước dài 140 mm, cao 32 mm.' },
        { q: 'Lệnh QNEW khác lệnh NEW ở điểm nào?', opts: ['QNEW tự động mở ngay bản vẽ mới theo tệp mẫu mặc định đã gán sẵn mà không hiện hộp thoại chọn', 'QNEW chỉ mở được file PDF', 'QNEW đóng phần mềm', 'Không có gì khác nhau'], ans: 0, exp: 'QNEW (Quick New) tạo ngay bản vẽ từ Default Template đã cài trong Options → Files.' },
        { q: 'Trước khi lưu một tệp đang có sẵn làm tệp mẫu .DWT, bước nào sau đây là cần thiết?', opts: ['Giữ nguyên toàn bộ hình vẽ của dự án cũ', 'Xóa các đối tượng nháp trong không gian Model nhưng giữ lại Layers, Styles, Khung tên Layout', 'Xóa sạch tất cả Layer', 'Chuyển đơn vị sang Inch'], ans: 1, exp: 'File mẫu phải trống vùng vẽ Model để sẵn sàng cho dự án mới, chỉ giữ lại bộ tiêu chuẩn (Layers, Styles, Layout).' },
        { q: 'Trong AutoCAD Lab trên CodeHub, định dạng nào dùng để lưu lại đầy đủ cấu trúc bản vẽ (đối tượng + Layer) để mở lại tiếp tục chỉnh sửa sau này?', opts: ['.PNG', '.JPG', '.JSON (tệp dự án CodeHub CAD)', '.MP3'], ans: 2, exp: 'Tệp .JSON lưu trọn vẹn dữ liệu vector, tọa độ và thuộc tính Layer để mở lại chỉnh sửa tiếp; còn PNG chỉ là ảnh điểm ảnh.' }
      ],
      summary: 'Xây dựng bộ bản vẽ mẫu chuẩn (.DWT / .JSON) gồm đủ Units, Layers, Linetypes, Text/Dim Styles và Khung tên giúp chuẩn hóa chất lượng và tăng tốc độ làm việc nhóm vượt trội.'
    }
  ];

  root.AUTOCAD_CHAPTERS_P1 = AUTOCAD_CHAPTERS_P1;
  root.AUTOCAD_LESSONS_P1 = AUTOCAD_LESSONS_P1;
})(typeof window !== 'undefined' ? window : globalThis);
