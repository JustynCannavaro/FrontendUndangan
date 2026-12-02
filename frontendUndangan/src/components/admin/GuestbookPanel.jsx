import { useCallback, useEffect, useState } from "react";
import {
  adminGuestbook,
  deleteGuestbook,
  moderateGuestbook,
} from "../../api";
import { formatDateTime } from "../../format";

const FILTERS = [
  ["", "Semua"],
  ["pending", "Menunggu"],
  ["approved", "Disetujui"],
  ["rejected", "Ditolak"],
];

export default function GuestbookPanel({ eventId, onCounts }) {
  const [filter, setFilter] = useState("pending");
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setState("loading");
    try {
      const res = await adminGuestbook(eventId, filter);
      setData(res);
      setState("ready");
    } catch (err) {
      setError(err.message);
      setState("error");
    }
  }, [eventId, filter]);

  useEffect(() => {
    load();
  }, [load]);

  async function act(entry, action) {
    setBusyId(entry.id);
    setError("");
    try {
      if (action === "delete") {
        if (!window.confirm("Hapus ucapan ini secara permanen?")) return;
        await deleteGuestbook(entry.id);
      } else {
        await moderateGuestbook(entry.id, action);
      }
      await load();
      onCounts?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="panel">
      <div className="card">
        <div className="card__head">
          <h3>Moderasi buku tamu</h3>
          <div className="chip-row">
            {FILTERS.map(([value, label]) => (
              <button
                key={value}
                className={`chip ${filter === value ? "is-active" : ""}`}
                onClick={() => setFilter(value)}
              >
                {label}
                {value === "" && data ? ` (${data.total})` : ""}
              </button>
            ))}
          </div>
        </div>

        {error ? <p className="alert alert--error">{error}</p> : null}
        {state === "loading" ? (
          <p className="muted">Memuat ucapan…</p>
        ) : !data?.data?.length ? (
          <p className="empty">
            {filter === "pending" ? "Tidak ada ucapan yang menunggu. Semua sudah ditinjau." : "Belum ada ucapan."}
          </p>
        ) : (
          <div className="mod-list">
            {data.data.map((entry) => (
              <article className="mod-item" key={entry.id}>
                <div className="mod-item__head">
                  <span className="guestbook__avatar">{entry.name.charAt(0).toUpperCase()}</span>
                  <div>
                    <strong>{entry.name}</strong>
                    <small>{formatDateTime(entry.created_at)}</small>
                  </div>
                  <span className={`badge badge--${entry.status}`}>{entry.status}</span>
                </div>
                <p className="mod-item__body">{entry.message}</p>
                <div className="mod-item__actions">
                  {entry.status !== "approved" ? (
                    <button className="btn btn--primary btn--xs" disabled={busyId === entry.id} onClick={() => act(entry, "approved")}>
                      Setujui
                    </button>
                  ) : null}
                  {entry.status !== "rejected" ? (
                    <button className="btn btn--ghost btn--xs" disabled={busyId === entry.id} onClick={() => act(entry, "rejected")}>
                      Tolak
                    </button>
                  ) : null}
                  <button className="btn btn--danger btn--xs" disabled={busyId === entry.id} onClick={() => act(entry, "delete")}>
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
