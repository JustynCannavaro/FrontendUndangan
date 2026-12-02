import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./prototypes.css";

const GALLERY = [
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrBI6EZe03OUpRqEjXIrwLDLfzaSi0ltksqniKP5iKlA57Gh-AEVG34wvz-ZxmkWrsXTggWQQbH6t4EWLbyIi7GyLNele-te7Nmq5jKUzfwwcdkBceBrtAuBPIX60s6atQH0aArli6XHPp0rR3_Fo8fmed9wUTzWtgiRILpJGiDoxhCOg_vfpng6b8ijl73RZBAW7_v2dknnBvHQu-Z6MFCW-aZe3ceneExRXxQPbej_P1pmQInjk-DAVnNh",
    alt: "Momen pre-wedding Han dan Jen di taman",
  },
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrCVQvo4wVtyTWfV8umnzcWmD-I3PtrX6UZGCQazi-KaXr64b-mmtRb1hCsGl-cSn5j30Ro2Og4fxXKaYb8aOE1kfwZBrlxWvTKItWjzK8y-iUaE8PYVHppNi9TAqquQId7DIVI_qTM5882l4gCkFyv3MXqKaFvfeDFDjg8imaazbSO3fH6RCTEvu9wJrKT7F5duo9QRMhD1Y7mihyMpfng1Fvl9TTcRzy03rBZuQsYwo7Bt4LPw0Thu1lFSmw",
    alt: "Potret studio formal Han dan Jen",
  },
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrD75woexNEi10XR7mW2FigbylbcmDnBxs-yKW95T3bU_LVVJ3YyBrolsoYDaraZjOq52XMdPZpHFlRI0shAkIJX-t3KLkm7rrzBs6xFAixItwFjLj82yDeoZdben2QQJFp2KeKmLZ2CSevQCuePGX3mCqVj44nbHYFbNwHolzBk07RD_9ZyHdrX5B0GtTpHAa4SnZj0GNW-WLAeVDCTzoNZ0qDBKm4UUmn6zGrqaWPyY8DpHStgA15jNingrw",
    alt: "Han dan Jen di bawah lampion merah",
  },
];

const INITIAL_WISHES = [
  {
    name: "Kevin & Claudia",
    attendance: "Hadir",
    message: "Selamat menempuh hidup baru Han & Jen! Semoga selalu berbahagia sampai tua.",
  },
  {
    name: "dr. Rina Susanti",
    attendance: "Hadir",
    message: "Turut berbahagia untuk keluarga besar di Bukittinggi. Sampai jumpa di Gedung PGSD!",
  },
];

const NAV_ITEMS = [
  ["opening", "Opening", "⌂"],
  ["mempelai", "Mempelai", "♡"],
  ["acara", "Acara", "▦"],
  ["album", "Album", "▧"],
  ["angpao", "Angpao", "♧"],
  ["ucapan", "Ucapan", "☏"],
];

export default function HanJenInvitation() {
  const [searchParams] = useSearchParams();
  const [albumTab, setAlbumTab] = useState("galeri");
  const [cameraStarted, setCameraStarted] = useState(false);
  const [angpaoOpen, setAngpaoOpen] = useState(false);
  const [wishEntries, setWishEntries] = useState(INITIAL_WISHES);
  const [wishNotice, setWishNotice] = useState("");
  const [giftNotice, setGiftNotice] = useState("");
  const [proofName, setProofName] = useState("");
  const guestName = searchParams.get("to") || searchParams.get("kepada") || "";

  useEffect(() => {
    document.title = "The Wedding of Han & Jen — WeddingMemories.id";
  }, []);

  function submitWish(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setWishEntries((entries) => [
      {
        name: formData.get("guestName").trim(),
        attendance: formData.get("attendance"),
        message: formData.get("message").trim(),
      },
      ...entries,
    ]);
    event.currentTarget.reset();
    setWishNotice("Ucapan ditambahkan untuk pratinjau ini saja. Data belum dikirim ke server.");
  }

  function submitGift(event) {
    event.preventDefault();
    setGiftNotice("Ini hanya pratinjau formulir. Data dan bukti transfer belum dikirim.");
  }

  return (
    <div className="hj-page">
      <div className="hj-topbar">
        <Link to="/" className="hj-back-link">← <span>Website Induk</span></Link>
        <span className="hj-address">weddingmemories.id/han-jen</span>
      </div>

      <header className="hj-header">
        <Link to="/" className="hj-brand"><span>囍</span> WeddingMemories.id</Link>
        <nav aria-label="Navigasi undangan">
          {NAV_ITEMS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="hj-header__guest" href="#ucapan">RSVP &amp; Ucapan</a>
      </header>

      <main>
        <section className="hj-hero" id="opening">
          <div className="hj-hero__copy">
            <p className="hj-eyebrow">The Wedding of</p>
            <h1>HAN <span>&amp;</span> JEN</h1>
            <div className="hj-ornament" aria-hidden="true">囍</div>
            <p className="hj-hero__date">Sabtu, 8 Juni 2024 <span>•</span> Bukittinggi</p>
            <p className="hj-hero__to">
              Kepada Yth. Bapak/Ibu/Saudara/i
              <strong>{guestName || "Tamu Undangan Terhormat"}</strong>
            </p>
            <a href="#mempelai" className="hj-button hj-button--gold">Buka Undangan <span>↓</span></a>
          </div>
          <div className="hj-hero__image">
            <img src={GALLERY[0].src} alt="Potret pernikahan Han dan Jen" />
            <span className="hj-hero__image-seal">囍</span>
            <p>Mo Han Cong <i>&amp;</i> Jeany Lydia</p>
          </div>
        </section>

        <section className="hj-countdown" aria-label="Hitung mundur acara">
          <p>Menuju hari bahagia</p>
          <div>
            {[["14", "Hari"], ["08", "Jam"], ["25", "Menit"], ["40", "Detik"]].map(([value, label]) => (
              <article key={label}><strong>{value}</strong><span>{label}</span></article>
            ))}
          </div>
          <small>Pratinjau hitung mundur dari desain undangan</small>
        </section>

        <section className="hj-section hj-couple" id="mempelai">
          <div className="hj-section__heading">
            <p className="hj-eyebrow">Salam Bahagia</p>
            <h2>Kedua Mempelai</h2>
            <p>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri dan memberikan doa restu pada pernikahan kami.</p>
          </div>
          <div className="hj-couple__grid">
            <article className="hj-person">
              <div className="hj-person__monogram">Mo</div>
              <p>Mempelai Pria</p>
              <h3>Mo Han Cong</h3>
              <span>Putra Keenam dari<br />Bapak Cong Sau Phin &amp; Ibu Siau Nyat Jandari</span>
            </article>
            <span className="hj-couple__and">&amp;</span>
            <article className="hj-person">
              <div className="hj-person__monogram">JL</div>
              <p>Mempelai Wanita</p>
              <h3>Jeany Lydia Augusteyn Latunussa, S.H.</h3>
              <span>Putri Pertama dari<br />Bapak Dr. Semy Augusteyn Latunussa, S.H., M.H. &amp; Ibu Christin Dwi Puji, S.E.</span>
            </article>
          </div>
        </section>

        <section className="hj-section hj-event" id="acara">
          <div className="hj-section__heading">
            <p className="hj-eyebrow">Rangkaian Acara</p>
            <h2>Waktu, Lokasi &amp; Dresscode</h2>
          </div>
          <div className="hj-event__grid">
            <article className="hj-info-card hj-info-card--light">
              <p className="hj-card-label">Sabtu, 8 Juni 2024</p>
              <h3>Pemberkatan &amp; Resepsi</h3>
              <p className="hj-info-card__time">11.00 – 15.00 WIB</p>
              <hr />
              <h4>Lokasi Tempat: Gedung PGSD Bukittinggi</h4>
              <p>Jl. Batang Masang No. 4A (Belakang Balok), Kec. Aur Birugo Tigo Baleh, Kota Bukittinggi, Sumatera Barat</p>
              <a className="hj-button hj-button--primary" href="https://maps.google.com/?q=Gedung+PGSD+Bukittinggi" target="_blank" rel="noreferrer">Buka Lokasi di Google Maps ↗</a>
            </article>
            <article className="hj-info-card hj-info-card--red">
              <p className="hj-card-label">Panduan Busana Tamu</p>
              <h3>Dresscode: Red, Gold &amp; Ivory Formal</h3>
              <p>Kami mengundang tamu untuk mengenakan busana formal bernuansa Merah Crimson, Emas Sampanye, atau Putih Gading (Cheongsam, Batik, atau Jas).</p>
              <div className="hj-swatches">
                <span><i className="hj-swatch hj-swatch--crimson" />Crimson</span>
                <span><i className="hj-swatch hj-swatch--gold" />Gold</span>
                <span><i className="hj-swatch hj-swatch--ivory" />Ivory</span>
              </div>
            </article>
          </div>
        </section>

        <section className="hj-section hj-gallery" id="album">
          <div className="hj-section__heading">
            <p className="hj-eyebrow">Wedding Memories</p>
            <h2>Album Online</h2>
            <p>Galeri momen terkurasi &amp; kamera kenangan tamu dengan kode acara.</p>
          </div>
          <div className="hj-tabs" role="tablist" aria-label="Mode Album Online">
            <button type="button" role="tab" aria-selected={albumTab === "galeri"} className={albumTab === "galeri" ? "is-active" : ""} onClick={() => setAlbumTab("galeri")}>▧ Galeri</button>
            <button type="button" role="tab" aria-selected={albumTab === "kamera"} className={albumTab === "kamera" ? "is-active" : ""} onClick={() => setAlbumTab("kamera")}>◎ Kamera Tamu</button>
          </div>
          {albumTab === "galeri" ? (
            <div className="hj-gallery__content">
              <div className="hj-gallery__grid">
                {GALLERY.map((image) => <img src={image.src} alt={image.alt} key={image.alt} />)}
              </div>
              <p>Menampilkan 3 foto terkurasi yang telah disetujui pasangan.</p>
            </div>
          ) : (
            <div className="hj-camera">
              <div>
                <p className="hj-eyebrow">Akses Kamera Wedding Memories</p>
                <h3>Kirim momen dari acara</h3>
                <p>Masukkan kode acara dari kartu undangan. Kamera hanya aktif setelah Anda memberi izin browser, dan foto akan ditinjau pasangan sebelum tampil di album.</p>
              </div>
              <label>Kode Acara <input type="text" defaultValue="HANJEN24" /></label>
              <button className="hj-button hj-button--gold" type="button" onClick={() => setCameraStarted(true)}>Mulai Sesi</button>
              {cameraStarted ? <p className="hj-notice">Pratinjau saja: sesi kamera belum terhubung ke server.</p> : null}
            </div>
          )}
        </section>

        <section className="hj-section hj-gift" id="angpao">
          <div className="hj-section__heading">
            <p className="hj-eyebrow">Tanda Kasih</p>
            <h2>Angpao Digital</h2>
            <p>Ketuk amplop angpao untuk mengisi konfirmasi, melihat QR Code, atau informasi rekening.</p>
          </div>
          <button type="button" className={`hj-envelope ${angpaoOpen ? "is-open" : ""}`} aria-expanded={angpaoOpen} onClick={() => setAngpaoOpen((open) => !open)}>
            <span className="hj-envelope__flap"><b>Han &amp; Jen</b><small>Amplop Tanda Kasih Digital</small></span>
            <span className="hj-envelope__seal">囍</span>
            <span className="hj-envelope__prompt">{angpaoOpen ? "Angpao Terbuka" : "Ketuk untuk Membuka Angpao"}</span>
            <small>{angpaoOpen ? "Informasi di bawah ini merupakan contoh pratinjau" : "Buka form RSVP, bukti transfer, QRIS & rekening"}</small>
          </button>
          {angpaoOpen ? (
            <div className="hj-gift__content">
              <form className="hj-form hj-form--light" onSubmit={submitGift}>
                <p className="hj-eyebrow">Konfirmasi Angpao &amp; RSVP</p>
                <h3>Kirim Tanda Kasih</h3>
                <label>Nama Pengirim<input required placeholder="Contoh: Budi Santoso" /></label>
                <div className="hj-form__row">
                  <label>Kehadiran<select defaultValue="Hadir"><option>Hadir</option><option>Berhalangan</option></select></label>
                  <label>Metode<select defaultValue="QRIS"><option>QRIS</option><option>Transfer BCA</option><option>Transfer Mandiri</option></select></label>
                </div>
                <label>Nominal / Pesan Singkat<input placeholder="Contoh: Rp 500.000 — Selamat Han & Jen!" /></label>
                <label className="hj-upload">Upload Bukti Transfer<input type="file" accept="image/*,.pdf" onChange={(event) => setProofName(event.target.files?.[0]?.name || "")} /><small>{proofName || "Format JPG, PNG, atau PDF (maks. 5 MB)"}</small></label>
                <button className="hj-button hj-button--primary" type="submit">Kirim Konfirmasi &amp; Bukti</button>
                {giftNotice ? <p className="hj-notice">{giftNotice}</p> : null}
              </form>
              <div className="hj-gift__details">
                <article className="hj-info-card hj-info-card--light hj-qris">
                  <p className="hj-card-label">QRIS Angpao Digital · Instan</p>
                  <div className="hj-qris__art" aria-label="Ilustrasi QRIS contoh"><span>囍</span></div>
                  <h3>HAN &amp; JEN WEDDING</h3>
                  <p>Scan menggunakan aplikasi mobile banking atau e-wallet (GoPay, OVO, DANA, ShopeePay).</p>
                </article>
                <article className="hj-info-card hj-info-card--light">
                  <p className="hj-card-label">Bank BCA</p><strong className="hj-account">Nomor rekening disamarkan</strong><p>a.n. Mo Han Cong</p>
                </article>
                <article className="hj-info-card hj-info-card--light">
                  <p className="hj-card-label">Bank Mandiri</p><strong className="hj-account">Nomor rekening disamarkan</strong><p>a.n. Jeany Lydia Augusteyn</p>
                </article>
                <p className="hj-notice">Info rekening dan QR pada halaman ini adalah contoh; ganti dengan detail yang sudah mendapat persetujuan pemilik.</p>
              </div>
            </div>
          ) : null}
        </section>

        <section className="hj-section hj-wishes" id="ucapan">
          <div className="hj-section__heading">
            <p className="hj-eyebrow">Konfirmasi &amp; Doa Restu</p>
            <h2>RSVP &amp; Buku Tamu</h2>
          </div>
          <form className="hj-form hj-form--dark" onSubmit={submitWish}>
            <label>Nama Tamu<input name="guestName" required placeholder="Contoh: Hendra Wijaya" /></label>
            <label>Konfirmasi Kehadiran<select name="attendance" defaultValue="Hadir"><option>Hadir</option><option>Berhalangan Hadir</option></select></label>
            <label>Ucapan &amp; Doa Restu<textarea name="message" rows="3" required placeholder="Tuliskan doa terbaik untuk Han & Jen..." /></label>
            <button className="hj-button hj-button--gold" type="submit">Kirim Ucapan &amp; RSVP</button>
            {wishNotice ? <p className="hj-notice">{wishNotice}</p> : null}
          </form>
          <div className="hj-wishes__list">
            {wishEntries.map((wish, index) => (
              <article className="hj-wish" key={`${wish.name}-${index}`}>
                <div><strong>{wish.name}</strong><span>{wish.attendance}</span></div>
                <p>{wish.message}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="hj-footer">
        <span className="hj-footer__seal">囍</span>
        <p>Mo Han Cong &amp; Jeany Lydia Augusteyn Latunussa</p>
        <p>Sabtu, 8 Juni 2024 · Bukittinggi</p>
        <p>Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
        <Link to="/">WeddingMemories.id</Link>
      </footer>

      <nav className="hj-bottom-nav" aria-label="Navigasi cepat undangan">
        {NAV_ITEMS.map(([id, label, icon]) => (
          <a key={id} href={`#${id}`}><span aria-hidden="true">{icon}</span><small>{label}</small></a>
        ))}
      </nav>
    </div>
  );
}
