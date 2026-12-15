// CodeHub CorelDRAW Curriculum Data - Part 2 (Chapters 6-10, Lessons 21-40)
window.CORELDRAW_CHAPTERS_P2 = [
  {
    "id": 6,
    "title": "Chương 6. Kết hợp và cắt ghép hình",
    "desc": "Làm chủ các phép toán hình học vector cốt lõi (Shaping): Weld, Trim, Intersect, Simplify, Front Minus Back, Back Minus Front, Boundary, Combine và Break Apart.",
    "lessons": [
      {
        "id": 21,
        "title": "Bài 21. Weld – Hợp nhất đối tượng",
        "simId": "sim-boolean-ops",
        "diagramId": "cd-l21-weld",
        "objectives": [
          "Hiểu bản chất phép hợp nhất hình học Weld (Union) tạo thành một đường biên ngoài khép kín duy nhất.",
          "Phân biệt chính xác sự khác nhau giữa Group (Ctrl+G) và Weld trong cấu trúc hình học, màu sắc và ứng dụng cắt decal/CNC.",
          "Ứng dụng Weld tạo đám mây, khung huy hiệu, chữ dính liền nhau cắt chữ nổi."
        ],
        "coreTheory": [
          "Weld (Hợp nhất – tương đương phép hợp Union trong hình học tập hợp) kết hợp hai hay nhiều đối tượng vector chồng lấn nhau thành MỘT đối tượng đường cong khép kín duy nhất, xóa sạch mọi nét giao nhau ở phần bên trong. Hình kết quả tự động thừa hưởng màu nền và màu viền của đối tượng đích (Target Object — đối tượng được chọn cuối cùng).",
          "Điểm khác biệt sống còn giữa Group và Weld: Group chỉ \"buộc chung\" các hình lại để di chuyển chung, mỗi hình vẫn giữ màu riêng và đường giao nhau bên trong vẫn tồn tại (nếu đem cắt decal, dao cắt sẽ cắt nát các phần giao bên trong!). Ngược lại, Weld hàn chảy các hình thành một khối đồng nhất 1 màu duy nhất và chỉ còn đúng 1 đường bao ngoài cùng — hoàn hảo cho cắt chữ nổi mica, cắt decal và thiết kế logo bóng đen.",
          "Ứng dụng kinh điển của Weld: ghép 4–5 hình tròn + 1 hình chữ nhật đáy để tạo đám mây chỉ trong 5 giây; hoặc hàn dính các chữ cái viết tay (Script Font) bị chồng nét lên nhau trước khi cắt CNC."
        ],
        "tools": [
          {
            "name": "Weld (Property Bar / Shaping Docker)",
            "role": "Hợp nhất nhiều đối tượng chồng nhau thành một hình vector duy nhất."
          },
          {
            "name": "Create Boundary",
            "role": "Tạo một đường viền bao ngoài cùng mới trong khi vẫn giữ nguyên tất cả hình gốc bên trong."
          }
        ],
        "steps": [
          "Mở mô phỏng Cắt ghép hình vector ngay bên dưới, kéo hai hình chồng lên nhau và nhấn nút Weld / Union.",
          "Quan sát đường nét giao bên trong biến mất hoàn toàn, chỉ còn lại đường biên vector ngoài cùng kèm diện tích và số đỉnh cập nhật tức thời.",
          "Mở CorelDRAW Lab, vẽ 3 hình tròn xếp nối tiếp lên một hình chữ nhật đáy, chọn tất cả rồi nhấn Weld để tạo biểu tượng Đám mây (Cloud) vector thật.",
          "Kiểm tra kết quả bằng cách đổi màu tô và bật đường viền để xác nhận đường biên ngoài liên tục không gãy khúc."
        ],
        "shortcuts": [
          {
            "key": "Chọn ≥ 2 hình → Weld",
            "action": "Hợp nhất trực tiếp ngay trên thanh Property Bar",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Object → Shaping → Weld",
            "action": "Mở Docker Shaping tùy chọn giữ lại hình nguồn (Leave Original)",
            "version": "CorelDRAW 2019 – 2024"
          }
        ],
        "realExample": "Cắt chữ nổi mica thương hiệu dùng font viết tay nối nét (như \"Bakery\"): bắt buộc phải Convert to Curves rồi nhấn Weld để hàn liền các khớp nối giữa các chữ cái, tránh máy CNC cắt rời đứt từng chữ.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo biểu tượng Đám mây (Cloud) bằng Weld",
          "task": "Trong CorelDRAW Lab, ghép 3 hình tròn kích thước khác nhau cùng 1 hình chữ nhật đáy, chọn tất cả và bấm Weld để tạo biểu tượng đám mây liền khối."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Dựng hình chiếc chìa khóa và khung huy hiệu bằng Weld",
          "task": "Trong CorelDRAW Lab, kết hợp hình tròn, thanh chữ nhật dài và 2 răng hình vuông nhỏ rồi dùng Weld hợp nhất thành chiếc chìa khóa vector nguyên khối sắc nét."
        },
        "commonErrors": [
          {
            "err": "Dùng Weld cho một logo gồm nhiều mảng màu khác nhau khiến toàn bộ logo biến thành 1 màu giống hệt nhau!",
            "fix": "Weld luôn gộp thành 1 đối tượng 1 màu duy nhất; nếu muốn giữ nhiều màu riêng biệt, hãy dùng Group (Ctrl + G) thay vì Weld."
          },
          {
            "err": "Chữ viết tay mang đi cắt decal bị rạch nát ở chỗ các chữ cái gối đầu lên nhau.",
            "fix": "Chọn chữ viết tay → nhấn Weld để xóa sạch các nét giao ở khớp nối trước khi xuất file cắt."
          }
        ],
        "summary": "Weld hợp nhất nhiều hình chồng lấn thành một hình vector liền khối duy nhất, xóa sạch nét giao bên trong — công cụ nền tảng để dựng hình phức tạp từ hình cơ bản và xử lý file cắt CNC/decal.",
        "quiz": [
          {
            "q": "Kết quả hình học khi thực hiện lệnh Weld trên 2 hình tròn giao nhau là gì?",
            "opts": [
              "Một hình vector khép kín duy nhất mang đường bao ngoài cùng và mất hết nét giao bên trong",
              "Hai hình tròn tách rời nhau",
              "Chỉ giữ lại phần giao nhỏ ở giữa",
              "Tạo lỗ thủng ở vùng giao nhau"
            ],
            "ans": 0,
            "exp": "Weld hàn liền hai hình thành 1 khối thống nhất, xóa toàn bộ đường giao bên trong."
          },
          {
            "q": "Hình kết quả sau khi Weld sẽ mang màu sắc của đối tượng nào?",
            "opts": [
              "Đối tượng đích (đối tượng được chọn sau cùng hoặc nằm dưới cùng khi quét chọn)",
              "Luôn tự chuyển sang màu xám",
              "Giữ nguyên nhiều màu khác nhau trên cùng 1 hình",
              "Mất hoàn toàn màu"
            ],
            "ans": 0,
            "exp": "Đối tượng kết quả Weld thừa hưởng thuộc tính Fill và Outline của Target Object."
          },
          {
            "q": "Khác biệt cốt lõi nhất giữa Group (Ctrl+G) và Weld là gì?",
            "opts": [
              "Group giữ nguyên màu và đường nét riêng từng hình; Weld hòa làm 1 đường cong duy nhất 1 màu",
              "Weld có thể tách lại bằng Ctrl+U",
              "Group xóa nét giao bên trong",
              "Không có sự khác biệt"
            ],
            "ans": 0,
            "exp": "Group chỉ gom nhóm quản lý, còn Weld biến đổi trực tiếp hình học thành một đường dẫn duy nhất."
          },
          {
            "q": "Tại sao chữ viết tay nối nét (Script Font) BẮT BUỘC phải thực hiện Weld trước khi đưa vào máy cắt decal/Laser?",
            "opts": [
              "Để xóa các nét giao gối đầu giữa các chữ cái, tránh dao cắt rạch đứt rời từng chữ",
              "Để đổi font chữ sang Times New Roman",
              "Để tăng độ phân giải lên 300 DPI",
              "Để chữ có bóng đổ"
            ],
            "ans": 0,
            "exp": "Nếu không Weld, các phần nét gối nhau giữa hai chữ cái sẽ bị dao cắt rạch xuyên qua."
          },
          {
            "q": "Để dựng nhanh biểu tượng Đám mây (Cloud) vector liền mạch chỉ trong vài giây, cách tốt nhất là gì?",
            "opts": [
              "Xếp chồng 3–4 hình tròn lên một hình chữ nhật đáy rồi nhấn Weld",
              "Vẽ từng chấm pixel",
              "Dùng công cụ Eraser",
              "Dùng Graph Paper"
            ],
            "ans": 0,
            "exp": "Ghép hình cơ bản + Weld tạo đám mây tròn đều, chuẩn xác và ít điểm nút."
          },
          {
            "q": "Lệnh nào tạo ra một đường viền bao ngoài cùng của cả cụm đối tượng nhưng VẪN GIỮ NGUYÊN toàn bộ các hình gốc nhiều màu bên trong?",
            "opts": [
              "Create Boundary",
              "Trim",
              "Intersect",
              "Delete"
            ],
            "ans": 0,
            "exp": "Create Boundary rất hữu ích khi tạo viền cắt bế sticker (Die-cut border) bao quanh một hình minh họa nhiều màu."
          },
          {
            "q": "Trong Docker Shaping → Weld, tùy chọn \"Leave original target/source object\" có tác dụng gì?",
            "opts": [
              "Giữ lại bản sao hình gốc ban đầu bên cạnh hình kết quả vừa hợp nhất",
              "Xóa cả trang giấy",
              "Khóa Layer",
              "Tự động lưu file"
            ],
            "ans": 0,
            "exp": "Tùy chọn này giúp giữ nguyên hình gốc để tái sử dụng cho các bước cắt ghép sau."
          },
          {
            "q": "Phép Weld trong CorelDRAW tương đương với phép toán tập hợp hình học nào?",
            "opts": [
              "Union (Phép hợp)",
              "Intersection (Phép giao)",
              "Difference (Phép hiệu)",
              "Exclusion (Phép loại trừ)"
            ],
            "ans": 0,
            "exp": "Weld chính là phép Hợp (A ∪ B) của các miền hình học."
          },
          {
            "q": "Nếu chọn 2 hình KHÔNG hề chạm hay chồng lên nhau rồi nhấn Weld, điều gì xảy ra?",
            "opts": [
              "Hai hình được gộp chung vào một đối tượng Curves duy nhất dùng chung 1 màu (gồm 2 đường con)",
              "Báo lỗi treo máy",
              "Hai hình tự bay sát vào nhau",
              "Cả hai hình bị xóa"
            ],
            "ans": 0,
            "exp": "Weld trên hai hình rời tạo một đối tượng đường cong nhiều subpath dùng chung thuộc tính Fill/Outline."
          },
          {
            "q": "Để tạo viền cắt bế màu trắng dày bao quanh một bộ Sticker nhiều màu, bước chuẩn nhất là dùng lệnh nào trên toàn bộ sticker?",
            "opts": [
              "Create Boundary (tạo đường bao ngoài) rồi dùng Contour đẩy rộng ra ngoài 3mm",
              "Weld trực tiếp toàn bộ sticker",
              "Trim toàn bộ sticker",
              "Convert to Bitmap 72 DPI"
            ],
            "ans": 0,
            "exp": "Create Boundary lấy biên ngoài mà không phá hỏng màu sắc chi tiết bên trong sticker."
          }
        ]
      },
      {
        "id": 22,
        "title": "Bài 22. Trim – Cắt đối tượng",
        "simId": "sim-boolean-ops",
        "diagramId": "cd-l22-trim",
        "objectives": [
          "Hiểu chính xác cơ chế cắt khuyết đối tượng của lệnh Trim (Difference): đối tượng nguồn (Source) cắt mất phần chồng lấn trên đối tượng đích (Target).",
          "Phân biệt Trim, Simplify, Front Minus Back và Back Minus Front để chọn đúng công cụ cắt nhanh nhất.",
          "Ứng dụng Trim tạo hình trăng lưỡi liềm, bánh răng, logo chữ khuyết và rãnh cắt sáng tạo."
        ],
        "coreTheory": [
          "Trim (Cắt tỉa – tương đương phép hiệu Difference A \\ B) dùng hình dáng của một đối tượng này (Source – \"con dao\") để cắt khuyết một mảng tương ứng khỏi đối tượng kia (Target – \"miếng bánh\"). Sau khi nhấn Trim trên Property Bar, đối tượng dao vẫn được giữ nguyên (bạn kéo ra hoặc xóa đi để thấy vết cắt).",
          "Quy tắc chọn đối tượng cho Trim trên Property Bar: chọn con dao (Source) TRƯỚC, giữ Shift chọn hình bị cắt (Target) SAU, rồi bấm Trim! Hoặc nếu muốn cắt nhanh và tự động XÓA LUÔN con dao trong 1 thao tác duy nhất, hãy dùng hai nút bên cạnh: Back Minus Front (lấy hình sau trừ hình trước, xóa hình trước) và Front Minus Back (lấy hình trước trừ hình sau, xóa hình sau).",
          "Ngoài ra, lệnh Simplify cực kỳ thông minh cho nhiều lớp chồng nhau: nó tự động dùng mọi hình nằm trên cắt sạch phần bị che khuất của các hình nằm dưới — giúp in ép chuyển nhiệt hoặc cắt decal nhiều màu không bị dán chồng nhiều lớp gây cộm dày."
        ],
        "tools": [
          {
            "name": "Trim",
            "role": "Dùng đối tượng nguồn cắt khuyết đối tượng đích, giữ nguyên đối tượng nguồn."
          },
          {
            "name": "Back Minus Front / Front Minus Back",
            "role": "Cắt trừ hình và tự động xóa bỏ hình đóng vai trò con dao."
          },
          {
            "name": "Simplify",
            "role": "Tự động cắt bỏ mọi vùng bị che khuất phía dưới giữa nhiều đối tượng xếp chồng."
          }
        ],
        "steps": [
          "Mở mô phỏng Cắt ghép hình vector bên dưới, xếp 2 hình tròn lệch tâm nhau rồi nhấn Trim / Difference để tạo ngay hình Trăng lưỡi liềm sắc nét.",
          "Thử dịch chuyển vị trí 2 hình và quan sát hình trăng khuyết dày/mỏng cập nhật trực tiếp theo thời gian thực.",
          "Mở CorelDRAW Lab, vẽ 1 hình tròn lớn làm thân logo và 1 hình chữ nhật chéo đặt đè lên, chọn cả hai và bấm Trim (Difference) tạo đường cắt rãnh hiện đại.",
          "Thử tạo hình chữ C bằng cách dùng hình tròn nhỏ và hình chữ nhật cắt khuyết hình tròn lớn."
        ],
        "shortcuts": [
          {
            "key": "Chọn Dao → Shift + Chọn Đích → Trim",
            "action": "Cắt khuyết đối tượng đích bằng đối tượng dao",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Back Minus Front",
            "action": "Cắt hình dưới bằng hình trên và xóa luôn hình trên",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế logo thương hiệu \"Trăng Xanh\": đặt hình tròn nhỏ lệch trên-phải đè lên hình tròn lớn màu xanh ngọc, nhấn Back Minus Front để đục thành vầng trăng lưỡi liềm mượt hoàn hảo chỉ trong 1 cú nhấp chuột.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo hình Trăng lưỡi liềm và Vòng nhẫn (Donut)",
          "task": "Trong CorelDRAW Lab, dùng 2 hình tròn lệch tâm + phép Trim/Difference tạo hình trăng lưỡi liềm; dùng 2 hình tròn đồng tâm + Trim tạo chiếc vòng nhẫn rỗng giữa."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế biểu tượng Bánh răng kỹ thuật",
          "task": "Trong CorelDRAW Lab, tạo thân bánh răng bằng Star/Polygon + hình tròn đồng tâm Weld lại, sau đó dùng 1 hình tròn ở chính tâm và bấm Trim/Difference để khoét lỗ trục tròn giữa bánh răng."
        },
        "commonErrors": [
          {
            "err": "Bấm Trim xong nhưng nhìn vẫn y nguyên tưởng lệnh bị lỗi không chạy!",
            "fix": "Trim mặc định GIỮ LẠI đối tượng dao nằm đè đúng lên vết cắt; hãy kéo đối tượng dao ra ngoài hoặc xóa nó đi sẽ thấy vết cắt sắc nét bên dưới."
          },
          {
            "err": "Chọn ngược thứ tự dao và đích nên hình muốn giữ lại bị cắt mất còn con dao lại nguyên vẹn.",
            "fix": "Nhớ quy tắc: Chọn Dao trước, giữ Shift chọn Hình bị cắt sau cùng (hoặc dùng Back Minus Front theo thứ tự lớp trên–dưới rõ ràng)."
          }
        ],
        "summary": "Trim, Back Minus Front và Simplify là bộ công cụ cắt khuyết thiết yếu để tạo trăng khuyết, lỗ rỗng, rãnh chia logo và tối ưu lớp decal không chồng cộm.",
        "quiz": [
          {
            "q": "Để tạo nhanh một hình trăng lưỡi liềm sắc nét từ 2 hình tròn lệch tâm, ta dùng phép toán nào?",
            "opts": [
              "Trim hoặc Back Minus Front (Difference)",
              "Weld (Union)",
              "Group",
              "Align Left"
            ],
            "ans": 0,
            "exp": "Lấy hình tròn lớn trừ đi phần giao của hình tròn nhỏ lệch tâm tạo vầng trăng lưỡi liềm chuẩn xác."
          },
          {
            "q": "Tại sao sau khi bấm nút Trim trên Property Bar, người mới thường tưởng lệnh chưa hoạt động?",
            "opts": [
              "Vì hình đóng vai trò \"con dao\" vẫn nằm nguyên tại chỗ che lấp vết vừa cắt",
              "Vì phải đợi 5 phút mới cắt xong",
              "Vì lệnh Trim chỉ hoạt động khi in",
              "Vì Trim chỉ cắt chữ"
            ],
            "ans": 0,
            "exp": "Kéo hình dao ra chỗ khác hoặc nhấn Delete hình dao bạn sẽ thấy phần bị cắt khuyết rõ ràng."
          },
          {
            "q": "Lệnh nào vừa cắt khuyết hình nằm dưới bằng hình nằm trên, vừa TỰ ĐỘNG XÓA luôn hình nằm trên trong 1 click?",
            "opts": [
              "Back Minus Front",
              "Weld",
              "Group",
              "Combine"
            ],
            "ans": 0,
            "exp": "Back Minus Front = Hình sau trừ hình trước (và tự xóa hình trước)."
          },
          {
            "q": "Trong quy tắc chọn bằng phím Shift để thực hiện Trim trên Property Bar, đối tượng nào là hình BỊ CẮT (Target)?",
            "opts": [
              "Đối tượng được chọn SAU CÙNG",
              "Đối tượng được chọn đầu tiên",
              "Đối tượng có màu đỏ",
              "Đối tượng nhỏ nhất"
            ],
            "ans": 0,
            "exp": "Giống như Align, đối tượng chọn cuối cùng bằng Shift là đối tượng đích chịu tác động cắt."
          },
          {
            "q": "Lệnh Simplify đặc biệt hữu ích trong ứng dụng sản xuất nào sau đây?",
            "opts": [
              "Cắt decal chuyển nhiệt nhiều màu (loại bỏ lớp màu bị che khuất bên dưới để không bị cộm dày)",
              "Tạo bóng đổ 3D",
              "Sửa lỗi chính tả",
              "Chuyển hệ màu RGB"
            ],
            "ans": 0,
            "exp": "Simplify cắt sạch phần trùng ẩn bên dưới giữa tất cả các hình xếp chồng, giúp các mảng decal ghép khít 1 lớp duy nhất."
          },
          {
            "q": "Phép Front Minus Back cho ra kết quả như thế nào?",
            "opts": [
              "Giữ lại hình nằm TRÊN bị cắt khuyết bởi hình nằm DƯỚI (và xóa hình nằm dưới)",
              "Giữ lại hình nằm dưới",
              "Hợp nhất cả hai hình",
              "Chỉ giữ phần giao nhau"
            ],
            "ans": 0,
            "exp": "Front Minus Back lấy hình trước (Front) trừ đi phần chồng của hình sau (Back)."
          },
          {
            "q": "Để đục một lỗ tròn rỗng xuyên qua tâm của một hình lục giác, ta đặt hình tròn nhỏ lên trên lục giác rồi chọn lệnh nào?",
            "opts": [
              "Back Minus Front (hoặc Trim)",
              "Weld",
              "Mirror Horizontally",
              "Fit Text to Path"
            ],
            "ans": 0,
            "exp": "Hình tròn phía trên (Front) khoét thủng hình lục giác phía dưới (Back)."
          },
          {
            "q": "Phép Trim trong CorelDRAW tương ứng với phép toán hình học tập hợp nào?",
            "opts": [
              "Difference (Phép hiệu A \\ B)",
              "Union (Phép hợp A ∪ B)",
              "Intersection (Phép giao A ∩ B)",
              "Identity"
            ],
            "ans": 0,
            "exp": "Trim trừ phần giao của hình dao ra khỏi hình đích — chính là phép hiệu Difference."
          },
          {
            "q": "Nếu muốn dùng một thanh chữ nhật cắt tạo khe hở xuyên qua 3 vòng tròn đồng tâm cùng lúc, cách làm gọn nhất là gì?",
            "opts": [
              "Nhóm/Combine 3 vòng tròn trước (hoặc chọn thanh chữ nhật làm dao rồi cắt từng vòng / dùng Back Minus Front lên khối đã Combine)",
              "Dùng Zoom Tool phóng to",
              "Vẽ lại từ đầu bằng tay",
              "Dùng Text Tool"
            ],
            "ans": 0,
            "exp": "Combine các vòng tròn thành 1 đối tượng rồi dùng thanh chữ nhật cắt bằng Back Minus Front chỉ tốn đúng 1 lệnh."
          },
          {
            "q": "Sau khi dùng Trim cắt đôi một hình tròn thành 2 nửa tách rời nhưng chúng vẫn đang dính chung 1 khung chọn, ta nhấn phím tắt nào để tách hẳn 2 nửa đó ra độc lập?",
            "opts": [
              "Ctrl + K (Break Curve Apart)",
              "Ctrl + G",
              "Ctrl + Q",
              "Ctrl + S"
            ],
            "ans": 0,
            "exp": "Hai mảnh rời sau khi cắt vẫn là 2 subpath thuộc cùng 1 đối tượng; nhấn Ctrl + K tách chúng thành 2 đối tượng độc lập."
          }
        ]
      },
      {
        "id": 23,
        "title": "Bài 23. Intersect – Tạo phần giao nhau",
        "simId": "sim-boolean-ops",
        "diagramId": "cd-l23-intersect",
        "objectives": [
          "Hiểu bản chất phép giao Intersect (A ∩ B): trích xuất chính xác phần diện tích chồng lấn giữa các đối tượng vector.",
          "Biết ứng dụng Intersect tạo hình chiếc lá, mắt thần, mảng đổ bóng sắc nét (Flat Shadow) và hiệu ứng chuyển màu vùng giao logo.",
          "So sánh Intersect với PowerClip khi muốn cắt lấy một mảng hình họa tiết nằm gọn trong khung."
        ],
        "coreTheory": [
          "Intersect (Phần giao – phép giao A ∩ B) tạo ra một đối tượng vector MỚI có hình dáng trùng khít phần chồng lấn chung giữa hai hay nhiều hình được chọn, trong khi vẫn giữ nguyên cả hai hình gốc ban đầu.",
          "Hai ứng dụng thiết kế cực kỳ sáng tạo của Intersect: (1) Tạo nhanh hình chiếc lá / đôi mắt đối xứng tuyệt đối bằng cách xếp 2 hình tròn giao nhau và bấm Intersect — phần giao ở giữa chính là hình chiếc lá hoàn hảo!; (2) Tạo mảng sáng tối (Shading / Highlight) sắc nét trên hình minh họa Flat Design: vẽ một hình phủ qua nửa bên phải hình tròn, nhấn Intersect để cắt lấy đúng mảng bóng cong ôm khít 100% đường biên hình tròn rồi tô màu tối hơn!",
          "Ngoài ra trong thiết kế logo giao thoa (như logo Mastercard hai hình tròn đỏ – vàng giao nhau có vùng giữa màu cam rực rỡ), Intersect trích riêng mảng giao ở giữa để bạn tô màu pha trộn thứ ba chuẩn xác không cần dùng độ trong suốt (giúp in ấn màu pha sắc nét tuyệt đối)."
        ],
        "tools": [
          {
            "name": "Intersect",
            "role": "Tạo đối tượng vector mới từ vùng diện tích giao nhau của các đối tượng đã chọn."
          },
          {
            "name": "Smart Fill Tool",
            "role": "Công cụ \"đổ xô thông minh\" tạo nhanh mảng hình mới ở bất kỳ vùng khép kín giao cắt nào chỉ bằng 1 click."
          }
        ],
        "steps": [
          "Mở mô phỏng Cắt ghép hình vector bên dưới, xếp 2 hình tròn chồng lên nhau khoảng 40% rồi nhấn nút Intersect.",
          "Quan sát phần giao ở giữa tạo thành hình chiếc lá nhọn hai đầu hoàn hảo.",
          "Mở CorelDRAW Lab, tạo 2 hình tròn đỏ và vàng giao nhau, dùng nút Intersect tạo riêng mảng giao giữa rồi tô màu cam rực rỡ (phong cách logo giao thoa).",
          "Thử ứng dụng Intersect tạo dải bóng tối ôm khít nửa dưới của một quả cầu vector."
        ],
        "shortcuts": [
          {
            "key": "Chọn ≥ 2 hình → Intersect",
            "action": "Tạo ngay đối tượng mới tại vùng giao nhau trên Property Bar",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Smart Fill Tool",
            "action": "Click vào vùng giao bất kỳ để tự sinh mảng hình mới tô màu tức thì",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế logo câu lạc bộ sinh thái từ 2 vòng tròn giao nhau: bấm Intersect lấy mảng giao hình chiếc lá ở trung tâm, tô xanh lá tươi, xóa 2 vòng tròn dựng hình, thêm 1 nét gân lá mảnh là có ngay biểu tượng tối giản đẳng cấp.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Dựng biểu tượng Chiếc lá hoàn hảo bằng Intersect",
          "task": "Trong CorelDRAW Lab, đặt 2 hình tròn bằng nhau giao nhau, dùng lệnh Intersect tách lấy phần giao hình chiếc lá, tô xanh lá cây và xoay nghiêng 30°."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tạo bóng đổ sắc nét (Flat Shading) cho khối cầu vector",
          "task": "Trong CorelDRAW Lab, vẽ 1 hình tròn lớn màu xanh ngọc, đặt 1 hình tròn lệch che phần bóng tối rồi dùng Intersect tạo mảng bóng lưỡi liềm ôm sát viền hình tròn, tô màu xanh đậm hơn."
        },
        "commonErrors": [
          {
            "err": "Bấm Intersect rồi nhưng không thấy hình mới đâu cả vì hình mới sinh ra trùng màu với hình gốc nằm đúng ngay vùng giao!",
            "fix": "Hình mới sinh ra đang được chọn sẵn ngay sau khi bấm Intersect; chỉ cần nhấp ngay vào một ô màu khác trên bảng màu là mảng giao hiện ra rực rỡ."
          },
          {
            "err": "Dùng Intersect trên 2 hình không hề chạm nhau nên không có kết quả.",
            "fix": "Hai đối tượng bắt buộc phải có vùng diện tích chồng lấn (Overlap) thì phép giao mới tồn tại."
          }
        ],
        "summary": "Intersect trích xuất chính xác vùng chồng lấn thành một hình vector độc lập mới mà không phá hủy hình gốc — công cụ tuyệt vời để tạo hình chiếc lá, vùng giao màu logo và mảng sáng tối Flat Design.",
        "quiz": [
          {
            "q": "Phép toán Intersect tạo ra kết quả gì từ hai hình tròn giao nhau?",
            "opts": [
              "Một đối tượng mới có hình dáng đúng bằng vùng chồng lấn chung ở giữa (hình chiếc lá)",
              "Hợp nhất thành hình số 8",
              "Xóa sạch cả hai hình tròn",
              "Tạo lỗ thủng ở giữa"
            ],
            "ans": 0,
            "exp": "Intersect lấy chính xác phần diện tích chung A ∩ B giữa các hình."
          },
          {
            "q": "Sau khi thực hiện Intersect trên Property Bar, hai hình gốc ban đầu sẽ như thế nào?",
            "opts": [
              "Vẫn được giữ nguyên vẹn cả hai hình gốc",
              "Bị xóa mất hoàn toàn",
              "Bị biến thành ảnh bitmap",
              "Tự động thu nhỏ còn 50%"
            ],
            "ans": 0,
            "exp": "Intersect sinh thêm đối tượng thứ 3 là phần giao và giữ nguyên 2 hình gốc."
          },
          {
            "q": "Vì sao ngay sau khi bấm Intersect, người dùng có thể chưa nhìn thấy hình mới tạo ra?",
            "opts": [
              "Vì hình mới nằm chồng khít đúng vùng giao và trùng màu với hình đích — chỉ cần click chọn một màu khác là thấy ngay",
              "Vì máy tính bị chậm",
              "Vì hình mới bị ẩn sang trang 2",
              "Vì lệnh Intersect không tô được màu"
            ],
            "ans": 0,
            "exp": "Đổi màu ngay lập tức sau khi nhấn Intersect sẽ làm nổi bật mảng giao vừa tạo."
          },
          {
            "q": "Ứng dụng nào sau đây phát huy sức mạnh rõ nhất của Intersect trong thiết kế minh họa phẳng (Flat Design)?",
            "opts": [
              "Cắt tạo mảng bóng tối hoặc ánh sáng ôm khít 100% đường biên của nhân vật/khối hình",
              "Gõ đoạn văn bản dài",
              "Tạo bảng dữ liệu",
              "Cắt ảnh chân dung"
            ],
            "ans": 0,
            "exp": "Intersect tạo mảng sáng/tối khớp tuyệt đối đường cong vật thể mà không bị lem ra ngoài viền."
          },
          {
            "q": "Công cụ nào trong CorelDRAW cho phép chỉ cần click chuột vào một vùng khép kín tạo bởi các đường giao nhau để tự động sinh ra hình mảng mới tại đó?",
            "opts": [
              "Smart Fill Tool",
              "Eraser Tool",
              "Zoom Tool",
              "Freehand Tool"
            ],
            "ans": 0,
            "exp": "Smart Fill tự nhận diện mọi miền kín giữa các đường giao nhau và tạo ngay hình vector tô màu."
          },
          {
            "q": "Để dựng biểu tượng logo 2 hình tròn đỏ và vàng giao nhau có phần giữa màu cam đậm mà KHÔNG dùng hiệu ứng trong suốt (đảm bảo chuẩn mực in ấn màu pha), ta làm thế nào?",
            "opts": [
              "Chọn 2 hình tròn → nhấn Intersect → tô mảng giao mới sinh ra bằng màu cam",
              "Dùng Eraser tẩy phần giữa",
              "Vẽ tay đè lên",
              "Bật Wireframe"
            ],
            "ans": 0,
            "exp": "Tạo mảng giao độc lập bằng Intersect giúp chủ động chọn đúng mã màu CMYK/Pantone cho vùng giao."
          },
          {
            "q": "Điều kiện cần để lệnh Intersect sinh ra được đối tượng mới là gì?",
            "opts": [
              "Các đối tượng được chọn phải có phần diện tích giao chồng lên nhau",
              "Các đối tượng phải cùng màu đỏ",
              "Các đối tượng phải là văn bản",
              "Phải tắt đường viền trước"
            ],
            "ans": 0,
            "exp": "Nếu hai hình rời nhau hoàn toàn thì tập giao bằng rỗng nên không tạo ra hình mới."
          },
          {
            "q": "Phép Intersect tương đương với phép toán tập hợp nào?",
            "opts": [
              "Phép giao (A ∩ B)",
              "Phép hợp (A ∪ B)",
              "Phép hiệu (A \\ B)",
              "Phép bù"
            ],
            "ans": 0,
            "exp": "Intersect chính là phép giao hai miền hình học."
          },
          {
            "q": "Khi chọn 2 hình tròn giống nhau giao nhau rồi nhấn Intersect, hình tạo thành giống hình vật thể tự nhiên nào nhất?",
            "opts": [
              "Chiếc lá hoặc con mắt",
              "Hình vuông",
              "Hình ngôi sao 5 cánh",
              "Hình tam giác vuông"
            ],
            "ans": 0,
            "exp": "Giao của hai hình tròn (Vesica Piscis) tạo dáng chiếc lá / con mắt cân xứng cổ điển."
          },
          {
            "q": "Nếu muốn dùng Intersect để cắt lấy một vùng hoa văn nằm gọn trong khung ngôi sao, ta cần chọn những gì?",
            "opts": [
              "Chọn nhóm hoa văn và khung ngôi sao chồng lên nhau rồi bấm Intersect",
              "Chỉ chọn riêng khung ngôi sao",
              "Chỉ chọn riêng hoa văn",
              "Nhấn Ctrl + G"
            ],
            "ans": 0,
            "exp": "Chọn cả đối tượng hoa văn và khung hình rồi bấm Intersect để trích đúng phần nằm trong khung."
          }
        ]
      },
      {
        "id": 24,
        "title": "Bài 24. Combine, Break Apart và các phép toán hình học",
        "simId": "sim-boolean-ops",
        "diagramId": "cd-l24-combine-break",
        "objectives": [
          "Hiểu chính xác cơ chế Combine (Ctrl + L) tạo lỗ thủng tại vùng chồng lấn (quy tắc Even-Odd / Exclusion) và tách rời bằng Break Apart (Ctrl + K).",
          "So sánh bảng tổng hợp toàn bộ 8 phép toán hình học: Weld (Union), Trim (Difference), Intersect, Exclusion, Combine, Break Apart, Front Minus Back và Back Minus Front.",
          "Lựa chọn đúng phép toán hình học trong mọi tình huống dựng logo và cắt decal thực tế."
        ],
        "coreTheory": [
          "Combine (Ctrl + L) là một lệnh đặc biệt thường gây nhầm lẫn với Group và Weld: khi bạn chọn hai đối tượng chồng lên nhau (ví dụ hình tròn nhỏ đặt trên hình tròn lớn) và nhấn Ctrl + L (Combine), chúng gộp thành MỘT đối tượng đường cong duy nhất và phần chồng lấn nhau sẽ TỰ ĐỘNG RỖNG THỦNG (Exclusion — quy tắc tô chẵn-lẻ)! Đó chính là lý do chữ O, chữ A, số 8 có lỗ thủng nhìn xuyên qua nền phía sau.",
          "Ngược lại với Combine là Break Apart (Ctrl + K): nó tách tất cả các đường con (Subpaths) của một đối tượng đã Combine (hoặc của chữ O sau khi Convert to Curves) thành các hình khép kín độc lập riêng lẻ — ví dụ tách chữ O thành vòng tròn ngoài và vòng tròn trong riêng biệt!",
          "Tổng kết 3 lệnh hay nhầm nhất trong CorelDRAW: (1) Group (Ctrl+G) / Ungroup (Ctrl+U): gom nhóm quản lý, giữ nguyên màu riêng; (2) Combine (Ctrl+L) / Break Apart (Ctrl+K): gộp thành 1 đường cong chung 1 màu và ĐỤC THỦNG chỗ giao nhau (Exclusion); (3) Weld: gộp thành 1 đường cong chung 1 màu và HÀN ĐẶC kín toàn bộ vùng giao (Union)."
        ],
        "tools": [
          {
            "name": "Combine (Ctrl + L)",
            "role": "Gộp nhiều hình thành 1 đối tượng đường cong và đục rỗng vùng chồng lấn."
          },
          {
            "name": "Break Apart (Ctrl + K)",
            "role": "Tách rời các đường con (Subpaths), dòng văn bản hoặc hiệu ứng thành đối tượng độc lập."
          },
          {
            "name": "Exclusion (XOR)",
            "role": "Giữ lại phần không giao nhau và làm rỗng phần giao nhau giữa hai hình."
          }
        ],
        "steps": [
          "Mở mô phỏng Cắt ghép hình vector bên dưới, thử lần lượt cả 8 chế độ: Weld (Union), Trim (Difference), Intersect, Exclusion, Combine và Break Apart để quan sát sự khác biệt tức thời.",
          "Mở CorelDRAW Lab, vẽ 1 hình tròn lớn và 1 hình tròn nhỏ đồng tâm, chọn cả hai và bấm Combine (Ctrl + L) để tạo vòng nhẫn thủng giữa nhìn xuyên thấu nền phía sau.",
          "Tiếp tục bấm Break Apart (Ctrl + K) trên vòng nhẫn đó để thấy hai vòng tròn tách rời trở lại thành 2 hình đặc độc lập.",
          "Thử xếp 2 hình vuông lệch nhau bấm Exclusion để tạo hiệu ứng quang học âm–dương (Negative Space)."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + L",
            "action": "Kết hợp đối tượng tạo lỗ rỗng vùng giao (Combine)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + K",
            "action": "Tách rời đối tượng / đường con / chữ (Break Apart)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + G / Ctrl + U",
            "action": "Nhóm và Bỏ nhóm (phân biệt rõ với Combine/Break Apart)",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế logo nghệ thuật không gian âm (Negative Space): xếp chữ cái lên hình khiên rồi nhấn Combine (Ctrl + L) để chữ cái xuyên thủng hoàn toàn chiếc khiên, đặt lên nền ảnh nào chữ cũng trong suốt thấy nền phía sau thay vì tô màu trắng giả.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "So sánh trực tiếp Weld – Trim – Intersect – Combine",
          "task": "Trên mô phỏng Cắt ghép bên dưới, giữ nguyên vị trí 2 hình giao nhau và lần lượt nhấn từng phép toán Weld, Trim, Intersect, Exclusion/Combine rồi ghi nhận khác biệt."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế logo Negative Space (Không gian âm) bằng Combine",
          "task": "Trong CorelDRAW Lab, tạo một hình lục giác xanh navy, đặt 1 ngôi sao nhỏ ở chính tâm rồi nhấn Combine (hoặc Exclusion) để ngôi sao đục thủng xuyên nền, sau đó kéo đặt lên nền chuyển sắc để kiểm chứng độ trong suốt thật."
        },
        "commonErrors": [
          {
            "err": "Tạo lỗ trắng trên logo bằng cách đặt một hình tròn màu trắng lên trên thay vì đục thủng bằng Combine/Trim, đến khi đặt logo lên nền áo tối màu thì lộ nguyên cục tròn trắng vô duyên!",
            "fix": "Luôn đục lỗ rỗng thực sự bằng Combine (Ctrl + L) hoặc Back Minus Front để lỗ thủng trong suốt thật sự trên mọi màu nền."
          },
          {
            "err": "Nhầm Ctrl + K (Break Apart) với Ctrl + U (Ungroup) khiến chữ O bị mất lỗ rỗng biến thành chấm tròn đặc.",
            "fix": "Nếu chỉ tách các chữ cái trong một dòng chữ, hãy nhấn Ctrl + K TRƯỚC khi Convert to Curves; nếu đã lỡ Break Apart làm đặc chữ O, chọn vòng lớn + vòng nhỏ rồi nhấn lại Ctrl + L (Combine)."
          }
        ],
        "summary": "Combine (Ctrl+L) tạo không gian âm xuyên thủng tại vùng giao, Break Apart (Ctrl+K) tách rời các đường con. Hiểu rành mạch bộ 3 Group – Weld – Combine giúp bạn làm chủ hoàn toàn dựng hình vector.",
        "quiz": [
          {
            "q": "Phím tắt của lệnh Combine (kết hợp đối tượng và đục thủng vùng chồng lấn) trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + L",
              "Ctrl + G",
              "Ctrl + Q",
              "Ctrl + D"
            ],
            "ans": 0,
            "exp": "Ctrl + L là Combine; Ctrl + K là lệnh ngược lại Break Apart."
          },
          {
            "q": "Khi đặt một hình tròn nhỏ nằm trọn bên trong hình tròn lớn rồi nhấn Ctrl + L (Combine), kết quả thu được là gì?",
            "opts": [
              "Hình vòng nhẫn (Donut) có lỗ thủng thật ở giữa nhìn xuyên thấu nền phía sau",
              "Hình tròn lớn đặc kín biến mất hình nhỏ",
              "Hai hình giữ hai màu khác nhau",
              "Hình vuông"
            ],
            "ans": 0,
            "exp": "Combine áp dụng quy tắc đục rỗng vùng chồng lấn nên tạo lỗ thủng thực sự."
          },
          {
            "q": "Phím tắt tách rời các đường con của đối tượng đã Combine (Break Apart) là gì?",
            "opts": [
              "Ctrl + K",
              "Ctrl + U",
              "Ctrl + B",
              "Ctrl + E"
            ],
            "ans": 0,
            "exp": "Ctrl + K tách đối tượng Combine (hoặc dòng chữ nhiều dòng/ký tự) thành các đối tượng riêng."
          },
          {
            "q": "Tại sao KHÔNG nên giả lập lỗ thủng trên logo bằng cách vẽ đè một hình màu trắng lên trên?",
            "opts": [
              "Khi đặt logo lên nền màu khác hoặc in lên áo tối màu sẽ lộ mảng trắng thừa thay vì nhìn xuyên nền",
              "Vì màu trắng không in được",
              "Vì phần mềm cấm tô màu trắng",
              "Vì file sẽ bị lỗi font"
            ],
            "ans": 0,
            "exp": "Đục thủng thật bằng Combine/Trim giúp logo linh hoạt trên mọi màu nền (trắng, đen, ảnh chụp)."
          },
          {
            "q": "Trong bộ 3 phép toán Group – Weld – Combine lên 2 hình tròn giao nhau một phần, phép nào làm RỖNG vùng giao ở giữa?",
            "opts": [
              "Combine (Exclusion)",
              "Weld (Union)",
              "Group",
              "Cả ba phép"
            ],
            "ans": 0,
            "exp": "Weld hàn đặc vùng giao; Group giữ nguyên hai hình; Combine đục rỗng vùng giao (XOR/Exclusion)."
          },
          {
            "q": "Nếu lỡ nhấn Ctrl + K (Break Apart) vào chữ \"O\" đã Convert to Curves khiến chữ \"O\" bị bít đặc thành hình tròn đen, ta khôi phục lỗ rỗng như thế nào?",
            "opts": [
              "Chọn cả vòng ngoài và vòng trong bị ẩn rồi nhấn Ctrl + L (Combine)",
              "Nhấn Ctrl + G (Group)",
              "Tô màu trắng cho cả hai",
              "Nhấn F9"
            ],
            "ans": 0,
            "exp": "Combine (Ctrl + L) tái tạo lại lỗ rỗng đúng như cấu trúc ban đầu của chữ O."
          },
          {
            "q": "Phép toán hình học Exclusion (XOR) giữ lại phần nào của hai hình A và B giao nhau?",
            "opts": [
              "Giữ lại phần chỉ thuộc A và phần chỉ thuộc B, loại bỏ (đục rỗng) phần giao chung ở giữa",
              "Chỉ giữ phần giao ở giữa",
              "Hợp đặc cả A và B",
              "Xóa cả A và B"
            ],
            "ans": 0,
            "exp": "Exclusion = (A ∪ B) \\ (A ∩ B), tương đương hành vi đục lỗ vùng giao của Combine."
          },
          {
            "q": "Tác dụng phụ nào xảy ra khi dùng Combine (Ctrl + L) lên hai hình ban đầu có hai màu khác nhau (đỏ và xanh)?",
            "opts": [
              "Hai hình gộp thành 1 đối tượng dùng chung duy nhất 1 màu (màu của đối tượng đích)",
              "Vẫn giữ nguyên 2 màu đỏ và xanh riêng biệt",
              "Chuyển thành màu cầu vồng",
              "Biến thành ảnh JPG"
            ],
            "ans": 0,
            "exp": "Vì Combine tạo thành một đối tượng đường cong đơn nên chỉ có thể mang 1 thuộc tính Fill và 1 Outline."
          },
          {
            "q": "Khi cần tách một dòng chữ \"CODEHUB\" (chưa Convert to Curves) thành 7 chữ cái riêng biệt nhưng vẫn giữ nguyên lỗ thủng của chữ O, D, B, ta nhấn gì?",
            "opts": [
              "Nhấn Ctrl + K (Break Artistic Text) trực tiếp khi vẫn còn là văn bản",
              "Nhấn Ctrl + G",
              "Nhấn Ctrl + L",
              "Nhấn F12"
            ],
            "ans": 0,
            "exp": "Ctrl + K trên Artistic Text tách từng dòng thành dòng đơn, nhấn Ctrl + K lần nữa tách thành từng chữ cái vẫn nguyên vẹn lỗ rỗng!"
          },
          {
            "q": "Trong thiết kế logo phong cách Negative Space (Không gian âm), lệnh nào được sử dụng nhiều nhất để tạo hình ẩn xuyên thủng?",
            "opts": [
              "Combine (Ctrl + L) và Back Minus Front / Trim",
              "Drop Shadow",
              "Zoom Tool",
              "Graph Paper"
            ],
            "ans": 0,
            "exp": "Combine và Trim đục rỗng thực sự giúp nền phía sau hiện lên tạo hình không gian âm tinh tế."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 6 – Kết hợp và cắt ghép hình",
      "questions": [
        {
          "q": "Phép toán nào hợp nhất nhiều hình chồng nhau thành một hình liền khối duy nhất và xóa sạch nét giao bên trong?",
          "opts": [
            "Weld (Union)",
            "Trim",
            "Intersect",
            "Group"
          ],
          "ans": 0,
          "exp": "Weld là phép hợp Union tạo 1 đường bao ngoài liền mạch."
        },
        {
          "q": "Phép toán nào trích riêng phần diện tích chồng lấn ở giữa hai hình (ví dụ tạo hình chiếc lá từ 2 hình tròn)?",
          "opts": [
            "Intersect",
            "Weld",
            "Combine",
            "Simplify"
          ],
          "ans": 0,
          "exp": "Intersect lấy chính xác vùng giao A ∩ B."
        },
        {
          "q": "Lệnh nào gộp 2 hình chồng nhau thành 1 đối tượng và ĐỤC THỦNG vùng giao ở giữa?",
          "opts": [
            "Combine (Ctrl + L)",
            "Group (Ctrl + G)",
            "Weld",
            "Copy"
          ],
          "ans": 0,
          "exp": "Combine đục rỗng vùng chồng lấn theo quy tắc Exclusion."
        },
        {
          "q": "Để cắt hình dưới bằng hình trên và tự động xóa luôn hình trên chỉ trong 1 cú nhấp chuột, ta chọn nút lệnh nào?",
          "opts": [
            "Back Minus Front",
            "Create Boundary",
            "Weld",
            "Group"
          ],
          "ans": 0,
          "exp": "Back Minus Front trừ hình trước khỏi hình sau và xóa luôn hình trước."
        },
        {
          "q": "Phím tắt tách rời các mảnh không chạm nhau sau khi cắt hoặc tách đường con của đối tượng đã Combine là gì?",
          "opts": [
            "Ctrl + K (Break Apart)",
            "Ctrl + U",
            "Ctrl + Q",
            "Ctrl + L"
          ],
          "ans": 0,
          "exp": "Ctrl + K là Break Apart."
        }
      ]
    }
  },
  {
    "id": 7,
    "title": "Chương 7. Màu sắc và đường viền",
    "desc": "Lý thuyết màu sắc thiết kế, hệ màu RGB/CMYK/Spot Color, kỹ thuật tô màu Uniform/Fountain/Pattern Fill, Outline Pen (F12), Eyedropper và phối màu chuyên nghiệp.",
    "lessons": [
      {
        "id": 25,
        "title": "Bài 25. Lý thuyết màu sắc trong thiết kế",
        "simId": "sim-color-rgb-cmyk",
        "diagramId": "cd-l25-color-theory",
        "objectives": [
          "Hiểu rõ bánh xe màu sắc (Color Wheel), 3 thuộc tính cốt lõi của màu: Hue (Sắc độ), Saturation (Độ bão hòa) và Brightness/Value (Độ sáng).",
          "Nắm vững các quy tắc phối màu kinh điển: Đơn sắc (Monochromatic), Tương đồng (Analogous), Bổ túc (Complementary), Bộ ba (Triadic) và Quy tắc tỉ lệ 60 – 30 – 10.",
          "Hiểu tâm lý học màu sắc và độ tương phản (Contrast) đảm bảo chữ luôn dễ đọc trên mọi nền."
        ],
        "coreTheory": [
          "Màu sắc không chỉ để \"cho đẹp\" mà là ngôn ngữ truyền tải cảm xúc và phân cấp thông tin. Mỗi màu được định nghĩa bởi 3 trục: Hue (tên màu trên vòng tròn 0°–360°: đỏ, cam, vàng, lục, lam, tím), Saturation (độ tươi rực hay xám nhạt), và Brightness/Lightness (độ sáng hay tối).",
          "Bốn công thức phối màu hiệu quả cho người mới lẫn chuyên gia: (1) Đơn sắc (Monochromatic): dùng nhiều sắc độ đậm–nhạt của cùng 1 màu (an toàn, sang trọng); (2) Tương đồng (Analogous): chọn 2–3 màu nằm kề nhau trên bánh xe màu như xanh lá – xanh ngọc – xanh dương (hài hòa, êm mắt); (3) Bổ túc (Complementary): hai màu đối diện 180° như xanh navy & cam (tương phản cực mạnh, nổi bật nút kêu gọi hành động); (4) Bộ ba (Triadic): ba màu cách đều 120° tạo sự tươi trẻ năng động.",
          "Quy tắc vàng phân bổ diện tích 60 – 30 – 10: 60% màu chủ đạo (thường là màu nền trung tính/dịu mắt), 30% màu bổ trợ (thẻ khối, tiêu đề phụ), và chỉ 10% màu nhấn (Accent) dành cho nút CTA, khuyến mãi hoặc điểm nhấn logo."
        ],
        "tools": [
          {
            "name": "Color Wheel & Harmony Rules",
            "role": "Tính toán tức thời bộ màu tương đồng, bổ túc và bộ ba hài hòa."
          },
          {
            "name": "Color Styles Docker (Ctrl + F6)",
            "role": "Quản lý bảng màu thương hiệu tập trung, đổi 1 màu cập nhật cả dự án."
          }
        ],
        "steps": [
          "Mở mô phỏng Phối màu RGB & CMYK ngay bên dưới, chọn một màu gốc xanh lá (#10B981) và quan sát 3 bộ phối màu tự động sinh ra: Tương đồng, Bổ túc và Bộ ba.",
          "Thử thay đổi thanh trượt RGB để xem sắc độ, độ tươi và mã HEX thay đổi tức thời.",
          "Áp dụng quy tắc 60–30–10: kiểm tra độ tương phản giữa chữ trắng trên nền xanh navy đậm so với chữ vàng nhạt trên nền trắng.",
          "Lưu lại 1 bảng màu 3 mã HEX ưng ý nhất để áp dụng vào bài thiết kế poster trong CorelDRAW Lab."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + F6",
            "action": "Mở Docker Color Styles (Quản lý nhóm màu hài hòa)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Click trái ô màu",
            "action": "Áp dụng màu nền (Fill)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Click phải ô màu",
            "action": "Áp dụng màu viền (Outline)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Click ô gạch chéo (X)",
            "action": "Xóa màu nền (trái) hoặc xóa đường viền (phải)",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Giao diện và bộ nhận diện Học viện CodeHub dùng tỉ lệ 60–30–10 chuẩn mực: 60% nền trắng/xanh navy đậm làm nền thoáng sạch, 30% xanh ngọc–xanh lá làm nhận diện công nghệ giáo dục, 10% cam/vàng làm điểm nhấn nổi bật.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Xây dựng bảng màu thương hiệu theo quy tắc 60–30–10",
          "task": "Dùng mô phỏng Phối màu bên dưới chọn 1 màu chủ đạo, sau đó vào CorelDRAW Lab vẽ 3 dải chữ nhật tỉ lệ chiều rộng 60% – 30% – 10% và tô bộ màu đã chọn kèm mã HEX."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế 2 phiên bản thẻ sự kiện: Phối màu Tương đồng vs Bổ túc",
          "task": "Trong CorelDRAW Lab, dựng 2 thẻ sự kiện giống hệt bố cục đặt cạnh nhau: thẻ 1 phối màu Tương đồng (xanh lá – xanh ngọc – xanh dương), thẻ 2 phối màu Bổ túc (xanh navy – cam) để so sánh hiệu quả thị giác."
        },
        "commonErrors": [
          {
            "err": "Dùng quá nhiều màu rực rỡ (5–7 màu nóng lạnh trộn lẫn) trên cùng một poster khiến người xem rối mắt, không biết nhìn đâu trước.",
            "fix": "Giới hạn tối đa 2–3 màu chính theo quy tắc 60–30–10 và ưu tiên nền trung tính sạch sẽ."
          },
          {
            "err": "Đặt chữ vàng chanh hoặc xanh lá sáng lên nền trắng làm độ tương phản quá thấp, đọc rất mỏi mắt.",
            "fix": "Luôn đảm bảo tương phản sáng–tối rõ rệt: chữ tối trên nền sáng hoặc chữ trắng/sáng trên nền tối đậm."
          }
        ],
        "summary": "Nắm vững 3 thuộc tính màu (Hue – Saturation – Brightness), các kiểu phối màu Tương đồng/Bổ túc/Bộ ba và quy tắc diện tích 60–30–10 là chìa khóa tạo thiết kế sang trọng, dễ đọc và thu hút.",
        "quiz": [
          {
            "q": "Trong quy tắc phân bổ màu sắc kinh điển 60 – 30 – 10, phần 10% dùng cho thành phần nào?",
            "opts": [
              "Màu nhấn (Accent) tạo điểm thu hút cho nút kêu gọi hành động, giá khuyến mãi hoặc điểm nhấn chính",
              "Toàn bộ nền trang giấy",
              "Tất cả chữ nội dung dài",
              "Chỉ dùng cho đường lưới"
            ],
            "ans": 0,
            "exp": "60% màu chủ đạo/nền, 30% màu bổ trợ, 10% màu nhấn nổi bật."
          },
          {
            "q": "Phối màu Bổ túc (Complementary) là cách kết hợp hai màu nằm ở vị trí nào trên bánh xe màu sắc?",
            "opts": [
              "Đối diện trực tiếp nhau (cách nhau 180°)",
              "Nằm ngay sát cạnh nhau",
              "Cách nhau 30°",
              "Cùng một màu thay đổi độ sáng"
            ],
            "ans": 0,
            "exp": "Hai màu đối diện 180° (như xanh dương – cam, đỏ – xanh lá) tạo độ tương phản nổi bật nhất."
          },
          {
            "q": "Phối màu Tương đồng (Analogous) như xanh lá – xanh ngọc – xanh dương mang lại cảm giác thị giác gì?",
            "opts": [
              "Hài hòa, dịu mắt, chuyển tiếp tự nhiên và hiện đại",
              "Chói gắt khó nhìn",
              "Chỉ có hai màu đen trắng",
              "Không thể dùng trong in ấn"
            ],
            "ans": 0,
            "exp": "Các màu kề nhau trên bánh xe màu có sắc tố chung nên luôn tạo sự dễ chịu và gắn kết."
          },
          {
            "q": "Ba thuộc tính cốt lõi định nghĩa một màu sắc (HSB/HSL) là gì?",
            "opts": [
              "Hue (Sắc độ), Saturation (Độ bão hòa/tươi), Brightness (Độ sáng tối)",
              "Width, Height, Rotation",
              "DPI, PPI, LPI",
              "RGB, JPG, PNG"
            ],
            "ans": 0,
            "exp": "Hue quyết định tên màu, Saturation quyết định độ rực/nhạt, Brightness quyết định độ sáng/tối."
          },
          {
            "q": "Phối màu Bộ ba (Triadic) chọn 3 màu nằm cách đều nhau bao nhiêu độ trên vòng tròn màu 360°?",
            "opts": [
              "120°",
              "45°",
              "180°",
              "30°"
            ],
            "ans": 0,
            "exp": "360° / 3 = 120° tạo thành tam giác đều trên bánh xe màu."
          },
          {
            "q": "Để xóa hoàn toàn đường viền (Outline) của một đối tượng bằng Color Palette trong CorelDRAW, ta thao tác thế nào?",
            "opts": [
              "Click chuột PHẢI vào ô màu trắng có dấu gạch chéo (No Color) ở đầu bảng màu",
              "Click chuột trái vào ô màu đen",
              "Nhấn Delete",
              "Nhấn F9"
            ],
            "ans": 0,
            "exp": "Ô gạch chéo đầu bảng màu là No Color: chuột trái bỏ nền, chuột phải bỏ viền."
          },
          {
            "q": "Màu sắc nào thường gợi liên tưởng đến thiên nhiên, sự phát triển, thân thiện môi trường và sự tươi mới?",
            "opts": [
              "Xanh lá cây (Green)",
              "Đen tuyền",
              "Xám chì",
              "Nâu sẫm"
            ],
            "ans": 0,
            "exp": "Xanh lá gắn liền với sinh thái, sức khỏe, sự bền vững và đổi mới."
          },
          {
            "q": "Lỗi tương phản màu sắc nào sau đây khiến nội dung văn bản KHÓ ĐỌC nhất?",
            "opts": [
              "Chữ màu vàng tươi đặt trên nền trắng tinh",
              "Chữ màu trắng đặt trên nền xanh navy đậm",
              "Chữ màu đen than đặt trên nền trắng ngà",
              "Chữ màu xanh navy đặt trên nền kem nhạt"
            ],
            "ans": 0,
            "exp": "Vàng tươi và trắng đều có độ sáng (Luminance) rất cao nên tương phản kém, cực khó đọc."
          },
          {
            "q": "Phối màu Đơn sắc (Monochromatic) được tạo ra bằng cách nào?",
            "opts": [
              "Giữ nguyên một sắc độ (Hue) duy nhất và biến đổi độ sáng tối (Tint/Shade) và độ bão hòa",
              "Trộn tất cả 12 màu trên bánh xe",
              "Chỉ dùng màu neon",
              "Loại bỏ hoàn toàn màu sắc"
            ],
            "ans": 0,
            "exp": "Monochromatic cực kỳ tinh tế, sạch sẽ và khó bị lỗi phối màu."
          },
          {
            "q": "Màu xanh dương đậm (Navy Blue) trong nhận diện thương hiệu doanh nghiệp và giáo dục thường truyền tải thông điệp gì?",
            "opts": [
              "Sự tin cậy, chuyên nghiệp, trí tuệ và vững chắc",
              "Sự cảnh báo nguy hiểm khẩn cấp",
              "Sự hài hước nghịch ngợm",
              "Sự buồn bã"
            ],
            "ans": 0,
            "exp": "Xanh navy là gam màu kinh điển của công nghệ, tài chính và giáo dục nhờ tạo cảm giác tin cậy cao."
          }
        ]
      },
      {
        "id": 26,
        "title": "Bài 26. Hệ màu RGB, CMYK và màu pha",
        "simId": "sim-color-rgb-cmyk",
        "diagramId": "cd-l26-rgb-cmyk-spot",
        "objectives": [
          "Phân biệt bản chất vật lý của hệ màu cộng ánh sáng RGB (màn hình) và hệ màu trừ mực in CMYK (giấy in).",
          "Hiểu vì sao màu xanh lá neon hay xanh dương rực trên màn hình RGB sẽ bị xỉn trầm hơn khi in ra giấy CMYK.",
          "Hiểu khái niệm màu pha (Spot Color / Pantone) và quy tắc màu đen chuẩn in (Black thuần K=100 vs Rich Black)."
        ],
        "coreTheory": [
          "Hệ màu RGB (Red – Green – Blue) là hệ màu CỘNG ánh sáng (Additive Color) dùng cho mọi thiết bị phát sáng (màn hình máy tính, điện thoại, TV, máy chiếu): mỗi kênh có giá trị từ 0 đến 255 (hoặc mã HEX #000000 đến #FFFFFF); cộng 3 ánh sáng R+G+B tối đa tạo ra màu TRẮNG. Không gian màu RGB rất rộng, hiển thị được nhiều màu neon chói rực.",
          "Hệ màu CMYK (Cyan – Magenta – Yellow – Key/Black) là hệ màu TRỪ ánh sáng (Subtractive Color) dùng cho máy in offset và in kỹ thuật số: mỗi kênh đo theo phần trăm mực từ 0% đến 100%. Về lý thuyết C+M+Y tạo đen nhưng thực tế ra nâu xám đục nên cần thêm kênh mực đen K (Key). Lưu ý quan trọng: màu CMYK hiển thị trên màn hình máy tính CHỈ MANG TÍNH MÔ PHỎNG gần đúng vì màn hình vẫn phát sáng bằng đèn RGB, không bảo đảm giống 100% màu mực in thực tế trên giấy!",
          "Màu pha (Spot Color – phổ biến nhất là hệ Pantone) là loại mực đã được pha sẵn một công thức riêng tại nhà máy (kể cả mực nhũ vàng, nhũ bạc, mực dạ quang) giúp logo thương hiệu lớn in ở bất kỳ nhà in nào trên thế giới cũng đồng nhất tuyệt đối 100%. Mẹo nghề in cực quan trọng: chữ nhỏ màu đen luôn đặt C=0 M=0 Y=0 K=100 (chỉ 1 bản mực đen, chữ cực sắc không bị nhòe 4 bản kẽm); còn mảng nền đen lớn nên dùng Rich Black (ví dụ C=40 M=30 Y=30 K=100) để đen sâu mịn."
        ],
        "tools": [
          {
            "name": "RGB / CMYK / HEX Color Sliders",
            "role": "Chuyển đổi và kiểm tra thông số màu trực tiếp theo từng hệ màu."
          },
          {
            "name": "Color Proof Settings",
            "role": "Mô phỏng trước trên màn hình độ lệch màu khi xuất ra hồ sơ máy in CMYK (Soft Proofing)."
          },
          {
            "name": "Pantone / Spot Color Palette",
            "role": "Bảng màu mực pha tiêu chuẩn quốc tế cho in ấn thương hiệu cao cấp."
          }
        ],
        "steps": [
          "Mở mô phỏng Phối màu RGB & CMYK bên dưới, thử kéo màu xanh lá neon RGB(0, 255, 80) và quan sát bản xem trước mô phỏng CMYK bị trầm dịu xuống do giới hạn gam màu mực in (Out of Gamut).",
          "Nhập thử mã HEX #0F172A (xanh navy CodeHub) để đọc giá trị RGB(15, 23, 42) và tỉ lệ CMYK mô phỏng tương ứng.",
          "Kiểm tra nguyên tắc tổng lượng mực in (Total Ink Coverage — C+M+Y+K không nên vượt quá 280–300% để tránh lem mực ướt giấy).",
          "Ghi chú cảnh báo kỹ thuật: luôn in thử bản mẫu (Test Print) thực tế trước khi in hàng loạt."
        ],
        "shortcuts": [
          {
            "key": "Shift + F11",
            "action": "Mở hộp thoại Edit Fill điều chỉnh chính xác RGB / CMYK / HEX",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + G (tùy chỉnh)",
            "action": "Kiểm tra Gamut Warning trong Color Proof Settings",
            "version": "CorelDRAW 2020 – 2024"
          }
        ],
        "realExample": "Thiết kế tờ rơi cho nhãn hàng mỹ phẩm: khách hàng chọn màu hồng cánh sen rực rỡ trên điện thoại (RGB #FF00CC), nhà thiết kế mở Soft Proofing CMYK giải thích trước cho khách rằng khi in offset màu sẽ trầm nhẹ hơn và đề xuất dùng thêm 1 màu pha Pantone nếu muốn giữ độ tươi đặc biệt.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Quy đổi và so sánh 4 mã màu RGB – HEX – CMYK",
          "task": "Dùng mô phỏng Phối màu bên dưới kiểm tra 4 màu (#059669, #0F172A, #F97316, #00FF66), ghi nhận độ chênh lệch mô phỏng giữa hiển thị màn hình RGB và dải mực CMYK."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế thẻ quy chuẩn màu thương hiệu (Brand Color Spec Card)",
          "task": "Trong CorelDRAW Lab, dựng bảng quy chuẩn gồm 4 ô màu thương hiệu, dưới mỗi ô ghi đầy đủ tên màu, mã HEX, thông số RGB và tỉ lệ CMYK mô phỏng."
        },
        "commonErrors": [
          {
            "err": "Thiết kế bằng hệ màu RGB rực rỡ, gửi thẳng đi in mà không chuyển kiểm tra CMYK khiến bản in ra bị tối xỉn khác xa màn hình.",
            "fix": "Luôn thiết lập tài liệu in ấn bằng hệ màu CMYK ngay từ đầu và kiểm tra kỹ các gam xanh lá/xanh dương sáng."
          },
          {
            "err": "Đặt chữ nội dung 9pt màu đen bằng 4 kênh mực C=75 M=68 Y=67 K=90 làm chữ bị bóng ma nhòe viền khi máy in offset lệch bản kẽm nhẹ.",
            "fix": "Mọi văn bản nhỏ màu đen bắt buộc dùng đen thuần 1 kênh mực: C=0, M=0, Y=0, K=100."
          }
        ],
        "summary": "RGB dành cho màn hình phát sáng (0–255 / HEX), CMYK dành cho in ấn 4 màu mực (0–100%), Spot Color/Pantone cho độ chính xác tuyệt đối. Luôn nhớ CMYK trên màn hình chỉ là mô phỏng và dùng đen thuần K=100 cho chữ nhỏ.",
        "quiz": [
          {
            "q": "Bốn chữ cái C, M, Y, K trong hệ màu in ấn viết tắt của những màu mực nào?",
            "opts": [
              "Cyan (Xanh lơ), Magenta (Đỏ cánh sen), Yellow (Vàng), Key/Black (Đen)",
              "Crimson, Mint, Yellow, Khaki",
              "Cobalt, Maroon, Yolk, Kraft",
              "Clear, Matte, Yellow, Ink"
            ],
            "ans": 0,
            "exp": "CMYK là 4 ống mực tiêu chuẩn của ngành in: Cyan, Magenta, Yellow và Key (Black)."
          },
          {
            "q": "Hệ màu RGB hoạt động theo nguyên lý trộn màu nào?",
            "opts": [
              "Hệ màu cộng ánh sáng (R+G+B tối đa tạo thành màu trắng)",
              "Hệ màu trừ mực in (R+G+B tối đa tạo màu đen)",
              "Hệ màu vẽ bằng sơn dầu",
              "Hệ màu chỉ dùng cho báo giấy"
            ],
            "ans": 0,
            "exp": "Màn hình phát sáng trộn 3 kênh ánh sáng Đỏ – Lục – Lam tạo thành ánh sáng trắng."
          },
          {
            "q": "Vì sao màu xanh lá neon hoặc xanh dương điện tử rất rực trên màn hình lại bị xỉn dịu đi khi in ra giấy bằng máy in CMYK?",
            "opts": [
              "Vì dải màu (Gamut) của mực in CMYK hẹp hơn dải ánh sáng màn hình RGB",
              "Vì máy in bị hỏng",
              "Vì giấy luôn có màu đen",
              "Vì độ phân giải màn hình cao hơn"
            ],
            "ans": 0,
            "exp": "Các màu quá chói nằm ngoài vùng khả năng tái tạo của 4 mực CMYK (Out of Gamut)."
          },
          {
            "q": "Thông số CMYK chuẩn nhất để in văn bản chữ nhỏ màu đen (cỡ 8–12pt) sắc nét không bị nhòe 4 bản kẽm là gì?",
            "opts": [
              "C=0, M=0, Y=0, K=100",
              "C=100, M=100, Y=100, K=100",
              "C=50, M=50, Y=50, K=50",
              "R=0, G=0, B=0 chuyển tự động"
            ],
            "ans": 0,
            "exp": "Chữ đen nhỏ chỉ nên in bằng đúng 1 bản mực đen K=100 để tránh lệch tram 4 màu."
          },
          {
            "q": "Màu pha (Spot Color – ví dụ Pantone) có ưu điểm vượt trội nào so với in chồng 4 màu CMYK?",
            "opts": [
              "Đảm bảo màu sắc thương hiệu chuẩn xác tuyệt đối và in được các màu đặc biệt như nhũ vàng, nhũ bạc, dạ quang",
              "Luôn rẻ hơn in đen trắng",
              "Chỉ dùng cho website",
              "Không cần giấy để in"
            ],
            "ans": 0,
            "exp": "Mực pha sẵn theo công thức tiêu chuẩn không phụ thuộc sai số pha chồng 4 lưới tram CMYK."
          },
          {
            "q": "Khẳng định nào sau đây ĐÚNG về hiển thị màu CMYK trên màn hình máy tính?",
            "opts": [
              "Màu CMYK trên màn hình chỉ mang tính mô phỏng gần đúng, không bảo đảm giống hoàn toàn 100% màu in thực tế",
              "Màu trên màn hình luôn giống 100% giấy in mọi lúc mọi nơi",
              "Màn hình tự phun mực CMYK",
              "Màu CMYK không thể hiển thị trên màn hình"
            ],
            "ans": 0,
            "exp": "Màn hình phát sáng RGB khác bản chất giấy phản xạ ánh sáng nên luôn cần in thử (proof) với dự án quan trọng."
          },
          {
            "q": "Mã màu HEX #FFFFFF biểu diễn màu sắc nào trong thiết kế kỹ thuật số?",
            "opts": [
              "Màu trắng tinh (R=255, G=255, B=255)",
              "Màu đen tuyền",
              "Màu đỏ tươi",
              "Màu xanh lá"
            ],
            "ans": 0,
            "exp": "FF hệ thập lục phân = 255 ở cả 3 kênh R, G, B tạo ra màu trắng."
          },
          {
            "q": "Tổng lượng mực tối đa (Total Ink Coverage = C+M+Y+K) khi in mảng tối Rich Black trên giấy thông thường nên khống chế dưới khoảng bao nhiêu phần trăm?",
            "opts": [
              "Khoảng 280% – 300% (tránh đặt C=100 M=100 Y=100 K=100 = 400% gây ướt nhòe giấy)",
              "50%",
              "400%",
              "1000%"
            ],
            "ans": 0,
            "exp": "Tổng mực quá 300% khiến giấy thấm ướt, lâu khô và dính lem sang tờ in kế tiếp."
          },
          {
            "q": "Phím tắt mở hộp thoại Edit Fill (tô màu & xem chính xác mã RGB/CMYK/HEX) trong CorelDRAW là gì?",
            "opts": [
              "Shift + F11",
              "F1",
              "Ctrl + F4",
              "Alt + F1"
            ],
            "ans": 0,
            "exp": "Shift + F11 mở trực tiếp cửa sổ Edit Fill."
          },
          {
            "q": "Thiết kế giao diện ứng dụng di động hoặc ảnh bìa YouTube nên dùng hệ màu nào?",
            "opts": [
              "RGB",
              "CMYK",
              "Mực nhũ Pantone",
              "Chỉ dùng đen trắng"
            ],
            "ans": 0,
            "exp": "Mọi sản phẩm hiển thị trên màn hình số đều dùng hệ màu RGB để màu tươi rực và đúng chuẩn web."
          }
        ]
      },
      {
        "id": 27,
        "title": "Bài 27. Uniform Fill, Fountain Fill và Pattern Fill",
        "simId": "sim-gradient-fill",
        "diagramId": "cd-l27-fills",
        "objectives": [
          "Sử dụng thành thạo 3 nhóm tô màu cốt lõi: Uniform Fill (đơn sắc), Fountain Fill (chuyển sắc Gradient) và Pattern/Texture Fill (họa tiết lặp).",
          "Thành thạo công cụ Interactive Fill Tool (G) để kéo trục hướng màu, thêm điểm dừng màu (Color Stops) và đổi giữa 4 kiểu chuyển sắc: Linear, Elliptical/Radial, Conical và Rectangular.",
          "Biết cách dùng Mesh Fill (M) ở mức nhận diện để tạo khối chuyển màu mượt nhiều chiều."
        ],
        "coreTheory": [
          "CorelDRAW cung cấp hệ thống tô màu cực kỳ phong phú trong hộp thoại Edit Fill (Shift + F11) và công cụ trực quan Interactive Fill Tool (phím tắt G):",
          "1) Uniform Fill: tô một màu phẳng đồng nhất — nền tảng của phong cách tối giản (Minimalist) và Flat Design. 2) Fountain Fill (Gradient): chuyển sắc mượt từ hai hay nhiều màu với 4 kiểu hình học: Linear (tuyến tính thẳng), Elliptical/Radial (tỏa tròn từ tâm — cực hợp tạo khối cầu 3D và ánh sáng chiếu điểm), Conical (hình nón xoay quanh tâm — tạo hiệu ứng kim loại sáng bóng như đĩa CD/vàng đồng) và Rectangular (hình vuông đồng tâm).",
          "3) Pattern Fill (Vector Pattern / Bitmap Pattern / Two-Color Pattern) và Texture Fill: phủ kín bề mặt bằng hoa văn lặp liền mạch (kẻ sọc, chấm bi, gạch men, vân gỗ, vân đá) và có thể chỉnh góc xoay, tỉ lệ thu phóng hoa văn trực tiếp bằng tay nắm trên trang vẽ. Ngoài ra Mesh Fill (M) chia hình thành lưới điểm màu mềm mại như vẽ sơn dầu."
        ],
        "tools": [
          {
            "name": "Interactive Fill Tool (G)",
            "role": "Kéo thả trực tiếp trục Gradient, thêm/xóa điểm dừng màu và chỉnh tâm tỏa ngay trên đối tượng."
          },
          {
            "name": "Edit Fill Dialog (Shift + F11)",
            "role": "Cài đặt thông số chính xác góc xoay, bước chuyển, chế độ lặp và Pattern Fill."
          },
          {
            "name": "Mesh Fill Tool (M)",
            "role": "Tô chuyển màu đa điểm theo lưới tạo độ khối chân thực."
          }
        ],
        "steps": [
          "Mở mô phỏng Tô màu Gradient ngay bên dưới: chuyển đổi giữa Đơn sắc, Tuyến tính (Linear) và Hướng tâm (Radial).",
          "Thử kéo thanh trượt Góc xoay (0°–360°), thay đổi màu đầu – màu giữa – màu cuối và quan sát dải màu cập nhật ngay lập tức.",
          "Mở CorelDRAW Lab, tạo một tấm nền banner và tô Linear Gradient từ xanh navy (#0F172A) sang xanh ngọc (#0D9488) ở góc 135°.",
          "Tạo thêm một hình tròn và tô Radial Gradient (tâm sáng lệch lên trên-trái) để tạo hiệu ứng quả cầu 3D có ánh sáng chiếu."
        ],
        "shortcuts": [
          {
            "key": "G",
            "action": "Chọn công cụ Interactive Fill Tool (tô màu chuyển sắc trực quan)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F11",
            "action": "Mở nhanh hộp thoại Edit Fill (Fountain Fill ở bản cũ / Edit Fill ở bản 2019–2024)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "M",
            "action": "Chọn công cụ Mesh Fill Tool (Tô màu lưới)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Double-Click trên trục Gradient",
            "action": "Thêm một điểm dừng màu (Color Stop) mới",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế biểu tượng kim loại ánh vàng cho huy chương: dùng Fountain Fill kiểu Linear với 5 điểm dừng màu (vàng đậm → vàng sáng → trắng kem → vàng đồng → vàng đậm) nghiêng góc 45° tạo cảm giác phản chiếu ánh kim cực chân thực.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thực hành 3 chế độ tô màu: Đơn sắc – Linear – Radial",
          "task": "Trong CorelDRAW Lab, tạo 3 hình tròn kích thước 140px đặt cạnh nhau: hình 1 tô Đơn sắc xanh lá, hình 2 tô Linear Gradient 135°, hình 3 tô Radial Gradient tạo khối cầu sáng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế thẻ thành viên VIP hiệu ứng ánh kim",
          "task": "Trong CorelDRAW Lab, dựng thẻ bo góc 360×210px, nền Linear Gradient xanh navy đậm sang xanh ngọc, kèm biểu tượng huy hiệu vàng ánh kim tạo bằng Gradient nhiều sắc độ."
        },
        "commonErrors": [
          {
            "err": "Tô chuyển sắc giữa hai màu đối lập quá xa (như đỏ tươi sang xanh lá tươi) khiến đoạn ở giữa xuất hiện dải màu xám nâu bùn rất xấu.",
            "fix": "Chuyển sắc đẹp nhất giữa các màu tương đồng (xanh lá → xanh ngọc → xanh dương) hoặc thêm 1 màu trung gian tươi sáng (như vàng cam) vào giữa."
          },
          {
            "err": "Quên đặt góc hướng sáng thống nhất trên các khối cầu 3D khiến mỗi vật thể trông như bị chiếu đèn từ một hướng khác nhau.",
            "fix": "Quy ước chung một nguồn sáng duy nhất (thường chiếu từ góc trên-trái 135°) cho tất cả Gradient trên cùng bản thiết kế."
          }
        ],
        "summary": "Làm chủ Interactive Fill (G) cùng Uniform Fill, Linear/Radial/Conical Gradient và Pattern Fill mang lại chiều sâu, ánh sáng và chất liệu sống động cho sản phẩm đồ họa vector.",
        "quiz": [
          {
            "q": "Phím tắt chọn công cụ Interactive Fill Tool (kéo chỉnh màu chuyển sắc trực tiếp trên hình) là gì?",
            "opts": [
              "G",
              "F",
              "I",
              "T"
            ],
            "ans": 0,
            "exp": "Phím G chọn Interactive Fill Tool."
          },
          {
            "q": "Kiểu tô chuyển sắc (Fountain Fill) nào phù hợp nhất để tạo hiệu ứng quả cầu 3D có điểm sáng phản chiếu?",
            "opts": [
              "Elliptical / Radial Fountain Fill (Hướng tâm)",
              "Uniform Fill",
              "Wireframe",
              "Two-color Checkerboard"
            ],
            "ans": 0,
            "exp": "Radial/Elliptical tỏa sáng đồng tâm (có thể dời tâm sáng lệch lên góc trên-trái) tạo cảm giác khối cầu 3D."
          },
          {
            "q": "Kiểu Fountain Fill nào chuyển màu xoay tròn 360° quanh một tâm, rất thích hợp giả lập ánh kim đĩa CD hoặc mặt đồng hồ kim loại?",
            "opts": [
              "Conical Fountain Fill (Hình nón)",
              "Linear Fountain Fill",
              "Uniform Fill",
              "Solid Black"
            ],
            "ans": 0,
            "exp": "Conical Fountain Fill xoay dải màu theo góc cực tạo ánh sáng phản chiếu kim loại đặc trưng."
          },
          {
            "q": "Để tránh xuất hiện dải màu nâu xám đục ở giữa khi tô chuyển sắc Gradient, nguyên tắc phối màu nào hiệu quả nhất?",
            "opts": [
              "Chuyển sắc giữa các màu tương đồng gần nhau trên bánh xe màu hoặc chèn màu trung gian tươi sáng",
              "Luôn trộn màu bổ túc trực tiếp không có điểm giữa",
              "Dùng ít nhất 15 màu ngẫu nhiên",
              "Giảm độ phân giải xuống 72 DPI"
            ],
            "ans": 0,
            "exp": "Các màu kề nhau trên vòng tròn màu pha chuyển mượt mà không đi qua vùng xám tâm vòng tròn."
          },
          {
            "q": "Khi đang kéo trục Gradient bằng Interactive Fill Tool (G), muốn thêm một điểm màu thứ 3 ở giữa trục, ta thao tác thế nào?",
            "opts": [
              "Nhấp đúp (Double-Click) trực tiếp lên đoạn thanh trục nối hai điểm màu (hoặc kéo thả ô màu từ Palette vào trục)",
              "Nhấn Delete",
              "Nhấn Ctrl + Q",
              "Nhấn F4"
            ],
            "ans": 0,
            "exp": "Double-Click lên đường nối Gradient sẽ thêm Color Stop mới để chọn màu trung gian."
          },
          {
            "q": "Phím tắt của công cụ Mesh Fill Tool (tô chuyển màu theo lưới nhiều điểm) là gì?",
            "opts": [
              "M",
              "G",
              "Y",
              "X"
            ],
            "ans": 0,
            "exp": "Phím M chọn Mesh Fill Tool."
          },
          {
            "q": "Loại tô màu nào dùng để phủ kín bề mặt đối tượng bằng họa tiết hoa văn lặp lại liền mạch (chấm bi, kẻ sọc, họa tiết gạch)?",
            "opts": [
              "Pattern Fill (Vector / Bitmap Pattern)",
              "Uniform Fill",
              "Outline Pen",
              "Drop Shadow"
            ],
            "ans": 0,
            "exp": "Pattern Fill trải lặp họa tiết theo lưới có thể xoay, thu phóng linh hoạt."
          },
          {
            "q": "Trong trường hợp thiết kế logo cần in lụa 1–2 màu tiết kiệm chi phí hoặc cắt decal, loại tô màu nào được ưu tiên hàng đầu?",
            "opts": [
              "Uniform Fill (màu đơn sắc phẳng)",
              "Mesh Fill 50 điểm màu",
              "Bitmap Texture Fill",
              "Conical Gradient 10 màu"
            ],
            "ans": 0,
            "exp": "Cắt decal và in lụa đơn sắc yêu cầu mảng màu phẳng Uniform Fill đồng nhất."
          },
          {
            "q": "Nút đảo chiều nhanh màu chuyển sắc (Reverse Fill) trong Edit Fill có chức năng gì?",
            "opts": [
              "Hoán đổi vị trí màu đầu và màu cuối của dải chuyển sắc ngay lập tức",
              "Xóa dải màu",
              "Chuyển màu sang đen trắng",
              "Đổi sang khung dây"
            ],
            "ans": 0,
            "exp": "Reverse Fill đảo ngược thứ tự tất cả các điểm dừng màu chỉ bằng 1 click."
          },
          {
            "q": "Thông số Midpoint (Điểm giữa — mặc định 50%) trên trục chuyển sắc Gradient kiểm soát điều gì?",
            "opts": [
              "Tỉ lệ thiên lệch vùng chuyển màu về phía màu đầu hay màu cuối",
              "Độ dày đường viền",
              "Kích thước trang giấy",
              "Tốc độ lưu file"
            ],
            "ans": 0,
            "exp": "Kéo thanh trượt Midpoint lệch về một phía làm màu còn lại chiếm diện tích lớn hơn."
          }
        ]
      },
      {
        "id": 28,
        "title": "Bài 28. Outline Pen, Eyedropper và phối màu chuyên nghiệp",
        "simId": "sim-outline-pen",
        "diagramId": "cd-l28-outline-eyedropper",
        "objectives": [
          "Làm chủ toàn diện hộp thoại Outline Pen (F12): độ dày (Width), kiểu nét đứt (Style), góc nối (Corners), đầu nét (Line Caps) và đầu mũi tên (Arrowheads).",
          "Hiểu rõ hai tùy chọn \"vàng\" sống còn của CorelDRAW: Behind Fill (viền nằm sau nền) và Scale with Object (viền co giãn theo hình).",
          "Sử dụng thành thạo Color Eyedropper và Attributes Eyedropper để hút và sao chép nhanh màu sắc, đường viền và hiệu ứng."
        ],
        "coreTheory": [
          "Hộp thoại Outline Pen (phím tắt F12) điều khiển mọi chi tiết của đường viền (Stroke): độ dày tính theo pt/mm/px, kiểu đường nét đứt (Dotted/Dashed — dùng cho đường gấp hộp, đường cắt voucher), kiểu góc nối (Miter góc nhọn, Round góc bo tròn, Bevel góc vát) và đầu nét (Butt phẳng, Round tròn, Square vuông nhô ra).",
          "HAI TÙY CHỌN BẮT BUỘC PHẢI NHỚ TRONG F12: (1) Behind Fill: mặc định viền dày sẽ ăn nửa vào trong chữ làm chữ mảnh trông bị bóp nghẹt xấu xí; bật Behind Fill đẩy đường viền ra phía SAU lớp màu nền giúp chữ giữ nguyên độ thanh thoát mà viền ngoài dày đẹp cực chuẩn cho chữ tiêu đề poster & sticker! (2) Scale with Object: bật tùy chọn này giúp khi bạn phóng to logo lên 500% hay thu nhỏ xuống 20%, độ dày đường viền tự động co giãn đúng tỉ lệ theo đối tượng!",
          "Color Eyedropper (ống hút màu) cho phép hút chính xác màu từ bất kỳ đối tượng hay bức ảnh nào (kể cả ảnh chụp trên trang) để đổ ngay vào hình khác; còn Attributes Eyedropper còn mạnh hơn — sao chép đồng thời cả màu nền, độ dày viền, kích thước, hiệu ứng bóng đổ sang đối tượng mới chỉ bằng 1 click!"
        ],
        "tools": [
          {
            "name": "Outline Pen Dialog (F12)",
            "role": "Chỉnh độ dày, nét đứt, góc bo, mũi tên, Behind Fill và Scale with Object."
          },
          {
            "name": "Color Eyedropper Tool",
            "role": "Hút mẫu màu từ ảnh hoặc đối tượng khác để phối màu đồng bộ."
          },
          {
            "name": "Attributes Eyedropper Tool",
            "role": "Sao chép trọn bộ thuộc tính (Fill, Outline, Text, Effects) giữa các đối tượng."
          }
        ],
        "steps": [
          "Mở mô phỏng Điều chỉnh đường viền ngay bên dưới: kéo độ dày từ 0 đến 24px, bật lần lượt nét liền / nét đứt, góc Miter / Round / Bevel, và bật tắt Behind Fill để thấy sự khác biệt tức thì trên nét chữ.",
          "Thử co giãn hình khi TẮT vs BẬT Scale with Object để chứng kiến lỗi viền bị bít kín khi thu nhỏ.",
          "Mở CorelDRAW Lab, tạo một phiếu giảm giá (Voucher) có đường viền nét đứt màu trắng nằm bên trong nền xanh ngọc.",
          "Dùng tính năng chọn màu/hút màu đồng bộ hóa màu chữ và màu biểu tượng theo màu ảnh/nền."
        ],
        "shortcuts": [
          {
            "key": "F12",
            "action": "Mở hộp thoại Outline Pen",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Shift + F12",
            "action": "Mở nhanh hộp thoại chọn màu viền (Outline Color)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Click phải ô gạch chéo (X)",
            "action": "Xóa nhanh đường viền (No Outline)",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế tiêu đề \"SIÊU SALE\" trên poster quảng cáo: gõ chữ vàng tươi, nhấn F12 đặt viền xanh navy dày 8pt, góc nối Round Corners và tích chọn CẢ HAI ô Behind Fill + Scale with Object — chữ vừa sắc nét không bị viền ăn lẹm vừa phóng to thu nhỏ thoải mái.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Kiểm chứng Behind Fill & các kiểu nét đứt Outline",
          "task": "Trên mô phỏng Đường viền bên dưới, đặt độ dày viền 14px, so sánh chế độ viền đè lên trên nền vs Behind Fill và thử 3 kiểu góc nối Miter, Round, Bevel."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế Voucher giảm giá có đường cắt nét đứt",
          "task": "Trong CorelDRAW Lab, tạo khung phiếu ưu đãi 420×180px nền xanh navy, thêm khung phụ bên trong không nền viền nét đứt 2px màu xanh ngọc, thêm tiêu đề \"VOUCHER 30%\" và nút hành động."
        },
        "commonErrors": [
          {
            "err": "Tạo viền dày màu trắng cho chữ nhưng không bật Behind Fill làm viền ăn sâu che mất gần hết nét chữ.",
            "fix": "Nhấn F12 (Outline Pen) và tích chọn ô Behind Fill + Round Corners."
          },
          {
            "err": "Quên tích Scale with Object khiến khi thu nhỏ logo đặt lên danh thiếp, toàn bộ đường viền bị phình dày bít đen cả logo.",
            "fix": "Luôn tích chọn Scale with Object trong F12 cho mọi đối tượng có đường viền (hoặc Convert Outline to Object trước khi xuất bàn giao logo)."
          }
        ],
        "summary": "Hộp thoại Outline Pen (F12) với bộ đôi Behind Fill và Scale with Object, kết hợp Eyedropper hút màu từ ảnh thực tế, giúp đường nét sắc sảo chuẩn tỷ lệ và bảng màu ăn nhập tự nhiên.",
        "quiz": [
          {
            "q": "Phím tắt mở hộp thoại Outline Pen chỉnh toàn bộ thông số đường viền trong CorelDRAW là gì?",
            "opts": [
              "F12",
              "F11",
              "F10",
              "F9"
            ],
            "ans": 0,
            "exp": "F12 mở hộp thoại Outline Pen."
          },
          {
            "q": "Tùy chọn \"Behind Fill\" trong Outline Pen (F12) mang lại tác dụng gì đặc biệt khi viền chữ dày?",
            "opts": [
              "Đẩy đường viền ra phía sau lớp màu nền để viền không ăn lẹm bóp nhỏ nét chữ",
              "Xóa hoàn toàn màu nền của chữ",
              "Chuyển chữ thành ảnh bitmap",
              "Tạo bóng đổ mờ"
            ],
            "ans": 0,
            "exp": "Behind Fill giữ nguyên 100% độ dày mặt chữ gốc, chỉ lộ nửa viền tỏa ra bên ngoài cực đẹp."
          },
          {
            "q": "Tùy chọn \"Scale with object\" trong Outline Pen (F12) giải quyết vấn đề gì?",
            "opts": [
              "Tự động phóng to hoặc thu nhỏ độ dày đường viền đúng tỉ lệ khi thay đổi kích thước đối tượng",
              "Tự động đổi màu viền theo nền",
              "Tự động tạo nét đứt",
              "Khóa kích thước đối tượng"
            ],
            "ans": 0,
            "exp": "Nếu không bật Scale with object, đường viền 4pt vẫn giữ nguyên 4pt dù bạn thu nhỏ hình xuống 10%."
          },
          {
            "q": "Khi tạo viền dày cho chữ có nhiều góc nhọn (như chữ A, M, N, W), kiểu góc nối (Corners) nào tránh bị bắn tia nhọn gai thừa xấu xí?",
            "opts": [
              "Round Corners (Bo tròn góc nối)",
              "Miter Corners góc nhọn tối đa",
              "Tắt Behind Fill",
              "Đổi sang hệ màu RGB"
            ],
            "ans": 0,
            "exp": "Round Corners bo tròn êm ái các đỉnh viền dày, tránh hoàn toàn gai nhọn lòi ra khỏi chữ."
          },
          {
            "q": "Công cụ Color Eyedropper có chức năng chính là gì?",
            "opts": [
              "Hút mẫu màu chính xác từ một đối tượng hoặc hình ảnh trên trang để tô cho đối tượng khác",
              "Xóa nền ảnh tự động",
              "Vẽ hình tròn",
              "Cắt đôi hình"
            ],
            "ans": 0,
            "exp": "Eyedropper giúp lấy bảng màu đồng điệu trực tiếp từ ảnh sản phẩm hoặc logo gốc."
          },
          {
            "q": "Điểm mạnh hơn của Attributes Eyedropper so với Color Eyedropper là gì?",
            "opts": [
              "Sao chép được đồng loạt nhiều thuộc tính cùng lúc: Fill, Outline, hiệu ứng, kích thước hoặc định dạng chữ",
              "Chỉ hút được màu đen trắng",
              "Tự động vẽ thêm hình mới",
              "Chỉ dùng trong chế độ Wireframe"
            ],
            "ans": 0,
            "exp": "Attributes Eyedropper hoạt động giống Format Painter nâng cao cho mọi thuộc tính thiết kế."
          },
          {
            "q": "Loại đường viền nào thường dùng để biểu diễn đường gấp nếp hộp bao bì hoặc đường cắt phiếu giảm giá (Voucher)?",
            "opts": [
              "Đường nét đứt (Dashed / Dotted Line)",
              "Đường viền dày 20pt màu đen",
              "Không có đường viền",
              "Đường xoắn ốc"
            ],
            "ans": 0,
            "exp": "Nét đứt là quy ước trực quan chuẩn quốc tế cho đường cấn gấp hoặc đường xé/cắt."
          },
          {
            "q": "Đơn vị đo phổ biến nhất dùng cho độ dày đường viền (Outline Width) trong ngành in ấn đồ họa là gì?",
            "opts": [
              "Point (pt) hoặc Milimet (mm)",
              "Kilometer (km)",
              "Gigabyte (GB)",
              "Hertz (Hz)"
            ],
            "ans": 0,
            "exp": "Độ dày nét in chuẩn thường tính theo pt (0.5pt, 1pt, 2pt...) hoặc mm (0.25mm trở lên để in rõ nét)."
          },
          {
            "q": "Độ dày đường viền tối thiểu khuyến nghị cho bản in offset để nét không bị đứt gãy mất nét là khoảng bao nhiêu?",
            "opts": [
              "Tối thiểu khoảng 0.25 pt – 0.5 pt (tránh Hairline quá mảnh trên một số máy in)",
              "0.001 pt",
              "50 pt",
              "100 pt"
            ],
            "ans": 0,
            "exp": "Nét Hairline cực mảnh dễ bị mất nét khi ra phim/kẽm offset hoặc in trên giấy nhám."
          },
          {
            "q": "Trong Outline Pen (F12), mục Arrowheads dùng để làm gì?",
            "opts": [
              "Gắn nhanh đầu mũi tên hoặc ký hiệu đầu/cuối cho đoạn thẳng và đường cong hở",
              "Xoay đối tượng",
              "Tạo chữ chạy theo đường cong",
              "Tô màu chuyển sắc"
            ],
            "ans": 0,
            "exp": "Arrowheads cung cấp sẵn hàng chục kiểu mũi tên, chấm tròn, ô vuông gắn vào hai đầu đường dẫn."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 7 – Màu sắc và đường viền",
      "questions": [
        {
          "q": "Tỷ lệ phân bổ diện tích màu sắc chuẩn giúp bố cục hài hòa và có điểm nhấn là gì?",
          "opts": [
            "60% màu chủ đạo – 30% màu bổ trợ – 10% màu nhấn",
            "33% – 33% – 33%",
            "90% màu nhấn – 10% nền",
            "100% màu neon"
          ],
          "ans": 0,
          "exp": "Quy tắc 60–30–10 là nền tảng phối màu cân bằng trong thiết kế đồ họa."
        },
        {
          "q": "Khi in ấn văn bản chữ đen cỡ nhỏ 10pt, thông số màu CMYK chuẩn nhất là gì?",
          "opts": [
            "C=0, M=0, Y=0, K=100",
            "C=100, M=100, Y=100, K=100",
            "R=0, G=0, B=0",
            "C=50, M=50, Y=50, K=50"
          ],
          "ans": 0,
          "exp": "Dùng riêng kênh K=100 giúp chữ nhỏ sắc nét tuyệt đối không bị bóng ma lệch màu."
        },
        {
          "q": "Phím tắt của công cụ Interactive Fill Tool (kéo chỉnh Gradient trực quan) là gì?",
          "opts": [
            "G",
            "F12",
            "Y",
            "X"
          ],
          "ans": 0,
          "exp": "Phím G chọn Interactive Fill Tool."
        },
        {
          "q": "Hai tùy chọn quan trọng nhất trong hộp thoại Outline Pen (F12) khi làm viền chữ dày và logo co giãn là gì?",
          "opts": [
            "Behind Fill và Scale with object",
            "Wireframe và Crop",
            "Weld và Trim",
            "Flip và Skew"
          ],
          "ans": 0,
          "exp": "Behind Fill chống viền ăn lẹm vào chữ; Scale with object giữ tỉ lệ viền khi phóng to thu nhỏ."
        },
        {
          "q": "Nhận định nào đúng về màu CMYK hiển thị trên màn hình máy tính?",
          "opts": [
            "Chỉ mang tính mô phỏng gần đúng, cần kiểm tra thực tế vì màn hình phát sáng RGB khác giấy in",
            "Luôn chính xác 100% như bản in thực tế",
            "Chỉ hiển thị được màu đen trắng",
            "Không dùng được trong CorelDRAW"
          ],
          "ans": 0,
          "exp": "Màn hình RGB chỉ mô phỏng không gian màu CMYK, không thể thay thế bản in thử vật lý."
        }
      ]
    }
  },
  {
    "id": 8,
    "title": "Chương 8. Thiết kế văn bản",
    "desc": "Phân biệt Artistic Text và Paragraph Text, kỹ thuật Typography chuyên nghiệp (Font, Tracking, Kerning, Leading), Fit Text to Path và thiết kế chữ nghệ thuật.",
    "lessons": [
      {
        "id": 29,
        "title": "Bài 29. Artistic Text và Paragraph Text",
        "simId": "sim-text-on-path",
        "diagramId": "cd-l29-artistic-paragraph",
        "objectives": [
          "Phân biệt chính xác cách tạo, bản chất và ứng dụng của hai loại văn bản trong CorelDRAW: Artistic Text (văn bản nghệ thuật) và Paragraph Text (văn bản đoạn khung).",
          "Biết cách chuyển đổi qua lại giữa Artistic Text và Paragraph Text bằng phím tắt Ctrl + F8.",
          "Nắm kỹ thuật liên kết chảy chữ giữa nhiều khung (Text Flow) và bọc chữ quanh hình ảnh (Wrap Paragraph Text)."
        ],
        "coreTheory": [
          "Với cùng một công cụ Text Tool (phím tắt F8), cách bạn thao tác chuột sẽ tạo ra 2 loại văn bản hoàn toàn khác biệt: (1) Nhấp chuột đơn (Click) rồi gõ tạo Artistic Text (Văn bản nghệ thuật) — không có khung giới hạn, kéo tay nắm góc sẽ phóng to/thu nhỏ trực tiếp cỡ chữ; cực kỳ lý tưởng cho Logo, Tiêu đề lớn, Banner, Chữ chạy theo đường cong và Hiệu ứng 3D/Envelope.",
          "(2) Kéo thả tạo một khung chữ nhật nét đứt (Click & Drag) rồi gõ tạo Paragraph Text (Văn bản đoạn) — chữ tự động xuống dòng trong khung, kéo tay nắm khung chỉ mở rộng/thu hẹp cột chữ chứ KHÔNG làm méo chữ; cực kỳ lý tưởng cho nội dung dài trên Tờ rơi, Brochure nhiều cột, Sách báo và Bao bì thành phần sản phẩm.",
          "CorelDRAW cho phép chuyển đổi qua lại cực nhanh giữa hai loại bằng phím tắt Ctrl + F8 (Convert to Paragraph/Artistic Text). Lưu ý quan trọng: khi khung Paragraph Text chứa quá nhiều chữ bị tràn (Overflow), ô vuông nhỏ ở cạnh đáy khung sẽ chuyển sang màu ĐỎ có mũi tên — bạn chỉ cần kéo rộng khung hoặc click vào ô đỏ đó để dẫn chữ chảy tiếp sang khung cột thứ hai!"
        ],
        "tools": [
          {
            "name": "Text Tool (F8)",
            "role": "Click tạo Artistic Text; kéo khung tạo Paragraph Text."
          },
          {
            "name": "Convert Text Type (Ctrl + F8)",
            "role": "Chuyển đổi qua lại giữa Artistic Text và Paragraph Text."
          },
          {
            "name": "Wrap Paragraph Text",
            "role": "Cho đoạn văn bản tự động né chảy mượt quanh một hình ảnh hoặc biểu tượng."
          }
        ],
        "steps": [
          "Chọn Text Tool (F8 trong CorelDRAW hoặc phím T trong CorelDRAW Lab).",
          "Tạo một dòng tiêu đề lớn bằng Artistic Text (cỡ 36px, in đậm) và một đoạn mô tả ngắn cỡ 14px phía dưới.",
          "Thực hành phân biệt hành vi khi co giãn khung: tiêu đề Artistic phóng to trực tiếp theo tỉ lệ, còn khung Paragraph giữ nguyên cỡ chữ và tự xuống dòng.",
          "Kiểm tra quy tắc căn lề: tiêu đề và đoạn văn bên dưới thẳng mép trái bằng phím L."
        ],
        "shortcuts": [
          {
            "key": "F8",
            "action": "Chọn công cụ Text Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + F8",
            "action": "Chuyển đổi giữa Artistic Text và Paragraph Text",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + T",
            "action": "Mở hộp thoại Edit Text chỉnh sửa nhanh toàn bộ văn bản",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + T",
            "action": "Mở Docker Text Properties (Font, cỡ chữ, giãn dòng, giãn chữ)",
            "version": "CorelDRAW 2019 – 2024"
          }
        ],
        "realExample": "Thiết kế mặt sau hộp trà thảo mộc: dùng Artistic Text cho tên sản phẩm và tiêu đề \"HƯỚNG DẪN SỬ DỤNG\"; dùng Paragraph Text chia 2 cột đều nhau cho phần Thành phần, Công dụng và Thông tin nhà sản xuất.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Xây dựng khối Tiêu đề + Mô tả chuẩn phân cấp",
          "task": "Trong CorelDRAW Lab, tạo một khối nội dung giới thiệu khóa học gồm: nhãn nhỏ (12px), tiêu đề chính đậm (32px), đoạn mô tả (15px) căn thẳng mép trái và đặt gọn trên thẻ nền."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Dàn trang bố cục bài viết 2 cột kèm hình minh họa",
          "task": "Trong CorelDRAW Lab, dựng bố cục 1 trang tờ rơi giới thiệu sản phẩm gồm tiêu đề lớn phía trên, khung ảnh minh họa bên trái và khối văn bản chia mục rõ ràng bên phải."
        },
        "commonErrors": [
          {
            "err": "Gõ cả đoạn văn bản 10 dòng bằng Artistic Text rồi phải tự nhấn Enter từng dòng, khi đổi cỡ chữ toàn bộ dòng bị gãy lung tung.",
            "fix": "Luôn dùng Paragraph Text (kéo khung) cho mọi đoạn văn bản dài từ 2–3 dòng trở lên."
          },
          {
            "err": "Khung Paragraph Text bị tràn ẩn mất 2 dòng cuối (biểu tượng mũi tên đỏ đáy khung) mà không phát hiện ra trước khi in.",
            "fix": "Luôn kiểm tra cạnh đáy mọi khung Paragraph Text; nếu thấy ô màu đỏ hãy nới rộng khung hoặc giảm cỡ chữ/giãn dòng."
          }
        ],
        "summary": "Artistic Text (click đơn) dành cho tiêu đề, logo, hiệu ứng; Paragraph Text (kéo khung) dành cho đoạn văn dài, cột báo, brochure; chuyển đổi nhanh bằng Ctrl + F8 và luôn kiểm tra cảnh báo tràn khung.",
        "quiz": [
          {
            "q": "Phím tắt chọn công cụ Text Tool trong CorelDRAW là gì?",
            "opts": [
              "F8",
              "F6",
              "F7",
              "F10"
            ],
            "ans": 0,
            "exp": "F8 kích hoạt công cụ Text Tool."
          },
          {
            "q": "Cách phân biệt thao tác chuột để tạo Artistic Text và Paragraph Text bằng Text Tool (F8) là gì?",
            "opts": [
              "Click chuột đơn rồi gõ tạo Artistic Text; kéo tạo khung chữ nhật rồi gõ tạo Paragraph Text",
              "Click chuột phải tạo Artistic Text",
              "Nhấn giữ Alt tạo Paragraph Text",
              "Cả hai đều tạo giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Click đơn = Artistic Text (tự do không khung); Kéo khung = Paragraph Text (có khung tự xuống dòng)."
          },
          {
            "q": "Khi kéo giãn tay nắm góc của khung Paragraph Text, điều gì xảy ra với văn bản bên trong?",
            "opts": [
              "Cỡ chữ giữ nguyên, khung mở rộng và văn bản tự sắp xếp xuống dòng lại cho vừa khung",
              "Cỡ chữ phóng to méo theo khung",
              "Văn bản bị xóa mất",
              "Văn bản chuyển thành đường cong"
            ],
            "ans": 0,
            "exp": "Paragraph Text bảo toàn cỡ chữ và tự dàn lại dòng theo kích thước cột."
          },
          {
            "q": "Phím tắt chuyển đổi qua lại giữa Artistic Text và Paragraph Text là gì?",
            "opts": [
              "Ctrl + F8",
              "Ctrl + Q",
              "Ctrl + G",
              "Shift + F4"
            ],
            "ans": 0,
            "exp": "Ctrl + F8 chuyển đổi nhanh hai kiểu văn bản (lưu ý hiệu ứng gắn lên Artistic Text có thể mất nếu chuyển sang Paragraph)."
          },
          {
            "q": "Khi khung Paragraph Text xuất hiện ô vuông màu ĐỎ có mũi tên ở cạnh đáy khung, điều đó báo hiệu gì?",
            "opts": [
              "Văn bản đang bị tràn (Overflow) và còn chữ bị khuất bên trong khung",
              "Văn bản bị sai chính tả tiếng Việt",
              "Khung văn bản đã bị khóa",
              "Font chữ bị thiếu bản quyền"
            ],
            "ans": 0,
            "exp": "Ô đỏ báo tràn chữ — cần mở rộng khung hoặc dẫn dòng chảy sang khung kế tiếp."
          },
          {
            "q": "Loại văn bản nào phù hợp nhất khi thiết kế tiêu đề lớn cho Poster hoặc dùng lệnh Fit Text to Path uốn theo đường cong?",
            "opts": [
              "Artistic Text",
              "Paragraph Text",
              "Graph Paper",
              "Spreadsheet Text"
            ],
            "ans": 0,
            "exp": "Artistic Text hỗ trợ đầy đủ uốn theo đường cong, Envelope, Extrude và kéo cỡ trực tiếp."
          },
          {
            "q": "Tính năng Wrap Paragraph Text dùng để làm gì khi dàn trang Brochure?",
            "opts": [
              "Cho các dòng văn bản tự động né bọc xung quanh một bức ảnh hoặc hình vector đặt đè lên cột chữ",
              "Bọc khung giấy gói quà",
              "Đổi font chữ đồng loạt",
              "Tự động dịch tiếng Anh"
            ],
            "ans": 0,
            "exp": "Text Wrap giúp bố cục tạp chí và brochure chuyên nghiệp, ảnh và chữ hòa quyện không che mất chữ."
          },
          {
            "q": "Phím tắt mở Docker Text Properties quản lý toàn bộ thông số font, cỡ chữ, giãn dòng, chia cột trong CorelDRAW (2019–2024) là gì?",
            "opts": [
              "Ctrl + T",
              "Ctrl + K",
              "Ctrl + L",
              "Ctrl + M"
            ],
            "ans": 0,
            "exp": "Ctrl + T mở bảng Text Properties chi tiết."
          },
          {
            "q": "Phím tắt mở cửa sổ Edit Text (chỉnh sửa văn bản thuần không bị lag ngay cả khi chữ đang uốn cong hoặc có hiệu ứng nặng) là gì?",
            "opts": [
              "Ctrl + Shift + T",
              "Alt + F4",
              "F2",
              "F11"
            ],
            "ans": 0,
            "exp": "Ctrl + Shift + T mở trình soạn thảo văn bản thuần cực tiện khi chữ đang đặt trên đường cong hoặc bị xoay nghiêng."
          },
          {
            "q": "Khi thiết kế nội dung thành phần dài 150 chữ ở mặt sau bao bì thực phẩm, bạn NÊN chọn loại văn bản nào?",
            "opts": [
              "Paragraph Text",
              "Artistic Text gõ thành 1 dòng dài rồi thu nhỏ",
              "Vẽ từng chữ bằng Pen Tool",
              "Dùng Spiral Tool"
            ],
            "ans": 0,
            "exp": "Paragraph Text hỗ trợ căn đều hai biên (Justify), kiểm soát giãn dòng (Leading) và chia cột chuẩn xác."
          }
        ]
      },
      {
        "id": 30,
        "title": "Bài 30. Font chữ, khoảng cách và bố cục văn bản",
        "simId": "sim-logo-layout",
        "diagramId": "cd-l30-typography-spacing",
        "objectives": [
          "Phân loại được 4 nhóm font chữ cơ bản: Serif (có chân), Sans-serif (không chân), Script (viết tay) và Display (trang trí) cùng yêu cầu hỗ trợ đầy đủ dấu tiếng Việt (Unicode).",
          "Phân biệt và điều chỉnh chuẩn xác 3 thông số khoảng cách Typography: Tracking (giãn chữ cả từ/đoạn), Kerning (tinh chỉnh khe hở cặp ký tự) và Leading (giãn khoảng cách dòng).",
          "Nắm quy tắc phân cấp thị giác (Visual Hierarchy) và ghép cặp tối đa 2 font chữ trong một thiết kế."
        ],
        "coreTheory": [
          "Chọn đúng nhóm Font quyết định 50% tính cách bản thiết kế: (1) Serif (có chân như Merriweather, Playfair Display, Times): cổ điển, sang trọng, học thuật, phù hợp sách báo và thương hiệu cao cấp; (2) Sans-serif (không chân như Be Vietnam Pro, Montserrat, Inter, Roboto): hiện đại, sạch sẽ, công nghệ, dễ đọc ở kích thước nhỏ; (3) Script (viết tay): mềm mại, thủ công, thiệp cưới/ẩm thực (KHÔNG BAO GIỜ viết IN HOA toàn bộ với font Script!); (4) Display: ấn tượng mạnh, chỉ dùng cho tiêu đề ngắn.",
          "Ba thông số khoảng cách tạo nên đẳng cấp Typography — trong CorelDRAW có thể kéo trực quan bằng Shape Tool (F10) ngay trên văn bản: kéo tay nắm ngang bên phải để chỉnh Tracking (giãn đều khoảng cách giữa các ký tự), kéo tay nắm dọc bên trái để chỉnh Leading (khoảng cách giữa các dòng — chuẩn đẹp thường bằng 120%–150% cỡ chữ), và Kerning để thu hẹp khe hở quá rộng giữa các cặp chữ đặc biệt như \"AV\", \"To\", \"WA\".",
          "Nguyên tắc vàng kết hợp font: chỉ dùng tối đa 2 họ font trong một ấn phẩm (1 font tiêu đề nổi bật + 1 font nội dung dễ đọc) và tạo phân cấp rõ ràng bằng cỡ chữ (Scale) và độ đậm (Weight: Bold / Medium / Regular). Tại Việt Nam, luôn ưu tiên font hỗ trợ trọn bộ dấu tiếng Việt (Việt hóa chuẩn Unicode) để tránh lỗi chữ \"ư, ơ, ệ, ẫ\" bị nhảy sang font hệ thống khác!"
        ],
        "tools": [
          {
            "name": "Shape Tool (F10) trên Văn bản",
            "role": "Kéo trực quan giãn chữ (Tracking), giãn dòng (Leading) và di chuyển từng ký tự riêng lẻ."
          },
          {
            "name": "Text Properties Docker (Ctrl + T)",
            "role": "Nhập chính xác thông số Character Spacing, Line Spacing, Drop Cap và Columns."
          },
          {
            "name": "Corel Font Manager",
            "role": "Tìm kiếm, lọc phân loại và kiểm tra bộ ký tự tiếng Việt trước khi cài."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab, chọn công cụ Text và tạo 3 cấp độ văn bản: Tiêu đề (34px Bold), Tiêu đề phụ (18px SemiBold), Nội dung (14px Regular).",
          "Thử thay đổi kiểu chữ (Be Vietnam Pro, Serif, Monospace) và quan sát sự thay đổi cảm xúc thiết kế.",
          "Kiểm tra khoảng cách dòng thoáng dễ đọc (line-height ~1.4–1.6) và độ dài dòng vừa mắt (tránh dòng chữ kéo dài lê thê từ mép trái sang tận mép phải).",
          "Thử gõ chuỗi kiểm tra dấu tiếng Việt chuẩn: \"Tiếng Việt sáng tạo – Đồ họa chuyên nghiệp Ă Â Đ Ê Ô Ơ Ư\" để chắc chắn không bị lỗi font."
        ],
        "shortcuts": [
          {
            "key": "F10 trên văn bản",
            "action": "Kéo trực tiếp giãn chữ (nút phải) và giãn dòng (nút trái)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + > / <",
            "action": "Tăng / giảm cỡ chữ nhanh theo bậc chuẩn",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + L / E / R / J (khi đang sửa chữ)",
            "action": "Căn lề văn bản Trái / Giữa / Phải / Đều hai bên",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế bìa tập san trường học: ghép 1 font Serif thanh lịch cho tiêu đề chính \"KỶ YẾU 2026\" với 1 font Sans-serif (Be Vietnam Pro) gọn gàng cho tiêu đề phụ và thông tin thời gian, giãn chữ (Tracking) +12% ở dòng chữ in hoa phụ đề tạo vẻ sang trọng như tạp chí.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo mẫu phân cấp Typography 3 cấp chuẩn",
          "task": "Trong CorelDRAW Lab, thiết kế một khối poster văn bản tối giản gồm 3 cấp chữ rõ rệt (Tagline in hoa cỡ nhỏ, Headline cỡ lớn đậm, Body cỡ vừa) căn thẳng lề trái trên nền navy."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "So sánh 2 phong cách Typography: Cổ điển vs Công nghệ",
          "task": "Trong CorelDRAW Lab, chia đôi khung vẽ thiết kế 2 tấm thẻ thương hiệu cùng nội dung: bên trái dùng phong cách Serif cổ điển + nền kem tối giản; bên phải dùng Sans-serif đậm + màu xanh ngọc công nghệ."
        },
        "commonErrors": [
          {
            "err": "Gõ chữ IN HOA TOÀN BỘ bằng font viết tay (Script Font) làm chữ xoắn rối hoàn toàn không đọc nổi.",
            "fix": "Font Script chỉ viết Hoa chữ cái đầu (Title Case / Sentence Case); chỉ dùng chữ in hoa toàn bộ cho Sans-serif hoặc Serif có tăng nhẹ Tracking."
          },
          {
            "err": "Dùng font tiếng Anh chưa Việt hóa khiến các chữ có dấu như ă, â, ê, ô, ơ, ư bị nhảy sang font Arial thô cứng lạc tông.",
            "fix": "Luôn kiểm tra bộ chữ tiếng Việt (như Be Vietnam Pro, Montserrat, Playfair Display, Inter, Merriweather) trước khi chốt thiết kế."
          }
        ],
        "summary": "Làm chủ 4 nhóm font, kiểm soát Tracking/Kerning/Leading bằng Shape Tool (F10), giới hạn tối đa 2 font và chọn font hỗ trợ chuẩn dấu tiếng Việt là bí quyết nâng tầm mọi bản thiết kế.",
        "quiz": [
          {
            "q": "Thuật ngữ \"Leading\" (Line Spacing) trong thiết kế Typography dùng để chỉ khoảng cách nào?",
            "opts": [
              "Khoảng cách theo chiều dọc giữa các dòng văn bản",
              "Khoảng cách giữa 2 chữ cái riêng lẻ",
              "Chiều rộng trang giấy",
              "Độ dày đường viền"
            ],
            "ans": 0,
            "exp": "Leading điều chỉnh độ thoáng giữa các dòng chữ giúp mắt dễ theo dõi."
          },
          {
            "q": "Sự khác nhau giữa Tracking và Kerning là gì?",
            "opts": [
              "Tracking giãn đều khoảng cách trên cả một từ/đoạn chữ; Kerning tinh chỉnh khe hở riêng giữa một cặp ký tự cụ thể (như A–V)",
              "Tracking chỉ dùng cho số",
              "Kerning đổi màu chữ",
              "Hai khái niệm hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Tracking tác động toàn cục lên vùng chọn; Kerning xử lý khe hở cục bộ giữa 2 ký tự."
          },
          {
            "q": "Nhóm font chữ KHÔNG CHÂN (Sans-serif như Be Vietnam Pro, Inter, Montserrat) mang đặc trưng thẩm mỹ nào?",
            "opts": [
              "Hiện đại, gọn gàng, công nghệ và rất dễ đọc trên màn hình cũng như kích thước nhỏ",
              "Cổ điển giống chữ khắc đá La Mã",
              "Uốn lượn như chữ thư pháp",
              "Chỉ dùng cho thiệp cưới"
            ],
            "ans": 0,
            "exp": "Sans-serif không có nét gạch chân nên cực kỳ sắc nét và hiện đại."
          },
          {
            "q": "Lỗi Typography kinh điển nào BẮT BUỘC phải tránh khi sử dụng font viết tay (Script Font)?",
            "opts": [
              "Viết IN HOA toàn bộ các chữ cái (ALL CAPS) làm chữ rối mắt không thể đọc được",
              "Viết thường kết hợp viết hoa chữ đầu",
              "Dùng cho thiệp chúc mừng",
              "Tô màu xanh navy"
            ],
            "ans": 0,
            "exp": "Font Script được thiết kế để các chữ thường nối nét mềm mại với nhau; viết ALL CAPS sẽ làm gãy rối toàn bộ."
          },
          {
            "q": "Khi đang chọn một đối tượng văn bản bằng Shape Tool (F10) trong CorelDRAW, hai biểu tượng tay nắm góc dưới-phải và dưới-trái có tác dụng gì?",
            "opts": [
              "Kéo nút bên phải chỉnh giãn chữ (Tracking), kéo nút bên trái chỉnh giãn dòng (Leading)",
              "Xóa văn bản",
              "Xoay chữ 360 độ",
              "Chuyển thành hình tròn"
            ],
            "ans": 0,
            "exp": "Shape Tool trên Text là tính năng cực tiện của CorelDRAW để kéo chỉnh Tracking/Leading bằng mắt trực tiếp."
          },
          {
            "q": "Số lượng họ font chữ tối đa nên kết hợp trong một thiết kế thông thường (poster, danh thiếp, brochure) là bao nhiêu?",
            "opts": [
              "Tối đa 2 họ font (cùng lắm 3 trong ấn phẩm lớn) để giữ sự thống nhất chuyên nghiệp",
              "Càng nhiều càng tốt, tối thiểu 8 font",
              "Bắt buộc mỗi dòng một font khác nhau",
              "Không dùng quá 1 cỡ chữ"
            ],
            "ans": 0,
            "exp": "Giới hạn 2 họ font kết hợp độ đậm nhạt khác nhau giúp bố cục mạch lạc, tránh rối mắt."
          },
          {
            "q": "Tỷ lệ giãn dòng (Leading / Line-height) dễ đọc và thẩm mỹ nhất cho văn bản đoạn thông thường là khoảng bao nhiêu?",
            "opts": [
              "120% – 150% so với cỡ chữ (1.2 – 1.5 lần)",
              "50% cỡ chữ (dòng đè lên nhau)",
              "400% cỡ chữ",
              "10% cỡ chữ"
            ],
            "ans": 0,
            "exp": "Giãn dòng 1.2–1.5x tạo đủ không gian thở cho dấu thanh tiếng Việt không bị dính chạm vào dòng trên/dưới."
          },
          {
            "q": "Dấu hiệu nhận biết một font chữ CHƯA hỗ trợ đầy đủ tiếng Việt (lỗi font) là gì?",
            "opts": [
              "Các chữ cái có dấu như ă, â, ê, ô, ơ, ư bị nhảy sang một kiểu chữ mặc định khác lệch cỡ và lạc tông",
              "Chữ tự đổi sang màu đỏ",
              "Chữ không tô màu được",
              "Chữ không lưu được file"
            ],
            "ans": 0,
            "exp": "Trình duyệt/phần mềm tự thay thế ký tự thiếu (Fallback Font) bằng Arial/Times làm hỏng thẩm mỹ văn bản."
          },
          {
            "q": "Trong thiết kế Typography tiếng Việt, khoảng cách dòng (Leading) thường cần nới thoáng hơn tiếng Anh một chút vì lý do gì?",
            "opts": [
              "Tiếng Việt có hệ thống dấu phụ (mũ ^, ˘) kết hợp dấu thanh ở cả phía trên lẫn dấu nặng phía dưới",
              "Chữ cái tiếng Việt rộng gấp đôi",
              "Tiếng Việt không có dấu cách",
              "Bắt buộc do phần mềm quy định"
            ],
            "ans": 0,
            "exp": "Các chữ như \"ệ, ẫ, ự\" có chiều cao tổng lớn hơn chữ Latin không dấu nên cần Leading thoáng để không chạm dòng."
          },
          {
            "q": "Nhóm font chữ CÓ CHÂN (Serif như Playfair Display, Merriweather) thường phù hợp với lĩnh vực thiết kế nào?",
            "opts": [
              "Tạp chí, sách văn học, thương hiệu thời trang cao cấp, giáo dục hàn lâm và ẩm thực truyền thống",
              "Biển cảnh báo giao thông điện tử",
              "Mã nguồn lập trình",
              "Màn hình đồng hồ LED 7 đoạn"
            ],
            "ans": 0,
            "exp": "Nét chân Serif tạo cảm giác trang trọng, cổ điển, tin cậy và dẫn mắt tốt khi đọc sách in."
          }
        ]
      },
      {
        "id": 31,
        "title": "Bài 31. Fit Text to Path – Đặt chữ theo đường cong",
        "simId": "sim-text-on-path",
        "diagramId": "cd-l31-text-on-path",
        "objectives": [
          "Sử dụng thành thạo lệnh Fit Text to Path để uốn chữ bám mượt theo vòng tròn, cung tròn, đường sóng và đường cong Bézier bất kỳ.",
          "Điều chỉnh chính xác các thông số trên Property Bar: Text Orientation, Distance from Path (khoảng cách tới đường dẫn), Horizontal Offset và Mirror Text (lật chữ dưới đáy con dấu cho xuôi chiều đọc!).",
          "Biết cách tách chữ ra khỏi đường dẫn gốc bằng Ctrl + K (Break Text Apart) mà vẫn giữ nguyên dáng cong."
        ],
        "coreTheory": [
          "Fit Text to Path (Menu Text → Fit Text to Path) là một trong những tính năng mang tính biểu tượng của CorelDRAW — đặc biệt không thể thiếu khi thiết kế con dấu tròn, huy hiệu trường học, logo câu lạc bộ, nhãn chai và dải ruy-băng lượn sóng.",
          "Có hai cách thực hiện nhanh: (1) Cách chọn trước: chọn dòng Artistic Text → vào Text → Fit Text to Path rồi đưa mũi tên chỉ vào đường cong/hình tròn cần bám (vạch đỏ báo tâm giữa chuẩn xác) và nhấp chuột; (2) Cách trực tiếp: chọn Text Tool (F8), đưa con trỏ lại sát mép đường cong đến khi xuất hiện biểu tượng chữ \"A có dấu ngã cong\" rồi click gõ thẳng chữ lên đường cong đó!",
          "Kỹ thuật kinh điển làm CON DẤU TRÒN (chữ nửa trên và chữ nửa dưới đều đọc xuôi chiều từ trái sang phải): nửa trên chỉ cần đặt trực tiếp lên đỉnh tròn; nửa dưới khi kéo xuống đáy sẽ bị lộn ngược đầu — chỉ cần bấm liên tiếp CẢ HAI nút Mirror Text Horizontally và Mirror Text Vertically trên Property Bar, rồi chỉnh Distance from Path để 2 dòng chữ cách đều 2 vòng tròn chuẩn milimet! Cuối cùng nếu muốn ẩn đường dẫn dựng hình, chọn riêng đường dẫn (Ctrl+Click) rồi bỏ viền (hoặc nhấn Ctrl + K tách rời hẳn)."
        ],
        "tools": [
          {
            "name": "Text → Fit Text to Path",
            "role": "Gắn dòng chữ chạy dọc theo đường tròn, cung tròn hoặc đường cong Bézier."
          },
          {
            "name": "Distance from Path & Offset",
            "role": "Điều chỉnh khoảng cách nâng/hạ chữ so với đường dẫn và trượt dọc theo đường."
          },
          {
            "name": "Mirror Text H + V",
            "role": "Đảo ngược dòng chữ dưới đáy vòng tròn để đọc xuôi từ trái sang phải."
          }
        ],
        "steps": [
          "Mở mô phỏng Văn bản chạy theo đường cong ngay bên dưới: chọn lần lượt 3 đường dẫn (Cung tròn trên, Sóng sin, Con dấu tròn).",
          "Nhập thử tên câu lạc bộ hoặc trường học của bạn, kéo thanh trượt Cỡ chữ, Khoảng cách đường dẫn và Vị trí bắt đầu để quan sát chữ uốn lượn mượt mà theo thời gian thực.",
          "Mở CorelDRAW Lab, tạo một hình tròn làm đường dẫn, nhập dòng chữ tiêu đề rồi bật chế độ Fit Text to Path để tạo huy hiệu thực tế.",
          "Kiểm tra xem chữ ở nửa dưới con dấu đã đọc xuôi chiều từ trái sang phải chưa."
        ],
        "shortcuts": [
          {
            "key": "Text → Fit Text to Path",
            "action": "Gắn dòng Artistic Text bám vào đường cong/hình tròn",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + K",
            "action": "Tách rời dòng chữ cong ra khỏi đường dẫn gốc (Break Text Apart)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Click đường dẫn",
            "action": "Chọn riêng đường dẫn mà không cần tách khỏi chữ",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế logo huy hiệu tròn \"HỌC VIỆN CODEHUB • SÁNG TẠO CÔNG NGHỆ\": nửa vòng tròn trên đặt chữ \"HỌC VIỆN CODEHUB\", nửa vòng tròn dưới đặt chữ \"SÁNG TẠO CÔNG NGHỆ\" đã bấm cả Mirror H + Mirror V để đọc xuôi tự nhiên, ngăn cách 2 bên bằng 2 ngôi sao nhỏ.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Uốn chữ chạy trên cung tròn và đường sóng",
          "task": "Dùng mô phỏng Văn bản theo đường cong bên dưới nhập tên lớp/trường của bạn, điều chỉnh chữ nằm cân chính giữa cung tròn và không bị dính sát các chữ cái."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế huy hiệu tròn hoàn chỉnh có chữ uốn cong",
          "task": "Trong CorelDRAW Lab, dựng huy hiệu tròn gồm 2 vòng tròn đồng tâm, đặt chữ cong chạy dọc theo cung trên và đặt biểu tượng ngôi sao/chữ viết tắt vào chính giữa huy hiệu."
        },
        "commonErrors": [
          {
            "err": "Đặt chữ xuống nửa dưới vòng tròn con dấu nhưng quên bấm Mirror H + Mirror V làm người xem phải nghiêng lộn ngược đầu mới đọc được.",
            "fix": "Chọn dòng chữ nửa dưới → bấm đồng thời CẢ HAI nút Mirror Text Horizontally và Mirror Text Vertically, rồi chỉnh lại Distance from Path."
          },
          {
            "err": "Xóa đường tròn dựng hình khi chưa tách (Ctrl + K) làm xóa bay luôn cả dòng chữ đang bám trên nó!",
            "fix": "Nhấn Ctrl + K (Break Text Apart) tách chữ khỏi đường dẫn trước khi xóa đường tròn dựng hình (hoặc giữ nguyên liên kết nhưng click phải ô No Color để ẩn viền đường dẫn)."
          }
        ],
        "summary": "Fit Text to Path tạo chữ uốn mượt theo mọi đường cong; ghi nhớ cặp nút Mirror H + Mirror V cho nửa dưới con dấu tròn và lệnh Ctrl + K tách chữ khỏi đường dẫn an toàn.",
        "quiz": [
          {
            "q": "Để đặt một dòng chữ uốn lượn chạy dọc theo một đường tròn hoặc đường cong Bézier trong CorelDRAW, ta dùng lệnh nào?",
            "opts": [
              "Text → Fit Text to Path",
              "Object → Weld",
              "Bitmaps → PowerTRACE",
              "View → Wireframe"
            ],
            "ans": 0,
            "exp": "Fit Text to Path gắn chữ chạy bám chính xác theo đường dẫn vector."
          },
          {
            "q": "Khi đặt chữ vào NỬA DƯỚI của một con dấu tròn, chữ bị lộn ngược từ phải sang trái. Ta cần bấm tổ hợp nút nào trên Property Bar để chữ đọc xuôi từ trái sang phải?",
            "opts": [
              "Bấm cả hai nút Mirror Text Horizontally VÀ Mirror Text Vertically",
              "Chỉ bấm Mirror Horizontally",
              "Nhấn Delete",
              "Đổi sang Paragraph Text"
            ],
            "ans": 0,
            "exp": "Lật cả ngang lẫn dọc giúp chữ ở đáy vòng tròn quay đứng thẳng và đọc đúng chiều từ trái sang phải."
          },
          {
            "q": "Khi di chuyển công cụ Text Tool (F8) lại sát mép một đường cong, biểu tượng con trỏ biến đổi thành hình gì báo hiệu có thể gõ thẳng chữ lên đường cong?",
            "opts": [
              "Chữ A nhỏ kèm dấu sóng cong (~) bên dưới",
              "Hình cục tẩy",
              "Hình kính lúp",
              "Hình bàn tay"
            ],
            "ans": 0,
            "exp": "Biểu tượng chữ A kèm đường cong báo hiệu click vào đó sẽ gõ trực tiếp chữ theo đường dẫn."
          },
          {
            "q": "Thông số \"Distance from Path\" trên Property Bar của Fit Text to Path điều chỉnh điều gì?",
            "opts": [
              "Khoảng cách nâng lên hoặc hạ xuống của dòng chữ so với đường dẫn",
              "Độ đậm của chữ",
              "Màu sắc của đường dẫn",
              "Số lượng chữ cái"
            ],
            "ans": 0,
            "exp": "Distance from Path đẩy chữ tách khỏi đường tròn vào trong hoặc ra ngoài chuẩn từng milimet."
          },
          {
            "q": "Làm thế nào để xóa đường tròn dựng hình mà VẪN GIỮ NGUYÊN dáng uốn cong của dòng chữ?",
            "opts": [
              "Chọn cụm chữ & đường dẫn → nhấn Ctrl + K (Break Text Apart) → rồi chọn riêng đường tròn xóa đi",
              "Nhấn Delete trực tiếp khi đang chọn cả cụm",
              "Nhấn Ctrl + G",
              "Chuyển sang ảnh JPG"
            ],
            "ans": 0,
            "exp": "Ctrl + K tách liên kết nhưng bảo toàn nguyên vẹn hình dáng cong của dòng chữ."
          },
          {
            "q": "Nếu muốn giữ nguyên khả năng chỉnh sửa đường cong sau này mà vẫn làm đường tròn dựng hình biến mất không bị in ra, cách nào thông minh nhất?",
            "opts": [
              "Giữ Ctrl + Click chọn riêng đường tròn rồi nhấn chuột phải vào ô No Color (bỏ đường viền)",
              "Xóa luôn cả chữ lẫn đường tròn",
              "Tô màu đỏ cho đường tròn",
              "Phóng to đường tròn 500%"
            ],
            "ans": 0,
            "exp": "Bỏ màu viền đường dẫn giúp đường dẫn tàng hình nhưng vẫn chỉnh sửa độ cong chữ linh hoạt bất cứ lúc nào."
          },
          {
            "q": "Vạch màu đỏ hiện lên trong lúc di chuyển chữ dọc theo đường tròn bằng Fit Text to Path báo hiệu điều gì?",
            "opts": [
              "Điểm bắt dính căn chính giữa (đỉnh 12h, 6h, 3h, 9h) của đường tròn",
              "Lỗi hệ thống",
              "Vùng bị cấm đặt chữ",
              "Đường cắt giấy"
            ],
            "ans": 0,
            "exp": "Vạch đỏ là Snap indicator giúp căn chữ cân đối chính giữa đỉnh hoặc đáy vòng tròn."
          },
          {
            "q": "Loại văn bản nào hỗ trợ trực tiếp tính năng Fit Text to Path?",
            "opts": [
              "Artistic Text",
              "Chỉ ảnh Bitmap",
              "Chỉ bảng tính",
              "Chỉ hình vuông"
            ],
            "ans": 0,
            "exp": "Artistic Text là đối tượng tiêu chuẩn để gắn vào đường cong."
          },
          {
            "q": "Khi chữ chạy trên một vòng tròn bán kính quá nhỏ khiến các chữ cái bị chen chúc dính sát vào nhau, ta khắc phục bằng cách nào?",
            "opts": [
              "Tăng nhẹ khoảng cách ký tự (Tracking bằng Shape Tool) hoặc giảm cỡ chữ / tăng bán kính vòng tròn",
              "Bật Wireframe",
              "Nhấn Ctrl + Q rồi kéo từng nét",
              "Đổi sang màu sáng"
            ],
            "ans": 0,
            "exp": "Nới nhẹ Tracking và cân đối cỡ chữ với bán kính vòng tròn giúp chữ cong thoáng và dễ đọc."
          },
          {
            "q": "Trong SVG chuẩn web (như CorelDRAW Lab xuất ra), phần tử nào thể hiện chuẩn xác văn bản chạy theo đường cong?",
            "opts": [
              "<text><textPath href=\"...\">...</textPath></text>",
              "<img src=\"...\">",
              "<rect>",
              "<video>"
            ],
            "ans": 0,
            "exp": "SVG hỗ trợ phần tử <textPath> gốc giúp chữ chạy theo đường cong vector sắc nét trên mọi trình duyệt."
          }
        ]
      },
      {
        "id": 32,
        "title": "Bài 32. Thiết kế Typography và chữ nghệ thuật",
        "simId": "sim-transparency-shadow",
        "diagramId": "cd-l32-typography-art",
        "objectives": [
          "Kết hợp các kỹ thuật biến đổi chữ (Convert to Curves, Contour, Drop Shadow, Extrude, Gradient, Intersect, PowerClip) để sáng tạo chữ nghệ thuật cho poster, tiêu đề sự kiện và áo thun.",
          "Hiểu các phong cách Typography hiện đại: Chữ lồng ảnh (Photo-in-Text), Chữ cắt lát (Sliced Text), Chữ viền nhiều lớp (Sticker Outline) và Chữ khối nổi 3D (Retro/Extrude).",
          "Đảm bảo cân bằng giữa tính nghệ thuật ấn tượng và khả năng đọc rõ ràng (Legibility)."
        ],
        "coreTheory": [
          "Thiết kế Typography nghệ thuật là nghệ thuật biến chính con chữ trở thành hình ảnh trung tâm (Hero Visual) của bản thiết kế thay vì chỉ là dòng thông tin phụ. Mọi hiệu ứng chữ ấn tượng đều bắt nguồn từ sự kết hợp thông minh các công cụ bạn đã học:",
          "1) Chữ Sticker nhiều lớp viền: dùng Contour đẩy rộng 2 lớp viền trắng + xanh navy ra ngoài chữ kết hợp Drop Shadow tạo cảm giác nổi bật trên mọi nền ảnh phức tạp. 2) Chữ lồng ảnh/họa tiết (Photo-in-Text): chọn font cực dày (Extra Bold / Heavy), dùng PowerClip đưa bức ảnh phong cảnh hoặc dải sóng màu vào bên trong lòng chữ. 3) Chữ cắt lát chuyển động (Sliced Text): Convert to Curves (Ctrl+Q) → dùng Knife cắt chéo → dịch lệch nhẹ hai nửa tạo tốc độ thể thao. 4) Chữ khối nổi 3D (Extrude): tạo chiều sâu 3D phối cảnh mạnh mẽ cho tiêu đề sự kiện, lễ hội.",
          "Nguyên tắc tối thượng của chữ nghệ thuật: \"Đẹp nhưng PHẢI ĐỌC ĐƯỢC trong 2 giây!\". Nếu hiệu ứng bóng đổ, viền hoặc biến dạng làm người xem phải nheo mắt đoán chữ, hãy tiết chế bớt hiệu ứng để giữ độ tương phản cao."
        ],
        "tools": [
          {
            "name": "Contour + Behind Fill",
            "role": "Tạo viền nhiều tầng sắc nét cho chữ tiêu đề và nhãn dán."
          },
          {
            "name": "Extrude & Drop Shadow",
            "role": "Tạo chiều sâu khối nổi 3D và đổ bóng tách nền cho chữ."
          },
          {
            "name": "PowerClip Inside Text",
            "role": "Lồng ảnh chụp hoặc họa tiết vector vào bên trong thân chữ đậm."
          }
        ],
        "steps": [
          "Mở mô phỏng Hiệu ứng Transparency & Shadow bên dưới để thử điều chỉnh độ lệch bóng (Offset), độ mờ (Blur) và độ trong suốt tạo chiều sâu cho chữ/khối.",
          "Mở CorelDRAW Lab, gõ một từ khóa ấn tượng (ví dụ: \"SÁNG TẠO\" hoặc \"CODEHUB\") với font đậm cỡ 64px.",
          "Áp dụng Gradient chuyển sắc + viền sáng + Drop Shadow hoặc 3D Extrude trên bảng Effects Studio.",
          "Đặt thêm một dòng khẩu hiệu nhỏ gọn phía dưới để tạo bố cục Typography poster hoàn chỉnh."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + Q",
            "action": "Chuyển chữ sang đường cong để cách điệu nét chữ",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + K",
            "action": "Tách từng dòng/ký tự để tô màu và xoay góc riêng lẻ",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F12",
            "action": "Tinh chỉnh viền Behind Fill cho chữ nghệ thuật",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế tiêu đề áo thun sự kiện \"MÙA HÈ XANH 2026\": chữ \"MÙA HÈ\" dùng font nét cọ năng động nghiêng nhẹ, chữ \"XANH\" dùng font dày lồng họa tiết lá cây bằng PowerClip, bao ngoài bằng Contour trắng 4px giúp in cực nổi trên áo thun xanh navy.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo tiêu đề chữ nghệ thuật đổ bóng & chuyển sắc",
          "task": "Trong CorelDRAW Lab, tạo dòng chữ tiêu đề cỡ 56px tô Linear Gradient, thêm đường viền trắng nổi và hiệu ứng Drop Shadow sắc nét trên nền xanh navy."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế chữ khối nổi 3D Extrude cho Poster sự kiện",
          "task": "Trong CorelDRAW Lab, kết hợp chữ nghệ thuật có hiệu ứng Extrude tạo chiều sâu 3D, thêm đường gạch nhấn và dòng ngày tháng phía dưới tạo cụm Hero Typography hoàn chỉnh."
        },
        "commonErrors": [
          {
            "err": "Áp dụng cùng lúc 5 hiệu ứng nặng (Extrude + Shadow đen kịt + Viền sặc sỡ + Gradient cầu vồng + Cong vặn Envelope) khiến chữ rối mù không đọc ra chữ gì.",
            "fix": "Mỗi tiêu đề chỉ nên chọn 1–2 hiệu ứng chủ đạo bổ trợ nhau và giữ nền xung quanh thoáng sạch."
          },
          {
            "err": "Dùng font mảnh (Light/Thin) để lồng ảnh chụp bên trong chữ (Photo-in-Text) khiến gần như không nhìn thấy ảnh gì bên trong.",
            "fix": "Hiệu ứng lồng ảnh vào chữ bắt buộc dùng font dày bản lớn (Black / Heavy / Extra Bold) để đủ diện tích hiển thị chi tiết ảnh."
          }
        ],
        "summary": "Typography nghệ thuật kết hợp khéo léo font chữ, đường cong, Gradient, Contour, Extrude và PowerClip biến con chữ thành điểm nhấn thị giác mạnh mẽ nhưng luôn đặt tính dễ đọc lên hàng đầu.",
        "quiz": [
          {
            "q": "Khi tạo hiệu ứng lồng ảnh chụp vào bên trong lòng chữ (Photo-in-Text bằng PowerClip), nên chọn kiểu font nào?",
            "opts": [
              "Font nét rất dày, bản rộng (Heavy / Black / Extra Bold)",
              "Font nét siêu mảnh (Hairline / Thin)",
              "Font viết tay nét kim nhỏ",
              "Font cỡ 6pt"
            ],
            "ans": 0,
            "exp": "Nét chữ càng dày rộng thì diện tích hiển thị bức ảnh lồng bên trong càng rõ đẹp."
          },
          {
            "q": "Nguyên tắc ưu tiên hàng đầu khi sáng tạo chữ nghệ thuật cho poster quảng cáo là gì?",
            "opts": [
              "Đảm bảo người xem đọc hiểu rõ ràng ngay trong 1–2 giây đầu tiên (Legibility)",
              "Nhồi nhét càng nhiều hiệu ứng càng tốt",
              "Làm chữ nhỏ nhất có thể",
              "Dùng màu chữ trùng màu nền"
            ],
            "ans": 0,
            "exp": "Mọi hiệu ứng đồ họa đều phải phục vụ truyền tải thông điệp rõ ràng, dễ đọc."
          },
          {
            "q": "Để tạo lớp viền sticker trắng đều tăm tắp bao quanh cả cụm chữ nghệ thuật, công cụ nào chuẩn nhất?",
            "opts": [
              "Contour (Outside Contour)",
              "Eraser Tool",
              "Crop Tool",
              "Zoom Tool"
            ],
            "ans": 0,
            "exp": "Outside Contour đẩy đều đường biên ra ngoài theo khoảng cách chính xác tạo viền sticker hoàn hảo."
          },
          {
            "q": "Kỹ thuật tạo chữ cắt lát tốc độ (Sliced Text) thường dùng chuỗi công cụ nào?",
            "opts": [
              "Convert to Curves (Ctrl + Q) → Knife Tool cắt chéo → dịch lệch nhẹ các mảnh",
              "Chỉ đổi cỡ chữ",
              "Bật lưới tọa độ",
              "Đổi sang Paragraph Text"
            ],
            "ans": 0,
            "exp": "Chuyển sang Curves rồi cắt tách mảnh và dịch lệch tạo hiệu ứng năng động rất ấn tượng."
          },
          {
            "q": "Để tạo chiều sâu khối nổi 3D cho một tiêu đề sự kiện vector, ta dùng hiệu ứng nào?",
            "opts": [
              "Extrude",
              "Crop",
              "Eyedropper",
              "Align Left"
            ],
            "ans": 0,
            "exp": "Extrude đùn chiều sâu phối cảnh 3D trực tiếp từ bề mặt chữ vector."
          },
          {
            "q": "Khi đặt chữ tiêu đề màu sáng lên trên một bức ảnh nền có chỗ sáng chỗ tối phức tạp, cách xử lý chuyên nghiệp nhất để chữ nổi bật là gì?",
            "opts": [
              "Thêm lớp phủ nền tối bán trong suốt (Scrim/Overlay) hoặc dùng Drop Shadow / Contour mềm hợp lý",
              "Xóa bức ảnh nền đi",
              "Đổi chữ sang màu xám mờ",
              "Viết chữ nhỏ xuống 8pt"
            ],
            "ans": 0,
            "exp": "Lớp nền phủ bán trong suốt hoặc đổ bóng tinh tế tăng độ tương phản mà vẫn giữ nguyên vẻ đẹp bức ảnh."
          },
          {
            "q": "Cách phối màu bóng đổ (Drop Shadow) trông tự nhiên và hiện đại nhất cho chữ trên nền màu xanh ngọc là gì?",
            "opts": [
              "Dùng màu bóng là sắc độ đậm sâu hơn của chính màu nền (xanh navy/xanh ngọc đậm) với độ mờ vừa phải",
              "Luôn dùng màu đen tuyền 100% cứng nhắc",
              "Dùng bóng màu vàng chói",
              "Dùng bóng màu trắng đục"
            ],
            "ans": 0,
            "exp": "Bóng đổ mang sắc độ tối cùng tông màu nền tạo cảm giác tự nhiên, trong trẻo hơn bóng đen xám đục."
          },
          {
            "q": "Phím tắt tách một dòng chữ \"HERO\" thành 4 chữ H, E, R, O riêng để xoay nghiêng nhảy nhót vui nhộn nhưng vẫn giữ nguyên khả năng sửa font là gì?",
            "opts": [
              "Ctrl + K (Break Artistic Text)",
              "Ctrl + Q",
              "Ctrl + L",
              "Ctrl + G"
            ],
            "ans": 0,
            "exp": "Ctrl + K tách dòng Artistic Text thành từng ký tự riêng mà vẫn giữ nguyên dạng Text chỉnh font được."
          },
          {
            "q": "Phong cách Typography kết hợp 1 chữ cái đầu phóng cực lớn với các chữ còn lại xếp gọn hài hòa tạo khối vuông chắc chắn gọi là kỹ thuật gì?",
            "opts": [
              "Xây dựng phân cấp tương phản kích thước (Typographic Lockup / Scale Contrast)",
              "Wireframe Mode",
              "Color Proofing",
              "Auto-Backup"
            ],
            "ans": 0,
            "exp": "Lockup tạo bố cục cụm chữ như một khối logo thống nhất cực kỳ hút mắt trên áo thun và poster."
          },
          {
            "q": "Tại sao cần tiết chế không lạm dụng quá 2–3 hiệu ứng chồng lên cùng một tiêu đề?",
            "opts": [
              "Tránh làm nặng file in, tránh rối mắt và giữ phong cách thiết kế tinh tế, hiện đại",
              "Vì CorelDRAW chỉ cho dùng 1 hiệu ứng",
              "Vì màn hình không hiển thị được",
              "Vì chữ sẽ tự biến mất"
            ],
            "ans": 0,
            "exp": "Thiết kế hiện đại đề cao sự tinh gọn (Less is More) và điểm nhấn có chủ đích."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 8 – Thiết kế văn bản",
      "questions": [
        {
          "q": "Phím tắt chuyển đổi qua lại giữa Artistic Text và Paragraph Text là gì?",
          "opts": [
            "Ctrl + F8",
            "F8",
            "Ctrl + Q",
            "Ctrl + T"
          ],
          "ans": 0,
          "exp": "Ctrl + F8 chuyển đổi giữa 2 kiểu văn bản."
        },
        {
          "q": "Khoảng cách theo chiều dọc giữa các dòng văn bản được gọi là gì?",
          "opts": [
            "Leading (Line Spacing)",
            "Kerning",
            "Tracking",
            "Bleed"
          ],
          "ans": 0,
          "exp": "Leading là giãn cách dòng, chuẩn đẹp khoảng 1.2–1.5 lần cỡ chữ."
        },
        {
          "q": "Để dòng chữ đặt ở nửa dưới vòng tròn con dấu đọc xuôi từ trái sang phải, ta cần nhấn gì?",
          "opts": [
            "Cả hai nút Mirror Text Horizontally và Mirror Text Vertically",
            "Chỉ nhấn Ctrl + G",
            "Chỉ nhấn Delete",
            "Chuyển sang màu CMYK"
          ],
          "ans": 0,
          "exp": "Kết hợp Mirror H và Mirror V đưa chữ đáy vòng tròn về đúng chiều đọc tự nhiên."
        },
        {
          "q": "Biểu tượng ô vuông đỏ ở cạnh dưới khung Paragraph Text cảnh báo điều gì?",
          "opts": [
            "Văn bản bị tràn quá kích thước khung (Overflow)",
            "Văn bản đã lưu xong",
            "Font chữ bị khóa",
            "Không có lỗi gì"
          ],
          "ans": 0,
          "exp": "Cần kéo rộng khung hoặc dẫn chảy chữ sang khung tiếp theo."
        },
        {
          "q": "Khi tạo hiệu ứng lồng ảnh chụp vào bên trong chữ (Photo-in-Text), ta nên chọn loại font nào?",
          "opts": [
            "Font dày bản lớn (Extra Bold / Black)",
            "Font mảnh siêu nhỏ",
            "Font Script nét mảnh",
            "Font cỡ 8pt"
          ],
          "ans": 0,
          "exp": "Font dày rộng cho đủ diện tích để nhìn rõ hình ảnh bên trong thân chữ."
        }
      ]
    }
  },
  {
    "id": 9,
    "title": "Chương 9. Hiệu ứng đồ họa",
    "desc": "Làm chủ hệ thống hiệu ứng tương tác mạnh mẽ của CorelDRAW: Transparency, Drop Shadow, Blend, Contour, Distort, Envelope và Extrude.",
    "lessons": [
      {
        "id": 33,
        "title": "Bài 33. Transparency – Hiệu ứng trong suốt",
        "simId": "sim-transparency-shadow",
        "diagramId": "cd-l33-transparency",
        "objectives": [
          "Sử dụng thành thạo Transparency Tool với các chế độ: Uniform Transparency (trong suốt đều), Fountain Transparency (chuyển mờ dần từ đục sang trong suốt) và Pattern Transparency.",
          "Hiểu các chế độ hòa trộn màu (Merge Modes / Blend Modes): Normal, Multiply (tạo bóng/hòa tối), Screen (tạo ánh sáng), Overlay (tăng tương phản).",
          "Ứng dụng Fountain Transparency làm ảnh hòa tan êm dịu vào màu nền poster (Fade into Background) và hiệu ứng phản chiếu mặt kính."
        ],
        "coreTheory": [
          "Transparency Tool (biểu tượng hình bàn cờ caro trong Toolbox) kiểm soát độ nhìn xuyên thấu của bất kỳ đối tượng vector hay ảnh bitmap nào. Có 2 chế độ dùng thường xuyên nhất: (1) Uniform Transparency: làm mờ đều toàn bộ đối tượng theo phần trăm (0% = đặc kín, 50% = bán trong suốt, 100% = tàng hình) — cực hợp tạo hiệu ứng Glassmorphism (kính mờ), watermark bản quyền hoặc các lớp sóng chồng lên nhau.",
          "(2) Fountain Transparency (Trong suốt chuyển sắc): chuyển mượt từ ô vuông màu đen (trong suốt hoàn toàn 100%) sang ô vuông màu trắng (rõ nét 0%) dọc theo trục kéo chuột! Đây là \"phép màu\" giúp cạnh bức ảnh chụp tan biến êm dịu vào màu nền poster mà không thấy đường cắt cứng, hoặc tạo bóng phản chiếu mờ dần dưới đáy sản phẩm (Reflection Effect).",
          "Chế độ hòa trộn (Merge Modes) trên Property Bar mở rộng sức sáng tạo cực lớn: Multiply làm trắng trở nên trong suốt và nhân tối màu sắc (lý tưởng ghép họa tiết giấy/chữ ký nền trắng lên nền màu); Screen làm đen trở nên trong suốt và phát sáng (lý tưởng ghép tia sáng, pháo hoa nền đen lên poster đêm)."
        ],
        "tools": [
          {
            "name": "Transparency Tool",
            "role": "Tạo độ trong suốt đều (Uniform) hoặc mờ dần theo trục/hướng tâm (Fountain)."
          },
          {
            "name": "Merge Modes (Multiply / Screen / Overlay)",
            "role": "Hòa trộn màu sắc giữa lớp trên và lớp nền phía dưới."
          }
        ],
        "steps": [
          "Mở mô phỏng Transparency & Shadow bên dưới: kéo thanh trượt Độ trong suốt (Opacity 10%–100%) và bật chế độ mờ dần Linear Transparency để quan sát hai hình chồng lấn xuyên thấu nhau.",
          "Mở CorelDRAW Lab, tạo 3 vòng tròn xanh lá – xanh ngọc – xanh dương xếp giao nhau kiểu sơ đồ Venn, đặt Opacity = 65% cho cả 3 hình để tạo hiệu ứng pha màu hiện đại.",
          "Thử tạo một tấm thẻ Glassmorphism (nền trắng Opacity 20% + viền trắng mảnh Opacity 40%) đặt lên nền xanh navy.",
          "Ghi chú kỹ thuật in ấn: luôn kiểm tra hiệu ứng trong suốt (Flatten Transparency) khi xuất PDF/X-1a để tránh lỗi sọc trắng ở máy in cũ."
        ],
        "shortcuts": [
          {
            "key": "Kéo thanh trượt Opacity / Transparency",
            "action": "Điều chỉnh tức thì độ nhìn xuyên thấu",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Copy Transparency Properties",
            "action": "Sao chép nhanh kiểu trong suốt từ đối tượng này sang đối tượng khác",
            "version": "CorelDRAW 2019 – 2024"
          }
        ],
        "realExample": "Thiết kế banner sự kiện âm nhạc ban đêm: đặt ảnh nghệ sĩ bên phải, dùng Linear Fountain Transparency kéo nhẹ mép trái bức ảnh tan hòa mượt mà vào nền xanh navy chứa tiêu đề chữ trắng bên trái.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Vẽ biểu đồ Venn bán trong suốt và thẻ Glassmorphism",
          "task": "Trong CorelDRAW Lab, vẽ 3 hình tròn giao nhau với Opacity = 60% tạo biểu đồ Venn xuyên thấu, sau đó tạo 1 khung thẻ bán trong suốt đặt trên nền tối."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tạo hiệu ứng phản chiếu bóng gương mờ dần",
          "task": "Trong CorelDRAW Lab, tạo dòng chữ logo \"CODEHUB\", nhân bản, lật dọc (Flip V) đặt ngay bên dưới rồi giảm Opacity xuống 25% tạo bóng phản chiếu dưới mặt kính."
        },
        "commonErrors": [
          {
            "err": "Đặt hiệu ứng Transparency chồng lên màu pha Spot Color (Pantone) khi xuất in offset gây ra khung chữ nhật đổi màu bất thường.",
            "fix": "Chuyển màu pha sang CMYK trước khi hòa trộn hoặc chuyển nhóm có hiệu ứng phức tạp thành Bitmap 300 DPI CMYK (Flatten) trước khi in."
          },
          {
            "err": "Quên giảm Opacity cho chữ đóng dấu bản quyền (Watermark) làm che mất toàn bộ nội dung chính của ảnh.",
            "fix": "Watermark chuẩn chỉ nên đặt Opacity khoảng 10% – 20% vừa đủ nhận diện bản quyền mà không cản tầm nhìn."
          }
        ],
        "summary": "Transparency Tool (Uniform, Fountain và Merge Modes Multiply/Screen) tạo chiều sâu, sự hòa tan mềm mại giữa ảnh và nền, hiệu ứng kính mờ và phản chiếu chuyên nghiệp.",
        "quiz": [
          {
            "q": "Để làm cạnh của một bức ảnh chụp tan mờ dần êm ái vào màu nền poster, ta dùng chế độ nào của Transparency Tool?",
            "opts": [
              "Linear Fountain Transparency",
              "Uniform Transparency 0%",
              "Wireframe",
              "Outline Pen"
            ],
            "ans": 0,
            "exp": "Linear Fountain Transparency chuyển mượt từ rõ nét (0%) sang trong suốt hoàn toàn (100%) dọc theo mép ảnh."
          },
          {
            "q": "Trong quy ước của CorelDRAW Transparency, giá trị 0% và 100% có ý nghĩa gì?",
            "opts": [
              "0% là hoàn toàn đặc kín (rõ nét nhất); 100% là hoàn toàn trong suốt (tàng hình)",
              "0% là tàng hình",
              "100% là đặc kín",
              "Cả hai đều giống nhau"
            ],
            "ans": 0,
            "exp": "Lưu ý: trong CorelDRAW là thông số \"Transparency\" (độ trong suốt), ngược chiều với \"Opacity\" (độ mờ đục trong CSS/Web)."
          },
          {
            "q": "Chế độ hòa trộn (Merge Mode) nào làm mất nền ĐEN và giữ lại các tia sáng rực rỡ (ví dụ ảnh pháo hoa, ánh đèn nền đen)?",
            "opts": [
              "Screen (hoặc Add)",
              "Multiply",
              "Normal",
              "Difference"
            ],
            "ans": 0,
            "exp": "Screen loại bỏ hoàn toàn các điểm ảnh màu đen và cộng sáng lên lớp nền bên dưới."
          },
          {
            "q": "Chế độ hòa trộn (Merge Mode) nào làm mất nền TRẮNG và giữ lại nét mực tối (ví dụ chữ ký viết trên giấy trắng)?",
            "opts": [
              "Multiply",
              "Screen",
              "Invert",
              "Color"
            ],
            "ans": 0,
            "exp": "Multiply làm nền trắng trở nên trong suốt, chỉ giữ các nét tối hòa xuống nền giấy bên dưới."
          },
          {
            "q": "Hiệu ứng phản chiếu dưới mặt kính (Reflection) cho logo thường được tạo bằng chuỗi thao tác nào?",
            "opts": [
              "Nhân bản logo → Lật dọc (Mirror Vertically) đặt bên dưới → Áp dụng Fountain Transparency mờ dần xuống dưới",
              "Xoay ngang 90°",
              "Dùng Crop Tool cắt đôi",
              "Tô màu đen đặc"
            ],
            "ans": 0,
            "exp": "Lật dọc kết hợp trong suốt mờ dần tạo ảo giác mặt sàn kính bóng cực chuyên nghiệp."
          },
          {
            "q": "Mức độ mờ đục (Opacity) phù hợp nhất cho dấu bản quyền (Watermark) chèn lên mẫu gửi khách duyệt là khoảng bao nhiêu?",
            "opts": [
              "Khoảng 10% – 20% (tương đương Transparency 80% – 90%)",
              "100% đặc kín",
              "0% tàng hình hoàn toàn",
              "95%"
            ],
            "ans": 0,
            "exp": "Đủ mờ để khách xem trọn vẹn thiết kế nhưng vẫn bảo vệ được bản quyền hình ảnh."
          },
          {
            "q": "Trong hiệu ứng Fountain Transparency, hai ô màu đen và trắng ở hai đầu trục kéo biểu thị điều gì?",
            "opts": [
              "Ô trắng = rõ nét (0% trong suốt); Ô đen = trong suốt hoàn toàn (100% trong suốt)",
              "Đổi màu hình sang trắng đen",
              "Đổi màu viền",
              "Khóa vị trí hình"
            ],
            "ans": 0,
            "exp": "Thang xám đóng vai trò mặt nạ độ trong suốt (Alpha Mask)."
          },
          {
            "q": "Khi xuất file in ấn offset có chứa nhiều lớp hiệu ứng Transparency phức tạp, cần lưu ý bước kỹ thuật nào?",
            "opts": [
              "Xuất PDF chuẩn hỗ trợ hoặc làm phẳng (Flatten Transparency / Convert vùng nền hiệu ứng sang 300 DPI CMYK) để tránh lỗi sọc khi RIP in",
              "Giảm độ phân giải xuống 36 DPI",
              "Chuyển sang ảnh GIF",
              "Không bao giờ dùng màu trắng"
            ],
            "ans": 0,
            "exp": "Các máy RIP in cũ đôi khi xử lý sai Transparency chồng lớp nếu không xuất chuẩn PDF/X-4 hoặc làm phẳng."
          },
          {
            "q": "Phong cách thiết kế giao diện \"Glassmorphism\" (thẻ kính mờ hiện đại) sử dụng yếu tố cốt lõi nào?",
            "opts": [
              "Nền bán trong suốt (Opacity thấp) kết hợp viền mảnh sáng bán trong suốt trên nền màu rực hoặc gradient",
              "Nền đen tuyền viền đỏ dày",
              "Chữ không dấu",
              "Chỉ dùng đường thẳng"
            ],
            "ans": 0,
            "exp": "Lớp bán trong suốt kèm viền ánh sáng mảnh tạo chiều sâu như tấm kính đặt nổi trên nền."
          },
          {
            "q": "Nếu muốn tạo một dải màu mờ đều cả hai bên mép nhưng rõ ở tâm, ta chọn kiểu Fountain Transparency nào?",
            "opts": [
              "Elliptical (Radial) Fountain Transparency",
              "Uniform Transparency",
              "No Transparency",
              "Outline Transparency"
            ],
            "ans": 0,
            "exp": "Elliptical/Radial giữ rõ ở tâm (trắng) và tan trong suốt đều ra toàn bộ chu vi (đen)."
          }
        ]
      },
      {
        "id": 34,
        "title": "Bài 34. Drop Shadow – Hiệu ứng đổ bóng",
        "simId": "sim-transparency-shadow",
        "diagramId": "cd-l34-drop-shadow",
        "objectives": [
          "Sử dụng thành thạo Drop Shadow Tool tạo bóng đổ phẳng (Flat Shadow), bóng đổ phối cảnh (Perspective Shadow) và hiệu ứng phát sáng viền (Outer Glow).",
          "Điều chỉnh tinh tế 4 thông số cốt lõi: Shadow Offset (độ lệch X/Y), Shadow Feathering (độ nhòe mờ), Shadow Opacity (độ đậm bóng) và Shadow Color (màu bóng).",
          "Biết cách tách rời bóng đổ khỏi vật thể gốc (Break Drop Shadow Group Apart – Ctrl + K) và tránh các lỗi bóng đổ nặng nề nghiệp dư."
        ],
        "coreTheory": [
          "Drop Shadow Tool tạo chiều sâu không gian (Z-elevation), giúp đối tượng trông như đang nổi lên khỏi mặt giấy hoặc tách biệt rõ khỏi nền ảnh phức tạp. Kéo chuột từ tâm đối tượng ra ngoài tạo bóng đổ phẳng (Flat Shadow); kéo từ mép trên/dưới tạo bóng đổ nghiêng theo phối cảnh mặt đất (Perspective Shadow).",
          "Bốn thông số quyết định sự tinh tế của bóng đổ: (1) Feathering (Độ mềm nhòe): bóng càng xa mặt đất thì Feathering càng lớn và mềm; (2) Opacity (Độ đậm): sai lầm phổ biến nhất của người mới là để Opacity 70–100% khiến bóng đen bết bẩn — thiết kế hiện đại chỉ dùng bóng mềm với Opacity 20%–35%!; (3) Color (Màu bóng): thử đổi màu bóng đen sang màu xanh navy đậm hoặc màu tương đồng với nền để bóng trong trẻo sang trọng hơn; (4) Chế độ Outer Glow: chỉ cần đặt Offset X=0, Y=0, chọn màu bóng sáng (trắng/xanh ngọc/vàng) và đổi Merge Mode sang Screen/Normal là bạn biến Drop Shadow thành hào quang phát sáng (Glow) cực đẹp!",
          "Trong CorelDRAW 2020–2024 còn bổ sung công cụ Block Shadow (tạo bóng khối đặc 100% vector — cực kỳ tuyệt vời cho in lụa, thêu và cắt decal vì KHÔNG chứa hạt mờ bitmap như Drop Shadow thông thường!)."
        ],
        "tools": [
          {
            "name": "Drop Shadow Tool",
            "role": "Tạo bóng đổ mềm thực tế và hiệu ứng phát sáng Outer Glow."
          },
          {
            "name": "Block Shadow Tool (2018–2024)",
            "role": "Tạo bóng khối vector phẳng sắc nét dùng được cho cắt decal và in lụa."
          },
          {
            "name": "Inner Shadow (2020–2024)",
            "role": "Tạo bóng đổ lún sâu vào bên trong khung đối tượng."
          }
        ],
        "steps": [
          "Mở mô phỏng Transparency & Shadow bên dưới: kéo các thanh trượt Offset X, Offset Y, Độ mờ Blur, Opacity và thử đổi màu bóng sang xanh ngọc sáng (tạo hiệu ứng Neon Glow).",
          "Mở CorelDRAW Lab, tạo một thẻ thông tin trắng bo góc đặt trên nền sáng, áp dụng Drop Shadow nhẹ (Offset Y = 8px, Blur = 18px, Opacity = 22%) để thẻ nổi tinh tế theo phong cách UI hiện đại.",
          "Tạo một nút bấm màu xanh lá, áp dụng bóng đổ cùng tông màu xanh lá đậm để nút phát sáng tự nhiên.",
          "Ghi nhớ: nếu cần chỉnh méo bóng tự do trong CorelDRAW, nhấn Ctrl + K (Break Drop Shadow Group Apart) để tách lớp bóng ra độc lập."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + K",
            "action": "Tách rời lớp bóng đổ khỏi đối tượng gốc",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Clear Drop Shadow",
            "action": "Xóa bỏ nhanh hiệu ứng bóng đổ trên Property Bar",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế các thẻ khóa học trên banner tuyển sinh: áp dụng bóng đổ mềm màu xanh navy Opacity 18%, độ nhòe Blur 20px, lệch xuống dưới Y=10px giúp các thẻ trông như đang lơ lửng thanh thoát trên nền trang.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tinh chỉnh bóng đổ tinh tế và hiệu ứng phát sáng Glow",
          "task": "Trên mô phỏng Shadow bên dưới, tạo lần lượt (1) Bóng đổ nổi mềm hiện đại (Offset Y=10, Blur=16, Opacity=25%) và (2) Hào quang phát sáng xanh ngọc (Offset 0,0, Blur=20, màu #10B981)."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế cụm 3 thẻ nổi phân cấp độ cao (Elevation)",
          "task": "Trong CorelDRAW Lab, dựng 3 thẻ nội dung ngang hàng với độ nổi bóng đổ tăng dần (Thẻ 1 bóng thấp nhẹ, Thẻ 2 bóng trung bình, Thẻ 3 ở giữa nổi bật cao nhất có bóng rộng và mềm)."
        },
        "commonErrors": [
          {
            "err": "Để bóng đổ màu đen 80–100% cứng nhắc khiến bản thiết kế trông nặng nề, cũ kỹ và bị \"bẩn\" màu khi in.",
            "fix": "Giảm Opacity xuống 20–35%, tăng Feathering/Blur và chọn màu bóng cùng tông tối với màu nền."
          },
          {
            "err": "Dùng Drop Shadow mềm cho file cắt decal hoặc in lụa 1 màu khiến máy cắt không thể đọc được bóng bitmap mờ.",
            "fix": "Sử dụng Block Shadow (bóng khối vector phẳng) hoặc nhân bản đối tượng tô màu tối đặt lệch xuống dưới thay cho Drop Shadow mềm."
          }
        ],
        "summary": "Drop Shadow tạo chiều sâu và hiệu ứng phát sáng (Glow) mạnh mẽ; bí quyết chuyên nghiệp nằm ở bóng mềm Opacity thấp (20–35%), màu bóng hài hòa với nền và biết dùng Block Shadow cho cắt decal.",
        "quiz": [
          {
            "q": "Thông số \"Feathering\" (hoặc Blur) trong Drop Shadow điều chỉnh đặc điểm nào của bóng đổ?",
            "opts": [
              "Độ mềm nhòe, lan tỏa của mép bóng đổ",
              "Số lượng bóng đổ",
              "Góc xoay của vật thể",
              "Màu chữ"
            ],
            "ans": 0,
            "exp": "Feathering càng lớn thì rìa bóng càng mềm mịn và tạo cảm giác vật thể nổi càng cao khỏi nền."
          },
          {
            "q": "Để biến công cụ Drop Shadow thành hiệu ứng phát sáng viền (Outer Glow) quanh một ngôi sao trên nền tối, ta chỉnh thông số thế nào?",
            "opts": [
              "Đặt độ lệch Offset X=0, Y=0, chọn màu bóng sáng (vàng/xanh ngọc) và tăng Feathering",
              "Đặt màu bóng đen 100%",
              "Giảm Feathering về 0",
              "Xóa ngôi sao"
            ],
            "ans": 0,
            "exp": "Bóng đồng tâm màu sáng rực tỏa mềm tạo hiệu ứng Neon/Outer Glow cực đẹp."
          },
          {
            "q": "Điểm khác biệt quan trọng giữa Block Shadow (CorelDRAW 2018–2024) và Drop Shadow thông thường là gì?",
            "opts": [
              "Block Shadow tạo bóng khối hoàn toàn bằng vector sắc nét (cắt decal/in lụa được), còn Drop Shadow tạo bóng mờ dạng bitmap",
              "Block Shadow không đổi được màu",
              "Drop Shadow không dùng được cho chữ",
              "Hai công cụ giống nhau 100%"
            ],
            "ans": 0,
            "exp": "Block Shadow tạo khối bóng phẳng vector không có rìa mờ bitmap nên cực chuẩn cho cắt decal và in áo thun."
          },
          {
            "q": "Mức độ đậm (Opacity) của bóng đổ trông hiện đại, thanh thoát nhất cho các thẻ giao diện và poster sáng màu thường nằm trong khoảng nào?",
            "opts": [
              "Khoảng 15% – 35%",
              "90% – 100%",
              "0%",
              "Chỉ dùng màu đỏ"
            ],
            "ans": 0,
            "exp": "Bóng đổ nhẹ 15–35% đủ tạo chiều sâu tách lớp mà không làm bẩn thiết kế."
          },
          {
            "q": "Để tách lớp bóng đổ ra thành đối tượng độc lập khỏi hình gốc trong CorelDRAW, ta dùng tổ hợp phím nào?",
            "opts": [
              "Ctrl + K (Break Drop Shadow Group Apart)",
              "Ctrl + G",
              "Ctrl + Q",
              "Ctrl + L"
            ],
            "ans": 0,
            "exp": "Ctrl + K tách bóng đổ ra khỏi đối tượng chính."
          },
          {
            "q": "Khi tạo bóng đổ cho chữ trên nền màu xanh dương đậm, chọn màu bóng nào sẽ trông tự nhiên và trong trẻo hơn màu đen xám?",
            "opts": [
              "Màu xanh navy rất đậm (cùng tông nhưng tối sâu hơn nền)",
              "Màu hồng phấn",
              "Màu vàng tươi",
              "Màu trắng"
            ],
            "ans": 0,
            "exp": "Bóng đổ tự nhiên trong vật lý luôn mang sắc tố đậm của chính bề mặt mà bóng chiếu lên."
          },
          {
            "q": "Độ phân giải nét mịn của hiệu ứng Drop Shadow khi xuất in phụ thuộc vào cài đặt nào của tài liệu?",
            "opts": [
              "Rendering Resolution (nên đặt 300 DPI cho in ấn)",
              "Số trang giấy",
              "Đơn vị thước đo mm hay cm",
              "Số lượng Layer"
            ],
            "ans": 0,
            "exp": "Drop Shadow được kết xuất thành lớp bitmap nên cần Rendering Resolution 300 DPI để không bị rỗ hạt khi in."
          },
          {
            "q": "Kéo chuột từ mép cạnh đối tượng (thay vì từ tâm) bằng Drop Shadow Tool sẽ tạo loại bóng gì?",
            "opts": [
              "Bóng đổ nghiêng theo phối cảnh (Perspective Shadow)",
              "Bóng lún bên trong",
              "Xóa đối tượng",
              "Tạo viền nét đứt"
            ],
            "ans": 0,
            "exp": "Kéo từ cạnh trên/dưới tạo bóng đổ dài xuống mặt phẳng như có ánh nắng chiếu xiên."
          },
          {
            "q": "Hiệu ứng Inner Shadow (CorelDRAW 2020–2024) tạo cảm giác thị giác gì?",
            "opts": [
              "Tạo bóng đổ phía BÊN TRONG lòng hình, làm đối tượng trông như bị khoét lõm sâu xuống bề mặt",
              "Đẩy hình nổi cao lên",
              "Tạo tia sáng bắn ra ngoài",
              "Nhân đôi đối tượng"
            ],
            "ans": 0,
            "exp": "Inner Shadow tạo chiều sâu khoét lõm (Cut-out / Embossed look)."
          },
          {
            "q": "Nếu thấy bóng đổ của hai hình nằm cạnh nhau trên cùng một poster đổ về hai hướng trái ngược nhau (một cái đổ sang trái, một cái đổ sang phải), lỗi này vi phạm nguyên tắc nào?",
            "opts": [
              "Tính nhất quán nguồn sáng (Consistent Light Source)",
              "Quy tắc hệ màu CMYK",
              "Quy tắc font tiếng Việt",
              "Quy tắc lưu file"
            ],
            "ans": 0,
            "exp": "Mọi bóng đổ trên cùng một bố cục nên thống nhất một góc chiếu sáng chung (thường từ trên-trái đổ xuống dưới-phải)."
          }
        ]
      },
      {
        "id": 35,
        "title": "Bài 35. Blend và Contour",
        "simId": "sim-blend-contour",
        "diagramId": "cd-l35-blend-contour",
        "objectives": [
          "Sử dụng thành thạo Blend Tool để nội suy tự động hình dáng, kích thước và màu sắc qua N bước giữa hai đối tượng vector (kể cả chạy dọc theo đường cong Path).",
          "Sử dụng thành thạo Contour Tool với 3 chế độ (To Center, Inside Contour, Outside Contour) để tạo viền cắt sticker, chữ nhiều tầng viền và họa tiết đồng tâm.",
          "Biết cách tách (Ctrl + K) và bỏ nhóm (Ctrl + U) các bước trung gian của Blend và Contour để tinh chỉnh tự do."
        ],
        "coreTheory": [
          "Blend Tool (Hòa chuyển hình) là công cụ nội suy toán học tuyệt vời của CorelDRAW: kéo chuột từ đối tượng A (ví dụ hình vuông xanh navy) sang đối tượng B (ví dụ hình tròn xanh ngọc), CorelDRAW sẽ tự động tính toán và sinh ra N hình trung gian biến đổi mượt mà cả về HÌNH DÁNG, KÍCH THƯỚC, GÓC XOAY lẫn MÀU SẮC! Bạn còn có thể chọn Path Properties → New Path để uốn toàn bộ chuỗi Blend chạy uốn lượn theo đường cong tạo hiệu ứng dải sóng trừu tượng 3D (Ribbon/Wave Art) cực ấn tượng.",
          "Contour Tool (Đường đồng tâm) tạo ra 1 hoặc nhiều lớp đường biên song song ôm khít chính xác hình dáng đối tượng gốc theo 3 hướng: (1) Outside Contour (đẩy ra ngoài — ứng dụng SỐ 1 để tạo viền trắng cắt bế Sticker, viền chữ nổi nhiều tầng và bảng hiệu quảng cáo); (2) Inside Contour (thu vào trong — tạo đường khung viền thiệp/nhãn cách mép đều nhau chuẩn từng milimet); (3) To Center (lặp liên tiếp cho đến khi kín tâm tạo hiệu ứng ảo ảnh quang học).",
          "Mẹo vàng: khác với việc nhân bản rồi phóng to/thu nhỏ hình (vốn làm các cạnh của hình chữ nhật dài hay chữ cái bị lệch độ dày không đều!), Contour tính toán khoảng cách Offset đều tăm tắp 100% tại mọi điểm dọc chu vi. Khi cần tô màu riêng hoặc xuất dao cắt cho lớp Contour ngoài cùng, chỉ cần nhấn Ctrl + K (Break Contour Group Apart)."
        ],
        "tools": [
          {
            "name": "Blend Tool",
            "role": "Tạo chuỗi biến hình và chuyển màu tự động giữa hai đối tượng vector."
          },
          {
            "name": "Contour Tool",
            "role": "Tạo lớp biên song song đồng tâm Inside / Outside / To Center cách đều chính xác."
          },
          {
            "name": "Break Apart (Ctrl + K)",
            "role": "Tách lớp Contour hoặc chuỗi Blend thành các hình vector độc lập."
          }
        ],
        "steps": [
          "Mở mô phỏng Hiệu ứng Blend & Contour ngay bên dưới: chuyển sang thẻ Blend, kéo thanh trượt Số bước (Steps 3–24) và xoay góc để thấy hình A chuyển mượt thành hình B cả màu sắc lẫn hình dáng.",
          "Chuyển sang thẻ Contour, thử 3 hướng Outside / Inside / Center và chỉnh số tầng (1–6) cùng khoảng cách Offset (px).",
          "Mở CorelDRAW Lab, chọn 2 hình bất kỳ và áp dụng công cụ Blend trên bảng Effects Studio để sinh chuỗi đối tượng vector thật.",
          "Chọn 1 ngôi sao hoặc khung nhãn và áp dụng Outside Contour để tạo viền cắt bế Sticker chuyên nghiệp."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + K",
            "action": "Tách rời lớp Contour hoặc chuỗi Blend khỏi hình gốc",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + U",
            "action": "Rã nhóm từng đối tượng trung gian sau khi đã tách Blend/Contour",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + B (một số phiên bản / Docker)",
            "action": "Mở nhanh bảng Effects → Blend/Contour từ menu Effects",
            "version": "CorelDRAW 2019 – 2024"
          }
        ],
        "realExample": "Thiết kế tem dán Sticker hình linh vật: chọn đường bao ngoài của linh vật (Create Boundary), áp dụng Outside Contour 1 bước, Offset = 3mm, màu nền trắng, sau đó nhấn Ctrl + K tách lớp Contour ra để làm đường dao cắt bế Die-cut chuẩn từng milimet.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thực hành Blend chuyển hình và Contour đồng tâm",
          "task": "Trên mô phỏng Blend & Contour bên dưới, tạo chuỗi Blend 12 bước chuyển từ hình vuông xanh navy sang hình tròn xanh ngọc, và tạo Outside Contour 3 lớp cho biểu tượng ngôi sao."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tạo họa tiết dải sóng chuyển sắc (Blend Wave) cho bìa sách",
          "task": "Trong CorelDRAW Lab, tạo 2 đối tượng đầu cuối khác kích thước và màu sắc ở hai góc trang, dùng Effects → Blend sinh 10 bước trung gian để tạo dải chuyển động hiện đại làm nền bìa."
        },
        "commonErrors": [
          {
            "err": "Muốn tạo khung viền lùi đều vào trong 5mm cho một nhãn chữ nhật dài nhưng lại nhân bản rồi kéo thu nhỏ 90% làm lề trái-phải rộng hơn hẳn lề trên-dưới!",
            "fix": "Luôn dùng Inside Contour với Offset = 5mm để khoảng cách 4 cạnh trên, dưới, trái, phải đều nhau tuyệt đối 5mm."
          },
          {
            "err": "Tạo Blend 200 bước làm file cực nặng và chậm máy khi zoom.",
            "fix": "Chỉ đặt số bước Blend vừa đủ mượt (thường 10–30 bước cho hiệu ứng hình học, hoặc 40–60 bước cho dải màu chuyển mịn)."
          }
        ],
        "summary": "Blend tạo chuỗi biến hình và chuyển màu nghệ thuật cực nhanh; Contour tạo viền song song cách đều tuyệt đối mọi cạnh — công cụ không thể thiếu cho viền sticker, khung nhãn và chữ nhiều tầng.",
        "quiz": [
          {
            "q": "Để tạo đường viền trắng cắt bế Sticker cách đều MỌI đường cong của hình linh vật đúng 3mm, công cụ nào chính xác nhất?",
            "opts": [
              "Outside Contour (Offset = 3mm)",
              "Nhân bản rồi kéo phóng to 110%",
              "Drop Shadow",
              "Crop Tool"
            ],
            "ans": 0,
            "exp": "Outside Contour đẩy đều biên ngoài đúng 3mm tại mọi điểm bất kể hình phức tạp ra sao."
          },
          {
            "q": "Tại sao KHÔNG nên dùng cách \"Nhân bản rồi thu nhỏ theo %\" để tạo khung viền cách đều mép 10mm bên trong một tấm danh thiếp chữ nhật 90×55mm?",
            "opts": [
              "Vì thu nhỏ theo % sẽ khiến lề trái-phải bị rộng hơn hẳn lề trên-dưới thay vì đều 10mm cả 4 cạnh",
              "Vì không thể thu nhỏ hình chữ nhật",
              "Vì sẽ bị mất màu nền",
              "Vì phần mềm không cho nhân bản"
            ],
            "ans": 0,
            "exp": "Inside Contour bảo đảm 4 cạnh lùi vào đúng bằng nhau 10mm."
          },
          {
            "q": "Hiệu ứng Blend Tool thực hiện phép biến đổi gì giữa đối tượng A và đối tượng B?",
            "opts": [
              "Nội suy tạo ra N đối tượng trung gian chuyển dần cả về hình dáng, kích thước lẫn màu sắc từ A sang B",
              "Cắt hình A bằng hình B",
              "Gộp hình A và B thành 1 khối",
              "Đổi ảnh A thành ảnh B"
            ],
            "ans": 0,
            "exp": "Blend tự động tính toán mọi bước biến hình mượt mà giữa hai đối tượng vector."
          },
          {
            "q": "Chế độ \"Contour Corners\" trong Contour Tool có tùy chọn nào giúp góc viền ngoài của chữ hoặc sticker bo tròn mềm đẹp thay vì chĩa nhọn?",
            "opts": [
              "Round Corners",
              "Miter sắc nhọn",
              "Delete Corners",
              "Invert"
            ],
            "ans": 0,
            "exp": "Round Corners bo tròn các góc đẩy ra ngoài rất thẩm mỹ cho sticker và chữ nổi."
          },
          {
            "q": "Để tách lớp viền Contour ra thành một hình độc lập nhằm đổi làm đường dao cắt khuôn bế, ta nhấn phím tắt nào?",
            "opts": [
              "Ctrl + K (Break Contour Group Apart)",
              "Ctrl + G",
              "Ctrl + L",
              "F9"
            ],
            "ans": 0,
            "exp": "Ctrl + K tách đối tượng Contour khỏi đối tượng gốc."
          },
          {
            "q": "Tính năng \"New Path\" trong Blend Tool dùng để làm gì?",
            "opts": [
              "Ép toàn bộ chuỗi đối tượng Blend chạy uốn lượn dọc theo một đường cong bất kỳ",
              "Tạo file mới",
              "Xóa chuỗi Blend",
              "Đổi màu nền trang"
            ],
            "ans": 0,
            "exp": "Gắn Blend lên đường cong (Blend on a Path) tạo chuỗi hạt, dải sóng và họa tiết vòng cung cực nhanh."
          },
          {
            "q": "Ba hướng phát triển của Contour Tool là gì?",
            "opts": [
              "To Center (Vào tới tâm), Inside Contour (Vào trong), Outside Contour (Ra ngoài)",
              "Left, Right, Center",
              "Top, Bottom, Middle",
              "RGB, CMYK, LAB"
            ],
            "ans": 0,
            "exp": "Ba hướng Contour đáp ứng đủ mọi nhu cầu tạo khung trong, viền ngoài và đồng tâm."
          },
          {
            "q": "Khi tạo Blend giữa hai màu đối lập (ví dụ đỏ và xanh dương), tùy chọn \"Clockwise / Counterclockwise Blend\" giúp tạo hiệu ứng gì?",
            "opts": [
              "Dải màu trung gian chạy vòng qua bảng màu cầu vồng rực rỡ thay vì đi thẳng qua màu xám đục",
              "Xoay ngược hình ảnh",
              "Tắt màu viền",
              "Khóa bước Blend"
            ],
            "ans": 0,
            "exp": "Blend màu theo chiều bánh xe màu tạo hiệu ứng cầu vồng chuyển sắc cực tươi sáng."
          },
          {
            "q": "Nếu muốn chỉnh sửa riêng hình dạng của hình gốc sau khi đã tạo Contour hoặc Blend, bạn có phải xóa hiệu ứng làm lại không?",
            "opts": [
              "Không! Cả Blend và Contour đều là hiệu ứng động (Live Effect) — sửa hình gốc là toàn bộ chuỗi tự động cập nhật theo tức thì",
              "Bắt buộc xóa làm lại từ đầu",
              "Chỉ sửa được nếu xuất sang PNG",
              "Không thể chọn lại hình gốc"
            ],
            "ans": 0,
            "exp": "Tính năng Live Effect là ưu thế tuyệt vời của CorelDRAW giúp thử nghiệm sáng tạo cực nhanh."
          },
          {
            "q": "Khi tăng số bước (Steps) của hiệu ứng Blend từ 5 lên 25, sự thay đổi trực quan trên màn hình là gì?",
            "opts": [
              "Số hình trung gian tăng lên, sự chuyển tiếp hình dáng và màu sắc trở nên mịn màng liền lạc hơn",
              "Hình gốc bị xóa mất",
              "Khoảng cách giữa hai đầu tăng gấp 5 lần",
              "Màu sắc biến thành đen trắng"
            ],
            "ans": 0,
            "exp": "Nhiều bước trung gian tạo độ chuyển mịn hơn (cần cân bằng vừa đủ để giữ hiệu năng mượt)."
          }
        ]
      },
      {
        "id": 36,
        "title": "Bài 36. Distort, Envelope và Extrude",
        "simId": "sim-transform",
        "diagramId": "cd-l36-distort-envelope-extrude",
        "objectives": [
          "Sử dụng công cụ Distort (Push & Pull, Zipper, Twister) để biến dạng hình học cơ bản thành hoa, tem răng cưa và xoáy nghệ thuật chỉ bằng 1 lần kéo chuột.",
          "Làm chủ Envelope Tool (Ctrl + F7) để uốn nắn khối chữ và nhóm đối tượng vừa khít theo khuôn hình cờ bay, hình tròn, chai lọ hay dải ruy-băng.",
          "Sử dụng Extrude Tool tạo hiệu ứng khối nổi 3D giả lập chiều sâu, điều chỉnh điểm tụ (Vanishing Point), màu khối và góc vát cạnh (Bevel)."
        ],
        "coreTheory": [
          "Bộ 3 hiệu ứng biến hình mạnh mẽ giúp bứt phá khỏi hình học phẳng thông thường:",
          "1) Distort Tool gồm 3 chế độ: Push and Pull (đẩy phồng/hút lõm các cạnh — kéo 1 cái biến hình tròn thành bông hoa 4 cánh hoặc ngôi sao mềm!), Zipper (tạo răng cưa lượn sóng đều dọc chu vi như mép tem thư), và Twister (xoáy lốc hình như cơn bão).",
          "2) Envelope Tool (Phong bì biến dạng – Ctrl + F7): bao quanh đối tượng (đặc biệt là Artistic Text hoặc cả nhóm hình) bằng một lưới khung điều khiển có các điểm nút và tay nắm giống đường cong Bézier. Khi bạn uốn khung Envelope thành hình lá cờ tung bay, chiếc khiên hay hình cầu, toàn bộ chữ và hình bên trong tự động co uốn mềm mại khớp tuyệt đối theo khuôn đó!",
          "3) Extrude Tool (Đùn khối 3D vector): kéo sâu bề mặt đối tượng về một điểm tụ (Vanishing Point) tạo khối 3D ấn tượng (chữ nổi quảng cáo, hộp sản phẩm, mũi tên 3D) kèm 3 chế độ tô màu khối 3D (Use Object Fill, Solid Color, Shade Gradient chuyển sáng tối) và xoay 3D trực quan. (Lưu ý: đây là hiệu ứng 3D vector giả lập chiều sâu trên mặt phẳng 2D, không phải mô hình CAD 3D khối rắn)."
        ],
        "tools": [
          {
            "name": "Distort Tool",
            "role": "Biến dạng Push & Pull, Zipper (răng cưa) và Twister (xoáy)."
          },
          {
            "name": "Envelope Tool (Ctrl + F7)",
            "role": "Uốn nắn khối chữ/hình theo khung khuôn cong (cờ bay, vòng tròn, ruy-băng)."
          },
          {
            "name": "Extrude Tool",
            "role": "Đùn khối giả lập chiều sâu 3D vector với điểm tụ, màu bóng khối và vát cạnh Bevel."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab, gõ một dòng chữ in đậm (ví dụ \"CODEHUB 3D\") hoặc vẽ một ngôi sao.",
          "Trên bảng Effects Studio bên phải, bật hiệu ứng **Extrude (Giả lập 3D)**, điều chỉnh thanh trượt Chiều sâu (Depth), Góc hướng đùn và Màu khối để quan sát hiệu ứng chữ nổi 3D vector thời gian thực.",
          "Thử tiếp hiệu ứng **Envelope (Uốn vòm / Sóng)** để uốn cong khối chữ theo hình cung vòm cổ điển cho logo hoặc áo thun.",
          "Ghi chú: trong CorelDRAW thật có thể dùng Create Envelope From (ống hút hình) để nhét chữ khít ngay vào hình quả táo hay trái tim có sẵn!"
        ],
        "shortcuts": [
          {
            "key": "Ctrl + F7",
            "action": "Mở Docker Envelope",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + K",
            "action": "Tách khối Extrude 3D khỏi bề mặt gốc để tô màu từng mặt",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Clear Distortion / Envelope / Extrude",
            "action": "Khôi phục nguyên trạng hình gốc bất kỳ lúc nào",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế chữ \"RETRO\" phong cách cổ điển trên áo thun: uốn vòm nhẹ bằng Envelope, sau đó áp dụng Extrude kéo xuống góc dưới-trái với màu khối cam đậm chuyển sang đỏ đô — tạo hiệu ứng chữ nổi 3D thập niên 80 cực kỳ thu hút.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo chữ nổi 3D Extrude và uốn vòm Envelope",
          "task": "Trong CorelDRAW Lab, tạo 2 đối tượng chữ tiêu đề: dòng 1 áp dụng hiệu ứng Extrude chiều sâu 18px hướng 135°, dòng 2 áp dụng Envelope uốn vòm cung."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế huy hiệu chữ khối 3D trên dải ruy-băng",
          "task": "Trong CorelDRAW Lab, dựng bố cục huy hiệu gồm hình khiên nền xanh navy, dải băng xanh ngọc phía dưới và dòng chữ chính nổi khối 3D Extrude ở trung tâm."
        },
        "commonErrors": [
          {
            "err": "Kéo Distort quá mạnh tay làm hình vặn xoắn chằng chịt hàng nghìn nút gây đơ máy.",
            "fix": "Kéo nhẹ từng bước nhỏ và tinh chỉnh chính xác bằng ô nhập số Amplitude/Frequency trên Property Bar."
          },
          {
            "err": "Uốn Envelope làm chữ nhỏ bị bóp méo quá mức không đọc được.",
            "fix": "Chọn chế độ Mapping Mode là Putty hoặc Horizontal và uốn độ cong vừa phải để giữ trọn tính dễ đọc của chữ."
          }
        ],
        "summary": "Distort tạo nhanh hoa văn hữu cơ, Envelope (Ctrl+F7) uốn chữ/hình khớp mọi khuôn dáng, còn Extrude tạo khối nổi 3D vector đầy sức hút — hoàn thiện bộ hiệu ứng sáng tạo của CorelDRAW.",
        "quiz": [
          {
            "q": "Để uốn nắn cả một dòng chữ \"VIỆT NAM\" phồng tròn khớp vừa khít bên trong hình một quả bóng hoặc uốn lượn như lá cờ bay, công cụ nào phù hợp nhất?",
            "opts": [
              "Envelope Tool (Ctrl + F7)",
              "Crop Tool",
              "Zoom Tool",
              "2-Point Line"
            ],
            "ans": 0,
            "exp": "Envelope Tool bao lưới biến dạng giúp chữ co uốn vừa khít mọi khuôn hình cong."
          },
          {
            "q": "Công cụ nào tạo hiệu ứng đùn chiều sâu khối nổi 3D giả lập cho chữ và biểu tượng vector?",
            "opts": [
              "Extrude Tool",
              "Eraser Tool",
              "Eyedropper Tool",
              "Knife Tool"
            ],
            "ans": 0,
            "exp": "Extrude tạo khối 3D vector kéo về điểm tụ có thể tô màu đổ bóng khối."
          },
          {
            "q": "Ba chế độ biến dạng của công cụ Distort Tool trong CorelDRAW là gì?",
            "opts": [
              "Push & Pull, Zipper và Twister",
              "Weld, Trim và Intersect",
              "RGB, CMYK và HEX",
              "Round, Scalloped và Chamfered"
            ],
            "ans": 0,
            "exp": "Push & Pull (phồng/lõm), Zipper (răng cưa), Twister (xoáy lốc)."
          },
          {
            "q": "Chế độ \"Zipper Distortion\" của công cụ Distort giúp biến hình chữ nhật thành hình dạng nào cực nhanh?",
            "opts": [
              "Tem thư hoặc khung viền răng cưa đều tăm tắp",
              "Hình cầu 3D",
              "Đoạn văn bản",
              "Bóng đổ mờ"
            ],
            "ans": 0,
            "exp": "Zipper thêm các bước răng cưa nhọn hoặc sóng lượn dọc theo toàn bộ cạnh hình."
          },
          {
            "q": "Trong công cụ Extrude, ký hiệu dấu X nối dài bằng nét đứt đại diện cho yếu tố nào của hình học 3D?",
            "opts": [
              "Điểm tụ phối cảnh (Vanishing Point) quyết định hướng và độ sâu khối đùn",
              "Nút xóa đối tượng",
              "Tâm trang giấy",
              "Điểm cắt giấy"
            ],
            "ans": 0,
            "exp": "Di chuyển điểm tụ X thay đổi trực tiếp góc nhìn phối cảnh và độ sâu của khối 3D."
          },
          {
            "q": "Tính năng \"Create Envelope From\" (biểu tượng ống hút/mũi tên trong Docker Envelope) cho phép làm gì?",
            "opts": [
              "Ép đối tượng chữ/hình tự động biến dạng khớp khít hình dáng của một khung hình vector có sẵn (như trái tim, chai nước)",
              "Hút màu nền",
              "Xóa phông ảnh",
              "Lưu file sang PDF"
            ],
            "ans": 0,
            "exp": "Create Envelope From biến chữ thành bất kỳ hình dạng vector nào chỉ trong 1 cú click."
          },
          {
            "q": "Phím tắt mở Docker Envelope trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + F7",
              "Ctrl + F8",
              "F12",
              "F10"
            ],
            "ans": 0,
            "exp": "Ctrl + F7 mở bảng điều khiển Envelope."
          },
          {
            "q": "Để tô màu khác nhau cho từng mặt bên của một khối chữ nổi 3D vừa tạo bằng Extrude, ta cần thao tác gì trước?",
            "opts": [
              "Nhấn Ctrl + K (Break Extrude Group Apart) rồi Ctrl + U (Ungroup) nhóm khối đùn",
              "Nhấn Ctrl + S",
              "Nhấn F4",
              "Chuyển sang ảnh JPG"
            ],
            "ans": 0,
            "exp": "Ctrl + K tách phần khối 3D khỏi mặt chữ gốc, sau đó Ungroup để chỉnh màu từng mảng mặt bên."
          },
          {
            "q": "Nhận định nào sau đây ĐÚNG về công cụ Extrude trong CorelDRAW?",
            "opts": [
              "Là hiệu ứng 3D vector giả lập chiều sâu trên bản vẽ 2D phục vụ thiết kế đồ họa, không phải mô hình CAD kỹ thuật 3D thực thụ",
              "Xuất trực tiếp file chế tạo máy bay 3D",
              "Chỉ áp dụng được cho ảnh chụp JPG",
              "Không thể đổi màu phần khối đùn"
            ],
            "ans": 0,
            "exp": "Extrude tạo hiệu ứng đồ họa chiều sâu 2.5D/3D đẹp mắt cho logo, poster, typography."
          },
          {
            "q": "Tính năng Bevel trong Extrude Tool bổ sung chi tiết gì cho bề mặt chữ nổi 3D?",
            "opts": [
              "Cạnh vát nghiêng bắt sáng (vát mép nổi khối như chữ kim loại/đá khắc)",
              "Làm mờ toàn bộ chữ",
              "Thêm đường nét đứt",
              "Chuyển chữ sang viết thường"
            ],
            "ans": 0,
            "exp": "Bevel tạo viền vát cạnh 3D khiến bề mặt chữ có chiều sâu và phản chiếu ánh sáng cực sang trọng."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 9 – Hiệu ứng đồ họa",
      "questions": [
        {
          "q": "Chế độ nào của Transparency Tool giúp cạnh bức ảnh tan mờ dần êm dịu vào nền poster?",
          "opts": [
            "Linear Fountain Transparency",
            "Uniform Transparency 0%",
            "Outline Pen",
            "Weld"
          ],
          "ans": 0,
          "exp": "Fountain Transparency tạo vùng chuyển mờ mượt mà."
        },
        {
          "q": "Công cụ nào tạo bóng đổ 100% vector phẳng sắc nét dùng tốt cho cắt decal và in lụa?",
          "opts": [
            "Block Shadow",
            "Gaussian Blur",
            "Drop Shadow mờ bitmap",
            "Crop Tool"
          ],
          "ans": 0,
          "exp": "Block Shadow tạo khối bóng vector sạch không chứa pixel mờ."
        },
        {
          "q": "Để tạo đường viền trắng cắt bế Sticker cách đều 3mm quanh mọi đường cong của hình minh họa, ta dùng công cụ nào?",
          "opts": [
            "Outside Contour",
            "Scale 110%",
            "Distort Twister",
            "Eraser"
          ],
          "ans": 0,
          "exp": "Outside Contour đẩy biên song song cách đều 100% tại mọi điểm."
        },
        {
          "q": "Công cụ nào tạo chuỗi N hình trung gian chuyển dần cả hình dáng lẫn màu sắc từ đối tượng A sang đối tượng B?",
          "opts": [
            "Blend Tool",
            "Trim",
            "Mirror",
            "Pick Tool"
          ],
          "ans": 0,
          "exp": "Blend nội suy tự động hình dáng, kích thước và màu sắc."
        },
        {
          "q": "Để uốn khối chữ khớp vừa vặn theo dáng lá cờ tung bay hoặc hình quả bóng, ta dùng công cụ nào?",
          "opts": [
            "Envelope Tool (Ctrl + F7)",
            "2-Point Line",
            "Zoom Tool",
            "Eyedropper"
          ],
          "ans": 0,
          "exp": "Envelope biến dạng toàn bộ đối tượng theo khung khuôn cong."
        }
      ]
    }
  },
  {
    "id": 10,
    "title": "Chương 10. Xử lý hình ảnh Bitmap",
    "desc": "Làm việc chuyên nghiệp với ảnh bitmap trong CorelDRAW: Import & quản lý ảnh, cắt ảnh & chỉnh màu tương phản, PowerTRACE chuyển bitmap thành vector và PowerClip lồng ảnh vào khung vector.",
    "lessons": [
      {
        "id": 37,
        "title": "Bài 37. Nhập và quản lý hình ảnh bitmap",
        "simId": "sim-powerclip",
        "diagramId": "cd-l37-import-bitmap",
        "objectives": [
          "Sử dụng thành thạo lệnh Import (Ctrl + I) để đưa ảnh PNG, JPG, TIFF, PSD vào bản thiết kế CorelDRAW đúng kích thước và độ phân giải.",
          "Hiểu sự khác nhau giữa Nhúng ảnh (Embed) và Liên kết ảnh ngoài (Link Externally), cũng như cách kiểm tra DPI thực tế của ảnh trên Thanh trạng thái.",
          "Biết cách chuyển đổi đối tượng vector sang bitmap (Convert to Bitmap) và nén/cắt giảm dung lượng ảnh thừa (Resample)."
        ],
        "coreTheory": [
          "Trong thiết kế thực tế (poster, brochure, bao bì), chúng ta luôn kết hợp hình ảnh chụp sản phẩm (Bitmap) với chữ và đồ họa trang trí (Vector). Phím tắt nhập ảnh chuẩn trong CorelDRAW là Ctrl + I (Import): sau khi chọn ảnh, bạn có thể Click thả để đặt ảnh đúng kích thước gốc, hoặc Kéo chuột tạo khung để đặt ngay kích thước mong muốn, hoặc nhấn Spacebar để đặt đúng vị trí gốc.",
          "Kiểm tra độ phân giải in ấn (Effective DPI) trên Status Bar: khi nhấp chọn một bức ảnh bitmap trên trang, thanh Status Bar dưới đáy sẽ báo ngay ví dụ \"RGB Bitmap (300 × 300 dpi)\". CẢNH BÁO QUAN TRỌNG: nếu bạn kéo phóng to bức ảnh đó lên gấp đôi, DPI thực tế sẽ lập tức tụt giảm một nửa xuống 150 dpi! Vì vậy KHÔNG BAO GIỜ phóng to ảnh nhỏ quá mức cho ấn phẩm in.",
          "Quản lý ảnh sạch sẽ trước khi xuất: nếu nhúng một bức ảnh chụp máy ảnh nặng 20MB rồi thu nhỏ thành ô 3cm trên danh thiếp, file thiết kế sẽ rất nặng. Lệnh Bitmaps → Resample (đặt lại đúng 300 DPI ở kích thước thật) giúp file gọn nhẹ mượt mà mà chất lượng in vẫn đạt chuẩn 100%."
        ],
        "tools": [
          {
            "name": "Import (Ctrl + I)",
            "role": "Nhập ảnh PNG, JPG, TIFF, SVG, PDF vào bản thiết kế hiện tại."
          },
          {
            "name": "Bitmaps → Resample",
            "role": "Điều chỉnh lại kích thước vật lý và mật độ DPI chuẩn 300 DPI cho ảnh."
          },
          {
            "name": "Bitmaps → Convert to Bitmap",
            "role": "Kết xuất nhóm đối tượng vector/hiệu ứng phức tạp thành ảnh bitmap CMYK 300 DPI."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab và dùng nút Nhập ảnh/SVG (Import) để tải thử một bức ảnh hoặc tệp SVG từ máy tính vào khung thiết kế.",
          "Co giãn bức ảnh bằng tay nắm góc (luôn giữ đúng tỉ lệ, tuyệt đối không kéo bóp méo chiều ngang hoặc dọc!).",
          "Đặt bức ảnh vào một Layer riêng bên dưới Layer Văn bản và kiểm tra độ rõ của chữ đặt phía trên.",
          "Thực hành phân biệt ảnh PNG nền trong suốt (tách nền sản phẩm sạch) với ảnh JPG nền vuông trắng."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + I",
            "action": "Nhập (Import) hình ảnh hoặc tệp vào tài liệu hiện tại",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Spacebar (lúc đặt ảnh Import)",
            "action": "Đặt ảnh ngay tại vị trí trung tâm/mặc định đúng kích thước gốc",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Enter (lúc đặt ảnh Import)",
            "action": "Đặt ảnh vào chính giữa trang giấy",
            "version": "CorelDRAW 2019 – 2024"
          }
        ],
        "realExample": "Dàn trang menu nhà hàng 12 món ăn: nhập 12 ảnh món ăn bằng Ctrl + I, kiểm tra trên Status Bar đảm bảo mọi ảnh đều ≥ 300 DPI ở kích thước in thực tế, rồi chuyển tất cả ảnh sang hệ màu CMYK trước khi xuất file gửi xưởng in.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Nhập ảnh và bố trí khung sản phẩm chuẩn tỉ lệ",
          "task": "Trong CorelDRAW Lab, nhập một ảnh (hoặc dùng mẫu sản phẩm có sẵn), đặt vào bố cục poster có tiêu đề và mô tả mà không làm méo tỉ lệ ảnh."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Kiểm tra và chuẩn hóa thông số ảnh cho bản in A4",
          "task": "Trong CorelDRAW Lab, tạo trang giới thiệu sản phẩm gồm 3 khung ảnh tỉ lệ chuẩn 4:3 bằng nhau, căn hàng thẳng tắp bằng Align & Distribute và gắn nhãn ghi chú độ phân giải khuyến nghị 300 DPI CMYK."
        },
        "commonErrors": [
          {
            "err": "Copy – Paste ảnh trực tiếp từ trình duyệt web vào CorelDRAW làm mất kênh trong suốt (nền PNG biến thành nền đen kịt) hoặc vỡ ảnh.",
            "fix": "Luôn lưu ảnh về máy rồi dùng lệnh File → Import (Ctrl + I) để bảo toàn 100% độ phân giải gốc và kênh nền trong suốt PNG."
          },
          {
            "err": "Kéo tay nắm cạnh giữa bóp dẹt ảnh chân dung người hoặc chai sản phẩm trông biến dạng kỳ dị.",
            "fix": "Chỉ kéo từ 4 tay nắm góc để giữ nguyên tỉ lệ ảnh; nếu muốn ảnh vừa khung hình chữ nhật khác tỉ lệ, hãy dùng PowerClip hoặc Crop."
          }
        ],
        "summary": "Dùng Ctrl + I (Import) thay vì Copy–Paste, luôn kiểm tra Effective DPI ≥ 300 DPI trên Status Bar cho in ấn, giữ đúng tỉ lệ ảnh và dùng Resample tối ưu dung lượng file.",
        "quiz": [
          {
            "q": "Phím tắt chuẩn để nhập (Import) một tệp hình ảnh PNG/JPG vào tài liệu CorelDRAW là gì?",
            "opts": [
              "Ctrl + I",
              "Ctrl + E",
              "Ctrl + O",
              "Ctrl + P"
            ],
            "ans": 0,
            "exp": "Ctrl + I là Import (nhập vào trang đang mở); Ctrl + O là mở thành tài liệu riêng; Ctrl + E là Export."
          },
          {
            "q": "Điều gì xảy ra với độ phân giải thực tế (Effective DPI) của một bức ảnh bitmap 300 DPI khi bạn kéo phóng to kích thước nó lên gấp 2 lần?",
            "opts": [
              "Độ phân giải thực tế giảm đi một nửa còn 150 DPI",
              "Độ phân giải tăng lên 600 DPI",
              "Độ phân giải giữ nguyên 300 DPI",
              "Ảnh tự chuyển sang vector"
            ],
            "ans": 0,
            "exp": "Số pixel ảnh là cố định; dàn trải cùng số pixel ra diện tích lớn hơn sẽ làm mật độ DPI giảm tỉ lệ nghịch."
          },
          {
            "q": "Tại sao KHÔNG nên Copy–Paste trực tiếp ảnh PNG nền trong suốt từ trình duyệt web vào CorelDRAW?",
            "opts": [
              "Rất dễ bị mất kênh trong suốt (biến thành nền đen) và giảm chất lượng ảnh",
              "Vì trình duyệt bị đóng",
              "Vì CorelDRAW không hỗ trợ ảnh PNG",
              "Vì sẽ xóa các trang khác"
            ],
            "ans": 0,
            "exp": "Lưu tệp về máy rồi Import (Ctrl + I) giữ nguyên vẹn kênh Alpha trong suốt và chất lượng gốc."
          },
          {
            "q": "Khi nhấp chọn một bức ảnh bitmap trên trang vẽ, ta xem nhanh hệ màu và mật độ DPI thực tế của ảnh ở đâu?",
            "opts": [
              "Thanh trạng thái (Status Bar) ở cạnh dưới cùng cửa sổ",
              "Bảng màu bên phải",
              "Thanh thước đo",
              "Menu Help"
            ],
            "ans": 0,
            "exp": "Status Bar hiển thị rõ: hệ màu (RGB/CMYK), kích thước và Effective DPI (ví dụ 300 × 300 dpi)."
          },
          {
            "q": "Lệnh Bitmaps → Resample có tác dụng gì hữu ích?",
            "opts": [
              "Điều chỉnh lại kích thước và mật độ điểm ảnh (ví dụ hạ ảnh quá lớn về chuẩn 300 DPI) giúp giảm dung lượng file thiết kế",
              "Biến ảnh thành chữ",
              "Cắt ảnh thành hình tròn",
              "Thêm bóng đổ"
            ],
            "ans": 0,
            "exp": "Resample tối ưu số điểm ảnh đúng bằng nhu cầu in ấn, giúp file nhẹ và xử lý mượt."
          },
          {
            "q": "Sự khác biệt giữa \"Embed\" (Nhúng ảnh) và \"Link\" (Liên kết ảnh ngoài) khi nhập ảnh vào bản thiết kế là gì?",
            "opts": [
              "Embed lưu trọn ảnh vào trong file (gửi máy khác không bị mất ảnh nhưng file nặng hơn); Link chỉ trỏ đường dẫn file ngoài (file nhẹ nhưng gửi đi phải kèm thư mục ảnh)",
              "Link tự động xóa ảnh gốc",
              "Embed làm ảnh đen trắng",
              "Không có gì khác nhau"
            ],
            "ans": 0,
            "exp": "Mặc định CorelDRAW nhúng ảnh (Embed) để an toàn khi chuyển file sang máy in khác."
          },
          {
            "q": "Trong trường hợp muốn đặt một bức ảnh chụp tỉ lệ 16:9 vào một khung vuông 1:1 mà KHÔNG làm méo người trong ảnh, ta làm thế nào?",
            "opts": [
              "Dùng Crop Tool hoặc PowerClip lồng ảnh vào khung vuông (giữ nguyên tỉ lệ ảnh gốc)",
              "Kéo bóp cạnh trái-phải vào cho thành hình vuông",
              "Dùng Eraser xóa bớt hai bên",
              "Chuyển ảnh sang 72 DPI"
            ],
            "ans": 0,
            "exp": "Tuyệt đối không kéo bóp méo ảnh chụp; dùng PowerClip hoặc Crop để cắt khung giữ nguyên tỉ lệ tự nhiên."
          },
          {
            "q": "Khi nhập ảnh có màu nền trắng bằng định dạng nào thì KHÔNG lưu được nền trong suốt?",
            "opts": [
              "JPG / JPEG",
              "PNG",
              "PSD",
              "TIFF có Alpha"
            ],
            "ans": 0,
            "exp": "Định dạng JPG không hỗ trợ kênh trong suốt Alpha nên luôn có nền đặc."
          },
          {
            "q": "Khi đang ở trạng thái con trỏ góc vuông sau khi nhấn Ctrl + I chọn ảnh, nhấn phím Enter sẽ đặt ảnh ở đâu?",
            "opts": [
              "Đặt ngay tại chính giữa trang giấy đúng kích thước gốc",
              "Hủy bỏ nhập ảnh",
              "Xóa trang giấy",
              "Xuất file PDF"
            ],
            "ans": 0,
            "exp": "Enter đặt gọn bức ảnh vào trung tâm trang vẽ."
          },
          {
            "q": "Lệnh Bitmaps → Convert to Bitmap thường được dùng trước khi in trong tình huống nào?",
            "opts": [
              "Khi cần làm phẳng một nhóm nền chứa quá nhiều hiệu ứng bóng đổ/trong suốt phức tạp về 1 lớp ảnh CMYK 300 DPI an toàn",
              "Khi muốn sửa lỗi chính tả văn bản",
              "Khi muốn cắt chữ CNC",
              "Khi muốn đổi hình vuông thành hình tròn"
            ],
            "ans": 0,
            "exp": "Convert to Bitmap phần nền hiệu ứng phức tạp giúp tránh lỗi RIP khi in (nhưng luôn giữ chữ và logo ở dạng vector phía trên!)."
          }
        ]
      },
      {
        "id": 38,
        "title": "Bài 38. Cắt ảnh, điều chỉnh màu sắc và độ tương phản",
        "simId": "sim-powerclip",
        "diagramId": "cd-l38-bitmap-adjust",
        "objectives": [
          "Cắt ảnh nhanh gọn không phá hủy ảnh gốc bằng Shape Tool (F10) và cắt cố định bằng Crop Tool.",
          "Sử dụng bộ công cụ chỉnh màu tích hợp ngay trong CorelDRAW: Tone Curve, Brightness/Contrast/Intensity, Hue/Saturation/Lightness và Image Adjustment Lab.",
          "Biết áp dụng các bộ lọc Bitmap hữu ích như Gaussian Blur (làm mờ hậu cảnh làm nổi chữ), Sharpen và Grayscale."
        ],
        "coreTheory": [
          "Bạn không nhất thiết lúc nào cũng phải chuyển qua phần mềm chỉnh sửa ảnh rời cho các thao tác cắt và chỉnh sáng cơ bản! CorelDRAW có một thủ thuật cắt ảnh siêu nhanh bằng Shape Tool (F10): chọn ảnh bitmap → bấm F10 → kéo 4 điểm nút góc của bức ảnh vào trong (thậm chí nhấp đúp thêm điểm nút cắt thành đa giác hoặc đường cong!), phần ngoài sẽ bị ẩn gọn mà KHÔNG phá hủy ảnh gốc (bất cứ lúc nào cũng kéo mở lại được!).",
          "Trong menu Effects → Adjust (CorelDRAW 2019–2024; các bản cũ hơn nằm ở Bitmaps → Adjust), CorelDRAW cung cấp bộ tinh chỉnh màu ảnh mạnh mẽ: Image Adjustment Lab (chỉnh nhanh Nhiệt độ màu Temperature, Độ sáng Brightness, Tương phản Contrast, Bóng tối Shadows/Highlights trên 1 bảng trực quan có so sánh Trước/Sau), Tone Curve (biểu đồ đường cong ánh sáng chuyên sâu), và Hue/Saturation/Lightness (tăng độ tươi màu cho ảnh sản phẩm hoặc kéo Saturation về -100 làm ảnh đen trắng sang trọng).",
          "Bộ lọc Gaussian Blur (Effects → Blur → Gaussian Blur) là bí kíp cực hay khi thiết kế Poster/Banner: làm mờ nhẹ hậu cảnh (Radius 4–8px) giúp dòng tiêu đề vector sắc nét đặt phía trước nổi bật hẳn lên đầy chiều sâu nghệ thuật."
        ],
        "tools": [
          {
            "name": "Shape Tool (F10) trên Bitmap",
            "role": "Cắt khung ảnh không phá hủy theo hình chữ nhật hoặc đa giác tự do."
          },
          {
            "name": "Image Adjustment Lab",
            "role": "Bảng chỉnh sáng, tương phản, cân bằng trắng và độ tươi màu ảnh có xem trước Before/After."
          },
          {
            "name": "Gaussian Blur & Sharpen",
            "role": "Làm mờ phông nền làm nổi chữ hoặc tăng độ sắc nét chi tiết ảnh."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab, chọn một đối tượng hoặc hình ảnh và thử thanh trượt Làm mờ (Blur) trong bảng Effects Studio.",
          "So sánh độ dễ đọc của dòng chữ trắng đặt trên nền rõ chi tiết so với nền đã làm mờ Gaussian Blur nhẹ.",
          "Thử cắt khung hình bằng PowerClip ở mô phỏng bên dưới để thấy ưu điểm của cắt không phá hủy (Non-destructive Cropping).",
          "Ghi nhớ: trong CorelDRAW 2019–2024, các lệnh hiệu ứng bitmap (Blur, Adjust) có tính năng Non-destructive nằm trong Docker Properties → FX cho phép bật/tắt hoặc sửa thông số lại bất cứ lúc nào!"
        ],
        "shortcuts": [
          {
            "key": "F10 trên ảnh Bitmap",
            "action": "Cắt khung ảnh nhanh không phá hủy dữ liệu gốc",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + U",
            "action": "Mở hộp thoại Hue/Saturation/Lightness (chỉnh tông & độ tươi màu)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + B",
            "action": "Mở nhanh Brightness/Contrast/Intensity",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế banner sự kiện hội thảo công nghệ: ảnh hội trường chụp bị tối và hơi ám vàng; dùng Image Adjustment Lab kéo nhẹ Temperature sang tông lạnh xanh, tăng Brightness +12, Contrast +15, sau đó phủ Gaussian Blur 5px để chữ trắng trên banner tỏa sáng sắc nét.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Ứng dụng Gaussian Blur làm nổi bật tiêu đề trên nền",
          "task": "Trong CorelDRAW Lab, tạo một cụm họa tiết nền nhiều màu, áp dụng Gaussian Blur nhẹ rồi đặt dòng tiêu đề trắng đậm lên trên để kiểm chứng độ nổi bật."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "So sánh thiết kế thẻ trước và sau xử lý hậu cảnh",
          "task": "Trong CorelDRAW Lab, tạo 2 thẻ banner đặt cạnh nhau: thẻ trái dùng nền họa tiết sắc nét cạnh tranh với chữ; thẻ phải áp dụng làm mờ Blur + lớp phủ bán trong suốt tối giúp tiêu đề nổi bật vượt trội."
        },
        "commonErrors": [
          {
            "err": "Tăng Contrast và Saturation quá đà (+70 đến +100) khiến ảnh sản phẩm/chân dung bị cháy sáng, da người cam rực mất tự nhiên.",
            "fix": "Chỉnh màu ảnh nên tinh tế từng bước nhỏ (+5 đến +20) và so sánh trực tiếp ở chế độ Split Before/After."
          },
          {
            "err": "Cắt bỏ ảnh bằng Crop Tool xong lưu lại nên mất vĩnh viễn phần ảnh đã cắt khi cần điều chỉnh bố cục sau này.",
            "fix": "Ưu tiên cắt không phá hủy bằng Shape Tool (F10) hoặc lồng vào PowerClip để có thể trượt chỉnh lại khung ảnh bất cứ lúc nào."
          }
        ],
        "summary": "Shape Tool (F10) cắt ảnh không phá hủy, Image Adjustment Lab tinh chỉnh ánh sáng/màu sắc nhanh chóng, còn Gaussian Blur kết hợp lớp FX không phá hủy (CorelDRAW 2019–2024) giúp xử lý hậu cảnh poster cực kỳ chuyên nghiệp.",
        "quiz": [
          {
            "q": "Ưu điểm lớn nhất của việc dùng Shape Tool (F10) kéo 4 góc cắt khung một bức ảnh bitmap so với Crop Tool là gì?",
            "opts": [
              "Không phá hủy dữ liệu ảnh gốc — bất kỳ lúc nào cũng có thể kéo mở rộng lại vùng ảnh đã ẩn",
              "Ảnh tự chuyển sang vector",
              "Tăng gấp đôi độ phân giải ảnh",
              "Tự động xóa phông người"
            ],
            "ans": 0,
            "exp": "Shape Tool chỉ điều chỉnh mặt nạ bao quanh ảnh (Bitmap Mask) nên giữ nguyên 100% ảnh gốc."
          },
          {
            "q": "Phím tắt mở hộp thoại chỉnh Sáng – Tương phản – Cường độ (Brightness/Contrast/Intensity) trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + B",
              "Ctrl + N",
              "Ctrl + Q",
              "Ctrl + G"
            ],
            "ans": 0,
            "exp": "Ctrl + B mở nhanh Brightness/Contrast/Intensity."
          },
          {
            "q": "Phím tắt mở hộp thoại Hue/Saturation/Lightness để thay đổi tông màu hoặc kéo ảnh về đen trắng là gì?",
            "opts": [
              "Ctrl + Shift + U",
              "Ctrl + U",
              "F11",
              "F12"
            ],
            "ans": 0,
            "exp": "Ctrl + Shift + U mở bảng Hue/Saturation/Lightness (kéo Saturation về -100 chuyển ảnh sang đen trắng)."
          },
          {
            "q": "Bộ lọc nào giúp làm mờ mềm hậu cảnh phía sau để làm nổi bật tiêu đề chữ đặt phía trên?",
            "opts": [
              "Gaussian Blur",
              "Sharpen",
              "Weld",
              "Convert to Curves"
            ],
            "ans": 0,
            "exp": "Gaussian Blur tạo độ nhòe mịn tự nhiên giống xóa phông ống kính máy ảnh."
          },
          {
            "q": "Trong CorelDRAW 2019–2024, các hiệu ứng chỉnh sửa ảnh bitmap nằm trong thẻ FX của Docker Properties có ưu điểm gì vượt trội?",
            "opts": [
              "Không phá hủy ảnh gốc (Non-destructive) — có thể bật/tắt, đổi thứ tự hoặc sửa lại thông số hiệu ứng bất cứ lúc nào",
              "Chỉ dùng được 1 lần rồi khóa cứng",
              "Tự động giảm ảnh về 72 DPI",
              "Xóa Layer bên dưới"
            ],
            "ans": 0,
            "exp": "Non-destructive Effects cho phép chỉnh sửa không giới hạn mà không làm suy giảm chất lượng ảnh gốc."
          },
          {
            "q": "Bảng công cụ nào trong CorelDRAW gom chung các thanh trượt Nhiệt độ màu (Temperature), Tông màu (Tint), Sáng tối (Highlights/Shadows) kèm màn hình so sánh Trước/Sau?",
            "opts": [
              "Image Adjustment Lab",
              "Graph Paper",
              "Align and Distribute",
              "Outline Pen"
            ],
            "ans": 0,
            "exp": "Image Adjustment Lab là phòng chỉnh màu nhanh tất-cả-trong-một rất thân thiện."
          },
          {
            "q": "Khi ảnh chụp sản phẩm dưới ánh đèn tuýp bị ám xanh lạnh, ta kéo thanh trượt Temperature (Nhiệt độ màu) về hướng nào để cân bằng lại?",
            "opts": [
              "Hướng ấm (Vàng/Cam)",
              "Hướng lạnh (Xanh dương)",
              "Kéo Contrast về -100",
              "Xoay ảnh 180°"
            ],
            "ans": 0,
            "exp": "Bù sắc ấm (vàng) sẽ trung hòa hiện tượng ám xanh lạnh của ánh sáng đèn."
          },
          {
            "q": "Bằng Shape Tool (F10) trên một bức ảnh bitmap, có thể nhấp đúp thêm điểm nút để cắt ảnh thành hình đa giác (tam giác, hình thang) không?",
            "opts": [
              "Có, có thể thêm nút và uốn cong đường biên cắt ảnh ngay bằng Shape Tool",
              "Không, chỉ cắt được hình vuông",
              "Chỉ cắt được ảnh đen trắng",
              "Chỉ làm được sau khi in"
            ],
            "ans": 0,
            "exp": "Khung bao của ảnh bitmap hoạt động giống một đường cong vector nên có thể thêm nút và uốn cong linh hoạt."
          },
          {
            "q": "Bộ lọc Unsharp Mask / Sharpen có tác dụng gì đối với ảnh sản phẩm hơi mềm nét?",
            "opts": [
              "Tăng độ tương phản cục bộ tại các đường biên giúp ảnh trông sắc nét hơn",
              "Làm mờ toàn bộ ảnh",
              "Xóa hết màu sắc",
              "Đổi kích thước trang giấy"
            ],
            "ans": 0,
            "exp": "Unsharp Mask làm nổi bật chi tiết cạnh của sản phẩm (dùng mức vừa phải để không bị nhiễu hạt)."
          },
          {
            "q": "Hậu quả của việc kéo thanh trượt Saturation (Độ bão hòa màu) quá cao (+80 đến +100) cho ảnh in ấn là gì?",
            "opts": [
              "Màu bị rực bết, mất chi tiết khối sáng tối và vượt xa dải mực in CMYK",
              "Ảnh sắc nét hơn gấp 3 lần",
              "File nhẹ đi một nửa",
              "Tự động sửa lỗi chính tả"
            ],
            "ans": 0,
            "exp": "Độ bão hòa quá cao gây bết màu (Color Clipping) rất xấu khi in ra giấy."
          }
        ]
      },
      {
        "id": 39,
        "title": "Bài 39. PowerTRACE – Chuyển bitmap thành vector",
        "simId": "sim-vector-vs-bitmap",
        "diagramId": "cd-l39-powertrace",
        "objectives": [
          "Hiểu cơ chế hoạt động và giới hạn thực tế của công cụ PowerTRACE (Quick Trace, Centerline Trace, Outline Trace).",
          "Biết lựa chọn đúng Preset của Outline Trace (Line Art, Logo, Detailed Logo, Clipart, High Quality Image) và tinh chỉnh 3 thanh trượt vàng: Detail, Smoothing, Corner Smoothness.",
          "Biết xử lý hậu kỳ sau khi Trace (xóa nền trắng, gộp màu trùng bằng Color Merge, dọn nút thừa) và biết khi nào nên đồ tay bằng Pen Tool thay vì Trace."
        ],
        "coreTheory": [
          "PowerTRACE là công cụ chuyển đổi tự động hình ảnh điểm ảnh (Bitmap) thành đối tượng đường cong Vector tích hợp cực mạnh trong CorelDRAW. Có 3 nhánh chính: (1) Quick Trace: chuyển tức thì 1 cú nhấp chuột; (2) Centerline Trace: biến nét vẽ phác thảo/chữ ký/bản vẽ kỹ thuật thành ĐƯỜNG NÉT ĐƠN ở chính giữa nét mực; (3) Outline Trace: biến hình mảng màu thành các khối vector khép kín — đây là chế độ dùng nhiều nhất với các mẫu sẵn như Logo, Detailed Logo, Line Art, Clipart.",
          "Khi mở cửa sổ PowerTRACE (Outline Trace → Logo), bạn có 3 thanh trượt cốt lõi ở thẻ Settings: Detail (mức giữ chi tiết nhỏ), Smoothing (làm trơn cạnh cong bớt răng cưa), Corner Smoothness (độ sắc góc nhọn), kèm tùy chọn cực kỳ tiện lợi \"Remove Background\" (tự động xóa sạch nền trắng) và thẻ Colors giúp giới hạn số màu gọn gàng (ví dụ logo 3 màu thì gom gọn đúng 3 màu chuẩn, xóa bỏ hàng chục sắc độ nhiễu JPG!).",
          "Tư duy thực tế của chuyên gia: PowerTRACE chạy xuất sắc trên ảnh logo sắc nét, hình bóng đen (Silhouette), chữ ký, hoa văn rõ ràng; NHƯNG với logo ảnh quá mờ nhòe hoặc hình học đơn giản gồm hình tròn/chữ nhật/chữ viết chuẩn, ĐỒ LẠI THỦ CÔNG bằng hình cơ bản + Pen Tool + gõ lại Font sẽ cho sản phẩm sạch gấp 10 lần so với Trace!"
        ],
        "tools": [
          {
            "name": "PowerTRACE → Outline Trace (Logo / Line Art)",
            "role": "Chuyển ảnh mảng màu hoặc logo sắc nét thành nhóm đối tượng vector."
          },
          {
            "name": "PowerTRACE → Centerline Trace",
            "role": "Chuyển nét vẽ bút chì, chữ ký hoặc bản đồ thành đường nét đơn."
          },
          {
            "name": "Remove Background & Color Merge",
            "role": "Tự động xóa nền trắng và gộp các sắc độ nhiễu thừa sau khi Trace."
          }
        ],
        "steps": [
          "Mở mô phỏng So sánh Vector & Bitmap ở dưới để nhìn rõ vì sao ảnh bitmap độ phân giải thấp cần được vector hóa trước khi in khổ lớn.",
          "Nắm quy trình 5 bước PowerTRACE chuẩn: (1) Chuẩn bị ảnh rõ tương phản → (2) Chọn Bitmaps → Outline Trace → Logo → (3) Bật Remove Background & chỉnh Detail/Smoothing → (4) Vào thẻ Colors gộp các màu nhiễu về đúng số màu gốc → (5) Nhấn OK, Ungroup (Ctrl+U) kiểm tra và xóa mảnh vụn thừa.",
          "So sánh ưu nhược điểm giữa PowerTRACE tự động (nhanh cho họa tiết hữu cơ, tranh mực tàu, hoa văn cổ điển) vs Vẽ lại thủ công bằng Pen Tool (tối ưu tuyệt đối cho logo hình học hiện đại).",
          "Nhớ luôn xóa (hoặc kéo sang bên cạnh) ảnh bitmap gốc sau khi Trace xong để không bị in đè ảnh mờ phía dưới."
        ],
        "shortcuts": [
          {
            "key": "Property Bar → Trace Bitmap",
            "action": "Truy cập nhanh Quick Trace / Centerline / Outline Trace khi chọn ảnh",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + U (sau khi Trace)",
            "action": "Rã nhóm kết quả Trace để xóa nền/mảnh thừa và đổi màu từng mảng",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Khách hàng gửi ảnh chụp bằng điện thoại bức thư pháp mực tàu đen trên giấy trắng để khắc lên cúp gỗ bằng máy Laser: dùng PowerTRACE → Outline Trace → Line Art, bật Remove Background, tăng nhẹ Smoothing rồi xuất vector sắc nét đưa vào máy khắc Laser chỉ trong 1 phút.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Phân loại bài toán nên dùng PowerTRACE vs Đồ lại thủ công",
          "task": "Quan sát mô phỏng Vector vs Bitmap bên dưới, sau đó mở CorelDRAW Lab dùng công cụ Pen/Basic Shapes đồ lại 1 biểu tượng hình học tối giản (chỉ dùng dưới 10 điểm nút) để thấy độ tinh sạch của vector chuẩn."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Xây dựng quy trình chuẩn hóa logo sau khi vector hóa",
          "task": "Trong CorelDRAW Lab, dựng sơ đồ trực quan 4 bước hậu kỳ sau PowerTRACE (Ungroup → Xóa mảnh nhiễu → Gộp màu chuẩn CMYK → Giảm nút thừa bằng Shape Tool) kèm các khối biểu tượng minh họa."
        },
        "commonErrors": [
          {
            "err": "Trace một ảnh logo mờ 150×150 px bằng PowerTRACE rồi giao luôn cho khách với các vòng tròn méo mó và chữ bị gãy gồ ghề!",
            "fix": "Với logo có hình học chuẩn (tròn, vuông) và chữ font sẵn, tuyệt đối vẽ lại bằng công cụ hình học + gõ lại font thay vì lệ thuộc hoàn toàn vào Trace tự động."
          },
          {
            "err": "Quên bật \"Delete original image\" hoặc quên xóa ảnh bitmap gốc nằm ngay phía dưới lớp vector mới Trace.",
            "fix": "Kéo kết quả vector sang cạnh để đối chiếu rồi xóa ảnh bitmap gốc đi (hoặc tích Delete original image trong hộp thoại PowerTRACE)."
          }
        ],
        "summary": "PowerTRACE chuyển nhanh ảnh bitmap rõ nét (thư pháp, hoa văn, hình bóng, logo nét) sang vector với các tùy chọn Remove Background và gom màu thông minh; luôn kết hợp kiểm tra hậu kỳ và biết khi nào cần đồ lại thủ công.",
        "quiz": [
          {
            "q": "Chức năng chính của công cụ PowerTRACE trong CorelDRAW là gì?",
            "opts": [
              "Chuyển đổi tự động hình ảnh điểm ảnh (Bitmap) thành các đối tượng đường cong Vector",
              "Chuyển ảnh màu sang video",
              "Chỉnh sửa font chữ",
              "Tạo trang giấy mới"
            ],
            "ans": 0,
            "exp": "PowerTRACE phân tích ranh giới màu sắc trên ảnh bitmap để dựng lại thành các mảng đường cong vector."
          },
          {
            "q": "Trong PowerTRACE, chế độ nào biến các nét vẽ kỹ thuật hoặc chữ ký thành đường nét đơn nằm giữa nét mực thay vì mảng rỗng có 2 viền?",
            "opts": [
              "Centerline Trace",
              "Outline Trace",
              "Crop Tool",
              "Drop Shadow"
            ],
            "ans": 0,
            "exp": "Centerline Trace tìm đường trục giữa của nét vẽ, rất hợp cho bản đồ, chữ ký, mạch điện."
          },
          {
            "q": "Khi Trace một logo đen trắng trên nền giấy trắng bằng Outline Trace, tùy chọn nào giúp tự động loại bỏ toàn bộ các mảng nền trắng thừa?",
            "opts": [
              "Remove Background (và chọn Remove color from entire image để xóa cả nền trắng bên trong lỗ chữ O, A)",
              "Add Shadow",
              "Convert to RGB",
              "Lock Layer"
            ],
            "ans": 0,
            "exp": "Remove Background + Remove color from entire image dọn sạch cả nền ngoài lẫn nền trắng kẹt trong lỗ rỗng."
          },
          {
            "q": "Thẻ \"Colors\" trong hộp thoại PowerTRACE giúp giải quyết vấn đề gì của ảnh JPG nén nhiều nhiễu màu?",
            "opts": [
              "Giảm và gộp các sắc độ nhiễu gần giống nhau về đúng số lượng màu chuẩn gốc của logo",
              "Đổi sang chế độ xem 3D",
              "Tăng kích thước file lên gấp 10",
              "Thêm chữ vào ảnh"
            ],
            "ans": 0,
            "exp": "Gom màu (Merge Colors) giúp logo sạch mảng màu phẳng thay vì vỡ vụn thành hàng chục sắc thái nhiễu."
          },
          {
            "q": "Loại hình ảnh nào KHÔNG nên kỳ vọng dùng PowerTRACE để biến thành vector giống ảnh chụp thật 100%?",
            "opts": [
              "Ảnh chân dung người thật hoặc ảnh phong cảnh có hàng triệu sắc độ chuyển mềm phức tạp",
              "Chữ ký mực đen trên giấy trắng",
              "Hình bóng đen (Silhouette) sắc nét",
              "Hoa văn họa tiết 2 màu rõ ràng"
            ],
            "ans": 0,
            "exp": "Ảnh chụp chân dung nhiều sắc độ nếu Trace sẽ ra hàng nghìn mảng màu loang lổ nặng máy và mất vẻ chân thực."
          },
          {
            "q": "Nếu khách hàng gửi ảnh logo hình tròn kèm tên công ty nhưng ảnh rất mờ (100×100 px), phương án chuyên nghiệp nhất là gì?",
            "opts": [
              "Vẽ lại (Redraw) thủ công bằng hình tròn chuẩn, Pen Tool và gõ lại đúng font chữ",
              "Dùng Quick Trace rồi gửi đi in ngay",
              "Phóng to ảnh mờ đó lên 1000%",
              "Đổi đuôi .jpg thành .svg"
            ],
            "ans": 0,
            "exp": "Ảnh quá mờ sẽ bị PowerTRACE biến hình tròn thành hình méo mó; vẽ lại thủ công cho kết quả chuẩn tuyệt đối."
          },
          {
            "q": "Sau khi nhấn OK hoàn tất PowerTRACE, các mảng màu vector mới sinh ra đang ở trạng thái nào?",
            "opts": [
              "Được nhóm chung thành một Group — cần nhấn Ctrl + U (Ungroup) nếu muốn chỉnh sửa hoặc xóa từng mảng rời",
              "Tự động bị xóa mất",
              "Tự động in ra máy in",
              "Tự động bị khóa vĩnh viễn"
            ],
            "ans": 0,
            "exp": "Kết quả PowerTRACE được gom Group gọn gàng; nhấn Ctrl + U để rã nhóm tinh chỉnh."
          },
          {
            "q": "Thanh trượt \"Smoothing\" trong PowerTRACE điều chỉnh yếu tố nào?",
            "opts": [
              "Độ mượt của đường cong vector sinh ra (giảm vết răng cưa thừa nhưng tăng quá cao sẽ làm mất chi tiết sắc sảo)",
              "Độ trong suốt của hình",
              "Tốc độ quạt máy tính",
              "Cỡ giấy in"
            ],
            "ans": 0,
            "exp": "Cần cân bằng giữa Detail và Smoothing để đường cong vừa mượt vừa giữ đúng dáng gốc."
          },
          {
            "q": "Trong CorelDRAW 2020–2024, công cụ PowerTRACE được tích hợp thêm tính năng hỗ trợ tối ưu hóa chất lượng ảnh đầu vào (như khử nhiễu JPEG Artifact Removal) nhằm mục đích gì?",
            "opts": [
              "Làm sạch hạt nhiễu và sắc nét cạnh biên của ảnh nguồn trước khi dò đường vector cho kết quả chuẩn hơn",
              "Tự động đăng ảnh lên mạng xã hội",
              "Thay đổi ngôn ngữ giao diện",
              "Xóa phông video"
            ],
            "ans": 0,
            "exp": "Khử nhiễu nén JPG trước khi Trace giúp đường biên vector sinh ra sạch và ít mảnh rác hơn hẳn."
          },
          {
            "q": "Sau khi hoàn tất PowerTRACE và kiểm tra kết quả vector đã đạt chuẩn, ta nên làm gì với bức ảnh bitmap gốc ban đầu?",
            "opts": [
              "Xóa đi (hoặc đưa ra vùng nháp/Layer ẩn không in) để tránh ảnh mờ nằm đè bên dưới làm nặng file và lỗi in",
              "Để nguyên đè trùng lên nhau rồi xuất in",
              "Chuyển thành nền trắng",
              "Nhân bản thêm 5 ảnh gốc"
            ],
            "ans": 0,
            "exp": "Giữ lại ảnh gốc dưới lớp vector vừa làm nặng file vừa dễ lộ viền răng cưa khi in."
          }
        ]
      },
      {
        "id": 40,
        "title": "Bài 40. PowerClip – Đưa hình ảnh vào khung đối tượng",
        "simId": "sim-powerclip",
        "diagramId": "cd-l40-powerclip",
        "objectives": [
          "Sử dụng thành thạo PowerClip (Object → PowerClip → Place Inside Frame) để lồng ảnh chụp, họa tiết hoặc nhóm đối tượng vector vào bên trong bất kỳ khung hình nào (hình tròn, lục giác, ngôi sao, chữ cái, dải sóng).",
          "Thành thạo thanh công cụ nhanh PowerClip: Edit PowerClip (chỉnh vị trí/kích thước ảnh bên trong), Select Contents (kéo nhanh không cần vào chế độ Edit), Extract Contents (lấy lại ảnh ra ngoài) và Fit Contents (Fill Frame Proportionally).",
          "Ứng dụng PowerClip thiết kế khung ảnh đại diện, chữ lồng ảnh, cắt gọn bố cục tràn viền poster và danh thiếp cực kỳ sạch sẽ."
        ],
        "coreTheory": [
          "PowerClip là một trong những tính năng \"đắt giá\" và được yêu thích nhất của CorelDRAW (tương đương Clipping Mask trong Illustrator nhưng trực quan và tiện lợi hơn nhiều!). Nó cho phép đặt một bức ảnh chụp hoặc cả một nhóm hàng chục họa tiết vector lồng gọn vào BÊN TRONG bất kỳ đối tượng vector khép kín nào (gọi là Container / Frame): từ hình tròn ảnh đại diện, đa giác lục giác, dải sóng uốn lượn cho đến cả một dòng chữ Artistic Text!",
          "Ưu điểm tuyệt đối của PowerClip là KHÔNG PHÁ HỦY (Non-destructive): toàn bộ bức ảnh gốc vẫn còn nguyên vẹn bên trong khung; bạn có thể giữ phím Ctrl + Click vào khung để bước vào chế độ Edit PowerClip (di chuyển, xoay, phóng to/thu nhỏ bức ảnh bên trong) rồi giữ Ctrl + Click ra vùng trống để hoàn tất (Finish)! Hoặc chỉ cần bấm nút Select Contents trên thanh nổi ngay dưới khung để kéo chỉnh trực tiếp ảnh bên trong mà không cần mở chế độ riêng.",
          "Ngoài lồng ảnh vào khung hình, các nhà thiết kế chuyên nghiệp dùng PowerClip để DỌN SẠCH MÉP BỐ CỤC: sau khi trang trí hàng loạt vòng tròn, dải sóng vươn thò ra ngoài khổ danh thiếp/poster, chỉ cần gom toàn bộ các chi tiết nền đó rồi Place Inside Frame vào đúng khung chữ nhật kích thước trang (có cộng thêm 3mm Bleed nếu in) — bản thiết kế lập tức gọn gàng tinh tươm 100%!"
        ],
        "tools": [
          {
            "name": "Place Inside Frame (PowerClip)",
            "role": "Lồng đối tượng ảnh hoặc vector vào bên trong một khung vector bất kỳ."
          },
          {
            "name": "Edit PowerClip / Select Contents",
            "role": "Chỉnh vị trí, phóng to/thu nhỏ ảnh bên trong khung không làm thay đổi khung."
          },
          {
            "name": "Extract Contents",
            "role": "Tách lấy toàn bộ nội dung bên trong khung PowerClip trở ra ngoài nguyên vẹn."
          },
          {
            "name": "Lock Contents to PowerClip",
            "role": "Khóa nội dung di chuyển cùng khung (bật) hoặc giữ ảnh cố định khi di chuyển khung (tắt)."
          }
        ],
        "steps": [
          "Mở mô phỏng PowerClip ngay bên dưới: chọn lần lượt các khung vector (Hình tròn, Ngôi sao, Trái tim, Lục giác, Chữ \"ART\").",
          "Kéo thanh trượt Vị trí X, Y và Độ phóng to Zoom để di chuyển họa tiết/ảnh bên trong khung cắt `<clipPath>` theo thời gian thực.",
          "Mở CorelDRAW Lab, chọn ảnh hoặc hình họa tiết, chọn một khung hình vector rồi dùng tính năng PowerClip trong Effects Studio để cắt lồng trực tiếp.",
          "Thử thao tác trích xuất (Extract) để thấy nội dung gốc vẫn nguyên vẹn 100% không bị cắt mất."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + Click vào khung PowerClip",
            "action": "Vào nhanh chế độ chỉnh sửa bên trong (Edit PowerClip)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Click ra vùng trống",
            "action": "Thoát chế độ Edit PowerClip (Finish Editing)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Kéo chuột PHẢI thả vào khung",
            "action": "Mở menu nhanh → chọn PowerClip Inside cực tốc độ",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế Poster tuyển sinh có 3 bức ảnh sinh viên nằm trong 3 khung lục giác tổ ong xếp chéo: dùng PowerClip đưa 3 bức ảnh vào 3 hình lục giác, bật Fill Frame Proportionally để ảnh tự lấp đầy không hở mép, thêm viền trắng 4pt tạo bố cục hiện đại ấn tượng.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thực hành lồng hình ảnh vào 4 khung vector khác nhau",
          "task": "Trên mô phỏng PowerClip bên dưới, thử lần lượt 4 khung (Tròn, Ngôi sao, Lục giác, Chữ), điều chỉnh Zoom và vị trí X/Y sao cho chủ thể nằm cân đẹp nhất trong khung."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Dọn gọn bố cục Banner tràn cạnh bằng PowerClip",
          "task": "Trong CorelDRAW Lab, thiết kế một banner có các vòng tròn và dải trang trí vươn ra ngoài viền, sử dụng PowerClip lồng gọn vào khung chữ nhật chuẩn để tạo mép biên sắc nét."
        },
        "commonErrors": [
          {
            "err": "Đưa ảnh vào khung PowerClip nhưng ảnh bị đặt lệch ra tít bên ngoài khiến khung trông trống trơn (hiện mỗi dấu X mờ)!",
            "fix": "Nhấn nút \"Fit Contents → Fill Frame Proportionally\" hoặc \"Center Contents\" trên thanh công cụ nổi PowerClip để ảnh nhảy ngay vào vừa khít giữa khung."
          },
          {
            "err": "Di chuyển khung PowerClip sang chỗ khác nhưng bức ảnh bên trong đứng yên bị tuột mất khỏi khung.",
            "fix": "Bật tùy chọn \"Lock Contents to PowerClip\" trên thanh nổi PowerClip để nội dung bên trong luôn di chuyển theo khung."
          }
        ],
        "summary": "PowerClip là công cụ lồng ảnh và cắt khung không phá hủy cực mạnh của CorelDRAW, ứng dụng từ khung ảnh nghệ thuật, chữ lồng ảnh cho tới dọn gọn hoàn hảo các chi tiết tràn mép ấn phẩm.",
        "quiz": [
          {
            "q": "Chức năng chính của PowerClip trong CorelDRAW là gì?",
            "opts": [
              "Lồng đặt hình ảnh hoặc đối tượng vector nằm gọn bên trong ranh giới của một khung đối tượng vector khác mà không phá hủy dữ liệu gốc",
              "Tự động xóa phông ảnh chụp",
              "Chuyển đổi ảnh sang định dạng MP3",
              "Tạo chữ chạy theo đường cong"
            ],
            "ans": 0,
            "exp": "PowerClip hoạt động như khung mặt nạ cắt (Clipping Frame) cực kỳ linh hoạt và không phá hủy ảnh gốc."
          },
          {
            "q": "Thao tác phím + chuột nhanh nhất để bước vào chế độ chỉnh sửa nội dung bên trong khung PowerClip (Edit PowerClip) là gì?",
            "opts": [
              "Giữ phím Ctrl và Click chuột trái vào khung PowerClip",
              "Nhấn F9",
              "Nhấn Delete",
              "Nhấn Ctrl + Q"
            ],
            "ans": 0,
            "exp": "Ctrl + Click vào khung để Edit, và Ctrl + Click ra vùng trống bên ngoài để Finish."
          },
          {
            "q": "Khi đưa một bức ảnh vào khung PowerClip nhưng khung trông trống không vì ảnh bị lệch ra ngoài vùng khung, ta bấm nút nào để ảnh tự khớp đầy khung đúng tỉ lệ?",
            "opts": [
              "Fill Frame Proportionally (hoặc Center Contents)",
              "Delete Contents",
              "Break Apart",
              "Convert to Bitmap"
            ],
            "ans": 0,
            "exp": "Fill Frame Proportionally tự động căn giữa và co giãn ảnh vừa khít đầy khung mà không làm méo ảnh."
          },
          {
            "q": "Lệnh \"Extract Contents\" của PowerClip thực hiện thao tác nào?",
            "opts": [
              "Lấy toàn bộ hình ảnh/đối tượng bên trong khung PowerClip trở ra ngoài nguyên vẹn",
              "Xóa vĩnh viễn ảnh bên trong",
              "Đổi màu viền khung",
              "Khóa khung lại"
            ],
            "ans": 0,
            "exp": "Extract Contents giải phóng nội dung gốc ra khỏi khung PowerClip."
          },
          {
            "q": "Thao tác kéo chuột PHẢI một bức ảnh thả lên một hình ngôi sao rồi nhả chuột sẽ mở ra tùy chọn nhanh nào?",
            "opts": [
              "Menu ngữ cảnh có lệnh \"PowerClip Inside\" lồng ngay ảnh vào ngôi sao",
              "Tự động in ra máy in",
              "Tự động lưu file",
              "Xóa hình ngôi sao"
            ],
            "ans": 0,
            "exp": "Kéo chuột phải thả vào khung → PowerClip Inside là thủ thuật siêu tốc của dân CorelDRAW."
          },
          {
            "q": "Tùy chọn \"Lock Contents to PowerClip\" có tác dụng gì?",
            "opts": [
              "Đảm bảo khi di chuyển khung PowerClip đi đâu thì ảnh bên trong cũng di chuyển theo đồng bộ",
              "Không cho phép chỉnh sửa ảnh nữa",
              "Khóa toàn bộ máy tính",
              "Xóa màu nền của ảnh"
            ],
            "ans": 0,
            "exp": "Khi Lock Contents được bật, khung và ảnh bên trong luôn gắn chặt với nhau khi di chuyển."
          },
          {
            "q": "Có thể sử dụng một dòng chữ Artistic Text (ví dụ chữ \"SUMMER\" font dày) làm khung chứa PowerClip để lồng ảnh bãi biển vào bên trong chữ được không?",
            "opts": [
              "Có, Artistic Text hoạt động hoàn hảo như một khung PowerClip mà thậm chí vẫn còn gõ sửa chữ được!",
              "Không, chỉ dùng được hình vuông",
              "Chỉ dùng được sau khi xuất sang JPG",
              "Không, phần mềm sẽ báo lỗi"
            ],
            "ans": 0,
            "exp": "CorelDRAW cho phép PowerClip thẳng vào Artistic Text sống (Live Text) cực kỳ linh hoạt."
          },
          {
            "q": "Vì sao các nhà thiết kế chuyên nghiệp thường dùng PowerClip để lồng toàn bộ chi tiết trang trí tràn mép vào khung trang giấy cuối cùng?",
            "opts": [
              "Giúp bản thiết kế gọn sạch tuyệt đối theo đúng kích thước cắt (hoặc Bleed) mà không phải cắt tỉa thủ công từng hình thừa",
              "Để tăng dung lượng file",
              "Để đổi sang hệ màu RGB",
              "Để tự động đánh số trang"
            ],
            "ans": 0,
            "exp": "PowerClip cắt gọn toàn bộ các mảng nền vươn ra ngoài lề trong 1 thao tác duy nhất."
          },
          {
            "q": "Sự khác nhau giữa \"Fit Contents Proportionally\" và \"Fill Frame Proportionally\" trong PowerClip là gì?",
            "opts": [
              "Fit đặt toàn bộ ảnh nằm trọn bên trong khung (có thể hở khoảng trống 2 bên); Fill phóng ảnh lấp kín 100% khung không hở mép",
              "Fill làm méo bẹt ảnh",
              "Fit xóa một nửa ảnh",
              "Hai tùy chọn hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Fill Frame Proportionally (giống CSS object-fit: cover) là lựa chọn chuẩn đẹp nhất cho khung ảnh thiết kế."
          },
          {
            "q": "Trong chuẩn SVG mà CorelDRAW Lab sử dụng, cơ chế cắt lồng hình ảnh/vector vào khung hoạt động nhờ phần tử chuẩn nào?",
            "opts": [
              "<clipPath>",
              "<audio>",
              "<table >",
              "<br>"
            ],
            "ans": 0,
            "exp": "Phần tử SVG <clipPath> tạo mặt nạ cắt vector sắc nét không phá hủy giống PowerClip."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 10 – Xử lý hình ảnh Bitmap",
      "questions": [
        {
          "q": "Phím tắt chuẩn để nhập hình ảnh bitmap (PNG, JPG) vào trang thiết kế CorelDRAW là gì?",
          "opts": [
            "Ctrl + I",
            "Ctrl + E",
            "Ctrl + O",
            "Ctrl + L"
          ],
          "ans": 0,
          "exp": "Ctrl + I mở hộp thoại Import."
        },
        {
          "q": "Cách cắt ảnh nhanh không phá hủy dữ liệu gốc trực tiếp trên trang vẽ CorelDRAW là gì?",
          "opts": [
            "Chọn ảnh bitmap → chọn Shape Tool (F10) → kéo thu gọn các điểm nút góc",
            "Dùng Eraser xóa ảnh",
            "Giảm DPI xuống 72",
            "Đổi sang chế độ Wireframe"
          ],
          "ans": 0,
          "exp": "Shape Tool trên bitmap chỉ điều chỉnh đường biên che khuất mà vẫn giữ trọn ảnh gốc."
        },
        {
          "q": "Công cụ nào trong CorelDRAW dùng để chuyển đổi ảnh bitmap sắc nét thành đối tượng đường cong vector?",
          "opts": [
            "PowerTRACE",
            "PowerClip",
            "Envelope",
            "Extrude"
          ],
          "ans": 0,
          "exp": "PowerTRACE vector hóa hình ảnh bitmap thành các đối tượng vector."
        },
        {
          "q": "Công cụ nào dùng để lồng hình ảnh vào bên trong một hình tròn, ngôi sao hoặc dòng chữ dày?",
          "opts": [
            "PowerClip (Place Inside Frame)",
            "PowerTRACE",
            "Weld",
            "Combine"
          ],
          "ans": 0,
          "exp": "PowerClip đặt nội dung lồng gọn vào bên trong bất kỳ khung vector nào."
        },
        {
          "q": "Phím tắt vào và thoát nhanh chế độ chỉnh sửa bên trong khung PowerClip là gì?",
          "opts": [
            "Giữ Ctrl + Click vào khung để vào / Ctrl + Click ra vùng trống để thoát",
            "Nhấn F9 hai lần",
            "Nhấn Ctrl + Q",
            "Nhấn Delete"
          ],
          "ans": 0,
          "exp": "Ctrl + Click là phím tắt kinh điển điều khiển nhanh Edit PowerClip."
        }
      ]
    }
  }
];
