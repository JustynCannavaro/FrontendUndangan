import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../api";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    await logout().catch(() => {});
    sessionStorage.removeItem("wm_admin_token");
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="admin">
      <aside className={`admin-side ${location.pathname === "/admin" ? "is-dashboard" : ""}`}>
        <Link to="/admin" className="admin-side__brand">
          <span>囍</span>
          <div>
            <strong>Wedding Memories</strong>
            <small>Admin panel</small>
          </div>
        </Link>

        <nav className="admin-side__nav">
          <NavLink to="/admin" end>
            <span className="admin-side__icon">◎</span> Ringkasan
          </NavLink>
          <Link to="/admin?baru=1">
            <span className="admin-side__icon">＋</span> Acara baru
          </Link>
          <Link to="/han-jen" target="_blank">
            <span className="admin-side__icon">↗</span> Lihat undangan
          </Link>
        </nav>

        <div className="admin-side__footer">
          <p>Masuk sebagai admin</p>
          <button className="btn btn--ghost btn--sm" onClick={signOut} disabled={busy}>
            {busy ? "Keluar…" : "Keluar"}
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-top">
          <div>
            <p className="admin-top__crumb">
              <Link to="/admin">Dashboard</Link>
              {location.pathname !== "/admin" ? <span> / Kelola acara</span> : null}
            </p>
            <h1>Panel Admin</h1>
          </div>
          <div className="admin-top__actions">
            <Link to="/" className="btn btn--ghost btn--sm">
              Situs
            </Link>
            <button className="btn btn--ghost btn--sm admin-top__logout" onClick={signOut} disabled={busy}>
              Keluar
            </button>
          </div>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
