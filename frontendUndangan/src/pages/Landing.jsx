import { Link } from "react-router-dom";
import { CloudDivider, Lantern, Peony, Seal } from "../components/Decor";

const FEATURES = [
  ["囍", "Subfolder pribadi", "Setiap pasangan memiliki URL khusus seperti /han-jen. Tamu langsung masuk ke acara tanpa akun."],
  ["影", "Wedding Memories", "Tamu mengirim foto dan video dengan kode acara. Kiriman menunggu moderasi sebelum tampil di album."],
  ["金", "Angpao digital", "Info rekening dan QRIS bisa diaktifkan sesuai kebutuhan, dengan kontrol privasi dan verifikasi."],
  ["柬", "RSVP & buku tamu", "Kelola konfirmasi kehadiran, ucapan, panduan busana, dan tautan Google Maps dalam satu tempat."],
];

const PACKAGES = [
  {
    name: "Starter",
    price: "Rp 249.000",
    tag: "Untuk kebutuhan inti",
    items: ["1 tema pilihan siap pakai", "Info acara, peta & dresscode", "RSVP & buku tamu digital", "Masa aktif 6 bulan"],
  },
  {
    name: "Signature",
    price: "Rp 499.000",
    tag: "Terpopuler",
    featured: true,
    items: ["Semua fitur Starter", "Kamera tamu Wedding Memories 10 GB", "Moderasi galeri & kode akses", "Angpao digital + kontrol privasi"],
  },
  {
    name: "Royal Custom",
    price: "Rp 899.000",
    tag: "Desain khusus pasangan",
    items: ["Semua fitur Signature", "Desain kustom khusus pasangan", "Penyimpanan Wedding Memories 30 GB", "Ekspor catatan angpao & buku tamu"],
  },
];

const FAQ = [
  ["Apakah tamu harus membuat akun untuk membuka undangan?", "Tidak. Tamu cukup membuka tautan undangan acara. Khusus area kamera Wedding Memories, tamu memasukkan kode acara satu kali selama sesi berlangsung."],
  ["Apakah foto dari kamera tamu langsung tampil di galeri?", "Tidak langsung tampil. Semua foto dan video menunggu moderasi agar pasangan dapat meninjau dan menyetujuinya terlebih dahulu."],
  ["Bisakah info angpao digital disembunyikan atau diatur privasinya?", "Bisa. Pasangan dapat mengaktifkan atau menonaktifkan bagian angpao digital dari dashboard admin."],
  ["Apakah undangan pelanggan tampil di katalog publik?", "Tidak. Halaman ini hanya menampilkan contoh tema. Tautan undangan pelanggan dibagikan langsung kepada pasangan dan tamunya."],
  ["Apakah setiap pelanggan mendapat dashboard sendiri?", "Bisa. Setiap pelanggan perlu akun admin tersendiri, dan server harus memeriksa hak aksesnya pada setiap permintaan data."],
];

const DEMOS = [
  {
    name: "Undangan Han & Jen",
    slug: "weddingmemories.id/han-jen",
    description: "Tema Imperial Crimson & Gold dengan info acara, lokasi Gedung PGSD Bukittinggi, Wedding Memories, angpao digital, dan buku tamu.",
    label: "Demo interaktif",
    demo: true,
  },
  {
    name: "Minimalist Ivory",
    slug: "Contoh tema",
    description: "Tata letak editorial bernuansa gading dan sage untuk resepsi taman atau perayaan modern yang intim.",
    label: "Tema contoh",
  },
  {
    name: "Javanese Royal",
    slug: "Contoh tema",
    description: "Sentuhan hijau zamrud dan aksen emas untuk acara adat Jawa, Sunda, atau resepsi malam.",
    label: "Tema contoh",
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Landing() {
  return (
    <div className="site">
      <header className="site-nav">
        <Link to="/" className="site-nav__brand">
          <span className="site-nav__mark">囍</span>
          <span>
            WeddingMemories.id
          </span>
        </Link>
        <nav>
          <a href="#fitur">Fitur</a>
          <a href="#demo">Demo Undangan</a>
          <a href="#paket">Paket Harga</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="site-nav__actions">
          <Link to="/admin/login" className="btn btn--ghost btn--sm">
            Masuk admin
          </Link>
          <Link to="/demo/han-jen" className="btn btn--primary btn--sm">Lihat undangan</Link>
        </div>
      </header>

      <section className="site-hero">
        <div className="site-hero__glow" aria-hidden="true" />
        <Lantern className="site-hero__lantern site-hero__lantern--1" scale={0.9} />
        <Lantern className="site-hero__lantern site-hero__lantern--2" scale={0.65} delay={1.2} />
        <div className="site-hero__copy">
          <p className="kicker">Platform Undangan Digital Multi-Acara</p>
          <h1>
            Satu platform induk untuk <em>undangan</em> &amp; memori pernikahan.
          </h1>
          <p className="site-hero__lead">
            Setiap pasangan mendapatkan tautan undangan pribadi seperti{" "}
            <code>weddingmemories.id/han-jen</code>. Tamu cukup membuka link tanpa login
            untuk melihat jadwal, lokasi, dresscode, mengirim angpao, dan mengabadikan
            momen lewat kamera tamu.
          </p>
          <div className="site-hero__cta">
            <Link to="/demo/han-jen" className="btn btn--primary">Lihat undangan</Link>
            <a href="#paket" className="btn btn--ghost">Lihat paket harga</a>
          </div>
          <div className="site-hero__stats">
            <div><strong>Pribadi</strong><span>Link tiap pasangan</span></div>
            <div><strong>Instan</strong><span>Tamu tanpa akun</span></div>
            <div><strong>Kurasi</strong><span>Galeri lebih aman</span></div>
          </div>
        </div>

        <div className="site-hero__art" aria-hidden="true">
          <div className="site-hero__card">
            <div className="site-hero__card-inner">
              <Seal />
              <p>The Wedding of</p>
              <h2>Han <span>&</span> Jen</h2>
              <p className="site-hero__card-date">08 · 06 · 2024</p>
              <div className="site-hero__card-rule" />
              <p className="site-hero__card-small">Gedung PGSD · Bukittinggi</p>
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

      <section className="site-section site-section--tint" id="demo">
        <div className="site-section__head">
          <p className="kicker">Demo undangan</p>
          <h2>Contoh tema &amp; demo undangan</h2>
          <p>
            Coba demo Han &amp; Jen untuk melihat pengalaman undangan lengkap. Undangan
            pelanggan tidak ditampilkan dalam katalog publik; setiap pasangan membagikan
            tautannya sendiri.
          </p>
        </div>
        <div className="demo-catalog">
          {DEMOS.map((item) => (
            <article className={`demo-card ${item.demo ? "demo-card--featured" : ""}`} key={item.name}>
              <div className={`demo-card__cover ${item.demo ? "demo-card__cover--crimson" : ""}`}>
                <span>{item.demo ? "囍" : "婚"}</span>
                <small>{item.label}</small>
              </div>
              <div className="demo-card__body">
                <h3>{item.name}</h3>
                <p className="demo-card__slug">{item.slug}</p>
                <p>{item.description}</p>
              </div>
              <div className="demo-card__actions">
                {item.demo ? (
                  <Link to="/demo/han-jen" className="btn btn--primary btn--wide">Buka demo Han &amp; Jen</Link>
                ) : (
                  <a href="#paket" className="btn btn--ghost btn--wide">Lihat paket tema</a>
                )}
              </div>
            </article>
          ))}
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
              <a href="#demo" className={`btn ${p.featured ? "btn--primary" : "btn--ghost"}`}>
                Lihat contoh undangan
              </a>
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
        <p>Lihat demo terlebih dahulu, atau masuk ke dashboard admin yang diberikan khusus untuk acara Anda.</p>
        <div className="site-cta__actions">
          <Link to="/admin/login" className="btn btn--primary">
            Masuk admin
          </Link>
          <Link to="/demo/han-jen" className="btn btn--ghost">Lihat undangan</Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__brand">
          <span className="site-footer__mark">囍</span>
          <div>
            <strong>WeddingMemories.id</strong>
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
          © {CURRENT_YEAR} WeddingMemories.id — Platform Undangan Pernikahan Multi-Tenant.
        </p>
      </footer>
    </div>
  );
}
