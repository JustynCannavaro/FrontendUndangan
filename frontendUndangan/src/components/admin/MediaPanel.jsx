import { useCallback, useEffect, useState } from "react";
import {
  adminMedia,
  bulkModerateMedia,
  deleteMedia,
  moderateMedia,
} from "../../api";
import { bytes, formatDateTime } from "../../format";
import AuthMedia from "./AuthMedia";

const FILTERS = [
  ["pending", "Menunggu"],
  ["approved", "Disetujui"],
  ["rejected", "Ditolak"],
  ["", "Semua"],
];

export default function MediaPanel({ eventId, onCounts }) {
  const [filter, setFilter] = useState("pending");
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    async (page = 1) => {
      setState("loading");
      setSelected([]);
      try {
        const res = await adminMedia(eventId, {
          ...(filter ? { status: filter } : {}),
          page,
        });
        setData(res);
        setState("ready");
      } catch (err) {
        setError(err.message);
        setState("error");
      }
    },
    [eventId, filter],
  );

  useEffect(() => {
    load(1);
  }, [load]);

  function toggle(id) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  function toggleAll() {
    if (!data?.data) return;
    setSelected((s) => (s.length === data.data.length ? [] : data.data.map((m) => m.id)));
  }

  async function act(media, body) {
    setBusy(true);
    setError("");
    try {
      await moderateMedia(media.id, body);
      await load(data.current_page);
      onCounts?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function reject(media) {
    const reason = window.prompt("Alasan penolakan (opsional):", "");
    if (reason === null) return;
    await act(media, { status: "rejected", reject_reason: reason || null });
  }

  async function remove(media) {
    if (!window.confirm("Hapus media ini secara permanen?")) return;
    setBusy(true);
    try {
      await deleteMedia(media.id);
      await load(data.current_page);
      onCounts?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function bulk(status) {
    if (!selected.length) return;
    setBusy(true);
    try {
      await bulkModerateMedia(eventId, selected, status);
      await load(data.current_page);
      onCounts?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <section className="card">
        <div className="card__head">
          <h3>Moderasi media</h3>
          <div className="chip-row">
            {FILTERS.map(([value, label]) => (
              <button
                key={value || "all"}
                className={`chip ${filter === value ? "is-active" : ""}`}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mod-toolbar">
          <label className="check">
            <input type="checkbox" checked={Boolean(data?.data?.length) && selected.length === data.data.length} onChange={toggleAll} />
            Pilih semua
          </label>
          <span className="muted">{selected.length} dipilih</span>
          <div className="row">
            <button className="btn btn--primary btn--xs" disabled={!selected.length || busy} onClick={() => bulk("approved")}>
              Setujui terpilih
            </button>
            <button className="btn btn--ghost btn--xs" disabled={!selected.length || busy} onClick={() => bulk("rejected")}>
              Tolak terpilih
            </button>
          </div>
        </div>

        {error ? <p className="alert alert--error">{error}</p> : null}
        {state === "loading" ? (
          <p className="muted">Memuat media…</p>
        ) : !data?.data?.length ? (
          <p className="empty">
            {filter === "pending" ? "Tidak ada media yang menunggu persetujuan." : "Belum ada media."}
          </p>
        ) : (
          <div className="media-grid">
            {data.data.map((media) => (
              <article className={`media-card ${selected.includes(media.id) ? "is-selected" : ""}`} key={media.id}>
                <label className="media-card__check">
                  <input type="checkbox" checked={selected.includes(media.id)} onChange={() => toggle(media.id)} />
                </label>
                <div className="media-card__preview">
                  <AuthMedia path={`/media/${media.id}`} type={media.type} alt="" />
                  <span className="media-card__type">{media.type === "video" ? "Video" : "Foto"}</span>
                </div>
                <div className="media-card__body">
                  <p className="media-card__meta">
                    <span>{bytes(media.size)}</span>
                    <span>{formatDateTime(media.created_at)}</span>
                  </p>
                  <p className="media-card__status">
                    <span className={`badge badge--${media.status}`}>{media.status}</span>
                    <select
                      value={media.visibility}
                      onChange={(e) => act(media, { visibility: e.target.value })}
                      disabled={busy}
                      aria-label="Visibilitas"
                    >
                      <option value="guests">Tamu</option>
                      <option value="family">Keluarga</option>
                      <option value="private">Privat</option>
                    </select>
                  </p>
                  {media.reject_reason ? (
                    <p className="media-card__reason">Alasan: {media.reject_reason}</p>
                  ) : null}
                  <div className="media-card__actions">
                    {media.status !== "approved" ? (
                      <button className="btn btn--primary btn--xs" disabled={busy} onClick={() => act(media, { status: "approved" })}>
                        Setujui
                      </button>
                    ) : null}
                    {media.status !== "rejected" ? (
                      <button className="btn btn--ghost btn--xs" disabled={busy} onClick={() => reject(media)}>
                        Tolak
                      </button>
                    ) : null}
                    <button className="btn btn--danger btn--xs" disabled={busy} onClick={() => remove(media)}>
                      Hapus
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {data && data.last_page > 1 ? (
          <div className="pagination">
            <button className="btn btn--ghost btn--sm" disabled={data.current_page <= 1} onClick={() => load(data.current_page - 1)}>
              Sebelumnya
            </button>
            <span>
              {data.current_page} / {data.last_page}
            </span>
            <button className="btn btn--ghost btn--sm" disabled={data.current_page >= data.last_page} onClick={() => load(data.current_page + 1)}>
              Berikutnya
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
