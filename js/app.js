/* ==========================================================================
   Student & Staff Login Portal — Main Application Router & Views
   ========================================================================== */
(function () {
  const icon = window.renderIcon;
  const auth = window.PORTAL_AUTH;
  const appEl = document.getElementById('app');

  const state = {
    staffTab: 'overview',
    studentTab: 'overview',
    rosterSearch: '',
    // Cloned mutable roster state so attendance toggles persist across tab switches
    staffRoster: window.PORTAL_DATA.staffAccounts[0].roster.map(function (r) {
      return Object.assign({}, r);
    })
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function navigate(route) {
    const target = '#' + route;
    if (window.location.hash === target) {
      renderCurrentRoute();
    } else {
      window.location.hash = target;
    }
  }

  function getRoute() {
    const raw = (window.location.hash || '#home').replace(/^#\/?/, '').trim().toLowerCase();
    const valid = ['home', 'staff-login', 'student-login', 'staff-dashboard', 'student-dashboard'];
    return valid.indexOf(raw) !== -1 ? raw : 'home';
  }

  /* ------------------------------------------------------------------------
     Shared Chrome: Header & Footer
     ------------------------------------------------------------------------ */
  function renderHeader(options) {
    const opts = options || {};
    const navy = Boolean(opts.navy);
    const rightContent = opts.rightHtml || (
      '<span class="status-pill"><span class="status-dot"></span>Academic Year 2026–27</span>'
    );

    return (
      '<header class="site-header' + (navy ? ' site-header--navy' : '') + '">' +
        '<div class="header-inner">' +
          '<button type="button" class="brand" data-nav="home" aria-label="Go to portal homepage">' +
            '<span class="brand-mark">' + icon('graduation-cap', 22) + '</span>' +
            '<span class="brand-text">' +
              '<span class="brand-title">Student &amp; Staff Login Portal</span>' +
              '<span class="brand-subtitle">' + (opts.subtitle ? escapeHtml(opts.subtitle) : 'Unified College Access') + '</span>' +
            '</span>' +
          '</button>' +
          '<div class="header-meta">' + rightContent + '</div>' +
        '</div>' +
      '</header>'
    );
  }

  function renderFooter() {
    return (
      '<footer class="site-footer">' +
        '<div class="footer-inner">' +
          '<span>&copy; 2026 College Portal. All Rights Reserved.</span>' +
        '</div>' +
      '</footer>'
    );
  }

  /* ------------------------------------------------------------------------
     View 1: Homepage
     ------------------------------------------------------------------------ */
  function renderHomeView() {
    document.title = 'Student & Staff Login Portal';

    appEl.innerHTML =
      renderHeader({ subtitle: 'Unified College Access' }) +
      '<main class="page-view">' +
        '<section class="home-hero">' +
          '<div class="hero-inner">' +
            '<div class="hero-eyebrow">' + icon('building-2', 14) + ' Official Academic Portal</div>' +
            '<h1 class="hero-title">Student &amp; Staff Login Portal</h1>' +
            '<p class="hero-subtitle">Welcome! Please select your login type.</p>' +
          '</div>' +
        '</section>' +

        '<section class="portal-section" aria-label="Select login portal">' +
          '<div class="role-grid">' +
            '<button type="button" class="role-card role-card--staff" data-nav="staff-login">' +
              '<div class="role-icon-wrap">' + icon('book-user', 32) + '</div>' +
              '<span class="role-badge">Faculty &amp; Administration</span>' +
              '<h2 class="role-title">Staff Login</h2>' +
              '<p class="role-desc">Access course management, student attendance rosters, teaching schedules, and department notices.</p>' +
              '<div class="role-cta">' +
                '<span>Sign in with Teacher ID</span>' +
                '<span class="role-cta-arrow">' + icon('arrow-right', 18) + '</span>' +
              '</div>' +
            '</button>' +

            '<button type="button" class="role-card role-card--student" data-nav="student-login">' +
              '<div class="role-icon-wrap">' + icon('graduation-cap', 34) + '</div>' +
              '<span class="role-badge">Undergraduate &amp; Postgraduate</span>' +
              '<h2 class="role-title">Student Login</h2>' +
              '<p class="role-desc">View enrolled courses, daily class timetable, attendance status, academic progress, and announcements.</p>' +
              '<div class="role-cta">' +
                '<span>Sign in with Roll Number</span>' +
                '<span class="role-cta-arrow">' + icon('arrow-right', 18) + '</span>' +
              '</div>' +
            '</button>' +
          '</div>' +

          '<div class="info-strip" aria-label="Portal highlights">' +
            '<div class="info-item">' +
              '<div class="info-item-icon">' + icon('shield-check', 20) + '</div>' +
              '<div><strong>Role-Separated Access</strong><span>Dedicated login for staff &amp; students</span></div>' +
            '</div>' +
            '<div class="info-item">' +
              '<div class="info-item-icon">' + icon('clock', 20) + '</div>' +
              '<div><strong>24/7 Portal Availability</strong><span>Schedules, notices &amp; records anytime</span></div>' +
            '</div>' +
            '<div class="info-item">' +
              '<div class="info-item-icon">' + icon('smartphone', 20) + '</div>' +
              '<div><strong>Responsive Experience</strong><span>Seamless on desktop, tablet &amp; mobile</span></div>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</main>' +
      renderFooter();

    bindNavButtons();
  }

  /* ------------------------------------------------------------------------
     Views 2 & 3: Staff Login & Student Login
     ------------------------------------------------------------------------ */
  function renderLoginView(role) {
    const isStaff = role === 'staff';
    document.title = (isStaff ? 'Staff Login' : 'Student Login') + ' — Student & Staff Login Portal';

    const idFieldId = isStaff ? 'staff-id' : 'student-roll';
    const idLabel = isStaff ? 'Teacher ID' : 'Roll Number';
    const idPlaceholder = isStaff ? 'e.g. STAFF001' : 'e.g. 324ucs201';
    const pwdFieldId = isStaff ? 'staff-password' : 'student-password';
    const asideIcon = isStaff ? 'book-user' : 'graduation-cap';
    const asideTitle = isStaff ? 'Faculty &amp; Staff Workspace' : 'Student Academic Workspace';
    const asideDesc = isStaff
      ? 'Sign in using your official Teacher ID and password to manage classes, schedules, and student records.'
      : 'Sign in using your college Roll Number and password to access courses, attendance, and timetables.';

    const demoItems = isStaff
      ? '<div class="demo-cred-item">' +
          '<span>ID: <code>STAFF001</code> &bull; Pass: <code>staff123</code></span>' +
          '<button type="button" class="demo-fill-btn" data-fill-id="STAFF001" data-fill-pwd="staff123">Fill</button>' +
        '</div>'
      : '<div class="demo-cred-item">' +
          '<span>Roll: <code>324ucs201</code> &bull; Pass: <code>12345</code></span>' +
          '<button type="button" class="demo-fill-btn" data-fill-id="324ucs201" data-fill-pwd="12345">Fill</button>' +
        '</div>' +
        '<div class="demo-cred-item">' +
          '<span>Roll: <code>324ucs202</code> &bull; Pass: <code>12345</code></span>' +
          '<button type="button" class="demo-fill-btn" data-fill-id="324ucs202" data-fill-pwd="12345">Fill</button>' +
        '</div>';

    appEl.innerHTML =
      renderHeader({
        subtitle: isStaff ? 'Staff Authentication' : 'Student Authentication',
        rightHtml:
          '<button type="button" class="btn btn-secondary btn-sm" data-nav="home">' +
            icon('arrow-left', 15) + ' Back to Home' +
          '</button>'
      }) +
      '<main class="page-view">' +
        '<div class="auth-wrapper">' +
          '<div class="auth-card">' +
            '<aside class="auth-aside">' +
              '<div>' +
                '<div class="aside-icon">' + icon(asideIcon, 28) + '</div>' +
                '<h1 class="aside-title">' + asideTitle + '</h1>' +
                '<p class="aside-desc">' + asideDesc + '</p>' +
                '<ul class="aside-features">' +
                  '<li>' + icon('shield-check', 17) + '<span>Separate ' + (isStaff ? 'staff' : 'student') + ' credential verification</span></li>' +
                  '<li>' + icon('check-circle-2', 17) + '<span>Instant dashboard access after sign-in</span></li>' +
                  '<li>' + icon('lock', 17) + '<span>Protected session with quick sign-out</span></li>' +
                '</ul>' +
              '</div>' +

              '<div class="demo-box">' +
                '<div class="demo-box-header">' + icon('key-round', 14) + ' Demo Credentials</div>' +
                '<div class="demo-cred-list">' + demoItems + '</div>' +
              '</div>' +
            '</aside>' +

            '<section class="auth-form-pane">' +
              '<div class="form-top-nav">' +
                '<button type="button" class="back-link" data-nav="home">' +
                  icon('arrow-left', 16) + ' Back to Home' +
                '</button>' +
                '<span class="portal-tag">' + (isStaff ? 'Staff Portal' : 'Student Portal') + '</span>' +
              '</div>' +

              '<h2 class="form-heading">' + (isStaff ? 'Staff Login' : 'Student Login') + '</h2>' +
              '<p class="form-subheading">Enter your ' + idLabel.toLowerCase() + ' and password to continue.</p>' +

              '<div id="form-alert-slot"></div>' +

              '<form id="login-form" class="login-form" novalidate>' +
                '<div class="field-group">' +
                  '<label class="field-label" for="' + idFieldId + '">' + idLabel + '</label>' +
                  '<div class="input-wrap">' +
                    icon('id-card', 18, 'input-icon') +
                    '<input ' +
                      'id="' + idFieldId + '" ' +
                      'name="identifier" ' +
                      'type="text" ' +
                      'class="field-input" ' +
                      'placeholder="' + idPlaceholder + '" ' +
                      'autocomplete="username" ' +
                      'spellcheck="false" />' +
                  '</div>' +
                '</div>' +

                '<div class="field-group">' +
                  '<label class="field-label" for="' + pwdFieldId + '">Password</label>' +
                  '<div class="input-wrap">' +
                    icon('lock', 18, 'input-icon') +
                    '<input ' +
                      'id="' + pwdFieldId + '" ' +
                      'name="password" ' +
                      'type="password" ' +
                      'class="field-input field-input--password" ' +
                      'placeholder="Enter your password" ' +
                      'autocomplete="current-password" />' +
                    '<button ' +
                      'type="button" ' +
                      'id="toggle-password" ' +
                      'class="password-toggle" ' +
                      'aria-label="Show password" ' +
                      'aria-pressed="false" ' +
                      'title="Show password">' +
                      icon('eye', 18) +
                    '</button>' +
                  '</div>' +
                '</div>' +

                '<div class="form-actions">' +
                  '<button type="submit" class="btn btn-primary btn-full">' +
                    icon('log-in', 18) + ' Login' +
                  '</button>' +
                '</div>' +
              '</form>' +

              '<div class="switch-role-note">' +
                (isStaff
                  ? 'Are you a student? <button type="button" class="text-link-btn" data-nav="student-login">Switch to Student Login</button>'
                  : 'Are you a faculty member? <button type="button" class="text-link-btn" data-nav="staff-login">Switch to Staff Login</button>') +
              '</div>' +
            '</section>' +
          '</div>' +
        '</div>' +
      '</main>' +
      renderFooter();

    bindNavButtons();

    const form = document.getElementById('login-form');
    const idInput = document.getElementById(idFieldId);
    const pwdInput = document.getElementById(pwdFieldId);
    const toggleBtn = document.getElementById('toggle-password');
    const alertSlot = document.getElementById('form-alert-slot');

    function setInlineAlert(type, message) {
      if (!message) {
        alertSlot.innerHTML = '';
        return;
      }
      const ic = type === 'success' ? 'check-circle-2' : type === 'warning' ? 'alert-triangle' : 'alert-circle';
      alertSlot.innerHTML =
        '<div class="inline-alert inline-alert--' + type + '" role="alert">' +
          icon(ic, 18) +
          '<span>' + escapeHtml(message) + '</span>' +
        '</div>';
    }

    function clearFieldErrors() {
      idInput.classList.remove('is-invalid');
      pwdInput.classList.remove('is-invalid');
      idInput.removeAttribute('aria-invalid');
      pwdInput.removeAttribute('aria-invalid');
    }

    idInput.addEventListener('input', function () {
      idInput.classList.remove('is-invalid');
      idInput.removeAttribute('aria-invalid');
      if (alertSlot.innerHTML) setInlineAlert('', '');
    });

    pwdInput.addEventListener('input', function () {
      pwdInput.classList.remove('is-invalid');
      pwdInput.removeAttribute('aria-invalid');
      if (alertSlot.innerHTML) setInlineAlert('', '');
    });

    // Show / Hide password toggle
    toggleBtn.addEventListener('click', function () {
      const showing = pwdInput.type === 'text';
      pwdInput.type = showing ? 'password' : 'text';
      toggleBtn.innerHTML = icon(showing ? 'eye' : 'eye-off', 18);
      toggleBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      toggleBtn.setAttribute('aria-pressed', showing ? 'false' : 'true');
      toggleBtn.title = showing ? 'Show password' : 'Hide password';
    });

    // Demo credential quick-fill buttons
    appEl.querySelectorAll('.demo-fill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        idInput.value = btn.getAttribute('data-fill-id') || '';
        pwdInput.value = btn.getAttribute('data-fill-pwd') || '';
        clearFieldErrors();
        setInlineAlert('', '');
        idInput.focus();
      });
    });

    // Form submit validation
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearFieldErrors();

      const result = isStaff
        ? auth.authenticateStaff(idInput.value, pwdInput.value)
        : auth.authenticateStudent(idInput.value, pwdInput.value);

      if (!result.ok) {
        setInlineAlert(result.type, result.message);

        if (result.field === 'both') {
          idInput.classList.add('is-invalid');
          pwdInput.classList.add('is-invalid');
          idInput.setAttribute('aria-invalid', 'true');
          pwdInput.setAttribute('aria-invalid', 'true');
          idInput.focus();
        } else if (result.field === 'id') {
          idInput.classList.add('is-invalid');
          idInput.setAttribute('aria-invalid', 'true');
          idInput.focus();
        } else if (result.field === 'password') {
          pwdInput.classList.add('is-invalid');
          pwdInput.setAttribute('aria-invalid', 'true');
          pwdInput.focus();
        }

        window.showToast({
          type: result.type,
          title: result.type === 'warning' ? 'Missing Information' : 'Login Failed',
          message: result.message
        });
        return;
      }

      // Successful login
      const userName = result.user.name;
      window.showToast({
        type: 'success',
        title: 'Login Successful',
        message: 'Welcome back, ' + userName + '!'
      });

      if (isStaff) {
        state.staffTab = 'overview';
        navigate('staff-dashboard');
      } else {
        state.studentTab = 'overview';
        navigate('student-dashboard');
      }
    });

    // Focus identifier input cleanly on desktop
    window.setTimeout(function () {
      if (window.innerWidth > 768 && idInput) idInput.focus();
    }, 60);
  }

  /* ------------------------------------------------------------------------
     View 4: Staff Dashboard
     ------------------------------------------------------------------------ */
  function renderStaffDashboard() {
    const user = auth.getActiveStaff();
    if (!user) {
      window.showToast({
        type: 'warning',
        title: 'Authentication Required',
        message: 'Please log in with your Teacher ID to access the Staff Dashboard.'
      });
      navigate('staff-login');
      return;
    }

    document.title = 'Staff Dashboard — Student & Staff Login Portal';

    const presentCount = state.staffRoster.filter(function (s) {
      return s.status === 'Present';
    }).length;

    const tabs = [
      { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
      { id: 'classes', label: 'My Classes', icon: 'book-open' },
      { id: 'roster', label: 'Student Roster', icon: 'users' },
      { id: 'schedule', label: 'Schedule', icon: 'calendar' },
      { id: 'profile', label: 'Profile', icon: 'user-round' }
    ];

    const tabButtonsHtml = tabs.map(function (t) {
      return (
        '<button type="button" class="tab-btn' + (state.staffTab === t.id ? ' is-active' : '') + '" data-staff-tab="' + t.id + '">' +
          icon(t.icon, 16) + ' ' + t.label +
        '</button>'
      );
    }).join('');

    let contentHtml = '';

    if (state.staffTab === 'overview') {
      contentHtml =
        '<div class="stats-grid">' +
          renderStatCard('Assigned Courses', user.stats.courses, 'Active this semester', 'book-open') +
          renderStatCard('Total Students', user.stats.students, presentCount + '/' + state.staffRoster.length + ' marked present in Sec A', 'users') +
          renderStatCard("Today's Lectures", user.stats.lecturesToday, 'Next: CS304 at 11:15 AM', 'calendar') +
          renderStatCard('Pending Evaluations', user.stats.pendingEvaluations, 'Lab records & internals', 'clipboard-check') +
        '</div>' +
        '<div class="panel-grid">' +
          '<div class="panel-card">' +
            '<div class="panel-header">' +
              '<h2 class="panel-title">' + icon('calendar', 19) + " Today's Teaching Schedule</h2>" +
              '<button type="button" class="btn btn-secondary btn-sm" data-staff-tab="schedule">Full Schedule</button>' +
            '</div>' +
            renderScheduleList(user.schedule) +
          '</div>' +
          '<div class="panel-card">' +
            '<div class="panel-header">' +
              '<h2 class="panel-title">' + icon('bell', 19) + ' Faculty Notices</h2>' +
            '</div>' +
            renderNoticesList(user.notices) +
          '</div>' +
        '</div>';
    } else if (state.staffTab === 'classes') {
      const rows = user.classes.map(function (c) {
        return (
          '<tr>' +
            '<td><span class="badge badge-navy">' + escapeHtml(c.code) + '</span></td>' +
            '<td><strong>' + escapeHtml(c.name) + '</strong></td>' +
            '<td>' + escapeHtml(c.semester) + ' • ' + escapeHtml(c.section) + '</td>' +
            '<td>' + escapeHtml(c.enrolled) + ' students</td>' +
            '<td style="min-width:160px;">' +
              '<div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:600;">' +
                '<span>Syllabus</span><span>' + c.progress + '%</span>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + c.progress + '%"></div></div>' +
            '</td>' +
          '</tr>'
        );
      }).join('');

      contentHtml =
        '<div class="panel-card">' +
          '<div class="panel-header">' +
            '<h2 class="panel-title">' + icon('book-open', 19) + ' Assigned Courses &amp; Syllabus Progress</h2>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>Code</th><th>Course Title</th><th>Class</th><th>Enrollment</th><th>Progress</th></tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    } else if (state.staffTab === 'roster') {
      contentHtml =
        '<div class="panel-card">' +
          '<div class="panel-header">' +
            '<h2 class="panel-title">' + icon('users', 19) + ' CS301 / CS304 Student Roster (Section A)</h2>' +
            '<div class="search-box">' +
              icon('search', 16) +
              '<input id="roster-search" type="search" class="search-input" placeholder="Search roll number or name..." value="' + escapeHtml(state.rosterSearch) + '" />' +
            '</div>' +
          '</div>' +
          '<div id="roster-table-slot">' + renderRosterTable() + '</div>' +
        '</div>';
    } else if (state.staffTab === 'schedule') {
      contentHtml =
        '<div class="panel-card">' +
          '<div class="panel-header">' +
            '<h2 class="panel-title">' + icon('calendar', 19) + ' Daily Lecture &amp; Meeting Schedule</h2>' +
            '<span class="badge badge-navy">Academic Block B</span>' +
          '</div>' +
          renderScheduleList(user.schedule) +
        '</div>';
    } else if (state.staffTab === 'profile') {
      contentHtml =
        '<div class="panel-card">' +
          '<div class="panel-header">' +
            '<h2 class="panel-title">' + icon('user-round', 19) + ' Faculty Profile Details</h2>' +
            '<span class="badge badge-success">' + icon('check-circle-2', 13) + ' Verified Account</span>' +
          '</div>' +
          '<div class="profile-grid">' +
            renderProfileField('Teacher ID', user.id) +
            renderProfileField('Full Name', user.name) +
            renderProfileField('Designation', user.designation) +
            renderProfileField('Department', user.department) +
            renderProfileField('Email Address', user.email) +
            renderProfileField('Contact Phone', user.phone) +
            renderProfileField('Cabin Location', user.cabin) +
            renderProfileField('Office Hours', user.officeHours) +
          '</div>' +
        '</div>';
    }

    appEl.innerHTML =
      renderHeader({
        navy: true,
        subtitle: 'Staff Dashboard',
        rightHtml:
          '<button type="button" class="btn btn-logout" data-logout="staff">' +
            icon('log-out', 16) + ' Logout' +
          '</button>'
      }) +
      '<main class="page-view dashboard-main">' +
        '<section class="welcome-banner">' +
          '<div class="welcome-left">' +
            '<div class="user-avatar">' + escapeHtml(user.initials) + '</div>' +
            '<div>' +
              '<div class="welcome-eyebrow">Staff Portal &bull; Faculty Account</div>' +
              '<h1 class="welcome-title">Welcome, ' + escapeHtml(user.name) + '!</h1>' +
              '<div class="welcome-meta">' +
                '<span class="id-chip">' + icon('id-card', 14) + ' Teacher ID: ' + escapeHtml(user.id) + '</span>' +
                '<span>' + escapeHtml(user.designation) + '</span>' +
                '<span>&bull; ' + escapeHtml(user.department) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="welcome-actions">' +
            '<button type="button" class="btn btn-logout" data-logout="staff">' +
              icon('log-out', 16) + ' Logout' +
            '</button>' +
          '</div>' +
        '</section>' +

        '<nav class="tab-bar" aria-label="Staff dashboard navigation">' + tabButtonsHtml + '</nav>' +
        '<section>' + contentHtml + '</section>' +
      '</main>' +
      renderFooter();

    bindNavButtons();
    bindLogoutButtons();

    appEl.querySelectorAll('[data-staff-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.staffTab = btn.getAttribute('data-staff-tab');
        renderStaffDashboard();
      });
    });

    if (state.staffTab === 'roster') {
      const searchInput = document.getElementById('roster-search');
      const tableSlot = document.getElementById('roster-table-slot');

      function attachToggleListeners() {
        tableSlot.querySelectorAll('[data-toggle-roll]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const roll = btn.getAttribute('data-toggle-roll');
            const student = state.staffRoster.find(function (s) {
              return s.rollNumber === roll;
            });
            if (!student) return;
            student.status = student.status === 'Present' ? 'Absent' : 'Present';
            tableSlot.innerHTML = renderRosterTable();
            attachToggleListeners();
            window.showToast({
              type: student.status === 'Present' ? 'success' : 'warning',
              title: 'Attendance Updated',
              message: student.name + ' (' + student.rollNumber + ') marked ' + student.status + '.',
              duration: 2800
            });
          });
        });
      }

      searchInput.addEventListener('input', function () {
        state.rosterSearch = searchInput.value;
        tableSlot.innerHTML = renderRosterTable();
        attachToggleListeners();
      });

      attachToggleListeners();
    }
  }

  function renderRosterTable() {
    const query = state.rosterSearch.trim().toLowerCase();
    const filtered = state.staffRoster.filter(function (s) {
      return (
        !query ||
        s.rollNumber.toLowerCase().indexOf(query) !== -1 ||
        s.name.toLowerCase().indexOf(query) !== -1
      );
    });

    if (!filtered.length) {
      return '<p style="padding:1.25rem;text-align:center;color:var(--text-500);">No students match &ldquo;' + escapeHtml(state.rosterSearch) + '&rdquo;.</p>';
    }

    const rows = filtered.map(function (s) {
      const isPresent = s.status === 'Present';
      return (
        '<tr>' +
          '<td><code>' + escapeHtml(s.rollNumber) + '</code></td>' +
          '<td><strong>' + escapeHtml(s.name) + '</strong></td>' +
          '<td>' + escapeHtml(s.semester) + '</td>' +
          '<td style="min-width:130px;">' +
            '<span style="font-weight:700;color:' + (s.attendance < 75 ? 'var(--warning-700)' : 'var(--navy-900)') + ';">' + s.attendance + '%</span>' +
            '<div class="progress-track"><div class="progress-fill' + (s.attendance < 75 ? ' progress-fill--warn' : '') + '" style="width:' + s.attendance + '%"></div></div>' +
          '</td>' +
          '<td><span class="badge ' + (isPresent ? 'badge-success' : 'badge-danger') + '">' + escapeHtml(s.status) + '</span></td>' +
          '<td>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-toggle-roll="' + escapeHtml(s.rollNumber) + '">' +
              'Mark ' + (isPresent ? 'Absent' : 'Present') +
            '</button>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<div class="table-wrap">' +
        '<table class="data-table">' +
          '<thead><tr><th>Roll Number</th><th>Student Name</th><th>Semester</th><th>Attendance</th><th>Today</th><th>Action</th></tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     View 5: Student Dashboard
     ------------------------------------------------------------------------ */
  function renderStudentDashboard() {
    const user = auth.getActiveStudent();
    if (!user) {
      window.showToast({
        type: 'warning',
        title: 'Authentication Required',
        message: 'Please log in with your Roll Number to access the Student Dashboard.'
      });
      navigate('student-login');
      return;
    }

    document.title = 'Student Dashboard — Student & Staff Login Portal';

    const tabs = [
      { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
      { id: 'courses', label: 'My Courses', icon: 'book-open' },
      { id: 'timetable', label: 'Timetable', icon: 'calendar' },
      { id: 'profile', label: 'Profile', icon: 'user-round' }
    ];

    const tabButtonsHtml = tabs.map(function (t) {
      return (
        '<button type="button" class="tab-btn' + (state.studentTab === t.id ? ' is-active' : '') + '" data-student-tab="' + t.id + '">' +
          icon(t.icon, 16) + ' ' + t.label +
        '</button>'
      );
    }).join('');

    let contentHtml = '';

    if (state.studentTab === 'overview') {
      contentHtml =
        '<div class="stats-grid">' +
          renderStatCard('Overall Attendance', user.stats.attendance, 'Above 75% minimum requirement', 'clipboard-check') +
          renderStatCard('Current CGPA', user.stats.cgpa, 'Cumulative up to Sem IV', 'award') +
          renderStatCard('Enrolled Courses', user.stats.courses, '17 total academic credits', 'book-open') +
          renderStatCard('Pending Tasks', user.stats.pendingTasks, 'Assignments due this week', 'bell') +
        '</div>' +
        '<div class="panel-grid">' +
          '<div class="panel-card">' +
            '<div class="panel-header">' +
              '<h2 class="panel-title">' + icon('calendar', 19) + " Today's Timetable</h2>" +
              '<button type="button" class="btn btn-secondary btn-sm" data-student-tab="timetable">View All</button>' +
            '</div>' +
            renderScheduleList(user.timetable) +
          '</div>' +
          '<div class="panel-card">' +
            '<div class="panel-header">' +
              '<h2 class="panel-title">' + icon('bell', 19) + ' Recent Announcements</h2>' +
            '</div>' +
            renderNoticesList(user.notices) +
          '</div>' +
        '</div>';
    } else if (state.studentTab === 'courses') {
      const rows = user.courses.map(function (c) {
        return (
          '<tr>' +
            '<td><span class="badge badge-navy">' + escapeHtml(c.code) + '</span></td>' +
            '<td><strong>' + escapeHtml(c.name) + '</strong></td>' +
            '<td>' + escapeHtml(c.faculty) + '</td>' +
            '<td>' + escapeHtml(c.credits) + ' credits</td>' +
            '<td style="min-width:150px;">' +
              '<div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:600;">' +
                '<span>Attendance</span><span>' + c.attendance + '%</span>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + c.attendance + '%"></div></div>' +
            '</td>' +
          '</tr>'
        );
      }).join('');

      contentHtml =
        '<div class="panel-card">' +
          '<div class="panel-header">' +
            '<h2 class="panel-title">' + icon('book-open', 19) + ' Enrolled Courses &amp; Subject Attendance</h2>' +
            '<span class="badge badge-navy">' + escapeHtml(user.semester) + '</span>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>Code</th><th>Course Title</th><th>Faculty</th><th>Credits</th><th>Attendance</th></tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    } else if (state.studentTab === 'timetable') {
      contentHtml =
        '<div class="panel-card">' +
          '<div class="panel-header">' +
            '<h2 class="panel-title">' + icon('calendar', 19) + ' Daily Class Timetable</h2>' +
            '<span class="badge badge-navy">' + escapeHtml(user.section) + '</span>' +
          '</div>' +
          renderScheduleList(user.timetable) +
        '</div>';
    } else if (state.studentTab === 'profile') {
      contentHtml =
        '<div class="panel-card">' +
          '<div class="panel-header">' +
            '<h2 class="panel-title">' + icon('user-round', 19) + ' Student Profile Details</h2>' +
            '<span class="badge badge-success">' + icon('check-circle-2', 13) + ' Active Enrollment</span>' +
          '</div>' +
          '<div class="profile-grid">' +
            renderProfileField('Roll Number', user.rollNumber) +
            renderProfileField('Full Name', user.name) +
            renderProfileField('Program', user.department) +
            renderProfileField('Semester', user.semester) +
            renderProfileField('Section', user.section) +
            renderProfileField('Batch', user.batch) +
            renderProfileField('Faculty Advisor', user.advisor) +
            renderProfileField('College Email', user.email) +
          '</div>' +
        '</div>';
    }

    appEl.innerHTML =
      renderHeader({
        navy: true,
        subtitle: 'Student Dashboard',
        rightHtml:
          '<button type="button" class="btn btn-logout" data-logout="student">' +
            icon('log-out', 16) + ' Logout' +
          '</button>'
      }) +
      '<main class="page-view dashboard-main">' +
        '<section class="welcome-banner">' +
          '<div class="welcome-left">' +
            '<div class="user-avatar">' + escapeHtml(user.initials) + '</div>' +
            '<div>' +
              '<div class="welcome-eyebrow">Student Portal &bull; ' + escapeHtml(user.semester) + '</div>' +
              '<h1 class="welcome-title">Welcome, ' + escapeHtml(user.name) + '!</h1>' +
              '<div class="welcome-meta">' +
                '<span class="id-chip">' + icon('id-card', 14) + ' Roll Number: ' + escapeHtml(user.rollNumber) + '</span>' +
                '<span>' + escapeHtml(user.department) + '</span>' +
                '<span>&bull; ' + escapeHtml(user.section) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="welcome-actions">' +
            '<button type="button" class="btn btn-logout" data-logout="student">' +
              icon('log-out', 16) + ' Logout' +
            '</button>' +
          '</div>' +
        '</section>' +

        '<nav class="tab-bar" aria-label="Student dashboard navigation">' + tabButtonsHtml + '</nav>' +
        '<section>' + contentHtml + '</section>' +
      '</main>' +
      renderFooter();

    bindNavButtons();
    bindLogoutButtons();

    appEl.querySelectorAll('[data-student-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.studentTab = btn.getAttribute('data-student-tab');
        renderStudentDashboard();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Dashboard UI Helpers
     ------------------------------------------------------------------------ */
  function renderStatCard(label, value, sub, iconName) {
    return (
      '<article class="stat-card">' +
        '<div>' +
          '<div class="stat-label">' + escapeHtml(label) + '</div>' +
          '<div class="stat-value">' + escapeHtml(value) + '</div>' +
          '<div class="stat-sub">' + escapeHtml(sub) + '</div>' +
        '</div>' +
        '<div class="stat-icon">' + icon(iconName, 22) + '</div>' +
      '</article>'
    );
  }

  function renderScheduleList(items) {
    return (
      '<div class="schedule-list">' +
        items.map(function (item) {
          const badgeClass =
            item.status === 'Completed'
              ? 'badge-success'
              : item.status === 'Next'
                ? 'badge-navy'
                : 'badge-warning';
          return (
            '<div class="schedule-row">' +
              '<div class="schedule-time">' + escapeHtml(item.time) + '</div>' +
              '<div>' +
                '<div class="schedule-title">' + escapeHtml(item.title) + '</div>' +
                '<div class="schedule-sub">' + escapeHtml(item.sub) + '</div>' +
              '</div>' +
              '<span class="badge ' + badgeClass + '">' + escapeHtml(item.status) + '</span>' +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function renderNoticesList(items) {
    return (
      '<div class="notice-list">' +
        items.map(function (n) {
          return (
            '<div class="notice-item">' +
              '<div class="notice-item-title">' + escapeHtml(n.title) + '</div>' +
              '<div class="notice-item-meta">' + escapeHtml(n.meta) + '</div>' +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function renderProfileField(label, value) {
    return (
      '<div class="profile-field">' +
        '<span>' + escapeHtml(label) + '</span>' +
        '<strong>' + escapeHtml(value) + '</strong>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     Shared Event Bindings & Router Bootstrap
     ------------------------------------------------------------------------ */
  function bindNavButtons() {
    appEl.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () {
        const target = el.getAttribute('data-nav');
        if (target) navigate(target);
      });
    });
  }

  function bindLogoutButtons() {
    appEl.querySelectorAll('[data-logout]').forEach(function (el) {
      el.addEventListener('click', function () {
        const role = el.getAttribute('data-logout');
        auth.logout(role);
        window.showToast({
          type: 'success',
          title: 'Logged Out',
          message: 'You have been securely logged out of the portal.'
        });
        navigate('home');
      });
    });
  }

  function renderCurrentRoute() {
    const route = getRoute();
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (route === 'staff-login') {
      renderLoginView('staff');
    } else if (route === 'student-login') {
      renderLoginView('student');
    } else if (route === 'staff-dashboard') {
      renderStaffDashboard();
    } else if (route === 'student-dashboard') {
      renderStudentDashboard();
    } else {
      renderHomeView();
    }
  }

  window.addEventListener('hashchange', renderCurrentRoute);
  renderCurrentRoute();
})();
