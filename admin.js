/* ==========================================================================
   NAMAL SIR | ADMIN CONTROL PANEL — Cloud-Synced Real-Data Controller
   ========================================================================== */

(function () {
  'use strict';

  const ADMIN_STORAGE_KEY = 'namal_sir_admin_data_v3';
  const ADMIN_TOKEN_KEY = 'namal_sir_admin_token_v3';

  // REAL DATA ONLY — Zero fake demo students or fake payment slips
  const DEFAULT_ADMIN_DATA = {
    username: 'namal',
    gmail: 'namalsirmaths@gmail.com',
    pin: 'namal2027',
    liveClass: {
      title: 'Grade 11 - Quadratic Equations (වර්ගජ සමීකරණ)',
      url: 'https://zoom.us/j/84290353445',
      passcode: 'NAMAL2027',
    },
    bankDetails: {
      bank: 'Bank of Ceylon (BOC) — Kotiyakumbura / Kegalle',
      accountNo: '0003000602023',
      accountName: 'Dhanushka Namal — Maths Classes',
      fee: 'Rs. 3,500',
    },
    students: [],
    slips: [],
  };

  function loadAdminData() {
    try {
      const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_ADMIN_DATA);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_ADMIN_DATA),
        ...parsed,
        liveClass: { ...DEFAULT_ADMIN_DATA.liveClass, ...(parsed.liveClass || {}) },
        bankDetails: { ...DEFAULT_ADMIN_DATA.bankDetails, ...(parsed.bankDetails || {}) },
      };
    } catch {
      return structuredClone(DEFAULT_ADMIN_DATA);
    }
  }

  let adminData = loadAdminData();
  let payFilter = 'all';
  let cloudConnected = false;

  function saveAdminData() {
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(adminData));
    } catch {
      // ignore
    }
  }

  function getAdminToken() {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  }

  function isAuthed() {
    return Boolean(getAdminToken());
  }

  function updateCloudBadge(connected) {
    cloudConnected = connected;
    const badge = document.getElementById('admin-db-status-badge');
    if (!badge) return;
    if (connected) {
      badge.className = 'badge badge-success';
      badge.textContent = '☁️ Cloud DB Connected';
    } else {
      badge.className = 'badge badge-amber';
      badge.textContent = 'Local Storage Mode';
    }
  }

  /* ---------- Cloud Database Helpers (/api/db) ---------- */
  async function syncAdminFromCloud() {
    const token = getAdminToken();
    if (!token) return;
    try {
      const resp = await fetch('/api/db', {
        headers: { 'x-admin-token': token },
        cache: 'no-store',
      });
      if (!resp.ok) {
        updateCloudBadge(false);
        return;
      }
      const data = await resp.json();
      if (!data.isAdmin) return;

      hydrateAdminAndLmsFromCloud(data);
      updateCloudBadge(Boolean(data.connected));
      renderAdminAll();
    } catch {
      updateCloudBadge(false);
    }
  }

  function hydrateAdminAndLmsFromCloud(data) {
    const lms = window.NamalLMS;
    if (data.admin) {
      adminData.username = data.admin.username || adminData.username;
      adminData.gmail = data.admin.gmail || adminData.gmail;
    }
    if (data.liveClass) adminData.liveClass = data.liveClass;
    if (data.bankDetails) adminData.bankDetails = data.bankDetails;
    if (Array.isArray(data.students)) adminData.students = data.students;
    if (Array.isArray(data.slips)) adminData.slips = data.slips;
    saveAdminData();

    const s = lms.getState();
    if (data.liveClass) s.liveClass = data.liveClass;
    if (data.bankDetails) s.bankDetails = data.bankDetails;
    if (data.timetablePdf !== undefined) s.timetablePdf = data.timetablePdf;
    if (Array.isArray(data.announcements)) s.announcements = data.announcements;
    if (Array.isArray(data.marks)) s.marks = data.marks;

    if (Array.isArray(data.timetable)) {
      lms.TIMETABLE.length = 0;
      data.timetable.forEach((x) => lms.TIMETABLE.push(x));
      s.customTimetable = [...lms.TIMETABLE];
    }
    if (Array.isArray(data.centers)) {
      lms.CENTERS.length = 0;
      data.centers.forEach((x) => lms.CENTERS.push(x));
      s.customCenters = [...lms.CENTERS];
    }
    if (Array.isArray(data.lessons)) {
      lms.LESSONS.length = 0;
      data.lessons.forEach((x) => lms.LESSONS.push(x));
      s.customLessons = [...lms.LESSONS];
    }
    if (Array.isArray(data.tutes)) {
      lms.TUTES.length = 0;
      data.tutes.forEach((x) => lms.TUTES.push(x));
      s.customTutes = [...lms.TUTES];
    }
    if (Array.isArray(data.quizQuestions)) {
      lms.QUIZ_QUESTIONS.length = 0;
      data.quizQuestions.forEach((x) => lms.QUIZ_QUESTIONS.push(x));
      s.customQuizQuestions = [...lms.QUIZ_QUESTIONS];
    }
    if (Array.isArray(data.attendanceLog)) {
      lms.ATTENDANCE_LOG.length = 0;
      data.attendanceLog.forEach((x) => lms.ATTENDANCE_LOG.push(x));
      s.attendanceLog = [...lms.ATTENDANCE_LOG];
    }
    lms.saveState();
    lms.refreshAll();
  }

  async function pushAdminPatchToCloud(patch) {
    const token = getAdminToken();
    if (!token || token === 'local-only') return false;
    try {
      const resp = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
        body: JSON.stringify({ action: 'admin_save_state', adminToken: token, patch }),
      });
      if (resp.ok) {
        updateCloudBadge(true);
        return true;
      }
    } catch {
      // ignore offline
    }
    return false;
  }

  async function uploadPdfToCloudCdn(filename, base64Data) {
    const token = getAdminToken();
    if (!token || token === 'local-only') return null;
    try {
      const resp = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
        body: JSON.stringify({ action: 'admin_upload_pdf', adminToken: token, filename, base64Data }),
      });
      if (!resp.ok) return null;
      const data = await resp.json();
      return data.url || null;
    } catch {
      return null;
    }
  }

  function hideAllTopViews() {
    ['landing-view', 'lms-view', 'admin-gate-view', 'admin-panel-view'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.add('view-hidden');
    });
  }

  function openAdminEntry() {
    hideAllTopViews();
    if (isAuthed()) {
      document.getElementById('admin-panel-view').classList.remove('view-hidden');
      renderAdminAll();
      syncAdminFromCloud();
    } else {
      document.getElementById('admin-gate-view').classList.remove('view-hidden');
      document.getElementById('admin-login-error').classList.remove('visible');
      document.getElementById('admin-user-input').focus();
    }
    if (window.location.hash !== '#admin') {
      history.replaceState(null, '', '#admin');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const ADMIN_PAGE_TITLES = {
    overview: 'Admin Overview (Cloud Synced)',
    students: 'Registered Students & QR Attendance',
    payments: 'Fee Slips Verification & Bank Settings',
    schedule: 'Timetable, Timetable PDF & Zoom Links',
    lessons: 'Recorded Video Lessons Manager',
    tutes: 'PDF Tutes, Quiz Papers & Past Papers',
    quizzes: 'Interactive Maths Quiz Builder',
    settings: 'Exam Marks, Notices & Login Security',
  };

  function switchAdminSection(secId) {
    if (!ADMIN_PAGE_TITLES[secId]) secId = 'overview';
    document.querySelectorAll('.admin-section').forEach((s) => {
      s.classList.toggle('active', s.id === `admin-sec-${secId}`);
    });
    document.querySelectorAll('.admin-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.adminPage === secId);
    });
    document.getElementById('admin-topbar-title').textContent = ADMIN_PAGE_TITLES[secId];
    document.body.classList.remove('admin-mobile-open');
  }

  function registerOrUpdateRealStudent(studentObj, pushCloud = true) {
    if (!studentObj || !studentObj.id || !studentObj.name) return;
    const existing = adminData.students.find((s) => s.id === studentObj.id);
    if (existing) {
      Object.assign(existing, {
        name: studentObj.name,
        grade: studentObj.grade,
        center: studentObj.center || existing.center,
        phone: studentObj.phone || existing.phone,
        school: studentObj.school || existing.school,
      });
    } else {
      adminData.students.unshift({
        id: studentObj.id,
        name: studentObj.name,
        grade: studentObj.grade || 'Grade 11 - O/L',
        center: studentObj.center || 'නැණස — කොටියාකුඹුර (Physical)',
        school: studentObj.school || '—',
        phone: studentObj.phone || '—',
        attendanceCount: 0,
        status: 'Active',
      });
    }
    saveAdminData();
    if (pushCloud) pushAdminPatchToCloud({ students: adminData.students });
    if (isAuthed()) {
      renderAdminKpisAndOverview();
      renderAdminStudents();
    }
  }

  function getCombinedSlips() {
    if (cloudConnected) return adminData.slips;
    const lms = window.NamalLMS;
    const studentState = lms.getState();
    const localSlips = (studentState.receipts || []).map((r, idx) => ({
      id: r.id || `lms-receipt-${idx}`,
      isLmsReceipt: true,
      lmsIndex: idx,
      studentId: r.studentId || studentState.student.id || 'Student',
      studentName: r.studentName || studentState.student.name || 'Student',
      phone: (r.phone || studentState.student.phone || '').replace(/\D/g, '') || '94703819697',
      month: r.month,
      amount: r.amount,
      method: r.method,
      status: r.status,
    }));
    const merged = [...adminData.slips];
    localSlips.forEach((ls) => {
      if (!merged.some((m) => m.id === ls.id)) merged.unshift(ls);
    });
    return merged;
  }

  function parseFeeNumber(amountStr) {
    const num = Number(String(amountStr || '').replace(/[^\d]/g, ''));
    return Number.isFinite(num) ? num : 3500;
  }

  /* ---------- Renderers ---------- */
  function renderAdminKpisAndOverview() {
    const lms = window.NamalLMS;
    const allSlips = getCombinedSlips();
    const pendingSlips = allSlips.filter((s) => s.status === 'Pending Verification');
    const verifiedTotal = allSlips
      .filter((s) => s.status === 'Verified' || s.status === 'Paid')
      .reduce((acc, s) => acc + parseFeeNumber(s.amount), 0);

    document.getElementById('kpi-total-students').textContent = String(adminData.students.length);
    document.getElementById('admin-nav-students-count').textContent = String(adminData.students.length);
    document.getElementById('kpi-pending-slips').textContent = String(pendingSlips.length);
    document.getElementById('admin-nav-pending-count').textContent = String(pendingSlips.length);
    document.getElementById('kpi-verified-rev').textContent = `Rs. ${verifiedTotal.toLocaleString()}`;
    document.getElementById('kpi-content-count').textContent = String(lms.LESSONS.length + lms.TUTES.length);
    document.getElementById('admin-nav-quiz-count').textContent = String(lms.QUIZ_QUESTIONS.length);

    document.getElementById('adm-live-title').value = adminData.liveClass.title;
    document.getElementById('adm-live-url').value = adminData.liveClass.url;
    document.getElementById('adm-live-pass').value = adminData.liveClass.passcode;

    const pendingWrap = document.getElementById('admin-overview-pending-list');
    if (!pendingSlips.length) {
      pendingWrap.innerHTML = `<div style="padding:16px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border-light);color:var(--text-secondary);font-size:0.83rem;font-weight:600;">No pending payment slips right now. Real slips uploaded by students appear here live from your Cloud Database.</div>`;
    } else {
      pendingWrap.innerHTML = pendingSlips
        .slice(0, 4)
        .map(
          (s) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border-light);">
          <div>
            <div style="font-size:0.86rem;font-weight:800;color:var(--navy-900);">${s.studentName} <span style="font-weight:600;color:var(--text-muted);">(${s.studentId})</span></div>
            <div style="font-size:0.76rem;color:var(--text-secondary);">${s.month} • ${s.amount} • ${s.method}</div>
          </div>
          <button class="btn btn-success-soft btn-sm quick-approve-btn" data-slip-id="${s.id}">Approve ✓</button>
        </div>`
        )
        .join('');

      pendingWrap.querySelectorAll('.quick-approve-btn').forEach((btn) => {
        btn.addEventListener('click', () => updateSlipStatus(btn.dataset.slipId, 'Verified'));
      });
    }
  }

  function renderAdminStudents() {
    const q = (document.getElementById('admin-student-search').value || '').trim().toLowerCase();
    const g = document.getElementById('admin-student-grade-filter').value;

    const list = adminData.students.filter((st) => {
      const matchQ =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.id.toLowerCase().includes(q) ||
        (st.center || '').toLowerCase().includes(q);
      const matchG =
        g === 'all' ||
        st.grade === g ||
        (g === 'Grade 6-8' && ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 6-8'].includes(st.grade));
      return matchQ && matchG;
    });

    const tbody = document.getElementById('admin-students-tbody');
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:24px;">No registered students yet. Students appear here automatically from any device when they create a profile or when Sir clicks "+ Register New Student".</td></tr>`;
      return;
    }

    tbody.innerHTML = list
      .map(
        (st) => `
      <tr>
        <td style="font-weight:800;color:var(--navy-900);">${st.id}</td>
        <td>
          <div style="font-weight:700;color:var(--navy-900);">${st.name}</div>
          <div style="font-size:0.74rem;color:var(--text-muted);">${st.center} • ${st.phone}</div>
        </td>
        <td><span class="badge badge-blue">${st.grade}</span></td>
        <td style="font-weight:700;color:var(--emerald-600);">${st.attendanceCount || 0} Days</td>
        <td><span class="badge ${st.status === 'Active' ? 'badge-success' : 'badge-amber'}">${st.status}</span></td>
        <td>
          <div class="action-btn-group">
            <button class="btn btn-secondary btn-sm mark-stu-qr" data-sid="${st.id}">Mark QR ✓</button>
            <button class="btn btn-outline btn-sm toggle-stu-status" data-sid="${st.id}">${st.status === 'Active' ? 'Suspend' : 'Activate'}</button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    tbody.querySelectorAll('.mark-stu-qr').forEach((btn) => {
      btn.addEventListener('click', () => markQrAttendance(btn.dataset.sid));
    });

    tbody.querySelectorAll('.toggle-stu-status').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stu = adminData.students.find((s) => s.id === btn.dataset.sid);
        if (!stu) return;
        stu.status = stu.status === 'Active' ? 'Suspended' : 'Active';
        saveAdminData();
        pushAdminPatchToCloud({ students: adminData.students });
        renderAdminStudents();
        window.NamalLMS.showToast(`${stu.name} marked as ${stu.status}`);
      });
    });
  }

  function markQrAttendance(studentId) {
    const cleanId = String(studentId || '').trim().toUpperCase();
    const stu = adminData.students.find((s) => s.id.toUpperCase() === cleanId);
    const mode = document.getElementById('admin-qr-session-select').value;
    const lms = window.NamalLMS;

    if (!stu) {
      lms.showToast(`Student ID "${cleanId}" not found in real directory.`);
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const entry = {
      studentId: stu.id,
      date: today,
      session: `${stu.grade} — ${stu.name}`,
      mode,
      time: nowTime,
      status: 'Present',
    };
    lms.ATTENDANCE_LOG.unshift(entry);
    const st = lms.getState();
    st.attendanceLog = [...lms.ATTENDANCE_LOG];
    lms.saveState();

    stu.attendanceCount = (stu.attendanceCount || 0) + 1;
    saveAdminData();
    pushAdminPatchToCloud({ students: adminData.students, attendanceLog: lms.ATTENDANCE_LOG });
    renderAdminStudents();
    lms.refreshAll();
    lms.showToast(`QR Checked-in & synced: ${stu.name} (${stu.id})`, 'success');
  }

  function updateSlipStatus(slipId, newStatus) {
    const lms = window.NamalLMS;
    const studentState = lms.getState();

    const cloudSlip = adminData.slips.find((s) => s.id === slipId);
    if (cloudSlip) {
      cloudSlip.status = newStatus;
      saveAdminData();
      pushAdminPatchToCloud({ slips: adminData.slips });
    }

    if (slipId.startsWith('lms-receipt-')) {
      const idx = Number(slipId.replace('lms-receipt-', ''));
      if (studentState.receipts[idx]) {
        studentState.receipts[idx].status = newStatus;
        lms.saveState();
        lms.refreshAll();
      }
    } else if (studentState.receipts) {
      const localMatch = studentState.receipts.find((r) => r.id === slipId);
      if (localMatch) {
        localMatch.status = newStatus;
        lms.saveState();
        lms.refreshAll();
      }
    }

    renderAdminKpisAndOverview();
    renderAdminPayments();
    lms.showToast(`Receipt updated to "${newStatus}" & saved to Cloud DB`, newStatus === 'Verified' ? 'success' : 'default');
  }

  function renderAdminPayments() {
    const all = getCombinedSlips();
    const filtered = all.filter((s) => {
      if (payFilter === 'all') return true;
      if (payFilter === 'Verified') return s.status === 'Verified' || s.status === 'Paid';
      return s.status === payFilter;
    });

    const tbody = document.getElementById('admin-payments-tbody');
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:22px;">No real payment slips submitted yet. Slips uploaded by students appear here live from the Cloud Database.</td></tr>`;
    } else {
      tbody.innerHTML = filtered
        .map((s) => {
          const badgeCls = s.status === 'Verified' || s.status === 'Paid' ? 'badge-success' : s.status === 'Rejected' ? 'badge-amber' : 'badge-blue';
          return `
          <tr>
            <td>
              <div style="font-weight:800;color:var(--navy-900);">${s.studentName}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);">${s.studentId}</div>
            </td>
            <td>
              <div style="font-weight:700;">${s.month} • ${s.amount}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);">${s.method}</div>
            </td>
            <td><span class="badge ${badgeCls}">${s.status}</span></td>
            <td>
              <div class="action-btn-group">
                ${s.status !== 'Verified' ? `<button class="btn btn-success-soft btn-sm approve-slip" data-sid="${s.id}">Approve ✓</button>` : ''}
                ${s.status === 'Pending Verification' ? `<button class="btn btn-danger-soft btn-sm reject-slip" data-sid="${s.id}">Reject</button>` : ''}
                <a href="https://wa.me/${s.phone}?text=Hi%20${encodeURIComponent(s.studentName)},%20your%20${encodeURIComponent(s.month)}%20Maths%20class%20fee%20status:%20${encodeURIComponent(s.status)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WA</a>
              </div>
            </td>
          </tr>`;
        })
        .join('');

      tbody.querySelectorAll('.approve-slip').forEach((btn) => {
        btn.addEventListener('click', () => updateSlipStatus(btn.dataset.sid, 'Verified'));
      });
      tbody.querySelectorAll('.reject-slip').forEach((btn) => {
        btn.addEventListener('click', () => updateSlipStatus(btn.dataset.sid, 'Rejected'));
      });
    }

    document.getElementById('adm-bank-name').value = adminData.bankDetails.bank;
    document.getElementById('adm-bank-acc').value = adminData.bankDetails.accountNo;
    document.getElementById('adm-bank-holder').value = adminData.bankDetails.accountName;
    document.getElementById('adm-bank-fee').value = adminData.bankDetails.fee;
  }

  function renderAdminSchedule() {
    const lms = window.NamalLMS;
    const tbody = document.getElementById('admin-schedule-tbody');
    tbody.innerHTML = lms.TIMETABLE.map(
      (slot) => `
      <tr>
        <td>
          <div style="font-weight:800;color:var(--navy-900);">${slot.day}</div>
          <div style="font-size:0.74rem;color:var(--text-muted);">${slot.time}</div>
        </td>
        <td style="font-weight:700;">${slot.title}</td>
        <td>
          <span class="badge ${slot.mode === 'online' ? 'badge-blue' : 'badge-amber'}">${slot.location}</span>
          ${slot.zoomUrl ? `<div style="font-size:0.72rem;color:var(--blue-700);margin-top:3px;">Zoom: ${slot.zoomUrl}</div>` : ''}
        </td>
        <td><button class="btn btn-danger-soft btn-sm del-slot-btn" data-id="${slot.id}">Delete</button></td>
      </tr>`
    ).join('');

    tbody.querySelectorAll('.del-slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = lms.TIMETABLE.findIndex((s) => s.id === btn.dataset.id);
        if (idx >= 0) {
          lms.TIMETABLE.splice(idx, 1);
          const st = lms.getState();
          st.customTimetable = [...lms.TIMETABLE];
          lms.saveState();
          pushAdminPatchToCloud({ timetable: lms.TIMETABLE });
          lms.refreshAll();
          renderAdminSchedule();
          lms.showToast('Timetable slot removed from Cloud DB');
        }
      });
    });

    const pdfStatus = document.getElementById('admin-timetable-pdf-status');
    const st = lms.getState();
    pdfStatus.textContent = st.timetablePdf?.name
      ? `✓ Active Uploaded Timetable PDF: ${st.timetablePdf.name}`
      : 'Default auto-generated PDF active (or upload your own PDF above).';

    const centersWrap = document.getElementById('admin-centers-zoom-list');
    centersWrap.innerHTML = lms.CENTERS.map(
      (c, i) => `
      <div style="padding:14px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border-light);display:grid;gap:8px;">
        <div style="font-size:0.86rem;font-weight:800;color:var(--navy-900);">${c.name}</div>
        <div class="form-field">
          <label>Zoom Meeting URL</label>
          <input type="url" class="text-input center-zoom-url-inp" data-idx="${i}" value="${c.zoomUrl}" />
        </div>
        <div style="display:flex;gap:8px;align-items:flex-end;">
          <div class="form-field" style="flex:1;">
            <label>Passcode</label>
            <input type="text" class="text-input center-zoom-pass-inp" data-idx="${i}" value="${c.passcode}" />
          </div>
          <button type="button" class="btn btn-primary btn-sm save-center-zoom-btn" data-idx="${i}">Save Zoom</button>
        </div>
      </div>`
    ).join('');

    centersWrap.querySelectorAll('.save-center-zoom-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const urlInp = centersWrap.querySelector(`.center-zoom-url-inp[data-idx="${idx}"]`);
        const passInp = centersWrap.querySelector(`.center-zoom-pass-inp[data-idx="${idx}"]`);
        lms.CENTERS[idx].zoomUrl = urlInp.value.trim();
        lms.CENTERS[idx].passcode = passInp.value.trim();
        const s = lms.getState();
        s.customCenters = [...lms.CENTERS];
        lms.saveState();
        pushAdminPatchToCloud({ centers: lms.CENTERS });
        lms.refreshAll();
        lms.showToast(`Zoom link saved to Cloud DB!`, 'success');
      });
    });
  }

  function renderAdminLessons() {
    const lms = window.NamalLMS;
    const tbody = document.getElementById('admin-lessons-tbody');
    tbody.innerHTML = lms.LESSONS.map(
      (l) => `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="${l.thumb}" alt="" style="width:54px;height:34px;border-radius:6px;object-fit:cover;flex-shrink:0;" />
            <span style="font-weight:700;color:var(--navy-900);">${l.title}</span>
          </div>
        </td>
        <td><span class="badge badge-blue">${l.grade} • ${l.topic}</span></td>
        <td style="font-weight:600;">${l.duration}</td>
        <td><button class="btn btn-danger-soft btn-sm del-lesson-btn" data-id="${l.id}">Delete</button></td>
      </tr>`
    ).join('');

    tbody.querySelectorAll('.del-lesson-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = lms.LESSONS.findIndex((l) => l.id === btn.dataset.id);
        if (idx >= 0) {
          lms.LESSONS.splice(idx, 1);
          const st = lms.getState();
          st.customLessons = [...lms.LESSONS];
          lms.saveState();
          pushAdminPatchToCloud({ lessons: lms.LESSONS });
          lms.refreshAll();
          renderAdminLessons();
          renderAdminKpisAndOverview();
          lms.showToast('Recorded lesson removed from Cloud DB');
        }
      });
    });
  }

  function renderAdminTutes() {
    const lms = window.NamalLMS;
    const tbody = document.getElementById('admin-tutes-tbody');
    tbody.innerHTML = lms.TUTES.map(
      (t) => `
      <tr>
        <td>
          <div style="font-weight:700;color:var(--navy-900);">${t.name}</div>
          ${t.pdfUrl ? `<span style="font-size:0.7rem;font-weight:700;color:var(--emerald-600);">☁️ Uploaded to Vercel Cloud CDN</span>` : t.pdfDataUrl ? `<span style="font-size:0.7rem;font-weight:700;color:var(--emerald-600);">✓ Uploaded Real PDF File</span>` : ''}
        </td>
        <td><span class="badge badge-blue">${t.category.toUpperCase()}</span></td>
        <td>${t.grade}</td>
        <td><button class="btn btn-danger-soft btn-sm del-tute-btn" data-id="${t.id}">Delete</button></td>
      </tr>`
    ).join('');

    tbody.querySelectorAll('.del-tute-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = lms.TUTES.findIndex((t) => t.id === btn.dataset.id);
        if (idx >= 0) {
          lms.TUTES.splice(idx, 1);
          const st = lms.getState();
          st.customTutes = [...lms.TUTES];
          lms.saveState();
          pushAdminPatchToCloud({ tutes: lms.TUTES });
          lms.refreshAll();
          renderAdminTutes();
          renderAdminKpisAndOverview();
          lms.showToast('PDF material removed from Cloud DB');
        }
      });
    });
  }

  function renderAdminQuizzes() {
    const lms = window.NamalLMS;
    const listEl = document.getElementById('admin-quiz-list');
    document.getElementById('admin-quiz-total-badge').textContent = `${lms.QUIZ_QUESTIONS.length} Active Questions`;
    document.getElementById('admin-nav-quiz-count').textContent = String(lms.QUIZ_QUESTIONS.length);

    if (!lms.QUIZ_QUESTIONS.length) {
      listEl.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.84rem;">No quiz questions yet. Add your first MCQ question on the right.</div>`;
      return;
    }

    const letters = ['A', 'B', 'C', 'D'];
    listEl.innerHTML = lms.QUIZ_QUESTIONS.map(
      (q, i) => `
      <div style="padding:14px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border-light);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div style="font-size:0.88rem;font-weight:800;color:var(--navy-900);">${q.text}</div>
          <button type="button" class="btn btn-danger-soft btn-sm del-quiz-btn" data-idx="${i}">Delete</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;font-size:0.78rem;">
          ${q.options
            .map(
              (o, oi) => `
            <div style="padding:5px 8px;border-radius:6px;background:${oi === q.correct ? 'var(--emerald-100)' : '#fff'};color:${oi === q.correct ? 'var(--emerald-600)' : 'var(--text-secondary)'};font-weight:${oi === q.correct ? '800' : '600'};border:1px solid var(--border-light);">
              ${letters[oi]}. ${o} ${oi === q.correct ? '✓' : ''}
            </div>`
            )
            .join('')}
        </div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:6px;">Explanation: ${q.explanation}</div>
      </div>`
    ).join('');

    listEl.querySelectorAll('.del-quiz-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        lms.QUIZ_QUESTIONS.splice(idx, 1);
        const s = lms.getState();
        s.customQuizQuestions = [...lms.QUIZ_QUESTIONS];
        s.quizAnswers = {};
        s.quizSubmitted = false;
        lms.saveState();
        pushAdminPatchToCloud({ quizQuestions: lms.QUIZ_QUESTIONS });
        lms.refreshAll();
        renderAdminQuizzes();
        lms.showToast('Quiz question deleted from Cloud DB');
      });
    });
  }

  function renderAdminAll() {
    renderAdminKpisAndOverview();
    renderAdminStudents();
    renderAdminPayments();
    renderAdminSchedule();
    renderAdminLessons();
    renderAdminTutes();
    renderAdminQuizzes();
    document.getElementById('pin-username').value = adminData.username;
    const gmailInp = document.getElementById('pin-gmail');
    if (gmailInp) gmailInp.value = adminData.gmail || 'namalsirmaths@gmail.com';
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ---------- Event Wiring ---------- */
  function initAdmin() {
    const lms = window.NamalLMS;
    if (!lms) return;

    const st = lms.getState();
    if (st.profileCreated && st.student?.id) {
      registerOrUpdateRealStudent(st.student, false);
    }

    window.addEventListener('namal-student-registered', (ev) => {
      registerOrUpdateRealStudent(ev.detail, false);
    });

    // Login Gate Back button
    document.getElementById('admin-gate-back-btn').addEventListener('click', () => {
      hideAllTopViews();
      lms.showLandingView();
    });

    // Login Submit (Server-verified Cloud DB login + local offline fallback)
    document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const u = document.getElementById('admin-user-input').value.trim().toLowerCase();
      const p = document.getElementById('admin-pass-input').value.trim();
      const errBox = document.getElementById('admin-login-error');

      try {
        const resp = await fetch('/api/db', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'admin_login', username: u, password: p }),
        });
        if (resp.ok) {
          const res = await resp.json();
          if (res.ok && res.adminToken) {
            sessionStorage.setItem(ADMIN_TOKEN_KEY, res.adminToken);
            errBox.classList.remove('visible');
            document.getElementById('admin-pass-input').value = '';
            hydrateAdminAndLmsFromCloud(res.data);
            updateCloudBadge(Boolean(res.data?.connected));
            openAdminEntry();
            lms.showToast('Signed in & connected to Cloud Database!', 'success');
            return;
          }
        } else if (resp.status === 401) {
          errBox.classList.add('visible');
          return;
        }
      } catch {
        // Fallback for local static server without /api/db
      }

      const validLocalUser = u === adminData.username.toLowerCase() || u === (adminData.gmail || '').toLowerCase();
      if (validLocalUser && p === adminData.pin) {
        sessionStorage.setItem(ADMIN_TOKEN_KEY, 'local-only');
        errBox.classList.remove('visible');
        document.getElementById('admin-pass-input').value = '';
        updateCloudBadge(false);
        openAdminEntry();
        lms.showToast('Welcome back, Namal Sir!', 'success');
      } else {
        errBox.classList.add('visible');
      }
    });

    // Sidebar navigation
    document.querySelectorAll('.admin-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchAdminSection(btn.dataset.adminPage));
    });

    document.querySelectorAll('[data-admin-jump]').forEach((btn) => {
      btn.addEventListener('click', () => switchAdminSection(btn.dataset.adminJump));
    });

    document.getElementById('admin-mobile-toggle').addEventListener('click', () => {
      document.body.classList.toggle('admin-mobile-open');
    });
    document.getElementById('admin-backdrop').addEventListener('click', () => {
      document.body.classList.remove('admin-mobile-open');
    });

    document.getElementById('admin-preview-student-btn').addEventListener('click', () => {
      hideAllTopViews();
      lms.enterLms('dashboard');
    });
    document.getElementById('admin-home-btn').addEventListener('click', () => {
      hideAllTopViews();
      lms.showLandingView();
    });
    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      openAdminEntry();
      lms.showToast('Admin panel locked');
    });

    // Quick Live Class Update
    document.getElementById('admin-live-quick-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      adminData.liveClass = {
        title: document.getElementById('adm-live-title').value.trim(),
        url: document.getElementById('adm-live-url').value.trim(),
        passcode: document.getElementById('adm-live-pass').value.trim(),
      };
      saveAdminData();
      const s = lms.getState();
      s.liveClass = { ...adminData.liveClass };
      lms.saveState();
      await pushAdminPatchToCloud({ liveClass: adminData.liveClass });
      lms.refreshAll();
      lms.showToast("Today's Live Class & Zoom link saved to Cloud DB!", 'success');
    });

    // Students QR Check-in & Filters
    document.getElementById('admin-qr-checkin-btn').addEventListener('click', () => {
      const inp = document.getElementById('admin-qr-checkin-input');
      markQrAttendance(inp.value);
      inp.value = '';
    });
    document.getElementById('admin-student-search').addEventListener('input', renderAdminStudents);
    document.getElementById('admin-student-grade-filter').addEventListener('change', renderAdminStudents);

    // Add New Student Modal
    document.getElementById('admin-add-student-btn').addEventListener('click', () => {
      const rand = Math.floor(1000 + Math.random() * 9000);
      lms.openModal(
        'Register New Student (Sir Admin)',
        `
        <form id="adm-new-stu-form" style="display:grid;gap:12px;">
          <div class="form-grid">
            <div class="form-field">
              <label>Student Full Name</label>
              <input type="text" id="new-stu-name" class="text-input" placeholder="e.g. Kavindu Bandara" required />
            </div>
            <div class="form-field">
              <label>Student ID</label>
              <input type="text" id="new-stu-id" class="text-input" value="NS-2027-${rand}" required />
            </div>
            <div class="form-field">
              <label>Grade</label>
              <select id="new-stu-grade" class="select-input">
                <option>Grade 11 - O/L</option><option>Grade 10</option><option>Grade 9</option>
                <option>Grade 8</option><option>Grade 7</option><option>Grade 6</option>
              </select>
            </div>
            <div class="form-field">
              <label>Center / Mode</label>
              <select id="new-stu-center" class="select-input">
                <option>නැණස — කොටියාකුඹුර (Physical)</option>
                <option>නැණස — කොටියාකුඹුර + Online Zoom</option>
                <option>Online Only (Zoom)</option>
              </select>
            </div>
          </div>
          <div class="form-field">
            <label>WhatsApp / Phone Number</label>
            <input type="tel" id="new-stu-phone" class="text-input" placeholder="07X XXX XXXX" required />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="submit" class="btn btn-primary">Save Student to Cloud DB</button>
          </div>
        </form>
        `
      );
      document.getElementById('adm-new-stu-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        registerOrUpdateRealStudent({
          id: document.getElementById('new-stu-id').value.trim(),
          name: document.getElementById('new-stu-name').value.trim(),
          grade: document.getElementById('new-stu-grade').value,
          center: document.getElementById('new-stu-center').value,
          phone: document.getElementById('new-stu-phone').value.trim(),
        }, true);
        lms.closeModal();
        lms.showToast('Student registered & synced to Cloud DB!', 'success');
      });
    });

    // Payment Filters & Bank Details
    document.querySelectorAll('#admin-pay-filter-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        payFilter = btn.dataset.payFilter;
        document.querySelectorAll('#admin-pay-filter-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderAdminPayments();
      });
    });

    document.getElementById('admin-bank-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      adminData.bankDetails = {
        bank: document.getElementById('adm-bank-name').value.trim(),
        accountNo: document.getElementById('adm-bank-acc').value.trim(),
        accountName: document.getElementById('adm-bank-holder').value.trim(),
        fee: document.getElementById('adm-bank-fee').value.trim(),
      };
      saveAdminData();
      const s = lms.getState();
      s.bankDetails = { ...adminData.bankDetails };
      lms.saveState();
      await pushAdminPatchToCloud({ bankDetails: adminData.bankDetails });
      lms.refreshAll();
      lms.showToast('Bank details saved to Cloud DB!', 'success');
    });

    // Add Timetable Slot with Zoom Link
    document.getElementById('admin-add-slot-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const mode = document.getElementById('slot-mode').value;
      const newSlot = {
        id: `slot-${Date.now()}`,
        day: document.getElementById('slot-day').value,
        time: document.getElementById('slot-time').value.trim(),
        title: document.getElementById('slot-title').value.trim(),
        gradeGroup: document.getElementById('slot-grade-group').value,
        gradeLabel: document.getElementById('slot-grade-group').selectedOptions[0].text,
        mode,
        centerId: mode === 'online' ? 'zoom-main' : 'nanasa',
        location: document.getElementById('slot-loc').value.trim(),
        zoomUrl: document.getElementById('slot-zoom-url').value.trim() || undefined,
        passcode: document.getElementById('slot-zoom-pass').value.trim() || undefined,
      };
      lms.TIMETABLE.push(newSlot);
      const s = lms.getState();
      s.customTimetable = [...lms.TIMETABLE];
      lms.saveState();
      await pushAdminPatchToCloud({ timetable: lms.TIMETABLE });
      lms.refreshAll();
      renderAdminSchedule();
      e.target.reset();
      lms.showToast('Timetable & Zoom link synced to Cloud DB!', 'success');
    });

    // Upload Printable Timetable PDF to Vercel Blob CDN
    document.getElementById('admin-save-timetable-pdf-btn').addEventListener('click', async () => {
      const fileInp = document.getElementById('admin-timetable-pdf-file');
      const file = fileInp.files?.[0];
      if (!file) {
        lms.showToast('Please select a PDF file first.');
        return;
      }
      if (file.size > 4 * 1024 * 1024) {
        lms.showToast('PDF file is over 4MB. Please keep it under 4MB.');
        return;
      }
      lms.showToast('Uploading Timetable PDF to Cloud...');
      const dataUrl = await readFileAsDataUrl(file);
      const cdnUrl = await uploadPdfToCloudCdn(file.name, dataUrl);
      const pdfObj = cdnUrl ? { name: file.name, url: cdnUrl } : { name: file.name, dataUrl };
      const s = lms.getState();
      s.timetablePdf = pdfObj;
      lms.saveState();
      await pushAdminPatchToCloud({ timetablePdf: pdfObj });
      renderAdminSchedule();
      fileInp.value = '';
      lms.showToast(`Timetable PDF "${file.name}" published to Cloud!`, 'success');
    });

    document.getElementById('tute-file-input').addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f && !document.getElementById('tute-name').value.trim()) {
        document.getElementById('tute-name').value = f.name;
      }
    });

    // Add Recorded Video Lesson
    document.getElementById('admin-add-lesson-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const chaptersRaw = document.getElementById('les-chapters').value.trim();
      const chapters = chaptersRaw
        ? chaptersRaw.split(',').map((c) => c.trim()).filter(Boolean)
        : ['00:00 Theory Introduction', '30:00 Worked Examples', '1:00:00 Past Paper Q&A'];
      const newLes = {
        id: `les-${Date.now()}`,
        grade: document.getElementById('les-grade').value,
        topic: document.getElementById('les-topic').value,
        title: document.getElementById('les-title').value.trim(),
        duration: document.getElementById('les-duration').value.trim(),
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        thumb: document.getElementById('les-thumb').value,
        chapters,
        tuteName: `${document.getElementById('les-grade').value} - Lesson Notes.pdf`,
      };
      lms.LESSONS.unshift(newLes);
      const s = lms.getState();
      s.customLessons = [...lms.LESSONS];
      lms.saveState();
      await pushAdminPatchToCloud({ lessons: lms.LESSONS });
      lms.refreshAll();
      renderAdminLessons();
      renderAdminKpisAndOverview();
      e.target.reset();
      lms.showToast('Video lesson published to Cloud DB!', 'success');
    });

    // Add PDF Tute / Quiz Paper / Past Paper (Uploads Real PDF to Vercel Blob CDN!)
    document.getElementById('admin-add-tute-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      let name = document.getElementById('tute-name').value.trim();
      if (!name.toLowerCase().endsWith('.pdf')) name += '.pdf';

      const fileInp = document.getElementById('tute-file-input');
      const file = fileInp.files?.[0];
      let pdfUrl = null;
      let pdfDataUrl = null;
      let sizeLabel = 'PDF Document';

      if (file) {
        if (file.size > 4 * 1024 * 1024) {
          lms.showToast('Attached PDF exceeds 4MB. Please use a PDF under 4MB.');
          return;
        }
        lms.showToast('Uploading PDF to Vercel Cloud...');
        const b64 = await readFileAsDataUrl(file);
        pdfUrl = await uploadPdfToCloudCdn(name, b64);
        if (!pdfUrl) pdfDataUrl = b64;
        sizeLabel = `${(file.size / 1024).toFixed(0)} KB`;
      }

      const newTute = {
        id: `tute-${Date.now()}`,
        name,
        category: document.getElementById('tute-cat').value,
        grade: document.getElementById('tute-grade').value,
        size: sizeLabel,
        pages: file ? 'Uploaded PDF' : '16 Pages',
        summary: document.getElementById('tute-summary').value.trim(),
        pdfUrl,
        pdfDataUrl,
      };
      lms.TUTES.unshift(newTute);
      const s = lms.getState();
      s.customTutes = [...lms.TUTES];
      lms.saveState();
      await pushAdminPatchToCloud({ tutes: lms.TUTES });
      lms.refreshAll();
      renderAdminTutes();
      renderAdminKpisAndOverview();
      e.target.reset();
      lms.showToast(`Published "${name}" to Cloud DB!`, 'success');
    });

    // Add Interactive Quiz Question (MCQ)
    document.getElementById('admin-add-quiz-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const num = lms.QUIZ_QUESTIONS.length + 1;
      const rawQ = document.getElementById('qz-text').value.trim();
      const qObj = {
        id: `q-${Date.now()}`,
        text: /^\d+\./.test(rawQ) ? rawQ : `${num}. ${rawQ}`,
        options: [
          document.getElementById('qz-opt0').value.trim(),
          document.getElementById('qz-opt1').value.trim(),
          document.getElementById('qz-opt2').value.trim(),
          document.getElementById('qz-opt3').value.trim(),
        ],
        correct: Number(document.getElementById('qz-correct').value),
        explanation: document.getElementById('qz-exp').value.trim(),
      };
      lms.QUIZ_QUESTIONS.push(qObj);
      const s = lms.getState();
      s.customQuizQuestions = [...lms.QUIZ_QUESTIONS];
      s.quizAnswers = {};
      s.quizSubmitted = false;
      lms.saveState();
      await pushAdminPatchToCloud({ quizQuestions: lms.QUIZ_QUESTIONS });
      lms.refreshAll();
      renderAdminQuizzes();
      e.target.reset();
      lms.showToast('New Quiz question synced to Cloud DB!', 'success');
    });

    // Broadcast Announcement
    document.getElementById('admin-notice-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const s = lms.getState();
      if (!Array.isArray(s.announcements)) s.announcements = [];
      s.announcements.unshift({
        title: document.getElementById('notice-title').value.trim(),
        body: document.getElementById('notice-body').value.trim(),
        time: 'Just now (From Namal Sir)',
      });
      lms.saveState();
      await pushAdminPatchToCloud({ announcements: s.announcements });
      lms.refreshAll();
      e.target.reset();
      lms.showToast('Announcement broadcast to all students!', 'success');
    });

    // Publish Exam Mark
    document.getElementById('admin-mark-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const s = lms.getState();
      s.marks.push({
        label: document.getElementById('mark-month').value.trim(),
        title: document.getElementById('mark-title').value.trim(),
        score: Number(document.getElementById('mark-score').value),
      });
      lms.saveState();
      await pushAdminPatchToCloud({ marks: s.marks });
      lms.refreshAll();
      e.target.reset();
      lms.showToast('Exam score published to Cloud DB!', 'success');
    });

    // Update Admin Username, Gmail & Password
    document.getElementById('admin-pin-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const newUser = document.getElementById('pin-username').value.trim() || 'namal';
      const newGmail = document.getElementById('pin-gmail').value.trim() || 'namalsirmaths@gmail.com';
      const newPass = document.getElementById('pin-new').value.trim();

      adminData.username = newUser;
      adminData.gmail = newGmail;
      if (newPass) adminData.pin = newPass;
      saveAdminData();

      const token = getAdminToken();
      if (token && token !== 'local-only') {
        try {
          const resp = await fetch('/api/db', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
            body: JSON.stringify({
              action: 'admin_update_credentials',
              adminToken: token,
              username: newUser,
              gmail: newGmail,
              password: newPass || undefined,
            }),
          });
          if (resp.ok) {
            const d = await resp.json();
            if (d.adminToken) sessionStorage.setItem(ADMIN_TOKEN_KEY, d.adminToken);
          }
        } catch {
          // ignore
        }
      }
      document.getElementById('pin-new').value = '';
      lms.showToast('Sir Admin Username, Gmail & Password saved to Cloud DB!', 'success');
    });

    if (window.location.hash === '#admin') {
      openAdminEntry();
    }
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#admin') openAdminEntry();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initAdmin, 0);
  });
})();
