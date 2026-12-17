// CodeHub SQL Curriculum Data - Part 3 (Chapters 11-15, Lessons 41-60, 200 MCQs, 5 Chapter Tests, 30-Q Final Exam, 52-item Reference Dict)
window.SQL_CHAPTERS_P3 = [
  {
    "id": 11,
    "title": "Chương 11. SQL nâng cao",
    "desc": "Khung nhìn VIEW, chỉ mục tăng tốc INDEX, thủ tục Stored Procedure & Function (MySQL/PostgreSQL) và tự động hóa TRIGGER.",
    "lessons": [
      {
        "id": 41,
        "title": "Bài 41. VIEW – Tạo và sử dụng khung nhìn",
        "simId": "sim-select",
        "dbId": "school",
        "objectives": [
          "Hiểu bản chất **VIEW (Khung nhìn / Bảng ảo)**: lưu câu lệnh `SELECT` định nghĩa chứ không sao chép dữ liệu vật lý.",
          "Tạo, truy vấn và xóa khung nhìn bằng `CREATE VIEW`, `SELECT * FROM view`, `DROP VIEW IF EXISTS`.",
          "Vận dụng VIEW để đơn giản hóa câu lệnh nối đa bảng lặp đi lặp lại và che giấu cột nhạy cảm (bảo mật cấp cột)."
        ],
        "coreTheory": [
          "**VIEW (Khung nhìn)** là một \"bảng ảo\" được đặt tên và lưu vĩnh viễn trong cấu trúc CSDL dựa trên kết quả của một câu lệnh `SELECT`. VIEW **không lưu trữ dữ liệu trùng lặp** (ngoại trừ Materialized View đặc thù của PostgreSQL); mỗi khi bạn truy vấn VIEW, DBMS chạy lại câu `SELECT` bên dưới nên dữ liệu luôn **tươi mới 100%** theo bảng gốc!",
          "Ba lợi ích lớn của VIEW trong thực tế: **(1) Đơn giản hóa truy vấn phức tạp** (đóng gói câu JOIN 4 bảng thành 1 tên `v_bao_cao_doanh_thu` gọn nhẹ); **(2) Bảo mật & đóng gói** (tạo `v_nhan_vien_cong_khai` chỉ hiện họ tên, phòng ban mà giấu hoàn toàn cột lương và CCCD); **(3) Ổn định giao diện ứng dụng** khi bảng gốc thay đổi cấu trúc.",
          "Khác với CTE (`WITH`) chỉ tồn tại trong 1 câu lệnh duy nhất rồi biến mất, VIEW được lưu trong schema của CSDL để mọi truy vấn khác gọi lại bất cứ lúc nào."
        ],
        "syntax": "-- Tạo khung nhìn danh sách học sinh giỏi kèm phòng học\nCREATE VIEW IF NOT EXISTS v_hoc_sinh_gioi AS\nSELECT hs.ma_hs, hs.ho_ten, hs.ma_lop, l.phong_hoc, hs.diem_tb\nFROM hoc_sinh hs\nJOIN lop l ON hs.ma_lop = l.ma_lop\nWHERE hs.diem_tb >= 8.0;\n\n-- Sử dụng VIEW hệt như một bảng thông thường\nSELECT * FROM v_hoc_sinh_gioi ORDER BY diem_tb DESC;\n\n-- Xóa khung nhìn khi không còn cần\nDROP VIEW IF EXISTS v_hoc_sinh_gioi;",
        "dialectNotes": [
          "SQLite (SQL Lab): Hỗ trợ `CREATE VIEW [IF NOT EXISTS]` và `DROP VIEW [IF EXISTS]`. Không có `CREATE OR REPLACE VIEW` (phải `DROP VIEW IF EXISTS` rồi tạo lại).",
          "MySQL & PostgreSQL: Hỗ trợ `CREATE OR REPLACE VIEW`; PostgreSQL còn hỗ trợ thêm `CREATE MATERIALIZED VIEW` (lưu ảnh chụp dữ liệu vật lý và làm mới bằng `REFRESH MATERIALIZED VIEW`)."
        ],
        "parts": [
          {
            "token": "CREATE VIEW IF NOT EXISTS v_hoc_sinh_gioi AS",
            "desc": "Khai báo tên khung nhìn (thường đặt tiền tố `v_` để phân biệt với bảng thật)."
          },
          {
            "token": "SELECT ... FROM hoc_sinh JOIN lop ...",
            "desc": "Định nghĩa truy vấn nguồn ẩn phía sau khung nhìn."
          },
          {
            "token": "DROP VIEW IF EXISTS ...",
            "desc": "Xóa định nghĩa VIEW mà KHÔNG làm ảnh hưởng đến dữ liệu bảng gốc."
          }
        ],
        "example": {
          "desc": "Tạo VIEW tổng hợp học sinh kèm lớp rồi truy vấn top 4 học sinh điểm cao nhất:",
          "sql": "CREATE VIEW IF NOT EXISTS v_hs_lop AS SELECT hs.ho_ten, hs.ma_lop, l.phong_hoc, hs.diem_tb FROM hoc_sinh hs JOIN lop l ON hs.ma_lop = l.ma_lop; SELECT * FROM v_hs_lop ORDER BY diem_tb DESC LIMIT 4;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "ma_lop",
            "phong_hoc",
            "diem_tb"
          ],
          "rows": [
            [
              "Bùi Ngọc Hân",
              "12A1",
              "P301",
              9.4
            ],
            [
              "Nguyễn Thị Bình",
              "10A1",
              "P101",
              9.1
            ],
            [
              "Đỗ Minh Khoa",
              "11A1",
              "P201",
              8.9
            ],
            [
              "Trần Văn An",
              "10A1",
              "P101",
              8.6
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh), chạy lệnh tạo `v_hs_lop` và truy vấn trực tiếp từ VIEW đó.",
          "Thử cập nhật điểm một học sinh trong bảng `hoc_sinh` rồi chạy lại `SELECT * FROM v_hs_lop;` — bạn sẽ thấy VIEW tự động cập nhật ngay lập tức!",
          "Chạy `DROP VIEW IF EXISTS v_hs_lop;` và kiểm tra bảng gốc `hoc_sinh` vẫn còn nguyên vẹn."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Tạo VIEW sản phẩm còn hàng",
          "task": "Trên CSDL Quản lý bán hàng, tạo `VIEW v_sp_co_san` hiển thị `ma_sp, ten_sp, nhom_sp, don_gia` của các sản phẩm có `ton_kho > 0`, rồi truy vấn VIEW đó."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tạo VIEW báo cáo chi tiết đơn hàng",
          "task": "Trên CSDL Quản lý bán hàng, tạo `VIEW v_chi_tiet_ban_hang` nối `don_hang`, `khach_hang`, `chi_tiet_don`, `san_pham` kèm cột `thanh_tien`, sau đó dùng VIEW này tính tổng doanh thu từng thành phố."
        },
        "commonErrors": [
          {
            "err": "Gõ `CREATE OR REPLACE VIEW` trong SQLite (SQL Lab) bị báo lỗi cú pháp.",
            "fix": "Trong SQLite dùng hai bước: `DROP VIEW IF EXISTS ten_view; CREATE VIEW ten_view AS ...;`."
          },
          {
            "err": "Nghĩ rằng xóa VIEW (`DROP VIEW`) sẽ làm mất dữ liệu trong bảng gốc.",
            "fix": "VIEW chỉ lưu định nghĩa câu SELECT; xóa VIEW hoàn toàn KHÔNG xóa bất kỳ bản ghi nào trong bảng thật."
          }
        ],
        "quiz": [
          {
            "q": "Bản chất của một VIEW (khung nhìn thông thường) trong CSDL quan hệ là gì?",
            "opts": [
              "Một bảng ảo lưu định nghĩa câu lệnh SELECT; dữ liệu thực vẫn nằm ở các bảng gốc",
              "Một bản sao vật lý hoàn chỉnh của bảng gốc chiếm gấp đôi ổ cứng",
              "Một loại khóa ngoại đặc biệt",
              "Một tệp văn bản ngoài CSDL"
            ],
            "ans": 0,
            "exp": "VIEW lưu định nghĩa truy vấn và đọc trực tiếp dữ liệu mới nhất từ bảng gốc."
          },
          {
            "q": "Khi bạn thực hiện `DROP VIEW v_hoc_sinh_gioi;`, điều gì xảy ra với bảng gốc `hoc_sinh`?",
            "opts": [
              "Bảng gốc `hoc_sinh` và toàn bộ dữ liệu bên trong vẫn còn nguyên vẹn 100%",
              "Bảng gốc bị xóa sạch dữ liệu",
              "Các học sinh điểm >= 8.0 bị xóa khỏi bảng gốc",
              "Toàn bộ CSDL bị khóa"
            ],
            "ans": 0,
            "exp": "DROP VIEW chỉ xóa đối tượng định nghĩa khung nhìn."
          },
          {
            "q": "Khi cập nhật `diem_tb` của một học sinh trong bảng `hoc_sinh`, kết quả truy vấn `SELECT * FROM v_hs_lop;` sẽ thay đổi thế nào?",
            "opts": [
              "Tự động phản ánh ngay điểm mới nhất mà không cần tạo lại VIEW",
              "Vẫn hiển thị điểm cũ mãi mãi",
              "VIEW bị lỗi và ngừng hoạt động",
              "Phải chạy lại INSERT vào VIEW"
            ],
            "ans": 0,
            "exp": "VIEW thông thường luôn đánh giá lại câu truy vấn trên dữ liệu hiện hành."
          },
          {
            "q": "Sự khác nhau cơ bản giữa `VIEW` và `CTE (WITH)` là gì?",
            "opts": [
              "VIEW được lưu lâu dài trong schema để nhiều truy vấn khác nhau dùng lại; CTE chỉ tồn tại trong duy nhất 1 câu lệnh đang chạy",
              "CTE nhanh hơn VIEW 100 lần",
              "VIEW không chứa được JOIN",
              "CTE lưu vĩnh viễn trên đĩa"
            ],
            "ans": 0,
            "exp": "CTE là tạm thời cho 1 truy vấn; VIEW là đối tượng bền vững trong CSDL."
          },
          {
            "q": "Làm thế nào VIEW giúp tăng cường bảo mật dữ liệu trong doanh nghiệp?",
            "opts": [
              "Tạo VIEW chỉ chọn các cột công khai (họ tên, phòng ban) và ẩn các cột nhạy cảm (lương, CCCD) rồi cấp quyền đọc trên VIEW đó",
              "Mã hóa toàn bộ ổ cứng",
              "Tự động chặn hacker từ mạng Internet",
              "Xóa mật khẩu người dùng"
            ],
            "ans": 0,
            "exp": "VIEW cho phép kiểm soát quyền truy cập ở cấp độ cột và hàng rất linh hoạt."
          },
          {
            "q": "Để thay đổi định nghĩa một VIEW đã tồn tại trong SQLite (SQL Lab), ta thực hiện thế nào?",
            "opts": [
              "Chạy `DROP VIEW IF EXISTS ten_view;` rồi `CREATE VIEW ten_view AS ...;`",
              "Chạy `ALTER VIEW ten_view ADD COLUMN ...;`",
              "Chạy `CREATE OR REPLACE VIEW`",
              "Chạy `UPDATE VIEW`"
            ],
            "ans": 0,
            "exp": "SQLite không hỗ trợ `CREATE OR REPLACE VIEW`, cần DROP rồi CREATE lại."
          },
          {
            "q": "Khác biệt giữa `VIEW` thông thường và `MATERIALIZED VIEW` trong PostgreSQL là gì?",
            "opts": [
              "Materialized View lưu vật lý kết quả truy vấn trên đĩa để đọc cực nhanh nhưng cần `REFRESH` khi bảng gốc đổi",
              "Materialized View không cần câu lệnh SELECT",
              "VIEW thường tốn dung lượng đĩa hơn",
              "Hai loại giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Materialized View đánh đổi độ tươi mới theo thời gian thực để đổi lấy tốc độ đọc báo cáo tức thì."
          },
          {
            "q": "Có thể thực hiện `JOIN` giữa một bảng thật và một `VIEW`, hoặc giữa hai `VIEW` với nhau không?",
            "opts": [
              "Có! VIEW có thể xuất hiện trong mệnh đề FROM/JOIN hệt như một bảng bình thường",
              "Không, cấm JOIN với VIEW",
              "Chỉ được dùng SELECT * FROM VIEW",
              "Chỉ được JOIN tối đa 1 VIEW"
            ],
            "ans": 0,
            "exp": "Tính đóng của đại số quan hệ cho phép truy vấn và nối VIEW hoàn toàn tự nhiên."
          },
          {
            "q": "Vì sao đa số VIEW chứa `GROUP BY`, `DISTINCT` hoặc `JOIN` nhiều bảng KHÔNG thể chạy lệnh `UPDATE` trực tiếp lên VIEW?",
            "opts": [
              "Vì DBMS không thể xác định duy nhất một bản ghi gốc nào cần cập nhật từ dòng đã tổng hợp/ghép nối",
              "Vì SQL cấm mọi lệnh UPDATE trên VIEW",
              "Vì tên VIEW bắt đầu bằng chữ v_",
              "Vì thiếu ORDER BY"
            ],
            "ans": 0,
            "exp": "Chỉ những VIEW đơn giản ánh xạ 1–1 với 1 bảng gốc mới có thể cập nhật trực tiếp (Updatable View)."
          },
          {
            "q": "Quy ước đặt tên VIEW phổ biến giúp lập trình viên dễ phân biệt với bảng thật khi đọc mã SQL là gì?",
            "opts": [
              "Thêm tiền tố `v_` hoặc `vw_` (ví dụ `v_doanh_thu_thang`)",
              "Viết toàn bộ bằng số",
              "Đặt tên trùng hệt tên bảng gốc",
              "Bắt đầu bằng dấu gạch ngang `-`"
            ],
            "ans": 0,
            "exp": "Tiền tố `v_` / `vw_` giúp nhìn sơ đồ schema là nhận diện ngay khung nhìn."
          }
        ],
        "summary": "VIEW đóng gói các truy vấn phức tạp thành bảng ảo tái sử dụng được, luôn cập nhật theo bảng gốc và hỗ trợ ẩn cột nhạy cảm hiệu quả."
      },
      {
        "id": 42,
        "title": "Bài 42. INDEX – Chỉ mục và tối ưu truy vấn",
        "simId": "sim-index",
        "dbId": "sales",
        "objectives": [
          "Hiểu cơ chế **B-Tree Index** (giống mục lục cuối sách) giúp giảm độ phức tạp tìm kiếm từ quét toàn bảng $O(N)$ xuống $O(log N)$.",
          "Tạo và xóa chỉ mục đơn cột, chỉ mục tổ hợp (`Composite Index`) và chỉ mục duy nhất (`UNIQUE INDEX`).",
          "Hiểu đánh đổi (Trade-off) của Index (tăng tốc đọc `SELECT`, nhưng tốn thêm bộ nhớ và làm chậm nhẹ `INSERT/UPDATE/DELETE`) và kiểm chứng thực tế bằng `EXPLAIN QUERY PLAN`."
        ],
        "coreTheory": [
          "Hãy tưởng tượng một cuốn từ điển dày 1.000 trang KHÔNG có mục lục chữ cái: để tìm từ \"SQL\", bạn phải lật từng trang từ đầu đến cuối — đó là **Full Table Scan ($O(N)$)**! Khi tạo **`INDEX` (Chỉ mục)**, DBMS xây dựng một cấu trúc cây cân bằng **B-Tree** lưu giá trị cột đã sắp xếp kèm con trỏ trỏ thẳng tới địa chỉ dòng dữ liệu, giúp tìm ra bản ghi trong tích tắc chỉ sau vài bước nhảy (**$O(log N)$**)!",
          "**Đánh đổi quan trọng của Index**: Index KHÔNG miễn phí! Mỗi Index bạn thêm sẽ: (1) tốn thêm dung lượng lưu trữ trên đĩa/RAM, và (2) làm chậm nhẹ các lệnh ghi `INSERT / UPDATE / DELETE` vì hệ thống phải cập nhật lại cả cây B-Tree. Do đó, **CHỈ nên tạo Index trên các cột thường xuyên nằm trong `WHERE`, `JOIN ON`, `ORDER BY` và khóa ngoại**!",
          "**Quy tắc Tiền tố Trái (Leftmost Prefix Rule)** của Chỉ mục tổ hợp `CREATE INDEX idx_ab ON bang(cot_a, cot_b)`: Index này tăng tốc cực mạnh khi lọc theo `cot_a` hoặc `(cot_a, cot_b)`, nhưng KHÔNG giúp ích nếu bạn chỉ lọc mỗi `cot_b`! Ngoài ra, bọc cột trong hàm (ví dụ `WHERE LOWER(email) = ...` hoặc `WHERE STRFTIME('%Y', ngay) = '2026'`) sẽ làm vô hiệu hóa B-Tree Index thông thường!"
        ],
        "syntax": "-- Tạo chỉ mục tăng tốc tìm đơn hàng theo khách hàng và ngày đặt\nCREATE INDEX IF NOT EXISTS idx_don_kh_ngay\nON don_hang(ma_kh, ngay_dat);\n\n-- Kiểm chứng thực tế kế hoạch truy vấn trên SQLite (SQL Lab)\nEXPLAIN QUERY PLAN\nSELECT * FROM don_hang WHERE ma_kh = 2;\n\n-- Xóa chỉ mục khi không còn cần thiết\nDROP INDEX IF EXISTS idx_don_kh_ngay;",
        "dialectNotes": [
          "SQLite (SQL Lab): Dùng `EXPLAIN QUERY PLAN SELECT ...` để xem rõ `SCAN` (quét toàn bảng) vs `SEARCH ... USING INDEX` (dùng chỉ mục!).",
          "MySQL: Dùng `EXPLAIN SELECT ...` (xem cột `type`: `ALL` là quét bảng, `ref/range/const` là dùng Index).",
          "PostgreSQL: Dùng `EXPLAIN ANALYZE SELECT ...` để xem cả kế hoạch lẫn thời gian đo thực tế (Seq Scan vs Index Scan)."
        ],
        "parts": [
          {
            "token": "CREATE INDEX idx_don_kh_ngay",
            "desc": "Đặt tên chỉ mục rõ ràng theo quy ước `idx_tenbang_caccot`."
          },
          {
            "token": "ON don_hang(ma_kh, ngay_dat)",
            "desc": "Chỉ mục tổ hợp ưu tiên `ma_kh` trước rồi tới `ngay_dat`."
          },
          {
            "token": "EXPLAIN QUERY PLAN",
            "desc": "Công cụ đo thực tế của SQLite xác nhận truy vấn có dùng Index hay không."
          }
        ],
        "example": {
          "desc": "So sánh kế hoạch truy vấn thực tế sau khi tạo Index trên bảng `don_hang`:",
          "sql": "CREATE INDEX IF NOT EXISTS idx_don_kh ON don_hang(ma_kh); EXPLAIN QUERY PLAN SELECT * FROM don_hang WHERE ma_kh = 2;"
        },
        "expectedOutput": {
          "cols": [
            "id",
            "parent",
            "notused",
            "detail"
          ],
          "rows": [
            [
              3,
              0,
              0,
              "SEARCH don_hang USING INDEX idx_don_kh (ma_kh=?)"
            ]
          ]
        },
        "steps": [
          "Khám phá mô phỏng INDEX bên dưới (phân biệt rõ mô hình minh họa số bước B-Tree vs kết quả đo `EXPLAIN QUERY PLAN` thực tế!).",
          "Mở SQL Lab (CSDL Quản lý bán hàng), chạy `EXPLAIN QUERY PLAN SELECT * FROM don_hang WHERE ma_kh = 2;` TRƯỚC khi tạo Index (thấy `SCAN don_hang`).",
          "Tạo `CREATE INDEX idx_don_kh ON don_hang(ma_kh);` rồi chạy lại `EXPLAIN QUERY PLAN` để chứng kiến chuyển sang `SEARCH don_hang USING INDEX`!"
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Tạo và kiểm chứng Index đơn cột",
          "task": "Trên CSDL Quản lý học sinh, kiểm tra `EXPLAIN QUERY PLAN` khi lọc `WHERE ma_lop = '10A1'` trước và sau khi tạo `CREATE INDEX idx_hs_lop ON hoc_sinh(ma_lop);`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Kiểm chứng quy tắc tiền tố trái",
          "task": "Tạo Composite Index `idx_sp_nhom_gia ON san_pham(nhom_sp, don_gia)`. Dùng `EXPLAIN QUERY PLAN` so sánh hai truy vấn: lọc theo `nhom_sp` và chỉ lọc theo `don_gia`."
        },
        "commonErrors": [
          {
            "err": "Tạo Index cho TẤT CẢ mọi cột trong bảng với suy nghĩ \"càng nhiều càng nhanh\".",
            "fix": "Quá nhiều Index làm phình dung lượng CSDL và làm chậm rõ rệt mọi thao tác ghi `INSERT/UPDATE/DELETE`."
          },
          {
            "err": "Viết `WHERE ten_sp LIKE '%Laptop%'` (dấu `%` ở đầu) rồi thắc mắc vì sao B-Tree Index không được dùng!",
            "fix": "B-Tree sắp theo ký tự đầu nên chỉ hỗ trợ `LIKE 'Laptop%'` (tiền tố); tìm chuỗi chứa giữa `%...%` cần Full-Text Search (FTS5/GIN)."
          }
        ],
        "quiz": [
          {
            "q": "Cấu trúc dữ liệu phổ biến nhất mà hầu hết các RDBMS dùng để cài đặt `INDEX` mặc định là gì?",
            "opts": [
              "Cây cân bằng B-Tree (Balanced Tree)",
              "Danh sách liên kết đơn",
              "Ngăn xếp (Stack)",
              "Hàng đợi FIFO"
            ],
            "ans": 0,
            "exp": "B-Tree tối ưu cho cả tìm kiếm bằng (`=`), so sánh khoảng (`BETWEEN`, `>`) và sắp xếp (`ORDER BY`)."
          },
          {
            "q": "Nhược điểm (đánh đổi) chính khi tạo quá nhiều `INDEX` trên một bảng là gì?",
            "opts": [
              "Tốn thêm dung lượng lưu trữ và làm chậm các lệnh ghi `INSERT`, `UPDATE`, `DELETE`",
              "Làm lệnh `SELECT` chạy chậm hơn 10 lần",
              "Làm mất dữ liệu bảng gốc",
              "Không cho phép dùng `JOIN`"
            ],
            "ans": 0,
            "exp": "Mỗi thao tác ghi đều phải cập nhật lại toàn bộ các cây Index liên quan."
          },
          {
            "q": "Khi chạy `EXPLAIN QUERY PLAN` trên SQLite, dòng kết quả nào chứng tỏ truy vấn ĐÃ sử dụng chỉ mục?",
            "opts": [
              "SEARCH don_hang USING INDEX idx_don_kh (ma_kh=?)",
              "SCAN don_hang",
              "FULL TABLE READ",
              "NO INDEX USED"
            ],
            "ans": 0,
            "exp": "`SCAN` là quét toàn bảng; `SEARCH ... USING INDEX` là tìm kiếm qua chỉ mục."
          },
          {
            "q": "Cho chỉ mục tổ hợp `CREATE INDEX idx_a_b ON bang(cot_a, cot_b)`. Theo quy tắc Tiền tố Trái (Leftmost Prefix), điều kiện lọc nào KHÔNG tận dụng tốt chỉ mục này?",
            "opts": [
              "WHERE cot_b = 100 (chỉ lọc cột đứng sau)",
              "WHERE cot_a = 5",
              "WHERE cot_a = 5 AND cot_b = 100",
              "WHERE cot_a = 5 AND cot_b > 50"
            ],
            "ans": 0,
            "exp": "B-Tree tổ hợp sắp xếp theo `cot_a` trước nên phải có điều kiện trên `cot_a` để tra cây hiệu quả."
          },
          {
            "q": "Loại mẫu `LIKE` nào sau đây CÓ THỂ tận dụng B-Tree Index thông thường trên cột `ten_sp`?",
            "opts": [
              "WHERE ten_sp LIKE 'Laptop%' (dấu % chỉ ở cuối)",
              "WHERE ten_sp LIKE '%Laptop'",
              "WHERE ten_sp LIKE '%Laptop%'",
              "WHERE ten_sp LIKE '_aptop'"
            ],
            "ans": 0,
            "exp": "Mẫu bắt đầu bằng tiền tố cố định giúp tra theo khoảng trên B-Tree."
          },
          {
            "q": "Ràng buộc nào sau đây thường được RDBMS TỰ ĐỘNG tạo kèm một Index ngầm bên dưới?",
            "opts": [
              "`PRIMARY KEY` và `UNIQUE`",
              "`NOT NULL`",
              "`DEFAULT`",
              "`CHECK`"
            ],
            "ans": 0,
            "exp": "RDBMS tự tạo Unique Index cho PK và UNIQUE để kiểm tra tính duy nhất siêu nhanh."
          },
          {
            "q": "Tại sao viết `WHERE STRFTIME('%Y', ngay_dat) = '2026'` thường KHÔNG dùng được Index trên cột `ngay_dat`?",
            "opts": [
              "Vì cột bị bọc bên trong một hàm xử lý khiến bộ tối ưu không so sánh trực tiếp được trên cây B-Tree của `ngay_dat`",
              "Vì năm 2026 không hợp lệ",
              "Vì Index không chạy trên cột ngày",
              "Vì thiếu dấu nháy kép"
            ],
            "ans": 0,
            "exp": "Viết lại dạng khoảng `ngay_dat >= '2026-01-01' AND ngay_dat < '2027-01-01'` sẽ tận dụng hoàn hảo Index!"
          },
          {
            "q": "Khi một bảng chỉ có 12 dòng như bảng mẫu thực hành, vì sao thời gian đo chênh lệch giữa có và không có Index gần như bằng 0 ms?",
            "opts": [
              "Vì 12 dòng quá nhỏ (đọc toàn bộ trong micro-giây); lợi ích tốc độ của Index chỉ bộc lộ rõ khi bảng có hàng chục nghìn đến hàng triệu dòng",
              "Vì Index bị lỗi trên SQLite",
              "Vì SQLite không có B-Tree",
              "Vì trình duyệt không chạy Index"
            ],
            "ans": 0,
            "exp": "Phân biệt rõ kế hoạch truy vấn (`SEARCH USING INDEX`) với số liệu đo trên tập dữ liệu nhỏ là tư duy khoa học quan trọng!"
          },
          {
            "q": "Nên ưu tiên tạo Index trên những cột nào trong một CSDL quan hệ lớn?",
            "opts": [
              "Các cột khóa ngoại thường dùng trong `JOIN ON`, cột lọc chính trong `WHERE` có độ chọn lọc cao, và cột sắp xếp `ORDER BY` thường xuyên",
              "Cột có ít giá trị phân biệt như `gioi_tinh` (chỉ có 2 giá trị) trên bảng nhỏ",
              "Tất cả mọi cột kiểu văn bản dài 5000 ký tự",
              "Các cột không bao giờ xuất hiện trong truy vấn"
            ],
            "ans": 0,
            "exp": "Cột có độ chọn lọc cao (high cardinality) và hay dùng trong JOIN/WHERE mang lại hiệu quả Index lớn nhất."
          },
          {
            "q": "Trong SQLite, lệnh `CREATE UNIQUE INDEX idx_email ON khach_hang(email);` vừa tăng tốc tìm kiếm vừa đảm bảo thêm điều gì?",
            "opts": [
              "Ngăn không cho hai dòng bất kỳ có cùng giá trị `email` (trùng lặp sẽ bị báo lỗi ràng buộc)",
              "Tự động xóa các dòng NULL",
              "Tự động sắp xếp lại vật lý bảng gốc",
              "Bắt buộc email phải kết thúc bằng .vn"
            ],
            "ans": 0,
            "exp": "Unique Index kết hợp cả tối ưu tốc độ lẫn ràng buộc duy nhất."
          }
        ],
        "summary": "B-Tree Index tăng tốc vượt bậc cho tìm kiếm và JOIN, nhưng cần đặt đúng cột chiến lược và luôn kiểm chứng thực tế bằng EXPLAIN QUERY PLAN."
      },
      {
        "id": 43,
        "title": "Bài 43. Stored Procedure và Function",
        "simId": "sim-trigger",
        "dbId": "sales",
        "objectives": [
          "Hiểu khái niệm, vai trò và sự khác nhau giữa **Stored Procedure (Thủ tục lưu trữ)** và **User-Defined Function (Hàm tự định nghĩa)**.",
          "Đọc hiểu cú pháp viết `CREATE PROCEDURE` và `CREATE FUNCTION` chuẩn trên **MySQL** và **PostgreSQL**.",
          "Nhận biết rõ giới hạn môi trường: **SQLite (môi trường trình duyệt của SQL Lab) KHÔNG hỗ trợ Stored Procedure/Function bằng SQL** — nắm được cách thay thế phù hợp."
        ],
        "coreTheory": [
          "**Stored Procedure (Thủ tục lưu trữ)** là một chương trình con gồm nhiều câu lệnh SQL (có biến, vòng lặp, `IF/ELSE`, `TRANSACTION`) được lưu trực tiếp trong máy chủ CSDL để gọi lại bằng `CALL ten_thu_tuc(tham_so);`. Nó giúp đóng gói nghiệp vụ phức tạp (như chuyển khoản, chốt đơn trừ tồn kho) ngay gần dữ liệu và giảm lưu lượng mạng giữa ứng dụng với máy chủ DB.",
          "**User-Defined Function (Hàm người dùng định nghĩa)** khác Stored Procedure ở 3 điểm cốt lõi: **(1) Function BẮT BUỘC trả về một giá trị** (hoặc bảng) để nhúng trực tiếp vào biểu thức `SELECT`, `WHERE`; **(2) Procedure được gọi độc lập bằng `CALL`** (có thể trả nhiều tập kết quả hoặc tham số `OUT`); **(3) Procedure cho phép quản lý giao dịch `COMMIT/ROLLBACK` và sửa dữ liệu tự do**, còn Function thường hạn chế tác dụng phụ.",
          "**Lưu ý trung thực về SQLite (SQL Lab)**: SQLite là CSDL nhúng chạy cùng tiến trình ứng dụng nên theo thiết kế **KHÔNG hỗ trợ `CREATE PROCEDURE` hay `CREATE FUNCTION` bằng ngôn ngữ SQL** (logic nghiệp vụ được viết ở mã ứng dụng JavaScript/Python hoặc dùng `VIEW`/`TRIGGER`). Các ví dụ Procedure dưới đây là cú pháp thực tế dành cho **MySQL** và **PostgreSQL** (bạn có thể tra cứu thêm ở tab **Hướng dẫn Server SQL** trong SQL Lab!)."
        ],
        "syntax": "-- [Cú pháp MySQL Server — KHÔNG chạy trực tiếp trên SQLite]\nDELIMITER //\nCREATE PROCEDURE sp_khach_hang_theo_tp(IN p_thanh_pho VARCHAR(100))\nBEGIN\n  SELECT ma_kh, ho_ten, hang_tv\n  FROM khach_hang\n  WHERE thanh_pho = p_thanh_pho;\nEND //\nDELIMITER ;\n-- Gọi thực thi trên MySQL:\nCALL sp_khach_hang_theo_tp('Hà Nội');",
        "dialectNotes": [
          "SQLite (SQL Lab): KHÔNG hỗ trợ `CREATE PROCEDURE` / `CALL`. SQL Lab sẽ nhận diện câu lệnh này và hiển thị hướng dẫn mô phỏng giải thích rõ thay vì báo lỗi khó hiểu!",
          "MySQL: Hỗ trợ `CREATE PROCEDURE` (gọi bằng `CALL`) và `CREATE FUNCTION` (phải đổi `DELIMITER //` khi khai báo).",
          "PostgreSQL: Hỗ trợ cực mạnh `CREATE PROCEDURE` (gọi bằng `CALL`) và `CREATE FUNCTION` bằng ngôn ngữ **PL/pgSQL** (dùng cặp dấu `$$ ... $$` thay vì đổi DELIMITER)."
        ],
        "parts": [
          {
            "token": "DELIMITER //",
            "desc": "Trên MySQL: tạm đổi dấu kết thúc lệnh để dấu `;` bên trong thân thủ tục không cắt ngang quá trình tạo."
          },
          {
            "token": "IN p_thanh_pho VARCHAR(100)",
            "desc": "Tham số đầu vào truyền vào khi gọi thủ tục."
          },
          {
            "token": "CALL sp_khach_hang_theo_tp(...)",
            "desc": "Câu lệnh thực thi Stored Procedure trên MySQL/PostgreSQL."
          }
        ],
        "example": {
          "desc": "Cách thay thế tương đương chạy được ngay trên SQLite (SQL Lab) bằng VIEW + WHERE tham số:",
          "sql": "CREATE VIEW IF NOT EXISTS v_khach_hang_summary AS SELECT kh.ma_kh, kh.ho_ten, kh.thanh_pho, COUNT(dh.ma_don) AS so_don FROM khach_hang kh LEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh GROUP BY kh.ma_kh, kh.ho_ten, kh.thanh_pho; SELECT * FROM v_khach_hang_summary WHERE thanh_pho = 'Hà Nội';"
        },
        "expectedOutput": {
          "cols": [
            "ma_kh",
            "ho_ten",
            "thanh_pho",
            "so_don"
          ],
          "rows": [
            [
              1,
              "Nguyễn Minh Khôi",
              "Hà Nội",
              2
            ],
            [
              4,
              "Phạm Thanh Mai",
              "Hà Nội",
              1
            ]
          ]
        },
        "steps": [
          "So sánh cú pháp Stored Procedure của MySQL (`DELIMITER // ... BEGIN ... END //`) với PostgreSQL (`LANGUAGE plpgsql AS $$ ... $$`).",
          "Mở SQL Lab, thử gõ một lệnh `CREATE PROCEDURE` để thấy hệ thống nhận diện thông minh và giải thích rõ sự khác biệt giữa SQLite và MySQL/PostgreSQL.",
          "Chạy ví dụ thay thế bằng `VIEW` ngay trên SQL Lab để giải quyết bài toán tái sử dụng truy vấn."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Đọc hiểu Stored Procedure MySQL",
          "task": "Đọc đoạn mã `sp_khach_hang_theo_tp` ở trên và viết lại phiên bản dùng **PostgreSQL PL/pgSQL** nhận `p_hang_tv TEXT` để lọc khách hàng theo hạng thành viên."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Phân biệt Procedure, Function, View và Trigger",
          "task": "Lập bảng so sánh 4 đối tượng SQL nâng cao (View, Stored Procedure, Function, Trigger) theo các tiêu chí: cách gọi, giá trị trả về và khả năng hỗ trợ trên SQLite/MySQL/PostgreSQL."
        },
        "commonErrors": [
          {
            "err": "Cố chạy `DELIMITER //` và `CREATE PROCEDURE` trực tiếp trên SQLite rồi nghĩ mình gõ sai chính tả.",
            "fix": "SQLite không có Stored Procedure bằng SQL theo thiết kế — hãy dùng MySQL/PostgreSQL cho Stored Procedure, hoặc dùng VIEW/TRIGGER/code ứng dụng trên SQLite."
          },
          {
            "err": "Quên đổi lại `DELIMITER ;` sau khi tạo xong Stored Procedure trên MySQL/HeidiSQL.",
            "fix": "Luôn khôi phục `DELIMITER ;` ở cuối script để các câu lệnh SQL tiếp theo hoạt động bình thường."
          }
        ],
        "quiz": [
          {
            "q": "Sự khác biệt quan trọng nhất giữa Stored Function và Stored Procedure trong MySQL/PostgreSQL là gì?",
            "opts": [
              "Function bắt buộc trả về giá trị và có thể gọi trực tiếp trong `SELECT/WHERE`; Procedure được gọi độc lập bằng `CALL` và không bắt buộc trả về 1 giá trị đơn",
              "Procedure chỉ chạy trên SQLite",
              "Function không nhận được tham số",
              "Hai khái niệm hoàn toàn giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Function dùng như một hàm tính toán trong biểu thức; Procedure thực hiện một quy trình nghiệp vụ trọn vẹn."
          },
          {
            "q": "Tại sao trong SQL Lab (chạy SQLite WASM) câu lệnh `CREATE PROCEDURE` KHÔNG được thực thi như bảng thật?",
            "opts": [
              "Vì bản thân hệ quản trị SQLite theo thiết kế không hỗ trợ Stored Procedure bằng SQL (chỉ MySQL, PostgreSQL, SQL Server hỗ trợ)",
              "Vì trình duyệt bị lỗi",
              "Vì thiếu bộ nhớ RAM",
              "Vì SQL Lab quên bật tính năng"
            ],
            "ans": 0,
            "exp": "Hiểu rõ tính năng của từng DBMS tránh nhầm lẫn khi làm việc thực tế."
          },
          {
            "q": "Trong MySQL, lý do phải viết `DELIMITER //` trước khi khai báo `CREATE PROCEDURE` là gì?",
            "opts": [
              "Để các dấu chấm phẩy `;` bên trong thân `BEGIN ... END` không làm MySQL hiểu nhầm là kết thúc sớm lệnh tạo thủ tục",
              "Để tăng gấp đôi tốc độ chạy",
              "Để mã hóa mật khẩu",
              "Để xóa thủ tục cũ"
            ],
            "ans": 0,
            "exp": "Đổi tạm dấu phân tách lệnh rồi trả lại `DELIMITER ;` là thao tác chuẩn trên MySQL client."
          },
          {
            "q": "Câu lệnh nào dùng để gọi thực thi một Stored Procedure có tên `sp_tao_don` trên MySQL và PostgreSQL?",
            "opts": [
              "CALL sp_tao_don(...);",
              "RUN sp_tao_don(...);",
              "SELECT PROCEDURE sp_tao_don(...);",
              "EXEC_VIEW sp_tao_don(...);"
            ],
            "ans": 0,
            "exp": "Cả MySQL và PostgreSQL 11+ đều dùng chuẩn SQL `CALL`."
          },
          {
            "q": "Ngôn ngữ lập trình thủ tục mặc định phổ biến nhất để viết Function/Procedure trên PostgreSQL là gì?",
            "opts": [
              "PL/pgSQL",
              "T-SQL",
              "VBA",
              "Batch"
            ],
            "ans": 0,
            "exp": "PostgreSQL dùng PL/pgSQL (và còn hỗ trợ nhiều ngôn ngữ khác), còn SQL Server dùng T-SQL."
          },
          {
            "q": "Loại tham số nào trong Stored Procedure vừa cho phép truyền dữ liệu VÀO vừa trả dữ liệu chỉnh sửa RA ngoài?",
            "opts": [
              "INOUT",
              "ONLY_IN",
              "CONST",
              "STATIC"
            ],
            "ans": 0,
            "exp": "Ba chế độ tham số của Procedure là `IN`, `OUT` và `INOUT`."
          },
          {
            "q": "Ưu điểm hiệu năng khi đóng gói một giao dịch phức tạp nhiều bước vào Stored Procedure trên máy chủ MySQL/PostgreSQL là gì?",
            "opts": [
              "Giảm số lượt truyền qua lại qua mạng (network round-trips) giữa ứng dụng và máy chủ CSDL",
              "Không cần kết nối mạng nữa",
              "Không cần tạo Index nữa",
              "Tự động sửa lỗi dữ liệu đầu vào"
            ],
            "ans": 0,
            "exp": "Chạy logic ngay sát dữ liệu giúp giảm độ trễ mạng đáng kể."
          },
          {
            "q": "Trong PostgreSQL, cặp ký hiệu nào thường dùng để bao bọc thân hàm PL/pgSQL cho gọn mà không cần đổi DELIMITER như MySQL?",
            "opts": [
              "`$$ ... $$` (Dollar-quoted string)",
              "`// ... //`",
              "`<!-- ... -->`",
              "`<<< ... >>>`"
            ],
            "ans": 0,
            "exp": "Dollar-quoting `$$ ... $$` giúp không phải thoát dấu nháy đơn bên trong thân hàm."
          },
          {
            "q": "Trên SQLite, khi muốn tái sử dụng một câu lệnh báo cáo `SELECT` nhiều lần giữa các truy vấn, ta thay thế bằng đối tượng nào?",
            "opts": [
              "VIEW (`CREATE VIEW`)",
              "CREATE PROCEDURE",
              "GRANT VIEW",
              "CREATE DATABASE"
            ],
            "ans": 0,
            "exp": "VIEW là công cụ tái sử dụng truy vấn chuẩn mực trên SQLite."
          },
          {
            "q": "Nhược điểm cần cân nhắc nếu đưa QUÁ NHIỀU nghiệp vụ ứng dụng vào Stored Procedure là gì?",
            "opts": [
              "Khó quản lý phiên bản (Git), khó viết unit test tự động và làm ứng dụng bị phụ thuộc chặt vào 1 hãng DBMS cụ thể",
              "Không thể dùng lệnh SELECT bên trong",
              "Không thể dùng tham số",
              "Làm mất tính ACID"
            ],
            "ans": 0,
            "exp": "Cần cân bằng giữa logic ở Backend code và Stored Procedure tùy bài toán."
          }
        ],
        "summary": "Stored Procedure và Function là công cụ mạnh mẽ của MySQL/PostgreSQL để đóng gói nghiệp vụ phía máy chủ CSDL; hiểu rõ sự khác biệt với SQLite giúp bạn chọn đúng kiến trúc cho từng dự án."
      },
      {
        "id": 44,
        "title": "Bài 44. Trigger – Tự động xử lý sự kiện dữ liệu",
        "simId": "sim-trigger",
        "dbId": "sales",
        "objectives": [
          "Hiểu cơ chế **Trigger (Bộ kích hoạt)**: tự động thực thi khối lệnh SQL khi có sự kiện `INSERT`, `UPDATE` hoặc `DELETE` xảy ra trên bảng.",
          "Phân biệt thời điểm kích hoạt `BEFORE` vs `AFTER` và hiểu hai bản ghi đặc biệt `OLD` (giá trị cũ) và `NEW` (giá trị mới).",
          "Viết và kiểm chứng Trigger thực tế ngay trên SQL Lab: tự động ghi nhật ký kiểm toán (`audit_log`) và tự động kiểm tra/cập nhật tồn kho!"
        ],
        "coreTheory": [
          "**TRIGGER (Bộ kích hoạt)** là một \"người gác cổng tự động\" gắn vào một bảng cụ thể: bất cứ khi nào có lệnh `INSERT`, `UPDATE` hoặc `DELETE` tác động lên bảng đó, DBMS sẽ **tự động kích hoạt** đoạn mã SQL bên trong Trigger mà ứng dụng không cần gọi thủ công!",
          "Hai cặp khái niệm cốt lõi của Trigger: **(1) Thời điểm**: `BEFORE` (chạy trước khi dữ liệu được ghi — phù hợp để kiểm tra tính hợp lệ và chặn bằng `RAISE(ABORT, ...)` trong SQLite) vs `AFTER` (chạy ngay sau khi dữ liệu đã ghi thành công — phù hợp để ghi bảng nhật ký lịch sử `audit_log` hoặc cập nhật tồn kho); **(2) Bản ghi ảo `NEW` và `OLD`**: lệnh `INSERT` chỉ có `NEW`, lệnh `DELETE` chỉ có `OLD`, còn lệnh `UPDATE` có cả `OLD` (trước khi sửa) và `NEW` (sau khi sửa)!",
          "Khác với Stored Procedure, **SQLite (SQL Lab) HỖ TRỢ THẬT ĐẦY ĐỦ `CREATE TRIGGER`** (`BEFORE/AFTER INSERT/UPDATE/DELETE FOR EACH ROW`), nên bạn có thể tự tay tạo Trigger và chạy thử ngay trên trình duyệt!"
        ],
        "syntax": "-- Tạo bảng nhật ký lịch sử đổi giá sản phẩm\nCREATE TABLE IF NOT EXISTS log_doi_gia (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  ma_sp INTEGER, gia_cu INTEGER, gia_moi INTEGER,\n  thoi_gian TEXT DEFAULT (DATETIME('now'))\n);\n\n-- Tạo Trigger tự động ghi log mỗi khi đơn giá sản phẩm bị UPDATE\nCREATE TRIGGER IF NOT EXISTS trg_log_doi_gia\nAFTER UPDATE OF don_gia ON san_pham\nFOR EACH ROW\nWHEN OLD.don_gia <> NEW.don_gia\nBEGIN\n  INSERT INTO log_doi_gia(ma_sp, gia_cu, gia_moi)\n  VALUES (OLD.ma_sp, OLD.don_gia, NEW.don_gia);\nEND;",
        "dialectNotes": [
          "SQLite (SQL Lab): Hỗ trợ đầy đủ `BEFORE/AFTER INSERT/UPDATE/DELETE FOR EACH ROW`, hỗ trợ `WHEN` và `RAISE(ABORT, 'thong bao')`.",
          "MySQL: Dùng `CREATE TRIGGER ... AFTER UPDATE ON bang FOR EACH ROW BEGIN ... END` (không có mệnh đề `WHEN` ngoài thân, phải dùng `IF` trong thân và đổi `DELIMITER`).",
          "PostgreSQL: Tách làm 2 bước: viết một Trigger Function trả về kiểu `TRIGGER` bằng PL/pgSQL rồi gắn bằng `CREATE TRIGGER ... EXECUTE FUNCTION ...`."
        ],
        "parts": [
          {
            "token": "AFTER UPDATE OF don_gia ON san_pham",
            "desc": "Chỉ kích hoạt ngay sau khi cột `don_gia` của bảng `san_pham` được cập nhật."
          },
          {
            "token": "WHEN OLD.don_gia <> NEW.don_gia",
            "desc": "Chỉ ghi nhật ký khi giá thực sự thay đổi."
          },
          {
            "token": "OLD.don_gia, NEW.don_gia",
            "desc": "Truy cập đồng thời giá trị cũ trước khi sửa và giá trị mới sau khi sửa."
          }
        ],
        "example": {
          "desc": "Tạo Trigger ghi nhật ký đổi giá, sửa giá 1 sản phẩm và kiểm tra bảng log tự động xuất hiện bản ghi:",
          "sql": "CREATE TABLE IF NOT EXISTS log_gia (ma_sp INTEGER, gia_cu INTEGER, gia_moi INTEGER); CREATE TRIGGER IF NOT EXISTS trg_gia AFTER UPDATE OF don_gia ON san_pham FOR EACH ROW WHEN OLD.don_gia <> NEW.don_gia BEGIN INSERT INTO log_gia VALUES (OLD.ma_sp, OLD.don_gia, NEW.don_gia); END; UPDATE san_pham SET don_gia = 320000 WHERE ma_sp = 1; SELECT * FROM log_gia;"
        },
        "expectedOutput": {
          "cols": [
            "ma_sp",
            "gia_cu",
            "gia_moi"
          ],
          "rows": [
            [
              1,
              280000,
              320000
            ]
          ]
        },
        "steps": [
          "Tương tác trên mô phỏng Trigger bên dưới: thử bấm sự kiện INSERT, UPDATE, DELETE để thấy bản ghi `OLD`/`NEW` và hành động nhật ký tự động.",
          "Mở SQL Lab (CSDL Quản lý bán hàng) và chạy nguyên đoạn mã ví dụ ở trên để thấy bảng `log_gia` tự động được ghi mà không cần tự viết lệnh INSERT!",
          "Thử chạy `DROP TRIGGER IF EXISTS trg_gia;` để gỡ bỏ Trigger."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Trigger ghi nhật ký thêm học sinh mới",
          "task": "Trên CSDL Quản lý học sinh, tạo bảng `log_hs(ma_hs, ho_ten, hanh_dong)` và Trigger `AFTER INSERT ON hoc_sinh` tự động ghi dòng `\"THEM_MOI\"`, sau đó chèn 1 học sinh thử nghiệm và kiểm tra `log_hs`."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Trigger BEFORE UPDATE chặn giảm lương âm",
          "task": "Trên CSDL Quản lý nhân viên (`hr`), tạo Trigger `BEFORE UPDATE ON nhan_vien` dùng `WHEN NEW.luong < 0` gọi `SELECT RAISE(ABORT, 'Lương không được âm!');` rồi thử cập nhật lương âm để kiểm chứng."
        },
        "commonErrors": [
          {
            "err": "Truy cập `OLD.cot` bên trong Trigger `INSERT`, hoặc truy cập `NEW.cot` bên trong Trigger `DELETE`!",
            "fix": "Lệnh INSERT chỉ có `NEW` (chưa có dòng cũ); lệnh DELETE chỉ có `OLD` (không còn dòng mới); chỉ UPDATE mới có cả hai."
          },
          {
            "err": "Tạo Trigger `AFTER UPDATE` trên bảng A lại tiếp tục chạy `UPDATE` ngược lên chính bảng A gây vòng lặp đệ quy vô tận!",
            "fix": "Tránh tự sửa chính bảng đang kích hoạt Trigger (hoặc dùng điều kiện `WHEN` chặt chẽ và tắt đệ quy)."
          }
        ],
        "quiz": [
          {
            "q": "Trigger trong SQL được kích hoạt tự động bởi những sự kiện nào?",
            "opts": [
              "INSERT, UPDATE và DELETE trên bảng đích",
              "Chỉ khi người dùng chạy SELECT",
              "Khi người dùng mở trình duyệt",
              "Khi chạy ORDER BY"
            ],
            "ans": 0,
            "exp": "Trigger phản ứng với các sự kiện thay đổi dữ liệu DML."
          },
          {
            "q": "Bên trong một Trigger `AFTER INSERT`, ta có thể truy cập bản ghi ảo nào?",
            "opts": [
              "Chỉ có `NEW` (vì bản ghi mới được thêm vào, chưa có bản ghi cũ `OLD`)",
              "Chỉ có `OLD`",
              "Cả `OLD` và `NEW`",
              "Không có bản ghi ảo nào"
            ],
            "ans": 0,
            "exp": "INSERT chỉ có NEW; DELETE chỉ có OLD; UPDATE có cả OLD và NEW."
          },
          {
            "q": "Bên trong một Trigger `AFTER DELETE`, ta dùng bản ghi ảo nào để lưu lại thông tin dòng vừa bị xóa vào bảng lưu trữ dự phòng?",
            "opts": [
              "`OLD` (ví dụ `OLD.ma_sp`, `OLD.ten_sp`)",
              "`NEW`",
              "`DELETED_ALL`",
              "`PREV`"
            ],
            "ans": 0,
            "exp": "Khi xóa bản ghi, giá trị của nó trước khi bị xóa nằm trong `OLD`."
          },
          {
            "q": "Trong SQLite, để một Trigger `BEFORE INSERT` chặn không cho chèn dữ liệu vi phạm nghiệp vụ và báo lỗi rõ ràng, ta dùng hàm nào?",
            "opts": [
              "SELECT RAISE(ABORT, 'Thông báo lỗi');",
              "STOP INSERT;",
              "CANCEL ROW;",
              "THROW EXCEPTION;"
            ],
            "ans": 0,
            "exp": "`RAISE(ABORT, msg)` hủy bỏ lệnh hiện tại và hoàn tác thay đổi của câu lệnh đó."
          },
          {
            "q": "Ứng dụng thực tế phổ biến và an toàn nhất của `AFTER UPDATE / AFTER DELETE TRIGGER` là gì?",
            "opts": [
              "Tự động ghi Nhật ký kiểm toán (Audit Log) lưu lại ai/khi nào đã thay đổi giá trị cũ sang giá trị mới",
              "Thay thế toàn bộ câu lệnh SELECT",
              "Sắp xếp lại bảng theo bảng chữ cái",
              "Tăng tốc độ mạng Internet"
            ],
            "ans": 0,
            "exp": "Audit Log bằng Trigger đảm bảo mọi thay đổi dữ liệu dù đi qua ứng dụng nào cũng đều được ghi vết."
          },
          {
            "q": "Sự khác nhau giữa thời điểm `BEFORE` và `AFTER` khi khai báo Trigger là gì?",
            "opts": [
              "`BEFORE` chạy trước khi thay đổi được ghi vào bảng (phù hợp kiểm tra/chặn sớm); `AFTER` chạy ngay sau khi thay đổi đã ghi (phù hợp ghi log/cập nhật bảng liên quan)",
              "Hai thời điểm hoàn toàn giống nhau",
              "`BEFORE` chỉ dùng cho DELETE",
              "`AFTER` chỉ dùng cho INSERT"
            ],
            "ans": 0,
            "exp": "Chọn đúng BEFORE/AFTER giúp logic Trigger sạch và an toàn."
          },
          {
            "q": "Tại sao nên hạn chế lạm dụng quá nhiều Trigger ẩn phức tạp nối tiếp nhau (Trigger A gọi bảng B kích hoạt Trigger B gọi bảng C)?",
            "opts": [
              "Gây \"hiệu ứng domino\" ẩn khó gỡ lỗi (debugging), khó đoán hiệu năng và có nguy cơ tạo vòng lặp vô tận",
              "Vì SQLite chỉ cho phép tạo 1 Trigger",
              "Vì Trigger làm mất khóa chính",
              "Vì Trigger không chạy trong Transaction"
            ],
            "ans": 0,
            "exp": "Chỉ dùng Trigger cho những quy tắc nhất quán gọn, rõ ràng (như audit log, bảo vệ tồn kho)."
          },
          {
            "q": "Mệnh đề `AFTER UPDATE OF don_gia ON san_pham` khác gì `AFTER UPDATE ON san_pham`?",
            "opts": [
              "Chỉ kích hoạt Trigger khi cột `don_gia` được cập nhật (bỏ qua khi chỉ sửa tên hay mô tả sản phẩm)",
              "Cấm sửa cột `don_gia`",
              "Tự động xóa cột `don_gia`",
              "Chỉ chạy 1 lần duy nhất"
            ],
            "ans": 0,
            "exp": "Chỉ định cụ thể danh sách cột `OF don_gia` giúp Trigger gọn và tối ưu hiệu năng hơn nhiều."
          },
          {
            "q": "Câu lệnh nào dùng để xóa bỏ một Trigger có tên `trg_log_gia`?",
            "opts": [
              "DROP TRIGGER IF EXISTS trg_log_gia;",
              "DELETE TRIGGER trg_log_gia;",
              "REMOVE TRIGGER trg_log_gia;",
              "ALTER TABLE DROP trg_log_gia;"
            ],
            "ans": 0,
            "exp": "Trigger là đối tượng DDL nên được gỡ bằng `DROP TRIGGER`."
          },
          {
            "q": "Nếu một Trigger nằm trong cùng giao dịch (`TRANSACTION`) gặp lỗi và gọi `RAISE(ABORT, ...)`, điều gì xảy ra với câu lệnh DML vừa kích hoạt nó?",
            "opts": [
              "Câu lệnh DML đó bị hủy bỏ hoàn toàn (không thay đổi bảng) để bảo vệ tính nguyên tử dữ liệu",
              "Dữ liệu vẫn bị ghi dở dang một nửa",
              "Trigger bị tự động xóa khỏi CSDL",
              "Bảng bị xóa trắng"
            ],
            "ans": 0,
            "exp": "Trigger thực thi nguyên tử gắn liền với câu lệnh DML đã kích hoạt nó."
          }
        ],
        "summary": "Trigger tự động hóa kiểm toán (Audit Log), kiểm soát toàn vẹn nghiệp vụ và đồng bộ dữ liệu theo sự kiện INSERT/UPDATE/DELETE ngay trong CSDL."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 11 – SQL nâng cao",
      "questions": [
        {
          "q": "Khung nhìn (`VIEW`) có lưu một bản sao dữ liệu vật lý riêng tách biệt với bảng gốc không?",
          "opts": [
            "Không (VIEW thường chỉ lưu định nghĩa câu SELECT nên luôn phản ánh dữ liệu mới nhất của bảng gốc)",
            "Có, luôn nhân đôi dung lượng đĩa",
            "Chỉ lưu 10 dòng đầu",
            "Chỉ lưu khi bảng gốc bị xóa"
          ],
          "ans": 0,
          "exp": "Ngoại trừ Materialized View của PostgreSQL, VIEW chuẩn là bảng ảo."
        },
        {
          "q": "Lệnh nào trên SQLite (SQL Lab) cho biết một truy vấn đang quét toàn bảng (`SCAN`) hay đang dùng chỉ mục (`SEARCH USING INDEX`)?",
          "opts": [
            "EXPLAIN QUERY PLAN SELECT ...;",
            "SHOW INDEX USAGE;",
            "CHECK SPEED SELECT ...;",
            "DEBUG PLAN;"
          ],
          "ans": 0,
          "exp": "EXPLAIN QUERY PLAN là công cụ kiểm chứng thực tế chuẩn của SQLite."
        },
        {
          "q": "Hệ quản trị nào sau đây KHÔNG hỗ trợ `CREATE PROCEDURE` bằng SQL theo thiết kế?",
          "opts": [
            "SQLite",
            "MySQL",
            "PostgreSQL",
            "SQL Server"
          ],
          "ans": 0,
          "exp": "SQLite là CSDL nhúng nên không có Stored Procedure bằng SQL."
        },
        {
          "q": "Trong Trigger `AFTER UPDATE`, hai bản ghi ảo dùng để so sánh dữ liệu trước và sau khi sửa là gì?",
          "opts": [
            "`OLD` và `NEW`",
            "`BEFORE` và `AFTER`",
            "`PREV` và `NEXT`",
            "`SRC` và `DST`"
          ],
          "ans": 0,
          "exp": "`OLD.cot` giữ giá trị cũ, `NEW.cot` giữ giá trị mới."
        },
        {
          "q": "Tạo quá nhiều Index dư thừa trên một bảng ghi dữ liệu liên tục sẽ gây hậu quả gì?",
          "opts": [
            "Làm chậm các lệnh `INSERT`, `UPDATE`, `DELETE` và tăng dung lượng lưu trữ",
            "Làm lệnh `SELECT` bị lỗi",
            "Phá hủy khóa ngoại",
            "Xóa bớt dòng dữ liệu"
          ],
          "ans": 0,
          "exp": "Cần chọn lọc Index cho đúng các cột hay lọc và nối."
        }
      ]
    }
  },
  {
    "id": 12,
    "title": "Chương 12. Giao dịch và bảo mật",
    "desc": "Giao dịch Transaction và 4 nguyên tắc ACID, COMMIT/ROLLBACK/SAVEPOINT, phân quyền GRANT/REVOKE (MySQL/PostgreSQL) và phòng chống SQL Injection.",
    "lessons": [
      {
        "id": 45,
        "title": "Bài 45. Transaction và nguyên tắc ACID",
        "simId": "sim-transaction",
        "dbId": "sales",
        "objectives": [
          "Hiểu bản chất **Transaction (Giao dịch)**: gom nhiều câu lệnh SQL liên quan thành MỘT đơn vị công việc \"hoặc thành công tất cả, hoặc hủy bỏ tất cả\".",
          "Nắm vững ý nghĩa 4 trụ cột **ACID**: **Atomicity (Nguyên tử)**, **Consistency (Nhất quán)**, **Isolation (Cô lập)** và **Durability (Bền vững)**.",
          "Nhận diện các tình huống thực tế bắt buộc phải dùng Transaction (chuyển tiền ngân hàng, đặt hàng + trừ tồn kho)."
        ],
        "coreTheory": [
          "Hãy xét thao tác chuyển 500.000₫ từ tài khoản An sang tài khoản Bình gồm 2 lệnh SQL: (1) Trừ 500.000₫ ở tài khoản An; (2) Cộng 500.000₫ vào tài khoản Bình. Nếu máy chủ mất điện ngay sau lệnh (1), tiền của An bị trừ mà Bình không nhận được — thảm họa! **Transaction (Giao dịch)** giải quyết triệt để bằng cách bó cả 2 lệnh thành MỘT khối nguyên tử: nếu lệnh (2) lỗi, hệ thống tự động hoàn tác lệnh (1)!",
          "Bốn nguyên tắc vàng **ACID** bảo chứng độ tin cậy của mọi RDBMS hiện đại:\n• **A – Atomicity (Tính nguyên tử)**: \"Tất cả hoặc không gì cả\" (All or Nothing).\n• **C – Consistency (Tính nhất quán)**: Giao dịch chỉ chuyển CSDL từ một trạng thái hợp lệ sang trạng thái hợp lệ khác (mọi ràng buộc PK, FK, CHECK, tổng tiền bảo toàn đều đúng).\n• **I – Isolation (Tính cô lập)**: Nhiều giao dịch chạy song song không nhìn thấy dữ liệu dở dang chưa hoàn tất của nhau.\n• **D – Durability (Tính bền vững)**: Một khi đã `COMMIT` thành công, dữ liệu được ghi bền vững xuống đĩa (nhờ Write-Ahead Log – WAL) không mất dù ngay sau đó mất điện!",
          "Mặc định, mỗi câu lệnh SQL đơn lẻ chạy ở chế độ **Autocommit** (tự động là 1 giao dịch riêng). Khi muốn gộp nhiều lệnh vào chung một giao dịch, ta mở rõ bằng `BEGIN TRANSACTION;`."
        ],
        "syntax": "-- Ví dụ giao dịch chuyển điểm / cập nhật đồng thời an toàn\nBEGIN TRANSACTION;\n  UPDATE san_pham SET ton_kho = ton_kho - 1 WHERE ma_sp = 1 AND ton_kho >= 1;\n  INSERT INTO don_hang(ma_kh, ngay_dat, trang_thai) VALUES (1, '2026-03-25', 'Hoàn thành');\nCOMMIT;",
        "dialectNotes": [
          "SQLite (SQL Lab): Hỗ trợ đầy đủ Transaction chuẩn ACID (`BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`, `SAVEPOINT`).",
          "MySQL (InnoDB): Dùng `START TRANSACTION;` hoặc `BEGIN;` (lưu ý bộ máy cũ MyISAM không hỗ trợ Transaction, luôn dùng InnoDB!).",
          "PostgreSQL: Hỗ trợ ACID xuất sắc (thậm chí cho phép `ROLLBACK` cả lệnh DDL như `CREATE TABLE` hay `ALTER TABLE`!)."
        ],
        "parts": [
          {
            "token": "BEGIN TRANSACTION;",
            "desc": "Mở đầu một giao dịch mới — tạm tắt chế độ tự động lưu từng dòng."
          },
          {
            "token": "UPDATE ... ; INSERT ... ;",
            "desc": "Chuỗi thao tác nghiệp vụ phải cùng thành công hoặc cùng hủy."
          },
          {
            "token": "COMMIT;",
            "desc": "Xác nhận lưu vĩnh viễn toàn bộ các thay đổi trong giao dịch."
          }
        ],
        "example": {
          "desc": "Chạy thử một giao dịch an toàn trong SQL Lab: thử sửa rồi hoàn tác ROLLBACK để thấy dữ liệu không bị sai lệch:",
          "sql": "BEGIN TRANSACTION; UPDATE san_pham SET don_gia = 99999999 WHERE ma_sp = 1; ROLLBACK; SELECT ma_sp, ten_sp, don_gia FROM san_pham WHERE ma_sp = 1;"
        },
        "expectedOutput": {
          "cols": [
            "ma_sp",
            "ten_sp",
            "don_gia"
          ],
          "rows": [
            [
              1,
              "Chuột không dây M1",
              280000
            ]
          ]
        },
        "steps": [
          "Tương tác trên mô phỏng Transaction chuyển tiền bên dưới: thử bấm \"Gây lỗi giữa chừng\" để thấy tính Nguyên tử (Atomicity) bảo toàn tổng tiền của hệ thống!",
          "Mở SQL Lab (CSDL Quản lý bán hàng) và chạy ví dụ `BEGIN TRANSACTION ... ROLLBACK` để thấy giá chuột vẫn giữ nguyên `280000`.",
          "Đọc kỹ 4 chữ cái A–C–I–D và liên hệ với ví dụ đặt vé máy bay khi 2 người cùng đặt ghế cuối cùng."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Kiểm chứng Atomicity trên SQL Lab",
          "task": "Trên CSDL Quản lý học sinh, mở `BEGIN TRANSACTION;`, thử xóa nhầm một lớp học sinh rồi gọi `ROLLBACK;` và kiểm chứng `COUNT(*)` vẫn nguyên vẹn 12 học sinh."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Giao dịch chuyển kho an toàn",
          "task": "Trên CSDL Quản lý kho hàng (`warehouse`), viết giao dịch giảm tồn kho 5 sản phẩm và ghi 1 phiếu xuất tương ứng trong cùng một khối `BEGIN TRANSACTION ... COMMIT;`."
        },
        "commonErrors": [
          {
            "err": "Quên chạy `COMMIT` hoặc `ROLLBACK` sau khi mở `BEGIN TRANSACTION;` làm giao dịch treo mở và khóa bảng.",
            "fix": "Mỗi `BEGIN TRANSACTION` luôn phải kết thúc rõ ràng bằng `COMMIT` (khi mọi bước ổn) hoặc `ROLLBACK` (khi có lỗi)."
          },
          {
            "err": "Dùng bộ máy MyISAM cũ trong MySQL rồi tưởng `ROLLBACK` sẽ hoàn tác được dữ liệu!",
            "fix": "Trong MySQL phải dùng Storage Engine **InnoDB** (mặc định từ MySQL 5.5+) để có Transaction chuẩn ACID."
          }
        ],
        "quiz": [
          {
            "q": "Chữ **A** trong nguyên tắc **ACID** viết tắt của từ nào và mang ý nghĩa gì?",
            "opts": [
              "Atomicity (Tính nguyên tử): mọi câu lệnh trong giao dịch hoặc cùng thành công tất cả, hoặc cùng hủy bỏ tất cả",
              "Automatic: tự động sao lưu",
              "Array: lưu mảng dữ liệu",
              "Access: phân quyền truy cập"
            ],
            "ans": 0,
            "exp": "All or Nothing — không bao giờ tồn tại trạng thái ghi dở dang một nửa."
          },
          {
            "q": "Chữ **D** (Durability – Tính bền vững) trong ACID đảm bảo điều gì?",
            "opts": [
              "Một khi giao dịch đã `COMMIT` thành công, dữ liệu thay đổi sẽ tồn tại bền vững ngay cả khi hệ thống mất điện hay sập nguồn ngay sau đó",
              "Dữ liệu không bao giờ được phép UPDATE lại nữa",
              "Không thể xóa bảng",
              "Giao dịch chạy mãi không dừng"
            ],
            "ans": 0,
            "exp": "RDBMS dùng nhật ký ghi trước (WAL / Redo Log) để đảm bảo Durability."
          },
          {
            "q": "Chữ **I** (Isolation – Tính cô lập) trong ACID giải quyết vấn đề gì?",
            "opts": [
              "Đảm bảo các giao dịch chạy đồng thời không nhìn thấy dữ liệu trung gian chưa hoàn tất và không làm nhiễu lẫn nhau",
              "Cách ly CSDL khỏi Internet",
              "Tách mỗi bảng thành 1 máy chủ riêng",
              "Chỉ cho phép 1 người dùng trên toàn thế giới"
            ],
            "ans": 0,
            "exp": "Isolation ngăn các lỗi đọc bẩn (Dirty Read) hay ghi đè lẫn nhau khi nhiều người thao tác cùng lúc."
          },
          {
            "q": "Chữ **C** (Consistency – Tính nhất quán) trong ACID có nghĩa là gì?",
            "opts": [
              "Giao dịch chỉ đưa CSDL từ một trạng thái hợp lệ sang một trạng thái hợp lệ mới, thỏa mãn mọi ràng buộc PK/FK/CHECK",
              "Mọi bảng phải có cùng số dòng",
              "Mọi cột phải cùng kiểu TEXT",
              "Không bao giờ thay đổi dữ liệu"
            ],
            "ans": 0,
            "exp": "Nếu bất kỳ lệnh nào trong giao dịch vi phạm ràng buộc, giao dịch bị hủy để bảo toàn tính nhất quán."
          },
          {
            "q": "Trong bài toán chuyển 1.000.000₫ từ tài khoản A sang tài khoản B, nếu lệnh trừ tiền A thành công nhưng lệnh cộng tiền B bị lỗi, hệ thống ACID phải làm gì?",
            "opts": [
              "Hoàn tác (ROLLBACK) cả lệnh trừ tiền tài khoản A để trả số dư về đúng như ban đầu",
              "Vẫn giữ nguyên việc trừ tiền A và bỏ qua B",
              "Cộng tiền cho cả A và B",
              "Xóa tài khoản A"
            ],
            "ans": 0,
            "exp": "Atomicity đảm bảo tiền không bao giờ tự nhiên \"bốc hơi\" giữa hai tài khoản."
          },
          {
            "q": "Trạng thái mặc định khi bạn chạy một lệnh `UPDATE` đơn lẻ mà không gõ `BEGIN TRANSACTION` là gì?",
            "opts": [
              "Autocommit (tự động coi câu lệnh đó là 1 giao dịch hoàn chỉnh và lưu ngay khi chạy xong)",
              "Chờ 24 giờ mới lưu",
              "Không bao giờ lưu dữ liệu",
              "Tự động ROLLBACK"
            ],
            "ans": 0,
            "exp": "Nhờ chế độ Autocommit, lệnh đơn tự lưu ngay; cần gom nhiều lệnh thì mở `BEGIN TRANSACTION`."
          },
          {
            "q": "Trong MySQL, Storage Engine nào hỗ trợ đầy đủ Transaction chuẩn ACID và Khóa ngoại?",
            "opts": [
              "InnoDB",
              "MyISAM",
              "CSV",
              "MEMORY"
            ],
            "ans": 0,
            "exp": "InnoDB là engine mặc định và chuẩn mực cho mọi hệ thống MySQL cần ACID."
          },
          {
            "q": "Điểm nổi bật về giao dịch của PostgreSQL so với MySQL khi chạy các lệnh cấu trúc DDL (như `ALTER TABLE`, `DROP TABLE`) là gì?",
            "opts": [
              "PostgreSQL hỗ trợ Transactional DDL — có thể `ROLLBACK` hoàn tác cả lệnh sửa/xóa bảng trong giao dịch!",
              "PostgreSQL không hỗ trợ ROLLBACK",
              "MySQL cho ROLLBACK cả DROP DATABASE",
              "Hai hệ quản trị giống hệt nhau"
            ],
            "ans": 0,
            "exp": "Trong MySQL, lệnh DDL gây implicit commit ngay lập tức; còn PostgreSQL cho ROLLBACK cả DDL!"
          },
          {
            "q": "Lỗi đọc phải dữ liệu chưa được `COMMIT` từ một giao dịch khác (mà sau đó giao dịch kia lại `ROLLBACK`) được gọi là gì?",
            "opts": [
              "Dirty Read (Đọc bẩn)",
              "Clean Read",
              "Fast Read",
              "Static Read"
            ],
            "ans": 0,
            "exp": "Các mức cô lập (Isolation Levels như Read Committed, Serializable) được sinh ra để chặn Dirty Read."
          },
          {
            "q": "Nghiệp vụ nào sau đây CẦN thiết nhất phải bọc trong một `TRANSACTION`?",
            "opts": [
              "Đặt hàng thương mại điện tử: tạo dòng `don_hang`, thêm các dòng `chi_tiet_don` và trừ số lượng `ton_kho` sản phẩm",
              "Chạy một câu `SELECT * FROM san_pham` để xem danh sách",
              "Đếm tổng số học sinh của trường",
              "Sắp xếp danh sách sách theo tên"
            ],
            "ans": 0,
            "exp": "Bất kỳ nghiệp vụ nào gồm từ 2 bước ghi dữ liệu phụ thuộc nhau đều bắt buộc bọc trong Transaction."
          }
        ],
        "summary": "Transaction và 4 nguyên tắc ACID (Atomicity, Consistency, Isolation, Durability) là lá chắn giữ cho dữ liệu tài chính và nghiệp vụ luôn chính xác tuyệt đối."
      },
      {
        "id": 46,
        "title": "Bài 46. COMMIT, ROLLBACK và SAVEPOINT",
        "simId": "sim-transaction",
        "dbId": "school",
        "objectives": [
          "Sử dụng thành thạo bộ 4 lệnh điều khiển giao dịch (TCL): `BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK` và `SAVEPOINT`.",
          "Hiểu cơ chế **Điểm lưu cục bộ (`SAVEPOINT` / `ROLLBACK TO SAVEPOINT` / `RELEASE SAVEPOINT`)** để hoàn tác MỘT PHẦN giao dịch mà không mất công làm lại từ đầu.",
          "Thực hành kiểm thử quy trình giao dịch trực tiếp trên SQL Lab."
        ],
        "coreTheory": [
          "Ba lệnh điều khiển giao dịch (TCL – Transaction Control Language) cơ bản là: **`BEGIN TRANSACTION`** (mở vùng nháp an toàn), **`COMMIT`** (chốt lưu vĩnh viễn mọi thay đổi trong vùng nháp ra CSDL chính), và **`ROLLBACK`** (hủy sạch mọi thay đổi kể từ lúc `BEGIN`, trả CSDL về nguyên trạng trước giao dịch).",
          "Với những giao dịch dài có nhiều bước, đôi khi bước 1 và bước 2 đã hoàn hảo nhưng chỉ riêng bước 3 gặp sự cố — thay vì hủy sạch toàn bộ bằng `ROLLBACK`, SQL cung cấp **`SAVEPOINT ten_diem`** (giống nút \"Lưu checkpoint\" trong game!). Khi bước 3 sai, bạn gọi **`ROLLBACK TO SAVEPOINT ten_diem`** để lùi lại đúng mốc checkpoint mà vẫn giữ nguyên thành quả bước 1 và bước 2!",
          "Sau khi không cần quay lui về điểm lưu đó nữa, bạn có thể giải phóng checkpoint bằng `RELEASE SAVEPOINT ten_diem` rồi kết thúc toàn bộ giao dịch bằng `COMMIT`."
        ],
        "syntax": "BEGIN TRANSACTION;\n  -- Bước 1: Tăng điểm cộng chuyên cần cho lớp 10A1\n  UPDATE hoc_sinh SET diem_tb = ROUND(diem_tb + 0.1, 2) WHERE ma_lop = '10A1';\n  SAVEPOINT sp_sau_buoc_1;\n\n  -- Bước 2: Thử thao tác nhầm (xóa nhầm học sinh)\n  DELETE FROM hoc_sinh WHERE ma_lop = '10A2';\n\n  -- Phát hiện nhầm! Quay lui riêng Bước 2 về checkpoint sp_sau_buoc_1\n  ROLLBACK TO SAVEPOINT sp_sau_buoc_1;\n  RELEASE SAVEPOINT sp_sau_buoc_1;\nCOMMIT;",
        "dialectNotes": [
          "SQLite (SQL Lab), MySQL (InnoDB), PostgreSQL: Đều hỗ trợ chuẩn ANSI SQL cả `COMMIT`, `ROLLBACK`, `SAVEPOINT`, `ROLLBACK TO SAVEPOINT` và `RELEASE SAVEPOINT`!"
        ],
        "parts": [
          {
            "token": "SAVEPOINT sp_sau_buoc_1;",
            "desc": "Đặt một cột mốc an toàn ngay sau khi hoàn tất Bước 1."
          },
          {
            "token": "ROLLBACK TO SAVEPOINT sp_sau_buoc_1;",
            "desc": "Chỉ hủy bỏ phần lệnh chạy SAU cột mốc đó (Bước 2), giữ nguyên Bước 1!"
          },
          {
            "token": "RELEASE SAVEPOINT ...; COMMIT;",
            "desc": "Giải phóng cột mốc và chốt lưu thành quả Bước 1."
          }
        ],
        "example": {
          "desc": "Thử nghiệm SAVEPOINT thực tế trên SQL Lab: bước 1 giữ lại, bước 2 xóa nhầm được cứu lại hoàn toàn:",
          "sql": "BEGIN TRANSACTION; UPDATE hoc_sinh SET diem_tb = 9.5 WHERE ma_hs = 1; SAVEPOINT sp1; DELETE FROM hoc_sinh WHERE ma_hs = 2; ROLLBACK TO SAVEPOINT sp1; RELEASE SAVEPOINT sp1; COMMIT; SELECT ma_hs, ho_ten, diem_tb FROM hoc_sinh WHERE ma_hs IN (1, 2) ORDER BY ma_hs;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "diem_tb"
          ],
          "rows": [
            [
              1,
              "Trần Văn An",
              9.5
            ],
            [
              2,
              "Nguyễn Thị Bình",
              9.1
            ]
          ]
        },
        "steps": [
          "Thử kịch bản **SAVEPOINT** trên mô phỏng Transaction bên dưới để xem trực quan trạng thái bảng qua từng bước: BEGIN → Bước 1 → SAVEPOINT → Bước 2 → ROLLBACK TO SAVEPOINT → COMMIT!",
          "Mở SQL Lab (CSDL Quản lý học sinh), chạy ví dụ ở trên và kiểm chứng: học sinh 1 được cập nhật điểm 9.5, còn học sinh 2 (lỡ xóa sau `sp1`) vẫn an toàn nguyên vẹn!",
          "Nhấn nút \"Khôi phục CSDL\" trên thanh công cụ SQL Lab sau khi thí nghiệm xong."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Thực hành hoàn tác hoàn toàn",
          "task": "Trên CSDL Quản lý bán hàng, mở Transaction, cập nhật toàn bộ đơn giá sản phẩm tăng thêm 500.000₫, kiểm tra bằng SELECT, rồi `ROLLBACK;` và kiểm tra giá trở về nguyên bản."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Thí nghiệm 2 SAVEPOINT lồng nhau",
          "task": "Trên CSDL Quản lý thư viện, mở Transaction, thêm 1 độc giả mới → đặt `SAVEPOINT sp1` → thử xóa hết bảng `phieu_muon` → `ROLLBACK TO SAVEPOINT sp1` → `COMMIT;` và xác nhận độc giả mới đã được lưu còn bảng `phieu_muon` nguyên vẹn."
        },
        "commonErrors": [
          {
            "err": "Gọi `ROLLBACK;` (không có `TO SAVEPOINT`) và thắc mắc vì sao Bước 1 trước `SAVEPOINT` cũng bị hủy sạch!",
            "fix": "`ROLLBACK;` đơn lẻ hủy TOÀN BỘ giao dịch; muốn lùi về mốc checkpoint phải viết rõ `ROLLBACK TO SAVEPOINT ten_diem;`."
          },
          {
            "err": "Quên gõ `COMMIT;` sau khi gọi `ROLLBACK TO SAVEPOINT` khiến giao dịch vẫn đang mở.",
            "fix": "`ROLLBACK TO SAVEPOINT` KHÔNG kết thúc giao dịch — bạn vẫn phải đóng giao dịch bằng `COMMIT;` hoặc `ROLLBACK;` sau đó."
          }
        ],
        "quiz": [
          {
            "q": "Lệnh `COMMIT;` trong SQL thực hiện hành động nào?",
            "opts": [
              "Xác nhận lưu vĩnh viễn tất cả thay đổi từ lúc `BEGIN TRANSACTION` và kết thúc giao dịch",
              "Hủy bỏ mọi thay đổi",
              "Tạo một điểm lưu tạm thời",
              "Xóa bảng hiện tại"
            ],
            "ans": 0,
            "exp": "Sau khi COMMIT thành công, không thể dùng ROLLBACK để hoàn tác giao dịch đó nữa."
          },
          {
            "q": "Lệnh `ROLLBACK;` (không kèm `TO SAVEPOINT`) thực hiện điều gì?",
            "opts": [
              "Hủy bỏ toàn bộ thay đổi kể từ lúc `BEGIN TRANSACTION`, trả CSDL về trạng thái trước khi mở giao dịch",
              "Chỉ hủy câu lệnh cuối cùng trước nó",
              "Lưu dữ liệu xuống đĩa",
              "Tạo bảng sao lưu mới"
            ],
            "ans": 0,
            "exp": "ROLLBACK khôi phục hoàn toàn trạng thái ban đầu trước giao dịch."
          },
          {
            "q": "Lệnh nào dùng để tạo một mốc lưu trung gian ngay bên trong một giao dịch đang mở?",
            "opts": [
              "SAVEPOINT ten_moc;",
              "CHECKPOINT ten_moc;",
              "BOOKMARK ten_moc;",
              "BACKUP ten_moc;"
            ],
            "ans": 0,
            "exp": "SAVEPOINT hoạt động như điểm checkpoint giúp quay lui một phần giao dịch."
          },
          {
            "q": "Sau khi chạy `ROLLBACK TO SAVEPOINT sp1;`, giao dịch hiện tại có tự động kết thúc (đóng lại) không?",
            "opts": [
              "Không! Giao dịch vẫn đang mở; bạn vẫn cần chạy `COMMIT;` (để lưu phần trước sp1) hoặc `ROLLBACK;` để kết thúc",
              "Có, tự động COMMIT ngay",
              "Có, tự động xóa bảng",
              "Báo lỗi"
            ],
            "ans": 0,
            "exp": "Đây là điểm khác biệt rất quan trọng giữa `ROLLBACK` và `ROLLBACK TO SAVEPOINT`."
          },
          {
            "q": "Cho chuỗi lệnh: `BEGIN; INSERT A; SAVEPOINT s1; INSERT B; ROLLBACK TO SAVEPOINT s1; INSERT C; COMMIT;`. Sau khi chạy xong, những bản ghi nào tồn tại trong bảng?",
            "opts": [
              "Chỉ có A và C (B đã bị hoàn tác về mốc s1)",
              "Chỉ có A",
              "Cả A, B và C",
              "Không có bản ghi nào"
            ],
            "ans": 0,
            "exp": "Quay lui về s1 hủy B, sau đó thêm C và COMMIT chốt lưu cả A và C."
          },
          {
            "q": "Cho chuỗi lệnh: `BEGIN; INSERT A; SAVEPOINT s1; INSERT B; ROLLBACK;`. Sau khi chạy xong, bản ghi nào tồn tại?",
            "opts": [
              "Không có bản ghi nào (cả A lẫn B đều bị ROLLBACK toàn phần hủy sạch)",
              "Còn A",
              "Còn B",
              "Còn cả A và B"
            ],
            "ans": 0,
            "exp": "`ROLLBACK;` đơn lẻ hủy toàn bộ giao dịch kể cả phần trước SAVEPOINT."
          },
          {
            "q": "Nếu bạn đã chạy xong `COMMIT;`, ngay sau đó phát hiện xóa nhầm dữ liệu và gõ `ROLLBACK;`, dữ liệu có quay lại được không?",
            "opts": [
              "Không! Một khi đã COMMIT thì giao dịch đã đóng vĩnh viễn; chỉ có thể phục hồi từ bản sao lưu (Backup)",
              "Có, ROLLBACK luôn cứu được mọi lệnh đã COMMIT",
              "Cứu được trong vòng 5 phút",
              "Chỉ cứu được trên MySQL"
            ],
            "ans": 0,
            "exp": "Luôn kiểm tra kỹ (hoặc chạy SELECT trước) trước khi COMMIT!"
          },
          {
            "q": "Nhóm lệnh `BEGIN`, `COMMIT`, `ROLLBACK`, `SAVEPOINT` thuộc phân nhóm nào của ngôn ngữ SQL?",
            "opts": [
              "TCL (Transaction Control Language)",
              "DDL (Data Definition Language)",
              "DCL (Data Control Language)",
              "DQL (Data Query Language)"
            ],
            "ans": 0,
            "exp": "TCL quản lý vòng đời các giao dịch."
          },
          {
            "q": "Lệnh `RELEASE SAVEPOINT sp1;` có tác dụng gì?",
            "opts": [
              "Xóa bỏ nhãn checkpoint `sp1` (giữ nguyên các dữ liệu đã thao tác, không hoàn tác)",
              "Hủy toàn bộ giao dịch",
              "Xóa dữ liệu của bước 1",
              "Đóng CSDL"
            ],
            "ans": 0,
            "exp": "RELEASE SAVEPOINT chỉ giải phóng bộ nhớ nhãn mốc lưu mà không undo dữ liệu."
          },
          {
            "q": "Tại sao trong môi trường thực tế ta nên giữ thời gian từ `BEGIN TRANSACTION` đến `COMMIT` càng ngắn gọn càng tốt?",
            "opts": [
              "Tránh giữ khóa (lock) dữ liệu quá lâu làm các người dùng khác phải chờ đợi hoặc gây tắc nghẽn (Deadlock)",
              "Vì Transaction chỉ tồn tại tối đa 2 giây",
              "Để giảm dung lượng file SQL",
              "Vì lệnh COMMIT chỉ nhận tối đa 3 dòng"
            ],
            "ans": 0,
            "exp": "Giao dịch gọn nhẹ là nguyên tắc vàng để hệ thống nhiều người dùng đạt thông lượng cao."
          }
        ],
        "summary": "COMMIT chốt vĩnh viễn, ROLLBACK hủy toàn bộ, còn SAVEPOINT cho phép hoàn tác từng phần tinh vi bên trong một giao dịch phức tạp."
      },
      {
        "id": 47,
        "title": "Bài 47. Người dùng, phân quyền, GRANT và REVOKE",
        "simId": "sim-security",
        "dbId": "school",
        "objectives": [
          "Hiểu **Nguyên tắc Đặc quyền Tối thiểu (Principle of Least Privilege)** trong quản trị bảo mật CSDL.",
          "Nắm vững cú pháp **DCL (Data Control Language)**: `CREATE USER`, `CREATE ROLE`, `GRANT` (cấp quyền) và `REVOKE` (thu hồi quyền) trên **MySQL** và **PostgreSQL**.",
          "Hiểu rõ sự khác biệt môi trường: **SQLite là CSDL tệp đơn không có hệ thống User/GRANT/REVOKE** — luôn phân biệt mô phỏng hướng dẫn với máy chủ thực tế."
        ],
        "coreTheory": [
          "Trong một hệ thống trường học hay doanh nghiệp thật, KHÔNG BAO GIỜ cấp tài khoản `root` / `postgres` toàn quyền cho mọi người dùng hay cho ứng dụng web! Theo **Nguyên tắc Đặc quyền Tối thiểu (Least Privilege)**, mỗi người dùng hoặc dịch vụ chỉ được cấp ĐÚNG những quyền tối thiểu cần thiết cho công việc của mình (ví dụ: nhân viên thống kê chỉ cần quyền `SELECT` đọc báo cáo, tuyệt đối không cấp `DROP TABLE` hay `DELETE`!).",
          "Nhóm lệnh **DCL (Data Control Language)** trên các RDBMS máy chủ (MySQL, PostgreSQL, SQL Server) gồm: `CREATE USER` (tạo tài khoản), `CREATE ROLE` (tạo nhóm vai trò như `role_giao_vien`, `role_bao_cao`), **`GRANT quyen ON doi_tuong TO nguoi_dung`** (cấp quyền `SELECT, INSERT, UPDATE, DELETE`) và **`REVOKE quyen ON doi_tuong FROM nguoi_dung`** (thu hồi quyền ngay khi nhân sự chuyển bộ phận).",
          "**Lưu ý quan trọng về SQLite (SQL Lab)**: Vì SQLite chạy nhúng trong 1 tệp cục bộ (không có tiến trình máy chủ quản lý đa tài khoản qua mạng), SQLite **KHÔNG hỗ trợ `CREATE USER`, `GRANT`, `REVOKE`** (quyền truy cập phụ thuộc quyền đọc/ghi tệp của hệ điều hành). Các câu lệnh DCL dưới đây là cú pháp chuẩn để bạn áp dụng khi quản trị **MySQL / PostgreSQL / Supabase**!"
        ],
        "syntax": "-- [Cú pháp PostgreSQL / MySQL Server — KHÔNG chạy trực tiếp trên SQLite]\n-- 1. Tạo nhóm vai trò chỉ đọc báo cáo\nCREATE ROLE role_bao_cao;\nGRANT SELECT ON hoc_sinh, lop TO role_bao_cao;\n\n-- 2. Tạo tài khoản và gán vai trò\nCREATE USER gv_thongke WITH PASSWORD 'MatKhauManh#2026';\nGRANT role_bao_cao TO gv_thongke;\n\n-- 3. Thu hồi quyền khi không còn phụ trách\nREVOKE SELECT ON hoc_sinh FROM role_bao_cao;",
        "dialectNotes": [
          "SQLite (SQL Lab): Không hỗ trợ User/Role/GRANT/REVOKE (SQL Lab sẽ hiển thị bảng hướng dẫn mô phỏng quyền truy cập thay vì báo lỗi thô).",
          "MySQL: Tài khoản gắn với địa chỉ máy chủ dạng `'user'@'localhost'` hoặc `'user'@'%'`; dùng `IDENTIFIED BY '...'` và `SHOW GRANTS FOR ...;`.",
          "PostgreSQL: Thống nhất User và Role (Role có quyền `LOGIN` chính là User); hỗ trợ thêm **Row Level Security (RLS)** phân quyền tới từng dòng dữ liệu (cốt lõi của Supabase!)."
        ],
        "parts": [
          {
            "token": "CREATE ROLE role_bao_cao;",
            "desc": "Tạo nhóm vai trò theo chức năng (RBAC – Role-Based Access Control) để quản lý tập trung hàng trăm tài khoản."
          },
          {
            "token": "GRANT SELECT ON ... TO ...",
            "desc": "Chỉ cấp duy nhất quyền đọc SELECT, chặn tuyệt đối INSERT/UPDATE/DELETE/DROP."
          },
          {
            "token": "REVOKE ... FROM ...",
            "desc": "Thu hồi quyền ngay lập tức khi thay đổi vai trò."
          }
        ],
        "example": {
          "desc": "Áp dụng kỹ thuật bảo vệ cột nhạy cảm bằng VIEW (chạy thực tế ngay trên SQLite/SQL Lab):",
          "sql": "CREATE VIEW IF NOT EXISTS v_nv_cong_khai AS SELECT ma_nv, ho_ten, chuc_vu, ma_pb FROM nhan_vien; SELECT * FROM v_nv_cong_khai ORDER BY ma_nv LIMIT 5;"
        },
        "expectedOutput": {
          "cols": [
            "ma_nv",
            "ho_ten",
            "chuc_vu",
            "ma_pb"
          ],
          "rows": [
            [
              1,
              "Nguyễn Hoàng Nam",
              "Giám đốc",
              "PB01"
            ],
            [
              2,
              "Trần Minh Châu",
              "Trưởng phòng Kỹ thuật",
              "PB02"
            ],
            [
              3,
              "Lê Quang Huy",
              "Trưởng phòng Kinh doanh",
              "PB03"
            ],
            [
              4,
              "Phạm Thu Trang",
              "Lập trình viên",
              "PB02"
            ],
            [
              5,
              "Vũ Anh Tuấn",
              "Kỹ sư dữ liệu",
              "PB02"
            ]
          ]
        },
        "steps": [
          "Tìm hiểu sơ đồ phân quyền vai trò (Admin / Giáo viên / Học sinh) và thử chạy lệnh `GRANT` trên SQL Lab để đọc hướng dẫn tương thích MySQL/PostgreSQL.",
          "Chọn CSDL \"5. Quản lý nhân viên\" và tạo `VIEW v_nv_cong_khai` che giấu hoàn toàn cột `luong`.",
          "Đọc kỹ sự khác nhau giữa cú pháp tài khoản MySQL (`'user'@'localhost'`) và PostgreSQL (`CREATE ROLE ... LOGIN`)."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Thiết kế ma trận phân quyền RBAC",
          "task": "Cho hệ thống Quản lý thư viện có 3 vai trò: `role_doc_gia`, `role_thu_thu`, `role_admin`. Viết các câu lệnh `GRANT` chuẩn (theo cú pháp PostgreSQL/MySQL) cấp quyền tối thiểu phù hợp trên 3 bảng `sach`, `doc_gia`, `phieu_muon`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Thu hồi quyền và rà soát lỗ hổng",
          "task": "Một tài khoản ứng dụng web chỉ dùng để hiển thị danh mục sản phẩm công khai nhưng bị cấp nhầm `GRANT ALL PRIVILEGES ON *.*`. Hãy giải thích rủi ro và viết lệnh `REVOKE` + `GRANT` lại cho an toàn."
        },
        "commonErrors": [
          {
            "err": "Cấp `GRANT ALL PRIVILEGES` cho tài khoản ứng dụng web vì \"cho tiện, đỡ phải chọn từng quyền\".",
            "fix": "Nếu ứng dụng web bị lỗi bảo mật, kẻ tấn công sẽ toàn quyền xóa sạch toàn bộ CSDL! Luôn cấp đúng quyền tối thiểu."
          },
          {
            "err": "Đưa tài khoản quản trị hoặc Service Role Key lên mã nguồn frontend (HTML/JS) trình duyệt!",
            "fix": "Mọi khóa/mật khẩu đặt ở trình duyệt đều bị công khai 100%; tài khoản quản trị CSDL chỉ được phép nằm an toàn phía máy chủ (Backend/Edge Function)."
          }
        ],
        "quiz": [
          {
            "q": "Nguyên tắc Đặc quyền Tối thiểu (Principle of Least Privilege) trong bảo mật CSDL yêu cầu điều gì?",
            "opts": [
              "Chỉ cấp cho mỗi người dùng/ứng dụng đúng những quyền ít nhất đủ để hoàn thành nhiệm vụ của họ",
              "Cấp toàn quyền Admin cho mọi nhân viên để làm việc nhanh",
              "Không cấp bất kỳ quyền nào cho ai",
              "Dùng chung 1 mật khẩu cho cả công ty"
            ],
            "ans": 0,
            "exp": "Giới hạn quyền giúp giảm tối đa thiệt hại khi xảy ra sai sót hoặc bị lộ tài khoản."
          },
          {
            "q": "Hai câu lệnh cốt lõi của nhóm DCL (Data Control Language) để cấp quyền và thu hồi quyền là gì?",
            "opts": [
              "`GRANT` và `REVOKE`",
              "`COMMIT` và `ROLLBACK`",
              "`CREATE` và `DROP`",
              "`INSERT` và `DELETE`"
            ],
            "ans": 0,
            "exp": "GRANT cấp quyền (TO); REVOKE thu hồi quyền (FROM)."
          },
          {
            "q": "Trong câu lệnh `REVOKE DELETE ON hoc_sinh FROM gv_baocao;`, từ khóa giới từ đi kèm `REVOKE` là gì?",
            "opts": [
              "FROM (còn đi kèm `GRANT` là `TO`)",
              "TO",
              "INTO",
              "BY"
            ],
            "ans": 0,
            "exp": "Nhớ cặp đôi chuẩn: `GRANT ... TO ...` và `REVOKE ... FROM ...`."
          },
          {
            "q": "Vì sao nên tạo **Role (Vai trò)** như `role_thu_thu` rồi gán quyền cho Role thay vì cấp quyền lẻ tẻ cho từng cá nhân?",
            "opts": [
              "Dễ quản lý tập trung (RBAC): khi quy định đổi chỉ cần sửa quyền của Role 1 lần, mọi nhân sự thuộc Role đó tự động cập nhật đồng bộ",
              "Vì SQL cấm cấp quyền cho cá nhân",
              "Để tăng tốc độ câu lệnh SELECT",
              "Để bỏ qua mật khẩu"
            ],
            "ans": 0,
            "exp": "Role-Based Access Control (RBAC) là chuẩn quản trị quyền doanh nghiệp."
          },
          {
            "q": "Tại sao SQLite không hỗ trợ lệnh `CREATE USER`, `GRANT` và `REVOKE`?",
            "opts": [
              "Vì SQLite là CSDL nhúng lưu trên 1 tệp cục bộ không có máy chủ đa người dùng quản lý tài khoản",
              "Vì SQLite không có bảo mật",
              "Vì SQLite chỉ hỗ trợ bảng 1 cột",
              "Vì SQLite mới ra đời năm ngoái"
            ],
            "ans": 0,
            "exp": "SQLite sử dụng cơ chế phân quyền tệp của hệ điều hành và tầng ứng dụng."
          },
          {
            "q": "Trong MySQL, cú pháp tài khoản `'bao_cao'@'localhost'` có ý nghĩa gì?",
            "opts": [
              "Tài khoản `bao_cao` CHỈ được phép đăng nhập cục bộ từ chính máy chủ cài MySQL, chặn đăng nhập từ xa qua mạng",
              "Tài khoản đăng nhập được từ mọi máy trên thế giới",
              "Tài khoản chỉ đọc được bảng tên localhost",
              "Tài khoản không cần mật khẩu"
            ],
            "ans": 0,
            "exp": "Ràng buộc host (`localhost` hoặc IP cụ thể) thu hẹp đáng kể bề mặt tấn công mạng."
          },
          {
            "q": "Nhân viên kế toán chỉ cần xem doanh thu và xuất báo cáo từ bảng `don_hang`, KHÔNG được sửa hay xóa dữ liệu. Ta nên cấp quyền nào?",
            "opts": [
              "GRANT SELECT ON don_hang TO role_ke_toan;",
              "GRANT ALL PRIVILEGES ON don_hang TO role_ke_toan;",
              "GRANT DELETE, DROP ON don_hang TO role_ke_toan;",
              "GRANT UPDATE ON don_hang TO role_ke_toan;"
            ],
            "ans": 0,
            "exp": "Chỉ cấp quyền đọc `SELECT` là đủ và an toàn nhất."
          },
          {
            "q": "Tài khoản ứng dụng web thông thường có nên được cấp quyền `DROP TABLE` hoặc `ALTER TABLE` không?",
            "opts": [
              "Tuyệt đối KHÔNG! Quyền thay đổi cấu trúc (DDL) chỉ dành cho tài khoản triển khai/migration riêng biệt",
              "Có, luôn phải cấp để chạy web",
              "Nên cấp cho mọi khách vãng lai",
              "Tùy sở thích"
            ],
            "ans": 0,
            "exp": "Tách biệt tài khoản chạy ứng dụng (chỉ SELECT/INSERT/UPDATE/DELETE cần thiết) với tài khoản quản trị DDL."
          },
          {
            "q": "Để kiểm tra danh sách toàn bộ quyền hiện đang cấp cho một tài khoản trên MySQL, ta dùng lệnh nào?",
            "opts": [
              "SHOW GRANTS FOR 'user'@'localhost';",
              "LIST RIGHTS;",
              "SELECT PASSWORD FROM USER;",
              "CHECK ACCESS;"
            ],
            "ans": 0,
            "exp": "SHOW GRANTS giúp quản trị viên rà soát (audit) quyền định kỳ dễ dàng."
          },
          {
            "q": "Tại sao tuyệt đối KHÔNG ĐƯỢC nhúng mật khẩu quản trị CSDL hoặc Service Role Key vào tệp HTML/JavaScript chạy trên trình duyệt?",
            "opts": [
              "Bất kỳ ai mở DevTools (F12) của trình duyệt đều đọc được ngay lập tức và chiếm toàn quyền CSDL!",
              "Vì JavaScript không lưu được chuỗi dài",
              "Vì làm chậm CSS",
              "Vì trình duyệt tự xóa mất"
            ],
            "ans": 0,
            "exp": "Mọi bí mật máy chủ chỉ được lưu ở biến môi trường Backend / Edge Function."
          }
        ],
        "summary": "GRANT, REVOKE và mô hình RBAC giúp áp dụng Nguyên tắc Đặc quyền Tối thiểu trên MySQL/PostgreSQL; trên SQLite bảo mật nằm ở phân quyền tệp hệ điều hành và tầng ứng dụng."
      },
      {
        "id": 48,
        "title": "Bài 48. SQL Injection và các biện pháp phòng chống",
        "simId": "sim-security",
        "dbId": "school",
        "objectives": [
          "Hiểu rõ bản chất lỗ hổng **SQL Injection (SQLi)**: xảy ra khi lập trình viên **ghép chuỗi trực tiếp** dữ liệu người dùng nhập vào câu lệnh SQL.",
          "Phân biệt trực quan cơ chế **Truy vấn ghép chuỗi không an toàn** với **Truy vấn tham số hóa (Parameterized Query / Prepared Statement)**.",
          "Nắm vững 4 lớp phòng thủ chuẩn OWASP để viết mã truy vấn CSDL an toàn tuyệt đối (chỉ học phòng thủ trên dữ liệu giả lập cô lập!)."
        ],
        "coreTheory": [
          "**SQL Injection (SQLi)** là một trong những lỗ hổng bảo mật web nguy hiểm nhất lịch sử (luôn nằm trong nhóm hàng đầu của **OWASP Top 10**). Nguyên nhân gốc rễ cực kỳ đơn giản: lập trình viên **ghép nối chuỗi trực tiếp** dữ liệu người dùng gõ vào câu lệnh SQL, ví dụ: `\"SELECT * FROM users WHERE username = '\" + input + \"'\"` — khiến ký tự đặc biệt (`'`, `--`, `OR`) trong dữ liệu người dùng bị bộ máy SQL hiểu nhầm thành **mã lệnh SQL thực thi**!",
          "**Biện pháp phòng chống số 1 (Triệt để 100%)**: Luôn sử dụng **Truy vấn tham số hóa (Parameterized Query / Prepared Statement)** với dấu giữ chỗ `?` (SQLite/MySQL) hoặc `$1, $2` (PostgreSQL)! Khi dùng Prepared Statement, bộ máy CSDL **biên dịch khung cấu trúc câu lệnh SQL TRƯỚC**, sau đó mới truyền dữ liệu người dùng vào như **giá trị thuần túy (literal data)** — dữ liệu KHÔNG BAO GIỜ có thể biến thành câu lệnh SQL dù người dùng nhập bất cứ ký tự đặc biệt nào!",
          "**Các lớp phòng thủ chiều sâu (Defense in Depth)**: (1) Bắt buộc dùng Parameterized Query / ORM chuẩn cho mọi truy vấn; (2) Kiểm tra định dạng đầu vào (Allow-list validation, đặc biệt với tên cột `ORDER BY` không thể tham số hóa); (3) Áp dụng Nguyên tắc Đặc quyền Tối thiểu (`GRANT`); (4) Không hiển thị nguyên văn thông báo lỗi SQL kỹ thuật ra giao diện người dùng cuối!"
        ],
        "syntax": "-- ❌ KHÔNG AN TOÀN (Ghép chuỗi trực tiếp trong mã ứng dụng):\n-- sql = \"SELECT * FROM hoc_sinh WHERE ho_ten = '\" + userInput + \"'\";\n\n-- ✅ AN TOÀN TUYỆT ĐỐI (Parameterized Query / Prepared Statement):\n-- SQLite / MySQL dùng dấu ?:\nSELECT ma_hs, ho_ten, ma_lop FROM hoc_sinh WHERE ho_ten = ?;\n-- PostgreSQL dùng $1:\nSELECT ma_hs, ho_ten, ma_lop FROM hoc_sinh WHERE ho_ten = $1;",
        "dialectNotes": [
          "SQLite & MySQL: Ký hiệu tham số giữ chỗ là `?` (hoặc tham số có tên `:ten_tham_so` trên SQLite).",
          "PostgreSQL: Ký hiệu tham số giữ chỗ là `$1, $2, ...`.",
          "Lưu ý đạo đức & an toàn: Kiến thức SQL Injection chỉ phục vụ mục đích học tập phòng thủ và kiểm thử bảo mật hợp pháp trên hệ thống giả lập cô lập của riêng bạn!"
        ],
        "parts": [
          {
            "token": "WHERE ho_ten = ?",
            "desc": "Dấu giữ chỗ tách biệt hoàn toàn Cấu trúc lệnh SQL (Code) khỏi Dữ liệu người dùng (Data)."
          },
          {
            "token": "Prepared Statement",
            "desc": "Biên dịch khung truy vấn cố định trước khi gắn giá trị tham số."
          },
          {
            "token": "Allow-list tên cột",
            "desc": "Khi người dùng chọn cột sắp xếp động, kiểm tra nằm trong danh sách cho phép `['ho_ten', 'diem_tb']` thay vì ghép chuỗi tự do."
          }
        ],
        "example": {
          "desc": "Quan sát trên mô phỏng Bảo mật SQL bên dưới (dữ liệu giả lập cô lập) cách Prepared Statement vô hiệu hóa hoàn toàn đầu vào chứa ký tự đặc biệt:",
          "sql": "SELECT ma_hs, ho_ten, ma_lop FROM hoc_sinh WHERE ma_lop = '10A1' ORDER BY ma_hs;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "ma_lop"
          ],
          "rows": [
            [
              1,
              "Trần Văn An",
              "10A1"
            ],
            [
              2,
              "Nguyễn Thị Bình",
              "10A1"
            ],
            [
              3,
              "Lê Hoàng Cường",
              "10A1"
            ]
          ]
        },
        "steps": [
          "Mở mô phỏng **Bảo mật SQL** bên dưới (chạy hoàn toàn cô lập trên dữ liệu giả lập) để so sánh song song hai chế độ: \"Ghép chuỗi (Nguy hiểm)\" vs \"Tham số hóa (An toàn)\".",
          "Quan sát cách chế độ Tham số hóa coi nguyên chuỗi nhập chứa ký tự nháy đơn là một chuỗi văn bản vô hại và trả về 0 kết quả khớp.",
          "Ghi nhớ quy tắc Allow-list khi cần sắp xếp động theo cột người dùng chọn trên giao diện."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Chuyển đổi truy vấn sang Parameterized Query",
          "task": "Cho đoạn mã ghép chuỗi không an toàn: `\"SELECT * FROM san_pham WHERE nhom_sp = '\" + nhom + \"' AND don_gia <= \" + maxGia`. Hãy viết lại thành truy vấn tham số hóa chuẩn cho cả SQLite/MySQL (`?`) và PostgreSQL (`$1, $2`)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Phòng thủ cho ORDER BY động",
          "task": "Vì sao dấu `?` không thể dùng để thay cho TÊN CỘT trong `ORDER BY ?`? Hãy thiết kế cách kiểm tra bằng danh sách cho phép (Allow-list) an toàn bằng giả mã/JavaScript."
        },
        "commonErrors": [
          {
            "err": "Chỉ dùng hàm thay thế thủ công (blacklist xóa chữ `OR` hay `--`) thay vì dùng Parameterized Query.",
            "fix": "Lọc danh sách đen thủ công rất dễ bị bỏ sót biến thể; **Parameterized Query / Prepared Statement** là giải pháp gốc rễ và chắc chắn nhất."
          },
          {
            "err": "Dùng Parameterized Query cho `WHERE`, nhưng lại ghép thẳng chuỗi `req.query.sort` vào mệnh đề `ORDER BY`!",
            "fix": "Tên bảng, tên cột và hướng `ASC/DESC` không truyền qua `?` được — phải đối chiếu chặt với một **Allow-list** cố định viết sẵn trong mã nguồn!"
          }
        ],
        "quiz": [
          {
            "q": "Nguyên nhân gốc rễ sinh ra lỗ hổng SQL Injection là gì?",
            "opts": [
              "Ghép nối chuỗi trực tiếp dữ liệu đầu vào từ người dùng vào câu lệnh SQL, làm lẫn lộn giữa mã lệnh và dữ liệu",
              "Sử dụng quá nhiều bảng trong CSDL",
              "Dùng khóa ngoại liên kết bảng",
              "Dùng mệnh đề ORDER BY"
            ],
            "ans": 0,
            "exp": "Khi không tách biệt Code và Data, dữ liệu người dùng có thể thay đổi cấu trúc câu lệnh SQL."
          },
          {
            "q": "Biện pháp phòng chống SQL Injection hiệu quả và chuẩn mực NHẤT theo khuyến nghị của OWASP là gì?",
            "opts": [
              "Sử dụng Truy vấn tham số hóa (Parameterized Query / Prepared Statement)",
              "Chỉ ẩn ô tìm kiếm đi",
              "Tự viết hàm xóa vài từ khóa bằng regex",
              "Đổi tên tất cả các bảng sang tiếng Anh"
            ],
            "ans": 0,
            "exp": "Prepared Statement biên dịch cấu trúc SQL trước nên tham số đầu vào không bao giờ được thực thi như mã SQL."
          },
          {
            "q": "Ký hiệu giữ chỗ (placeholder) tiêu chuẩn cho Parameterized Query trong SQLite/MySQL và PostgreSQL lần lượt là gì?",
            "opts": [
              "`?` (SQLite/MySQL) và `$1, $2, ...` (PostgreSQL)",
              "`#` và `@`",
              "`%` và `&`",
              "`*` và `!`"
            ],
            "ans": 0,
            "exp": "Dùng đúng placeholder của driver CSDL đảm bảo tham số được truyền an toàn ở tầng giao thức."
          },
          {
            "q": "Khi dùng Prepared Statement `SELECT * FROM users WHERE username = ?` và người dùng nhập chuỗi chứa dấu nháy đơn đặc biệt, bộ máy CSDL xử lý chuỗi đó như thế nào?",
            "opts": [
              "Coi toàn bộ chuỗi đó đơn thuần là một GIÁ TRỊ VĂN BẢN cần so khớp với cột `username`, không thực thi bất kỳ từ khóa SQL nào bên trong",
              "Vẫn thực thi lệnh SQL ẩn bên trong",
              "Xóa bảng `users`",
              "Tự động đăng nhập thành công"
            ],
            "ans": 0,
            "exp": "Dữ liệu tham số hóa hoàn toàn vô hại trước cấu trúc lệnh SQL đã biên dịch."
          },
          {
            "q": "Vì sao KHÔNG THỂ dùng dấu giữ chỗ `?` cho tên cột trong `ORDER BY ?`, và cách làm an toàn là gì?",
            "opts": [
              "Vì placeholder chỉ đại diện cho giá trị dữ liệu chứ không phải định danh cột; phải kiểm tra đầu vào bằng danh sách cho phép cứng (Allow-list)",
              "Vì ORDER BY không bao giờ bị SQL Injection",
              "Chỉ cần bọc tên cột trong dấu nháy đơn",
              "Cấm hoàn toàn người dùng sắp xếp"
            ],
            "ans": 0,
            "exp": "Allow-list (ví dụ ánh xạ `'price' → 'don_gia'`) chặn đứng 100% chèn mã vào tên cột/hướng sắp xếp."
          },
          {
            "q": "Tại sao không nên hiển thị nguyên văn thông báo lỗi chi tiết của hệ quản trị CSDL ra trang web công khai cho người dùng cuối?",
            "opts": [
              "Vì thông báo lỗi kỹ thuật có thể tiết lộ tên bảng, tên cột và phiên bản DBMS cho kẻ xấu dò tìm lỗ hổng",
              "Vì chữ tiếng Anh quá dài",
              "Vì trình duyệt không hiển thị được",
              "Vì làm chậm CSS"
            ],
            "ans": 0,
            "exp": "Ghi log lỗi chi tiết ở phía máy chủ cho kỹ sư xem, còn trình duyệt chỉ hiện thông báo chung thân thiện."
          },
          {
            "q": "Nguyên tắc Đặc quyền Tối thiểu (`GRANT`) đóng vai trò gì trong phòng thủ SQL Injection?",
            "opts": [
              "Là lớp phòng thủ thứ hai (Defense in Depth): hạn chế tối đa thiệt hại nếu chẳng may một điểm trong ứng dụng bị lỗi",
              "Thay thế hoàn toàn Prepared Statement",
              "Không liên quan gì đến bảo mật",
              "Tự động sửa câu lệnh SQL sai"
            ],
            "ans": 0,
            "exp": "Kết hợp nhiều lớp bảo vệ (Prepared Statement + Validation + Least Privilege) tạo hệ thống vững chắc."
          },
          {
            "q": "Khi lập trình ứng dụng web dùng thư viện ORM (như Prisma, Sequelize, SQLAlchemy), ta cần lưu ý điều gì về SQL Injection?",
            "opts": [
              "Các hàm truy vấn chuẩn của ORM tự động tham số hóa rất an toàn, nhưng nếu gọi hàm chạy SQL thô (`raw SQL`) mà ghép chuỗi vẫn bị SQL Injection như thường!",
              "Dùng ORM là miễn nhiễm 100% kể cả khi ghép chuỗi raw SQL",
              "ORM không kết nối được với PostgreSQL",
              "ORM làm mất khóa chính"
            ],
            "ans": 0,
            "exp": "Dù dùng ORM, bất kỳ câu raw SQL nào cũng vẫn phải truyền tham số qua bind parameters."
          },
          {
            "q": "Hành động thử nghiệm kiểm tra SQL Injection chỉ được phép thực hiện trong phạm vi nào?",
            "opts": [
              "Chỉ trên môi trường học tập giả lập cô lập hoặc hệ thống của chính mình / có văn bản ủy quyền kiểm thử hợp pháp",
              "Trên bất kỳ website công khai nào để \"thử cho biết\"",
              "Trên trang web trường học khi chưa được phép",
              "Mọi nơi trên Internet"
            ],
            "ans": 0,
            "exp": "Kiểm thử trái phép trên hệ thống người khác là hành vi vi phạm pháp luật và đạo đức nghề nghiệp!"
          },
          {
            "q": "Đoạn mã nào sau đây là AN TOÀN khi tìm kiếm sản phẩm có tên chứa từ khóa `keyword` bằng `LIKE`?",
            "opts": [
              "Dùng Prepared Statement `WHERE ten_sp LIKE ?` và truyền giá trị tham số là `\"%\" + keyword + \"%\"`",
              "Ghép chuỗi `\"WHERE ten_sp LIKE '%\" + keyword + \"%'\"`",
              "Ghép chuỗi không cần dấu nháy",
              "Chỉ lọc ở phía trình duyệt bằng CSS"
            ],
            "ans": 0,
            "exp": "Nối ký tự `%` vào GIÁ TRỊ tham số rồi truyền qua `?` vừa giữ nguyên sức mạnh LIKE vừa chống SQLi 100%."
          }
        ],
        "summary": "Tách biệt tuyệt đối Mã lệnh (SQL) và Dữ liệu (Input) bằng Parameterized Query / Prepared Statement cùng Allow-list là bức tường thép chống SQL Injection."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 12 – Giao dịch và Bảo mật",
      "questions": [
        {
          "q": "Bốn chữ cái trong nguyên tắc **ACID** của giao dịch CSDL đại diện cho những tính chất nào?",
          "opts": [
            "Atomicity, Consistency, Isolation, Durability",
            "Access, Control, Index, Data",
            "Alter, Create, Insert, Delete",
            "Auto, Commit, Isolate, Drop"
          ],
          "ans": 0,
          "exp": "Nguyên tử – Nhất quán – Cô lập – Bền vững."
        },
        {
          "q": "Lệnh nào dùng để hoàn tác RIÊNG phần thao tác chạy sau một điểm lưu trung gian mà vẫn giữ nguyên các bước trước đó trong giao dịch?",
          "opts": [
            "ROLLBACK TO SAVEPOINT ten_diem;",
            "ROLLBACK;",
            "COMMIT SAVEPOINT;",
            "UNDO LAST;"
          ],
          "ans": 0,
          "exp": "SAVEPOINT cho phép hoàn tác cục bộ trong một giao dịch lớn."
        },
        {
          "q": "Cặp từ khóa DCL dùng để cấp quyền và thu hồi quyền trên MySQL/PostgreSQL là gì?",
          "opts": [
            "GRANT ... TO ... và REVOKE ... FROM ...",
            "ALLOW và DENY",
            "OPEN và CLOSE",
            "ADD và REMOVE"
          ],
          "ans": 0,
          "exp": "Chuẩn DCL phân quyền trên máy chủ CSDL."
        },
        {
          "q": "Biện pháp gốc rễ và hiệu quả nhất để phòng chống lỗ hổng SQL Injection là gì?",
          "opts": [
            "Sử dụng Parameterized Query / Prepared Statement để tách biệt hoàn toàn mã SQL khỏi dữ liệu đầu vào",
            "Ẩn thanh tìm kiếm",
            "Xóa khóa ngoại",
            "Dùng mật khẩu dài hơn"
          ],
          "ans": 0,
          "exp": "Prepared Statement đảm bảo dữ liệu người dùng không bao giờ bị thực thi như mã lệnh SQL."
        },
        {
          "q": "Trên SQLite (môi trường SQL Lab), câu lệnh nào sau đây chạy THẬT được, còn câu lệnh nào chỉ thuộc MySQL/PostgreSQL Server?",
          "opts": [
            "`BEGIN TRANSACTION / COMMIT / ROLLBACK / SAVEPOINT` chạy thật trên SQLite; `CREATE USER / GRANT / REVOKE` chỉ thuộc MySQL/PostgreSQL Server",
            "Cả hai đều không chạy trên SQLite",
            "GRANT chạy thật trên SQLite còn ROLLBACK thì không",
            "Cả hai đều chỉ chạy trên trình duyệt"
          ],
          "ans": 0,
          "exp": "SQLite hỗ trợ đầy đủ ACID Transaction nhưng không có quản trị tài khoản đa người dùng qua mạng."
        }
      ]
    }
  },
  {
    "id": 13,
    "title": "Chương 13. Quản trị cơ sở dữ liệu",
    "desc": "Làm quen MySQL & HeidiSQL, quản trị trực quan bằng GUI, sao lưu/phục hồi/nhập xuất dữ liệu và bảo mật PostgreSQL/Supabase với RLS.",
    "lessons": [
      {
        "id": 49,
        "title": "Bài 49. Làm quen với MySQL và HeidiSQL",
        "simId": "sim-table-designer",
        "dbId": "sales",
        "objectives": [
          "Hiểu kiến trúc kết nối giữa **MySQL Server** (dịch vụ chạy nền ở cổng `3306`) và công cụ quản trị đồ họa **HeidiSQL** (bám sát chương trình Tin học 11 THPT).",
          "Nắm được 4 thông số kết nối cốt lõi: Hostname/IP (`127.0.0.1`), Port (`3306`), User và Password.",
          "Phân biệt các công cụ làm việc với MySQL phổ biến (HeidiSQL, MySQL Workbench, DBeaver, phpMyAdmin) và vai trò thực hành trực tuyến của SQL Lab."
        ],
        "coreTheory": [
          "Trong chương trình Tin học THPT và thực tế phát triển web, **MySQL** (hoặc nhánh mã nguồn mở **MariaDB**) là hệ quản trị CSDL quan hệ Client–Server phổ biến hàng đầu thế giới. Bản thân MySQL Server là một **dịch vụ chạy nền** lắng nghe kết nối trên cổng mạng mặc định **`3306`** (địa chỉ máy cục bộ là `127.0.0.1` hoặc `localhost`).",
          "**HeidiSQL** là phần mềm khách (Client) mã nguồn mở cực nhẹ trên Windows giúp kết nối vào MySQL/MariaDB/PostgreSQL/SQLite qua giao diện trực quan: cột bên trái là **Cây CSDL & Bảng**, phần giữa có các thẻ **Bảng (Table Designer)**, **Dữ liệu (Data Grid)** và **Truy vấn (Query Tab)** — bạn sẽ thấy **SQL Lab của CodeHub được thiết kế cùng bố cục chuyên nghiệp như HeidiSQL** để học sinh làm quen ngay trên trình duyệt mà không cần cài đặt phức tạp!",
          "Các lưu ý đặc trưng khi chuyển câu lệnh từ SQLite (SQL Lab) sang MySQL/HeidiSQL: dùng `AUTO_INCREMENT` thay `AUTOINCREMENT`, dùng `VARCHAR(n)` và `INT`/`DECIMAL(12,2)`, chọn bộ mã **`utf8mb4`** để lưu trọn vẹn tiếng Việt có dấu và emoji, và chọn Engine **`InnoDB`** để bật khóa ngoại + Transaction ACID!"
        ],
        "syntax": "-- [Cú pháp tạo CSDL và Bảng chuẩn trên MySQL / HeidiSQL]\nCREATE DATABASE IF NOT EXISTS quan_ly_ban_hang\n  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\nUSE quan_ly_ban_hang;\n\nCREATE TABLE khach_hang (\n  ma_kh INT AUTO_INCREMENT PRIMARY KEY,\n  ho_ten VARCHAR(100) NOT NULL,\n  email VARCHAR(120) UNIQUE\n) ENGINE=InnoDB;",
        "dialectNotes": [
          "MySQL / HeidiSQL: Bắt buộc chọn CSDL bằng `USE ten_csdl;`, dùng `INT AUTO_INCREMENT`, `CHARACTER SET utf8mb4` và `ENGINE=InnoDB`.",
          "SQLite (SQL Lab): Không dùng `CREATE DATABASE` hay `USE` (mỗi tệp `.sqlite` chính là 1 CSDL hoàn chỉnh); dùng `INTEGER PRIMARY KEY AUTOINCREMENT` và mặc định UTF-8."
        ],
        "parts": [
          {
            "token": "CHARACTER SET utf8mb4",
            "desc": "Bộ mã chuẩn UTF-8 đầy đủ trên MySQL giúp lưu tiếng Việt có dấu không bao giờ lỗi font."
          },
          {
            "token": "USE quan_ly_ban_hang;",
            "desc": "Chuyển phiên làm việc sang CSDL vừa tạo (trên MySQL/HeidiSQL)."
          },
          {
            "token": "ENGINE=InnoDB",
            "desc": "Bắt buộc dùng InnoDB để hỗ trợ khóa ngoại và giao dịch ACID."
          }
        ],
        "example": {
          "desc": "Kiểm tra bảng tương đương trên SQL Lab (SQLite) bằng truy vấn danh mục cột `PRAGMA table_info`:",
          "sql": "PRAGMA table_info(khach_hang);"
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
              "ma_kh",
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
              "thanh_pho",
              "TEXT",
              0,
              null,
              0
            ],
            [
              3,
              "hang_tv",
              "TEXT",
              0,
              "'Thường'",
              0
            ]
          ]
        },
        "steps": [
          "Quan sát giao diện 3 vùng của SQL Lab (Cây bảng bên trái – Trình soạn thảo SQL ở giữa – Bảng kết quả bên dưới) tương đồng hoàn toàn với HeidiSQL.",
          "Chạy `PRAGMA table_info(khach_hang);` trong SQL Lab (tương đương lệnh `DESCRIBE khach_hang;` trong MySQL!).",
          "Mở ERD Designer trong SQL Lab, chuyển bộ sinh mã SQL sang chế độ **MySQL** để xem hệ thống tự động sinh `INT AUTO_INCREMENT`, `VARCHAR` và `ENGINE=InnoDB` chuẩn xác!"
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Chuyển đổi lệnh CREATE TABLE sang MySQL",
          "task": "Mở ERD Designer trong SQL Lab, tải một mẫu ERD bất kỳ rồi chuyển bộ sinh mã lần lượt giữa 3 hệ quản trị SQLite → MySQL → PostgreSQL và ghi chú 3 điểm khác nhau chính."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Chuẩn bị script khởi tạo MySQL/HeidiSQL",
          "task": "Viết hoàn chỉnh đoạn script MySQL tạo CSDL `thu_vien_truong` (`utf8mb4`), bảng `sach` và bảng `doc_gia` có khóa chính `AUTO_INCREMENT` và `ENGINE=InnoDB`."
        },
        "commonErrors": [
          {
            "err": "Quên chạy lệnh `USE ten_csdl;` trong HeidiSQL/MySQL dẫn đến lỗi `No database selected` (Error 1046).",
            "fix": "Click chọn tên CSDL ở cây bên trái HeidiSQL hoặc viết `USE ten_csdl;` ở đầu tab Truy vấn."
          },
          {
            "err": "Chọn bộ mã `latin1` cũ khi tạo CSDL trên MySQL khiến chữ tiếng Việt biến thành dấu hỏi `???`!",
            "fix": "Luôn chọn **`utf8mb4`** (`utf8mb4_unicode_ci`) ngay từ lúc tạo CSDL."
          }
        ],
        "quiz": [
          {
            "q": "Cổng mạng (Port) mặc định của máy chủ MySQL / MariaDB là bao nhiêu?",
            "opts": [
              "3306",
              "5432",
              "80",
              "1433"
            ],
            "ans": 0,
            "exp": "MySQL dùng cổng 3306; PostgreSQL dùng 5432; SQL Server dùng 1433."
          },
          {
            "q": "Trong bộ đôi MySQL và HeidiSQL, vai trò chính xác của HeidiSQL là gì?",
            "opts": [
              "Phần mềm khách có giao diện đồ họa (GUI Client) kết nối đến MySQL Server để quản trị và chạy truy vấn dễ dàng",
              "Là hệ điều hành thay thế Windows",
              "Là chính hệ quản trị lưu trữ dữ liệu trên đĩa",
              "Là ngôn ngữ lập trình thay thế SQL"
            ],
            "ans": 0,
            "exp": "HeidiSQL là công cụ giao diện khách (Client), còn MySQL mới là máy chủ CSDL (Server)."
          },
          {
            "q": "Để lưu trữ hoàn hảo tiếng Việt có dấu và biểu tượng cảm xúc trên MySQL, cần chọn bộ mã ký tự (Character Set) nào?",
            "opts": [
              "utf8mb4",
              "latin1",
              "ascii",
              "cp1252"
            ],
            "ans": 0,
            "exp": "utf8mb4 hỗ trợ đầy đủ 4-byte Unicode trên MySQL."
          },
          {
            "q": "Lỗi `Error 1046: No database selected` khi chạy `CREATE TABLE` trên MySQL xảy ra do nguyên nhân nào?",
            "opts": [
              "Chưa chọn CSDL đích đang làm việc (quên chạy `USE ten_csdl;` hoặc chưa chọn CSDL ở cây thư mục)",
              "Sai tên cột",
              "Thiếu khóa chính",
              "Mật khẩu sai"
            ],
            "ans": 0,
            "exp": "Một máy chủ MySQL chứa nhiều Database nên phải chỉ định rõ đang thao tác trên CSDL nào."
          },
          {
            "q": "Trong MySQL, lệnh nào tương đương với `PRAGMA table_info(ten_bang);` của SQLite để xem cấu trúc các cột của bảng?",
            "opts": [
              "DESCRIBE ten_bang; (hoặc DESC ten_bang;)",
              "INFO TABLE ten_bang;",
              "PRINT SCHEMA ten_bang;",
              "SHOW ROWS ten_bang;"
            ],
            "ans": 0,
            "exp": "DESCRIBE / SHOW COLUMNS hiển thị tên cột, kiểu dữ liệu, NULL, khóa và giá trị mặc định trên MySQL."
          },
          {
            "q": "Từ khóa tạo khóa chính số nguyên tự tăng trên MySQL là gì?",
            "opts": [
              "AUTO_INCREMENT",
              "AUTOINCREMENT",
              "SERIAL",
              "IDENTITY_AUTO"
            ],
            "ans": 0,
            "exp": "MySQL dùng `AUTO_INCREMENT` (có dấu gạch dưới); SQLite dùng `AUTOINCREMENT`; PostgreSQL dùng `SERIAL` hoặc `GENERATED ALWAYS AS IDENTITY`."
          },
          {
            "q": "Địa chỉ IP mặc định `127.0.0.1` (hoặc `localhost`) khi khai báo kết nối trong HeidiSQL mang ý nghĩa gì?",
            "opts": [
              "Kết nối tới máy chủ MySQL đang chạy ngay trên chính máy tính cá nhân hiện tại",
              "Kết nối tới máy chủ đặt ở nước ngoài",
              "Địa chỉ website Google",
              "Địa chỉ không hợp lệ"
            ],
            "ans": 0,
            "exp": "127.0.0.1 là địa chỉ loopback trỏ về chính máy cục bộ."
          },
          {
            "q": "Trên HeidiSQL, phím tắt mặc định để chạy nhanh câu lệnh SQL trong tab Truy vấn (Query) là gì?",
            "opts": [
              "F9 (và trên SQL Lab của CodeHub hỗ trợ Ctrl + Enter tiện lợi cho mọi hệ điều hành)",
              "Alt + F4",
              "Ctrl + P",
              "Esc"
            ],
            "ans": 0,
            "exp": "Biết phím tắt thực thi nhanh giúp tăng gấp đôi tốc độ thực hành SQL."
          },
          {
            "q": "Khi dùng MySQL để lưu dữ liệu có Khóa ngoại và Giao dịch ACID, bắt buộc phải chọn Engine nào?",
            "opts": [
              "InnoDB",
              "MyISAM",
              "ARCHIVE",
              "BLACKHOLE"
            ],
            "ans": 0,
            "exp": "MyISAM không kiểm tra khóa ngoại và không hỗ trợ Transaction."
          },
          {
            "q": "Nếu một người dùng chỉ mở trang web trên trình duyệt mà chưa cài MySQL hay HeidiSQL, công cụ nào của CodeHub cho phép thực hành SQL thực tế ngay lập tức?",
            "opts": [
              "SQL Lab (chạy SQLite 3.45.2 WASM cục bộ trong trình duyệt + ERD Designer xuất mã MySQL/PostgreSQL/SQLite)",
              "Notepad",
              "Máy tính bỏ túi",
              "Trình xem ảnh"
            ],
            "ans": 0,
            "exp": "SQL Lab giúp học sinh thực hành trực tiếp trên cả máy tính lẫn máy tính bảng mà không cần cài đặt server."
          }
        ],
        "summary": "MySQL là máy chủ CSDL Client–Server cổng 3306 và HeidiSQL là giao diện quản trị trực quan cực gọn; nắm vững `utf8mb4`, `InnoDB`, `AUTO_INCREMENT` và `USE` giúp làm chủ cả thực hành THPT lẫn dự án web."
      },
      {
        "id": 50,
        "title": "Bài 50. Quản trị cơ sở dữ liệu bằng giao diện đồ họa",
        "simId": "sim-erd",
        "dbId": "library",
        "objectives": [
          "Sử dụng thành thạo các thao tác quản trị bằng giao diện đồ họa (GUI): duyệt cây schema, xem cấu trúc cột/PK/FK, lọc/sắp xếp lưới dữ liệu và thiết kế bảng trực quan.",
          "Hiểu mối liên hệ 1–1 giữa thao tác nhấp chuột trên GUI và câu lệnh SQL thực sự được sinh ra phía sau.",
          "Thực hành thiết kế sơ đồ bảng hoàn chỉnh trên **ERD Designer** của CodeHub rồi đẩy trực tiếp vào SQL Lab để chạy thử."
        ],
        "coreTheory": [
          "Các công cụ GUI hiện đại (như **HeidiSQL, DBeaver, pgAdmin, TablePlus** và **SQL Lab + ERD Designer của CodeHub**) giúp quản trị viên nhìn tổng quan hàng chục bảng, mối quan hệ khóa ngoại và dữ liệu nhanh gấp nhiều lần so với gõ lệnh trần trên màn hình đen.",
          "Tuy nhiên, một nguyên tắc vàng mà mọi kỹ sư dữ liệu đều hiểu: **đằng sau MỌI cú nhấp chuột trên GUI đều là một câu lệnh SQL thật**! Khi bạn thêm một cột mới trên giao diện Table Designer, công cụ GUI thực chất tự động sinh và chạy câu lệnh `ALTER TABLE ... ADD COLUMN ...` ở phía sau (HeidiSQL thậm chí hiển thị trực tiếp thẻ \"CREATE code\" bên dưới để bạn kiểm tra lại trước khi bấm Lưu!).",
          "Khi nào nên dùng **GUI** và khi nào nên viết **SQL Script**? Dùng **GUI** để khám phá dữ liệu nhanh, xem sơ đồ ERD, rà soát cấu trúc bảng, xuất CSV. Dùng **SQL Script (lưu file `.sql`)** cho mọi thay đổi cấu trúc chính thức (Migration) để có thể lặp lại chính xác trên máy chủ thử nghiệm và máy chủ thật, đồng thời lưu vết lịch sử thay đổi rõ ràng!"
        ],
        "syntax": "-- Xem toàn bộ định nghĩa SQL (DDL) của mọi bảng, view, index, trigger trong SQLite\nSELECT type, name, sql\nFROM sqlite_master\nWHERE sql IS NOT NULL\nORDER BY type, name;",
        "dialectNotes": [
          "SQLite (SQL Lab): Truy vấn bảng hệ thống `sqlite_master` xem trọn vẹn mã `CREATE` của tất cả đối tượng.",
          "MySQL: Dùng `SHOW CREATE TABLE ten_bang;` hoặc xem thẻ `CREATE code` trong HeidiSQL.",
          "PostgreSQL: Dùng lệnh `\\d+ ten_bang` trong `psql` hoặc xem thẻ `SQL` trong **pgAdmin 4**."
        ],
        "parts": [
          {
            "token": "type, name, sql",
            "desc": "Hiển thị loại đối tượng (table/view/index/trigger), tên và nguyên văn câu lệnh DDL đã tạo ra nó."
          },
          {
            "token": "WHERE sql IS NOT NULL",
            "desc": "Bỏ qua các chỉ mục nội bộ tự sinh không có câu lệnh SQL tường minh."
          }
        ],
        "example": {
          "desc": "Trích xuất toàn bộ siêu dữ liệu cấu trúc (Schema) của CSDL Thư viện ngay trên SQL Lab:",
          "sql": "SELECT type, name FROM sqlite_master WHERE type IN ('table', 'index', 'view', 'trigger') ORDER BY type, name;"
        },
        "expectedOutput": {
          "cols": [
            "type",
            "name"
          ],
          "rows": [
            [
              "table",
              "doc_gia"
            ],
            [
              "table",
              "phieu_muon"
            ],
            [
              "table",
              "sach"
            ],
            [
              "table",
              "tac_gia"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab, bấm vào tên từng bảng ở cột bên trái để xem cấu trúc cột, kiểu dữ liệu, biểu tượng khóa chính (PK) và khóa ngoại (FK).",
          "Chuyển sang thẻ **ERD Designer** trong SQL Lab: kéo thả vị trí bảng, thêm một bảng mới, bấm \"Kiểm tra thiết kế (Linter)\", rồi bấm \"Sinh SQL & Nạp vào Lab\"!",
          "Chạy câu lệnh `SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL;` để xem mã DDL thực tế vừa được nạp."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Tạo bảng mới từ ERD Designer",
          "task": "Mở ERD Designer trong SQL Lab, tạo 2 bảng `nha_cung_cap(ma_ncc PK, ten_ncc)` và `vat_tu(ma_vt PK, ten_vt, ma_ncc FK)` nối quan hệ 1–n rồi nạp trực tiếp vào SQL Lab để chạy thử."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Kiểm tra chất lượng thiết kế bằng Linter",
          "task": "Trên ERD Designer, thử cố tình tạo một bảng không có Khóa chính và một khóa ngoại trỏ sai kiểu dữ liệu, sau đó bấm \"Kiểm tra thiết kế\" để xem cảnh báo Linter và sửa cho sạch."
        },
        "commonErrors": [
          {
            "err": "Sửa trực tiếp cấu trúc bảng trên máy chủ thật bằng vài cú click chuột GUI mà không lưu lại mã SQL Migration.",
            "fix": "Luôn xem và lưu lại đoạn mã SQL được GUI sinh ra thành tệp `.sql` để quản lý lịch sử và đồng bộ môi trường."
          },
          {
            "err": "Quên bấm \"Lưu\" / \"Nạp\" sau khi chỉnh sửa trên trình thiết kế bảng đồ họa.",
            "fix": "Luôn kiểm tra lại danh sách bảng ở khung Schema bên trái để xác nhận thay đổi đã được áp dụng."
          }
        ],
        "quiz": [
          {
            "q": "Khi bạn nhấp chuột thêm một cột mới trên giao diện đồ họa của HeidiSQL hoặc pgAdmin và bấm Lưu, chuyện gì thực sự diễn ra ở phía máy chủ CSDL?",
            "opts": [
              "Công cụ GUI tự động sinh và gửi câu lệnh `ALTER TABLE ... ADD COLUMN ...` sang máy chủ thực thi",
              "Công cụ GUI vẽ thêm một ô lên màn hình mà không dùng SQL",
              "Tự động xóa bảng cũ tạo bảng mới",
              "Chỉ lưu tạm trên RAM của màn hình"
            ],
            "ans": 0,
            "exp": "Mọi công cụ GUI quản trị CSDL đều giao tiếp với DBMS bằng câu lệnh SQL."
          },
          {
            "q": "Công cụ giao diện đồ họa mã nguồn mở đa nền tảng (Windows/macOS/Linux) nổi tiếng hỗ trợ kết nối cả MySQL, PostgreSQL, SQLite và hàng chục DBMS khác là gì?",
            "opts": [
              "DBeaver",
              "Paint",
              "WordPad",
              "WinRAR"
            ],
            "ans": 0,
            "exp": "DBeaver là chuẩn công nghiệp đa nền tảng, bên cạnh HeidiSQL (nhẹ trên Windows) và pgAdmin (chuyên PostgreSQL)."
          },
          {
            "q": "Trong SQLite (SQL Lab), bảng hệ thống nào lưu nguyên văn câu lệnh `CREATE TABLE`, `CREATE VIEW`, `CREATE INDEX` của toàn bộ CSDL?",
            "opts": [
              "sqlite_master",
              "mysql_users",
              "sys_files",
              "table_list"
            ],
            "ans": 0,
            "exp": "Truy vấn `sqlite_master` giúp kiểm tra nhanh toàn bộ đối tượng hiện có."
          },
          {
            "q": "Câu lệnh nào trong MySQL in ra nguyên văn lệnh `CREATE TABLE` (kèm Engine, Charset và Khóa ngoại) của một bảng?",
            "opts": [
              "SHOW CREATE TABLE ten_bang;",
              "PRINT TABLE ten_bang;",
              "SELECT CREATE FROM ten_bang;",
              "GET DDL ten_bang;"
            ],
            "ans": 0,
            "exp": "SHOW CREATE TABLE cực kỳ hữu ích khi kiểm tra cấu trúc thực tế trên MySQL."
          },
          {
            "q": "Ưu điểm lớn nhất của việc dùng **ERD Designer** trực quan trước khi gõ lệnh `CREATE TABLE` là gì?",
            "opts": [
              "Nhìn thấy rõ toàn bộ thực thể, khóa chính, khóa ngoại và quan hệ 1–1 / 1–n / n–n để phát hiện lỗi thiết kế sớm rồi tự động sinh SQL chuẩn",
              "Không cần hiểu ý nghĩa khóa chính",
              "Tự động nhập dữ liệu thật từ Internet",
              "Bỏ qua hoàn toàn chuẩn 3NF"
            ],
            "ans": 0,
            "exp": "Thiết kế trực quan giúp rà soát lỗi logic kiến trúc trước khi tốn công viết mã."
          },
          {
            "q": "Vì sao khi triển khai thay đổi cấu trúc lên hệ thống thật (Production), các đội ngũ phần mềm chuyên nghiệp ưu tiên lưu tệp SQL Migration thay vì chỉ click chuột GUI thủ công?",
            "opts": [
              "Đảm bảo thay đổi có thể kiểm duyệt (code review), lưu lịch sử phiên bản và chạy lặp lại chính xác trên nhiều môi trường",
              "Vì GUI không tạo được bảng",
              "Vì SQL Migration không cần chạy SQL",
              "Vì tệp .sql chạy nhanh hơn GUI 100 lần"
            ],
            "ans": 0,
            "exp": "SQL Migration (như Flyway, Prisma Migrate, Supabase Migrations) giúp vận hành an toàn, không quên bước."
          },
          {
            "q": "Công cụ GUI chính thức chuyên dụng cho hệ quản trị PostgreSQL có tên là gì?",
            "opts": [
              "pgAdmin",
              "HeidiPGOnly",
              "MySQL Workbench",
              "Access"
            ],
            "ans": 0,
            "exp": "pgAdmin (hiện là pgAdmin 4) là công cụ quản trị web/desktop phổ biến nhất của PostgreSQL."
          },
          {
            "q": "Trong ERD Designer của SQL Lab, chức năng \"Kiểm tra thiết kế (Linter)\" giúp phát hiện những lỗi thiết kế nào?",
            "opts": [
              "Bảng thiếu Khóa chính, bảng chưa có cột, tên bảng/cột trùng lặp hoặc khóa ngoại trỏ tới bảng/cột không tồn tại",
              "Lỗi chính tả tiếng Anh của tên người dùng",
              "Lỗi mạng Wi-Fi",
              "Lỗi card màn hình"
            ],
            "ans": 0,
            "exp": "Kiểm tra tĩnh sớm ngăn lỗi tạo bảng ngay từ bước thiết kế."
          },
          {
            "q": "Trên lưới dữ liệu (Data Grid) của công cụ quản trị GUI, thao tác sửa trực tiếp một ô rồi nhấn Enter thực chất gửi lệnh SQL nào xuống CSDL?",
            "opts": [
              "`UPDATE ten_bang SET cot = gia_tri_moi WHERE khoa_chinh = ...;`",
              "`DROP TABLE`",
              "`CREATE TABLE`",
              "`SELECT *`"
            ],
            "ans": 0,
            "exp": "Do đó bảng không có Khóa chính thường bị GUI khóa không cho sửa trực tiếp trên lưới để tránh cập nhật nhầm nhiều dòng!"
          },
          {
            "q": "Định dạng xuất sơ đồ ERD nào giữ hình ảnh vector sắc nét vô hạn dù phóng to in khổ lớn?",
            "opts": [
              "SVG (Scalable Vector Graphics)",
              "JPG nén thấp",
              "TXT",
              "MP3"
            ],
            "ans": 0,
            "exp": "ERD Designer của SQL Lab hỗ trợ xuất cả SVG vector sắc nét lẫn ảnh PNG và tệp dự án JSON."
          }
        ],
        "summary": "Công cụ GUI (HeidiSQL, DBeaver, pgAdmin, SQL Lab + ERD Designer) tăng tốc khám phá và thiết kế, trong khi đọc hiểu câu lệnh SQL sinh ra phía sau giúp bạn làm chủ hoàn toàn hệ thống."
      },
      {
        "id": 51,
        "title": "Bài 51. Sao lưu, phục hồi, nhập và xuất dữ liệu",
        "simId": "sim-table-designer",
        "dbId": "sales",
        "objectives": [
          "Hiểu tầm quan trọng sống còn của **Sao lưu (Backup)** và **Phục hồi (Restore)** theo quy tắc an toàn **3–2–1**.",
          "Phân biệt 2 hình thức sao lưu: **Logical Backup** (xuất tệp `.sql` bằng `mysqldump` / `pg_dump`) và **Physical Backup** (sao chép trực tiếp tệp nhị phân `.sqlite`).",
          "Thực hành ngay trên SQL Lab: lưu/mở tệp `.sql`, xuất/nhập tệp `.sqlite`, nhập dữ liệu từ `.csv` và xuất kết quả truy vấn sang **CSV / JSON**."
        ],
        "coreTheory": [
          "Dữ liệu là tài sản quý giá nhất của mọi tổ chức — một sự cố ổ cứng hỏng, mã độc tống tiền (ransomware) hay một lệnh `DELETE` quên `WHERE` có thể hủy hoại công sức nhiều năm nếu không có bản sao lưu! Nguyên tắc vàng trong quản trị hệ thống là **Quy tắc Backup 3–2–1**: lưu ít nhất **3 bản sao**, trên **2 loại phương tiện khác nhau**, trong đó có **1 bản đặt ngoài vị trí vật lý chính (offsite/cloud)** — và **bắt buộc phải diễn tập Restore định kỳ** (một bản backup chưa từng test phục hồi coi như chưa có backup!).",
          "Hai phương pháp sao lưu chính: **(1) Logical Backup (Tệp kịch bản `.sql`)** chứa toàn bộ lệnh `CREATE TABLE` và `INSERT INTO` (dùng công cụ `mysqldump` cho MySQL, `pg_dump` cho PostgreSQL, hoặc nút **Xuất SQL** trong SQL Lab) — đọc được bằng mắt thường, dễ chuyển đổi giữa các phiên bản; **(2) Physical Backup (Tệp nhị phân CSDL)** như sao chép trực tiếp tệp `.sqlite` — cực nhanh và giữ trọn vẹn mọi đối tượng.",
          "Trong trao đổi dữ liệu với bảng tính và ứng dụng web, hai định dạng xuất/nhập phổ biến nhất là **CSV** (ngăn cách bằng dấu phẩy, mở trực tiếp bằng Excel/Google Sheets — nhớ lưu chuẩn **UTF-8 with BOM** để Excel tiếng Việt không bị lỗi dấu!) và **JSON** (trao đổi chuẩn với API Web/JavaScript)."
        ],
        "syntax": "-- [Dòng lệnh Terminal trên máy chủ MySQL & PostgreSQL]\n-- Sao lưu MySQL ra tệp SQL:\n-- mysqldump -u root -p quan_ly_ban_hang > backup_2026.sql\n-- Phục hồi MySQL từ tệp SQL:\n-- mysql -u root -p quan_ly_ban_hang < backup_2026.sql\n\n-- Sao lưu PostgreSQL ra tệp nén tùy chỉnh:\n-- pg_dump -U postgres -Fc quan_ly_ban_hang > backup_2026.dump",
        "dialectNotes": [
          "SQLite (SQL Lab): Hỗ trợ xuất/mở trực tiếp tệp nhị phân `.sqlite`, tệp kịch bản `.sql`, xuất bảng kết quả sang `.csv` (UTF-8 BOM chuẩn tiếng Việt!) / `.json`, và nhập `.csv` thành bảng mới ngay trong trình duyệt!",
          "MySQL: Dùng `mysqldump` (backup) và `mysql < file.sql` (restore); nhập nhanh CSV bằng `LOAD DATA INFILE`.",
          "PostgreSQL: Dùng `pg_dump` / `pg_restore` và nhập/xuất CSV siêu tốc bằng lệnh `COPY`."
        ],
        "parts": [
          {
            "token": "mysqldump / pg_dump",
            "desc": "Công cụ dòng lệnh chính thức xuất toàn bộ cấu trúc và dữ liệu thành bản sao lưu."
          },
          {
            "token": "UTF-8 BOM cho CSV",
            "desc": "Thêm ký tự đầu tệp `\\uFEFF` giúp Microsoft Excel nhận diện đúng tiếng Việt có dấu ngay khi nhấp đúp mở!"
          },
          {
            "token": "Kiểm tra giới hạn khi Import",
            "desc": "Luôn kiểm tra định dạng, mã hóa ký tự và dung lượng tệp trước khi nạp vào CSDL để tránh treo bộ nhớ."
          }
        ],
        "example": {
          "desc": "Tạo một truy vấn báo cáo sạch để thực hành xuất CSV và JSON ngay trên thanh công cụ SQL Lab:",
          "sql": "SELECT sp.ma_sp, sp.ten_sp, sp.nhom_sp, sp.don_gia, sp.ton_kho FROM san_pham sp ORDER BY sp.don_gia DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ma_sp",
            "ten_sp",
            "nhom_sp",
            "don_gia",
            "ton_kho"
          ],
          "rows": [
            [
              5,
              "Laptop Học Tập L14",
              "Máy tính",
              15500000,
              12
            ],
            [
              3,
              "Màn hình 27 inch 4K",
              "Màn hình",
              7800000,
              18
            ],
            [
              4,
              "Tai nghe chống ồn H3",
              "Âm thanh",
              2100000,
              25
            ],
            [
              2,
              "Bàn phím cơ K8",
              "Phụ kiện",
              1250000,
              30
            ],
            [
              6,
              "Webcam FullHD W2",
              "Phụ kiện",
              890000,
              22
            ],
            [
              1,
              "Chuột không dây M1",
              "Phụ kiện",
              280000,
              45
            ]
          ]
        },
        "steps": [
          "Chạy câu lệnh mẫu trên SQL Lab, bấm nút **Xuất CSV** và **Xuất JSON** ngay trên thanh kết quả.",
          "Thử bấm **Xuất .SQL** (hoặc **Lưu .SQLite**) để lưu toàn bộ CSDL thực hành hiện tại về máy tính.",
          "Thử thay đổi dữ liệu rồi bấm **Khôi phục CSDL** (hoặc **Mở tệp .SQLite/.SQL**) để trực tiếp trải nghiệm chu trình Backup & Restore!"
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Xuất báo cáo và kiểm tra CSV",
          "task": "Chạy một câu truy vấn tổng hợp doanh thu trên SQL Lab, xuất tệp CSV và JSON; kiểm tra tên cột và định dạng tiếng Việt có dấu."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Nhập tệp CSV thành bảng thực hành mới",
          "task": "Tạo một tệp CSV nhỏ (3 cột, 5 dòng dữ liệu giả lập không chứa thông tin cá nhân thật), nhập vào SQL Lab bằng chức năng **Nhập CSV** và viết câu `SELECT` truy vấn ngay bảng vừa tạo."
        },
        "commonErrors": [
          {
            "err": "Sao lưu tự động chạy mỗi đêm nhưng suốt 1 năm chưa từng thử phục hồi (Restore) lần nào — đến khi gặp sự cố phát hiện tệp backup bị rỗng 0 byte!",
            "fix": "Luôn kiểm thử phục hồi định kỳ trên một CSDL thử nghiệm (Staging) để chắc chắn bản backup dùng được."
          },
          {
            "err": "Xuất CSV tiếng Việt không có UTF-8 BOM khiến người dùng mở bằng Excel bị lỗi font (`Nguyá»…n VÄƒn An`).",
            "fix": "Thêm UTF-8 BOM (`\\uFEFF`) đầu tệp CSV (SQL Lab của CodeHub đã tích hợp sẵn tính năng này!)."
          }
        ],
        "quiz": [
          {
            "q": "Quy tắc sao lưu nổi tiếng **3–2–1** trong quản trị hệ thống có nghĩa là gì?",
            "opts": [
              "Giữ ít nhất 3 bản sao dữ liệu, lưu trên 2 loại phương tiện khác nhau, và ít nhất 1 bản đặt ở vị trí tách biệt (offsite/cloud)",
              "Sao lưu 3 lần mỗi phút, 2 lần mỗi giây",
              "Xóa dữ liệu sau 3 ngày",
              "Chỉ sao lưu 3 bảng đầu tiên"
            ],
            "ans": 0,
            "exp": "Quy tắc 3–2–1 bảo vệ dữ liệu trước cả lỗi phần cứng, hỏa hoạn lẫn mã độc tống tiền."
          },
          {
            "q": "Công cụ dòng lệnh chuẩn để tạo bản sao lưu dạng kịch bản `.sql` của MySQL và PostgreSQL lần lượt là gì?",
            "opts": [
              "`mysqldump` và `pg_dump`",
              "`mysqlcopy` và `pg_save`",
              "`zipdb` và `tardb`",
              "`export_all` và `save_db`"
            ],
            "ans": 0,
            "exp": "Cả hai công cụ tạo Logical Backup dạng tệp SQL/archive chuẩn xác."
          },
          {
            "q": "Sự khác nhau chính giữa Logical Backup (tệp `.sql`) và Physical Backup (sao chép tệp dữ liệu nhị phân `.sqlite`) là gì?",
            "opts": [
              "Logical Backup lưu các câu lệnh CREATE/INSERT đọc được và dễ chuyển đổi giữa các phiên bản; Physical Backup sao chép thẳng tệp nhị phân giúp phục hồi rất nhanh",
              "Logical Backup không khôi phục được dữ liệu",
              "Physical Backup chỉ lưu được 10 dòng",
              "Hai cách hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Mỗi cách có ưu điểm riêng; hệ thống lớn thường kết hợp cả hai."
          },
          {
            "q": "Tại sao khi xuất tệp CSV chứa dữ liệu tiếng Việt cho người dùng mở bằng Microsoft Excel, lập trình viên thường thêm ký tự **UTF-8 BOM (`\\uFEFF`)** ở đầu tệp?",
            "opts": [
              "Giúp Excel tự động nhận diện bảng mã UTF-8 và hiển thị chuẩn tiếng Việt có dấu thay vì bị lỗi ký tự lạ",
              "Để mã hóa mật khẩu tệp CSV",
              "Để tăng dung lượng tệp lên gấp đôi",
              "Để Excel tự vẽ biểu đồ"
            ],
            "ans": 0,
            "exp": "SQL Lab của CodeHub mặc định gắn UTF-8 BOM khi bạn bấm Xuất CSV."
          },
          {
            "q": "Nếu một ô dữ liệu trong tệp CSV bản thân nó có chứa dấu phẩy `,` (ví dụ địa chỉ `\"12 Lê Lợi, Quận 1\"`), quy chuẩn CSV (RFC 4180) xử lý thế nào để không bị tách nhầm cột?",
            "opts": [
              "Bao bọc toàn bộ giá trị ô đó trong cặp dấu ngoặc kép `\"12 Lê Lợi, Quận 1\"`",
              "Xóa bỏ mọi dấu phẩy trong dữ liệu",
              "Đổi sang tệp ảnh PNG",
              "Chèn 5 khoảng trắng"
            ],
            "ans": 0,
            "exp": "Bọc ngoặc kép (và nhân đôi `\"\"` nếu bên trong có ngoặc kép) là chuẩn thoát ký tự của CSV."
          },
          {
            "q": "Bước kiểm tra QUAN TRỌNG NHẤT để đảm bảo quy trình sao lưu thực sự đáng tin cậy là gì?",
            "opts": [
              "Định kỳ thử nghiệm phục hồi (Restore Test) bản sao lưu lên môi trường thử nghiệm để xác nhận dữ liệu toàn vẹn",
              "Chỉ nhìn thấy có tên tệp backup trong thư mục là đủ",
              "Lưu bản backup vào cùng đúng 1 ổ cứng đang chạy CSDL chính",
              "Không bao giờ mở xem tệp backup"
            ],
            "ans": 0,
            "exp": "Một bản sao lưu chưa từng được kiểm thử phục hồi không thể coi là an toàn."
          },
          {
            "q": "Lệnh nào trong PostgreSQL nổi tiếng nhờ tốc độ nhập/xuất tệp CSV hàng triệu dòng cực nhanh?",
            "opts": [
              "`COPY` (hoặc `\\copy` trong psql)",
              "`CSV_FAST`",
              "`IMPORT_EXCEL`",
              "`DUMP_TABLE`"
            ],
            "ans": 0,
            "exp": "Lệnh COPY đọc/ghi luồng trực tiếp với hiệu năng vượt trội so với hàng triệu câu INSERT rời."
          },
          {
            "q": "Định dạng xuất nào giữ nguyên cấu trúc khóa–giá trị (key–value) và kiểu dữ liệu số/chuỗi/null thuận tiện nhất cho lập trình viên JavaScript/Web API?",
            "opts": [
              "JSON (JavaScript Object Notation)",
              "BMP",
              "DOCX",
              "WAV"
            ],
            "ans": 0,
            "exp": "JSON là ngôn ngữ trao đổi dữ liệu tiêu chuẩn của web hiện đại."
          },
          {
            "q": "Trước khi chạy một lệnh `UPDATE` hoặc `DELETE` quy mô lớn trên dữ liệu quan trọng, thói quen an toàn hàng đầu của quản trị viên là gì?",
            "opts": [
              "Tạo bản sao lưu (hoặc chạy kiểm tra trước trong Transaction + `SELECT` thử điều kiện `WHERE`)",
              "Tắt màn hình rồi bấm chạy",
              "Xóa hết các bản sao lưu cũ trước",
              "Bỏ mệnh đề WHERE cho nhanh"
            ],
            "ans": 0,
            "exp": "Phòng ngừa luôn rẻ hơn gấp nghìn lần so với khắc phục sự cố mất dữ liệu!"
          },
          {
            "q": "Vì sao khi tính năng Nhập tệp (`.sql` / `.csv`) chạy trực tiếp trên trình duyệt (như SQL Lab) cần đặt giới hạn dung lượng tệp hợp lý?",
            "opts": [
              "Ngăn tệp quá lớn làm tràn bộ nhớ RAM (OOM) và treo tab trình duyệt của người học",
              "Vì SQLite không đọc được trên 10 dòng",
              "Để cấm người dùng nhập dữ liệu",
              "Vì trình duyệt không hỗ trợ file CSV"
            ],
            "ans": 0,
            "exp": "Giới hạn tài nguyên giúp ứng dụng web luôn mượt mà và ổn định trên mọi thiết bị."
          }
        ],
        "summary": "Nắm vững quy tắc Backup 3–2–1, phân biệt Logical (.sql) vs Physical (.sqlite) và thành thạo nhập/xuất CSV/JSON giúp bảo vệ và trao đổi dữ liệu an toàn, chuyên nghiệp."
      },
      {
        "id": 52,
        "title": "Bài 52. PostgreSQL, Supabase và quản trị dữ liệu an toàn",
        "simId": "sim-security",
        "dbId": "school",
        "objectives": [
          "Hiểu vị thế của **PostgreSQL** — hệ quản trị CSDL quan hệ mã nguồn mở tiên tiến nhất thế giới (chuẩn SQL nghiêm ngặt, JSONB, Window Functions, CTE, Extensions).",
          "Hiểu kiến trúc **Supabase** (xây dựng trên nền PostgreSQL thật) và cơ chế **Row Level Security (RLS – Bảo mật cấp dòng)** bảo vệ dữ liệu từng người dùng.",
          "Nắm vững nguyên tắc phân biệt **Anon Key (công khai kèm RLS chặt)** với **Service Role Key (BÍ MẬT tuyệt đối phía máy chủ)** và ý thức an toàn khi thực hành cô lập trên SQL Lab."
        ],
        "coreTheory": [
          "**PostgreSQL** là hệ quản trị CSDL quan hệ mã nguồn mở cực kỳ mạnh mẽ, tuân thủ chuẩn ANSI SQL chặt chẽ bậc nhất, hỗ trợ kiểu `JSONB`, tìm kiếm toàn văn, địa lý (PostGIS), giao dịch DDL và bảo mật cấp dòng (**Row Level Security – RLS**). Cổng mặc định của PostgreSQL là **`5432`**.",
          "**Supabase** là nền tảng Backend-as-a-Service mã nguồn mở xây dựng trực tiếp trên **PostgreSQL**, cung cấp sẵn API tự động, xác thực người dùng (Auth) và Edge Functions. Trái tim bảo mật của Supabase là **RLS (Row Level Security)**: ngay tại tầng PostgreSQL, bạn khai báo chính sách `CREATE POLICY` quy định *mỗi học sinh chỉ được `SELECT/UPDATE` đúng các dòng dữ liệu có `user_id = auth.uid()` của chính mình*!",
          "**Nguyên tắc bảo mật sống còn với Supabase & Frontend**: (1) Bật `ENABLE ROW LEVEL SECURITY` trên TẤT CẢ các bảng chứa dữ liệu người dùng; (2) **Tuyệt đối KHÔNG BAO GIỜ đưa `service_role` key lên mã nguồn trình duyệt (HTML/JS)** vì khóa này vượt qua (bypass) toàn bộ RLS!; (3) Mọi hoạt động học tập, thử nghiệm SQL trên **SQL Lab của CodeHub** chạy **100% cô lập trong SQLite WASM trên máy bạn** và **KHÔNG BAO GIỜ kết nối tới Supabase thật của CodeHub**!"
        ],
        "syntax": "-- [Cú pháp PostgreSQL / Supabase RLS — Minh họa giáo dục, KHÔNG chạy trên SQLite]\n-- 1. Bật bảo vệ cấp dòng (RLS) cho bảng hồ sơ học tập\nALTER TABLE tien_do_hoc_tap ENABLE ROW LEVEL SECURITY;\n\n-- 2. Chính sách: Mỗi học sinh chỉ được xem đúng dữ liệu của chính mình\nCREATE POLICY \"hs_chi_xem_cua_minh\"\nON tien_do_hoc_tap\nFOR SELECT\nUSING (auth.uid() = user_id);",
        "dialectNotes": [
          "PostgreSQL & Supabase: Hỗ trợ `ENABLE ROW LEVEL SECURITY`, `CREATE POLICY`, kiểu `UUID`, `JSONB`, `TIMESTAMPTZ`, `SERIAL / GENERATED ALWAYS AS IDENTITY`.",
          "SQLite (SQL Lab): Không có RLS hay Supabase Auth — môi trường SQL Lab hoàn toàn cô lập cục bộ trong trình duyệt để đảm bảo an toàn tuyệt đối cho hệ thống CodeHub!"
        ],
        "parts": [
          {
            "token": "ENABLE ROW LEVEL SECURITY",
            "desc": "Khi bật RLS trên PostgreSQL/Supabase, mặc định TỪ CHỐI mọi truy cập cho tới khi có Policy cho phép tường minh."
          },
          {
            "token": "FOR SELECT",
            "desc": "Áp dụng chính sách cho thao tác đọc dữ liệu (có thể viết riêng cho INSERT/UPDATE/DELETE)."
          },
          {
            "token": "USING (auth.uid() = user_id)",
            "desc": "Điều kiện cấp dòng: chỉ trả về những dòng thuộc sở hữu người dùng đang đăng nhập."
          }
        ],
        "example": {
          "desc": "Mô phỏng tư duy lọc theo chủ sở hữu (Row-Level Filter) bằng câu lệnh chạy được ngay trên SQL Lab:",
          "sql": "SELECT ma_hs, ho_ten, ma_lop, diem_tb FROM hoc_sinh WHERE ma_lop = '10A1' ORDER BY ma_hs;"
        },
        "expectedOutput": {
          "cols": [
            "ma_hs",
            "ho_ten",
            "ma_lop",
            "diem_tb"
          ],
          "rows": [
            [
              1,
              "Trần Văn An",
              "10A1",
              8.6
            ],
            [
              2,
              "Nguyễn Thị Bình",
              "10A1",
              9.1
            ],
            [
              3,
              "Lê Hoàng Cường",
              "10A1",
              7.1
            ]
          ]
        },
        "steps": [
          "Đọc kỹ ví dụ chính sách RLS của PostgreSQL/Supabase ở trên và phân biệt vai trò của `USING` (lọc dòng đọc/sửa/xóa) với `WITH CHECK` (kiểm tra dòng mới chèn/sửa).",
          "Mở thẻ **Hướng dẫn Server SQL** trong SQL Lab để xem bảng đối chiếu chi tiết giữa SQLite, MySQL và PostgreSQL/Supabase.",
          "Ghi nhớ nguyên tắc bảo mật tuyệt đối: không bao giờ đặt `service_role` key hay khóa API bí mật ở frontend!"
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Viết chính sách RLS cho thao tác cập nhật",
          "task": "Dựa vào ví dụ `CREATE POLICY` cho `SELECT` ở trên, hãy viết chính sách RLS của PostgreSQL/Supabase chỉ cho phép người dùng `UPDATE` đúng dòng bài làm có `auth.uid() = user_id`."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Kiểm toán bảo mật cấu hình dự án web",
          "task": "Liệt kê 4 dấu hiệu mất an toàn nghiêm trọng khi triển khai một website dùng Supabase và cách khắc phục đúng chuẩn cho từng dấu hiệu."
        },
        "commonErrors": [
          {
            "err": "Tạo bảng mới trên Supabase mà quên bật `ENABLE ROW LEVEL SECURITY`, khiến dữ liệu bị công khai qua API!",
            "fix": "Bật RLS ngay lập tức khi tạo bảng và viết chính sách `CREATE POLICY` chặt chẽ cho từng thao tác."
          },
          {
            "err": "Đặt `SUPABASE_SERVICE_ROLE_KEY` trong mã JavaScript phía trình duyệt để \"gọi cho đỡ bị chặn RLS\".",
            "fix": "Đây là lỗ hổng chí mạng: bất kỳ ai xem mã nguồn web sẽ lấy được khóa đó và xóa sạch CSDL! `service_role` chỉ được phép đặt trong biến môi trường phía máy chủ (Edge Function / Backend)."
          }
        ],
        "quiz": [
          {
            "q": "Hệ quản trị CSDL nào là nền tảng cốt lõi đứng phía sau nền tảng Supabase?",
            "opts": [
              "PostgreSQL",
              "Microsoft Access",
              "MongoDB",
              "Redis"
            ],
            "ans": 0,
            "exp": "Supabase được xây dựng hoàn toàn trên PostgreSQL thật."
          },
          {
            "q": "Cơ chế **Row Level Security (RLS)** trong PostgreSQL/Supabase làm nhiệm vụ gì?",
            "opts": [
              "Kiểm soát quyền truy cập ở từng DÒNG dữ liệu dựa trên chính sách (`CREATE POLICY`), ví dụ mỗi người dùng chỉ xem được dữ liệu của chính mình",
              "Mã hóa toàn bộ tên bảng",
              "Tự động sao lưu sang Excel",
              "Tăng tốc độ đường truyền mạng"
            ],
            "ans": 0,
            "exp": "RLS đẩy lớp bảo mật xuống tận từng bản ghi bên trong PostgreSQL."
          },
          {
            "q": "Khi vừa bật `ALTER TABLE bang ENABLE ROW LEVEL SECURITY;` trên PostgreSQL/Supabase mà CHƯA tạo bất kỳ Policy nào, người dùng thông thường (role `anon/authenticated`) sẽ thấy bao nhiêu dòng?",
            "opts": [
              "0 dòng (mặc định TỪ CHỐI TẤT CẢ — Default Deny — để đảm bảo an toàn tối đa)",
              "Thấy toàn bộ bảng",
              "Thấy 10 dòng đầu",
              "Báo lỗi mất bảng"
            ],
            "ans": 0,
            "exp": "Default Deny đảm bảo không bao giờ vô tình để lộ dữ liệu khi chưa khai báo Policy."
          },
          {
            "q": "Tại sao **Service Role Key** của Supabase TUYỆT ĐỐI KHÔNG ĐƯỢC xuất hiện trong mã HTML/JavaScript phía trình duyệt?",
            "opts": [
              "Vì Service Role Key có quyền vượt qua (bypass) toàn bộ RLS và toàn quyền đọc/sửa/xóa mọi dữ liệu trong CSDL!",
              "Vì khóa đó không chạy được trên trình duyệt",
              "Vì khóa đó chỉ dùng cho CSS",
              "Vì khóa đó hết hạn sau 1 giây"
            ],
            "ans": 0,
            "exp": "Service Role Key chỉ được phép tồn tại trong biến môi trường bí mật ở Backend hoặc Edge Function."
          },
          {
            "q": "Cổng mạng (Port) mặc định của máy chủ PostgreSQL là bao nhiêu?",
            "opts": [
              "5432",
              "3306",
              "8080",
              "27017"
            ],
            "ans": 0,
            "exp": "PostgreSQL dùng cổng mặc định 5432."
          },
          {
            "q": "Kiểu dữ liệu nào là thế mạnh nổi tiếng của PostgreSQL để lưu và đánh chỉ mục dữ liệu JSON nhị phân hiệu năng cao?",
            "opts": [
              "JSONB",
              "VARCHAR_JSON",
              "XML_FAST",
              "BLOB_TXT"
            ],
            "ans": 0,
            "exp": "JSONB lưu ở dạng nhị phân đã phân tích cú pháp, hỗ trợ chỉ mục GIN siêu nhanh."
          },
          {
            "q": "Môi trường thực hành **SQL Lab trên CodeHub** thực thi các câu lệnh của học sinh ở đâu để đảm bảo an toàn 100%?",
            "opts": [
              "Hoàn toàn cục bộ và cô lập trong trình duyệt của học sinh bằng SQLite WASM (Web Worker), tuyệt đối không kết nối vào Supabase hay CSDL thật của CodeHub!",
              "Chạy trực tiếp trên CSDL người dùng thật của CodeHub",
              "Gửi qua API trả phí lên máy chủ bên thứ ba",
              "Lưu thẳng vào tài khoản quản trị"
            ],
            "ans": 0,
            "exp": "Cô lập hoàn toàn trong trình duyệt giúp học sinh thoải mái thử `DROP TABLE` hay `DELETE` mà không thể gây hại cho ai."
          },
          {
            "q": "Trong `CREATE POLICY` của PostgreSQL cho thao tác `INSERT`, mệnh đề nào kiểm tra dữ liệu mới sắp chèn vào có hợp lệ hay không?",
            "opts": [
              "`WITH CHECK (...)`",
              "`HAVING (...)`",
              "`GROUP BY (...)`",
              "`ORDER BY (...)`"
            ],
            "ans": 0,
            "exp": "`USING` lọc dòng hiện có (SELECT/UPDATE/DELETE); `WITH CHECK` kiểm tra dòng mới ghi vào (INSERT/UPDATE)."
          },
          {
            "q": "Trong PostgreSQL, cú pháp chuẩn hiện đại (từ PostgreSQL 10+, chuẩn ANSI SQL) để tạo khóa chính tự tăng thay thế cho `SERIAL` cũ là gì?",
            "opts": [
              "`GENERATED ALWAYS AS IDENTITY` (hoặc `GENERATED BY DEFAULT AS IDENTITY`)",
              "`AUTO_INCREMENT`",
              "`AUTOINCREMENT`",
              "`NEXT_ID`"
            ],
            "ans": 0,
            "exp": "Chuẩn SQL `IDENTITY` khắc phục các bất tiện phân quyền sequence của kiểu `SERIAL` cũ."
          },
          {
            "q": "Khi cần thực hiện một tác vụ đặc quyền trên Supabase (như gọi API bên thứ ba có bí mật hoặc tổng hợp toàn hệ thống), kiến trúc an toàn nhất là đặt mã ở đâu?",
            "opts": [
              "Supabase Edge Function (hoặc Backend Server riêng) có kiểm tra xác thực người dùng hợp lệ",
              "Nhúng trực tiếp vào thẻ `<script>` của `index.html`",
              "Lưu khóa bí mật trong `localStorage`",
              "Đưa khóa vào URL trình duyệt"
            ],
            "ans": 0,
            "exp": "Luôn giữ khóa bí mật ở phía máy chủ, không bao giờ gửi xuống trình duyệt."
          }
        ],
        "summary": "PostgreSQL và Supabase kết hợp sức mạnh chuẩn SQL với bảo mật cấp dòng (RLS); luôn phân tách chặt chẽ dữ liệu thực hành cô lập với hệ thống dữ liệu thật."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 13 – Quản trị cơ sở dữ liệu",
      "questions": [
        {
          "q": "Cổng mạng mặc định của MySQL và PostgreSQL lần lượt là bao nhiêu?",
          "opts": [
            "3306 và 5432",
            "5432 và 3306",
            "80 và 443",
            "1433 và 3306"
          ],
          "ans": 0,
          "exp": "MySQL: 3306; PostgreSQL: 5432."
        },
        {
          "q": "Bộ mã ký tự nào bắt buộc nên chọn trên MySQL để lưu trọn vẹn tiếng Việt có dấu và emoji?",
          "opts": [
            "utf8mb4",
            "latin1",
            "ascii",
            "ansi"
          ],
          "ans": 0,
          "exp": "utf8mb4 hỗ trợ đầy đủ Unicode 4-byte."
        },
        {
          "q": "Công cụ dòng lệnh chuẩn để tạo bản sao lưu logic (`.sql`) của MySQL và PostgreSQL là gì?",
          "opts": [
            "`mysqldump` và `pg_dump`",
            "`sqlsave` và `dbsave`",
            "`copy` và `move`",
            "`git commit`"
          ],
          "ans": 0,
          "exp": "Cả hai xuất cấu trúc và dữ liệu chuẩn xác để phục hồi khi cần."
        },
        {
          "q": "Nguyên tắc bảo mật sống còn đối với **Service Role Key** của Supabase là gì?",
          "opts": [
            "Tuyệt đối không đưa vào mã nguồn frontend (HTML/JS); chỉ lưu bí mật phía máy chủ/Edge Function",
            "Gắn công khai vào `index.html` để ai cũng dùng được",
            "Dùng để thay thế cho RLS",
            "Chia sẻ trên GitHub công khai"
          ],
          "ans": 0,
          "exp": "Service Role Key vượt qua toàn bộ RLS nên lộ ra đồng nghĩa mất toàn quyền CSDL."
        },
        {
          "q": "Cơ chế bảo mật cấp từng dòng dữ liệu của PostgreSQL/Supabase có tên gọi là gì?",
          "opts": [
            "Row Level Security (RLS)",
            "Table Hide Mode",
            "Column Mask Only",
            "SQL Injection Shield"
          ],
          "ans": 0,
          "exp": "RLS sử dụng `ENABLE ROW LEVEL SECURITY` và `CREATE POLICY`."
        }
      ]
    }
  },
  {
    "id": 14,
    "title": "Chương 14. Phân tích dữ liệu bằng SQL",
    "desc": "Hàm cửa sổ Window Functions & OVER, xếp hạng ROW_NUMBER/RANK/DENSE_RANK, phân tích chuỗi thời gian và tối ưu hiệu năng bằng EXPLAIN.",
    "lessons": [
      {
        "id": 53,
        "title": "Bài 53. Window Function và OVER",
        "simId": "sim-analytics",
        "dbId": "school",
        "objectives": [
          "Hiểu bản chất đột phá của **Window Function (Hàm cửa sổ)**: tính toán tổng hợp trên một nhóm dòng (\"cửa sổ\") nhưng **KHÔNG gộp mất từng dòng chi tiết** như `GROUP BY`!",
          "Sử dụng thành thạo mệnh đề `OVER (PARTITION BY ... ORDER BY ...)` để tính trung bình theo nhóm, tổng lũy kế (**Running Total**) và tỷ trọng phần trăm từng dòng.",
          "Sử dụng các hàm dịch chuyển `LAG()` và `LEAD()` để so sánh kỳ hiện tại với kỳ ngay trước đó."
        ],
        "coreTheory": [
          "Khi bạn dùng `GROUP BY ma_lop`, 12 học sinh bị nén gọn lại thành đúng 4 dòng đại diện cho 4 lớp — bạn mất hết tên từng học sinh! **Window Function (Hàm cửa sổ)** giải quyết điều kỳ diệu: nó vẫn giữ nguyên **đủ 12 dòng học sinh chi tiết**, ĐỒNG THỜI tính thêm cột `AVG(diem_tb) OVER (PARTITION BY ma_lop)` hiển thị ngay bên cạnh điểm trung bình của chính lớp học sinh đó!",
          "Mọi Window Function đều đi kèm từ khóa **`OVER (...)`** với 2 thành phần cốt lõi:\n• **`PARTITION BY cot`**: chia dữ liệu thành các phân vùng độc lập (giống `GROUP BY` nhưng không nén dòng!). Nếu bỏ trống `OVER ()`, cửa sổ là toàn bộ bảng.\n• **`ORDER BY cot`**: xác định thứ tự bên trong cửa sổ — khi dùng `SUM(doanh_thu) OVER (ORDER BY thang)` ta nhận được ngay **Tổng lũy kế (Running Total)** cộng dồn từ tháng đầu tới tháng hiện tại!",
          "Ngoài các hàm tổng hợp (`SUM`, `AVG`, `COUNT`, `MIN`, `MAX`), bộ hàm dịch chuyển **`LAG(cot, 1)`** (lấy giá trị dòng liền trước) và **`LEAD(cot, 1)`** (lấy giá trị dòng liền sau) giúp tính ngay tốc độ tăng trưởng tháng này so với tháng trước chỉ trong 1 dòng SQL!"
        ],
        "syntax": "-- Giữ nguyên từng học sinh, đồng thời hiển thị ĐTB lớp và mức chênh lệch\nSELECT\n  ho_ten,\n  ma_lop,\n  diem_tb,\n  ROUND(AVG(diem_tb) OVER (PARTITION BY ma_lop), 2) AS tb_lop,\n  ROUND(diem_tb - AVG(diem_tb) OVER (PARTITION BY ma_lop), 2) AS chenh_lech\nFROM hoc_sinh\nORDER BY ma_lop, diem_tb DESC;",
        "dialectNotes": [
          "SQLite 3.25+ (SQL Lab chạy 3.45.2!), PostgreSQL, MySQL 8.0+: Đều hỗ trợ THẬT đầy đủ chuẩn ANSI Window Functions (`OVER`, `PARTITION BY`, `ORDER BY`, `LAG`, `LEAD`, `ROWS BETWEEN`).",
          "Lưu ý: MySQL 5.7 trở xuống chưa hỗ trợ Window Functions — chỉ có từ MySQL 8.0+."
        ],
        "parts": [
          {
            "token": "AVG(diem_tb) OVER (...)",
            "desc": "Hàm cửa sổ tính trung bình nhưng giữ nguyên từng bản ghi học sinh."
          },
          {
            "token": "PARTITION BY ma_lop",
            "desc": "Tạo khung cửa sổ riêng cho từng lớp học (10A1, 10A2, 11A1, 12A1)."
          },
          {
            "token": "diem_tb - AVG(...) OVER (...)",
            "desc": "Biểu thức so sánh ngay điểm cá nhân với mặt bằng chung của chính lớp mình!"
          }
        ],
        "example": {
          "desc": "So sánh điểm của từng học sinh với điểm trung bình lớp bằng Window Function (chạy thật trên SQL Lab):",
          "sql": "SELECT ho_ten, ma_lop, diem_tb, ROUND(AVG(diem_tb) OVER (PARTITION BY ma_lop), 2) AS tb_lop, ROUND(diem_tb - AVG(diem_tb) OVER (PARTITION BY ma_lop), 2) AS lech FROM hoc_sinh ORDER BY ma_lop, diem_tb DESC LIMIT 6;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "ma_lop",
            "diem_tb",
            "tb_lop",
            "lech"
          ],
          "rows": [
            [
              "Nguyễn Thị Bình",
              "10A1",
              9.1,
              8.27,
              0.83
            ],
            [
              "Trần Văn An",
              "10A1",
              8.6,
              8.27,
              0.33
            ],
            [
              "Lê Hoàng Cường",
              "10A1",
              7.1,
              8.27,
              -1.17
            ],
            [
              "Phạm Minh Dung",
              "10A2",
              8.4,
              7.77,
              0.63
            ],
            [
              "Võ Thị Giang",
              "10A2",
              8.1,
              7.77,
              0.33
            ],
            [
              "Hoàng Gia Em",
              "10A2",
              6.8,
              7.77,
              -0.97
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy ví dụ Window Function ở trên để thấy sự gọn nhẹ đáng kinh ngạc so với Correlated Subquery.",
          "Thử tính **Tổng lũy kế (Running Total)** số lượng bán tích lũy theo mã đơn bằng `SUM(so_luong) OVER (ORDER BY ma_don)`.",
          "Thử dùng `LAG(diem_tb) OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC)` để xem chênh lệch điểm so với bạn xếp ngay trên mình!"
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Tỉ trọng lương từng nhân viên trong phòng ban",
          "task": "Trên CSDL Quản lý nhân viên (`hr`), hiển thị `ho_ten, ma_pb, luong`, tổng quỹ lương của phòng ban và tỉ lệ % lương cá nhân đóng góp trong quỹ lương phòng ban đó."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tính doanh thu lũy kế theo thời gian",
          "task": "Trên CSDL Quản lý bán hàng, dùng CTE tính tổng tiền từng đơn hoàn thành theo ngày, sau đó dùng `SUM(tong_don) OVER (ORDER BY ngay_dat, ma_don)` tính doanh thu cộng dồn."
        },
        "commonErrors": [
          {
            "err": "Đặt trực tiếp Window Function trong mệnh đề `WHERE` (ví dụ `WHERE ROW_NUMBER() OVER (...) = 1`).",
            "fix": "Window Function thực thi SAU `WHERE` và `GROUP BY` nên cấm đặt trong `WHERE`! Hãy tính Window Function trong một **CTE (`WITH`)** rồi lọc bằng `WHERE` ở câu SELECT bên ngoài!"
          },
          {
            "err": "Quên `PARTITION BY` khiến `AVG(...) OVER ()` tính trung bình toàn trường thay vì trung bình từng lớp.",
            "fix": "Luôn kiểm tra phạm vi cửa sổ: toàn bảng dùng `OVER ()`, theo từng nhóm dùng `OVER (PARTITION BY nhom)`."
          }
        ],
        "quiz": [
          {
            "q": "Sự khác biệt lớn nhất giữa `GROUP BY` và Window Function (`OVER (PARTITION BY ...)`) là gì?",
            "opts": [
              "`GROUP BY` gộp nhiều dòng thành 1 dòng đại diện cho nhóm; Window Function giữ nguyên số dòng chi tiết ban đầu và gắn thêm cột tính toán theo cửa sổ",
              "Window Function không tính được SUM/AVG",
              "GROUP BY không chạy trên SQLite",
              "Window Function làm xóa bớt dòng"
            ],
            "ans": 0,
            "exp": "Đây chính là lý do Window Function tạo nên cuộc cách mạng trong phân tích dữ liệu SQL."
          },
          {
            "q": "Từ khóa BẮT BUỘC nhận diện một Window Function trong SQL là gì?",
            "opts": [
              "`OVER (...)`",
              "`WINDOW_ONLY`",
              "`GROUP_KEEP`",
              "`FRAME`"
            ],
            "ans": 0,
            "exp": "Bất cứ hàm nào đi kèm `OVER (...)` đều vận hành như một hàm cửa sổ."
          },
          {
            "q": "Trong `SUM(luong) OVER (PARTITION BY ma_pb)`, vai trò của `PARTITION BY ma_pb` là gì?",
            "opts": [
              "Chia dữ liệu thành từng phân vùng theo mã phòng ban để tính tổng lương riêng cho mỗi phòng mà không gộp dòng",
              "Sắp xếp kết quả theo mã phòng ban",
              "Xóa các phòng ban trùng lặp",
              "Chỉ lấy 1 phòng ban đầu tiên"
            ],
            "ans": 0,
            "exp": "PARTITION BY định nghĩa ranh giới nhóm cho cửa sổ tính toán."
          },
          {
            "q": "Biểu thức `SUM(doanh_thu) OVER (ORDER BY thang)` tính ra chỉ số phân tích quen thuộc nào?",
            "opts": [
              "Tổng doanh thu lũy kế (Running Total / Cumulative Sum) cộng dồn từ tháng đầu đến tháng hiện tại",
              "Doanh thu trung bình mỗi tháng",
              "Doanh thu cao nhất",
              "Số lượng tháng"
            ],
            "ans": 0,
            "exp": "Thêm ORDER BY vào bên trong SUM() OVER (...) tạo ra tổng cộng dồn cực gọn."
          },
          {
            "q": "Hàm cửa sổ `LAG(doanh_thu, 1) OVER (ORDER BY thang)` trả về giá trị nào tại dòng tháng 3?",
            "opts": [
              "Giá trị `doanh_thu` của dòng liền trước (tháng 2)",
              "Giá trị `doanh_thu` của dòng liền sau (tháng 4)",
              "Tổng doanh thu 3 tháng",
              "Số thứ tự 3"
            ],
            "ans": 0,
            "exp": "`LAG` nhìn lùi về quá khứ; `LEAD` nhìn tiến tới tương lai."
          },
          {
            "q": "Tại sao câu lệnh `SELECT ho_ten FROM hoc_sinh WHERE AVG(diem_tb) OVER (PARTITION BY ma_lop) > 8.0;` bị báo lỗi?",
            "opts": [
              "Window Function thực thi SAU mệnh đề WHERE nên không được phép viết trực tiếp trong WHERE (phải bọc trong CTE hoặc Subquery rồi lọc ở ngoài)",
              "Vì AVG không phải Window Function",
              "Vì SQLite không hỗ trợ OVER",
              "Vì thiếu ORDER BY"
            ],
            "ans": 0,
            "exp": "Quy tắc vàng: Tính Window Function trong CTE `WITH`, rồi lọc kết quả bằng `WHERE` ở truy vấn chính!"
          },
          {
            "q": "Nếu viết `COUNT(*) OVER ()` (cặp ngoặc `OVER ()` để trống), kết quả hiển thị trên mỗi dòng là gì?",
            "opts": [
              "Tổng số dòng của toàn bộ tập kết quả truy vấn",
              "Luôn bằng 1",
              "Luôn bằng 0",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Mệnh đề `OVER ()` trống coi toàn bộ tập kết quả là duy nhất 1 cửa sổ."
          },
          {
            "q": "Để tính tỷ trọng phần trăm đóng góp doanh thu của mỗi sản phẩm so với TỔNG doanh thu toàn công ty, công thức chuẩn với Window Function là gì?",
            "opts": [
              "`ROUND(100.0 * doanh_thu / SUM(doanh_thu) OVER (), 2)`",
              "`doanh_thu / SUM(doanh_thu)`",
              "`100 * AVG(doanh_thu)`",
              "`doanh_thu / COUNT(*)`"
            ],
            "ans": 0,
            "exp": "Chia giá trị dòng hiện tại cho `SUM(...) OVER ()` tính tỷ trọng ngay trong 1 bước!"
          },
          {
            "q": "SQL Lab của CodeHub (chạy SQLite 3.45.2) có hỗ trợ chạy thật Window Functions (`OVER`, `LAG`, `LEAD`, `ROW_NUMBER`) không?",
            "opts": [
              "Có! SQLite hỗ trợ chính thức Window Functions từ phiên bản 3.25 trở lên",
              "Không, chỉ PostgreSQL mới có",
              "Chỉ mô phỏng giả lập",
              "Chỉ chạy được SUM() OVER()"
            ],
            "ans": 0,
            "exp": "Bạn có thể thực hành thực tế trọn vẹn mọi bài toán phân tích Window Functions ngay trên SQL Lab!"
          },
          {
            "q": "Mệnh đề `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` trong `AVG(doanh_thu) OVER (ORDER BY ngay ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)` tính đại lượng nào?",
            "opts": [
              "Trung bình trượt (Moving Average) 3 ngày gần nhất (2 ngày trước + ngày hiện tại)",
              "Tổng doanh thu cả năm",
              "Hiệu doanh thu ngày đầu và ngày cuối",
              "Chỉ lấy 2 dòng đầu bảng"
            ],
            "ans": 0,
            "exp": "Window Frame (`ROWS BETWEEN ...`) cho phép tính trung bình trượt 7 ngày/30 ngày rất mạnh trong phân tích tài chính!"
          }
        ],
        "summary": "Window Functions kết hợp sức mạnh tổng hợp theo nhóm với việc giữ nguyên chi tiết từng dòng — là kỹ năng tối quan trọng của phân tích dữ liệu SQL hiện đại."
      },
      {
        "id": 54,
        "title": "Bài 54. ROW_NUMBER, RANK và DENSE_RANK",
        "simId": "sim-orderby",
        "dbId": "school",
        "objectives": [
          "Phân biệt chính xác 3 hàm xếp hạng kinh điển khi có điểm số đồng hạng (ties): `ROW_NUMBER()`, `RANK()` và `DENSE_RANK()`.",
          "Áp dụng mẫu truy vấn **Top-N mỗi nhóm (Top-N per Group)** bằng CTE + `ROW_NUMBER() / DENSE_RANK() OVER (PARTITION BY ... ORDER BY ...)` — một trong những bài toán SQL quan trọng nhất trong công việc và phỏng vấn!",
          "Dùng `ROW_NUMBER()` để khử bản ghi trùng lặp hoặc chọn giao dịch gần nhất của mỗi khách hàng."
        ],
        "coreTheory": [
          "Giả sử 4 học sinh có điểm lần lượt là **`9.4, 9.1, 9.1, 8.6`**. Ba hàm xếp hạng sẽ gán hạng khác nhau cực kỳ rõ ràng:\n• **`ROW_NUMBER()`**: đánh số thứ tự liên tiếp duy nhất **`1, 2, 3, 4`** (không bao giờ trùng hạng dù bằng điểm — luôn nên thêm cột phụ vào `ORDER BY` để phân định rõ).\n• **`RANK()`**: đồng hạng nhận cùng số, nhưng **NHẢY CÓC** hạng kế tiếp: **`1, 2, 2, 4`** (bỏ qua hạng 3 giống bảng huy chương Olympic!).\n• **`DENSE_RANK()`**: đồng hạng nhận cùng số và **KHÔNG NHẢY CÓC** hạng kế tiếp: **`1, 2, 2, 3`** (hạng dày đặc liên tiếp!).",
          "**Mẫu bài toán Top-N mỗi nhóm (Top-N per Group)** — ví dụ: *\"Tìm Top 2 học sinh điểm cao nhất CỦA MỖI LỚP\"*: Mệnh đề `LIMIT 2` thông thường chỉ lấy được 2 em cao nhất toàn trường, không lấy được 2 em mỗi lớp! Kết hợp CTE + `ROW_NUMBER() OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC) AS hang` rồi lọc `WHERE hang <= 2` ở ngoài giải quyết bài toán này cực kỳ gọn gàng và chuẩn mực!"
        ],
        "syntax": "-- Tìm học sinh đứng đầu (Top 1) của MỖI lớp bằng CTE + DENSE_RANK\nWITH xep_hang AS (\n  SELECT\n    ho_ten, ma_lop, diem_tb,\n    ROW_NUMBER() OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC, ma_hs ASC) AS stt,\n    RANK() OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC) AS hang_rank,\n    DENSE_RANK() OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC) AS hang_dense\n  FROM hoc_sinh\n)\nSELECT * FROM xep_hang WHERE stt <= 2 ORDER BY ma_lop, stt;",
        "dialectNotes": [
          "SQLite 3.25+ (SQL Lab), PostgreSQL, MySQL 8.0+: Hỗ trợ hoàn toàn giống nhau cả `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()` và `NTILE(n)`."
        ],
        "parts": [
          {
            "token": "PARTITION BY ma_lop",
            "desc": "Đặt lại bộ đếm xếp hạng về 1 cho mỗi lớp học riêng biệt."
          },
          {
            "token": "ORDER BY diem_tb DESC, ma_hs ASC",
            "desc": "Xếp điểm cao nhất lên hạng 1; cột phụ `ma_hs` giúp ROW_NUMBER có thứ tự xác định khi bằng điểm."
          },
          {
            "token": "WHERE stt <= 2",
            "desc": "Lọc ở câu SELECT ngoài CTE để giữ đúng Top 2 của từng lớp."
          }
        ],
        "example": {
          "desc": "Lấy Thủ khoa (Top 1) của từng lớp học trên CSDL Quản lý học sinh:",
          "sql": "WITH xh AS (SELECT ma_lop, ho_ten, diem_tb, ROW_NUMBER() OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC, ma_hs ASC) AS hang FROM hoc_sinh) SELECT ma_lop, ho_ten, diem_tb FROM xh WHERE hang = 1 ORDER BY ma_lop;"
        },
        "expectedOutput": {
          "cols": [
            "ma_lop",
            "ho_ten",
            "diem_tb"
          ],
          "rows": [
            [
              "10A1",
              "Nguyễn Thị Bình",
              9.1
            ],
            [
              "10A2",
              "Phạm Minh Dung",
              8.4
            ],
            [
              "11A1",
              "Đỗ Minh Khoa",
              8.9
            ],
            [
              "12A1",
              "Bùi Ngọc Hân",
              9.4
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy ví dụ lấy Thủ khoa mỗi lớp ở trên.",
          "Thử chạy cả 3 hàm `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()` cạnh nhau trên bảng có điểm trùng nhau (ví dụ bảng `san_pham` xếp theo `nhom_sp` hoặc tạo 2 học sinh bằng điểm) để thấy tận mắt khác biệt `1,2,2,4` vs `1,2,2,3`!",
          "Thử ứng dụng `ROW_NUMBER()` trên CSDL Quản lý bán hàng để lấy **đơn hàng gần nhất (mới nhất)** của từng khách hàng."
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Xếp hạng sản phẩm trong từng nhóm hàng",
          "task": "Trên CSDL Quản lý bán hàng, dùng `RANK()` và `DENSE_RANK()` xếp hạng sản phẩm từ đắt đến rẻ trong từng `nhom_sp`."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Lấy đơn hàng gần nhất của từng khách hàng",
          "task": "Trên CSDL Quản lý bán hàng, dùng CTE + `ROW_NUMBER() OVER (PARTITION BY ma_kh ORDER BY ngay_dat DESC, ma_don DESC)` để lấy đúng 1 đơn hàng gần nhất của mỗi khách hàng."
        },
        "commonErrors": [
          {
            "err": "Quên mệnh đề `ORDER BY` bên trong `OVER (...)` khi dùng `RANK()` / `DENSE_RANK()`!",
            "fix": "Các hàm xếp hạng BẮT BUỘC phải có `ORDER BY` trong `OVER (...)` để biết tiêu chí xếp hạng nào cao hơn."
          },
          {
            "err": "Dùng `ROW_NUMBER()` cho bài toán \"Tìm mức lương cao thứ 2\" khi có 2 người đồng mức lương cao nhất!",
            "fix": "Nếu hai người cùng lương 30 triệu đứng đầu, `ROW_NUMBER() = 2` sẽ trả lại chính mức 30 triệu; hãy dùng **`DENSE_RANK() = 2`** để lấy đúng mức lương cao thứ hai khác biệt!"
          }
        ],
        "quiz": [
          {
            "q": "Với 4 điểm số `10, 9, 9, 8` sắp giảm dần, hàm `ROW_NUMBER()`, `RANK()` và `DENSE_RANK()` lần lượt cho ra các dãy hạng nào?",
            "opts": [
              "ROW_NUMBER: `1,2,3,4`; RANK: `1,2,2,4`; DENSE_RANK: `1,2,2,3`",
              "Cả ba đều ra `1,2,2,3`",
              "RANK ra `1,2,2,3`; DENSE_RANK ra `1,2,2,4`",
              "ROW_NUMBER ra `1,2,2,4`"
            ],
            "ans": 0,
            "exp": "RANK nhảy cóc qua hạng 3; DENSE_RANK nối tiếp không bỏ trống hạng; ROW_NUMBER không bao giờ trùng."
          },
          {
            "q": "Bài toán: \"Lấy ra TẤT CẢ nhân viên có mức lương cao thứ 2 của mỗi phòng ban (kể cả khi có nhiều người đồng mức cao nhất)\". Nên chọn hàm xếp hạng nào?",
            "opts": [
              "`DENSE_RANK() OVER (PARTITION BY ma_pb ORDER BY luong DESC)` rồi lọc `= 2`",
              "`ROW_NUMBER()` rồi lọc `= 2`",
              "`LIMIT 1 OFFSET 1`",
              "`COUNT(*)`"
            ],
            "ans": 0,
            "exp": "DENSE_RANK đảm bảo mức giá trị cao thứ 2 luôn mang hạng 2 dù có bao nhiêu người đồng hạng 1!"
          },
          {
            "q": "Bài toán: \"Với mỗi khách hàng, chỉ lấy đúng DUY NHẤT 1 đơn hàng gần đây nhất của họ\". Hàm xếp hạng nào phù hợp nhất?",
            "opts": [
              "`ROW_NUMBER() OVER (PARTITION BY ma_kh ORDER BY ngay_dat DESC, ma_don DESC)` rồi lọc `= 1`",
              "`RANK()` không có cột phụ",
              "`SUM()`",
              "`GROUP BY` không cần Window"
            ],
            "ans": 0,
            "exp": "ROW_NUMBER kèm cột phụ (`ma_don DESC`) đảm bảo mỗi khách chỉ ra đúng 1 dòng duy nhất."
          },
          {
            "q": "Tại sao hàm `LIMIT 3` thông thường KHÔNG thể giải trực tiếp bài toán \"Top 3 sản phẩm bán chạy nhất của MỖI danh mục\"?",
            "opts": [
              "Vì `LIMIT 3` cắt còn đúng 3 dòng cho TOÀN BỘ truy vấn chứ không lấy 3 dòng cho từng danh mục riêng biệt",
              "Vì LIMIT không chạy với ORDER BY",
              "Vì LIMIT chỉ nhận số chẵn",
              "Vì SQLite không có LIMIT"
            ],
            "ans": 0,
            "exp": "Top-N per Group phải dùng CTE + Window Function (`PARTITION BY danh_muc`)."
          },
          {
            "q": "Hàm cửa sổ `NTILE(4) OVER (ORDER BY diem_tb DESC)` thực hiện công việc gì?",
            "opts": [
              "Chia đều tập học sinh đã sắp xếp thành 4 nhóm phần tư (Quartiles: nhóm 1 Top 25%, nhóm 2, 3, 4)",
              "Lấy 4 học sinh đầu bảng",
              "Nhân điểm với 4",
              "Chỉ lấy học sinh có mã chia hết cho 4"
            ],
            "ans": 0,
            "exp": "NTILE(n) cực hữu ích khi phân nhóm khách hàng thành 4 hoặc 10 phân khúc (Quartile/Decile)."
          },
          {
            "q": "Vì sao khi viết `ROW_NUMBER() OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC)` nên thêm cột khóa chính làm tiêu chí phụ (`diem_tb DESC, ma_hs ASC`)?",
            "opts": [
              "Để thứ tự giữa các bản ghi bằng điểm nhau luôn xác định, ổn định và không thay đổi ngẫu nhiên giữa các lần chạy",
              "Vì ROW_NUMBER bắt buộc có ít nhất 2 cột",
              "Để tăng điểm cho học sinh mã nhỏ",
              "Không có tác dụng gì"
            ],
            "ans": 0,
            "exp": "Tie-breaker giúp kết quả truy vấn mang tính tất định (deterministic)."
          },
          {
            "q": "Các hàm `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()` có nhận đối số tên cột bên trong cặp ngoặc `()` của hàm không?",
            "opts": [
              "Không! Cặp ngoặc của hàm luôn để trống; tiêu chí xếp hạng nằm ở `ORDER BY` bên trong `OVER (...)`",
              "Bắt buộc viết `RANK(diem_tb)`",
              "Phải viết `ROW_NUMBER(*)`",
              "Phải viết số thứ tự bắt đầu `ROW_NUMBER(1)`"
            ],
            "ans": 0,
            "exp": "Viết đúng luôn là `RANK() OVER (ORDER BY diem_tb DESC)`."
          },
          {
            "q": "Để xóa các bản ghi trùng lặp (chỉ giữ lại 1 bản ghi có `id` nhỏ nhất cho mỗi email), kỹ thuật dùng `ROW_NUMBER()` thực hiện thế nào?",
            "opts": [
              "Đánh số `ROW_NUMBER() OVER (PARTITION BY email ORDER BY id ASC)` trong CTE và xóa các `id` có `rn > 1`",
              "Dùng `DELETE DISTINCT`",
              "Dùng `RANK() = 1`",
              "Dùng `DROP TABLE`"
            ],
            "ans": 0,
            "exp": "Khử trùng bằng `ROW_NUMBER() OVER (PARTITION BY ...)` là kỹ thuật làm sạch dữ liệu chuẩn công nghiệp."
          },
          {
            "q": "Với 3 sản phẩm có cùng mức giá `500.000₫` và 1 sản phẩm giá `300.000₫`, hàm `RANK() OVER (ORDER BY don_gia DESC)` gán hạng mấy cho sản phẩm `300.000₫`?",
            "opts": [
              "Hạng 4 (vì 3 sản phẩm đầu đồng hạng 1, nhảy qua hạng 2 và 3)",
              "Hạng 2",
              "Hạng 3",
              "Hạng 1"
            ],
            "ans": 0,
            "exp": "Ba sản phẩm đồng hạng 1 nên sản phẩm tiếp theo đứng hạng 1 + 3 = 4!"
          },
          {
            "q": "Cùng ví dụ trên (ba sản phẩm `500.000₫` và một sản phẩm `300.000₫`), hàm `DENSE_RANK()` gán hạng mấy cho sản phẩm `300.000₫`?",
            "opts": [
              "Hạng 2 (không nhảy cóc)",
              "Hạng 4",
              "Hạng 3",
              "Hạng 5"
            ],
            "ans": 0,
            "exp": "DENSE_RANK đánh số liên tiếp 1, 1, 1, 2."
          }
        ],
        "summary": "Nắm chắc bộ ba ROW_NUMBER (1,2,3,4), RANK (1,2,2,4), DENSE_RANK (1,2,2,3) cùng mẫu CTE Top-N per Group giúp bạn giải gọn mọi bài toán xếp hạng và phân tích nâng cao."
      },
      {
        "id": 55,
        "title": "Bài 55. Phân tích doanh thu, học tập và dữ liệu theo thời gian",
        "simId": "sim-analytics",
        "dbId": "sales",
        "objectives": [
          "Xây dựng các bài toán phân tích dữ liệu thực tế bằng SQL: **Tăng trưởng theo tháng (MoM Growth)**, **Phân tích Pareto 80/20 (Tỉ trọng tích lũy)** và **Phân nhóm khách hàng (RFM đơn giản)**.",
          "Kết hợp nhuần nhuyễn CTE nhiều bước + `STRFTIME` + `LAG()` + `SUM() OVER()` + `CASE WHEN`.",
          "Chuyển ngay bảng kết quả phân tích thành biểu đồ trực quan trên SQL Lab và đọc rút ra nhận định nghiệp vụ."
        ],
        "coreTheory": [
          "Phân tích dữ liệu theo thời gian (Time-Series Analytics) là kỹ năng cốt lõi của chuyên viên phân tích dữ liệu (Data Analyst). Nhờ kết hợp **CTE + `STRFTIME` + `LAG()` + `SUM() OVER()`**, bạn có thể tính trong DUY NHẤT một truy vấn SQL:\n1. **Doanh thu từng tháng** (`dt_thang`).\n2. **Doanh thu tháng trước** (`LAG(dt_thang) OVER (ORDER BY thang)`).\n3. **Tỉ lệ tăng trưởng MoM (%)**: `ROUND(100.0 * (dt_thang - dt_truoc) / NULLIF(dt_truoc, 0), 1)`.\n4. **Doanh thu lũy kế từ đầu năm (YTD – Year-to-Date)**: `SUM(dt_thang) OVER (ORDER BY thang)`.",
          "Trong phân tích giáo dục (CSDL Quản lý học sinh / Điểm học tập), bạn có thể tính **phân phối điểm theo thang xếp loại**, **xếp hạng tiến bộ giữa kỳ – cuối kỳ** (`diem_ck - diem_gk`) và **phát hiện sớm học sinh cần hỗ trợ** (những em có điểm giảm so với giữa kỳ hoặc thấp hơn trung bình lớp trên 1.0 điểm).",
          "Khi diễn giải số liệu phân tích, luôn kiểm tra **quy mô mẫu (sample size)** và **kỳ chưa kết thúc** (ví dụ so sánh tháng 3 mới đi qua 15 ngày với tháng 2 trọn 28 ngày sẽ gây ảo giác sụt giảm!)."
        ],
        "syntax": "-- Phân tích Doanh thu theo tháng, Tăng trưởng MoM (%) và Lũy kế YTD\nWITH dt_thang AS (\n  SELECT\n    STRFTIME('%Y-%m', dh.ngay_dat) AS thang,\n    SUM(ct.so_luong * ct.don_gia_ban) AS doanh_thu\n  FROM don_hang dh\n  JOIN chi_tiet_don ct ON dh.ma_don = ct.ma_don\n  WHERE dh.trang_thai = 'Hoàn thành'\n  GROUP BY STRFTIME('%Y-%m', dh.ngay_dat)\n)\nSELECT\n  thang,\n  doanh_thu,\n  LAG(doanh_thu) OVER (ORDER BY thang) AS dt_thang_truoc,\n  ROUND(100.0 * (doanh_thu - LAG(doanh_thu) OVER (ORDER BY thang)) / NULLIF(LAG(doanh_thu) OVER (ORDER BY thang), 0), 1) AS tang_truong_pct,\n  SUM(doanh_thu) OVER (ORDER BY thang) AS luy_ke_ytd\nFROM dt_thang\nORDER BY thang;",
        "dialectNotes": [
          "SQLite 3.45.2 (SQL Lab): Chạy hoàn hảo nguyên đoạn mã phân tích MoM + YTD ở trên!",
          "PostgreSQL: Thay `STRFTIME('%Y-%m', cot)` bằng `TO_CHAR(cot, 'YYYY-MM')` hoặc `DATE_TRUNC('month', cot)`.",
          "MySQL 8.0+: Thay `STRFTIME('%Y-%m', cot)` bằng `DATE_FORMAT(cot, '%Y-%m')`."
        ],
        "parts": [
          {
            "token": "WITH dt_thang AS (...)",
            "desc": "Bước 1 gom doanh thu hoàn thành sạch sẽ theo từng tháng."
          },
          {
            "token": "LAG(doanh_thu) OVER (ORDER BY thang)",
            "desc": "Bước 2 kéo doanh thu tháng liền trước sang cùng hàng để tính % tăng trưởng."
          },
          {
            "token": "SUM(doanh_thu) OVER (ORDER BY thang)",
            "desc": "Tính tổng doanh thu tích lũy YTD từ đầu năm."
          }
        ],
        "example": {
          "desc": "Chạy bảng phân tích Doanh thu tháng, Tăng trưởng MoM (%) và Lũy kế YTD trên CSDL Quản lý bán hàng:",
          "sql": "WITH dt_thang AS (SELECT STRFTIME('%Y-%m', dh.ngay_dat) AS thang, SUM(ct.so_luong * ct.don_gia_ban) AS doanh_thu FROM don_hang dh JOIN chi_tiet_don ct ON dh.ma_don = ct.ma_don WHERE dh.trang_thai = 'Hoàn thành' GROUP BY STRFTIME('%Y-%m', dh.ngay_dat)) SELECT thang, doanh_thu, LAG(doanh_thu) OVER (ORDER BY thang) AS thang_truoc, SUM(doanh_thu) OVER (ORDER BY thang) AS luy_ke FROM dt_thang ORDER BY thang;"
        },
        "expectedOutput": {
          "cols": [
            "thang",
            "doanh_thu",
            "thang_truoc",
            "luy_ke"
          ],
          "rows": [
            [
              "2026-01",
              16560000,
              null,
              16560000
            ],
            [
              "2026-02",
              17600000,
              16560000,
              34160000
            ],
            [
              "2026-03",
              15900000,
              17600000,
              50060000
            ]
          ]
        },
        "steps": [
          "Chạy truy vấn phân tích doanh thu theo tháng trên SQL Lab, rồi bấm nút **Biểu đồ** để xem trực tiếp biểu đồ đường tăng trưởng!",
          "Khám phá mô phỏng Phân tích dữ liệu bên dưới: chuyển đổi giữa chế độ Biểu đồ Cột, Biểu đồ Đường, Biểu đồ Tròn và Báo cáo tổng hợp.",
          "Thử chuyển sang CSDL \"2. Quản lý điểm học tập\" để phân tích mức độ tiến bộ `diem_ck - diem_gk` theo từng môn học."
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Phân tích tiến bộ học tập giữa kỳ – cuối kỳ",
          "task": "Trên CSDL Quản lý điểm học tập (`grades`), tính điểm giữa kỳ TB, điểm cuối kỳ TB và mức thay đổi `ROUND(AVG(diem_ck - diem_gk), 2)` theo từng môn học."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Phân tích tỷ trọng tích lũy Pareto theo sản phẩm",
          "task": "Trên CSDL Quản lý bán hàng, tính doanh thu từng sản phẩm, tỷ trọng % và tỷ trọng % cộng dồn (`SUM(dt) OVER (ORDER BY dt DESC) * 100.0 / SUM(dt) OVER ()`) để tìm nhóm sản phẩm đóng góp 80% doanh thu."
        },
        "commonErrors": [
          {
            "err": "Tính % tăng trưởng MoM trực tiếp bằng `(hien_tai - truoc) / truoc` mà quên `NULLIF(truoc, 0)` hoặc quên nhân `100.0`.",
            "fix": "Luôn dùng `ROUND(100.0 * (cur - prev) / NULLIF(prev, 0), 1)` để an toàn trên cả SQLite và PostgreSQL."
          },
          {
            "err": "So sánh tháng mới có dữ liệu 10 ngày với tháng trước đủ 30 ngày rồi kết luận doanh số lao dốc!",
            "fix": "Phải so sánh cùng số ngày (MTD vs MTD) hoặc chuẩn hóa theo doanh thu bình quân mỗi ngày."
          }
        ],
        "quiz": [
          {
            "q": "Chỉ số **MoM Growth (Month-over-Month Growth)** được tính bằng công thức nào?",
            "opts": [
              "`(Doanh thu tháng này − Doanh thu tháng trước) / Doanh thu tháng trước × 100%`",
              "`Doanh thu tháng này + Doanh thu tháng trước`",
              "`Doanh thu tháng trước / Doanh thu tháng này`",
              "`Doanh thu năm / 12`"
            ],
            "ans": 0,
            "exp": "MoM đo tốc độ tăng trưởng tương đối so với tháng liền trước."
          },
          {
            "q": "Tại dòng tháng ĐẦU TIÊN trong chuỗi thời gian, hàm `LAG(doanh_thu) OVER (ORDER BY thang)` trả về giá trị nào?",
            "opts": [
              "NULL (vì chưa có tháng nào đứng trước đó)",
              "0",
              "Doanh thu tháng cuối",
              "Báo lỗi"
            ],
            "ans": 0,
            "exp": "Bạn có thể truyền tham số thứ 3 `LAG(doanh_thu, 1, 0)` nếu muốn thay NULL bằng 0."
          },
          {
            "q": "Chỉ số **YTD (Year-to-Date)** là gì và được tính trong SQL bằng hàm cửa sổ nào?",
            "opts": [
              "Tổng tích lũy từ đầu năm đến thời điểm đang xét; tính bằng `SUM(doanh_thu) OVER (PARTITION BY nam ORDER BY thang)`",
              "Doanh thu trung bình mỗi ngày",
              "Số lượng khách hàng mới hôm nay",
              "Chi phí quảng cáo"
            ],
            "ans": 0,
            "exp": "PARTITION BY nam đặt lại tổng cộng dồn về 0 mỗi khi sang năm mới!"
          },
          {
            "q": "Trong phân tích **Pareto (80/20)** sản phẩm, để tính tỷ trọng % cộng dồn từ sản phẩm doanh thu cao nhất xuống thấp nhất, ta cần kết hợp gì?",
            "opts": [
              "CTE tính doanh thu từng sản phẩm + `SUM(dt) OVER (ORDER BY dt DESC)` chia cho `SUM(dt) OVER ()`",
              "Chỉ cần `COUNT(*)`",
              "Dùng `CROSS JOIN`",
              "Dùng `DROP INDEX`"
            ],
            "ans": 0,
            "exp": "Tỷ trọng cộng dồn cho thấy ngay top 20% sản phẩm chủ lực đang gánh bao nhiêu % doanh thu."
          },
          {
            "q": "Trong phân tích hành vi khách hàng **RFM**, 3 chữ cái R–F–M đại diện cho các chỉ số nào?",
            "opts": [
              "Recency (Lần mua gần nhất), Frequency (Tần suất mua), Monetary (Tổng tiền chi tiêu)",
              "Row, Field, Model",
              "Read, Format, Merge",
              "Rank, Filter, Max"
            ],
            "ans": 0,
            "exp": "Cả 3 chỉ số RFM đều tính cực kỳ gọn bằng `MAX(ngay_dat)`, `COUNT(ma_don)` và `SUM(tong_tien)` trong SQL!"
          },
          {
            "q": "Khi phân tích doanh thu theo tháng mà tháng 2 không có bất kỳ đơn hàng nào, `GROUP BY thang` từ bảng `don_hang` sẽ có hiện tượng gì?",
            "opts": [
              "Tháng 2 biến mất khỏi kết quả (bị khuyết kỳ); muốn hiển thị tháng 2 = 0 cần tạo bảng lịch các tháng (hoặc Recursive CTE) rồi `LEFT JOIN`!",
              "Tự động sinh ra dòng tháng 2 bằng 0",
              "Báo lỗi cú pháp",
              "Chuyển tháng 3 thành tháng 2"
            ],
            "ans": 0,
            "exp": "Xử lý khoảng trống chuỗi thời gian (Date Spine + LEFT JOIN) là mẹo cực đắt giá của Data Analyst."
          },
          {
            "q": "Trong CSDL Quản lý điểm học tập, biểu thức `AVG(diem_ck - diem_gk)` lớn hơn 0 cho biết điều gì?",
            "opts": [
              "Mặt bằng chung điểm cuối kỳ của nhóm đã tiến bộ (cao hơn) so với điểm giữa kỳ",
              "Tất cả mọi học sinh đều đạt điểm 10",
              "Số học sinh tăng lên",
              "Điểm giữa kỳ cao hơn điểm cuối kỳ"
            ],
            "ans": 0,
            "exp": "Đo độ chênh lệch cặp (Paired Difference) phản ánh trực tiếp sự tiến bộ."
          },
          {
            "q": "Để tính tỷ lệ giữ chân hoặc mức tăng trưởng mà không bị lỗi chia cho 0 khi kỳ trước bằng 0, ta bọc mẫu số bằng hàm nào?",
            "opts": [
              "`NULLIF(dt_truoc, 0)`",
              "`ABS(dt_truoc)`",
              "`ROUND(dt_truoc, 0)`",
              "`TRIM(dt_truoc)`"
            ],
            "ans": 0,
            "exp": "NULLIF biến 0 thành NULL để phép chia trả NULL an toàn thay vì sập lỗi."
          },
          {
            "q": "Nếu bảng dữ liệu tháng 3 mới chỉ ghi nhận doanh số đến ngày 10/03, việc so sánh tổng doanh thu tháng 3 với trọn tháng 2 (28 ngày) mắc sai lầm phân tích nào?",
            "opts": [
              "So sánh kỳ chưa trọn vẹn (Partial Period Bias) gây hiểu nhầm doanh thu sụt mạnh; cần so cùng mốc 10 ngày đầu tháng hoặc bình quân ngày",
              "Sai công thức SUM",
              "Thiếu khóa chính",
              "Sai định dạng UTF-8"
            ],
            "ans": 0,
            "exp": "Tư duy phân tích dữ liệu đòi hỏi luôn kiểm tra ngữ cảnh thời gian của số liệu."
          },
          {
            "q": "Sau khi chạy câu lệnh phân tích doanh thu trên SQL Lab, cách nhanh nhất để trình bày xu hướng cho lãnh đạo hoặc giáo viên là gì?",
            "opts": [
              "Chuyển sang biểu đồ cột/đường ngay trong SQL Lab hoặc xuất tệp CSV/báo cáo in",
              "Chụp ảnh đoạn mã CREATE TABLE",
              "Đọc từng dòng số liệu bằng miệng",
              "Xóa bớt cột thời gian"
            ],
            "ans": 0,
            "exp": "Trực quan hóa kết hợp bảng số liệu giúp người xem nắm bắt xu hướng chỉ trong vài giây."
          }
        ],
        "summary": "Kết hợp CTE, Window Functions (LAG, SUM OVER) và trực quan hóa biểu đồ biến SQL thành nền tảng phân tích dữ liệu kinh doanh và giáo dục siêu mạnh."
      },
      {
        "id": 56,
        "title": "Bài 56. EXPLAIN và tối ưu hiệu năng truy vấn",
        "simId": "sim-index",
        "dbId": "sales",
        "objectives": [
          "Đọc hiểu kế hoạch thực thi truy vấn bằng **`EXPLAIN QUERY PLAN`** (SQLite), **`EXPLAIN`** (MySQL) và **`EXPLAIN ANALYZE`** (PostgreSQL).",
          "Nắm vững 6 nguyên tắc vàng tối ưu truy vấn SQL: dùng Index hợp lý, viết điều kiện **SARGable**, tránh `SELECT *`, lọc sớm trước khi JOIN, chọn `UNION ALL` thay `UNION` khi không cần khử trùng và tối ưu phân trang.",
          "Phân biệt chính xác **kế hoạch thực thi (Query Plan)** với **thời gian đo thực tế** trên dữ liệu lớn vs dữ liệu nhỏ."
        ],
        "coreTheory": [
          "SQL là ngôn ngữ **khai báo (Declarative)**: bạn chỉ nói *MUỐN LẤY GÌ*, còn **Bộ tối ưu truy vấn (Query Optimizer)** của DBMS quyết định *CÁCH LẤY NHANH NHẤT* (quét toàn bảng hay tra B-Tree Index, nối bảng nào trước, sắp xếp trên RAM hay đĩa). Lệnh **`EXPLAIN QUERY PLAN`** (trên SQLite/SQL Lab) chính là \"máy chụp X-quang\" cho bạn thấy rõ quyết định của Query Optimizer!",
          "Sáu nguyên tắc vàng tối ưu SQL thực chiến:\n1. **Viết điều kiện SARGable** (Search ARGument able): ĐỪNG bọc cột có Index vào hàm (`WHERE STRFTIME('%Y', ngay) = '2026'` hoặc `WHERE don_gia * 2 > 1000000`); hãy biến đổi vế phải (`ngay >= '2026-01-01' AND ngay < '2027-01-01'`, `don_gia > 500000`)!\n2. **Tránh `SELECT *`** trong ứng dụng thật: chỉ lấy đúng các cột cần thiết (thậm chí tận dụng được **Covering Index** đọc ngay trên cây Index không cần chạm bảng gốc!).\n3. **Đặt Index cho cột Khóa ngoại (`JOIN ON`) và cột lọc chính (`WHERE`)**.\n4. **Lọc dữ liệu sớm bằng `WHERE`** trước khi `GROUP BY` hay `JOIN`.\n5. **Dùng `EXISTS` thay `JOIN + DISTINCT`** khi chỉ cần kiểm tra tồn tại, và **`UNION ALL` thay `UNION`** khi không trùng.\n6. **Tránh `OFFSET` quá lớn** (`OFFSET 1000000`) trên bảng triệu dòng — dùng **Keyset Pagination (`WHERE id > last_id LIMIT 20`)** siêu nhanh!",
          "Luôn nhớ: **Đừng tối ưu mò mẫm!** Hãy đo bằng `EXPLAIN QUERY PLAN` trước và sau khi sửa để xác nhận sự cải thiện thực sự."
        ],
        "syntax": "-- Chụp X-quang kế hoạch truy vấn trên SQLite (SQL Lab)\nEXPLAIN QUERY PLAN\nSELECT dh.ma_don, kh.ho_ten, dh.ngay_dat\nFROM don_hang dh\nJOIN khach_hang kh ON dh.ma_kh = kh.ma_kh\nWHERE dh.ngay_dat >= '2026-02-01' AND dh.ngay_dat < '2026-03-01';",
        "dialectNotes": [
          "SQLite (SQL Lab): `EXPLAIN QUERY PLAN <SELECT ...>` — chú ý phân biệt `SCAN` (chậm trên bảng lớn) vs `SEARCH ... USING INDEX` / `USING COVERING INDEX` (rất nhanh!).",
          "MySQL: `EXPLAIN <SELECT ...>` hoặc `EXPLAIN ANALYZE <SELECT ...>` (MySQL 8.0.18+).",
          "PostgreSQL: `EXPLAIN (ANALYZE, BUFFERS) <SELECT ...>` — cho thấy cả thời gian thật lẫn số trang bộ nhớ đọc từ cache/đĩa."
        ],
        "parts": [
          {
            "token": "EXPLAIN QUERY PLAN",
            "desc": "Hiển thị cây chiến lược thực thi mà SQLite chọn mà không cần sửa dữ liệu."
          },
          {
            "token": "ngay_dat >= '2026-02-01' AND ngay_dat < '2026-03-01'",
            "desc": "Điều kiện khoảng SARGable cho phép tận dụng hoàn hảo B-Tree Index trên `ngay_dat`."
          },
          {
            "token": "USING COVERING INDEX",
            "desc": "Cảnh giới tối ưu cao nhất: mọi cột cần thiết đều có sẵn trong Index, không phải đọc lại bảng gốc!"
          }
        ],
        "example": {
          "desc": "Tạo Covering Index và kiểm chứng `USING COVERING INDEX` ngay trên SQL Lab:",
          "sql": "CREATE INDEX IF NOT EXISTS idx_hs_lop_diem ON hoc_sinh(ma_lop, diem_tb); EXPLAIN QUERY PLAN SELECT ma_lop, AVG(diem_tb) FROM hoc_sinh GROUP BY ma_lop;"
        },
        "expectedOutput": {
          "cols": [
            "id",
            "parent",
            "notused",
            "detail"
          ],
          "rows": [
            [
              5,
              0,
              0,
              "SCAN hoc_sinh USING COVERING INDEX idx_hs_lop_diem"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh), chạy ví dụ Covering Index ở trên để thấy dòng `USING COVERING INDEX` xuất hiện thật sự!",
          "Thử so sánh `EXPLAIN QUERY PLAN` giữa `WHERE STRFTIME('%Y', ngay_dat) = '2026'` với `WHERE ngay_dat >= '2026-01-01'` sau khi tạo Index trên `don_hang(ngay_dat)`.",
          "Khám phá mô phỏng INDEX bên dưới để thấy sự khác biệt độ phức tạp giữa $O(N)$ và $O(\\log N)$ khi bảng mở rộng lên 1.000.000 bản ghi."
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Viết lại điều kiện SARGable",
          "task": "Sửa 3 điều kiện chưa tối ưu sau thành dạng SARGable tận dụng được Index: (1) `WHERE don_gia / 1000 > 500`; (2) `WHERE SUBSTR(ma_lop, 1, 2) = '10'`; (3) `WHERE STRFTIME('%Y-%m', ngay_dat) = '2026-03'`."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tối ưu truy vấn JOIN nhiều bảng bằng Index",
          "task": "Trên CSDL Quản lý bán hàng, chạy `EXPLAIN QUERY PLAN` cho truy vấn tìm đơn hàng của khách `ma_kh = 2` kèm chi tiết sản phẩm; tạo các Index phù hợp trên khóa ngoại để chuyển các bước `SCAN` thành `SEARCH USING INDEX`."
        },
        "commonErrors": [
          {
            "err": "Dùng `OFFSET 500000 LIMIT 20` để phân trang ở trang thứ 25.000 làm DBMS phải đọc và vứt bỏ 500.000 dòng đầu mỗi lần tải trang!",
            "fix": "Với bảng lớn cần phân trang sâu, dùng Keyset/Cursor Pagination: `WHERE id > 500000 ORDER BY id LIMIT 20` (chạy $O(\\log N)$ tức thì!)."
          },
          {
            "err": "Thấy một bảng 10 dòng có `SCAN` trong `EXPLAIN QUERY PLAN` rồi hoảng sợ tưởng truy vấn bị chậm.",
            "fix": "Với bảng siêu nhỏ (vài chục dòng), Query Optimizer cố ý chọn `SCAN` vì đọc thẳng 1 trang bộ nhớ nhanh hơn đi qua cây Index!"
          }
        ],
        "quiz": [
          {
            "q": "Điều kiện lọc nào dưới đây là **SARGable** (có thể tận dụng hiệu quả B-Tree Index trên cột `ngay_dat`)?",
            "opts": [
              "WHERE ngay_dat >= '2026-03-01' AND ngay_dat < '2026-04-01'",
              "WHERE STRFTIME('%Y-%m', ngay_dat) = '2026-03'",
              "WHERE YEAR(ngay_dat) = 2026 AND MONTH(ngay_dat) = 3",
              "WHERE ngay_dat LIKE '%-03-%'"
            ],
            "ans": 0,
            "exp": "Giữ nguyên cột `ngay_dat` ở vế trái không bọc hàm giúp DBMS tra thẳng trên cây B-Tree."
          },
          {
            "q": "**Covering Index** (Chỉ mục bao phủ) giúp tăng tốc truy vấn bằng cơ chế nào?",
            "opts": [
              "Chứa sẵn toàn bộ các cột cần dùng trong `WHERE/GROUP BY/SELECT` ngay bên trong cây Index nên DBMS không cần quay lại đọc bảng dữ liệu gốc",
              "Tự động nén dữ liệu thành file ZIP",
              "Xóa bỏ bảng dữ liệu gốc",
              "Bỏ qua điều kiện WHERE"
            ],
            "ans": 0,
            "exp": "Tránh bước tra cứu ngược (table lookup) giúp giảm mạnh số lần đọc đĩa."
          },
          {
            "q": "Trong phân trang trên bảng có 5 triệu bản ghi, vì sao **Keyset Pagination (`WHERE id > last_seen_id ORDER BY id LIMIT 20`)** vượt trội hơn `LIMIT 20 OFFSET 2000000`?",
            "opts": [
              "Vì nó nhảy thẳng tới vị trí `last_seen_id` bằng Index ($O(\\log N)$) thay vì phải đếm và bỏ qua 2 triệu dòng đầu tiên!",
              "Vì không cần mệnh đề LIMIT",
              "Vì không cần Index",
              "Vì bỏ qua các bản ghi chẵn"
            ],
            "ans": 0,
            "exp": "Keyset/Cursor Pagination giữ tốc độ hằng định dù ở trang 1 hay trang 100.000."
          },
          {
            "q": "Lệnh `EXPLAIN ANALYZE` trong PostgreSQL khác gì `EXPLAIN` thông thường?",
            "opts": [
              "`EXPLAIN ANALYZE` thực sự chạy câu lệnh và in ra cả thời gian thực thi thật lẫn số dòng thực tế so với ước lượng; còn `EXPLAIN` chỉ ước lượng kế hoạch mà không chạy",
              "Hai lệnh giống hệt nhau",
              "`EXPLAIN ANALYZE` xóa bảng sau khi chạy",
              "`EXPLAIN` luôn chạy chậm hơn"
            ],
            "ans": 0,
            "exp": "Lưu ý: nếu chạy `EXPLAIN ANALYZE` với `DELETE/UPDATE`, hãy bọc trong `BEGIN; ... ROLLBACK;`!"
          },
          {
            "q": "Trong 2 cách viết tìm học sinh lớp khối 10: (A) `WHERE SUBSTR(ma_lop, 1, 2) = '10'` và (B) `WHERE ma_lop LIKE '10%'`, cách nào tối ưu hơn cho Index trên `ma_lop`?",
            "opts": [
              "Cách (B) `LIKE '10%'` vì không bọc hàm lên cột và có tiền tố cố định nên dùng được B-Tree Index",
              "Cách (A) nhanh hơn",
              "Cả hai đều không dùng được Index",
              "Cách (B) sai kết quả"
            ],
            "ans": 0,
            "exp": "Tránh gọi hàm lên cột đã đánh Index bất cứ khi nào viết được dạng khoảng hoặc tiền tố."
          },
          {
            "q": "Tại sao dùng `SELECT *` trong mã nguồn ứng dụng thực tế thường bị coi là thói quen xấu về hiệu năng?",
            "opts": [
              "Đọc và truyền qua mạng nhiều cột không cần thiết (nhất là cột văn bản lớn), đồng thời làm mất cơ hội tận dụng Covering Index",
              "Vì `SELECT *` bị cấm trong SQL chuẩn",
              "Vì `SELECT *` luôn trả về 0 dòng",
              "Vì `SELECT *` làm hỏng khóa chính"
            ],
            "ans": 0,
            "exp": "Luôn liệt kê rõ đúng những cột ứng dụng thực sự sử dụng."
          },
          {
            "q": "Lỗi hiệu năng kinh điển **\"N+1 Query Problem\"** trong lập trình ứng dụng CSDL là gì?",
            "opts": [
              "Chạy 1 câu lệnh lấy N bản ghi (ví dụ 100 khách hàng), sau đó chạy vòng lặp gửi thêm N câu truy vấn lẻ tẻ (100 lần gọi CSDL) để lấy đơn hàng của từng người thay vì dùng 1 câu `JOIN` hoặc `IN`!",
              "Bảng có N+1 cột",
              "Viết thừa 1 dấu phẩy",
              "Tạo N+1 khóa chính"
            ],
            "ans": 0,
            "exp": "Gộp thành 1 câu `JOIN` hoặc `WHERE ma_kh IN (...)` giải quyết triệt để N+1 Query."
          },
          {
            "q": "Khi bảng chỉ có 5 dòng dữ liệu, vì sao `EXPLAIN QUERY PLAN` đôi khi vẫn hiển thị `SCAN` dù bạn đã tạo Index?",
            "opts": [
              "Vì bộ tối ưu (Query Optimizer) tính toán thấy quét thẳng 5 dòng trong 1 trang bộ nhớ còn nhanh hơn bước nhảy qua cây Index",
              "Vì Index bị hỏng",
              "Vì quên từ khóa WHERE",
              "Vì SQLite không có Optimizer"
            ],
            "ans": 0,
            "exp": "Query Optimizer chọn kế hoạch có chi phí (cost) thấp nhất dựa trên thống kê dữ liệu."
          },
          {
            "q": "Trong `WHERE don_gia * 1.1 > 1100000`, làm sao viết lại để tận dụng Index trên cột `don_gia`?",
            "opts": [
              "`WHERE don_gia > 1100000 / 1.1` (đưa phép tính sang vế hằng số bên phải, giữ nguyên cột đơn độc ở vế trái)",
              "`WHERE don_gia * 1.1 - 1100000 > 0`",
              "`WHERE ROUND(don_gia) > 1000000`",
              "Không có cách nào"
            ],
            "ans": 0,
            "exp": "Cô lập cột cần tra ở một vế là mẹo SARGable cực kỳ hiệu quả."
          },
          {
            "q": "Lệnh `ANALYZE;` trong SQLite và PostgreSQL giúp ích gì cho bộ tối ưu truy vấn?",
            "opts": [
              "Thu thập và cập nhật số liệu thống kê phân bố dữ liệu bảng/chỉ mục để Query Optimizer chọn kế hoạch thực thi chuẩn xác hơn",
              "Tự động xóa dữ liệu trùng",
              "Tạo thêm khóa ngoại",
              "Xuất báo cáo sang PDF"
            ],
            "ans": 0,
            "exp": "Thống kê tươi mới giúp bộ tối ưu ước lượng đúng số dòng và chọn đúng Index."
          }
        ],
        "summary": "EXPLAIN QUERY PLAN giúp bạn nhìn thấu cách DBMS thực thi truy vấn; kết hợp điều kiện SARGable, Index chiến lược, Covering Index và Keyset Pagination tạo nên những câu SQL tốc độ cao."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 14 – Phân tích dữ liệu và Tối ưu SQL",
      "questions": [
        {
          "q": "Mệnh đề nào cho phép hàm tổng hợp tính trên từng phân vùng nhóm mà KHÔNG gộp mất từng bản ghi chi tiết?",
          "opts": [
            "`OVER (PARTITION BY ...)`",
            "`GROUP BY ...`",
            "`HAVING ...`",
            "`DISTINCT ...`"
          ],
          "ans": 0,
          "exp": "Window Function giữ nguyên từng dòng chi tiết."
        },
        {
          "q": "Với bộ điểm `9.5, 9.0, 9.0, 8.5`, hai hàm `RANK()` và `DENSE_RANK()` gán hạng cho mức `8.5` lần lượt là gì?",
          "opts": [
            "Hạng 4 (RANK) và Hạng 3 (DENSE_RANK)",
            "Hạng 3 và Hạng 4",
            "Đều là Hạng 3",
            "Đều là Hạng 4"
          ],
          "ans": 0,
          "exp": "RANK nhảy cóc; DENSE_RANK liên tiếp."
        },
        {
          "q": "Hàm cửa sổ nào lấy giá trị của dòng LIỀN TRƯỚC theo thứ tự `ORDER BY` để tính % tăng trưởng theo tháng?",
          "opts": [
            "`LAG()`",
            "`LEAD()`",
            "`FIRST()`",
            "`MIN()`"
          ],
          "ans": 0,
          "exp": "LAG lùi về dòng trước; LEAD tiến sang dòng sau."
        },
        {
          "q": "Cách viết lọc theo năm 2026 nào là SARGable (tận dụng được Index trên cột `ngay_dat`)?",
          "opts": [
            "WHERE ngay_dat >= '2026-01-01' AND ngay_dat < '2027-01-01'",
            "WHERE STRFTIME('%Y', ngay_dat) = '2026'",
            "WHERE YEAR(ngay_dat) = 2026",
            "WHERE ngay_dat LIKE '%2026%'"
          ],
          "ans": 0,
          "exp": "Không bọc hàm lên cột có Index."
        },
        {
          "q": "Trong `EXPLAIN QUERY PLAN` của SQLite, dòng `USING COVERING INDEX` mang ý nghĩa gì?",
          "opts": [
            "Mọi cột truy vấn cần đều lấy trực tiếp từ cây Index mà không cần đọc thêm bảng gốc — mức tối ưu rất cao!",
            "Truy vấn không dùng được Index",
            "Index đang bị lỗi cần xóa",
            "Bảng đang bị khóa"
          ],
          "ans": 0,
          "exp": "Covering Index giảm thiểu tối đa chi phí đọc dữ liệu."
        }
      ]
    }
  },
  {
    "id": 15,
    "title": "Chương 15. Dự án thực hành tổng hợp",
    "desc": "Vận dụng toàn diện kiến thức 14 chương để thiết kế, cài đặt, truy vấn phân tích và bảo vệ 4 dự án CSDL thực tế hoàn chỉnh.",
    "lessons": [
      {
        "id": 57,
        "title": "Bài 57. Xây dựng cơ sở dữ liệu quản lý học sinh",
        "simId": "sim-erd",
        "dbId": "school",
        "objectives": [
          "Thiết kế hoàn chỉnh CSDL **Quản lý học sinh & Điểm học tập** đạt chuẩn 3NF từ phân tích nghiệp vụ thực tế.",
          "Triển khai đầy đủ bảng, khóa chính, khóa ngoại, ràng buộc `CHECK/NOT NULL/DEFAULT`, chỉ mục `INDEX`, khung nhìn `VIEW` và `TRIGGER` kiểm soát dữ liệu.",
          "Xây dựng bộ truy vấn báo cáo nhà trường: bảng xếp hạng lớp, thủ khoa từng khối, phân bố học lực và thống kê câu lạc bộ."
        ],
        "coreTheory": [
          "**Bài toán dự án 1**: Xây dựng hệ thống quản lý học sinh trường THPT gồm 4 thực thể cốt lõi đã chuẩn hóa 3NF: `giao_vien` (giáo viên chủ nhiệm/bộ môn), `lop` (lớp học, khối, phòng học, khóa ngoại `ma_gvcn`), `hoc_sinh` (hồ sơ học sinh giả lập, khóa ngoại `ma_lop`, điểm TB `CHECK (0..10)`) và `clb_tham_gia` (quan hệ nhiều–nhiều giữa học sinh và câu lạc bộ).",
          "**Quy trình 5 bước thực hiện một dự án CSDL chuẩn kỹ sư**: (1) Phân tích yêu cầu & vẽ sơ đồ ERD đạt 3NF; (2) Viết script DDL khởi tạo bảng + ràng buộc + Index; (3) Nạp bộ dữ liệu kiểm thử giả lập đa dạng (có cả trường hợp biên như lớp 0 học sinh, điểm biên 8.0, học sinh chưa vào CLB); (4) Viết bộ truy vấn nghiệp vụ (JOIN, CTE, Window Functions, VIEW); (5) Kiểm thử toàn vẹn (thử chèn dữ liệu sai để xác nhận khóa ngoại/CHECK chặn đúng!).",
          "Toàn bộ dữ liệu trong dự án đều là **dữ liệu giả lập an toàn**, chạy trực tiếp trên SQL Lab và lưu được về máy thành tệp `.sql` hoặc `.sqlite` để nộp bài!"
        ],
        "syntax": "-- Báo cáo tổng hợp thi đua toàn trường theo từng lớp (Dự án 1)\nWITH xh_lop AS (\n  SELECT\n    l.ma_lop, l.khoi, gv.ho_ten AS gvcn,\n    COUNT(hs.ma_hs) AS si_so,\n    ROUND(AVG(hs.diem_tb), 2) AS tb_lop,\n    SUM(CASE WHEN hs.diem_tb >= 8.0 THEN 1 ELSE 0 END) AS so_gioi\n  FROM lop l\n  JOIN giao_vien gv ON l.ma_gvcn = gv.ma_gv\n  LEFT JOIN hoc_sinh hs ON l.ma_lop = hs.ma_lop\n  GROUP BY l.ma_lop, l.khoi, gv.ho_ten\n)\nSELECT\n  ma_lop, gvcn, si_so, tb_lop, so_gioi,\n  RANK() OVER (ORDER BY tb_lop DESC) AS xep_hang_truong\nFROM xh_lop\nORDER BY xep_hang_truong, ma_lop;",
        "dialectNotes": [
          "Đoạn script dự án chạy thực tế 100% trên SQL Lab (SQLite 3.45.2) và tương thích hoàn toàn chuẩn ANSI SQL trên PostgreSQL & MySQL 8.0+!"
        ],
        "parts": [
          {
            "token": "LEFT JOIN hoc_sinh hs",
            "desc": "Bảo toàn cả lớp học chưa có học sinh nào."
          },
          {
            "token": "SUM(CASE WHEN diem_tb >= 8.0 ...)",
            "desc": "Đếm số học sinh Giỏi của mỗi lớp."
          },
          {
            "token": "RANK() OVER (ORDER BY tb_lop DESC)",
            "desc": "Tự động xếp hạng thi đua toàn trường theo điểm trung bình lớp."
          }
        ],
        "example": {
          "desc": "Chạy bảng xếp hạng thi đua các lớp kèm GVCN và số lượng học sinh Giỏi:",
          "sql": "WITH xh_lop AS (SELECT l.ma_lop, gv.ho_ten AS gvcn, COUNT(hs.ma_hs) AS si_so, ROUND(AVG(hs.diem_tb), 2) AS tb_lop, SUM(CASE WHEN hs.diem_tb >= 8.0 THEN 1 ELSE 0 END) AS so_gioi FROM lop l JOIN giao_vien gv ON l.ma_gvcn = gv.ma_gv LEFT JOIN hoc_sinh hs ON l.ma_lop = hs.ma_lop GROUP BY l.ma_lop, gv.ho_ten) SELECT ma_lop, gvcn, si_so, tb_lop, so_gioi, RANK() OVER (ORDER BY tb_lop DESC) AS hang FROM xh_lop ORDER BY hang, ma_lop;"
        },
        "expectedOutput": {
          "cols": [
            "ma_lop",
            "gvcn",
            "si_so",
            "tb_lop",
            "so_gioi",
            "hang"
          ],
          "rows": [
            [
              "12A1",
              "Phạm Quốc Thắng",
              3,
              8.6,
              3,
              1
            ],
            [
              "10A1",
              "Nguyễn Thị Lan",
              3,
              8.27,
              2,
              2
            ],
            [
              "11A1",
              "Lê Văn Hùng",
              3,
              8.2,
              2,
              3
            ],
            [
              "10A2",
              "Trần Thị Mai",
              3,
              7.77,
              1,
              4
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab chọn CSDL \"1. Quản lý học sinh\" và mở thẻ **Dự án** để xem đầy đủ yêu cầu nghiệm thu của Dự án 1.",
          "Chạy truy vấn báo cáo thi đua toàn trường ở trên và bấm nút **Biểu đồ** để trực quan hóa điểm trung bình giữa các lớp.",
          "Bổ sung thêm `INDEX` cho `hoc_sinh(ma_lop)` và 1 `VIEW v_thu_khoa_lop` rồi lưu dự án ra tệp `.sql`."
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Báo cáo học sinh tham gia CLB",
          "task": "Trên CSDL Quản lý học sinh, liệt kê tất cả học sinh kèm số CLB đang tham gia (kể cả học sinh tham gia 0 CLB) và sắp giảm dần theo số CLB."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Hoàn thiện gói DDL + VIEW + Trigger cho dự án Trường học",
          "task": "Mở rộng CSDL Quản lý học sinh: thêm bảng `khen_thuong`, tạo Trigger `AFTER UPDATE OF diem_tb` tự động ghi nhận khi một học sinh đạt từ 9.0 trở lên, và xuất tệp `.sql` nộp dự án."
        },
        "commonErrors": [
          {
            "err": "Đặt tên cột không đồng nhất giữa các bảng (lúc `id_lop`, lúc `maLop`, lúc `lop_id`) làm viết JOIN rất dễ nhầm.",
            "fix": "Thống nhất một quy ước đặt tên xuyên suốt toàn bộ dự án (ví dụ `snake_case`: `ma_lop`, `ma_hs`, `ma_gv`)."
          },
          {
            "err": "Quên kiểm thử dữ liệu biên (học sinh chưa có CLB, điểm bằng đúng ngưỡng 8.0, tên trùng nhau).",
            "fix": "Luôn kiểm tra biên `>=` vs `>` và dùng `LEFT JOIN` + `COALESCE` cho các báo cáo đầy đủ."
          }
        ],
        "quiz": [
          {
            "q": "Trong CSDL Quản lý học sinh 3NF, quan hệ giữa bảng `lop` và bảng `hoc_sinh` là quan hệ loại nào?",
            "opts": [
              "1 – nhiều (1 lớp có nhiều học sinh; mỗi học sinh thuộc 1 lớp)",
              "1 – 1",
              "nhiều – nhiều",
              "Không có quan hệ"
            ],
            "ans": 0,
            "exp": "Do đó khóa ngoại `ma_lop` được đặt ở phía nhiều (`hoc_sinh`)."
          },
          {
            "q": "Trong bảng `hoc_sinh`, ràng buộc nào chặn không cho nhập nhầm điểm `-1.5` hoặc `12.0`?",
            "opts": [
              "`CHECK (diem_tb >= 0 AND diem_tb <= 10)`",
              "`NOT NULL`",
              "`UNIQUE`",
              "`DEFAULT 0`"
            ],
            "ans": 0,
            "exp": "Ràng buộc miền giá trị CHECK bảo vệ dữ liệu nghiệp vụ ngay tại tầng CSDL."
          },
          {
            "q": "Vì sao bảng `clb_tham_gia(ma_hs, ten_clb)` cần tách thành bảng riêng thay vì lưu chuỗi `\"CLB Tin, CLB Robot\"` trong bảng `hoc_sinh`?",
            "opts": [
              "Để đạt chuẩn 1NF (giá trị nguyên tố), cho phép 1 học sinh tham gia nhiều CLB và dễ dàng thống kê bằng `GROUP BY`",
              "Vì SQL không lưu được dấu phẩy",
              "Để tăng số lượng bảng cho đẹp",
              "Để xóa học sinh nhanh hơn"
            ],
            "ans": 0,
            "exp": "Quan hệ n–n luôn được biểu diễn bằng bảng trung gian chuẩn 1NF/3NF."
          },
          {
            "q": "Khi lập báo cáo sĩ số tất cả các lớp học trong trường, vì sao nên dùng `lop LEFT JOIN hoc_sinh` thay vì `INNER JOIN`?",
            "opts": [
              "Để đảm bảo các lớp mới mở chưa có học sinh nào vẫn hiện sĩ số `0` thay vì biến mất khỏi báo cáo",
              "Vì INNER JOIN không đếm được",
              "Vì LEFT JOIN chạy nhanh hơn 10 lần",
              "Vì bảng `lop` ít cột hơn"
            ],
            "ans": 0,
            "exp": "LEFT JOIN bảo toàn danh mục lớp đầy đủ."
          },
          {
            "q": "Trong truy vấn báo cáo thi đua lớp, nếu có hai lớp bằng điểm trung bình cao nhất (đều 8.60), `RANK()` sẽ xếp lớp đứng kế tiếp ở hạng mấy?",
            "opts": [
              "Hạng 3 (1, 1, 3)",
              "Hạng 2 (1, 1, 2)",
              "Hạng 4",
              "Hạng 0"
            ],
            "ans": 0,
            "exp": "RANK nhảy cóc qua hạng 2 giống xếp hạng thi đua truyền thống."
          },
          {
            "q": "Chỉ mục nào sẽ tăng tốc hiệu quả nhất cho các câu truy vấn nối `hoc_sinh` với `lop` và lọc học sinh theo lớp?",
            "opts": [
              "`CREATE INDEX idx_hs_ma_lop ON hoc_sinh(ma_lop);`",
              "`CREATE INDEX idx_hs_gt ON hoc_sinh(gioi_tinh);`",
              "`CREATE INDEX idx_gv_ten ON giao_vien(ho_ten);`",
              "Không cần chỉ mục nào"
            ],
            "ans": 0,
            "exp": "Đánh chỉ mục trên cột khóa ngoại `ma_lop` tối ưu trực tiếp cho cả `JOIN` lẫn `WHERE ma_lop = ...`."
          },
          {
            "q": "Để tìm danh sách học sinh CHƯA tham gia bất kỳ câu lạc bộ nào, cách viết nào an toàn nhất?",
            "opts": [
              "`SELECT ho_ten FROM hoc_sinh hs WHERE NOT EXISTS (SELECT 1 FROM clb_tham_gia c WHERE c.ma_hs = hs.ma_hs);`",
              "`SELECT ho_ten FROM hoc_sinh JOIN clb_tham_gia ...`",
              "`SELECT ho_ten FROM hoc_sinh WHERE ma_hs = NULL;`",
              "`SELECT DISTINCT ho_ten FROM clb_tham_gia;`"
            ],
            "ans": 0,
            "exp": "NOT EXISTS (hoặc LEFT JOIN ... IS NULL) tìm chính xác nhóm chưa tham gia."
          },
          {
            "q": "Khi thiết kế bảng `hoc_sinh` cho bài thực hành công khai trên Học viện CodeHub, yêu cầu đạo đức dữ liệu bắt buộc là gì?",
            "opts": [
              "Chỉ sử dụng 100% tên, ngày sinh và điểm số giả lập; tuyệt đối không dùng thông tin cá nhân thật của học sinh nào",
              "Nhập danh sách thật của lớp học mình",
              "Đưa số CCCD thật vào cho sinh động",
              "Kết nối vào cơ sở dữ liệu thật của nhà trường"
            ],
            "ans": 0,
            "exp": "An toàn thông tin cá nhân là nguyên tắc bất di bất dịch."
          },
          {
            "q": "Nếu một giáo viên chủ nhiệm đổi sang dạy bộ môn khác, chỉ cần chạy câu lệnh `UPDATE` ở bảng nào nhờ thiết kế 3NF?",
            "opts": [
              "Duy nhất 1 dòng trong bảng `giao_vien`",
              "Tất cả các dòng trong `hoc_sinh`",
              "Cả 3 bảng `giao_vien`, `lop`, `hoc_sinh`",
              "Phải xóa và tạo lại toàn bộ CSDL"
            ],
            "ans": 0,
            "exp": "Chuẩn 3NF loại bỏ hoàn toàn bất thường cập nhật."
          },
          {
            "q": "Sau khi hoàn thiện các bảng, VIEW và câu truy vấn cho Dự án 1 trên SQL Lab, cách tốt nhất để lưu trữ nộp bài cho giáo viên là gì?",
            "opts": [
              "Xuất tệp kịch bản `.sql` (và/hoặc tệp `.sqlite` cùng ảnh ERD SVG/PNG) lưu trên máy tính",
              "Chụp ảnh bàn phím",
              "Đóng trình duyệt mà không lưu",
              "Chỉ nhớ trong đầu"
            ],
            "ans": 0,
            "exp": "SQL Lab hỗ trợ đầy đủ xuất .sql, .sqlite, CSV, JSON, SVG/PNG và in báo cáo thực hành."
          }
        ],
        "summary": "Dự án 1 tổng hợp trọn vẹn quy trình thiết kế 3NF, ràng buộc toàn vẹn, JOIN đa bảng, Pivot CASE WHEN và xếp hạng Window Function cho bài toán giáo dục."
      },
      {
        "id": 58,
        "title": "Bài 58. Xây dựng cơ sở dữ liệu quản lý thư viện",
        "simId": "sim-erd",
        "dbId": "library",
        "objectives": [
          "Thiết kế và vận hành CSDL **Quản lý thư viện** gồm 4 bảng `tac_gia`, `sach`, `doc_gia`, `phieu_muon` chuẩn 3NF.",
          "Xử lý chuẩn nghiệp vụ thời gian mượn/trả sách với giá trị `NULL` (đang mượn chưa trả) và tính số ngày mượn quá hạn bằng `JULIANDAY()`.",
          "Xây dựng Transaction + Trigger tự động giảm/tăng số bản sách tồn kho khi mượn và trả sách!"
        ],
        "coreTheory": [
          "**Bài toán dự án 2**: Quản lý kho sách và luân chuyển mượn–trả của thư viện gồm: `tac_gia` (tác giả), `sach` (đầu sách, thể loại, năm xuất bản, số lượng bản sao `so_luong`, khóa ngoại `ma_tg`), `doc_gia` (thẻ bạn đọc, hạng thẻ) và `phieu_muon` (giao dịch mượn sách gồm `ngay_muon`, `han_tra`, và `ngay_tra` — **mang giá trị `NULL` khi sách đang được giữ chưa trả**!).",
          "**Điểm nhấn nghiệp vụ của dự án Thư viện**:\n• Phát hiện sách **chưa trả** (`WHERE ngay_tra IS NULL`) và sách **trả quá hạn** (`WHERE ngay_tra > han_tra` hoặc `ngay_tra IS NULL AND DATE('now') > han_tra`).\n• Tính **Top đầu sách được mượn nhiều nhất** và phát hiện **sách \"ế\" chưa từng có lượt mượn nào** (`NOT EXISTS` / `LEFT JOIN IS NULL`).\n• Đảm bảo tính nguyên tử khi cho mượn sách bằng **Transaction** hoặc **Trigger**: kiểm tra `so_luong > 0` trước khi cho mượn và tự động trừ 1 khi phát hành phiếu mượn, cộng lại 1 khi cập nhật `ngay_tra`!"
        ],
        "syntax": "-- Báo cáo tình trạng mượn sách: Đã trả đúng hạn / Trả trễ / Đang mượn\nSELECT\n  pm.ma_pm,\n  dg.ho_ten AS doc_gia,\n  s.ten_sach,\n  pm.ngay_muon,\n  pm.han_tra,\n  pm.ngay_tra,\n  CASE\n    WHEN pm.ngay_tra IS NULL THEN 'Đang mượn'\n    WHEN pm.ngay_tra <= pm.han_tra THEN 'Trả đúng hạn'\n    ELSE 'Trả quá hạn (' || CAST(JULIANDAY(pm.ngay_tra) - JULIANDAY(pm.han_tra) AS INTEGER) || ' ngày)'\n  END AS tinh_trang\nFROM phieu_muon pm\nJOIN doc_gia dg ON pm.ma_dg = dg.ma_dg\nJOIN sach s ON pm.ma_sach = s.ma_sach\nORDER BY pm.ma_pm;",
        "dialectNotes": [
          "SQLite (SQL Lab): Chạy trực tiếp `JULIANDAY(d2) - JULIANDAY(d1)` và `||` nối chuỗi chuẩn xác.",
          "MySQL: Thay `JULIANDAY` bằng `DATEDIFF(pm.ngay_tra, pm.han_tra)` và `||` bằng `CONCAT(...)`."
        ],
        "parts": [
          {
            "token": "WHEN pm.ngay_tra IS NULL",
            "desc": "Bắt buộc kiểm tra `IS NULL` đầu tiên vì so sánh `NULL <= han_tra` trả về UNKNOWN!"
          },
          {
            "token": "JULIANDAY(ngay_tra) - JULIANDAY(han_tra)",
            "desc": "Tính chính xác số ngày trả muộn để tính phí nhắc nhở nếu có."
          },
          {
            "token": "JOIN doc_gia ... JOIN sach ...",
            "desc": "Nối 3 bảng hiển thị đầy đủ thông tin đọc dễ hiểu cho thủ thư."
          }
        ],
        "example": {
          "desc": "Thống kê tình trạng tất cả các phiếu mượn trên CSDL Quản lý thư viện:",
          "sql": "SELECT pm.ma_pm, dg.ho_ten AS doc_gia, s.ten_sach, CASE WHEN pm.ngay_tra IS NULL THEN 'Đang mượn' WHEN pm.ngay_tra <= pm.han_tra THEN 'Đúng hạn' ELSE 'Quá hạn' END AS trang_thai FROM phieu_muon pm JOIN doc_gia dg ON pm.ma_dg = dg.ma_dg JOIN sach s ON pm.ma_sach = s.ma_sach ORDER BY pm.ma_pm;"
        },
        "expectedOutput": {
          "cols": [
            "ma_pm",
            "doc_gia",
            "ten_sach",
            "trang_thai"
          ],
          "rows": [
            [
              1,
              "Nguyễn Thanh Tùng",
              "Lập trình Python cơ bản",
              "Đúng hạn"
            ],
            [
              2,
              "Trần Hải Yến",
              "Cơ sở dữ liệu hiện đại",
              "Quá hạn"
            ],
            [
              3,
              "Lê Đức Mạnh",
              "Dế Mèn phiêu lưu ký",
              "Đang mượn"
            ],
            [
              4,
              "Nguyễn Thanh Tùng",
              "Giải tích 12 nâng cao",
              "Đúng hạn"
            ],
            [
              5,
              "Phạm Ngọc Lan",
              "Lập trình Python cơ bản",
              "Đang mượn"
            ],
            [
              6,
              "Trần Hải Yến",
              "Lịch sử Khoa học Máy tính",
              "Đúng hạn"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab chọn CSDL \"3. Quản lý thư viện\" và chạy câu lệnh phân loại tình trạng mượn sách ở trên.",
          "Viết truy vấn tìm **Top 3 đầu sách được mượn nhiều nhất** kèm tên tác giả.",
          "Thử viết Trigger `AFTER INSERT ON phieu_muon` tự động trừ 1 vào cột `so_luong` của bảng `sach`!"
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Xếp hạng bạn đọc tích cực nhất",
          "task": "Trên CSDL Quản lý thư viện, liệt kê tất cả độc giả kèm tổng số lượt mượn sách và số sách hiện đang giữ chưa trả (`ngay_tra IS NULL`)."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Tự động hóa kho sách bằng Trigger",
          "task": "Trên CSDL Quản lý thư viện, tạo 2 Trigger: `trg_muon_sach` (chặn nếu `so_luong <= 0`, trừ 1 khi thêm phiếu mượn) và `trg_tra_sach` (cộng 1 khi cập nhật `ngay_tra` từ NULL sang khác NULL)."
        },
        "commonErrors": [
          {
            "err": "Đặt nhánh `WHEN pm.ngay_tra > pm.han_tra` trước `WHEN pm.ngay_tra IS NULL`, hoặc đặt nhánh `ELSE` gộp chung cả `NULL` thành \"Trả quá hạn\"!",
            "fix": "Luôn xử lý `WHEN pm.ngay_tra IS NULL THEN 'Đang mượn'` ở nhánh ĐẦU TIÊN của `CASE WHEN`!"
          },
          {
            "err": "Xóa một đầu sách đang có phiếu mượn tham chiếu khiến vi phạm ràng buộc `FOREIGN KEY`.",
            "fix": "Không xóa cứng sách đã có lịch sử mượn; thêm cột trạng thái (ví dụ `ngung_phuc_vu`) để lưu trữ an toàn lịch sử mượn trả!"
          }
        ],
        "quiz": [
          {
            "q": "Trong bảng `phieu_muon`, việc để cột `ngay_tra` mang giá trị `NULL` biểu thị trạng thái nghiệp vụ nào?",
            "opts": [
              "Độc giả đang giữ cuốn sách đó và chưa trả lại thư viện",
              "Cuốn sách đã bị xóa",
              "Phiếu mượn bị lỗi",
              "Độc giả đã trả đúng hạn"
            ],
            "ans": 0,
            "exp": "NULL biểu thị rõ ràng \"chưa có ngày trả thực tế\", tách biệt hoàn toàn với mọi ngày cụ thể."
          },
          {
            "q": "Trong `CASE WHEN` phân loại trạng thái phiếu mượn, tại sao nhánh `WHEN ngay_tra IS NULL` nên đặt ở ĐẦU TIÊN?",
            "opts": [
              "Để tách riêng sách đang mượn trước, tránh bị rơi nhầm vào nhánh `ELSE` thành \"Trả quá hạn\"",
              "Vì SQL cấm đặt IS NULL ở giữa",
              "Để tăng tốc độ sắp xếp",
              "Vì NULL là số nhỏ nhất"
            ],
            "ans": 0,
            "exp": "Kiểm tra NULL sớm giúp mọi nhánh so sánh `<=` / `>` phía sau làm việc trên ngày thực sự tồn tại."
          },
          {
            "q": "Nếu một cuốn sách trong bảng `sach` có `so_luong = 0`, Trigger `BEFORE INSERT ON phieu_muon` trong SQLite nên làm gì để chặn cho mượn?",
            "opts": [
              "Kiểm tra số lượng sách bằng Subquery trong `WHEN` và gọi `SELECT RAISE(ABORT, 'Sách đã hết bản sao!');`",
              "Tự động cho số lượng thành -1",
              "Xóa độc giả đó",
              "Đổi sang cuốn sách khác ngẫu nhiên"
            ],
            "ans": 0,
            "exp": "Chặn ngay ở Trigger BEFORE INSERT bảo vệ tồn kho sách không bao giờ bị âm!"
          },
          {
            "q": "Để tìm tất cả các đầu sách trong thư viện CHƯA TỪNG có ai mượn lần nào, hai cách viết nào sau đây cho kết quả chính xác như nhau?",
            "opts": [
              "`LEFT JOIN phieu_muon ... WHERE pm.ma_pm IS NULL` và `WHERE NOT EXISTS (SELECT 1 FROM phieu_muon ...)`",
              "`INNER JOIN` và `CROSS JOIN`",
              "`UNION` và `INTERSECT`",
              "`GROUP BY` và `ORDER BY`"
            ],
            "ans": 0,
            "exp": "Cả Anti-Join bằng LEFT JOIN lẫn NOT EXISTS đều cho tập sách chưa từng mượn chính xác 100%."
          },
          {
            "q": "Tại sao KHÔNG NÊN chạy `DELETE FROM sach WHERE ma_sach = 1;` đối với một cuốn sách cũ đã có lịch sử hàng chục phiếu mượn?",
            "opts": [
              "Sẽ vi phạm ràng buộc khóa ngoại `FOREIGN KEY` (hoặc làm mất lịch sử thống kê mượn–trả của thư viện); nên dùng \"xóa mềm\" (đánh dấu trạng thái ngừng lưu hành)",
              "Vì bảng `sach` không có lệnh DELETE",
              "Vì SQLite cấm xóa sách mã 1",
              "Để làm đầy ổ cứng"
            ],
            "ans": 0,
            "exp": "Soft Delete (cột `trang_thai` / `deleted_at`) bảo toàn vẹn toàn lịch sử nghiệp vụ."
          },
          {
            "q": "Quan hệ giữa `tac_gia` và `sach` trong thực tế (khi một cuốn sách có thể có nhiều đồng tác giả và một tác giả viết nhiều sách) thuộc loại nào?",
            "opts": [
              "Quan hệ nhiều – nhiều (n–n), cần bảng trung gian `sach_tac_gia(ma_sach, ma_tg)` để đạt chuẩn 3NF",
              "Quan hệ 1–1",
              "Không cần khóa ngoại",
              "Gộp hết tên tác giả bằng dấu phẩy vào 1 ô"
            ],
            "ans": 0,
            "exp": "Với phiên bản đơn giản (1 tác giả chính) dùng 1–n; phiên bản mở rộng đa tác giả dùng bảng trung gian n–n."
          },
          {
            "q": "Để đếm số lượt mượn sách theo từng `the_loai`, ta cần nối hai bảng nào?",
            "opts": [
              "`sach` và `phieu_muon` (dùng `sach LEFT JOIN phieu_muon` nếu muốn hiện cả thể loại có 0 lượt mượn)",
              "`doc_gia` và `tac_gia`",
              "Chỉ cần bảng `doc_gia`",
              "Chỉ cần bảng `tac_gia`"
            ],
            "ans": 0,
            "exp": "Cột `the_loai` ở `sach`, lượt mượn ở `phieu_muon`."
          },
          {
            "q": "Lệnh nào tính số ngày mượn thực tế của các phiếu đã trả trên SQLite (SQL Lab)?",
            "opts": [
              "`CAST(JULIANDAY(ngay_tra) - JULIANDAY(ngay_muon) AS INTEGER)`",
              "`ngay_tra - ngay_muon` (trừ trực tiếp hai chuỗi ngày ISO sẽ sai!)",
              "`SUBSTR(ngay_tra, 1, 2)`",
              "`COUNT(ngay_tra)`"
            ],
            "ans": 0,
            "exp": "Trừ trực tiếp 2 chuỗi `'2026-03-01' - '2026-02-25'` trong SQLite sẽ chỉ ép lấy 2026 - 2026 = 0 (SAI!); luôn dùng `JULIANDAY()`!"
          },
          {
            "q": "Trong bảng `phieu_muon`, ràng buộc `CHECK (han_tra >= ngay_muon)` ngăn chặn lỗi nhập liệu nào?",
            "opts": [
              "Ngăn nhập nhầm ngày hạn trả nhỏ hơn (trước) ngày mượn sách",
              "Ngăn mượn quá 5 cuốn",
              "Ngăn độc giả mượn ngày Chủ nhật",
              "Ngăn giá trị NULL ở `ngay_tra`"
            ],
            "ans": 0,
            "exp": "Ràng buộc so sánh liên cột (Table-level CHECK) giữ logic thời gian luôn hợp lý."
          },
          {
            "q": "Muốn xếp hạng Top 3 độc giả mượn nhiều sách nhất (giữ nguyên tất cả người đồng hạng 3), ta nên dùng hàm cửa sổ nào?",
            "opts": [
              "`DENSE_RANK() OVER (ORDER BY COUNT(pm.ma_pm) DESC)` rồi lọc `<= 3`",
              "`LIMIT 3`",
              "`ROW_NUMBER() = 3`",
              "`MIN()`"
            ],
            "ans": 0,
            "exp": "DENSE_RANK (hoặc RANK tùy thể lệ) không bỏ sót người đồng hạng 3 như LIMIT 3."
          }
        ],
        "summary": "Dự án 2 rèn luyện xử lý ngày tháng quá hạn, giá trị NULL nghiệp vụ, thống kê đa bảng và tự động hóa kho sách bằng Trigger/Transaction."
      },
      {
        "id": 59,
        "title": "Bài 59. Xây dựng cơ sở dữ liệu quản lý bán hàng",
        "simId": "sim-analytics",
        "dbId": "sales",
        "objectives": [
          "Làm chủ mô hình dữ liệu bán hàng 4 bảng chuẩn 3NF: `khach_hang`, `san_pham`, `don_hang`, `chi_tiet_don` (kiến trúc Header – Detail).",
          "Triển khai quy trình đặt hàng an toàn bằng **Transaction ACID** (tạo đơn + chi tiết đơn + trừ tồn kho) và **Trigger** bảo vệ tồn kho không âm.",
          "Xây dựng bảng điều khiển KPI bán hàng hoàn chỉnh: Doanh thu thuần, AOV, Top khách hàng VIP, Doanh thu theo nhóm hàng và Xu hướng tăng trưởng tháng."
        ],
        "coreTheory": [
          "**Bài toán dự án 3**: Hệ thống **Quản lý bán hàng & Thương mại điện tử** là mô hình phổ biến nhất trong doanh nghiệp. Bốn bảng cốt lõi gắn kết chặt chẽ:\n• `khach_hang(ma_kh PK, ho_ten, thanh_pho, hang_tv)`\n• `san_pham(ma_sp PK, ten_sp, nhom_sp, don_gia, ton_kho)`\n• `don_hang(ma_don PK, ma_kh FK, ngay_dat, trang_thai)`\n• `chi_tiet_don(ma_don FK, ma_sp FK, so_luong, don_gia_ban, PRIMARY KEY(ma_don, ma_sp))`",
          "**Lưu ý vàng về nghiệp vụ thương mại**:\n1. Cột `don_gia_ban` trong `chi_tiet_don` chốt lại **giá lịch sử tại thời điểm mua** — khi `san_pham.don_gia` tăng/giảm vào tháng sau, tổng tiền các hóa đơn cũ KHÔNG BAO GIỜ bị sai lệch!\n2. Khi tính doanh thu thực tế, luôn lọc `don_hang.trang_thai = 'Hoàn thành'` (loại bỏ đơn `Đã hủy` và phân tách riêng đơn `Đang giao`).\n3. Khi khách đặt mua hàng, 3 bước `INSERT don_hang` + `INSERT chi_tiet_don` + `UPDATE san_pham SET ton_kho = ton_kho - so_luong` phải nằm trong cùng một **Transaction** kèm ràng buộc `CHECK (ton_kho >= 0)` để chống bán vượt tồn kho!"
        ],
        "syntax": "-- Bảng điều khiển KPI Doanh thu theo nhóm sản phẩm kèm tỷ trọng %\nWITH dt_nhom AS (\n  SELECT\n    sp.nhom_sp,\n    COUNT(DISTINCT dh.ma_don) AS so_don,\n    SUM(ct.so_luong) AS tong_sl,\n    SUM(ct.so_luong * ct.don_gia_ban) AS doanh_thu\n  FROM san_pham sp\n  JOIN chi_tiet_don ct ON sp.ma_sp = ct.ma_sp\n  JOIN don_hang dh ON ct.ma_don = dh.ma_don\n  WHERE dh.trang_thai = 'Hoàn thành'\n  GROUP BY sp.nhom_sp\n)\nSELECT\n  nhom_sp, so_don, tong_sl, doanh_thu,\n  ROUND(100.0 * doanh_thu / SUM(doanh_thu) OVER (), 1) AS ty_trong_pct\nFROM dt_nhom\nORDER BY doanh_thu DESC;",
        "dialectNotes": [
          "Đoạn truy vấn KPI hoàn chỉnh chạy mượt 100% trên SQL Lab (SQLite 3.45.2), PostgreSQL và MySQL 8.0+!"
        ],
        "parts": [
          {
            "token": "COUNT(DISTINCT dh.ma_don)",
            "desc": "Đếm số đơn hàng có chứa ít nhất 1 sản phẩm thuộc nhóm đó mà không bị nhân đôi."
          },
          {
            "token": "SUM(ct.so_luong * ct.don_gia_ban)",
            "desc": "Tính doanh thu theo đúng giá bán lịch sử tại thời điểm chốt đơn."
          },
          {
            "token": "SUM(doanh_thu) OVER ()",
            "desc": "Tổng doanh thu toàn hệ thống để tính cột tỷ trọng % ngay trên cùng dòng."
          }
        ],
        "example": {
          "desc": "Chạy báo cáo Doanh thu và Tỷ trọng % theo nhóm sản phẩm trên CSDL Quản lý bán hàng:",
          "sql": "WITH dt_nhom AS (SELECT sp.nhom_sp, COUNT(DISTINCT dh.ma_don) AS so_don, SUM(ct.so_luong) AS tong_sl, SUM(ct.so_luong * ct.don_gia_ban) AS doanh_thu FROM san_pham sp JOIN chi_tiet_don ct ON sp.ma_sp = ct.ma_sp JOIN don_hang dh ON ct.ma_don = dh.ma_don WHERE dh.trang_thai = 'Hoàn thành' GROUP BY sp.nhom_sp) SELECT nhom_sp, so_don, tong_sl, doanh_thu, ROUND(100.0 * doanh_thu / SUM(doanh_thu) OVER (), 1) AS ty_trong_pct FROM dt_nhom ORDER BY doanh_thu DESC;"
        },
        "expectedOutput": {
          "cols": [
            "nhom_sp",
            "so_don",
            "tong_sl",
            "doanh_thu",
            "ty_trong_pct"
          ],
          "rows": [
            [
              "Máy tính",
              2,
              2,
              31000000,
              61.9
            ],
            [
              "Màn hình",
              2,
              2,
              15600000,
              31.2
            ],
            [
              "Âm thanh",
              1,
              1,
              2100000,
              4.2
            ],
            [
              "Phụ kiện",
              2,
              3,
              1360000,
              2.7
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab chọn CSDL \"4. Quản lý bán hàng\" và chạy báo cáo tỷ trọng nhóm sản phẩm ở trên.",
          "Bấm nút **Biểu đồ** và chọn **Biểu đồ tròn** để thấy ngay nhóm Máy tính & Màn hình chiếm hơn 93% tổng doanh thu!",
          "Thử viết một giao dịch `BEGIN TRANSACTION ... COMMIT` tạo đơn hàng mới số 99 và trừ tồn kho sản phẩm tương ứng."
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Báo cáo sản phẩm bán chạy nhất",
          "task": "Trên CSDL Quản lý bán hàng, liệt kê tất cả sản phẩm (kể cả sản phẩm chưa bán được chiếc nào = 0) kèm tổng số lượng đã bán và tổng doanh thu từ các đơn \"Hoàn thành\"."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Giao dịch đặt hàng chống bán âm tồn kho",
          "task": "Viết khối `BEGIN TRANSACTION`: thêm 1 đơn hàng mới cho khách hàng 1, thêm 2 dòng chi tiết đơn và trừ `ton_kho` trong `san_pham`; kiểm thử điều kiện `ton_kho >= 0` bằng cách thử đặt vượt số lượng tồn kho."
        },
        "commonErrors": [
          {
            "err": "Tính doanh thu bằng `ct.so_luong * sp.don_gia` (giá niêm yết hiện tại) thay vì `ct.so_luong * ct.don_gia_ban` (giá bán tại lúc lập đơn)!",
            "fix": "Luôn lấy đơn giá giao dịch lưu trên dòng `chi_tiet_don` để báo cáo doanh thu lịch sử khớp sổ kế toán!"
          },
          {
            "err": "Quên lọc `trang_thai = 'Hoàn thành'` khiến doanh thu báo cáo bị thổi phồng bởi các đơn đã hủy.",
            "fix": "Luôn kiểm tra rõ cột `trang_thai` trước khi tổng hợp doanh thu."
          }
        ],
        "quiz": [
          {
            "q": "Tại sao trong mô hình bán hàng chuẩn, cột `don_gia_ban` phải được lưu ở bảng `chi_tiet_don` dù bảng `san_pham` đã có `don_gia`?",
            "opts": [
              "Để đóng băng mức giá thực bán tại thời điểm tạo đơn; khi giá sản phẩm thay đổi trong tương lai thì hóa đơn cũ không bị sai lệch doanh thu",
              "Vì không thể JOIN sang `san_pham`",
              "Do vi phạm 1NF",
              "Để xóa bảng `san_pham`"
            ],
            "ans": 0,
            "exp": "Đây là mẫu thiết kế lưu vết giá lịch sử (Historical Price Snapshot) bắt buộc trong mọi hệ thống bán hàng."
          },
          {
            "q": "Khóa chính tự nhiên chuẩn nhất cho bảng `chi_tiet_don` (mỗi sản phẩm xuất hiện tối đa 1 dòng trong cùng 1 đơn) là gì?",
            "opts": [
              "Khóa chính tổ hợp `PRIMARY KEY (ma_don, ma_sp)`",
              "Chỉ `ma_don`",
              "Chỉ `ma_sp`",
              "Chỉ `so_luong`"
            ],
            "ans": 0,
            "exp": "Khóa tổ hợp ngăn thêm trùng cùng một mã sản phẩm thành 2 dòng rời trong cùng 1 hóa đơn."
          },
          {
            "q": "Quan hệ giữa `don_hang` và `san_pham` là loại quan hệ gì, và bảng nào đóng vai trò giải quyết quan hệ đó?",
            "opts": [
              "Quan hệ nhiều – nhiều (n–n), được giải quyết bằng bảng trung gian `chi_tiet_don`",
              "Quan hệ 1–1",
              "Quan hệ tự tham chiếu",
              "Không có quan hệ"
            ],
            "ans": 0,
            "exp": "Một đơn có nhiều sản phẩm; một sản phẩm nằm trong nhiều đơn → tách bảng trung gian `chi_tiet_don`."
          },
          {
            "q": "Ràng buộc nào trên bảng `san_pham` giúp CSDL tự động từ chối giao dịch trừ kho nếu số lượng tồn kho bị đẩy xuống số âm?",
            "opts": [
              "`CHECK (ton_kho >= 0)`",
              "`NOT NULL`",
              "`UNIQUE`",
              "`DEFAULT 10`"
            ],
            "ans": 0,
            "exp": "Kết hợp `CHECK (ton_kho >= 0)` với Transaction đảm bảo không bao giờ xảy ra bán âm kho (overselling)."
          },
          {
            "q": "Khi khách đặt đơn hàng mới, ba thao tác (1) Thêm `don_hang`, (2) Thêm `chi_tiet_don`, (3) Trừ `ton_kho` nên được thực hiện thế nào?",
            "opts": [
              "Bọc chung trong MỘT `TRANSACTION` (`BEGIN ... COMMIT`, lỗi thì `ROLLBACK`)",
              "Chạy rời rạc 3 ngày khác nhau",
              "Chỉ cần trừ tồn kho không cần lưu đơn",
              "Chạy bằng `CROSS JOIN`"
            ],
            "ans": 0,
            "exp": "Nếu bước trừ kho lỗi vì hết hàng, toàn bộ đơn hàng sẽ tự động ROLLBACK sạch sẽ."
          },
          {
            "q": "Khi tính tỷ trọng doanh thu của từng nhóm hàng bằng `100.0 * doanh_thu / SUM(doanh_thu) OVER ()`, tổng tất cả các dòng cột `ty_trong_pct` sẽ xấp xỉ bằng bao nhiêu?",
            "opts": [
              "100.0%",
              "50.0%",
              "1.0%",
              "0%"
            ],
            "ans": 0,
            "exp": "Tỷ trọng các thành phần trên tổng thể luôn cộng lại bằng 100% (có thể lệch ±0.1% do làm tròn)."
          },
          {
            "q": "Để tính **AOV (Giá trị trung bình mỗi đơn hàng hoàn thành)**, cách viết nào ĐÚNG?",
            "opts": [
              "Trước tiên tính tổng tiền của từng `ma_don` (bằng CTE/Subquery), sau đó lấy `AVG(tong_don)` ở truy vấn ngoài",
              "Lấy trực tiếp `AVG(ct.so_luong * ct.don_gia_ban)` trên bảng `chi_tiet_don`",
              "Lấy `AVG(sp.don_gia)` trên bảng `san_pham`",
              "Lấy `MAX(don_gia)`"
            ],
            "ans": 0,
            "exp": "Lấy AVG trực tiếp trên `chi_tiet_don` là giá trị trung bình 1 DÒNG SẢN PHẨM chứ không phải 1 ĐƠN HÀNG!"
          },
          {
            "q": "Để tìm sản phẩm mang lại doanh thu cao nhất trong MỖI nhóm hàng, ta kết hợp công cụ nào?",
            "opts": [
              "CTE tính doanh thu theo `(nhom_sp, ma_sp)` + `DENSE_RANK() OVER (PARTITION BY nhom_sp ORDER BY doanh_thu DESC)` rồi lọc `= 1`",
              "Chỉ dùng `LIMIT 1`",
              "Chỉ dùng `GROUP BY nhom_sp`",
              "Dùng `EXCEPT`"
            ],
            "ans": 0,
            "exp": "Top-N per Group giải quyết trọn vẹn yêu cầu tìm sản phẩm dẫn đầu từng phân khúc."
          },
          {
            "q": "Khách hàng `Vũ Đức Hải` chỉ có 1 đơn hàng nhưng đơn đó đang ở trạng thái `Đã hủy`. Doanh thu thực thu của khách hàng này phải được báo cáo là bao nhiêu?",
            "opts": [
              "0 (dùng `LEFT JOIN` có điều kiện `dh.trang_thai = 'Hoàn thành'` ở `ON` và `COALESCE(SUM(...), 0)`)",
              "Tính nguyên giá trị đơn đã hủy",
              "NULL",
              "Báo lỗi chia cho 0"
            ],
            "ans": 0,
            "exp": "Đơn đã hủy không tạo ra doanh thu thực thu."
          },
          {
            "q": "Chỉ mục tổ hợp nào giúp tăng tốc tốt nhất cho truy vấn báo cáo doanh thu lọc theo `trang_thai` và khoảng `ngay_dat` trên bảng `don_hang`?",
            "opts": [
              "`CREATE INDEX idx_dh_tt_ngay ON don_hang(trang_thai, ngay_dat);`",
              "`CREATE INDEX idx_kh_ten ON khach_hang(ho_ten);`",
              "`CREATE INDEX idx_sp_ton ON san_pham(ton_kho);`",
              "Không thể tạo chỉ mục cho 2 cột"
            ],
            "ans": 0,
            "exp": "Cột so sánh bằng (`trang_thai = 'Hoàn thành'`) đặt trước, cột so sánh khoảng (`ngay_dat >= ...`) đặt sau là quy tắc vàng tối ưu Composite Index!"
          }
        ],
        "summary": "Dự án 3 kết tinh mô hình Header–Detail chuẩn 3NF, bảo toàn giá lịch sử, giao dịch trừ kho ACID và bảng điều khiển KPI tỷ trọng doanh thu."
      },
      {
        "id": 60,
        "title": "Bài 60. Dự án quản lý cơ sở dữ liệu tổng hợp và đánh giá cuối khóa",
        "simId": "sim-erd",
        "dbId": "ecommerce",
        "objectives": [
          "Tổng hợp toàn bộ kiến thức 15 chương (Thiết kế ERD 3NF, DDL, DML, JOIN đa bảng, CTE, Window Functions, VIEW, INDEX, TRIGGER, Transaction ACID, Bảo mật SQLi/RLS và Tối ưu EXPLAIN).",
          "Thực hiện **Dự án Capstone cuối khóa** trên một trong 10 miền nghiệp vụ (Thương mại điện tử, LMS Khóa học trực tuyến, Khách sạn, Nhà hàng, Kho hàng...) trực tiếp trên SQL Lab & ERD Designer.",
          "Hoàn thành **Bài kiểm tra năng lực SQL cuối khóa (30 câu tổng hợp)** để đánh giá toàn diện mức độ làm chủ SQL."
        ],
        "coreTheory": [
          "Chúc mừng bạn đã đi trọn hành trình 60 bài học từ những khái niệm dữ liệu đầu tiên đến thiết kế 3NF, Window Functions, tối ưu EXPLAIN và bảo mật CSDL hiện đại! Ở **Bài 60 – Dự án tổng hợp & Đánh giá cuối khóa**, bạn sẽ đóng vai **Kỹ sư Dữ liệu (Database Engineer)** thiết kế và vận hành trọn vẹn một CSDL hoàn chỉnh trên **CSDL Thương mại điện tử (`ecommerce`)** hoặc tự thiết kế mới hoàn toàn trên **ERD Designer**.",
          "**Bảng kiểm nghiệm thu (Checklist) của một Dự án SQL Xuất sắc**:\n1. **Kiến trúc chuẩn 3NF**: tối thiểu 4–6 bảng có PK, FK, NOT NULL, CHECK, DEFAULT rõ ràng, không lỗi Linter trên ERD Designer.\n2. **Dữ liệu kiểm thử sạch**: dữ liệu giả lập đa dạng, có trường hợp biên (NULL, đồng hạng, đối tượng 0 giao dịch), 0% dữ liệu cá nhân thật.\n3. **Nghiệp vụ & Tự động hóa**: tối thiểu 2 `VIEW` báo cáo, 2 `INDEX` được kiểm chứng bằng `EXPLAIN QUERY PLAN`, 1 `TRIGGER` bảo vệ toàn vẹn/audit log, và 1 khối `TRANSACTION` an toàn.\n4. **Phân tích & Trực quan hóa**: tối thiểu 3 truy vấn phân tích dùng CTE + Window Functions kèm biểu đồ trực quan và tệp xuất `.sql` / `.csv`.\n5. **An toàn & Chuẩn hóa**: mọi truy vấn ứng dụng tuân thủ Parameterized Query và phân biệt rõ tính năng SQLite vs MySQL/PostgreSQL.",
          "Hãy chuyển xuống thẻ **Bài kiểm tra cuối khóa (30 câu)** ngay trên trang khóa học để thử sức và nhận đánh giá năng lực SQL của bạn!"
        ],
        "syntax": "-- Truy vấn Capstone tổng hợp trên CSDL Thương mại điện tử (ecommerce):\n-- Phân tích doanh thu theo gian hàng, xếp hạng & tỷ trọng toàn sàn\nWITH thong_ke_shop AS (\n  SELECT\n    gh.ma_shop, gh.ten_shop,\n    COUNT(DISTINCT dh.ma_don) AS so_don,\n    COALESCE(SUM(ct.so_luong * ct.gia_ban), 0) AS doanh_thu\n  FROM gian_hang gh\n  LEFT JOIN san_pham sp ON gh.ma_shop = sp.ma_shop\n  LEFT JOIN chi_tiet_don ct ON sp.ma_sp = ct.ma_sp\n  LEFT JOIN don_hang dh ON ct.ma_don = dh.ma_don AND dh.trang_thai = 'Hoàn thành'\n  GROUP BY gh.ma_shop, gh.ten_shop\n)\nSELECT\n  ten_shop, so_don, doanh_thu,\n  ROUND(100.0 * doanh_thu / NULLIF(SUM(doanh_thu) OVER (), 0), 1) AS thi_phan_pct,\n  DENSE_RANK() OVER (ORDER BY doanh_thu DESC) AS xep_hang\nFROM thong_ke_shop\nORDER BY xep_hang, ten_shop;",
        "dialectNotes": [
          "Chuẩn ANSI SQL hiện đại: Chạy thực tế 100% trên SQL Lab (SQLite 3.45.2), PostgreSQL và MySQL 8.0+!"
        ],
        "parts": [
          {
            "token": "Chuỗi 3 LEFT JOIN nhất quán",
            "desc": "Bảo toàn cả gian hàng chưa phát sinh đơn hoàn thành."
          },
          {
            "token": "NULLIF(SUM(doanh_thu) OVER (), 0)",
            "desc": "Tính thị phần % toàn sàn an toàn tuyệt đối chống chia 0."
          },
          {
            "token": "DENSE_RANK() OVER (...)",
            "desc": "Xếp hạng gian hàng dẫn đầu minh bạch không nhảy cóc."
          }
        ],
        "example": {
          "desc": "Chạy truy vấn tổng hợp Thị phần & Xếp hạng Gian hàng trên CSDL \"10. Quản lý thương mại điện tử\":",
          "sql": "WITH thong_ke_shop AS (SELECT gh.ma_shop, gh.ten_shop, COUNT(DISTINCT dh.ma_don) AS so_don, COALESCE(SUM(ct.so_luong * ct.gia_ban), 0) AS doanh_thu FROM gian_hang gh LEFT JOIN san_pham sp ON gh.ma_shop = sp.ma_shop LEFT JOIN chi_tiet_don ct ON sp.ma_sp = ct.ma_sp LEFT JOIN don_hang dh ON ct.ma_don = dh.ma_don AND dh.trang_thai = 'Hoàn thành' GROUP BY gh.ma_shop, gh.ten_shop) SELECT ten_shop, so_don, doanh_thu, ROUND(100.0 * doanh_thu / NULLIF(SUM(doanh_thu) OVER (), 0), 1) AS thi_phan_pct, DENSE_RANK() OVER (ORDER BY doanh_thu DESC) AS hang FROM thong_ke_shop ORDER BY hang, ten_shop;"
        },
        "expectedOutput": {
          "cols": [
            "ten_shop",
            "so_don",
            "doanh_thu",
            "thi_phan_pct",
            "hang"
          ],
          "rows": [
            [
              "TechZone Official",
              3,
              21500000,
              69.8,
              1
            ],
            [
              "HomeSmart Store",
              2,
              6500000,
              21.1,
              2
            ],
            [
              "BookHub Việt Nam",
              2,
              2800000,
              9.1,
              3
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab chọn CSDL \"10. Quản lý thương mại điện tử\", chạy truy vấn Capstone ở trên và bật Biểu đồ tròn để xem thị phần từng gian hàng.",
          "Chọn 1 trong 4 Dự án Tổng hợp (Capstone) ở thẻ Dự án trong SQL Lab, hoàn thiện đầy đủ ERD + DDL + VIEW + INDEX + Trigger + 5 truy vấn phân tích.",
          "Quay lại trang khóa học thực hiện **Bài kiểm tra năng lực SQL cuối khóa (30 câu)** để tổng kết điểm số!"
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Hoàn thiện 1 dự án Capstone tự chọn",
          "task": "Chọn 1 trong 4 dự án tổng hợp trong SQL Lab (Hệ thống Trường học, Thư viện số, Thương mại điện tử hoặc LMS Khóa học trực tuyến), vẽ ERD chuẩn 3NF, xuất SQL nạp vào Lab và viết 3 báo cáo KPI."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Kiểm toán hiệu năng & bảo mật toàn dự án",
          "task": "Trên dự án Capstone vừa tạo, chạy `EXPLAIN QUERY PLAN` cho mọi truy vấn chính, tối ưu Index thành `SEARCH USING INDEX` và lập tài liệu mô tả chính sách phân quyền/RLS đề xuất nếu triển khai lên PostgreSQL/Supabase."
        },
        "commonErrors": [
          {
            "err": "Nộp dự án chỉ có mỗi câu lệnh `CREATE TABLE` mà không có dữ liệu mẫu, không có truy vấn kiểm chứng và không test lỗi ràng buộc.",
            "fix": "Một dự án CSDL hoàn chỉnh luôn gồm 4 phần: Thiết kế ERD 3NF → Script DDL/Index/View/Trigger → Dữ liệu kiểm thử giả lập → Bộ truy vấn phân tích & kết quả kiểm thử."
          },
          {
            "err": "Quên lưu bản sao tệp `.sql` hoặc sơ đồ ERD `.json/.svg` trước khi xóa bộ nhớ trình duyệt.",
            "fix": "Luôn xuất lưu trữ các tệp sản phẩm (`.sql`, `.sqlite`, `.svg`, `.csv`) về máy tính cá nhân sau khi hoàn thành."
          }
        ],
        "quiz": [
          {
            "q": "Thứ tự thực thi logic đầy đủ và chính xác nhất của một câu lệnh `SELECT` chuẩn SQL là gì?",
            "opts": [
              "FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT",
              "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT",
              "WHERE → FROM → GROUP BY → SELECT → HAVING → LIMIT",
              "FROM → GROUP BY → WHERE → SELECT → ORDER BY"
            ],
            "ans": 0,
            "exp": "Nắm thuộc thứ tự thực thi giúp giải thích mọi quy tắc và lỗi cú pháp trong SQL."
          },
          {
            "q": "Trong dự án CSDL hoàn chỉnh, câu lệnh nào giúp kiểm chứng truy vấn báo cáo thực sự đang tận dụng Index bạn vừa tạo trên SQLite?",
            "opts": [
              "`EXPLAIN QUERY PLAN SELECT ...;`",
              "`CHECK INDEX;`",
              "`TEST SPEED;`",
              "`SHOW LOG;`"
            ],
            "ans": 0,
            "exp": "EXPLAIN QUERY PLAN cho thấy ngay `SEARCH ... USING INDEX` hoặc `USING COVERING INDEX`."
          },
          {
            "q": "Để thiết kế một CSDL giao dịch nghiệp vụ (OLTP) sạch sẽ, không dư thừa và không có bất thường Chèn/Sửa/Xóa, mức chuẩn hóa mục tiêu tiêu chuẩn là gì?",
            "opts": [
              "Dạng chuẩn 3 (3NF) hoặc BCNF",
              "Chưa chuẩn hóa (0NF)",
              "Chỉ cần 1NF",
              "Gộp tất cả vào 1 bảng lớn"
            ],
            "ans": 0,
            "exp": "3NF loại bỏ ô đa trị, phụ thuộc bộ phận và phụ thuộc bắc cầu."
          },
          {
            "q": "Khi xây dựng ứng dụng web kết nối tới CSDL quan hệ, 2 biện pháp bảo mật BẮT BUỘC hàng đầu là gì?",
            "opts": [
              "Dùng Parameterized Query (chống SQL Injection) và áp dụng Nguyên tắc Đặc quyền Tối thiểu / RLS (không lộ khóa quản trị ở frontend)",
              "Chỉ đặt mật khẩu ngắn cho dễ nhớ",
              "Tắt toàn bộ khóa ngoại",
              "Cho phép mọi người dùng chạy `DROP TABLE`"
            ],
            "ans": 0,
            "exp": "An toàn truy vấn + Phân quyền chặt là nền tảng bảo mật CSDL hiện đại."
          },
          {
            "q": "Nếu yêu cầu đề bài là \"Tìm Top 2 sản phẩm có doanh thu cao nhất của MỖI gian hàng (kể cả gian hàng đồng hạng)\", cặp công cụ nào tối ưu nhất?",
            "opts": [
              "CTE (`WITH`) kết hợp `DENSE_RANK() OVER (PARTITION BY ma_shop ORDER BY doanh_thu DESC)`",
              "`LIMIT 2` đơn thuần",
              "`CROSS JOIN`",
              "`UNION ALL`"
            ],
            "ans": 0,
            "exp": "CTE + Window Function giải quyết mượt mà mọi bài toán Top-N per Group."
          },
          {
            "q": "Khi xử lý giao dịch đặt hàng nhiều bước (tạo đơn + chi tiết đơn + trừ tồn kho), cần kết hợp cơ chế nào để chống lỗi dữ liệu dở dang và chống bán âm kho?",
            "opts": [
              "`BEGIN TRANSACTION ... COMMIT/ROLLBACK` kết hợp ràng buộc `CHECK (ton_kho >= 0)`",
              "Chỉ dùng `ORDER BY`",
              "Tắt `PRAGMA foreign_keys`",
              "Chỉ dùng `SELECT DISTINCT`"
            ],
            "ans": 0,
            "exp": "Transaction ACID + ràng buộc CHECK bảo đảm tính nhất quán tuyệt đối."
          },
          {
            "q": "Khi sử dụng `NOT IN (SELECT ...)` với một bảng con có thể chứa `NULL`, vì sao chuyên gia khuyên thay bằng `NOT EXISTS`?",
            "opts": [
              "Vì chỉ cần 1 giá trị NULL trong tập `NOT IN` sẽ làm cả truy vấn trả về 0 dòng; còn `NOT EXISTS` luôn đúng 100%",
              "Vì `NOT IN` không dùng được trong SQLite",
              "Vì `NOT EXISTS` không cần viết `FROM`",
              "Vì `NOT IN` chỉ chạy trên kiểu chuỗi"
            ],
            "ans": 0,
            "exp": "Tránh bẫy NULL của NOT IN là kỹ năng thực chiến rất quan trọng."
          },
          {
            "q": "Khi chuyển một dự án SQL đã thực hành xong trên SQLite (SQL Lab) sang triển khai máy chủ PostgreSQL thật, điểm khác biệt nào cần chú ý chuyển đổi?",
            "opts": [
              "Đổi `AUTOINCREMENT` sang `GENERATED ALWAYS AS IDENTITY`, `STRFTIME` sang `TO_CHAR/EXTRACT`, bổ sung phân quyền `ROLE/GRANT/RLS` và dùng `$1, $2` cho Prepared Statement",
              "Phải viết lại hoàn toàn `SELECT/JOIN/GROUP BY/CTE/Window Functions` vì không tương thích",
              "PostgreSQL không hỗ trợ khóa ngoại",
              "PostgreSQL không có `LEFT JOIN`"
            ],
            "ans": 0,
            "exp": "Hơn 90% SQL chuẩn giữ nguyên; chỉ cần điều chỉnh vài cú pháp đặc thù của từng dialect."
          },
          {
            "q": "Khi nối chuỗi 3 bảng `gian_hang LEFT JOIN san_pham LEFT JOIN chi_tiet_don` để giữ cả gian hàng chưa bán được hàng, vì sao đếm số đơn phải dùng `COUNT(DISTINCT dh.ma_don)`?",
            "opts": [
              "Tránh đếm lặp 1 mã đơn qua nhiều dòng sản phẩm và đồng thời cho kết quả đúng bằng `0` với gian hàng có giá trị NULL",
              "Vì `COUNT(*)` không chạy với `LEFT JOIN`",
              "Để tự động sắp xếp giảm dần",
              "Để tính tổng tiền"
            ],
            "ans": 0,
            "exp": "COUNT(DISTINCT khoa_bang_phai) xử lý đồng thời hai bẫy: đếm trùng 1–n và đếm nhầm NULL thành 1!"
          },
          {
            "q": "Bước kiểm chứng cuối cùng không thể thiếu trước khi bàn giao một hệ thống CSDL và bộ báo cáo SQL là gì?",
            "opts": [
              "Đối chiếu kiểm thử trên nhiều bộ dữ liệu (kể cả dữ liệu biên/rỗng/NULL), xác minh tính toàn vẹn ràng buộc, hiệu năng `EXPLAIN` và thử nghiệm sao lưu–phục hồi",
              "Chỉ kiểm tra xem chữ có đẹp không",
              "Xóa hết các câu lệnh comment giải thích",
              "Tắt kiểm tra khóa ngoại cho đỡ báo lỗi"
            ],
            "ans": 0,
            "exp": "Kiểm thử toàn diện là dấu ấn của một kỹ sư cơ sở dữ liệu chuyên nghiệp."
          }
        ],
        "summary": "Hoàn thành Bài 60 và Dự án Capstone chứng minh bạn đã sẵn sàng thiết kế, quản trị, tối ưu và bảo mật CSDL quan hệ chuyên nghiệp trên mọi nền tảng SQL!"
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 15 – Tổng hợp Dự án CSDL",
      "questions": [
        {
          "q": "Trong mô hình Bán hàng chuẩn 3NF, bảng `chi_tiet_don` cần lưu cột `don_gia_ban` riêng vì lý do nghiệp vụ nào?",
          "opts": [
            "Bảo toàn giá thực bán tại thời điểm tạo hóa đơn khi giá niêm yết thay đổi sau này",
            "Vì không thể nối với bảng `san_pham`",
            "Do yêu cầu của 1NF",
            "Để giảm tốc độ truy vấn"
          ],
          "ans": 0,
          "exp": "Đóng băng giá lịch sử là nguyên tắc cốt lõi của hóa đơn bán hàng."
        },
        {
          "q": "Trong bảng `phieu_muon` của CSDL Thư viện, làm sao phát hiện đúng các phiếu đang giữ sách chưa trả?",
          "opts": [
            "`WHERE ngay_tra IS NULL`",
            "`WHERE ngay_tra = NULL`",
            "`WHERE ngay_tra = '0'`",
            "`WHERE ngay_tra < han_tra`"
          ],
          "ans": 0,
          "exp": "Luôn kiểm tra `IS NULL` cho ngày trả chưa phát sinh."
        },
        {
          "q": "Khi tính AOV (Giá trị trung bình mỗi đơn hàng), sai lầm phổ biến nhất là gì?",
          "opts": [
            "Tính `AVG(so_luong * don_gia_ban)` trực tiếp trên bảng `chi_tiet_don` thay vì cộng tổng từng đơn trước rồi mới tính AVG",
            "Dùng `ROUND(..., 2)`",
            "Lọc đơn `Hoàn thành`",
            "Dùng CTE"
          ],
          "ans": 0,
          "exp": "Phải tính tổng mỗi đơn (granularity = đơn hàng) trước khi lấy trung bình."
        },
        {
          "q": "Để chống bán vượt tồn kho khi 2 bước thêm chi tiết đơn và trừ kho chạy cùng nhau, ta kết hợp những gì?",
          "opts": [
            "Transaction (`BEGIN ... COMMIT/ROLLBACK`) và ràng buộc `CHECK (ton_kho >= 0)`",
            "Chỉ dùng `ORDER BY ton_kho`",
            "Chỉ dùng `SELECT DISTINCT`",
            "Tắt khóa ngoại"
          ],
          "ans": 0,
          "exp": "Transaction đảm bảo nguyên tử; CHECK chặn giá trị âm."
        },
        {
          "q": "Khi lập báo cáo toàn diện trên chuỗi bảng `A LEFT JOIN B LEFT JOIN C`, tại sao không được đổi phép nối thứ hai thành `INNER JOIN C`?",
          "opts": [
            "Vì `INNER JOIN` ở bước sau sẽ vô tình loại bỏ toàn bộ các dòng không khớp (NULL) mà `LEFT JOIN` đầu tiên muốn giữ lại",
            "Vì SQL cấm trộn LEFT và INNER",
            "Vì gây lỗi chia cho 0",
            "Vì làm nhân đôi số cột"
          ],
          "ans": 0,
          "exp": "Giữ nhất quán `LEFT JOIN` dọc theo nhánh phụ thuộc để bảo toàn trọn vẹn tập gốc."
        }
      ]
    }
  }
];
window.SQL_FINAL_EXAM = {
  "title": "Bài Kiểm Tra Năng Lực SQL Cuối Khóa (30 Câu Tổng Hợp – 15 Chương)",
  "durationMinutes": 45,
  "passingScore": 70,
  "questions": [
    {
      "q": "[Ch.1] Đặc điểm vượt trội nhất của CSDL quan hệ so với lưu trữ rời rạc nhiều tệp bảng tính là gì?",
      "opts": [
        "Giảm dư thừa dữ liệu, đảm bảo toàn vẹn nhất quán, hỗ trợ truy cập đồng thời và bảo mật phân quyền",
        "Không cần máy tính vẫn chạy được",
        "Tự động tạo giao diện đồ họa",
        "Không bao giờ cần sao lưu"
      ],
      "ans": 0,
      "exp": "CSDL tập trung giải quyết dư thừa, mâu thuẫn và chia sẻ đa người dùng."
    },
    {
      "q": "[Ch.2] Mối quan hệ giữa Khóa chính (Primary Key) và Khóa ngoại (Foreign Key) đảm bảo điều gì?",
      "opts": [
        "Tính toàn vẹn tham chiếu (Referential Integrity): mọi giá trị khóa ngoại khác NULL phải khớp với một khóa chính tồn tại ở bảng cha",
        "Mọi bảng đều có cùng số dòng",
        "Tự động mã hóa dữ liệu",
        "Sắp xếp tên theo bảng chữ cái"
      ],
      "ans": 0,
      "exp": "Khóa ngoại ngăn bản ghi \"mồ côi\" trỏ tới đối tượng không tồn tại."
    },
    {
      "q": "[Ch.2] Trong mô hình ERD, quan hệ nhiều–nhiều (n–n) giữa `hoc_sinh` và `mon_hoc` khi chuyển sang thiết kế bảng quan hệ được xử lý thế nào?",
      "opts": [
        "Tạo thêm một bảng trung gian (ví dụ `dang_ky_mon`) chứa hai khóa ngoại trỏ về `hoc_sinh` và `mon_hoc`",
        "Gộp tất cả mã môn vào 1 chuỗi dấu phẩy trong `hoc_sinh`",
        "Tạo 20 cột `mon_1 ... mon_20`",
        "Không thể biểu diễn trong SQL"
      ],
      "ans": 0,
      "exp": "Bảng trung gian biến quan hệ n–n thành hai quan hệ 1–n chuẩn 3NF."
    },
    {
      "q": "[Ch.3] Trong SQLite (SQL Lab), để hệ thống thực sự kiểm tra và chặn các vi phạm Khóa ngoại, cần bật lệnh cấu hình nào?",
      "opts": [
        "`PRAGMA foreign_keys = ON;`",
        "`ENABLE KEYS = TRUE;`",
        "`SET FOREIGN_CHECK = 1;`",
        "`USE FOREIGN KEYS;`"
      ],
      "ans": 0,
      "exp": "SQL Lab của CodeHub tự động bật `PRAGMA foreign_keys = ON;` cho mọi phiên thực hành!"
    },
    {
      "q": "[Ch.3] Câu lệnh nào xóa HOÀN TOÀN cả cấu trúc bảng `tam_thoi` lẫn toàn bộ dữ liệu bên trong nó?",
      "opts": [
        "`DROP TABLE IF EXISTS tam_thoi;`",
        "`DELETE FROM tam_thoi;`",
        "`TRUNCATE TABLE tam_thoi;`",
        "`CLEAR TABLE tam_thoi;`"
      ],
      "ans": 0,
      "exp": "DROP TABLE xóa cả bảng khỏi schema; DELETE chỉ xóa các dòng bên trong."
    },
    {
      "q": "[Ch.4] Rủi ro cực kỳ nghiêm trọng khi chạy câu lệnh `UPDATE san_pham SET don_gia = 100000;` mà quên mệnh đề `WHERE` là gì?",
      "opts": [
        "TẤT CẢ mọi sản phẩm trong toàn bộ bảng đều bị ghi đè giá thành 100.000!",
        "Hệ thống chỉ sửa sản phẩm đầu tiên",
        "Báo lỗi cú pháp không cho chạy",
        "Không có dòng nào bị sửa"
      ],
      "ans": 0,
      "exp": "Luôn kiểm tra kỹ mệnh đề WHERE trước khi chạy UPDATE hoặc DELETE!"
    },
    {
      "q": "[Ch.5] Theo logic 3 giá trị (TRUE/FALSE/UNKNOWN) của SQL, kết quả của điều kiện `WHERE ngay_tra = NULL` là gì?",
      "opts": [
        "Luôn trả về 0 dòng vì mọi phép so sánh `= NULL` đều cho UNKNOWN; phải viết `WHERE ngay_tra IS NULL`",
        "Trả về tất cả các dòng có ngay_tra rỗng",
        "Trả về toàn bộ bảng",
        "Báo lỗi thiếu bảng"
      ],
      "ans": 0,
      "exp": "Luôn dùng `IS NULL` và `IS NOT NULL` khi làm việc với NULL."
    },
    {
      "q": "[Ch.5] Trong `WHERE thanh_pho = 'Hà Nội' OR thanh_pho = 'Đà Nẵng' AND hang_tv = 'VIP'`, vì sao câu lệnh dễ cho kết quả SAI ý định nếu muốn lọc khách VIP ở 1 trong 2 thành phố?",
      "opts": [
        "Vì toán tử `AND` có độ ưu tiên cao hơn `OR`; phải thêm ngoặc `WHERE (thanh_pho = 'Hà Nội' OR thanh_pho = 'Đà Nẵng') AND hang_tv = 'VIP'`",
        "Vì SQL cấm dùng OR và AND chung nhau",
        "Vì dấu nháy đơn sai",
        "Vì phải dùng HAVING"
      ],
      "ans": 0,
      "exp": "Thiếu dấu ngoặc khi trộn OR và AND là lỗi logic kinh điển."
    },
    {
      "q": "[Ch.5] Để lấy trang thứ 2 khi mỗi trang hiển thị 8 bản ghi sau khi đã sắp xếp, mệnh đề phân trang đúng là gì?",
      "opts": [
        "`LIMIT 8 OFFSET 8`",
        "`LIMIT 8 OFFSET 2`",
        "`LIMIT 2 OFFSET 8`",
        "`LIMIT 8 OFFSET 16`"
      ],
      "ans": 0,
      "exp": "Công thức: `OFFSET = (trang - 1) * pageSize = (2 - 1) * 8 = 8`."
    },
    {
      "q": "[Ch.6] Cột `diem` có 4 giá trị: `6, 8, NULL, 10`. Kết quả của `COUNT(*)`, `COUNT(diem)` và `AVG(diem)` lần lượt là gì?",
      "opts": [
        "`4`, `3` và `8.0`",
        "`4`, `4` và `6.0`",
        "`3`, `3` và `8.0`",
        "`4`, `3` và `6.0`"
      ],
      "ans": 0,
      "exp": "COUNT(*) đếm cả NULL; COUNT(cot) và AVG(cot) bỏ qua NULL → (6+8+10)/3 = 8.0."
    },
    {
      "q": "[Ch.6] Trong SQLite và PostgreSQL, kết quả của `SELECT 5 / 2, 5.0 / 2;` lần lượt là gì?",
      "opts": [
        "`2` và `2.5`",
        "`2.5` và `2.5`",
        "`2` và `2`",
        "`3` và `2.5`"
      ],
      "ans": 0,
      "exp": "Chia 2 số nguyên ra số nguyên; thêm `.0` hoặc `CAST AS REAL` để chia số thực."
    },
    {
      "q": "[Ch.6] Hàm trích xuất chuỗi Năm–Tháng (`YYYY-MM`) từ cột ngày chuẩn ISO trên SQLite (SQL Lab) là gì?",
      "opts": [
        "`STRFTIME('%Y-%m', ngay_dat)`",
        "`YEAR_MONTH(ngay_dat)`",
        "`SUB_DATE(ngay_dat)`",
        "`FORMAT_VN(ngay_dat)`"
      ],
      "ans": 0,
      "exp": "SQLite dùng STRFTIME; MySQL dùng DATE_FORMAT; PostgreSQL dùng TO_CHAR."
    },
    {
      "q": "[Ch.7] Sự khác biệt cốt lõi giữa `WHERE` và `HAVING` là gì?",
      "opts": [
        "`WHERE` lọc từng bản ghi TRƯỚC khi gom nhóm; `HAVING` lọc từng nhóm SAU khi `GROUP BY` đã tính hàm tổng hợp",
        "`HAVING` chạy trước `WHERE`",
        "`WHERE` dùng cho số, `HAVING` dùng cho chữ",
        "Hai mệnh đề thay thế nhau hoàn toàn"
      ],
      "ans": 0,
      "exp": "Hàm tổng hợp như `HAVING COUNT(*) > 3` chỉ được phép đặt trong HAVING."
    },
    {
      "q": "[Ch.7] Để tính tỷ lệ phần trăm an toàn không bao giờ bị sập lỗi chia cho 0 trên mọi DBMS, ta viết mẫu số thế nào?",
      "opts": [
        "`NULLIF(mau_so, 0)`",
        "`ABS(mau_so)`",
        "`COALESCE(mau_so, 0)`",
        "`TRIM(mau_so)`"
      ],
      "ans": 0,
      "exp": "NULLIF(0, 0) trả về NULL giúp phép chia an toàn."
    },
    {
      "q": "[Ch.8] Khi thực hiện `khach_hang LEFT JOIN don_hang ON khach_hang.ma_kh = don_hang.ma_kh`, cách đếm chính xác số đơn hàng của mọi khách (khách chưa mua phải ra `0`) là gì?",
      "opts": [
        "`COUNT(don_hang.ma_don)`",
        "`COUNT(*)`",
        "`COUNT(khach_hang.ma_kh)`",
        "`SUM(don_hang.ma_don)`"
      ],
      "ans": 0,
      "exp": "COUNT(*) sẽ đếm nhầm khách chưa mua thành 1; phải đếm cột khóa của bảng phải."
    },
    {
      "q": "[Ch.8] Điều gì xảy ra nếu bạn viết `FROM khach_hang kh LEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh WHERE dh.trang_thai = 'Hoàn thành'`?",
      "opts": [
        "`LEFT JOIN` bị biến thành `INNER JOIN` làm mất sạch các khách hàng chưa có đơn hàng nào! (Phải đưa điều kiện đó lên mệnh đề `ON`)",
        "Giữ nguyên toàn bộ khách chưa mua hàng",
        "Báo lỗi cú pháp",
        "Chỉ lấy khách hàng VIP"
      ],
      "ans": 0,
      "exp": "Lọc cột bảng phải trong WHERE loại bỏ các dòng NULL do LEFT JOIN tạo ra."
    },
    {
      "q": "[Ch.8] Để hiển thị mỗi nhân viên kèm tên người quản lý trực tiếp từ duy nhất 1 bảng `nhan_vien(ma_nv, ho_ten, ma_quan_ly)`, ta dùng phép nối nào?",
      "opts": [
        "`SELF JOIN` (dùng `LEFT JOIN` nối bảng `nhan_vien` với chính nó bằng 2 bí danh khác nhau)",
        "`CROSS JOIN`",
        "`UNION ALL`",
        "`INTERSECT`"
      ],
      "ans": 0,
      "exp": "SELF JOIN + LEFT JOIN giữ trọn cả Giám đốc cấp cao nhất có `ma_quan_ly IS NULL`."
    },
    {
      "q": "[Ch.9] Vì sao `NOT EXISTS` an toàn hơn `NOT IN (SELECT ...)` khi lọc bản ghi không tồn tại ở bảng khác?",
      "opts": [
        "`NOT EXISTS` không bao giờ bị lỗi trả về 0 dòng khi bảng con có chứa giá trị `NULL`",
        "`NOT EXISTS` không cần viết `FROM`",
        "`NOT IN` không chạy trên SQLite",
        "`NOT EXISTS` tự động sắp xếp bảng"
      ],
      "ans": 0,
      "exp": "NULL trong danh sách NOT IN làm điều kiện không bao giờ TRUE."
    },
    {
      "q": "[Ch.9] So với `UNION`, khi nào nên ưu tiên dùng `UNION ALL`?",
      "opts": [
        "Khi không cần khử dòng trùng lặp (hoặc các tập chắc chắn không trùng) vì `UNION ALL` bỏ qua bước sắp xếp/băm khử trùng nên chạy nhanh hơn đáng kể",
        "Khi muốn sắp xếp giảm dần",
        "Khi hai câu SELECT có số cột khác nhau",
        "Khi muốn lấy phần giao"
      ],
      "ans": 0,
      "exp": "UNION ALL tối ưu hiệu năng rất tốt cho báo cáo gộp."
    },
    {
      "q": "[Ch.9] Common Table Expression (CTE – `WITH`) khác gì với `VIEW`?",
      "opts": [
        "CTE chỉ tồn tại tạm thời trong duy nhất 1 câu lệnh SQL ngay sau nó; VIEW được lưu vĩnh viễn trong cấu trúc CSDL để tái sử dụng nhiều lần",
        "CTE lưu vĩnh viễn trên đĩa",
        "VIEW chỉ chạy được 1 lần rồi tự xóa",
        "CTE không dùng được với JOIN"
      ],
      "ans": 0,
      "exp": "Dùng CTE để làm sạch 1 truy vấn phức tạp; dùng VIEW để chia sẻ dùng chung lâu dài."
    },
    {
      "q": "[Ch.10] Xét bảng `bang_diem(ma_hs, ma_mon, ten_mon, diem)` có khóa chính tổ hợp `(ma_hs, ma_mon)`. Bảng này vi phạm dạng chuẩn nào trước tiên?",
      "opts": [
        "Dạng chuẩn 2 (2NF) vì `ten_mon` chỉ phụ thuộc bộ phận vào `ma_mon`",
        "Dạng chuẩn 1 (1NF)",
        "Không vi phạm chuẩn nào",
        "Chỉ vi phạm BCNF"
      ],
      "ans": 0,
      "exp": "Phụ thuộc hàm bộ phận vào một phần của khóa tổ hợp vi phạm 2NF."
    },
    {
      "q": "[Ch.10] Xét bảng `nhan_vien(ma_nv, ho_ten, ma_pb, ten_pb)` với khóa đơn `ma_nv`. Chuỗi `ma_nv → ma_pb → ten_pb` vi phạm dạng chuẩn nào?",
      "opts": [
        "Dạng chuẩn 3 (3NF – phụ thuộc hàm bắc cầu)",
        "Dạng chuẩn 1 (1NF)",
        "Dạng chuẩn 2 (2NF)",
        "Không vi phạm chuẩn nào"
      ],
      "ans": 0,
      "exp": "Khóa đơn đã đạt 2NF; tách bảng `phong_ban(ma_pb, ten_pb)` sẽ đạt 3NF."
    },
    {
      "q": "[Ch.11] Khi tạo `INDEX` trên một bảng, sự đánh đổi hiệu năng chính cần cân nhắc là gì?",
      "opts": [
        "Tăng tốc vượt bậc cho đọc/tìm kiếm/JOIN (`SELECT`), nhưng tốn thêm dung lượng lưu trữ và làm chậm nhẹ thao tác ghi (`INSERT/UPDATE/DELETE`)",
        "Tăng tốc cả đọc lẫn ghi mà không tốn bộ nhớ",
        "Làm chậm `SELECT` nhưng tăng tốc `INSERT`",
        "Làm mất khóa ngoại"
      ],
      "ans": 0,
      "exp": "Chỉ đặt Index trên các cột chiến lược hay lọc và nối."
    },
    {
      "q": "[Ch.11] Trong Trigger `AFTER UPDATE`, bản ghi ảo `OLD` và `NEW` biểu thị điều gì?",
      "opts": [
        "`OLD` chứa giá trị bản ghi TRƯỚC khi sửa; `NEW` chứa giá trị bản ghi SAU khi sửa",
        "`OLD` là dòng đầu bảng; `NEW` là dòng cuối bảng",
        "`OLD` chỉ dùng cho INSERT",
        "Hai bản ghi luôn giống nhau"
      ],
      "ans": 0,
      "exp": "Dùng `OLD` và `NEW` để ghi nhật ký kiểm toán thay đổi cực kỳ chính xác."
    },
    {
      "q": "[Ch.12] Trong 4 chữ cái **ACID**, tính chất nào đảm bảo một giao dịch chuyển tiền hoặc thực hiện trọn vẹn cả hai bước trừ–cộng, hoặc hủy sạch không để dở dang?",
      "opts": [
        "Atomicity (Tính nguyên tử)",
        "Isolation (Tính cô lập)",
        "Durability (Tính bền vững)",
        "Consistency (Tính nhất quán)"
      ],
      "ans": 0,
      "exp": "All or Nothing — nguyên tắc cốt lõi của Transaction."
    },
    {
      "q": "[Ch.12] Biện pháp phòng chống lỗ hổng **SQL Injection** triệt để nhất là gì?",
      "opts": [
        "Sử dụng Parameterized Query / Prepared Statement (tách biệt hoàn toàn mã lệnh SQL khỏi giá trị tham số) kèm Allow-list cho tên cột động",
        "Cấm người dùng gõ chữ tiếng Việt",
        "Đổi tên bảng sang ký tự ngẫu nhiên",
        "Ẩn thanh địa chỉ trình duyệt"
      ],
      "ans": 0,
      "exp": "Prepared Statement khiến dữ liệu người dùng không bao giờ được diễn giải thành mã lệnh SQL."
    },
    {
      "q": "[Ch.13] Trong bảo mật PostgreSQL / Supabase, nguyên tắc tuyệt đối đối với **Row Level Security (RLS)** và **Service Role Key** là gì?",
      "opts": [
        "Bật RLS kèm Policy chặt cho mọi bảng người dùng, và TUYỆT ĐỐI KHÔNG đưa Service Role Key vào mã nguồn frontend trình duyệt",
        "Tắt RLS để gọi dữ liệu nhanh hơn",
        "Đưa Service Role Key vào `index.html`",
        "Chỉ dùng RLS cho bảng không có dữ liệu"
      ],
      "ans": 0,
      "exp": "Service Role Key bypass hoàn toàn RLS nên chỉ được lưu bí mật phía máy chủ/Edge Function."
    },
    {
      "q": "[Ch.14] Với tập điểm `9.4, 9.0, 9.0, 8.5`, hai hàm cửa sổ `RANK()` và `DENSE_RANK()` trả về các dãy hạng lần lượt là gì?",
      "opts": [
        "`RANK`: `1, 2, 2, 4`; `DENSE_RANK`: `1, 2, 2, 3`",
        "`RANK`: `1, 2, 2, 3`; `DENSE_RANK`: `1, 2, 2, 4`",
        "Cả hai đều ra `1, 2, 3, 4`",
        "Cả hai đều ra `1, 2, 2, 3`"
      ],
      "ans": 0,
      "exp": "RANK nhảy cóc qua hạng 3; DENSE_RANK đánh số liên tiếp."
    },
    {
      "q": "[Ch.14] Cách viết lọc các đơn hàng trong tháng 3/2026 nào là **SARGable** (tận dụng được B-Tree Index trên cột `ngay_dat`)?",
      "opts": [
        "`WHERE ngay_dat >= '2026-03-01' AND ngay_dat < '2026-04-01'`",
        "`WHERE STRFTIME('%Y-%m', ngay_dat) = '2026-03'`",
        "`WHERE MONTH(ngay_dat) = 3`",
        "`WHERE ngay_dat LIKE '%-03-%'`"
      ],
      "ans": 0,
      "exp": "Không bọc hàm lên cột đã đánh chỉ mục giúp Optimizer dùng `SEARCH USING INDEX`."
    },
    {
      "q": "[Ch.15] Hệ quản trị CSDL nào dưới đây hỗ trợ **Stored Procedure (`CREATE PROCEDURE`) và phân quyền `GRANT/REVOKE`**, còn hệ quản trị nào là CSDL nhúng không có hai tính năng đó?",
      "opts": [
        "MySQL và PostgreSQL hỗ trợ đầy đủ; SQLite là CSDL nhúng chạy tệp cục bộ nên không hỗ trợ `CREATE PROCEDURE` và `GRANT/REVOKE`",
        "SQLite hỗ trợ đầy đủ còn PostgreSQL không hỗ trợ",
        "Cả 3 đều không hỗ trợ",
        "Chỉ SQLite hỗ trợ `GRANT`"
      ],
      "ans": 0,
      "exp": "Hiểu đúng phạm vi từng hệ quản trị giúp lựa chọn và triển khai giải pháp chính xác nhất."
    }
  ]
};
window.SQL_REFERENCE_DICT = [
  {
    "key": "SELECT",
    "cat": "Truy vấn (DQL)",
    "syntax": "SELECT [DISTINCT] cot1, cot2 AS bi_danh FROM bang;",
    "desc": "Trích xuất dữ liệu từ một hoặc nhiều bảng.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "WHERE",
    "cat": "Lọc dữ liệu",
    "syntax": "SELECT * FROM bang WHERE dieu_kien;",
    "desc": "Lọc từng bản ghi thỏa mãn điều kiện trước khi gom nhóm.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "AND / OR / NOT",
    "cat": "Toán tử logic",
    "syntax": "WHERE (dk1 OR dk2) AND NOT dk3;",
    "desc": "Kết hợp nhiều điều kiện logic (ưu tiên: NOT > AND > OR).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "BETWEEN",
    "cat": "Lọc dữ liệu",
    "syntax": "WHERE cot BETWEEN gia_tri_min AND gia_tri_max;",
    "desc": "Lọc trong khoảng đóng bao gồm cả hai đầu mút.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "IN / NOT IN",
    "cat": "Lọc dữ liệu",
    "syntax": "WHERE cot IN ('A', 'B', 'C');",
    "desc": "Kiểm tra giá trị thuộc tập danh sách cho trước (cẩn trọng NULL với NOT IN).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "LIKE / ILIKE",
    "cat": "Lọc chuỗi",
    "syntax": "WHERE ten LIKE 'Nguyễn%';",
    "desc": "Tìm kiếm theo mẫu (`%` = 0..n ký tự, `_` = 1 ký tự). PostgreSQL có `ILIKE` không phân biệt hoa-thường.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "IS NULL / IS NOT NULL",
    "cat": "Xử lý NULL",
    "syntax": "WHERE ngay_tra IS NULL;",
    "desc": "Kiểm tra giá trị rỗng NULL (không bao giờ dùng `= NULL`).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "ORDER BY",
    "cat": "Sắp xếp",
    "syntax": "ORDER BY cot1 ASC, cot2 DESC [NULLS LAST];",
    "desc": "Sắp xếp kết quả tăng/giảm theo một hoặc nhiều tiêu chí.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "LIMIT / OFFSET",
    "cat": "Phân trang",
    "syntax": "LIMIT so_dong OFFSET bo_qua;",
    "desc": "Giới hạn số dòng và phân trang dữ liệu (luôn đi kèm ORDER BY).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "DISTINCT",
    "cat": "Truy vấn (DQL)",
    "syntax": "SELECT DISTINCT cot FROM bang;",
    "desc": "Loại bỏ các dòng trùng lặp trong tập kết quả.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "CREATE TABLE",
    "cat": "Định nghĩa (DDL)",
    "syntax": "CREATE TABLE IF NOT EXISTS ten (id INTEGER PRIMARY KEY, ten TEXT NOT NULL);",
    "desc": "Tạo bảng mới kèm kiểu dữ liệu và ràng buộc.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "ALTER TABLE",
    "cat": "Định nghĩa (DDL)",
    "syntax": "ALTER TABLE ten ADD COLUMN cot_moi TEXT;",
    "desc": "Thêm, đổi tên hoặc xóa cột/ràng buộc của bảng hiện có.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "DROP TABLE",
    "cat": "Định nghĩa (DDL)",
    "syntax": "DROP TABLE IF EXISTS ten_bang;",
    "desc": "Xóa hoàn toàn cấu trúc và dữ liệu bảng khỏi CSDL.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "PRIMARY KEY",
    "cat": "Ràng buộc",
    "syntax": "id INTEGER PRIMARY KEY AUTOINCREMENT",
    "desc": "Khóa chính duy nhất và NOT NULL xác định mỗi bản ghi (MySQL: AUTO_INCREMENT; PG: IDENTITY).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "FOREIGN KEY",
    "cat": "Ràng buộc",
    "syntax": "FOREIGN KEY (ma_lop) REFERENCES lop(ma_lop) ON DELETE RESTRICT",
    "desc": "Khóa ngoại bảo toàn liên kết tham chiếu giữa hai bảng.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "CHECK / UNIQUE / DEFAULT",
    "cat": "Ràng buộc",
    "syntax": "diem REAL CHECK (diem BETWEEN 0 AND 10) DEFAULT 0",
    "desc": "Kiểm soát miền giá trị, tính duy nhất và giá trị mặc định.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "INSERT INTO",
    "cat": "Thao tác (DML)",
    "syntax": "INSERT INTO bang(cot1, cot2) VALUES (gt1, gt2);",
    "desc": "Thêm một hoặc nhiều bản ghi mới vào bảng.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "UPDATE",
    "cat": "Thao tác (DML)",
    "syntax": "UPDATE bang SET cot = gia_tri WHERE dieu_kien;",
    "desc": "Cập nhật dữ liệu hiện có (luôn kiểm tra kỹ WHERE!).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "DELETE FROM",
    "cat": "Thao tác (DML)",
    "syntax": "DELETE FROM bang WHERE dieu_kien;",
    "desc": "Xóa các bản ghi thỏa điều kiện (quên WHERE sẽ xóa sạch bảng!).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "COUNT / SUM / AVG",
    "cat": "Hàm tổng hợp",
    "syntax": "SELECT COUNT(*), SUM(tien), ROUND(AVG(diem), 2) FROM bang;",
    "desc": "Đếm số dòng, tính tổng và trung bình cộng (bỏ qua NULL ngoại trừ COUNT(*)).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "MIN / MAX",
    "cat": "Hàm tổng hợp",
    "syntax": "SELECT MIN(gia), MAX(gia) FROM san_pham;",
    "desc": "Tìm giá trị nhỏ nhất và lớn nhất trên số, chuỗi hoặc ngày tháng.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "COALESCE / NULLIF",
    "cat": "Xử lý NULL",
    "syntax": "COALESCE(cot, 0) / NULLIF(mau_so, 0)",
    "desc": "Thay thế NULL bằng giá trị mặc định; chống lỗi chia cho 0.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "UPPER / LOWER / TRIM",
    "cat": "Hàm chuỗi",
    "syntax": "UPPER(TRIM(ho_ten))",
    "desc": "Đổi chữ hoa/thường và cắt khoảng trắng thừa hai đầu.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "SUBSTR / REPLACE / ||",
    "cat": "Hàm chuỗi",
    "syntax": "SUBSTR(ma_lop, 1, 2) || '-' || ho_ten",
    "desc": "Cắt chuỗi con (bắt đầu từ 1), thay thế và nối chuỗi (MySQL dùng CONCAT).",
    "dialects": [
      "SQLite",
      "PostgreSQL"
    ]
  },
  {
    "key": "STRFTIME / JULIANDAY",
    "cat": "Hàm ngày tháng",
    "syntax": "STRFTIME('%Y-%m', ngay), JULIANDAY(d2) - JULIANDAY(d1)",
    "desc": "Trích xuất thành phần ngày và tính số ngày chênh lệch trong SQLite.",
    "dialects": [
      "SQLite"
    ]
  },
  {
    "key": "GROUP BY",
    "cat": "Tổng hợp",
    "syntax": "SELECT ma_lop, COUNT(*) FROM hoc_sinh GROUP BY ma_lop;",
    "desc": "Gom bản ghi thành từng nhóm theo giá trị cột để thống kê.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "HAVING",
    "cat": "Tổng hợp",
    "syntax": "GROUP BY ma_lop HAVING AVG(diem_tb) >= 8.0;",
    "desc": "Lọc các nhóm SAU khi GROUP BY bằng điều kiện chứa hàm tổng hợp.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "CASE WHEN",
    "cat": "Điều kiện",
    "syntax": "CASE WHEN diem >= 8 THEN 'Giỏi' ELSE 'Khá' END",
    "desc": "Biểu thức rẽ nhánh đa điều kiện và tạo bảng xoay chéo Pivot.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "INNER JOIN",
    "cat": "Liên kết bảng",
    "syntax": "FROM a INNER JOIN b ON a.id = b.a_id",
    "desc": "Chỉ giữ các cặp bản ghi khớp điều kiện nối ở cả hai bảng.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "LEFT JOIN / RIGHT JOIN",
    "cat": "Liên kết bảng",
    "syntax": "FROM a LEFT JOIN b ON a.id = b.a_id",
    "desc": "Giữ trọn bảng trái (hoặc bảng phải), điền NULL phía không khớp.",
    "dialects": [
      "SQLite 3.39+",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "FULL OUTER JOIN",
    "cat": "Liên kết bảng",
    "syntax": "FROM a FULL OUTER JOIN b ON a.id = b.a_id",
    "desc": "Giữ trọn cả hai bảng (SQLite 3.39+ & PostgreSQL; MySQL mô phỏng bằng UNION).",
    "dialects": [
      "SQLite 3.39+",
      "PostgreSQL"
    ]
  },
  {
    "key": "CROSS JOIN",
    "cat": "Liên kết bảng",
    "syntax": "FROM mau_sac CROSS JOIN kich_co",
    "desc": "Tạo tích Đề-các ghép mọi dòng bảng A với mọi dòng bảng B.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "SELF JOIN",
    "cat": "Liên kết bảng",
    "syntax": "FROM nhan_vien nv LEFT JOIN nhan_vien ql ON nv.ma_ql = ql.ma_nv",
    "desc": "Tự nối một bảng với chính nó bằng 2 bí danh khác nhau.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "Subquery",
    "cat": "Truy vấn nâng cao",
    "syntax": "WHERE diem_tb > (SELECT AVG(diem_tb) FROM hoc_sinh)",
    "desc": "Lồng một câu lệnh SELECT bên trong WHERE, FROM hoặc SELECT khác.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "EXISTS / NOT EXISTS",
    "cat": "Truy vấn nâng cao",
    "syntax": "WHERE NOT EXISTS (SELECT 1 FROM don_hang d WHERE d.ma_kh = k.ma_kh)",
    "desc": "Kiểm tra tồn tại dừng sớm, an toàn 100% trước giá trị NULL.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "UNION / UNION ALL",
    "cat": "Tập hợp",
    "syntax": "SELECT ... UNION ALL SELECT ...;",
    "desc": "Nối dọc hai kết quả truy vấn (UNION khử trùng; UNION ALL giữ hết & nhanh hơn).",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "INTERSECT / EXCEPT",
    "cat": "Tập hợp",
    "syntax": "SELECT id FROM a EXCEPT SELECT id FROM b;",
    "desc": "Lấy phần giao hoặc phần hiệu giữa hai tập kết quả (MySQL từ 8.0.31+).",
    "dialects": [
      "SQLite",
      "PostgreSQL",
      "MySQL 8.0.31+"
    ]
  },
  {
    "key": "CTE (WITH / RECURSIVE)",
    "cat": "Truy vấn nâng cao",
    "syntax": "WITH cte AS (SELECT ...) SELECT * FROM cte;",
    "desc": "Bảng tạm có tên chia nhỏ truy vấn phức tạp theo từng bước sạch đẹp.",
    "dialects": [
      "SQLite",
      "MySQL 8.0+",
      "PostgreSQL"
    ]
  },
  {
    "key": "CREATE VIEW",
    "cat": "SQL nâng cao",
    "syntax": "CREATE VIEW IF NOT EXISTS v_ten AS SELECT ...;",
    "desc": "Tạo khung nhìn bảng ảo tái sử dụng lâu dài và ẩn cột nhạy cảm.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "CREATE INDEX",
    "cat": "Hiệu năng",
    "syntax": "CREATE INDEX IF NOT EXISTS idx_ten ON bang(cot1, cot2);",
    "desc": "Tạo chỉ mục B-Tree tăng tốc tìm kiếm, JOIN và ORDER BY.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "CREATE TRIGGER",
    "cat": "Tự động hóa",
    "syntax": "CREATE TRIGGER trg AFTER UPDATE ON bang FOR EACH ROW BEGIN ... END;",
    "desc": "Tự động chạy khối SQL khi có sự kiện INSERT/UPDATE/DELETE.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "TRANSACTION / ACID",
    "cat": "Giao dịch (TCL)",
    "syntax": "BEGIN TRANSACTION; ... SAVEPOINT sp1; ... ROLLBACK TO sp1; ... COMMIT;",
    "desc": "Gom nhiều thao tác thành một khối nguyên tử an toàn.",
    "dialects": [
      "SQLite",
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "Window OVER()",
    "cat": "Phân tích dữ liệu",
    "syntax": "SUM(dt) OVER (PARTITION BY nhom ORDER BY thang)",
    "desc": "Tính toán trên cửa sổ nhóm mà giữ nguyên toàn bộ từng dòng chi tiết.",
    "dialects": [
      "SQLite",
      "MySQL 8.0+",
      "PostgreSQL"
    ]
  },
  {
    "key": "ROW_NUMBER / RANK / DENSE_RANK",
    "cat": "Phân tích dữ liệu",
    "syntax": "DENSE_RANK() OVER (PARTITION BY ma_lop ORDER BY diem_tb DESC)",
    "desc": "Xếp hạng bản ghi (1,2,3,4 vs 1,2,2,4 vs 1,2,2,3) và giải bài toán Top-N mỗi nhóm.",
    "dialects": [
      "SQLite",
      "MySQL 8.0+",
      "PostgreSQL"
    ]
  },
  {
    "key": "LAG / LEAD",
    "cat": "Phân tích dữ liệu",
    "syntax": "LAG(doanh_thu, 1) OVER (ORDER BY thang)",
    "desc": "Truy cập giá trị dòng liền trước hoặc liền sau để tính tăng trưởng MoM.",
    "dialects": [
      "SQLite",
      "MySQL 8.0+",
      "PostgreSQL"
    ]
  },
  {
    "key": "EXPLAIN QUERY PLAN",
    "cat": "Hiệu năng",
    "syntax": "EXPLAIN QUERY PLAN SELECT * FROM don_hang WHERE ma_kh = 1;",
    "desc": "Xem kế hoạch thực thi thật (`SCAN` vs `SEARCH USING INDEX`). MySQL/PG: `EXPLAIN [ANALYZE]`.",
    "dialects": [
      "SQLite"
    ]
  },
  {
    "key": "CREATE PROCEDURE (Server)",
    "cat": "Server-Only",
    "syntax": "CREATE PROCEDURE ten(IN p INT) BEGIN ... END; CALL ten(1);",
    "desc": "Thủ tục lưu trữ phía máy chủ (CHỈ có trên MySQL/PostgreSQL, KHÔNG hỗ trợ trên SQLite).",
    "dialects": [
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "GRANT / REVOKE (Server)",
    "cat": "Bảo mật (DCL)",
    "syntax": "GRANT SELECT ON bang TO role_name; REVOKE SELECT ON bang FROM role_name;",
    "desc": "Phân quyền người dùng trên máy chủ (CHỈ có trên MySQL/PostgreSQL, KHÔNG hỗ trợ trên SQLite).",
    "dialects": [
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "CREATE DATABASE / USE (Server)",
    "cat": "Server-Only",
    "syntax": "CREATE DATABASE db_name CHARACTER SET utf8mb4; USE db_name;",
    "desc": "Tạo và chọn CSDL trên MySQL/PostgreSQL (SQLite dùng mỗi tệp làm 1 CSDL).",
    "dialects": [
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    "key": "Ctrl + Enter",
    "cat": "Phím tắt SQL Lab",
    "syntax": "Ctrl + Enter (hoặc Cmd + Enter)",
    "desc": "Thực thi ngay toàn bộ câu lệnh SQL (hoặc đoạn đang bôi đen) trong SQL Lab.",
    "dialects": [
      "SQL Lab"
    ]
  },
  {
    "key": "Ctrl + Shift + F",
    "cat": "Phím tắt SQL Lab",
    "syntax": "Ctrl + Shift + F",
    "desc": "Tự động định dạng (Format) đẹp và căn lề chuẩn cho câu lệnh SQL.",
    "dialects": [
      "SQL Lab"
    ]
  },
  {
    "key": "Ctrl + Space / Ctrl + F",
    "cat": "Phím tắt SQL Lab",
    "syntax": "Ctrl + Space (Gợi ý) • Ctrl + F (Tìm & Thay thế) • Ctrl + K (Tra cứu)",
    "desc": "Mở gợi ý từ khóa/bảng/cột, tìm kiếm thay thế nhanh hoặc mở từ điển cú pháp SQL.",
    "dialects": [
      "SQL Lab"
    ]
  }
];
