import type { Metadata } from "next";
import "../styles/sign.css";

export const metadata: Metadata = {
  title: "Masuk / Daftar - FUMTECH WhatsApp API",
  description: "Masuk atau buat akun gratis untuk mengelola WhatsApp API Anda.",
};

const html = `<header>
        <a class="logo" href="/">
            <img src="/assets/images/fumwa-black-tr.png" alt="fumwa-logo">
            <div class="text">
                <p id="title">FUMTECH</p>
                <p id="sub-title">WhatsApp API</p>
            </div>
        </a>
        <button type="button" class="menu-toggle" aria-label="Buka menu navigasi" aria-expanded="false"
            aria-controls="nav-menu">
            <span></span>
            <span></span>
            <span></span>
        </button>
        <nav class="menu" id="nav-menu" aria-label="Navigasi utama">
            <div class="menu-inner">
                <a href="/contact">Hubungi Kami</a>
                <a href="/docs">Dokumentasi API</a>
                <a href="/sign" class="cta">Daftar Akun Gratis</a>
            </div>
        </nav>
    </header>

    <div class="space"></div>

    <div class="sign">
        <div class="sign-card" data-mode="login">
            <div class="sign-head">
                <h1 id="sign-title">Selamat datang kembali</h1>
                <p id="sign-subtitle">Masuk untuk mengelola WhatsApp API Anda.</p>
            </div>

            <div class="sign-tabs" role="tablist" aria-label="Pilih Masuk atau Daftar">
                <span class="tab-indicator" aria-hidden="true"></span>
                <button type="button" class="sign-tab is-active" role="tab" id="tab-login" aria-selected="true"
                    aria-controls="panel-login" data-target="login">
                    Masuk
                </button>
                <button type="button" class="sign-tab" role="tab" id="tab-register" aria-selected="false"
                    aria-controls="panel-register" data-target="register">
                    Daftar
                </button>
            </div>

            <div class="sign-panels">
                <!-- Form Masuk -->
                <form class="sign-form is-active" id="panel-login" role="tabpanel" aria-labelledby="tab-login"
                    novalidate>
                    <div class="form-group">
                        <label for="login-whatsapp">WhatsApp</label>
                        <input type="tel" id="login-whatsapp" name="whatsapp" placeholder="Contoh: 081234567890"
                            inputmode="tel" autocomplete="tel" required>
                    </div>
                    <div class="form-group">
                        <label for="login-password">Password</label>
                        <div class="input-wrap">
                            <input type="password" id="login-password" name="password"
                                placeholder="Masukkan password Anda" autocomplete="current-password" required>
                            <button type="button" class="toggle-password" aria-label="Tampilkan password"
                                aria-pressed="false">
                                <svg class="icon-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                                <svg class="icon-eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path
                                        d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94">
                                    </path>
                                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a21.85 21.85 0 0 1-2.16 3.19">
                                    </path>
                                    <line x1="1" y1="1" x2="23" y2="23"></line>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <button type="submit" class="submit-btn">Masuk</button>
                    <p class="form-status" id="login-status" role="status" aria-live="polite"></p>
                    <p class="sign-switch">
                        Belum punya akun?
                        <button type="button" class="link-btn" data-switch="register">Daftar sekarang</button>
                    </p>
                </form>

                <!-- Form Daftar -->
                <form class="sign-form" id="panel-register" role="tabpanel" aria-labelledby="tab-register" novalidate>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="reg-first-name">Nama depan <span class="req">*</span></label>
                            <input type="text" id="reg-first-name" name="firstName" placeholder="Nama depan"
                                autocomplete="given-name" required>
                        </div>
                        <div class="form-group">
                            <label for="reg-last-name">Nama belakang <span class="opt">(opsional)</span></label>
                            <input type="text" id="reg-last-name" name="lastName" placeholder="Nama belakang"
                                autocomplete="family-name">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="reg-whatsapp">WhatsApp <span class="req">*</span></label>
                        <input type="tel" id="reg-whatsapp" name="whatsapp" placeholder="Contoh: 081234567890"
                            inputmode="tel" autocomplete="tel" required>
                        <span class="field-hint">Digunakan untuk masuk, OTP dan informasi akun.</span>
                    </div>
                    <div class="form-group">
                        <label for="reg-password">Password <span class="req">*</span></label>
                        <div class="input-wrap">
                            <input type="password" id="reg-password" name="password" placeholder="Buat password"
                                autocomplete="new-password" required>
                            <button type="button" class="toggle-password" aria-label="Tampilkan password"
                                aria-pressed="false">
                                <svg class="icon-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                                <svg class="icon-eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path
                                        d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94">
                                    </path>
                                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a21.85 21.85 0 0 1-2.16 3.19">
                                    </path>
                                    <line x1="1" y1="1" x2="23" y2="23"></line>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="reg-confirm-password">Konfirmasi Password <span class="req">*</span></label>
                        <div class="input-wrap">
                            <input type="password" id="reg-confirm-password" name="confirmPassword"
                                placeholder="Ulangi password" autocomplete="new-password" required>
                            <button type="button" class="toggle-password" aria-label="Tampilkan konfirmasi password"
                                aria-pressed="false">
                                <svg class="icon-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                                <svg class="icon-eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path
                                        d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94">
                                    </path>
                                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a21.85 21.85 0 0 1-2.16 3.19">
                                    </path>
                                    <line x1="1" y1="1" x2="23" y2="23"></line>
                                </svg>
                            </button>
                        </div>
                        <div class="password-match" id="password-match" aria-live="polite">
                            <span class="match-icon" aria-hidden="true"></span>
                            <span class="match-text"></span>
                        </div>
                    </div>
                    <button type="submit" class="submit-btn">Daftar</button>
                    <p class="form-status" id="register-status" role="status" aria-live="polite"></p>
                    <p class="sign-switch">
                        Sudah punya akun?
                        <button type="button" class="link-btn" data-switch="login">Masuk di sini</button>
                    </p>
                </form>
            </div>
        </div>
    </div>

    <footer>
            <div class="footer-top">
                <a class="footer-brand" href="/">
                    <img src="/assets/images/fumwa-black-tr.png" alt="Logo FUMTECH">
                    <div class="footer-brand-text">
                        <p class="footer-title">FUMTECH</p>
                        <p class="footer-subtitle">WhatsApp API Unofficial</p>
                    </div>
                </a>
                <nav class="footer-social" aria-label="Media sosial">
                    <a href="https://www.tiktok.com/@fdecertainity" target="_blank" rel="noopener noreferrer">TikTok</a>
                    <a href="https://www.instagram.com/fall_dhfnnn" target="_blank" rel="noopener noreferrer">Instagram</a>
                </nav>
            </div>
            <div class="footer-mid">
                <p class="footer-disclaimer">
                    <strong>DISCLAIMER:</strong> <strong>FUMWA</strong> tidak menjamin akun WhatsApp pengguna akan selalu
                    aman dari pembatasan atau pemblokiran akibat penggunaan Unofficial WhatsApp API. Gunakan dengan bijak.
                </p>
            </div>
            <div class="footer-bottom">
                <p>Dibuat oleh Finurmine dan komunitas FUMTECH</p>
                <p>© 2026 FUMTECH</p>
            </div>
        </footer>`;

export default function Page() {
  return (
    <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
