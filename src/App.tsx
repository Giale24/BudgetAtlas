import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CityDrawer } from './components/CityDrawer';
import { FilterPanel } from './components/FilterPanel';
import { Globe3D, type GlobeHandle } from './components/Globe3D';
import { GlobeControls, type ActiveFilterChip } from './components/GlobeControls';
import { ToastBar, type ToastMessage } from './components/ToastBar';
import { TopBar } from './components/TopBar';
import { IS_ADMIN_ENABLED } from './config/features';
import {
  BUILT_IN_CITIES,
  loadCustomCities,
  saveCustomCities,
} from './data/registry';
import { ZONE_MAP } from './data/zones';
import { TIER_LABELS, UI_COPY, VIBE_LABELS } from './i18n/translations';
import type {
  City,
  CurrencyCode,
  FilterState,
  GlobeColorMode,
  Language,
  TravelTier,
  TripStop,
  VibeTag,
  ZoneId,
  ZoneMeta,
} from './types/atlas';
import {
  BUDGET_UNLIMITED_EUR,
  budgetEurToSlider,
  formatDisplayAmount,
  hasActiveFilters,
  matchesFilters,
  snapBudgetEurToCurrency,
} from './utils/costs';

const BrowseListDrawer = lazy(() =>
  import('./components/BrowseListDrawer').then((m) => ({
    default: m.BrowseListDrawer,
  }))
);
const CompareModal = lazy(() =>
  import('./components/CompareModal').then((m) => ({ default: m.CompareModal }))
);
const TripDrawer = lazy(() =>
  import('./components/TripDrawer').then((m) => ({ default: m.TripDrawer }))
);
const SourcesModal = lazy(() =>
  import('./components/SourcesModal').then((m) => ({ default: m.SourcesModal }))
);
const AddCityModal = lazy(() =>
  import('./components/AddCityModal').then((m) => ({ default: m.AddCityModal }))
);

const TRIP_STORAGE_KEY = 'budget-atlas:trip-stops:v1';
const PREFS_STORAGE_KEY = 'budget-atlas:prefs:v2';
const VALID_VIBES = new Set<VibeTag>([
  'culture',
  'food',
  'nature',
  'beach',
  'history',
  'nightlife',
  'adventure',
  'architecture',
]);

const DEFAULT_FILTERS: FilterState = {
  zoneId: 'all',
  typeFilter: 'all',
  maxTripBudgetEur: BUDGET_UNLIMITED_EUR,
  durationPreset: 'all',
  vibes: [],
  onlyMatchingOnGlobe: false,
};

interface StoredPrefs {
  lang?: Language;
  currency?: CurrencyCode;
  tier?: TravelTier;
  colorMode?: GlobeColorMode;
  filters?: Partial<FilterState>;
  compareCityIds?: string[];
}

function loadInitialPrefs(): {
  lang: Language;
  currency: CurrencyCode;
  tier: TravelTier;
  colorMode: GlobeColorMode;
  filters: FilterState;
  compareCityIds: string[];
  initialCityId: string | null;
  initialDays: number | null;
  shouldAutoOpenCompare: boolean;
} {
  let stored: StoredPrefs = {};
  if (typeof window !== 'undefined') {
    try {
      const raw =
        window.localStorage.getItem(PREFS_STORAGE_KEY) ??
        window.localStorage.getItem('budget-atlas:prefs:v1');
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          stored = parsed as StoredPrefs;
        }
      }
    } catch {
      // ignore storage errors
    }

    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    const urlCurrency = params.get('currency')?.toUpperCase();
    const urlTier = params.get('tier');
    const urlCity = params.get('city');
    const urlDaysRaw = params.get('days');
    const urlCompare = params.get('compare');

    const lang: Language =
      urlLang === 'en' || urlLang === 'it'
        ? urlLang
        : stored.lang === 'en' || stored.lang === 'it'
          ? stored.lang
          : 'it';
    const currency: CurrencyCode =
      urlCurrency === 'EUR' || urlCurrency === 'USD' || urlCurrency === 'GBP'
        ? urlCurrency
        : stored.currency === 'EUR' || stored.currency === 'USD' || stored.currency === 'GBP'
          ? stored.currency
          : 'EUR';
    const tier: TravelTier =
      urlTier === 'budget' || urlTier === 'comfort' || urlTier === 'luxury'
        ? urlTier
        : stored.tier === 'budget' || stored.tier === 'comfort' || stored.tier === 'luxury'
          ? stored.tier
          : 'comfort';
    const colorMode: GlobeColorMode =
      stored.colorMode === 'match' ||
      stored.colorMode === 'heatmap' ||
      stored.colorMode === 'zones'
        ? stored.colorMode
        : 'match';

    const sf = stored.filters ?? {};
    const rawBudget =
      typeof sf.maxTripBudgetEur === 'number' && sf.maxTripBudgetEur >= 150
        ? snapBudgetEurToCurrency(sf.maxTripBudgetEur, currency)
        : BUDGET_UNLIMITED_EUR;

    const validatedZoneId: ZoneId | 'all' =
      typeof sf.zoneId === 'string' && sf.zoneId in ZONE_MAP
        ? (sf.zoneId as ZoneId)
        : DEFAULT_FILTERS.zoneId;
    const validatedVibes: VibeTag[] = Array.isArray(sf.vibes)
      ? sf.vibes.filter(
          (v): v is VibeTag => typeof v === 'string' && VALID_VIBES.has(v as VibeTag)
        )
      : [];

    const baseFilters: FilterState = {
      zoneId: validatedZoneId,
      typeFilter:
        sf.typeFilter === 'capital' || sf.typeFilter === 'iconic' ? sf.typeFilter : 'all',
      maxTripBudgetEur: rawBudget,
      durationPreset:
        sf.durationPreset === 'short' ||
        sf.durationPreset === 'medium' ||
        sf.durationPreset === 'long'
          ? sf.durationPreset
          : 'all',
      vibes: validatedVibes,
      onlyMatchingOnGlobe: false,
    };

    const filters: FilterState = {
      ...baseFilters,
      onlyMatchingOnGlobe: Boolean(sf.onlyMatchingOnGlobe) && hasActiveFilters(baseFilters),
    };

    const rawCompare = urlCompare
      ? urlCompare
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : Array.isArray(stored.compareCityIds)
        ? stored.compareCityIds.filter((x): x is string => typeof x === 'string')
        : [];

    const parsedDays = urlDaysRaw ? Number.parseInt(urlDaysRaw, 10) : NaN;
    const initialDays =
      Number.isFinite(parsedDays) && parsedDays >= 1 && parsedDays <= 21
        ? parsedDays
        : null;

    return {
      lang,
      currency,
      tier,
      colorMode,
      filters,
      compareCityIds: rawCompare.slice(0, 3),
      initialCityId: urlCity || null,
      initialDays,
      shouldAutoOpenCompare: Boolean(urlCompare && !urlCity && rawCompare.length > 0),
    };
  }

  return {
    lang: 'it',
    currency: 'EUR',
    tier: 'comfort',
    colorMode: 'match',
    filters: DEFAULT_FILTERS,
    compareCityIds: [],
    initialCityId: null,
    initialDays: null,
    shouldAutoOpenCompare: false,
  };
}

function loadTripStops(validIds: Set<string>): TripStop[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(TRIP_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const stops: TripStop[] = [];
    for (const s of parsed) {
      if (
        !s ||
        typeof s !== 'object' ||
        typeof (s as TripStop).cityId !== 'string' ||
        typeof (s as TripStop).days !== 'number'
      ) {
        continue;
      }
      const { cityId, days } = s as TripStop;
      if (
        !validIds.has(cityId) ||
        seen.has(cityId) ||
        !Number.isFinite(days) ||
        days < 1 ||
        days > 21
      ) {
        continue;
      }
      seen.add(cityId);
      stops.push({ cityId, days: Math.round(days) });
    }
    return stops;
  } catch {
    return [];
  }
}

export function App() {
  const globeRef = useRef<GlobeHandle | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didFlyInitialCityRef = useRef(false);

  const initialPrefs = useMemo(() => loadInitialPrefs(), []);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [lang, setLang] = useState<Language>(initialPrefs.lang);
  const [currency, setCurrency] = useState<CurrencyCode>(initialPrefs.currency);
  const [tier, setTier] = useState<TravelTier>(initialPrefs.tier);
  const [colorMode, setColorMode] = useState<GlobeColorMode>(initialPrefs.colorMode);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);

  const [customCities, setCustomCities] = useState<City[]>(() =>
    IS_ADMIN_ENABLED ? loadCustomCities() : []
  );
  const allCities = useMemo(
    () => (IS_ADMIN_ENABLED ? [...BUILT_IN_CITIES, ...customCities] : BUILT_IN_CITIES),
    [customCities]
  );

  const validCityIdSet = useMemo(() => new Set(allCities.map((c) => c.id)), [allCities]);

  const [filters, setFilters] = useState<FilterState>(initialPrefs.filters);
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const [browseOpen, setBrowseOpen] = useState<boolean>(false);
  const [browseMounted, setBrowseMounted] = useState<boolean>(false);
  const [browseResetKey, setBrowseResetKey] = useState<number>(0);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(() =>
    initialPrefs.initialCityId && validCityIdSet.has(initialPrefs.initialCityId)
      ? initialPrefs.initialCityId
      : null
  );
  const [drawerDays, setDrawerDays] = useState<number | null>(initialPrefs.initialDays);
  const [openedFromTrip, setOpenedFromTrip] = useState<boolean>(false);
  const [openedFromBrowse, setOpenedFromBrowse] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(
    Boolean(initialPrefs.initialCityId || initialPrefs.shouldAutoOpenCompare)
  );
  const [compareOpen, setCompareOpen] = useState<boolean>(
    initialPrefs.shouldAutoOpenCompare
  );
  const [compareMounted, setCompareMounted] = useState<boolean>(
    initialPrefs.shouldAutoOpenCompare
  );
  const [compareInitialTab, setCompareInitialTab] = useState<'zones' | 'cities'>(
    initialPrefs.shouldAutoOpenCompare ? 'cities' : 'zones'
  );
  const [compareCityIds, setCompareCityIds] = useState<string[]>(() =>
    initialPrefs.compareCityIds.filter((id) => validCityIdSet.has(id))
  );
  const [tripOpen, setTripOpen] = useState(false);
  const [tripMounted, setTripMounted] = useState(false);
  const [tripStops, setTripStops] = useState<TripStop[]>(() =>
    loadTripStops(validCityIdSet)
  );
  const [addCityOpen, setAddCityOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [sourcesMounted, setSourcesMounted] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [hiddenByZoomCount, setHiddenByZoomCount] = useState(0);
  const [pickCoordsMode, setPickCoordsMode] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const t = UI_COPY[lang];

  const showToast = useCallback(
    (msg: Omit<ToastMessage, 'id'>, durationMs = 4200) => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ ...msg, id: Date.now() });
      toastTimerRef.current = setTimeout(() => setToast(null), durationMs);
    },
    []
  );

  // Notify if a shared URL pointed to a non-existent ?city=
  useEffect(() => {
    if (
      initialPrefs.initialCityId &&
      !validCityIdSet.has(initialPrefs.initialCityId)
    ) {
      showToast({
        text: UI_COPY[initialPrefs.lang].cityNotFoundToast(initialPrefs.initialCityId),
        tone: 'warning',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY[lang].docTitle;
  }, [lang]);

  const selectedCity = useMemo(
    () => allCities.find((c) => c.id === selectedCityId) ?? null,
    [allCities, selectedCityId]
  );

  // Persist preferences, filters & colorMode + sync shareable URL query params
  useEffect(() => {
    try {
      window.localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({ lang, currency, tier, colorMode, filters, compareCityIds })
      );
    } catch {
      // ignore storage errors
    }

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (lang !== 'it') url.searchParams.set('lang', lang);
      else url.searchParams.delete('lang');
      if (currency !== 'EUR') url.searchParams.set('currency', currency);
      else url.searchParams.delete('currency');
      if (tier !== 'comfort') url.searchParams.set('tier', tier);
      else url.searchParams.delete('tier');
      if (selectedCity) {
        url.searchParams.set('city', selectedCity.id);
        if (drawerDays && drawerDays !== selectedCity.idealDays) {
          url.searchParams.set('days', String(drawerDays));
        } else {
          url.searchParams.delete('days');
        }
      } else {
        url.searchParams.delete('city');
        url.searchParams.delete('days');
      }
      if (compareOpen && compareCityIds.length > 0) {
        url.searchParams.set('compare', compareCityIds.join(','));
      } else {
        url.searchParams.delete('compare');
      }
      window.history.replaceState({}, '', url.toString());
    }
  }, [lang, currency, tier, colorMode, filters, compareOpen, compareCityIds, selectedCity, drawerDays]);

  useEffect(() => {
    if (IS_ADMIN_ENABLED) saveCustomCities(customCities);
  }, [customCities]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(tripStops));
    } catch {
      // ignore storage errors
    }
  }, [tripStops]);

  const selectedCityTripDays = useMemo(() => {
    if (!selectedCityId) return null;
    const stop = tripStops.find((s) => s.cityId === selectedCityId);
    return stop ? stop.days : null;
  }, [tripStops, selectedCityId]);

  const matchingCities = useMemo(
    () => allCities.filter((c) => matchesFilters(c, filters, tier)),
    [allCities, filters, tier]
  );

  const matchingCityIds = useMemo(
    () => new Set(matchingCities.map((c) => c.id)),
    [matchingCities]
  );

  const matchedZoneCount = useMemo(
    () => new Set(matchingCities.map((c) => c.zoneId)).size,
    [matchingCities]
  );

  const filtersActive = useMemo(() => hasActiveFilters(filters), [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.zoneId !== 'all') count++;
    if (filters.typeFilter !== 'all') count++;
    if (filters.maxTripBudgetEur < BUDGET_UNLIMITED_EUR) count++;
    if (filters.durationPreset !== 'all') count++;
    count += filters.vibes.length;
    return count;
  }, [filters]);

  const updateFiltersSafely = useCallback(
    (nextOrUpdater: FilterState | ((prev: FilterState) => FilterState)) => {
      setFilters((prev) => {
        const next =
          typeof nextOrUpdater === 'function' ? nextOrUpdater(prev) : nextOrUpdater;
        if (!hasActiveFilters(next) && next.onlyMatchingOnGlobe) {
          return { ...next, onlyMatchingOnGlobe: false };
        }
        return next;
      });
    },
    []
  );

  // Removable chips mirrored on the globe HUD whenever FilterPanel is closed
  const activeFilterChips = useMemo<ActiveFilterChip[]>(() => {
    const chips: ActiveFilterChip[] = [];
    if (filters.maxTripBudgetEur < BUDGET_UNLIMITED_EUR) {
      const capStr = formatDisplayAmount(
        budgetEurToSlider(filters.maxTripBudgetEur, currency),
        currency,
        lang
      );
      chips.push({
        id: 'budget',
        label: t.budgetChip(capStr),
        onRemove: () =>
          updateFiltersSafely((prev) => ({
            ...prev,
            maxTripBudgetEur: BUDGET_UNLIMITED_EUR,
          })),
      });
    }
    if (filters.zoneId !== 'all') {
      chips.push({
        id: 'zone',
        label: ZONE_MAP[filters.zoneId].shortName[lang],
        onRemove: () => updateFiltersSafely((prev) => ({ ...prev, zoneId: 'all' })),
      });
    }
    if (filters.typeFilter !== 'all') {
      chips.push({
        id: 'type',
        label: filters.typeFilter === 'capital' ? t.capitalsOnly : t.iconicOnly,
        onRemove: () => updateFiltersSafely((prev) => ({ ...prev, typeFilter: 'all' })),
      });
    }
    if (filters.durationPreset !== 'all') {
      const durLabel =
        filters.durationPreset === 'short'
          ? t.durationShort
          : filters.durationPreset === 'medium'
            ? t.durationMedium
            : t.durationLong;
      chips.push({
        id: 'duration',
        label: durLabel,
        onRemove: () =>
          updateFiltersSafely((prev) => ({ ...prev, durationPreset: 'all' })),
      });
    }
    for (const vibe of filters.vibes) {
      chips.push({
        id: `vibe-${vibe}`,
        label: VIBE_LABELS[lang][vibe],
        onRemove: () =>
          updateFiltersSafely((prev) => ({
            ...prev,
            vibes: prev.vibes.filter((v) => v !== vibe),
          })),
      });
    }
    return chips;
  }, [filters, currency, lang, t, updateFiltersSafely]);

  const isFullscreenModalOpen =
    compareOpen ||
    sourcesOpen ||
    addCityOpen ||
    (isMobile && (filterOpen || browseOpen || tripOpen || Boolean(selectedCity)));

  const flyToCityFraming = useCallback((city: City, mobile: boolean) => {
    // On desktop, offset camera target slightly eastward so the pin sits heroically left-of-center beside CityDrawer
    const lngOffset = mobile ? 0 : 10;
    globeRef.current?.flyTo(
      city.coordinates.lat,
      city.coordinates.lng + lngOffset,
      mobile ? 1.32 : 1.18,
      950
    );
  }, []);

  const handleGlobeReady = useCallback(() => {
    if (didFlyInitialCityRef.current) return;
    if (!initialPrefs.initialCityId) return;
    const target = allCities.find((c) => c.id === initialPrefs.initialCityId);
    if (target) {
      didFlyInitialCityRef.current = true;
      flyToCityFraming(target, window.innerWidth < 768);
    }
  }, [allCities, initialPrefs.initialCityId, flyToCityFraming]);

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    // Keep stored EUR cap snapped to the new currency's round step so display & filter never diverge
    setFilters((prev) => ({
      ...prev,
      maxTripBudgetEur: snapBudgetEurToCurrency(prev.maxTripBudgetEur, nextCurrency),
    }));
  };

  const handleSelectCity = (city: City, source?: 'trip' | 'browse') => {
    setHasInteracted(true);
    setSelectedCityId(city.id);
    setDrawerDays(null);
    setOpenedFromTrip(source === 'trip');
    setOpenedFromBrowse(source === 'browse');
    setTripOpen(false);
    setAutoRotate(false);
    setLiveAnnouncement(t.cityOpenedAnnounce(city.name[lang]));
    // Prevent dual sidebars squeezing the globe on 1440px and smaller screens
    if (isMobile || window.innerWidth <= 1536) {
      setFilterOpen(false);
      setBrowseOpen(false);
    }
    flyToCityFraming(city, isMobile);
  };

  const handleFocusZone = (zone: ZoneMeta) => {
    setHasInteracted(true);
    setAutoRotate(false);
    globeRef.current?.flyTo(
      zone.camera.lat,
      zone.camera.lng,
      isMobile ? zone.camera.altitude + 0.45 : zone.camera.altitude,
      950
    );
  };

  const handleSelectZoneFromSearchOrCompare = (zone: ZoneMeta) => {
    updateFiltersSafely((prev) => ({ ...prev, zoneId: zone.id }));
    handleFocusZone(zone);
  };

  const handleChangeTierWithFeedback = (nextTier: TravelTier, announceToast = false) => {
    if (nextTier === tier) return;
    setTier(nextTier);
    if (announceToast) {
      showToast({
        text: t.tierChangedToast(TIER_LABELS[lang][nextTier].label),
        tone: 'info',
      });
    }
  };

  const handleToggleCompare = (cityId: string) => {
    const targetCity = allCities.find((c) => c.id === cityId);
    setCompareCityIds((prev) => {
      if (prev.includes(cityId)) {
        return prev.filter((id) => id !== cityId);
      }
      if (prev.length >= 3) {
        const snapshot = [...prev];
        const evicted = allCities.find((c) => c.id === prev[0]);
        if (evicted && targetCity) {
          showToast(
            {
              text: t.compareReplacedToast(evicted.name[lang], targetCity.name[lang]),
              tone: 'info',
              actionLabel: t.compareReplacedUndo,
              onAction: () => setCompareCityIds(snapshot),
            },
            5500
          );
        }
        return [...prev.slice(1), cityId];
      }
      return [...prev, cityId];
    });
  };

  const handleToggleTrip = (city: City, days: number) => {
    const exists = tripStops.some((s) => s.cityId === city.id);
    if (exists) {
      handleRemoveSingleStop(city.id);
      return;
    }
    setTripStops((prev) => [...prev, { cityId: city.id, days }]);
    showToast({
      text: t.tripAddedToast(city.name[lang], days),
      tone: 'success',
    });
  };

  const handleUpdateTripDaysFromDrawer = (city: City, days: number) => {
    setTripStops((prev) =>
      prev.map((s) => (s.cityId === city.id ? { ...s, days } : s))
    );
    showToast({
      text: t.tripUpdatedToast(city.name[lang], days),
      tone: 'success',
    });
  };

  const handleMoveTripStop = (index: number, direction: -1 | 1) => {
    setTripStops((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleRemoveSingleStop = (cityId: string) => {
    const snapshot = [...tripStops];
    const city = allCities.find((c) => c.id === cityId);
    setTripStops((prev) => prev.filter((s) => s.cityId !== cityId));
    if (city) {
      showToast(
        {
          text:
            lang === 'it'
              ? `${city.name.it} rimossa dall'itinerario`
              : `Removed ${city.name.en} from itinerary`,
          tone: 'info',
          actionLabel: t.undo,
          onAction: () => setTripStops(snapshot),
        },
        5500
      );
    }
  };

  const handleClearTrip = () => {
    const snapshot = [...tripStops];
    if (snapshot.length === 0) return;
    setTripStops([]);
    showToast(
      {
        text: t.tripClearedToast,
        tone: 'info',
        actionLabel: t.undo,
        onAction: () => setTripStops(snapshot),
      },
      6000
    );
  };

  // Build a clean city-focused shareable URL (with customized days, without unrelated compare IDs)
  const handleCopyCityLink = async (days: number) => {
    if (!selectedCity) return;
    try {
      const shareUrl = new URL(window.location.origin + window.location.pathname);
      shareUrl.searchParams.set('city', selectedCity.id);
      if (days !== selectedCity.idealDays) {
        shareUrl.searchParams.set('days', String(days));
      }
      if (lang !== 'it') shareUrl.searchParams.set('lang', lang);
      if (currency !== 'EUR') shareUrl.searchParams.set('currency', currency);
      if (tier !== 'comfort') shareUrl.searchParams.set('tier', tier);
      await navigator.clipboard.writeText(shareUrl.toString());
      showToast({ text: t.linkCopied, tone: 'success' });
    } catch {
      showToast({ text: t.linkCopyFailed, tone: 'info' });
    }
  };

  // Build a clean compare shareable URL
  const handleCopyCompareLink = async () => {
    if (compareCityIds.length === 0) return;
    try {
      const shareUrl = new URL(window.location.origin + window.location.pathname);
      shareUrl.searchParams.set('compare', compareCityIds.join(','));
      if (lang !== 'it') shareUrl.searchParams.set('lang', lang);
      if (currency !== 'EUR') shareUrl.searchParams.set('currency', currency);
      if (tier !== 'comfort') shareUrl.searchParams.set('tier', tier);
      await navigator.clipboard.writeText(shareUrl.toString());
      showToast({ text: t.linkCopied, tone: 'success' });
    } catch {
      showToast({ text: t.linkCopyFailed, tone: 'info' });
    }
  };

  const handleAddCustomCity = (city: City) => {
    setCustomCities((prev) => [...prev, city]);
    setPickedCoords(null);
    setTimeout(() => {
      handleSelectCity(city);
    }, 300);
  };

  const handleDeleteCustomCity = (cityId: string) => {
    setCustomCities((prev) => prev.filter((c) => c.id !== cityId));
    if (selectedCityId === cityId) setSelectedCityId(null);
    setTripStops((prev) => prev.filter((s) => s.cityId !== cityId));
    setCompareCityIds((prev) => prev.filter((id) => id !== cityId));
  };

  const handleImportCities = (imported: City[]) => {
    setCustomCities((prev) => {
      const existingIds = new Set(prev.map((c) => c.id));
      const fresh = imported.filter((c) => !existingIds.has(c.id));
      return [...prev, ...fresh];
    });
  };

  const openBrowse = (clearSearch = false) => {
    setHasInteracted(true);
    setBrowseMounted(true);
    setFilterOpen(false);
    setTripOpen(false);
    if (clearSearch) setBrowseResetKey((k) => k + 1);
    setBrowseOpen(true);
  };

  const closeBrowseExplicitly = () => {
    setBrowseOpen(false);
    setBrowseResetKey((k) => k + 1);
  };

  const openTrip = () => {
    setHasInteracted(true);
    setTripMounted(true);
    setSelectedCityId(null);
    setOpenedFromTrip(false);
    setOpenedFromBrowse(false);
    setFilterOpen(false);
    setBrowseOpen(false);
    setTripOpen(true);
  };

  const openSources = () => {
    setSourcesMounted(true);
    setSourcesOpen(true);
  };

  const openCompareModal = (preferredTab?: 'zones' | 'cities') => {
    setHasInteracted(true);
    const resolvedTab =
      preferredTab ?? (compareCityIds.length > 0 ? 'cities' : 'zones');
    setCompareInitialTab(resolvedTab);
    setCompareMounted(true);
    setCompareOpen(true);
  };

  const handleResetHome = () => {
    setSelectedCityId(null);
    setOpenedFromTrip(false);
    setOpenedFromBrowse(false);
    setFilterOpen(false);
    closeBrowseExplicitly();
    setTripOpen(false);
    setHelpOpen(false);
    globeRef.current?.resetView();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh w-screen overflow-hidden bg-[#050814] select-none">
        {/* Skip link for keyboard & screen-reader users */}
        <a
          href="#atlas-main"
          onClick={(e) => {
            e.preventDefault();
            openBrowse();
          }}
          className="skip-link"
        >
          {t.skipToList}
        </a>

        {/* Polite global screen-reader announcements */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {liveAnnouncement}
        </div>

        {/* Top Header landmark sibling of <main> */}
        <TopBar
          cities={allCities}
          lang={lang}
          currency={currency}
          tier={tier}
          colorMode={colorMode}
          isMobile={isMobile}
          isAnyModalOpen={isFullscreenModalOpen}
          compareCount={compareCityIds.length}
          tripCount={tripStops.length}
          activeFilterCount={activeFilterCount}
          filterOpen={filterOpen}
          browseOpen={browseOpen}
          compareOpen={compareOpen}
          tripOpen={tripOpen}
          helpOpen={helpOpen}
          onResetHome={handleResetHome}
          onToggleFilter={() => {
            setHasInteracted(true);
            setBrowseOpen(false);
            setFilterOpen((v) => !v);
          }}
          onLangChange={setLang}
          onCurrencyChange={handleCurrencyChange}
          onChangeTier={(nextTier) => handleChangeTierWithFeedback(nextTier, true)}
          onToggleHelp={() => setHelpOpen((v) => !v)}
          onSelectCity={(c) => handleSelectCity(c)}
          onSelectZone={handleSelectZoneFromSearchOrCompare}
          onOpenBrowseList={() => openBrowse(false)}
          onOpenCompare={() => openCompareModal()}
          onOpenTrip={openTrip}
          onOpenAddCity={IS_ADMIN_ENABLED ? () => setAddCityOpen(true) : undefined}
        />

        <main id="atlas-main" className="relative h-full w-full">
          {/* 3D Interactive Physical HD Globe Viewport */}
          <Globe3D
            ref={globeRef}
            cities={allCities}
            matchingCityIds={matchingCityIds}
            selectedCity={selectedCity}
            activeZoneFilter={filters.zoneId}
            filtersActive={filtersActive}
            onlyMatchingOnGlobe={filters.onlyMatchingOnGlobe}
            colorMode={colorMode}
            tier={tier}
            currency={currency}
            lang={lang}
            autoRotate={autoRotate}
            tripCityIds={tripStops.map((s) => s.cityId)}
            compareCityIds={compareCityIds}
            isMobile={isMobile}
            paused={isFullscreenModalOpen}
            pickCoordsMode={IS_ADMIN_ENABLED && pickCoordsMode}
            onSelectCity={(c) => handleSelectCity(c)}
            onPickCoords={(coords) => {
              setPickedCoords(coords);
              setPickCoordsMode(false);
              setAddCityOpen(true);
            }}
            onUserInteract={() => {
              setHasInteracted(true);
              if (autoRotate) setAutoRotate(false);
            }}
            onHiddenCountChange={setHiddenByZoomCount}
            onOpenBrowseList={() => openBrowse(false)}
            onGlobeReady={handleGlobeReady}
          />

          {/* Left Filter & Zone Highlight Panel */}
          <FilterPanel
            open={filterOpen}
            isMobile={isMobile}
            filters={filters}
            colorMode={colorMode}
            tier={tier}
            currency={currency}
            lang={lang}
            matchedCount={matchingCities.length}
            totalCount={allCities.length}
            matchedZoneCount={matchedZoneCount}
            onClose={() => setFilterOpen(false)}
            onChangeFilters={updateFiltersSafely}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onChangeColorMode={setColorMode}
            onChangeTier={setTier}
            onFocusZone={handleFocusZone}
          />

          {/* Keyboard-Accessible Browse & Sort Destination List Drawer (lazy) */}
          <Suspense fallback={null}>
            {(browseMounted || browseOpen) && (
              <BrowseListDrawer
                open={browseOpen}
                isMobile={isMobile}
                cities={matchingCities}
                totalCitiesCount={allCities.length}
                filtersActive={filtersActive}
                tier={tier}
                currency={currency}
                lang={lang}
                resetSearchKey={browseResetKey}
                onClose={closeBrowseExplicitly}
                onTierChange={setTier}
                onSelectCity={(c) => handleSelectCity(c, 'browse')}
                onResetFilters={() => setFilters(DEFAULT_FILTERS)}
              />
            )}
          </Suspense>

          {/* Right Animated City Detail Drawer */}
          <CityDrawer
            city={selectedCity}
            isMobile={isMobile}
            tier={tier}
            currency={currency}
            lang={lang}
            isInCompare={selectedCity ? compareCityIds.includes(selectedCity.id) : false}
            savedTripDays={selectedCityTripDays}
            initialDays={drawerDays}
            openedFromTrip={openedFromTrip}
            openedFromBrowse={openedFromBrowse}
            onClose={() => {
              setSelectedCityId(null);
              setOpenedFromTrip(false);
              setOpenedFromBrowse(false);
            }}
            onReturnToTrip={openTrip}
            onReturnToBrowse={() => {
              setSelectedCityId(null);
              setOpenedFromBrowse(false);
              openBrowse(false);
            }}
            onTierChange={setTier}
            onLangChange={setLang}
            onCurrencyChange={handleCurrencyChange}
            onDaysChange={setDrawerDays}
            onToggleCompare={handleToggleCompare}
            onToggleTrip={handleToggleTrip}
            onUpdateTripDays={handleUpdateTripDaysFromDrawer}
            onCopyLink={handleCopyCityLink}
            onOpenSources={openSources}
            onDeleteCustomCity={IS_ADMIN_ENABLED ? handleDeleteCustomCity : undefined}
          />

          {/* Bottom HUD & Mobile Dock */}
          <GlobeControls
            colorMode={colorMode}
            tier={tier}
            filtersActive={filtersActive}
            activeFilterChips={activeFilterChips}
            filterOpen={filterOpen}
            browseOpen={browseOpen}
            compareOpen={compareOpen}
            tripOpen={tripOpen}
            sourcesOpen={sourcesOpen}
            helpOpen={helpOpen}
            autoRotate={autoRotate}
            lang={lang}
            activeFilterCount={activeFilterCount}
            compareCount={compareCityIds.length}
            tripCount={tripStops.length}
            matchedCount={matchingCities.length}
            totalCount={allCities.length}
            hiddenByZoomCount={hiddenByZoomCount}
            showInitialHint={!hasInteracted && !selectedCity && !filterOpen && !browseOpen}
            pickCoordsMode={IS_ADMIN_ENABLED && pickCoordsMode}
            onToggleHelp={() => setHelpOpen((v) => !v)}
            onCloseHelp={() => setHelpOpen(false)}
            onToggleAutoRotate={() => setAutoRotate((v) => !v)}
            onChangeTier={(nextTier) => handleChangeTierWithFeedback(nextTier, true)}
            onClearCompare={() => setCompareCityIds([])}
            onResetCamera={() => {
              setSelectedCityId(null);
              setOpenedFromTrip(false);
              setOpenedFromBrowse(false);
              globeRef.current?.resetView();
            }}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onZoomIn={() => {
              setHasInteracted(true);
              globeRef.current?.zoomBy(-0.45);
            }}
            onZoomOut={() => {
              setHasInteracted(true);
              globeRef.current?.zoomBy(0.45);
            }}
            onCancelPickCoords={() => {
              setPickCoordsMode(false);
              setAddCityOpen(true);
            }}
            onOpenMobileFilters={() => {
              setHasInteracted(true);
              setSelectedCityId(null);
              setTripOpen(false);
              setBrowseOpen(false);
              setFilterOpen(true);
            }}
            onOpenBrowseList={() => {
              setSelectedCityId(null);
              openBrowse(false);
            }}
            onOpenCompare={() => openCompareModal()}
            onOpenTrip={openTrip}
            onOpenSources={openSources}
          />

          {/* Zone & City Comparison Studio (lazy) */}
          <Suspense fallback={null}>
            {(compareMounted || compareOpen) && (
              <CompareModal
                open={compareOpen}
                initialTab={compareInitialTab}
                cities={allCities}
                compareCityIds={compareCityIds}
                tier={tier}
                currency={currency}
                lang={lang}
                onClose={() => setCompareOpen(false)}
                onTierChange={setTier}
                onLangChange={setLang}
                onCurrencyChange={handleCurrencyChange}
                onCopyCompareLink={handleCopyCompareLink}
                onSetCompareCities={setCompareCityIds}
                onAddCompareCity={handleToggleCompare}
                onRemoveCompareCity={(id) =>
                  setCompareCityIds((prev) => prev.filter((x) => x !== id))
                }
                onSelectCity={(c) => handleSelectCity(c)}
                onExploreZone={handleSelectZoneFromSearchOrCompare}
              />
            )}
          </Suspense>

          {/* Multi-Stop Trip Drawer (lazy) */}
          <Suspense fallback={null}>
            {(tripMounted || tripOpen) && (
              <TripDrawer
                open={tripOpen}
                isMobile={isMobile}
                stops={tripStops}
                cities={allCities}
                tier={tier}
                currency={currency}
                lang={lang}
                onClose={() => setTripOpen(false)}
                onTierChange={setTier}
                onUpdateDays={(cityId, days) =>
                  setTripStops((prev) =>
                    prev.map((s) => (s.cityId === cityId ? { ...s, days } : s))
                  )
                }
                onMoveStop={handleMoveTripStop}
                onRemoveStop={handleRemoveSingleStop}
                onClearTrip={handleClearTrip}
                onSelectCityFromTrip={(c) => handleSelectCity(c, 'trip')}
                onOpenBrowseList={() => {
                  setTripOpen(false);
                  openBrowse(false);
                }}
              />
            )}
          </Suspense>

          {/* Private Local-Only Add City Studio (excluded from production UI) */}
          {IS_ADMIN_ENABLED && (
            <Suspense fallback={null}>
              <AddCityModal
                open={addCityOpen}
                lang={lang}
                customCities={customCities}
                pickedCoords={pickedCoords}
                onClose={() => setAddCityOpen(false)}
                onRequestPickCoords={() => {
                  setAddCityOpen(false);
                  setSelectedCityId(null);
                  setPickCoordsMode(true);
                }}
                onAddCity={handleAddCustomCity}
                onImportCities={handleImportCities}
              />
            </Suspense>
          )}

          {/* Verified Data Sources & Methodology Modal (lazy) */}
          <Suspense fallback={null}>
            {(sourcesMounted || sourcesOpen) && (
              <SourcesModal
                open={sourcesOpen}
                lang={lang}
                totalCities={allCities.length}
                verifiedCities={allCities.filter((c) => (c.sources?.length ?? 0) > 0).length}
                onClose={() => setSourcesOpen(false)}
                onLangChange={setLang}
              />
            )}
          </Suspense>

          {/* Non-blocking Toast Feedback + Undo */}
          <ToastBar
            toast={toast}
            lang={lang}
            isModalOpen={compareOpen || sourcesOpen || addCityOpen}
            onDismiss={() => setToast(null)}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
