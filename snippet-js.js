(() => {
  const DEMO_EMAIL = 'test@gmail.com';
  const DEMO_PASSWORD = 'test@gmail.com';

  const loginTrigger = document.getElementById('loginTrigger');
  const authStatus = document.getElementById('authStatus');
  const modal = document.getElementById('loginModal');
  const loginForm = document.getElementById('loginForm');
  const formError = document.getElementById('formError');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const closeTriggers = modal.querySelectorAll('[data-modal-close]');

  const isModalOpen = () => modal.classList.contains('is-open');

  const clearError = () => {
    formError.textContent = '';
    formError.hidden = true;
  };

  const showError = (message) => {
    formError.textContent = message;
    formError.hidden = false;
  };

  const openModal = () => {
    loginForm.reset();
    clearError();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    emailInput.focus();
  };

  const closeModal = () => {
    if (!isModalOpen()) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    loginTrigger.focus();
  };

  loginTrigger.addEventListener('click', openModal);

  closeTriggers.forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isModalOpen()) {
      closeModal();
    }
  });

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      showError('Email atau password salah. Gunakan test@gmail.com.');
      return;
    }

    clearError();
    authStatus.textContent = `Login berhasil: ${DEMO_EMAIL}`;
    authStatus.hidden = false;
    closeModal();
  });
})();
