const header = document.querySelector('header');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('#nav-menu');

if (header && menuToggle && navMenu) {
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    const setMenuOpen = (open) => {
        header.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute(
            'aria-label',
            open ? 'Tutup menu navigasi' : 'Buka menu navigasi'
        );
    };

    menuToggle.addEventListener('click', () => {
        setMenuOpen(!header.classList.contains('is-open'));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
        if (!header.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('is-open')) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    mobileQuery.addEventListener('change', (event) => {
        if (!event.matches) {
            setMenuOpen(false);
        }
    });
}

// Smooth momentum / inertia scroll (desktop wheel)
(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncScrollClass = () => {
        document.documentElement.classList.toggle('has-smooth-scroll', !reducedMotionQuery.matches);
    };
    syncScrollClass();
    reducedMotionQuery.addEventListener('change', syncScrollClass);

    let currentScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let rafId = null;
    let lastTime = 0;

    const getMaxScroll = () =>
        Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const isInsideScrollable = (target) => {
        let el = target instanceof Element ? target : null;
        while (el && el !== document.body && el !== document.documentElement) {
            const style = window.getComputedStyle(el);
            const canScrollY =
                (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
                el.scrollHeight > el.clientHeight;
            if (canScrollY) return true;
            el = el.parentElement;
        }
        return false;
    };

    const normalizeDeltaY = (event) => {
        if (event.deltaMode === 1) return event.deltaY * 16;
        if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
        return event.deltaY;
    };

    const step = (now) => {
        const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
        lastTime = now;

        const easing = 1 - Math.exp(-7.5 * dt);
        currentScroll += (targetScroll - currentScroll) * easing;

        if (Math.abs(targetScroll - currentScroll) < 0.5) {
            currentScroll = targetScroll;
            window.scrollTo({ top: currentScroll, behavior: 'instant' });
            rafId = null;
            lastTime = 0;
            return;
        }

        window.scrollTo({ top: currentScroll, behavior: 'instant' });
        rafId = requestAnimationFrame(step);
    };

    const start = () => {
        if (rafId === null) {
            lastTime = 0;
            rafId = requestAnimationFrame(step);
        }
    };

    window.addEventListener(
        'wheel',
        (event) => {
            if (reducedMotionQuery.matches) return;
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            if (isInsideScrollable(event.target)) return;

            const delta = normalizeDeltaY(event);
            if (delta === 0) return;

            event.preventDefault();

            if (rafId === null) {
                currentScroll = window.scrollY;
                targetScroll = window.scrollY;
            }

            targetScroll = clamp(targetScroll + delta, 0, getMaxScroll());
            start();
        },
        { passive: false }
    );

    window.addEventListener(
        'scroll',
        () => {
            if (rafId === null) {
                currentScroll = window.scrollY;
                targetScroll = window.scrollY;
            }
        },
        { passive: true }
    );

    window.addEventListener('resize', () => {
        const max = getMaxScroll();
        targetScroll = clamp(targetScroll, 0, max);
        currentScroll = clamp(currentScroll, 0, max);
    });
})();

// Contact form validation & status feedback
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nama = contactForm.nama.value.trim();
        const whatsapp = contactForm.whatsapp.value.trim();
        const subjek = contactForm.subjek.value.trim();
        const pesan = contactForm.pesan.value.trim();
        const digitsOnly = whatsapp.replace(/\D/g, '');

        formStatus.classList.remove('is-error', 'is-success');

        if (!nama || !whatsapp || !subjek || !pesan) {
            formStatus.textContent = 'Mohon lengkapi semua kolom terlebih dahulu.';
            formStatus.classList.add('is-error');
            return;
        }

        if (digitsOnly.length < 9 || digitsOnly.length > 15) {
            formStatus.textContent = 'Nomor WhatsApp tidak valid (gunakan 9–15 digit angka).';
            formStatus.classList.add('is-error');
            contactForm.whatsapp.focus();
            return;
        }

        formStatus.textContent =
            'Data berhasil divalidasi. Form ini belum terhubung ke server/API pengiriman pesan.';
        formStatus.classList.add('is-success');
        contactForm.reset();
    });
}

// Sign page: Masuk & Daftar animated tabs, password toggle, & password match check
const signCard = document.querySelector('.sign-card');

if (signCard) {
    const signHead = signCard.querySelector('.sign-head');
    const signTitle = signCard.querySelector('#sign-title');
    const signSubtitle = signCard.querySelector('#sign-subtitle');
    const signTabs = signCard.querySelectorAll('.sign-tab');
    const panelsWrap = signCard.querySelector('.sign-panels');
    const loginForm = signCard.querySelector('#panel-login');
    const registerForm = signCard.querySelector('#panel-register');
    const loginStatus = signCard.querySelector('#login-status');
    const registerStatus = signCard.querySelector('#register-status');
    const regPassword = signCard.querySelector('#reg-password');
    const regConfirmPassword = signCard.querySelector('#reg-confirm-password');
    const passwordMatch = signCard.querySelector('#password-match');
    const matchText = passwordMatch ? passwordMatch.querySelector('.match-text') : null;

    const headCopy = {
        login: {
            title: 'Selamat datang kembali',
            subtitle: 'Masuk untuk mengelola WhatsApp API Anda.'
        },
        register: {
            title: 'Buat akun gratis',
            subtitle: 'Daftar dengan nomor WhatsApp untuk mulai menggunakan API.'
        }
    };

    const syncPanelHeight = () => {
        const activePanel = signCard.querySelector('.sign-form.is-active');
        if (activePanel && panelsWrap) {
            panelsWrap.style.height = `${activePanel.offsetHeight}px`;
        }
    };

    const setMode = (mode, animateCopy = true) => {
        const isRegister = mode === 'register';
        signCard.dataset.mode = mode;

        signTabs.forEach((tab) => {
            const active = tab.dataset.target === mode;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', String(active));
        });

        loginForm.classList.toggle('is-active', !isRegister);
        registerForm.classList.toggle('is-active', isRegister);

        if (animateCopy && signHead && signTitle && signSubtitle) {
            signHead.classList.add('is-switching');
            setTimeout(() => {
                signTitle.textContent = headCopy[mode].title;
                signSubtitle.textContent = headCopy[mode].subtitle;
                signHead.classList.remove('is-switching');
            }, 140);
        } else if (signTitle && signSubtitle) {
            signTitle.textContent = headCopy[mode].title;
            signSubtitle.textContent = headCopy[mode].subtitle;
        }

        requestAnimationFrame(syncPanelHeight);
    };

    signTabs.forEach((tab) => {
        tab.addEventListener('click', () => setMode(tab.dataset.target));
    });

    signCard.querySelectorAll('[data-switch]').forEach((btn) => {
        btn.addEventListener('click', () => setMode(btn.dataset.switch));
    });

    // Support direct link via #daftar / ?mode=daftar
    const params = new URLSearchParams(window.location.search);
    if (window.location.hash === '#daftar' || params.get('mode') === 'daftar') {
        setMode('register', false);
    } else {
        syncPanelHeight();
    }

    window.addEventListener('resize', syncPanelHeight);

    // Password show/hide toggles
    signCard.querySelectorAll('.toggle-password').forEach((btn) => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            if (!input) return;
            const show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            btn.classList.toggle('is-visible', show);
            btn.setAttribute('aria-pressed', String(show));
            btn.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
        });
    });

    // Real-time animated password match check
    const checkPasswordMatch = (shakeOnMismatch = false) => {
        if (!regPassword || !regConfirmPassword || !passwordMatch || !matchText) return true;

        const pass = regPassword.value;
        const confirm = regConfirmPassword.value;

        regConfirmPassword.classList.remove('is-match', 'is-mismatch', 'is-shake');
        passwordMatch.classList.remove('is-match', 'is-mismatch');

        if (!confirm) {
            matchText.textContent = '';
            syncPanelHeight();
            return false;
        }

        if (pass === confirm) {
            regConfirmPassword.classList.add('is-match');
            passwordMatch.classList.add('is-match');
            matchText.textContent = 'Password sama';
            syncPanelHeight();
            return true;
        }

        regConfirmPassword.classList.add('is-mismatch');
        passwordMatch.classList.add('is-mismatch');
        matchText.textContent = 'Password belum sama';
        if (shakeOnMismatch) {
            void regConfirmPassword.offsetWidth;
            regConfirmPassword.classList.add('is-shake');
        }
        syncPanelHeight();
        return false;
    };

    if (regPassword && regConfirmPassword) {
        regPassword.addEventListener('input', () => checkPasswordMatch(false));
        regConfirmPassword.addEventListener('input', () => checkPasswordMatch(false));
    }

    const isValidWhatsapp = (value) => {
        const digits = value.replace(/\D/g, '');
        return digits.length >= 9 && digits.length <= 15;
    };

    // Login validation
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const whatsapp = loginForm.whatsapp.value.trim();
        const password = loginForm.password.value;

        loginStatus.classList.remove('is-error', 'is-success');

        if (!whatsapp || !password) {
            loginStatus.textContent = 'Mohon isi WhatsApp dan Password.';
            loginStatus.classList.add('is-error');
            syncPanelHeight();
            return;
        }

        if (!isValidWhatsapp(whatsapp)) {
            loginStatus.textContent = 'Nomor WhatsApp tidak valid (gunakan 9–15 digit angka).';
            loginStatus.classList.add('is-error');
            loginForm.whatsapp.focus();
            syncPanelHeight();
            return;
        }

        loginStatus.textContent =
            'Data masuk berhasil divalidasi. Form ini belum terhubung ke server/API.';
        loginStatus.classList.add('is-success');
        syncPanelHeight();
    });

    // Register validation
    registerForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const firstName = registerForm.firstName.value.trim();
        const whatsapp = registerForm.whatsapp.value.trim();
        const password = registerForm.password.value;
        const confirmPassword = registerForm.confirmPassword.value;

        registerStatus.classList.remove('is-error', 'is-success');

        if (!firstName || !whatsapp || !password || !confirmPassword) {
            registerStatus.textContent = 'Mohon lengkapi semua kolom wajib (*).';
            registerStatus.classList.add('is-error');
            syncPanelHeight();
            return;
        }

        if (!isValidWhatsapp(whatsapp)) {
            registerStatus.textContent = 'Nomor WhatsApp tidak valid (gunakan 9–15 digit angka).';
            registerStatus.classList.add('is-error');
            registerForm.whatsapp.focus();
            syncPanelHeight();
            return;
        }

        if (password !== confirmPassword) {
            checkPasswordMatch(true);
            registerStatus.textContent = 'Konfirmasi password tidak sama dengan password.';
            registerStatus.classList.add('is-error');
            registerForm.confirmPassword.focus();
            syncPanelHeight();
            return;
        }

        registerStatus.textContent =
            'Data pendaftaran berhasil divalidasi. Form ini belum terhubung ke server/API.';
        registerStatus.classList.add('is-success');
        syncPanelHeight();
    });
}
