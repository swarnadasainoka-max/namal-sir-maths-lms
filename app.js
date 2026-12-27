/* ==========================================================================
   NAMAL SIR | MATHS CLASSES — Student LMS Portal Interactive Logic
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'namal_sir_lms_state_v1';

  /* ---------- Static Academic Data ---------- */
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const TIMETABLE = [
    {
      id: 'mon-g9',
      day: 'Monday',
      time: '4:00 PM - 6:00 PM',
      title: 'Grade 9 Theory',
      gradeGroup: '9-10',
      gradeLabel: 'Grade 9',
      mode: 'online',
      centerId: 'zoom-main',
      location: 'Zoom Online',
    },
    {
      id: 'mon-g6',
      day: 'Monday',
      time: '6:30 PM - 8:00 PM',
      title: 'Grade 6 Theory',
      gradeGroup: '6-8',
      gradeLabel: 'Grade 6',
      mode: 'online',
      centerId: 'zoom-junior',
      location: 'Zoom Online',
    },
    {
      id: 'tue-g11',
      day: 'Tuesday',
      time: '4:00 PM - 6:30 PM',
      title: 'Grade 11 Revision',
      gradeGroup: '11',
      gradeLabel: 'Grade 11 (O/L)',
      mode: 'physical',
      centerId: 'gampaha',
      location: 'Gampaha Center - Physical',
    },
    {
      id: 'wed-g11',
      day: 'Wednesday',
      time: '3:30 PM - 6:00 PM',
      title: 'Grade 11 Revision',
      gradeGroup: '11',
      gradeLabel: 'Grade 11 (O/L)',
      mode: 'physical',
      centerId: 'gampaha',
      location: 'Gampaha Center - Physical',
    },
    {
      id: 'wed-g8',
      day: 'Wednesday',
      time: '6:30 PM - 8:00 PM',
      title: 'Grade 8 Theory',
      gradeGroup: '6-8',
      gradeLabel: 'Grade 8',
      mode: 'online',
      centerId: 'zoom-junior',
      location: 'Zoom Online',
    },
    {
      id: 'thu-g7',
      day: 'Thursday',
      time: '4:30 PM - 6:00 PM',
      title: 'Grade 7 Theory',
      gradeGroup: '6-8',
      gradeLabel: 'Grade 7',
      mode: 'online',
      centerId: 'zoom-junior',
      location: 'Zoom Online',
    },
    {
      id: 'fri-g11',
      day: 'Friday',
      time: '4:00 PM - 6:00 PM',
      title: 'Grade 11 O/L Paper Class',
      gradeGroup: '11',
      gradeLabel: 'Grade 11 (O/L)',
      mode: 'online',
      centerId: 'zoom-main',
      location: 'Zoom Online',
    },
    {
      id: 'sat-g11',
      day: 'Saturday',
      time: '8:00 AM - 11:00 AM',
      title: 'Grade 11 Theory',
      gradeGroup: '11',
      gradeLabel: 'Grade 11 (O/L)',
      mode: 'physical',
      centerId: 'colombo',
      location: 'Colombo Center - Physical',
    },
    {
      id: 'sat-g10',
      day: 'Saturday',
      time: '1:30 PM - 4:00 PM',
      title: 'Grade 10 Revision',
      gradeGroup: '9-10',
      gradeLabel: 'Grade 10',
      mode: 'physical',
      centerId: 'colombo',
      location: 'Colombo Center - Physical',
    },
    {
      id: 'sun-g10',
      day: 'Sunday',
      time: '8:00 AM - 10:30 AM',
      title: 'Grade 10 Theory',
      gradeGroup: '9-10',
      gradeLabel: 'Grade 10',
      mode: 'physical',
      centerId: 'kurunegala',
      location: 'Kurunegala Center - Physical',
    },
    {
      id: 'sun-g11',
      day: 'Sunday',
      time: '3:00 PM - 5:30 PM',
      title: 'Grade 11 Speed Revision',
      gradeGroup: '11',
      gradeLabel: 'Grade 11 (O/L)',
      mode: 'online',
      centerId: 'zoom-main',
      location: 'Zoom Online',
    },
  ];

  const CENTERS = [
    {
      id: 'gampaha',
      name: 'Gampaha Center - Physical',
      address: 'No. 42, Rotary Hall, Colombo Road, Gampaha',
      zoomUrl: 'https://zoom.us/j/84290353445',
      passcode: 'NAMAL11',
      phone: '033-222-4810',
    },
    {
      id: 'colombo',
      name: 'Colombo Center - Physical',
      address: 'Susipwan Higher Education Institute, High Level Rd, Nugegoda',
      zoomUrl: 'https://zoom.us/j/84290353445',
      passcode: 'NAMAL11',
      phone: '011-281-5920',
    },
    {
      id: 'kurunegala',
      name: 'Kurunegala Center - Physical',
      address: 'Sipwin Education Center, Bauddhaloka Mawatha, Kurunegala',
      zoomUrl: 'https://zoom.us/j/86640931022',
      passcode: 'MATHS10',
      phone: '037-223-1904',
    },
    {
      id: 'zoom-main',
      name: 'Online Zoom Classroom (O/L & Grade 9-11)',
      address: 'Live Interactive Whiteboard Stream + Instant Recording',
      zoomUrl: 'https://zoom.us/j/84290353445',
      passcode: 'NAMAL11',
      phone: '+94 70 381 9697 (WhatsApp Desk)',
    },
    {
      id: 'zoom-junior',
      name: 'Online Zoom Classroom (Grade 6-8)',
      address: 'Interactive Junior Maths Session + Weekly Tutes',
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

  const ATTENDANCE_LOG = [
    { date: '2026-03-24', session: 'Grade 11 O/L Paper Class', mode: 'Zoom Online', time: '04:01 PM', status: 'Present' },
    { date: '2026-03-21', session: 'Grade 11 Theory', mode: 'Colombo Center (QR)', time: '07:54 AM', status: 'Present' },
    { date: '2026-03-18', session: 'Grade 11 Revision', mode: 'Gampaha Center (QR)', time: '03:28 PM', status: 'Present' },
    { date: '2026-03-14', session: 'Grade 11 O/L Paper Class', mode: 'Zoom Online', time: '03:59 PM', status: 'Present' },
    { date: '2026-03-11', session: 'Grade 11 Revision', mode: 'Gampaha Center (QR)', time: '03:31 PM', status: 'Present' },
    { date: '2026-03-07', session: 'Grade 11 Theory', mode: 'Colombo Center (QR)', time: '07:58 AM', status: 'Present' },
  ];

  /* ---------- Persistent App State ---------- */
  const defaultState = {
    student: {
      name: 'Sandun Perera',
      id: 'NS-2024-8902',
      grade: 'Grade 11 - O/L',
      school: 'Bandaranayake College, Gampaha',
      center: 'Gampaha Center',
      phone: '+94 77 458 2190',
      guardian: '+94 71 320 8841',
    },
    watchedLessons: ['les-04'],
    tasks: [
      { id: 't1', title: 'Complete Quadratic Equations Tute 05 (Q1–Q10)', due: 'Due Tomorrow', done: false },
      { id: 't2', title: 'Upload March Monthly Class Fee Slip (Rs. 3,500)', due: 'Due Mar 30', done: false },
      { id: 't3', title: 'Watch Lesson 04: Trigonometry Full Theory', due: 'Completed', done: true },
    ],
    receipts: [
      { month: 'January 2026', amount: 'Rs. 3,500', status: 'Paid', method: 'Bank Transfer' },
      { month: 'February 2026', amount: 'Rs. 3,500', status: 'Verified', method: 'LankaQR' },
    ],
    marks: [
      { label: 'Jan', title: 'January Monthly Test (Algebra)', score: 78 },
      { label: 'Feb', title: 'February Evaluation Paper 01', score: 82 },
      { label: 'Mar', title: 'March Evaluation Paper 02', score: 91 },
    ],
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
  let selectedScheduleGrade = '11';
  let selectedSlotId = 'wed-g11';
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

  function syncStudentIdentity() {
    const s = state.student;
    document.getElementById('welcome-heading').textContent = `Welcome back, ${s.name} (${s.grade})`;
    document.getElementById('topbar-student-name').textContent = s.name;
    document.getElementById('sidebar-student-grade').textContent = s.grade;
    document.getElementById('id-card-name').textContent = s.name;
    document.getElementById('id-card-grade').textContent = s.grade.replace(' - O/L', '');
    document.getElementById('profile-display-name').textContent = s.name;
    document.getElementById('profile-display-grade').textContent = `${s.grade} • ${s.id}`;

    document.getElementById('pf-name').value = s.name;
    document.getElementById('pf-grade').value = s.grade;
    document.getElementById('pf-school').value = s.school;
    document.getElementById('pf-center').value = s.center;
    document.getElementById('pf-phone').value = s.phone;
    document.getElementById('pf-guardian').value = s.guardian;
  }

  function computeAverageScore() {
    if (!state.marks.length) return 88;
    if (state.marks.length === 3 && !state.quizSubmitted) return 88;
    const sum = state.marks.reduce((acc, m) => acc + m.score, 0);
    return Math.round(sum / state.marks.length);
  }

  function syncDashboardStats() {
    const pendingCount = state.tasks.filter((t) => !t.done).length;
    const avg = computeAverageScore();
    document.getElementById('stat-tasks-val').textContent = String(pendingCount);
    document.getElementById('stat-quiz-val').textContent = `${avg}%`;
    document.getElementById('quiz-avg-pill').textContent = `Current Average: ${avg}%`;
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
    qrBig.innerHTML = createQrSvg(`NAMAL-SIR:${state.student.id}`, 130);
    qrMini.innerHTML = createQrSvg(`ATTEND:${state.student.id}`, 54);

    // Receipts table
    const tbody = document.getElementById('receipt-table-body');
    tbody.innerHTML = state.receipts
      .map((r) => {
        let badgeClass = 'badge-blue';
        let label = r.status;
        if (r.status === 'Verified') {
          badgeClass = 'badge-success';
          label = 'Verified ✓';
        } else if (r.status === 'Pending Verification') {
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

    // Bar Chart (show latest 4 entries max)
    const chartData = state.marks.slice(-4);
    const chartEl = document.getElementById('progress-bar-chart');
    const labelsEl = document.getElementById('progress-bar-labels');

    // Keep y-axis, clear previous bars
    chartEl.querySelectorAll('.bar-col').forEach((el) => el.remove());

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

  function handleSlipUpload(file) {
    if (!file) return;
    const month = document.getElementById('slip-month-select').value;
    state.receipts.push({
      month,
      amount: 'Rs. 3,500',
      status: 'Pending Verification',
      method: `Slip (${file.name.slice(0, 18)})`,
    });
    // Mark fee task done automatically if present
    const feeTask = state.tasks.find((t) => t.id === 't2');
    if (feeTask) feeTask.done = true;
    saveState();
    renderPaymentsAndChart();
    syncDashboardStats();
    showToast(`Payment slip uploaded for ${month}!`, 'success');
  }

  function openOnlinePayModal() {
    const month = document.getElementById('slip-month-select').value;
    const html = `
      <div style="display:grid;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:14px;border-radius:12px;background:var(--blue-50);border:1px solid var(--blue-100);">
          <div>
            <div style="font-size:0.76rem;font-weight:700;color:var(--blue-700);">MONTHLY CLASS FEE</div>
            <div style="font-size:0.95rem;font-weight:800;color:var(--navy-900);">${month} — ${state.student.grade}</div>
          </div>
          <div style="font-size:1.2rem;font-weight:800;color:var(--navy-900);">Rs. 3,500</div>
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
          <button class="btn btn-primary" id="confirm-pay-btn">Complete Payment (Rs. 3,500)</button>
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
      state.receipts.push({
        month,
        amount: 'Rs. 3,500',
        status: 'Verified',
        method: chosenMethod,
      });
      const feeTask = state.tasks.find((t) => t.id === 't2');
      if (feeTask) feeTask.done = true;
      saveState();
      renderPaymentsAndChart();
      syncDashboardStats();
      closeModal();
      showToast(`${month} fee paid via ${chosenMethod} and verified!`, 'success');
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

  function openAuthModal(mode = 'login') {
    if (mode === 'login') {
      openModal(
        'Student LMS Portal Login',
        `
        <form id="lms-login-form" style="display:grid;gap:14px;">
          <p style="font-size:0.84rem;color:var(--text-secondary);">Sign in with your Namal Sir Maths Student ID to access live Zoom classes, recorded lessons, PDF tutes, and exam progress.</p>
          <div class="form-field">
            <label for="login-sid">Student ID</label>
            <input type="text" id="login-sid" class="text-input" value="${state.student.id}" required />
          </div>
          <div class="form-field">
            <label for="login-name">Student Name</label>
            <input type="text" id="login-name" class="text-input" value="${state.student.name}" required />
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;">
            <a href="https://wa.me/94703819697" target="_blank" rel="noopener noreferrer" style="font-size:0.78rem;font-weight:700;color:#15803d;">Forgot ID? WhatsApp +94 70 381 9697</a>
            <button type="submit" class="btn btn-primary">Enter Student LMS →</button>
          </div>
        </form>
        `
      );
      document.getElementById('lms-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        state.student.id = document.getElementById('login-sid').value.trim() || state.student.id;
        state.student.name = document.getElementById('login-name').value.trim() || state.student.name;
        saveState();
        syncStudentIdentity();
        renderPaymentsAndChart();
        closeModal();
        enterLms('dashboard');
        showToast(`Welcome back, ${state.student.name}!`, 'success');
      });
    } else {
      openModal(
        'Enroll in Namal Sir Maths Classes (Grade 6 - 11)',
        `
        <form id="lms-register-form" style="display:grid;gap:12px;">
          <p style="font-size:0.84rem;color:var(--text-secondary);">Register for Online Zoom or Physical Classes (Gampaha, Colombo, Kurunegala) and unlock immediate access to the Student LMS Portal.</p>
          <div class="form-grid">
            <div class="form-field">
              <label for="reg-name">Student Full Name</label>
              <input type="text" id="reg-name" class="text-input" placeholder="e.g. Sandun Perera" required />
            </div>
            <div class="form-field">
              <label for="reg-grade">Select Grade</label>
              <select id="reg-grade" class="select-input">
                <option value="Grade 6">Grade 6</option>
                <option value="Grade 7">Grade 7</option>
                <option value="Grade 8">Grade 8</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11 - O/L" selected>Grade 11 - O/L</option>
              </select>
            </div>
            <div class="form-field">
              <label for="reg-center">Preferred Class Mode</label>
              <select id="reg-center" class="select-input">
                <option value="Gampaha Center">Gampaha Center (Physical + LMS)</option>
                <option value="Colombo Center">Colombo Center (Physical + LMS)</option>
                <option value="Kurunegala Center">Kurunegala Center (Physical + LMS)</option>
                <option value="Online Only (Zoom)">Online Zoom Live + Recordings</option>
              </select>
            </div>
            <div class="form-field">
              <label for="reg-phone">WhatsApp Number</label>
              <input type="tel" id="reg-phone" class="text-input" placeholder="+94 7X XXX XXXX" required />
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:6px;">
            <a href="https://wa.me/94703819697" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp: +94 70 381 9697</a>
            <button type="submit" class="btn btn-primary">Complete Enrollment &amp; Open LMS</button>
          </div>
        </form>
        `
      );
      document.getElementById('lms-register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        state.student.name = document.getElementById('reg-name').value.trim() || state.student.name;
        state.student.grade = document.getElementById('reg-grade').value;
        state.student.center = document.getElementById('reg-center').value;
        state.student.phone = document.getElementById('reg-phone').value.trim() || state.student.phone;
        saveState();
        syncStudentIdentity();
        renderPaymentsAndChart();
        closeModal();
        enterLms('dashboard');
        showToast('Enrollment complete! Welcome to Namal Sir Maths LMS.', 'success');
      });
    }
  }

  /* ---------- Event Listeners & Initialization ---------- */
  function initEventListeners() {
    // Public Landing Page CTAs
    document.querySelectorAll('[data-enter-lms]').forEach((btn) => {
      btn.addEventListener('click', () => enterLms(btn.dataset.enterLms, btn.dataset.gradePreset || null));
    });

    document.getElementById('landing-login-btn').addEventListener('click', () => openAuthModal('login'));
    document.getElementById('landing-register-btn').addEventListener('click', () => openAuthModal('register'));
    document.getElementById('hero-enroll-btn').addEventListener('click', () => openAuthModal('register'));
    document.getElementById('back-to-website-btn').addEventListener('click', showLandingView);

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
      openZoomModal(slot ? `${slot.title} (${slot.day} ${slot.time})` : 'Live Zoom Class', center.zoomUrl, center.passcode);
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
      state.marks.push({
        label: 'Quiz',
        title: `Quick Practice Quiz (${correct}/${QUIZ_QUESTIONS.length})`,
        score: pct,
      });
      saveState();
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
      state.student.name = document.getElementById('pf-name').value.trim() || 'Sandun Perera';
      state.student.grade = document.getElementById('pf-grade').value;
      state.student.school = document.getElementById('pf-school').value.trim();
      state.student.center = document.getElementById('pf-center').value;
      state.student.phone = document.getElementById('pf-phone').value.trim();
      state.student.guardian = document.getElementById('pf-guardian').value.trim();
      saveState();
      syncStudentIdentity();
      showToast('Profile details saved successfully!', 'success');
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

  /* ---------- Bootstrap ---------- */
  function init() {
    // Hydrate admin-edited arrays if saved in state
    if (Array.isArray(state.customTimetable) && state.customTimetable.length) {
      TIMETABLE.length = 0;
      state.customTimetable.forEach((item) => TIMETABLE.push(item));
    }
    if (Array.isArray(state.customLessons) && state.customLessons.length) {
      LESSONS.length = 0;
      state.customLessons.forEach((item) => LESSONS.push(item));
    }
    if (Array.isArray(state.customTutes) && state.customTutes.length) {
      TUTES.length = 0;
      state.customTutes.forEach((item) => TUTES.push(item));
    }

    refreshAllStudentViews();
    initEventListeners();

    window.NamalLMS = {
      getState: () => state,
      saveState,
      TIMETABLE,
      LESSONS,
      TUTES,
      ATTENDANCE_LOG,
      refreshAll: refreshAllStudentViews,
      showToast,
      openModal,
      closeModal,
      showLandingView,
      enterLms,
    };

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && PAGE_TITLES[initialHash]) {
      navigateTo(initialHash);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();

