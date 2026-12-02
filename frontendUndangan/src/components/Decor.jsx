export function Seal({ className = "", char = "囍" }) {
  return (
    <span className={`seal ${className}`} aria-hidden="true">
      <span className="seal__inner">{char}</span>
    </span>
  );
}

export function Lantern({ className = "", delay = 0, scale = 1, tone = "red" }) {
  return (
    <span
      className={`lantern lantern--${tone} ${className}`}
      style={{ "--delay": `${delay}s`, "--scale": scale }}
      aria-hidden="true"
    >
      <span className="lantern__cord" />
      <span className="lantern__cap" />
      <span className="lantern__body">
        <span className="lantern__rib lantern__rib--1" />
        <span className="lantern__rib lantern__rib--2" />
        <span className="lantern__rib lantern__rib--3" />
        <span className="lantern__glyph">福</span>
      </span>
      <span className="lantern__cap lantern__cap--bottom" />
      <span className="lantern__tassel" />
    </span>
  );
}

export function CloudDivider({ className = "" }) {
  return (
    <svg
      className={`cloud-divider ${className}`}
      viewBox="0 0 640 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 26h150c10 0 14-6 22-6s12 6 22 6h44c9 0 13-7 22-7s13 7 22 7h44c9 0 13-7 22-7s13 7 22 7h44c9 0 13-7 22-7s13 7 22 7h44c10 0 14-6 22-6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity=".55"
      />
      <circle cx="320" cy="20" r="9" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M316 20c2-4 6-4 8 0-2 4-6 4-8 0Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path d="M320 6v5M320 29v5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function Peony({ className = "" }) {
  return (
    <svg className={`peony ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="60"
          cy="34"
          rx="13"
          ry="26"
          transform={`rotate(${deg} 60 60)`}
          fill="currentColor"
          opacity=".22"
        />
      ))}
      <circle cx="60" cy="60" r="14" fill="currentColor" opacity=".35" />
      <circle cx="60" cy="60" r="5" fill="currentColor" opacity=".7" />
    </svg>
  );
}

export function SectionTitle({ kicker, title, subtitle, light = false, center = true }) {
  return (
    <div className={`section-title ${center ? "is-center" : ""} ${light ? "is-light" : ""}`}>
      {kicker ? <p className="section-title__kicker">{kicker}</p> : null}
      <h2 className="section-title__title">{title}</h2>
      <CloudDivider className="section-title__divider" />
      {subtitle ? <p className="section-title__subtitle">{subtitle}</p> : null}
    </div>
  );
}

export function Monogram({ name = "", size = "lg" }) {
  const letter = (name || "?").trim().charAt(0).toUpperCase();
  return (
    <span className={`monogram monogram--${size}`} aria-hidden="true">
      <span>{letter}</span>
    </span>
  );
}
