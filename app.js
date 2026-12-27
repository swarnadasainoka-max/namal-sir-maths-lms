/* ==========================================================================
   NAMAL SIR | MATHS CLASSES — Student LMS Portal Interactive Logic
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'namal_sir_lms_state_v2';

  /* ---------- Real 2027 Physical & Online Academic Data ---------- */
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const TIMETABLE = [
    {
      id: 'sat-g8',
      day: 'Saturday',
      time: '7:30 AM - 9:30 AM',
      title: '8 ශ්‍රේණිය (Grade 8)',
      gradeGroup: '6-8',
      gradeLabel: 'Grade 8',
      mode: 'physical',
      centerId: 'nanasa',
      location: 'නැණස — කොටියාකුඹුර (Physical)',
    },
    {
      id: 'sat-g6',
      day: 'Saturday',
      time: '9:30 AM - 11:30 AM',
      title: '6 ශ්‍රේණිය (Grade 6)',
      gradeGroup: '6-8',
      gradeLabel: 'Grade 6',
      mode: 'physical',
      centerId: 'nanasa',
      location: 'නැණස — කොටියාකුඹුර (Physical)',
    },
    {
      id: 'sat-g7',
      day: 'Saturday',
      time: '11:30 AM - 1:30 PM',
      title: '7 ශ්‍රේණිය (Grade 7)',
      gradeGroup: '6-8',
      gradeLabel: 'Grade 7',
      mode: 'physical',
      centerId: 'nanasa',
      location: 'නැණස — කොටියාකුඹුර (Physical)',
    },
    {
      id: 'sat-g9',
      day: 'Saturday',
      time: '1:30 PM - 5:30 PM',
      title: '9 ශ්‍රේණිය (Grade 9)',
      gradeGroup: '9-10',
      gradeLabel: 'Grade 9',
      mode: 'physical',
      centerId: 'nanasa',
      location: 'නැණස — කොටියාකුඹුර (Physical)',
    },
    {
      id: 'sun-g11',
      day: 'Sunday',
      time: '7:30 AM - 12:30 PM',
      title: '11 ශ්‍රේණිය (Grade 11 - O/L)',
      gradeGroup: '11',
      gradeLabel: 'Grade 11 (O/L)',
      mode: 'physical',
      centerId: 'nanasa',
      location: 'නැණස — කොටියාකුඹුර (Physical)',
    },
    {
      id: 'sun-g10',
      day: 'Sunday',
      time: '1:00 PM - 5:30 PM',
      title: '10 ශ්‍රේණිය (Grade 10)',
      gradeGroup: '9-10',
      gradeLabel: 'Grade 10',
      mode: 'physical',
      centerId: 'nanasa',
      location: 'නැණස — කොටියාකුඹුර (Physical)',
    },
  ];

  const CENTERS = [
    {
      id: 'nanasa',
      name: 'නැණස අධ්‍යාපන ආයතනය — කොටියාකුඹුර (Physical)',
      address: 'වායුසමනය කරන ලද සුවපහසු පන්ති කාමර (A/C Hall), කොටියාකුඹුර',
      zoomUrl: 'https://zoom.us/j/84290353445',
      passcode: 'NAMAL2027',
      phone: '070 381 9697',
    },
    {
      id: 'zoom-main',
      name: 'Online Zoom Classroom (Grade 9 - 11 O/L)',
      address: 'Live Interactive Whiteboard Stream + Recorded Videos',
      zoomUrl: 'https://zoom.us/j/84290353445',
      passcode: 'NAMAL2027',
      phone: '+94 70 381 9697 (WhatsApp Desk)',
    },
    {
      id: 'zoom-junior',
      name: 'Online Zoom Classroom (Grade 6 - 8)',
      address: 'Interactive Junior Maths Session + Weekly PDF Tutes',
      zoomUrl: 'https://zoom.us/j/81945022890',
      passcode: 'JUNIOR68',
      phone: '+94 70 381 9697 (WhatsApp Desk)',
    },
  ];

  const LESSONS = [
    {
      id: 'les-04',
      grade: 'Grade 11',
      topic: 'Trigonometry',
      title: 'Lesson 04: ත්‍රිකෝණමිතිය (Trigonometry) - Full Theory',
      duration: '1h 42m',
      date: 'March 14, 2026',
      thumb: 'assets/lesson-trigonometry.jpg',
      chapters: ['00:00 Trigonometric Ratios (sin, cos, tan)', '24:15 Angle of Elevation & Depression', '58:40 Past Paper Worked Examples (2021-2024)'],
      tuteName: 'Grade 11 - Tute 04 (Trigonometry).pdf',
    },
    {
      id: 'les-05',
      grade: 'Grade 11',
      topic: 'Algebra',
      title: 'Lesson 05: වර්ගජ සමීකරණ (Quadratic Equations)',
      duration: '1h 28m',
      date: 'March 18, 2026',
      thumb: 'assets/lesson-quadratic.jpg',
      chapters: ['00:00 Factorisation Method', '29:10 Completing the Square', '54:20 Quadratic Formula & Graph Roots'],
      tuteName: 'Grade 11 - Tute 05 (Quadratic Equations).pdf',
    },
    {
      id: 'les-06',
      grade: 'Grade 11',
      topic: 'Geometry',
      title: 'Lesson 06: වෘත්ත ජ්‍යාමිතිය (Circle Geometry Theorems)',
      duration: '1h 55m',
      date: 'March 21, 2026',
      thumb: 'assets/lesson-geometry.jpg',
      chapters: ['00:00 Angle at Center = 2 × Inscribed Angle', '38:00 Cyclic Quadrilaterals', '1:12:30 Alternate Segment Theorem Riders'],
      tuteName: 'Grade 11 - Tute 06 (Circle Theorems).pdf',
    },
    {
      id: 'les-07',
      grade: 'Grade 11',
      topic: 'Statistics',
      title: 'Lesson 07: සම්භාවිතාව හා සංඛ්‍යානය (Statistics & Probability)',
      duration: '1h 34m',
      date: 'March 24, 2026',
      thumb: 'assets/lesson-statistics.jpg',
      chapters: ['00:00 Tree Diagrams & Independent Events', '41:10 Histograms & Frequency Polygons', '1:08:00 O/L Structured Questions'],
      tuteName: 'Grade 11 - Tute 07 (Probability & Stats).pdf',
    },
    {
      id: 'les-g10-01',
      grade: 'Grade 10',
      topic: 'Algebra',
      title: 'Grade 10: සමගාමී සමීකරණ (Simultaneous Equations)',
      duration: '1h 18m',
      date: 'March 16, 2026',
      thumb: 'assets/lesson-quadratic.jpg',
      chapters: ['00:00 Elimination Method', '31:00 Substitution Method', '52:40 Word Problems'],
      tuteName: 'Grade 10 - Simultaneous Equations Tute.pdf',
    },
    {
      id: 'les-g9-01',
      grade: 'Grade 9',
      topic: 'Geometry',
      title: 'Grade 9: සමාන්තර රේඛා හා කෝණ (Parallel Lines & Angles)',
      duration: '1h 12m',
      date: 'March 12, 2026',
      thumb: 'assets/lesson-geometry.jpg',
      chapters: ['00:00 Alternate & Corresponding Angles', '34:00 Exterior Angles of Triangles', '50:00 Practice Exercises'],
      tuteName: 'Grade 9 - Geometry Angles Tute.pdf',
    },
    {
      id: 'les-g8-01',
      grade: 'Grade 8',
      topic: 'Trigonometry',
      title: 'Grade 8: පයිතගරස් ප්‍රමේයය (Pythagoras Theorem Basics)',
      duration: '58m',
      date: 'March 10, 2026',
      thumb: 'assets/lesson-trigonometry.jpg',
      chapters: ['00:00 Right-Angled Triangles', '22:15 Finding Hypotenuse & Sides', '41:00 Real-World Applications'],
      tuteName: 'Grade 8 - Pythagoras Tute.pdf',
    },
    {
      id: 'les-g7-01',
      grade: 'Grade 7',
      topic: 'Statistics',
      title: 'Grade 7: දත්ත නිරූපණය (Data Representation & Graphs)',
      duration: '52m',
      date: 'March 08, 2026',
      thumb: 'assets/lesson-statistics.jpg',
      chapters: ['00:00 Bar Charts & Pie Charts', '24:00 Mean, Median & Mode', '39:30 Worksheet Solutions'],
      tuteName: 'Grade 7 - Data & Graphs Tute.pdf',
    },
  ];

  const TUTES = [
    {
      id: 'tute-04',
      name: 'Grade 11 - Tute 04 (Trigonometry).pdf',
      category: 'tute',
      grade: 'Grade 11',
      size: '2.4 MB',
      pages: '18 Pages',
      summary: 'Complete theory summary, trig identities table, and 35 graded problems.',
    },
    {
      id: 'eval-02',
      name: 'Monthly Evaluation Paper 02.pdf',
      category: 'paper',
      grade: 'Grade 11',
      size: '1.8 MB',
      pages: '12 Pages',
      summary: 'Part I (25 short questions) & Part II (6 structured O/L essays).',
    },
    {
      id: 'past-ol',
      name: 'Past Papers & Marking Scheme.pdf',
      category: 'past',
      grade: 'Grade 11',
      size: '4.1 MB',
      pages: '44 Pages',
      summary: 'G.C.E. O/L Mathematics 2020–2025 official marking guidelines & examiner tips.',
    },
    {
      id: 'tute-05',
      name: 'Quadratic Equations Formula & Practice Tute.pdf',
      category: 'tute',
      grade: 'Grade 11',
      size: '1.9 MB',
      pages: '14 Pages',
      summary: 'Step-by-step completing the square, discriminant rules, and word problems.',
    },
    {
      id: 'tute-06',
      name: 'Circle Geometry Theorems Rider Pack.pdf',
      category: 'tute',
      grade: 'Grade 11',
      size: '2.7 MB',
      pages: '22 Pages',
      summary: 'All 12 O/L circle theorems with color-coded proof templates.',
    },
    {
      id: 'eval-03',
      name: 'March Speed Revision Model Paper 03.pdf',
      category: 'paper',
      grade: 'Grade 11',
      size: '1.5 MB',
      pages: '10 Pages',
      summary: 'Timed 2-hour exam simulation paper with answer key.',
    },
  ];

  const QUIZ_QUESTIONS = [
    {
      id: 'q1',
      text: '1. Solve the quadratic equation x² + 5x + 6 = 0 (වර්ගජ සමීකරණය විසඳන්න):',
      options: ['x = -2 or x = -3', 'x = 2 or x = 3', 'x = -1 or x = -6', 'x = 1 or x = -6'],
      correct: 0,
      explanation: '(x + 2)(x + 3) = 0, therefore x = -2 or x = -3.',
    },
    {
      id: 'q2',
      text: '2. In a right-angled triangle, if Opposite = 3 cm and Hypotenuse = 5 cm, what is sin θ?',
      options: ['3 / 4', '4 / 5', '3 / 5', '5 / 3'],
      correct: 2,
      explanation: 'sin θ = Opposite / Hypotenuse = 3 / 5 = 0.6.',
    },
    {
      id: 'q3',
      text: '3. If the central angle subtended by an arc is 110°, what is the angle at the circumference (පරිධිය මත ආපාත කෝණය)?',
      options: ['220°', '55°', '70°', '90°'],
      correct: 1,
      explanation: 'Angle at the center is twice the angle at the circumference: 110° ÷ 2 = 55°.',
    },
    {
      id: 'q4',
      text: '4. A fair die is rolled once. What is the probability of getting a prime number (ප්‍රථමක සංඛ්‍යාවක් ලැබීමේ සම්භාවිතාව)?',
      options: ['1 / 6', '1 / 3', '1 / 2', '2 / 3'],
      correct: 2,
      explanation: 'Prime numbers on a die are {2, 3, 5}, so P = 3/6 = 1/2.',
    },
  ];

  const ATTENDANCE_LOG = [];

  /* ---------- Persistent App State (Real Data Only) ---------- */
  const defaultState = {
    profileCreated: false,
    student: {
      name: '',
      id: '',
      grade: 'Grade 11 - O/L',
      school: '',
      center: 'නැණස — කොටියාකුඹුර (Physical)',
      phone: '',
      guardian: '',
    },
    watchedLessons: [],
    tasks: [
      { id: 't1', title: 'Complete weekly Maths Tute exercises before class', due: 'Weekly Homework', done: false },
      { id: 't2', title: 'Submit Monthly Class Fee Slip or WhatsApp 070 381 9697', due: 'Monthly Fee', done: false },
    ],
    receipts: [],
    marks: [],
    attendanceLog: [],
    quizAnswers: {},
    quizSubmitted: false,
  };

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return structuredClone(defaultState);
      const parsed = JSON.parse(saved);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        student: { ...defaultState.student, ...(parsed.student || {}) },
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let selectedScheduleGrade = 'all';
  let selectedSlotId = 'sun-g11';
  let selectedTuteCat = 'all';

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  /* ---------- Utilities: Toast, Modal, Real PDF Generator, QR SVG ---------- */
  function showToast(message, type = 'default') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function openModal(title, htmlContent, wide = false) {
    const overlay = document.getElementById('modal-overlay');
    const box = document.getElementById('modal-box');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = htmlContent;
    box.classList.toggle('modal-wide', wide);
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  // Pure JS Minimal Valid PDF 1.4 Generator so every Download button produces a genuine .pdf file
  function escapePdfText(str) {
    return String(str)
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function downloadRealPdf(filename, heading, lines) {
    const safeLines = [
      'NAMAL SIR | MATHS CLASSES - STUDENT LMS PORTAL',
      '====================================================================',
      heading,
      `Student: ${state.student.name} (${state.student.id}) | ${state.student.grade}`,
      '--------------------------------------------------------------------',
      ...lines,
      '',
      'WhatsApp Support: +94 70 381 9697 | Gampaha • Colombo • Kurunegala • Zoom',
    ];

    let stream = 'BT\n/F1 12 Tf\n50 760 Td\n16 TL\n';
    safeLines.forEach((line, idx) => {
      if (idx === 0) stream += `(${escapePdfText(line)}) Tj\n`;
      else stream += `T* (${escapePdfText(line)}) Tj\n`;
    });
    stream += 'ET';

    const objs = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
      `4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objs.forEach((obj) => {
      offsets.push(pdf.length);
      pdf += obj;
    });
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objs.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Downloaded ${filename}`, 'success');
  }

  // Deterministic Crisp QR SVG (21x21 Version-1 Matrix with genuine finder patterns)
  function createQrSvg(seedText, size = 132) {
    const n = 21;
    const grid = Array.from({ length: n }, () => Array(n).fill(false));

    function drawFinder(r0, c0) {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = border || inner;
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, n - 7);
    drawFinder(n - 7, 0);

    // Timing patterns
    for (let i = 8; i < n - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // Deterministic data bits from student ID
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const inFinder =
          (r < 8 && c < 8) ||
          (r < 8 && c >= n - 8) ||
          (r >= n - 8 && c < 8) ||
          r === 6 ||
          c === 6;
        if (!inFinder) {
          hash ^= (r * 31 + c * 17);
          hash = Math.imul(hash, 16777619);
          grid[r][c] = (hash >>> 0) % 100 < 48;
        }
      }
    }

    let rects = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c]) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" rx="0.12" fill="#0d2140"/>`;
        }
      }
    }

    return `<svg viewBox="0 0 ${n} ${n}" width="${size}" height="${size}" role="img" aria-label="QR Code for ${seedText}">${rects}</svg>`;
  }

  /* ---------- Navigation & Shell Sync ---------- */
  const PAGE_TITLES = {
    dashboard: 'Student Dashboard',
    schedule: 'Class Timetable & Schedule',
    lessons: 'Recorded Video Lessons',
    tutes: 'Tutes & Papers',
    payments: 'Payments, Attendance & Marks',
    quiz: 'Quiz & Marks',
    profile: 'Student Profile',
  };

  function showLandingView() {
    document.getElementById('landing-view').classList.remove('view-hidden');
    document.getElementById('lms-view').classList.add('view-hidden');
    if (window.location.hash !== '#home') {
      history.replaceState(null, '', '#home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function enterLms(pageId = 'dashboard', gradePreset = null) {
    if (!state.profileCreated) {
      openAuthModal('register', pageId, gradePreset);
      return;
    }
    document.getElementById('landing-view').classList.add('view-hidden');
    document.getElementById('lms-view').classList.remove('view-hidden');
    if (gradePreset) {
      selectedScheduleGrade = gradePreset;
      document.querySelectorAll('#schedule-grade-tabs .tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.grade === gradePreset);
      });
      renderSchedule();
    }
    navigateTo(pageId);
  }

  function navigateTo(pageId) {
    if (!PAGE_TITLES[pageId]) pageId = 'dashboard';
    if (!state.profileCreated) {
      openAuthModal('register', pageId, null);
      return;
    }
    document.getElementById('landing-view').classList.add('view-hidden');
    document.getElementById('lms-view').classList.remove('view-hidden');
    document.querySelectorAll('.page-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `page-${pageId}`);
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.page === pageId);
    });
    document.getElementById('topbar-title').textContent = PAGE_TITLES[pageId];
    document.body.classList.remove('sidebar-mobile-open');
    if (window.location.hash !== `#${pageId}`) {
      history.replaceState(null, '', `#${pageId}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const GRADE_SCHEDULE_MAP = {
    'Grade 6': { time: 'Saturday 9:30 AM', sub: '6 ශ්‍රේණිය (9:30 - 11:30 AM) • නැණස — කොටියාකුඹුර' },
    'Grade 7': { time: 'Saturday 11:30 AM', sub: '7 ශ්‍රේණිය (11:30 AM - 1:30 PM) • නැණස — කොටියාකුඹුර' },
    'Grade 8': { time: 'Saturday 7:30 AM', sub: '8 ශ්‍රේණිය (7:30 - 9:30 AM) • නැණස — කොටියාකුඹුර' },
    'Grade 9': { time: 'Saturday 1:30 PM', sub: '9 ශ්‍රේණිය (1:30 - 5:30 PM) • නැණස — කොටියාකුඹුර' },
    'Grade 10': { time: 'Sunday 1:00 PM', sub: '10 ශ්‍රේණිය (1:00 - 5:30 PM) • නැණස — කොටියාකුඹුර' },
    'Grade 11 - O/L': { time: 'Sunday 7:30 AM', sub: '11 ශ්‍රේණිය (7:30 AM - 12:30 PM) • නැණස — කොටියාකුඹුර' },
  };

  function syncStudentIdentity() {
    const s = state.student;
    const displayName = s.name || 'New Student';
    const displayId = s.id || 'Not Registered';
    document.getElementById('welcome-heading').textContent = `Welcome, ${displayName} (${s.grade})`;
    document.getElementById('topbar-student-name').textContent = displayName;
    document.getElementById('sidebar-student-grade').textContent = s.grade;
    document.getElementById('id-card-name').textContent = displayName;
    document.getElementById('id-card-grade').textContent = s.grade.replace(' - O/L', '');
    document.getElementById('profile-display-name').textContent = displayName;
    document.getElementById('profile-display-grade').textContent = `${s.grade} • ${displayId}`;
    const centerEl = document.getElementById('profile-display-center');
    if (centerEl) centerEl.textContent = s.center || 'නැණස — කොටියාකුඹුර';

    // Update Student ID card ID line
    const idList = document.querySelector('.id-details-list');
    if (idList) {
      idList.innerHTML = `
        <div>• <strong>STUDENT ID:</strong> ${displayId}</div>
        <div>• <strong>Name:</strong> <span id="id-card-name">${displayName}</span></div>
        <div>• <strong>Grade:</strong> <span id="id-card-grade">${s.grade.replace(' - O/L', '')}</span> • <span class="status-active-text">Active</span></div>
      `;
    }

    // Update Next Physical Class to match student's exact Grade schedule at Nanasa Kotiyakumbura
    const sched = GRADE_SCHEDULE_MAP[s.grade] || GRADE_SCHEDULE_MAP['Grade 11 - O/L'];
    const nextTimeEl = document.getElementById('dash-next-class-time');
    const nextSubEl = document.getElementById('dash-next-class-sub');
    if (nextTimeEl) nextTimeEl.textContent = sched.time;
    if (nextSubEl) nextSubEl.textContent = sched.sub;

    document.getElementById('pf-name').value = s.name;
    document.getElementById('pf-grade').value = s.grade;
    document.getElementById('pf-school').value = s.school;
    document.getElementById('pf-center').value = s.center;
    document.getElementById('pf-phone').value = s.phone;
    document.getElementById('pf-guardian').value = s.guardian;
  }

  function computeAverageScore() {
    if (!state.marks.length) return null;
    const sum = state.marks.reduce((acc, m) => acc + m.score, 0);
    return Math.round(sum / state.marks.length);
  }

  function syncDashboardStats() {
    const pendingCount = state.tasks.filter((t) => !t.done).length;
    const avg = computeAverageScore();
    const myLogs = ATTENDANCE_LOG.filter((a) => !state.student.id || !a.studentId || a.studentId === state.student.id);
    const attendText = myLogs.length ? `${myLogs.length} Days` : '0 Days';

    document.getElementById('stat-tasks-val').textContent = String(pendingCount);
    document.getElementById('stat-attendance-val').textContent = attendText;
    document.getElementById('stat-quiz-val').textContent = avg === null ? '—' : `${avg}%`;
    document.getElementById('quiz-avg-pill').textContent = avg === null ? 'No Quizzes Completed Yet' : `Current Average: ${avg}%`;
  }

  /* ---------- 1. Dashboard Modals (Zoom & Pending Tasks) ---------- */
  function openZoomModal(title = 'Grade 11 - Quadratic Equations (වර්ගජ සමීකරණ)', url = 'https://zoom.us/j/84290353445', passcode = 'NAMAL11') {
    const html = `
      <div style="display:grid;gap:14px;">
        <div style="padding:14px 16px;border-radius:12px;background:var(--blue-50);border:1px solid var(--blue-100);">
          <div style="font-size:0.75rem;font-weight:800;color:var(--blue-700);text-transform:uppercase;letter-spacing:0.05em;">Live Zoom Classroom Ready</div>
          <div style="font-size:1.02rem;font-weight:800;color:var(--navy-900);margin-top:4px;">${title}</div>
          <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:4px;">Instructor: Namal Sir • Audio &amp; Interactive Whiteboard Active</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:0.84rem;">
          <div style="padding:12px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-light);">
            <div style="font-size:0.72rem;color:var(--text-muted);font-weight:700;">MEETING LINK</div>
            <div style="font-weight:700;color:var(--blue-700);margin-top:3px;word-break:break-all;">${url}</div>
          </div>
          <div style="padding:12px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-light);">
            <div style="font-size:0.72rem;color:var(--text-muted);font-weight:700;">PASSCODE</div>
            <div style="font-weight:800;color:var(--navy-900);margin-top:3px;">${passcode}</div>
          </div>
        </div>
        <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
          <button class="btn btn-outline" id="modal-copy-zoom">Copy Zoom Link</button>
          <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="modal-launch-zoom">Open Zoom Meeting</a>
        </div>
      </div>
    `;
    openModal('Join Live Zoom Class', html);
    document.getElementById('modal-copy-zoom').addEventListener('click', () => {
      navigator.clipboard?.writeText(url).catch(() => {});
      showToast('Zoom link copied to clipboard!', 'success');
    });
  }

  function openTasksModal() {
    const renderTaskItems = () =>
      state.tasks
        .map(
          (t) => `
        <label style="display:flex;align-items:flex-start;gap:12px;padding:12px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-light);cursor:pointer;">
          <input type="checkbox" data-task-id="${t.id}" ${t.done ? 'checked' : ''} style="margin-top:4px;width:16px;height:16px;accent-color:var(--blue-600);" />
          <div style="flex:1;">
            <div style="font-size:0.88rem;font-weight:700;color:var(--navy-900);${t.done ? 'text-decoration:line-through;opacity:0.6;' : ''}">${t.title}</div>
            <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;">${t.done ? 'Completed ✓' : t.due}</div>
          </div>
        </label>`
        )
        .join('');

    openModal('My Pending Tasks & Homework', `<div id="modal-task-list" style="display:grid;gap:10px;">${renderTaskItems()}</div>`);

    document.getElementById('modal-task-list').addEventListener('change', (e) => {
      const id = e.target.dataset.taskId;
      if (!id) return;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.done = e.target.checked;
        saveState();
        syncDashboardStats();
        openTasksModal();
      }
    });
  }

  /* ---------- 2. Schedule & Timetable Renderer ---------- */
  function renderSchedule() {
    const grid = document.getElementById('timetable-grid');
    const filtered = TIMETABLE.filter(
      (slot) => selectedScheduleGrade === 'all' || slot.gradeGroup === selectedScheduleGrade
    );

    if (!filtered.some((s) => s.id === selectedSlotId) && filtered.length) {
      selectedSlotId = filtered[0].id;
    }

    grid.innerHTML = DAYS.map((day) => {
      const daySlots = filtered.filter((s) => s.day === day);
      const slotsHtml = daySlots.length
        ? daySlots
            .map(
              (slot) => `
          <button class="class-slot ${slot.mode} ${slot.id === selectedSlotId ? 'selected' : ''}" data-slot-id="${slot.id}">
            <div class="slot-head">
              <span class="slot-day-mini">${slot.day}</span>
              ${slot.time}
            </div>
            <div class="slot-body">
              <div class="slot-title">${slot.title}</div>
              <div class="slot-loc">${slot.location}</div>
            </div>
          </button>`
            )
            .join('')
        : `<div class="empty-slot-msg">No classes</div>`;

      return `
        <div class="day-col">
          <div class="day-header ${day === 'Friday' ? 'today' : ''}">${day}</div>
          <div class="day-body">${slotsHtml}</div>
        </div>`;
    }).join('');

    grid.querySelectorAll('.class-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlotId = btn.dataset.slotId;
        renderSchedule();
      });
    });

    const activeSlot = TIMETABLE.find((s) => s.id === selectedSlotId);
    const summaryEl = document.getElementById('selected-slot-summary');
    if (activeSlot) {
      summaryEl.textContent = `Selected: ${activeSlot.day} (${activeSlot.time}) — ${activeSlot.title} • ${activeSlot.location}`;
    }

    const centersGrid = document.getElementById('center-details-grid');
    centersGrid.innerHTML = CENTERS.slice(0, 4)
      .map((c) => {
        const isHighlighted = activeSlot && activeSlot.centerId === c.id;
        return `
        <div class="center-item ${isHighlighted ? 'highlighted' : ''}">
          <div class="center-item-head">
            <svg class="center-pin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <div>
              <div class="center-name">${c.name}</div>
              <div class="center-addr">${c.address}</div>
            </div>
          </div>
          <div class="zoom-link-row">
            <span class="zoom-link-text">${c.zoomUrl}</span>
            <button class="btn btn-secondary btn-sm copy-center-zoom" data-url="${c.zoomUrl}">Copy</button>
          </div>
        </div>`;
      })
      .join('');

    centersGrid.querySelectorAll('.copy-center-zoom').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.url).catch(() => {});
        showToast('Class Zoom link copied!', 'success');
      });
    });
  }

  /* ---------- 3. Recorded Video Lessons & Player Modal ---------- */
  function openLessonPlayer(lessonId) {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    if (!lesson) return;
    const isWatched = state.watchedLessons.includes(lesson.id);

    const html = `
      <div style="display:grid;gap:16px;">
        <div style="position:relative;border-radius:14px;overflow:hidden;background:#0d2140;aspect-ratio:16/9;">
          <img src="${lesson.thumb}" alt="${lesson.title}" style="width:100%;height:100%;object-fit:cover;opacity:0.92;" />
          <div id="sim-player-overlay" style="position:absolute;inset:0;background:linear-gradient(to top, rgba(13,33,64,0.88) 0%, transparent 55%);display:flex;flex-direction:column;justify-content:flex-end;padding:18px;color:#fff;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
              <button class="btn btn-primary btn-sm" id="sim-play-toggle">▶ Play Lesson</button>
              <span id="sim-time-label" style="font-size:0.8rem;font-weight:700;">00:00 / ${lesson.duration}</span>
              <select id="sim-speed-select" style="margin-left:auto;background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:6px;padding:4px 8px;font-size:0.76rem;font-weight:700;">
                <option value="1" style="color:#132847;">1.0x</option>
                <option value="1.25" style="color:#132847;">1.25x</option>
                <option value="1.5" style="color:#132847;">1.5x</option>
                <option value="2" style="color:#132847;">2.0x</option>
              </select>
            </div>
            <input type="range" id="sim-scrub" min="0" max="100" value="18" style="width:100%;accent-color:#3d8ef0;cursor:pointer;" />
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div>
            <span class="badge badge-blue">${lesson.grade} • ${lesson.topic}</span>
            <span style="font-size:0.78rem;color:var(--text-muted);margin-left:8px;">Recorded ${lesson.date}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="player-dl-tute">Download Tute PDF</button>
            <button class="btn ${isWatched ? 'btn-outline' : 'btn-primary'} btn-sm" id="player-mark-done">
              ${isWatched ? '✓ Completed' : 'Mark as Completed'}
            </button>
          </div>
        </div>

        <div style="background:var(--bg-subtle);border:1px solid var(--border-light);border-radius:12px;padding:14px;">
          <div style="font-size:0.82rem;font-weight:800;color:var(--navy-900);margin-bottom:8px;">Lesson Chapters</div>
          <div style="display:grid;gap:6px;">
            ${lesson.chapters
              .map(
                (ch, i) => `
              <button class="chapter-jump" data-pct="${i * 33 + 5}" style="text-align:left;padding:8px 10px;border-radius:8px;background:#fff;border:1px solid var(--border-light);font-size:0.8rem;font-weight:600;color:var(--navy-900);">
                ${ch}
              </button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    openModal(lesson.title, html, true);

    let playing = false;
    let timer = null;
    const playBtn = document.getElementById('sim-play-toggle');
    const scrub = document.getElementById('sim-scrub');
    const timeLabel = document.getElementById('sim-time-label');

    function updateTimeText() {
      const mins = Math.floor((Number(scrub.value) / 100) * 90);
      const mm = String(Math.floor(mins / 60)).padStart(1, '0');
      const ss = String(mins % 60).padStart(2, '0');
      timeLabel.textContent = `${mm}h ${ss}m / ${lesson.duration}`;
    }
    updateTimeText();

    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Pause Lesson' : '▶ Play Lesson';
      if (playing) {
        timer = setInterval(() => {
          if (!document.getElementById('sim-scrub')) {
            clearInterval(timer);
            return;
          }
          scrub.value = Math.min(100, Number(scrub.value) + 1);
          updateTimeText();
          if (Number(scrub.value) >= 100) {
            playing = false;
            playBtn.textContent = '▶ Replay Lesson';
            clearInterval(timer);
          }
        }, 700);
      } else {
        clearInterval(timer);
      }
    });

    scrub.addEventListener('input', updateTimeText);
    document.querySelectorAll('.chapter-jump').forEach((btn) => {
      btn.addEventListener('click', () => {
        scrub.value = btn.dataset.pct;
        updateTimeText();
        showToast(`Jumped to ${btn.textContent.trim()}`);
      });
    });

    document.getElementById('player-dl-tute').addEventListener('click', () => {
      downloadRealPdf(lesson.tuteName, lesson.title, [
        `Topic: ${lesson.topic} (${lesson.grade})`,
        'Chapters covered in this recording:',
        ...lesson.chapters.map((c) => `  - ${c}`),
        '',
        'Practice Homework: Solve Exercise 4.1 Q1 to Q8 before next live class.',
      ]);
    });

    document.getElementById('player-mark-done').addEventListener('click', () => {
      if (state.watchedLessons.includes(lesson.id)) {
        state.watchedLessons = state.watchedLessons.filter((id) => id !== lesson.id);
      } else {
        state.watchedLessons.push(lesson.id);
        showToast('Lesson marked as completed!', 'success');
      }
      saveState();
      renderLessons();
      openLessonPlayer(lesson.id);
    });
  }

  function renderLessons() {
    const gradeVal = document.getElementById('lesson-grade-select').value;
    const topicVal = document.getElementById('lesson-topic-select').value;
    const query = document.getElementById('lesson-search-input').value.trim().toLowerCase();

    const filtered = LESSONS.filter((l) => {
      const matchGrade = gradeVal === 'all' || l.grade === gradeVal;
      const matchTopic = topicVal === 'all' || l.topic === topicVal;
      const matchQuery =
        !query ||
        l.title.toLowerCase().includes(query) ||
        l.topic.toLowerCase().includes(query) ||
        l.grade.toLowerCase().includes(query);
      return matchGrade && matchTopic && matchQuery;
    });

    document.getElementById('lessons-count-badge').textContent = `${filtered.length} Lesson${filtered.length === 1 ? '' : 's'} Available`;

    const grid = document.getElementById('lessons-grid');
    if (!filtered.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;padding:36px;color:var(--text-secondary);">No recorded lessons match your current filter. Try selecting "All Grades".</div>`;
    } else {
      grid.innerHTML = filtered
        .map((l) => {
          const watched = state.watchedLessons.includes(l.id);
          return `
          <article class="lesson-card" data-lesson-id="${l.id}">
            <div class="lesson-thumb-wrap">
              <img src="${l.thumb}" alt="${l.title}" loading="lazy" />
              <div class="play-overlay">
                <span class="play-btn-circle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                </span>
              </div>
              ${watched ? `<span class="lesson-done-tag">✓ Watched</span>` : ''}
              <span class="lesson-duration">${l.duration}</span>
            </div>
            <div class="lesson-body">
              <div class="lesson-topic-tag">${l.grade} • ${l.topic}</div>
              <h3 class="lesson-title">${l.title}</h3>
              <div class="lesson-footer">
                <span>${l.date}</span>
                <span style="color:var(--blue-600);font-weight:700;">Watch Lesson →</span>
              </div>
            </div>
          </article>`;
        })
        .join('');

      grid.querySelectorAll('.lesson-card').forEach((card) => {
        card.addEventListener('click', () => openLessonPlayer(card.dataset.lessonId));
      });
    }

    // Sidebar Study Materials
    const sideTutes = document.getElementById('sidebar-tutes-list');
    sideTutes.innerHTML = TUTES.slice(0, 4)
      .map(
        (t) => `
      <button class="tute-item" data-tute-id="${t.id}">
        <span class="tute-dl-icon">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </span>
        <div>
          <div class="tute-name">${t.name}</div>
          <div class="tute-meta">${t.pages} • ${t.size}</div>
        </div>
      </button>`
      )
      .join('');

    sideTutes.querySelectorAll('.tute-item').forEach((btn) => {
      btn.addEventListener('click', () => triggerTuteDownload(btn.dataset.tuteId));
    });
  }

  /* ---------- 4. Tutes & Papers Library ---------- */
  function triggerTuteDownload(tuteId) {
    const t = TUTES.find((item) => item.id === tuteId) || TUTES[0];
    if (t.pdfUrl || t.pdfDataUrl) {
      const a = document.createElement('a');
      a.href = t.pdfUrl || t.pdfDataUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.download = t.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`Opening ${t.name}`, 'success');
      return;
    }
    downloadRealPdf(t.name, t.name.replace('.pdf', ''), [
      `Grade: ${t.grade} | Length: ${t.pages}`,
      `Summary: ${t.summary}`,
      '',
      'Key Revision Notes:',
      '1. Standard Quadratic Form: ax^2 + bx + c = 0',
      '2. Quadratic Formula: x = (-b +/- sqrt(b^2 - 4ac)) / 2a',
      '3. Trigonometry Ratios: sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj',
      '4. Pythagoras Theorem: a^2 + b^2 = c^2',
    ]);
  }

  function renderTutesPage() {
    const grid = document.getElementById('tutes-full-grid');
    const items = TUTES.filter((t) => selectedTuteCat === 'all' || t.category === selectedTuteCat);
    grid.innerHTML = items
      .map(
        (t) => `
      <article class="card tute-full-card">
        <div class="tute-card-top">
          <div class="pdf-icon-box" style="width:44px;height:52px;">
            <span class="pdf-tag">PDF</span>
          </div>
          <div>
            <span class="badge badge-blue" style="margin-bottom:6px;">${t.grade}</span>
            <h3 style="font-size:0.92rem;font-weight:800;color:var(--navy-900);line-height:1.35;">${t.name}</h3>
          </div>
        </div>
        <p style="font-size:0.8rem;color:var(--text-secondary);">${t.summary}</p>
        <div class="tute-card-actions">
          <span style="font-size:0.75rem;color:var(--text-muted);font-weight:600;">${t.pages} • ${t.size}</span>
          <button class="btn btn-primary btn-sm dl-tute-full" data-tute-id="${t.id}">Download PDF</button>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.dl-tute-full').forEach((btn) => {
      btn.addEventListener('click', () => triggerTuteDownload(btn.dataset.tuteId));
    });
  }

  /* ---------- 5. Payments, QR ID & Progress Tracking ---------- */
  function renderPaymentsAndChart() {
    // QR codes
    const qrBig = document.getElementById('student-qr-container');
    const qrMini = document.getElementById('mini-qr-container');
    const sid = state.student.id || 'NEW-STUDENT';
    qrBig.innerHTML = createQrSvg(`NAMAL-SIR:${sid}`, 130);
    qrMini.innerHTML = createQrSvg(`ATTEND:${sid}`, 54);

    // Receipts table (Real Data Only)
    const tbody = document.getElementById('receipt-table-body');
    if (!state.receipts.length) {
      tbody.innerHTML = `<tr><td colspan="2" style="text-align:center;color:var(--text-muted);padding:16px 8px;">No payment slips uploaded yet. Upload your slip above or send via WhatsApp 070 381 9697.</td></tr>`;
    } else {
      tbody.innerHTML = state.receipts
        .map((r) => {
          let badgeClass = 'badge-blue';
          let label = r.status;
          if (r.status === 'Verified') {
            badgeClass = 'badge-success';
            label = 'Verified ✓';
          } else if (r.status === 'Pending Verification' || r.status === 'Rejected') {
            badgeClass = 'badge-amber';
          }
          return `
          <tr>
            <td>
              <div style="color:var(--navy-900);font-weight:700;">${r.month}</div>
              <div style="font-size:0.72rem;color:var(--text-muted);">${r.amount} • ${r.method}</div>
            </td>
            <td><span class="badge ${badgeClass}">${label}</span></td>
          </tr>`;
        })
        .join('');
    }

    // Bar Chart (Real Marks Only)
    const chartData = state.marks.slice(-4);
    const chartEl = document.getElementById('progress-bar-chart');
    const labelsEl = document.getElementById('progress-bar-labels');

    chartEl.querySelectorAll('.bar-col, .empty-chart-msg').forEach((el) => el.remove());

    if (!chartData.length) {
      const msg = document.createElement('div');
      msg.className = 'empty-chart-msg';
      msg.style.cssText = 'margin:auto;text-align:center;font-size:0.8rem;color:var(--text-muted);padding:18px 12px;';
      msg.textContent = 'No exam or quiz marks yet. Complete a quiz or wait for Sir to publish scores.';
      chartEl.appendChild(msg);
      labelsEl.innerHTML = '';
    } else {
      const maxScore = Math.max(...chartData.map((d) => d.score));
      chartData.forEach((d) => {
        const col = document.createElement('div');
        col.className = 'bar-col';
        const isTop = d.score === maxScore && d.score >= 85;
        col.innerHTML = `
          <span class="bar-pct">${d.score}%</span>
          <div class="bar-fill ${isTop ? 'top-score' : ''}" style="height:${Math.max(12, d.score)}%;" title="${d.title}: ${d.score}%"></div>
        `;
        chartEl.appendChild(col);
      });
      labelsEl.innerHTML = chartData.map((d) => `<span>${d.label}</span>`).join('');
    }

    // Real QR attendance mini summary
    const attInfo = document.querySelector('.attendance-mini-info p');
    if (attInfo) {
      const myLogs = ATTENDANCE_LOG.filter((a) => !state.student.id || !a.studentId || a.studentId === state.student.id);
      attInfo.innerHTML = `Checked-in Days: <strong>${myLogs.length}</strong><br/>Status: <strong style="color:var(--emerald-600);">${myLogs.length ? 'Verified via QR' : 'Awaiting 1st Check-in'}</strong>`;
    }
  }

  function cloudPost(payload) {
    return fetch('/api/db', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
  }

  function handleSlipUpload(file) {
    if (!file) return;
    const month = document.getElementById('slip-month-select').value;
    const feeAmt = state.bankDetails?.fee || 'Rs. 3,500';
    const slip = {
      studentId: state.student.id || 'Student',
      studentName: state.student.name || 'Student',
      phone: state.student.phone || '',
      month,
      amount: feeAmt,
      status: 'Pending Verification',
      method: `Slip (${file.name.slice(0, 18)})`,
    };
    state.receipts.unshift(slip);
    const feeTask = state.tasks.find((t) => t.id === 't2');
    if (feeTask) feeTask.done = true;
    saveState();
    renderPaymentsAndChart();
    syncDashboardStats();
    cloudPost({ action: 'submit_slip', slip });
    showToast(`Payment slip uploaded for ${month} & synced to Sir!`, 'success');
  }

  function openOnlinePayModal() {
    const month = document.getElementById('slip-month-select').value;
    const feeAmt = state.bankDetails?.fee || 'Rs. 3,500';
    const html = `
      <div style="display:grid;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:14px;border-radius:12px;background:var(--blue-50);border:1px solid var(--blue-100);">
          <div>
            <div style="font-size:0.76rem;font-weight:700;color:var(--blue-700);">MONTHLY CLASS FEE</div>
            <div style="font-size:0.95rem;font-weight:800;color:var(--navy-900);">${month} — ${state.student.grade}</div>
          </div>
          <div style="font-size:1.2rem;font-weight:800;color:var(--navy-900);">${feeAmt}</div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button type="button" class="card pay-method-opt" data-method="LankaQR" style="padding:14px;text-align:center;border:2px solid var(--blue-600);background:var(--blue-50);">
            <div style="font-weight:800;color:var(--navy-900);">LankaQR</div>
            <div style="font-size:0.74rem;color:var(--text-secondary);margin-top:3px;">Instant Scan &amp; Pay</div>
          </button>
          <button type="button" class="card pay-method-opt" data-method="Visa / MasterCard" style="padding:14px;text-align:center;">
            <div style="font-weight:800;color:var(--navy-900);">Visa / MasterCard</div>
            <div style="font-size:0.74rem;color:var(--text-secondary);margin-top:3px;">Credit or Debit Card</div>
          </button>
        </div>

        <div id="lankaqr-preview" style="text-align:center;padding:12px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border-light);">
          <div style="margin:0 auto;width:118px;">${createQrSvg(`LANKAQR:NAMAL:${month}:3500`, 118)}</div>
          <div style="font-size:0.76rem;color:var(--text-secondary);margin-top:8px;">Scan using any Sri Lankan banking app (FriMi, Solo, Genie, BOC, ComBank)</div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button class="btn btn-outline" id="cancel-pay-btn">Cancel</button>
          <button class="btn btn-primary" id="confirm-pay-btn">Complete Payment (${feeAmt})</button>
        </div>
      </div>
    `;

    openModal('Pay Online via Card / LankaQR', html);
    let chosenMethod = 'LankaQR';

    document.querySelectorAll('.pay-method-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        chosenMethod = btn.dataset.method;
        document.querySelectorAll('.pay-method-opt').forEach((b) => {
          const active = b === btn;
          b.style.border = active ? '2px solid var(--blue-600)' : '1px solid var(--border-light)';
          b.style.background = active ? 'var(--blue-50)' : '#fff';
        });
      });
    });

    document.getElementById('cancel-pay-btn').addEventListener('click', closeModal);
    document.getElementById('confirm-pay-btn').addEventListener('click', () => {
      const slip = {
        studentId: state.student.id || 'Student',
        studentName: state.student.name || 'Student',
        phone: state.student.phone || '',
        month,
        amount: feeAmt,
        status: 'Verified',
        method: chosenMethod,
      };
      state.receipts.unshift(slip);
      const feeTask = state.tasks.find((t) => t.id === 't2');
      if (feeTask) feeTask.done = true;
      saveState();
      renderPaymentsAndChart();
      syncDashboardStats();
      cloudPost({ action: 'submit_slip', slip });
      closeModal();
      showToast(`${month} fee paid via ${chosenMethod} and synced to Cloud DB!`, 'success');
    });
  }

  function openAttendanceLogModal() {
    const rows = ATTENDANCE_LOG.map(
      (a) => `
      <tr>
        <td>${a.date}</td>
        <td>${a.session}</td>
        <td>${a.mode}</td>
        <td><span class="badge badge-success">${a.status}</span></td>
      </tr>`
    ).join('');

    openModal(
      'QR Code Attendance Log — March 2026',
      `
      <div style="display:flex;gap:14px;margin-bottom:14px;flex-wrap:wrap;">
        <span class="badge badge-success">Total Days: 12 / 12</span>
        <span class="badge badge-blue">Overall Attendance: 96%</span>
      </div>
      <table class="receipt-table">
        <thead><tr><th>Date</th><th>Class Session</th><th>Mode</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      `,
      true
    );
  }

  /* ---------- 6. Interactive Quiz & Marks ---------- */
  function renderQuizAndMarks() {
    const container = document.getElementById('quiz-questions-container');
    container.innerHTML = QUIZ_QUESTIONS.map((q) => {
      const selected = state.quizAnswers[q.id];
      const optsHtml = q.options
        .map((opt, idx) => {
          let cls = 'quiz-opt';
          if (state.quizSubmitted) {
            if (idx === q.correct) cls += ' correct';
            else if (selected === idx) cls += ' wrong';
          } else if (selected === idx) {
            cls += ' selected';
          }
          return `<button type="button" class="${cls}" data-qid="${q.id}" data-idx="${idx}">${opt}</button>`;
        })
        .join('');

      const expHtml = state.quizSubmitted
        ? `<div style="margin-top:10px;font-size:0.78rem;color:var(--emerald-600);font-weight:700;">Explanation: ${q.explanation}</div>`
        : '';

      return `
        <div class="quiz-question-card">
          <div class="quiz-q-text">${q.text}</div>
          <div class="quiz-options">${optsHtml}</div>
          ${expHtml}
        </div>`;
    }).join('');

    container.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.quizSubmitted) return;
        state.quizAnswers[btn.dataset.qid] = Number(btn.dataset.idx);
        renderQuizAndMarks();
      });
    });

    const marksBody = document.getElementById('marks-history-body');
    marksBody.innerHTML = state.marks
      .slice()
      .reverse()
      .map((m) => {
        const grade = m.score >= 75 ? 'A' : m.score >= 65 ? 'B' : m.score >= 55 ? 'C' : 'S';
        const badgeCls = m.score >= 75 ? 'badge-success' : 'badge-blue';
        return `
        <tr>
          <td>${m.title}</td>
          <td style="font-weight:800;color:var(--navy-900);">${m.score}%</td>
          <td><span class="badge ${badgeCls}">${grade}</span></td>
        </tr>`;
      })
      .join('');
  }

  function generateStudentId() {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `NS-2027-${rand}`;
  }

  function openAuthModal(mode = 'register', targetPage = 'dashboard', gradePreset = null) {
    if (mode === 'login' && state.profileCreated) {
      openModal(
        'Student LMS Portal Login',
        `
        <form id="lms-login-form" style="display:grid;gap:14px;">
          <p style="font-size:0.84rem;color:var(--text-secondary);">Sign in with your Namal Sir Maths Student ID or create a new student profile.</p>
          <div class="form-field">
            <label for="login-sid">Student ID</label>
            <input type="text" id="login-sid" class="text-input" value="${state.student.id}" placeholder="e.g. NS-2027-4812" required />
          </div>
          <div class="form-field">
            <label for="login-name">Student Name</label>
            <input type="text" id="login-name" class="text-input" value="${state.student.name}" placeholder="Enter your full name" required />
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;">
            <button type="button" id="switch-to-create-profile" class="btn btn-outline btn-sm">+ New Student Profile</button>
            <button type="submit" class="btn btn-primary">Enter Student LMS →</button>
          </div>
        </form>
        `
      );
      document.getElementById('switch-to-create-profile').addEventListener('click', () => openAuthModal('register', targetPage, gradePreset));
      document.getElementById('lms-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        state.student.id = document.getElementById('login-sid').value.trim() || state.student.id;
        state.student.name = document.getElementById('login-name').value.trim() || state.student.name;
        state.profileCreated = true;
        saveState();
        refreshAllStudentViews();
        closeModal();
        enterLms(targetPage, gradePreset);
        showToast(`Welcome back, ${state.student.name}!`, 'success');
      });
    } else {
      openModal(
        'Create Your Student Profile (ඔබගේ ශිෂ්‍ය ගිණුම සාදන්න)',
        `
        <form id="lms-register-form" style="display:grid;gap:12px;">
          <p style="font-size:0.84rem;color:var(--text-secondary);">නාමල් සර් — ගණිතය (නැණස කොටියාකුඹුර / Online Zoom) LMS Portal එකට ඇතුළු වීමට පළමුව ඔබගේ ශිෂ්‍ය තොරතුරු ඇතුළත් කරන්න. ඔබටම වෙන්වූ Student ID හා QR Code එක ස්වයංක්‍රීයව සෑදේ.</p>
          <div class="form-grid">
            <div class="form-field">
              <label for="reg-name">Student Full Name (සම්පූර්ණ නම) *</label>
              <input type="text" id="reg-name" class="text-input" placeholder="e.g. Kavindu Bandara" required />
            </div>
            <div class="form-field">
              <label for="reg-grade">Select Grade (ශ්‍රේණිය) *</label>
              <select id="reg-grade" class="select-input">
                <option value="Grade 6">Grade 6 (6 ශ්‍රේණිය — සෙන. පෙ.ව. 9.30)</option>
                <option value="Grade 7">Grade 7 (7 ශ්‍රේණිය — සෙන. පෙ.ව. 11.30)</option>
                <option value="Grade 8">Grade 8 (8 ශ්‍රේණිය — සෙන. පෙ.ව. 7.30)</option>
                <option value="Grade 9">Grade 9 (9 ශ්‍රේණිය — සෙන. ප.ව. 1.30)</option>
                <option value="Grade 10">Grade 10 (10 ශ්‍රේණිය — ඉරිදා ප.ව. 1.00)</option>
                <option value="Grade 11 - O/L" selected>Grade 11 O/L (11 ශ්‍රේණිය — ඉරිදා පෙ.ව. 7.30)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="reg-school">School (පාසල)</label>
              <input type="text" id="reg-school" class="text-input" placeholder="e.g. Kegalu Vidyalaya" />
            </div>
            <div class="form-field">
              <label for="reg-center">Class Center / Mode *</label>
              <select id="reg-center" class="select-input">
                <option value="නැණස — කොටියාකුඹුර (Physical)" selected>නැණස — කොටියාකුඹුර (Physical A/C)</option>
                <option value="නැණස — කොටියාකුඹුර + Online Zoom">නැණස — කොටියාකුඹුර + Online Zoom</option>
                <option value="Online Only (Zoom)">Online Only (Zoom)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="reg-phone">Student WhatsApp Number *</label>
              <input type="tel" id="reg-phone" class="text-input" placeholder="07X XXX XXXX" required />
            </div>
            <div class="form-field">
              <label for="reg-guardian">Parent / Guardian Phone</label>
              <input type="tel" id="reg-guardian" class="text-input" placeholder="07X XXX XXXX" />
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:6px;">
            <a href="https://wa.me/94703819697" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Help: 070 381 9697</a>
            <button type="submit" class="btn btn-primary">Create My Profile &amp; Enter LMS →</button>
          </div>
        </form>
        `
      );
      document.getElementById('lms-register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newId = generateStudentId();
        state.student = {
          id: newId,
          name: document.getElementById('reg-name').value.trim(),
          grade: document.getElementById('reg-grade').value,
          school: document.getElementById('reg-school').value.trim() || '—',
          center: document.getElementById('reg-center').value,
          phone: document.getElementById('reg-phone').value.trim(),
          guardian: document.getElementById('reg-guardian').value.trim() || '—',
        };
        state.profileCreated = true;
        saveState();
        cloudPost({ action: 'register_student', student: state.student });
        window.dispatchEvent(new CustomEvent('namal-student-registered', { detail: { ...state.student } }));
        refreshAllStudentViews();
        closeModal();
        enterLms(targetPage, gradePreset);
        showToast(`Profile Created! Your Student ID: ${newId}`, 'success');
      });
    }
  }

  /* ---------- Event Listeners & Initialization ---------- */
  function initEventListeners() {
    // Red Posters Lightbox Zoom on Home Page
    document.querySelectorAll('[data-zoom-poster]').forEach((card) => {
      card.addEventListener('click', () => {
        const src = card.dataset.zoomPoster;
        const title = card.dataset.posterTitle || '2027 Class Poster';
        openModal(
          title,
          `<div style="text-align:center;">
            <img src="${src}" alt="${title}" style="max-height:74vh;width:auto;margin:0 auto;border-radius:12px;" />
            <div style="margin-top:14px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <a href="https://wa.me/94703819697" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp: 070 381 9697</a>
              <button type="button" class="btn btn-primary btn-sm" id="poster-modal-join-btn">Create Student Profile &amp; Join</button>
            </div>
          </div>`,
          true
        );
        document.getElementById('poster-modal-join-btn')?.addEventListener('click', () => openAuthModal('register'));
      });
    });

    // Public Landing Page CTAs
    document.querySelectorAll('[data-enter-lms]').forEach((btn) => {
      btn.addEventListener('click', () => enterLms(btn.dataset.enterLms, btn.dataset.gradePreset || null));
    });

    document.getElementById('landing-login-btn').addEventListener('click', () => openAuthModal(state.profileCreated ? 'login' : 'register'));
    document.getElementById('landing-register-btn').addEventListener('click', () => openAuthModal('register'));
    document.getElementById('hero-enroll-btn').addEventListener('click', () => openAuthModal('register'));
    document.getElementById('back-to-website-btn').addEventListener('click', showLandingView);
    document.getElementById('switch-student-profile-btn')?.addEventListener('click', () => openAuthModal('register', 'profile'));

    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.page));
    });

    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.goto));
    });

    // Sidebar toggle (desktop collapse + mobile drawer)
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        document.body.classList.toggle('sidebar-mobile-open');
      } else {
        document.body.classList.toggle('sidebar-collapsed');
      }
    });

    document.getElementById('sidebar-backdrop').addEventListener('click', () => {
      document.body.classList.remove('sidebar-mobile-open');
    });

    // Topbar Help, Notifications, Profile quick jump
    document.getElementById('profile-quick-btn').addEventListener('click', () => navigateTo('profile'));

    document.getElementById('help-btn').addEventListener('click', () => {
      openModal(
        'Namal Sir Maths Academy — Student Support',
        `
        <div style="display:grid;gap:12px;font-size:0.86rem;color:var(--text-secondary);">
          <p>Need help with Zoom links, recorded video playback, or payment slip verification? Contact Namal Sir's student desk directly:</p>
          <div style="padding:14px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border-light);display:grid;gap:6px;">
            <div><strong style="color:#15803d;">WhatsApp Student Desk:</strong> +94 70 381 9697</div>
            <div><strong style="color:var(--navy-900);">Hotline:</strong> +94 70 381 9697 (8:00 AM – 9:00 PM)</div>
            <div><strong style="color:var(--navy-900);">Email:</strong> support@namalsirmaths.lk</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <span style="font-size:0.78rem;color:var(--text-muted);">Centers: Gampaha • Colombo (Nugegoda) • Kurunegala</span>
            <a href="https://wa.me/94703819697" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Chat on WhatsApp</a>
          </div>
        </div>`
      );
    });

    const notifPopover = document.getElementById('notif-popover');
    document.getElementById('notif-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      notifPopover.classList.toggle('open');
    });

    document.getElementById('mark-read-btn').addEventListener('click', () => {
      document.getElementById('notif-dot').style.display = 'none';
      notifPopover.classList.remove('open');
      showToast('All notifications marked as read');
    });

    document.addEventListener('click', (e) => {
      if (!notifPopover.contains(e.target) && e.target.id !== 'notif-btn') {
        notifPopover.classList.remove('open');
      }
    });

    // Modal close handlers
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Dashboard actions
    document.getElementById('join-zoom-hero-btn').addEventListener('click', () => {
      if (state.liveClass) {
        openZoomModal(state.liveClass.title, state.liveClass.url, state.liveClass.passcode);
      } else {
        openZoomModal();
      }
    });
    document.getElementById('dash-download-tute-btn').addEventListener('click', () => triggerTuteDownload('tute-05'));
    document.getElementById('dash-recent-video').addEventListener('click', () => openLessonPlayer('les-05'));
    document.getElementById('dash-next-class').addEventListener('click', () => navigateTo('schedule'));
    document.getElementById('stat-attendance-card').addEventListener('click', openAttendanceLogModal);
    document.getElementById('stat-quiz-card').addEventListener('click', () => navigateTo('quiz'));
    document.getElementById('stat-tasks-card').addEventListener('click', openTasksModal);

    // Schedule tabs & join button
    document.querySelectorAll('#schedule-grade-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedScheduleGrade = btn.dataset.grade;
        document.querySelectorAll('#schedule-grade-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderSchedule();
      });
    });

    document.getElementById('schedule-join-selected-btn').addEventListener('click', () => {
      const slot = TIMETABLE.find((s) => s.id === selectedSlotId);
      const center = CENTERS.find((c) => c.id === (slot?.centerId || 'zoom-main')) || CENTERS[3];
      const zoomUrl = slot?.zoomUrl || center.zoomUrl;
      const passcode = slot?.passcode || center.passcode;
      openZoomModal(slot ? `${slot.title} (${slot.day} ${slot.time})` : 'Live Zoom Class', zoomUrl, passcode);
    });

    document.getElementById('student-download-timetable-pdf')?.addEventListener('click', () => {
      if (state.timetablePdf?.url || state.timetablePdf?.dataUrl) {
        const a = document.createElement('a');
        a.href = state.timetablePdf.url || state.timetablePdf.dataUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.download = state.timetablePdf.name || 'Namal-Sir-Maths-Timetable.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast(`Opening ${state.timetablePdf.name}`, 'success');
        return;
      }
      downloadRealPdf(
        'Namal-Sir-Maths-Class-Timetable.pdf',
        'WEEKLY CLASS TIMETABLE (GRADE 6 - 11)',
        TIMETABLE.map((s) => `${s.day} | ${s.time} | ${s.title} (${s.location})`)
      );
    });

    // Lessons filters
    document.getElementById('lesson-grade-select').addEventListener('change', renderLessons);
    document.getElementById('lesson-topic-select').addEventListener('change', renderLessons);
    document.getElementById('lesson-search-input').addEventListener('input', renderLessons);

    // Tutes category tabs
    document.querySelectorAll('#tutes-category-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTuteCat = btn.dataset.cat;
        document.querySelectorAll('#tutes-category-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderTutesPage();
      });
    });

    // Payments actions
    document.getElementById('copy-bank-btn').addEventListener('click', () => {
      navigator.clipboard?.writeText('0003000602023').catch(() => {});
      showToast('Account number 0003000602023 copied!', 'success');
    });

    document.getElementById('download-id-btn').addEventListener('click', () => {
      downloadRealPdf(`Student-ID-${state.student.id}.pdf`, 'DIGITAL STUDENT IDENTITY CARD', [
        `Student ID: ${state.student.id}`,
        `Full Name: ${state.student.name}`,
        `Grade: ${state.student.grade}`,
        `Primary Center: ${state.student.center}`,
        `Status: ACTIVE`,
        'Present this Student ID or Portal QR Code at Gampaha / Colombo / Kurunegala centers.',
      ]);
    });

    const uploadZone = document.getElementById('slip-upload-zone');
    const fileInput = document.getElementById('slip-file-input');
    uploadZone.addEventListener('click', () => fileInput.click());
    uploadZone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    });
    fileInput.addEventListener('change', (e) => {
      if (e.target.files?.[0]) {
        handleSlipUpload(e.target.files[0]);
        fileInput.value = '';
      }
    });
    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.classList.add('dragover');
    });
    uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('dragover');
      if (e.dataTransfer.files?.[0]) handleSlipUpload(e.dataTransfer.files[0]);
    });

    document.getElementById('pay-online-btn').addEventListener('click', openOnlinePayModal);
    document.getElementById('view-attendance-log-btn').addEventListener('click', openAttendanceLogModal);

    // Quiz actions
    document.getElementById('submit-quiz-btn').addEventListener('click', () => {
      const answeredCount = Object.keys(state.quizAnswers).length;
      if (answeredCount < QUIZ_QUESTIONS.length) {
        showToast('Please select an answer for all 4 questions first.');
        return;
      }
      let correct = 0;
      QUIZ_QUESTIONS.forEach((q) => {
        if (state.quizAnswers[q.id] === q.correct) correct++;
      });
      const pct = Math.round((correct / QUIZ_QUESTIONS.length) * 100);
      state.quizSubmitted = true;
      const newMark = {
        studentId: state.student.id || '',
        label: 'Quiz',
        title: `Quick Practice Quiz (${correct}/${QUIZ_QUESTIONS.length})`,
        score: pct,
      };
      state.marks.push(newMark);
      saveState();
      cloudPost({ action: 'submit_quiz_mark', mark: newMark });
      document.getElementById('quiz-result-msg').textContent = `You scored ${correct}/${QUIZ_QUESTIONS.length} (${pct}%)! Progress chart updated.`;
      document.getElementById('nav-quiz-badge').style.display = 'none';
      renderQuizAndMarks();
      renderPaymentsAndChart();
      syncDashboardStats();
      showToast(`Quiz submitted: ${pct}%`, 'success');
    });

    document.getElementById('reset-quiz-btn').addEventListener('click', () => {
      state.quizAnswers = {};
      state.quizSubmitted = false;
      document.getElementById('quiz-result-msg').textContent = '';
      renderQuizAndMarks();
    });

    // Profile form save
    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.student.name = document.getElementById('pf-name').value.trim() || state.student.name;
      state.student.grade = document.getElementById('pf-grade').value;
      state.student.school = document.getElementById('pf-school').value.trim();
      state.student.center = document.getElementById('pf-center').value;
      state.student.phone = document.getElementById('pf-phone').value.trim();
      state.student.guardian = document.getElementById('pf-guardian').value.trim();
      saveState();
      cloudPost({ action: 'register_student', student: state.student });
      syncStudentIdentity();
      showToast('Profile saved to Cloud Database!', 'success');
    });

    // Live countdown ticker on hero banner
    let secondsRemaining = 15 * 60;
    const countdownEl = document.getElementById('live-countdown');
    setInterval(() => {
      if (secondsRemaining > 0) secondsRemaining--;
      const m = Math.floor(secondsRemaining / 60);
      const s = String(secondsRemaining % 60).padStart(2, '0');
      countdownEl.textContent = secondsRemaining > 0 ? `Starts in ${m}m ${s}s` : 'Class is Live Now!';
    }, 1000);
  }

  /* ---------- Live Admin -> Student Sync Bridge ---------- */
  function applyAdminConfigToStudentUi() {
    // 1. Live class hero banner
    if (state.liveClass) {
      const heroTitle = document.querySelector('.live-title');
      const heroMeta = document.querySelector('.live-meta');
      if (heroTitle) heroTitle.textContent = state.liveClass.title;
      if (heroMeta) {
        const cleanId = state.liveClass.url.replace(/^https?:\/\/[^/]+\/j\//i, '').replace(/(\d{3})(\d{4})(\d+)/, '$1 $2 $3');
        heroMeta.textContent = `Namal Sir • Zoom Interactive Session • Meeting ID: ${cleanId} • Passcode: ${state.liveClass.passcode}`;
      }
    }

    // 2. Bank Details
    if (state.bankDetails) {
      const bankLines = document.querySelector('.bank-lines');
      if (bankLines) {
        bankLines.innerHTML = `
          <div><strong>Bank:</strong> ${state.bankDetails.bank}</div>
          <div><strong>Account No:</strong> ${state.bankDetails.accountNo}</div>
          <div><strong>Account Name:</strong> ${state.bankDetails.accountName}</div>
          <div><strong>Monthly Fee:</strong> ${state.bankDetails.fee} (Ref: ${state.student.id})</div>
        `;
      }
    }

    // 3. Extra announcements in notification bell
    if (Array.isArray(state.announcements) && state.announcements.length) {
      const popover = document.getElementById('notif-popover');
      if (popover) {
        popover.querySelectorAll('.notif-item.admin-broadcast').forEach((el) => el.remove());
        const head = popover.firstElementChild;
        state.announcements.slice(0, 4).forEach((n) => {
          const item = document.createElement('div');
          item.className = 'notif-item admin-broadcast';
          item.style.borderLeft = '3px solid var(--blue-600)';
          item.innerHTML = `<strong>📢 ${n.title}</strong>${n.body}<span>${n.time}</span>`;
          head.insertAdjacentElement('afterend', item);
        });
        const dot = document.getElementById('notif-dot');
        if (dot) dot.style.display = 'block';
      }
    }
  }

  function refreshAllStudentViews() {
    syncStudentIdentity();
    syncDashboardStats();
    renderSchedule();
    renderLessons();
    renderTutesPage();
    renderPaymentsAndChart();
    renderQuizAndMarks();
    applyAdminConfigToStudentUi();
  }

  async function syncFromCloudDb() {
    try {
      const sid = encodeURIComponent(state.student?.id || '');
      const resp = await fetch(`/api/db${sid ? `?studentId=${sid}` : ''}`, { cache: 'no-store' });
      if (!resp.ok) return;
      const cloud = await resp.json();
      if (!cloud || typeof cloud !== 'object') return;

      if (cloud.liveClass) state.liveClass = cloud.liveClass;
      if (cloud.bankDetails) state.bankDetails = cloud.bankDetails;
      if (cloud.timetablePdf !== undefined) state.timetablePdf = cloud.timetablePdf;
      if (Array.isArray(cloud.announcements)) state.announcements = cloud.announcements;

      if (Array.isArray(cloud.timetable) && cloud.timetable.length) {
        TIMETABLE.length = 0;
        cloud.timetable.forEach((x) => TIMETABLE.push(x));
        state.customTimetable = [...TIMETABLE];
      }
      if (Array.isArray(cloud.centers) && cloud.centers.length) {
        CENTERS.length = 0;
        cloud.centers.forEach((x) => CENTERS.push(x));
        state.customCenters = [...CENTERS];
      }
      if (Array.isArray(cloud.lessons) && cloud.lessons.length) {
        LESSONS.length = 0;
        cloud.lessons.forEach((x) => LESSONS.push(x));
        state.customLessons = [...LESSONS];
      }
      if (Array.isArray(cloud.tutes) && cloud.tutes.length) {
        TUTES.length = 0;
        cloud.tutes.forEach((x) => TUTES.push(x));
        state.customTutes = [...TUTES];
      }
      if (Array.isArray(cloud.quizQuestions) && cloud.quizQuestions.length) {
        QUIZ_QUESTIONS.length = 0;
        cloud.quizQuestions.forEach((x) => QUIZ_QUESTIONS.push(x));
        state.customQuizQuestions = [...QUIZ_QUESTIONS];
      }
      if (Array.isArray(cloud.receipts) && state.student?.id) {
        state.receipts = cloud.receipts;
      }
      if (Array.isArray(cloud.marks) && cloud.marks.length) {
        state.marks = cloud.marks;
      }
      if (Array.isArray(cloud.attendanceLog) && state.student?.id) {
        ATTENDANCE_LOG.length = 0;
        cloud.attendanceLog.forEach((x) => ATTENDANCE_LOG.push(x));
        state.attendanceLog = [...ATTENDANCE_LOG];
      }

      saveState();
      refreshAllStudentViews();
    } catch {
      // Offline / static local preview fallback uses localStorage silently
    }
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    // Hydrate admin-edited arrays if saved in state
    if (Array.isArray(state.customTimetable) && state.customTimetable.length) {
      TIMETABLE.length = 0;
      state.customTimetable.forEach((item) => TIMETABLE.push(item));
    }
    if (Array.isArray(state.customCenters) && state.customCenters.length) {
      CENTERS.length = 0;
      state.customCenters.forEach((item) => CENTERS.push(item));
    }
    if (Array.isArray(state.customLessons) && state.customLessons.length) {
      LESSONS.length = 0;
      state.customLessons.forEach((item) => LESSONS.push(item));
    }
    if (Array.isArray(state.customTutes) && state.customTutes.length) {
      TUTES.length = 0;
      state.customTutes.forEach((item) => TUTES.push(item));
    }
    if (Array.isArray(state.customQuizQuestions) && state.customQuizQuestions.length) {
      QUIZ_QUESTIONS.length = 0;
      state.customQuizQuestions.forEach((item) => QUIZ_QUESTIONS.push(item));
    }
    if (Array.isArray(state.attendanceLog) && state.attendanceLog.length) {
      ATTENDANCE_LOG.length = 0;
      state.attendanceLog.forEach((item) => ATTENDANCE_LOG.push(item));
    }

    document.querySelectorAll('#schedule-grade-tabs .tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.grade === selectedScheduleGrade);
    });

    refreshAllStudentViews();
    initEventListeners();

    window.NamalLMS = {
      getState: () => state,
      saveState,
      cloudPost,
      syncFromCloudDb,
      TIMETABLE,
      CENTERS,
      LESSONS,
      TUTES,
      QUIZ_QUESTIONS,
      ATTENDANCE_LOG,
      refreshAll: refreshAllStudentViews,
      showToast,
      openModal,
      closeModal,
      showLandingView,
      enterLms,
    };

    syncFromCloudDb();

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && PAGE_TITLES[initialHash]) {
      enterLms(initialHash);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();


