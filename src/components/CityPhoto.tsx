import { useEffect, useRef, useState } from 'react';
import { Camera, Compass } from 'lucide-react';
import { CITY_PHOTOS } from '../data/cityImages';
import type { City, Language } from '../types/atlas';

interface CityPhotoProps {
  city: City;
  lang: Language;
  variant?: 'hero' | 'card' | 'thumb';
  className?: string;
  showCredit?: boolean;
}

export function CityPhoto({
  city,
  lang,
  variant = 'hero',
  className = '',
  showCredit = false,
}: CityPhotoProps) {
  const photo = CITY_PHOTOS[city.id];
  const src = photo ? (variant === 'thumb' ? photo.thumbUrl : photo.url) : '';
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    // Handle instant cache hit where onLoad may already have fired before effect
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`relative overflow-hidden bg-slate-900 ${className}`}
      style={{
        background: `linear-gradient(135deg, rgba(15,23,42,0.95) 0%, ${city.accentColor || '#38bdf8'}33 100%)`,
      }}
    >
      {/* Subtle loading shimmer before image settles */}
      {showImage && !loaded && (
        <div className="shimmer-skeleton absolute inset-0" />
      )}

      {showImage ? (
        <img
          ref={imgRef}
          src={src}
          alt={`${city.name[lang]}, ${city.country[lang]}`}
          loading={variant === 'thumb' ? 'lazy' : 'eager'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-white/30">
          <Compass
            className={variant === 'thumb' ? 'h-4 w-4' : 'h-7 w-7'}
          />
        </div>
      )}

      {/* Stronger gradient scrim for crisp white text contrast over bright landmarks */}
      {variant !== 'thumb' && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/95 via-[#050814]/55 to-transparent" />
      )}

      {/* Wikimedia photo attribution link */}
      {showCredit && showImage && photo?.creditUrl && (
        <a
          href={photo.creditUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Wikimedia Commons / Wikipedia"
          className="absolute right-2 bottom-2 z-10 inline-flex min-h-11 md:min-h-8 items-center gap-1 rounded-full bg-slate-950/90 px-3 md:px-2.5 py-1 text-xs font-medium text-slate-200 ring-1 ring-white/20 transition hover:bg-slate-900 hover:text-white"
        >
          <Camera className="h-3 w-3 text-cyan-300" />
          <span>Wikimedia</span>
        </a>
      )}
    </div>
  );
}
