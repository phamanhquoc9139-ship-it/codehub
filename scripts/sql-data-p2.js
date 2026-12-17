// CodeHub SQL Curriculum Data - Part 2 (Chapters 6-10, Lessons 21-40, 200 MCQs, 5 Chapter Tests)
window.SQL_CHAPTERS_P2 = [
  {
    "id": 6,
    "title": "Chương 6. Hàm xử lý dữ liệu",
    "desc": "Các hàm tổng hợp COUNT, SUM, AVG, MIN, MAX, hàm toán học, hàm chuỗi và hàm xử lý ngày tháng theo chuẩn SQL, SQLite, MySQL, PostgreSQL.",
    "lessons": [
      {
        "id": 21,
        "title": "Bài 21. COUNT, SUM và AVG",
        "simId": "sim-groupby",
        "dbId": "school",
        "objectives": [
          "Sử dụng thành thạo 3 hàm tổng hợp cốt lõi `COUNT`, `SUM`, `AVG` để đếm, tính tổng và tính trung bình.",
          "Phân biệt chính xác `COUNT(*)`, `COUNT(cot)` và `COUNT(DISTINCT cot)` khi cột có chứa giá trị `NULL`.",
          "Hiểu cách các hàm tổng hợp bỏ qua giá trị `NULL` và cách xử lý bằng `COALESCE` khi cần."
        ],
        "coreTheory": [
          "Hàm tổng hợp (Aggregate Functions) gom nhiều bản ghi thành một giá trị thống kê duy nhất. `COUNT(*)` đếm TẤT CẢ các dòng (kể cả dòng chứa `NULL`), trong khi `COUNT(cot)` chỉ đếm các dòng có giá trị khác `NULL` ở cột đó, còn `COUNT(DISTINCT cot)` đếm số giá trị KHÁC NHAU không rỗng.",
          "`SUM(cot)` tính tổng các giá trị số (bỏ qua `NULL`; nếu không có dòng nào khớp trả về `NULL`), còn `AVG(cot)` tính trung bình cộng = `SUM(cot) / COUNT(cot)` — tức là chia cho số dòng KHÁC NULL chứ không chia cho tổng số dòng của bảng!",
          "Mẹo quan trọng: nếu muốn coi ô `NULL` như số `0` khi tính trung bình (ví dụ học sinh chưa có điểm bị tính 0 điểm), hãy viết `AVG(COALESCE(diem, 0))` và làm tròn đẹp bằng `ROUND(AVG(diem), 2)`."
        ],
        "syntax": "SELECT\n  COUNT(*) AS tong_hs,\n  COUNT(DISTINCT ma_lop) AS so_lop,\n  ROUND(AVG(diem_tb), 2) AS diem_tb_truong\nFROM hoc_sinh;",
        "dialectNotes": [
          "SQL chuẩn, SQLite, MySQL, PostgreSQL: Đều hỗ trợ giống hệt nhau `COUNT`, `SUM`, `AVG`, `COUNT(DISTINCT ...)` và `COALESCE`.",
          "Trong SQLite & MySQL: `AVG()` luôn trả về số thực dấu phẩy động; trong PostgreSQL `AVG()` trên cột nguyên trả về kiểu `NUMERIC` độ chính xác cao."
        ],
        "parts": [
          {
            "token": "COUNT(*)",
            "desc": "Đếm toàn bộ số bản ghi thỏa mãn điều kiện FROM/WHERE."
          },
          {
            "token": "COUNT(DISTINCT ma_lop)",
            "desc": "Đếm số lượng mã lớp khác nhau đang có học sinh."
          },
          {
            "token": "ROUND(AVG(diem_tb), 2)",
            "desc": "Tính trung bình cộng cột điểm và làm tròn đến 2 chữ số thập phân."
          }
        ],
        "example": {
          "desc": "Thống kê số học sinh, số lớp và điểm trung bình toàn trường:",
          "sql": "SELECT COUNT(*) AS tong_hs, COUNT(DISTINCT ma_lop) AS so_lop, ROUND(AVG(diem_tb), 2) AS diem_tb_chung FROM hoc_sinh;"
        },
        "expectedOutput": {
          "cols": [
            "tong_hs",
            "so_lop",
            "diem_tb_chung"
          ],
          "rows": [
            [
              12,
              4,
              8.21
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab chọn CSDL Quản lý học sinh và chạy truy vấn mẫu.",
          "Thử tính tổng tiền đơn hàng trên CSDL Quản lý bán hàng: `SELECT SUM(so_luong * don_gia_ban) AS doanh_thu FROM chi_tiet_don;`.",
          "So sánh `COUNT(*)` với `COUNT(ngay_tra)` trên bảng `phieu_muon` của CSDL Thư viện để thấy rõ ảnh hưởng của `NULL`."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Đếm và tính tổng cơ bản",
          "task": "Trên CSDL Quản lý bán hàng, tính tổng số đơn hàng và tổng tiền giảm giá (nếu có) hoặc tổng số lượng sản phẩm đã bán trong bảng `chi_tiet_don`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Ảnh hưởng của NULL lên AVG",
          "task": "Trên CSDL Thư viện, đếm tổng số phiếu mượn (`COUNT(*)`), số phiếu đã trả (`COUNT(ngay_tra)`) và số sách độc lập đã được mượn (`COUNT(DISTINCT ma_sach)`)."
        },
        "commonErrors": [
          {
            "err": "Đặt hàm tổng hợp `SUM()` hoặc `AVG()` trực tiếp trong mệnh đề `WHERE` (ví dụ `WHERE diem_tb > AVG(diem_tb)`).",
            "fix": "WHERE lọc từng dòng trước khi tổng hợp nên cấm dùng hàm tổng hợp trực tiếp; phải dùng Subquery `WHERE diem_tb > (SELECT AVG(diem_tb) FROM hoc_sinh)` hoặc `HAVING`."
          },
          {
            "err": "Nhầm tưởng `AVG(cot)` chia cho tổng số dòng của bảng khi cột có chứa `NULL`.",
            "fix": "`AVG` bỏ qua `NULL` ở cả tử số lẫn mẫu số; nếu muốn tính `NULL` là 0 hãy bọc `COALESCE(cot, 0)`."
          }
        ],
        "quiz": [
          {
            "q": "Sự khác nhau chính giữa `COUNT(*)` và `COUNT(email)` là gì?",
            "opts": [
              "COUNT(*) đếm mọi dòng kể cả NULL; COUNT(email) chỉ đếm các dòng có email khác NULL",
              "COUNT(*) chỉ đếm cột số",
              "COUNT(email) luôn lớn hơn COUNT(*)",
              "Hai cách viết cho kết quả giống hệt mọi trường hợp"
            ],
            "ans": 0,
            "exp": "COUNT(cot) bỏ qua mọi bản ghi có giá trị NULL ở cột đó."
          },
          {
            "q": "Một cột `thuong` có 4 dòng với các giá trị: `100, 200, NULL, 300`. Kết quả của `AVG(thuong)` là bao nhiêu?",
            "opts": [
              "200 (tính bằng (100+200+300) / 3)",
              "150 (tính bằng 600 / 4)",
              "NULL",
              "Báo lỗi chia cho NULL"
            ],
            "ans": 0,
            "exp": "AVG tự động bỏ qua dòng NULL nên mẫu số là 3 chứ không phải 4."
          },
          {
            "q": "Để đếm xem có bao nhiêu khách hàng KHÁC NHAU đã từng đặt hàng trong bảng `don_hang`, ta viết thế nào?",
            "opts": [
              "SELECT COUNT(DISTINCT ma_kh) FROM don_hang;",
              "SELECT DISTINCT COUNT(ma_kh) FROM don_hang;",
              "SELECT SUM(DISTINCT ma_kh) FROM don_hang;",
              "SELECT COUNT(*) FROM don_hang;"
            ],
            "ans": 0,
            "exp": "COUNT(DISTINCT cot) đếm số giá trị duy nhất khác NULL."
          },
          {
            "q": "Nếu điều kiện `WHERE` không khớp bất kỳ dòng nào, `COUNT(*)` và `SUM(so_luong)` lần lượt trả về gì?",
            "opts": [
              "COUNT(*) trả về 0; SUM(so_luong) trả về NULL",
              "Cả hai đều trả về 0",
              "Cả hai đều trả về NULL",
              "Báo lỗi thực thi"
            ],
            "ans": 0,
            "exp": "COUNT luôn trả số nguyên (0 nếu rỗng), còn SUM/AVG trả NULL trên tập rỗng."
          },
          {
            "q": "Muốn biến kết quả `NULL` của `SUM(so_luong)` trên tập rỗng thành số `0`, ta dùng hàm nào?",
            "opts": [
              "COALESCE(SUM(so_luong), 0)",
              "NOTNULL(SUM(so_luong))",
              "ZERO(SUM(so_luong))",
              "TRIM(SUM(so_luong))"
            ],
            "ans": 0,
            "exp": "COALESCE trả về giá trị đầu tiên khác NULL trong danh sách tham số."
          },
          {
            "q": "Biểu thức nào tính ĐÚNG tổng doanh thu của toàn bộ bảng `chi_tiet_don`?",
            "opts": [
              "SELECT SUM(so_luong * don_gia_ban) FROM chi_tiet_don;",
              "SELECT SUM(so_luong) * SUM(don_gia_ban) FROM chi_tiet_don;",
              "SELECT COUNT(so_luong * don_gia_ban) FROM chi_tiet_don;",
              "SELECT AVG(so_luong * don_gia_ban) FROM chi_tiet_don;"
            ],
            "ans": 0,
            "exp": "Phải nhân từng dòng trước rồi mới cộng tổng; SUM(a)*SUM(b) sai hoàn toàn về toán học."
          },
          {
            "q": "Vì sao câu lệnh `SELECT ho_ten FROM hoc_sinh WHERE diem_tb > AVG(diem_tb);` bị báo lỗi?",
            "opts": [
              "Không được dùng hàm tổng hợp trực tiếp trong mệnh đề WHERE",
              "Thiếu dấu phẩy sau ho_ten",
              "AVG không chạy được trên số thực",
              "Thiếu từ khóa DISTINCT"
            ],
            "ans": 0,
            "exp": "Dùng truy vấn con: WHERE diem_tb > (SELECT AVG(diem_tb) FROM hoc_sinh)."
          },
          {
            "q": "Để đếm số học sinh có điểm từ 8.0 trở lên mà không cần viết mệnh đề WHERE, mẹo dùng `SUM(CASE WHEN ...)` viết thế nào?",
            "opts": [
              "SELECT SUM(CASE WHEN diem_tb >= 8.0 THEN 1 ELSE 0 END) FROM hoc_sinh;",
              "SELECT COUNT(diem_tb >= 8.0) FROM hoc_sinh;",
              "SELECT AVG(diem_tb >= 8.0) FROM hoc_sinh;",
              "SELECT SUM(diem_tb >= 8.0 THEN 1) FROM hoc_sinh;"
            ],
            "ans": 0,
            "exp": "Tổng có điều kiện SUM(CASE WHEN ... THEN 1 ELSE 0 END) tương thích chuẩn mọi DBMS."
          },
          {
            "q": "Khi dùng `AVG(COALESCE(thuong, 0))` trên dữ liệu `[100, 200, NULL, 300]`, kết quả là bao nhiêu?",
            "opts": [
              "150",
              "200",
              "300",
              "NULL"
            ],
            "ans": 0,
            "exp": "NULL được đổi thành 0 nên tổng 600 chia cho 4 dòng = 150."
          },
          {
            "q": "Hàm `ROUND(AVG(diem_tb), 2)` thực hiện chức năng gì?",
            "opts": [
              "Làm tròn điểm trung bình cộng đến 2 chữ số sau dấu thập phân",
              "Chuyển điểm trung bình sang phần trăm",
              "Chỉ lấy phần nguyên của điểm trung bình",
              "Xóa các dòng có điểm lẻ"
            ],
            "ans": 0,
            "exp": "ROUND(giá_trị, số_chữ_số) chuẩn hóa số thập phân cho báo cáo."
          }
        ],
        "summary": "COUNT, SUM, AVG là 3 trụ cột thống kê trong SQL; luôn lưu ý cơ chế bỏ qua NULL của COUNT(cot), SUM và AVG."
      },
      {
        "id": 22,
        "title": "Bài 22. MIN, MAX và các hàm toán học",
        "simId": "sim-select",
        "dbId": "sales",
        "objectives": [
          "Sử dụng `MIN()` và `MAX()` trên dữ liệu số, chuỗi văn bản và ngày tháng.",
          "Áp dụng các hàm toán học phổ biến: `ABS`, `ROUND`, `CEIL/FLOOR`, toán tử chia lấy dư `%` và phép chia số nguyên vs số thực.",
          "Nhận biết sự khác biệt các hàm toán học mở rộng giữa SQLite, MySQL và PostgreSQL."
        ],
        "coreTheory": [
          "`MIN(cot)` và `MAX(cot)` không chỉ làm việc trên số (giá thấp nhất/cao nhất, điểm thấp nhất/cao nhất) mà còn hoạt động rất tốt trên **ngày tháng** (`MIN(ngay_dat)` tìm đơn đầu tiên, `MAX(ngay_dat)` tìm đơn mới nhất) và **chuỗi** (theo thứ tự từ điển A–Z). Cả hai đều tự động bỏ qua `NULL`.",
          "Các hàm toán học tiêu chuẩn gồm `ABS(x)` (giá trị tuyệt đối), `ROUND(x, n)` (làm tròn đến n chữ số thập phân), phép chia lấy dư `a % b` (hoặc `MOD(a, b)`), cùng phép tính số học `+, -, *, /`.",
          "Lưu ý cực kỳ quan trọng về **phép chia nguyên**: trong SQLite và PostgreSQL, `5 / 2` cho kết quả là `2` (bỏ phần thập phân!), muốn chia ra số thực `2.5` phải viết `5.0 / 2` hoặc `CAST(a AS REAL) / b` (trong MySQL `5 / 2` mặc định ra `2.5000`)."
        ],
        "syntax": "SELECT\n  MIN(don_gia) AS gia_thap_nhat,\n  MAX(don_gia) AS gia_cao_nhat,\n  MAX(don_gia) - MIN(don_gia) AS bien_do_gia,\n  ROUND(AVG(don_gia) / 1000000.0, 2) AS gia_tb_trieu\nFROM san_pham;",
        "dialectNotes": [
          "SQLite 3.35+ (bao gồm SQL Lab): Hỗ trợ `ABS`, `ROUND`, `MIN`, `MAX`, phép `%`; chia nguyên `5 / 2 = 2`, chia thực dùng `* 1.0`.",
          "MySQL: Hỗ trợ đầy đủ `CEIL()`, `FLOOR()`, `POWER()`, `SQRT()`, `MOD()`; `5 / 2 = 2.5000` (dùng `DIV` để chia nguyên).",
          "PostgreSQL: Hỗ trợ `CEIL()`, `FLOOR()`, `TRUNC()`, `POWER()`, `SQRT()`; `5 / 2 = 2` (giống SQLite, cần `::NUMERIC` hoặc `* 1.0`)."
        ],
        "parts": [
          {
            "token": "MIN(don_gia), MAX(don_gia)",
            "desc": "Tìm đơn giá nhỏ nhất và lớn nhất toàn bảng."
          },
          {
            "token": "MAX(don_gia) - MIN(don_gia)",
            "desc": "Tính khoảng chênh lệch (biên độ) giữa giá cao nhất và thấp nhất."
          },
          {
            "token": "/ 1000000.0",
            "desc": "Chia cho số thực có `.0` để tránh bị cắt phần thập phân."
          }
        ],
        "example": {
          "desc": "Phân tích biên độ giá sản phẩm trong CSDL Quản lý bán hàng:",
          "sql": "SELECT MIN(don_gia) AS gia_min, MAX(don_gia) AS gia_max, MAX(don_gia) - MIN(don_gia) AS chenh_lech FROM san_pham;"
        },
        "expectedOutput": {
          "cols": [
            "gia_min",
            "gia_max",
            "chenh_lech"
          ],
          "rows": [
            [
              280000,
              15500000,
              15220000
            ]
          ]
        },
        "steps": [
          "Chạy ví dụ trên CSDL Quản lý bán hàng trong SQL Lab.",
          "Thử `SELECT 5 / 2 AS chia_nguyen, 5.0 / 2 AS chia_thuc;` để kiểm chứng sự khác biệt phép chia.",
          "Thử tìm ngày đặt hàng sớm nhất và muộn nhất trên bảng `don_hang` bằng `MIN(ngay_dat)` và `MAX(ngay_dat)`."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Tìm điểm cao nhất và thấp nhất",
          "task": "Trên CSDL Quản lý học sinh, hiển thị `MIN(diem_tb)`, `MAX(diem_tb)` và độ chênh lệch giữa hai mức điểm đó."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tính tỉ lệ phần trăm chính xác",
          "task": "Trên CSDL Quản lý học sinh, tính phần trăm học sinh đạt điểm >= 8.0 làm tròn 1 chữ số thập phân (chú ý nhân `100.0` để không bị chia nguyên thành 0!)."
        },
        "commonErrors": [
          {
            "err": "Viết `SELECT COUNT(CASE WHEN diem_tb >= 8 THEN 1 END) / COUNT(*) * 100` và nhận về kết quả `0`!",
            "fix": "Số nguyên chia số nguyên lớn hơn ra 0 trong SQLite/PostgreSQL; phải nhân `100.0` trước khi chia: `ROUND(100.0 * SUM(CASE WHEN diem_tb >= 8 THEN 1 ELSE 0 END) / COUNT(*), 1)`."
          },
          {
            "err": "Viết `SELECT ten_sp, MAX(don_gia) FROM san_pham;` trên MySQL/PostgreSQL bị báo lỗi không hợp chuẩn.",
            "fix": "Để lấy đầy đủ thông tin sản phẩm đắt nhất, dùng `WHERE don_gia = (SELECT MAX(don_gia) FROM san_pham)` hoặc `ORDER BY don_gia DESC LIMIT 1`."
          }
        ],
        "quiz": [
          {
            "q": "Trong SQLite và PostgreSQL, biểu thức `SELECT 7 / 2;` trả về kết quả nào?",
            "opts": [
              "3 (phép chia lấy phần nguyên)",
              "3.5",
              "4",
              "Báo lỗi"
            ],
            "ans": 0,
            "exp": "Hai toán hạng đều là số nguyên sẽ thực hiện phép chia nguyên trong SQLite và PostgreSQL."
          },
          {
            "q": "Để phép chia `so_dat / tong_so` luôn cho kết quả số thực chính xác ở mọi hệ quản trị SQL, cách viết an toàn nhất là gì?",
            "opts": [
              "CAST(so_dat AS REAL) / tong_so hoặc (so_dat * 1.0) / tong_so",
              "so_dat / tong_so",
              "ABS(so_dat / tong_so)",
              "MIN(so_dat / tong_so)"
            ],
            "ans": 0,
            "exp": "Chuyển ít nhất một toán hạng sang số thực đảm bảo chia thực ở mọi DBMS."
          },
          {
            "q": "Hàm `MAX(ngay_dat)` trên cột lưu ngày chuẩn `YYYY-MM-DD` trả về điều gì?",
            "opts": [
              "Ngày đặt hàng gần đây nhất (muộn nhất)",
              "Ngày đặt hàng xa nhất trong quá khứ",
              "Tổng số ngày",
              "Báo lỗi vì không phải kiểu số"
            ],
            "ans": 0,
            "exp": "Chuẩn ISO YYYY-MM-DD cho phép MIN/MAX xác định chính xác ngày sớm nhất và muộn nhất."
          },
          {
            "q": "Kết quả của `ABS(-15.5)` là gì?",
            "opts": [
              "15.5",
              "-15.5",
              "15",
              "16"
            ],
            "ans": 0,
            "exp": "ABS trả về trị tuyệt đối không âm của một số."
          },
          {
            "q": "Kết quả của `ROUND(8.567, 1)` là bao nhiêu?",
            "opts": [
              "8.6",
              "8.5",
              "8.57",
              "9"
            ],
            "ans": 0,
            "exp": "Làm tròn đến 1 chữ số thập phân: 8.567 → 8.6."
          },
          {
            "q": "Toán tử `%` trong `SELECT ma_hs FROM hoc_sinh WHERE ma_hs % 2 = 0;` dùng để làm gì?",
            "opts": [
              "Chia lấy phần dư để lọc các mã học sinh là số chẵn",
              "Tính phần trăm",
              "Tìm chuỗi giống LIKE",
              "Chia lấy phần nguyên"
            ],
            "ans": 0,
            "exp": "Phép modulo `%` trả phần dư của phép chia nguyên."
          },
          {
            "q": "Nếu một cột chứa toàn giá trị `NULL`, kết quả của `MIN(cot)` và `MAX(cot)` là gì?",
            "opts": [
              "Đều trả về NULL",
              "Trả về 0",
              "Trả về chuỗi rỗng",
              "Báo lỗi chia cho 0"
            ],
            "ans": 0,
            "exp": "Trên tập không có giá trị khác NULL, MIN và MAX trả về NULL."
          },
          {
            "q": "Cách viết chuẩn ANSI SQL để lấy tên sản phẩm có giá thấp nhất là gì?",
            "opts": [
              "SELECT ten_sp, don_gia FROM san_pham WHERE don_gia = (SELECT MIN(don_gia) FROM san_pham);",
              "SELECT ten_sp FROM san_pham WHERE don_gia = MIN(don_gia);",
              "SELECT MIN(ten_sp, don_gia) FROM san_pham;",
              "SELECT ten_sp FROM san_pham HAVING MIN(don_gia);"
            ],
            "ans": 0,
            "exp": "Subquery trả giá trị MIN vô hướng để so sánh trong WHERE, xử lý được cả trường hợp nhiều sản phẩm đồng giá thấp nhất."
          },
          {
            "q": "Khác biệt về phép chia `5 / 2` giữa MySQL và PostgreSQL là gì?",
            "opts": [
              "MySQL mặc định trả số thực 2.5000, còn PostgreSQL trả số nguyên 2",
              "Cả hai đều trả 2",
              "Cả hai đều trả 2.5",
              "MySQL báo lỗi"
            ],
            "ans": 0,
            "exp": "MySQL dùng `/` cho chia thực và `DIV` cho chia nguyên; PostgreSQL và SQLite dùng `/` chia nguyên khi hai vế là INT."
          },
          {
            "q": "Biểu thức `MAX(diem_tb) - MIN(diem_tb)` trong báo cáo lớp học mang ý nghĩa thống kê nào?",
            "opts": [
              "Khoảng biến thiên (biên độ chênh lệch) giữa học sinh điểm cao nhất và thấp nhất",
              "Điểm trung bình của lớp",
              "Tổng điểm cả lớp",
              "Số lượng học sinh của lớp"
            ],
            "ans": 0,
            "exp": "Biên độ = Giá trị lớn nhất trừ Giá trị nhỏ nhất."
          }
        ],
        "summary": "MIN/MAX làm việc trên số, ngày và chuỗi; khi tính tỉ lệ phần trăm trên SQLite/PostgreSQL luôn nhớ ép kiểu số thực bằng `* 1.0` hoặc `100.0`."
      },
      {
        "id": 23,
        "title": "Bài 23. Các hàm xử lý chuỗi",
        "simId": "sim-select",
        "dbId": "school",
        "objectives": [
          "Áp dụng các hàm biến đổi chuỗi thiết yếu: `UPPER`, `LOWER`, `LENGTH`, `TRIM`, `SUBSTR/SUBSTRING`, `REPLACE`, `INSTR`.",
          "Nối chuỗi an toàn bằng toán tử `||` (chuẩn SQL, SQLite, PostgreSQL) và phân biệt với hàm `CONCAT()` của MySQL.",
          "Chuẩn hóa dữ liệu đầu vào bị thừa khoảng trắng hoặc sai định dạng hoa–thường."
        ],
        "coreTheory": [
          "Dữ liệu thực tế thường lộn xộn: tên bị thừa dấu cách, email viết lẫn chữ HOA và thường, mã sản phẩm cần tách lấy 2 ký tự đầu. SQL cung cấp bộ hàm chuỗi mạnh mẽ: `UPPER(s)` / `LOWER(s)` đổi chữ hoa/thường, `TRIM(s)` cắt khoảng trắng thừa ở hai đầu (`LTRIM` bên trái, `RTRIM` bên phải), `LENGTH(s)` đếm độ dài chuỗi.",
          "`SUBSTR(s, vi_tri_bat_dau, do_dai)` (hay `SUBSTRING` trong MySQL/PostgreSQL) cắt chuỗi con với **chỉ số bắt đầu từ 1** (KHÁC với Python/JavaScript bắt đầu từ 0!). `REPLACE(s, cu, moi)` thay thế toàn bộ chuỗi con trùng khớp.",
          "Nối chuỗi là điểm khác biệt nổi tiếng giữa các hệ quản trị: SQL chuẩn, **SQLite** và **PostgreSQL** dùng toán tử `||` (ví dụ `ho_ten || ' (' || ma_lop || ')'`), trong khi **MySQL** mặc định dùng hàm `CONCAT(a, b, c)` (vì `||` trong MySQL mặc định là toán tử logic OR!)."
        ],
        "syntax": "SELECT\n  ho_ten,\n  UPPER(ma_lop) AS lop_hoa,\n  LENGTH(ho_ten) AS do_dai_ten,\n  ho_ten || ' - ' || ma_lop AS nhan_hien_thi,\n  REPLACE(ma_lop, '10', 'K10-') AS ma_khoa\nFROM hoc_sinh\nLIMIT 5;",
        "dialectNotes": [
          "SQLite: Nối chuỗi bằng `||`; cắt chuỗi bằng `SUBSTR(s, pos, len)`; tìm vị trí bằng `INSTR(s, sub)`. Lưu ý `UPPER/LOWER` chuẩn SQLite chỉ xử lý ASCII (chữ có dấu tiếng Việt giữ nguyên).",
          "MySQL: Nối chuỗi bằng `CONCAT(a, b)`; hỗ trợ `SUBSTRING()`, `LEFT()`, `RIGHT()`, `CHAR_LENGTH()` (đếm đúng số ký tự UTF-8 tiếng Việt).",
          "PostgreSQL: Nối chuỗi bằng `||` hoặc `CONCAT()` (bỏ qua NULL); hỗ trợ đầy đủ Unicode cho `UPPER/LOWER` tiếng Việt."
        ],
        "parts": [
          {
            "token": "ho_ten || ' - ' || ma_lop",
            "desc": "Nối 3 đoạn chuỗi thành một nhãn hiển thị hoàn chỉnh (SQLite & PostgreSQL)."
          },
          {
            "token": "LENGTH(ho_ten)",
            "desc": "Đếm số ký tự của chuỗi."
          },
          {
            "token": "REPLACE(ma_lop, '10', 'K10-')",
            "desc": "Thay thế chuỗi con \"10\" bằng \"K10-\"."
          }
        ],
        "example": {
          "desc": "Chuẩn hóa nhãn hiển thị và trích xuất mã khối từ mã lớp trong CSDL Quản lý học sinh:",
          "sql": "SELECT ho_ten || ' (' || ma_lop || ')' AS thong_tin, SUBSTR(ma_lop, 1, 2) AS khoi, LENGTH(ho_ten) AS so_ky_tu FROM hoc_sinh LIMIT 4;"
        },
        "expectedOutput": {
          "cols": [
            "thong_tin",
            "khoi",
            "so_ky_tu"
          ],
          "rows": [
            [
              "Trần Văn An (10A1)",
              "10",
              11
            ],
            [
              "Nguyễn Thị Bình (10A1)",
              "10",
              15
            ],
            [
              "Lê Hoàng Cường (10A1)",
              "10",
              14
            ],
            [
              "Phạm Minh Dung (10A2)",
              "10",
              14
            ]
          ]
        },
        "steps": [
          "Chạy ví dụ trên SQL Lab để quan sát cách `SUBSTR(ma_lop, 1, 2)` tách chính xác mã khối (\"10\", \"11\", \"12\").",
          "Thử nối chuỗi với `NULL`: `SELECT 'Xin chào ' || NULL;` → nhận thấy kết quả trở thành `NULL`! Sau đó bọc `COALESCE(NULL, '')` để khắc phục.",
          "Dùng `TRIM('   SQL Lab   ')` và `REPLACE('090-123-456', '-', '')` để làm sạch dữ liệu."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Tách khối lớp và nối chuỗi",
          "task": "Trên CSDL Quản lý học sinh, hiển thị chuỗi dạng `ma_lop || \": \" || ho_ten` và cột `khoi` gồm 2 ký tự đầu của `ma_lop`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Trích xuất tên miền email",
          "task": "Trên CSDL Quản lý nhân viên (`hr`), dùng `SUBSTR` kết hợp `INSTR` để trích xuất phần tên miền đứng sau ký tự `@` (hoặc tạo mã định danh viết tắt từ họ tên và phòng ban)."
        },
        "commonErrors": [
          {
            "err": "Đếm vị trí `SUBSTR(s, 0, 2)` theo thói quen mảng lập trình bắt đầu từ 0.",
            "fix": "Trong SQL, ký tự đầu tiên luôn có chỉ số là **1** (`SUBSTR('10A1', 1, 2)` trả về `'10'`)."
          },
          {
            "err": "Nối chuỗi với cột chứa `NULL` bằng `||` khiến toàn bộ chuỗi kết quả bị biến thành `NULL`!",
            "fix": "Luôn bọc cột có thể rỗng bằng `COALESCE(cot, '')` trước khi nối bằng `||`."
          }
        ],
        "quiz": [
          {
            "q": "Trong SQL, vị trí ký tự ĐẦU TIÊN của chuỗi khi dùng `SUBSTR(s, pos, len)` được đánh số là mấy?",
            "opts": [
              "1",
              "0",
              "-1",
              "Tùy độ dài chuỗi"
            ],
            "ans": 0,
            "exp": "Khác với Python/JS (đánh số từ 0), SQL chuẩn đánh chỉ số ký tự chuỗi bắt đầu từ 1."
          },
          {
            "q": "Kết quả của `SUBSTR('CODEHUB', 1, 4)` là gì?",
            "opts": [
              "'CODE'",
              "'ODEH'",
              "'COD'",
              "'EHUB'"
            ],
            "ans": 0,
            "exp": "Bắt đầu từ ký tự thứ 1 (C) và lấy 4 ký tự → CODE."
          },
          {
            "q": "Toán tử nối chuỗi chuẩn trong SQLite và PostgreSQL là gì?",
            "opts": [
              "|| (hai dấu gạch đứng)",
              "+ (dấu cộng)",
              "& (dấu và)",
              ":: (hai dấu hai chấm)"
            ],
            "ans": 0,
            "exp": "Chuẩn SQL, SQLite và PostgreSQL dùng `||` để nối chuỗi."
          },
          {
            "q": "Trong MySQL mặc định, hàm nào được khuyến nghị để nối nhiều chuỗi lại với nhau?",
            "opts": [
              "CONCAT(s1, s2, ...)",
              "JOIN_STR(s1, s2)",
              "MERGE(s1, s2)",
              "ADD_TEXT(s1, s2)"
            ],
            "ans": 0,
            "exp": "MySQL mặc định coi `||` là toán tử OR nên dùng `CONCAT()`."
          },
          {
            "q": "Kết quả của biểu thức `'Học sinh: ' || NULL` trong SQLite và PostgreSQL là gì?",
            "opts": [
              "NULL",
              "'Học sinh: '",
              "'Học sinh: NULL'",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Mọi phép nối với NULL bằng `||` đều lan truyền thành NULL; cần dùng COALESCE."
          },
          {
            "q": "Hàm `TRIM('   SQL   ')` trả về chuỗi nào?",
            "opts": [
              "'SQL'",
              "'SQL   '",
              "'   SQL'",
              "'S Q L'"
            ],
            "ans": 0,
            "exp": "TRIM cắt bỏ các khoảng trắng thừa ở cả đầu và cuối chuỗi."
          },
          {
            "q": "Kết quả của `REPLACE('10A1', 'A', 'B')` là gì?",
            "opts": [
              "'10B1'",
              "'10A1B'",
              "'B101'",
              "'101'"
            ],
            "ans": 0,
            "exp": "REPLACE thay mọi xuất hiện của chuỗi con thứ hai bằng chuỗi con thứ ba."
          },
          {
            "q": "Hàm `INSTR('hocvien@codehub.vn', '@')` trong SQLite trả về giá trị nào?",
            "opts": [
              "8 (vị trí ký tự @ tính từ 1)",
              "7",
              "0",
              "'@'"
            ],
            "ans": 0,
            "exp": "Chuỗi \"hocvien\" có 7 ký tự nên \"@\" nằm ở vị trí thứ 8."
          },
          {
            "q": "Tại sao khi tìm kiếm email không phân biệt chữ hoa–thường nên chuẩn hóa bằng `LOWER(email) = LOWER('An@Mail.com')`?",
            "opts": [
              "Đảm bảo khớp chính xác dù người dùng gõ chữ hoa hay thường trên mọi hệ quản trị",
              "Để email ngắn hơn",
              "Để xóa ký tự @",
              "Vì SQL cấm dùng chữ in hoa trong email"
            ],
            "ans": 0,
            "exp": "Chuẩn hóa về chữ thường đảm bảo so sánh nhất quán giữa các DBMS."
          },
          {
            "q": "Để đếm số ký tự tiếng Việt UTF-8 chính xác trong MySQL (tránh đếm nhầm theo số byte), ta nên dùng hàm nào?",
            "opts": [
              "CHAR_LENGTH(s)",
              "BYTE_COUNT(s)",
              "SIZE(s)",
              "WIDTH(s)"
            ],
            "ans": 0,
            "exp": "Trong MySQL, LENGTH() đếm theo byte còn CHAR_LENGTH() đếm theo số ký tự thực tế."
          }
        ],
        "summary": "Hàm chuỗi (UPPER, LOWER, TRIM, SUBSTR, REPLACE, || / CONCAT) giúp làm sạch, trích xuất và định dạng văn bản trực tiếp trong truy vấn."
      },
      {
        "id": 24,
        "title": "Bài 24. Các hàm xử lý ngày tháng và thời gian",
        "simId": "sim-analytics",
        "dbId": "sales",
        "objectives": [
          "Hiểu tầm quan trọng của định dạng ngày chuẩn ISO-8601 (`YYYY-MM-DD`) trong lưu trữ, so sánh và sắp xếp.",
          "Sử dụng thành thạo `DATE()`, `DATETIME()`, `STRFTIME()` và `JULIANDAY()` trong SQLite (SQL Lab).",
          "Nắm được các hàm ngày tháng tương đương trong MySQL (`YEAR`, `MONTH`, `DATEDIFF`, `DATE_ADD`) và PostgreSQL (`EXTRACT`, `DATE_TRUNC`, `INTERVAL`)."
        ],
        "coreTheory": [
          "Lưu ngày tháng theo chuẩn **ISO-8601 (`YYYY-MM-DD` hoặc `YYYY-MM-DD HH:MM:SS`)** là nguyên tắc vàng vì thứ tự bảng chữ cái trùng khớp hoàn toàn với thứ tự thời gian — bạn có thể so sánh `ngay_dat >= '2026-01-01'` hoặc dùng `BETWEEN` cực kỳ chính xác!",
          "Mỗi hệ quản trị có bộ hàm ngày tháng đặc trưng riêng: trong **SQLite (SQL Lab)**, hàm đa năng nhất là `STRFTIME('%Y', ngay)` (lấy năm), `STRFTIME('%Y-%m', ngay)` (lấy năm-tháng), `DATE(ngay, '+7 days')` (cộng ngày) và `CAST(JULIANDAY(d2) - JULIANDAY(d1) AS INTEGER)` (tính số ngày chênh lệch).",
          "Trong **MySQL**, ta dùng `YEAR(d)`, `MONTH(d)`, `DATEDIFF(d2, d1)`, `DATE_ADD(d, INTERVAL 7 DAY)`. Trong **PostgreSQL**, ta dùng `EXTRACT(YEAR FROM d)`, `DATE_TRUNC('month', d)` và phép cộng trực tiếp `d + INTERVAL '7 days'`."
        ],
        "syntax": "-- SQLite (SQL Lab): Trích năm, tháng và tính số ngày thuê phòng\nSELECT\n  ma_dat,\n  STRFTIME('%Y-%m', ngay_nhan) AS thang,\n  CAST(JULIANDAY(ngay_tra) - JULIANDAY(ngay_nhan) AS INTEGER) AS so_dem\nFROM dat_phong;",
        "dialectNotes": [
          "SQLite: `STRFTIME('%Y-%m', cot)`, `DATE('now')`, `DATE(cot, '+7 days')`, `JULIANDAY(d2) - JULIANDAY(d1)`.",
          "MySQL: `YEAR(cot)`, `MONTH(cot)`, `CURDATE()`, `DATE_ADD(cot, INTERVAL 7 DAY)`, `DATEDIFF(d2, d1)`.",
          "PostgreSQL: `EXTRACT(YEAR FROM cot)`, `CURRENT_DATE`, `cot + INTERVAL '7 days'`, `(d2 - d1)`."
        ],
        "parts": [
          {
            "token": "STRFTIME('%Y-%m', ngay_nhan)",
            "desc": "Trích xuất định dạng Năm-Tháng (ví dụ \"2026-03\") để nhóm báo cáo theo tháng."
          },
          {
            "token": "JULIANDAY(d2) - JULIANDAY(d1)",
            "desc": "Tính chính xác số ngày chênh lệch giữa hai mốc ngày trong SQLite."
          },
          {
            "token": "CAST(... AS INTEGER)",
            "desc": "Ép kết quả số ngày sang số nguyên gọn gàng."
          }
        ],
        "example": {
          "desc": "Tính số đêm lưu trú của các đơn đặt phòng trong CSDL Quản lý khách sạn:",
          "sql": "SELECT ma_dat, ngay_nhan, ngay_tra, CAST(JULIANDAY(ngay_tra) - JULIANDAY(ngay_nhan) AS INTEGER) AS so_dem FROM dat_phong ORDER BY ma_dat LIMIT 5;"
        },
        "expectedOutput": {
          "cols": [
            "ma_dat",
            "ngay_nhan",
            "ngay_tra",
            "so_dem"
          ],
          "rows": [
            [
              1,
              "2026-02-10",
              "2026-02-13",
              3
            ],
            [
              2,
              "2026-02-14",
              "2026-02-16",
              2
            ],
            [
              3,
              "2026-03-01",
              "2026-03-05",
              4
            ],
            [
              4,
              "2026-03-10",
              "2026-03-12",
              2
            ],
            [
              5,
              "2026-03-15",
              "2026-03-19",
              4
            ]
          ]
        },
        "steps": [
          "Chọn CSDL mẫu \"7. Quản lý khách sạn\" trong SQL Lab và chạy ví dụ tính số đêm lưu trú.",
          "Thử thống kê số đơn hàng theo từng tháng trên CSDL Bán hàng bằng `STRFTIME('%Y-%m', ngay_dat)`.",
          "Chạy `SELECT DATE('now') AS hom_nay, DATE('now', '+30 days') AS sau_30_ngay;` để xem cách cộng ngày."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Trích xuất tháng đặt hàng",
          "task": "Trên CSDL Quản lý bán hàng, liệt kê `ma_don`, `ngay_dat` và cột `thang` có định dạng `YYYY-MM` bằng `STRFTIME`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tính số ngày mượn sách",
          "task": "Trên CSDL Thư viện, với các phiếu đã trả (`ngay_tra IS NOT NULL`), tính số ngày mượn thực tế bằng `JULIANDAY(ngay_tra) - JULIANDAY(ngay_muon)`."
        },
        "commonErrors": [
          {
            "err": "Lưu ngày kiểu Việt Nam `'25/03/2026'` rồi so sánh `ngay > '05/04/2026'` → sai hoàn toàn!",
            "fix": "Chuỗi `'25/...'` lớn hơn `'05/...'` theo thứ tự chữ cái! Luôn lưu chuẩn ISO `'2026-03-25'`."
          },
          {
            "err": "Dùng hàm `YEAR(ngay)` hoặc `DATEDIFF(d2, d1)` của MySQL trong SQLite (SQL Lab) dẫn đến lỗi `no such function`.",
            "fix": "Trong SQLite thay `YEAR(d)` bằng `STRFTIME('%Y', d)` và thay `DATEDIFF(d2, d1)` bằng `CAST(JULIANDAY(d2) - JULIANDAY(d1) AS INTEGER)`."
          }
        ],
        "quiz": [
          {
            "q": "Định dạng lưu trữ ngày tháng chuẩn quốc tế ISO-8601 được khuyến nghị cho mọi CSDL là gì?",
            "opts": [
              "YYYY-MM-DD (ví dụ 2026-03-25)",
              "DD/MM/YYYY (ví dụ 25/03/2026)",
              "MM-DD-YY",
              "DD.MM.YYYY"
            ],
            "ans": 0,
            "exp": "ISO-8601 giúp sắp xếp và so sánh chuỗi ngày luôn khớp 100% với thứ tự thời gian."
          },
          {
            "q": "Trong SQLite (SQL Lab), câu lệnh nào trích xuất chuỗi Năm-Tháng dạng `'2026-03'` từ cột `ngay_dat`?",
            "opts": [
              "STRFTIME('%Y-%m', ngay_dat)",
              "YEAR_MONTH(ngay_dat)",
              "FORMAT_DATE(ngay_dat)",
              "MONTH_OF(ngay_dat)"
            ],
            "ans": 0,
            "exp": "STRFTIME với định dạng %Y-%m là cách chuẩn trong SQLite."
          },
          {
            "q": "Trong SQLite, để tính số ngày chênh lệch giữa `ngay_tra` và `ngay_nhan`, ta dùng hàm nào?",
            "opts": [
              "JULIANDAY(ngay_tra) - JULIANDAY(ngay_nhan)",
              "DATEDIFF(ngay_tra, ngay_nhan)",
              "SUB_DATE(ngay_tra, ngay_nhan)",
              "DAYS(ngay_tra - ngay_nhan)"
            ],
            "ans": 0,
            "exp": "JULIANDAY chuyển ngày sang số ngày thiên văn liên tục để trừ chính xác."
          },
          {
            "q": "Trong MySQL, hàm nào tính trực tiếp số ngày chênh lệch giữa hai mốc ngày?",
            "opts": [
              "DATEDIFF(ngay_cuoi, ngay_dau)",
              "JULIANDAY(ngay_cuoi)",
              "STRFTIME(ngay_cuoi)",
              "DIFF_TIME(ngay_cuoi)"
            ],
            "ans": 0,
            "exp": "MySQL cung cấp sẵn hàm DATEDIFF(expr1, expr2)."
          },
          {
            "q": "Trong PostgreSQL, cú pháp chuẩn để lấy Năm từ cột `ngay_dat` là gì?",
            "opts": [
              "EXTRACT(YEAR FROM ngay_dat)",
              "STRFTIME('%Y', ngay_dat)",
              "GETYEAR(ngay_dat)",
              "YEAR_OF(ngay_dat)"
            ],
            "ans": 0,
            "exp": "PostgreSQL dùng chuẩn ANSI `EXTRACT(field FROM source)` hoặc `DATE_PART`."
          },
          {
            "q": "Trong SQLite, biểu thức `DATE('2026-02-28', '+1 day')` trả về giá trị nào?",
            "opts": [
              "'2026-03-01' (vì năm 2026 không phải năm nhuận)",
              "'2026-02-29'",
              "'2026-02-28+1'",
              "Báo lỗi ngày không hợp lệ"
            ],
            "ans": 0,
            "exp": "Bộ máy SQLite xử lý lịch dương và năm nhuận hoàn toàn chính xác."
          },
          {
            "q": "Vì sao lưu ngày dưới dạng chuỗi `'15/01/2026'` rất nguy hiểm khi sắp xếp `ORDER BY ngay`?",
            "opts": [
              "Ngày '15/01/2026' bị xếp sau '02/12/2026' vì so sánh ký tự '1' > '0' theo bảng chữ cái",
              "SQL không lưu được dấu gạch chéo /",
              "Làm tăng gấp đôi dung lượng ổ cứng",
              "Không thể hiển thị lên bảng"
            ],
            "ans": 0,
            "exp": "Định dạng DD/MM/YYYY phá vỡ thứ tự thời gian khi sắp xếp chuỗi."
          },
          {
            "q": "Trong `STRFTIME('%Y-%m-%d', cot)`, chữ `%m` viết thường khác gì `%M` viết hoa?",
            "opts": [
              "%m là Tháng (01–12), còn %M là Phút (00–59)",
              "Hai ký hiệu hoàn toàn giống nhau",
              "%m là Năm, %M là Tháng",
              "%M là Ngày trong tuần"
            ],
            "ans": 0,
            "exp": "Nhầm `%M` (phút) thay vì `%m` (tháng) là lỗi rất hay gặp khi dùng STRFTIME!"
          },
          {
            "q": "Trong PostgreSQL, lệnh `DATE_TRUNC('month', ngay_dat)` dùng để làm gì?",
            "opts": [
              "Làm tròn mốc thời gian về đầu tháng đó (ví dụ 2026-03-19 → 2026-03-01) để nhóm báo cáo theo tháng",
              "Xóa cột tháng khỏi bảng",
              "Chỉ trả về số thứ tự của tháng",
              "Cắt bỏ 1 tháng dữ liệu"
            ],
            "ans": 0,
            "exp": "DATE_TRUNC là công cụ phân tích chuỗi thời gian rất mạnh của PostgreSQL."
          },
          {
            "q": "Để lọc tất cả các đơn hàng phát sinh trong quý 1 năm 2026 bằng điều kiện tối ưu cho Index, nên viết cách nào?",
            "opts": [
              "WHERE ngay_dat >= '2026-01-01' AND ngay_dat < '2026-04-01'",
              "WHERE STRFTIME('%Y', ngay_dat) = '2026' AND STRFTIME('%m', ngay_dat) IN ('01','02','03')",
              "WHERE ngay_dat LIKE '%2026%'",
              "WHERE ngay_dat = 'Q1-2026'"
            ],
            "ans": 0,
            "exp": "So sánh khoảng trực tiếp trên cột ngày (SARGable) giúp DBMS tận dụng được Index thay vì quét toàn bảng."
          }
        ],
        "summary": "Luôn lưu ngày tháng theo chuẩn ISO YYYY-MM-DD và chọn đúng hàm xử lý ngày của hệ quản trị đang dùng (STRFTIME/JULIANDAY trên SQLite, YEAR/DATEDIFF trên MySQL, EXTRACT trên PostgreSQL)."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 6 – Hàm xử lý dữ liệu",
      "questions": [
        {
          "q": "Cột `diem` có 3 giá trị `8, NULL, 10`. Kết quả `COUNT(*)`, `COUNT(diem)` và `AVG(diem)` lần lượt là gì?",
          "opts": [
            "3, 2 và 9.0",
            "3, 3 và 6.0",
            "2, 2 và 9.0",
            "3, 2 và 6.0"
          ],
          "ans": 0,
          "exp": "COUNT(*) đếm cả NULL (=3); COUNT(diem) và AVG(diem) bỏ qua NULL (=2 và (8+10)/2=9.0)."
        },
        {
          "q": "Trong SQLite và PostgreSQL, `SELECT 9 / 4, 9.0 / 4;` trả về hai giá trị nào?",
          "opts": [
            "2 và 2.25",
            "2.25 và 2.25",
            "2 và 2",
            "3 và 2.25"
          ],
          "ans": 0,
          "exp": "Chia hai số nguyên cho kết quả nguyên; chỉ cần một số thực sẽ chia ra số thực."
        },
        {
          "q": "Kết quả của `SUBSTR('SQL_LAB', 5, 3)` là gì?",
          "opts": [
            "'LAB'",
            "'_LA'",
            "'SQL'",
            "'AB'"
          ],
          "ans": 0,
          "exp": "Ký tự thứ 5 là L, lấy 3 ký tự được \"LAB\"."
        },
        {
          "q": "Để trích năm-tháng (dạng `YYYY-MM`) trên SQLite (SQL Lab), ta dùng hàm nào?",
          "opts": [
            "STRFTIME('%Y-%m', ngay)",
            "YEARMONTH(ngay)",
            "FORMAT(ngay)",
            "EXTRACT_YM(ngay)"
          ],
          "ans": 0,
          "exp": "STRFTIME là hàm định dạng thời gian chuẩn của SQLite."
        },
        {
          "q": "Toán tử nối chuỗi `||` của SQLite/PostgreSQL tương ứng với hàm nào trong MySQL?",
          "opts": [
            "CONCAT()",
            "APPEND()",
            "PLUS()",
            "LINK()"
          ],
          "ans": 0,
          "exp": "MySQL dùng CONCAT(a, b, ...) để nối chuỗi an toàn."
        }
      ]
    }
  },
  {
    "id": 7,
    "title": "Chương 7. Thống kê và tổng hợp dữ liệu",
    "desc": "Gom nhóm GROUP BY, lọc nhóm sau tổng hợp HAVING, phân nhánh logic CASE WHEN và lập báo cáo thống kê thực tế.",
    "lessons": [
      {
        "id": 25,
        "title": "Bài 25. GROUP BY – Nhóm dữ liệu",
        "simId": "sim-groupby",
        "dbId": "school",
        "objectives": [
          "Hiểu bản chất cơ chế \"Chia nhóm → Tính tổng hợp trên từng nhóm\" của `GROUP BY`.",
          "Viết truy vấn `GROUP BY` theo 1 cột và nhiều cột kết hợp `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.",
          "Nắm vững quy tắc vàng: mọi cột xuất hiện trong `SELECT` mà không nằm trong hàm tổng hợp đều phải có mặt trong `GROUP BY`."
        ],
        "coreTheory": [
          "Nếu các hàm tổng hợp ở Chương 6 gộp toàn bộ bảng thành 1 dòng duy nhất, thì `GROUP BY` chia bảng thành các **nhóm con (buckets)** theo giá trị giống nhau của một hoặc nhiều cột (ví dụ: theo từng `ma_lop`, từng `nhom_sp`, từng `phong_ban`), sau đó tính riêng `COUNT/SUM/AVG/MIN/MAX` cho TỪNG nhóm!",
          "**Quy tắc vàng của GROUP BY** (bắt buộc trong SQL chuẩn, PostgreSQL và MySQL chế độ `ONLY_FULL_GROUP_BY`): Mọi cột không bọc trong hàm tổng hợp ở mệnh đề `SELECT` BẮT BUỘC phải xuất hiện trong mệnh đề `GROUP BY`. (SQLite tuy không báo lỗi cú pháp nếu vi phạm nhưng sẽ lấy một giá trị bất kỳ trong nhóm, gây sai kết quả nghiêm trọng!).",
          "Bạn có thể nhóm theo nhiều cột (ví dụ `GROUP BY ma_lop, gioi_tinh` để đếm số học sinh Nam và Nữ trong từng lớp). Các giá trị `NULL` cùng một cột sẽ được `GROUP BY` gom vào chung một nhóm `NULL`."
        ],
        "syntax": "SELECT\n  ma_lop,\n  COUNT(*) AS si_so,\n  ROUND(AVG(diem_tb), 2) AS diem_tb_lop,\n  MAX(diem_tb) AS diem_cao_nhat\nFROM hoc_sinh\nGROUP BY ma_lop\nORDER BY diem_tb_lop DESC;",
        "dialectNotes": [
          "SQL chuẩn, PostgreSQL, MySQL (ONLY_FULL_GROUP_BY): Báo lỗi ngay nếu SELECT chứa cột không thuộc GROUP BY hoặc hàm tổng hợp.",
          "SQLite: Cho phép chạy nhưng chọn giá trị tùy ý — bạn LUÔN phải tuân thủ chuẩn liệt kê đủ cột trong GROUP BY để đảm bảo chính xác."
        ],
        "parts": [
          {
            "token": "GROUP BY ma_lop",
            "desc": "Gom tất cả học sinh cùng mã lớp thành một nhóm riêng."
          },
          {
            "token": "COUNT(*) AS si_so",
            "desc": "Đếm số học sinh bên trong từng nhóm lớp."
          },
          {
            "token": "ORDER BY diem_tb_lop DESC",
            "desc": "Sắp xếp các nhóm lớp theo điểm trung bình từ cao xuống thấp."
          }
        ],
        "example": {
          "desc": "Thống kê sĩ số và điểm trung bình theo từng lớp học:",
          "sql": "SELECT ma_lop, COUNT(*) AS si_so, ROUND(AVG(diem_tb), 2) AS diem_tb_lop FROM hoc_sinh GROUP BY ma_lop ORDER BY ma_lop;"
        },
        "expectedOutput": {
          "cols": [
            "ma_lop",
            "si_so",
            "diem_tb_lop"
          ],
          "rows": [
            [
              "10A1",
              3,
              8.27
            ],
            [
              "10A2",
              3,
              7.77
            ],
            [
              "11A1",
              3,
              8.2
            ],
            [
              "12A1",
              3,
              8.6
            ]
          ]
        },
        "steps": [
          "Kéo thả và đổi cột nhóm trên mô phỏng GROUP BY bên dưới để thấy rõ quá trình chia nhóm và tổng hợp.",
          "Mở SQL Lab (CSDL Quản lý học sinh), chạy truy vấn thống kê theo `ma_lop`.",
          "Mở rộng thành `GROUP BY ma_lop, gioi_tinh` để đếm sĩ số Nam/Nữ của mỗi lớp."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Đếm sản phẩm theo nhóm hàng",
          "task": "Trên CSDL Quản lý bán hàng, đếm số sản phẩm và đơn giá trung bình cho từng `nhom_sp` trong bảng `san_pham`."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Thống kê lương theo phòng ban",
          "task": "Trên CSDL Quản lý nhân viên (`hr`), nhóm theo `ma_pb` để tính số nhân viên, tổng lương và lương trung bình của mỗi phòng ban."
        },
        "commonErrors": [
          {
            "err": "Đưa cột `ho_ten` vào `SELECT ma_lop, ho_ten, AVG(diem_tb) FROM hoc_sinh GROUP BY ma_lop;`",
            "fix": "Một lớp có nhiều học sinh nên không thể gắn 1 `ho_ten` đại diện cho cả nhóm; chỉ giữ `ma_lop` và các hàm tổng hợp."
          },
          {
            "err": "Đặt `WHERE` đứng sau `GROUP BY` gây lỗi cú pháp.",
            "fix": "Thứ tự bắt buộc trong SQL là `SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT`."
          }
        ],
        "quiz": [
          {
            "q": "Chức năng chính của mệnh đề `GROUP BY` là gì?",
            "opts": [
              "Gom các bản ghi có cùng giá trị ở cột chỉ định thành từng nhóm để áp dụng các hàm tổng hợp",
              "Sắp xếp dữ liệu từ A đến Z",
              "Xóa các dòng trùng lặp khỏi bảng gốc",
              "Nối hai bảng lại với nhau"
            ],
            "ans": 0,
            "exp": "GROUP BY tạo các nhóm logic để COUNT/SUM/AVG/MIN/MAX tính riêng cho từng nhóm."
          },
          {
            "q": "Câu lệnh nào sau đây tuân thủ ĐÚNG chuẩn SQL cho `GROUP BY`?",
            "opts": [
              "SELECT ma_lop, COUNT(*) FROM hoc_sinh GROUP BY ma_lop;",
              "SELECT ma_lop, ho_ten, COUNT(*) FROM hoc_sinh GROUP BY ma_lop;",
              "SELECT ma_lop, COUNT(*) FROM hoc_sinh;",
              "SELECT * FROM hoc_sinh GROUP BY ma_lop;"
            ],
            "ans": 0,
            "exp": "Mọi cột không nằm trong hàm tổng hợp ở SELECT phải xuất hiện trong GROUP BY."
          },
          {
            "q": "Khi dùng `GROUP BY ma_lop, gioi_tinh` trên 4 lớp (mỗi lớp đều có cả Nam và Nữ), kết quả tối đa có bao nhiêu dòng?",
            "opts": [
              "8 dòng (4 lớp × 2 giới tính)",
              "4 dòng",
              "2 dòng",
              "12 dòng"
            ],
            "ans": 0,
            "exp": "Mỗi tổ hợp duy nhất của (ma_lop, gioi_tinh) tạo thành một nhóm riêng."
          },
          {
            "q": "`GROUP BY` xử lý nhiều bản ghi có cùng giá trị `NULL` ở cột nhóm như thế nào?",
            "opts": [
              "Gom tất cả các dòng có giá trị NULL đó vào chung MỘT nhóm NULL duy nhất",
              "Bỏ qua hết các dòng NULL",
              "Mỗi dòng NULL thành một nhóm riêng",
              "Báo lỗi thực thi"
            ],
            "ans": 0,
            "exp": "Khác với phép `=`, GROUP BY coi tất cả NULL là cùng một nhóm."
          },
          {
            "q": "Thứ tự viết ĐÚNG của các mệnh đề sau trong một câu SELECT là gì?",
            "opts": [
              "FROM → WHERE → GROUP BY → ORDER BY",
              "FROM → GROUP BY → WHERE → ORDER BY",
              "WHERE → FROM → GROUP BY → ORDER BY",
              "FROM → ORDER BY → GROUP BY → WHERE"
            ],
            "ans": 0,
            "exp": "WHERE lọc dòng thô trước khi GROUP BY gom nhóm; ORDER BY sắp xếp kết quả sau cùng."
          },
          {
            "q": "Muốn tính tổng số tiền đã bán cho từng mã sản phẩm trong `chi_tiet_don`, ta viết thế nào?",
            "opts": [
              "SELECT ma_sp, SUM(so_luong * don_gia_ban) FROM chi_tiet_don GROUP BY ma_sp;",
              "SELECT ma_sp, COUNT(so_luong * don_gia_ban) FROM chi_tiet_don;",
              "SELECT SUM(so_luong) FROM chi_tiet_don ORDER BY ma_sp;",
              "SELECT ma_sp, don_gia_ban FROM chi_tiet_don GROUP BY ma_sp;"
            ],
            "ans": 0,
            "exp": "Nhóm theo ma_sp rồi tính SUM(so_luong * don_gia_ban)."
          },
          {
            "q": "Nếu một bảng có 100 dòng và bạn dùng `WHERE ma_lop = '10A1'` lọc còn 25 dòng rồi `GROUP BY gioi_tinh`, tổng của cột `COUNT(*)` trên các nhóm sẽ bằng mấy?",
            "opts": [
              "25",
              "100",
              "2",
              "0"
            ],
            "ans": 0,
            "exp": "WHERE lọc dữ liệu trước khi GROUP BY chia nhóm nên tổng sĩ số các nhóm đúng bằng 25."
          },
          {
            "q": "Trong PostgreSQL, nếu bạn viết `SELECT ma_lop, ho_ten, COUNT(*) FROM hoc_sinh GROUP BY ma_lop;`, điều gì xảy ra?",
            "opts": [
              "Hệ thống báo lỗi vì `ho_ten` không nằm trong GROUP BY hay hàm tổng hợp",
              "Tự động nối tất cả họ tên lại",
              "Chạy bình thường và trả về người đầu tiên",
              "Xóa cột ho_ten"
            ],
            "ans": 0,
            "exp": "PostgreSQL thực thi nghiêm ngặt chuẩn SQL để ngăn kết quả bất định."
          },
          {
            "q": "Ta có thể nhóm dữ liệu theo một biểu thức tính toán (như năm-tháng `STRFTIME('%Y-%m', ngay_dat)`) không?",
            "opts": [
              "Có, hoàn toàn được phép nhóm theo biểu thức hoặc bí danh cột hợp lệ",
              "Không, chỉ được nhóm theo khóa chính",
              "Chỉ được nhóm theo cột số nguyên",
              "Chỉ dùng được trong MySQL"
            ],
            "ans": 0,
            "exp": "Nhóm theo tháng/năm là kỹ thuật cốt lõi của mọi báo cáo doanh thu theo thời gian."
          },
          {
            "q": "Nếu không có mệnh đề `ORDER BY` sau `GROUP BY`, thứ tự các nhóm trả về có đảm bảo luôn tăng dần không?",
            "opts": [
              "Không đảm bảo! Muốn thứ tự cố định luôn phải thêm `ORDER BY` tường minh",
              "Luôn tăng dần theo bảng chữ cái",
              "Luôn giảm dần theo COUNT(*)",
              "Luôn theo thứ tự khóa chính"
            ],
            "ans": 0,
            "exp": "Chuẩn SQL không cam kết thứ tự đầu ra nếu thiếu ORDER BY."
          }
        ],
        "summary": "GROUP BY là trái tim của thống kê SQL: gom các dòng cùng thuộc tính vào nhóm rồi tính chỉ số tổng hợp cho từng nhóm."
      },
      {
        "id": 26,
        "title": "Bài 26. HAVING – Lọc dữ liệu sau khi nhóm",
        "simId": "sim-groupby",
        "dbId": "school",
        "objectives": [
          "Phân biệt dứt khoát vai trò, thời điểm thực thi và phạm vi áp dụng của `WHERE` và `HAVING`.",
          "Viết truy vấn kết hợp nhuần nhuyễn `WHERE` + `GROUP BY` + `HAVING` + `ORDER BY`.",
          "Tối ưu hiệu năng bằng cách luôn lọc điều kiện cấp bản ghi ở `WHERE` trước khi gom nhóm."
        ],
        "coreTheory": [
          "Một trong những câu hỏi phỏng vấn SQL kinh điển nhất là: **\"WHERE khác gì HAVING?\"**. Câu trả lời cực kỳ rõ ràng: **`WHERE` lọc từng BẢN GHI THÔ TRƯỚC khi gom nhóm** (không được dùng hàm tổng hợp), còn **`HAVING` lọc từng NHÓM SAU khi `GROUP BY` đã tổng hợp xong** (dùng được `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`)!",
          "Thứ tự thực thi logic của câu truy vấn SQL là: **(1) `FROM / JOIN` → (2) `WHERE` → (3) `GROUP BY` → (4) `HAVING` → (5) `SELECT` → (6) `DISTINCT` → (7) `ORDER BY` → (8) `LIMIT`**.",
          "Mẹo tối ưu hiệu năng: Điều kiện nào lọc được trên từng dòng riêng lẻ (ví dụ `trang_thai = 'Hoàn thành'`) PHẢI đặt ở `WHERE` để loại bỏ dữ liệu thừa sớm, giảm khối lượng gom nhóm; chỉ đặt điều kiện trên kết quả tổng hợp (ví dụ `HAVING SUM(tong_tien) >= 5000000`) trong `HAVING`!"
        ],
        "syntax": "SELECT\n  ma_lop,\n  COUNT(*) AS si_so,\n  ROUND(AVG(diem_tb), 2) AS diem_tb_lop\nFROM hoc_sinh\nWHERE gioi_tinh IS NOT NULL\nGROUP BY ma_lop\nHAVING AVG(diem_tb) >= 8.2\nORDER BY diem_tb_lop DESC;",
        "dialectNotes": [
          "SQL chuẩn & PostgreSQL: Nên lặp lại biểu thức hàm tổng hợp trong `HAVING` (ví dụ `HAVING AVG(diem_tb) >= 8.2`), không dùng bí danh `AS` của SELECT vì PostgreSQL chạy HAVING trước SELECT.",
          "SQLite & MySQL: Cho phép dùng cả biểu thức gốc lẫn bí danh cột trong `HAVING`, nhưng viết biểu thức gốc đảm bảo chạy chuẩn trên mọi DBMS!"
        ],
        "parts": [
          {
            "token": "WHERE gioi_tinh IS NOT NULL",
            "desc": "Lọc từng dòng học sinh hợp lệ TRƯỚC khi chia nhóm."
          },
          {
            "token": "GROUP BY ma_lop",
            "desc": "Gom nhóm học sinh theo từng lớp."
          },
          {
            "token": "HAVING AVG(diem_tb) >= 8.2",
            "desc": "Chỉ giữ lại những NHÓM lớp có điểm trung bình đạt từ 8.2 trở lên."
          }
        ],
        "example": {
          "desc": "Tìm các lớp có điểm trung bình từ 8.2 trở lên trong CSDL Quản lý học sinh:",
          "sql": "SELECT ma_lop, COUNT(*) AS si_so, ROUND(AVG(diem_tb), 2) AS diem_tb_lop FROM hoc_sinh GROUP BY ma_lop HAVING AVG(diem_tb) >= 8.2 ORDER BY diem_tb_lop DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ma_lop",
            "si_so",
            "diem_tb_lop"
          ],
          "rows": [
            [
              "12A1",
              3,
              8.6
            ],
            [
              "10A1",
              3,
              8.27
            ],
            [
              "11A1",
              3,
              8.2
            ]
          ]
        },
        "steps": [
          "Chạy câu lệnh mẫu trên SQL Lab và quan sát lớp `10A2` (điểm TB 7.77) đã bị `HAVING` loại khỏi kết quả.",
          "Thử tìm các khách hàng đã đặt từ 2 đơn hàng trở lên trên CSDL Quản lý bán hàng bằng `GROUP BY ma_kh HAVING COUNT(*) >= 2`.",
          "Thử chuyển `AVG(diem_tb) >= 8.2` vào `WHERE` để xem thông báo lỗi tiếng Việt của SQL Lab nhắc nhở bạn dùng `HAVING`."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Tìm nhóm sản phẩm nhiều mặt hàng",
          "task": "Trên CSDL Quản lý bán hàng, liệt kê các `nhom_sp` có từ 2 sản phẩm trở lên."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Kết hợp WHERE và HAVING",
          "task": "Trên CSDL Quản lý bán hàng, chỉ xét các đơn có `trang_thai = 'Hoàn thành'`, tìm những `ma_kh` có tổng số đơn hoàn thành từ 1 trở lên và sắp giảm dần theo số đơn."
        },
        "commonErrors": [
          {
            "err": "Đặt điều kiện lọc cột đơn lẻ (như `ma_lop = '10A1'`) vào `HAVING` thay vì `WHERE`.",
            "fix": "Tuy có thể chạy được nhưng làm chậm truy vấn vì phải gom toàn bộ các lớp khác rồi mới vứt bỏ; luôn lọc cột đơn lẻ ở `WHERE`."
          },
          {
            "err": "Dùng bí danh `AS diem_tb_lop` trong `HAVING` khiến truy vấn lỗi khi chuyển sang PostgreSQL.",
            "fix": "Viết tường minh hàm tổng hợp `HAVING AVG(diem_tb) >= 8.2` để tương thích 100% SQL chuẩn."
          }
        ],
        "quiz": [
          {
            "q": "Sự khác biệt cốt lõi giữa `WHERE` và `HAVING` là gì?",
            "opts": [
              "WHERE lọc từng bản ghi TRƯỚC khi GROUP BY; HAVING lọc từng nhóm SAU khi GROUP BY",
              "WHERE chỉ dùng cho chữ, HAVING chỉ dùng cho số",
              "HAVING chạy trước WHERE",
              "Hai từ khóa hoàn toàn thay thế nhau trong mọi tình huống"
            ],
            "ans": 0,
            "exp": "WHERE hoạt động ở cấp bản ghi; HAVING hoạt động ở cấp nhóm tổng hợp."
          },
          {
            "q": "Điều kiện nào sau đây BẮT BUỘC phải đặt trong `HAVING` thay vì `WHERE`?",
            "opts": [
              "HAVING COUNT(*) > 5",
              "WHERE ma_lop = '10A1'",
              "WHERE diem_tb >= 8.0",
              "WHERE ngay_dat >= '2026-01-01'"
            ],
            "ans": 0,
            "exp": "Điều kiện chứa hàm tổng hợp (COUNT, SUM, AVG...) chỉ hợp lệ trong HAVING."
          },
          {
            "q": "Trong thứ tự thực thi logic của SQL, mệnh đề nào chạy NGAY SAU `GROUP BY`?",
            "opts": [
              "HAVING",
              "WHERE",
              "ORDER BY",
              "LIMIT"
            ],
            "ans": 0,
            "exp": "Thứ tự: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT."
          },
          {
            "q": "Để tìm các sản phẩm đã được mua với tổng số lượng (`SUM(so_luong)`) lớn hơn 10 trong bảng `chi_tiet_don`, câu lệnh nào ĐÚNG?",
            "opts": [
              "SELECT ma_sp, SUM(so_luong) FROM chi_tiet_don GROUP BY ma_sp HAVING SUM(so_luong) > 10;",
              "SELECT ma_sp, SUM(so_luong) FROM chi_tiet_don WHERE SUM(so_luong) > 10 GROUP BY ma_sp;",
              "SELECT ma_sp FROM chi_tiet_don HAVING so_luong > 10;",
              "SELECT ma_sp, SUM(so_luong) FROM chi_tiet_don ORDER BY SUM(so_luong) > 10;"
            ],
            "ans": 0,
            "exp": "Tổng số lượng theo từng mã sản phẩm phải lọc bằng HAVING."
          },
          {
            "q": "Khi vừa muốn lọc đơn hàng có `trang_thai = 'Hoàn thành'` vừa muốn chỉ lấy khách có tổng tiền > 5.000.000, cách viết tối ưu nhất là gì?",
            "opts": [
              "WHERE trang_thai = 'Hoàn thành' GROUP BY ma_kh HAVING SUM(tong_tien) > 5000000",
              "GROUP BY ma_kh HAVING trang_thai = 'Hoàn thành' AND SUM(tong_tien) > 5000000",
              "WHERE SUM(tong_tien) > 5000000 AND trang_thai = 'Hoàn thành'",
              "Chỉ cần dùng ORDER BY"
            ],
            "ans": 0,
            "exp": "Lọc từng dòng ở WHERE trước để giảm dữ liệu cần gom nhóm, sau đó lọc tổng ở HAVING."
          },
          {
            "q": "Vì sao nên viết `HAVING COUNT(*) >= 3` thay vì `HAVING so_don >= 3` (với `so_don` là bí danh ở SELECT)?",
            "opts": [
              "Để tương thích chuẩn ANSI SQL và PostgreSQL (nơi HAVING thực thi trước SELECT nên không nhận bí danh)",
              "Vì SQLite cấm bí danh",
              "Vì COUNT(*) chạy chậm hơn",
              "Không có lý do nào"
            ],
            "ans": 0,
            "exp": "Viết biểu thức hàm tổng hợp trực tiếp trong HAVING chạy trơn tru trên SQLite, MySQL, PostgreSQL và SQL Server."
          },
          {
            "q": "Một câu lệnh có thể chứa `HAVING` mà KHÔNG có `WHERE` không?",
            "opts": [
              "Có! Khi bạn muốn gom nhóm toàn bộ bảng rồi mới lọc các nhóm đạt tiêu chuẩn",
              "Không, HAVING bắt buộc phải đi kèm WHERE",
              "Chỉ được phép nếu có LIMIT",
              "Chỉ được phép khi bảng rỗng"
            ],
            "ans": 0,
            "exp": "WHERE là tùy chọn nếu cần xét toàn bộ dữ liệu trước khi gom nhóm."
          },
          {
            "q": "Muốn tìm các học sinh trùng tên (họ tên xuất hiện từ 2 lần trở lên trong bảng `hoc_sinh`), ta dùng mẫu truy vấn kinh điển nào?",
            "opts": [
              "SELECT ho_ten, COUNT(*) FROM hoc_sinh GROUP BY ho_ten HAVING COUNT(*) > 1;",
              "SELECT DISTINCT ho_ten FROM hoc_sinh;",
              "SELECT ho_ten FROM hoc_sinh WHERE COUNT(ho_ten) > 1;",
              "SELECT ho_ten FROM hoc_sinh LIMIT 2;"
            ],
            "ans": 0,
            "exp": "GROUP BY cot HAVING COUNT(*) > 1 là kỹ thuật chuẩn để phát hiện bản ghi trùng lặp!"
          },
          {
            "q": "Trong `SELECT ma_pb, AVG(luong) FROM nhan_vien WHERE chuc_vu <> 'Thực tập' GROUP BY ma_pb HAVING AVG(luong) > 15000000;`, câu lệnh làm gì?",
            "opts": [
              "Loại bỏ thực tập sinh trước, tính lương TB của từng phòng ban, rồi chỉ hiển thị các phòng có lương TB trên 15 triệu",
              "Tính lương TB gồm cả thực tập sinh rồi mới loại thực tập sinh",
              "Chỉ hiển thị nhân viên lương trên 15 triệu",
              "Xóa các phòng ban lương thấp"
            ],
            "ans": 0,
            "exp": "WHERE lọc trước, GROUP BY gom nhóm, HAVING lọc nhóm kết quả."
          },
          {
            "q": "Có thể kết hợp nhiều điều kiện bằng `AND / OR` bên trong mệnh đề `HAVING` không?",
            "opts": [
              "Có! Ví dụ `HAVING COUNT(*) >= 3 AND AVG(diem_tb) >= 8.0`",
              "Không, HAVING chỉ cho phép đúng 1 điều kiện",
              "Chỉ dùng được OR, cấm dùng AND",
              "Phải viết 2 từ khóa HAVING liên tiếp"
            ],
            "ans": 0,
            "exp": "HAVING hỗ trợ đầy đủ các biểu thức logic AND, OR, NOT như WHERE."
          }
        ],
        "summary": "WHERE lọc dòng trước khi nhóm, HAVING lọc nhóm sau khi nhóm — nắm vững cặp bài trùng này giúp viết mọi truy vấn thống kê chuẩn và nhanh."
      },
      {
        "id": 27,
        "title": "Bài 27. CASE WHEN – Xử lý điều kiện",
        "simId": "sim-analytics",
        "dbId": "school",
        "objectives": [
          "Viết thành thạo biểu thức rẽ nhánh `CASE WHEN ... THEN ... ELSE ... END` (cả dạng Searched CASE và Simple CASE).",
          "Phân loại dữ liệu động theo ngưỡng (xếp loại học lực, phân hạng khách hàng, chia khung giá).",
          "Kết hợp `CASE WHEN` với `SUM()` / `COUNT()` để tạo **bảng xoay chéo (Pivot / Conditional Aggregation)** siêu mạnh trong SQL."
        ],
        "coreTheory": [
          "`CASE WHEN` là cấu trúc `if ... else if ... else` ngay bên trong câu lệnh SQL! Hệ thống kiểm tra từng nhánh `WHEN` từ trên xuống dưới; nhánh ĐẦU TIÊN đúng sẽ trả về giá trị sau `THEN` và dừng kiểm tra các nhánh dưới. Nếu không nhánh nào đúng, nó trả về nhánh `ELSE` (hoặc `NULL` nếu bạn quên viết `ELSE`).",
          "Hai dạng cú pháp phổ biến: **Searched CASE** (`CASE WHEN diem_tb >= 8.0 THEN 'Giỏi' WHEN diem_tb >= 6.5 THEN 'Khá' ELSE 'Trung bình' END`) dùng cho mọi điều kiện phức tạp; và **Simple CASE** (`CASE gioi_tinh WHEN 'Nam' THEN 'M' WHEN 'Nữ' THEN 'F' ELSE 'Khác' END`) dùng để đối chiếu bằng nhau gọn gàng.",
          "Kỹ thuật nâng cao cực hay: đặt `CASE WHEN` bên trong `SUM()` để đếm nhiều nhóm điều kiện trên CÙNG MỘT HÀNG báo cáo (gọi là **Conditional Aggregation / Pivot**), ví dụ đếm đồng thời số HS Giỏi, HS Khá, HS Trung bình của mỗi lớp chỉ trong 1 truy vấn duy nhất!"
        ],
        "syntax": "SELECT\n  ho_ten,\n  diem_tb,\n  CASE\n    WHEN diem_tb >= 9.0 THEN 'Xuất sắc'\n    WHEN diem_tb >= 8.0 THEN 'Giỏi'\n    WHEN diem_tb >= 6.5 THEN 'Khá'\n    ELSE 'Trung bình'\n  END AS xep_loai\nFROM hoc_sinh\nORDER BY diem_tb DESC;",
        "dialectNotes": [
          "Chuẩn ANSI SQL: `CASE WHEN ... THEN ... ELSE ... END` hoạt động giống hệt 100% trên SQLite, MySQL, PostgreSQL, SQL Server và Oracle.",
          "Lưu ý: MySQL còn có hàm rút gọn `IF(dk, dung, sai)` và SQLite có `IIF(dk, dung, sai)`, nhưng `CASE WHEN` luôn tốt hơn vì chuẩn quốc tế và mở rộng được nhiều nhánh."
        ],
        "parts": [
          {
            "token": "CASE ... END",
            "desc": "Cặp từ khóa bắt buộc mở và đóng khối biểu thức điều kiện."
          },
          {
            "token": "WHEN diem_tb >= 9.0 THEN ...",
            "desc": "Điều kiện kiểm tra theo thứ tự ưu tiên từ trên xuống dưới."
          },
          {
            "token": "ELSE 'Trung bình'",
            "desc": "Giá trị mặc định khi không có nhánh WHEN nào thỏa mãn (tránh trả về NULL ngoài ý muốn)."
          }
        ],
        "example": {
          "desc": "Phân loại học lực và lập bảng tổng hợp số lượng Giỏi/Khá theo từng lớp:",
          "sql": "SELECT ma_lop, COUNT(*) AS si_so, SUM(CASE WHEN diem_tb >= 8.0 THEN 1 ELSE 0 END) AS so_gioi, SUM(CASE WHEN diem_tb < 8.0 THEN 1 ELSE 0 END) AS duoi_8 FROM hoc_sinh GROUP BY ma_lop ORDER BY ma_lop;"
        },
        "expectedOutput": {
          "cols": [
            "ma_lop",
            "si_so",
            "so_gioi",
            "duoi_8"
          ],
          "rows": [
            [
              "10A1",
              3,
              2,
              1
            ],
            [
              "10A2",
              3,
              1,
              2
            ],
            [
              "11A1",
              3,
              2,
              1
            ],
            [
              "12A1",
              3,
              3,
              0
            ]
          ]
        },
        "steps": [
          "Chạy câu lệnh `CASE WHEN` xếp loại học lực trên SQL Lab.",
          "Thử chạy ví dụ Conditional Aggregation (bảng Pivot theo lớp) ở trên để thấy sức mạnh của `SUM(CASE WHEN ...)`.",
          "Thử đặt `WHEN diem_tb >= 6.5` lên TRƯỚC `WHEN diem_tb >= 8.0` để thấy lỗi thứ tự điều kiện và rút kinh nghiệm."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Phân khúc giá sản phẩm",
          "task": "Trên CSDL Quản lý bán hàng, phân loại sản phẩm thành 3 mức: `>= 5000000` là \"Cao cấp\", `>= 1000000` là \"Trung cấp\", còn lại là \"Phổ thông\"."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Báo cáo Pivot trạng thái đơn hàng",
          "task": "Trên CSDL Quản lý bán hàng, đếm đồng thời tổng số đơn, số đơn \"Hoàn thành\", số đơn \"Đang giao\" và số đơn \"Đã hủy\" trên 1 dòng báo cáo bằng `SUM(CASE WHEN ...)`."
        },
        "commonErrors": [
          {
            "err": "Quên từ khóa `END` ở cuối khối `CASE WHEN`.",
            "fix": "Mọi biểu thức `CASE` trong SQL bắt buộc phải khép lại bằng từ khóa `END`."
          },
          {
            "err": "Viết nhánh rộng trước nhánh hẹp (ví dụ `WHEN diem >= 6.5` trước `WHEN diem >= 8.0`), khiến học sinh 9.0 bị xếp loại \"Khá\"!",
            "fix": "Luôn sắp xếp ngưỡng kiểm tra chặt nhất (cao nhất) lên trên cùng vì SQL dừng ở nhánh đúng đầu tiên."
          }
        ],
        "quiz": [
          {
            "q": "Nếu một biểu thức `CASE WHEN` không có mệnh đề `ELSE` và không nhánh `WHEN` nào đúng, kết quả trả về là gì?",
            "opts": [
              "NULL",
              "0",
              "Chuỗi rỗng ''",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Thiếu ELSE sẽ mặc định trả về NULL khi không có điều kiện nào khớp."
          },
          {
            "q": "Xét biểu thức `CASE WHEN diem >= 5 THEN 'Đạt' WHEN diem >= 8 THEN 'Giỏi' END`. Với `diem = 9.0`, kết quả trả về là gì?",
            "opts": [
              "'Đạt' (vì nhánh đầu tiên >= 5 đã đúng nên SQL dừng ngay lập tức!)",
              "'Giỏi'",
              "'Đạt Giỏi'",
              "Báo lỗi"
            ],
            "ans": 0,
            "exp": "SQL đánh giá tuần tự từ trên xuống và dừng ở nhánh WHEN đúng đầu tiên."
          },
          {
            "q": "Từ khóa nào BẮT BUỘC phải có để kết thúc một biểu thức `CASE`?",
            "opts": [
              "END",
              "CLOSE",
              "DONE",
              "FI"
            ],
            "ans": 0,
            "exp": "Cấu trúc chuẩn luôn là `CASE ... END`."
          },
          {
            "q": "Cách viết nào tạo bảng tổng hợp (Pivot) đếm số học sinh Nam và Nữ trên cùng 1 dòng theo từng lớp?",
            "opts": [
              "SELECT ma_lop, SUM(CASE WHEN gioi_tinh = 'Nam' THEN 1 ELSE 0 END) AS nam, SUM(CASE WHEN gioi_tinh = 'Nữ' THEN 1 ELSE 0 END) AS nu FROM hoc_sinh GROUP BY ma_lop;",
              "SELECT ma_lop, PIVOT(gioi_tinh) FROM hoc_sinh;",
              "SELECT ma_lop, COUNT(gioi_tinh = 'Nam') FROM hoc_sinh;",
              "SELECT ma_lop FROM hoc_sinh WHERE CASE gioi_tinh;"
            ],
            "ans": 0,
            "exp": "Conditional Aggregation với `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` là kỹ thuật chuẩn trên mọi DBMS."
          },
          {
            "q": "Có thể sử dụng `CASE WHEN` bên trong mệnh đề `ORDER BY` (để sắp xếp theo thứ tự ưu tiên tùy chỉnh) không?",
            "opts": [
              "Có! Ví dụ xếp trạng thái 'Khẩn cấp' lên đầu rồi mới đến 'Bình thường'",
              "Không, CASE chỉ được đặt ở SELECT",
              "Chỉ dùng được trong MySQL",
              "Chỉ dùng được với số nguyên"
            ],
            "ans": 0,
            "exp": "CASE WHEN là một biểu thức hợp lệ ở SELECT, WHERE, GROUP BY, ORDER BY và UPDATE SET."
          },
          {
            "q": "Trong câu lệnh `CASE hang_tv WHEN 'Vàng' THEN 10 WHEN 'Bạc' THEN 5 ELSE 0 END`, đây là dạng CASE nào?",
            "opts": [
              "Simple CASE (so sánh bằng trực tiếp với 1 biểu thức gốc)",
              "Searched CASE",
              "Recursive CASE",
              "Aggregate CASE"
            ],
            "ans": 0,
            "exp": "Simple CASE đặt tên cột ngay sau từ khóa CASE để so sánh bằng gọn hơn."
          },
          {
            "q": "Tại sao `CASE WHEN email IS NULL THEN 'Chưa có' ELSE email END` không thể viết thành Simple CASE `CASE email WHEN NULL THEN ...`?",
            "opts": [
              "Vì Simple CASE dùng phép so sánh `=`, mà `email = NULL` luôn cho UNKNOWN nên nhánh `WHEN NULL` không bao giờ khớp!",
              "Vì Simple CASE không hỗ trợ chuỗi",
              "Vì chữ NULL quá ngắn",
              "Hoàn toàn viết được giống nhau"
            ],
            "ans": 0,
            "exp": "Khi kiểm tra NULL bắt buộc phải dùng Searched CASE (`WHEN cot IS NULL`) hoặc hàm `COALESCE`!"
          },
          {
            "q": "Trong `UPDATE san_pham SET don_gia = CASE WHEN nhom_sp = 'Phụ kiện' THEN don_gia * 0.9 ELSE don_gia * 0.95 END;`, câu lệnh làm gì?",
            "opts": [
              "Giảm 10% giá cho nhóm Phụ kiện và giảm 5% cho tất cả các nhóm sản phẩm còn lại trong 1 lần cập nhật",
              "Xóa nhóm Phụ kiện",
              "Tăng giá 90%",
              "Báo lỗi vì UPDATE không cho dùng CASE"
            ],
            "ans": 0,
            "exp": "CASE WHEN trong UPDATE giúp cập nhật nhiều chính sách giá khác nhau cực kỳ an toàn trong 1 giao dịch."
          },
          {
            "q": "Biểu thức nào sau đây có cùng ý nghĩa với `COALESCE(sdt, 'Chưa cập nhật')`?",
            "opts": [
              "CASE WHEN sdt IS NOT NULL THEN sdt ELSE 'Chưa cập nhật' END",
              "CASE WHEN sdt = '' THEN 'Chưa cập nhật' END",
              "CASE sdt WHEN NULL THEN 'Chưa cập nhật' END",
              "IFNULL_CASE(sdt)"
            ],
            "ans": 0,
            "exp": "COALESCE thực chất là dạng viết rút gọn chuẩn SQL của CASE WHEN IS NOT NULL."
          },
          {
            "q": "Khi dùng `CASE WHEN` để phân nhóm rồi `GROUP BY` theo chính cột phân nhóm đó, cách viết chuẩn tương thích cả PostgreSQL là gì?",
            "opts": [
              "Đặt `CASE WHEN` trong CTE hoặc Subquery rồi `GROUP BY` ở truy vấn ngoài (hoặc lặp lại biểu thức CASE trong GROUP BY)",
              "Không thể GROUP BY theo kết quả của CASE WHEN",
              "Chỉ cần viết ORDER BY",
              "Dùng DISTINCT thay GROUP BY"
            ],
            "ans": 0,
            "exp": "Bọc CASE WHEN trong CTE/Subquery giúp câu lệnh cực kỳ sạch đẹp và tương thích mọi DBMS."
          }
        ],
        "summary": "CASE WHEN đưa sức mạnh logic rẽ nhánh và xoay bảng Pivot vào SQL chuẩn, hoạt động đồng nhất trên mọi hệ quản trị."
      },
      {
        "id": 28,
        "title": "Bài 28. Xây dựng báo cáo thống kê bằng SQL",
        "simId": "sim-analytics",
        "dbId": "sales",
        "objectives": [
          "Kết hợp toàn bộ kiến thức Chương 5–7 (`WHERE`, `GROUP BY`, `HAVING`, `CASE WHEN`, `ROUND`, `STRFTIME`) để xây dựng báo cáo KPI hoàn chỉnh.",
          "Tính toán các chỉ số quản trị quan trọng: Tổng doanh thu, Giá trị đơn trung bình (AOV), Tỉ lệ hoàn thành đơn, Cơ cấu phân khúc.",
          "Trực quan hóa ngay bảng số liệu SQL thành biểu đồ cột, đường và tròn trong mô phỏng Phân tích dữ liệu."
        ],
        "coreTheory": [
          "Trong thực tế doanh nghiệp và nhà trường, SQL không chỉ dùng để tra cứu từng dòng đơn lẻ mà là công cụ chủ lực xây dựng **Báo cáo KPI (Key Performance Indicators)** phục vụ ra quyết định: doanh thu theo tháng, cơ cấu học lực theo khối, tỉ lệ lấp đầy phòng khách sạn, hay tồn kho dưới ngưỡng cảnh báo.",
          "Một câu lệnh báo cáo chuyên nghiệp cần tuân thủ 4 tiêu chí: **(1) Chính xác về nghiệp vụ** (chỉ tính doanh thu trên đơn không bị hủy); **(2) Đầy đủ cột định danh và làm tròn đơn vị rõ ràng**; **(3) Xử lý an toàn giá trị `NULL` và phép chia cho 0 (`NULLIF(mau_so, 0)`)**; **(4) Đặt bí danh (`AS`) ngắn gọn, dễ đọc cho biểu đồ**.",
          "Mẹo phòng chống lỗi chia cho 0 kinh điển trong báo cáo SQL: dùng `NULLIF(tong_don, 0)` ở mẫu số — nếu `tong_don = 0`, `NULLIF` chuyển thành `NULL` giúp câu truy vấn không bao giờ bị sập vì lỗi `Division by zero`!"
        ],
        "syntax": "SELECT\n  STRFTIME('%Y-%m', ngay_dat) AS thang,\n  COUNT(*) AS tong_don,\n  SUM(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 ELSE 0 END) AS don_hoan_thanh,\n  ROUND(100.0 * SUM(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS ty_le_hoan_thanh_pct\nFROM don_hang\nGROUP BY STRFTIME('%Y-%m', ngay_dat)\nORDER BY thang;",
        "dialectNotes": [
          "Hàm `NULLIF(a, b)` là chuẩn ANSI SQL: hoạt động trên cả SQLite, MySQL và PostgreSQL.",
          "Cột thời gian nhóm theo tháng: SQLite dùng `STRFTIME('%Y-%m', cot)`, MySQL dùng `DATE_FORMAT(cot, '%Y-%m')`, PostgreSQL dùng `TO_CHAR(cot, 'YYYY-MM')`."
        ],
        "parts": [
          {
            "token": "STRFTIME('%Y-%m', ngay_dat)",
            "desc": "Trục thời gian báo cáo theo từng tháng."
          },
          {
            "token": "NULLIF(COUNT(*), 0)",
            "desc": "Chống lỗi chia cho 0 một cách an toàn tuyệt đối."
          },
          {
            "token": "ROUND(100.0 * ... , 1)",
            "desc": "Tính tỉ lệ phần trăm hoàn thành chính xác đến 1 chữ số thập phân."
          }
        ],
        "example": {
          "desc": "Báo cáo hiệu suất xử lý đơn hàng theo từng tháng trên CSDL Quản lý bán hàng:",
          "sql": "SELECT STRFTIME('%Y-%m', ngay_dat) AS thang, COUNT(*) AS tong_don, SUM(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 ELSE 0 END) AS hoan_thanh, ROUND(100.0 * SUM(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS ty_le_pct FROM don_hang GROUP BY STRFTIME('%Y-%m', ngay_dat) ORDER BY thang;"
        },
        "expectedOutput": {
          "cols": [
            "thang",
            "tong_don",
            "hoan_thanh",
            "ty_le_pct"
          ],
          "rows": [
            [
              "2026-01",
              2,
              2,
              100
            ],
            [
              "2026-02",
              3,
              2,
              66.7
            ],
            [
              "2026-03",
              3,
              2,
              66.7
            ]
          ]
        },
        "steps": [
          "Chạy báo cáo hiệu suất đơn hàng theo tháng trên SQL Lab, sau đó nhấn nút \"Biểu đồ\" ở bảng kết quả để xem đồ thị cột trực tiếp!",
          "Khám phá mô phỏng Phân tích dữ liệu bên dưới: chuyển qua lại giữa Biểu đồ Cột, Biểu đồ Đường và Biểu đồ Tròn.",
          "Xuất bảng báo cáo kết quả sang tệp CSV để mở kiểm tra bằng bảng tính."
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Báo cáo tồn kho theo nhóm hàng",
          "task": "Trên CSDL Quản lý kho hàng (`warehouse`), lập báo cáo theo từng `nhom_hang` gồm số mặt hàng, tổng tồn kho và tổng giá trị tồn (`SUM(ton_kho * gia_nhap)`)."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Báo cáo phân hạng học lực theo khối",
          "task": "Trên CSDL Quản lý học sinh, nhóm theo khối (`SUBSTR(ma_lop, 1, 2)`) để hiển thị sĩ số, điểm TB, số HS Giỏi (>=8.0) và tỉ lệ % HS Giỏi của từng khối 10, 11, 12."
        },
        "commonErrors": [
          {
            "err": "Tính doanh thu bao gồm cả các đơn có `trang_thai = 'Đã hủy'` làm sai lệch báo cáo tài chính.",
            "fix": "Luôn kiểm tra kỹ quy tắc nghiệp vụ và lọc bỏ đơn hủy bằng `WHERE trang_thai <> 'Đã hủy'` (hoặc dùng `CASE WHEN`)."
          },
          {
            "err": "Quên kiểm tra mẫu số bằng 0 khi tính tỉ lệ phần trăm.",
            "fix": "Dùng `COALESCE(tu_so * 100.0 / NULLIF(mau_so, 0), 0)` để an toàn trên mọi DBMS."
          }
        ],
        "quiz": [
          {
            "q": "Hàm `NULLIF(x, 0)` dùng ở mẫu số phép chia có tác dụng gì?",
            "opts": [
              "Nếu x = 0 thì trả về NULL để tránh lỗi chia cho 0; nếu x ≠ 0 thì giữ nguyên giá trị x",
              "Đổi số 0 thành số 1",
              "Xóa các dòng có x = 0",
              "Làm tròn x về 0"
            ],
            "ans": 0,
            "exp": "NULLIF(a, b) trả NULL khi a = b, là kỹ thuật chuẩn chống lỗi Division by Zero."
          },
          {
            "q": "Khi xây dựng báo cáo doanh thu thực thu từ bảng `don_hang`, cần lưu ý điều kiện nghiệp vụ nào trước tiên?",
            "opts": [
              "Lọc đúng trạng thái đơn hợp lệ (ví dụ loại bỏ đơn 'Đã hủy')",
              "Chỉ lấy đơn có mã chẵn",
              "Bỏ qua cột số lượng",
              "Không cần dùng GROUP BY"
            ],
            "ans": 0,
            "exp": "Báo cáo sai định nghĩa nghiệp vụ (tính cả đơn hủy) sẽ làm sai lệch quyết định quản trị."
          },
          {
            "q": "Trong biểu đồ báo cáo xu hướng doanh thu theo từng tháng (1 → 12), loại biểu đồ nào trực quan nhất?",
            "opts": [
              "Biểu đồ đường (Line Chart) hoặc biểu đồ cột theo thời gian",
              "Biểu đồ tròn (Pie Chart) 12 lát",
              "Danh sách văn bản không sắp xếp",
              "Sơ đồ ERD"
            ],
            "ans": 0,
            "exp": "Biểu đồ đường/cột thể hiện rõ xu hướng tăng giảm theo trục thời gian."
          },
          {
            "q": "Để thể hiện cơ cấu tỷ trọng (%) doanh thu giữa 4 nhóm sản phẩm, loại biểu đồ nào phù hợp?",
            "opts": [
              "Biểu đồ tròn (Pie/Donut Chart) hoặc biểu đồ cột phần trăm",
              "Sơ đồ mạng lưới",
              "Bảng log giao dịch",
              "Biểu đồ phân tán 3D"
            ],
            "ans": 0,
            "exp": "Biểu đồ tròn trực quan hóa rất tốt tỷ trọng các phần trong tổng thể 100%."
          },
          {
            "q": "Chỉ số AOV (Average Order Value – Giá trị đơn hàng trung bình) được tính bằng công thức nào?",
            "opts": [
              "Tổng doanh thu / Số đơn hàng hợp lệ (AVG giá trị mỗi đơn)",
              "Đơn giá cao nhất - Đơn giá thấp nhất",
              "Tổng số khách hàng × Tổng sản phẩm",
              "Số đơn bị hủy / Tổng số đơn"
            ],
            "ans": 0,
            "exp": "AOV cho biết trung bình mỗi đơn hàng mang lại bao nhiêu doanh thu."
          },
          {
            "q": "Trong MySQL, hàm định dạng ngày thành chuỗi `YYYY-MM` tương ứng với `STRFTIME('%Y-%m', d)` của SQLite là gì?",
            "opts": [
              "DATE_FORMAT(d, '%Y-%m')",
              "FORMAT_YM(d)",
              "STR_DATE(d)",
              "MONTH_STR(d)"
            ],
            "ans": 0,
            "exp": "MySQL dùng DATE_FORMAT, SQLite dùng STRFTIME, PostgreSQL dùng TO_CHAR."
          },
          {
            "q": "Tại sao các cột trong câu lệnh báo cáo nên đặt bí danh (`AS`) ngắn gọn, rõ ràng không ký tự lạ?",
            "opts": [
              "Giúp tiêu đề bảng kết quả, tệp xuất CSV/JSON và nhãn biểu đồ sạch sẽ, dễ đọc",
              "Vì SQL bắt buộc mọi cột phải có AS",
              "Để tăng dung lượng tệp CSV",
              "Để ẩn tên bảng gốc"
            ],
            "ans": 0,
            "exp": "Bí danh rõ ràng biến bảng kỹ thuật thành báo cáo quản trị chuyên nghiệp."
          },
          {
            "q": "Khi tính tỷ lệ % học sinh đạt điểm >= 8.0 bằng `ROUND(100.0 * SUM(CASE WHEN diem_tb >= 8 THEN 1 ELSE 0 END) / COUNT(*), 1)`, vì sao phải nhân `100.0`?",
            "opts": [
              "Đảm bảo phép chia thực hiện ở dạng số thực trên SQLite và PostgreSQL, tránh bị làm tròn về 0",
              "Để tăng gấp 100 lần điểm của học sinh",
              "Vì ROUND chỉ nhận số lớn hơn 100",
              "Để bỏ qua giá trị NULL"
            ],
            "ans": 0,
            "exp": "Nhân 100.0 ép biểu thức sang kiểu số thực trước khi chia cho COUNT(*)."
          },
          {
            "q": "Sau khi chạy câu lệnh báo cáo trên SQL Lab, định dạng tệp nào thuận tiện nhất để mở tiếp trong Excel hoặc Google Sheets?",
            "opts": [
              "CSV (Comma-Separated Values)",
              "Tệp thực thi .EXE",
              "Ảnh .BMP",
              "Tệp nhị phân .WASM"
            ],
            "ans": 0,
            "exp": "CSV là định dạng trao đổi dữ liệu bảng phổ quát giữa SQL và bảng tính."
          },
          {
            "q": "Khi kiểm tra một báo cáo tổng hợp mới viết xong, bước kiểm chứng quan trọng nhất là gì?",
            "opts": [
              "Đối chiếu tổng các nhóm (sum of parts) với tổng toàn bảng không nhóm để chắc chắn không bị sót hoặc nhân đôi dòng",
              "Chỉ nhìn xem không có lỗi đỏ là đủ",
              "Đổi màu nền biểu đồ",
              "Xóa mệnh đề ORDER BY"
            ],
            "ans": 0,
            "exp": "Kiểm tra bảo toàn tổng (Reconciliation) giúp phát hiện ngay lỗi nhân đôi do JOIN hoặc sót điều kiện lọc."
          }
        ],
        "summary": "Kết hợp GROUP BY, CASE WHEN, STRFTIME và NULLIF cho phép SQL tạo ra các bảng báo cáo KPI chuẩn xác, sẵn sàng xuất CSV hoặc vẽ biểu đồ."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 7 – Thống kê và Tổng hợp dữ liệu",
      "questions": [
        {
          "q": "Mệnh đề nào dùng để lọc các NHÓM sau khi đã tổng hợp bằng `GROUP BY`?",
          "opts": [
            "HAVING",
            "WHERE",
            "ORDER BY",
            "DISTINCT"
          ],
          "ans": 0,
          "exp": "HAVING lọc ở cấp nhóm với các hàm tổng hợp."
        },
        {
          "q": "Thứ tự thực thi logic chính xác trong SQL là gì?",
          "opts": [
            "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT",
            "SELECT → FROM → WHERE → GROUP BY → HAVING",
            "FROM → GROUP BY → WHERE → HAVING → SELECT",
            "WHERE → FROM → SELECT → GROUP BY"
          ],
          "ans": 0,
          "exp": "Hiểu thứ tự thực thi giải thích vì sao WHERE không dùng được hàm tổng hợp còn ORDER BY dùng được bí danh AS."
        },
        {
          "q": "Trong `CASE WHEN diem >= 8 THEN 'Giỏi' ELSE 'Khá' END`, nếu quên chữ `ELSE` và `diem = 7.0`, kết quả là gì?",
          "opts": [
            "NULL",
            "'Khá'",
            "0",
            "Lỗi cú pháp"
          ],
          "ans": 0,
          "exp": "Thiếu ELSE mặc định trả về NULL."
        },
        {
          "q": "Kỹ thuật viết nhiều cột đếm có điều kiện trên cùng 1 dòng báo cáo (Pivot chuẩn SQL) dùng cú pháp nào?",
          "opts": [
            "SUM(CASE WHEN dieu_kien THEN 1 ELSE 0 END)",
            "COUNT(*) WHERE dieu_kien",
            "GROUP BY CASE",
            "FILTER ALL"
          ],
          "ans": 0,
          "exp": "Conditional Aggregation tương thích 100% SQLite, MySQL và PostgreSQL."
        },
        {
          "q": "Cách an toàn nhất để tránh lỗi chia cho 0 khi tính tỉ lệ `a / b` trong báo cáo SQL là gì?",
          "opts": [
            "a * 1.0 / NULLIF(b, 0)",
            "a / (b - 0)",
            "ABS(a / b)",
            "ROUND(a / b, 0)"
          ],
          "ans": 0,
          "exp": "NULLIF(b, 0) biến mẫu số 0 thành NULL nên không bao giờ gây lỗi sập truy vấn."
        }
      ]
    }
  },
  {
    "id": 8,
    "title": "Chương 8. Liên kết nhiều bảng",
    "desc": "Làm chủ mọi phép nối bảng: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, SELF JOIN và truy vấn đa bảng thực tế.",
    "lessons": [
      {
        "id": 29,
        "title": "Bài 29. INNER JOIN",
        "simId": "sim-join",
        "dbId": "school",
        "objectives": [
          "Hiểu bản chất phép nối trong (`INNER JOIN`): chỉ giữ lại các cặp bản ghi KHỚP điều kiện nối ở cả hai bảng.",
          "Viết thành thạo cú pháp chuẩn ANSI `FROM bang_a INNER JOIN bang_b ON bang_a.khoa = bang_b.khoa` với bí danh bảng ngắn gọn.",
          "Phân biệt điều kiện nối trong `ON` với điều kiện lọc dữ liệu trong `WHERE`."
        ],
        "coreTheory": [
          "Trong CSDL quan hệ, dữ liệu được tách thành nhiều bảng chuẩn hóa (ví dụ bảng `hoc_sinh` chỉ lưu `ma_lop`, còn tên GVCN và khối học nằm ở bảng `lop`). Để xem đầy đủ thông tin học sinh kèm phòng học và GVCN, ta dùng **`INNER JOIN`** (có thể viết gọn là `JOIN`).",
          "`INNER JOIN` so khớp từng dòng của bảng trái với từng dòng của bảng phải theo điều kiện sau từ khóa `ON` (thường là Khóa ngoại = Khóa chính). **Chỉ những cặp dòng khớp nhau ở CẢ HAI BẢNG mới xuất hiện trong kết quả**; các dòng không tìm thấy đối tác ở bảng kia sẽ bị loại bỏ.",
          "Luôn đặt **bí danh bảng** ngắn gọn (ví dụ `hoc_sinh hs`, `lop l`) và ghi rõ tiền tố `hs.ma_lop`, `l.ten_phong` cho các cột trùng tên để tránh lỗi mơ hồ (`ambiguous column name`) và giúp câu lệnh gọn gàng, chuyên nghiệp."
        ],
        "syntax": "SELECT\n  hs.ma_hs,\n  hs.ho_ten,\n  l.ma_lop,\n  l.phong_hoc,\n  hs.diem_tb\nFROM hoc_sinh AS hs\nINNER JOIN lop AS l ON hs.ma_lop = l.ma_lop\nORDER BY l.ma_lop, hs.diem_tb DESC;",
        "dialectNotes": [
          "Chuẩn ANSI SQL: `INNER JOIN ... ON ...` hoạt động hoàn toàn đồng nhất trên SQLite, MySQL, PostgreSQL, SQL Server và Oracle.",
          "Nên ưu tiên cú pháp `JOIN ... ON` thay vì nối kiểu cũ bằng dấu phẩy `FROM a, b WHERE a.id = b.id` để tránh quên điều kiện nối gây ra tích Đề-các khổng lồ."
        ],
        "parts": [
          {
            "token": "FROM hoc_sinh AS hs",
            "desc": "Bảng bên trái với bí danh ngắn gọn `hs`."
          },
          {
            "token": "INNER JOIN lop AS l",
            "desc": "Nối trong với bảng `lop` (bí danh `l`)."
          },
          {
            "token": "ON hs.ma_lop = l.ma_lop",
            "desc": "Điều kiện ghép cặp giữa khóa ngoại và khóa chính."
          }
        ],
        "example": {
          "desc": "Liệt kê học sinh kèm phòng học và mã giáo viên chủ nhiệm:",
          "sql": "SELECT hs.ho_ten, l.ma_lop, l.phong_hoc, hs.diem_tb FROM hoc_sinh hs INNER JOIN lop l ON hs.ma_lop = l.ma_lop ORDER BY hs.ma_hs LIMIT 5;"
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
              "Trần Văn An",
              "10A1",
              "P101",
              8.6
            ],
            [
              "Nguyễn Thị Bình",
              "10A1",
              "P101",
              9.1
            ],
            [
              "Lê Hoàng Cường",
              "10A1",
              "P101",
              7.1
            ],
            [
              "Phạm Minh Dung",
              "10A2",
              "P102",
              8.4
            ],
            [
              "Hoàng Gia Em",
              "10A2",
              "P102",
              6.8
            ]
          ]
        },
        "steps": [
          "Mở mô phỏng JOIN bên dưới, chọn chế độ **INNER JOIN** và quan sát rõ các đường ghép cặp chỉ giữ lại phần giao nhau.",
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy ví dụ nối `hoc_sinh` với `lop`.",
          "Thử bỏ tiền tố `hs.` trước `ma_lop` trong `SELECT` để quan sát lỗi `ambiguous column name: ma_lop` và hiểu cách khắc phục."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Nối nhân viên với phòng ban",
          "task": "Trên CSDL Quản lý nhân viên (`hr`), dùng `INNER JOIN` hiển thị `ho_ten`, `chuc_vu` và `ten_pb` của từng nhân viên."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Nối đơn hàng với khách hàng có điều kiện lọc",
          "task": "Trên CSDL Quản lý bán hàng, nối `don_hang` và `khach_hang` để hiển thị `ma_don`, `ho_ten`, `thanh_pho`, `ngay_dat` của các đơn có `trang_thai = 'Hoàn thành'`."
        },
        "commonErrors": [
          {
            "err": "Lỗi `ambiguous column name` khi hai bảng nối có cùng tên cột (như `ma_lop` hoặc `id`) mà không ghi tiền tố bảng.",
            "fix": "Luôn gắn bí danh bảng `hs.ma_lop` hoặc `l.ma_lop` cho mọi cột xuất hiện ở nhiều hơn 1 bảng."
          },
          {
            "err": "Viết sai cột nối (ví dụ nối nhầm `hs.ma_hs = l.ma_lop`) khiến kết quả rỗng hoặc ghép sai vô nghĩa.",
            "fix": "Luôn kiểm tra sơ đồ khóa ngoại – khóa chính ở khung bên trái SQL Lab trước khi viết `ON`."
          }
        ],
        "quiz": [
          {
            "q": "Trong sơ đồ Venn hai tập hợp A và B, `INNER JOIN` biểu diễn phần nào?",
            "opts": [
              "Phần giao nhau (chỉ các bản ghi khớp ở cả A và B)",
              "Toàn bộ A và B",
              "Chỉ các bản ghi có ở A nhưng không có ở B",
              "Phần hợp không giao"
            ],
            "ans": 0,
            "exp": "INNER JOIN chỉ giữ những dòng tìm thấy cặp khớp điều kiện ON ở cả hai phía."
          },
          {
            "q": "Nếu viết từ khóa `JOIN` mà không ghi thêm `INNER`, `LEFT` hay `RIGHT`, SQL hiểu mặc định là phép nối nào?",
            "opts": [
              "INNER JOIN",
              "LEFT JOIN",
              "CROSS JOIN",
              "FULL OUTER JOIN"
            ],
            "ans": 0,
            "exp": "JOIN đứng một mình luôn đồng nghĩa với INNER JOIN."
          },
          {
            "q": "Lỗi `ambiguous column name: ma_kh` khi viết `INNER JOIN` xảy ra do nguyên nhân nào?",
            "opts": [
              "Cả hai bảng đều có cột `ma_kh` nhưng trong SELECT/WHERE không ghi rõ tên hoặc bí danh bảng sở hữu",
              "Bảng không có cột ma_kh",
              "Thiếu mệnh đề ORDER BY",
              "Khóa ngoại bị trùng"
            ],
            "ans": 0,
            "exp": "Ghi rõ `kh.ma_kh` hoặc `dh.ma_kh` sẽ xử lý dứt điểm lỗi mơ hồ cột."
          },
          {
            "q": "Nếu bảng `khach_hang` có khách hàng chưa từng đặt đơn nào, khi thực hiện `khach_hang INNER JOIN don_hang`, khách hàng đó có xuất hiện trong kết quả không?",
            "opts": [
              "Không! Vì không có bản ghi khớp bên bảng `don_hang`",
              "Có, với mã đơn là NULL",
              "Có, với mã đơn là 0",
              "Báo lỗi khóa ngoại"
            ],
            "ans": 0,
            "exp": "Muốn giữ cả khách chưa từng đặt đơn phải dùng LEFT JOIN."
          },
          {
            "q": "Mục đích chính của việc đặt bí danh bảng ngắn (ví dụ `FROM hoc_sinh hs JOIN lop l`) là gì?",
            "opts": [
              "Giúp câu lệnh ngắn gọn, dễ đọc và phân biệt rõ các cột cùng tên giữa nhiều bảng",
              "Đổi tên vĩnh viễn bảng trong CSDL",
              "Tăng gấp đôi dung lượng dữ liệu",
              "Bắt buộc nếu dùng ORDER BY"
            ],
            "ans": 0,
            "exp": "Table alias chỉ có hiệu lực trong phạm vi câu truy vấn đang chạy."
          },
          {
            "q": "Nếu một khách hàng có 3 đơn hàng, khi `INNER JOIN` bảng `khach_hang` (1 dòng khách đó) với `don_hang` (3 dòng đơn của khách đó), kết quả sinh ra mấy dòng cho khách hàng này?",
            "opts": [
              "3 dòng (mỗi đơn hàng ghép với thông tin khách hàng tương ứng)",
              "1 dòng",
              "4 dòng",
              "0 dòng"
            ],
            "ans": 0,
            "exp": "Quan hệ 1–n khi JOIN sẽ sinh số dòng bằng số cặp khớp ở phía nhiều (n)."
          },
          {
            "q": "Vì sao nên dùng `FROM a INNER JOIN b ON a.id = b.a_id` thay vì kiểu cũ `FROM a, b WHERE a.id = b.a_id`?",
            "opts": [
              "Tách bạch rõ ràng điều kiện ghép bảng (ON) với điều kiện lọc nghiệp vụ (WHERE), tránh vô tình tạo tích Đề-các",
              "Kiểu cũ không còn chạy được nữa",
              "Kiểu mới luôn ít ký tự hơn",
              "Kiểu cũ không lọc được chuỗi"
            ],
            "ans": 0,
            "exp": "Cú pháp ANSI JOIN (chuẩn từ SQL-92) rõ ràng, an toàn và hỗ trợ đồng bộ với LEFT/RIGHT/FULL JOIN."
          },
          {
            "q": "Trong `INNER JOIN`, thứ tự đặt bảng `A INNER JOIN B` và `B INNER JOIN A` có làm thay đổi tập bản ghi kết quả không?",
            "opts": [
              "Không thay đổi tập bản ghi kết quả (tính giao hoán)",
              "Thay đổi hoàn toàn số dòng kết quả",
              "Bắt buộc bảng ít dòng phải đứng trước",
              "Chỉ giữ bảng đứng sau"
            ],
            "ans": 0,
            "exp": "INNER JOIN có tính giao hoán; bộ tối ưu truy vấn sẽ tự chọn bảng duyệt tối ưu nhất."
          },
          {
            "q": "Điều kiện nối trong `ON` có bắt buộc chỉ được dùng dấu bằng `=` không?",
            "opts": [
              "Không bắt buộc! Có thể dùng `<, >, BETWEEN` (gọi là Non-Equi Join, ví dụ tra khung điểm/khung thuế)",
              "Bắt buộc 100% chỉ được dùng dấu `=`",
              "Chỉ được dùng LIKE",
              "Chỉ được dùng IN"
            ],
            "ans": 0,
            "exp": "Phổ biến nhất là Equi-Join (`=`), nhưng SQL hỗ trợ đầy đủ Non-Equi Join theo khoảng."
          },
          {
            "q": "Nếu đặt điều kiện `ON` nối hai bảng có 10 dòng và 5 dòng bằng `ON 1 = 1`, số dòng trả về sẽ là bao nhiêu?",
            "opts": [
              "50 dòng (mọi cặp đều khớp, tương đương tích Đề-các CROSS JOIN)",
              "15 dòng",
              "10 dòng",
              "0 dòng"
            ],
            "ans": 0,
            "exp": "Điều kiện luôn đúng ghép mọi dòng bên trái với mọi dòng bên phải (10 × 5 = 50)."
          }
        ],
        "summary": "INNER JOIN chỉ trả về các cặp bản ghi khớp nhau ở cả hai bảng — là phép nối phổ biến nhất trong SQL quan hệ."
      },
      {
        "id": 30,
        "title": "Bài 30. LEFT JOIN và RIGHT JOIN",
        "simId": "sim-join",
        "dbId": "sales",
        "objectives": [
          "Hiểu bản chất `LEFT JOIN` (`LEFT OUTER JOIN`): giữ nguyên 100% bản ghi bảng bên trái, điền `NULL` cho các cột bảng phải nếu không khớp.",
          "Sử dụng mẫu kinh điển **Anti-Join (`LEFT JOIN ... WHERE b.khoa IS NULL`)** để tìm các đối tượng \"chưa từng phát sinh giao dịch\" (khách chưa mua hàng, sách chưa ai mượn).",
          "Hiểu `RIGHT JOIN` (đối xứng của `LEFT JOIN`) và lưu ý khả năng hỗ trợ trên SQLite 3.39+ (SQL Lab hỗ trợ thật!)."
        ],
        "coreTheory": [
          "Khác với `INNER JOIN` làm \"biến mất\" những dòng không có cặp, **`LEFT JOIN`** (viết đầy đủ là `LEFT OUTER JOIN`) cam kết giữ lại **TOÀN BỘ các dòng của bảng bên TRÁI**. Nếu dòng bên trái tìm thấy cặp ở bảng phải, nó ghép bình thường; nếu KHÔNG tìm thấy cặp nào, dòng bên trái vẫn được giữ lại và toàn bộ cột của bảng phải được điền giá trị **`NULL`**.",
          "Một trong những ứng dụng thực tế giá trị nhất của `LEFT JOIN` là tìm bản ghi \"chưa có dữ liệu liên kết\" (gọi là **Anti-Join**): ví dụ muốn tìm khách hàng chưa từng đặt đơn hàng nào, ta `LEFT JOIN` `khach_hang` với `don_hang` rồi thêm `WHERE dh.ma_don IS NULL`!",
          "**`RIGHT JOIN`** là phép đối xứng hoàn toàn của `LEFT JOIN`: giữ lại toàn bộ bản ghi của bảng bên PHẢI và điền `NULL` cho bảng bên trái nếu không khớp. SQLite phiên bản cũ (< 3.39) từng chưa hỗ trợ `RIGHT JOIN`, nhưng **SQL Lab của CodeHub chạy SQLite 3.45.2 hỗ trợ thật đầy đủ cả `RIGHT JOIN` và `FULL OUTER JOIN`**! Tuy nhiên trong thực tế, lập trình viên vẫn thích viết `LEFT JOIN` (đảo bảng chính sang trái) cho dễ đọc."
        ],
        "syntax": "-- Đếm số đơn hàng của MỌI khách hàng (kể cả khách có 0 đơn!)\nSELECT\n  kh.ma_kh,\n  kh.ho_ten,\n  COUNT(dh.ma_don) AS so_don\nFROM khach_hang kh\nLEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh\nGROUP BY kh.ma_kh, kh.ho_ten\nORDER BY so_don ASC, kh.ma_kh ASC;",
        "dialectNotes": [
          "SQLite 3.39+ (SQL Lab chạy 3.45.2): Hỗ trợ thật đầy đủ cả `LEFT JOIN` và `RIGHT JOIN`.",
          "MySQL & PostgreSQL: Hỗ trợ đầy đủ cả `LEFT JOIN` và `RIGHT JOIN` từ lâu."
        ],
        "parts": [
          {
            "token": "LEFT JOIN don_hang dh",
            "desc": "Giữ lại toàn bộ khách hàng dù chưa có đơn hàng nào."
          },
          {
            "token": "COUNT(dh.ma_don)",
            "desc": "RẤT QUAN TRỌNG: Đếm trên cột khóa bảng phải để khách chưa mua ra 0 (nếu dùng COUNT(*) sẽ đếm nhầm ra 1!)."
          },
          {
            "token": "WHERE dh.ma_don IS NULL",
            "desc": "Thêm dòng này (khi không GROUP BY) để lọc riêng danh sách khách chưa từng đặt hàng."
          }
        ],
        "example": {
          "desc": "Đếm số đơn hàng của mọi khách hàng (bao gồm cả khách chưa từng đặt đơn = 0):",
          "sql": "SELECT kh.ma_kh, kh.ho_ten, COUNT(dh.ma_don) AS so_don FROM khach_hang kh LEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh GROUP BY kh.ma_kh, kh.ho_ten ORDER BY so_don ASC, kh.ma_kh ASC;"
        },
        "expectedOutput": {
          "cols": [
            "ma_kh",
            "ho_ten",
            "so_don"
          ],
          "rows": [
            [
              6,
              "Đặng Thu Hà",
              0
            ],
            [
              3,
              "Lê Quốc Bảo",
              1
            ],
            [
              4,
              "Phạm Thanh Mai",
              1
            ],
            [
              5,
              "Vũ Đức Hải",
              1
            ],
            [
              1,
              "Nguyễn Minh Khôi",
              2
            ],
            [
              2,
              "Trần Thảo Vy",
              3
            ]
          ]
        },
        "steps": [
          "Chuyển qua lại giữa **LEFT JOIN** và **RIGHT JOIN** trên mô phỏng JOIN bên dưới để thấy ngay các ô `NULL` xuất hiện ở phía không khớp.",
          "Chạy ví dụ đếm số đơn của từng khách hàng trên SQL Lab và chú ý khách hàng `Đặng Thu Hà` có `so_don = 0`.",
          "Thử đổi `COUNT(dh.ma_don)` thành `COUNT(*)` để tự chứng kiến lỗi kinh điển biến số 0 thành 1!"
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Tìm khách hàng chưa đặt đơn nào",
          "task": "Trên CSDL Quản lý bán hàng, dùng `LEFT JOIN` và `IS NULL` để tìm các khách hàng chưa có bất kỳ đơn hàng nào."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Cảnh giác bẫy lọc bảng phải trong WHERE",
          "task": "Trên CSDL Quản lý bán hàng, đếm số đơn \"Hoàn thành\" của MỌI khách hàng (kể cả khách có 0 đơn hoàn thành). Lưu ý đặt `dh.trang_thai = 'Hoàn thành'` ở mệnh đề `ON` thay vì `WHERE`!"
        },
        "commonErrors": [
          {
            "err": "Dùng `COUNT(*)` sau `LEFT JOIN` khiến khách hàng không có đơn hàng nào bị đếm thành `1` thay vì `0`!",
            "fix": "Luôn đếm cột khóa chính của bảng bên phải `COUNT(dh.ma_don)` vì `COUNT(cot)` bỏ qua `NULL` và trả đúng số `0`."
          },
          {
            "err": "Đặt điều kiện lọc cột bảng phải vào `WHERE` (ví dụ `WHERE dh.trang_thai = 'Hoàn thành'`) làm `LEFT JOIN` vô tình biến thành `INNER JOIN`!",
            "fix": "Vì dòng không khớp có `dh.trang_thai` là `NULL`, điều kiện `WHERE` sẽ loại sạch chúng; hãy đưa điều kiện lọc bảng phải lên mệnh đề `ON` (`ON kh.ma_kh = dh.ma_kh AND dh.trang_thai = 'Hoàn thành'`)."
          }
        ],
        "quiz": [
          {
            "q": "Trong `A LEFT JOIN B ON A.id = B.a_id`, nếu một bản ghi ở A không có cặp khớp bên B thì điều gì xảy ra?",
            "opts": [
              "Bản ghi ở A vẫn xuất hiện trong kết quả, các cột của B nhận giá trị NULL",
              "Bản ghi ở A bị loại bỏ",
              "Hệ thống báo lỗi thiếu khóa ngoại",
              "Các cột của B tự nhận giá trị 0"
            ],
            "ans": 0,
            "exp": "LEFT JOIN giữ toàn bộ bản ghi bảng trái và điền NULL cho phần không khớp ở bảng phải."
          },
          {
            "q": "Lỗi kinh điển xảy ra khi dùng `SELECT kh.ho_ten, COUNT(*) FROM khach_hang kh LEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh GROUP BY kh.ma_kh;` là gì?",
            "opts": [
              "Khách hàng chưa từng mua hàng bị đếm sai thành 1 đơn (thay vì 0)",
              "Câu lệnh báo lỗi cú pháp",
              "Khách hàng có 2 đơn bị đếm thành 1",
              "Không có lỗi nào"
            ],
            "ans": 0,
            "exp": "Phải dùng `COUNT(dh.ma_don)` để đếm đúng số đơn khác NULL."
          },
          {
            "q": "Mẫu truy vấn nào tìm các cuốn sách trong bảng `sach` CHƯA TỪNG được mượn lần nào trong bảng `phieu_muon`?",
            "opts": [
              "SELECT s.ten_sach FROM sach s LEFT JOIN phieu_muon pm ON s.ma_sach = pm.ma_sach WHERE pm.ma_pm IS NULL;",
              "SELECT s.ten_sach FROM sach s INNER JOIN phieu_muon pm ON s.ma_sach = pm.ma_sach WHERE pm.ma_pm IS NULL;",
              "SELECT s.ten_sach FROM sach s LEFT JOIN phieu_muon pm ON s.ma_sach = pm.ma_sach WHERE pm.ma_pm = 0;",
              "SELECT s.ten_sach FROM sach s CROSS JOIN phieu_muon pm;"
            ],
            "ans": 0,
            "exp": "LEFT JOIN + WHERE bang_phai.khoa IS NULL là mẫu Anti-Join chuẩn."
          },
          {
            "q": "Chuyện gì xảy ra nếu viết `FROM khach_hang kh LEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh WHERE dh.trang_thai = 'Hoàn thành'`?",
            "opts": [
              "LEFT JOIN bị biến thành INNER JOIN — mọi khách hàng chưa mua hàng bị loại mất vì `NULL = 'Hoàn thành'` là UNKNOWN!",
              "Giữ nguyên mọi khách hàng kể cả chưa mua",
              "Báo lỗi cú pháp",
              "Hiển thị cả đơn đã hủy"
            ],
            "ans": 0,
            "exp": "Muốn giữ khách chưa mua, điều kiện `dh.trang_thai = 'Hoàn thành'` phải đặt trong mệnh đề `ON`."
          },
          {
            "q": "`A RIGHT JOIN B ON A.id = B.a_id` tương đương với câu lệnh nào sau đây?",
            "opts": [
              "B LEFT JOIN A ON A.id = B.a_id",
              "A INNER JOIN B ON A.id = B.a_id",
              "A LEFT JOIN B ON A.id = B.a_id",
              "A CROSS JOIN B"
            ],
            "ans": 0,
            "exp": "RIGHT JOIN chỉ là đảo vai trò bảng chính từ trái sang phải của LEFT JOIN."
          },
          {
            "q": "Trong `LEFT JOIN`, thứ tự viết bảng `A LEFT JOIN B` và `B LEFT JOIN A` có giống nhau không?",
            "opts": [
              "KHÔNG giống nhau! `A LEFT JOIN B` giữ hết A, còn `B LEFT JOIN A` giữ hết B",
              "Hoàn toàn giống nhau",
              "Chỉ khác thứ tự cột hiển thị",
              "Giống nhau nếu có ORDER BY"
            ],
            "ans": 0,
            "exp": "Khác với INNER JOIN, LEFT JOIN không có tính giao hoán."
          },
          {
            "q": "SQL Lab của CodeHub (chạy SQLite 3.45.2) có hỗ trợ thực thi thật câu lệnh `RIGHT JOIN` không?",
            "opts": [
              "Có! SQLite từ phiên bản 3.39 trở đi đã hỗ trợ chính thức cả RIGHT JOIN và FULL OUTER JOIN",
              "Không, SQLite không bao giờ hỗ trợ RIGHT JOIN",
              "Chỉ mô phỏng bằng text",
              "Chỉ hỗ trợ trên MySQL"
            ],
            "ans": 0,
            "exp": "SQLite 3.39+ (và 3.45.2 trong SQL Lab) hỗ trợ đầy đủ RIGHT và FULL OUTER JOIN."
          },
          {
            "q": "Khi dùng `LEFT JOIN` để tính tổng tiền mua hàng `SUM(dh.tong_tien)` của từng khách hàng, làm sao để khách chưa mua hiển thị số `0` thay vì `NULL`?",
            "opts": [
              "COALESCE(SUM(dh.tong_tien), 0)",
              "SUM(dh.tong_tien) + 0",
              "COUNT(dh.tong_tien)",
              "MIN(dh.tong_tien)"
            ],
            "ans": 0,
            "exp": "COALESCE chuyển kết quả tổng NULL thành 0 cực kỳ gọn gàng."
          },
          {
            "q": "Từ khóa `OUTER` trong `LEFT OUTER JOIN` có bắt buộc phải viết không?",
            "opts": [
              "Không bắt buộc; `LEFT JOIN` và `LEFT OUTER JOIN` hoàn toàn đồng nghĩa",
              "Bắt buộc trong PostgreSQL",
              "Bắt buộc trong MySQL",
              "Viết OUTER sẽ bị lỗi"
            ],
            "ans": 0,
            "exp": "Tương tự INNER, từ khóa OUTER có thể lược bỏ gọn thành LEFT JOIN / RIGHT JOIN."
          },
          {
            "q": "Khi thiết kế báo cáo thống kê số học sinh của TẤT CẢ các lớp học (kể cả lớp mới mở chưa có học sinh nào), ta nên chọn phép nối nào?",
            "opts": [
              "FROM lop LEFT JOIN hoc_sinh ON lop.ma_lop = hoc_sinh.ma_lop",
              "FROM hoc_sinh LEFT JOIN lop ON ...",
              "FROM lop INNER JOIN hoc_sinh ON ...",
              "FROM lop CROSS JOIN hoc_sinh"
            ],
            "ans": 0,
            "exp": "Đặt bảng `lop` bên trái với `LEFT JOIN` đảm bảo lớp có 0 học sinh vẫn hiển thị trong báo cáo."
          }
        ],
        "summary": "LEFT JOIN bảo toàn bảng trái và kết hợp cực ăn ý với COUNT(bang_phai.id) hoặc WHERE bang_phai.id IS NULL; luôn nhớ bẫy lọc bảng phải trong ON thay vì WHERE."
      },
      {
        "id": 31,
        "title": "Bài 31. FULL OUTER JOIN, CROSS JOIN và SELF JOIN",
        "simId": "sim-join",
        "dbId": "hr",
        "objectives": [
          "Hiểu `FULL OUTER JOIN` (giữ toàn bộ cả hai bảng) và cách mô phỏng bằng `LEFT JOIN UNION RIGHT JOIN` trên MySQL.",
          "Hiểu `CROSS JOIN` (tích Đề-các tạo mọi tổ hợp) và biết khi nào nên dùng, khi nào phải tránh.",
          "Áp dụng thành thạo `SELF JOIN` (tự nối một bảng với chính nó) cho dữ liệu phân cấp (nhân viên – quản lý) và so sánh cặp bản ghi."
        ],
        "coreTheory": [
          "**`FULL OUTER JOIN`** (viết tắt `FULL JOIN`) kết hợp sức mạnh của cả `LEFT JOIN` và `RIGHT JOIN`: giữ lại **100% bản ghi của CẢ HAI bảng**; dòng khớp thì ghép cặp, dòng dư bên trái điền `NULL` bên phải và dòng dư bên phải điền `NULL` bên trái! (Rất hữu ích khi đối chiếu hai danh sách sổ sách). Lưu ý: **PostgreSQL và SQLite 3.39+ (SQL Lab) hỗ trợ trực tiếp `FULL OUTER JOIN`**, còn **MySQL không hỗ trợ cú pháp này** mà phải mô phỏng bằng `LEFT JOIN ... UNION ... RIGHT JOIN`!",
          "**`CROSS JOIN`** tạo **tích Đề-các** ghép MỌI dòng bảng trái với MỌI dòng bảng phải (không có mệnh đề `ON`). Nếu bảng A có $m$ dòng và bảng B có $n$ dòng thì kết quả có đúng $m \times n$ dòng — cực hữu ích khi sinh tổ hợp (ví dụ: kết hợp 4 màu áo × 5 kích cỡ = 20 biến thể sản phẩm, hoặc sinh bảng khung Lớp × Môn học).",
          "**`SELF JOIN`** không phải là từ khóa riêng mà là kỹ thuật **nối một bảng với CHÍNH NÓ** bằng hai bí danh khác nhau (ví dụ `nhan_vien nv LEFT JOIN nhan_vien ql ON nv.ma_quan_ly = ql.ma_nv`). Đây là cách chuẩn để hiển thị tên Quản lý trực tiếp của mỗi nhân viên trong cấu trúc cây phân cấp!"
        ],
        "syntax": "-- SELF JOIN: Hiển thị mỗi nhân viên kèm tên người quản lý trực tiếp\nSELECT\n  nv.ho_ten AS nhan_vien,\n  nv.chuc_vu,\n  COALESCE(ql.ho_ten, 'Giám đốc / Cấp cao nhất') AS nguoi_quan_ly\nFROM nhan_vien nv\nLEFT JOIN nhan_vien ql ON nv.ma_quan_ly = ql.ma_nv\nORDER BY nv.ma_nv;",
        "dialectNotes": [
          "SQLite 3.45.2 (SQL Lab) & PostgreSQL: Hỗ trợ trực tiếp `FULL OUTER JOIN`, `CROSS JOIN` và `SELF JOIN`.",
          "MySQL: Hỗ trợ `CROSS JOIN` và `SELF JOIN`, nhưng CHƯA hỗ trợ từ khóa `FULL OUTER JOIN` (phải giả lập bằng `LEFT JOIN UNION RIGHT JOIN`)."
        ],
        "parts": [
          {
            "token": "FROM nhan_vien nv",
            "desc": "Bản sao thứ nhất của bảng đại diện cho Nhân viên."
          },
          {
            "token": "LEFT JOIN nhan_vien ql",
            "desc": "Bản sao thứ hai của CHÍNH bảng đó đại diện cho Quản lý (dùng LEFT JOIN để không mất Giám đốc có ma_quan_ly là NULL)."
          },
          {
            "token": "ON nv.ma_quan_ly = ql.ma_nv",
            "desc": "Ghép mã quản lý của nhân viên với mã nhân viên của sếp."
          }
        ],
        "example": {
          "desc": "Dùng SELF JOIN hiển thị sơ đồ Nhân viên – Quản lý trên CSDL Quản lý nhân viên:",
          "sql": "SELECT nv.ho_ten AS nhan_vien, COALESCE(ql.ho_ten, 'Cấp cao nhất') AS quan_ly FROM nhan_vien nv LEFT JOIN nhan_vien ql ON nv.ma_quan_ly = ql.ma_nv ORDER BY nv.ma_nv LIMIT 6;"
        },
        "expectedOutput": {
          "cols": [
            "nhan_vien",
            "quan_ly"
          ],
          "rows": [
            [
              "Nguyễn Hoàng Nam",
              "Cấp cao nhất"
            ],
            [
              "Trần Minh Châu",
              "Nguyễn Hoàng Nam"
            ],
            [
              "Lê Quang Huy",
              "Nguyễn Hoàng Nam"
            ],
            [
              "Phạm Thu Trang",
              "Trần Minh Châu"
            ],
            [
              "Vũ Anh Tuấn",
              "Trần Minh Châu"
            ],
            [
              "Đỗ Lan Anh",
              "Lê Quang Huy"
            ]
          ]
        },
        "steps": [
          "Thử chế độ **FULL OUTER JOIN** và **CROSS JOIN** trên mô phỏng JOIN bên dưới để thấy rõ kết quả trực quan.",
          "Chọn CSDL \"5. Quản lý nhân viên\" trong SQL Lab và chạy ví dụ `SELF JOIN` ở trên.",
          "Thử chạy `SELECT l.ma_lop, m.ten_mon FROM lop l CROSS JOIN (SELECT 'Toán' AS ten_mon UNION ALL SELECT 'Tin') m;` để thấy cách sinh tổ hợp."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Sinh tổ hợp bằng CROSS JOIN",
          "task": "Trên CSDL Quản lý học sinh, ghép `lop` với danh sách 2 học kỳ (`HK1`, `HK2`) bằng `CROSS JOIN` để tạo bảng kế hoạch thi."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tìm cặp nhân viên cùng phòng ban bằng SELF JOIN",
          "task": "Trên CSDL Quản lý nhân viên (`hr`), dùng `SELF JOIN` liệt kê các cặp nhân viên KHÁC NHAU cùng phòng ban (mẹo: dùng `a.ma_nv < b.ma_nv` để không lặp cặp đối xứng!)."
        },
        "commonErrors": [
          {
            "err": "Dùng `INNER JOIN` thay vì `LEFT JOIN` trong SELF JOIN nhân viên – quản lý làm biến mất Giám đốc (người có `ma_quan_ly IS NULL`).",
            "fix": "Luôn dùng `LEFT JOIN` khi tự nối cây phân cấp để giữ lại nút gốc (root)."
          },
          {
            "err": "Dùng `SELF JOIN` tìm cặp đôi mà viết `a.id <> b.id` khiến cặp (An, Bình) và (Bình, An) bị lặp 2 lần.",
            "fix": "Dùng điều kiện chặt `a.id < b.id` để mỗi cặp không trùng tự thân và chỉ xuất hiện đúng 1 lần!"
          }
        ],
        "quiz": [
          {
            "q": "`FULL OUTER JOIN` giữa hai bảng A và B trả về tập bản ghi nào?",
            "opts": [
              "Toàn bộ các bản ghi khớp ở cả hai bảng, cộng thêm các bản ghi không khớp ở A và các bản ghi không khớp ở B (điền NULL ở phía thiếu)",
              "Chỉ phần giao nhau của A và B",
              "Tích Đề-các m × n dòng",
              "Chỉ các dòng bị trùng lặp"
            ],
            "ans": 0,
            "exp": "FULL OUTER JOIN là sự hợp nhất của LEFT JOIN và RIGHT JOIN."
          },
          {
            "q": "Hệ quản trị nào sau đây KHÔNG hỗ trợ trực tiếp từ khóa `FULL OUTER JOIN`?",
            "opts": [
              "MySQL",
              "PostgreSQL",
              "SQLite 3.45.2",
              "SQL Server"
            ],
            "ans": 0,
            "exp": "Trong MySQL phải mô phỏng FULL OUTER JOIN bằng `LEFT JOIN UNION RIGHT JOIN`."
          },
          {
            "q": "Bảng `mau_sac` có 4 dòng, bảng `kich_co` có 5 dòng. Câu lệnh `SELECT * FROM mau_sac CROSS JOIN kich_co;` trả về bao nhiêu dòng?",
            "opts": [
              "20 dòng",
              "9 dòng",
              "5 dòng",
              "4 dòng"
            ],
            "ans": 0,
            "exp": "CROSS JOIN tạo tích Đề-các với số dòng = 4 × 5 = 20."
          },
          {
            "q": "`CROSS JOIN` có sử dụng mệnh đề `ON` không?",
            "opts": [
              "Không! CROSS JOIN ghép mọi dòng bảng trái với mọi dòng bảng phải nên không có điều kiện ON",
              "Bắt buộc phải có ON",
              "Chỉ dùng ON khi có WHERE",
              "Phải dùng HAVING thay ON"
            ],
            "ans": 0,
            "exp": "CROSS JOIN không có mệnh đề ON."
          },
          {
            "q": "Để thực hiện `SELF JOIN` (tự nối một bảng với chính nó), yêu cầu BẮT BUỘC là gì?",
            "opts": [
              "Phải đặt 2 bí danh (alias) khác nhau cho hai lần xuất hiện của cùng bảng đó",
              "Phải tạo bản sao vật lý thành 2 bảng mới",
              "Phải dùng từ khóa SELF JOIN",
              "Chỉ dùng được trên bảng có khóa ngoại trỏ ra ngoài"
            ],
            "ans": 0,
            "exp": "Không có từ khóa \"SELF JOIN\" — ta dùng INNER/LEFT JOIN cùng một bảng với 2 bí danh khác nhau."
          },
          {
            "q": "Khi tìm cặp học sinh khác nhau cùng lớp bằng `hoc_sinh a JOIN hoc_sinh b ON a.ma_lop = b.ma_lop AND ...`, điều kiện nào tránh lặp lại cả `(An, Bình)` lẫn `(Bình, An)`?",
            "opts": [
              "AND a.ma_hs < b.ma_hs",
              "AND a.ma_hs <> b.ma_hs",
              "AND a.ma_hs = b.ma_hs",
              "Không cần điều kiện thêm"
            ],
            "ans": 0,
            "exp": "Dùng `<` vừa loại bỏ tự ghép (An, An) vừa loại bỏ cặp đảo ngược (Bình, An)."
          },
          {
            "q": "Tại sao khi hiển thị danh sách Nhân viên kèm tên Quản lý trực tiếp bằng SELF JOIN nên dùng `LEFT JOIN` thay vì `INNER JOIN`?",
            "opts": [
              "Để không làm mất Giám đốc (nhân viên cấp cao nhất có `ma_quan_ly IS NULL`)",
              "Vì SELF JOIN cấm dùng INNER JOIN",
              "Để tính tổng lương nhanh hơn",
              "Để tự động sắp xếp theo tên"
            ],
            "ans": 0,
            "exp": "Nút gốc của cây phân cấp không có cha (NULL), nên cần LEFT JOIN để giữ lại."
          },
          {
            "q": "Cách chuẩn để mô phỏng `A FULL OUTER JOIN B` trên MySQL là gì?",
            "opts": [
              "(SELECT ... FROM A LEFT JOIN B ON ...) UNION (SELECT ... FROM A RIGHT JOIN B ON ...)",
              "A INNER JOIN B",
              "A CROSS JOIN B",
              "A LEFT JOIN B UNION ALL A RIGHT JOIN B"
            ],
            "ans": 0,
            "exp": "Dùng `UNION` (không phải UNION ALL) để loại bỏ phần giao nhau bị lặp ở cả hai vế."
          },
          {
            "q": "Nguy cơ hiệu năng lớn nhất khi vô tình gây ra `CROSS JOIN` trên hai bảng lớn (mỗi bảng 100.000 dòng) là gì?",
            "opts": [
              "Sinh ra 10 tỷ dòng (100.000 × 100.000) gây tràn bộ nhớ và treo hệ thống",
              "Không ảnh hưởng gì",
              "Trả về 0 dòng",
              "Xóa mất dữ liệu gốc"
            ],
            "ans": 0,
            "exp": "Luôn kiểm tra kỹ điều kiện ON khi nối các bảng lớn!"
          },
          {
            "q": "Bài toán thực tế nào sau đây là ví dụ điển hình nhất của `CROSS JOIN`?",
            "opts": [
              "Tạo danh sách tất cả các biến thể sản phẩm từ bảng Danh sách Màu sắc và bảng Danh sách Kích cỡ",
              "Tìm nhân viên lương cao nhất",
              "Xóa học sinh nghỉ học",
              "Tính tổng doanh thu tháng 3"
            ],
            "ans": 0,
            "exp": "Tạo lưới tổ hợp (matrix) là ứng dụng cực kỳ sạch và hữu ích của CROSS JOIN."
          }
        ],
        "summary": "FULL OUTER JOIN giữ trọn hai bảng, CROSS JOIN sinh mọi tổ hợp m×n và SELF JOIN giải quyết gọn gàng mọi bài toán cây phân cấp và ghép cặp trong cùng một bảng."
      },
      {
        "id": 32,
        "title": "Bài 32. Truy vấn kết hợp nhiều bảng",
        "simId": "sim-join",
        "dbId": "sales",
        "objectives": [
          "Xâu chuỗi nối 3–4 bảng liên tiếp theo sơ đồ quan hệ ERD (ví dụ `khach_hang → don_hang → chi_tiet_don → san_pham`).",
          "Nhận diện và phòng tránh lỗi **Fan-out (nhân đôi số liệu tổng hợp)** khi nối nhiều nhánh quan hệ 1–n cùng lúc.",
          "Kết hợp nối đa bảng với `WHERE`, `GROUP BY`, `HAVING` và `ORDER BY` cho bài toán báo cáo doanh nghiệp thực tế."
        ],
        "coreTheory": [
          "Trong CSDL thực tế chuẩn hóa, một câu hỏi kinh doanh thường đòi hỏi đi qua chuỗi 3 đến 5 bảng liên tiếp theo đường dẫn khóa ngoại trên sơ đồ ERD. Ví dụ: để tính **tổng tiền đã chi của mỗi khách hàng**, ta nối nối tiếp: `khach_hang → don_hang → chi_tiet_don` (và nối thêm `san_pham` nếu cần lọc theo nhóm sản phẩm)!",
          "Cú pháp nối nhiều bảng cực kỳ mạch lạc: chỉ cần viết các mệnh đề `JOIN ... ON ...` nối tiếp nhau từ trên xuống dưới. Quy tắc vàng khi trộn `LEFT JOIN` và `INNER JOIN`: **một khi đã dùng `LEFT JOIN` cho bảng B, mọi bảng C nối tiếp từ B cũng phải dùng `LEFT JOIN`**, nếu không `INNER JOIN` phía sau sẽ vô tình xóa mất các dòng `NULL` bạn muốn giữ!",
          "**Cảnh báo lỗi Fan-out (Nhân đôi tổng)**: Nếu bảng `don_hang` nối đồng thời với 2 bảng con đều là quan hệ 1–n (ví dụ vừa nối `chi_tiet_don` vừa nối `lich_su_thanh_toan`), số dòng sẽ bị nhân chéo làm `SUM(tong_tien)` tăng vọt sai thực tế! Cách giải chuẩn là tổng hợp riêng từng nhánh bằng CTE/Subquery trước khi nối."
        ],
        "syntax": "-- Doanh thu chi tiết theo từng khách hàng (nối 3 bảng)\nSELECT\n  kh.ho_ten,\n  kh.thanh_pho,\n  COUNT(DISTINCT dh.ma_don) AS so_don,\n  COALESCE(SUM(ct.so_luong * ct.don_gia_ban), 0) AS tong_chi_tieu\nFROM khach_hang kh\nLEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh AND dh.trang_thai = 'Hoàn thành'\nLEFT JOIN chi_tiet_don ct ON dh.ma_don = ct.ma_don\nGROUP BY kh.ma_kh, kh.ho_ten, kh.thanh_pho\nORDER BY tong_chi_tieu DESC;",
        "dialectNotes": [
          "Chuẩn ANSI SQL: Xâu chuỗi nhiều `JOIN` và `COUNT(DISTINCT ...)` hoạt động đồng nhất trên SQLite, MySQL và PostgreSQL."
        ],
        "parts": [
          {
            "token": "LEFT JOIN don_hang dh ...",
            "desc": "Nối cấp 1: giữ mọi khách hàng, chỉ ghép đơn hoàn thành."
          },
          {
            "token": "LEFT JOIN chi_tiet_don ct ...",
            "desc": "Nối cấp 2: tiếp tục dùng LEFT JOIN để giữ khách có 0 đơn."
          },
          {
            "token": "COUNT(DISTINCT dh.ma_don)",
            "desc": "Rất quan trọng: 1 đơn có nhiều dòng chi tiết nên phải đếm DISTINCT mã đơn!"
          }
        ],
        "example": {
          "desc": "Tính tổng số đơn hoàn thành và tổng chi tiêu của từng khách hàng (nối 3 bảng):",
          "sql": "SELECT kh.ho_ten, COUNT(DISTINCT dh.ma_don) AS so_don, COALESCE(SUM(ct.so_luong * ct.don_gia_ban), 0) AS tong_chi FROM khach_hang kh LEFT JOIN don_hang dh ON kh.ma_kh = dh.ma_kh AND dh.trang_thai = 'Hoàn thành' LEFT JOIN chi_tiet_don ct ON dh.ma_don = ct.ma_don GROUP BY kh.ma_kh, kh.ho_ten ORDER BY tong_chi DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "so_don",
            "tong_chi"
          ],
          "rows": [
            [
              "Trần Thảo Vy",
              2,
              23600000
            ],
            [
              "Nguyễn Minh Khôi",
              2,
              16560000
            ],
            [
              "Lê Quốc Bảo",
              1,
              7800000
            ],
            [
              "Phạm Thanh Mai",
              1,
              2100000
            ],
            [
              "Vũ Đức Hải",
              0,
              0
            ],
            [
              "Đặng Thu Hà",
              0,
              0
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý bán hàng) và kiểm tra đường dẫn liên kết giữa 4 bảng `khach_hang`, `don_hang`, `chi_tiet_don`, `san_pham`.",
          "Chạy câu lệnh nối 3 bảng ở trên và quan sát tại sao phải dùng `COUNT(DISTINCT dh.ma_don)` thay vì `COUNT(dh.ma_don)`.",
          "Mở rộng thêm `JOIN san_pham sp ON ct.ma_sp = sp.ma_sp` để tính doanh thu theo từng `nhom_sp`."
        ],
        "practiceBasic": {
          "level": "Vận dụng",
          "title": "Tra cứu chi tiết mượn sách 3 bảng",
          "task": "Trên CSDL Thư viện (`library`), nối 3 bảng `phieu_muon`, `doc_gia`, `sach` để hiển thị tên độc giả, tên sách, ngày mượn và ngày trả."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Top sản phẩm bán chạy nhất theo doanh thu",
          "task": "Trên CSDL Quản lý bán hàng, nối `san_pham`, `chi_tiet_don`, `don_hang` (chỉ tính đơn Hoàn thành) để xếp hạng sản phẩm theo tổng doanh thu giảm dần."
        },
        "commonErrors": [
          {
            "err": "Dùng `COUNT(dh.ma_don)` sau khi nối thêm bảng `chi_tiet_don` làm 1 đơn hàng có 3 món bị đếm thành 3 đơn!",
            "fix": "Khi đã nối xuống bảng con chi tiết (1–n), luôn dùng `COUNT(DISTINCT dh.ma_don)` để đếm chính xác số đơn hàng."
          },
          {
            "err": "Dùng `LEFT JOIN` ở bảng 2 nhưng lại dùng `INNER JOIN` ở bảng 3 nối từ bảng 2 làm mất hết dòng NULL.",
            "fix": "Duy trì `LEFT JOIN` xuyên suốt chuỗi bảng phụ thuộc để bảo toàn trọn vẹn tập bản ghi gốc bên trái."
          }
        ],
        "quiz": [
          {
            "q": "Khi nối 3 bảng `khach_hang → don_hang → chi_tiet_don`, tại sao `COUNT(dh.ma_don)` thường đếm sai số đơn hàng?",
            "opts": [
              "Vì mỗi đơn hàng có nhiều dòng sản phẩm trong `chi_tiet_don` khiến mã đơn bị lặp lại; phải dùng `COUNT(DISTINCT dh.ma_don)`",
              "Vì SQL cấm đếm bảng thứ 2",
              "Vì ma_don luôn là NULL",
              "Vì phải dùng SUM(dh.ma_don)"
            ],
            "ans": 0,
            "exp": "Bảng con 1–n làm nhân số dòng của bảng cha, nên đếm số thực thể cha luôn cần DISTINCT."
          },
          {
            "q": "Nếu đã viết `FROM A LEFT JOIN B ON ...`, khi nối tiếp sang bảng C dựa vào cột của B mà vẫn muốn giữ các dòng của A không có B, ta phải dùng phép nối nào cho C?",
            "opts": [
              "LEFT JOIN C ON B.c_id = C.id",
              "INNER JOIN C ON B.c_id = C.id",
              "CROSS JOIN C",
              "RIGHT JOIN C ON B.c_id = C.id"
            ],
            "ans": 0,
            "exp": "INNER JOIN nối vào cột NULL của B sẽ xóa bỏ các dòng chưa có B!"
          },
          {
            "q": "Hiện tượng \"Fan-out\" (nhân đôi số liệu tổng hợp) khi nối nhiều bảng xảy ra khi nào?",
            "opts": [
              "Khi nối đồng thời một bảng cha với từ hai bảng con quan hệ 1–n độc lập rồi tính SUM/COUNT trực tiếp",
              "Khi nối 2 bảng có quan hệ 1–1",
              "Khi có mệnh đề ORDER BY",
              "Khi bảng chỉ có 1 cột"
            ],
            "ans": 0,
            "exp": "Giải pháp chuẩn là tổng hợp riêng từng nhánh con trong CTE/Subquery trước khi JOIN."
          },
          {
            "q": "Để xem tên học sinh, tên lớp và tên giáo viên chủ nhiệm từ 3 bảng `hoc_sinh`, `lop`, `giao_vien`, ta cần bao nhiêu phép `JOIN`?",
            "opts": [
              "2 phép JOIN (hoc_sinh nối lop, rồi lop nối giao_vien)",
              "3 phép JOIN",
              "1 phép JOIN",
              "4 phép JOIN"
            ],
            "ans": 0,
            "exp": "Để nối N bảng liên thông, ta cần ít nhất N − 1 phép JOIN."
          },
          {
            "q": "Trên CSDL Bán hàng, muốn tính tổng doanh thu theo từng `nhom_sp` (chỉ tính đơn `Hoàn thành`), cần nối tối thiểu những bảng nào?",
            "opts": [
              "`san_pham`, `chi_tiet_don` và `don_hang`",
              "Chỉ cần `san_pham`",
              "Chỉ cần `khach_hang` và `san_pham`",
              "Chỉ cần `don_hang`"
            ],
            "ans": 0,
            "exp": "`san_pham` có nhom_sp, `chi_tiet_don` có số lượng & giá bán, `don_hang` có trạng thái đơn."
          },
          {
            "q": "Mệnh đề `GROUP BY` khi nối 3 bảng để tính tổng chi tiêu theo từng khách hàng nên nhóm theo cột nào để an toàn khi 2 khách trùng tên?",
            "opts": [
              "GROUP BY kh.ma_kh, kh.ho_ten",
              "Chỉ GROUP BY kh.ho_ten",
              "GROUP BY ct.ma_sp",
              "Không cần GROUP BY"
            ],
            "ans": 0,
            "exp": "Luôn đưa khóa chính (`ma_kh`) vào GROUP BY để hai khách hàng trùng tên không bị gộp nhầm thành 1 người!"
          },
          {
            "q": "Khi nối 4 bảng trong cùng một câu truy vấn, cách đặt bí danh nào tốt nhất cho khả năng bảo trì?",
            "opts": [
              "Dùng viết tắt gợi nhớ rõ nghĩa như `kh`, `dh`, `ct`, `sp`",
              "Đặt `a, b, c, d` hoặc `t1, t2, t3, t4` bất kỳ",
              "Không đặt bí danh nào",
              "Đặt tên dài 40 ký tự"
            ],
            "ans": 0,
            "exp": "Bí danh gợi nhớ giúp đồng đội đọc hiểu ngay cột thuộc bảng nào."
          },
          {
            "q": "Để kiểm tra một truy vấn nối 3 bảng có bị nhân đôi dòng ngoài ý muốn không, cách kiểm tra nhanh nhất là gì?",
            "opts": [
              "Kiểm tra xem tổng số dòng hoặc tổng doanh thu trước và sau khi nối thêm bảng tham chiếu có giữ nguyên không",
              "Đổi sang chế độ tối",
              "Thêm LIMIT 1",
              "Đổi tên bí danh"
            ],
            "ans": 0,
            "exp": "Đối chiếu số dòng và tổng tiền ở từng bước thêm JOIN giúp phát hiện lỗi ghép sai ngay lập tức."
          },
          {
            "q": "Trong CSDL Quản lý điểm (`grades`), để in bảng điểm gồm tên học sinh, tên môn học và điểm trung bình môn, ta nối bảng `bang_diem` với hai bảng nào?",
            "opts": [
              "`hoc_sinh` và `mon_hoc`",
              "`lop` và `giao_vien`",
              "`khach_hang` và `san_pham`",
              "Chỉ cần nối `bang_diem` với chính nó"
            ],
            "ans": 0,
            "exp": "Bảng trung gian `bang_diem` chứa hai khóa ngoại trỏ về `hoc_sinh` và `mon_hoc`."
          },
          {
            "q": "Trước khi viết một câu truy vấn nối 4 bảng, bước chuẩn bị thông minh nhất là gì?",
            "opts": [
              "Xem sơ đồ ERD / cấu trúc khóa chính – khóa ngoại để vẽ sẵn đường đi nối giữa các bảng",
              "Gõ ngay SELECT * FROM cả 4 bảng",
              "Xóa hết khóa ngoại trước",
              "Viết ORDER BY trước"
            ],
            "ans": 0,
            "exp": "Đọc kỹ ERD và khóa ngoại trước giúp viết đúng JOIN ngay từ lần đầu tiên."
          }
        ],
        "summary": "Nối đa bảng theo đúng sơ đồ ERD, dùng COUNT(DISTINCT) tránh đếm trùng và giữ nhất quán chuỗi LEFT JOIN giúp giải quyết gọn mọi báo cáo nghiệp vụ phức tạp."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 8 – Liên kết nhiều bảng",
      "questions": [
        {
          "q": "Phép nối nào giữ lại TẤT CẢ các dòng của bảng bên trái và điền `NULL` cho bảng bên phải nếu không khớp?",
          "opts": [
            "LEFT JOIN",
            "INNER JOIN",
            "CROSS JOIN",
            "NATURAL INNER JOIN"
          ],
          "ans": 0,
          "exp": "LEFT JOIN bảo toàn 100% bảng bên trái."
        },
        {
          "q": "Để tìm sản phẩm chưa từng xuất hiện trong bất kỳ đơn hàng nào (`chi_tiet_don`), câu lệnh nào ĐÚNG?",
          "opts": [
            "SELECT sp.ten_sp FROM san_pham sp LEFT JOIN chi_tiet_don ct ON sp.ma_sp = ct.ma_sp WHERE ct.ma_sp IS NULL;",
            "SELECT sp.ten_sp FROM san_pham sp INNER JOIN chi_tiet_don ct ON sp.ma_sp = ct.ma_sp WHERE ct.ma_sp IS NULL;",
            "SELECT sp.ten_sp FROM san_pham sp CROSS JOIN chi_tiet_don ct;",
            "SELECT sp.ten_sp FROM san_pham sp RIGHT JOIN chi_tiet_don ct ON sp.ma_sp = ct.ma_sp;"
          ],
          "ans": 0,
          "exp": "Anti-Join: LEFT JOIN + lọc khóa bảng phải IS NULL."
        },
        {
          "q": "Để hiển thị mỗi nhân viên kèm tên người quản lý trực tiếp từ duy nhất một bảng `nhan_vien`, ta dùng kỹ thuật nào?",
          "opts": [
            "SELF JOIN (dùng LEFT JOIN bảng `nhan_vien` với chính nó bằng 2 bí danh khác nhau)",
            "CROSS JOIN",
            "UNION ALL",
            "GROUP BY ma_quan_ly"
          ],
          "ans": 0,
          "exp": "SELF JOIN xử lý chuẩn mọi mối quan hệ tự tham chiếu."
        },
        {
          "q": "Bảng A có 6 dòng, bảng B có 3 dòng. `A CROSS JOIN B` trả về bao nhiêu dòng?",
          "opts": [
            "18 dòng",
            "9 dòng",
            "6 dòng",
            "3 dòng"
          ],
          "ans": 0,
          "exp": "Tích Đề-các: 6 × 3 = 18 dòng."
        },
        {
          "q": "Khi nối `khach_hang LEFT JOIN don_hang LEFT JOIN chi_tiet_don`, vì sao đếm số đơn phải dùng `COUNT(DISTINCT dh.ma_don)`?",
          "opts": [
            "Tránh đếm lặp cùng 1 mã đơn qua nhiều dòng chi tiết sản phẩm",
            "Vì SQL cấm dùng COUNT(*)",
            "Để loại bỏ đơn có giá cao",
            "Để tính tổng tiền"
          ],
          "ans": 0,
          "exp": "DISTINCT loại trừ sự nhân bản mã đơn do quan hệ 1–n với chi_tiet_don."
        }
      ]
    }
  },
  {
    "id": 9,
    "title": "Chương 9. Truy vấn nâng cao",
    "desc": "Truy vấn con Subquery, kiểm tra tồn tại EXISTS/NOT EXISTS, phép toán tập hợp UNION/INTERSECT/EXCEPT và CTE (WITH).",
    "lessons": [
      {
        "id": 33,
        "title": "Bài 33. Subquery – Truy vấn con",
        "simId": "sim-where",
        "dbId": "school",
        "objectives": [
          "Phân biệt 3 dạng Subquery phổ biến: **Vô hướng (Scalar)** trả 1 giá trị, **Danh sách (List)** dùng với `IN`, và **Bảng dẫn xuất (Derived Table)** đặt trong `FROM`.",
          "Hiểu sự khác nhau giữa Subquery độc lập và **Correlated Subquery** (truy vấn con tương quan tham chiếu bảng ngoài).",
          "Áp dụng Subquery giải quyết các bài toán so sánh với giá trị trung bình/cực trị toàn bảng hoặc theo từng nhóm."
        ],
        "coreTheory": [
          "**Subquery (Truy vấn con)** là một câu lệnh `SELECT` được đặt gọn trong cặp ngoặc tròn `(...)` bên trong một câu lệnh SQL khác (`SELECT`, `FROM`, `WHERE`, `HAVING`, `INSERT`, `UPDATE`). Truy vấn con chạy để cung cấp giá trị đầu vào cho truy vấn bao ngoài.",
          "Ba vị trí vàng của Subquery: **(1) Trong `WHERE`** để so sánh với ngưỡng tính động (`WHERE diem_tb > (SELECT AVG(diem_tb) FROM hoc_sinh)`) hoặc lọc theo danh sách (`WHERE ma_kh IN (SELECT ma_kh FROM don_hang)`); **(2) Trong `FROM`** như một bảng tạm (bắt buộc đặt bí danh trong MySQL/PostgreSQL); **(3) Trong `SELECT`** để gắn thêm 1 giá trị thống kê (ví dụ chênh lệch so với điểm TB trường).",
          "**Correlated Subquery (Truy vấn con tương quan)** là truy vấn con có tham chiếu ngược tới một cột của truy vấn ngoài — ví dụ tìm học sinh có điểm cao hơn điểm trung bình CỦA CHÍNH LỚP MÌNH: `WHERE hs.diem_tb > (SELECT AVG(hs2.diem_tb) FROM hoc_sinh hs2 WHERE hs2.ma_lop = hs.ma_lop)`."
        ],
        "syntax": "-- Tìm các học sinh có điểm cao hơn điểm trung bình toàn trường\nSELECT\n  ho_ten,\n  ma_lop,\n  diem_tb,\n  ROUND(diem_tb - (SELECT AVG(diem_tb) FROM hoc_sinh), 2) AS chenh_lech_tb\nFROM hoc_sinh\nWHERE diem_tb > (SELECT AVG(diem_tb) FROM hoc_sinh)\nORDER BY diem_tb DESC;",
        "dialectNotes": [
          "Chuẩn ANSI SQL: Subquery vô hướng, Subquery với `IN`, và Correlated Subquery chạy đồng nhất trên SQLite, MySQL và PostgreSQL.",
          "Derived Table (`FROM (SELECT ...) AS t`): MySQL và PostgreSQL BẮT BUỘC đặt bí danh `AS t`; SQLite cho phép bỏ qua nhưng luôn nên đặt bí danh cho chuẩn!"
        ],
        "parts": [
          {
            "token": "(SELECT AVG(diem_tb) FROM hoc_sinh)",
            "desc": "Scalar Subquery trả về đúng 1 ô số thực (8.21) để so sánh trực tiếp."
          },
          {
            "token": "WHERE diem_tb > (...)",
            "desc": "Lọc các học sinh vượt trên ngưỡng trung bình động đó."
          },
          {
            "token": "diem_tb - (...)",
            "desc": "Tính ngay mức chênh lệch dương so với mặt bằng chung toàn trường."
          }
        ],
        "example": {
          "desc": "Lọc các học sinh có điểm trung bình cao hơn mức trung bình toàn trường:",
          "sql": "SELECT ho_ten, ma_lop, diem_tb FROM hoc_sinh WHERE diem_tb > (SELECT AVG(diem_tb) FROM hoc_sinh) ORDER BY diem_tb DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "ma_lop",
            "diem_tb"
          ],
          "rows": [
            [
              "Bùi Ngọc Hân",
              "12A1",
              9.4
            ],
            [
              "Nguyễn Thị Bình",
              "10A1",
              9.1
            ],
            [
              "Đỗ Minh Khoa",
              "11A1",
              8.9
            ],
            [
              "Trần Văn An",
              "10A1",
              8.6
            ],
            [
              "Phạm Minh Dung",
              "10A2",
              8.4
            ],
            [
              "Ngô Quang Minh",
              "12A1",
              8.3
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy ví dụ Subquery so sánh với điểm TB toàn trường.",
          "Nâng cấp thành Correlated Subquery để tìm các học sinh giỏi hơn điểm trung bình CỦA RIÊNG LỚP MÌNH.",
          "Thử dùng Derived Table `FROM (SELECT ma_lop, AVG(diem_tb) AS tb FROM hoc_sinh GROUP BY ma_lop) AS t` để tìm mức điểm TB lớp cao nhất."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Sản phẩm đắt hơn mức giá trung bình",
          "task": "Trên CSDL Quản lý bán hàng, dùng Subquery liệt kê các sản phẩm có `don_gia` cao hơn đơn giá trung bình của toàn bộ bảng `san_pham`."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Nhân viên lương cao hơn TB phòng ban (Correlated Subquery)",
          "task": "Trên CSDL Quản lý nhân viên (`hr`), tìm các nhân viên có `luong` cao hơn mức lương trung bình của chính phòng ban `ma_pb` mà họ đang công tác."
        },
        "commonErrors": [
          {
            "err": "Dùng toán tử `=` với Subquery trả về NHIỀU hơn 1 dòng (gây lỗi `subquery returns more than 1 row`).",
            "fix": "Khi Subquery có thể trả về nhiều dòng, phải dùng `IN` (hoặc `EXISTS`) thay cho dấu `=`!"
          },
          {
            "err": "Dùng `NOT IN (SELECT ...)` khi cột trong Subquery có thể chứa `NULL`, khiến toàn bộ truy vấn trả về 0 dòng!",
            "fix": "Luôn thêm `WHERE cot IS NOT NULL` bên trong Subquery của `NOT IN`, hoặc chuyển sang dùng `NOT EXISTS` (an toàn 100% với NULL)."
          }
        ],
        "quiz": [
          {
            "q": "Scalar Subquery (Truy vấn con vô hướng) được dùng với toán tử `=, >, <` phải trả về kết quả có kích thước thế nào?",
            "opts": [
              "Đúng 1 cột và tối đa 1 dòng (1 giá trị duy nhất)",
              "Nhiều cột và 1 dòng",
              "1 cột và 10 dòng",
              "Bất kỳ số cột nào"
            ],
            "ans": 0,
            "exp": "Toán tử so sánh vô hướng chỉ so được với 1 giá trị đơn lẻ."
          },
          {
            "q": "Nếu Subquery bên phải có thể trả về nhiều giá trị (ví dụ danh sách mã khách hàng ở Hà Nội), ta phải dùng toán tử nào thay cho `=`?",
            "opts": [
              "IN",
              "==",
              "BETWEEN",
              "LIKE"
            ],
            "ans": 0,
            "exp": "`WHERE ma_kh IN (SELECT ma_kh FROM khach_hang WHERE thanh_pho = 'Hà Nội')`."
          },
          {
            "q": "Điều gì xảy ra nếu dùng `WHERE ma_sach NOT IN (SELECT ma_sach FROM phieu_muon)` và bảng `phieu_muon` có 1 dòng `ma_sach` là `NULL`?",
            "opts": [
              "Câu lệnh trả về 0 dòng (tập rỗng) do logic 3 giá trị với NULL!",
              "Bỏ qua dòng NULL và chạy bình thường",
              "Trả về toàn bộ bảng sách",
              "Báo lỗi cú pháp"
            ],
            "ans": 0,
            "exp": "Đây là cạm bẫy kinh điển của `NOT IN` — hãy lọc `IS NOT NULL` hoặc dùng `NOT EXISTS`."
          },
          {
            "q": "Khi đặt một Subquery trong mệnh đề `FROM (...)` (Derived Table), yêu cầu bắt buộc trên MySQL và PostgreSQL là gì?",
            "opts": [
              "Phải đặt bí danh (alias) cho bảng truy vấn con đó (ví dụ `AS t`)",
              "Phải có mệnh đề LIMIT",
              "Không được chứa GROUP BY",
              "Phải có ORDER BY"
            ],
            "ans": 0,
            "exp": "MySQL và PostgreSQL báo lỗi nếu Derived Table thiếu bí danh."
          },
          {
            "q": "Correlated Subquery (Truy vấn con tương quan) khác gì Subquery thông thường?",
            "opts": [
              "Truy vấn con có tham chiếu tới cột của truy vấn ngoài và được đánh giá tương ứng cho từng dòng của truy vấn ngoài",
              "Truy vấn con chạy độc lập 1 lần duy nhất",
              "Truy vấn con chỉ đặt trong ORDER BY",
              "Không thể dùng chung với WHERE"
            ],
            "ans": 0,
            "exp": "Correlated Subquery liên kết trực tiếp với dòng hiện hành của câu truy vấn bao ngoài."
          },
          {
            "q": "Câu lệnh nào tìm ĐÚNG tất cả các sản phẩm có đơn giá cao nhất (kể cả khi có 2 sản phẩm đồng giá cao nhất)?",
            "opts": [
              "SELECT ten_sp, don_gia FROM san_pham WHERE don_gia = (SELECT MAX(don_gia) FROM san_pham);",
              "SELECT ten_sp, MAX(don_gia) FROM san_pham LIMIT 1;",
              "SELECT ten_sp FROM san_pham WHERE don_gia = MAX(don_gia);",
              "SELECT TOP 1 ten_sp FROM san_pham;"
            ],
            "ans": 0,
            "exp": "Subquery với MAX lấy trọn mọi bản ghi đồng hạng nhất."
          },
          {
            "q": "Ta có thể dùng Subquery để tính \"giá trị trung bình của các mức trung bình lớp\" không?",
            "opts": [
              "Có! Đặt truy vấn `GROUP BY ma_lop` trong `FROM (...) AS t` rồi tính `AVG(t.tb_lop)` ở truy vấn ngoài",
              "Có thể viết trực tiếp `AVG(AVG(diem_tb))`",
              "Không thể thực hiện trong SQL",
              "Chỉ làm được bằng Excel"
            ],
            "ans": 0,
            "exp": "SQL không cho lồng hàm tổng hợp trực tiếp `AVG(AVG(...))`; phải dùng Subquery hoặc CTE."
          },
          {
            "q": "Một Subquery nằm trong mệnh đề `WHERE` có cần đặt dấu chấm phẩy `;` bên trong cặp ngoặc `(...)` không?",
            "opts": [
              "Không! Dấu chấm phẩy `;` chỉ đặt ở cuối cùng toàn bộ câu lệnh ngoài",
              "Bắt buộc phải có `;` trong ngoặc",
              "Tùy số dòng",
              "Phải có 2 dấu `;`"
            ],
            "ans": 0,
            "exp": "Dấu `;` kết thúc câu lệnh; đặt bên trong ngoặc sẽ gây lỗi cú pháp ngay lập tức."
          },
          {
            "q": "So với Subquery lồng sâu 3–4 tầng, kỹ thuật nào hiện đại hơn giúp tách truy vấn thành các bước đặt tên rõ ràng dễ đọc?",
            "opts": [
              "Common Table Expression (CTE với từ khóa WITH)",
              "CROSS JOIN nhiều lần",
              "Dùng nhiều dấu phẩy trong FROM",
              "Tạo 10 bảng tạm vật lý"
            ],
            "ans": 0,
            "exp": "CTE (Bài 36) làm phẳng các Subquery lồng nhau cực kỳ gọn gàng."
          },
          {
            "q": "Trong `SELECT ho_ten, (SELECT COUNT(*) FROM don_hang dh WHERE dh.ma_kh = kh.ma_kh) AS so_don FROM khach_hang kh;`, Subquery đặt trong `SELECT` này thuộc loại nào?",
            "opts": [
              "Correlated Scalar Subquery (trả về đúng 1 số nguyên cho mỗi dòng khách hàng)",
              "Derived Table",
              "Set Operation",
              "CROSS JOIN"
            ],
            "ans": 0,
            "exp": "Subquery này tham chiếu `kh.ma_kh` từ bảng ngoài và trả 1 giá trị duy nhất cho mỗi khách hàng."
          }
        ],
        "summary": "Subquery cho phép lồng truy vấn linh hoạt trong WHERE, FROM và SELECT; luôn phân biệt Scalar (=) với List (IN) và cẩn trọng với NULL trong NOT IN."
      },
      {
        "id": 34,
        "title": "Bài 34. EXISTS và NOT EXISTS",
        "simId": "sim-where",
        "dbId": "library",
        "objectives": [
          "Hiểu cơ chế kiểm tra tồn tại kiểu Boolean (`TRUE/FALSE`) và **dừng sớm (short-circuit)** của `EXISTS` / `NOT EXISTS`.",
          "So sánh ưu thế vượt trội của `NOT EXISTS` so với `NOT IN` khi dữ liệu có giá trị `NULL`.",
          "Áp dụng `EXISTS` / `NOT EXISTS` để kiểm tra mối quan hệ tồn tại giữa hai bảng nhanh, sạch và không nhân đôi dòng như `JOIN`."
        ],
        "coreTheory": [
          "**`EXISTS (subquery)`** không quan tâm Subquery trả về cột gì hay giá trị gì — nó chỉ hỏi duy nhất một câu hỏi: *\"Truy vấn con này có trả về **ÍT NHẤT 1 DÒNG** hay không?\"*. Ngay khi tìm thấy dòng khớp ĐẦU TIÊN, bộ máy SQL dừng tìm kiếm ngay lập tức (**short-circuit**) và trả về `TRUE`! Do đó người ta hay viết `SELECT 1` bên trong `EXISTS` cho ngắn gọn.",
          "So với `JOIN` để lọc khách hàng đã từng đặt đơn (dễ làm nhân bản tên khách hàng nếu khách có 5 đơn, buộc phải thêm `DISTINCT`), dùng `WHERE EXISTS (SELECT 1 FROM don_hang dh WHERE dh.ma_kh = kh.ma_kh)` đảm bảo **mỗi khách hàng chỉ xuất hiện đúng 1 lần**, cực kỳ tự nhiên và rõ ý định (Semi-Join)!",
          "**`NOT EXISTS`** là vũ khí tối thượng thay thế `NOT IN` vì nó **KHÔNG BAO GIỜ bị mắc bẫy `NULL`**! Dù bảng con có chứa bao nhiêu giá trị `NULL` đi nữa, `NOT EXISTS` vẫn trả về kết quả chính xác 100%."
        ],
        "syntax": "-- Tìm các cuốn sách CHƯA TỪNG được mượn (an toàn tuyệt đối với NULL)\nSELECT s.ma_sach, s.ten_sach, s.the_loai\nFROM sach s\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM phieu_muon pm\n  WHERE pm.ma_sach = s.ma_sach\n)\nORDER BY s.ma_sach;",
        "dialectNotes": [
          "Chuẩn ANSI SQL: `EXISTS` và `NOT EXISTS` hoạt động đồng nhất 100% trên SQLite, MySQL, PostgreSQL, SQL Server và Oracle."
        ],
        "parts": [
          {
            "token": "WHERE NOT EXISTS (...)",
            "desc": "Chỉ giữ những cuốn sách mà truy vấn con bên trong không tìm thấy dòng phiếu mượn nào."
          },
          {
            "token": "SELECT 1",
            "desc": "Quy ước chuẩn: vì EXISTS chỉ kiểm tra có dòng hay không chứ không đọc nội dung cột."
          },
          {
            "token": "WHERE pm.ma_sach = s.ma_sach",
            "desc": "Điều kiện tương quan liên kết cuốn sách đang xét với bảng phiếu mượn."
          }
        ],
        "example": {
          "desc": "Tìm các đầu sách chưa từng có lượt mượn nào trong CSDL Quản lý thư viện:",
          "sql": "SELECT s.ma_sach, s.ten_sach FROM sach s WHERE NOT EXISTS (SELECT 1 FROM phieu_muon pm WHERE pm.ma_sach = s.ma_sach) ORDER BY s.ma_sach;"
        },
        "expectedOutput": {
          "cols": [
            "ma_sach",
            "ten_sach"
          ],
          "rows": [
            [
              6,
              "Cấu trúc dữ liệu & Giải thuật"
            ]
          ]
        },
        "steps": [
          "Chọn CSDL mẫu \"3. Quản lý thư viện\" trên SQL Lab và chạy ví dụ `NOT EXISTS` ở trên.",
          "Đổi `NOT EXISTS` thành `EXISTS` để liệt kê danh sách các đầu sách ĐÃ TỪNG được mượn mà không hề bị trùng dòng!",
          "Thử tìm các khách hàng đã từng mua ít nhất 1 đơn \"Hoàn thành\" trên CSDL Bán hàng bằng `EXISTS`."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Khách hàng đã từng đặt đơn",
          "task": "Trên CSDL Quản lý bán hàng, dùng `EXISTS` liệt kê `ma_kh, ho_ten` các khách hàng có ít nhất 1 đơn hàng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Độc giả chưa có phiếu mượn quá hạn / chưa trả",
          "task": "Trên CSDL Thư viện, dùng `NOT EXISTS` tìm các độc giả hiện không có phiếu mượn nào đang giữ sách (`ngay_tra IS NULL`)."
        },
        "commonErrors": [
          {
            "err": "Quên viết điều kiện tương quan (`WHERE pm.ma_sach = s.ma_sach`) bên trong `EXISTS(...)`!",
            "fix": "Nếu thiếu điều kiện nối với bảng ngoài, `EXISTS` sẽ luôn TRUE (hoặc luôn FALSE) cho TẤT CẢ mọi dòng của bảng ngoài!"
          },
          {
            "err": "Nhầm tưởng `SELECT NULL` bên trong `EXISTS` làm `EXISTS` trả về FALSE.",
            "fix": "`EXISTS (SELECT NULL FROM ...)` vẫn trả TRUE nếu có ít nhất 1 dòng trả về, vì nó kiểm tra sự tồn tại của DÒNG chứ không phải giá trị cột!"
          }
        ],
        "quiz": [
          {
            "q": "Toán tử `EXISTS (subquery)` trả về kiểu giá trị nào?",
            "opts": [
              "Giá trị logic TRUE (nếu subquery có ít nhất 1 dòng) hoặc FALSE (nếu 0 dòng)",
              "Số lượng dòng của subquery",
              "Giá trị cột đầu tiên của subquery",
              "Chuỗi văn bản"
            ],
            "ans": 0,
            "exp": "EXISTS chỉ kiểm tra tính tồn tại của bản ghi thỏa mãn."
          },
          {
            "q": "Tại sao các lập trình viên SQL thường viết `EXISTS (SELECT 1 FROM ...)` thay vì `SELECT *`?",
            "opts": [
              "Nhấn mạnh rằng nội dung cột không quan trọng — EXISTS chỉ kiểm tra có tồn tại dòng hay không",
              "Vì `SELECT *` bị báo lỗi cú pháp trong EXISTS",
              "Vì `SELECT 1` chỉ cho phép bảng có 1 dòng",
              "Để cộng thêm 1 vào kết quả"
            ],
            "ans": 0,
            "exp": "Về mặt bộ tối ưu SQL hiện đại cả `SELECT 1` và `SELECT *` tương đương nhau, nhưng `SELECT 1` thể hiện ý định rất rõ ràng."
          },
          {
            "q": "Ưu điểm an toàn lớn nhất của `NOT EXISTS` so với `NOT IN (subquery)` là gì?",
            "opts": [
              "NOT EXISTS không bao giờ bị sai kết quả trả về rỗng khi bảng con chứa giá trị NULL",
              "NOT EXISTS viết ít chữ hơn NOT IN",
              "NOT IN không chạy được trên SQLite",
              "NOT EXISTS tự động sắp xếp dữ liệu"
            ],
            "ans": 0,
            "exp": "NOT EXISTS an toàn 100% trước bẫy 3-valued logic của NULL."
          },
          {
            "q": "Chuyện gì xảy ra nếu bạn quên viết điều kiện nối với bảng ngoài bên trong `WHERE EXISTS (SELECT 1 FROM don_hang)`?",
            "opts": [
              "Vì bảng `don_hang` có dữ liệu nên `EXISTS` luôn TRUE → trả về TẤT CẢ khách hàng (kể cả người chưa mua)!",
              "Báo lỗi cú pháp ngay lập tức",
              "Trả về 0 dòng",
              "Chỉ trả về 1 dòng đầu tiên"
            ],
            "ans": 0,
            "exp": "Luôn phải có mệnh đề WHERE tương quan nối cột bảng trong với bảng ngoài!"
          },
          {
            "q": "Cơ chế \"Short-circuit\" (dừng sớm) của `EXISTS` hoạt động như thế nào?",
            "opts": [
              "Ngay khi tìm thấy bản ghi khớp đầu tiên ở bảng con, SQL lập tức trả TRUE cho dòng hiện tại mà không cần quét tiếp",
              "Chỉ kiểm tra 10 dòng cuối của bảng",
              "Bỏ qua hoàn toàn Index",
              "Tự động dừng sau 1 giây"
            ],
            "ans": 0,
            "exp": "Nhờ dừng sớm kết hợp Index trên khóa ngoại, EXISTS có hiệu năng rất ấn tượng."
          },
          {
            "q": "So với `INNER JOIN` để lọc danh sách khách hàng đã có đơn hàng, `EXISTS` có lợi thế gì?",
            "opts": [
              "Không làm nhân đôi bản ghi khách hàng (không cần tốn chi phí `DISTINCT` để khử trùng)",
              "Hiển thị được cả các cột của bảng `don_hang`",
              "Tính được tổng tiền đơn hàng trực tiếp",
              "Không cần viết mệnh đề FROM"
            ],
            "ans": 0,
            "exp": "Khi chỉ cần kiểm tra tồn tại mà không cần lấy cột từ bảng con, EXISTS rất sạch."
          },
          {
            "q": "Nếu bảng `phieu_muon` đang hoàn toàn rỗng (0 dòng), thì `SELECT * FROM sach WHERE NOT EXISTS (SELECT 1 FROM phieu_muon WHERE phieu_muon.ma_sach = sach.ma_sach);` trả về gì?",
            "opts": [
              "Toàn bộ các cuốn sách trong bảng `sach`",
              "0 dòng",
              "NULL",
              "Báo lỗi bảng rỗng"
            ],
            "ans": 0,
            "exp": "Không có phiếu mượn nào nên NOT EXISTS đúng cho mọi cuốn sách."
          },
          {
            "q": "Điều gì xảy ra nếu viết `WHERE EXISTS (SELECT NULL FROM don_hang dh WHERE dh.ma_kh = kh.ma_kh)`?",
            "opts": [
              "Vẫn hoạt động bình thường và trả về TRUE cho mọi khách hàng có đơn hàng!",
              "Luôn trả về FALSE vì có chữ NULL",
              "Báo lỗi cú pháp",
              "Chỉ lấy khách hàng có mã NULL"
            ],
            "ans": 0,
            "exp": "EXISTS kiểm tra sự tồn tại của DÒNG kết quả chứ không kiểm tra giá trị ô có phải NULL hay không."
          },
          {
            "q": "Trong đại số quan hệ, phép lọc bằng `EXISTS` và `NOT EXISTS` có tên gọi chuyên môn lần lượt là gì?",
            "opts": [
              "Semi-Join và Anti-Join",
              "Cross-Join và Full-Join",
              "Self-Join và Outer-Join",
              "Union và Intersect"
            ],
            "ans": 0,
            "exp": "Semi-Join giữ các dòng bên trái có khớp; Anti-Join giữ các dòng bên trái không khớp."
          },
          {
            "q": "Khi nào ta NÊN dùng `JOIN` thay vì `EXISTS`?",
            "opts": [
              "Khi cần hiển thị các cột dữ liệu nằm bên trong bảng thứ hai (ví dụ tên sản phẩm, ngày đặt) trong kết quả SELECT",
              "Khi chỉ muốn kiểm tra có tồn tại hay không",
              "Khi muốn tránh nhân đôi dòng",
              "Khi bảng con có nhiều NULL"
            ],
            "ans": 0,
            "exp": "EXISTS không thể đưa cột của bảng con ra mệnh đề SELECT bên ngoài — lúc đó cần JOIN."
          }
        ],
        "summary": "EXISTS (Semi-Join) và NOT EXISTS (Anti-Join) nhanh nhờ cơ chế dừng sớm, không làm nhân đôi bản ghi và hoàn toàn miễn nhiễm với bẫy NULL của NOT IN."
      },
      {
        "id": 35,
        "title": "Bài 35. UNION, UNION ALL, INTERSECT và EXCEPT",
        "simId": "sim-logic",
        "dbId": "school",
        "objectives": [
          "Gộp dọc kết quả của nhiều câu truy vấn `SELECT` bằng các phép toán tập hợp: `UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`.",
          "Phân biệt hiệu năng và kết quả giữa `UNION` (khử trùng lặp) và `UNION ALL` (giữ nguyên toàn bộ, nhanh hơn).",
          "Nắm 3 quy tắc tương thích cột và khác biệt hỗ trợ giữa SQLite, PostgreSQL và MySQL."
        ],
        "coreTheory": [
          "Nếu `JOIN` ghép hai bảng theo **chiều ngang** (thêm cột), thì các phép toán tập hợp (**Set Operations**) ghép kết quả của hai câu truy vấn theo **chiều dọc** (thêm dòng)!",
          "Bốn phép toán tập hợp chuẩn ANSI SQL: **(1) `UNION`** hợp hai tập kết quả và **tự động loại bỏ các dòng trùng lặp**; **(2) `UNION ALL`** nối thẳng hai tập kết quả, **giữ nguyên cả dòng trùng** (nhanh hơn nhiều vì không phải sắp xếp/băm để khử trùng!); **(3) `INTERSECT`** lấy **phần giao** (các dòng xuất hiện ở CẢ HAI truy vấn); **(4) `EXCEPT`** lấy **phần hiệu** (các dòng có ở truy vấn 1 nhưng KHÔNG có ở truy vấn 2).",
          "**Quy tắc bắt buộc**: (1) Tất cả các câu `SELECT` tham gia phải có **cùng số lượng cột** và kiểu dữ liệu tương thích theo từng vị trí; (2) Tên cột kết quả lấy theo câu `SELECT` đầu tiên; (3) `ORDER BY` và `LIMIT` cho toàn bộ kết quả đặt ở **cuối cùng** sau câu `SELECT` cuối."
        ],
        "syntax": "-- Gộp danh sách Giáo viên và Học sinh thành một danh bạ chung có phân loại\nSELECT ho_ten, 'Giáo viên' AS vai_tro FROM giao_vien\nUNION ALL\nSELECT ho_ten, 'Học sinh' AS vai_tro FROM hoc_sinh\nORDER BY vai_tro, ho_ten;",
        "dialectNotes": [
          "SQLite 3.45.2 (SQL Lab) & PostgreSQL: Hỗ trợ đầy đủ cả 4 phép `UNION`, `UNION ALL`, `INTERSECT` và `EXCEPT`.",
          "MySQL: Hỗ trợ `UNION`/`UNION ALL` ở mọi bản; chỉ hỗ trợ `INTERSECT` và `EXCEPT` từ **MySQL 8.0.31+** (Oracle dùng từ khóa `MINUS` thay cho `EXCEPT`)."
        ],
        "parts": [
          {
            "token": "SELECT ho_ten, 'Giáo viên' AS vai_tro",
            "desc": "Truy vấn 1 gồm 2 cột; tên cột đầu ra lấy từ đây (`ho_ten`, `vai_tro`)."
          },
          {
            "token": "UNION ALL",
            "desc": "Nối dọc không khử trùng vì hai nhóm đã khác cột vai_tro — tối ưu tốc độ tối đa."
          },
          {
            "token": "ORDER BY vai_tro, ho_ten",
            "desc": "Sắp xếp toàn bộ tập kết quả gộp sau cùng."
          }
        ],
        "example": {
          "desc": "Tìm các mã lớp có học sinh điểm >= 9.0 bằng phép giao hoặc gộp danh bạ Giáo viên + Học sinh:",
          "sql": "SELECT ho_ten, 'Giáo viên' AS vai_tro FROM giao_vien UNION ALL SELECT ho_ten, 'Học sinh' AS vai_tro FROM hoc_sinh ORDER BY vai_tro, ho_ten LIMIT 6;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "vai_tro"
          ],
          "rows": [
            [
              "Lê Văn Hùng",
              "Giáo viên"
            ],
            [
              "Nguyễn Thị Lan",
              "Giáo viên"
            ],
            [
              "Phạm Quốc Thắng",
              "Giáo viên"
            ],
            [
              "Trần Thị Mai",
              "Giáo viên"
            ],
            [
              "Bùi Ngọc Hân",
              "Học sinh"
            ],
            [
              "Hoàng Gia Em",
              "Học sinh"
            ]
          ]
        },
        "steps": [
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy ví dụ `UNION ALL` gộp danh bạ giáo viên và học sinh.",
          "Thử dùng `EXCEPT` trên CSDL Thư viện: lấy tất cả `ma_sach` từ bảng `sach` `EXCEPT` danh sách `ma_sach` trong `phieu_muon` để tìm sách chưa từng được mượn!",
          "Thử dùng `INTERSECT` tìm các lớp có CẢ học sinh Nam lẫn học sinh Nữ."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Gộp danh bạ bằng UNION ALL",
          "task": "Trên CSDL Quản lý khách sạn (`hotel`), dùng `UNION ALL` gộp danh sách thành phố hoặc tạo bảng tổng hợp tên khách và tên phòng kèm nhãn loại."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tìm tập hiệu bằng EXCEPT và tập giao bằng INTERSECT",
          "task": "Trên CSDL Quản lý bán hàng, dùng `EXCEPT` tìm mã các khách hàng trong `khach_hang` chưa từng xuất hiện trong `don_hang`; dùng `INTERSECT` tìm mã khách hàng vừa có đơn \"Hoàn thành\" vừa có đơn khác."
        },
        "commonErrors": [
          {
            "err": "Hai câu `SELECT` hai bên `UNION` có số lượng cột khác nhau (ví dụ bên trái 3 cột, bên phải 2 cột).",
            "fix": "Mọi câu SELECT trong phép toán tập hợp bắt buộc có số lượng cột bằng nhau (có thể đệm giá trị hằng như `NULL AS ghi_chu`)."
          },
          {
            "err": "Lạm dụng `UNION` thay cho `UNION ALL` khi dữ liệu vốn không thể trùng (như đã gắn cột nhãn phân loại khác nhau).",
            "fix": "Ưu tiên `UNION ALL` bất cứ khi nào không cần khử trùng để tiết kiệm thời gian sắp xếp/băm."
          }
        ],
        "quiz": [
          {
            "q": "Sự khác nhau chính giữa `UNION` và `UNION ALL` là gì?",
            "opts": [
              "UNION tự động loại bỏ các dòng trùng lặp; UNION ALL giữ nguyên tất cả các dòng và chạy nhanh hơn",
              "UNION ghép ngang, UNION ALL ghép dọc",
              "UNION ALL tự động sắp xếp tăng dần",
              "Hai lệnh hoàn toàn giống nhau"
            ],
            "ans": 0,
            "exp": "Nếu chắc chắn không cần khử trùng, luôn dùng UNION ALL để tối ưu hiệu năng."
          },
          {
            "q": "Điều kiện bắt buộc để kết hợp hai câu `SELECT` bằng `UNION`, `INTERSECT` hoặc `EXCEPT` là gì?",
            "opts": [
              "Hai câu SELECT phải có cùng số lượng cột và kiểu dữ liệu tương thích ở từng vị trí",
              "Hai bảng phải có khóa ngoại nối với nhau",
              "Hai bảng phải có cùng tên",
              "Hai bảng phải có cùng số dòng"
            ],
            "ans": 0,
            "exp": "Set Operations chỉ yêu cầu cấu trúc cột đầu ra khớp nhau theo vị trí."
          },
          {
            "q": "Phép toán tập hợp nào trả về các bản ghi có mặt ở truy vấn THỨ NHẤT nhưng KHÔNG có mặt ở truy vấn THỨ HAI?",
            "opts": [
              "EXCEPT (hoặc MINUS trong Oracle)",
              "INTERSECT",
              "UNION",
              "CROSS JOIN"
            ],
            "ans": 0,
            "exp": "EXCEPT thực hiện phép trừ tập hợp A \\ B."
          },
          {
            "q": "Phép toán tập hợp nào trả về các bản ghi xuất hiện đồng thời trong CẢ HAI tập kết quả?",
            "opts": [
              "INTERSECT",
              "UNION ALL",
              "EXCEPT",
              "LEFT JOIN"
            ],
            "ans": 0,
            "exp": "INTERSECT thực hiện phép giao A ∩ B."
          },
          {
            "q": "Trong câu lệnh `SELECT ma_hs AS id, ho_ten AS ten FROM hoc_sinh UNION SELECT ma_gv, ho_ten FROM giao_vien;`, tên cột của bảng kết quả là gì?",
            "opts": [
              "`id` và `ten` (luôn lấy tên cột từ câu SELECT đầu tiên)",
              "`ma_gv` và `ho_ten`",
              "Tự động đổi thành col1, col2",
              "Báo lỗi vì khác tên cột"
            ],
            "ans": 0,
            "exp": "Tên cột hiển thị luôn được quyết định bởi câu SELECT đầu tiên."
          },
          {
            "q": "Vị trí ĐÚNG để đặt mệnh đề `ORDER BY` nhằm sắp xếp toàn bộ kết quả sau khi `UNION` là ở đâu?",
            "opts": [
              "Ở cuối cùng sau câu SELECT cuối cùng",
              "Ở sau câu SELECT đầu tiên",
              "Đặt trước chữ UNION",
              "Không thể dùng ORDER BY với UNION"
            ],
            "ans": 0,
            "exp": "ORDER BY toàn cục luôn nằm ở cuối toàn bộ biểu thức tập hợp."
          },
          {
            "q": "Khác biệt cơ bản giữa `JOIN` và `UNION` là gì?",
            "opts": [
              "JOIN ghép bảng theo chiều NGANG (thêm cột theo khóa nối); UNION ghép kết quả theo chiều DỌC (thêm dòng)",
              "JOIN chỉ dùng cho số, UNION chỉ dùng cho chữ",
              "UNION cần khóa ngoại còn JOIN thì không",
              "JOIN luôn nhanh hơn UNION"
            ],
            "ans": 0,
            "exp": "Nắm trực quan \"JOIN ngang – UNION dọc\" giúp chọn đúng công cụ ngay lập tức."
          },
          {
            "q": "Phép toán `INTERSECT` và `EXCEPT` được hỗ trợ từ phiên bản MySQL nào?",
            "opts": [
              "MySQL 8.0.31 trở lên (các bản MySQL cũ hơn chưa hỗ trợ)",
              "MySQL 5.0",
              "MySQL vẫn chưa hỗ trợ ở bất kỳ bản nào",
              "Chỉ có trên MySQL 4"
            ],
            "ans": 0,
            "exp": "SQLite và PostgreSQL hỗ trợ sẵn, còn MySQL mới bổ sung chính thức từ bản 8.0.31."
          },
          {
            "q": "Trong `SELECT 1 AS x UNION ALL SELECT 1 AS x UNION ALL SELECT 2 AS x;`, kết quả có bao nhiêu dòng?",
            "opts": [
              "3 dòng (1, 1, 2)",
              "2 dòng (1, 2)",
              "1 dòng",
              "0 dòng"
            ],
            "ans": 0,
            "exp": "UNION ALL giữ nguyên mọi bản sao trùng lặp."
          },
          {
            "q": "Trong `SELECT 1 AS x UNION SELECT 1 AS x UNION SELECT 2 AS x;`, kết quả có bao nhiêu dòng?",
            "opts": [
              "2 dòng (1, 2)",
              "3 dòng (1, 1, 2)",
              "1 dòng",
              "Báo lỗi"
            ],
            "ans": 0,
            "exp": "UNION tự động khử trùng các dòng giống nhau."
          }
        ],
        "summary": "UNION/UNION ALL nối dọc dữ liệu, INTERSECT lấy phần giao và EXCEPT lấy phần hiệu — giúp xử lý các bài toán so sánh tập hợp cực kỳ gọn gàng."
      },
      {
        "id": 36,
        "title": "Bài 36. Common Table Expression – CTE",
        "simId": "sim-analytics",
        "dbId": "sales",
        "objectives": [
          "Viết thành thạo **CTE (`WITH ten_cte AS (...)`)** để chia nhỏ các truy vấn phức tạp thành từng bước đặt tên mạch lạc.",
          "Xâu chuỗi nhiều CTE liên tiếp nhau (cách nhau bởi dấu phẩy) để thay thế các Subquery lồng nhau rối rắm.",
          "Hiểu ý tưởng **Recursive CTE (`WITH RECURSIVE`)** để sinh dãy số hoặc duyệt cây phân cấp tổ chức."
        ],
        "coreTheory": [
          "**CTE (Common Table Expression)** được khai báo bằng từ khóa **`WITH`** ở đầu câu lệnh — nó tạo ra một \"bảng kết quả tạm có tên\" chỉ tồn tại trong phạm vi duy nhất câu truy vấn ngay sau nó. Thay vì nhồi 3–4 tầng `SELECT` lồng nhau khó đọc, CTE giúp bạn viết SQL tuần tự từ trên xuống dưới như các bước lập trình sạch sẽ!",
          "Bạn có thể khai báo **nhiều CTE liên tiếp** trong cùng một khối `WITH` (ngăn cách nhau bằng dấu phẩy `,`, không lặp lại chữ `WITH`), trong đó CTE phía sau có thể truy vấn trực tiếp kết quả của CTE phía trước, và thậm chí tái sử dụng cùng 1 CTE nhiều lần trong câu truy vấn chính!",
          "**Recursive CTE (`WITH RECURSIVE`)** cho phép CTE tự gọi lại chính nó gồm 2 phần nối bằng `UNION ALL`: phần neo (Anchor) khởi tạo và phần đệ quy (Recursive) mở rộng có điều kiện dừng — ứng dụng tuyệt vời để sinh chuỗi ngày/số liên tục hoặc duyệt cây quản lý nhiều cấp (Giám đốc → Trưởng phòng → Nhân viên)."
        ],
        "syntax": "-- CTE 2 bước: Tính doanh thu từng khách hàng rồi phân hạng VIP\nWITH doanh_thu_kh AS (\n  SELECT dh.ma_kh, SUM(ct.so_luong * ct.don_gia_ban) AS tong_tien\n  FROM don_hang dh\n  JOIN chi_tiet_don ct ON dh.ma_don = ct.ma_don\n  WHERE dh.trang_thai = 'Hoàn thành'\n  GROUP BY dh.ma_kh\n)\nSELECT\n  kh.ho_ten,\n  COALESCE(dt.tong_tien, 0) AS tong_tien,\n  CASE WHEN COALESCE(dt.tong_tien, 0) >= 15000000 THEN 'VIP' ELSE 'Thường' END AS phan_hang\nFROM khach_hang kh\nLEFT JOIN doanh_thu_kh dt ON kh.ma_kh = dt.ma_kh\nORDER BY tong_tien DESC;",
        "dialectNotes": [
          "SQLite 3.8.3+ (SQL Lab chạy 3.45.2), PostgreSQL, MySQL 8.0+: Đều hỗ trợ đầy đủ cả `WITH` (CTE thường) và `WITH RECURSIVE` (CTE đệ quy).",
          "Lưu ý: MySQL 5.7 trở xuống chưa hỗ trợ CTE — chỉ dùng được từ MySQL 8.0+."
        ],
        "parts": [
          {
            "token": "WITH doanh_thu_kh AS (...)",
            "desc": "Định nghĩa bảng tạm logic bước 1 tính tổng tiền từng khách."
          },
          {
            "token": "LEFT JOIN doanh_thu_kh dt",
            "desc": "Truy vấn chính dùng CTE hệt như một bảng thông thường."
          },
          {
            "token": "CASE WHEN ... THEN 'VIP'",
            "desc": "Bước 2 phân hạng sạch sẽ mà không phải lặp lại công thức SUM phức tạp."
          }
        ],
        "example": {
          "desc": "Dùng CTE tính doanh thu hoàn thành và phân hạng khách hàng VIP:",
          "sql": "WITH doanh_thu_kh AS (SELECT dh.ma_kh, SUM(ct.so_luong * ct.don_gia_ban) AS tong_tien FROM don_hang dh JOIN chi_tiet_don ct ON dh.ma_don = ct.ma_don WHERE dh.trang_thai = 'Hoàn thành' GROUP BY dh.ma_kh) SELECT kh.ho_ten, COALESCE(dt.tong_tien, 0) AS tong_tien, CASE WHEN COALESCE(dt.tong_tien, 0) >= 15000000 THEN 'VIP' ELSE 'Thường' END AS hang FROM khach_hang kh LEFT JOIN doanh_thu_kh dt ON kh.ma_kh = dt.ma_kh ORDER BY tong_tien DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "tong_tien",
            "hang"
          ],
          "rows": [
            [
              "Trần Thảo Vy",
              23600000,
              "VIP"
            ],
            [
              "Nguyễn Minh Khôi",
              16560000,
              "VIP"
            ],
            [
              "Lê Quốc Bảo",
              7800000,
              "Thường"
            ],
            [
              "Phạm Thanh Mai",
              2100000,
              "Thường"
            ],
            [
              "Vũ Đức Hải",
              0,
              "Thường"
            ],
            [
              "Đặng Thu Hà",
              0,
              "Thường"
            ]
          ]
        },
        "steps": [
          "Chạy ví dụ CTE phân hạng khách hàng VIP trên SQL Lab (CSDL Quản lý bán hàng).",
          "Thử chạy một Recursive CTE sinh dãy số từ 1 đến 5: `WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 5) SELECT n FROM seq;`.",
          "Thử viết CTE 2 bước trên CSDL Học sinh: bước 1 tính `tb_lop` từng lớp, bước 2 nối với `hoc_sinh` để lọc học sinh cao hơn TB lớp mình."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Dùng CTE lọc lớp điểm giỏi",
          "task": "Trên CSDL Quản lý học sinh, tạo CTE `thong_ke_lop` tính sĩ số và điểm TB mỗi lớp, sau đó truy vấn các lớp có điểm TB cao hơn điểm TB trung bình của các lớp."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "CTE đệ quy sinh bảng nhân / chuỗi cấp bậc",
          "task": "Dùng `WITH RECURSIVE` trên SQL Lab để sinh dãy số từ 1 đến 10 kèm cột bình phương `n * n` (nhớ luôn có điều kiện dừng `WHERE n < 10`!)."
        },
        "commonErrors": [
          {
            "err": "Viết dấu chấm phẩy `;` giữa khối `WITH ... AS (...)` và câu `SELECT` chính!",
            "fix": "CTE và câu SELECT chính là MỘT câu lệnh duy nhất — tuyệt đối không đặt dấu `;` giữa chúng."
          },
          {
            "err": "Quên điều kiện dừng (`WHERE n < ...`) trong `WITH RECURSIVE` gây vòng lặp vô hạn!",
            "fix": "Luôn kiểm tra kỹ điều kiện dừng của nhánh đệ quy (trên SQL Lab, bộ ngắt timeout tự động của Web Worker sẽ bảo vệ trình duyệt nếu bạn lỡ quên!)."
          }
        ],
        "quiz": [
          {
            "q": "Từ khóa nào dùng để khai báo một Common Table Expression (CTE)?",
            "opts": [
              "WITH",
              "DEFINE",
              "TEMP",
              "DECLARE"
            ],
            "ans": 0,
            "exp": "Cú pháp chuẩn là `WITH ten_cte AS (SELECT ...) SELECT ...;`."
          },
          {
            "q": "Phạm vi tồn tại (vòng đời) của một CTE là bao lâu?",
            "opts": [
              "Chỉ tồn tại trong duy nhất câu lệnh SQL ngay sau khối WITH; kết thúc câu lệnh là tự hủy",
              "Lưu vĩnh viễn trong CSDL như bảng thật",
              "Tồn tại cho đến khi đóng trình duyệt",
              "Lưu thành tệp trên ổ cứng"
            ],
            "ans": 0,
            "exp": "Muốn tái sử dụng nhiều lần giữa các phiên khác nhau thì tạo VIEW (Chương 11)."
          },
          {
            "q": "Để khai báo HAI CTE (`cte1` và `cte2`) trong cùng một truy vấn, ta ngăn cách chúng như thế nào?",
            "opts": [
              "Ngăn cách bằng dấu phẩy `,` và KHÔNG lặp lại từ khóa WITH",
              "Viết hai chữ WITH liên tiếp",
              "Ngăn cách bằng dấu chấm phẩy `;`",
              "Không thể có quá 1 CTE"
            ],
            "ans": 0,
            "exp": "`WITH cte1 AS (...), cte2 AS (...) SELECT ...;`."
          },
          {
            "q": "Lợi ích lớn nhất của CTE so với việc lồng 4 tầng Subquery trong `FROM` là gì?",
            "opts": [
              "Mã SQL mạch lạc từ trên xuống dưới, dễ đọc, dễ gỡ lỗi và có thể tham chiếu lại cùng 1 CTE nhiều lần",
              "Bắt buộc để dùng WHERE",
              "Giảm kích thước ổ cứng CSDL",
              "Không cần viết mệnh đề FROM"
            ],
            "ans": 0,
            "exp": "Tính dễ đọc và dễ bảo trì khiến CTE trở thành chuẩn mực viết SQL phân tích hiện đại."
          },
          {
            "q": "Trong `WITH RECURSIVE`, hai thành phần bắt buộc của truy vấn đệ quy được nối với nhau bằng gì?",
            "opts": [
              "Phần neo (Anchor) và phần đệ quy (Recursive) nối bằng `UNION ALL` (hoặc `UNION`), kèm điều kiện dừng",
              "INNER JOIN và CROSS JOIN",
              "HAVING và LIMIT",
              "UPDATE và DELETE"
            ],
            "ans": 0,
            "exp": "Thiếu phần neo hoặc thiếu điều kiện dừng sẽ làm đệ quy lỗi hoặc lặp vô tận."
          },
          {
            "q": "MySQL bắt đầu hỗ trợ CTE từ phiên bản nào?",
            "opts": [
              "MySQL 8.0",
              "MySQL 5.5",
              "MySQL 4.1",
              "MySQL chưa hỗ trợ CTE"
            ],
            "ans": 0,
            "exp": "SQLite 3.8.3+, PostgreSQL 8.4+ và MySQL 8.0+ đều hỗ trợ đầy đủ CTE."
          },
          {
            "q": "CTE thứ hai (`cte2`) trong cùng khối `WITH` có thể truy vấn dữ liệu từ `cte1` khai báo ngay trước nó không?",
            "opts": [
              "Có! Đây là cách xây dựng pipeline biến đổi dữ liệu nhiều bước cực kỳ sạch đẹp",
              "Không, các CTE hoàn toàn cô lập nhau",
              "Chỉ được phép nếu dùng RECURSIVE",
              "Chỉ được phép trên PostgreSQL"
            ],
            "ans": 0,
            "exp": "Các CTE khai báo sau có thể tham chiếu mọi CTE đứng trước nó."
          },
          {
            "q": "Nếu bạn vô tình đặt dấu chấm phẩy `;` ngay sau dấu đóng ngoặc của CTE rồi mới viết `SELECT * FROM ten_cte;`, điều gì xảy ra?",
            "opts": [
              "Báo lỗi cú pháp vì câu lệnh WITH bị cắt đứt khỏi câu lệnh chính",
              "Chạy bình thường",
              "CTE được lưu thành bảng thật",
              "Trả về 0 dòng"
            ],
            "ans": 0,
            "exp": "Khối WITH phải gắn liền với câu lệnh chính (SELECT/INSERT/UPDATE/DELETE) mà không có dấu `;` ở giữa."
          },
          {
            "q": "Ngoài `SELECT`, chuẩn SQL (SQLite, PostgreSQL, MySQL 8+) còn cho phép đặt CTE ngay trước những câu lệnh nào?",
            "opts": [
              "`INSERT`, `UPDATE` và `DELETE`",
              "Chỉ dùng được cho `CREATE DATABASE`",
              "Chỉ dùng được cho `DROP TABLE`",
              "Chỉ dùng duy nhất với `SELECT`"
            ],
            "ans": 0,
            "exp": "CTE có thể chuẩn bị danh sách bản ghi cần chèn, cập nhật hoặc xóa rất an toàn."
          },
          {
            "q": "Trong bài toán tính lương TB phòng ban rồi nối lại với bảng `nhan_vien`, viết bằng CTE so với Correlated Subquery thường có lợi thế gì?",
            "opts": [
              "Chỉ cần gom nhóm tính lương TB phòng ban 1 lần duy nhất rồi JOIN, vừa dễ đọc vừa thường nhanh hơn với bảng lớn",
              "Tự động xóa dữ liệu sai",
              "Không cần cột khóa ngoại",
              "Tự động tạo Index vật lý"
            ],
            "ans": 0,
            "exp": "Tách bước tổng hợp vào CTE giúp tránh tính lại nhiều lần."
          }
        ],
        "summary": "CTE (WITH) biến các truy vấn phức tạp thành các bước tuyến tính dễ đọc, dễ kiểm lỗi và hỗ trợ cả truy vấn đệ quy phân cấp."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 9 – Truy vấn nâng cao",
      "questions": [
        {
          "q": "Vì sao `NOT EXISTS` được ưa chuộng hơn `NOT IN (subquery)` trong thực tế?",
          "opts": [
            "Vì `NOT EXISTS` hoàn toàn an toàn ngay cả khi cột trong subquery chứa giá trị `NULL`",
            "Vì `NOT IN` không chạy được trên số",
            "Vì `NOT EXISTS` không cần điều kiện tương quan",
            "Vì `NOT IN` làm thay đổi dữ liệu gốc"
          ],
          "ans": 0,
          "exp": "Chỉ cần 1 giá trị NULL trong tập NOT IN cũng làm cả truy vấn trả về 0 dòng."
        },
        {
          "q": "Phép toán tập hợp nào nối dọc hai kết quả truy vấn mà GIỮ NGUYÊN tất cả các dòng trùng lặp để đạt tốc độ nhanh nhất?",
          "opts": [
            "UNION ALL",
            "UNION",
            "INTERSECT",
            "EXCEPT"
          ],
          "ans": 0,
          "exp": "UNION ALL không tốn chi phí khử trùng lặp."
        },
        {
          "q": "Từ khóa nào khởi đầu một Common Table Expression (CTE)?",
          "opts": [
            "WITH",
            "CTE",
            "TEMP TABLE",
            "SUBQUERY"
          ],
          "ans": 0,
          "exp": "CTE luôn mở đầu bằng `WITH ten_cte AS (...)`."
        },
        {
          "q": "Để tìm tất cả học sinh có điểm lớn hơn điểm trung bình toàn trường, câu lệnh nào ĐÚNG?",
          "opts": [
            "SELECT * FROM hoc_sinh WHERE diem_tb > (SELECT AVG(diem_tb) FROM hoc_sinh);",
            "SELECT * FROM hoc_sinh WHERE diem_tb > AVG(diem_tb);",
            "SELECT * FROM hoc_sinh HAVING diem_tb > AVG(diem_tb);",
            "SELECT * FROM hoc_sinh ORDER BY AVG(diem_tb);"
          ],
          "ans": 0,
          "exp": "Scalar Subquery tính điểm trung bình trước để so sánh trong WHERE."
        },
        {
          "q": "Phép toán nào tìm các mã sản phẩm tồn tại trong bảng `san_pham` nhưng KHÔNG tồn tại trong bảng `chi_tiet_don`?",
          "opts": [
            "SELECT ma_sp FROM san_pham EXCEPT SELECT ma_sp FROM chi_tiet_don;",
            "SELECT ma_sp FROM san_pham INTERSECT SELECT ma_sp FROM chi_tiet_don;",
            "SELECT ma_sp FROM san_pham UNION SELECT ma_sp FROM chi_tiet_don;",
            "SELECT ma_sp FROM san_pham CROSS JOIN chi_tiet_don;"
          ],
          "ans": 0,
          "exp": "EXCEPT thực hiện phép hiệu tập hợp A \\ B."
        }
      ]
    }
  },
  {
    "id": 10,
    "title": "Chương 10. Chuẩn hóa cơ sở dữ liệu",
    "desc": "Phát hiện bất thường dữ liệu và áp dụng chuẩn hóa từng bước 1NF, 2NF, 3NF và giới thiệu BCNF để thiết kế CSDL sạch, không dư thừa.",
    "lessons": [
      {
        "id": 37,
        "title": "Bài 37. Dư thừa dữ liệu và bất thường dữ liệu",
        "simId": "sim-normalization",
        "dbId": "school",
        "objectives": [
          "Nhận diện tình trạng dư thừa dữ liệu (Data Redundancy) trong một bảng thiết kế \"gộp tất cả vào 1 chỗ\".",
          "Phân tích chính xác 3 loại bất thường dữ liệu kinh điển: **Bất thường Chèn (Insertion)**, **Bất thường Cập nhật (Update)** và **Bất thường Xóa (Deletion Anomaly)**.",
          "Hiểu mục tiêu của Chuẩn hóa (Normalization) và khái niệm Phụ thuộc hàm (Functional Dependency)."
        ],
        "coreTheory": [
          "Giả sử một trường học gộp toàn bộ thông tin Học sinh, Lớp học và Giáo viên chủ nhiệm vào DUY NHẤT một bảng lớn `ho_so_gop(ma_hs, ten_hs, ma_lop, phong_hoc, ten_gvcn, sdt_gvcn)`. Khi lớp 10A1 có 40 học sinh, tên và số điện thoại cô GVCN bị lặp lại vô ích 40 lần — đó là **Dư thừa dữ liệu (Data Redundancy)**.",
          "Dư thừa dữ liệu gây ra **3 loại bất thường nguy hiểm (Anomalies)**: (1) **Bất thường Cập nhật (Update Anomaly)**: khi GVCN đổi số điện thoại mà chỉ sửa 39 dòng, quên 1 dòng → CSDL tự mâu thuẫn; (2) **Bất thường Chèn (Insertion Anomaly)**: không thể thêm thông tin lớp mới `10A5` chưa có học sinh nào vì `ma_hs` (khóa chính) không được để `NULL`; (3) **Bất thường Xóa (Deletion Anomaly)**: khi học sinh cuối cùng của lớp `10A4` chuyển trường bị xóa, toàn bộ thông tin phòng học và GVCN của lớp đó cũng \"bay màu\" theo!",
          "**Chuẩn hóa (Normalization)** là quy trình khoa học phân rã bảng lớn dư thừa thành các bảng nhỏ liên kết chặt chẽ bằng khóa chính – khóa ngoại dựa trên **Phụ thuộc hàm** ($X \to Y$: biết $X$ xác định duy nhất $Y$) nhằm triệt tiêu 3 loại bất thường trên."
        ],
        "syntax": "-- Minh họa phát hiện mâu thuẫn dữ liệu (Update Anomaly) trong bảng chưa chuẩn hóa\nSELECT ma_lop, COUNT(DISTINCT phong_hoc) AS so_phong_khac_nhau\nFROM bang_chua_chuan_hoa\nGROUP BY ma_lop\nHAVING COUNT(DISTINCT phong_hoc) > 1;",
        "dialectNotes": [
          "Lý thuyết Chuẩn hóa (E.F. Codd) là nền tảng thiết kế chung cho TẤT CẢ các hệ quản trị CSDL quan hệ (SQLite, MySQL, PostgreSQL, SQL Server, Oracle)."
        ],
        "parts": [
          {
            "token": "GROUP BY ma_lop",
            "desc": "Gom tất cả các dòng thuộc cùng một lớp học."
          },
          {
            "token": "HAVING COUNT(DISTINCT phong_hoc) > 1",
            "desc": "Phát hiện ngay lớp nào đang bị ghi mâu thuẫn thành 2 phòng học khác nhau!"
          }
        ],
        "example": {
          "desc": "Kiểm chứng cấu trúc đã chuẩn hóa trên CSDL Quản lý học sinh (tách riêng giao_vien, lop, hoc_sinh):",
          "sql": "SELECT l.ma_lop, l.phong_hoc, gv.ho_ten AS gvcn, COUNT(hs.ma_hs) AS si_so FROM lop l JOIN giao_vien gv ON l.ma_gvcn = gv.ma_gv LEFT JOIN hoc_sinh hs ON l.ma_lop = hs.ma_lop GROUP BY l.ma_lop, l.phong_hoc, gv.ho_ten ORDER BY l.ma_lop;"
        },
        "expectedOutput": {
          "cols": [
            "ma_lop",
            "phong_hoc",
            "gvcn",
            "si_so"
          ],
          "rows": [
            [
              "10A1",
              "P101",
              "Nguyễn Thị Lan",
              3
            ],
            [
              "10A2",
              "P102",
              "Trần Thị Mai",
              3
            ],
            [
              "11A1",
              "P201",
              "Lê Văn Hùng",
              3
            ],
            [
              "12A1",
              "P301",
              "Phạm Quốc Thắng",
              3
            ]
          ]
        },
        "steps": [
          "Mở mô phỏng Chuẩn hóa dữ liệu bên dưới ở trạng thái \"Chưa chuẩn hóa (0NF)\" để quan sát trực tiếp các ô dữ liệu lặp lại và cảnh báo bất thường.",
          "Bấm chuyển lần lượt qua 1NF → 2NF → 3NF để xem cách tách bảng loại bỏ hoàn toàn dư thừa.",
          "Mở SQL Lab và chạy truy vấn mẫu để thấy dữ liệu sau chuẩn hóa vẫn kết nối lại cực dễ bằng `JOIN`."
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Phân loại 3 bất thường dữ liệu",
          "task": "Cho bảng `don_hang_gop(ma_don, ma_kh, ten_kh, dia_chi_kh, ma_sp, ten_sp, don_gia, so_luong)`. Hãy chỉ ra 1 ví dụ cụ thể cho mỗi loại bất thường: Chèn, Cập nhật và Xóa."
        },
        "practiceAdvanced": {
          "level": "Thông hiểu",
          "title": "Thiết kế tách bảng sạch trên ERD Designer",
          "task": "Mở ERD Designer trong SQL Lab, tách bảng `don_hang_gop` thành 4 bảng chuẩn hóa `khach_hang`, `don_hang`, `chi_tiet_don`, `san_pham` và kiểm tra bằng công cụ Linter."
        },
        "commonErrors": [
          {
            "err": "Nghĩ rằng gộp hết vào 1 bảng cho \"khỏi phải viết JOIN\" sẽ giúp hệ thống tốt hơn.",
            "fix": "Gộp bảng gây sai lệch dữ liệu nghiêm trọng khi cập nhật và lãng phí dung lượng; trong OLTP luôn cần chuẩn hóa đến 3NF."
          },
          {
            "err": "Nhầm lẫn giữa Bất thường Chèn (không thêm được thực thể mới) với Bất thường Xóa (xóa thực thể này làm mất thực thể khác).",
            "fix": "Hãy nhớ theo động từ thao tác: Chèn (INSERT bị chặn), Cập nhật (UPDATE gây mâu thuẫn), Xóa (DELETE làm mất oan thông tin)."
          }
        ],
        "quiz": [
          {
            "q": "Khi một khách hàng đổi số điện thoại nhưng do thiết kế gộp bảng ta chỉ sửa được 2 trong 5 đơn hàng của khách, gây ra hai số điện thoại khác nhau trong cùng CSDL — đây là loại bất thường nào?",
            "opts": [
              "Bất thường Cập nhật (Update Anomaly)",
              "Bất thường Chèn (Insertion Anomaly)",
              "Bất thường Xóa (Deletion Anomaly)",
              "Bất thường Khóa ngoại"
            ],
            "ans": 0,
            "exp": "Update Anomaly xảy ra khi cùng một sự thật lưu lặp ở nhiều dòng không được cập nhật đồng bộ."
          },
          {
            "q": "Khi không thể thêm một môn học mới vào CSDL chỉ vì chưa có học sinh nào đăng ký học môn đó — đây là loại bất thường nào?",
            "opts": [
              "Bất thường Chèn (Insertion Anomaly)",
              "Bất thường Cập nhật",
              "Bất thường Xóa",
              "Bất thường Sắp xếp"
            ],
            "ans": 0,
            "exp": "Insertion Anomaly xảy ra khi một thực thể độc lập bị ép phụ thuộc khóa chính của thực thể khác."
          },
          {
            "q": "Khi xóa đơn hàng duy nhất của một khách hàng vô tình làm mất luôn thông tin họ tên và địa chỉ của khách hàng đó khỏi hệ thống — đây là loại bất thường nào?",
            "opts": [
              "Bất thường Xóa (Deletion Anomaly)",
              "Bất thường Chèn",
              "Bất thường Cập nhật",
              "Bất thường Kiểu dữ liệu"
            ],
            "ans": 0,
            "exp": "Deletion Anomaly làm mất oan thông tin của thực thể khác khi xóa một bản ghi."
          },
          {
            "q": "Phụ thuộc hàm $X \to Y$ trong lý thuyết CSDL quan hệ có nghĩa là gì?",
            "opts": [
              "Mỗi giá trị của thuộc tính X xác định duy nhất một giá trị của thuộc tính Y",
              "X luôn nhỏ hơn Y",
              "Y có thể suy ngược lại duy nhất X",
              "X và Y luôn là số nguyên"
            ],
            "ans": 0,
            "exp": "Ví dụ `ma_hs → ho_ten`: biết mã học sinh là xác định duy nhất họ tên học sinh đó."
          },
          {
            "q": "Mục tiêu cốt lõi của Chuẩn hóa CSDL (Normalization) là gì?",
            "opts": [
              "Loại bỏ dư thừa dữ liệu và các bất thường Chèn/Cập nhật/Xóa, đảm bảo tính toàn vẹn dữ liệu",
              "Làm cho mọi câu lệnh SQL dài hơn",
              "Loại bỏ hoàn toàn mọi khóa ngoại",
              "Gộp tất cả bảng thành 1 bảng lớn duy nhất"
            ],
            "ans": 0,
            "exp": "Chuẩn hóa đảm bảo \"Single Source of Truth\" — mỗi sự thật chỉ lưu tại một nơi."
          },
          {
            "q": "Trong bảng `hoc_sinh(ma_hs, ho_ten, ma_lop)`, phụ thuộc hàm nào sau đây là ĐÚNG theo thực tế trường học?",
            "opts": [
              "`ma_hs → ho_ten` và `ma_hs → ma_lop`",
              "`ho_ten → ma_hs` (vì không bao giờ có 2 học sinh trùng tên)",
              "`ma_lop → ma_hs`",
              "`ho_ten → ma_lop`"
            ],
            "ans": 0,
            "exp": "Hai học sinh có thể trùng tên và một lớp có nhiều học sinh, chỉ có khóa `ma_hs` xác định duy nhất."
          },
          {
            "q": "Sau khi chuẩn hóa tách 1 bảng lớn thành nhiều bảng nhỏ, ta dùng thao tác SQL nào để tổng hợp lại thông tin khi cần xem báo cáo?",
            "opts": [
              "JOIN (nối bảng qua khóa chính – khóa ngoại)",
              "DROP TABLE",
              "TRUNCATE",
              "DELETE"
            ],
            "ans": 0,
            "exp": "JOIN tái tạo thông tin đầy đủ mà không cần lưu lặp dữ liệu."
          },
          {
            "q": "Phi chuẩn hóa có kiểm soát (Denormalization) đôi khi được cân nhắc sử dụng trong trường hợp nào?",
            "opts": [
              "Trong hệ thống kho dữ liệu phân tích đọc rất nhiều (OLAP/Reporting) để giảm bớt số phép JOIN tốn kém",
              "Trong mọi hệ thống ngay từ bước thiết kế đầu tiên",
              "Khi không biết viết lệnh JOIN",
              "Để xóa bỏ khóa chính"
            ],
            "ans": 0,
            "exp": "Quy tắc vàng: luôn thiết kế chuẩn hóa 3NF trước, chỉ phi chuẩn hóa có chủ đích khi có số liệu đo hiệu năng chứng minh cần thiết."
          },
          {
            "q": "Ai là nhà khoa học máy tính đặt nền móng cho mô hình quan hệ và các dạng chuẩn 1NF, 2NF, 3NF?",
            "opts": [
              "Edgar F. Codd",
              "Alan Turing",
              "Linus Torvalds",
              "Tim Berners-Lee"
            ],
            "ans": 0,
            "exp": "E.F. Codd công bố mô hình quan hệ vào năm 1970 tại IBM."
          },
          {
            "q": "Trong CSDL Quản lý bán hàng đã chuẩn hóa, vì sao bảng `chi_tiet_don` vẫn lưu cột `don_gia_ban` riêng dù bảng `san_pham` đã có `don_gia`?",
            "opts": [
              "Đó KHÔNG phải dư thừa sai! Giá sản phẩm có thể thay đổi theo thời gian, nên hóa đơn lịch sử phải chốt lại mức giá tại thời điểm mua",
              "Do tác giả quên chuẩn hóa",
              "Để làm bảng nặng hơn",
              "Vì không nối được với `san_pham`"
            ],
            "ans": 0,
            "exp": "Hiểu rõ bản chất nghiệp vụ lịch sử giúp phân biệt \"snapshot giá tại thời điểm giao dịch\" với \"dư thừa dữ liệu xấu\"!"
          }
        ],
        "summary": "Dư thừa dữ liệu sinh ra 3 bất thường Chèn – Cập nhật – Xóa; chuẩn hóa CSDL giải quyết tận gốc vấn đề này bằng cách lưu mỗi sự thật nghiệp vụ tại đúng một nơi duy nhất."
      },
      {
        "id": 38,
        "title": "Bài 38. Dạng chuẩn thứ nhất – 1NF",
        "simId": "sim-normalization",
        "dbId": "school",
        "objectives": [
          "Nắm chính xác 3 điều kiện của **Dạng chuẩn 1 (1NF)**: mọi ô dữ liệu đều **nguyên tố (atomic)**, không có nhóm cột lặp (`mon_1, mon_2, mon_3`) và có khóa chính xác định duy nhất từng dòng.",
          "Nhận diện ngay các vi phạm 1NF cực phổ biến (lưu danh sách ngăn cách bởi dấu phẩy `\"Toán, Lý, Hóa\"` trong 1 ô).",
          "Chuyển đổi chính xác một bảng chưa chuẩn hóa (0NF) sang 1NF."
        ],
        "coreTheory": [
          "Một bảng đạt **Dạng chuẩn thứ nhất (1NF – First Normal Form)** khi thỏa mãn 3 quy tắc vàng: **(1) Tính nguyên tố (Atomic Values)**: mỗi ô giao giữa dòng và cột chỉ chứa DUY NHẤT một giá trị đơn, KHÔNG chứa danh sách ngăn cách bằng dấu phẩy như `\"CLB Tin, CLB Robot\"`; **(2) Không có nhóm cột lặp lại** như `sdt_1, sdt_2, sdt_3` hay `sp_1, sp_2, sp_3`; **(3) Mỗi bản ghi có Khóa chính** phân biệt duy nhất và mọi cột cùng kiểu dữ liệu đồng nhất.",
          "Vì sao lưu `\"CLB Tin, CLB Robot\"` trong 1 ô là thảm họa? Bạn không thể đặt khóa ngoại, không thể dùng `GROUP BY` đếm sĩ số từng CLB, không thể sắp xếp hay tận dụng Index — phải dùng `LIKE '%Tin%'` cực chậm và dễ khớp nhầm!",
          "**Cách đưa bảng về 1NF**: Tách thuộc tính đa trị hoặc nhóm cột lặp thành **nhiều dòng riêng biệt** hoặc tốt hơn là tách sang một bảng con riêng có khóa ngoại trỏ về bảng gốc (như bảng `clb_tham_gia(ma_hs, ten_clb)` trong CSDL Quản lý học sinh!)."
        ],
        "syntax": "-- Ví dụ bảng ĐẠT chuẩn 1NF: mỗi dòng lưu đúng 1 lần tham gia 1 CLB của 1 học sinh\nCREATE TABLE clb_tham_gia (\n  ma_hs INTEGER NOT NULL,\n  ten_clb TEXT NOT NULL,\n  vai_tro TEXT,\n  PRIMARY KEY (ma_hs, ten_clb),\n  FOREIGN KEY (ma_hs) REFERENCES hoc_sinh(ma_hs)\n);",
        "dialectNotes": [
          "Chuẩn 1NF áp dụng đồng nhất trên SQLite, MySQL và PostgreSQL.",
          "Lưu ý: PostgreSQL và MySQL hiện đại có thêm kiểu JSON/ARRAY cho dữ liệu bán cấu trúc, nhưng với thuộc tính nghiệp vụ cần JOIN/thống kê/ràng buộc khóa ngoại thì luôn tách bảng đạt 1NF!"
        ],
        "parts": [
          {
            "token": "ten_clb TEXT NOT NULL",
            "desc": "Mỗi ô chỉ chứa ĐÚNG 1 tên câu lạc bộ (nguyên tố), không gộp chuỗi dấu phẩy."
          },
          {
            "token": "PRIMARY KEY (ma_hs, ten_clb)",
            "desc": "Khóa chính tổ hợp đảm bảo một học sinh không đăng ký trùng cùng 1 CLB 2 lần."
          }
        ],
        "example": {
          "desc": "Khảo sát bảng `clb_tham_gia` chuẩn 1NF trong CSDL Quản lý học sinh và thống kê sĩ số từng CLB:",
          "sql": "SELECT ten_clb, COUNT(*) AS so_thanh_vien FROM clb_tham_gia GROUP BY ten_clb ORDER BY so_thanh_vien DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ten_clb",
            "so_thanh_vien"
          ],
          "rows": [
            [
              "CLB Tin học",
              4
            ],
            [
              "CLB Robotics",
              3
            ],
            [
              "CLB Tiếng Anh",
              2
            ]
          ]
        },
        "steps": [
          "Bật bước **1NF** trên mô phỏng Chuẩn hóa dữ liệu bên dưới để xem cách tách ô đa trị `\"Toán, Lý\"` thành từng dòng nguyên tố.",
          "Mở SQL Lab (CSDL Quản lý học sinh) và chạy câu lệnh thống kê sĩ số từng CLB từ bảng `clb_tham_gia`.",
          "Tưởng tượng nếu `clb_tham_gia` bị gộp thành chuỗi dấu phẩy trong bảng `hoc_sinh` thì việc viết câu `GROUP BY ten_clb` sẽ khó khăn ra sao!"
        ],
        "practiceBasic": {
          "level": "Nhận biết",
          "title": "Sửa lỗi vi phạm 1NF",
          "task": "Cho bảng `doc_gia_loi(ma_dg, ho_ten, ds_sach_dang_muon)` trong đó một ô chứa `\"SQL cơ bản, Python 10\"`. Hãy viết lệnh `CREATE TABLE` chuyển về chuẩn 1NF."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Tách nhóm cột lặp sdt_1, sdt_2, sdt_3",
          "task": "Thiết kế 2 bảng đạt 1NF để lưu một khách hàng có thể có 1, 2 hoặc nhiều số điện thoại mà không bị giới hạn số cột và không để trống NULL lãng phí."
        },
        "commonErrors": [
          {
            "err": "Tạo sẵn các cột `mon_1, mon_2, mon_3` trong bảng `hoc_sinh` để \"né\" chuỗi dấu phẩy.",
            "fix": "Nhóm cột lặp (Repeating Groups) cũng VI PHẠM 1NF! Khi học sinh học môn thứ 4 sẽ phải sửa cấu trúc bảng (`ALTER TABLE`); phải tách sang bảng con theo hàng dọc."
          },
          {
            "err": "Nhồi nhiều thông tin khác bản chất vào 1 cột (như `dia_chi_va_sdt`).",
            "fix": "Tách rõ từng trường nguyên tố (`dia_chi`, `so_dien_thoai`) để lọc và kiểm tra ràng buộc dễ dàng."
          }
        ],
        "quiz": [
          {
            "q": "Dấu hiệu rõ ràng nhất cho thấy một bảng đang VI PHẠM Dạng chuẩn 1 (1NF) là gì?",
            "opts": [
              "Một ô chứa nhiều giá trị ngăn cách bằng dấu phẩy (ví dụ `\"Toán, Lý, Hóa\"`) hoặc có nhóm cột lặp `sp1, sp2, sp3`",
              "Bảng có hơn 5 cột",
              "Bảng có khóa ngoại",
              "Bảng có cột lưu ngày tháng"
            ],
            "ans": 0,
            "exp": "Vi phạm tính nguyên tố (atomic) hoặc có repeating groups là dấu hiệu kinh điển phá vỡ 1NF."
          },
          {
            "q": "Tính \"nguyên tố\" (Atomicity) của giá trị trong 1NF có nghĩa là gì?",
            "opts": [
              "Mỗi ô chỉ chứa duy nhất một giá trị đơn không cần tách nhỏ thêm cho mục đích truy vấn",
              "Mỗi ô chỉ được chứa đúng 1 ký tự",
              "Mỗi bảng chỉ được có 1 dòng",
              "Giá trị phải là số nguyên tố (2, 3, 5, 7)"
            ],
            "ans": 0,
            "exp": "Giá trị nguyên tố nghĩa là đơn trị trong ngữ cảnh nghiệp vụ, không chứa danh sách gộp."
          },
          {
            "q": "Thiết kế bảng `nhan_vien(ma_nv, ho_ten, ky_nang_1, ky_nang_2, ky_nang_3)` vi phạm quy tắc nào của 1NF?",
            "opts": [
              "Chứa nhóm cột lặp (Repeating Groups)",
              "Thiếu kiểu dữ liệu",
              "Trùng khóa chính",
              "Vi phạm khóa ngoại"
            ],
            "ans": 0,
            "exp": "Nhóm cột lặp gây thừa NULL khi nhân viên ít kỹ năng và bị tắc khi có kỹ năng thứ 4."
          },
          {
            "q": "Cách tốt nhất để sửa bảng `nhan_vien(ma_nv, ho_ten, ds_ky_nang)` đạt chuẩn 1NF là gì?",
            "opts": [
              "Tách bảng con `nhan_vien_ky_nang(ma_nv, ten_ky_nang)` với khóa chính tổ hợp `(ma_nv, ten_ky_nang)`",
              "Tăng độ dài cột `ds_ky_nang` lên VARCHAR(5000)",
              "Đổi dấu phẩy thành dấu chấm phẩy",
              "Xóa cột kỹ năng"
            ],
            "ans": 0,
            "exp": "Chuyển dữ liệu đa trị từ chiều ngang thành các bản ghi dọc trong bảng con."
          },
          {
            "q": "Trong 1NF, mỗi bảng có cần Khóa chính để phân biệt duy nhất từng bản ghi không?",
            "opts": [
              "Có! Không được tồn tại hai dòng trùng lặp hoàn toàn không thể phân biệt",
              "Không cần",
              "Chỉ cần ở 3NF",
              "Chỉ cần cho bảng lớn"
            ],
            "ans": 0,
            "exp": "Mỗi quan hệ chuẩn 1NF không chứa các bộ (tuple) trùng lặp và có khóa xác định."
          },
          {
            "q": "Tại sao lưu danh sách mã sản phẩm `\"1, 5, 12\"` trong 1 cột của bảng `don_hang` gây hại cho truy vấn?",
            "opts": [
              "Không thể đặt khóa ngoại, không thể JOIN chuẩn, không thể dùng Index hay GROUP BY thống kê từng sản phẩm",
              "Không thể dùng SELECT *",
              "Làm bảng chỉ chứa được 10 dòng",
              "SQLite cấm lưu dấu phẩy"
            ],
            "ans": 0,
            "exp": "Phá vỡ 1NF khiến ta mất hầu hết sức mạnh của RDBMS."
          },
          {
            "q": "Bảng `hoc_sinh(ma_hs, ho_ten, ma_lop, diem_tb)` với mỗi ô 1 giá trị đơn và `ma_hs` là khóa chính đã đạt 1NF chưa?",
            "opts": [
              "Đã đạt chuẩn 1NF",
              "Chưa đạt 1NF",
              "Không thể xác định",
              "Vi phạm vì có cột điểm thập phân"
            ],
            "ans": 0,
            "exp": "Thỏa mãn đủ tính nguyên tố, không lặp cột và có khóa chính."
          },
          {
            "q": "Khi một hóa đơn có thể gồm nhiều mặt hàng với số lượng khác nhau, theo 1NF ta nên thiết kế thế nào?",
            "opts": [
              "Tách bảng `don_hang` và bảng `chi_tiet_don` (mỗi dòng lưu 1 mặt hàng trong đơn)",
              "Tạo 20 cột `hang_1 ... hang_20` trong `don_hang`",
              "Gộp hết tên hàng vào 1 cột ghi chú",
              "Lưu thành tệp ảnh hóa đơn"
            ],
            "ans": 0,
            "exp": "Mô hình Header (`don_hang`) – Detail (`chi_tiet_don`) là mẫu thiết kế chuẩn 1NF kinh điển."
          },
          {
            "q": "Một bảng có thể đạt 2NF mà KHÔNG đạt 1NF không?",
            "opts": [
              "Không! Các dạng chuẩn lồng nhau theo bậc thang: muốn đạt 2NF thì BẮT BUỘC phải đạt 1NF trước",
              "Có thể nhảy cóc thẳng lên 2NF",
              "2NF hoàn toàn độc lập với 1NF",
              "Chỉ đúng với MySQL"
            ],
            "ans": 0,
            "exp": "Bậc thang chuẩn hóa: 1NF ⊂ 2NF ⊂ 3NF ⊂ BCNF."
          },
          {
            "q": "Trong bảng `clb_tham_gia(ma_hs, ten_clb)` đã đạt 1NF, nếu học sinh mã 1 tham gia 3 CLB thì bảng có bao nhiêu dòng cho học sinh đó?",
            "opts": [
              "3 dòng (mỗi dòng ứng với 1 CLB)",
              "1 dòng chứa tên 3 CLB",
              "3 cột mới được thêm vào bảng",
              "0 dòng"
            ],
            "ans": 0,
            "exp": "Chuẩn hóa 1NF mở rộng theo chiều dọc (thêm dòng), không nhồi vào 1 ô hay thêm cột ngang."
          }
        ],
        "summary": "1NF là nền móng đầu tiên của CSDL quan hệ: mỗi ô đúng 1 giá trị nguyên tố, không nhóm cột lặp và mỗi dòng có khóa chính duy nhất."
      },
      {
        "id": 39,
        "title": "Bài 39. Dạng chuẩn thứ hai – 2NF",
        "simId": "sim-normalization",
        "dbId": "grades",
        "objectives": [
          "Hiểu rõ khái niệm **Phụ thuộc hàm bộ phận (Partial Dependency)** trên khóa chính tổ hợp.",
          "Xác định điều kiện để một bảng đạt **Dạng chuẩn 2 (2NF)**: đạt 1NF VÀ mọi thuộc tính không khóa phải phụ thuộc hàm **ĐẦY ĐỦ** vào toàn bộ khóa chính.",
          "Thực hành phân rã bảng vi phạm 2NF thành các bảng đạt 2NF sạch sẽ."
        ],
        "coreTheory": [
          "Một bảng đạt **Dạng chuẩn thứ hai (2NF – Second Normal Form)** khi: **(1) Đã đạt 1NF**, VÀ **(2) Không tồn tại phụ thuộc hàm bộ phận (Partial Dependency)** — nghĩa là mọi cột không phải khóa phải phụ thuộc vào **TOÀN BỘ** khóa chính, chứ không được chỉ phụ thuộc vào MỘT PHẦN của khóa chính!",
          "Hệ quả siêu hay cần nhớ ngay: **Nếu bảng đã đạt 1NF và có Khóa chính chỉ gồm 1 cột duy nhất (như `ma_hs`), thì bảng đó TỰ ĐỘNG đạt 2NF!** Vi phạm 2NF CHỈ xảy ra khi bảng có **Khóa chính tổ hợp (Composite Primary Key)** gồm từ 2 cột trở lên.",
          "Ví dụ kinh điển: Xét bảng `bang_diem_loi(ma_hs, ma_mon, ten_mon, so_tiet, diem)` với khóa chính tổ hợp `(ma_hs, ma_mon)`. Cột `diem` phụ thuộc vào CẢ HAI (`ma_hs` và `ma_mon` — phụ thuộc đầy đủ), nhưng `ten_mon` và `so_tiet` CHỈ phụ thuộc vào một phần khóa là `ma_mon`! → Vi phạm 2NF! Cách sửa: tách `ten_mon, so_tiet` sang bảng riêng `mon_hoc(ma_mon, ten_mon, so_tiet)`, giữ `bang_diem(ma_hs, ma_mon, diem)`."
        ],
        "syntax": "-- Đạt chuẩn 2NF: Tách thuộc tính phụ thuộc bộ phận (ten_mon, so_tiet) sang bảng mon_hoc\nCREATE TABLE mon_hoc (\n  ma_mon TEXT PRIMARY KEY,\n  ten_mon TEXT NOT NULL,\n  so_tiet INTEGER NOT NULL\n);\nCREATE TABLE bang_diem (\n  ma_hs INTEGER NOT NULL,\n  ma_mon TEXT NOT NULL,\n  diem_thi REAL CHECK (diem_thi BETWEEN 0 AND 10),\n  PRIMARY KEY (ma_hs, ma_mon),\n  FOREIGN KEY (ma_mon) REFERENCES mon_hoc(ma_mon)\n);",
        "dialectNotes": [
          "Nguyên lý 2NF áp dụng thống nhất trên SQLite, MySQL, PostgreSQL và mọi RDBMS."
        ],
        "parts": [
          {
            "token": "PRIMARY KEY (ma_hs, ma_mon)",
            "desc": "Khóa chính tổ hợp xác định duy nhất 1 điểm thi của 1 học sinh ở 1 môn."
          },
          {
            "token": "diem_thi",
            "desc": "Phụ thuộc ĐẦY ĐỦ vào cả (ma_hs, ma_mon) nên ở lại bảng `bang_diem`."
          },
          {
            "token": "ten_mon, so_tiet → mon_hoc",
            "desc": "Chỉ phụ thuộc vào 1 phần khóa (`ma_mon`) nên phải tách sang bảng `mon_hoc`!"
          }
        ],
        "example": {
          "desc": "Kiểm chứng CSDL Quản lý điểm (đã đạt 2NF/3NF) bằng truy vấn nối `bang_diem` và `mon_hoc`:",
          "sql": "SELECT m.ten_mon, COUNT(*) AS so_luot_cham, ROUND(AVG(bd.diem_ck), 2) AS diem_ck_tb FROM bang_diem bd JOIN mon_hoc m ON bd.ma_mon = m.ma_mon GROUP BY m.ma_mon, m.ten_mon ORDER BY diem_ck_tb DESC;"
        },
        "expectedOutput": {
          "cols": [
            "ten_mon",
            "so_luot_cham",
            "diem_ck_tb"
          ],
          "rows": [
            [
              "Tin học",
              6,
              8.95
            ],
            [
              "Tiếng Anh",
              4,
              8.43
            ],
            [
              "Toán học",
              6,
              8.37
            ],
            [
              "Vật lí",
              4,
              7.95
            ]
          ]
        },
        "steps": [
          "Chọn bước **2NF** trên mô phỏng Chuẩn hóa dữ liệu bên dưới để quan sát mũi tên phụ thuộc bộ phận bị cắt tách sang bảng mới.",
          "Mở SQL Lab chọn CSDL \"2. Quản lý điểm học tập\" và quan sát cách `mon_hoc`, `hoc_sinh`, `bang_diem` đã được tách chuẩn 2NF.",
          "Chạy ví dụ tính điểm cuối kỳ trung bình từng môn học."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Phát hiện vi phạm 2NF trên hóa đơn",
          "task": "Cho bảng `chi_tiet_hoa_don(ma_don, ma_sp, ten_sp, nhom_sp, so_luong)` có PK `(ma_don, ma_sp)`. Xác định cột nào vi phạm 2NF và đề xuất cách tách bảng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng",
          "title": "Chuẩn hóa bảng đăng ký khóa học",
          "task": "Cho bảng `dang_ky(ma_hv, ma_khoa, ten_hv, ten_khoa, hoc_phi, ngay_dk)` với PK `(ma_hv, ma_khoa)`. Hãy tách thành 3 bảng đạt chuẩn 2NF trong SQL Lab."
        },
        "commonErrors": [
          {
            "err": "Tìm kiếm vi phạm 2NF trên một bảng chỉ có khóa chính đơn 1 cột (`id`).",
            "fix": "Bảng có khóa chính 1 cột đã đạt 1NF thì nghiễm nhiên đạt 2NF; lỗi dư thừa trên bảng khóa đơn thường là vi phạm 3NF (phụ thuộc bắc cầu)!"
          },
          {
            "err": "Tách bảng xong nhưng quên tạo khóa ngoại liên kết trở lại bảng giao dịch.",
            "fix": "Luôn gắn `FOREIGN KEY` để đảm bảo mỗi `ma_mon` trong `bang_diem` đều tồn tại hợp lệ trong `mon_hoc`."
          }
        ],
        "quiz": [
          {
            "q": "Điều kiện để một bảng đạt Dạng chuẩn 2 (2NF) là gì?",
            "opts": [
              "Đạt 1NF và không có thuộc tính không khóa nào phụ thuộc bộ phận vào một phần của khóa chính",
              "Chỉ cần không có giá trị NULL",
              "Mọi bảng phải có ít nhất 2 khóa chính",
              "Chỉ cần không có nhóm cột lặp"
            ],
            "ans": 0,
            "exp": "2NF loại bỏ mọi Partial Dependency (phụ thuộc bộ phận)."
          },
          {
            "q": "Một bảng đã đạt 1NF và có Khóa chính chỉ gồm DUY NHẤT 1 cột (`ma_sp`). Khẳng định nào sau đây LUÔN ĐÚNG?",
            "opts": [
              "Bảng đó chắc chắn đã đạt 2NF",
              "Bảng đó chắc chắn đã đạt 3NF",
              "Bảng đó chắc chắn vi phạm 2NF",
              "Không thể kiểm tra 2NF"
            ],
            "ans": 0,
            "exp": "Khóa 1 cột không có tập con thực sự khác rỗng nên không thể tồn tại phụ thuộc bộ phận!"
          },
          {
            "q": "Xét bảng `chi_tiet_don(ma_don, ma_sp, ten_sp, so_luong)` với khóa chính `(ma_don, ma_sp)`. Cột nào gây vi phạm 2NF?",
            "opts": [
              "`ten_sp` (vì chỉ phụ thuộc vào `ma_sp`, không phụ thuộc vào `ma_don`)",
              "`so_luong`",
              "`ma_don`",
              "Không cột nào vi phạm"
            ],
            "ans": 0,
            "exp": "Số lượng phụ thuộc vào cả đơn và sản phẩm, còn tên sản phẩm chỉ phụ thuộc riêng `ma_sp`."
          },
          {
            "q": "Phụ thuộc hàm bộ phận (Partial Dependency) chỉ có thể xảy ra ở bảng có đặc điểm nào?",
            "opts": [
              "Có khóa chính tổ hợp (gồm từ 2 cột trở lên)",
              "Có ít nhất 100 bản ghi",
              "Có chứa chuỗi tiếng Việt",
              "Có cột kiểu REAL"
            ],
            "ans": 0,
            "exp": "Phải có khóa nhiều cột mới có khái niệm \"một phần của khóa\"."
          },
          {
            "q": "Trong bảng `phan_cong(ma_nv, ma_du_an, ten_du_an, so_gio_lam)` có PK `(ma_nv, ma_du_an)`, để đạt 2NF ta tách như thế nào?",
            "opts": [
              "Tách `du_an(ma_du_an, ten_du_an)` và giữ `phan_cong(ma_nv, ma_du_an, so_gio_lam)`",
              "Xóa cột `so_gio_lam`",
              "Gộp `ma_nv` và `ma_du_an` thành 1 chuỗi",
              "Đưa `ten_du_an` vào khóa chính"
            ],
            "ans": 0,
            "exp": "Đưa thuộc tính phụ thuộc bộ phận cùng phần khóa mà nó phụ thuộc ra bảng riêng."
          },
          {
            "q": "Trong bảng `bang_diem(ma_hs, ma_mon, ten_hs, ten_mon, diem)` có PK `(ma_hs, ma_mon)`, có bao nhiêu thuộc tính phụ thuộc bộ phận?",
            "opts": [
              "2 thuộc tính: `ten_hs` (chỉ phụ thuộc `ma_hs`) và `ten_mon` (chỉ phụ thuộc `ma_mon`)",
              "1 thuộc tính (`diem`)",
              "3 thuộc tính",
              "0 thuộc tính"
            ],
            "ans": 0,
            "exp": "Cần tách sang 2 bảng danh mục `hoc_sinh` và `mon_hoc`, còn lại `bang_diem(ma_hs, ma_mon, diem)`."
          },
          {
            "q": "Sau khi đưa bảng `chi_tiet_don` về chuẩn 2NF bằng cách tách `ten_sp` sang `san_pham`, bất thường nào đã được triệt tiêu?",
            "opts": [
              "Đổi tên 1 sản phẩm chỉ cần sửa đúng 1 dòng trong `san_pham` thay vì sửa hàng nghìn dòng chi tiết đơn",
              "Không cần khóa chính nữa",
              "Không bao giờ phải dùng JOIN",
              "Tự động giảm giá sản phẩm"
            ],
            "ans": 0,
            "exp": "Triệt tiêu dư thừa tên sản phẩm lặp đi lặp lại trên mọi hóa đơn."
          },
          {
            "q": "Thuộc tính `so_gio_lam` trong `phan_cong(ma_nv, ma_du_an, so_gio_lam)` thuộc loại phụ thuộc nào vào khóa chính `(ma_nv, ma_du_an)`?",
            "opts": [
              "Phụ thuộc hàm ĐẦY ĐỦ (Full Functional Dependency)",
              "Phụ thuộc bộ phận",
              "Phụ thuộc bắc cầu",
              "Không phụ thuộc"
            ],
            "ans": 0,
            "exp": "Muốn biết số giờ làm phải biết CẢ ai làm (`ma_nv`) VÀ làm dự án nào (`ma_du_an`)."
          },
          {
            "q": "Nếu thêm một cột `id` tự tăng làm khóa chính giả cho bảng `chi_tiet_don(id, ma_don, ma_sp, ten_sp, so_luong)` thì tình trạng dư thừa `ten_sp` có thực sự hết không?",
            "opts": [
              "Không! Nó chỉ \"che giấu\" vấn đề từ 2NF sang vi phạm 3NF (`id → ma_sp → ten_sp`), vẫn phải tách bảng `san_pham`",
              "Hết hoàn toàn mọi bất thường",
              "Đạt ngay chuẩn BCNF",
              "Tốt hơn việc tách bảng"
            ],
            "ans": 0,
            "exp": "Thay khóa tổ hợp bằng khóa giả không xóa được dư thừa — nó biến phụ thuộc bộ phận thành phụ thuộc bắc cầu!"
          },
          {
            "q": "Một bảng đã đạt 2NF có đảm bảo không còn bất thường dữ liệu nào nữa không?",
            "opts": [
              "Chưa! Vẫn có thể còn phụ thuộc bắc cầu giữa các cột không khóa (sẽ được xử lý ở 3NF)",
              "Đã hoàn hảo 100%, không cần 3NF",
              "Vẫn còn ô đa trị chưa tách",
              "Không thể chèn dữ liệu được"
            ],
            "ans": 0,
            "exp": "2NF mới xử lý phụ thuộc vào 1 phần khóa; 3NF tiếp tục xử lý phụ thuộc bắc cầu."
          }
        ],
        "summary": "2NF loại bỏ phụ thuộc hàm bộ phận vào một phần của khóa chính tổ hợp — tách các thông tin mô tả đối tượng ra bảng danh mục riêng."
      },
      {
        "id": 40,
        "title": "Bài 40. Dạng chuẩn thứ ba – 3NF và giới thiệu BCNF",
        "simId": "sim-normalization",
        "dbId": "school",
        "objectives": [
          "Nhận diện **Phụ thuộc hàm bắc cầu (Transitive Dependency)**: `Khóa chính → Cột A → Cột B` (với A, B đều không phải khóa).",
          "Đưa bảng đạt **Dạng chuẩn 3 (3NF)** và hiểu câu khẩu hiệu nổi tiếng: *\"Mọi cột không khóa chỉ phụ thuộc vào Khóa, Toàn bộ Khóa, và Không gì ngoài Khóa\"*!",
          "Hiểu tổng quan **BCNF (Boyce–Codd Normal Form)** — phiên bản chặt hơn của 3NF xử lý trường hợp nhiều khóa dự tuyển chồng lấn."
        ],
        "coreTheory": [
          "Một bảng đạt **Dạng chuẩn thứ ba (3NF – Third Normal Form)** khi: **(1) Đã đạt 2NF**, VÀ **(2) Không tồn tại phụ thuộc hàm bắc cầu (Transitive Dependency)** giữa các thuộc tính không khóa — tức là không có cột không khóa B nào phụ thuộc vào một cột không khóa A khác (`PK → A → B`)!",
          "Ví dụ kinh điển: Xét bảng `hoc_sinh_loi(ma_hs, ho_ten, ma_lop, phong_hoc, ten_gvcn)` với khóa đơn `ma_hs` (đã đạt 1NF và 2NF!). Tuy nhiên: `ma_hs → ma_lop`, và `ma_lop → phong_hoc, ten_gvcn`! Rõ ràng `phong_hoc` phụ thuộc bắc cầu vào `ma_hs` thông qua `ma_lop` → **Vi phạm 3NF**! Cách sửa: tách `lop(ma_lop, phong_hoc, ma_gvcn)` và `giao_vien(ma_gv, ho_ten)` riêng, giữ `hoc_sinh(ma_hs, ho_ten, ma_lop)`!",
          "**Câu thần chú bất hủ của Bill Kent nhớ trọn 1NF–2NF–3NF**: *\"Mọi thuộc tính không khóa phải phụ thuộc vào Khóa (1NF), Toàn bộ Khóa (2NF), và Không gì ngoài Khóa (3NF)!\"*. Cao hơn một bậc là **BCNF (Boyce–Codd Normal Form)**: với mọi phụ thuộc hàm không tầm thường $X \to Y$, $X$ BẮT BUỘC phải là một **siêu khóa (Superkey)** — giải quyết các trường hợp hiếm khi bảng có từ 2 khóa dự tuyển (Candidate Keys) chồng lấn nhau."
        ],
        "syntax": "-- Cấu trúc 3NF chuẩn trên CSDL Quản lý học sinh:\n-- giao_vien(ma_gv PK, ho_ten, bo_mon)\n-- lop(ma_lop PK, khoi, phong_hoc, ma_gvcn FK)\n-- hoc_sinh(ma_hs PK, ho_ten, ma_lop FK, diem_tb)\nSELECT hs.ho_ten, l.ma_lop, l.phong_hoc, gv.ho_ten AS gvcn\nFROM hoc_sinh hs\nJOIN lop l ON hs.ma_lop = l.ma_lop\nJOIN giao_vien gv ON l.ma_gvcn = gv.ma_gv\nLIMIT 5;",
        "dialectNotes": [
          "Chuẩn 3NF là tiêu chuẩn vàng thực tế cho hầu hết mọi CSDL giao dịch (OLTP) trên SQLite, MySQL, PostgreSQL và Supabase!"
        ],
        "parts": [
          {
            "token": "hoc_sinh → lop",
            "desc": "Học sinh chỉ giữ khóa ngoại `ma_lop`, không lặp lại phòng học."
          },
          {
            "token": "lop → giao_vien",
            "desc": "Lớp chỉ giữ khóa ngoại `ma_gvcn`, không lặp lại tên hay bộ môn GVCN."
          },
          {
            "token": "JOIN 3 bảng",
            "desc": "Khi cần báo cáo đầy đủ, nối qua các khóa ngoại chính xác và nhanh nhờ Index."
          }
        ],
        "example": {
          "desc": "Truy vấn thông tin học sinh – lớp – GVCN trên mô hình 3NF hoàn chỉnh:",
          "sql": "SELECT hs.ho_ten, l.ma_lop, l.phong_hoc, gv.ho_ten AS gvcn FROM hoc_sinh hs JOIN lop l ON hs.ma_lop = l.ma_lop JOIN giao_vien gv ON l.ma_gvcn = gv.ma_gv ORDER BY hs.ma_hs LIMIT 5;"
        },
        "expectedOutput": {
          "cols": [
            "ho_ten",
            "ma_lop",
            "phong_hoc",
            "gvcn"
          ],
          "rows": [
            [
              "Trần Văn An",
              "10A1",
              "P101",
              "Nguyễn Thị Lan"
            ],
            [
              "Nguyễn Thị Bình",
              "10A1",
              "P101",
              "Nguyễn Thị Lan"
            ],
            [
              "Lê Hoàng Cường",
              "10A1",
              "P101",
              "Nguyễn Thị Lan"
            ],
            [
              "Phạm Minh Dung",
              "10A2",
              "P102",
              "Trần Thị Mai"
            ],
            [
              "Hoàng Gia Em",
              "10A2",
              "P102",
              "Trần Thị Mai"
            ]
          ]
        },
        "steps": [
          "Chuyển sang bước **3NF** trên mô phỏng Chuẩn hóa dữ liệu bên dưới để xem toàn bộ quá trình loại bỏ phụ thuộc bắc cầu.",
          "Đối chiếu 10 CSDL mẫu trên SQL Lab: nhận thấy toàn bộ đều được thiết kế đạt chuẩn 3NF!",
          "Dùng ERD Designer thiết kế một hệ thống 3 bảng đạt chuẩn 3NF và xuất mã SQL tạo bảng."
        ],
        "practiceBasic": {
          "level": "Thông hiểu",
          "title": "Loại bỏ phụ thuộc bắc cầu trong bảng Nhân viên",
          "task": "Cho bảng `nv_loi(ma_nv, ho_ten, ma_pb, ten_pb, truong_phong)` với PK `ma_nv`. Chỉ ra chuỗi phụ thuộc bắc cầu và tách thành 2 bảng đạt 3NF."
        },
        "practiceAdvanced": {
          "level": "Nâng cao",
          "title": "Phân tích trường hợp chuẩn hóa toàn diện",
          "task": "Cho bảng `dat_phong_loi(ma_dat, ma_kh, ten_kh, ma_phong, loai_phong, gia_dem, ngay_nhan, ngay_tra)`. Hãy phân rã hoàn chỉnh về 3NF và đối chiếu với CSDL mẫu \"7. Quản lý khách sạn\"."
        },
        "commonErrors": [
          {
            "err": "Lưu cột tính toán suy ra được từ cột khác (ví dụ lưu cả `so_luong`, `don_gia` và `thanh_tien = so_luong * don_gia`) làm phát sinh phụ thuộc bắc cầu và dễ lệch số khi sửa số lượng!",
            "fix": "Tính động `so_luong * don_gia` khi truy vấn (hoặc dùng Generated Column / View) thay vì lưu cứng lặp lại."
          },
          {
            "err": "Chuẩn hóa quá đà tách 1 thực thể đơn giản (như `ho_ten`, `ngay_sinh` của học sinh) thành nhiều bảng 1–1 vô nghĩa.",
            "fix": "Chỉ tách khi tồn tại vi phạm 1NF/2NF/3NF hoặc có lý do bảo mật/tối ưu riêng; 3NF là điểm cân bằng tuyệt vời nhất."
          }
        ],
        "quiz": [
          {
            "q": "Điều kiện để một bảng đạt Dạng chuẩn 3 (3NF) là gì?",
            "opts": [
              "Đạt 2NF và không có thuộc tính không khóa nào phụ thuộc bắc cầu vào khóa chính",
              "Chỉ cần có khóa chính đơn",
              "Không có khóa ngoại",
              "Có ít nhất 3 cột"
            ],
            "ans": 0,
            "exp": "3NF loại bỏ mọi Transitive Dependency (`PK → A → B`)."
          },
          {
            "q": "Xét bảng `nhan_vien(ma_nv, ho_ten, ma_pb, ten_pb)` với PK `ma_nv`. Chuỗi phụ thuộc bắc cầu nào đang vi phạm 3NF?",
            "opts": [
              "`ma_nv → ma_pb → ten_pb`",
              "`ma_nv → ho_ten`",
              "`ten_pb → ho_ten`",
              "Không có vi phạm nào"
            ],
            "ans": 0,
            "exp": "`ten_pb` phụ thuộc vào `ma_pb` (không phải khóa) thay vì trực tiếp vào `ma_nv`."
          },
          {
            "q": "Câu nói nổi tiếng tổng kết 1NF, 2NF, 3NF là: mọi thuộc tính không khóa phụ thuộc vào...",
            "opts": [
              "\"Khóa, Toàn bộ Khóa, và Không gì ngoài Khóa\"",
              "\"Tên bảng, tên cột và tên CSDL\"",
              "\"Khóa ngoại, Index và View\"",
              "\"Số dòng, số cột và dung lượng\""
            ],
            "ans": 0,
            "exp": "Khóa (1NF) – Toàn bộ Khóa (2NF) – Không gì ngoài Khóa (3NF)."
          },
          {
            "q": "BCNF (Boyce–Codd Normal Form) có yêu cầu cốt lõi nào chặt hơn 3NF?",
            "opts": [
              "Với mọi phụ thuộc hàm không tầm thường X → Y, vế trái X BẮT BUỘC phải là một siêu khóa (Superkey)",
              "Cấm hoàn toàn khóa chính tổ hợp",
              "Mỗi bảng chỉ được có tối đa 2 cột",
              "Không được chứa giá trị NULL"
            ],
            "ans": 0,
            "exp": "BCNF loại trừ trường hợp một thuộc tính không khóa lại quyết định một phần của khóa dự tuyển."
          },
          {
            "q": "Tại sao việc lưu cột `thanh_tien` cứng bên cạnh `so_luong` và `don_gia` thường bị coi là vi phạm nguyên tắc 3NF?",
            "opts": [
              "Vì `(so_luong, don_gia) → thanh_tien` tạo phụ thuộc giữa các cột không khóa; nếu sửa `so_luong` mà quên sửa `thanh_tien` dữ liệu sẽ mâu thuẫn",
              "Vì SQL không lưu được số tiền lớn",
              "Vì dấu nhân không hợp lệ",
              "Vì vi phạm 1NF"
            ],
            "ans": 0,
            "exp": "Dữ liệu dẫn xuất nên tính động khi truy vấn hoặc dùng View/Generated Column."
          },
          {
            "q": "Trong bảng `sach(ma_sach, ten_sach, ma_nxb, ten_nxb, dia_chi_nxb)` với PK `ma_sach`, để đưa về 3NF ta tách bảng nào?",
            "opts": [
              "Tách `nha_xuat_ban(ma_nxb, ten_nxb, dia_chi_nxb)` và giữ `sach(ma_sach, ten_sach, ma_nxb)`",
              "Tách riêng `ten_sach` thành 1 bảng",
              "Đưa `ten_nxb` làm khóa chính",
              "Giữ nguyên không cần tách"
            ],
            "ans": 0,
            "exp": "Loại bỏ phụ thuộc bắc cầu `ma_sach → ma_nxb → (ten_nxb, dia_chi_nxb)`."
          },
          {
            "q": "Một bảng có khóa đơn `id` và 2 cột không khóa `ma_buu_chinh`, `ten_thanh_pho` (biết mã bưu chính suy ra tên thành phố). Bảng này đạt tối đa dạng chuẩn nào?",
            "opts": [
              "Đạt 2NF nhưng VI PHẠM 3NF (do `id → ma_buu_chinh → ten_thanh_pho`)",
              "Đạt 3NF và BCNF",
              "Chưa đạt 1NF",
              "Vi phạm 2NF"
            ],
            "ans": 0,
            "exp": "Khóa đơn nên tự đạt 2NF, nhưng phụ thuộc bắc cầu làm vi phạm 3NF."
          },
          {
            "q": "Đa số các hệ thống phần mềm quản lý thực tế (trường học, bán hàng, ngân hàng) thường chuẩn hóa đến mức nào?",
            "opts": [
              "Dạng chuẩn 3 (3NF) hoặc BCNF",
              "Dừng ở 0NF",
              "Chỉ cần 1NF là đủ",
              "Luôn phải đến 6NF"
            ],
            "ans": 0,
            "exp": "3NF/BCNF đạt điểm cân bằng tối ưu giữa tính toàn vẹn dữ liệu và sự gọn gàng khi truy vấn."
          },
          {
            "q": "Khẳng định nào ĐÚNG về quan hệ giữa 3NF và BCNF?",
            "opts": [
              "Mọi bảng đạt BCNF đều chắc chắn đạt 3NF, nhưng không phải bảng nào đạt 3NF cũng đạt BCNF",
              "Mọi bảng đạt 3NF đều đạt BCNF",
              "3NF chặt hơn BCNF",
              "Hai dạng chuẩn không liên quan"
            ],
            "ans": 0,
            "exp": "BCNF là phiên bản chặt hơn (đôi khi gọi là 3.5NF)."
          },
          {
            "q": "Sau khi chuẩn hóa CSDL về 3NF, lợi ích nổi bật nhất khi lập trình ứng dụng web là gì?",
            "opts": [
              "Cập nhật dữ liệu nhất quán tại 1 điểm duy nhất, tiết kiệm lưu trữ và đảm bảo khóa ngoại chặt chẽ",
              "Ứng dụng không cần mật khẩu đăng nhập",
              "Không bao giờ cần sao lưu CSDL",
              "Không cần viết câu lệnh SELECT"
            ],
            "ans": 0,
            "exp": "3NF tạo nền móng dữ liệu sạch, tin cậy và dễ mở rộng lâu dài."
          }
        ],
        "summary": "3NF triệt tiêu phụ thuộc bắc cầu giữa các cột không khóa; cùng với BCNF, đây là tiêu chuẩn vàng thiết kế mọi CSDL quan hệ bền vững."
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 10 – Chuẩn hóa cơ sở dữ liệu",
      "questions": [
        {
          "q": "Việc sửa số điện thoại của một giáo viên ở 1 dòng nhưng quên sửa ở 20 dòng khác là ví dụ của loại bất thường nào?",
          "opts": [
            "Bất thường Cập nhật (Update Anomaly)",
            "Bất thường Chèn",
            "Bất thường Xóa",
            "Lỗi khóa ngoại"
          ],
          "ans": 0,
          "exp": "Dư thừa dữ liệu dẫn đến mâu thuẫn khi cập nhật."
        },
        {
          "q": "Một ô chứa danh sách `\"Bóng đá, Cờ vua, Bơi lội\"` vi phạm trực tiếp dạng chuẩn nào?",
          "opts": [
            "1NF (vi phạm tính nguyên tố)",
            "2NF",
            "3NF",
            "BCNF"
          ],
          "ans": 0,
          "exp": "1NF yêu cầu mỗi ô chỉ chứa 1 giá trị nguyên tố."
        },
        {
          "q": "Vi phạm Dạng chuẩn 2 (2NF — phụ thuộc hàm bộ phận) CHỈ có thể xảy ra ở loại bảng nào?",
          "opts": [
            "Bảng có khóa chính tổ hợp từ 2 cột trở lên",
            "Bảng có khóa chính 1 cột",
            "Bảng có khóa ngoại",
            "Bảng không có dữ liệu"
          ],
          "ans": 0,
          "exp": "Khóa đơn 1 cột không có tập con thực sự nên tự đạt 2NF sau 1NF."
        },
        {
          "q": "Xét bảng `hoc_sinh(ma_hs, ho_ten, ma_lop, ten_gvcn)` với PK `ma_hs`. Bảng này vi phạm dạng chuẩn nào?",
          "opts": [
            "3NF (do phụ thuộc bắc cầu `ma_hs → ma_lop → ten_gvcn`)",
            "1NF",
            "2NF",
            "Không vi phạm chuẩn nào"
          ],
          "ans": 0,
          "exp": "Tách `lop` và `giao_vien` sẽ đưa thiết kế về 3NF."
        },
        {
          "q": "Trong BCNF, với mọi phụ thuộc hàm không tầm thường $X \to Y$, điều kiện bắt buộc đối với vế trái $X$ là gì?",
          "opts": [
            "X phải là một siêu khóa (Superkey)",
            "X phải là số nguyên",
            "X phải là khóa ngoại",
            "X không được chứa NULL"
          ],
          "ans": 0,
          "exp": "Định nghĩa chuẩn của Boyce–Codd Normal Form."
        }
      ]
    }
  }
];
