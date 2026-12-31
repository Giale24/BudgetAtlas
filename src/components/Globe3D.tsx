import {
  forwardRef,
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
import countriesAtlas from 'world-atlas/countries-50m.json';
import { resolveIsoA3 } from '../data/countryIsoMap';
import { COUNTRY_TO_ZONE, ZONE_MAP } from '../data/zones';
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
  pickCoordsMode?: boolean;
  onSelectCity: (city: City) => void;
  onPickCoords?: (coords: { lat: number; lng: number }) => void;
  onUserInteract?: () => void;
  onHiddenCountChange?: (hiddenCount: number) => void;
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
    pickCoordsMode = false,
    onSelectCity,
    onPickCoords,
    onUserInteract,
    onHiddenCountChange,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const globeRef = useRef<GlobeInstance | null>(null);
  const hoveredPolygonRef = useRef<CountryFeature | null>(null);
  const [zoomTier, setZoomTier] = useState<'far' | 'mid' | 'close'>('far');
  const [hoveredCountryLabel, setHoveredCountryLabel] = useState<{
    name: string;
    zoneName?: string;
    matchedCount: number;
    totalCount: number;
    avgTripText?: string;
  } | null>(null);
  const [webglReady, setWebglReady] = useState(true);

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

  // Build world GeoJSON country features once from local world-atlas TopoJSON
  const countries = useMemo<CountryFeature[]>(() => {
    const topo = countriesAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const geo = feature(topo, topo.objects.countries);
    return geo.features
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
      .filter((f) => f.properties.isoA3 !== 'ATA'); // Exclude Antarctica for cleaner silhouette
  }, []);

  // Precompute per-country & per-zone statistics for instant polygon styling
  const geoLookup = useMemo(() => {
    const citiesByIso = new Map<string, City[]>();
    const matchingByIso = new Map<string, City[]>();
    const matchingByZone = new Map<ZoneId, City[]>();
    const avgCostByIso = new Map<string, number>();
    const avgCostByZone = new Map<ZoneId, number>();

    const citiesByZone = new Map<ZoneId, City[]>();

    for (const city of cities) {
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
    };
  }, [cities, matchingCityIds, tier]);

  const geoLookupRef = useRef(geoLookup);
  geoLookupRef.current = geoLookup;

  const langRef = useRef(lang);
  langRef.current = lang;
  const currencyRef = useRef(currency);
  currencyRef.current = currency;

  // Imperative camera controls
  useImperativeHandle(ref, () => ({
    flyTo(lat: number, lng: number, altitude = 1.45, durationMs = 1100) {
      const g = globeRef.current;
      if (!g) return;
      g.pointOfView({ lat, lng, altitude }, durationMs);
    },
    resetView() {
      const g = globeRef.current;
      if (!g) return;
      const isMobile = window.innerWidth < 768;
      g.pointOfView({ lat: 24, lng: 14, altitude: isMobile ? 2.85 : 2.25 }, 1000);
    },
    zoomBy(delta: number) {
      const g = globeRef.current;
      if (!g) return;
      const current = g.pointOfView();
      const nextAlt = Math.max(0.7, Math.min(3.8, (current.altitude ?? 2.2) + delta));
      g.pointOfView({ lat: current.lat, lng: current.lng, altitude: nextAlt }, 350);
    },
  }));

  // Initialize Three.js / Globe.gl instance once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let globe: GlobeInstance;
    try {
      globe = new Globe(container, {
        animateIn: true,
        rendererConfig: {
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        },
      });
    } catch {
      setWebglReady(false);
      return;
    }

    globeRef.current = globe;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    globe
      .width(width)
      .height(height)
      .backgroundColor('rgba(0,0,0,0)')
      .globeImageUrl('/textures/earth-blue-marble.jpg')
      .bumpImageUrl('/textures/earth-topology.png')
      .showAtmosphere(true)
      .atmosphereColor('#60a5fa')
      .atmosphereAltitude(0.18)
      .polygonsData(countries)
      .polygonsTransitionDuration(420)
      .onPolygonHover((poly) => {
        const feat = (poly as CountryFeature | null) ?? null;
        hoveredPolygonRef.current = feat;
        if (container) {
          container.style.cursor = pickCoordsModeRef.current
            ? 'crosshair'
            : feat
              ? 'pointer'
              : 'grab';
        }
        if (!feat) {
          setHoveredCountryLabel(null);
          return;
        }
        const iso = feat.properties.isoA3;
        const zoneId = feat.properties.zoneId;
        const lookup = geoLookupRef.current;
        const total = lookup.citiesByIso.get(iso)?.length ?? 0;
        const matched = lookup.matchingByIso.get(iso)?.length ?? 0;
        const avgCost =
          lookup.avgCostByIso.get(iso) ??
          (zoneId ? lookup.avgCostByZone.get(zoneId) : undefined);

        setHoveredCountryLabel({
          name: feat.properties.name || iso,
          zoneName: zoneId ? ZONE_MAP[zoneId].shortName[langRef.current] : undefined,
          matchedCount: matched,
          totalCount: total,
          avgTripText: avgCost ? formatMoney(avgCost, currencyRef.current) : undefined,
        });
      })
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
        const matchedInCountry = lookup.matchingByIso.get(iso);
        const allInCountry = lookup.citiesByIso.get(iso);
        const candidate = matchedInCountry?.[0] ?? allInCountry?.[0];
        if (candidate) {
          onSelectCityRef.current(candidate);
        }
      })
      .onGlobeClick((coords) => {
        if (pickCoordsModeRef.current && coords && onPickCoordsRef.current) {
          onPickCoordsRef.current({
            lat: Number(coords.lat.toFixed(4)),
            lng: Number(coords.lng.toFixed(4)),
          });
        }
      })
      .ringColor((r: unknown) => {
        const ring = r as { color: string };
        return (t: number) => `${ring.color}${Math.max(0, 1 - t).toFixed(2)})`;
      })
      .ringMaxRadius((r: unknown) => (r as { maxR: number }).maxR)
      .ringPropagationSpeed(2.4)
      .ringRepeatPeriod(1100)
      .arcColor((a: unknown) => (a as GlobeArc).color)
      .arcDashLength(0.45)
      .arcDashGap(0.2)
      .arcDashAnimateTime(2000)
      .arcStroke(0.65)
      .arcAltitudeAutoScale(0.35)
      .onZoom((pov) => {
        const alt = pov.altitude ?? 2.25;
        const farCut = isMobileRef.current ? 2.15 : 1.85;
        const closeCut = isMobileRef.current ? 1.4 : 1.25;
        const nextTier: 'far' | 'mid' | 'close' =
          alt <= closeCut ? 'close' : alt <= farCut ? 'mid' : 'far';
        setZoomTier((prev) => (prev === nextTier ? prev : nextTier));
      });

    // Configure Physical HD Earth material: sculpted mountain relief + realistic specular water reflection
    const globeMaterial = globe.globeMaterial() as THREE.MeshPhongMaterial;
    globeMaterial.bumpScale = 18;
    globeMaterial.specular = new THREE.Color('#2563eb');
    globeMaterial.shininess = 38;
    globeMaterial.emissive = new THREE.Color('#07142b');
    globeMaterial.emissiveIntensity = 0.14;

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('/textures/earth-water.png', (waterTex) => {
      globeMaterial.specularMap = waterTex;
      globeMaterial.needsUpdate = true;
    });

    // Dynamic oblique directional sunlight that tracks camera azimuth so mountain ranges
    // (Alps, Himalayas, Andes, Rockies) always cast crisp 3D relief shadows from every hemisphere
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.35);
    const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.05);
    sunLight.position.set(160, 110, 180);
    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.75);
    rimLight.position.set(-180, -60, -140);
    globe.lights([ambientLight, sunLight, rimLight]);

    const updateObliqueSun = () => {
      const camPos = globe.camera().position;
      const forward = camPos.clone().normalize();
      const up = new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(up, forward).normalize();
      if (right.lengthSq() < 0.001) right.set(1, 0, 0);
      // Offset sun ~32° to the upper-right of the viewer for dramatic mountain shading & sea glint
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
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.38;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 135;
    controls.maxDistance = 560;

    const handleControlStart = () => {
      onUserInteractRef.current?.();
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', updateObliqueSun);

    // Set initial camera looking across Europe, Mediterranean, Africa & Asia
    globe.pointOfView(
      { lat: 26, lng: 18, altitude: isMobile ? 2.85 : 2.25 },
      900
    );
    updateObliqueSun();

    // Keep canvas crisp on resize / mobile orientation changes
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 0 && h > 0) {
          globe.width(w).height(h);
        }
      }
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', updateObliqueSun);
      globe._destructor();
      globeRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countries]);

  // Sync auto-rotate & pick cursor
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    globe.controls().autoRotate = autoRotate && !selectedCity && !pickCoordsMode;
  }, [autoRotate, selectedCity, pickCoordsMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.style.cursor = pickCoordsMode ? 'crosshair' : 'grab';
  }, [pickCoordsMode]);

  // Update country polygon colors & elevation whenever filters, tier, or colorMode change!
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const getCapColor = (obj: object) => {
      const feat = obj as CountryFeature;
      const iso = feat.properties.isoA3;
      const zoneId = feat.properties.zoneId;
      const isSelectedCountry = selectedCity?.countryIsoA3 === iso;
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
          return getCostHeatmapColor(zCost, tier, filtersActive && !zoneHasMatches ? 0.05 : 0.18);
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
        return hexToRgba(zColor, hasAnyCities ? 0.36 : 0.2);
      }

      // Default: 'match' mode ("Idea di Viaggio") on Physical HD Earth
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

      // Idle Physical HD state: nearly crystal-clear so Blue Marble terrain, bathymetry & mountains shine
      return 'rgba(15, 23, 42, 0.01)';
    };

    const getStrokeColor = (obj: object) => {
      const feat = obj as CountryFeature;
      const iso = feat.properties.isoA3;
      const zoneId = feat.properties.zoneId;
      if (selectedCity?.countryIsoA3 === iso) {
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
      if (selectedCity?.countryIsoA3 === iso) return 0.02;

      const hasMatchedCities = (geoLookup.matchingByIso.get(iso)?.length ?? 0) > 0;
      const zoneHasMatches = zoneId
        ? (geoLookup.matchingByZone.get(zoneId)?.length ?? 0) > 0
        : false;

      if (colorMode === 'match' && filtersActive) {
        if (hasMatchedCities) return 0.018;
        if (zoneHasMatches) return 0.008;
        return 0.003;
      }
      if (colorMode === 'heatmap') {
        return geoLookup.avgCostByIso.has(iso) ? 0.014 : 0.005;
      }
      if (colorMode === 'zones') {
        if (activeZoneFilter !== 'all' && zoneId === activeZoneFilter) return 0.018;
        return geoLookup.citiesByIso.has(iso) ? 0.012 : 0.005;
      }
      // Keep polygons flush when idle so 3D mountain relief & coastlines stay sharp
      return 0.003;
    };

    globe
      .polygonCapColor(getCapColor)
      .polygonSideColor(() => 'rgba(56, 189, 248, 0.14)')
      .polygonStrokeColor(getStrokeColor)
      .polygonAltitude(getAltitude);
  }, [
    geoLookup,
    colorMode,
    filtersActive,
    activeZoneFilter,
    selectedCity,
    tier,
  ]);

  // Update interactive city HTML markers with zoom-aware & collision-aware LOD
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const candidateCities = onlyMatchingOnGlobe
      ? cities.filter((c) => matchingCityIds.has(c.id))
      : cities;

    // If user applied a tight filter (<= 16 matching cities), reveal all matching cities even from far zoom
    const narrowFilterActive = filtersActive && matchingCityIds.size <= 16;

    // Angular minimum spacing (degrees) to avoid pin overlap when space is tight
    const minSpacingDeg =
      zoomTier === 'close'
        ? isMobile
          ? 0.9
          : 0.6
        : zoomTier === 'mid'
          ? isMobile
            ? 3.8
            : 2.4
          : isMobile
            ? 10.5
            : 6.5;

    const pinnedPriorityIds = new Set<string>([
      ...(selectedCity ? [selectedCity.id] : []),
      ...tripCityIds,
      ...compareCityIds,
    ]);

    // Sort highest-priority pins first so they win tight screen space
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

    const visibleCities: City[] = [];
    for (const city of prioritized) {
      const isForced =
        pinnedPriorityIds.has(city.id) ||
        (narrowFilterActive && matchingCityIds.has(city.id));
      const isMajor = (city.prominence ?? 'major') === 'major';

      // At global zoom, hide secondary cities unless forced by selection/narrow filter
      if (zoomTier === 'far' && !isMajor && !isForced) {
        continue;
      }

      // Spatial collision decluttering (never suppress forced/selected pins)
      if (!isForced) {
        const collides = visibleCities.some(
          (placed) => angularDistanceDeg(placed.coordinates, city.coordinates) < minSpacingDeg
        );
        if (collides) continue;
      }

      visibleCities.push(city);
    }

    const totalRelevant = filtersActive
      ? candidateCities.filter((c) => matchingCityIds.has(c.id)).length
      : candidateCities.length;
    const shownRelevant = filtersActive
      ? visibleCities.filter((c) => matchingCityIds.has(c.id)).length
      : visibleCities.length;
    onHiddenCountChangeRef.current?.(Math.max(0, totalRelevant - shownRelevant));

    globe
      .htmlElementsData(visibleCities)
      .htmlLat((d: unknown) => (d as City).coordinates.lat)
      .htmlLng((d: unknown) => (d as City).coordinates.lng)
      .htmlAltitude((d: unknown) => {
        const city = d as City;
        if (selectedCity?.id === city.id) return 0.055;
        if (filtersActive && matchingCityIds.has(city.id)) return 0.04;
        return 0.025;
      })
      .htmlElement((d: unknown) => {
        const city = d as City;
        const isMatched = matchingCityIds.has(city.id);
        const isSelected = selectedCity?.id === city.id;
        const isTrip = tripCityIds.includes(city.id);
        const tripCost = getCityTripCostEur(city, tier, city.idealDays);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-city-id', city.id);
        btn.className = [
          'globe-pin-btn',
          isSelected ? 'is-selected' : '',
          filtersActive && !isMatched && !isSelected ? 'is-dimmed' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const dot = document.createElement('span');
        dot.className = `globe-pin-dot ${city.isCapital ? 'is-capital' : 'is-iconic'}`;

        if (isSelected || (filtersActive && isMatched) || isTrip) {
          const pulse = document.createElement('span');
          pulse.className = 'pin-pulse';
          pulse.style.background = isSelected
            ? '#67e8f9'
            : isTrip
              ? '#fbbf24'
              : '#34d399';
          btn.appendChild(pulse);
        }

        const label = document.createElement('span');
        label.textContent = city.name[lang];

        const price = document.createElement('span');
        price.className = 'globe-pin-price';
        price.textContent = formatMoney(tripCost, currency);

        btn.appendChild(dot);
        btn.appendChild(label);
        btn.appendChild(price);

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          onSelectCityRef.current(city);
        });

        return btn;
      });
  }, [
    cities,
    matchingCityIds,
    selectedCity,
    onlyMatchingOnGlobe,
    filtersActive,
    tier,
    currency,
    lang,
    tripCityIds,
    compareCityIds,
    zoomTier,
    isMobile,
  ]);

  // Pulsing rings for selected city or active trip stops
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const rings: Array<{ lat: number; lng: number; maxR: number; color: string }> = [];
    if (selectedCity) {
      rings.push({
        lat: selectedCity.coordinates.lat,
        lng: selectedCity.coordinates.lng,
        maxR: 6.5,
        color: 'rgba(56, 189, 248, ',
      });
    }
    for (const id of tripCityIds) {
      if (id === selectedCity?.id) continue;
      const city = cities.find((c) => c.id === id);
      if (city) {
        rings.push({
          lat: city.coordinates.lat,
          lng: city.coordinates.lng,
          maxR: 4.2,
          color: 'rgba(251, 191, 36, ',
        });
      }
    }
    globe.ringsData(rings);
  }, [selectedCity, tripCityIds, cities]);

  // Animated 3D flight arcs for My Trip route or active comparison pair
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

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
  }, [tripCityIds, compareCityIds, cities, lang]);

  return (
    <div className="relative isolate z-0 w-full h-full overflow-hidden cosmic-bg">
      <div className="pointer-events-none absolute inset-0 starfield opacity-70" />

      {webglReady ? (
        <div
          ref={containerRef}
          className="relative w-full h-full"
          aria-label="3D Interactive BudgetAtlas Globe"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center">
          <div className="glass-panel max-w-md rounded-2xl p-6">
            <p className="font-display text-lg font-semibold text-white">
              WebGL non disponibile
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Abilita l’accelerazione hardware nel browser per esplorare il globo 3D interattivo.
            </p>
          </div>
        </div>
      )}

      {/* Subtle hovered country badge */}
      {hoveredCountryLabel && (
        <div className="pointer-events-none fixed bottom-20 left-1/2 z-20 hidden -translate-x-1/2 md:flex items-center gap-2.5 rounded-full glass-pill px-4 py-1.5 text-xs text-slate-100">
          <span className="font-semibold text-white">{hoveredCountryLabel.name}</span>
          {hoveredCountryLabel.zoneName && (
            <span className="text-slate-400">· {hoveredCountryLabel.zoneName}</span>
          )}
          {hoveredCountryLabel.totalCount > 0 && (
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
              {hoveredCountryLabel.matchedCount}/{hoveredCountryLabel.totalCount}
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
