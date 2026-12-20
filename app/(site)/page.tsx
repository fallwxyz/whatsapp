import type { Metadata } from "next";
import "./styles/home.css";

export const metadata: Metadata = {
  title: "FUMTECH - WhatsApp API Unofficial",
  description: "Kirim pesan, OTP, dan invoice via WhatsApp API dengan mudah dan gratis.",
};

const html = `<header>
        <a class="logo" href="/">
            <img src="/assets/images/fumwa-black-tr.png" alt="fumwa-logo">
            <div class="text">
                <p id="title">FUMTECH</p>
                <p id="sub-title">WhatsApp API Unofficial</p>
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

    <div class="banner">
        <div class="left">
            <p id="title">
                Kirim <span class="rotating-words"><span>pesan</span><span>OTP</span><span>invoice</span></span>
                via WhatsApp API
            </p>
            <p id="sub-title">
                dengan mudah dan gratis. Partner terbaik untuk Uji Coba, Proyek Pribadi dan Bisnis
            </p>
            <div class="button">
                <a href="" id="main-btn">Mulai Sekarang Gratis</a>
                <a href="" id="btn">Get Started!</a>
            </div>
        </div>
        <img src="/assets/images/banner.webp">
    </div>

    <section class="contact" id="hubungi-kami" aria-labelledby="contact-title">
        <div class="contact-card">
            <div class="contact-info">
                <p class="contact-eyebrow">Hubungi Kami</p>
                <h2 id="contact-title">Ada pertanyaan seputar WhatsApp API?</h2>
                <p class="contact-desc">
                    Kirimkan pesan Anda melalui formulir ini untuk konsultasi integrasi, pertanyaan fitur, atau bantuan
                    teknis.
                </p>
            </div>
            <form class="contact-form" id="contact-form" novalidate>
                <div class="form-row">
                    <div class="form-group">
                        <label for="contact-name">Nama</label>
                        <input type="text" id="contact-name" name="nama" placeholder="Nama lengkap Anda"
                            autocomplete="name" required>
                    </div>
                    <div class="form-group">
                        <label for="contact-whatsapp">Nomor WhatsApp</label>
                        <input type="tel" id="contact-whatsapp" name="whatsapp" placeholder="Contoh: 081234567890"
                            inputmode="tel" autocomplete="tel" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="contact-subject">Subjek</label>
                    <input type="text" id="contact-subject" name="subjek" placeholder="Contoh: Bantuan integrasi API"
                        required>
                </div>
                <div class="form-group">
                    <label for="contact-message">Pesan</label>
                    <textarea id="contact-message" name="pesan" rows="4"
                        placeholder="Tulis pesan atau pertanyaan Anda di sini..." required></textarea>
                </div>
                <button type="submit" class="submit-btn">Kirim Pesan</button>
                <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
            </form>
        </div>
    </section>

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
