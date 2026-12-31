import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Code2,
  Crosshair,
  Download,
  PlusCircle,
  Upload,
  X,
} from 'lucide-react';
import { UI_COPY, VIBE_LABELS } from '../i18n/translations';
import {
  ALL_VIBES,
  buildCityTypeScriptSnippet,
  slugifyCityId,
  validateCity,
  zoneToContinent,
} from '../data/registry';
import { ZONES } from '../data/zones';
import type { City, Language, VibeTag, ZoneId } from '../types/atlas';

interface AddCityModalProps {
  open: boolean;
  lang: Language;
  customCities: City[];
  pickedCoords: { lat: number; lng: number } | null;
  onClose: () => void;
  onRequestPickCoords: () => void;
  onAddCity: (city: City) => void;
  onImportCities: (cities: City[]) => void;
}

export function AddCityModal({
  open,
  lang,
  customCities,
  pickedCoords,
  onClose,
  onRequestPickCoords,
  onAddCity,
  onImportCities,
}: AddCityModalProps) {
  const t = UI_COPY[lang];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [nameIt, setNameIt] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [countryIt, setCountryIt] = useState('');
  const [countryEn, setCountryEn] = useState('');
  const [countryIsoA3, setCountryIsoA3] = useState('ITA');
  const [zoneId, setZoneId] = useState<ZoneId>('western-europe');
  const [isCapital, setIsCapital] = useState(false);
  const [lat, setLat] = useState('45.4408');
  const [lng, setLng] = useState('12.3155');
  const [idealDays, setIdealDays] = useState('3');
  const [vibes, setVibes] = useState<VibeTag[]>(['culture', 'food']);
  const [tagline, setTagline] = useState('');
  const [overview, setOverview] = useState('');

  // Comfort daily EUR base; budget & luxury auto-scale cleanly unless edited
  const [comfortAcc, setComfortAcc] = useState('120');
  const [comfortFood, setComfortFood] = useState('50');
  const [comfortTransport, setComfortTransport] = useState('15');
  const [comfortActivities, setComfortActivities] = useState('25');
  const [comfortExtras, setComfortExtras] = useState('20');

  const [sightName, setSightName] = useState('');
  const [dishName, setDishName] = useState('');
  const [cultureTip, setCultureTip] = useState('');
  const [hiddenGem, setHiddenGem] = useState('');

  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Sync coordinates if user picked on globe
  const effectiveLat = pickedCoords ? String(pickedCoords.lat) : lat;
  const effectiveLng = pickedCoords ? String(pickedCoords.lng) : lng;

  const toggleVibe = (v: VibeTag) => {
    setVibes((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );
  };

  const buildCityFromForm = (): City | null => {
    const cleanNameIt = nameIt.trim() || nameEn.trim();
    const cleanNameEn = nameEn.trim() || nameIt.trim();
    const cleanCountryIt = countryIt.trim() || countryEn.trim();
    const cleanCountryEn = countryEn.trim() || countryIt.trim();
    if (!cleanNameIt || !cleanCountryIt) return null;

    const numLat = Number(effectiveLat);
    const numLng = Number(effectiveLng);
    const numDays = Math.max(1, Math.min(21, Number(idealDays) || 4));
    if (Number.isNaN(numLat) || Number.isNaN(numLng)) return null;

    const acc = Math.max(5, Number(comfortAcc) || 100);
    const food = Math.max(5, Number(comfortFood) || 45);
    const tr = Math.max(2, Number(comfortTransport) || 14);
    const act = Math.max(2, Number(comfortActivities) || 22);
    const ext = Math.max(2, Number(comfortExtras) || 15);

    const id = `${slugifyCityId(cleanNameEn)}-${Date.now().toString(36).slice(-4)}`;
    const iso = countryIsoA3.trim().toUpperCase().slice(0, 3) || 'ITA';
    const zoneColor = ZONES.find((z) => z.id === zoneId)?.color ?? '#38bdf8';

    return {
      id,
      name: { it: cleanNameIt, en: cleanNameEn },
      country: { it: cleanCountryIt, en: cleanCountryEn },
      countryIsoA3: iso,
      continent: zoneToContinent(zoneId),
      zoneId,
      isCapital,
      coordinates: { lat: numLat, lng: numLng },
      idealDays: numDays,
      minDays: Math.max(1, numDays - 1),
      maxDays: numDays + 3,
      bestMonths: [4, 5, 6, 9, 10],
      bestSeasonNote: {
        it: 'Primavera e inizio autunno offrono clima ideale e prezzi equilibrati.',
        en: 'Spring and early autumn offer pleasant weather and balanced prices.',
      },
      vibes: vibes.length > 0 ? vibes : ['culture', 'food'],
      tagline: {
        it: tagline.trim() || `Scopri l’anima autentica di ${cleanNameIt}`,
        en: tagline.trim() || `Discover the authentic spirit of ${cleanNameEn}`,
      },
      overview: {
        it:
          overview.trim() ||
          `${cleanNameIt} è una meta straordinaria da esplorare in circa ${numDays} giorni ideali, combinando architettura, sapori locali e quartieri ricchi di personalità.`,
        en:
          overview.trim() ||
          `${cleanNameEn} is a standout destination best explored in around ${numDays} ideal days, blending local character, memorable cuisine, and iconic landmarks.`,
      },
      accentColor: zoneColor,
      dailyCostsEur: {
        budget: {
          accommodation: Math.round(acc * 0.42),
          food: Math.round(food * 0.5),
          transport: Math.round(tr * 0.65),
          activities: Math.round(act * 0.6),
          extras: Math.round(ext * 0.5),
        },
        comfort: {
          accommodation: acc,
          food,
          transport: tr,
          activities: act,
          extras: ext,
        },
        luxury: {
          accommodation: Math.round(acc * 2.5),
          food: Math.round(food * 2.1),
          transport: Math.round(tr * 2.4),
          activities: Math.round(act * 2.0),
          extras: Math.round(ext * 2.4),
        },
      },
      mustVisit: [
        {
          name: {
            it: sightName.trim() || `Centro Storico di ${cleanNameIt}`,
            en: sightName.trim() || `Historic Center of ${cleanNameEn}`,
          },
          description: {
            it: 'Tappa simbolica da esplorare a piedi tra piazze, scorci panoramici e architettura iconica.',
            en: 'Signature landmark area best explored on foot through lively squares and iconic viewpoints.',
          },
          durationHours: 3,
          estimatedCostEur: 15,
          category: { it: 'Icona', en: 'Landmark' },
        },
      ],
      foodGuide: [
        {
          dish: {
            it: dishName.trim() || `Specialità tipica di ${cleanNameIt}`,
            en: dishName.trim() || `Signature specialty of ${cleanNameEn}`,
          },
          description: {
            it: 'Piatto tradizionale amatissimo dai residenti, perfetto per assaporare la cucina locale.',
            en: 'Beloved traditional dish that captures the heart of the local culinary scene.',
          },
          avgPriceEur: Math.round(food * 0.35),
          whereToTry: {
            it: 'Mercati rionali e trattorie storiche locali',
            en: 'Neighborhood markets and traditional local eateries',
          },
        },
      ],
      culture: {
        summary: {
          it:
            cultureTip.trim() ||
            'Un mix vibrante di tradizioni locali, ritmi quotidiani autentici e ospitalità.',
          en:
            cultureTip.trim() ||
            'A vibrant blend of local heritage, authentic daily rhythms, and warm hospitality.',
        },
        customs: [
          {
            it: 'Rispetta gli orari locali per i pasti e saluta sempre con cordialità.',
            en: 'Follow local dining hours and greet hosts warmly.',
          },
        ],
        phrase: {
          local: 'Grazie / Thank you',
          meaning: { it: 'Un sorriso apre ogni porta', en: 'A warm thank you goes far' },
        },
        localCurrency: 'EUR / Local',
      },
      ideas: {
        hiddenGems: [
          {
            it:
              hiddenGem.trim() ||
              'Esplora i quartieri residenziali al tramonto lontano dai percorsi più battuti.',
            en:
              hiddenGem.trim() ||
              'Wander residential neighborhoods at golden hour away from the main tourist avenues.',
          },
        ],
        dayTrips: [
          {
            it: 'Escursione naturalistica o borgo storico nei dintorni raggiungibile in treno.',
            en: 'Nearby scenic town or coastal viewpoint easily reached by regional train.',
          },
        ],
        savingTips: [
          {
            it: 'Prenota attrazioni e alloggi in anticipo e usa gli abbonamenti giornalieri ai trasporti.',
            en: 'Book major tickets early and use multi-day transit passes for local travel.',
          },
        ],
        idealPaceNote: {
          it: `${numDays} giorni permettono di scoprire tutte le icone principali mantenendo spazio per esperienze spontanee.`,
          en: `${numDays} days let you cover every signature highlight while leaving room for spontaneous exploration.`,
        },
      },
      isCustom: true,
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const city = buildCityFromForm();
    if (!city) return;
    onAddCity(city);
    setStatusMessage(t.addCitySaved);
    setNameIt('');
    setNameEn('');
    setCountryIt('');
    setCountryEn('');
    setTagline('');
    setOverview('');
    setSightName('');
    setDishName('');
    setCultureTip('');
    setHiddenGem('');
    setTimeout(() => {
      setStatusMessage(null);
      onClose();
    }, 650);
  };

  const handleExportJson = () => {
    const data = JSON.stringify(customCities, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'budget-atlas-custom-cities.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySnippet = async () => {
    const city = buildCityFromForm() ?? customCities[customCities.length - 1];
    if (!city) return;
    try {
      await navigator.clipboard.writeText(buildCityTypeScriptSnippet(city));
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      const valid = list.filter(validateCity).map((c) => ({ ...c, isCustom: true }));
      if (valid.length > 0) {
        onImportCities(valid);
        setStatusMessage(
          lang === 'it'
            ? `Importate ${valid.length} località!`
            : `Imported ${valid.length} destinations!`
        );
      }
    } catch {
      setStatusMessage(lang === 'it' ? 'JSON non valido' : 'Invalid JSON file');
    }
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            data-testid="add-city-modal"
            className="glass-panel relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/35">
                  <PlusCircle className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    {t.addCityTitle}
                  </h2>
                  <p className="text-xs text-slate-400">{t.addCitySubtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-white/8 p-2 text-slate-300 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="atlas-scroll flex-1 space-y-5 overflow-y-auto p-5"
            >
              {/* Core Details */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.nameIt} *
                  </label>
                  <input
                    required
                    value={nameIt}
                    onChange={(e) => setNameIt(e.target.value)}
                    placeholder="es. Venezia"
                    data-testid="add-city-name-it"
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:ring-cyan-400/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.nameEn}
                  </label>
                  <input
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    placeholder="e.g. Venice"
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:ring-cyan-400/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.countryIt} *
                  </label>
                  <input
                    required
                    value={countryIt}
                    onChange={(e) => setCountryIt(e.target.value)}
                    placeholder="es. Italia"
                    data-testid="add-city-country-it"
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:ring-cyan-400/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.countryIso}
                  </label>
                  <input
                    value={countryIsoA3}
                    maxLength={3}
                    onChange={(e) => setCountryIsoA3(e.target.value.toUpperCase())}
                    placeholder="ITA"
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 font-mono text-xs uppercase text-white ring-1 ring-white/12 focus:ring-cyan-400/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.zone}
                  </label>
                  <select
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value as ZoneId)}
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:outline-none"
                  >
                    {ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.shortName[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.idealDays}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={21}
                    value={idealDays}
                    onChange={(e) => setIdealDays(e.target.value)}
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 font-mono text-xs text-white ring-1 ring-white/12 focus:outline-none"
                  />
                </div>

                <div className="flex items-end pb-1">
                  <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isCapital}
                      onChange={(e) => setIsCapital(e.target.checked)}
                      className="h-4 w-4 rounded accent-amber-400"
                    />
                    {t.form.isCapital}
                  </label>
                </div>
              </div>

              {/* Coordinates + Pick on Globe */}
              <div className="rounded-2xl bg-white/4 p-3.5 ring-1 ring-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    {lang === 'it' ? 'Coordinate 3D' : '3D Coordinates'}
                  </span>
                  <button
                    type="button"
                    onClick={onRequestPickCoords}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 ring-1 ring-cyan-400/40 hover:bg-cyan-400/30 cursor-pointer"
                  >
                    <Crosshair className="h-3.5 w-3.5" />
                    {t.pickOnGlobe}
                  </button>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-slate-400">{t.form.lat}</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={effectiveLat}
                      onChange={(e) => setLat(e.target.value)}
                      className="mt-0.5 w-full rounded-xl bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-white ring-1 ring-white/12 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400">{t.form.lng}</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={effectiveLng}
                      onChange={(e) => setLng(e.target.value)}
                      className="mt-0.5 w-full rounded-xl bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-white ring-1 ring-white/12 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Comfort Daily Costs (Budget & Luxury auto-derived) */}
              <div className="rounded-2xl bg-white/4 p-3.5 ring-1 ring-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  {t.form.costs} — Comfort ({lang === 'it' ? 'Budget e Lusso calcolati in automatico' : 'Budget & Luxury auto-scaled'})
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {[
                    { label: t.categories.accommodation, val: comfortAcc, set: setComfortAcc },
                    { label: t.categories.food, val: comfortFood, set: setComfortFood },
                    { label: t.categories.transport, val: comfortTransport, set: setComfortTransport },
                    { label: t.categories.activities, val: comfortActivities, set: setComfortActivities },
                    { label: t.categories.extras, val: comfortExtras, set: setComfortExtras },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="block truncate text-[10px] text-slate-400">
                        {f.label}
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={f.val}
                        onChange={(e) => f.set(e.target.value)}
                        className="mt-1 w-full rounded-lg bg-slate-900/90 px-2.5 py-1.5 font-mono text-xs text-white ring-1 ring-white/12 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Vibes */}
              <div>
                <p className="mb-1.5 text-[11px] font-semibold text-slate-300">
                  {t.vibesTitle}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_VIBES.map((v) => {
                    const active = vibes.includes(v);
                    return (
                      <button
                        key={v}
                        type="button"
                        onClick={() => toggleVibe(v)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-400/60'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {VIBE_LABELS[lang][v]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.sightName}
                  </label>
                  <input
                    value={sightName}
                    onChange={(e) => setSightName(e.target.value)}
                    placeholder="es. Piazza San Marco"
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.dishName}
                  </label>
                  <input
                    value={dishName}
                    onChange={(e) => setDishName(e.target.value)}
                    placeholder="es. Cicchetti & Baccalà Mantecato"
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.cultureTip}
                  </label>
                  <input
                    value={cultureTip}
                    onChange={(e) => setCultureTip(e.target.value)}
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300">
                    {t.form.hiddenGem}
                  </label>
                  <input
                    value={hiddenGem}
                    onChange={(e) => setHiddenGem(e.target.value)}
                    className="mt-1 w-full rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-white ring-1 ring-white/12 focus:outline-none"
                  />
                </div>
              </div>

              {statusMessage && (
                <div className="rounded-xl bg-emerald-500/20 px-3.5 py-2 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/40">
                  {statusMessage}
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    disabled={customCities.length === 0}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/6 px-3 py-2 text-[11px] font-semibold text-slate-200 hover:bg-white/12 disabled:opacity-40 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {t.exportJson} ({customCities.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/6 px-3 py-2 text-[11px] font-semibold text-slate-200 hover:bg-white/12 cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {t.importJson}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/6 px-3 py-2 text-[11px] font-semibold text-cyan-200 hover:bg-white/12 cursor-pointer"
                  >
                    {copiedSnippet ? (
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                    ) : (
                      <Code2 className="h-3.5 w-3.5" />
                    )}
                    {copiedSnippet ? t.copied : t.copySnippet}
                  </button>
                </div>

                <button
                  type="submit"
                  data-testid="submit-add-city-btn"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-[0_0_24px_rgba(52,211,153,0.35)] transition hover:brightness-110 cursor-pointer"
                >
                  {t.saveCity}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
