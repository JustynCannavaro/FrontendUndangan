import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken, login, setToken } from "../../api";
import { CloudDivider, Lantern, Seal } from "../../components/Decor";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "admin@undangan.test", password: "password" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (getToken()) navigate("/admin", { replace: true });
  }, [navigate]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await login(form.email, form.password);
      setToken(res.token);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <section className="auth__art">
        <Lantern className="auth__lantern auth__lantern--1" scale={0.85} />
        <Lantern className="auth__lantern auth__lantern--2" scale={0.6} delay={1.3} />
        <Seal />
        <p className="kicker">Wedding Memories</p>
        <h1>Kelola hari bahagia dengan tenang.</h1>
        <p className="auth__lead">
          Pantau RSVP, setujui ucapan dan kenangan tamu, catat angpao, dan atur undangan —
          semuanya dari satu tempat.
        </p>
        <CloudDivider />
        <ul className="auth__points">
          <li>Data tiap acara terpisah dan terlindungi</li>
          <li>Moderasi media sebelum tampil ke tamu</li>
          <li>Jejak audit untuk tindakan penting</li>
        </ul>
      </section>

      <section className="auth__panel">
        <div className="auth__box">
          <Link to="/" className="auth__back">
            ← Kembali ke situs
          </Link>
          <h2>Masuk admin</h2>
          <p className="muted">Gunakan akun yang diberikan panitia acara.</p>

          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
                autoComplete="username"
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
                autoComplete="current-password"
              />
            </div>
            {error ? <p className="alert alert--error">{error}</p> : null}
            <button className="btn btn--primary btn--wide" disabled={busy}>
              {busy ? "Memeriksa…" : "Masuk"}
            </button>
          </form>

          <div className="auth__demo">
            <p>Akun demo</p>
            <code>admin@undangan.test</code>
            <code>password</code>
          </div>
          <p className="fineprint">
            Token admin disimpan di sessionStorage dan hilang saat tab ditutup. Sesi tamu
            menggunakan cookie HttpOnly dari server.
          </p>
        </div>
      </section>
    </div>
  );
}
