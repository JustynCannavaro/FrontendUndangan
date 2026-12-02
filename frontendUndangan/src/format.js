export function formatDate(value, opts = {}) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...opts,
  }).format(d);
}

export function formatTime(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function formatDateTime(value) {
  if (!value) return "—";
  const time = formatTime(value);
  return time ? `${formatDate(value, { weekday: undefined })}, ${time}` : formatDate(value);
}

export function dayMonth(value) {
  if (!value) return { day: "—", month: "—", year: "—" };
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return { day: "—", month: "—", year: "—" };
  return {
    day: new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(d),
    month: new Intl.DateTimeFormat("id-ID", { month: "long" }).format(d),
    year: new Intl.DateTimeFormat("id-ID", { year: "numeric" }).format(d),
  };
}

export function bytes(n) {
  if (!n) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(units.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
  return `${(n / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function rupiah(n) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));
}
