import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getEvent } from "../api";
import { formatDate, formatTime, dayMonth } from "../format";
import { CloudDivider, Lantern, Monogram, Peony, Seal, SectionTitle } from "../components/Decor";
import Countdown from "../components/Countdown";
import Rsvp from "../components/invitation/Rsvp";
import Guestbook from "../components/invitation/Guestbook";
import Memories from "../components/invitation/Memories";
import Angpao from "../components/invitation/Angpao";

const LINKS = [
  ["mempelai", "Mempelai"],
  ["acara", "Acara"],
  ["rsvp", "RSVP"],
  ["ucapan", "Ucapan"],
  ["kenangan", "Kenangan"],
  ["angpao", "Angpao"],
];

function feature(event, key, fallback = true) {
  const value = event?.settings?.features?.[key];
  return value === undefined || value === null ? fallback : Boolean(value);
}

export default function Invitation() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const guestName = params.get("to") || params.get("kepada") || "";

  useEffect(() => {
    let alive = true;
    setState("loading");
    getEvent(slug)
      .then((res) => {
        if (!alive) return;
        setData(res);
        setState("ready");
        document.title = `${res.event.groom_name} & ${res.event.bride_name} — Undangan Pernikahan`;
      })
      .catch(() => alive && setState("missing"));
    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const event = data?.event;
  const dm = useMemo(() => dayMonth(event?.event_date), [event?.event_date]);

  if (state === "loading") {
    return (
      <div className="inv-loading">
        <Seal />
        <p>Menyiapkan undangan…</p>
      </div>
    );
  }

  if (state === "missing" || !event) {
    return (
      <div className="inv-loading">
        <Seal char="缘" />
        <h1>Undangan tidak ditemukan</h1>
        <p>Periksa kembali tautan yang Anda terima, atau hubungi keluarga mempelai.</p>
        <Link to="/" className="btn btn--primary">
          Kembali ke beranda
        </Link>
      </div>
    );
  }

  return (
    <div className="invitation">
      <header className={`inv-nav ${scrolled ? "is-solid" : ""} ${menu ? "is-open" : ""}`}>
        <Link to="/" className="inv-nav__brand">
          <span className="inv-nav__mark">囍</span>
          <span>Wedding Memories</span>
        </Link>
        <nav className="inv-nav__links">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <button
          className="inv-nav__toggle"
          onClick={() => setMenu((m) => !m)}
          aria-label="Menu"
          aria-expanded={menu}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <section className="inv-hero" id="home">
        <div className="inv-hero__art" aria-hidden="true">
          <div className="inv-hero__ring inv-hero__ring--1" />
          <div className="inv-hero__ring inv-hero__ring--2" />
          <div className="inv-hero__ring inv-hero__ring--3" />
          <span className="inv-hero__watermark">囍</span>
          <Peony className="inv-hero__peony inv-hero__peony--left" />
          <Peony className="inv-hero__peony inv-hero__peony--right" />
          <Lantern className="inv-hero__lantern inv-hero__lantern--1" delay={0} scale={1} />
          <Lantern className="inv-hero__lantern inv-hero__lantern--2" delay={1.4} scale={0.78} />
          <Lantern className="inv-hero__lantern inv-hero__lantern--3" delay={0.7} scale={0.62} />
          <Lantern className="inv-hero__lantern inv-hero__lantern--4" delay={2.1} scale={0.7} />
        </div>

        <div className="inv-hero__frame">
          <div className="inv-hero__frame-inner">
            <Seal className="inv-hero__seal" />
            <p className="inv-hero__eyebrow">The Wedding Celebration of</p>
            <h1 className="inv-hero__names">
              <span>{event.groom_name}</span>
              <em>&</em>
              <span>{event.bride_name}</span>
            </h1>
            <CloudDivider className="inv-hero__divider" />
            <p className="inv-hero__date">
              {formatDate(event.event_date)}
            </p>
            {guestName ? (
              <p className="inv-hero__guest">
                Kepada Bapak/Ibu/Saudara/i
                <strong>{guestName}</strong>
              </p>
            ) : (
              <p className="inv-hero__guest">
                Dengan penuh sukacita kami mengundang Anda
              </p>
            )}
            <a href="#mempelai" className="btn btn--gold">
              Buka Undangan
            </a>
          </div>
        </div>

        <div className="inv-hero__meta">
          <span>{dm.day}</span>
          <span className="inv-hero__meta-line" />
          <span>{dm.month} {dm.year}</span>
        </div>
      </section>

      <main>
        <section className="inv-section inv-section--cream" id="mempelai">
          <div className="container">
            <SectionTitle
              kicker="Dengan penuh sukacita"
              title="Dua hati, satu tujuan"
            />

            {event.quote ? (
              <blockquote className="quote">
                <span className="quote__mark">“</span>
                <p>{event.quote}</p>
                <footer>— Keluarga {event.groom_name} & {event.bride_name}</footer>
              </blockquote>
            ) : null}

            <div className="couple">
              <article className="couple__card">
                <div className="couple__arch">
                  <Monogram name={event.groom_name} />
                  <Peony className="couple__peony" />
                </div>
                <p className="couple__role">The Groom · 新郎</p>
                <h3>{event.groom_full || event.groom_name}</h3>
                {event.groom_parents ? (
                  <p className="couple__parents">{event.groom_parents}</p>
                ) : null}
              </article>

              <span className="couple__amp">&</span>

              <article className="couple__card">
                <div className="couple__arch">
                  <Monogram name={event.bride_name} />
                  <Peony className="couple__peony" />
                </div>
                <p className="couple__role">The Bride · 新娘</p>
                <h3>{event.bride_full || event.bride_name}</h3>
                {event.bride_parents ? (
                  <p className="couple__parents">{event.bride_parents}</p>
                ) : null}
              </article>
            </div>

            {event.story ? (
              <div className="story">
                <p className="kicker">Our Story</p>
                <p>{event.story}</p>
              </div>
            ) : null}

            <div className="inv-stats">
              <div>
                <strong>{data.stats?.rsvp_total ?? 0}</strong>
                <span>tamu akan hadir</span>
              </div>
              <div>
                <strong>{data.stats?.guestbook_total ?? 0}</strong>
                <span>ucapan terkumpul</span>
              </div>
            </div>
          </div>
        </section>

        <section className="inv-section inv-section--maroon" id="acara">
          <div className="inv-section__pattern" aria-hidden="true" />
          <div className="container">
            <SectionTitle
              kicker="Save the date"
              title="Rangkaian acara"
              light
            />
            <Countdown date={event.event_date} light />

            <div className="events">
              {event.ceremony?.title || event.ceremony?.place ? (
                <article className="event-card">
                  <span className="event-card__tag">Upacara</span>
                  <h3>{event.ceremony.title || "Upacara Pernikahan"}</h3>
                  <p className="event-card__date">
                    {formatDate(event.ceremony.at || event.event_date, { weekday: "long" })}
                  </p>
                  <p className="event-card__time">
                    {formatTime(event.ceremony.at) || formatTime(event.event_date) || "—"}
                  </p>
                  {event.ceremony.place ? <p className="event-card__place">{event.ceremony.place}</p> : null}
                </article>
              ) : null}

              {event.reception?.title || event.reception?.place ? (
                <article className="event-card">
                  <span className="event-card__tag">Resepsi</span>
                  <h3>{event.reception.title || "Resepsi Pernikahan"}</h3>
                  <p className="event-card__date">
                    {formatDate(event.reception.at || event.event_date, { weekday: "long" })}
                  </p>
                  <p className="event-card__time">
                    {formatTime(event.reception.at) || formatTime(event.event_date) || "—"}
                  </p>
                  {event.reception.place ? <p className="event-card__place">{event.reception.place}</p> : null}
                </article>
              ) : null}
            </div>

            {event.venue_address ? (
              <div className="venue">
                <p className="venue__label">Lokasi</p>
                <p>{event.venue_address}</p>
                {event.maps_url ? (
                  <a className="btn btn--gold" href={event.maps_url} target="_blank" rel="noreferrer">
                    Lihat peta
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>

        {feature(event, "rsvp") ? (
          <section className="inv-section inv-section--cream" id="rsvp">
            <div className="container container--narrow">
              <SectionTitle
                kicker="RSVP"
                title="Konfirmasi kehadiran"
                subtitle="Mohon konfirmasi sebelum hari acara agar kami dapat mempersiapkan tempat terbaik untuk Anda."
              />
              <Rsvp slug={slug} enabled={feature(event, "rsvp")} />
            </div>
          </section>
        ) : null}

        {feature(event, "guestbook") ? (
          <section className="inv-section inv-section--soft" id="ucapan">
            <div className="container">
              <SectionTitle
                kicker="Buku tamu"
                title="Ucapan & doa"
                subtitle="Tinggalkan pesan hangat yang akan kami baca dan simpan selamanya."
              />
              <Guestbook
                slug={slug}
                initialEntries={data.guestbook || []}
                enabled={feature(event, "guestbook")}
                publicList={feature(event, "guestbook")}
              />
            </div>
          </section>
        ) : null}

        {feature(event, "gallery") ? (
          <section className="inv-section inv-section--cream" id="kenangan">
            <div className="container">
              <SectionTitle
                kicker="Wedding Memories"
                title="Kenangan dari Anda"
                subtitle="Foto dan video dari para tamu, terkumpul dalam satu galeri privat."
              />
              <Memories slug={slug} enabled={feature(event, "gallery")} />
            </div>
          </section>
        ) : null}

        {feature(event, "angpao") ? (
          <section className="inv-section inv-section--soft" id="angpao">
            <div className="container container--narrow">
              <SectionTitle
                kicker="Wedding gift"
                title="Angpao digital"
                subtitle="Tanpa mengurangi rasa hormat, bagi Anda yang ingin berbagi kebahagiaan."
              />
              <Angpao infos={event.gift_infos || []} enabled={feature(event, "angpao")} />
            </div>
          </section>
        ) : null}
      </main>

      <footer className="inv-footer">
        <Seal />
        <p className="inv-footer__names">
          {event.groom_name} & {event.bride_name}
        </p>
        <p className="inv-footer__date">{formatDate(event.event_date)}</p>
        <p className="inv-footer__thanks">
          Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i
          berkenan hadir dan memberikan doa restu.
        </p>
        <CloudDivider className="inv-footer__divider" />
        <p className="inv-footer__brand">
          Dibuat dengan <span>♥</span> di <Link to="/">Wedding Memories</Link>
        </p>
        <Link className="inv-footer__admin" to="/admin/login">
          Admin
        </Link>
      </footer>
    </div>
  );
}
