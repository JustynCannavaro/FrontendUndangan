import { useEffect, useState } from "react";
import { api } from "../../api";

export default function AuthMedia({ path, type = "photo", className = "", alt = "" }) {
  const [url, setUrl] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    let objectUrl = null;
    setUrl(null);
    setFailed(false);

    api(path, { raw: true })
      .then((res) => res.blob())
      .then((blob) => {
        if (!alive) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => alive && setFailed(true));

    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [path]);

  if (failed) {
    return <div className={`auth-media auth-media--failed ${className}`}>Gagal memuat</div>;
  }

  if (!url) {
    return <div className={`auth-media auth-media--loading ${className}`}>Memuat…</div>;
  }

  if (type === "video") {
    return <video src={url} className={className} controls playsInline preload="metadata" />;
  }

  return <img src={url} alt={alt} className={className} loading="lazy" />;
}
