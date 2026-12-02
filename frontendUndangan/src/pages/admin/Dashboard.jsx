import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  adminDashboard,
  adminEvents,
  createEvent,
  getToken,
  setToken,
  togglePublish,
} from "../../api";
import { bytes, formatDate } from "../../format";

const EMPTY = {
  groom_name: "",
  bride_name: "",
  event_date: "",
  reception_title: "Resepsi",
  reception_place: "",
  venue_address: "",
  maps_url: "",
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(params.get("baru") === "1");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [created, setCreated] = useState(null);

  const load = useCallback(async () => {
    try {
      const [dash, list] = await Promise.all([adminDashboard(), adminEvents()]);
      setStats(dash);
      setEvents(list.data || []);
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
  }, [navigate]);

  useEffect(() => {
    if (params.get("baru") === "1") setShowForm(true);
  }, [params]);

  useEffect(() => {
    if (!getToken()) {
      navigate("/admin/login", { replace: true });
      return;
    }
    load();
  }, [load, navigate]);

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      const res = await createEvent({
        ...form,
        maps_url: form.maps_url || null,
        event_date: new Date(form.event_date).toISOString(),
      });
      setCreated(res);
      setForm(EMPTY);
      setShowForm(false);
      await load();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function publish(id) {
    try {
      await togglePublish(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (state === "loading") {
    return <p className="muted">Memuat dashboard…</p>;
  }

  if (state === "error") {
    return <p className="alert alert--error">{error}</p>;
  }

  return (
    <div className="dash">
      <div className="dash__intro">
        <div>
          <p className="kicker">Dashboard pasangan</p>
          <h2>Undangan Anda</h2>
          <p className="muted">
            Kelola tautan undangan, pantau RSVP, dan tinjau kiriman tamu dari dashboard privat.
          </p>
        </div>
        <button className="btn btn--primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "Tutup formulir" : "+ Acara baru"}
        </button>
      </div>

      {created ? (
        <div className="created card">
          <div>
            <h3>Acara berhasil dibuat</h3>
            <p className="muted">
              Simpan kode akses ini sekarang. Kode disimpan sebagai hash dan tidak dapat
              ditampilkan lagi.
            </p>
            <div className="created__code">{created.access_code}</div>
            <p className="fineprint">
              Tautan undangan:{" "}
              <a href={created.event.access_url} target="_blank" rel="noreferrer">
                {created.event.access_url}
              </a>
            </p>
          </div>
          <button className="btn btn--ghost btn--sm" onClick={() => setCreated(null)}>
            Tutup
          </button>
        </div>
      ) : null}

      {showForm ? (
        <form className="card form-card" onSubmit={submit}>
          <h3>Buat acara baru</h3>
          <div className="grid-2">
            <div className="field">
              <label>Nama mempelai pria</label>
              <input
                value={form.groom_name}
                onChange={(e) => setForm((f) => ({ ...f, groom_name: e.target.value }))}
                required
                maxLength={80}
              />
            </div>
            <div className="field">
              <label>Nama mempelai wanita</label>
              <input
                value={form.bride_name}
                onChange={(e) => setForm((f) => ({ ...f, bride_name: e.target.value }))}
                required
                maxLength={80}
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label>Tanggal & waktu acara</label>
              <input
                type="datetime-local"
                value={form.event_date}
                onChange={(e) => setForm((f) => ({ ...f, event_date: e.target.value }))}
                required
              />
            </div>
            <div className="field">
              <label>Nama venue</label>
              <input
                value={form.reception_place}
                onChange={(e) => setForm((f) => ({ ...f, reception_place: e.target.value }))}
                placeholder="Grand Ballroom"
                maxLength={160}
              />
            </div>
          </div>
          <div className="field">
            <label>Alamat lengkap</label>
            <textarea
              rows={2}
              value={form.venue_address}
              onChange={(e) => setForm((f) => ({ ...f, venue_address: e.target.value }))}
              maxLength={1000}
            />
          </div>
          <div className="field">
            <label>Tautan peta <span className="muted">(opsional)</span></label>
            <input
              type="url"
              value={form.maps_url}
              onChange={(e) => setForm((f) => ({ ...f, maps_url: e.target.value }))}
              placeholder="https://maps.google.com/?q=..."
            />
          </div>
          {formError ? <p className="alert alert--error">{formError}</p> : null}
          <div className="row row--end">
            <button type="button" className="btn btn--ghost" onClick={() => setShowForm(false)}>
              Batal
            </button>
            <button className="btn btn--primary" disabled={saving}>
              {saving ? "Menyimpan…" : "Buat acara"}
            </button>
          </div>
        </form>
      ) : null}

      <div className="stat-grid">
        <article className="stat">
          <p>Undangan</p>
          <strong>{stats.events}</strong>
          <span>{stats.published} dipublikasikan</span>
        </article>
        <article className="stat">
          <p>RSVP masuk</p>
          <strong>{stats.rsvp_total}</strong>
          <span>{stats.guests_attending} tamu akan hadir</span>
        </article>
        <article className="stat">
          <p>Ucapan menunggu</p>
          <strong>{stats.guestbook_pending}</strong>
          <span>perlu moderasi</span>
        </article>
        <article className="stat">
          <p>Media menunggu</p>
          <strong>{stats.media_pending}</strong>
          <span>{stats.media_approved} disetujui</span>
        </article>
        <article className="stat">
          <p>Penyimpanan</p>
          <strong>{bytes(stats.storage_bytes)}</strong>
          <span>dari kuota 2 GB</span>
        </article>
      </div>

      <div className="dash__grid">
        <section className="card">
          <div className="card__head">
            <h3>Daftar undangan privat</h3>
            <span className="muted">{events.length} undangan</span>
          </div>
          {events.length === 0 ? (
            <p className="empty">Belum ada undangan di akun ini. Buat acara pertama Anda.</p>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Pasangan</th>
                    <th>Tanggal</th>
                    <th>Status</th>
                    <th>RSVP</th>
                    <th>Media</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {events.map((event) => (
                    <tr key={event.id}>
                      <td>
                        <strong>{event.groom_name} & {event.bride_name}</strong>
                        <small className="table__sub">/{event.slug}</small>
                      </td>
                      <td>{formatDate(event.event_date, { weekday: undefined })}</td>
                      <td>
                        <span className={`badge badge--${event.status}`}>{event.status}</span>
                      </td>
                      <td>{event.rsvps_count ?? 0}</td>
                      <td>{event.media_count ?? 0}</td>
                      <td className="table__actions">
                        <button
                          className="btn btn--ghost btn--xs"
                          onClick={() => publish(event.id)}
                        >
                          {event.status === "published" ? "Jadikan draft" : "Publikasikan"}
                        </button>
                        <Link className="btn btn--primary btn--xs" to={`/admin/events/${event.id}`}>
                          Kelola
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="dash__side">
          <section className="card">
            <h3>Aktivitas terbaru</h3>
            {stats.recent_events?.length ? (
              <ul className="mini-list">
                {stats.recent_events.map((event) => (
                  <li key={event.id}>
                    <Link to={`/admin/events/${event.id}`}>
                      <strong>{event.groom_name} & {event.bride_name}</strong>
                      <span>
                        {formatDate(event.event_date, { weekday: undefined })} · {event.status}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">Belum ada aktivitas.</p>
            )}
          </section>

          <section className="card card--accent">
            <h3>Pengingat moderasi</h3>
            <p>
              {stats.media_pending + stats.guestbook_pending === 0
                ? "Semua kiriman sudah ditinjau. Kerja bagus!"
                : `${stats.media_pending} media dan ${stats.guestbook_pending} ucapan menunggu persetujuan.`}
            </p>
            {events[0] ? (
              <Link className="btn btn--gold btn--sm" to={`/admin/events/${events[0].id}`}>
                Tinjau sekarang
              </Link>
            ) : null}
          </section>
        </aside>
      </div>
    </div>
  );
}
