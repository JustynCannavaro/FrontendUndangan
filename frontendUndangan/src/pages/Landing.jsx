import { Link } from "react-router-dom";
import { CloudDivider, Lantern, Peony, Seal } from "../components/Decor";

const FEATURES = [
  ["囍", "Undangan milik sendiri", "Setiap pasangan punya alamat undangan unik, misalnya /han-jen. Satu platform, banyak acara, data terpisah."],
  ["柬", "RSVP tanpa akun", "Tamu cukup membuka tautan dan mengonfirmasi kehadiran. Rekap dan ekspor CSV tersedia untuk admin."],
  ["语", "Buku tamu termoderasi", "Ucapan tampil setelah disetujui. Admin dapat menyetujui, menolak, atau menghapus dengan jejak audit."],
  ["影", "Galeri kenangan tamu", "Tamu mengirim foto atau video dengan kode acara. Semua tersimpan privat dan menunggu persetujuan."],
  ["金", "Angpao digital", "Tampilkan rekening bank atau e-wallet, catat hadiah fisik, dan verifikasi transfer secara manual."],
  ["锁", "Kode akses & privasi", "Kode disimpan sebagai hash, sesi tamu berbatas waktu, dan media hanya bisa diakses pihak berwenang."],
];

const PACKAGES = [
  {
    name: "Silver",
    price: "Rp 199rb",
    tag: "Untuk acara intim",
    items: ["1 undangan", "RSVP & buku tamu", "Galeri 2 GB", "Kode akses tamu"],
  },
  {
    name: "Gold",
    price: "Rp 349rb",
    tag: "Paling banyak dipilih",
    featured: true,
    items: ["1 undangan", "RSVP, buku tamu, angpao", "Galeri 10 GB", "Moderasi media", "Domain kustom"],
  },
  {
    name: "Platinum",
    price: "Rp 599rb",
    tag: "Untuk keluarga besar",
    items: ["3 undangan", "Semua fitur Gold", "Galeri 30 GB", "Prioritas dukungan", "Laporan lengkap"],
  },
];

const FAQ = [
  ["Apakah tamu harus membuat akun?", "Tidak. Tamu membuka tautan undangan langsung. Untuk galeri kenangan, tamu cukup memasukkan satu kode acara yang berlaku selama sesi."],
  ["Apakah foto langsung tampil di galeri?", "Tidak. Semua kiriman berstatus menunggu moderasi. Admin memeriksa lalu menentukan status dan visibilitasnya."],
  ["Bisakah kode akses diganti?", "Bisa. Admin dapat membuat kode baru kapan saja. Kode lama tidak dapat ditampilkan lagi karena disimpan sebagai hash."],
  ["Apakah data angpao terlihat publik?", "Hanya informasi rekening yang sengaja diaktifkan pasangan. Catatan nominal dan verifikasi hanya dapat diakses admin."],
  ["Apakah bisa memakai domain sendiri?", "Bisa pada paket Gold ke atas. Konfigurasi domain dilakukan saat pemasangan."],
];

export default function Landing() {
  return (
    <div className="site">
      <header className="site-nav">
        <Link to="/" className="site-nav__brand">
          <span className="site-nav__mark">囍</span>
          <span>
            Wedding <b>Memories</b>
          </span>
        </Link>
        <nav>
          <a href="#fitur">Fitur</a>
          <a href="#paket">Paket</a>
          <a href="#demo">Demo</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="site-nav__actions">
          <Link to="/admin/login" className="btn btn--ghost btn--sm">
            Masuk admin
          </Link>
          <Link to="/han-jen" className="btn btn--primary btn--sm">
            Lihat undangan
          </Link>
        </div>
      </header>

      <section className="site-hero">
        <div className="site-hero__glow" aria-hidden="true" />
        <Lantern className="site-hero__lantern site-hero__lantern--1" scale={0.9} />
        <Lantern className="site-hero__lantern site-hero__lantern--2" scale={0.65} delay={1.2} />
        <div className="site-hero__copy">
          <p className="kicker">Undangan pernikahan digital · 婚礼请柬</p>
          <h1>
            Undangan yang <em>berkesan</em>,<br />
            kenangan yang <em>tersimpan</em>.
          </h1>
          <p className="site-hero__lead">
            Satu platform untuk undangan, RSVP, buku tamu, galeri foto tamu, dan angpao
            digital — dengan nuansa klasik Tionghoa yang hangat.
          </p>
          <div className="site-hero__cta">
            <Link to="/han-jen" className="btn btn--primary">
              Lihat demo undangan
            </Link>
            <Link to="/admin/login" className="btn btn--ghost">
              Coba dashboard
            </Link>
          </div>
          <p className="site-hero__note">
            Demo tamu: kode <code>LOVE2027</code> · Admin: <code>admin@undangan.test</code> / <code>password</code>
          </p>
        </div>

        <div className="site-hero__art" aria-hidden="true">
          <div className="site-hero__card">
            <div className="site-hero__card-inner">
              <Seal />
              <p>The Wedding of</p>
              <h2>Han <span>&</span> Jen</h2>
              <p className="site-hero__card-date">08 · 06 · 2027</p>
              <div className="site-hero__card-rule" />
              <p className="site-hero__card-small">Grand Ballroom · Jakarta</p>
            </div>
            <Peony className="site-hero__peony" />
          </div>
          <div className="site-hero__float site-hero__float--1">
            <strong>+128</strong>
            <span>ucapan tamu</span>
          </div>
          <div className="site-hero__float site-hero__float--2">
            <strong>86</strong>
            <span>tamu hadir</span>
          </div>
        </div>
      </section>

      <div className="site-marquee">
        <div className="site-marquee__inner">
          <CloudDivider />
          <p>“Kasih itu sabar, kasih itu murah hati.”</p>
          <CloudDivider />
        </div>
      </div>

      <section className="site-section" id="fitur">
        <div className="site-section__head">
          <p className="kicker">Fitur</p>
          <h2>Semua yang dibutuhkan, dalam satu undangan</h2>
          <p>
            Dirancang untuk pasangan yang ingin acara berjalan rapi tanpa repot mengurus
            banyak aplikasi.
          </p>
        </div>
        <div className="feature-grid">
          {FEATURES.map(([glyph, title, body]) => (
            <article className="feature" key={title}>
              <span className="feature__glyph">{glyph}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-demo" id="demo">
        <div className="site-demo__panel">
          <p className="kicker">Demo langsung</p>
          <h2>Lihat undangan Han & Jen</h2>
          <p>
            Nuansa maroon tua, emas, lampion, dan motif awan. Coba RSVP, kirim ucapan,
            buka galeri dengan kode tamu, dan jelajahi dashboard admin.
          </p>
          <div className="site-demo__actions">
            <Link to="/han-jen" className="btn btn--gold">
              Buka undangan demo
            </Link>
            <Link to="/han-jen?to=Keluarga%20Wijaya" className="btn btn--outline-light">
              Contoh dengan nama tamu
            </Link>
          </div>
          <ul className="site-demo__facts">
            <li><strong>1</strong> undangan multi-tenant</li>
            <li><strong>6</strong> modul tamu & admin</li>
            <li><strong>100%</strong> data privat</li>
          </ul>
        </div>
        <div className="site-demo__art" aria-hidden="true">
          <span className="site-demo__ring" />
          <span className="site-demo__seal">囍</span>
          <Lantern className="site-demo__lantern" scale={0.8} />
        </div>
      </section>

      <section className="site-section site-section--tint" id="paket">
        <div className="site-section__head">
          <p className="kicker">Paket</p>
          <h2>Harga sederhana, tanpa kejutan</h2>
          <p>Semua paket termasuk undangan responsif, RSVP, dan buku tamu termoderasi.</p>
        </div>
        <div className="pricing">
          {PACKAGES.map((p) => (
            <article className={`price-card ${p.featured ? "is-featured" : ""}`} key={p.name}>
              {p.featured ? <span className="price-card__ribbon">Favorit</span> : null}
              <p className="price-card__tag">{p.tag}</p>
              <h3>{p.name}</h3>
              <p className="price-card__price">
                {p.price} <span>/ acara</span>
              </p>
              <ul>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to="/admin/login" className={`btn ${p.featured ? "btn--primary" : "btn--ghost"}`}>
                Mulai sekarang
              </Link>
            </article>
          ))}
        </div>
        <p className="pricing__note">
          Harga ilustrasi untuk demo. Pembayaran dan aktivasi paket belum terhubung ke
          payment gateway.
        </p>
      </section>

      <section className="site-steps">
        <div className="site-section__head">
          <p className="kicker">Cara kerja</p>
          <h2>Tiga langkah menuju hari bahagia</h2>
        </div>
        <ol className="steps">
          <li>
            <span>01</span>
            <h3>Buat acara</h3>
            <p>Isi data pasangan, tanggal, venue, dan aktifkan fitur yang diinginkan.</p>
          </li>
          <li>
            <span>02</span>
            <h3>Bagikan tautan</h3>
            <p>Kirim alamat undangan dan kode acara kepada tamu melalui WhatsApp.</p>
          </li>
          <li>
            <span>03</span>
            <h3>Kelola & nikmati</h3>
            <p>Pantau RSVP, setujui ucapan dan kenangan, catat angpao dari dashboard.</p>
          </li>
        </ol>
      </section>

      <section className="site-section site-section--tint" id="faq">
        <div className="site-section__head">
          <p className="kicker">FAQ</p>
          <h2>Pertanyaan yang sering diajukan</h2>
        </div>
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="site-cta">
        <Seal />
        <h2>Siap membuat undangan Anda?</h2>
        <p>Mulai dari dashboard, atau lihat demo untuk merasakan pengalamannya.</p>
        <div className="site-cta__actions">
          <Link to="/admin/login" className="btn btn--primary">
            Masuk dashboard
          </Link>
          <Link to="/han-jen" className="btn btn--ghost">
            Lihat demo
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__brand">
          <span className="site-footer__mark">囍</span>
          <div>
            <strong>Wedding Memories</strong>
            <p>Undangan pernikahan digital bernuansa Tionghoa.</p>
          </div>
        </div>
        <div className="site-footer__links">
          <a href="#fitur">Fitur</a>
          <a href="#paket">Paket</a>
          <a href="#faq">FAQ</a>
          <Link to="/admin/login">Admin</Link>
        </div>
        <p className="site-footer__copy">
          © {new Date().getFullYear()} Wedding Memories · Demo lokal. Dibangun dengan React
          &amp; Laravel.
        </p>
      </footer>
    </div>
  );
}
