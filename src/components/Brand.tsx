import { useState } from "react";

export default function Brand() {
  const [logoAvailable, setLogoAvailable] = useState(true);

  return (
    <a
      href="/"
      className="inline-flex items-center gap-2"
      aria-label="CostaPresión Málaga, inicio"
    >
      {logoAvailable && (
        <img
          src="/favicon.svg"
          alt=""
          className="h-10 w-auto max-w-28 object-contain sm:h-11 sm:max-w-36"
          onError={() => setLogoAvailable(false)}
        />
      )}
      
      <span className="text-base font-extrabold tracking-tight sm:text-2xl">
        <span className="text-brand-navy">COSTA</span>
        <span className="text-brand-sky">PRESIÓN</span>
        <span className="text-brand-navy">MÁLAGA</span>
      </span>
    </a>
  );
}
