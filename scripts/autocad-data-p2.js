/**
 * AutoCAD Course Data - Part 2 (Chapters 6 to 10, Lessons 21 to 40)
 * Học Viện CodeHub - Chương trình AutoCAD từ Cơ bản đến Nâng cao
 * Gồm: Kích thước & Văn bản, Mặt cắt & HATCH, Block & Thư viện, Bản vẽ Cơ khí, Bản vẽ Kiến trúc.
 */
(function (root) {
  'use strict';

  const AUTOCAD_CHAPTERS_P2 = [
    { id: 6, title: 'CHƯƠNG 6. GHI KÍCH THƯỚC VÀ VĂN BẢN', icon: 'fa-ruler-combined', color: 'sky', desc: 'Chú thích bản vẽ chuyên nghiệp bằng TEXT/MTEXT, ghi kích thước thẳng, góc, bán kính, đường kính, DIMSTYLE và MLEADER.' },
    { id: 7, title: 'CHƯƠNG 7. MẶT CẮT VÀ KÝ HIỆU KỸ THUẬT', icon: 'fa-border-all', color: 'amber', desc: 'Tô ký hiệu vật liệu bằng HATCH, phân biệt hình cắt/mặt cắt, nắm vững ký hiệu độ nhám, dung sai, mối hàn và thực hành.' },
    { id: 8, title: 'CHƯƠNG 8. BLOCK VÀ THƯ VIỆN ĐỐI TƯỢNG', icon: 'fa-cubes-stacked', color: 'violet', desc: 'Đóng gói, chèn và quản lý thư viện đối tượng BLOCK, WBLOCK, thuộc tính ATTDEF và Dynamic Block thông minh.' },
    { id: 9, title: 'CHƯƠNG 9. BẢN VẼ CƠ KHÍ', icon: 'fa-gears', color: 'slate', desc: 'Tiêu chuẩn bản vẽ cơ khí TCVN/ISO, dựng 3 hình chiếu vuông góc, bản vẽ chi tiết chế tạo và đọc – vẽ bản vẽ lắp.' },
    { id: 10, title: 'CHƯƠNG 10. BẢN VẼ KIẾN TRÚC', icon: 'fa-house-chimney', color: 'teal', desc: 'Tổng quan hồ sơ kiến trúc, dựng mặt bằng nhà, mặt đứng, mặt cắt công trình và bố trí nội thất chuẩn nhân trắc học.' }
  ];

  const AUTOCAD_LESSONS_P2 = [
    // ==================== CHƯƠNG 6 ====================
    {
      id: 21, chapterId: 6, title: 'Bài 21. TEXT và MTEXT',
      labMode: '2d', labPreset: 'demo-intro', diagram: 'annot-text',
      objectives: [
        'Phân biệt và sử dụng thành thạo chữ đơn dòng (DTEXT / DT) và văn bản đa dòng định dạng phong phú (MTEXT / T).',
        'Thiết lập kiểu chữ chuẩn tiếng Việt Unicode bằng lệnh STYLE (ST) không bị lỗi font.',
        'Sử dụng thành thạo các mã ký tự đặc biệt kỹ thuật (%%C → Ø, %%D → °, %%P → ±) và tính toán chiều cao chữ theo tỷ lệ bản vẽ.'
      ],
      coreKnowledge: [
        '<strong>Thiết lập kiểu chữ <code>STYLE</code> (ST):</strong> Để gõ tiếng Việt có dấu mượt mà không bao giờ lỗi font, ưu tiên chọn font <strong>TrueType Unicode</strong> như <code>Arial</code>, <code>Times New Roman</code> hoặc font kỹ thuật <code>ISOCPEUR</code> / <code>Romans</code> (kết hợp bộ gõ Unicode). Để chiều cao <code>Height = 0</code> trong Style để linh hoạt nhập chiều cao khi gõ.',
        '<strong>So sánh <code>DTEXT</code> (DT) và <code>MTEXT</code> (T / MT):</strong><br/>• <em>DTEXT (Single Line Text):</em> Mỗi dòng chữ là 1 đối tượng độc lập, cực nhẹ — lý tưởng cho tên phòng, ký hiệu trục lưới, điền ô khung tên.<br/>• <em>MTEXT (Multiline Text):</em> Soạn thảo như Microsoft Word trong một khung chữ nhật, hỗ trợ in đậm, gạch chân, danh sách đánh số, chia cột, chèn phân số và nền che nét (Background Mask) — lý tưởng cho phần <em>Ghi chú kỹ thuật (Notes)</em>.',
        '<strong>3 mã ký hiệu kỹ thuật bắt buộc nhớ:</strong> <code>%%C</code> → <strong>Ø</strong> (đường kính), <code>%%D</code> → <strong>°</strong> (độ), <code>%%P</code> → <strong>±</strong> (dung sai cộng trừ).',
        '<strong>Quy tắc chiều cao chữ theo tỷ lệ bản vẽ:</strong> Chiều cao chữ trên giấy in chuẩn TCVN thường là <strong>2.5 mm</strong> (ghi chú thường) hoặc <strong>3.5 – 5 mm</strong> (tiêu đề). Nếu bản vẽ tỷ lệ 1:100 trong Model, chiều cao chữ cần nhập = $2.5 \\times 100 = 250\\text{ mm}$!'
      ],
      commands: [
        { cmd: 'STYLE', alias: 'ST', desc: 'Tạo và quản lý các kiểu phông chữ (Text Style)' },
        { cmd: 'MTEXT', alias: 'T / MT', desc: 'Tạo đoạn văn bản đa dòng có định dạng phong phú và khung che nền' },
        { cmd: 'TEXT / DTEXT', alias: 'DT', desc: 'Tạo chữ đơn dòng nhanh gọn' },
        { cmd: 'TEXTEDIT', alias: 'ED', desc: 'Chỉnh sửa nội dung chữ đã viết (hoặc nhấp đúp trực tiếp vào chữ)' }
      ],
      syntaxDetails: [
        { cmd: 'MTEXT (T)', syntax: 'Command: T ↵ → Kéo khung chữ nhật chứa văn bản → Nhập nội dung (dùng %%C cho Ø, %%P cho ±) → Click ra ngoài để kết thúc', detail: 'Trong MTEXT, bật <strong>Background Mask</strong> giúp chữ nằm đè lên nét Hatch hoặc đường gióng mà vẫn đọc rõ nét 100%.' },
        { cmd: 'DTEXT (DT) căn giữa', syntax: 'Command: DT ↵ → J ↵ (Justify) → MC ↵ (Middle Center) → Chọn tâm ô → Chiều cao: 3.5 ↵ → Góc: 0 ↵ → Gõ chữ', detail: 'Tùy chọn <code>MC</code> (Middle Center) căn chữ chính giữa hoàn hảo cả chiều ngang lẫn chiều dọc của vòng tròn trục hoặc ô khung tên.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, chọn công cụ <strong>TEXT</strong> (hoặc gõ <code>T ↵</code>) để thêm ghi chú tên phòng hoặc ký hiệu chi tiết.',
        'Bước 2: Nhập nội dung có kèm ký hiệu kỹ thuật như <code>LỖ Ø20 ±0.05</code> hoặc <code>PHÒNG KHÁCH - 24 m²</code>.',
        'Bước 3: Chỉnh chiều cao chữ và đặt vào Layer <code>Kich_Thuoc</code> để đồng bộ màu sắc.'
      ],
      interactiveHint: 'AutoCAD Lab hỗ trợ thêm nhãn TEXT trực tiếp lên bản vẽ, tự động xuất chuẩn sang cả ảnh PNG, vector SVG và tệp CAD DXF!',
      example: 'Trên bản vẽ mặt bằng tỷ lệ 1:50, muốn chữ tên phòng in ra trên giấy A3 cao đúng 3.5 mm thì kiến trúc sư đặt chiều cao TEXT trong Model bằng $3.5 \\times 50 = 175\\text{ mm}$ và dùng căn giữa <code>MC</code> để cân đối chính giữa căn phòng.',
      exercises: [
        { level: 'Cơ bản', task: 'Tính chiều cao chữ cần thiết trong Model Space để khi in ra giấy đạt đúng 2.5 mm ở các tỷ lệ: 1:1, 1:10, 1:50 và 1:100.' },
        { level: 'Trung bình', task: 'Dùng công cụ TEXT trên AutoCAD Lab ghi đầy đủ thông tin vào một khung tên A4 (Tên bản vẽ, Tỷ lệ 1:1, Người vẽ, Ngày vẽ).' },
        { level: 'Nâng cao', task: 'Trình bày 3 ưu điểm của MTEXT so với DTEXT khi soạn thảo bảng "Yêu cầu kỹ thuật" gồm 6 gạch đầu dòng trên bản vẽ cơ khí.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh tạo văn bản đa dòng MTEXT là gì?', opts: ['TX', 'T (hoặc MT)', 'DT', 'ST'], ans: 1, exp: 'T hoặc MT là phím tắt của MTEXT; DT là DTEXT (Single Line Text); ST là STYLE.' },
        { q: 'Chuỗi mã ký tự đặc biệt nào trong AutoCAD tự động chuyển thành ký hiệu đường kính (Ø)?', opts: ['%%D', '%%C', '%%P', '%%O'], ans: 1, exp: '%%C → Ø (Diameter), %%D → ° (Degree), %%P → ± (Plus/Minus).' },
        { q: 'Chuỗi mã %%P trong văn bản AutoCAD hiển thị thành ký hiệu nào?', opts: ['Ø (đường kính)', '° (độ)', '± (dung sai cộng trừ)', '≤ (nhỏ hơn hoặc bằng)'], ans: 2, exp: '%%P biểu thị dấu cộng trừ (±) rất phổ biến khi ghi dung sai kích thước.' },
        { q: 'Chuỗi mã %%D trong AutoCAD hiển thị thành ký hiệu nào?', opts: ['Ø', '° (độ)', '±', 'Δ'], ans: 1, exp: '%%D biểu thị ký hiệu độ (°), ví dụ 45%%D → 45°.' },
        { q: 'Để gõ tiếng Việt có dấu chuẩn xác, dễ chia sẻ mà không bị lỗi chữ trên mọi máy tính, ta nên dùng loại phông chữ nào trong Text Style?', opts: ['Font VNI cũ', 'Font .VnTime TCVN3', 'Font TrueType chuẩn Unicode (như Arial, Tahoma, ISOCPEUR)', 'Font Wingdings'], ans: 2, exp: 'Font TrueType chuẩn Unicode (Arial, Times New Roman, Tahoma...) tương thích hoàn hảo với mọi máy tính và tệp PDF.' },
        { q: 'Trên bản vẽ mặt bằng vẽ tỷ lệ thật 1:1 trong Model nhưng dự kiến in ra ở tỷ lệ 1:100, muốn chữ in ra giấy cao 3 mm thì phải nhập chiều cao chữ trong Model là bao nhiêu?', opts: ['3 mm', '30 mm', '300 mm', '0.03 mm'], ans: 2, exp: 'Chiều cao trong Model = Chiều cao trên giấy × Mẫu số tỷ lệ = 3 × 100 = 300 mm.' },
        { q: 'Tính năng "Background Mask" trong hộp thoại MTEXT có công dụng gì?', opts: ['Tô bóng 3D cho chữ', 'Tạo lớp nền che lấp các đường Hatch/nét vẽ chạy ngang phía sau để chữ nổi bật, dễ đọc', 'Ẩn toàn bộ chữ khi in', 'Đổi màu cả bản vẽ'], ans: 1, exp: 'Background Mask che khuất gọn các nét phía sau chữ (như nét Hatch tường hay đường lưới) giúp bản vẽ sạch sẽ.' },
        { q: 'Kiểu căn lề Justify nào (trong DTEXT/MTEXT) đặt điểm chèn nằm chính giữa theo cả phương ngang và phương dọc của chữ?', opts: ['Left (L)', 'Center (C)', 'Middle Center (MC)', 'Top Left (TL)'], ans: 2, exp: 'MC (Middle Center) đặt điểm gốc chính giữa hình học của chuỗi văn bản, cực kỳ chuẩn khi đặt số vào vòng tròn lưới trục.' },
        { q: 'Nếu thiết lập Height = 5 (khác 0) trong hộp thoại Text Style (ST), điều gì sẽ xảy ra mỗi khi dùng kiểu chữ đó?', opts: ['AutoCAD tự khóa chiều cao cố định 5 và không hỏi nhập chiều cao mỗi lần gõ lệnh', 'Chữ cao gấp 5 lần', 'Không gõ được tiếng Việt', 'Báo lỗi'], ans: 0, exp: 'Đặt Height = 0 trong Text Style giúp bạn chủ động nhập chiều cao linh hoạt (và cho phép DimStyle điều khiển chiều cao chữ số kích thước).' },
        { q: 'Phím tắt nhanh nhất để mở sửa nội dung một chữ đã có trên bản vẽ là gì?', opts: ['Nhấp đúp chuột trái trực tiếp vào chữ (hoặc lệnh ED)', 'Xóa đi viết lại', 'Nhấn F2', 'Dùng lệnh MOVE'], ans: 0, exp: 'Double-click vào đối tượng Text hoặc gõ lệnh ED (TEXTEDIT) cho phép sửa nhanh nội dung ngay lập tức.' }
      ],
      summary: 'Thiết lập Text Style (ST) chuẩn Unicode (Height = 0), dùng DT cho chữ đơn dòng, MTEXT (T) cho ghi chú nhiều dòng có Background Mask, thuộc 3 mã %%C/%%D/%%P và công thức tính cỡ chữ theo tỷ lệ in.'
    },
    {
      id: 22, chapterId: 6, title: 'Bài 22. Ghi kích thước thẳng và kích thước góc',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'annot-dim-linear',
      objectives: [
        'Phân biệt và sử dụng chuẩn xác 4 lệnh ghi kích thước thẳng/góc cốt lõi: DIMLINEAR (DLI), DIMALIGNED (DAL), DIMANGULAR (DAN) và DIMCONTINUE (DCO).',
        'Hiểu cấu tạo 4 bộ phận của một đường kích thước chuẩn TCVN: đường gióng (Extension line), đường kích thước (Dimension line), mũi tên/gạch xiên (Arrowhead/Tick) và chữ số kích thước (Dim Text).',
        'Tuân thủ các nguyên tắc vàng khi bố trí chuỗi kích thước: không chồng chéo, đặt kích thước nhỏ ở trong, kích thước tổng ở ngoài.'
      ],
      coreKnowledge: [
        '<strong>4 lệnh ghi kích thước thẳng & góc quan trọng nhất:</strong><br/>1) <strong><code>DIMLINEAR</code> (DLI):</strong> Ghi kích thước theo phương <strong>ngang (Horizontal) hoặc thẳng đứng (Vertical)</strong>. Dù bạn chọn 2 điểm nằm chéo, DLI vẫn chỉ đo hình chiếu ngang ΔX hoặc hình chiếu đứng ΔY!<br/>2) <strong><code>DIMALIGNED</code> (DAL):</strong> Ghi kích thước <strong>song song trực tiếp với cạnh nghiêng</strong> (đo chiều dài thực tế của đoạn chéo).<br/>3) <strong><code>DIMANGULAR</code> (DAN):</strong> Ghi số đo <strong>góc (độ °)</strong> giữa hai đường thẳng cắt nhau hoặc góc chắn của một cung tròn.<br/>4) <strong><code>DIMCONTINUE</code> (DCO) & <code>DIMBASELINE</code> (DBA):</strong> Nối tiếp tự động một chuỗi kích thước thẳng hàng (rất hay dùng ghi bước cột lưới trục kiến trúc) hoặc xếp tầng song song từ cùng một gốc chuẩn cơ khí.',
        '<strong>Nguyên tắc bố trí kích thước chuẩn TCVN 5705:1993:</strong><br/>• Không ghi kích thước trùng lặp dư thừa (mỗi kích thước chỉ ghi 1 lần trên hình chiếu thể hiện rõ nhất).<br/>• Xếp lớp từ trong ra ngoài: kích thước chi tiết nhỏ nằm gần vật thể, kích thước bao tổng nằm ngoài cùng để đường gióng không cắt qua đường kích thước.<br/>• Chữ số kích thước đặt ở phía trên đường kích thước nằm ngang và bên trái (xoay 90° đọc từ phải sang) với đường kích thước thẳng đứng.<br/>• Khoảng cách từ đường bao vật thể đến lớp kích thước đầu tiên tối thiểu 7–10 mm trên giấy in.'
      ],
      commands: [
        { cmd: 'DIMLINEAR', alias: 'DLI', desc: 'Ghi kích thước thẳng theo phương ngang hoặc đứng' },
        { cmd: 'DIMALIGNED', alias: 'DAL', desc: 'Ghi kích thước song song theo cạnh nghiêng (chiều dài thực)' },
        { cmd: 'DIMANGULAR', alias: 'DAN', desc: 'Ghi kích thước góc (độ) giữa 2 đoạn thẳng hoặc cung tròn' },
        { cmd: 'DIMCONTINUE', alias: 'DCO', desc: 'Ghi chuỗi kích thước nối tiếp thẳng hàng tự động' },
        { cmd: 'DIMBASELINE', alias: 'DBA', desc: 'Ghi chuỗi kích thước song song xuất phát từ chung một gốc chuẩn' }
      ],
      syntaxDetails: [
        { cmd: 'DIMLINEAR (DLI) cực nhanh', syntax: 'Command: DLI ↵ → Nhấn Space/Enter lần nữa → Click trực tiếp vào đoạn thẳng → Kéo ra vị trí đặt', detail: 'Nhấn Enter 2 lần sau DLI cho phép pick chọn nguyên đoạn thẳng thay vì phải bắt lần lượt 2 đầu mút!' },
        { cmd: 'DIMCONTINUE (DCO) chuỗi trục', syntax: 'Ghi kích thước đầu tiên bằng DLI → Gõ DCO ↵ → Click lần lượt các điểm trục tiếp theo → Esc', detail: 'Tạo ngay 1 dãy kích thước liên tiếp thẳng hàng tăm tắp cho mặt bằng kiến trúc.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, chuyển sang Layer <code>Kich_Thuoc</code> (màu xanh lá).',
        'Bước 2: Chọn công cụ <strong>DIMENSION (DIM)</strong> trên thanh công cụ, bật OSNAP Endpoint.',
        'Bước 3: Bắt 2 góc dưới của hình chữ nhật 120×80 mm rồi kéo xuống dưới để ghi kích thước ngang <code>120.0</code>, lặp lại cho cạnh đứng <code>80.0</code>.',
        'Bước 4: Vẽ thêm 1 cạnh nghiêng 45° và thử đo góc giữa hai cạnh.'
      ],
      interactiveHint: 'Công cụ DIMENSION trên AutoCAD Lab tự động tính khoảng cách thực (mm), vẽ đường gióng, mũi tên kỹ thuật và xuất nguyên vẹn ra SVG/DXF!',
      example: 'Khi ghi kích thước một tấm thép hình thang vuông (đáy lớn 100, đáy nhỏ 60, cao 50, cạnh bên nghiêng): ta dùng <code>DLI</code> để ghi 100, 60, 50; dùng <code>DAL</code> để ghi chiều dài thực cạnh nghiêng ($\\sqrt{40^2+50^2}=64.03\\text{ mm}$); và dùng <code>DAN</code> để ghi góc nghiêng cạnh bên.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ hình chữ nhật 140×90 mm trên AutoCAD Lab và ghi đầy đủ 2 kích thước tổng bên ngoài trên Layer Kich_Thuoc.' },
        { level: 'Trung bình', task: 'Vẽ hình chữ L (120×80 mm, bậc cắt 50×40 mm) và ghi đầy đủ 2 lớp kích thước (kích thước bậc ở trong, kích thước tổng ở ngoài) sao cho không đường nào cắt nhau.' },
        { level: 'Nâng cao', task: 'Phân biệt trường hợp nên dùng chuỗi nối tiếp DIMCONTINUE (DCO) với chuỗi gốc chuẩn DIMBASELINE (DBA) trong gia công cơ khí chính xác.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh ghi kích thước ngang/đứng DIMLINEAR là gì?', opts: ['DL', 'DLI', 'DAL', 'DIM'], ans: 1, exp: 'DLI = DIMLINEAR (ngang/đứng); DAL = DIMALIGNED (nghiêng); DAN = DIMANGULAR (góc).' },
        { q: 'Để ghi chiều dài THỰC TẾ của một đoạn thẳng nghiêng 35°, ta phải dùng lệnh nào?', opts: ['DIMLINEAR (DLI)', 'DIMALIGNED (DAL)', 'DIMANGULAR (DAN)', 'DIMRADIUS (DRA)'], ans: 1, exp: 'DIMALIGNED (DAL) tạo đường kích thước song song với cạnh nghiêng để đo chiều dài thực của nó.' },
        { q: 'Nếu dùng DIMLINEAR (DLI) bắt vào hai đầu của đoạn thẳng nghiêng dài 100 mm góc 60°, giá trị hiển thị khi kéo ra phương ngang là bao nhiêu?', opts: ['100 mm', '50 mm (hình chiếu trục X = 100·cos60°)', '86.6 mm', '60°'], ans: 1, exp: 'DLI chỉ đo hình chiếu theo trục X (100·cos60° = 50 mm) hoặc trục Y (86.6 mm), không đo chiều dài cạnh nghiêng.' },
        { q: 'Phím tắt của lệnh ghi kích thước GÓC (độ) giữa hai đường thẳng cắt nhau là gì?', opts: ['DAG', 'DAN', 'DANG', 'DA'], ans: 1, exp: 'DAN là phím tắt chuẩn của DIMANGULAR.' },
        { q: 'Lệnh DIMCONTINUE (DCO) có tác dụng gì?', opts: ['Ghi liên tiếp một chuỗi kích thước thẳng hàng nối đuôi từ kích thước vừa ghi', 'Xóa toàn bộ kích thước', 'Cập nhật lại kiểu kích thước', 'Ghi bán kính'], ans: 0, exp: 'DCO tạo chuỗi kích thước nối tiếp thẳng hàng cực nhanh (như bước trục cột nhà, các bậc chiều dài).' },
        { q: 'Trong quy tắc bố trí nhiều lớp kích thước song song theo TCVN, kích thước TỔNG (kích thước bao ngoài lớn nhất) phải đặt ở đâu?', opts: ['Trong cùng, sát vật thể nhất', 'Ngoài cùng, xa vật thể nhất (kích thước nhỏ đặt bên trong)', 'Đặt đè vào giữa vật thể', 'Đặt tùy ý'], ans: 1, exp: 'Đặt kích thước nhỏ ở trong, kích thước tổng ở ngoài cùng để tránh đường gióng cắt chéo qua đường kích thước.' },
        { q: 'Lệnh DIMBASELINE (DBA) phù hợp nhất cho yêu cầu kỹ thuật nào trong cơ khí?', opts: ['Khi tất cả các lỗ/bậc đều phải đo từ chung một mặt chuẩn (Datum) để tránh sai số tích lũy', 'Khi ghi tên phòng', 'Khi vẽ đường cong', 'Khi ghi góc'], ans: 0, exp: 'DIMBASELINE xuất phát tất cả các đường kích thước từ cùng 1 gốc chuẩn (Base), triệt tiêu sai số cộng dồn trong gia công.' },
        { q: 'Mẹo nhấn Enter 2 lần liên tiếp ngay sau khi gõ DLI (DLI ↵ ↵) giúp thao tác nhanh hơn như thế nào?', opts: ['Tự động ghi kích thước toàn bản vẽ', 'Cho phép click chọn thẳng cả đoạn thẳng thay vì phải bắt lần lượt 2 điểm đầu mút', 'Tự động đổi màu xanh', 'Đóng hộp thoại'], ans: 1, exp: 'Enter thêm lần nữa chuyển sang chế độ Select Object, chỉ cần click 1 lần vào cạnh là ghi xong kích thước.' },
        { q: 'Lệnh ghi chiều dài cung tròn (Arc Length) trong AutoCAD là lệnh nào?', opts: ['DIMRADIUS', 'DIMARC (DAR)', 'DIMANGULAR', 'DIMLINEAR'], ans: 1, exp: 'DIMARC (DAR) đo chiều dài thực tế dọc theo đường cong của cung tròn (kèm ký hiệu vòng cung ⌒ trước số).' },
        { q: 'Theo TCVN 5705, đối với đường kích thước nằm ngang, chữ số kích thước được đặt ở vị trí nào?', opts: ['Phía trên và khoảng giữa đường kích thước', 'Phía dưới đường kích thước', 'Đặt lệch hẳn ra bên phải', 'Viết ngược lộn đầu'], ans: 0, exp: 'Theo tiêu chuẩn ISO/TCVN, chữ số kích thước đặt ở phía trên đường kích thước ngang (Aligned with dimension line).' }
      ],
      summary: 'Kết hợp DLI (ngang/đứng), DAL (nghiêng), DAN (góc), DCO (nối tiếp) và DBA (gốc chuẩn) theo đúng quy tắc kích thước nhỏ trong – tổng ngoài giúp bản vẽ rõ ràng, chuẩn mực TCVN.'
    },
    {
      id: 23, chapterId: 6, title: 'Bài 23. Ghi kích thước bán kính và đường kính',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'annot-dim-rad-dia',
      objectives: [
        'Sử dụng chính xác lệnh ghi bán kính DIMRADIUS (DRA) và ghi đường kính DIMDIAMETER (DDI).',
        'Nắm vững quy ước kỹ thuật quốc tế khi nào BẮT BUỘC ghi bán kính (R) và khi nào BẮT BUỘC ghi đường kính (Ø).',
        'Sử dụng lệnh CENTERMARK (CM) và CENTERLINE để tạo dấu tâm đường tròn, đường trục chuẩn ISO.'
      ],
      coreKnowledge: [
        '<strong>Quy ước vàng phân biệt <code>R</code> (Bán kính) và <code>Ø</code> (Đường kính) theo ISO/TCVN:</strong><br/>• <strong>Cung tròn nhỏ hơn hoặc bằng 180°</strong> (nửa đường tròn, góc bo Fillet): Luôn ghi <strong>Bán kính (R)</strong> bằng lệnh <code>DIMRADIUS</code> (DRA), ví dụ <code>R15</code>.<br/>• <strong>Đường tròn đầy đủ (360°) hoặc cung lớn hơn 180°</strong> (lỗ khoan, trục tròn): Luôn ghi <strong>Đường kính (Ø)</strong> bằng lệnh <code>DIMDIAMETER</code> (DDI), ví dụ <code>Ø40</code> — vì ngoài xưởng thợ đo trục/lỗ bằng thước cặp theo đường kính chứ không đo được tâm ảo!',
        '<strong>Ghi kích thước nhiều lỗ giống nhau:</strong> Nếu có 4 lỗ bu-lông giống hệt nhau đường kính 10 mm, không ghi 4 lần mà ghi gọn một lần: <code>4×Ø10</code> hoặc <code>4-Ø10</code> (chỉnh thêm tiền tố bằng lệnh <code>ED</code> mà vẫn giữ nguyên giá trị đo tự động <code>&lt;&gt;</code>).',
        '<strong>Đánh dấu tâm bằng <code>CENTERMARK</code> & <code>CENTERLINE</code>:</strong> Mọi đường tròn và lỗ tròn trên bản vẽ kỹ thuật đều phải có 2 đường trục tâm vuông góc nhô ra ngoài biên đường tròn khoảng 2–5 mm.'
      ],
      commands: [
        { cmd: 'DIMRADIUS', alias: 'DRA', desc: 'Ghi kích thước bán kính (tự động thêm chữ R phía trước)' },
        { cmd: 'DIMDIAMETER', alias: 'DDI', desc: 'Ghi kích thước đường kính (tự động thêm ký hiệu Ø phía trước)' },
        { cmd: 'DIMJOGGED', alias: 'DJO', desc: 'Ghi bán kính gấp khúc cho cung tròn có tâm nằm quá xa ngoài tờ giấy' },
        { cmd: 'CENTERMARK', alias: 'CM', desc: 'Tạo tự động cặp đường tâm chữ thập chuẩn cho đường tròn/cung tròn' },
        { cmd: 'CENTERLINE', alias: 'CL', desc: 'Tạo tự động đường trục đối xứng nằm chính giữa hai đoạn thẳng song song' }
      ],
      syntaxDetails: [
        { cmd: 'Thêm số lượng lỗ (4×Ø10) mà không phá giá trị đo động', syntax: 'DDI ↵ → Chọn đường tròn Ø10 → Nhấp đúp vào số Ø10 → Gõ "4×" vào trước ký hiệu <> (không xóa số động!)', detail: 'Ký hiệu <code>&lt;&gt;</code> giữ liên kết đo tự động: nếu sau này bạn phóng lỗ lên Ø12, chữ tự động cập nhật thành <code>4×Ø12</code>!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ 1 tấm bản mã có bo góc Fillet R15 và 2 lỗ tròn bán kính R12 (Ø24).',
        'Bước 2: Chọn công cụ ghi kích thước Bán kính/Đường kính (<code>DRA</code> / <code>DDI</code>) trên Layer <code>Kich_Thuoc</code>.',
        'Bước 3: Click vào cung bo góc để ghi <code>R15</code> và click vào lỗ tròn để ghi <code>Ø24</code>.',
        'Bước 4: Vẽ thêm cặp đường tâm chữ thập trên Layer <code>Net_Tam</code> cho từng lỗ tròn.'
      ],
      interactiveHint: 'AutoCAD Lab hỗ trợ ghi kích thước Bán kính (R) và Đường kính (Ø) tự động chỉ bằng 1 click lên đường tròn hoặc cung tròn!',
      example: 'Bản vẽ một bánh răng trụ có lỗ trục Ø30, vòng đỉnh Ø120, góc bo chân răng R2: ta dùng <code>DDI</code> cho Ø30 và Ø120, dùng <code>DRA</code> cho R2 và dùng <code>CENTERMARK</code> tạo dấu tâm chuẩn cho toàn bộ bánh răng.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ 1 đường tròn R25 và 1 cung tròn R40 góc 90°, ghi đúng Ø50 cho đường tròn và R40 cho cung tròn.' },
        { level: 'Trung bình', task: 'Trên tấm bản mã có 4 lỗ R6 giống nhau ở 4 góc, thực hành ghi ký hiệu gọn 4×Ø12 đúng tiêu chuẩn TCVN.' },
        { level: 'Nâng cao', task: 'Giải thích khi nào phải dùng lệnh DIMJOGGED (DJO) thay cho DIMRADIUS (DRA) trong thiết kế cầu đường hoặc mái vòm.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh ghi kích thước bán kính DIMRADIUS và đường kính DIMDIAMETER lần lượt là gì?', opts: ['DR và DD', 'DRA và DDI', 'RAD và DIA', 'R và D'], ans: 1, exp: 'DRA = DIMRADIUS; DDI = DIMDIAMETER.' },
        { q: 'Theo tiêu chuẩn bản vẽ kỹ thuật, một lỗ khoan tròn đầy đủ (360°) nên được ghi kích thước theo bán kính hay đường kính?', opts: ['Luôn ghi đường kính (Ø) vì dễ đo bằng thước cặp và chọn mũi khoan', 'Luôn ghi bán kính (R)', 'Ghi chu vi', 'Ghi diện tích'], ans: 0, exp: 'Lỗ khoan và trục tròn luôn ghi đường kính Ø để tương ứng trực tiếp với cỡ mũi khoan và phép đo thước cặp.' },
        { q: 'Đối với cung bo tròn góc lượn (Fillet) nhỏ hơn 180°, ta ghi kích thước bằng lệnh nào?', opts: ['DIMDIAMETER (Ø)', 'DIMRADIUS (R)', 'DIMLINEAR', 'DIMANGULAR'], ans: 1, exp: 'Cung tròn ≤ 180° (như góc bo Fillet) luôn ghi bán kính R bằng lệnh DIMRADIUS (DRA).' },
        { q: 'Để ghi 6 lỗ bu-lông giống nhau đường kính 12 mm một cách gọn gàng đúng chuẩn, cách ghi nào đúng nhất?', opts: ['Ghi Ø12 lên cả 6 lỗ', 'Ghi 6×Ø12 (hoặc 6-Ø12) tại 1 lỗ đại diện', 'Ghi R6×6', 'Ghi Ø72'], ans: 1, exp: 'Các lỗ giống nhau phân bố đều chỉ cần ghi 1 lần kèm số lượng, ví dụ 6×Ø12.' },
        { q: 'Khi sửa chữ số kích thước, tuyệt đối không nên xóa bỏ chuỗi động nào để kích thước vẫn tự cập nhật khi hình thay đổi?', opts: ['Chuỗi <>', 'Chuỗi ##', 'Chuỗi %%', 'Chuỗi **'], ans: 0, exp: 'Ký hiệu <> đại diện cho giá trị đo thực tế của AutoCAD; ghi thêm chữ trước hoặc sau <> vẫn giữ tính cập nhật tự động.' },
        { q: 'Lệnh DIMJOGGED (DJO) được dùng trong trường hợp đặc biệt nào?', opts: ['Khi cung tròn có bán kính quá lớn khiến tâm nằm xa ra ngoài phạm vi khung bản vẽ', 'Khi đường tròn quá nhỏ', 'Khi ghi góc 90°', 'Khi ghi độ sâu lỗ'], ans: 0, exp: 'DIMJOGGED tạo đường bán kính có nếp gấp zic-zắc để thu gọn tâm ảo vào trong tờ bản vẽ.' },
        { q: 'Lệnh CENTERMARK có chức năng gì?', opts: ['Tìm trung điểm đoạn thẳng', 'Tự động tạo dấu tâm chữ thập nét chấm gạch chuẩn cho đường tròn và cung tròn', 'Đưa bản vẽ về giữa màn hình', 'Tạo lỗ tròn mới'], ans: 1, exp: 'CENTERMARK tạo cặp đường trục tâm vuông góc chuẩn liên kết tự động với đường tròn.' },
        { q: 'Lệnh CENTERLINE hoạt động như thế nào?', opts: ['Chọn 2 đoạn thẳng song song (hoặc đối xứng), tự động sinh đường trục chấm gạch nằm chính giữa', 'Vẽ đường nối 2 tâm', 'Chuyển mọi nét thành nét tâm', 'Vẽ lưới trục nhà'], ans: 0, exp: 'CENTERLINE tự động dựng đường trục đối xứng nằm giữa hai cạnh song song (vd: hai cạnh của trục trụ trên hình chiếu đứng).' },
        { q: 'Đường kích thước bán kính hoặc đường kính chuẩn phải có phương như thế nào?', opts: ['Luôn hướng đi qua (hoặc kéo dài đi qua) tâm của đường tròn/cung tròn', 'Luôn nằm ngang 0°', 'Luôn tiếp xúc ngoài đường tròn', 'Nghiêng tự do không cần qua tâm'], ans: 0, exp: 'Mũi tên kích thước R và Ø luôn hướng thẳng dọc theo phương bán kính đi qua tâm đường tròn.' },
        { q: 'Ký hiệu "SR25" trên một bản vẽ cơ khí có ý nghĩa là gì?', opts: ['Hình vuông cạnh 25 mm', 'Bán kính mặt cầu (Spherical Radius) bằng 25 mm', 'Bán kính nhỏ 25 mm', 'Đường kính trụ 25 mm'], ans: 1, exp: 'Tiền tố S (Spherical) đứng trước R hoặc Ø (SR, SØ) biểu thị bán kính hoặc đường kính của mặt cầu 3D.' }
      ],
      summary: 'Ghi Ø (DDI) cho đường tròn đầy đủ/lỗ khoan, ghi R (DRA) cho cung bo ≤ 180°, dùng tiền tố số lượng kèm giữ nguyên <> và luôn đánh dấu tâm bằng CENTERMARK/CENTERLINE.'
    },
    {
      id: 24, chapterId: 6, title: 'Bài 24. DIMSTYLE, MLEADER và tiêu chuẩn trình bày',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'annot-dimstyle',
      objectives: [
        'Tạo và tinh chỉnh hoàn chỉnh một bộ Dimension Style (lệnh D) theo tiêu chuẩn TCVN cho cả Cơ khí (mũi tên đặc) và Kiến trúc (gạch xiên Architectural Tick).',
        'Hiểu và áp dụng chính xác hệ số tỷ lệ tổng thể (Use overall scale of – Fit) hoặc chế độ Annotative.',
        'Sử dụng lệnh MLEADER (MLD) để tạo đường dẫn chú thích chi tiết, vật liệu và số thứ tự linh kiện gọn đẹp.'
      ],
      coreKnowledge: [
        '<strong>Cấu hình chuẩn hộp thoại <code>DIMSTYLE</code> (Phím tắt <code>D</code>) qua 5 thẻ chính:</strong><br/>1) <em>Lines:</em> Màu ByLayer, Extend beyond dim lines = 1.5–2 mm, Offset from origin = 1.5–2 mm (tạo khe hở sạch giữa vật thể và chân đường gióng).<br/>2) <em>Symbols and Arrows:</em> <strong>Cơ khí</strong> dùng <em>Closed filled</em> (mũi tên đặc 2.5 mm); <strong>Kiến trúc</strong> dùng <em>Architectural tick</em> (gạch xiên 45°).<br/>3) <em>Text:</em> Chọn Style tiếng Việt chuẩn, Text height = 2.5 mm, Vertical = Above, Alignment = Aligned with dimension line (hoặc ISO standard).<br/>4) <em>Fit (Quan trọng nhất!):</em> Thiết lập <strong>Use overall scale of</strong> bằng mẫu số tỷ lệ in! Ví dụ in 1:1 để <code>1</code>, in 1:50 để <code>50</code>, in 1:100 để <code>100</code> — toàn bộ mũi tên, cỡ chữ, khoảng hở tự động nhân đồng bộ cực đẹp!<br/>5) <em>Primary Units:</em> Decimal, Precision <code>0</code> (Kiến trúc) hoặc <code>0.00</code> (Cơ khí), tích bỏ số 0 vô nghĩa sau dấu phẩy (Trailing zero suppression).',
        '<strong>Đường dẫn chú thích <code>MLEADER</code> (MLD):</strong> Gồm đầu mũi tên/chấm tròn + đoạn dẫn xiên + đoạn ngang landing + nội dung văn bản (hoặc vòng tròn đánh số vị trí chi tiết trong bản vẽ lắp). Chỉnh kiểu dáng bằng <code>MLEADERSTYLE</code> (MLS).'
      ],
      commands: [
        { cmd: 'DIMSTYLE', alias: 'D', desc: 'Mở hộp thoại quản lý và tạo kiểu kích thước tiêu chuẩn' },
        { cmd: 'MLEADER', alias: 'MLD', desc: 'Tạo đường dẫn mũi tên kèm chú thích văn bản hoặc ký hiệu vị trí' },
        { cmd: 'MLEADERSTYLE', alias: 'MLS', desc: 'Cấu hình kiểu dáng đường dẫn chú thích' },
        { cmd: 'DIMSPACE', alias: 'DIMSPACE', desc: 'Căn chỉnh khoảng cách giữa các lớp đường kích thước song song đều tăm tắp' },
        { cmd: 'DIMBREAK', alias: 'DIMBREAK', desc: 'Tự động tạo vết ngắt sạch sẽ tại chỗ hai đường kích thước cắt nhau' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo DimStyle tỷ lệ 1:50 chuẩn từ 1:1', syntax: 'Command: D ↵ → New... → Tên: TCVN_1-50 → Start with: TCVN_1-1 → Tab Fit → Use overall scale of: 50 → OK', detail: 'Chỉ mất 5 giây để tạo hàng loạt DimStyle cho mọi tỷ lệ 1:10, 1:20, 1:50, 1:100 mà chữ in ra giấy luôn cao đều đúng 2.5 mm!' }
      ],
      steps: [
        'Bước 1: Nắm vững bộ thông số gốc tỷ lệ 1:1 (Text = 2.5, Arrow = 2.5, Offset from origin = 1.5, Extend = 1.5).',
        'Bước 2: Nhân đồng bộ qua thẻ Fit (Overall Scale) cho bản vẽ tỷ lệ 1:50 và 1:100.',
        'Bước 3: Thực hành ghi chú thích chi tiết (vd: "Vách kính cường lực 10mm", "Thép CT3 dày 8mm") bằng đường dẫn chú thích sạch, không cắt ngang nhau.'
      ],
      interactiveHint: 'Trong AutoCAD Lab, các kích thước DIM tự động áp dụng chuẩn đường gióng hở chân, mũi tên sắc nét và chữ số căn trên đường kích thước theo TCVN.',
      example: 'Một bản vẽ mặt bằng nhà tỷ lệ 1:100 có thêm hình trích chi tiết cầu thang tỷ lệ 1:20: ta dùng DimStyle <code>KT_1-100</code> (Fit = 100) cho mặt bằng và <code>KT_1-20</code> (Fit = 20) cho cầu thang → khi xếp lên cùng 1 tờ giấy A3, chữ kích thước ở cả hai hình đều cao bằng nhau chính xác 2.5 mm!',
      exercises: [
        { level: 'Cơ bản', task: 'So sánh 3 điểm khác biệt chính trong cấu hình DIMSTYLE giữa bản vẽ Cơ khí và bản vẽ Kiến trúc.' },
        { level: 'Trung bình', task: 'Nếu DimStyle gốc tỷ lệ 1:1 có Text Height = 2.5 mm, Arrow Size = 2.5 mm và ta đặt Fit Overall Scale = 20, thì trong Model Space kích thước thực tế của chữ số là bao nhiêu mm?' },
        { level: 'Nâng cao', task: 'Trình bày công dụng của tính năng Annotative Dimension khi cần in cùng một bản vẽ ra nhiều tỷ lệ khác nhau trên Layout.' }
      ],
      quizzes: [
        { q: 'Phím tắt chuẩn mở hộp thoại quản lý kiểu kích thước Dimension Style Manager là gì?', opts: ['DS', 'D', 'DIM', 'DM'], ans: 1, exp: 'D là phím tắt của lệnh DIMSTYLE (DS là Drafting Settings).' },
        { q: 'Trong bản vẽ Kiến trúc Việt Nam, đầu mút đường kích thước thường dùng ký hiệu nào?', opts: ['Mũi tên nhọn dài', 'Gạch xiên 45° (Architectural Tick / Oblique)', 'Hình vuông đặc', 'Không có đầu mút'], ans: 1, exp: 'Bản vẽ Kiến trúc dùng gạch xiên 45° (Architectural tick), còn Cơ khí dùng mũi tên đặc (Closed filled).' },
        { q: 'Trong hộp thoại Modify Dimension Style, mục "Use overall scale of" nằm ở thẻ (Tab) nào?', opts: ['Lines', 'Text', 'Fit', 'Tolerances'], ans: 2, exp: 'Mục Overall Scale nằm ở thẻ Fit — điều chỉnh tỷ lệ đồng bộ cho mọi thành phần hiển thị của đường kích thước.' },
        { q: 'Thông số "Offset from origin" trong thẻ Lines của DIMSTYLE quy định điều gì?', opts: ['Độ dài mũi tên', 'Khoảng hở nhỏ giữa điểm bắt trên vật thể và chân đường gióng kích thước', 'Cỡ chữ số', 'Độ dày nét in'], ans: 1, exp: 'Offset from origin tạo khe hở nhỏ (~1–2 mm trên giấy) giúp tách bạch đường gióng với nét bao vật thể.' },
        { q: 'Lệnh MLEADER (MLD) dùng để làm gì trên bản vẽ kỹ thuật?', opts: ['Đo chiều dài', 'Tạo đường dẫn có mũi tên/chấm tròn kèm văn bản chú thích vật liệu, cấu tạo hoặc đánh số chi tiết', 'Vẽ đường tròn nhiều lớp', 'Sao chép Layer'], ans: 1, exp: 'MLEADER chuyên tạo các chú thích dẫn hướng (Callout) gọn đẹp, chuyên nghiệp.' },
        { q: 'Nếu muốn ẩn các số 0 vô nghĩa ở cuối số thập phân (ví dụ hiển thị 50 thay vì 50.00, nhưng vẫn giữ 50.25), ta tích chọn mục nào trong thẻ Primary Units?', opts: ['Leading', 'Trailing (trong mục Zero suppression)', 'Scale factor', 'Round off'], ans: 1, exp: 'Tích Trailing trong Zero suppression giúp bỏ số 0 thừa sau dấu thập phân cho bản vẽ gọn sạch.' },
        { q: 'Khi kích thước bản vẽ hiển thị đúng giá trị thật 1:1 nhưng ta muốn phóng to kích thước chữ và mũi tên lên 50 lần để in tỷ lệ 1:50 (KHÔNG làm thay đổi giá trị đo), ta đổi ô nào?', opts: ['Scale factor ở thẻ Primary Units thành 50', 'Use overall scale of ở thẻ Fit thành 50', 'Dùng lệnh SCALE 50 lần vật thể', 'Precision thành 50'], ans: 1, exp: 'Overall scale (thẻ Fit) chỉ phóng to kích thước hiển thị (chữ, mũi tên), còn Scale factor (Primary Units) sẽ nhân sai giá trị đo lên 50 lần!' },
        { q: 'Lệnh DIMSPACE giúp giải quyết vấn đề thẩm mỹ nào trên bản vẽ?', opts: ['Tạo khoảng trống cho chữ', 'Sắp xếp khoảng cách giữa các đường kích thước song song đều nhau tăm tắp', 'Xóa đường kích thước bị trùng', 'Chuyển đổi mm sang m'], ans: 1, exp: 'DIMSPACE căn chỉnh khoảng cách đều giữa nhiều lớp đường kích thước song song.' },
        { q: 'Lệnh DIMBREAK có công dụng gì?', opts: ['Xóa bỏ đường kích thước', 'Tự động cắt một khoảng hở nhỏ sạch sẽ tại nơi đường gióng cắt qua đối tượng hoặc kích thước khác', 'Phá vỡ kích thước thành nét LINE rời', 'Ngắt dòng chữ'], ans: 1, exp: 'DIMBREAK tạo vết ngắt thông minh tại giao điểm mà vẫn giữ nguyên tính liên kết của đối tượng kích thước.' },
        { q: 'Chế độ kích thước "Annotative" có ưu điểm gì vượt trội khi trình bày nhiều Viewport tỷ lệ khác nhau trên Layout?', opts: ['Tự động co dãn chiều cao chữ và mũi tên sao cho mọi tỷ lệ đều in ra đúng 1 cỡ chữ thống nhất trên giấy', 'Tự động dịch chữ sang tiếng Anh', 'Không cần tạo Layer', 'Tự động tô vật liệu'], ans: 0, exp: 'Annotative tự động đồng bộ kích thước chữ/mũi tên theo từng tỷ lệ Viewport trên Layout.' }
      ],
      summary: 'Làm chủ DIMSTYLE (D) đặc biệt là thẻ Fit (Overall Scale) cùng MLEADER (MLD), DIMSPACE và DIMBREAK là bước quyết định giúp bản vẽ kỹ thuật đạt độ tinh tế và chuẩn mực xuất bản.'
    },

    // ==================== CHƯƠNG 7 ====================
    {
      id: 25, chapterId: 7, title: 'Bài 25. Tô vật liệu bằng HATCH',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'sec-hatch',
      objectives: [
        'Hiểu bản chất và vai trò của lệnh HATCH (H) để biểu diễn vật liệu bị cắt (kim loại, bê tông, tường gạch, gỗ, kính, đất tự nhiên).',
        'Sử dụng thành thạo hai phương pháp chọn vùng tô: Pick Points (chọn vùng kín) và Select Objects (chọn đường bao kín).',
        'Điều chỉnh chính xác Mẫu tô (Pattern), Tỷ lệ (Scale), Góc xoay (Angle) và xử lý nhanh lỗi vùng hở (Boundary not closed).'
      ],
      coreKnowledge: [
        '<strong>Các mẫu HATCH tiêu chuẩn công nghiệp thường dùng nhất:</strong><br/>• <code>ANSI31</code>: Gạch xiên đều 45° — dùng cho <strong>Kim loại, Thép, Gang</strong> (cơ khí) và tường gạch cắt (kiến trúc).<br/>• <code>ANSI37</code>: Gạch chéo ô lưới 45° — dùng cho <strong>Nhựa, Phi kim, Đồng/Hợp kim màu</strong>.<br/>• <code>AR-CONC</code>: Hạt tam giác + chấm — dùng cho <strong>Bê tông cốt thép</strong>.<br/>• <code>AR-BRSTD</code>: Viên gạch xây — dùng cho <strong>Mặt đứng tường gạch</strong>.<br/>• <code>SOLID</code>: Tô màu đặc — dùng cho <strong>Cột bê tông đen, ký hiệu tường cắt hoặc nền nhấn</strong>.',
        '<strong>Chỉnh Scale và Angle của HATCH:</strong> Nếu mẫu tô quá dày (đen kịt) → tăng <code>Scale</code> (vd từ 1 lên 10 hoặc 50); nếu quá thưa (không thấy vạch nào) → giảm <code>Scale</code> (vd 0.2). Khi 2 chi tiết kim loại lắp ghép sát nhau trên bản vẽ lắp, ta phải đổi <strong>góc xoay ngược chiều nhau</strong> (chi tiết 1: Angle = 0° tương ứng 45°, chi tiết 2: Angle = 90° tương ứng 135°) hoặc đổi độ dày thưa để phân biệt rõ 2 chi tiết!',
        '<strong>Xử lý lỗi không tô được HATCH:</strong> Luôn đảm bảo toàn bộ biên dạng kín nằm trọn trong màn hình nhìn thấy; nếu có khe hở nhỏ, tăng giá trị <code>Gap Tolerance</code> hoặc kiểm tra đóng kín các đỉnh bằng OSNAP.'
      ],
      commands: [
        { cmd: 'HATCH', alias: 'H', desc: 'Tô ký hiệu vật liệu hoặc màu đặc vào vùng khép kín' },
        { cmd: 'HATCHEDIT', alias: 'HE', desc: 'Chỉnh sửa mẫu tô, tỷ lệ, góc xoay của vùng Hatch đã tạo' },
        { cmd: 'GRADIENT', alias: 'GD', desc: 'Tô chuyển sắc màu (dùng cho diễn họa mặt đứng, kính, bầu trời)' },
        { cmd: 'BOUNDARY', alias: 'BO', desc: 'Tạo tự động một đường Polyline khép kín bao quanh vùng kín được click' }
      ],
      syntaxDetails: [
        { cmd: 'HATCH (H) chuẩn', syntax: 'Command: H ↵ → Chọn Pattern (ANSI31 / SOLID / AR-CONC) → Đặt Scale & Angle → Click vào bên trong vùng kín (Pick internal point) → Enter', detail: 'Nên bật tùy chọn <strong>Associative</strong> (liên kết): khi bạn kéo rộng biên dạng tường/chi tiết, vùng Hatch tự động giãn theo!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ một hình chữ nhật 120×80 mm có 1 lỗ tròn R20 ở giữa.',
        'Bước 2: Chọn công cụ <strong>HATCH (H)</strong>, chọn mẫu tô <code>ANSI31</code> (gạch xiên 45° kim loại) và Layer <code>Mat_Cat</code>.',
        'Bước 3: Click vào vùng hình chữ nhật (hoặc chọn đối tượng kín) để tô vật liệu kim loại bị cắt, quan sát nét gạch xiên mảnh sắc nét.',
        'Bước 4: Thử đổi sang mẫu <code>ANSI37</code> (ô chéo) hoặc <code>SOLID</code> để so sánh.'
      ],
      interactiveHint: 'AutoCAD Lab hỗ trợ trực tiếp công cụ HATCH với 4 mẫu kỹ thuật phổ biến (ANSI31, ANSI37, BRICK, SOLID) và tự động giữ lỗ trống!',
      example: 'Trên mặt cắt ngang một bức tường xây gạch có cột bê tông ở giữa: cột bê tông tô mẫu <code>AR-CONC</code> (hoặc <code>SOLID</code> xám đậm), tường gạch tô <code>ANSI31</code>, còn lớp nền đất bên dưới tô mẫu <code>EARTH</code> — nhìn vào mặt cắt kỹ sư nhận diện tức thì cấu tạo từng lớp vật liệu.',
      exercises: [
        { level: 'Cơ bản', task: 'Trên AutoCAD Lab, vẽ 3 hình vuông cạnh 50 mm cạnh nhau và tô lần lượt 3 mẫu HATCH: ANSI31, ANSI37 và SOLID.' },
        { level: 'Trung bình', task: 'Vẽ mặt cắt một ống thép tròn rỗng (đường tròn ngoài R40, lỗ trong R25) và tô HATCH ANSI31 cho phần thành ống.' },
        { level: 'Nâng cao', task: 'Nêu 3 nguyên nhân phổ biến nhất khiến lệnh HATCH báo lỗi không tìm thấy vùng kín và cách khắc phục tương ứng.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh tô vật liệu mặt cắt HATCH là gì?', opts: ['HA', 'H', 'HT', 'HC'], ans: 1, exp: 'H là phím tắt chuẩn của lệnh HATCH.' },
        { q: 'Mẫu HATCH nào là tiêu chuẩn phổ biến nhất để biểu diễn mặt cắt của KIM LOẠI (thép, gang) theo góc nghiêng 45°?', opts: ['SOLID', 'ANSI31', 'AR-CONC', 'GRASS'], ans: 1, exp: 'ANSI31 gồm các đường song song nghiêng 45° là mẫu chuẩn cho mặt cắt kim loại.' },
        { q: 'Mẫu HATCH nào thường được dùng để biểu diễn vật liệu BÊ TÔNG (Concrete) trên mặt cắt xây dựng?', opts: ['ANSI31', 'AR-CONC', 'AR-ROOF', 'NET'], ans: 1, exp: 'AR-CONC (Architectural Concrete) gồm các hạt đá tam giác và chấm cát đặc trưng của bê tông.' },
        { q: 'Khi hai chi tiết kim loại tiếp xúc lắp ghép với nhau trên cùng một hình cắt, ta cần đặt nét gạch HATCH như thế nào?', opts: ['Giống hệt nhau cả góc lẫn khoảng cách', 'Đổi chiều nghiêng ngược nhau (45° và 135°) hoặc thay đổi độ dày thưa để phân biệt rõ 2 chi tiết', 'Chỉ tô 1 chi tiết còn chi tiết kia để trắng', 'Tô đặc màu đen cả hai'], ans: 1, exp: 'Theo TCVN 7-1, hai chi tiết ghép sát nhau phải gạch mặt cắt ngược chiều nhau hoặc khác bước gạch để không nhầm thành 1 khối liền.' },
        { q: 'Nếu vùng vừa tô HATCH hiển thị đen đặc kịt như tô màu SOLID mặc dù bạn chọn mẫu ANSI31, ta cần điều chỉnh thông số nào?', opts: ['Đổi sang Layer 0', 'Tăng giá trị Hatch Scale (tỷ lệ mẫu tô) lên lớn hơn', 'Giảm Scale về 0.001', 'Xoay bản vẽ 90°'], ans: 1, exp: 'Các vạch bị quá sát nhau gây hiện tượng đặc kịt — tăng Scale sẽ làm các vạch giãn thưa ra rõ ràng.' },
        { q: 'Tính năng "Associative" (Liên kết) của HATCH có lợi ích gì?', opts: ['Tự động cập nhật vùng tô khi bạn kéo dãn hoặc thay đổi kích thước đường bao', 'Tự động tính khối lượng vật liệu', 'Giảm dung lượng bản vẽ 10 lần', 'Không cần đường bao kín'], ans: 0, exp: 'Hatch liên kết (Associative) sẽ tự động co giãn ôm khít theo biên dạng khi bạn dùng STRETCH hoặc thay đổi bán kính.' },
        { q: 'Nếu muốn tô HATCH một vùng kín có khe hở nhỏ 1 mm chưa kịp nối khít, tùy chọn nào trong bảng HATCH cho phép bỏ qua khe hở đó?', opts: ['Angle', 'Gap Tolerance', 'Transparency', 'Origin'], ans: 1, exp: 'Gap Tolerance cho phép AutoCAD tự coi những khe hở nhỏ hơn giá trị cài đặt là biên kín.' },
        { q: 'Lệnh HATCH luôn nên được vẽ trên loại nét có độ dày như thế nào theo TCVN?', opts: ['Nét liền đậm 0.5 mm', 'Nét liền mảnh 0.13 – 0.18 mm', 'Nét đứt', 'Nét chấm gạch'], ans: 1, exp: 'Nét gạch mặt cắt luôn là nét liền mảnh để làm nổi bật đường bao đậm của vật thể.' },
        { q: 'Lệnh BOUNDARY (BO) có tác dụng hữu ích gì liên quan đến vùng kín?', opts: ['Xóa toàn bộ HATCH', 'Tự động tạo ra một đường Polyline khép kín bao quanh vùng trống khi bạn click vào bên trong (rất tiện tính diện tích hoặc dựng 3D)', 'Tạo khung tên', 'Mở bảng màu'], ans: 1, exp: 'BO tạo nhanh Polyline kín từ tập hợp nhiều nét giao nhau bất kỳ.' },
        { q: 'Để chỉnh sửa mẫu tô hoặc tỷ lệ của một vùng HATCH đã tạo xong, ta dùng cách nào nhanh nhất?', opts: ['Nhấp đúp vào vùng Hatch (hoặc lệnh HE – HATCHEDIT)', 'Xóa bản vẽ làm lại', 'Dùng lệnh TRIM', 'Dùng lệnh OFFSET'], ans: 0, exp: 'Nhấp đúp vào vùng Hatch hoặc gõ HE mở ngay giao diện chỉnh sửa Pattern, Scale, Angle, Transparency.' }
      ],
      summary: 'HATCH (H) trực quan hóa vật liệu bị cắt trên bản vẽ. Làm chủ ANSI31, ANSI37, AR-CONC, SOLID, điều chỉnh Scale/Angle phù hợp và đảm bảo biên kín + Associative.'
    },
    {
      id: 26, chapterId: 7, title: 'Bài 26. Hình cắt và mặt cắt',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'sec-views',
      objectives: [
        'Phân biệt rạch ròi sự khác nhau giữa MẶT CẮT (Section) và HÌNH CẮT (Sectional View) theo TCVN 8-40.',
        'Nhận diện và áp dụng đúng 4 loại hình cắt phổ biến: Hình cắt toàn phần, Hình cắt bán phần (một nửa), Hình cắt cục bộ và Hình cắt bậc.',
        'Nắm vững quy tắc ghi ký hiệu vị trí mặt phẳng cắt (A–A, B–B) và những chi tiết KHÔNG ĐƯỢC gạch mặt cắt khi cắt dọc (gân tăng cứng, trục đặc, bu-lông, nan hoa).'
      ],
      coreKnowledge: [
        '<strong>Phân biệt Mặt cắt vs Hình cắt (Rất hay nhầm!):</strong><br/>• <strong>Mặt cắt:</strong> Chỉ biểu diễn duy nhất phần vật thể <em>nằm trực tiếp trên mặt phẳng cắt</em> (ví dụ mặt cắt ngang chữ I của dầm thép, mặt cắt rãnh then trên trục). Gồm mặt cắt rời và mặt cắt chập.<br/>• <strong>Hình cắt:</strong> Biểu diễn phần vật thể nằm trên mặt phẳng cắt <strong>CỘNG THÊM</strong> các phần nhìn thấy nằm phía sau mặt phẳng cắt! Mục đích chính là biến các nét khuất (nét đứt) rắc rối bên trong thành nét thấy rõ ràng dễ ghi kích thước.',
        '<strong>Các loại hình cắt chủ yếu:</strong><br/>1) <em>Hình cắt toàn phần:</em> Cắt xuyên suốt cả vật thể (phổ biến với chi tiết không đối xứng hoặc nhiều lỗ trong).<br/>2) <em>Hình cắt bán phần (nửa hình chiếu – nửa hình cắt):</em> Dùng cho vật thể <strong>đối xứng</strong>, ngăn cách bởi trục đối xứng nét chấm gạch mảnh (phần hình cắt đặt bên phải hoặc phía dưới trục).<br/>3) <em>Hình cắt cục bộ:</em> Chỉ cắt khoét một vùng nhỏ để lộ lỗ ren/rãnh then, giới hạn bằng nét lượn sóng mảnh (SPLINE).<br/>4) <em>Hình cắt bậc:</em> Dùng nhiều mặt phẳng cắt song song để đi qua nhiều lỗ nằm lệch hàng nhau.',
        '<strong>Ngoại lệ quan trọng TCVN:</strong> Khi mặt phẳng cắt đi <strong>dọc theo trục</strong> của các chi tiết đặc như <em>bu-lông, đai ốc, chốt, trục đặc, bi, gân tăng cứng thành mỏng</em> → ta vẽ chúng như <strong>không bị cắt (KHÔNG gạch HATCH)</strong> để tránh hiểu nhầm chi tiết mỏng thành khối đặc nặng!'
      ],
      commands: [
        { cmd: 'SPLINE', alias: 'SPL', desc: 'Vẽ nét lượn sóng mảnh giới hạn hình cắt cục bộ' },
        { cmd: 'HATCH', alias: 'H', desc: 'Tô gạch mặt cắt phần vật liệu bị mặt phẳng cắt đi qua' },
        { cmd: 'PLINE (Width)', alias: 'PL', desc: 'Vẽ cặp nét cắt đậm ở hai đầu và mũi tên chỉ hướng chiếu mặt phẳng cắt A–A' }
      ],
      syntaxDetails: [
        { cmd: 'Vẽ ký hiệu vết mặt phẳng cắt A–A', syntax: '2 nét đậm (dài 8–12 mm, rộng 0.7–1.0 mm) ở hai đầu mặt cắt + mũi tên vuông góc chỉ hướng nhìn + chữ hoa A (cao 5–7 mm) → Tên hình cắt ghi phía trên: A–A', detail: 'Nếu mặt phẳng cắt trùng đúng mặt phẳng đối xứng của vật thể thì được phép lược bỏ ký hiệu vết cắt.' }
      ],
      steps: [
        'Bước 1: Phân tích một chi tiết ống bích đối xứng có lỗ bậc bên trong.',
        'Bước 2: Vẽ nửa bên trái là hình chiếu ngoài (không vẽ nét khuất thừa), nửa bên phải là hình cắt dọc để lộ rõ bậc lỗ bên trong.',
        'Bước 3: Ngăn cách hai nửa bằng đường trục đối xứng nét chấm gạch mảnh (<code>Net_Tam</code>).',
        'Bước 4: Tô <code>HATCH ANSI31</code> vào đúng phần thành vật liệu bị cắt ở nửa bên phải.'
      ],
      interactiveHint: 'Hãy dùng AutoCAD Lab với Layer Net_Dam, Net_Tam và công cụ HATCH ANSI31 để vẽ hình cắt bán phần cho một bạc lót có lỗ bậc!',
      example: 'Bản vẽ vỏ hộp giảm tốc có nhiều bu-lông, ổ bi và trục răng bên trong: kỹ sư sử dụng hình cắt toàn phần đi qua đường tâm trục để thấy rõ kết cấu bên trong, trong đó phần vỏ hộp bị cắt được tô gạch HATCH, còn trục thép đặc và bu-lông cắt dọc được để trắng không tô HATCH đúng chuẩn TCVN.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ mặt cắt ngang rời của một đoạn trục tròn Ø40 có rãnh then rộng 12 mm sâu 5 mm trên AutoCAD Lab và tô HATCH ANSI31.' },
        { level: 'Trung bình', task: 'Vẽ hình cắt toàn phần của một cốc trụ rỗng (đường kính ngoài 60 mm, cao 70 mm, lỗ trong Ø40 sâu 55 mm) trên AutoCAD Lab.' },
        { level: 'Nâng cao', task: 'Giải thích tại sao trên hình cắt bán phần (nửa hình chiếu – nửa hình cắt) của chi tiết đối xứng, người ta thường KHÔNG vẽ nét đứt bên phía nửa hình chiếu.' }
      ],
      quizzes: [
        { q: 'Sự khác nhau cốt lõi giữa Hình cắt và Mặt cắt là gì?', opts: ['Không có gì khác nhau', 'Mặt cắt chỉ vẽ phần nằm trên mặt phẳng cắt; Hình cắt vẽ cả phần nằm trên mặt phẳng cắt lẫn phần nhìn thấy phía sau nó', 'Mặt cắt lớn hơn hình cắt', 'Hình cắt không cần tô HATCH'], ans: 1, exp: 'Hình cắt = Mặt cắt + các đường bao nhìn thấy nằm ở phía sau mặt phẳng cắt.' },
        { q: 'Loại hình cắt nào kết hợp 50% hình chiếu ngoài và 50% hình cắt, chuyên dùng cho vật thể có tính đối xứng?', opts: ['Hình cắt toàn phần', 'Hình cắt bán phần (nửa hình chiếu – nửa hình cắt)', 'Hình cắt cục bộ', 'Hình cắt xoay'], ans: 1, exp: 'Hình cắt bán phần vừa thể hiện được hình dáng bên ngoài vừa lộ rõ cấu tạo bên trong của vật thể đối xứng.' },
        { q: 'Đường ranh giới ngăn cách giữa phần hình chiếu và phần hình cắt trên hình cắt bán phần là nét gì?', opts: ['Nét liền đậm', 'Nét gạch chấm mảnh (đường trục đối xứng)', 'Nét lượn sóng', 'Nét đứt'], ans: 1, exp: 'Đường trục đối xứng (nét chấm gạch mảnh) đóng vai trò đường phân cách giữa nửa hình chiếu và nửa hình cắt.' },
        { q: 'Ranh giới của một HÌNH CẮT CỤC BỘ được vẽ bằng loại nét nào?', opts: ['Nét liền đậm thẳng', 'Nét lượn sóng mảnh (vẽ bằng SPLINE)', 'Nét chấm gạch', 'Nét đứt'], ans: 1, exp: 'Hình cắt cục bộ luôn giới hạn bằng nét lượn sóng mảnh không trùng với bất kỳ đường bao nào của vật thể.' },
        { q: 'Khi mặt phẳng cắt đi DỌC theo chiều dài của một gân tăng cứng thành mỏng hoặc trục đặc, ta xử lý nét HATCH như thế nào?', opts: ['Tô HATCH đậm đặc', 'KHÔNG gạch HATCH (vẽ như không bị cắt)', 'Tô HATCH chéo 90°', 'Xóa bỏ chi tiết đó'], ans: 1, exp: 'Theo quy ước TCVN, gân tăng cứng, nan hoa, trục đặc, bu-lông khi bị cắt dọc đều không gạch mặt cắt để tránh gây hiểu nhầm thành khối đặc.' },
        { q: 'Hình cắt sử dụng hai hay nhiều mặt phẳng cắt song song nhau để cắt qua nhiều lỗ không thẳng hàng gọi là gì?', opts: ['Hình cắt đơn giản', 'Hình cắt bậc', 'Hình cắt cục bộ', 'Mặt cắt chập'], ans: 1, exp: 'Hình cắt bậc dùng các mặt phẳng cắt song song chuyển bậc vuông góc để đi qua nhiều lỗ lệch hàng.' },
        { q: 'Trên hình cắt bán phần có trục đối xứng thẳng đứng, theo quy chuẩn TCVN phần hình cắt thường được đặt ở phía nào?', opts: ['Bên trái trục', 'Bên phải trục đối xứng', 'Phía trên trục', 'Đặt tùy ý không quy tắc'], ans: 1, exp: 'Quy ước TCVN: với trục đứng, nửa hình cắt đặt bên phải; với trục ngang, nửa hình cắt đặt phía dưới.' },
        { q: 'Ký hiệu vết mặt phẳng cắt ở hai đầu được vẽ bằng loại nét nào?', opts: ['Nét liền mảnh', 'Nét cắt rất đậm (dày gấp 1.5–2 lần nét đậm) kèm mũi tên chỉ hướng chiếu và chữ in hoa (vd: A–A)', 'Nét chấm chấm', 'Nét lượn sóng'], ans: 1, exp: 'Hai đoạn nét cắt đậm kèm mũi tên và chữ in hoa A–A xác định rõ vị trí cắt và hướng quan sát.' },
        { q: 'Mặt cắt được vẽ đặt ngay chồng lên bên trong hình chiếu tương ứng (với đường bao nét liền mảnh) gọi là gì?', opts: ['Mặt cắt rời', 'Mặt cắt chập', 'Hình cắt bậc', 'Hình trích'], ans: 1, exp: 'Mặt cắt chập đặt trực tiếp lên hình chiếu, đường bao vẽ bằng nét liền mảnh để không lẫn với cạnh chi tiết.' },
        { q: 'Mục đích chính của việc sử dụng hình cắt trong bản vẽ cơ khí và kiến trúc là gì?', opts: ['Trang trí cho bản vẽ nhiều màu hơn', 'Thể hiện rõ ràng cấu tạo bên trong (lỗ, rãnh, chiều cao tầng, cấu tạo sàn) mà không cần dùng nhiều nét đứt rối mắt', 'Giảm kích thước vật thể', 'Bỏ qua không cần ghi kích thước'], ans: 1, exp: 'Hình cắt thay thế các nét khuất chồng chéo bên trong bằng nét thấy sắc nét, cho phép ghi kích thước chính xác.' }
      ],
      summary: 'Phân biệt chính xác Mặt cắt (chỉ phần trên mặt phẳng cắt) và Hình cắt (mặt cắt + phần thấy phía sau). Áp dụng linh hoạt hình cắt toàn phần, bán phần, cục bộ, bậc và nhớ ngoại lệ không gạch HATCH trục đặc/gân dọc.'
    },
    {
      id: 27, chapterId: 7, title: 'Bài 27. Ký hiệu kỹ thuật trên bản vẽ',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'sec-symbols',
      objectives: [
        'Đọc và vẽ đúng các ký hiệu kỹ thuật cơ bản trong Cơ khí: Độ nhám bề mặt (Ra, Rz), Dung sai kích thước (H7/g6, ±0.05), Dung sai hình học (độ đồng tâm, độ vuông góc, độ phẳng) và Ký hiệu mối hàn.',
        'Đọc và vẽ đúng các ký hiệu kỹ thuật trong Kiến trúc – Xây dựng: Ký hiệu cốt cao độ (±0.000), Ký hiệu hướng Bắc, Ký hiệu trục định vị (1, 2, A, B), Ký hiệu cửa đi/cửa sổ.',
        'Sử dụng công cụ <code>TOLERANCE</code> (TOL) trong AutoCAD để tạo khung dung sai hình học chuẩn ISO.'
      ],
      coreKnowledge: [
        '<strong>1. Ký hiệu Cơ khí cốt lõi:</strong><br/>• <strong>Độ nhám bề mặt (Surface Roughness):</strong> Hình dấu tích chữ V lệch góc 60° (có gạch ngang đóng tam giác nếu bắt buộc cắt gọt phoi) kèm chỉ số <code>Ra 1.6</code>, <code>Ra 3.2</code> (µm — số càng nhỏ bề mặt càng bóng mịn!).<br/>• <strong>Dung sai kích thước:</strong> Ví dụ <code>Ø30 H7</code> (lỗ lắp ghép chuẩn), <code>Ø30 ±0.02</code> (giới hạn cho phép từ 29.98 đến 30.02 mm).<br/>• <strong>Dung sai hình học (GD&T – Lệnh <code>TOLERANCE</code>):</strong> Khung chữ nhật 2–3 ô chứa ký hiệu độ phẳng (▱), độ song song (∥), độ vuông góc (⊥), độ đồng tâm (◎), giá trị dung sai (vd: 0.02) và mặt chuẩn (A).<br/>• <strong>Ký hiệu mối hàn:</strong> Mũi tên dẫn chỉ vào mối ghép + ký hiệu tam giác (hàn góc), chữ V (hàn giáp mối) và chiều cao chân hàn (vd: K = 5 mm).',
        '<strong>2. Ký hiệu Kiến trúc cốt lõi:</strong><br/>• <strong>Cốt cao độ (Elevation):</strong> Tam giác nửa đen nửa trắng đặt trên đường ngang kèm số mét 3 chữ số thập phân (vd: <code>±0.000</code> là nền tầng 1, <code>+3.600</code> là sàn tầng 2, <code>-0.450</code> là sân vườn).<br/>• <strong>Trục định vị:</strong> Vòng tròn Ø8–10 mm trên giấy; số <code>1, 2, 3...</code> đánh từ trái sang phải, chữ <code>A, B, C...</code> đánh từ dưới lên trên.'
      ],
      commands: [
        { cmd: 'TOLERANCE', alias: 'TOL', desc: 'Mở hộp thoại Geometric Tolerance tạo khung dung sai hình học chuẩn GD&T' },
        { cmd: 'MLEADER', alias: 'MLD', desc: 'Tạo mũi tên dẫn kèm ký hiệu mối hàn hoặc ghi chú kỹ thuật' },
        { cmd: 'DIMOVERRIDE', alias: 'DOR', desc: 'Ghi đè nhanh dung sai giới hạn cho một kích thước cụ thể' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo khung dung sai hình học bằng TOL', syntax: 'Command: TOL ↵ → Chọn ký hiệu Sym (⊥ vuông góc / ∥ song song / ◎ đồng tâm) → Nhập Tolerance 1: 0.02 → Nhập Datum 1: A → OK', detail: 'Tạo khung dung sai hình học hoàn toàn chuẩn ISO 1101 để nối với MLEADER.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, vẽ 1 ký hiệu cốt cao độ kiến trúc (tam giác vuông cân nửa tô đặc SOLID + đường ngang + nhãn TEXT <code>±0.000</code>).',
        'Bước 2: Vẽ 1 ký hiệu độ nhám bề mặt cơ khí (2 đoạn LINE tạo góc 60° + gạch đóng trên + nhãn <code>Ra 1.6</code>).',
        'Bước 3: Vẽ ký hiệu vòng tròn lưới trục kiến trúc (Circle R10 + TEXT căn giữa số 1, 2, A, B).'
      ],
      interactiveHint: 'Bạn có thể vẽ sẵn bộ ký hiệu cốt cao độ, trục định vị và độ nhám trong AutoCAD Lab rồi lưu thành thư viện tái sử dụng!',
      example: 'Trên bản vẽ một trục thép có cổ trục lắp vòng bi: ghi <code>Ø25 k6</code> kèm độ nhám <code>Ra 0.8</code> và khung dung sai độ đồng tâm <code>◎ 0.01 A</code> — người thợ tiện/mài CNC nhìn vào biết chính xác cần mài tinh cổ trục đạt sai lệch dưới 10 micromét!',
      exercises: [
        { level: 'Cơ bản', task: 'Giải thích ý nghĩa của 4 ký hiệu: Ø40 ±0.05, Ra 1.6, +3.600 (kiến trúc) và ⊥ 0.02 A.' },
        { level: 'Trung bình', task: 'Trên AutoCAD Lab, dựng chuẩn xác ký hiệu cốt cao độ (±0.000) và ký hiệu trục định vị (vòng tròn trục 1, 2, A, B).' },
        { level: 'Nâng cao', task: 'So sánh ý nghĩa kỹ thuật giữa ký hiệu độ nhám hình chữ V mở (không gạch ngang) và hình tam giác kín (có gạch ngang).' }
      ],
      quizzes: [
        { q: 'Lệnh nào trong AutoCAD dùng để tạo khung ký hiệu dung sai hình học và vị trí (độ vuông góc, song song, đồng tâm)?', opts: ['DIMSTYLE', 'TOLERANCE (TOL)', 'HATCH', 'LIMITS'], ans: 1, exp: 'Lệnh TOLERANCE (TOL) mở hộp thoại Geometric Tolerance chuẩn quốc tế.' },
        { q: 'Giá trị độ nhám bề mặt Ra 0.8 và Ra 6.3 thì bề mặt nào bóng mịn hơn (yêu cầu gia công tinh hơn)?', opts: ['Ra 6.3 mịn hơn', 'Ra 0.8 mịn hơn nhiều (giá trị Ra càng nhỏ, độ nhấp nhô càng bé)', 'Hai bề mặt mịn như nhau', 'Không so sánh được'], ans: 1, exp: 'Ra là sai lệch trung bình số học của profin bề mặt (µm), nên Ra càng nhỏ thì bề mặt càng nhẵn bóng.' },
        { q: 'Kích thước ghi Ø50 ±0.05 có nghĩa là kích thước chế tạo hợp lệ nằm trong khoảng nào?', opts: ['Từ 45.00 đến 55.00 mm', 'Từ 49.95 đến 50.05 mm', 'Đúng duy nhất 50.00 mm', 'Từ 49.50 đến 50.50 mm'], ans: 1, exp: '50 - 0.05 = 49.95 mm và 50 + 0.05 = 50.05 mm.' },
        { q: 'Trong bản vẽ Kiến trúc, ký hiệu cốt cao độ "±0.000" thường quy ước đặt ở vị trí nào của ngôi nhà?', opts: ['Đỉnh mái nhà', 'Mặt nền hoàn thiện tầng 1 (tầng trệt)', 'Đáy móng nhà', 'Mặt đường ngoài phố'], ans: 1, exp: 'Quy ước kiến trúc chuẩn đặt cốt chuẩn ±0.000 tại mặt sàn hoàn thiện tầng 1.' },
        { q: 'Ký hiệu dung sai hình học "⊥" (chữ T ngược) biểu thị yêu cầu kỹ thuật nào?', opts: ['Độ song song', 'Độ vuông góc', 'Độ tròn', 'Độ trụ'], ans: 1, exp: 'Ký hiệu ⊥ là độ vuông góc (Perpendicularity); ∥ là độ song song; ◎ là độ đồng tâm.' },
        { q: 'Ký hiệu dung sai hình học "◎" (hai vòng tròn đồng tâm) biểu thị yêu cầu gì?', opts: ['Độ phẳng', 'Độ đồng tâm (Concentricity)', 'Độ nhám', 'Mối hàn tròn'], ans: 1, exp: '◎ là ký hiệu chuẩn ISO cho độ đồng tâm giữa hai bề mặt tròn xoay.' },
        { q: 'Theo quy chuẩn vẽ lưới trục định vị kiến trúc, thứ tự đánh số 1, 2, 3... và chữ A, B, C... được quy ước như thế nào?', opts: ['Số 1, 2, 3 đánh từ trái sang phải; chữ A, B, C đánh từ dưới lên trên', 'Đánh ngẫu nhiên', 'Số đánh từ trên xuống dưới', 'Chỉ dùng số cho cả hai phương'], ans: 0, exp: 'Quy ước TCVN: trục đứng (phương X) đánh số 1, 2, 3 từ trái sang phải; trục ngang (phương Y) đánh chữ A, B, C từ dưới lên trên.' },
        { q: 'Trong ký hiệu độ nhám bề mặt, dấu tam giác kín (có gạch ngang nối đỉnh chữ V) có ý nghĩa gì?', opts: ['Bề mặt để thô không gia công', 'Bắt buộc phải gia công cắt gọt có bóc tách lớp vật liệu (tiện, phay, mài...)', 'Bề mặt phải sơn màu đỏ', 'Bề mặt làm bằng gỗ'], ans: 1, exp: 'Ký hiệu tam giác kín quy định bề mặt phải được gia công có bóc tách phoi vật liệu.' },
        { q: 'Trong ký hiệu lắp ghép tiêu chuẩn ISO (vd: Ø30 H7/g6), chữ cái viết HOA (H7) dùng để chỉ dung sai của bộ phận nào?', opts: ['Trục (Shaft)', 'Lỗ (Hole)', 'Bề mặt phẳng', 'Vòng đệm'], ans: 1, exp: 'Quy ước ISO luôn dùng chữ HOA (H7) cho LỖ và chữ thường (g6, k6) cho TRỤC.' },
        { q: 'Ký hiệu mũi tên hướng Bắc (North Arrow) trên bản vẽ mặt bằng kiến trúc có tác dụng gì?', opts: ['Chỉ hướng thoát hiểm', 'Xác định phương hướng công trình (hướng nắng, hướng gió chủ đạo) để bố trí không gian hợp lý', 'Chỉ hướng đặt máy in', 'Trang trí cho đẹp'], ans: 1, exp: 'Hướng Bắc giúp đánh giá bức xạ nắng hướng Tây, đón gió mát hướng Đông Nam khi thiết kế kiến trúc.' }
      ],
      summary: 'Ký hiệu kỹ thuật là "ngôn ngữ toàn cầu" của bản vẽ: Cơ khí cần vững độ nhám (Ra), dung sai (± / H7 / GD&T TOL) và mối hàn; Kiến trúc cần vững cốt cao độ (±0.000), lưới trục và hướng Bắc.'
    },
    {
      id: 28, chapterId: 7, title: 'Bài 28. Thực hành bản vẽ có mặt cắt',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'sec-practice',
      objectives: [
        'Vận dụng tổng hợp kỹ năng dựng hình chiếu, phân chia Layer, tô vật liệu HATCH, vẽ đường tâm và ghi đầy đủ kích thước + ký hiệu kỹ thuật.',
        'Hoàn thiện trọn vẹn một bản vẽ chi tiết có hình cắt (Gối đỡ / Mặt bích có lỗ bậc) đạt chuẩn TCVN.',
        'Biết cách tự rà soát (Checklist) phát hiện các lỗi sai thường gặp trên bản vẽ có mặt cắt.'
      ],
      coreKnowledge: [
        '<strong>Quy trình 6 bước thực hành dựng bản vẽ có hình cắt hoàn chỉnh:</strong><br/>1) <em>Chuẩn bị Layer:</em> Net_Dam, Net_Manh, Net_Khuat, Net_Tam, Mat_Cat, Kich_Thuoc.<br/>2) <em>Dựng đường tâm chuẩn</em> cho cả hình chiếu bằng và hình cắt đứng (gióng thẳng hàng tuyệt đối bằng XLINE/ORTHO).<br/>3) <em>Dựng hình chiếu bằng (nhìn từ trên xuống)</em> để xác định chính xác hình dáng ngoài và tâm các lỗ.<br/>4) <em>Gióng lên dựng hình cắt đứng</em>: phần cắt qua lỗ vẽ nét thấy (Net_Dam), phần vật liệu đặc bị cắt tạo thành các miền khép kín.<br/>5) <em>Tô HATCH ANSI31</em> trên Layer <code>Mat_Cat</code> vào đúng miền vật liệu bị cắt (kiểm tra kỹ: tuyệt đối không tô HATCH vào khoảng rỗng của lỗ!).<br/>6) <em>Ghi kích thước (DLI, DDI, DRA), ký hiệu độ nhám và điền khung tên.</em>',
        '<strong>Checklist 5 lỗi cần tránh khi kiểm tra bản vẽ mặt cắt:</strong> (1) Tô nhầm HATCH vào lòng lỗ rỗng; (2) Quên xóa nét đường tâm hoặc nét bao cắt ngang miền vật liệu đặc liền khối; (3) Vẽ thiếu nét thấy phía sau mặt phẳng cắt; (4) Chiều gạch mặt cắt của 1 chi tiết ở 2 hình cắt khác nhau bị ngược hướng nhau; (5) Quên ghi ký hiệu vết cắt A–A.'
      ],
      commands: [
        { cmd: 'XLINE', alias: 'XL', desc: 'Tạo đường gióng thẳng hàng giữa hình chiếu bằng và hình cắt đứng' },
        { cmd: 'HATCH', alias: 'H', desc: 'Tô gạch mặt cắt ANSI31 trên Layer Mat_Cat' },
        { cmd: 'DIMLINEAR / DDI', alias: 'DLI / DDI', desc: 'Ghi kích thước chiều cao bậc, độ sâu lỗ và đường kính lỗ trên hình cắt' }
      ],
      syntaxDetails: [
        { cmd: 'Kiểm tra tính nhất quán của nét gạch mặt cắt', syntax: 'Cùng 1 chi tiết trên mọi hình cắt phải có CÙNG góc nghiêng (45°) và CÙNG khoảng cách (Scale) nét HATCH', detail: 'Dùng lệnh <code>MA</code> (MATCHPROP) quét đồng bộ mọi vùng HATCH thuộc cùng một chi tiết!' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, dựng hình chiếu bằng của tấm mặt bích 140×90 mm bo góc R15, 1 lỗ lớn Ø40 ở tâm và 2 lỗ nhỏ Ø16 đối xứng.',
        'Bước 2: Gióng thẳng lên phía trên 120 mm, dựng hình cắt đứng dày 20 mm đi qua trục ngang của cả 3 lỗ.',
        'Bước 3: Tô HATCH ANSI31 vào 4 vùng thành kim loại bị cắt (để trắng 3 khoảng rỗng của 3 lỗ xuyên!).',
        'Bước 4: Ghi đủ kích thước chiều dày 20, đường kính Ø40, 2×Ø16 và khoảng cách tâm lỗ; xuất thử tệp PNG/SVG.'
      ],
      interactiveHint: 'Mở AutoCAD Lab, bật sẵn Bài thực hành #2 (Tấm bản mã cơ khí), hoàn thiện hình chiếu bằng rồi gióng thẳng lên vẽ thêm hình cắt đứng A–A có tô HATCH!',
      example: 'Bản vẽ chế tạo một mặt bích nối ống Ø120 dày 18 mm có gờ định vị cao 6 mm: nhờ hình cắt đứng A–A, người thợ tiện thấy ngay độ sâu lỗ bậc, góc vát mép 2×45° ở miệng lỗ và chiều dày mặt bích mà không có bất kỳ nét khuất nào gây nhầm lẫn.',
      exercises: [
        { level: 'Cơ bản', task: 'Dựng hình chiếu bằng và hình cắt đứng A–A cho tấm bích 120×80×15 mm có 1 lỗ xuyên Ø30 ở chính giữa trên AutoCAD Lab.' },
        { level: 'Trung bình', task: 'Nâng cấp bài tập trên thành lỗ bậc (miệng trên Ø44 sâu 6 mm để giấu đầu bu-lông, lỗ xuyên dưới Ø30).' },
        { level: 'Nâng cao', task: 'Xuất bản vẽ hoàn chỉnh gồm hình chiếu + hình cắt + kích thước + khung tên ra định dạng SVG và DXF từ AutoCAD Lab.' }
      ],
      quizzes: [
        { q: 'Khi vẽ hình cắt đi qua một lỗ khoan xuyên suốt trong khối thép, phần khoảng không bên trong lỗ được xử lý như thế nào?', opts: ['Tô HATCH đậm hơn', 'Để trắng (không tô HATCH) và vẽ nét thấy cho hai cạnh thành lỗ', 'Xóa bỏ hai cạnh lỗ', 'Tô màu đen đặc'], ans: 1, exp: 'Mặt phẳng cắt chỉ gặp không khí bên trong lỗ nên lòng lỗ để trắng hoàn toàn, không gạch HATCH.' },
        { q: 'Các vùng mặt cắt thuộc CÙNG MỘT chi tiết trên một bản vẽ phải tuân thủ quy tắc HATCH nào?', opts: ['Tô góc nghiêng khác nhau cho sinh động', 'Phải có cùng góc nghiêng (thường 45°) và cùng khoảng cách nét gạch (Scale)', 'Vùng lớn tô đặc, vùng nhỏ tô gạch', 'Không có quy định'], ans: 1, exp: 'Mọi miền cắt thuộc cùng 1 chi tiết phải đồng nhất hoàn toàn về góc nghiêng và bước gạch HATCH.' },
        { q: 'Để đảm bảo hình cắt đứng thẳng hàng tuyệt đối theo phương dọc với hình chiếu bằng phía dưới, ta nên dùng công cụ hỗ trợ nào?', opts: ['Ước lượng bằng mắt', 'Đường gióng XLINE thẳng đứng (XL → V) hoặc chế độ OTRACK (F11)', 'Dùng lệnh ROTATE', 'Dùng lệnh SCALE'], ans: 1, exp: 'XLINE thẳng đứng hoặc OTRACK đảm bảo các cạnh và tâm lỗ giữa hai hình chiếu thẳng hàng với sai số 0.' },
        { q: 'Trên hình cắt đứng đi qua tâm của một khối tròn xoay có lỗ trụ, ta ghi đường kính lỗ Ø30 ở đâu là rõ ràng nhất?', opts: ['Ghi trực tiếp trên hình cắt đứng kèm ký hiệu Ø phía trước số 30', 'Không được ghi trên hình cắt', 'Chỉ được ghi bán kính', 'Ghi bên ngoài khung tên'], ans: 0, exp: 'Ghi kích thước đường kính lỗ bậc, chiều sâu lỗ trên hình cắt đứng rất trực quan vì thấy rõ cả chiều sâu lẫn đường kính.' },
        { q: 'Trong bản vẽ lắp, nếu mặt phẳng cắt đi qua một vùng không gian có 2 chi tiết kim loại khác nhau ghép sát nhau, làm sao người đọc phân biệt được ranh giới hai chi tiết?', opts: ['Tô cùng màu đỏ', 'Gạch HATCH ngược chiều nhau (45° và 135°) hoặc khác khoảng cách vạch giữa hai chi tiết', 'Vẽ thêm chữ phân cách', 'Chừa khoảng hở 5 mm'], ans: 1, exp: 'Đảo hướng gạch HATCH hoặc thay đổi tỷ lệ thưa/dày giúp tách biệt trực quan ngay lập tức các chi tiết ghép sát nhau.' },
        { q: 'Khi cắt ngang qua một chi tiết có lỗ ren (ví dụ lỗ ren M12), đường giới hạn chân ren bên ngoài được vẽ bằng nét gì?', opts: ['Nét liền đậm', 'Nét liền mảnh (và nét HATCH gạch xuyên qua nét mảnh tới chạm đường đỉnh ren nét đậm)', 'Nét đứt', 'Không vẽ'], ans: 1, exp: 'Quy ước vẽ ren chuẩn: đỉnh ren vẽ nét liền đậm, chân ren vẽ nét liền mảnh, nét gạch HATCH kéo dài xuyên qua nét mảnh tới sát nét đậm.' },
        { q: 'Lớp (Layer) nào nên được chọn trước khi tô các đường gạch mặt cắt HATCH?', opts: ['Layer Net_Dam (0.5 mm)', 'Layer Mat_Cat (nét liền mảnh 0.13 – 0.18 mm)', 'Layer Net_Khuat', 'Layer Defpoints'], ans: 1, exp: 'Đặt HATCH trên Layer Mat_Cat riêng biệt với nét mảnh giúp dễ ẩn/hiện và đạt độ tương phản chuẩn khi in.' },
        { q: 'Lỗi nào sau đây là SAI tiêu chuẩn bản vẽ kỹ thuật trên hình cắt?', opts: ['Vẽ nét liền đậm cắt ngang qua giữa vùng vật liệu liền khối không có bậc/rãnh', 'Đánh dấu tâm lỗ bằng nét chấm gạch mảnh', 'Ghi tên hình cắt A–A ở phía trên hình cắt', 'Đặt kích thước tổng ở lớp ngoài cùng'], ans: 0, exp: 'Vùng vật liệu liền khối bị cắt phải là một miền kín sạch, không có nét thừa cắt ngang vô lý.' },
        { q: 'Nếu chữ số kích thước buộc phải đặt đè lên bên trong vùng đang tô HATCH, ta cần làm gì để chữ dễ đọc?', opts: ['Xóa hết HATCH', 'Tự động tạo khoảng trống cắt nét HATCH xung quanh chữ (hoặc bật Background Mask)', 'Đổi chữ sang cỡ 1 mm', 'Viết chữ ra tờ giấy khác'], ans: 1, exp: 'Không bao giờ để nét HATCH chạy xuyên ngang đè lên chữ số kích thước.' },
        { q: 'Trước khi hoàn tất và xuất bản vẽ có mặt cắt, lệnh nào giúp đồng bộ nhanh mẫu HATCH từ vùng 1 sang vùng 2?', opts: ['COPY', 'MATCHPROP (MA)', 'OFFSET', 'MIRROR'], ans: 1, exp: 'MATCHPROP (MA) sao chép chính xác Pattern, Scale, Angle và Layer từ vùng Hatch chuẩn sang vùng khác.' }
      ],
      summary: 'Thực hành bản vẽ có mặt cắt giúp hợp nhất toàn bộ quy trình 2D: gióng hình chiếu chính xác → xác định miền vật liệu cắt → tô HATCH đồng nhất trên Layer mảnh → ghi kích thước rõ ràng không chồng chéo.'
    },

    // ==================== CHƯƠNG 8 ====================
    {
      id: 29, chapterId: 8, title: 'Bài 29. Tạo và sử dụng BLOCK',
      labMode: '2d', labPreset: 'ex-furniture', diagram: 'blk-create',
      objectives: [
        'Hiểu bản chất và 3 lợi ích to lớn của BLOCK (nhóm đối tượng thông minh): đồng bộ sửa 1 lần cập nhật hàng trăm bản sao, giảm mạnh dung lượng tệp và chuẩn hóa thư viện.',
        'Thành thạo lệnh tạo khối BLOCK (B) với 3 thông số bắt buộc: Name, Base Point (Điểm chèn) và Objects.',
        'Biết cách chỉnh sửa định nghĩa Block bằng Block Editor (BE) hoặc Refedit và quy tắc vàng về Layer 0 khi tạo Block.'
      ],
      coreKnowledge: [
        '<strong>BLOCK là gì? Tại sao kỹ sư CAD chuyên nghiệp luôn dùng BLOCK?</strong> Một chiếc ghế, một ổ cắm điện hay một bu-lông có thể gồm 15 nét vẽ rời. Khi đóng gói thành <strong>BLOCK</strong> (lệnh <code>B</code>), nó trở thành 1 thực thể duy nhất. Quan trọng nhất: nếu bạn chèn 50 chiếc ghế vào bản vẽ rồi khách hàng muốn đổi kiểu ghế — bạn chỉ cần <strong>sửa 1 Block duy nhất (Block Editor – BE)</strong> là <strong>cả 50 chiếc ghế tự động cập nhật đồng loạt trong 1 giây</strong>!',
        '<strong>3 thành phần bắt buộc khi tạo BLOCK (B):</strong><br/>1) <em>Name:</em> Đặt tên rõ nghĩa, không dấu (vd: <code>NT_GheVanPhong</code>, <code>KT_CuaDi_900</code>).<br/>2) <em>Base point (Điểm chèn – Cực kỳ quan trọng!):</em> Luôn bấm <em>Pick point</em> chọn vị trí lắp ghép hợp lý (vd: bản lề cửa, tâm bu-lông, giữa lưng tủ sát tường). Nếu quên chọn, AutoCAD để mặc định ở (0,0) khiến khi chèn Block bị bay rất xa con trỏ!<br/>3) <em>Objects:</em> Chọn các đối tượng cấu thành Block và chọn <em>Convert to block</em>.',
        '<strong>Quy tắc vàng Layer 0 trong BLOCK:</strong> Mọi nét vẽ bên trong một Block đa dụng nên vẽ trên <strong>Layer 0</strong> với màu/kiểu nét <strong>ByLayer</strong> (hoặc ByBlock). Khi đó, nếu bạn chèn Block vào Layer <code>Dien_ChieuSang</code> thì Block tự động mang màu của lớp điện; chèn vào Layer <code>Noi_That</code> nó tự mang màu nội thất!'
      ],
      commands: [
        { cmd: 'BLOCK', alias: 'B', desc: 'Tạo một định nghĩa Block nội bộ trong bản vẽ hiện hành' },
        { cmd: 'BEDIT', alias: 'BE', desc: 'Mở môi trường Block Editor để chỉnh sửa toàn bộ các bản sao của Block' },
        { cmd: 'REFEDIT', alias: 'REFEDIT', desc: 'Chỉnh sửa Block trực tiếp tại chỗ ngay trên nền bản vẽ' },
        { cmd: 'EXPLODE', alias: 'X', desc: 'Phá vỡ 1 bản sao Block trở lại thành các nét rời (không ảnh hưởng các bản sao khác)' },
        { cmd: 'BCOUNT', alias: 'BCOUNT', desc: 'Đếm thống kê tự động số lượng từng loại Block trên bản vẽ (Express Tools)' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo Block chuẩn bằng lệnh B', syntax: 'Vẽ đối tượng trên Layer 0 → Command: B ↵ → Đặt Name → Pick point (chọn Base point) → Select objects → Chọn "Convert to block" → OK', detail: 'Nhớ kiểm tra mục <em>Block unit</em> là <strong>Millimeters</strong> để chèn đúng kích thước.' }
      ],
      steps: [
        'Bước 1: Vẽ một bộ ký hiệu cửa đi rộng 900 mm (gồm cánh cửa + cung mở 90°) trên Layer 0.',
        'Bước 2: Chọn điểm bản lề làm Base Point để khi chèn chỉ cần chấm đúng vào mép tường.',
        'Bước 3: Đóng gói thành Block <code>CUA_DI_900</code>, sau đó nhân bản đặt vào 3 vị trí phòng khác nhau.',
        'Bước 4: Thử chỉnh sửa định nghĩa gốc (thêm ký hiệu tay nắm cửa) và thấy cả 3 cánh cửa cùng tự động có tay nắm!'
      ],
      interactiveHint: 'Trong AutoCAD Lab, mục Bài thực hành #4 (Cửa đi) và #5 (Nội thất) cho phép thực hành dựng các cụm đối tượng chuẩn để quản lý và nhân bản.',
      example: 'Trên một bản vẽ chung cư 20 tầng có 400 ổ cắm điện đôi: kỹ sư chỉ vẽ 1 Block <code>TB_OCamDoi</code> rồi chèn ra 400 vị trí. Không những file nhẹ đi 10 lần mà cuối dự án chỉ cần 1 lệnh <code>BCOUNT</code> là xuất ra ngay bảng thống kê chính xác đúng 400 ổ cắm để lập dự toán mua vật tư!',
      exercises: [
        { level: 'Cơ bản', task: 'Giải thích 3 lợi ích lớn nhất của việc dùng BLOCK thay vì chỉ dùng lệnh COPY đối tượng rời.' },
        { level: 'Trung bình', task: 'Trên AutoCAD Lab, vẽ 1 chiếc bàn học (120×60) và ghế (40×40), sau đó xác định đâu là Base Point tốt nhất khi đóng gói thành Block.' },
        { level: 'Nâng cao', task: 'Giải thích tại sao các đối tượng bên trong Block thường được khuyến nghị tạo trên Layer 0 thay vì Layer riêng cố định.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh tạo khối BLOCK trong bản vẽ hiện hành là gì?', opts: ['BL', 'B', 'BK', 'BC'], ans: 1, exp: 'B là phím tắt chuẩn của lệnh BLOCK.' },
        { q: 'Ưu điểm nổi bật nhất của BLOCK khi cần chỉnh sửa thiết kế có 100 đối tượng giống nhau là gì?', opts: ['Phải sửa từng đối tượng một', 'Chỉ cần chỉnh sửa định nghĩa Block 1 lần duy nhất, cả 100 bản sao tự động cập nhật đồng loạt', 'Tự động đổi ngôn ngữ', 'Không thể sửa được nữa'], ans: 1, exp: 'Tất cả bản sao Block đều tham chiếu về 1 định nghĩa duy nhất; sửa 1 lần là cập nhật toàn bộ bản vẽ.' },
        { q: 'Khi tạo BLOCK, nếu bạn QUÊN không bấm "Pick point" chọn điểm gốc (Base Point) thì điều gì thường xảy ra?', opts: ['Không tạo được Block', 'AutoCAD lấy mặc định tọa độ (0,0) làm điểm chèn, khiến khi chèn Block nằm cách rất xa con trỏ chuột', 'Block bị xóa', 'Block phóng to 100 lần'], ans: 1, exp: 'Luôn nhớ chọn Pick Point tại vị trí có ý nghĩa hình học (tâm, bản lề, góc tựa tường) để chèn chính xác.' },
        { q: 'Nên vẽ các nét gốc của một Block đa dụng trên Layer nào để khi chèn vào bất kỳ Layer nào nó sẽ tự động nhận màu sắc và kiểu nét của Layer đích?', opts: ['Layer Defpoints', 'Layer 0 (với thuộc tính ByLayer)', 'Layer Net_Tam', 'Layer bất kỳ màu đỏ'], ans: 1, exp: 'Layer 0 là Layer "tắc kè hoa" đặc biệt trong Block: mọi đối tượng vẽ trên Layer 0 sẽ thừa hưởng thuộc tính của Layer mà Block được chèn vào.' },
        { q: 'Lệnh nào dùng để mở môi trường Block Editor chỉnh sửa cấu trúc bên trong một Block?', opts: ['BEDIT (BE)', 'EXPLODE (X)', 'ERASE (E)', 'OFFSET (O)'], ans: 0, exp: 'BEDIT (BE) hoặc nhấp đúp vào Block mở môi trường Block Editor chuyên dụng.' },
        { q: 'Khi phá vỡ (EXPLODE – X) một bản sao Block trên bản vẽ, các bản sao khác của cùng Block đó có bị phá vỡ theo không?', opts: ['Có, tất cả đều bị vỡ', 'Không, chỉ duy nhất bản sao được chọn bị phá vỡ thành nét rời', 'Tất cả bị xóa', 'Gây lỗi tệp'], ans: 1, exp: 'EXPLODE chỉ tác động lên bản sao đang được chọn, không làm thay đổi định nghĩa Block hay các bản sao khác.' },
        { q: 'Lệnh BCOUNT (trong Express Tools) giúp ích gì cho kỹ sư lập dự toán khối lượng?', opts: ['Đếm số trang in', 'Thống kê tự động số lượng từng loại Block có trên bản vẽ', 'Đếm số ký tự văn bản', 'Đếm số Layer'], ans: 1, exp: 'BCOUNT tự động đếm chính xác số lượng mỗi Block (cửa, đèn, ổ cắm, ghế...) trong vùng chọn hoặc toàn bản vẽ.' },
        { q: 'Điểm chèn (Base Point) hợp lý nhất cho một Block ký hiệu CỬA ĐI MỞ QUAY là vị trí nào?', opts: ['Tâm cung mở cánh', 'Vị trí bản lề cánh cửa (nơi tiếp xúc mép tường)', 'Điểm cuối mũi tên', 'Gốc tọa độ (0,0)'], ans: 1, exp: 'Đặt Base Point tại bản lề giúp khi chèn cửa chỉ cần bắt điểm OSNAP đúng vào góc tường mở cửa là khớp ngay.' },
        { q: 'Sự khác nhau giữa lệnh GROUP (G) và BLOCK (B) là gì?', opts: ['GROUP là nhóm tạm thời độc lập (sửa 1 nhóm không ảnh hưởng nhóm copy khác), còn BLOCK có định nghĩa chung đồng bộ toàn bộ bản sao', 'GROUP không thể di chuyển', 'BLOCK không thể xoay', 'Giống hệt nhau'], ans: 0, exp: 'GROUP chỉ gom nhóm chọn nhanh cục bộ; BLOCK lưu định nghĩa dùng chung giúp đồng bộ và tối ưu dung lượng.' },
        { q: 'Để chỉnh sửa một Block ngay trực tiếp tại chỗ (nhìn thấy cả tường và các vật xung quanh để căn chỉnh), ta dùng lệnh gì?', opts: ['REFEDIT', 'PURGE', 'LIMITS', 'ZOOM'], ans: 0, exp: 'REFEDIT (Edit Block In-Place) cho phép sửa Block ngay trên bối cảnh bản vẽ xung quanh.' }
      ],
      summary: 'BLOCK (B) giúp chuẩn hóa, giảm dung lượng và cập nhật hàng loạt chỉ trong 1 lần sửa (BE). Luôn nhớ 2 quy tắc vàng: vẽ gốc trên Layer 0 và chọn Base Point thật chuẩn xác.'
    },
    {
      id: 30, chapterId: 8, title: 'Bài 30. INSERT, WBLOCK và quản lý thư viện',
      labMode: '2d', labPreset: 'ex-furniture', diagram: 'blk-library',
      objectives: [
        'Sử dụng lệnh INSERT (I) để chèn Block với đầy đủ tùy chọn vị trí, tỷ lệ (Scale X/Y/Z) và góc xoay (Rotation).',
        'Phân biệt BLOCK (chỉ lưu nội bộ trong 1 tệp) và WBLOCK (W – Write Block: xuất thành tệp độc lập để dùng chung cho mọi dự án).',
        'Quản lý thư viện Block hiệu quả bằng Tool Palettes (Ctrl+3) và DesignCenter (Ctrl+2).'
      ],
      coreKnowledge: [
        '<strong>Phân biệt <code>BLOCK</code> (B) và <code>WBLOCK</code> (W):</strong><br/>• <em>BLOCK (Local Block):</em> Chỉ tồn tại bên trong duy nhất tệp bản vẽ hiện hành.<br/>• <em>WBLOCK (Write Block):</em> Xuất một cụm đối tượng hoặc một Block ra thành một <strong>tệp <code>.DWG</code> độc lập</strong> trên ổ cứng để có thể chèn vào hàng trăm dự án khác nhau!',
        '<strong>Lệnh chèn khối <code>INSERT</code> (I):</strong> Cho phép chọn Block nội bộ hoặc duyệt tệp từ thư viện ngoài, đồng thời đặt sẵn hoặc chỉ định trên màn hình <em>Insertion Point</em> (điểm chèn), <em>Scale</em> (tỷ lệ X, Y, Z — có thể nhập Scale X = -1 để tự động lật gương khi chèn!), và <em>Rotation</em> (góc xoay).',
        '<strong>Quản lý thư viện chuyên nghiệp:</strong><br/>• <em>DesignCenter (Ctrl+2):</em> Mở 1 tệp tổng hợp thư viện (vd: <code>ThuVien_NoiThat.dwg</code>) và kéo thả trực tiếp từng Block vào bản vẽ đang làm.<br/>• <em>Tool Palettes (Ctrl+3):</em> Ghim sẵn các bảng thư viện hay dùng (Cơ khí, Kiến trúc, Điện nước) thành các nút bấm kéo-thả 1 giây.<br/>• <em>XREF (External Reference – XR):</em> Liên kết tham chiếu ngoài cả một bản vẽ (ví dụ kỹ sư Điện gắn tham chiếu nền mặt bằng Kiến trúc; khi Kiến trúc sửa tường, bản vẽ Điện tự động cập nhật nền theo!).'
      ],
      commands: [
        { cmd: 'INSERT', alias: 'I', desc: 'Chèn Block vào bản vẽ kèm tùy chọn vị trí, tỷ lệ và góc xoay' },
        { cmd: 'WBLOCK', alias: 'W', desc: 'Xuất Block hoặc đối tượng ra tệp độc lập để xây dựng thư viện dùng chung' },
        { cmd: 'TOOLPALETTES', alias: 'TP / Ctrl+3', desc: 'Mở bảng thư viện kéo-thả nhanh các Block và Hatch' },
        { cmd: 'XREF', alias: 'XR', desc: 'Gắn liên kết tham chiếu ngoài một bản vẽ khác làm nền' }
      ],
      syntaxDetails: [
        { cmd: 'Xuất thư viện bằng WBLOCK (W)', syntax: 'Command: W ↵ → Source: Objects/Block → Pick Base point → Destination: chọn thư mục ThuVien/CuaDi_900.dwg → Insert units: Millimeters → OK', detail: 'Tạo kho thư viện riêng phân loại theo thư mục: 01_Cua, 02_NoiThat, 03_CayXanh, 04_DienNuoc, 05_CoKhi.' }
      ],
      steps: [
        'Bước 1: Tổ chức phân loại danh mục thư viện CAD cá nhân thành 4 nhóm (Cơ khí, Kiến trúc, Nội thất, MEP).',
        'Bước 2: Chuẩn hóa đơn vị (mm), Base Point và Layer 0 cho từng phần tử trước khi xuất bằng WBLOCK.',
        'Bước 3: Thực hành mở tệp mẫu hoặc chèn các thành phần nội thất/thiết bị điện trong AutoCAD Lab và kiểm tra tỷ lệ lắp ghép.'
      ],
      interactiveHint: 'Trong AutoCAD Lab, mục Bài thực hành #5 (Nội thất) và #6 (Sơ đồ điện) giúp bạn luyện tập lắp ghép các cụm ký hiệu theo kích thước chuẩn.',
      example: 'Một văn phòng thiết kế xây dựng có kho thư viện 500 tệp WBLOCK (cửa, cầu thang, xe ô tô, bồn rửa, tủ bếp, đèn chiếu sáng) lưu trên ổ đĩa dùng chung. Khi nhận thiết kế mới, chỉ cần mở <code>Tool Palettes (Ctrl+3)</code> kéo thả là xong phần bố trí thiết bị trong 15 phút.',
      exercises: [
        { level: 'Cơ bản', task: 'Phân biệt rõ phạm vi sử dụng của BLOCK (B), WBLOCK (W) và XREF (XR).' },
        { level: 'Trung bình', task: 'Đề xuất danh sách 10 đối tượng nên đóng gói thành thư viện WBLOCK cho ngành Kiến trúc và 10 đối tượng cho ngành Cơ khí.' },
        { level: 'Nâng cao', task: 'Giải thích tình huống thực tế khi nào nên dùng XREF (liên kết ngoài) thay vì INSERT Block trong làm việc nhóm đa bộ môn.' }
      ],
      quizzes: [
        { q: 'Phím tắt của lệnh chèn Block INSERT và lệnh xuất Block ra tệp riêng WBLOCK lần lượt là gì?', opts: ['IN và WB', 'I và W', 'IS và WL', 'B và W'], ans: 1, exp: 'I = INSERT, W = WBLOCK.' },
        { q: 'Sự khác biệt cơ bản nhất giữa BLOCK (B) và WBLOCK (W) là gì?', opts: ['BLOCK chỉ lưu cục bộ trong bản vẽ hiện tại; WBLOCK xuất ra thành một tệp .DWG độc lập trên ổ cứng để dùng lại cho mọi bản vẽ khác', 'WBLOCK chỉ dùng cho 3D', 'BLOCK có màu còn WBLOCK không màu', 'Không có gì khác nhau'], ans: 0, exp: 'WBLOCK (Write Block) tạo tệp riêng biệt làm tài sản thư viện dùng chung nhiều dự án.' },
        { q: 'Tổ hợp phím tắt mở bảng Tool Palettes (thư viện kéo-thả nhanh các Block, Hatch) là gì?', opts: ['Ctrl + 1', 'Ctrl + 2', 'Ctrl + 3', 'Ctrl + 4'], ans: 2, exp: 'Ctrl+1 = Properties, Ctrl+2 = DesignCenter, Ctrl+3 = Tool Palettes.' },
        { q: 'Khi chèn Block bằng lệnh INSERT, nếu nhập giá trị Scale X = -1 và Scale Y = 1 thì kết quả sẽ như thế nào?', opts: ['Block bị xóa', 'Block tự động lật đối xứng gương theo phương ngang ngay lúc chèn', 'Báo lỗi không nhận số âm', 'Block thu nhỏ về 0'], ans: 1, exp: 'Hệ số Scale âm (-1) cho phép lật đối xứng gương ngay trong lúc chèn mà không cần dùng thêm lệnh MIRROR.' },
        { q: 'Khi chèn một Block đã vẽ đúng kích thước mm từ thư viện vào bản vẽ nhưng thấy nó bị phóng to gấp 1000 lần, nguyên nhân chính là gì?', opts: ['Sai đơn vị Insertion Scale (ví dụ 1 tệp để Millimeters, 1 tệp để Meters)', 'Sai màu sắc Layer', 'Bật chế độ ORTHO', 'Lỗi chuột'], ans: 0, exp: 'Chênh lệch giữa đơn vị Meters và Millimeters khiến AutoCAD tự nhân hệ số quy đổi 1000.' },
        { q: 'Kỹ thuật XREF (External Reference – XR) trong dự án xây dựng lớn có lợi ích gì?', opts: ['Gắn bản vẽ bộ môn khác làm nền tham chiếu; khi tệp gốc cập nhật, tất cả bộ môn liên quan tự động cập nhật nền theo', 'Chuyển bản vẽ 2D thành 3D', 'Tự động tính giá tiền xây nhà', 'Khóa mật khẩu tệp'], ans: 0, exp: 'XREF giúp các nhóm Kiến trúc – Kết cấu – MEP làm việc song song và luôn đồng bộ nền bản vẽ mới nhất.' },
        { q: 'Nếu muốn chèn Block vào bản vẽ và tự động tách nó thành các đối tượng rời ngay lập tức, ta tích chọn mục nào trong hộp thoại INSERT?', opts: ['Uniform Scale', 'Explode', 'Specify On-screen', 'Repeat'], ans: 1, exp: 'Tích chọn Explode trong bảng INSERT sẽ phá vỡ Block thành đối tượng rời ngay khi đặt xuống.' },
        { q: 'Khi gửi tệp bản vẽ có sử dụng XREF cho đối tác qua email, lệnh nào giúp đóng gói đầy đủ tệp chính + tất cả tệp XREF + Font + Plot Style vào 1 file nén .ZIP không bị thiếu?', opts: ['QSAVE', 'ETRANSMIT', 'WBLOCK', 'PURGE'], ans: 1, exp: 'ETRANSMIT là lệnh chuyên nghiệp để đóng gói trọn bộ hồ sơ CAD kèm mọi tệp liên kết ngoài và phông chữ.' },
        { q: 'Nếu muốn xóa vĩnh viễn định nghĩa của một Block không còn dùng nữa để giảm dung lượng tệp sau khi đã xóa hết bản sao trên màn hình, ta dùng lệnh nào?', opts: ['ERASE', 'PURGE (PU)', 'TRIM', 'EXPLODE'], ans: 1, exp: 'Xóa bản sao trên màn hình không xóa định nghĩa lưu ngầm trong file; phải dùng PURGE (PU) để dọn sạch định nghĩa Block rỗng.' },
        { q: 'Trong hộp thoại INSERT, tùy chọn "Uniform Scale" có tác dụng gì?', opts: ['Khóa tỷ lệ X = Y = Z giống nhau để Block không bị méo biến dạng', 'Xoay Block 45°', 'Chỉ phóng to theo trục X', 'Đổi màu Block'], ans: 0, exp: 'Uniform Scale đảm bảo tỷ lệ phóng/thu đồng dạng theo cả 3 trục, tránh làm méo hình tròn thành elip.' }
      ],
      summary: 'Kết hợp WBLOCK (W) để tạo kho tệp thư viện chuẩn, INSERT (I) để chèn linh hoạt, DesignCenter (Ctrl+2) / Tool Palettes (Ctrl+3) để quản lý và XREF (XR) cho phối hợp dự án nhiều bộ môn.'
    },
    {
      id: 31, chapterId: 8, title: 'Bài 31. Attribute và Dynamic Block',
      labMode: '2d', labPreset: 'ex-door', diagram: 'blk-dynamic',
      objectives: [
        'Hiểu khái niệm Block thuộc tính (Attribute Block – ATTDEF) dùng cho ký hiệu trục định vị, cốt cao độ, khung tên và thống kê tự động.',
        'Hiểu cơ chế hoạt động của Dynamic Block (Khối động): sử dụng Parameters (Tham số) và Actions (Hành động) như Stretch, Flip, Rotate, Visibility.',
        'Biết cách ứng dụng 1 Dynamic Block duy nhất thay thế cho hàng chục Block tĩnh (ví dụ 1 Block cửa đi đa kích thước 700–1200 mm, lật trái/phải 1 click).'
      ],
      coreKnowledge: [
        '<strong>1. Attribute Block (Lệnh <code>ATTDEF</code> – ATT):</strong> Là văn bản biến thiên gắn bên trong một Block. Ví dụ: Block <em>Vòng tròn lưới trục</em> có hình tròn giống nhau ở mọi nơi, nhưng chữ bên trong có thể nhấp đúp đổi dễ dàng thành <code>1, 2, 3, A, B, C</code> mà không cần phá vỡ (Explode) Block! Đặc biệt, dữ liệu Attribute có thể xuất thẳng ra bảng Excel (bằng lệnh <code>DATAEXTRACTION</code>) để lập bảng thống kê cửa, thiết bị, khung tên tự động!',
        '<strong>2. Dynamic Block (Khối động trong Block Editor – BE):</strong> Biến một Block tĩnh thông thường thành một "linh kiện thông minh" có tay cầm điều khiển (Grips màu xanh) ngay trên bản vẽ:<br/>• <strong>Flip Parameter + Flip Action:</strong> Click mũi tên để lật cánh cửa mở sang trái / sang phải / vào trong / ra ngoài tức thì.<br/>• <strong>Linear Parameter + Stretch Action:</strong> Kéo tay cầm thay đổi bề rộng cửa sổ (800, 1000, 1200, 1500 mm) mà khung bao vẫn giữ nguyên độ dày.<br/>• <strong>Rotation Parameter + Rotate Action:</strong> Xoay góc ghế/cửa nhanh chóng.<br/>• <strong>Visibility Parameter:</strong> Gộp nhiều hình dáng (vd: ghế đơn, ghế đôi, sofa góc; hoặc mặt cắt bu-lông M8, M10, M12) vào chung 1 Block và chọn bằng danh sách thả xuống!'
      ],
      commands: [
        { cmd: 'ATTDEF', alias: 'ATT', desc: 'Định nghĩa thẻ thuộc tính văn bản (Tag, Prompt, Default) trước khi đóng gói Block' },
        { cmd: 'EATTEDIT', alias: 'ATE', desc: 'Mở hộp thoại chỉnh sửa nhanh giá trị các thuộc tính Attribute trong Block' },
        { cmd: 'ATTSYNC', alias: 'ATTSYNC', desc: 'Đồng bộ lại vị trí/kiểu dáng Attribute cho toàn bộ bản sao sau khi sửa Block' },
        { cmd: 'BEDIT', alias: 'BE', desc: 'Mở Block Editor để gắn Parameters và Actions tạo Dynamic Block' },
        { cmd: 'DATAEXTRACTION', alias: 'DX', desc: 'Trích xuất toàn bộ thông tin Attribute và số lượng Block ra bảng thống kê/Excel' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo Block ký hiệu trục có Attribute', syntax: 'Vẽ vòng tròn Ø10 → Command: ATT ↵ → Tag: TRUC | Prompt: Nhap ten truc | Default: A | Justify: MC → Gõ B ↵ chọn vòng tròn + ATT → OK', detail: 'Mỗi lần chèn Block bằng <code>I</code>, AutoCAD tự bật bảng hỏi "Nhap ten truc:" để bạn nhập 1, 2, 3 cực kỳ nhanh!' }
      ],
      steps: [
        'Bước 1: Xác định các đối tượng có hình dạng giống nhau nhưng chữ/số thay đổi (Trục lưới, Cốt cao độ, Khung tên, Ký hiệu cửa D1/D2/W1).',
        'Bước 2: Thiết kế 3 thông số Tag – Prompt – Default cho Attribute (Tag không chứa dấu cách!).',
        'Bước 3: Thiết kế kịch bản Dynamic Block cho 1 cánh cửa đi thông minh: gắn Flip ngang + Flip dọc + Linear Stretch + danh sách kích thước chuẩn (700, 800, 900, 1000 mm).'
      ],
      interactiveHint: 'Sử dụng bộ lệnh MIRROR và ROTATE trong AutoCAD Lab để trải nghiệm cách xoay/lật nhanh ký hiệu cửa đi trong Bài thực hành #4.',
      example: 'Thay vì lưu 16 Block cửa tĩnh khác nhau (cửa 700 mở trái/phải, 800 mở trái/phải, 900 mở trái/phải, 1000 mở trái/phải...), một kỹ sư dùng <strong>1 Dynamic Block duy nhất</strong> có gắn Flip + Linear Stretch + Visibility — giảm 90% dung lượng thư viện và thao tác bố trí mặt bằng nhanh gấp 5 lần!',
      exercises: [
        { level: 'Cơ bản', task: 'Thiết kế bảng danh sách 6 thẻ Attribute (Tag, Prompt, Default) cho một khung tên bản vẽ chuẩn (Tên dự án, Tên bản vẽ, Tỷ lệ, Số hiệu bản vẽ, Người vẽ, Ngày).' },
        { level: 'Trung bình', task: 'Phân biệt chức năng của 4 cặp Parameter/Action phổ biến nhất trong Dynamic Block: Flip, Stretch, Rotate và Visibility.' },
        { level: 'Nâng cao', task: 'Thiết kế kịch bản cho một Dynamic Block bu-lông cơ khí cho phép kéo dài chiều dài thân bu-lông theo bước 5 mm và chọn cỡ ren M8/M10/M12/M16.' }
      ],
      quizzes: [
        { q: 'Lệnh nào dùng để tạo thẻ thuộc tính văn bản biến thiên (Attribute) trước khi đóng gói vào Block?', opts: ['MTEXT', 'ATTDEF (ATT)', 'STYLE', 'BLOCK'], ans: 1, exp: 'ATTDEF (ATT) tạo định nghĩa Attribute gồm Tag, Prompt và Default value.' },
        { q: 'Trong hộp thoại tạo Attribute (ATTDEF), quy tắc bắt buộc khi đặt tên cho mục "Tag" là gì?', opts: ['Phải viết có dấu tiếng Việt', 'Không được chứa khoảng trắng (dấu cách)', 'Phải bắt đầu bằng số 0', 'Tối đa 2 ký tự'], ans: 1, exp: 'Tag là mã định danh trường dữ liệu nên không được chứa khoảng trắng (dùng dấu gạch dưới, vd: TEN_BAN_VE).' },
        { q: 'Muốn tạo một Block cửa đi có thể click mũi tên để lật nhanh sang trái/phải mà không cần gọi lệnh MIRROR, ta dùng cặp tham số–hành động nào trong Dynamic Block?', opts: ['Linear + Scale', 'Flip Parameter + Flip Action', 'Rotation + Rotate', 'Point + Move'], ans: 1, exp: 'Flip Parameter kết hợp Flip Action tạo nút mũi tên lật đối xứng tức thời trên Dynamic Block.' },
        { q: 'Tham số "Visibility" trong Dynamic Block có tác dụng cực kỳ mạnh mẽ nào?', opts: ['Làm trong suốt toàn bộ bản vẽ', 'Gộp nhiều trạng thái hiển thị khác nhau vào chung 1 Block và chuyển đổi bằng danh sách thả xuống', 'Ẩn Block khi in', 'Thay đổi màu nền'], ans: 1, exp: 'Visibility cho phép 1 Block chứa nhiều biến thể (vd: cửa 1 cánh / 2 cánh / cửa trượt; hoặc nhiều loại công tắc điện).' },
        { q: 'Sau khi chỉnh sửa vị trí hoặc kiểu chữ của một Attribute bên trong Block Editor, lệnh nào dùng để cập nhật đồng bộ thay đổi đó ra toàn bộ các Block đã chèn trước đó?', opts: ['REGEN', 'ATTSYNC', 'PURGE', 'ZOOM'], ans: 1, exp: 'ATTSYNC (Attribute Synchronize) đồng bộ lại định nghĩa Attribute mới cho mọi bản sao Block hiện có.' },
        { q: 'Nếu muốn thống kê tự động toàn bộ mã cửa (D1, D2, W1...), kích thước và số lượng từ các Attribute Block xuất ra tệp Excel, ta dùng lệnh nào?', opts: ['BEDIT', 'DATAEXTRACTION (DX)', 'PLOT', 'WBLOCK'], ans: 1, exp: 'DATAEXTRACTION trích xuất toàn bộ thuộc tính và số lượng Block thành bảng AutoCAD Table hoặc tệp Excel (.xls/.csv).' },
        { q: 'Khi chèn một Block có chứa Attribute (ví dụ Block Khung tên), cách nhanh nhất để sửa nội dung các dòng chữ bên trong là gì?', opts: ['Phá vỡ Block bằng EXPLODE', 'Nhấp đúp trực tiếp vào Block để mở hộp thoại Enhanced Attribute Editor (EATTEDIT)', 'Xóa đi tạo Block mới', 'Không sửa được'], ans: 1, exp: 'Nhấp đúp vào Attribute Block mở ngay bảng EATTEDIT cho phép gõ sửa từng dòng thông tin cực kỳ nhanh và an toàn.' },
        { q: 'Cặp tham số–hành động nào giúp kéo dài chiều rộng một chiếc cửa sổ Dynamic Block mà chiều dày khung bao ở hai đầu không bị méo?', opts: ['Linear Parameter + Scale Action', 'Linear Parameter + Stretch Action', 'Polar + Array', 'Alignment'], ans: 1, exp: 'Stretch Action chỉ kéo dài phần thân giữa trong khung chọn, giữ nguyên kích thước khung bao hai đầu (còn Scale sẽ làm phình cả khung bao).' },
        { q: 'Tính năng "Basepoint Parameter" hay "Alignment Parameter" trong Dynamic Block có công dụng gì?', opts: ['Alignment giúp Block (như ổ cắm, cửa sổ) tự động xoay góc ôm sát theo độ nghiêng của bất kỳ bức tường nào khi rê chuột tới', 'Xóa đối tượng thừa', 'Tự động tô Hatch', 'Đo diện tích'], ans: 0, exp: 'Alignment Parameter cực kỳ tiện khi bố trí thiết bị lên tường nghiêng hoặc tường cong: rê vào là tự xoay vuông góc tường!' },
        { q: 'Biến hệ thống ATTDIA đặt bằng 1 có ý nghĩa gì khi chèn Block chứa Attribute?', opts: ['Tắt hiển thị Attribute', 'Mở hộp thoại nhập liệu trực quan thay vì hỏi lần lượt từng dòng trên Command Line', 'Xóa toàn bộ Attribute', 'Khóa không cho sửa Attribute'], ans: 1, exp: 'ATTDIA = 1 bật hộp thoại nhập các giá trị Attribute thuận tiện khi chèn Block.' }
      ],
      summary: 'Attribute Block (ATT) giúp cá nhân hóa nhãn/số liệu và xuất bảng thống kê tự động; Dynamic Block (Flip, Stretch, Rotate, Visibility) biến 1 Block duy nhất thành cả bộ thư viện thông minh.'
    },
    {
      id: 32, chapterId: 8, title: 'Bài 32. Xây dựng thư viện ký hiệu kỹ thuật',
      labMode: '2d', labPreset: 'ex-electrical', diagram: 'blk-tech-lib',
      objectives: [
        'Tổng hợp quy trình xây dựng một bộ Thư viện ký hiệu kỹ thuật chuẩn hóa cho 3 mảng: Cơ khí, Kiến trúc và Điện – Nước.',
        'Đảm bảo tính nhất quán 100% về đơn vị (mm), tỷ lệ, Layer gốc (Layer 0), Base Point và tên gọi chuẩn.',
        'Thực hành dựng hoàn chỉnh một bộ ký hiệu kỹ thuật tiêu chuẩn trên AutoCAD Lab và lưu trữ thành tệp thư viện dùng lại.'
      ],
      coreKnowledge: [
        '<strong>Tiêu chuẩn 5 bước xây dựng bộ Thư viện ký hiệu kỹ thuật dùng trọn đời:</strong><br/>1) <em>Chuẩn hóa kích thước theo TCVN/IEC:</em> Ví dụ trong cơ khí, ký hiệu độ nhám vẽ đúng cao 5–10 mm; trong điện dân dụng, bóng đèn tròn Ø6–8 mm trên giấy (hoặc đường kính thực tế theo tỷ lệ mặt bằng).<br/>2) <em>Vẽ trên Layer 0:</em> Giữ nguyên màu và độ dày nét <code>ByLayer</code>.<br/>3) <em>Quy ước Base Point rõ ràng:</em> Tâm cho bóng đèn/bu-lông/trục; đỉnh tam giác cho cốt cao độ; mép tựa tường cho công tắc/ổ cắm/tủ/bàn.<br/>4) <em>Quy ước đặt tên hệ thống theo tiền tố:</em> <code>CK_</code> (Cơ khí), <code>KT_</code> (Kiến trúc), <code>NT_</code> (Nội thất), <code>EL_</code> (Điện), <code>PL_</code> (Cấp thoát nước).<br/>5) <em>Đóng gói & lập bảng chú giải (Legend):</em> Đặt toàn bộ ký hiệu vào một tệp tổng hợp kèm tên tiếng Việt + ký hiệu để chèn làm <em>Bảng ghi chú ký hiệu</em> trên mọi bản vẽ.'
      ],
      commands: [
        { cmd: 'BLOCK / WBLOCK', alias: 'B / W', desc: 'Đóng gói và xuất từng ký hiệu ra tệp thư viện chuẩn' },
        { cmd: 'TABLE', alias: 'TB', desc: 'Tạo bảng Chú giải ký hiệu (Legend) trình bày gọn đẹp trên bản vẽ' },
        { cmd: 'PURGE', alias: 'PU', desc: 'Làm sạch toàn bộ tệp thư viện trước khi lưu trữ lâu dài' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo bảng Legend bằng lệnh TABLE (TB)', syntax: 'Command: TB ↵ → Chọn số cột (3: Ký hiệu | Tên thiết bị | Quy cách) → Chèn Block vào từng ô bảng (Right-click cell → Insert Block)', detail: 'Bảng chú giải (Legend) bắt buộc phải có trên mọi bản vẽ điện, nước và kiến trúc để đơn vị thi công đọc không nhầm lẫn.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, thiết lập Layer <code>Dien_Nuoc</code> (màu xanh cyan).',
        'Bước 2: Dựng 4 ký hiệu điện dân dụng chuẩn theo lưới: (1) Bóng đèn (Vòng tròn có chữ X chéo bên trong), (2) Công tắc đơn (Vòng tròn nhỏ + cần nghiêng có móc), (3) Ổ cắm điện (Nửa vòng tròn + 2 chấu), (4) Tủ điện (Hình chữ nhật chia chéo nửa đen).',
        'Bước 3: Dán nhãn tên bằng công cụ TEXT bên cạnh từng ký hiệu tạo thành bảng Legend hoàn chỉnh.',
        'Bước 4: Lưu bản vẽ ra tệp <code>ThuVien_KyHieu_CodeHub.json</code> và xuất ảnh PNG để lưu hồ sơ.'
      ],
      interactiveHint: 'Hãy mở Bài thực hành #6 (Sơ đồ điện dân dụng) trên AutoCAD Lab để thực hành vẽ và kiểm tra tự động các ký hiệu điện chuẩn!',
      example: 'Một sinh viên ngành Điện – Tự động hóa tạo sẵn 1 tệp <code>Lib_IEC_Electrical.dwg</code> chứa đủ 30 ký hiệu chuẩn IEC (aptomat, công tắc tơ, rơ-le nhiệt, động cơ 3 pha, đèn báo, nút nhấn). Khi làm đồ án tốt nghiệp, sinh viên vẽ xong toàn bộ sơ đồ điều khiển tủ điện chỉ trong 1 buổi tối với độ chuẩn xác cao.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ bộ 4 ký hiệu điện dân dụng (Đèn, Công tắc, Ổ cắm, Tủ điện) thành hàng ngang kèm chú thích TEXT trên AutoCAD Lab.' },
        { level: 'Trung bình', task: 'Vẽ bộ 3 ký hiệu kỹ thuật cơ khí (Độ nhám Ra, Ký hiệu mối hàn góc, Ký hiệu đường cắt A–A) và lưu thành tệp thư viện.' },
        { level: 'Nâng cao', task: 'Lập bảng chuẩn hóa đặt tên (Naming Convention) và quy định Base Point cho 12 ký hiệu thư viện thuộc cả 3 lĩnh vực Cơ khí – Kiến trúc – MEP.' }
      ],
      quizzes: [
        { q: 'Bảng "Legend" (Bảng chú giải ký hiệu) đặt trên bản vẽ kỹ thuật có vai trò gì?', opts: ['Chỉ để lấp chỗ trống trên giấy', 'Giải thích chính xác ý nghĩa của từng ký hiệu đồ họa (đèn, van, công tắc, vật liệu...) giúp người đọc và đội thi công hiểu đúng 100%', 'Tính tổng chi phí nhân công', 'Ghi tên phần mềm vẽ'], ans: 1, exp: 'Legend là "từ điển" của bản vẽ kỹ thuật, đặc biệt bắt buộc trong bản vẽ kiến trúc và điện nước (MEP).' },
        { q: 'Đặt tiền tố phân nhóm khi đặt tên Block (vd: CK_, KT_, EL_, PL_) mang lại lợi ích gì?', opts: ['Làm dài tên file', 'Tự động sắp xếp gọn theo từng chuyên ngành trong danh sách INSERT và tìm kiếm cực nhanh', 'Tăng độ đậm nét vẽ', 'Bắt buộc của hệ điều hành'], ans: 1, exp: 'Tiền tố giúp nhóm tất cả Block cùng bộ môn nằm liền kề nhau theo bảng chữ cái.' },
        { q: 'Lệnh nào trong AutoCAD dùng để tạo bảng thống kê/bảng chú giải giống Excel ngay trong bản vẽ?', opts: ['GRID', 'TABLE (TB)', 'ARRAY', 'RECTANGLE'], ans: 1, exp: 'Lệnh TABLE (TB) tạo bảng lưới chuyên nghiệp hỗ trợ cả văn bản, công thức tính tổng SUM và chèn Block trực tiếp vào ô.' },
        { q: 'Điểm chèn (Base Point) tối ưu nhất cho Block ký hiệu Ổ CẮM ĐIỆN gắn tường là vị trí nào?', opts: ['Điểm tựa sát mặt tường nơi gắn ổ cắm', 'Đầu mút dây dẫn cách tường 500 mm', 'Tâm của căn phòng', 'Góc trên trái màn hình'], ans: 0, exp: 'Đặt Base Point tại điểm tựa sát mặt tường giúp chấm đặt ổ cắm ôm khít ngay lên nét tường.' },
        { q: 'Ký hiệu vòng tròn bên trong có dấu chéo chữ X thường biểu diễn thiết bị nào trong sơ đồ điện dân dụng?', opts: ['Ổ cắm điện', 'Bóng đèn chiếu sáng', 'Quạt trần', 'Đồng hồ nước'], ans: 1, exp: 'Hình tròn chứa dấu chữ X là ký hiệu tiêu chuẩn quốc tế IEC cho bóng đèn sợi đốt / điểm đèn chiếu sáng.' },
        { q: 'Trước khi lưu trữ lâu dài một tệp thư viện Block chuẩn, ta nên chạy cặp lệnh bảo trì nào?', opts: ['ZOOM và PAN', 'PURGE (PU) và AUDIT', 'EXPLODE và ERASE', 'SCALE và ROTATE'], ans: 1, exp: 'PURGE xóa rác không dùng và AUDIT kiểm tra sửa lỗi dữ liệu, giúp tệp thư viện nhẹ và cực kỳ ổn định.' },
        { q: 'Trong lệnh TABLE của AutoCAD, ta có thể chèn trực tiếp một Block ký hiệu vào trong từng ô của bảng không?', opts: ['Không thể', 'Có, nhấp chuột phải vào ô → Insert → Block (tự động căn vừa kích thước ô)', 'Chỉ chèn được ảnh PNG', 'Chỉ nhập được số'], ans: 1, exp: 'AutoCAD Table hỗ trợ chèn trực tiếp Block vào ô và tự động căn tỷ lệ (AutoFit) rất đẹp.' },
        { q: 'Nếu tạo thư viện ký hiệu cơ khí mà mỗi ký hiệu vẽ theo một hệ đơn vị khác nhau (cái bằng mm, cái bằng inch, cái bằng m), rủi ro gì sẽ xảy ra?', opts: ['Không sao cả', 'Khi chèn vào bản vẽ sẽ bị chênh lệch kích thước lộn xộn (lệch 25.4 lần hoặc 1000 lần)', 'Đổi màu sắc', 'Không in được'], ans: 1, exp: 'Mọi phần tử trong bộ thư viện bắt buộc phải thống nhất 1 hệ đơn vị duy nhất (mm – Millimeters).' },
        { q: 'Ký hiệu đường tròn nhỏ nối với nét gạch xiên có móc (góc 60°) thường biểu diễn thiết bị nào?', opts: ['Công tắc điện', 'Bồn rửa mặt', 'Bình nóng lạnh', 'Cửa sổ'], ans: 0, exp: 'Vòng tròn nhỏ có cần xiên và móc là ký hiệu chuẩn của công tắc đèn (1 móc = công tắc 1 cực, 2 móc = công tắc 2 cực).' },
        { q: 'Tiêu chuẩn quốc tế nào phổ biến nhất quy định hệ thống ký hiệu đồ họa cho bản vẽ kỹ thuật ĐIỆN?', opts: ['IEC 60617', 'ISO 216', 'ASCII', 'HTML5'], ans: 0, exp: 'IEC 60617 là bộ tiêu chuẩn quốc tế (tương đương TCVN 1613) về ký hiệu đồ họa cho sơ đồ điện.' }
      ],
      summary: 'Một bộ thư viện ký hiệu chuẩn hóa (Layer 0, đơn vị mm, Base Point thông minh, tiền tố đặt tên khoa học, bảng Legend bằng TABLE) là tài sản quý giá giúp bạn thiết kế nhanh và chuẩn xác suốt sự nghiệp.'
    },

    // ==================== CHƯƠNG 9 ====================
    {
      id: 33, chapterId: 9, title: 'Bài 33. Tiêu chuẩn bản vẽ cơ khí',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'mech-standards',
      objectives: [
        'Nắm vững hệ thống tiêu chuẩn bản vẽ cơ khí Việt Nam (TCVN) và Quốc tế (ISO): khổ giấy, khung tên, tỷ lệ, nét vẽ và phương pháp chiếu góc thứ nhất.',
        'Phân biệt phương pháp chiếu góc thứ nhất (First-Angle Projection – Châu Âu/Việt Nam TCVN) và phương pháp chiếu góc thứ ba (Third-Angle – Mỹ/Nhật ANSI).',
        'Nhận biết đầy đủ nội dung bắt buộc trên một bản vẽ chi tiết cơ khí đạt chuẩn sản xuất.'
      ],
      coreKnowledge: [
        '<strong>1. Các tỷ lệ chuẩn trong bản vẽ cơ khí (TCVN 7286:2003 / ISO 5455):</strong><br/>• <em>Tỷ lệ nguyên hình:</em> <code>1:1</code> (ưu tiên số 1).<br/>• <em>Tỷ lệ thu nhỏ:</em> <code>1:2, 1:5, 1:10, 1:20, 1:50, 1:100</code>.<br/>• <em>Tỷ lệ phóng to (cho chi tiết đồng hồ, vi cơ khí):</em> <code>2:1, 5:1, 10:1, 20:1</code>. <strong>Lưu ý:</strong> Dù in tỷ lệ nào, <em>con số kích thước ghi trên bản vẽ luôn luôn là kích thước THẬT của chi tiết</em>!',
        '<strong>2. Phương pháp chiếu góc thứ nhất (TCVN / ISO-E):</strong> Vật thể đặt giữa người quan sát và mặt phẳng chiếu.<br/>• <strong>Hình chiếu đứng (Front):</strong> Đặt làm chuẩn chính.<br/>• <strong>Hình chiếu bằng (Top – nhìn từ trên xuống):</strong> Đặt ở <strong>PHÍA DƯỚI</strong> hình chiếu đứng.<br/>• <strong>Hình chiếu cạnh (Left – nhìn từ trái sang):</strong> Đặt ở <strong>BÊN PHẢI</strong> hình chiếu đứng.<br/><em>(Ký hiệu nhận diện chuẩn: Hình chóp cụt đặt bên trái, 2 vòng tròn đồng tâm đặt bên phải).</em>',
        '<strong>3. Nội dung 5 thành phần bắt buộc của bản vẽ chi tiết cơ khí:</strong> (1) Các hình biểu diễn (hình chiếu, hình cắt, hình trích); (2) Kích thước và dung sai đầy đủ không thừa/không thiếu; (3) Ký hiệu độ nhám bề mặt và dung sai hình học; (4) Yêu cầu kỹ thuật (nhiệt luyện, mạ, làm sạch ba-via); (5) Khung tên (Tên chi tiết, vật liệu như Thép C45/CT3/Gang GX15-32, tỷ lệ, số lượng).'
      ],
      commands: [
        { cmd: 'UNITS', alias: 'UN', desc: 'Thiết lập hệ mét Milimét (mm) và độ chính xác 0.00 cho cơ khí' },
        { cmd: 'DIMSTYLE', alias: 'D', desc: 'Thiết lập kiểu kích thước mũi tên đặc (Closed filled) chuẩn ISO cơ khí' },
        { cmd: 'LAYER', alias: 'LA', desc: 'Tạo bộ Layer chuẩn cơ khí (Net_Dam 0.5, Net_Manh 0.18, Net_Khuat 0.25, Net_Tam 0.18)' }
      ],
      syntaxDetails: [
        { cmd: 'Ghi chú vật liệu & Yêu cầu kỹ thuật mẫu', syntax: '1. Nhiệt luyện đạt độ cứng 40–45 HRC.\n2. Làm tù các cạnh sắc C0.5.\n3. Sai lệch giới hạn tự do theo ISO 2768-mK.', detail: 'Các yêu cầu kỹ thuật chung đặt gọn gàng ngay phía trên khung tên bản vẽ.' }
      ],
      steps: [
        'Bước 1: Xác định đúng quy chuẩn chiếu góc thứ nhất (TCVN): Bằng đặt dưới Đứng, Cạnh trái đặt bên phải Đứng.',
        'Bước 2: Chọn hệ tỷ lệ chuẩn ISO (không dùng tỷ lệ lẻ như 1:3 hay 1:7).',
        'Bước 3: Chuẩn bị khung bản vẽ A4/A3 kèm khung tên cơ khí có ô Vật liệu và Khối lượng.'
      ],
      interactiveHint: 'Mở AutoCAD Lab để thực hành vẽ ký hiệu phương pháp chiếu góc thứ nhất (hình chóp cụt + 2 đường tròn đồng tâm kèm đường tâm chấm gạch).',
      example: 'Một chi tiết bánh răng nhỏ đường kính chỉ 18 mm được trình bày trên khổ giấy A4 với tỷ lệ phóng to <code>5:1</code> để thợ cơ khí nhìn rõ biên dạng răng, nhưng con số kích thước ghi trên bản vẽ vẫn ghi chính xác <code>Ø18</code> (tuyệt đối không nhân 5 thành Ø90!).',
      exercises: [
        { level: 'Cơ bản', task: 'Liệt kê 5 thành phần bắt buộc phải có trên một bản vẽ chi tiết cơ khí hoàn chỉnh.' },
        { level: 'Trung bình', task: 'Vẽ ký hiệu phương pháp chiếu góc thứ nhất (TCVN / ISO-E) bằng LINE, CIRCLE và Layer Net_Tam trên AutoCAD Lab.' },
        { level: 'Nâng cao', task: 'So sánh vị trí đặt Hình chiếu bằng và Hình chiếu cạnh trái giữa phương pháp chiếu góc thứ nhất (Việt Nam/Châu Âu) và phương pháp chiếu góc thứ ba (Mỹ/Nhật).' }
      ],
      quizzes: [
        { q: 'Theo tiêu chuẩn Việt Nam (TCVN – chiếu góc thứ nhất), HÌNH CHIẾU BẰNG (nhìn từ trên xuống) được đặt ở vị trí nào so với hình chiếu đứng?', opts: ['Phía trên hình chiếu đứng', 'Phía dưới hình chiếu đứng', 'Bên trái hình chiếu đứng', 'Bên phải hình chiếu đứng'], ans: 1, exp: 'Trong phương pháp chiếu góc thứ nhất (TCVN/ISO-E), hình chiếu bằng luôn đặt thẳng hàng phía DƯỚI hình chiếu đứng.' },
        { q: 'Theo TCVN (chiếu góc thứ nhất), HÌNH CHIẾU CẠNH (nhìn từ trái sang phải) được đặt ở đâu so với hình chiếu đứng?', opts: ['Bên trái hình chiếu đứng', 'Bên phải hình chiếu đứng', 'Phía trên hình chiếu đứng', 'Phía dưới hình chiếu đứng'], ans: 1, exp: 'Hướng chiếu từ trái sang phải sẽ chiếu lên mặt phẳng nằm bên PHẢI vật thể.' },
        { q: 'Nếu một chi tiết cơ khí dài 20 mm được in trên giấy với tỷ lệ phóng to 5:1, con số kích thước ghi trên bản vẽ là bao nhiêu?', opts: ['100', '20 (luôn ghi kích thước THẬT của chi tiết)', '4', '25'], ans: 1, exp: 'Con số kích thước trên bản vẽ kỹ thuật luôn phản ánh kích thước THẬT ngoài đời của vật thể, không phụ thuộc tỷ lệ phóng to hay thu nhỏ.' },
        { q: 'Tỷ lệ nào sau đây KHÔNG nằm trong dãy tỷ lệ tiêu chuẩn ISO 5455 / TCVN 7286?', opts: ['1:2', '2:1', '1:3.5', '1:5'], ans: 2, exp: 'Dãy tỷ lệ chuẩn là bội của 1, 2, 5 (1:1, 1:2, 1:5, 1:10, 2:1, 5:1...); không dùng tỷ lệ lẻ như 1:3.5.' },
        { q: 'Tỷ lệ 2:1 trên khung tên bản vẽ có ý nghĩa là gì?', opts: ['Tỷ lệ thu nhỏ 2 lần', 'Tỷ lệ phóng to 2 lần (hình vẽ trên giấy lớn gấp đôi vật thật)', 'Bản vẽ có 2 chi tiết', 'Vật thể dày 2 mm'], ans: 1, exp: 'Tỷ lệ = Kích thước trên hình vẽ : Kích thước thật. Vậy 2:1 là tỷ lệ phóng to 2 lần.' },
        { q: 'Trên bản vẽ cơ khí, ký hiệu vật liệu "C45" biểu thị loại vật liệu nào?', opts: ['Nhôm nguyên chất', 'Thép cacbon chất lượng tốt có hàm lượng khoảng 0.45% C', 'Nhựa PVC', 'Đồng thau'], ans: 1, exp: 'Thép C45 (khoảng 0.45% Cacbon) là mác thép chế tạo trục, bánh răng cực kỳ phổ biến trong cơ khí.' },
        { q: 'Mũi tên đường kích thước tiêu chuẩn trong bản vẽ cơ khí là loại nào?', opts: ['Gạch xiên 45°', 'Mũi tên đặc nhọn (Closed filled) có góc mở khoảng 15°–30°', 'Dấu chấm tròn', 'Không có mũi tên'], ans: 1, exp: 'Bản vẽ cơ khí chuẩn ISO/TCVN dùng mũi tên đặc (Closed filled).' },
        { q: 'Ký hiệu nhận diện phương pháp chiếu góc thứ nhất (ISO-E) trên khung tên có hình gì?', opts: ['Hình vuông và tam giác', 'Hình thang cân (hình chóp cụt) đặt bên TRÁI, hai vòng tròn đồng tâm đặt bên PHẢI', 'Hai vòng tròn đồng tâm đặt bên trái, hình chóp cụt đặt bên phải', 'Ngôi sao 5 cánh'], ans: 1, exp: 'Nhìn hình chóp cụt từ trái sang phải thấy đáy nhỏ nằm trong đáy lớn ở bên phải → chóp cụt trái, vòng tròn phải là góc thứ nhất!' },
        { q: 'Khối "Yêu cầu kỹ thuật" (về nhiệt luyện, sơn mạ, độ cứng, vát mép...) thường được viết ở vị trí nào trên tờ bản vẽ?', opts: ['Góc trên bên trái', 'Phía trên khung tên bản vẽ', 'Phía sau tờ giấy', 'Đè lên hình chiếu đứng'], ans: 1, exp: 'Yêu cầu kỹ thuật chung được trình bày thành các gạch đầu dòng gọn gàng ngay phía trên khung tên.' },
        { q: 'Quy ước cơ bản nào giúp đọc hiểu chiều sâu của vật thể khi có đủ 3 hình chiếu vuông góc (Đứng – Bằng – Cạnh)?', opts: ['Đứng và Bằng có cùng chiều dài; Đứng và Cạnh có cùng chiều cao; Bằng và Cạnh có cùng chiều rộng', 'Cả 3 hình đều giống hệt nhau', 'Chỉ cần chiều cao bằng nhau', 'Không liên hệ với nhau'], ans: 0, exp: 'Nguyên lý gióng 3 hình chiếu: Đứng–Bằng bằng chiều dài (X); Đứng–Cạnh bằng chiều cao (Z); Bằng–Cạnh bằng chiều rộng (Y).' }
      ],
      summary: 'Bản vẽ cơ khí TCVN tuân thủ chiếu góc thứ nhất (Bằng dưới Đứng, Cạnh phải Đứng), tỷ lệ chuẩn ISO, con số kích thước luôn là kích thước thật và đủ 5 thành phần bắt buộc.'
    },
    {
      id: 34, chapterId: 9, title: 'Bài 34. Vẽ hình chiếu vuông góc',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'mech-orthographic',
      objectives: [
        'Thành thạo kỹ thuật gióng 3 hình chiếu vuông góc (Đứng – Bằng – Cạnh) chính xác tuyệt đối bằng đường gióng XLINE và đường phân giác 45°.',
        'Biết cách chuyển đổi chính xác từ vật thể không gian 3D (hình chiếu trục đo) sang 3 hình chiếu phẳng 2D có đầy đủ nét thấy và nét khuất.',
        'Thực hành kiểm tra tính tương ứng 1-1 của từng cạnh, lỗ, bậc giữa cả 3 hình chiếu.'
      ],
      coreKnowledge: [
        '<strong>Phương pháp dựng 3 hình chiếu bằng đường phân giác 45° (Kỹ thuật kinh điển trên AutoCAD):</strong><br/>1) Dựng <strong>Hình chiếu đứng</strong> (thể hiện chiều Dài $L$ và chiều Cao $H$ — chọn hướng nhìn sao cho thể hiện đặc trưng hình dáng rõ nhất và ít nét khuất nhất).<br/>2) Kẻ các đường gióng thẳng đứng <code>XL → V</code> từ hình chiếu đứng xuống dưới để dựng <strong>Hình chiếu bằng</strong> (thể hiện chiều Dài $L$ và chiều Rộng $W$).<br/>3) Kẻ một <strong>đường phân giác nghiêng 45°</strong> ở góc phần tư dưới-phải (gõ <code>XL ↵ A ↵ 45 ↵</code>).<br/>4) Từ mọi cạnh ngang của hình chiếu bằng, gióng ngang sang phải chạm đường 45°, rồi từ giao điểm đó gióng thẳng đứng lên trên cắt các đường gióng ngang từ hình chiếu đứng → ta thu được <strong>Hình chiếu cạnh</strong> chính xác 100% mà không cần đo lại chiều rộng $W$!',
        '<strong>Thứ tự ưu tiên khi nét trùng nhau trên hình chiếu:</strong> Nét liền đậm (bao thấy) ưu tiên cao nhất → che khuất Nét đứt (cạnh khuất) → che khuất Nét chấm gạch (đường tâm).'
      ],
      commands: [
        { cmd: 'XLINE (H/V/A)', alias: 'XL', desc: 'Kẻ đường gióng ngang, dọc và đường phân giác 45° cực nhanh' },
        { cmd: 'TRIM', alias: 'TR', desc: 'Cắt gọn các khung giao của đường gióng để lấy đúng hình chiếu cạnh' },
        { cmd: 'RAY', alias: 'RAY', desc: 'Tạo tia gióng một chiều sạch sẽ từ các đỉnh hình chiếu' }
      ],
      syntaxDetails: [
        { cmd: 'Tạo đường phân giác 45° chuyển chiều rộng', syntax: 'XL ↵ → A ↵ (Angle) → 45 ↵ → Click điểm gốc nằm ở góc phần tư dưới phải giữa Hình chiếu đứng và Bằng', detail: 'Đảm bảo chiều rộng $W$ từ hình chiếu bằng phản chiếu chính xác sang hình chiếu cạnh với sai số bằng 0.' }
      ],
      steps: [
        'Bước 1: Mở AutoCAD Lab, bật Layer <code>Net_Manh</code> để kẻ lưới gióng và đường chéo 45°.',
        'Bước 2: Chuyển Layer <code>Net_Dam</code>, vẽ Hình chiếu đứng của khối chữ L bậc (dài 100, cao 70, bậc cao 25 dày 30) có 1 lỗ tròn Ø20 ở phần đáy.',
        'Bước 3: Gióng xuống vẽ Hình chiếu bằng (dài 100, rộng 60) thể hiện rõ hình tròn Ø20 và đường gân bậc.',
        'Bước 4: Gióng qua đường 45° dựng Hình chiếu cạnh (rộng 60, cao 70) và vẽ 2 đường nét đứt (<code>Net_Khuat</code>) biểu diễn lỗ Ø20 xuyên qua đáy.'
      ],
      interactiveHint: 'Kết hợp Layer Net_Manh (đường gióng), Net_Dam (nét thấy), Net_Khuat (nét đứt) và Net_Tam (trục tâm) trong AutoCAD Lab để vẽ trọn bộ 3 hình chiếu vuông góc!',
      example: 'Khi dựng 3 hình chiếu của một gối đỡ chữ U có lỗ bắt bu-lông ở đáy: trên hình chiếu bằng lỗ là vòng tròn thấy (Net_Dam), còn khi gióng lên hình chiếu đứng và hình chiếu cạnh, lỗ nằm bên trong thân gối nên được thể hiện bằng cặp nét đứt song song (Net_Khuat) kèm đường trục tâm ở giữa.',
      exercises: [
        { level: 'Cơ bản', task: 'Vẽ đủ 3 hình chiếu vuông góc (Đứng – Bằng – Cạnh) của một khối hộp 80×50×40 mm có rãnh bậc 30×20 mm ở góc trên bên phải.' },
        { level: 'Trung bình', task: 'Bổ sung 1 lỗ tròn Ø20 xuyên đứng từ trên xuống chính giữa mặt đáy của khối trên và thể hiện đúng nét thấy/nét khuất trên cả 3 hình chiếu.' },
        { level: 'Nâng cao', task: 'Từ 2 hình chiếu Đứng và Bằng của một chi tiết có mặt vát xiên 45°, hãy tự dựng chính xác hình chiếu thứ 3 (Hình chiếu cạnh) bằng đường phân giác 45°.' }
      ],
      quizzes: [
        { q: 'Để chuyển chính xác kích thước chiều RỘNG từ Hình chiếu bằng sang Hình chiếu cạnh mà không cần đo lại từng đoạn, ta dùng đường phụ nghiêng bao nhiêu độ?', opts: ['30°', '45°', '60°', '90°'], ans: 1, exp: 'Đường phân giác góc 45° phản xạ chính xác khoảng cách phương Y sang phương X (tan45° = 1).' },
        { q: 'Hình chiếu ĐỨNG thể hiện trực tiếp hai kích thước nào của vật thể?', opts: ['Chiều dài và chiều rộng', 'Chiều dài và chiều cao', 'Chiều rộng và chiều cao', 'Chỉ thể hiện chiều cao'], ans: 1, exp: 'Hình chiếu đứng (nhìn từ trước vào) cho thấy Chiều dài (X) và Chiều cao (Z).' },
        { q: 'Hình chiếu BẰNG thể hiện trực tiếp hai kích thước nào của vật thể?', opts: ['Chiều dài và chiều rộng', 'Chiều dài và chiều cao', 'Chiều rộng và chiều cao', 'Chỉ chiều rộng'], ans: 0, exp: 'Hình chiếu bằng (nhìn từ trên xuống) cho thấy Chiều dài (X) và Chiều rộng (Y).' },
        { q: 'Hình chiếu CẠNH thể hiện trực tiếp hai kích thước nào của vật thể?', opts: ['Chiều dài và chiều rộng', 'Chiều dài và chiều cao', 'Chiều rộng và chiều cao', 'Chỉ chiều dài'], ans: 2, exp: 'Hình chiếu cạnh (nhìn từ trái sang) cho thấy Chiều rộng (Y) và Chiều cao (Z).' },
        { q: 'Khi trên cùng một vị trí của hình chiếu, một đường bao THẤY (nét liền đậm) trùng khít lên một cạnh KHUẤT (nét đứt), ta phải vẽ nét nào?', opts: ['Vẽ nét đứt đè lên', 'Chỉ vẽ nét liền đậm (nét thấy ưu tiên cao nhất)', 'Vẽ cả hai nét song song', 'Bỏ trống không vẽ'], ans: 1, exp: 'Thứ tự ưu tiên hiển thị: Nét liền đậm (thấy) > Nét đứt (khuất) > Nét chấm gạch (tâm).' },
        { q: 'Tiêu chí quan trọng nhất khi chọn hướng chiếu cho Hình chiếu ĐỨNG (hình chiếu chính) là gì?', opts: ['Chọn hướng có nhiều nét khuất nhất', 'Chọn hướng thể hiện rõ đặc trưng hình dáng nhất của vật thể, ít nét khuất nhất và ở vị trí làm việc tự nhiên', 'Chọn hướng vật thể nhỏ nhất', 'Chọn hướng bất kỳ'], ans: 1, exp: 'Hình chiếu đứng phải cung cấp nhiều thông tin nhất về kết cấu vật thể và hạn chế tối đa nét khuất.' },
        { q: 'Một lỗ trụ tròn xuyên đứng từ trên xuống sẽ có hình chiếu dạng gì trên Hình chiếu bằng và Hình chiếu đứng?', opts: ['Cả hai đều là hình tròn', 'Hình chiếu bằng là đường tròn; Hình chiếu đứng là hình chữ nhật (vẽ bằng nét đứt nếu không cắt) kèm đường tâm ở giữa', 'Hình chiếu bằng là hình vuông', 'Cả hai là tam giác'], ans: 1, exp: 'Nhìn từ trên thấy đường tròn; nhìn ngang thấy hình chữ nhật giới hạn bởi 2 đường sinh (khuất nếu chưa cắt).' },
        { q: 'Lệnh nào tiện lợi nhất để tạo hệ thống đường gióng vô hạn ngang/dọc khi dựng 3 hình chiếu?', opts: ['CIRCLE', 'XLINE (XL)', 'SPLINE', 'HATCH'], ans: 1, exp: 'XLINE với tùy chọn H (ngang), V (dọc), A (góc 45°) chuyên dùng để dựng lưới đường gióng.' },
        { q: 'Các đường gióng phụ (XLINE) sau khi dựng xong 3 hình chiếu cần được xử lý thế nào?', opts: ['Giữ nguyên in đậm lên giấy', 'Đặt vào Layer riêng có chế độ No Plot (không in) hoặc xóa bỏ sạch sẽ', 'Chuyển thành nét đứt đậm', 'Tô Hatch vào giữa các đường gióng'], ans: 1, exp: 'Đường gióng chỉ hỗ trợ dựng hình, cần tắt/xóa hoặc đặt ở Layer No Plot để bản vẽ in ra sạch đẹp.' },
        { q: 'Với một chi tiết đơn giản dạng trụ tròn xoay đồng trục (như chiếc bu-lông tròn hoặc trục trơn), cần tối thiểu bao nhiêu hình chiếu để diễn tả đầy đủ hình dạng?', opts: ['Bắt buộc luôn phải vẽ đủ 6 hình chiếu', 'Chỉ cần 1 hình chiếu (kèm ký hiệu Ø trên kích thước) là đủ rõ ràng', 'Ít nhất 4 hình chiếu', 'Không vẽ được'], ans: 1, exp: 'Nguyên tắc tiết kiệm hợp lý: số lượng hình chiếu là ít nhất nhưng đủ diễn tả trọn vẹn vật thể. Trục tròn xoay có ký hiệu Ø chỉ cần 1 hình chiếu chính (hoặc kèm mặt cắt rãnh then).' }
      ],
      summary: 'Nguyên lý gióng 3 hình chiếu (Đứng: Dài–Cao, Bằng: Dài–Rộng, Cạnh: Rộng–Cao) kết hợp đường phân giác 45° (XL) và thứ tự ưu tiên nét là nền tảng tuyệt đối của thiết kế cơ khí.'
    },
    {
      id: 35, chapterId: 9, title: 'Bài 35. Vẽ chi tiết cơ khí',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'mech-part',
      objectives: [
        'Nắm vững phương pháp triển khai bản vẽ chế tạo của 3 nhóm chi tiết cơ khí điển hình: Chi tiết dạng Trục, Chi tiết dạng Đĩa/Mặt bích và Chi tiết dạng Giá đỡ/Tấm bản mã.',
        'Thực hành vẽ chuẩn xác các yếu tố kết cấu cơ khí: góc vát mép (Chamfer 2×45°), góc bo lượn (Fillet R3–R15), rãnh thoát dao, lỗ ren và rãnh then.',
        'Hoàn thiện bản vẽ chế tạo chi tiết có đầy đủ kích thước gia công, độ nhám và khung tên.'
      ],
      coreKnowledge: [
        '<strong>1. Chi tiết dạng Trục (Shaft):</strong> Đặt trục nằm ngang theo tư thế gia công trên máy tiện! Dùng 1 hình chiếu đứng chính + các <strong>mặt cắt rời</strong> tại vị trí rãnh then hoặc lỗ ngang. Chú ý vát mép đầu trục <code>C2 (2×45°)</code>, rãnh thoát đá mài tại chân vai trục và ghi dung sai cổ trục lắp ổ lăn.',
        '<strong>2. Chi tiết dạng Đĩa / Mặt bích / Bánh răng (Flange/Gear):</strong> Thường dùng 2 hình biểu diễn: 1 hình chiếu chính (thấy vòng tròn chia lỗ bu-lông bằng nét chấm gạch mảnh và các lỗ bố trí bằng <code>Polar ARRAY</code>) + 1 hình cắt dọc đứng.',
        '<strong>3. Chi tiết dạng Tấm bản mã / Gối đỡ (Bracket/Plate):</strong> Vẽ mặt phẳng có nhiều lỗ làm hình chiếu chính, bo góc <code>FILLET</code> tránh tập trung ứng suất, ghi kích thước khoảng cách giữa các tâm lỗ xuất phát từ chuẩn công nghệ.'
      ],
      commands: [
        { cmd: 'FILLET / CHAMFER', alias: 'F / CHA', desc: 'Tạo góc lượn chuyển tiếp và vát mép đầu trục/miệng lỗ' },
        { cmd: 'ARRAY (Polar)', alias: 'AR', desc: 'Bố trí đều các lỗ bu-lông trên vòng chia mặt bích' },
        { cmd: 'MIRROR', alias: 'MI', desc: 'Dựng nhanh nửa còn lại của trục hoặc gối đỡ đối xứng' }
      ],
      syntaxDetails: [
        { cmd: 'Ký hiệu vát mép 45° gọn chuẩn TCVN', syntax: 'Vát mép 2×45° ghi gọn là 2×45° (hoặc C2) bằng MLEADER chỉ thẳng vào cạnh vát', detail: 'Nếu góc vát khác 45° (vd 30°), bắt buộc phải ghi riêng chiều dài và góc bằng DLI + DAN.' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Bài thực hành #2: Chi tiết cơ khí – Bản mã</strong>.',
        'Bước 2: Dựng tấm bản mã 140×90 mm trên Layer <code>Net_Dam</code>, dùng <code>FILLET</code> bo 4 góc bán kính R15.',
        'Bước 3: Vẽ 2 lỗ bu-lông đối xứng R12 (Ø24) và 1 lỗ trung tâm R18 (Ø36), thêm đường tâm trên Layer <code>Net_Tam</code>.',
        'Bước 4: Ghi đầy đủ kích thước bằng <code>DIM</code> và bấm <strong>Kiểm tra bài vẽ</strong> để hệ thống đánh giá độ chính xác.'
      ],
      interactiveHint: 'Bài học này gắn trực tiếp với Bài thực hành #2 (Bản mã cơ khí) trên AutoCAD Lab! Bấm "Mở thực hành ngay" để thực hiện.',
      example: 'Bản vẽ chế tạo trục bậc truyền động dài 180 mm gồm 3 đoạn Ø20, Ø30, Ø25: kỹ sư đặt trục nằm ngang, dùng <code>LINE</code> + <code>MIRROR</code> vẽ nhanh nửa trên rồi lật xuống nửa dưới, dùng <code>CHAMFER 2×45°</code> ở hai đầu trục, vẽ thêm 1 mặt cắt rời rãnh then rộng 8 mm và ghi đủ dung sai cổ trục.',
      exercises: [
        { level: 'Cơ bản', task: 'Hoàn thành Bài thực hành #2 (Chi tiết bản mã cơ khí) trên AutoCAD Lab đạt 100%.' },
        { level: 'Trung bình', task: 'Vẽ hình chiếu đứng một trục bậc nằm ngang dài 150 mm gồm 3 đoạn: đoạn trái Ø30 dài 40, đoạn giữa Ø44 dài 70, đoạn phải Ø30 dài 40, vát mép 2×45° ở hai đầu.' },
        { level: 'Nâng cao', task: 'Vẽ hoàn chỉnh bản vẽ chi tiết một mặt bích tròn ngoài Ø140, lỗ trong Ø50, 6 lỗ bu-lông Ø12 nằm trên vòng chia Ø100 kèm hình cắt đứng dày 16 mm.' }
      ],
      quizzes: [
        { q: 'Khi vẽ bản vẽ chế tạo chi tiết dạng TRỤC bậc, ta nên đặt trục theo phương nào trên tờ bản vẽ?', opts: ['Thẳng đứng', 'Nằm ngang (trùng với tư thế gá đặt gia công trên máy tiện)', 'Nghiêng 45°', 'Nghiêng 30°'], ans: 1, exp: 'Chi tiết trục luôn đặt nằm ngang trên bản vẽ để thuận tiện trực tiếp cho thợ tiện đọc và gia công.' },
        { q: 'Ký hiệu vát mép "2×45°" (hoặc "C2") ở hai đầu một trục thép có mục đích gì?', opts: ['Giảm chiều dài trục', 'Dễ lắp ráp vòng bi/đai ốc vào trục và loại bỏ cạnh sắc tránh gây đứt tay', 'Để đo góc bằng thước', 'Tăng khối lượng trục'], ans: 1, exp: 'Vát mép 45° giúp dẫn hướng lắp ghép dễ dàng và an toàn khi thao tác cầm nắm.' },
        { q: 'Vòng tròn đi qua tâm của 6 lỗ bu-lông trên mặt bích được gọi là vòng tròn chia (Pitch Circle) và phải vẽ bằng nét gì?', opts: ['Nét liền đậm', 'Nét gạch chấm mảnh (CENTER)', 'Nét đứt đậm', 'Nét lượn sóng'], ans: 1, exp: 'Vòng tròn chia lỗ là đường tâm nên luôn vẽ bằng nét chấm gạch mảnh (Layer Net_Tam).' },
        { q: 'Rãnh nhỏ được cắt lõm vào ngay chân vai chuyển bậc của trục (giữa đoạn Ø30 và Ø44) có tên gọi và chức năng gì?', opts: ['Rãnh trang trí', 'Rãnh thoát dao / rãnh thoát đá mài để dao cắt không va vào vai trục và vòng bi áp sát mặt vai', 'Rãnh chứa dầu bôi trơn', 'Rãnh bắt vít'], ans: 1, exp: 'Rãnh thoát dao giúp đá mài gia công hết chiều dài cổ trục và mặt đầu vòng bi tì khít hoàn toàn vào vai trục.' },
        { q: 'Để biểu diễn hình dạng và kích thước của một rãnh then nằm trên thân trục tròn, hình biểu diễn nào gọn và rõ nhất?', opts: ['Vẽ thêm 3 hình chiếu phụ', 'Vẽ 1 Mặt cắt rời đặt gần vị trí rãnh then', 'Chỉ ghi chú bằng chữ', 'Tô màu đỏ lên rãnh'], ans: 1, exp: 'Mặt cắt rời ngang qua rãnh then cho thấy ngay chiều rộng b và chiều sâu t của rãnh then cực kỳ rõ.' },
        { q: 'Trong bản vẽ chi tiết cơ khí, một lỗ có ghi "M10" có ý nghĩa gì?', opts: ['Lỗ trơn đường kính 10 mm', 'Lỗ ren hệ mét bước lớn có đường kính danh nghĩa 10 mm', 'Chiều sâu lỗ 10 mm', '10 lỗ giống nhau'], ans: 1, exp: 'Chữ M là ký hiệu ren tam giác hệ Mét (Metric thread), số 10 là đường kính ngoài danh nghĩa d = 10 mm.' },
        { q: 'Khi vẽ lỗ ren trên hình chiếu vuông góc với trục lỗ (nhìn thẳng vào miệng lỗ), đường chân ren (vòng ngoài) được vẽ như thế nào theo TCVN?', opts: ['Vòng tròn khép kín nét liền đậm', 'Cung tròn nét liền mảnh hở khoảng 1/4 vòng (vẽ 3/4 đường tròn)', 'Đường tròn nét đứt', 'Hình lục giác'], ans: 1, exp: 'Quy ước TCVN/ISO: vòng chân ren vẽ bằng nét liền mảnh kéo dài đúng 3/4 đường tròn (hở 1/4 góc phần tư).' },
        { q: 'Khi vẽ chi tiết trục bậc đối xứng trên AutoCAD, tổ hợp lệnh nào cho tốc độ dựng hình nhanh và chính xác nhất?', opts: ['Vẽ nửa trên trục bằng LINE/CHAMFER rồi dùng MIRROR lật qua trục tâm xuống nửa dưới', 'Dùng lệnh SPLINE vẽ tự do', 'Dùng lệnh ELLIPSE', 'Vẽ từng hình vuông rời'], ans: 0, exp: 'Vẽ 1 nửa phía trên đường tâm rồi MIRROR qua trục tâm đảm bảo trục đối xứng 100%.' },
        { q: 'Ký hiệu "Ø12 THRU" (hoặc "Ø12 suốt") bên cạnh một lỗ khoan có nghĩa là gì?', opts: ['Lỗ khoan sâu 12 mm', 'Lỗ đường kính 12 mm khoan xuyên suốt hoàn toàn qua chiều dày chi tiết', 'Lỗ côn', 'Lỗ có ren'], ans: 1, exp: 'THRU (Through) chỉ lỗ khoan xuyên thủng qua toàn bộ chiều dày tấm/chi tiết.' },
        { q: 'Trên bản vẽ một tấm bản mã có 4 lỗ bắt bu-lông, kích thước vị trí của các lỗ nên được ghi tính từ đâu?', opts: ['Tính từ mép ngoài lỗ này đến mép lỗ kia', 'Tính từ TÂM của các lỗ đến mặt chuẩn (Datum) và khoảng cách giữa các TÂM lỗ', 'Tính ngẫu nhiên', 'Không cần ghi vị trí lỗ'], ans: 1, exp: 'Trong gia công khoan/phay CNC, máy luôn định vị mũi khoan theo tọa độ TÂM lỗ so với mặt chuẩn.' }
      ],
      summary: 'Vẽ chi tiết cơ khí đòi hỏi nắm vững tư thế biểu diễn chuẩn (trục nằm ngang, bích thấy vòng chia), quy ước vẽ ren (3/4 vòng mảnh), vát mép C2, góc lượn Fillet và định vị chính xác theo tâm lỗ.'
    },
    {
      id: 36, chapterId: 9, title: 'Bài 36. Đọc và thực hành bản vẽ lắp',
      labMode: '2d', labPreset: 'ex-mech-plate', diagram: 'mech-assembly',
      objectives: [
        'Hiểu mục đích, nội dung và cấu trúc của một Bản vẽ lắp (Assembly Drawing) so với bản vẽ chi tiết.',
        'Thành thạo quy tắc đánh số vị trí chi tiết (Balloon/MLEADER), lập Bảng kê chi tiết (Bill of Materials – BOM) và phân biệt 4 nhóm kích thước trên bản vẽ lắp.',
        'Đọc hiểu mối lắp ghép ren, mối lắp then, mối lắp ổ lăn và thực hành tách chi tiết từ bản vẽ lắp.'
      ],
      coreKnowledge: [
        '<strong>Bản vẽ lắp (Assembly Drawing) là gì?</strong> Thể hiện hình dạng, vị trí tương quan và nguyên lý lắp ghép của một cụm máy hoàn chỉnh gồm nhiều chi tiết (ví dụ: Van nước, Ê-tô kẹp, Hộp giảm tốc, Con lăn băng tải).',
        '<strong>4 nhóm kích thước ĐẶC TRƯNG trên bản vẽ lắp</strong> (KHÔNG ghi đầy đủ kích thước chế tạo từng chi tiết nhỏ lên bản vẽ lắp!):<br/>1) <em>Kích thước khuôn khổ (bao ngoài):</em> Dài × Rộng × Cao tổng thể của cả cụm máy (để đóng thùng, vận chuyển).<br/>2) <em>Kích thước lắp ghép:</em> Kèm chế độ lắp dung sai (vd: <code>Ø30 H7/k6</code> giữa trục và bạc lót).<br/>3) <em>Kích thước lắp đặt (gắn kết):</em> Khoảng cách tâm lỗ chân đế bắt xuống nền máy.<br/>4) <em>Kích thước đặc tính (tính năng):</em> Khoảng mở tối đa của hàm ê-tô, đường kính cửa ống van.',
        '<strong>Quy tắc đánh số vị trí & Bảng kê (BOM):</strong> Mỗi chi tiết đánh 1 số duy nhất (1, 2, 3...) xếp thẳng hàng ngang/dọc bên ngoài hình vẽ, nối bằng đường dẫn kết thúc bằng chấm tròn đen (trong miền chi tiết) hoặc mũi tên (tại cạnh). <strong>Bảng kê (BOM)</strong> đặt ngay trên khung tên, đánh số thứ tự từ <strong>dưới lên trên</strong> gồm các cột: Vị trí | Tên gọi | Số lượng | Vật liệu | Ghi chú.'
      ],
      commands: [
        { cmd: 'MLEADER (Circle)', alias: 'MLD', desc: 'Tạo bóng số đánh vị trí chi tiết (Balloon 1, 2, 3...) chuyên nghiệp' },
        { cmd: 'TABLE', alias: 'TB', desc: 'Lập Bảng kê chi tiết (BOM) chuẩn TCVN ngay phía trên khung tên' },
        { cmd: 'BLOCK / INSERT', alias: 'B / I', desc: 'Ghép các Block chi tiết tiêu chuẩn (bu-lông, đai ốc, vòng đệm) vào bản vẽ lắp' }
      ],
      syntaxDetails: [
        { cmd: 'Đánh số vị trí thẳng hàng bằng MLEADERALIGN', syntax: 'Tạo các Balloon bằng MLD → Command: MLEADERALIGN ↵ → Chọn tất cả Balloon → Chọn 1 Balloon chuẩn → Bật F8 kéo thẳng hàng', detail: 'Tự động gióng thẳng tắp hàng số vị trí chi tiết xung quanh bản vẽ lắp.' }
      ],
      steps: [
        'Bước 1: Đọc khung tên và Bảng kê (BOM) để biết tên bộ phận lắp, tổng số chi tiết và vật liệu từng chi tiết.',
        'Bước 2: Quan sát hướng gạch HATCH trên hình cắt lắp để phân biệt rõ ranh giới từng chi tiết ghép tiếp xúc nhau.',
        'Bước 3: Xác định các chi tiết tiêu chuẩn (bu-lông, đai ốc, vòng đệm, chốt) và cơ chế hoạt động (chuyển động quay hay tịnh tiến).',
        'Bước 4: Thực hành vẽ cụm lắp ghép đơn giản gồm 2 tấm bản mã ghép bằng 1 bu-lông + đai ốc + vòng đệm kèm đánh số 1–4 trên AutoCAD Lab.'
      ],
      interactiveHint: 'Hãy thử vẽ cụm lắp ghép 2 tấm thép (tô HATCH 2 góc ngược chiều nhau 45° và 135°!) kèm đánh số vị trí bằng TEXT trên AutoCAD Lab.',
      example: 'Khi đọc bản vẽ lắp một bộ Con lăn đỡ trục gồm 5 chi tiết (1-Giá đỡ, 2-Trục, 3-Bánh lăn, 4-Bạc lót đồng, 5-Vòng chặn): nhờ bảng kê BOM và hướng gạch HATCH khác nhau giữa giá đỡ, bạc lót và bánh lăn, người đọc lập tức hiểu trục cố định trên giá đỡ còn bánh lăn quay trơn quanh bạc lót.',
      exercises: [
        { level: 'Cơ bản', task: 'Nêu 4 nhóm kích thước bắt buộc cần ghi trên bản vẽ lắp và giải thích tại sao không ghi mọi kích thước chi tiết nhỏ lên bản vẽ lắp.' },
        { level: 'Trung bình', task: 'Vẽ mặt cắt mối ghép bu-lông liên kết 2 tấm thép dày 15 mm trên AutoCAD Lab (tô HATCH ngược chiều cho 2 tấm, bu-lông không tô HATCH) và đánh số 1, 2, 3, 4.' },
        { level: 'Nâng cao', task: 'Lập cấu trúc Bảng kê chi tiết (BOM) hoàn chỉnh cho cụm lắp ghép bộ kẹp chữ C gồm 5 chi tiết: Thân kẹp (Gang), Vít me (Thép C45), Tay quay (Thép CT3), Đĩa tì (Đồng), Chốt hãm (Thép).' }
      ],
      quizzes: [
        { q: 'Bảng kê các chi tiết (BOM – Bill of Materials) trên bản vẽ lắp theo TCVN được đặt ở vị trí nào?', opts: ['Góc trên bên trái', 'Ngay phía trên khung tên bản vẽ (ghi thứ tự từ dưới lên trên)', 'Ở mặt sau tờ giấy', 'Bên trong hình cắt'], ans: 1, exp: 'Bảng kê đặt sát phía trên khung tên và đánh số từ dưới lên trên để dễ bổ sung thêm dòng khi phát sinh chi tiết.' },
        { q: 'Nhóm kích thước nào KHÔNG CẦN ghi đầy đủ trên bản vẽ lắp?', opts: ['Kích thước bao ngoài (khuôn khổ)', 'Kích thước lắp ghép kèm dung sai (vd: Ø30 H7/g6)', 'Toàn bộ kích thước công nghệ chế tạo nhỏ lẻ của từng chi tiết đơn', 'Kích thước lắp đặt gắn xuống nền'], ans: 2, exp: 'Kích thước gia công nhỏ lẻ thuộc về từng Bản vẽ chi tiết riêng; bản vẽ lắp chỉ ghi 4 nhóm kích thước tổng quát và lắp ghép.' },
        { q: 'Khi vẽ hai bề mặt tiếp xúc phẳng giữa hai chi tiết lắp khít với nhau trên bản vẽ lắp, ta vẽ mấy đường phân cách?', opts: ['2 đường song song cách nhau 1 mm', '1 đường nét liền đậm chung duy nhất', '1 đường nét đứt', 'Không vẽ đường nào'], ans: 1, exp: 'Hai mặt tiếp xúc khít nhau được biểu diễn bằng 1 đường nét liền đậm chung duy nhất.' },
        { q: 'Trong bản vẽ lắp, khi cắt dọc qua mối ghép bu-lông – đai ốc – vòng đệm, ta xử lý gạch HATCH như thế nào?', opts: ['Gạch HATCH toàn bộ bu-lông và đai ốc', 'Bu-lông, đai ốc, vòng đệm khi cắt dọc KHÔNG gạch HATCH; chỉ gạch HATCH 2 tấm bị ghép với hướng ngược nhau', 'Không gạch HATCH 2 tấm bị ghép', 'Tô đặc đen tất cả'], ans: 1, exp: 'Chi tiết tiêu chuẩn cắt dọc (bu-lông, đai ốc, vòng đệm, trục đặc) để trắng không gạch HATCH.' },
        { q: 'Trên đường dẫn đánh số vị trí chi tiết (Balloon), đầu đường dẫn chỉ vào BÊN TRONG bề mặt 1 chi tiết có kích thước rộng kết thúc bằng ký hiệu gì?', opts: ['Mũi tên nhọn', 'Chấm tròn đặc (Dot)', 'Hình vuông rỗng', 'Không có đầu mút'], ans: 1, exp: 'Chỉ vào miền bên trong chi tiết dùng chấm tròn đen; chỉ vào cạnh hoặc chi tiết rất mỏng dùng mũi tên.' },
        { q: 'Lệnh nào trong AutoCAD giúp gióng thẳng hàng loạt các bóng số đánh vị trí chi tiết (MLEADER) chỉ trong 2 giây?', opts: ['ARRAY', 'MLEADERALIGN', 'OFFSET', 'MIRROR'], ans: 1, exp: 'MLEADERALIGN tự động căn thẳng hàng ngang, dọc hoặc song song mọi đối tượng Multileader.' },
        { q: 'Trình tự đọc một bản vẽ lắp hợp lý và khoa học nhất là bước nào trước tiên?', opts: ['Đọc từng kích thước nhỏ trước', 'Đọc khung tên và Bảng kê chi tiết để nắm tổng quan công dụng và danh sách các chi tiết', 'Đo chiều dày giấy', 'Đếm số lượng nét đứt'], ans: 1, exp: 'Đọc khung tên + BOM trước giúp định hình ngay đây là cụm máy gì và gồm bao nhiêu bộ phận trước khi phân tích hình chiếu.' },
        { q: 'Quy tắc nào bắt buộc đối với các đường dẫn đánh số vị trí chi tiết trên bản vẽ lắp?', opts: ['Được phép cắt chéo nhau thoải mái', 'Không được cắt nhau, không song song với đường gạch HATCH và không cắt qua chữ số kích thước', 'Phải vẽ bằng nét đứt', 'Phải dài bằng nhau đúng 50 mm'], ans: 1, exp: 'Đường dẫn vị trí phải rõ ràng, không cắt chéo nhau và nghiêng góc khác với nét HATCH để không gây nhầm lẫn.' },
        { q: 'Công việc lập bản vẽ chế tạo cho từng chi tiết riêng lẻ dựa trên bản vẽ lắp có sẵn gọi là gì?', opts: ['Tô vật liệu', 'Tách chi tiết (Detailing)', 'Chiếu trục đo', 'Nhân bản Block'], ans: 1, exp: 'Tách chi tiết từ bản vẽ lắp là kỹ năng đỉnh cao kiểm chứng người kỹ sư đã hiểu trọn vẹn cấu tạo và nguyên lý làm việc của cụm máy.' },
        { q: 'Nếu trên bản vẽ lắp có 8 chiếc bu-lông M10 giống hệt nhau, ta cần đánh số vị trí như thế nào?', opts: ['Đánh 8 số khác nhau từ 1 đến 8', 'Chỉ đánh 1 số vị trí duy nhất (vd: số 5) cho 1 bu-lông đại diện và ghi Số lượng = 8 trong Bảng kê', 'Không cần đánh số bu-lông', 'Ghi số 5 lên cả 8 bu-lông'], ans: 1, exp: 'Các chi tiết giống hệt nhau mang chung 1 mã số vị trí và thể hiện tổng số lượng trong cột Số lượng của Bảng kê BOM.' }
      ],
      summary: 'Bản vẽ lắp tổng hợp toàn bộ cụm máy với 4 nhóm kích thước đặc trưng, đánh số vị trí khoa học (MLEADER), Bảng kê BOM đặt trên khung tên và quy ước HATCH tách bạch rõ từng chi tiết.'
    },

    // ==================== CHƯƠNG 10 ====================
    {
      id: 37, chapterId: 10, title: 'Bài 37. Tổng quan bản vẽ kiến trúc',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'arch-overview',
      objectives: [
        'Hiểu cấu trúc một bộ hồ sơ bản vẽ thiết kế Kiến trúc hoàn chỉnh: Mặt bằng, Mặt đứng, Mặt cắt và Chi tiết cấu tạo.',
        'Nắm vững tỷ lệ bản vẽ kiến trúc chuẩn TCVN (1:100, 1:50 cho mặt bằng/đứng/cắt; 1:20, 1:10 cho chi tiết vệ sinh/cầu thang) và đơn vị milimét (mm).',
        'Hiểu hệ thống Layer kiến trúc chuẩn và các thông số kích thước tiêu chuẩn xây dựng Việt Nam (tường 110/220 mm, chiều cao tầng, bậc thang).'
      ],
      coreKnowledge: [
        '<strong>4 nhóm bản vẽ cốt lõi trong hồ sơ Kiến trúc:</strong><br/>1) <em>Mặt bằng (Floor Plan):</em> Là hình cắt nằm ngang đi qua công trình ở độ cao khoảng <strong>1.2 – 1.5 m</strong> (cắt ngang qua cửa đi và cửa sổ!) rồi nhìn chiếu từ trên xuống.<br/>2) <em>Mặt đứng (Elevation):</em> Hình chiếu thẳng góc nhìn từ bên ngoài các mặt công trình (Mặt đứng chính, mặt đứng bên) thể hiện thẩm mỹ kiến trúc, vật liệu hoàn thiện, hình dáng mái và cốt cao độ tầng.<br/>3) <em>Mặt cắt (Section):</em> Cắt thẳng đứng qua vị trí phức tạp nhất (thường cắt qua <strong>ô cầu thang</strong> và khu vệ sinh) thể hiện chiều cao thông thủy, dầm sàn, kết cấu mái.<br/>4) <em>Bản vẽ chi tiết (Details):</em> Phóng to tỷ lệ 1:20, 1:10 cho cửa đi, cửa sổ, cầu thang, ban công, WC.',
        '<strong>Các thông số xây dựng tiêu chuẩn tại Việt Nam (mm):</strong><br/>• Tường gạch ống xây 1 hàng (tường ngăn): dày <strong>110 mm</strong> (gồm trát vữa, thô 100 mm).<br/>• Tường gạch xây 2 hàng (tường bao che, chịu lực): dày <strong>220 mm</strong> (hoặc 200 mm).<br/>• Chiều cao thông thủy tầng 1 nhà phố: <strong>3600 – 3900 mm</strong>; tầng 2 trở lên: <strong>3300 – 3600 mm</strong>.<br/>• Cửa chính: rộng 1200–2400 mm, cao 2200–2400 mm; Cửa phòng ngủ: rộng <strong>800 – 900 mm</strong>, cao 2200 mm; Cửa WC: rộng <strong>700 – 750 mm</strong>.'
      ],
      commands: [
        { cmd: 'LAYER', alias: 'LA', desc: 'Tạo bộ Layer kiến trúc: KT_Truc, KT_Cot, KT_Tuong, KT_Cua, KT_NoiThat, KT_Dim, KT_Text' },
        { cmd: 'MLINE', alias: 'ML', desc: 'Vẽ nhanh tường đôi song song (hoặc dùng LINE + OFFSET linh hoạt hơn)' },
        { cmd: 'DIMSTYLE', alias: 'D', desc: 'Cấu hình DimStyle kiến trúc với đầu gạch xiên (Architectural Tick) tỷ lệ 1:50 và 1:100' }
      ],
      syntaxDetails: [
        { cmd: 'Quy ước 3 lớp kích thước chuẩn bao quanh Mặt bằng kiến trúc', syntax: 'Lớp 1 (trong cùng): Kích thước từng mảng tường, lỗ cửa | Lớp 2 (giữa): Khoảng cách giữa các trục cột | Lớp 3 (ngoài cùng): Kích thước tổng chiều dài/rộng ngôi nhà', detail: 'Luôn kiểm tra tổng lớp 1 = tổng lớp 2 = lớp 3 để đảm bảo không có sai số cộng trừ!' }
      ],
      steps: [
        'Bước 1: Chuẩn bị hệ Layer Kiến trúc phân cấp rõ độ đậm nét: Cột & Tường cắt đậm nhất (0.4–0.5 mm) → Cửa & Cầu thang trung bình (0.25 mm) → Nội thất, Hatch, Kích thước, Lưới trục mảnh (0.13–0.18 mm).',
        'Bước 2: Thiết lập DimStyle gạch xiên 45° tỷ lệ 1:100 (Fit = 100) và 1:50 (Fit = 50).',
        'Bước 3: Xác định lưới trục định vị (1, 2, 3 và A, B, C) trước khi dựng tường.'
      ],
      interactiveHint: 'Mở Bài thực hành #3 (Mặt bằng nhà) trên AutoCAD Lab để trải nghiệm trực quan cách tổ chức tường bao và vách ngăn.',
      example: 'Một ngôi nhà phố rộng 5000 mm dài 15000 mm gồm 3 trục ngang (1, 2, 3) và 4 trục dọc (A, B, C, D). Trên bản vẽ mặt bằng tỷ lệ 1:100, các cột 220×220 mm đặt tại giao điểm lưới trục, tường bao dày 220 mm và tường ngăn phòng dày 110 mm.',
      exercises: [
        { level: 'Cơ bản', task: 'Giải thích vì sao mặt phẳng cắt ngang tạo nên Mặt bằng kiến trúc lại chọn ở độ cao 1.2 – 1.5 m so với nền nhà chứ không phải sát sàn 0.1 m.' },
        { level: 'Trung bình', task: 'Liệt kê chiều dày tường bao, tường ngăn, chiều rộng cửa phòng ngủ, cửa WC và chiều cao tầng tiêu chuẩn của nhà ở dân dụng Việt Nam (đơn vị mm).' },
        { level: 'Nâng cao', task: 'Phân cấp độ dày nét in (mm) hợp lý cho 7 Layer kiến trúc: KT_Cot, KT_TuongCat, KT_Cua, KT_NoiThat, KT_SanHatch, KT_KichThuoc, KT_LuoiTruc.' }
      ],
      quizzes: [
        { q: 'Bản chất của bản vẽ MẶT BẰNG KIẾN TRÚC là hình cắt nằm ngang đi qua ngôi nhà ở độ cao khoảng bao nhiêu so với mặt sàn?', opts: ['0.1 m sát sàn', '1.2 m – 1.5 m (để cắt ngang qua cả tường, cửa đi và cửa sổ)', '3.5 m sát trần', 'Trên nóc mái'], ans: 1, exp: 'Mặt phẳng cắt ngang cao ~1.2–1.5 m đi qua bệ cửa sổ và thân cửa đi giúp thể hiện trọn vẹn vị trí mọi cửa và vách ngăn.' },
        { q: 'Bề dày tiêu chuẩn phổ biến của tường ngăn phòng (tường gạch 1 hàng trát 2 mặt) và tường bao che (tường đôi) tại Việt Nam lần lượt là bao nhiêu?', opts: ['50 mm và 100 mm', '110 mm và 220 mm', '300 mm và 500 mm', '20 mm và 40 mm'], ans: 1, exp: 'Tường đơn (tường 10) hoàn thiện dày ~110 mm; tường đôi (tường 20) hoàn thiện dày ~220 mm.' },
        { q: 'Mặt cắt kiến trúc thường được chọn cắt đi qua bộ phận nào quan trọng nhất của ngôi nhà nhiều tầng?', opts: ['Phòng kho', 'Ô cầu thang và khu vệ sinh/thông tầng', 'Bờ tường rào ngoài sân', 'Sân thượng trống'], ans: 1, exp: 'Cắt qua cầu thang giúp thể hiện rõ chiều cao tầng, số bậc thang, dầm chiếu nghỉ và kết nối giữa các tầng.' },
        { q: 'Trên mặt bằng kiến trúc chuẩn, 3 lớp kích thước phía ngoài công trình được sắp xếp từ TRONG RA NGOÀI theo thứ tự nào?', opts: ['Tổng → Trục → Cửa', 'Lớp 1: Mảng tường & lỗ cửa → Lớp 2: Khoảng cách trục cột → Lớp 3: Tổng chiều dài/rộng nhà', 'Trục → Tổng → Cửa', 'Chỉ cần ghi 1 lớp tổng'], ans: 1, exp: 'Sắp xếp từ chi tiết nhất (tường/cửa) ở trong đến khoảng cách trục ở giữa và kích thước bao tổng ngoài cùng.' },
        { q: 'Tỷ lệ in ấn phổ biến nhất cho bản vẽ Mặt bằng nhà ở dân dụng trên khổ giấy A3 là tỷ lệ nào?', opts: ['1:1', '1:2', '1:50 hoặc 1:100', '1:10000'], ans: 2, exp: 'Nhà ở dân dụng thường trình bày Mặt bằng/Mặt đứng/Mặt cắt ở tỷ lệ 1:50 hoặc 1:100.' },
        { q: 'Chiều rộng thông thủy phổ biến cho cửa đi vào phòng ngủ là khoảng bao nhiêu mm?', opts: ['400 mm', '800 – 900 mm', '2000 mm', '3000 mm'], ans: 1, exp: 'Cửa phòng ngủ thường rộng 800–900 mm để dễ di chuyển và mang vác đồ nội thất (giường, tủ); cửa WC rộng 700–750 mm.' },
        { q: 'Trong bản vẽ kiến trúc, đối tượng nào cần in với độ dày nét ĐẬM NHẤT để tạo chiều sâu trực quan cho bản vẽ?', opts: ['Đường lưới trục', 'Nét cắt tường và cột bê tông', 'Đường gạch lát sàn', 'Đường kích thước'], ans: 1, exp: 'Tường và cột bị mặt phẳng cắt đi qua phải in nét đậm nhất (0.4–0.5 mm) để làm nổi bật khung không gian công trình.' },
        { q: 'Đơn vị chiều dài tiêu chuẩn dùng trên toàn bộ bản vẽ thiết kế kiến trúc ở Việt Nam là gì?', opts: ['Inch', 'Milimét (mm) — riêng cốt cao độ ghi bằng Mét (m) có 3 số thập phân', 'Kilômét', 'Feet'], ans: 1, exp: 'TCVN quy định kích thước bản vẽ kiến trúc dùng milimét (mm), còn cốt cao độ dùng mét (vd: +3.600).' },
        { q: 'Bản vẽ Mặt đứng kiến trúc KHÔNG thể hiện trực tiếp thông tin nào sau đây?', opts: ['Hình dáng mái, ban công, mặt tiền công trình', 'Cốt cao độ các tầng', 'Vị trí ổ cắm điện âm tường bên trong phòng ngủ', 'Vật liệu hoàn thiện mặt ngoài (sơn, kính, lam gỗ)'], ans: 2, exp: 'Mặt đứng chỉ thể hiện diện mạo bên ngoài công trình; ổ cắm bên trong nằm ở bản vẽ mặt bằng điện.' },
        { q: 'Khi vẽ bản vẽ kiến trúc trong AutoCAD Model Space cho ngôi nhà rộng 5 m dài 15 m, ta nhập kích thước vẽ là bao nhiêu?', opts: ['50 × 150 mm (tự chia 100)', '5000 × 15000 (luôn vẽ tỷ lệ thật 1:1 bằng mm)', '5 × 15', '500 × 1500'], ans: 1, exp: 'Luôn vẽ tỷ lệ thật 1:1 theo milimét (5000 × 15000) trong Model Space; chỉ thu nhỏ tỷ lệ 1:100 ở Viewport trên Layout.' }
      ],
      summary: 'Bản vẽ kiến trúc gồm Mặt bằng, Mặt đứng, Mặt cắt và Chi tiết. Luôn vẽ 1:1 bằng mm trong Model, nắm vững tường 110/220 mm, 3 lớp kích thước chuẩn và phân cấp đậm–mảnh rõ rệt.'
    },
    {
      id: 38, chapterId: 10, title: 'Bài 38. Vẽ mặt bằng nhà',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'arch-floorplan',
      objectives: [
        'Thực hành quy trình 7 bước chuyên nghiệp dựng hoàn chỉnh một Mặt bằng nhà ở trên AutoCAD.',
        'Sử dụng nhuần nhuyễn tổ hợp lệnh dựng tường (XLINE, OFFSET, TRIM, FILLET R=0), đục lỗ cửa và chèn Block cửa đi/cửa sổ.',
        'Hoàn thành bài thực hành vẽ mặt bằng nhà và ký hiệu cửa trên AutoCAD Lab với hệ thống chấm điểm tự động.'
      ],
      coreKnowledge: [
        '<strong>Quy trình 7 bước vàng dựng Mặt bằng nhà siêu tốc & chính xác:</strong><br/>1) <em>Dựng Lưới trục (Layer KT_Truc):</em> Kẻ trục 1, 2, 3 và A, B, C theo khoảng cách nhịp (vd: 4000, 3500 mm), đánh ký hiệu vòng tròn trục ở hai đầu.<br/>2) <em>Đặt Cột bê tông (Layer KT_Cot):</em> Vẽ hình chữ nhật 220×220 mm tại giao điểm các trục và tô đặc <code>SOLID</code>.<br/>3) <em>Dựng Tường bao & Tường ngăn (Layer KT_Tuong):</em> Dùng <code>OFFSET</code> từ đường trục sang mỗi bên 110 mm (tường 220) hoặc 55 mm (tường 110), sau đó dùng <code>TRIM</code> và <code>FILLET R=0</code> dọn sạch mọi ngã ba, ngã tư tường!<br/>4) <em>Đục ô cửa đi & cửa sổ:</em> Dùng <code>OFFSET</code> xác định mép cửa, dùng <code>TRIM</code> cắt thông tường rồi chèn ký hiệu cửa đi (mở quay 90°) và cửa sổ (nét bệ cửa mảnh + 2 nét kính ở giữa).<br/>5) <em>Bố trí cầu thang & nội thất (Layer KT_NoiThat).</em><br/>6) <em>Tô Hatch sàn WC/ban công và tường cắt.</em><br/>7) <em>Ghi 3 lớp kích thước, tên phòng, diện tích ($m^2$) và cốt cao độ sàn.</em>'
      ],
      commands: [
        { cmd: 'OFFSET', alias: 'O', desc: 'Tạo bề dày tường 220/110 mm và định vị mép lỗ cửa từ tim tường' },
        { cmd: 'TRIM', alias: 'TR', desc: 'Cắt sạch các góc tường chữ L, chữ T và đục khoang lỗ cửa đi/cửa sổ' },
        { cmd: 'FILLET (R=0)', alias: 'F', desc: 'Nối khít góc vuông 2 nét tường vuông góc nhanh hơn TRIM/EXTEND' },
        { cmd: 'ARC', alias: 'A', desc: 'Vẽ cung mở cánh cửa 90° chuẩn kiến trúc' }
      ],
      syntaxDetails: [
        { cmd: 'Đục lỗ cửa đi rộng 900 mm cách góc tường 150 mm', syntax: 'Vẽ đường gióng tại góc tường → O ↵ 150 ↵ (mép cửa 1) → O ↵ 900 ↵ (mép cửa 2) → TR ↵ cắt thông 2 nét tường giữa 2 đường gióng → Chèn cửa đi', detail: 'Luôn chừa gờ tường tối thiểu 100–150 mm ở góc để lắp khuôn cửa chắc chắn và lắp công tắc đèn!' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Bài thực hành #3: Mặt bằng phòng / nhà ở</strong>.',
        'Bước 2: Dựng khung tường bao ngoài 200×140 mm (tỷ lệ mô phỏng 1:50 của nhà 10×7 m), dùng <code>OFFSET</code> 10 mm tạo tường trong.',
        'Bước 3: Dựng vách ngăn chia phòng khách và phòng ngủ, dùng <code>TRIM</code> cắt thông sạch sẽ các góc giao tường.',
        'Bước 4: Chuyển sang <strong>Bài thực hành #4 (Cửa đi & Cửa sổ)</strong> để luyện vẽ cánh cửa 90° kèm cung ARC và bấm chấm điểm tự động.'
      ],
      interactiveHint: 'Bài thực hành #3 (Mặt bằng nhà) và #4 (Cửa đi – Cửa sổ) trên AutoCAD Lab cho phép bạn dựng trực tiếp và kiểm chứng tự động tọa độ tường, cửa!',
      example: 'Một căn hộ studio 5000×8000 mm gồm phòng khách+bếp (5000×5000), phòng ngủ (3000×3000) và WC (2000×3000): sau khi dựng tường bằng OFFSET+TRIM, đặt cửa chính 1000 mm mở vào trong, cửa phòng ngủ 850 mm và cửa WC 700 mm (lưu ý cốt sàn WC hạ thấp <code>-0.030</code> chống tràn nước).',
      exercises: [
        { level: 'Cơ bản', task: 'Hoàn thành Bài thực hành #3 (Mặt bằng nhà) và #4 (Cửa đi mở quay 90°) trên AutoCAD Lab đạt 100%.' },
        { level: 'Trung bình', task: 'Vẽ mặt bằng một phòng học tiêu chuẩn (7000×9000 mm vẽ thu gọn 1:50 thành 140×180 mm) gồm 2 cửa đi phía hành lang và 3 cửa sổ phía đối diện.' },
        { level: 'Nâng cao', task: 'Tự thiết kế mặt bằng một căn hộ mini 1 phòng ngủ (tổng 6×8 m) có đầy đủ tường bao, tường ngăn, 3 cửa đi, 2 cửa sổ và ghi chú tên từng khu vực.' }
      ],
      quizzes: [
        { q: 'Bước đầu tiên theo quy trình chuẩn để dựng một mặt bằng nhà chính xác là gì?', opts: ['Vẽ bàn ghế sofa trước', 'Dựng hệ lưới trục định vị (1, 2, 3 và A, B, C) và đặt vị trí cột trước', 'Ghi kích thước trước', 'Tô màu tường trước'], ans: 1, exp: 'Lưới trục định vị là bộ xương sống đảm bảo tường, cột các tầng trên dưới thẳng hàng nhau 100%.' },
        { q: 'Để dựng nhanh 2 nét tường bao dày 220 mm cân đối đều hai bên một đường tim trục, ta dùng lệnh OFFSET với khoảng cách bao nhiêu?', opts: ['220 mm mỗi bên', '110 mm sang mỗi bên', '55 mm sang mỗi bên', '440 mm'], ans: 1, exp: 'OFFSET 110 mm sang hai phía đường trục tạo bề dày tường chính xác 110 + 110 = 220 mm.' },
        { q: 'Trên bản vẽ mặt bằng kiến trúc, ký hiệu cánh cửa đi mở quay chuẩn gồm những thành phần đồ họa nào?', opts: ['Chỉ 1 khoảng trống trên tường', 'Thanh cánh cửa (nét dày hoặc hình chữ nhật mảnh dài bằng chiều rộng cửa) + cung tròn 90° nét mảnh biểu diễn quỹ đạo quét cánh', 'Một hình tam giác', 'Đường zic-zắc'], ans: 1, exp: 'Cánh cửa + cung tròn góc 90° cho thấy rõ hướng mở vào/ra, bản lề trái/phải và vùng không gian không được kê đồ vướng cửa.' },
        { q: 'Khi vẽ ký hiệu cửa sổ nằm trên đoạn tường bị cắt ngang, nét bệ cửa sổ phía dưới (thấy) được vẽ bằng nét gì?', opts: ['Nét liền đậm hơn tường', 'Nét liền mảnh hơn nét cắt tường (cùng cặp nét kính ở giữa)', 'Nét đứt', 'Không vẽ bệ cửa'], ans: 1, exp: 'Tường bị cắt vẽ nét đậm; bệ cửa sổ nằm thấp hơn mặt cắt nên nhìn thấy từ trên xuống → vẽ nét liền mảnh.' },
        { q: 'Vì sao khi bố trí cửa đi gần góc tường ta thường chừa một đoạn gờ tường (trụ cửa) tối thiểu 100–150 mm thay vì đặt sát rạt vào tường vuông góc?', opts: ['Để tốn thêm gạch', 'Để gắn bản lề/khuôn cửa chắc chắn, tay nắm cửa không đập vào tường và có chỗ lắp công tắc đèn', 'Để cửa nhỏ lại', 'Do AutoCAD không vẽ sát góc được'], ans: 1, exp: 'Gờ tường 100–150 mm đảm bảo lắp khuôn cửa vững chắc và không cấn tay nắm khi mở 90°.' },
        { q: 'Cốt cao độ mặt sàn khu vực nhà vệ sinh (WC) và ban công thường được thiết kế như thế nào so với nền phòng chính?', opts: ['Cao hơn 50 mm', 'Hạ thấp hơn khoảng 20–50 mm (vd: -0.030) để thoát nước tốt, không tràn nước ra phòng ngủ/phòng khách', 'Bằng tuyệt đối', 'Không quy định'], ans: 1, exp: 'Hạ cốt sàn khu ướt (WC, ban công) 20–50 mm là nguyên tắc thiết kế bắt buộc chống tràn nước.' },
        { q: 'Tổ hợp lệnh nào giúp dọn sạch nhanh nhất các góc tường giao nhau dạng chữ L và chữ T?', opts: ['SCALE và ROTATE', 'TRIM (TR) và FILLET với bán kính R = 0', 'HATCH và TEXT', 'EXPLODE và ERASE'], ans: 1, exp: 'FILLET R=0 nối góc chữ L cực nhanh và TRIM cắt sạch giao điểm chữ T.' },
        { q: 'Khi vẽ cầu thang trên mặt bằng tầng 1, một đường gạch chéo cắt nghiêng (Cut Line) chia cầu thang làm 2 phần có ý nghĩa gì?', opts: ['Cầu thang bị gãy', 'Biểu thị vị trí mặt phẳng cắt ngang 1.5 m cắt qua vế thang đi lên (phần dưới nét thấy, phần cao hơn phía trên bỏ hoặc vẽ nét mảnh/đứt)', 'Hướng dẫn lắp tay vịn', 'Trang trí'], ans: 1, exp: 'Đường cắt nghiêng cầu thang thể hiện vị trí mặt phẳng cắt tầng đi qua khoảng bậc thứ 7–9.' },
        { q: 'Mũi tên hướng đi trên ký hiệu cầu thang mặt bằng luôn bắt đầu từ một chấm tròn ở bậc đầu và hướng mũi tên chỉ về chiều nào?', opts: ['Chiều đi XUỐNG', 'Chiều đi LÊN (LÊN / UP) từ sàn tầng đó lên tầng trên', 'Chiều ra cửa chính', 'Chiều ngẫu nhiên'], ans: 1, exp: 'Quy chuẩn TCVN: mũi tên cầu thang xuất phát từ chấm tròn ở bậc 1 và đầu mũi tên chỉ hướng đi LÊN.' },
        { q: 'Trong ghi chú tên từng phòng trên mặt bằng (vd: PHÒNG NGỦ 1), thông tin nào rất hữu ích thường được ghi kèm ngay phía dưới tên phòng?', opts: ['Tên nhà thầu', 'Diện tích phòng (m²) và cốt cao độ sàn hoàn thiện (vd: 14.5 m² | +3.600)', 'Số điện thoại chủ nhà', 'Giá gạch lát'], ans: 1, exp: 'Ghi diện tích (m²) và cốt sàn giúp kiểm soát công năng và cao độ thi công từng phòng rõ ràng.' }
      ],
      summary: 'Dựng mặt bằng nhà theo 7 bước chuẩn (Trục → Cột → Tường OFFSET/TRIM → Đục cửa → Cầu thang/Nội thất → Hatch → 3 lớp kích thước) đảm bảo chuẩn xác, khoa học và sẵn sàng thi công.'
    },
    {
      id: 39, chapterId: 10, title: 'Bài 39. Vẽ mặt đứng và mặt cắt công trình',
      labMode: '2d', labPreset: 'ex-floorplan', diagram: 'arch-elev-sec',
      objectives: [
        'Thành thạo kỹ thuật gióng thẳng từ Mặt bằng bằng đường gióng XLINE để dựng nhanh Mặt đứng chính và Mặt cắt công trình khớp trục 100%.',
        'Thể hiện chính xác cao độ tầng, mái dốc, lan can ban công, phân cấp nét đậm–mảnh theo khoảng cách xa gần (Depth) trên Mặt đứng.',
        'Biểu diễn đầy đủ kết cấu dầm sàn bê tông, chiều cao bậc cầu thang (160–175 mm) và ký hiệu cốt cao độ trên Mặt cắt kiến trúc.'
      ],
      coreKnowledge: [
        '<strong>1. Kỹ thuật dựng Mặt đứng (Elevation) từ Mặt bằng:</strong><br/>• Đặt bản copy mặt bằng phía trên (xoay đúng mặt tiền hướng xuống dưới), dùng lệnh <code>XLINE → V</code> gióng thẳng mọi cạnh tường ngoài, mép cửa đi, mép cửa sổ, lan can ban công xuống dưới.<br/>• Kẻ đường đất tự nhiên (Ground Line) thật đậm (0.6 mm) rồi dùng <code>OFFSET</code> lên trên theo cao độ các tầng (vd: nền +0.450, sàn tầng 2 +4.050, sàn mái +7.450, đỉnh mái +9.500).<br/>• <strong>Bí quyết tạo chiều sâu (3D effect trên 2D):</strong> Mảng tường nhô ra gần mắt người nhìn vẽ nét đậm (0.35 mm), mảng lùi sâu phía sau vẽ nét mảnh dần (0.18 → 0.13 mm); tô <code>HATCH</code> nhẹ cho mái ngói, gạch ốp và vạch xiên phản chiếu cho kính.',
        '<strong>2. Kỹ thuật dựng Mặt cắt (Section) qua cầu thang:</strong><br/>• Thể hiện rõ lớp sàn bê tông (dày 100–120 mm), dầm ngang (cao 300–400 mm), tường bị cắt tô <code>HATCH</code> đậm, cửa cắt ngang và cầu thang chuẩn công thức nhân trắc: $2h + b = 600\\text{ đến }630\\text{ mm}$ (với chiều cao bậc $h \\approx 160\\text{–}175\\text{ mm}$, chiều rộng mặt bậc $b \\approx 260\\text{–}280\\text{ mm}$).'
      ],
      commands: [
        { cmd: 'XLINE (V / H)', alias: 'XL', desc: 'Gióng thẳng hàng chính xác từ mặt bằng xuống mặt đứng và mặt cắt' },
        { cmd: 'OFFSET', alias: 'O', desc: 'Xác định nhanh cao độ sàn, bệ cửa sổ (900 mm), đỉnh cửa (2200 mm) và độ dày sàn bê tông' },
        { cmd: 'DIVIDE', alias: 'DIV', desc: 'Chia đều chiều cao tầng thành số bậc cầu thang lẻ (19, 21, 23 bậc) chính xác tuyệt đối' }
      ],
      syntaxDetails: [
        { cmd: 'Tính và chia bậc cầu thang chuẩn', syntax: 'Chiều cao tầng H = 3600 mm → Chọn số bậc n = 21 bậc → Chiều cao mỗi bậc h = 3600 / 21 = 171.43 mm (rất êm chân!)', detail: 'Kinh nghiệm xây dựng Việt Nam chọn số bậc lẻ (17, 19, 21, 25) vừa thuận nhịp bước chân vừa phù hợp phong tục kiến trúc (quy luật Sinh–Lão–Bệnh–Tử).' }
      ],
      steps: [
        'Bước 1: Gióng từ Mặt bằng nhà bằng XLINE thẳng đứng để định vị 2 mép tường bao và 2 cửa sổ mặt tiền.',
        'Bước 2: Kẻ đường nền đất <code>±0.000</code>, OFFSET lên cao 3600 mm (tầng 1) và 1500 mm (mái tam giác nghiêng 30°).',
        'Bước 3: Vẽ cửa chính (cao 2200 mm), cửa sổ (bệ cao 900 mm, cao 1300 mm) và lan can (cao 900–1000 mm).',
        'Bước 4: Ghi kích thước cao độ các tầng bên trái và ký hiệu cốt cao độ bên phải mặt đứng.'
      ],
      interactiveHint: 'Mở AutoCAD Lab, bật ORTHO và Polar Tracking 30° để thực hành vẽ Mặt đứng một ngôi nhà mái Thái 1 tầng kèm cửa đi, cửa sổ và HATCH mái ngói!',
      example: 'Một ngôi nhà cao tầng 1 là 3600 mm có cầu thang 21 bậc ($h = 171.4\\text{ mm}$, $b = 260\\text{ mm}$). Kiểm tra công thức Blondel: $2h + b = 2(171.4) + 260 = 602.8\\text{ mm}$ nằm hoàn hảo trong khoảng tiêu chuẩn 600–630 mm, bước đi rất thoải mái và an toàn!',
      exercises: [
        { level: 'Cơ bản', task: 'Kiểm tra theo công thức chuẩn $2h + b \\in [600, 630]\\text{ mm}$ xem một cầu thang có $h = 170\\text{ mm}, b = 270\\text{ mm}$ có đạt chuẩn thoải mái không.' },
        { level: 'Trung bình', task: 'Vẽ Mặt đứng chính của một ngôi nhà cấp 4 mái dốc 30° (tỷ lệ thu gọn 1:50: rộng 160 mm, tường cao 72 mm, cửa chính 24×44 mm, 2 cửa sổ 24×26 mm) trên AutoCAD Lab.' },
        { level: 'Nâng cao', task: 'Vẽ Mặt cắt dọc một vế cầu thang 6 bậc (tỷ lệ 1:10: $h = 17\\text{ mm}, b = 26\\text{ mm}$) có bản thang dày 12 mm và tay vịn cao 90 mm.' }
      ],
      quizzes: [
        { q: 'Để dựng mặt đứng chính khớp tuyệt đối vị trí cửa và cột với mặt bằng phía trên, ta dùng lệnh nào để gióng?', opts: ['CIRCLE', 'XLINE thẳng đứng (XL → V)', 'ELLIPSE', 'DONUT'], ans: 1, exp: 'Gióng thẳng từ mặt bằng xuống bằng XLINE dọc đảm bảo mặt đứng và mặt bằng khớp từng milimét.' },
        { q: 'Công thức nhân trắc học Blondel để thiết kế kích thước bậc cầu thang (chiều cao bậc h, chiều rộng mặt bậc b) bước đi êm chân là gì?', opts: ['h + b = 500 mm', '2h + b = 600 đến 630 mm', 'h × b = 1000 mm²', 'b - h = 300 mm'], ans: 1, exp: 'Công thức chuẩn quốc tế 2h + b = 600–630 mm giúp bước chân người đi cầu thang tự nhiên, không mỏi và không hụt bước.' },
        { q: 'Chiều cao an toàn tối thiểu của lan can ban công và tay vịn cầu thang nhà ở dân dụng thường nằm trong khoảng nào?', opts: ['400 – 500 mm', '900 – 1100 mm', '1800 – 2000 mm', '200 – 300 mm'], ans: 1, exp: 'Theo QCVN, chiều cao lan can cầu thang ≥ 900 mm và ban công tầng cao ≥ 1100 mm để đảm bảo an toàn chống ngã.' },
        { q: 'Trên bản vẽ Mặt đứng kiến trúc, để tạo cảm giác chiều sâu không gian (nhận biết khối nào nhô ra gần, khối nào lùi ra xa), kỹ sư áp dụng nguyên tắc độ dày nét nào?', opts: ['Mọi nét đều dày như nhau 0.5 mm', 'Khối gần mắt vẽ nét đậm hơn, khối lùi xa vẽ nét mảnh dần', 'Khối xa vẽ nét đậm nhất', 'Dùng toàn bộ nét đứt'], ans: 1, exp: 'Phân cấp độ dày nét từ gần (đậm) ra xa (mảnh) giúp mặt đứng 2D có chiều sâu thị giác rất chân thực.' },
        { q: 'Độ dày thông thường của bản sàn bê tông cốt thép nhà ở dân dụng trên Mặt cắt kiến trúc là khoảng bao nhiêu mm?', opts: ['20 – 30 mm', '100 – 120 mm (chưa kể lớp vữa lát nền)', '500 – 600 mm', '10 mm'], ans: 1, exp: 'Sàn bê tông cốt thép nhà dân dụng thường dày 100–120 mm (cộng lớp vữa và gạch lát khoảng 30–50 mm).' },
        { q: 'Lệnh nào giúp chia đều một đoạn thẳng đứng (chiều cao tầng) thành chính xác 21 phần bằng nhau để lấy cao độ từng bậc cầu thang?', opts: ['TRIM', 'DIVIDE (DIV)', 'OFFSET', 'BREAK'], ans: 1, exp: 'DIVIDE (DIV) đặt các điểm nút (Node) chia đoạn thẳng thành đúng N đoạn bằng nhau mà không cần làm tròn số lẻ.' },
        { q: 'Chiều cao bệ cửa sổ phòng ngủ/phòng khách tính từ mặt sàn hoàn thiện thường thiết kế khoảng bao nhiêu mm?', opts: ['100 mm', '850 – 900 mm', '2000 mm', '2500 mm'], ans: 1, exp: 'Bệ cửa sổ thường cao ~850–900 mm (ngang tầm bàn làm việc/an toàn cho trẻ nhỏ), đỉnh cửa cao bằng cửa đi 2200 mm.' },
        { q: 'Trên Mặt cắt kiến trúc, đường mặt đất tự nhiên (Ground Line) dưới chân công trình nên được vẽ như thế nào?', opts: ['Nét liền rất đậm (0.5 – 0.7 mm) để tạo cảm giác vững chãi làm đế công trình', 'Nét chấm gạch mảnh', 'Không cần vẽ', 'Nét đứt mảnh'], ans: 0, exp: 'Đường Ground Line đậm tạo điểm tựa thị giác mạnh mẽ cho toàn bộ mặt đứng và mặt cắt công trình.' },
        { q: 'Nếu chiều cao tầng là 3400 mm và thiết kế 20 bậc thang thì chiều cao mỗi bậc h bằng bao nhiêu mm?', opts: ['150 mm', '170 mm', '200 mm', '185 mm'], ans: 1, exp: 'h = 3400 / 20 = 170 mm — nằm hoàn hảo trong khoảng chuẩn 160–175 mm.' },
        { q: 'Trên bản vẽ Mặt cắt công trình, bộ phận nào bắt buộc phải ghi rõ cốt cao độ (+0.000, +3.600, +7.000...)?', opts: ['Mặt đất sân, các mặt sàn hoàn thiện tầng, đáy dầm/trần thạch cao và đỉnh mái', 'Chỉ ghi chiều rộng cửa', 'Chỉ ghi tên cây xanh', 'Không cần ghi cốt cao độ'], ans: 0, exp: 'Hệ thống cốt cao độ trên mặt cắt là cơ sở chính để thi công xây tường, đổ sàn và làm trần đúng độ cao.' }
      ],
      summary: 'Dựng Mặt đứng và Mặt cắt bằng cách gióng trực tiếp từ Mặt bằng (XLINE), tuân thủ công thức cầu thang $2h+b \\in [600, 630]$ mm, phân cấp nét xa-gần và ghi đầy đủ hệ cốt cao độ.'
    },
    {
      id: 40, chapterId: 10, title: 'Bài 40. Bố trí nội thất trên bản vẽ',
      labMode: '2d', labPreset: 'ex-furniture', diagram: 'arch-furniture',
      objectives: [
        'Nắm vững kích thước nhân trắc học tiêu chuẩn (mm) của các đồ nội thất cơ bản: Giường, Tủ quần áo, Bàn học/làm việc, Bàn ăn, Sofa, Bếp và Thiết bị vệ sinh.',
        'Hiểu nguyên tắc giao thông nội bộ (lối đi tối thiểu 600–900 mm), mở cánh cửa không vướng đồ và tam giác công năng bếp.',
        'Thực hành bố trí nội thất hoàn chỉnh cho một phòng ngủ / phòng làm việc trên AutoCAD Lab và kiểm tra tự động.'
      ],
      coreKnowledge: [
        '<strong>Bảng kích thước Nội thất chuẩn (mm) – Cần thuộc lòng khi vẽ:</strong><br/>• <strong>Giường ngủ đôi:</strong> <code>1800 × 2000</code> hoặc <code>1600 × 2000</code>; Giường đơn: <code>1200 × 2000</code>.<br/>• <strong>Tủ quần áo:</strong> sâu <code>600 mm</code>, dài 1200–2400 mm.<br/>• <strong>Bàn học / Bàn làm việc:</strong> dài <code>1200 mm</code>, sâu <code>600 mm</code>, cao 750 mm; Ghế: <code>450 × 450 mm</code>.<br/>• <strong>Sofa 3 chỗ:</strong> dài <code>2100–2400 mm</code>, sâu <code>850–900 mm</code>; Bàn trà cách sofa 350–450 mm.<br/>• <strong>Bếp chữ I / chữ L:</strong> mặt bàn bếp sâu <code>600 mm</code>, cao 810–860 mm.<br/>• <strong>Thiết bị WC:</strong> Bồn cầu <code>400 × 700 mm</code>, Lavabo <code>500 × 450 mm</code>, Khoang tắm đứng tối thiểu <code>900 × 900 mm</code>.',
        '<strong>3 Nguyên tắc vàng khi bố trí nội thất trên mặt bằng:</strong><br/>1) <em>Lối đi giao thông thông thoáng:</em> Lối đi chính rộng tối thiểu <code>900 mm</code>, lối đi quanh giường tối thiểu <code>600 mm</code>.<br/>2) <em>Kiểm tra vùng quét cánh cửa:</em> Tuyệt đối không đặt bàn, giường hay tủ lấn vào cung tròn mở cửa 90°!<br/>3) <em>Tam giác công năng nhà bếp:</em> Tủ lạnh (Lưu trữ) → Chậu rửa (Sơ chế) → Bếp nấu (Chế biến) bố trí thuận chiều thao tác, khoảng cách giữa bếp và chậu rửa tối thiểu 600 mm.'
      ],
      commands: [
        { cmd: 'INSERT / COPY', alias: 'I / CO', desc: 'Chèn và nhân bản nhanh các Block bàn, ghế, giường, tủ' },
        { cmd: 'MOVE / ROTATE', alias: 'M / RO', desc: 'Sắp xếp và xoay hướng đồ nội thất áp sát tường' },
        { cmd: 'DIST', alias: 'DI', desc: 'Kiểm tra khoảng trống lối đi giữa các đồ nội thất (≥ 600 mm)' }
      ],
      syntaxDetails: [
        { cmd: 'Quản lý hiển thị nội thất chuyên nghiệp', syntax: 'Đặt toàn bộ nội thất trên Layer riêng KT_NoiThat với nét liền mảnh (0.13–0.15 mm) và màu ghi nhạt (Color 8/9) khi in', detail: 'Giúp nội thất đẹp mắt, tinh tế mà không bao giờ làm rối hay lấn át nét tường và kích thước kiến trúc.' }
      ],
      steps: [
        'Bước 1: Mở <strong>AutoCAD Lab → Bài thực hành #5: Bố trí nội thất (Bàn học, Ghế, Tủ)</strong>.',
        'Bước 2: Chọn Layer <code>Noi_That</code> (màu tím nhạt).',
        'Bước 3: Vẽ Bàn học 120×60 mm (tỷ lệ 1:10 của 1200×600 mm), Ghế ngồi 45×45 mm đặt thẳng tâm phía trước bàn và Tủ quần áo 140×60 mm áp sát tường.',
        'Bước 4: Dùng công cụ đo kiểm tra lối đi còn lại đảm bảo thoáng rộng, sau đó bấm <strong>Kiểm tra bài vẽ</strong>.'
      ],
      interactiveHint: 'Hoàn thành ngay Bài thực hành #5 (Bố trí nội thất) trên AutoCAD Lab để kiểm chứng kỹ năng dựng hình và căn chỉnh kích thước nội thất!',
      example: 'Trong một phòng ngủ 3400×4000 mm: đặt giường 1600×2000 sát giữa tường dài (còn dư mỗi bên 900 mm cho 2 tab đầu giường 450×450), đặt tủ áo sâu 600 dọc tường trái (lối đi giữa chân giường và tủ còn 1400 mm rất thoáng), bàn học 1200×600 đặt ngay cạnh cửa sổ đón ánh sáng tự nhiên.',
      exercises: [
        { level: 'Cơ bản', task: 'Hoàn thành Bài thực hành #5 (Bố trí Bàn học, Ghế và Tủ) trên AutoCAD Lab đạt 100%.' },
        { level: 'Trung bình', task: 'Vẽ mặt bằng bố trí một bộ bàn ăn 6 ghế (bàn 1600×900 mm, ghế 450×450 mm) và kiểm tra diện tích chiếm chỗ tối thiểu (kể cả khoảng kéo ghế ra 600 mm).' },
        { level: 'Nâng cao', task: 'Thiết kế phương án bố trí đầy đủ nội thất (Giường đôi, Tủ áo, Bàn học, Ghế) cho một phòng ngủ 3600×4200 mm có cửa đi rộng 850 mm và cửa sổ 1400 mm.' }
      ],
      quizzes: [
        { q: 'Chiều sâu tiêu chuẩn của một chiếc tủ quần áo người lớn (để treo móc áo không bị cấn cánh tủ) là bao nhiêu mm?', opts: ['300 mm', '600 mm', '1200 mm', '200 mm'], ans: 1, exp: 'Móc áo người lớn rộng ~450–500 mm nên tủ quần áo chuẩn có chiều sâu 600 mm.' },
        { q: 'Kích thước phổ biến nhất của bàn học / bàn làm việc tiêu chuẩn cho 1 người là bao nhiêu?', opts: ['600 × 300 mm', '1200 × 600 mm', '2500 × 1500 mm', '800 × 200 mm'], ans: 1, exp: 'Bàn học/làm việc tiêu chuẩn dài 1200 mm, sâu 600 mm và cao mặt bàn 750 mm.' },
        { q: 'Chiều sâu tiêu chuẩn của mặt bàn bếp (tủ bếp dưới) trong nhà ở là bao nhiêu mm?', opts: ['350 mm', '600 mm', '1000 mm', '1500 mm'], ans: 1, exp: 'Tủ bếp dưới sâu 600 mm vừa khớp kích thước chậu rửa, bếp từ và máy rửa bát tiêu chuẩn (tủ bếp trên sâu 350 mm).' },
        { q: 'Khoảng trống lối đi tối thiểu xung quanh giường ngủ hoặc để kéo ghế ra ngồi thuận tiện nên đạt bao nhiêu mm?', opts: ['200 mm', '600 mm trở lên', '100 mm', '50 mm'], ans: 1, exp: 'Chiều rộng vai người trưởng thành ~500 mm, nên lối đi phụ tối thiểu phải ≥ 600 mm (lối đi chính ≥ 900 mm).' },
        { q: 'Ba đỉnh của "Tam giác công năng nhà bếp" chuẩn kiến trúc gồm những vị trí nào?', opts: ['Bàn ăn – Tivi – Cửa sổ', 'Tủ lạnh (Lưu trữ) – Chậu rửa (Sơ chế) – Bếp nấu (Chế biến)', 'Lò vi sóng – Thùng rác – Cửa chính', 'Máy giặt – Bồn cầu – Bếp'], ans: 1, exp: 'Tam giác Tủ lạnh – Chậu rửa – Bếp nấu tối ưu hóa quãng đường di chuyển thuận tiện và vệ sinh khi nấu ăn.' },
        { q: 'Khi bố trí nội thất phòng ngủ, tuyệt đối không được để đồ vật vi phạm vùng nào trên bản vẽ?', opts: ['Góc tường trống', 'Vùng cung tròn 90° quỹ đạo mở cánh cửa đi', 'Dưới gầm bàn', 'Cạnh cửa sổ'], ans: 1, exp: 'Đồ nội thất lấn vào cung quét cửa đi sẽ làm cửa không mở hết được, gây bất tiện và nguy hiểm khi thoát hiểm.' },
        { q: 'Trong bản vẽ mặt bằng tổng hợp, toàn bộ đồ nội thất nên được vẽ với độ dày nét in như thế nào?', opts: ['Đậm nhất (0.5 mm)', 'Mảnh và nhẹ (0.13 – 0.15 mm, thường in màu xám nhạt) để tôn nổi nét tường cắt', 'Nét đứt đậm', 'Không cần Layer riêng'], ans: 1, exp: 'Nét nội thất mảnh/màu xám nhẹ giúp phân tách rõ kết cấu cố định (tường, cột) với trang thiết bị rời.' },
        { q: 'Kích thước đệm phổ biến của một chiếc giường ngủ đôi tiêu chuẩn (Queen / King size) là bao nhiêu?', opts: ['1000 × 1500 mm', '1600 × 2000 mm hoặc 1800 × 2000 mm', '2500 × 3000 mm', '1200 × 1200 mm'], ans: 1, exp: 'Giường đôi tiêu chuẩn có kích thước lòng đệm 1600×2000 mm (Queen) hoặc 1800×2000 mm (King).' },
        { q: 'Vị trí lý tưởng nhất để đặt bàn học / bàn làm việc trong phòng ngủ theo ánh sáng tự nhiên là ở đâu?', opts: ['Quay lưng hoàn toàn vào cửa sổ khiến người che khuất bóng lên vở', 'Đặt vuông góc cạnh cửa sổ (ánh sáng chiếu từ bên trái sang đối với người thuận tay phải) để tránh chói mắt và không bị bóng tay', 'Đặt trong góc tối nhất', 'Đặt chắn ngang cửa ra vào'], ans: 1, exp: 'Ánh sáng tự nhiên chiếu từ bên trái sang (vuông góc cửa sổ) giúp không bị chói mắt và không tạo bóng bàn tay che chữ khi viết.' },
        { q: 'Kích thước tối thiểu hợp lý của một khoang tắm đứng kính (Shower cabin) trong nhà vệ sinh là bao nhiêu?', opts: ['500 × 500 mm', '900 × 900 mm', '2000 × 2000 mm', '400 × 600 mm'], ans: 1, exp: '900×900 mm là kích thước tối thiểu để người lớn xoay trở, cúi người tắm thoải mái không va chạm khuỷu tay.' }
      ],
      summary: 'Bố trí nội thất chuyên nghiệp kết hợp kích thước nhân trắc chuẩn (tủ sâu 600, bàn 1200×600, giường 1600×2000), lối đi thông thoáng ≥ 600 mm, không vướng cánh cửa và quản lý nét mảnh trên Layer riêng.'
    }
  ];

  root.AUTOCAD_CHAPTERS_P2 = AUTOCAD_CHAPTERS_P2;
  root.AUTOCAD_LESSONS_P2 = AUTOCAD_LESSONS_P2;
})(typeof window !== 'undefined' ? window : globalThis);
