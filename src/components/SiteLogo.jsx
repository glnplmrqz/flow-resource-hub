import { useMemo, useState } from 'react';

export default function SiteLogo({ name, domain }) {
  const [failed, setFailed] = useState(false);

  const initials = useMemo(() => {
    const words = name.trim().split(/\s+/);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  }, [name]);

  return (
    <div className="fh-favicon-box" aria-hidden="true">
      {!failed ? (
        <img
          src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`}
          alt=""
          width="24"
          height="24"
          loading="lazy"
          onError={() => setFailed(true)}
          className="fh-site-logo"
        />
      ) : (
        <span className="fh-monogram">{initials}</span>
      )}
    </div>
  );
}
