import { useCallback, useEffect, useState } from "react";
import {
  addGift,
  addGiftInfo,
  adminGifts,
  deleteGiftInfo,
  verifyGift,
} from "../../api";
import { formatDateTime, rupiah } from "../../format";

const EMPTY_GIFT = { giver_name: "", amount: "", method: "transfer", note: "" };
const EMPTY_INFO = { type: "bank", provider: "", account_name: "", account_number: "", qr_image: "", sort: 0 };

export default function GiftPanel({ eventId }) {
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [form, setForm] = useState(EMPTY_GIFT);
  const [infoForm, setInfoForm] = useState(EMPTY_INFO);
  const [showInfo, setShowInfo] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setState("loading");
    try {
      setData(await adminGifts(eventId));
      setState("ready");
    } catch (err) {
      setError(err.message);
      setState("error");
    }
  }, [eventId]);

  useEffect(() => {
    load();
  }, [load]);

  async function submitGift(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await addGift(eventId, { ...form, amount: Number(form.amount) });
      setForm(EMPTY_GIFT);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function submitInfo(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await addGiftInfo(eventId, {
        ...infoForm,
        qr_image: infoForm.qr_image || null,
        sort: Number(infoForm.sort),
      });
      setInfoForm(EMPTY_INFO);
      setShowInfo(false);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function setStatus(gift, status) {
    setBusy(true);
    try {
      await verifyGift(gift.id, status);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeInfo(id) {
    if (!window.confirm("Hapus informasi rekening ini?")) return;
    await deleteGiftInfo(id).catch((err) => setError(err.message));
    await load();
  }

  if (state === "loading") return <p className="muted">Memuat catatan angpao…</p>;
  if (state === "error") return <p className="alert alert--error">{error}</p>;

  return (
    <div className="panel">
      <div className="stat-grid stat-grid--sm">
        <article className="stat">
          <p>Terverifikasi</p>
          <strong>{rupiah(data.summary.verified)}</strong>
        </article>
        <article className="stat">
          <p>Menunggu</p>
          <strong>{rupiah(data.summary.pending)}</strong>
        </article>
        <article className="stat">
          <p>Ditolak</p>
          <strong>{rupiah(data.summary.rejected)}</strong>
        </article>
        <article className="stat">
          <p>Catatan</p>
          <strong>{data.summary.count}</strong>
        </article>
      </div>

      <div className="panel__split">
        <section className="card">
          <div className="card__head">
            <h3>Catat hadiah</h3>
          </div>
          <form onSubmit={submitGift}>
            <div className="grid-2">
              <div className="field">
                <label>Nama pemberi</label>
                <input value={form.giver_name} onChange={(e) => setForm((f) => ({ ...f, giver_name: e.target.value }))} required />
              </div>
              <div className="field">
                <label>Nominal (Rp)</label>
                <input type="number" min="0" step="1000" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} required />
              </div>
              <div className="field">
                <label>Metode</label>
                <select value={form.method} onChange={(e) => setForm((f) => ({ ...f, method: e.target.value }))}>
                  <option value="transfer">Transfer</option>
                  <option value="cash">Tunai</option>
                  <option value="ewallet">E-Wallet</option>
                </select>
              </div>
              <div className="field">
                <label>Catatan</label>
                <input value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} />
              </div>
            </div>
            <button className="btn btn--primary btn--sm" disabled={busy}>
              Simpan catatan
            </button>
          </form>
        </section>

        <section className="card">
          <div className="card__head">
            <h3>Info rekening</h3>
            <button className="btn btn--ghost btn--sm" onClick={() => setShowInfo((v) => !v)}>
              + Tambah
            </button>
          </div>
          {showInfo ? (
            <form className="inline-form" onSubmit={submitInfo}>
              <div className="grid-2">
                <div className="field">
                  <label>Jenis</label>
                  <select value={infoForm.type} onChange={(e) => setInfoForm((f) => ({ ...f, type: e.target.value }))}>
                    <option value="bank">Bank</option>
                    <option value="ewallet">E-Wallet</option>
                  </select>
                </div>
                <div className="field">
                  <label>Provider</label>
                  <input value={infoForm.provider} onChange={(e) => setInfoForm((f) => ({ ...f, provider: e.target.value }))} required placeholder="BCA / GoPay" />
                </div>
                <div className="field">
                  <label>Atas nama</label>
                  <input value={infoForm.account_name} onChange={(e) => setInfoForm((f) => ({ ...f, account_name: e.target.value }))} required />
                </div>
                <div className="field">
                  <label>Nomor</label>
                  <input value={infoForm.account_number} onChange={(e) => setInfoForm((f) => ({ ...f, account_number: e.target.value }))} required />
                </div>
              </div>
              <div className="row row--end">
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShowInfo(false)}>
                  Batal
                </button>
                <button className="btn btn--primary btn--sm" disabled={busy}>
                  Simpan
                </button>
              </div>
            </form>
          ) : null}
          <ul className="info-list">
            {data.infos.map((info) => (
              <li key={info.id}>
                <div>
                  <strong>{info.provider}</strong>
                  <span>{info.account_number} · a.n. {info.account_name}</span>
                </div>
                <button className="btn btn--danger btn--xs" onClick={() => removeInfo(info.id)}>
                  Hapus
                </button>
              </li>
            ))}
            {data.infos.length === 0 ? <li className="muted">Belum ada info rekening.</li> : null}
          </ul>
        </section>
      </div>

      <section className="card">
        <div className="card__head">
          <h3>Riwayat angpao</h3>
          <span className="muted">{data.data.length} catatan</span>
        </div>
        {data.data.length === 0 ? (
          <p className="empty">Belum ada catatan angpao.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Pemberi</th>
                  <th>Nominal</th>
                  <th>Metode</th>
                  <th>Status</th>
                  <th>Waktu</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {data.data.map((gift) => (
                  <tr key={gift.id}>
                    <td><strong>{gift.giver_name}</strong>{gift.note ? <small className="table__sub">{gift.note}</small> : null}</td>
                    <td>{rupiah(gift.amount)}</td>
                    <td>{gift.method}</td>
                    <td><span className={`badge badge--${gift.status}`}>{gift.status}</span></td>
                    <td>{formatDateTime(gift.created_at)}</td>
                    <td className="table__actions">
                      {gift.status !== "verified" ? (
                        <button className="btn btn--primary btn--xs" disabled={busy} onClick={() => setStatus(gift, "verified")}>
                          Verifikasi
                        </button>
                      ) : null}
                      {gift.status !== "rejected" ? (
                        <button className="btn btn--ghost btn--xs" disabled={busy} onClick={() => setStatus(gift, "rejected")}>
                          Tolak
                        </button>
                      ) : null}
                    </td>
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
