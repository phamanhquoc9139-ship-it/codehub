/* ============================================================================
 * CodeHub SQL — 10 Isolated Practice Databases (100% Fictional Synthetic Data)
 * + ERD Schemas, Init SQL, Secondary Auto-Grader Datasets & 14 Real Projects
 * ZERO personal data of real students, teachers, or CodeHub users.
 * ============================================================================ */
(function (global) {
  'use strict';

  const SQL_SAMPLE_DATABASES = [
    {
      id: 'school',
      name: '1. Quản lý học sinh',
      shortName: 'Trường THPT Minh Khai (Giả lập)',
      desc: 'Quản lý lớp học, hồ sơ học sinh, giáo viên chủ nhiệm và câu lạc bộ ngoại khóa.',
      erd: {
        tables: [
          { id: 'giao_vien', name: 'giao_vien', x: 30, y: 30, cols: [
            { name: 'ma_gv', type: 'INTEGER', pk: true, nn: true },
            { name: 'ho_ten', type: 'TEXT', nn: true },
            { name: 'bo_mon', type: 'TEXT', nn: true },
            { name: 'nam_cong_tac', type: 'INTEGER' }
          ]},
          { id: 'lop', name: 'lop', x: 300, y: 30, cols: [
            { name: 'ma_lop', type: 'TEXT', pk: true, nn: true },
            { name: 'ten_lop', type: 'TEXT', nn: true },
            { name: 'khoi', type: 'INTEGER', nn: true },
            { name: 'ma_gvcn', type: 'INTEGER', fk: 'giao_vien.ma_gv' }
          ]},
          { id: 'hoc_sinh', name: 'hoc_sinh', x: 560, y: 30, cols: [
            { name: 'ma_hs', type: 'INTEGER', pk: true, nn: true },
            { name: 'ho_ten', type: 'TEXT', nn: true },
            { name: 'gioi_tinh', type: 'TEXT', nn: true },
            { name: 'ngay_sinh', type: 'TEXT' },
            { name: 'diem_tb', type: 'REAL' },
            { name: 'ma_lop', type: 'TEXT', fk: 'lop.ma_lop' },
            { name: 'email', type: 'TEXT' }
          ]},
          { id: 'clb_tham_gia', name: 'clb_tham_gia', x: 300, y: 260, cols: [
            { name: 'id', type: 'INTEGER', pk: true, nn: true },
            { name: 'ma_hs', type: 'INTEGER', fk: 'hoc_sinh.ma_hs', nn: true },
            { name: 'ten_clb', type: 'TEXT', nn: true },
            { name: 'vai_tro', type: 'TEXT' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE giao_vien (
  ma_gv INTEGER PRIMARY KEY,
  ho_ten TEXT NOT NULL,
  bo_mon TEXT NOT NULL,
  nam_cong_tac INTEGER DEFAULT 1
);
CREATE TABLE lop (
  ma_lop TEXT PRIMARY KEY,
  ten_lop TEXT NOT NULL UNIQUE,
  khoi INTEGER NOT NULL CHECK(khoi IN (10,11,12)),
  ma_gvcn INTEGER REFERENCES giao_vien(ma_gv)
);
CREATE TABLE hoc_sinh (
  ma_hs INTEGER PRIMARY KEY,
  ho_ten TEXT NOT NULL,
  gioi_tinh TEXT NOT NULL CHECK(gioi_tinh IN ('Nam','Nữ')),
  ngay_sinh TEXT,
  diem_tb REAL CHECK(diem_tb >= 0 AND diem_tb <= 10),
  ma_lop TEXT REFERENCES lop(ma_lop),
  email TEXT
);
CREATE TABLE clb_tham_gia (
  id INTEGER PRIMARY KEY,
  ma_hs INTEGER NOT NULL REFERENCES hoc_sinh(ma_hs),
  ten_clb TEXT NOT NULL,
  vai_tro TEXT DEFAULT 'Thành viên'
);
INSERT INTO giao_vien VALUES
  (1,'GV Giả Lập A','Tin học',8),
  (2,'GV Giả Lập B','Toán học',12),
  (3,'GV Giả Lập C','Vật lí',5),
  (4,'GV Giả Lập D','Hóa học',10);
INSERT INTO lop VALUES
  ('10A1','Lớp 10A1',10,1),
  ('11A1','Lớp 11A1',11,2),
  ('12A1','Lớp 12A1',12,3),
  ('12A2','Lớp 12A2',12,NULL);
INSERT INTO hoc_sinh VALUES
  (101,'Trần Văn An','Nam','2009-03-14',8.6,'10A1','an101@demo.edu'),
  (102,'Lê Thị Bình','Nữ','2009-07-22',9.2,'10A1','binh102@demo.edu'),
  (103,'Nguyễn Minh Châu','Nữ','2009-11-05',7.4,'10A1',NULL),
  (104,'Phạm Gia Dũng','Nam','2008-02-19',8.1,'11A1','dung104@demo.edu'),
  (105,'Hoàng Thu Hà','Nữ','2008-09-10',9.5,'11A1','ha105@demo.edu'),
  (106,'Đỗ Quốc Khánh','Nam','2008-05-30',6.8,'11A1',NULL),
  (107,'Vũ Bảo Lan','Nữ','2007-01-12',8.9,'12A1','lan107@demo.edu'),
  (108,'Bùi Đức Mạnh','Nam','2007-08-25',7.9,'12A1','manh108@demo.edu'),
  (109,'Ngô Ngọc Nhi','Nữ','2007-12-03',9.1,'12A1','nhi109@demo.edu'),
  (110,'Đặng Hải Phong','Nam','2007-04-17',6.2,'12A1',NULL),
  (111,'Lý Kim Oanh','Nữ','2008-06-21',8.4,'11A1','oanh111@demo.edu'),
  (112,'Mai Tuấn Quân','Nam','2009-10-08',7.0,NULL,'quan112@demo.edu');
INSERT INTO clb_tham_gia VALUES
  (1,101,'CLB Tin học','Chủ nhiệm'),
  (2,102,'CLB Tin học','Thành viên'),
  (3,105,'CLB Robotics','Chủ nhiệm'),
  (4,107,'CLB Tiếng Anh','Thành viên'),
  (5,109,'CLB Tin học','Phó chủ nhiệm'),
  (6,104,'CLB Robotics','Thành viên');`,
      altSql: `INSERT INTO hoc_sinh VALUES (113,'Tô Thanh Sơn','Nam','2009-01-15',9.6,'10A1','son113@demo.edu');`
    },

    {
      id: 'grades',
      name: '2. Quản lý điểm học tập',
      shortName: 'Bảng điểm Học kỳ (Giả lập)',
      desc: 'Quản lý sinh viên, môn học, tín chỉ và bảng điểm chi tiết nhiều học kỳ.',
      erd: {
        tables: [
          { id: 'sinh_vien', name: 'sinh_vien', x: 30, y: 40, cols: [
            { name: 'ma_sv', type: 'TEXT', pk: true, nn: true },
            { name: 'ho_ten', type: 'TEXT', nn: true },
            { name: 'nganh', type: 'TEXT', nn: true },
            { name: 'khoa_hoc', type: 'INTEGER' }
          ]},
          { id: 'mon_hoc', name: 'mon_hoc', x: 540, y: 40, cols: [
            { name: 'ma_mon', type: 'TEXT', pk: true, nn: true },
            { name: 'ten_mon', type: 'TEXT', nn: true },
            { name: 'so_tin_chi', type: 'INTEGER', nn: true }
          ]},
          { id: 'ket_qua', name: 'ket_qua', x: 280, y: 200, cols: [
            { name: 'id', type: 'INTEGER', pk: true, nn: true },
            { name: 'ma_sv', type: 'TEXT', fk: 'sinh_vien.ma_sv', nn: true },
            { name: 'ma_mon', type: 'TEXT', fk: 'mon_hoc.ma_mon', nn: true },
            { name: 'hoc_ky', type: 'TEXT', nn: true },
            { name: 'diem_qt', type: 'REAL' },
            { name: 'diem_thi', type: 'REAL' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE sinh_vien (
  ma_sv TEXT PRIMARY KEY,
  ho_ten TEXT NOT NULL,
  nganh TEXT NOT NULL,
  khoa_hoc INTEGER DEFAULT 2025
);
CREATE TABLE mon_hoc (
  ma_mon TEXT PRIMARY KEY,
  ten_mon TEXT NOT NULL UNIQUE,
  so_tin_chi INTEGER NOT NULL CHECK(so_tin_chi BETWEEN 1 AND 6)
);
CREATE TABLE ket_qua (
  id INTEGER PRIMARY KEY,
  ma_sv TEXT NOT NULL REFERENCES sinh_vien(ma_sv),
  ma_mon TEXT NOT NULL REFERENCES mon_hoc(ma_mon),
  hoc_ky TEXT NOT NULL,
  diem_qt REAL CHECK(diem_qt BETWEEN 0 AND 10),
  diem_thi REAL CHECK(diem_thi BETWEEN 0 AND 10)
);
INSERT INTO sinh_vien VALUES
  ('SV01','Võ Minh Trí','CNTT',2024),
  ('SV02','Trịnh Ngọc Mai','Khoa học Dữ liệu',2024),
  ('SV03','Phan Quốc Bảo','CNTT',2025),
  ('SV04','Đinh Thảo Vy','An toàn Thông tin',2025),
  ('SV05','Châu Gia Huy','Khoa học Dữ liệu',2024),
  ('SV06','Tạ Khánh Ngân','CNTT',2025);
INSERT INTO mon_hoc VALUES
  ('CS101','Cơ sở dữ liệu SQL',3),
  ('CS102','Lập trình Python',3),
  ('CS103','Cấu trúc dữ liệu',4),
  ('MA101','Toán rời rạc',3),
  ('CS104','Mạng máy tính',3);
INSERT INTO ket_qua VALUES
  (1,'SV01','CS101','HK1-2025',8.5,9.0),
  (2,'SV01','CS102','HK1-2025',9.0,8.5),
  (3,'SV01','CS103','HK2-2025',7.5,8.0),
  (4,'SV02','CS101','HK1-2025',9.5,9.5),
  (5,'SV02','CS102','HK1-2025',8.8,9.2),
  (6,'SV02','MA101','HK2-2025',9.0,8.5),
  (7,'SV03','CS101','HK1-2025',6.5,5.5),
  (8,'SV03','CS102','HK1-2025',7.0,7.5),
  (9,'SV04','CS101','HK1-2025',8.0,NULL),
  (10,'SV04','CS104','HK2-2025',8.5,9.0),
  (11,'SV05','CS101','HK1-2025',7.8,8.2),
  (12,'SV05','CS103','HK2-2025',8.2,8.8);`,
      altSql: `INSERT INTO ket_qua VALUES (13,'SV06','CS101','HK1-2025',9.2,9.6);`
    },

    {
      id: 'library',
      name: '3. Quản lý thư viện',
      shortName: 'Thư viện Tri Thức (Giả lập)',
      desc: 'Quản lý thể loại, đầu sách, độc giả và lịch sử mượn – trả sách.',
      erd: {
        tables: [
          { id: 'the_loai', name: 'the_loai', x: 30, y: 30, cols: [
            { name: 'ma_tl', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_tl', type: 'TEXT', nn: true }
          ]},
          { id: 'sach', name: 'sach', x: 280, y: 30, cols: [
            { name: 'ma_sach', type: 'INTEGER', pk: true, nn: true },
            { name: 'tieu_de', type: 'TEXT', nn: true },
            { name: 'tac_gia', type: 'TEXT', nn: true },
            { name: 'nam_xb', type: 'INTEGER' },
            { name: 'so_luong', type: 'INTEGER' },
            { name: 'ma_tl', type: 'INTEGER', fk: 'the_loai.ma_tl' }
          ]},
          { id: 'doc_gia', name: 'doc_gia', x: 560, y: 30, cols: [
            { name: 'ma_dg', type: 'INTEGER', pk: true, nn: true },
            { name: 'ho_ten', type: 'TEXT', nn: true },
            { name: 'hang_the', type: 'TEXT' }
          ]},
          { id: 'phieu_muon', name: 'phieu_muon', x: 300, y: 250, cols: [
            { name: 'ma_pm', type: 'INTEGER', pk: true, nn: true },
            { name: 'ma_dg', type: 'INTEGER', fk: 'doc_gia.ma_dg', nn: true },
            { name: 'ma_sach', type: 'INTEGER', fk: 'sach.ma_sach', nn: true },
            { name: 'ngay_muon', type: 'TEXT', nn: true },
            { name: 'ngay_tra', type: 'TEXT' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE the_loai (
  ma_tl INTEGER PRIMARY KEY,
  ten_tl TEXT NOT NULL UNIQUE
);
CREATE TABLE sach (
  ma_sach INTEGER PRIMARY KEY,
  tieu_de TEXT NOT NULL,
  tac_gia TEXT NOT NULL,
  nam_xb INTEGER,
  so_luong INTEGER DEFAULT 1 CHECK(so_luong >= 0),
  ma_tl INTEGER REFERENCES the_loai(ma_tl)
);
CREATE TABLE doc_gia (
  ma_dg INTEGER PRIMARY KEY,
  ho_ten TEXT NOT NULL,
  hang_the TEXT DEFAULT 'Phổ thông'
);
CREATE TABLE phieu_muon (
  ma_pm INTEGER PRIMARY KEY,
  ma_dg INTEGER NOT NULL REFERENCES doc_gia(ma_dg),
  ma_sach INTEGER NOT NULL REFERENCES sach(ma_sach),
  ngay_muon TEXT NOT NULL,
  ngay_tra TEXT
);
INSERT INTO the_loai VALUES (1,'Công nghệ thông tin'),(2,'Khoa học tự nhiên'),(3,'Văn học'),(4,'Kỹ năng sống');
INSERT INTO sach VALUES
  (1,'Nhập môn SQL & CSDL','Tác giả Mẫu 1',2023,12,1),
  (2,'Python Thực Chiến','Tác giả Mẫu 2',2024,8,1),
  (3,'Vũ trụ trong vỏ hạt dẻ','Tác giả Mẫu 3',2020,5,2),
  (4,'Hóa học quanh ta','Tác giả Mẫu 4',2021,6,2),
  (5,'Truyện ngắn Mùa Thu','Tác giả Mẫu 5',2019,10,3),
  (6,'Tư duy phản biện','Tác giả Mẫu 6',2022,7,4),
  (7,'Thiết kế Hệ thống Dữ liệu','Tác giả Mẫu 1',2025,4,1);
INSERT INTO doc_gia VALUES
  (1,'Độc giả A','VIP'),(2,'Độc giả B','Phổ thông'),(3,'Độc giả C','VIP'),(4,'Độc giả D','Phổ thông'),(5,'Độc giả E','Phổ thông');
INSERT INTO phieu_muon VALUES
  (1,1,1,'2026-01-05','2026-01-12'),
  (2,1,2,'2026-01-15',NULL),
  (3,2,3,'2026-01-18','2026-01-25'),
  (4,3,1,'2026-02-01','2026-02-09'),
  (5,3,7,'2026-02-10',NULL),
  (6,4,5,'2026-02-12','2026-02-20'),
  (7,2,6,'2026-02-14',NULL);`,
      altSql: `INSERT INTO phieu_muon VALUES (8,5,4,'2026-02-18',NULL);`
    },

    {
      id: 'sales',
      name: '4. Quản lý bán hàng',
      shortName: 'Cửa hàng Bán lẻ (Giả lập)',
      desc: 'Quản lý khách hàng, danh mục sản phẩm, đơn hàng và chi tiết doanh thu theo tháng.',
      erd: {
        tables: [
          { id: 'khach_hang', name: 'khach_hang', x: 30, y: 30, cols: [
            { name: 'ma_kh', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_kh', type: 'TEXT', nn: true },
            { name: 'thanh_pho', type: 'TEXT' },
            { name: 'hang_tv', type: 'TEXT' }
          ]},
          { id: 'don_hang', name: 'don_hang', x: 300, y: 30, cols: [
            { name: 'ma_dh', type: 'INTEGER', pk: true, nn: true },
            { name: 'ma_kh', type: 'INTEGER', fk: 'khach_hang.ma_kh', nn: true },
            { name: 'ngay_dat', type: 'TEXT', nn: true },
            { name: 'trang_thai', type: 'TEXT' }
          ]},
          { id: 'san_pham', name: 'san_pham', x: 560, y: 30, cols: [
            { name: 'ma_sp', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_sp', type: 'TEXT', nn: true },
            { name: 'nhom_sp', type: 'TEXT', nn: true },
            { name: 'don_gia', type: 'INTEGER', nn: true },
            { name: 'ton_kho', type: 'INTEGER' }
          ]},
          { id: 'chi_tiet_don', name: 'chi_tiet_don', x: 300, y: 240, cols: [
            { name: 'ma_dh', type: 'INTEGER', pk: true, fk: 'don_hang.ma_dh' },
            { name: 'ma_sp', type: 'INTEGER', pk: true, fk: 'san_pham.ma_sp' },
            { name: 'so_luong', type: 'INTEGER', nn: true },
            { name: 'gia_ban', type: 'INTEGER', nn: true }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE khach_hang (
  ma_kh INTEGER PRIMARY KEY,
  ten_kh TEXT NOT NULL,
  thanh_pho TEXT,
  hang_tv TEXT DEFAULT 'Bạc'
);
CREATE TABLE san_pham (
  ma_sp INTEGER PRIMARY KEY,
  ten_sp TEXT NOT NULL,
  nhom_sp TEXT NOT NULL,
  don_gia INTEGER NOT NULL CHECK(don_gia > 0),
  ton_kho INTEGER DEFAULT 0 CHECK(ton_kho >= 0)
);
CREATE TABLE don_hang (
  ma_dh INTEGER PRIMARY KEY,
  ma_kh INTEGER NOT NULL REFERENCES khach_hang(ma_kh),
  ngay_dat TEXT NOT NULL,
  trang_thai TEXT DEFAULT 'Hoàn thành'
);
CREATE TABLE chi_tiet_don (
  ma_dh INTEGER NOT NULL REFERENCES don_hang(ma_dh),
  ma_sp INTEGER NOT NULL REFERENCES san_pham(ma_sp),
  so_luong INTEGER NOT NULL CHECK(so_luong > 0),
  gia_ban INTEGER NOT NULL CHECK(gia_ban > 0),
  PRIMARY KEY (ma_dh, ma_sp)
);
INSERT INTO khach_hang VALUES
  (1,'Khách Hàng A','Hà Nội','Vàng'),
  (2,'Khách Hàng B','TP.HCM','Kim Cương'),
  (3,'Khách Hàng C','Đà Nẵng','Bạc'),
  (4,'Khách Hàng D','Hà Nội','Vàng'),
  (5,'Khách Hàng E','Cần Thơ','Bạc'),
  (6,'Khách Hàng F','TP.HCM','Bạc');
INSERT INTO san_pham VALUES
  (1,'Bàn phím cơ K1','Phụ kiện',1200000,25),
  (2,'Chuột không dây M2','Phụ kiện',450000,40),
  (3,'Màn hình 27 inch 4K','Màn hình',7800000,10),
  (4,'Tai nghe chống ồn H3','Âm thanh',2100000,18),
  (5,'Laptop Học Tập L14','Laptop',15500000,7),
  (6,'Giá đỡ nhôm Laptop','Phụ kiện',350000,60),
  (7,'Loa Bluetooth S5','Âm thanh',950000,22);
INSERT INTO don_hang VALUES
  (1001,1,'2026-01-10','Hoàn thành'),
  (1002,2,'2026-01-15','Hoàn thành'),
  (1003,3,'2026-02-03','Hoàn thành'),
  (1004,1,'2026-02-14','Hoàn thành'),
  (1005,4,'2026-03-02','Đang giao'),
  (1006,2,'2026-03-11','Hoàn thành'),
  (1007,5,'2026-03-20','Đã hủy');
INSERT INTO chi_tiet_don VALUES
  (1001,1,1,1200000),(1001,2,2,450000),
  (1002,5,1,15500000),(1002,6,1,350000),
  (1003,4,1,2100000),
  (1004,3,1,7800000),(1004,1,1,1200000),
  (1005,7,2,950000),
  (1006,3,2,7800000),(1006,4,1,2100000),
  (1007,2,1,450000);`,
      altSql: `INSERT INTO don_hang VALUES (1008,4,'2026-03-25','Hoàn thành'); INSERT INTO chi_tiet_don VALUES (1008,5,1,15500000);`
    },

    {
      id: 'hr',
      name: '5. Quản lý nhân viên',
      shortName: 'Nhân sự Doanh nghiệp (Giả lập)',
      desc: 'Quản lý phòng ban, nhân viên (có quan hệ tự liên kết quản lý SELF JOIN), lương và dự án.',
      erd: {
        tables: [
          { id: 'phong_ban', name: 'phong_ban', x: 30, y: 40, cols: [
            { name: 'ma_pb', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_pb', type: 'TEXT', nn: true },
            { name: 'dia_diem', type: 'TEXT' }
          ]},
          { id: 'nhan_vien', name: 'nhan_vien', x: 300, y: 40, cols: [
            { name: 'ma_nv', type: 'INTEGER', pk: true, nn: true },
            { name: 'ho_ten', type: 'TEXT', nn: true },
            { name: 'chuc_vu', type: 'TEXT' },
            { name: 'luong', type: 'INTEGER' },
            { name: 'ma_pb', type: 'INTEGER', fk: 'phong_ban.ma_pb' },
            { name: 'ma_ql', type: 'INTEGER', fk: 'nhan_vien.ma_nv' }
          ]},
          { id: 'du_an', name: 'du_an', x: 560, y: 40, cols: [
            { name: 'ma_da', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_da', type: 'TEXT', nn: true },
            { name: 'ngan_sach', type: 'INTEGER' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE phong_ban (
  ma_pb INTEGER PRIMARY KEY,
  ten_pb TEXT NOT NULL UNIQUE,
  dia_diem TEXT
);
CREATE TABLE nhan_vien (
  ma_nv INTEGER PRIMARY KEY,
  ho_ten TEXT NOT NULL,
  chuc_vu TEXT NOT NULL,
  luong INTEGER NOT NULL CHECK(luong > 0),
  ngay_vao_lam TEXT,
  ma_pb INTEGER REFERENCES phong_ban(ma_pb),
  ma_ql INTEGER REFERENCES nhan_vien(ma_nv)
);
CREATE TABLE du_an (
  ma_da INTEGER PRIMARY KEY,
  ten_da TEXT NOT NULL,
  ngan_sach INTEGER DEFAULT 0,
  ma_pb INTEGER REFERENCES phong_ban(ma_pb)
);
INSERT INTO phong_ban VALUES (1,'Kỹ thuật Phần mềm','Tầng 5'),(2,'Phân tích Dữ liệu','Tầng 6'),(3,'Thiết kế Đồ họa','Tầng 4'),(4,'Nhân sự & Vận hành','Tầng 2');
INSERT INTO nhan_vien VALUES
  (1,'Nhân viên Giám đốc A','Giám đốc Kỹ thuật',45000000,'2020-01-10',1,NULL),
  (2,'Nhân viên Trưởng nhóm B','Trưởng nhóm Backend',32000000,'2021-03-15',1,1),
  (3,'Nhân viên Lập trình C','Lập trình viên',22000000,'2023-06-01',1,2),
  (4,'Nhân viên Lập trình D','Lập trình viên',24000000,'2022-09-20',1,2),
  (5,'Nhân viên Dữ liệu E','Trưởng nhóm Data',35000000,'2021-05-12',2,1),
  (6,'Nhân viên Phân tích F','Chuyên viên BI',21000000,'2024-02-01',2,5),
  (7,'Nhân viên Thiết kế G','UI/UX Designer',23000000,'2023-04-18',3,1),
  (8,'Nhân viên Nhân sự H','Chuyên viên HR',18000000,'2024-07-01',4,NULL);
INSERT INTO du_an VALUES
  (10,'Nền tảng Học trực tuyến',500000000,1),
  (11,'Kho Dữ liệu Phân tích',350000000,2),
  (12,'Bộ Nhận diện 2026',120000000,3);`,
      altSql: `INSERT INTO nhan_vien VALUES (9,'Nhân viên Mới I','Lập trình viên',26000000,'2025-01-10',1,2);`
    },

    {
      id: 'warehouse',
      name: '6. Quản lý kho hàng',
      shortName: 'Kho Vận Logistics (Giả lập)',
      desc: 'Quản lý kho bãi, nhà cung cấp, tồn kho hàng hóa và phiếu nhập/xuất kho.',
      erd: {
        tables: [
          { id: 'nha_cung_cap', name: 'nha_cung_cap', x: 30, y: 40, cols: [
            { name: 'ma_ncc', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_ncc', type: 'TEXT', nn: true },
            { name: 'quoc_gia', type: 'TEXT' }
          ]},
          { id: 'hang_hoa', name: 'hang_hoa', x: 300, y: 40, cols: [
            { name: 'ma_hh', type: 'TEXT', pk: true, nn: true },
            { name: 'ten_hh', type: 'TEXT', nn: true },
            { name: 'don_vi', type: 'TEXT' },
            { name: 'so_luong_ton', type: 'INTEGER' },
            { name: 'ma_ncc', type: 'INTEGER', fk: 'nha_cung_cap.ma_ncc' }
          ]},
          { id: 'phieu_kho', name: 'phieu_kho', x: 560, y: 40, cols: [
            { name: 'ma_phieu', type: 'INTEGER', pk: true, nn: true },
            { name: 'ma_hh', type: 'TEXT', fk: 'hang_hoa.ma_hh', nn: true },
            { name: 'loai_phieu', type: 'TEXT', nn: true },
            { name: 'so_luong', type: 'INTEGER', nn: true },
            { name: 'ngay_lap', type: 'TEXT' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE nha_cung_cap (
  ma_ncc INTEGER PRIMARY KEY,
  ten_ncc TEXT NOT NULL,
  quoc_gia TEXT
);
CREATE TABLE hang_hoa (
  ma_hh TEXT PRIMARY KEY,
  ten_hh TEXT NOT NULL,
  don_vi TEXT DEFAULT 'Cái',
  so_luong_ton INTEGER DEFAULT 0 CHECK(so_luong_ton >= 0),
  gia_nhap INTEGER NOT NULL,
  ma_ncc INTEGER REFERENCES nha_cung_cap(ma_ncc)
);
CREATE TABLE phieu_kho (
  ma_phieu INTEGER PRIMARY KEY,
  ma_hh TEXT NOT NULL REFERENCES hang_hoa(ma_hh),
  loai_phieu TEXT NOT NULL CHECK(loai_phieu IN ('NHAP','XUAT')),
  so_luong INTEGER NOT NULL CHECK(so_luong > 0),
  ngay_lap TEXT NOT NULL
);
INSERT INTO nha_cung_cap VALUES (1,'NCC Linh Kiện Việt','Việt Nam'),(2,'NCC TechGlobal','Nhật Bản'),(3,'NCC SmartParts','Hàn Quốc');
INSERT INTO hang_hoa VALUES
  ('HH01','Ổ cứng SSD 512GB','Cái',120,950000,2),
  ('HH02','Thanh RAM DDR5 16GB','Thanh',85,1150000,3),
  ('HH03','Cáp HDMI 2.1','Sợi',240,120000,1),
  ('HH04','Nguồn máy tính 650W','Bộ',45,1400000,1),
  ('HH05','Quạt tản nhiệt RGB','Cái',15,280000,2);
INSERT INTO phieu_kho VALUES
  (1,'HH01','NHAP',50,'2026-01-05'),
  (2,'HH01','XUAT',20,'2026-01-12'),
  (3,'HH02','NHAP',40,'2026-01-18'),
  (4,'HH03','XUAT',60,'2026-02-01'),
  (5,'HH05','XUAT',10,'2026-02-14');`,
      altSql: `INSERT INTO phieu_kho VALUES (6,'HH04','NHAP',25,'2026-02-20');`
    },

    {
      id: 'hotel',
      name: '7. Quản lý khách sạn',
      shortName: 'Khách sạn Biển Xanh (Giả lập)',
      desc: 'Quản lý loại phòng, danh sách phòng, khách lưu trú và phiếu đặt phòng.',
      erd: {
        tables: [
          { id: 'loai_phong', name: 'loai_phong', x: 30, y: 40, cols: [
            { name: 'ma_lp', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_lp', type: 'TEXT', nn: true },
            { name: 'gia_dem', type: 'INTEGER', nn: true }
          ]},
          { id: 'phong', name: 'phong', x: 300, y: 40, cols: [
            { name: 'so_phong', type: 'TEXT', pk: true, nn: true },
            { name: 'tang', type: 'INTEGER' },
            { name: 'trang_thai', type: 'TEXT' },
            { name: 'ma_lp', type: 'INTEGER', fk: 'loai_phong.ma_lp' }
          ]},
          { id: 'dat_phong', name: 'dat_phong', x: 560, y: 40, cols: [
            { name: 'ma_dp', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_khach', type: 'TEXT', nn: true },
            { name: 'so_phong', type: 'TEXT', fk: 'phong.so_phong', nn: true },
            { name: 'so_dem', type: 'INTEGER', nn: true },
            { name: 'ngay_nhan', type: 'TEXT' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE loai_phong (
  ma_lp INTEGER PRIMARY KEY,
  ten_lp TEXT NOT NULL UNIQUE,
  gia_dem INTEGER NOT NULL CHECK(gia_dem > 0)
);
CREATE TABLE phong (
  so_phong TEXT PRIMARY KEY,
  tang INTEGER NOT NULL,
  trang_thai TEXT DEFAULT 'Trống',
  ma_lp INTEGER NOT NULL REFERENCES loai_phong(ma_lp)
);
CREATE TABLE dat_phong (
  ma_dp INTEGER PRIMARY KEY,
  ten_khach TEXT NOT NULL,
  so_phong TEXT NOT NULL REFERENCES phong(so_phong),
  so_dem INTEGER NOT NULL CHECK(so_dem > 0),
  ngay_nhan TEXT NOT NULL
);
INSERT INTO loai_phong VALUES (1,'Standard',650000),(2,'Deluxe Sea View',1200000),(3,'VIP Suite',2500000);
INSERT INTO phong VALUES ('P101',1,'Đang ở',1),('P102',1,'Trống',1),('P201',2,'Đang ở',2),('P202',2,'Trống',2),('P301',3,'Đã đặt',3);
INSERT INTO dat_phong VALUES
  (1,'Khách Sạn A','P101',2,'2026-03-01'),
  (2,'Khách Sạn B','P201',3,'2026-03-02'),
  (3,'Khách Sạn C','P301',4,'2026-03-05'),
  (4,'Khách Sạn D','P102',1,'2026-03-08');`,
      altSql: `INSERT INTO dat_phong VALUES (5,'Khách Sạn E','P202',2,'2026-03-10');`
    },

    {
      id: 'restaurant',
      name: '8. Quản lý nhà hàng',
      shortName: 'Nhà hàng Sen Việt (Giả lập)',
      desc: 'Quản lý thực đơn món ăn, bàn ăn, hóa đơn thanh toán và món bán chạy.',
      erd: {
        tables: [
          { id: 'mon_an', name: 'mon_an', x: 30, y: 40, cols: [
            { name: 'ma_mon', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_mon', type: 'TEXT', nn: true },
            { name: 'loai', type: 'TEXT' },
            { name: 'gia', type: 'INTEGER', nn: true }
          ]},
          { id: 'hoa_don', name: 'hoa_don', x: 300, y: 40, cols: [
            { name: 'ma_hd', type: 'INTEGER', pk: true, nn: true },
            { name: 'so_ban', type: 'INTEGER', nn: true },
            { name: 'ngay_lap', type: 'TEXT', nn: true }
          ]},
          { id: 'chi_tiet_hd', name: 'chi_tiet_hd', x: 560, y: 40, cols: [
            { name: 'ma_hd', type: 'INTEGER', pk: true, fk: 'hoa_don.ma_hd' },
            { name: 'ma_mon', type: 'INTEGER', pk: true, fk: 'mon_an.ma_mon' },
            { name: 'so_luong', type: 'INTEGER', nn: true }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE mon_an (
  ma_mon INTEGER PRIMARY KEY,
  ten_mon TEXT NOT NULL,
  loai TEXT NOT NULL,
  gia INTEGER NOT NULL CHECK(gia > 0)
);
CREATE TABLE hoa_don (
  ma_hd INTEGER PRIMARY KEY,
  so_ban INTEGER NOT NULL,
  ngay_lap TEXT NOT NULL
);
CREATE TABLE chi_tiet_hd (
  ma_hd INTEGER NOT NULL REFERENCES hoa_don(ma_hd),
  ma_mon INTEGER NOT NULL REFERENCES mon_an(ma_mon),
  so_luong INTEGER NOT NULL CHECK(so_luong > 0),
  PRIMARY KEY (ma_hd, ma_mon)
);
INSERT INTO mon_an VALUES
  (1,'Phở Bò Đặc Biệt','Món chính',65000),
  (2,'Cơm Tấm Sườn Bì','Món chính',55000),
  (3,'Gỏi Cuốn Tôm Thịt','Khai vị',40000),
  (4,'Trà Đào Cam Sả','Đồ uống',35000),
  (5,'Cà Phê Sữa Đá','Đồ uống',28000),
  (6,'Chè Hạt Sen','Tráng miệng',30000);
INSERT INTO hoa_don VALUES (1,3,'2026-03-10'),(2,5,'2026-03-10'),(3,2,'2026-03-11'),(4,3,'2026-03-12');
INSERT INTO chi_tiet_hd VALUES (1,1,2),(1,4,2),(2,2,3),(2,5,3),(3,1,1),(3,3,2),(3,6,2),(4,2,2),(4,4,2);`,
      altSql: `INSERT INTO hoa_don VALUES (5,1,'2026-03-13'); INSERT INTO chi_tiet_hd VALUES (5,1,3);`
    },

    {
      id: 'lms',
      name: '9. Quản lý khóa học trực tuyến',
      shortName: 'Hệ thống E-Learning (Giả lập)',
      desc: 'Quản lý giảng viên, khóa học số, học viên và tiến độ đăng ký học tập.',
      erd: {
        tables: [
          { id: 'khoa_hoc', name: 'khoa_hoc', x: 30, y: 40, cols: [
            { name: 'ma_kh', type: 'TEXT', pk: true, nn: true },
            { name: 'ten_kh', type: 'TEXT', nn: true },
            { name: 'linh_vuc', type: 'TEXT' },
            { name: 'hoc_phi', type: 'INTEGER' }
          ]},
          { id: 'hoc_vien', name: 'hoc_vien', x: 540, y: 40, cols: [
            { name: 'ma_hv', type: 'INTEGER', pk: true, nn: true },
            { name: 'ho_ten', type: 'TEXT', nn: true },
            { name: 'cap_do', type: 'TEXT' }
          ]},
          { id: 'dang_ky', name: 'dang_ky', x: 280, y: 190, cols: [
            { name: 'id', type: 'INTEGER', pk: true, nn: true },
            { name: 'ma_hv', type: 'INTEGER', fk: 'hoc_vien.ma_hv', nn: true },
            { name: 'ma_kh', type: 'TEXT', fk: 'khoa_hoc.ma_kh', nn: true },
            { name: 'tien_do', type: 'INTEGER' },
            { name: 'ngay_dk', type: 'TEXT' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE khoa_hoc (
  ma_kh TEXT PRIMARY KEY,
  ten_kh TEXT NOT NULL,
  linh_vuc TEXT NOT NULL,
  hoc_phi INTEGER DEFAULT 0 CHECK(hoc_phi >= 0)
);
CREATE TABLE hoc_vien (
  ma_hv INTEGER PRIMARY KEY,
  ho_ten TEXT NOT NULL,
  cap_do TEXT DEFAULT 'Cơ bản'
);
CREATE TABLE dang_ky (
  id INTEGER PRIMARY KEY,
  ma_hv INTEGER NOT NULL REFERENCES hoc_vien(ma_hv),
  ma_kh TEXT NOT NULL REFERENCES khoa_hoc(ma_kh),
  tien_do INTEGER DEFAULT 0 CHECK(tien_do BETWEEN 0 AND 100),
  ngay_dk TEXT NOT NULL
);
INSERT INTO khoa_hoc VALUES
  ('SQL01','SQL Cơ bản đến Nâng cao','Cơ sở dữ liệu',0),
  ('PY01','Python cho người mới','Lập trình',0),
  ('CAD01','AutoCAD 2D & 3D','Thiết kế kỹ thuật',450000),
  ('CDR01','CorelDRAW Vector','Thiết kế đồ họa',390000),
  ('DA01','Phân tích dữ liệu BI','Dữ liệu',590000);
INSERT INTO hoc_vien VALUES (1,'Học viên A','Nâng cao'),(2,'Học viên B','Trung bình'),(3,'Học viên C','Cơ bản'),(4,'Học viên D','Cơ bản'),(5,'Học viên E','Trung bình');
INSERT INTO dang_ky VALUES
  (1,1,'SQL01',100,'2026-01-02'),
  (2,1,'DA01',85,'2026-01-20'),
  (3,2,'SQL01',70,'2026-02-01'),
  (4,2,'PY01',90,'2026-02-05'),
  (5,3,'CAD01',40,'2026-02-10'),
  (6,4,'CDR01',100,'2026-02-15'),
  (7,5,'SQL01',55,'2026-03-01');`,
      altSql: `INSERT INTO dang_ky VALUES (8,3,'SQL01',95,'2026-03-05');`
    },

    {
      id: 'ecommerce',
      name: '10. Quản lý thương mại điện tử',
      shortName: 'Sàn TMĐT Mini (Giả lập)',
      desc: 'Quản lý danh mục, mặt hàng, người mua, đơn đặt hàng và điểm đánh giá sao sản phẩm.',
      erd: {
        tables: [
          { id: 'danh_muc', name: 'danh_muc', x: 25, y: 30, cols: [
            { name: 'ma_dm', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_dm', type: 'TEXT', nn: true }
          ]},
          { id: 'mat_hang', name: 'mat_hang', x: 260, y: 30, cols: [
            { name: 'ma_mh', type: 'INTEGER', pk: true, nn: true },
            { name: 'ten_mh', type: 'TEXT', nn: true },
            { name: 'gia', type: 'INTEGER', nn: true },
            { name: 'ma_dm', type: 'INTEGER', fk: 'danh_muc.ma_dm' }
          ]},
          { id: 'danh_gia', name: 'danh_gia', x: 530, y: 30, cols: [
            { name: 'id', type: 'INTEGER', pk: true, nn: true },
            { name: 'ma_mh', type: 'INTEGER', fk: 'mat_hang.ma_mh', nn: true },
            { name: 'nguoi_dg', type: 'TEXT', nn: true },
            { name: 'so_sao', type: 'INTEGER', nn: true },
            { name: 'ngay_dg', type: 'TEXT' }
          ]}
        ]
      },
      sql: `PRAGMA foreign_keys = ON;
CREATE TABLE danh_muc (
  ma_dm INTEGER PRIMARY KEY,
  ten_dm TEXT NOT NULL UNIQUE
);
CREATE TABLE mat_hang (
  ma_mh INTEGER PRIMARY KEY,
  ten_mh TEXT NOT NULL,
  gia INTEGER NOT NULL CHECK(gia > 0),
  da_ban INTEGER DEFAULT 0,
  ma_dm INTEGER REFERENCES danh_muc(ma_dm)
);
CREATE TABLE danh_gia (
  id INTEGER PRIMARY KEY,
  ma_mh INTEGER NOT NULL REFERENCES mat_hang(ma_mh),
  nguoi_dg TEXT NOT NULL,
  so_sao INTEGER NOT NULL CHECK(so_sao BETWEEN 1 AND 5),
  ngay_dg TEXT NOT NULL
);
INSERT INTO danh_muc VALUES (1,'Thiết bị học tập'),(2,'Sách công nghệ'),(3,'Phụ kiện máy tính'),(4,'Đồ dùng sáng tạo');
INSERT INTO mat_hang VALUES
  (1,'Bảng vẽ điện tử S6',1450000,140,4),
  (2,'Sách SQL Toàn Tập',185000,320,2),
  (3,'Đèn bàn học chống cận',420000,210,1),
  (4,'Hub USB-C 7 cổng',590000,175,3),
  (5,'Chuột công thái học',680000,95,3),
  (6,'Sổ tay lưới chấm A5',65000,450,1);
INSERT INTO danh_gia VALUES
  (1,1,'UserDemo01',5,'2026-01-12'),
  (2,1,'UserDemo02',4,'2026-01-20'),
  (3,2,'UserDemo03',5,'2026-02-02'),
  (4,2,'UserDemo04',5,'2026-02-11'),
  (5,3,'UserDemo01',4,'2026-02-18'),
  (6,4,'UserDemo05',3,'2026-02-22'),
  (7,6,'UserDemo02',5,'2026-03-01');`,
      altSql: `INSERT INTO danh_gia VALUES (8,5,'UserDemo06',5,'2026-03-08');`
    }
  ];

  // 10 Real-World DB Projects + 4 Capstone Projects
  const SQL_PROJECTS = [
    { id: 'proj-1', type: 'db', dbId: 'school', level: 'Cơ bản', title: 'Dự án 1: Hệ thống Quản lý Học sinh THPT', goal: 'Thiết kế 4 bảng có PK/FK, truy vấn danh sách học sinh giỏi theo lớp và thống kê tỉ lệ tham gia CLB.' },
    { id: 'proj-2', type: 'db', dbId: 'grades', level: 'Cơ bản', title: 'Dự án 2: Quản lý Điểm Học tập & Xếp loại Tín chỉ', goal: 'Tính điểm tổng kết môn (0.3*QT + 0.7*Thi), xử lý điểm NULL chưa thi và xếp hạng GPA bằng Window Function.' },
    { id: 'proj-3', type: 'db', dbId: 'library', level: 'Trung bình', title: 'Dự án 3: Hệ thống Quản lý Thư viện Số', goal: 'Theo dõi sách đang mượn (ngay_tra IS NULL), tìm sách chưa từng được mượn bằng LEFT JOIN và top độc giả.' },
    { id: 'proj-4', type: 'db', dbId: 'sales', level: 'Trung bình', title: 'Dự án 4: Phân tích Doanh thu Bán lẻ', goal: 'Tính tổng doanh thu từng tháng, top khách hàng Vàng/Kim Cương và cảnh báo sản phẩm tồn kho thấp.' },
    { id: 'proj-5', type: 'db', dbId: 'hr', level: 'Trung bình', title: 'Dự án 5: Quản trị Nhân sự & Sơ đồ Cấp quản lý', goal: 'Dùng SELF JOIN hiển thị nhân viên kèm tên quản lý trực tiếp, so sánh lương với mức trung bình phòng ban bằng CTE.' },
    { id: 'proj-6', type: 'db', dbId: 'warehouse', level: 'Trung bình', title: 'Dự án 6: Kiểm soát Nhập – Xuất – Tồn Kho', goal: 'Tổng hợp lượng nhập/xuất theo mã hàng, tính tổng giá trị tồn kho theo nhà cung cấp và tạo Trigger cập nhật tồn.' },
    { id: 'proj-7', type: 'db', dbId: 'hotel', level: 'Trung bình', title: 'Dự án 7: Hệ thống Đặt phòng Khách sạn', goal: 'Tính doanh thu dự kiến (so_dem * gia_dem), lọc phòng trống theo tầng và thống kê công suất từng hạng phòng.' },
    { id: 'proj-8', type: 'db', dbId: 'restaurant', level: 'Cơ bản', title: 'Dự án 8: Quản lý Hóa đơn & Thực đơn Nhà hàng', goal: 'Tính tổng tiền từng hóa đơn bàn ăn, tìm món bán chạy nhất và phân loại món ăn bằng CASE WHEN.' },
    { id: 'proj-9', type: 'db', dbId: 'lms', level: 'Nâng cao', title: 'Dự án 9: Theo dõi Tiến độ Khóa học Trực tuyến', goal: 'Thống kê tỉ lệ hoàn thành 100% theo lĩnh vực, doanh thu khóa học có phí và học viên chăm chỉ nhất.' },
    { id: 'proj-10', type: 'db', dbId: 'ecommerce', level: 'Nâng cao', title: 'Dự án 10: Phân tích Đánh giá Sàn Thương mại Điện tử', goal: 'Tính số sao trung bình từng mặt hàng, xếp hạng sản phẩm bán chạy theo danh mục bằng DENSE_RANK().' },
    { id: 'cap-1', type: 'capstone', dbId: 'school', level: 'Nâng cao', title: 'Dự án Tổng hợp 1 (Bài 57): CSDL Quản lý Học sinh Toàn diện', goal: 'Xây dựng lược đồ chuẩn 3NF, tạo VIEW học sinh xuất sắc, INDEX tối ưu tìm kiếm và báo cáo tổng hợp theo khối.' },
    { id: 'cap-2', type: 'capstone', dbId: 'library', level: 'Nâng cao', title: 'Dự án Tổng hợp 2 (Bài 58): CSDL Quản lý Thư viện & Trigger Mượn Trả', goal: 'Tạo Trigger tự giảm so_luong khi mượn sách, Transaction ghi phiếu mượn an toàn và báo cáo mượn quá hạn.' },
    { id: 'cap-3', type: 'capstone', dbId: 'sales', level: 'Nâng cao', title: 'Dự án Tổng hợp 3 (Bài 59): CSDL Bán hàng & Phân tích Chuỗi thời gian', goal: 'Sử dụng CTE + Window Function tính tăng trưởng doanh thu theo tháng, phân hạng khách hàng VIP và kiểm tra EXPLAIN.' },
    { id: 'cap-4', type: 'capstone', dbId: 'ecommerce', level: 'Nâng cao', title: 'Dự án Tổng hợp 4 (Bài 60): Kiến trúc CSDL Thương mại & Đánh giá Cuối khóa', goal: 'Thiết kế ERD chuẩn 3NF trong ERD Designer, sinh DDL đa hệ quản trị, nhập dữ liệu và lập báo cáo phân tích đa chiều.' }
  ];

  global.SQL_SAMPLE_DATABASES = SQL_SAMPLE_DATABASES;
  global.SQL_PROJECTS = SQL_PROJECTS;
})(window);
