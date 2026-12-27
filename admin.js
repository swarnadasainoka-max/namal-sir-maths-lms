/* ==========================================================================
   NAMAL SIR | ADMIN CONTROL PANEL — Exclusive Instructor Controller
   ========================================================================== */

(function () {
  'use strict';

  const ADMIN_STORAGE_KEY = 'namal_sir_admin_data_v1';
  const ADMIN_SESSION_KEY = 'namal_sir_admin_authed';

  const DEFAULT_ADMIN_DATA = {
    username: 'namalsir',
    pin: 'namal2026',
    liveClass: {
      title: 'Grade 11 - Quadratic Equations (වර්ගජ සමීකරණ)',
      url: 'https://zoom.us/j/84290353445',
      passcode: 'NAMAL11',
    },
    bankDetails: {
      bank: 'Bank of Ceylon (BOC) — Gampaha',
      accountNo: '0003000602023',
      accountName: 'Namal Sir Maths Academy',
      fee: 'Rs. 3,500',
    },
    students: [
      { id: 'NS-2024-8902', name: 'Sandun Perera', grade: 'Grade 11 - O/L', center: 'Gampaha Center', phone: '+94 77 458 2190', attendance: '12/12 (96%)', status: 'Active' },
      { id: 'NS-2024-8905', name: 'Kavindi Silva', grade: 'Grade 11 - O/L', center: 'Colombo Center', phone: '+94 71 845 3312', attendance: '11/12 (92%)', status: 'Active' },
      { id: 'NS-2024-8911', name: 'Tharindu Jayasinghe', grade: 'Grade 10', center: 'Kurunegala Center', phone: '+94 76 520 9184', attendance: '12/12 (100%)', status: 'Active' },
      { id: 'NS-2024-8918', name: 'Nethmi Fernando', grade: 'Grade 11 - O/L', center: 'Online Only (Zoom)', phone: '+94 70 291 4401', attendance: '10/12 (83%)', status: 'Active' },
      { id: 'NS-2024-8924', name: 'Dinuka Bandara', grade: 'Grade 9', center: 'Gampaha Center', phone: '+94 77 912 6053', attendance: '11/12 (92%)', status: 'Active' },
      { id: 'NS-2024-8930', name: 'Amaya Wickramasinghe', grade: 'Grade 6-8', center: 'Online Only (Zoom)', phone: '+94 71 603 7782', attendance: '12/12 (100%)', status: 'Active' },
    ],
    extraSlips: [
      { id: 'slip-1', studentId: 'NS-2024-8905', studentName: 'Kavindi Silva', phone: '94718453312', month: 'March 2026', amount: 'Rs. 3,500', method: 'BOC Slip Upload', status: 'Pending Verification' },
      { id: 'slip-2', studentId: 'NS-2024-8911', studentName: 'Tharindu Jayasinghe', phone: '94765209184', month: 'March 2026', amount: 'Rs. 3,500', method: 'WhatsApp Slip', status: 'Pending Verification' },
      { id: 'slip-3', studentId: 'NS-2024-8918', studentName: 'Nethmi Fernando', phone: '94702914401', month: 'March 2026', amount: 'Rs. 3,500', method: 'LankaQR', status: 'Verified' },
      { id: 'slip-4', studentId: 'NS-2024-8924', studentName: 'Dinuka Bandara', phone: '94779126053', month: 'February 2026', amount: 'Rs. 3,000', method: 'Bank Transfer', status: 'Verified' },
    ],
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

  function saveAdminData() {
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(adminData));
    } catch {
      // ignore storage errors
    }
  }

  function isAuthed() {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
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
    overview: 'Admin Overview',
    students: 'Students & QR Attendance',
    payments: 'Fee Slips Verification & Revenue',
    schedule: 'Live Zoom & Weekly Timetable',
    lessons: 'Recorded Video Lessons Manager',
    tutes: 'Tutes & Past Papers Manager',
    settings: 'Exam Marks, Notices & Admin PIN',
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

  /* ---------- Merge Student LMS Slips with Admin Slip Queue ---------- */
  function getCombinedSlips() {
    const lms = window.NamalLMS;
    const studentState = lms.getState();
    const studentSlips = (studentState.receipts || []).map((r, idx) => ({
      id: `lms-receipt-${idx}`,
      isLmsReceipt: true,
      lmsIndex: idx,
      studentId: studentState.student.id,
      studentName: studentState.student.name,
      phone: studentState.student.phone.replace(/\D/g, '') || '94703819697',
      month: r.month,
      amount: r.amount,
      method: r.method,
      status: r.status,
    }));
    return [...studentSlips.reverse(), ...adminData.extraSlips];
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

    // Fill quick live class form
    document.getElementById('adm-live-title').value = adminData.liveClass.title;
    document.getElementById('adm-live-url').value = adminData.liveClass.url;
    document.getElementById('adm-live-pass').value = adminData.liveClass.passcode;

    // Pending quick cards
    const pendingWrap = document.getElementById('admin-overview-pending-list');
    if (!pendingSlips.length) {
      pendingWrap.innerHTML = `<div style="padding:18px;border-radius:12px;background:var(--emerald-100);color:var(--emerald-600);font-size:0.84rem;font-weight:700;">✓ All student payment slips are verified!</div>`;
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
        st.center.toLowerCase().includes(q);
      const matchG = g === 'all' || st.grade === g;
      return matchQ && matchG;
    });

    const tbody = document.getElementById('admin-students-tbody');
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
        <td style="font-weight:700;color:var(--emerald-600);">${st.attendance}</td>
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
      lms.showToast(`Student ID "${cleanId}" not found.`);
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    lms.ATTENDANCE_LOG.unshift({
      date: today,
      session: `${stu.grade} — ${stu.name}`,
      mode,
      time: nowTime,
      status: 'Present',
    });
    stu.attendance = '13/13 (100%)';
    saveAdminData();
    renderAdminStudents();
    lms.showToast(`QR Checked-in: ${stu.name} (${stu.id}) at ${mode}`, 'success');
  }

  function updateSlipStatus(slipId, newStatus) {
    const lms = window.NamalLMS;
    const studentState = lms.getState();

    if (slipId.startsWith('lms-receipt-')) {
      const idx = Number(slipId.replace('lms-receipt-', ''));
      if (studentState.receipts[idx]) {
        studentState.receipts[idx].status = newStatus;
        lms.saveState();
        lms.refreshAll();
      }
    } else {
      const slip = adminData.extraSlips.find((s) => s.id === slipId);
      if (slip) {
        slip.status = newStatus;
        saveAdminData();
      }
    }

    renderAdminKpisAndOverview();
    renderAdminPayments();
    lms.showToast(`Receipt updated to "${newStatus}"`, newStatus === 'Verified' ? 'success' : 'default');
  }

  function renderAdminPayments() {
    const all = getCombinedSlips();
    const filtered = all.filter((s) => {
      if (payFilter === 'all') return true;
      if (payFilter === 'Verified') return s.status === 'Verified' || s.status === 'Paid';
      return s.status === payFilter;
    });

    const tbody = document.getElementById('admin-payments-tbody');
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

    // Bank form values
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
        <td><span class="badge ${slot.mode === 'online' ? 'badge-blue' : 'badge-amber'}">${slot.location}</span></td>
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
          lms.refreshAll();
          renderAdminSchedule();
          lms.showToast('Timetable slot removed');
        }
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
          lms.refreshAll();
          renderAdminLessons();
          renderAdminKpisAndOverview();
          lms.showToast('Recorded lesson removed');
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
        <td style="font-weight:700;color:var(--navy-900);">${t.name}</td>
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
          lms.refreshAll();
          renderAdminTutes();
          renderAdminKpisAndOverview();
          lms.showToast('Study material removed');
        }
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
    document.getElementById('pin-username').value = adminData.username;
  }

  /* ---------- Event Wiring ---------- */
  function initAdmin() {
    const lms = window.NamalLMS;
    if (!lms) return;

    // Push saved admin liveClass & bankDetails to student state on startup
    const st = lms.getState();
    st.liveClass = { ...adminData.liveClass };
    st.bankDetails = { ...adminData.bankDetails };
    lms.refreshAll();

    // Entry buttons from Landing Page
    document.getElementById('open-admin-nav-btn')?.addEventListener('click', openAdminEntry);
    document.getElementById('open-admin-footer-btn')?.addEventListener('click', openAdminEntry);

    // Login Gate Back button
    document.getElementById('admin-gate-back-btn').addEventListener('click', () => {
      hideAllTopViews();
      lms.showLandingView();
    });

    // Login Submit
    document.getElementById('admin-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const u = document.getElementById('admin-user-input').value.trim().toLowerCase();
      const p = document.getElementById('admin-pass-input').value.trim();
      const errBox = document.getElementById('admin-login-error');

      if (u === adminData.username.toLowerCase() && p === adminData.pin) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        errBox.classList.remove('visible');
        document.getElementById('admin-pass-input').value = '';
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

    // Mobile drawer
    document.getElementById('admin-mobile-toggle').addEventListener('click', () => {
      document.body.classList.toggle('admin-mobile-open');
    });
    document.getElementById('admin-backdrop').addEventListener('click', () => {
      document.body.classList.remove('admin-mobile-open');
    });

    // Preview Student LMS / Home / Logout
    document.getElementById('admin-preview-student-btn').addEventListener('click', () => {
      hideAllTopViews();
      lms.enterLms('dashboard');
    });
    document.getElementById('admin-home-btn').addEventListener('click', () => {
      hideAllTopViews();
      lms.showLandingView();
    });
    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      openAdminEntry();
      lms.showToast('Admin panel locked');
    });

    // Quick Live Class Update
    document.getElementById('admin-live-quick-form').addEventListener('submit', (e) => {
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
      lms.refreshAll();
      lms.showToast("Today's Live Class banner updated on Student LMS!", 'success');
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
      const nextNum = 8931 + adminData.students.length;
      lms.openModal(
        'Register New Student (Sir Admin)',
        `
        <form id="adm-new-stu-form" style="display:grid;gap:12px;">
          <div class="form-grid">
            <div class="form-field">
              <label>Student Full Name</label>
              <input type="text" id="new-stu-name" class="text-input" placeholder="e.g. Kasun Perera" required />
            </div>
            <div class="form-field">
              <label>Auto Student ID</label>
              <input type="text" id="new-stu-id" class="text-input" value="NS-2026-${nextNum}" required />
            </div>
            <div class="form-field">
              <label>Grade</label>
              <select id="new-stu-grade" class="select-input">
                <option>Grade 11 - O/L</option><option>Grade 10</option><option>Grade 9</option><option>Grade 6-8</option>
              </select>
            </div>
            <div class="form-field">
              <label>Center / Mode</label>
              <select id="new-stu-center" class="select-input">
                <option>Gampaha Center</option><option>Colombo Center</option><option>Kurunegala Center</option><option>Online Only (Zoom)</option>
              </select>
            </div>
          </div>
          <div class="form-field">
            <label>WhatsApp / Phone Number</label>
            <input type="tel" id="new-stu-phone" class="text-input" placeholder="+94 7X XXX XXXX" required />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="submit" class="btn btn-primary">Add Student to Batch</button>
          </div>
        </form>
        `
      );
      document.getElementById('adm-new-stu-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        adminData.students.unshift({
          id: document.getElementById('new-stu-id').value.trim(),
          name: document.getElementById('new-stu-name').value.trim(),
          grade: document.getElementById('new-stu-grade').value,
          center: document.getElementById('new-stu-center').value,
          phone: document.getElementById('new-stu-phone').value.trim(),
          attendance: '1/1 (100%)',
          status: 'Active',
        });
        saveAdminData();
        renderAdminStudents();
        renderAdminKpisAndOverview();
        lms.closeModal();
        lms.showToast('New student registered!', 'success');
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

    document.getElementById('admin-bank-form').addEventListener('submit', (e) => {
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
      lms.refreshAll();
      lms.showToast('Bank details updated across Student Portal!', 'success');
    });

    // Add Timetable Slot
    document.getElementById('admin-add-slot-form').addEventListener('submit', (e) => {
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
        centerId: mode === 'online' ? 'zoom-main' : 'gampaha',
        location: document.getElementById('slot-loc').value.trim(),
      };
      lms.TIMETABLE.push(newSlot);
      const s = lms.getState();
      s.customTimetable = [...lms.TIMETABLE];
      lms.saveState();
      lms.refreshAll();
      renderAdminSchedule();
      e.target.reset();
      lms.showToast('New class added to Student Timetable!', 'success');
    });

    // Add Recorded Video Lesson
    document.getElementById('admin-add-lesson-form').addEventListener('submit', (e) => {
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
      lms.refreshAll();
      renderAdminLessons();
      renderAdminKpisAndOverview();
      e.target.reset();
      lms.showToast('Video lesson published to Student LMS!', 'success');
    });

    // Add Tute / Paper
    document.getElementById('admin-add-tute-form').addEventListener('submit', (e) => {
      e.preventDefault();
      let name = document.getElementById('tute-name').value.trim();
      if (!name.toLowerCase().endsWith('.pdf')) name += '.pdf';
      const newTute = {
        id: `tute-${Date.now()}`,
        name,
        category: document.getElementById('tute-cat').value,
        grade: document.getElementById('tute-grade').value,
        size: '2.1 MB',
        pages: '16 Pages',
        summary: document.getElementById('tute-summary').value.trim(),
      };
      lms.TUTES.unshift(newTute);
      const s = lms.getState();
      s.customTutes = [...lms.TUTES];
      lms.saveState();
      lms.refreshAll();
      renderAdminTutes();
      renderAdminKpisAndOverview();
      e.target.reset();
      lms.showToast('Study material published to Tutes & Papers!', 'success');
    });

    // Broadcast Announcement
    document.getElementById('admin-notice-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const s = lms.getState();
      if (!Array.isArray(s.announcements)) s.announcements = [];
      s.announcements.unshift({
        title: document.getElementById('notice-title').value.trim(),
        body: document.getElementById('notice-body').value.trim(),
        time: 'Just now (From Namal Sir)',
      });
      lms.saveState();
      lms.refreshAll();
      e.target.reset();
      lms.showToast('Announcement sent to Student Notification Bell!', 'success');
    });

    // Publish Exam Mark
    document.getElementById('admin-mark-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const s = lms.getState();
      s.marks.push({
        label: document.getElementById('mark-month').value.trim(),
        title: document.getElementById('mark-title').value.trim(),
        score: Number(document.getElementById('mark-score').value),
      });
      lms.saveState();
      lms.refreshAll();
      e.target.reset();
      lms.showToast('Exam score published & Progress Chart updated!', 'success');
    });

    // Update Admin PIN
    document.getElementById('admin-pin-form').addEventListener('submit', (e) => {
      e.preventDefault();
      adminData.username = document.getElementById('pin-username').value.trim() || 'namalsir';
      adminData.pin = document.getElementById('pin-new').value.trim();
      saveAdminData();
      document.getElementById('pin-new').value = '';
      lms.showToast('Sir Admin credentials updated securely!', 'success');
    });

    // Direct #admin route handling
    if (window.location.hash === '#admin') {
      openAdminEntry();
    }
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#admin') openAdminEntry();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Wait one microtask after app.js DOMContentLoaded initializes window.NamalLMS
    setTimeout(initAdmin, 0);
  });
})();
