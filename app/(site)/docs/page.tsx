import type { Metadata } from "next";
import "../styles/docs.css";

export const metadata: Metadata = {
  title: "Dokumentasi API - FUMTECH WhatsApp API",
  description: "Panduan integrasi dan dokumentasi endpoint WhatsApp API FUMTECH.",
};

const html = `<header>
        <a class="logo" href="/">
            <img src="/assets/images/fumwa-black-tr.png" alt="fumwa-logo">
            <div class="text">
                <p id="title">FUMTECH</p>
                <p id="sub-title">WhatsApp API</p>
            </div>
        </a>
        <button type="button" class="menu-toggle" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="nav-menu">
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

    <main class="docs-shell">
        <!-- Mobile Sidebar Toggle -->
        <button type="button" class="docs-drawer-toggle" aria-expanded="false" aria-controls="docs-sidebar">
            <span class="drawer-label">Daftar Menu Dokumentasi</span>
            <span class="drawer-chevron" aria-hidden="true">▾</span>
        </button>

        <div class="docs-layout">
            <!-- Sidebar Navigation -->
            <aside class="docs-sidebar" id="docs-sidebar" aria-label="Navigasi dokumentasi API">
                <div class="sidebar-card">
                    <!-- <div class="sidebar-search">
                        <label for="docs-search" class="sr-only">Cari endpoint</label>
                        <input type="search" id="docs-search" placeholder="Cari endpoint..." autocomplete="off">
                    </div> -->

                    <nav class="sidebar-nav" id="sidebar-nav">
                        <div class="nav-group" data-group>
                            <p class="nav-group-title">Memulai</p>
                            <a href="#overview" class="nav-link is-active">Ringkasan</a>
                            <a href="#base-url" class="nav-link">Base URL</a>
                            <a href="#authentication" class="nav-link">Autentikasi</a>
                            <a href="#errors" class="nav-link">Kode Status & Error</a>
                        </div>

                        <div class="nav-group" data-group>
                            <p class="nav-group-title">Endpoint (Template)</p>
                            <a href="#send-text" class="nav-link">
                                <span class="method-pill is-post">POST</span>
                                <span class="nav-link-text">Kirim Pesan Teks</span>
                            </a>
                            <a href="#send-media" class="nav-link">
                                <span class="method-pill is-post">POST</span>
                                <span class="nav-link-text">Kirim Media</span>
                            </a>
                            <a href="#session-status" class="nav-link">
                                <span class="method-pill is-get">GET</span>
                                <span class="nav-link-text">Cek Status Sesi</span>
                            </a>
                            <a href="#delete-session" class="nav-link">
                                <span class="method-pill is-delete">DEL</span>
                                <span class="nav-link-text">Hapus Sesi</span>
                            </a>
                        </div>

                        <p class="sidebar-empty" id="sidebar-empty" hidden>Tidak ada hasil ditemukan.</p>
                    </nav>
                </div>
            </aside>

            <!-- Main Documentation Content -->
            <div class="docs-content">
                <!-- Overview -->
                <section class="doc-section" id="overview">
                    <div class="doc-badges">
                        <span class="badge">v1.0</span>
                        <span class="badge badge-muted">Template Dummy</span>
                    </div>
                    <h1>Dokumentasi API</h1>
                    <p class="doc-lead">
                        Template panduan integrasi WhatsApp API FUMTECH. Seluruh URL, parameter, dan contoh response di halaman ini bersifat <strong>dummy</strong> agar mudah kamu sesuaikan nanti.
                    </p>
                    <div class="quick-grid">
                        <div class="quick-item">
                            <span class="quick-label">Format Data</span>
                            <span class="quick-value">JSON (REST API)</span>
                        </div>
                        <div class="quick-item">
                            <span class="quick-label">Autentikasi</span>
                            <span class="quick-value">Bearer API Key</span>
                        </div>
                        <div class="quick-item">
                            <span class="quick-label">Protokol</span>
                            <span class="quick-value">HTTPS</span>
                        </div>
                    </div>
                </section>

                <!-- Base URL -->
                <section class="doc-section" id="base-url">
                    <h2>Base URL</h2>
                    <p>Gunakan URL dasar berikut sebagai awalan untuk setiap request endpoint (ganti dengan domain API kamu).</p>
                    <div class="endpoint-bar">
                        <code id="base-url-code">https://api.example.com/v1</code>
                        <button type="button" class="copy-btn" data-copy-target="#base-url-code">Salin</button>
                    </div>
                </section>

                <!-- Authentication -->
                <section class="doc-section" id="authentication">
                    <h2>Autentikasi</h2>
                    <p>Sertakan API Key milikmu pada header <code>Authorization</code> di setiap permintaan.</p>
                    <div class="code-card">
                        <div class="code-header">
                            <span class="code-lang">HTTP Header</span>
                            <button type="button" class="copy-btn" data-copy-code>Salin</button>
                        </div>
                        <pre><code>Authorization: Bearer YOUR_API_KEY
Content-Type: application/json</code></pre>
                    </div>
                    <div class="doc-callout">
                        <strong>Catatan Keamanan:</strong> Jangan pernah menyimpan API Key di sisi klien (browser/frontend). Simpan hanya di server atau environment variable.
                    </div>
                </section>


                <!-- Error Codes -->
                <section class="doc-section" id="errors">
                    <h2>Kode Status & Error</h2>
                    <p>Daftar kode HTTP standar yang digunakan sebagai referensi respons API.</p>
                    <div class="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Kode</th>
                                    <th>Status</th>
                                    <th>Keterangan</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>200</code></td>
                                    <td>OK</td>
                                    <td>Permintaan berhasil diproses.</td>
                                </tr>
                                <tr>
                                    <td><code>400</code></td>
                                    <td>Bad Request</td>
                                    <td>Format JSON atau parameter tidak valid.</td>
                                </tr>
                                <tr>
                                    <td><code>401</code></td>
                                    <td>Unauthorized</td>
                                    <td>API Key tidak valid atau belum disertakan.</td>
                                </tr>
                                <tr>
                                    <td><code>404</code></td>
                                    <td>Not Found</td>
                                    <td>Endpoint atau <code>session_id</code> tidak ditemukan.</td>
                                </tr>
                                <tr>
                                    <td><code>429</code></td>
                                    <td>Too Many Requests</td>
                                    <td>Batas frekuensi permintaan terlampaui.</td>
                                </tr>
                                <tr>
                                    <td><code>500</code></td>
                                    <td>Server Error</td>
                                    <td>Terjadi kesalahan internal pada server.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- Endpoint: Send Text -->
                <section class="doc-section" id="send-text">
                    <div class="endpoint-head">
                        <span class="method-pill is-post">POST</span>
                        <h2>Kirim Pesan Teks</h2>
                    </div>
                    <p>Mengirim pesan teks sederhana ke nomor WhatsApp tujuan.</p>

                    <div class="endpoint-bar">
                        <code id="ep-send-text">/messages/text</code>
                        <button type="button" class="copy-btn" data-copy-text="https://api.example.com/v1/messages/text">Salin URL</button>
                    </div>

                    <h3>Parameter Body</h3>
                    <div class="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Parameter</th>
                                    <th>Tipe</th>
                                    <th>Status</th>
                                    <th>Keterangan</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>session_id</code></td>
                                    <td>string</td>
                                    <td><span class="status-tag is-req">Wajib</span></td>
                                    <td>ID sesi perangkat WhatsApp pengirim.</td>
                                </tr>
                                <tr>
                                    <td><code>to</code></td>
                                    <td>string</td>
                                    <td><span class="status-tag is-req">Wajib</span></td>
                                    <td>Nomor tujuan format internasional (contoh: <code>6281234567890</code>).</td>
                                </tr>
                                <tr>
                                    <td><code>message</code></td>
                                    <td>string</td>
                                    <td><span class="status-tag is-req">Wajib</span></td>
                                    <td>Isi pesan teks yang akan dikirim.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3>Contoh Request</h3>
                    <div class="tabbed-code" data-tab-group="lang">
                        <div class="code-header">
                            <div class="code-tabs" role="tablist">
                                <button type="button" class="code-tab is-active" role="tab" aria-selected="true" data-lang="curl">cURL</button>
                                <button type="button" class="code-tab" role="tab" aria-selected="false" data-lang="js">JavaScript</button>
                                <button type="button" class="code-tab" role="tab" aria-selected="false" data-lang="php">PHP</button>
                            </div>
                            <button type="button" class="copy-btn" data-copy-active>Salin</button>
                        </div>
                        <pre class="is-active" data-panel="curl"><code>curl -X POST https://api.example.com/v1/messages/text \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "device-01",
    "to": "6281234567890",
    "message": "Halo! Ini contoh pesan dari API."
  }'</code></pre>
                        <pre data-panel="js"><code>const response = await fetch("https://api.example.com/v1/messages/text", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    session_id: "device-01",
    to: "6281234567890",
    message: "Halo! Ini contoh pesan dari API."
  })
});

const data = await response.json();
console.log(data);</code></pre>
                        <pre data-panel="php"><code>&lt;?php
$ch = curl_init("https://api.example.com/v1/messages/text");
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    "Authorization: Bearer YOUR_API_KEY",
    "Content-Type: application/json"
  ],
  CURLOPT_POSTFIELDS => json_encode([
    "session_id" => "device-01",
    "to" => "6281234567890",
    "message" => "Halo! Ini contoh pesan dari API."
  ])
]);

$response = curl_exec($ch);
curl_close($ch);
echo $response;</code></pre>
                    </div>

                    <h3>Contoh Response</h3>
                    <div class="tabbed-code">
                        <div class="code-header">
                            <div class="code-tabs" role="tablist">
                                <button type="button" class="code-tab is-active" role="tab" aria-selected="true" data-lang="ok">200 OK</button>
                                <button type="button" class="code-tab" role="tab" aria-selected="false" data-lang="err">400 Error</button>
                            </div>
                            <button type="button" class="copy-btn" data-copy-active>Salin</button>
                        </div>
                        <pre class="is-active" data-panel="ok"><code>{
  "success": true,
  "message": "Pesan berhasil dikirim",
  "data": {
    "id": "msg_01JEXAMPLE123",
    "to": "6281234567890",
    "status": "sent"
  }
}</code></pre>
                        <pre data-panel="err"><code>{
  "success": false,
  "error": {
    "code": "INVALID_PARAMETER",
    "message": "Parameter 'to' wajib diisi dengan nomor valid."
  }
}</code></pre>
                    </div>
                </section>

                <!-- Endpoint: Send Media -->
                <section class="doc-section" id="send-media">
                    <div class="endpoint-head">
                        <span class="method-pill is-post">POST</span>
                        <h2>Kirim Media</h2>
                    </div>
                    <p>Mengirim gambar, dokumen PDF, atau berkas media melalui URL.</p>

                    <div class="endpoint-bar">
                        <code>/messages/media</code>
                        <button type="button" class="copy-btn" data-copy-text="https://api.example.com/v1/messages/media">Salin URL</button>
                    </div>

                    <h3>Parameter Body</h3>
                    <div class="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Parameter</th>
                                    <th>Tipe</th>
                                    <th>Status</th>
                                    <th>Keterangan</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>session_id</code></td>
                                    <td>string</td>
                                    <td><span class="status-tag is-req">Wajib</span></td>
                                    <td>ID sesi perangkat pengirim.</td>
                                </tr>
                                <tr>
                                    <td><code>to</code></td>
                                    <td>string</td>
                                    <td><span class="status-tag is-req">Wajib</span></td>
                                    <td>Nomor tujuan format internasional.</td>
                                </tr>
                                <tr>
                                    <td><code>media_url</code></td>
                                    <td>string</td>
                                    <td><span class="status-tag is-req">Wajib</span></td>
                                    <td>URL publik file gambar atau dokumen.</td>
                                </tr>
                                <tr>
                                    <td><code>caption</code></td>
                                    <td>string</td>
                                    <td><span class="status-tag is-opt">Opsional</span></td>
                                    <td>Keterangan tambahan di bawah media.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3>Contoh Request</h3>
                    <div class="tabbed-code" data-tab-group="lang">
                        <div class="code-header">
                            <div class="code-tabs" role="tablist">
                                <button type="button" class="code-tab is-active" role="tab" aria-selected="true" data-lang="curl">cURL</button>
                                <button type="button" class="code-tab" role="tab" aria-selected="false" data-lang="js">JavaScript</button>
                                <button type="button" class="code-tab" role="tab" aria-selected="false" data-lang="php">PHP</button>
                            </div>
                            <button type="button" class="copy-btn" data-copy-active>Salin</button>
                        </div>
                        <pre class="is-active" data-panel="curl"><code>curl -X POST https://api.example.com/v1/messages/media \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "device-01",
    "to": "6281234567890",
    "media_url": "https://example.com/invoice.pdf",
    "caption": "Berikut invoice terbaru Anda."
  }'</code></pre>
                        <pre data-panel="js"><code>const response = await fetch("https://api.example.com/v1/messages/media", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    session_id: "device-01",
    to: "6281234567890",
    media_url: "https://example.com/invoice.pdf",
    caption: "Berikut invoice terbaru Anda."
  })
});

const data = await response.json();
console.log(data);</code></pre>
                        <pre data-panel="php"><code>&lt;?php
$ch = curl_init("https://api.example.com/v1/messages/media");
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    "Authorization: Bearer YOUR_API_KEY",
    "Content-Type: application/json"
  ],
  CURLOPT_POSTFIELDS => json_encode([
    "session_id" => "device-01",
    "to" => "6281234567890",
    "media_url" => "https://example.com/invoice.pdf",
    "caption" => "Berikut invoice terbaru Anda."
  ])
]);

$response = curl_exec($ch);
curl_close($ch);
echo $response;</code></pre>
                    </div>
                </section>

                <!-- Endpoint: Session Status -->
                <section class="doc-section" id="session-status">
                    <div class="endpoint-head">
                        <span class="method-pill is-get">GET</span>
                        <h2>Cek Status Sesi</h2>
                    </div>
                    <p>Memeriksa apakah sesi perangkat WhatsApp sedang terhubung atau terputus.</p>

                    <div class="endpoint-bar">
                        <code>/sessions/{session_id}/status</code>
                        <button type="button" class="copy-btn" data-copy-text="https://api.example.com/v1/sessions/{session_id}/status">Salin URL</button>
                    </div>

                    <h3>Contoh Response</h3>
                    <div class="code-card">
                        <div class="code-header">
                            <span class="code-lang">200 OK</span>
                            <button type="button" class="copy-btn" data-copy-code>Salin</button>
                        </div>
                        <pre><code>{
  "success": true,
  "data": {
    "session_id": "device-01",
    "status": "connected",
    "updated_at": "2026-12-21T00:00:00Z"
  }
}</code></pre>
                    </div>
                </section>

                <!-- Endpoint: Delete Session -->
                <section class="doc-section" id="delete-session">
                    <div class="endpoint-head">
                        <span class="method-pill is-delete">DEL</span>
                        <h2>Hapus Sesi</h2>
                    </div>
                    <p>Memutus tautan perangkat dan menghapus sesi WhatsApp dari server.</p>

                    <div class="endpoint-bar">
                        <code>/sessions/{session_id}</code>
                        <button type="button" class="copy-btn" data-copy-text="https://api.example.com/v1/sessions/{session_id}">Salin URL</button>
                    </div>

                    <h3>Contoh Response</h3>
                    <div class="code-card">
                        <div class="code-header">
                            <span class="code-lang">200 OK</span>
                            <button type="button" class="copy-btn" data-copy-code>Salin</button>
                        </div>
                        <pre><code>{
  "success": true,
  "message": "Sesi berhasil dihapus."
}</code></pre>
                    </div>
                </section>

                
            </div>
        </div>
    </main>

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
