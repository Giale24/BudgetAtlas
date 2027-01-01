import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import Globe from 'globe.gl';
import type { GlobeInstance } from 'globe.gl';
import * as THREE from 'three';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import { Globe2 } from 'lucide-react';
import { resolveIsoA3 } from '../data/countryIsoMap';
import { COUNTRY_TO_ZONE, ZONE_MAP } from '../data/zones';
import { TIER_LABELS, UI_COPY } from '../i18n/translations';
import type {
  City,
  CurrencyCode,
  GlobeColorMode,
  Language,
  TravelTier,
  ZoneId,
} from '../types/atlas';
import {
  formatMoney,
  getCityTripCostEur,
  getCostHeatmapColor,
} from '../utils/costs';

export interface GlobeHandle {
  flyTo: (lat: number, lng: number, altitude?: number, durationMs?: number) => void;
  resetView: () => void;
  zoomBy: (delta: number) => void;
}

interface CountryFeature {
  type: 'Feature';
  id?: string | number;
  properties: {
    name?: string;
    isoA3: string;
    zoneId?: ZoneId;
  };
  geometry: unknown;
}

interface GlobeArc {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: [string, string];
  label: string;
}

interface Globe3DProps {
  cities: City[];
  matchingCityIds: Set<string>;
  selectedCity: City | null;
  activeZoneFilter: ZoneId | 'all';
  filtersActive: boolean;
  onlyMatchingOnGlobe: boolean;
  colorMode: GlobeColorMode;
  tier: TravelTier;
  currency: CurrencyCode;
  lang: Language;
  autoRotate: boolean;
  tripCityIds: string[];
  compareCityIds: string[];
  isMobile: boolean;
  paused?: boolean;
  pickCoordsMode?: boolean;
  onSelectCity: (city: City) => void;
  onPickCoords?: (coords: { lat: number; lng: number }) => void;
  onUserInteract?: () => void;
  onHiddenCountChange?: (hiddenCount: number) => void;
  onOpenBrowseList?: () => void;
  onGlobeReady?: () => void;
}

interface ScreenBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

// SARs / city-states mapped to a much larger mainland polygon in 110m Natural Earth
const NO_MAINLAND_POLYGON_HIGHLIGHT = new Set(['hong-kong', 'singapore']);

function boxesOverlap(a: ScreenBox, b: ScreenBox): boolean {
  return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
}

/** Fast angular great-circle distance in degrees between two lat/lng points */
function angularDistanceDeg(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const rad = Math.PI / 180;
  const lat1 = a.lat * rad;
  const lat2 = b.lat * rad;
  const dLng = (b.lng - a.lng) * rad;
  const cosAngle =
    Math.sin(lat1) * Math.sin(lat2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return Math.acos(Math.max(-1, Math.min(1, cosAngle))) / rad;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export const Globe3D = forwardRef<GlobeHandle, Globe3DProps>(function Globe3D(
  {
    cities,
    matchingCityIds,
    selectedCity,
    activeZoneFilter,
    filtersActive,
    onlyMatchingOnGlobe,
    colorMode,
    tier,
    currency,
    lang,
    autoRotate,
    tripCityIds,
    compareCityIds,
    isMobile,
    paused = false,
    pickCoordsMode = false,
    onSelectCity,
    onPickCoords,
    onUserInteract,
    onHiddenCountChange,
    onOpenBrowseList,
    onGlobeReady,
  },
  ref
) {
  const t = UI_COPY[lang];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const globeRef = useRef<GlobeInstance | null>(null);
  const [countries, setCountries] = useState<CountryFeature[]>([]);
  const [textureReady, setTextureReady] = useState(false);
  const [zoomTier, setZoomTier] = useState<'far' | 'mid' | 'close'>('far');
  const [layoutTick, setLayoutTick] = useState(0);
  const [hoveredCountryLabel, setHoveredCountryLabel] = useState<{
    name: string;
    zoneName?: string;
    matchedCount: number;
    totalCount: number;
    avgTripText?: string;
  } | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [webglLost, setWebglLost] = useState(false);

  // Demand-driven WebGL animation controller: pauses rAF loop when idle so GPU drops to 0%
  const isAnimRunningRef = useRef(true);
  const idlePauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoRotateActiveRef = useRef(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const scheduleIdlePause = useCallback((delayMs = 1500) => {
    if (idlePauseTimerRef.current) clearTimeout(idlePauseTimerRef.current);
    idlePauseTimerRef.current = setTimeout(() => {
      const g = globeRef.current;
      if (!g) return;
      if (!autoRotateActiveRef.current || pausedRef.current || document.hidden) {
        if (isAnimRunningRef.current) {
          g.pauseAnimation();
          isAnimRunningRef.current = false;
        }
      }
    }, delayMs);
  }, []);

  const wakeGlobe = useCallback(
    (holdMs = 1600) => {
      const g = globeRef.current;
      if (!g || document.hidden) return;
      if (!isAnimRunningRef.current) {
        g.resumeAnimation();
        isAnimRunningRef.current = true;
      }
      if (!autoRotateActiveRef.current || pausedRef.current) {
        scheduleIdlePause(holdMs);
      } else if (idlePauseTimerRef.current) {
        clearTimeout(idlePauseTimerRef.current);
        idlePauseTimerRef.current = null;
      }
    },
    [scheduleIdlePause]
  );

  const onSelectCityRef = useRef(onSelectCity);
  onSelectCityRef.current = onSelectCity;
  const onPickCoordsRef = useRef(onPickCoords);
  onPickCoordsRef.current = onPickCoords;
  const pickCoordsModeRef = useRef(pickCoordsMode);
  pickCoordsModeRef.current = pickCoordsMode;
  const onUserInteractRef = useRef(onUserInteract);
  onUserInteractRef.current = onUserInteract;
  const isMobileRef = useRef(isMobile);
  isMobileRef.current = isMobile;
  const onHiddenCountChangeRef = useRef(onHiddenCountChange);
  onHiddenCountChangeRef.current = onHiddenCountChange;
  const onGlobeReadyRef = useRef(onGlobeReady);
  onGlobeReadyRef.current = onGlobeReady;

  // Lazy-load 110m world-atlas TopoJSON
  useEffect(() => {
    let cancelled = false;
    import('world-atlas/countries-110m.json').then((mod) => {
      if (cancelled) return;
      const topo = (mod.default ?? mod) as unknown as Topology<{
        countries: GeometryCollection<{ name?: string }>;
      }>;
      const geo = feature(topo, topo.objects.countries);
      const parsed = geo.features
        .map((f) => {
          const isoA3 = resolveIsoA3(f.id);
          return {
            ...f,
            properties: {
              name: f.properties?.name ?? isoA3,
              isoA3,
              zoneId: isoA3 ? COUNTRY_TO_ZONE[isoA3] : undefined,
            },
          } as CountryFeature;
        })
        .filter((f) => f.properties.isoA3 !== 'ATA');
      setCountries(parsed);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const geoLookup = useMemo(() => {
    const citiesByIso = new Map<string, City[]>();
    const matchingByIso = new Map<string, City[]>();
    const matchingByZone = new Map<ZoneId, City[]>();
    const avgCostByIso = new Map<string, number>();
    const avgCostByZone = new Map<ZoneId, number>();
    const countryNameByIso = new Map<string, { it: string; en: string }>();
    const citiesByZone = new Map<ZoneId, City[]>();

    for (const city of cities) {
      if (!countryNameByIso.has(city.countryIsoA3)) {
        countryNameByIso.set(city.countryIsoA3, city.country);
      }

      const isoList = citiesByIso.get(city.countryIsoA3) ?? [];
      isoList.push(city);
      citiesByIso.set(city.countryIsoA3, isoList);

      const zoneList = citiesByZone.get(city.zoneId) ?? [];
      zoneList.push(city);
      citiesByZone.set(city.zoneId, zoneList);

      if (matchingCityIds.has(city.id)) {
        const mIso = matchingByIso.get(city.countryIsoA3) ?? [];
        mIso.push(city);
        matchingByIso.set(city.countryIsoA3, mIso);

        const mZone = matchingByZone.get(city.zoneId) ?? [];
        mZone.push(city);
        matchingByZone.set(city.zoneId, mZone);
      }
    }

    for (const [iso, list] of citiesByIso.entries()) {
      const avg =
        list.reduce((sum, c) => sum + getCityTripCostEur(c, tier, c.idealDays), 0) /
        list.length;
      avgCostByIso.set(iso, avg);
    }

    for (const [zoneId, list] of citiesByZone.entries()) {
      const avg =
        list.reduce((sum, c) => sum + getCityTripCostEur(c, tier, c.idealDays), 0) /
        list.length;
      avgCostByZone.set(zoneId, avg);
    }

    return {
      citiesByIso,
      matchingByIso,
      matchingByZone,
      avgCostByIso,
      avgCostByZone,
      countryNameByIso,
    };
  }, [cities, matchingCityIds, tier]);

  const geoLookupRef = useRef(geoLookup);
  geoLookupRef.current = geoLookup;

  const langRef = useRef(lang);
  langRef.current = lang;
  const currencyRef = useRef(currency);
  currencyRef.current = currency;

  // Imperative camera controls with post-damping layoutTick so edge pins never clip
  useImperativeHandle(ref, () => ({
    flyTo(lat: number, lng: number, altitude = 1.45, durationMs = 950) {
      const g = globeRef.current;
      if (!g) return;
      const ms = prefersReducedMotion() ? 0 : durationMs;
      wakeGlobe(ms + 900);
      g.pointOfView({ lat, lng, altitude }, ms);
      setTimeout(() => setLayoutTick((n) => n + 1), ms + 80);
      setTimeout(() => setLayoutTick((n) => n + 1), ms + 480);
    },
    resetView() {
      const g = globeRef.current;
      if (!g) return;
      const mobile = window.innerWidth < 768;
      const ms = prefersReducedMotion() ? 0 : 850;
      wakeGlobe(ms + 900);
      g.pointOfView({ lat: 26, lng: 18, altitude: mobile ? 2.85 : 2.25 }, ms);
      setTimeout(() => setLayoutTick((n) => n + 1), ms + 80);
      setTimeout(() => setLayoutTick((n) => n + 1), ms + 480);
    },
    zoomBy(delta: number) {
      const g = globeRef.current;
      if (!g) return;
      const current = g.pointOfView();
      const nextAlt = Math.max(0.7, Math.min(3.8, (current.altitude ?? 2.2) + delta));
      const ms = prefersReducedMotion() ? 0 : 320;
      wakeGlobe(ms + 700);
      g.pointOfView({ lat: current.lat, lng: current.lng, altitude: nextAlt }, ms);
      setTimeout(() => setLayoutTick((n) => n + 1), ms + 80);
      setTimeout(() => setLayoutTick((n) => n + 1), ms + 380);
    },
  }));

  // Initialize Three.js / Globe.gl instance once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const mobile = width < 768;
    const reduced = prefersReducedMotion();

    let globe: GlobeInstance;
    try {
      globe = new Globe(container, {
        animateIn: !reduced,
        rendererConfig: {
          antialias: !mobile,
          alpha: true,
          powerPreference: 'default',
        },
      });
    } catch {
      setWebglReady(false);
      return;
    }

    globeRef.current = globe;

    const maxDpr = mobile ? 1.15 : 1.5;
    globe.renderer().setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));

    // Handle WebGL context loss/restoration without unmounting the canvas
    const canvasEl = globe.renderer().domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglLost(true);
    };
    const handleContextRestored = () => {
      setWebglLost(false);
      wakeGlobe(900);
      setLayoutTick((n) => n + 1);
    };
    canvasEl.addEventListener('webglcontextlost', handleContextLost);
    canvasEl.addEventListener('webglcontextrestored', handleContextRestored);

    const marbleUrl = mobile
      ? '/textures/earth-blue-marble-mobile.jpg'
      : '/textures/earth-blue-marble.jpg';

    let hoverRafId: number | null = null;
    let pendingHoverFeat: CountryFeature | null = null;

    globe
      .width(width)
      .height(height)
      .backgroundColor('rgba(0,0,0,0)')
      .globeImageUrl(marbleUrl)
      .bumpImageUrl('/textures/earth-topology.jpg')
      .onGlobeReady(() => {
        setTextureReady(true);
        onGlobeReadyRef.current?.();
      })
      .showAtmosphere(true)
      .atmosphereColor('#60a5fa')
      .atmosphereAltitude(mobile ? 0.14 : 0.17)
      .polygonCapCurvatureResolution(6)
      .polygonsTransitionDuration(reduced ? 0 : 180)
      .onPolygonClick((poly, _event, coords) => {
        if (pickCoordsModeRef.current && coords && onPickCoordsRef.current) {
          onPickCoordsRef.current({
            lat: Number(coords.lat.toFixed(4)),
            lng: Number(coords.lng.toFixed(4)),
          });
          return;
        }
        const feat = poly as CountryFeature | null;
        if (!feat) return;
        const iso = feat.properties.isoA3;
        const lookup = geoLookupRef.current;
        const pool =
          (lookup.matchingByIso.get(iso)?.length
            ? lookup.matchingByIso.get(iso)
            : lookup.citiesByIso.get(iso)) ?? [];
        if (pool.length === 0) return;
        let candidate = pool[0];
        if (coords && pool.length > 1) {
          let bestDist = Infinity;
          for (const c of pool) {
            const d = angularDistanceDeg(coords, c.coordinates);
            if (d < bestDist) {
              bestDist = d;
              candidate = c;
            }
          }
        }
        onSelectCityRef.current(candidate);
      })
      .onGlobeClick((coords) => {
        if (pickCoordsModeRef.current && coords && onPickCoordsRef.current) {
          onPickCoordsRef.current({
            lat: Number(coords.lat.toFixed(4)),
            lng: Number(coords.lng.toFixed(4)),
          });
        }
      })
      .arcColor((a: unknown) => (a as GlobeArc).color)
      .arcDashLength(0.55)
      .arcDashGap(0.18)
      .arcDashAnimateTime(0)
      .arcStroke(0.6)
      .arcAltitudeAutoScale(0.32)
      .onZoom((pov) => {
        const alt = pov.altitude ?? 2.25;
        const farCut = isMobileRef.current ? 2.15 : 1.85;
        const closeCut = isMobileRef.current ? 1.4 : 1.25;
        const nextTier: 'far' | 'mid' | 'close' =
          alt <= closeCut ? 'close' : alt <= farCut ? 'mid' : 'far';
        setZoomTier((prev) => (prev === nextTier ? prev : nextTier));
      });

    if (!mobile) {
      globe.onPolygonHover((poly) => {
        pendingHoverFeat = (poly as CountryFeature | null) ?? null;
        if (hoverRafId !== null) return;
        hoverRafId = requestAnimationFrame(() => {
          hoverRafId = null;
          const feat = pendingHoverFeat;
          const lookup = geoLookupRef.current;
          const iso = feat?.properties.isoA3 ?? '';
          const total = iso ? (lookup.citiesByIso.get(iso)?.length ?? 0) : 0;

          if (container) {
            container.style.cursor = pickCoordsModeRef.current
              ? 'crosshair'
              : feat && total > 0
                ? 'pointer'
                : 'grab';
          }
          if (!feat) {
            setHoveredCountryLabel(null);
            return;
          }
          const zoneId = feat.properties.zoneId;
          const matched = lookup.matchingByIso.get(iso)?.length ?? 0;
          const avgCost =
            lookup.avgCostByIso.get(iso) ??
            (zoneId ? lookup.avgCostByZone.get(zoneId) : undefined);

          const localizedCountry =
            lookup.countryNameByIso.get(iso)?.[langRef.current] ??
            feat.properties.name ??
            iso;

          setHoveredCountryLabel({
            name: localizedCountry,
            zoneName: zoneId ? ZONE_MAP[zoneId].shortName[langRef.current] : undefined,
            matchedCount: matched,
            totalCount: total,
            avgTripText: avgCost
              ? formatMoney(avgCost, currencyRef.current, langRef.current)
              : undefined,
          });
        });
      });
    }

    const globeMaterial = globe.globeMaterial() as THREE.MeshPhongMaterial;
    globeMaterial.bumpScale = 16;
    globeMaterial.specular = new THREE.Color('#2563eb');
    globeMaterial.shininess = 34;
    globeMaterial.emissive = new THREE.Color('#07142b');
    globeMaterial.emissiveIntensity = 0.14;

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('/textures/earth-water.jpg', (waterTex) => {
      globeMaterial.specularMap = waterTex;
      globeMaterial.needsUpdate = true;
      wakeGlobe(500);
    });

    const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.35);
    const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.0);
    sunLight.position.set(160, 110, 180);
    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.72);
    rimLight.position.set(-180, -60, -140);
    globe.lights([ambientLight, sunLight, rimLight]);

    const updateObliqueSun = () => {
      const camPos = globe.camera().position;
      const forward = camPos.clone().normalize();
      const up = new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(up, forward).normalize();
      if (right.lengthSq() < 0.001) right.set(1, 0, 0);
      const sunDir = forward
        .clone()
        .multiplyScalar(0.85)
        .add(right.multiplyScalar(0.62))
        .add(up.clone().multiplyScalar(0.42))
        .normalize();
      sunLight.position.copy(sunDir.multiplyScalar(320));
      rimLight.position.copy(forward.clone().multiplyScalar(-260));
    };

    const controls = globe.controls();
    controls.autoRotate = false;
    controls.autoRotateSpeed = 0.35;
    controls.enableDamping = true;
    controls.dampingFactor = 0.1;
    controls.minDistance = 135;
    controls.maxDistance = 560;

    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    let dampingSettleTimer: ReturnType<typeof setTimeout> | null = null;
    let lastPinTick = 0;
    let lastHoverWake = 0;

    const handleControlStart = () => {
      wakeGlobe(3000);
      onUserInteractRef.current?.();
    };
    const handleControlChange = () => {
      updateObliqueSun();
      const now = performance.now();
      if (now - lastPinTick > 240) {
        lastPinTick = now;
        setLayoutTick((n) => n + 1);
      }
      if (!autoRotateActiveRef.current) {
        scheduleIdlePause(1300);
      }
    };
    const handleControlEnd = () => {
      if (settleTimer) clearTimeout(settleTimer);
      if (dampingSettleTimer) clearTimeout(dampingSettleTimer);
      settleTimer = setTimeout(() => setLayoutTick((n) => n + 1), 160);
      dampingSettleTimer = setTimeout(() => setLayoutTick((n) => n + 1), 540);
      if (!autoRotateActiveRef.current) {
        scheduleIdlePause(1400);
      }
    };

    const handlePointerWake = () => wakeGlobe(2200);
    const handlePointerMoveWake = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || pausedRef.current) return;
      const now = performance.now();
      if (now - lastHoverWake > 120) {
        lastHoverWake = now;
        wakeGlobe(450);
      }
    };
    const handlePointerLeave = () => {
      setHoveredCountryLabel(null);
    };
    const handleVisibility = () => {
      if (document.hidden) {
        if (isAnimRunningRef.current) {
          globe.pauseAnimation();
          isAnimRunningRef.current = false;
        }
      } else {
        wakeGlobe(1200);
      }
    };

    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);
    controls.addEventListener('end', handleControlEnd);
    container.addEventListener('pointerdown', handlePointerWake, { passive: true });
    container.addEventListener('wheel', handlePointerWake, { passive: true });
    container.addEventListener('touchstart', handlePointerWake, { passive: true });
    if (!mobile) {
      container.addEventListener('pointermove', handlePointerMoveWake, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }
    document.addEventListener('visibilitychange', handleVisibility);

    const initMs = reduced ? 0 : 750;
    globe.pointOfView({ lat: 26, lng: 18, altitude: mobile ? 2.85 : 2.25 }, initMs);
    updateObliqueSun();

    const initLayoutTimer = setTimeout(() => setLayoutTick((n) => n + 1), initMs + 140);
    // Patient 6s fallback so 3G mobile networks don't lose the loading indicator prematurely
    const readyFallbackTimer = setTimeout(() => {
      setTextureReady(true);
      onGlobeReadyRef.current?.();
    }, 6000);
    scheduleIdlePause(initMs + 1200);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 0 && h > 0) {
          wakeGlobe(900);
          globe.width(w).height(h);
          setLayoutTick((n) => n + 1);
        }
      }
    });
    observer.observe(container);

    return () => {
      clearTimeout(initLayoutTimer);
      clearTimeout(readyFallbackTimer);
      if (settleTimer) clearTimeout(settleTimer);
      if (dampingSettleTimer) clearTimeout(dampingSettleTimer);
      if (idlePauseTimerRef.current) clearTimeout(idlePauseTimerRef.current);
      if (hoverRafId !== null) cancelAnimationFrame(hoverRafId);
      observer.disconnect();
      canvasEl.removeEventListener('webglcontextlost', handleContextLost);
      canvasEl.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      controls.removeEventListener('end', handleControlEnd);
      container.removeEventListener('pointerdown', handlePointerWake);
      container.removeEventListener('wheel', handlePointerWake);
      container.removeEventListener('touchstart', handlePointerWake);
      container.removeEventListener('pointermove', handlePointerMoveWake);
      container.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      globe._destructor();
      globeRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || countries.length === 0) return;
    wakeGlobe(1000);
    globe.polygonsData(countries);
  }, [countries, wakeGlobe]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    const shouldSpin = autoRotate && !selectedCity && !pickCoordsMode && !paused;
    autoRotateActiveRef.current = shouldSpin;
    globe.controls().autoRotate = shouldSpin;

    if (paused) {
      if (idlePauseTimerRef.current) clearTimeout(idlePauseTimerRef.current);
      if (isAnimRunningRef.current) {
        globe.pauseAnimation();
        isAnimRunningRef.current = false;
      }
    } else if (shouldSpin) {
      wakeGlobe();
    } else {
      wakeGlobe(600);
    }
  }, [autoRotate, selectedCity, pickCoordsMode, paused, wakeGlobe]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.style.cursor = pickCoordsMode ? 'crosshair' : 'grab';
  }, [pickCoordsMode]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || countries.length === 0) return;
    wakeGlobe(700);

    const highlightSelectedCountry =
      selectedCity && !NO_MAINLAND_POLYGON_HIGHLIGHT.has(selectedCity.id)
        ? selectedCity.countryIsoA3
        : null;

    const getCapColor = (obj: object) => {
      const feat = obj as CountryFeature;
      const iso = feat.properties.isoA3;
      const zoneId = feat.properties.zoneId;
      const isSelectedCountry = highlightSelectedCountry === iso;
      const hasMatchedCities = (geoLookup.matchingByIso.get(iso)?.length ?? 0) > 0;
      const hasAnyCities = (geoLookup.citiesByIso.get(iso)?.length ?? 0) > 0;
      const zoneHasMatches = zoneId
        ? (geoLookup.matchingByZone.get(zoneId)?.length ?? 0) > 0
        : false;

      if (isSelectedCountry) {
        return 'rgba(56, 189, 248, 0.34)';
      }

      if (colorMode === 'heatmap') {
        const countryCost = geoLookup.avgCostByIso.get(iso);
        if (countryCost !== undefined) {
          const dimmed = filtersActive && !hasMatchedCities;
          return getCostHeatmapColor(countryCost, tier, dimmed ? 0.12 : 0.48);
        }
        if (zoneId && geoLookup.avgCostByZone.has(zoneId)) {
          const zCost = geoLookup.avgCostByZone.get(zoneId)!;
          return getCostHeatmapColor(
            zCost,
            tier,
            filtersActive && !zoneHasMatches ? 0.05 : 0.18
          );
        }
        return 'rgba(8, 15, 32, 0.14)';
      }

      if (colorMode === 'zones') {
        if (!zoneId) return 'rgba(8, 15, 32, 0.16)';
        const zColor = ZONE_MAP[zoneId].color;
        if (activeZoneFilter !== 'all') {
          return zoneId === activeZoneFilter
            ? hexToRgba(zColor, hasMatchedCities ? 0.46 : 0.28)
            : 'rgba(6, 12, 28, 0.48)';
        }
        if (filtersActive) {
          if (hasMatchedCities) return hexToRgba(zColor, 0.44);
          return zoneHasMatches ? hexToRgba(zColor, 0.16) : 'rgba(6, 12, 28, 0.5)';
        }
        return hexToRgba(zColor, hasAnyCities ? 0.36 : 0.2);
      }

      if (filtersActive) {
        if (hasMatchedCities) {
          return 'rgba(16, 185, 129, 0.44)';
        }
        if (
          zoneId &&
          zoneHasMatches &&
          (activeZoneFilter === 'all' || activeZoneFilter === zoneId)
        ) {
          return hexToRgba(ZONE_MAP[zoneId].color, 0.18);
        }
        return 'rgba(6, 12, 28, 0.54)';
      }

      return 'rgba(15, 23, 42, 0.01)';
    };

    const getStrokeColor = (obj: object) => {
      const feat = obj as CountryFeature;
      const iso = feat.properties.isoA3;
      const zoneId = feat.properties.zoneId;
      if (highlightSelectedCountry === iso) {
        return 'rgba(125, 211, 252, 0.98)';
      }
      const hasMatchedCities = (geoLookup.matchingByIso.get(iso)?.length ?? 0) > 0;
      if (colorMode === 'match' && filtersActive) {
        if (hasMatchedCities) return 'rgba(110, 231, 183, 0.95)';
        if (zoneId && (geoLookup.matchingByZone.get(zoneId)?.length ?? 0) > 0) {
          return hexToRgba(ZONE_MAP[zoneId].color, 0.45);
        }
        return 'rgba(15, 23, 42, 0.28)';
      }
      if (colorMode === 'zones' && zoneId) {
        return hexToRgba(ZONE_MAP[zoneId].color, 0.72);
      }
      return hasMatchedCities
        ? 'rgba(241, 245, 249, 0.34)'
        : 'rgba(226, 232, 240, 0.16)';
    };

    const getAltitude = (obj: object) => {
      const feat = obj as CountryFeature;
      const iso = feat.properties.isoA3;
      const zoneId = feat.properties.zoneId;
      if (highlightSelectedCountry === iso) return 0.018;

      const hasMatchedCities = (geoLookup.matchingByIso.get(iso)?.length ?? 0) > 0;
      const zoneHasMatches = zoneId
        ? (geoLookup.matchingByZone.get(zoneId)?.length ?? 0) > 0
        : false;

      if (colorMode === 'match' && filtersActive) {
        if (hasMatchedCities) return 0.015;
        if (zoneHasMatches) return 0.007;
        return 0.003;
      }
      if (colorMode === 'heatmap') {
        return geoLookup.avgCostByIso.has(iso) ? 0.012 : 0.004;
      }
      if (colorMode === 'zones') {
        if (activeZoneFilter !== 'all' && zoneId === activeZoneFilter) return 0.015;
        return geoLookup.citiesByIso.has(iso) ? 0.01 : 0.004;
      }
      return 0.003;
    };

    globe
      .polygonCapColor(getCapColor)
      .polygonSideColor(() => 'rgba(0, 0, 0, 0)')
      .polygonStrokeColor(getStrokeColor)
      .polygonAltitude(getAltitude);
  }, [
    countries,
    geoLookup,
    colorMode,
    filtersActive,
    activeZoneFilter,
    selectedCity,
    tier,
    wakeGlobe,
  ]);

  // Interactive city HTML markers:
  // - Uses each city's real htmlAltitude in getScreenCoords
  // - Strict front-hemisphere culling + HUD exclusion boxes (bottom edge & chip bands never clip)
  // - Balanced mobile initial density (5-7 hubs visible cleanly without overlap)
  // - No blind dot-only pins on coarse-pointer tablets/phones
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    wakeGlobe(400);

    const activeEl = document.activeElement as HTMLElement | null;
    const prevFocusedPinId = activeEl?.classList.contains('globe-pin-btn')
      ? activeEl.getAttribute('data-city-id')
      : null;

    const candidateCities = onlyMatchingOnGlobe
      ? cities.filter((c) => matchingCityIds.has(c.id))
      : cities;

    const narrowFilterActive = filtersActive && matchingCityIds.size <= 16;

    const pinnedPriorityIds = new Set<string>([
      ...(selectedCity ? [selectedCity.id] : []),
      ...tripCityIds,
      ...compareCityIds,
    ]);

    const prioritized = [...candidateCities].sort((a, b) => {
      const score = (c: City) => {
        if (selectedCity?.id === c.id) return 1000;
        if (pinnedPriorityIds.has(c.id)) return 500;
        let s = 0;
        if (filtersActive && matchingCityIds.has(c.id)) s += 120;
        if ((c.prominence ?? 'major') === 'major') s += 60;
        if (c.isCapital) s += 15;
        return s;
      };
      return score(b) - score(a);
    });

    const containerW = containerRef.current?.clientWidth || window.innerWidth;
    const containerH = containerRef.current?.clientHeight || window.innerHeight;

    const hudExclusionBoxes: ScreenBox[] = isMobile
      ? [
          { left: 0, right: containerW, top: 0, bottom: 152 },
          { left: 0, right: containerW, top: containerH - 188, bottom: containerH },
          { left: containerW - 60, right: containerW, top: containerH - 350, bottom: containerH },
        ]
      : [
          { left: 0, right: containerW, top: 0, bottom: 76 },
          { left: 0, right: containerW, top: containerH - 82, bottom: containerH },
          { left: containerW - 360, right: containerW, top: containerH - 124, bottom: containerH },
          // Reserve elevated center chip & initial hint band below 2xl so pins don't touch floating chips
          ...(containerW < 1536
            ? [
                {
                  left: containerW / 2 - 240,
                  right: containerW / 2 + 240,
                  top: containerH - 156,
                  bottom: containerH - 70,
                },
              ]
            : []),
        ];

    const placedBoxes: ScreenBox[] = [...hudExclusionBoxes];
    const placedFarCoords: Array<{ lat: number; lng: number }> = [];
    const frontCityIds = new Set<string>();
    const visibleCities: City[] = [];

    const pov = globe.pointOfView();
    const camLat = Number.isFinite(pov.lat) ? pov.lat : 26;
    const camLng = Number.isFinite(pov.lng) ? pov.lng : 18;
    const camAlt = Number.isFinite(pov.altitude) ? Math.max(0.4, pov.altitude) : 2.25;
    const horizonDeg = Math.acos(1 / (1 + camAlt)) * (180 / Math.PI) + 2;

    // Relaxed mobile spacing reveals 5-7 major hubs cleanly without overlaps
    const farMinAngularDeg = isMobile ? 10.5 : 9.5;
    const padX = isMobile ? 8 : 10;
    const padY = isMobile ? 6 : 8;

    const getCityAltitude = (city: City) => {
      if (selectedCity?.id === city.id) return 0.05;
      if (filtersActive && matchingCityIds.has(city.id)) return 0.036;
      return 0.022;
    };

    for (const city of prioritized) {
      const isForced =
        pinnedPriorityIds.has(city.id) ||
        (narrowFilterActive && matchingCityIds.has(city.id));
      const isMajor = (city.prominence ?? 'major') === 'major';

      if (zoomTier === 'far' && !isMajor && !isForced) {
        continue;
      }

      const angleFromCam = angularDistanceDeg(
        { lat: camLat, lng: camLng },
        city.coordinates
      );
      const isOnFrontHemisphere = angleFromCam <= horizonDeg;

      if (!isOnFrontHemisphere && !isForced) {
        continue;
      }

      const formattedSample = formatMoney(
        getCityTripCostEur(city, tier, city.idealDays),
        currency,
        lang
      );
      const estLabelWidth = Math.max(
        92,
        city.name[lang].length * 7.4 + formattedSample.length * 7.0 + 30
      );
      const estHeight = 28;
      let screenBox: ScreenBox | null = null;
      let isInFrontViewport = false;

      if (isOnFrontHemisphere) {
        try {
          const sc = globe.getScreenCoords(
            city.coordinates.lat,
            city.coordinates.lng,
            getCityAltitude(city)
          );
          const marginX = isMobile ? 26 : 22;
          const bottomMargin = isMobile ? 24 : 84;
          if (
            sc &&
            Number.isFinite(sc.x) &&
            Number.isFinite(sc.y) &&
            sc.x >= marginX &&
            sc.x <= containerW - marginX &&
            sc.y >= 32 &&
            sc.y <= containerH - bottomMargin
          ) {
            isInFrontViewport = true;
            frontCityIds.add(city.id);
            screenBox = {
              left: sc.x - estLabelWidth / 2 - padX,
              right: sc.x + estLabelWidth / 2 + padX,
              top: sc.y - estHeight - padY,
              bottom: sc.y + padY,
            };
          } else if (!isForced) {
            continue;
          }
        } catch {
          // Fallback to angular spacing
        }
      }

      let collides = false;
      if (!isForced) {
        if (screenBox && isInFrontViewport) {
          collides = placedBoxes.some((b) => boxesOverlap(b, screenBox!));
        }
        if (!collides && zoomTier === 'far') {
          collides = placedFarCoords.some(
            (pt) => angularDistanceDeg(pt, city.coordinates) < farMinAngularDeg
          );
        }
      }

      // Omit colliding pins cleanly into the "+ Zoom in" counter instead of blind unlabeled dots
      if (collides) {
        continue;
      }

      if (screenBox && isInFrontViewport) placedBoxes.push(screenBox);
      placedFarCoords.push(city.coordinates);
      visibleCities.push(city);
    }

    const totalRelevant = filtersActive
      ? candidateCities.filter((c) => matchingCityIds.has(c.id)).length
      : candidateCities.length;
    const shownFullRelevant = filtersActive
      ? visibleCities.filter((c) => matchingCityIds.has(c.id)).length
      : visibleCities.length;
    onHiddenCountChangeRef.current?.(Math.max(0, totalRelevant - shownFullRelevant));

    const tierLabel = TIER_LABELS[lang][tier].label;
    const frontVisible = visibleCities.filter((c) => frontCityIds.has(c.id));
    const activeTabCityId =
      (prevFocusedPinId && frontCityIds.has(prevFocusedPinId)
        ? prevFocusedPinId
        : null) ??
      (selectedCity && frontCityIds.has(selectedCity.id) ? selectedCity.id : null) ??
      frontVisible.find((c) => !filtersActive || matchingCityIds.has(c.id))?.id ??
      frontVisible[0]?.id ??
      visibleCities[0]?.id ??
      null;

    globe
      .htmlElementsData(visibleCities)
      .htmlLat((d: unknown) => (d as City).coordinates.lat)
      .htmlLng((d: unknown) => (d as City).coordinates.lng)
      .htmlAltitude((d: unknown) => getCityAltitude(d as City))
      .htmlElement((d: unknown) => {
        const city = d as City;
        const isMatched = matchingCityIds.has(city.id);
        const isSelected = selectedCity?.id === city.id;
        const isDimmed = filtersActive && !isMatched && !isSelected;
        const isFront = frontCityIds.has(city.id);
        const tripCost = getCityTripCostEur(city, tier, city.idealDays);
        const formattedPrice = formatMoney(tripCost, currency, lang);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-city-id', city.id);
        btn.setAttribute('data-front', isFront ? 'true' : 'false');
        btn.setAttribute(
          'aria-label',
          `${city.name[lang]}, ${city.country[lang]} — ${formattedPrice} (${t.daysShort(city.idealDays)}, ${tierLabel})`
        );
        btn.tabIndex = city.id === activeTabCityId ? 0 : -1;

        btn.className = [
          'globe-pin-btn',
          isSelected ? 'is-selected' : '',
          isDimmed ? 'is-dimmed' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const dot = document.createElement('span');
        dot.className = `globe-pin-dot ${city.isCapital ? 'is-capital' : 'is-iconic'}`;

        const label = document.createElement('span');
        label.className = 'globe-pin-label';
        label.textContent = city.name[lang];

        const price = document.createElement('span');
        price.className = 'globe-pin-price';
        price.textContent = formattedPrice;

        btn.appendChild(dot);
        btn.appendChild(label);
        btn.appendChild(price);

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          onSelectCityRef.current(city);
        });

        btn.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          const frontPins = Array.from(
            containerRef.current?.querySelectorAll<HTMLButtonElement>(
              '.globe-pin-btn[data-front="true"]'
            ) ?? []
          );
          const idx = frontPins.indexOf(btn);
          if (idx < 0 || frontPins.length < 2) return;
          const nextIdx =
            e.key === 'ArrowRight'
              ? (idx + 1) % frontPins.length
              : (idx - 1 + frontPins.length) % frontPins.length;
          frontPins.forEach((p, i) => {
            p.tabIndex = i === nextIdx ? 0 : -1;
          });
          frontPins[nextIdx].focus();
        });

        return btn;
      });

    if (prevFocusedPinId) {
      requestAnimationFrame(() => {
        const nextPin = containerRef.current?.querySelector<HTMLButtonElement>(
          `.globe-pin-btn[data-city-id="${prevFocusedPinId}"]`
        );
        nextPin?.focus({ preventScroll: true });
      });
    }
  }, [
    cities,
    matchingCityIds,
    selectedCity,
    onlyMatchingOnGlobe,
    filtersActive,
    tier,
    currency,
    lang,
    t,
    tripCityIds,
    compareCityIds,
    zoomTier,
    isMobile,
    layoutTick,
    wakeGlobe,
  ]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    wakeGlobe(600);

    const arcs: GlobeArc[] = [];
    const cityById = new Map(cities.map((c) => [c.id, c]));

    if (tripCityIds.length >= 2) {
      for (let i = 0; i < tripCityIds.length - 1; i++) {
        const a = cityById.get(tripCityIds[i]);
        const b = cityById.get(tripCityIds[i + 1]);
        if (a && b) {
          arcs.push({
            startLat: a.coordinates.lat,
            startLng: a.coordinates.lng,
            endLat: b.coordinates.lat,
            endLng: b.coordinates.lng,
            color: ['#fbbf24', '#34d399'],
            label: `${a.name[lang]} → ${b.name[lang]}`,
          });
        }
      }
    } else if (compareCityIds.length >= 2) {
      for (let i = 0; i < compareCityIds.length - 1; i++) {
        const a = cityById.get(compareCityIds[i]);
        const b = cityById.get(compareCityIds[i + 1]);
        if (a && b) {
          arcs.push({
            startLat: a.coordinates.lat,
            startLng: a.coordinates.lng,
            endLat: b.coordinates.lat,
            endLng: b.coordinates.lng,
            color: ['#38bdf8', '#a78bfa'],
            label: `${a.name[lang]} ↔ ${b.name[lang]}`,
          });
        }
      }
    }

    globe.arcsData(arcs);
  }, [tripCityIds, compareCityIds, cities, lang, wakeGlobe]);

  const showLoadingOverlay =
    webglReady && !webglLost && (!textureReady || countries.length === 0);

  return (
    <div className="relative isolate z-0 w-full h-full overflow-hidden cosmic-bg">
      <div className="pointer-events-none absolute inset-0 starfield opacity-65" />

      {/* Keep canvas mounted even during webglcontextlost so webglcontextrestored can fire automatically */}
      {webglReady && (
        <div
          ref={containerRef}
          className={`relative w-full h-full touch-none ${webglLost ? 'opacity-20' : ''}`}
          aria-label={t.globeAriaLabel}
        />
      )}

      {/* WebGL unavailable or context-lost recovery overlay */}
      {(!webglReady || webglLost) && (
        <div className="absolute inset-0 z-20 flex h-full w-full items-center justify-center p-6 text-center">
          <div className="glass-panel max-w-md rounded-2xl p-6">
            <p className="font-display text-lg font-bold text-white">
              {t.webglUnavailableTitle}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              {t.webglUnavailableDesc}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {webglLost && (
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white/12 px-4 py-2.5 text-xs font-bold text-white ring-1 ring-white/20 cursor-pointer"
                >
                  {lang === 'it' ? 'Ricarica globo' : 'Reload globe'}
                </button>
              )}
              {onOpenBrowseList && (
                <button
                  type="button"
                  onClick={onOpenBrowseList}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-4 py-2.5 text-xs font-bold text-slate-950 cursor-pointer"
                >
                  {t.openListFallback}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lightweight loading indicator while WebGL & Earth texture initialize */}
      {showLoadingOverlay && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <div className="glass-pill flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-semibold text-slate-100">
            <Globe2 className="h-4.5 w-4.5 animate-spin text-cyan-300" />
            <span>{t.globeLoading}</span>
          </div>
        </div>
      )}

      {/* Localized hovered country badge (docked cleanly above floating chips & initial hint on md-xl!) */}
      {hoveredCountryLabel && !isMobile && (
        <div className="pointer-events-none fixed bottom-36 2xl:bottom-18 left-1/2 z-20 hidden -translate-x-1/2 md:flex items-center gap-2.5 rounded-full glass-pill px-4 py-1.5 text-xs text-slate-100">
          <span className="font-semibold text-white">{hoveredCountryLabel.name}</span>
          {hoveredCountryLabel.zoneName && (
            <span className="text-slate-300">· {hoveredCountryLabel.zoneName}</span>
          )}
          {hoveredCountryLabel.totalCount > 0 ? (
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-xs text-emerald-300">
              {hoveredCountryLabel.matchedCount}/{hoveredCountryLabel.totalCount}{' '}
              {lang === 'it' ? 'città' : 'places'}
            </span>
          ) : (
            <span className="text-slate-300">
              · {lang === 'it' ? 'Nessuna città in catalogo (media zona)' : 'No curated cities (zone avg)'}
            </span>
          )}
          {hoveredCountryLabel.avgTripText && (
            <span className="font-mono text-cyan-300">
              ~{hoveredCountryLabel.avgTripText}
            </span>
          )}
        </div>
      )}
    </div>
  );
});
