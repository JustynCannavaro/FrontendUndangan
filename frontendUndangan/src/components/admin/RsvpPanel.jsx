import { useCallback, useEffect, useState } from "react";
import { addRsvp, adminRsvps, exportRsvps } from "../../api";
import { formatDateTime } from "../../format";

const LABEL = { hadir: "Hadir", tidak: "Tidak hadir", ragu: "Ragu" };

export default function RsvpPanel({ eventId, slug, onCounts }) {
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", attendance: "hadir", party_size: 1, message: "" });
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await adminRsvps(eventId);
      setData(res);
      setState("ready");
    } catch (err) {
      setError(err.message);
      setState("error");
    }
  }, [eventId]);

  useEffect(() => {
    load();
  }, [load]);

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await addRsvp(eventId, {
        ...form,
        party_size: Number(form.party_size),
        phone: form.phone || null,
        message: form.message || null,
      });
      setForm({ name: "", phone: "", attendance: "hadir", party_size: 1, message: "" });
      setShowForm(false);
      await load();
      onCounts?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function download() {
    try {
      const res = await exportRsvps(eventId);
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `rsvp-${slug}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message);
    }
  }

  if (state === "loading") return <p className="muted">Memuat RSVP…</p>;
  if (state === "error") return <p className="alert alert--error">{error}</p>;

  const rows = (data.data?.data || []).filter((r) => !filter || r.attendance === filter);

  return (
    <div className="panel">
      <div className="stat-grid stat-grid--sm">
        <article className="stat">
          <p>Total RSVP</p>
          <strong>{data.summary.total}</strong>
        </article>
        <article className="stat">
          <p>Hadir</p>
          <strong>{data.summary.hadir}</strong>
          <span>{data.summary.tamu_hadir} orang</span>
        </article>
        <article className="stat">
          <p>Tidak hadir</p>
          <strong>{data.summary.tidak}</strong>
        </article>
        <article className="stat">
          <p>Masih ragu</p>
          <strong>{data.summary.ragu}</strong>
        </article>
      </div>

      <section className="card">
        <div className="card__head">
          <h3>Daftar konfirmasi</h3>
          <div className="row">
            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter kehadiran">
              <option value="">Semua</option>
              <option value="hadir">Hadir</option>
              <option value="tidak">Tidak hadir</option>
              <option value="ragu">Ragu</option>
            </select>
            <button className="btn btn--ghost btn--sm" onClick={download}>
              Ekspor CSV
            </button>
            <button className="btn btn--primary btn--sm" onClick={() => setShowForm((v) => !v)}>
              + Tambah manual
            </button>
          </div>
        </div>

        {showForm ? (
          <form className="inline-form" onSubmit={submit}>
            <div className="grid-3">
              <div className="field">
                <label>Nama</label>
                <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
              </div>
              <div className="field">
                <label>Telepon</label>
                <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              </div>
              <div className="field">
                <label>Kehadiran</label>
                <select value={form.attendance} onChange={(e) => setForm((f) => ({ ...f, attendance: e.target.value }))}>
                  <option value="hadir">Hadir</option>
                  <option value="tidak">Tidak hadir</option>
                  <option value="ragu">Ragu</option>
                </select>
              </div>
              <div className="field">
                <label>Jumlah</label>
                <input type="number" min="1" max="20" value={form.party_size} onChange={(e) => setForm((f) => ({ ...f, party_size: e.target.value }))} />
              </div>
              <div className="field field--wide">
                <label>Pesan</label>
                <input value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
              </div>
            </div>
            <div className="row row--end">
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShowForm(false)}>
                Batal
              </button>
              <button className="btn btn--primary btn--sm" disabled={saving}>
                {saving ? "Menyimpan…" : "Simpan"}
              </button>
            </div>
          </form>
        ) : null}

        {rows.length === 0 ? (
          <p className="empty">Belum ada RSVP pada filter ini.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Kontak</th>
                  <th>Kehadiran</th>
                  <th>Jumlah</th>
                  <th>Pesan</th>
                  <th>Waktu</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td><strong>{r.name}</strong></td>
                    <td>{r.phone || "—"}</td>
                    <td><span className={`badge badge--${r.attendance}`}>{LABEL[r.attendance]}</span></td>
                    <td>{r.party_size}</td>
                    <td className="table__message">{r.message || "—"}</td>
                    <td>{formatDateTime(r.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
