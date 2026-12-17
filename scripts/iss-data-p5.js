/* Học viện CodeHub — Bảo mật Hệ thống Thông tin (ISS_CHAPTERS_P5 + Final Exam + Glossary + Standards) */
(function(g){
  g.ISS_CHAPTERS_P5 = [
  {
    "id": 21,
    "title": "CHƯƠNG 21. SAO LƯU VÀ PHỤC HỒI HỆ THỐNG",
    "desc": "Chiến lược sao lưu 3-2-1, bảo vệ bản sao lưu bất biến (Immutable), tính toán RPO/RTO phục hồi thảm họa và duy trì hoạt động liên tục.",
    "lessons": [
      {
        "id": 81,
        "title": "Bài 81. Chiến lược sao lưu 3-2-1",
        "simId": "iss-sim-29",
        "labModule": "backup_dr",
        "domain": "backup",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Chiến lược sao lưu 3-2-1\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Chiến lược sao lưu 3-2-1\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Quy tắc vàng **3-2-1** (nay mở rộng thành **3-2-1-1-0**) yêu cầu: duy trì ít nhất **3** bản dữ liệu (1 bản vận hành + 2 bản sao lưu), lưu trên **2** loại phương tiện/nền tảng lưu trữ độc lập khác nhau, có **1** bản đặt ở vị trí ngoại vi cách biệt địa lý (Offsite/Cloud khác vùng), kèm **1** bản bất biến/ngoại tuyến (Immutable/Air-gapped) và **0** lỗi khi kiểm thử phục hồi!",
          "Trong vận hành thực tế, cần kết hợp thông minh 3 kiểu sao lưu để cân bằng dung lượng và thời gian khôi phục: **Full Backup** (sao lưu toàn bộ — khôi phục nhanh nhất nhưng tốn dung lượng nhất), **Differential Backup** (sao lưu mọi thay đổi kể từ bản Full gần nhất) và **Incremental Backup** (chỉ sao lưu phần thay đổi kể từ lần sao lưu bất kỳ gần nhất + nhật ký giao dịch WAL).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Chiến lược sao lưu 3-2-1\" được liên kết trực tiếp với phân hệ \"backup_dr\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "3-2-1-1-0 Backup Rule",
            "vi": "Chuẩn sao lưu hiện đại: 3 bản dữ liệu, 2 phương tiện, 1 bản khác địa điểm, 1 bản bất biến, 0 lỗi phục hồi"
          },
          {
            "en": "Full / Differential / Incremental",
            "vi": "Ba phương thức sao lưu khác nhau về lượng dữ liệu ghi lại và số bước cần ghép khi khôi phục"
          },
          {
            "en": "Point-in-Time Recovery (PITR)",
            "vi": "Khôi phục cơ sở dữ liệu chính xác tới từng giây trước sự cố nhờ kết hợp Full Backup và nhật ký WAL"
          },
          {
            "en": "Offsite Backup",
            "vi": "Bản sao lưu lưu trữ cách biệt địa lý giúp bảo toàn dữ liệu ngay cả khi phòng máy gặp hỏa hoạn/thiên tai"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Chiến lược sao lưu 3-2-1",
          "nodes": [
            "Dữ liệu Gốc + WAL Log",
            "Full + Incremental Theo Lịch",
            "2 Phương tiện Khác nhau",
            "1 Bản Offsite + Kiểm thử Restore"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Chiến lược sao lưu 3-2-1",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Chiến lược sao lưu 3-2-1: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Dữ liệu Gốc + WAL Log"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Full + Incremental Theo Lịch • 2 Phương tiện Khác nhau"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "1 Bản Offsite + Kiểm thử Restore"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Chiến lược sao lưu 3-2-1\": Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Lưu bản sao lưu `.bak`/`.sql` ngay trên cùng một ổ cứng vật lý hoặc cùng thư mục máy chủ đang chạy cơ sở dữ liệu chính. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Chiến lược sao lưu 3-2-1\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"backup_dr\" trong System Security Lab, quan sát các tham số cấu hình của \"Chiến lược sao lưu 3-2-1\", đối chiếu 4 thuật ngữ cốt lõi (3-2-1-1-0 Backup Rule, Full / Differential / Incremental, Point-in-Time Recovery (PITR), Offsite Backup) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Chiến lược sao lưu 3-2-1\": giả lập tình huống cấu hình lệch chuẩn (Lưu bản sao lưu `.bak`/`.sql` ngay trên cùng một ổ cứng vật lý hoặc cùng thư mục máy chủ đang c...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Chiến lược sao lưu 3-2-1\" (Lưu bản sao lưu `.bak`/`.sql` ngay trên cùng một ổ cứng vật lý hoặc cùng thư mục máy chủ đang chạy cơ sở dữ liệu chính.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Chiến lược sao lưu 3-2-1.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Chiến lược sao lưu 3-2-1\", thuật ngữ chuyên ngành \"3-2-1-1-0 Backup Rule\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Chuẩn sao lưu hiện đại: 3 bản dữ liệu, 2 phương tiện, 1 bản khác địa điểm, 1 bản bất biến, 0 lỗi phục hồi",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"3-2-1-1-0 Backup Rule\" được định nghĩa là: Chuẩn sao lưu hiện đại: 3 bản dữ liệu, 2 phương tiện, 1 bản khác địa điểm, 1 bản bất biến, 0 lỗi phục hồi. Đây là khái niệm nền tảng cần nắm vững trong Chiến lược sao lưu 3-2-1."
          },
          {
            "q": "Khái niệm \"Full / Differential / Incremental\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Ba phương thức sao lưu khác nhau về lượng dữ liệu ghi lại và số bước cần ghép khi khôi phục",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Full / Differential / Incremental\" chính là: Ba phương thức sao lưu khác nhau về lượng dữ liệu ghi lại và số bước cần ghép khi khôi phục."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Chiến lược sao lưu 3-2-1\", thành phần hoặc khái niệm \"Point-in-Time Recovery (PITR)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Khôi phục cơ sở dữ liệu chính xác tới từng giây trước sự cố nhờ kết hợp Full Backup và nhật ký WAL",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Point-in-Time Recovery (PITR)\" mang ý nghĩa chuyên môn: Khôi phục cơ sở dữ liệu chính xác tới từng giây trước sự cố nhờ kết hợp Full Backup và nhật ký WAL."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Offsite Backup\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Bản sao lưu lưu trữ cách biệt địa lý giúp bảo toàn dữ liệu ngay cả khi phòng máy gặp hỏa hoạn/thiên tai"
            ],
            "ans": 3,
            "exp": "\"Offsite Backup\" được hiểu chính xác là: Bản sao lưu lưu trữ cách biệt địa lý giúp bảo toàn dữ liệu ngay cả khi phòng máy gặp hỏa hoạn/thiên tai."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Chiến lược sao lưu 3-2-1\"?",
            "opts": [
              "Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Chiến lược sao lưu 3-2-1\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Lưu bản sao lưu `.bak`/`.sql` ngay trên cùng một ổ cứng vật lý hoặc cùng thư mục máy chủ đang chạy cơ sở dữ liệu chính.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Lưu bản sao lưu `.bak`/`.sql` ngay trên cùng một ổ cứng vật lý hoặc cùng thư mục máy chủ đang chạy cơ sở dữ liệu chính."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Chiến lược sao lưu 3-2-1\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Dữ liệu Gốc + WAL Log → Full + Incremental Theo Lịch → 2 Phương tiện Khác nhau → 1 Bản Offsite + Kiểm thử Restore",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Dữ liệu Gốc + WAL Log → Full + Incremental Theo Lịch → 2 Phương tiện Khác nhau → 1 Bản Offsite + Kiểm thử Restore."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Chiến lược sao lưu 3-2-1\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Quy tắc vàng **3-2-1** (nay mở rộng thành **3-2-1-1-0**) yêu cầu: duy trì ít nhất **3** bản dữ liệu (1 bản vận hành + 2 bản sao lưu), lưu trên **2** loại phương tiện/nền tảng lưu trữ độc lập khác nhau, có **1** bản đặt ở vị trí ngoại vi cách biệt địa lý (Offsite/Cloud khác vùng), kèm **1** bản bất biến/ngoại tuyến (Immutable/Air-gapped) và **0** lỗi khi kiểm thử phục hồi!"
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Quy tắc vàng **3-2-1** (nay mở rộng thành **3-2-1-1-0**) yêu cầu: duy trì ít nhất **3** bản dữ liệu (1 bản vận hành + 2 bản sao lưu), lưu trên **2** loại phương tiện/nền tảng lưu trữ độc lập khác nhau, có **1** bản đặt ở vị trí ngoại vi cách biệt địa lý (Offsite/Cloud khác vùng), kèm **1** bản bất biến/ngoại tuyến (Immutable/Air-gapped) và **0** lỗi khi kiểm thử phục hồi!"
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Chiến lược sao lưu 3-2-1\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Chiến lược sao lưu 3-2-1\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Chiến lược sao lưu 3-2-1 là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (3-2-1-1-0 Backup Rule, Full / Differential / Incremental), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CISA Ransomware Guide — Backup Best Practices (3-2-1 Rule)",
          "NIST SP 800-34 Rev. 1 — Contingency Planning Guide"
        ]
      },
      {
        "id": 82,
        "title": "Bài 82. Bảo mật bản sao lưu và lưu trữ bất biến",
        "simId": "iss-sim-29",
        "labModule": "backup_dr",
        "domain": "backup",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật bản sao lưu và lưu trữ bất biến\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật bản sao lưu và lưu trữ bất biến\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trong các cuộc tấn công mã độc tống tiền (Ransomware) hiện đại, mục tiêu đầu tiên mà mã độc tìm xóa hoặc mã hóa chính là các ổ mạng chứa bản sao lưu! Nếu máy chủ sao lưu dùng chung miền Active Directory và dùng chung tài khoản Domain Admin với máy chủ sản xuất, bản sao lưu sẽ bị phá hủy cùng lúc với dữ liệu chính.",
          "Giải pháp phòng thủ triệt để là **Lưu trữ bất biến (Immutable Backup / WORM — Write Once, Read Many / Object Lock Compliance Mode)**: trong suốt thời hạn khóa (ví dụ 30 ngày), không một tài khoản nào — kể cả tài khoản quản trị cao nhất — có thể sửa đổi hoặc xóa sớm bản sao lưu; kết hợp **Mã hóa AES-256** bản sao lưu và tách biệt hoàn toàn hệ thống định danh máy chủ Backup khỏi AD chính.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật bản sao lưu và lưu trữ bất biến\" được liên kết trực tiếp với phân hệ \"backup_dr\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Immutable Backup (WORM)",
            "vi": "Lưu trữ ghi một lần đọc nhiều lần — khóa cứng chống sửa đổi và chống xóa trong suốt thời hạn bảo vệ"
          },
          {
            "en": "Air-Gapped Backup",
            "vi": "Bản sao lưu cách ly hoàn toàn kết nối mạng vật lý hoặc logic khỏi môi trường vận hành"
          },
          {
            "en": "Backup Encryption & Key Escrow",
            "vi": "Mã hóa bản sao lưu chống lộ lọt khi mất phương tiện và lưu giữ khóa giải mã ở kho độc lập"
          },
          {
            "en": "Backup Plane Isolation",
            "vi": "Tách riêng hệ thống tài khoản quản trị sao lưu khỏi miền Active Directory vận hành thường ngày"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật bản sao lưu và lưu trữ bất biến",
          "nodes": [
            "Tách Riêng Định danh Admin Backup",
            "Mã hóa Bản Sao lưu AES-256",
            "Ghi vào Kho Immutable WORM",
            "Cách ly Mạng (Logical Air-Gap)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật bản sao lưu và lưu trữ bất biến",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật bản sao lưu và lưu trữ bất biến: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Tách Riêng Định danh Admin Backup"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Mã hóa Bản Sao lưu AES-256 • Ghi vào Kho Immutable WORM"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Cách ly Mạng (Logical Air-Gap)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật bản sao lưu và lưu trữ bất biến\": Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Mount trực tiếp thư mục chứa toàn bộ bản sao lưu CSDL dưới quyền Ghi/Xóa tự do lên máy chủ Web và máy trạm văn phòng. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật bản sao lưu và lưu trữ bất biến\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"backup_dr\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật bản sao lưu và lưu trữ bất biến\", đối chiếu 4 thuật ngữ cốt lõi (Immutable Backup (WORM), Air-Gapped Backup, Backup Encryption & Key Escrow, Backup Plane Isolation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật bản sao lưu và lưu trữ bất biến\": giả lập tình huống cấu hình lệch chuẩn (Mount trực tiếp thư mục chứa toàn bộ bản sao lưu CSDL dưới quyền Ghi/Xóa tự do lên máy chủ Web ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật bản sao lưu và lưu trữ bất biến\" (Mount trực tiếp thư mục chứa toàn bộ bản sao lưu CSDL dưới quyền Ghi/Xóa tự do lên máy chủ Web và máy trạm văn phòng.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật bản sao lưu và lưu trữ bất biến.",
          "Đã áp dụng cấu hình chuẩn: Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật bản sao lưu và lưu trữ bất biến\", thuật ngữ chuyên ngành \"Immutable Backup (WORM)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Lưu trữ ghi một lần đọc nhiều lần — khóa cứng chống sửa đổi và chống xóa trong suốt thời hạn bảo vệ",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Immutable Backup (WORM)\" được định nghĩa là: Lưu trữ ghi một lần đọc nhiều lần — khóa cứng chống sửa đổi và chống xóa trong suốt thời hạn bảo vệ. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật bản sao lưu và lưu trữ bất biến."
          },
          {
            "q": "Khái niệm \"Air-Gapped Backup\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Bản sao lưu cách ly hoàn toàn kết nối mạng vật lý hoặc logic khỏi môi trường vận hành",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Air-Gapped Backup\" chính là: Bản sao lưu cách ly hoàn toàn kết nối mạng vật lý hoặc logic khỏi môi trường vận hành."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật bản sao lưu và lưu trữ bất biến\", thành phần hoặc khái niệm \"Backup Encryption & Key Escrow\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Mã hóa bản sao lưu chống lộ lọt khi mất phương tiện và lưu giữ khóa giải mã ở kho độc lập",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Backup Encryption & Key Escrow\" mang ý nghĩa chuyên môn: Mã hóa bản sao lưu chống lộ lọt khi mất phương tiện và lưu giữ khóa giải mã ở kho độc lập."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Backup Plane Isolation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tách riêng hệ thống tài khoản quản trị sao lưu khỏi miền Active Directory vận hành thường ngày"
            ],
            "ans": 3,
            "exp": "\"Backup Plane Isolation\" được hiểu chính xác là: Tách riêng hệ thống tài khoản quản trị sao lưu khỏi miền Active Directory vận hành thường ngày."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật bản sao lưu và lưu trữ bất biến\"?",
            "opts": [
              "Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật bản sao lưu và lưu trữ bất biến\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Mount trực tiếp thư mục chứa toàn bộ bản sao lưu CSDL dưới quyền Ghi/Xóa tự do lên máy chủ Web và máy trạm văn phòng.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Mount trực tiếp thư mục chứa toàn bộ bản sao lưu CSDL dưới quyền Ghi/Xóa tự do lên máy chủ Web và máy trạm văn phòng."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật bản sao lưu và lưu trữ bất biến\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Tách Riêng Định danh Admin Backup → Mã hóa Bản Sao lưu AES-256 → Ghi vào Kho Immutable WORM → Cách ly Mạng (Logical Air-Gap)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Tách Riêng Định danh Admin Backup → Mã hóa Bản Sao lưu AES-256 → Ghi vào Kho Immutable WORM → Cách ly Mạng (Logical Air-Gap)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật bản sao lưu và lưu trữ bất biến\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trong các cuộc tấn công mã độc tống tiền (Ransomware) hiện đại, mục tiêu đầu tiên mà mã độc tìm xóa hoặc mã hóa chính là các ổ mạng chứa bản sao lưu! Nếu máy chủ sao lưu dùng chung miền Active Directory và dùng chung tài khoản Domain Admin với máy chủ sản xuất, bản sao lưu sẽ bị phá hủy cùng lúc với dữ liệu chính."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trong các cuộc tấn công mã độc tống tiền (Ransomware) hiện đại, mục tiêu đầu tiên mà mã độc tìm xóa hoặc mã hóa chính là các ổ mạng chứa bản sao lưu! Nếu máy chủ sao lưu dùng chung miền Active Directory và dùng chung tài khoản Domain Admin với máy chủ sản xuất, bản sao lưu sẽ bị phá hủy cùng lúc với dữ liệu chính."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật bản sao lưu và lưu trữ bất biến\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật bản sao lưu và lưu trữ bất biến\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo mật bản sao lưu và lưu trữ bất biến là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Immutable Backup (WORM), Air-Gapped Backup), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 1800-26 — Data Integrity: Detecting and Responding to Ransomware",
          "ISO/IEC 27002:2022 — Control 8.13 Information Backup"
        ]
      },
      {
        "id": 83,
        "title": "Bài 83. Disaster Recovery, RPO và RTO",
        "simId": "iss-sim-29",
        "labModule": "backup_dr",
        "domain": "backup",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Disaster Recovery, RPO và RTO\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Disaster Recovery, RPO và RTO\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kế hoạch Phục hồi sau thảm họa (Disaster Recovery Plan - DRP) xoay quanh 2 chỉ số định lượng cốt lõi: **RPO (Recovery Point Objective)** — khoảng thời gian dữ liệu tối đa chấp nhận bị mất tính lùi về trước sự cố (quyết định tần suất sao lưu/nhân bản dữ liệu); và **RTO (Recovery Time Objective)** — khoảng thời gian tối đa từ lúc xảy ra sự cố đến khi khôi phục dịch vụ hoạt động trở lại (quyết định kiến trúc dự phòng Cold / Warm / Hot Standby).",
          "Một bản sao lưu chưa từng được diễn tập khôi phục thì chưa thể coi là bản sao lưu đáng tin cậy! Tổ chức bắt buộc tổ chức **Diễn tập phục hồi (Restore Drill)** định kỳ trên môi trường cô lập sạch đã vá lỗi để đo thực tế thời gian giải nén, nạp dữ liệu và kiểm tra mã băm toàn vẹn xem có đạt mục tiêu RTO/RPO đề ra hay không.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Disaster Recovery, RPO và RTO\" được liên kết trực tiếp với phân hệ \"backup_dr\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "RPO (Recovery Point Objective)",
            "vi": "Điểm khôi phục mục tiêu — lượng dữ liệu tối đa (tính theo thời gian) có thể chấp nhận mất khi gặp thảm họa"
          },
          {
            "en": "RTO (Recovery Time Objective)",
            "vi": "Thời gian khôi phục mục tiêu — thời gian ngừng hoạt động tối đa cho phép trước khi hệ thống phải chạy lại"
          },
          {
            "en": "Cold / Warm / Hot Standby",
            "vi": "Ba cấp độ hạ tầng dự phòng đánh đổi giữa chi phí duy trì và tốc độ chuyển mạch khôi phục RTO"
          },
          {
            "en": "Clean-Room Recovery Drill",
            "vi": "Diễn tập khôi phục bản sao lưu vào môi trường sạch đã vá hết lỗ hổng và quét sạch mã độc"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Disaster Recovery, RPO và RTO",
          "nodes": [
            "Định nghĩa RPO (Tần suất Backup)",
            "Định nghĩa RTO (Kiến trúc Dự phòng)",
            "Vá Lỗi Môi trường Sạch",
            "Restore Drill & Đo Thời gian Thực"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Disaster Recovery, RPO và RTO",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Disaster Recovery, RPO và RTO: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Định nghĩa RPO (Tần suất Backup)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Định nghĩa RTO (Kiến trúc Dự phòng) • Vá Lỗi Môi trường Sạch"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Restore Drill & Đo Thời gian Thực"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Disaster Recovery, RPO và RTO\": Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Chạy tác vụ sao lưu suốt 2 năm nhưng chưa bao giờ thử Restore, đến khi gặp sự cố mới phát hiện tệp sao lưu bị hỏng 0 byte hoặc thiếu khóa giải mã! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Disaster Recovery, RPO và RTO\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"backup_dr\" trong System Security Lab, quan sát các tham số cấu hình của \"Disaster Recovery, RPO và RTO\", đối chiếu 4 thuật ngữ cốt lõi (RPO (Recovery Point Objective), RTO (Recovery Time Objective), Cold / Warm / Hot Standby, Clean-Room Recovery Drill) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Disaster Recovery, RPO và RTO\": giả lập tình huống cấu hình lệch chuẩn (Chạy tác vụ sao lưu suốt 2 năm nhưng chưa bao giờ thử Restore, đến khi gặp sự cố mới phát hiện ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Disaster Recovery, RPO và RTO\" (Chạy tác vụ sao lưu suốt 2 năm nhưng chưa bao giờ thử Restore, đến khi gặp sự cố mới phát hiện tệp sao lưu bị hỏng 0 byte hoặc thiếu khóa giải mã!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Disaster Recovery, RPO và RTO.",
          "Đã áp dụng cấu hình chuẩn: Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Disaster Recovery, RPO và RTO\", thuật ngữ chuyên ngành \"RPO (Recovery Point Objective)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Điểm khôi phục mục tiêu — lượng dữ liệu tối đa (tính theo thời gian) có thể chấp nhận mất khi gặp thảm họa",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"RPO (Recovery Point Objective)\" được định nghĩa là: Điểm khôi phục mục tiêu — lượng dữ liệu tối đa (tính theo thời gian) có thể chấp nhận mất khi gặp thảm họa. Đây là khái niệm nền tảng cần nắm vững trong Disaster Recovery, RPO và RTO."
          },
          {
            "q": "Khái niệm \"RTO (Recovery Time Objective)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Thời gian khôi phục mục tiêu — thời gian ngừng hoạt động tối đa cho phép trước khi hệ thống phải chạy lại",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"RTO (Recovery Time Objective)\" chính là: Thời gian khôi phục mục tiêu — thời gian ngừng hoạt động tối đa cho phép trước khi hệ thống phải chạy lại."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Disaster Recovery, RPO và RTO\", thành phần hoặc khái niệm \"Cold / Warm / Hot Standby\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Ba cấp độ hạ tầng dự phòng đánh đổi giữa chi phí duy trì và tốc độ chuyển mạch khôi phục RTO",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Cold / Warm / Hot Standby\" mang ý nghĩa chuyên môn: Ba cấp độ hạ tầng dự phòng đánh đổi giữa chi phí duy trì và tốc độ chuyển mạch khôi phục RTO."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Clean-Room Recovery Drill\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Diễn tập khôi phục bản sao lưu vào môi trường sạch đã vá hết lỗ hổng và quét sạch mã độc"
            ],
            "ans": 3,
            "exp": "\"Clean-Room Recovery Drill\" được hiểu chính xác là: Diễn tập khôi phục bản sao lưu vào môi trường sạch đã vá hết lỗ hổng và quét sạch mã độc."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Disaster Recovery, RPO và RTO\"?",
            "opts": [
              "Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Disaster Recovery, RPO và RTO\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Chạy tác vụ sao lưu suốt 2 năm nhưng chưa bao giờ thử Restore, đến khi gặp sự cố mới phát hiện tệp sao lưu bị hỏng 0 byte hoặc thiếu khóa giải mã!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Chạy tác vụ sao lưu suốt 2 năm nhưng chưa bao giờ thử Restore, đến khi gặp sự cố mới phát hiện tệp sao lưu bị hỏng 0 byte hoặc thiếu khóa giải mã!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Disaster Recovery, RPO và RTO\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Định nghĩa RPO (Tần suất Backup) → Định nghĩa RTO (Kiến trúc Dự phòng) → Vá Lỗi Môi trường Sạch → Restore Drill & Đo Thời gian Thực",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Định nghĩa RPO (Tần suất Backup) → Định nghĩa RTO (Kiến trúc Dự phòng) → Vá Lỗi Môi trường Sạch → Restore Drill & Đo Thời gian Thực."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Disaster Recovery, RPO và RTO\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kế hoạch Phục hồi sau thảm họa (Disaster Recovery Plan - DRP) xoay quanh 2 chỉ số định lượng cốt lõi: **RPO (Recovery Point Objective)** — khoảng thời gian dữ liệu tối đa chấp nhận bị mất tính lùi về trước sự cố (quyết định tần suất sao lưu/nhân bản dữ liệu); và **RTO (Recovery Time Objective)** — khoảng thời gian tối đa từ lúc xảy ra sự cố đến khi khôi phục dịch vụ hoạt động trở lại (quyết định kiến trúc dự phòng Cold / Warm / Hot Standby)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kế hoạch Phục hồi sau thảm họa (Disaster Recovery Plan - DRP) xoay quanh 2 chỉ số định lượng cốt lõi: **RPO (Recovery Point Objective)** — khoảng thời gian dữ liệu tối đa chấp nhận bị mất tính lùi về trước sự cố (quyết định tần suất sao lưu/nhân bản dữ liệu); và **RTO (Recovery Time Objective)** — khoảng thời gian tối đa từ lúc xảy ra sự cố đến khi khôi phục dịch vụ hoạt động trở lại (quyết định kiến trúc dự phòng Cold / Warm / Hot Standby)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Disaster Recovery, RPO và RTO\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Disaster Recovery, RPO và RTO\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Disaster Recovery, RPO và RTO là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (RPO (Recovery Point Objective), RTO (Recovery Time Objective)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-34 Rev. 1 — Contingency Planning Guide for Federal Information Systems",
          "ISO 22301:2019 — Security and Resilience (BCMS)"
        ]
      },
      {
        "id": 84,
        "title": "Bài 84. Business Continuity – Duy trì hoạt động liên tục",
        "simId": "iss-sim-29",
        "labModule": "backup_dr",
        "domain": "backup",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Business Continuity – Duy trì hoạt động liên tục\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Business Continuity – Duy trì hoạt động liên tục\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trong khi Disaster Recovery (DR) tập trung khôi phục hạ tầng CNTT kỹ thuật, thì **Business Continuity Management (BCM — Quản lý duy trì hoạt động liên tục)** bao quát toàn bộ quy trình nghiệp vụ, nhân sự thay thế, truyền thông nội bộ/bên ngoài và phương án vận hành dự phòng để tổ chức (trường học, bệnh viện, doanh nghiệp) vẫn duy trì các chức năng thiết yếu trong lúc hệ thống đang khắc phục.",
          "Trọng tâm của BCM là Phân tích tác động nghiệp vụ (**BIA — Business Impact Analysis**): xác định quy trình nào là tối quan trọng (ví dụ tổ chức thi, tra cứu hồ sơ khẩn), thứ tự ưu tiên khôi phục từng hệ thống phụ thuộc (AD/DNS phải lên trước → Database → API → Web Portal) và danh bạ liên lạc khẩn cấp ngoại tuyến (Out-of-Band Communication).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Business Continuity – Duy trì hoạt động liên tục\" được liên kết trực tiếp với phân hệ \"backup_dr\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Business Continuity Plan (BCP)",
            "vi": "Kế hoạch tổng thể duy trì các hoạt động cốt lõi của tổ chức không bị tê liệt trước biến cố lớn"
          },
          {
            "en": "Business Impact Analysis (BIA)",
            "vi": "Phân tích đánh giá hậu quả gián đoạn theo thời gian để xếp thứ tự ưu tiên phục hồi các phân hệ"
          },
          {
            "en": "System Dependency Order",
            "vi": "Thứ tự khôi phục bắt buộc theo phụ thuộc kỹ thuật (Định danh/Mạng → CSDL → Dịch vụ Ứng dụng)"
          },
          {
            "en": "Out-of-Band Communication",
            "vi": "Kênh liên lạc và tài liệu khẩn cấp độc lập không phụ thuộc vào hạ tầng mạng đang gặp sự cố"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Business Continuity – Duy trì hoạt động liên tục",
          "nodes": [
            "Phân tích BIA & Xếp Ưu tiên",
            "Kích hoạt Kênh Khẩn cấp Độc lập",
            "Vận hành Phương án Tạm thời",
            "Khôi phục Theo Thứ tự Phụ thuộc"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Business Continuity – Duy trì hoạt động liên tục",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Business Continuity – Duy trì hoạt động liên tục: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Phân tích BIA & Xếp Ưu tiên"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kích hoạt Kênh Khẩn cấp Độc lập • Vận hành Phương án Tạm thời"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Khôi phục Theo Thứ tự Phụ thuộc"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Business Continuity – Duy trì hoạt động liên tục\": Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Khi xảy ra sự cố mất hệ thống chính, toàn bộ tài liệu hướng dẫn khôi phục và danh bạ liên hệ đội ứng cứu lại chỉ lưu duy nhất... trên chính máy chủ đang bị sập! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Business Continuity – Duy trì hoạt động liên tục\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"backup_dr\" trong System Security Lab, quan sát các tham số cấu hình của \"Business Continuity – Duy trì hoạt động liên tục\", đối chiếu 4 thuật ngữ cốt lõi (Business Continuity Plan (BCP), Business Impact Analysis (BIA), System Dependency Order, Out-of-Band Communication) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Business Continuity – Duy trì hoạt động liên tục\": giả lập tình huống cấu hình lệch chuẩn (Khi xảy ra sự cố mất hệ thống chính, toàn bộ tài liệu hướng dẫn khôi phục và danh bạ liên hệ độ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Business Continuity – Duy trì hoạt động liên tục\" (Khi xảy ra sự cố mất hệ thống chính, toàn bộ tài liệu hướng dẫn khôi phục và danh bạ liên hệ đội ứng cứu lại chỉ lưu duy nhất... trên chính máy chủ đang bị sập!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Business Continuity – Duy trì hoạt động liên tục.",
          "Đã áp dụng cấu hình chuẩn: Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Business Continuity – Duy trì hoạt động liên tục\", thuật ngữ chuyên ngành \"Business Continuity Plan (BCP)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Kế hoạch tổng thể duy trì các hoạt động cốt lõi của tổ chức không bị tê liệt trước biến cố lớn",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Business Continuity Plan (BCP)\" được định nghĩa là: Kế hoạch tổng thể duy trì các hoạt động cốt lõi của tổ chức không bị tê liệt trước biến cố lớn. Đây là khái niệm nền tảng cần nắm vững trong Business Continuity – Duy trì hoạt động liên tục."
          },
          {
            "q": "Khái niệm \"Business Impact Analysis (BIA)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Phân tích đánh giá hậu quả gián đoạn theo thời gian để xếp thứ tự ưu tiên phục hồi các phân hệ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Business Impact Analysis (BIA)\" chính là: Phân tích đánh giá hậu quả gián đoạn theo thời gian để xếp thứ tự ưu tiên phục hồi các phân hệ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Business Continuity – Duy trì hoạt động liên tục\", thành phần hoặc khái niệm \"System Dependency Order\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Thứ tự khôi phục bắt buộc theo phụ thuộc kỹ thuật (Định danh/Mạng → CSDL → Dịch vụ Ứng dụng)",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"System Dependency Order\" mang ý nghĩa chuyên môn: Thứ tự khôi phục bắt buộc theo phụ thuộc kỹ thuật (Định danh/Mạng → CSDL → Dịch vụ Ứng dụng)."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Out-of-Band Communication\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Kênh liên lạc và tài liệu khẩn cấp độc lập không phụ thuộc vào hạ tầng mạng đang gặp sự cố"
            ],
            "ans": 3,
            "exp": "\"Out-of-Band Communication\" được hiểu chính xác là: Kênh liên lạc và tài liệu khẩn cấp độc lập không phụ thuộc vào hạ tầng mạng đang gặp sự cố."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Business Continuity – Duy trì hoạt động liên tục\"?",
            "opts": [
              "Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Business Continuity – Duy trì hoạt động liên tục\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Khi xảy ra sự cố mất hệ thống chính, toàn bộ tài liệu hướng dẫn khôi phục và danh bạ liên hệ đội ứng cứu lại chỉ lưu duy nhất... trên chính máy chủ đang bị sập!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Khi xảy ra sự cố mất hệ thống chính, toàn bộ tài liệu hướng dẫn khôi phục và danh bạ liên hệ đội ứng cứu lại chỉ lưu duy nhất... trên chính máy chủ đang bị sập!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Business Continuity – Duy trì hoạt động liên tục\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Phân tích BIA & Xếp Ưu tiên → Kích hoạt Kênh Khẩn cấp Độc lập → Vận hành Phương án Tạm thời → Khôi phục Theo Thứ tự Phụ thuộc",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Phân tích BIA & Xếp Ưu tiên → Kích hoạt Kênh Khẩn cấp Độc lập → Vận hành Phương án Tạm thời → Khôi phục Theo Thứ tự Phụ thuộc."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Business Continuity – Duy trì hoạt động liên tục\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trong khi Disaster Recovery (DR) tập trung khôi phục hạ tầng CNTT kỹ thuật, thì **Business Continuity Management (BCM — Quản lý duy trì hoạt động liên tục)** bao quát toàn bộ quy trình nghiệp vụ, nhân sự thay thế, truyền thông nội bộ/bên ngoài và phương án vận hành dự phòng để tổ chức (trường học, bệnh viện, doanh nghiệp) vẫn duy trì các chức năng thiết yếu trong lúc hệ thống đang khắc phục."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trong khi Disaster Recovery (DR) tập trung khôi phục hạ tầng CNTT kỹ thuật, thì **Business Continuity Management (BCM — Quản lý duy trì hoạt động liên tục)** bao quát toàn bộ quy trình nghiệp vụ, nhân sự thay thế, truyền thông nội bộ/bên ngoài và phương án vận hành dự phòng để tổ chức (trường học, bệnh viện, doanh nghiệp) vẫn duy trì các chức năng thiết yếu trong lúc hệ thống đang khắc phục."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Business Continuity – Duy trì hoạt động liên tục\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Business Continuity – Duy trì hoạt động liên tục\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Business Continuity – Duy trì hoạt động liên tục là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Business Continuity Plan (BCP), Business Impact Analysis (BIA)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "ISO 22301:2019 — Business Continuity Management Systems",
          "NIST SP 800-34 Rev. 1 — Business Impact Analysis"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 21. SAO LƯU VÀ PHỤC HỒI HỆ THỐNG",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 21] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Chiến lược sao lưu 3-2-1\"?",
          "opts": [
            "Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 81. Chiến lược sao lưu 3-2-1: Bước 2 (Thực thi Hardening): Thiết lập lịch tự động Full Backup hàng tuần kết hợp Incremental/WAL hàng giờ theo chuẩn 3-2-1 và kiểm tra tự động kết quả sao lưu mỗi ngày."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 21] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật bản sao lưu và lưu trữ bất biến\"?",
          "opts": [
            "Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 82. Bảo mật bản sao lưu và lưu trữ bất biến: Bước 2 (Thực thi Hardening): Kích hoạt Object Lock / Immutable WORM cho kho sao lưu, mã hóa AES-256 mọi bản sao lưu (cất khóa giải mã tách biệt) và tách tài khoản quản trị Backup độc lập + MFA."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 21] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Disaster Recovery, RPO và RTO\"?",
          "opts": [
            "Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 83. Disaster Recovery, RPO và RTO: Bước 2 (Thực thi Hardening): Xác định rõ RPO và RTO cho từng phân hệ (ví dụ CSDL điểm số: RPO ≤ 15 phút, RTO ≤ 1 giờ) và diễn tập khôi phục thực tế hàng quý trên môi trường sạch."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 21] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Business Continuity – Duy trì hoạt động liên tục\"?",
          "opts": [
            "Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 84. Business Continuity – Duy trì hoạt động liên tục: Bước 2 (Thực thi Hardening): Thực hiện phân tích BIA, lập sơ đồ thứ tự phụ thuộc khôi phục hệ thống và duy trì sổ tay quy trình vận hành dự phòng ngoại tuyến."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 21] Khi kết hợp \"3-2-1-1-0 Backup Rule\" và \"Business Continuity Plan (BCP)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (chuẩn sao lưu hiện đại: 3 bản dữ liệu, 2 phương tiện, 1 bản khác địa điểm, 1 bản bất biến, 0 lỗi phục hồi) vừa kiểm soát chặt (kế hoạch tổng thể duy trì các hoạt động cốt lõi của tổ chức không bị tê liệt trước biến cố lớn)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 21. SAO LƯU VÀ PHỤC HỒI HỆ THỐNG giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 22,
    "title": "CHƯƠNG 22. TIÊU CHUẨN VÀ CHÍNH SÁCH BẢO MẬT",
    "desc": "Hệ thống quản lý ATTT ISO/IEC 27001 & 27002:2022, khung NIST CSF 2.0, bộ kiểm soát CIS Controls/Benchmarks và xây dựng chính sách bảo mật.",
    "lessons": [
      {
        "id": 85,
        "title": "Bài 85. Tổng quan ISO/IEC 27001 và ISO/IEC 27002",
        "simId": "iss-sim-30",
        "labModule": "audit",
        "domain": "policy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "ISO/IEC 27001:2022 là tiêu chuẩn quốc tế uy tín nhất quy định các yêu cầu để thiết lập, triển khai, duy trì và cải tiến liên tục một **Hệ thống Quản lý An toàn Thông tin (ISMS)** dựa trên đánh giá rủi ro của tổ chức; trong khi ISO/IEC 27002:2022 cung cấp hướng dẫn triển khai chi tiết cho **93 biện pháp kiểm soát** thuộc Phụ lục A (chia thành 4 nhóm: Tổ chức - 37, Con người - 8, Vật lý - 14 và Công nghệ - 34).",
          "Tài liệu cốt lõi kết nối đánh giá rủi ro với bộ kiểm soát trong ISO 27001 là **Tuyên bố áp dụng (Statement of Applicability - SoA)**: giải trình rõ kiểm soát nào trong 93 kiểm soát được áp dụng, trạng thái triển khai thực tế và lý do xác đáng nếu loại trừ.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "ISMS (Information Security Management System)",
            "vi": "Hệ thống quản lý an toàn thông tin đồng bộ chính sách, quy trình, con người và kiểm soát kỹ thuật"
          },
          {
            "en": "ISO/IEC 27001:2022 & 27002:2022",
            "vi": "Bộ tiêu chuẩn quốc tế về yêu cầu hệ thống ISMS và hướng dẫn thực thi 93 kiểm soát bảo mật"
          },
          {
            "en": "Statement of Applicability (SoA)",
            "vi": "Bản tuyên bố áp dụng liệt kê các kiểm soát được chọn để xử lý rủi ro cùng lý do giải trình"
          },
          {
            "en": "Continuous Improvement",
            "vi": "Quá trình đo lường, kiểm toán nội bộ và khắc phục sự không phù hợp để nâng cao mức an toàn liên tục"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Tổng quan ISO/IEC 27001 và ISO/IEC 27002",
          "nodes": [
            "Bối cảnh & Đánh giá Rủi ro",
            "Lập Tuyên bố Áp dụng (SoA)",
            "Vận hành 4 Nhóm Kiểm soát (93 mục)",
            "Đánh giá Nội bộ & Cải tiến"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Tổng quan ISO/IEC 27001 và ISO/IEC 27002",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Tổng quan ISO/IEC 27001 và ISO/IEC 27002: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Bối cảnh & Đánh giá Rủi ro"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Lập Tuyên bố Áp dụng (SoA) • Vận hành 4 Nhóm Kiểm soát (93 mục)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Đánh giá Nội bộ & Cải tiến"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\": Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Sao chép một bộ văn bản ISO mẫu trên mạng về cất tủ nhưng không hề thực hiện đánh giá rủi ro thực tế hay áp dụng bất kỳ kiểm soát kỹ thuật nào. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\", đối chiếu 4 thuật ngữ cốt lõi (ISMS (Information Security Management System), ISO/IEC 27001:2022 & 27002:2022, Statement of Applicability (SoA), Continuous Improvement) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\": giả lập tình huống cấu hình lệch chuẩn (Sao chép một bộ văn bản ISO mẫu trên mạng về cất tủ nhưng không hề thực hiện đánh giá rủi ro th...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\" (Sao chép một bộ văn bản ISO mẫu trên mạng về cất tủ nhưng không hề thực hiện đánh giá rủi ro thực tế hay áp dụng bất kỳ kiểm soát kỹ thuật nào.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Tổng quan ISO/IEC 27001 và ISO/IEC 27002.",
          "Đã áp dụng cấu hình chuẩn: Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\", thuật ngữ chuyên ngành \"ISMS (Information Security Management System)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Hệ thống quản lý an toàn thông tin đồng bộ chính sách, quy trình, con người và kiểm soát kỹ thuật",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"ISMS (Information Security Management System)\" được định nghĩa là: Hệ thống quản lý an toàn thông tin đồng bộ chính sách, quy trình, con người và kiểm soát kỹ thuật. Đây là khái niệm nền tảng cần nắm vững trong Tổng quan ISO/IEC 27001 và ISO/IEC 27002."
          },
          {
            "q": "Khái niệm \"ISO/IEC 27001:2022 & 27002:2022\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Bộ tiêu chuẩn quốc tế về yêu cầu hệ thống ISMS và hướng dẫn thực thi 93 kiểm soát bảo mật",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"ISO/IEC 27001:2022 & 27002:2022\" chính là: Bộ tiêu chuẩn quốc tế về yêu cầu hệ thống ISMS và hướng dẫn thực thi 93 kiểm soát bảo mật."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\", thành phần hoặc khái niệm \"Statement of Applicability (SoA)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bản tuyên bố áp dụng liệt kê các kiểm soát được chọn để xử lý rủi ro cùng lý do giải trình",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Statement of Applicability (SoA)\" mang ý nghĩa chuyên môn: Bản tuyên bố áp dụng liệt kê các kiểm soát được chọn để xử lý rủi ro cùng lý do giải trình."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Continuous Improvement\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Quá trình đo lường, kiểm toán nội bộ và khắc phục sự không phù hợp để nâng cao mức an toàn liên tục"
            ],
            "ans": 3,
            "exp": "\"Continuous Improvement\" được hiểu chính xác là: Quá trình đo lường, kiểm toán nội bộ và khắc phục sự không phù hợp để nâng cao mức an toàn liên tục."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\"?",
            "opts": [
              "Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Sao chép một bộ văn bản ISO mẫu trên mạng về cất tủ nhưng không hề thực hiện đánh giá rủi ro thực tế hay áp dụng bất kỳ kiểm soát kỹ thuật nào.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Sao chép một bộ văn bản ISO mẫu trên mạng về cất tủ nhưng không hề thực hiện đánh giá rủi ro thực tế hay áp dụng bất kỳ kiểm soát kỹ thuật nào."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Bối cảnh & Đánh giá Rủi ro → Lập Tuyên bố Áp dụng (SoA) → Vận hành 4 Nhóm Kiểm soát (93 mục) → Đánh giá Nội bộ & Cải tiến",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Bối cảnh & Đánh giá Rủi ro → Lập Tuyên bố Áp dụng (SoA) → Vận hành 4 Nhóm Kiểm soát (93 mục) → Đánh giá Nội bộ & Cải tiến."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "ISO/IEC 27001:2022 là tiêu chuẩn quốc tế uy tín nhất quy định các yêu cầu để thiết lập, triển khai, duy trì và cải tiến liên tục một **Hệ thống Quản lý An toàn Thông tin (ISMS)** dựa trên đánh giá rủi ro của tổ chức; trong khi ISO/IEC 27002:2022 cung cấp hướng dẫn triển khai chi tiết cho **93 biện pháp kiểm soát** thuộc Phụ lục A (chia thành 4 nhóm: Tổ chức - 37, Con người - 8, Vật lý - 14 và Công nghệ - 34)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: ISO/IEC 27001:2022 là tiêu chuẩn quốc tế uy tín nhất quy định các yêu cầu để thiết lập, triển khai, duy trì và cải tiến liên tục một **Hệ thống Quản lý An toàn Thông tin (ISMS)** dựa trên đánh giá rủi ro của tổ chức; trong khi ISO/IEC 27002:2022 cung cấp hướng dẫn triển khai chi tiết cho **93 biện pháp kiểm soát** thuộc Phụ lục A (chia thành 4 nhóm: Tổ chức - 37, Con người - 8, Vật lý - 14 và Công nghệ - 34)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Tổng quan ISO/IEC 27001 và ISO/IEC 27002 là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (ISMS (Information Security Management System), ISO/IEC 27001:2022 & 27002:2022), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "ISO/IEC 27001:2022 & ISO/IEC 27002:2022 Standards Overview",
          "TCVN ISO/IEC 27001 — Tiêu chuẩn Quốc gia Việt Nam"
        ]
      },
      {
        "id": 86,
        "title": "Bài 86. NIST Cybersecurity Framework",
        "simId": "iss-sim-05",
        "labModule": "audit",
        "domain": "policy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"NIST Cybersecurity Framework\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"NIST Cybersecurity Framework\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Khung **NIST Cybersecurity Framework 2.0** (công bố chính thức tháng 02/2024) tổ chức năng lực bảo mật thành **6 chức năng cốt lõi**: **Govern (GV — Quản trị)** đặt ở tâm vòng tròn định hướng chiến lược, rủi ro và vai trò cho 5 chức năng vận hành liên hoàn: **Identify (ID — Nhận diện)** → **Protect (PR — Bảo vệ)** → **Detect (DE — Phát hiện)** → **Respond (RS — Ứng phó)** → **Recover (RC — Phục hồi)**.",
          "NIST CSF 2.0 đặc biệt hữu ích cho cả trường học, doanh nghiệp vừa và nhỏ lẫn tổ chức lớn nhờ khái niệm **CSF Profiles**: đối chiếu Hồ sơ hiện tại (Current Profile) với Hồ sơ mục tiêu (Target Profile) để lập lộ trình đầu tư bảo mật theo thứ tự ưu tiên rõ ràng.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"NIST Cybersecurity Framework\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "NIST CSF 2.0 (2024)",
            "vi": "Khung quản trị rủi ro an ninh mạng của Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ với 6 chức năng"
          },
          {
            "en": "Govern (GV) Function",
            "vi": "Chức năng trung tâm mới trong CSF 2.0 thiết lập chiến lược, chính sách, trách nhiệm và giám sát rủi ro"
          },
          {
            "en": "Current vs Target Profile",
            "vi": "Đối sánh trạng thái bảo mật hiện có với trạng thái mục tiêu mong muốn để lập kế hoạch hành động"
          },
          {
            "en": "Balanced Resilience",
            "vi": "Triết lý đầu tư cân đối giữa phòng ngừa sự cố và năng lực phát hiện sớm, ứng phó, phục hồi nhanh"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: NIST Cybersecurity Framework",
          "nodes": [
            "Trung tâm: GOVERN (Quản trị)",
            "IDENTIFY → PROTECT",
            "DETECT → RESPOND",
            "RECOVER → Cải tiến Profile"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — NIST Cybersecurity Framework",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho NIST Cybersecurity Framework: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Trung tâm: GOVERN (Quản trị)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "IDENTIFY → PROTECT • DETECT → RESPOND"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "RECOVER → Cải tiến Profile"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"NIST Cybersecurity Framework\": Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đầu tư 100% nguồn lực vào `Protect` (mua tường lửa) nhưng điểm `Detect`, `Respond` và `Recover` bằng 0 nên khi có sự cố không hề phát hiện hay khôi phục được. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"NIST Cybersecurity Framework\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"NIST Cybersecurity Framework\", đối chiếu 4 thuật ngữ cốt lõi (NIST CSF 2.0 (2024), Govern (GV) Function, Current vs Target Profile, Balanced Resilience) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"NIST Cybersecurity Framework\": giả lập tình huống cấu hình lệch chuẩn (Đầu tư 100% nguồn lực vào `Protect` (mua tường lửa) nhưng điểm `Detect`, `Respond` và `Recover`...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"NIST Cybersecurity Framework\" (Đầu tư 100% nguồn lực vào `Protect` (mua tường lửa) nhưng điểm `Detect`, `Respond` và `Recover` bằng 0 nên khi có sự cố không hề phát hiện hay khôi phục được.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến NIST Cybersecurity Framework.",
          "Đã áp dụng cấu hình chuẩn: Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"NIST Cybersecurity Framework\", thuật ngữ chuyên ngành \"NIST CSF 2.0 (2024)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Khung quản trị rủi ro an ninh mạng của Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ với 6 chức năng",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"NIST CSF 2.0 (2024)\" được định nghĩa là: Khung quản trị rủi ro an ninh mạng của Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ với 6 chức năng. Đây là khái niệm nền tảng cần nắm vững trong NIST Cybersecurity Framework."
          },
          {
            "q": "Khái niệm \"Govern (GV) Function\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chức năng trung tâm mới trong CSF 2.0 thiết lập chiến lược, chính sách, trách nhiệm và giám sát rủi ro",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Govern (GV) Function\" chính là: Chức năng trung tâm mới trong CSF 2.0 thiết lập chiến lược, chính sách, trách nhiệm và giám sát rủi ro."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"NIST Cybersecurity Framework\", thành phần hoặc khái niệm \"Current vs Target Profile\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Đối sánh trạng thái bảo mật hiện có với trạng thái mục tiêu mong muốn để lập kế hoạch hành động",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Current vs Target Profile\" mang ý nghĩa chuyên môn: Đối sánh trạng thái bảo mật hiện có với trạng thái mục tiêu mong muốn để lập kế hoạch hành động."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Balanced Resilience\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Triết lý đầu tư cân đối giữa phòng ngừa sự cố và năng lực phát hiện sớm, ứng phó, phục hồi nhanh"
            ],
            "ans": 3,
            "exp": "\"Balanced Resilience\" được hiểu chính xác là: Triết lý đầu tư cân đối giữa phòng ngừa sự cố và năng lực phát hiện sớm, ứng phó, phục hồi nhanh."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"NIST Cybersecurity Framework\"?",
            "opts": [
              "Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"NIST Cybersecurity Framework\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đầu tư 100% nguồn lực vào `Protect` (mua tường lửa) nhưng điểm `Detect`, `Respond` và `Recover` bằng 0 nên khi có sự cố không hề phát hiện hay khôi phục được.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đầu tư 100% nguồn lực vào `Protect` (mua tường lửa) nhưng điểm `Detect`, `Respond` và `Recover` bằng 0 nên khi có sự cố không hề phát hiện hay khôi phục được."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"NIST Cybersecurity Framework\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Trung tâm: GOVERN (Quản trị) → IDENTIFY → PROTECT → DETECT → RESPOND → RECOVER → Cải tiến Profile",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Trung tâm: GOVERN (Quản trị) → IDENTIFY → PROTECT → DETECT → RESPOND → RECOVER → Cải tiến Profile."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"NIST Cybersecurity Framework\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Khung **NIST Cybersecurity Framework 2.0** (công bố chính thức tháng 02/2024) tổ chức năng lực bảo mật thành **6 chức năng cốt lõi**: **Govern (GV — Quản trị)** đặt ở tâm vòng tròn định hướng chiến lược, rủi ro và vai trò cho 5 chức năng vận hành liên hoàn: **Identify (ID — Nhận diện)** → **Protect (PR — Bảo vệ)** → **Detect (DE — Phát hiện)** → **Respond (RS — Ứng phó)** → **Recover (RC — Phục hồi)**."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Khung **NIST Cybersecurity Framework 2.0** (công bố chính thức tháng 02/2024) tổ chức năng lực bảo mật thành **6 chức năng cốt lõi**: **Govern (GV — Quản trị)** đặt ở tâm vòng tròn định hướng chiến lược, rủi ro và vai trò cho 5 chức năng vận hành liên hoàn: **Identify (ID — Nhận diện)** → **Protect (PR — Bảo vệ)** → **Detect (DE — Phát hiện)** → **Respond (RS — Ứng phó)** → **Recover (RC — Phục hồi)**."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"NIST Cybersecurity Framework\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"NIST Cybersecurity Framework\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "NIST Cybersecurity Framework là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (NIST CSF 2.0 (2024), Govern (GV) Function), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST CSWP 29 — The NIST Cybersecurity Framework (CSF) 2.0 (February 2024)",
          "NIST CSF 2.0 Quick Start Guides"
        ]
      },
      {
        "id": 87,
        "title": "Bài 87. CIS Controls và CIS Benchmarks",
        "simId": "iss-sim-11",
        "labModule": "hardening",
        "domain": "policy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"CIS Controls và CIS Benchmarks\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"CIS Controls và CIS Benchmarks\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Center for Internet Security cung cấp hai bộ tài liệu thực chiến có tính ứng dụng kỹ thuật trực tiếp cao nhất: **CIS Critical Security Controls v8.1** (18 nhóm biện pháp phòng thủ ưu tiên hàng đầu, chia thành 3 nhóm triển khai **IG1, IG2, IG3** — trong đó **IG1 Basic Cyber Hygiene** là mức vệ sinh an toàn tối thiểu bắt buộc cho mọi tổ chức) và **CIS Benchmarks**.",
          "Trong khi CIS Controls trả lời câu hỏi \"Cần làm những nhóm việc gì trước?\" (kiểm kê tài sản, bảo vệ dữ liệu, cấu hình an toàn, quản lý tài khoản, vá lỗi, sao lưu...), thì **CIS Benchmarks** hướng dẫn chính xác tới từng dòng lệnh, từng khóa Registry, từng tệp cấu hình cho Windows 11, Windows Server, Ubuntu, PostgreSQL, Docker, Kubernetes và Cloud.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"CIS Controls và CIS Benchmarks\" được liên kết trực tiếp với phân hệ \"hardening\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "CIS Controls v8.1 (18 Controls)",
            "vi": "Bộ 18 nhóm biện pháp kiểm soát kỹ thuật ưu tiên giúp chặn đứng phần lớn các kiểu tấn công thực tế"
          },
          {
            "en": "Implementation Groups (IG1/IG2/IG3)",
            "vi": "Phân bậc lộ trình triển khai CIS theo quy mô và mức độ trưởng thành bảo mật của tổ chức"
          },
          {
            "en": "Basic Cyber Hygiene (IG1)",
            "vi": "Tập hợp các biện pháp bảo mật thiết yếu nền tảng mà mọi tổ chức đều phải hoàn thành đầu tiên"
          },
          {
            "en": "CIS Benchmarks (Level 1 & Level 2)",
            "vi": "Hướng dẫn cấu hình hardening chi tiết cho từng hệ điều hành, máy chủ, CSDL và đám mây"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: CIS Controls và CIS Benchmarks",
          "nodes": [
            "Đạt Chuẩn Nền tảng CIS IG1",
            "Mở rộng Lộ trình IG2 / IG3",
            "Áp CIS Benchmark Level 1/2",
            "Đo Điểm Tuân thủ Tự động"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — CIS Controls và CIS Benchmarks",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho CIS Controls và CIS Benchmarks: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Đạt Chuẩn Nền tảng CIS IG1"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Mở rộng Lộ trình IG2 / IG3 • Áp CIS Benchmark Level 1/2"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Đo Điểm Tuân thủ Tự động"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"CIS Controls và CIS Benchmarks\": Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Triển khai các công cụ phân tích phức tạp đắt tiền trong khi các yêu cầu vệ sinh cơ bản IG1 (như MFA cho Admin, tắt tài khoản mặc định, sao lưu ngoại tuyến) vẫn bỏ trống. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"CIS Controls và CIS Benchmarks\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"hardening\" trong System Security Lab, quan sát các tham số cấu hình của \"CIS Controls và CIS Benchmarks\", đối chiếu 4 thuật ngữ cốt lõi (CIS Controls v8.1 (18 Controls), Implementation Groups (IG1/IG2/IG3), Basic Cyber Hygiene (IG1), CIS Benchmarks (Level 1 & Level 2)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"CIS Controls và CIS Benchmarks\": giả lập tình huống cấu hình lệch chuẩn (Triển khai các công cụ phân tích phức tạp đắt tiền trong khi các yêu cầu vệ sinh cơ bản IG1 (nh...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"CIS Controls và CIS Benchmarks\" (Triển khai các công cụ phân tích phức tạp đắt tiền trong khi các yêu cầu vệ sinh cơ bản IG1 (như MFA cho Admin, tắt tài khoản mặc định, sao lưu ngoại tuyến) vẫn bỏ trống.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến CIS Controls và CIS Benchmarks.",
          "Đã áp dụng cấu hình chuẩn: Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"CIS Controls và CIS Benchmarks\", thuật ngữ chuyên ngành \"CIS Controls v8.1 (18 Controls)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Bộ 18 nhóm biện pháp kiểm soát kỹ thuật ưu tiên giúp chặn đứng phần lớn các kiểu tấn công thực tế",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"CIS Controls v8.1 (18 Controls)\" được định nghĩa là: Bộ 18 nhóm biện pháp kiểm soát kỹ thuật ưu tiên giúp chặn đứng phần lớn các kiểu tấn công thực tế. Đây là khái niệm nền tảng cần nắm vững trong CIS Controls và CIS Benchmarks."
          },
          {
            "q": "Khái niệm \"Implementation Groups (IG1/IG2/IG3)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Phân bậc lộ trình triển khai CIS theo quy mô và mức độ trưởng thành bảo mật của tổ chức",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Implementation Groups (IG1/IG2/IG3)\" chính là: Phân bậc lộ trình triển khai CIS theo quy mô và mức độ trưởng thành bảo mật của tổ chức."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"CIS Controls và CIS Benchmarks\", thành phần hoặc khái niệm \"Basic Cyber Hygiene (IG1)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tập hợp các biện pháp bảo mật thiết yếu nền tảng mà mọi tổ chức đều phải hoàn thành đầu tiên",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Basic Cyber Hygiene (IG1)\" mang ý nghĩa chuyên môn: Tập hợp các biện pháp bảo mật thiết yếu nền tảng mà mọi tổ chức đều phải hoàn thành đầu tiên."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"CIS Benchmarks (Level 1 & Level 2)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Hướng dẫn cấu hình hardening chi tiết cho từng hệ điều hành, máy chủ, CSDL và đám mây"
            ],
            "ans": 3,
            "exp": "\"CIS Benchmarks (Level 1 & Level 2)\" được hiểu chính xác là: Hướng dẫn cấu hình hardening chi tiết cho từng hệ điều hành, máy chủ, CSDL và đám mây."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"CIS Controls và CIS Benchmarks\"?",
            "opts": [
              "Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"CIS Controls và CIS Benchmarks\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Triển khai các công cụ phân tích phức tạp đắt tiền trong khi các yêu cầu vệ sinh cơ bản IG1 (như MFA cho Admin, tắt tài khoản mặc định, sao lưu ngoại tuyến) vẫn bỏ trống.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Triển khai các công cụ phân tích phức tạp đắt tiền trong khi các yêu cầu vệ sinh cơ bản IG1 (như MFA cho Admin, tắt tài khoản mặc định, sao lưu ngoại tuyến) vẫn bỏ trống."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"CIS Controls và CIS Benchmarks\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Đạt Chuẩn Nền tảng CIS IG1 → Mở rộng Lộ trình IG2 / IG3 → Áp CIS Benchmark Level 1/2 → Đo Điểm Tuân thủ Tự động",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Đạt Chuẩn Nền tảng CIS IG1 → Mở rộng Lộ trình IG2 / IG3 → Áp CIS Benchmark Level 1/2 → Đo Điểm Tuân thủ Tự động."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"CIS Controls và CIS Benchmarks\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Center for Internet Security cung cấp hai bộ tài liệu thực chiến có tính ứng dụng kỹ thuật trực tiếp cao nhất: **CIS Critical Security Controls v8.1** (18 nhóm biện pháp phòng thủ ưu tiên hàng đầu, chia thành 3 nhóm triển khai **IG1, IG2, IG3** — trong đó **IG1 Basic Cyber Hygiene** là mức vệ sinh an toàn tối thiểu bắt buộc cho mọi tổ chức) và **CIS Benchmarks**."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Center for Internet Security cung cấp hai bộ tài liệu thực chiến có tính ứng dụng kỹ thuật trực tiếp cao nhất: **CIS Critical Security Controls v8.1** (18 nhóm biện pháp phòng thủ ưu tiên hàng đầu, chia thành 3 nhóm triển khai **IG1, IG2, IG3** — trong đó **IG1 Basic Cyber Hygiene** là mức vệ sinh an toàn tối thiểu bắt buộc cho mọi tổ chức) và **CIS Benchmarks**."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"CIS Controls và CIS Benchmarks\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"CIS Controls và CIS Benchmarks\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "CIS Controls và CIS Benchmarks là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (CIS Controls v8.1 (18 Controls), Implementation Groups (IG1/IG2/IG3)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CIS Critical Security Controls Version 8.1 (2024)",
          "CIS Benchmarks Official Catalog"
        ]
      },
      {
        "id": 88,
        "title": "Bài 88. Xây dựng chính sách an toàn hệ thống thông tin",
        "simId": "iss-sim-02",
        "labModule": "audit",
        "domain": "policy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Xây dựng chính sách an toàn hệ thống thông tin\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Xây dựng chính sách an toàn hệ thống thông tin\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hệ thống văn bản quản trị bảo mật của một tổ chức được thiết kế theo hình tháp 4 tầng rõ ràng: **Policy (Chính sách cấp cao)** nêu mục tiêu và nguyên tắc bắt buộc do lãnh đạo ban hành → **Standard (Tiêu chuẩn nội bộ)** quy định thông số bắt buộc cụ thể (ví dụ mật khẩu ≥ 12 ký tự, AES-256) → **Procedure / SOP (Quy trình thao tác chuẩn)** hướng dẫn từng bước ai làm gì khi nào → **Guideline (Hướng dẫn khuyến nghị)**.",
          "Một bộ chính sách an toàn thông tin thiết thực cho trường học hoặc doanh nghiệp cần bao gồm: Chính sách Sử dụng hợp lệ (AUP), Chính sách Kiểm soát truy cập & Mật khẩu/MFA, Chính sách Phân loại & Bảo vệ dữ liệu, Chính sách Sao lưu, Chính sách Ứng phó sự cố và quy trình Quản lý ngoại lệ có thời hạn.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Xây dựng chính sách an toàn hệ thống thông tin\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Security Policy Hierarchy",
            "vi": "Cấu trúc phân tầng văn bản quản trị: Chính sách (Policy), Tiêu chuẩn (Standard), Quy trình (Procedure) và Hướng dẫn"
          },
          {
            "en": "Acceptable Use Policy (AUP)",
            "vi": "Quy chế sử dụng hợp lệ tài nguyên máy tính, mạng, tài khoản và dữ liệu của tổ chức"
          },
          {
            "en": "Standard Operating Procedure (SOP)",
            "vi": "Quy trình thao tác chuẩn từng bước giúp nhân sự thực hiện nhất quán công việc vận hành và ứng cứu"
          },
          {
            "en": "Time-Bound Policy Exception",
            "vi": "Ngoại lệ chính sách tạm thời có phê duyệt rủi ro, biện pháp bù đắp và ngày hết hạn bắt buộc"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Xây dựng chính sách an toàn hệ thống thông tin",
          "nodes": [
            "Policy (Nguyên tắc Lãnh đạo)",
            "Standard (Thông số Bắt buộc)",
            "Procedure / SOP (Các bước Thực thi)",
            "Đào tạo, Kiểm toán & Cập nhật Năm"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Xây dựng chính sách an toàn hệ thống thông tin",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Xây dựng chính sách an toàn hệ thống thông tin: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Policy (Nguyên tắc Lãnh đạo)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Standard (Thông số Bắt buộc) • Procedure / SOP (Các bước Thực thi)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Đào tạo, Kiểm toán & Cập nhật Năm"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Xây dựng chính sách an toàn hệ thống thông tin\": Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Viết chính sách quá dài dòng xa rời thực tế không ai đọc hoặc cho phép ngoại lệ bỏ qua bảo mật miệng không có phê duyệt và ngày hết hạn. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Xây dựng chính sách an toàn hệ thống thông tin\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Xây dựng chính sách an toàn hệ thống thông tin\", đối chiếu 4 thuật ngữ cốt lõi (Security Policy Hierarchy, Acceptable Use Policy (AUP), Standard Operating Procedure (SOP), Time-Bound Policy Exception) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Xây dựng chính sách an toàn hệ thống thông tin\": giả lập tình huống cấu hình lệch chuẩn (Viết chính sách quá dài dòng xa rời thực tế không ai đọc hoặc cho phép ngoại lệ bỏ qua bảo mật ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Xây dựng chính sách an toàn hệ thống thông tin\" (Viết chính sách quá dài dòng xa rời thực tế không ai đọc hoặc cho phép ngoại lệ bỏ qua bảo mật miệng không có phê duyệt và ngày hết hạn.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Xây dựng chính sách an toàn hệ thống thông tin.",
          "Đã áp dụng cấu hình chuẩn: Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng chính sách an toàn hệ thống thông tin\", thuật ngữ chuyên ngành \"Security Policy Hierarchy\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Cấu trúc phân tầng văn bản quản trị: Chính sách (Policy), Tiêu chuẩn (Standard), Quy trình (Procedure) và Hướng dẫn",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Security Policy Hierarchy\" được định nghĩa là: Cấu trúc phân tầng văn bản quản trị: Chính sách (Policy), Tiêu chuẩn (Standard), Quy trình (Procedure) và Hướng dẫn. Đây là khái niệm nền tảng cần nắm vững trong Xây dựng chính sách an toàn hệ thống thông tin."
          },
          {
            "q": "Khái niệm \"Acceptable Use Policy (AUP)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Quy chế sử dụng hợp lệ tài nguyên máy tính, mạng, tài khoản và dữ liệu của tổ chức",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Acceptable Use Policy (AUP)\" chính là: Quy chế sử dụng hợp lệ tài nguyên máy tính, mạng, tài khoản và dữ liệu của tổ chức."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Xây dựng chính sách an toàn hệ thống thông tin\", thành phần hoặc khái niệm \"Standard Operating Procedure (SOP)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Quy trình thao tác chuẩn từng bước giúp nhân sự thực hiện nhất quán công việc vận hành và ứng cứu",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Standard Operating Procedure (SOP)\" mang ý nghĩa chuyên môn: Quy trình thao tác chuẩn từng bước giúp nhân sự thực hiện nhất quán công việc vận hành và ứng cứu."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Time-Bound Policy Exception\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Ngoại lệ chính sách tạm thời có phê duyệt rủi ro, biện pháp bù đắp và ngày hết hạn bắt buộc"
            ],
            "ans": 3,
            "exp": "\"Time-Bound Policy Exception\" được hiểu chính xác là: Ngoại lệ chính sách tạm thời có phê duyệt rủi ro, biện pháp bù đắp và ngày hết hạn bắt buộc."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Xây dựng chính sách an toàn hệ thống thông tin\"?",
            "opts": [
              "Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Xây dựng chính sách an toàn hệ thống thông tin\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Viết chính sách quá dài dòng xa rời thực tế không ai đọc hoặc cho phép ngoại lệ bỏ qua bảo mật miệng không có phê duyệt và ngày hết hạn.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Viết chính sách quá dài dòng xa rời thực tế không ai đọc hoặc cho phép ngoại lệ bỏ qua bảo mật miệng không có phê duyệt và ngày hết hạn."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Xây dựng chính sách an toàn hệ thống thông tin\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Policy (Nguyên tắc Lãnh đạo) → Standard (Thông số Bắt buộc) → Procedure / SOP (Các bước Thực thi) → Đào tạo, Kiểm toán & Cập nhật Năm",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Policy (Nguyên tắc Lãnh đạo) → Standard (Thông số Bắt buộc) → Procedure / SOP (Các bước Thực thi) → Đào tạo, Kiểm toán & Cập nhật Năm."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Xây dựng chính sách an toàn hệ thống thông tin\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hệ thống văn bản quản trị bảo mật của một tổ chức được thiết kế theo hình tháp 4 tầng rõ ràng: **Policy (Chính sách cấp cao)** nêu mục tiêu và nguyên tắc bắt buộc do lãnh đạo ban hành → **Standard (Tiêu chuẩn nội bộ)** quy định thông số bắt buộc cụ thể (ví dụ mật khẩu ≥ 12 ký tự, AES-256) → **Procedure / SOP (Quy trình thao tác chuẩn)** hướng dẫn từng bước ai làm gì khi nào → **Guideline (Hướng dẫn khuyến nghị)**."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hệ thống văn bản quản trị bảo mật của một tổ chức được thiết kế theo hình tháp 4 tầng rõ ràng: **Policy (Chính sách cấp cao)** nêu mục tiêu và nguyên tắc bắt buộc do lãnh đạo ban hành → **Standard (Tiêu chuẩn nội bộ)** quy định thông số bắt buộc cụ thể (ví dụ mật khẩu ≥ 12 ký tự, AES-256) → **Procedure / SOP (Quy trình thao tác chuẩn)** hướng dẫn từng bước ai làm gì khi nào → **Guideline (Hướng dẫn khuyến nghị)**."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Xây dựng chính sách an toàn hệ thống thông tin\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Xây dựng chính sách an toàn hệ thống thông tin\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Xây dựng chính sách an toàn hệ thống thông tin là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Security Policy Hierarchy, Acceptable Use Policy (AUP)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-12 Rev. 1 — Security Policy Management",
          "ISO/IEC 27002:2022 — Control 5.1 Policies for Information Security"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 22. TIÊU CHUẨN VÀ CHÍNH SÁCH BẢO MẬT",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 22] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Tổng quan ISO/IEC 27001 và ISO/IEC 27002\"?",
          "opts": [
            "Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 85. Tổng quan ISO/IEC 27001 và ISO/IEC 27002: Bước 2 (Thực thi Hardening): Thiết lập chu trình quản trị ISMS đồng bộ từ Cam kết lãnh đạo, Đánh giá rủi ro, lập Tuyên bố áp dụng SoA 93 kiểm soát đến Đánh giá nội bộ và Xem xét của lãnh đạo."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 22] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"NIST Cybersecurity Framework\"?",
          "opts": [
            "Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 86. NIST Cybersecurity Framework: Bước 2 (Thực thi Hardening): Đánh giá năng lực hệ thống cân bằng trên đủ 6 chức năng `Govern – Identify – Protect – Detect – Respond – Recover` và xây dựng lộ trình thu hẹp khoảng cách Current → Target Profile."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 22] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"CIS Controls và CIS Benchmarks\"?",
          "opts": [
            "Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 87. CIS Controls và CIS Benchmarks: Bước 2 (Thực thi Hardening): Hoàn thành 100% các biện pháp thuộc nhóm nền tảng CIS Implementation Group 1 (IG1) trước tiên và áp dụng CIS Benchmarks Level 1 cho toàn bộ hệ điều hành & CSDL."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 22] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Xây dựng chính sách an toàn hệ thống thông tin\"?",
          "opts": [
            "Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 88. Xây dựng chính sách an toàn hệ thống thông tin: Bước 2 (Thực thi Hardening): Xây dựng bộ chính sách ngắn gọn, khả thi theo tháp `Policy → Standard → Procedure`, phổ biến đào tạo tới toàn bộ người dùng và rà soát cập nhật hàng năm."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 22] Khi kết hợp \"ISMS (Information Security Management System)\" và \"Security Policy Hierarchy\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (hệ thống quản lý an toàn thông tin đồng bộ chính sách, quy trình, con người và kiểm soát kỹ thuật) vừa kiểm soát chặt (cấu trúc phân tầng văn bản quản trị: chính sách (policy), tiêu chuẩn (standard), quy trình (procedure) và hướng dẫn)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 22. TIÊU CHUẨN VÀ CHÍNH SÁCH BẢO MẬT giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 23,
    "title": "CHƯƠNG 23. BẢO MẬT DỮ LIỆU CÁ NHÂN VÀ PHÁP LUẬT",
    "desc": "Nguyên tắc quyền riêng tư, bảo vệ dữ liệu học sinh & giáo viên, quy định pháp luật Việt Nam về ATTT/dữ liệu cá nhân và đạo đức nghề nghiệp.",
    "lessons": [
      {
        "id": 89,
        "title": "Bài 89. Quyền riêng tư và bảo vệ dữ liệu cá nhân",
        "simId": "iss-sim-28",
        "labModule": "supabase_sec",
        "domain": "privacy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Dữ liệu cá nhân (Personal Data / PII) là mọi thông tin gắn liền với việc xác định một con người cụ thể (họ tên kết hợp ngày sinh, số định danh cá nhân/CCCD, số điện thoại, địa chỉ, điểm số, hình ảnh, sinh trắc học, vị trí). Triết lý **Privacy by Design** yêu cầu tích hợp bảo vệ quyền riêng tư ngay vào kiến trúc cơ sở dữ liệu và giao diện ứng dụng.",
          "Các nguyên tắc cốt lõi bảo vệ dữ liệu cá nhân gồm: Giới hạn mục đích thu thập minh bạch, Tối thiểu hóa dữ liệu (Data Minimization — không thu thập trường thừa), Bảo đảm tính chính xác, Giới hạn thời gian lưu trữ, Mã hóa/Giả danh hóa (Pseudonymization / Masking khi hiển thị hoặc làm dữ liệu kiểm thử) và tôn trọng quyền của chủ thể dữ liệu.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\" được liên kết trực tiếp với phân hệ \"supabase_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Personally Identifiable Information (PII)",
            "vi": "Thông tin định danh cá nhân có thể trực tiếp hoặc kết hợp để xác định danh tính một cá nhân"
          },
          {
            "en": "Privacy by Design",
            "vi": "Phương pháp nhúng sẵn các biện pháp bảo vệ quyền riêng tư ngay từ bước thiết kế hệ thống"
          },
          {
            "en": "Data Masking & Pseudonymization",
            "vi": "Che khuất một phần dữ liệu khi hiển thị hoặc thay định danh trực tiếp bằng mã giả danh"
          },
          {
            "en": "Synthetic Test Data",
            "vi": "Dữ liệu giả lập nhân tạo hoàn toàn không gắn với người thật dùng an toàn cho phát triển và học tập"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quyền riêng tư và bảo vệ dữ liệu cá nhân",
          "nodes": [
            "Thu thập Tối thiểu Có Sự đồng ý",
            "Mã hóa & Phân quyền RLS Chặt",
            "Data Masking Trên Giao diện/Log",
            "Dùng 100% Dữ liệu Giả lập Khi Test"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quyền riêng tư và bảo vệ dữ liệu cá nhân",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quyền riêng tư và bảo vệ dữ liệu cá nhân: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Thu thập Tối thiểu Có Sự đồng ý"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Mã hóa & Phân quyền RLS Chặt • Data Masking Trên Giao diện/Log"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Dùng 100% Dữ liệu Giả lập Khi Test"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\": Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Sao chép nguyên bản cơ sở dữ liệu chứa thông tin cá nhân thật của khách hàng/học sinh đưa sang môi trường phát triển hoặc demo công khai! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"supabase_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\", đối chiếu 4 thuật ngữ cốt lõi (Personally Identifiable Information (PII), Privacy by Design, Data Masking & Pseudonymization, Synthetic Test Data) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\": giả lập tình huống cấu hình lệch chuẩn (Sao chép nguyên bản cơ sở dữ liệu chứa thông tin cá nhân thật của khách hàng/học sinh đưa sang ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\" (Sao chép nguyên bản cơ sở dữ liệu chứa thông tin cá nhân thật của khách hàng/học sinh đưa sang môi trường phát triển hoặc demo công khai!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quyền riêng tư và bảo vệ dữ liệu cá nhân.",
          "Đã áp dụng cấu hình chuẩn: Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\", thuật ngữ chuyên ngành \"Personally Identifiable Information (PII)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Thông tin định danh cá nhân có thể trực tiếp hoặc kết hợp để xác định danh tính một cá nhân",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Personally Identifiable Information (PII)\" được định nghĩa là: Thông tin định danh cá nhân có thể trực tiếp hoặc kết hợp để xác định danh tính một cá nhân. Đây là khái niệm nền tảng cần nắm vững trong Quyền riêng tư và bảo vệ dữ liệu cá nhân."
          },
          {
            "q": "Khái niệm \"Privacy by Design\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Phương pháp nhúng sẵn các biện pháp bảo vệ quyền riêng tư ngay từ bước thiết kế hệ thống",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Privacy by Design\" chính là: Phương pháp nhúng sẵn các biện pháp bảo vệ quyền riêng tư ngay từ bước thiết kế hệ thống."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\", thành phần hoặc khái niệm \"Data Masking & Pseudonymization\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Che khuất một phần dữ liệu khi hiển thị hoặc thay định danh trực tiếp bằng mã giả danh",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Data Masking & Pseudonymization\" mang ý nghĩa chuyên môn: Che khuất một phần dữ liệu khi hiển thị hoặc thay định danh trực tiếp bằng mã giả danh."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Synthetic Test Data\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Dữ liệu giả lập nhân tạo hoàn toàn không gắn với người thật dùng an toàn cho phát triển và học tập"
            ],
            "ans": 3,
            "exp": "\"Synthetic Test Data\" được hiểu chính xác là: Dữ liệu giả lập nhân tạo hoàn toàn không gắn với người thật dùng an toàn cho phát triển và học tập."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\"?",
            "opts": [
              "Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Sao chép nguyên bản cơ sở dữ liệu chứa thông tin cá nhân thật của khách hàng/học sinh đưa sang môi trường phát triển hoặc demo công khai!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Sao chép nguyên bản cơ sở dữ liệu chứa thông tin cá nhân thật của khách hàng/học sinh đưa sang môi trường phát triển hoặc demo công khai!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Thu thập Tối thiểu Có Sự đồng ý → Mã hóa & Phân quyền RLS Chặt → Data Masking Trên Giao diện/Log → Dùng 100% Dữ liệu Giả lập Khi Test",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Thu thập Tối thiểu Có Sự đồng ý → Mã hóa & Phân quyền RLS Chặt → Data Masking Trên Giao diện/Log → Dùng 100% Dữ liệu Giả lập Khi Test."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Dữ liệu cá nhân (Personal Data / PII) là mọi thông tin gắn liền với việc xác định một con người cụ thể (họ tên kết hợp ngày sinh, số định danh cá nhân/CCCD, số điện thoại, địa chỉ, điểm số, hình ảnh, sinh trắc học, vị trí). Triết lý **Privacy by Design** yêu cầu tích hợp bảo vệ quyền riêng tư ngay vào kiến trúc cơ sở dữ liệu và giao diện ứng dụng."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Dữ liệu cá nhân (Personal Data / PII) là mọi thông tin gắn liền với việc xác định một con người cụ thể (họ tên kết hợp ngày sinh, số định danh cá nhân/CCCD, số điện thoại, địa chỉ, điểm số, hình ảnh, sinh trắc học, vị trí). Triết lý **Privacy by Design** yêu cầu tích hợp bảo vệ quyền riêng tư ngay vào kiến trúc cơ sở dữ liệu và giao diện ứng dụng."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Quyền riêng tư và bảo vệ dữ liệu cá nhân là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Personally Identifiable Information (PII), Privacy by Design), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST Privacy Framework Version 1.0",
          "ISO/IEC 27701 — Privacy Information Management"
        ]
      },
      {
        "id": 90,
        "title": "Bài 90. Quản lý dữ liệu học sinh và giáo viên",
        "simId": "iss-sim-20",
        "labModule": "supabase_sec",
        "domain": "privacy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý dữ liệu học sinh và giáo viên\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý dữ liệu học sinh và giáo viên\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Trong môi trường giáo dục số, dữ liệu học sinh (đặc biệt học sinh dưới 16 tuổi — trẻ em), kết quả học tập, nhận xét hạnh kiểm và hồ sơ nhân sự giáo viên là tài sản nhạy cảm đòi hỏi phân quyền nghiêm ngặt theo vai trò nghiệp vụ: Học sinh chỉ xem được điểm và bài làm của chính mình; Giáo viên bộ môn chỉ nhập/xem điểm đúng lớp và môn được phân công; Ban giám hiệu/Quản trị truy cập theo thẩm quyền có ghi nhật ký kiểm toán.",
          "Tuyệt đối không đăng tải công khai bảng Excel/PDF chứa danh sách toàn trường kèm số CCCD, ngày sinh, số điện thoại phụ huynh và điểm thi lên website công cộng không yêu cầu xác thực!",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý dữ liệu học sinh và giáo viên\" được liên kết trực tiếp với phân hệ \"supabase_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Student Record Confidentiality",
            "vi": "Nguyên tắc bảo mật kết quả học tập và hồ sơ cá nhân học sinh chỉ cho đúng chủ thể có thẩm quyền"
          },
          {
            "en": "Child Data Protection",
            "vi": "Các biện pháp bảo vệ tăng cường và sự đồng ý của cha mẹ/người giám hộ đối với dữ liệu trẻ em"
          },
          {
            "en": "Grade Integrity Audit Log",
            "vi": "Nhật ký bất biến ghi lại người sửa, thời gian, điểm cũ, điểm mới và lý do cho mọi thay đổi điểm số"
          },
          {
            "en": "Class-Scoped Authorization",
            "vi": "Phân quyền giới hạn giáo viên chỉ thao tác trong phạm vi danh sách lớp và môn được phân công"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý dữ liệu học sinh và giáo viên",
          "nodes": [
            "Xác thực Vai trò (HS / GV / Admin)",
            "Kiểm tra Phạm vi Lớp & Chính chủ (RLS)",
            "Che Ẩn PII Thừa Trên Giao diện",
            "Ghi Audit Log Mọi Thay đổi Điểm"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý dữ liệu học sinh và giáo viên",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý dữ liệu học sinh và giáo viên: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Xác thực Vai trò (HS / GV / Admin)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Kiểm tra Phạm vi Lớp & Chính chủ (RLS) • Che Ẩn PII Thừa Trên Giao diện"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Ghi Audit Log Mọi Thay đổi Điểm"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Quản lý dữ liệu học sinh và giáo viên\": Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đăng công khai tệp bảng điểm toàn trường kèm số định danh công dân, ngày tháng năm sinh và địa chỉ gia đình học sinh lên cổng thông tin ai cũng tải và tìm thấy trên máy tìm kiếm. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý dữ liệu học sinh và giáo viên\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"supabase_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý dữ liệu học sinh và giáo viên\", đối chiếu 4 thuật ngữ cốt lõi (Student Record Confidentiality, Child Data Protection, Grade Integrity Audit Log, Class-Scoped Authorization) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý dữ liệu học sinh và giáo viên\": giả lập tình huống cấu hình lệch chuẩn (Đăng công khai tệp bảng điểm toàn trường kèm số định danh công dân, ngày tháng năm sinh và địa ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý dữ liệu học sinh và giáo viên\" (Đăng công khai tệp bảng điểm toàn trường kèm số định danh công dân, ngày tháng năm sinh và địa chỉ gia đình học sinh lên cổng thông tin ai cũng tải và tìm thấy trên máy tìm kiếm.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý dữ liệu học sinh và giáo viên.",
          "Đã áp dụng cấu hình chuẩn: Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý dữ liệu học sinh và giáo viên\", thuật ngữ chuyên ngành \"Student Record Confidentiality\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Nguyên tắc bảo mật kết quả học tập và hồ sơ cá nhân học sinh chỉ cho đúng chủ thể có thẩm quyền",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Student Record Confidentiality\" được định nghĩa là: Nguyên tắc bảo mật kết quả học tập và hồ sơ cá nhân học sinh chỉ cho đúng chủ thể có thẩm quyền. Đây là khái niệm nền tảng cần nắm vững trong Quản lý dữ liệu học sinh và giáo viên."
          },
          {
            "q": "Khái niệm \"Child Data Protection\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Các biện pháp bảo vệ tăng cường và sự đồng ý của cha mẹ/người giám hộ đối với dữ liệu trẻ em",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Child Data Protection\" chính là: Các biện pháp bảo vệ tăng cường và sự đồng ý của cha mẹ/người giám hộ đối với dữ liệu trẻ em."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý dữ liệu học sinh và giáo viên\", thành phần hoặc khái niệm \"Grade Integrity Audit Log\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Nhật ký bất biến ghi lại người sửa, thời gian, điểm cũ, điểm mới và lý do cho mọi thay đổi điểm số",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Grade Integrity Audit Log\" mang ý nghĩa chuyên môn: Nhật ký bất biến ghi lại người sửa, thời gian, điểm cũ, điểm mới và lý do cho mọi thay đổi điểm số."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Class-Scoped Authorization\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Phân quyền giới hạn giáo viên chỉ thao tác trong phạm vi danh sách lớp và môn được phân công"
            ],
            "ans": 3,
            "exp": "\"Class-Scoped Authorization\" được hiểu chính xác là: Phân quyền giới hạn giáo viên chỉ thao tác trong phạm vi danh sách lớp và môn được phân công."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý dữ liệu học sinh và giáo viên\"?",
            "opts": [
              "Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý dữ liệu học sinh và giáo viên\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đăng công khai tệp bảng điểm toàn trường kèm số định danh công dân, ngày tháng năm sinh và địa chỉ gia đình học sinh lên cổng thông tin ai cũng tải và tìm thấy trên máy tìm kiếm.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đăng công khai tệp bảng điểm toàn trường kèm số định danh công dân, ngày tháng năm sinh và địa chỉ gia đình học sinh lên cổng thông tin ai cũng tải và tìm thấy trên máy tìm kiếm."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý dữ liệu học sinh và giáo viên\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Xác thực Vai trò (HS / GV / Admin) → Kiểm tra Phạm vi Lớp & Chính chủ (RLS) → Che Ẩn PII Thừa Trên Giao diện → Ghi Audit Log Mọi Thay đổi Điểm",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Xác thực Vai trò (HS / GV / Admin) → Kiểm tra Phạm vi Lớp & Chính chủ (RLS) → Che Ẩn PII Thừa Trên Giao diện → Ghi Audit Log Mọi Thay đổi Điểm."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý dữ liệu học sinh và giáo viên\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Trong môi trường giáo dục số, dữ liệu học sinh (đặc biệt học sinh dưới 16 tuổi — trẻ em), kết quả học tập, nhận xét hạnh kiểm và hồ sơ nhân sự giáo viên là tài sản nhạy cảm đòi hỏi phân quyền nghiêm ngặt theo vai trò nghiệp vụ: Học sinh chỉ xem được điểm và bài làm của chính mình; Giáo viên bộ môn chỉ nhập/xem điểm đúng lớp và môn được phân công; Ban giám hiệu/Quản trị truy cập theo thẩm quyền có ghi nhật ký kiểm toán."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Trong môi trường giáo dục số, dữ liệu học sinh (đặc biệt học sinh dưới 16 tuổi — trẻ em), kết quả học tập, nhận xét hạnh kiểm và hồ sơ nhân sự giáo viên là tài sản nhạy cảm đòi hỏi phân quyền nghiêm ngặt theo vai trò nghiệp vụ: Học sinh chỉ xem được điểm và bài làm của chính mình; Giáo viên bộ môn chỉ nhập/xem điểm đúng lớp và môn được phân công; Ban giám hiệu/Quản trị truy cập theo thẩm quyền có ghi nhật ký kiểm toán."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý dữ liệu học sinh và giáo viên\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý dữ liệu học sinh và giáo viên\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Quản lý dữ liệu học sinh và giáo viên là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Student Record Confidentiality, Child Data Protection), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Nghị định 13/2023/NĐ-CP — Điều 20 Bảo vệ dữ liệu cá nhân của trẻ em",
          "UNESCO / UNICEF Student Data Privacy Guidelines"
        ]
      },
      {
        "id": 91,
        "title": "Bài 91. Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu",
        "simId": "iss-sim-28",
        "labModule": "audit",
        "domain": "privacy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Khung pháp lý cốt lõi tại Việt Nam về bảo mật hệ thống thông tin và dữ liệu gồm: **Luật An toàn thông tin mạng số 86/2015/QH13** (hiệu lực từ 01/07/2016) cùng **Nghị định 85/2016/NĐ-CP** và **Thông tư 12/2022/TT-BTTTT** về bảo đảm an toàn hệ thống thông tin theo **5 cấp độ** (Cấp độ 1 đến Cấp độ 5); và **Luật An ninh mạng số 24/2018/QH14** (hiệu lực từ 01/01/2019) quy định bảo vệ an ninh quốc gia, trật tự an toàn xã hội trên không gian mạng và các hành vi nghiêm cấm.",
          "Đối với dữ liệu cá nhân, **Nghị định 13/2023/NĐ-CP** về Bảo vệ dữ liệu cá nhân (ban hành ngày 17/04/2023, hiệu lực từ 01/07/2023) phân định rõ **Dữ liệu cá nhân cơ bản** và **Dữ liệu cá nhân nhạy cảm**, quy định 11 quyền của chủ thể dữ liệu, sự đồng ý tường minh, đánh giá tác động xử lý dữ liệu cá nhân và nghĩa vụ thông báo vi phạm trong thời hạn quy định; tiếp nối định hướng hoàn thiện pháp luật dữ liệu cá nhân tại Việt Nam.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Luật ATTT mạng 86/2015/QH13",
            "vi": "Đạo luật nền tảng quy định hoạt động an toàn thông tin mạng và bảo vệ hệ thống thông tin theo cấp độ"
          },
          {
            "en": "Luật An ninh mạng 24/2018/QH14",
            "vi": "Đạo luật quy định bảo vệ hệ thống quan trọng, phòng ngừa và xử lý hành vi xâm phạm an ninh mạng"
          },
          {
            "en": "Nghị định 13/2023/NĐ-CP",
            "vi": "Văn bản pháp quy chuyên ngành về bảo vệ dữ liệu cá nhân cơ bản và dữ liệu cá nhân nhạy cảm tại Việt Nam"
          },
          {
            "en": "Bảo vệ HTTT theo 5 Cấp độ (NĐ 85/2016)",
            "vi": "Cơ chế phân loại hệ thống thông tin từ cấp độ 1 đến 5 để áp dụng phương án bảo vệ tương xứng"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu",
          "nodes": [
            "Xác định Cấp độ HTTT (1–5)",
            "Phân loại DLCN Cơ bản & Nhạy cảm",
            "Thực thi Quyền Chủ thể & Đồng ý",
            "Phương án Bảo vệ & Ứng cứu Sự cố"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Xác định Cấp độ HTTT (1–5)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Phân loại DLCN Cơ bản & Nhạy cảm • Thực thi Quyền Chủ thể & Đồng ý"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Phương án Bảo vệ & Ứng cứu Sự cố"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\": Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tự ý mua bán, chia sẻ danh sách dữ liệu cá nhân người dùng cho bên thứ ba khi không có sự đồng ý hợp pháp hoặc không áp dụng biện pháp bảo vệ tương ứng cấp độ hệ thống. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\", đối chiếu 4 thuật ngữ cốt lõi (Luật ATTT mạng 86/2015/QH13, Luật An ninh mạng 24/2018/QH14, Nghị định 13/2023/NĐ-CP, Bảo vệ HTTT theo 5 Cấp độ (NĐ 85/2016)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\": giả lập tình huống cấu hình lệch chuẩn (Tự ý mua bán, chia sẻ danh sách dữ liệu cá nhân người dùng cho bên thứ ba khi không có sự đồng ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\" (Tự ý mua bán, chia sẻ danh sách dữ liệu cá nhân người dùng cho bên thứ ba khi không có sự đồng ý hợp pháp hoặc không áp dụng biện pháp bảo vệ tương ứng cấp độ hệ thống.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu.",
          "Đã áp dụng cấu hình chuẩn: Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\", thuật ngữ chuyên ngành \"Luật ATTT mạng 86/2015/QH13\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Đạo luật nền tảng quy định hoạt động an toàn thông tin mạng và bảo vệ hệ thống thông tin theo cấp độ",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Luật ATTT mạng 86/2015/QH13\" được định nghĩa là: Đạo luật nền tảng quy định hoạt động an toàn thông tin mạng và bảo vệ hệ thống thông tin theo cấp độ. Đây là khái niệm nền tảng cần nắm vững trong Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu."
          },
          {
            "q": "Khái niệm \"Luật An ninh mạng 24/2018/QH14\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Đạo luật quy định bảo vệ hệ thống quan trọng, phòng ngừa và xử lý hành vi xâm phạm an ninh mạng",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Luật An ninh mạng 24/2018/QH14\" chính là: Đạo luật quy định bảo vệ hệ thống quan trọng, phòng ngừa và xử lý hành vi xâm phạm an ninh mạng."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\", thành phần hoặc khái niệm \"Nghị định 13/2023/NĐ-CP\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Văn bản pháp quy chuyên ngành về bảo vệ dữ liệu cá nhân cơ bản và dữ liệu cá nhân nhạy cảm tại Việt Nam",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Nghị định 13/2023/NĐ-CP\" mang ý nghĩa chuyên môn: Văn bản pháp quy chuyên ngành về bảo vệ dữ liệu cá nhân cơ bản và dữ liệu cá nhân nhạy cảm tại Việt Nam."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Bảo vệ HTTT theo 5 Cấp độ (NĐ 85/2016)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Cơ chế phân loại hệ thống thông tin từ cấp độ 1 đến 5 để áp dụng phương án bảo vệ tương xứng"
            ],
            "ans": 3,
            "exp": "\"Bảo vệ HTTT theo 5 Cấp độ (NĐ 85/2016)\" được hiểu chính xác là: Cơ chế phân loại hệ thống thông tin từ cấp độ 1 đến 5 để áp dụng phương án bảo vệ tương xứng."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\"?",
            "opts": [
              "Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tự ý mua bán, chia sẻ danh sách dữ liệu cá nhân người dùng cho bên thứ ba khi không có sự đồng ý hợp pháp hoặc không áp dụng biện pháp bảo vệ tương ứng cấp độ hệ thống.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tự ý mua bán, chia sẻ danh sách dữ liệu cá nhân người dùng cho bên thứ ba khi không có sự đồng ý hợp pháp hoặc không áp dụng biện pháp bảo vệ tương ứng cấp độ hệ thống."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Xác định Cấp độ HTTT (1–5) → Phân loại DLCN Cơ bản & Nhạy cảm → Thực thi Quyền Chủ thể & Đồng ý → Phương án Bảo vệ & Ứng cứu Sự cố",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Xác định Cấp độ HTTT (1–5) → Phân loại DLCN Cơ bản & Nhạy cảm → Thực thi Quyền Chủ thể & Đồng ý → Phương án Bảo vệ & Ứng cứu Sự cố."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Khung pháp lý cốt lõi tại Việt Nam về bảo mật hệ thống thông tin và dữ liệu gồm: **Luật An toàn thông tin mạng số 86/2015/QH13** (hiệu lực từ 01/07/2016) cùng **Nghị định 85/2016/NĐ-CP** và **Thông tư 12/2022/TT-BTTTT** về bảo đảm an toàn hệ thống thông tin theo **5 cấp độ** (Cấp độ 1 đến Cấp độ 5); và **Luật An ninh mạng số 24/2018/QH14** (hiệu lực từ 01/01/2019) quy định bảo vệ an ninh quốc gia, trật tự an toàn xã hội trên không gian mạng và các hành vi nghiêm cấm."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Khung pháp lý cốt lõi tại Việt Nam về bảo mật hệ thống thông tin và dữ liệu gồm: **Luật An toàn thông tin mạng số 86/2015/QH13** (hiệu lực từ 01/07/2016) cùng **Nghị định 85/2016/NĐ-CP** và **Thông tư 12/2022/TT-BTTTT** về bảo đảm an toàn hệ thống thông tin theo **5 cấp độ** (Cấp độ 1 đến Cấp độ 5); và **Luật An ninh mạng số 24/2018/QH14** (hiệu lực từ 01/01/2019) quy định bảo vệ an ninh quốc gia, trật tự an toàn xã hội trên không gian mạng và các hành vi nghiêm cấm."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Luật ATTT mạng 86/2015/QH13, Luật An ninh mạng 24/2018/QH14), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Luật An toàn thông tin mạng số 86/2015/QH13 & Nghị định 85/2016/NĐ-CP",
          "Luật An ninh mạng số 24/2018/QH14 & Nghị định số 13/2023/NĐ-CP (hiệu lực 01/07/2023)"
        ]
      },
      {
        "id": 92,
        "title": "Bài 92. Đạo đức nghề nghiệp và trách nhiệm bảo mật",
        "simId": "iss-sim-30",
        "labModule": "audit",
        "domain": "privacy",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kiến thức bảo mật hệ thống là con dao hai lưỡi nếu thiếu nền tảng đạo đức nghề nghiệp và ý thức thượng tôn pháp luật. Chuyên viên bảo mật chân chính tuân thủ nghiêm ngặt quy tắc đạo đức (như (ISC)² Code of Ethics): chỉ kiểm tra bảo mật trên hệ thống thuộc quyền quản lý hoặc có **văn bản ủy quyền hợp pháp bằng văn bản (Written Authorization & Scope)**.",
          "Khi tình cờ phát hiện điểm yếu bảo mật trên một dịch vụ, hành xử chuẩn mực là thực hiện **Công bố lỗ hổng có trách nhiệm (Responsible / Coordinated Vulnerability Disclosure - CVD)**: thông báo riêng tư, bảo mật cho đơn vị chủ quản khắc phục, tuyệt đối không khai thác trích xuất dữ liệu, không phá hoại dịch vụ và không phát tán công khai khi lỗi chưa được vá.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Written Authorization & Rules of Engagement",
            "vi": "Văn bản cho phép chính thức xác định rõ phạm vi, thời gian và giới hạn trước mọi đợt kiểm định bảo mật"
          },
          {
            "en": "Coordinated Vulnerability Disclosure (CVD)",
            "vi": "Quy trình báo cáo lỗ hổng có trách nhiệm cho chủ quản hệ thống vá lỗi trước khi công bố"
          },
          {
            "en": "Confidentiality Duty",
            "vi": "Nghĩa vụ đạo đức không lạm dụng quyền quản trị hệ thống để tò mò xem lén dữ liệu riêng tư người dùng"
          },
          {
            "en": "Isolated Lab Practice",
            "vi": "Nguyên tắc chỉ thực hành mô phỏng cấu hình lỗi và phòng thủ trong môi trường phòng lab cô lập an toàn"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Đạo đức nghề nghiệp và trách nhiệm bảo mật",
          "nodes": [
            "Tuân thủ Pháp luật & Quy chế",
            "Chỉ Kiểm định Khi Có Ủy quyền Văn bản",
            "Không Xâm phạm Dữ liệu Riêng tư",
            "Báo cáo Lỗ hổng Có Trách nhiệm (CVD)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Đạo đức nghề nghiệp và trách nhiệm bảo mật",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Đạo đức nghề nghiệp và trách nhiệm bảo mật: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Tuân thủ Pháp luật & Quy chế"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Chỉ Kiểm định Khi Có Ủy quyền Văn bản • Không Xâm phạm Dữ liệu Riêng tư"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Báo cáo Lỗ hổng Có Trách nhiệm (CVD)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\": Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Tự ý dùng công cụ quét lỗ hổng hoặc thử xâm nhập trái phép vào cổng thông tin của trường học, doanh nghiệp khác với lý do \"thử nghiệm học tập\". Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\", đối chiếu 4 thuật ngữ cốt lõi (Written Authorization & Rules of Engagement, Coordinated Vulnerability Disclosure (CVD), Confidentiality Duty, Isolated Lab Practice) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\": giả lập tình huống cấu hình lệch chuẩn (Tự ý dùng công cụ quét lỗ hổng hoặc thử xâm nhập trái phép vào cổng thông tin của trường học, d...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\" (Tự ý dùng công cụ quét lỗ hổng hoặc thử xâm nhập trái phép vào cổng thông tin của trường học, doanh nghiệp khác với lý do \"thử nghiệm học tập\".). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Đạo đức nghề nghiệp và trách nhiệm bảo mật.",
          "Đã áp dụng cấu hình chuẩn: Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\", thuật ngữ chuyên ngành \"Written Authorization & Rules of Engagement\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Văn bản cho phép chính thức xác định rõ phạm vi, thời gian và giới hạn trước mọi đợt kiểm định bảo mật",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Written Authorization & Rules of Engagement\" được định nghĩa là: Văn bản cho phép chính thức xác định rõ phạm vi, thời gian và giới hạn trước mọi đợt kiểm định bảo mật. Đây là khái niệm nền tảng cần nắm vững trong Đạo đức nghề nghiệp và trách nhiệm bảo mật."
          },
          {
            "q": "Khái niệm \"Coordinated Vulnerability Disclosure (CVD)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Quy trình báo cáo lỗ hổng có trách nhiệm cho chủ quản hệ thống vá lỗi trước khi công bố",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Coordinated Vulnerability Disclosure (CVD)\" chính là: Quy trình báo cáo lỗ hổng có trách nhiệm cho chủ quản hệ thống vá lỗi trước khi công bố."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\", thành phần hoặc khái niệm \"Confidentiality Duty\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Nghĩa vụ đạo đức không lạm dụng quyền quản trị hệ thống để tò mò xem lén dữ liệu riêng tư người dùng",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Confidentiality Duty\" mang ý nghĩa chuyên môn: Nghĩa vụ đạo đức không lạm dụng quyền quản trị hệ thống để tò mò xem lén dữ liệu riêng tư người dùng."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Isolated Lab Practice\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Nguyên tắc chỉ thực hành mô phỏng cấu hình lỗi và phòng thủ trong môi trường phòng lab cô lập an toàn"
            ],
            "ans": 3,
            "exp": "\"Isolated Lab Practice\" được hiểu chính xác là: Nguyên tắc chỉ thực hành mô phỏng cấu hình lỗi và phòng thủ trong môi trường phòng lab cô lập an toàn."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\"?",
            "opts": [
              "Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Tự ý dùng công cụ quét lỗ hổng hoặc thử xâm nhập trái phép vào cổng thông tin của trường học, doanh nghiệp khác với lý do \"thử nghiệm học tập\".",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Tự ý dùng công cụ quét lỗ hổng hoặc thử xâm nhập trái phép vào cổng thông tin của trường học, doanh nghiệp khác với lý do \"thử nghiệm học tập\"."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Tuân thủ Pháp luật & Quy chế → Chỉ Kiểm định Khi Có Ủy quyền Văn bản → Không Xâm phạm Dữ liệu Riêng tư → Báo cáo Lỗ hổng Có Trách nhiệm (CVD)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Tuân thủ Pháp luật & Quy chế → Chỉ Kiểm định Khi Có Ủy quyền Văn bản → Không Xâm phạm Dữ liệu Riêng tư → Báo cáo Lỗ hổng Có Trách nhiệm (CVD)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kiến thức bảo mật hệ thống là con dao hai lưỡi nếu thiếu nền tảng đạo đức nghề nghiệp và ý thức thượng tôn pháp luật. Chuyên viên bảo mật chân chính tuân thủ nghiêm ngặt quy tắc đạo đức (như (ISC)² Code of Ethics): chỉ kiểm tra bảo mật trên hệ thống thuộc quyền quản lý hoặc có **văn bản ủy quyền hợp pháp bằng văn bản (Written Authorization & Scope)**."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kiến thức bảo mật hệ thống là con dao hai lưỡi nếu thiếu nền tảng đạo đức nghề nghiệp và ý thức thượng tôn pháp luật. Chuyên viên bảo mật chân chính tuân thủ nghiêm ngặt quy tắc đạo đức (như (ISC)² Code of Ethics): chỉ kiểm tra bảo mật trên hệ thống thuộc quyền quản lý hoặc có **văn bản ủy quyền hợp pháp bằng văn bản (Written Authorization & Scope)**."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Đạo đức nghề nghiệp và trách nhiệm bảo mật là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Written Authorization & Rules of Engagement, Coordinated Vulnerability Disclosure (CVD)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "(ISC)² Code of Ethics & ISO/IEC 29147 Vulnerability Disclosure",
          "Luật An ninh mạng số 24/2018/QH14 — Điều 8 Các hành vi bị nghiêm cấm"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 23. BẢO MẬT DỮ LIỆU CÁ NHÂN VÀ PHÁP LUẬT",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 23] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quyền riêng tư và bảo vệ dữ liệu cá nhân\"?",
          "opts": [
            "Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 89. Quyền riêng tư và bảo vệ dữ liệu cá nhân: Bước 2 (Thực thi Hardening): Áp dụng Data Minimization trên mọi biểu mẫu đăng ký, che mặt nạ dữ liệu nhạy cảm trên màn hình (`091***6789`) và tuyệt đối dùng dữ liệu giả lập tổng hợp (Synthetic Data) cho môi trường kiểm thử/đào tạo."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 23] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý dữ liệu học sinh và giáo viên\"?",
          "opts": [
            "Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 90. Quản lý dữ liệu học sinh và giáo viên: Bước 2 (Thực thi Hardening): Thực thi RLS + RBAC tách biệt theo lớp phụ trách và chính chủ học sinh, cấm công khai danh sách chứa PII lên trang tĩnh và ghi log mọi thao tác sửa điểm."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 23] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu\"?",
          "opts": [
            "Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 91. Quy định pháp luật Việt Nam về an toàn thông tin và bảo vệ dữ liệu: Bước 2 (Thực thi Hardening): Xác định cấp độ an toàn hệ thống thông tin theo Nghị định 85/2016/NĐ-CP, phân loại dữ liệu cơ bản/nhạy cảm và tuân thủ đầy đủ nghĩa vụ bảo vệ dữ liệu theo Nghị định 13/2023/NĐ-CP."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 23] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Đạo đức nghề nghiệp và trách nhiệm bảo mật\"?",
          "opts": [
            "Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 92. Đạo đức nghề nghiệp và trách nhiệm bảo mật: Bước 2 (Thực thi Hardening): Thực hành kỹ năng bảo mật 100% trong môi trường phòng thí nghiệm cô lập hợp pháp, tôn trọng bí mật dữ liệu người dùng và tuân thủ quy trình công bố lỗ hổng có trách nhiệm."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 23] Khi kết hợp \"Personally Identifiable Information (PII)\" và \"Written Authorization & Rules of Engagement\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (thông tin định danh cá nhân có thể trực tiếp hoặc kết hợp để xác định danh tính một cá nhân) vừa kiểm soát chặt (văn bản cho phép chính thức xác định rõ phạm vi, thời gian và giới hạn trước mọi đợt kiểm định bảo mật)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 23. BẢO MẬT DỮ LIỆU CÁ NHÂN VÀ PHÁP LUẬT giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 24,
    "title": "CHƯƠNG 24. BẢO MẬT HỆ THỐNG TRÍ TUỆ NHÂN TẠO",
    "desc": "Kiến trúc và rủi ro bảo mật hệ thống AI, bảo vệ dữ liệu khi dùng AI tạo sinh, quản lý API AI / chống Prompt Injection và chính sách sử dụng AI an toàn.",
    "lessons": [
      {
        "id": 93,
        "title": "Bài 93. Kiến trúc và rủi ro bảo mật hệ thống AI",
        "simId": "iss-sim-01",
        "labModule": "api_sec",
        "domain": "ai",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiến trúc và rủi ro bảo mật hệ thống AI\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiến trúc và rủi ro bảo mật hệ thống AI\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Một hệ thống tích hợp Trí tuệ nhân tạo / Mô hình ngôn ngữ lớn (LLM) hiện đại gồm: Giao diện người dùng, Backend điều phối (Orchestrator), Kho tri thức truy xuất tăng cường (RAG / Vector Database), Cổng gọi Model API và các Công cụ/Hàm tích hợp (Function Calling / Tools).",
          "Theo khung **NIST AI Risk Management Framework (AI RMF 1.0)** và **OWASP Top 10 for LLM Applications (2025)**, các rủi ro đặc thù mới gồm: `LLM01 Prompt Injection` (thao túng chỉ thị), `LLM02 Sensitive Information Disclosure` (lộ dữ liệu nhạy cảm qua câu trả lời/RAG), `LLM05 Improper Output Handling` (đầu ra AI chứa mã XSS/SQLi không được lọc), `LLM06 Excessive Agency` (cấp cho AI quyền tự động xóa/sửa hệ thống quá rộng) và `LLM10 Unbounded Consumption` (lạm dụng làm bùng nổ chi phí token).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiến trúc và rủi ro bảo mật hệ thống AI\" được liên kết trực tiếp với phân hệ \"api_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "OWASP Top 10 for LLM Applications",
            "vi": "Danh mục 10 rủi ro bảo mật nghiêm trọng nhất đối với các ứng dụng tích hợp mô hình ngôn ngữ lớn"
          },
          {
            "en": "RAG Access Control",
            "vi": "Đảm bảo bước truy xuất ngữ cảnh Vector DB luôn tuân thủ đúng quyền đọc tài liệu của người đang hỏi"
          },
          {
            "en": "Excessive Agency (LLM06)",
            "vi": "Rủi ro cấp cho tác nhân AI quyền gọi API xóa dữ liệu, gửi email hoặc thực thi lệnh mà không có con người duyệt"
          },
          {
            "en": "Improper Output Handling (LLM05)",
            "vi": "Tin tưởng mù quáng đầu ra của LLM đem chèn thẳng vào innerHTML hoặc câu lệnh SQL/Shell"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiến trúc và rủi ro bảo mật hệ thống AI",
          "nodes": [
            "Người dùng (Đã Xác thực)",
            "Backend Orchestrator + Lọc Quyền RAG",
            "LLM API (Server-Side Key + Quota)",
            "Kiểm duyệt Đầu ra (Output Encoding)"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiến trúc và rủi ro bảo mật hệ thống AI",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiến trúc và rủi ro bảo mật hệ thống AI: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Người dùng (Đã Xác thực)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Backend Orchestrator + Lọc Quyền RAG • LLM API (Server-Side Key + Quota)"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Kiểm duyệt Đầu ra (Output Encoding)"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Kiến trúc và rủi ro bảo mật hệ thống AI\": Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đổ toàn bộ tài liệu mật nội bộ chung vào một kho Vector RAG không phân quyền khiến người dùng thường hỏi AI lại trích xuất được văn bản mật của ban lãnh đạo. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiến trúc và rủi ro bảo mật hệ thống AI\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"api_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiến trúc và rủi ro bảo mật hệ thống AI\", đối chiếu 4 thuật ngữ cốt lõi (OWASP Top 10 for LLM Applications, RAG Access Control, Excessive Agency (LLM06), Improper Output Handling (LLM05)) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiến trúc và rủi ro bảo mật hệ thống AI\": giả lập tình huống cấu hình lệch chuẩn (Đổ toàn bộ tài liệu mật nội bộ chung vào một kho Vector RAG không phân quyền khiến người dùng t...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiến trúc và rủi ro bảo mật hệ thống AI\" (Đổ toàn bộ tài liệu mật nội bộ chung vào một kho Vector RAG không phân quyền khiến người dùng thường hỏi AI lại trích xuất được văn bản mật của ban lãnh đạo.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiến trúc và rủi ro bảo mật hệ thống AI.",
          "Đã áp dụng cấu hình chuẩn: Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiến trúc và rủi ro bảo mật hệ thống AI\", thuật ngữ chuyên ngành \"OWASP Top 10 for LLM Applications\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Danh mục 10 rủi ro bảo mật nghiêm trọng nhất đối với các ứng dụng tích hợp mô hình ngôn ngữ lớn",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"OWASP Top 10 for LLM Applications\" được định nghĩa là: Danh mục 10 rủi ro bảo mật nghiêm trọng nhất đối với các ứng dụng tích hợp mô hình ngôn ngữ lớn. Đây là khái niệm nền tảng cần nắm vững trong Kiến trúc và rủi ro bảo mật hệ thống AI."
          },
          {
            "q": "Khái niệm \"RAG Access Control\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Đảm bảo bước truy xuất ngữ cảnh Vector DB luôn tuân thủ đúng quyền đọc tài liệu của người đang hỏi",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"RAG Access Control\" chính là: Đảm bảo bước truy xuất ngữ cảnh Vector DB luôn tuân thủ đúng quyền đọc tài liệu của người đang hỏi."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiến trúc và rủi ro bảo mật hệ thống AI\", thành phần hoặc khái niệm \"Excessive Agency (LLM06)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Rủi ro cấp cho tác nhân AI quyền gọi API xóa dữ liệu, gửi email hoặc thực thi lệnh mà không có con người duyệt",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Excessive Agency (LLM06)\" mang ý nghĩa chuyên môn: Rủi ro cấp cho tác nhân AI quyền gọi API xóa dữ liệu, gửi email hoặc thực thi lệnh mà không có con người duyệt."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Improper Output Handling (LLM05)\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Tin tưởng mù quáng đầu ra của LLM đem chèn thẳng vào innerHTML hoặc câu lệnh SQL/Shell"
            ],
            "ans": 3,
            "exp": "\"Improper Output Handling (LLM05)\" được hiểu chính xác là: Tin tưởng mù quáng đầu ra của LLM đem chèn thẳng vào innerHTML hoặc câu lệnh SQL/Shell."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiến trúc và rủi ro bảo mật hệ thống AI\"?",
            "opts": [
              "Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiến trúc và rủi ro bảo mật hệ thống AI\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đổ toàn bộ tài liệu mật nội bộ chung vào một kho Vector RAG không phân quyền khiến người dùng thường hỏi AI lại trích xuất được văn bản mật của ban lãnh đạo.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đổ toàn bộ tài liệu mật nội bộ chung vào một kho Vector RAG không phân quyền khiến người dùng thường hỏi AI lại trích xuất được văn bản mật của ban lãnh đạo."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiến trúc và rủi ro bảo mật hệ thống AI\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Người dùng (Đã Xác thực) → Backend Orchestrator + Lọc Quyền RAG → LLM API (Server-Side Key + Quota) → Kiểm duyệt Đầu ra (Output Encoding)",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Người dùng (Đã Xác thực) → Backend Orchestrator + Lọc Quyền RAG → LLM API (Server-Side Key + Quota) → Kiểm duyệt Đầu ra (Output Encoding)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiến trúc và rủi ro bảo mật hệ thống AI\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Một hệ thống tích hợp Trí tuệ nhân tạo / Mô hình ngôn ngữ lớn (LLM) hiện đại gồm: Giao diện người dùng, Backend điều phối (Orchestrator), Kho tri thức truy xuất tăng cường (RAG / Vector Database), Cổng gọi Model API và các Công cụ/Hàm tích hợp (Function Calling / Tools)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Một hệ thống tích hợp Trí tuệ nhân tạo / Mô hình ngôn ngữ lớn (LLM) hiện đại gồm: Giao diện người dùng, Backend điều phối (Orchestrator), Kho tri thức truy xuất tăng cường (RAG / Vector Database), Cổng gọi Model API và các Công cụ/Hàm tích hợp (Function Calling / Tools)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiến trúc và rủi ro bảo mật hệ thống AI\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiến trúc và rủi ro bảo mật hệ thống AI\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Kiến trúc và rủi ro bảo mật hệ thống AI là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (OWASP Top 10 for LLM Applications, RAG Access Control), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST AI 100-1 — Artificial Intelligence Risk Management Framework (AI RMF 1.0)",
          "OWASP Top 10 for Large Language Model Applications v2025"
        ]
      },
      {
        "id": 94,
        "title": "Bài 94. Bảo vệ dữ liệu khi sử dụng AI tạo sinh",
        "simId": "iss-sim-28",
        "labModule": "file_sec",
        "domain": "ai",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Khi nhân sự hoặc giáo viên dán trực tiếp bảng điểm kèm CCCD học sinh, mã nguồn chứa khóa bí mật hay hồ sơ nội bộ vào các công cụ AI tạo sinh tiêu dùng công cộng, dữ liệu đó có nguy cơ rời khỏi ranh giới kiểm soát của tổ chức hoặc được dùng để huấn luyện mô hình chung nếu không dùng gói doanh nghiệp cam kết Zero Data Retention.",
          "Nguyên tắc bảo vệ dữ liệu khi dùng GenAI gồm: (1) **Ẩn danh hóa & Khử định danh (De-identification / Redaction)** mọi PII và bí mật trước khi gửi vào Prompt; (2) Chỉ sử dụng dịch vụ AI đã được phê duyệt có điều khoản không lưu giữ dữ liệu huấn luyện; và (3) Luôn kiểm chứng chéo kết quả của AI (chống Hallucination — ảo giác thông tin sai lệch).",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\" được liên kết trực tiếp với phân hệ \"file_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Prompt PII Redaction",
            "vi": "Quy trình lọc bỏ thông tin định danh cá nhân và bí mật hệ thống trước khi truyền tới mô hình AI"
          },
          {
            "en": "Zero Data Retention / No-Training Policy",
            "vi": "Cam kết kỹ thuật và pháp lý của cổng API AI không lưu giữ và không dùng dữ liệu khách hàng để huấn luyện"
          },
          {
            "en": "AI Hallucination Risk",
            "vi": "Hiện tượng mô hình sinh ra câu trả lời nghe thuyết phục nhưng sai sự thật, sai luật hoặc gợi ý gói thư viện không tồn tại"
          },
          {
            "en": "Shadow AI",
            "vi": "Việc nhân viên tự ý dùng các công cụ AI bên ngoài chưa qua thẩm định để xử lý dữ liệu công việc nhạy cảm"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo vệ dữ liệu khi sử dụng AI tạo sinh",
          "nodes": [
            "Dữ liệu Đầu vào Thô",
            "Lọc Khử PII & Khóa Bí mật",
            "Gọi API AI Có Chính sách Zero-Retention",
            "Con người Kiểm chứng Kết quả"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo vệ dữ liệu khi sử dụng AI tạo sinh",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo vệ dữ liệu khi sử dụng AI tạo sinh: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Dữ liệu Đầu vào Thô"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Lọc Khử PII & Khóa Bí mật • Gọi API AI Có Chính sách Zero-Retention"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Con người Kiểm chứng Kết quả"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\": Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Dán nguyên tệp `.env` chứa mật khẩu cơ sở dữ liệu sản xuất cùng danh sách thông tin cá nhân học sinh lên công cụ chat AI công cộng để nhờ sửa lỗi. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"file_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\", đối chiếu 4 thuật ngữ cốt lõi (Prompt PII Redaction, Zero Data Retention / No-Training Policy, AI Hallucination Risk, Shadow AI) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\": giả lập tình huống cấu hình lệch chuẩn (Dán nguyên tệp `.env` chứa mật khẩu cơ sở dữ liệu sản xuất cùng danh sách thông tin cá nhân học...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\" (Dán nguyên tệp `.env` chứa mật khẩu cơ sở dữ liệu sản xuất cùng danh sách thông tin cá nhân học sinh lên công cụ chat AI công cộng để nhờ sửa lỗi.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo vệ dữ liệu khi sử dụng AI tạo sinh.",
          "Đã áp dụng cấu hình chuẩn: Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\", thuật ngữ chuyên ngành \"Prompt PII Redaction\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Quy trình lọc bỏ thông tin định danh cá nhân và bí mật hệ thống trước khi truyền tới mô hình AI",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Prompt PII Redaction\" được định nghĩa là: Quy trình lọc bỏ thông tin định danh cá nhân và bí mật hệ thống trước khi truyền tới mô hình AI. Đây là khái niệm nền tảng cần nắm vững trong Bảo vệ dữ liệu khi sử dụng AI tạo sinh."
          },
          {
            "q": "Khái niệm \"Zero Data Retention / No-Training Policy\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Cam kết kỹ thuật và pháp lý của cổng API AI không lưu giữ và không dùng dữ liệu khách hàng để huấn luyện",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Zero Data Retention / No-Training Policy\" chính là: Cam kết kỹ thuật và pháp lý của cổng API AI không lưu giữ và không dùng dữ liệu khách hàng để huấn luyện."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\", thành phần hoặc khái niệm \"AI Hallucination Risk\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Hiện tượng mô hình sinh ra câu trả lời nghe thuyết phục nhưng sai sự thật, sai luật hoặc gợi ý gói thư viện không tồn tại",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"AI Hallucination Risk\" mang ý nghĩa chuyên môn: Hiện tượng mô hình sinh ra câu trả lời nghe thuyết phục nhưng sai sự thật, sai luật hoặc gợi ý gói thư viện không tồn tại."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Shadow AI\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Việc nhân viên tự ý dùng các công cụ AI bên ngoài chưa qua thẩm định để xử lý dữ liệu công việc nhạy cảm"
            ],
            "ans": 3,
            "exp": "\"Shadow AI\" được hiểu chính xác là: Việc nhân viên tự ý dùng các công cụ AI bên ngoài chưa qua thẩm định để xử lý dữ liệu công việc nhạy cảm."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\"?",
            "opts": [
              "Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Dán nguyên tệp `.env` chứa mật khẩu cơ sở dữ liệu sản xuất cùng danh sách thông tin cá nhân học sinh lên công cụ chat AI công cộng để nhờ sửa lỗi.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Dán nguyên tệp `.env` chứa mật khẩu cơ sở dữ liệu sản xuất cùng danh sách thông tin cá nhân học sinh lên công cụ chat AI công cộng để nhờ sửa lỗi."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Dữ liệu Đầu vào Thô → Lọc Khử PII & Khóa Bí mật → Gọi API AI Có Chính sách Zero-Retention → Con người Kiểm chứng Kết quả",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Dữ liệu Đầu vào Thô → Lọc Khử PII & Khóa Bí mật → Gọi API AI Có Chính sách Zero-Retention → Con người Kiểm chứng Kết quả."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Khi nhân sự hoặc giáo viên dán trực tiếp bảng điểm kèm CCCD học sinh, mã nguồn chứa khóa bí mật hay hồ sơ nội bộ vào các công cụ AI tạo sinh tiêu dùng công cộng, dữ liệu đó có nguy cơ rời khỏi ranh giới kiểm soát của tổ chức hoặc được dùng để huấn luyện mô hình chung nếu không dùng gói doanh nghiệp cam kết Zero Data Retention."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Khi nhân sự hoặc giáo viên dán trực tiếp bảng điểm kèm CCCD học sinh, mã nguồn chứa khóa bí mật hay hồ sơ nội bộ vào các công cụ AI tạo sinh tiêu dùng công cộng, dữ liệu đó có nguy cơ rời khỏi ranh giới kiểm soát của tổ chức hoặc được dùng để huấn luyện mô hình chung nếu không dùng gói doanh nghiệp cam kết Zero Data Retention."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo vệ dữ liệu khi sử dụng AI tạo sinh là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Prompt PII Redaction, Zero Data Retention / No-Training Policy), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST AI 600-1 — Generative AI Profile (July 2024)",
          "OWASP Generative AI Data Security Best Practices"
        ]
      },
      {
        "id": 95,
        "title": "Bài 95. Quản lý API AI, Prompt Injection và rò rỉ dữ liệu",
        "simId": "iss-sim-22",
        "labModule": "secret_mgmt",
        "domain": "ai",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hai sai lầm kỹ thuật nghiêm trọng nhất khi tích hợp tính năng AI (như AI tạo câu hỏi trắc nghiệm, tạo đề kiểm tra) vào website là: (1) **Nhúng trực tiếp Gemini API Key hoặc OpenAI API Key trong mã HTML/JavaScript phía trình duyệt** — kẻ xấu chỉ cần mở F12 lấy khóa và dùng cạn hạn mức/gây phát sinh hóa đơn lớn trong vài phút; và (2) Không tách biệt chỉ thị hệ thống với dữ liệu không tin cậy gây lỗ hổng **Direct / Indirect Prompt Injection**.",
          "Kiến trúc chuẩn bắt buộc: Trình duyệt gửi yêu cầu kèm JWT đăng nhập lên **Supabase Edge Function / Backend Server** → Backend kiểm tra người dùng có đúng vai trò được phép (ví dụ Giáo viên), kiểm tra hạn ngạch Rate Limit/Quota trong ngày, kiểm tra độ dài đầu vào → Backend đọc `AI_API_KEY` từ biến bí mật máy chủ gọi tới API AI với định dạng đầu ra có cấu trúc (Structured JSON Schema) → Lọc an toàn kết quả trước khi trả về trình duyệt!",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\" được liên kết trực tiếp với phân hệ \"secret_mgmt\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Server-Side AI Proxy (Edge Function)",
            "vi": "Kiến trúc bắt buộc ẩn khóa API AI phía máy chủ, kết hợp xác thực JWT và kiểm soát hạn mức người gọi"
          },
          {
            "en": "Direct & Indirect Prompt Injection",
            "vi": "Chèn chỉ thị độc hại trực tiếp qua ô nhập hoặc gián tiếp qua tài liệu/trang web mà AI đọc vào"
          },
          {
            "en": "Per-User AI Quota & Spend Cap",
            "vi": "Giới hạn số lượt tạo đề mỗi ngày cho từng tài khoản và đặt trần chi phí cứng trên cổng quản trị API"
          },
          {
            "en": "Structured Output Validation",
            "vi": "Ép mô hình trả về đúng lược đồ JSON định sẵn và kiểm duyệt trước khi hiển thị lên giao diện"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Quản lý API AI, Prompt Injection và rò rỉ dữ liệu",
          "nodes": [
            "Giáo viên Gửi Yêu cầu + JWT",
            "Edge Function Kiểm tra Role + Quota",
            "Đọc AI Key Từ Server Secret + JSON Schema",
            "Sanitize Kết quả Trả Về Frontend"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Quản lý API AI, Prompt Injection và rò rỉ dữ liệu",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Quản lý API AI, Prompt Injection và rò rỉ dữ liệu: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Giáo viên Gửi Yêu cầu + JWT"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Edge Function Kiểm tra Role + Quota • Đọc AI Key Từ Server Secret + JSON Schema"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Sanitize Kết quả Trả Về Frontend"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\": Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Gọi thẳng cổng REST API của nhà cung cấp mô hình AI từ tệp JavaScript frontend kèm khóa bí mật nằm lộ thiên trong mã nguồn trang web! Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"secret_mgmt\" trong System Security Lab, quan sát các tham số cấu hình của \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\", đối chiếu 4 thuật ngữ cốt lõi (Server-Side AI Proxy (Edge Function), Direct & Indirect Prompt Injection, Per-User AI Quota & Spend Cap, Structured Output Validation) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\": giả lập tình huống cấu hình lệch chuẩn (Gọi thẳng cổng REST API của nhà cung cấp mô hình AI từ tệp JavaScript frontend kèm khóa bí mật ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\" (Gọi thẳng cổng REST API của nhà cung cấp mô hình AI từ tệp JavaScript frontend kèm khóa bí mật nằm lộ thiên trong mã nguồn trang web!). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Quản lý API AI, Prompt Injection và rò rỉ dữ liệu.",
          "Đã áp dụng cấu hình chuẩn: Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\", thuật ngữ chuyên ngành \"Server-Side AI Proxy (Edge Function)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Kiến trúc bắt buộc ẩn khóa API AI phía máy chủ, kết hợp xác thực JWT và kiểm soát hạn mức người gọi",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Server-Side AI Proxy (Edge Function)\" được định nghĩa là: Kiến trúc bắt buộc ẩn khóa API AI phía máy chủ, kết hợp xác thực JWT và kiểm soát hạn mức người gọi. Đây là khái niệm nền tảng cần nắm vững trong Quản lý API AI, Prompt Injection và rò rỉ dữ liệu."
          },
          {
            "q": "Khái niệm \"Direct & Indirect Prompt Injection\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Chèn chỉ thị độc hại trực tiếp qua ô nhập hoặc gián tiếp qua tài liệu/trang web mà AI đọc vào",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Direct & Indirect Prompt Injection\" chính là: Chèn chỉ thị độc hại trực tiếp qua ô nhập hoặc gián tiếp qua tài liệu/trang web mà AI đọc vào."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\", thành phần hoặc khái niệm \"Per-User AI Quota & Spend Cap\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Giới hạn số lượt tạo đề mỗi ngày cho từng tài khoản và đặt trần chi phí cứng trên cổng quản trị API",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Per-User AI Quota & Spend Cap\" mang ý nghĩa chuyên môn: Giới hạn số lượt tạo đề mỗi ngày cho từng tài khoản và đặt trần chi phí cứng trên cổng quản trị API."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Structured Output Validation\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Ép mô hình trả về đúng lược đồ JSON định sẵn và kiểm duyệt trước khi hiển thị lên giao diện"
            ],
            "ans": 3,
            "exp": "\"Structured Output Validation\" được hiểu chính xác là: Ép mô hình trả về đúng lược đồ JSON định sẵn và kiểm duyệt trước khi hiển thị lên giao diện."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\"?",
            "opts": [
              "Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Gọi thẳng cổng REST API của nhà cung cấp mô hình AI từ tệp JavaScript frontend kèm khóa bí mật nằm lộ thiên trong mã nguồn trang web!",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Gọi thẳng cổng REST API của nhà cung cấp mô hình AI từ tệp JavaScript frontend kèm khóa bí mật nằm lộ thiên trong mã nguồn trang web!"
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Giáo viên Gửi Yêu cầu + JWT → Edge Function Kiểm tra Role + Quota → Đọc AI Key Từ Server Secret + JSON Schema → Sanitize Kết quả Trả Về Frontend",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Giáo viên Gửi Yêu cầu + JWT → Edge Function Kiểm tra Role + Quota → Đọc AI Key Từ Server Secret + JSON Schema → Sanitize Kết quả Trả Về Frontend."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hai sai lầm kỹ thuật nghiêm trọng nhất khi tích hợp tính năng AI (như AI tạo câu hỏi trắc nghiệm, tạo đề kiểm tra) vào website là: (1) **Nhúng trực tiếp Gemini API Key hoặc OpenAI API Key trong mã HTML/JavaScript phía trình duyệt** — kẻ xấu chỉ cần mở F12 lấy khóa và dùng cạn hạn mức/gây phát sinh hóa đơn lớn trong vài phút; và (2) Không tách biệt chỉ thị hệ thống với dữ liệu không tin cậy gây lỗ hổng **Direct / Indirect Prompt Injection**."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hai sai lầm kỹ thuật nghiêm trọng nhất khi tích hợp tính năng AI (như AI tạo câu hỏi trắc nghiệm, tạo đề kiểm tra) vào website là: (1) **Nhúng trực tiếp Gemini API Key hoặc OpenAI API Key trong mã HTML/JavaScript phía trình duyệt** — kẻ xấu chỉ cần mở F12 lấy khóa và dùng cạn hạn mức/gây phát sinh hóa đơn lớn trong vài phút; và (2) Không tách biệt chỉ thị hệ thống với dữ liệu không tin cậy gây lỗ hổng **Direct / Indirect Prompt Injection**."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Quản lý API AI, Prompt Injection và rò rỉ dữ liệu là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Server-Side AI Proxy (Edge Function), Direct & Indirect Prompt Injection), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "OWASP LLM01:2025 Prompt Injection & LLM10:2025 Unbounded Consumption",
          "Google Gemini API & Supabase Edge Functions Security Guides"
        ]
      },
      {
        "id": 96,
        "title": "Bài 96. Xây dựng chính sách sử dụng AI an toàn trong tổ chức",
        "simId": "iss-sim-05",
        "labModule": "audit",
        "domain": "ai",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Để khai thác sức mạnh của AI phục vụ giảng dạy và phát triển phần mềm mà không đánh đổi an toàn hệ thống, tổ chức cần ban hành **Chính sách Quản trị & Sử dụng AI có trách nhiệm (AI Acceptable Use & Governance Policy)**: phân loại rõ dữ liệu nào ĐƯỢC PHÉP đưa vào AI (nội dung bài giảng công khai, khung chương trình), dữ liệu nào CẤM TUYỆT ĐỐI đưa vào AI ngoài (PII học sinh, khóa bí mật, đề thi mật chưa công bố).",
          "Chính sách cũng quy định nguyên tắc **Con người kiểm soát (Human-in-the-Loop)**: AI chỉ đóng vai trò trợ lý gợi ý câu hỏi/mã nguồn, còn giáo viên hoặc kỹ sư chịu trách nhiệm thẩm định độ chính xác khoa học, kiểm tra lỗ hổng bảo mật của đoạn mã AI sinh ra và minh bạch việc ứng dụng AI.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\" được liên kết trực tiếp với phân hệ \"audit\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "AI Governance Policy",
            "vi": "Khung quy định vai trò, giới hạn dữ liệu, công cụ được phép và quy trình kiểm duyệt khi ứng dụng AI"
          },
          {
            "en": "Human-in-the-Loop (HITL)",
            "vi": "Nguyên tắc con người giữ quyền thẩm định và phê duyệt cuối cùng đối với mọi quyết định hoặc nội dung quan trọng từ AI"
          },
          {
            "en": "AI-Generated Code Review",
            "vi": "Bắt buộc quét SAST và bình duyệt bảo mật đối với mã nguồn do công cụ trợ lý lập trình AI gợi ý"
          },
          {
            "en": "Approved AI Tool Registry",
            "vi": "Danh mục các dịch vụ và kiến trúc tích hợp AI đã vượt qua đánh giá an toàn dữ liệu của tổ chức"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Xây dựng chính sách sử dụng AI an toàn trong tổ chức",
          "nodes": [
            "Phân loại Dữ liệu Được/Cấm Dùng AI",
            "Danh mục Công cụ AI Đã Thẩm định",
            "Human-in-the-Loop Kiểm duyệt",
            "Giám sát Chi phí & Kiểm toán Định kỳ"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Xây dựng chính sách sử dụng AI an toàn trong tổ chức",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Xây dựng chính sách sử dụng AI an toàn trong tổ chức: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Phân loại Dữ liệu Được/Cấm Dùng AI"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Danh mục Công cụ AI Đã Thẩm định • Human-in-the-Loop Kiểm duyệt"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Giám sát Chi phí & Kiểm toán Định kỳ"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\": Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Không có quy định hướng dẫn khiến một số bộ phận đưa dữ liệu mật lên công cụ AI lạ hoặc triển khai thẳng đoạn mã do AI sinh ra có chứa lỗi SQLi lên máy chủ thật. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"audit\" trong System Security Lab, quan sát các tham số cấu hình của \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\", đối chiếu 4 thuật ngữ cốt lõi (AI Governance Policy, Human-in-the-Loop (HITL), AI-Generated Code Review, Approved AI Tool Registry) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\": giả lập tình huống cấu hình lệch chuẩn (Không có quy định hướng dẫn khiến một số bộ phận đưa dữ liệu mật lên công cụ AI lạ hoặc triển k...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\" (Không có quy định hướng dẫn khiến một số bộ phận đưa dữ liệu mật lên công cụ AI lạ hoặc triển khai thẳng đoạn mã do AI sinh ra có chứa lỗi SQLi lên máy chủ thật.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Xây dựng chính sách sử dụng AI an toàn trong tổ chức.",
          "Đã áp dụng cấu hình chuẩn: Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\", thuật ngữ chuyên ngành \"AI Governance Policy\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Khung quy định vai trò, giới hạn dữ liệu, công cụ được phép và quy trình kiểm duyệt khi ứng dụng AI",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"AI Governance Policy\" được định nghĩa là: Khung quy định vai trò, giới hạn dữ liệu, công cụ được phép và quy trình kiểm duyệt khi ứng dụng AI. Đây là khái niệm nền tảng cần nắm vững trong Xây dựng chính sách sử dụng AI an toàn trong tổ chức."
          },
          {
            "q": "Khái niệm \"Human-in-the-Loop (HITL)\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Nguyên tắc con người giữ quyền thẩm định và phê duyệt cuối cùng đối với mọi quyết định hoặc nội dung quan trọng từ AI",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Human-in-the-Loop (HITL)\" chính là: Nguyên tắc con người giữ quyền thẩm định và phê duyệt cuối cùng đối với mọi quyết định hoặc nội dung quan trọng từ AI."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\", thành phần hoặc khái niệm \"AI-Generated Code Review\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bắt buộc quét SAST và bình duyệt bảo mật đối với mã nguồn do công cụ trợ lý lập trình AI gợi ý",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"AI-Generated Code Review\" mang ý nghĩa chuyên môn: Bắt buộc quét SAST và bình duyệt bảo mật đối với mã nguồn do công cụ trợ lý lập trình AI gợi ý."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Approved AI Tool Registry\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Danh mục các dịch vụ và kiến trúc tích hợp AI đã vượt qua đánh giá an toàn dữ liệu của tổ chức"
            ],
            "ans": 3,
            "exp": "\"Approved AI Tool Registry\" được hiểu chính xác là: Danh mục các dịch vụ và kiến trúc tích hợp AI đã vượt qua đánh giá an toàn dữ liệu của tổ chức."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\"?",
            "opts": [
              "Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Không có quy định hướng dẫn khiến một số bộ phận đưa dữ liệu mật lên công cụ AI lạ hoặc triển khai thẳng đoạn mã do AI sinh ra có chứa lỗi SQLi lên máy chủ thật.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Không có quy định hướng dẫn khiến một số bộ phận đưa dữ liệu mật lên công cụ AI lạ hoặc triển khai thẳng đoạn mã do AI sinh ra có chứa lỗi SQLi lên máy chủ thật."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Phân loại Dữ liệu Được/Cấm Dùng AI → Danh mục Công cụ AI Đã Thẩm định → Human-in-the-Loop Kiểm duyệt → Giám sát Chi phí & Kiểm toán Định kỳ",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Phân loại Dữ liệu Được/Cấm Dùng AI → Danh mục Công cụ AI Đã Thẩm định → Human-in-the-Loop Kiểm duyệt → Giám sát Chi phí & Kiểm toán Định kỳ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Để khai thác sức mạnh của AI phục vụ giảng dạy và phát triển phần mềm mà không đánh đổi an toàn hệ thống, tổ chức cần ban hành **Chính sách Quản trị & Sử dụng AI có trách nhiệm (AI Acceptable Use & Governance Policy)**: phân loại rõ dữ liệu nào ĐƯỢC PHÉP đưa vào AI (nội dung bài giảng công khai, khung chương trình), dữ liệu nào CẤM TUYỆT ĐỐI đưa vào AI ngoài (PII học sinh, khóa bí mật, đề thi mật chưa công bố)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Để khai thác sức mạnh của AI phục vụ giảng dạy và phát triển phần mềm mà không đánh đổi an toàn hệ thống, tổ chức cần ban hành **Chính sách Quản trị & Sử dụng AI có trách nhiệm (AI Acceptable Use & Governance Policy)**: phân loại rõ dữ liệu nào ĐƯỢC PHÉP đưa vào AI (nội dung bài giảng công khai, khung chương trình), dữ liệu nào CẤM TUYỆT ĐỐI đưa vào AI ngoài (PII học sinh, khóa bí mật, đề thi mật chưa công bố)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Xây dựng chính sách sử dụng AI an toàn trong tổ chức là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (AI Governance Policy, Human-in-the-Loop (HITL)), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "ISO/IEC 42001:2023 — Artificial Intelligence Management System",
          "NIST AI RMF 1.0 — Govern Function"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 24. BẢO MẬT HỆ THỐNG TRÍ TUỆ NHÂN TẠO",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 24] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiến trúc và rủi ro bảo mật hệ thống AI\"?",
          "opts": [
            "Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 93. Kiến trúc và rủi ro bảo mật hệ thống AI: Bước 2 (Thực thi Hardening): Áp dụng phân quyền cấp tài liệu trên kho dữ liệu RAG, giới hạn chặt quyền công cụ của AI (Least Agency) và lọc mã hóa toàn bộ đầu ra của AI trước khi hiển thị hoặc thực thi."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 24] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo vệ dữ liệu khi sử dụng AI tạo sinh\"?",
          "opts": [
            "Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 94. Bảo vệ dữ liệu khi sử dụng AI tạo sinh: Bước 2 (Thực thi Hardening): Tách bỏ hoàn toàn họ tên thật, CCCD, mật khẩu và khóa API khỏi nội dung Prompt gửi cho AI; sử dụng cổng AI có cam kết bảo mật dữ liệu và luôn rà soát kết quả."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 24] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Quản lý API AI, Prompt Injection và rò rỉ dữ liệu\"?",
          "opts": [
            "Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 95. Quản lý API AI, Prompt Injection và rò rỉ dữ liệu: Bước 2 (Thực thi Hardening): Đặt 100% khóa API AI trong Backend/Supabase Edge Function Secrets, xác thực vai trò & giới hạn Quota mỗi người dùng, ép đầu ra JSON Schema chặt và không bao giờ đặt bí mật trong System Prompt."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 24] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Xây dựng chính sách sử dụng AI an toàn trong tổ chức\"?",
          "opts": [
            "Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 96. Xây dựng chính sách sử dụng AI an toàn trong tổ chức: Bước 2 (Thực thi Hardening): Ban hành quy chế sử dụng AI gồm danh mục công cụ được duyệt, quy tắc cấm nhập PII/khóa mật, quy trình Human-in-the-Loop thẩm định nội dung/mã nguồn và giám sát định kỳ."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 24] Khi kết hợp \"OWASP Top 10 for LLM Applications\" và \"AI Governance Policy\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (danh mục 10 rủi ro bảo mật nghiêm trọng nhất đối với các ứng dụng tích hợp mô hình ngôn ngữ lớn) vừa kiểm soát chặt (khung quy định vai trò, giới hạn dữ liệu, công cụ được phép và quy trình kiểm duyệt khi ứng dụng ai)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 24. BẢO MẬT HỆ THỐNG TRÍ TUỆ NHÂN TẠO giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  },
  {
    "id": 25,
    "title": "CHƯƠNG 25. DỰ ÁN THỰC HÀNH TỔNG HỢP",
    "desc": "Thiết kế hệ thống thông tin trường học an toàn, bảo mật nền tảng học tập trực tuyến, bảo mật hệ thống doanh nghiệp và kiểm định bảo mật toàn diện 100 điểm.",
    "lessons": [
      {
        "id": 97,
        "title": "Bài 97. Thiết kế hệ thống thông tin trường học an toàn",
        "simId": "iss-sim-01",
        "labModule": "smart_school",
        "domain": "capstone",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Thiết kế hệ thống thông tin trường học an toàn\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Thiết kế hệ thống thông tin trường học an toàn\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Dự án tổng hợp **Secure Smart School** tích hợp toàn bộ kiến thức bảo vệ 14 thành phần cốt lõi của một trường học số giả lập (`smart-school.example`): Ban giám hiệu, Phòng hành chính, Phòng giáo viên, Phòng máy tính học sinh, Hệ thống quản lý học sinh, Quản lý điểm, Cổng học tập trực tuyến cùng dàn máy chủ Windows Server, Domain Controller, Database Server, File Server, Web Server, Backup Server và Firewall.",
          "Kiến trúc đạt chuẩn yêu cầu: chia tách hoàn toàn VLAN Phòng máy học sinh/Wi-Fi khỏi VLAN Giáo viên, Hành chính và VLAN Máy chủ; bảo vệ Domain Controller ở Tier 0 kèm MFA/LAPS; đặt Web Server ở DMZ; khóa chặt quyền sửa điểm theo lớp phụ trách kèm Audit Log; bảo vệ PII học sinh và duy trì Backup 3-2-1 bất biến.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Thiết kế hệ thống thông tin trường học an toàn\" được liên kết trực tiếp với phân hệ \"smart_school\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Secure Smart School Architecture",
            "vi": "Mô hình kiến trúc tham chiếu bảo vệ toàn diện mạng, máy chủ, ứng dụng và dữ liệu trường học số"
          },
          {
            "en": "Departmental VLAN Isolation",
            "vi": "Tách biệt phân đoạn mạng giữa Ban giám hiệu, Hành chính, Giáo viên, Phòng máy học sinh và Máy chủ"
          },
          {
            "en": "Grade & Student PII Safeguard",
            "vi": "Tổ hợp kiểm soát RBAC, RLS, mã hóa và nhật ký kiểm toán bảo vệ điểm số và hồ sơ học sinh"
          },
          {
            "en": "School Incident Readiness",
            "vi": "Kế hoạch ứng cứu sự cố và sao lưu bất biến đảm bảo hoạt động dạy – học – thi cử không bị tê liệt"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Thiết kế hệ thống thông tin trường học an toàn",
          "nodes": [
            "Phân đoạn VLAN (BGH/HC/GV/PM)",
            "Firewall + DMZ Web Portal",
            "AD Tier 0 + File/DB Least Privilege",
            "Backup 3-2-1 Immutable + Audit"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Thiết kế hệ thống thông tin trường học an toàn",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Thiết kế hệ thống thông tin trường học an toàn: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Phân đoạn VLAN (BGH/HC/GV/PM)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Firewall + DMZ Web Portal • AD Tier 0 + File/DB Least Privilege"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Backup 3-2-1 Immutable + Audit"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Thiết kế hệ thống thông tin trường học an toàn\": Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đặt máy tính phòng thực hành học sinh chung lớp mạng không tường lửa với File Server phòng hành chính và máy chủ quản lý điểm số. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Thiết kế hệ thống thông tin trường học an toàn\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"smart_school\" trong System Security Lab, quan sát các tham số cấu hình của \"Thiết kế hệ thống thông tin trường học an toàn\", đối chiếu 4 thuật ngữ cốt lõi (Secure Smart School Architecture, Departmental VLAN Isolation, Grade & Student PII Safeguard, School Incident Readiness) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Thiết kế hệ thống thông tin trường học an toàn\": giả lập tình huống cấu hình lệch chuẩn (Đặt máy tính phòng thực hành học sinh chung lớp mạng không tường lửa với File Server phòng hành...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Thiết kế hệ thống thông tin trường học an toàn\" (Đặt máy tính phòng thực hành học sinh chung lớp mạng không tường lửa với File Server phòng hành chính và máy chủ quản lý điểm số.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Thiết kế hệ thống thông tin trường học an toàn.",
          "Đã áp dụng cấu hình chuẩn: Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Thiết kế hệ thống thông tin trường học an toàn\", thuật ngữ chuyên ngành \"Secure Smart School Architecture\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mô hình kiến trúc tham chiếu bảo vệ toàn diện mạng, máy chủ, ứng dụng và dữ liệu trường học số",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Secure Smart School Architecture\" được định nghĩa là: Mô hình kiến trúc tham chiếu bảo vệ toàn diện mạng, máy chủ, ứng dụng và dữ liệu trường học số. Đây là khái niệm nền tảng cần nắm vững trong Thiết kế hệ thống thông tin trường học an toàn."
          },
          {
            "q": "Khái niệm \"Departmental VLAN Isolation\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Tách biệt phân đoạn mạng giữa Ban giám hiệu, Hành chính, Giáo viên, Phòng máy học sinh và Máy chủ",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Departmental VLAN Isolation\" chính là: Tách biệt phân đoạn mạng giữa Ban giám hiệu, Hành chính, Giáo viên, Phòng máy học sinh và Máy chủ."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Thiết kế hệ thống thông tin trường học an toàn\", thành phần hoặc khái niệm \"Grade & Student PII Safeguard\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Tổ hợp kiểm soát RBAC, RLS, mã hóa và nhật ký kiểm toán bảo vệ điểm số và hồ sơ học sinh",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Grade & Student PII Safeguard\" mang ý nghĩa chuyên môn: Tổ hợp kiểm soát RBAC, RLS, mã hóa và nhật ký kiểm toán bảo vệ điểm số và hồ sơ học sinh."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"School Incident Readiness\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Kế hoạch ứng cứu sự cố và sao lưu bất biến đảm bảo hoạt động dạy – học – thi cử không bị tê liệt"
            ],
            "ans": 3,
            "exp": "\"School Incident Readiness\" được hiểu chính xác là: Kế hoạch ứng cứu sự cố và sao lưu bất biến đảm bảo hoạt động dạy – học – thi cử không bị tê liệt."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Thiết kế hệ thống thông tin trường học an toàn\"?",
            "opts": [
              "Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Thiết kế hệ thống thông tin trường học an toàn\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đặt máy tính phòng thực hành học sinh chung lớp mạng không tường lửa với File Server phòng hành chính và máy chủ quản lý điểm số.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đặt máy tính phòng thực hành học sinh chung lớp mạng không tường lửa với File Server phòng hành chính và máy chủ quản lý điểm số."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Thiết kế hệ thống thông tin trường học an toàn\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Phân đoạn VLAN (BGH/HC/GV/PM) → Firewall + DMZ Web Portal → AD Tier 0 + File/DB Least Privilege → Backup 3-2-1 Immutable + Audit",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Phân đoạn VLAN (BGH/HC/GV/PM) → Firewall + DMZ Web Portal → AD Tier 0 + File/DB Least Privilege → Backup 3-2-1 Immutable + Audit."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Thiết kế hệ thống thông tin trường học an toàn\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Dự án tổng hợp **Secure Smart School** tích hợp toàn bộ kiến thức bảo vệ 14 thành phần cốt lõi của một trường học số giả lập (`smart-school.example`): Ban giám hiệu, Phòng hành chính, Phòng giáo viên, Phòng máy tính học sinh, Hệ thống quản lý học sinh, Quản lý điểm, Cổng học tập trực tuyến cùng dàn máy chủ Windows Server, Domain Controller, Database Server, File Server, Web Server, Backup Server và Firewall."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Dự án tổng hợp **Secure Smart School** tích hợp toàn bộ kiến thức bảo vệ 14 thành phần cốt lõi của một trường học số giả lập (`smart-school.example`): Ban giám hiệu, Phòng hành chính, Phòng giáo viên, Phòng máy tính học sinh, Hệ thống quản lý học sinh, Quản lý điểm, Cổng học tập trực tuyến cùng dàn máy chủ Windows Server, Domain Controller, Database Server, File Server, Web Server, Backup Server và Firewall."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Thiết kế hệ thống thông tin trường học an toàn\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Thiết kế hệ thống thông tin trường học an toàn\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Thiết kế hệ thống thông tin trường học an toàn là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Secure Smart School Architecture, Departmental VLAN Isolation), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "CISA K-12 Cybersecurity Guide: Protecting Schools",
          "Nghị định 85/2016/NĐ-CP & Nghị định 13/2023/NĐ-CP"
        ]
      },
      {
        "id": 98,
        "title": "Bài 98. Bảo mật nền tảng học tập trực tuyến",
        "simId": "iss-sim-20",
        "labModule": "edu_platform",
        "domain": "capstone",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật nền tảng học tập trực tuyến\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật nền tảng học tập trực tuyến\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Dự án tổng hợp **Secure Education Platform** mô phỏng kiến trúc một nền tảng học tập trực tuyến hiện đại gồm 10 phân hệ: Frontend Website, Hệ thống Xác thực, Cơ sở dữ liệu PostgreSQL/Supabase, REST/Data API, Hệ thống Lưu trữ (Storage), Hệ thống Tạo câu hỏi & Quản lý bài kiểm tra, Phân quyền 3 vai trò (`Admin / Giáo viên / Học sinh`), Giám sát truy cập và Sao lưu.",
          "Người học trực tiếp rà soát và cấu hình đủ 14 chốt chặn trọng yếu: khóa chặt quyền sửa điểm đối với Học sinh, giới hạn Giáo viên trong phạm vi đề kiểm tra/lớp phụ trách, bật RLS đầy đủ cả `USING` và `WITH CHECK`, chỉ dùng khóa công khai ở Frontend, chuyển toàn bộ API Key AI tạo câu hỏi về Edge Function có Rate Limit, khóa Private Storage và bật nhật ký + sao lưu.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật nền tảng học tập trực tuyến\" được liên kết trực tiếp với phân hệ \"edu_platform\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Secure Education Platform Model",
            "vi": "Mô hình giả lập toàn diện 10 thành phần của một nền tảng e-Learning phục vụ thực hành kiểm định bảo mật"
          },
          {
            "en": "Three-Role E-Learning Matrix",
            "vi": "Ma trận phân quyền chặt chẽ giữa Admin, Giáo viên và Học sinh trên bài học, đề thi và điểm số"
          },
          {
            "en": "Edge Function AI Exam Proxy",
            "vi": "Bảo vệ tính năng AI tạo câu hỏi trắc nghiệm qua hàm máy chủ có xác thực vai trò và giới hạn hạn ngạch"
          },
          {
            "en": "End-to-End Platform Hardening",
            "vi": "Đồng bộ bảo mật xuyên suốt từ trình duyệt (CSP/Cookie), API, RLS CSDL, Storage đến Sao lưu"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật nền tảng học tập trực tuyến",
          "nodes": [
            "Frontend (CSP + Chỉ Khóa Công khai)",
            "Auth + Edge Function (Giữ AI Secret)",
            "PostgreSQL RLS (Admin/GV/HS) + Storage",
            "Audit Log + Backup 3-2-1"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật nền tảng học tập trực tuyến",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật nền tảng học tập trực tuyến: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Frontend (CSP + Chỉ Khóa Công khai)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Auth + Edge Function (Giữ AI Secret) • PostgreSQL RLS (Admin/GV/HS) + Storage"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Audit Log + Backup 3-2-1"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật nền tảng học tập trực tuyến\": Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Để lộ khóa đặc quyền hoặc API Key tạo đề trên Frontend, tắt RLS bảng kết quả thi hoặc cho phép học sinh gọi trực tiếp API cập nhật điểm số. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật nền tảng học tập trực tuyến\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"edu_platform\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật nền tảng học tập trực tuyến\", đối chiếu 4 thuật ngữ cốt lõi (Secure Education Platform Model, Three-Role E-Learning Matrix, Edge Function AI Exam Proxy, End-to-End Platform Hardening) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật nền tảng học tập trực tuyến\": giả lập tình huống cấu hình lệch chuẩn (Để lộ khóa đặc quyền hoặc API Key tạo đề trên Frontend, tắt RLS bảng kết quả thi hoặc cho phép ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật nền tảng học tập trực tuyến\" (Để lộ khóa đặc quyền hoặc API Key tạo đề trên Frontend, tắt RLS bảng kết quả thi hoặc cho phép học sinh gọi trực tiếp API cập nhật điểm số.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật nền tảng học tập trực tuyến.",
          "Đã áp dụng cấu hình chuẩn: Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật nền tảng học tập trực tuyến\", thuật ngữ chuyên ngành \"Secure Education Platform Model\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Mô hình giả lập toàn diện 10 thành phần của một nền tảng e-Learning phục vụ thực hành kiểm định bảo mật",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Secure Education Platform Model\" được định nghĩa là: Mô hình giả lập toàn diện 10 thành phần của một nền tảng e-Learning phục vụ thực hành kiểm định bảo mật. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật nền tảng học tập trực tuyến."
          },
          {
            "q": "Khái niệm \"Three-Role E-Learning Matrix\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Ma trận phân quyền chặt chẽ giữa Admin, Giáo viên và Học sinh trên bài học, đề thi và điểm số",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Three-Role E-Learning Matrix\" chính là: Ma trận phân quyền chặt chẽ giữa Admin, Giáo viên và Học sinh trên bài học, đề thi và điểm số."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật nền tảng học tập trực tuyến\", thành phần hoặc khái niệm \"Edge Function AI Exam Proxy\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bảo vệ tính năng AI tạo câu hỏi trắc nghiệm qua hàm máy chủ có xác thực vai trò và giới hạn hạn ngạch",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Edge Function AI Exam Proxy\" mang ý nghĩa chuyên môn: Bảo vệ tính năng AI tạo câu hỏi trắc nghiệm qua hàm máy chủ có xác thực vai trò và giới hạn hạn ngạch."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"End-to-End Platform Hardening\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Đồng bộ bảo mật xuyên suốt từ trình duyệt (CSP/Cookie), API, RLS CSDL, Storage đến Sao lưu"
            ],
            "ans": 3,
            "exp": "\"End-to-End Platform Hardening\" được hiểu chính xác là: Đồng bộ bảo mật xuyên suốt từ trình duyệt (CSP/Cookie), API, RLS CSDL, Storage đến Sao lưu."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật nền tảng học tập trực tuyến\"?",
            "opts": [
              "Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật nền tảng học tập trực tuyến\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Để lộ khóa đặc quyền hoặc API Key tạo đề trên Frontend, tắt RLS bảng kết quả thi hoặc cho phép học sinh gọi trực tiếp API cập nhật điểm số.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Để lộ khóa đặc quyền hoặc API Key tạo đề trên Frontend, tắt RLS bảng kết quả thi hoặc cho phép học sinh gọi trực tiếp API cập nhật điểm số."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật nền tảng học tập trực tuyến\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Frontend (CSP + Chỉ Khóa Công khai) → Auth + Edge Function (Giữ AI Secret) → PostgreSQL RLS (Admin/GV/HS) + Storage → Audit Log + Backup 3-2-1",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Frontend (CSP + Chỉ Khóa Công khai) → Auth + Edge Function (Giữ AI Secret) → PostgreSQL RLS (Admin/GV/HS) + Storage → Audit Log + Backup 3-2-1."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật nền tảng học tập trực tuyến\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Dự án tổng hợp **Secure Education Platform** mô phỏng kiến trúc một nền tảng học tập trực tuyến hiện đại gồm 10 phân hệ: Frontend Website, Hệ thống Xác thực, Cơ sở dữ liệu PostgreSQL/Supabase, REST/Data API, Hệ thống Lưu trữ (Storage), Hệ thống Tạo câu hỏi & Quản lý bài kiểm tra, Phân quyền 3 vai trò (`Admin / Giáo viên / Học sinh`), Giám sát truy cập và Sao lưu."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Dự án tổng hợp **Secure Education Platform** mô phỏng kiến trúc một nền tảng học tập trực tuyến hiện đại gồm 10 phân hệ: Frontend Website, Hệ thống Xác thực, Cơ sở dữ liệu PostgreSQL/Supabase, REST/Data API, Hệ thống Lưu trữ (Storage), Hệ thống Tạo câu hỏi & Quản lý bài kiểm tra, Phân quyền 3 vai trò (`Admin / Giáo viên / Học sinh`), Giám sát truy cập và Sao lưu."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật nền tảng học tập trực tuyến\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật nền tảng học tập trực tuyến\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo mật nền tảng học tập trực tuyến là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Secure Education Platform Model, Three-Role E-Learning Matrix), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "Supabase Production Security Checklist",
          "OWASP ASVS 4.0 & API Security Top 10:2023"
        ]
      },
      {
        "id": 99,
        "title": "Bài 99. Bảo mật hệ thống thông tin doanh nghiệp",
        "simId": "iss-sim-03",
        "labModule": "cloud_sec",
        "domain": "capstone",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Bảo mật hệ thống thông tin doanh nghiệp\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Bảo mật hệ thống thông tin doanh nghiệp\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Hệ thống thông tin doanh nghiệp hiện đại thường vận hành theo kiến trúc Lai (**Hybrid Infrastructure**): kết hợp hạ tầng tại chỗ (On-Premises Windows Server, Active Directory, File/ERP nội bộ) nối kết qua VPN/Direct Connect với hạ tầng Đám mây (Cloud Web/API, Managed Database, Object Storage, CI/CD DevSecOps).",
          "Bài toán trọng tâm của Kiến trúc sư bảo mật (Security Architect) là đồng bộ định danh SSO + MFA xuyên suốt giữa On-Prem và Cloud, áp dụng Zero Trust không tin cậy ngầm định đường hầm nối mạng, chuẩn hóa quản lý bí mật & chứng chỉ PKI tập trung, đẩy toàn bộ nhật ký đa môi trường về một SIEM thống nhất và đảm bảo kế hoạch DR/BCP đạt mục tiêu RPO/RTO.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Bảo mật hệ thống thông tin doanh nghiệp\" được liên kết trực tiếp với phân hệ \"cloud_sec\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "Hybrid Enterprise Architecture",
            "vi": "Kiến trúc kết hợp hạ tầng máy chủ tại chỗ (On-Premises) với dịch vụ điện toán đám mây"
          },
          {
            "en": "Unified Identity & SIEM",
            "vi": "Quản trị danh tính xác thực và giám sát nhật ký bảo mật tập trung xuyên suốt nhiều môi trường"
          },
          {
            "en": "Zero Trust Network Access (ZTNA)",
            "vi": "Kiểm soát truy cập tới từng ứng dụng cụ thể theo danh tính và trạng thái thiết bị thay cho VPN mở rộng"
          },
          {
            "en": "Defense-in-Depth Blueprint",
            "vi": "Bản thiết kế tổng thể lồng ghép đầy đủ các kiểm soát kỹ thuật, vận hành và quản trị rủi ro doanh nghiệp"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Bảo mật hệ thống thông tin doanh nghiệp",
          "nodes": [
            "Định danh Hợp nhất (SSO + MFA)",
            "On-Prem Tiered AD ↔ ZTNA ↔ Cloud VPC",
            "DevSecOps + Secret Manager + KMS",
            "SIEM Hợp nhất + DR/BCP Đa Vùng"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Bảo mật hệ thống thông tin doanh nghiệp",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Bảo mật hệ thống thông tin doanh nghiệp: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Định danh Hợp nhất (SSO + MFA)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "On-Prem Tiered AD ↔ ZTNA ↔ Cloud VPC • DevSecOps + Secret Manager + KMS"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "SIEM Hợp nhất + DR/BCP Đa Vùng"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Bảo mật hệ thống thông tin doanh nghiệp\": Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Đồng bộ quyền quản trị hai chiều lỏng lẻo khiến một tài khoản đám mây cấu hình yếu có thể leo thang ngược về chiếm quyền Domain Controller nội bộ. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Bảo mật hệ thống thông tin doanh nghiệp\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"cloud_sec\" trong System Security Lab, quan sát các tham số cấu hình của \"Bảo mật hệ thống thông tin doanh nghiệp\", đối chiếu 4 thuật ngữ cốt lõi (Hybrid Enterprise Architecture, Unified Identity & SIEM, Zero Trust Network Access (ZTNA), Defense-in-Depth Blueprint) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Bảo mật hệ thống thông tin doanh nghiệp\": giả lập tình huống cấu hình lệch chuẩn (Đồng bộ quyền quản trị hai chiều lỏng lẻo khiến một tài khoản đám mây cấu hình yếu có thể leo t...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Bảo mật hệ thống thông tin doanh nghiệp\" (Đồng bộ quyền quản trị hai chiều lỏng lẻo khiến một tài khoản đám mây cấu hình yếu có thể leo thang ngược về chiếm quyền Domain Controller nội bộ.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Bảo mật hệ thống thông tin doanh nghiệp.",
          "Đã áp dụng cấu hình chuẩn: Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Bảo mật hệ thống thông tin doanh nghiệp\", thuật ngữ chuyên ngành \"Hybrid Enterprise Architecture\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Kiến trúc kết hợp hạ tầng máy chủ tại chỗ (On-Premises) với dịch vụ điện toán đám mây",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"Hybrid Enterprise Architecture\" được định nghĩa là: Kiến trúc kết hợp hạ tầng máy chủ tại chỗ (On-Premises) với dịch vụ điện toán đám mây. Đây là khái niệm nền tảng cần nắm vững trong Bảo mật hệ thống thông tin doanh nghiệp."
          },
          {
            "q": "Khái niệm \"Unified Identity & SIEM\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Quản trị danh tính xác thực và giám sát nhật ký bảo mật tập trung xuyên suốt nhiều môi trường",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Unified Identity & SIEM\" chính là: Quản trị danh tính xác thực và giám sát nhật ký bảo mật tập trung xuyên suốt nhiều môi trường."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Bảo mật hệ thống thông tin doanh nghiệp\", thành phần hoặc khái niệm \"Zero Trust Network Access (ZTNA)\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Kiểm soát truy cập tới từng ứng dụng cụ thể theo danh tính và trạng thái thiết bị thay cho VPN mở rộng",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Zero Trust Network Access (ZTNA)\" mang ý nghĩa chuyên môn: Kiểm soát truy cập tới từng ứng dụng cụ thể theo danh tính và trạng thái thiết bị thay cho VPN mở rộng."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Defense-in-Depth Blueprint\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Bản thiết kế tổng thể lồng ghép đầy đủ các kiểm soát kỹ thuật, vận hành và quản trị rủi ro doanh nghiệp"
            ],
            "ans": 3,
            "exp": "\"Defense-in-Depth Blueprint\" được hiểu chính xác là: Bản thiết kế tổng thể lồng ghép đầy đủ các kiểm soát kỹ thuật, vận hành và quản trị rủi ro doanh nghiệp."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Bảo mật hệ thống thông tin doanh nghiệp\"?",
            "opts": [
              "Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Bảo mật hệ thống thông tin doanh nghiệp\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Đồng bộ quyền quản trị hai chiều lỏng lẻo khiến một tài khoản đám mây cấu hình yếu có thể leo thang ngược về chiếm quyền Domain Controller nội bộ.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Đồng bộ quyền quản trị hai chiều lỏng lẻo khiến một tài khoản đám mây cấu hình yếu có thể leo thang ngược về chiếm quyền Domain Controller nội bộ."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Bảo mật hệ thống thông tin doanh nghiệp\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Định danh Hợp nhất (SSO + MFA) → On-Prem Tiered AD ↔ ZTNA ↔ Cloud VPC → DevSecOps + Secret Manager + KMS → SIEM Hợp nhất + DR/BCP Đa Vùng",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Định danh Hợp nhất (SSO + MFA) → On-Prem Tiered AD ↔ ZTNA ↔ Cloud VPC → DevSecOps + Secret Manager + KMS → SIEM Hợp nhất + DR/BCP Đa Vùng."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Bảo mật hệ thống thông tin doanh nghiệp\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Hệ thống thông tin doanh nghiệp hiện đại thường vận hành theo kiến trúc Lai (**Hybrid Infrastructure**): kết hợp hạ tầng tại chỗ (On-Premises Windows Server, Active Directory, File/ERP nội bộ) nối kết qua VPN/Direct Connect với hạ tầng Đám mây (Cloud Web/API, Managed Database, Object Storage, CI/CD DevSecOps)."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Hệ thống thông tin doanh nghiệp hiện đại thường vận hành theo kiến trúc Lai (**Hybrid Infrastructure**): kết hợp hạ tầng tại chỗ (On-Premises Windows Server, Active Directory, File/ERP nội bộ) nối kết qua VPN/Direct Connect với hạ tầng Đám mây (Cloud Web/API, Managed Database, Object Storage, CI/CD DevSecOps)."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Bảo mật hệ thống thông tin doanh nghiệp\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Bảo mật hệ thống thông tin doanh nghiệp\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Bảo mật hệ thống thông tin doanh nghiệp là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (Hybrid Enterprise Architecture, Unified Identity & SIEM), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-207 (Zero Trust) & NIST CSF 2.0",
          "ISO/IEC 27001:2022 Enterprise Security Architecture"
        ]
      },
      {
        "id": 100,
        "title": "Bài 100. Kiểm định bảo mật toàn diện và đánh giá cuối khóa",
        "simId": "iss-sim-30",
        "labModule": "assessment",
        "domain": "capstone",
        "objectives": [
          "Phân tích được kiến trúc, nguyên lý vận hành và vai trò bảo vệ hệ thống của \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\".",
          "Nhận diện chính xác các nguy cơ cấu hình sai, lỗ hổng phân quyền hoặc rò rỉ dữ liệu liên quan đến \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\".",
          "Thực hành cấu hình tăng cường bảo mật (Hardening), rà soát bảng kiểm tra bảo mật và xử lý sự cố an toàn trên System Security Lab."
        ],
        "coreTheory": [
          "Kiểm định bảo mật toàn diện (Comprehensive Security Assessment) là bước tổng kết năng lực chuyên viên Bảo mật hệ thống thông tin thông qua **Trung tâm Kiểm định Bảo mật 100 điểm (20 nhóm tiêu chí × 5 điểm)** từ Kiến trúc, Tài sản, Tài khoản, Mật khẩu, MFA, Phân quyền, OS, Server, Mạng, CSDL, Web, API, Bí mật, Mã hóa, Cloud, Bản vá, Nhật ký, Sao lưu, Dữ liệu cá nhân đến Chính sách & Rủi ro.",
          "Nguyên tắc cốt tử trong kiểm định thực chất: **Tổng điểm cao không bao giờ được phép che lấp một lỗi nghiêm trọng (Critical Blocker)!** Ví dụ một hệ thống đạt 90/100 điểm nhưng đang để lộ khóa `service_role` trên Frontend hoặc tắt RLS trên bảng dữ liệu cá nhân thì vẫn phải bị gắn cờ **Cảnh báo Đỏ Nghiêm trọng** bắt buộc khắc phục ngay trước khi nghiệm thu.",
          "Trong quy trình vận hành chuẩn của Học viện CodeHub, nội dung \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\" được liên kết trực tiếp với phân hệ \"assessment\" trong System Security Lab nhằm giúp người học tự tay cấu hình, kiểm chứng trạng thái Trước – Sau và đánh giá tác động lên thang kiểm định 100 điểm."
        ],
        "glossary": [
          {
            "en": "20-Domain Security Assessment (100 Pts)",
            "vi": "Khung đánh giá toàn diện 20 nhóm tiêu chí bảo mật hệ thống thông tin của Học viện CodeHub"
          },
          {
            "en": "Critical Security Blocker",
            "vi": "Lỗi bảo mật mức nghiêm trọng bắt buộc cảnh báo riêng và khắc phục ngay bất kể tổng điểm chung"
          },
          {
            "en": "Remediation Verification",
            "vi": "Bước kiểm tra đối chứng sau sửa lỗi nhằm xác nhận biện pháp khắc phục thực sự có hiệu lực"
          },
          {
            "en": "Executive & Technical Audit Report",
            "vi": "Báo cáo kiểm định gồm cả tóm tắt rủi ro cho lãnh đạo và hướng dẫn cấu hình chi tiết cho đội kỹ thuật"
          }
        ],
        "diagram": {
          "title": "Sơ đồ kiến trúc & luồng kiểm soát: Kiểm định bảo mật toàn diện và đánh giá cuối khóa",
          "nodes": [
            "Quét 20 Nhóm Tiêu chí (×5đ)",
            "Tách Riêng Cảnh báo Critical Blocker",
            "Thực thi Khắc phục & Đối chiếu Trước–Sau",
            "Xuất Báo cáo Kiểm định 5 Sao"
          ]
        },
        "visualIllustration": {
          "title": "Mô hình minh họa trực quan — Kiểm định bảo mật toàn diện và đánh giá cuối khóa",
          "caption": "Kiến trúc phòng thủ chủ động áp dụng cho Kiểm định bảo mật toàn diện và đánh giá cuối khóa: kiểm soát ranh giới tin cậy, thực thi đặc quyền tối thiểu và ghi nhật ký kiểm toán.",
          "blocks": [
            {
              "label": "Lớp Đầu vào / Chủ thể",
              "detail": "Quét 20 Nhóm Tiêu chí (×5đ)"
            },
            {
              "label": "Cơ chế Kiểm soát Bảo mật",
              "detail": "Tách Riêng Cảnh báo Critical Blocker • Thực thi Khắc phục & Đối chiếu Trước–Sau"
            },
            {
              "label": "Trạng thái Đích An toàn",
              "detail": "Xuất Báo cáo Kiểm định 5 Sao"
            }
          ]
        },
        "realExample": "Tại một hệ thống giáo dục trực tuyến và quản lý tổ chức quy mô 2.500 người dùng (Admin, Giáo viên, Học sinh), đội ngũ bảo mật áp dụng \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\": Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn. Nhờ vậy hệ thống duy trì điểm kiểm định cao và ngăn ngừa hiệu quả sự cố truy cập trái phép.",
        "threatAnalysis": "Chỉ nhìn vào con số điểm trung bình tổng quát mà bỏ qua cảnh báo đỏ về một tài khoản siêu quản trị chưa bật MFA hoặc khóa bí mật đang bị phơi bày. Nếu không được phát hiện qua kiểm toán định kỳ, điểm yếu này có thể làm suy giảm trực tiếp tính Bí mật, Toàn vẹn hoặc Sẵn sàng của toàn hệ thống thông tin.",
        "hardeningGuide": [
          "Bước 1 (Kiểm kê & Đánh giá): Rà soát hiện trạng cấu hình liên quan đến \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\" trên môi trường giả lập System Security Lab.",
          "Bước 2 (Thực thi Hardening): Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn.",
          "Bước 3 (Kiểm soát Đặc quyền & Ghi log): Xác minh quyền truy cập hiệu lực tuân thủ Least Privilege và bật ghi nhật ký sự kiện bảo mật tương ứng.",
          "Bước 4 (Kiểm định & Đối chiếu): Chạy công cụ kiểm tra trong Security Audit Lab để so sánh kết quả Trước – Sau khi tăng cường bảo mật."
        ],
        "practiceBasic": {
          "level": "Cơ bản (Nhận biết & Thông hiểu)",
          "task": "Mở phân hệ \"assessment\" trong System Security Lab, quan sát các tham số cấu hình của \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\", đối chiếu 4 thuật ngữ cốt lõi (20-Domain Security Assessment (100 Pts), Critical Security Blocker, Remediation Verification, Executive & Technical Audit Report) và kích hoạt cấu hình bảo vệ chuẩn.",
          "expected": "Cấu hình đạt trạng thái An toàn (Compliant), không còn cảnh báo mức High/Critical tại mục tương ứng."
        },
        "practiceAdvanced": {
          "level": "Nâng cao (Vận dụng & Thiết kế)",
          "task": "Thực hiện kịch bản kiểm định nâng cao cho \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\": giả lập tình huống cấu hình lệch chuẩn (Chỉ nhìn vào con số điểm trung bình tổng quát mà bỏ qua cảnh báo đỏ về một tài khoản siêu quản ...), sau đó áp dụng biện pháp khắc phục toàn diện, kiểm tra quyền hiệu lực và xuất biên bản đánh giá.",
          "expected": "Khắc phục triệt để nguyên nhân gốc, điểm tiêu chí trong Security Assessment Center đạt tối đa 5/5 điểm."
        },
        "incidentCase": "Tình huống sự cố: Hệ thống giám sát cảnh báo dấu hiệu bất thường liên quan đến \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\" (Chỉ nhìn vào con số điểm trung bình tổng quát mà bỏ qua cảnh báo đỏ về một tài khoản siêu quản trị chưa bật MFA hoặc khóa bí mật đang bị phơi bày.). Quy trình xử lý chuẩn: (1) Cô lập phạm vi ảnh hưởng và bảo toàn nhật ký; (2) Thu hồi phiên/khóa hoặc khóa quyền thừa tạm thời; (3) Áp dụng cấu hình chuẩn: \"Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn.\"; (4) Kiểm tra lại toàn bộ bảng kiểm bảo mật và lập báo cáo rút kinh nghiệm.",
        "securityChecklist": [
          "Đã kiểm kê đầy đủ tài sản, tài khoản và luồng dữ liệu liên quan đến Kiểm định bảo mật toàn diện và đánh giá cuối khóa.",
          "Đã áp dụng cấu hình chuẩn: Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn.",
          "Đã loại bỏ hoàn toàn cấu hình mặc định quá rộng, tuân thủ nguyên tắc Đặc quyền tối thiểu (Least Privilege).",
          "Đã bật nhật ký kiểm toán (Audit Log) và kiểm chứng khả năng khôi phục khi xảy ra sự cố."
        ],
        "quiz": [
          {
            "q": "Trong bài \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\", thuật ngữ chuyên ngành \"20-Domain Security Assessment (100 Pts)\" có ý nghĩa chính xác nhất là gì?",
            "opts": [
              "Khung đánh giá toàn diện 20 nhóm tiêu chí bảo mật hệ thống thông tin của Học viện CodeHub",
              "Giao thức nén hình ảnh tĩnh để giảm băng thông trình duyệt ngoại tuyến",
              "Cơ chế ép xung bộ vi xử lý vật lý nhằm bỏ qua bước kiểm tra chữ ký số",
              "Chế độ tắt toàn bộ nhật ký hệ thống để tiết kiệm dung lượng ổ đĩa tạm"
            ],
            "ans": 0,
            "exp": "\"20-Domain Security Assessment (100 Pts)\" được định nghĩa là: Khung đánh giá toàn diện 20 nhóm tiêu chí bảo mật hệ thống thông tin của Học viện CodeHub. Đây là khái niệm nền tảng cần nắm vững trong Kiểm định bảo mật toàn diện và đánh giá cuối khóa."
          },
          {
            "q": "Khái niệm \"Critical Security Blocker\" đóng vai trò như thế nào trong kiến trúc bảo mật hệ thống thông tin?",
            "opts": [
              "Tự động chia sẻ công khai mọi bảng dữ liệu nội bộ ra ngoài Internet",
              "Lỗi bảo mật mức nghiêm trọng bắt buộc cảnh báo riêng và khắc phục ngay bất kể tổng điểm chung",
              "Thay thế hoàn toàn nhu cầu xác thực người dùng và sao lưu dữ liệu",
              "Cho phép chạy mã nguồn tùy ý trên trình duyệt không cần kiểm tra đầu vào"
            ],
            "ans": 1,
            "exp": "Trong bảo mật hệ thống, \"Critical Security Blocker\" chính là: Lỗi bảo mật mức nghiêm trọng bắt buộc cảnh báo riêng và khắc phục ngay bất kể tổng điểm chung."
          },
          {
            "q": "Khi rà soát kỹ thuật cho \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\", thành phần hoặc khái niệm \"Remediation Verification\" dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Tiện ích đổi giao diện màu sắc màn hình nền trên máy trạm cá nhân",
              "Cáp kết nối âm thanh analog giữa màn hình và loa ngoài",
              "Bước kiểm tra đối chứng sau sửa lỗi nhằm xác nhận biện pháp khắc phục thực sự có hiệu lực",
              "Phương pháp lưu mật khẩu quản trị dưới dạng văn bản thuần trong mã HTML"
            ],
            "ans": 2,
            "exp": "\"Remediation Verification\" mang ý nghĩa chuyên môn: Bước kiểm tra đối chứng sau sửa lỗi nhằm xác nhận biện pháp khắc phục thực sự có hiệu lực."
          },
          {
            "q": "Phát biểu nào giải thích đúng nhất về thuật ngữ \"Executive & Technical Audit Report\" được đề cập trong bài học?",
            "opts": [
              "Quy trình xóa bỏ mọi tường lửa để tăng tốc độ truyền tệp nội bộ",
              "Công cụ cấp quyền quản trị tối cao mặc định cho tất cả khách truy cập ẩn danh",
              "Thiết lập bỏ qua cảnh báo chứng chỉ số hết hạn trên mọi trình duyệt",
              "Báo cáo kiểm định gồm cả tóm tắt rủi ro cho lãnh đạo và hướng dẫn cấu hình chi tiết cho đội kỹ thuật"
            ],
            "ans": 3,
            "exp": "\"Executive & Technical Audit Report\" được hiểu chính xác là: Báo cáo kiểm định gồm cả tóm tắt rủi ro cho lãnh đạo và hướng dẫn cấu hình chi tiết cho đội kỹ thuật."
          },
          {
            "q": "Biện pháp cấu hình tăng cường bảo mật (Hardening) nào sau đây là ĐÚNG và được khuyến nghị trực tiếp cho \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\"?",
            "opts": [
              "Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn.",
              "Cấp quyền Full Control / Superuser mặc định cho mọi tài khoản để tránh lỗi phân quyền",
              "Nhúng trực tiếp khóa bí mật máy chủ vào tệp JavaScript công khai phía trình duyệt",
              "Tắt hoàn toàn cơ chế ghi nhật ký kiểm toán và cảnh báo bảo mật để giảm tải CPU"
            ],
            "ans": 0,
            "exp": "Hướng dẫn cấu hình chuẩn yêu cầu: Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn."
          },
          {
            "q": "Nguy cơ bảo mật nghiêm trọng nào rất dễ phát sinh nếu hệ thống cấu hình sai hoặc bỏ sót các nguyên tắc của \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\"?",
            "opts": [
              "Màn hình máy trạm tự động chuyển sang chế độ tiết kiệm điện sau 10 phút",
              "Chỉ nhìn vào con số điểm trung bình tổng quát mà bỏ qua cảnh báo đỏ về một tài khoản siêu quản trị chưa bật MFA hoặc khóa bí mật đang bị phơi bày.",
              "Tốc độ quạt tản nhiệt máy chủ tự điều chỉnh theo cảm biến nhiệt độ phòng máy",
              "Trình duyệt hiển thị biểu tượng ổ khóa xanh khi kết nối HTTPS hợp lệ"
            ],
            "ans": 1,
            "exp": "Phân tích nguy cơ chỉ rõ: Chỉ nhìn vào con số điểm trung bình tổng quát mà bỏ qua cảnh báo đỏ về một tài khoản siêu quản trị chưa bật MFA hoặc khóa bí mật đang bị phơi bày."
          },
          {
            "q": "Theo sơ đồ nguyên lý của \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\", luồng triển khai và kiểm soát an toàn đi qua chuỗi thành phần nào?",
            "opts": [
              "Bỏ qua xác thực → Truy cập thẳng CSDL gốc → Xóa nhật ký hệ thống",
              "Chia sẻ mật khẩu chung → Tắt tường lửa → Lưu bản sao lưu cùng ổ đĩa lỗi",
              "Quét 20 Nhóm Tiêu chí (×5đ) → Tách Riêng Cảnh báo Critical Blocker → Thực thi Khắc phục & Đối chiếu Trước–Sau → Xuất Báo cáo Kiểm định 5 Sao",
              "Công khai khóa bí mật lên Git → Mở mọi cổng mạng → Chấp nhận toàn bộ rủi ro"
            ],
            "ans": 2,
            "exp": "Kiến trúc chuẩn của bài học tuân theo luồng kiểm soát chặt chẽ: Quét 20 Nhóm Tiêu chí (×5đ) → Tách Riêng Cảnh báo Critical Blocker → Thực thi Khắc phục & Đối chiếu Trước–Sau → Xuất Báo cáo Kiểm định 5 Sao."
          },
          {
            "q": "Nhận định nào sau đây phản ánh ĐÚNG bản chất cốt lõi của \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\"?",
            "opts": [
              "Chỉ cần kiểm tra quyền bằng CSS/JavaScript phía trình duyệt là đủ bảo vệ dữ liệu máy chủ",
              "Một lớp tường lửa biên duy nhất có thể thay thế hoàn toàn phân quyền, mã hóa và sao lưu",
              "Có thể dùng tài khoản quản trị cao nhất cho mọi hoạt động duyệt web và chạy ứng dụng thường ngày",
              "Kiểm định bảo mật toàn diện (Comprehensive Security Assessment) là bước tổng kết năng lực chuyên viên Bảo mật hệ thống thông tin thông qua **Trung tâm Kiểm định Bảo mật 100 điểm (20 nhóm tiêu chí × 5 điểm)** từ Kiến trúc, Tài sản, Tài khoản, Mật khẩu, MFA, Phân quyền, OS, Server, Mạng, CSDL, Web, API, Bí mật, Mã hóa, Cloud, Bản vá, Nhật ký, Sao lưu, Dữ liệu cá nhân đến Chính sách & Rủi ro."
            ],
            "ans": 3,
            "exp": "Kiến thức trọng tâm khẳng định: Kiểm định bảo mật toàn diện (Comprehensive Security Assessment) là bước tổng kết năng lực chuyên viên Bảo mật hệ thống thông tin thông qua **Trung tâm Kiểm định Bảo mật 100 điểm (20 nhóm tiêu chí × 5 điểm)** từ Kiến trúc, Tài sản, Tài khoản, Mật khẩu, MFA, Phân quyền, OS, Server, Mạng, CSDL, Web, API, Bí mật, Mã hóa, Cloud, Bản vá, Nhật ký, Sao lưu, Dữ liệu cá nhân đến Chính sách & Rủi ro."
          },
          {
            "q": "Khi phát hiện dấu hiệu sự cố hoặc cấu hình lệch chuẩn liên quan đến \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\", trình tự xử lý ưu tiên nào tuân thủ đúng chuẩn phòng thủ hệ thống?",
            "opts": [
              "Cô lập phạm vi ảnh hưởng & bảo toàn nhật ký → Thu hồi quyền/khóa rủi ro → Khắc phục cấu hình theo chuẩn → Kiểm định lại",
              "Xóa toàn bộ ổ đĩa và nhật ký ngay lập tức khi chưa xác định nguyên nhân gốc để che giấu cảnh báo",
              "Mở rộng quyền truy cập cho tất cả người dùng để tự kiểm tra xem dữ liệu nào bị mất",
              "Tắt hệ thống cảnh báo SIEM vĩnh viễn để bảng điều khiển không còn hiển thị màu đỏ"
            ],
            "ans": 0,
            "exp": "Quy trình ứng phó sự cố chuẩn luôn ưu tiên cô lập để chặn lan rộng, bảo toàn log chứng cứ, thu hồi quyền/khóa bị ảnh hưởng, khắc phục cấu hình gốc và kiểm định xác nhận."
          },
          {
            "q": "Trong bước kiểm định nghiệm thu (Security Checklist) cuối bài \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\", tiêu chí nào bắt buộc phải đạt trước khi đưa hệ thống vào vận hành chính thức?",
            "opts": [
              "Đảm bảo mọi tài khoản khách chưa đăng nhập đều có quyền chỉnh sửa cấu hình hệ thống",
              "Tuân thủ Đặc quyền tối thiểu, hoàn tất cấu hình hardening chuẩn, bật Audit Log và không còn cảnh báo nghiêm trọng",
              "Lưu toàn bộ mật khẩu và khóa API trong tệp văn bản công khai để dễ tra cứu khi quên",
              "Tắt cơ chế sao lưu và cập nhật bản vá để giữ nguyên phiên bản phần mềm ban đầu mãi mãi"
            ],
            "ans": 1,
            "exp": "Nghiệm thu bảo mật bắt buộc xác nhận tuân thủ Least Privilege, áp dụng đầy đủ cấu hình hardening, bật nhật ký kiểm toán và xử lý sạch các rủi ro nghiêm trọng."
          }
        ],
        "summary": "Kiểm định bảo mật toàn diện và đánh giá cuối khóa là mắt xích quan trọng trong kiến trúc Bảo mật hệ thống thông tin: kết hợp nắm vững nguyên lý (20-Domain Security Assessment (100 Pts), Critical Security Blocker), nhận diện sớm nguy cơ cấu hình sai và thực thi nghiêm ngặt cấu hình chuẩn (\"Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn.\") kèm giám sát kiểm toán liên tục.",
        "references": [
          "NIST SP 800-53A Rev. 5 — Assessing Security and Privacy Controls",
          "ISO/IEC 27001:2022 & CIS Controls v8.1 Assessment Specification"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối CHƯƠNG 25. DỰ ÁN THỰC HÀNH TỔNG HỢP",
      "questions": [
        {
          "q": "[Kiểm tra CHƯƠNG 25] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Thiết kế hệ thống thông tin trường học an toàn\"?",
          "opts": [
            "Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 97. Thiết kế hệ thống thông tin trường học an toàn: Bước 2 (Thực thi Hardening): Hoàn thiện cấu hình kiến trúc mạng VLAN/DMZ, phân quyền RBAC/AD, bảo vệ bảng điểm & PII học sinh và lập kế hoạch sao lưu + ứng phó sự cố cho Secure Smart School."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 25] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật nền tảng học tập trực tuyến\"?",
          "opts": [
            "Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 98. Bảo mật nền tảng học tập trực tuyến: Bước 2 (Thực thi Hardening): Cấu hình đạt 100/100 điểm trên cả 14 hạng mục của mô hình Secure Education Platform giả lập và xuất báo cáo kiểm định bảo mật hoàn chỉnh."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 25] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Bảo mật hệ thống thông tin doanh nghiệp\"?",
          "opts": [
            "Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 99. Bảo mật hệ thống thông tin doanh nghiệp: Bước 2 (Thực thi Hardening): Thiết kế kiến trúc bảo mật Hybrid đồng bộ IAM/SSO + MFA, phân đoạn Zero Trust, quản trị Secret/DevSecOps, SIEM hợp nhất và DR đa vùng."
        },
        {
          "q": "[Kiểm tra CHƯƠNG 25] Biện pháp nào bảo đảm an toàn đúng chuẩn cho nội dung \"Kiểm định bảo mật toàn diện và đánh giá cuối khóa\"?",
          "opts": [
            "Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn.",
            "Sử dụng tài khoản quản trị tối cao dùng chung không bật xác thực đa yếu tố",
            "Mở quyền truy cập công khai không kiểm soát và tắt toàn bộ nhật ký kiểm toán",
            "Đặt khóa bí mật máy chủ ở phía giao diện trình duyệt để giảm số lượng dịch vụ backend"
          ],
          "ans": 0,
          "exp": "Trọng tâm cấu hình an toàn của Bài 100. Kiểm định bảo mật toàn diện và đánh giá cuối khóa: Bước 2 (Thực thi Hardening): Thực hiện kiểm định toàn bộ 20 nhóm tiêu chí trong Security Assessment Center, xử lý sạch 100% cảnh báo Critical Blocker, đạt xếp hạng 5 Sao (95–100 điểm) và xuất Báo cáo Kiểm định Bảo mật chuẩn."
        },
        {
          "q": "[Tổng hợp CHƯƠNG 25] Khi kết hợp \"Secure Smart School Architecture\" và \"20-Domain Security Assessment (100 Pts)\" trong thiết kế hệ thống thực tế, mục tiêu cốt lõi đạt được là gì?",
          "opts": [
            "Loại bỏ hoàn toàn nhu cầu phân quyền người dùng và kiểm tra dữ liệu đầu vào",
            "Bảo vệ toàn diện tài sản thông tin theo chiều sâu: vừa đảm bảo (mô hình kiến trúc tham chiếu bảo vệ toàn diện mạng, máy chủ, ứng dụng và dữ liệu trường học số) vừa kiểm soát chặt (khung đánh giá toàn diện 20 nhóm tiêu chí bảo mật hệ thống thông tin của học viện codehub)",
            "Cho phép bỏ qua mọi bản cập nhật vá lỗi hệ điều hành và cơ sở dữ liệu",
            "Thay thế hoàn toàn quy trình sao lưu dữ liệu 3-2-1 và kế hoạch phục hồi thảm họa"
          ],
          "ans": 1,
          "exp": "Sự phối hợp đồng bộ các lớp kiểm soát trong CHƯƠNG 25. DỰ ÁN THỰC HÀNH TỔNG HỢP giúp xây dựng hệ thống thông tin phòng thủ theo chiều sâu, không để tồn tại điểm yếu đơn lẻ."
        }
      ]
    }
  }
];
  g.ISS_FINAL_EXAM = {
  "title": "Đề Kiểm Định Tổng Hợp Cuối Khóa — Bảo Mật Hệ Thống Thông Tin (35 Câu)",
  "durationMinutes": 45,
  "questions": [
    {
      "id": 1,
      "q": "Kiến trúc ứng dụng 3 lớp bảo vệ Cơ sở dữ liệu như thế nào?",
      "opts": [
        "Mở trực tiếp cổng 5432 ra Internet",
        "Cô lập Data Tier ở mạng nội bộ không có Public IP, chỉ nhận kết nối từ Application Tier",
        "Gộp chung Web và DB không tường lửa",
        "Kiểm tra quyền duy nhất bằng CSS"
      ],
      "ans": 1,
      "exp": "Kiến trúc 3 lớp ngăn hoàn toàn truy cập trực tiếp từ Internet vào tầng dữ liệu."
    },
    {
      "id": 2,
      "q": "Nguyên tắc cốt lõi của kiến trúc Zero Trust (NIST SP 800-207) là gì?",
      "opts": [
        "Mạng LAN nội bộ mặc nhiên an toàn tuyệt đối",
        "Không bao giờ tin cậy ngầm định theo vị trí mạng, luôn xác minh tường minh mọi yêu cầu",
        "Chỉ dùng một mật khẩu dùng chung",
        "Tắt mã hóa nội bộ"
      ],
      "ans": 1,
      "exp": "Zero Trust xác minh liên tục danh tính, thiết bị, ngữ cảnh và quyền tối thiểu."
    },
    {
      "id": 3,
      "q": "Trên ma trận rủi ro 5×5, rủi ro có Khả năng xảy ra = 4 và Tác động = 5 (20 điểm) thuộc mức nào?",
      "opts": [
        "Low (Thấp)",
        "Medium (Trung bình)",
        "Critical (Nghiêm trọng — cần xử lý khẩn cấp ngay)",
        "Có thể bỏ qua"
      ],
      "ans": 2,
      "exp": "Điểm 17–25 trên ma trận 5×5 thuộc mức Critical bắt buộc ưu tiên khắc phục ngay."
    },
    {
      "id": 4,
      "q": "Phần rủi ro vẫn còn tồn tại sau khi đã áp dụng các biện pháp kiểm soát bảo mật gọi là gì?",
      "opts": [
        "Inherent Risk",
        "Residual Risk (Rủi ro còn lại)",
        "Shadow IT",
        "Threat Actor"
      ],
      "ans": 1,
      "exp": "Residual Risk phải nằm trong khẩu vị rủi ro và được lãnh đạo phê duyệt rõ ràng."
    },
    {
      "id": 5,
      "q": "Sự khác biệt bản chất giữa Authentication (AuthN) và Authorization (AuthZ) là gì?",
      "opts": [
        "Hai khái niệm hoàn toàn giống nhau",
        "AuthN xác minh bạn là ai; AuthZ quyết định bạn được phép thực hiện thao tác nào trên tài nguyên nào",
        "AuthZ chạy trước khi biết người dùng là ai",
        "Chỉ cần AuthN là không bao giờ bị lỗi phân quyền"
      ],
      "ans": 1,
      "exp": "Thiếu AuthZ dù đã có AuthN dẫn tới lỗ hổng số 1 OWASP: Broken Access Control."
    },
    {
      "id": 6,
      "q": "Hiện tượng nhân viên chuyển qua nhiều phòng ban chỉ được cộng thêm quyền mới mà không thu hồi quyền cũ gọi là gì?",
      "opts": [
        "Least Privilege",
        "Privilege Creep (Tích tụ đặc quyền)",
        "Micro-segmentation",
        "Token Rotation"
      ],
      "ans": 1,
      "exp": "Quy trình JML (Mover) bắt buộc thu hồi quyền vị trí cũ trước khi cấp quyền mới."
    },
    {
      "id": 7,
      "q": "Theo chuẩn NIST SP 800-63B, yếu tố nào quan trọng nhất đối với độ mạnh mật khẩu người dùng và cách lưu trữ ở máy chủ?",
      "opts": [
        "Mật khẩu 6 ký tự ép đổi mỗi tuần lưu bằng MD5",
        "Độ dài mật khẩu ≥ 12–16 ký tự (Passphrase) và máy chủ băm bằng Argon2id/bcrypt kèm Salt riêng",
        "Lưu mật khẩu dạng Base64 trong CSDL",
        "Dùng chung 1 Salt cố định không băm"
      ],
      "ans": 1,
      "exp": "Độ dài tạo entropy cao và Argon2id/bcrypt + Salt chống dò vét cạn hiệu quả."
    },
    {
      "id": 8,
      "q": "Phương thức MFA nào có khả năng chống giả mạo tên miền (Phishing-resistant) mạnh nhất?",
      "opts": [
        "SMS OTP",
        "Email chứa mã số",
        "Passkey / Khóa bảo mật FIDO2 (WebAuthn)",
        "Câu hỏi bí mật ngày sinh"
      ],
      "ans": 2,
      "exp": "FIDO2/Passkey ràng buộc mật mã trực tiếp với Origin tên miền thật nên không bị đánh cắp qua trang giả."
    },
    {
      "id": 9,
      "q": "Luồng OAuth 2.0 chuẩn an toàn cho ứng dụng Web hiện đại và SPA là gì?",
      "opts": [
        "Implicit Flow trả token trên URL",
        "Authorization Code Flow kết hợp PKCE",
        "Gửi mật khẩu thẳng trên query string",
        "Tắt kiểm tra redirect_uri"
      ],
      "ans": 1,
      "exp": "PKCE bảo vệ mã ủy quyền không bị chiếm đoạt trên đường chuyển hướng."
    },
    {
      "id": 10,
      "q": "Tính năng nào trên Windows 11/Server tự động xoay vòng mật khẩu Local Administrator riêng biệt cho từng máy?",
      "opts": [
        "AutoRun USB",
        "SMBv1",
        "Windows LAPS (Local Administrator Password Solution)",
        "Telnet Service"
      ],
      "ans": 2,
      "exp": "Windows LAPS triệt tiêu nguy cơ dùng chung một mật khẩu Local Admin để Pass-the-Hash."
    },
    {
      "id": 11,
      "q": "Quyền bát phân `chmod 0600` trên tập tin khóa riêng Linux có ý nghĩa gì?",
      "opts": [
        "Tất cả mọi người đều đọc ghi xóa được",
        "Chỉ chủ sở hữu (Owner) được đọc và ghi (`rw-------`); Group và Others không có bất kỳ quyền nào",
        "Tập tin tự động chạy với quyền root",
        "Tập tin được chia sẻ công khai qua mạng"
      ],
      "ans": 1,
      "exp": "Các tập tin khóa bí mật bắt buộc đặt quyền hẹp 0600 hoặc 0400."
    },
    {
      "id": 12,
      "q": "Cấu hình `/etc/ssh/sshd_config` nào là chuẩn hardening cho máy chủ Linux?",
      "opts": [
        "PermitRootLogin yes và mật khẩu rỗng",
        "PermitRootLogin no và PasswordAuthentication no (xác thực bằng SSH Key Ed25519)",
        "Mở thêm Telnet cổng 23 dự phòng",
        "Tắt tường lửa UFW và auditd"
      ],
      "ans": 1,
      "exp": "Cấm đăng nhập root trực tiếp và dùng khóa mật mã giúp triệt tiêu dò mật khẩu SSH."
    },
    {
      "id": 13,
      "q": "Vì sao phải tắt dịch vụ Print Spooler và tránh mở cổng RDP 3389 trực tiếp ra Internet trên Windows Server?",
      "opts": [
        "Để tăng độ phân giải màn hình",
        "Thu hẹp bề mặt tấn công, ngăn leo thang đặc quyền và chặn dò mật khẩu/khai thác từ xa",
        "Để tắt tính năng sao lưu",
        "Vì Windows Server không hỗ trợ mạng LAN"
      ],
      "ans": 1,
      "exp": "Quản trị từ xa phải đi qua VPN/Bastion có MFA + NLA và tắt mọi dịch vụ không cần thiết."
    },
    {
      "id": 14,
      "q": "Trong mô hình phân tầng Active Directory (Tier Model), hành vi nào bị CẤM TUYỆT ĐỐI?",
      "opts": [
        "Đặt Domain Controller ở VLAN riêng",
        "Dùng tài khoản Domain Admin (Tier 0) đăng nhập vào máy trạm người dùng (Tier 2)",
        "Sử dụng gMSA cho dịch vụ",
        "Giám sát Event ID 4728"
      ],
      "ans": 1,
      "exp": "Đăng nhập Tier 0 xuống máy Tier 2 làm lộ vé Kerberos TGT trong RAM máy cấp thấp."
    },
    {
      "id": 15,
      "q": "Sự kiện Windows Security Log nào cảnh báo một tài khoản vừa được thêm vào nhóm bảo mật đặc quyền?",
      "opts": [
        "Event ID 1000",
        "Event ID 4728 / 4732",
        "Event ID 6005",
        "Event ID 41"
      ],
      "ans": 1,
      "exp": "Giám sát Event ID 4728/4732 trên SIEM giúp phát hiện tức thì hành vi tự cấp quyền Admin."
    },
    {
      "id": 16,
      "q": "Khi thiết lập bộ luật Firewall, nguyên tắc nào đảm bảo an toàn chặt chẽ nhất?",
      "opts": [
        "Default-Allow toàn bộ để dễ kết nối",
        "Đặt luật Allow Any → Any ở dòng đầu tiên",
        "Default-Deny Inbound (Chặn mặc định chiều vào), chỉ mở đúng IP/Cổng cần thiết và xóa mọi luật Any → Any",
        "Mở cổng CSDL 5432 ra toàn Internet"
      ],
      "ans": 2,
      "exp": "Firewall đánh giá từ trên xuống dưới và kết thúc bằng Implicit Deny All."
    },
    {
      "id": 17,
      "q": "Khi thanh lý ổ cứng SSD cũ từng chứa hồ sơ mật, biện pháp nào đáp ứng chuẩn NIST SP 800-88 Rev. 1?",
      "opts": [
        "Chỉ nhấn Delete đưa vào thùng rác",
        "Chỉ đổi tên thư mục thành temp",
        "Thực hiện Media Sanitization (Purge / Cryptographic Erase hủy khóa mã hóa AES toàn ổ) có biên bản xác nhận",
        "Format nhanh (Quick Format) rồi đem bán ngay"
      ],
      "ans": 2,
      "exp": "Xóa thông thường không làm mất dữ liệu trên các khối nhớ vật lý."
    },
    {
      "id": 18,
      "q": "Ưu điểm vượt trội của chế độ mã hóa AES-256-GCM (AEAD) là gì?",
      "opts": [
        "Không cần dùng khóa bí mật",
        "Có thể lặp lại cùng một số Nonce vô hạn lần",
        "Bảo đảm đồng thời cả Tính bí mật (mã hóa) lẫn Tính toàn vẹn xác thực (Authentication Tag)",
        "Là thuật toán băm một chiều không giải mã được"
      ],
      "ans": 2,
      "exp": "AES-256-GCM phát hiện và từ chối giải mã ngay nếu bản mã bị chỉnh sửa dù chỉ 1 bit."
    },
    {
      "id": 19,
      "q": "Trong hạ tầng khóa công khai PKI 2 tầng, máy chủ Root CA nên được vận hành như thế nào?",
      "opts": [
        "Mở trực tiếp ra Internet không tường lửa",
        "Cất giữ ngoại tuyến (Offline Root CA) an toàn và chỉ dùng Intermediate CA để cấp chứng chỉ thường ngày",
        "Chia sẻ khóa riêng Root CA cho mọi nhân viên",
        "Tắt kiểm tra thu hồi chứng chỉ OCSP/CRL"
      ],
      "ans": 1,
      "exp": "Offline Root CA bảo vệ gốc tin cậy tối cao của toàn bộ hạ tầng PKI."
    },
    {
      "id": 20,
      "q": "Tệp cấu hình nào trên PostgreSQL kiểm soát xác thực kết nối theo TLS (`hostssl`), dải IP CIDR và phương thức `scram-sha-256`?",
      "opts": [
        "/etc/hosts",
        "pg_hba.conf",
        "package.json",
        "robots.txt"
      ],
      "ans": 1,
      "exp": "pg_hba.conf (Host-Based Authentication) là chốt chặn xác thực đầu tiên của PostgreSQL."
    },
    {
      "id": 21,
      "q": "Trên nền tảng Supabase, điều gì xảy ra nếu tạo bảng trong schema `public` nhưng QUÊN bật Row Level Security (RLS)?",
      "opts": [
        "Bảng tự động bị khóa hoàn toàn không ai đọc được",
        "Bất kỳ ai sử dụng khóa công khai `anon` trên trình duyệt cũng có thể đọc/ghi trái phép dữ liệu bảng qua Data API",
        "PostgreSQL tự động xóa bảng sau 5 phút",
        "Không có rủi ro gì vì khóa anon là bí mật"
      ],
      "ans": 1,
      "exp": "Khóa anon nằm công khai ở trình duyệt nên 100% bảng trong schema public bắt buộc phải bật RLS."
    },
    {
      "id": 22,
      "q": "Trong chính sách RLS của PostgreSQL/Supabase, sự khác nhau giữa `USING` và `WITH CHECK` là gì?",
      "opts": [
        "USING chỉ dùng cho INSERT",
        "USING lọc các dòng hiện có được xem/sửa/xóa; WITH CHECK kiểm tra tính hợp lệ của dòng mới khi INSERT/UPDATE",
        "Hai mệnh đề không có tác dụng với lệnh UPDATE",
        "WITH CHECK tự động tắt RLS"
      ],
      "ans": 1,
      "exp": "Lệnh UPDATE cần cả USING (dòng nào được sửa) và WITH CHECK (giá trị mới có hợp lệ không)."
    },
    {
      "id": 23,
      "q": "Khóa `service_role` của Supabase bắt buộc phải được quản lý theo quy tắc nào?",
      "opts": [
        "Đặt trực tiếp trong tệp index.html để tải trang nhanh hơn",
        "Tuyệt đối chỉ lưu ở Backend / Edge Function Secrets, KHÔNG BAO GIỜ nhúng vào HTML/JS trình duyệt vì khóa này bỏ qua mọi RLS",
        "Commit lên kho GitHub công khai",
        "Gửi cho học sinh lưu trong localStorage"
      ],
      "ans": 1,
      "exp": "Lộ service_role ở frontend đồng nghĩa trao toàn quyền đọc/sửa/xóa mọi bảng CSDL cho bất kỳ ai."
    },
    {
      "id": 24,
      "q": "Tổ hợp giải pháp nào phòng chống hiệu quả nhất cả SQL Injection lẫn Cross-Site Scripting (XSS)?",
      "opts": [
        "Nối chuỗi SQL động + dùng innerHTML thô",
        "Chỉ kiểm tra độ dài bằng HTML maxlength",
        "Allowlist Input Validation + 100% Prepared Statements (Tham số hóa) + Context-Aware Output Encoding & CSP",
        "Tắt HTTPS chuyển về HTTP"
      ],
      "ans": 2,
      "exp": "Tham số hóa tách rời mã lệnh khỏi dữ liệu SQL; Output Encoding + CSP vô hiệu hóa kịch bản XSS."
    },
    {
      "id": 25,
      "q": "Khi phát hiện một khóa API trả phí bị commit nhầm lên kho GitHub, bước xử lý ĐẦU TIÊN bắt buộc là gì?",
      "opts": [
        "Chỉ xóa dòng khóa ở commit mới rồi push đè lên mà giữ nguyên khóa cũ",
        "Đổi tên tệp chứa khóa sang tên khác",
        "Thu hồi (Revoke) ngay lập tức khóa đó trên bảng điều khiển nhà cung cấp, sau đó cấp khóa mới vào Secret Manager phía máy chủ",
        "Đợi cuối tháng xem hóa đơn có tăng không rồi mới tính"
      ],
      "ans": 2,
      "exp": "Khóa đã lên Git coi như đã lộ hoàn toàn trong lịch sử commit, bắt buộc phải Revoke ngay."
    },
    {
      "id": 26,
      "q": "Vì sao đặt khóa bí mật vào biến môi trường có tiền tố `VITE_` hoặc `NEXT_PUBLIC_` lại gây lộ khóa?",
      "opts": [
        "Vì máy chủ Linux không đọc được dấu gạch dưới",
        "Vì trình đóng gói frontend sẽ nhúng nguyên giá trị biến đó vào gói JavaScript tải công khai về trình duyệt",
        "Vì tệp .gitignore tự động bị xóa",
        "Không hề gây lộ khóa"
      ],
      "ans": 1,
      "exp": "Mọi biến đóng gói cho trình duyệt đều hiển thị công khai trong F12 DevTools."
    },
    {
      "id": 27,
      "q": "Trong đường ống DevSecOps, sự khác nhau giữa SAST, SCA và Secret Scanning là gì?",
      "opts": [
        "Cả 3 chỉ dùng để đo tốc độ mạng",
        "SAST quét lỗi mã nguồn tự viết; SCA quét lỗ hổng CVE trong thư viện phụ thuộc; Secret Scanning phát hiện khóa bí mật bị nhúng",
        "Chỉ chạy sau khi phần mềm đã bị tấn công",
        "Tự động xóa bản sao lưu CSDL"
      ],
      "ans": 1,
      "exp": "Ba cổng kiểm tra bổ trợ nhau chặn lỗi lập trình, lỗi chuỗi cung ứng và lộ bí mật ngay trong CI/CD."
    },
    {
      "id": 28,
      "q": "Theo Mô hình Trách nhiệm Chia sẻ trên Điện toán đám mây, phần nào LUÔN thuộc trách nhiệm của khách hàng?",
      "opts": [
        "Bảo vệ hàng rào vật lý trung tâm dữ liệu hãng Cloud",
        "Thay ổ cứng vật lý hỏng trong máy chủ hãng Cloud",
        "Dữ liệu, phân quyền IAM/MFA, cấu hình quyền truy cập Bucket/CSDL/RLS và bảo vệ khóa bí mật",
        "Khách hàng không cần chịu trách nhiệm gì"
      ],
      "ans": 2,
      "exp": "Dù dùng IaaS, PaaS hay SaaS, khách hàng luôn chịu trách nhiệm về dữ liệu và phân quyền danh tính."
    },
    {
      "id": 29,
      "q": "Cấu hình Docker Container nào tuân thủ đúng chuẩn bảo mật hệ thống?",
      "opts": [
        "Chạy mọi Container bằng root kèm cờ --privileged",
        "Mount /var/run/docker.sock vào ứng dụng web công khai",
        "Sử dụng Base Image tối giản, chạy tiến trình bằng `USER nonroot`, cấm `--privileged` và không nhúng Secret vào lớp Image",
        "Dùng lệnh COPY .env vào Dockerfile"
      ],
      "ans": 2,
      "exp": "Container chia sẻ Kernel với Host nên chạy non-root và bỏ capabilities thừa là yêu cầu bắt buộc."
    },
    {
      "id": 30,
      "q": "Nguyên tắc nào bắt buộc tuân thủ khi ghi Nhật ký bảo mật (Security Logging)?",
      "opts": [
        "Ghi rõ cả mật khẩu người dùng và JWT vào tệp log để dễ tra cứu",
        "Lưu log duy nhất trên máy cục bộ cho phép mọi user xóa",
        "Đồng bộ thời gian NTP, che/lọc bỏ hoàn toàn mật khẩu & Token khỏi dòng log, và đẩy về kho Log tập trung chỉ ghi nối tiếp",
        "Tắt hoàn toàn log đăng nhập thất bại"
      ],
      "ans": 2,
      "exp": "Không bao giờ biến tệp log thành nơi làm lộ mật khẩu và khóa phiên."
    },
    {
      "id": 31,
      "q": "Lưu trữ sao lưu bất biến (Immutable Backup / WORM) bảo vệ hệ thống trước mã độc tống tiền (Ransomware) bằng cách nào?",
      "opts": [
        "Tự động tắt tường lửa khi sao lưu",
        "Lưu chung bản sao lưu trên ổ C của máy chủ Web",
        "Khóa cứng bản sao lưu không cho phép sửa đổi hoặc xóa sớm ngay cả khi tài khoản quản trị vận hành bị chiếm quyền",
        "Không cần kiểm thử khôi phục"
      ],
      "ans": 2,
      "exp": "Kết hợp quy tắc 3-2-1-1-0 với Immutable WORM đảm bảo luôn còn bản sao lưu sạch để khôi phục."
    },
    {
      "id": 32,
      "q": "Hai chỉ số RPO = 15 phút và RTO = 2 giờ trong kế hoạch phục hồi thảm họa có nghĩa là gì?",
      "opts": [
        "Sao lưu 2 tháng một lần trong 15 phút",
        "Chấp nhận mất tối đa 15 phút dữ liệu gần nhất và phải khôi phục dịch vụ chạy lại trong vòng tối đa 2 giờ",
        "Mật khẩu hết hạn sau 15 phút",
        "Lưu bản sao lưu trong 2 ngày"
      ],
      "ans": 1,
      "exp": "RPO định hướng tần suất sao lưu/WAL; RTO định hướng kiến trúc dự phòng và quy trình khôi phục."
    },
    {
      "id": 33,
      "q": "Tại Việt Nam, văn bản pháp quy nào quy định chuyên biệt về phân loại và bảo vệ dữ liệu cá nhân cơ bản, dữ liệu cá nhân nhạy cảm (có hiệu lực từ 01/07/2023)?",
      "opts": [
        "Quy chế thi tốt nghiệp nội bộ",
        "Nghị định số 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân (cùng khung Luật ATTT mạng 86/2015/QH13 và Luật An ninh mạng 24/2018/QH14)",
        "Tiêu chuẩn cáp xoắn đôi RJ45",
        "Giấy phép mã nguồn mở MIT"
      ],
      "ans": 1,
      "exp": "Nghị định 13/2023/NĐ-CP quy định rõ quyền chủ thể dữ liệu và trách nhiệm bảo vệ dữ liệu cá nhân, đặc biệt dữ liệu nhạy cảm và dữ liệu trẻ em."
    },
    {
      "id": 34,
      "q": "Kiến trúc an toàn bắt buộc khi tích hợp tính năng AI tạo câu hỏi trắc nghiệm vào nền tảng học tập trực tuyến là gì?",
      "opts": [
        "Nhúng thẳng Gemini/OpenAI API Key vào tệp JS trình duyệt",
        "Cho phép khách ẩn danh gọi không giới hạn lượt tạo đề",
        "Gọi qua Backend / Supabase Edge Function giữ khóa AI bí mật phía máy chủ, xác thực vai trò Giáo viên/Admin, giới hạn Quota và lọc đầu ra",
        "Đưa dữ liệu CCCD học sinh thật lên công cụ AI công cộng"
      ],
      "ans": 2,
      "exp": "Backend Proxy / Edge Function bảo vệ tuyệt đối khóa API trả phí và kiểm soát phân quyền, hạn ngạch."
    },
    {
      "id": 35,
      "q": "Trong hệ thống Kiểm định bảo mật 100 điểm, nếu một hệ thống đạt 90/100 điểm nhưng đang lộ khóa đặc quyền máy chủ hoặc tắt RLS bảng điểm thì phải đánh giá thế nào?",
      "opts": [
        "Cấp chứng nhận an toàn ngay vì 90 điểm đã rất cao",
        "Ẩn cảnh báo lỗi để báo cáo đẹp hơn",
        "Phải phát cảnh báo Đỏ Nghiêm trọng (Critical Blocker) riêng biệt và yêu cầu khắc phục ngay — tuyệt đối không để tổng điểm cao che lấp!",
        "Tự động cộng thêm 10 điểm bù trừ"
      ],
      "ans": 2,
      "exp": "Một lỗ hổng chí mạng duy nhất cũng đủ làm sụp đổ toàn bộ hệ thống dù các tiêu chí khác đạt điểm tối đa."
    }
  ]
};
  g.ISS_GLOSSARY_REF = [
  {
    "en": "Information Systems Security (ISS)",
    "vi": "Bảo mật hệ thống thông tin toàn diện trên cả phần cứng, phần mềm, dữ liệu, mạng, quy trình và con người.",
    "cat": "Kiến trúc"
  },
  {
    "en": "CIA Triad (Confidentiality, Integrity, Availability)",
    "vi": "Ba thuộc tính cốt lõi: Tính bí mật, Tính toàn vẹn và Tính sẵn sàng của thông tin.",
    "cat": "Kiến trúc"
  },
  {
    "en": "Trust Boundary",
    "vi": "Ranh giới tin cậy nơi mức đặc quyền thay đổi, bắt buộc xác thực và kiểm duyệt dữ liệu đi qua.",
    "cat": "Kiến trúc"
  },
  {
    "en": "Defense in Depth",
    "vi": "Chiến lược phòng thủ nhiều lớp độc lập xếp chồng từ mạng, hệ điều hành, ứng dụng tới dữ liệu và sao lưu.",
    "cat": "Kiến trúc"
  },
  {
    "en": "Zero Trust Architecture (NIST SP 800-207)",
    "vi": "Kiến trúc không tin cậy ngầm định theo vị trí mạng, luôn xác minh liên tục mọi truy cập.",
    "cat": "Kiến trúc"
  },
  {
    "en": "Separation of Duties (SoD)",
    "vi": "Phân tách nhiệm vụ giữa vận hành, phê duyệt quyền và kiểm toán độc lập để ngăn lạm quyền.",
    "cat": "Quản trị"
  },
  {
    "en": "Asset Inventory & Classification",
    "vi": "Kiểm kê tài sản thông tin và phân loại mức độ nhạy cảm để áp dụng kiểm soát bảo vệ tương xứng.",
    "cat": "Rủi ro"
  },
  {
    "en": "Inherent Risk vs Residual Risk",
    "vi": "Rủi ro vốn có ban đầu so với Rủi ro còn lại sau khi đã triển khai các biện pháp kiểm soát.",
    "cat": "Rủi ro"
  },
  {
    "en": "Risk Matrix 5x5",
    "vi": "Ma trận định lượng rủi ro theo 5 mức khả năng xảy ra × 5 mức ảnh hưởng (thang 1–25 điểm).",
    "cat": "Rủi ro"
  },
  {
    "en": "Identity and Access Management (IAM)",
    "vi": "Hệ thống quản trị danh tính, xác thực, phân quyền và vòng đời tài khoản tập trung.",
    "cat": "IAM & Auth"
  },
  {
    "en": "Authentication (AuthN) vs Authorization (AuthZ)",
    "vi": "Xác thực danh tính (Bạn là ai?) so với Ủy quyền truy cập (Bạn được phép làm gì?).",
    "cat": "IAM & Auth"
  },
  {
    "en": "RBAC & ABAC",
    "vi": "Phân quyền theo Vai trò chức danh (RBAC) và phân quyền động theo Thuộc tính ngữ cảnh (ABAC).",
    "cat": "IAM & Auth"
  },
  {
    "en": "Principle of Least Privilege (PoLP)",
    "vi": "Nguyên tắc đặc quyền tối thiểu — chỉ cấp quyền vừa đủ nhỏ nhất để thực hiện nhiệm vụ.",
    "cat": "IAM & Auth"
  },
  {
    "en": "Privilege Creep",
    "vi": "Hiện tượng tích tụ quyền vượt mức khi nhân sự đổi vị trí nhưng quyền cũ không bị thu hồi.",
    "cat": "IAM & Auth"
  },
  {
    "en": "Phishing-Resistant MFA (FIDO2 / Passkey)",
    "vi": "Xác thực đa yếu tố gắn mật mã khóa công khai với tên miền gốc, miễn nhiễm trang giả mạo.",
    "cat": "IAM & Auth"
  },
  {
    "en": "Argon2id / bcrypt + Salt",
    "vi": "Thuật toán băm mật khẩu chuyên dụng có Salt ngẫu nhiên chống dò vét cạn và Rainbow Table.",
    "cat": "IAM & Auth"
  },
  {
    "en": "OAuth 2.0 + OIDC + PKCE",
    "vi": "Bộ giao thức chuẩn ủy quyền và liên kết đăng nhập SSO an toàn kèm mã thử thách động PKCE.",
    "cat": "IAM & Auth"
  },
  {
    "en": "OS Hardening & Security Baseline",
    "vi": "Tăng cường cấu hình bảo mật hệ điều hành theo bộ chuẩn tối thiểu (tắt dịch vụ thừa, khóa giao thức cũ).",
    "cat": "Hệ điều hành"
  },
  {
    "en": "Virtualization-Based Security (VBS) & TPM 2.0",
    "vi": "Cô lập vùng nhớ xác thực bằng ảo hóa phần cứng và chip mật mã TPM 2.0 trên Windows 11/Server.",
    "cat": "Hệ điều hành"
  },
  {
    "en": "BitLocker & LUKS Disk Encryption",
    "vi": "Mã hóa toàn bộ phân vùng ổ đĩa bảo vệ dữ liệu lưu trữ khi thiết bị thất lạc hoặc tháo ổ cứng.",
    "cat": "Hệ điều hành"
  },
  {
    "en": "Windows LAPS",
    "vi": "Giải pháp tự động đặt và xoay vòng mật khẩu Local Administrator duy nhất cho từng máy trạm/máy chủ.",
    "cat": "Máy chủ & AD"
  },
  {
    "en": "Linux DAC (chmod/umask) & MAC (SELinux/AppArmor)",
    "vi": "Phân quyền tập tin tùy nghi rwx kết hợp kiểm soát truy cập bắt buộc cấp hạt nhân Linux.",
    "cat": "Hệ điều hành"
  },
  {
    "en": "Active Directory Tier Model (Tier 0/1/2)",
    "vi": "Mô hình phân tầng quản trị ngăn lộ vé xác thực Domain Controller xuống máy chủ thường và máy trạm.",
    "cat": "Máy chủ & AD"
  },
  {
    "en": "Group Managed Service Account (gMSA)",
    "vi": "Tài khoản dịch vụ miền tự động xoay vòng mật khẩu dài 120 ký tự chống tấn công Kerberoasting.",
    "cat": "Máy chủ & AD"
  },
  {
    "en": "Network Segmentation (VLAN) & DMZ",
    "vi": "Phân đoạn mạng theo vùng tin cậy và vùng đệm phi quân sự cô lập máy chủ tiếp xúc Internet.",
    "cat": "Mạng"
  },
  {
    "en": "Stateful Firewall & Implicit Deny",
    "vi": "Tường lửa theo dõi trạng thái phiên kết nối với nguyên tắc chặn mặc định mọi lưu lượng không được cho phép.",
    "cat": "Mạng"
  },
  {
    "en": "Data Loss Prevention (DLP)",
    "vi": "Hệ thống nhận diện nhãn/mẫu dữ liệu nhạy cảm để cảnh báo và chặn hành vi rò rỉ dữ liệu ra ngoài.",
    "cat": "Dữ liệu & Mật mã"
  },
  {
    "en": "Media Sanitization (NIST SP 800-88)",
    "vi": "Làm sạch/tiêu hủy dữ liệu lưu trữ an toàn (Purge / Cryptographic Erase) không thể khôi phục khi thanh lý.",
    "cat": "Dữ liệu & Mật mã"
  },
  {
    "en": "AES-256-GCM (AEAD) & TLS 1.3",
    "vi": "Chuẩn mã hóa xác thực dữ liệu khi lưu trữ và giao thức mã hóa kênh truyền mạng hiện đại.",
    "cat": "Dữ liệu & Mật mã"
  },
  {
    "en": "PKI, X.509 Certificate & KMS/HSM",
    "vi": "Hạ tầng khóa công khai, chứng chỉ số xác thực máy chủ và hệ thống quản lý vòng đời khóa mật mã.",
    "cat": "Dữ liệu & Mật mã"
  },
  {
    "en": "PostgreSQL pg_hba.conf & SCRAM-SHA-256",
    "vi": "Kiểm soát xác thực máy khách CSDL theo TLS, CIDR nguồn và thuật toán mật khẩu an toàn.",
    "cat": "CSDL & Supabase"
  },
  {
    "en": "Row Level Security (RLS — USING & WITH CHECK)",
    "vi": "Cơ chế cưỡng chế phân quyền tới từng bản ghi ngay trong nhân PostgreSQL và Supabase.",
    "cat": "CSDL & Supabase"
  },
  {
    "en": "Supabase anon Key vs service_role Key",
    "vi": "Khóa công khai trình duyệt chịu sự kiểm soát của RLS so với siêu khóa máy chủ bỏ qua toàn bộ RLS.",
    "cat": "CSDL & Supabase"
  },
  {
    "en": "Prepared Statements (Parameterized Queries)",
    "vi": "Truy vấn tham số hóa tách biệt mã lệnh SQL và dữ liệu giúp triệt tiêu lỗ hổng SQL Injection.",
    "cat": "Web & API"
  },
  {
    "en": "Content Security Policy (CSP) & Output Encoding",
    "vi": "Mã hóa đầu ra theo ngữ cảnh kết hợp chính sách trình duyệt chặn thực thi mã độc XSS.",
    "cat": "Web & API"
  },
  {
    "en": "BOLA (Broken Object Level Authorization)",
    "vi": "Rủi ro số 1 OWASP API Top 10 khi API không kiểm tra quyền sở hữu trên từng ID bản ghi.",
    "cat": "Web & API"
  },
  {
    "en": "Secret Manager & Key Revocation",
    "vi": "Lưu trữ bí mật tập trung phía máy chủ và quy trình thu hồi/xoay vòng khóa tức thì khi nghi ngờ lộ.",
    "cat": "DevSecOps & Cloud"
  },
  {
    "en": "SAST, DAST, SCA & SBOM",
    "vi": "Tổ hợp kiểm tra mã tĩnh, kiểm thử động, quét lỗ hổng thư viện phụ thuộc và bản kê thành phần phần mềm.",
    "cat": "DevSecOps & Cloud"
  },
  {
    "en": "Shared Responsibility Model & CSPM",
    "vi": "Mô hình phân định trách nhiệm bảo mật đám mây và công cụ giám sát cấu hình đám mây liên tục.",
    "cat": "DevSecOps & Cloud"
  },
  {
    "en": "Immutable Backup (3-2-1-1-0) & RPO / RTO",
    "vi": "Chiến lược sao lưu bất biến chống Ransomware cùng hai chỉ số mục tiêu điểm và thời gian khôi phục.",
    "cat": "Sao lưu & Tuân thủ"
  },
  {
    "en": "ISO/IEC 27001:2022, NIST CSF 2.0 & CIS Controls v8.1",
    "vi": "Ba bộ khung tiêu chuẩn và kiểm soát quản trị an toàn hệ thống thông tin hàng đầu thế giới.",
    "cat": "Sao lưu & Tuân thủ"
  },
  {
    "en": "Nghị định 13/2023/NĐ-CP & Luật ATTT mạng 86/2015/QH13",
    "vi": "Khung pháp lý Việt Nam về bảo vệ dữ liệu cá nhân và bảo đảm an toàn hệ thống thông tin theo 5 cấp độ.",
    "cat": "Pháp luật & AI"
  },
  {
    "en": "Prompt Injection Defense & Server-Side AI Proxy",
    "vi": "Bảo vệ ứng dụng tích hợp AI bằng hàm proxy máy chủ giữ khóa bí mật, kiểm soát hạn ngạch và tách dữ liệu không tin cậy.",
    "cat": "Pháp luật & AI"
  }
];
  g.ISS_STANDARDS_REF = [
  {
    "code": "ISO/IEC 27001:2022 & 27002:2022",
    "org": "ISO / IEC (Cập nhật 10/2022)",
    "scope": "Yêu cầu Hệ thống Quản lý An toàn Thông tin (ISMS) và 93 biện pháp kiểm soát thuộc 4 nhóm (Tổ chức, Con người, Vật lý, Công nghệ)."
  },
  {
    "code": "NIST CSF 2.0 (CSWP 29)",
    "org": "NIST Hoa Kỳ (Cập nhật 02/2024)",
    "scope": "Khung quản trị rủi ro an ninh mạng với 6 chức năng: Govern, Identify, Protect, Detect, Respond, Recover."
  },
  {
    "code": "NIST SP 800-53 Rev. 5 & SP 800-207",
    "org": "NIST Hoa Kỳ",
    "scope": "Danh mục kiểm soát an toàn & quyền riêng tư cho hệ thống thông tin và Kiến trúc Zero Trust."
  },
  {
    "code": "NIST SP 800-63B & SP 800-88 Rev. 1",
    "org": "NIST Hoa Kỳ",
    "scope": "Tiêu chuẩn xác thực số, mật khẩu/MFA hiện đại và quy trình làm sạch/tiêu hủy phương tiện lưu trữ."
  },
  {
    "code": "CIS Critical Security Controls v8.1 & Benchmarks",
    "org": "Center for Internet Security (2024)",
    "scope": "18 nhóm kiểm soát phòng thủ ưu tiên (IG1/IG2/IG3) và hướng dẫn hardening chi tiết cho Windows, Linux, DB, Docker, K8s, Cloud."
  },
  {
    "code": "OWASP Top 10:2021, API Top 10:2023 & LLM Top 10:2025",
    "org": "OWASP Foundation",
    "scope": "Chuẩn tham chiếu rủi ro và phòng thủ cho Ứng dụng Web, REST API và Hệ thống tích hợp Trí tuệ nhân tạo / LLM."
  },
  {
    "code": "Microsoft Learn — Windows & Active Directory Security",
    "org": "Microsoft Official Docs",
    "scope": "Security Baselines cho Windows 11, Windows Server 2022/2025, Windows LAPS, BitLocker, Hyper-V và AD Enterprise Access Model."
  },
  {
    "code": "PostgreSQL 16/17 & Supabase Official Security Docs",
    "org": "PostgreSQL Global Dev Group & Supabase",
    "scope": "Xác thực SCRAM-SHA-256, pg_hba.conf, phân quyền GRANT/REVOKE, Row Level Security (RLS), Data API, Storage và Edge Function Secrets."
  },
  {
    "code": "GitHub Security & Supply Chain Docs",
    "org": "GitHub / OpenSSF",
    "scope": "Secret Scanning, Push Protection, Dependabot SCA, SBOM và bảo mật đường ống CI/CD OIDC."
  },
  {
    "code": "CISA Cybersecurity & Cloud Reference Guides",
    "org": "CISA",
    "scope": "Phân đoạn mạng, Phishing-resistant MFA, bảo vệ K-12/Trường học, phòng chống Ransomware (Sao lưu 3-2-1) và bảo mật đám mây."
  },
  {
    "code": "Luật ATTT mạng số 86/2015/QH13 & Nghị định 85/2016/NĐ-CP",
    "org": "Quốc hội & Chính phủ Việt Nam",
    "scope": "Quy định về an toàn thông tin mạng và bảo đảm an toàn hệ thống thông tin theo 5 cấp độ (kèm Thông tư 12/2022/TT-BTTTT)."
  },
  {
    "code": "Luật An ninh mạng số 24/2018/QH14 & Nghị định 13/2023/NĐ-CP",
    "org": "Quốc hội & Chính phủ Việt Nam (NĐ 13 hiệu lực 01/07/2023)",
    "scope": "Bảo vệ an ninh mạng, các hành vi nghiêm cấm trên không gian mạng và quy định bảo vệ dữ liệu cá nhân cơ bản, nhạy cảm & dữ liệu trẻ em."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
