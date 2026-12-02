import { useMemo, useState } from "react";
import "../prototypes.css";

const INITIAL_RSVPS = [
  {
    name: "Kevin & Claudia",
    attendance: "Hadir",
    guests: 2,
    gift: "BCA • Rp 1.000.000",
    proof: "Terverifikasi",
    wish: "Selamat menempuh hidup baru Han & Jen! Semoga selalu berbahagia.",
  },
  {
    name: "dr. Rina Susanti",
    attendance: "Hadir",
    guests: 1,
    gift: "QRIS • Menunggu",
    proof: "Menunggu Verifikasi",
    wish: "Turut berbahagia untuk keluarga besar di Bukittinggi.",
  },
  {
    name: "Budi Santoso",
    attendance: "Berhalangan",
    guests: 0,
    gift: "Mandiri • Menunggu",
    proof: "Menunggu Verifikasi",
    wish: "Maaf berhalangan hadir ke Bukittinggi, doa terbaik dari Jakarta!",
  },
  {
    name: "Hendra Wijaya",
    attendance: "Hadir",
    guests: 2,
    gift: "Hadir Langsung",
    proof: "Tidak ada bukti",
    wish: "Siap meramaikan acara di Gedung PGSD dengan dresscode merah!",
  },
  {
    name: "Melissa Tanoto",
    attendance: "Hadir",
    guests: 2,
    gift: "BCA • Rp 1.500.000",
    proof: "Terverifikasi",
    wish: "Happy wedding Han & Jen! Langgeng selamanya.",
  },
  {
    name: "Andri & Siska",
    attendance: "Berhalangan",
    guests: 0,
    gift: "QRIS • Menunggu",
    proof: "Menunggu Verifikasi",
    wish: "Selamat menempuh hidup baru, salam hangat untuk keluarga.",
  },
];

const INITIAL_MEDIA = [
  { id: 1, name: "Kevin & Claudia", src: "https://lh3.googleusercontent.com/aida/ALJJyrBI6EZe03OUpRqEjXIrwLDLfzaSi0ltksqniKP5iKlA57Gh-AEVG34wvz-ZxmkWrsXTggWQQbH6t4EWLbyIi7GyLNele-te7Nmq5jKUzfwwcdkBceBrtAuBPIX60s6atQH0aArli6XHPp0rR3_Fo8fmed9wUTzWtgiRILpJGiDoxhCOg_vfpng6b8ijl73RZBAW7_v2dknnBvHQu-Z6MFCW-aZe3ceneExRXxQPbej_P1pmQInjk-DAVnNh", status: "Menunggu" },
  { id: 2, name: "Hendra Wijaya", src: "https://lh3.googleusercontent.com/aida/ALJJyrCVQvo4wVtyTWfV8umnzcWmD-I3PtrX6UZGCQazi-KaXr64b-mmtRb1hCsGl-cSn5j30Ro2Og4fxXKaYb8aOE1kfwZBrlxWvTKItWjzK8y-iUaE8PYVHppNi9TAqquQId7DIVI_qTM5882l4gCkFyv3MXqKaFvfeDFDjg8imaazbSO3fH6RCTEvu9wJrKT7F5duo9QRMhD1Y7mihyMpfng1Fvl9TTcRzy03rBZuQsYwo7Bt4LPw0Thu1lFSmw", status: "Menunggu" },
  { id: 3, name: "Melissa Tanoto", src: "https://lh3.googleusercontent.com/aida/ALJJyrD75woexNEi10XR7mW2FigbylbcmDnBxs-yKW95T3bU_LVVJ3YyBrolsoYDaraZjOq52XMdPZpHFlRI0shAkIJX-t3KLkm7rrzBs6xFAixItwFjLj82yDeoZdben2QQJFp2KeKmLZ2CSevQCuePGX3mCqVj44nbHYFbNwHolzBk07RD_9ZyHdrX5B0GtTpHAa4SnZj0GNW-WLAeVDCTzoNZ0qDBKm4UUmn6zGrqaWPyY8DpHStgA15jNingrw", status: "Menunggu" },
];

const TABS = [
  ["rsvp", "Daftar RSVP", "148"],
  ["angpao", "Angpao Digital", "3"],
  ["media", "Moderasi Foto", "4"],
  ["pengaturan", "Pengaturan", ""],
];

export default function AdminPrototype() {
  const [tab, setTab] = useState("rsvp");
  const [filter, setFilter] = useState("Semua");
  const [search, setSearch] = useState("");
  const [rsvps, setRsvps] = useState(INITIAL_RSVPS);
  const [media, setMedia] = useState(INITIAL_MEDIA);
  const [selectedProof, setSelectedProof] = useState(null);
  const [notice, setNotice] = useState("");

  const visibleRsvps = useMemo(() => rsvps.filter((entry) => {
    const matchesStatus = filter === "Semua" || entry.attendance === filter;
    const query = search.trim().toLowerCase();
    const matchesQuery = !query || `${entry.name} ${entry.wish} ${entry.gift}`.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  }), [filter, rsvps, search]);

  function verifyProof(entry) {
    setRsvps((items) => items.map((item) => item.name === entry.name
      ? { ...item, proof: "Terverifikasi" }
      : item));
    setSelectedProof(null);
    setNotice(`Bukti angpao ${entry.name} ditandai terverifikasi untuk pratinjau.`);
  }

  function moderateMedia(id, status) {
    setMedia((items) => items.map((item) => item.id === id ? { ...item, status } : item));
  }

  function saveSettings(event) {
    event.preventDefault();
    setNotice("Pengaturan hanya tersimpan sebagai pratinjau dan belum dikirim ke server.");
  }

  return (
    <div className="admin-prototype">
      <aside className="admin-prototype__sidebar">
        <a className="admin-prototype__brand" href="#admin-beranda">
          <span>W</span><strong>WeddingMemories.id<small>Admin Pasangan</small></strong>
        </a>
        <section className="admin-prototype__event">
          <small>Acara Aktif</small>
          <strong>Han &amp; Jen</strong>
          <span>/han-jen</span>
        </section>
        <nav className="admin-prototype__nav" aria-label="Menu Admin Acara">
          {TABS.map(([key, label, count]) => (
            <button type="button" className={tab === key ? "is-active" : ""} key={key} onClick={() => setTab(key)}>
              <span>{label}</span>{count ? <b>{count}</b> : null}
            </button>
          ))}
        </nav>
        <div className="admin-prototype__sidebar-foot">
          <a href="/demo/han-jen" target="_blank" rel="noreferrer">↗ Lihat Undangan</a>
          <a href="/">← Kembali ke Website Induk</a>
        </div>
      </aside>

      <div className="admin-prototype__main" id="admin-beranda">
        <header className="admin-prototype__topbar">
          <div>
            <p>Dashboard / Han &amp; Jen</p>
            <h1>Ringkasan Acara &amp; RSVP</h1>
            <span>Sabtu, 8 Juni 2024 • Gedung PGSD Bukittinggi</span>
          </div>
          <div className="admin-prototype__top-actions">
            <span className="admin-prototype__code">Kode akses: ••••••••</span>
            <a className="admin-prototype__button admin-prototype__button--primary" href="/demo/han-jen" target="_blank" rel="noreferrer">↗ <span>Undangan</span></a>
          </div>
        </header>

        <main className="admin-prototype__content">
          <div className="admin-prototype__notice">
            UI prototipe — angka dan data tamu di halaman ini hanya contoh, belum terhubung ke server.
          </div>

          {notice ? (
            <div className="admin-prototype__toast" role="status">
              {notice}<button type="button" aria-label="Tutup notifikasi" onClick={() => setNotice("")}>×</button>
            </div>
          ) : null}

          <section className="admin-prototype__stats" aria-label="Ringkasan statistik acara">
            <article><span>Total Tamu RSVP</span><strong>148 Tamu</strong><small>96 Hadir • 14 Berhalangan</small></article>
            <article><span>Angpao Tercatat</span><strong>Rp 24.500.000</strong><small className="is-warning">3 bukti tunggu verifikasi</small></article>
            <article><span>Wedding Memories</span><strong>42 Media</strong><small>4 menunggu moderasi</small></article>
            <article><span>Kapasitas Storage</span><strong>2.4 / 10 GB</strong><small>Paket Signature Aktif</small></article>
          </section>

          {tab === "rsvp" ? (
            <section className="admin-prototype__panel">
              <div className="admin-prototype__panel-head">
                <div>
                  <h2>Daftar Konfirmasi Kehadiran (RSVP)</h2>
                  <p>Pantau kehadiran tamu, ucapan buku tamu, serta bukti transfer angpao yang dikirim.</p>
                </div>
                <div className="admin-prototype__filters">
                  {["Semua", "Hadir", "Berhalangan"].map((item) => (
                    <button type="button" key={item} className={filter === item ? "is-active" : ""} onClick={() => setFilter(item)}>{item}</button>
                  ))}
                </div>
              </div>
              <label className="admin-prototype__search">
                <span aria-hidden="true">⌕</span>
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama tamu atau isi ucapan..." />
              </label>
              <div className="admin-prototype__table-wrap">
                <table className="admin-prototype__table">
                  <thead><tr><th>Nama Tamu</th><th>Kehadiran</th><th>Jumlah</th><th>Angpao &amp; Bukti</th><th>Ucapan Buku Tamu</th><th>Aksi</th></tr></thead>
                  <tbody>
                    {visibleRsvps.map((entry) => (
                      <tr key={entry.name}>
                        <td data-label="Nama Tamu"><strong>{entry.name}</strong></td>
                        <td data-label="Kehadiran"><span className={`admin-prototype__badge ${entry.attendance === "Hadir" ? "is-success" : "is-neutral"}`}>{entry.attendance}</span></td>
                        <td data-label="Jumlah">{entry.guests} Orang</td>
                        <td data-label="Angpao & Bukti">{entry.gift}</td>
                        <td data-label="Ucapan Buku Tamu">{entry.wish}</td>
                        <td data-label="Aksi">
                          {entry.proof !== "Tidak ada bukti" ? (
                            <button type="button" className="admin-prototype__text-button" onClick={() => setSelectedProof(entry)}>{entry.proof === "Terverifikasi" ? "Lihat bukti" : "Verifikasi"}</button>
                          ) : <span className="admin-prototype__muted">—</span>}
                        </td>
                      </tr>
                    ))}
                    {visibleRsvps.length === 0 ? <tr><td className="admin-prototype__empty" colSpan="6">Tidak ada tamu yang cocok dengan pencarian.</td></tr> : null}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {tab === "angpao" ? (
            <section className="admin-prototype__panel">
              <div className="admin-prototype__panel-head"><div><h2>Verifikasi Angpao &amp; Bukti Transfer</h2><p>Tinjau kiriman angpao digital yang disertai bukti transfer dari tamu.</p></div></div>
              <div className="admin-prototype__gift-grid">
                {rsvps.filter((entry) => entry.proof === "Menunggu Verifikasi").map((entry) => (
                  <article key={entry.name}><div><strong>{entry.name}</strong><span className="admin-prototype__badge is-warning">Pending</span></div><p>{entry.gift}</p><small>Lampiran bukti transfer</small><button type="button" className="admin-prototype__button admin-prototype__button--primary" onClick={() => verifyProof(entry)}>Tandai Terverifikasi</button></article>
                ))}
              </div>
            </section>
          ) : null}

          {tab === "media" ? (
            <section className="admin-prototype__panel">
              <div className="admin-prototype__panel-head"><div><h2>Moderasi Foto Wedding Memories</h2><p>Foto dari kamera tamu tidak langsung tampil di album sebelum Anda setujui.</p></div></div>
              <div className="admin-prototype__media-grid">
                {media.map((item) => (
                  <article key={item.id}>
                    <img src={item.src} alt={`Kiriman foto dari ${item.name}`} />
                    <div><strong>Dari: {item.name}</strong><span className={`admin-prototype__badge ${item.status === "Disetujui" ? "is-success" : item.status === "Ditolak" ? "is-neutral" : "is-warning"}`}>{item.status}</span></div>
                    {item.status === "Menunggu" ? <div className="admin-prototype__media-actions"><button type="button" onClick={() => moderateMedia(item.id, "Disetujui")}>Setujui</button><button type="button" onClick={() => moderateMedia(item.id, "Ditolak")}>Tolak</button></div> : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {tab === "pengaturan" ? (
            <section className="admin-prototype__panel">
              <div className="admin-prototype__panel-head"><div><h2>Pengaturan Kode Akses &amp; Privasi</h2><p>Atur akses kamera dan privasi acara. Pengaturan di layar ini hanya contoh.</p></div></div>
              <form className="admin-prototype__settings" onSubmit={saveSettings}>
                <label>Kode Acara Wedding Memories<input value="••••••••" readOnly aria-label="Kode acara disamarkan" /></label>
                <label>Durasi Sesi Kamera Tamu<select defaultValue="6 Jam"><option>6 Jam</option><option>12 Jam</option><option>24 Jam</option></select></label>
                <label className="admin-prototype__switch"><input type="checkbox" defaultChecked /> Tampilkan galeri setelah moderasi</label>
                <label className="admin-prototype__switch"><input type="checkbox" defaultChecked /> Aktifkan RSVP &amp; buku tamu</label>
                <button className="admin-prototype__button admin-prototype__button--primary" type="submit">Simpan Pengaturan</button>
              </form>
            </section>
          ) : null}
        </main>
      </div>

      {selectedProof ? (
        <div className="admin-prototype__modal-backdrop" role="presentation" onClick={() => setSelectedProof(null)}>
          <section className="admin-prototype__modal" role="dialog" aria-modal="true" aria-labelledby="admin-proof-title" onClick={(event) => event.stopPropagation()}>
            <div><h2 id="admin-proof-title">Detail Bukti Transfer</h2><button type="button" aria-label="Tutup" onClick={() => setSelectedProof(null)}>×</button></div>
            <article><strong>{selectedProof.name}</strong><span>{selectedProof.gift}</span><small>Status: {selectedProof.proof}</small></article>
            <p>File bukti transfer ditampilkan sebagai contoh; belum ada file yang tersimpan di server.</p>
            <footer><button type="button" onClick={() => setSelectedProof(null)}>Tutup</button><button type="button" className="admin-prototype__button--primary" onClick={() => verifyProof(selectedProof)}>Setujui &amp; Verifikasi</button></footer>
          </section>
        </div>
      ) : null}
    </div>
  );
}
