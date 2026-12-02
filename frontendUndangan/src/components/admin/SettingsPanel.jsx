import { useState } from "react";
import { rotateCode, updateEvent } from "../../api";
import { formatDate } from "../../format";

function toLocalInput(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const FEATURES = [
  ["rsvp", "RSVP", "Form konfirmasi kehadiran untuk tamu."],
  ["guestbook", "Buku tamu", "Tamu dapat mengirim ucapan dan doa."],
  ["moderate_guestbook", "Moderasi ucapan", "Ucapan tampil setelah disetujui admin."],
  ["gallery", "Galeri kenangan", "Tamu dapat mengunggah foto/video dengan kode."],
  ["angpao", "Angpao digital", "Tampilkan informasi rekening kepada tamu."],
];

export default function SettingsPanel({ event, accessCodes, onSaved }) {
  const [form, setForm] = useState(() => ({
    groom_name: event.groom_name || "",
    bride_name: event.bride_name || "",
    groom_full: event.groom_full || "",
    bride_full: event.bride_full || "",
    groom_parents: event.groom_parents || "",
    bride_parents: event.bride_parents || "",
    event_date: toLocalInput(event.event_date),
    ceremony_title: event.ceremony_title || "",
    ceremony_place: event.ceremony_place || "",
    ceremony_at: toLocalInput(event.ceremony_at),
    reception_title: event.reception_title || "",
    reception_place: event.reception_place || "",
    reception_at: toLocalInput(event.reception_at),
    venue_address: event.venue_address || "",
    maps_url: event.maps_url || "",
    quote: event.quote || "",
    story: event.story || "",
    slug: event.slug || "",
  }));

  const [features, setFeatures] = useState(() => {
    const f = event.settings?.features || {};
    return {
      rsvp: f.rsvp !== false,
      guestbook: f.guestbook !== false,
      moderate_guestbook: f.moderate_guestbook !== false,
      gallery: f.gallery !== false,
      angpao: f.angpao !== false,
    };
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [newCode, setNewCode] = useState("");

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const payload = {
        ...form,
        event_date: form.event_date ? new Date(form.event_date).toISOString() : undefined,
        ceremony_at: form.ceremony_at ? new Date(form.ceremony_at).toISOString() : null,
        reception_at: form.reception_at ? new Date(form.reception_at).toISOString() : null,
        slug: form.slug || undefined,
        settings: { features },
      };
      await updateEvent(event.id, payload);
      setMessage("Perubahan tersimpan.");
      onSaved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function rotate() {
    if (!window.confirm("Buat kode akses baru? Kode lama tidak akan berlaku lagi.")) return;
    try {
      const res = await rotateCode(event.id);
      setNewCode(res.access_code);
      onSaved?.();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="panel">
      <form className="card" onSubmit={save}>
        <div className="card__head">
          <h3>Profil undangan</h3>
          <span className="muted">Terakhir diubah {formatDate(event.updated_at, { weekday: undefined })}</span>
        </div>

        <div className="form-section">
          <h4>Mempelai</h4>
          <div className="grid-2">
            <div className="field">
              <label>Nama panggilan pria</label>
              <input value={form.groom_name} onChange={(e) => set("groom_name", e.target.value)} required />
            </div>
            <div className="field">
              <label>Nama panggilan wanita</label>
              <input value={form.bride_name} onChange={(e) => set("bride_name", e.target.value)} required />
            </div>
            <div className="field">
              <label>Nama lengkap pria</label>
              <input value={form.groom_full} onChange={(e) => set("groom_full", e.target.value)} />
            </div>
            <div className="field">
              <label>Nama lengkap wanita</label>
              <input value={form.bride_full} onChange={(e) => set("bride_full", e.target.value)} />
            </div>
            <div className="field">
              <label>Orang tua mempelai pria</label>
              <textarea rows={2} value={form.groom_parents} onChange={(e) => set("groom_parents", e.target.value)} />
            </div>
            <div className="field">
              <label>Orang tua mempelai wanita</label>
              <textarea rows={2} value={form.bride_parents} onChange={(e) => set("bride_parents", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h4>Waktu & tempat</h4>
          <div className="grid-3">
            <div className="field">
              <label>Tanggal utama</label>
              <input type="datetime-local" value={form.event_date} onChange={(e) => set("event_date", e.target.value)} required />
            </div>
            <div className="field">
              <label>Judul upacara</label>
              <input value={form.ceremony_title} onChange={(e) => set("ceremony_title", e.target.value)} placeholder="Upacara Tradisional" />
            </div>
            <div className="field">
              <label>Waktu upacara</label>
              <input type="datetime-local" value={form.ceremony_at} onChange={(e) => set("ceremony_at", e.target.value)} />
            </div>
            <div className="field">
              <label>Tempat upacara</label>
              <input value={form.ceremony_place} onChange={(e) => set("ceremony_place", e.target.value)} />
            </div>
            <div className="field">
              <label>Judul resepsi</label>
              <input value={form.reception_title} onChange={(e) => set("reception_title", e.target.value)} />
            </div>
            <div className="field">
              <label>Tempat resepsi</label>
              <input value={form.reception_place} onChange={(e) => set("reception_place", e.target.value)} />
            </div>
          </div>
          <div className="field">
            <label>Alamat venue</label>
            <textarea rows={2} value={form.venue_address} onChange={(e) => set("venue_address", e.target.value)} />
          </div>
          <div className="field">
            <label>Tautan peta</label>
            <input type="url" value={form.maps_url} onChange={(e) => set("maps_url", e.target.value)} />
          </div>
        </div>

        <div className="form-section">
          <h4>Konten</h4>
          <div className="field">
            <label>Kutipan pembuka</label>
            <textarea rows={2} value={form.quote} onChange={(e) => set("quote", e.target.value)} />
          </div>
          <div className="field">
            <label>Cerita pasangan</label>
            <textarea rows={4} value={form.story} onChange={(e) => set("story", e.target.value)} />
          </div>
          <div className="field">
            <label>Slug undangan</label>
            <div className="input-prefix">
              <span>/{window.location.host.replace(/^www\./, "")}/</span>
              <input value={form.slug} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h4>Fitur aktif</h4>
          <div className="toggle-list">
            {FEATURES.map(([key, label, hint]) => (
              <label className="toggle" key={key}>
                <input
                  type="checkbox"
                  checked={features[key]}
                  onChange={(e) => setFeatures((f) => ({ ...f, [key]: e.target.checked }))}
                />
                <span>
                  <strong>{label}</strong>
                  <small>{hint}</small>
                </span>
              </label>
            ))}
          </div>
        </div>

        {error ? <p className="alert alert--error">{error}</p> : null}
        {message ? <p className="alert alert--success">{message}</p> : null}
        <div className="row row--end">
          <button className="btn btn--primary" disabled={saving}>
            {saving ? "Menyimpan…" : "Simpan perubahan"}
          </button>
        </div>
      </form>

      <section className="card">
        <div className="card__head">
          <h3>Kode akses tamu</h3>
          <button className="btn btn--ghost btn--sm" onClick={rotate}>
            Buat kode baru
          </button>
        </div>
        <p className="muted">
          Kode hanya ditampilkan sekali saat dibuat. Tamu memasukkannya untuk membuka galeri
          dan mengirim kenangan.
        </p>
        {newCode ? (
          <div className="created__code created__code--inline">{newCode}</div>
        ) : null}
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Label</th>
                <th>Status</th>
                <th>Dibuat</th>
              </tr>
            </thead>
            <tbody>
              {accessCodes.map((code) => (
                <tr key={code.id}>
                  <td>{code.label || "Kode utama"}</td>
                  <td>
                    <span className={`badge badge--${code.active ? "published" : "draft"}`}>
                      {code.active ? "aktif" : "nonaktif"}
                    </span>
                  </td>
                  <td>{formatDate(code.created_at, { weekday: undefined })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
