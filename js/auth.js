/* ==========================================================================
   Authentication & Session Module
   Staff and Student validation logic are intentionally kept separate.
   ========================================================================== */
(function () {
  const SESSION_KEYS = {
    staff: 'college_portal_staff_session',
    student: 'college_portal_student_session'
  };

  function safeStorageGet(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch (_) {
      /* Ignore storage restrictions gracefully */
    }
  }

  function safeStorageRemove(key) {
    try {
      window.sessionStorage.removeItem(key);
    } catch (_) {
      /* Ignore storage restrictions gracefully */
    }
  }

  // In-memory backup so sessions remain seamless even if storage is disabled
  const memorySession = {
    staff: null,
    student: null
  };

  function authenticateStaff(rawId, rawPassword) {
    const teacherId = String(rawId || '').trim();
    const password = String(rawPassword || '');

    if (!teacherId && !password) {
      return {
        ok: false,
        type: 'warning',
        field: 'both',
        message: 'Please enter your login credentials.'
      };
    }

    if (!teacherId) {
      return {
        ok: false,
        type: 'warning',
        field: 'id',
        message: 'Please enter your Teacher ID.'
      };
    }

    if (!password) {
      return {
        ok: false,
        type: 'warning',
        field: 'password',
        message: 'Please enter your password.'
      };
    }

    const account = window.PORTAL_DATA.staffAccounts.find(function (item) {
      return item.id.toLowerCase() === teacherId.toLowerCase();
    });

    if (!account) {
      return {
        ok: false,
        type: 'error',
        field: 'id',
        message: 'Invalid User ID or Roll Number!'
      };
    }

    if (account.password !== password) {
      return {
        ok: false,
        type: 'error',
        field: 'password',
        message: 'Incorrect Password! Please try again.'
      };
    }

    // Store staff session cleanly (and clear any student session)
    memorySession.student = null;
    safeStorageRemove(SESSION_KEYS.student);

    memorySession.staff = account.id;
    safeStorageSet(SESSION_KEYS.staff, account.id);

    return { ok: true, user: account };
  }

  function authenticateStudent(rawRoll, rawPassword) {
    const rollNumber = String(rawRoll || '').trim();
    const password = String(rawPassword || '');

    if (!rollNumber && !password) {
      return {
        ok: false,
        type: 'warning',
        field: 'both',
        message: 'Please enter your login credentials.'
      };
    }

    if (!rollNumber) {
      return {
        ok: false,
        type: 'warning',
        field: 'id',
        message: 'Please enter your Roll Number.'
      };
    }

    if (!password) {
      return {
        ok: false,
        type: 'warning',
        field: 'password',
        message: 'Please enter your password.'
      };
    }

    const account = window.PORTAL_DATA.studentAccounts.find(function (item) {
      return item.rollNumber.toLowerCase() === rollNumber.toLowerCase();
    });

    if (!account) {
      return {
        ok: false,
        type: 'error',
        field: 'id',
        message: 'Invalid User ID or Roll Number!'
      };
    }

    if (account.password !== password) {
      return {
        ok: false,
        type: 'error',
        field: 'password',
        message: 'Incorrect Password! Please try again.'
      };
    }

    // Store student session cleanly (and clear any staff session)
    memorySession.staff = null;
    safeStorageRemove(SESSION_KEYS.staff);

    memorySession.student = account.rollNumber;
    safeStorageSet(SESSION_KEYS.student, account.rollNumber);

    return { ok: true, user: account };
  }

  function getActiveStaff() {
    const id = memorySession.staff || safeStorageGet(SESSION_KEYS.staff);
    if (!id) return null;
    return (
      window.PORTAL_DATA.staffAccounts.find(function (a) {
        return a.id === id;
      }) || null
    );
  }

  function getActiveStudent() {
    const roll = memorySession.student || safeStorageGet(SESSION_KEYS.student);
    if (!roll) return null;
    return (
      window.PORTAL_DATA.studentAccounts.find(function (a) {
        return a.rollNumber === roll;
      }) || null
    );
  }

  function logout(role) {
    if (!role || role === 'staff') {
      memorySession.staff = null;
      safeStorageRemove(SESSION_KEYS.staff);
    }
    if (!role || role === 'student') {
      memorySession.student = null;
      safeStorageRemove(SESSION_KEYS.student);
    }
  }

  window.PORTAL_AUTH = {
    authenticateStaff: authenticateStaff,
    authenticateStudent: authenticateStudent,
    getActiveStaff: getActiveStaff,
    getActiveStudent: getActiveStudent,
    logout: logout
  };
})();
