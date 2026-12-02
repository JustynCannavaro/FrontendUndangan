import { useEffect, useState } from "react";
import { adminAudit } from "../../api";
import { formatDateTime } from "../../format";

const LABELS = {
  "event.created": "Acara dibuat",
  "event.updated": "Acara diubah",
  "event.deleted": "Acara dihapus",
  "event.publish_toggled": "Status publikasi diubah",
  "event.access_code_issued": "Kode akses baru dibuat",
  "media.moderated": "Media dimoderasi",
  "media.bulk_moderated": "Moderasi media massal",
  "media.deleted": "Media dihapus",
  "guestbook.moderated": "Ucapan dimoderasi",
  "guestbook.deleted": "Ucapan dihapus",
  "gift.recorded": "Angpao dicatat",
  "gift.verified": "Angpao diverifikasi",
  "gift_info.created": "Info rekening ditambah",
  "rsvp.created_by_admin": "RSVP ditambah admin",
  "rsvp.exported": "RSVP diekspor",
};

export default function AuditPanel({ eventId }) {
  const [rows, setRows] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    adminAudit(eventId)
      .then((res) => {
        setRows(res.data || []);
        setState("ready");
      })
      .catch((err) => {
        setError(err.message);
        setState("error");
      });
  }, [eventId]);

  if (state === "loading") return <p className="muted">Memuat jejak audit…</p>;
  if (state === "error") return <p className="alert alert--error">{error}</p>;

  return (
    <div className="panel">
      <section className="card">
        <div className="card__head">
          <h3>Jejak audit acara</h3>
          <span className="muted">{rows.length} catatan terakhir</span>
        </div>
        <p className="muted">
          Mencatat tindakan penting: perubahan acara, moderasi, pencatatan angpao, dan
          pembuatan kode akses.
        </p>
        {rows.length === 0 ? (
          <p className="empty">Belum ada aktivitas tercatat.</p>
        ) : (
          <ol className="audit">
            {rows.map((row) => (
              <li key={row.id}>
                <span className="audit__dot" />
                <div>
                  <p className="audit__action">{LABELS[row.action] || row.action}</p>
                  <p className="audit__meta">
                    {formatDateTime(row.created_at)} · {row.ip || "IP tidak tercatat"}
                  </p>
                  {row.meta ? <code className="audit__payload">{JSON.stringify(row.meta)}</code> : null}
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
