"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { WebhookRecord, WebhookResultResponse } from "@/lib/types";

const POLL_MS = 5000;

const iconPaths: Record<string, string> = {
  bolt: "M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8Z",
  refresh: "M20 11a8 8 0 1 0-2.3 6.1M20 4v7h-7",
  search: "M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  copy: "M9 9h10v10H9zM5 15H4V4h11v1",
  check: "m5 12 4 4L19 6",
  shield: "M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  inbox: "M4 4h16l2 12v4H2v-4L4 4ZM2 16h6a4 4 0 0 0 8 0h6",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5",
};

function Icon({ name, size = 16 }: { name: keyof typeof iconPaths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function formatTime(iso?: string) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

function relativeTime(iso?: string) {
  if (!iso) return "—";
  const diff = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(diff)) return "—";
  if (diff < 60_000) return "baru saja";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} menit lalu`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} jam lalu`;
  return `${Math.floor(diff / 86_400_000)} hari lalu`;
}

function highlight(json: string) {
  const escaped = json
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped.replace(
    /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|\b(true|false)\b|\bnull\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
    (match, key, str, bool, num) => {
      if (key) return `<span class="tok-key">${key}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (bool) return `<span class="tok-bool">${bool}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return `<span class="tok-null">${match}</span>`;
    }
  );
}

function displayValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (value === null) return "null";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function statusTone(status: unknown) {
  const s = String(status ?? "").toUpperCase();
  if (["SUCCESS", "DELIVERED", "READ", "OK", "APPROVED"].includes(s)) return "good";
  if (["FAILED", "ERROR", "REJECTED"].includes(s)) return "bad";
  return "neutral";
}

export default function ResultPage() {
  const [events, setEvents] = useState<WebhookRecord[]>([]);
  const [storage, setStorage] = useState<"upstash" | "memory">("memory");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [auto, setAuto] = useState(true);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<"data" | "payload" | "request">("data");
  const [copied, setCopied] = useState<string | null>(null);
  const [endpoint, setEndpoint] = useState("/api/webhook");

  const fetchEvents = useCallback(async () => {
    try {
      const response = await fetch("/api/webhook/result", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as WebhookResultResponse;
      setEvents(data.events ?? []);
      setStorage(data.storage ?? "memory");
      setUpdatedAt(data.updatedAt ?? null);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setEndpoint(`${window.location.origin}/api/webhook`);
  }, []);

  useEffect(() => {
    fetchEvents();
    if (!auto) return;
    const timer = window.setInterval(fetchEvents, POLL_MS);
    return () => window.clearInterval(timer);
  }, [auto, fetchEvents]);

  const types = useMemo(
    () => Array.from(new Set(events.map((e) => e.event))).sort(),
    [events]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((event) => {
      if (typeFilter !== "ALL" && event.event !== typeFilter) return false;
      if (!q) return true;
      return JSON.stringify(event.payload).toLowerCase().includes(q);
    });
  }, [events, query, typeFilter]);

  const selected = useMemo(
    () => filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? null,
    [filtered, selectedId]
  );

  const validCount = events.filter((e) => e.signature === "valid").length;
  const dataEntries = selected
    ? Object.entries(
        selected.payload.data && typeof selected.payload.data === "object"
          ? (selected.payload.data as Record<string, unknown>)
          : {}
      )
    : [];

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  return (
    <main className="shell">
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><Icon name="bolt" size={18} /></span>
          <div>
            <div className="brand-name">Webhook Inbox</div>
            <div className="brand-sub">WhatsApp event stream</div>
          </div>
        </div>
        <div className="topbar-right">
          <span className={`live-pill ${error ? "offline" : ""}`}>
            <span className="pulse-dot" />
            {error ? "Terputus" : loading ? "Menghubungkan" : "Live"}
          </span>
          <button className="icon-btn" onClick={fetchEvents} title="Refresh sekarang">
            <Icon name="refresh" />
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="eyebrow"><Icon name="inbox" size={14} /> INCOMING EVENTS</div>
        <h1>Semua webhook, <span>satu tempat.</span></h1>
        <p className="hero-desc">
          Event dan data dari webhook masuk langsung ke halaman ini. Tanpa refresh manual.
        </p>

        <div className="endpoint-bar">
          <span className="endpoint-label">POST</span>
          <code>{endpoint}</code>
          <button onClick={() => copy(endpoint, "endpoint")} title="Salin URL endpoint">
            <Icon name={copied === "endpoint" ? "check" : "copy"} size={15} />
            <span>{copied === "endpoint" ? "Tersalin" : "Salin"}</span>
          </button>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <span className="stat-label">Total event</span>
          <strong>{events.length}</strong>
          <span className="stat-foot">disimpan di {storage === "upstash" ? "Redis" : "memory"}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Jenis event</span>
          <strong>{types.length}</strong>
          <span className="stat-foot">{types.slice(0, 2).join(", ") || "belum ada"}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Signature valid</span>
          <strong>{validCount}</strong>
          <span className="stat-foot"><Icon name="shield" size={12} /> terverifikasi</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Event terakhir</span>
          <strong className="stat-time">{relativeTime(events[0]?.receivedAt)}</strong>
          <span className="stat-foot">{formatTime(events[0]?.receivedAt)}</span>
        </div>
      </section>

      <section className="workspace">
        <div className="panel list-panel">
          <div className="panel-head">
            <div>
              <h2>Event masuk</h2>
              <p>{filtered.length} dari {events.length} event</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={auto}
                onChange={(e) => setAuto(e.target.checked)}
              />
              <span className="track" />
              <span className="switch-text">Auto</span>
            </label>
          </div>

          <div className="toolbar">
            <div className="search-wrap">
              <Icon name="search" size={15} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari id, status, atau isi payload..."
              />
            </div>
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="ALL">Semua tipe</option>
              {types.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {auto && !error && (
            <div className="poll-bar" key={updatedAt ?? "init"} />
          )}

          <div className="event-list">
            {loading && <div className="center-note">Memuat event...</div>}
            {!loading && error && (
              <div className="center-note error">Gagal memuat: {error}</div>
            )}
            {!loading && !error && filtered.length === 0 && (
              <div className="empty">
                <div className="empty-icon"><Icon name="inbox" size={26} /></div>
                <h3>Belum ada event masuk</h3>
                <p>Kirim webhook ke endpoint di atas, lalu event akan muncul di sini otomatis.</p>
                <pre>{`curl -X POST ${endpoint} \\
  -H "Content-Type: application/json" \\
  -H "X-Webhook-Signature: <hmac>" \\
  -d '{"event":"SEND_MESSAGE_STATUS","data":{"status":"SUCCESS"}}'`}</pre>
              </div>
            )}
            {filtered.map((event) => {
              const status = event.payload.data && typeof event.payload.data === "object"
                ? (event.payload.data as Record<string, unknown>).status
                : undefined;
              const active = selected?.id === event.id;
              return (
                <button
                  key={event.id}
                  className={`event-card ${active ? "active" : ""}`}
                  onClick={() => { setSelectedId(event.id); setTab("data"); }}
                >
                  <div className="event-top">
                    <span className="event-type">{event.event}</span>
                    <span className={`status-dot ${statusTone(status)}`}>
                      {String(status ?? "RECEIVED")}
                    </span>
                  </div>
                  <div className="event-id">{String(event.payload.id ?? event.id)}</div>
                  <div className="event-bottom">
                    <span><Icon name="clock" size={12} /> {relativeTime(event.receivedAt)}</span>
                    <span className="chev"><Icon name="chevron" size={14} /></span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel detail-panel">
          {!selected ? (
            <div className="detail-empty">
              <div className="empty-icon"><Icon name="link" size={24} /></div>
              <h3>Pilih sebuah event</h3>
              <p>Detail event dan data akan tampil di sini.</p>
            </div>
          ) : (
            <>
              <div className="detail-head">
                <div>
                  <span className="detail-eyebrow">EVENT DETAIL</span>
                  <h2>{selected.event}</h2>
                </div>
                <span className={`sig-badge ${selected.signature}`}>
                  <Icon name="shield" size={13} />
                  {selected.signature === "valid"
                    ? "Terverifikasi"
                    : selected.signature === "invalid"
                      ? "Signature invalid"
                      : "Tanpa secret"}
                </span>
              </div>

              <div className="detail-meta">
                <div><span>Diterima</span><b>{formatTime(selected.receivedAt)}</b></div>
                <div><span>Event dibuat</span><b>{formatTime(selected.eventCreatedAt)}</b></div>
                <div><span>Event ID</span><b className="mono">{String(selected.payload.id ?? "—")}</b></div>
                <div><span>Record ID</span><b className="mono dim">{selected.id.slice(0, 18)}…</b></div>
              </div>

              <div className="tabs">
                {(["data", "payload", "request"] as const).map((t) => (
                  <button
                    key={t}
                    className={tab === t ? "active" : ""}
                    onClick={() => setTab(t)}
                  >
                    {t === "data" ? "Data" : t === "payload" ? "Payload lengkap" : "Request"}
                  </button>
                ))}
              </div>

              <div className="detail-body">
                {tab === "data" && (
                  dataEntries.length ? (
                    <div className="kv-grid">
                      {dataEntries.map(([key, value]) => (
                        <div className="kv" key={key}>
                          <span className="kv-key">{key}</span>
                          <span className={`kv-value ${statusTone(value)}`}>
                            {displayValue(value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="center-note">Payload tidak memiliki field `data`.</div>
                  )
                )}

                {tab !== "data" && (
                  <div className="code-wrap">
                    <button
                      className="copy-btn"
                      onClick={() =>
                        copy(
                          JSON.stringify(tab === "payload" ? selected.payload : selected.meta, null, 2),
                          tab
                        )
                      }
                    >
                      <Icon name={copied === tab ? "check" : "copy"} size={13} />
                      {copied === tab ? "Tersalin" : "Salin JSON"}
                    </button>
                    <pre
                      className="code"
                      dangerouslySetInnerHTML={{
                        __html: highlight(
                          JSON.stringify(tab === "payload" ? selected.payload : selected.meta, null, 2)
                        ),
                      }}
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      <footer>
        <span>Webhook Inbox · Next.js on Vercel</span>
        <span>
          {updatedAt ? `Sinkron terakhir ${formatTime(updatedAt)}` : "Menunggu data"}
        </span>
      </footer>
    </main>
  );
}
