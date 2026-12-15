// CodeHub CorelDRAW Curriculum Data - Part 1 (Chapters 1-5, Lessons 1-20)
window.CORELDRAW_CHAPTERS_P1 = [
  {
    "id": 1,
    "title": "Chương 1. Tổng quan về CorelDRAW",
    "desc": "Nền tảng đồ họa vector, phân biệt vector – bitmap, không gian làm việc và quản lý tài liệu CorelDRAW chuẩn chuyên nghiệp.",
    "lessons": [
      {
        "id": 1,
        "title": "Bài 1. Giới thiệu CorelDRAW và ứng dụng thực tế",
        "simId": "sim-vector-vs-bitmap",
        "diagramId": "cd-l01-overview",
        "objectives": [
          "Trình bày được khái niệm CorelDRAW và vai trò của phần mềm trong ngành thiết kế đồ họa, quảng cáo và in ấn.",
          "Nhận diện được các nhóm sản phẩm thực tế thiết kế bằng CorelDRAW: logo, nhận diện thương hiệu, bao bì, biển hiệu, cắt CNC/Laser.",
          "Hiểu rõ quy trình thiết kế sản phẩm đồ họa chuyên nghiệp từ ý tưởng đến xuất bản in ấn."
        ],
        "coreTheory": [
          "CorelDRAW là phần mềm thiết kế đồ họa vector chuyên nghiệp thuộc bộ CorelDRAW Graphics Suite, đặc biệt phổ biến tại Việt Nam và châu Á trong lĩnh vực in ấn offset, in kỹ thuật số khổ lớn, thiết kế quảng cáo, cắt decal vi tính và gia công CNC/Laser.",
          "Khác với các trình chỉnh sửa ảnh điểm ảnh (bitmap), CorelDRAW lưu trữ mọi hình vẽ dưới dạng phương trình toán học (điểm neo, đường thẳng, đường cong Bézier), giúp bản thiết kế có thể phóng to hàng chục mét cho bảng hiệu ngoài trời mà hoàn toàn không bị vỡ nét.",
          "Ưu thế nổi bật của CorelDRAW nằm ở tốc độ thao tác trực quan, hỗ trợ kích thước thực tế theo đơn vị mm/cm/m, hệ phím tắt ngắn gọn dễ nhớ, khả năng dàn trang nhiều trang (Multi-page) và quản lý xuất file in CMYK mạnh mẽ."
        ],
        "tools": [
          {
            "name": "Welcome Screen",
            "role": "Màn hình chào giúp tạo nhanh bản vẽ mới, mở mẫu thiết kế có sẵn và truy cập file gần đây."
          },
          {
            "name": "CorelDRAW Graphics Suite",
            "role": "Hệ sinh thái gồm CorelDRAW (vector), Corel PHOTO-PAINT (bitmap), Corel Font Manager (quản lý font)."
          },
          {
            "name": "Workspace Switcher",
            "role": "Chuyển đổi giao diện làm việc giữa Default, Lite, Illustration, Page Layout và Touch."
          }
        ],
        "steps": [
          "Khởi động CorelDRAW (hoặc mở CorelDRAW Lab trên CodeHub để thực hành ngay trên trình duyệt không cần cài đặt).",
          "Quan sát 4 nhóm ứng dụng lớn: Nhận diện thương hiệu (Logo, Namecard), Quảng cáo in ấn (Poster, Standee, Bảng hiệu), Bao bì khuôn bế (Hộp giấy, Tem nhãn), Gia công kỹ thuật (Cắt decal, khắc Laser).",
          "Mở một mẫu thiết kế vector có sẵn trong thư viện và thử phóng to lên 800% để quan sát độ sắc nét của đường nét vector.",
          "Kiểm tra chế độ hiển thị Wireframe (Khung dây) để thấy cấu trúc toán học ẩn sau các mảng màu đồ họa."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + N",
            "action": "Tạo tài liệu thiết kế mới",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + O",
            "action": "Mở tệp bản vẽ có sẵn",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F9",
            "action": "Xem toàn màn hình (Full-Screen Preview)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Shift + F9",
            "action": "Chuyển nhanh giữa chế độ xem Enhanced và Wireframe",
            "version": "CorelDRAW 2019 – 2024"
          }
        ],
        "realExample": "Thiết kế biển hiệu quán cà phê kích thước 4m × 1.2m: Logo và chữ được vẽ hoàn toàn bằng vector trong CorelDRAW giúp xuất file cắt chữ nổi mica bằng máy CNC chuẩn từng milimet và in bạt Hiflex sắc nét ở cự ly gần.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Khảo sát 4 lĩnh vực ứng dụng đồ họa vector",
          "task": "Mở mô phỏng So sánh Vector & Bitmap ngay bên dưới, phóng to lên 800% để quan sát sự khác biệt cạnh biên, sau đó mở CorelDRAW Lab và tạo một khung bảng hiệu tỉ lệ 4:1 gồm nền navy và dòng chữ tên thương hiệu."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Lập sơ đồ quy trình sản xuất ấn phẩm in ấn",
          "task": "Trong CorelDRAW Lab, dựng sơ đồ quy trình 5 bước (Ý tưởng → Phác thảo vector → Phối màu CMYK → Kiểm tra Bleed/Font → Xuất PDF/SVG in ấn) bằng các khối hình chữ nhật bo góc, mũi tên và bộ màu thống nhất."
        },
        "commonErrors": [
          {
            "err": "Nhầm lẫn dùng CorelDRAW để chỉnh sửa ảnh chân dung phức tạp thay vì phần mềm xử lý ảnh bitmap.",
            "fix": "Dùng CorelDRAW cho bố cục, logo, chữ, khuôn bế vector; xử lý hậu kỳ ảnh chụp bằng phần mềm bitmap rồi mới Import vào."
          },
          {
            "err": "Thiết kế biển quảng cáo lớn nhưng nhúng ảnh chụp độ phân giải thấp tải từ mạng.",
            "fix": "Vẽ lại logo/biểu tượng sang dạng vector bằng công cụ vẽ hoặc PowerTRACE để không vỡ hình khi phóng lớn."
          }
        ],
        "summary": "CorelDRAW là công cụ đồ họa vector mạnh mẽ, lý tưởng cho thiết kế logo, ấn phẩm quảng cáo, bao bì và gia công cắt CNC/decal nhờ khả năng co giãn vô hạn không mất nét và thao tác trực quan theo kích thước thực.",
        "quiz": [
          {
            "q": "CorelDRAW là phần mềm chuyên dụng cho loại đồ họa nào?",
            "opts": [
              "Đồ họa vector",
              "Biên tập video 3D",
              "Lập trình cơ sở dữ liệu",
              "Chỉnh sửa âm thanh"
            ],
            "ans": 0,
            "exp": "CorelDRAW là phần mềm thiết kế đồ họa vector hàng đầu, xây dựng hình ảnh từ các đối tượng toán học."
          },
          {
            "q": "Ưu điểm nổi bật nhất của sản phẩm thiết kế vector trong CorelDRAW khi phóng to làm bảng hiệu 5 mét là gì?",
            "opts": [
              "Đường nét vẫn sắc nét, không bị vỡ hạt",
              "Dung lượng file tăng gấp 100 lần",
              "Tự động biến thành ảnh chụp 3D",
              "Bắt buộc phải tăng DPI lên 1200"
            ],
            "ans": 0,
            "exp": "Đồ họa vector tính toán lại đường cong theo toán học ở mọi mức phóng to nên luôn sắc nét tuyệt đối."
          },
          {
            "q": "Phím tắt nào dùng để xem trước bản thiết kế toàn màn hình trong CorelDRAW (2021–2024)?",
            "opts": [
              "F9",
              "F1",
              "F5",
              "Ctrl + F2"
            ],
            "ans": 0,
            "exp": "Phím F9 mở chế độ Full-Screen Preview giúp kiểm tra bố cục không bị vướng thanh công cụ."
          },
          {
            "q": "Lĩnh vực nào sau đây thường xuyên sử dụng CorelDRAW tại Việt Nam?",
            "opts": [
              "Thiết kế quảng cáo, cắt decal, in ấn bao bì và logo",
              "Viết nhân hệ điều hành",
              "Kế toán kiểm toán doanh nghiệp",
              "Mô phỏng cơ học chất lỏng"
            ],
            "ans": 0,
            "exp": "CorelDRAW rất phổ biến trong ngành in ấn, quảng cáo, cắt chữ CNC/decal và nhận diện thương hiệu."
          },
          {
            "q": "Trong bộ CorelDRAW Graphics Suite, ứng dụng nào chuyên xử lý ảnh bitmap?",
            "opts": [
              "Corel PHOTO-PAINT",
              "Corel Font Manager",
              "Corel CAPTURE",
              "Corel Website Creator"
            ],
            "ans": 0,
            "exp": "Corel PHOTO-PAINT đi kèm bộ Graphics Suite chuyên đảm nhiệm xử lý ảnh điểm ảnh (bitmap)."
          },
          {
            "q": "Chế độ xem Wireframe trong CorelDRAW giúp người thiết kế làm gì?",
            "opts": [
              "Hiển thị khung đường nét toán học ẩn dưới các lớp màu",
              "Tự động đổ bóng cho toàn bộ hình",
              "Chuyển file sang định dạng MP4",
              "Khóa toàn bộ Layer"
            ],
            "ans": 0,
            "exp": "Wireframe ẩn màu tô và hiệu ứng, chỉ hiển thị đường khung vector giúp dễ chọn đối tượng bị che khuất."
          },
          {
            "q": "Phím tắt tạo tài liệu mới trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + N",
              "Ctrl + M",
              "Alt + N",
              "Shift + N"
            ],
            "ans": 0,
            "exp": "Ctrl + N là phím tắt tiêu chuẩn tạo mới tài liệu (New Document)."
          },
          {
            "q": "Vì sao các xưởng cắt CNC và máy khắc Laser ưa chuộng bản vẽ vector từ CorelDRAW?",
            "opts": [
              "Đầu cắt đọc trực tiếp đường dẫn vector theo tọa độ chính xác",
              "Máy CNC chỉ đọc được ảnh JPG",
              "CorelDRAW tự động pha màu sơn",
              "File vector có màu sáng hơn"
            ],
            "ans": 0,
            "exp": "Máy cắt CNC/Laser và máy cắt decal di chuyển dao theo đường path vector có tọa độ và kích thước mm chính xác."
          },
          {
            "q": "Khi nào KHÔNG nên cố gắng vẽ lại bằng CorelDRAW mà nên giữ nguyên dạng ảnh chụp?",
            "opts": [
              "Ảnh chân dung nghệ thuật hoặc phong cảnh có hàng triệu sắc độ chuyển tiếp",
              "Logo hình học 2 màu",
              "Biểu tượng mũi tên chỉ dẫn",
              "Khung viền tem nhãn"
            ],
            "ans": 0,
            "exp": "Ảnh chụp tự nhiên có chi tiết màu phức tạp phù hợp với định dạng bitmap hơn là vẽ lại toàn bộ bằng vector."
          },
          {
            "q": "Phím tắt mở một tệp bản vẽ có sẵn trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + O",
              "Ctrl + P",
              "Ctrl + K",
              "Ctrl + L"
            ],
            "ans": 0,
            "exp": "Ctrl + O (Open) dùng để mở tệp thiết kế hiện có trên máy tính."
          }
        ]
      },
      {
        "id": 2,
        "title": "Bài 2. Phân biệt đồ họa vector và đồ họa bitmap",
        "simId": "sim-vector-vs-bitmap",
        "diagramId": "cd-l02-vector-bitmap",
        "objectives": [
          "Phân biệt chính xác bản chất cấu tạo của đồ họa vector (toán học) và đồ họa bitmap/raster (lưới pixel).",
          "Hiểu các thông số độ phân giải PPI/DPI và ảnh hưởng của phép phóng to lên hai loại đồ họa.",
          "Biết lựa chọn đúng định dạng tệp (SVG, PDF, EPS so với PNG, JPG, TIFF) cho từng mục đích web hay in ấn."
        ],
        "coreTheory": [
          "Đồ họa Vector được tạo thành từ các điểm neo (Nodes), đoạn thẳng và đường cong Bézier mô tả bởi phương trình toán học. Đặc tính cốt lõi: độc lập độ phân giải (Resolution-Independent), phóng to/thu nhỏ không bao giờ bị răng cưa, dung lượng gọn nhẹ cho logo, biểu tượng và typography.",
          "Đồ họa Bitmap (Raster) là ma trận các ô vuông nhỏ gọi là điểm ảnh (Pixel), mỗi pixel mang một giá trị màu nhất định. Chất lượng bitmap phụ thuộc vào kích thước điểm ảnh (Width × Height px) và mật độ điểm ảnh (PPI – Pixels Per Inch / DPI – Dots Per Inch). Khi phóng to vượt quá 100%, các pixel bị kéo giãn gây hiện tượng vỡ hạt (pixelation) và răng cưa.",
          "Quy chuẩn độ phân giải trong nghề: 72–96 PPI cho hiển thị màn hình web/mạng xã hội; 300 DPI chuẩn in ấn chất lượng cao (danh thiếp, tờ rơi, bao bì); 100–150 DPI cho in bạt khổ lớn nhìn từ xa."
        ],
        "tools": [
          {
            "name": "Zoom Tool (Z)",
            "role": "Phóng to đối tượng lên 400%–1600% để kiểm chứng độ sắc nét giữa đối tượng vector và ảnh bitmap nhúng."
          },
          {
            "name": "View → Wireframe / Enhanced",
            "role": "Kiểm tra nhanh đối tượng nào là đường vector thật và đối tượng nào là khung ảnh bitmap."
          },
          {
            "name": "Bitmaps → Convert to Bitmap",
            "role": "Chuyển đổi một chiều đối tượng vector sang ảnh bitmap có độ phân giải DPI tùy chọn."
          }
        ],
        "steps": [
          "Sử dụng mô phỏng So sánh Vector & Bitmap ở dưới, kéo thanh trượt độ phóng đại từ 100% lên 1200%.",
          "Quan sát cạnh cong của hình tròn và chữ: bên Vector luôn mượt tuyệt đối, bên Bitmap hiện rõ các ô vuông pixel răng cưa.",
          "So sánh bảng định dạng file: SVG/EPS/AI/PDF vector dùng lưu gốc thiết kế; PNG hỗ trợ nền trong suốt; JPG nén nhỏ gọn cho ảnh chụp nhưng không có nền trong suốt.",
          "Thực hành phân loại 5 tài nguyên thiết kế thực tế xem loại nào nên lưu Vector, loại nào dùng Bitmap."
        ],
        "shortcuts": [
          {
            "key": "Z",
            "action": "Chọn công cụ phóng to/thu nhỏ (Zoom Tool)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F2",
            "action": "Phóng to một lần (One-shot Zoom In)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F3",
            "action": "Thu nhỏ vùng nhìn (Zoom Out)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F4",
            "action": "Hiển thị vừa khít toàn bộ đối tượng (Zoom to All Objects)",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Khi khách hàng gửi logo dạng ảnh JPG kích thước 300×300 px để in phông nền sự kiện 5m × 3m, người thiết kế phải đồ lại (redraw) thành vector trong CorelDRAW trước khi in để logo không bị mờ nhòe như ô gạch.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Kiểm chứng độ sắc nét Vector vs Bitmap",
          "task": "Dùng mô phỏng bên dưới để so sánh ở mức phóng 100%, 400%, 1000%, ghi lại nhận xét về cạnh đường tròn và nét chữ ở cả 2 chế độ."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tính toán kích thước pixel chuẩn in 300 DPI",
          "task": "Thiết kế một tấm danh thiếp 90mm × 55mm trong CorelDRAW Lab, xuất cả 2 định dạng SVG (vector) và PNG (bitmap), mở lại phóng to 600% trên trình duyệt để đối chiếu độ mịn."
        },
        "commonErrors": [
          {
            "err": "Đổi đuôi file ảnh .jpg thành .svg hoặc lưu ảnh chụp vào PDF rồi tưởng đó là file vector.",
            "fix": "Đổi đuôi hay nhúng ảnh vào PDF không biến pixel thành vector; phải vẽ bằng đường nét vector hoặc dùng PowerTRACE."
          },
          {
            "err": "Xuất ảnh in ấn ở 72 DPI khiến bản in bị mờ nhòe chữ nhỏ.",
            "fix": "Luôn kiểm tra độ phân giải xuất bitmap ≥ 300 DPI cho ấn phẩm cầm tay, hoặc giữ chữ dạng vector khi xuất PDF."
          }
        ],
        "summary": "Vector dựa trên toán học nên sắc nét ở mọi kích thước (phù hợp logo, chữ, khuôn bế); Bitmap dựa trên lưới pixel nên giàu sắc độ (phù hợp ảnh chụp) nhưng sẽ vỡ hạt khi phóng lớn vượt độ phân giải gốc.",
        "quiz": [
          {
            "q": "Đơn vị cấu tạo cơ bản của hình ảnh Bitmap (Raster) là gì?",
            "opts": [
              "Điểm ảnh (Pixel)",
              "Đường cong Bézier",
              "Điểm neo (Node)",
              "Khung dây (Wireframe)"
            ],
            "ans": 0,
            "exp": "Ảnh bitmap được tạo nên từ lưới các ô vuông điểm ảnh gọi là pixel."
          },
          {
            "q": "Độ phân giải tiêu chuẩn cho ấn phẩm in offset cầm tay (danh thiếp, tờ rơi, brochure) là bao nhiêu?",
            "opts": [
              "300 DPI",
              "72 DPI",
              "36 DPI",
              "10 DPI"
            ],
            "ans": 0,
            "exp": "300 DPI đảm bảo mắt thường không nhìn thấy hạt điểm ảnh khi cầm ấn phẩm ở khoảng cách đọc gần."
          },
          {
            "q": "Định dạng tệp nào sau đây lưu trữ đồ họa vector chuẩn web mở và chỉnh sửa được đường nét?",
            "opts": [
              "SVG",
              "JPG",
              "BMP",
              "GIF"
            ],
            "ans": 0,
            "exp": "SVG (Scalable Vector Graphics) là chuẩn đồ họa vector mở chạy mượt trên mọi trình duyệt và phần mềm đồ họa."
          },
          {
            "q": "Khi phóng to một hình ảnh Bitmap lên 800%, hiện tượng gì xảy ra ở đường biên?",
            "opts": [
              "Xuất hiện răng cưa và vỡ hạt (pixelation)",
              "Đường biên tự động sắc nét hơn",
              "Ảnh tự chuyển sang hệ màu CMYK",
              "Dung lượng tệp giảm một nửa"
            ],
            "ans": 0,
            "exp": "Phóng to bitmap làm các ô pixel bị kéo lớn, tạo bậc thang răng cưa ở đường chéo và đường cong."
          },
          {
            "q": "Phím tắt F4 trong CorelDRAW có chức năng gì?",
            "opts": [
              "Thu phóng vừa khít tất cả đối tượng đang có trên trang",
              "Xóa tất cả đối tượng",
              "Lưu tệp dưới dạng PNG",
              "Mở bảng màu CMYK"
            ],
            "ans": 0,
            "exp": "F4 (Zoom to All Objects) giúp nhìn bao quát toàn bộ đối tượng thiết kế trên bản vẽ."
          },
          {
            "q": "Định dạng ảnh bitmap nào hỗ trợ nền trong suốt (Alpha Channel) phổ biến khi xuất từ CorelDRAW Lab?",
            "opts": [
              "PNG",
              "JPG",
              "BMP 8-bit",
              "TXT"
            ],
            "ans": 0,
            "exp": "PNG hỗ trợ kênh độ trong suốt (Alpha), còn JPG không lưu nền trong suốt."
          },
          {
            "q": "Loại thiết kế nào BẮT BUỘC ưu tiên định dạng Vector để dùng đa kích thước?",
            "opts": [
              "Logo nhận diện thương hiệu",
              "Ảnh chụp phong cảnh hoàng hôn",
              "Ảnh chụp sản phẩm bằng máy ảnh DSLR",
              "Ảnh chân dung thẻ"
            ],
            "ans": 0,
            "exp": "Logo phải in từ cây bút bi 1cm cho đến biển hiệu 10m nên bắt buộc thiết kế ở dạng vector."
          },
          {
            "q": "Phím tắt F3 trong CorelDRAW thực hiện lệnh nào?",
            "opts": [
              "Thu nhỏ khung nhìn (Zoom Out)",
              "Phóng to 1000%",
              "Chuyển sang Text Tool",
              "Nhân bản đối tượng"
            ],
            "ans": 0,
            "exp": "F3 thu nhỏ mức hiển thị xuống một bậc mỗi lần nhấn."
          },
          {
            "q": "Khẳng định nào sau đây ĐÚNG về dung lượng tệp của một logo hình học đơn giản?",
            "opts": [
              "File vector thường nhẹ hơn nhiều so với file bitmap 300 DPI khổ lớn",
              "File vector luôn nặng hàng trăm MB",
              "File vector và bitmap luôn có dung lượng bằng nhau",
              "File vector không thể lưu màu sắc"
            ],
            "ans": 0,
            "exp": "Vector chỉ lưu tọa độ vài điểm neo và công thức màu, trong khi bitmap phải lưu màu từng pixel."
          },
          {
            "q": "PPI trong thiết kế số là viết tắt của cụm từ nào?",
            "opts": [
              "Pixels Per Inch",
              "Points Per Image",
              "Paths Per Index",
              "Print Page Info"
            ],
            "ans": 0,
            "exp": "PPI (Pixels Per Inch) biểu thị mật độ điểm ảnh trên mỗi inch chiều dài màn hình."
          }
        ]
      },
      {
        "id": 3,
        "title": "Bài 3. Làm quen với giao diện CorelDRAW",
        "simId": "sim-logo-layout",
        "diagramId": "cd-l03-interface",
        "objectives": [
          "Nhận diện đầy đủ các thành phần chính trên giao diện CorelDRAW: Menu Bar, Standard Bar, Property Bar, Toolbox, Color Palette, Dockers, Rulers và Status Bar.",
          "Hiểu cơ chế biến đổi ngữ cảnh của Property Bar khi chọn từng công cụ hoặc đối tượng khác nhau.",
          "Biết cách bật/tắt thước đo, lưới, đường gióng (Guidelines) và tùy chỉnh không gian làm việc gọn gàng."
        ],
        "coreTheory": [
          "Giao diện CorelDRAW được tổ chức khoa học xung quanh Vùng trang vẽ (Drawing Page) nằm ở trung tâm và Vùng bàn làm việc mở rộng (Desktop/Pasteboard) bao quanh — nơi bạn có thể đặt tạm các bản nháp mà không bị in ra.",
          "Thanh thuộc tính ngữ cảnh (Property Bar) nằm ngay dưới thanh Standard Bar là \"trái tim điều khiển\" của CorelDRAW: khi bạn chọn Rectangle Tool nó hiện ô bo góc; khi chọn Text Tool nó hiện font chữ và cỡ chữ; khi không chọn gì nó hiện khổ giấy và đơn vị đo.",
          "Bên trái là hộp công cụ (Toolbox) phân nhóm theo mũi tên góc dưới nhỏ (Flyout); bên phải là Bảng màu nhanh (Color Palette) và khu vực Dockers (Objects/Layers, Properties, Align & Distribute); dưới cùng là Thanh quản lý trang (Document Navigator) và Thanh trạng thái (Status Bar) báo màu tô/viền của đối tượng đang chọn."
        ],
        "tools": [
          {
            "name": "Toolbox (Thanh công cụ trái)",
            "role": "Chứa toàn bộ công cụ vẽ, chọn, chỉnh sửa, tô màu và hiệu ứng."
          },
          {
            "name": "Property Bar (Thanh thuộc tính)",
            "role": "Hiển thị thông số động theo công cụ hoặc đối tượng đang được chọn."
          },
          {
            "name": "Color Palette (Bảng màu)",
            "role": "Click chuột trái để tô màu nền (Fill), click chuột phải để tô màu viền (Outline)."
          },
          {
            "name": "Dockers (Bảng neo phải)",
            "role": "Mở rộng bảng Objects/Layer, Properties, Transformations, Color Styles."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab và đối chiếu từng vùng: Thanh công cụ trái, Thanh thuộc tính trên, Thước đo ngang/dọc, Trang vẽ trung tâm, Bảng màu & Layer bên phải.",
          "Thử chọn lần lượt Pick Tool, Rectangle Tool, Text Tool và quan sát các thông số thay đổi tương ứng trên Thanh thuộc tính.",
          "Kéo chuột từ thanh thước đo ngang hoặc dọc vào trang vẽ để tạo đường gióng (Guideline) căn lề bố cục.",
          "Thử nhấn phím Shift + F4 (hoặc nút Fit Page) để đưa toàn bộ trang giấy về chính giữa màn hình."
        ],
        "shortcuts": [
          {
            "key": "Shift + F4",
            "action": "Thu phóng vừa khít trang giấy (Zoom to Page)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "H",
            "action": "Công cụ bàn tay di chuyển vùng nhìn (Pan Tool)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Alt + Enter",
            "action": "Mở bảng Properties (Thuộc tính đối tượng)",
            "version": "CorelDRAW 2019 – 2024"
          },
          {
            "key": "Ctrl + Shift + D",
            "action": "Mở/bật lưới hoặc hộp thoại thiết lập nhanh (tùy phiên bản)",
            "version": "CorelDRAW 2020 – 2024"
          }
        ],
        "realExample": "Khi dàn trang một tờ rơi A4 hai mặt, nhà thiết kế đặt thêm 2 trang (Page 1, Page 2) ở Document Navigator dưới đáy, đặt ảnh tài nguyên ở vùng Pasteboard bên ngoài lề giấy và kéo 4 đường Guideline cách mép 10mm làm lề an toàn.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thiết lập không gian làm việc tiêu chuẩn",
          "task": "Mở CorelDRAW Lab, bật Thước đo (Rulers), bật Lưới (Grid), thêm 2 đường gióng đứng và ngang chia trang thành 4 phần bằng nhau, rồi đặt một hình tròn đúng tâm giao điểm."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Dựng khung bố cục lưới 3 cột bằng đường gióng",
          "task": "Trong CorelDRAW Lab, sử dụng đường gióng và bảng tọa độ (X, Y) để chia khung thiết kế thành lưới 3 cột đều nhau (có khoảng cách gutter 20px), đặt 3 thẻ nội dung thẳng hàng chính xác."
        },
        "commonErrors": [
          {
            "err": "Vô tình tắt mất hộp công cụ hoặc bảng màu và không biết cách hiện lại.",
            "fix": "Vào Window → Toolbars / Color Palettes để bật lại, hoặc giữ phím F8 khi khởi động CorelDRAW để khôi phục giao diện mặc định."
          },
          {
            "err": "Để quên đối tượng ở ngoài vùng trang giấy (Desktop) rồi thắc mắc vì sao khi xuất PDF không thấy.",
            "fix": "Mọi đối tượng muốn in hoặc xuất trang phải nằm gọn trong khung trang vẽ (Drawing Page)."
          }
        ],
        "summary": "Nắm vững bố cục giao diện CorelDRAW — đặc biệt là Property Bar biến đổi theo ngữ cảnh, quy tắc click trái tô Fill / click phải tô Outline và thước đo/đường gióng — giúp tăng tốc độ thiết kế gấp nhiều lần.",
        "quiz": [
          {
            "q": "Trong CorelDRAW, để tô màu nền (Fill) nhanh từ bảng màu bên phải, người dùng thao tác chuột như thế nào?",
            "opts": [
              "Click chuột trái vào ô màu",
              "Click chuột phải vào ô màu",
              "Lăn con lăn chuột",
              "Nhấn giữ nút giữa chuột"
            ],
            "ans": 0,
            "exp": "Quy tắc kinh điển của CorelDRAW: chuột trái tô Fill (màu nền), chuột phải tô Outline (màu viền)."
          },
          {
            "q": "Để tô màu đường viền (Outline) nhanh từ bảng màu trong CorelDRAW, ta dùng thao tác nào?",
            "opts": [
              "Click chuột phải vào ô màu",
              "Click chuột trái vào ô màu",
              "Nhấp đúp chuột trái",
              "Kéo ô màu ra ngoài màn hình"
            ],
            "ans": 0,
            "exp": "Click chuột phải vào một ô màu trên Color Palette sẽ đổi màu đường viền của đối tượng đang chọn."
          },
          {
            "q": "Thanh nào tự động thay đổi các tùy chọn hiển thị tùy theo công cụ hoặc đối tượng đang được chọn?",
            "opts": [
              "Property Bar",
              "Title Bar",
              "Menu Bar",
              "Taskbar Windows"
            ],
            "ans": 0,
            "exp": "Property Bar hiển thị các thông số động phù hợp đúng ngữ cảnh công cụ/đối tượng hiện tại."
          },
          {
            "q": "Vùng trắng nằm bên ngoài khung trang giấy (Drawing Page) trong CorelDRAW có tác dụng gì?",
            "opts": [
              "Đặt tạm đối tượng nháp mà không bị in ra trang giấy",
              "Tự động xóa mọi hình kéo ra ngoài",
              "Chỉ dùng để hiển thị lỗi",
              "Không thể đặt đối tượng nào lên đó"
            ],
            "ans": 0,
            "exp": "Vùng Desktop/Pasteboard là bàn làm việc phụ cực tiện để giữ bản nháp, bảng màu tham khảo."
          },
          {
            "q": "Để tạo nhanh một đường gióng (Guideline) căn chỉnh trên trang vẽ, ta thao tác thế nào?",
            "opts": [
              "Kéo chuột từ thanh thước đo (Ruler) vào trang vẽ",
              "Nhấn Delete hai lần",
              "Click chuột phải vào thanh tiêu đề",
              "Nhấn Ctrl + Q"
            ],
            "ans": 0,
            "exp": "Kéo từ thước ngang tạo đường gióng ngang, kéo từ thước dọc tạo đường gióng dọc."
          },
          {
            "q": "Phím tắt thu phóng vừa khít toàn bộ trang giấy vào màn hình là gì?",
            "opts": [
              "Shift + F4",
              "Ctrl + F4",
              "Alt + F4",
              "F1"
            ],
            "ans": 0,
            "exp": "Shift + F4 (Zoom to Page) đưa toàn bộ trang thiết kế vào giữa khung nhìn."
          },
          {
            "q": "Ký hiệu mũi tên tam giác nhỏ ở góc dưới bên phải một biểu tượng trong Toolbox cho biết điều gì?",
            "opts": [
              "Bên trong còn ẩn một nhóm công cụ mở rộng (Flyout)",
              "Công cụ đó bị lỗi",
              "Công cụ đó chỉ dùng cho bản trả phí",
              "Công cụ đang bị khóa"
            ],
            "ans": 0,
            "exp": "Nhấn giữ chuột vào biểu tượng có tam giác nhỏ sẽ xổ ra menu Flyout chứa các công cụ liên quan."
          },
          {
            "q": "Khu vực nào hiển thị danh sách trang (Page 1, Page 2...) để chuyển trang hoặc thêm trang mới?",
            "opts": [
              "Document Navigator ở góc dưới bên trái",
              "Color Palette bên phải",
              "Menu Help",
              "Thanh tiêu đề cửa sổ"
            ],
            "ans": 0,
            "exp": "Document Navigator nằm ở góc dưới bên trái khung vẽ cho phép thêm, xóa, đổi tên và chuyển trang."
          },
          {
            "q": "Cách nhanh nhất để khôi phục giao diện CorelDRAW về mặc định ban đầu khi lỡ kéo lộn xộn là gì?",
            "opts": [
              "Giữ phím F8 ngay khi khởi động lại CorelDRAW",
              "Cài lại Windows",
              "Nhấn Ctrl + A rồi Delete",
              "Tắt màn hình máy tính"
            ],
            "ans": 0,
            "exp": "Nhấn giữ phím F8 lúc khởi động CorelDRAW mở hộp thoại Reset Workspace về mặc định."
          },
          {
            "q": "Công cụ Pan (bàn tay) giúp di chuyển vùng nhìn bản vẽ có phím tắt là gì?",
            "opts": [
              "H",
              "P",
              "R",
              "T"
            ],
            "ans": 0,
            "exp": "Phím H chọn công cụ Pan Tool (hoặc nhấn giữ con lăn chuột giữa để pan nhanh bất cứ lúc nào)."
          }
        ]
      },
      {
        "id": 4,
        "title": "Bài 4. Tạo tài liệu mới, lưu và quản lý bản thiết kế",
        "simId": "sim-color-rgb-cmyk",
        "diagramId": "cd-l04-document-setup",
        "objectives": [
          "Thiết lập chính xác thông số khi tạo tài liệu mới: tên file, khổ giấy, đơn vị đo (mm/cm/px), hướng trang, số trang, hệ màu và độ phân giải.",
          "Phân biệt thời điểm chọn hệ màu CMYK (in ấn) và RGB (hiển thị kỹ thuật số).",
          "Nắm quy tắc đặt tên tệp, quản lý phiên bản lưu trữ, Auto-Backup và cách xuất tệp trao đổi an toàn."
        ],
        "coreTheory": [
          "Thiết lập đúng ngay từ hộp thoại Create a New Document giúp tránh sai lệch màu sắc và kích thước ở khâu in ấn: Chọn Primary Color Mode là CMYK cho mọi ấn phẩm in (danh thiếp, poster in, bao bì) và RGB cho ấn phẩm xem trên màn hình (banner web, bài đăng mạng xã hội, giao diện).",
          "Đơn vị đo nên chọn milimet (mm) cho ấn phẩm nhỏ (danh thiếp 90×55mm, A4 210×297mm), centimet/mét (cm/m) cho bảng hiệu khổ lớn, và pixel (px) cho banner kỹ thuật số (ví dụ 1920×1080 px hoặc 1200×628 px).",
          "Quản lý bản thiết kế chuyên nghiệp yêu cầu đặt tên không dấu theo chuẩn: [DuAn]_[LoaiAnPham]_[KichThuoc]_[HeMau]_[Ngay_PhienBan] (ví dụ: CodeHub_Poster_A3_CMYK_v02). Luôn bật sao lưu tự động (Auto-Backup) và lưu kèm một bản nguồn (JSON/SVG/file gốc) tách biệt với bản xuất in."
        ],
        "tools": [
          {
            "name": "Create a New Document (Ctrl + N)",
            "role": "Cài đặt khổ giấy, hướng dọc/ngang, số trang, hệ màu chính và Rendering Resolution."
          },
          {
            "name": "Save / Save As (Ctrl + S / Ctrl + Shift + S)",
            "role": "Lưu bản vẽ gốc và lưu thành phiên bản mới tránh ghi đè dữ liệu."
          },
          {
            "name": "Page Setup",
            "role": "Điều chỉnh kích thước trang, bật chế độ Bleed (tràn lề) và thêm khung viền trang."
          }
        ],
        "steps": [
          "Nhấn Ctrl + N (hoặc chọn kích thước trang trong CorelDRAW Lab), chọn Preset A4 (210 × 297 mm) hoặc kích thước tùy biến.",
          "Chọn đơn vị mm cho in ấn (CMYK, 300 DPI) hoặc px cho banner số (RGB, 96–150 DPI).",
          "Thực hành lưu bản thiết kế về máy dưới dạng tệp dự án (.json trong CorelDRAW Lab) và mở lại để kiểm tra tính toàn vẹn của mọi đối tượng.",
          "Xuất thử sản phẩm ra định dạng SVG (vector) và PNG (ảnh xem trước) vào thư mục phân loại rõ ràng."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + N",
            "action": "Mở hộp thoại tạo tài liệu mới",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + S",
            "action": "Lưu tài liệu hiện tại",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + S",
            "action": "Lưu thành bản sao mới (Save As)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + E",
            "action": "Xuất tệp sang định dạng khác (Export)",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế banner Facebook kích thước 1200 × 628 px (đơn vị pixels, hệ màu RGB) khác hoàn toàn với thiết kế tờ rơi A5 148 × 210 mm (đơn vị mm, hệ màu CMYK, 300 DPI, chừa tràn lề 3mm).",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo, lưu và mở lại dự án thiết kế",
          "task": "Trong CorelDRAW Lab, tạo một bản vẽ gồm 3 đối tượng cơ bản, nhấn Lưu JSON tải về máy, nhấn Xóa trang, sau đó nhấn Mở JSON để khôi phục nguyên vẹn bản vẽ."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Chuẩn hóa bộ thông số cho 3 loại ấn phẩm",
          "task": "Lập bảng thiết kế ngay trong CorelDRAW Lab hiển thị đủ 3 khung kích thước tỉ lệ của: Danh thiếp (90×55mm CMYK), Poster A3 (297×420mm CMYK), và Banner Web (1200×628px RGB) kèm nhãn ghi chú."
        },
        "commonErrors": [
          {
            "err": "Quên nhấn Ctrl + S trong nhiều giờ dẫn đến mất toàn bộ bài làm khi mất điện hoặc treo máy.",
            "fix": "Rèn thói quen nhấn Ctrl + S sau mỗi 5–10 phút và bật Auto-Backup; trong CorelDRAW Lab bản vẽ được tự động lưu tạm vào trình duyệt."
          },
          {
            "err": "Lưu file phiên bản CorelDRAW mới nhất gửi cho nhà in đang dùng bản cũ nên không mở được.",
            "fix": "Kiểm tra phiên bản máy nhà in hoặc xuất sang PDF/X chuẩn in ấn (đã Convert text to curves) để đảm bảo tương thích 100%."
          }
        ],
        "summary": "Khởi tạo tài liệu đúng đơn vị đo, đúng kích thước và đúng hệ màu (CMYK in ấn / RGB màn hình), kết hợp quy tắc đặt tên khoa học và lưu phiên bản định kỳ là nền tảng làm việc chuyên nghiệp.",
        "quiz": [
          {
            "q": "Khi tạo tài liệu để thiết kế danh thiếp mang đi in offset, nên chọn Primary Color Mode nào?",
            "opts": [
              "CMYK",
              "RGB",
              "Grayscale 2-bit",
              "HSV"
            ],
            "ans": 0,
            "exp": "Máy in sử dụng 4 hệ mực Cyan, Magenta, Yellow, Key (Black) nên phải thiết kế theo hệ màu CMYK."
          },
          {
            "q": "Đơn vị đo chuẩn nhất khi thiết kế banner đăng Facebook hoặc website là gì?",
            "opts": [
              "Pixels (px)",
              "Meters (m)",
              "Kilometers (km)",
              "Feet (ft)"
            ],
            "ans": 0,
            "exp": "Màn hình hiển thị đo kích thước theo điểm ảnh (pixels)."
          },
          {
            "q": "Kích thước tiêu chuẩn của khổ giấy A4 là bao nhiêu milimet?",
            "opts": [
              "210 × 297 mm",
              "297 × 420 mm",
              "148 × 210 mm",
              "100 × 200 mm"
            ],
            "ans": 0,
            "exp": "Theo chuẩn ISO 216, khổ giấy A4 có kích thước chính xác 210 × 297 mm."
          },
          {
            "q": "Phím tắt xuất bản thiết kế (Export) sang PNG, JPG, SVG, PDF trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + E",
              "Ctrl + I",
              "Ctrl + W",
              "Ctrl + B"
            ],
            "ans": 0,
            "exp": "Ctrl + E mở hộp thoại Export; còn Ctrl + I dùng để Import (nhập file vào)."
          },
          {
            "q": "Phím tắt lưu thành một bản sao với tên khác (Save As) là gì?",
            "opts": [
              "Ctrl + Shift + S",
              "Ctrl + Alt + S",
              "Shift + S",
              "Alt + S"
            ],
            "ans": 0,
            "exp": "Ctrl + Shift + S mở hộp thoại Save As để tạo phiên bản mới mà không ghi đè bản cũ."
          },
          {
            "q": "Trong hộp thoại New Document, thông số Rendering Resolution (thường đặt 300 dpi) ảnh hưởng chủ yếu đến điều gì?",
            "opts": [
              "Độ nét của các hiệu ứng bitmap như đổ bóng (Drop Shadow), làm mờ",
              "Số lượng Layer tối đa",
              "Tốc độ gõ bàn phím",
              "Số trang tối đa của file"
            ],
            "ans": 0,
            "exp": "Rendering Resolution quyết định độ phân giải khi CorelDRAW dựng các hiệu ứng dạng bitmap như Drop Shadow hoặc Blur."
          },
          {
            "q": "Quy tắc đặt tên file thiết kế nào sau đây chuyên nghiệp và tránh lỗi hệ thống nhất?",
            "opts": [
              "CodeHub_Poster_A3_CMYK_v02",
              "bài thiết kế cuối cùng chốt thật rồi!!!",
              "Untitled-1",
              "new file (2) copy final"
            ],
            "ans": 0,
            "exp": "Tên không dấu, không ký tự đặc biệt, ghi rõ tên dự án, loại ấn phẩm, kích thước, hệ màu và phiên bản giúp quản lý và chuyển giao in ấn không lỗi."
          },
          {
            "q": "Khi chuyển bản thiết kế từ nhà thiết kế sang xưởng in, giải pháp nào tránh rủi ro nhà in dùng phiên bản phần mềm cũ hơn?",
            "opts": [
              "Xuất PDF chuẩn in (hoặc lưu hạ phiên bản phù hợp theo yêu cầu xưởng in)",
              "Chụp màn hình gửi qua tin nhắn",
              "Đổi tên đuôi file thành .txt",
              "Chỉ gửi mỗi mã màu HEX"
            ],
            "ans": 0,
            "exp": "Xuất PDF/X chuẩn in (đã chuyển chữ sang đường cong) đảm bảo hiển thị chính xác trên mọi hệ thống in."
          },
          {
            "q": "Trong CorelDRAW Lab của CodeHub, định dạng nào dùng để lưu lại toàn bộ cấu trúc đối tượng chỉnh sửa được trên thiết bị?",
            "opts": [
              "Tệp dự án JSON (.json) và đồ họa vector SVG (.svg)",
              "Tệp thực thi .exe",
              "Tệp nén âm thanh .mp3",
              "Tệp bảng tính .xlsx"
            ],
            "ans": 0,
            "exp": "CorelDRAW Lab lưu dự án dưới dạng .json có thể mở lại chỉnh sửa toàn bộ đối tượng và xuất chuẩn .svg/.png/.jpg."
          },
          {
            "q": "Chế độ Page Orientation gồm hai hướng trang nào?",
            "opts": [
              "Portrait (Dọc) và Landscape (Ngang)",
              "Left và Right",
              "Top và Bottom",
              "Vector và Bitmap"
            ],
            "ans": 0,
            "exp": "Portrait là trang giấy dựng dọc (ví dụ poster đứng), Landscape là trang nằm ngang (ví dụ danh thiếp ngang)."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 1 – Tổng quan về CorelDRAW",
      "questions": [
        {
          "q": "Điểm khác biệt cốt lõi nhất giữa đồ họa Vector và đồ họa Bitmap là gì?",
          "opts": [
            "Vector dùng công thức toán học nên phóng to không vỡ; Bitmap dùng lưới pixel nên phóng lớn sẽ vỡ hạt",
            "Vector không thể tô màu gradient",
            "Bitmap chỉ hiển thị trắng đen",
            "Vector chỉ mở được trên điện thoại"
          ],
          "ans": 0,
          "exp": "Bản chất toán học giúp vector độc lập độ phân giải, trong khi bitmap cố định theo số lượng pixel."
        },
        {
          "q": "Trong CorelDRAW, nhấn chuột trái vào ô màu xanh lá trên Color Palette và nhấn chuột phải vào ô màu đen sẽ tạo kết quả gì cho hình đang chọn?",
          "opts": [
            "Nền màu xanh lá, đường viền màu đen",
            "Nền màu đen, đường viền màu xanh lá",
            "Cả nền và viền đều màu đen",
            "Xóa mất hình đang chọn"
          ],
          "ans": 0,
          "exp": "Chuột trái = Fill (nền), chuột phải = Outline (viền)."
        },
        {
          "q": "Để thiết kế tờ rơi A5 (148×210mm) gửi nhà in offset, bộ thông số khởi tạo chuẩn là gì?",
          "opts": [
            "Đơn vị mm, Hệ màu CMYK, 300 DPI",
            "Đơn vị px, Hệ màu RGB, 72 DPI",
            "Đơn vị inch, Hệ màu RGB, 72 DPI",
            "Đơn vị mm, Hệ màu RGB, 96 DPI"
          ],
          "ans": 0,
          "exp": "Ấn phẩm in cầm tay chuẩn luôn sử dụng mm, CMYK và độ phân giải hiệu ứng/ảnh 300 DPI."
        },
        {
          "q": "Tổ hợp phím nào đưa toàn bộ trang giấy vào vừa khít giữa màn hình làm việc?",
          "opts": [
            "Shift + F4",
            "Ctrl + N",
            "F9",
            "Ctrl + E"
          ],
          "ans": 0,
          "exp": "Shift + F4 là lệnh Zoom to Page."
        },
        {
          "q": "Phím tắt F9 trong CorelDRAW dùng để làm gì?",
          "opts": [
            "Xem trước toàn màn hình (Full-Screen Preview)",
            "Xuất file sang SVG",
            "Bật lưới tọa độ",
            "Khôi phục giao diện mặc định"
          ],
          "ans": 0,
          "exp": "F9 giúp kiểm tra toàn bộ bản thiết kế ở chế độ toàn màn hình."
        }
      ]
    }
  },
  {
    "id": 2,
    "title": "Chương 2. Công cụ vẽ hình cơ bản",
    "desc": "Làm chủ Pick Tool và bộ công cụ tạo hình học chuẩn: Hình chữ nhật, hình vuông, hình tròn, ellipse, đa giác và ngôi sao.",
    "lessons": [
      {
        "id": 5,
        "title": "Bài 5. Pick Tool – Chọn và điều chỉnh đối tượng",
        "simId": "sim-transform",
        "diagramId": "cd-l05-pick-tool",
        "objectives": [
          "Sử dụng thành thạo Pick Tool (chọn đơn, chọn nhiều bằng Shift, quét khung Marquee, chọn lồng bằng Alt).",
          "Phân biệt 2 trạng thái tay nắm (Selection Handles): 8 nút đen co giãn và 8 mũi tên xoay/làm nghiêng.",
          "Hiểu vai trò tâm xoay (Rotation Center) khi xoay và thao tác nhanh bằng phím Spacebar."
        ],
        "coreTheory": [
          "Pick Tool (biểu tượng mũi tên trên cùng Toolbox) là công cụ được sử dụng nhiều nhất trong CorelDRAW. Chỉ cần nhấn phím Spacebar khi đang dùng bất kỳ công cụ vẽ nào (trừ khi đang gõ chữ trong Text Tool), bạn sẽ chuyển tức thì về Pick Tool và nhấn Spacebar lần nữa để quay lại công cụ trước đó.",
          "Nhấp chuột lần 1 vào đối tượng sẽ hiện 8 ô vuông đen (Resize Handles) để kéo thay đổi kích thước (kéo góc giữ đúng tỉ lệ, kéo cạnh làm dãn một chiều). Nhấp chuột lần 2 vào đối tượng đang chọn sẽ chuyển sang 4 mũi tên cong ở góc (Rotate – Xoay) và 4 mũi tên hai đầu ở cạnh (Skew – Làm nghiêng), kèm tâm xoay hình tròn ở giữa.",
          "Chọn nhiều đối tượng: giữ phím Shift và nhấp lần lượt từng đối tượng, hoặc kéo khung chọn (Marquee Select) bao trọn các đối tượng. Mẹo hay: giữ phím Alt trong lúc kéo khung chọn sẽ chọn tất cả đối tượng chỉ cần chạm vào khung chọn."
        ],
        "tools": [
          {
            "name": "Pick Tool (Spacebar)",
            "role": "Chọn, di chuyển, co giãn, xoay và làm nghiêng đối tượng."
          },
          {
            "name": "Freehand Pick Tool",
            "role": "Khoanh vùng chọn tự do theo đường cong không đều."
          },
          {
            "name": "Free Transform Tool",
            "role": "Xoay, lật, co giãn và nghiêng tự do quanh một điểm bất kỳ."
          }
        ],
        "steps": [
          "Vẽ 3 hình khác nhau trong CorelDRAW Lab rồi chuyển về Pick Tool (phím V hoặc Spacebar).",
          "Click 1 lần vào hình chữ nhật để kéo các nút góc thay đổi kích thước; giữ Shift khi kéo góc để co giãn đồng tâm.",
          "Click lần 2 (hoặc xoay bằng tay nắm xoay trên đỉnh hình) để xoay 45°; thử thay đổi góc quay chính xác trên thanh thuộc tính.",
          "Giữ Shift chọn đồng thời nhiều đối tượng và di chuyển cả cụm cùng lúc."
        ],
        "shortcuts": [
          {
            "key": "Spacebar",
            "action": "Chuyển nhanh qua lại giữa công cụ đang dùng và Pick Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + A",
            "action": "Chọn toàn bộ đối tượng trên trang hiện tại",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Tab / Shift + Tab",
            "action": "Chuyển vùng chọn lần lượt sang đối tượng tiếp theo / trước đó",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Esc",
            "action": "Bỏ chọn tất cả đối tượng",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Khi sắp xếp 6 icon dịch vụ trên một tờ rơi, dùng Alt + kéo khung chọn cắt ngang hàng icon giúp chọn nhanh cả 6 icon mà không vô tình chọn luôn khung nền phía sau.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thực hành chọn, co giãn và xoay đối tượng",
          "task": "Mở mô phỏng Biến đổi hình học bên dưới, điều chỉnh góc xoay 30°, nghiêng X = 15°, co giãn tỉ lệ 1.2x và quan sát sự thay đổi tọa độ ma trận."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tạo hoa văn cánh quạt bằng dời tâm xoay",
          "task": "Trong CorelDRAW Lab, vẽ một hình elip thon dài, nhân bản và xoay lần lượt các góc 0°, 45°, 90°, 135° quanh cùng một tâm để tạo bông hoa 8 cánh cân xứng."
        },
        "commonErrors": [
          {
            "err": "Kéo nhầm tay nắm cạnh giữa khi co giãn ảnh chụp hoặc logo khiến hình bị méo bẹt.",
            "fix": "Luôn kéo từ 4 tay nắm góc để bảo toàn tỉ lệ gốc (Aspect Ratio), hoặc khóa biểu tượng ổ khóa Lock Ratio trên thanh thuộc tính."
          },
          {
            "err": "Không thể chọn được đối tượng nhỏ nằm dưới một đối tượng lớn che phủ.",
            "fix": "Nhấn giữ phím Alt và click liên tiếp vào vị trí đó để chọn xuyên qua các lớp phía trên (Digging), hoặc chọn trực tiếp trong bảng Layer/Objects."
          }
        ],
        "summary": "Pick Tool đảm nhiệm toàn bộ thao tác chọn, di chuyển, co giãn, xoay và nghiêng. Ghi nhớ Spacebar chuyển nhanh, kéo góc giữ tỉ lệ, Alt để chọn xuyên lớp hoặc chạm khung.",
        "quiz": [
          {
            "q": "Phím tắt nhanh nhất để chuyển đổi qua lại giữa công cụ vẽ hiện tại và Pick Tool (khi không gõ văn bản) là gì?",
            "opts": [
              "Spacebar (Phím cách)",
              "Backspace",
              "Caps Lock",
              "F12"
            ],
            "ans": 0,
            "exp": "Phím Spacebar giúp chuyển tức thì về Pick Tool và bấm lần nữa để trở lại công cụ vẽ trước đó."
          },
          {
            "q": "Nhấp chuột lần thứ HAI vào một đối tượng đang được chọn bằng Pick Tool sẽ xuất hiện gì?",
            "opts": [
              "Các mũi tên xoay (Rotate), mũi tên làm nghiêng (Skew) và tâm xoay",
              "Hộp thoại lưu tệp",
              "Bảng chỉnh font chữ",
              "Tự động xóa đối tượng"
            ],
            "ans": 0,
            "exp": "Lần click 1 hiện nút Resize; lần click 2 chuyển sang chế độ Rotate & Skew kèm tâm xoay."
          },
          {
            "q": "Để chọn đồng thời nhiều đối tượng rời rạc bằng cách click từng hình, ta giữ phím nào?",
            "opts": [
              "Shift",
              "Ctrl",
              "Esc",
              "F4"
            ],
            "ans": 0,
            "exp": "Giữ phím Shift và click từng đối tượng sẽ cộng dồn vào vùng chọn."
          },
          {
            "q": "Khi kéo khung chọn bằng Pick Tool, giữ thêm phím Alt sẽ tạo ra hiệu ứng gì?",
            "opts": [
              "Chọn tất cả đối tượng chỉ cần bị khung chọn chạm qua",
              "Chỉ chọn đối tượng màu đỏ",
              "Tự động xóa đối tượng",
              "Khóa trang giấy"
            ],
            "ans": 0,
            "exp": "Mặc định phải bao trọn đối tượng mới chọn được; giữ Alt chỉ cần chạm vào đối tượng là chọn."
          },
          {
            "q": "Để tránh làm méo tỉ lệ của logo khi dùng Pick Tool kéo thay đổi kích thước, ta nên kéo từ đâu?",
            "opts": [
              "Một trong 4 tay nắm ở 4 góc",
              "Tay nắm ở giữa cạnh trên",
              "Tay nắm ở giữa cạnh trái",
              "Tâm xoay ở giữa"
            ],
            "ans": 0,
            "exp": "Kéo từ 4 tay nắm góc giữ nguyên tỉ lệ rộng : cao (Aspect Ratio) của đối tượng."
          },
          {
            "q": "Khi di chuyển đối tượng bằng Pick Tool, giữ phím Ctrl có tác dụng gì?",
            "opts": [
              "Ràng buộc di chuyển thẳng theo trục ngang hoặc trục dọc",
              "Tự động thu nhỏ hình đi một nửa",
              "Tô màu ngẫu nhiên",
              "Ẩn đối tượng"
            ],
            "ans": 0,
            "exp": "Phím Ctrl khóa góc di chuyển theo phương ngang/dọc (Constrain) giúp không bị lệch hàng."
          },
          {
            "q": "Làm thế nào để chọn một đối tượng nằm khuất phía dưới một hình khác mà không cần di chuyển hình trên?",
            "opts": [
              "Giữ phím Alt và click chuột tại vị trí đó (hoặc chọn trong Docker Objects)",
              "Nhấn Delete hình bên trên",
              "Phóng to lên 2000%",
              "Khởi động lại phần mềm"
            ],
            "ans": 0,
            "exp": "Giữ Alt + click cho phép chọn xuyên xuống các đối tượng bị che khuất bên dưới."
          },
          {
            "q": "Phím Tab khi đang dùng Pick Tool có công dụng gì?",
            "opts": [
              "Chuyển chọn lần lượt qua từng đối tượng theo thứ tự vẽ",
              "Tạo thêm trang mới",
              "Bật chế độ toàn màn hình",
              "Tắt màu viền"
            ],
            "ans": 0,
            "exp": "Tab (và Shift + Tab ngược lại) duyệt chọn từng đối tượng trên trang rất hữu ích khi có nhiều hình chồng nhau."
          },
          {
            "q": "Phím nào dùng để hủy bỏ toàn bộ vùng đang chọn?",
            "opts": [
              "Esc",
              "Enter",
              "F5",
              "Ctrl + G"
            ],
            "ans": 0,
            "exp": "Nhấn Esc (hoặc click ra vùng trống) sẽ bỏ chọn toàn bộ đối tượng."
          },
          {
            "q": "Khi kéo tay nắm góc để phóng to đối tượng, giữ thêm phím Shift sẽ làm gì?",
            "opts": [
              "Phóng to/thu nhỏ đối xứng từ tâm ra ngoài",
              "Làm nghiêng đối tượng 45 độ",
              "Chuyển thành hình tròn",
              "Nhân đôi đối tượng"
            ],
            "ans": 0,
            "exp": "Giữ Shift giúp đối tượng co giãn đồng tâm giữ nguyên vị trí trung tâm."
          }
        ]
      },
      {
        "id": 6,
        "title": "Bài 6. Rectangle Tool – Vẽ hình chữ nhật và hình vuông",
        "simId": "sim-outline-pen",
        "diagramId": "cd-l06-rectangle",
        "objectives": [
          "Vẽ thành thạo hình chữ nhật, hình vuông chuẩn (giữ Ctrl), vẽ từ tâm (giữ Shift) và hình chữ nhật 3 điểm (3-Point Rectangle).",
          "Bo góc linh hoạt với 3 kiểu góc: Round (bo tròn), Scalloped (lõm vào), Chamfered (vát chéo) và cơ chế khóa/mở khóa 4 góc độc lập.",
          "Ứng dụng thủ thuật nhấp đúp Rectangle Tool để tạo nhanh khung viền vừa khít trang giấy."
        ],
        "coreTheory": [
          "Rectangle Tool (phím tắt F6) là công cụ cơ bản nhất để tạo khung nền, nút bấm, danh thiếp, khung ảnh, thẻ thông tin và các khối hình học kiến trúc. Giữ Ctrl khi kéo chuột tạo hình vuông hoàn hảo; giữ Shift kéo từ tâm ra ngoài; giữ đồng thời Ctrl + Shift tạo hình vuông tỏa đều từ tâm.",
          "Điểm cực mạnh của CorelDRAW là khả năng bo góc trực tiếp mà không cần chuyển sang đường cong: trên Property Bar bạn có thể chọn 3 kiểu góc (Round Corner – bo tròn, Scalloped Corner – khoét lõm cung tròn cổ điển, Chamfered Corner – vát góc phẳng) và bật/tắt nút ổ khóa (Edit Corners Together) để bo cùng lúc cả 4 góc hoặc bo riêng từng góc tạo hình chiếc lá, thẻ tag.",
          "Thủ thuật chuyên nghiệp: nhấp đúp chuột trái vào biểu tượng Rectangle Tool trên Toolbox sẽ tự động sinh ra một hình chữ nhật có kích thước khớp chính xác 100% với khổ trang giấy hiện tại — cực nhanh khi tạo màu nền trang!"
        ],
        "tools": [
          {
            "name": "Rectangle Tool (F6)",
            "role": "Vẽ hình chữ nhật và hình vuông thông thường."
          },
          {
            "name": "3-Point Rectangle Tool",
            "role": "Kéo cạnh đáy nghiêng một góc bất kỳ rồi kéo chiều cao tạo hình chữ nhật nghiêng."
          },
          {
            "name": "Corner Radius Controls",
            "role": "Nhập bán kính bo 4 góc và chọn kiểu góc Round / Scalloped / Chamfered."
          }
        ],
        "steps": [
          "Chọn Rectangle Tool (phím F6 trong CorelDRAW hoặc phím R trong CorelDRAW Lab).",
          "Vẽ 1 hình chữ nhật tự do, 1 hình vuông (giữ Ctrl/Shift), và nhập kích thước chính xác 200 × 120 px trên thanh thuộc tính.",
          "Tăng thông số Corner Radius (Bo góc) lên 24px để biến thành nút CTA hiện đại.",
          "Thử dùng Shape Tool kéo một góc của hình chữ nhật để thấy góc bo trực quan theo thao tác chuột."
        ],
        "shortcuts": [
          {
            "key": "F6",
            "action": "Chọn công cụ Rectangle Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Kéo chuột",
            "action": "Vẽ hình vuông có 4 cạnh bằng nhau tuyệt đối",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Shift + Kéo chuột",
            "action": "Vẽ hình chữ nhật tỏa đều từ tâm",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Nhấp đúp Rectangle Tool",
            "action": "Tạo ngay hình chữ nhật vừa khít trang giấy",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế nút \"Đăng ký ngay\" và thẻ sản phẩm trên poster tuyển sinh: dùng hình chữ nhật 260×64 px, bo góc 32 px (tạo dạng viên thuốc Pill button), tô màu chuyển sắc xanh ngọc và đổ bóng nhẹ.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Vẽ 4 biến thể hình chữ nhật bo góc",
          "task": "Trong CorelDRAW Lab, tạo 4 hình chữ nhật kích thước 160×100 px với bán kính bo góc lần lượt 0px, 12px, 28px và 50px, tô màu sắc và độ dày viền khác nhau."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế khung thiệp cổ điển và thẻ thành viên",
          "task": "Trong CorelDRAW Lab, dựng mẫu thẻ học viên kích thước 340×210 px bo góc 18px gồm dải băng tiêu đề xanh navy, khung ảnh đại diện vuông bo góc và 3 dòng thông tin thẳng hàng."
        },
        "commonErrors": [
          {
            "err": "Bo góc hình chữ nhật rồi kéo dãn chiều ngang khiến góc bo bị méo thành hình bầu dục thay vì cung tròn đều.",
            "fix": "Bật tùy chọn Scale Corners hoặc chỉ bo góc sau khi đã chốt kích thước cuối cùng của hình chữ nhật."
          },
          {
            "err": "Muốn bo riêng 2 góc đối diện để tạo hình chiếc lá nhưng cả 4 góc cứ bo theo nhau.",
            "fix": "Nhấp mở biểu tượng ổ khóa (Edit Corners Together) trên Property Bar trước khi nhập giá trị từng góc."
          }
        ],
        "summary": "Rectangle Tool (F6) hỗ trợ vẽ vuông (Ctrl), vẽ từ tâm (Shift), tạo nền vừa trang bằng nhấp đúp biểu tượng và bo 3 kiểu góc cực kỳ linh hoạt ngay trên Property Bar.",
        "quiz": [
          {
            "q": "Phím tắt chọn công cụ Rectangle Tool trong CorelDRAW (X7–2024) là gì?",
            "opts": [
              "F6",
              "F7",
              "F8",
              "F5"
            ],
            "ans": 0,
            "exp": "F6 chọn Rectangle Tool; F7 là Ellipse Tool; F8 là Text Tool; F5 là Freehand Tool."
          },
          {
            "q": "Khi đang dùng Rectangle Tool, giữ phím nào trong lúc kéo chuột để vẽ hình vuông chuẩn?",
            "opts": [
              "Ctrl",
              "Alt",
              "Tab",
              "Esc"
            ],
            "ans": 0,
            "exp": "Trong CorelDRAW, giữ Ctrl khóa tỉ lệ 1:1 tạo hình vuông chuẩn (khác với Illustrator dùng Shift)."
          },
          {
            "q": "Nhấp đúp chuột trái vào biểu tượng Rectangle Tool trên Toolbox sẽ tạo ra điều gì?",
            "opts": [
              "Một hình chữ nhật khớp chính xác 100% kích thước trang giấy hiện tại",
              "Xóa tất cả hình chữ nhật trên trang",
              "Mở trang web Corel",
              "Chuyển trang sang khổ A3"
            ],
            "ans": 0,
            "exp": "Đây là thủ thuật cực nhanh trong CorelDRAW để tạo khung nền hoặc viền trang giấy."
          },
          {
            "q": "Ba kiểu bo góc chuẩn có sẵn cho hình chữ nhật trong CorelDRAW là gì?",
            "opts": [
              "Round (Bo tròn), Scalloped (Lõm cung), Chamfered (Vát phẳng)",
              "Bold, Italic, Underline",
              "Linear, Radial, Conical",
              "RGB, CMYK, LAB"
            ],
            "ans": 0,
            "exp": "Property Bar của Rectangle Tool cung cấp sẵn 3 kiểu góc Round, Scalloped và Chamfered."
          },
          {
            "q": "Để chỉ bo tròn góc trên-trái và góc dưới-phải (tạo hình chiếc lá) mà giữ vuông 2 góc còn lại, ta cần làm gì?",
            "opts": [
              "Mở biểu tượng ổ khóa Edit Corners Together trên Property Bar",
              "Nhấn Ctrl + Z",
              "Chuyển hệ màu sang RGB",
              "Tắt thước đo"
            ],
            "ans": 0,
            "exp": "Khi mở khóa Edit Corners Together, 4 ô bán kính góc hoạt động hoàn toàn độc lập."
          },
          {
            "q": "Công cụ 3-Point Rectangle Tool đặc biệt hữu ích trong tình huống nào?",
            "opts": [
              "Vẽ nhanh một hình chữ nhật có cạnh đáy nghiêng theo một đường chéo có sẵn",
              "Vẽ hình tròn",
              "Gõ văn bản đoạn văn",
              "Đổ bóng cho chữ"
            ],
            "ans": 0,
            "exp": "3-Point Rectangle cho phép định nghĩa đường cơ sở nghiêng trước rồi mới kéo chiều cao vuông góc."
          },
          {
            "q": "Giữ đồng thời Ctrl + Shift khi kéo chuột bằng Rectangle Tool sẽ tạo ra hình gì?",
            "opts": [
              "Hình vuông tỏa đều từ tâm điểm nhấp chuột đầu tiên",
              "Hình tam giác đều",
              "Hình elip nằm ngang",
              "Đường cong Bézier"
            ],
            "ans": 0,
            "exp": "Ctrl giữ hình vuông, Shift vẽ từ tâm -> kết hợp tạo hình vuông đồng tâm."
          },
          {
            "q": "Để biến một hình chữ nhật kích thước 200 × 60 px thành nút bấm dạng viên thuốc (hai đầu bán nguyệt mượt), bán kính bo góc nên đặt bằng bao nhiêu?",
            "opts": [
              "30 px (bằng một nửa chiều cao)",
              "2 px",
              "5 px",
              "0 px"
            ],
            "ans": 0,
            "exp": "Bán kính bo góc bằng nửa cạnh ngắn (60/2 = 30px) tạo hai đầu tròn bán nguyệt hoàn hảo."
          },
          {
            "q": "Nếu dùng Shape Tool (F10) kéo một góc của hình chữ nhật chưa Convert to Curves, điều gì xảy ra?",
            "opts": [
              "Cả 4 góc cùng bo tròn mượt đồng thời",
              "Góc đó bị tách rời khỏi hình",
              "Hình chữ nhật biến thành đường thẳng",
              "Màu nền bị xóa"
            ],
            "ans": 0,
            "exp": "Khi còn là đối tượng Rectangle gốc, kéo góc bằng Shape Tool sẽ điều chỉnh bán kính bo góc trực quan."
          },
          {
            "q": "Để bo góc chỉ riêng 1 góc bằng Shape Tool (F10) trên hình chữ nhật gốc, ta giữ phím nào khi kéo góc đó?",
            "opts": [
              "Ctrl (chọn riêng 1 nút góc trước khi kéo)",
              "Alt + F4",
              "Spacebar",
              "F9"
            ],
            "ans": 0,
            "exp": "Click chọn riêng 1 nút góc bằng Shape Tool (hoặc giữ Ctrl) để chỉ bo góc đó."
          }
        ]
      },
      {
        "id": 7,
        "title": "Bài 7. Ellipse Tool – Vẽ hình tròn và hình ellipse",
        "simId": "sim-outline-pen",
        "diagramId": "cd-l07-ellipse",
        "objectives": [
          "Vẽ chuẩn xác hình tròn (giữ Ctrl), hình ellipse và 3-Point Ellipse.",
          "Chuyển đổi linh hoạt giữa 3 trạng thái hình học của Ellipse: Ellipse nguyên, Pie (hình quạt/biểu đồ tròn) và Arc (cung tròn hở).",
          "Điều chỉnh góc bắt đầu, góc kết thúc và đảo chiều cung để thiết kế biểu đồ, đồng hồ và logo tròn."
        ],
        "coreTheory": [
          "Ellipse Tool (phím tắt F7) tạo hình bầu dục và hình tròn (khi giữ phím Ctrl). Tương tự hình chữ nhật, giữ Shift vẽ tỏa từ tâm và Ctrl + Shift vẽ hình tròn tỏa từ tâm.",
          "Một tính năng độc đáo của CorelDRAW là biến hình tròn thành Hình quạt (Pie) hoặc Cung tròn (Arc) chỉ bằng 1 click trên Property Bar (hoặc dùng Shape Tool kéo nút tròn đơn duy nhất trên chu vi): kéo chuột bên TRONG hình tròn tạo hình quạt Pie (khép kín có thể tô màu); kéo chuột bên NGOÀI hình tròn tạo cung tròn Arc (đường hở chỉ có viền).",
          "Nhờ tính năng Pie và Arc nhập chính xác góc độ (0°–360°), nhà thiết kế dễ dàng dựng biểu đồ tròn Infographic, mặt đồng hồ, huy hiệu chữ chạy vòng cung và các logo tối giản dạng chữ C, G, O."
        ],
        "tools": [
          {
            "name": "Ellipse Tool (F7)",
            "role": "Vẽ hình tròn và hình bầu dục chuẩn xác."
          },
          {
            "name": "3-Point Ellipse Tool",
            "role": "Vẽ hình ellipse nghiêng theo trục bất kỳ (rất tiện vẽ hình chiếu trụ/quỹ đạo)."
          },
          {
            "name": "Pie / Arc & Angle Controls",
            "role": "Tạo hình quạt kín hoặc cung tròn hở với góc bắt đầu và kết thúc chính xác."
          }
        ],
        "steps": [
          "Nhấn F7 (hoặc chọn Ellipse Tool trong CorelDRAW Lab), giữ Ctrl/Shift kéo vẽ một hình tròn đường kính 160 px.",
          "Thử sao chép thêm 2 hình tròn đồng tâm có đường kính 120 px và 80 px tạo cấu trúc bia ngắm / huy hiệu.",
          "Trong CorelDRAW, chuyển đổi hình tròn sang chế độ Pie (góc 0° đến 270°) để tạo biểu tượng biểu đồ tròn 75% hoặc nhân vật Pac-Man.",
          "Thử nút Change Direction (Đảo cung) để lấy phần bù 90° còn lại."
        ],
        "shortcuts": [
          {
            "key": "F7",
            "action": "Chọn công cụ Ellipse Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Kéo chuột",
            "action": "Vẽ hình tròn hoàn hảo",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + Kéo",
            "action": "Vẽ hình tròn tỏa đều từ tâm",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F10",
            "action": "Chuyển sang Shape Tool để kéo góc Pie/Arc trực tiếp",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế biểu đồ tròn Infographic 3 phần (50% xanh ngọc, 30% xanh navy, 20% cam): tạo 3 hình tròn trùng tâm, chuyển cả 3 sang chế độ Pie rồi nhập góc lần lượt 0°–180°, 180°–288° và 288°–360°.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo cụm vòng tròn đồng tâm chuẩn tỉ lệ",
          "task": "Trong CorelDRAW Lab, vẽ 3 hình tròn đồng tâm kích thước 220px, 160px, 100px bằng công cụ căn giữa và tô bảng màu chuyển tông từ xanh navy sang xanh ngọc."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế biểu tượng quỹ đạo nguyên tử",
          "task": "Trong CorelDRAW Lab, tạo 1 hạt nhân tròn ở tâm và 3 hình ellipse thon dài xoay các góc 0°, 60°, 120° quanh tâm, tắt màu nền (Fill: None) và giữ viền 3px sáng màu."
        },
        "commonErrors": [
          {
            "err": "Muốn tô màu cho một cung tròn (Arc) nhưng nhấn bảng màu mãi không thấy đổ màu nền.",
            "fix": "Cung Arc là đường hở nên không nhận màu Fill; hãy chuyển sang chế độ Pie (hình quạt khép kín) để tô màu nền."
          },
          {
            "err": "Kéo Shape Tool tạo hình quạt nhưng lại ra cung tròn hở.",
            "fix": "Để tạo Pie (hình quạt kín), phải giữ con trỏ chuột di chuyển bên TRONG chu vi hình tròn; di ra bên ngoài sẽ chuyển sang Arc."
          }
        ],
        "summary": "Ellipse Tool (F7) không chỉ vẽ hình tròn và bầu dục mà còn tạo nhanh hình quạt (Pie) và cung tròn (Arc) theo góc độ chính xác — nền tảng cho biểu đồ, huy hiệu và logo hiện đại.",
        "quiz": [
          {
            "q": "Phím tắt chọn công cụ Ellipse Tool trong CorelDRAW là gì?",
            "opts": [
              "F7",
              "F6",
              "F8",
              "F10"
            ],
            "ans": 0,
            "exp": "F7 là phím tắt chuẩn của Ellipse Tool."
          },
          {
            "q": "Sự khác biệt cơ bản giữa chế độ Pie và Arc của công cụ Ellipse là gì?",
            "opts": [
              "Pie là hình quạt khép kín tô được màu nền; Arc là cung tròn hở chỉ có đường viền",
              "Arc luôn to gấp đôi Pie",
              "Pie không đổi được góc độ",
              "Arc có thể tô gradient nền"
            ],
            "ans": 0,
            "exp": "Pie nối hai đầu mút về tâm tạo đường kín nên tô màu Fill được, còn Arc là đường cong hở."
          },
          {
            "q": "Khi dùng Shape Tool kéo nút trên hình tròn để tạo hình quạt (Pie), ta phải di chuyển con trỏ chuột ở đâu?",
            "opts": [
              "Bên TRONG chu vi hình tròn",
              "Bên NGOÀI chu vi hình tròn",
              "Lên thanh Menu Bar",
              "Vào bảng màu bên phải"
            ],
            "ans": 0,
            "exp": "Kéo chuột phía trong chu vi tạo Pie kín; kéo ra ngoài chu vi tự động chuyển thành cung hở Arc."
          },
          {
            "q": "Để vẽ hình tròn chuẩn (rộng bằng cao) bằng Ellipse Tool trong CorelDRAW, ta giữ phím nào?",
            "opts": [
              "Ctrl",
              "Alt",
              "Spacebar",
              "Tab"
            ],
            "ans": 0,
            "exp": "Phím Ctrl khóa tỉ lệ ngang dọc 1:1 tạo hình tròn đều."
          },
          {
            "q": "Khi thiết kế biểu đồ tròn chia 4 phần bằng nhau bằng chế độ Pie, mỗi phần có góc mở bao nhiêu độ?",
            "opts": [
              "90°",
              "45°",
              "120°",
              "180°"
            ],
            "ans": 0,
            "exp": "360° / 4 = 90° cho mỗi phần tư hình tròn."
          },
          {
            "q": "Công cụ 3-Point Ellipse Tool giúp vẽ nhanh hình nào sau đây?",
            "opts": [
              "Hình bầu dục có trục nghiêng theo một đường chéo xác định trước",
              "Hình vuông 3 cạnh",
              "Hình ngôi sao 5 cánh",
              "Khung văn bản 3 cột"
            ],
            "ans": 0,
            "exp": "3-Point Ellipse định nghĩa đường kính nghiêng trước rồi kéo độ rộng trục còn lại."
          },
          {
            "q": "Muốn tạo một hình bán nguyệt kín (nửa hình tròn có thể tô màu), ta thiết lập chế độ và góc như thế nào?",
            "opts": [
              "Chế độ Pie, góc từ 0° đến 180°",
              "Chế độ Arc, góc từ 0° đến 180°",
              "Chế độ Ellipse, góc 360°",
              "Chế độ Pie, góc 0° đến 90°"
            ],
            "ans": 0,
            "exp": "Pie 0°–180° tạo nửa hình tròn khép kín bằng đường kính."
          },
          {
            "q": "Khi dùng Shape Tool kéo cung tròn trên Ellipse, giữ thêm phím Ctrl sẽ có tác dụng gì?",
            "opts": [
              "Khóa bước nhảy góc theo từng nấc 15° chuẩn xác",
              "Xóa cung tròn",
              "Đổi màu viền sang đỏ",
              "Phóng to hình gấp 3"
            ],
            "ans": 0,
            "exp": "Giữ Ctrl khi kéo góc Pie/Arc giúp bắt dính theo bội số 15° (15°, 30°, 45°, 90°...)."
          },
          {
            "q": "Nút Change Direction trên Property Bar của Pie/Arc có chức năng gì?",
            "opts": [
              "Đảo lấy phần cung bù còn lại (ví dụ từ 90° sang 270°)",
              "Xóa hình tròn",
              "Lật chữ ngược lại",
              "Chuyển sang ảnh bitmap"
            ],
            "ans": 0,
            "exp": "Change Direction đảo ngược phần hiển thị giữa góc trong và góc bù ngoài."
          },
          {
            "q": "Để vẽ hình tròn tỏa đều từ một giao điểm đường gióng đã đánh dấu sẵn, ta giữ tổ hợp phím nào khi kéo chuột?",
            "opts": [
              "Ctrl + Shift",
              "Alt + Tab",
              "Ctrl + Z",
              "Shift + Delete"
            ],
            "ans": 0,
            "exp": "Ctrl giữ dạng tròn đều, Shift lấy điểm nhấp đầu làm tâm."
          }
        ]
      },
      {
        "id": 8,
        "title": "Bài 8. Polygon, Star và các công cụ tạo hình đặc biệt",
        "simId": "sim-boolean-ops",
        "diagramId": "cd-l08-polygon-star",
        "objectives": [
          "Sử dụng nhóm công cụ Polygon (Y), Star, Spiral, Common Shapes (Basic Shapes, Arrow, Flowchart, Banner, Callout) và Graph Paper.",
          "Tùy chỉnh số cạnh/cánh, độ nhọn cánh sao (Sharpness) và dùng Shape Tool biến hóa đa giác thành hoa văn đối xứng cực nhanh.",
          "Ứng dụng đa giác và ngôi sao thiết kế tem khuyến mãi, huy hiệu và họa tiết trang trí."
        ],
        "coreTheory": [
          "Polygon Tool (phím tắt Y) vẽ đa giác đều từ 3 cạnh (tam giác) trở lên (lục giác, bát giác...). Điểm kỳ diệu của Polygon trong CorelDRAW là tính đối xứng động: khi dùng Shape Tool kéo 1 điểm nút bất kỳ của đa giác, TẤT CẢ các cạnh khác sẽ biến đổi đối xứng theo cùng lúc, tạo ra vô số hình ngôi sao, bánh răng, cánh hoa mà không cần vẽ từng cạnh!",
          "Star Tool tạo ngôi sao 5 cánh, 8 cánh, 16 cánh... với hai thông số quan trọng trên Property Bar: Points or Sides (số đỉnh) và Sharpness (độ sắc nhọn góc lõm bên trong). Ngôi sao 20–32 cánh có độ nhọn thấp tạo ngay con dấu tem khuyến mãi (Sale Badge) cực chuẩn.",
          "Ngoài ra nhóm Flyout còn cung cấp Spiral (đường xoắn ốc đối xứng/logarit), Graph Paper (lưới ô vuông chia cột hàng nhanh), Impact Tool (tia sáng truyện tranh) và Common Shapes (hình trái tim, giọt nước, mũi tên, dải ruy-băng, bong bóng thoại có nút đỏ Glyph điều chỉnh hình dáng)."
        ],
        "tools": [
          {
            "name": "Polygon Tool (Y)",
            "role": "Vẽ tam giác, lục giác, bát giác và hoa văn đối xứng động."
          },
          {
            "name": "Star Tool",
            "role": "Vẽ ngôi sao nhiều cánh và con dấu khuyến mãi (Burst/Badge)."
          },
          {
            "name": "Common Shapes (Basic Shapes)",
            "role": "Thư viện hình dựng sẵn: trái tim, mũi tên, ruy-băng, khối lưu đồ, bong bóng thoại."
          },
          {
            "name": "Spiral (A) & Graph Paper (D)",
            "role": "Tạo hình xoắn ốc trang trí và bảng lưới ô đều."
          }
        ],
        "steps": [
          "Trong CorelDRAW Lab, chọn Polygon Tool và đổi số cạnh lần lượt thành 3 (tam giác), 6 (lục giác tổ ong), 8 (bát giác biển báo).",
          "Chọn Star Tool, vẽ ngôi sao 5 cánh chuẩn quốc kỳ và một tem khuyến mãi 12 cánh.",
          "Xếp 6 hình lục giác ghép sát cạnh nhau để tạo họa tiết lưới tổ ong (Honeycomb) hiện đại.",
          "Thử kết hợp Star + Circle bằng các phép toán hình học ở mô phỏng bên dưới để tạo logo huy hiệu."
        ],
        "shortcuts": [
          {
            "key": "Y",
            "action": "Chọn công cụ Polygon Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "A",
            "action": "Chọn công cụ Spiral Tool (Đường xoắn ốc)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "D",
            "action": "Chọn công cụ Graph Paper Tool (Lưới ô vuông)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Kéo",
            "action": "Khóa tỉ lệ đều cho đa giác, ngôi sao và hình đặc biệt",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế tem giảm giá \"SALE 50%\" trên banner thương mại điện tử: dùng Star Tool đặt 16 cánh, độ nhọn Sharpness vừa phải, tô màu đỏ cam nổi bật, lồng thêm vòng tròn viền nét đứt trắng và chữ \"50%\" đậm ở tâm.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo bộ tem nhãn đa giác & ngôi sao",
          "task": "Trong CorelDRAW Lab, tạo 1 tam giác đều, 1 lục giác đều, 1 ngôi sao 5 cánh và 1 tem Sale 10 cánh, ghi nhãn tên từng hình phía dưới."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế huy hiệu câu lạc bộ Tin học lục giác",
          "task": "Trong CorelDRAW Lab, dùng 2 hình lục giác đồng tâm (viền dày màu xanh ngọc, nền xanh navy), đặt 1 ngôi sao 5 cánh phía trên và tên CLB \"CODEHUB CLUB\" ở trung tâm."
        },
        "commonErrors": [
          {
            "err": "Muốn tạo tam giác đều nhưng tìm mãi không thấy công cụ \"Triangle Tool\".",
            "fix": "Trong CorelDRAW, dùng Polygon Tool (phím Y) rồi chỉnh số cạnh (Points or Sides) về 3 và giữ phím Ctrl khi kéo."
          },
          {
            "err": "Bấm Convert to Curves quá sớm cho Polygon nên mất khả năng tăng giảm số cạnh động.",
            "fix": "Luôn chốt số cạnh/cánh sao trước khi Convert to Curves, hoặc giữ lại một bản sao dự phòng bên ngoài trang."
          }
        ],
        "summary": "Polygon (Y), Star và Common Shapes cung cấp kho hình học chuẩn và cơ chế biến hình đối xứng tức thì, giúp thiết kế nhanh tam giác, lục giác tổ ong, bánh răng, huy hiệu và tem khuyến mãi.",
        "quiz": [
          {
            "q": "Phím tắt của công cụ Polygon Tool trong CorelDRAW là gì?",
            "opts": [
              "Y",
              "P",
              "G",
              "S"
            ],
            "ans": 0,
            "exp": "Phím Y chọn Polygon Tool (lưu ý: phím P là căn giữa trang Center to Page)."
          },
          {
            "q": "Để vẽ một hình tam giác đều chuẩn trong CorelDRAW, cách nhanh nhất là gì?",
            "opts": [
              "Chọn Polygon Tool (Y), đặt số cạnh bằng 3 và giữ Ctrl khi kéo chuột",
              "Vẽ 3 hình tròn rồi cắt",
              "Dùng Text Tool gõ chữ A",
              "Dùng Eraser cắt hình vuông"
            ],
            "ans": 0,
            "exp": "Polygon Tool với 3 cạnh kết hợp phím Ctrl tạo tam giác đều chuẩn xác tức thì."
          },
          {
            "q": "Thông số Sharpness của công cụ Star Tool điều chỉnh đặc điểm nào của ngôi sao?",
            "opts": [
              "Độ nhọn/sâu của các góc lõm giữa những cánh sao",
              "Độ dày đường viền",
              "Độ mờ của bóng đổ",
              "Số lượng màu gradient"
            ],
            "ans": 0,
            "exp": "Sharpness càng lớn thì cánh sao càng mảnh và nhọn; Sharpness nhỏ tạo dáng con dấu/bánh răng."
          },
          {
            "q": "Điều gì xảy ra khi dùng Shape Tool (F10) kéo một điểm nút của hình Polygon chưa Convert to Curves?",
            "opts": [
              "Tất cả các cạnh/đỉnh khác biến đổi đối xứng đồng loạt theo cùng lúc",
              "Chỉ đúng 1 đỉnh bị di chuyển còn lại đứng yên",
              "Hình bị xóa ngay lập tức",
              "Hình chuyển sang chữ viết"
            ],
            "ans": 0,
            "exp": "Cơ chế đối xứng động của Polygon giúp tạo nhanh ngôi sao, bông hoa, bánh răng cực kỳ sáng tạo."
          },
          {
            "q": "Phím tắt của công cụ Graph Paper (vẽ nhanh bảng lưới nhiều hàng cột) là gì?",
            "opts": [
              "D",
              "G",
              "L",
              "B"
            ],
            "ans": 0,
            "exp": "Phím D mở Graph Paper Tool; nhớ đặt số cột × số hàng trên Property Bar TRƯỚC khi kéo chuột vẽ."
          },
          {
            "q": "Nút điều khiển hình thoi màu đỏ (Glyph Node) xuất hiện trên các hình Common Shapes (mũi tên, trái tim, ruy-băng) dùng để làm gì?",
            "opts": [
              "Điều chỉnh nhanh tỉ lệ chi tiết đặc trưng (như độ rộng đầu mũi tên, độ cong ruy-băng)",
              "Xóa đối tượng",
              "Đổi sang màu đỏ",
              "Khóa Layer"
            ],
            "ans": 0,
            "exp": "Glyph Node màu đỏ cho phép tinh chỉnh hình dáng chuẩn của các hình dựng sẵn mà không làm hỏng cấu trúc."
          },
          {
            "q": "Để tạo nhanh một con dấu khuyến mãi \"HOT SALE\" nhiều răng cưa đều nhau, công cụ nào phù hợp nhất?",
            "opts": [
              "Star Tool với 16–24 cánh và Sharpness thấp",
              "Freehand Tool vẽ tay từng răng",
              "Text Tool",
              "Zoom Tool"
            ],
            "ans": 0,
            "exp": "Star Tool tăng số đỉnh lên 16–24 và giảm Sharpness tạo tem Sale sắc nét chỉ trong 3 giây."
          },
          {
            "q": "Phím tắt A trong CorelDRAW kích hoạt công cụ nào?",
            "opts": [
              "Spiral Tool (Vẽ đường xoắn ốc)",
              "Align Tool",
              "Artistic Text",
              "Auto Save"
            ],
            "ans": 0,
            "exp": "Phím A chọn công cụ Spiral Tool."
          },
          {
            "q": "Lưới tổ ong hiện đại trong thiết kế công nghệ được tạo từ hình đa giác mấy cạnh?",
            "opts": [
              "6 cạnh (Lục giác đều)",
              "5 cạnh (Ngũ giác)",
              "7 cạnh (Thất giác)",
              "9 cạnh"
            ],
            "ans": 0,
            "exp": "Lục giác đều (6 cạnh) ghép khít hoàn toàn không để lại khe hở trên mặt phẳng."
          },
          {
            "q": "Với công cụ Graph Paper (D), cần thiết lập số dòng và số cột vào thời điểm nào?",
            "opts": [
              "TRƯỚC khi kéo chuột vẽ lưới ra trang giấy",
              "Sau khi đã xuất file PNG",
              "Chỉ thiết lập được sau khi in",
              "Không thể thay đổi số dòng cột"
            ],
            "ans": 0,
            "exp": "Graph Paper sinh ra nhóm các ô chữ nhật ngay lúc kéo vẽ nên phải nhập số hàng × cột trước khi kéo."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 2 – Công cụ vẽ hình cơ bản",
      "questions": [
        {
          "q": "Bộ 3 phím tắt lần lượt cho Rectangle Tool, Ellipse Tool và Polygon Tool trong CorelDRAW là gì?",
          "opts": [
            "F6 – F7 – Y",
            "F1 – F2 – F3",
            "R – E – P",
            "Ctrl+R – Ctrl+E – Ctrl+Y"
          ],
          "ans": 0,
          "exp": "F6 (Rectangle), F7 (Ellipse) và Y (Polygon) là 3 phím tắt kinh điển cần thuộc lòng."
        },
        {
          "q": "Để vẽ hình tròn hoàn hảo tỏa đều từ một tâm điểm cho trước, ta giữ tổ hợp phím nào?",
          "opts": [
            "Ctrl + Shift",
            "Alt + Ctrl",
            "Shift + Space",
            "Tab + Shift"
          ],
          "ans": 0,
          "exp": "Ctrl giữ hình tròn đều, Shift vẽ tỏa từ tâm."
        },
        {
          "q": "Nhấp đúp vào biểu tượng công cụ nào trên Toolbox sẽ tự tạo khung hình vừa khít trang giấy?",
          "opts": [
            "Rectangle Tool (F6)",
            "Ellipse Tool (F7)",
            "Star Tool",
            "Zoom Tool"
          ],
          "ans": 0,
          "exp": "Nhấp đúp Rectangle Tool sinh ra hình chữ nhật khớp 100% kích thước trang vẽ."
        },
        {
          "q": "Muốn tạo biểu đồ hình quạt tô được màu nền từ hình tròn, ta chọn chế độ nào?",
          "opts": [
            "Pie",
            "Arc",
            "Wireframe",
            "Outline"
          ],
          "ans": 0,
          "exp": "Chế độ Pie tạo hình quạt khép kín nên có thể tô màu nền Fill."
        },
        {
          "q": "Phím tắt chuyển nhanh từ công cụ đang vẽ về Pick Tool rồi quay lại công cụ cũ là gì?",
          "opts": [
            "Spacebar",
            "Esc",
            "Enter",
            "F4"
          ],
          "ans": 0,
          "exp": "Spacebar là công tắc chuyển nhanh giữa công cụ hiện tại và Pick Tool."
        }
      ]
    }
  },
  {
    "id": 3,
    "title": "Chương 3. Vẽ đường và đồ họa vector",
    "desc": "Làm chủ kỹ thuật vẽ đường tự do, đường thẳng, đường cong Bézier, Pen Tool, B-Spline và thực hành đồ lại biểu tượng vector chuyên nghiệp.",
    "lessons": [
      {
        "id": 9,
        "title": "Bài 9. Freehand Tool và 2-Point Line",
        "simId": "sim-bezier-editor",
        "diagramId": "cd-l09-freehand-line",
        "objectives": [
          "Sử dụng thành thạo Freehand Tool (F5) để vẽ nét phác thảo tự do và điều chỉnh độ mượt (Freehand Smoothing).",
          "Vẽ đoạn thẳng chính xác, đường nối vuông góc và tiếp tuyến bằng 2-Point Line.",
          "Biết cách khép kín đường hở (Close Curve) để đối tượng có thể tô màu nền."
        ],
        "coreTheory": [
          "Freehand Tool (phím tắt F5) hoạt động giống cây bút chì kỹ thuật số: kéo giữ chuột để vẽ nét cong tự do, hoặc click điểm đầu rồi click điểm cuối để nối một đoạn thẳng. Thông số Freehand Smoothing (0–100) trên Property Bar quyết định mức độ làm trơn đường vẽ tay (đặt khoảng 40–60 giúp nét mượt ít nút thừa).",
          "2-Point Line chuyên tạo các đoạn thẳng cực nhanh bằng cách kéo từ điểm đầu đến điểm cuối. Giữ phím Ctrl trong lúc kéo sẽ khóa góc nghiêng theo từng bội số 15° (0°, 15°, 30°, 45°, 90°...). 2-Point Line còn hỗ trợ 2 chế độ đặc biệt: Perpendicular (vẽ đường vuông góc với cạnh sẵn có) và Tangential (vẽ đường tiếp tuyến với đường cong/đường tròn).",
          "Lưu ý sống còn trong đồ họa vector: một đường vẽ tay chỉ có thể tô màu nền (Fill) khi điểm cuối khép kín trùng vào điểm đầu (Closed Path). Nếu đường bị hở dù chỉ 0.1 mm, lệnh tô màu nền sẽ không có tác dụng."
        ],
        "tools": [
          {
            "name": "Freehand Tool (F5)",
            "role": "Vẽ nét tự do bằng chuột/bảng vẽ và điều chỉnh độ làm mượt."
          },
          {
            "name": "2-Point Line Tool",
            "role": "Vẽ nhanh đoạn thẳng, đường vuông góc và đường tiếp tuyến."
          },
          {
            "name": "Auto-Close Curve",
            "role": "Tự động nối khép kín điểm đầu và điểm cuối của đường hở."
          }
        ],
        "steps": [
          "Chọn Freehand Tool trong CorelDRAW Lab, thử vẽ một chữ ký tay hoặc sóng lượn tự nhiên.",
          "Chọn công cụ Line (2-Point Line), vẽ các đoạn thẳng nằm ngang, thẳng đứng và chéo 45° tạo khung lưới hình học.",
          "Thử vẽ một hình khép kín gồm 4 đoạn nối liên tiếp điểm đầu-cuối, sau đó chọn màu nền để tô.",
          "Chỉnh độ dày viền và kiểu đầu mút tròn (Round Cap) để nét vẽ tay trông mềm mại như bút lông."
        ],
        "shortcuts": [
          {
            "key": "F5",
            "action": "Chọn công cụ Freehand Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Kéo",
            "action": "Khóa góc đường thẳng theo bước 15°",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Shift (khi vẽ Freehand)",
            "action": "Kéo lùi lại để xóa bớt đoạn nét vừa vẽ lỗi",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Double-Click tại nút cuối",
            "action": "Nối tiếp một đoạn mới liên tục từ điểm cuối",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Vẽ bản đồ chỉ đường tối giản cho thiệp mời sự kiện: dùng 2-Point Line vẽ các trục đường thẳng giao nhau vuông góc, kết hợp Freehand vẽ dòng sông uốn lượn với độ dày viền 8pt và đầu nét bo tròn.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Vẽ phác thảo và sơ đồ đường thẳng 15°",
          "task": "Trong CorelDRAW Lab, dùng công cụ Line vẽ một ngôi nhà tối giản bằng các đoạn thẳng ngang, dọc, nghiêng 45°, sau đó dùng Freehand vẽ làn khói uốn lượn từ ống khói."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế bản đồ chỉ đường tối giản",
          "task": "Trong CorelDRAW Lab, dùng 2-Point Line vẽ sơ đồ 4 tuyến phố giao cắt, tạo vòng xuyến bằng Ellipse, thêm biểu tượng ghim vị trí và nhãn tên đường rõ nét."
        },
        "commonErrors": [
          {
            "err": "Vẽ hình bằng Freehand nhìn có vẻ kín nhưng không tô được màu nền.",
            "fix": "Phóng to điểm nối đầu-cuối để kiểm tra khe hở, hoặc nhấn nút Close Curve trên Property Bar để khép kín đường dẫn."
          },
          {
            "err": "Đường vẽ tay bằng chuột bị rung và sinh ra hàng trăm điểm nút lởm chởm.",
            "fix": "Tăng thông số Freehand Smoothing lên 50–70 trước khi vẽ, hoặc chọn đường đã vẽ rồi dùng nút Reduce Nodes trong Shape Tool."
          }
        ],
        "summary": "Freehand Tool (F5) phù hợp nét phác thảo tự nhiên có làm mượt, còn 2-Point Line chuẩn xác cho đường thẳng, đường vuông góc và tiếp tuyến. Luôn đảm bảo khép kín đường dẫn nếu cần tô màu nền.",
        "quiz": [
          {
            "q": "Phím tắt của công cụ Freehand Tool trong CorelDRAW là gì?",
            "opts": [
              "F5",
              "F6",
              "F7",
              "F8"
            ],
            "ans": 0,
            "exp": "F5 chọn Freehand Tool."
          },
          {
            "q": "Thông số Freehand Smoothing trên Property Bar có tác dụng gì?",
            "opts": [
              "Làm trơn đường vẽ tay và giảm bớt các điểm nút rung thừa",
              "Tăng độ dày đường viền",
              "Đổi màu nền sang trắng",
              "Khóa góc 90 độ"
            ],
            "ans": 0,
            "exp": "Freehand Smoothing tự động lọc rung chuột và tối ưu đường cong mượt mà hơn."
          },
          {
            "q": "Vì sao một hình vẽ tự do bằng Freehand đôi khi không thể tô màu nền (Fill)?",
            "opts": [
              "Do điểm đầu và điểm cuối chưa nối khép kín (Open Curve)",
              "Do chưa lưu file",
              "Do dùng màu xanh lá",
              "Do đường viền quá mỏng"
            ],
            "ans": 0,
            "exp": "Trong CorelDRAW mặc định đường hở (Open Curve) không hiển thị màu tô Fill."
          },
          {
            "q": "Khi dùng công cụ 2-Point Line, giữ phím Ctrl khi kéo chuột có tác dụng gì?",
            "opts": [
              "Khóa góc đường thẳng theo từng nấc 15°",
              "Biến đường thẳng thành hình tròn",
              "Nhân đôi đoạn thẳng",
              "Ẩn lưới tọa độ"
            ],
            "ans": 0,
            "exp": "Giữ Ctrl khóa góc chuẩn 0°, 15°, 30°, 45°, 60°, 75°, 90°..."
          },
          {
            "q": "Chế độ Tangential 2-Point Line dùng để vẽ đường thẳng có tính chất gì?",
            "opts": [
              "Tiếp tuyến với một đường cong hoặc đường tròn có sẵn",
              "Song song với mép trang giấy",
              "Đi qua tâm trang giấy",
              "Tạo nét đứt tự động"
            ],
            "ans": 0,
            "exp": "Tangential 2-Point Line bắt dính tiếp điểm mượt mà trên đường cong/hình tròn."
          },
          {
            "q": "Trong lúc đang kéo vẽ Freehand Tool, nếu lỡ tay vẽ lệch một đoạn, ta có thể làm gì ngay mà không cần thả chuột?",
            "opts": [
              "Giữ phím Shift và di chuột lùi lại trên nét vừa vẽ để xóa bớt",
              "Nhấn F9",
              "Tắt phần mềm",
              "Đổi sang Text Tool"
            ],
            "ans": 0,
            "exp": "Giữ Shift + kéo ngược cho phép xóa lùi trực tiếp trên nét Freehand đang vẽ."
          },
          {
            "q": "Chế độ Perpendicular 2-Point Line tạo ra đường thẳng như thế nào?",
            "opts": [
              "Vuông góc (90°) với cạnh của đối tượng có sẵn",
              "Nghiêng 45° so với trục X",
              "Uốn lượn hình sóng sin",
              "Nối tâm hai hình tròn"
            ],
            "ans": 0,
            "exp": "Perpendicular tạo đường vuông góc chính xác từ một cạnh hoặc điểm trên đối tượng."
          },
          {
            "q": "Để nối tiếp một đoạn thẳng mới liên tục từ điểm cuối của đường vừa vẽ bằng Freehand, ta thao tác thế nào?",
            "opts": [
              "Click đúng vào điểm nút cuối cùng (khi con trỏ hiện dấu mũi tên nối) rồi vẽ tiếp",
              "Vẽ ở một trang khác",
              "Nhấn Delete trước",
              "Chuyển sang Zoom Tool"
            ],
            "ans": 0,
            "exp": "Nhấp đúng nút cuối của đường hở giúp nối dài thành một đường liền mạch duy nhất."
          },
          {
            "q": "Lệnh nào giúp tự động nối điểm đầu và điểm cuối của đường hở thành hình kín?",
            "opts": [
              "Close Curve (Auto-Close Curve)",
              "Break Apart",
              "Ungroup",
              "Convert to Bitmap"
            ],
            "ans": 0,
            "exp": "Close Curve đóng kín đường dẫn để có thể đổ màu nền Fill."
          },
          {
            "q": "Nếu muốn tạo nét vẽ tay có hai đầu tròn mềm mại thay vì cắt vuông sắc cạnh, ta chỉnh thuộc tính nào của đường viền?",
            "opts": [
              "Line Caps → Round Cap",
              "Fill → Uniform",
              "Color → CMYK",
              "Page → Landscape"
            ],
            "ans": 0,
            "exp": "Round Cap bo tròn hai đầu mút của đoạn thẳng/đường cong hở."
          }
        ]
      },
      {
        "id": 10,
        "title": "Bài 10. Bézier Tool và Pen Tool",
        "simId": "sim-bezier-editor",
        "diagramId": "cd-l10-bezier-pen",
        "objectives": [
          "Hiểu bản chất toán học trực quan của đường cong Bézier bậc 3 (điểm neo Anchor Node và hai tay nắm điều khiển Control Handles).",
          "Thành thạo kỹ thuật Click (tạo góc nhọn thẳng) và Click + Drag (tạo đường cong mượt) bằng Bézier Tool và Pen Tool.",
          "Phân biệt sự khác nhau giữa Bézier Tool và Pen Tool (chế độ xem trước Preview đoạn cong tiếp theo)."
        ],
        "coreTheory": [
          "Đường cong Bézier là \"linh hồn\" của mọi phần mềm đồ họa vector (CorelDRAW, Illustrator, Inkscape). Một đoạn cong Bézier bậc 3 được xác định bởi 2 điểm neo đầu-cuối (P₀, P₃) và 2 điểm tay nắm điều khiển (P₁, P₂): hướng của tay nắm quyết định hướng tiếp tuyến đường cong đi ra, còn độ dài tay nắm quyết định độ vồng (độ uốn) của cung cong.",
          "Quy tắc vàng khi vẽ bằng Bézier & Pen Tool: (1) Nhấp thả (Click) tạo đỉnh góc nhọn và đoạn thẳng; (2) Nhấp và kéo (Click & Drag) tạo điểm cong có hai tay nắm tiếp tuyến; (3) Dùng ÍT điểm neo nhất có thể — đặt điểm neo tại các cực trị (đỉnh cao nhất, thấp nhất, trái nhất, phải nhất của đường cong) giúp đường cong mượt mà tự nhiên nhất.",
          "Khác biệt thực tế: Bézier Tool không hiện đường xem trước đoạn nối tiếp theo (gọn màn hình cho người lão luyện), còn Pen Tool bật chế độ Preview Mode hiển thị trực tiếp hình dạng đường cong sắp tạo trước khi bạn nhấp chuột (rất trực quan cho người mới học và khi đồ lại logo). Nhấn giữ phím C khi đang kéo tay nắm giúp bẻ gãy góc (Cusp) ngay tức thì."
        ],
        "tools": [
          {
            "name": "Bézier Tool",
            "role": "Đặt từng điểm neo và kéo tay nắm điều khiển tạo đường cong chính xác."
          },
          {
            "name": "Pen Tool",
            "role": "Tương tự Bézier nhưng có xem trước đường cong (Preview) và tự động thêm/xóa nút khi di chuột lên nét."
          },
          {
            "name": "Double-Click / Esc",
            "role": "Kết thúc một đường hở mà không khép kín."
          }
        ],
        "steps": [
          "Mở mô phỏng Đường cong Bézier ngay bên dưới: kéo thử 2 điểm neo xanh (P0, P3) và 2 tay nắm cam (C1, C2) để cảm nhận quy luật uốn cong.",
          "Chuyển sang CorelDRAW Lab, chọn công cụ Bézier hoặc Pen Tool.",
          "Tập vẽ hình giọt nước chỉ với ĐÚNG 2 điểm neo (1 điểm nhọn ở đỉnh trên, 1 điểm cong mượt ở đáy dưới).",
          "Tập vẽ hình trái tim đối xứng chỉ với 4 điểm neo (đỉnh lõm trên, 2 cực biên trái/phải, đỉnh nhọn dưới)."
        ],
        "shortcuts": [
          {
            "key": "Click (không kéo)",
            "action": "Tạo đỉnh góc nhọn (đoạn thẳng)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Click + Kéo chuột",
            "action": "Tạo điểm cong mượt có tay nắm tiếp tuyến",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "C (khi đang kéo tay nắm)",
            "action": "Bẻ gãy tay nắm tạo điểm góc nhọn (Cusp Node)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Esc / Double-Click",
            "action": "Kết thúc vẽ đường hở Pen/Bézier",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Đồ lại biểu tượng chiếc lá logo thương hiệu trà sạch bằng Pen Tool: chỉ cần 2 điểm neo ở cuống và ngọn lá, kéo tay nắm tạo độ cong căng tròn hai bên mép lá giúp đường nét tinh tế tuyệt đối ở mọi tỉ lệ phóng to.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Làm chủ tay nắm đường cong Bézier",
          "task": "Sử dụng mô phỏng Bézier bên dưới: điều chỉnh hai tay nắm C1, C2 để tạo lần lượt (1) hình vòm cầu đối xứng, (2) đường chữ S mềm mại và (3) đường vòng xoắn."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Vẽ biểu tượng giọt nước và chiếc lá bằng Pen Tool",
          "task": "Trong CorelDRAW Lab, dùng Pen/Bézier Tool vẽ một hình giọt nước và một chiếc lá khép kín, tô gradient xanh ngọc – xanh lá và thêm đường gân lá mảnh ở giữa."
        },
        "commonErrors": [
          {
            "err": "Đặt quá nhiều điểm neo chi chít dọc theo một cung cong khiến đường vẽ bị gấp khúc, gồ ghề.",
            "fix": "Áp dụng nguyên tắc đặt điểm neo tại các điểm cực trị (đỉnh 12h, 3h, 6h, 9h) và dùng độ dài tay nắm thay vì thêm nhiều nút."
          },
          {
            "err": "Tay nắm kéo quá dài khiến đoạn cong tiếp theo bị vòng ngược tạo nút thắt (Loop).",
            "fix": "Rút ngắn tay nắm hướng đi tiếp bằng cách nhấn phím C (hoặc Alt+Click điểm neo trong Pen Tool) để thu hồi hoặc bẻ hướng tay nắm."
          }
        ],
        "summary": "Bézier Tool và Pen Tool là công cụ quan trọng nhất của người thiết kế đồ họa vector. Bí quyết thành công là đặt ít điểm neo tại các cực trị, hiểu rõ hướng & độ dài tay nắm, và biết bẻ góc (Cusp) đúng lúc.",
        "quiz": [
          {
            "q": "Một đoạn đường cong Bézier bậc 3 được xác định bởi những thành phần nào?",
            "opts": [
              "2 điểm neo đầu-cuối và 2 tay nắm điều khiển tiếp tuyến",
              "100 điểm ảnh pixel",
              "1 hình vuông và 1 hình tròn",
              "Chỉ 1 điểm duy nhất"
            ],
            "ans": 0,
            "exp": "Đường cong Bézier bậc 3 gồm 2 điểm neo (Anchor) và 2 điểm điều khiển (Control Handles)."
          },
          {
            "q": "Ưu điểm nổi bật của Pen Tool so với Bézier Tool cho người mới học là gì?",
            "opts": [
              "Hiển thị xem trước (Preview) hình dạng đoạn cong trước khi nhấp chuột đặt điểm tiếp theo",
              "Tự động tô màu cầu vồng",
              "Không cần dùng chuột",
              "Tự động tạo chữ 3D"
            ],
            "ans": 0,
            "exp": "Pen Tool có chế độ Preview Mode giúp nhìn trước đường cong sắp tạo nên rất dễ kiểm soát."
          },
          {
            "q": "Khi vẽ bằng Pen Tool, thao tác Click thả chuột (không kéo) sẽ tạo ra gì?",
            "opts": [
              "Một điểm góc nhọn nối bằng đoạn thẳng",
              "Một hình tròn hoàn hảo",
              "Một đường cong chữ S",
              "Xóa điểm trước đó"
            ],
            "ans": 0,
            "exp": "Click không kéo tạo đỉnh thẳng; Click & Drag tạo điểm cong có tay nắm."
          },
          {
            "q": "Độ dài của tay nắm điều khiển (Control Handle) quyết định đặc điểm nào của đường cong Bézier?",
            "opts": [
              "Độ vồng (độ uốn sâu) của đường cong về phía tay nắm đó",
              "Màu sắc của đường viền",
              "Độ phân giải DPI",
              "Cỡ chữ văn bản"
            ],
            "ans": 0,
            "exp": "Hướng tay nắm quyết định hướng tiếp tuyến, còn độ dài tay nắm quyết định lực kéo cong của đường."
          },
          {
            "q": "Nguyên tắc vàng giúp đường cong vẽ bằng Pen/Bézier luôn mượt mà chuyên nghiệp là gì?",
            "opts": [
              "Dùng ít điểm neo nhất có thể, đặt tại các điểm cực trị của đường cong",
              "Đặt càng nhiều điểm neo sát nhau càng tốt",
              "Không bao giờ kéo tay nắm",
              "Luôn dùng màu đen"
            ],
            "ans": 0,
            "exp": "Ít điểm neo đặt đúng cực trị giúp đường cong đạt độ trơn toán học tối đa và rất dễ chỉnh sửa."
          },
          {
            "q": "Khi đang kéo tay nắm bằng Bézier/Pen Tool, nhấn phím nào để bẻ gãy hai tay nắm chuyển sang góc nhọn (Cusp)?",
            "opts": [
              "Phím C",
              "Phím F4",
              "Phím Tab",
              "Phím Delete"
            ],
            "ans": 0,
            "exp": "Phím C (Cusp) cho phép bẻ hướng tay nắm thứ hai độc lập để vẽ góc nhọn chuyển hướng như cánh hoa, đỉnh trái tim."
          },
          {
            "q": "Để kết thúc một đường cong hở đang vẽ bằng Pen Tool mà không đóng kín thành hình, ta nhấn phím nào?",
            "opts": [
              "Esc hoặc nhấp đúp (Double-Click) ở điểm cuối",
              "Ctrl + A",
              "Ctrl + G",
              "F9"
            ],
            "ans": 0,
            "exp": "Nhấn Esc (hoặc Double-Click / Spacebar) sẽ kết thúc nét hở."
          },
          {
            "q": "Để vẽ hình một chiếc lá đơn giản mượt nhất bằng Bézier Tool, tối thiểu chỉ cần bao nhiêu điểm neo?",
            "opts": [
              "2 điểm neo (cuống lá và ngọn lá)",
              "20 điểm neo",
              "50 điểm neo",
              "1 điểm neo"
            ],
            "ans": 0,
            "exp": "Chỉ cần 2 điểm góc nhọn (Cusp) ở hai đầu và kéo tay nắm cong về hai bên tạo dáng chiếc lá hoàn hảo."
          },
          {
            "q": "Hiện tượng \"vòng xoắn thắt nút\" trên đường cong Bézier thường do nguyên nhân nào?",
            "opts": [
              "Kéo tay nắm quá dài vượt quá điểm neo kế tiếp hoặc kéo ngược chiều",
              "Chưa bật lưới",
              "Đường viền quá dày",
              "Chưa nhóm đối tượng"
            ],
            "ans": 0,
            "exp": "Tay nắm quá dài hoặc đảo chiều làm đường cong tự cắt chính nó tạo nút thắt."
          },
          {
            "q": "Để khép kín một hình vẽ bằng Pen Tool, ta đưa con trỏ chuột đến đâu?",
            "opts": [
              "Đặt trùng lên điểm neo đầu tiên (khi hiện biểu tượng vòng tròn nhỏ cạnh ngòi bút) rồi click",
              "Click ra góc trên màn hình",
              "Nhấn Ctrl + S",
              "Kéo vào bảng màu"
            ],
            "ans": 0,
            "exp": "Biểu tượng vòng tròn nhỏ bên cạnh ngòi bút báo hiệu nhấp chuột sẽ đóng kín hình (Closed Path)."
          }
        ]
      },
      {
        "id": 11,
        "title": "Bài 11. B-Spline, Polyline và Artistic Media",
        "simId": "sim-bezier-editor",
        "diagramId": "cd-l11-bspline-artistic",
        "objectives": [
          "Phân biệt cơ chế vẽ đường cong không cần kéo tay nắm của B-Spline và ứng dụng vẽ đường uốn lượn siêu mượt.",
          "Kết hợp vẽ đoạn thẳng và nét tự do liền mạch trên cùng một đường bằng Polyline Tool.",
          "Tạo nét cọ thư pháp, nét cọ nghệ thuật (Brush), bình xịt họa tiết (Sprayer) và nét bút ngòi vát (Calligraphic) bằng Artistic Media (I)."
        ],
        "coreTheory": [
          "B-Spline là vũ khí bí mật của CorelDRAW giúp người mới vẽ đường cong mượt mà mà KHÔNG cần phải học cách kéo tay nắm Bézier: thay vì điểm neo nằm trên đường cong, bạn đặt các điểm điều khiển (Control Points) bên ngoài giống như khung kéo nam châm hút đường cong uốn lượn siêu mềm mại.",
          "Polyline Tool kết hợp ưu điểm của cả Freehand và 2-Point Line: giữ chuột kéo để vẽ tự do, hoặc click từng điểm để nối đoạn thẳng liên hoàn trên cùng một đối tượng duy nhất.",
          "Artistic Media Tool (phím tắt I) biến những nét vẽ vector đơn điệu thành tác phẩm nghệ thuật sống động với 5 chế độ: Preset (nét vát nhọn hai đầu như nét mực truyện tranh), Brush (cọ màu nước, dây thừng, viền hoa văn), Sprayer (phun hàng loạt họa tiết lá cây, bong bóng, ngôi sao dọc đường cong), Calligraphic (bút thư pháp vát góc) và Expression (hỗ trợ lực nhấn bút bảng vẽ Wacom)."
        ],
        "tools": [
          {
            "name": "B-Spline Tool",
            "role": "Vẽ đường cong trơn mượt bằng các điểm kéo bên ngoài không cần tay nắm."
          },
          {
            "name": "Polyline Tool",
            "role": "Vẽ kết hợp đoạn thẳng và nét tự do liên tục."
          },
          {
            "name": "Artistic Media Tool (I)",
            "role": "Tạo nét cọ nghệ thuật, nét thư pháp và rải họa tiết theo đường dẫn."
          }
        ],
        "steps": [
          "Thử vẽ một dải lụa uốn lượn bằng công cụ Curve/Freehand trong CorelDRAW Lab và chỉnh độ dày nét.",
          "Tìm hiểu cơ chế B-Spline: đặt 5 điểm zig-zag và quan sát đường cong tự động bo tròn mềm mượt đi qua bên trong khung đa giác điều khiển.",
          "Tìm hiểu 5 chế độ của Artistic Media (I): Preset, Brush, Sprayer, Calligraphic, Expression; thử áp dụng nét vát nhọn tạo hiệu ứng chuyển động năng động.",
          "Nhớ kỹ mẹo tách nhóm: sau khi vẽ Artistic Media muốn đổi hình dáng tự do cần dùng lệnh Break Artistic Media Group Apart (Ctrl + K)."
        ],
        "shortcuts": [
          {
            "key": "I",
            "action": "Chọn công cụ Artistic Media Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "V (khi vẽ B-Spline)",
            "action": "Kẹp điểm điều khiển dính sát vào đường cong tạo góc nhọn",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + K",
            "action": "Tách nhóm nét Artistic Media khỏi đường dẫn gốc (Break Apart)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Double-Click",
            "action": "Kết thúc nét vẽ B-Spline hoặc Polyline",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế thiệp chúc Tết và poster lễ hội: dùng Artistic Media chế độ Calligraphic tạo chữ thư pháp có nét thanh nét đậm, và dùng chế độ Sprayer rải nhanh chuỗi hoa mai dọc theo một cung tròn.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Vẽ dải sóng trang trí và khung họa tiết",
          "task": "Trong CorelDRAW Lab, dùng công cụ Curve và Freehand vẽ 3 dải sóng xếp chồng ở chân banner, tô 3 sắc độ xanh lá – xanh ngọc – xanh navy có độ trong suốt khác nhau."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế vòng hoa trang trí bằng đường cong & họa tiết",
          "task": "Trong CorelDRAW Lab, vẽ một vòng cung bằng Ellipse (không nền, viền xanh lá) rồi rải 8 họa tiết lá/sao xoay đều dọc theo cung tròn tạo vòng nguyệt quế trang trí thiệp."
        },
        "commonErrors": [
          {
            "err": "Vẽ bằng Artistic Media Sprayer ra hàng trăm hình nhưng không thể xóa riêng một bông hoa bị thừa.",
            "fix": "Chọn đối tượng Sprayer → nhấn Ctrl + K (Break Apart) rồi Ctrl + U (Ungroup) để tách rời từng phần tử độc lập."
          },
          {
            "err": "Dùng B-Spline muốn tạo một góc nhọn đột ngột nhưng đường cứ bị bo tròn.",
            "fix": "Nhấn giữ phím V trong lúc nhấp đặt điểm B-Spline để kẹp điểm điều khiển (Clamp) tạo góc nhọn."
          }
        ],
        "summary": "B-Spline tạo đường cong cực mượt không cần tay nắm, Polyline kết hợp thẳng–tự do linh hoạt, còn Artistic Media (I) thổi hồn nghệ thuật vào nét vector bằng cọ Brush, thư pháp và Sprayer.",
        "quiz": [
          {
            "q": "Phím tắt của công cụ Artistic Media Tool trong CorelDRAW là gì?",
            "opts": [
              "I",
              "M",
              "B",
              "A"
            ],
            "ans": 0,
            "exp": "Phím I kích hoạt Artistic Media Tool."
          },
          {
            "q": "Ưu điểm lớn nhất của công cụ B-Spline so với Bézier Tool là gì?",
            "opts": [
              "Tạo đường cong cực kỳ mượt mà không cần phải kéo chỉnh tay nắm phức tạp",
              "Chỉ vẽ được đường thẳng vuông góc",
              "Tự động tô màu CMYK",
              "Tự động xuất file PNG"
            ],
            "ans": 0,
            "exp": "B-Spline dùng các điểm điều khiển bên ngoài kéo uốn đường cong siêu mượt mà không lo gãy tiếp tuyến."
          },
          {
            "q": "Chế độ nào trong Artistic Media cho phép rải hàng loạt họa tiết (lá cây, hoa, ngôi sao) dọc theo một đường vẽ?",
            "opts": [
              "Sprayer",
              "Calligraphic",
              "Preset",
              "Wireframe"
            ],
            "ans": 0,
            "exp": "Chế độ Sprayer (bình xịt) rải các đối tượng vector mẫu dọc theo đường dẫn."
          },
          {
            "q": "Chế độ nào trong Artistic Media mô phỏng bút ngòi vát tạo nét thanh nét đậm kiểu thư pháp?",
            "opts": [
              "Calligraphic",
              "Sprayer",
              "Zoom",
              "Crop"
            ],
            "ans": 0,
            "exp": "Calligraphic điều chỉnh góc nghiêng ngòi bút (Calligraphic Angle) để tạo nét thanh đậm tự nhiên."
          },
          {
            "q": "Để tách lớp cọ vẽ Artistic Media ra khỏi đường dẫn khung xương gốc nhằm chỉnh sửa từng chi tiết, ta dùng lệnh nào?",
            "opts": [
              "Break Apart (Ctrl + K)",
              "Group (Ctrl + G)",
              "Save (Ctrl + S)",
              "Print (Ctrl + P)"
            ],
            "ans": 0,
            "exp": "Ctrl + K tách đối tượng hiệu ứng Artistic Media khỏi đường path gốc."
          },
          {
            "q": "Công cụ nào cho phép vừa click vẽ các đoạn thẳng vừa kéo chuột vẽ nét tự do liền mạch trên cùng một đường?",
            "opts": [
              "Polyline Tool",
              "Rectangle Tool",
              "Ellipse Tool",
              "Eyedropper Tool"
            ],
            "ans": 0,
            "exp": "Polyline kết hợp thao tác click nối thẳng và kéo giữ vẽ tự do."
          },
          {
            "q": "Khi đang vẽ bằng B-Spline, muốn tạo một góc nhọn sắc cạnh thay vì bo cong mềm, ta giữ phím nào lúc nhấp chuột?",
            "opts": [
              "Phím V (Clamp)",
              "Phím Z",
              "Phím F9",
              "Phím Tab"
            ],
            "ans": 0,
            "exp": "Phím V kẹp điểm điều khiển dính chặt vào đường cong tạo góc nhọn."
          },
          {
            "q": "Chế độ Expression trong Artistic Media phát huy tối đa hiệu quả khi kết hợp với thiết bị nào?",
            "opts": [
              "Bảng vẽ điện tử có bút cảm ứng lực nhấn (Stylus/Pen Tablet)",
              "Máy in đen trắng",
              "Máy quét mã vạch",
              "Loa Bluetooth"
            ],
            "ans": 0,
            "exp": "Expression thay đổi độ dày nét vẽ trực tiếp theo lực ấn mạnh/nhẹ của bút bảng vẽ."
          },
          {
            "q": "Chế độ Preset trong Artistic Media thường được ứng dụng vào việc gì?",
            "opts": [
              "Tạo các nét vát nhọn đầu-đuôi cho tranh minh họa, truyện tranh hoặc logo thể thao",
              "Cắt ảnh bitmap",
              "Chỉnh kích thước trang giấy",
              "Tạo bảng dữ liệu"
            ],
            "ans": 0,
            "exp": "Preset áp các biên dạng nét có sẵn (nhọn hai đầu, giọt nước, vát chéo) lên đường dẫn."
          },
          {
            "q": "Vì sao khi xuất file cắt CNC/decal cần thận trọng với nét Artistic Media?",
            "opts": [
              "Cần tách (Ctrl + K) và xóa đường dẫn khung xương bên trong để máy cắt không cắt đúp hai lần",
              "Artistic Media không xuất được sang PDF",
              "Artistic Media tự biến mất sau 5 phút",
              "Artistic Media chỉ có màu trắng"
            ],
            "ans": 0,
            "exp": "Nét Artistic Media thực chất gồm 1 đường path lõi + 1 mảng bao; nếu không tách xóa lõi, dao cắt sẽ cắt rạch giữa hình."
          }
        ]
      },
      {
        "id": 12,
        "title": "Bài 12. Thực hành vẽ biểu tượng vector",
        "simId": "sim-logo-layout",
        "diagramId": "cd-l12-vector-icons",
        "objectives": [
          "Tổng hợp các công cụ hình cơ bản (Rectangle, Ellipse, Polygon) và công cụ vẽ đường (Line, Bézier, Pen) để tạo bộ biểu tượng (Icon Set) nhất quán.",
          "Nắm nguyên tắc xây dựng hệ thống Icon trên lưới chuẩn (Icon Grid 24px / 64px) với độ dày nét và bán kính bo góc đồng bộ.",
          "Hoàn thiện một bộ 4–6 biểu tượng vector sắc nét có thể xuất SVG dùng trực tiếp cho web và ấn phẩm."
        ],
        "coreTheory": [
          "Một bộ biểu tượng (Icon Set) chuyên nghiệp không vẽ cảm tính từng hình rời rạc mà phải tuân theo Quy tắc Hệ thống (Design System): cùng khung lưới kích thước (ví dụ 100×100 px), cùng độ dày đường viền (Stroke Weight thống nhất, ví dụ 4px), cùng kiểu bo góc/đầu nét (Round Cap & Round Join) và cùng phong cách (Line Icon nét mảnh hoặc Flat Icon mảng phẳng).",
          "Phương pháp phân tích hình khối (Geometric Construction): mọi biểu tượng phức tạp đều có thể phân rã thành hình cơ bản + 1–2 đường cong Bézier. Ví dụ: biểu tượng Ghim định vị = 1 hình tròn + 1 tam giác úp ngược (hoặc giọt nước đảo đầu); biểu tượng Ngôi nhà = 1 hình chữ nhật + 1 tam giác mái; biểu tượng Thư điện tử = 1 hình chữ nhật bo góc + 1 đường chữ V.",
          "Trước khi xuất bàn giao Icon SVG cho lập trình viên hoặc in ấn, cần kiểm tra độ cân bằng thị giác (Optical Alignment): hình tam giác nút Play nên dịch sang phải một chút so với tâm hình học của vòng tròn để mắt người nhìn thấy cân giữa hoàn hảo."
        ],
        "tools": [
          {
            "name": "Icon Grid & Snap to Grid",
            "role": "Lưới căn chuẩn giúp các biểu tượng cùng tỉ lệ và độ dày nét."
          },
          {
            "name": "Basic Shapes + Pen Tool",
            "role": "Phối hợp hình học cơ bản với nét vẽ Bézier tạo biểu tượng tinh gọn."
          },
          {
            "name": "Export SVG",
            "role": "Xuất bộ icon vector siêu nhẹ, sắc nét trên mọi màn hình Retina/4K."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab, bật Lưới (Grid) và đặt 4 khung vuông 120×120 px cách đều nhau làm khung thiết kế cho 4 icon.",
          "Vẽ Icon 1 (Phong thư): hình chữ nhật bo góc 10px + 2 đoạn thẳng tạo nắp thư chữ V.",
          "Vẽ Icon 2 (Đồng hồ): hình tròn nền sáng, viền 4px + 2 kim giờ phút từ tâm.",
          "Vẽ Icon 3 (Ghim vị trí) và Icon 4 (Cúp/Huy hiệu) cùng độ dày viền 4px và bảng màu xanh lá – xanh navy, sau đó xuất tệp SVG kiểm chứng."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + Y",
            "action": "Bật/tắt chế độ bắt dính lưới (Snap to Grid)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "F12",
            "action": "Mở hộp thoại Outline Pen chỉnh đồng bộ độ dày & đầu nét",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + G",
            "action": "Nhóm các chi tiết của từng Icon thành một khối gọn",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + E",
            "action": "Xuất bộ Icon ra định dạng SVG / PNG",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế bộ 4 icon liên hệ cho chân trang danh thiếp (Điện thoại, Email, Địa chỉ, Website): tất cả nằm gọn trong vòng tròn 6mm, nét trắng 0.75pt trên nền xanh ngọc giúp danh thiếp cực kỳ thanh lịch và đồng bộ.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thiết kế bộ 4 Icon văn phòng đồng bộ",
          "task": "Trong CorelDRAW Lab, vẽ đủ 4 icon (Ngôi nhà, Phong thư, Đồng hồ, Lịch) trên cùng 1 hàng, cùng kích thước khung, cùng độ dày viền 3px và bảng màu thống nhất."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Xây dựng bộ 6 Icon chủ đề Giáo dục Số",
          "task": "Trong CorelDRAW Lab, thiết kế bộ 6 icon mảng phẳng hiện đại (Sách mở, Bóng đèn ý tưởng, Máy tính, Cúp chiến thắng, Tên lửa, Bút chì vector), căn hàng 2×3 đều nhau và xuất file SVG."
        },
        "commonErrors": [
          {
            "err": "Mỗi icon trong cùng một bộ có độ dày nét khác nhau (cái 2px, cái 5px) gây cảm giác chắp vá thiếu chuyên nghiệp.",
            "fix": "Quy định một giá trị Stroke Weight chuẩn duy nhất cho toàn bộ icon và bật Scale with Object nếu cần thu nhỏ đồng loạt."
          },
          {
            "err": "Đặt nút Play tam giác đúng tâm hình học của hình tròn nhưng nhìn bằng mắt lại thấy bị lệch sang trái.",
            "fix": "Dịch chuyển tam giác sang phải khoảng 5–8% đường kính để đạt cân bằng thị giác (Optical Balance)."
          }
        ],
        "summary": "Vẽ biểu tượng vector đẹp dựa trên tư duy phân rã hình học cơ bản, tuân thủ lưới Icon Grid đồng bộ độ dày nét – bo góc – màu sắc và biết tinh chỉnh cân bằng thị giác.",
        "quiz": [
          {
            "q": "Yếu tố nào quan trọng nhất tạo nên tính đồng bộ cho một bộ biểu tượng (Icon Set)?",
            "opts": [
              "Cùng khung lưới kích thước, cùng độ dày đường viền, kiểu bo góc và phong cách màu",
              "Mỗi icon vẽ theo một kích thước ngẫu nhiên",
              "Dùng ít nhất 10 màu cho mỗi icon",
              "Xuất mỗi icon thành một định dạng khác nhau"
            ],
            "ans": 0,
            "exp": "Sự nhất quán về lưới, độ dày nét, bo góc và bảng màu là cốt lõi của hệ thống icon."
          },
          {
            "q": "Cân bằng thị giác (Optical Alignment) giải thích vì sao nút Play (tam giác chỉ sang phải) đặt trong vòng tròn nên được điều chỉnh thế nào?",
            "opts": [
              "Dịch nhẹ sang phải một chút so với tâm toán học để mắt nhìn thấy cân đối",
              "Xoay ngược lại 180 độ",
              "Thu nhỏ còn 1 pixel",
              "Đặt sát chạm mép trái"
            ],
            "ans": 0,
            "exp": "Trọng tâm diện tích tam giác dồn về đáy bên trái nên cần dịch nhẹ sang phải để mắt người thấy ở giữa."
          },
          {
            "q": "Cách phân rã hình học nhanh nhất để vẽ biểu tượng Phong thư (Email) là gì?",
            "opts": [
              "1 hình chữ nhật bo góc + đường gấp khúc chữ V từ hai góc trên",
              "5 hình ngôi sao chồng nhau",
              "Đường xoắn ốc 10 vòng",
              "Hình đa giác 12 cạnh"
            ],
            "ans": 0,
            "exp": "Hình chữ nhật làm thân phong bì và nét chữ V tạo nắp thư là cách dựng nhanh, cân xứng nhất."
          },
          {
            "q": "Phím tắt bật/tắt chế độ bắt dính lưới (Snap to Grid) trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + Y",
              "Ctrl + Z",
              "Ctrl + X",
              "Ctrl + C"
            ],
            "ans": 0,
            "exp": "Ctrl + Y bật/tắt Snap to Grid giúp các nét vẽ icon thẳng hàng chuẩn từng ô lưới."
          },
          {
            "q": "Định dạng xuất nào tối ưu nhất để nhúng bộ Icon lên website sắc nét ở mọi độ phân giải màn hình?",
            "opts": [
              "SVG",
              "BMP",
              "JPG nén thấp",
              "GIF 16 màu"
            ],
            "ans": 0,
            "exp": "SVG nhẹ, giữ nguyên bản chất vector sắc nét và dễ đổi màu bằng CSS."
          },
          {
            "q": "Vì sao nên nhóm (Group – Ctrl + G) các chi tiết của từng Icon sau khi vẽ xong?",
            "opts": [
              "Tránh rơi rớt chi tiết khi di chuyển hoặc căn hàng toàn bộ bộ Icon",
              "Để không thể đổi màu nữa",
              "Để tự động in ra giấy",
              "Để giảm số màu"
            ],
            "ans": 0,
            "exp": "Nhóm từng icon giúp di chuyển và căn đều khoảng cách giữa các icon nhanh, chính xác."
          },
          {
            "q": "Khi vẽ bộ Line Icon (biểu tượng nét mảnh), lựa chọn nào giúp góc giao và đầu nét trông thân thiện, hiện đại hơn?",
            "opts": [
              "Round Cap (đầu nét tròn) và Round Join (góc nối bo tròn)",
              "Miter sắc nhọn dài",
              "Tắt toàn bộ đường viền",
              "Đổ bóng đen đặc"
            ],
            "ans": 0,
            "exp": "Round Cap và Round Join tạo cảm giác mềm mại, đồng nhất và dễ đọc ở kích thước nhỏ."
          },
          {
            "q": "Biểu tượng Ghim định vị bản đồ (Map Pin) thường được xây dựng từ cặp hình cơ bản nào?",
            "opts": [
              "Hình tròn + hình tam giác/giọt nước đảo ngược + vòng tròn nhỏ ở tâm",
              "2 hình chữ nhật dài",
              "Hình lưới Graph Paper",
              "Đường thẳng song song"
            ],
            "ans": 0,
            "exp": "Phần đầu tròn và chân nhọn tạo ngay dáng ghim định vị quen thuộc."
          },
          {
            "q": "Trước khi thu nhỏ một Icon có đường viền dày 4pt xuống còn 20% kích thước để đặt lên danh thiếp, cần lưu ý tùy chọn nào trong hộp thoại Outline Pen (F12)?",
            "opts": [
              "Bật Scale with object để độ dày viền tự thu nhỏ tỉ lệ theo hình",
              "Tắt màu nền",
              "Chuyển sang ảnh đen trắng",
              "Đổi sang khổ giấy A0"
            ],
            "ans": 0,
            "exp": "Nếu không bật Scale with object, đường viền vẫn giữ nguyên 4pt làm biến dạng bít kín icon nhỏ."
          },
          {
            "q": "Phong cách Flat Icon khác với Line Icon ở điểm nào?",
            "opts": [
              "Flat Icon dùng các mảng hình màu phẳng là chủ yếu; Line Icon tạo hình bằng các đường nét mảnh",
              "Flat Icon không có màu",
              "Line Icon chỉ vẽ bằng ảnh chụp",
              "Hai phong cách hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Flat Icon thiên về khối màu phẳng nổi bật, còn Line Icon tinh giản bằng đường viền đồng nhất."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 3 – Vẽ đường và đồ họa vector",
      "questions": [
        {
          "q": "Công cụ nào hiển thị trước (Preview) hình dạng đường cong Bézier trước khi người dùng nhấp đặt điểm neo kế tiếp?",
          "opts": [
            "Pen Tool",
            "Rectangle Tool",
            "Zoom Tool",
            "Pick Tool"
          ],
          "ans": 0,
          "exp": "Pen Tool có chế độ Preview Mode trực quan giúp kiểm soát đường cong rất dễ dàng."
        },
        {
          "q": "Đường cong vẽ tự do bằng Freehand (F5) không tô được màu nền thường do nguyên nhân gì?",
          "opts": [
            "Đường vẽ bị hở chưa khép kín (Open Path)",
            "Độ phân giải dưới 72 DPI",
            "Chưa bật thước đo",
            "Đường viền quá mờ"
          ],
          "ans": 0,
          "exp": "Đường dẫn phải được đóng kín (Close Curve) mới nhận màu nền Fill."
        },
        {
          "q": "Công cụ nào vẽ đường cong siêu mượt bằng các điểm điều khiển bên ngoài mà không cần kéo tay nắm Bézier?",
          "opts": [
            "B-Spline Tool",
            "2-Point Line",
            "Graph Paper",
            "Crop Tool"
          ],
          "ans": 0,
          "exp": "B-Spline tạo đường cong trơn tự nhiên từ các điểm kéo bên ngoài."
        },
        {
          "q": "Phím tắt của công cụ Artistic Media (cọ nghệ thuật, thư pháp, Sprayer) là gì?",
          "opts": [
            "I",
            "F5",
            "Y",
            "H"
          ],
          "ans": 0,
          "exp": "Phím I mở Artistic Media Tool."
        },
        {
          "q": "Khi thu nhỏ một bộ Line Icon xuống kích thước rất nhỏ cho danh thiếp, cần bật tùy chọn nào để nét viền không bị phình to bít hình?",
          "opts": [
            "Scale with object trong Outline Pen (F12)",
            "Snap to Grid",
            "Full-Screen Preview",
            "Wireframe"
          ],
          "ans": 0,
          "exp": "Scale with object co giãn độ dày đường viền tỉ lệ thuận với kích thước đối tượng."
        }
      ]
    }
  },
  {
    "id": 4,
    "title": "Chương 4. Chỉnh sửa đối tượng",
    "desc": "Làm chủ Shape Tool (F10), Convert to Curves (Ctrl+Q), các công cụ cắt gọt Crop/Knife/Eraser/Virtual Segment Delete và chỉnh sửa Bézier nâng cao.",
    "lessons": [
      {
        "id": 13,
        "title": "Bài 13. Shape Tool và chỉnh sửa điểm nút",
        "simId": "sim-bezier-editor",
        "diagramId": "cd-l13-shape-tool",
        "objectives": [
          "Sử dụng Shape Tool (F10) để thêm nút, xóa nút, nối nút, tách nút và chuyển đổi qua lại giữa đoạn thẳng (Line) và đoạn cong (Curve).",
          "Phân biệt rõ 3 loại điểm nút đường cong: Cusp (nhọn góc), Smooth (mượt cùng phương), Symmetrical (đối xứng cả phương lẫn độ dài).",
          "Biết cách giảm điểm nút thừa (Reduce Nodes) giúp hình vẽ gọn nhẹ và sắc sảo."
        ],
        "coreTheory": [
          "Shape Tool (phím tắt F10) là công cụ chỉnh sửa hình học chuyên sâu nhất của CorelDRAW. Với hình cơ bản (Rectangle, Ellipse, Polygon), Shape Tool điều chỉnh thuộc tính động (bo góc, góc quạt, cánh sao); còn với đường cong tự do (Curves), Shape Tool mở quyền kiểm soát từng điểm neo (Node) và tay nắm tiếp tuyến.",
          "Ba loại điểm nút cong bắt buộc phải phân biệt rõ: (1) Cusp Node (Nút góc nhọn): hai tay nắm di chuyển hoàn toàn độc lập, dùng vẽ góc gãy, cánh hoa, răng cưa; (2) Smooth Node (Nút mượt): hai tay nắm luôn thẳng hàng 180° nhưng độ dài có thể khác nhau, tạo đoạn chuyển cong êm ái không gãy khúc; (3) Symmetrical Node (Nút đối xứng): hai tay nắm vừa thẳng hàng vừa luôn bằng dài nhau, tạo đỉnh cong cân xứng hoàn hảo hai bên.",
          "Các thao tác nút nhanh trên thanh Property Bar của Shape Tool: nhấp đúp trên đường để Thêm nút (+), nhấp đúp vào nút có sẵn để Xóa nút (−), chọn 2 nút hở nhấn Join Two Nodes để nối kín, nhấn Break Curve để cắt đứt tại 1 nút, và nhấn Convert to Curve để uốn cong một đoạn thẳng."
        ],
        "tools": [
          {
            "name": "Shape Tool (F10)",
            "role": "Chọn, di chuyển điểm neo, chỉnh tay nắm và biến đổi đoạn thẳng thành cong."
          },
          {
            "name": "Smooth Tool",
            "role": "Chà lướt lên đường cong gồ ghề để làm trơn tự động."
          },
          {
            "name": "Smear / Twirl / Attract & Repel",
            "role": "Nhóm công cụ biến dạng hữu cơ (kéo dãn, xoáy lốc, hút/đẩy đường biên)."
          }
        ],
        "steps": [
          "Mở mô phỏng Đường cong Bézier bên dưới và thử chuyển giữa 3 chế độ nút: Cusp (góc độc lập), Smooth (thẳng hàng), Symmetrical (đối xứng).",
          "Mở CorelDRAW Lab, vẽ một hình chữ nhật hoặc đường Bézier, chuyển sang Shape Tool (F10 / nút Shape).",
          "Kéo di chuyển các điểm nút xanh để biến đổi hình chữ nhật thành hình thang hoặc mũi tên.",
          "Kéo tay nắm cam (Control Handles) để uốn cong cạnh thẳng thành đường vòm mềm mại."
        ],
        "shortcuts": [
          {
            "key": "F10",
            "action": "Chọn công cụ Shape Tool",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Double-Click trên nét",
            "action": "Thêm điểm nút mới tại vị trí nhấp chuột",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Double-Click vào nút",
            "action": "Xóa điểm nút đang chọn",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Nút + / - (Numpad)",
            "action": "Thêm hoặc xóa nút đang chọn",
            "version": "CorelDRAW 2019 – 2024"
          }
        ],
        "realExample": "Cách điệu hình chữ nhật thành dải sóng nền cho banner: chuyển chữ nhật sang đường cong (Ctrl + Q), dùng Shape Tool chọn cạnh dưới → Convert to Curve → kéo hai tay nắm lên xuống đối xứng tạo sóng lượn mềm mại.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Phân biệt 3 chế độ nút Cusp – Smooth – Symmetrical",
          "task": "Thực hành trên mô phỏng Bézier bên dưới, chuyển đổi giữa Cusp, Smooth và Symmetrical rồi kéo thử một tay nắm để quan sát cách tay nắm đối diện phản ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Biến hình chữ nhật thành dải sóng banner hiện đại",
          "task": "Trong CorelDRAW Lab, vẽ một đường cong Bézier tạo dải sóng ở phần đầu trang thiết kế, dùng Shape Tool tinh chỉnh tay nắm cho độ cong tự nhiên, sau đó tô màu chuyển sắc xanh ngọc."
        },
        "commonErrors": [
          {
            "err": "Chọn Shape Tool rồi nhấp vào hình chữ nhật nhưng kéo nút chỉ thấy bo góc chứ không di chuyển tự do được 1 góc.",
            "fix": "Hình chữ nhật gốc vẫn giữ cấu trúc tham số; hãy nhấn Ctrl + Q (Convert to Curves) trước rồi mới dùng Shape Tool kéo tự do từng đỉnh."
          },
          {
            "err": "Chỉnh một bên đường cong của chữ S thì bên kia bị gãy gập bất thường.",
            "fix": "Chuyển điểm nút nối ở giữa từ chế độ Cusp sang Smooth Node để hai tay nắm luôn thẳng hàng mượt mà."
          }
        ],
        "summary": "Shape Tool (F10) trao quyền kiểm soát từng điểm nút và tay nắm đường cong. Hiểu đúng 3 loại nút Cusp, Smooth và Symmetrical giúp bạn tạo mọi đường nét mềm mại hay sắc bén theo ý muốn.",
        "quiz": [
          {
            "q": "Phím tắt của công cụ Shape Tool trong CorelDRAW là gì?",
            "opts": [
              "F10",
              "F5",
              "F8",
              "F12"
            ],
            "ans": 0,
            "exp": "F10 kích hoạt Shape Tool."
          },
          {
            "q": "Đặc điểm của nút góc nhọn (Cusp Node) là gì?",
            "opts": [
              "Hai tay nắm điều khiển ở hai bên di chuyển hoàn toàn độc lập với nhau",
              "Hai tay nắm luôn thẳng hàng và dài bằng nhau",
              "Không thể kéo tay nắm",
              "Tự động xóa cạnh bên trái"
            ],
            "ans": 0,
            "exp": "Cusp Node cho phép tạo góc gãy sắc nét khi chuyển hướng đường cong."
          },
          {
            "q": "Sự khác nhau giữa Smooth Node và Symmetrical Node là gì?",
            "opts": [
              "Smooth cho phép 2 tay nắm khác độ dài (chỉ cùng phương); Symmetrical buộc 2 tay nắm vừa cùng phương vừa dài bằng nhau",
              "Smooth tạo góc nhọn còn Symmetrical tạo đường thẳng",
              "Symmetrical chỉ dùng cho hình vuông",
              "Hai loại hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Symmetrical Node khóa độ đối xứng tuyệt đối cả phương lẫn độ dài tay nắm."
          },
          {
            "q": "Thao tác nhanh nhất để THÊM một điểm nút mới trên đường cong khi đang dùng Shape Tool là gì?",
            "opts": [
              "Nhấp đúp chuột trái (Double-Click) ngay vị trí cần thêm trên đường nét",
              "Nhấn Ctrl + S",
              "Nhấn F9",
              "Click chuột phải vào bảng màu"
            ],
            "ans": 0,
            "exp": "Double-Click trên đoạn nét bằng Shape Tool sẽ chèn ngay 1 điểm nút mới."
          },
          {
            "q": "Thao tác nhanh nhất để XÓA một điểm nút thừa khi đang dùng Shape Tool là gì?",
            "opts": [
              "Nhấp đúp vào điểm nút đó (hoặc chọn rồi nhấn Delete)",
              "Nhấn Ctrl + G",
              "Nhấn F4",
              "Kéo nút sang trang khác"
            ],
            "ans": 0,
            "exp": "Double-Click vào nút sẵn có sẽ xóa nút đó và CorelDRAW cố gắng giữ dáng cong gần giống nhất."
          },
          {
            "q": "Muốn uốn cong một đoạn thẳng giữa hai điểm nút bằng Shape Tool, ta chọn đoạn thẳng đó rồi nhấn lệnh nào trên Property Bar?",
            "opts": [
              "Convert to Curve",
              "Convert to Line",
              "Reverse Direction",
              "Break Curve"
            ],
            "ans": 0,
            "exp": "Convert to Curve bổ sung hai tay nắm điều khiển cho đoạn thẳng để uốn cong."
          },
          {
            "q": "Lệnh Join Two Nodes trong Shape Tool dùng để làm gì?",
            "opts": [
              "Nối hai điểm nút đầu-cuối đang hở thành một điểm nút liền kín",
              "Tách 1 hình thành 2 hình",
              "Xóa toàn bộ nút",
              "Đổi màu viền"
            ],
            "ans": 0,
            "exp": "Join Two Nodes hàn kín hai đầu hở của đường dẫn."
          },
          {
            "q": "Công cụ Smooth Tool nằm cùng nhóm Flyout với Shape Tool có công dụng gì?",
            "opts": [
              "Chà lướt làm mượt nhanh các đường vẽ tay bị gồ ghề, nhiều nút thừa",
              "Làm mờ ảnh chụp bitmap",
              "Tạo bóng đổ",
              "Cắt đôi hình vuông"
            ],
            "ans": 0,
            "exp": "Smooth Tool tự động lược bớt nút răng cưa và bo trơn đường nét."
          },
          {
            "q": "Tính năng Reduce Nodes (thanh trượt Smoothness) giúp ích gì sau khi vẽ tự do hoặc trace ảnh?",
            "opts": [
              "Tự động giảm bớt điểm nút dư thừa mà vẫn bảo toàn hình dáng đối tượng",
              "Tăng gấp đôi số lượng hình",
              "Chuyển chữ sang ảnh",
              "Khóa toàn bộ trang"
            ],
            "ans": 0,
            "exp": "Ít nút thừa giúp file nhẹ, đường cong đẹp và máy cắt CNC chạy êm hơn."
          },
          {
            "q": "Lệnh Break Curve trên Property Bar của Shape Tool thực hiện thao tác nào?",
            "opts": [
              "Cắt đứt đường nét tại điểm nút đang chọn tạo thành 2 nút hở trùng vị trí",
              "Hợp nhất 2 hình",
              "Bo tròn 4 góc",
              "Nhân bản đối tượng"
            ],
            "ans": 0,
            "exp": "Break Curve tách một điểm nút khép kín thành hai đầu hở độc lập."
          }
        ]
      },
      {
        "id": 14,
        "title": "Bài 14. Convert to Curves – Chuyển đối tượng thành đường cong",
        "simId": "sim-bezier-editor",
        "diagramId": "cd-l14-convert-curves",
        "objectives": [
          "Hiểu bản chất của lệnh Convert to Curves (Ctrl + Q) đối với hình học tham số và văn bản (Text).",
          "Biết cách chuyển chữ thành đường cong để cách điệu logo Typography và chống lỗi font khi mang đi in ấn.",
          "Phân biệt Convert to Curves (Ctrl + Q) và Convert Outline to Object (Ctrl + Shift + Q)."
        ],
        "coreTheory": [
          "Trong CorelDRAW, các đối tượng như Hình chữ nhật, Hình tròn, Đa giác hay Văn bản ban đầu là \"đối tượng tham số thông minh\" (lưu quy tắc bo góc, số cạnh, tên font chữ). Khi bạn nhấn Ctrl + Q (Convert to Curves), CorelDRAW phá bỏ lớp tham số đó và biến đối tượng thành tập hợp các điểm neo & đường cong Bézier thuần túy để bạn tự do kéo nắn mọi chi tiết bằng Shape Tool.",
          "Ứng dụng sống còn thứ nhất — Cách điệu chữ làm Logo: sau khi gõ tên thương hiệu và nhấn Ctrl + Q, mỗi chữ cái trở thành một hình vector độc lập; bạn có thể kéo dài chân chữ R, cắt vát chữ A, hay nối chữ O thành biểu tượng vô cực.",
          "Ứng dụng sống còn thứ hai — Chống lỗi Font khi in ấn: trước khi gửi file thiết kế cho nhà in, BẮT BUỘC phải Convert toàn bộ chữ sang Curves (trên một bản sao gửi in!) để máy nhà in dù không cài bộ font của bạn vẫn mở và in chính xác 100% từng nét chữ. Ngoài ra, lệnh Convert Outline to Object (Ctrl + Shift + Q) biến một đường viền (Stroke) thành mảng hình khép kín để tô gradient hoặc cắt decal."
        ],
        "tools": [
          {
            "name": "Convert to Curves (Ctrl + Q)",
            "role": "Chuyển hình cơ bản hoặc văn bản thành đường cong vector chỉnh sửa tự do."
          },
          {
            "name": "Convert Outline to Object (Ctrl + Shift + Q)",
            "role": "Biến đường viền (Outline) thành một đối tượng hình khối độc lập có màu nền Fill."
          }
        ],
        "steps": [
          "Tạo một hình chữ nhật và một dòng chữ thương hiệu ngắn.",
          "Áp dụng Convert to Curves (Ctrl + Q) rồi dùng Shape Tool kéo riêng 1 đỉnh góc trên hình chữ nhật tạo khối nghiêng năng động.",
          "Tìm hiểu quy trình an toàn trước khi Convert chữ: luôn lưu 1 bản gốc còn giữ nguyên Font chữ (file_EDITABLE) rồi mới tạo bản sao Convert to Curves gửi in (file_PRINT).",
          "So sánh sự khác biệt giữa 1 đường nét dày 12pt (Outline) với 1 mảng hình sau khi Convert Outline to Object."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + Q",
            "action": "Chuyển đối tượng / chữ thành đường cong (Convert to Curves)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + Q",
            "action": "Chuyển đường viền thành đối tượng hình khối (Convert Outline to Object)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + K",
            "action": "Tách rời từng chữ cái sau khi đã Convert to Curves (Break Curve Apart)",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế tiêu đề sự kiện thể thao: gõ chữ \"RUN\", nhấn Ctrl + Q chuyển sang đường cong, dùng Shape Tool kéo nghiêng vát cạnh chữ R thành vệt tốc độ gió, sau đó giữ nguyên bản gốc dự phòng ở Layer ẩn.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Biến đổi khối chữ nhật thành mũi tên và dải ruy-băng",
          "task": "Trong CorelDRAW Lab, tạo một hình chữ nhật, dùng công cụ Shape Tool (hoặc Bézier) chỉnh các đỉnh tạo hình thang vát chéo làm khung tiêu đề banner hiện đại."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Kiểm thử quy trình bảo toàn bản thiết kế trước khi xuất in",
          "task": "Trong CorelDRAW Lab, thiết kế một nhãn sản phẩm có 2 Layer: Layer \"Ban_Goc_Font\" và Layer \"Ban_In_Final\", bố trí đủ chữ, biểu tượng vector và đường viền khung cắt."
        },
        "commonErrors": [
          {
            "err": "Nhấn Ctrl + Q xong rồi lưu đè lên file gốc, hôm sau khách yêu cầu sửa lỗi chính tả nhưng không thể gõ sửa chữ được nữa.",
            "fix": "Luôn giữ một bản sao file gốc chưa Convert to Curves (hoặc copy chữ gốc ra ngoài vùng trang giấy / Layer ẩn) trước khi xuất in."
          },
          {
            "err": "Tô màu chuyển sắc (Gradient) lên một đường viền nhưng lại muốn cắt tách bằng phép Weld mà không được.",
            "fix": "Phải nhấn Ctrl + Shift + Q (Convert Outline to Object) biến đường viền thành hình khối trước khi thực hiện các phép cắt ghép Weld/Trim."
          }
        ],
        "summary": "Convert to Curves (Ctrl + Q) mở khóa tự do chỉnh sửa mọi hình và chữ thành đường cong vector, đồng thời là bước bảo hiểm bắt buộc chống lỗi font trước khi in ấn — nhưng luôn nhớ lưu lại bản gốc còn sửa được chữ!",
        "quiz": [
          {
            "q": "Phím tắt của lệnh Convert to Curves trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + Q",
              "Ctrl + C",
              "Ctrl + T",
              "Ctrl + R"
            ],
            "ans": 0,
            "exp": "Ctrl + Q chuyển đối tượng tham số hoặc văn bản thành đường cong vector thuần."
          },
          {
            "q": "Sau khi chuyển một dòng văn bản sang Curves bằng Ctrl + Q, điều gì KHÔNG thể làm trực tiếp được nữa?",
            "opts": [
              "Dùng Text Tool gõ sửa lại lỗi chính tả hay đổi sang font chữ khác",
              "Đổi màu tô cho chữ",
              "Phóng to thu nhỏ chữ",
              "Chỉnh sửa từng điểm nút bằng Shape Tool"
            ],
            "ans": 0,
            "exp": "Chữ đã biến thành các mảng hình đường cong nên không còn thuộc tính văn bản để gõ sửa."
          },
          {
            "q": "Vì sao trước khi gửi file thiết kế cho nhà in, người thiết kế cần Convert toàn bộ chữ sang Curves?",
            "opts": [
              "Để tránh lỗi nhảy font hoặc mất dấu tiếng Việt khi máy nhà in không cài font đó",
              "Để file tự động tăng lên 600 DPI",
              "Để đổi hệ màu sang RGB",
              "Để giảm số trang in"
            ],
            "ans": 0,
            "exp": "Chuyển chữ sang Curves đảm bảo hình dáng từng ký tự được giữ nguyên tuyệt đối trên mọi máy tính."
          },
          {
            "q": "Lệnh Convert Outline to Object có phím tắt là gì?",
            "opts": [
              "Ctrl + Shift + Q",
              "Ctrl + Alt + Q",
              "Shift + Q",
              "F12"
            ],
            "ans": 0,
            "exp": "Ctrl + Shift + Q chuyển đường viền (Stroke/Outline) thành một hình khối khép kín độc lập."
          },
          {
            "q": "Để phòng ngừa trường hợp khách hàng đòi sửa nội dung chữ sau khi đã Convert to Curves, quy tắc an toàn là gì?",
            "opts": [
              "Luôn lưu riêng một file gốc còn nguyên font chữ trước khi lưu bản sao Convert gửi in",
              "Không bao giờ dùng chữ trong thiết kế",
              "Chụp ảnh màn hình lưu lại",
              "Chỉ dùng font Arial"
            ],
            "ans": 0,
            "exp": "Tách rõ file làm việc (Editable) và file xuất in (Print/Outlined) là chuẩn quy trình chuyên nghiệp."
          },
          {
            "q": "Khi nào cần dùng lệnh Convert Outline to Object (Ctrl + Shift + Q)?",
            "opts": [
              "Khi muốn gộp (Weld) phần đường viền với mảng nền hoặc dùng làm khuôn cắt decal/CNC",
              "Khi muốn gõ thêm đoạn văn",
              "Khi muốn bật lưới tọa độ",
              "Khi muốn đổi đơn vị đo sang mm"
            ],
            "ans": 0,
            "exp": "Các phép toán hình học Weld/Trim và máy cắt decal xử lý trên hình khối Fill chứ không xử lý độ dày nét Outline."
          },
          {
            "q": "Nếu nhấn Ctrl + Q cho một hình ngôi sao 5 cánh, điều gì xảy ra?",
            "opts": [
              "Ngôi sao thành đường cong 10 nút tự do nhưng không còn chỉnh được số cánh trên Property Bar",
              "Ngôi sao biến thành hình tròn",
              "Ngôi sao bị xóa màu",
              "Ngôi sao tự động nhân đôi"
            ],
            "ans": 0,
            "exp": "Mất thuộc tính tham số động của Star nhưng đổi lại kéo chỉnh được từng cánh độc lập bằng Shape Tool."
          },
          {
            "q": "Sau khi nhấn Ctrl + Q cho chữ \"CODE\", làm thế nào để tách riêng 4 chữ C, O, D, E thành 4 hình độc lập?",
            "opts": [
              "Chọn đối tượng rồi nhấn Ctrl + K (Break Curve Apart) hoặc tách theo từng chữ từ trước khi Convert",
              "Nhấn Ctrl + G",
              "Nhấn F9",
              "Nhấn Ctrl + Z"
            ],
            "ans": 0,
            "exp": "Lưu ý: với chữ có lỗ rỗng như O, D thì nên Break Artistic Text (Ctrl+K) tách từng chữ trước rồi mới Ctrl+Q để giữ nguyên lỗ thủng của chữ O và D."
          },
          {
            "q": "Lợi ích của Convert to Curves trong thiết kế Logo chữ (Wordmark) là gì?",
            "opts": [
              "Cho phép chỉnh sửa, kéo dài, cắt vát từng nét chữ để tạo dấu ấn thương hiệu độc quyền",
              "Tự động đăng ký bản quyền logo",
              "Tự động tạo 10 phương án màu",
              "Làm giảm dung lượng xuống 0 KB"
            ],
            "ans": 0,
            "exp": "Biến đổi điểm nút chữ cái sau khi Convert to Curves là kỹ thuật cốt lõi tạo logo chữ độc bản."
          },
          {
            "q": "Câu nào sau đây ĐÚNG về hình chữ nhật trước và sau khi nhấn Ctrl + Q?",
            "opts": [
              "Trước Ctrl+Q chỉnh bo 4 góc dễ dàng bằng số; sau Ctrl+Q kéo tự do từng đỉnh thành hình thang/đa giác bất kỳ",
              "Sau Ctrl+Q không thể tô màu được",
              "Trước Ctrl+Q không xoay được",
              "Sau Ctrl+Q tự chuyển sang bitmap"
            ],
            "ans": 0,
            "exp": "Convert to Curves chuyển từ chỉnh tham số chuẩn sang chỉnh hình học tự do theo từng nút."
          }
        ]
      },
      {
        "id": 15,
        "title": "Bài 15. Crop, Knife, Eraser và Virtual Segment Delete",
        "simId": "sim-boolean-ops",
        "diagramId": "cd-l15-crop-knife-eraser",
        "objectives": [
          "Phân biệt chính xác chức năng của bộ 4 công cụ cắt gọt trong cùng nhóm Flyout: Crop, Knife, Virtual Segment Delete và Eraser (X).",
          "Biết dùng Crop Tool cắt gọn vùng ảnh/vector mà không làm mất đối tượng bên ngoài khi đã chọn đối tượng cụ thể.",
          "Sử dụng Knife cắt tách khối theo đường thẳng/cong, Eraser tẩy xóa nét và Virtual Segment Delete xóa nhanh đoạn giao thừa."
        ],
        "coreTheory": [
          "Nhóm công cụ cắt gọt nằm ngay dưới Shape Tool giúp xử lý nhanh các tình huống loại bỏ phần thừa trong bản vẽ mà không cần lập phép toán phức tạp:",
          "1) Crop Tool: khoanh vùng chữ nhật giữ lại phần bên trong và loại bỏ phần bên ngoài. Mẹo cực quan trọng: nếu KHÔNG chọn trước đối tượng nào, Crop sẽ cắt TẤT CẢ mọi thứ trên trang; nếu CHỌN trước 1 ảnh hoặc 1 hình rồi mới dùng Crop, lệnh chỉ cắt đúng đối tượng đang chọn!",
          "2) Knife Tool (Dao cắt): cắt đôi một đối tượng vector (hoặc một nhóm) theo đường thẳng 2 điểm, nét tự do Freehand hoặc đường cong Bézier, tùy chọn Auto-Close tự động khép kín 2 mảnh cắt để tô màu riêng. 3) Eraser Tool (X): cục tẩy xóa một vùng vector theo đầu tẩy tròn/vuông. 4) Virtual Segment Delete: chỉ cần click vào một đoạn nét thừa nằm giữa 2 giao điểm là xóa sạch đoạn đó ngay lập tức — cực kỳ tuyệt vời khi vẽ logo đan xen!"
        ],
        "tools": [
          {
            "name": "Crop Tool",
            "role": "Cắt gọn khung hình chữ nhật cho ảnh bitmap hoặc đối tượng vector."
          },
          {
            "name": "Knife Tool",
            "role": "Cắt chia đối tượng thành nhiều mảnh độc lập theo đường thẳng, tự do hoặc Bézier."
          },
          {
            "name": "Virtual Segment Delete",
            "role": "Xóa nhanh từng đoạn nét thừa nằm giữa các giao điểm cắt nhau."
          },
          {
            "name": "Eraser Tool (X)",
            "role": "Tẩy xóa một phần hình vẽ vector theo độ rộng đầu tẩy."
          }
        ],
        "steps": [
          "Chọn đối tượng trong CorelDRAW Lab, thử công cụ Eraser để xóa nhanh đối tượng hoặc cắt tách bằng phép Trim/Difference ở mô phỏng Cắt ghép bên dưới.",
          "Tìm hiểu quy tắc dùng Crop Tool an toàn: luôn chọn trước đối tượng cần cắt để không lỡ cắt bay cả trang thiết kế.",
          "Quan sát cách Virtual Segment Delete xóa đoạn dây giao nhau giữa 2 vòng tròn đan lồng (như biểu tượng Olympic).",
          "So sánh Knife (chia làm 2 mảnh đều giữ lại) với Eraser (xóa mất hẳn một dải vật liệu theo độ rộng đầu tẩy)."
        ],
        "shortcuts": [
          {
            "key": "X",
            "action": "Chọn công cụ Eraser Tool (Cục tẩy)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Enter (khi dùng Crop)",
            "action": "Xác nhận thực hiện cắt vùng đã khoanh",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Esc (khi dùng Crop)",
            "action": "Hủy khung Crop chưa cắt",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế logo chữ \"S\" cắt lát hiện đại: gõ chữ S dày, chuyển sang Curves (Ctrl + Q), dùng Knife Tool kéo 2 đường chéo song song cắt chữ S thành 3 mảnh rời nhau rồi dịch lệch nhẹ mảnh giữa và đổi sang màu xanh ngọc.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thực hành cắt tách và tẩy đối tượng",
          "task": "Dùng mô phỏng Cắt ghép bên dưới chọn phép Trim/Difference để cắt khuyết một hình tròn bằng hình chữ nhật nghiêng tạo hình mảnh cắt năng động."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế logo vòng tròn cắt lát 3 mảnh",
          "task": "Trong CorelDRAW Lab, tạo một hình tròn lớn, dùng công cụ cắt ghép (Difference/Trim) tạo hai rãnh cắt chéo song song xuyên qua hình tròn để tạo logo công nghệ hiện đại."
        },
        "commonErrors": [
          {
            "err": "Dùng Crop Tool để cắt một bức ảnh nhưng quên chọn bức ảnh trước khiến toàn bộ tiêu đề và logo trên poster bị xóa sạch!",
            "fix": "Luôn dùng Pick Tool chọn chính xác đối tượng cần cắt trước khi chuyển sang Crop Tool."
          },
          {
            "err": "Dùng Knife cắt đôi hình nhưng quên bật Auto-Close khiến hai mảnh bị hở không tô được màu nền.",
            "fix": "Bật tùy chọn Auto-Close on Cut trên Property Bar của Knife Tool trước khi thực hiện nhát cắt."
          }
        ],
        "summary": "Bộ tứ Crop – Knife – Virtual Segment Delete – Eraser (X) giải quyết nhanh mọi nhu cầu cắt khung, chẻ mảnh, xóa đoạn giao thừa và tẩy nét. Luôn chọn đối tượng trước khi Crop để tránh cắt nhầm cả trang.",
        "quiz": [
          {
            "q": "Phím tắt của công cụ Eraser Tool (Cục tẩy) trong CorelDRAW là gì?",
            "opts": [
              "X",
              "E",
              "C",
              "K"
            ],
            "ans": 0,
            "exp": "Phím X chọn Eraser Tool (nhớ: phím E là căn giữa ngang Align Centers Horizontally, C là căn giữa dọc)."
          },
          {
            "q": "Điều gì xảy ra nếu bạn dùng Crop Tool cắt một vùng trên trang mà KHÔNG chọn trước đối tượng nào?",
            "opts": [
              "Toàn bộ các đối tượng nằm ngoài vùng Crop trên cả trang đều bị xóa bỏ",
              "Phần mềm tự tạo thêm trang mới",
              "Chỉ ảnh bitmap bị cắt còn vector giữ nguyên",
              "Không có gì xảy ra"
            ],
            "ans": 0,
            "exp": "Khi không chọn đối tượng cụ thể, Crop Tool áp dụng lên toàn bộ trang vẽ hiện tại."
          },
          {
            "q": "Công cụ nào cho phép xóa nhanh một đoạn nét thừa nằm giữa hai điểm giao nhau chỉ bằng một cú click?",
            "opts": [
              "Virtual Segment Delete",
              "Zoom Tool",
              "Pick Tool",
              "Spiral Tool"
            ],
            "ans": 0,
            "exp": "Virtual Segment Delete nhận diện giao điểm tự động và xóa gọn đoạn nét thừa nằm giữa chúng."
          },
          {
            "q": "Sự khác biệt giữa Knife Tool và Eraser Tool khi đi ngang qua một hình tròn là gì?",
            "opts": [
              "Knife cắt tách hình thành 2 mảnh (có thể giữ khít không mất vật liệu), còn Eraser tẩy mất một dải có bề rộng bằng đầu tẩy",
              "Knife chỉ dùng cho chữ",
              "Eraser chỉ dùng cho ảnh chụp",
              "Hai công cụ hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Knife là nhát dao tách đối tượng, còn Eraser lấy đi vùng diện tích theo đường kính đầu tẩy."
          },
          {
            "q": "Để hai mảnh hình sau khi cắt bằng Knife Tool vẫn tự động khép kín và tô được màu nền, cần bật tùy chọn nào?",
            "opts": [
              "Auto-Close on Cut",
              "Wireframe",
              "Snap to Page",
              "Lock Object"
            ],
            "ans": 0,
            "exp": "Auto-Close on Cut tự nối đường cắt khép kín từng mảnh hình vừa tách."
          },
          {
            "q": "Sau khi khoanh vùng bằng Crop Tool, nhấn phím nào để thực hiện nhát cắt?",
            "opts": [
              "Enter (hoặc nhấp đúp vào bên trong vùng Crop)",
              "Ctrl + A",
              "F4",
              "Tab"
            ],
            "ans": 0,
            "exp": "Enter hoặc Double-Click bên trong khung Crop xác nhận thực thi lệnh cắt."
          },
          {
            "q": "Chế độ Gap (khe hở) trong Knife Tool dùng để làm gì?",
            "opts": [
              "Tạo một khoảng hở rõ ràng giữa hai mảnh hình ngay sau khi cắt",
              "Tô màu viền cho nhát cắt",
              "Nhân đôi số lượng mảnh",
              "Khóa vị trí hai mảnh"
            ],
            "ans": 0,
            "exp": "Chế độ Gap tách ngay một khe trống với bề rộng chỉ định (ví dụ 2mm) giữa hai nửa cắt."
          },
          {
            "q": "Khi vẽ hai vòng tròn lồng nhau tạo hiệu ứng dây xích đan xen, công cụ nào xóa nhanh phần nét bị che khuất tiện lợi nhất?",
            "opts": [
              "Virtual Segment Delete",
              "Graph Paper",
              "Text Tool",
              "3-Point Ellipse"
            ],
            "ans": 0,
            "exp": "Click Virtual Segment Delete vào đúng cung bị che khuất để tạo hiệu ứng đan xen nhanh chóng."
          },
          {
            "q": "Trong CorelDRAW 2020–2024, Knife Tool hỗ trợ những kiểu đường cắt nào?",
            "opts": [
              "Đường thẳng 2 điểm (2-Point Line), Tự do (Freehand) và Đường cong Bézier",
              "Chỉ cắt được theo đường thẳng đứng",
              "Chỉ cắt được theo hình vuông",
              "Chỉ cắt được hình tròn"
            ],
            "ans": 0,
            "exp": "Knife Tool hỗ trợ cả 3 chế độ cắt thẳng, tự do và Bézier rất linh hoạt."
          },
          {
            "q": "Để chỉ cắt một bức ảnh duy nhất nằm trên poster mà không ảnh hưởng đến chữ và nền xung quanh, bước đầu tiên là gì?",
            "opts": [
              "Dùng Pick Tool chọn riêng bức ảnh đó trước khi bật Crop Tool",
              "Xóa tạm chữ và nền rồi vẽ lại",
              "Thu nhỏ cả trang giấy",
              "Tắt màu nền"
            ],
            "ans": 0,
            "exp": "Chọn trước đối tượng giúp giới hạn phạm vi Crop chỉ áp dụng lên đối tượng được chọn."
          }
        ]
      },
      {
        "id": 16,
        "title": "Bài 16. Chỉnh sửa đường cong Bézier nâng cao",
        "simId": "sim-bezier-editor",
        "diagramId": "cd-l16-bezier-advanced",
        "objectives": [
          "Ứng dụng quy tắc \"Điểm cực trị\" (Extrema Points) và tỉ lệ tay nắm 1/3 để tạo đường cong tinh tế đạt chuẩn thiết kế logo quốc tế.",
          "Sử dụng thành thạo các lệnh nâng cao trên Shape Tool: Elastic Mode, Align Nodes, Reflect Nodes, Extend Curve to Close và Reverse Subpaths.",
          "Thực hành đồ lại (Vector Tracing thủ công) các đường cong khó như chữ ký, linh vật và logo uốn lượn với số điểm nút tối giản."
        ],
        "coreTheory": [
          "Sự khác biệt giữa người mới và chuyên gia thiết kế logo nằm ở độ sạch của đường cong Bézier: đường cong chuẩn quốc tế luôn đặt điểm neo tại đúng các cực trị ngang/dọc (góc 0°, 90°, 180°, 270° — gọi là quy tắc điểm cực trị) và giữ tay nắm song song trục X hoặc Y bất cứ khi nào có thể. Tỉ lệ độ dài tay nắm tối ưu thường bằng khoảng 55% bán kính cung tròn (quy tắc κ ≈ 0.55228).",
          "Các công cụ nâng cao trong Shape Tool (F10) giúp chỉnh sửa chuyên sâu: (1) Align Nodes: căn thẳng hàng ngang/dọc chính xác các điểm nút được chọn; (2) Elastic Mode: khi kéo một nút, các nút lân cận co giãn đàn hồi theo như sợi dây cao su; (3) Reflect Nodes Horizontally/Vertically: chỉnh một bên cánh bướm hoặc chiếc khiên, bên đối diện tự động uốn giống hệt theo thời gian thực!",
          "Mẹo kiểm tra độ mượt đường cong (Curvature Check): đảo màu nền đen chữ trắng hoặc phóng to 400% nhìn dọc theo đường biên để phát hiện ngay những chỗ \"gợn sóng\" do đặt sai vị trí tay nắm hoặc dư nút ẩn trùng nhau."
        ],
        "tools": [
          {
            "name": "Align Nodes",
            "role": "Căn chỉnh thẳng hàng ngang/dọc nhiều điểm neo được chọn."
          },
          {
            "name": "Reflect Nodes",
            "role": "Chỉnh sửa đồng thời đối xứng hai bên trái–phải hoặc trên–dưới của hình."
          },
          {
            "name": "Elastic Mode",
            "role": "Biến dạng các điểm nút liền kề mượt mà như dây đàn hồi."
          },
          {
            "name": "Extract Subpath",
            "role": "Tách riêng một đường con ra khỏi đối tượng nhiều đường dẫn."
          }
        ],
        "steps": [
          "Mở mô phỏng Đường cong Bézier ở dưới, bật hiển thị tiếp tuyến và thử chỉnh độ dài 2 tay nắm tạo cung tròn hoàn hảo không bị nhọn đầu.",
          "Thử tạo đường cong chữ S cân đối bằng cách kéo 2 tay nắm ngược chiều nhau cùng độ dài.",
          "Trong CorelDRAW Lab, vẽ một biểu tượng khiên bảo vệ đối xứng bằng Bézier/Pen Tool, sau đó dùng Shape Tool tinh chỉnh các điểm neo sao cho hai bên trái–phải hoàn toàn cân xứng.",
          "Kiểm tra tổng số nút: rút gọn đến mức tối thiểu nhưng vẫn giữ đường nét căng mượt."
        ],
        "shortcuts": [
          {
            "key": "F10 + Quét chọn nút",
            "action": "Chọn cùng lúc nhiều điểm nút để căn hàng hoặc xóa gọn",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Kéo tay nắm",
            "action": "Khóa góc tay nắm theo bội số 15° (rất tiện giữ tay nắm ngang/dọc chuẩn)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Shift + Kéo nút",
            "action": "Di chuyển nút thẳng hàng theo trục X/Y",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế logo cánh chim cách điệu: toàn bộ cánh chim uốn lượn dài 15cm nhưng chỉ sử dụng đúng 6 điểm neo đặt ở các đỉnh cực trị, tay nắm căng đều giúp đường cong mượt tuyệt đối dù in lên xe buýt hay thêu lên áo.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tối ưu đường cong chữ S và hình giọt nước chuẩn cực trị",
          "task": "Dùng mô phỏng Bézier bên dưới, tạo đường cong chữ S có 2 tay nắm song song trục ngang và độ dài bằng nhau, ghi lại tọa độ 4 điểm P0, C1, C2, P3."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Vẽ biểu tượng ngọn lửa / cánh chim tối giản nút neo",
          "task": "Trong CorelDRAW Lab, vẽ biểu tượng ngọn lửa công nghệ (hoặc chiếc khiên) bằng công cụ Bézier/Pen với tối đa 6–8 điểm nút, chỉnh tinh bằng Shape Tool và tô màu gradient xanh ngọc – vàng cam."
        },
        "commonErrors": [
          {
            "err": "Xuất hiện hai điểm neo nằm chồng khít lên nhau tạo vết gãy bí ẩn trên đường viền.",
            "fix": "Phóng to vùng lỗi bằng Zoom Tool, chọn bằng Shape Tool và xóa bớt 1 nút thừa (hoặc kéo nhẹ nút để kiểm tra có nút ẩn phía dưới không)."
          },
          {
            "err": "Đường cong bị \"phẳng lì\" ở giữa hoặc \"nhọn bất thường\" ở đỉnh cung.",
            "fix": "Đặt điểm neo tại đúng cực trị trên/dưới/trái/phải và giữ tay nắm ngang/dọc dài tương đương khoảng 50–60% chiều rộng cung."
          }
        ],
        "summary": "Quy tắc điểm cực trị, tay nắm thẳng trục, số điểm nút tối giản cùng các chế độ Align/Reflect Nodes trên Shape Tool là bí quyết tạo ra những đường cong vector đẳng cấp chuyên nghiệp.",
        "quiz": [
          {
            "q": "Quy tắc \"Điểm cực trị\" (Extrema Points) trong vẽ đường cong Bézier chuyên nghiệp khuyên đặt điểm neo ở đâu?",
            "opts": [
              "Tại các điểm cao nhất, thấp nhất, trái nhất và phải nhất của đường cong",
              "Đặt ngẫu nhiên cách nhau 1mm",
              "Chỉ đặt ở các góc 45 độ",
              "Đặt tất cả vào một điểm"
            ],
            "ans": 0,
            "exp": "Đặt điểm neo tại các cực trị giúp tay nắm nằm ngang/dọc chuẩn, đường cong mượt nhất và ít nút nhất."
          },
          {
            "q": "Chế độ Reflect Nodes trong Shape Tool đặc biệt hữu ích khi chỉnh sửa hình dạng nào?",
            "opts": [
              "Các hình có tính đối xứng hai bên như chiếc khiên, cánh bướm, khuôn mặt, bình hoa",
              "Văn bản dài 5 trang",
              "Ảnh chụp phong cảnh",
              "Bảng số liệu Excel"
            ],
            "ans": 0,
            "exp": "Reflect Nodes tự động phản chiếu thao tác chỉnh nút từ bên trái sang bên phải (hoặc trên xuống dưới)."
          },
          {
            "q": "Để vẽ một hình tròn gần như hoàn hảo bằng 4 điểm neo Bézier, tỉ lệ độ dài tay nắm so với bán kính xấp xỉ bằng bao nhiêu?",
            "opts": [
              "Khoảng 55% bán kính (hằng số κ ≈ 0.552)",
              "10% bán kính",
              "200% bán kính",
              "0% bán kính"
            ],
            "ans": 0,
            "exp": "Theo toán học Bézier bậc 3, hệ số 4(√2 − 1)/3 ≈ 0.55228 tạo cung phần tư hình tròn chính xác nhất."
          },
          {
            "q": "Lệnh Align Nodes trên thanh thuộc tính của Shape Tool dùng để làm gì?",
            "opts": [
              "Căn các điểm neo được chọn thẳng hàng ngang hoặc dọc chính xác",
              "Căn toàn bộ các trang giấy",
              "Tô màu cho điểm neo",
              "Đổi cỡ chữ"
            ],
            "ans": 0,
            "exp": "Align Nodes giúp các cạnh đáy hoặc đỉnh của hình vẽ tay thẳng tắp tuyệt đối."
          },
          {
            "q": "Chế độ Elastic Mode khi kéo một điểm nút bằng Shape Tool tạo hiệu ứng gì?",
            "opts": [
              "Các điểm nút lân cận dịch chuyển mềm mại theo tỷ lệ như kéo dây cao su",
              "Cắt đứt hình làm đôi",
              "Xóa các điểm nút xung quanh",
              "Khóa cứng đường cong"
            ],
            "ans": 0,
            "exp": "Elastic Mode làm biến dạng hình tự nhiên khi kéo nắn các khối hữu cơ."
          },
          {
            "q": "Khi đang kéo tay nắm điều khiển Bézier, giữ phím Ctrl giúp ích gì?",
            "opts": [
              "Khóa hướng tay nắm theo bội số 15° (dễ đặt ngang 0° hoặc dọc 90° tuyệt đối)",
              "Xóa tay nắm",
              "Chuyển màu nền",
              "Thu nhỏ màn hình"
            ],
            "ans": 0,
            "exp": "Giữ Ctrl khi chỉnh tay nắm giúp đặt tay nắm nằm ngang/dọc chính xác theo quy tắc cực trị."
          },
          {
            "q": "Tại sao một logo vẽ thủ công có 12 điểm neo thường được đánh giá cao hơn cùng hình đó nhưng có 180 điểm neo?",
            "opts": [
              "Đường cong mượt toán học, dễ chỉnh sửa, dung lượng nhỏ và máy cắt CNC/Laser chạy trơn không rung",
              "Vì 12 điểm có nhiều màu hơn",
              "Vì 180 điểm không lưu được file",
              "Không có sự khác biệt nào"
            ],
            "ans": 0,
            "exp": "Số nút tối giản tạo đường cong sạch, chuẩn xác và tối ưu cho mọi khâu sản xuất."
          },
          {
            "q": "Lỗi phổ biến nào gây ra \"vết nhọn gai bất thường\" trên đường viền dày dù hình trông rất bình thường ở chế độ xem nhỏ?",
            "opts": [
              "Có hai điểm neo chồng khít lên nhau hoặc tay nắm bị bẻ ngược",
              "Màn hình máy tính bị tối",
              "Chưa bật thước đo",
              "Chọn sai hệ màu RGB"
            ],
            "ans": 0,
            "exp": "Hai nút chồng nhau hoặc tay nắm gập ngược tạo góc rất nhọn khiến đường viền Miter bắn tia gai."
          },
          {
            "q": "Thao tác Reverse Subpaths (Đảo chiều đường dẫn) thường dùng trong trường hợp nào?",
            "opts": [
              "Khi cần đảo chiều mũi tên gắn trên đường cong hoặc chiều chạy của chữ trên đường dẫn",
              "Khi muốn lật ngược màn hình",
              "Khi muốn xóa toàn bộ Layer",
              "Khi muốn tăng độ sáng ảnh"
            ],
            "ans": 0,
            "exp": "Đảo chiều đường dẫn sẽ đảo vị trí điểm đầu (Start Node) và điểm cuối (End Node)."
          },
          {
            "q": "Cách hiệu quả nhất để tự kiểm tra độ mượt thẩm mỹ của một đường cong logo mới vẽ là gì?",
            "opts": [
              "Tô đen đặc trên nền trắng (và đảo ngược trắng trên đen), phóng to nhỏ ở nhiều tỉ lệ và lật gương kiểm tra cân đối",
              "Chỉ nhìn ở mức phóng 20%",
              "Tắt hết đường viền và nền",
              "Chỉ kiểm tra tên file"
            ],
            "ans": 0,
            "exp": "Kiểm tra dạng bóng đen (Silhouette) và lật ngang giúp mắt lập tức phát hiện chỗ lồi lõm hoặc lệch cân bằng."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 4 – Chỉnh sửa đối tượng",
      "questions": [
        {
          "q": "Phím tắt nào chuyển hình chữ nhật hoặc văn bản thành đường cong vector để chỉnh sửa tự do từng điểm nút?",
          "opts": [
            "Ctrl + Q",
            "F10",
            "Ctrl + K",
            "X"
          ],
          "ans": 0,
          "exp": "Ctrl + Q (Convert to Curves) phá vỡ tham số gốc chuyển đối tượng sang đường cong Bézier."
        },
        {
          "q": "Trong Shape Tool (F10), loại điểm nút nào có hai tay nắm luôn thẳng hàng 180° và luôn dài bằng nhau?",
          "opts": [
            "Symmetrical Node",
            "Cusp Node",
            "Line Node",
            "Open Node"
          ],
          "ans": 0,
          "exp": "Symmetrical Node bảo đảm đối xứng tuyệt đối cả góc lẫn độ dài hai tay nắm."
        },
        {
          "q": "Khi dùng Crop Tool mà quên chọn riêng bức ảnh cần cắt, hậu quả gì xảy ra?",
          "opts": [
            "Mọi đối tượng nằm ngoài vùng Crop trên toàn trang đều bị cắt xóa theo",
            "Ảnh không cắt được",
            "Bức ảnh tự phóng to gấp đôi",
            "Phần mềm tự đổi sang hệ màu CMYK"
          ],
          "ans": 0,
          "exp": "Cần chọn trước đối tượng bằng Pick Tool để Crop chỉ áp dụng lên đối tượng đó."
        },
        {
          "q": "Công cụ nào xóa nhanh từng đoạn nét thừa nằm giữa các giao điểm cắt nhau?",
          "opts": [
            "Virtual Segment Delete",
            "Rectangle Tool",
            "Zoom Tool",
            "Artistic Media"
          ],
          "ans": 0,
          "exp": "Virtual Segment Delete nhận diện giao điểm và xóa tức thì đoạn nét thừa."
        },
        {
          "q": "Lệnh Ctrl + Shift + Q thực hiện chuyển đổi gì?",
          "opts": [
            "Chuyển đường viền (Outline) thành một hình khối khép kín độc lập (Object)",
            "Chuyển hình khối thành chữ",
            "Chuyển RGB sang CMYK",
            "Chuyển trang dọc sang trang ngang"
          ],
          "ans": 0,
          "exp": "Ctrl + Shift + Q là Convert Outline to Object."
        }
      ]
    }
  },
  {
    "id": 5,
    "title": "Chương 5. Biến đổi và tổ chức đối tượng",
    "desc": "Làm chủ kỹ thuật nhân bản, biến đổi chính xác (Transformations), căn chỉnh – phân bố (Align & Distribute), Group/Ungroup, thứ tự xếp lớp và quản lý Layer.",
    "lessons": [
      {
        "id": 17,
        "title": "Bài 17. Di chuyển, sao chép và nhân bản đối tượng",
        "simId": "sim-transform",
        "diagramId": "cd-l17-move-copy-dup",
        "objectives": [
          "Thành thạo các phương pháp sao chép nhanh đặc trưng của CorelDRAW: Copy/Paste (Ctrl+C/V), Duplicate (Ctrl+D), Phím dấu cộng (+) trên Numpad và Kéo chuột trái + Click chuột phải.",
          "Hiểu cơ chế \"Smart Duplicate\" (nhớ bước dịch chuyển & góc xoay của Ctrl+D) để tạo dãy họa tiết cách đều cực nhanh.",
          "Điều khiển chính xác khoảng cách di chuyển bằng phím mũi tên (Nudge Distance) và bảng Transformations (Alt + F7)."
        ],
        "coreTheory": [
          "CorelDRAW nổi tiếng với tốc độ nhân bản nhanh bậc nhất thế giới nhờ 4 kỹ thuật: (1) Ctrl + C rồi Ctrl + V dán đè tại chỗ; (2) Nhấn phím dấu + trên bàn phím số (Numpad) nhân bản tại chỗ chỉ bằng 1 phím duy nhất; (3) Kéo đối tượng bằng chuột TRÁI đến vị trí mới, trước khi thả chuột trái hãy nhấp thêm chuột PHẢI (dấu + nhỏ hiện ra cạnh con trỏ) để vừa di chuyển vừa sao chép ngay tức khắc!",
          "Đặc biệt nhất là Smart Duplicate (Ctrl + D): nếu bạn nhấn Ctrl + D nhân bản một hình, kéo hình mới dịch sang phải 30mm (hoặc xoay 30°), rồi tiếp tục nhấn Ctrl + D nhiều lần mà không bỏ chọn, CorelDRAW sẽ tự động lặp lại chính xác bước dịch chuyển/xoay đó tạo thành hàng đều tăm tắp hoặc vòng tròn nan quạt chỉ trong 2 giây!",
          "Để tinh chỉnh vị trí tinh tế bằng bàn phím, dùng 4 phím mũi tên (Nudge): khoảng bước nhảy đặt trực tiếp trên Property Bar khi không chọn đối tượng (ví dụ 1mm). Giữ Shift + mũi tên nhảy xa hơn (Super Nudge), giữ Ctrl + mũi tên nhảy nhỏ mịn hơn (Micro Nudge)."
        ],
        "tools": [
          {
            "name": "Duplicate (Ctrl + D)",
            "role": "Nhân bản thông minh ghi nhớ khoảng dịch chuyển, co giãn và góc xoay."
          },
          {
            "name": "Step and Repeat (Ctrl + Shift + D)",
            "role": "Tạo đồng loạt N bản sao cách đều theo hàng ngang/dọc chuẩn milimet."
          },
          {
            "name": "Transformations Docker (Alt + F7)",
            "role": "Nhập chính xác tọa độ di chuyển và số bản sao (Copies)."
          }
        ],
        "steps": [
          "Trong CorelDRAW Lab, tạo một hình tròn 40px, nhấn nút Duplicate (Ctrl + D) và di chuyển sang phải 60px.",
          "Lặp lại thao tác để tạo một hàng 5 nút trạng thái thẳng hàng.",
          "Thử dùng các phím mũi tên trên bàn phím để dịch chuyển đối tượng đang chọn từng bước chính xác.",
          "Thử dùng bảng thuộc tính X, Y đặt chính xác tọa độ của đối tượng đến từng pixel."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + D",
            "action": "Nhân bản thông minh (Smart Duplicate)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Phím + (Numpad)",
            "action": "Nhân bản nhanh đè đúng tại vị trí cũ",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Kéo chuột trái + Click chuột phải",
            "action": "Vừa di chuyển vừa sao chép đối tượng tức thì",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Alt + F7",
            "action": "Mở Docker Transformations → Position",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Bình trang 10 tấm danh thiếp 90×55mm trên một tờ giấy A3 để tiết kiệm giấy in: dùng Step and Repeat (hoặc Transformations Position) nhập bước X = 90mm, Copies = 1 để nhân cột, sau đó nhập Y = -55mm, Copies = 4 tạo lưới 2×5 chuẩn từng 0.1mm.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tạo dãy chấm tiến trình bằng Duplicate",
          "task": "Trong CorelDRAW Lab, vẽ một hình tròn 36px, dùng Duplicate (Ctrl + D) tạo thành hàng 6 hình tròn đều nhau, sau đó đổi màu chuyển dần từ xanh lá đậm sang xanh ngọc sáng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Dựng lưới bình trang 6 thẻ tem sản phẩm",
          "task": "Trong CorelDRAW Lab, thiết kế 1 tem sản phẩm 140×80px rồi nhân bản sắp xếp thành lưới 2 cột × 3 hàng chính xác với khoảng cách đều 20px giữa các tem."
        },
        "commonErrors": [
          {
            "err": "Nhấn Ctrl + D nhiều lần rồi thấy bản sao cứ bị nhảy lệch xéo lên trên-phải 5mm rất khó chịu.",
            "fix": "Khi không chọn gì, chỉnh giá trị Duplicate Distance trên Property Bar về X = 0, Y = 0 để Ctrl + D nhân bản gọn tại chỗ."
          },
          {
            "err": "Bấm phím + (Numpad) nhiều lần quên mất nên tạo ra 4–5 hình chồng khít lên nhau làm file nặng và máy cắt decal cắt rách giấy.",
            "fix": "Kiểm tra bảng Objects/Layers hoặc chế độ Wireframe để phát hiện và xóa ngay các đối tượng trùng lắp."
          }
        ],
        "summary": "Làm chủ Ctrl + D (Smart Duplicate), Kéo chuột trái + Click chuột phải, Numpad + và Transformations (Alt + F7) giúp nhân bản, sắp lưới và bình trang nhanh gấp 5 lần thao tác thủ công.",
        "quiz": [
          {
            "q": "Phím tắt nhân bản thông minh (Smart Duplicate) có khả năng ghi nhớ bước dịch chuyển/xoay trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + D",
              "Ctrl + R",
              "Ctrl + M",
              "Ctrl + L"
            ],
            "ans": 0,
            "exp": "Ctrl + D nhân bản và ghi nhớ phép biến đổi ngay trước đó để lặp lại liên tiếp."
          },
          {
            "q": "Thao tác chuột đặc trưng của CorelDRAW giúp vừa kéo di chuyển vừa tạo ngay một bản sao ở vị trí mới là gì?",
            "opts": [
              "Giữ chuột trái kéo đến vị trí mới, nhấp thêm chuột phải rồi mới thả chuột trái",
              "Lăn con lăn chuột 3 vòng",
              "Nhấp đúp chuột giữa",
              "Giữ chuột phải rồi nhấn F4"
            ],
            "ans": 0,
            "exp": "Kéo chuột trái + click chuột phải là \"tuyệt chiêu\" sao chép cực nhanh của dân CorelDRAW."
          },
          {
            "q": "Nhấn phím dấu cộng (+) trên cụm bàn phím số (Numpad) khi đang chọn một hình sẽ làm gì?",
            "opts": [
              "Tạo ngay một bản sao nằm chồng khít đúng vị trí hình gốc",
              "Phóng to hình lên 200%",
              "Tăng độ dày viền",
              "Thêm 1 trang giấy mới"
            ],
            "ans": 0,
            "exp": "Numpad + là phím tắt nhân bản tại chỗ không bị lệch tọa độ."
          },
          {
            "q": "Để các bản sao tạo bằng Ctrl + D không bị tự động nhảy lệch lên trên-phải 5mm, ta chỉnh thông số nào về 0, 0?",
            "opts": [
              "Duplicate Distance trên Property Bar (khi không chọn đối tượng nào)",
              "Zoom Level",
              "Outline Width",
              "Page Bleed"
            ],
            "ans": 0,
            "exp": "Đặt Duplicate Distance X = 0, Y = 0 giúp Ctrl + D tạo bản sao đè gọn đúng vị trí gốc."
          },
          {
            "q": "Phím tắt mở Docker Transformations (mục Position) để nhập tọa độ dịch chuyển chính xác là gì?",
            "opts": [
              "Alt + F7",
              "Alt + F4",
              "Ctrl + F1",
              "Shift + F2"
            ],
            "ans": 0,
            "exp": "Alt + F7 mở bảng Transformations → Position (Alt+F8 là Rotate, Alt+F9 là Scale & Mirror, Alt+F10 là Size)."
          },
          {
            "q": "Khi di chuyển đối tượng bằng phím mũi tên (Nudge), giữ thêm phím Ctrl sẽ có tác dụng gì?",
            "opts": [
              "Dịch chuyển bước nhỏ mịn hơn (Micro Nudge)",
              "Xóa đối tượng",
              "Xoay đối tượng 90°",
              "Nhân đôi đối tượng"
            ],
            "ans": 0,
            "exp": "Ctrl + mũi tên = Micro Nudge (bước siêu nhỏ); Shift + mũi tên = Super Nudge (bước lớn)."
          },
          {
            "q": "Công cụ nào chuyên tạo đồng loạt nhiều bản sao cách đều theo số lượng và khoảng cách nhập sẵn?",
            "opts": [
              "Step and Repeat (Ctrl + Shift + D)",
              "Crop Tool",
              "Eraser Tool",
              "Eyedropper Tool"
            ],
            "ans": 0,
            "exp": "Step and Repeat sinh ngay N bản sao cách đều theo chiều ngang/dọc."
          },
          {
            "q": "Tác hại nghiêm trọng nhất khi lỡ nhân bản chồng khít nhiều đối tượng giống hệt nhau lên một chỗ là gì khi cắt decal/CNC?",
            "opts": [
              "Dao cắt sẽ cắt lặp lại nhiều lần tại cùng một đường làm rách decal hoặc cháy cạnh laser",
              "Bản vẽ tự đổi sang màu đỏ",
              "Không thể mở được file",
              "Mất hết chữ trên trang"
            ],
            "ans": 0,
            "exp": "Cắt đúp nhiều lần làm rách vật liệu và tốn thời gian máy; luôn kiểm tra bảng Objects trước khi cắt."
          },
          {
            "q": "Nếu nhấn Ctrl + D nhân bản một thanh dọc, kéo sang phải 20mm rồi nhấn tiếp Ctrl + D thêm 3 lần, ta thu được tổng cộng bao nhiêu thanh cách đều nhau 20mm?",
            "opts": [
              "5 thanh (1 thanh gốc + 4 bản sao)",
              "2 thanh",
              "3 thanh",
              "10 thanh"
            ],
            "ans": 0,
            "exp": "1 gốc + 1 bản sao đầu + 3 bản sao lặp lại = 5 thanh cách đều 20mm."
          },
          {
            "q": "Phím tắt Ctrl + R trong CorelDRAW có tác dụng gì?",
            "opts": [
              "Lặp lại lệnh/thao tác vừa thực hiện gần nhất (Repeat)",
              "Mở công cụ vẽ hình chữ nhật",
              "Xoay đối tượng 180°",
              "Lưu tài liệu"
            ],
            "ans": 0,
            "exp": "Ctrl + R lặp lại chính xác lệnh cuối cùng (như dịch chuyển, đổi màu, xoay...) cho đối tượng khác."
          }
        ]
      },
      {
        "id": 18,
        "title": "Bài 18. Xoay, lật, thay đổi kích thước và làm nghiêng",
        "simId": "sim-transform",
        "diagramId": "cd-l18-rotate-mirror-scale",
        "objectives": [
          "Sử dụng chính xác 5 phép biến đổi hình học: Position, Rotate (Alt+F8), Scale & Mirror (Alt+F9), Size (Alt+F10) và Skew.",
          "Biết cách dời tâm xoay (Rotation Center) và kết hợp nhân bản tạo mặt đồng hồ, bánh răng, hoa văn mandala đối xứng.",
          "Phân biệt Lật ngang (Mirror Horizontally), Lật dọc (Mirror Vertically) và khóa tỉ lệ khi đổi kích thước."
        ],
        "coreTheory": [
          "Bộ 5 phép biến đổi hình học trong Docker Transformations giúp kiểm soát tuyệt đối từng milimet và từng độ góc: Position (Alt+F7), Rotate (Alt+F8), Scale & Mirror (Alt+F9), Size (Alt+F10) và Skew (nghiêng theo trục X/Y).",
          "Kỹ thuật dời tâm xoay (Pivot Point): nhấp lần 2 vào đối tượng để hiện tâm xoay hình tròn giữa hình, sau đó kéo tâm xoay này xuống đáy hình (hoặc tâm một hình tròn khác). Khi xoay với góc 30° và số bản sao Copies = 11 (tổng 12 vạch), bạn tạo ngay mặt đồng hồ 12 giờ chính xác tuyệt đối!",
          "Lật gương (Mirror Horizontally / Mirror Vertically) trên Property Bar lật ngược đối tượng qua trục đứng hoặc trục ngang. Lưu ý: nếu muốn vẽ hình đối xứng như con bướm hoặc chiếc cốc, chỉ cần vẽ thật đẹp NỬA BÊN TRÁI, nhân bản, nhấn Mirror Horizontally rồi ghép dính cạnh giữa lại bằng Weld!"
        ],
        "tools": [
          {
            "name": "Rotate (Alt + F8)",
            "role": "Xoay đối tượng chính xác theo độ và chọn 9 điểm neo tâm xoay chuẩn."
          },
          {
            "name": "Mirror Horizontally / Vertically",
            "role": "Lật ngang hoặc lật dọc đối tượng chỉ bằng 1 cú nhấp chuột."
          },
          {
            "name": "Scale & Size (Alt + F9 / F10)",
            "role": "Thay đổi kích thước theo phần trăm (%) hoặc đơn vị đo thực (mm/px) có khóa tỉ lệ."
          },
          {
            "name": "Skew (Làm nghiêng)",
            "role": "Tạo độ nghiêng động (Shear) cho chữ thể thao, bóng đổ nghiêng hoặc hình khối 3D giả lập."
          }
        ],
        "steps": [
          "Mở mô phỏng Biến đổi hình học bên dưới, thử lần lượt các thanh trượt Góc xoay (0°–360°), Co giãn X/Y, Nghiêng Skew X/Y và nút Lật ngang/Lật dọc.",
          "Chuyển sang CorelDRAW Lab, vẽ một vạch ngắn thẳng đứng làm kim/vạch phút.",
          "Nhân bản và xoay các góc 0°, 30°, 60°, 90°... để dựng mặt đồng hồ tối giản.",
          "Thực hành nút Lật ngang (Flip H) trên một hình tam giác lệch để tạo cặp cánh đối xứng hai bên."
        ],
        "shortcuts": [
          {
            "key": "Alt + F8",
            "action": "Mở Docker Transformations → Rotate (Xoay)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Alt + F9",
            "action": "Mở Docker Transformations → Scale and Mirror",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Alt + F10",
            "action": "Mở Docker Transformations → Size (Kích thước)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Kéo tay nắm xoay",
            "action": "Khóa góc xoay theo bước 15° chuẩn xác",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế logo hình bông sen đối xứng: chỉ vẽ một nửa cánh sen bằng Bézier Tool, nhấn Duplicate, bật Mirror Horizontally rồi đặt điểm neo cạnh phải để lật ghép thành cánh sen cân đối 100%, sau đó xoay nhân bản góc ±30° tạo đài sen.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Thực hành 4 phép biến đổi Xoay – Lật – Co giãn – Nghiêng",
          "task": "Dùng mô phỏng Biến đổi bên dưới thiết lập góc xoay 45°, nghiêng X = 20°, lật ngang và quan sát cách điểm gốc thay đổi vị trí."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế mặt đồng hồ 12 vạch giờ chuẩn xác",
          "task": "Trong CorelDRAW Lab, tạo mặt đồng hồ tròn viền navy, đặt 12 vạch giờ xoay đều quanh tâm (mỗi bước 30°) và 2 kim giờ/phút chỉ 10:10."
        },
        "commonErrors": [
          {
            "err": "Xoay đối tượng theo chiều kim đồng hồ bằng cách nhập +30° nhưng hình lại quay ngược chiều kim đồng hồ.",
            "fix": "Trong CorelDRAW, góc dương (+) quay NGƯỢC chiều kim đồng hồ (chuẩn toán học); muốn quay xuôi chiều kim đồng hồ hãy nhập góc âm (ví dụ -30°)."
          },
          {
            "err": "Nhập chiều rộng mới cho logo nhưng quên khóa ổ khóa Lock Ratio khiến logo bị bóp dẹt méo mó.",
            "fix": "Luôn bật biểu tượng ổ khóa Lock Ratio (Proportional) cạnh ô Width/Height trên Property Bar trước khi nhập kích thước."
          }
        ],
        "summary": "Kết hợp xoay theo góc chính xác (Alt+F8), dời tâm xoay, lật đối xứng (Mirror) và khóa tỉ lệ khi đổi kích thước giúp dựng nhanh mọi thiết kế đối xứng và hình học phức tạp.",
        "quiz": [
          {
            "q": "Trong CorelDRAW, khi nhập góc xoay dương (+45°) trên Property Bar, đối tượng sẽ xoay theo chiều nào?",
            "opts": [
              "Ngược chiều kim đồng hồ",
              "Thuận chiều kim đồng hồ",
              "Lật úp xuống dưới",
              "Không xoay"
            ],
            "ans": 0,
            "exp": "CorelDRAW tuân theo quy ước góc lượng giác: dương (+) ngược chiều kim đồng hồ, âm (−) thuận chiều kim đồng hồ."
          },
          {
            "q": "Để thiết kế một chiếc mặt nạ hoặc cánh bướm đối xứng tuyệt đối, cách làm nhanh và chuẩn nhất là gì?",
            "opts": [
              "Vẽ thật chuẩn một nửa bên trái, nhân bản rồi lật ngang (Mirror Horizontally) ghép vào bên phải",
              "Vẽ tay cả hai bên cùng lúc bằng 2 chuột",
              "Vẽ bằng Eraser",
              "Chỉ vẽ một hình tròn"
            ],
            "ans": 0,
            "exp": "Kỹ thuật vẽ nửa hình + Mirror Horizontally đảm bảo độ đối xứng toán học 100%."
          },
          {
            "q": "Để tạo đủ 12 vạch giờ đều nhau quanh tâm mặt đồng hồ từ 1 vạch gốc, ta thiết lập góc xoay và số bản sao (Copies) trong Rotate (Alt+F8) như thế nào?",
            "opts": [
              "Góc 30°, Copies = 11",
              "Góc 12°, Copies = 12",
              "Góc 45°, Copies = 10",
              "Góc 90°, Copies = 11"
            ],
            "ans": 0,
            "exp": "360° / 12 = 30°; đã có 1 vạch gốc nên cần thêm 11 bản sao."
          },
          {
            "q": "Phím tắt mở Docker Transformations tại thẻ Rotate (Xoay) là gì?",
            "opts": [
              "Alt + F8",
              "Alt + F7",
              "Alt + F9",
              "Alt + F10"
            ],
            "ans": 0,
            "exp": "Alt+F7 Position, Alt+F8 Rotate, Alt+F9 Scale & Mirror, Alt+F10 Size."
          },
          {
            "q": "Biểu tượng ổ khóa (Lock Ratio) bên cạnh ô Width/Height trên Property Bar có tác dụng gì?",
            "opts": [
              "Giữ nguyên tỉ lệ rộng : cao để hình không bị méo khi nhập kích thước mới",
              "Khóa không cho xóa hình",
              "Khóa màu nền",
              "Khóa Layer"
            ],
            "ans": 0,
            "exp": "Khi Lock Ratio đóng, sửa chiều rộng sẽ tự động tính lại chiều cao theo đúng tỉ lệ gốc."
          },
          {
            "q": "Phép biến đổi Skew (Làm nghiêng) thường dùng để tạo hiệu ứng thiết kế nào?",
            "opts": [
              "Chữ nghiêng tốc độ thể thao, hình khối đẳng cự (Isometric) hoặc bóng đổ nghiêng trên mặt đất",
              "Làm tròn 4 góc hình vuông",
              "Xóa phông nền ảnh",
              "Chuyển ảnh sang đen trắng"
            ],
            "ans": 0,
            "exp": "Skew kéo trượt cạnh song song theo trục X hoặc Y tạo cảm giác chuyển động và phối cảnh."
          },
          {
            "q": "Khi kéo tay nắm xoay bằng chuột, giữ phím nào giúp góc xoay nhảy đều theo từng bước 15°?",
            "opts": [
              "Ctrl",
              "Esc",
              "Tab",
              "Spacebar"
            ],
            "ans": 0,
            "exp": "Giữ phím Ctrl khóa góc xoay theo bội số 15° (15°, 30°, 45°, 90°...)."
          },
          {
            "q": "Muốn lật ngược một hình từ trên xuống dưới (như bóng phản chiếu dưới mặt nước), ta dùng nút lệnh nào?",
            "opts": [
              "Mirror Vertically (Lật dọc)",
              "Mirror Horizontally (Lật ngang)",
              "Zoom Out",
              "Break Apart"
            ],
            "ans": 0,
            "exp": "Mirror Vertically lật đối xứng qua trục ngang (trên thành dưới)."
          },
          {
            "q": "Để đặt tâm xoay (Pivot) về đúng cạnh đáy dưới cùng của hình trong Docker Rotate mà không cần kéo tay, ta chọn gì?",
            "opts": [
              "Ô giữa hàng dưới trong lưới 9 điểm Relative Position",
              "Nút Delete",
              "Ô màu đen trên bảng màu",
              "Menu Help"
            ],
            "ans": 0,
            "exp": "Lưới 9 ô neo cho phép chọn chính xác 1 trong 9 vị trí chuẩn (4 góc, 4 trung điểm cạnh, 1 tâm)."
          },
          {
            "q": "Khác biệt giữa thẻ Scale (Alt+F9) và Size (Alt+F10) trong Transformations là gì?",
            "opts": [
              "Scale thay đổi kích thước theo tỉ lệ phần trăm (%), còn Size nhập kích thước tuyệt đối theo đơn vị đo (mm/px)",
              "Scale chỉ dùng cho chữ",
              "Size không khóa được tỉ lệ",
              "Scale tự động lật hình"
            ],
            "ans": 0,
            "exp": "Dùng Scale khi muốn tăng 150% hoặc giảm 50%; dùng Size khi cần đúng 90mm × 55mm."
          }
        ]
      },
      {
        "id": 19,
        "title": "Bài 19. Align and Distribute – Căn chỉnh và phân bố",
        "simId": "sim-logo-layout",
        "diagramId": "cd-l19-align-distribute",
        "objectives": [
          "Thuộc lòng bộ 7 phím tắt căn chỉnh thần tốc của CorelDRAW: L, R, T, B, C, E và P.",
          "Hiểu rõ quy tắc \"Đối tượng chọn cuối cùng là mốc cố định\" (Last Selected Object is Anchor) khi căn hàng.",
          "Sử dụng thành thạo Distribute (phân bố khoảng cách đều theo tâm hoặc theo khe hở Spacing) để tạo bố cục chuyên nghiệp."
        ],
        "coreTheory": [
          "Nếu chỉ được chọn một lý do khiến dân thiết kế yêu CorelDRAW nhất, đó chính là hệ thống phím tắt căn chỉnh 1 phím duy nhất cực kỳ trực quan (dựa theo chữ cái đầu tiếng Anh): L (Left – căn trái), R (Right – căn phải), T (Top – căn trên), B (Bottom – căn dưới), C (Center Vertically – căn giữa trục dọc), E (Center Horizontally – căn giữa trục ngang), và P (Center to Page – đưa thẳng vào chính giữa trang giấy!).",
          "Quy tắc vàng về ĐỐI TƯỢNG MỐC: khi bạn giữ Shift chọn lần lượt đối tượng A rồi đối tượng B, sau đó nhấn L, đối tượng B (đối tượng được chọn CUỐI CÙNG) sẽ đứng yên làm mốc, còn đối tượng A sẽ di chuyển sang thẳng hàng với B! (Lưu ý: nếu chọn bằng cách kéo khung Marquee thì CorelDRAW lấy đối tượng ở lớp dưới cùng làm mốc).",
          "Bên cạnh Align (căn thẳng hàng), Distribute trong bảng Align and Distribute (Ctrl + Shift + A) giúp chia đều khoảng cách giữa 3 đối tượng trở lên: Distribute Centers chia đều theo tâm, còn Distribute Spacing chia đều khoảng trống khe hở (cực hữu ích khi các thẻ hoặc nút bấm có chiều rộng khác nhau!)."
        ],
        "tools": [
          {
            "name": "Align Shortcuts (L, R, T, B, C, E, P)",
            "role": "Căn chỉnh thẳng hàng 1 chạm cực nhanh theo đối tượng mốc hoặc trang giấy."
          },
          {
            "name": "Align and Distribute Docker (Ctrl + Shift + A)",
            "role": "Bảng điều khiển đầy đủ căn chỉnh theo biên, trang, lưới và phân bố khoảng cách đều."
          },
          {
            "name": "Distribute Spacing",
            "role": "Chia đều khe hở giữa nhiều đối tượng có kích thước khác nhau."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab, vẽ 4 hình chữ nhật có kích thước khác nhau nằm rải rác trên trang.",
          "Chọn tất cả 4 hình, nhấn nút Căn đỉnh trên (Align Top) rồi nhấn Phân bố đều ngang (Distribute Horizontally).",
          "Tạo một hình tròn lớn và một ngôi sao nhỏ, chọn cả hai rồi nhấn Căn giữa dọc + Căn giữa ngang (C + E) để đưa ngôi sao vào đúng tâm hình tròn.",
          "Thực hành đưa cả cụm vào chính giữa trang vẽ."
        ],
        "shortcuts": [
          {
            "key": "L / R / T / B",
            "action": "Căn Trái / Phải / Trên / Dưới",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "C / E",
            "action": "Căn giữa theo trục dọc (C) / trục ngang (E)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "P",
            "action": "Đưa đối tượng vào chính giữa trang giấy (Center to Page)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Shift + A",
            "action": "Mở Docker Align and Distribute",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Căn giữa dòng chữ \"CODEHUB\" vào trong một khung nút bấm chữ nhật: dùng Pick Tool chọn chữ trước, giữ Shift chọn khung chữ nhật sau (để khung đứng yên làm mốc), rồi bấm liên tiếp hai phím C và E — chữ nhảy vào đúng tâm nút trong 0.5 giây!",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Luyện tập 6 lệnh căn chỉnh và tâm đồng nhất",
          "task": "Trong CorelDRAW Lab, tạo 1 khung nền chữ nhật, 1 vòng tròn và 1 dòng tiêu đề nằm lệch nhau; sử dụng công cụ Align (C, E) để căn đồng tâm cả 3 đối tượng chính xác."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Thiết kế thanh điều hướng 5 nút cách đều chuẩn Spacing",
          "task": "Trong CorelDRAW Lab, tạo 5 thẻ dịch vụ có màu khác nhau, căn thẳng hàng trên cùng một trục ngang và dùng Distribute để khoảng cách giữa các thẻ đều nhau tuyệt đối."
        },
        "commonErrors": [
          {
            "err": "Muốn căn chữ vào giữa khung nhưng lại chọn khung trước, chọn chữ sau rồi bấm C + E làm cả cái khung bị chạy đi theo chữ!",
            "fix": "Nhớ quy tắc: Chọn đối tượng cần di chuyển TRƯỚC, giữ Shift chọn đối tượng đứng yên làm mốc SAU cùng."
          },
          {
            "err": "Dùng Distribute Centers cho 4 nút bấm có độ dài chữ khác nhau khiến khoảng trống giữa nút dài và nút ngắn bị sít sát nhau.",
            "fix": "Dùng Distribute Spacing (phân bố khe hở) thay vì Distribute Centers khi các đối tượng có kích thước không bằng nhau."
          }
        ],
        "summary": "Bộ phím tắt L, R, T, B, C, E, P cùng quy tắc đối tượng chọn cuối làm mốc và lệnh Distribute Spacing là nền tảng tạo nên bố cục sạch sẽ, thẳng tắp và chuyên nghiệp trong mọi ấn phẩm.",
        "quiz": [
          {
            "q": "Phím tắt đưa đối tượng đang chọn vào chính giữa tâm trang giấy trong CorelDRAW là gì?",
            "opts": [
              "P",
              "C",
              "M",
              "Ctrl + P"
            ],
            "ans": 0,
            "exp": "Phím P (Center to Page) đặt đối tượng đúng trung tâm trang giấy (lưu ý Ctrl + P là in ấn)."
          },
          {
            "q": "Để căn một đối tượng nằm đúng tâm một đối tượng khác, ta nhấn liên tiếp cặp phím nào?",
            "opts": [
              "C và E",
              "L và R",
              "T và B",
              "A và D"
            ],
            "ans": 0,
            "exp": "C căn giữa theo trục đứng (trái-phải), E căn giữa theo trục ngang (trên-dưới) -> C + E đặt đồng tâm."
          },
          {
            "q": "Khi giữ Shift chọn hình tròn A trước, chọn hình vuông B sau rồi nhấn phím L (Align Left), điều gì xảy ra?",
            "opts": [
              "Hình vuông B đứng yên làm mốc, hình tròn A dịch sang thẳng mép trái với B",
              "Hình tròn A đứng yên, hình vuông B di chuyển",
              "Cả hai bay về góc trang giấy",
              "Cả hai bị xóa"
            ],
            "ans": 0,
            "exp": "Đối tượng được chọn CUỐI CÙNG bằng phím Shift luôn là đối tượng neo cố định."
          },
          {
            "q": "Ý nghĩa của 4 phím tắt L, R, T, B lần lượt là gì?",
            "opts": [
              "Trái (Left), Phải (Right), Trên (Top), Dưới (Bottom)",
              "Lớn, Rộng, Thấp, Bé",
              "Layer, Rotate, Trim, Blend",
              "Line, Rectangle, Text, Box"
            ],
            "ans": 0,
            "exp": "Bốn phím tắt lấy đúng chữ cái đầu tiếng Anh của 4 hướng căn biên."
          },
          {
            "q": "Phím tắt mở bảng điều khiển đầy đủ Align and Distribute trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + Shift + A",
              "Ctrl + A",
              "Alt + A",
              "F11"
            ],
            "ans": 0,
            "exp": "Ctrl + Shift + A mở Docker Align and Distribute."
          },
          {
            "q": "Khi cần xếp 4 nút menu có chiều rộng KHÁC NHAU (ví dụ: \"Trang chủ\", \"Khóa học\", \"Lab\", \"Liên hệ\") sao cho khoảng trống giữa các nút đều nhau, ta chọn chế độ nào?",
            "opts": [
              "Distribute Spacing Horizontally",
              "Distribute Centers Horizontally",
              "Align Left",
              "Center to Page"
            ],
            "ans": 0,
            "exp": "Distribute Spacing chia đều đúng phần khe hở giữa các đối tượng bất kể chiều rộng khác nhau."
          },
          {
            "q": "Nhấn phím T khi đang chọn 3 hình nằm lệch cao thấp khác nhau sẽ tạo kết quả gì?",
            "opts": [
              "Mép TRÊN của cả 3 hình thẳng hàng ngang với nhau",
              "Biến cả 3 hình thành văn bản",
              "Cắt hình trên bằng hình dưới",
              "Tô màu xanh ngọc"
            ],
            "ans": 0,
            "exp": "T là Align Top (căn bằng mép trên)."
          },
          {
            "q": "Nếu chỉ chọn DUY NHẤT 1 đối tượng rồi nhấn phím E (không có đối tượng thứ hai), trong CorelDRAW chuyện gì xảy ra?",
            "opts": [
              "Không có thay đổi vì lệnh E cần ít nhất 2 đối tượng (trừ khi bật tùy chọn căn theo trang trong Docker)",
              "Đối tượng biến mất",
              "Đối tượng tự nhân đôi",
              "Mở hộp thoại Export"
            ],
            "ans": 0,
            "exp": "Các phím L/R/T/B/C/E căn giữa các đối tượng với nhau nên cần chọn từ 2 đối tượng trở lên; riêng phím P dùng được cho 1 đối tượng."
          },
          {
            "q": "Muốn căn một chữ nhật thẳng hàng với mép trái của chính tờ giấy thiết kế, ta chọn tùy chọn Align To nào trong Docker Align and Distribute?",
            "opts": [
              "Page Edge (Mép trang giấy)",
              "Active Objects",
              "Grid",
              "Text Baseline"
            ],
            "ans": 0,
            "exp": "Tùy chọn Align Objects To → Page Edge cho phép căn trực tiếp vào 4 mép trang."
          },
          {
            "q": "Vì sao việc sử dụng Align & Distribute lại quan trọng hơn việc căn chỉnh ước lượng bằng mắt thường?",
            "opts": [
              "Đảm bảo độ chính xác tuyệt đối đến từng 0.01mm, tạo sự gọn gàng chuyên nghiệp khi in ấn",
              "Giúp ảnh có thêm nhiều màu",
              "Làm giảm độ phân giải DPI",
              "Bắt buộc để lưu được file"
            ],
            "ans": 0,
            "exp": "Sự thẳng hàng chính xác tạo nhịp điệu thị giác (Visual Hierarchy) sạch sẽ, tin cậy cho bản thiết kế."
          }
        ]
      },
      {
        "id": 20,
        "title": "Bài 20. Group, Ungroup, Order và quản lý Layer",
        "simId": "sim-logo-layout",
        "diagramId": "cd-l20-group-layer",
        "objectives": [
          "Sử dụng thành thạo Group (Ctrl+G), Ungroup (Ctrl+U), Ungroup All và mẹo chọn phần tử con bên trong Group bằng phím Ctrl.",
          "Điều khiển thứ tự xếp chồng trước–sau (Order): To Front of Page (Shift+PgUp), To Back of Page (Shift+PgDn), Forward One (Ctrl+PgUp), Back One (Ctrl+PgDn).",
          "Tổ chức bản vẽ khoa học bằng bảng quản lý Layer (Docker Objects): tạo, đổi tên, ẩn/hiện, khóa/mở khóa và phân tầng lớp nền – nội dung – chữ."
        ],
        "coreTheory": [
          "Khi bản thiết kế có hàng chục đến hàng trăm chi tiết (ví dụ một poster sự kiện hoặc bao bì hộp), việc quản lý cấu trúc là yếu tố sống còn. Nhóm đối tượng (Group – Ctrl + G) gộp nhiều thành phần liên quan (ví dụ biểu tượng + tên logo) thành một khối thống nhất để di chuyển và căn chỉnh không bị rời rạc; khi cần tách ra dùng Ungroup (Ctrl + U). Mẹo cực hay: không cần Ungroup mà chỉ cần giữ phím Ctrl + Click vào một chi tiết bên trong nhóm để chọn và đổi màu riêng chi tiết đó!",
          "Thứ tự xếp chồng (Object Order / Z-Index) quyết định hình nào nằm trên che khuất hình nào nằm dưới: Shift + Page Up đưa lên trên cùng, Shift + Page Down đưa xuống dưới cùng, Ctrl + Page Up nhích lên 1 bậc, Ctrl + Page Down lùi xuống 1 bậc.",
          "Quản lý Layer (Docker Objects) chia bản thiết kế thành các tầng riêng biệt giống các tấm kính trong xếp chồng: ví dụ Layer 1 \"Nen_Background\" (khóa lại để không lỡ kéo lệch), Layer 2 \"Hinh_Anh_Vector\", Layer 3 \"Van_Ban_Text\", Layer 4 \"Khuon_Be_Dieline\" (có thể tắt in hoặc ẩn nhanh). Đặt tên Layer rõ ràng giúp bạn và đồng nghiệp sửa bài cực nhanh."
        ],
        "tools": [
          {
            "name": "Group (Ctrl + G) / Ungroup (Ctrl + U)",
            "role": "Nhóm và rã nhóm các đối tượng liên quan."
          },
          {
            "name": "Object Order (Shift/Ctrl + PgUp/PgDn)",
            "role": "Thay đổi thứ tự xếp chồng lên trên hoặc xuống dưới."
          },
          {
            "name": "Objects / Layers Manager",
            "role": "Tạo, đổi tên, ẩn/hiện (mắt), khóa/mở khóa (ổ khóa) và kéo sắp xếp thứ tự Layer."
          }
        ],
        "steps": [
          "Mở CorelDRAW Lab và quan sát bảng Quản lý Layer & Đối tượng ở cột bên phải.",
          "Tạo 3 Layer đặt tên rõ ràng: \"Nền\", \"Đồ họa\", \"Văn bản\".",
          "Vẽ khung nền trên Layer \"Nền\" rồi nhấn biểu tượng ổ khóa để khóa Layer đó lại.",
          "Vẽ các khối hình trên Layer \"Đồ họa\", chọn cụm hình nhấn Group (Ctrl + G), sau đó thử thay đổi thứ tự Bring to Front / Send to Back và bật/tắt con mắt ẩn/hiện từng Layer."
        ],
        "shortcuts": [
          {
            "key": "Ctrl + G",
            "action": "Nhóm các đối tượng đang chọn (Group)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + U",
            "action": "Bỏ nhóm đối tượng (Ungroup)",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Shift + Page Up / Down",
            "action": "Đưa lên trên cùng / xuống dưới cùng trang",
            "version": "CorelDRAW X7 – 2024"
          },
          {
            "key": "Ctrl + Page Up / Down",
            "action": "Đưa lên 1 bậc / lùi xuống 1 bậc",
            "version": "CorelDRAW X7 – 2024"
          }
        ],
        "realExample": "Thiết kế bao bì hộp trà: tách riêng 4 Layer (Background, Họa tiết lá trà, Nội dung chữ & mã vạch, Khuôn bế Dieline màu Magenta). Khi gửi in offset màu thì ẩn Layer Khuôn bế; khi gửi làm khuôn dao cắt thì chỉ bật Layer Khuôn bế.",
        "practiceBasic": {
          "level": "Cơ bản",
          "title": "Tổ chức bản vẽ 3 Layer có khóa nền",
          "task": "Trong CorelDRAW Lab, tạo 3 Layer (Nền, Biểu tượng, Chữ), đặt 1 hình nền trên Layer Nền rồi khóa lại, vẽ logo trên Layer Biểu tượng và tiêu đề trên Layer Chữ, kiểm tra chức năng ẩn/hiện từng Layer."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Quản lý thứ tự xếp lớp tạo thẻ chồng 3D",
          "task": "Trong CorelDRAW Lab, tạo 3 tấm thẻ màu xếp chồng chéo lên nhau kèm tiêu đề và icon trên mỗi thẻ, nhóm từng thẻ bằng Group rồi hoán đổi thứ tự để thẻ giữa nổi lên trên cùng."
        },
        "commonErrors": [
          {
            "err": "Vẽ toàn bộ 200 đối tượng dồn chung vào 1 Layer duy nhất, đến khi cần chỉnh chữ lại liên tục bấm nhầm kéo lệch phông nền.",
            "fix": "Tách riêng tối thiểu 3 Layer (Nền – Đồ họa – Chữ) và khóa Layer Nền ngay sau khi hoàn thành."
          },
          {
            "err": "Muốn sửa màu một chi tiết nhỏ trong logo đã Group nên bấm Ungroup All làm rã tung hàng chục nhóm lồng nhau.",
            "fix": "Giữ phím Ctrl + Click trực tiếp vào phần tử con cần sửa bên trong Group (các nút chọn biến thành hình tròn nhỏ) mà không cần rã nhóm."
          }
        ],
        "summary": "Group (Ctrl+G), Object Order (Shift/Ctrl + PgUp/PgDn) và tổ chức Layer khoa học (đặt tên, ẩn/hiện, khóa) là chìa khóa kiểm soát gọn gàng các dự án thiết kế phức tạp nhiều chi tiết.",
        "quiz": [
          {
            "q": "Cặp phím tắt Nhóm (Group) và Bỏ nhóm (Ungroup) trong CorelDRAW là gì?",
            "opts": [
              "Ctrl + G và Ctrl + U",
              "Ctrl + N và Ctrl + O",
              "Ctrl + C và Ctrl + V",
              "Ctrl + K và Ctrl + L"
            ],
            "ans": 0,
            "exp": "Ctrl + G gom nhóm đối tượng; Ctrl + U bỏ nhóm."
          },
          {
            "q": "Làm thế nào để chọn và đổi màu RIÊNG một đối tượng con nằm bên trong một Group mà KHÔNG cần Ungroup?",
            "opts": [
              "Giữ phím Ctrl rồi click chuột trực tiếp vào đối tượng con đó",
              "Nhấn F9",
              "Khởi động lại phần mềm",
              "Xóa cả Group rồi vẽ lại"
            ],
            "ans": 0,
            "exp": "Ctrl + Click chọn phần tử con (Child Object) trực tiếp bên trong nhóm."
          },
          {
            "q": "Phím tắt đưa đối tượng đang chọn lên LỚP TRÊN CÙNG của trang (To Front of Page) là gì?",
            "opts": [
              "Shift + Page Up",
              "Ctrl + Page Down",
              "Alt + Page Up",
              "F4"
            ],
            "ans": 0,
            "exp": "Shift + Page Up đưa lên trên cùng; Shift + Page Down đưa xuống dưới cùng."
          },
          {
            "q": "Phím tắt lùi đối tượng xuống ĐÚNG 1 bậc phía sau (Back One) là gì?",
            "opts": [
              "Ctrl + Page Down",
              "Shift + Page Down",
              "Ctrl + Page Up",
              "Alt + Delete"
            ],
            "ans": 0,
            "exp": "Ctrl + Page Down lùi 1 lớp; Ctrl + Page Up tiến lên 1 lớp."
          },
          {
            "q": "Lợi ích lớn nhất của việc khóa (Lock) Layer Nền (Background) trong quá trình thiết kế là gì?",
            "opts": [
              "Tránh vô tình bấm chọn hoặc kéo lệch phông nền khi đang thao tác trên chữ và chi tiết phía trên",
              "Làm nền sáng màu hơn",
              "Giảm dung lượng file đi 90%",
              "Tự động căn giữa chữ"
            ],
            "ans": 0,
            "exp": "Khóa Layer nền giúp thao tác chọn quét (Marquee Select) các chi tiết phía trên cực kỳ thoải mái."
          },
          {
            "q": "Biểu tượng hình con mắt bên cạnh tên mỗi Layer trong bảng quản lý Layer có chức năng gì?",
            "opts": [
              "Ẩn hoặc hiện tạm thời toàn bộ đối tượng thuộc Layer đó",
              "Xóa vĩnh viễn Layer",
              "Phóng to Layer lên 400%",
              "Đổi màu toàn bộ Layer"
            ],
            "ans": 0,
            "exp": "Biểu tượng mắt bật/tắt hiển thị Layer (Visibility) mà không xóa dữ liệu."
          },
          {
            "q": "Trong thiết kế bao bì, vì sao đường khuôn bế (Dieline) luôn được tách sang một Layer riêng ở trên cùng?",
            "opts": [
              "Dễ kiểm tra vị trí cắt gập và dễ tắt đi khi xuất file in màu để đường dao không bị in lên hộp",
              "Vì phần mềm bắt buộc",
              "Để đường khuôn tự đổi màu",
              "Để không mở được trên máy khác"
            ],
            "ans": 0,
            "exp": "Tách riêng Layer khuôn bế giúp kiểm soát chính xác bản in màu và bản làm khuôn dao cắt."
          },
          {
            "q": "Sự khác nhau giữa Ungroup và Ungroup All là gì?",
            "opts": [
              "Ungroup chỉ rã 1 cấp nhóm ngoài cùng; Ungroup All rã toàn bộ các nhóm lồng nhau bên trong",
              "Ungroup xóa luôn đối tượng",
              "Ungroup All chỉ tách chữ",
              "Không có sự khác nhau"
            ],
            "ans": 0,
            "exp": "Ungroup giữ nguyên các nhóm con bên trong; Ungroup All rã sạch tất cả về đối tượng đơn lẻ."
          },
          {
            "q": "Khi kéo một Layer lên vị trí cao hơn trong danh sách Layer Manager, điều gì xảy ra trên trang vẽ?",
            "opts": [
              "Toàn bộ đối tượng trong Layer đó nổi lên che phủ các Layer nằm bên dưới nó",
              "Các đối tượng bị thu nhỏ lại",
              "Màu sắc chuyển sang trắng đen",
              "Trang vẽ tự xoay 90 độ"
            ],
            "ans": 0,
            "exp": "Thứ tự từ trên xuống dưới trong bảng Layer tương ứng trực tiếp với độ ưu tiên hiển thị trước–sau."
          },
          {
            "q": "Trong CorelDRAW, một đối tượng nằm dưới cùng nhưng bị che khuất hoàn toàn, cách nhanh nhất để chọn và đưa nó lên trên cùng là gì?",
            "opts": [
              "Chọn tên đối tượng trong bảng Objects/Layers rồi nhấn Shift + Page Up",
              "Vẽ lại đối tượng mới",
              "Tăng độ phân giải lên 600 DPI",
              "Xuất sang file JPG"
            ],
            "ans": 0,
            "exp": "Bảng Objects/Layers liệt kê mọi đối tượng kể cả đối tượng bị che kín, giúp chọn và chỉnh thứ tự tức thì."
          }
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 5 – Biến đổi và tổ chức đối tượng",
      "questions": [
        {
          "q": "Tổ hợp phím căn một đối tượng vào đúng tâm một đối tượng mốc khác là gì?",
          "opts": [
            "Chọn đối tượng di chuyển trước, giữ Shift chọn mốc sau rồi nhấn C và E",
            "Nhấn L và R",
            "Nhấn Ctrl + G rồi Ctrl + U",
            "Nhấn Alt + F7"
          ],
          "ans": 0,
          "exp": "C + E căn giữa hai chiều theo đối tượng được chọn cuối cùng."
        },
        {
          "q": "Phím tắt đưa đối tượng vào chính giữa trang giấy hiện tại là gì?",
          "opts": [
            "P",
            "C",
            "E",
            "T"
          ],
          "ans": 0,
          "exp": "Phím P là Center to Page."
        },
        {
          "q": "Để nhân bản hàng loạt 12 cánh hoa xoay đều quanh một tâm bằng Transformations → Rotate, cần đặt góc xoay và số Copies bao nhiêu?",
          "opts": [
            "30° và 11 Copies",
            "12° và 12 Copies",
            "60° và 11 Copies",
            "45° và 8 Copies"
          ],
          "ans": 0,
          "exp": "360° / 12 = 30°, cần 11 bản sao cộng 1 gốc thành 12."
        },
        {
          "q": "Phím tắt đưa đối tượng xuống lớp DƯỚI CÙNG của trang (To Back of Page) là gì?",
          "opts": [
            "Shift + Page Down",
            "Ctrl + Page Down",
            "Shift + Page Up",
            "Ctrl + U"
          ],
          "ans": 0,
          "exp": "Shift + Page Down đưa đối tượng xuống dưới cùng trang."
        },
        {
          "q": "Lệnh nào gộp nhiều đối tượng thành một khối thống nhất nhưng vẫn giữ nguyên cấu trúc màu sắc và hình dạng riêng của từng phần tử?",
          "opts": [
            "Group (Ctrl + G)",
            "Weld",
            "Trim",
            "Convert to Bitmap"
          ],
          "ans": 0,
          "exp": "Group gộp nhóm quản lý mà không làm biến đổi màu sắc hay hòa trộn hình học."
        }
      ]
    }
  }
];
