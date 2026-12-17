// CodeHub SQL Curriculum Data - Part 1 (Chapters 1-5, Lessons 1-20, 200 MCQs, 5 Chapter Tests)
window.SQL_CHAPTERS_P1 = [
  {
    "id": 1,
    "title": "Chương 1. Tổng quan về cơ sở dữ liệu",
    "desc": "Nền tảng dữ liệu, cơ sở dữ liệu, hệ quản trị CSDL (DBMS), mô hình quan hệ và so sánh SQLite, MySQL, PostgreSQL.",
    "lessons": [
      {
        "id": 1,
        "title": "Bài 1. Giới thiệu dữ liệu và cơ sở dữ liệu",
        "simId": "sim-table-designer",
        "dbId": "school",
        "objectives": [
          "Phân biệt được Dữ liệu (Data), Thông tin (Information) và Cơ sở dữ liệu (Database).",
          "Giải thích vì sao lưu trữ dữ liệu bằng CSDL vượt trội hơn tệp văn bản hay bảng tính rời rạc.",
          "Nhận diện các ứng dụng thực tế của CSDL trong trường học, ngân hàng, thư viện và thương mại điện tử."
        ],
        "coreTheory": [
          "Dữ liệu (Data) là các sự kiện thô được ghi nhận (ví dụ: \"101\", \"Trần Văn An\", \"8.6\"), còn Thông tin (Information) là dữ liệu đã được xử lý, tổ chức có ý nghĩa phục vụ ra quyết định (ví dụ: \"Học sinh Trần Văn An đạt điểm giỏi 8.6 thuộc lớp 10A1\").",
          "Cơ sở dữ liệu (Database – CSDL) là một tập hợp các dữ liệu có liên quan chặt chẽ với nhau, được tổ chức có cấu trúc, lưu trữ trên máy tính để nhiều người dùng và ứng dụng có thể truy xuất, cập nhật và khai thác nhanh chóng, nhất quán.",
          "So với lưu trữ rời rạc bằng các tệp Excel/Word thủ công, CSDL giải quyết triệt để 4 vấn đề lớn: giảm dư thừa trùng lặp dữ liệu, ngăn ngừa mâu thuẫn khi cập nhật, hỗ trợ hàng nghìn người truy cập đồng thời và bảo vệ an toàn dữ liệu bằng phân quyền."
        ],
        "syntax": "-- Xem danh sách các bảng dữ liệu đang có trong CSDL SQLite\nSELECT name, type FROM sqlite_master WHERE type = 'table';",
        "dialectNotes": [
          "SQLite (SQL Lab): Truy vấn bảng hệ thống sqlite_master để liệt kê bảng.",
          "MySQL: Dùng câu lệnh SHOW TABLES; để xem nhanh danh sách bảng.",
          "PostgreSQL: Dùng \\dt trong psql hoặc truy vấn information_schema.tables."
        ],
        "parts": [
          {
            "token": "SELECT name, type",
            "desc": "Chọn hai cột tên đối tượng và loại đối tượng cần hiển thị."
          },
          {
            "token": "FROM sqlite_master",
            "desc": "Bảng danh mục hệ thống tích hợp sẵn trong SQLite."
          },
          {
            "token": "WHERE type = 'table'",
            "desc": "Lọc chỉ lấy các bảng dữ liệu, bỏ qua index và trigger."
          }
        ],
        "example": {
          "desc": "Khảo sát các bảng đang tồn tại trong CSDL mẫu Quản lý học sinh:",
          "sql": "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;"
        },
        "expectedOutput": {
          "cols": [
            "name"
          ],
          "rows": [
            [
              "clb_tham_gia"
            ],
            [
              "giao_vien"
            ],
            [
              "hoc_sinh"
            ],
            [
              "lop"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab và chọn CSDL mẫu \"1. Quản lý học sinh\" ở cột bên trái.",
          "Quan sát 4 bảng dữ liệu liên kết với nhau: giao_vien, lop, hoc_sinh, clb_tham_gia.",
          "Chạy câu lệnh liệt kê danh sách bảng bằng phím tắt Ctrl + Enter và quan sát kết quả."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Khảo sát danh mục bảng",
          "task": "Mở SQL Lab, chọn lần lượt 3 CSDL mẫu (Quản lý học sinh, Thư viện, Bán hàng) và chạy câu lệnh liệt kê các bảng của từng CSDL."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Phân tích thực thể nghiệp vụ",
          "task": "Dùng mô phỏng Cấu trúc bảng bên dưới để thiết kế bảng thu_vien_sach gồm 4 cột hợp lý cho một thư viện lớp học."
        },
        "commonErrors": [
          {
            "err": "Gõ SHOW TABLES; trong SQLite (SQL Lab) gây lỗi cú pháp.",
            "fix": "SHOW TABLES là cú pháp riêng của MySQL; trong SQLite dùng SELECT name FROM sqlite_master WHERE type = 'table';."
          },
          {
            "err": "Nhầm lẫn giữa ứng dụng phần mềm (như website bán hàng) với chính Cơ sở dữ liệu bên dưới.",
            "fix": "Website là giao diện người dùng; CSDL là kho lưu trữ dữ liệu có cấu trúc phía sau phục vụ website đó."
          }
        ],
        "quiz": [
          {
            "q": "Cơ sở dữ liệu (Database) là gì?",
            "opts": [
              "Tập hợp dữ liệu có liên quan được tổ chức có cấu trúc và lưu trữ trên máy tính để khai thác hiệu quả",
              "Một tập hợp các ảnh rời rạc trên màn hình desktop",
              "Tên một ngôn ngữ lập trình web",
              "Thiết bị phần cứng làm mát CPU"
            ],
            "ans": 0,
            "exp": "CSDL tổ chức dữ liệu có cấu trúc, liên kết logic và tối ưu cho tìm kiếm, cập nhật, bảo mật."
          },
          {
            "q": "Sự khác biệt cơ bản giữa Dữ liệu (Data) và Thông tin (Information) là gì?",
            "opts": [
              "Dữ liệu là các giá trị thô ban đầu; Thông tin là dữ liệu đã được xử lý, tổng hợp mang ý nghĩa phục vụ ra quyết định",
              "Hai khái niệm hoàn toàn giống nhau",
              "Thông tin luôn là số nguyên còn dữ liệu là văn bản",
              "Dữ liệu chỉ tồn tại trên giấy"
            ],
            "ans": 0,
            "exp": "Dữ liệu thô khi được phân tích, gắn ngữ cảnh sẽ trở thành thông tin có giá trị."
          },
          {
            "q": "Ưu điểm lớn nhất của CSDL so với việc lưu danh sách học sinh trong nhiều tệp Word/Excel rời rạc là gì?",
            "opts": [
              "Giảm dư thừa dữ liệu, tránh mâu thuẫn khi cập nhật, hỗ trợ truy cập đồng thời và bảo mật phân quyền",
              "Không cần điện để chạy máy tính",
              "Tự động vẽ tranh minh họa",
              "Không bao giờ cần sao lưu"
            ],
            "ans": 0,
            "exp": "Lưu trữ tập trung có cấu trúc loại bỏ dữ liệu trùng lặp và sai lệch giữa các bản sao."
          },
          {
            "q": "Trong SQLite (môi trường thực thi của SQL Lab), câu lệnh nào dùng để liệt kê danh sách các bảng hiện có?",
            "opts": [
              "SELECT name FROM sqlite_master WHERE type = 'table';",
              "SHOW ALL DATABASES;",
              "LIST TABLES NOW;",
              "PRINT TABLES;"
            ],
            "ans": 0,
            "exp": "SQLite lưu siêu dữ liệu cấu trúc trong bảng hệ thống sqlite_master."
          },
          {
            "q": "Câu lệnh liệt kê nhanh tất cả các bảng trong một CSDL đang chọn của MySQL là gì?",
            "opts": [
              "SHOW TABLES;",
              "SELECT * FROM sqlite_master;",
              "VIEW ALL;",
              "GET TABLES;"
            ],
            "ans": 0,
            "exp": "SHOW TABLES; là lệnh tiện ích đặc trưng của MySQL/MariaDB."
          },
          {
            "q": "Ví dụ nào sau đây minh họa rõ nhất tình trạng \"dư thừa và bất nhất dữ liệu\" khi không dùng CSDL?",
            "opts": [
              "Sửa số điện thoại phụ huynh ở tệp sổ điểm nhưng quên sửa ở tệp danh sách lớp khiến hai nơi ghi hai số khác nhau",
              "Lưu tên trường ở một bảng duy nhất",
              "Sử dụng khóa chính tự tăng",
              "Sao lưu định kỳ dữ liệu"
            ],
            "ans": 0,
            "exp": "Lưu lặp lại thông tin ở nhiều tệp rời dễ dẫn đến xung đột dữ liệu khi cập nhật."
          },
          {
            "q": "Hệ thống nào dưới đây KHÔNG phải là ví dụ điển hình sử dụng CSDL quan hệ?",
            "opts": [
              "Một tệp ghi chú tạm không có cấu trúc chỉ ghi 2 dòng nhắc việc cá nhân",
              "Hệ thống quản lý điểm học sinh toàn trường",
              "Hệ thống đặt vé máy bay và khách sạn",
              "Hệ thống quản lý đơn hàng thương mại điện tử"
            ],
            "ans": 0,
            "exp": "Các hệ thống quản lý nghiệp vụ nhiều thực thể đều cần CSDL có cấu trúc."
          },
          {
            "q": "Tính toàn vẹn dữ liệu (Data Integrity) trong CSDL có nghĩa là gì?",
            "opts": [
              "Dữ liệu luôn chính xác, hợp lệ và tuân thủ các quy tắc ràng buộc nghiệp vụ (ví dụ điểm từ 0 đến 10)",
              "Dữ liệu được viết bằng chữ in hoa",
              "Dữ liệu có kích thước file lớn nhất",
              "Dữ liệu chỉ cho phép đọc"
            ],
            "ans": 0,
            "exp": "Tính toàn vẹn ngăn dữ liệu sai lệch hoặc vô lý lọt vào hệ thống."
          },
          {
            "q": "Vì sao một CSDL trường học nên tách thông tin Lớp học và Học sinh thành hai bảng riêng liên kết với nhau?",
            "opts": [
              "Tránh lặp lại tên lớp và tên GVCN trên hàng trăm dòng học sinh, dễ cập nhật nhất quán tại một nơi duy nhất",
              "Để viết câu lệnh dài hơn",
              "Vì SQL không cho phép bảng có quá 3 cột",
              "Để xóa dữ liệu dễ hơn"
            ],
            "ans": 0,
            "exp": "Tách bảng chuẩn hóa giúp lưu mỗi thông tin gốc đúng một chỗ duy nhất."
          },
          {
            "q": "Khi thiết kế CSDL thực hành trên CodeHub, dữ liệu mẫu nên tuân thủ nguyên tắc an toàn nào?",
            "opts": [
              "Chỉ sử dụng dữ liệu giả lập (synthetic data), tuyệt đối không đưa thông tin cá nhân thật của học sinh/giáo viên",
              "Sao chép toàn bộ danh sách thật của trường lên mạng công khai",
              "Dùng mật khẩu thật làm ví dụ",
              "Kết nối thẳng vào hệ thống tài khoản thật"
            ],
            "ans": 0,
            "exp": "Bảo vệ dữ liệu cá nhân (Privacy) là nguyên tắc đạo đức và bảo mật hàng đầu."
          }
        ],
        "summary": "Cơ sở dữ liệu là nền tảng tổ chức dữ liệu có cấu trúc, đảm bảo nhất quán, chia sẻ đồng thời và truy xuất siêu tốc cho mọi hệ thống phần mềm hiện đại."
      },
      {
        "id": 2,
        "title": "Bài 2. Hệ quản trị cơ sở dữ liệu",
        "simId": "sim-pk-fk",
        "dbId": "school",
        "objectives": [
          "Hiểu rõ khái niệm Hệ quản trị cơ sở dữ liệu (DBMS / RDBMS) và phân biệt DBMS với chính CSDL.",
          "Nắm được 4 chức năng cốt lõi của DBMS: Định nghĩa dữ liệu (DDL), Thao tác dữ liệu (DML), Kiểm soát truy cập/bảo mật (DCL) và Quản lý giao dịch/sao lưu (TCL).",
          "Hiểu kiến trúc Khách – Chủ (Client–Server) so với CSDL nhúng (Embedded như SQLite)."
        ],
        "coreTheory": [
          "Hệ quản trị cơ sở dữ liệu (DBMS – Database Management System) là hệ thống phần mềm chuyên dụng đóng vai trò \"người quản thư thông minh\" đứng giữa người dùng/ứng dụng và kho dữ liệu vật lý: nó nhận câu lệnh SQL, kiểm tra quyền hạn và ràng buộc, tối ưu kế hoạch tìm kiếm, thực thi an toàn và trả về kết quả.",
          "Bốn nhóm chức năng chính của RDBMS: (1) Tạo lập và quản lý cấu trúc bảng (DDL); (2) Thêm, sửa, xóa, truy vấn dữ liệu (DML/DQL); (3) Bảo vệ toàn vẹn, phân quyền người dùng và mã hóa (DCL); (4) Quản lý giao dịch đồng thời, sao lưu và phục hồi khi mất điện (TCL & Recovery).",
          "Hai mô hình triển khai phổ biến: RDBMS Client–Server (như MySQL, PostgreSQL, SQL Server) chạy dịch vụ máy chủ riêng phục vụ hàng nghìn kết nối mạng đồng thời; và RDBMS Nhúng (Embedded) như SQLite lưu toàn bộ CSDL trong duy nhất 1 tệp nhẹ, chạy trực tiếp trong ứng dụng hoặc trình duyệt (nhờ WebAssembly như SQL Lab của CodeHub!)."
        ],
        "syntax": "-- Kiểm tra phiên bản hệ quản trị SQLite đang chạy trong trình duyệt\nSELECT sqlite_version() AS phien_ban_sqlite;",
        "dialectNotes": [
          "SQLite: Dùng SELECT sqlite_version(); (chạy nhúng trực tiếp không cần cài máy chủ).",
          "MySQL: Dùng SELECT VERSION(); (mô hình máy chủ Client–Server, cổng mặc định 3306).",
          "PostgreSQL: Dùng SELECT version(); (mô hình Client–Server, cổng mặc định 5432)."
        ],
        "parts": [
          {
            "token": "sqlite_version()",
            "desc": "Hàm hệ thống trả về chuỗi phiên bản bộ máy SQLite."
          },
          {
            "token": "AS phien_ban_sqlite",
            "desc": "Đặt tên cột hiển thị dễ hiểu bằng bí danh (Alias)."
          }
        ],
        "example": {
          "desc": "Kiểm tra phiên bản bộ máy SQLite thực tế đang thực thi trên SQL Lab:",
          "sql": "SELECT sqlite_version() AS phien_ban_sqlite;"
        },
        "expectedOutput": {
          "cols": [
            "phien_ban_sqlite"
          ],
          "rows": [
            [
              "3.45.2"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab và chạy SELECT sqlite_version(); để xác nhận SQLite WASM đang chạy thật ngay trong trình duyệt của bạn.",
          "Thử chạy PRAGMA foreign_keys; để kiểm tra cơ chế kiểm soát khóa ngoại đang bật (giá trị 1).",
          "Quan sát sơ đồ mô phỏng Khóa chính – Khóa ngoại bên dưới để thấy cách DBMS tự động chặn dữ liệu vi phạm toàn vẹn."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Kiểm tra thông tin hệ quản trị",
          "task": "Chạy lệnh kiểm tra phiên bản SQLite và trạng thái PRAGMA foreign_keys trong SQL Lab."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "So sánh mô hình Embedded vs Client–Server",
          "task": "Trong mô phỏng Khóa chính & Khóa ngoại bên dưới, thử 3 thao tác (chèn hợp lệ, chèn trùng khóa chính, chèn sai khóa ngoại) và giải thích vai trò kiểm soát của DBMS."
        },
        "commonErrors": [
          {
            "err": "Tưởng rằng MySQL hay SQLite là tên của chính dữ liệu bảng học sinh.",
            "fix": "MySQL/SQLite là phần mềm Hệ quản trị CSDL (DBMS); còn dữ liệu học sinh lưu bên trong mới là Cơ sở dữ liệu (Database)."
          },
          {
            "err": "Quên bật PRAGMA foreign_keys = ON khi làm việc với SQLite độc lập khiến khóa ngoại không được kiểm tra.",
            "fix": "Trong SQLite cần bật PRAGMA foreign_keys = ON; (SQL Lab của CodeHub đã tự động bật sẵn cho bạn)."
          }
        ],
        "quiz": [
          {
            "q": "Hệ quản trị cơ sở dữ liệu (DBMS) là gì?",
            "opts": [
              "Hệ thống phần mềm chuyên dụng dùng để tạo lập, lưu trữ, truy vấn, bảo mật và quản lý các cơ sở dữ liệu",
              "Một thiết bị ổ cứng gắn ngoài",
              "Một bảng tính ghi tay trên giấy",
              "Tên của một chiếc máy chủ vật lý"
            ],
            "ans": 0,
            "exp": "DBMS là lớp phần mềm trung gian quản lý toàn bộ vòng đời dữ liệu."
          },
          {
            "q": "Cổng mạng TCP mặc định của MySQL và PostgreSQL lần lượt là bao nhiêu?",
            "opts": [
              "3306 (MySQL) và 5432 (PostgreSQL)",
              "80 và 443",
              "21 và 22",
              "8080 và 9000"
            ],
            "ans": 0,
            "exp": "3306 là cổng chuẩn MySQL, 5432 là cổng chuẩn PostgreSQL."
          },
          {
            "q": "Đặc điểm kiến trúc nổi bật nhất của SQLite so với MySQL và PostgreSQL là gì?",
            "opts": [
              "SQLite là CSDL nhúng (Embedded) không cần tiến trình máy chủ riêng, lưu trọn CSDL trong một tệp duy nhất",
              "SQLite chỉ chạy trên siêu máy tính",
              "SQLite không hỗ trợ câu lệnh SELECT",
              "SQLite bắt buộc trả phí bản quyền theo tháng"
            ],
            "ans": 0,
            "exp": "Nhờ kiến trúc nhúng siêu gọn, SQLite chạy mượt trên điện thoại, thiết bị IoT và ngay trong trình duyệt qua WASM."
          },
          {
            "q": "Chức năng nào dưới đây thuộc vai trò đảm bảo toàn vẹn dữ liệu của DBMS?",
            "opts": [
              "Tự động từ chối chèn học sinh có điểm 15.0 khi cột điểm có ràng buộc CHECK(diem_tb BETWEEN 0 AND 10)",
              "Tự động đổi màu giao diện trình duyệt",
              "Tự động gửi email quảng cáo",
              "Tự động xóa toàn bộ bảng khi sai chính tả"
            ],
            "ans": 0,
            "exp": "DBMS cưỡng chế các ràng buộc PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE và CHECK."
          },
          {
            "q": "Trong SQLite, câu lệnh nào kích hoạt chế độ kiểm tra ràng buộc khóa ngoại (Foreign Key)?",
            "opts": [
              "PRAGMA foreign_keys = ON;",
              "ENABLE ALL KEYS;",
              "SET MYSQL_FK = TRUE;",
              "USE FOREIGN_KEY;"
            ],
            "ans": 0,
            "exp": "SQLite yêu cầu PRAGMA foreign_keys = ON; cho mỗi phiên kết nối để cưỡng chế khóa ngoại."
          },
          {
            "q": "Nhóm lệnh DDL (Data Definition Language) trong DBMS dùng để làm gì?",
            "opts": [
              "Định nghĩa và thay đổi cấu trúc đối tượng CSDL như CREATE, ALTER, DROP",
              "Chỉ dùng để tính tổng doanh thu",
              "Phân quyền người dùng",
              "Hoàn tác giao dịch"
            ],
            "ans": 0,
            "exp": "DDL định nghĩa lược đồ (Schema) của CSDL."
          },
          {
            "q": "Nhóm lệnh DML (Data Manipulation Language) gồm các câu lệnh tiêu biểu nào?",
            "opts": [
              "INSERT, UPDATE, DELETE",
              "CREATE, DROP, ALTER",
              "GRANT, REVOKE",
              "COMMIT, ROLLBACK"
            ],
            "ans": 0,
            "exp": "DML thao tác trực tiếp trên các bản ghi dữ liệu bên trong bảng."
          },
          {
            "q": "Lệnh kiểm tra phiên bản đang chạy trong SQLite là gì?",
            "opts": [
              "SELECT sqlite_version();",
              "SELECT mysql_version();",
              "SHOW VERSION;",
              "PRINT VERSION;"
            ],
            "ans": 0,
            "exp": "Hàm sqlite_version() trả về chuỗi phiên bản bộ máy SQLite."
          },
          {
            "q": "Mô hình RDBMS Client–Server (như PostgreSQL, MySQL) có ưu thế vượt trội trong tình huống nào?",
            "opts": [
              "Hệ thống web/doanh nghiệp có hàng nghìn người dùng đồng thời đọc–ghi dữ liệu qua mạng và cần phân quyền chi tiết",
              "Lưu cài đặt nhỏ của một ứng dụng di động cá nhân offline",
              "Chỉ lưu 1 dòng văn bản",
              "Không cần kết nối mạng"
            ],
            "ans": 0,
            "exp": "Client–Server tối ưu cho đồng thời đa người dùng, phân quyền RBAC và nhân bản máy chủ."
          },
          {
            "q": "Hệ thống SQL Lab trên Học viện CodeHub sử dụng công nghệ gì để chạy SQL thực sự ngay trong trình duyệt mà không chạm vào máy chủ thật?",
            "opts": [
              "SQLite biên dịch sang WebAssembly (sql.js) chạy cô lập trong Web Worker trình duyệt",
              "Kết nối trực tiếp vào Supabase thật của CodeHub",
              "Gọi API AI trả phí để đoán kết quả",
              "Hiển thị ảnh chụp màn hình cố định"
            ],
            "ans": 0,
            "exp": "SQLite WASM chạy cục bộ trong trình duyệt vừa thực thi SQL thật vừa bảo vệ tuyệt đối hệ thống CodeHub."
          }
        ],
        "summary": "DBMS là phần mềm trung gian đảm bảo định nghĩa, truy vấn, toàn vẹn, giao dịch đồng thời và bảo mật dữ liệu; SQLite đại diện mô hình nhúng gọn nhẹ còn MySQL/PostgreSQL đại diện mô hình máy chủ Client–Server."
      },
      {
        "id": 3,
        "title": "Bài 3. Mô hình cơ sở dữ liệu quan hệ",
        "simId": "sim-pk-fk",
        "dbId": "school",
        "objectives": [
          "Hiểu bản chất mô hình dữ liệu quan hệ (Relational Model) do Edgar F. Codd đề xuất năm 1970.",
          "Nắm rõ thuật ngữ tương đương giữa lý thuyết quan hệ và thực tế SQL: Quan hệ (Bảng), Bộ (Bản ghi/Hàng), Thuộc tính (Cột/Trường), Miền giá trị (Kiểu dữ liệu).",
          "Hiểu các đặc trưng của bảng quan hệ chuẩn: giá trị nguyên tử, không có hai hàng trùng hệt nhau, thứ tự hàng/cột không mang ngữ nghĩa cố định."
        ],
        "coreTheory": [
          "Mô hình cơ sở dữ liệu quan hệ (Relational Model) biểu diễn toàn bộ dữ liệu dưới dạng các bảng hai chiều gọi là Quan hệ (Relation / Table). Mỗi hàng là một Bộ (Tuple / Record / Row) đại diện cho một thực thể cụ thể (ví dụ 1 học sinh), và mỗi cột là một Thuộc tính (Attribute / Column / Field) mô tả một đặc điểm (họ tên, ngày sinh, điểm).",
          "Bốn tính chất cốt lõi của một bảng quan hệ chuẩn: (1) Mỗi ô chỉ chứa một giá trị đơn nguyên tử (Atomic Value — không nhồi nhét danh sách nhiều giá trị cách nhau bởi dấu phẩy vào 1 ô); (2) Các giá trị trong cùng một cột phải thuộc cùng một miền kiểu dữ liệu; (3) Tên các cột trong cùng một bảng là duy nhất; (4) Không tồn tại hai hàng trùng lặp hoàn toàn (đảm bảo bởi Khóa chính).",
          "Các bảng liên kết với nhau hoàn toàn bằng GIÁ TRỊ dữ liệu chung (Khóa chính của bảng này xuất hiện làm Khóa ngoại ở bảng kia), không phụ thuộc con trỏ vật lý — nhờ đó câu lệnh SQL cực kỳ linh hoạt và độc lập với cách lưu đĩa."
        ],
        "syntax": "-- Liên kết hai quan hệ hoc_sinh và lop thông qua thuộc tính chung ma_lop\nSELECT hs.ma_hs, hs.ho_ten, l.ten_lop\nFROM hoc_sinh hs\nJOIN lop l ON hs.ma_lop = l.ma_lop;",
        "dialectNotes": [
          "Chuẩn SQL (SQLite, MySQL, PostgreSQL): Đều tuân thủ hoàn toàn mô hình quan hệ chuẩn ANSI SQL."
        ],
        "parts": [
          {
            "token": "hoc_sinh hs",
            "desc": "Quan hệ (bảng) hoc_sinh đặt bí danh ngắn là hs."
          },
          {
            "token": "JOIN lop l",
            "desc": "Kết nối quan hệ hoc_sinh với quan hệ lop."
          },
          {
            "token": "ON hs.ma_lop = l.ma_lop",
            "desc": "Điều kiện liên kết bằng giá trị khóa ngoại ma_lop khớp khóa chính ma_lop."
          }
        ],
        "example": {
          "desc": "Kết nối bảng hoc_sinh và bảng lop trong CSDL Quản lý học sinh:",
          "sql": "SELECT hs.ma_hs, hs.ho_ten, l.ten_lop FROM hoc_sinh hs JOIN lop l ON hs.ma_lop = l.ma_lop LIMIT 4;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "ten_lop"
          ],
          "rows": [
            [
              101,
              "Trần Văn An",
              "Lớp 10A1"
            ],
            [
              102,
              "Lê Thị Bình",
              "Lớp 10A1"
            ],
            [
              103,
              "Nguyễn Minh Châu",
              "Lớp 10A1"
            ],
            [
              104,
              "Phạm Gia Dũng",
              "Lớp 11A1"
            ]
          ]
        },
        "steps": [
          "Quan sát bảng hoc_sinh và bảng lop trong mô phỏng Khóa chính – Khóa ngoại bên dưới.",
          "Xác định đâu là Khóa chính (PK) và đâu là Khóa ngoại (FK) gắn kết hai bảng.",
          "Mở SQL Lab chạy câu lệnh liên kết trên để thấy dữ liệu hai bảng ghép lại tự động theo ma_lop."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Đếm số thuộc tính và bản ghi",
          "task": "Xem cấu trúc bảng hoc_sinh trong SQL Lab và chạy SELECT COUNT(*) FROM hoc_sinh; để đếm số bản ghi."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Phân tích liên kết 3 quan hệ",
          "task": "Viết truy vấn nối bảng hoc_sinh → lop → giao_vien để biết mỗi học sinh do giáo viên nào chủ nhiệm."
        },
        "commonErrors": [
          {
            "err": "Ghi nhiều môn học hoặc nhiều số điện thoại vào cùng một ô (ví dụ \"Toán, Lý, Hóa\") vi phạm tính nguyên tử.",
            "fix": "Tách thành bảng con liên kết bằng khóa ngoại để mỗi ô chỉ lưu đúng một giá trị đơn."
          },
          {
            "err": "Giả định thứ tự dòng trả về của SELECT * luôn cố định mà không viết ORDER BY.",
            "fix": "Theo lý thuyết quan hệ, bảng là một tập hợp không có thứ tự cố định — luôn dùng ORDER BY nếu cần thứ tự cụ thể."
          }
        ],
        "quiz": [
          {
            "q": "Ai là nhà khoa học máy tính đề xuất Mô hình cơ sở dữ liệu quan hệ (Relational Model) vào năm 1970?",
            "opts": [
              "Edgar F. Codd",
              "Alan Turing",
              "Tim Berners-Lee",
              "Linus Torvalds"
            ],
            "ans": 0,
            "exp": "Tiến sĩ Edgar F. Codd (IBM) công bố bài báo kinh điển khai sinh CSDL quan hệ năm 1970."
          },
          {
            "q": "Trong lý thuyết CSDL quan hệ, thuật ngữ \"Bộ\" (Tuple) tương ứng với khái niệm nào trong bảng SQL?",
            "opts": [
              "Một hàng / bản ghi (Row / Record)",
              "Một cột (Column)",
              "Tên cơ sở dữ liệu",
              "Một câu lệnh SQL"
            ],
            "ans": 0,
            "exp": "Quan hệ = Bảng, Bộ = Hàng/Bản ghi, Thuộc tính = Cột/Trường."
          },
          {
            "q": "Thuật ngữ \"Thuộc tính\" (Attribute) trong mô hình quan hệ tương ứng với gì trong bảng SQL?",
            "opts": [
              "Một cột / trường (Column / Field)",
              "Một dòng dữ liệu",
              "Một tệp sao lưu",
              "Một mật khẩu"
            ],
            "ans": 0,
            "exp": "Mỗi cột đại diện cho một thuộc tính mô tả thực thể."
          },
          {
            "q": "Tính chất \"giá trị nguyên tử\" (Atomic Value) trong bảng quan hệ yêu cầu điều gì?",
            "opts": [
              "Mỗi ô (giao của 1 hàng và 1 cột) chỉ lưu một giá trị đơn lẻ, không lưu danh sách nhiều giá trị gộp chung",
              "Mỗi ô phải chứa ít nhất 100 ký tự",
              "Mỗi bảng chỉ có 1 cột",
              "Mọi dữ liệu phải là số nguyên tố"
            ],
            "ans": 0,
            "exp": "Giá trị nguyên tử giúp lọc, sắp xếp và thống kê chính xác bằng SQL."
          },
          {
            "q": "Hai bảng trong mô hình quan hệ liên kết với nhau bằng cách nào?",
            "opts": [
              "Thông qua cặp giá trị Khóa chính (Primary Key) ở bảng cha và Khóa ngoại (Foreign Key) ở bảng con",
              "Bằng cách vẽ đường mũi tên màu đỏ trên ảnh chụp",
              "Bằng cách xếp hai bảng nằm cạnh nhau theo thứ tự chữ cái",
              "Không thể liên kết hai bảng với nhau"
            ],
            "ans": 0,
            "exp": "Liên kết dựa trên giá trị dữ liệu khóa là cốt lõi của RDBMS."
          },
          {
            "q": "Vì sao theo lý thuyết quan hệ, một bảng KHÔNG nên có hai hàng giống hệt nhau 100% ở mọi cột?",
            "opts": [
              "Không thể phân biệt, cập nhật hay xóa chính xác riêng một bản ghi duy nhất",
              "SQL không thể hiển thị 2 hàng",
              "Máy tính sẽ tự tắt nguồn",
              "Không thể dùng lệnh COUNT"
            ],
            "ans": 0,
            "exp": "Khóa chính đảm bảo mỗi bản ghi luôn được định danh duy nhất."
          },
          {
            "q": "Trong một truy vấn SQL không có mệnh đề ORDER BY, thứ tự các hàng trả về có được bảo đảm luôn cố định không?",
            "opts": [
              "Không, bảng quan hệ là tập hợp không có thứ tự vật lý bảo đảm; cần dùng ORDER BY nếu muốn thứ tự xác định",
              "Luôn tự sắp xếp theo bảng chữ cái A-Z",
              "Luôn sắp xếp theo điểm giảm dần",
              "Luôn đảo ngược thứ tự chèn"
            ],
            "ans": 0,
            "exp": "RDBMS có thể trả về theo thứ tự chỉ mục hoặc tối ưu đọc đĩa bất kỳ trừ khi có ORDER BY."
          },
          {
            "q": "Miền giá trị (Domain) của một thuộc tính trong mô hình quan hệ là gì?",
            "opts": [
              "Tập hợp tất cả các giá trị hợp lệ mà cột đó được phép nhận (kiểu dữ liệu và ràng buộc)",
              "Tên trang web của công ty",
              "Số lượng hàng tối đa của bảng",
              "Độ dài mật khẩu"
            ],
            "ans": 0,
            "exp": "Ví dụ miền giá trị của cột diem_tb là số thực từ 0.0 đến 10.0."
          },
          {
            "q": "Trong bảng hoc_sinh(ma_hs, ho_ten, diem_tb, ma_lop), bậc (Degree) của quan hệ này là bao nhiêu?",
            "opts": [
              "4 (tổng số cột/thuộc tính của bảng)",
              "Số lượng học sinh hiện có",
              "10",
              "1"
            ],
            "ans": 0,
            "exp": "Bậc (Degree) = số cột; Lực lượng (Cardinality) = số hàng hiện có."
          },
          {
            "q": "Ví dụ nào VI PHẠM nguyên tắc của bảng quan hệ chuẩn?",
            "opts": [
              "Lưu cột so_dien_thoai chứa đồng thời \"0901..., 0902..., 0903...\" trong cùng 1 ô",
              "Mỗi học sinh có một mã ma_hs duy nhất",
              "Lưu ngày sinh theo chuẩn YYYY-MM-DD",
              "Đặt tên các cột không trùng nhau"
            ],
            "ans": 0,
            "exp": "Gộp nhiều số điện thoại vào một ô phá vỡ tính nguyên tử và gây khó khăn khi tìm kiếm."
          }
        ],
        "summary": "Mô hình quan hệ tổ chức dữ liệu thành các bảng có giá trị nguyên tử, liên kết bằng khóa chính – khóa ngoại và là nền tảng của toàn bộ thế giới SQL hiện đại."
      },
      {
        "id": 4,
        "title": "Bài 4. Giới thiệu SQL, MySQL, SQLite và PostgreSQL",
        "simId": "sim-select",
        "dbId": "school",
        "objectives": [
          "Hiểu bản chất ngôn ngữ truy vấn có cấu trúc SQL (Structured Query Language) và 5 nhóm lệnh chuẩn: DQL, DDL, DML, DCL, TCL.",
          "So sánh chính xác điểm mạnh, điểm khác biệt cú pháp và phạm vi ứng dụng của SQLite, MySQL và PostgreSQL.",
          "Nắm rõ các câu lệnh được hỗ trợ thực thi thật trên SQLite (SQL Lab) so với các lệnh đặc thù máy chủ MySQL/PostgreSQL."
        ],
        "coreTheory": [
          "SQL (Structured Query Language) là ngôn ngữ tiêu chuẩn quốc tế (ANSI/ISO) để giao tiếp với mọi hệ quản trị CSDL quan hệ. SQL mang tính khai báo (Declarative): bạn chỉ cần mô tả BẠN MUỐN LẤY DỮ LIỆU GÌ, còn bộ tối ưu truy vấn của RDBMS sẽ tự chọn cách đọc dữ liệu nhanh nhất.",
          "SQL gồm 5 nhánh chính: DQL (Truy vấn: SELECT), DDL (Định nghĩa cấu trúc: CREATE, ALTER, DROP), DML (Thao tác dữ liệu: INSERT, UPDATE, DELETE), DCL (Phân quyền: GRANT, REVOKE) và TCL (Giao dịch: BEGIN, COMMIT, ROLLBACK, SAVEPOINT).",
          "Ba RDBMS mã nguồn mở phổ biến nhất thế giới: (1) SQLite: siêu nhẹ, chạy nhúng trong 1 tệp, chuẩn mặc định trên Android/iOS/trình duyệt WASM, không có hệ thống user/GRANT hay CREATE DATABASE nhiều DB trong 1 server; (2) MySQL: cực nhanh cho web PHP/WordPress/doanh nghiệp vừa, hỗ trợ AUTO_INCREMENT, ENGINE=InnoDB; (3) PostgreSQL: mạnh mẽ nhất về tuân thủ chuẩn SQL, JSONB, GIS, phân tích dữ liệu lớn và là nền tảng của Supabase (dùng SERIAL / GENERATED ALWAYS AS IDENTITY, ILIKE)."
        ],
        "syntax": "-- Cú pháp SQL chuẩn chạy giống nhau trên SQLite, MySQL và PostgreSQL:\nSELECT ho_ten, diem_tb\nFROM hoc_sinh\nWHERE diem_tb >= 8.5\nORDER BY diem_tb DESC;",
        "dialectNotes": [
          "Khóa chính tự tăng: SQLite dùng INTEGER PRIMARY KEY (AUTOINCREMENT), MySQL dùng INT AUTO_INCREMENT, PostgreSQL dùng SERIAL hoặc GENERATED ALWAYS AS IDENTITY.",
          "Nối chuỗi: SQLite & PostgreSQL dùng toán tử ||, còn MySQL dùng hàm CONCAT(a, b).",
          "Các lệnh máy chủ như CREATE DATABASE, USE, GRANT, REVOKE, CREATE PROCEDURE thuộc MySQL/PostgreSQL (SQLite là CSDL 1 tệp nên không hỗ trợ trực tiếp — SQL Lab có bài hướng dẫn và mô phỏng riêng)."
        ],
        "parts": [
          {
            "token": "SELECT ... FROM ...",
            "desc": "Câu lệnh DQL cốt lõi giống nhau trên hầu hết mọi RDBMS."
          },
          {
            "token": "WHERE ...",
            "desc": "Điều kiện lọc bản ghi chuẩn ANSI SQL."
          },
          {
            "token": "ORDER BY ... DESC",
            "desc": "Sắp xếp kết quả giảm dần chuẩn ANSI SQL."
          }
        ],
        "example": {
          "desc": "Truy vấn chuẩn ANSI SQL lấy học sinh điểm >= 8.5 chạy mượt trên cả SQLite, MySQL và PostgreSQL:",
          "sql": "SELECT ho_ten, diem_tb FROM hoc_sinh WHERE diem_tb >= 8.5 ORDER BY diem_tb DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "diem_tb"
          ],
          "rows": [
            [
              "Hoàng Thu Hà",
              9.5
            ],
            [
              "Lê Thị Bình",
              9.2
            ],
            [
              "Ngô Ngọc Nhi",
              9.1
            ],
            [
              "Vũ Bảo Lan",
              8.9
            ],
            [
              "Trần Văn An",
              8.6
            ]
          ]
        },
        "steps": [
          "Thử thao tác trên mô phỏng SELECT trực quan bên dưới để chọn các cột và xem câu lệnh SQL tự động cập nhật.",
          "Mở SQL Lab và chạy ví dụ chuẩn ANSI SQL ở trên.",
          "Thử gõ lệnh CREATE DATABASE test; trong SQL Lab để xem thông báo giải thích rõ ràng sự khác biệt giữa SQLite với MySQL/PostgreSQL."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Chạy truy vấn chuẩn ANSI SQL",
          "task": "Viết câu lệnh lấy ma_hs, ho_ten, ma_lop từ bảng hoc_sinh sắp xếp theo ma_hs tăng dần."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Phân biệt cú pháp 3 hệ quản trị",
          "task": "Mở ERD Designer trong SQL Lab, chọn 1 bảng mẫu và nhấn chuyển đổi sinh mã SQL lần lượt cho SQLite, MySQL và PostgreSQL để so sánh sự khác biệt kiểu dữ liệu và khóa tự tăng."
        },
        "commonErrors": [
          {
            "err": "Dùng toán tử + để nối chuỗi như trong Python/JS (ví dụ ho_ten + ma_lop) trong SQLite hoặc MySQL.",
            "fix": "Trong SQLite và PostgreSQL dùng toán tử || (ho_ten || ' - ' || ma_lop); trong MySQL dùng hàm CONCAT(ho_ten, ' - ', ma_lop)."
          },
          {
            "err": "Viết dấu nháy kép \"...\" bao quanh chuỗi ký tự trong PostgreSQL/SQL chuẩn.",
            "fix": "Theo chuẩn SQL, chuỗi ký tự luôn dùng DẤU NHÁY ĐƠN ('10A1'); dấu nháy kép dành cho tên cột/bảng chứa ký tự đặc biệt."
          }
        ],
        "quiz": [
          {
            "q": "SQL là viết tắt của cụm từ tiếng Anh nào?",
            "opts": [
              "Structured Query Language",
              "Simple Quick Logic",
              "System Quality Layer",
              "Sequential Queue List"
            ],
            "ans": 0,
            "exp": "SQL = Structured Query Language (Ngôn ngữ truy vấn có cấu trúc)."
          },
          {
            "q": "Trong 5 nhánh lệnh SQL, câu lệnh SELECT thuộc nhánh nào?",
            "opts": [
              "DQL (Data Query Language)",
              "DDL",
              "DCL",
              "TCL"
            ],
            "ans": 0,
            "exp": "DQL chuyên dùng để truy vấn và đọc dữ liệu từ CSDL."
          },
          {
            "q": "Hệ quản trị CSDL quan hệ nào là nền tảng lõi phía sau dịch vụ đám mây Supabase?",
            "opts": [
              "PostgreSQL",
              "SQLite 2",
              "MS Access",
              "FoxPro"
            ],
            "ans": 0,
            "exp": "Supabase xây dựng hoàn toàn trên PostgreSQL kèm Auth, Storage và Row Level Security."
          },
          {
            "q": "Để nối hai chuỗi trong SQLite và PostgreSQL theo chuẩn ANSI SQL, ta dùng toán tử nào?",
            "opts": [
              "Toán tử || (ví dụ a || b)",
              "Toán tử &",
              "Toán tử *",
              "Toán tử /"
            ],
            "ans": 0,
            "exp": "SQLite và PostgreSQL dùng ||; còn MySQL mặc định dùng hàm CONCAT(a, b)."
          },
          {
            "q": "Khác biệt về từ khóa khai báo khóa chính tự tăng giữa MySQL và SQLite là gì?",
            "opts": [
              "MySQL dùng AUTO_INCREMENT; SQLite dùng INTEGER PRIMARY KEY (hoặc AUTOINCREMENT)",
              "Cả hai đều dùng NEXT_ID",
              "SQLite không có khóa chính",
              "MySQL không có số nguyên"
            ],
            "ans": 0,
            "exp": "Mỗi hệ quản trị có cú pháp riêng cho cột tự động tăng ID."
          },
          {
            "q": "Vì sao các lệnh GRANT, REVOKE và CREATE DATABASE KHÔNG được SQLite hỗ trợ thực thi trực tiếp?",
            "opts": [
              "Vì SQLite là CSDL nhúng lưu trong một tệp cục bộ duy nhất, không có mô hình máy chủ đa tài khoản người dùng như MySQL/PostgreSQL",
              "Vì SQLite bị lỗi phần mềm",
              "Vì SQLite chỉ dùng cho đồ họa",
              "Vì các lệnh đó đã bị xóa khỏi SQL"
            ],
            "ans": 0,
            "exp": "Các lệnh quản trị tài khoản/server chỉ tồn tại ở RDBMS Client–Server như MySQL/PostgreSQL."
          },
          {
            "q": "Theo chuẩn SQL, chuỗi văn bản (ví dụ 'Hà Nội') nên được bao trong dấu nào để tương thích tốt nhất cả SQLite, MySQL và PostgreSQL?",
            "opts": [
              "Dấu nháy đơn 'Hà Nội'",
              "Dấu ngoặc vuông [Hà Nội]",
              "Dấu ngoặc nhọn {Hà Nội}",
              "Không cần dấu bao"
            ],
            "ans": 0,
            "exp": "Nháy đơn là chuẩn chung duy nhất cho hằng chuỗi trên mọi RDBMS."
          },
          {
            "q": "SQL là ngôn ngữ lập trình thuộc nhóm mô hình nào?",
            "opts": [
              "Ngôn ngữ khai báo (Declarative — mô tả kết quả cần lấy thay vì viết vòng lặp duyệt từng dòng)",
              "Hợp ngữ máy (Assembly)",
              "Ngôn ngữ đánh dấu giao diện",
              "Ngôn ngữ biên tập ảnh"
            ],
            "ans": 0,
            "exp": "Tính khai báo giúp câu lệnh SQL ngắn gọn và cho phép DBMS tự tối ưu đường chạy."
          },
          {
            "q": "Cặp lệnh nào thuộc nhánh TCL (Transaction Control Language)?",
            "opts": [
              "COMMIT và ROLLBACK",
              "CREATE và DROP",
              "SELECT và WHERE",
              "GRANT và REVOKE"
            ],
            "ans": 0,
            "exp": "TCL quản lý tính nguyên tử của giao dịch (BEGIN, COMMIT, ROLLBACK, SAVEPOINT)."
          },
          {
            "q": "Hệ quản trị nào nổi tiếng hỗ trợ toán tử ILIKE tìm kiếm không phân biệt hoa–thường tích hợp sẵn?",
            "opts": [
              "PostgreSQL",
              "SQLite mặc định",
              "MS-DOS",
              "HTML5"
            ],
            "ans": 0,
            "exp": "ILIKE là toán tử đặc trưng rất tiện lợi của PostgreSQL (SQLite/MySQL dùng LOWER() hoặc collation)."
          }
        ],
        "summary": "SQL là ngôn ngữ khai báo chuẩn toàn cầu chia làm 5 nhánh DQL/DDL/DML/DCL/TCL; nắm rõ phần chung chuẩn ANSI và các khác biệt nhỏ giữa SQLite, MySQL, PostgreSQL giúp bạn làm việc linh hoạt trên mọi nền tảng."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 1 – Tổng quan về Cơ sở dữ liệu",
      "questions": [
        {
          "q": "Mục tiêu lớn nhất khi dùng CSDL quan hệ thay vì nhiều tệp bảng tính rời là gì?",
          "opts": [
            "Tránh dư thừa, mâu thuẫn dữ liệu, hỗ trợ truy xuất nhanh, đồng thời và phân quyền bảo mật",
            "Tăng kích thước ổ đĩa",
            "Không cần cấu trúc cột",
            "Chỉ lưu được văn bản"
          ],
          "ans": 0,
          "exp": "CSDL giải quyết trọn vẹn tính nhất quán và truy xuất đa người dùng."
        },
        {
          "q": "Trong mô hình quan hệ, cặp thuật ngữ (Quan hệ – Bộ – Thuộc tính) tương ứng với gì trong bảng SQL?",
          "opts": [
            "Bảng – Hàng (Bản ghi) – Cột (Trường)",
            "Cột – Bảng – Hàng",
            "Khóa – Chỉ mục – Khung nhìn",
            "Trang – Dòng – Ký tự"
          ],
          "ans": 0,
          "exp": "Quan hệ = Table, Bộ = Row/Record, Thuộc tính = Column/Field."
        },
        {
          "q": "Lệnh liệt kê danh sách bảng trong SQLite là gì?",
          "opts": [
            "SELECT name FROM sqlite_master WHERE type = 'table';",
            "SHOW TABLES;",
            "LIST ALL;",
            "OPEN TABLE;"
          ],
          "ans": 0,
          "exp": "SQLite sử dụng bảng hệ thống sqlite_master."
        },
        {
          "q": "Hai hệ quản trị CSDL quan hệ nguồn mở theo mô hình Client–Server phổ biến nhất hiện nay là gì?",
          "opts": [
            "MySQL và PostgreSQL",
            "SQLite và Notepad",
            "Excel và Word",
            "HTML và CSS"
          ],
          "ans": 0,
          "exp": "MySQL và PostgreSQL là hai RDBMS Client–Server hàng đầu thế giới."
        },
        {
          "q": "Nhóm lệnh DDL (CREATE, ALTER, DROP) đảm nhiệm vai trò gì?",
          "opts": [
            "Định nghĩa và thay đổi cấu trúc bảng, khung nhìn, chỉ mục trong CSDL",
            "Thêm sửa xóa bản ghi",
            "Tính tổng và trung bình",
            "Hoàn tác giao dịch"
          ],
          "ans": 0,
          "exp": "DDL quản lý cấu trúc (Schema) của CSDL."
        }
      ]
    }
  },
  {
    "id": 2,
    "title": "Chương 2. Thiết kế cơ sở dữ liệu",
    "desc": "Cấu trúc bảng–trường–bản ghi, hệ thống kiểu dữ liệu SQL đa hệ quản trị, khóa chính–khóa ngoại–ràng buộc và mô hình thực thể liên kết ERD.",
    "lessons": [
      {
        "id": 5,
        "title": "Bài 5. Bảng, trường và bản ghi",
        "simId": "sim-table-designer",
        "dbId": "school",
        "objectives": [
          "Hiểu rõ cấu trúc phân cấp: Cơ sở dữ liệu → Bảng (Table) → Trường/Cột (Column) & Bản ghi/Hàng (Row).",
          "Nắm quy tắc đặt tên bảng và tên cột chuyên nghiệp chuẩn snake_case không dấu, rõ nghĩa, tránh từ khóa trùng của SQL.",
          "Biết đọc cấu trúc bảng thực tế bằng PRAGMA table_info (SQLite) hoặc DESCRIBE (MySQL)."
        ],
        "coreTheory": [
          "Một Bảng (Table) biểu diễn một loại thực thể độc lập (ví dụ `hoc_sinh`, `sach`, `don_hang`). Mỗi Trường/Cột (Column/Field) định nghĩa một thuộc tính cố định cùng kiểu dữ liệu và ràng buộc, còn mỗi Bản ghi/Hàng (Record/Row) là một cá thể dữ liệu cụ thể.",
          "Quy ước đặt tên chuẩn công nghiệp (Naming Convention): sử dụng chữ thường không dấu nối bằng gạch dưới `snake_case` (ví dụ `ma_hs`, `ngay_sinh`, `diem_tb`), tuyệt đối không dùng khoảng trắng, ký tự tiếng Việt có dấu hoặc từ khóa dành riêng của SQL (như `order`, `group`, `select`, `table`, `user`) để câu lệnh luôn sạch, dễ viết và tương thích mượt giữa SQLite, MySQL, PostgreSQL.",
          "Để kiểm tra thiết kế cấu trúc cột của một bảng đang có (tên cột, kiểu dữ liệu, có cho NULL không, giá trị mặc định, có phải PK không), ta dùng `PRAGMA table_info(ten_bang);` trong SQLite hoặc `DESCRIBE ten_bang;` trong MySQL."
        ],
        "syntax": "-- Xem chi tiết cấu trúc các trường của bảng hoc_sinh (SQLite)\nPRAGMA table_info(hoc_sinh);",
        "dialectNotes": [
          "SQLite: PRAGMA table_info(hoc_sinh); trả về cid, name, type, notnull, dflt_value, pk.",
          "MySQL: DESCRIBE hoc_sinh; hoặc SHOW COLUMNS FROM hoc_sinh;.",
          "PostgreSQL: \\d hoc_sinh trong psql hoặc truy vấn information_schema.columns."
        ],
        "parts": [
          {
            "token": "PRAGMA table_info(...)",
            "desc": "Lệnh đặc biệt của SQLite truy vấn siêu dữ liệu các cột của bảng."
          },
          {
            "token": "notnull / pk",
            "desc": "Giá trị 1 nghĩa là cột bắt buộc NOT NULL hoặc là Khóa chính."
          }
        ],
        "example": {
          "desc": "Kiểm tra danh sách trường và thuộc tính của bảng hoc_sinh:",
          "sql": "PRAGMA table_info(hoc_sinh);"
        },
        "expectedOutput": {
          "cols": [
            "cid",
            "name",
            "type",
            "notnull",
            "dflt_value",
            "pk"
          ],
          "rows": [
            [
              0,
              "ma_hs",
              "INTEGER",
              0,
              null,
              1
            ],
            [
              1,
              "ho_ten",
              "TEXT",
              1,
              null,
              0
            ],
            [
              2,
              "gioi_tinh",
              "TEXT",
              1,
              null,
              0
            ],
            [
              3,
              "ngay_sinh",
              "TEXT",
              0,
              null,
              0
            ],
            [
              4,
              "diem_tb",
              "REAL",
              0,
              null,
              0
            ],
            [
              5,
              "ma_lop",
              "TEXT",
              0,
              null,
              0
            ],
            [
              6,
              "email",
              "TEXT",
              0,
              null,
              0
            ]
          ]
        },
        "steps": [
          "Thực hành trên mô phỏng Cấu trúc bảng bên dưới: thử thêm 1 cột mới, đổi kiểu dữ liệu và đánh dấu Khóa chính.",
          "Mở SQL Lab chạy PRAGMA table_info(hoc_sinh); và quan sát cột nào có pk = 1 và notnull = 1.",
          "So sánh cách đặt tên chuẩn snake_case của tất cả 10 CSDL mẫu trong SQL Lab."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Đọc cấu trúc bảng bằng PRAGMA",
          "task": "Trong SQL Lab (CSDL Quản lý bán hàng), chạy PRAGMA table_info(san_pham); để xem đủ 5 cột và kiểu dữ liệu của bảng sản phẩm."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Thiết kế chuẩn bảng lưu hồ sơ sách",
          "task": "Dùng mô phỏng Cấu trúc bảng thiết kế bảng sach gồm 5 trường đúng chuẩn snake_case (ma_sach, tieu_de, tac_gia, nam_xb, gia_bia) với kiểu dữ liệu phù hợp."
        },
        "commonErrors": [
          {
            "err": "Đặt tên bảng là \"order\" hoặc tên cột là \"Họ và Tên\" có dấu cách gây lỗi cú pháp liên tục.",
            "fix": "Đặt tên chuẩn snake_case không dấu như don_hang, ho_ten để không bao giờ phải bọc dấu ngoặc kép/backtick."
          },
          {
            "err": "Gộp thông tin của hai thực thể khác hẳn nhau (như Khách hàng + Sản phẩm + Đơn hàng) vào chung 1 bảng khổng lồ.",
            "fix": "Mỗi bảng chỉ đại diện cho đúng 1 loại thực thể hoặc 1 mối quan hệ rõ ràng."
          }
        ],
        "quiz": [
          {
            "q": "Trong bảng SQL, một hàng ngang đại diện cho một đối tượng cụ thể (ví dụ 1 học sinh) được gọi là gì?",
            "opts": [
              "Bản ghi (Record / Row)",
              "Trường (Field)",
              "Khóa ngoại",
              "Kiểu dữ liệu"
            ],
            "ans": 0,
            "exp": "Mỗi hàng (Row) lưu đầy đủ thông tin của một bản ghi thực thể."
          },
          {
            "q": "Trong SQLite, lệnh nào hiển thị chi tiết tên cột, kiểu dữ liệu, NOT NULL và khóa chính của bảng hoc_sinh?",
            "opts": [
              "PRAGMA table_info(hoc_sinh);",
              "SHOW TABLE hoc_sinh;",
              "PRINT SCHEMA hoc_sinh;",
              "OPEN hoc_sinh;"
            ],
            "ans": 0,
            "exp": "PRAGMA table_info() trả về bảng mô tả từng cột của bảng."
          },
          {
            "q": "Quy tắc đặt tên cột nào sau đây được khuyến nghị tốt nhất trong SQL hiện đại?",
            "opts": [
              "ngay_sinh (snake_case chữ thường không dấu)",
              "Ngày Sinh Của Em!",
              "select",
              "123-ngay sinh"
            ],
            "ans": 0,
            "exp": "snake_case không dấu, không khoảng trắng và không trùng từ khóa SQL giúp tương thích 100% mọi RDBMS."
          },
          {
            "q": "Trong MySQL, lệnh tương đương với PRAGMA table_info(hoc_sinh) để xem cấu trúc bảng là gì?",
            "opts": [
              "DESCRIBE hoc_sinh; (hoặc DESC hoc_sinh;)",
              "SELECT VERSION();",
              "DROP TABLE hoc_sinh;",
              "COMMIT;"
            ],
            "ans": 0,
            "exp": "DESCRIBE là lệnh chuẩn xem định nghĩa cột trong MySQL."
          },
          {
            "q": "Tại sao KHÔNG nên đặt tên một bảng đơn hàng là `order`?",
            "opts": [
              "Vì ORDER là từ khóa dành riêng của SQL (trong ORDER BY), rất dễ gây lỗi cú pháp",
              "Vì chữ order quá ngắn",
              "Vì SQL không hỗ trợ chữ O",
              "Vì tên bảng phải bằng số"
            ],
            "ans": 0,
            "exp": "Nên đặt là `don_hang` hoặc `orders` để tránh đụng từ khóa SQL."
          },
          {
            "q": "Trong kết quả của PRAGMA table_info(hoc_sinh), giá trị pk = 1 ở cột ma_hs cho biết điều gì?",
            "opts": [
              "ma_hs là Khóa chính (Primary Key) của bảng",
              "ma_hs chỉ nhận giá trị bằng 1",
              "ma_hs bị ẩn",
              "ma_hs là cột cuối cùng"
            ],
            "ans": 0,
            "exp": "Cột pk >= 1 đánh dấu thứ tự tham gia khóa chính của bảng."
          },
          {
            "q": "Cột notnull = 1 trong kết quả PRAGMA table_info có ý nghĩa gì?",
            "opts": [
              "Cột đó có ràng buộc NOT NULL — bắt buộc phải có giá trị, không được bỏ trống NULL",
              "Cột đó luôn bằng NULL",
              "Cột đó chứa số 0",
              "Cột đó đã bị xóa"
            ],
            "ans": 0,
            "exp": "NOT NULL ngăn việc chèn bản ghi thiếu thông tin bắt buộc."
          },
          {
            "q": "Khi thiết kế bảng `khach_hang`, cột nào sau đây thuộc đúng thực thể Khách hàng?",
            "opts": [
              "ma_kh, ten_kh, dien_thoai, dia_chi",
              "ten_san_pham, ton_kho, gia_nhap",
              "so_phong, tang_khach_san",
              "ma_sach, so_trang"
            ],
            "ans": 0,
            "exp": "Mỗi bảng chỉ chứa các thuộc tính mô tả trực tiếp cho thực thể của chính bảng đó."
          },
          {
            "q": "Giá trị NULL trong một ô của bảng SQL có ý nghĩa chính xác là gì?",
            "opts": [
              "Chưa có giá trị / không xác định (khác hoàn toàn với số 0 hoặc chuỗi rỗng '')",
              "Bằng đúng số 0",
              "Bằng khoảng trắng",
              "Báo hiệu bảng bị hỏng"
            ],
            "ans": 0,
            "exp": "NULL biểu thị sự vắng mặt của dữ liệu, không phải số 0."
          },
          {
            "q": "Trong một bảng SQL hợp lệ, điều nào sau đây BẮT BUỘC đúng về tên các cột?",
            "opts": [
              "Tên các cột trong cùng một bảng không được trùng lặp nhau",
              "Mọi bảng phải có ít nhất 20 cột",
              "Tên cột phải viết bằng chữ in hoa",
              "Tên cột phải bắt đầu bằng chữ số"
            ],
            "ans": 0,
            "exp": "Mỗi cột trong cùng một bảng phải có tên phân biệt duy nhất."
          }
        ],
        "summary": "Bảng – Trường – Bản ghi là bộ khung vật lý của CSDL quan hệ; đặt tên chuẩn snake_case không dấu và dùng PRAGMA table_info giúp kiểm soát cấu trúc sạch sẽ, ít lỗi."
      },
      {
        "id": 6,
        "title": "Bài 6. Kiểu dữ liệu trong SQL",
        "simId": "sim-table-designer",
        "dbId": "sales",
        "objectives": [
          "Phân loại 4 nhóm kiểu dữ liệu cốt lõi: Số nguyên (INTEGER/BIGINT), Số thực/Tiền tệ (REAL/DECIMAL/NUMERIC), Chuỗi (TEXT/VARCHAR/CHAR) và Ngày giờ/Logic (DATE/TIMESTAMP/BOOLEAN).",
          "Hiểu rõ cơ chế Storage Classes (5 kiểu lưu trữ linh hoạt: NULL, INTEGER, REAL, TEXT, BLOB) của SQLite so với kiểu dữ liệu chặt (Strict Typing) của MySQL và PostgreSQL.",
          "Chọn đúng kiểu dữ liệu cho tiền tệ, số điện thoại, điểm số và ngày tháng tránh lỗi sai số dấu phẩy động."
        ],
        "coreTheory": [
          "Chọn đúng kiểu dữ liệu giúp tiết kiệm bộ nhớ, tăng tốc truy vấn và ngăn dữ liệu rác: (1) Số nguyên (INTEGER, BIGINT) dùng cho ID, số lượng, năm sinh, tiền VND nguyên; (2) Số thực & thập phân chính xác (DECIMAL(12,2)/NUMERIC cho tiền tệ đô-la/kế toán, REAL/DOUBLE cho điểm số đo đạc — tuyệt đối tránh FLOAT cho kế toán tài chính vì sai số làm tròn nhị phân!); (3) Chuỗi ký tự: VARCHAR(n) độ dài biến thiên, CHAR(n) cố định, TEXT văn bản dài — lưu ý Số điện thoại (như \"0901234567\") và Mã bưu điện PHẢI dùng TEXT/VARCHAR chứ KHÔNG dùng INTEGER kẻo mất số 0 đầu!; (4) Ngày giờ: DATE, TIME, DATETIME/TIMESTAMP theo chuẩn ISO 8601 `YYYY-MM-DD`.",
          "Khác biệt quan trọng giữa các hệ quản trị: SQLite sử dụng 5 Storage Classes linh hoạt (NULL, INTEGER, REAL, TEXT, BLOB) và hỗ trợ bảng `STRICT` từ SQLite 3.37+; trong SQLite ngày tháng thường lưu dạng chuỗi ISO `TEXT` ('2026-03-15') giúp so sánh và sắp xếp trực tiếp chính xác 100%, còn boolean lưu `0`/`1`. Ngược lại, MySQL và PostgreSQL có các kiểu `DATE`, `DATETIME`/`TIMESTAMP`, `BOOLEAN`, `DECIMAL(p,s)` kiểm tra chặt chẽ hơn."
        ],
        "syntax": "-- Sử dụng hàm typeof() trong SQLite để kiểm tra kiểu lưu trữ thực tế\nSELECT ma_sp, ten_sp, typeof(don_gia) AS kieu_gia, typeof(ten_sp) AS kieu_ten\nFROM san_pham LIMIT 3;",
        "dialectNotes": [
          "SQLite: 5 kiểu lưu trữ (NULL, INTEGER, REAL, TEXT, BLOB); ngày tháng lưu chuẩn ISO TEXT 'YYYY-MM-DD'.",
          "MySQL: INT, BIGINT, DECIMAL(10,2), VARCHAR(255), TEXT, DATE, DATETIME, TINYINT(1) cho Boolean.",
          "PostgreSQL: INTEGER, NUMERIC(10,2), VARCHAR(n), TEXT, DATE, TIMESTAMPTZ, BOOLEAN, JSONB."
        ],
        "parts": [
          {
            "token": "typeof(don_gia)",
            "desc": "Hàm SQLite trả về kiểu lưu trữ thực tế (integer, real, text, null, blob)."
          },
          {
            "token": "LIMIT 3",
            "desc": "Giới hạn hiển thị 3 dòng đầu tiên."
          }
        ],
        "example": {
          "desc": "Kiểm tra kiểu dữ liệu thực tế của các cột trong bảng san_pham:",
          "sql": "SELECT ma_sp, typeof(ma_sp) AS kieu_ma, typeof(ten_sp) AS kieu_ten, typeof(don_gia) AS kieu_gia FROM san_pham LIMIT 3;"
        },
        "expectedOutput": {
          "cols": [
            "ma_sp",
            "kieu_ma",
            "kieu_ten",
            "kieu_gia"
          ],
          "rows": [
            [
              1,
              "integer",
              "text",
              "integer"
            ],
            [
              2,
              "integer",
              "text",
              "integer"
            ],
            [
              3,
              "integer",
              "text",
              "integer"
            ]
          ]
        },
        "steps": [
          "Dùng mô phỏng Cấu trúc bảng bên dưới chọn kiểu dữ liệu phù hợp cho từng trường.",
          "Chạy câu lệnh dùng typeof() trong SQL Lab trên bảng hoc_sinh (thử cả cột diem_tb kiểu real và email có giá trị null).",
          "Thử dùng CAST(diem_tb AS INTEGER) để quan sát phép ép kiểu trong SQL."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Kiểm tra kiểu dữ liệu bằng typeof()",
          "task": "Trên CSDL Quản lý học sinh, chạy truy vấn hiển thị ho_ten, typeof(diem_tb), typeof(email) cho 5 học sinh đầu tiên."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Ép kiểu dữ liệu tính toán",
          "task": "Trên CSDL Quản lý điểm, thử sự khác nhau giữa 7 / 2 (chia nguyên) và CAST(7 AS REAL) / 2 (chia thực) bằng SELECT."
        },
        "commonErrors": [
          {
            "err": "Lưu số điện thoại (0912345678) hoặc số CCCD (001209...) bằng kiểu INTEGER làm mất sạch số 0 ở đầu!",
            "fix": "Số điện thoại, CCCD, mã số sinh viên không dùng để cộng trừ nên BẮT BUỘC lưu kiểu TEXT / VARCHAR."
          },
          {
            "err": "Lưu ngày tháng theo định dạng \"15/03/2026\" (DD/MM/YYYY) làm ORDER BY sắp xếp sai hoàn toàn (ngày 02/12 đứng trước 15/01)!",
            "fix": "Luôn lưu ngày tháng theo chuẩn ISO 8601 YYYY-MM-DD ('2026-03-15') để so sánh và sắp xếp luôn đúng."
          }
        ],
        "quiz": [
          {
            "q": "Kiểu dữ liệu nào phù hợp NHẤT để lưu số điện thoại (ví dụ \"0901234567\") hoặc số căn cước bắt đầu bằng số 0?",
            "opts": [
              "TEXT / VARCHAR (chuỗi ký tự)",
              "INTEGER",
              "REAL / FLOAT",
              "BOOLEAN"
            ],
            "ans": 0,
            "exp": "Nếu lưu kiểu số nguyên, các chữ số 0 ở đầu sẽ bị tự động cắt mất và không thể chứa dấu +84 hay dấu gạch nối."
          },
          {
            "q": "Định dạng chuỗi ngày tháng chuẩn ISO 8601 nào đảm bảo so sánh >, < và ORDER BY luôn chính xác trong SQLite?",
            "opts": [
              "YYYY-MM-DD (ví dụ 2026-03-15)",
              "DD/MM/YYYY (15/03/2026)",
              "MM-DD-YY",
              "Ngày 15 tháng 3"
            ],
            "ans": 0,
            "exp": "Thứ tự Năm → Tháng → Ngày khớp hoàn toàn với thứ tự từ điển (lexicographical order)."
          },
          {
            "q": "Trong các hệ thống tài chính kế toán (MySQL/PostgreSQL), kiểu dữ liệu nào được ưu tiên lưu số tiền có phần thập phân để tránh sai số làm tròn nhị phân?",
            "opts": [
              "DECIMAL(p, s) hoặc NUMERIC(p, s) (hoặc lưu đơn vị nhỏ nhất bằng BIGINT/INTEGER)",
              "FLOAT",
              "TEXT",
              "BLOB"
            ],
            "ans": 0,
            "exp": "FLOAT/REAL có sai số biểu diễn nhị phân (ví dụ 0.1 + 0.2 = 0.30000000000000004), còn DECIMAL chính xác tuyệt đối."
          },
          {
            "q": "SQLite có 5 lớp lưu trữ cơ bản (Storage Classes) nào?",
            "opts": [
              "NULL, INTEGER, REAL, TEXT, BLOB",
              "INT, FLOAT, CHAR, BOOL, ARRAY",
              "NUMBER, STRING, OBJECT, DATE, XML",
              "BYTE, WORD, DWORD, QWORD, BIT"
            ],
            "ans": 0,
            "exp": "Mọi giá trị trong SQLite đều được lưu dưới một trong 5 lớp: NULL, INTEGER, REAL, TEXT, BLOB."
          },
          {
            "q": "Sự khác nhau chính giữa VARCHAR(50) và CHAR(50) trong MySQL/PostgreSQL là gì?",
            "opts": [
              "VARCHAR(50) chỉ chiếm dung lượng đúng bằng độ dài chuỗi thực tế (tối đa 50); CHAR(50) luôn đệm khoảng trắng cố định đủ 50 ký tự",
              "CHAR không lưu được chữ cái",
              "VARCHAR chỉ lưu được số",
              "Hai kiểu hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Dùng CHAR cho mã cố định chiều dài (như mã quốc gia 'VN'), VARCHAR cho họ tên/địa chỉ có độ dài thay đổi."
          },
          {
            "q": "Trong SQLite, biểu thức `SELECT 5 / 2;` trả về kết quả là bao nhiêu?",
            "opts": [
              "2 (phép chia số nguyên lấy phần nguyên; muốn ra 2.5 cần viết 5.0 / 2 hoặc CAST(5 AS REAL) / 2)",
              "2.5",
              "3",
              "Lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Chia hai số nguyên trong SQLite và PostgreSQL thực hiện phép chia nguyên — cực kỳ hay gặp khi tính phần trăm!"
          },
          {
            "q": "Hàm nào trong SQLite trả về tên kiểu dữ liệu thực tế của một giá trị hoặc cột?",
            "opts": [
              "typeof(x)",
              "datatype(x)",
              "kind(x)",
              "vartype(x)"
            ],
            "ans": 0,
            "exp": "typeof() trả về 'integer', 'real', 'text', 'null' hoặc 'blob'."
          },
          {
            "q": "Kiểu BLOB trong SQL dùng để lưu loại dữ liệu nào?",
            "opts": [
              "Dữ liệu nhị phân thô (Binary Large Object như ảnh, tệp đính kèm)",
              "Chỉ lưu số nguyên âm",
              "Chỉ lưu ngày tháng",
              "Chỉ lưu giá trị True/False"
            ],
            "ans": 0,
            "exp": "BLOB lưu mảng byte nhị phân (thực tế web thường lưu file lên Storage và chỉ lưu đường dẫn URL kiểu TEXT vào DB)."
          },
          {
            "q": "Trong PostgreSQL, kiểu dữ liệu đặc trưng nào rất mạnh để lưu và đánh chỉ mục dữ liệu bán cấu trúc JSON?",
            "opts": [
              "JSONB",
              "BLOB2",
              "VARCHAR_JSON",
              "CSVTYPE"
            ],
            "ans": 0,
            "exp": "JSONB (Binary JSON) là thế mạnh nổi tiếng của PostgreSQL."
          },
          {
            "q": "Hàm chuyển đổi kiểu dữ liệu chuẩn ANSI SQL chạy giống nhau trên SQLite, MySQL và PostgreSQL là gì?",
            "opts": [
              "CAST(giá_trị AS kiểu_dữ_liệu)",
              "TO_TYPE(x)",
              "PARSE_IT(x)",
              "MAKE(x)"
            ],
            "ans": 0,
            "exp": "CAST(expr AS type) là cú pháp ép kiểu chuẩn trên mọi hệ quản trị."
          }
        ],
        "summary": "Lựa chọn chuẩn kiểu dữ liệu (TEXT cho mã/SĐT, INTEGER/NUMERIC cho tiền tệ, REAL cho điểm đo, ISO YYYY-MM-DD cho ngày) là nền tảng đảm bảo độ chính xác và hiệu năng của CSDL."
      },
      {
        "id": 7,
        "title": "Bài 7. Khóa chính, khóa ngoại và các ràng buộc",
        "simId": "sim-pk-fk",
        "dbId": "school",
        "objectives": [
          "Nắm vững vai trò và quy tắc của 6 ràng buộc toàn vẹn (Constraints): PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK và DEFAULT.",
          "Phân biệt khóa chính đơn (Single PK) và khóa chính phức hợp (Composite PK như trong bảng chi_tiet_don(ma_dh, ma_sp)).",
          "Hiểu các hành vi tham chiếu ON DELETE CASCADE / SET NULL / RESTRICT của khóa ngoại."
        ],
        "coreTheory": [
          "Ràng buộc (Constraints) là \"hàng rào luật pháp\" do DBMS tự động thực thi để bảo vệ dữ liệu sạch 100%: (1) PRIMARY KEY (Khóa chính): định danh duy nhất mỗi bản ghi — luôn thỏa mãn DUY NHẤT (Unique) và KHÔNG RỖNG (Not Null); một bảng chỉ có tối đa 1 khóa chính (có thể gồm 1 cột hoặc ghép nhiều cột tạo thành Khóa chính phức hợp).",
          "(2) FOREIGN KEY (Khóa ngoại): cột ở bảng con tham chiếu đến khóa chính của bảng cha, đảm bảo Toàn vẹn tham chiếu (Referential Integrity) — bạn không thể xếp học sinh vào lớp `99Z` chưa từng tồn tại trong bảng `lop`, và không thể xóa lớp `10A1` khi vẫn còn học sinh đang học trong lớp đó (trừ khi khai báo `ON DELETE CASCADE` hoặc `ON DELETE SET NULL`).",
          "(3) Bốn ràng buộc bổ trợ quan trọng: `NOT NULL` (không được bỏ trống), `UNIQUE` (không trùng giá trị như email/CCCD), `CHECK(...)` (kiểm tra biểu thức điều kiện như `diem_tb BETWEEN 0 AND 10`, `don_gia > 0`), và `DEFAULT` (tự điền giá trị mặc định nếu người dùng bỏ qua khi INSERT)."
        ],
        "syntax": "CREATE TABLE chi_tiet_don (\n  ma_dh INTEGER NOT NULL REFERENCES don_hang(ma_dh) ON DELETE CASCADE,\n  ma_sp INTEGER NOT NULL REFERENCES san_pham(ma_sp),\n  so_luong INTEGER NOT NULL DEFAULT 1 CHECK(so_luong > 0),\n  PRIMARY KEY (ma_dh, ma_sp)\n);",
        "dialectNotes": [
          "SQLite: Hỗ trợ đầy đủ PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, DEFAULT (cần PRAGMA foreign_keys = ON).",
          "MySQL: Lưu ý các phiên bản MySQL cũ (< 8.0.16) phân tích cú pháp CHECK nhưng bỏ qua; từ MySQL 8.0.16+ thực thi CHECK đầy đủ.",
          "PostgreSQL: Thực thi chặt chẽ toàn bộ 6 ràng buộc chuẩn ANSI SQL ngay từ đầu."
        ],
        "parts": [
          {
            "token": "PRIMARY KEY (ma_dh, ma_sp)",
            "desc": "Khóa chính phức hợp gồm 2 cột đảm bảo 1 sản phẩm không lặp 2 dòng trong cùng 1 đơn."
          },
          {
            "token": "REFERENCES don_hang(ma_dh)",
            "desc": "Khai báo khóa ngoại trỏ về khóa chính của bảng cha don_hang."
          },
          {
            "token": "ON DELETE CASCADE",
            "desc": "Tự động xóa các dòng chi tiết nếu đơn hàng cha bị xóa."
          },
          {
            "token": "CHECK(so_luong > 0)",
            "desc": "Chặn nhập số lượng âm hoặc bằng 0."
          }
        ],
        "example": {
          "desc": "Kiểm tra danh sách khóa ngoại đang được thiết lập trên bảng hoc_sinh:",
          "sql": "PRAGMA foreign_key_list(hoc_sinh);"
        },
        "expectedOutput": {
          "cols": [
            "id",
            "seq",
            "table",
            "from",
            "to",
            "on_update",
            "on_delete",
            "match"
          ],
          "rows": [
            [
              0,
              0,
              "lop",
              "ma_lop",
              "ma_lop",
              "NO ACTION",
              "NO ACTION",
              "NONE"
            ]
          ]
        },
        "steps": [
          "Thử thao tác trên mô phỏng Khóa chính – Khóa ngoại bên dưới: chèn một học sinh có ma_lop không tồn tại để thấy DBMS từ chối lỗi Foreign Key.",
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy PRAGMA foreign_key_list(hoc_sinh); để xem liên kết khóa ngoại thực tế.",
          "Thử chèn một bản ghi có diem_tb = 12 vào hoc_sinh để chứng kiến ràng buộc CHECK bảo vệ dữ liệu tức thời."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Kiểm tra khóa ngoại bằng PRAGMA",
          "task": "Trên CSDL Quản lý bán hàng, chạy PRAGMA foreign_key_list(chi_tiet_don); để xem cả hai khóa ngoại của bảng chi tiết đơn."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tạo bảng có đủ 6 loại ràng buộc",
          "task": "Trong SQL Lab, tạo một bảng `thanh_vien_clb` có PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK và DEFAULT rồi thử chèn 1 dòng hợp lệ."
        },
        "commonErrors": [
          {
            "err": "Xóa một bản ghi ở bảng cha (ví dụ xóa lớp 10A1) khi vẫn còn học sinh tham chiếu tới, gây lỗi FOREIGN KEY constraint failed.",
            "fix": "Phải xóa hoặc chuyển lớp cho các học sinh ở bảng con trước khi xóa bản ghi cha (hoặc cấu hình ON DELETE SET NULL / CASCADE có chủ đích)."
          },
          {
            "err": "Nhầm rằng cột khóa ngoại cũng không được phép chứa giá trị NULL.",
            "fix": "Khóa ngoại ĐƯỢC phép chứa NULL (ví dụ học sinh mới nhập học chưa phân lớp) trừ khi bạn gắn thêm ràng buộc NOT NULL."
          }
        ],
        "quiz": [
          {
            "q": "Hai tính chất bắt buộc của một Khóa chính (PRIMARY KEY) là gì?",
            "opts": [
              "Giá trị luôn duy nhất (không trùng) và không bao giờ được nhận giá trị NULL",
              "Luôn là chuỗi văn bản và có thể để trống NULL",
              "Có thể trùng lặp giữa các hàng",
              "Mỗi bảng bắt buộc có ít nhất 3 khóa chính"
            ],
            "ans": 0,
            "exp": "Khóa chính = UNIQUE + NOT NULL, mỗi bảng chỉ có duy nhất một khóa chính."
          },
          {
            "q": "Ràng buộc nào đảm bảo giá trị của một cột ở bảng con phải tồn tại trong khóa chính của bảng cha?",
            "opts": [
              "FOREIGN KEY (Khóa ngoại)",
              "DEFAULT",
              "ORDER BY",
              "DISTINCT"
            ],
            "ans": 0,
            "exp": "Khóa ngoại duy trì tính toàn vẹn tham chiếu (Referential Integrity) giữa hai bảng."
          },
          {
            "q": "Khóa chính phức hợp (Composite Primary Key) `PRIMARY KEY (ma_dh, ma_sp)` có ý nghĩa gì?",
            "opts": [
              "Cặp giá trị (ma_dh, ma_sp) kết hợp lại phải duy nhất — một đơn hàng có thể mua nhiều sản phẩm khác nhau nhưng không lặp cùng 1 sản phẩm ở 2 dòng",
              "ma_dh không được lặp lại",
              "ma_sp không được lặp lại",
              "Cả hai cột đều phải bằng nhau"
            ],
            "ans": 0,
            "exp": "Khóa chính phức hợp cực kỳ phổ biến ở các bảng trung gian của mối quan hệ nhiều–nhiều (n–n)."
          },
          {
            "q": "Khi khai báo khóa ngoại kèm `ON DELETE CASCADE`, chuyện gì xảy ra nếu xóa một bản ghi ở bảng cha?",
            "opts": [
              "Các bản ghi con đang tham chiếu tới bản ghi cha đó cũng tự động bị xóa theo",
              "Bản ghi cha không thể xóa được",
              "Cột khóa ngoại biến thành số 0",
              "Toàn bộ bảng bị xóa sạch"
            ],
            "ans": 0,
            "exp": "CASCADE tự động dọn dẹp dữ liệu con liên đới (cần dùng cẩn trọng với dữ liệu kế toán/lịch sử!)."
          },
          {
            "q": "Sự khác nhau giữa ràng buộc UNIQUE và PRIMARY KEY là gì?",
            "opts": [
              "Một bảng chỉ có 1 PRIMARY KEY (không cho phép NULL), nhưng có thể có nhiều cột UNIQUE (và cột UNIQUE thường cho phép NULL)",
              "UNIQUE cho phép trùng giá trị",
              "PRIMARY KEY không thể là số nguyên",
              "Hai ràng buộc giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Ví dụ bảng học sinh có PK là ma_hs, đồng thời cột email và cccd đều có thể đặt UNIQUE."
          },
          {
            "q": "Ràng buộc nào dùng để chặn người dùng nhập điểm trung bình nhỏ hơn 0 hoặc lớn hơn 10?",
            "opts": [
              "CHECK (diem_tb >= 0 AND diem_tb <= 10)",
              "DEFAULT 10",
              "UNIQUE",
              "FOREIGN KEY"
            ],
            "ans": 0,
            "exp": "CHECK kiểm tra điều kiện logic trên mỗi bản ghi khi INSERT hoặc UPDATE."
          },
          {
            "q": "Ràng buộc `DEFAULT 'Bạc'` trên cột `hang_tv` có tác dụng gì?",
            "opts": [
              "Nếu câu lệnh INSERT không chỉ định giá trị cho hang_tv, hệ thống tự động điền 'Bạc'",
              "Mọi khách hàng bắt buộc mãi mãi là hạng Bạc không đổi được",
              "Xóa các khách hàng không phải hạng Bạc",
              "Bắt lỗi nếu nhập hạng Vàng"
            ],
            "ans": 0,
            "exp": "DEFAULT cung cấp giá trị mặc định tiện lợi khi bỏ qua cột lúc chèn."
          },
          {
            "q": "Cột Khóa ngoại (Foreign Key) có được phép chứa giá trị NULL không?",
            "opts": [
              "Có, nếu không gắn thêm ràng buộc NOT NULL (ví dụ lớp chưa phân công GVCN thì ma_gvcn là NULL)",
              "Tuyệt đối không bao giờ",
              "Chỉ khi là khóa chính",
              "Chỉ trong MySQL"
            ],
            "ans": 0,
            "exp": "NULL trên FK biểu thị thực thể hiện chưa liên kết với bản ghi cha nào."
          },
          {
            "q": "Lệnh kiểm tra danh sách khóa ngoại của một bảng trong SQLite là gì?",
            "opts": [
              "PRAGMA foreign_key_list(ten_bang);",
              "SHOW FK;",
              "SELECT FK FROM ten_bang;",
              "CHECK KEYS;"
            ],
            "ans": 0,
            "exp": "PRAGMA foreign_key_list() liệt kê bảng cha, cột nguồn và cột đích của từng FK."
          },
          {
            "q": "Nếu một bảng cha vẫn còn dữ liệu con tham chiếu tới (và khóa ngoại mặc định NO ACTION/RESTRICT), khi bạn chạy DELETE bản ghi cha thì DBMS sẽ làm gì?",
            "opts": [
              "Từ chối xóa và báo lỗi vi phạm ràng buộc khóa ngoại để tránh tạo bản ghi mồ côi (Orphan Record)",
              "Tự động xóa cả CSDL",
              "Bỏ qua không báo lỗi nhưng vẫn xóa",
              "Đổi tên bảng cha"
            ],
            "ans": 0,
            "exp": "Bảo vệ chống bản ghi mồ côi là vai trò cốt lõi của toàn vẹn tham chiếu."
          }
        ],
        "summary": "Khóa chính, Khóa ngoại cùng NOT NULL, UNIQUE, CHECK, DEFAULT tạo thành hệ thống bảo vệ toàn vẹn dữ liệu vững chắc ngay từ tầng CSDL."
      },
      {
        "id": 8,
        "title": "Bài 8. Mô hình thực thể – liên kết ERD",
        "simId": "sim-erd",
        "dbId": "library",
        "objectives": [
          "Hiểu đầy đủ các thành phần của sơ đồ ERD (Entity-Relationship Diagram): Thực thể (Entity), Thuộc tính (Attribute), Mối quan hệ (Relationship) và Bản số (Cardinality).",
          "Phân biệt và thiết kế chuẩn 3 loại mối quan hệ: Một–Một (1–1), Một–Nhiều (1–n) và Nhiều–Nhiều (n–n).",
          "Biết quy tắc chuyển đổi sơ đồ ERD sang các bảng quan hệ (đặc biệt cách tách quan hệ n–n thành bảng trung gian chứa 2 khóa ngoại)."
        ],
        "coreTheory": [
          "Mô hình thực thể – liên kết (ERD – Entity-Relationship Diagram) là \"bản vẽ kiến trúc\" của cơ sở dữ liệu trước khi viết bất kỳ dòng lệnh `CREATE TABLE` nào. Trong ký hiệu chân chim (Crow's Foot Notation) hiện đại: mỗi hình chữ nhật là một Bảng/Thực thể (liệt kê PK, FK và các thuộc tính), các đường nối biểu thị mối quan hệ với đầu gạch thẳng (`|`) nghĩa là \"1\" và đầu chân chim 3 nhánh (`∈`) nghĩa là \"Nhiều\".",
          "Ba loại mối quan hệ cốt lõi và quy tắc chuyển sang bảng SQL: (1) Quan hệ 1–1 (Một công dân – Một số hộ chiếu): đặt khóa ngoại kèm UNIQUE ở một trong hai bảng; (2) Quan hệ 1–n (Một Lớp có Nhiều Học sinh; Một Thể loại có Nhiều Sách): LUÔN đặt Khóa ngoại ở phía bảng NHIỀU (n) trỏ về Khóa chính phía bảng MỘT (1)!",
          "(3) Quan hệ n–n (Một Sinh viên học Nhiều Môn học & Một Môn học có Nhiều Sinh viên; Một Đơn hàng có Nhiều Sản phẩm & Một Sản phẩm nằm trong Nhiều Đơn hàng): RDBMS KHÔNG lưu trực tiếp n–n trong 2 bảng mà BẮT BUỘC tạo một **Bảng trung gian (Junction / Associative Table)** như `ket_qua`, `chi_tiet_don`, `phieu_muon` chứa khóa ngoại trỏ về cả hai bảng gốc (kèm các thuộc tính riêng của mối quan hệ như `diem_thi`, `so_luong`, `ngay_muon`)!"
        ],
        "syntax": "-- Chuyển quan hệ n-n (DonHang <-> SanPham) thành bảng trung gian chi_tiet_don\n-- DonHang (1) <--- (n) chi_tiet_don (n) ---> (1) SanPham\nSELECT dh.ma_dh, sp.ten_sp, ct.so_luong\nFROM don_hang dh\nJOIN chi_tiet_don ct ON dh.ma_dh = ct.ma_dh\nJOIN san_pham sp ON ct.ma_sp = sp.ma_sp;",
        "dialectNotes": [
          "Mô hình ERD độc lập với hệ quản trị — cùng một sơ đồ ERD có thể sinh ra mã CREATE TABLE cho SQLite, MySQL hoặc PostgreSQL bằng công cụ ERD Designer trên CodeHub!"
        ],
        "parts": [
          {
            "token": "1–n (Một – Nhiều)",
            "desc": "Đặt FK ở bảng phía Nhiều (ví dụ ma_lop nằm trong hoc_sinh)."
          },
          {
            "token": "n–n (Nhiều – Nhiều)",
            "desc": "Tách thành 2 quan hệ 1–n thông qua bảng trung gian."
          }
        ],
        "example": {
          "desc": "Quan sát quan hệ n–n giữa doc_gia và sach được giải quyết qua bảng trung gian phieu_muon:",
          "sql": "SELECT dg.ho_ten, s.tieu_de, pm.ngay_muon FROM phieu_muon pm JOIN doc_gia dg ON pm.ma_dg = dg.ma_dg JOIN sach s ON pm.ma_sach = s.ma_sach LIMIT 4;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "tieu_de",
            "ngay_muon"
          ],
          "rows": [
            [
              "Độc giả A",
              "Nhập môn SQL & CSDL",
              "2026-01-05"
            ],
            [
              "Độc giả A",
              "Python Thực Chiến",
              "2026-01-15"
            ],
            [
              "Độc giả B",
              "Vũ trụ trong vỏ hạt dẻ",
              "2026-01-18"
            ],
            [
              "Độc giả C",
              "Nhập môn SQL & CSDL",
              "2026-02-01"
            ]
          ]
        },
        "steps": [
          "Kéo thả và chuyển đổi 3 chế độ quan hệ 1–1, 1–n, n–n trên mô phỏng ERD ngay bên dưới.",
          "Mở tab ERD Designer trong SQL Lab, thử tải sơ đồ ERD của CSDL Quản lý thư viện và kiểm tra lỗi thiết kế tự động.",
          "Nhấn nút \"Sinh mã SQL\" trong ERD Designer cho cả 3 hệ quản trị SQLite, MySQL, PostgreSQL."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Phân loại 3 mối quan hệ 1–1, 1–n, n–n",
          "task": "Trên mô phỏng ERD bên dưới, chuyển đổi giữa 1–1, 1–n và n–n rồi quan sát bảng trung gian xuất hiện khi chọn n–n."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Thiết kế ERD Hệ thống Quản lý Phòng khám",
          "task": "Mở ERD Designer trong SQL Lab, dựng 3 bảng `bac_si`, `benh_nhan` và bảng trung gian `lich_kham` (quan hệ n–n), thiết lập đủ PK/FK rồi xuất mã CREATE TABLE và sơ đồ SVG."
        },
        "commonErrors": [
          {
            "err": "Trong quan hệ 1–n (1 Lớp – n Học sinh), lại đặt cột `ma_hs` vào bảng `lop` khiến 1 lớp chỉ chứa được đúng 1 học sinh!",
            "fix": "Luôn nhớ quy tắc: Khóa ngoại luôn đặt ở phía NHIỀU (đặt `ma_lop` vào bảng `hoc_sinh`)."
          },
          {
            "err": "Cố gắng tạo 10 cột `san_pham_1, san_pham_2, ... san_pham_10` trong bảng `don_hang` để né bảng trung gian.",
            "fix": "Thiết kế cột lặp vừa giới hạn số lượng vừa phá vỡ chuẩn 1NF; luôn tạo bảng trung gian `chi_tiet_don` cho quan hệ n–n."
          }
        ],
        "quiz": [
          {
            "q": "ERD là viết tắt của cụm từ nào trong thiết kế cơ sở dữ liệu?",
            "opts": [
              "Entity-Relationship Diagram (Sơ đồ thực thể – liên kết)",
              "Electronic Row Database",
              "Exact Runtime Data",
              "External Record Design"
            ],
            "ans": 0,
            "exp": "ERD mô hình hóa các thực thể, thuộc tính và mối quan hệ giữa chúng."
          },
          {
            "q": "Mối quan hệ giữa Lớp học và Học sinh (một lớp có nhiều học sinh, mỗi học sinh thuộc một lớp) thuộc loại nào?",
            "opts": [
              "1 – n (Một – Nhiều)",
              "1 – 1",
              "n – n",
              "Không có quan hệ"
            ],
            "ans": 0,
            "exp": "Một bản ghi ở `lop` ứng với nhiều bản ghi ở `hoc_sinh`."
          },
          {
            "q": "Khi chuyển mối quan hệ 1 – n (1 Phòng ban có nhiều Nhân viên) sang bảng SQL, cột Khóa ngoại đặt ở đâu?",
            "opts": [
              "Đặt `ma_pb` vào bảng phía Nhiều (`nhan_vien`) trỏ về `phong_ban(ma_pb)`",
              "Đặt `ma_nv` vào bảng `phong_ban`",
              "Không cần khóa ngoại",
              "Xóa bảng `phong_ban`"
            ],
            "ans": 0,
            "exp": "Quy tắc vàng: Trong quan hệ 1–n, khóa ngoại luôn nằm ở bảng phía nhiều (n)."
          },
          {
            "q": "Mối quan hệ giữa Đơn hàng và Sản phẩm (1 đơn có nhiều sản phẩm, 1 sản phẩm xuất hiện trong nhiều đơn) thuộc loại nào?",
            "opts": [
              "n – n (Nhiều – Nhiều)",
              "1 – 1",
              "1 – n",
              "0 – 0"
            ],
            "ans": 0,
            "exp": "Đây là mối quan hệ nhiều–nhiều kinh điển cần giải quyết bằng bảng trung gian `chi_tiet_don`."
          },
          {
            "q": "Cách chuẩn để biểu diễn một mối quan hệ Nhiều – Nhiều (n – n) trong CSDL quan hệ là gì?",
            "opts": [
              "Tạo một Bảng trung gian (Junction Table) chứa hai khóa ngoại tham chiếu đến khóa chính của hai bảng gốc",
              "Gộp nhiều mã cách nhau bởi dấu phẩy vào một ô",
              "Tạo 20 cột giống nhau trong cùng một bảng",
              "Xóa một trong hai bảng"
            ],
            "ans": 0,
            "exp": "Bảng trung gian tách quan hệ n–n thành hai quan hệ 1–n chuẩn mực."
          },
          {
            "q": "Thuộc tính `so_luong` (số lượng khách mua từng món trong một đơn) nên đặt ở bảng nào?",
            "opts": [
              "Đặt trong bảng trung gian `chi_tiet_don`",
              "Đặt trong bảng `khach_hang`",
              "Đặt trong bảng `san_pham`",
              "Đặt trong bảng `don_hang`"
            ],
            "ans": 0,
            "exp": "Thuộc tính phát sinh từ chính mối quan hệ giữa 2 thực thể thuộc về bảng trung gian."
          },
          {
            "q": "Trong ký hiệu Crow's Foot (chân chim) của sơ đồ ERD, đầu nối có 3 nhánh chẽ ra (như chân chim) biểu thị điều gì?",
            "opts": [
              "Phía NHIỀU (Many – n)",
              "Phía MỘT (One – 1)",
              "Cột bị xóa",
              "Không có liên kết"
            ],
            "ans": 0,
            "exp": "Gạch thẳng biểu thị 1, nhánh chân chim biểu thị Nhiều."
          },
          {
            "q": "Để triển khai mối quan hệ 1 – 1 chặt chẽ giữa hai bảng A và B, ngoài việc đặt khóa ngoại ở bảng B, ta cần gắn thêm ràng buộc nào lên cột khóa ngoại đó?",
            "opts": [
              "UNIQUE (đảm bảo mỗi bản ghi của A chỉ khớp tối đa 1 bản ghi của B)",
              "DEFAULT 0",
              "LIKE",
              "GROUP BY"
            ],
            "ans": 0,
            "exp": "FK + UNIQUE ngăn không cho hai bản ghi bảng B cùng trỏ về 1 bản ghi bảng A."
          },
          {
            "q": "Tại sao cần vẽ và kiểm tra sơ đồ ERD TRƯỚC khi viết lệnh CREATE TABLE cho dự án lớn?",
            "opts": [
              "Phát hiện sớm lỗi thiết kế, thiếu bảng trung gian hoặc sai khóa ngoại trước khi viết code và nạp dữ liệu tốn kém sửa chữa",
              "Vì SQL không cho tạo bảng nếu chưa vẽ ảnh",
              "Để làm file nặng hơn",
              "Chỉ để trang trí báo cáo"
            ],
            "ans": 0,
            "exp": "Sửa trên bản vẽ ERD tốn 1 phút, sửa sau khi hệ thống có hàng triệu bản ghi tốn nhiều tuần."
          },
          {
            "q": "Trong CSDL Quản lý khóa học trực tuyến (`khoa_hoc`, `hoc_vien`, `dang_ky`), bảng `dang_ky` đóng vai trò gì?",
            "opts": [
              "Bảng trung gian giải quyết quan hệ n–n giữa Học viên và Khóa học (lưu thêm `tien_do` và `ngay_dk`)",
              "Bảng sao lưu mật khẩu",
              "Bảng khóa chính đơn độc không liên kết ai",
              "Bảng chứa ảnh chụp"
            ],
            "ans": 0,
            "exp": "Một học viên học nhiều khóa và một khóa có nhiều học viên -> `dang_ky` là bảng trung gian chuẩn."
          }
        ],
        "summary": "ERD là bản thiết kế cốt lõi trước khi lập trình CSDL: quan hệ 1–n đặt FK phía Nhiều, quan hệ n–n tách bằng bảng trung gian chứa 2 FK."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 2 – Thiết kế Cơ sở dữ liệu",
      "questions": [
        {
          "q": "Kiểu dữ liệu nào nên chọn cho cột `so_dien_thoai` để không bị mất chữ số 0 đứng đầu?",
          "opts": [
            "TEXT / VARCHAR",
            "INTEGER",
            "REAL",
            "BOOLEAN"
          ],
          "ans": 0,
          "exp": "Chuỗi văn bản bảo toàn nguyên vẹn số 0 đầu và dấu +."
        },
        {
          "q": "Hai ràng buộc nào bắt buộc luôn đúng đối với Khóa chính (PRIMARY KEY)?",
          "opts": [
            "Duy nhất (UNIQUE) và Không rỗng (NOT NULL)",
            "Có thể NULL và có thể trùng",
            "Luôn là kiểu TEXT",
            "Luôn có giá trị mặc định 0"
          ],
          "ans": 0,
          "exp": "Khóa chính định danh duy nhất mọi bản ghi."
        },
        {
          "q": "Trong quan hệ 1 – n giữa `the_loai` (1) và `sach` (n), cột khóa ngoại `ma_tl` phải đặt ở bảng nào?",
          "opts": [
            "Bảng `sach` (phía Nhiều)",
            "Bảng `the_loai` (phía Một)",
            "Đặt cả hai bảng trùng nhau",
            "Không cần đặt khóa ngoại"
          ],
          "ans": 0,
          "exp": "FK luôn nằm ở phía Nhiều."
        },
        {
          "q": "Cách chuẩn để triển khai mối quan hệ n – n (Sinh viên ↔ Môn học) trong CSDL quan hệ là gì?",
          "opts": [
            "Tạo bảng trung gian (ví dụ `ket_qua`) chứa 2 khóa ngoại trỏ về `sinh_vien` và `mon_hoc`",
            "Ghi danh sách mã môn cách nhau bởi dấu phẩy vào bảng `sinh_vien`",
            "Tạo 15 cột `mon_1 ... mon_15`",
            "Không thể lưu trong SQL"
          ],
          "ans": 0,
          "exp": "Bảng trung gian biến quan hệ n–n thành hai quan hệ 1–n sạch sẽ."
        },
        {
          "q": "Định dạng ngày tháng chuẩn ISO 8601 giúp sắp xếp và so sánh chính xác trong SQLite là gì?",
          "opts": [
            "YYYY-MM-DD (ví dụ 2026-03-20)",
            "DD-MM-YYYY",
            "MM/DD/YYYY",
            "DD.MM.YY"
          ],
          "ans": 0,
          "exp": "Chuẩn ISO YYYY-MM-DD cho phép so sánh trực tiếp đúng thứ tự thời gian."
        }
      ]
    }
  },
  {
    "id": 3,
    "title": "Chương 3. Tạo lập cơ sở dữ liệu",
    "desc": "Thành thạo nhóm lệnh DDL: CREATE DATABASE (và sự khác biệt SQLite), CREATE TABLE, ALTER TABLE và DROP đối tượng an toàn.",
    "lessons": [
      {
        "id": 9,
        "title": "Bài 9. CREATE DATABASE và quản lý cơ sở dữ liệu",
        "simId": "sim-table-designer",
        "dbId": "school",
        "objectives": [
          "Nắm cú pháp CREATE DATABASE, USE, SHOW DATABASES trong MySQL và PostgreSQL (kèm bảng mã UTF-8 hỗ trợ chuẩn tiếng Việt).",
          "Hiểu rõ tại sao SQLite không dùng lệnh CREATE DATABASE mà quản lý mỗi CSDL bằng một tệp `.sqlite` độc lập (hoặc bộ nhớ `:memory:`).",
          "Biết cách chuyển đổi, lưu và khởi tạo mới CSDL thực hành ngay trên SQL Lab."
        ],
        "coreTheory": [
          "Trên các RDBMS dạng máy chủ Client–Server như MySQL và PostgreSQL, một máy chủ có thể chứa hàng chục Cơ sở dữ liệu độc lập. Để khởi tạo một CSDL mới hỗ trợ trọn vẹn tiếng Việt có dấu (kể cả emoji), ta dùng `CREATE DATABASE quan_ly_truong CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;` (MySQL) hoặc `CREATE DATABASE quan_ly_truong WITH ENCODING 'UTF8';` (PostgreSQL).",
          "Trong MySQL, sau khi tạo CSDL bạn phải chọn nó bằng lệnh `USE quan_ly_truong;` trước khi tạo bảng; còn trong PostgreSQL bạn kết nối tới CSDL đó bằng `\\c quan_ly_truong`.",
          "QUAN TRỌNG VỚI SQLITE (SQL LAB): Vì SQLite là hệ quản trị nhúng lưu trọn một CSDL trong duy nhất một tệp (hoặc một phiên làm việc trong RAM), SQLite KHÔNG có câu lệnh `CREATE DATABASE` hay `USE`! Thay vào đó, trong SQL Lab của CodeHub bạn chọn CSDL thực hành ở menu bên trái hoặc nhấn \"Tạo CSDL trống mới\" / \"Mở file .sqlite\" — mỗi lần mở/chuyển CSDL là một CSDL hoàn toàn độc lập!"
        ],
        "syntax": "-- MySQL (Máy chủ Client-Server):\nCREATE DATABASE IF NOT EXISTS quan_ly_hs\n  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\nUSE quan_ly_hs;\n\n-- PostgreSQL:\nCREATE DATABASE quan_ly_hs WITH ENCODING 'UTF8';\n\n-- SQLite (File-based / SQL Lab):\n-- Tạo trực tiếp bằng tệp .sqlite mới hoặc lệnh ATTACH DATABASE (cô lập); kiểm tra bằng:\nPRAGMA database_list;",
        "dialectNotes": [
          "MySQL: Hỗ trợ CREATE DATABASE IF NOT EXISTS, SHOW DATABASES, USE ten_db; nên luôn dùng utf8mb4.",
          "PostgreSQL: Hỗ trợ CREATE DATABASE (không dùng USE; dùng \\c trong psql), mặc định UTF8.",
          "SQLite (SQL Lab): Không hỗ trợ CREATE DATABASE / USE vì mỗi tệp là 1 DB; SQL Lab cung cấp nút chọn/tạo mới/lưu/mở file .sqlite độc lập và lệnh PRAGMA database_list;."
        ],
        "parts": [
          {
            "token": "IF NOT EXISTS",
            "desc": "Tránh báo lỗi nếu CSDL cùng tên đã tồn tại (MySQL)."
          },
          {
            "token": "utf8mb4",
            "desc": "Bảng mã UTF-8 4-byte chuẩn của MySQL hỗ trợ đầy đủ tiếng Việt và ký tự đặc biệt."
          },
          {
            "token": "PRAGMA database_list;",
            "desc": "Lệnh SQLite liệt kê CSDL đang gắn vào phiên hiện tại."
          }
        ],
        "example": {
          "desc": "Kiểm tra thông tin phiên CSDL SQLite đang mở trong SQL Lab:",
          "sql": "PRAGMA database_list;"
        },
        "expectedOutput": {
          "cols": [
            "seq",
            "name",
            "file"
          ],
          "rows": [
            [
              0,
              "main",
              ""
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab và chạy PRAGMA database_list; để xem CSDL `main` đang mở trong bộ nhớ cô lập của trình duyệt.",
          "Thử chuyển đổi giữa 10 CSDL mẫu ở danh sách bên trái và nhấn nút \"Khôi phục dữ liệu ban đầu\" bất cứ lúc nào.",
          "Thử lưu CSDL đang làm ra tệp `.sqlite` về máy tính rồi mở lại để hiểu cơ chế 1 tệp = 1 CSDL của SQLite."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Kiểm tra phiên CSDL SQLite",
          "task": "Chạy PRAGMA database_list; và PRAGMA encoding; trong SQL Lab để xác nhận bảng mã UTF-8."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Lưu & Mở lại tệp SQLite cục bộ",
          "task": "Trong SQL Lab, chuyển sang CSDL Quản lý học sinh, nhấn Xuất file .sqlite về máy, chuyển sang trang trống rồi mở lại tệp .sqlite vừa lưu."
        },
        "commonErrors": [
          {
            "err": "Gõ CREATE DATABASE và USE trong SQLite gây lỗi cú pháp.",
            "fix": "Ghi nhớ SQLite dùng 1 tệp cho mỗi CSDL; trong SQL Lab hãy tạo CSDL trống bằng nút giao diện hoặc chạy thẳng CREATE TABLE."
          },
          {
            "err": "Trong MySQL tạo CSDL dùng charset latin1 làm toàn bộ chữ tiếng Việt bị biến thành dấu chấm hỏi `????`.",
            "fix": "Luôn khai báo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci khi tạo CSDL MySQL."
          }
        ],
        "quiz": [
          {
            "q": "Trong MySQL, bảng mã ký tự (Character Set) nào được khuyến nghị sử dụng khi tạo CSDL để lưu trọn vẹn tiếng Việt có dấu và biểu tượng Emoji?",
            "opts": [
              "utf8mb4",
              "latin1",
              "ascii",
              "cp1252"
            ],
            "ans": 0,
            "exp": "utf8mb4 hỗ trợ đầy đủ chuẩn Unicode 4-byte, khắc phục hạn chế của utf8 3-byte cũ trong MySQL."
          },
          {
            "q": "Trong MySQL, lệnh nào dùng để chọn một CSDL làm CSDL hiện hành trước khi tạo bảng?",
            "opts": [
              "USE ten_csdl;",
              "OPEN ten_csdl;",
              "SELECT DATABASE ten_csdl;",
              "RUN ten_csdl;"
            ],
            "ans": 0,
            "exp": "Lệnh USE chuyển ngữ cảnh làm việc sang CSDL chỉ định."
          },
          {
            "q": "Vì sao SQLite không hỗ trợ câu lệnh `CREATE DATABASE ten_db;` như MySQL và PostgreSQL?",
            "opts": [
              "Vì SQLite là CSDL nhúng không có máy chủ trung tâm — bản thân mỗi tệp .sqlite (hoặc phiên :memory:) chính là một CSDL độc lập",
              "Vì SQLite không tạo được bảng",
              "Vì SQLite chỉ hỗ trợ 1 dòng dữ liệu",
              "Vì lỗi trình duyệt"
            ],
            "ans": 0,
            "exp": "Hiểu đúng kiến trúc file-based của SQLite giúp tránh nhầm lẫn cú pháp giữa các RDBMS."
          },
          {
            "q": "Mệnh đề `IF NOT EXISTS` trong `CREATE DATABASE IF NOT EXISTS shop_db;` có tác dụng gì?",
            "opts": [
              "Chỉ tạo mới nếu CSDL chưa tồn tại, tránh phát sinh lỗi dừng kịch bản nếu chạy lại nhiều lần",
              "Xóa CSDL cũ đi tạo lại",
              "Ẩn CSDL đi",
              "Đổi tên CSDL"
            ],
            "ans": 0,
            "exp": "IF NOT EXISTS giúp script khởi tạo chạy lặp an toàn (idempotent)."
          },
          {
            "q": "Lệnh nào trong SQLite liệt kê các CSDL đang được gắn vào kết nối hiện tại?",
            "opts": [
              "PRAGMA database_list;",
              "SHOW DATABASES;",
              "LIST DB;",
              "GET SCHEMA;"
            ],
            "ans": 0,
            "exp": "PRAGMA database_list; hiển thị CSDL chính `main` và các DB đính kèm nếu có."
          },
          {
            "q": "Trong giao diện dòng lệnh `psql` của PostgreSQL, lệnh ngắn nào dùng để chuyển kết nối sang CSDL `school_db`?",
            "opts": [
              "\\c school_db",
              "USE school_db;",
              "GO school_db;",
              "SWITCH school_db;"
            ],
            "ans": 0,
            "exp": "PostgreSQL không dùng USE mà chuyển kết nối bằng \\c trong psql."
          },
          {
            "q": "Nếu một CSDL MySQL bị lỗi hiển thị chữ \"Nguyễn\" thành \"Nguy?n\", nguyên nhân phổ biến nhất là gì?",
            "opts": [
              "Cơ sở dữ liệu hoặc bảng được tạo bằng bảng mã latin1/ascii thay vì utf8mb4",
              "Thiếu khóa chính",
              "Quên dùng ORDER BY",
              "Thiếu bộ nhớ RAM"
            ],
            "ans": 0,
            "exp": "Cần đồng nhất UTF-8 (utf8mb4) từ kết nối, CSDL, bảng đến ứng dụng."
          },
          {
            "q": "Trong SQL Lab của CodeHub, mỗi CSDL thực hành được cô lập ở đâu để đảm bảo an toàn tuyệt đối cho hệ thống?",
            "opts": [
              "Chạy hoàn toàn trong bộ nhớ WebAssembly/IndexedDB riêng trên trình duyệt người học, tách biệt 100% khỏi máy chủ CodeHub",
              "Chạy chung trên Supabase thật của CodeHub",
              "Lưu công khai lên GitHub",
              "Chạy trên máy tính của giáo viên"
            ],
            "ans": 0,
            "exp": "Sự cô lập tuyệt đối bảo vệ an toàn dữ liệu thật của toàn nền tảng."
          },
          {
            "q": "Lệnh kiểm tra bảng mã ký tự đang dùng của CSDL SQLite là gì?",
            "opts": [
              "PRAGMA encoding;",
              "SHOW CHARSET;",
              "SELECT CHARSET();",
              "GET UTF8;"
            ],
            "ans": 0,
            "exp": "PRAGMA encoding; trong SQLite thường trả về UTF-8."
          },
          {
            "q": "Tiện ích nào trong SQL Lab cho phép bạn mang toàn bộ CSDL vừa thực hành sang máy khác hoặc mở lại bằng công cụ DB Browser for SQLite?",
            "opts": [
              "Nút Xuất file SQLite (.sqlite) hoặc Xuất file SQL (.sql)",
              "Chụp màn hình bảng",
              "Copy địa chỉ URL",
              "Nhấn F5 tải lại trang"
            ],
            "ans": 0,
            "exp": "SQLite xuất đúng định dạng nhị phân chuẩn `.sqlite` tương thích mọi phần mềm SQLite."
          }
        ],
        "summary": "MySQL/PostgreSQL quản lý nhiều CSDL trên 1 máy chủ bằng CREATE DATABASE (với UTF-8/utf8mb4), còn SQLite lưu mỗi CSDL thành một tệp độc lập siêu gọn."
      },
      {
        "id": 10,
        "title": "Bài 10. CREATE TABLE – Tạo bảng",
        "simId": "sim-table-designer",
        "dbId": "school",
        "objectives": [
          "Viết thành thạo câu lệnh CREATE TABLE chuẩn cú pháp kèm tên cột, kiểu dữ liệu và đầy đủ ràng buộc (PRIMARY KEY, NOT NULL, UNIQUE, CHECK, DEFAULT, FOREIGN KEY).",
          "Biết sử dụng `CREATE TABLE IF NOT EXISTS` để viết kịch bản khởi tạo an toàn.",
          "Phân biệt cách khai báo ràng buộc mức cột (Column-level) và ràng buộc mức bảng (Table-level cho khóa chính ghép / khóa ngoại)."
        ],
        "coreTheory": [
          "Câu lệnh `CREATE TABLE` tạo ra một bảng mới với lược đồ (Schema) xác định rõ từng cột. Cấu trúc chuẩn gồm: tên bảng (nên thêm `IF NOT EXISTS`), danh sách định nghĩa các cột ngăn cách bởi dấu phẩy bên trong cặp ngoặc tròn `(...)`, và kết thúc bằng dấu chấm phẩy `;`.",
          "Có hai cách viết ràng buộc: (1) Ràng buộc mức cột (viết ngay sau kiểu dữ liệu của cột, ví dụ `ma_sach INTEGER PRIMARY KEY`, `ten TEXT NOT NULL UNIQUE`); (2) Ràng buộc mức bảng (viết thành dòng riêng ở cuối cặp ngoặc, bắt buộc dùng khi tạo Khóa chính phức hợp `PRIMARY KEY (ma_dh, ma_sp)` hoặc đặt tên ràng buộc tường minh `CONSTRAINT fk_lop FOREIGN KEY (ma_lop) REFERENCES lop(ma_lop)`).",
          "Lưu ý thứ tự tạo bảng khi có Khóa ngoại: LUÔN tạo Bảng Cha trước (ví dụ tạo `lop` trước) rồi mới tạo Bảng Con có tham chiếu tới bảng cha (tạo `hoc_sinh` sau)!"
        ],
        "syntax": "CREATE TABLE IF NOT EXISTS thiet_bi (\n  ma_tb INTEGER PRIMARY KEY,\n  ten_tb TEXT NOT NULL,\n  so_luong INTEGER NOT NULL DEFAULT 1 CHECK(so_luong >= 0),\n  tinh_trang TEXT DEFAULT 'Tốt',\n  ma_lop TEXT REFERENCES lop(ma_lop)\n);",
        "dialectNotes": [
          "SQLite: Hỗ trợ đầy đủ cú pháp trên; `INTEGER PRIMARY KEY` tự động là bí danh của `rowid` và tự tăng khi chèn NULL.",
          "MySQL: Dùng `INT AUTO_INCREMENT PRIMARY KEY` và `VARCHAR(150)` thay vì `TEXT` cho cột có khóa/unique.",
          "PostgreSQL: Dùng `SERIAL PRIMARY KEY` hoặc `INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`."
        ],
        "parts": [
          {
            "token": "CREATE TABLE IF NOT EXISTS",
            "desc": "Tạo bảng mới chỉ khi bảng chưa tồn tại."
          },
          {
            "token": "ma_tb INTEGER PRIMARY KEY",
            "desc": "Cột khóa chính số nguyên duy nhất."
          },
          {
            "token": "DEFAULT 1 CHECK(so_luong >= 0)",
            "desc": "Mặc định bằng 1 và cấm nhập số âm."
          },
          {
            "token": "REFERENCES lop(ma_lop)",
            "desc": "Khóa ngoại liên kết sang bảng lop."
          }
        ],
        "example": {
          "desc": "Tạo bảng `thiet_bi` gắn với lớp học và kiểm tra cấu trúc ngay sau đó:",
          "sql": "CREATE TABLE IF NOT EXISTS thiet_bi (ma_tb INTEGER PRIMARY KEY, ten_tb TEXT NOT NULL, so_luong INTEGER DEFAULT 1 CHECK(so_luong >= 0), ma_lop TEXT REFERENCES lop(ma_lop));\nPRAGMA table_info(thiet_bi);"
        },
        "expectedOutput": {
          "cols": [
            "cid",
            "name",
            "type",
            "notnull",
            "dflt_value",
            "pk"
          ],
          "rows": [
            [
              0,
              "ma_tb",
              "INTEGER",
              0,
              null,
              1
            ],
            [
              1,
              "ten_tb",
              "TEXT",
              1,
              null,
              0
            ],
            [
              2,
              "so_luong",
              "INTEGER",
              0,
              "1",
              0
            ],
            [
              3,
              "ma_lop",
              "TEXT",
              0,
              null,
              0
            ]
          ]
        },
        "steps": [
          "Thử thiết kế một bảng mới trên mô phỏng Cấu trúc bảng bên dưới và xem mã CREATE TABLE tự sinh.",
          "Mở SQL Lab (CSDL Quản lý học sinh), chạy ví dụ CREATE TABLE thiet_bi ở trên.",
          "Quan sát bảng `thiet_bi` lập tức xuất hiện trong cây danh mục bảng ở cột bên trái của SQL Lab!"
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Tạo bảng lưu thông báo trường học",
          "task": "Trong SQL Lab, viết lệnh CREATE TABLE tao bảng `thong_bao` gồm id (PK), tieu_de (NOT NULL), ngay_dang (TEXT) và luot_xem (DEFAULT 0)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tạo cặp bảng Cha–Con có Khóa ngoại và CHECK",
          "task": "Tạo bảng `ky_thi(ma_kt PK, ten_kt NOT NULL)` và bảng `diem_thi(id PK, ma_kt FK, ma_hs FK, diem REAL CHECK(diem BETWEEN 0 AND 10))`."
        },
        "commonErrors": [
          {
            "err": "Để dư dấu phẩy `,` ngay trước dấu đóng ngoặc `)` cuối cùng trong CREATE TABLE gây lỗi syntax error.",
            "fix": "Dòng định nghĩa cột/ràng buộc cuối cùng bên trong `CREATE TABLE (...)` KHÔNG có dấu phẩy ở cuối."
          },
          {
            "err": "Tạo bảng con chứa REFERENCES tới bảng cha chưa được tạo trước đó.",
            "fix": "Sắp xếp thứ tự chạy lệnh: tạo tất cả bảng cha độc lập trước, sau đó mới tạo các bảng con và bảng trung gian."
          }
        ],
        "quiz": [
          {
            "q": "Lỗi cú pháp rất hay gặp ở đoạn lệnh `CREATE TABLE demo (id INTEGER PRIMARY KEY, ten TEXT,);` là gì?",
            "opts": [
              "Thừa dấu phẩy `,` ngay trước dấu đóng ngoặc `)` cuối cùng",
              "Thiếu từ khóa WHERE",
              "Không được dùng kiểu TEXT",
              "Tên bảng quá ngắn"
            ],
            "ans": 0,
            "exp": "SQL không cho phép dấu phẩy thừa (trailing comma) sau định nghĩa cột cuối cùng."
          },
          {
            "q": "Khi tạo hai bảng `phong_ban` (cha) và `nhan_vien` (con có khóa ngoại tham chiếu `phong_ban`), thứ tự tạo đúng là gì?",
            "opts": [
              "Tạo `phong_ban` trước rồi mới tạo `nhan_vien`",
              "Tạo `nhan_vien` trước rồi mới tạo `phong_ban`",
              "Thứ tự nào cũng luôn được",
              "Phải tạo trong hai tệp khác nhau"
            ],
            "ans": 0,
            "exp": "Bảng cha phải tồn tại trước để khóa ngoại bảng con tham chiếu hợp lệ."
          },
          {
            "q": "Trong trường hợp nào BẮT BUỘC phải viết `PRIMARY KEY (cot_1, cot_2)` thành một dòng riêng (mức bảng) thay vì viết ở mức cột?",
            "opts": [
              "Khi bảng có Khóa chính phức hợp gồm từ 2 cột trở lên",
              "Khi bảng có 1 cột số nguyên",
              "Khi bảng dùng kiểu TEXT",
              "Khi bảng có ràng buộc DEFAULT"
            ],
            "ans": 0,
            "exp": "Khai báo mức cột chỉ áp dụng được cho 1 cột đơn; khóa chính ghép phải khai báo ở mức bảng."
          },
          {
            "q": "Mệnh đề `IF NOT EXISTS` trong `CREATE TABLE IF NOT EXISTS sach (...)` có lợi ích gì?",
            "opts": [
              "Bỏ qua không báo lỗi nếu bảng `sach` đã tồn tại từ trước",
              "Tự động xóa bảng cũ rồi tạo lại",
              "Tự động thêm 10 dòng dữ liệu mẫu",
              "Bắt buộc phải có mật khẩu"
            ],
            "ans": 0,
            "exp": "Giúp file khởi tạo SQL chạy lại nhiều lần mà không bị lỗi \"table already exists\"."
          },
          {
            "q": "Trong MySQL, nếu muốn cột `id` tự động tăng 1, 2, 3... mỗi khi INSERT, ta khai báo như thế nào?",
            "opts": [
              "id INT AUTO_INCREMENT PRIMARY KEY",
              "id INT AUTO_UP PRIMARY KEY",
              "id TEXT AUTOINCREMENT",
              "id INT STEP(1)"
            ],
            "ans": 0,
            "exp": "MySQL dùng từ khóa AUTO_INCREMENT."
          },
          {
            "q": "Trong PostgreSQL hiện đại (10+), cách khai báo chuẩn ANSI SQL cho cột khóa chính tự tăng là gì?",
            "opts": [
              "id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY (hoặc SERIAL PRIMARY KEY)",
              "id INT AUTO_INCREMENT",
              "id ROWID",
              "id AUTO_NUM"
            ],
            "ans": 0,
            "exp": "PostgreSQL hỗ trợ cả SERIAL truyền thống và GENERATED ALWAYS AS IDENTITY theo chuẩn ANSI."
          },
          {
            "q": "Từ khóa `CONSTRAINT fk_hs_lop` trước `FOREIGN KEY (ma_lop) REFERENCES lop(ma_lop)` có tác dụng gì?",
            "opts": [
              "Đặt tên tường minh cho ràng buộc để dễ đọc thông báo lỗi và dễ xóa/sửa bằng ALTER TABLE sau này",
              "Bắt buộc phải viết mới tạo được bảng",
              "Tăng tốc độ đọc đĩa lên 10 lần",
              "Tự động tạo bảng `lop`"
            ],
            "ans": 0,
            "exp": "Đặt tên ràng buộc rõ ràng là thói quen thiết kế chuyên nghiệp."
          },
          {
            "q": "Cú pháp `CREATE TABLE sao_luu AS SELECT * FROM hoc_sinh;` thực hiện việc gì?",
            "opts": [
              "Tạo nhanh một bảng mới và sao chép toàn bộ dữ liệu từ kết quả truy vấn SELECT sang bảng mới đó",
              "Chỉ đổi tên bảng `hoc_sinh`",
              "Xóa bảng `hoc_sinh`",
              "Tạo chỉ mục"
            ],
            "ans": 0,
            "exp": "CTAS (Create Table As Select) rất tiện tạo bảng nháp phân tích (lưu ý: thường không tự sao chép các ràng buộc PK/FK)."
          },
          {
            "q": "Khi khai báo cột `email TEXT UNIQUE NOT NULL`, câu lệnh INSERT nào sẽ bị từ chối?",
            "opts": [
              "Chèn email = NULL hoặc chèn email đã trùng với một bản ghi có sẵn",
              "Chèn một địa chỉ email mới chưa từng xuất hiện",
              "Chèn chuỗi có ký tự @",
              "Chèn chuỗi chữ thường"
            ],
            "ans": 0,
            "exp": "Cả hai ràng buộc NOT NULL và UNIQUE đều được kiểm tra đồng thời."
          },
          {
            "q": "Giá trị của cột `trang_thai TEXT DEFAULT 'Hoạt động'` khi chạy `INSERT INTO lop(ma_lop) VALUES ('10A3');` là gì?",
            "opts": [
              "'Hoạt động'",
              "NULL",
              "0",
              "Lỗi thiếu cột"
            ],
            "ans": 0,
            "exp": "DBMS tự động điền giá trị DEFAULT cho các cột không được liệt kê trong INSERT."
          }
        ],
        "summary": "CREATE TABLE định nghĩa chính xác lược đồ bảng gồm cột, kiểu dữ liệu và các ràng buộc toàn vẹn; luôn tạo bảng cha trước bảng con và dùng IF NOT EXISTS để an toàn."
      },
      {
        "id": 11,
        "title": "Bài 11. ALTER TABLE – Thay đổi cấu trúc bảng",
        "simId": "sim-table-designer",
        "dbId": "hr",
        "objectives": [
          "Sử dụng thành thạo `ALTER TABLE` để thêm cột (`ADD COLUMN`), đổi tên bảng (`RENAME TO`), đổi tên cột (`RENAME COLUMN`) và xóa cột (`DROP COLUMN`).",
          "Hiểu rõ khác biệt khả năng hỗ trợ `ALTER TABLE` giữa SQLite (từ 3.35+ hỗ trợ DROP COLUMN, nhưng đổi kiểu cột cần tạo bảng mới) so với MySQL (`MODIFY COLUMN`) và PostgreSQL (`ALTER COLUMN TYPE`).",
          "Nắm quy tắc an toàn khi thay đổi cấu trúc bảng đã có dữ liệu thật đang chạy."
        ],
        "coreTheory": [
          "Trong quá trình phát triển phần mềm, nhu cầu nghiệp vụ luôn thay đổi (ví dụ cần thêm cột `phu_cap` vào bảng `nhan_vien`, hoặc đổi tên cột cho rõ nghĩa). Lệnh `ALTER TABLE` cho phép điều chỉnh lược đồ bảng mà KHÔNG cần xóa mất dữ liệu hiện có!",
          "Bốn thao tác `ALTER TABLE` phổ biến nhất trên SQLite 3.35+ (SQL Lab chạy SQLite 3.45.2 nên hỗ trợ đầy đủ cả 4!): (1) `ALTER TABLE nhan_vien ADD COLUMN phu_cap INTEGER DEFAULT 0;` (thêm cột mới — nhớ đặt `DEFAULT` nếu gắn `NOT NULL` cho bảng đang có dữ liệu!); (2) `ALTER TABLE ten_cu RENAME TO ten_moi;`; (3) `ALTER TABLE nhan_vien RENAME COLUMN chuc_vu TO vi_tri;`; (4) `ALTER TABLE nhan_vien DROP COLUMN phu_cap;`.",
          "Lưu ý khác biệt giữa các RDBMS khi ĐỔI KIỂU DỮ LIỆU một cột: MySQL dùng `ALTER TABLE t MODIFY COLUMN c VARCHAR(100);`, PostgreSQL dùng `ALTER TABLE t ALTER COLUMN c TYPE VARCHAR(100);`, còn SQLite không hỗ trợ trực tiếp `MODIFY COLUMN` (muốn đổi kiểu/ràng buộc trong SQLite cần quy trình tạo bảng mới → copy dữ liệu → xóa bảng cũ → đổi tên trong 1 Transaction)."
        ],
        "syntax": "-- Thêm cột mới có giá trị mặc định (SQLite / MySQL / PostgreSQL)\nALTER TABLE nhan_vien ADD COLUMN phu_cap INTEGER DEFAULT 0;\n\n-- Đổi tên cột (SQLite 3.25+, MySQL 8.0+, PostgreSQL)\nALTER TABLE nhan_vien RENAME COLUMN phu_cap TO tro_cap;\n\n-- Xóa cột (SQLite 3.35+, MySQL, PostgreSQL)\nALTER TABLE nhan_vien DROP COLUMN tro_cap;",
        "dialectNotes": [
          "SQLite 3.45.2 (SQL Lab): Hỗ trợ ADD COLUMN, RENAME TO, RENAME COLUMN, DROP COLUMN (không xóa được cột đang là PK/FK/có Index).",
          "MySQL: Hỗ trợ thêm MODIFY COLUMN / CHANGE COLUMN để sửa kiểu dữ liệu và vị trí cột (AFTER ...).",
          "PostgreSQL: Dùng ALTER COLUMN ... TYPE ... / SET NOT NULL / DROP NOT NULL."
        ],
        "parts": [
          {
            "token": "ALTER TABLE nhan_vien",
            "desc": "Chỉ định bảng cần thay đổi cấu trúc."
          },
          {
            "token": "ADD COLUMN ... DEFAULT 0",
            "desc": "Thêm cột mới và tự điền giá trị 0 cho tất cả bản ghi cũ đang tồn tại."
          },
          {
            "token": "RENAME COLUMN a TO b",
            "desc": "Đổi tên cột mà vẫn giữ nguyên toàn bộ dữ liệu bên trong."
          }
        ],
        "example": {
          "desc": "Thêm cột `phu_cap` vào bảng `nhan_vien` và kiểm tra kết quả:",
          "sql": "ALTER TABLE nhan_vien ADD COLUMN phu_cap INTEGER DEFAULT 500000;\nSELECT ma_nv, ho_ten, phu_cap FROM nhan_vien LIMIT 3;"
        },
        "expectedOutput": {
          "cols": [
            "ma_nv",
            "ho_ten",
            "phu_cap"
          ],
          "rows": [
            [
              1,
              "Nhân viên Giám đốc A",
              500000
            ],
            [
              2,
              "Nhân viên Trưởng nhóm B",
              500000
            ],
            [
              3,
              "Nhân viên Lập trình C",
              500000
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab, chọn CSDL \"5. Quản lý nhân viên\".",
          "Chạy lệnh `ALTER TABLE nhan_vien ADD COLUMN phu_cap INTEGER DEFAULT 500000;` rồi kiểm tra dữ liệu bảng `nhan_vien`.",
          "Thử tiếp `ALTER TABLE nhan_vien RENAME COLUMN phu_cap TO tro_cap;` và `ALTER TABLE nhan_vien DROP COLUMN tro_cap;`."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Thêm cột ghi chú vào bảng học sinh",
          "task": "Trên CSDL Quản lý học sinh, thêm cột `ghi_chu TEXT DEFAULT ''` vào bảng `hoc_sinh` và kiểm tra bằng `PRAGMA table_info(hoc_sinh);`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Chuỗi thao tác ALTER TABLE đầy đủ",
          "task": "Trên bảng `du_an` (CSDL Quản lý nhân viên), thêm cột `trang_thai TEXT DEFAULT 'Đang chạy'`, đổi tên cột đó thành `tien_do_tt` và kiểm tra bảng kết quả."
        },
        "commonErrors": [
          {
            "err": "Chạy `ALTER TABLE hoc_sinh ADD COLUMN dia_chi TEXT NOT NULL;` trên bảng đã có sẵn dữ liệu mà KHÔNG có `DEFAULT`, gây lỗi!",
            "fix": "Các dòng cũ chưa biết điền gì cho cột NOT NULL mới; luôn thêm giá trị `DEFAULT` (ví dụ `DEFAULT 'Chưa cập nhật'`)."
          },
          {
            "err": "Gõ `ALTER TABLE ... MODIFY COLUMN ...` trong SQLite gây lỗi cú pháp.",
            "fix": "MODIFY COLUMN là cú pháp của MySQL; trong SQLite hãy dùng quy trình tạo bảng mới + sao chép dữ liệu trong Transaction nếu cần đổi kiểu cột."
          }
        ],
        "quiz": [
          {
            "q": "Lệnh SQL nào dùng để thêm một cột mới `sdt TEXT` vào bảng `khach_hang` đã tồn tại?",
            "opts": [
              "ALTER TABLE khach_hang ADD COLUMN sdt TEXT;",
              "CREATE COLUMN sdt IN khach_hang;",
              "INSERT COLUMN sdt INTO khach_hang;",
              "UPDATE TABLE khach_hang ADD sdt;"
            ],
            "ans": 0,
            "exp": "ALTER TABLE ... ADD COLUMN ... là cú pháp chuẩn thêm cột mới."
          },
          {
            "q": "Tại sao câu lệnh `ALTER TABLE hoc_sinh ADD COLUMN dia_chi TEXT NOT NULL;` thường báo lỗi trên bảng đã có sẵn 12 học sinh?",
            "opts": [
              "Vì 12 dòng học sinh cũ không có giá trị hợp lệ để điền vào cột NOT NULL mới — cần thêm mệnh đề DEFAULT",
              "Vì không thể thêm cột kiểu TEXT",
              "Vì bảng có quá nhiều dòng",
              "Vì thiếu mệnh đề WHERE"
            ],
            "ans": 0,
            "exp": "Bổ sung DEFAULT (ví dụ DEFAULT 'Chưa rõ') giúp điền tự động cho toàn bộ bản ghi cũ."
          },
          {
            "q": "Cú pháp chuẩn để đổi tên bảng `tam_thoi` thành `luu_tru` trong SQLite và PostgreSQL là gì?",
            "opts": [
              "ALTER TABLE tam_thoi RENAME TO luu_tru;",
              "CHANGE TABLE tam_thoi = luu_tru;",
              "UPDATE NAME tam_thoi TO luu_tru;",
              "DROP tam_thoi CREATE luu_tru;"
            ],
            "ans": 0,
            "exp": "ALTER TABLE ... RENAME TO ... đổi tên bảng mà giữ nguyên toàn bộ dữ liệu."
          },
          {
            "q": "Lệnh xóa một cột không còn dùng `ghi_chu` khỏi bảng `nhan_vien` (SQLite 3.35+, MySQL, PostgreSQL) là gì?",
            "opts": [
              "ALTER TABLE nhan_vien DROP COLUMN ghi_chu;",
              "DELETE COLUMN ghi_chu FROM nhan_vien;",
              "REMOVE ghi_chu IN nhan_vien;",
              "TRUNCATE ghi_chu;"
            ],
            "ans": 0,
            "exp": "DROP COLUMN xóa cấu trúc cột cùng toàn bộ dữ liệu của cột đó."
          },
          {
            "q": "Khác biệt cú pháp khi muốn đổi kiểu dữ liệu một cột từ VARCHAR(50) sang VARCHAR(200) giữa MySQL và PostgreSQL là gì?",
            "opts": [
              "MySQL dùng MODIFY COLUMN; PostgreSQL dùng ALTER COLUMN ... TYPE ...",
              "Cả hai đều dùng SET DATATYPE",
              "PostgreSQL không đổi được kiểu dữ liệu",
              "MySQL dùng DROP TABLE"
            ],
            "ans": 0,
            "exp": "MySQL: MODIFY COLUMN c VARCHAR(200); PostgreSQL: ALTER COLUMN c TYPE VARCHAR(200)."
          },
          {
            "q": "Trong SQLite, trường hợp nào câu lệnh `ALTER TABLE ... DROP COLUMN ...` sẽ bị từ chối?",
            "opts": [
              "Khi cột đó đang là Khóa chính (PK), có ràng buộc UNIQUE, hoặc đang được tham chiếu bởi Khóa ngoại / Index / View / Trigger",
              "Khi cột đó chứa chuỗi tiếng Việt",
              "Khi bảng có ít hơn 10 dòng",
              "Khi cột đó có giá trị NULL"
            ],
            "ans": 0,
            "exp": "SQLite bảo vệ toàn vẹn cấu trúc khỏi việc xóa cột đang bị các đối tượng khác phụ thuộc."
          },
          {
            "q": "Hậu quả không thể đảo ngược khi chạy `ALTER TABLE ... DROP COLUMN ...` trên hệ thống thật nếu chưa sao lưu là gì?",
            "opts": [
              "Toàn bộ dữ liệu lưu trong cột đó bị xóa vĩnh viễn và các câu lệnh ứng dụng gọi tên cột đó sẽ gặp lỗi",
              "Cột chỉ bị ẩn tạm thời",
              "Dữ liệu tự chuyển sang cột bên cạnh",
              "Không có ảnh hưởng gì"
            ],
            "ans": 0,
            "exp": "Luôn sao lưu (Backup) và kiểm tra mã nguồn ứng dụng trước khi xóa cột trên môi trường thật."
          },
          {
            "q": "Khi dùng `ALTER TABLE nhan_vien ADD COLUMN thuong INTEGER DEFAULT 100000;`, giá trị cột `thuong` của các nhân viên đã có từ trước sẽ bằng bao nhiêu?",
            "opts": [
              "100000",
              "NULL",
              "0",
              "Báo lỗi"
            ],
            "ans": 0,
            "exp": "Giá trị DEFAULT được gán ngay cho toàn bộ các bản ghi hiện hữu."
          },
          {
            "q": "Câu lệnh đổi tên cột `chuc_vu` thành `vi_tri` trong bảng `nhan_vien` (SQLite 3.25+, MySQL 8+, PostgreSQL) là gì?",
            "opts": [
              "ALTER TABLE nhan_vien RENAME COLUMN chuc_vu TO vi_tri;",
              "UPDATE COLUMN chuc_vu = vi_tri;",
              "SELECT chuc_vu AS vi_tri;",
              "SET NAME chuc_vu = vi_tri;"
            ],
            "ans": 0,
            "exp": "RENAME COLUMN đổi tên cột thực sự trong lược đồ bảng (khác với AS chỉ đặt bí danh hiển thị tạm)."
          },
          {
            "q": "Trong SQLite, nếu cần thay đổi ràng buộc phức tạp (như bổ sung Khóa ngoại mới) cho một bảng cũ, giải pháp chuẩn được SQLite khuyến nghị là gì?",
            "opts": [
              "Trong một Transaction: tạo bảng mới có cấu trúc chuẩn → INSERT INTO ... SELECT sao chép dữ liệu → DROP bảng cũ → RENAME bảng mới",
              "Sửa trực tiếp tệp nhị phân bằng Notepad",
              "Xóa sạch dữ liệu nhập tay lại từ đầu",
              "Chuyển sang ảnh PNG"
            ],
            "ans": 0,
            "exp": "Quy trình 4 bước trong Transaction đảm bảo an toàn nguyên tử không mất dữ liệu."
          }
        ],
        "summary": "ALTER TABLE giúp tiến hóa cấu trúc bảng an toàn mà không làm mất dữ liệu hiện có; luôn nhớ cấp giá trị DEFAULT khi thêm cột NOT NULL và phân biệt cú pháp đổi kiểu cột giữa SQLite, MySQL, PostgreSQL."
      },
      {
        "id": 12,
        "title": "Bài 12. DROP TABLE, DROP DATABASE và quản lý đối tượng",
        "simId": "sim-pk-fk",
        "dbId": "school",
        "objectives": [
          "Phân biệt chính xác tác động của 3 lệnh xóa hay gây nhầm lẫn nhất trong SQL: `DELETE`, `TRUNCATE` và `DROP`.",
          "Biết sử dụng `DROP TABLE IF EXISTS` an toàn và nắm thứ tự xóa bảng con trước – bảng cha sau khi có khóa ngoại.",
          "Hiểu cách quản lý và xóa các đối tượng khác như VIEW (`DROP VIEW`) và INDEX (`DROP INDEX`)."
        ],
        "coreTheory": [
          "Một trong những câu hỏi phỏng vấn và kiến thức an toàn quan trọng nhất trong SQL là phân biệt 3 lệnh xóa: (1) `DELETE FROM bang WHERE ...` (DML): xóa từng dòng theo điều kiện, GIỮ NGUYÊN cấu trúc bảng, có thể ROLLBACK trong Transaction và kích hoạt Trigger; (2) `TRUNCATE TABLE bang` (MySQL/PostgreSQL — SQLite dùng `DELETE FROM bang;` không có WHERE): xóa sạch toàn bộ dữ liệu cực nhanh và thường đặt lại bộ đếm tự tăng, nhưng VẪN GIỮ nguyên khung bảng; (3) `DROP TABLE bang` (DDL): xóa vĩnh viễn CẢ DỮ LIỆU LẪN CẤU TRÚC BẢNG khỏi CSDL!",
          "Quy tắc an toàn khi dùng `DROP`: luôn viết kèm `IF EXISTS` (ví dụ `DROP TABLE IF EXISTS bang_nhap;`) để tránh lỗi nếu bảng chưa tồn tại. Khi có quan hệ khóa ngoại (ví dụ `clb_tham_gia` → `hoc_sinh` → `lop`), bạn PHẢI xóa bảng con trước rồi mới được xóa bảng cha.",
          "Ngoài bảng, các đối tượng khác đều có lệnh xóa tương ứng: `DROP VIEW IF EXISTS v_ten;`, `DROP INDEX IF EXISTS idx_ten;`, `DROP TRIGGER IF EXISTS trg_ten;`, và trên MySQL/PostgreSQL có `DROP DATABASE IF EXISTS ten_db;` (lệnh cực kỳ nguy hiểm trên máy chủ thật — luôn sao lưu và kiểm tra 3 lần trước khi chạy!)."
        ],
        "syntax": "-- Tạo bảng nháp rồi xóa an toàn bằng IF EXISTS\nCREATE TABLE IF NOT EXISTS bang_nhap (id INTEGER PRIMARY KEY, noi_dung TEXT);\nDROP TABLE IF EXISTS bang_nhap;\n\n-- Xóa View / Index an toàn\nDROP VIEW IF EXISTS v_hs_gioi;\nDROP INDEX IF EXISTS idx_hs_lop;",
        "dialectNotes": [
          "SQLite: Hỗ trợ DROP TABLE/VIEW/INDEX/TRIGGER IF EXISTS; không có lệnh TRUNCATE TABLE (thay bằng DELETE FROM ten_bang;) và không có DROP DATABASE.",
          "MySQL & PostgreSQL: Hỗ trợ đầy đủ DROP TABLE/DATABASE IF EXISTS và TRUNCATE TABLE; PostgreSQL hỗ trợ thêm `DROP TABLE ... CASCADE;` tự xóa các View/FK phụ thuộc."
        ],
        "parts": [
          {
            "token": "DROP TABLE IF EXISTS",
            "desc": "Xóa vĩnh viễn bảng và dữ liệu nếu bảng tồn tại."
          },
          {
            "token": "DELETE vs TRUNCATE vs DROP",
            "desc": "DELETE xóa chọn lọc (giữ bảng); TRUNCATE làm trống nhanh (giữ bảng); DROP xóa bay cả bảng."
          }
        ],
        "example": {
          "desc": "Tạo bảng tạm `nhap_demo`, chèn 1 dòng rồi xóa sạch bảng bằng DROP TABLE IF EXISTS:",
          "sql": "CREATE TABLE IF NOT EXISTS nhap_demo (id INTEGER PRIMARY KEY, note TEXT);\nINSERT INTO nhap_demo VALUES (1, 'Dữ liệu thử nghiệm');\nDROP TABLE IF EXISTS nhap_demo;\nSELECT name FROM sqlite_master WHERE type='table' AND name='nhap_demo';"
        },
        "expectedOutput": {
          "cols": [
            "name"
          ],
          "rows": []
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy thử ví dụ tạo rồi xóa bảng `nhap_demo`.",
          "Thử chạy `DROP TABLE lop;` khi bảng `hoc_sinh` vẫn đang tham chiếu khóa ngoại tới `lop` để quan sát SQLite chặn lỗi bảo vệ toàn vẹn!",
          "Nhấn nút \"Khôi phục dữ liệu ban đầu\" trên thanh công cụ SQL Lab để đưa CSDL mẫu về nguyên trạng bất kỳ lúc nào."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Tạo và xóa bảng tạm an toàn",
          "task": "Viết script tạo bảng `test_xoa(id PK)`, chèn 2 dòng, sau đó dùng `DROP TABLE IF EXISTS test_xoa;` để dọn sạch."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Thứ tự xóa chuỗi bảng có khóa ngoại",
          "task": "Trong một CSDL nháp (hoặc sau khi tạo 2 bảng cha–con `nhom_sp_demo` và `sp_demo`), thực hành xóa đúng thứ tự bảng con trước rồi mới xóa bảng cha."
        },
        "commonErrors": [
          {
            "err": "Dùng nhầm `DROP TABLE hoc_sinh;` khi thực chất chỉ muốn xóa 1 học sinh đã chuyển trường.",
            "fix": "Muốn xóa dòng dữ liệu dùng `DELETE FROM hoc_sinh WHERE ma_hs = ...;`; `DROP TABLE` xóa bay cả bảng!"
          },
          {
            "err": "Chạy `TRUNCATE TABLE hoc_sinh;` trong SQLite gây lỗi cú pháp.",
            "fix": "SQLite không có từ khóa TRUNCATE; dùng `DELETE FROM hoc_sinh;` để làm rỗng bảng."
          }
        ],
        "quiz": [
          {
            "q": "Điểm khác biệt lớn nhất giữa `DELETE FROM bang;` và `DROP TABLE bang;` là gì?",
            "opts": [
              "DELETE chỉ xóa các hàng dữ liệu còn khung bảng vẫn tồn tại; DROP xóa vĩnh viễn cả dữ liệu lẫn cấu trúc bảng khỏi CSDL",
              "DELETE xóa cả CSDL còn DROP chỉ xóa 1 dòng",
              "DROP có thể dùng mệnh đề WHERE",
              "Hai lệnh giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Sau DELETE bạn vẫn INSERT được vào bảng; sau DROP bảng không còn tồn tại nữa."
          },
          {
            "q": "Lệnh nào dùng để xóa bảng `nhap` mà KHÔNG báo lỗi nếu bảng đó chưa tồn tại?",
            "opts": [
              "DROP TABLE IF EXISTS nhap;",
              "DELETE TABLE nhap;",
              "REMOVE nhap SAFE;",
              "CLEAR TABLE nhap;"
            ],
            "ans": 0,
            "exp": "IF EXISTS ngăn lỗi dừng chương trình khi đối tượng không có sẵn."
          },
          {
            "q": "Khi bảng `hoc_sinh` có khóa ngoại tham chiếu đến bảng `lop`, muốn xóa cả hai bảng thì thứ tự xóa đúng là gì?",
            "opts": [
              "Xóa bảng con `hoc_sinh` trước, sau đó mới xóa bảng cha `lop`",
              "Xóa bảng cha `lop` trước",
              "Xóa bảng nào trước cũng được",
              "Không bao giờ xóa được"
            ],
            "ans": 0,
            "exp": "Xóa bảng con trước để không còn khóa ngoại nào trỏ về bảng cha."
          },
          {
            "q": "Trong MySQL và PostgreSQL, lệnh `TRUNCATE TABLE logs;` có tác dụng gì?",
            "opts": [
              "Xóa cực nhanh toàn bộ các hàng dữ liệu trong bảng `logs` nhưng vẫn giữ nguyên cấu trúc cột của bảng",
              "Xóa luôn cả bảng `logs`",
              "Chỉ xóa dòng đầu tiên",
              "Đổi tên bảng `logs`"
            ],
            "ans": 0,
            "exp": "TRUNCATE làm rỗng bảng nhanh hơn DELETE từng dòng."
          },
          {
            "q": "Trong SQLite, nếu muốn xóa sạch toàn bộ dữ liệu trong bảng `logs` nhưng giữ lại bảng, ta viết lệnh gì (vì SQLite không có TRUNCATE)?",
            "opts": [
              "DELETE FROM logs;",
              "DROP TABLE logs;",
              "ALTER TABLE logs CLEAR;",
              "RESET logs;"
            ],
            "ans": 0,
            "exp": "SQLite tối ưu sẵn lệnh DELETE FROM ten_bang; không có WHERE để làm trống bảng cực nhanh."
          },
          {
            "q": "Lệnh xóa một chỉ mục (Index) có tên `idx_hs_lop` an toàn là gì?",
            "opts": [
              "DROP INDEX IF EXISTS idx_hs_lop;",
              "DELETE INDEX idx_hs_lop;",
              "ALTER TABLE DROP idx_hs_lop;",
              "REMOVE idx_hs_lop;"
            ],
            "ans": 0,
            "exp": "DROP INDEX xóa chỉ mục mà không làm mất bất kỳ dữ liệu nào trong bảng."
          },
          {
            "q": "Nếu bạn xóa một khung nhìn bằng `DROP VIEW v_hs_gioi;`, dữ liệu gốc trong bảng `hoc_sinh` có bị mất không?",
            "opts": [
              "Hoàn toàn KHÔNG, vì View chỉ lưu câu lệnh truy vấn ảo chứ không chứa bản gốc dữ liệu",
              "Có, xóa sạch bảng hoc_sinh",
              "Mất một nửa số dòng",
              "Bảng hoc_sinh bị đổi tên"
            ],
            "ans": 0,
            "exp": "Xóa View chỉ xóa định nghĩa truy vấn ảo."
          },
          {
            "q": "Tùy chọn `DROP TABLE lop CASCADE;` trong PostgreSQL làm điều gì?",
            "opts": [
              "Xóa bảng `lop` và tự động gỡ bỏ luôn các ràng buộc khóa ngoại / View đang phụ thuộc vào bảng đó",
              "Sao lưu bảng trước khi xóa",
              "Chỉ xóa các dòng NULL",
              "Đổi tên các bảng phụ thuộc"
            ],
            "ans": 0,
            "exp": "CASCADE rất mạnh nên phải hết sức cẩn thận khi dùng trong PostgreSQL."
          },
          {
            "q": "Vì sao lệnh `DROP DATABASE` được xếp vào nhóm lệnh nguy hiểm bậc nhất trong quản trị CSDL?",
            "opts": [
              "Xóa vĩnh viễn toàn bộ các bảng, dữ liệu, view và cấu trúc của cả cơ sở dữ liệu ngay lập tức",
              "Làm chậm tốc độ mạng",
              "Tốn nhiều điện năng",
              "Chỉ chạy được vào ban đêm"
            ],
            "ans": 0,
            "exp": "Luôn kiểm tra kỹ tên CSDL, phân quyền chặt và có bản sao lưu trước khi thao tác DROP."
          },
          {
            "q": "Trong SQL Lab trên CodeHub, nếu bạn lỡ chạy `DROP TABLE hoc_sinh;`, làm sao lấy lại dữ liệu thực hành ngay lập tức?",
            "opts": [
              "Nhấn nút \"Khôi phục dữ liệu ban đầu\" trên thanh công cụ SQL Lab",
              "Cài đặt lại trình duyệt",
              "Tắt máy tính khởi động lại",
              "Không thể lấy lại được"
            ],
            "ans": 0,
            "exp": "Nút Reset khôi phục sạch 100% CSDL mẫu ban đầu chỉ trong tích tắc."
          }
        ],
        "summary": "Phân biệt rành mạch DELETE – TRUNCATE – DROP, luôn dùng IF EXISTS và xóa bảng con trước bảng cha giúp quản lý đối tượng CSDL gọn gàng và an toàn."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 3 – Tạo lập Cơ sở dữ liệu (DDL)",
      "questions": [
        {
          "q": "Bảng mã nào nên dùng khi chạy `CREATE DATABASE` trên MySQL để hỗ trợ hoàn hảo tiếng Việt và Emoji?",
          "opts": [
            "utf8mb4",
            "latin1",
            "ascii",
            "binary"
          ],
          "ans": 0,
          "exp": "utf8mb4 là chuẩn UTF-8 đầy đủ trên MySQL."
        },
        {
          "q": "Mệnh đề nào giúp lệnh `CREATE TABLE` không báo lỗi nếu bảng đã tồn tại?",
          "opts": [
            "IF NOT EXISTS",
            "IF EXISTS",
            "TRY CATCH",
            "SAFE MODE"
          ],
          "ans": 0,
          "exp": "CREATE TABLE IF NOT EXISTS ... đảm bảo an toàn khi chạy lặp script."
        },
        {
          "q": "Khi thêm một cột mới có ràng buộc `NOT NULL` vào bảng đã có dữ liệu bằng `ALTER TABLE`, ta cần bổ sung gì?",
          "opts": [
            "Giá trị mặc định DEFAULT (ví dụ DEFAULT 0 hoặc DEFAULT '')",
            "Mệnh đề ORDER BY",
            "Mệnh đề GROUP BY",
            "Từ khóa DISTINCT"
          ],
          "ans": 0,
          "exp": "DEFAULT điền giá trị hợp lệ cho toàn bộ các dòng dữ liệu cũ."
        },
        {
          "q": "Lệnh nào xóa vĩnh viễn CẢ dữ liệu LẪN cấu trúc bảng khỏi CSDL?",
          "opts": [
            "DROP TABLE",
            "DELETE FROM",
            "TRUNCATE TABLE",
            "UPDATE"
          ],
          "ans": 0,
          "exp": "DROP TABLE gỡ bỏ hoàn toàn đối tượng bảng."
        },
        {
          "q": "Khi bảng `chi_tiet_don` có khóa ngoại trỏ về `don_hang`, muốn xóa cả 2 bảng ta phải làm gì?",
          "opts": [
            "DROP TABLE chi_tiet_don trước rồi mới DROP TABLE don_hang",
            "DROP TABLE don_hang trước",
            "Chỉ cần DELETE don_hang",
            "Không thể xóa"
          ],
          "ans": 0,
          "exp": "Luôn xóa bảng con trước bảng cha."
        }
      ]
    }
  },
  {
    "id": 4,
    "title": "Chương 4. Thao tác dữ liệu",
    "desc": "Làm chủ 4 thao tác CRUD kinh điển trên dữ liệu thực tế: INSERT INTO, UPDATE, DELETE và truy vấn SELECT cơ bản.",
    "lessons": [
      {
        "id": 13,
        "title": "Bài 13. INSERT INTO – Thêm dữ liệu",
        "simId": "sim-pk-fk",
        "dbId": "school",
        "objectives": [
          "Viết thành thạo 3 dạng lệnh INSERT: chèn chỉ định tên cột (khuyến nghị), chèn đủ tất cả cột và chèn nhiều dòng cùng lúc (Multi-row INSERT).",
          "Biết sử dụng `INSERT INTO ... SELECT ...` để sao chép dữ liệu giữa các bảng.",
          "Hiểu cách hệ thống xử lý cột khóa chính tự tăng, cột có giá trị DEFAULT và ràng buộc khi chèn."
        ],
        "coreTheory": [
          "`INSERT INTO` là câu lệnh DML dùng để thêm một hoặc nhiều bản ghi mới vào bảng. Cách viết chuyên nghiệp và an toàn nhất là LUÔN liệt kê rõ danh sách tên cột: `INSERT INTO hoc_sinh (ma_hs, ho_ten, gioi_tinh, diem_tb, ma_lop) VALUES (120, 'Nguyễn Bảo Nam', 'Nam', 8.7, '10A1');` — cách này giúp câu lệnh vẫn chạy đúng kể cả khi sau này bảng được thêm cột mới bằng `ALTER TABLE`!",
          "Chèn nhiều bản ghi trong một câu lệnh duy nhất (Multi-row INSERT) giúp tăng tốc độ gấp hàng chục lần so với chạy nhiều lệnh lẻ: chỉ cần đặt các bộ giá trị `(...), (...), (...)` ngăn cách bởi dấu phẩy.",
          "Khi chèn dữ liệu, thứ tự và kiểu giá trị trong `VALUES (...)` phải khớp 1–1 với danh sách cột đã khai báo; mọi ràng buộc (`PRIMARY KEY`, `NOT NULL`, `FOREIGN KEY`, `CHECK`, `UNIQUE`) đều được DBMS kiểm tra nghiêm ngặt trước khi chấp nhận ghi."
        ],
        "syntax": "-- Chèn 1 dòng chỉ định tên cột (Khuyến nghị)\nINSERT INTO hoc_sinh (ma_hs, ho_ten, gioi_tinh, ngay_sinh, diem_tb, ma_lop)\nVALUES (120, 'Nguyễn Bảo Nam', 'Nam', '2009-04-12', 8.7, '10A1');\n\n-- Chèn nhiều dòng cùng lúc (Multi-row INSERT)\nINSERT INTO giao_vien (ma_gv, ho_ten, bo_mon, nam_cong_tac) VALUES\n  (5, 'GV Giả Lập E', 'Tiếng Anh', 6),\n  (6, 'GV Giả Lập F', 'Ngữ văn', 9);",
        "dialectNotes": [
          "SQLite, MySQL, PostgreSQL: Đều hỗ trợ đầy đủ cú pháp INSERT chỉ định cột, Multi-row INSERT và INSERT ... SELECT.",
          "Xử lý trùng khóa: SQLite dùng `INSERT OR IGNORE` / `ON CONFLICT DO NOTHING`; MySQL dùng `INSERT IGNORE` / `ON DUPLICATE KEY UPDATE`; PostgreSQL dùng `ON CONFLICT DO NOTHING / DO UPDATE`."
        ],
        "parts": [
          {
            "token": "INSERT INTO ten_bang (c1, c2)",
            "desc": "Chỉ rõ bảng đích và danh sách các cột sẽ nhận dữ liệu."
          },
          {
            "token": "VALUES (v1, v2)",
            "desc": "Bộ giá trị tương ứng từng cột (chuỗi dùng nháy đơn, số viết trực tiếp, trống dùng NULL)."
          }
        ],
        "example": {
          "desc": "Thêm 1 học sinh mới vào bảng hoc_sinh rồi kiểm tra lại bản ghi vừa thêm:",
          "sql": "INSERT INTO hoc_sinh (ma_hs, ho_ten, gioi_tinh, ngay_sinh, diem_tb, ma_lop, email) VALUES (201, 'Lê Minh Khang', 'Nam', '2009-08-19', 8.9, '10A1', 'khang201@demo.edu');\nSELECT ma_hs, ho_ten, diem_tb, ma_lop FROM hoc_sinh WHERE ma_hs = 201;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "diem_tb",
            "ma_lop"
          ],
          "rows": [
            [
              201,
              "Lê Minh Khang",
              8.9,
              "10A1"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy câu lệnh ví dụ INSERT ở trên.",
          "Thử chạy lại đúng câu lệnh đó lần 2 để quan sát thông báo lỗi trùng khóa chính (UNIQUE constraint failed: hoc_sinh.ma_hs).",
          "Thử chèn một học sinh có `ma_lop = '99Z'` để thấy ràng buộc khóa ngoại chặn lỗi tự động."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Thêm giáo viên mới",
          "task": "Chèn thêm 1 giáo viên mã 5, tên 'GV Giả Lập E', bộ môn 'Sinh học', 7 năm công tác vào bảng `giao_vien`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Chèn nhiều sản phẩm cùng lúc (Multi-row)",
          "task": "Chuyển sang CSDL Quản lý bán hàng, viết 1 câu lệnh INSERT duy nhất thêm đồng thời 2 sản phẩm mới (mã 8 và 9) vào `san_pham`."
        },
        "commonErrors": [
          {
            "err": "Số lượng giá trị trong VALUES không bằng số lượng cột khai báo gây lỗi \"X values for Y columns\".",
            "fix": "Đếm khớp từng cặp vị trí giữa danh sách cột và danh sách giá trị."
          },
          {
            "err": "Viết chữ `'NULL'` trong dấu nháy đơn khiến hệ thống lưu chuỗi văn bản 4 chữ cái \"NULL\" thay vì giá trị rỗng thực sự!",
            "fix": "Giá trị rỗng viết trần `NULL` (không đặt trong dấu nháy đơn)."
          }
        ],
        "quiz": [
          {
            "q": "Tại sao trong thực tế lập trình, câu lệnh INSERT nên liệt kê rõ danh sách tên cột thay vì bỏ trống tên cột?",
            "opts": [
              "An toàn khi bảng sau này được thêm/sắp lại cột, dễ đọc và cho phép bỏ qua các cột có DEFAULT hoặc tự tăng",
              "Bắt buộc nếu không SQL sẽ báo lỗi",
              "Giúp tăng tốc gấp 100 lần",
              "Không cần viết từ khóa VALUES"
            ],
            "ans": 0,
            "exp": "Liệt kê rõ cột giúp mã nguồn bền vững trước các thay đổi cấu trúc bảng."
          },
          {
            "q": "Để chèn giá trị rỗng thực sự cho cột `email` khi học sinh chưa có email, ta viết thế nào trong VALUES?",
            "opts": [
              "NULL (không có dấu nháy đơn)",
              "'NULL'",
              "0",
              "EMPTY"
            ],
            "ans": 0,
            "exp": "'NULL' trong nháy đơn là chuỗi 4 ký tự chứ không phải giá trị NULL."
          },
          {
            "q": "Điều gì xảy ra nếu ta chạy `INSERT INTO hoc_sinh (ma_hs, ho_ten, gioi_tinh, diem_tb) VALUES (101, 'Test', 'Nam', 8.0);` khi mã 101 đã tồn tại?",
            "opts": [
              "Hệ thống từ chối chèn và báo lỗi vi phạm ràng buộc khóa chính (UNIQUE / PRIMARY KEY constraint failed)",
              "Ghi đè lên học sinh 101 cũ",
              "Tự đổi mã thành 102",
              "Xóa cả bảng"
            ],
            "ans": 0,
            "exp": "Khóa chính không bao giờ cho phép trùng giá trị."
          },
          {
            "q": "Cú pháp chuẩn để chèn đồng thời 2 bản ghi trong cùng 1 câu lệnh INSERT là gì?",
            "opts": [
              "INSERT INTO the_loai (ma_tl, ten_tl) VALUES (5, 'Lịch sử'), (6, 'Địa lí');",
              "INSERT 2 ROWS INTO the_loai ('Lịch sử', 'Địa lí');",
              "ADD INTO the_loai VALUES (5), (6);",
              "INSERT INTO the_loai VALUES (5, 'Lịch sử') AND (6, 'Địa lí');"
            ],
            "ans": 0,
            "exp": "Các bộ giá trị trong Multi-row INSERT ngăn cách nhau bằng dấu phẩy."
          },
          {
            "q": "Câu lệnh `INSERT INTO bang_dich (c1, c2) SELECT c1, c2 FROM bang_nguon WHERE ...;` có công dụng gì?",
            "opts": [
              "Sao chép hàng loạt bản ghi thỏa điều kiện từ bảng nguồn sang bảng đích",
              "Xóa bảng nguồn",
              "Chỉ đếm số dòng",
              "Tạo khóa ngoại"
            ],
            "ans": 0,
            "exp": "INSERT ... SELECT cực kỳ mạnh khi di chuyển hoặc tổng hợp dữ liệu giữa các bảng."
          },
          {
            "q": "Khi chèn vào bảng có cột `so_luong INTEGER DEFAULT 1` mà bạn không liệt kê cột `so_luong` trong INSERT, giá trị lưu vào sẽ là gì?",
            "opts": [
              "1 (giá trị mặc định DEFAULT)",
              "NULL",
              "0",
              "Báo lỗi thiếu cột"
            ],
            "ans": 0,
            "exp": "DBMS tự gán giá trị DEFAULT cho cột bị bỏ qua."
          },
          {
            "q": "Lỗi \"4 values for 5 columns\" khi chạy INSERT có nguyên nhân gì?",
            "opts": [
              "Số lượng giá trị trong VALUES (4) ít hơn số cột của bảng/danh sách cột (5)",
              "Sai tên bảng",
              "Vi phạm khóa ngoại",
              "Dư dấu chấm phẩy"
            ],
            "ans": 0,
            "exp": "Cần đối chiếu số lượng cột và số lượng giá trị phải bằng nhau tuyệt đối."
          },
          {
            "q": "Khi chèn một dòng mới vào `hoc_sinh` có `diem_tb = 11.5` (trong khi bảng có `CHECK(diem_tb BETWEEN 0 AND 10)`), kết quả là gì?",
            "opts": [
              "Lệnh bị từ chối với lỗi vi phạm ràng buộc CHECK",
              "Hệ thống tự sửa thành 10.0",
              "Vẫn lưu bình thường 11.5",
              "Lưu thành NULL"
            ],
            "ans": 0,
            "exp": "Ràng buộc CHECK ngăn chặn dữ liệu vượt miền hợp lệ."
          },
          {
            "q": "Trong SQLite, cú pháp nào giúp bỏ qua không báo lỗi nếu dòng chèn bị trùng khóa chính/UNIQUE?",
            "opts": [
              "INSERT OR IGNORE INTO ... (hoặc ... ON CONFLICT DO NOTHING)",
              "INSERT SKIP ...",
              "INSERT SAFE ...",
              "INSERT TRY ..."
            ],
            "ans": 0,
            "exp": "INSERT OR IGNORE hoặc chuẩn UPSERT ON CONFLICT giúp xử lý trùng lặp tinh gọn."
          },
          {
            "q": "Nhóm lệnh INSERT thuộc nhánh ngôn ngữ SQL nào?",
            "opts": [
              "DML (Data Manipulation Language)",
              "DDL",
              "DCL",
              "DQL"
            ],
            "ans": 0,
            "exp": "INSERT, UPDATE, DELETE là bộ 3 lệnh DML cốt lõi."
          }
        ],
        "summary": "INSERT INTO thêm bản ghi mới vào bảng; luôn liệt kê rõ tên cột, tận dụng Multi-row INSERT cho nhiều dòng và kiểm soát chuẩn giá trị NULL cùng ràng buộc."
      },
      {
        "id": 14,
        "title": "Bài 14. UPDATE – Cập nhật dữ liệu",
        "simId": "sim-where",
        "dbId": "school",
        "objectives": [
          "Viết chính xác câu lệnh `UPDATE ... SET ... WHERE ...` cập nhật một hoặc nhiều cột cùng lúc.",
          "Hiểu rõ rủi ro thảm họa khi QUÊN mệnh đề `WHERE` trong câu lệnh UPDATE (cập nhật toàn bộ mọi hàng trong bảng!).",
          "Áp dụng quy tắc vàng \"SELECT trước khi UPDATE\" và thực hiện cập nhật theo biểu thức tính toán (như tăng lương 10%)."
        ],
        "coreTheory": [
          "`UPDATE` thay đổi giá trị dữ liệu của các bản ghi đã tồn tại trong bảng. Cú pháp gồm: tên bảng, danh sách cặp `cot = gia_tri_moi` sau từ khóa `SET` (ngăn cách nhau bởi dấu phẩy), và đặc biệt quan trọng là điều kiện lọc `WHERE`.",
          "CẢNH BÁO AN TOÀN SỐ 1 TRONG SQL: Nếu bạn viết `UPDATE hoc_sinh SET diem_tb = 10;` mà QUÊN mệnh đề `WHERE`, hệ quản trị sẽ cập nhật điểm của TẤT CẢ học sinh toàn trường thành 10 ngay lập tức! Do đó, quy tắc vàng của chuyên gia là: (1) Luôn chạy thử `SELECT * FROM bang WHERE <dieu_kien>;` trước để kiểm chứng chính xác những dòng nào bị tác động; (2) Với cập nhật quan trọng trên dữ liệu thật, luôn bọc trong `BEGIN TRANSACTION; ...` để có thể `ROLLBACK` nếu số dòng ảnh hưởng khác dự kiến!",
          "Giá trị mới trong `SET` có thể là hằng số, `NULL`, hoặc biểu thức tính toán dựa trên chính giá trị cũ như `SET luong = luong * 1.1` (tăng lương 10%) hay `SET ton_kho = ton_kho - 1`."
        ],
        "syntax": "-- Cập nhật nhiều cột cho 1 bản ghi xác định bằng khóa chính\nUPDATE hoc_sinh\nSET diem_tb = 8.2, email = 'chau103@demo.edu'\nWHERE ma_hs = 103;\n\n-- Cập nhật bằng biểu thức tính toán\nUPDATE san_pham\nSET don_gia = don_gia + 50000\nWHERE nhom_sp = 'Phụ kiện';",
        "dialectNotes": [
          "SQLite, MySQL, PostgreSQL: Cú pháp chuẩn `UPDATE bang SET c1=v1, c2=v2 WHERE ...;` giống hệt nhau 100%.",
          "Cập nhật liên bảng: SQLite 3.33+ và PostgreSQL hỗ trợ `UPDATE a SET ... FROM b WHERE ...`; còn MySQL dùng `UPDATE a JOIN b ON ... SET ...`."
        ],
        "parts": [
          {
            "token": "UPDATE hoc_sinh",
            "desc": "Chỉ định bảng cần cập nhật dữ liệu."
          },
          {
            "token": "SET c1 = v1, c2 = v2",
            "desc": "Các cột và giá trị mới (ngăn cách bằng dấu phẩy, KHÔNG dùng từ AND!)."
          },
          {
            "token": "WHERE ma_hs = 103",
            "desc": "Điều kiện khoanh vùng chính xác bản ghi cần sửa."
          }
        ],
        "example": {
          "desc": "Cập nhật email và nâng điểm cho học sinh mã 103, sau đó kiểm tra lại:",
          "sql": "UPDATE hoc_sinh SET diem_tb = 8.0, email = 'chau103@demo.edu' WHERE ma_hs = 103;\nSELECT ma_hs, ho_ten, diem_tb, email FROM hoc_sinh WHERE ma_hs = 103;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "diem_tb",
            "email"
          ],
          "rows": [
            [
              103,
              "Nguyễn Minh Châu",
              8,
              "chau103@demo.edu"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh), chạy trước `SELECT * FROM hoc_sinh WHERE ma_hs = 103;` để xác nhận đúng 1 dòng.",
          "Chạy câu lệnh `UPDATE` ví dụ ở trên và quan sát thanh trạng thái báo \"Số bản ghi bị ảnh hưởng: 1\".",
          "Nhấn \"Khôi phục dữ liệu ban đầu\" nếu muốn đưa bảng về dữ liệu gốc."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Cập nhật điểm thưởng cho 1 học sinh",
          "task": "Trên CSDL Quản lý học sinh, cập nhật `diem_tb = 7.5` cho học sinh có `ma_hs = 106`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tăng lương theo điều kiện phòng ban",
          "task": "Trên CSDL Quản lý nhân viên, tăng `luong` thêm 10% cho tất cả nhân viên phòng Phân tích Dữ liệu (`ma_pb = 2`)."
        },
        "commonErrors": [
          {
            "err": "Quên mệnh đề WHERE khiến toàn bộ dữ liệu trong bảng bị ghi đè sai hàng loạt!",
            "fix": "Luôn viết WHERE trước (hoặc chạy thử SELECT với cùng điều kiện WHERE) trước khi thực thi UPDATE."
          },
          {
            "err": "Dùng từ khóa `AND` thay cho dấu phẩy `,` giữa các cột trong mệnh đề SET (ví dụ `SET diem_tb = 8 AND ma_lop = '10A1'`).",
            "fix": "Trong SET phải ngăn cách các phép gán bằng DẤU PHẨY `,`; `AND` chỉ dùng trong WHERE! (Viết AND trong SET sẽ bị hiểu nhầm thành phép so sánh boolean 0/1!)."
          }
        ],
        "quiz": [
          {
            "q": "Điều gì xảy ra nếu bạn thực thi `UPDATE nhan_vien SET luong = 20000000;` mà KHÔNG có mệnh đề WHERE?",
            "opts": [
              "Lương của TẤT CẢ nhân viên trong bảng đều bị sửa thành 20.000.000",
              "Chỉ sửa nhân viên đầu tiên",
              "SQL tự động hủy không sửa gì",
              "Chỉ sửa nhân viên có lương thấp nhất"
            ],
            "ans": 0,
            "exp": "Thiếu WHERE trong UPDATE là lỗi nghiêm trọng làm ghi đè toàn bộ bảng."
          },
          {
            "q": "Khi cần cập nhật đồng thời 2 cột `diem_tb` và `email` trong một lệnh UPDATE, ta ngăn cách hai phép gán bằng ký tự gì?",
            "opts": [
              "Dấu phẩy `,` (SET diem_tb = 8.5, email = 'a@demo.edu')",
              "Từ khóa AND",
              "Từ khóa OR",
              "Dấu chấm phẩy `;`"
            ],
            "ans": 0,
            "exp": "Dùng AND trong SET sẽ biến biểu thức thành phép so sánh logic trả về 0 hoặc 1 cực kỳ tai hại!"
          },
          {
            "q": "Thói quen an toàn nhất của lập trình viên chuyên nghiệp TRƯỚC khi chạy lệnh UPDATE trên dữ liệu quan trọng là gì?",
            "opts": [
              "Chạy thử `SELECT * FROM bang WHERE <điều_kiện>;` để kiểm tra đúng các bản ghi sẽ bị sửa (và bọc trong Transaction nếu cần)",
              "Nhắm mắt chạy luôn cho nhanh",
              "Xóa bảng đi tạo lại",
              "Tắt kiểm tra khóa ngoại"
            ],
            "ans": 0,
            "exp": "SELECT trước giúp nhìn rõ chính xác số dòng bị ảnh hưởng."
          },
          {
            "q": "Lệnh nào tăng tồn kho `ton_kho` thêm 10 sản phẩm cho mặt hàng có `ma_sp = 3`?",
            "opts": [
              "UPDATE san_pham SET ton_kho = ton_kho + 10 WHERE ma_sp = 3;",
              "UPDATE san_pham ADD ton_kho = 10 WHERE ma_sp = 3;",
              "INSERT INTO san_pham ton_kho + 10 WHERE ma_sp = 3;",
              "SET san_pham.ton_kho += 10;"
            ],
            "ans": 0,
            "exp": "Dùng biểu thức `ton_kho = ton_kho + 10` dựa trên giá trị hiện có."
          },
          {
            "q": "Để cập nhật cột `ma_lop` thành `'10A1'` cho tất cả học sinh chưa phân lớp (đang NULL), mệnh đề WHERE viết thế nào mới ĐÚNG?",
            "opts": [
              "WHERE ma_lop IS NULL",
              "WHERE ma_lop = NULL",
              "WHERE ma_lop == 'NULL'",
              "WHERE ma_lop IN (NULL)"
            ],
            "ans": 0,
            "exp": "Kiểm tra NULL bắt buộc dùng `IS NULL`, không bao giờ dùng dấu `=`."
          },
          {
            "q": "Nếu chạy `UPDATE hoc_sinh SET diem_tb = 9.0 WHERE ma_hs = 9999;` (mã 9999 không tồn tại), hệ thống sẽ phản hồi thế nào?",
            "opts": [
              "Chạy thành công không báo lỗi cú pháp nhưng số dòng bị ảnh hưởng (rows affected) bằng 0",
              "Báo lỗi sập CSDL",
              "Tự động chèn mới học sinh mã 9999",
              "Sửa tất cả các dòng khác"
            ],
            "ans": 0,
            "exp": "UPDATE không tìm thấy dòng khớp WHERE đơn giản chỉ tác động 0 dòng."
          },
          {
            "q": "Trong lệnh `UPDATE hoc_sinh SET email = NULL WHERE ma_hs = 101;`, điều gì xảy ra nếu cột `email` không có ràng buộc NOT NULL?",
            "opts": [
              "Giá trị email của học sinh 101 được xóa trắng thành NULL",
              "Cả dòng học sinh 101 bị xóa khỏi bảng",
              "Báo lỗi cú pháp",
              "Email đổi thành số 0"
            ],
            "ans": 0,
            "exp": "Gán SET cot = NULL chỉ xóa giá trị của đúng cột đó, không xóa bản ghi."
          },
          {
            "q": "Nếu bạn chạy `UPDATE hoc_sinh SET ma_lop = 'KHONG_TON_TAI' WHERE ma_hs = 101;` khi khóa ngoại đang bật, điều gì xảy ra?",
            "opts": [
              "DBMS chặn lệnh và báo lỗi vi phạm ràng buộc khóa ngoại (FOREIGN KEY constraint failed)",
              "Tự động tạo thêm lớp mới",
              "Cập nhật thành công",
              "Xóa học sinh 101"
            ],
            "ans": 0,
            "exp": "Ràng buộc khóa ngoại được kiểm tra trên cả INSERT lẫn UPDATE."
          },
          {
            "q": "Lệnh UPDATE thuộc nhóm ngôn ngữ nào của SQL?",
            "opts": [
              "DML (Data Manipulation Language)",
              "DDL",
              "DQL",
              "DCL"
            ],
            "ans": 0,
            "exp": "UPDATE là một trong 3 lệnh DML cơ bản."
          },
          {
            "q": "Làm thế nào để hoàn tác một lệnh UPDATE lỡ tay sửa sai khi bạn đã chủ động mở `BEGIN TRANSACTION;` trước đó?",
            "opts": [
              "Chạy lệnh `ROLLBACK;`",
              "Chạy lệnh `COMMIT;`",
              "Chạy lệnh `DROP TABLE;`",
              "Chạy lệnh `SELECT;`"
            ],
            "ans": 0,
            "exp": "ROLLBACK đưa toàn bộ dữ liệu quay về trạng thái nguyên vẹn trước khi BEGIN TRANSACTION."
          }
        ],
        "summary": "UPDATE sửa đổi bản ghi hiện có bằng SET và WHERE; luôn tuân thủ nguyên tắc SELECT trước khi UPDATE và ngăn cách nhiều cột trong SET bằng dấu phẩy."
      },
      {
        "id": 15,
        "title": "Bài 15. DELETE – Xóa dữ liệu",
        "simId": "sim-where",
        "dbId": "school",
        "objectives": [
          "Viết chính xác lệnh `DELETE FROM bang WHERE ...` xóa có chọn lọc các bản ghi thỏa điều kiện.",
          "Hiểu rõ nguy cơ xóa sạch toàn bảng khi thiếu `WHERE`, quy tắc bảo vệ bằng Khóa ngoại và khái niệm \"Xóa mềm\" (Soft Delete).",
          "Biết kiểm tra số dòng bị xóa và khôi phục an toàn bằng Transaction."
        ],
        "coreTheory": [
          "`DELETE FROM ten_bang WHERE dieu_kien;` dùng để xóa một hoặc nhiều bản ghi khỏi bảng trong khi vẫn giữ nguyên cấu trúc bảng. Giống như `UPDATE`, nếu bỏ quên mệnh đề `WHERE` (`DELETE FROM hoc_sinh;`), TOÀN BỘ bản ghi trong bảng sẽ bị xóa sạch!",
          "Mối liên hệ mật thiết với Khóa ngoại: nếu bạn cố xóa học sinh mã `101` khỏi `hoc_sinh` trong khi bảng `clb_tham_gia` vẫn đang lưu bản ghi tham gia CLB của mã `101`, SQLite sẽ chặn lệnh xóa để bảo vệ toàn vẹn dữ liệu — bạn cần xóa các bản ghi liên quan ở bảng con trước (hoặc dùng `ON DELETE CASCADE`).",
          "Thực tiễn doanh nghiệp — **Xóa mềm (Soft Delete)**: trong các hệ thống bán hàng, ngân hàng, trường học thực tế, người ta HIẾM KHI xóa cứng (`DELETE`) đơn hàng hay hồ sơ cũ vì mất dấu vết kiểm toán/báo cáo lịch sử; thay vào đó họ dùng `UPDATE` cập nhật một cột trạng thái như `trang_thai = 'Đã hủy'` hoặc `da_xoa = 1`!"
        ],
        "syntax": "-- Luôn kiểm tra bằng SELECT trước:\nSELECT * FROM hoc_sinh WHERE ma_hs = 110;\n\n-- Sau đó mới chạy DELETE với đúng điều kiện WHERE:\nDELETE FROM hoc_sinh WHERE ma_hs = 110;",
        "dialectNotes": [
          "SQLite, MySQL, PostgreSQL: Cú pháp `DELETE FROM ten_bang WHERE ...;` hoàn toàn thống nhất.",
          "PostgreSQL & SQLite 3.35+: Hỗ trợ thêm `RETURNING *` ở cuối lệnh DELETE để in ra ngay các dòng vừa bị xóa!"
        ],
        "parts": [
          {
            "token": "DELETE FROM hoc_sinh",
            "desc": "Chỉ định bảng cần xóa bản ghi (không viết tên cột vì DELETE luôn xóa nguyên hàng)."
          },
          {
            "token": "WHERE ma_hs = 110",
            "desc": "Điều kiện lọc chính xác hàng cần xóa."
          }
        ],
        "example": {
          "desc": "Xóa học sinh mã 110 (chưa tham gia CLB nào) và đếm số học sinh còn lại:",
          "sql": "DELETE FROM hoc_sinh WHERE ma_hs = 110;\nSELECT COUNT(*) AS so_hs_con_lai FROM hoc_sinh;"
        },
        "expectedOutput": {
          "cols": [
            "so_hs_con_lai"
          ],
          "rows": [
            [
              11
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh), thử chạy `DELETE FROM hoc_sinh WHERE ma_hs = 101;` — quan sát lỗi Khóa ngoại vì HS 101 đang là Chủ nhiệm CLB Tin học!",
          "Chạy `DELETE FROM hoc_sinh WHERE ma_hs = 110;` — lệnh thành công vì HS 110 không bị bảng con nào tham chiếu.",
          "Nhấn \"Khôi phục dữ liệu ban đầu\" để nạp lại đủ 12 học sinh."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Xóa đơn hàng đã hủy",
          "task": "Trên CSDL Quản lý bán hàng, xóa dòng chi tiết của đơn 1007 trong `chi_tiet_don` trước rồi xóa đơn 1007 trong `don_hang`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Thực hành Xóa mềm (Soft Delete)",
          "task": "Trên CSDL Quản lý bán hàng, thay vì DELETE đơn 1005, hãy dùng UPDATE chuyển `trang_thai` của đơn 1005 sang `'Đã hủy'` và truy vấn các đơn chưa bị hủy."
        },
        "commonErrors": [
          {
            "err": "Viết `DELETE * FROM hoc_sinh WHERE ...;` (thêm dấu `*` giống SELECT) gây lỗi cú pháp trong SQLite/MySQL/PostgreSQL.",
            "fix": "Cú pháp chuẩn KHÔNG có dấu `*`: chỉ viết `DELETE FROM hoc_sinh WHERE ...;`."
          },
          {
            "err": "Muốn xóa chỉ riêng giá trị cột `email` của học sinh 101 nhưng lại gõ `DELETE` làm xóa mất luôn cả hồ sơ học sinh đó!",
            "fix": "Xóa giá trị 1 ô phải dùng `UPDATE hoc_sinh SET email = NULL WHERE ma_hs = 101;`; DELETE luôn xóa trọn cả hàng."
          }
        ],
        "quiz": [
          {
            "q": "Cú pháp chuẩn ANSI SQL để xóa bản ghi có `ma_hs = 110` khỏi bảng `hoc_sinh` là gì?",
            "opts": [
              "DELETE FROM hoc_sinh WHERE ma_hs = 110;",
              "DELETE * FROM hoc_sinh WHERE ma_hs = 110;",
              "REMOVE ROW FROM hoc_sinh WHERE ma_hs = 110;",
              "DROP FROM hoc_sinh WHERE ma_hs = 110;"
            ],
            "ans": 0,
            "exp": "DELETE luôn xóa cả hàng nên không có dấu `*` hay tên cột sau từ khóa DELETE."
          },
          {
            "q": "Chuyện gì xảy ra nếu bạn chạy `DELETE FROM hoc_sinh;` (không có WHERE và không vướng khóa ngoại)?",
            "opts": [
              "Xóa sạch toàn bộ các dòng dữ liệu trong bảng `hoc_sinh`, nhưng bản thân bảng `hoc_sinh` (cấu trúc cột) vẫn còn tồn tại",
              "Xóa luôn cả bảng khỏi CSDL giống DROP TABLE",
              "Không xóa dòng nào",
              "Chỉ xóa dòng cuối cùng"
            ],
            "ans": 0,
            "exp": "DELETE không có WHERE làm trống toàn bộ dữ liệu trong bảng."
          },
          {
            "q": "Kỹ thuật \"Xóa mềm\" (Soft Delete) thường được doanh nghiệp áp dụng bằng cách nào?",
            "opts": [
              "Dùng UPDATE đánh dấu cột trạng thái (như `is_deleted = 1` hoặc `trang_thai = 'Đã hủy'`) thay vì xóa cứng bằng DELETE",
              "Dùng DROP TABLE",
              "Tắt khóa ngoại rồi DELETE",
              "Xóa tệp cơ sở dữ liệu"
            ],
            "ans": 0,
            "exp": "Soft Delete giữ lại lịch sử giao dịch phục vụ kế toán, kiểm toán và dễ dàng khôi phục khi xóa nhầm."
          },
          {
            "q": "Muốn xóa duy nhất địa chỉ email của học sinh mã 101 mà vẫn giữ lại học sinh đó, ta dùng lệnh nào?",
            "opts": [
              "UPDATE hoc_sinh SET email = NULL WHERE ma_hs = 101;",
              "DELETE email FROM hoc_sinh WHERE ma_hs = 101;",
              "DROP COLUMN email;",
              "DELETE FROM hoc_sinh WHERE ma_hs = 101;"
            ],
            "ans": 0,
            "exp": "Xóa giá trị 1 cột dùng UPDATE SET NULL, còn DELETE xóa nguyên cả bản ghi."
          },
          {
            "q": "Tại sao chạy `DELETE FROM hoc_sinh WHERE ma_hs = 101;` trên CSDL mẫu lại báo lỗi FOREIGN KEY constraint failed?",
            "opts": [
              "Vì bản ghi mã 101 đang được tham chiếu trong bảng con `clb_tham_gia`",
              "Vì mã 101 là số lẻ",
              "Vì bảng `hoc_sinh` bị khóa chỉ đọc",
              "Vì SQL không cho xóa học sinh giỏi"
            ],
            "ans": 0,
            "exp": "Muốn xóa mã 101 cần xóa bản ghi liên quan ở `clb_tham_gia` trước."
          },
          {
            "q": "Trong PostgreSQL và SQLite 3.35+, mệnh đề `RETURNING *` gắn cuối lệnh DELETE có tác dụng gì?",
            "opts": [
              "Trả về ngay danh sách các bản ghi vừa bị xóa để kiểm tra hoặc ghi nhật ký",
              "Hoàn tác lệnh xóa",
              "Xóa thêm một lần nữa",
              "Đổi tên bảng"
            ],
            "ans": 0,
            "exp": "RETURNING rất hữu ích khi viết ứng dụng cần biết chính xác dòng nào vừa bị xóa."
          },
          {
            "q": "Nếu lệnh `DELETE FROM phieu_muon WHERE ngay_tra IS NOT NULL;` chạy trên bảng `phieu_muon`, nó sẽ xóa những phiếu nào?",
            "opts": [
              "Tất cả các phiếu mượn đã được trả sách (có ngày trả khác NULL)",
              "Các phiếu chưa trả sách",
              "Tất cả mọi phiếu",
              "Không xóa phiếu nào"
            ],
            "ans": 0,
            "exp": "IS NOT NULL lọc các bản ghi đã có ngày trả."
          },
          {
            "q": "Để kiểm tra an toàn trước khi chạy `DELETE FROM san_pham WHERE ton_kho = 0;`, ta nên chạy lệnh gì trước?",
            "opts": [
              "SELECT * FROM san_pham WHERE ton_kho = 0;",
              "DROP TABLE san_pham;",
              "COMMIT;",
              "CREATE INDEX;"
            ],
            "ans": 0,
            "exp": "Xem trước đúng danh sách hàng sắp xóa giúp tránh thảm họa mất dữ liệu."
          },
          {
            "q": "Sự khác nhau về khả năng hoàn tác (ROLLBACK) trong SQLite giữa `DELETE` và `DROP` khi đặt trong Transaction là gì?",
            "opts": [
              "Trong SQLite (và PostgreSQL), cả DELETE lẫn DDL trong Transaction đều hoàn tác được bằng ROLLBACK; nhưng trên MySQL lệnh DROP/TRUNCATE tự động COMMIT nên KHÔNG thể ROLLBACK!",
              "Không bao giờ ROLLBACK được DELETE",
              "DELETE tự động tắt máy chủ",
              "MySQL hoàn tác được DROP DATABASE"
            ],
            "ans": 0,
            "exp": "Biết sự khác nhau về Implicit Commit của MySQL rất quan trọng khi vận hành thật."
          },
          {
            "q": "Nhóm lệnh DELETE thuộc nhánh nào trong SQL?",
            "opts": [
              "DML (Data Manipulation Language)",
              "DDL",
              "DCL",
              "TCL"
            ],
            "ans": 0,
            "exp": "DELETE nằm trong nhóm thao tác dữ liệu DML."
          }
        ],
        "summary": "DELETE FROM xóa từng hàng thỏa WHERE; không viết dấu *, luôn kiểm tra bằng SELECT trước, tôn trọng khóa ngoại bảng con và ưu tiên Soft Delete trong hệ thống thực tế."
      },
      {
        "id": 16,
        "title": "Bài 16. SELECT – Truy vấn dữ liệu cơ bản",
        "simId": "sim-select",
        "dbId": "sales",
        "objectives": [
          "Thành thạo cú pháp `SELECT`, chọn toàn bộ cột (`*`), chọn các cột cụ thể, đặt bí danh cột bằng `AS` (Alias) và tính toán biểu thức ngay trong SELECT.",
          "Hiểu vì sao trong mã nguồn sản phẩm thực tế nên liệt kê rõ tên cột cần dùng thay vì lạm dụng `SELECT *`.",
          "Biết cách dùng chuỗi nối (`||` trong SQLite/PostgreSQL, `CONCAT` trong MySQL) và giá trị hằng trong kết quả."
        ],
        "coreTheory": [
          "`SELECT` là câu lệnh được sử dụng nhiều nhất trong SQL (chiếm hơn 80% công việc phân tích dữ liệu và lập trình backend). Cấu trúc tối giản nhất gồm 2 mệnh đề: `SELECT <danh_sach_cot_hoac_bieu_thuc> FROM <ten_bang>;`.",
          "Khi mới khám phá một bảng nhỏ, bạn có thể dùng `SELECT *` để xem tất cả các cột. Tuy nhiên trong ứng dụng thật và báo cáo chuyên nghiệp, hãy LUÔN liệt kê rõ đúng các cột cần lấy (ví dụ `SELECT ma_sp, ten_sp, don_gia FROM san_pham;`) để giảm băng thông mạng, tăng tốc truy vấn (tận dụng Covering Index) và tránh lộ các cột nhạy cảm (như mật khẩu hash!).",
          "Mệnh đề SELECT còn cho phép tính toán trực tiếp các cột dẫn xuất (Derived Columns) như `don_gia * ton_kho AS gia_tri_ton` và đặt bí danh cột rõ ràng bằng từ khóa `AS`."
        ],
        "syntax": "-- Chọn cột cụ thể, tính toán biểu thức và đặt bí danh AS\nSELECT\n  ma_sp,\n  ten_sp,\n  don_gia,\n  ton_kho,\n  don_gia * ton_kho AS gia_tri_ton\nFROM san_pham;",
        "dialectNotes": [
          "Chuẩn SQL (SQLite, MySQL, PostgreSQL): SELECT, FROM, AS và biểu thức số học +, -, *, / giống nhau hoàn toàn.",
          "Bí danh chứa khoảng trắng (nếu buộc phải dùng): SQL chuẩn/SQLite/PostgreSQL dùng dấu nháy kép `\"Giá trị tồn\"`, MySQL dùng backtick `` `Giá trị tồn` ``; tốt nhất nên dùng snake_case không khoảng trắng như `gia_tri_ton`."
        ],
        "parts": [
          {
            "token": "SELECT ma_sp, ten_sp",
            "desc": "Liệt kê đích danh các cột muốn hiển thị trong bảng kết quả."
          },
          {
            "token": "don_gia * ton_kho",
            "desc": "Biểu thức tính toán trực tiếp trên từng dòng bản ghi."
          },
          {
            "token": "AS gia_tri_ton",
            "desc": "Đặt tên dễ hiểu cho cột kết quả vừa tính."
          },
          {
            "token": "FROM san_pham",
            "desc": "Chỉ định bảng nguồn chứa dữ liệu."
          }
        ],
        "example": {
          "desc": "Tính tổng giá trị tồn kho của từng mặt hàng trong CSDL Quản lý bán hàng:",
          "sql": "SELECT ma_sp, ten_sp, don_gia * ton_kho AS gia_tri_ton FROM san_pham LIMIT 4;"
        },
        "expectedOutput": {
          "cols": [
            "ma_sp",
            "ten_sp",
            "gia_tri_ton"
          ],
          "rows": [
            [
              1,
              "Bàn phím cơ K1",
              30000000
            ],
            [
              2,
              "Chuột không dây M2",
              18000000
            ],
            [
              3,
              "Màn hình 27 inch 4K",
              78000000
            ],
            [
              4,
              "Tai nghe chống ồn H3",
              37800000
            ]
          ]
        },
        "steps": [
          "Tích chọn và bỏ chọn các cột trên mô phỏng SELECT trực quan bên dưới để quan sát câu lệnh SQL và bảng kết quả thay đổi tức thì.",
          "Mở SQL Lab (CSDL Quản lý bán hàng) và chạy câu lệnh tính `gia_tri_ton` ở trên.",
          "Thử tính thêm cột giá sau khi giảm 10% (`don_gia * 0.9 AS gia_khuyen_mai`)."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Truy vấn cột và đặt bí danh",
          "task": "Trên CSDL Quản lý bán hàng, hiển thị `ten_sp AS san_pham` và `don_gia AS gia_niem_yet` từ bảng `san_pham`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Tính thành tiền và thuế VAT 10%",
          "task": "Trên bảng `chi_tiet_don`, hiển thị `ma_dh`, `ma_sp`, `so_luong * gia_ban AS tam_tinh` và `ROUND(so_luong * gia_ban * 1.1, 0) AS tong_gom_vat`."
        },
        "commonErrors": [
          {
            "err": "Gõ thiếu dấu phẩy giữa hai tên cột (ví dụ `SELECT ho_ten diem_tb FROM hoc_sinh;`) khiến SQL hiểu `diem_tb` là bí danh của cột `ho_ten` và chỉ trả về 1 cột!",
            "fix": "Luôn kiểm tra kỹ dấu phẩy `,` ngăn cách giữa các cột trong danh sách SELECT."
          },
          {
            "err": "Quên rằng biểu thức có dính giá trị `NULL` (như `10 + NULL`) sẽ luôn trả về `NULL`!",
            "fix": "Bọc cột có thể rỗng bằng hàm `COALESCE(cot, 0)` trước khi cộng trừ nhân chia."
          }
        ],
        "quiz": [
          {
            "q": "Từ khóa `AS` trong câu lệnh `SELECT don_gia * 0.9 AS gia_giam FROM san_pham;` có chức năng gì?",
            "opts": [
              "Đặt bí danh (tên cột hiển thị) dễ hiểu cho cột kết quả",
              "Sắp xếp kết quả tăng dần",
              "Lọc giá trị lớn hơn 0.9",
              "Lưu cột mới vĩnh viễn vào bảng gốc"
            ],
            "ans": 0,
            "exp": "AS chỉ đặt tên hiển thị cho kết quả truy vấn mà không sửa đổi bảng gốc."
          },
          {
            "q": "Điều gì xảy ra nếu bạn vô tình viết thiếu dấu phẩy: `SELECT ma_hs ho_ten FROM hoc_sinh;`?",
            "opts": [
              "SQL hiểu `ho_ten` là bí danh của cột `ma_hs` và chỉ trả về 1 cột duy nhất chứa mã học sinh mang tiêu đề ho_ten!",
              "Trả về đủ cả 2 cột bình thường",
              "Xóa cột ho_ten",
              "Đảo ngược thứ tự hai cột"
            ],
            "ans": 0,
            "exp": "Vì từ khóa AS là tùy chọn trong SQL nên thiếu dấu phẩy sẽ biến tên cột sau thành bí danh của cột trước!"
          },
          {
            "q": "Tại sao trong lập trình hệ thống thật người ta khuyên hạn chế lạm dụng `SELECT *`?",
            "opts": [
              "Tốn băng thông đọc các cột không cần thiết, dễ lộ cột nhạy cảm và làm giảm hiệu năng truy vấn",
              "Vì SELECT * bị cấm trong SQLite",
              "Vì SELECT * không chạy được với WHERE",
              "Vì SELECT * làm thay đổi dữ liệu gốc"
            ],
            "ans": 0,
            "exp": "Chỉ lấy đúng cột cần dùng là quy tắc tối ưu hiệu năng và bảo mật cơ bản."
          },
          {
            "q": "Kết quả của phép tính `SELECT 100 + NULL;` trong SQL là gì?",
            "opts": [
              "NULL",
              "100",
              "0",
              "Lỗi chia cho 0"
            ],
            "ans": 0,
            "exp": "Mọi phép toán số học với NULL đều cho kết quả NULL (không xác định)."
          },
          {
            "q": "Hàm chuẩn SQL nào giúp thay thế giá trị NULL bằng số 0 khi tính toán (ví dụ `COALESCE(diem_thi, 0)`)?",
            "opts": [
              "COALESCE(cot, 0)",
              "NO_NULL(cot)",
              "ZERO(cot)",
              "FIX_NULL(cot)"
            ],
            "ans": 0,
            "exp": "COALESCE() chạy chuẩn trên cả SQLite, MySQL và PostgreSQL."
          },
          {
            "q": "Câu lệnh `SELECT 25 * 4 AS ket_qua;` (không có mệnh đề FROM) có chạy được trong SQLite, MySQL và PostgreSQL không?",
            "opts": [
              "Có, trả về 1 hàng duy nhất có giá trị 100",
              "Không, bắt buộc phải có FROM",
              "Trả về 0 hàng",
              "Xóa bộ nhớ"
            ],
            "ans": 0,
            "exp": "SQLite, MySQL và PostgreSQL đều cho phép SELECT biểu thức trực tiếp không cần FROM."
          },
          {
            "q": "Khi dùng `SELECT ho_ten || ' - ' || ma_lop AS thong_tin FROM hoc_sinh;` trong SQLite, kết quả đối với học sinh có `ma_lop = '10A1'` là gì?",
            "opts": [
              "'Trần Văn An - 10A1'",
              "Số 101",
              "NULL",
              "Lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Toán tử || nối các chuỗi lại với nhau."
          },
          {
            "q": "Thứ tự logic thực tế khi DBMS thực thi `SELECT c1 FROM bang WHERE c2 > 5;` là bước nào chạy trước?",
            "opts": [
              "Mệnh đề FROM chọn bảng → WHERE lọc dòng → SELECT chọn cột/tính biểu thức",
              "SELECT chạy trước FROM",
              "WHERE chạy trước FROM",
              "Chạy ngẫu nhiên"
            ],
            "ans": 0,
            "exp": "Hiểu thứ tự thực thi (FROM → WHERE → SELECT) giúp giải thích vì sao WHERE không dùng được bí danh AS vừa đặt ở SELECT!"
          },
          {
            "q": "Có thể sử dụng lại ngay bí danh cột vừa đặt ở SELECT trong cùng câu lệnh tại mệnh đề WHERE trên SQL chuẩn/PostgreSQL không?",
            "opts": [
              "Không (vì WHERE thực thi trước SELECT); phải lặp lại biểu thức gốc hoặc dùng Subquery/CTE",
              "Luôn dùng được ở mọi hệ quản trị",
              "Chỉ dùng được nếu viết chữ in hoa",
              "Chỉ dùng được cho cột TEXT"
            ],
            "ans": 0,
            "exp": "Đây là kiến thức rất quan trọng thường gặp khi viết truy vấn phân tích."
          },
          {
            "q": "Lệnh SELECT có làm thay đổi dữ liệu gốc đang lưu trong bảng trên đĩa không?",
            "opts": [
              "Không, SELECT là thao tác chỉ đọc (Read-only)",
              "Có, SELECT xóa bớt các cột không được chọn",
              "Có, SELECT ghi đè tên cột theo bí danh AS",
              "Chỉ làm thay đổi nếu có dấu *"
            ],
            "ans": 0,
            "exp": "SELECT hoàn toàn an toàn, chỉ đọc và trả về tập kết quả tạm thời."
          }
        ],
        "summary": "SELECT ... FROM là nền tảng truy xuất dữ liệu; hãy liệt kê đích danh cột cần thiết, tận dụng biểu thức tính toán và từ khóa AS để tạo bảng kết quả sạch, rõ nghĩa."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 4 – Thao tác dữ liệu (CRUD)",
      "questions": [
        {
          "q": "Cách viết giá trị rỗng thực sự trong câu lệnh INSERT là gì?",
          "opts": [
            "NULL (không đặt trong dấu nháy đơn)",
            "'NULL'",
            "\"\"",
            "0"
          ],
          "ans": 0,
          "exp": "NULL không có dấu nháy biểu diễn sự vắng mặt dữ liệu."
        },
        {
          "q": "Lỗi nghiêm trọng nhất cần tránh khi viết câu lệnh UPDATE hoặc DELETE là gì?",
          "opts": [
            "Quên mệnh đề WHERE khiến toàn bộ bản ghi trong bảng bị sửa hoặc xóa hàng loạt",
            "Viết chữ SQL in hoa",
            "Đặt dấu chấm phẩy ở cuối",
            "Dùng bí danh AS"
          ],
          "ans": 0,
          "exp": "Luôn kiểm tra kỹ điều kiện WHERE bằng SELECT trước khi UPDATE/DELETE."
        },
        {
          "q": "Khi cập nhật 2 cột cùng lúc trong `UPDATE`, ta phân cách 2 phép gán sau SET bằng gì?",
          "opts": [
            "Dấu phẩy `,`",
            "Từ khóa AND",
            "Từ khóa OR",
            "Dấu gạch đứng ||"
          ],
          "ans": 0,
          "exp": "SET cot1 = gt1, cot2 = gt2 WHERE ..."
        },
        {
          "q": "Cú pháp đúng để xóa 1 bản ghi trong bảng `mon_an` là gì?",
          "opts": [
            "DELETE FROM mon_an WHERE ma_mon = 6;",
            "DELETE * FROM mon_an WHERE ma_mon = 6;",
            "DROP ROW FROM mon_an WHERE ma_mon = 6;",
            "UPDATE mon_an DELETE WHERE ma_mon = 6;"
          ],
          "ans": 0,
          "exp": "Không có dấu `*` trong DELETE FROM."
        },
        {
          "q": "Kết quả của phép tính `50 + NULL` trong SQL là gì?",
          "opts": [
            "NULL",
            "50",
            "0",
            "51"
          ],
          "ans": 0,
          "exp": "Bất kỳ phép tính số học nào chứa NULL đều cho kết quả NULL (dùng COALESCE để xử lý)."
        }
      ]
    }
  },
  {
    "id": 5,
    "title": "Chương 5. Truy vấn dữ liệu",
    "desc": "Làm chủ kỹ năng lọc dữ liệu sắc bén với WHERE, toán tử logic AND/OR/NOT, BETWEEN, IN, LIKE, IS NULL và sắp xếp/lọc trùng/phân trang với ORDER BY, DISTINCT, LIMIT.",
    "lessons": [
      {
        "id": 17,
        "title": "Bài 17. WHERE – Lọc dữ liệu theo điều kiện",
        "simId": "sim-where",
        "dbId": "school",
        "objectives": [
          "Sử dụng chính xác mệnh đề `WHERE` với 6 toán tử so sánh: `=`, `<>` (hoặc `!=`), `>`, `<`, `>=`, `<=`.",
          "Hiểu thứ tự xử lý `FROM → WHERE → SELECT` và cách so sánh số, chuỗi ký tự (nháy đơn), ngày tháng chuẩn ISO.",
          "Nắm quy tắc tránh so sánh trực tiếp với `NULL` bằng `=` hoặc `<>`."
        ],
        "coreTheory": [
          "Mệnh đề `WHERE` đóng vai trò \"bộ lọc thông minh\" đứng ngay sau `FROM`, giữ lại duy nhất những bản ghi mà biểu thức điều kiện đánh giá là ĐÚNG (`TRUE`) và loại bỏ các bản ghi `FALSE` hoặc `UNKNOWN` (do dính `NULL`).",
          "Sáu toán tử so sánh chuẩn: bằng (`=`), khác (`<>` là chuẩn ANSI, `!=` cũng được hầu hết RDBMS hỗ trợ), lớn hơn (`>`), nhỏ hơn (`<`), lớn hơn hoặc bằng (`>=`), nhỏ hơn hoặc bằng (`<=`).",
          "Lưu ý về phân biệt chữ hoa – chữ thường khi so sánh chuỗi (`=`): SQLite và PostgreSQL mặc định PHÂN BIỆT hoa–thường (`'Nam' <> 'nam'`), còn MySQL với collation mặc định `utf8mb4_0900_ai_ci` (ci = case-insensitive) lại KHÔNG phân biệt hoa–thường. Do đó khi cần so sánh không phân biệt hoa–thường trên mọi hệ quản trị, hãy chuẩn hóa bằng `LOWER(cot) = 'nam'`!"
        ],
        "syntax": "SELECT ma_hs, ho_ten, diem_tb\nFROM hoc_sinh\nWHERE diem_tb >= 8.5;",
        "dialectNotes": [
          "SQLite & PostgreSQL: So sánh `=` phân biệt hoa–thường; dùng `LOWER(c) = 'abc'` nếu muốn so sánh không phân biệt hoa–thường.",
          "MySQL: Collation mặc định `..._ci` không phân biệt hoa–thường khi dùng `=`."
        ],
        "parts": [
          {
            "token": "WHERE",
            "desc": "Mệnh đề bắt đầu điều kiện lọc hàng."
          },
          {
            "token": "diem_tb >= 8.5",
            "desc": "Biểu thức so sánh trả về TRUE cho học sinh đạt từ 8.5 trở lên."
          }
        ],
        "example": {
          "desc": "Lọc các học sinh có điểm trung bình từ 9.0 trở lên:",
          "sql": "SELECT ma_hs, ho_ten, diem_tb FROM hoc_sinh WHERE diem_tb >= 9.0;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "diem_tb"
          ],
          "rows": [
            [
              102,
              "Lê Thị Bình",
              9.2
            ],
            [
              105,
              "Hoàng Thu Hà",
              9.5
            ],
            [
              109,
              "Ngô Ngọc Nhi",
              9.1
            ]
          ]
        },
        "steps": [
          "Thực hành trên mô phỏng WHERE bên dưới: đổi cột lọc, đổi toán tử `>=`, `<`, `=` và quan sát ngay các dòng được tô sáng xanh.",
          "Mở SQL Lab chạy các truy vấn lọc trên bảng `hoc_sinh` và `san_pham`.",
          "Thử lọc ngày sinh `WHERE ngay_sinh < '2008-01-01'` để tìm học sinh khối 12."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Lọc sản phẩm giá trên 1 triệu",
          "task": "Trên CSDL Quản lý bán hàng, hiển thị `ten_sp, don_gia` của các sản phẩm có `don_gia > 1000000`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Lọc ngày sinh trước năm 2008",
          "task": "Trên CSDL Quản lý học sinh, liệt kê `ho_ten, ngay_sinh, ma_lop` của học sinh sinh trước ngày 01/01/2008."
        },
        "commonErrors": [
          {
            "err": "Viết `WHERE ma_lop == '10A1'` (hai dấu bằng theo thói quen Python/JS).",
            "fix": "Trong SQL chuẩn chỉ dùng MỘT dấu bằng `=` (SQLite cho phép `==` nhưng MySQL và PostgreSQL sẽ báo lỗi!)."
          },
          {
            "err": "So sánh chuỗi mà quên dấu nháy đơn: `WHERE ma_lop = 10A1`.",
            "fix": "Giá trị chuỗi và ngày tháng luôn phải bọc trong dấu nháy đơn `'10A1'`."
          }
        ],
        "quiz": [
          {
            "q": "Toán tử \"khác nhau\" theo chuẩn ANSI SQL chạy được trên cả SQLite, MySQL và PostgreSQL là ký hiệu nào?",
            "opts": [
              "<> (và hầu hết cũng hỗ trợ !=)",
              "=/=",
              "~=",
              "NOT="
            ],
            "ans": 0,
            "exp": "<> là ký hiệu chuẩn ANSI SQL cho phép so sánh khác nhau."
          },
          {
            "q": "Trong câu lệnh SQL chuẩn, toán tử so sánh BẰNG là ký hiệu nào?",
            "opts": [
              "Một dấu bằng `=`",
              "Hai dấu bằng `==`",
              "Ba dấu bằng `===`",
              "Từ khóa EQ"
            ],
            "ans": 0,
            "exp": "SQL chỉ dùng một dấu `=` cho so sánh bằng trong WHERE."
          },
          {
            "q": "Khi lọc dữ liệu `WHERE ma_lop <> '10A1'` trên bảng `hoc_sinh`, học sinh có `ma_lop` đang là `NULL` có xuất hiện trong kết quả không?",
            "opts": [
              "KHÔNG, vì `NULL <> '10A1'` trả về UNKNOWN chứ không phải TRUE",
              "Có, vì NULL khác 10A1",
              "Chỉ xuất hiện trong MySQL",
              "Gây lỗi treo máy"
            ],
            "ans": 0,
            "exp": "Đây là bẫy kinh điển của logic 3 giá trị (TRUE / FALSE / UNKNOWN) trong SQL!"
          },
          {
            "q": "Nếu muốn tìm học sinh có tên khớp không phân biệt chữ hoa chữ thường trên mọi RDBMS (SQLite, MySQL, PostgreSQL), cách viết an toàn nhất là gì?",
            "opts": [
              "WHERE LOWER(ho_ten) = LOWER('Lê Thị Bình')",
              "WHERE ho_ten === 'lê thị bình'",
              "WHERE CASE_OFF(ho_ten)",
              "WHERE ho_ten = 'lê thị bình'"
            ],
            "ans": 0,
            "exp": "Dùng hàm LOWER() chuẩn hóa cả hai vế giúp chạy đồng nhất trên mọi hệ quản trị."
          },
          {
            "q": "Vị trí đúng của mệnh đề WHERE trong câu lệnh truy vấn cơ bản là ở đâu?",
            "opts": [
              "Ngay sau mệnh đề FROM và trước ORDER BY",
              "Trước từ khóa SELECT",
              "Sau LIMIT",
              "Nằm trong cặp ngoặc của SELECT"
            ],
            "ans": 0,
            "exp": "Thứ tự viết chuẩn: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT."
          },
          {
            "q": "Câu lệnh nào lọc chính xác các đơn hàng đặt từ ngày 01/02/2026 trở về sau?",
            "opts": [
              "SELECT * FROM don_hang WHERE ngay_dat >= '2026-02-01';",
              "SELECT * FROM don_hang WHERE ngay_dat >= 2026-02-01;",
              "SELECT * FROM don_hang WHERE ngay_dat => '2026-02-01';",
              "SELECT * FROM don_hang IF ngay_dat >= '2026-02-01';"
            ],
            "ans": 0,
            "exp": "Ngày tháng dạng chuỗi ISO phải đặt trong nháy đơn và toán tử lớn hơn hoặc bằng viết là `>=`."
          },
          {
            "q": "Trong biểu thức `WHERE don_gia * ton_kho > 50000000`, ta có thể dùng phép tính toán học ngay trong WHERE không?",
            "opts": [
              "Có, WHERE hỗ trợ đầy đủ biểu thức số học, hàm chuỗi và hàm ngày tháng",
              "Không, WHERE chỉ so sánh được tên cột đơn",
              "Chỉ dùng được phép cộng",
              "Chỉ chạy trên MySQL"
            ],
            "ans": 0,
            "exp": "WHERE chấp nhận mọi biểu thức hợp lệ đánh giá ra giá trị logic."
          },
          {
            "q": "Để kiểm tra bảng có bao nhiêu dòng thỏa điều kiện `diem_tb < 7.0`, cách viết nào đúng?",
            "opts": [
              "SELECT COUNT(*) FROM hoc_sinh WHERE diem_tb < 7.0;",
              "SELECT * FROM hoc_sinh COUNT WHERE diem_tb < 7.0;",
              "COUNT FROM hoc_sinh WHERE diem_tb < 7.0;",
              "WHERE diem_tb < 7.0 SELECT COUNT(*);"
            ],
            "ans": 0,
            "exp": "WHERE lọc trước các dòng < 7.0, sau đó COUNT(*) đếm số dòng còn lại."
          },
          {
            "q": "Lỗi \"no such column: Nam\" khi chạy `SELECT * FROM hoc_sinh WHERE gioi_tinh = Nam;` do đâu?",
            "opts": [
              "Quên đặt giá trị chuỗi `Nam` trong dấu nháy đơn `'Nam'` nên SQL tưởng `Nam` là tên một cột",
              "Không có học sinh nam nào",
              "Sai tên bảng",
              "Thiếu dấu chấm phẩy"
            ],
            "ans": 0,
            "exp": "Không có nháy đơn, trình phân tích SQL luôn hiểu đó là tên cột/định danh."
          },
          {
            "q": "Mệnh đề WHERE có thể xuất hiện trong những câu lệnh SQL nào sau đây?",
            "opts": [
              "SELECT, UPDATE và DELETE",
              "Chỉ duy nhất SELECT",
              "Chỉ duy nhất CREATE TABLE",
              "Chỉ duy nhất INSERT"
            ],
            "ans": 0,
            "exp": "SELECT, UPDATE và DELETE đều dùng WHERE để chọn tập bản ghi đích."
          }
        ],
        "summary": "WHERE lọc chính xác bản ghi theo 6 toán tử so sánh chuẩn (=, <>, >, <, >=, <=); luôn dùng một dấu =, nháy đơn cho chuỗi/ngày và nhớ khác biệt hoa–thường giữa các RDBMS."
      },
      {
        "id": 18,
        "title": "Bài 18. AND, OR và NOT",
        "simId": "sim-logic",
        "dbId": "school",
        "objectives": [
          "Kết hợp nhiều điều kiện lọc bằng 3 toán tử logic: `AND` (đồng thời đúng), `OR` (chỉ cần 1 điều kiện đúng) và `NOT` (phủ định).",
          "Nắm vững thứ tự ưu tiên toán tử (`NOT` > `AND` > `OR`) và thói quen LUÔN dùng dấu ngoặc tròn `(...)` khi kết hợp `AND` với `OR` để không bị sai logic âm thầm!",
          "Hiểu bảng chân trị 3 giá trị (TRUE, FALSE, UNKNOWN/NULL) trong SQL."
        ],
        "coreTheory": [
          "Trong thực tế truy vấn hiếm khi chỉ lọc 1 điều kiện duy nhất: `AND` yêu cầu TẤT CẢ các điều kiện đều đúng (thu hẹp kết quả); `OR` chỉ cần ÍT NHẤT MỘT điều kiện đúng (mở rộng kết quả); `NOT` đảo ngược kết quả từ TRUE thành FALSE và ngược lại.",
          "BẪY KINH ĐIỂN VỀ THỨ TỰ ƯU TIÊN (`AND` ưu tiên cao hơn `OR`!): Giả sử bạn muốn tìm học sinh lớp `10A1` hoặc `11A1` mà có điểm `>= 9.0`. Nếu viết thiếu ngoặc: `WHERE ma_lop = '10A1' OR ma_lop = '11A1' AND diem_tb >= 9.0`, SQL sẽ hiểu là `ma_lop = '10A1' OR (ma_lop = '11A1' AND diem_tb >= 9.0)` — kết quả bị lọt TOÀN BỘ học sinh lớp 10A1 kể cả học sinh điểm 6.0! Cách viết ĐÚNG BẮT BUỘC đặt ngoặc tròn: `WHERE (ma_lop = '10A1' OR ma_lop = '11A1') AND diem_tb >= 9.0;`!",
          "Nhắc lại quy tắc ngoặc tròn vàng: bất cứ khi nào một câu `WHERE` có cả `AND` lẫn `OR`, HÃY LUÔN DÙNG DẤU NGOẶC TRÒN `(...)` để diễn đạt rõ ràng tuyệt đối ý đồ của bạn."
        ],
        "syntax": "-- Luôn dùng dấu ngoặc tròn khi kết hợp OR và AND\nSELECT ho_ten, ma_lop, diem_tb\nFROM hoc_sinh\nWHERE (ma_lop = '10A1' OR ma_lop = '11A1')\n  AND diem_tb >= 9.0;",
        "dialectNotes": [
          "SQLite, MySQL, PostgreSQL: Thứ tự ưu tiên `NOT` → `AND` → `OR` tuân theo chuẩn ANSI SQL giống hệt nhau."
        ],
        "parts": [
          {
            "token": "(ma_lop = '10A1' OR ma_lop = '11A1')",
            "desc": "Nhóm điều kiện OR trong ngoặc để đánh giá trước."
          },
          {
            "token": "AND diem_tb >= 9.0",
            "desc": "Điều kiện bắt buộc đồng thời phải thỏa mãn."
          }
        ],
        "example": {
          "desc": "Tìm học sinh lớp 10A1 hoặc 11A1 có điểm trung bình >= 9.0:",
          "sql": "SELECT ho_ten, ma_lop, diem_tb FROM hoc_sinh WHERE (ma_lop = '10A1' OR ma_lop = '11A1') AND diem_tb >= 9.0;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "ma_lop",
            "diem_tb"
          ],
          "rows": [
            [
              "Lê Thị Bình",
              "10A1",
              9.2
            ],
            [
              "Hoàng Thu Hà",
              "11A1",
              9.5
            ]
          ]
        },
        "steps": [
          "Thử bật/tắt 2 điều kiện và chuyển đổi cổng AND / OR / NOT trên mô phỏng Logic bên dưới để xem bảng chân trị tô sáng từng bản ghi.",
          "Mở SQL Lab chạy thử câu lệnh THIẾU NGOẶC vs CÓ NGOẶC ở ví dụ trên để thấy trực tiếp sự sai lệch kết quả khi thiếu ngoặc!",
          "Thử kết hợp `NOT` để lọc tất cả sản phẩm không thuộc nhóm Phụ kiện."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Lọc học sinh nam điểm >= 8.0",
          "task": "Trên CSDL Quản lý học sinh, hiển thị `ho_ten, gioi_tinh, diem_tb` của học sinh Nam có `diem_tb >= 8.0`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Kết hợp OR có ngoặc và AND",
          "task": "Trên CSDL Quản lý bán hàng, tìm sản phẩm thuộc nhóm `Phụ kiện` hoặc `Âm thanh` có `don_gia >= 900000` và `ton_kho >= 15`."
        },
        "commonErrors": [
          {
            "err": "Quên đặt ngoặc tròn khi ghép `OR` với `AND` làm lọc dư hàng loạt bản ghi sai.",
            "fix": "Luôn bọc nhóm điều kiện `OR` trong cặp ngoặc tròn `(...)` (hoặc thay `OR` cùng 1 cột bằng toán tử `IN`)."
          },
          {
            "err": "Viết `WHERE ma_lop = '10A1' AND ma_lop = '11A1'` để tìm học sinh của cả 2 lớp — kết quả luôn là 0 dòng!",
            "fix": "Một học sinh không thể đồng thời thuộc 2 lớp cùng lúc; phải dùng `OR` (hoặc `IN ('10A1', '11A1')`)."
          }
        ],
        "quiz": [
          {
            "q": "Thứ tự ưu tiên thực thi mặc định từ cao xuống thấp của 3 toán tử logic trong SQL là gì?",
            "opts": [
              "NOT → AND → OR",
              "OR → AND → NOT",
              "AND → OR → NOT",
              "Từ trái sang phải không phân biệt ưu tiên"
            ],
            "ans": 0,
            "exp": "NOT ưu tiên cao nhất, tiếp đến AND, thấp nhất là OR."
          },
          {
            "q": "Để tìm sản phẩm thuộc nhóm 'Phụ kiện' HOẶC 'Âm thanh' và có giá dưới 1 triệu, câu lệnh nào viết ĐÚNG?",
            "opts": [
              "WHERE (nhom_sp = 'Phụ kiện' OR nhom_sp = 'Âm thanh') AND don_gia < 1000000",
              "WHERE nhom_sp = 'Phụ kiện' OR nhom_sp = 'Âm thanh' AND don_gia < 1000000",
              "WHERE nhom_sp = 'Phụ kiện' AND nhom_sp = 'Âm thanh' AND don_gia < 1000000",
              "WHERE nhom_sp = 'Phụ kiện', 'Âm thanh'"
            ],
            "ans": 0,
            "exp": "Dấu ngoặc tròn ép OR chạy trước AND, tránh lọt sản phẩm Phụ kiện giá > 1 triệu."
          },
          {
            "q": "Tại sao câu lệnh `SELECT * FROM hoc_sinh WHERE ma_lop = '10A1' AND ma_lop = '11A1';` luôn trả về 0 dòng?",
            "opts": [
              "Vì trên mỗi bản ghi, cột `ma_lop` chỉ có duy nhất một giá trị nên không thể vừa bằng 10A1 vừa bằng 11A1 cùng lúc",
              "Vì bảng không có lớp 10A1",
              "Vì sai cú pháp SQL",
              "Vì thiếu ORDER BY"
            ],
            "ans": 0,
            "exp": "Khi muốn lấy bản ghi thuộc 1 trong 2 giá trị, phải dùng OR hoặc IN."
          },
          {
            "q": "Kết quả của biểu thức logic `TRUE OR UNKNOWN` (khi một vế là NULL) trong SQL là gì?",
            "opts": [
              "TRUE",
              "FALSE",
              "UNKNOWN",
              "0"
            ],
            "ans": 0,
            "exp": "Chỉ cần 1 vế của OR là TRUE thì cả biểu thức chắc chắn TRUE."
          },
          {
            "q": "Kết quả của biểu thức logic `FALSE AND UNKNOWN` trong SQL là gì?",
            "opts": [
              "FALSE",
              "TRUE",
              "UNKNOWN",
              "1"
            ],
            "ans": 0,
            "exp": "Chỉ cần 1 vế của AND là FALSE thì cả biểu thức chắc chắn FALSE."
          },
          {
            "q": "Kết quả của biểu thức `TRUE AND UNKNOWN` trong SQL là gì?",
            "opts": [
              "UNKNOWN (bản ghi đó sẽ KHÔNG được WHERE chọn)",
              "TRUE",
              "FALSE",
              "1"
            ],
            "ans": 0,
            "exp": "Với AND, nếu một vế không xác định (NULL) thì kết quả là UNKNOWN và bị WHERE loại bỏ."
          },
          {
            "q": "Khi muốn lọc nhân viên phòng 1 KHÔNG làm chức vụ 'Giám đốc Kỹ thuật', câu nào viết đúng?",
            "opts": [
              "WHERE ma_pb = 1 AND NOT chuc_vu = 'Giám đốc Kỹ thuật'",
              "WHERE ma_pb = 1 NOT chuc_vu = 'Giám đốc Kỹ thuật'",
              "WHERE NOT ma_pb = 1 OR chuc_vu = 'Giám đốc Kỹ thuật'",
              "WHERE ma_pb = 1 EXCEPT chuc_vu"
            ],
            "ans": 0,
            "exp": "Cần nối điều kiện thứ hai bằng AND trước NOT (hoặc viết `chuc_vu <> 'Giám đốc Kỹ thuật'`)."
          },
          {
            "q": "Theo định luật De Morgan, điều kiện `NOT (diem_tb >= 8.0 AND gioi_tinh = 'Nữ')` tương đương với điều kiện nào (giả sử không có NULL)?",
            "opts": [
              "diem_tb < 8.0 OR gioi_tinh <> 'Nữ'",
              "diem_tb < 8.0 AND gioi_tinh <> 'Nữ'",
              "diem_tb >= 8.0 OR gioi_tinh = 'Nữ'",
              "diem_tb = 8.0"
            ],
            "ans": 0,
            "exp": "Phủ định của (A AND B) là (NOT A) OR (NOT B)."
          },
          {
            "q": "Nếu viết `WHERE ma_lop = '10A1' OR ma_lop = '11A1' OR ma_lop = '12A1'`, ta có thể rút gọn đẹp hơn bằng toán tử nào?",
            "opts": [
              "WHERE ma_lop IN ('10A1', '11A1', '12A1')",
              "WHERE ma_lop BETWEEN '10A1' AND '12A1'",
              "WHERE ma_lop LIKE '10A1'",
              "WHERE ma_lop IS '10A1'"
            ],
            "ans": 0,
            "exp": "Toán tử IN thay thế gọn sạch chuỗi nhiều phép OR trên cùng một cột."
          },
          {
            "q": "Phép toán nào luôn có xu hướng làm GIẢM (hoặc giữ nguyên) số dòng kết quả khi thêm vào mệnh đề WHERE?",
            "opts": [
              "Thêm điều kiện nối bằng AND",
              "Thêm điều kiện nối bằng OR",
              "Xóa mệnh đề WHERE",
              "Thêm SELECT *"
            ],
            "ans": 0,
            "exp": "AND thắt chặt điều kiện lọc, còn OR mở rộng phạm vi kết quả."
          }
        ],
        "summary": "AND, OR, NOT giúp xây dựng mọi điều kiện lọc phức hợp; luôn nhớ độ ưu tiên NOT > AND > OR và dùng ngoặc tròn tường minh khi kết hợp AND với OR."
      },
      {
        "id": 19,
        "title": "Bài 19. BETWEEN, IN, LIKE và IS NULL",
        "simId": "sim-where",
        "dbId": "school",
        "objectives": [
          "Thành thạo 4 toán tử lọc siêu tiện dụng: `BETWEEN ... AND ...` (lọc khoảng bao gồm cả 2 đầu mút), `IN (...)` (thuộc danh sách), `LIKE` (tìm mẫu ký tự với `%` và `_`) và `IS NULL / IS NOT NULL`.",
          "Phân biệt đúng ký tự đại diện `%` (0 hoặc nhiều ký tự bất kỳ) và `_` (đúng 1 ký tự duy nhất) trong `LIKE`.",
          "Hiểu rõ lý do tuyệt đối phải dùng `IS NULL` thay cho `= NULL` và cẩn trọng với `NOT IN` khi danh sách có chứa `NULL`!"
        ],
        "coreTheory": [
          "Bốn toán tử giúp câu lệnh WHERE ngắn gọn, biểu cảm và ít lỗi: (1) `BETWEEN a AND b`: lọc giá trị nằm trong đoạn `[a, b]` BAO GỒM CẢ HAI ĐẦU MÚT (`>= a AND <= b`), áp dụng được cho số, chuỗi và ngày ISO (`ngay_dat BETWEEN '2026-01-01' AND '2026-01-31'`).",
          "(2) `IN (v1, v2, ...)`: kiểm tra cột thuộc một tập giá trị cho trước (thay thế gọn cho nhiều `OR`); tương ứng có `NOT IN (...)`. (3) `LIKE`: so khớp mẫu chuỗi sử dụng hai ký tự đại diện: `%` khớp 0, 1 hoặc nhiều ký tự bất kỳ (ví dụ `'Nguyễn%'` bắt đầu bằng Nguyễn, `'%SQL%'` chứa chữ SQL) và `_` khớp ĐÚNG 1 ký tự bất kỳ (ví dụ `'10A_'` khớp 10A1, 10A2 nhưng không khớp 10A10).",
          "(4) `IS NULL` và `IS NOT NULL`: cách DUY NHẤT đúng chuẩn SQL để kiểm tra ô dữ liệu có bị bỏ trống NULL hay không. Lưu ý: `= NULL` và `<> NULL` luôn trả về UNKNOWN (0 bản ghi)!"
        ],
        "syntax": "-- Kết hợp BETWEEN, IN, LIKE và IS NULL\nSELECT ma_hs, ho_ten, diem_tb, ma_lop\nFROM hoc_sinh\nWHERE diem_tb BETWEEN 7.5 AND 9.5\n  AND ma_lop IN ('10A1', '11A1', '12A1')\n  AND email IS NOT NULL\n  AND ho_ten LIKE '%a%';",
        "dialectNotes": [
          "LIKE phân biệt hoa–thường: SQLite mặc định LIKE KHÔNG phân biệt hoa–thường với ký tự ASCII (nhưng có phân biệt với chữ Việt có dấu!); MySQL mặc định không phân biệt hoa–thường; PostgreSQL dùng LIKE có phân biệt hoa–thường và cung cấp thêm `ILIKE` không phân biệt hoa–thường!"
        ],
        "parts": [
          {
            "token": "BETWEEN 7.5 AND 9.5",
            "desc": "Tương đương diem_tb >= 7.5 AND diem_tb <= 9.5 (gồm cả 7.5 và 9.5)."
          },
          {
            "token": "IN ('10A1','11A1','12A1')",
            "desc": "Khớp một trong 3 mã lớp liệt kê."
          },
          {
            "token": "LIKE '%a%'",
            "desc": "Tìm chuỗi có chứa chữ a ở bất kỳ vị trí nào."
          },
          {
            "token": "IS NOT NULL",
            "desc": "Chỉ giữ bản ghi đã có dữ liệu (không rỗng)."
          }
        ],
        "example": {
          "desc": "Lọc các học sinh có email chưa cập nhật hoặc điểm từ 8.5 đến 9.2:",
          "sql": "SELECT ma_hs, ho_ten, diem_tb, email FROM hoc_sinh WHERE diem_tb BETWEEN 8.5 AND 9.2 AND email IS NOT NULL;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "diem_tb",
            "email"
          ],
          "rows": [
            [
              101,
              "Trần Văn An",
              8.6,
              "an101@demo.edu"
            ],
            [
              102,
              "Lê Thị Bình",
              9.2,
              "binh102@demo.edu"
            ],
            [
              107,
              "Vũ Bảo Lan",
              8.9,
              "lan107@demo.edu"
            ],
            [
              109,
              "Ngô Ngọc Nhi",
              9.1,
              "nhi109@demo.edu"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh), chạy thử lần lượt 4 truy vấn dùng BETWEEN, IN, LIKE và IS NULL.",
          "Thử so sánh `WHERE email = NULL` (trả về 0 dòng!) với `WHERE email IS NULL` (trả về đúng 3 học sinh chưa có email!).",
          "Thử dùng `LIKE '1_A1'` trên bảng `lop` để thấy sức mạnh của ký tự đại diện gạch dưới `_`."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Lọc sách theo mẫu tên và năm xuất bản",
          "task": "Trên CSDL Quản lý thư viện, tìm sách có `nam_xb BETWEEN 2020 AND 2024` và `tieu_de LIKE '%a%'`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Phát hiện phiếu mượn chưa trả bằng IS NULL",
          "task": "Trên CSDL Quản lý thư viện, liệt kê `ma_pm, ma_dg, ma_sach, ngay_muon` của các phiếu có `ngay_tra IS NULL` và `ma_dg IN (1, 2, 3)`."
        },
        "commonErrors": [
          {
            "err": "Viết `WHERE ngay_tra = NULL` để tìm sách chưa trả nên kết quả lúc nào cũng trống rỗng.",
            "fix": "Luôn dùng `WHERE ngay_tra IS NULL` (hoặc `IS NOT NULL` khi kiểm tra có dữ liệu)."
          },
          {
            "err": "Viết ngược khoảng `BETWEEN 9.0 AND 7.0` (số lớn trước, số nhỏ sau) khiến kết quả bằng 0 dòng.",
            "fix": "Trong `BETWEEN a AND b`, giá trị nhỏ hơn `a` bắt buộc đứng trước giá trị lớn hơn `b`."
          }
        ],
        "quiz": [
          {
            "q": "Điều kiện `WHERE diem_tb BETWEEN 8.0 AND 9.0` có bao gồm hai điểm đầu mút 8.0 và 9.0 không?",
            "opts": [
              "Có, tương đương `diem_tb >= 8.0 AND diem_tb <= 9.0`",
              "Không, chỉ lấy từ 8.1 đến 8.9",
              "Chỉ lấy 8.0 không lấy 9.0",
              "Chỉ lấy 9.0 không lấy 8.0"
            ],
            "ans": 0,
            "exp": "BETWEEN trong SQL luôn là đoạn kín (inclusive) lấy cả hai biên."
          },
          {
            "q": "Trong toán tử `LIKE`, hai ký tự đại diện `%` và `_` có ý nghĩa lần lượt là gì?",
            "opts": [
              "`%` đại diện cho 0 hoặc nhiều ký tự bất kỳ; `_` đại diện cho ĐÚNG 1 ký tự bất kỳ",
              "`%` là 1 ký tự; `_` là nhiều ký tự",
              "`%` chỉ khớp số; `_` chỉ khớp chữ",
              "Hai ký tự giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Ví dụ `'10A_'` khớp 10A1 (4 ký tự), còn `'10A%'` khớp cả 10A, 10A1 và 10A12."
          },
          {
            "q": "Mẫu `LIKE '%@demo.edu'` sẽ khớp với những chuỗi email nào?",
            "opts": [
              "Mọi chuỗi KẾT THÚC bằng `@demo.edu`",
              "Mọi chuỗi BẮT ĐẦU bằng `@demo.edu`",
              "Chỉ duy nhất chuỗi `@demo.edu`",
              "Không khớp chuỗi nào"
            ],
            "ans": 0,
            "exp": "Dấu `%` ở đầu cho phép bất kỳ chuỗi ký tự nào đứng trước đuôi `@demo.edu`."
          },
          {
            "q": "Cách viết ĐÚNG để lọc các học sinh chưa có địa chỉ email (rỗng NULL) là gì?",
            "opts": [
              "WHERE email IS NULL",
              "WHERE email = NULL",
              "WHERE email = ''",
              "WHERE email <> NULL"
            ],
            "ans": 0,
            "exp": "Phải luôn dùng `IS NULL` hoặc `IS NOT NULL` khi kiểm tra NULL."
          },
          {
            "q": "Kết quả của `WHERE diem_tb BETWEEN 9.0 AND 7.0` là gì?",
            "opts": [
              "0 bản ghi (vì SQL dịch thành `diem_tb >= 9.0 AND diem_tb <= 7.0`, vô lý)",
              "Tự động đảo lại thành 7.0 đến 9.0",
              "Lấy tất cả học sinh",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Số nhỏ luôn phải đặt trước từ khóa AND trong BETWEEN."
          },
          {
            "q": "Mẫu `LIKE 'SV__'` (có 2 dấu gạch dưới) khớp với chuỗi nào sau đây?",
            "opts": [
              "'SV01' và 'SV99' (đúng 4 ký tự bắt đầu bằng SV)",
              "'SV1' (3 ký tự)",
              "'SV001' (5 ký tự)",
              "'SV' (2 ký tự)"
            ],
            "ans": 0,
            "exp": "Mỗi dấu `_` khớp bắt buộc đúng 1 ký tự."
          },
          {
            "q": "Toán tử tìm kiếm mẫu KHÔNG phân biệt hoa–thường đặc trưng của PostgreSQL là gì?",
            "opts": [
              "ILIKE",
              "ULIKE",
              "NLIKE",
              "SIMILAR_CI"
            ],
            "ans": 0,
            "exp": "PostgreSQL cung cấp ILIKE song song với LIKE phân biệt hoa–thường."
          },
          {
            "q": "Điều kiện `WHERE thanh_pho IN ('Hà Nội', 'Đà Nẵng')` tương đương với cách viết nào?",
            "opts": [
              "WHERE thanh_pho = 'Hà Nội' OR thanh_pho = 'Đà Nẵng'",
              "WHERE thanh_pho = 'Hà Nội' AND thanh_pho = 'Đà Nẵng'",
              "WHERE thanh_pho LIKE 'Hà Nội'",
              "WHERE thanh_pho BETWEEN 'Hà Nội' AND 'Đà Nẵng'"
            ],
            "ans": 0,
            "exp": "IN là cách viết rút gọn sạch đẹp cho chuỗi nhiều phép so sánh OR."
          },
          {
            "q": "Nếu một danh sách `NOT IN ('10A1', NULL)` vô tình có chứa giá trị `NULL`, kết quả trả về sẽ như thế nào?",
            "opts": [
              "Trả về 0 dòng (vì `x <> NULL` đánh giá ra UNKNOWN làm cả biểu thức NOT IN không bao giờ TRUE!)",
              "Bỏ qua NULL và trả về các lớp khác bình thường",
              "Trả về tất cả các dòng",
              "Đổi NULL thành rỗng"
            ],
            "ans": 0,
            "exp": "Đây là bẫy kinh điển khi dùng `NOT IN (SELECT ...)` với cột có thể chứa NULL — hãy lọc `IS NOT NULL` hoặc dùng `NOT EXISTS`!"
          },
          {
            "q": "Để tìm sản phẩm CÓ chữ `Laptop` nằm ở bất kỳ vị trí nào trong tên (đầu, giữa hoặc cuối), ta viết thế nào?",
            "opts": [
              "WHERE ten_sp LIKE '%Laptop%'",
              "WHERE ten_sp LIKE 'Laptop%'",
              "WHERE ten_sp LIKE '%Laptop'",
              "WHERE ten_sp = 'Laptop'"
            ],
            "ans": 0,
            "exp": "Đặt `%` ở cả hai đầu tìm chuỗi con ở mọi vị trí."
          }
        ],
        "summary": "Bộ tứ BETWEEN (đoạn kín), IN (danh sách), LIKE (% và _) và IS NULL/IS NOT NULL giúp viết điều kiện lọc cực kỳ ngắn gọn, chính xác và đúng chuẩn SQL."
      },
      {
        "id": 20,
        "title": "Bài 20. ORDER BY, DISTINCT và LIMIT",
        "simId": "sim-orderby",
        "dbId": "sales",
        "objectives": [
          "Sắp xếp kết quả chính xác theo một hoặc nhiều cột với `ORDER BY ... ASC / DESC` và hiểu cách xử lý giá trị `NULL` khi sắp xếp.",
          "Loại bỏ các dòng trùng lặp bằng `SELECT DISTINCT`.",
          "Giới hạn số dòng và phân trang dữ liệu bằng `LIMIT` và `OFFSET` (kèm so sánh cú pháp `TOP` / `FETCH FIRST`)."
        ],
        "coreTheory": [
          "`ORDER BY` sắp xếp bảng kết quả theo thứ tự tăng dần (`ASC` — mặc định nếu không ghi) hoặc giảm dần (`DESC`). Bạn có thể sắp xếp theo nhiều tiêu chí nối tiếp nhau: ví dụ `ORDER BY ma_lop ASC, diem_tb DESC` sẽ gom từng lớp theo thứ tự từ 10A1 → 12A1, và trong CÙNG một lớp xếp học sinh điểm cao nhất lên đầu!",
          "`SELECT DISTINCT` loại bỏ toàn bộ các dòng có giá trị trùng lặp hoàn toàn trong danh sách cột được chọn (ví dụ `SELECT DISTINCT thanh_pho FROM khach_hang;` trả về danh sách các thành phố có khách hàng mà không lặp lại Hà Nội hay TP.HCM 2 lần).",
          "`LIMIT n OFFSET m` lấy tối đa `n` bản ghi kể từ vị trí bỏ qua `m` bản ghi đầu — đây là nền tảng của **Phân trang (Pagination)** trên mọi website (Trang 1: `LIMIT 10 OFFSET 0`; Trang 2: `LIMIT 10 OFFSET 10`) và bài toán **Top-N** (luôn kết hợp `ORDER BY` trước `LIMIT` để kết quả Top-N xác định rõ ràng!)."
        ],
        "syntax": "-- Top 3 sản phẩm giá cao nhất (Trang 1, mỗi trang 3 dòng)\nSELECT ma_sp, ten_sp, don_gia\nFROM san_pham\nORDER BY don_gia DESC, ma_sp ASC\nLIMIT 3 OFFSET 0;\n\n-- Liệt kê các nhóm sản phẩm duy nhất\nSELECT DISTINCT nhom_sp FROM san_pham ORDER BY nhom_sp ASC;",
        "dialectNotes": [
          "SQLite, MySQL, PostgreSQL: Đều hỗ trợ chuẩn `LIMIT n OFFSET m` và `SELECT DISTINCT`.",
          "Sắp xếp NULL: SQLite & MySQL mặc định xếp NULL lên đầu khi ASC; PostgreSQL xếp NULL xuống cuối khi ASC (hỗ trợ `NULLS FIRST / NULLS LAST` trên cả PostgreSQL và SQLite 3.30+!).",
          "SQL Server / Oracle dùng `SELECT TOP n` hoặc chuẩn ANSI `FETCH FIRST n ROWS ONLY`."
        ],
        "parts": [
          {
            "token": "ORDER BY don_gia DESC, ma_sp ASC",
            "desc": "Sắp xếp chính theo đơn giá giảm dần; nếu cùng giá xếp theo mã tăng dần."
          },
          {
            "token": "LIMIT 3 OFFSET 0",
            "desc": "Bỏ qua 0 dòng đầu và lấy đúng 3 dòng tiếp theo."
          },
          {
            "token": "SELECT DISTINCT",
            "desc": "Chỉ giữ mỗi tổ hợp giá trị duy nhất 1 lần."
          }
        ],
        "example": {
          "desc": "Lấy Top 3 sản phẩm đắt nhất trong CSDL Quản lý bán hàng:",
          "sql": "SELECT ma_sp, ten_sp, don_gia FROM san_pham ORDER BY don_gia DESC, ma_sp ASC LIMIT 3;"
        },
        "expectedOutput": {
          "cols": [
            "ma_sp",
            "ten_sp",
            "don_gia"
          ],
          "rows": [
            [
              5,
              "Laptop Học Tập L14",
              15500000
            ],
            [
              3,
              "Màn hình 27 inch 4K",
              7800000
            ],
            [
              4,
              "Tai nghe chống ồn H3",
              2100000
            ]
          ]
        },
        "steps": [
          "Thao tác trên mô phỏng ORDER BY bên dưới: chuyển ASC/DESC, bật/tắt DISTINCT và kéo thanh trượt LIMIT để quan sát bảng thay đổi tức thời.",
          "Mở SQL Lab (CSDL Quản lý bán hàng), chạy truy vấn lấy Top 3 sản phẩm đắt nhất, sau đó thêm `OFFSET 3` để lấy 3 sản phẩm tiếp theo (Trang 2).",
          "Chạy `SELECT DISTINCT thanh_pho FROM khach_hang ORDER BY thanh_pho;` để lấy danh sách thành phố sạch không trùng."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Sắp xếp học sinh theo điểm và tên",
          "task": "Trên CSDL Quản lý học sinh, hiển thị `ho_ten, ma_lop, diem_tb` sắp xếp theo `ma_lop ASC, diem_tb DESC`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Phân trang lấy hạng 4 và 5",
          "task": "Trên CSDL Quản lý học sinh, lấy học sinh đứng thứ 4 và thứ 5 về `diem_tb` cao nhất bằng `ORDER BY ... LIMIT 2 OFFSET 3`."
        },
        "commonErrors": [
          {
            "err": "Viết `ORDER BY a, b DESC` và tưởng rằng cả hai cột `a` và `b` đều giảm dần!",
            "fix": "Từ khóa `DESC` chỉ áp dụng cho cột đứng NGAY TRƯỚC nó (`b`), còn `a` vẫn tăng dần `ASC`; muốn cả hai giảm phải viết `ORDER BY a DESC, b DESC`."
          },
          {
            "err": "Dùng `LIMIT 5` mà quên viết `ORDER BY` khi muốn tìm Top 5 sản phẩm bán chạy nhất.",
            "fix": "Không có ORDER BY thì LIMIT chỉ lấy ngẫu nhiên 5 dòng đầu gặp được; bài toán Top-N bắt buộc phải có ORDER BY!"
          }
        ],
        "quiz": [
          {
            "q": "Nếu không ghi từ khóa ASC hay DESC sau tên cột trong `ORDER BY diem_tb`, thứ tự mặc định là gì?",
            "opts": [
              "Tăng dần (ASC)",
              "Giảm dần (DESC)",
              "Ngẫu nhiên",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "ASC (Ascending) luôn là thứ tự mặc định của ORDER BY."
          },
          {
            "q": "Trong câu lệnh `ORDER BY ma_lop, diem_tb DESC`, thứ tự sắp xếp của từng cột là gì?",
            "opts": [
              "`ma_lop` tăng dần (ASC), còn `diem_tb` giảm dần (DESC)",
              "Cả hai cột đều giảm dần",
              "Cả hai cột đều tăng dần",
              "`ma_lop` giảm dần, `diem_tb` tăng dần"
            ],
            "ans": 0,
            "exp": "Mỗi cột trong ORDER BY có chỉ định ASC/DESC độc lập."
          },
          {
            "q": "Để lấy trang thứ 3 của danh sách sản phẩm khi mỗi trang hiển thị 10 sản phẩm, ta viết mệnh đề LIMIT/OFFSET thế nào?",
            "opts": [
              "LIMIT 10 OFFSET 20",
              "LIMIT 10 OFFSET 30",
              "LIMIT 3 OFFSET 10",
              "LIMIT 20 OFFSET 10"
            ],
            "ans": 0,
            "exp": "Trang 1: OFFSET 0; Trang 2: OFFSET 10; Trang 3: OFFSET 20 = (trang - 1) * pageSize."
          },
          {
            "q": "Từ khóa `DISTINCT` trong `SELECT DISTINCT thanh_pho, hang_tv FROM khach_hang;` hoạt động như thế nào?",
            "opts": [
              "Loại bỏ các dòng trùng lặp theo CẢ CẶP giá trị (thanh_pho, hang_tv)",
              "Chỉ lọc trùng riêng cột thanh_pho",
              "Xóa bớt các dòng trùng khỏi bảng gốc",
              "Chỉ đếm số dòng"
            ],
            "ans": 0,
            "exp": "DISTINCT luôn áp dụng lên toàn bộ tổ hợp các cột liệt kê sau nó."
          },
          {
            "q": "Để tìm sản phẩm đắt thứ HAI trong bảng `san_pham` (giả sử giá không trùng), ta viết thế nào?",
            "opts": [
              "SELECT ten_sp, don_gia FROM san_pham ORDER BY don_gia DESC LIMIT 1 OFFSET 1;",
              "SELECT ten_sp, don_gia FROM san_pham LIMIT 2;",
              "SELECT SECOND(don_gia) FROM san_pham;",
              "SELECT ten_sp FROM san_pham ORDER BY don_gia ASC LIMIT 1;"
            ],
            "ans": 0,
            "exp": "Sắp xếp giảm dần, bỏ qua 1 dòng đầu (OFFSET 1) và lấy 1 dòng tiếp theo (LIMIT 1)."
          },
          {
            "q": "Thứ tự viết ĐÚNG của các mệnh đề cuối câu truy vấn là gì?",
            "opts": [
              "WHERE → ORDER BY → LIMIT",
              "LIMIT → WHERE → ORDER BY",
              "ORDER BY → WHERE → LIMIT",
              "WHERE → LIMIT → ORDER BY"
            ],
            "ans": 0,
            "exp": "Lọc hàng (WHERE) trước, sắp xếp (ORDER BY) sau đó mới cắt lấy N dòng (LIMIT)."
          },
          {
            "q": "Mệnh đề `ORDER BY diem_tb DESC NULLS LAST` (hỗ trợ trên PostgreSQL và SQLite 3.30+) có tác dụng gì?",
            "opts": [
              "Đẩy toàn bộ các dòng có giá trị NULL xuống cuối danh sách thay vì nằm lơ lửng ở đầu",
              "Xóa các dòng NULL",
              "Đổi NULL thành số 0",
              "Sắp xếp ngẫu nhiên"
            ],
            "ans": 0,
            "exp": "NULLS LAST giúp bảng xếp hạng Top-N cực kỳ sạch sẽ khi cột sắp xếp có thể rỗng."
          },
          {
            "q": "Có thể dùng bí danh cột `AS` vừa đặt trong SELECT tại mệnh đề `ORDER BY` không?",
            "opts": [
              "Có! Vì ORDER BY thực thi SAU SELECT nên nhận diện hoàn toàn các bí danh cột",
              "Không bao giờ được dùng",
              "Chỉ dùng được cho cột số",
              "Chỉ dùng được khi có WHERE"
            ],
            "ans": 0,
            "exp": "Khác với WHERE (chạy trước SELECT), ORDER BY chạy sau SELECT nên dùng được bí danh AS."
          },
          {
            "q": "Để đếm xem bảng `khach_hang` có bao nhiêu thành phố KHÁC NHAU (không tính trùng), ta viết thế nào?",
            "opts": [
              "SELECT COUNT(DISTINCT thanh_pho) FROM khach_hang;",
              "SELECT DISTINCT COUNT(thanh_pho) FROM khach_hang;",
              "SELECT COUNT(thanh_pho) FROM khach_hang;",
              "SELECT UNIQUE(thanh_pho) FROM khach_hang;"
            ],
            "ans": 0,
            "exp": "Đặt DISTINCT bên trong hàm COUNT(...) đếm chính xác số giá trị duy nhất khác NULL."
          },
          {
            "q": "Nếu một bảng có 12 dòng và bạn chạy `SELECT * FROM hoc_sinh ORDER BY ma_hs LIMIT 5 OFFSET 10;`, câu lệnh trả về bao nhiêu dòng?",
            "opts": [
              "2 dòng (dòng thứ 11 và 12)",
              "5 dòng",
              "0 dòng",
              "Báo lỗi vượt quá giới hạn"
            ],
            "ans": 0,
            "exp": "Khi số dòng còn lại ít hơn LIMIT, SQL trả về toàn bộ phần dòng còn lại mà không báo lỗi."
          }
        ],
        "summary": "ORDER BY sắp xếp đa tiêu chí, DISTINCT loại bỏ trùng lặp và LIMIT/OFFSET xử lý Top-N cùng phân trang gọn gàng — hoàn thiện bộ công cụ truy vấn dữ liệu chuẩn."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 5 – Truy vấn và Lọc dữ liệu",
      "questions": [
        {
          "q": "Cách viết đúng để tìm các bản ghi có cột `ngay_tra` đang để trống (rỗng) là gì?",
          "opts": [
            "WHERE ngay_tra IS NULL",
            "WHERE ngay_tra = NULL",
            "WHERE ngay_tra = 'NULL'",
            "WHERE ngay_tra == 0"
          ],
          "ans": 0,
          "exp": "Luôn dùng IS NULL / IS NOT NULL cho giá trị NULL."
        },
        {
          "q": "Khi kết hợp cả OR và AND trong cùng câu lệnh WHERE, tại sao cần dùng dấu ngoặc tròn `(...)`?",
          "opts": [
            "Vì AND có độ ưu tiên cao hơn OR; ngoặc tròn đảm bảo đúng thứ tự logic mong muốn",
            "Vì SQL cấm dùng OR với AND nếu không có ngoặc",
            "Để tăng tốc độ gõ",
            "Chỉ để trang trí"
          ],
          "ans": 0,
          "exp": "Thiếu ngoặc là lỗi logic phổ biến nhất khi viết WHERE phức hợp."
        },
        {
          "q": "Mẫu `LIKE 'Nguyễn%'` khớp với chuỗi nào sau đây?",
          "opts": [
            "Mọi chuỗi bắt đầu bằng từ `Nguyễn`",
            "Chỉ chuỗi có đúng 7 ký tự",
            "Mọi chuỗi kết thúc bằng `Nguyễn`",
            "Không khớp chuỗi nào"
          ],
          "ans": 0,
          "exp": "% đại diện cho 0 hoặc nhiều ký tự tiếp theo."
        },
        {
          "q": "Câu lệnh `ORDER BY ma_lop ASC, diem_tb DESC LIMIT 5` thực hiện việc gì?",
          "opts": [
            "Sắp tăng dần theo lớp, trong cùng lớp giảm dần theo điểm rồi lấy 5 dòng đầu tiên",
            "Lấy 5 dòng bất kỳ rồi mới sắp xếp",
            "Sắp cả hai cột giảm dần",
            "Lọc các lớp có 5 học sinh"
          ],
          "ans": 0,
          "exp": "ORDER BY chạy trước LIMIT."
        },
        {
          "q": "Để hiển thị trang số 2 khi mỗi trang có 5 bản ghi, ta viết mệnh đề phân trang thế nào?",
          "opts": [
            "LIMIT 5 OFFSET 5",
            "LIMIT 2 OFFSET 5",
            "LIMIT 5 OFFSET 10",
            "LIMIT 10 OFFSET 2"
          ],
          "ans": 0,
          "exp": "Trang 1: OFFSET 0; Trang 2: OFFSET 5."
        }
      ]
    }
  }
];
