/* Học viện CodeHub — Cybersecurity Curriculum (CYBER_CHAPTERS_P2) */
(function(g){
  g.CYBER_CHAPTERS_P2 = [
  {
    "id": 6,
    "title": "CHƯƠNG 6. MẬT MÃ HỌC",
    "desc": "Lịch sử mật mã, AES đối xứng, RSA bất đối xứng, hàm băm SHA-256, chữ ký số và toàn vẹn dữ liệu.",
    "lessons": [
      {
        "id": 21,
        "title": "Bài 21. Tổng quan về mật mã học",
        "simId": "cy-sim-symmetric",
        "labModule": "crypto",
        "domain": "app_data",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Tổng quan về mật mã học.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Tổng quan về mật mã học trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mật mã học (Cryptography) là khoa học biến đổi dữ liệu bản rõ (Plaintext) thành bản mã (Ciphertext) nhằm bảo vệ tính bí mật, toàn vẹn và xác thực thông tin.",
          "Các phương pháp cổ điển như Caesar Cipher (dịch vòng bảng chữ cái) và Vigenère Cipher có ý nghĩa quan trọng trong lịch sử giảng dạy, nhưng hoàn toàn KHÔNG an toàn cho dữ liệu hiện đại vì dễ bị phá bằng phân tích tần suất.",
          "Mật mã hiện đại tuân theo nguyên lý Kerckhoffs: độ an toàn phải nằm ở bí mật của khóa (Key), không dựa vào việc giấu kín thuật toán — vì vậy các chuẩn công khai được kiểm định toàn cầu (AES, RSA, ECDSA, SHA-256) luôn là lựa chọn tin cậy."
        ],
        "glossary": [
          {
            "en": "Plaintext / Ciphertext",
            "vi": "Bản rõ (dữ liệu gốc) và Bản mã (dữ liệu đã mã hóa)"
          },
          {
            "en": "Cryptographic Key",
            "vi": "Khóa mật mã kiểm soát quá trình mã hóa và giải mã"
          },
          {
            "en": "Kerckhoffs's Principle",
            "vi": "Nguyên lý bảo mật nằm ở bí mật khóa chứ không ở việc giấu thuật toán"
          },
          {
            "en": "Caesar / Vigenère Cipher",
            "vi": "Mật mã thay thế cổ điển chỉ dùng giảng dạy lịch sử, không dùng thực tế"
          }
        ],
        "diagram": {
          "title": "Sơ đồ Quá trình Mã hóa & Giải mã",
          "nodes": [
            "Bản rõ (Plaintext)",
            "Thuật toán + Khóa (Key)",
            "Bản mã (Ciphertext)",
            "Giải mã → Bản rõ"
          ]
        },
        "visualGuide": "Mở phân hệ \"crypto\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "So sánh khi đổi chữ \"CODEHUB\" bằng Caesar dịch 3 bước ra \"FRGHKXE\" (chỉ mang tính minh họa lịch sử) với bản mã AES-256-GCM hiện đại không có mẫu lặp.",
        "threatAnalysis": "Tự chế thuật toán mã hóa riêng (Homegrown Crypto) hoặc dùng mật mã cổ điển/lỗi thời (DES, RC4, MD5) cho dữ liệu nhạy cảm.",
        "mitigations": [
          "Chỉ sử dụng thuật toán chuẩn đã được cộng đồng quốc tế kiểm chứng (AES-GCM, ChaCha20, RSA-2048+, ECDSA, SHA-256+).",
          "Quản lý vòng đời khóa an toàn, sinh khóa bằng bộ sinh số ngẫu nhiên mật mã (CSPRNG)."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Cryptography Lab, thử Caesar Cipher và Vigenère Cipher với chuỗi văn bản mẫu và đọc rõ cảnh báo lịch sử."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Giải thích vì sao không bao giờ nên tự thiết kế thuật toán mã hóa mới thay cho chuẩn NIST trong ứng dụng thực tế."
        },
        "incidentCase": "Phát hiện ứng dụng cũ lưu thông tin bằng mã hóa dịch ký tự tự viết → Lập kế hoạch nâng cấp sang AES-256-GCM sử dụng thư viện chuẩn.",
        "quiz": [
          {
            "q": "Trong nội dung \"Tổng quan về mật mã học\", thuật ngữ \"Plaintext / Ciphertext\" được hiểu chính xác là gì?",
            "opts": [
              "Bản rõ (dữ liệu gốc) và Bản mã (dữ liệu đã mã hóa)",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Plaintext / Ciphertext\" mang nghĩa \"Bản rõ (dữ liệu gốc) và Bản mã (dữ liệu đã mã hóa)\" — khái niệm nền tảng của Tổng quan về mật mã học."
          },
          {
            "q": "Khái niệm \"Cryptographic Key\" trong Tổng quan về mật mã học dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Khóa mật mã kiểm soát quá trình mã hóa và giải mã",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Cryptographic Key\" là \"Khóa mật mã kiểm soát quá trình mã hóa và giải mã\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Tổng quan về mật mã học\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Tự chế thuật toán mã hóa riêng (Homegrown Crypto) hoặc dùng mật mã cổ điển/lỗi thời (DES, RC4, MD5) cho dữ liệu nhạy cảm.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Tự chế thuật toán mã hóa riêng (Homegrown Crypto) hoặc dùng mật mã cổ điển/lỗi thời (DES, RC4, MD5) cho dữ liệu nhạy cảm.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Tổng quan về mật mã học\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Chỉ sử dụng thuật toán chuẩn đã được cộng đồng quốc tế kiểm chứng (AES-GCM, ChaCha20, RSA-2048+, ECDSA, SHA-256+)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Chỉ sử dụng thuật toán chuẩn đã được cộng đồng quốc tế kiểm chứng (AES-GCM, ChaCha20, RSA-2048+, ECDSA, SHA-256+).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Tổng quan về mật mã học\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Tổng quan về mật mã học\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Tổng quan về mật mã học\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST Cryptographic Standards and Guidelines",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST Cryptographic Standards and Guidelines."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Tổng quan về mật mã học\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Tổng quan về mật mã học\" (Câu 9)?",
            "opts": [
              "Mật mã học (Cryptography) là khoa học biến đổi dữ liệu bản rõ (Plaintext) thành bản mã (Ciphertext) nhằm bảo vệ tính bí mật, toàn vẹn và xác thực thông tin.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mật mã học (Cryptography) là khoa học biến đổi dữ liệu bản rõ (Plaintext) thành bản mã (Ciphertext) nhằm bảo vệ tính bí mật, toàn vẹn và xác thực thông tin."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Tổng quan về mật mã học\" (Câu 10)?",
            "opts": [
              "Các phương pháp cổ điển như Caesar Cipher (dịch vòng bảng chữ cái) và Vigenère Cipher có ý nghĩa quan trọng trong lịch sử giảng dạy, nhưng hoàn toàn KHÔNG an toàn cho dữ liệu hiện đại vì dễ bị phá bằng phân tích tần suất.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các phương pháp cổ điển như Caesar Cipher (dịch vòng bảng chữ cái) và Vigenère Cipher có ý nghĩa quan trọng trong lịch sử giảng dạy, nhưng hoàn toàn KHÔNG an toàn cho dữ liệu hiện đại vì dễ bị phá bằng phân tích tần suất."
          }
        ],
        "summary": "Mật mã học hiện đại bảo vệ dữ liệu nhờ thuật toán chuẩn hóa công khai kết hợp khóa bí mật sinh ngẫu nhiên an toàn.",
        "references": [
          "NIST Cryptographic Standards and Guidelines",
          "OWASP Cryptographic Storage Cheat Sheet"
        ]
      },
      {
        "id": 22,
        "title": "Bài 22. Mã hóa đối xứng và AES",
        "simId": "cy-sim-symmetric",
        "labModule": "crypto",
        "domain": "app_data",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Mã hóa đối xứng và AES.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Mã hóa đối xứng và AES trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mã hóa đối xứng (Symmetric Encryption) dùng cùng một khóa bí mật cho cả hai chiều mã hóa và giải mã. Ưu điểm lớn nhất là tốc độ xử lý cực nhanh, rất phù hợp mã hóa tệp lớn, ổ đĩa và lưu lượng truyền tải sau khi đã thống nhất khóa phiên.",
          "AES (Advanced Encryption Standard — FIPS 197) là chuẩn mã hóa đối xứng phổ biến toàn cầu với độ dài khóa 128, 192 hoặc 256 bit. Chế độ AES-GCM (Galois/Counter Mode) cung cấp đồng thời tính bí mật và xác thực toàn vẹn (AEAD).",
          "Thách thức lớn nhất của mã hóa đối xứng là bài toán trao đổi khóa an toàn giữa hai bên ở xa nhau — vấn đề này được giải quyết khi kết hợp với mã hóa bất đối xứng (mã hóa lai)."
        ],
        "glossary": [
          {
            "en": "Symmetric Encryption",
            "vi": "Mã hóa đối xứng — dùng chung 1 khóa bí mật để mã hóa và giải mã"
          },
          {
            "en": "AES-GCM",
            "vi": "Chuẩn mã hóa nâng cao chế độ GCM vừa mã hóa vừa xác thực toàn vẹn"
          },
          {
            "en": "IV / Nonce",
            "vi": "Giá trị khởi tạo duy nhất giúp cùng 1 bản rõ tạo ra bản mã khác nhau"
          },
          {
            "en": "AEAD",
            "vi": "Mã hóa có xác thực kèm dữ liệu liên kết (Authenticated Encryption with Associated Data)"
          }
        ],
        "diagram": {
          "title": "Hoạt động của AES-GCM với Nonce duy nhất",
          "nodes": [
            "Bản rõ + Khóa AES + Nonce",
            "AES-GCM Encrypt",
            "Bản mã + Auth Tag",
            "Giải mã & Kiểm tra Tag"
          ]
        },
        "visualGuide": "Mở phân hệ \"crypto\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "BitLocker trên Windows 11/Server mã hóa toàn bộ ổ đĩa bằng AES, bảo vệ dữ liệu nếu máy tính xách tay bị thất lạc.",
        "threatAnalysis": "Tái sử dụng cùng một Nonce/IV với cùng khóa AES-GCM hoặc dùng chế độ ECB (để lộ mẫu lặp dữ liệu) làm suy giảm nghiêm trọng độ an toàn.",
        "mitigations": [
          "Luôn dùng chế độ AEAD như AES-256-GCM và sinh Nonce ngẫu nhiên mới cho mỗi lần mã hóa.",
          "Không lưu khóa mã hóa chung vị trí với dữ liệu đã mã hóa."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Sử dụng công cụ AES-GCM (Web Crypto API) trong Cryptography Lab để mã hóa và giải mã đoạn văn bản mẫu."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Quan sát bản mã thay đổi hoàn toàn khi mã hóa cùng một chuỗi 2 lần nhờ Nonce ngẫu nhiên mới."
        },
        "incidentCase": "Tệp cấu hình bị lộ khóa AES dùng chung trong kho mã nguồn → Thu hồi khóa cũ, sinh khóa mới, mã hóa lại dữ liệu và chuyển khóa sang trình quản lý bí mật.",
        "quiz": [
          {
            "q": "Trong nội dung \"Mã hóa đối xứng và AES\", thuật ngữ \"Symmetric Encryption\" được hiểu chính xác là gì?",
            "opts": [
              "Mã hóa đối xứng — dùng chung 1 khóa bí mật để mã hóa và giải mã",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Symmetric Encryption\" mang nghĩa \"Mã hóa đối xứng — dùng chung 1 khóa bí mật để mã hóa và giải mã\" — khái niệm nền tảng của Mã hóa đối xứng và AES."
          },
          {
            "q": "Khái niệm \"AES-GCM\" trong Mã hóa đối xứng và AES dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Chuẩn mã hóa nâng cao chế độ GCM vừa mã hóa vừa xác thực toàn vẹn",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"AES-GCM\" là \"Chuẩn mã hóa nâng cao chế độ GCM vừa mã hóa vừa xác thực toàn vẹn\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Mã hóa đối xứng và AES\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Tái sử dụng cùng một Nonce/IV với cùng khóa AES-GCM hoặc dùng chế độ ECB (để lộ mẫu lặp dữ liệu) làm suy giảm nghiêm trọng độ an toàn.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Tái sử dụng cùng một Nonce/IV với cùng khóa AES-GCM hoặc dùng chế độ ECB (để lộ mẫu lặp dữ liệu) làm suy giảm nghiêm trọng độ an toàn.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Mã hóa đối xứng và AES\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Luôn dùng chế độ AEAD như AES-256-GCM và sinh Nonce ngẫu nhiên mới cho mỗi lần mã hóa."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Luôn dùng chế độ AEAD như AES-256-GCM và sinh Nonce ngẫu nhiên mới cho mỗi lần mã hóa.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Mã hóa đối xứng và AES\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Mã hóa đối xứng và AES\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Mã hóa đối xứng và AES\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST FIPS 197 (AES)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST FIPS 197 (AES)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Mã hóa đối xứng và AES\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mã hóa đối xứng và AES\" (Câu 9)?",
            "opts": [
              "Mã hóa đối xứng (Symmetric Encryption) dùng cùng một khóa bí mật cho cả hai chiều mã hóa và giải mã. Ưu điểm lớn nhất là tốc độ xử lý cực nhanh, rất phù hợp mã hóa tệp lớn, ổ đĩa và lưu lượng truyền tải sau khi đã thống nhất khóa phiên.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mã hóa đối xứng (Symmetric Encryption) dùng cùng một khóa bí mật cho cả hai chiều mã hóa và giải mã. Ưu điểm lớn nhất là tốc độ xử lý cực nhanh, rất phù hợp mã hóa tệp lớn, ổ đĩa và lưu lượng truyền tải sau khi đã thống nhất khóa phiên."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mã hóa đối xứng và AES\" (Câu 10)?",
            "opts": [
              "AES (Advanced Encryption Standard — FIPS 197) là chuẩn mã hóa đối xứng phổ biến toàn cầu với độ dài khóa 128, 192 hoặc 256 bit. Chế độ AES-GCM (Galois/Counter Mode) cung cấp đồng thời tính bí mật và xác thực toàn vẹn (AEAD).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: AES (Advanced Encryption Standard — FIPS 197) là chuẩn mã hóa đối xứng phổ biến toàn cầu với độ dài khóa 128, 192 hoặc 256 bit. Chế độ AES-GCM (Galois/Counter Mode) cung cấp đồng thời tính bí mật và xác thực toàn vẹn (AEAD)."
          }
        ],
        "summary": "AES-GCM là trụ cột mã hóa dữ liệu tốc độ cao với điều kiện quản lý khóa chặt chẽ và luôn dùng Nonce duy nhất.",
        "references": [
          "NIST FIPS 197 (AES)",
          "NIST SP 800-38D (GCM Mode)",
          "MDN Web Docs – Web Crypto API"
        ]
      },
      {
        "id": 23,
        "title": "Bài 23. Mã hóa bất đối xứng và RSA",
        "simId": "cy-sim-asymmetric",
        "labModule": "crypto",
        "domain": "app_data",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Mã hóa bất đối xứng và RSA.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Mã hóa bất đối xứng và RSA trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mã hóa bất đối xứng (Asymmetric / Public-Key Cryptography) sử dụng một cặp khóa liên kết toán học: Khóa công khai (Public Key — chia sẻ rộng rãi) và Khóa riêng tư (Private Key — giữ bí mật tuyệt đối).",
          "Dữ liệu mã hóa bằng Public Key chỉ giải mã được bằng Private Key tương ứng, giúp giải quyết triệt để bài toán trao đổi khóa qua mạng không tin cậy. RSA dựa trên độ khó phân tích thừa số nguyên tố lớn; ECC (Elliptic Curve) cho độ bảo mật tương đương với kích thước khóa nhỏ gọn hơn.",
          "Trong thực tế (như TLS/HTTPS), người ta dùng Mã hóa lai (Hybrid Encryption): dùng bất đối xứng (ECDHE/RSA) để trao đổi khóa phiên an toàn, sau đó dùng đối xứng (AES-GCM) để mã hóa toàn bộ dữ liệu tốc độ cao."
        ],
        "glossary": [
          {
            "en": "Public Key / Private Key",
            "vi": "Cặp khóa công khai (chia sẻ) và khóa riêng tư (giữ bí mật tuyệt đối)"
          },
          {
            "en": "RSA",
            "vi": "Thuật toán mã hóa khóa công khai dựa trên bài toán số nguyên tố lớn"
          },
          {
            "en": "ECC (Elliptic Curve Cryptography)",
            "vi": "Mật mã đường cong elliptic gọn nhẹ, hiệu năng cao"
          },
          {
            "en": "Hybrid Encryption",
            "vi": "Kết hợp bất đối xứng (trao đổi khóa) và đối xứng (mã hóa dữ liệu)"
          }
        ],
        "diagram": {
          "title": "Trao đổi An toàn bằng Cặp khóa Công khai – Riêng tư",
          "nodes": [
            "Người gửi lấy Public Key",
            "Mã hóa khóa phiên",
            "Truyền qua mạng công cộng",
            "Người nhận giải bằng Private Key"
          ]
        },
        "visualGuide": "Mở phân hệ \"crypto\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Khi kết nối SSH tới máy chủ Linux hoặc truy cập HTTPS, cặp khóa công khai/riêng tư giúp xác thực máy chủ và thiết lập khóa phiên mà không gửi mật khẩu qua mạng.",
        "threatAnalysis": "Để lộ Private Key (ví dụ đẩy tệp `.pem` hoặc `.key` lên kho mã nguồn công khai) làm mất hoàn toàn bảo mật của cặp khóa đó.",
        "mitigations": [
          "Sử dụng độ dài khóa chuẩn hiện đại (RSA ≥ 2048-bit hoặc ECC P-256/Ed25519).",
          "Bảo vệ Private Key bằng quyền truy cập tối thiểu, mật khẩu bảo vệ khóa hoặc module HSM."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm minh họa nguyên lý RSA (p, q, n, e, d với số nhỏ giáo dục) trong Cryptography Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Giải thích vì sao HTTPS sử dụng Mã hóa lai (Hybrid) thay vì dùng thuần RSA để mã hóa toàn bộ video/tệp tải về."
        },
        "incidentCase": "Phát hiện tệp Private Key chứng chỉ web bị sao chép nhầm sang thư mục công khai → Thu hồi ngay chứng chỉ cũ (Revoke), tạo cặp khóa mới và cài đặt lại.",
        "quiz": [
          {
            "q": "Trong nội dung \"Mã hóa bất đối xứng và RSA\", thuật ngữ \"Public Key / Private Key\" được hiểu chính xác là gì?",
            "opts": [
              "Cặp khóa công khai (chia sẻ) và khóa riêng tư (giữ bí mật tuyệt đối)",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Public Key / Private Key\" mang nghĩa \"Cặp khóa công khai (chia sẻ) và khóa riêng tư (giữ bí mật tuyệt đối)\" — khái niệm nền tảng của Mã hóa bất đối xứng và RSA."
          },
          {
            "q": "Khái niệm \"RSA\" trong Mã hóa bất đối xứng và RSA dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Thuật toán mã hóa khóa công khai dựa trên bài toán số nguyên tố lớn",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"RSA\" là \"Thuật toán mã hóa khóa công khai dựa trên bài toán số nguyên tố lớn\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Mã hóa bất đối xứng và RSA\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Để lộ Private Key (ví dụ đẩy tệp `.pem` hoặc `.key` lên kho mã nguồn công khai) làm mất hoàn toàn bảo mật của cặp khóa đó.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Để lộ Private Key (ví dụ đẩy tệp `.pem` hoặc `.key` lên kho mã nguồn công khai) làm mất hoàn toàn bảo mật của cặp khóa đó.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Mã hóa bất đối xứng và RSA\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Sử dụng độ dài khóa chuẩn hiện đại (RSA ≥ 2048-bit hoặc ECC P-256/Ed25519)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Sử dụng độ dài khóa chuẩn hiện đại (RSA ≥ 2048-bit hoặc ECC P-256/Ed25519).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Mã hóa bất đối xứng và RSA\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Mã hóa bất đối xứng và RSA\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Mã hóa bất đối xứng và RSA\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-56B Rev. 2",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-56B Rev. 2."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Mã hóa bất đối xứng và RSA\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mã hóa bất đối xứng và RSA\" (Câu 9)?",
            "opts": [
              "Mã hóa bất đối xứng (Asymmetric / Public-Key Cryptography) sử dụng một cặp khóa liên kết toán học: Khóa công khai (Public Key — chia sẻ rộng rãi) và Khóa riêng tư (Private Key — giữ bí mật tuyệt đối).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mã hóa bất đối xứng (Asymmetric / Public-Key Cryptography) sử dụng một cặp khóa liên kết toán học: Khóa công khai (Public Key — chia sẻ rộng rãi) và Khóa riêng tư (Private Key — giữ bí mật tuyệt đối)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mã hóa bất đối xứng và RSA\" (Câu 10)?",
            "opts": [
              "Dữ liệu mã hóa bằng Public Key chỉ giải mã được bằng Private Key tương ứng, giúp giải quyết triệt để bài toán trao đổi khóa qua mạng không tin cậy. RSA dựa trên độ khó phân tích thừa số nguyên tố lớn; ECC (Elliptic Curve) cho độ bảo mật tương đương với kích thước khóa nhỏ gọn hơn.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Dữ liệu mã hóa bằng Public Key chỉ giải mã được bằng Private Key tương ứng, giúp giải quyết triệt để bài toán trao đổi khóa qua mạng không tin cậy. RSA dựa trên độ khó phân tích thừa số nguyên tố lớn; ECC (Elliptic Curve) cho độ bảo mật tương đương với kích thước khóa nhỏ gọn hơn."
          }
        ],
        "summary": "Mật mã bất đối xứng (RSA, ECC) giải quyết bài toán trao đổi khóa và xác thực danh tính, tạo nền móng cho HTTPS, SSH và chữ ký số.",
        "references": [
          "NIST SP 800-56B Rev. 2",
          "RFC 8017 (PKCS #1: RSA Cryptography Specifications)"
        ]
      },
      {
        "id": 24,
        "title": "Bài 24. Hàm băm, chữ ký số và kiểm tra tính toàn vẹn",
        "simId": "cy-sim-hash",
        "labModule": "crypto",
        "domain": "app_data",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Hàm băm, chữ ký số và kiểm tra tính toàn vẹn.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Hàm băm, chữ ký số và kiểm tra tính toàn vẹn trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Hàm băm mật mã (Cryptographic Hash Function như SHA-256, SHA-3) biến dữ liệu đầu vào bất kỳ kích thước nào thành một chuỗi độ dài cố định (256 bit = 64 ký tự hex). Hàm băm có 3 tính chất cốt lõi: một chiều (không giải ngược ra gốc), kháng va chạm và hiệu ứng tuyết lở (sửa 1 ký tự làm đổi hoàn toàn giá trị băm).",
          "Chữ ký số (Digital Signature) tạo ra bằng cách băm văn bản rồi dùng Private Key của người ký để ký lên giá trị băm đó. Người nhận dùng Public Key của người ký để kiểm tra, bảo đảm đồng thời Integrity (toàn vẹn), Authentication (đúng người gửi) và Non-repudiation (chống chối bỏ).",
          "Các hàm băm cũ như MD5 và SHA-1 đã có va chạm nên không còn dùng cho chữ ký số hay bảo vệ toàn vẹn bảo mật."
        ],
        "glossary": [
          {
            "en": "SHA-256",
            "vi": "Hàm băm chuẩn tạo dấu vân tay dữ liệu dài 256 bit (64 ký tự hex)"
          },
          {
            "en": "Avalanche Effect",
            "vi": "Hiệu ứng tuyết lở — thay đổi nhỏ ở đầu vào làm biến đổi hoàn toàn đầu ra băm"
          },
          {
            "en": "Digital Signature",
            "vi": "Chữ ký số xác thực nguồn gốc và toàn vẹn của văn bản/phần mềm"
          },
          {
            "en": "Checksum / File Integrity",
            "vi": "Kiểm tra mã băm để xác minh tệp tải về không bị sửa đổi"
          }
        ],
        "diagram": {
          "title": "Quy trình Tạo và Xác minh Chữ ký số",
          "nodes": [
            "Tài liệu gốc → SHA-256",
            "Ký Hash bằng Private Key",
            "Gửi Tài liệu + Chữ ký",
            "Xác minh bằng Public Key & So khớp Hash"
          ]
        },
        "visualGuide": "Mở phân hệ \"crypto\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Trước khi cài bộ cài phần mềm, kỹ sư hệ thống đối chiếu mã SHA-256 của tệp tải về với mã SHA-256 công bố trên trang chủ nhà phát hành.",
        "threatAnalysis": "Bỏ qua bước kiểm tra toàn vẹn tệp hoặc tiếp tục sử dụng MD5/SHA-1 khiến hệ thống không phát hiện được tệp bị chỉnh sửa trên đường truyền.",
        "mitigations": [
          "Sử dụng SHA-256 hoặc SHA-384/SHA-512 cho kiểm tra toàn vẹn tệp và chữ ký số.",
          "Bật xác minh chữ ký số (Code Signing) cho tệp thực thi, driver và script quản trị."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở SHA-256 Hash Calculator trong Cryptography Lab, nhập một câu mẫu rồi sửa đúng 1 dấu chấm để quan sát hiệu ứng tuyết lở."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Dùng File Integrity Checker (xử lý 100% cục bộ trong trình duyệt) kiểm tra mã SHA-256 của một tệp văn bản thử nghiệm trước và sau khi sửa."
        },
        "incidentCase": "Mã SHA-256 của tệp cài đặt không khớp giá trị công bố → Hủy cài đặt ngay, xóa tệp và tải lại từ nguồn chính thức có HTTPS.",
        "quiz": [
          {
            "q": "Trong nội dung \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\", thuật ngữ \"SHA-256\" được hiểu chính xác là gì?",
            "opts": [
              "Hàm băm chuẩn tạo dấu vân tay dữ liệu dài 256 bit (64 ký tự hex)",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"SHA-256\" mang nghĩa \"Hàm băm chuẩn tạo dấu vân tay dữ liệu dài 256 bit (64 ký tự hex)\" — khái niệm nền tảng của Hàm băm, chữ ký số và kiểm tra tính toàn vẹn."
          },
          {
            "q": "Khái niệm \"Avalanche Effect\" trong Hàm băm, chữ ký số và kiểm tra tính toàn vẹn dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Hiệu ứng tuyết lở — thay đổi nhỏ ở đầu vào làm biến đổi hoàn toàn đầu ra băm",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Avalanche Effect\" là \"Hiệu ứng tuyết lở — thay đổi nhỏ ở đầu vào làm biến đổi hoàn toàn đầu ra băm\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Bỏ qua bước kiểm tra toàn vẹn tệp hoặc tiếp tục sử dụng MD5/SHA-1 khiến hệ thống không phát hiện được tệp bị chỉnh sửa trên đường truyền.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Bỏ qua bước kiểm tra toàn vẹn tệp hoặc tiếp tục sử dụng MD5/SHA-1 khiến hệ thống không phát hiện được tệp bị chỉnh sửa trên đường truyền.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Sử dụng SHA-256 hoặc SHA-384/SHA-512 cho kiểm tra toàn vẹn tệp và chữ ký số."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Sử dụng SHA-256 hoặc SHA-384/SHA-512 cho kiểm tra toàn vẹn tệp và chữ ký số.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST FIPS 180-4 (Secure Hash Standard – SHA-256)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST FIPS 180-4 (Secure Hash Standard – SHA-256)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\" (Câu 9)?",
            "opts": [
              "Hàm băm mật mã (Cryptographic Hash Function như SHA-256, SHA-3) biến dữ liệu đầu vào bất kỳ kích thước nào thành một chuỗi độ dài cố định (256 bit = 64 ký tự hex). Hàm băm có 3 tính chất cốt lõi: một chiều (không giải ngược ra gốc), kháng va chạm và hiệu ứng tuyết lở (sửa 1 ký tự làm đổi hoàn toàn giá trị băm).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Hàm băm mật mã (Cryptographic Hash Function như SHA-256, SHA-3) biến dữ liệu đầu vào bất kỳ kích thước nào thành một chuỗi độ dài cố định (256 bit = 64 ký tự hex). Hàm băm có 3 tính chất cốt lõi: một chiều (không giải ngược ra gốc), kháng va chạm và hiệu ứng tuyết lở (sửa 1 ký tự làm đổi hoàn toàn giá trị băm)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\" (Câu 10)?",
            "opts": [
              "Chữ ký số (Digital Signature) tạo ra bằng cách băm văn bản rồi dùng Private Key của người ký để ký lên giá trị băm đó. Người nhận dùng Public Key của người ký để kiểm tra, bảo đảm đồng thời Integrity (toàn vẹn), Authentication (đúng người gửi) và Non-repudiation (chống chối bỏ).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Chữ ký số (Digital Signature) tạo ra bằng cách băm văn bản rồi dùng Private Key của người ký để ký lên giá trị băm đó. Người nhận dùng Public Key của người ký để kiểm tra, bảo đảm đồng thời Integrity (toàn vẹn), Authentication (đúng người gửi) và Non-repudiation (chống chối bỏ)."
          }
        ],
        "summary": "SHA-256 và chữ ký số là công cụ cốt lõi bảo vệ tính toàn vẹn (Integrity) và chống chối bỏ trong thế giới số.",
        "references": [
          "NIST FIPS 180-4 (Secure Hash Standard – SHA-256)",
          "NIST FIPS 186-5 (Digital Signature Standard)"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 6 – CHƯƠNG 6. MẬT MÃ HỌC",
      "questions": [
        {
          "q": "[Chương 6 — Bài 21. Tổng quan về mật mã học] Trong nội dung \"Tổng quan về mật mã học\", thuật ngữ \"Plaintext / Ciphertext\" được hiểu chính xác là gì?",
          "opts": [
            "Bản rõ (dữ liệu gốc) và Bản mã (dữ liệu đã mã hóa)",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Plaintext / Ciphertext\" mang nghĩa \"Bản rõ (dữ liệu gốc) và Bản mã (dữ liệu đã mã hóa)\" — khái niệm nền tảng của Tổng quan về mật mã học."
        },
        {
          "q": "[Chương 6 — Bài 22. Mã hóa đối xứng và AES] Trong nội dung \"Mã hóa đối xứng và AES\", thuật ngữ \"Symmetric Encryption\" được hiểu chính xác là gì?",
          "opts": [
            "Mã hóa đối xứng — dùng chung 1 khóa bí mật để mã hóa và giải mã",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Symmetric Encryption\" mang nghĩa \"Mã hóa đối xứng — dùng chung 1 khóa bí mật để mã hóa và giải mã\" — khái niệm nền tảng của Mã hóa đối xứng và AES."
        },
        {
          "q": "[Chương 6 — Bài 23. Mã hóa bất đối xứng và RSA] Trong nội dung \"Mã hóa bất đối xứng và RSA\", thuật ngữ \"Public Key / Private Key\" được hiểu chính xác là gì?",
          "opts": [
            "Cặp khóa công khai (chia sẻ) và khóa riêng tư (giữ bí mật tuyệt đối)",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Public Key / Private Key\" mang nghĩa \"Cặp khóa công khai (chia sẻ) và khóa riêng tư (giữ bí mật tuyệt đối)\" — khái niệm nền tảng của Mã hóa bất đối xứng và RSA."
        },
        {
          "q": "[Chương 6 — Bài 24. Hàm băm, chữ ký số và kiểm tra tính toàn vẹn] Trong nội dung \"Hàm băm, chữ ký số và kiểm tra tính toàn vẹn\", thuật ngữ \"SHA-256\" được hiểu chính xác là gì?",
          "opts": [
            "Hàm băm chuẩn tạo dấu vân tay dữ liệu dài 256 bit (64 ký tự hex)",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"SHA-256\" mang nghĩa \"Hàm băm chuẩn tạo dấu vân tay dữ liệu dài 256 bit (64 ký tự hex)\" — khái niệm nền tảng của Hàm băm, chữ ký số và kiểm tra tính toàn vẹn."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 6 (CHƯƠNG 6. MẬT MÃ HỌC) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 6. MẬT MÃ HỌC.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 6 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 7,
    "title": "CHƯƠNG 7. XÁC THỰC VÀ PHÂN QUYỀN",
    "desc": "Phân biệt Authentication vs Authorization, mô hình RBAC, đặc quyền tối thiểu và quản trị danh tính IAM.",
    "lessons": [
      {
        "id": 25,
        "title": "Bài 25. Authentication và Authorization",
        "simId": "cy-sim-rbac",
        "labModule": "db_sec",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Authentication và Authorization.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Authentication và Authorization trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Authentication (AuthN — Xác thực) trả lời câu hỏi \"Bạn là ai?\" thông qua mật khẩu, MFA, Passkey hoặc chứng chỉ số. Authorization (AuthZ — Phân quyền) diễn ra sau khi xác thực thành công để trả lời câu hỏi \"Bạn được phép làm gì?\".",
          "Nhầm lẫn giữa hai khái niệm này tạo ra lỗ hổng nghiêm trọng như Broken Access Control (đứng #1 OWASP Top 10:2021): người dùng đã đăng nhập hợp lệ nhưng lại truy cập được dữ liệu hoặc chức năng của người khác/quản trị viên.",
          "Cả AuthN và AuthZ đều bắt buộc phải được kiểm tra chặt chẽ ở phía máy chủ (Server-side), không bao giờ chỉ ẩn nút bấm trên giao diện trình duyệt."
        ],
        "glossary": [
          {
            "en": "Authentication (AuthN)",
            "vi": "Xác thực danh tính người dùng hoặc thiết bị"
          },
          {
            "en": "Authorization (AuthZ)",
            "vi": "Kiểm soát và cấp quyền truy cập tài nguyên sau khi xác thực"
          },
          {
            "en": "Broken Access Control",
            "vi": "Lỗi kiểm soát truy cập cho phép thao tác vượt quá quyền hạn"
          },
          {
            "en": "IDOR",
            "vi": "Tham chiếu đối tượng trực tiếp không an toàn (xem dữ liệu người khác bằng cách đổi ID)"
          }
        ],
        "diagram": {
          "title": "Luồng Xác thực (AuthN) → Phân quyền (AuthZ)",
          "nodes": [
            "Yêu cầu truy cập",
            "AuthN: Xác minh Danh tính (401 nếu sai)",
            "AuthZ: Kiểm tra Quyền hạn (403 nếu thiếu)",
            "Trả Tài nguyên hợp lệ"
          ]
        },
        "visualGuide": "Mở phân hệ \"db_sec\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Học sinh đăng nhập thành công vào cổng trường học (AuthN đạt), nhưng khi thử truy cập trang nhập điểm của giáo viên thì hệ thống trả về lỗi 403 Forbidden (AuthZ chặn).",
        "threatAnalysis": "Chỉ kiểm tra đăng nhập mà quên kiểm tra chủ sở hữu dữ liệu hoặc vai trò phía máy chủ dẫn đến lộ thông tin hàng loạt.",
        "mitigations": [
          "Thực thi kiểm tra phân quyền trên mọi API endpoint và mọi truy vấn cơ sở dữ liệu phía máy chủ.",
          "Trả về mã 401 khi chưa xác thực và 403 khi không đủ quyền; ghi nhật ký mọi nỗ lực truy cập vượt quyền."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở mô phỏng Phân quyền RBAC, thử truy cập tài nguyên với 3 vai trò Học sinh, Giáo viên, Admin và quan sát quyết định Allow/Deny."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Trong Web Security Lab, kiểm thử mô phỏng kiểm soát quyền truy cập và so sánh phản hồi khi bật/tắt kiểm tra chủ sở hữu phía máy chủ."
        },
        "incidentCase": "Phát hiện tài khoản học sinh xem được báo cáo quản trị khi gõ trực tiếp URL → Bổ sung middleware kiểm tra vai trò phía máy chủ và kiểm thử lại toàn bộ route.",
        "quiz": [
          {
            "q": "Trong nội dung \"Authentication và Authorization\", thuật ngữ \"Authentication (AuthN)\" được hiểu chính xác là gì?",
            "opts": [
              "Xác thực danh tính người dùng hoặc thiết bị",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Authentication (AuthN)\" mang nghĩa \"Xác thực danh tính người dùng hoặc thiết bị\" — khái niệm nền tảng của Authentication và Authorization."
          },
          {
            "q": "Khái niệm \"Authorization (AuthZ)\" trong Authentication và Authorization dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Kiểm soát và cấp quyền truy cập tài nguyên sau khi xác thực",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Authorization (AuthZ)\" là \"Kiểm soát và cấp quyền truy cập tài nguyên sau khi xác thực\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Authentication và Authorization\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Chỉ kiểm tra đăng nhập mà quên kiểm tra chủ sở hữu dữ liệu hoặc vai trò phía máy chủ dẫn đến lộ thông tin hàng loạt.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Chỉ kiểm tra đăng nhập mà quên kiểm tra chủ sở hữu dữ liệu hoặc vai trò phía máy chủ dẫn đến lộ thông tin hàng loạt.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Authentication và Authorization\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Thực thi kiểm tra phân quyền trên mọi API endpoint và mọi truy vấn cơ sở dữ liệu phía máy chủ."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Thực thi kiểm tra phân quyền trên mọi API endpoint và mọi truy vấn cơ sở dữ liệu phía máy chủ.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Authentication và Authorization\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Authentication và Authorization\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Authentication và Authorization\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "OWASP Top 10:2021 – A01 Broken Access Control",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như OWASP Top 10:2021 – A01 Broken Access Control."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Authentication và Authorization\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Authentication và Authorization\" (Câu 9)?",
            "opts": [
              "Authentication (AuthN — Xác thực) trả lời câu hỏi \"Bạn là ai?\" thông qua mật khẩu, MFA, Passkey hoặc chứng chỉ số. Authorization (AuthZ — Phân quyền) diễn ra sau khi xác thực thành công để trả lời câu hỏi \"Bạn được phép làm gì?\".",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Authentication (AuthN — Xác thực) trả lời câu hỏi \"Bạn là ai?\" thông qua mật khẩu, MFA, Passkey hoặc chứng chỉ số. Authorization (AuthZ — Phân quyền) diễn ra sau khi xác thực thành công để trả lời câu hỏi \"Bạn được phép làm gì?\"."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Authentication và Authorization\" (Câu 10)?",
            "opts": [
              "Nhầm lẫn giữa hai khái niệm này tạo ra lỗ hổng nghiêm trọng như Broken Access Control (đứng #1 OWASP Top 10:2021): người dùng đã đăng nhập hợp lệ nhưng lại truy cập được dữ liệu hoặc chức năng của người khác/quản trị viên.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Nhầm lẫn giữa hai khái niệm này tạo ra lỗ hổng nghiêm trọng như Broken Access Control (đứng #1 OWASP Top 10:2021): người dùng đã đăng nhập hợp lệ nhưng lại truy cập được dữ liệu hoặc chức năng của người khác/quản trị viên."
          }
        ],
        "summary": "Authentication xác minh \"là ai\", Authorization quyết định \"được làm gì\" — cả hai phải luôn được thực thi nghiêm ngặt ở phía máy chủ.",
        "references": [
          "OWASP Top 10:2021 – A01 Broken Access Control",
          "OWASP Authorization Cheat Sheet"
        ]
      },
      {
        "id": 26,
        "title": "Bài 26. Role-Based Access Control – RBAC",
        "simId": "cy-sim-rbac",
        "labModule": "db_sec",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Role-Based Access Control – RBAC.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Role-Based Access Control – RBAC trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Kiểm soát truy cập theo vai trò (RBAC — Role-Based Access Control) gán quyền hạn cho từng Vai trò (Role) như Admin, Giáo viên, Học sinh, Kế toán thay vì gán rời rạc trực tiếp cho từng cá nhân.",
          "Khi nhân sự chuyển phòng ban hoặc học sinh lên lớp, quản trị viên chỉ cần thay đổi vai trò là toàn bộ quyền hạn được cập nhật nhất quán, hạn chế bỏ sót quyền cũ (Privilege Creep).",
          "Trong hệ thống lớn, RBAC có thể kết hợp với ABAC (Attribute-Based Access Control — kiểm soát theo thuộc tính như thời gian, lớp phụ trách, vị trí mạng) để kiểm soát tinh vi hơn."
        ],
        "glossary": [
          {
            "en": "RBAC",
            "vi": "Kiểm soát truy cập theo vai trò công việc"
          },
          {
            "en": "ABAC",
            "vi": "Kiểm soát truy cập theo thuộc tính ngữ cảnh (thời gian, phòng ban, thiết bị)"
          },
          {
            "en": "Privilege Creep",
            "vi": "Tích tụ quyền dư thừa khi người dùng chuyển vị trí mà không thu hồi quyền cũ"
          },
          {
            "en": "Separation of Duties (SoD)",
            "vi": "Phân tách nhiệm vụ — không để 1 cá nhân nắm toàn bộ chuỗi phê duyệt nhạy cảm"
          }
        ],
        "diagram": {
          "title": "Cấu trúc Phân quyền RBAC Chuẩn",
          "nodes": [
            "Người dùng (Users)",
            "Gán vào Vai trò (Roles)",
            "Tập Quyền hạn (Permissions)",
            "Tài nguyên (Files / DB / API)"
          ]
        },
        "visualGuide": "Mở phân hệ \"db_sec\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Trong trường học số: vai trò \"Giáo viên\" chỉ có quyền nhập điểm lớp mình phụ trách; vai trò \"Học sinh\" chỉ có quyền xem điểm của bản thân.",
        "threatAnalysis": "Cấp quyền trực tiếp rải rác cho từng tài khoản khiến hệ thống khó kiểm toán và dễ sót quyền khi nhân sự nghỉ việc.",
        "mitigations": [
          "Thiết kế bảng ma trận Vai trò – Quyền hạn rõ ràng và rà soát quyền định kỳ mỗi học kỳ/quý.",
          "Áp dụng phân tách nhiệm vụ (SoD) giữa người triển khai hệ thống và người kiểm toán nhật ký."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong Database Security Lab, tạo 3 nhóm quyền (Student_RO, Teacher_RW, Admin_Ops) và gán đúng quyền SELECT/INSERT/UPDATE."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng ma trận RBAC hoàn chỉnh cho dự án Secure Smart School gồm 5 vai trò và 6 nhóm tài nguyên."
        },
        "incidentCase": "Nhân viên cũ đã chuyển sang bộ phận khác nhưng vẫn còn quyền truy cập thư mục Kế toán → Gỡ khỏi nhóm vai trò cũ và bổ sung quy trình rà soát quyền khi luân chuyển.",
        "quiz": [
          {
            "q": "Trong nội dung \"Role-Based Access Control – RBAC\", thuật ngữ \"RBAC\" được hiểu chính xác là gì?",
            "opts": [
              "Kiểm soát truy cập theo vai trò công việc",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"RBAC\" mang nghĩa \"Kiểm soát truy cập theo vai trò công việc\" — khái niệm nền tảng của Role-Based Access Control – RBAC."
          },
          {
            "q": "Khái niệm \"ABAC\" trong Role-Based Access Control – RBAC dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Kiểm soát truy cập theo thuộc tính ngữ cảnh (thời gian, phòng ban, thiết bị)",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"ABAC\" là \"Kiểm soát truy cập theo thuộc tính ngữ cảnh (thời gian, phòng ban, thiết bị)\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Role-Based Access Control – RBAC\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Cấp quyền trực tiếp rải rác cho từng tài khoản khiến hệ thống khó kiểm toán và dễ sót quyền khi nhân sự nghỉ việc.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Cấp quyền trực tiếp rải rác cho từng tài khoản khiến hệ thống khó kiểm toán và dễ sót quyền khi nhân sự nghỉ việc.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Role-Based Access Control – RBAC\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Thiết kế bảng ma trận Vai trò – Quyền hạn rõ ràng và rà soát quyền định kỳ mỗi học kỳ/quý."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Thiết kế bảng ma trận Vai trò – Quyền hạn rõ ràng và rà soát quyền định kỳ mỗi học kỳ/quý.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Role-Based Access Control – RBAC\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Role-Based Access Control – RBAC\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Role-Based Access Control – RBAC\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST INCITS 359 (RBAC Standard)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST INCITS 359 (RBAC Standard)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Role-Based Access Control – RBAC\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Role-Based Access Control – RBAC\" (Câu 9)?",
            "opts": [
              "Kiểm soát truy cập theo vai trò (RBAC — Role-Based Access Control) gán quyền hạn cho từng Vai trò (Role) như Admin, Giáo viên, Học sinh, Kế toán thay vì gán rời rạc trực tiếp cho từng cá nhân.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Kiểm soát truy cập theo vai trò (RBAC — Role-Based Access Control) gán quyền hạn cho từng Vai trò (Role) như Admin, Giáo viên, Học sinh, Kế toán thay vì gán rời rạc trực tiếp cho từng cá nhân."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Role-Based Access Control – RBAC\" (Câu 10)?",
            "opts": [
              "Khi nhân sự chuyển phòng ban hoặc học sinh lên lớp, quản trị viên chỉ cần thay đổi vai trò là toàn bộ quyền hạn được cập nhật nhất quán, hạn chế bỏ sót quyền cũ (Privilege Creep).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Khi nhân sự chuyển phòng ban hoặc học sinh lên lớp, quản trị viên chỉ cần thay đổi vai trò là toàn bộ quyền hạn được cập nhật nhất quán, hạn chế bỏ sót quyền cũ (Privilege Creep)."
          }
        ],
        "summary": "RBAC chuẩn hóa phân quyền theo vai trò giúp quản trị tập trung, dễ kiểm toán và giảm thiểu tích tụ quyền dư thừa.",
        "references": [
          "NIST INCITS 359 (RBAC Standard)",
          "CIS Controls v8 – Control 6 (Access Control Management)"
        ]
      },
      {
        "id": 27,
        "title": "Bài 27. Nguyên tắc đặc quyền tối thiểu",
        "simId": "cy-sim-rbac",
        "labModule": "db_sec",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Nguyên tắc đặc quyền tối thiểu.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Nguyên tắc đặc quyền tối thiểu trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege — PoLP) quy định mỗi người dùng, ứng dụng hoặc dịch vụ chỉ được cấp đúng tập quyền tối thiểu cần thiết để hoàn thành nhiệm vụ được giao, trong khoảng thời gian cần thiết.",
          "Nếu một tài khoản bị ảnh hưởng bởi mã độc hoặc lỗi cấu hình, phạm vi thiệt hại (Blast Radius) sẽ bị giới hạn chặt chẽ trong quyền hạn nhỏ hẹp của tài khoản đó.",
          "Cơ chế Just-In-Time (JIT) nâng tầm PoLP bằng cách chỉ cấp quyền quản trị tạm thời trong 30–60 phút khi có phê duyệt, sau đó tự động thu hồi."
        ],
        "glossary": [
          {
            "en": "Principle of Least Privilege (PoLP)",
            "vi": "Chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ"
          },
          {
            "en": "Blast Radius",
            "vi": "Phạm vi ảnh hưởng tối đa nếu một tài khoản hoặc thành phần gặp sự cố"
          },
          {
            "en": "Just-In-Time Access (JIT)",
            "vi": "Cấp quyền nâng cao tạm thời theo yêu cầu và tự động thu hồi"
          },
          {
            "en": "Service Account",
            "vi": "Tài khoản dành riêng cho ứng dụng/dịch vụ chạy nền với quyền giới hạn"
          }
        ],
        "diagram": {
          "title": "Thu hẹp Phạm vi Ảnh hưởng bằng PoLP",
          "nodes": [
            "Tài khoản thường (Quyền tối thiểu)",
            "Tách riêng tài khoản Admin",
            "Cấp quyền JIT có ghi nhật ký",
            "Giảm tối đa Blast Radius"
          ]
        },
        "visualGuide": "Mở phân hệ \"db_sec\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Ứng dụng web chỉ cần đọc/ghi bảng bài học trong cơ sở dữ liệu thì chỉ được cấp quyền SELECT/INSERT/UPDATE trên đúng bảng đó — tuyệt đối không dùng tài khoản `postgres`/`root` toàn quyền.",
        "threatAnalysis": "Chạy ứng dụng web hoặc sử dụng máy tính hàng ngày bằng tài khoản Administrator/root toàn quyền khiến một lỗi nhỏ cũng có thể ảnh hưởng toàn bộ máy chủ.",
        "mitigations": [
          "Tách biệt tài khoản làm việc hàng ngày (Standard User) và tài khoản quản trị (Admin chỉ dùng khi cấu hình).",
          "Kiểm tra và hạ quyền ngay mọi tài khoản ứng dụng/API đang có quyền quá rộng."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong Database Security Lab, dùng bộ kiểm tra \"Phát hiện quyền quá rộng\" để tìm và khắc phục tài khoản ứng dụng đang giữ quyền DROP/ADMIN."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Áp dụng nguyên tắc PoLP cho toàn bộ tài khoản trong dự án Website giáo dục giả lập để đạt điểm tối đa mục Phân quyền."
        },
        "incidentCase": "Cảnh báo phát hiện tài khoản báo cáo tự động có quyền xóa bảng trong DB → Thu hồi ngay quyền DELETE/DROP, chỉ giữ lại quyền SELECT.",
        "quiz": [
          {
            "q": "Trong nội dung \"Nguyên tắc đặc quyền tối thiểu\", thuật ngữ \"Principle of Least Privilege (PoLP)\" được hiểu chính xác là gì?",
            "opts": [
              "Chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Principle of Least Privilege (PoLP)\" mang nghĩa \"Chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ\" — khái niệm nền tảng của Nguyên tắc đặc quyền tối thiểu."
          },
          {
            "q": "Khái niệm \"Blast Radius\" trong Nguyên tắc đặc quyền tối thiểu dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Phạm vi ảnh hưởng tối đa nếu một tài khoản hoặc thành phần gặp sự cố",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Blast Radius\" là \"Phạm vi ảnh hưởng tối đa nếu một tài khoản hoặc thành phần gặp sự cố\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Nguyên tắc đặc quyền tối thiểu\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Chạy ứng dụng web hoặc sử dụng máy tính hàng ngày bằng tài khoản Administrator/root toàn quyền khiến một lỗi nhỏ cũng có thể ảnh hưởng toàn bộ máy chủ.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Chạy ứng dụng web hoặc sử dụng máy tính hàng ngày bằng tài khoản Administrator/root toàn quyền khiến một lỗi nhỏ cũng có thể ảnh hưởng toàn bộ máy chủ.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Nguyên tắc đặc quyền tối thiểu\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Tách biệt tài khoản làm việc hàng ngày (Standard User) và tài khoản quản trị (Admin chỉ dùng khi cấu hình)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Tách biệt tài khoản làm việc hàng ngày (Standard User) và tài khoản quản trị (Admin chỉ dùng khi cấu hình).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Nguyên tắc đặc quyền tối thiểu\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Nguyên tắc đặc quyền tối thiểu\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Nguyên tắc đặc quyền tối thiểu\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-53 Rev. 5 (AC-6 Least Privilege)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-53 Rev. 5 (AC-6 Least Privilege)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Nguyên tắc đặc quyền tối thiểu\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nguyên tắc đặc quyền tối thiểu\" (Câu 9)?",
            "opts": [
              "Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege — PoLP) quy định mỗi người dùng, ứng dụng hoặc dịch vụ chỉ được cấp đúng tập quyền tối thiểu cần thiết để hoàn thành nhiệm vụ được giao, trong khoảng thời gian cần thiết.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege — PoLP) quy định mỗi người dùng, ứng dụng hoặc dịch vụ chỉ được cấp đúng tập quyền tối thiểu cần thiết để hoàn thành nhiệm vụ được giao, trong khoảng thời gian cần thiết."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nguyên tắc đặc quyền tối thiểu\" (Câu 10)?",
            "opts": [
              "Nếu một tài khoản bị ảnh hưởng bởi mã độc hoặc lỗi cấu hình, phạm vi thiệt hại (Blast Radius) sẽ bị giới hạn chặt chẽ trong quyền hạn nhỏ hẹp của tài khoản đó.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Nếu một tài khoản bị ảnh hưởng bởi mã độc hoặc lỗi cấu hình, phạm vi thiệt hại (Blast Radius) sẽ bị giới hạn chặt chẽ trong quyền hạn nhỏ hẹp của tài khoản đó."
          }
        ],
        "summary": "Đặc quyền tối thiểu là biện pháp đơn giản nhưng hiệu quả bậc nhất để thu hẹp thiệt hại khi xảy ra sự cố bảo mật.",
        "references": [
          "NIST SP 800-53 Rev. 5 (AC-6 Least Privilege)",
          "Microsoft Learn – Securing Privileged Access"
        ]
      },
      {
        "id": 28,
        "title": "Bài 28. Quản lý danh tính và quyền truy cập IAM",
        "simId": "cy-sim-mfa",
        "labModule": "db_sec",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Quản lý danh tính và quyền truy cập IAM.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Quản lý danh tính và quyền truy cập IAM trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "IAM (Identity and Access Management) là hệ thống quản lý trọn vòng đời danh tính số: cấp mới khi gia nhập (Onboarding), cập nhật khi đổi vai trò và thu hồi ngay khi rời đi (Offboarding).",
          "Các thành phần cốt lõi của IAM hiện đại gồm: Kho danh tính tập trung (Active Directory, Microsoft Entra ID), Đăng nhập một lần (SSO), Xác thực đa yếu tố (MFA), Truy cập có điều kiện (Conditional Access) và Nhật ký kiểm toán danh tính.",
          "Quản trị IAM tốt loại bỏ tài khoản \"mồ côi\" (Orphan Accounts) — nguyên nhân phổ biến gây rò rỉ dữ liệu trong các tổ chức."
        ],
        "glossary": [
          {
            "en": "IAM",
            "vi": "Quản lý danh tính và quyền truy cập xuyên suốt vòng đời tài khoản"
          },
          {
            "en": "SSO (Single Sign-On)",
            "vi": "Đăng nhập một lần qua nhà cung cấp danh tính tập trung an toàn"
          },
          {
            "en": "Orphan Account",
            "vi": "Tài khoản của người đã nghỉ việc/ra trường nhưng chưa bị vô hiệu hóa"
          },
          {
            "en": "Conditional Access",
            "vi": "Chính sách cho phép/từ chối truy cập dựa trên rủi ro, thiết bị và vị trí"
          }
        ],
        "diagram": {
          "title": "Vòng đời Quản trị Danh tính IAM",
          "nodes": [
            "1. Cấp mới (Joiner)",
            "2. Điều chỉnh quyền (Mover)",
            "3. Giám sát & Rà soát định kỳ",
            "4. Thu hồi ngay (Leaver)"
          ]
        },
        "visualGuide": "Mở phân hệ \"db_sec\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Đầu năm học mới, nhà trường đồng bộ danh sách học sinh vào hệ thống IAM tập trung; cuối năm học, tài khoản học sinh đã tốt nghiệp tự động chuyển sang trạng thái vô hiệu hóa sau thời hạn lưu trữ.",
        "threatAnalysis": "Không thu hồi tài khoản khi nhân sự nghỉ việc hoặc không giám sát đăng nhập ngoài giờ tạo kẽ hở truy cập trái phép kéo dài.",
        "mitigations": [
          "Xây dựng quy trình Offboarding bắt buộc thu hồi ngay tài khoản, token và khóa API trong ngày rời đi.",
          "Kết hợp SSO + MFA + Conditional Access và bật cảnh báo khi có đăng nhập bất thường."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Rà soát danh sách tài khoản trong Database Security Lab và khóa các tài khoản không hoạt động quá hạn."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Thiết kế chính sách IAM (Onboarding, MFA, Conditional Access, Offboarding) cho hệ thống Trường học số 150 người dùng."
        },
        "incidentCase": "Nhật ký SOC ghi nhận đăng nhập từ tài khoản cũ đã ngừng công tác → Vô hiệu hóa lập tức tài khoản, thu hồi mọi phiên và kiểm tra nhật ký truy cập dữ liệu.",
        "quiz": [
          {
            "q": "Trong nội dung \"Quản lý danh tính và quyền truy cập IAM\", thuật ngữ \"IAM\" được hiểu chính xác là gì?",
            "opts": [
              "Quản lý danh tính và quyền truy cập xuyên suốt vòng đời tài khoản",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"IAM\" mang nghĩa \"Quản lý danh tính và quyền truy cập xuyên suốt vòng đời tài khoản\" — khái niệm nền tảng của Quản lý danh tính và quyền truy cập IAM."
          },
          {
            "q": "Khái niệm \"SSO (Single Sign-On)\" trong Quản lý danh tính và quyền truy cập IAM dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Đăng nhập một lần qua nhà cung cấp danh tính tập trung an toàn",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"SSO (Single Sign-On)\" là \"Đăng nhập một lần qua nhà cung cấp danh tính tập trung an toàn\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Quản lý danh tính và quyền truy cập IAM\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Không thu hồi tài khoản khi nhân sự nghỉ việc hoặc không giám sát đăng nhập ngoài giờ tạo kẽ hở truy cập trái phép kéo dài.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Không thu hồi tài khoản khi nhân sự nghỉ việc hoặc không giám sát đăng nhập ngoài giờ tạo kẽ hở truy cập trái phép kéo dài.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Quản lý danh tính và quyền truy cập IAM\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Xây dựng quy trình Offboarding bắt buộc thu hồi ngay tài khoản, token và khóa API trong ngày rời đi."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Xây dựng quy trình Offboarding bắt buộc thu hồi ngay tài khoản, token và khóa API trong ngày rời đi.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Quản lý danh tính và quyền truy cập IAM\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Quản lý danh tính và quyền truy cập IAM\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Quản lý danh tính và quyền truy cập IAM\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-63-3",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-63-3."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Quản lý danh tính và quyền truy cập IAM\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Quản lý danh tính và quyền truy cập IAM\" (Câu 9)?",
            "opts": [
              "IAM (Identity and Access Management) là hệ thống quản lý trọn vòng đời danh tính số: cấp mới khi gia nhập (Onboarding), cập nhật khi đổi vai trò và thu hồi ngay khi rời đi (Offboarding).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: IAM (Identity and Access Management) là hệ thống quản lý trọn vòng đời danh tính số: cấp mới khi gia nhập (Onboarding), cập nhật khi đổi vai trò và thu hồi ngay khi rời đi (Offboarding)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Quản lý danh tính và quyền truy cập IAM\" (Câu 10)?",
            "opts": [
              "Các thành phần cốt lõi của IAM hiện đại gồm: Kho danh tính tập trung (Active Directory, Microsoft Entra ID), Đăng nhập một lần (SSO), Xác thực đa yếu tố (MFA), Truy cập có điều kiện (Conditional Access) và Nhật ký kiểm toán danh tính.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các thành phần cốt lõi của IAM hiện đại gồm: Kho danh tính tập trung (Active Directory, Microsoft Entra ID), Đăng nhập một lần (SSO), Xác thực đa yếu tố (MFA), Truy cập có điều kiện (Conditional Access) và Nhật ký kiểm toán danh tính."
          }
        ],
        "summary": "IAM bảo đảm đúng người truy cập đúng tài nguyên vào đúng thời điểm, với vòng đời cấp phát và thu hồi chặt chẽ.",
        "references": [
          "NIST SP 800-63-3",
          "Microsoft Learn – Identity and Access Management Fundamentals",
          "CIS Controls v8 – Control 5 & 6"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 7 – CHƯƠNG 7. XÁC THỰC VÀ PHÂN QUYỀN",
      "questions": [
        {
          "q": "[Chương 7 — Bài 25. Authentication và Authorization] Trong nội dung \"Authentication và Authorization\", thuật ngữ \"Authentication (AuthN)\" được hiểu chính xác là gì?",
          "opts": [
            "Xác thực danh tính người dùng hoặc thiết bị",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Authentication (AuthN)\" mang nghĩa \"Xác thực danh tính người dùng hoặc thiết bị\" — khái niệm nền tảng của Authentication và Authorization."
        },
        {
          "q": "[Chương 7 — Bài 26. Role-Based Access Control – RBAC] Trong nội dung \"Role-Based Access Control – RBAC\", thuật ngữ \"RBAC\" được hiểu chính xác là gì?",
          "opts": [
            "Kiểm soát truy cập theo vai trò công việc",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"RBAC\" mang nghĩa \"Kiểm soát truy cập theo vai trò công việc\" — khái niệm nền tảng của Role-Based Access Control – RBAC."
        },
        {
          "q": "[Chương 7 — Bài 27. Nguyên tắc đặc quyền tối thiểu] Trong nội dung \"Nguyên tắc đặc quyền tối thiểu\", thuật ngữ \"Principle of Least Privilege (PoLP)\" được hiểu chính xác là gì?",
          "opts": [
            "Chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Principle of Least Privilege (PoLP)\" mang nghĩa \"Chỉ cấp quyền tối thiểu cần thiết để thực hiện nhiệm vụ\" — khái niệm nền tảng của Nguyên tắc đặc quyền tối thiểu."
        },
        {
          "q": "[Chương 7 — Bài 28. Quản lý danh tính và quyền truy cập IAM] Trong nội dung \"Quản lý danh tính và quyền truy cập IAM\", thuật ngữ \"IAM\" được hiểu chính xác là gì?",
          "opts": [
            "Quản lý danh tính và quyền truy cập xuyên suốt vòng đời tài khoản",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"IAM\" mang nghĩa \"Quản lý danh tính và quyền truy cập xuyên suốt vòng đời tài khoản\" — khái niệm nền tảng của Quản lý danh tính và quyền truy cập IAM."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 7 (CHƯƠNG 7. XÁC THỰC VÀ PHÂN QUYỀN) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 7. XÁC THỰC VÀ PHÂN QUYỀN.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 7 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 8,
    "title": "CHƯƠNG 8. BẢO MẬT HỆ ĐIỀU HÀNH",
    "desc": "Tăng cường bảo mật (Hardening) cho Windows 11, Windows Server, Linux và quản lý bản vá định kỳ.",
    "lessons": [
      {
        "id": 29,
        "title": "Bài 29. Bảo mật Windows 11",
        "simId": "cy-sim-defense-depth",
        "labModule": "soc",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Bảo mật Windows 11.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Bảo mật Windows 11 trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Windows 11 tích hợp nhiều cơ chế bảo mật phần cứng và hệ điều hành hiện đại: TPM 2.0, Secure Boot (ngăn mã độc nạp trước hệ điều hành), BitLocker (mã hóa ổ đĩa), Windows Hello (sinh trắc học/PIN gắn phần cứng) và Microsoft Defender Antivirus + Firewall.",
          "Tăng cường bảo mật (Hardening) máy trạm gồm: dùng tài khoản Standard cho công việc thường ngày, bật User Account Control (UAC), bật SmartScreen, vô hiệu hóa AutoRun USB và khóa màn hình tự động khi rời máy.",
          "Tính năng Controlled Folder Access bảo vệ các thư mục tài liệu quan trọng trước hành vi thay đổi trái phép của phần mềm không tin cậy."
        ],
        "glossary": [
          {
            "en": "TPM 2.0 & Secure Boot",
            "vi": "Chip bảo mật phần cứng và khởi động an toàn chống mã độc tầng firmware"
          },
          {
            "en": "BitLocker",
            "vi": "Tính năng mã hóa toàn bộ ổ đĩa trên Windows"
          },
          {
            "en": "UAC (User Account Control)",
            "vi": "Cơ chế nhắc xác nhận khi ứng dụng yêu cầu nâng quyền quản trị"
          },
          {
            "en": "Endpoint Hardening",
            "vi": "Gia cố cấu hình máy trạm bằng cách tắt tính năng thừa và bật lớp bảo vệ"
          }
        ],
        "diagram": {
          "title": "Các Lớp Bảo vệ Máy trạm Windows 11",
          "nodes": [
            "Phần cứng: TPM 2.0 + Secure Boot",
            "Ổ đĩa: Mã hóa BitLocker",
            "Hệ điều hành: UAC + Standard User",
            "Ứng dụng: Defender + SmartScreen"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Phòng máy tính trường học áp dụng tài khoản Standard cho học sinh, bật BitLocker trên máy giáo viên và cấu hình tự khóa màn hình sau 5 phút không thao tác.",
        "threatAnalysis": "Tắt Windows Defender/UAC để cài phần mềm lạ hoặc dùng quyền Administrator thường xuyên khiến mã độc có toàn quyền kiểm soát máy.",
        "mitigations": [
          "Duy trì bật Defender, Firewall, UAC, BitLocker và cập nhật Windows Update tự động.",
          "Áp dụng chuẩn cấu hình an toàn từ Microsoft Security Baselines và CIS Benchmarks cho Windows 11."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Kiểm tra 8 mục bảo mật máy trạm trong Security Checklist của Security Toolkit."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng bảng cấu hình Hardening chuẩn cho 40 máy trạm Windows 11 trong phòng máy trường học."
        },
        "incidentCase": "Máy trạm báo Windows Defender bị tắt bất thường → Kiểm tra nhật ký Event Viewer, bật lại chế độ bảo vệ Tamper Protection và quét ngoại tuyến.",
        "quiz": [
          {
            "q": "Trong nội dung \"Bảo mật Windows 11\", thuật ngữ \"TPM 2.0 & Secure Boot\" được hiểu chính xác là gì?",
            "opts": [
              "Chip bảo mật phần cứng và khởi động an toàn chống mã độc tầng firmware",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"TPM 2.0 & Secure Boot\" mang nghĩa \"Chip bảo mật phần cứng và khởi động an toàn chống mã độc tầng firmware\" — khái niệm nền tảng của Bảo mật Windows 11."
          },
          {
            "q": "Khái niệm \"BitLocker\" trong Bảo mật Windows 11 dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Tính năng mã hóa toàn bộ ổ đĩa trên Windows",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"BitLocker\" là \"Tính năng mã hóa toàn bộ ổ đĩa trên Windows\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Bảo mật Windows 11\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Tắt Windows Defender/UAC để cài phần mềm lạ hoặc dùng quyền Administrator thường xuyên khiến mã độc có toàn quyền kiểm soát máy.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Tắt Windows Defender/UAC để cài phần mềm lạ hoặc dùng quyền Administrator thường xuyên khiến mã độc có toàn quyền kiểm soát máy.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Bảo mật Windows 11\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Duy trì bật Defender, Firewall, UAC, BitLocker và cập nhật Windows Update tự động."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Duy trì bật Defender, Firewall, UAC, BitLocker và cập nhật Windows Update tự động.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Bảo mật Windows 11\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Bảo mật Windows 11\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Bảo mật Windows 11\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "Microsoft Learn – Windows 11 Security Book",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như Microsoft Learn – Windows 11 Security Book."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Bảo mật Windows 11\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo mật Windows 11\" (Câu 9)?",
            "opts": [
              "Windows 11 tích hợp nhiều cơ chế bảo mật phần cứng và hệ điều hành hiện đại: TPM 2.0, Secure Boot (ngăn mã độc nạp trước hệ điều hành), BitLocker (mã hóa ổ đĩa), Windows Hello (sinh trắc học/PIN gắn phần cứng) và Microsoft Defender Antivirus + Firewall.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Windows 11 tích hợp nhiều cơ chế bảo mật phần cứng và hệ điều hành hiện đại: TPM 2.0, Secure Boot (ngăn mã độc nạp trước hệ điều hành), BitLocker (mã hóa ổ đĩa), Windows Hello (sinh trắc học/PIN gắn phần cứng) và Microsoft Defender Antivirus + Firewall."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo mật Windows 11\" (Câu 10)?",
            "opts": [
              "Tăng cường bảo mật (Hardening) máy trạm gồm: dùng tài khoản Standard cho công việc thường ngày, bật User Account Control (UAC), bật SmartScreen, vô hiệu hóa AutoRun USB và khóa màn hình tự động khi rời máy.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Tăng cường bảo mật (Hardening) máy trạm gồm: dùng tài khoản Standard cho công việc thường ngày, bật User Account Control (UAC), bật SmartScreen, vô hiệu hóa AutoRun USB và khóa màn hình tự động khi rời máy."
          }
        ],
        "summary": "Kết hợp TPM 2.0, BitLocker, UAC, tài khoản Standard và Defender tạo nền tảng bảo vệ vững chắc cho Windows 11.",
        "references": [
          "Microsoft Learn – Windows 11 Security Book",
          "CIS Microsoft Windows 11 Benchmark"
        ]
      },
      {
        "id": 30,
        "title": "Bài 30. Bảo mật Windows Server",
        "simId": "cy-sim-defense-depth",
        "labModule": "firewall",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Bảo mật Windows Server.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Bảo mật Windows Server trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Máy chủ Windows Server nắm giữ các dịch vụ trọng yếu (Active Directory, DNS, File Server, IIS) nên yêu cầu mức gia cố cao hơn nhiều so với máy trạm.",
          "Các nguyên tắc cốt lõi: ưu tiên triển khai Server Core (ít bề mặt tấn công hơn GUI), tắt dịch vụ không dùng (như Print Spooler trên Domain Controller), áp dụng mô hình phân tầng tài khoản quản trị (Tiering) và giới hạn RDP/WinRM chỉ từ mạng quản trị.",
          "Bật Audit Policy chi tiết cho đăng nhập, thay đổi nhóm đặc quyền và truy cập đối tượng để đẩy nhật ký về trung tâm SIEM."
        ],
        "glossary": [
          {
            "en": "Server Hardening",
            "vi": "Gia cố máy chủ theo chuẩn tối thiểu hóa dịch vụ và cấu hình an toàn"
          },
          {
            "en": "Security Baseline",
            "vi": "Bộ cấu hình bảo mật chuẩn do Microsoft khuyến nghị cho từng phiên bản"
          },
          {
            "en": "Audit Policy",
            "vi": "Chính sách ghi nhận nhật ký các sự kiện bảo mật quan trọng"
          },
          {
            "en": "Admin Tiering",
            "vi": "Phân tầng quyền quản trị tách biệt Domain Controller khỏi máy trạm thường"
          }
        ],
        "diagram": {
          "title": "Gia cố Windows Server Chuẩn Doanh nghiệp",
          "nodes": [
            "Server Core (Tối thiểu dịch vụ)",
            "Firewall Giới hạn RDP/WinRM",
            "Admin Tiering + MFA",
            "Audit Policy → SIEM"
          ]
        },
        "visualGuide": "Mở phân hệ \"firewall\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Domain Controller của trường học không dùng để duyệt web, tắt dịch vụ Print Spooler, bật Windows Defender Firewall và chỉ cho phép WinRM từ máy quản trị.",
        "threatAnalysis": "Mở RDP 3389 công khai hoặc đăng nhập tài khoản Domain Admin lên máy trạm phòng máy tạo rủi ro chiếm quyền toàn miền.",
        "mitigations": [
          "Áp dụng Microsoft Security Compliance Toolkit và khóa chặt cổng quản trị bằng Firewall/VPN.",
          "Bật tính năng bảo vệ tiến trình xác thực (LSA Protection / Credential Guard) và giám sát Event ID 4625, 4728, 4740."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong Firewall Lab, cấu hình luật giới hạn RDP (TCP 3389) chỉ cho phép từ VLAN Quản trị và chặn từ mọi nguồn khác."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích nhật ký Windows Server trong SOC & SIEM Lab để phát hiện chuỗi đăng nhập thất bại liên tiếp (Event 4625)."
        },
        "incidentCase": "Phát hiện tài khoản quản trị máy chủ chưa bật giới hạn IP truy cập RDP → Cập nhật ngay luật Firewall và chuyển sang quản trị qua VPN nội bộ.",
        "quiz": [
          {
            "q": "Trong nội dung \"Bảo mật Windows Server\", thuật ngữ \"Server Hardening\" được hiểu chính xác là gì?",
            "opts": [
              "Gia cố máy chủ theo chuẩn tối thiểu hóa dịch vụ và cấu hình an toàn",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Server Hardening\" mang nghĩa \"Gia cố máy chủ theo chuẩn tối thiểu hóa dịch vụ và cấu hình an toàn\" — khái niệm nền tảng của Bảo mật Windows Server."
          },
          {
            "q": "Khái niệm \"Security Baseline\" trong Bảo mật Windows Server dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Bộ cấu hình bảo mật chuẩn do Microsoft khuyến nghị cho từng phiên bản",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Security Baseline\" là \"Bộ cấu hình bảo mật chuẩn do Microsoft khuyến nghị cho từng phiên bản\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Bảo mật Windows Server\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Mở RDP 3389 công khai hoặc đăng nhập tài khoản Domain Admin lên máy trạm phòng máy tạo rủi ro chiếm quyền toàn miền.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Mở RDP 3389 công khai hoặc đăng nhập tài khoản Domain Admin lên máy trạm phòng máy tạo rủi ro chiếm quyền toàn miền.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Bảo mật Windows Server\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Áp dụng Microsoft Security Compliance Toolkit và khóa chặt cổng quản trị bằng Firewall/VPN."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Áp dụng Microsoft Security Compliance Toolkit và khóa chặt cổng quản trị bằng Firewall/VPN.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Bảo mật Windows Server\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Bảo mật Windows Server\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Bảo mật Windows Server\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "Microsoft Learn – Windows Server Security Guide",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như Microsoft Learn – Windows Server Security Guide."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Bảo mật Windows Server\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo mật Windows Server\" (Câu 9)?",
            "opts": [
              "Máy chủ Windows Server nắm giữ các dịch vụ trọng yếu (Active Directory, DNS, File Server, IIS) nên yêu cầu mức gia cố cao hơn nhiều so với máy trạm.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Máy chủ Windows Server nắm giữ các dịch vụ trọng yếu (Active Directory, DNS, File Server, IIS) nên yêu cầu mức gia cố cao hơn nhiều so với máy trạm."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo mật Windows Server\" (Câu 10)?",
            "opts": [
              "Các nguyên tắc cốt lõi: ưu tiên triển khai Server Core (ít bề mặt tấn công hơn GUI), tắt dịch vụ không dùng (như Print Spooler trên Domain Controller), áp dụng mô hình phân tầng tài khoản quản trị (Tiering) và giới hạn RDP/WinRM chỉ từ mạng quản trị.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các nguyên tắc cốt lõi: ưu tiên triển khai Server Core (ít bề mặt tấn công hơn GUI), tắt dịch vụ không dùng (như Print Spooler trên Domain Controller), áp dụng mô hình phân tầng tài khoản quản trị (Tiering) và giới hạn RDP/WinRM chỉ từ mạng quản trị."
          }
        ],
        "summary": "Gia cố Windows Server bằng Server Core, Security Baseline, giới hạn cổng quản trị và ghi nhật ký tập trung bảo vệ trái tim của hạ tầng mạng.",
        "references": [
          "Microsoft Learn – Windows Server Security Guide",
          "CIS Microsoft Windows Server 2022/2025 Benchmark"
        ]
      },
      {
        "id": 31,
        "title": "Bài 31. Kiến thức bảo mật hệ điều hành Linux",
        "simId": "cy-sim-rbac",
        "labModule": "soc",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Kiến thức bảo mật hệ điều hành Linux.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Kiến thức bảo mật hệ điều hành Linux trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Linux vận hành phần lớn máy chủ web, cơ sở dữ liệu, container và hạ tầng đám mây. Nền tảng bảo mật Linux dựa trên phân quyền tệp (Owner/Group/Other với r-w-x), cơ chế nâng quyền có kiểm soát `sudo` và không đăng nhập trực tiếp bằng `root`.",
          "Bảo mật SSH là ưu tiên hàng đầu: tắt đăng nhập `root` qua SSH (`PermitRootLogin no`), ưu tiên xác thực bằng SSH Key thay mật khẩu, cấu hình tường lửa (UFW/nftables) và theo dõi nhật ký tại `/var/log/auth.log`.",
          "Hệ thống kiểm soát bắt buộc (MAC) như SELinux hoặc AppArmor giúp giới hạn tiến trình ứng dụng ngay cả khi ứng dụng đó gặp lỗ hổng."
        ],
        "glossary": [
          {
            "en": "Least Privilege (sudo)",
            "vi": "Thực thi lệnh quản trị tạm thời có ghi nhật ký thay vì dùng tài khoản root liên tục"
          },
          {
            "en": "SSH Key Authentication",
            "vi": "Xác thực SSH bằng cặp khóa mật mã an toàn hơn mật khẩu truyền thống"
          },
          {
            "en": "UFW / nftables",
            "vi": "Công cụ cấu hình tường lửa lọc gói tin trên hệ điều hành Linux"
          },
          {
            "en": "SELinux / AppArmor",
            "vi": "Cơ chế kiểm soát truy cập bắt buộc cô lập quyền của từng tiến trình"
          }
        ],
        "diagram": {
          "title": "4 Trụ cột Gia cố Máy chủ Linux",
          "nodes": [
            "Khóa Root + Dùng sudo",
            "SSH Key-Only (Tắt mật khẩu)",
            "Firewall UFW (Default Deny)",
            "Cập nhật + Giám sát /var/log"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Máy chủ Linux chạy web nội bộ chỉ mở cổng 443 công khai, cổng 22 SSH chỉ chấp nhận khóa Ed25519 từ IP quản trị và bật tự động cập nhật bản vá bảo mật.",
        "threatAnalysis": "Để `PermitRootLogin yes` với mật khẩu yếu hoặc cấp quyền `chmod 777` tràn lan cho thư mục web làm tăng nghiêm trọng rủi ro chỉnh sửa tệp trái phép.",
        "mitigations": [
          "Cấp quyền tệp tối thiểu (ví dụ 640/600 cho tệp cấu hình bí mật, không bao giờ dùng 777 cho thư mục sản xuất).",
          "Bật cập nhật bảo mật tự động (unattended-upgrades) và giám sát nhật ký xác thực."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Kiểm tra ý nghĩa các mức quyền tệp Linux (600, 644, 755) và xác định cấu hình an toàn cho tệp khóa riêng tư SSH."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích mẫu nhật ký `/var/log/auth.log` giả lập trong Log Analyzer (Security Toolkit) để phát hiện đăng nhập thất bại lặp lại."
        },
        "incidentCase": "Log Linux ghi nhận hàng trăm lần thử đăng nhập SSH sai từ một IP giả lập → Chặn IP nguồn trên Firewall, chuyển SSH sang xác thực bằng khóa và tắt đăng nhập mật khẩu.",
        "quiz": [
          {
            "q": "Trong nội dung \"Kiến thức bảo mật hệ điều hành Linux\", thuật ngữ \"Least Privilege (sudo)\" được hiểu chính xác là gì?",
            "opts": [
              "Thực thi lệnh quản trị tạm thời có ghi nhật ký thay vì dùng tài khoản root liên tục",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Least Privilege (sudo)\" mang nghĩa \"Thực thi lệnh quản trị tạm thời có ghi nhật ký thay vì dùng tài khoản root liên tục\" — khái niệm nền tảng của Kiến thức bảo mật hệ điều hành Linux."
          },
          {
            "q": "Khái niệm \"SSH Key Authentication\" trong Kiến thức bảo mật hệ điều hành Linux dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Xác thực SSH bằng cặp khóa mật mã an toàn hơn mật khẩu truyền thống",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"SSH Key Authentication\" là \"Xác thực SSH bằng cặp khóa mật mã an toàn hơn mật khẩu truyền thống\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Kiến thức bảo mật hệ điều hành Linux\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Để `PermitRootLogin yes` với mật khẩu yếu hoặc cấp quyền `chmod 777` tràn lan cho thư mục web làm tăng nghiêm trọng rủi ro chỉnh sửa tệp trái phép.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Để `PermitRootLogin yes` với mật khẩu yếu hoặc cấp quyền `chmod 777` tràn lan cho thư mục web làm tăng nghiêm trọng rủi ro chỉnh sửa tệp trái phép.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Kiến thức bảo mật hệ điều hành Linux\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Cấp quyền tệp tối thiểu (ví dụ 640/600 cho tệp cấu hình bí mật, không bao giờ dùng 777 cho thư mục sản xuất)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Cấp quyền tệp tối thiểu (ví dụ 640/600 cho tệp cấu hình bí mật, không bao giờ dùng 777 cho thư mục sản xuất).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Kiến thức bảo mật hệ điều hành Linux\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Kiến thức bảo mật hệ điều hành Linux\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Kiến thức bảo mật hệ điều hành Linux\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CIS Distribution Independent Linux Benchmark",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CIS Distribution Independent Linux Benchmark."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Kiến thức bảo mật hệ điều hành Linux\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Kiến thức bảo mật hệ điều hành Linux\" (Câu 9)?",
            "opts": [
              "Linux vận hành phần lớn máy chủ web, cơ sở dữ liệu, container và hạ tầng đám mây. Nền tảng bảo mật Linux dựa trên phân quyền tệp (Owner/Group/Other với r-w-x), cơ chế nâng quyền có kiểm soát `sudo` và không đăng nhập trực tiếp bằng `root`.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Linux vận hành phần lớn máy chủ web, cơ sở dữ liệu, container và hạ tầng đám mây. Nền tảng bảo mật Linux dựa trên phân quyền tệp (Owner/Group/Other với r-w-x), cơ chế nâng quyền có kiểm soát `sudo` và không đăng nhập trực tiếp bằng `root`."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Kiến thức bảo mật hệ điều hành Linux\" (Câu 10)?",
            "opts": [
              "Bảo mật SSH là ưu tiên hàng đầu: tắt đăng nhập `root` qua SSH (`PermitRootLogin no`), ưu tiên xác thực bằng SSH Key thay mật khẩu, cấu hình tường lửa (UFW/nftables) và theo dõi nhật ký tại `/var/log/auth.log`.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Bảo mật SSH là ưu tiên hàng đầu: tắt đăng nhập `root` qua SSH (`PermitRootLogin no`), ưu tiên xác thực bằng SSH Key thay mật khẩu, cấu hình tường lửa (UFW/nftables) và theo dõi nhật ký tại `/var/log/auth.log`."
          }
        ],
        "summary": "Bảo mật Linux tập trung vào nguyên tắc tối thiểu với `sudo`, SSH Key, quyền tệp chuẩn mực, tường lửa và giám sát nhật ký.",
        "references": [
          "CIS Distribution Independent Linux Benchmark",
          "NIST SP 800-123 (Guide to General Server Security)"
        ]
      },
      {
        "id": 32,
        "title": "Bài 32. Quản lý bản vá và cấu hình bảo mật hệ thống",
        "simId": "cy-sim-defense-depth",
        "labModule": "soc",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Quản lý bản vá và cấu hình bảo mật hệ thống.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Quản lý bản vá và cấu hình bảo mật hệ thống trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Quản lý bản vá (Patch Management) là quy trình có hệ thống gồm: kiểm kê phần mềm/hệ điều hành, theo dõi thông báo lỗ hổng (CVE/CISA KEV), đánh giá mức độ ưu tiên, kiểm thử trên môi trường thử nghiệm và triển khai bản vá đúng hạn.",
          "Cấu hình bảo mật chuẩn hóa (Configuration Management / Baseline) ngăn chặn \"trôi cấu hình\" (Configuration Drift) khiến máy chủ dần mở thêm cổng hoặc tắt lớp bảo vệ theo thời gian.",
          "Với các lỗ hổng nghiêm trọng đang bị khai thác thực tế (Zero-Day hoặc CISA KEV), tổ chức cần quy trình vá khẩn cấp kết hợp biện pháp giảm thiểu tạm thời (Compensating Controls)."
        ],
        "glossary": [
          {
            "en": "Patch Management",
            "vi": "Quy trình theo dõi, kiểm thử và triển khai bản cập nhật vá lỗ hổng"
          },
          {
            "en": "Zero-Day Vulnerability",
            "vi": "Lỗ hổng mới phát hiện khi chưa có hoặc vừa có bản vá chính thức"
          },
          {
            "en": "Configuration Drift",
            "vi": "Sự sai lệch dần của cấu hình thực tế so với chuẩn an toàn ban đầu"
          },
          {
            "en": "Compensating Control",
            "vi": "Biện pháp bảo vệ bổ sung tạm thời khi chưa thể vá ngay lập tức"
          }
        ],
        "diagram": {
          "title": "Chu trình Quản lý Bản vá Chuẩn NIST",
          "nodes": [
            "1. Kiểm kê tài sản",
            "2. Phân loại ưu tiên rủi ro",
            "3. Kiểm thử môi trường Test",
            "4. Triển khai & Xác minh"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Định kỳ thứ Tư tuần thứ 2 hằng tháng (Patch Tuesday), bộ phận IT cập nhật bản vá trên nhóm máy thử nghiệm trước 48 giờ rồi mới triển khai đồng loạt toàn trường.",
        "threatAnalysis": "Trì hoãn cập nhật hệ điều hành, trình duyệt và thư viện phần mềm khiến các lỗ hổng đã công bố từ lâu vẫn tồn tại trên hệ thống.",
        "mitigations": [
          "Thiết lập lịch cập nhật định kỳ (SLA: lỗ hổng nghiêm trọng trong 24–72 giờ) và kiểm tra tự động tỷ lệ tuân thủ bản vá.",
          "Loại bỏ hoặc cô lập hoàn toàn các phần mềm/hệ điều hành đã hết vòng đời hỗ trợ (End-of-Life)."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Sử dụng CVSS v3.1 & Risk Calculator trong Security Toolkit để xếp thứ tự ưu tiên vá cho 4 lỗ hổng giả lập."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng quy trình Patch Management 5 bước cho hệ thống mạng trường học gồm máy chủ và 120 máy trạm."
        },
        "incidentCase": "Phát hiện máy chủ cũ chạy phần mềm hết hạn hỗ trợ chưa có bản vá → Cô lập vào VLAN hạn chế, chặn truy cập từ ngoài bằng Firewall và lập kế hoạch nâng cấp khẩn cấp.",
        "quiz": [
          {
            "q": "Trong nội dung \"Quản lý bản vá và cấu hình bảo mật hệ thống\", thuật ngữ \"Patch Management\" được hiểu chính xác là gì?",
            "opts": [
              "Quy trình theo dõi, kiểm thử và triển khai bản cập nhật vá lỗ hổng",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Patch Management\" mang nghĩa \"Quy trình theo dõi, kiểm thử và triển khai bản cập nhật vá lỗ hổng\" — khái niệm nền tảng của Quản lý bản vá và cấu hình bảo mật hệ thống."
          },
          {
            "q": "Khái niệm \"Zero-Day Vulnerability\" trong Quản lý bản vá và cấu hình bảo mật hệ thống dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Lỗ hổng mới phát hiện khi chưa có hoặc vừa có bản vá chính thức",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Zero-Day Vulnerability\" là \"Lỗ hổng mới phát hiện khi chưa có hoặc vừa có bản vá chính thức\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Quản lý bản vá và cấu hình bảo mật hệ thống\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Trì hoãn cập nhật hệ điều hành, trình duyệt và thư viện phần mềm khiến các lỗ hổng đã công bố từ lâu vẫn tồn tại trên hệ thống.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Trì hoãn cập nhật hệ điều hành, trình duyệt và thư viện phần mềm khiến các lỗ hổng đã công bố từ lâu vẫn tồn tại trên hệ thống.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Quản lý bản vá và cấu hình bảo mật hệ thống\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Thiết lập lịch cập nhật định kỳ (SLA: lỗ hổng nghiêm trọng trong 24–72 giờ) và kiểm tra tự động tỷ lệ tuân thủ bản vá."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Thiết lập lịch cập nhật định kỳ (SLA: lỗ hổng nghiêm trọng trong 24–72 giờ) và kiểm tra tự động tỷ lệ tuân thủ bản vá.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Quản lý bản vá và cấu hình bảo mật hệ thống\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Quản lý bản vá và cấu hình bảo mật hệ thống\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Quản lý bản vá và cấu hình bảo mật hệ thống\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-40 Rev. 4 (Guide to Enterprise Patch Management Planning)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-40 Rev. 4 (Guide to Enterprise Patch Management Planning)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Quản lý bản vá và cấu hình bảo mật hệ thống\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Quản lý bản vá và cấu hình bảo mật hệ thống\" (Câu 9)?",
            "opts": [
              "Quản lý bản vá (Patch Management) là quy trình có hệ thống gồm: kiểm kê phần mềm/hệ điều hành, theo dõi thông báo lỗ hổng (CVE/CISA KEV), đánh giá mức độ ưu tiên, kiểm thử trên môi trường thử nghiệm và triển khai bản vá đúng hạn.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Quản lý bản vá (Patch Management) là quy trình có hệ thống gồm: kiểm kê phần mềm/hệ điều hành, theo dõi thông báo lỗ hổng (CVE/CISA KEV), đánh giá mức độ ưu tiên, kiểm thử trên môi trường thử nghiệm và triển khai bản vá đúng hạn."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Quản lý bản vá và cấu hình bảo mật hệ thống\" (Câu 10)?",
            "opts": [
              "Cấu hình bảo mật chuẩn hóa (Configuration Management / Baseline) ngăn chặn \"trôi cấu hình\" (Configuration Drift) khiến máy chủ dần mở thêm cổng hoặc tắt lớp bảo vệ theo thời gian.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Cấu hình bảo mật chuẩn hóa (Configuration Management / Baseline) ngăn chặn \"trôi cấu hình\" (Configuration Drift) khiến máy chủ dần mở thêm cổng hoặc tắt lớp bảo vệ theo thời gian."
          }
        ],
        "summary": "Quản lý bản vá đúng quy trình và kiểm soát cấu hình chuẩn giúp đóng kín đa số lỗ hổng đã biết trước khi bị lợi dụng.",
        "references": [
          "NIST SP 800-40 Rev. 4 (Guide to Enterprise Patch Management Planning)",
          "CISA Known Exploited Vulnerabilities (KEV) Catalog"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 8 – CHƯƠNG 8. BẢO MẬT HỆ ĐIỀU HÀNH",
      "questions": [
        {
          "q": "[Chương 8 — Bài 29. Bảo mật Windows 11] Trong nội dung \"Bảo mật Windows 11\", thuật ngữ \"TPM 2.0 & Secure Boot\" được hiểu chính xác là gì?",
          "opts": [
            "Chip bảo mật phần cứng và khởi động an toàn chống mã độc tầng firmware",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"TPM 2.0 & Secure Boot\" mang nghĩa \"Chip bảo mật phần cứng và khởi động an toàn chống mã độc tầng firmware\" — khái niệm nền tảng của Bảo mật Windows 11."
        },
        {
          "q": "[Chương 8 — Bài 30. Bảo mật Windows Server] Trong nội dung \"Bảo mật Windows Server\", thuật ngữ \"Server Hardening\" được hiểu chính xác là gì?",
          "opts": [
            "Gia cố máy chủ theo chuẩn tối thiểu hóa dịch vụ và cấu hình an toàn",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Server Hardening\" mang nghĩa \"Gia cố máy chủ theo chuẩn tối thiểu hóa dịch vụ và cấu hình an toàn\" — khái niệm nền tảng của Bảo mật Windows Server."
        },
        {
          "q": "[Chương 8 — Bài 31. Kiến thức bảo mật hệ điều hành Linux] Trong nội dung \"Kiến thức bảo mật hệ điều hành Linux\", thuật ngữ \"Least Privilege (sudo)\" được hiểu chính xác là gì?",
          "opts": [
            "Thực thi lệnh quản trị tạm thời có ghi nhật ký thay vì dùng tài khoản root liên tục",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Least Privilege (sudo)\" mang nghĩa \"Thực thi lệnh quản trị tạm thời có ghi nhật ký thay vì dùng tài khoản root liên tục\" — khái niệm nền tảng của Kiến thức bảo mật hệ điều hành Linux."
        },
        {
          "q": "[Chương 8 — Bài 32. Quản lý bản vá và cấu hình bảo mật hệ thống] Trong nội dung \"Quản lý bản vá và cấu hình bảo mật hệ thống\", thuật ngữ \"Patch Management\" được hiểu chính xác là gì?",
          "opts": [
            "Quy trình theo dõi, kiểm thử và triển khai bản cập nhật vá lỗ hổng",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Patch Management\" mang nghĩa \"Quy trình theo dõi, kiểm thử và triển khai bản cập nhật vá lỗ hổng\" — khái niệm nền tảng của Quản lý bản vá và cấu hình bảo mật hệ thống."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 8 (CHƯƠNG 8. BẢO MẬT HỆ ĐIỀU HÀNH) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 8. BẢO MẬT HỆ ĐIỀU HÀNH.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 8 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 9,
    "title": "CHƯƠNG 9. BẢO MẬT HỆ THỐNG MẠNG",
    "desc": "Firewall lọc lưu lượng, phân đoạn VLAN, kiến trúc DMZ và bảo mật kết nối từ xa bằng VPN.",
    "lessons": [
      {
        "id": 33,
        "title": "Bài 33. Firewall và nguyên tắc lọc lưu lượng",
        "simId": "cy-sim-firewall",
        "labModule": "firewall",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Firewall và nguyên tắc lọc lưu lượng.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Firewall và nguyên tắc lọc lưu lượng trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Tường lửa (Firewall) là rào chắn kiểm soát lưu lượng đi vào (Inbound) và đi ra (Outbound) dựa trên tập quy tắc an ninh gồm: giao thức (TCP/UDP/ICMP), IP nguồn, IP đích, cổng dịch vụ và hành động (Allow/Block).",
          "Tường lửa thế hệ mới (NGFW — Next-Generation Firewall) bổ sung kiểm tra trạng thái phiên (Stateful Inspection), nhận diện ứng dụng tầng 7 và tích hợp IPS.",
          "Quy tắc Firewall thường được đánh giá theo thứ tự từ trên xuống dưới (First-Match) hoặc ưu tiên luật chặn (Block overrides Allow trên Windows Firewall); do đó sắp xếp thứ tự luật hợp lý và rà soát luật trùng lặp/quá rộng là kỹ năng bắt buộc."
        ],
        "glossary": [
          {
            "en": "Stateful Firewall",
            "vi": "Tường lửa theo dõi trạng thái phiên kết nối hợp lệ"
          },
          {
            "en": "NGFW",
            "vi": "Tường lửa thế hệ mới nhận diện ứng dụng và tích hợp chống xâm nhập"
          },
          {
            "en": "Inbound / Outbound Rule",
            "vi": "Luật lọc lưu lượng đi vào hoặc đi ra khỏi vùng mạng/máy chủ"
          },
          {
            "en": "Rule Shadowing",
            "vi": "Hiện tượng luật phía trên quá rộng che khuất làm luật phía dưới mất tác dụng"
          }
        ],
        "diagram": {
          "title": "Quy trình Lọc Gói tin qua Firewall",
          "nodes": [
            "Gói tin đến (Src/Dst/Proto/Port)",
            "So khớp từng luật theo thứ tự",
            "Allow → Cho đi qua",
            "Không khớp → Default Deny (Block)"
          ]
        },
        "visualGuide": "Mở phân hệ \"firewall\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Firewall biên của trường học cho phép máy trạm ra Internet cổng 80/443 (Outbound), cho phép truy cập từ ngoài vào Web Server DMZ cổng 443 (Inbound) và chặn toàn bộ kết nối trực tiếp vào mạng nội bộ.",
        "threatAnalysis": "Tạo luật tạm \"Allow Any → Any\" để sửa lỗi nhanh rồi quên xóa khiến tường lửa mất hoàn toàn tác dụng bảo vệ.",
        "mitigations": [
          "Luôn kết thúc bộ luật bằng quy tắc Default-Deny và ghi chú mục đích rõ ràng cho từng luật Allow.",
          "Định kỳ kiểm toán bộ luật Firewall để gỡ bỏ luật trùng lặp, luật quá rộng và luật hết hạn."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Firewall Lab, tạo 3 luật Inbound/Outbound, thay đổi thứ tự luật và chạy gói tin mô phỏng để kiểm chứng kết quả Allow/Block."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Chạy tính năng phát hiện luật trùng lặp/quá rộng trong Firewall Lab và chỉnh sửa để đạt bộ luật chuẩn sạch 0 cảnh báo."
        },
        "incidentCase": "Sự cố Firewall cấu hình sai chặn nhầm cổng DNS 53 khiến máy trạm không truy cập được web → Kiểm tra nhật ký Firewall, khôi phục luật Allow UDP/53 đúng đích DNS Server.",
        "quiz": [
          {
            "q": "Trong nội dung \"Firewall và nguyên tắc lọc lưu lượng\", thuật ngữ \"Stateful Firewall\" được hiểu chính xác là gì?",
            "opts": [
              "Tường lửa theo dõi trạng thái phiên kết nối hợp lệ",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Stateful Firewall\" mang nghĩa \"Tường lửa theo dõi trạng thái phiên kết nối hợp lệ\" — khái niệm nền tảng của Firewall và nguyên tắc lọc lưu lượng."
          },
          {
            "q": "Khái niệm \"NGFW\" trong Firewall và nguyên tắc lọc lưu lượng dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Tường lửa thế hệ mới nhận diện ứng dụng và tích hợp chống xâm nhập",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"NGFW\" là \"Tường lửa thế hệ mới nhận diện ứng dụng và tích hợp chống xâm nhập\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Firewall và nguyên tắc lọc lưu lượng\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Tạo luật tạm \"Allow Any → Any\" để sửa lỗi nhanh rồi quên xóa khiến tường lửa mất hoàn toàn tác dụng bảo vệ.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Tạo luật tạm \"Allow Any → Any\" để sửa lỗi nhanh rồi quên xóa khiến tường lửa mất hoàn toàn tác dụng bảo vệ.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Firewall và nguyên tắc lọc lưu lượng\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Luôn kết thúc bộ luật bằng quy tắc Default-Deny và ghi chú mục đích rõ ràng cho từng luật Allow."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Luôn kết thúc bộ luật bằng quy tắc Default-Deny và ghi chú mục đích rõ ràng cho từng luật Allow.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Firewall và nguyên tắc lọc lưu lượng\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Firewall và nguyên tắc lọc lưu lượng\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Firewall và nguyên tắc lọc lưu lượng\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-41 Rev. 1 (Guidelines on Firewalls and Firewall Policy)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-41 Rev. 1 (Guidelines on Firewalls and Firewall Policy)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Firewall và nguyên tắc lọc lưu lượng\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Firewall và nguyên tắc lọc lưu lượng\" (Câu 9)?",
            "opts": [
              "Tường lửa (Firewall) là rào chắn kiểm soát lưu lượng đi vào (Inbound) và đi ra (Outbound) dựa trên tập quy tắc an ninh gồm: giao thức (TCP/UDP/ICMP), IP nguồn, IP đích, cổng dịch vụ và hành động (Allow/Block).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Tường lửa (Firewall) là rào chắn kiểm soát lưu lượng đi vào (Inbound) và đi ra (Outbound) dựa trên tập quy tắc an ninh gồm: giao thức (TCP/UDP/ICMP), IP nguồn, IP đích, cổng dịch vụ và hành động (Allow/Block)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Firewall và nguyên tắc lọc lưu lượng\" (Câu 10)?",
            "opts": [
              "Tường lửa thế hệ mới (NGFW — Next-Generation Firewall) bổ sung kiểm tra trạng thái phiên (Stateful Inspection), nhận diện ứng dụng tầng 7 và tích hợp IPS.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Tường lửa thế hệ mới (NGFW — Next-Generation Firewall) bổ sung kiểm tra trạng thái phiên (Stateful Inspection), nhận diện ứng dụng tầng 7 và tích hợp IPS."
          }
        ],
        "summary": "Firewall lọc lưu lượng chính xác theo nguyên tắc Default-Deny và thứ tự luật rõ ràng là tuyến phòng thủ biên không thể thiếu.",
        "references": [
          "NIST SP 800-41 Rev. 1 (Guidelines on Firewalls and Firewall Policy)",
          "CIS Controls v8 – Control 12"
        ]
      },
      {
        "id": 34,
        "title": "Bài 34. VLAN và phân đoạn mạng",
        "simId": "cy-sim-vlan",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của VLAN và phân đoạn mạng.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến VLAN và phân đoạn mạng trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mạng phẳng (Flat Network — mọi máy tính, máy chủ, Wi-Fi khách đều nằm chung một miền quảng bá) rất nguy hiểm vì một thiết bị bị nhiễm mã độc có thể tiếp cận trực tiếp toàn bộ máy chủ.",
          "VLAN (Virtual Local Area Network — IEEE 802.1Q) chia một hạ tầng Switch vật lý thành nhiều mạng logic cô lập: ví dụ VLAN 10 Máy chủ, VLAN 20 Phòng máy học sinh, VLAN 30 Giáo viên, VLAN 40 Hành chính, VLAN 50 Wi-Fi khách.",
          "Lưu lượng giữa các VLAN bắt buộc phải đi qua Router/Firewall (Inter-VLAN Routing) có áp dụng danh sách kiểm soát truy cập (ACL), nhờ đó ngăn chặn hiệu quả sự di chuyển ngang (Lateral Movement)."
        ],
        "glossary": [
          {
            "en": "VLAN (IEEE 802.1Q)",
            "vi": "Mạng LAN ảo phân tách miền quảng bá ở tầng 2"
          },
          {
            "en": "Network Segmentation",
            "vi": "Phân đoạn mạng thành các vùng cô lập theo mức độ tin cậy"
          },
          {
            "en": "Flat Network",
            "vi": "Mạng phẳng không phân vùng — rủi ro lây lan sự cố rất cao"
          },
          {
            "en": "Inter-VLAN ACL",
            "vi": "Danh sách kiểm soát luồng dữ liệu được phép đi giữa các VLAN"
          }
        ],
        "diagram": {
          "title": "Phân đoạn Mạng Trường học theo VLAN",
          "nodes": [
            "VLAN 20 Học sinh / VLAN 50 Wi-Fi",
            "Switch 802.1Q Trunk",
            "Firewall Inter-VLAN ACL",
            "VLAN 10 Máy chủ (Chỉ mở đúng cổng)"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Học sinh kết nối Wi-Fi trường học (VLAN 50) chỉ truy cập được Internet và cổng web công khai, hoàn toàn bị chặn không thấy máy chủ Kế toán (VLAN 40) hay Domain Controller (VLAN 10).",
        "threatAnalysis": "Đặt chung Wi-Fi khách, camera IoT và máy chủ cơ sở dữ liệu trên cùng một mạng con khiến rủi ro từ thiết bị kém bảo mật lan sang tài sản lõi.",
        "mitigations": [
          "Tách tối thiểu 4 vùng mạng: Quản trị/Máy chủ, Người dùng nội bộ, Thiết bị IoT/Máy in, và Mạng khách (Guest).",
          "Áp dụng ACL chặt chẽ tại điểm định tuyến giữa các VLAN."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Tương tác mô phỏng VLAN để thử truyền gói tin giữa VLAN Học sinh và VLAN Máy chủ khi bật/tắt luật Inter-VLAN."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Trong Network Security Lab, thiết kế phân đoạn 4 VLAN cho mô hình Secure Smart School và chạy kiểm tra cấu hình chưa an toàn."
        },
        "incidentCase": "Phát hiện máy trạm phòng máy truy cập được vào cổng quản trị máy chủ lưu trữ → Kiểm tra VLAN ID và bổ sung luật chặn trên Firewall liên VLAN.",
        "quiz": [
          {
            "q": "Trong nội dung \"VLAN và phân đoạn mạng\", thuật ngữ \"VLAN (IEEE 802.1Q)\" được hiểu chính xác là gì?",
            "opts": [
              "Mạng LAN ảo phân tách miền quảng bá ở tầng 2",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"VLAN (IEEE 802.1Q)\" mang nghĩa \"Mạng LAN ảo phân tách miền quảng bá ở tầng 2\" — khái niệm nền tảng của VLAN và phân đoạn mạng."
          },
          {
            "q": "Khái niệm \"Network Segmentation\" trong VLAN và phân đoạn mạng dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Phân đoạn mạng thành các vùng cô lập theo mức độ tin cậy",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Network Segmentation\" là \"Phân đoạn mạng thành các vùng cô lập theo mức độ tin cậy\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"VLAN và phân đoạn mạng\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Đặt chung Wi-Fi khách, camera IoT và máy chủ cơ sở dữ liệu trên cùng một mạng con khiến rủi ro từ thiết bị kém bảo mật lan sang tài sản lõi.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Đặt chung Wi-Fi khách, camera IoT và máy chủ cơ sở dữ liệu trên cùng một mạng con khiến rủi ro từ thiết bị kém bảo mật lan sang tài sản lõi.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"VLAN và phân đoạn mạng\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Tách tối thiểu 4 vùng mạng: Quản trị/Máy chủ, Người dùng nội bộ, Thiết bị IoT/Máy in, và Mạng khách (Guest)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Tách tối thiểu 4 vùng mạng: Quản trị/Máy chủ, Người dùng nội bộ, Thiết bị IoT/Máy in, và Mạng khách (Guest).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"VLAN và phân đoạn mạng\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"VLAN và phân đoạn mạng\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"VLAN và phân đoạn mạng\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NSA Network Infrastructure Security Guide",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NSA Network Infrastructure Security Guide."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"VLAN và phân đoạn mạng\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"VLAN và phân đoạn mạng\" (Câu 9)?",
            "opts": [
              "Mạng phẳng (Flat Network — mọi máy tính, máy chủ, Wi-Fi khách đều nằm chung một miền quảng bá) rất nguy hiểm vì một thiết bị bị nhiễm mã độc có thể tiếp cận trực tiếp toàn bộ máy chủ.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mạng phẳng (Flat Network — mọi máy tính, máy chủ, Wi-Fi khách đều nằm chung một miền quảng bá) rất nguy hiểm vì một thiết bị bị nhiễm mã độc có thể tiếp cận trực tiếp toàn bộ máy chủ."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"VLAN và phân đoạn mạng\" (Câu 10)?",
            "opts": [
              "VLAN (Virtual Local Area Network — IEEE 802.1Q) chia một hạ tầng Switch vật lý thành nhiều mạng logic cô lập: ví dụ VLAN 10 Máy chủ, VLAN 20 Phòng máy học sinh, VLAN 30 Giáo viên, VLAN 40 Hành chính, VLAN 50 Wi-Fi khách.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: VLAN (Virtual Local Area Network — IEEE 802.1Q) chia một hạ tầng Switch vật lý thành nhiều mạng logic cô lập: ví dụ VLAN 10 Máy chủ, VLAN 20 Phòng máy học sinh, VLAN 30 Giáo viên, VLAN 40 Hành chính, VLAN 50 Wi-Fi khách."
          }
        ],
        "summary": "Phân đoạn mạng bằng VLAN và kiểm soát liên VLAN là bức tường ngăn cháy hiệu quả chặn lây lan sự cố trong mạng nội bộ.",
        "references": [
          "NSA Network Infrastructure Security Guide",
          "CIS Controls v8 – Control 12.2"
        ]
      },
      {
        "id": 35,
        "title": "Bài 35. DMZ và kiến trúc mạng an toàn",
        "simId": "cy-sim-dmz",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của DMZ và kiến trúc mạng an toàn.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến DMZ và kiến trúc mạng an toàn trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "DMZ (Demilitarized Zone — Vùng đệm) là phân đoạn mạng trung gian nằm giữa mạng ngoài không tin cậy (Internet) và mạng nội bộ nhạy cảm (Internal LAN).",
          "Các máy chủ phải tiếp nhận kết nối từ Internet (Web Server, Mail Gateway, Reverse Proxy) được đặt trong DMZ. Tuyệt đối KHÔNG đặt Database Server hay Domain Controller trong DMZ.",
          "Kiến trúc chuẩn chỉ cho phép Internet → DMZ (cổng 443), DMZ → Internal DB qua đúng 1 cổng ứng dụng được kiểm soát chặt, và CHẶN hoàn toàn kết nối khởi phát tùy tiện từ DMZ vào mạng nội bộ."
        ],
        "glossary": [
          {
            "en": "DMZ (Demilitarized Zone)",
            "vi": "Vùng mạng đệm tách biệt dịch vụ công khai khỏi mạng nội bộ"
          },
          {
            "en": "Reverse Proxy",
            "vi": "Máy chủ trung gian tiếp nhận yêu cầu ngoài trước khi chuyển tiếp an toàn vào trong"
          },
          {
            "en": "Screened Subnet",
            "vi": "Mạng con được bảo vệ bởi tường lửa hai lớp (ngoài và trong)"
          },
          {
            "en": "Trust Zone",
            "vi": "Phân vùng mạng theo mức độ tin cậy (Untrusted / DMZ / Trusted)"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Mạng 3 Vùng (Internet – DMZ – Internal)",
          "nodes": [
            "Internet (Untrusted)",
            "Firewall ngoài → DMZ (Web Server)",
            "Firewall trong (Chỉ mở cổng DB)",
            "Internal LAN (DB + DC + File)"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Website tuyển sinh của trường đặt trong DMZ; ngay cả khi ứng dụng web gặp lỗi, lớp tường lửa trong vẫn ngăn không cho truy cập thẳng vào Domain Controller hay dữ liệu hành chính.",
        "threatAnalysis": "Đặt máy chủ web công khai chung phân vùng với cơ sở dữ liệu và máy chủ nội bộ làm mất hoàn toàn lớp đệm phòng thủ.",
        "mitigations": [
          "Tách biệt Web Server/Reverse Proxy vào vùng DMZ riêng, giữ Database và Active Directory sâu trong Internal Zone.",
          "Chặn kết nối trực tiếp từ Internet tới Internal Zone và giám sát toàn bộ lưu lượng đi qua DMZ bằng IDS/IPS."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Chạy mô phỏng Kiến trúc DMZ và so sánh phạm vi ảnh hưởng khi máy chủ web nằm trong DMZ so với khi nằm chung mạng nội bộ."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Trong Network Security Lab, dựng hoàn chỉnh vùng DMZ chứa Web Server, đặt DB & DC ở Internal và kiểm tra bộ phát hiện cấu hình chưa an toàn."
        },
        "incidentCase": "Bộ kiểm tra kiến trúc cảnh báo Database Server đang đặt trong vùng DMZ → Di chuyển Database Server vào vùng Internal và cấu hình luật Firewall chỉ cho Web Server gọi đúng cổng DB.",
        "quiz": [
          {
            "q": "Trong nội dung \"DMZ và kiến trúc mạng an toàn\", thuật ngữ \"DMZ (Demilitarized Zone)\" được hiểu chính xác là gì?",
            "opts": [
              "Vùng mạng đệm tách biệt dịch vụ công khai khỏi mạng nội bộ",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"DMZ (Demilitarized Zone)\" mang nghĩa \"Vùng mạng đệm tách biệt dịch vụ công khai khỏi mạng nội bộ\" — khái niệm nền tảng của DMZ và kiến trúc mạng an toàn."
          },
          {
            "q": "Khái niệm \"Reverse Proxy\" trong DMZ và kiến trúc mạng an toàn dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Máy chủ trung gian tiếp nhận yêu cầu ngoài trước khi chuyển tiếp an toàn vào trong",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Reverse Proxy\" là \"Máy chủ trung gian tiếp nhận yêu cầu ngoài trước khi chuyển tiếp an toàn vào trong\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"DMZ và kiến trúc mạng an toàn\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Đặt máy chủ web công khai chung phân vùng với cơ sở dữ liệu và máy chủ nội bộ làm mất hoàn toàn lớp đệm phòng thủ.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Đặt máy chủ web công khai chung phân vùng với cơ sở dữ liệu và máy chủ nội bộ làm mất hoàn toàn lớp đệm phòng thủ.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"DMZ và kiến trúc mạng an toàn\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Tách biệt Web Server/Reverse Proxy vào vùng DMZ riêng, giữ Database và Active Directory sâu trong Internal Zone."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Tách biệt Web Server/Reverse Proxy vào vùng DMZ riêng, giữ Database và Active Directory sâu trong Internal Zone.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"DMZ và kiến trúc mạng an toàn\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"DMZ và kiến trúc mạng an toàn\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"DMZ và kiến trúc mạng an toàn\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-41 Rev. 1 – DMZ Architectures",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-41 Rev. 1 – DMZ Architectures."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"DMZ và kiến trúc mạng an toàn\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"DMZ và kiến trúc mạng an toàn\" (Câu 9)?",
            "opts": [
              "DMZ (Demilitarized Zone — Vùng đệm) là phân đoạn mạng trung gian nằm giữa mạng ngoài không tin cậy (Internet) và mạng nội bộ nhạy cảm (Internal LAN).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: DMZ (Demilitarized Zone — Vùng đệm) là phân đoạn mạng trung gian nằm giữa mạng ngoài không tin cậy (Internet) và mạng nội bộ nhạy cảm (Internal LAN)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"DMZ và kiến trúc mạng an toàn\" (Câu 10)?",
            "opts": [
              "Các máy chủ phải tiếp nhận kết nối từ Internet (Web Server, Mail Gateway, Reverse Proxy) được đặt trong DMZ. Tuyệt đối KHÔNG đặt Database Server hay Domain Controller trong DMZ.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các máy chủ phải tiếp nhận kết nối từ Internet (Web Server, Mail Gateway, Reverse Proxy) được đặt trong DMZ. Tuyệt đối KHÔNG đặt Database Server hay Domain Controller trong DMZ."
          }
        ],
        "summary": "Vùng đệm DMZ cô lập các máy chủ tiếp xúc Internet, bảo vệ an toàn các tài sản lõi bên trong mạng nội bộ.",
        "references": [
          "NIST SP 800-41 Rev. 1 – DMZ Architectures",
          "CISA Network Segmentation Guidance"
        ]
      },
      {
        "id": 36,
        "title": "Bài 36. VPN và bảo mật kết nối từ xa",
        "simId": "cy-sim-vpn",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của VPN và bảo mật kết nối từ xa.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến VPN và bảo mật kết nối từ xa trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "VPN (Virtual Private Network) thiết lập một đường hầm mã hóa (Encrypted Tunnel) xuyên qua mạng công cộng (Internet/Wi-Fi ngoài) để người dùng từ xa kết nối an toàn về mạng nội bộ tổ chức.",
          "Các giao thức VPN hiện đại được khuyến nghị gồm IPsec (IKEv2/ESP) và WireGuard nhờ mã hóa mạnh, hiệu năng cao và mã nguồn gọn nhẹ; cần tránh các giao thức cũ yếu như PPTP.",
          "Bảo mật truy cập từ xa theo chuẩn hiện đại yêu cầu kết hợp VPN với MFA, kiểm tra tình trạng thiết bị và áp dụng nguyên tắc phân quyền chỉ tới đúng ứng dụng cần làm việc (hướng tới ZTNA — Zero Trust Network Access)."
        ],
        "glossary": [
          {
            "en": "VPN Tunnel",
            "vi": "Đường hầm mã hóa bảo vệ gói tin khi đi qua mạng công cộng"
          },
          {
            "en": "IPsec / WireGuard",
            "vi": "Các giao thức VPN mã hóa hiện đại có độ tin cậy cao"
          },
          {
            "en": "Split Tunneling",
            "vi": "Cơ chế chỉ định tuyến lưu lượng nội bộ qua VPN (cần cân nhắc rủi ro chính sách)"
          },
          {
            "en": "ZTNA",
            "vi": "Truy cập mạng không tin cậy mặc định — cấp quyền theo từng ứng dụng cụ thể"
          }
        ],
        "diagram": {
          "title": "Đường hầm Mã hóa VPN từ xa về Tổ chức",
          "nodes": [
            "Nhân viên từ xa (MFA + VPN Client)",
            "Đường hầm mã hóa (IPsec/WireGuard)",
            "VPN Gateway / Firewall",
            "Tài nguyên Nội bộ được cấp phép"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Giáo viên làm việc từ nhà kết nối qua VPN trường học (có xác thực MFA) để truy cập hệ thống quản lý điểm nội bộ thay vì mở trực tiếp hệ thống đó ra Internet.",
        "threatAnalysis": "Dùng giao thức VPN lỗi thời (PPTP), không bật MFA cho tài khoản VPN hoặc dùng dịch vụ \"VPN miễn phí\" không rõ nguồn gốc dễ dẫn đến rò rỉ lưu lượng.",
        "mitigations": [
          "Triển khai VPN chuẩn (WireGuard/IPsec IKEv2) bắt buộc MFA và cập nhật bản vá thiết bị VPN Gateway kịp thời.",
          "Giới hạn quyền mạng của người dùng VPN chỉ tới đúng phân vùng được phép, ghi nhật ký toàn bộ phiên kết nối."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm mô phỏng VPN để quan sát gói tin được đóng gói mã hóa khi đi qua mạng Wi-Fi công cộng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "So sánh mô hình VPN truyền thống và ZTNA cho nhu cầu truy cập từ xa của 20 giáo viên trong dự án Secure Smart School."
        },
        "incidentCase": "Nhật ký VPN báo tài khoản đăng nhập từ vị trí địa lý bất thường lúc 3 giờ sáng → Ngắt phiên VPN, khóa tạm tài khoản để xác minh và kiểm tra log truy cập nội bộ.",
        "quiz": [
          {
            "q": "Trong nội dung \"VPN và bảo mật kết nối từ xa\", thuật ngữ \"VPN Tunnel\" được hiểu chính xác là gì?",
            "opts": [
              "Đường hầm mã hóa bảo vệ gói tin khi đi qua mạng công cộng",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"VPN Tunnel\" mang nghĩa \"Đường hầm mã hóa bảo vệ gói tin khi đi qua mạng công cộng\" — khái niệm nền tảng của VPN và bảo mật kết nối từ xa."
          },
          {
            "q": "Khái niệm \"IPsec / WireGuard\" trong VPN và bảo mật kết nối từ xa dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Các giao thức VPN mã hóa hiện đại có độ tin cậy cao",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"IPsec / WireGuard\" là \"Các giao thức VPN mã hóa hiện đại có độ tin cậy cao\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"VPN và bảo mật kết nối từ xa\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Dùng giao thức VPN lỗi thời (PPTP), không bật MFA cho tài khoản VPN hoặc dùng dịch vụ \"VPN miễn phí\" không rõ nguồn gốc dễ dẫn đến rò rỉ lưu lượng.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Dùng giao thức VPN lỗi thời (PPTP), không bật MFA cho tài khoản VPN hoặc dùng dịch vụ \"VPN miễn phí\" không rõ nguồn gốc dễ dẫn đến rò rỉ lưu lượng.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"VPN và bảo mật kết nối từ xa\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Triển khai VPN chuẩn (WireGuard/IPsec IKEv2) bắt buộc MFA và cập nhật bản vá thiết bị VPN Gateway kịp thời."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Triển khai VPN chuẩn (WireGuard/IPsec IKEv2) bắt buộc MFA và cập nhật bản vá thiết bị VPN Gateway kịp thời.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"VPN và bảo mật kết nối từ xa\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"VPN và bảo mật kết nối từ xa\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"VPN và bảo mật kết nối từ xa\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-77 Rev. 1 (Guide to IPsec VPNs)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-77 Rev. 1 (Guide to IPsec VPNs)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"VPN và bảo mật kết nối từ xa\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"VPN và bảo mật kết nối từ xa\" (Câu 9)?",
            "opts": [
              "VPN (Virtual Private Network) thiết lập một đường hầm mã hóa (Encrypted Tunnel) xuyên qua mạng công cộng (Internet/Wi-Fi ngoài) để người dùng từ xa kết nối an toàn về mạng nội bộ tổ chức.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: VPN (Virtual Private Network) thiết lập một đường hầm mã hóa (Encrypted Tunnel) xuyên qua mạng công cộng (Internet/Wi-Fi ngoài) để người dùng từ xa kết nối an toàn về mạng nội bộ tổ chức."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"VPN và bảo mật kết nối từ xa\" (Câu 10)?",
            "opts": [
              "Các giao thức VPN hiện đại được khuyến nghị gồm IPsec (IKEv2/ESP) và WireGuard nhờ mã hóa mạnh, hiệu năng cao và mã nguồn gọn nhẹ; cần tránh các giao thức cũ yếu như PPTP.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các giao thức VPN hiện đại được khuyến nghị gồm IPsec (IKEv2/ESP) và WireGuard nhờ mã hóa mạnh, hiệu năng cao và mã nguồn gọn nhẹ; cần tránh các giao thức cũ yếu như PPTP."
          }
        ],
        "summary": "VPN mã hóa đường truyền kết hợp MFA và giới hạn quyền truy cập giúp làm việc từ xa an toàn qua môi trường mạng công cộng.",
        "references": [
          "NIST SP 800-77 Rev. 1 (Guide to IPsec VPNs)",
          "CISA Selecting and Hardening Remote Access VPN Solutions"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 9 – CHƯƠNG 9. BẢO MẬT HỆ THỐNG MẠNG",
      "questions": [
        {
          "q": "[Chương 9 — Bài 33. Firewall và nguyên tắc lọc lưu lượng] Trong nội dung \"Firewall và nguyên tắc lọc lưu lượng\", thuật ngữ \"Stateful Firewall\" được hiểu chính xác là gì?",
          "opts": [
            "Tường lửa theo dõi trạng thái phiên kết nối hợp lệ",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Stateful Firewall\" mang nghĩa \"Tường lửa theo dõi trạng thái phiên kết nối hợp lệ\" — khái niệm nền tảng của Firewall và nguyên tắc lọc lưu lượng."
        },
        {
          "q": "[Chương 9 — Bài 34. VLAN và phân đoạn mạng] Trong nội dung \"VLAN và phân đoạn mạng\", thuật ngữ \"VLAN (IEEE 802.1Q)\" được hiểu chính xác là gì?",
          "opts": [
            "Mạng LAN ảo phân tách miền quảng bá ở tầng 2",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"VLAN (IEEE 802.1Q)\" mang nghĩa \"Mạng LAN ảo phân tách miền quảng bá ở tầng 2\" — khái niệm nền tảng của VLAN và phân đoạn mạng."
        },
        {
          "q": "[Chương 9 — Bài 35. DMZ và kiến trúc mạng an toàn] Trong nội dung \"DMZ và kiến trúc mạng an toàn\", thuật ngữ \"DMZ (Demilitarized Zone)\" được hiểu chính xác là gì?",
          "opts": [
            "Vùng mạng đệm tách biệt dịch vụ công khai khỏi mạng nội bộ",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"DMZ (Demilitarized Zone)\" mang nghĩa \"Vùng mạng đệm tách biệt dịch vụ công khai khỏi mạng nội bộ\" — khái niệm nền tảng của DMZ và kiến trúc mạng an toàn."
        },
        {
          "q": "[Chương 9 — Bài 36. VPN và bảo mật kết nối từ xa] Trong nội dung \"VPN và bảo mật kết nối từ xa\", thuật ngữ \"VPN Tunnel\" được hiểu chính xác là gì?",
          "opts": [
            "Đường hầm mã hóa bảo vệ gói tin khi đi qua mạng công cộng",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"VPN Tunnel\" mang nghĩa \"Đường hầm mã hóa bảo vệ gói tin khi đi qua mạng công cộng\" — khái niệm nền tảng của VPN và bảo mật kết nối từ xa."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 9 (CHƯƠNG 9. BẢO MẬT HỆ THỐNG MẠNG) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 9. BẢO MẬT HỆ THỐNG MẠNG.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 9 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 10,
    "title": "CHƯƠNG 10. BẢO MẬT MẠNG KHÔNG DÂY",
    "desc": "Nguyên lý Wi-Fi, chuẩn WPA2/WPA3, nguy cơ Wi-Fi công cộng và cấu hình Wi-Fi an toàn cho gia đình, trường học.",
    "lessons": [
      {
        "id": 37,
        "title": "Bài 37. Nguyên lý hoạt động của Wi-Fi",
        "simId": "cy-sim-vpn",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Nguyên lý hoạt động của Wi-Fi.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Nguyên lý hoạt động của Wi-Fi trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mạng không dây Wi-Fi (chuẩn IEEE 802.11: Wi-Fi 5/6/6E/7) truyền dữ liệu bằng sóng vô tuyến trên các băng tần 2.4 GHz, 5 GHz và 6 GHz thông qua điểm truy cập (Access Point — AP).",
          "Khác với cáp mạng vật lý giới hạn trong tường phòng, sóng vô tuyến lan tỏa ra ngoài phạm vi tòa nhà — bất kỳ thiết bị nào trong vùng phủ sóng đều có thể thu được tín hiệu nếu đường truyền không được mã hóa đúng chuẩn.",
          "Mỗi mạng Wi-Fi được định danh bằng tên SSID và địa chỉ BSSID của Access Point; trong môi trường trường học cần đặt vị trí AP hợp lý và kiểm soát công suất phát."
        ],
        "glossary": [
          {
            "en": "SSID / BSSID",
            "vi": "Tên mạng Wi-Fi hiển thị và địa chỉ MAC định danh Access Point"
          },
          {
            "en": "Access Point (AP)",
            "vi": "Thiết bị thu phát sóng kết nối máy trạm không dây vào mạng LAN"
          },
          {
            "en": "IEEE 802.11",
            "vi": "Bộ tiêu chuẩn kỹ thuật cho mạng cục bộ không dây Wi-Fi"
          },
          {
            "en": "Rogue Access Point",
            "vi": "Điểm truy cập Wi-Fi trái phép cắm vào mạng nội bộ mà không được phê duyệt"
          }
        ],
        "diagram": {
          "title": "Cơ chế Kết nối Wi-Fi An toàn",
          "nodes": [
            "Thiết bị Client",
            "Sóng vô tuyến mã hóa (AP)",
            "Xác thực WPA3 / 802.1X",
            "Switch VLAN Không dây"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Trường học bố trí Access Point gắn trần điều chỉnh công suất phủ vừa đủ trong khuôn viên lớp học và tách riêng SSID cho Giáo viên với SSID cho Học sinh.",
        "threatAnalysis": "Tự ý cắm bộ phát Wi-Fi cá nhân không bảo mật vào cổng mạng nội bộ (Rogue AP) tạo lỗ hổng vượt qua toàn bộ tường lửa.",
        "mitigations": [
          "Quản lý tập trung mọi Access Point, kiểm soát cổng Switch chống Rogue AP và luôn bật mã hóa không dây mạnh.",
          "Cập nhật firmware định kỳ cho bộ định tuyến và Access Point."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Trong Network Security Lab, thêm Access Point vào sơ đồ mạng và gắn vào VLAN Wi-Fi riêng biệt khỏi VLAN Máy chủ."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích sự khác nhau giữa môi trường truyền dẫn có dây và không dây về bề mặt tấn công và biện pháp kiểm soát."
        },
        "incidentCase": "Phát hiện một SSID lạ phát sóng mạnh trong khu vực văn phòng → Kiểm tra danh sách AP được cấp phép, ngắt cổng Switch chứa Rogue AP và rà soát nhật ký.",
        "quiz": [
          {
            "q": "Trong nội dung \"Nguyên lý hoạt động của Wi-Fi\", thuật ngữ \"SSID / BSSID\" được hiểu chính xác là gì?",
            "opts": [
              "Tên mạng Wi-Fi hiển thị và địa chỉ MAC định danh Access Point",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"SSID / BSSID\" mang nghĩa \"Tên mạng Wi-Fi hiển thị và địa chỉ MAC định danh Access Point\" — khái niệm nền tảng của Nguyên lý hoạt động của Wi-Fi."
          },
          {
            "q": "Khái niệm \"Access Point (AP)\" trong Nguyên lý hoạt động của Wi-Fi dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Thiết bị thu phát sóng kết nối máy trạm không dây vào mạng LAN",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Access Point (AP)\" là \"Thiết bị thu phát sóng kết nối máy trạm không dây vào mạng LAN\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Nguyên lý hoạt động của Wi-Fi\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Tự ý cắm bộ phát Wi-Fi cá nhân không bảo mật vào cổng mạng nội bộ (Rogue AP) tạo lỗ hổng vượt qua toàn bộ tường lửa.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Tự ý cắm bộ phát Wi-Fi cá nhân không bảo mật vào cổng mạng nội bộ (Rogue AP) tạo lỗ hổng vượt qua toàn bộ tường lửa.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Nguyên lý hoạt động của Wi-Fi\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Quản lý tập trung mọi Access Point, kiểm soát cổng Switch chống Rogue AP và luôn bật mã hóa không dây mạnh."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Quản lý tập trung mọi Access Point, kiểm soát cổng Switch chống Rogue AP và luôn bật mã hóa không dây mạnh.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Nguyên lý hoạt động của Wi-Fi\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Nguyên lý hoạt động của Wi-Fi\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Nguyên lý hoạt động của Wi-Fi\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-153 (Guidelines for Securing Wireless Local Area Networks)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-153 (Guidelines for Securing Wireless Local Area Networks)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Nguyên lý hoạt động của Wi-Fi\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nguyên lý hoạt động của Wi-Fi\" (Câu 9)?",
            "opts": [
              "Mạng không dây Wi-Fi (chuẩn IEEE 802.11: Wi-Fi 5/6/6E/7) truyền dữ liệu bằng sóng vô tuyến trên các băng tần 2.4 GHz, 5 GHz và 6 GHz thông qua điểm truy cập (Access Point — AP).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mạng không dây Wi-Fi (chuẩn IEEE 802.11: Wi-Fi 5/6/6E/7) truyền dữ liệu bằng sóng vô tuyến trên các băng tần 2.4 GHz, 5 GHz và 6 GHz thông qua điểm truy cập (Access Point — AP)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nguyên lý hoạt động của Wi-Fi\" (Câu 10)?",
            "opts": [
              "Khác với cáp mạng vật lý giới hạn trong tường phòng, sóng vô tuyến lan tỏa ra ngoài phạm vi tòa nhà — bất kỳ thiết bị nào trong vùng phủ sóng đều có thể thu được tín hiệu nếu đường truyền không được mã hóa đúng chuẩn.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Khác với cáp mạng vật lý giới hạn trong tường phòng, sóng vô tuyến lan tỏa ra ngoài phạm vi tòa nhà — bất kỳ thiết bị nào trong vùng phủ sóng đều có thể thu được tín hiệu nếu đường truyền không được mã hóa đúng chuẩn."
          }
        ],
        "summary": "Vì sóng Wi-Fi lan truyền trong không gian mở, mã hóa đường truyền mạnh và quản lý tập trung Access Point là yêu cầu bắt buộc.",
        "references": [
          "NIST SP 800-153 (Guidelines for Securing Wireless Local Area Networks)",
          "Wi-Fi Alliance Security Overview"
        ]
      },
      {
        "id": 38,
        "title": "Bài 38. WPA2, WPA3 và xác thực mạng không dây",
        "simId": "cy-sim-symmetric",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của WPA2, WPA3 và xác thực mạng không dây.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến WPA2, WPA3 và xác thực mạng không dây trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Lịch sử bảo mật Wi-Fi đi qua WEP (đã bị phá hoàn toàn, cấm dùng), WPA (lỗi thời), WPA2-AES (chuẩn phổ biến) và WPA3 (chuẩn mới nhất với cơ chế bắt tay SAE chống dò mật khẩu ngoại tuyến và bảo mật chuyển tiếp Forward Secrecy).",
          "Có 2 chế độ xác thực chính: Personal (PSK/SAE — dùng chung một mật khẩu cho gia đình, văn phòng nhỏ) và Enterprise (802.1X kết hợp máy chủ RADIUS — mỗi người dùng đăng nhập bằng tài khoản/chứng chỉ riêng, thu hồi được ngay từng cá nhân).",
          "Trong trường học và doanh nghiệp, WPA3-Enterprise (hoặc WPA2-Enterprise AES) vượt trội hơn nhiều vì không bị lộ mật khẩu dùng chung khi một người rời tổ chức."
        ],
        "glossary": [
          {
            "en": "WPA3-SAE",
            "vi": "Chuẩn bảo mật Wi-Fi thế hệ mới chống tấn công dò từ điển ngoại tuyến"
          },
          {
            "en": "802.1X / RADIUS",
            "vi": "Cơ chế xác thực Wi-Fi doanh nghiệp cấp tài khoản riêng cho từng người dùng"
          },
          {
            "en": "Forward Secrecy",
            "vi": "Bảo mật chuyển tiếp — giữ an toàn cho dữ liệu cũ ngay cả khi mật khẩu lộ về sau"
          },
          {
            "en": "WPS (Wi-Fi Protected Setup)",
            "vi": "Tính năng kết nối nhanh bằng mã PIN 8 số nên tắt vì có điểm yếu lịch sử"
          }
        ],
        "diagram": {
          "title": "So sánh Chế độ Xác thực Wi-Fi",
          "nodes": [
            "WEP/WPA (Ngừng dùng)",
            "WPA2-AES (Tối thiểu)",
            "WPA3-Personal (Gia đình)",
            "WPA3-Enterprise 802.1X (Trường học)"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Phòng giáo viên dùng WPA2/WPA3-Enterprise xác thực trực tiếp qua tài khoản miền trường học thay vì dán mật khẩu Wi-Fi chung lên tường.",
        "threatAnalysis": "Sử dụng WEP, mật khẩu Wi-Fi quá ngắn hoặc bật WPS khiến mạng không dây dễ bị truy cập trái phép.",
        "mitigations": [
          "Ưu tiên WPA3-Personal (hoặc WPA2-AES tối thiểu với mật khẩu ≥ 16 ký tự) cho gia đình; dùng 802.1X Enterprise cho tổ chức.",
          "Tắt hoàn toàn WPS và tắt quản trị Router từ phía mạng ngoài (WAN)."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "So sánh 4 chuẩn WEP, WPA, WPA2-AES và WPA3 về độ an toàn và kịch bản áp dụng phù hợp."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Thiết kế phương án phân tách 2 mạng Wi-Fi (GiaoVien dùng 802.1X VLAN 30 và HocSinh VLAN 20) cho Secure Smart School."
        },
        "incidentCase": "Phát hiện Access Point cũ đang chạy chế độ WEP → Chuyển ngay sang WPA2-AES/WPA3 hoặc thay thế thiết bị đạt chuẩn bảo mật mới.",
        "quiz": [
          {
            "q": "Trong nội dung \"WPA2, WPA3 và xác thực mạng không dây\", thuật ngữ \"WPA3-SAE\" được hiểu chính xác là gì?",
            "opts": [
              "Chuẩn bảo mật Wi-Fi thế hệ mới chống tấn công dò từ điển ngoại tuyến",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"WPA3-SAE\" mang nghĩa \"Chuẩn bảo mật Wi-Fi thế hệ mới chống tấn công dò từ điển ngoại tuyến\" — khái niệm nền tảng của WPA2, WPA3 và xác thực mạng không dây."
          },
          {
            "q": "Khái niệm \"802.1X / RADIUS\" trong WPA2, WPA3 và xác thực mạng không dây dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Cơ chế xác thực Wi-Fi doanh nghiệp cấp tài khoản riêng cho từng người dùng",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"802.1X / RADIUS\" là \"Cơ chế xác thực Wi-Fi doanh nghiệp cấp tài khoản riêng cho từng người dùng\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"WPA2, WPA3 và xác thực mạng không dây\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Sử dụng WEP, mật khẩu Wi-Fi quá ngắn hoặc bật WPS khiến mạng không dây dễ bị truy cập trái phép.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Sử dụng WEP, mật khẩu Wi-Fi quá ngắn hoặc bật WPS khiến mạng không dây dễ bị truy cập trái phép.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"WPA2, WPA3 và xác thực mạng không dây\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Ưu tiên WPA3-Personal (hoặc WPA2-AES tối thiểu với mật khẩu ≥ 16 ký tự) cho gia đình; dùng 802.1X Enterprise cho tổ chức."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Ưu tiên WPA3-Personal (hoặc WPA2-AES tối thiểu với mật khẩu ≥ 16 ký tự) cho gia đình; dùng 802.1X Enterprise cho tổ chức.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"WPA2, WPA3 và xác thực mạng không dây\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"WPA2, WPA3 và xác thực mạng không dây\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"WPA2, WPA3 và xác thực mạng không dây\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "Wi-Fi Alliance – WPA3 Specification",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như Wi-Fi Alliance – WPA3 Specification."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"WPA2, WPA3 và xác thực mạng không dây\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"WPA2, WPA3 và xác thực mạng không dây\" (Câu 9)?",
            "opts": [
              "Lịch sử bảo mật Wi-Fi đi qua WEP (đã bị phá hoàn toàn, cấm dùng), WPA (lỗi thời), WPA2-AES (chuẩn phổ biến) và WPA3 (chuẩn mới nhất với cơ chế bắt tay SAE chống dò mật khẩu ngoại tuyến và bảo mật chuyển tiếp Forward Secrecy).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Lịch sử bảo mật Wi-Fi đi qua WEP (đã bị phá hoàn toàn, cấm dùng), WPA (lỗi thời), WPA2-AES (chuẩn phổ biến) và WPA3 (chuẩn mới nhất với cơ chế bắt tay SAE chống dò mật khẩu ngoại tuyến và bảo mật chuyển tiếp Forward Secrecy)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"WPA2, WPA3 và xác thực mạng không dây\" (Câu 10)?",
            "opts": [
              "Có 2 chế độ xác thực chính: Personal (PSK/SAE — dùng chung một mật khẩu cho gia đình, văn phòng nhỏ) và Enterprise (802.1X kết hợp máy chủ RADIUS — mỗi người dùng đăng nhập bằng tài khoản/chứng chỉ riêng, thu hồi được ngay từng cá nhân).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Có 2 chế độ xác thực chính: Personal (PSK/SAE — dùng chung một mật khẩu cho gia đình, văn phòng nhỏ) và Enterprise (802.1X kết hợp máy chủ RADIUS — mỗi người dùng đăng nhập bằng tài khoản/chứng chỉ riêng, thu hồi được ngay từng cá nhân)."
          }
        ],
        "summary": "WPA3 và 802.1X Enterprise mang lại chuẩn bảo mật không dây hiện đại, bảo vệ dữ liệu truyền qua sóng vô tuyến trước nghe lén và truy cập trái phép.",
        "references": [
          "Wi-Fi Alliance – WPA3 Specification",
          "NIST SP 800-153"
        ]
      },
      {
        "id": 39,
        "title": "Bài 39. Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng",
        "simId": "cy-sim-vpn",
        "labModule": "phishing",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Wi-Fi miễn phí tại quán cà phê, sân bay, nhà ga thường không mã hóa hoặc dùng mật khẩu công khai cho tất cả mọi người, tạo điều kiện cho nguy cơ nghe lén nội mạng và điểm phát giả mạo (Evil Twin — đặt tên giống hệt Wi-Fi thật).",
          "Trang chào đăng nhập (Captive Portal) giả mạo có thể dụ người dùng nhập tài khoản mạng xã hội hoặc cài tệp chứng chỉ/ứng dụng lạ.",
          "Để an toàn khi ở ngoài, cần: tắt tự động kết nối Wi-Fi mở, luôn kiểm tra HTTPS trên mọi trang web, sử dụng VPN uy tín hoặc ưu tiên dữ liệu di động 4G/5G cho giao dịch ngân hàng và công việc nhạy cảm."
        ],
        "glossary": [
          {
            "en": "Evil Twin AP",
            "vi": "Trạm phát Wi-Fi giả mạo trùng tên SSID của điểm công cộng thật"
          },
          {
            "en": "Man-in-the-Middle (MitM)",
            "vi": "Nguy cơ xen giữa đường truyền để nghe lén hoặc chỉnh sửa dữ liệu"
          },
          {
            "en": "Captive Portal",
            "vi": "Trang chào yêu cầu xác nhận trước khi cấp Internet trên Wi-Fi công cộng"
          },
          {
            "en": "Client Isolation",
            "vi": "Chế độ ngăn các thiết bị cùng Wi-Fi nhìn thấy hoặc kết nối trực tiếp với nhau"
          }
        ],
        "diagram": {
          "title": "Nguyên tắc An toàn khi Dùng Wi-Fi Công cộng",
          "nodes": [
            "Tắt Auto-Join Wi-Fi mở",
            "Chỉ truy cập HTTPS + Bật VPN",
            "Tránh giao dịch tài chính trên Wi-Fi lạ",
            "Ưu tiên 4G/5G cá nhân"
          ]
        },
        "visualGuide": "Mở phân hệ \"phishing\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Khi cần chuyển khoản học phí ở sân bay, phụ huynh tắt Wi-Fi công cộng miễn phí và chuyển sang dùng mạng 4G/5G trực tiếp trên điện thoại.",
        "threatAnalysis": "Kết nối vào Wi-Fi miễn phí tên trùng quán cà phê rồi đăng nhập tài khoản không có HTTPS hoặc đồng ý bỏ qua cảnh báo chứng chỉ trình duyệt.",
        "mitigations": [
          "Tuyệt đối không bỏ qua cảnh báo chứng chỉ SSL/TLS trên trình duyệt khi dùng mạng lạ.",
          "Tắt chia sẻ tệp (File Sharing/AirDrop Everybody), đặt cấu hình mạng Windows sang Public Profile và bật VPN."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử mô phỏng VPN trên Wi-Fi công cộng để thấy sự khác biệt giữa dữ liệu lộ bản rõ và đường hầm mã hóa."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thành tình huống nhận diện trang Captive Portal giả mạo trong Phishing Awareness Lab."
        },
        "incidentCase": "Trình duyệt hiện cảnh báo \"Your connection is not private\" khi vừa nối Wi-Fi quán cà phê → Đóng trang ngay, ngắt Wi-Fi đó và chuyển sang 4G/5G.",
        "quiz": [
          {
            "q": "Trong nội dung \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\", thuật ngữ \"Evil Twin AP\" được hiểu chính xác là gì?",
            "opts": [
              "Trạm phát Wi-Fi giả mạo trùng tên SSID của điểm công cộng thật",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Evil Twin AP\" mang nghĩa \"Trạm phát Wi-Fi giả mạo trùng tên SSID của điểm công cộng thật\" — khái niệm nền tảng của Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng."
          },
          {
            "q": "Khái niệm \"Man-in-the-Middle (MitM)\" trong Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Nguy cơ xen giữa đường truyền để nghe lén hoặc chỉnh sửa dữ liệu",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Man-in-the-Middle (MitM)\" là \"Nguy cơ xen giữa đường truyền để nghe lén hoặc chỉnh sửa dữ liệu\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Kết nối vào Wi-Fi miễn phí tên trùng quán cà phê rồi đăng nhập tài khoản không có HTTPS hoặc đồng ý bỏ qua cảnh báo chứng chỉ trình duyệt.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Kết nối vào Wi-Fi miễn phí tên trùng quán cà phê rồi đăng nhập tài khoản không có HTTPS hoặc đồng ý bỏ qua cảnh báo chứng chỉ trình duyệt.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Tuyệt đối không bỏ qua cảnh báo chứng chỉ SSL/TLS trên trình duyệt khi dùng mạng lạ."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Tuyệt đối không bỏ qua cảnh báo chứng chỉ SSL/TLS trên trình duyệt khi dùng mạng lạ.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Securing Public Wi-Fi Connections",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Securing Public Wi-Fi Connections."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\" (Câu 9)?",
            "opts": [
              "Wi-Fi miễn phí tại quán cà phê, sân bay, nhà ga thường không mã hóa hoặc dùng mật khẩu công khai cho tất cả mọi người, tạo điều kiện cho nguy cơ nghe lén nội mạng và điểm phát giả mạo (Evil Twin — đặt tên giống hệt Wi-Fi thật).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Wi-Fi miễn phí tại quán cà phê, sân bay, nhà ga thường không mã hóa hoặc dùng mật khẩu công khai cho tất cả mọi người, tạo điều kiện cho nguy cơ nghe lén nội mạng và điểm phát giả mạo (Evil Twin — đặt tên giống hệt Wi-Fi thật)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\" (Câu 10)?",
            "opts": [
              "Trang chào đăng nhập (Captive Portal) giả mạo có thể dụ người dùng nhập tài khoản mạng xã hội hoặc cài tệp chứng chỉ/ứng dụng lạ.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Trang chào đăng nhập (Captive Portal) giả mạo có thể dụ người dùng nhập tài khoản mạng xã hội hoặc cài tệp chứng chỉ/ứng dụng lạ."
          }
        ],
        "summary": "Thận trọng trước Wi-Fi công cộng, tôn trọng cảnh báo HTTPS, dùng VPN hoặc 4G/5G cho tác vụ nhạy cảm giúp bảo vệ an toàn dữ liệu khi di chuyển.",
        "references": [
          "CISA Securing Public Wi-Fi Connections",
          "FTC – How to Safely Use Public Wi-Fi Networks"
        ]
      },
      {
        "id": 40,
        "title": "Bài 40. Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học",
        "simId": "cy-sim-vlan",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Gia cố Wi-Fi gia đình gồm 7 bước thiết yếu: đổi mật khẩu quản trị Router (không dùng admin/admin), bật WPA3/WPA2-AES với mật khẩu dài, tắt WPS, tắt quản trị từ xa (Remote Management), cập nhật firmware, bật mạng Guest Wi-Fi riêng cho khách/IoT và đổi DNS an toàn.",
          "Đối với mạng Wi-Fi trường học, cần bổ sung: tách VLAN Wi-Fi Học sinh – Giáo viên – Thiết bị quản trị, bật Client Isolation (ngăn máy học sinh quét nhau), áp dụng bộ lọc nội dung giáo dục và giới hạn băng thông công bằng.",
          "Ghi nhận nhật ký cấp phát DHCP/Wi-Fi kết hợp xác thực giúp truy vết và xử lý sự cố kỹ thuật nhanh chóng, minh bạch."
        ],
        "glossary": [
          {
            "en": "Guest Network",
            "vi": "Mạng Wi-Fi tách biệt dành cho khách hoặc thiết bị IoT, không vào được LAN chính"
          },
          {
            "en": "Firmware Update",
            "vi": "Cập nhật phần mềm lõi của Router/AP để vá lỗ hổng bảo mật"
          },
          {
            "en": "Remote Management",
            "vi": "Tính năng quản trị Router từ Internet — cần tắt ở mạng gia đình"
          },
          {
            "en": "AP Isolation",
            "vi": "Cô lập từng thiết bị khách không cho giao tiếp ngang trên cùng Wi-Fi"
          }
        ],
        "diagram": {
          "title": "Checklist 6 Bước Gia cố Router & Wi-Fi",
          "nodes": [
            "1. Đổi mật khẩu Admin Router",
            "2. Bật WPA3/WPA2-AES + Tắt WPS",
            "3. Tắt quản trị từ WAN",
            "4. Tách Guest/IoT + Cập nhật Firmware"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Gia đình tách camera an ninh và bóng đèn thông minh sang mạng Guest Wi-Fi riêng để bảo vệ máy tính làm việc và điện thoại trên mạng chính.",
        "threatAnalysis": "Giữ nguyên mật khẩu quản trị mặc định in sau đáy Router và không bao giờ cập nhật firmware tạo nguy cơ bị chiếm quyền đổi DNS.",
        "mitigations": [
          "Thực hiện kiểm tra định kỳ 6 tháng/lần: cập nhật firmware, rà soát danh sách thiết bị đang kết nối và thay mật khẩu Guest Wi-Fi.",
          "Bật Client Isolation trên Wi-Fi học sinh và tách hoàn toàn khỏi VLAN máy chủ."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Hoàn thành phần cấu hình mạng Wi-Fi trong dự án Secure Smart School trên Network Security Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Kiểm tra danh sách thiết bị Wi-Fi giả lập và lập bản cấu hình hoàn chỉnh cho mạng Wi-Fi 3 tầng của trường học."
        },
        "incidentCase": "Router gia đình tự chuyển hướng tìm kiếm sang trang quảng cáo lạ → Reset cài đặt gốc, cập nhật firmware mới nhất, đổi mật khẩu Admin mạnh và kiểm tra lại cấu hình DNS.",
        "quiz": [
          {
            "q": "Trong nội dung \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\", thuật ngữ \"Guest Network\" được hiểu chính xác là gì?",
            "opts": [
              "Mạng Wi-Fi tách biệt dành cho khách hoặc thiết bị IoT, không vào được LAN chính",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Guest Network\" mang nghĩa \"Mạng Wi-Fi tách biệt dành cho khách hoặc thiết bị IoT, không vào được LAN chính\" — khái niệm nền tảng của Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học."
          },
          {
            "q": "Khái niệm \"Firmware Update\" trong Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Cập nhật phần mềm lõi của Router/AP để vá lỗ hổng bảo mật",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Firmware Update\" là \"Cập nhật phần mềm lõi của Router/AP để vá lỗ hổng bảo mật\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Giữ nguyên mật khẩu quản trị mặc định in sau đáy Router và không bao giờ cập nhật firmware tạo nguy cơ bị chiếm quyền đổi DNS.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Giữ nguyên mật khẩu quản trị mặc định in sau đáy Router và không bao giờ cập nhật firmware tạo nguy cơ bị chiếm quyền đổi DNS.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Thực hiện kiểm tra định kỳ 6 tháng/lần: cập nhật firmware, rà soát danh sách thiết bị đang kết nối và thay mật khẩu Guest Wi-Fi."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Thực hiện kiểm tra định kỳ 6 tháng/lần: cập nhật firmware, rà soát danh sách thiết bị đang kết nối và thay mật khẩu Guest Wi-Fi.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
            "opts": [
              "Bảo vệ tính bí mật (C), toàn vẹn (I) và sẵn sàng (A) tùy theo bối cảnh áp dụng",
              "Chỉ làm tăng kích thước lưu trữ mà không bảo vệ dữ liệu",
              "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
              "Thay thế hoàn toàn đạo đức và nhận thức người dùng"
            ],
            "ans": 0,
            "exp": "Mọi cơ chế an ninh mạng đều hướng tới duy trì cân bằng 3 trụ cột CIA: Confidentiality, Integrity và Availability."
          },
          {
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
            "opts": [
              "Tự ý dò quét ngược máy chủ bên ngoài để trả đũa",
              "Ghi nhận nhật ký, khoanh vùng an toàn và báo cáo cho bộ phận quản trị/SOC theo quy trình",
              "Xóa sạch toàn bộ nhật ký hệ thống để che giấu sự cố",
              "Đăng tải dữ liệu người dùng lên mạng xã hội"
            ],
            "ans": 1,
            "exp": "Quy trình ứng phó chuẩn yêu cầu bảo toàn chứng cứ nhật ký, cô lập an toàn và báo cáo đúng thẩm quyền."
          },
          {
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Securing Your Home Network",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Securing Your Home Network."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\" trong môi trường học tập là gì?",
            "opts": [
              "Kiểm thử trực tiếp lên hệ thống công cộng chưa được phép",
              "Nhập mật khẩu cá nhân thật vào công cụ mô phỏng",
              "Tải mã độc thật về máy cá nhân để thử nghiệm",
              "Chỉ thực hành trên môi trường mô phỏng cô lập với dữ liệu giả lập và tuân thủ pháp luật"
            ],
            "ans": 3,
            "exp": "An ninh mạng chuyên nghiệp đặt đạo đức nghề nghiệp, sự cho phép hợp pháp và môi trường cô lập lên hàng đầu."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\" (Câu 9)?",
            "opts": [
              "Gia cố Wi-Fi gia đình gồm 7 bước thiết yếu: đổi mật khẩu quản trị Router (không dùng admin/admin), bật WPA3/WPA2-AES với mật khẩu dài, tắt WPS, tắt quản trị từ xa (Remote Management), cập nhật firmware, bật mạng Guest Wi-Fi riêng cho khách/IoT và đổi DNS an toàn.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Gia cố Wi-Fi gia đình gồm 7 bước thiết yếu: đổi mật khẩu quản trị Router (không dùng admin/admin), bật WPA3/WPA2-AES với mật khẩu dài, tắt WPS, tắt quản trị từ xa (Remote Management), cập nhật firmware, bật mạng Guest Wi-Fi riêng cho khách/IoT và đổi DNS an toàn."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\" (Câu 10)?",
            "opts": [
              "Đối với mạng Wi-Fi trường học, cần bổ sung: tách VLAN Wi-Fi Học sinh – Giáo viên – Thiết bị quản trị, bật Client Isolation (ngăn máy học sinh quét nhau), áp dụng bộ lọc nội dung giáo dục và giới hạn băng thông công bằng.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Đối với mạng Wi-Fi trường học, cần bổ sung: tách VLAN Wi-Fi Học sinh – Giáo viên – Thiết bị quản trị, bật Client Isolation (ngăn máy học sinh quét nhau), áp dụng bộ lọc nội dung giáo dục và giới hạn băng thông công bằng."
          }
        ],
        "summary": "Cấu hình chuẩn Router, tách mạng Guest/VLAN, bật Client Isolation và cập nhật firmware biến Wi-Fi gia đình và trường học thành môi trường an toàn.",
        "references": [
          "CISA Securing Your Home Network",
          "NSA Best Practices for Keeping Your Home Network Secure"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 10 – CHƯƠNG 10. BẢO MẬT MẠNG KHÔNG DÂY",
      "questions": [
        {
          "q": "[Chương 10 — Bài 37. Nguyên lý hoạt động của Wi-Fi] Trong nội dung \"Nguyên lý hoạt động của Wi-Fi\", thuật ngữ \"SSID / BSSID\" được hiểu chính xác là gì?",
          "opts": [
            "Tên mạng Wi-Fi hiển thị và địa chỉ MAC định danh Access Point",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"SSID / BSSID\" mang nghĩa \"Tên mạng Wi-Fi hiển thị và địa chỉ MAC định danh Access Point\" — khái niệm nền tảng của Nguyên lý hoạt động của Wi-Fi."
        },
        {
          "q": "[Chương 10 — Bài 38. WPA2, WPA3 và xác thực mạng không dây] Trong nội dung \"WPA2, WPA3 và xác thực mạng không dây\", thuật ngữ \"WPA3-SAE\" được hiểu chính xác là gì?",
          "opts": [
            "Chuẩn bảo mật Wi-Fi thế hệ mới chống tấn công dò từ điển ngoại tuyến",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"WPA3-SAE\" mang nghĩa \"Chuẩn bảo mật Wi-Fi thế hệ mới chống tấn công dò từ điển ngoại tuyến\" — khái niệm nền tảng của WPA2, WPA3 và xác thực mạng không dây."
        },
        {
          "q": "[Chương 10 — Bài 39. Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng] Trong nội dung \"Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng\", thuật ngữ \"Evil Twin AP\" được hiểu chính xác là gì?",
          "opts": [
            "Trạm phát Wi-Fi giả mạo trùng tên SSID của điểm công cộng thật",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Evil Twin AP\" mang nghĩa \"Trạm phát Wi-Fi giả mạo trùng tên SSID của điểm công cộng thật\" — khái niệm nền tảng của Nhận diện nguy cơ khi sử dụng Wi-Fi công cộng."
        },
        {
          "q": "[Chương 10 — Bài 40. Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học] Trong nội dung \"Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học\", thuật ngữ \"Guest Network\" được hiểu chính xác là gì?",
          "opts": [
            "Mạng Wi-Fi tách biệt dành cho khách hoặc thiết bị IoT, không vào được LAN chính",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Guest Network\" mang nghĩa \"Mạng Wi-Fi tách biệt dành cho khách hoặc thiết bị IoT, không vào được LAN chính\" — khái niệm nền tảng của Cấu hình và bảo vệ mạng Wi-Fi gia đình, trường học."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 10 (CHƯƠNG 10. BẢO MẬT MẠNG KHÔNG DÂY) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 10. BẢO MẬT MẠNG KHÔNG DÂY.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 10 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
