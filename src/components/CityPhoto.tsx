import { useEffect, useState } from 'react';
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
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [city.id]);

  const showImage = Boolean(photo?.url) && !failed;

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
          src={photo.url}
          alt={`${city.name[lang]}, ${city.country[lang]}`}
          loading={variant === 'hero' ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-500 ease-out ${
            loaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-white/30">
          <Compass
            className={variant === 'thumb' ? 'h-4 w-4' : 'h-7 w-7'}
          />
        </div>
      )}

      {/* Subtle gradient scrim for hero/card variants */}
      {variant !== 'thumb' && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070d1e] via-[#070d1e]/35 to-transparent" />
      )}

      {/* Optional subtle Wikimedia photo attribution link */}
      {showCredit && showImage && photo.creditUrl && (
        <a
          href={photo.creditUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Wikimedia Commons / Wikipedia"
          className="absolute right-2 bottom-2 z-10 inline-flex items-center gap-1 rounded-full bg-slate-950/65 px-2 py-0.5 text-[9px] font-medium text-slate-300 backdrop-blur-md ring-1 ring-white/12 transition hover:bg-slate-900/90 hover:text-white"
        >
          <Camera className="h-2.5 w-2.5 text-cyan-300" />
          <span>Wikimedia</span>
        </a>
      )}
    </div>
  );
}
