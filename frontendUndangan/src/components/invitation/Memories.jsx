import { useCallback, useEffect, useRef, useState } from "react";
import {
  endGuestSession,
  getGallery,
  guestSessionStatus,
  mediaUrl,
  startGuestSession,
  uploadMedia,
} from "../../api";
import { bytes } from "../../format";

const MAX_PHOTO_MB = 15;
const MAX_VIDEO_MB = 80;

export default function Memories({ slug, enabled = true }) {
  const [active, setActive] = useState(null);
  const [expiresAt, setExpiresAt] = useState(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [gallery, setGallery] = useState({ data: [], total: 0, page: 1, last: 1 });
  const [galleryLoading, setGalleryLoading] = useState(false);

  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const fileInput = useRef(null);

  const loadGallery = useCallback(
    async (page = 1) => {
      setGalleryLoading(true);
      try {
        const res = await getGallery(slug, page);
        setGallery({
          data: res.data || [],
          total: res.total || 0,
          page: res.current_page || 1,
          last: res.last_page || 1,
        });
      } catch (err) {
        if (err.status === 401) {
          setActive(false);
          setError("Sesi tamu sudah berakhir. Masukkan kode lagi.");
        }
      } finally {
        setGalleryLoading(false);
      }
    },
    [slug],
  );

  useEffect(() => {
    if (!enabled) return;
    guestSessionStatus(slug)
      .then((res) => {
        setActive(Boolean(res.active));
        setExpiresAt(res.expires_at || null);
      })
      .catch(() => setActive(false));
  }, [slug, enabled]);

  useEffect(() => {
    if (active) loadGallery(1);
  }, [active, loadGallery]);

  if (!enabled) return null;

  async function unlock(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await startGuestSession(slug, code.trim());
      setExpiresAt(res.expires_at);
      setActive(true);
      setCode("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function leave() {
    await endGuestSession(slug).catch(() => {});
    setActive(false);
    setFiles([]);
    setMessage("");
    setGallery({ data: [], total: 0, page: 1, last: 1 });
  }

  function addFiles(list) {
    setMessage("");
    setError("");
    const next = [];
    for (const file of Array.from(list)) {
      const isVideo = file.type.startsWith("video/");
      const isImage = file.type.startsWith("image/");
      if (!isVideo && !isImage) {
        setError("Hanya foto atau video yang dapat dikirim.");
        continue;
      }
      const limit = isVideo ? MAX_VIDEO_MB : MAX_PHOTO_MB;
      if (file.size > limit * 1024 * 1024) {
        setError(`${file.name} melebihi batas ${limit} MB.`);
        continue;
      }
      if (isVideo && files.some((f) => f.type === "video")) {
        setError("Satu sesi hanya dapat mengirim satu video.");
        continue;
      }
      next.push({
        file,
        type: isVideo ? "video" : "photo",
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
      });
    }
    setFiles((prev) => [...prev, ...next].slice(0, 10));
    if (fileInput.current) fileInput.current.value = "";
  }

  function removeFile(index) {
    setFiles((prev) => {
      URL.revokeObjectURL(prev[index].url);
      return prev.filter((_, i) => i !== index);
    });
  }

  async function send() {
    if (!files.length) return;
    setUploading(true);
    setError("");
    setMessage("");
    let ok = 0;
    let failed = 0;
    for (const item of files) {
      try {
        await uploadMedia(slug, item.file);
        ok += 1;
      } catch (err) {
        failed += 1;
        if (err.status === 401) {
          setActive(false);
          setError("Sesi tamu berakhir. Masukkan kode lagi.");
          break;
        }
        setError(err.message);
      }
    }
    setUploading(false);
    if (ok) {
      setMessage(
        `${ok} kenangan terkirim dan menunggu persetujuan pasangan.${failed ? ` ${failed} gagal.` : ""}`,
      );
      setFiles((prev) => {
        prev.forEach((f) => URL.revokeObjectURL(f.url));
        return [];
      });
      loadGallery(gallery.page);
    }
  }

  return (
    <div className="memories">
      <div className="memories__intro card card--dark">
        <div>
          <p className="kicker">Wedding Memories</p>
          <h3>Bagikan kenangan dari hari bahagia kami</h3>
          <p>
            Ambil foto atau video selama acara. Semua kiriman diperiksa terlebih dahulu
            oleh kedua mempelai sebelum tampil di galeri. Kode akses hanya perlu
            dimasukkan sekali selama sesi berlaku.
          </p>
        </div>
        <span className="memories__seal">忆</span>
      </div>

      {active === null ? (
        <p className="muted center">Memeriksa sesi…</p>
      ) : !active ? (
        <form className="unlock card" onSubmit={unlock}>
          <h3>Masukkan kode acara</h3>
          <p className="muted">
            Kode diberikan bersama undangan. Tanpa kode, galeri dan unggahan tidak dapat
            diakses.
          </p>
          <div className="unlock__row">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Contoh: LOVE2027"
              aria-label="Kode acara"
              autoComplete="off"
              required
            />
            <button className="btn btn--primary" disabled={busy}>
              {busy ? "Memeriksa…" : "Buka"}
            </button>
          </div>
          {error ? <p className="alert alert--error">{error}</p> : null}
          <p className="fineprint">
            Kode disimpan sebagai hash di server. Sesi berakhir otomatis dan dapat
            diakhiri kapan saja.
          </p>
        </form>
      ) : (
        <>
          <div className="memories__bar">
            <span>
              Sesi aktif
              {expiresAt
                ? ` · sampai ${new Date(expiresAt).toLocaleString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                    day: "numeric",
                    month: "short",
                  })}`
                : ""}
            </span>
            <button className="btn btn--ghost btn--sm" onClick={leave}>
              Keluar dari sesi
            </button>
          </div>

          <div className="upload card">
            <h3>Kirim kenangan</h3>
            <p className="muted">
              Foto maksimal {MAX_PHOTO_MB} MB per file (bisa beberapa sekaligus), video
              maksimal {MAX_VIDEO_MB} MB dan satu video per sesi.
            </p>

            <div className="upload__actions">
              <label className="btn btn--primary btn--file">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(e) => addFiles(e.target.files)}
                />
                Ambil foto
              </label>
              <label className="btn btn--ghost btn--file">
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={(e) => addFiles(e.target.files)}
                />
                Pilih dari perangkat
              </label>
            </div>

            {files.length ? (
              <div className="preview-grid">
                {files.map((item, index) => (
                  <figure key={item.url} className="preview">
                    {item.type === "video" ? (
                      <video src={item.url} muted playsInline />
                    ) : (
                      <img src={item.url} alt={item.name} />
                    )}
                    <figcaption>
                      <span>{item.type === "video" ? "Video" : "Foto"}</span>
                      <span>{bytes(item.size)}</span>
                    </figcaption>
                    <button
                      type="button"
                      className="preview__remove"
                      onClick={() => removeFile(index)}
                      aria-label={`Hapus ${item.name}`}
                    >
                      ×
                    </button>
                  </figure>
                ))}
              </div>
            ) : null}

            {files.length ? (
              <div className="upload__submit">
                <span className="muted">{files.length} file dipilih</span>
                <div className="row">
                  <button
                    className="btn btn--ghost btn--sm"
                    onClick={() => {
                      files.forEach((f) => URL.revokeObjectURL(f.url));
                      setFiles([]);
                    }}
                    disabled={uploading}
                  >
                    Batalkan
                  </button>
                  <button className="btn btn--primary" onClick={send} disabled={uploading}>
                    {uploading ? "Mengunggah…" : "Kirim sekarang"}
                  </button>
                </div>
              </div>
            ) : null}

            {error ? <p className="alert alert--error">{error}</p> : null}
            {message ? <p className="alert alert--success">{message}</p> : null}
          </div>

          <div className="gallery">
            <div className="gallery__head">
              <h3>Galeri kenangan</h3>
              <span className="muted">{gallery.total} kenangan disetujui</span>
            </div>

            {galleryLoading ? (
              <p className="muted">Memuat galeri…</p>
            ) : gallery.data.length === 0 ? (
              <p className="empty">
                Belum ada kenangan yang disetujui. Kiriman Anda akan tampil setelah
                diperiksa.
              </p>
            ) : (
              <div className="gallery__grid">
                {gallery.data.map((item) => (
                  <button
                    key={item.id}
                    className="gallery__item"
                    onClick={() => setLightbox(item)}
                    aria-label="Buka media"
                  >
                    {item.type === "video" ? (
                      <>
                        <video src={mediaUrl(item.id)} muted playsInline preload="metadata" />
                        <span className="gallery__badge">Video</span>
                      </>
                    ) : (
                      <img src={mediaUrl(item.id)} alt="" loading="lazy" />
                    )}
                  </button>
                ))}
              </div>
            )}

            {gallery.last > 1 ? (
              <div className="pagination">
                <button
                  className="btn btn--ghost btn--sm"
                  disabled={gallery.page <= 1 || galleryLoading}
                  onClick={() => loadGallery(gallery.page - 1)}
                >
                  Sebelumnya
                </button>
                <span>
                  {gallery.page} / {gallery.last}
                </span>
                <button
                  className="btn btn--ghost btn--sm"
                  disabled={gallery.page >= gallery.last || galleryLoading}
                  onClick={() => loadGallery(gallery.page + 1)}
                >
                  Berikutnya
                </button>
              </div>
            ) : null}
          </div>
        </>
      )}

      {lightbox ? (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <button className="lightbox__close" aria-label="Tutup">
            ×
          </button>
          {lightbox.type === "video" ? (
            <video src={mediaUrl(lightbox.id)} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
          ) : (
            <img src={mediaUrl(lightbox.id)} alt="" onClick={(e) => e.stopPropagation()} />
          )}
        </div>
      ) : null}
    </div>
  );
}
