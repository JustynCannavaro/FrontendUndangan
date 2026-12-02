import { useState } from "react";
import { sendRsvp } from "../../api";

export default function Rsvp({ slug, enabled = true }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    attendance: "hadir",
    party_size: 2,
    message: "",
  });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  if (!enabled) return null;

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      await sendRsvp(slug, {
        ...form,
        party_size: form.attendance === "hadir" ? Number(form.party_size) : 1,
        phone: form.phone || null,
        message: form.message || null,
      });
      setState("done");
    } catch (err) {
      setError(err.message);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rsvp-card rsvp-card--done">
        <span className="rsvp-card__seal">谢</span>
        <h3>Terima kasih, {form.name.split(" ")[0]}!</h3>
        <p>
          Konfirmasi kehadiran Anda sudah kami terima. Merupakan kebahagiaan bagi kami
          apabila Anda dapat hadir dan memberikan doa restu.
        </p>
        <button
          className="btn btn--ghost"
          onClick={() => {
            setState("idle");
            setForm({ name: "", phone: "", attendance: "hadir", party_size: 2, message: "" });
          }}
        >
          Kirim jawaban lain
        </button>
      </div>
    );
  }

  return (
    <form className="rsvp-card" onSubmit={submit}>
      <div className="field">
        <label htmlFor="rsvp-name">Nama lengkap</label>
        <input
          id="rsvp-name"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Nama Anda atau keluarga"
          required
          maxLength={120}
        />
      </div>

      <div className="grid-2">
        <div className="field">
          <label htmlFor="rsvp-phone">Nomor WhatsApp <span className="muted">(opsional)</span></label>
          <input
            id="rsvp-phone"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="08xxxxxxxxxx"
            maxLength={30}
            inputMode="tel"
          />
        </div>
        <div className="field">
          <label>Kehadiran</label>
          <div className="segmented">
            {[
              ["hadir", "Hadir"],
              ["ragu", "Masih ragu"],
              ["tidak", "Tidak hadir"],
            ].map(([value, label]) => (
              <label
                key={value}
                className={`segmented__item ${form.attendance === value ? "is-active" : ""}`}
              >
                <input
                  type="radio"
                  name="attendance"
                  value={value}
                  checked={form.attendance === value}
                  onChange={() => set("attendance", value)}
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      </div>

      {form.attendance === "hadir" ? (
        <div className="field">
          <label htmlFor="rsvp-party">Jumlah orang yang hadir</label>
          <select
            id="rsvp-party"
            value={form.party_size}
            onChange={(e) => set("party_size", e.target.value)}
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} orang
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="rsvp-message">Pesan untuk kedua mempelai <span className="muted">(opsional)</span></label>
        <textarea
          id="rsvp-message"
          rows={3}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Tulis doa dan harapan Anda…"
          maxLength={1000}
        />
      </div>

      {error ? <p className="alert alert--error">{error}</p> : null}

      <button className="btn btn--primary btn--wide" disabled={state === "sending"}>
        {state === "sending" ? "Mengirim…" : "Kirim konfirmasi"}
      </button>
      <p className="fineprint">
        Data Anda hanya digunakan untuk keperluan acara dan tidak ditampilkan ke publik.
      </p>
    </form>
  );
}
