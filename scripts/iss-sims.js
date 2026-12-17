/* Học viện CodeHub — 30 Nhóm Mô Phỏng Tương Tác Bảo Mật Hệ Thống Thông Tin (scripts/iss-sims.js)
 * 100% cục bộ trên trình duyệt — có Bắt đầu, Tạm dừng, Tiếp tục, Đặt lại, Thanh điều chỉnh tốc độ (0.5x–2.5x) & cấu hình thời gian thực.
 */
(function (global) {
  'use strict';

  const ISS_SIM_META = {
    'iss-sim-01': {
      title: '1. Mô phỏng Kiến trúc Hệ thống Thông tin & Ranh giới Tin cậy',
      stages: ['Client / Endpoint', 'API Gateway (TLS)', 'App Server (AuthZ)', 'Private Database'],
      controls: [
        { key: 'tls', label: 'Bật kênh mã hóa TLS 1.3', type: 'toggle', def: true },
        { key: 'serverAuthz', label: 'Kiểm tra quyền phía Server', type: 'toggle', def: true },
        { key: 'dbPrivate', label: 'Cô lập CSDL trong Private VLAN', type: 'toggle', def: true },
        { key: 'reqType', label: 'Loại yêu cầu thử nghiệm', type: 'select', opts: ['Truy vấn hợp lệ', 'Giả mạo tham số Client', 'Kết nối thẳng cổng DB'], def: 'Truy vấn hợp lệ' }
      ],
      evaluate(c) {
        if (c.reqType === 'Kết nối thẳng cổng DB') {
          return c.dbPrivate
            ? { stopAt: 2, safe: true, verdict: 'ĐÃ CHẶN AN TOÀN: CSDL nằm trong Private VLAN nên kết nối trực tiếp từ bên ngoài bị từ chối!', score: (c.tls ? 30 : 0) + (c.serverAuthz ? 35 : 0) + 35 }
            : { stopAt: 3, safe: false, verdict: 'NGUY HIỂM: CSDL phơi cổng công khai — yêu cầu bỏ qua lớp ứng dụng chạm thẳng vào dữ liệu!', score: 20 };
        }
        if (c.reqType === 'Giả mạo tham số Client') {
          return c.serverAuthz
            ? { stopAt: 2, safe: true, verdict: 'ĐÃ CHẶN TẠI TRUST BOUNDARY: Server phát hiện tham số bị sửa đổi và trả mã 403 Forbidden.', score: (c.tls ? 30 : 0) + 35 + (c.dbPrivate ? 35 : 0) }
            : { stopAt: 3, safe: false, verdict: 'RỦI RO CAO: Hệ thống chỉ kiểm tra ở Client nên tham số giả mạo đi xuyên qua tới CSDL!', score: 25 };
        }
        const sc = (c.tls ? 30 : 0) + (c.serverAuthz ? 35 : 0) + (c.dbPrivate ? 35 : 0);
        return { stopAt: 3, safe: sc === 100, verdict: sc === 100 ? 'LUỒNG HỢP LỆ AN TOÀN 100%: Đủ mã hóa TLS 1.3, kiểm tra quyền tại Server và CSDL cô lập.' : `LUỒNG ĐÃ XỬ LÝ NHƯNG CẤU HÌNH CHƯA ĐẦY ĐỦ (${sc}/100đ) — hãy bật đủ 3 chốt bảo vệ!`, score: sc };
      }
    },
    'iss-sim-02': {
      title: '2. Mô phỏng Cân bằng Tam giác Bảo mật CIA',
      stages: ['Tài sản Dữ liệu', 'Confidentiality (AES/IAM)', 'Integrity (SHA-256/Audit)', 'Availability (HA/Backup)'],
      controls: [
        { key: 'enc', label: 'Mã hóa AES-256 & Phân quyền (C)', type: 'toggle', def: true },
        { key: 'hash', label: 'Kiểm tra SHA-256 & Chữ ký số (I)', type: 'toggle', def: true },
        { key: 'ha', label: 'Dự phòng HA & Sao lưu 3-2-1 (A)', type: 'toggle', def: true },
        { key: 'event', label: 'Tình huống tác động', type: 'select', opts: ['Vận hành bình thường', 'Truy cập đọc trộm', 'Sửa đổi bản ghi trái phép', 'Sự cố hỏng ổ đĩa chính'], def: 'Vận hành bình thường' }
      ],
      evaluate(c) {
        const sc = Math.round((c.enc ? 34 : 0) + (c.hash ? 33 : 0) + (c.ha ? 33 : 0));
        if (c.event === 'Truy cập đọc trộm') return c.enc ? { stopAt: 1, safe: true, verdict: 'BẢO VỆ TÍNH BÍ MẬT (C): Dữ liệu đã mã hóa và khóa quyền IAM, ngăn tiết lộ trái phép.', score: sc } : { stopAt: 3, safe: false, verdict: 'VI PHẠM CONFIDENTIALITY: Dữ liệu không mã hóa/phân quyền bị lộ bản rõ!', score: sc };
        if (c.event === 'Sửa đổi bản ghi trái phép') return c.hash ? { stopAt: 2, safe: true, verdict: 'BẢO VỆ TÍNH TOÀN VẸN (I): Sai lệch mã băm SHA-256 & Audit Log phát hiện ngay hành vi sửa đổi!', score: sc } : { stopAt: 3, safe: false, verdict: 'VI PHẠM INTEGRITY: Bản ghi bị thay đổi âm thầm không thể phát hiện!', score: sc };
        if (c.event === 'Sự cố hỏng ổ đĩa chính') return c.ha ? { stopAt: 3, safe: true, verdict: 'BẢO VỆ TÍNH SẴN SÀNG (A): Cụm dự phòng HA & bản sao lưu 3-2-1 duy trì dịch vụ liên tục.', score: sc } : { stopAt: 3, safe: false, verdict: 'VI PHẠM AVAILABILITY: Điểm lỗi đơn (SPOF) làm gián đoạn toàn bộ hệ thống!', score: sc };
        return { stopAt: 3, safe: sc === 100, verdict: `Chỉ số cân bằng CIA hiện tại: ${sc}/100 điểm (${c.enc ? 'C✓' : 'C✗'} • ${c.hash ? 'I✓' : 'I✗'} • ${c.ha ? 'A✓' : 'A✗'}).`, score: sc };
      }
    },
    'iss-sim-03': {
      title: '3. Mô phỏng Phòng thủ Nhiều lớp (Defense in Depth)',
      stages: ['Lớp Mạng & Firewall', 'Lớp OS Hardening', 'Lớp Ứng dụng & AuthZ', 'Lớp Dữ liệu & RLS'],
      controls: [
        { key: 'l1', label: 'Lớp 1: Firewall & Phân đoạn VLAN', type: 'toggle', def: true },
        { key: 'l2', label: 'Lớp 2: OS Hardening & Bản vá', type: 'toggle', def: true },
        { key: 'l3', label: 'Lớp 3: MFA & Prepared Statements', type: 'toggle', def: true },
        { key: 'l4', label: 'Lớp 4: RLS CSDL & Mã hóa AES-256', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const layers = [c.l1, c.l2, c.l3, c.l4];
        const activeCount = layers.filter(Boolean).length;
        const firstActive = layers.findIndex(Boolean);
        if (firstActive === -1) return { stopAt: 3, safe: false, verdict: '0/4 LỚP PHÒNG THỦ: Mọi lớp kiểm soát đều tắt — tác nhân nguy hiểm xuyên thẳng tới kho dữ liệu!', score: 0 };
        return { stopAt: firstActive, safe: activeCount >= 3, verdict: `${activeCount}/4 lớp đang bật — Tác nhân bất thường bị chặn ngay tại Lớp ${firstActive + 1}. (Khuyến nghị bật đủ 4/4 lớp độc lập).`, score: activeCount * 25 };
      }
    },
    'iss-sim-04': {
      title: '4. Mô phỏng Kiến trúc Zero Trust (NIST SP 800-207)',
      stages: ['Chủ thể & Thiết bị', 'Policy Enforcement (PEP)', 'Policy Engine (IAM/Posture)', 'Tài nguyên Vi phân đoạn'],
      controls: [
        { key: 'mfa', label: 'Đã xác thực MFA hợp lệ', type: 'toggle', def: true },
        { key: 'posture', label: 'Thiết bị đạt chuẩn (Đã vá & Mã hóa)', type: 'toggle', def: true },
        { key: 'leastPriv', label: 'Cấp phiên ngắn hạn theo quyền tối thiểu', type: 'toggle', def: true },
        { key: 'loc', label: 'Vị trí kết nối', type: 'select', opts: ['Mạng LAN nội bộ', 'VPN làm việc từ xa', 'IP lạ bất thường lúc 03:00'], def: 'Mạng LAN nội bộ' }
      ],
      evaluate(c) {
        if (!c.mfa) return { stopAt: 1, safe: true, verdict: 'ZERO TRUST CHẶN (PEP): Dù ở mạng LAN nội bộ vẫn từ chối truy cập khi thiếu xác thực MFA!', score: 85 };
        if (!c.posture) return { stopAt: 2, safe: true, verdict: 'ZERO TRUST CHẶN (DEVICE POSTURE): Thiết bị chưa cập nhật bản vá / chưa bật mã hóa ổ đĩa bị từ chối!', score: 90 };
        if (c.loc === 'IP lạ bất thường lúc 03:00') return { stopAt: 2, safe: true, verdict: 'POLICY ENGINE NÂNG CẢNH BÁO: Ngữ cảnh rủi ro cao — yêu cầu xác minh bước bổ sung & giới hạn chỉ đọc.', score: 95 };
        return { stopAt: 3, safe: c.leastPriv, verdict: c.leastPriv ? 'ZERO TRUST CẤP PHIÊN AN TOÀN: Xác minh đủ Danh tính + Thiết bị + Quyền tối thiểu theo phiên.' : 'CẢNH BÁO: Đã xác thực nhưng chưa giới hạn quyền tối thiểu theo phiên!', score: c.leastPriv ? 100 : 65 };
      }
    },
    'iss-sim-05': {
      title: '5. Mô phỏng Ma trận Đánh giá Rủi ro 5 × 5',
      stages: ['Tài sản & Lỗ hổng', 'Likelihood (1–5)', 'Impact (1–5)', 'Chiến lược Kiểm soát'],
      controls: [
        { key: 'like', label: 'Khả năng xảy ra (1–5)', type: 'range', min: 1, max: 5, def: 4 },
        { key: 'imp', label: 'Mức độ ảnh hưởng (1–5)', type: 'range', min: 1, max: 5, def: 5 },
        { key: 'ctrl', label: 'Áp dụng kiểm soát giảm thiểu mạnh (-60%)', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const inherent = Number(c.like) * Number(c.imp);
        const residual = c.ctrl ? Math.max(2, Math.round(inherent * 0.4)) : inherent;
        const lv = s => s >= 17 ? 'CRITICAL (Nghiêm trọng)' : (s >= 11 ? 'HIGH (Cao)' : (s >= 5 ? 'MEDIUM (Trung bình)' : 'LOW (Thấp)'));
        return {
          stopAt: 3,
          safe: residual <= 10,
          verdict: `Rủi ro vốn có: ${inherent}/25 [${lv(inherent)}] → Sau kiểm soát (Residual Risk): ${residual}/25 [${lv(residual)}].`,
          score: Math.max(10, 100 - residual * 3)
        };
      }
    },
    'iss-sim-06': {
      title: '6. Mô phỏng Tách biệt Authentication (AuthN) và Authorization (AuthZ)',
      stages: ['HTTP Request', 'Bước 1: AuthN (JWT/MFA)', 'Bước 2: AuthZ (Quyền Sở hữu)', 'Thao tác Bản ghi'],
      controls: [
        { key: 'logged', label: 'Người dùng đã đăng nhập hợp lệ (AuthN)', type: 'toggle', def: true },
        { key: 'enforceAuthz', label: 'Máy chủ kiểm tra quyền sở hữu (AuthZ)', type: 'toggle', def: true },
        { key: 'target', label: 'Bản ghi yêu cầu truy cập', type: 'select', opts: ['Hồ sơ của chính mình', 'Sửa điểm của học sinh khác (IDOR)'], def: 'Sửa điểm của học sinh khác (IDOR)' }
      ],
      evaluate(c) {
        if (!c.logged) return { stopAt: 1, safe: true, verdict: '401 UNAUTHORIZED: Chưa qua bước Xác thực (AuthN) — từ chối ngay tại cửa đầu tiên.', score: 90 };
        if (c.target.includes('IDOR')) {
          return c.enforceAuthz
            ? { stopAt: 2, safe: true, verdict: '403 FORBIDDEN (AuthZ Chuẩn): Dù đã đăng nhập nhưng không có quyền sửa điểm học sinh khác!', score: 100 }
            : { stopAt: 3, safe: false, verdict: 'LỖ HỔNG BROKEN ACCESS CONTROL (IDOR): Có AuthN nhưng thiếu AuthZ khiến người dùng sửa được dữ liệu người khác!', score: 15 };
        }
        return { stopAt: 3, safe: true, verdict: '200 OK: Đạt cả AuthN (đúng danh tính) và AuthZ (đúng bản ghi chính chủ).', score: c.enforceAuthz ? 100 : 50 };
      }
    },
    'iss-sim-07': {
      title: '7. Mô phỏng Phân quyền Theo Vai trò (RBAC) & Đặc quyền Tối thiểu',
      stages: ['Tài khoản Người dùng', 'Gán Vai trò (Role)', 'Ma trận Quyền (Permissions)', 'Kiểm định Least Privilege'],
      controls: [
        { key: 'role', label: 'Vai trò đang kiểm tra', type: 'select', opts: ['Học sinh', 'Giáo viên bộ môn', 'Quản trị hệ thống'], def: 'Học sinh' },
        { key: 'action', label: 'Thao tác thực hiện', type: 'select', opts: ['Xem bài học & điểm cá nhân', 'Nhập điểm lớp phụ trách', 'Quản lý cấu hình hệ thống'], def: 'Nhập điểm lớp phụ trách' },
        { key: 'strictRbac', label: 'Cưỡng chế RBAC Đặc quyền tối thiểu', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const allowedMatrix = {
          'Học sinh': ['Xem bài học & điểm cá nhân'],
          'Giáo viên bộ môn': ['Xem bài học & điểm cá nhân', 'Nhập điểm lớp phụ trách'],
          'Quản trị hệ thống': ['Xem bài học & điểm cá nhân', 'Quản lý cấu hình hệ thống']
        };
        const shouldAllow = (allowedMatrix[c.role] || []).includes(c.action);
        if (!c.strictRbac && !shouldAllow) return { stopAt: 3, safe: false, verdict: `LỖI THỪA QUYỀN: Vai trò "${c.role}" thực hiện được "${c.action}" — vi phạm nghiêm trọng Least Privilege!`, score: 20 };
        return shouldAllow
          ? { stopAt: 3, safe: true, verdict: `CHO PHÉP ĐÚNG VAI TRÒ: "${c.role}" được phép "${c.action}" theo ma trận RBAC.`, score: 100 }
          : { stopAt: 2, safe: true, verdict: `TỪ CHỐI HỢP LỆ (RBAC): Vai trò "${c.role}" không được cấp quyền "${c.action}".`, score: 100 };
      }
    },
    'iss-sim-08': {
      title: '8. Mô phỏng Phân quyền Theo Thuộc tính (ABAC) & Ngữ cảnh',
      stages: ['Thuộc tính Chủ thể', 'Thuộc tính Tài nguyên', 'Thuộc tính Môi trường', 'Quyết định ABAC'],
      controls: [
        { key: 'sameClass', label: 'Giáo viên đúng lớp được phân công', type: 'toggle', def: true },
        { key: 'workHours', label: 'Trong khung giờ nhập điểm hợp lệ', type: 'toggle', def: true },
        { key: 'managedDev', label: 'Thiết bị đã xác thực an toàn', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.sameClass) return { stopAt: 1, safe: true, verdict: 'ABAC TỪ CHỐI: Thuộc tính `assigned_class` không khớp với lớp của bảng điểm!', score: 100 };
        if (!c.workHours) return { stopAt: 2, safe: true, verdict: 'ABAC TỪ CHỐI: Sổ điểm đã khóa ngoài khung thời gian quy định (`exam_window = closed`).', score: 100 };
        if (!c.managedDev) return { stopAt: 2, safe: true, verdict: 'ABAC TỪ CHỐI: Thiết bị không đạt thuộc tính tuân thủ bảo mật (`device_compliant = false`).', score: 100 };
        return { stopAt: 3, safe: true, verdict: 'ABAC CHO PHÉP: Thỏa mãn đồng thời cả 3 nhóm thuộc tính Chủ thể + Tài nguyên + Ngữ cảnh.', score: 100 };
      }
    },
    'iss-sim-09': {
      title: '9. Mô phỏng Xác thực Đa yếu tố (MFA) & Chống Phishing',
      stages: ['Nhân tố 1: Mật khẩu', 'Thử thách MFA', 'Kiểm tra Origin Tên miền', 'Phiên Đăng nhập'],
      controls: [
        { key: 'method', label: 'Phương thức xác thực', type: 'select', opts: ['Chỉ mật khẩu đơn lẻ', 'Mật khẩu + SMS OTP', 'Mật khẩu + TOTP Authenticator', 'Passkey / Khóa cứng FIDO2'], def: 'Passkey / Khóa cứng FIDO2' },
        { key: 'attack', label: 'Kịch bản kiểm thử', type: 'select', opts: ['Đăng nhập hợp pháp', 'Lộ mật khẩu từ dịch vụ khác', 'Trang giả mạo tên miền (Phishing)'], def: 'Trang giả mạo tên miền (Phishing)' }
      ],
      evaluate(c) {
        if (c.method === 'Chỉ mật khẩu đơn lẻ') {
          return c.attack === 'Đăng nhập hợp pháp'
            ? { stopAt: 3, safe: false, verdict: 'CẢNH BÁO: Chỉ có 1 nhân tố mật khẩu — rủi ro rất cao nếu lộ mật khẩu!', score: 35 }
            : { stopAt: 3, safe: false, verdict: 'TÀI KHOẢN BỊ CHIẾM ĐOẠT: Không có MFA nên lộ mật khẩu dẫn thẳng tới mất tài khoản!', score: 10 };
        }
        if (c.attack === 'Trang giả mạo tên miền (Phishing)') {
          return c.method.includes('FIDO2')
            ? { stopAt: 2, safe: true, verdict: 'MIỄN NHIỄM PHISHING 100%: Passkey/FIDO2 kiểm tra Origin mật mã phát hiện tên miền lạ và từ chối ký!', score: 100 }
            : { stopAt: 3, safe: false, verdict: `CẢNH BÁO: ${c.method} chặn được lộ mật khẩu thường, nhưng người dùng vẫn có thể bị lừa gõ mã 6 số lên trang giả!`, score: 65 };
        }
        return { stopAt: 3, safe: true, verdict: `BẢO VỆ THÀNH CÔNG: ${c.method} chặn đứng truy cập trái phép ngay cả khi mật khẩu bị lộ.`, score: c.method.includes('FIDO2') ? 100 : 88 };
      }
    },
    'iss-sim-10': {
      title: '10. Mô phỏng Single Sign-On (OAuth 2.0 + OIDC + PKCE)',
      stages: ['App Sinh PKCE Verifier', 'Đăng nhập tại IdP SSO', 'Redirect Auth Code', 'Đổi JWT Token + Verify'],
      controls: [
        { key: 'pkce', label: 'Bật bảo vệ PKCE (S256)', type: 'toggle', def: true },
        { key: 'strictRedirect', label: 'Khớp chính xác danh sách trắng redirect_uri', type: 'toggle', def: true },
        { key: 'verifySig', label: 'Kiểm tra chữ ký số ID Token (JWT)', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.strictRedirect) return { stopAt: 2, safe: false, verdict: 'NGUY HIỂM: `redirect_uri` lỏng lẻo làm rò rỉ Authorization Code sang tên miền bên ngoài!', score: 20 };
        if (!c.pkce) return { stopAt: 2, safe: false, verdict: 'THIẾU PKCE: Luồng chuyển hướng dễ bị đánh chặn mã ủy quyền (Authorization Code Interception).', score: 45 };
        if (!c.verifySig) return { stopAt: 3, safe: false, verdict: 'LỖI NGHIÊM TRỌNG: Không xác minh chữ ký số JWT cho phép giả mạo danh tính người dùng!', score: 15 };
        return { stopAt: 3, safe: true, verdict: 'LUỒNG OIDC + PKCE ĐẠT CHUẨN: Bảo vệ toàn vẹn từ bước chuyển hướng đến xác minh chữ ký Token.', score: 100 };
      }
    },
    'iss-sim-11': {
      title: '11. Mô phỏng Tăng cường Bảo mật Windows 11 (OS Hardening)',
      stages: ['UEFI Secure Boot + TPM', 'Standard User + UAC/LAPS', 'Defender + Firewall', 'BitLocker + Tắt SMBv1'],
      controls: [
        { key: 'vbs', label: 'Secure Boot, TPM 2.0 & Credential Guard', type: 'toggle', def: true },
        { key: 'stdUser', label: 'Làm việc bằng Standard User + Windows LAPS', type: 'toggle', def: true },
        { key: 'bitlocker', label: 'Mã hóa ổ đĩa BitLocker + Firewall ON', type: 'toggle', def: true },
        { key: 'disableSmb1', label: 'Vô hiệu hóa SMBv1 & AutoRun', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const sc = (c.vbs ? 25 : 0) + (c.stdUser ? 25 : 0) + (c.bitlocker ? 25 : 0) + (c.disableSmb1 ? 25 : 0);
        return { stopAt: 3, safe: sc >= 75, verdict: sc === 100 ? 'WINDOWS 11 ĐẠT CHUẨN CIS BASELINE (100/100): Đã khóa quyền cục bộ, mã hóa BitLocker và tắt giao thức cũ.' : `Điểm Hardening Windows 11: ${sc}/100 — Hãy bật đủ các chốt bảo vệ còn thiếu.`, score: sc };
      }
    },
    'iss-sim-12': {
      title: '12. Mô phỏng Tăng cường Bảo mật Máy chủ Linux & Container',
      stages: ['SSH Key (No Root Login)', 'UFW Default-Deny', 'Sudo Hẹp + AppArmor/SELinux', 'Non-Root Service & Auditd'],
      controls: [
        { key: 'sshKey', label: 'PermitRootLogin no + SSH Key Ed25519', type: 'toggle', def: true },
        { key: 'ufw', label: 'Tường lửa UFW/nftables chặn cổng thừa', type: 'toggle', def: true },
        { key: 'mac', label: 'Bật AppArmor / SELinux Enforcing', type: 'toggle', def: true },
        { key: 'nonRoot', label: 'Chạy dịch vụ/Container dưới Non-Root', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const sc = (c.sshKey ? 25 : 0) + (c.ufw ? 25 : 0) + (c.mac ? 25 : 0) + (c.nonRoot ? 25 : 0);
        return { stopAt: 3, safe: sc >= 75, verdict: sc === 100 ? 'LINUX SERVER HARDENED (100/100): Miễn nhiễm dò mật khẩu SSH và cô lập chặt tiến trình bằng MAC + Non-Root.' : `Điểm Hardening Linux: ${sc}/100 — Còn tồn tại bề mặt tấn công cần khóa chặt.`, score: sc };
      }
    },
    'iss-sim-13': {
      title: '13. Mô phỏng Security Baseline cho Windows Server 2022 / 2025',
      stages: ['Server Core + Vá Lỗi', 'Chặn RDP Công khai (VPN/NLA)', 'Tắt Print Spooler & SMBv1', 'SMB Signing + Audit Policy'],
      controls: [
        { key: 'core', label: 'Triển khai Server Core + Cập nhật bản vá', type: 'toggle', def: true },
        { key: 'noPublicRdp', label: 'Chặn RDP 3389 từ Internet (Chỉ qua VPN + NLA)', type: 'toggle', def: true },
        { key: 'noSpooler', label: 'Vô hiệu hóa Print Spooler & dịch vụ thừa', type: 'toggle', def: true },
        { key: 'smbSign', label: 'Bắt buộc SMB Signing & TLS 1.2/1.3', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.noPublicRdp) return { stopAt: 1, safe: false, verdict: 'CẢNH BÁO ĐỎ: Mở trực tiếp cổng RDP 3389 ra Internet là con đường số 1 dẫn tới xâm nhập Ransomware!', score: 20 };
        const sc = (c.core ? 25 : 0) + 25 + (c.noSpooler ? 25 : 0) + (c.smbSign ? 25 : 0);
        return { stopAt: 3, safe: sc >= 75, verdict: `Điểm tuân thủ Windows Server Baseline: ${sc}/100 điểm.`, score: sc };
      }
    },
    'iss-sim-14': {
      title: '14. Mô phỏng Phân tầng Bảo mật Active Directory (Tier 0 / 1 / 2)',
      stages: ['Tài khoản Đăng nhập', 'Kiểm tra Tầng AD (Tier)', 'GPO Deny Cross-Tier Logon', 'Bảo vệ Vé Kerberos TGT'],
      controls: [
        { key: 'acctTier', label: 'Tài khoản sử dụng', type: 'select', opts: ['Domain Admin (Tier 0)', 'Server Admin (Tier 1)', 'Helpdesk / User (Tier 2)'], def: 'Domain Admin (Tier 0)' },
        { key: 'destTier', label: 'Máy đích đăng nhập vào', type: 'select', opts: ['Domain Controller (Tier 0)', 'App/DB Server (Tier 1)', 'Máy trạm Phòng máy (Tier 2)'], def: 'Máy trạm Phòng máy (Tier 2)' },
        { key: 'gpoBlock', label: 'Bật GPO Chặn đăng nhập xuôi tầng', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const aT = c.acctTier.includes('Tier 0') ? 0 : (c.acctTier.includes('Tier 1') ? 1 : 2);
        const dT = c.destTier.includes('Tier 0') ? 0 : (c.destTier.includes('Tier 1') ? 1 : 2);
        if (aT < dT) {
          return c.gpoBlock
            ? { stopAt: 2, safe: true, verdict: `GPO ĐÃ CHẶN AN TOÀN: Ngăn tài khoản Tier ${aT} đăng nhập xuống máy Tier ${dT}, bảo vệ tuyệt đối vé Kerberos TGT khỏi bị đánh cắp!`, score: 100 }
            : { stopAt: 3, safe: false, verdict: `VI PHẠM TIERING NGHIÊM TRỌNG: Tài khoản Tier ${aT} để lại vé xác thực trên máy Tier ${dT} — nguy cơ mất toàn bộ Domain!`, score: 10 };
        }
        if (aT > dT) return { stopAt: 1, safe: true, verdict: `CHẶN LEO THANG: Tài khoản Tier ${aT} không có quyền quản trị máy chủ Tier ${dT}.`, score: 100 };
        return { stopAt: 3, safe: true, verdict: `HỢP LỆ ĐÚNG PHÂN TẦNG: Tài khoản Tier ${aT} chỉ quản trị đúng thiết bị cùng Tier ${dT}.`, score: 100 };
      }
    },
    'iss-sim-15': {
      title: '15. Mô phỏng Quyền NTFS, Kế thừa (Inheritance) & Quyền Hiệu lực',
      stages: ['Thư mục Cha (Kế thừa)', 'Nhóm Bảo mật (Groups)', 'Quy tắc Explicit Deny', 'Quyền NTFS Hiệu lực'],
      controls: [
        { key: 'groupAllow', label: 'Nhóm Giáo viên: Allow Read & Write', type: 'toggle', def: true },
        { key: 'inheritEveryone', label: 'Kế thừa nhầm Everyone: Read từ thư mục gốc', type: 'toggle', def: false },
        { key: 'explicitDeny', label: 'Gắn Explicit Deny Delete trên thư mục Sổ điểm', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (c.inheritEveryone) return { stopAt: 3, safe: false, verdict: 'RÒ RỈ DỮ LIỆU: Chưa tắt kế thừa `Everyone: Read` nên mọi tài khoản trong mạng đều đọc được thư mục mật!', score: 30 };
        const perms = [];
        if (c.groupAllow) perms.push('Read', 'Write');
        if (!c.explicitDeny && c.groupAllow) perms.push('Delete');
        return { stopAt: 3, safe: true, verdict: `Quyền hiệu lực: [${perms.join(', ') || 'Không có quyền'}] — Explicit Deny luôn ưu tiên cao nhất, chặn xóa nhầm Sổ điểm.`, score: 100 };
      }
    },
    'iss-sim-16': {
      title: '16. Mô phỏng Quyền Tập tin Linux (chmod rwx / Octal)',
      stages: ['Owner (u)', 'Group (g)', 'Others (o)', 'Kiểm định An toàn Tệp Khóa'],
      controls: [
        { key: 'u', label: 'Owner (u)', type: 'select', opts: ['7 (rwx)', '6 (rw-)', '4 (r--)'], def: '6 (rw-)' },
        { key: 'g', label: 'Group (g)', type: 'select', opts: ['7 (rwx)', '4 (r--)', '0 (---)'], def: '0 (---)' },
        { key: 'o', label: 'Others (o)', type: 'select', opts: ['7 (rwx)', '4 (r--)', '0 (---)'], def: '0 (---)' }
      ],
      evaluate(c) {
        const oct = '0' + c.u[0] + c.g[0] + c.o[0];
        if (c.o[0] !== '0') return { stopAt: 2, safe: false, verdict: `NGUY HIỂM (${oct}): Cấp quyền cho Others khiến mọi người dùng khác trên máy chủ đọc/ghi được tệp cấu hình bí mật!`, score: 15 };
        if (c.g[0] === '7') return { stopAt: 1, safe: false, verdict: `CẢNH BÁO (${oct}): Quyền Group rwx quá rộng cho tệp khóa/cấu hình.`, score: 45 };
        return { stopAt: 3, safe: true, verdict: `CHUẨN HARDENING (${oct}): Tệp nhạy cảm được khóa chặt chỉ cho Owner (SSH/PostgreSQL chấp nhận an toàn).`, score: 100 };
      }
    },
    'iss-sim-17': {
      title: '17. Mô phỏng Mã hóa Dữ liệu AES-256-GCM & Toàn vẹn SHA-256',
      stages: ['Dữ liệu Bản rõ', 'Sinh IV/Nonce 96-bit Mới', 'Mã hóa AES-256-GCM', 'Kiểm tra Auth Tag Khi Giải mã'],
      controls: [
        { key: 'uniqueIv', label: 'Sinh Nonce/IV duy nhất mỗi lần mã hóa', type: 'toggle', def: true },
        { key: 'tamper', label: 'Giả lập kẻ gian sửa 1 bit trên đường truyền', type: 'toggle', def: false },
        { key: 'kms', label: 'Bảo vệ khóa gốc trong KMS/HSM', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.uniqueIv) return { stopAt: 1, safe: false, verdict: 'LỖI MẬT MÃ NGHIÊM TRỌNG: Tái sử dụng cùng IV/Nonce với cùng khóa trong AES-GCM làm vỡ tính bảo mật dòng khóa!', score: 15 };
        if (c.tamper) return { stopAt: 3, safe: true, verdict: 'PHÁT HIỆN SỬA ĐỔI TRÁI PHÉP: Thẻ xác thực GCM Auth Tag không khớp — hệ thống từ chối bản mã bị can thiệp!', score: c.kms ? 100 : 75 };
        return { stopAt: 3, safe: c.kms, verdict: c.kms ? 'BẢO VỆ DỮ LIỆU TOÀN DIỆN (100/100): AES-256-GCM + Nonce duy nhất + Khóa lưu trong KMS.' : 'CẢNH BÁO: Thuật toán đúng nhưng khóa mã hóa chưa được cất trong KMS tách biệt!', score: c.kms ? 100 : 65 };
      }
    },
    'iss-sim-18': {
      title: '18. Mô phỏng Hạ tầng PKI & Vòng đời Chứng chỉ Số X.509',
      stages: ['Offline Root CA', 'Intermediate Issuing CA', 'Chứng chỉ Máy chủ (SAN)', 'Kiểm tra Hạn & OCSP'],
      controls: [
        { key: 'offlineRoot', label: 'Cất giữ Root CA ngoại tuyến (Offline)', type: 'toggle', def: true },
        { key: 'acmeAuto', label: 'Tự động gia hạn ACME trước 30 ngày', type: 'toggle', def: true },
        { key: 'certState', label: 'Trạng thái chứng chỉ kiểm thử', type: 'select', opts: ['Hợp lệ & Đúng tên miền SAN', 'Đã hết hạn (Expired)', 'Đã bị thu hồi (Revoked qua OCSP)'], def: 'Hợp lệ & Đúng tên miền SAN' }
      ],
      evaluate(c) {
        if (c.certState.includes('Expired')) return { stopAt: 3, safe: false, verdict: 'GIÁN ĐOẠN DỊCH VỤ: Chứng chỉ hết hạn khiến trình duyệt chặn kết nối TLS! Hãy bật ACME tự động gia hạn.', score: 30 };
        if (c.certState.includes('Revoked')) return { stopAt: 3, safe: true, verdict: 'OCSP STAPLING CHẶN KỊP THỜI: Trình duyệt phát hiện chứng chỉ đã bị thu hồi do nghi lộ khóa và ngắt kết nối!', score: 95 };
        const sc = 50 + (c.offlineRoot ? 25 : 0) + (c.acmeAuto ? 25 : 0);
        return { stopAt: 3, safe: sc === 100, verdict: `Chuỗi tin cậy PKI hợp lệ (${sc}/100đ) — ${c.offlineRoot ? 'Root CA an toàn ngoại tuyến' : 'Cần đưa Root CA về Offline!'}.`, score: sc };
      }
    },
    'iss-sim-19': {
      title: '19. Mô phỏng Phân quyền Cơ sở dữ liệu (MySQL / PostgreSQL)',
      stages: ['Ứng dụng Web Kết nối', 'pg_hba.conf / hostssl', 'Vai trò DB (App Role)', 'Thực thi Truy vấn SQL'],
      controls: [
        { key: 'tlsOnly', label: 'Bắt buộc kết nối mã hóa TLS (hostssl)', type: 'toggle', def: true },
        { key: 'dbRole', label: 'Tài khoản CSDL dùng cho Web App', type: 'select', opts: ['app_portal (Chỉ SELECT/INSERT/UPDATE)', 'postgres / root (Superuser toàn quyền)'], def: 'app_portal (Chỉ SELECT/INSERT/UPDATE)' },
        { key: 'query', label: 'Câu lệnh gửi tới CSDL', type: 'select', opts: ['SELECT học liệu hợp lệ', 'DROP TABLE student_grades'], def: 'DROP TABLE student_grades' }
      ],
      evaluate(c) {
        if (!c.tlsOnly) return { stopAt: 1, safe: false, verdict: 'TỪ CHỐI / RỦI RO: Kết nối CSDL không mã hóa TLS dễ bị nghe lén dữ liệu và mật khẩu trên mạng!', score: 35 };
        if (c.query.includes('DROP TABLE')) {
          return c.dbRole.includes('app_portal')
            ? { stopAt: 2, safe: true, verdict: 'CHẶN THÀNH CÔNG (ERROR: permission denied): Tài khoản `app_portal` không có quyền DDL `DROP` nên bảng điểm an toàn tuyệt đối!', score: 100 }
            : { stopAt: 3, safe: false, verdict: 'THẢM HỌA MẤT DỮ LIỆU: Ứng dụng Web dùng tài khoản Superuser nên lệnh `DROP TABLE` xóa sạch toàn bộ bảng điểm!', score: 5 };
        }
        return { stopAt: 3, safe: c.dbRole.includes('app_portal'), verdict: c.dbRole.includes('app_portal') ? 'TRUY VẤN AN TOÀN: Kết nối TLS + Tài khoản ứng dụng tuân thủ Đặc quyền tối thiểu.' : 'CẢNH BÁO NGHIÊM TRỌNG: Tuyệt đối không dùng superuser `postgres`/`root` cho ứng dụng Web!', score: c.dbRole.includes('app_portal') ? 100 : 25 };
      }
    },
    'iss-sim-20': {
      title: '20. Mô phỏng Chuyên sâu Supabase Row Level Security (RLS)',
      stages: ['Data API Request + JWT', 'Vai trò (anon/authenticated)', 'Kiểm tra ENABLE RLS', 'Đánh giá USING & WITH CHECK'],
      controls: [
        { key: 'rlsOn', label: 'Bật ENABLE ROW LEVEL SECURITY trên bảng điểm', type: 'toggle', def: true },
        { key: 'caller', label: 'Chủ thể gọi Data API', type: 'select', opts: ['Khách chưa đăng nhập (anon)', 'Học sinh A (Xem điểm của mình)', 'Học sinh A (Thử đọc/sửa điểm Học sinh B)', 'Giáo viên lớp phụ trách'], def: 'Học sinh A (Thử đọc/sửa điểm Học sinh B)' },
        { key: 'withCheck', label: 'Có điều kiện WITH CHECK chặn Học sinh sửa điểm', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.rlsOn) return { stopAt: 3, safe: false, verdict: 'LỖ HỔNG CHÍ MẠNG: Bảng trong schema `public` TẮT RLS — cả khách `anon` cũng đọc và sửa xóa được toàn bộ điểm số!', score: 0 };
        if (c.caller.includes('anon')) return { stopAt: 3, safe: true, verdict: 'RLS CHẶN (0 dòng trả về): Người dùng chưa đăng nhập (`anon`) không xem được dữ liệu riêng tư.', score: 100 };
        if (c.caller.includes('Học sinh B')) {
          return c.withCheck
            ? { stopAt: 3, safe: true, verdict: 'RLS BẢO VỆ CẤP BẢN GHI: `auth.uid() = student_id` & `WITH CHECK` chặn Học sinh A xem hoặc sửa điểm Học sinh B!', score: 100 }
            : { stopAt: 3, safe: false, verdict: 'LỖI POLICY RLS: Thiếu điều kiện `WITH CHECK` chặt khiến thao tác cập nhật trái phép lọt qua!', score: 30 };
        }
        return { stopAt: 3, safe: true, verdict: `RLS CHO PHÉP ĐÚNG PHẠM VI: "${c.caller}" truy cập đúng bản ghi được cấp phép.`, score: 100 };
      }
    },
    'iss-sim-21': {
      title: '21. Mô phỏng GRANT, REVOKE & Phân quyền Cấp Cột Data API',
      stages: ['Vai trò CSDL', 'Kiểm tra Quyền Bảng (GRANT)', 'Kiểm tra Quyền Cột (role/score)', 'RLS + Security Invoker View'],
      controls: [
        { key: 'revokeAnonWrite', label: 'REVOKE INSERT/UPDATE/DELETE khỏi vai trò anon', type: 'toggle', def: true },
        { key: 'lockRoleCol', label: 'Khóa quyền Học sinh tự UPDATE cột `role`', type: 'toggle', def: true },
        { key: 'invokerView', label: 'Đặt View thống kê ở chế độ `security_invoker = true`', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.lockRoleCol) return { stopAt: 2, safe: false, verdict: 'LEO THANG ĐẶC QUYỀN: Học sinh gọi API tự cập nhật cột `role = "admin"` trên dòng profile của chính mình!', score: 10 };
        if (!c.invokerView) return { stopAt: 3, safe: false, verdict: 'RÒ RỈ QUA VIEW: View chạy quyền chủ sở hữu bỏ qua RLS bảng gốc, làm lộ dữ liệu toàn trường!', score: 25 };
        if (!c.revokeAnonWrite) return { stopAt: 1, safe: false, verdict: 'CẢNH BÁO: Vai trò `anon` vẫn giữ quyền ghi cấp bảng — nên REVOKE để phòng thủ nhiều lớp.', score: 65 };
        return { stopAt: 3, safe: true, verdict: 'PHÂN QUYỀN DỌC & NGANG HOÀN HẢO (100/100): Kết hợp chặt REVOKE + Khóa cột nhạy cảm + Security Invoker View.', score: 100 };
      }
    },
    'iss-sim-22': {
      title: '22. Mô phỏng Bảo mật REST API, Rate Limiting & BOLA Check',
      stages: ['Client Gọi REST API', 'Rate Limiter (60 req/phút)', 'Xác minh Bearer JWT', 'Kiểm tra BOLA & Lọc Trường'],
      controls: [
        { key: 'rateLimit', label: 'Bật Rate Limiting (Chặn spam > 60 req/phút)', type: 'toggle', def: true },
        { key: 'bolaCheck', label: 'Kiểm tra quyền sở hữu ID đối tượng (Chống BOLA)', type: 'toggle', def: true },
        { key: 'rpm', label: 'Tốc độ gọi hiện tại (req/phút)', type: 'range', min: 10, max: 180, def: 35 }
      ],
      evaluate(c) {
        if (Number(c.rpm) > 60) {
          return c.rateLimit
            ? { stopAt: 1, safe: true, verdict: `HTTP 429 TOO MANY REQUESTS: Rate Limiter chặn luồng ${c.rpm} req/phút, bảo vệ máy chủ và hạn mức API!`, score: 100 }
            : { stopAt: 3, safe: false, verdict: `QUÁ TẢI TÀI NGUYÊN: ${c.rpm} req/phút tràn thẳng vào máy chủ do thiếu Rate Limiting!`, score: 25 };
        }
        return c.bolaCheck
          ? { stopAt: 3, safe: true, verdict: `API AN TOÀN (${c.rpm} req/phút): Đạt chuẩn Rate Limit, xác thực JWT và chống BOLA cấp đối tượng.`, score: 100 }
          : { stopAt: 3, safe: false, verdict: 'LỖ HỔNG API1:2023 (BOLA): Thiếu kiểm tra chủ sở hữu ID trên đường dẫn endpoint!', score: 20 };
      }
    },
    'iss-sim-23': {
      title: '23. Mô phỏng Quản lý API Key, Secret Manager & Thu hồi Khóa Bị Lộ',
      stages: ['Kho Mã nguồn & .gitignore', 'Vị trí Lưu Khóa Bí mật', 'Backend / Edge Function Proxy', 'Cổng Dịch vụ Đích'],
      controls: [
        { key: 'whereKey', label: 'Nơi đặt API Key trả phí / Khóa đặc quyền', type: 'select', opts: ['Backend Secret Manager / Edge Function', 'Biến VITE_ / JavaScript Frontend (SAI)', 'Commit cứng trong kho Git công khai (SAI)'], def: 'Backend Secret Manager / Edge Function' },
        { key: 'gitGuard', label: 'Bật .gitignore (.env) + Push Protection', type: 'toggle', def: true },
        { key: 'rotated', label: 'Đã thu hồi (Revoke) mọi khóa cũ từng lộ', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.whereKey.includes('Backend')) return { stopAt: 1, safe: false, verdict: 'LỘ KHÓA NGHIÊM TRỌNG: Mọi khóa nằm ở Frontend JS hoặc Git đều bị bot quét thu thập chỉ trong vài giây!', score: 0 };
        if (!c.rotated) return { stopAt: 2, safe: false, verdict: 'NGUY HIỂM: Đã chuyển code về Backend nhưng chưa REVOKE khóa cũ từng lộ trong lịch sử Git!', score: 30 };
        return { stopAt: 3, safe: c.gitGuard, verdict: c.gitGuard ? 'QUẢN TRỊ BÍ MẬT CHUẨN 100%: Khóa nằm độc quyền ở Server Vault, có Push Protection và đã xoay vòng khóa sạch.' : 'Khóa đã ở Backend nhưng cần bổ sung `.gitignore` và Secret Push Protection!', score: c.gitGuard ? 100 : 75 };
      }
    },
    'iss-sim-24': {
      title: '24. Mô phỏng Vòng đời Access Token, TTL & Thu hồi Phiên',
      stages: ['Cấp Phát JWT Ngắn hạn', 'Sử dụng Gọi API', 'Kiểm tra Hạn (exp) & Blocklist', 'Xoay vòng Refresh Token'],
      controls: [
        { key: 'ttlMin', label: 'Thời hạn Access Token (phút)', type: 'range', min: 5, max: 120, def: 15 },
        { key: 'elapsedMin', label: 'Thời gian đã trôi qua (phút)', type: 'range', min: 1, max: 120, def: 10 },
        { key: 'revoked', label: 'Người dùng vừa bấm Đăng xuất / Khóa tài khoản', type: 'toggle', def: false }
      ],
      evaluate(c) {
        const ttl = Number(c.ttlMin), el = Number(c.elapsedMin);
        if (c.revoked) return { stopAt: 2, safe: true, verdict: 'PHIÊN ĐÃ BỊ THU HỒI TỨC THÌ: Token nằm trong danh sách thu hồi và chuỗi Refresh Token đã bị hủy.', score: ttl <= 30 ? 100 : 75 };
        if (el > ttl) return { stopAt: 2, safe: true, verdict: `TOKEN HẾT HẠN (${el}p > TTL ${ttl}p): Máy chủ từ chối Access Token cũ và yêu cầu xoay vòng Refresh Token hợp lệ.`, score: ttl <= 30 ? 100 : 75 };
        return { stopAt: 3, safe: ttl <= 30, verdict: ttl <= 30 ? `TOKEN HỢP LỆ AN TOÀN (${el}/${ttl} phút): TTL ngắn hạn giúp thu hẹp tối đa cửa sổ rủi ro.` : `CẢNH BÁO: TTL ${ttl} phút hơi dài cho Access Token (khuyến nghị 5–15 phút).`, score: ttl <= 30 ? 100 : 65 };
      }
    },
    'iss-sim-25': {
      title: '25. Mô phỏng Bảo mật Ứng dụng Web (Chống SQLi, XSS, CSRF & Cookie)',
      stages: ['Input Validation', 'Prepared Statement (SQL)', 'Output Encoding + CSP', 'Cookie HttpOnly/SameSite'],
      controls: [
        { key: 'prepSql', label: 'Truy vấn tham số hóa (Prepared Statement)', type: 'toggle', def: true },
        { key: 'outEnc', label: 'Output Encoding + Content-Security-Policy', type: 'toggle', def: true },
        { key: 'csrfCookie', label: 'Cookie HttpOnly/Secure/SameSite + CSRF Token', type: 'toggle', def: true },
        { key: 'payload', label: 'Dữ liệu đầu vào thử nghiệm', type: 'select', opts: ['Từ khóa tìm kiếm bình thường', "Chuỗi thử nghiệm `' OR 1=1 --`", 'Chuỗi thẻ `<script>alert(1)</script>`'], def: "Chuỗi thử nghiệm `' OR 1=1 --`" }
      ],
      evaluate(c) {
        if (c.payload.includes('OR 1=1') && !c.prepSql) return { stopAt: 1, safe: false, verdict: 'DÍNH LỖ HỔNG SQL INJECTION: Nối chuỗi SQL trực tiếp khiến dữ liệu đầu vào làm biến đổi cấu trúc câu truy vấn!', score: 10 };
        if (c.payload.includes('<script>') && !c.outEnc) return { stopAt: 2, safe: false, verdict: 'DÍNH LỖ HỔNG XSS: Chèn thô vào HTML không mã hóa đầu ra và thiếu CSP khiến trình duyệt chạy kịch bản lạ!', score: 15 };
        const sc = (c.prepSql ? 35 : 0) + (c.outEnc ? 35 : 0) + (c.csrfCookie ? 30 : 0);
        return { stopAt: c.payload.includes('OR 1=1') ? 1 : (c.payload.includes('<script>') ? 2 : 3), safe: sc === 100, verdict: sc === 100 ? 'ỨNG DỤNG WEB VÔ HIỆU HÓA HOÀN TOÀN MÃ ĐỘC ĐẦU VÀO (100/100): Tham số hóa SQL + Output Encoding/CSP + Cookie chuẩn.' : `Đã xử lý nhưng cấu hình Web mới đạt ${sc}/100đ — hãy bật đủ 3 nhóm kiểm soát!`, score: sc };
      }
    },
    'iss-sim-26': {
      title: '26. Mô phỏng Bảo mật Cloud Storage, IAM & Cảnh báo Chi phí',
      stages: ['Cloud IAM Role', 'Block Public Access', 'Mã hóa KMS + Audit Log', 'Pre-signed URL & Cost Alert'],
      controls: [
        { key: 'blockPublic', label: 'Bật Block Public Access toàn Bucket', type: 'toggle', def: true },
        { key: 'presigned', label: 'Cấp quyền tải tệp riêng tư qua Pre-signed URL (5p)', type: 'toggle', def: true },
        { key: 'kmsLog', label: 'Mã hóa KMS + Ghi Control Plane Audit Log', type: 'toggle', def: true },
        { key: 'costAlert', label: 'Bật Cảnh báo Ngân sách & Chi phí Bất thường', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.blockPublic) return { stopAt: 1, safe: false, verdict: 'RÒ RỈ ĐÁM MÂY NGHIÊM TRỌNG: Bucket lưu trữ đang mở Public — bất kỳ ai trên Internet cũng liệt kê và tải được hồ sơ!', score: 10 };
        const sc = 30 + (c.presigned ? 25 : 0) + (c.kmsLog ? 25 : 0) + (c.costAlert ? 20 : 0);
        return { stopAt: 3, safe: sc >= 80, verdict: `Điểm an toàn Cloud Storage & Governance: ${sc}/100 điểm.`, score: sc };
      }
    },
    'iss-sim-27': {
      title: '27. Mô phỏng Đường ống DevSecOps CI/CD 4 Cổng Kiểm soát',
      stages: ['1. Secret Scanning', '2. SAST (Mã nguồn)', '3. SCA & SBOM (Thư viện)', '4. Approval & OIDC Deploy'],
      controls: [
        { key: 'gateSecret', label: 'Cổng 1: Chặn nếu phát hiện Secret/API Key', type: 'toggle', def: true },
        { key: 'gateSast', label: 'Cổng 2: Quét mã tĩnh SAST (Chặn eval/SQLi)', type: 'toggle', def: true },
        { key: 'gateSca', label: 'Cổng 3: Quét lỗ hổng thư viện SCA', type: 'toggle', def: true },
        { key: 'commitSample', label: 'Bản commit gửi vào Pipeline', type: 'select', opts: ['Mã nguồn sạch đạt chuẩn', 'Commit lỡ dính khóa bí mật trong code', 'Commit chứa thư viện phụ thuộc có CVE Critical'], def: 'Commit lỡ dính khóa bí mật trong code' }
      ],
      evaluate(c) {
        if (c.commitSample.includes('khóa bí mật')) {
          return c.gateSecret
            ? { stopAt: 0, safe: true, verdict: 'PIPELINE ĐÃ CHẶN KỊP THỜI TẠI CỔNG 1: Phát hiện mẫu khóa bí mật — dừng build trước khi lên môi trường vận hành!', score: 100 }
            : { stopAt: 3, safe: false, verdict: 'THẤT BẠI DEVSECOPS: Thiếu cổng Secret Scanning khiến mã chứa khóa bí mật được deploy thẳng lên Production!', score: 15 };
        }
        if (c.commitSample.includes('CVE Critical')) {
          return c.gateSca
            ? { stopAt: 2, safe: true, verdict: 'PIPELINE ĐÃ CHẶN TẠI CỔNG 3 (SCA): Phát hiện gói phụ thuộc có CVE mức Critical — yêu cầu nâng cấp bản vá!', score: 100 }
            : { stopAt: 3, safe: false, verdict: 'RỦI RO CHUỖI CUNG ỨNG: Thư viện có lỗ hổng nghiêm trọng đi lọt lên Production!', score: 25 };
        }
        const sc = (c.gateSecret ? 35 : 0) + (c.gateSast ? 35 : 0) + (c.gateSca ? 30 : 0);
        return { stopAt: 3, safe: sc === 100, verdict: `Bản dựng sạch vượt qua toàn bộ cổng kiểm định DevSecOps (${sc}/100đ) và sẵn sàng triển khai qua OIDC.`, score: sc };
      }
    },
    'iss-sim-28': {
      title: '28. Mô phỏng Phân loại Dữ liệu & Phòng chống Thất thoát (DLP)',
      stages: ['Quét Nội dung & Nhãn', 'Phân loại Độ Nhạy cảm', 'Đối sánh Luật DLP', 'Hành động Kiểm soát'],
      controls: [
        { key: 'dataClass', label: 'Cấp độ phân loại tệp', type: 'select', opts: ['Public (Thông báo chung)', 'Internal (Tài liệu nội bộ)', 'Confidential (Bảng điểm & PII học sinh)', 'Restricted (Khóa mật mã hệ thống)'], def: 'Confidential (Bảng điểm & PII học sinh)' },
        { key: 'dest', label: 'Kênh gửi dữ liệu đi', type: 'select', opts: ['Lưu trên kho nội bộ đã mã hóa', 'Đính kèm Email gửi ra ngoài tổ chức', 'Dán lên công cụ AI tiêu dùng công cộng'], def: 'Dán lên công cụ AI tiêu dùng công cộng' },
        { key: 'dlpActive', label: 'Kích hoạt chế độ DLP Prevent (Chặn tự động)', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const isSensitive = c.dataClass.includes('Confidential') || c.dataClass.includes('Restricted');
        const isExternal = !c.dest.includes('kho nội bộ');
        if (isSensitive && isExternal) {
          return c.dlpActive
            ? { stopAt: 2, safe: true, verdict: `DLP CHẶN TỰ ĐỘNG & GHI AUDIT LOG: Nghiêm cấm đưa dữ liệu "${c.dataClass.split(' ')[0]}" ra kênh "${c.dest}"!`, score: 100 }
            : { stopAt: 3, safe: false, verdict: 'RÒ RỈ DỮ LIỆU NGHIÊM TRỌNG: DLP đang tắt khiến hồ sơ nhạy cảm/khóa mật bị tuồn ra khỏi ranh giới tổ chức!', score: 10 };
        }
        return { stopAt: 3, safe: true, verdict: 'LUỒNG XỬ LÝ DỮ LIỆU HỢP LỆ: Tuân thủ đúng ma trận phân loại và chính sách bảo vệ dữ liệu cá nhân.', score: 100 };
      }
    },
    'iss-sim-29': {
      title: '29. Mô phỏng Sao lưu 3-2-1 Bất biến (Immutable) & Tính RPO / RTO',
      stages: ['Full + Incremental WAL', '2 Phương tiện + 1 Offsite', 'Khóa Bất biến (WORM)', 'Diễn tập Khôi phục Sạch'],
      controls: [
        { key: 'intervalMin', label: 'Chu kỳ sao lưu WAL / Incremental (phút)', type: 'range', min: 5, max: 180, def: 15 },
        { key: 'immutable', label: 'Bật lưu trữ bất biến (Immutable WORM)', type: 'toggle', def: true },
        { key: 'offsite', label: 'Có bản Offsite cách biệt địa lý (Chuẩn 3-2-1)', type: 'toggle', def: true },
        { key: 'drill', label: 'Đã diễn tập Restore trên môi trường sạch', type: 'toggle', def: true }
      ],
      evaluate(c) {
        if (!c.immutable) return { stopAt: 2, safe: false, verdict: 'RỦI RO RANSOMWARE: Chưa bật Immutable WORM — nếu tài khoản quản trị bị chiếm, bản sao lưu có thể bị xóa sạch!', score: 30 };
        const rpo = Number(c.intervalMin);
        const rto = c.drill ? 35 : 240;
        const sc = 35 + (c.offsite ? 25 : 0) + (c.drill ? 25 : 0) + (rpo <= 30 ? 15 : 5);
        return { stopAt: 3, safe: sc >= 85, verdict: `Đạt RPO ≤ ${rpo} phút • RTO ước tính ≈ ${rto} phút • Điểm sẵn sàng phục hồi DR: ${sc}/100.`, score: sc };
      }
    },
    'iss-sim-30': {
      title: '30. Mô phỏng Kiểm định Bảo mật Tổng hợp & Cảnh báo Lỗi Nghiêm trọng',
      stages: ['Quét 20 Nhóm Tiêu chí', 'Kiểm toán Log & Cấu hình', 'Tách Cảnh báo Critical Blocker', 'Xếp Hạng & Báo cáo Kiểm định'],
      controls: [
        { key: 'baseScore', label: 'Điểm trung bình 19 nhóm tiêu chí khác (/95)', type: 'range', min: 45, max: 95, def: 90 },
        { key: 'noExposedSecret', label: 'Không lộ khóa đặc quyền / API Key trên Frontend (+3đ)', type: 'toggle', def: true },
        { key: 'rlsMfaOk', label: 'Đã bật RLS CSDL & MFA cho 100% Admin (+2đ)', type: 'toggle', def: true }
      ],
      evaluate(c) {
        const total = Number(c.baseScore) + (c.noExposedSecret ? 3 : 0) + (c.rlsMfaOk ? 2 : 0);
        if (!c.noExposedSecret || !c.rlsMfaOk) {
          return {
            stopAt: 2,
            safe: false,
            verdict: `CẢNH BÁO ĐỎ CRITICAL BLOCKER (Dù tổng điểm đạt ${total}/100): Tồn tại lỗi chí mạng (${!c.noExposedSecret ? 'Lộ khóa bí mật Frontend ' : ''}${!c.rlsMfaOk ? 'Tắt RLS / Thiếu MFA Admin' : ''}) — BẮT BUỘC khắc phục ngay, không được phép bị điểm tổng che lấp!`,
            score: total
          };
        }
        const stars = total >= 95 ? '5 Sao – Xuất sắc' : (total >= 85 ? '4 Sao – Tốt' : (total >= 70 ? '3 Sao – Khá' : '2 Sao – Cần cải thiện'));
        return { stopAt: 3, safe: total >= 85, verdict: `KIỂM ĐỊNH ĐẠT ${total}/100 ĐIỂM (${stars}) — 0 lỗi Critical Blocker tồn đọng.`, score: total };
      }
    }
  };

  let activeTimer = null;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mountIssInlineSim(simId, mountEl) {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    if (!mountEl) return;
    const spec = ISS_SIM_META[simId] || ISS_SIM_META['iss-sim-01'];

    const cfg = {};
    spec.controls.forEach(ct => { cfg[ct.key] = ct.def; });

    let running = true;
    let speed = 1.0;
    let progress = 0; // 0..100 across the 4 stages

    function renderFrame() {
      const ev = spec.evaluate(cfg);
      const maxPct = ((ev.stopAt + 1) / 4) * 100;
      const clamped = Math.min(progress, maxPct);
      const pulseX = 75 + (clamped / 100) * 670;
      const pulseColor = ev.safe ? '#14B8A6' : '#EF4444';

      const stageBoxes = spec.stages.map((st, idx) => {
        const x = 22 + idx * 202;
        const reached = idx <= ev.stopAt && (clamped >= (idx / 4) * 100);
        const isStop = idx === ev.stopAt;
        const stroke = isStop ? (ev.safe ? '#10B981' : '#EF4444') : (reached ? '#38BDF8' : '#334155');
        const badge = isStop ? (ev.safe ? '✓ CHỐT AN TOÀN' : '⚠ ĐIỂM RỦI RO') : `BƯỚC ${idx + 1}`;
        const arrow = idx < 3
          ? `<line x1="${x + 172}" y1="98" x2="${x + 198}" y2="98" stroke="${idx < ev.stopAt ? '#2DD4BF' : '#334155'}" stroke-width="2.5" stroke-dasharray="${idx < ev.stopAt ? '' : '5,4'}"/>`
          : '';
        return `
          <g>
            <rect x="${x}" y="52" width="172" height="92" rx="12" fill="#0F172A" stroke="${stroke}" stroke-width="${isStop ? 2.8 : 1.8}"/>
            <text x="${x + 86}" y="76" text-anchor="middle" fill="${isStop ? (ev.safe ? '#34D399' : '#FCA5A5') : '#94A3B8'}" font-size="9.5" font-family="monospace" font-weight="700">${badge}</text>
            <text x="${x + 86}" y="103" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700" font-family="Be Vietnam Pro, sans-serif">${esc(st.slice(0, 23))}</text>
            <text x="${x + 86}" y="126" text-anchor="middle" fill="#64748B" font-size="9.5" font-family="monospace">${isStop ? (ev.safe ? 'PASS / PROTECTED' : 'EXPOSED / ALERT') : 'VERIFIED LAYER'}</text>
            ${arrow}
          </g>
        `;
      }).join('');

      const svgEl = mountEl.querySelector('[data-iss-svg]');
      const verdictEl = mountEl.querySelector('[data-iss-verdict]');
      const scoreEl = mountEl.querySelector('[data-iss-score]');
      if (svgEl) {
        svgEl.innerHTML = `
          <rect x="0" y="0" width="820" height="190" rx="14" fill="#070B16"/>
          <text x="24" y="28" fill="#5EEAD4" font-size="11.5" font-weight="700" font-family="Be Vietnam Pro, sans-serif">${esc(spec.title)}</text>
          <text x="796" y="28" text-anchor="end" fill="#A78BFA" font-size="10.5" font-family="monospace">Tốc độ: ${speed.toFixed(1)}x • ${running ? 'ĐANG CHẠY' : 'TẠM DỪNG'}</text>
          ${stageBoxes}
          <circle cx="${pulseX.toFixed(1)}" cy="98" r="8" fill="${pulseColor}"/>
          <circle cx="${pulseX.toFixed(1)}" cy="98" r="14" fill="none" stroke="${pulseColor}" stroke-opacity="0.45" stroke-width="2"/>
          <rect x="22" y="162" width="776" height="8" rx="4" fill="#1E293B"/>
          <rect x="22" y="162" width="${Math.max(12, Math.round(7.76 * ev.score))}" height="8" rx="4" fill="${ev.safe ? '#14B8A6' : '#F59E0B'}"/>
        `;
      }
      if (verdictEl) {
        verdictEl.className = `p-3 rounded-xl border text-xs font-semibold ${ev.safe ? 'bg-emerald-950/50 border-emerald-600/50 text-emerald-200' : 'bg-rose-950/60 border-rose-500/60 text-rose-200'}`;
        verdictEl.textContent = (ev.safe ? '🛡️ ' : '🚨 ') + ev.verdict;
      }
      if (scoreEl) {
        scoreEl.textContent = `Điểm cấu hình mô phỏng: ${ev.score}/100`;
      }
    }

    const controlsHtml = spec.controls.map(ct => {
      if (ct.type === 'toggle') {
        return `<label class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-200 cursor-pointer hover:border-teal-500/60">
          <span>${esc(ct.label)}</span>
          <input type="checkbox" data-sim-k="${esc(ct.key)}" ${cfg[ct.key] ? 'checked' : ''} class="w-4 h-4 accent-teal-500">
        </label>`;
      }
      if (ct.type === 'range') {
        return `<label class="block p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-200 space-y-1">
          <div class="flex justify-between"><span>${esc(ct.label)}</span><strong data-sim-val="${esc(ct.key)}" class="text-teal-300 font-mono">${cfg[ct.key]}</strong></div>
          <input type="range" min="${ct.min}" max="${ct.max}" value="${cfg[ct.key]}" data-sim-k="${esc(ct.key)}" class="w-full accent-teal-500">
        </label>`;
      }
      return `<label class="block p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-200 space-y-1">
        <span>${esc(ct.label)}</span>
        <select data-sim-k="${esc(ct.key)}" class="w-full p-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs">
          ${ct.opts.map(op => `<option value="${esc(op)}" ${op === cfg[ct.key] ? 'selected' : ''}>${esc(op)}</option>`).join('')}
        </select>
      </label>`;
    }).join('');

    mountEl.innerHTML = `
      <div class="p-4 rounded-2xl bg-[#0B1120] border border-teal-500/30 text-slate-100 space-y-3.5 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" data-sim-act="start" class="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold">▶ Bắt đầu</button>
            <button type="button" data-sim-act="pause" class="px-3 py-1.5 rounded-lg bg-amber-600/80 hover:bg-amber-500 text-white text-xs font-bold">⏸ Tạm dừng</button>
            <button type="button" data-sim-act="resume" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">⏯ Tiếp tục</button>
            <button type="button" data-sim-act="reset" class="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-100 text-xs font-bold">↺ Đặt lại</button>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <label class="flex items-center gap-1.5 text-slate-300">
              <span>Tốc độ:</span>
              <input type="range" min="0.5" max="2.5" step="0.25" value="1" data-sim-speed class="w-24 accent-purple-500">
              <span data-sim-speed-lbl class="font-mono text-purple-300">1.0x</span>
            </label>
            <span data-iss-score class="px-2.5 py-1 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 font-mono font-bold"></span>
          </div>
        </div>
        <div class="overflow-x-auto rounded-xl border border-slate-800">
          <svg data-iss-svg viewBox="0 0 820 190" class="w-full min-w-[620px] h-auto block"></svg>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${controlsHtml}</div>
        <div data-iss-verdict></div>
      </div>
    `;

    mountEl.querySelectorAll('[data-sim-k]').forEach(inp => {
      const k = inp.getAttribute('data-sim-k');
      const handler = () => {
        if (inp.type === 'checkbox') cfg[k] = inp.checked;
        else if (inp.type === 'range') {
          cfg[k] = Number(inp.value);
          const vEl = mountEl.querySelector(`[data-sim-val="${k}"]`);
          if (vEl) vEl.textContent = String(cfg[k]);
        } else cfg[k] = inp.value;
        progress = 0;
        renderFrame();
      };
      inp.addEventListener('change', handler);
      inp.addEventListener('input', handler);
    });

    const speedInp = mountEl.querySelector('[data-sim-speed]');
    if (speedInp) {
      speedInp.addEventListener('input', () => {
        speed = Number(speedInp.value) || 1;
        const lbl = mountEl.querySelector('[data-sim-speed-lbl]');
        if (lbl) lbl.textContent = speed.toFixed(1) + 'x';
        renderFrame();
      });
    }

    mountEl.querySelectorAll('[data-sim-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-sim-act');
        if (act === 'start') { progress = 0; running = true; }
        else if (act === 'pause') { running = false; }
        else if (act === 'resume') { running = true; }
        else if (act === 'reset') {
          spec.controls.forEach(ct => {
            cfg[ct.key] = ct.def;
            const el = mountEl.querySelector(`[data-sim-k="${ct.key}"]`);
            if (el) {
              if (el.type === 'checkbox') el.checked = !!ct.def;
              else el.value = ct.def;
            }
            const vEl = mountEl.querySelector(`[data-sim-val="${ct.key}"]`);
            if (vEl) vEl.textContent = String(ct.def);
          });
          speed = 1.0;
          if (speedInp) speedInp.value = '1';
          const lbl = mountEl.querySelector('[data-sim-speed-lbl]');
          if (lbl) lbl.textContent = '1.0x';
          progress = 0;
          running = true;
        }
        renderFrame();
      });
    });

    renderFrame();
    activeTimer = setInterval(() => {
      if (!running) return;
      const ev = spec.evaluate(cfg);
      const maxPct = ((ev.stopAt + 1) / 4) * 100;
      progress += 3.2 * speed;
      if (progress > maxPct + 12) progress = 0;
      renderFrame();
    }, 90);
  }

  global.ISS_SIM_META = ISS_SIM_META;
  global.mountIssInlineSim = mountIssInlineSim;
})(typeof window !== 'undefined' ? window : globalThis);
