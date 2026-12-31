import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { CityDrawer } from './components/CityDrawer';
import { CompareModal } from './components/CompareModal';
import { FilterPanel } from './components/FilterPanel';
import { Globe3D, type GlobeHandle } from './components/Globe3D';
import { GlobeControls } from './components/GlobeControls';
import { SourcesModal } from './components/SourcesModal';
import { TopBar } from './components/TopBar';
import { TripDrawer } from './components/TripDrawer';
import { IS_ADMIN_ENABLED } from './config/features';

const AddCityModal = lazy(() =>
  import('./components/AddCityModal').then((m) => ({ default: m.AddCityModal }))
);
import {
  BUILT_IN_CITIES,
  loadCustomCities,
  saveCustomCities,
} from './data/registry';
import type {
  City,
  CurrencyCode,
  FilterState,
  GlobeColorMode,
  Language,
  TravelTier,
  TripStop,
  ZoneMeta,
} from './types/atlas';
import { hasActiveFilters, matchesFilters } from './utils/costs';

const TRIP_STORAGE_KEY = 'budget-atlas:trip-stops:v1';

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  zoneId: 'all',
  typeFilter: 'all',
  maxTripBudgetEur: 5000,
  durationPreset: 'all',
  vibes: [],
  onlyMatchingOnGlobe: false,
};

function loadTripStops(): TripStop[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(TRIP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const globeRef = useRef<GlobeHandle | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [lang, setLang] = useState<Language>('it');
  const [currency, setCurrency] = useState<CurrencyCode>('EUR');
  const [tier, setTier] = useState<TravelTier>('comfort');
  const [colorMode, setColorMode] = useState<GlobeColorMode>('match');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const [customCities, setCustomCities] = useState<City[]>(() =>
    IS_ADMIN_ENABLED ? loadCustomCities() : []
  );
  const allCities = useMemo(
    () => (IS_ADMIN_ENABLED ? [...BUILT_IN_CITIES, ...customCities] : BUILT_IN_CITIES),
    [customCities]
  );

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [filterOpen, setFilterOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareCityIds, setCompareCityIds] = useState<string[]>(['rome', 'tokyo']);
  const [tripOpen, setTripOpen] = useState(false);
  const [tripStops, setTripStops] = useState<TripStop[]>(() => loadTripStops());
  const [addCityOpen, setAddCityOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [hiddenByZoomCount, setHiddenByZoomCount] = useState(0);
  const [pickCoordsMode, setPickCoordsMode] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (IS_ADMIN_ENABLED) saveCustomCities(customCities);
  }, [customCities]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(tripStops));
    } catch {
      // Ignore storage errors
    }
  }, [tripStops]);

  const selectedCity = useMemo(
    () => allCities.find((c) => c.id === selectedCityId) ?? null,
    [allCities, selectedCityId]
  );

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
    if (filters.maxTripBudgetEur < 5000) count++;
    if (filters.durationPreset !== 'all') count++;
    count += filters.vibes.length;
    return count;
  }, [filters]);

  const handleSelectCity = (city: City) => {
    setSelectedCityId(city.id);
    setTripOpen(false);
    setAutoRotate(false);
    if (isMobile) setFilterOpen(false);
    globeRef.current?.flyTo(
      city.coordinates.lat,
      city.coordinates.lng,
      isMobile ? 1.32 : 1.18,
      1050
    );
  };

  const handleFocusZone = (zone: ZoneMeta) => {
    setAutoRotate(false);
    globeRef.current?.flyTo(
      zone.camera.lat,
      zone.camera.lng,
      isMobile ? zone.camera.altitude + 0.45 : zone.camera.altitude,
      1050
    );
  };

  const handleSelectZoneFromSearchOrCompare = (zone: ZoneMeta) => {
    setFilters((prev) => ({ ...prev, zoneId: zone.id }));
    setColorMode('match');
    handleFocusZone(zone);
  };

  const handleToggleCompare = (cityId: string) => {
    setCompareCityIds((prev) => {
      if (prev.includes(cityId)) {
        return prev.filter((id) => id !== cityId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), cityId];
      }
      return [...prev, cityId];
    });
  };

  const handleToggleTrip = (city: City, days: number) => {
    setTripStops((prev) => {
      const exists = prev.some((s) => s.cityId === city.id);
      if (exists) {
        return prev.filter((s) => s.cityId !== city.id);
      }
      return [...prev, { cityId: city.id, days }];
    });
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

  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-[#050814] select-none">
      {/* 3D Interactive Globe Viewport */}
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
        compareCityIds={compareOpen ? compareCityIds : []}
        isMobile={isMobile}
        pickCoordsMode={IS_ADMIN_ENABLED && pickCoordsMode}
        onSelectCity={handleSelectCity}
        onPickCoords={(coords) => {
          setPickedCoords(coords);
          setPickCoordsMode(false);
          setAddCityOpen(true);
        }}
        onUserInteract={() => {
          if (autoRotate) setAutoRotate(false);
        }}
        onHiddenCountChange={setHiddenByZoomCount}
      />

      {/* Top Glass Header */}
      <TopBar
        cities={allCities}
        lang={lang}
        currency={currency}
        tier={tier}
        compareCount={compareCityIds.length}
        tripCount={tripStops.length}
        activeFilterCount={activeFilterCount}
        filterOpen={filterOpen}
        onToggleFilter={() => setFilterOpen((v) => !v)}
        onLangChange={setLang}
        onCurrencyChange={setCurrency}
        onTierChange={setTier}
        onSelectCity={handleSelectCity}
        onSelectZone={handleSelectZoneFromSearchOrCompare}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenTrip={() => {
          setSelectedCityId(null);
          setTripOpen(true);
        }}
        onOpenAddCity={IS_ADMIN_ENABLED ? () => setAddCityOpen(true) : undefined}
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
        onChangeFilters={setFilters}
        onResetFilters={() => setFilters(DEFAULT_FILTERS)}
        onChangeColorMode={setColorMode}
        onChangeTier={setTier}
        onFocusZone={handleFocusZone}
      />

      {/* Right Animated City Detail Drawer */}
      <CityDrawer
        city={selectedCity}
        isMobile={isMobile}
        tier={tier}
        currency={currency}
        lang={lang}
        isInCompare={selectedCity ? compareCityIds.includes(selectedCity.id) : false}
        isInTrip={
          selectedCity ? tripStops.some((s) => s.cityId === selectedCity.id) : false
        }
        onClose={() => setSelectedCityId(null)}
        onTierChange={setTier}
        onToggleCompare={handleToggleCompare}
        onToggleTrip={handleToggleTrip}
        onOpenSources={() => setSourcesOpen(true)}
        onDeleteCustomCity={IS_ADMIN_ENABLED ? handleDeleteCustomCity : undefined}
      />

      {/* Bottom HUD & Mobile Dock */}
      <GlobeControls
        colorMode={colorMode}
        filtersActive={filtersActive}
        autoRotate={autoRotate}
        lang={lang}
        activeFilterCount={activeFilterCount}
        compareCount={compareCityIds.length}
        tripCount={tripStops.length}
        matchedCount={matchingCities.length}
        totalCount={allCities.length}
        hiddenByZoomCount={hiddenByZoomCount}
        pickCoordsMode={IS_ADMIN_ENABLED && pickCoordsMode}
        onToggleAutoRotate={() => setAutoRotate((v) => !v)}
        onResetCamera={() => {
          setSelectedCityId(null);
          globeRef.current?.resetView();
        }}
        onZoomIn={() => globeRef.current?.zoomBy(-0.45)}
        onZoomOut={() => globeRef.current?.zoomBy(0.45)}
        onCancelPickCoords={() => {
          setPickCoordsMode(false);
          setAddCityOpen(true);
        }}
        onOpenMobileFilters={() => {
          setSelectedCityId(null);
          setTripOpen(false);
          setFilterOpen(true);
        }}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenTrip={() => {
          setSelectedCityId(null);
          setFilterOpen(false);
          setTripOpen(true);
        }}
        onOpenSources={() => setSourcesOpen(true)}
      />

      {/* Zone & City Comparison Studio */}
      <CompareModal
        open={compareOpen}
        cities={allCities}
        compareCityIds={compareCityIds}
        tier={tier}
        currency={currency}
        lang={lang}
        onClose={() => setCompareOpen(false)}
        onTierChange={setTier}
        onAddCompareCity={handleToggleCompare}
        onRemoveCompareCity={(id) =>
          setCompareCityIds((prev) => prev.filter((x) => x !== id))
        }
        onSelectCity={handleSelectCity}
        onExploreZone={handleSelectZoneFromSearchOrCompare}
      />

      {/* Multi-Stop Trip Drawer */}
      <TripDrawer
        open={tripOpen}
        isMobile={isMobile}
        stops={tripStops}
        cities={allCities}
        tier={tier}
        currency={currency}
        lang={lang}
        onClose={() => setTripOpen(false)}
        onUpdateDays={(cityId, days) =>
          setTripStops((prev) =>
            prev.map((s) => (s.cityId === cityId ? { ...s, days } : s))
          )
        }
        onRemoveStop={(cityId) =>
          setTripStops((prev) => prev.filter((s) => s.cityId !== cityId))
        }
        onClearTrip={() => setTripStops([])}
        onSelectCity={handleSelectCity}
      />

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

      {/* Verified Data Sources & Methodology Modal */}
      <SourcesModal
        open={sourcesOpen}
        lang={lang}
        totalCities={allCities.length}
        verifiedCities={allCities.filter((c) => (c.sources?.length ?? 0) > 0).length}
        onClose={() => setSourcesOpen(false)}
      />
    </main>
  );
}

export default App;
