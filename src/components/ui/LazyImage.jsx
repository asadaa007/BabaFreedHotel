import { useState } from "react";

export default function LazyImage({ src, alt, className = "", imgClassName = "" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className={`absolute inset-0 bg-gradient-to-br from-maroon/10 to-gold/10 transition-opacity duration-700 ${
          loaded ? "opacity-0" : "animate-pulse opacity-100"
        }`}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ${
          loaded ? "scale-100 blur-0 opacity-100" : "scale-105 blur-md opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
