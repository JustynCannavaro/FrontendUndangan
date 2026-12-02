import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  adminEvent,
  deleteEvent,
  setToken,
  togglePublish,
} from "../../api";
import { formatDate } from "../../format";
import SettingsPanel from "../../components/admin/SettingsPanel";
import RsvpPanel from "../../components/admin/RsvpPanel";
import GuestbookPanel from "../../components/admin/GuestbookPanel";
import MediaPanel from "../../components/admin/MediaPanel";
import GiftPanel from "../../components/admin/GiftPanel";
import AuditPanel from "../../components/admin/AuditPanel";

const TABS = [
  ["pengaturan", "Pengaturan"],
  ["rsvp", "RSVP"],
  ["tamu", "Buku Tamu"],
  ["media", "Media"],
  ["angpao", "Angpao"],
  ["audit", "Akses & Audit"],
];

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("pengaturan");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await adminEvent(id);
      setData(res);
      setState("ready");
    } catch (err) {
      if (err.status === 401) {
        setToken(null);
        navigate("/admin/login", { replace: true });
        return;
      }
      setError(err.message);
      setState("error");
    }
  }, [id, navigate]);

  useEffect(() => {
    load();
  }, [load]);

  async function publish() {
    setBusy(true);
    try {
      await togglePublish(id);
      setNotice("Status publikasi diperbarui.");
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm("Hapus acara ini beserta seluruh data tamu, media, dan angpao?")) return;
    setBusy(true);
    try {
      await deleteEvent(id);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  function copyLink() {
    navigator.clipboard?.writeText(data.event.access_url);
    setNotice("Tautan undangan disalin.");
  }

  if (state === "loading") return <p className="muted">Memuat acara…</p>;
  if (state === "error") return <p className="alert alert--error">{error}</p>;

  const { event, access_codes: codes, counts } = data;

  return (
    <div className="event-admin">
      <div className="event-admin__head">
        <div>
          <Link to="/admin" className="event-admin__back">
            ← Daftar acara
          </Link>
          <h2>
            {event.groom_name} &amp; {event.bride_name}
            <span className={`badge badge--${event.status}`}>{event.status}</span>
          </h2>
          <p className="muted">
            /{event.slug} · {formatDate(event.event_date)} · {event.reception_place || "venue belum diisi"}
          </p>
        </div>
        <div className="event-admin__actions">
          <button className="btn btn--ghost btn--sm" onClick={copyLink}>
            Salin tautan
          </button>
          <a className="btn btn--ghost btn--sm" href={event.access_url} target="_blank" rel="noreferrer">
            Buka undangan ↗
          </a>
          <button className="btn btn--primary btn--sm" onClick={publish} disabled={busy}>
            {event.status === "published" ? "Jadikan draft" : "Publikasikan"}
          </button>
          <button className="btn btn--danger btn--sm" onClick={remove} disabled={busy}>
            Hapus
          </button>
        </div>
      </div>

      {notice ? (
        <p className="alert alert--success" onClick={() => setNotice("")}>
          {notice}
        </p>
      ) : null}
      {error ? <p className="alert alert--error">{error}</p> : null}

      <div className="event-admin__stats">
        <span><strong>{counts.rsvp}</strong> RSVP</span>
        <span><strong>{counts.hadir}</strong> tamu hadir</span>
        <span><strong>{counts.guestbook_pending}</strong> ucapan menunggu</span>
        <span><strong>{counts.media_pending}</strong> media menunggu</span>
        <span><strong>{counts.media_approved}</strong> media disetujui</span>
      </div>

      <nav className="tabs">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            className={`tabs__item ${tab === key ? "is-active" : ""}`}
            onClick={() => setTab(key)}
          >
            {label}
            {key === "tamu" && counts.guestbook_pending ? (
              <span className="tabs__count">{counts.guestbook_pending}</span>
            ) : null}
            {key === "media" && counts.media_pending ? (
              <span className="tabs__count">{counts.media_pending}</span>
            ) : null}
          </button>
        ))}
      </nav>

      {tab === "pengaturan" ? (
        <SettingsPanel event={event} accessCodes={codes || []} onSaved={load} />
      ) : null}
      {tab === "rsvp" ? <RsvpPanel eventId={event.id} slug={event.slug} onCounts={load} /> : null}
      {tab === "tamu" ? <GuestbookPanel eventId={event.id} onCounts={load} /> : null}
      {tab === "media" ? <MediaPanel eventId={event.id} onCounts={load} /> : null}
      {tab === "angpao" ? <GiftPanel eventId={event.id} /> : null}
      {tab === "audit" ? <AuditPanel eventId={event.id} /> : null}
    </div>
  );
}
