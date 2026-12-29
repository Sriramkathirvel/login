/* ==========================================================================
   Preloaded Demo Credentials & Portal Datasets
   Staff and student account stores are strictly separated.
   ========================================================================== */
(function () {
  window.PORTAL_DATA = {
    staffAccounts: [
      {
        id: 'STAFF001',
        password: 'staff123',
        role: 'staff',
        name: 'Prof. Rajesh Kumar',
        initials: 'RK',
        designation: 'Associate Professor & Head of Year',
        department: 'Department of Computer Science',
        email: 'rajesh.kumar@collegeportal.edu',
        phone: '+91 98400 11220',
        cabin: 'Academic Block B, Room 304',
        experience: '12 Years',
        officeHours: 'Mon–Fri, 2:00 PM – 4:00 PM',
        stats: {
          courses: 4,
          students: 124,
          lecturesToday: 3,
          pendingEvaluations: 18
        },
        classes: [
          { code: 'CS301', name: 'Data Structures & Algorithms', semester: 'Sem V', section: 'Section A', enrolled: 62, progress: 78 },
          { code: 'CS304', name: 'Database Management Systems', semester: 'Sem V', section: 'Section A', enrolled: 62, progress: 72 },
          { code: 'CS311', name: 'DBMS Lab', semester: 'Sem V', section: 'Batch A1', enrolled: 32, progress: 84 },
          { code: 'CS105', name: 'Problem Solving in Python', semester: 'Sem I', section: 'Section B', enrolled: 60, progress: 65 }
        ],
        schedule: [
          { time: '09:30 AM', title: 'CS301 — Data Structures & Algorithms', sub: 'Lecture Hall 204 • Section A', status: 'Completed' },
          { time: '11:15 AM', title: 'CS304 — Database Management Systems', sub: 'Lecture Hall 208 • Section A', status: 'Next' },
          { time: '02:00 PM', title: 'CS311 — DBMS Lab Practical', sub: 'Computer Lab 3 • Batch A1', status: 'Scheduled' },
          { time: '04:00 PM', title: 'Faculty Academic Review Meeting', sub: 'Conference Room 1 • CS Dept.', status: 'Scheduled' }
        ],
        roster: [
          { rollNumber: '324ucs201', name: 'Aarav Sharma', semester: 'Sem V', attendance: 92, status: 'Present' },
          { rollNumber: '324ucs202', name: 'Priya Nair', semester: 'Sem V', attendance: 88, status: 'Present' },
          { rollNumber: '324ucs203', name: 'Karthik Reddy', semester: 'Sem V', attendance: 79, status: 'Absent' },
          { rollNumber: '324ucs204', name: 'Meera Krishnan', semester: 'Sem V', attendance: 95, status: 'Present' },
          { rollNumber: '324ucs205', name: 'Rohan Verma', semester: 'Sem V', attendance: 71, status: 'Present' },
          { rollNumber: '324ucs206', name: 'Ananya Iyer', semester: 'Sem V', attendance: 90, status: 'Present' }
        ],
        notices: [
          { title: 'Internal Assessment II Question Paper Submission', meta: 'Due Jan 06, 2027 • Exam Cell' },
          { title: 'Department Accreditation Review Walkthrough', meta: 'Jan 10, 2027 • Main Auditorium' },
          { title: 'Semester V Attendance Lock Reminder', meta: 'Finalize before Jan 15, 2027' }
        ]
      }
    ],

    studentAccounts: [
      {
        rollNumber: '324ucs201',
        password: '12345',
        role: 'student',
        name: 'Aarav Sharma',
        initials: 'AS',
        department: 'B.Sc. Computer Science',
        semester: 'Semester V (2026–27)',
        section: 'Section A',
        email: '324ucs201@collegeportal.edu',
        phone: '+91 98401 20101',
        advisor: 'Prof. Rajesh Kumar',
        batch: '2024 – 2027',
        stats: {
          attendance: '92%',
          cgpa: '8.84',
          courses: 5,
          pendingTasks: 2
        },
        courses: [
          { code: 'CS301', name: 'Data Structures & Algorithms', faculty: 'Prof. Rajesh Kumar', credits: 4, attendance: 94 },
          { code: 'CS304', name: 'Database Management Systems', faculty: 'Prof. Rajesh Kumar', credits: 4, attendance: 91 },
          { code: 'CS306', name: 'Operating Systems', faculty: 'Dr. Kavitha Rao', credits: 4, attendance: 89 },
          { code: 'CS309', name: 'Computer Networks', faculty: 'Prof. Suresh Babu', credits: 3, attendance: 95 },
          { code: 'CS311', name: 'DBMS Practical Lab', faculty: 'Prof. Rajesh Kumar', credits: 2, attendance: 90 }
        ],
        timetable: [
          { time: '09:30 AM', title: 'CS301 — Data Structures & Algorithms', sub: 'Lecture Hall 204 • Prof. Rajesh Kumar', status: 'Completed' },
          { time: '11:15 AM', title: 'CS304 — Database Management Systems', sub: 'Lecture Hall 208 • Prof. Rajesh Kumar', status: 'Next' },
          { time: '01:30 PM', title: 'CS306 — Operating Systems', sub: 'Lecture Hall 202 • Dr. Kavitha Rao', status: 'Scheduled' },
          { time: '03:00 PM', title: 'CS309 — Computer Networks', sub: 'Seminar Hall 1 • Prof. Suresh Babu', status: 'Scheduled' }
        ],
        notices: [
          { title: 'DBMS Assignment #3 — ER Diagram Normalization', meta: 'Submit by Jan 04, 2027 • Pending' },
          { title: 'Annual Tech Symposium Registration Open', meta: 'Department of CS • Closes Jan 12, 2027' },
          { title: 'Library Extended Hours During Exam Prep', meta: 'Open 8:00 AM – 9:30 PM starting Monday' }
        ]
      },
      {
        rollNumber: '324ucs202',
        password: '12345',
        role: 'student',
        name: 'Priya Nair',
        initials: 'PN',
        department: 'B.Sc. Computer Science',
        semester: 'Semester V (2026–27)',
        section: 'Section A',
        email: '324ucs202@collegeportal.edu',
        phone: '+91 98401 20202',
        advisor: 'Prof. Rajesh Kumar',
        batch: '2024 – 2027',
        stats: {
          attendance: '88%',
          cgpa: '9.12',
          courses: 5,
          pendingTasks: 1
        },
        courses: [
          { code: 'CS301', name: 'Data Structures & Algorithms', faculty: 'Prof. Rajesh Kumar', credits: 4, attendance: 90 },
          { code: 'CS304', name: 'Database Management Systems', faculty: 'Prof. Rajesh Kumar', credits: 4, attendance: 87 },
          { code: 'CS306', name: 'Operating Systems', faculty: 'Dr. Kavitha Rao', credits: 4, attendance: 84 },
          { code: 'CS309', name: 'Computer Networks', faculty: 'Prof. Suresh Babu', credits: 3, attendance: 92 },
          { code: 'CS311', name: 'DBMS Practical Lab', faculty: 'Prof. Rajesh Kumar', credits: 2, attendance: 88 }
        ],
        timetable: [
          { time: '09:30 AM', title: 'CS301 — Data Structures & Algorithms', sub: 'Lecture Hall 204 • Prof. Rajesh Kumar', status: 'Completed' },
          { time: '11:15 AM', title: 'CS304 — Database Management Systems', sub: 'Lecture Hall 208 • Prof. Rajesh Kumar', status: 'Next' },
          { time: '02:00 PM', title: 'CS311 — DBMS Practical Lab', sub: 'Computer Lab 3 • Batch A1', status: 'Scheduled' },
          { time: '03:45 PM', title: 'CS306 — Operating Systems Tutorial', sub: 'Room 110 • Dr. Kavitha Rao', status: 'Scheduled' }
        ],
        notices: [
          { title: 'Operating Systems Lab Viva Schedule Posted', meta: 'Batch A1 • Jan 07, 2027' },
          { title: 'Merit Scholarship Renewal Verification', meta: 'Academic Office • Due Jan 14, 2027' },
          { title: 'Annual Tech Symposium Registration Open', meta: 'Department of CS • Closes Jan 12, 2027' }
        ]
      }
    ]
  };
})();
