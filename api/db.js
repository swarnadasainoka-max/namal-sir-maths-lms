// Vercel Serverless Cloud Database & PDF Storage API (Backed by Vercel Blob)
// Zero external dependencies — uses built-in Node 22 fetch + Web Crypto

import crypto from 'crypto';

const BLOB_API = 'https://blob.vercel-storage.com';
const DB_FILENAME = 'namal-sir-lms-cloud-db.json';

function getToken() {
  return process.env.BLOB_READ_WRITE_TOKEN || '';
}

function defaultCloudDb() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    admin: {
      username: 'namal',
      gmail: 'namalsirmaths@gmail.com',
      password: process.env.ADMIN_PASSWORD || 'namal2027',
    },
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
    timetablePdf: null,
    timetable: [
      { id: 'sat-g8', day: 'Saturday', time: '7:30 AM - 9:30 AM', title: '8 ශ්‍රේණිය (Grade 8)', gradeGroup: '6-8', gradeLabel: 'Grade 8', mode: 'physical', centerId: 'nanasa', location: 'නැණස — කොටියාකුඹුර (Physical)' },
      { id: 'sat-g6', day: 'Saturday', time: '9:30 AM - 11:30 AM', title: '6 ශ්‍රේණිය (Grade 6)', gradeGroup: '6-8', gradeLabel: 'Grade 6', mode: 'physical', centerId: 'nanasa', location: 'නැණස — කොටියාකුඹුර (Physical)' },
      { id: 'sat-g7', day: 'Saturday', time: '11:30 AM - 1:30 PM', title: '7 ශ්‍රේණිය (Grade 7)', gradeGroup: '6-8', gradeLabel: 'Grade 7', mode: 'physical', centerId: 'nanasa', location: 'නැණස — කොටියාකුඹුර (Physical)' },
      { id: 'sat-g9', day: 'Saturday', time: '1:30 PM - 5:30 PM', title: '9 ශ්‍රේණිය (Grade 9)', gradeGroup: '9-10', gradeLabel: 'Grade 9', mode: 'physical', centerId: 'nanasa', location: 'නැණස — කොටියාකුඹුර (Physical)' },
      { id: 'sun-g11', day: 'Sunday', time: '7:30 AM - 12:30 PM', title: '11 ශ්‍රේණිය (Grade 11 - O/L)', gradeGroup: '11', gradeLabel: 'Grade 11 (O/L)', mode: 'physical', centerId: 'nanasa', location: 'නැණස — කොටියාකුඹුර (Physical)' },
      { id: 'sun-g10', day: 'Sunday', time: '1:00 PM - 5:30 PM', title: '10 ශ්‍රේණිය (Grade 10)', gradeGroup: '9-10', gradeLabel: 'Grade 10', mode: 'physical', centerId: 'nanasa', location: 'නැණස — කොටියාකුඹුර (Physical)' },
    ],
    centers: [
      { id: 'nanasa', name: 'නැණස අධ්‍යාපන ආයතනය — කොටියාකුඹුර (Physical)', address: 'වායුසමනය කරන ලද සුවපහසු පන්ති කාමර (A/C Hall), කොටියාකුඹුර', zoomUrl: 'https://zoom.us/j/84290353445', passcode: 'NAMAL2027', phone: '070 381 9697' },
      { id: 'zoom-main', name: 'Online Zoom Classroom (Grade 9 - 11 O/L)', address: 'Live Interactive Whiteboard Stream + Recorded Videos', zoomUrl: 'https://zoom.us/j/84290353445', passcode: 'NAMAL2027', phone: '+94 70 381 9697 (WhatsApp Desk)' },
      { id: 'zoom-junior', name: 'Online Zoom Classroom (Grade 6 - 8)', address: 'Interactive Junior Maths Session + Weekly PDF Tutes', zoomUrl: 'https://zoom.us/j/81945022890', passcode: 'JUNIOR68', phone: '+94 70 381 9697 (WhatsApp Desk)' },
    ],
    lessons: [
      { id: 'les-04', grade: 'Grade 11', topic: 'Trigonometry', title: 'Lesson 04: ත්‍රිකෝණමිතිය (Trigonometry) - Full Theory', duration: '1h 42m', date: 'March 14, 2026', thumb: 'assets/lesson-trigonometry.jpg', chapters: ['00:00 Trigonometric Ratios (sin, cos, tan)', '24:15 Angle of Elevation & Depression', '58:40 Past Paper Worked Examples (2021-2024)'], tuteName: 'Grade 11 - Tute 04 (Trigonometry).pdf' },
      { id: 'les-05', grade: 'Grade 11', topic: 'Algebra', title: 'Lesson 05: වර්ගජ සමීකරණ (Quadratic Equations)', duration: '1h 28m', date: 'March 18, 2026', thumb: 'assets/lesson-quadratic.jpg', chapters: ['00:00 Factorisation Method', '29:10 Completing the Square', '54:20 Quadratic Formula & Graph Roots'], tuteName: 'Grade 11 - Tute 05 (Quadratic Equations).pdf' },
      { id: 'les-06', grade: 'Grade 11', topic: 'Geometry', title: 'Lesson 06: වෘත්ත ජ්‍යාමිතිය (Circle Geometry Theorems)', duration: '1h 55m', date: 'March 21, 2026', thumb: 'assets/lesson-geometry.jpg', chapters: ['00:00 Angle at Center = 2 × Inscribed Angle', '38:00 Cyclic Quadrilaterals', '1:12:30 Alternate Segment Theorem Riders'], tuteName: 'Grade 11 - Tute 06 (Circle Theorems).pdf' },
      { id: 'les-07', grade: 'Grade 11', topic: 'Statistics', title: 'Lesson 07: සම්භාවිතාව හා සංඛ්‍යානය (Statistics & Probability)', duration: '1h 34m', date: 'March 24, 2026', thumb: 'assets/lesson-statistics.jpg', chapters: ['00:00 Tree Diagrams & Independent Events', '41:10 Histograms & Frequency Polygons', '1:08:00 O/L Structured Questions'], tuteName: 'Grade 11 - Tute 07 (Probability & Stats).pdf' },
    ],
    tutes: [
      { id: 'tute-04', name: 'Grade 11 - Tute 04 (Trigonometry).pdf', category: 'tute', grade: 'Grade 11', size: '2.4 MB', pages: '18 Pages', summary: 'Complete theory summary, trig identities table, and 35 graded problems.' },
      { id: 'eval-02', name: 'Monthly Evaluation Paper 02.pdf', category: 'paper', grade: 'Grade 11', size: '1.8 MB', pages: '12 Pages', summary: 'Part I (25 short questions) & Part II (6 structured O/L essays).' },
      { id: 'past-ol', name: 'Past Papers & Marking Scheme.pdf', category: 'past', grade: 'Grade 11', size: '4.1 MB', pages: '44 Pages', summary: 'G.C.E. O/L Mathematics 2020–2025 official marking guidelines & examiner tips.' },
    ],
    quizQuestions: [
      { id: 'q1', text: '1. Solve the quadratic equation x² + 5x + 6 = 0 (වර්ගජ සමීකරණය විසඳන්න):', options: ['x = -2 or x = -3', 'x = 2 or x = 3', 'x = -1 or x = -6', 'x = 1 or x = -6'], correct: 0, explanation: '(x + 2)(x + 3) = 0, therefore x = -2 or x = -3.' },
      { id: 'q2', text: '2. In a right-angled triangle, if Opposite = 3 cm and Hypotenuse = 5 cm, what is sin θ?', options: ['3 / 4', '4 / 5', '3 / 5', '5 / 3'], correct: 2, explanation: 'sin θ = Opposite / Hypotenuse = 3 / 5 = 0.6.' },
      { id: 'q3', text: '3. If the central angle subtended by an arc is 110°, what is the angle at the circumference (පරිධිය මත ආපාත කෝණය)?', options: ['220°', '55°', '70°', '90°'], correct: 1, explanation: 'Angle at the center is twice the angle at the circumference: 110° ÷ 2 = 55°.' },
      { id: 'q4', text: '4. A fair die is rolled once. What is the probability of getting a prime number (ප්‍රථමක සංඛ්‍යාවක් ලැබීමේ සම්භාවිතාව)?', options: ['1 / 6', '1 / 3', '1 / 2', '2 / 3'], correct: 2, explanation: 'Prime numbers on a die are {2, 3, 5}, so P = 3/6 = 1/2.' },
    ],
    // REAL DATA ONLY — starts empty!
    students: [],
    slips: [],
    attendanceLog: [],
    marks: [],
    announcements: [],
  };
}

function makeAdminToken(admin) {
  const secret = getToken() || 'namal-local-secret';
  return crypto
    .createHmac('sha256', secret)
    .update(`${admin.username}:${admin.gmail}:${admin.password}`)
    .digest('hex');
}

async function readCloudDb() {
  const token = getToken();
  if (!token) return defaultCloudDb();

  const listResp = await fetch(`${BLOB_API}?prefix=${encodeURIComponent(DB_FILENAME)}&limit=5`, {
    headers: {
      authorization: `Bearer ${token}`,
      'x-api-version': '7',
    },
  });
  if (!listResp.ok) {
    return defaultCloudDb();
  }
  const listData = await listResp.json();
  const blobs = listData.blobs || [];
  if (!blobs.length) {
    return defaultCloudDb();
  }
  // Pick most recently uploaded blob
  blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
  const targetUrl = blobs[0].url;

  const dataResp = await fetch(`${targetUrl}?t=${Date.now()}`, { cache: 'no-store' });
  if (!dataResp.ok) return defaultCloudDb();
  const parsed = await dataResp.json();
  return { ...defaultCloudDb(), ...parsed };
}

async function writeCloudDb(db) {
  const token = getToken();
  if (!token) throw new Error('BLOB_READ_WRITE_TOKEN not configured');

  db.updatedAt = new Date().toISOString();
  const putResp = await fetch(`${BLOB_API}/${DB_FILENAME}`, {
    method: 'PUT',
    headers: {
      authorization: `Bearer ${token}`,
      'x-api-version': '7',
      'x-content-type': 'application/json',
      'x-add-random-suffix': '0',
      'x-allow-overwrite': '1',
      'x-cache-control-max-age': '0',
    },
    body: JSON.stringify(db),
  });

  if (!putResp.ok) {
    const errText = await putResp.text();
    throw new Error(`Blob write failed (${putResp.status}): ${errText}`);
  }
  return await putResp.json();
}

async function uploadPdfToBlob(filename, base64Data) {
  const token = getToken();
  if (!token) throw new Error('BLOB_READ_WRITE_TOKEN not configured');

  const safeName = String(filename || 'document.pdf').replace(/[^a-zA-Z0-9._-]/g, '_');
  const cleanB64 = String(base64Data).replace(/^data:[^;]+;base64,/, '');
  const buffer = Buffer.from(cleanB64, 'base64');

  const putResp = await fetch(`${BLOB_API}/pdfs/${Date.now()}-${safeName}`, {
    method: 'PUT',
    headers: {
      authorization: `Bearer ${token}`,
      'x-api-version': '7',
      'x-content-type': 'application/pdf',
      'x-add-random-suffix': '1',
    },
    body: buffer,
  });

  if (!putResp.ok) {
    const errText = await putResp.text();
    throw new Error(`PDF upload failed (${putResp.status}): ${errText}`);
  }
  const uploaded = await putResp.json();
  return uploaded.url;
}

function sanitizeForPublic(db, studentId) {
  return {
    connected: Boolean(getToken()),
    updatedAt: db.updatedAt,
    liveClass: db.liveClass,
    bankDetails: db.bankDetails,
    timetablePdf: db.timetablePdf,
    timetable: db.timetable,
    centers: db.centers,
    lessons: db.lessons,
    tutes: db.tutes,
    quizQuestions: db.quizQuestions,
    announcements: db.announcements,
    marks: db.marks,
    attendanceLog: studentId
      ? (db.attendanceLog || []).filter((a) => a.studentId === studentId)
      : [],
    receipts: studentId
      ? (db.slips || []).filter((s) => s.studentId === studentId)
      : [],
    studentRecord: studentId
      ? (db.students || []).find((s) => s.id === studentId) || null
      : null,
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');

  try {
    if (req.method === 'GET') {
      const db = await readCloudDb();
      const studentId = req.query?.studentId ? String(req.query.studentId).trim() : '';
      const adminToken = req.headers['x-admin-token'] ? String(req.headers['x-admin-token']) : '';

      if (adminToken && adminToken === makeAdminToken(db.admin)) {
        const { password, ...safeAdmin } = db.admin;
        return res.status(200).json({
          connected: Boolean(getToken()),
          isAdmin: true,
          adminInfo: safeAdmin,
          ...db,
          admin: safeAdmin,
        });
      }
      return res.status(200).json(sanitizeForPublic(db, studentId));
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { action } = body;
      const db = await readCloudDb();

      // 1. Admin Login (supports Username "namal" OR Gmail "namalsirmaths@gmail.com" + Password)
      if (action === 'admin_login') {
        const identifier = String(body.username || '').trim().toLowerCase();
        const password = String(body.password || '').trim();
        const validUser =
          identifier === String(db.admin.username || 'namal').toLowerCase() ||
          identifier === String(db.admin.gmail || 'namalsirmaths@gmail.com').toLowerCase();
        if (validUser && password === String(db.admin.password || 'namal2027')) {
          const token = makeAdminToken(db.admin);
          const { password: _p, ...safeAdmin } = db.admin;
          return res.status(200).json({
            ok: true,
            adminToken: token,
            data: { ...db, admin: safeAdmin, connected: Boolean(getToken()) },
          });
        }
        return res.status(401).json({ ok: false, error: 'Invalid Username / Gmail or Password' });
      }

      // 2. Student Profile Registration / Update
      if (action === 'register_student') {
        const st = body.student || {};
        if (!st.id || !st.name) return res.status(400).json({ ok: false, error: 'Missing student name or ID' });
        const existing = db.students.find((s) => s.id === st.id);
        if (existing) {
          Object.assign(existing, {
            name: st.name,
            grade: st.grade || existing.grade,
            school: st.school || existing.school,
            center: st.center || existing.center,
            phone: st.phone || existing.phone,
            guardian: st.guardian || existing.guardian,
          });
        } else {
          db.students.unshift({
            id: st.id,
            name: st.name,
            grade: st.grade || 'Grade 11 - O/L',
            school: st.school || '—',
            center: st.center || 'නැණස — කොටියාකුඹුර (Physical)',
            phone: st.phone || '—',
            guardian: st.guardian || '—',
            attendanceCount: 0,
            status: 'Active',
            registeredAt: new Date().toISOString(),
          });
        }
        await writeCloudDb(db);
        return res.status(200).json({ ok: true, student: db.students.find((s) => s.id === st.id) });
      }

      // 3. Student Payment Slip Upload / Online Payment
      if (action === 'submit_slip') {
        const slip = body.slip || {};
        if (!slip.studentId || !slip.month) return res.status(400).json({ ok: false, error: 'Missing slip fields' });
        const record = {
          id: `slip-${Date.now()}`,
          studentId: slip.studentId,
          studentName: slip.studentName || 'Student',
          phone: String(slip.phone || '').replace(/\D/g, '') || '94703819697',
          month: slip.month,
          amount: slip.amount || db.bankDetails.fee || 'Rs. 3,500',
          method: slip.method || 'Slip Upload',
          status: slip.status || 'Pending Verification',
          createdAt: new Date().toISOString(),
        };
        db.slips.unshift(record);
        await writeCloudDb(db);
        return res.status(200).json({ ok: true, slip: record });
      }

      // 4. Student Quiz Submission
      if (action === 'submit_quiz_mark') {
        const m = body.mark || {};
        db.marks.push({
          studentId: m.studentId || '',
          label: m.label || 'Quiz',
          title: m.title || 'Practice Quiz',
          score: Number(m.score) || 0,
          createdAt: new Date().toISOString(),
        });
        await writeCloudDb(db);
        return res.status(200).json({ ok: true });
      }

      // ---- AUTHENTICATED SIR-ONLY ADMIN ACTIONS ----
      const adminToken = String(body.adminToken || req.headers['x-admin-token'] || '');
      if (!adminToken || adminToken !== makeAdminToken(db.admin)) {
        return res.status(403).json({ ok: false, error: 'Unauthorized: Sir Admin login required' });
      }

      if (action === 'admin_upload_pdf') {
        const pdfUrl = await uploadPdfToBlob(body.filename, body.base64Data);
        return res.status(200).json({ ok: true, url: pdfUrl });
      }

      if (action === 'admin_save_state') {
        const patch = body.patch || {};
        const allowedKeys = [
          'liveClass',
          'bankDetails',
          'timetablePdf',
          'timetable',
          'centers',
          'lessons',
          'tutes',
          'quizQuestions',
          'students',
          'slips',
          'attendanceLog',
          'marks',
          'announcements',
        ];
        allowedKeys.forEach((k) => {
          if (patch[k] !== undefined) db[k] = patch[k];
        });
        await writeCloudDb(db);
        return res.status(200).json({ ok: true, updatedAt: db.updatedAt });
      }

      if (action === 'admin_update_credentials') {
        if (body.username) db.admin.username = String(body.username).trim();
        if (body.gmail) db.admin.gmail = String(body.gmail).trim();
        if (body.password && String(body.password).length >= 6) {
          db.admin.password = String(body.password).trim();
        }
        await writeCloudDb(db);
        return res.status(200).json({
          ok: true,
          adminToken: makeAdminToken(db.admin),
          admin: { username: db.admin.username, gmail: db.admin.gmail },
        });
      }

      return res.status(400).json({ ok: false, error: 'Unknown action' });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('DB API Error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Server error' });
  }
}
