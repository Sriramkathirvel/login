/* ==========================================================================
   Toast Notification Manager
   Supports error (red), warning (amber), and success (green) toasts with
   auto-dismiss progress bars and manual close buttons.
   ========================================================================== */
(function () {
  const TYPE_CONFIG = {
    success: { title: 'Success', icon: 'check-circle-2' },
    error: { title: 'Authentication Failed', icon: 'alert-circle' },
    warning: { title: 'Required Field', icon: 'alert-triangle' }
  };

  function getContainer() {
    let el = document.getElementById('toast-container');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast-container';
      el.className = 'toast-container';
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  }

  function dismissToast(toast) {
    if (!toast || toast.dataset.closing === 'true') return;
    toast.dataset.closing = 'true';
    toast.classList.add('is-leaving');
    window.setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 230);
  }

  window.showToast = function showToast(options) {
    const type = options.type || 'error';
    const config = TYPE_CONFIG[type] || TYPE_CONFIG.error;
    const title = options.title || config.title;
    const message = options.message || '';
    const duration = typeof options.duration === 'number' ? options.duration : 4200;

    const container = getContainer();

    // Limit simultaneous toasts to keep UI clean
    while (container.children.length >= 3) {
      container.removeChild(container.firstChild);
    }

    const toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

    const iconWrap = document.createElement('div');
    iconWrap.className = 'toast-icon';
    iconWrap.innerHTML = window.renderIcon(config.icon, 20);

    const body = document.createElement('div');
    body.className = 'toast-body';

    const titleEl = document.createElement('div');
    titleEl.className = 'toast-title';
    titleEl.textContent = title;

    const msgEl = document.createElement('div');
    msgEl.className = 'toast-message';
    msgEl.textContent = message;

    body.appendChild(titleEl);
    body.appendChild(msgEl);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.innerHTML = window.renderIcon('x', 16);
    closeBtn.addEventListener('click', function () {
      dismissToast(toast);
    });

    const progress = document.createElement('div');
    progress.className = 'toast-progress';
    progress.style.animationDuration = duration + 'ms';

    toast.appendChild(iconWrap);
    toast.appendChild(body);
    toast.appendChild(closeBtn);
    toast.appendChild(progress);
    container.appendChild(toast);

    const timer = window.setTimeout(function () {
      dismissToast(toast);
    }, duration);

    toast.addEventListener('mouseenter', function () {
      progress.style.animationPlayState = 'paused';
    });

    toast.addEventListener('mouseleave', function () {
      progress.style.animationPlayState = 'running';
    });

    return {
      close: function () {
        window.clearTimeout(timer);
        dismissToast(toast);
      }
    };
  };
})();
