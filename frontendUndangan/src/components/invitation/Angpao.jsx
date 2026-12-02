import { useState } from "react";

export default function Angpao({ infos = [], enabled = true }) {
  const [copied, setCopied] = useState(null);

  if (!enabled || infos.length === 0) return null;

  async function copy(info) {
    try {
      await navigator.clipboard.writeText(info.account_number);
      setCopied(info.id);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="angpao">
      <p className="angpao__note">
        Doa restu Anda merupakan karunia yang paling berarti. Namun jika memberi adalah
        ungkapan kasih Anda, kami dengan senang hati menerimanya melalui:
      </p>
      <div className="angpao__grid">
        {infos.map((info) => (
          <article className="angpao__card card" key={info.id}>
            <span className="angpao__type">
              {info.type === "ewallet" ? "E-Wallet" : "Bank"}
            </span>
            <h3>{info.provider}</h3>
            <p className="angpao__number">{info.account_number}</p>
            <p className="angpao__name">a.n. {info.account_name}</p>
            {info.qr_image ? (
              <img className="angpao__qr" src={info.qr_image} alt={`QR ${info.provider}`} />
            ) : null}
            <button className="btn btn--ghost btn--sm" onClick={() => copy(info)}>
              {copied === info.id ? "Tersalin ✓" : "Salin nomor"}
            </button>
          </article>
        ))}
      </div>
      <p className="fineprint center">
        Konfirmasi transfer hanya dicatat oleh admin acara. Data ini tidak ditampilkan di
        halaman publik mana pun selain undangan ini.
      </p>
    </div>
  );
}
