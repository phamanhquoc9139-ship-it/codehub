/* Học viện CodeHub — System Security Lab Unified State Engine (scripts/iss-lab-state.js)
 * 100% Cô lập trên trình duyệt — Dữ liệu giả lập tổng hợp (ZERO kết nối máy chủ thật / ZERO kết nối Supabase thật).
 */
(function (global) {
  'use strict';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowTime() {
    return new Date().toISOString().slice(11, 19);
  }

  // 20 Criteria Groups × 5 Points = 100 Points (Section VII)
  const ASSESSMENT_20_GROUPS = [
    { id: 'c01', name: '1. Kiến trúc hệ thống', max: 5 },
    { id: 'c02', name: '2. Quản lý tài sản thông tin', max: 5 },
    { id: 'c03', name: '3. Quản lý tài khoản', max: 5 },
    { id: 'c04', name: '4. Chính sách mật khẩu', max: 5 },
    { id: 'c05', name: '5. Xác thực đa yếu tố (MFA)', max: 5 },
    { id: 'c06', name: '6. Phân quyền truy cập', max: 5 },
    { id: 'c07', name: '7. Bảo mật hệ điều hành', max: 5 },
    { id: 'c08', name: '8. Bảo mật máy chủ', max: 5 },
    { id: 'c09', name: '9. Bảo mật mạng', max: 5 },
    { id: 'c10', name: '10. Bảo mật cơ sở dữ liệu', max: 5 },
    { id: 'c11', name: '11. Bảo mật ứng dụng web', max: 5 },
    { id: 'c12', name: '12. Bảo mật API', max: 5 },
    { id: 'c13', name: '13. Quản lý thông tin bí mật', max: 5 },
    { id: 'c14', name: '14. Mã hóa dữ liệu', max: 5 },
    { id: 'c15', name: '15. Bảo mật điện toán đám mây', max: 5 },
    { id: 'c16', name: '16. Quản lý bản vá', max: 5 },
    { id: 'c17', name: '17. Giám sát và nhật ký', max: 5 },
    { id: 'c18', name: '18. Sao lưu và phục hồi', max: 5 },
    { id: 'c19', name: '19. Bảo vệ dữ liệu cá nhân', max: 5 },
    { id: 'c20', name: '20. Chính sách và quản trị rủi ro', max: 5 }
  ];

  function createInitialState() {
    return {
      meta: {
        orgName: 'Trung tâm Hệ thống Giả lập (corp.secure-sys.example)',
        schoolDomain: 'smart-school.example',
        eduDomain: 'edu-platform.example',
        simulationOnly: true
      },
      // 1. Assets & Dashboard
      assets: [
        { id: 'as-01', name: 'DC01 — Domain Controller', type: 'Server', classLevel: 'Restricted', owner: 'Hạ tầng CNTT', patched: true, backupOk: true },
        { id: 'as-02', name: 'DB01 — PostgreSQL / Supabase Mock', type: 'Database', classLevel: 'Confidential', owner: 'Quản trị Dữ liệu', patched: true, backupOk: true },
        { id: 'as-03', name: 'WEB01 — Cổng Học tập Trực tuyến', type: 'Web/API', classLevel: 'Internal', owner: 'Đội Phát triển', patched: true, backupOk: true },
        { id: 'as-04', name: 'FS01 — File Server Hồ sơ Mẫu', type: 'Storage', classLevel: 'Confidential', owner: 'Phòng Hành chính Mẫu', patched: true, backupOk: true },
        { id: 'as-05', name: 'BK01 — Kho Sao lưu Immutable WORM', type: 'Backup', classLevel: 'Restricted', owner: 'Đội An toàn HTTT', patched: true, backupOk: true }
      ],
      alerts: [
        { id: 'al-01', severity: 'Medium', title: 'Kiểm tra định kỳ hạn chứng chỉ TLS nội bộ (còn 28 ngày)', status: 'Open', source: 'PKI Monitor' },
        { id: 'al-02', severity: 'Low', title: 'Đã hoàn tất sao lưu Incremental WAL lúc 02:00 UTC', status: 'Resolved', source: 'Backup Engine' }
      ],
      // 2. System Hardening Lab (5 OS profiles!)
      hardening: {
        selectedOs: 'Windows Server 2025',
        profiles: {
          'Windows 11': {
            baselineBefore: 45,
            unnecessaryServicesDisabled: true,
            firewallEnabled: true,
            standardUserDaily: true,
            passwordMinLen: 14,
            mfaEnabled: true,
            diskEncrypted: true, // BitLocker
            patchesUpToDate: true,
            auditLogEnabled: true,
            smb1Disabled: true
          },
          'Windows Server 2022': {
            baselineBefore: 50,
            unnecessaryServicesDisabled: true, // Print Spooler off
            firewallEnabled: true,
            standardUserDaily: true, // LAPS + separate admin
            passwordMinLen: 15,
            mfaEnabled: true,
            diskEncrypted: true,
            patchesUpToDate: true,
            auditLogEnabled: true,
            smb1Disabled: true
          },
          'Windows Server 2025': {
            baselineBefore: 52,
            unnecessaryServicesDisabled: true,
            firewallEnabled: true,
            standardUserDaily: true,
            passwordMinLen: 15,
            mfaEnabled: true,
            diskEncrypted: true,
            patchesUpToDate: true,
            auditLogEnabled: true,
            smb1Disabled: true
          },
          'Ubuntu Server': {
            baselineBefore: 48,
            unnecessaryServicesDisabled: true,
            firewallEnabled: true, // UFW
            standardUserDaily: true, // PermitRootLogin no + sudo
            passwordMinLen: 14,
            mfaEnabled: true, // SSH Key + MFA
            diskEncrypted: true, // LUKS
            patchesUpToDate: true, // unattended-upgrades
            auditLogEnabled: true, // auditd + AppArmor
            smb1Disabled: true
          },
          'Debian Linux': {
            baselineBefore: 46,
            unnecessaryServicesDisabled: true,
            firewallEnabled: true, // nftables
            standardUserDaily: true,
            passwordMinLen: 14,
            mfaEnabled: true,
            diskEncrypted: true,
            patchesUpToDate: true,
            auditLogEnabled: true,
            smb1Disabled: true
          }
        }
      },
      // 3. IAM Lab
      iam: {
        abacEnforceWorkHours: true,
        abacRequireCompliantDevice: true,
        approvalWorkflowRequired: true,
        users: [
          { id: 'u-admin', username: 'sys.admin01', role: 'Admin', group: 'SecOps', dept: 'IT', mfa: true, active: true, lastLoginDays: 1, expiresAt: '2027-12-31', extraPrivs: [] },
          { id: 'u-gv01', username: 'gv.toan01', role: 'Teacher', group: 'Teachers', dept: 'Toan', assignedClass: '10A1', mfa: true, active: true, lastLoginDays: 2, expiresAt: '2027-06-30', extraPrivs: [] },
          { id: 'u-hs01', username: 'hs.mau01', role: 'Student', group: 'Students', dept: 'Khoi10', assignedClass: '10A1', mfa: false, active: true, lastLoginDays: 1, expiresAt: '2027-05-31', extraPrivs: [] },
          { id: 'u-old01', username: 'nv.cu_nghiviec', role: 'Staff', group: 'Staff', dept: 'HanhChinh', mfa: false, active: false, lastLoginDays: 120, expiresAt: '2026-01-01', extraPrivs: [] }
        ],
        roles: {
          Admin: ['system:config', 'iam:manage', 'audit:read', 'lesson:read'],
          Teacher: ['lesson:read', 'exam:create', 'grade:read_class', 'grade:write_class'],
          Student: ['lesson:read', 'exam:take', 'grade:read_own'],
          Staff: ['lesson:read', 'doc:internal']
        },
        accessRequests: [
          { id: 'req-01', requester: 'gv.toan01', requestedRole: 'grade:write_class (10A2 tạm thời)', status: 'Pending', reason: 'Dạy thay tuần 12' }
        ]
      },
      // 4. Active Directory Security Lab
      adSec: {
        domain: 'corp.secure-sys.example',
        tierIsolationGpo: true,
        lapsEnabled: true,
        gmsaForServices: true,
        passwordPolicyMinLen: 15,
        lockoutThreshold: 5,
        domainAdmins: ['adm.tier0_01', 'adm.tier0_02'],
        standardAccountsSeparated: true,
        inactiveAccountsDisabled: true,
        signInLogs: [
          { time: '08:15:02', eventId: 4624, account: 'adm.tier0_01', host: 'DC01 (Tier 0)', result: 'Success' },
          { time: '08:42:19', eventId: 4625, account: 'guest', host: 'WS-LAB03 (Tier 2)', result: 'Blocked (Disabled Account)' }
        ]
      },
      // 5. File & Data Security Lab (NTFS + Linux + DLP + Hash)
      fileSec: {
        dlpPreventActive: true,
        files: [
          { id: 'fl-01', name: 'ThongBao_HocTap.pdf', folder: '/Public', classification: 'Public', encrypted: false, ntfsEveryoneRead: true, linuxMode: '0644', sha256: 'e3b0c44298fc1c149afbf4c8996fb924', inheritParent: true },
          { id: 'fl-02', name: 'BangDiem_Khoi10_Mau.xlsx', folder: '/GiaoVu', classification: 'Confidential', encrypted: true, ntfsEveryoneRead: false, linuxMode: '0640', sha256: '9f86d081884c7d659a2feaa0c55ad015', inheritParent: false },
          { id: 'fl-03', name: 'jwt_signing_mock.key', folder: '/Secrets', classification: 'Restricted', encrypted: true, ntfsEveryoneRead: false, linuxMode: '0600', sha256: 'ba7816bf8f01cfea414140de5dae2223', inheritParent: false }
        ]
      },
      // 6. Database Security Lab (100% isolated mock DB!)
      dbSec: {
        dbName: 'edu_security_practice_db',
        tlsRequired: true,
        tdeEncrypted: true,
        auditDdlEnabled: true,
        privateNetworkOnly: true,
        accounts: [
          { name: 'db_dba', role: 'DBA', privileges: ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'ALTER'], grantOption: false, isApp: false },
          { name: 'app_web_svc', role: 'AppService', privileges: ['SELECT', 'INSERT', 'UPDATE'], grantOption: false, isApp: true },
          { name: 'analytics_ro', role: 'ReadOnly', privileges: ['SELECT'], grantOption: false, isApp: true }
        ],
        backups: [
          { id: 'db-bk1', time: '2026-12-17 02:00', mode: 'Full Encrypted', verified: true }
        ],
        auditLogs: [
          { time: '07:55:10', actor: 'db_dba', sql: 'REVOKE ALL ON SCHEMA public FROM PUBLIC;', status: 'OK' }
        ]
      },
      // 7. Supabase Security Lab (Dedicated Special Mock Lab — ZERO real Supabase connection!)
      supabaseSec: {
        projectRef: 'mock-edu-sb-project (100% Giả lập)',
        publicKeyLabel: 'sb_publishable_MOCK_ANON_DEMO_001',
        serverKeyLabel: 'sb_secret_MOCK_SERVICE_ROLE_DEMO_999',
        serviceRoleInFrontend: false, // Critical if true!
        anonWriteRevoked: true,
        edgeFunctionHoldsAiSecrets: true,
        storagePrivateWithRls: true,
        tables: [
          { name: 'lessons', rlsEnabled: true, anonSelect: true, studentSelect: 'all_published', studentWrite: false, teacherWrite: 'own_subject', adminAll: true, hasWithCheck: true },
          { name: 'student_grades', rlsEnabled: true, anonSelect: false, studentSelect: 'own_only', studentWrite: false, teacherWrite: 'assigned_class_only', adminAll: true, hasWithCheck: true },
          { name: 'exam_papers', rlsEnabled: true, anonSelect: false, studentSelect: 'active_exam_only', studentWrite: false, teacherWrite: 'assigned_class_only', adminAll: true, hasWithCheck: true },
          { name: 'profiles', rlsEnabled: true, anonSelect: false, studentSelect: 'own_only', studentWrite: 'own_non_role_cols', teacherWrite: 'own_non_role_cols', adminAll: true, hasWithCheck: true }
        ],
        sampleRecords: [
          { id: 101, studentId: 'hs.mau01', studentName: 'Học sinh Mẫu 01', classId: '10A1', score: 9.2 },
          { id: 102, studentId: 'hs.mau02', studentName: 'Học sinh Mẫu 02', classId: '10A1', score: 8.6 },
          { id: 103, studentId: 'hs.mau03', studentName: 'Học sinh Mẫu 03', classId: '10A2', score: 9.5 }
        ],
        keyRotationCount: 1
      },
      // 8. API Security Lab
      apiSec: {
        httpsOnly: true,
        requireJwtAuth: true,
        verifyJwtSignature: true,
        accessTokenTtlMin: 15,
        rateLimitRpm: 60,
        bolaOwnershipCheck: true,
        secretsOnBackendOnly: true,
        revokedTokens: ['tok_mock_revoked_01']
      },
      // 9. Secret Management Lab
      secretMgmt: {
        gitignoreHasEnv: true,
        gitignoreHasPemKey: true,
        pushProtectionEnabled: true,
        noFrontendSecretEnv: true, // No secret in VITE_ / NEXT_PUBLIC_
        vaultCentralized: true,
        secrets: [
          { id: 'sec-1', name: 'AI_QUIZ_GENERATOR_KEY', type: 'API Key', mockVal: 'MOCK_AI_KEY_DEMO_8821 (Server Vault)', location: 'Backend Secret Manager', status: 'Active & Safe' },
          { id: 'sec-2', name: 'DB_APP_PASSWORD', type: 'Database Password', mockVal: 'MOCK_DB_PASS_DEMO_4410 (Server Vault)', location: 'Backend Secret Manager', status: 'Active & Safe' },
          { id: 'sec-3', name: 'JWT_SIGNING_PRIVATE_KEY', type: 'Private Key', mockVal: 'MOCK_ECDSA_P256_KEY (KMS)', location: 'KMS / HSM', status: 'Active & Safe' }
        ]
      },
      // 10. Web Application Security Lab
      webSec: {
        httpsHsts: true,
        inputAllowlist: true,
        parameterizedSql: true,
        outputEncodingXss: true,
        cspStrict: true,
        csrfProtection: true,
        cookieHttpOnlySecureSameSite: true,
        corsAllowlistOnly: true
      },
      // 11. Cloud Security Lab + Network Firewall
      cloudSec: {
        storageBlockPublicAccess: true,
        dbPrivateSubnetOnly: true,
        encryptionAtRestKms: true,
        controlPlaneAuditLog: true,
        iamLeastPrivilegeNoWildcard: true,
        firewallDefaultDenyInbound: true,
        billingAnomalyAlertEnabled: true,
        monthlyBudgetCapUsd: 100
      },
      // 12. DevSecOps Lab (9 Stages)
      devsecops: {
        s1SecureCodingRules: true,
        s2CodeReviewSast: true,
        s3SecretScanning: true,
        s4DependencyScaSbom: true,
        s5SecurityTestingDast: true,
        s6ReproducibleSignedBuild: true,
        s7ManualApprovalGate: true,
        s8OidcShortLivedDeploy: true,
        s9RuntimeMonitoring: true
      },
      // 13. Backup & Disaster Recovery Lab
      backupDr: {
        rule321Compliant: true,
        fullBackupWeekly: true,
        incrementalHourly: true,
        differentialDaily: true,
        offlineAirGappedCopy: true,
        immutableWormLock: true,
        restoreDrillVerified: true,
        backupIntervalMin: 15,
        standbyTier: 'Warm Standby', // Cold / Warm / Hot
        dataLossSimulated: false
      },
      // 14. Risk Management Lab
      riskMgmt: {
        risks: [
          { id: 'rk-01', asset: 'Cổng Tạo Đề Kiểm Tra AI', threat: 'Lộ API Key nếu đặt ở Frontend', vuln: 'Cấu hình sai vị trí lưu khóa', likelihood: 2, impact: 4, control: 'Chuyển 100% sang Supabase Edge Function + Rate Limit', mitigated: true },
          { id: 'rk-02', asset: 'Bảng Điểm Học Sinh (CSDL)', threat: 'Truy cập chéo hoặc sửa điểm trái phép', vuln: 'Thiếu RLS hoặc cấp quyền quá rộng', likelihood: 1, impact: 5, control: 'Bật RLS USING + WITH CHECK + Audit Log bất biến', mitigated: true },
          { id: 'rk-03', asset: 'Máy Chủ Tài Liệu & CSDL', threat: 'Mã độc tống tiền (Ransomware) xóa sao lưu', vuln: 'Sao lưu nối mạng thường không khóa WORM', likelihood: 1, impact: 5, control: 'Sao lưu 3-2-1 + Immutable WORM + Diễn tập Restore', mitigated: true }
        ]
      },
      // VIII. Project 1: Secure Education Platform (14 Configurable Controls)
      eduPlatform: {
        lessonAccessControl: true,
        examCreationTeacherOnly: true,
        resultViewScoped: true,
        gradeModifyLockedForStudent: true,
        accountMgmtAdminMfa: true,
        dbLeastPrivilege: true,
        rlsStrictPolicies: true,
        apiRateLimitAndBola: true,
        storagePrivateSignedUrl: true,
        apiKeyBackendVaultOnly: true,
        auditLoggingSanitized: true,
        piiProtectionMasking: true,
        backup321Immutable: true,
        aiProxyQuotaAndFilter: true
      },
      // IX. Project 2: Secure Smart School (14 Components on smart-school.example)
      smartSchool: {
        vlanSegmented4Depts: true, // BGH, Hanh chinh, Giao vien, Phong may
        studentMgmtProtected: true,
        gradeSystemLockedAndAudited: true,
        lmsHttpsAndRls: true,
        winServerHardenedBaseline: true,
        dcTier0ProtectedMfaLaps: true,
        dbServerPrivateEncrypted: true,
        fileServerNtfsLeastPriv: true,
        webServerInDmz: true,
        backupServerImmutable321: true,
        firewallDefaultDeny: true,
        incidentPlanReady: true
      },
      activityLog: [
        { time: '08:00:00', actor: 'System', message: 'Khởi tạo môi trường cô lập System Security Lab (100% dữ liệu giả lập an toàn).' }
      ]
    };
  }

  // ---- Evaluators & Auditors ----

  function evaluateHardeningOs(state, osName) {
    const name = osName || state.hardening.selectedOs;
    const p = state.hardening.profiles[name] || state.hardening.profiles['Windows Server 2025'];
    const checks = [
      ['unnecessaryServicesDisabled', 'Vô hiệu hóa dịch vụ không cần thiết'],
      ['firewallEnabled', 'Bật Firewall mặc định chặn chiều vào (Default-Deny Inbound)'],
      ['standardUserDaily', 'Tách tài khoản thường & quản trị (Standard User / Sudo / LAPS)'],
      ['passwordLenOk', 'Chính sách độ dài mật khẩu ≥ 12 ký tự'],
      ['mfaEnabled', 'Bật xác thực đa yếu tố (MFA / SSH Key)'],
      ['diskEncrypted', 'Mã hóa toàn bộ ổ đĩa (BitLocker / LUKS)'],
      ['patchesUpToDate', 'Cập nhật đầy đủ bản vá bảo mật'],
      ['auditLogEnabled', 'Bật ghi nhật ký kiểm toán bảo mật & MAC'],
      ['smb1Disabled', 'Loại bỏ giao thức lỗi thời (SMBv1 / Telnet / NTLMv1)']
    ];
    let passed = 0;
    const details = checks.map(([k, label]) => {
      const ok = k === 'passwordLenOk' ? Number(p.passwordMinLen) >= 12 : !!p[k];
      if (ok) passed++;
      return { key: k, label, ok };
    });
    const afterScore = Math.round((passed / checks.length) * 100);
    return { os: name, beforeScore: p.baselineBefore, afterScore, delta: afterScore - p.baselineBefore, details };
  }

  function evaluateSupabaseSecurity(state) {
    const sb = state.supabaseSec;
    const issues = [];
    const criticals = [];

    if (sb.serviceRoleInFrontend) {
      const msg = 'LỖI CHÍ MẠNG: Khóa đặc quyền `service_role` đang bị đặt ở Frontend — bỏ qua toàn bộ RLS!';
      issues.push(msg);
      criticals.push(msg);
    }
    if (!sb.anonWriteRevoked) issues.push('Vai trò `anon` (chưa đăng nhập) chưa bị REVOKE quyền ghi cấp bảng.');
    if (!sb.edgeFunctionHoldsAiSecrets) issues.push('Khóa API tích hợp ngoài chưa được chuyển hoàn toàn vào Supabase Edge Function Secrets.');
    if (!sb.storagePrivateWithRls) issues.push('Storage Bucket chứa tài liệu/đề kiểm tra chưa bật Private kèm RLS `storage.objects`.');

    sb.tables.forEach(t => {
      if (!t.rlsEnabled) {
        const msg = `Bảng \`public.${t.name}\` ĐANG TẮT RLS — toàn bộ dữ liệu phơi bày qua Data API!`;
        issues.push(msg);
        criticals.push(msg);
      }
      if (!t.hasWithCheck) issues.push(`Bảng \`public.${t.name}\` thiếu điều kiện \`WITH CHECK\` kiểm soát thao tác INSERT/UPDATE.`);
      if (t.name === 'student_grades' && t.studentWrite) {
        const msg = 'Bảng `student_grades` đang cho phép Học sinh tự ý sửa điểm!';
        issues.push(msg);
        criticals.push(msg);
      }
      if (t.name !== 'lessons' && t.anonSelect) {
        issues.push(`Bảng riêng tư \`${t.name}\` đang cho phép người chưa đăng nhập (\`anon\`) xem dữ liệu!`);
      }
    });

    const score = Math.max(0, 100 - criticals.length * 35 - (issues.length - criticals.length) * 12);
    return { ok: issues.length === 0, score, issues, criticals };
  }

  function simulateSupabaseAccess(state, role, tableName, op, recordClassOrOwner) {
    const sb = state.supabaseSec;
    const tbl = sb.tables.find(t => t.name === tableName) || sb.tables[1];
    if (sb.serviceRoleInFrontend) {
      return { allowed: true, dangerous: true, reason: '⚠️ NGUY HIỂM: Frontend đang giữ khóa `service_role` nên bỏ qua mọi RLS và thực thi toàn quyền!' };
    }
    if (!tbl.rlsEnabled) {
      if (role === 'anon' && sb.anonWriteRevoked && op !== 'SELECT') {
        return { allowed: false, dangerous: false, reason: 'Chặn bởi REVOKE quyền ghi của `anon`, nhưng RLS đang TẮT nên `anon` vẫn đọc trộm được toàn bảng!' };
      }
      return { allowed: true, dangerous: true, reason: `⚠️ LỖ HỔNG: Bảng ${tbl.name} đang TẮT RLS — cho phép truy cập trái phép!` };
    }

    if (role === 'anon') {
      const ok = op === 'SELECT' && !!tbl.anonSelect;
      return { allowed: ok, dangerous: ok && tbl.name !== 'lessons', reason: ok ? 'Cho phép khách xem bài học công khai.' : '✅ RLS CHẶN: Người dùng chưa đăng nhập không được xem/sửa dữ liệu riêng tư.' };
    }
    if (role === 'Student') {
      if (op === 'SELECT') {
        if (tbl.studentSelect === 'all_published' || tbl.studentSelect === 'active_exam_only') return { allowed: true, dangerous: false, reason: '✅ RLS CHO PHÉP: Học sinh xem bài học / đề thi đang mở.' };
        const isOwn = recordClassOrOwner === 'own';
        return { allowed: isOwn, dangerous: false, reason: isOwn ? '✅ RLS (`auth.uid() = student_id`): Học sinh xem đúng dữ liệu của chính mình.' : '✅ RLS CHẶN: Học sinh KHÔNG xem được điểm/hồ sơ của học sinh khác!' };
      }
      if (tbl.name === 'student_grades') {
        return tbl.studentWrite
          ? { allowed: true, dangerous: true, reason: '🚨 LỖI PHÂN QUYỀN: Học sinh sửa được điểm số!' }
          : { allowed: false, dangerous: false, reason: '✅ RLS & GRANT CHẶN: Học sinh tuyệt đối không có quyền sửa/xóa điểm số.' };
      }
      if (tbl.name === 'profiles' && op === 'UPDATE') {
        return tbl.hasWithCheck
          ? { allowed: recordClassOrOwner === 'own', dangerous: false, reason: recordClassOrOwner === 'own' ? '✅ Cho phép cập nhật hồ sơ cá nhân (đã khóa cột `role`).' : '✅ RLS CHẶN sửa hồ sơ người khác.' }
          : { allowed: true, dangerous: true, reason: '⚠️ Thiếu WITH CHECK chặn tự nâng cột `role`!' };
      }
      return { allowed: false, dangerous: false, reason: '✅ RLS CHẶN thao tác ghi không thuộc quyền Học sinh.' };
    }
    if (role === 'Teacher') {
      const isAssigned = recordClassOrOwner === 'assigned_class' || recordClassOrOwner === 'own';
      if (tbl.name === 'lessons' && op === 'SELECT') return { allowed: true, dangerous: false, reason: '✅ Giáo viên xem học liệu.' };
      return {
        allowed: isAssigned,
        dangerous: false,
        reason: isAssigned ? '✅ RLS CHO PHÉP: Giáo viên thao tác đúng lớp được phân công phụ trách.' : '✅ RLS CHẶN: Giáo viên không sửa được bảng điểm của lớp không được phân công!'
      };
    }
    // Admin
    return { allowed: true, dangerous: false, reason: '✅ Admin thao tác theo quyền quản trị được cấp và được ghi vào Audit Log.' };
  }

  // VII. 100-Point Security Assessment Center (20 Criteria × 5 Points + Critical Blocker Detection!)
  function evaluateAssessment100(state) {
    const hardEval = evaluateHardeningOs(state);
    const sbEval = evaluateSupabaseSecurity(state);

    const dormantActive = state.iam.users.some(u => u.active && u.lastLoginDays > 90);
    const overPrivUser = state.iam.users.some(u => u.role === 'Student' && (u.extraPrivs || []).includes('grade:write_class'));
    const adminNoMfa = state.iam.users.some(u => u.role === 'Admin' && u.active && !u.mfa);
    const appSuperuser = state.dbSec.accounts.some(a => a.isApp && (a.privileges.includes('DROP') || a.privileges.includes('ALTER') || a.grantOption));
    const publicSensitiveFile = state.fileSec.files.some(f => (f.classification === 'Confidential' || f.classification === 'Restricted') && (f.ntfsEveryoneRead || f.linuxMode.endsWith('7') || f.linuxMode.endsWith('4')));
    const devsecCount = Object.values(state.devsecops).filter(Boolean).length;

    const scoresMap = {
      c01: (state.dbSec.privateNetworkOnly ? 2 : 0) + (state.smartSchool.webServerInDmz ? 2 : 0) + (state.apiSec.secretsOnBackendOnly ? 1 : 0),
      c02: state.assets.length >= 5 && state.assets.every(a => a.owner && a.classLevel) ? 5 : 3,
      c03: (!dormantActive ? 3 : 0) + (state.adSec.inactiveAccountsDisabled ? 2 : 0),
      c04: (state.adSec.passwordPolicyMinLen >= 12 ? 3 : 1) + (state.adSec.lockoutThreshold <= 10 ? 2 : 0),
      c05: (!adminNoMfa ? 3 : 0) + (hardEval.details.find(d => d.key === 'mfaEnabled').ok ? 2 : 0),
      c06: (!overPrivUser ? 2 : 0) + (state.iam.abacEnforceWorkHours ? 1 : 0) + (sbEval.criticals.length === 0 ? 2 : 0),
      c07: Math.round((hardEval.afterScore / 100) * 5),
      c08: (state.adSec.tierIsolationGpo ? 2 : 0) + (state.adSec.lapsEnabled ? 2 : 0) + (state.adSec.gmsaForServices ? 1 : 0),
      c09: (state.cloudSec.firewallDefaultDenyInbound ? 3 : 0) + (state.smartSchool.vlanSegmented4Depts ? 2 : 0),
      c10: (!appSuperuser ? 2 : 0) + (state.dbSec.tlsRequired ? 1 : 0) + (sbEval.ok ? 2 : (sbEval.criticals.length === 0 ? 1 : 0)),
      c11: Math.round((Object.values(state.webSec).filter(Boolean).length / 8) * 5),
      c12: (state.apiSec.httpsOnly ? 1 : 0) + (state.apiSec.verifyJwtSignature ? 1 : 0) + (state.apiSec.bolaOwnershipCheck ? 2 : 0) + (state.apiSec.rateLimitRpm > 0 && state.apiSec.rateLimitRpm <= 120 ? 1 : 0),
      c13: (!state.supabaseSec.serviceRoleInFrontend && state.secretMgmt.noFrontendSecretEnv ? 3 : 0) + (state.secretMgmt.gitignoreHasEnv && state.secretMgmt.pushProtectionEnabled ? 2 : 0),
      c14: (state.dbSec.tdeEncrypted ? 2 : 0) + (state.cloudSec.encryptionAtRestKms ? 2 : 0) + (!publicSensitiveFile ? 1 : 0),
      c15: (state.cloudSec.storageBlockPublicAccess ? 2 : 0) + (state.cloudSec.iamLeastPrivilegeNoWildcard ? 2 : 0) + (state.cloudSec.billingAnomalyAlertEnabled ? 1 : 0),
      c16: (state.assets.every(a => a.patched) ? 3 : 1) + (devsecCount >= 7 ? 2 : 1),
      c17: (state.dbSec.auditDdlEnabled ? 2 : 0) + (state.cloudSec.controlPlaneAuditLog ? 2 : 0) + (state.eduPlatform.auditLoggingSanitized ? 1 : 0),
      c18: (state.backupDr.rule321Compliant ? 2 : 0) + (state.backupDr.immutableWormLock ? 2 : 0) + (state.backupDr.restoreDrillVerified ? 1 : 0),
      c19: (state.fileSec.dlpPreventActive ? 2 : 0) + (state.eduPlatform.piiProtectionMasking ? 2 : 0) + (state.eduPlatform.aiProxyQuotaAndFilter ? 1 : 0),
      c20: state.riskMgmt.risks.every(r => r.mitigated) ? 5 : 2
    };

    const criteria = ASSESSMENT_20_GROUPS.map(g => {
      const score = Math.max(0, Math.min(5, Number(scoresMap[g.id] || 0)));
      return { ...g, score, passed: score >= 4 };
    });

    const total = criteria.reduce((s, c) => s + c.score, 0);

    // Explicit Critical Blockers — MUST NEVER be masked by high total score!
    const criticalWarnings = [];
    if (state.supabaseSec.serviceRoleInFrontend || !state.secretMgmt.noFrontendSecretEnv || !state.apiSec.secretsOnBackendOnly) {
      criticalWarnings.push('CRITICAL BLOCKER: Phát hiện khóa đặc quyền máy chủ (`service_role` / API Key bí mật) bị phơi bày ở Frontend!');
    }
    if (state.supabaseSec.tables.some(t => !t.rlsEnabled)) {
      criticalWarnings.push('CRITICAL BLOCKER: Có bảng dữ liệu tiếp xúc Data API đang TẮT Row Level Security (RLS)!');
    }
    if (adminNoMfa) {
      criticalWarnings.push('CRITICAL BLOCKER: Tài khoản Quản trị viên (Admin) đang hoạt động nhưng CHƯA bật MFA!');
    }
    if (!state.backupDr.rule321Compliant || !state.backupDr.immutableWormLock) {
      criticalWarnings.push('CRITICAL BLOCKER: Hệ thống thiếu sao lưu chuẩn 3-2-1 hoặc chưa bật khóa bất biến (Immutable WORM) chống Ransomware!');
    }
    if (!state.cloudSec.storageBlockPublicAccess) {
      criticalWarnings.push('CRITICAL BLOCKER: Cloud Storage Bucket đang tắt Block Public Access — nguy cơ lộ dữ liệu diện rộng!');
    }
    if (overPrivUser || !state.eduPlatform.gradeModifyLockedForStudent) {
      criticalWarnings.push('CRITICAL BLOCKER: Học sinh đang bị cấp nhầm quyền chỉnh sửa điểm số!');
    }

    let stars = 1, rankLabel = '1 sao – Rủi ro cao';
    if (total >= 95) { stars = 5; rankLabel = '5 sao – Xuất sắc'; }
    else if (total >= 85) { stars = 4; rankLabel = '4 sao – Tốt'; }
    else if (total >= 70) { stars = 3; rankLabel = '3 sao – Khá'; }
    else if (total >= 50) { stars = 2; rankLabel = '2 sao – Cần cải thiện'; }

    const failedCriteria = criteria.filter(c => c.score < 5);

    return {
      total,
      maxTotal: 100,
      stars,
      rankLabel,
      hasCriticalBlocker: criticalWarnings.length > 0,
      criticalWarnings,
      criteria,
      failedCriteria,
      disclaimer: 'Lưu ý: Đây là thang đánh giá học tập nội bộ trên môi trường giả lập của Học viện CodeHub, không phải chứng nhận kiểm định bảo mật chính thức cho hệ thống thực tế.'
    };
  }

  function evaluateEduPlatformProject(state) {
    const e = state.eduPlatform;
    const labels = [
      ['lessonAccessControl', '1. Kiểm soát quyền truy cập bài học theo trạng thái xuất bản'],
      ['examCreationTeacherOnly', '2. Giới hạn quyền tạo đề kiểm tra chỉ cho Giáo viên & Admin'],
      ['resultViewScoped', '3. Phân quyền xem kết quả thi (Học sinh chỉ xem bài của chính mình)'],
      ['gradeModifyLockedForStudent', '4. Khóa tuyệt đối quyền sửa điểm đối với Học sinh'],
      ['accountMgmtAdminMfa', '5. Quản lý tài khoản yêu cầu quyền Admin kèm MFA'],
      ['dbLeastPrivilege', '6. Tài khoản CSDL ứng dụng tuân thủ Đặc quyền tối thiểu'],
      ['rlsStrictPolicies', '7. Bật Row Level Security (USING + WITH CHECK) trên mọi bảng'],
      ['apiRateLimitAndBola', '8. Bảo mật REST API (Rate Limiting + Chống lỗi BOLA)'],
      ['storagePrivateSignedUrl', '9. Bảo mật Storage (Private Bucket + Pre-signed URL ngắn hạn)'],
      ['apiKeyBackendVaultOnly', '10. Bảo vệ 100% API Key nhạy cảm ở phía máy chủ'],
      ['auditLoggingSanitized', '11. Ghi nhật ký truy cập & thay đổi điểm (đã lọc bỏ mật khẩu/Token)'],
      ['piiProtectionMasking', '12. Bảo vệ dữ liệu cá nhân (Data Minimization & Masking PII)'],
      ['backup321Immutable', '13. Sao lưu 3-2-1 bất biến & kiểm thử phục hồi'],
      ['aiProxyQuotaAndFilter', '14. Bảo mật hệ thống AI tạo câu hỏi qua Edge Function + Quota + Output Filter']
    ];
    const items = labels.map(([k, title]) => ({ key: k, title, ok: !!e[k] }));
    const passed = items.filter(i => i.ok).length;
    return { score: Math.round((passed / items.length) * 100), passed, total: items.length, items };
  }

  function evaluateSmartSchoolProject(state) {
    const s = state.smartSchool;
    const labels = [
      ['vlanSegmented4Depts', '1. Tách biệt VLAN giữa BGH, Hành chính, Giáo viên và Phòng máy tính học sinh'],
      ['studentMgmtProtected', '2. Bảo vệ phân hệ Quản lý học sinh & dữ liệu cá nhân (PII giả lập)'],
      ['gradeSystemLockedAndAudited', '3. Bảo vệ Hệ thống quản lý điểm theo lớp phụ trách kèm Audit Log'],
      ['lmsHttpsAndRls', '4. Hệ thống học tập trực tuyến bật HTTPS/HSTS & RLS cấp bản ghi'],
      ['winServerHardenedBaseline', '5. Máy chủ Windows Server áp dụng chuẩn Security Baseline'],
      ['dcTier0ProtectedMfaLaps', '6. Domain Controller cô lập Tier 0 + MFA + Windows LAPS'],
      ['dbServerPrivateEncrypted', '7. Database Server đặt trong Private VLAN + mã hóa TDE'],
      ['fileServerNtfsLeastPriv', '8. File Server phân quyền NTFS chặt, tắt kế thừa Everyone'],
      ['webServerInDmz', '9. Web Server đặt tại vùng đệm DMZ tách khỏi LAN nội bộ'],
      ['backupServerImmutable321', '10. Backup Server lưu trữ 3-2-1 bất biến (Immutable WORM)'],
      ['firewallDefaultDeny', '11. Firewall biên và nội bộ thực thi Default-Deny Inbound'],
      ['incidentPlanReady', '12. Sẵn sàng Kế hoạch ứng phó sự cố & đánh giá rủi ro toàn trường']
    ];
    const items = labels.map(([k, title]) => ({ key: k, title, ok: !!s[k] }));
    const passed = items.filter(i => i.ok).length;
    return { score: Math.round((passed / items.length) * 100), passed, total: items.length, items };
  }

  // ---- Reactive State Manager + Undo/Redo + IndexedDB ----
  const DB_NAME = 'codehub_iss_lab_v1';
  const STORE_NAME = 'projects';
  const listeners = new Set();
  let state = createInitialState();
  const undoStack = [];
  const redoStack = [];
  const MAX_HISTORY = 40;

  function notify(tag) {
    listeners.forEach(fn => { try { fn(state, tag || 'update'); } catch (e) {} });
    saveToIndexedDB();
  }

  function pushUndo() {
    undoStack.push(deepClone(state));
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack.length = 0;
  }

  function mutate(actor, message, fn) {
    pushUndo();
    const res = fn(state);
    if (message) {
      state.activityLog.unshift({ time: nowTime(), actor: actor || 'SecAdmin', message });
      if (state.activityLog.length > 100) state.activityLog.pop();
    }
    notify('mutate');
    return res;
  }

  function undo() {
    if (!undoStack.length) return false;
    redoStack.push(deepClone(state));
    state = undoStack.pop();
    notify('undo');
    return true;
  }

  function redo() {
    if (!redoStack.length) return false;
    undoStack.push(deepClone(state));
    state = redoStack.pop();
    notify('redo');
    return true;
  }

  function resetToInitial() {
    pushUndo();
    state = createInitialState();
    notify('reset');
    return state;
  }

  function exportJson() {
    return JSON.stringify({
      format: 'codehub-system-security-lab',
      version: 1,
      exportedAt: new Date().toISOString(),
      assessment: evaluateAssessment100(state),
      state
    }, null, 2);
  }

  function importJson(jsonText) {
    try {
      const parsed = JSON.parse(jsonText);
      const next = parsed && parsed.state ? parsed.state : parsed;
      if (!next || !next.hardening || !next.supabaseSec || !next.iam || !next.backupDr) {
        return { ok: false, error: 'Tệp JSON không đúng cấu trúc dự án System Security Lab.' };
      }
      pushUndo();
      state = next;
      notify('import');
      return { ok: true };
    } catch (e) {
      return { ok: false, error: 'Không thể đọc tệp JSON: ' + e.message };
    }
  }

  function exportAssessmentCsv() {
    const ev = evaluateAssessment100(state);
    const rows = [['Ma_Tieu_Chi', 'Nhom_Tieu_Chi', 'Diem', 'Toi_Da', 'Trang_Thai']];
    ev.criteria.forEach(c => {
      rows.push([c.id, `"${c.name.replace(/"/g, '""')}"`, String(c.score), String(c.max), c.passed ? 'DAT' : 'CAN_CAI_THIEN']);
    });
    rows.push(['TOTAL', `"Tong diem (${ev.rankLabel})"`, String(ev.total), '100', ev.hasCriticalBlocker ? 'CO_LOI_CRITICAL' : 'AN_TOAN']);
    return rows.map(r => r.join(',')).join('\n');
  }

  function openDb(cb) {
    if (typeof indexedDB === 'undefined') return cb(null);
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) req.result.createObjectStore(STORE_NAME);
      };
      req.onsuccess = () => cb(req.result);
      req.onerror = () => cb(null);
    } catch (e) { cb(null); }
  }

  function saveToIndexedDB() {
    openDb(db => {
      if (!db) return;
      try { db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(deepClone(state), 'current'); } catch (e) {}
    });
  }

  function loadFromIndexedDB(cb) {
    openDb(db => {
      if (!db) return cb && cb(false);
      try {
        const req = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get('current');
        req.onsuccess = () => {
          if (req.result && req.result.hardening && req.result.supabaseSec) {
            state = req.result;
            notify('loaded');
            cb && cb(true);
          } else cb && cb(false);
        };
        req.onerror = () => cb && cb(false);
      } catch (e) { cb && cb(false); }
    });
  }

  global.IssLabState = {
    ASSESSMENT_20_GROUPS,
    createInitialState,
    getState: () => state,
    mutate,
    undo,
    redo,
    canUndo: () => undoStack.length > 0,
    canRedo: () => redoStack.length > 0,
    resetToInitial,
    exportJson,
    importJson,
    exportAssessmentCsv,
    loadFromIndexedDB,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    evaluateHardeningOs: (os) => evaluateHardeningOs(state, os),
    evaluateHardeningOsOn: evaluateHardeningOs,
    evaluateSupabaseSecurity: () => evaluateSupabaseSecurity(state),
    evaluateSupabaseSecurityOn: evaluateSupabaseSecurity,
    simulateSupabaseAccess: (role, tbl, op, scope) => simulateSupabaseAccess(state, role, tbl, op, scope),
    evaluateAssessment100: () => evaluateAssessment100(state),
    evaluateAssessment100On: evaluateAssessment100,
    evaluateEduPlatformProject: () => evaluateEduPlatformProject(state),
    evaluateSmartSchoolProject: () => evaluateSmartSchoolProject(state)
  };
})(typeof window !== 'undefined' ? window : globalThis);
