/* Học viện CodeHub — Cybersecurity Curriculum (CYBER_CHAPTERS_P1) */
(function(g){
  g.CYBER_CHAPTERS_P1 = [
  {
    "id": 1,
    "title": "CHƯƠNG 1. TỔNG QUAN VỀ AN NINH MẠNG",
    "desc": "Khái niệm nền tảng, vai trò xã hội số, mô hình CIA và lộ trình nghề nghiệp an ninh mạng.",
    "lessons": [
      {
        "id": 1,
        "title": "Bài 1. Giới thiệu an ninh mạng và an toàn thông tin",
        "simId": "cy-sim-cia",
        "labModule": "dashboard",
        "domain": "foundation",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Giới thiệu an ninh mạng và an toàn thông tin.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Giới thiệu an ninh mạng và an toàn thông tin trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "An toàn thông tin (Information Security) là việc bảo vệ thông tin ở mọi dạng (số hóa, giấy tờ, truyền tải, lưu trữ) khỏi truy cập trái phép, sửa đổi hoặc gián đoạn. An ninh mạng (Cybersecurity) là tập con trọng yếu tập trung bảo vệ hệ thống mạng, thiết bị, ứng dụng và dữ liệu trong không gian mạng.",
          "Trong hệ thống hiện đại, an ninh mạng kết hợp hài hòa 3 yếu tố: Con người (nhận thức, đào tạo), Quy trình (chính sách, ứng phó sự cố) và Công nghệ (tường lửa, mã hóa, giám sát SOC).",
          "Định hướng học tập chuẩn quốc tế tập trung vào Phòng thủ (Blue Team), Quản trị rủi ro và Bảo vệ hệ thống hợp pháp — tuyệt đối không xâm nhập trái phép tài nguyên của tổ chức, cá nhân khác."
        ],
        "glossary": [
          {
            "en": "Cybersecurity",
            "vi": "An ninh mạng — bảo vệ hệ thống kết nối mạng khỏi mối đe dọa số"
          },
          {
            "en": "Information Security (InfoSec)",
            "vi": "An toàn thông tin — bảo vệ thông tin ở mọi định dạng"
          },
          {
            "en": "Blue Team",
            "vi": "Đội phòng thủ chịu trách nhiệm giám sát, bảo vệ và ứng phó sự cố"
          },
          {
            "en": "Attack Surface",
            "vi": "Bề mặt tấn công — tổng các điểm có thể bị lợi dụng trên hệ thống"
          }
        ],
        "diagram": {
          "title": "3 Trụ cột An ninh mạng toàn diện",
          "nodes": [
            "Con người (Nhận thức)",
            "Quy trình (Chính sách & IR)",
            "Công nghệ (Firewall/Crypto/SOC)",
            "Hệ thống An toàn"
          ]
        },
        "visualGuide": "Mở phân hệ \"dashboard\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Một trường học triển khai cổng học tập trực tuyến cần bảo vệ điểm số học sinh, tài khoản giáo viên và bảo đảm hệ thống không gián đoạn trong kỳ thi học kỳ.",
        "threatAnalysis": "Cấu hình mặc định thiếu bảo mật, tài khoản yếu hoặc thiếu giám sát có thể dẫn đến rò rỉ dữ liệu cá nhân và gián đoạn dịch vụ.",
        "mitigations": [
          "Áp dụng phòng thủ nhiều lớp kết hợp nhận thức người dùng, phân quyền tối thiểu và cập nhật bản vá định kỳ.",
          "Thiết lập giám sát nhật ký tập trung và kế hoạch sao lưu phục hồi dữ liệu."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Dashboard SOC trong Cybersecurity Lab, quan sát danh sách vùng mạng trường học giả lập và ghi lại 3 loại cảnh báo đang có."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Lập sơ đồ phân loại tài sản cần bảo vệ cho hệ thống trường học số theo 3 yếu tố Con người – Quy trình – Công nghệ."
        },
        "incidentCase": "Phát hiện một máy trạm phòng máy cài phần mềm không rõ nguồn gốc → Áp dụng nguyên tắc cô lập, kiểm tra nhật ký và báo cáo quản trị viên.",
        "quiz": [
          {
            "q": "Trong nội dung \"Giới thiệu an ninh mạng và an toàn thông tin\", thuật ngữ \"Cybersecurity\" được hiểu chính xác là gì?",
            "opts": [
              "An ninh mạng — bảo vệ hệ thống kết nối mạng khỏi mối đe dọa số",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Cybersecurity\" mang nghĩa \"An ninh mạng — bảo vệ hệ thống kết nối mạng khỏi mối đe dọa số\" — khái niệm nền tảng của Giới thiệu an ninh mạng và an toàn thông tin."
          },
          {
            "q": "Khái niệm \"Information Security (InfoSec)\" trong Giới thiệu an ninh mạng và an toàn thông tin dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "An toàn thông tin — bảo vệ thông tin ở mọi định dạng",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Information Security (InfoSec)\" là \"An toàn thông tin — bảo vệ thông tin ở mọi định dạng\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Giới thiệu an ninh mạng và an toàn thông tin\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Cấu hình mặc định thiếu bảo mật, tài khoản yếu hoặc thiếu giám sát có thể dẫn đến rò rỉ dữ liệu cá nhân và gián đoạn dịch vụ.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Cấu hình mặc định thiếu bảo mật, tài khoản yếu hoặc thiếu giám sát có thể dẫn đến rò rỉ dữ liệu cá nhân và gián đoạn dịch vụ.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Giới thiệu an ninh mạng và an toàn thông tin\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Áp dụng phòng thủ nhiều lớp kết hợp nhận thức người dùng, phân quyền tối thiểu và cập nhật bản vá định kỳ."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Áp dụng phòng thủ nhiều lớp kết hợp nhận thức người dùng, phân quyền tối thiểu và cập nhật bản vá định kỳ.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Giới thiệu an ninh mạng và an toàn thông tin\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Giới thiệu an ninh mạng và an toàn thông tin\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Giới thiệu an ninh mạng và an toàn thông tin\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST Cybersecurity Framework (CSF) 2.0 (2024)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST Cybersecurity Framework (CSF) 2.0 (2024)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Giới thiệu an ninh mạng và an toàn thông tin\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Giới thiệu an ninh mạng và an toàn thông tin\" (Câu 9)?",
            "opts": [
              "An toàn thông tin (Information Security) là việc bảo vệ thông tin ở mọi dạng (số hóa, giấy tờ, truyền tải, lưu trữ) khỏi truy cập trái phép, sửa đổi hoặc gián đoạn. An ninh mạng (Cybersecurity) là tập con trọng yếu tập trung bảo vệ hệ thống mạng, thiết bị, ứng dụng và dữ liệu trong không gian mạng.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: An toàn thông tin (Information Security) là việc bảo vệ thông tin ở mọi dạng (số hóa, giấy tờ, truyền tải, lưu trữ) khỏi truy cập trái phép, sửa đổi hoặc gián đoạn. An ninh mạng (Cybersecurity) là tập con trọng yếu tập trung bảo vệ hệ thống mạng, thiết bị, ứng dụng và dữ liệu trong không gian mạng."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Giới thiệu an ninh mạng và an toàn thông tin\" (Câu 10)?",
            "opts": [
              "Trong hệ thống hiện đại, an ninh mạng kết hợp hài hòa 3 yếu tố: Con người (nhận thức, đào tạo), Quy trình (chính sách, ứng phó sự cố) và Công nghệ (tường lửa, mã hóa, giám sát SOC).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Trong hệ thống hiện đại, an ninh mạng kết hợp hài hòa 3 yếu tố: Con người (nhận thức, đào tạo), Quy trình (chính sách, ứng phó sự cố) và Công nghệ (tường lửa, mã hóa, giám sát SOC)."
          }
        ],
        "summary": "An ninh mạng là nền tảng bảo vệ tài sản số thông qua phối hợp chặt chẽ giữa Con người, Quy trình và Công nghệ theo định hướng phòng thủ hợp pháp.",
        "references": [
          "NIST Cybersecurity Framework (CSF) 2.0 (2024)",
          "CISA Cybersecurity Essentials",
          "Luật An ninh mạng Việt Nam (24/2018/QH14)"
        ]
      },
      {
        "id": 2,
        "title": "Bài 2. Vai trò của an ninh mạng trong xã hội số",
        "simId": "cy-sim-defense-depth",
        "labModule": "dashboard",
        "domain": "foundation",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Vai trò của an ninh mạng trong xã hội số.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Vai trò của an ninh mạng trong xã hội số trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Chuyển đổi số đưa giáo dục, y tế, tài chính, thương mại điện tử và dịch vụ công lên môi trường trực tuyến, khiến an ninh mạng trở thành điều kiện tiên quyết để tạo dựng niềm tin số (Digital Trust).",
          "Một sự cố gián đoạn mạng hoặc rò rỉ dữ liệu không chỉ gây thiệt hại tài chính mà còn ảnh hưởng trực tiếp đến quyền riêng tư, uy tín tổ chức và an toàn cộng đồng.",
          "Xây dựng văn hóa an toàn thông tin ngay từ bậc THPT và đại học giúp mỗi công dân số tự bảo vệ mình và đóng góp vào không gian mạng lành mạnh."
        ],
        "glossary": [
          {
            "en": "Digital Trust",
            "vi": "Niềm tin số của người dùng đối với dịch vụ trực tuyến"
          },
          {
            "en": "Critical Infrastructure",
            "vi": "Hạ tầng thông tin quan trọng (điện, nước, y tế, tài chính, giáo dục)"
          },
          {
            "en": "Data Privacy",
            "vi": "Quyền riêng tư và bảo vệ dữ liệu cá nhân"
          },
          {
            "en": "Resilience",
            "vi": "Khả năng chống chịu và phục hồi nhanh sau sự cố"
          }
        ],
        "diagram": {
          "title": "Tác động của An ninh mạng trong Xã hội số",
          "nodes": [
            "Dịch vụ số (Giáo dục/Y tế/Ngân hàng)",
            "Bảo vệ Dữ liệu & Hạ tầng",
            "Duy trì Sẵn sàng 24/7",
            "Niềm tin số bền vững"
          ]
        },
        "visualGuide": "Mở phân hệ \"dashboard\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Bệnh viện lưu trữ hồ sơ bệnh án điện tử cần bảo mật tuyệt đối quyền riêng tư bệnh nhân đồng thời đảm bảo bác sĩ luôn truy cập được kịp thời.",
        "threatAnalysis": "Rò rỉ dữ liệu cá nhân diện rộng hoặc ngừng trệ hạ tầng trọng yếu do tấn công mã hóa dữ liệu hoặc lỗi vận hành.",
        "mitigations": [
          "Phân loại dữ liệu nhạy cảm và áp dụng kiểm soát truy cập chặt chẽ theo vai trò.",
          "Đào tạo định kỳ kỹ năng an toàn thông tin cho toàn bộ người dùng trong tổ chức."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm mô phỏng Bảo mật nhiều lớp (Defense in Depth) bằng cách bật/tắt từng lớp phòng vệ và quan sát tỷ lệ giảm rủi ro."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Đánh giá tác động nếu một nền tảng thi trực tuyến bị gián đoạn 2 giờ và đề xuất 4 giải pháp tăng khả năng phục hồi (Resilience)."
        },
        "incidentCase": "Cổng thông báo phụ huynh gặp lượng truy cập bất thường gây chậm → Kích hoạt phân tích lưu lượng, bộ lọc Rate Limit và thông báo minh bạch.",
        "quiz": [
          {
            "q": "Trong nội dung \"Vai trò của an ninh mạng trong xã hội số\", thuật ngữ \"Digital Trust\" được hiểu chính xác là gì?",
            "opts": [
              "Niềm tin số của người dùng đối với dịch vụ trực tuyến",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Digital Trust\" mang nghĩa \"Niềm tin số của người dùng đối với dịch vụ trực tuyến\" — khái niệm nền tảng của Vai trò của an ninh mạng trong xã hội số."
          },
          {
            "q": "Khái niệm \"Critical Infrastructure\" trong Vai trò của an ninh mạng trong xã hội số dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Hạ tầng thông tin quan trọng (điện, nước, y tế, tài chính, giáo dục)",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Critical Infrastructure\" là \"Hạ tầng thông tin quan trọng (điện, nước, y tế, tài chính, giáo dục)\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Vai trò của an ninh mạng trong xã hội số\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Rò rỉ dữ liệu cá nhân diện rộng hoặc ngừng trệ hạ tầng trọng yếu do tấn công mã hóa dữ liệu hoặc lỗi vận hành.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Rò rỉ dữ liệu cá nhân diện rộng hoặc ngừng trệ hạ tầng trọng yếu do tấn công mã hóa dữ liệu hoặc lỗi vận hành.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Vai trò của an ninh mạng trong xã hội số\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Phân loại dữ liệu nhạy cảm và áp dụng kiểm soát truy cập chặt chẽ theo vai trò."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Phân loại dữ liệu nhạy cảm và áp dụng kiểm soát truy cập chặt chẽ theo vai trò.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Vai trò của an ninh mạng trong xã hội số\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Vai trò của an ninh mạng trong xã hội số\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Vai trò của an ninh mạng trong xã hội số\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST CSF 2.0 – Govern Function",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST CSF 2.0 – Govern Function."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Vai trò của an ninh mạng trong xã hội số\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Vai trò của an ninh mạng trong xã hội số\" (Câu 9)?",
            "opts": [
              "Chuyển đổi số đưa giáo dục, y tế, tài chính, thương mại điện tử và dịch vụ công lên môi trường trực tuyến, khiến an ninh mạng trở thành điều kiện tiên quyết để tạo dựng niềm tin số (Digital Trust).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Chuyển đổi số đưa giáo dục, y tế, tài chính, thương mại điện tử và dịch vụ công lên môi trường trực tuyến, khiến an ninh mạng trở thành điều kiện tiên quyết để tạo dựng niềm tin số (Digital Trust)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Vai trò của an ninh mạng trong xã hội số\" (Câu 10)?",
            "opts": [
              "Một sự cố gián đoạn mạng hoặc rò rỉ dữ liệu không chỉ gây thiệt hại tài chính mà còn ảnh hưởng trực tiếp đến quyền riêng tư, uy tín tổ chức và an toàn cộng đồng.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Một sự cố gián đoạn mạng hoặc rò rỉ dữ liệu không chỉ gây thiệt hại tài chính mà còn ảnh hưởng trực tiếp đến quyền riêng tư, uy tín tổ chức và an toàn cộng đồng."
          }
        ],
        "summary": "An ninh mạng là lá chắn bảo vệ niềm tin số, quyền riêng tư công dân và sự vận hành liên tục của mọi lĩnh vực trong xã hội hiện đại.",
        "references": [
          "NIST CSF 2.0 – Govern Function",
          "CISA Securing Critical Infrastructure",
          "Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân"
        ]
      },
      {
        "id": 3,
        "title": "Bài 3. Mô hình CIA: Confidentiality, Integrity, Availability",
        "simId": "cy-sim-cia",
        "labModule": "toolkit",
        "domain": "foundation",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Mô hình CIA: Confidentiality, Integrity, Availability.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Mô hình CIA: Confidentiality, Integrity, Availability trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Bộ ba CIA (CIA Triad) là mô hình kinh điển định nghĩa 3 mục tiêu cốt lõi của an toàn thông tin: Confidentiality (Tính bí mật), Integrity (Tính toàn vẹn) và Availability (Tính sẵn sàng).",
          "Confidentiality bảo đảm chỉ chủ thể được cấp quyền mới đọc được dữ liệu (thông qua mã hóa, xác thực, phân quyền). Integrity bảo đảm dữ liệu không bị sửa đổi trái phép trong quá trình lưu trữ hay truyền tải (dùng hàm băm SHA-256, chữ ký số, kiểm soát phiên bản).",
          "Availability bảo đảm hệ thống và dữ liệu luôn sẵn sàng phục vụ người dùng hợp pháp khi cần (dùng dự phòng, sao lưu 3-2-1, chống quá tải). Một số chuẩn mở rộng thêm Non-repudiation (Chống chối bỏ)."
        ],
        "glossary": [
          {
            "en": "Confidentiality",
            "vi": "Tính bí mật — ngăn chặn truy cập trái phép vào dữ liệu"
          },
          {
            "en": "Integrity",
            "vi": "Tính toàn vẹn — bảo đảm dữ liệu chính xác, không bị sửa trái phép"
          },
          {
            "en": "Availability",
            "vi": "Tính sẵn sàng — bảo đảm hệ thống hoạt động ổn định khi cần"
          },
          {
            "en": "Non-repudiation",
            "vi": "Tính chống chối bỏ — bằng chứng xác thực nguồn gốc hành động"
          }
        ],
        "diagram": {
          "title": "Tam giác Bảo mật CIA Triad",
          "nodes": [
            "Confidentiality (Mã hóa & RBAC)",
            "Integrity (SHA-256 & Chữ ký số)",
            "Availability (Backup & Dự phòng)",
            "An toàn thông tin toàn diện"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Trong hệ thống quản lý điểm học sinh: Học sinh khác không xem được điểm riêng tư (C), điểm không bị sửa trái phép (I), và hệ thống luôn truy cập được vào ngày công bố điểm (A).",
        "threatAnalysis": "Chỉ chú trọng một trụ cột (ví dụ mã hóa kỹ nhưng không sao lưu hoặc quên phân quyền) sẽ khiến hệ thống mất cân bằng và dễ tổn thương.",
        "mitigations": [
          "Đánh giá yêu cầu C-I-A cho từng loại tài sản dữ liệu trước khi thiết kế hệ thống.",
          "Kết hợp đồng thời mã hóa TLS/AES (C), kiểm tra băm & nhật ký kiểm toán (I), và sao lưu dự phòng (A)."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Tương tác với mô phỏng CIA Triad: thử 4 kịch bản sự cố mẫu và xác định chính xác trụ cột nào bị ảnh hưởng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng ma trận đánh giá mức độ ưu tiên C-I-A (Thấp/Trung bình/Cao) cho 5 tài sản của Trường học số an toàn."
        },
        "incidentCase": "Tệp điểm thi bị thay đổi 1 byte sau khi truyền tải → Kiểm tra mã băm SHA-256 phát hiện vi phạm Integrity và khôi phục bản gốc đã ký số.",
        "quiz": [
          {
            "q": "Trong nội dung \"Mô hình CIA: Confidentiality, Integrity, Availability\", thuật ngữ \"Confidentiality\" được hiểu chính xác là gì?",
            "opts": [
              "Tính bí mật — ngăn chặn truy cập trái phép vào dữ liệu",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Confidentiality\" mang nghĩa \"Tính bí mật — ngăn chặn truy cập trái phép vào dữ liệu\" — khái niệm nền tảng của Mô hình CIA: Confidentiality, Integrity, Availability."
          },
          {
            "q": "Khái niệm \"Integrity\" trong Mô hình CIA: Confidentiality, Integrity, Availability dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Tính toàn vẹn — bảo đảm dữ liệu chính xác, không bị sửa trái phép",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Integrity\" là \"Tính toàn vẹn — bảo đảm dữ liệu chính xác, không bị sửa trái phép\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Mô hình CIA: Confidentiality, Integrity, Availability\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Chỉ chú trọng một trụ cột (ví dụ mã hóa kỹ nhưng không sao lưu hoặc quên phân quyền) sẽ khiến hệ thống mất cân bằng và dễ tổn thương.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Chỉ chú trọng một trụ cột (ví dụ mã hóa kỹ nhưng không sao lưu hoặc quên phân quyền) sẽ khiến hệ thống mất cân bằng và dễ tổn thương.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Mô hình CIA: Confidentiality, Integrity, Availability\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Đánh giá yêu cầu C-I-A cho từng loại tài sản dữ liệu trước khi thiết kế hệ thống."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Đánh giá yêu cầu C-I-A cho từng loại tài sản dữ liệu trước khi thiết kế hệ thống.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Mô hình CIA: Confidentiality, Integrity, Availability\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Mô hình CIA: Confidentiality, Integrity, Availability\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Mô hình CIA: Confidentiality, Integrity, Availability\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST FIPS 199 – Standards for Security Categorization",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST FIPS 199 – Standards for Security Categorization."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Mô hình CIA: Confidentiality, Integrity, Availability\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mô hình CIA: Confidentiality, Integrity, Availability\" (Câu 9)?",
            "opts": [
              "Bộ ba CIA (CIA Triad) là mô hình kinh điển định nghĩa 3 mục tiêu cốt lõi của an toàn thông tin: Confidentiality (Tính bí mật), Integrity (Tính toàn vẹn) và Availability (Tính sẵn sàng).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Bộ ba CIA (CIA Triad) là mô hình kinh điển định nghĩa 3 mục tiêu cốt lõi của an toàn thông tin: Confidentiality (Tính bí mật), Integrity (Tính toàn vẹn) và Availability (Tính sẵn sàng)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mô hình CIA: Confidentiality, Integrity, Availability\" (Câu 10)?",
            "opts": [
              "Confidentiality bảo đảm chỉ chủ thể được cấp quyền mới đọc được dữ liệu (thông qua mã hóa, xác thực, phân quyền). Integrity bảo đảm dữ liệu không bị sửa đổi trái phép trong quá trình lưu trữ hay truyền tải (dùng hàm băm SHA-256, chữ ký số, kiểm soát phiên bản).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Confidentiality bảo đảm chỉ chủ thể được cấp quyền mới đọc được dữ liệu (thông qua mã hóa, xác thực, phân quyền). Integrity bảo đảm dữ liệu không bị sửa đổi trái phép trong quá trình lưu trữ hay truyền tải (dùng hàm băm SHA-256, chữ ký số, kiểm soát phiên bản)."
          }
        ],
        "summary": "Mô hình CIA (Bí mật – Toàn vẹn – Sẵn sàng) là kim chỉ nam để thiết kế, đánh giá và cân bằng mọi giải pháp an ninh mạng.",
        "references": [
          "NIST FIPS 199 – Standards for Security Categorization",
          "ISO/IEC 27000:2018",
          "OWASP Security Principles"
        ]
      },
      {
        "id": 4,
        "title": "Bài 4. Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng",
        "simId": "cy-sim-ir",
        "labModule": "dashboard",
        "domain": "ethics",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Lĩnh vực an ninh mạng đa dạng về chuyên môn, trong đó khối phòng thủ giữ vai trò nòng cốt: SOC Analyst (Chuyên viên giám sát), Incident Responder (Ứng phó sự cố), Network Security Engineer (Kỹ sư bảo mật mạng), Cloud/AppSec Engineer (Bảo mật đám mây & ứng dụng).",
          "Ngoài kỹ thuật, còn có khối Quản trị – Rủi ro – Tuân thủ (GRC Specialist), Kiểm toán an toàn thông tin và Điều tra số (Digital Forensics Analyst).",
          "Theo khung năng lực NIST NICE Workforce Framework, người học cần kết hợp nền tảng mạng máy tính, hệ điều hành, lập trình/SQL, tư duy phân tích nhật ký và đạo đức nghề nghiệp chuẩn mực."
        ],
        "glossary": [
          {
            "en": "SOC Analyst",
            "vi": "Chuyên viên giám sát và phân tích cảnh báo tại trung tâm SOC"
          },
          {
            "en": "GRC (Governance, Risk, Compliance)",
            "vi": "Quản trị, quản lý rủi ro và tuân thủ quy định an toàn thông tin"
          },
          {
            "en": "AppSec Engineer",
            "vi": "Kỹ sư bảo mật ứng dụng web, API và mã nguồn"
          },
          {
            "en": "Incident Responder",
            "vi": "Chuyên viên điều phối xử lý và phục hồi sau sự cố an ninh mạng"
          }
        ],
        "diagram": {
          "title": "Bản đồ Nghề nghiệp An ninh mạng (NIST NICE)",
          "nodes": [
            "Nền tảng Mạng & OS",
            "SOC & Ứng phó sự cố",
            "AppSec & Cloud Security",
            "GRC & Điều tra số"
          ]
        },
        "visualGuide": "Mở phân hệ \"dashboard\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Một SOC Analyst cấp 1 theo dõi cảnh báo SIEM hàng ngày, phân loại cảnh báo thật/giả rồi chuyển sự cố nghiêm trọng cho Incident Responder xử lý.",
        "threatAnalysis": "Thiếu nhân lực có nền tảng bài bản hoặc thiếu đạo đức nghề nghiệp dẫn đến xử lý sai quy trình hoặc vi phạm pháp luật.",
        "mitigations": [
          "Xây dựng lộ trình học tập chuẩn từ Mạng, Hệ điều hành, Web/DB đến Giám sát SOC và Ứng phó sự cố.",
          "Luôn tuân thủ quy tắc đạo đức nghề nghiệp và chỉ kiểm tra hệ thống khi có ủy quyền bằng văn bản."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Xem bảng đánh giá năng lực 100 điểm của CodeHub và xác định 7 nhóm kỹ năng cốt lõi của chuyên viên an ninh mạng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Lập kế hoạch tự học 12 tuần cho vai trò SOC Analyst tập sự kết hợp 12 phân hệ trong Cybersecurity Lab."
        },
        "incidentCase": "Phân công vai trò xử lý sự cố giả lập giữa Network Defender, SOC Analyst và quản trị viên hệ thống theo đúng phạm vi trách nhiệm.",
        "quiz": [
          {
            "q": "Trong nội dung \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\", thuật ngữ \"SOC Analyst\" được hiểu chính xác là gì?",
            "opts": [
              "Chuyên viên giám sát và phân tích cảnh báo tại trung tâm SOC",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"SOC Analyst\" mang nghĩa \"Chuyên viên giám sát và phân tích cảnh báo tại trung tâm SOC\" — khái niệm nền tảng của Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng."
          },
          {
            "q": "Khái niệm \"GRC (Governance, Risk, Compliance)\" trong Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Quản trị, quản lý rủi ro và tuân thủ quy định an toàn thông tin",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"GRC (Governance, Risk, Compliance)\" là \"Quản trị, quản lý rủi ro và tuân thủ quy định an toàn thông tin\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Thiếu nhân lực có nền tảng bài bản hoặc thiếu đạo đức nghề nghiệp dẫn đến xử lý sai quy trình hoặc vi phạm pháp luật.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Thiếu nhân lực có nền tảng bài bản hoặc thiếu đạo đức nghề nghiệp dẫn đến xử lý sai quy trình hoặc vi phạm pháp luật.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Xây dựng lộ trình học tập chuẩn từ Mạng, Hệ điều hành, Web/DB đến Giám sát SOC và Ứng phó sự cố."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Xây dựng lộ trình học tập chuẩn từ Mạng, Hệ điều hành, Web/DB đến Giám sát SOC và Ứng phó sự cố.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-181 (NICE Workforce Framework for Cybersecurity)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-181 (NICE Workforce Framework for Cybersecurity)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\" (Câu 9)?",
            "opts": [
              "Lĩnh vực an ninh mạng đa dạng về chuyên môn, trong đó khối phòng thủ giữ vai trò nòng cốt: SOC Analyst (Chuyên viên giám sát), Incident Responder (Ứng phó sự cố), Network Security Engineer (Kỹ sư bảo mật mạng), Cloud/AppSec Engineer (Bảo mật đám mây & ứng dụng).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Lĩnh vực an ninh mạng đa dạng về chuyên môn, trong đó khối phòng thủ giữ vai trò nòng cốt: SOC Analyst (Chuyên viên giám sát), Incident Responder (Ứng phó sự cố), Network Security Engineer (Kỹ sư bảo mật mạng), Cloud/AppSec Engineer (Bảo mật đám mây & ứng dụng)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\" (Câu 10)?",
            "opts": [
              "Ngoài kỹ thuật, còn có khối Quản trị – Rủi ro – Tuân thủ (GRC Specialist), Kiểm toán an toàn thông tin và Điều tra số (Digital Forensics Analyst).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Ngoài kỹ thuật, còn có khối Quản trị – Rủi ro – Tuân thủ (GRC Specialist), Kiểm toán an toàn thông tin và Điều tra số (Digital Forensics Analyst)."
          }
        ],
        "summary": "Nghề nghiệp an ninh mạng rộng mở với nhiều hướng phòng thủ chuyên sâu, đòi hỏi nền tảng kỹ thuật vững và đạo đức nghề nghiệp nghiêm ngặt.",
        "references": [
          "NIST SP 800-181 (NICE Workforce Framework for Cybersecurity)",
          "CISA Cybersecurity Career Pathways"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 1 – CHƯƠNG 1. TỔNG QUAN VỀ AN NINH MẠNG",
      "questions": [
        {
          "q": "[Chương 1 — Bài 1. Giới thiệu an ninh mạng và an toàn thông tin] Trong nội dung \"Giới thiệu an ninh mạng và an toàn thông tin\", thuật ngữ \"Cybersecurity\" được hiểu chính xác là gì?",
          "opts": [
            "An ninh mạng — bảo vệ hệ thống kết nối mạng khỏi mối đe dọa số",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Cybersecurity\" mang nghĩa \"An ninh mạng — bảo vệ hệ thống kết nối mạng khỏi mối đe dọa số\" — khái niệm nền tảng của Giới thiệu an ninh mạng và an toàn thông tin."
        },
        {
          "q": "[Chương 1 — Bài 2. Vai trò của an ninh mạng trong xã hội số] Trong nội dung \"Vai trò của an ninh mạng trong xã hội số\", thuật ngữ \"Digital Trust\" được hiểu chính xác là gì?",
          "opts": [
            "Niềm tin số của người dùng đối với dịch vụ trực tuyến",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Digital Trust\" mang nghĩa \"Niềm tin số của người dùng đối với dịch vụ trực tuyến\" — khái niệm nền tảng của Vai trò của an ninh mạng trong xã hội số."
        },
        {
          "q": "[Chương 1 — Bài 3. Mô hình CIA: Confidentiality, Integrity, Availability] Trong nội dung \"Mô hình CIA: Confidentiality, Integrity, Availability\", thuật ngữ \"Confidentiality\" được hiểu chính xác là gì?",
          "opts": [
            "Tính bí mật — ngăn chặn truy cập trái phép vào dữ liệu",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Confidentiality\" mang nghĩa \"Tính bí mật — ngăn chặn truy cập trái phép vào dữ liệu\" — khái niệm nền tảng của Mô hình CIA: Confidentiality, Integrity, Availability."
        },
        {
          "q": "[Chương 1 — Bài 4. Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng] Trong nội dung \"Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng\", thuật ngữ \"SOC Analyst\" được hiểu chính xác là gì?",
          "opts": [
            "Chuyên viên giám sát và phân tích cảnh báo tại trung tâm SOC",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"SOC Analyst\" mang nghĩa \"Chuyên viên giám sát và phân tích cảnh báo tại trung tâm SOC\" — khái niệm nền tảng của Các vị trí nghề nghiệp trong lĩnh vực an ninh mạng."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 1 (CHƯƠNG 1. TỔNG QUAN VỀ AN NINH MẠNG) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 1. TỔNG QUAN VỀ AN NINH MẠNG.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 1 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 2,
    "title": "CHƯƠNG 2. KIẾN THỨC MẠNG MÁY TÍNH",
    "desc": "Nền tảng OSI, TCP/IP, địa chỉ IP/MAC, giao thức và nguyên tắc bảo mật cổng dịch vụ.",
    "lessons": [
      {
        "id": 5,
        "title": "Bài 5. Mô hình OSI và TCP/IP",
        "simId": "cy-sim-osi",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Mô hình OSI và TCP/IP.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Mô hình OSI và TCP/IP trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mô hình OSI chia truyền thông mạng thành 7 tầng (Physical, Data Link, Network, Transport, Session, Presentation, Application), còn mô hình TCP/IP thực tế gồm 4 tầng (Network Access, Internet, Transport, Application).",
          "Hiểu rõ quá trình đóng gói (Encapsulation) và mở gói (Decapsulation) giúp chuyên viên an ninh mạng biết chính xác mối đe dọa nằm ở tầng nào và đặt cơ chế phòng vệ tương ứng.",
          "Ví dụ: Switch bảo vệ ở tầng 2 (VLAN, Port Security), Firewall/Router kiểm soát tầng 3–4 (IP/Port), còn TLS và WAF bảo vệ tầng 6–7 (mã hóa và ứng dụng web)."
        ],
        "glossary": [
          {
            "en": "OSI Model",
            "vi": "Mô hình tham chiếu kết nối hệ thống mở 7 tầng"
          },
          {
            "en": "Encapsulation",
            "vi": "Quá trình đóng gói phần đầu (Header) qua từng tầng mạng"
          },
          {
            "en": "PDU (Protocol Data Unit)",
            "vi": "Đơn vị dữ liệu theo tầng: Bit, Frame, Packet, Segment, Data"
          },
          {
            "en": "Layer 7 Filtering",
            "vi": "Lọc lưu lượng sâu ở tầng ứng dụng (HTTP/DNS)"
          }
        ],
        "diagram": {
          "title": "Ánh xạ Phòng thủ theo Tầng OSI / TCP-IP",
          "nodes": [
            "Tầng 7: WAF / HTTPS",
            "Tầng 4: TCP/UDP Port Firewall",
            "Tầng 3: IP Routing / ACL",
            "Tầng 2: VLAN / MAC Security"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Khi website bị chậm bất thường, kỹ sư bảo mật phân tách kiểm tra từ tầng 3 (ICMP/Routing), tầng 4 (TCP 443) lên tầng 7 (HTTP logs) để tìm nguyên nhân gốc.",
        "threatAnalysis": "Chỉ bảo vệ tầng 3–4 bằng Firewall truyền thống sẽ không phát hiện được nội dung độc hại ẩn bên trong yêu cầu HTTP hợp lệ ở tầng 7.",
        "mitigations": [
          "Bố trí biện pháp bảo mật phù hợp cho từng tầng từ vật lý, liên kết dữ liệu đến ứng dụng.",
          "Sử dụng kết hợp phân đoạn mạng L2/L3, tường lửa L4 và bảo vệ ứng dụng L7."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Chạy mô phỏng OSI & TCP/IP, bật từng lớp bảo vệ ở mỗi tầng và quan sát gói tin được kiểm tra như thế nào."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Lập bảng ánh xạ 7 tầng OSI với ít nhất 1 nguy cơ và 1 giải pháp phòng thủ chuẩn cho mỗi tầng."
        },
        "incidentCase": "Gói tin bị chặn tại tầng 4 do chính sách Firewall → Đọc nhật ký xác định cổng TCP và đối chiếu quy tắc tầng Transport.",
        "quiz": [
          {
            "q": "Trong nội dung \"Mô hình OSI và TCP/IP\", thuật ngữ \"OSI Model\" được hiểu chính xác là gì?",
            "opts": [
              "Mô hình tham chiếu kết nối hệ thống mở 7 tầng",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"OSI Model\" mang nghĩa \"Mô hình tham chiếu kết nối hệ thống mở 7 tầng\" — khái niệm nền tảng của Mô hình OSI và TCP/IP."
          },
          {
            "q": "Khái niệm \"Encapsulation\" trong Mô hình OSI và TCP/IP dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Quá trình đóng gói phần đầu (Header) qua từng tầng mạng",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Encapsulation\" là \"Quá trình đóng gói phần đầu (Header) qua từng tầng mạng\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Mô hình OSI và TCP/IP\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Chỉ bảo vệ tầng 3–4 bằng Firewall truyền thống sẽ không phát hiện được nội dung độc hại ẩn bên trong yêu cầu HTTP hợp lệ ở tầng 7.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Chỉ bảo vệ tầng 3–4 bằng Firewall truyền thống sẽ không phát hiện được nội dung độc hại ẩn bên trong yêu cầu HTTP hợp lệ ở tầng 7.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Mô hình OSI và TCP/IP\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Bố trí biện pháp bảo mật phù hợp cho từng tầng từ vật lý, liên kết dữ liệu đến ứng dụng."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Bố trí biện pháp bảo mật phù hợp cho từng tầng từ vật lý, liên kết dữ liệu đến ứng dụng.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Mô hình OSI và TCP/IP\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Mô hình OSI và TCP/IP\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Mô hình OSI và TCP/IP\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "ISO/IEC 7498-1 (OSI Reference Model)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như ISO/IEC 7498-1 (OSI Reference Model)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Mô hình OSI và TCP/IP\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mô hình OSI và TCP/IP\" (Câu 9)?",
            "opts": [
              "Mô hình OSI chia truyền thông mạng thành 7 tầng (Physical, Data Link, Network, Transport, Session, Presentation, Application), còn mô hình TCP/IP thực tế gồm 4 tầng (Network Access, Internet, Transport, Application).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mô hình OSI chia truyền thông mạng thành 7 tầng (Physical, Data Link, Network, Transport, Session, Presentation, Application), còn mô hình TCP/IP thực tế gồm 4 tầng (Network Access, Internet, Transport, Application)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mô hình OSI và TCP/IP\" (Câu 10)?",
            "opts": [
              "Hiểu rõ quá trình đóng gói (Encapsulation) và mở gói (Decapsulation) giúp chuyên viên an ninh mạng biết chính xác mối đe dọa nằm ở tầng nào và đặt cơ chế phòng vệ tương ứng.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Hiểu rõ quá trình đóng gói (Encapsulation) và mở gói (Decapsulation) giúp chuyên viên an ninh mạng biết chính xác mối đe dọa nằm ở tầng nào và đặt cơ chế phòng vệ tương ứng."
          }
        ],
        "summary": "Nắm vững OSI và TCP/IP giúp xác định chính xác vị trí sự cố và triển khai phòng thủ đúng tầng mạng.",
        "references": [
          "ISO/IEC 7498-1 (OSI Reference Model)",
          "RFC 1122 (Requirements for Internet Hosts)",
          "CIS Controls v8 – Control 12"
        ]
      },
      {
        "id": 6,
        "title": "Bài 6. Địa chỉ IP, MAC và các thiết bị mạng",
        "simId": "cy-sim-vlan",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Địa chỉ IP, MAC và các thiết bị mạng.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Địa chỉ IP, MAC và các thiết bị mạng trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Địa chỉ MAC (48-bit, tầng 2) định danh giao diện mạng trong cùng mạng cục bộ LAN, còn địa chỉ IP (IPv4 32-bit / IPv6 128-bit, tầng 3) dùng để định tuyến gói tin xuyên qua nhiều mạng.",
          "Các thiết bị mạng chính gồm Switch (chuyển mạch tầng 2 theo bảng MAC), Router (định tuyến tầng 3 giữa các mạng con), Access Point (kết nối không dây) và Firewall/IDS/IPS (kiểm soát và giám sát an toàn).",
          "Phân biệt rõ dải địa chỉ Private (RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) dùng nội bộ với địa chỉ Public trên Internet giúp quy hoạch mạng an toàn."
        ],
        "glossary": [
          {
            "en": "MAC Address",
            "vi": "Địa chỉ vật lý 48-bit định danh card mạng ở tầng 2"
          },
          {
            "en": "Private IP (RFC 1918)",
            "vi": "Dải địa chỉ IP nội bộ không định tuyến trực tiếp ra Internet"
          },
          {
            "en": "NAT (Network Address Translation)",
            "vi": "Cơ chế chuyển đổi địa chỉ IP nội bộ sang IP công cộng tại biên mạng"
          },
          {
            "en": "ARP Table",
            "vi": "Bảng ánh xạ giữa địa chỉ IPv4 và địa chỉ MAC trong LAN"
          }
        ],
        "diagram": {
          "title": "Đường đi Gói tin qua Thiết bị Mạng",
          "nodes": [
            "Máy trạm (IP/MAC)",
            "Switch (Tầng 2)",
            "Router & Firewall (Tầng 3/4)",
            "Internet / Máy chủ"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Trường học dùng dải 192.168.x.0/24 cho nội bộ và dùng NAT trên Firewall biên để ẩn cấu trúc địa chỉ máy chủ bên trong.",
        "threatAnalysis": "Thiết bị lạ cắm tự do vào cổng Switch không kiểm soát hoặc giả mạo ánh xạ ARP trong mạng phẳng có thể gây nghe lén nội bộ.",
        "mitigations": [
          "Tắt các cổng Switch không sử dụng và áp dụng Port Security / xác thực mạng nội bộ.",
          "Sử dụng IP tĩnh cho máy chủ quan trọng và phân tách mạng nội bộ bằng VLAN."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Dùng IP Subnet & CIDR Calculator trong Security Toolkit phân tích 192.168.10.0/24 và 10.20.0.0/22."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Trong Network Security Lab, bố trí Switch, Router, Firewall và kiểm tra kết nối giữa hai phân đoạn IP khác nhau."
        },
        "incidentCase": "Phát hiện 2 thiết bị trùng địa chỉ IP 192.168.20.15 trong mô hình mạng → Sử dụng bộ kiểm tra sơ đồ mạng để phát hiện và gán lại IP hợp lệ.",
        "quiz": [
          {
            "q": "Trong nội dung \"Địa chỉ IP, MAC và các thiết bị mạng\", thuật ngữ \"MAC Address\" được hiểu chính xác là gì?",
            "opts": [
              "Địa chỉ vật lý 48-bit định danh card mạng ở tầng 2",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"MAC Address\" mang nghĩa \"Địa chỉ vật lý 48-bit định danh card mạng ở tầng 2\" — khái niệm nền tảng của Địa chỉ IP, MAC và các thiết bị mạng."
          },
          {
            "q": "Khái niệm \"Private IP (RFC 1918)\" trong Địa chỉ IP, MAC và các thiết bị mạng dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Dải địa chỉ IP nội bộ không định tuyến trực tiếp ra Internet",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Private IP (RFC 1918)\" là \"Dải địa chỉ IP nội bộ không định tuyến trực tiếp ra Internet\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Địa chỉ IP, MAC và các thiết bị mạng\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Thiết bị lạ cắm tự do vào cổng Switch không kiểm soát hoặc giả mạo ánh xạ ARP trong mạng phẳng có thể gây nghe lén nội bộ.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Thiết bị lạ cắm tự do vào cổng Switch không kiểm soát hoặc giả mạo ánh xạ ARP trong mạng phẳng có thể gây nghe lén nội bộ.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Địa chỉ IP, MAC và các thiết bị mạng\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Tắt các cổng Switch không sử dụng và áp dụng Port Security / xác thực mạng nội bộ."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Tắt các cổng Switch không sử dụng và áp dụng Port Security / xác thực mạng nội bộ.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Địa chỉ IP, MAC và các thiết bị mạng\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Địa chỉ IP, MAC và các thiết bị mạng\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Địa chỉ IP, MAC và các thiết bị mạng\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "RFC 1918 – Address Allocation for Private Internets",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như RFC 1918 – Address Allocation for Private Internets."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Địa chỉ IP, MAC và các thiết bị mạng\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Địa chỉ IP, MAC và các thiết bị mạng\" (Câu 9)?",
            "opts": [
              "Địa chỉ MAC (48-bit, tầng 2) định danh giao diện mạng trong cùng mạng cục bộ LAN, còn địa chỉ IP (IPv4 32-bit / IPv6 128-bit, tầng 3) dùng để định tuyến gói tin xuyên qua nhiều mạng.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Địa chỉ MAC (48-bit, tầng 2) định danh giao diện mạng trong cùng mạng cục bộ LAN, còn địa chỉ IP (IPv4 32-bit / IPv6 128-bit, tầng 3) dùng để định tuyến gói tin xuyên qua nhiều mạng."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Địa chỉ IP, MAC và các thiết bị mạng\" (Câu 10)?",
            "opts": [
              "Các thiết bị mạng chính gồm Switch (chuyển mạch tầng 2 theo bảng MAC), Router (định tuyến tầng 3 giữa các mạng con), Access Point (kết nối không dây) và Firewall/IDS/IPS (kiểm soát và giám sát an toàn).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các thiết bị mạng chính gồm Switch (chuyển mạch tầng 2 theo bảng MAC), Router (định tuyến tầng 3 giữa các mạng con), Access Point (kết nối không dây) và Firewall/IDS/IPS (kiểm soát và giám sát an toàn)."
          }
        ],
        "summary": "Hiểu rõ vai trò IP, MAC và từng thiết bị mạng là tiền đề để quy hoạch hạ tầng phân đoạn và kiểm soát truy cập hiệu quả.",
        "references": [
          "RFC 1918 – Address Allocation for Private Internets",
          "NIST SP 800-41 Rev. 1"
        ]
      },
      {
        "id": 7,
        "title": "Bài 7. Các giao thức mạng phổ biến",
        "simId": "cy-sim-tls",
        "labModule": "network",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Các giao thức mạng phổ biến.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Các giao thức mạng phổ biến trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Giao thức mạng là tập quy tắc chuẩn để thiết bị trao đổi dữ liệu: TCP (kết nối tin cậy qua bắt tay 3 bước SYN/SYN-ACK/ACK), UDP (nhanh, không kết nối), ICMP (chẩn đoán thông mạch).",
          "Ở tầng ứng dụng, các giao thức quen thuộc gồm DNS (phân giải tên miền), DHCP (cấp phát IP tự động), HTTP/HTTPS (truy cập web), SMTP/IMAP (thư điện tử), SSH (quản trị dòng lệnh mã hóa) và SMB (chia sẻ tệp nội bộ).",
          "Nguyên tắc bảo mật hiện đại là ưu tiên phiên bản có mã hóa (HTTPS thay HTTP, SSH thay Telnet, SFTP thay FTP, DNSSEC/DoH khi phù hợp) để chống nghe lén và giả mạo."
        ],
        "glossary": [
          {
            "en": "TCP 3-Way Handshake",
            "vi": "Cơ chế bắt tay 3 bước SYN → SYN-ACK → ACK thiết lập phiên tin cậy"
          },
          {
            "en": "Cleartext Protocol",
            "vi": "Giao thức truyền dữ liệu dạng bản rõ không mã hóa (HTTP, Telnet, FTP)"
          },
          {
            "en": "DNS (Domain Name System)",
            "vi": "Hệ thống phân giải tên miền sang địa chỉ IP"
          },
          {
            "en": "SSH (Secure Shell)",
            "vi": "Giao thức quản trị từ xa có mã hóa đầu cuối (TCP 22)"
          }
        ],
        "diagram": {
          "title": "Chuyển đổi Giao thức Bản rõ sang Mã hóa An toàn",
          "nodes": [
            "HTTP (80) → HTTPS (443)",
            "Telnet (23) → SSH (22)",
            "FTP (21) → SFTP (22)",
            "Truyền thông An toàn"
          ]
        },
        "visualGuide": "Mở phân hệ \"network\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Quản trị viên trường học thay thế hoàn toàn giao thức HTTP không mã hóa bằng HTTPS (TLS 1.3) cho cổng đăng nhập giáo viên và học sinh.",
        "threatAnalysis": "Sử dụng giao thức truyền bản rõ như Telnet, FTP hoặc HTTP cho trang đăng nhập khiến mật khẩu và phiên làm việc có thể bị đọc trộm trên đường truyền.",
        "mitigations": [
          "Vô hiệu hóa các giao thức không mã hóa lỗi thời (Telnet, FTP, SMBv1, TLS 1.0/1.1).",
          "Bắt buộc dùng HTTPS, SSH và giám sát nhật ký DNS để phát hiện truy vấn bất thường."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở mô phỏng HTTPS & TLS, so sánh dữ liệu hiển thị trên đường truyền giữa HTTP bản rõ và HTTPS mã hóa."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Rà soát danh sách dịch vụ trên sơ đồ mạng giả lập và lập danh sách thay thế mọi giao thức bản rõ bằng giao thức mã hóa tương đương."
        },
        "incidentCase": "Nhật ký Firewall ghi nhận lưu lượng đi qua cổng TCP 23 (Telnet) → Chặn ngay cổng 23 trên Firewall và chuyển sang SSH cổng 22.",
        "quiz": [
          {
            "q": "Trong nội dung \"Các giao thức mạng phổ biến\", thuật ngữ \"TCP 3-Way Handshake\" được hiểu chính xác là gì?",
            "opts": [
              "Cơ chế bắt tay 3 bước SYN → SYN-ACK → ACK thiết lập phiên tin cậy",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"TCP 3-Way Handshake\" mang nghĩa \"Cơ chế bắt tay 3 bước SYN → SYN-ACK → ACK thiết lập phiên tin cậy\" — khái niệm nền tảng của Các giao thức mạng phổ biến."
          },
          {
            "q": "Khái niệm \"Cleartext Protocol\" trong Các giao thức mạng phổ biến dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Giao thức truyền dữ liệu dạng bản rõ không mã hóa (HTTP, Telnet, FTP)",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Cleartext Protocol\" là \"Giao thức truyền dữ liệu dạng bản rõ không mã hóa (HTTP, Telnet, FTP)\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Các giao thức mạng phổ biến\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Sử dụng giao thức truyền bản rõ như Telnet, FTP hoặc HTTP cho trang đăng nhập khiến mật khẩu và phiên làm việc có thể bị đọc trộm trên đường truyền.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Sử dụng giao thức truyền bản rõ như Telnet, FTP hoặc HTTP cho trang đăng nhập khiến mật khẩu và phiên làm việc có thể bị đọc trộm trên đường truyền.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Các giao thức mạng phổ biến\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Vô hiệu hóa các giao thức không mã hóa lỗi thời (Telnet, FTP, SMBv1, TLS 1.0/1.1)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Vô hiệu hóa các giao thức không mã hóa lỗi thời (Telnet, FTP, SMBv1, TLS 1.0/1.1).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Các giao thức mạng phổ biến\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Các giao thức mạng phổ biến\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Các giao thức mạng phổ biến\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "RFC 8446 (TLS 1.3)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như RFC 8446 (TLS 1.3)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Các giao thức mạng phổ biến\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Các giao thức mạng phổ biến\" (Câu 9)?",
            "opts": [
              "Giao thức mạng là tập quy tắc chuẩn để thiết bị trao đổi dữ liệu: TCP (kết nối tin cậy qua bắt tay 3 bước SYN/SYN-ACK/ACK), UDP (nhanh, không kết nối), ICMP (chẩn đoán thông mạch).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Giao thức mạng là tập quy tắc chuẩn để thiết bị trao đổi dữ liệu: TCP (kết nối tin cậy qua bắt tay 3 bước SYN/SYN-ACK/ACK), UDP (nhanh, không kết nối), ICMP (chẩn đoán thông mạch)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Các giao thức mạng phổ biến\" (Câu 10)?",
            "opts": [
              "Ở tầng ứng dụng, các giao thức quen thuộc gồm DNS (phân giải tên miền), DHCP (cấp phát IP tự động), HTTP/HTTPS (truy cập web), SMTP/IMAP (thư điện tử), SSH (quản trị dòng lệnh mã hóa) và SMB (chia sẻ tệp nội bộ).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Ở tầng ứng dụng, các giao thức quen thuộc gồm DNS (phân giải tên miền), DHCP (cấp phát IP tự động), HTTP/HTTPS (truy cập web), SMTP/IMAP (thư điện tử), SSH (quản trị dòng lệnh mã hóa) và SMB (chia sẻ tệp nội bộ)."
          }
        ],
        "summary": "Hiểu đặc điểm từng giao thức giúp lựa chọn giao thức mã hóa an toàn và dễ dàng nhận diện lưu lượng bất thường trong nhật ký.",
        "references": [
          "RFC 8446 (TLS 1.3)",
          "NIST SP 800-52 Rev. 2",
          "CIS Controls v8 – Control 4"
        ]
      },
      {
        "id": 8,
        "title": "Bài 8. Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp",
        "simId": "cy-sim-firewall",
        "labModule": "firewall",
        "domain": "network",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Số cổng (Port 0–65535) giúp hệ điều hành định tuyến gói tin đến đúng dịch vụ: cổng chuẩn (Well-known 0–1023) như 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), và cổng đăng ký (1024–49151) như 3306 (MySQL), 3389 (RDP), 5432 (PostgreSQL).",
          "Mỗi cổng mở ra bên ngoài tương ứng với một dịch vụ đang lắng nghe — mở thừa cổng đồng nghĩa với mở rộng bề mặt tấn công.",
          "Nguyên tắc bảo mật giao tiếp là Default-Deny (mặc định chặn mọi lưu lượng vào không cần thiết), chỉ mở đúng cổng tối thiểu cho đúng địa chỉ nguồn được phép."
        ],
        "glossary": [
          {
            "en": "Service Port",
            "vi": "Số cổng logic định danh dịch vụ mạng trên máy chủ"
          },
          {
            "en": "Default-Deny Policy",
            "vi": "Chính sách mặc định từ chối mọi kết nối nếu không có luật cho phép tường minh"
          },
          {
            "en": "Exposed Service",
            "vi": "Dịch vụ bị mở công khai ra Internet ngoài ý muốn"
          },
          {
            "en": "Attack Surface Reduction",
            "vi": "Thu hẹp bề mặt tấn công bằng cách đóng cổng và tắt dịch vụ thừa"
          }
        ],
        "diagram": {
          "title": "Nguyên tắc Thu hẹp Cổng dịch vụ",
          "nodes": [
            "Kiểm kê dịch vụ cần thiết",
            "Đóng cổng thừa (21, 23, 445 WAN)",
            "Giới hạn IP nguồn cho 22/3389",
            "Giám sát lưu lượng qua Firewall"
          ]
        },
        "visualGuide": "Mở phân hệ \"firewall\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Máy chủ web công khai chỉ cần mở TCP 443 (HTTPS) ra Internet; cổng cơ sở dữ liệu 5432 và cổng quản trị RDP 3389 chỉ được truy cập từ mạng quản trị nội bộ.",
        "threatAnalysis": "Mở trực tiếp cổng RDP (3389), SMB (445) hoặc cổng cơ sở dữ liệu (3306/5432) ra Internet dẫn đến nguy cơ dò mật khẩu và xâm nhập nghiêm trọng.",
        "mitigations": [
          "Áp dụng quy tắc chỉ mở đúng cổng phục vụ nghiệp vụ (Allowlist) và chặn mặc định phần còn lại.",
          "Cô lập cổng quản trị và cổng cơ sở dữ liệu trong VLAN nội bộ hoặc yêu cầu VPN + MFA."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Vào Firewall Lab, tạo luật chặn TCP 23 và TCP 3389 từ Internet (Any), chỉ mở TCP 443 tới Web Server DMZ."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Kiểm tra danh sách luật Firewall mẫu có sẵn, phát hiện luật trùng lặp hoặc quá rộng (Any/Any) và tối ưu lại bộ luật."
        },
        "incidentCase": "Cảnh báo SOC phát hiện truy cập từ Internet vào cổng 5432 của Database Server → Tạo luật chặn lập tức và chuyển DB về mạng nội bộ.",
        "quiz": [
          {
            "q": "Trong nội dung \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\", thuật ngữ \"Service Port\" được hiểu chính xác là gì?",
            "opts": [
              "Số cổng logic định danh dịch vụ mạng trên máy chủ",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Service Port\" mang nghĩa \"Số cổng logic định danh dịch vụ mạng trên máy chủ\" — khái niệm nền tảng của Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp."
          },
          {
            "q": "Khái niệm \"Default-Deny Policy\" trong Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Chính sách mặc định từ chối mọi kết nối nếu không có luật cho phép tường minh",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Default-Deny Policy\" là \"Chính sách mặc định từ chối mọi kết nối nếu không có luật cho phép tường minh\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Mở trực tiếp cổng RDP (3389), SMB (445) hoặc cổng cơ sở dữ liệu (3306/5432) ra Internet dẫn đến nguy cơ dò mật khẩu và xâm nhập nghiêm trọng.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Mở trực tiếp cổng RDP (3389), SMB (445) hoặc cổng cơ sở dữ liệu (3306/5432) ra Internet dẫn đến nguy cơ dò mật khẩu và xâm nhập nghiêm trọng.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Áp dụng quy tắc chỉ mở đúng cổng phục vụ nghiệp vụ (Allowlist) và chặn mặc định phần còn lại."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Áp dụng quy tắc chỉ mở đúng cổng phục vụ nghiệp vụ (Allowlist) và chặn mặc định phần còn lại.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "IANA Service Name and Transport Protocol Port Number Registry",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như IANA Service Name and Transport Protocol Port Number Registry."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\" (Câu 9)?",
            "opts": [
              "Số cổng (Port 0–65535) giúp hệ điều hành định tuyến gói tin đến đúng dịch vụ: cổng chuẩn (Well-known 0–1023) như 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), và cổng đăng ký (1024–49151) như 3306 (MySQL), 3389 (RDP), 5432 (PostgreSQL).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Số cổng (Port 0–65535) giúp hệ điều hành định tuyến gói tin đến đúng dịch vụ: cổng chuẩn (Well-known 0–1023) như 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), và cổng đăng ký (1024–49151) như 3306 (MySQL), 3389 (RDP), 5432 (PostgreSQL)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\" (Câu 10)?",
            "opts": [
              "Mỗi cổng mở ra bên ngoài tương ứng với một dịch vụ đang lắng nghe — mở thừa cổng đồng nghĩa với mở rộng bề mặt tấn công.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mỗi cổng mở ra bên ngoài tương ứng với một dịch vụ đang lắng nghe — mở thừa cổng đồng nghĩa với mở rộng bề mặt tấn công."
          }
        ],
        "summary": "Quản lý chặt cổng dịch vụ theo nguyên tắc Default-Deny giúp thu hẹp đáng kể bề mặt tấn công của mọi hệ thống mạng.",
        "references": [
          "IANA Service Name and Transport Protocol Port Number Registry",
          "CISA Reducing the Significant Risk of Known Exploited Vulnerabilities"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 2 – CHƯƠNG 2. KIẾN THỨC MẠNG MÁY TÍNH",
      "questions": [
        {
          "q": "[Chương 2 — Bài 5. Mô hình OSI và TCP/IP] Trong nội dung \"Mô hình OSI và TCP/IP\", thuật ngữ \"OSI Model\" được hiểu chính xác là gì?",
          "opts": [
            "Mô hình tham chiếu kết nối hệ thống mở 7 tầng",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"OSI Model\" mang nghĩa \"Mô hình tham chiếu kết nối hệ thống mở 7 tầng\" — khái niệm nền tảng của Mô hình OSI và TCP/IP."
        },
        {
          "q": "[Chương 2 — Bài 6. Địa chỉ IP, MAC và các thiết bị mạng] Trong nội dung \"Địa chỉ IP, MAC và các thiết bị mạng\", thuật ngữ \"MAC Address\" được hiểu chính xác là gì?",
          "opts": [
            "Địa chỉ vật lý 48-bit định danh card mạng ở tầng 2",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"MAC Address\" mang nghĩa \"Địa chỉ vật lý 48-bit định danh card mạng ở tầng 2\" — khái niệm nền tảng của Địa chỉ IP, MAC và các thiết bị mạng."
        },
        {
          "q": "[Chương 2 — Bài 7. Các giao thức mạng phổ biến] Trong nội dung \"Các giao thức mạng phổ biến\", thuật ngữ \"TCP 3-Way Handshake\" được hiểu chính xác là gì?",
          "opts": [
            "Cơ chế bắt tay 3 bước SYN → SYN-ACK → ACK thiết lập phiên tin cậy",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"TCP 3-Way Handshake\" mang nghĩa \"Cơ chế bắt tay 3 bước SYN → SYN-ACK → ACK thiết lập phiên tin cậy\" — khái niệm nền tảng của Các giao thức mạng phổ biến."
        },
        {
          "q": "[Chương 2 — Bài 8. Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp] Trong nội dung \"Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp\", thuật ngữ \"Service Port\" được hiểu chính xác là gì?",
          "opts": [
            "Số cổng logic định danh dịch vụ mạng trên máy chủ",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Service Port\" mang nghĩa \"Số cổng logic định danh dịch vụ mạng trên máy chủ\" — khái niệm nền tảng của Cổng dịch vụ mạng và nguyên tắc bảo mật giao tiếp."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 2 (CHƯƠNG 2. KIẾN THỨC MẠNG MÁY TÍNH) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 2. KIẾN THỨC MẠNG MÁY TÍNH.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 2 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 3,
    "title": "CHƯƠNG 3. CÁC MỐI ĐE DỌA AN NINH MẠNG",
    "desc": "Phân loại mối đe dọa, nhận diện mã độc (Virus, Worm, Trojan, Spyware, Ransomware) và phòng thủ DDoS.",
    "lessons": [
      {
        "id": 9,
        "title": "Bài 9. Tổng quan về các mối đe dọa trên không gian mạng",
        "simId": "cy-sim-malware",
        "labModule": "soc",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Tổng quan về các mối đe dọa trên không gian mạng.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Tổng quan về các mối đe dọa trên không gian mạng trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mối đe dọa an ninh mạng (Cyber Threat) là mọi sự kiện hoặc tác nhân có khả năng gây hại đến tính bí mật, toàn vẹn hoặc sẵn sàng của hệ thống thông tin.",
          "Các nhóm nguy cơ phổ biến gồm: mã độc (Malware), lừa đảo kỹ nghệ xã hội (Phishing/Social Engineering), cấu hình sai (Misconfiguration), lỗ hổng phần mềm chưa vá và rủi ro nội bộ (lỗi thao tác vô ý hoặc lạm quyền).",
          "Nhận diện mối đe dọa theo mô hình phòng thủ (như khung MITRE ATT&CK ở góc độ nhận diện hành vi) giúp đội SOC phát hiện sớm dấu hiệu bất thường trước khi thiệt hại lan rộng."
        ],
        "glossary": [
          {
            "en": "Threat Actor",
            "vi": "Tác nhân có thể gây ra mối đe dọa đối với hệ thống"
          },
          {
            "en": "Vulnerability",
            "vi": "Điểm yếu trong cấu hình, phần mềm hoặc quy trình có thể bị lợi dụng"
          },
          {
            "en": "Risk",
            "vi": "Mức độ rủi ro — kết hợp giữa khả năng xảy ra và mức độ tác động"
          },
          {
            "en": "Indicator of Compromise (IoC)",
            "vi": "Dấu hiệu nhận biết hệ thống có khả năng đã bị xâm nhập"
          }
        ],
        "diagram": {
          "title": "Mối quan hệ Mối đe dọa – Lỗ hổng – Rủi ro",
          "nodes": [
            "Mối đe dọa (Threat)",
            "Lỗ hổng (Vulnerability)",
            "Đánh giá Rủi ro (Risk)",
            "Biện pháp Kiểm soát (Control)"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Một nhân viên mở tệp bảng tính lạ kèm macro có thể kích hoạt chuỗi sự cố nếu máy tính chưa tắt macro mặc định và thiếu phần mềm chống mã độc.",
        "threatAnalysis": "Đánh giá thấp các rủi ro phổ biến như cấu hình sai hoặc lừa đảo email là nguyên nhân hàng đầu dẫn đến sự cố an ninh mạng.",
        "mitigations": [
          "Kiểm kê tài sản định kỳ, vá lỗ hổng kịp thời và đào tạo nhận thức an toàn thông tin.",
          "Giám sát tập trung các chỉ dấu bất thường (IoC) thông qua hệ thống SIEM/SOC."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Sử dụng Risk Assessment Calculator trong Security Toolkit tính mức rủi ro cho 3 kịch bản giả lập."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân loại 6 sự kiện mẫu trong SOC & SIEM Lab theo mức độ nghiêm trọng (Low/Medium/High/Critical)."
        },
        "incidentCase": "Xuất hiện nhiều cảnh báo kết nối ra tên miền lạ vào ban đêm → Ghi nhận IoC và cô lập máy trạm giả lập để kiểm tra.",
        "quiz": [
          {
            "q": "Trong nội dung \"Tổng quan về các mối đe dọa trên không gian mạng\", thuật ngữ \"Threat Actor\" được hiểu chính xác là gì?",
            "opts": [
              "Tác nhân có thể gây ra mối đe dọa đối với hệ thống",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Threat Actor\" mang nghĩa \"Tác nhân có thể gây ra mối đe dọa đối với hệ thống\" — khái niệm nền tảng của Tổng quan về các mối đe dọa trên không gian mạng."
          },
          {
            "q": "Khái niệm \"Vulnerability\" trong Tổng quan về các mối đe dọa trên không gian mạng dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Điểm yếu trong cấu hình, phần mềm hoặc quy trình có thể bị lợi dụng",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Vulnerability\" là \"Điểm yếu trong cấu hình, phần mềm hoặc quy trình có thể bị lợi dụng\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Tổng quan về các mối đe dọa trên không gian mạng\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Đánh giá thấp các rủi ro phổ biến như cấu hình sai hoặc lừa đảo email là nguyên nhân hàng đầu dẫn đến sự cố an ninh mạng.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Đánh giá thấp các rủi ro phổ biến như cấu hình sai hoặc lừa đảo email là nguyên nhân hàng đầu dẫn đến sự cố an ninh mạng.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Tổng quan về các mối đe dọa trên không gian mạng\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Kiểm kê tài sản định kỳ, vá lỗ hổng kịp thời và đào tạo nhận thức an toàn thông tin."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Kiểm kê tài sản định kỳ, vá lỗ hổng kịp thời và đào tạo nhận thức an toàn thông tin.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Tổng quan về các mối đe dọa trên không gian mạng\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Tổng quan về các mối đe dọa trên không gian mạng\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Tổng quan về các mối đe dọa trên không gian mạng\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-30 Rev. 1 (Guide for Conducting Risk Assessments)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-30 Rev. 1 (Guide for Conducting Risk Assessments)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Tổng quan về các mối đe dọa trên không gian mạng\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Tổng quan về các mối đe dọa trên không gian mạng\" (Câu 9)?",
            "opts": [
              "Mối đe dọa an ninh mạng (Cyber Threat) là mọi sự kiện hoặc tác nhân có khả năng gây hại đến tính bí mật, toàn vẹn hoặc sẵn sàng của hệ thống thông tin.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mối đe dọa an ninh mạng (Cyber Threat) là mọi sự kiện hoặc tác nhân có khả năng gây hại đến tính bí mật, toàn vẹn hoặc sẵn sàng của hệ thống thông tin."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Tổng quan về các mối đe dọa trên không gian mạng\" (Câu 10)?",
            "opts": [
              "Các nhóm nguy cơ phổ biến gồm: mã độc (Malware), lừa đảo kỹ nghệ xã hội (Phishing/Social Engineering), cấu hình sai (Misconfiguration), lỗ hổng phần mềm chưa vá và rủi ro nội bộ (lỗi thao tác vô ý hoặc lạm quyền).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các nhóm nguy cơ phổ biến gồm: mã độc (Malware), lừa đảo kỹ nghệ xã hội (Phishing/Social Engineering), cấu hình sai (Misconfiguration), lỗ hổng phần mềm chưa vá và rủi ro nội bộ (lỗi thao tác vô ý hoặc lạm quyền)."
          }
        ],
        "summary": "Hiểu bản chất mối đe dọa, lỗ hổng và rủi ro giúp ưu tiên đúng nguồn lực phòng vệ cho tổ chức.",
        "references": [
          "NIST SP 800-30 Rev. 1 (Guide for Conducting Risk Assessments)",
          "MITRE ATT&CK (Defensive Awareness)",
          "ENISA Threat Landscape"
        ]
      },
      {
        "id": 10,
        "title": "Bài 10. Virus, Worm, Trojan và Spyware",
        "simId": "cy-sim-malware",
        "labModule": "soc",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Virus, Worm, Trojan và Spyware.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Virus, Worm, Trojan và Spyware trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Mã độc (Malware) là phần mềm được viết với mục đích gây hại hoặc xâm phạm quyền kiểm soát hệ thống. Bốn nhóm kinh điển gồm Virus, Worm, Trojan và Spyware.",
          "Virus gắn vào tệp hoặc chương trình hợp pháp và cần thao tác người dùng để kích hoạt; Worm (sâu máy tính) có khả năng tự nhân bản và lan truyền qua mạng mà không cần người dùng mở tệp.",
          "Trojan (ngựa thành Troy) ngụy trang thành phần mềm hữu ích (ví dụ công cụ bẻ khóa miễn phí) để đánh lừa người dùng cài đặt; Spyware âm thầm theo dõi thao tác, ghi phím hoặc thu thập dữ liệu cá nhân."
        ],
        "glossary": [
          {
            "en": "Virus",
            "vi": "Mã độc lây nhiễm vào tệp thực thi và cần kích hoạt để lan truyền"
          },
          {
            "en": "Worm",
            "vi": "Sâu máy tính tự động phát tán qua kết nối mạng"
          },
          {
            "en": "Trojan Horse",
            "vi": "Phần mềm độc hại ngụy trang thành ứng dụng hợp pháp"
          },
          {
            "en": "Spyware",
            "vi": "Phần mềm gián điệp âm thầm thu thập thông tin người dùng"
          }
        ],
        "diagram": {
          "title": "Phân biệt Hành vi Mã độc & Lớp Ngăn chặn",
          "nodes": [
            "Nguồn lây (USB / Web / Email)",
            "Ngăn chặn (EDR & Không dùng Crack)",
            "Cô lập mạng (VLAN & Firewall)",
            "Phục hồi sạch (Backup)"
          ]
        },
        "visualGuide": "Mở phân hệ \"soc\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Học sinh tải bộ cài phần mềm \"kích hoạt miễn phí\" từ trang không chính thống rất dễ dính Trojan đánh cắp phiên đăng nhập trình duyệt.",
        "threatAnalysis": "Cài phần mềm lậu, cắm USB chưa quét hoặc dùng tài khoản có quyền Administrator hàng ngày tạo điều kiện cho mã độc chiếm quyền hệ thống.",
        "mitigations": [
          "Chỉ tải phần mềm từ nguồn chính thức, tuyệt đối không dùng phần mềm bẻ khóa (crack).",
          "Bật bảo vệ thời gian thực (Windows Defender/EDR), cập nhật định kỳ và dùng tài khoản Standard cho công việc thường nhật."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Chạy mô phỏng Nhận diện nguy cơ mã độc để so sánh đặc điểm lây lan của Virus, Worm, Trojan và Spyware."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Phân tích nhật ký tiến trình bất thường trong Digital Forensics Lab để nhận diện dấu hiệu Trojan giả mạo tên tệp hệ thống."
        },
        "incidentCase": "Máy trạm phòng máy báo cảnh báo Spyware và gửi lưu lượng bất thường → Ngắt mạng cô lập, đổi mật khẩu tài khoản liên quan từ máy sạch và quét toàn hệ thống.",
        "quiz": [
          {
            "q": "Trong nội dung \"Virus, Worm, Trojan và Spyware\", thuật ngữ \"Virus\" được hiểu chính xác là gì?",
            "opts": [
              "Mã độc lây nhiễm vào tệp thực thi và cần kích hoạt để lan truyền",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Virus\" mang nghĩa \"Mã độc lây nhiễm vào tệp thực thi và cần kích hoạt để lan truyền\" — khái niệm nền tảng của Virus, Worm, Trojan và Spyware."
          },
          {
            "q": "Khái niệm \"Worm\" trong Virus, Worm, Trojan và Spyware dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Sâu máy tính tự động phát tán qua kết nối mạng",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Worm\" là \"Sâu máy tính tự động phát tán qua kết nối mạng\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Virus, Worm, Trojan và Spyware\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Cài phần mềm lậu, cắm USB chưa quét hoặc dùng tài khoản có quyền Administrator hàng ngày tạo điều kiện cho mã độc chiếm quyền hệ thống.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Cài phần mềm lậu, cắm USB chưa quét hoặc dùng tài khoản có quyền Administrator hàng ngày tạo điều kiện cho mã độc chiếm quyền hệ thống.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Virus, Worm, Trojan và Spyware\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Chỉ tải phần mềm từ nguồn chính thức, tuyệt đối không dùng phần mềm bẻ khóa (crack)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Chỉ tải phần mềm từ nguồn chính thức, tuyệt đối không dùng phần mềm bẻ khóa (crack).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Virus, Worm, Trojan và Spyware\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Virus, Worm, Trojan và Spyware\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Virus, Worm, Trojan và Spyware\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Malware Prevention Guidance",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Malware Prevention Guidance."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Virus, Worm, Trojan và Spyware\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Virus, Worm, Trojan và Spyware\" (Câu 9)?",
            "opts": [
              "Mã độc (Malware) là phần mềm được viết với mục đích gây hại hoặc xâm phạm quyền kiểm soát hệ thống. Bốn nhóm kinh điển gồm Virus, Worm, Trojan và Spyware.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Mã độc (Malware) là phần mềm được viết với mục đích gây hại hoặc xâm phạm quyền kiểm soát hệ thống. Bốn nhóm kinh điển gồm Virus, Worm, Trojan và Spyware."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Virus, Worm, Trojan và Spyware\" (Câu 10)?",
            "opts": [
              "Virus gắn vào tệp hoặc chương trình hợp pháp và cần thao tác người dùng để kích hoạt; Worm (sâu máy tính) có khả năng tự nhân bản và lan truyền qua mạng mà không cần người dùng mở tệp.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Virus gắn vào tệp hoặc chương trình hợp pháp và cần thao tác người dùng để kích hoạt; Worm (sâu máy tính) có khả năng tự nhân bản và lan truyền qua mạng mà không cần người dùng mở tệp."
          }
        ],
        "summary": "Phân biệt rõ Virus, Worm, Trojan và Spyware giúp phòng tránh nguồn lây nhiễm phổ biến và phản ứng đúng cách khi có cảnh báo.",
        "references": [
          "CISA Malware Prevention Guidance",
          "Microsoft Learn – Understand Malware Types"
        ]
      },
      {
        "id": 11,
        "title": "Bài 11. Ransomware và các biện pháp phòng ngừa",
        "simId": "cy-sim-backup",
        "labModule": "incident",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Ransomware và các biện pháp phòng ngừa.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Ransomware và các biện pháp phòng ngừa trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Ransomware (mã độc tống tiền) mã hóa dữ liệu trên máy tính, thư mục chia sẻ hoặc máy chủ nhằm làm tê liệt hoạt động và ép buộc nạn nhân trả tiền chuộc. Nhiều biến thể còn kết hợp đánh cắp dữ liệu trước khi mã hóa.",
          "Các cơ quan an ninh mạng (CISA, Cục An toàn thông tin) khuyến cáo KHÔNG trả tiền chuộc vì không có gì bảo đảm lấy lại được dữ liệu và càng tiếp tay cho hoạt động phạm pháp.",
          "Phòng thủ hiệu quả nhất trước Ransomware là chiến lược sao lưu 3-2-1 có bản ngoại tuyến/bất biến (Immutable Backup), phân đoạn mạng hạn chế lây lan ngang, MFA và vá lỗ hổng kịp thời."
        ],
        "glossary": [
          {
            "en": "Ransomware",
            "vi": "Mã độc mã hóa dữ liệu và đòi tiền chuộc"
          },
          {
            "en": "Lateral Movement",
            "vi": "Sự di chuyển ngang của mối đe dọa từ máy này sang máy khác trong mạng nội bộ"
          },
          {
            "en": "Immutable Backup",
            "vi": "Bản sao lưu bất biến không thể bị sửa đổi hoặc xóa trong thời gian lưu giữ"
          },
          {
            "en": "Network Containment",
            "vi": "Cô lập nhanh thiết bị bị ảnh hưởng khỏi mạng để chặn lây lan"
          }
        ],
        "diagram": {
          "title": "Lá chắn 4 Lớp Phòng chống Ransomware",
          "nodes": [
            "Ngăn đầu vào (Chống Phishing + MFA)",
            "Hạn chế lan ngang (VLAN + Least Privilege)",
            "Phát hiện sớm (EDR + SIEM)",
            "Phục hồi chắc chắn (Backup 3-2-1 Offline)"
          ]
        },
        "visualGuide": "Mở phân hệ \"incident\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Nhờ có bản sao lưu ngoại tuyến được kiểm tra phục hồi hằng tháng, một tổ chức giáo dục đã khôi phục toàn bộ dữ liệu sau sự cố mã độc mà không phải thỏa hiệp.",
        "threatAnalysis": "Để ổ sao lưu gắn trực tiếp lên mạng chung với quyền ghi mở rộng khiến bản sao lưu cũng bị mã hóa cùng lúc với dữ liệu chính.",
        "mitigations": [
          "Triển khai sao lưu 3-2-1 với ít nhất 1 bản ngoại tuyến hoặc bất biến và diễn tập phục hồi định kỳ.",
          "Áp dụng đặc quyền tối thiểu trên File Server, tắt SMBv1 và kích hoạt Controlled Folder Access."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm mô phỏng Sao lưu 3-2-1 & Phục hồi dữ liệu để đo thời gian phục hồi (RTO) và mức mất dữ liệu tối đa (RPO)."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Thực hiện kịch bản Incident Response \"Máy tính xuất hiện cảnh báo mã độc\" trong Cybersecurity Lab theo đủ 10 bước chuẩn."
        },
        "incidentCase": "Thư mục chia sẻ xuất hiện hàng loạt tệp đổi đuôi bất thường → Ngắt ngay kết nối mạng máy nguồn, không tắt nguồn đột ngột nếu cần điều tra RAM/log, xác minh bản sạch và phục hồi từ Backup ngoại tuyến.",
        "quiz": [
          {
            "q": "Trong nội dung \"Ransomware và các biện pháp phòng ngừa\", thuật ngữ \"Ransomware\" được hiểu chính xác là gì?",
            "opts": [
              "Mã độc mã hóa dữ liệu và đòi tiền chuộc",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Ransomware\" mang nghĩa \"Mã độc mã hóa dữ liệu và đòi tiền chuộc\" — khái niệm nền tảng của Ransomware và các biện pháp phòng ngừa."
          },
          {
            "q": "Khái niệm \"Lateral Movement\" trong Ransomware và các biện pháp phòng ngừa dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Sự di chuyển ngang của mối đe dọa từ máy này sang máy khác trong mạng nội bộ",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Lateral Movement\" là \"Sự di chuyển ngang của mối đe dọa từ máy này sang máy khác trong mạng nội bộ\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Ransomware và các biện pháp phòng ngừa\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Để ổ sao lưu gắn trực tiếp lên mạng chung với quyền ghi mở rộng khiến bản sao lưu cũng bị mã hóa cùng lúc với dữ liệu chính.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Để ổ sao lưu gắn trực tiếp lên mạng chung với quyền ghi mở rộng khiến bản sao lưu cũng bị mã hóa cùng lúc với dữ liệu chính.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Ransomware và các biện pháp phòng ngừa\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Triển khai sao lưu 3-2-1 với ít nhất 1 bản ngoại tuyến hoặc bất biến và diễn tập phục hồi định kỳ."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Triển khai sao lưu 3-2-1 với ít nhất 1 bản ngoại tuyến hoặc bất biến và diễn tập phục hồi định kỳ.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Ransomware và các biện pháp phòng ngừa\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Ransomware và các biện pháp phòng ngừa\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Ransomware và các biện pháp phòng ngừa\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA #StopRansomware Guide (2024)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA #StopRansomware Guide (2024)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Ransomware và các biện pháp phòng ngừa\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Ransomware và các biện pháp phòng ngừa\" (Câu 9)?",
            "opts": [
              "Ransomware (mã độc tống tiền) mã hóa dữ liệu trên máy tính, thư mục chia sẻ hoặc máy chủ nhằm làm tê liệt hoạt động và ép buộc nạn nhân trả tiền chuộc. Nhiều biến thể còn kết hợp đánh cắp dữ liệu trước khi mã hóa.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Ransomware (mã độc tống tiền) mã hóa dữ liệu trên máy tính, thư mục chia sẻ hoặc máy chủ nhằm làm tê liệt hoạt động và ép buộc nạn nhân trả tiền chuộc. Nhiều biến thể còn kết hợp đánh cắp dữ liệu trước khi mã hóa."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Ransomware và các biện pháp phòng ngừa\" (Câu 10)?",
            "opts": [
              "Các cơ quan an ninh mạng (CISA, Cục An toàn thông tin) khuyến cáo KHÔNG trả tiền chuộc vì không có gì bảo đảm lấy lại được dữ liệu và càng tiếp tay cho hoạt động phạm pháp.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các cơ quan an ninh mạng (CISA, Cục An toàn thông tin) khuyến cáo KHÔNG trả tiền chuộc vì không có gì bảo đảm lấy lại được dữ liệu và càng tiếp tay cho hoạt động phạm pháp."
          }
        ],
        "summary": "Sao lưu 3-2-1 bất biến, phân quyền tối thiểu, phân đoạn mạng và cô lập kịp thời là chìa khóa đánh bại Ransomware.",
        "references": [
          "CISA #StopRansomware Guide (2024)",
          "NIST SP 1800-26 (Data Integrity – Recovering from Ransomware)"
        ]
      },
      {
        "id": 12,
        "title": "Bài 12. Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ",
        "simId": "cy-sim-ids-ips",
        "labModule": "ids_ips",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Từ chối dịch vụ (DoS) và Từ chối dịch vụ phân tán (DDoS) là hiện tượng tài nguyên mạng hoặc máy chủ bị làm quá tải bởi lưu lượng khổng lồ, khiến người dùng hợp pháp không thể truy cập (vi phạm trụ cột Availability).",
          "Botnet là mạng lưới các thiết bị bị kiểm soát từ xa (thường là thiết bị IoT hoặc máy tính dùng mật khẩu mặc định, thiếu cập nhật) bị lợi dụng để phát lưu lượng đồng loạt.",
          "Dưới góc độ phòng thủ, tổ chức kết hợp giám sát ngưỡng lưu lượng, Rate Limiting (giới hạn tần suất), mạng phân phối nội dung CDN/Anycast, bộ lọc biên (DDoS Mitigation) và bảo mật thiết bị IoT để không trở thành mắt xích của Botnet."
        ],
        "glossary": [
          {
            "en": "DDoS (Distributed Denial of Service)",
            "vi": "Tấn công từ chối dịch vụ phân tán làm cạn kiệt tài nguyên hệ thống"
          },
          {
            "en": "Botnet",
            "vi": "Mạng thiết bị bị kiểm soát từ xa do lỗ hổng hoặc mật khẩu yếu"
          },
          {
            "en": "Rate Limiting",
            "vi": "Cơ chế giới hạn số lượng yêu cầu tối đa trên mỗi nguồn trong một khoảng thời gian"
          },
          {
            "en": "Traffic Baseline",
            "vi": "Ngưỡng lưu lượng bình thường dùng làm chuẩn phát hiện đột biến"
          }
        ],
        "diagram": {
          "title": "Kiến trúc Phòng thủ Chống Quá tải Lưu lượng",
          "nodes": [
            "Lưu lượng tăng đột biến",
            "CDN / Scrubbing & Rate Limit",
            "IPS Phát hiện vượt ngưỡng",
            "Duy trì Sẵn sàng cho Người dùng thật"
          ]
        },
        "visualGuide": "Mở phân hệ \"ids_ips\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Cổng tra cứu điểm thi áp dụng bộ nhớ đệm CDN và giới hạn tần suất yêu cầu theo phiên giúp hệ thống vẫn ổn định khi lưu lượng tăng gấp 10 lần.",
        "threatAnalysis": "Không giới hạn tần suất yêu cầu API hoặc đặt máy chủ ứng dụng trực tiếp không có bộ nhớ đệm/bảo vệ biên dễ dẫn đến sập dịch vụ.",
        "mitigations": [
          "Thiết lập đường cơ sở lưu lượng (Baseline), bật Rate Limiting và sử dụng lớp bảo vệ biên/CDN cho website công khai.",
          "Đổi mật khẩu mặc định và cập nhật firmware cho mọi thiết bị mạng, camera và IoT trong nội bộ."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở IDS & IPS Lab, điều chỉnh ngưỡng cảnh báo lưu lượng và quan sát cách IPS tự động giảm tải lưu lượng vượt ngưỡng."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Trong Web Security Lab, cấu hình Rate Limiting để chặn yêu cầu lặp bất thường mà vẫn giữ kết nối mượt cho người dùng hợp lệ."
        },
        "incidentCase": "Biểu đồ lưu lượng SOC tăng vọt bất thường trên Web Server → Bật chế độ IPS + Rate Limit và phối hợp nhà cung cấp hạ tầng kích hoạt lọc lưu lượng.",
        "quiz": [
          {
            "q": "Trong nội dung \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\", thuật ngữ \"DDoS (Distributed Denial of Service)\" được hiểu chính xác là gì?",
            "opts": [
              "Tấn công từ chối dịch vụ phân tán làm cạn kiệt tài nguyên hệ thống",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"DDoS (Distributed Denial of Service)\" mang nghĩa \"Tấn công từ chối dịch vụ phân tán làm cạn kiệt tài nguyên hệ thống\" — khái niệm nền tảng của Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ."
          },
          {
            "q": "Khái niệm \"Botnet\" trong Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Mạng thiết bị bị kiểm soát từ xa do lỗ hổng hoặc mật khẩu yếu",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Botnet\" là \"Mạng thiết bị bị kiểm soát từ xa do lỗ hổng hoặc mật khẩu yếu\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Không giới hạn tần suất yêu cầu API hoặc đặt máy chủ ứng dụng trực tiếp không có bộ nhớ đệm/bảo vệ biên dễ dẫn đến sập dịch vụ.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Không giới hạn tần suất yêu cầu API hoặc đặt máy chủ ứng dụng trực tiếp không có bộ nhớ đệm/bảo vệ biên dễ dẫn đến sập dịch vụ.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Thiết lập đường cơ sở lưu lượng (Baseline), bật Rate Limiting và sử dụng lớp bảo vệ biên/CDN cho website công khai."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Thiết lập đường cơ sở lưu lượng (Baseline), bật Rate Limiting và sử dụng lớp bảo vệ biên/CDN cho website công khai.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Understanding and Responding to Distributed Denial-of-Service Attacks",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Understanding and Responding to Distributed Denial-of-Service Attacks."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\" (Câu 9)?",
            "opts": [
              "Từ chối dịch vụ (DoS) và Từ chối dịch vụ phân tán (DDoS) là hiện tượng tài nguyên mạng hoặc máy chủ bị làm quá tải bởi lưu lượng khổng lồ, khiến người dùng hợp pháp không thể truy cập (vi phạm trụ cột Availability).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Từ chối dịch vụ (DoS) và Từ chối dịch vụ phân tán (DDoS) là hiện tượng tài nguyên mạng hoặc máy chủ bị làm quá tải bởi lưu lượng khổng lồ, khiến người dùng hợp pháp không thể truy cập (vi phạm trụ cột Availability)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\" (Câu 10)?",
            "opts": [
              "Botnet là mạng lưới các thiết bị bị kiểm soát từ xa (thường là thiết bị IoT hoặc máy tính dùng mật khẩu mặc định, thiếu cập nhật) bị lợi dụng để phát lưu lượng đồng loạt.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Botnet là mạng lưới các thiết bị bị kiểm soát từ xa (thường là thiết bị IoT hoặc máy tính dùng mật khẩu mặc định, thiếu cập nhật) bị lợi dụng để phát lưu lượng đồng loạt."
          }
        ],
        "summary": "Phòng thủ DDoS hiệu quả dựa trên thiết lập Baseline lưu lượng, Rate Limiting, CDN bảo vệ biên và giữ sạch thiết bị nội bộ khỏi Botnet.",
        "references": [
          "CISA Understanding and Responding to Distributed Denial-of-Service Attacks",
          "NIST SP 800-189"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 3 – CHƯƠNG 3. CÁC MỐI ĐE DỌA AN NINH MẠNG",
      "questions": [
        {
          "q": "[Chương 3 — Bài 9. Tổng quan về các mối đe dọa trên không gian mạng] Trong nội dung \"Tổng quan về các mối đe dọa trên không gian mạng\", thuật ngữ \"Threat Actor\" được hiểu chính xác là gì?",
          "opts": [
            "Tác nhân có thể gây ra mối đe dọa đối với hệ thống",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Threat Actor\" mang nghĩa \"Tác nhân có thể gây ra mối đe dọa đối với hệ thống\" — khái niệm nền tảng của Tổng quan về các mối đe dọa trên không gian mạng."
        },
        {
          "q": "[Chương 3 — Bài 10. Virus, Worm, Trojan và Spyware] Trong nội dung \"Virus, Worm, Trojan và Spyware\", thuật ngữ \"Virus\" được hiểu chính xác là gì?",
          "opts": [
            "Mã độc lây nhiễm vào tệp thực thi và cần kích hoạt để lan truyền",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Virus\" mang nghĩa \"Mã độc lây nhiễm vào tệp thực thi và cần kích hoạt để lan truyền\" — khái niệm nền tảng của Virus, Worm, Trojan và Spyware."
        },
        {
          "q": "[Chương 3 — Bài 11. Ransomware và các biện pháp phòng ngừa] Trong nội dung \"Ransomware và các biện pháp phòng ngừa\", thuật ngữ \"Ransomware\" được hiểu chính xác là gì?",
          "opts": [
            "Mã độc mã hóa dữ liệu và đòi tiền chuộc",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Ransomware\" mang nghĩa \"Mã độc mã hóa dữ liệu và đòi tiền chuộc\" — khái niệm nền tảng của Ransomware và các biện pháp phòng ngừa."
        },
        {
          "q": "[Chương 3 — Bài 12. Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ] Trong nội dung \"Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ\", thuật ngữ \"DDoS (Distributed Denial of Service)\" được hiểu chính xác là gì?",
          "opts": [
            "Tấn công từ chối dịch vụ phân tán làm cạn kiệt tài nguyên hệ thống",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"DDoS (Distributed Denial of Service)\" mang nghĩa \"Tấn công từ chối dịch vụ phân tán làm cạn kiệt tài nguyên hệ thống\" — khái niệm nền tảng của Botnet, DoS và DDoS dưới góc độ nhận diện và phòng thủ."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 3 (CHƯƠNG 3. CÁC MỐI ĐE DỌA AN NINH MẠNG) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 3. CÁC MỐI ĐE DỌA AN NINH MẠNG.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 3 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 4,
    "title": "CHƯƠNG 4. AN TOÀN THÔNG TIN CÁ NHÂN",
    "desc": "Bảo vệ danh tính số, mật khẩu mạnh, Passphrase, MFA, Passkey và bảo mật tài khoản trực tuyến.",
    "lessons": [
      {
        "id": 13,
        "title": "Bài 13. Bảo vệ thông tin cá nhân trên Internet",
        "simId": "cy-sim-phishing",
        "labModule": "phishing",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Bảo vệ thông tin cá nhân trên Internet.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Bảo vệ thông tin cá nhân trên Internet trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Thông tin định danh cá nhân (PII — Personally Identifiable Information) gồm họ tên, số căn cước, ngày sinh, số điện thoại, địa chỉ nhà, ảnh thẻ học sinh/sinh viên và thông tin tài khoản ngân hàng.",
          "Dấu chân số (Digital Footprint) là toàn bộ dữ liệu bạn để lại khi đăng bài, bình luận, cấp quyền ứng dụng hoặc tham gia biểu mẫu trực tuyến. Dữ liệu tưởng chừng nhỏ lẻ khi ghép nối lại có thể bị lợi dụng để mạo danh hoặc lừa đảo.",
          "Nguyên tắc bảo vệ dữ liệu cá nhân là giảm thiểu chia sẻ công khai, kiểm tra quyền riêng tư định kỳ và chỉ cung cấp thông tin trên kênh chính thức đã xác minh."
        ],
        "glossary": [
          {
            "en": "PII (Personally Identifiable Information)",
            "vi": "Thông tin định danh cá nhân cần được bảo vệ nghiêm ngặt"
          },
          {
            "en": "Digital Footprint",
            "vi": "Dấu chân số để lại qua mọi hoạt động trực tuyến"
          },
          {
            "en": "Data Minimization",
            "vi": "Nguyên tắc tối thiểu hóa dữ liệu — chỉ cung cấp thông tin thực sự cần thiết"
          },
          {
            "en": "Privacy Settings",
            "vi": "Thiết lập quyền riêng tư kiểm soát ai có thể xem thông tin của bạn"
          }
        ],
        "diagram": {
          "title": "Vòng tròn Bảo vệ Thông tin Cá nhân",
          "nodes": [
            "Hạn chế chia sẻ PII",
            "Kiểm soát quyền ứng dụng",
            "Xác minh kênh chính thức",
            "An toàn Danh tính số"
          ]
        },
        "visualGuide": "Mở phân hệ \"phishing\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Không đăng ảnh chụp thẻ học sinh, vé máy bay có mã QR hoặc giấy tờ tùy thân lên mạng xã hội ở chế độ công khai.",
        "threatAnalysis": "Chia sẻ công khai số điện thoại, ngày sinh và thông tin trường lớp giúp kẻ lừa đảo dựng kịch bản mạo danh thầy cô hoặc người thân rất thuyết phục.",
        "mitigations": [
          "Thiết lập quyền riêng tư ở mức bạn bè/cá nhân, tắt chia sẻ vị trí mặc định trên ứng dụng không cần thiết.",
          "Kiểm tra và thu hồi quyền của các ứng dụng bên thứ ba không còn sử dụng."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Rà soát danh sách 10 mục trong Security Checklist (Security Toolkit) về quyền riêng tư tài khoản cá nhân."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng bộ quy tắc \"5 Không – 5 Nên\" bảo vệ thông tin cá nhân dành cho học sinh THPT khi sử dụng mạng xã hội."
        },
        "incidentCase": "Phát hiện tài khoản giả mạo sử dụng ảnh đại diện cá nhân → Lưu ảnh chụp bằng chứng, báo cáo nền tảng chính thức và thông báo ngay cho người thân/nhà trường.",
        "quiz": [
          {
            "q": "Trong nội dung \"Bảo vệ thông tin cá nhân trên Internet\", thuật ngữ \"PII (Personally Identifiable Information)\" được hiểu chính xác là gì?",
            "opts": [
              "Thông tin định danh cá nhân cần được bảo vệ nghiêm ngặt",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"PII (Personally Identifiable Information)\" mang nghĩa \"Thông tin định danh cá nhân cần được bảo vệ nghiêm ngặt\" — khái niệm nền tảng của Bảo vệ thông tin cá nhân trên Internet."
          },
          {
            "q": "Khái niệm \"Digital Footprint\" trong Bảo vệ thông tin cá nhân trên Internet dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Dấu chân số để lại qua mọi hoạt động trực tuyến",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Digital Footprint\" là \"Dấu chân số để lại qua mọi hoạt động trực tuyến\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Bảo vệ thông tin cá nhân trên Internet\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Chia sẻ công khai số điện thoại, ngày sinh và thông tin trường lớp giúp kẻ lừa đảo dựng kịch bản mạo danh thầy cô hoặc người thân rất thuyết phục.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Chia sẻ công khai số điện thoại, ngày sinh và thông tin trường lớp giúp kẻ lừa đảo dựng kịch bản mạo danh thầy cô hoặc người thân rất thuyết phục.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Bảo vệ thông tin cá nhân trên Internet\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Thiết lập quyền riêng tư ở mức bạn bè/cá nhân, tắt chia sẻ vị trí mặc định trên ứng dụng không cần thiết."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Thiết lập quyền riêng tư ở mức bạn bè/cá nhân, tắt chia sẻ vị trí mặc định trên ứng dụng không cần thiết.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Bảo vệ thông tin cá nhân trên Internet\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Bảo vệ thông tin cá nhân trên Internet\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Bảo vệ thông tin cá nhân trên Internet\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Protecting Personal Information",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Protecting Personal Information."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Bảo vệ thông tin cá nhân trên Internet\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo vệ thông tin cá nhân trên Internet\" (Câu 9)?",
            "opts": [
              "Thông tin định danh cá nhân (PII — Personally Identifiable Information) gồm họ tên, số căn cước, ngày sinh, số điện thoại, địa chỉ nhà, ảnh thẻ học sinh/sinh viên và thông tin tài khoản ngân hàng.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Thông tin định danh cá nhân (PII — Personally Identifiable Information) gồm họ tên, số căn cước, ngày sinh, số điện thoại, địa chỉ nhà, ảnh thẻ học sinh/sinh viên và thông tin tài khoản ngân hàng."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo vệ thông tin cá nhân trên Internet\" (Câu 10)?",
            "opts": [
              "Dấu chân số (Digital Footprint) là toàn bộ dữ liệu bạn để lại khi đăng bài, bình luận, cấp quyền ứng dụng hoặc tham gia biểu mẫu trực tuyến. Dữ liệu tưởng chừng nhỏ lẻ khi ghép nối lại có thể bị lợi dụng để mạo danh hoặc lừa đảo.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Dấu chân số (Digital Footprint) là toàn bộ dữ liệu bạn để lại khi đăng bài, bình luận, cấp quyền ứng dụng hoặc tham gia biểu mẫu trực tuyến. Dữ liệu tưởng chừng nhỏ lẻ khi ghép nối lại có thể bị lợi dụng để mạo danh hoặc lừa đảo."
          }
        ],
        "summary": "Bảo vệ PII và kiểm soát dấu chân số giúp giảm thiểu tận gốc nguy cơ mạo danh và lừa đảo trực tuyến.",
        "references": [
          "CISA Protecting Personal Information",
          "Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân"
        ]
      },
      {
        "id": 14,
        "title": "Bài 14. Mật khẩu mạnh và trình quản lý mật khẩu",
        "simId": "cy-sim-password",
        "labModule": "password",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Mật khẩu mạnh và trình quản lý mật khẩu.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Mật khẩu mạnh và trình quản lý mật khẩu trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Theo hướng dẫn NIST SP 800-63B, độ dài mật khẩu quan trọng hơn sự phức tạp khó nhớ: mật khẩu dài tối thiểu 12–16 ký tự hoặc cụm mật khẩu (Passphrase gồm 4–5 từ ngẫu nhiên không liên quan) khó đoán hơn nhiều so với mật khẩu ngắn 8 ký tự.",
          "Tái sử dụng cùng một mật khẩu trên nhiều dịch vụ tạo hiệu ứng dây chuyền (Credential Stuffing): khi một trang web nhỏ bị lộ dữ liệu, tài khoản email và ngân hàng dùng chung mật khẩu cũng gặp nguy hiểm.",
          "Trình quản lý mật khẩu uy tín (Password Manager) lưu trữ mật khẩu mã hóa mạnh bằng một mật khẩu chính duy nhất, giúp mỗi tài khoản đều có mật khẩu riêng dài và ngẫu nhiên."
        ],
        "glossary": [
          {
            "en": "Passphrase",
            "vi": "Cụm mật khẩu dài ghép từ nhiều từ ngẫu nhiên, vừa mạnh vừa dễ nhớ"
          },
          {
            "en": "Entropy",
            "vi": "Độ ngẫu nhiên (tính bằng bit) đo mức độ khó đoán của mật khẩu"
          },
          {
            "en": "Password Manager",
            "vi": "Trình quản lý mật khẩu lưu trữ thông tin đăng nhập đã mã hóa"
          },
          {
            "en": "Salt & Password Hashing",
            "vi": "Thêm chuỗi ngẫu nhiên (Salt) trước khi băm mật khẩu để lưu an toàn phía máy chủ"
          }
        ],
        "diagram": {
          "title": "Quy trình Lưu trữ Mật khẩu An toàn phía Hệ thống",
          "nodes": [
            "Mật khẩu mẫu + Salt ngẫu nhiên",
            "Hàm băm chậm (Argon2 / PBKDF2)",
            "Lưu Hash (Không lưu bản rõ)",
            "So khớp an toàn khi đăng nhập"
          ]
        },
        "visualGuide": "Mở phân hệ \"password\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Thay vì dùng \"HocSinh2026!\", hãy dùng cụm mật khẩu giả lập dài như \"BienXanh-DenPin-MayBay-CamTuCau-74\" hoặc chuỗi ngẫu nhiên 16 ký tự từ Password Manager.",
        "threatAnalysis": "Dùng ngày sinh, tên riêng, chuỗi bàn phím \"qwerty\" hoặc dùng chung mật khẩu cho mọi tài khoản khiến tài khoản dễ bị chiếm đoạt.",
        "mitigations": [
          "Đặt mật khẩu duy nhất dài tối thiểu 12–16 ký tự cho từng dịch vụ; tuyệt đối không chia sẻ hoặc ghi mật khẩu thật vào nơi không an toàn.",
          "Ở phía phát triển hệ thống, luôn lưu mật khẩu bằng hàm băm có Salt (Argon2id/bcrypt/PBKDF2), không bao giờ lưu bản rõ."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Mở Password Security Lab, thử nhập các mật khẩu GIẢ LẬP (không dùng mật khẩu thật!) để xem điểm độ mạnh, entropy và minh họa Salt + Hash."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Tạo 3 Passphrase mẫu bằng Passphrase Generator và phân tích vì sao 2 tài khoản dùng chung mật khẩu làm tăng rủi ro hệ thống."
        },
        "incidentCase": "Nhận thông báo một dịch vụ cũ từng đăng ký bị sự cố rò rỉ → Đổi ngay mật khẩu mới độc nhất cho dịch vụ đó và mọi nơi từng dùng mật khẩu tương tự, đồng thời bật MFA.",
        "quiz": [
          {
            "q": "Trong nội dung \"Mật khẩu mạnh và trình quản lý mật khẩu\", thuật ngữ \"Passphrase\" được hiểu chính xác là gì?",
            "opts": [
              "Cụm mật khẩu dài ghép từ nhiều từ ngẫu nhiên, vừa mạnh vừa dễ nhớ",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Passphrase\" mang nghĩa \"Cụm mật khẩu dài ghép từ nhiều từ ngẫu nhiên, vừa mạnh vừa dễ nhớ\" — khái niệm nền tảng của Mật khẩu mạnh và trình quản lý mật khẩu."
          },
          {
            "q": "Khái niệm \"Entropy\" trong Mật khẩu mạnh và trình quản lý mật khẩu dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Độ ngẫu nhiên (tính bằng bit) đo mức độ khó đoán của mật khẩu",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Entropy\" là \"Độ ngẫu nhiên (tính bằng bit) đo mức độ khó đoán của mật khẩu\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Mật khẩu mạnh và trình quản lý mật khẩu\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Dùng ngày sinh, tên riêng, chuỗi bàn phím \"qwerty\" hoặc dùng chung mật khẩu cho mọi tài khoản khiến tài khoản dễ bị chiếm đoạt.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Dùng ngày sinh, tên riêng, chuỗi bàn phím \"qwerty\" hoặc dùng chung mật khẩu cho mọi tài khoản khiến tài khoản dễ bị chiếm đoạt.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Mật khẩu mạnh và trình quản lý mật khẩu\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Đặt mật khẩu duy nhất dài tối thiểu 12–16 ký tự cho từng dịch vụ; tuyệt đối không chia sẻ hoặc ghi mật khẩu thật vào nơi không an toàn."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Đặt mật khẩu duy nhất dài tối thiểu 12–16 ký tự cho từng dịch vụ; tuyệt đối không chia sẻ hoặc ghi mật khẩu thật vào nơi không an toàn.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Mật khẩu mạnh và trình quản lý mật khẩu\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Mật khẩu mạnh và trình quản lý mật khẩu\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Mật khẩu mạnh và trình quản lý mật khẩu\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "NIST SP 800-63B (Digital Identity Guidelines – Authentication)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như NIST SP 800-63B (Digital Identity Guidelines – Authentication)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Mật khẩu mạnh và trình quản lý mật khẩu\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mật khẩu mạnh và trình quản lý mật khẩu\" (Câu 9)?",
            "opts": [
              "Theo hướng dẫn NIST SP 800-63B, độ dài mật khẩu quan trọng hơn sự phức tạp khó nhớ: mật khẩu dài tối thiểu 12–16 ký tự hoặc cụm mật khẩu (Passphrase gồm 4–5 từ ngẫu nhiên không liên quan) khó đoán hơn nhiều so với mật khẩu ngắn 8 ký tự.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Theo hướng dẫn NIST SP 800-63B, độ dài mật khẩu quan trọng hơn sự phức tạp khó nhớ: mật khẩu dài tối thiểu 12–16 ký tự hoặc cụm mật khẩu (Passphrase gồm 4–5 từ ngẫu nhiên không liên quan) khó đoán hơn nhiều so với mật khẩu ngắn 8 ký tự."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Mật khẩu mạnh và trình quản lý mật khẩu\" (Câu 10)?",
            "opts": [
              "Tái sử dụng cùng một mật khẩu trên nhiều dịch vụ tạo hiệu ứng dây chuyền (Credential Stuffing): khi một trang web nhỏ bị lộ dữ liệu, tài khoản email và ngân hàng dùng chung mật khẩu cũng gặp nguy hiểm.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Tái sử dụng cùng một mật khẩu trên nhiều dịch vụ tạo hiệu ứng dây chuyền (Credential Stuffing): khi một trang web nhỏ bị lộ dữ liệu, tài khoản email và ngân hàng dùng chung mật khẩu cũng gặp nguy hiểm."
          }
        ],
        "summary": "Mật khẩu dài, duy nhất cho từng tài khoản kết hợp trình quản lý mật khẩu và băm có Salt phía máy chủ là tuyến phòng thủ nền tảng.",
        "references": [
          "NIST SP 800-63B (Digital Identity Guidelines – Authentication)",
          "OWASP Password Storage Cheat Sheet"
        ]
      },
      {
        "id": 15,
        "title": "Bài 15. Xác thực đa yếu tố MFA và Passkey",
        "simId": "cy-sim-mfa",
        "labModule": "password",
        "domain": "system",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Xác thực đa yếu tố MFA và Passkey.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Xác thực đa yếu tố MFA và Passkey trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Xác thực đa yếu tố (MFA — Multi-Factor Authentication) yêu cầu tối thiểu 2 trong 3 nhóm yếu tố độc lập: Thứ bạn biết (mật khẩu/PIN), Thứ bạn có (ứng dụng Authenticator TOTP, khóa bảo mật FIDO2) và Thứ thuộc về bạn (vân tay, khuôn mặt).",
          "Các phương thức MFA có độ an toàn khác nhau: ứng dụng tạo mã TOTP (đổi mỗi 30 giây) an toàn hơn SMS OTP, còn khóa phần cứng FIDO2 và Passkey có khả năng chống lừa đảo Phishing (Phishing-Resistant) vượt trội.",
          "Passkey sử dụng mật mã khóa công khai (WebAuthn): khóa riêng tư nằm an toàn trên thiết bị của bạn và chỉ ký xác thực đúng tên miền hợp pháp, nên không thể bị lừa nhập sang trang web giả mạo."
        ],
        "glossary": [
          {
            "en": "MFA (Multi-Factor Authentication)",
            "vi": "Xác thực đa yếu tố kết hợp nhiều lớp minh chứng danh tính"
          },
          {
            "en": "TOTP",
            "vi": "Mã xác thực dùng một lần theo thời gian (thường đổi sau 30 giây)"
          },
          {
            "en": "Passkey (FIDO2/WebAuthn)",
            "vi": "Phương thức đăng nhập không mật khẩu dựa trên khóa công khai gắn tên miền"
          },
          {
            "en": "Phishing-Resistant MFA",
            "vi": "Xác thực đa yếu tố có cơ chế chống lừa đảo tên miền giả"
          }
        ],
        "diagram": {
          "title": "Luồng Xác thực Đa yếu tố & Passkey",
          "nodes": [
            "Bước 1: Nhập định danh / Mật khẩu",
            "Bước 2: Mã TOTP hoặc Ký Passkey theo Tên miền",
            "Xác minh phía Máy chủ",
            "Cấp phiên Đăng nhập An toàn"
          ]
        },
        "visualGuide": "Mở phân hệ \"password\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Khi bật MFA bằng ứng dụng Authenticator, ngay cả khi mật khẩu bị lộ, kẻ gian vẫn không thể đăng nhập nếu không có mã TOTP đổi liên tục trên thiết bị của chủ tài khoản.",
        "threatAnalysis": "Chỉ dùng mật khẩu đơn lẻ hoặc vội vàng phê duyệt thông báo đăng nhập lạ (MFA Fatigue) khiến tài khoản bị chiếm quyền.",
        "mitigations": [
          "Bật MFA (ưu tiên Authenticator App hoặc Passkey) cho email, tài khoản quản trị, mạng xã hội và dịch vụ tài chính.",
          "Lưu mã khôi phục dự phòng (Recovery Codes) ở nơi ngoại tuyến an toàn và tuyệt đối không đọc mã OTP cho bất kỳ ai."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thử nghiệm mô phỏng MFA (mã TOTP 6 số đổi theo chu kỳ) và Passkey trong Password Security Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "So sánh mức độ chống Phishing giữa 3 phương thức: SMS OTP, TOTP App và Passkey/FIDO2 trong báo cáo ngắn."
        },
        "incidentCase": "Điện thoại liên tục hiện thông báo yêu cầu duyệt đăng nhập lạ lúc nửa đêm → Từ chối ngay, đổi mật khẩu tài khoản và rà soát phiên đăng nhập đang hoạt động.",
        "quiz": [
          {
            "q": "Trong nội dung \"Xác thực đa yếu tố MFA và Passkey\", thuật ngữ \"MFA (Multi-Factor Authentication)\" được hiểu chính xác là gì?",
            "opts": [
              "Xác thực đa yếu tố kết hợp nhiều lớp minh chứng danh tính",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"MFA (Multi-Factor Authentication)\" mang nghĩa \"Xác thực đa yếu tố kết hợp nhiều lớp minh chứng danh tính\" — khái niệm nền tảng của Xác thực đa yếu tố MFA và Passkey."
          },
          {
            "q": "Khái niệm \"TOTP\" trong Xác thực đa yếu tố MFA và Passkey dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Mã xác thực dùng một lần theo thời gian (thường đổi sau 30 giây)",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"TOTP\" là \"Mã xác thực dùng một lần theo thời gian (thường đổi sau 30 giây)\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Xác thực đa yếu tố MFA và Passkey\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Chỉ dùng mật khẩu đơn lẻ hoặc vội vàng phê duyệt thông báo đăng nhập lạ (MFA Fatigue) khiến tài khoản bị chiếm quyền.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Chỉ dùng mật khẩu đơn lẻ hoặc vội vàng phê duyệt thông báo đăng nhập lạ (MFA Fatigue) khiến tài khoản bị chiếm quyền.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Xác thực đa yếu tố MFA và Passkey\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Bật MFA (ưu tiên Authenticator App hoặc Passkey) cho email, tài khoản quản trị, mạng xã hội và dịch vụ tài chính."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Bật MFA (ưu tiên Authenticator App hoặc Passkey) cho email, tài khoản quản trị, mạng xã hội và dịch vụ tài chính.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Xác thực đa yếu tố MFA và Passkey\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Xác thực đa yếu tố MFA và Passkey\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Xác thực đa yếu tố MFA và Passkey\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA More Than a Password (MFA Guidance)",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA More Than a Password (MFA Guidance)."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Xác thực đa yếu tố MFA và Passkey\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Xác thực đa yếu tố MFA và Passkey\" (Câu 9)?",
            "opts": [
              "Xác thực đa yếu tố (MFA — Multi-Factor Authentication) yêu cầu tối thiểu 2 trong 3 nhóm yếu tố độc lập: Thứ bạn biết (mật khẩu/PIN), Thứ bạn có (ứng dụng Authenticator TOTP, khóa bảo mật FIDO2) và Thứ thuộc về bạn (vân tay, khuôn mặt).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Xác thực đa yếu tố (MFA — Multi-Factor Authentication) yêu cầu tối thiểu 2 trong 3 nhóm yếu tố độc lập: Thứ bạn biết (mật khẩu/PIN), Thứ bạn có (ứng dụng Authenticator TOTP, khóa bảo mật FIDO2) và Thứ thuộc về bạn (vân tay, khuôn mặt)."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Xác thực đa yếu tố MFA và Passkey\" (Câu 10)?",
            "opts": [
              "Các phương thức MFA có độ an toàn khác nhau: ứng dụng tạo mã TOTP (đổi mỗi 30 giây) an toàn hơn SMS OTP, còn khóa phần cứng FIDO2 và Passkey có khả năng chống lừa đảo Phishing (Phishing-Resistant) vượt trội.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các phương thức MFA có độ an toàn khác nhau: ứng dụng tạo mã TOTP (đổi mỗi 30 giây) an toàn hơn SMS OTP, còn khóa phần cứng FIDO2 và Passkey có khả năng chống lừa đảo Phishing (Phishing-Resistant) vượt trội."
          }
        ],
        "summary": "Bật MFA (đặc biệt là TOTP và Passkey chống Phishing) chặn đứng phần lớn các cuộc chiếm đoạt tài khoản phổ biến hiện nay.",
        "references": [
          "CISA More Than a Password (MFA Guidance)",
          "FIDO Alliance – Passkeys Overview",
          "NIST SP 800-63B"
        ]
      },
      {
        "id": 16,
        "title": "Bài 16. Bảo mật tài khoản mạng xã hội và thư điện tử",
        "simId": "cy-sim-mfa",
        "labModule": "phishing",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Bảo mật tài khoản mạng xã hội và thư điện tử.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Bảo mật tài khoản mạng xã hội và thư điện tử trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Email chính là \"chìa khóa chủ\" của hầu hết các tài khoản trực tuyến khác vì chức năng khôi phục mật khẩu (Forgot Password) đều gửi về email. Do đó email cần mức bảo vệ cao nhất.",
          "Bảo mật tài khoản mạng xã hội và email gồm: mật khẩu mạnh riêng biệt, bật MFA/Passkey, kiểm tra lịch sử thiết bị đăng nhập, rà soát quy tắc tự động chuyển tiếp thư (Auto-Forwarding) và gỡ bỏ ứng dụng liên kết lạ.",
          "Người dùng cần cảnh giác với các đường dẫn rút gọn, tệp đính kèm lạ và yêu cầu cấp quyền OAuth vượt quá nhu cầu thực tế."
        ],
        "glossary": [
          {
            "en": "Account Takeover (ATO)",
            "vi": "Hành vi chiếm đoạt quyền kiểm soát tài khoản trực tuyến của người khác"
          },
          {
            "en": "Session Hijacking",
            "vi": "Chiếm đoạt phiên đăng nhập đang hoạt động"
          },
          {
            "en": "OAuth App Permissions",
            "vi": "Quyền truy cập mà người dùng cấp cho ứng dụng bên thứ ba"
          },
          {
            "en": "Recovery Email / Phone",
            "vi": "Kênh khôi phục tài khoản cần được cập nhật và bảo vệ chặt"
          }
        ],
        "diagram": {
          "title": "Checklist 4 Bước Khóa chặt Email & Mạng xã hội",
          "nodes": [
            "Mật khẩu độc nhất + MFA",
            "Kiểm tra Thiết bị & Phiên đăng nhập",
            "Rà soát Quy tắc Forwarding & App OAuth",
            "Cập nhật Kênh khôi phục chính chủ"
          ]
        },
        "visualGuide": "Mở phân hệ \"phishing\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Sau khi đăng nhập tài khoản học tập trên máy tính phòng máy chung, học sinh luôn nhấn Đăng xuất (Sign Out) và không lưu mật khẩu trên trình duyệt công cộng.",
        "threatAnalysis": "Quên đăng xuất trên máy công cộng hoặc cấp quyền OAuth cho tiện ích trình duyệt lạ có thể khiến tài khoản gửi tin nhắn lừa đảo hàng loạt.",
        "mitigations": [
          "Định kỳ hàng tháng kiểm tra mục \"Thiết bị đã đăng nhập\" và thu hồi ngay thiết bị lạ hoặc ứng dụng không dùng.",
          "Sử dụng chế độ ẩn danh khi buộc phải dùng máy tính dùng chung và luôn đăng xuất hoàn toàn."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thực hiện đánh giá bảo mật tài khoản cá nhân mẫu qua Security Checklist trong Security Toolkit."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xử lý tình huống Incident Response \"Tài khoản có hoạt động đăng nhập bất thường\" (thu hồi phiên, đổi mật khẩu mẫu, bật MFA)."
        },
        "incidentCase": "Phát hiện thư lạ tự động gửi từ hộp thư của mình → Đổi mật khẩu ngay trên thiết bị sạch, đăng xuất mọi phiên, kiểm tra mục Auto-Forwarding và thông báo cho danh bạ.",
        "quiz": [
          {
            "q": "Trong nội dung \"Bảo mật tài khoản mạng xã hội và thư điện tử\", thuật ngữ \"Account Takeover (ATO)\" được hiểu chính xác là gì?",
            "opts": [
              "Hành vi chiếm đoạt quyền kiểm soát tài khoản trực tuyến của người khác",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Account Takeover (ATO)\" mang nghĩa \"Hành vi chiếm đoạt quyền kiểm soát tài khoản trực tuyến của người khác\" — khái niệm nền tảng của Bảo mật tài khoản mạng xã hội và thư điện tử."
          },
          {
            "q": "Khái niệm \"Session Hijacking\" trong Bảo mật tài khoản mạng xã hội và thư điện tử dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Chiếm đoạt phiên đăng nhập đang hoạt động",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Session Hijacking\" là \"Chiếm đoạt phiên đăng nhập đang hoạt động\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Bảo mật tài khoản mạng xã hội và thư điện tử\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Quên đăng xuất trên máy công cộng hoặc cấp quyền OAuth cho tiện ích trình duyệt lạ có thể khiến tài khoản gửi tin nhắn lừa đảo hàng loạt.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Quên đăng xuất trên máy công cộng hoặc cấp quyền OAuth cho tiện ích trình duyệt lạ có thể khiến tài khoản gửi tin nhắn lừa đảo hàng loạt.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Bảo mật tài khoản mạng xã hội và thư điện tử\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Định kỳ hàng tháng kiểm tra mục \"Thiết bị đã đăng nhập\" và thu hồi ngay thiết bị lạ hoặc ứng dụng không dùng."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Định kỳ hàng tháng kiểm tra mục \"Thiết bị đã đăng nhập\" và thu hồi ngay thiết bị lạ hoặc ứng dụng không dùng.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Bảo mật tài khoản mạng xã hội và thư điện tử\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Bảo mật tài khoản mạng xã hội và thư điện tử\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Bảo mật tài khoản mạng xã hội và thư điện tử\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Securing Online Accounts",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Securing Online Accounts."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Bảo mật tài khoản mạng xã hội và thư điện tử\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo mật tài khoản mạng xã hội và thư điện tử\" (Câu 9)?",
            "opts": [
              "Email chính là \"chìa khóa chủ\" của hầu hết các tài khoản trực tuyến khác vì chức năng khôi phục mật khẩu (Forgot Password) đều gửi về email. Do đó email cần mức bảo vệ cao nhất.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Email chính là \"chìa khóa chủ\" của hầu hết các tài khoản trực tuyến khác vì chức năng khôi phục mật khẩu (Forgot Password) đều gửi về email. Do đó email cần mức bảo vệ cao nhất."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Bảo mật tài khoản mạng xã hội và thư điện tử\" (Câu 10)?",
            "opts": [
              "Bảo mật tài khoản mạng xã hội và email gồm: mật khẩu mạnh riêng biệt, bật MFA/Passkey, kiểm tra lịch sử thiết bị đăng nhập, rà soát quy tắc tự động chuyển tiếp thư (Auto-Forwarding) và gỡ bỏ ứng dụng liên kết lạ.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Bảo mật tài khoản mạng xã hội và email gồm: mật khẩu mạnh riêng biệt, bật MFA/Passkey, kiểm tra lịch sử thiết bị đăng nhập, rà soát quy tắc tự động chuyển tiếp thư (Auto-Forwarding) và gỡ bỏ ứng dụng liên kết lạ."
          }
        ],
        "summary": "Bảo vệ hộp thư chính và tài khoản mạng xã hội bằng MFA, kiểm soát phiên và rà soát ứng dụng liên kết giúp ngăn chặn chiếm đoạt danh tính.",
        "references": [
          "CISA Securing Online Accounts",
          "Google / Microsoft Account Security Best Practices"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 4 – CHƯƠNG 4. AN TOÀN THÔNG TIN CÁ NHÂN",
      "questions": [
        {
          "q": "[Chương 4 — Bài 13. Bảo vệ thông tin cá nhân trên Internet] Trong nội dung \"Bảo vệ thông tin cá nhân trên Internet\", thuật ngữ \"PII (Personally Identifiable Information)\" được hiểu chính xác là gì?",
          "opts": [
            "Thông tin định danh cá nhân cần được bảo vệ nghiêm ngặt",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"PII (Personally Identifiable Information)\" mang nghĩa \"Thông tin định danh cá nhân cần được bảo vệ nghiêm ngặt\" — khái niệm nền tảng của Bảo vệ thông tin cá nhân trên Internet."
        },
        {
          "q": "[Chương 4 — Bài 14. Mật khẩu mạnh và trình quản lý mật khẩu] Trong nội dung \"Mật khẩu mạnh và trình quản lý mật khẩu\", thuật ngữ \"Passphrase\" được hiểu chính xác là gì?",
          "opts": [
            "Cụm mật khẩu dài ghép từ nhiều từ ngẫu nhiên, vừa mạnh vừa dễ nhớ",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Passphrase\" mang nghĩa \"Cụm mật khẩu dài ghép từ nhiều từ ngẫu nhiên, vừa mạnh vừa dễ nhớ\" — khái niệm nền tảng của Mật khẩu mạnh và trình quản lý mật khẩu."
        },
        {
          "q": "[Chương 4 — Bài 15. Xác thực đa yếu tố MFA và Passkey] Trong nội dung \"Xác thực đa yếu tố MFA và Passkey\", thuật ngữ \"MFA (Multi-Factor Authentication)\" được hiểu chính xác là gì?",
          "opts": [
            "Xác thực đa yếu tố kết hợp nhiều lớp minh chứng danh tính",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"MFA (Multi-Factor Authentication)\" mang nghĩa \"Xác thực đa yếu tố kết hợp nhiều lớp minh chứng danh tính\" — khái niệm nền tảng của Xác thực đa yếu tố MFA và Passkey."
        },
        {
          "q": "[Chương 4 — Bài 16. Bảo mật tài khoản mạng xã hội và thư điện tử] Trong nội dung \"Bảo mật tài khoản mạng xã hội và thư điện tử\", thuật ngữ \"Account Takeover (ATO)\" được hiểu chính xác là gì?",
          "opts": [
            "Hành vi chiếm đoạt quyền kiểm soát tài khoản trực tuyến của người khác",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Account Takeover (ATO)\" mang nghĩa \"Hành vi chiếm đoạt quyền kiểm soát tài khoản trực tuyến của người khác\" — khái niệm nền tảng của Bảo mật tài khoản mạng xã hội và thư điện tử."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 4 (CHƯƠNG 4. AN TOÀN THÔNG TIN CÁ NHÂN) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 4. AN TOÀN THÔNG TIN CÁ NHÂN.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 4 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  },
  {
    "id": 5,
    "title": "CHƯƠNG 5. NHẬN DIỆN LỪA ĐẢO TRỰC TUYẾN",
    "desc": "Phishing, kỹ nghệ xã hội, nhận diện website/email/URL giả mạo và xác minh Deepfake bằng AI.",
    "lessons": [
      {
        "id": 17,
        "title": "Bài 17. Phishing và các dấu hiệu nhận biết",
        "simId": "cy-sim-phishing",
        "labModule": "phishing",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Phishing và các dấu hiệu nhận biết.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Phishing và các dấu hiệu nhận biết trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Phishing là hình thức lừa đảo trực tuyến giả mạo tổ chức uy tín (ngân hàng, nhà trường, cơ quan nhà nước, sàn thương mại) qua email, SMS (Smishing) hoặc cuộc gọi (Vishing) nhằm đánh lừa nạn nhân cung cấp mật khẩu, OTP hoặc mở tệp độc hại.",
          "5 dấu hiệu nhận biết cốt lõi: (1) Địa chỉ người gửi lệch tên miền chính thức; (2) Tạo cảm giác khẩn cấp hoặc đe dọa khóa tài khoản ngay lập tức; (3) Liên kết dẫn đến tên miền lạ/giả mạo ký tự; (4) Yêu cầu nhập mật khẩu, mã OTP hoặc chuyển tiền; (5) Lỗi chính tả, lời chào chung chung bất thường.",
          "Nguyên tắc vàng: Dừng lại (Pause) — Kiểm tra kỹ tên miền gốc — Xác minh qua kênh chính thức độc lập (tự gõ địa chỉ trang web hoặc gọi số hotline công khai)."
        ],
        "glossary": [
          {
            "en": "Phishing",
            "vi": "Lừa đảo giả mạo qua email hoặc trang web để đánh cắp thông tin"
          },
          {
            "en": "Spear Phishing",
            "vi": "Lừa đảo nhắm mục tiêu cụ thể vào một cá nhân hoặc tổ chức"
          },
          {
            "en": "Smishing / Vishing",
            "vi": "Lừa đảo qua tin nhắn SMS / cuộc gọi thoại"
          },
          {
            "en": "Typosquatting",
            "vi": "Đăng ký tên miền gần giống tên miền thật bằng cách thay đổi ký tự nhỏ"
          }
        ],
        "diagram": {
          "title": "Quy trình 4 Bước Ứng phó Nghi ngờ Phishing",
          "nodes": [
            "1. Dừng lại — Không bấm link",
            "2. Soi địa chỉ gửi & URL gốc",
            "3. Xác minh qua kênh độc lập",
            "4. Báo cáo & Xóa an toàn"
          ]
        },
        "visualGuide": "Mở phân hệ \"phishing\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Email ghi người gửi là \"Phòng Đào tạo\" nhưng địa chỉ thực là \"daotao-truong@free-mail-alert.example\" và yêu cầu đăng nhập gấp trong 15 phút để tránh hủy kết quả thi.",
        "threatAnalysis": "Tâm lý sợ hãi hoặc vội vàng khiến người dùng bấm vào liên kết giả và tự tay cung cấp thông tin đăng nhập/OTP.",
        "mitigations": [
          "Luôn kiểm tra kỹ tên miền chính (Root Domain) trước khi đăng nhập và sử dụng Passkey/Password Manager (tự từ chối điền trên trang giả).",
          "Triển khai SPF, DKIM và DMARC cho hệ thống email tổ chức để chống giả mạo người gửi."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Hoàn thành 5 tình huống đầu tiên trong Phishing Awareness Lab và chỉ ra đúng các dấu hiệu đáng ngờ."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Sử dụng URL Structure Analyzer (phân tích văn bản ngoại tuyến) để tách Scheme, Subdomain, Root Domain và phát hiện kỹ thuật đánh lừa tên miền con."
        },
        "incidentCase": "Nhiều học sinh nhận email giả mạo thông báo học bổng yêu cầu nhập mật khẩu → Cảnh báo toàn trường, thu hồi phiên tài khoản đã lỡ nhập và báo cáo bộ phận IT.",
        "quiz": [
          {
            "q": "Trong nội dung \"Phishing và các dấu hiệu nhận biết\", thuật ngữ \"Phishing\" được hiểu chính xác là gì?",
            "opts": [
              "Lừa đảo giả mạo qua email hoặc trang web để đánh cắp thông tin",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Phishing\" mang nghĩa \"Lừa đảo giả mạo qua email hoặc trang web để đánh cắp thông tin\" — khái niệm nền tảng của Phishing và các dấu hiệu nhận biết."
          },
          {
            "q": "Khái niệm \"Spear Phishing\" trong Phishing và các dấu hiệu nhận biết dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Lừa đảo nhắm mục tiêu cụ thể vào một cá nhân hoặc tổ chức",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Spear Phishing\" là \"Lừa đảo nhắm mục tiêu cụ thể vào một cá nhân hoặc tổ chức\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Phishing và các dấu hiệu nhận biết\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Tâm lý sợ hãi hoặc vội vàng khiến người dùng bấm vào liên kết giả và tự tay cung cấp thông tin đăng nhập/OTP.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Tâm lý sợ hãi hoặc vội vàng khiến người dùng bấm vào liên kết giả và tự tay cung cấp thông tin đăng nhập/OTP.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Phishing và các dấu hiệu nhận biết\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Luôn kiểm tra kỹ tên miền chính (Root Domain) trước khi đăng nhập và sử dụng Passkey/Password Manager (tự từ chối điền trên trang giả)."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Luôn kiểm tra kỹ tên miền chính (Root Domain) trước khi đăng nhập và sử dụng Passkey/Password Manager (tự từ chối điền trên trang giả).\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Phishing và các dấu hiệu nhận biết\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Phishing và các dấu hiệu nhận biết\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Phishing và các dấu hiệu nhận biết\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Phishing Guidance",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Phishing Guidance."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Phishing và các dấu hiệu nhận biết\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Phishing và các dấu hiệu nhận biết\" (Câu 9)?",
            "opts": [
              "Phishing là hình thức lừa đảo trực tuyến giả mạo tổ chức uy tín (ngân hàng, nhà trường, cơ quan nhà nước, sàn thương mại) qua email, SMS (Smishing) hoặc cuộc gọi (Vishing) nhằm đánh lừa nạn nhân cung cấp mật khẩu, OTP hoặc mở tệp độc hại.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Phishing là hình thức lừa đảo trực tuyến giả mạo tổ chức uy tín (ngân hàng, nhà trường, cơ quan nhà nước, sàn thương mại) qua email, SMS (Smishing) hoặc cuộc gọi (Vishing) nhằm đánh lừa nạn nhân cung cấp mật khẩu, OTP hoặc mở tệp độc hại."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Phishing và các dấu hiệu nhận biết\" (Câu 10)?",
            "opts": [
              "5 dấu hiệu nhận biết cốt lõi: (1) Địa chỉ người gửi lệch tên miền chính thức; (2) Tạo cảm giác khẩn cấp hoặc đe dọa khóa tài khoản ngay lập tức; (3) Liên kết dẫn đến tên miền lạ/giả mạo ký tự; (4) Yêu cầu nhập mật khẩu, mã OTP hoặc chuyển tiền; (5) Lỗi chính tả, lời chào chung chung bất thường.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: 5 dấu hiệu nhận biết cốt lõi: (1) Địa chỉ người gửi lệch tên miền chính thức; (2) Tạo cảm giác khẩn cấp hoặc đe dọa khóa tài khoản ngay lập tức; (3) Liên kết dẫn đến tên miền lạ/giả mạo ký tự; (4) Yêu cầu nhập mật khẩu, mã OTP hoặc chuyển tiền; (5) Lỗi chính tả, lời chào chung chung bất thường."
          }
        ],
        "summary": "Nhận diện sớm dấu hiệu khẩn cấp giả tạo, sai tên miền và luôn xác minh độc lập giúp phòng tránh hiệu quả Phishing.",
        "references": [
          "CISA Phishing Guidance",
          "Cục An toàn thông tin (Bộ TT&TT) – Cẩm nang nhận diện lừa đảo trực tuyến"
        ]
      },
      {
        "id": 18,
        "title": "Bài 18. Social Engineering và kỹ năng phòng tránh",
        "simId": "cy-sim-phishing",
        "labModule": "phishing",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Social Engineering và kỹ năng phòng tránh.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Social Engineering và kỹ năng phòng tránh trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "Kỹ nghệ xã hội (Social Engineering) khai thác tâm lý con người (tin tưởng, sợ hãi, tò mò, lòng tốt, mong muốn nhận thưởng) thay vì lỗ hổng kỹ thuật để đạt mục đích trái phép.",
          "Các kịch bản phổ biến gồm Pretexting (dựng câu chuyện mạo danh nhân viên kỹ thuật/cơ quan chức năng), Baiting (mồi nhử USB rơi hoặc quà tặng miễn phí), và Tailgating (đi theo người có thẻ vào khu vực hạn chế).",
          "Phòng thủ Social Engineering đòi hỏi tư duy \"Xác minh trước, tin tưởng sau\" (Verify Before Trust) và tuân thủ quy trình xác nhận hai chiều cho mọi yêu cầu nhạy cảm."
        ],
        "glossary": [
          {
            "en": "Social Engineering",
            "vi": "Kỹ nghệ xã hội — thao túng tâm lý để khai thác thông tin hoặc hành động"
          },
          {
            "en": "Pretexting",
            "vi": "Dựng kịch bản giả mạo chức danh/vai trò để tạo lòng tin"
          },
          {
            "en": "Baiting",
            "vi": "Dùng mồi nhử vật lý (USB lạ) hoặc quà tặng số để dụ kích hoạt mã độc"
          },
          {
            "en": "Out-of-Band Verification",
            "vi": "Xác minh qua một kênh liên lạc độc lập khác với kênh vừa nhận yêu cầu"
          }
        ],
        "diagram": {
          "title": "Cơ chế Thao túng Tâm lý & Cách Phá vỡ",
          "nodes": [
            "Kích hoạt cảm xúc (Gấp / Sợ / Tham)",
            "Tạm dừng 30 giây kiểm chứng",
            "Xác minh qua kênh thứ 2",
            "Từ chối yêu cầu không hợp lệ"
          ]
        },
        "visualGuide": "Mở phân hệ \"phishing\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Người lạ gọi điện tự xưng kỹ thuật viên yêu cầu đọc mật khẩu và mã OTP để \"nâng cấp tài khoản\" — nhân viên được đào tạo kiên quyết từ chối và gọi lại số nội bộ của phòng IT.",
        "threatAnalysis": "Ngay cả hệ thống có tường lửa mạnh vẫn có thể bị vượt qua nếu một người dùng bị thao túng tâm lý chia sẻ quyền truy cập.",
        "mitigations": [
          "Tuyệt đối không cung cấp mật khẩu, mã OTP hoặc cài phần mềm điều khiển từ xa theo yêu cầu qua điện thoại/tin nhắn lạ.",
          "Áp dụng quy trình xác nhận độc lập đối với mọi yêu cầu chuyển tiền, cấp quyền hoặc chia sẻ dữ liệu."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Thực hành 5 tình huống Social Engineering trong Phishing Awareness Lab và phân loại mức độ rủi ro."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng kịch bản diễn tập nâng cao nhận thức (không gửi email lừa đảo thật) giúp lớp học nhận diện 4 chiêu thức thao túng tâm lý."
        },
        "incidentCase": "Nhặt được chiếc USB không rõ chủ nhân trong phòng máy → Không cắm vào máy tính; bàn giao cho giáo viên/quản trị hệ thống xử lý theo quy định.",
        "quiz": [
          {
            "q": "Trong nội dung \"Social Engineering và kỹ năng phòng tránh\", thuật ngữ \"Social Engineering\" được hiểu chính xác là gì?",
            "opts": [
              "Kỹ nghệ xã hội — thao túng tâm lý để khai thác thông tin hoặc hành động",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Social Engineering\" mang nghĩa \"Kỹ nghệ xã hội — thao túng tâm lý để khai thác thông tin hoặc hành động\" — khái niệm nền tảng của Social Engineering và kỹ năng phòng tránh."
          },
          {
            "q": "Khái niệm \"Pretexting\" trong Social Engineering và kỹ năng phòng tránh dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Dựng kịch bản giả mạo chức danh/vai trò để tạo lòng tin",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Pretexting\" là \"Dựng kịch bản giả mạo chức danh/vai trò để tạo lòng tin\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Social Engineering và kỹ năng phòng tránh\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Ngay cả hệ thống có tường lửa mạnh vẫn có thể bị vượt qua nếu một người dùng bị thao túng tâm lý chia sẻ quyền truy cập.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Ngay cả hệ thống có tường lửa mạnh vẫn có thể bị vượt qua nếu một người dùng bị thao túng tâm lý chia sẻ quyền truy cập.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Social Engineering và kỹ năng phòng tránh\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Tuyệt đối không cung cấp mật khẩu, mã OTP hoặc cài phần mềm điều khiển từ xa theo yêu cầu qua điện thoại/tin nhắn lạ."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Tuyệt đối không cung cấp mật khẩu, mã OTP hoặc cài phần mềm điều khiển từ xa theo yêu cầu qua điện thoại/tin nhắn lạ.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Social Engineering và kỹ năng phòng tránh\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Social Engineering và kỹ năng phòng tránh\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Social Engineering và kỹ năng phòng tránh\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA Avoiding Social Engineering and Phishing Attacks",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA Avoiding Social Engineering and Phishing Attacks."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Social Engineering và kỹ năng phòng tránh\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Social Engineering và kỹ năng phòng tránh\" (Câu 9)?",
            "opts": [
              "Kỹ nghệ xã hội (Social Engineering) khai thác tâm lý con người (tin tưởng, sợ hãi, tò mò, lòng tốt, mong muốn nhận thưởng) thay vì lỗ hổng kỹ thuật để đạt mục đích trái phép.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Kỹ nghệ xã hội (Social Engineering) khai thác tâm lý con người (tin tưởng, sợ hãi, tò mò, lòng tốt, mong muốn nhận thưởng) thay vì lỗ hổng kỹ thuật để đạt mục đích trái phép."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Social Engineering và kỹ năng phòng tránh\" (Câu 10)?",
            "opts": [
              "Các kịch bản phổ biến gồm Pretexting (dựng câu chuyện mạo danh nhân viên kỹ thuật/cơ quan chức năng), Baiting (mồi nhử USB rơi hoặc quà tặng miễn phí), và Tailgating (đi theo người có thẻ vào khu vực hạn chế).",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Các kịch bản phổ biến gồm Pretexting (dựng câu chuyện mạo danh nhân viên kỹ thuật/cơ quan chức năng), Baiting (mồi nhử USB rơi hoặc quà tặng miễn phí), và Tailgating (đi theo người có thẻ vào khu vực hạn chế)."
          }
        ],
        "summary": "Kỹ năng phòng tránh Social Engineering cốt lõi là giữ bình tĩnh, không hành động vội dưới áp lực và luôn xác minh qua kênh độc lập.",
        "references": [
          "CISA Avoiding Social Engineering and Phishing Attacks",
          "NIST SP 800-50 (Security Awareness and Training)"
        ]
      },
      {
        "id": 19,
        "title": "Bài 19. Nhận diện website, email và tin nhắn giả mạo",
        "simId": "cy-sim-phishing",
        "labModule": "toolkit",
        "domain": "threats",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Nhận diện website, email và tin nhắn giả mạo.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Nhận diện website, email và tin nhắn giả mạo trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "URL gồm nhiều thành phần: giao thức (https://), tên miền phụ (subdomain), tên miền chính (root domain), phần mở rộng (.vn, .edu.vn, .com) và đường dẫn (/login). Kẻ giả mạo thường đặt tên thương hiệu ở phần subdomain như \"bank-login.verify-account.example\" — tên miền thật nằm ngay trước dấu \"/\" đầu tiên là \"verify-account.example\".",
          "Biểu tượng ổ khóa HTTPS chỉ cho biết đường truyền được mã hóa, KHÔNG chứng minh trang web đó là chính chủ hay đáng tin cậy — nhiều trang lừa đảo cũng đăng ký chứng chỉ HTTPS miễn phí.",
          "Với mã QR (Quishing), luôn xem trước địa chỉ đích trên trình quét trước khi mở, tránh quét mã QR dán đè ở nơi công cộng."
        ],
        "glossary": [
          {
            "en": "Root Domain",
            "vi": "Tên miền chính xác định tổ chức sở hữu thực sự của địa chỉ web"
          },
          {
            "en": "Subdomain Spoofing",
            "vi": "Đặt tên thương hiệu giả vào tên miền phụ để đánh lừa mắt nhìn"
          },
          {
            "en": "Quishing (QR Phishing)",
            "vi": "Lừa đảo thông qua mã QR dẫn đến trang web giả mạo"
          },
          {
            "en": "Homograph Attack",
            "vi": "Dùng ký tự nhìn gần giống (ví dụ chữ l và số 1, chữ rn và m) để giả mạo tên miền"
          }
        ],
        "diagram": {
          "title": "Giải phẫu Cấu trúc URL An toàn",
          "nodes": [
            "https:// (Mã hóa đường truyền)",
            "portal. (Subdomain)",
            "school.edu.vn (Tên miền chính!)",
            "/login (Đường dẫn)"
          ]
        },
        "visualGuide": "Mở phân hệ \"toolkit\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "So sánh \"https://portal.school.edu.vn/login\" (hợp lệ) với \"https://portal.school.edu.vn.verify-now.example/login\" (tên miền thật là verify-now.example → giả mạo!).",
        "threatAnalysis": "Hiểu nhầm biểu tượng ổ khóa HTTPS là \"trang web an toàn 100%\" hoặc chỉ đọc phần đầu URL dẫn đến đăng nhập nhầm vào trang giả.",
        "mitigations": [
          "Đọc ngược từ dấu \"/\" đầu tiên về bên trái để xác định đúng Root Domain.",
          "Lưu dấu trang (Bookmark) các trang quan trọng (ngân hàng, cổng học tập) thay vì bấm liên kết từ tin nhắn."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Nhập 5 URL mẫu giả lập vào URL Structure Analyzer trong Security Toolkit (chỉ phân tích chuỗi văn bản, không truy cập mạng) để phát hiện dấu hiệu giả mạo."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Hoàn thành nhóm tình huống Website & Mã QR giả lập trong Phishing Awareness Lab với độ chính xác ≥ 90%."
        },
        "incidentCase": "Phát hiện mã QR dán đè tại bảng thông báo dẫn tới tên miền lạ → Không nhập thông tin, chụp ảnh báo ban quản lý tháo bỏ và cảnh báo mọi người.",
        "quiz": [
          {
            "q": "Trong nội dung \"Nhận diện website, email và tin nhắn giả mạo\", thuật ngữ \"Root Domain\" được hiểu chính xác là gì?",
            "opts": [
              "Tên miền chính xác định tổ chức sở hữu thực sự của địa chỉ web",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Root Domain\" mang nghĩa \"Tên miền chính xác định tổ chức sở hữu thực sự của địa chỉ web\" — khái niệm nền tảng của Nhận diện website, email và tin nhắn giả mạo."
          },
          {
            "q": "Khái niệm \"Subdomain Spoofing\" trong Nhận diện website, email và tin nhắn giả mạo dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Đặt tên thương hiệu giả vào tên miền phụ để đánh lừa mắt nhìn",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Subdomain Spoofing\" là \"Đặt tên thương hiệu giả vào tên miền phụ để đánh lừa mắt nhìn\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Nhận diện website, email và tin nhắn giả mạo\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Hiểu nhầm biểu tượng ổ khóa HTTPS là \"trang web an toàn 100%\" hoặc chỉ đọc phần đầu URL dẫn đến đăng nhập nhầm vào trang giả.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Hiểu nhầm biểu tượng ổ khóa HTTPS là \"trang web an toàn 100%\" hoặc chỉ đọc phần đầu URL dẫn đến đăng nhập nhầm vào trang giả.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Nhận diện website, email và tin nhắn giả mạo\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Đọc ngược từ dấu \"/\" đầu tiên về bên trái để xác định đúng Root Domain."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Đọc ngược từ dấu \"/\" đầu tiên về bên trái để xác định đúng Root Domain.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Nhận diện website, email và tin nhắn giả mạo\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Nhận diện website, email và tin nhắn giả mạo\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Nhận diện website, email và tin nhắn giả mạo\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "OWASP Phishing Prevention Guidance",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như OWASP Phishing Prevention Guidance."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Nhận diện website, email và tin nhắn giả mạo\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nhận diện website, email và tin nhắn giả mạo\" (Câu 9)?",
            "opts": [
              "URL gồm nhiều thành phần: giao thức (https://), tên miền phụ (subdomain), tên miền chính (root domain), phần mở rộng (.vn, .edu.vn, .com) và đường dẫn (/login). Kẻ giả mạo thường đặt tên thương hiệu ở phần subdomain như \"bank-login.verify-account.example\" — tên miền thật nằm ngay trước dấu \"/\" đầu tiên là \"verify-account.example\".",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: URL gồm nhiều thành phần: giao thức (https://), tên miền phụ (subdomain), tên miền chính (root domain), phần mở rộng (.vn, .edu.vn, .com) và đường dẫn (/login). Kẻ giả mạo thường đặt tên thương hiệu ở phần subdomain như \"bank-login.verify-account.example\" — tên miền thật nằm ngay trước dấu \"/\" đầu tiên là \"verify-account.example\"."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Nhận diện website, email và tin nhắn giả mạo\" (Câu 10)?",
            "opts": [
              "Biểu tượng ổ khóa HTTPS chỉ cho biết đường truyền được mã hóa, KHÔNG chứng minh trang web đó là chính chủ hay đáng tin cậy — nhiều trang lừa đảo cũng đăng ký chứng chỉ HTTPS miễn phí.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Biểu tượng ổ khóa HTTPS chỉ cho biết đường truyền được mã hóa, KHÔNG chứng minh trang web đó là chính chủ hay đáng tin cậy — nhiều trang lừa đảo cũng đăng ký chứng chỉ HTTPS miễn phí."
          }
        ],
        "summary": "Đọc đúng tên miền gốc (Root Domain), không tin mù quáng biểu tượng ổ khóa và kiểm tra trước đích của mã QR là kỹ năng sống còn trên Internet.",
        "references": [
          "OWASP Phishing Prevention Guidance",
          "CISA Guidance on QR Code Security"
        ]
      },
      {
        "id": 20,
        "title": "Bài 20. Deepfake, giả mạo bằng AI và xác minh thông tin",
        "simId": "cy-sim-phishing",
        "labModule": "phishing",
        "domain": "ethics",
        "objectives": [
          "Trình bày được khái niệm cốt lõi và nguyên lý hoạt động của Deepfake, giả mạo bằng AI và xác minh thông tin.",
          "Phân tích được các nguy cơ mất an toàn thông tin liên quan đến Deepfake, giả mạo bằng AI và xác minh thông tin trong môi trường số.",
          "Vận dụng được biện pháp phòng ngừa, cấu hình bảo vệ và quy trình xử lý sự cố an toàn trên Cybersecurity Lab."
        ],
        "coreTheory": [
          "AI tạo sinh giúp tổng hợp giọng nói (Voice Cloning) và khuôn mặt chuyển động theo thời gian thực (Deepfake Video) chỉ từ vài giây âm thanh hoặc vài bức ảnh công khai trên mạng xã hội.",
          "Kẻ gian lợi dụng Deepfake gọi video ngắn, chất lượng mờ hoặc giả giọng người thân, lãnh đạo để yêu cầu chuyển tiền khẩn cấp.",
          "Cách xác minh hiệu quả nhất không chỉ dựa vào việc \"nhìn bằng mắt thường\" (vì AI ngày càng tinh vi), mà là đặt câu hỏi mật khẩu gia đình/câu hỏi riêng tư, cúp máy gọi lại bằng số điện thoại thường (kênh độc lập) và không bao giờ chuyển tiền gấp khi chưa xác thực."
        ],
        "glossary": [
          {
            "en": "Deepfake",
            "vi": "Nội dung âm thanh/hình ảnh/video giả lập khuôn mặt hoặc giọng nói bằng AI"
          },
          {
            "en": "Voice Cloning",
            "vi": "Kỹ thuật AI nhân bản giọng nói từ đoạn ghi âm mẫu"
          },
          {
            "en": "Safe Word / Family Code",
            "vi": "Từ khóa bí mật quy ước trước giữa người thân để xác minh khi khẩn cấp"
          },
          {
            "en": "Fact-Checking",
            "vi": "Kiểm chứng thông tin qua nhiều nguồn chính thống độc lập"
          }
        ],
        "diagram": {
          "title": "Quy trình Chống Lừa đảo Deepfake AI",
          "nodes": [
            "Cuộc gọi Video/Giọng nói yêu cầu gấp",
            "Quan sát dấu hiệu bất thường + Giữ bình tĩnh",
            "Ngắt máy gọi lại số thật & Hỏi câu bí mật",
            "Bảo vệ Tài sản & Báo cáo"
          ]
        },
        "visualGuide": "Mở phân hệ \"phishing\" trong Cybersecurity Lab để quan sát trực quan kiến trúc bảo mật, thay đổi thông số phòng thủ và theo dõi nhật ký cập nhật theo thời gian thực.",
        "realExample": "Một cuộc gọi video mờ chập chờn có khuôn mặt giống người quen nhờ chuyển tiền gấp trong 2 phút và ngắt máy ngay — khi gọi lại số điện thoại di động thật thì phát hiện đó là giả mạo Deepfake.",
        "threatAnalysis": "Tin tưởng tuyệt đối vào hình ảnh cuộc gọi video hoặc giọng nói quen thuộc mà bỏ qua bước xác minh kênh độc lập.",
        "mitigations": [
          "Thống nhất quy tắc xác minh 2 kênh (cúp máy gọi lại trực tiếp hoặc kiểm tra bằng câu hỏi riêng) cho mọi giao dịch tài chính.",
          "Hạn chế đăng công khai video/giọng nói rõ nét kèm thông tin gia đình rộng rãi trên mạng xã hội."
        ],
        "practiceBasic": {
          "level": "Nhận biết / Thông hiểu",
          "task": "Hoàn thành các tình huống Deepfake & AI Scam trong Phishing Awareness Lab."
        },
        "practiceAdvanced": {
          "level": "Vận dụng / Nâng cao",
          "task": "Xây dựng quy trình xác minh 3 bước phòng chống lừa đảo Deepfake dành cho gia đình và văn phòng nhà trường."
        },
        "incidentCase": "Nhận cuộc gọi giả giọng lãnh đạo yêu cầu chuyển khoản gấp → Không thực hiện, gọi xác nhận trực tiếp qua số nội bộ chính thức và ghi nhận báo cáo an ninh.",
        "quiz": [
          {
            "q": "Trong nội dung \"Deepfake, giả mạo bằng AI và xác minh thông tin\", thuật ngữ \"Deepfake\" được hiểu chính xác là gì?",
            "opts": [
              "Nội dung âm thanh/hình ảnh/video giả lập khuôn mặt hoặc giọng nói bằng AI",
              "Công cụ tăng xung nhịp CPU của máy chủ",
              "Giao thức nén tệp hình ảnh đa phương tiện",
              "Phương pháp chia ổ đĩa cơ học"
            ],
            "ans": 0,
            "exp": "\"Deepfake\" mang nghĩa \"Nội dung âm thanh/hình ảnh/video giả lập khuôn mặt hoặc giọng nói bằng AI\" — khái niệm nền tảng của Deepfake, giả mạo bằng AI và xác minh thông tin."
          },
          {
            "q": "Khái niệm \"Voice Cloning\" trong Deepfake, giả mạo bằng AI và xác minh thông tin dùng để chỉ nội dung nào sau đây?",
            "opts": [
              "Chuẩn cáp nối màn hình độ phân giải cao",
              "Kỹ thuật AI nhân bản giọng nói từ đoạn ghi âm mẫu",
              "Phần mềm soạn thảo văn bản ngoại tuyến",
              "Trình điều khiển máy in mạng"
            ],
            "ans": 1,
            "exp": "\"Voice Cloning\" là \"Kỹ thuật AI nhân bản giọng nói từ đoạn ghi âm mẫu\", đóng vai trò quan trọng trong phòng thủ an ninh mạng."
          },
          {
            "q": "Nguy cơ bảo mật trọng tâm cần nhận diện trong bài \"Deepfake, giả mạo bằng AI và xác minh thông tin\" là gì?",
            "opts": [
              "Giảm độ sáng màn hình khi làm việc ban đêm",
              "Tăng tốc độ phản hồi của bộ nhớ đệm",
              "Tin tưởng tuyệt đối vào hình ảnh cuộc gọi video hoặc giọng nói quen thuộc mà bỏ qua bước xác minh kênh độc lập.",
              "Thay đổi phông chữ giao diện người dùng"
            ],
            "ans": 2,
            "exp": "Nhận diện đúng nguy cơ \"Tin tưởng tuyệt đối vào hình ảnh cuộc gọi video hoặc giọng nói quen thuộc mà bỏ qua bước xác minh kênh độc lập.\" là bước đầu tiên để thiết kế biện pháp bảo vệ hiệu quả."
          },
          {
            "q": "Biện pháp phòng ngừa và khắc phục ưu tiên hàng đầu đối với nội dung \"Deepfake, giả mạo bằng AI và xác minh thông tin\" là gì?",
            "opts": [
              "Tắt toàn bộ tường lửa và nhật ký hệ thống",
              "Chia sẻ chung tài khoản quản trị cho tất cả thành viên",
              "Bỏ qua các bản cập nhật bảo mật định kỳ",
              "Thống nhất quy tắc xác minh 2 kênh (cúp máy gọi lại trực tiếp hoặc kiểm tra bằng câu hỏi riêng) cho mọi giao dịch tài chính."
            ],
            "ans": 3,
            "exp": "Theo hướng dẫn phòng thủ, \"Thống nhất quy tắc xác minh 2 kênh (cúp máy gọi lại trực tiếp hoặc kiểm tra bằng câu hỏi riêng) cho mọi giao dịch tài chính.\" giúp giảm thiểu trực tiếp bề mặt rủi ro."
          },
          {
            "q": "Trong mô hình bảo mật nhiều lớp (Defense in Depth), kiến thức của \"Deepfake, giả mạo bằng AI và xác minh thông tin\" góp phần bảo vệ trụ cột nào của mô hình CIA?",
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
            "q": "Khi phát hiện dấu hiệu bất thường liên quan đến \"Deepfake, giả mạo bằng AI và xác minh thông tin\" trên hệ thống thực tế, hành động đúng nguyên tắc đạo đức và quy trình là gì?",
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
            "q": "Tài liệu/tiêu chuẩn quốc tế hoặc cơ quan uy tín nào sau đây là nguồn tham chiếu chuẩn cho \"Deepfake, giả mạo bằng AI và xác minh thông tin\"?",
            "opts": [
              "Các diễn đàn chia sẻ phần mềm bẻ khóa không rõ nguồn gốc",
              "Trang web không dùng HTTPS không rõ đơn vị chủ quản",
              "CISA & NSA Contextualizing Deepfake Threats to Organizations",
              "Tệp đính kèm không xác minh từ email lạ"
            ],
            "ans": 2,
            "exp": "Học liệu CodeHub tham chiếu trực tiếp các nguồn chuẩn chính thống như CISA & NSA Contextualizing Deepfake Threats to Organizations."
          },
          {
            "q": "Nguyên tắc cốt lõi khi thực hành nội dung \"Deepfake, giả mạo bằng AI và xác minh thông tin\" trong môi trường học tập là gì?",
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
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Deepfake, giả mạo bằng AI và xác minh thông tin\" (Câu 9)?",
            "opts": [
              "AI tạo sinh giúp tổng hợp giọng nói (Voice Cloning) và khuôn mặt chuyển động theo thời gian thực (Deepfake Video) chỉ từ vài giây âm thanh hoặc vài bức ảnh công khai trên mạng xã hội.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: AI tạo sinh giúp tổng hợp giọng nói (Voice Cloning) và khuôn mặt chuyển động theo thời gian thực (Deepfake Video) chỉ từ vài giây âm thanh hoặc vài bức ảnh công khai trên mạng xã hội."
          },
          {
            "q": "Nhận định nào sau đây phản ánh chính xác kiến thức trọng tâm về \"Deepfake, giả mạo bằng AI và xác minh thông tin\" (Câu 10)?",
            "opts": [
              "Kẻ gian lợi dụng Deepfake gọi video ngắn, chất lượng mờ hoặc giả giọng người thân, lãnh đạo để yêu cầu chuyển tiền khẩn cấp.",
              "An ninh mạng chỉ cần thiết lập một lần duy nhất và không cần giám sát lại",
              "Mọi kết nối trong mạng nội bộ đều mặc định an toàn tuyệt đối",
              "Mật khẩu ngắn và dễ nhớ giúp tăng độ an toàn tài khoản"
            ],
            "ans": 0,
            "exp": "Kiến thức cốt lõi: Kẻ gian lợi dụng Deepfake gọi video ngắn, chất lượng mờ hoặc giả giọng người thân, lãnh đạo để yêu cầu chuyển tiền khẩn cấp."
          }
        ],
        "summary": "Trong kỷ nguyên AI, \"mắt thấy tai nghe\" qua màn hình chưa đủ để tin — xác minh qua kênh độc lập và quy ước an toàn là lớp bảo vệ đáng tin cậy nhất.",
        "references": [
          "CISA & NSA Contextualizing Deepfake Threats to Organizations",
          "Cục An toàn thông tin VN – Cảnh báo lừa đảo Deepfake"
        ]
      }
    ],
    "chapterTest": {
      "title": "Bài kiểm tra cuối Chương 5 – CHƯƠNG 5. NHẬN DIỆN LỪA ĐẢO TRỰC TUYẾN",
      "questions": [
        {
          "q": "[Chương 5 — Bài 17. Phishing và các dấu hiệu nhận biết] Trong nội dung \"Phishing và các dấu hiệu nhận biết\", thuật ngữ \"Phishing\" được hiểu chính xác là gì?",
          "opts": [
            "Lừa đảo giả mạo qua email hoặc trang web để đánh cắp thông tin",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Phishing\" mang nghĩa \"Lừa đảo giả mạo qua email hoặc trang web để đánh cắp thông tin\" — khái niệm nền tảng của Phishing và các dấu hiệu nhận biết."
        },
        {
          "q": "[Chương 5 — Bài 18. Social Engineering và kỹ năng phòng tránh] Trong nội dung \"Social Engineering và kỹ năng phòng tránh\", thuật ngữ \"Social Engineering\" được hiểu chính xác là gì?",
          "opts": [
            "Kỹ nghệ xã hội — thao túng tâm lý để khai thác thông tin hoặc hành động",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Social Engineering\" mang nghĩa \"Kỹ nghệ xã hội — thao túng tâm lý để khai thác thông tin hoặc hành động\" — khái niệm nền tảng của Social Engineering và kỹ năng phòng tránh."
        },
        {
          "q": "[Chương 5 — Bài 19. Nhận diện website, email và tin nhắn giả mạo] Trong nội dung \"Nhận diện website, email và tin nhắn giả mạo\", thuật ngữ \"Root Domain\" được hiểu chính xác là gì?",
          "opts": [
            "Tên miền chính xác định tổ chức sở hữu thực sự của địa chỉ web",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Root Domain\" mang nghĩa \"Tên miền chính xác định tổ chức sở hữu thực sự của địa chỉ web\" — khái niệm nền tảng của Nhận diện website, email và tin nhắn giả mạo."
        },
        {
          "q": "[Chương 5 — Bài 20. Deepfake, giả mạo bằng AI và xác minh thông tin] Trong nội dung \"Deepfake, giả mạo bằng AI và xác minh thông tin\", thuật ngữ \"Deepfake\" được hiểu chính xác là gì?",
          "opts": [
            "Nội dung âm thanh/hình ảnh/video giả lập khuôn mặt hoặc giọng nói bằng AI",
            "Công cụ tăng xung nhịp CPU của máy chủ",
            "Giao thức nén tệp hình ảnh đa phương tiện",
            "Phương pháp chia ổ đĩa cơ học"
          ],
          "ans": 0,
          "exp": "\"Deepfake\" mang nghĩa \"Nội dung âm thanh/hình ảnh/video giả lập khuôn mặt hoặc giọng nói bằng AI\" — khái niệm nền tảng của Deepfake, giả mạo bằng AI và xác minh thông tin."
        },
        {
          "q": "Mục tiêu tổng thể quan trọng nhất khi hoàn thành Chương 5 (CHƯƠNG 5. NHẬN DIỆN LỪA ĐẢO TRỰC TUYẾN) là gì?",
          "opts": [
            "Kết hợp đồng bộ nhận diện nguy cơ, cấu hình phòng thủ nhiều lớp và tuân thủ đạo đức an ninh mạng trong phạm vi CHƯƠNG 5. NHẬN DIỆN LỪA ĐẢO TRỰC TUYẾN.",
            "Vô hiệu hóa các lớp giám sát để giảm tải ghi nhật ký.",
            "Sử dụng một mật khẩu duy nhất cho toàn bộ hệ thống.",
            "Bỏ qua kiểm tra cấu hình sau khi triển khai."
          ],
          "ans": 0,
          "exp": "Chương 5 trang bị tư duy phòng thủ chủ động, kiểm chứng định kỳ và tuân thủ chuẩn bảo mật quốc tế."
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
