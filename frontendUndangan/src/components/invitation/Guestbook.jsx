import { useState } from "react";
import { sendGuestbook } from "../../api";
import { formatDate } from "../../format";

export default function Guestbook({ slug, initialEntries = [], enabled = true, publicList = true }) {
  const [entries, setEntries] = useState(initialEntries);
  const [form, setForm] = useState({ name: "", message: "" });
  const [state, setState] = useState("idle");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  if (!enabled) return null;

  async function submit(e) {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      const res = await sendGuestbook(slug, form);
      setNotice(res.message || "Ucapan terkirim.");
      setState("done");
      setForm({ name: "", message: "" });
    } catch (err) {
      setError(err.message);
      setState("error");
    }
  }

  return (
    <div className="guestbook">
      <form className="guestbook__form card" onSubmit={submit}>
        <h3>Tinggalkan ucapan</h3>
        <p className="muted">
          Ucapan akan tampil setelah disetujui oleh kedua mempelai.
        </p>
        <div className="field">
          <label htmlFor="gb-name">Nama</label>
          <input
            id="gb-name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
            maxLength={120}
            placeholder="Nama Anda"
          />
        </div>
        <div className="field">
          <label htmlFor="gb-message">Ucapan & doa</label>
          <textarea
            id="gb-message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            required
            maxLength={1000}
            placeholder="Tulis ucapan hangat untuk Han & Jen…"
          />
        </div>
        {error ? <p className="alert alert--error">{error}</p> : null}
        {state === "done" ? <p className="alert alert--success">{notice}</p> : null}
        <button className="btn btn--primary" disabled={state === "sending" || state === "done"}>
          {state === "sending" ? "Mengirim…" : "Kirim ucapan"}
        </button>
      </form>

      {publicList ? (
        <div className="guestbook__list">
          <h3 className="guestbook__heading">
            Ucapan dari kerabat <span>{entries.length}</span>
          </h3>
          {entries.length === 0 ? (
            <p className="empty">Belum ada ucapan. Jadilah yang pertama.</p>
          ) : (
            <ul>
              {entries.map((entry) => (
                <li key={entry.id} className="guestbook__item">
                  <span className="guestbook__avatar">{entry.name.charAt(0).toUpperCase()}</span>
                  <div>
                    <p className="guestbook__name">
                      {entry.name}
                      <span>{formatDate(entry.created_at, { weekday: undefined })}</span>
                    </p>
                    <p className="guestbook__message">{entry.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
