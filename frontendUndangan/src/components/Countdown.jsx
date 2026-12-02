import { useEffect, useMemo, useState } from "react";

function diff(target) {
  const now = Date.now();
  const ms = Math.max(0, target - now);
  return {
    done: ms === 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms % 86_400_000) / 3_600_000),
    minutes: Math.floor((ms % 3_600_000) / 60_000),
    seconds: Math.floor((ms % 60_000) / 1000),
  };
}

export default function Countdown({ date, light = false }) {
  const target = useMemo(() => new Date(date).getTime(), [date]);
  const [left, setLeft] = useState(() => diff(target));

  useEffect(() => {
    setLeft(diff(target));
    const id = setInterval(() => setLeft(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    ["Hari", left.days],
    ["Jam", left.hours],
    ["Menit", left.minutes],
    ["Detik", left.seconds],
  ];

  if (left.done) {
    return <p className={`countdown-done ${light ? "is-light" : ""}`}>Hari bahagia telah tiba</p>;
  }

  return (
    <div className={`countdown ${light ? "is-light" : ""}`}>
      {items.map(([label, value]) => (
        <div className="countdown__cell" key={label}>
          <span className="countdown__value">{String(value).padStart(2, "0")}</span>
          <span className="countdown__label">{label}</span>
        </div>
      ))}
    </div>
  );
}
