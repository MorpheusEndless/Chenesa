import { useState } from "react";

const SAVED_LOCATIONS = [
  {
    id: 1,
    title: "Dr SM Chirisa's Place",
    subtitle: "Location",
    distance: "4.7 km",
    elevation: "450 m",
    duration: "3h 15m",
    progress: 42,
    roadPath:
      "M18 62 C10 48 14 26 30 20 C44 15 52 26 64 22 C80 17 92 28 86 44 C81 58 66 56 62 68 C58 80 68 88 54 90 C40 92 28 82 18 62 Z",
    position: { x: 30, y: 20 },
    image:
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=700&q=80",
  },
];

function LocationCard({ location, saved, onToggleSave }) {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-brand-primary/10 bg-white p-2.5 shadow-sm transition-shadow hover:shadow-md">
      {/* ── Image with overlay ── */}
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#2B1055] via-brand-primary to-[#7597DE]">
        <img
          src={location.image}
          alt={location.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Save icon — top-right */}
        <button
          type="button"
          onClick={onToggleSave}
          aria-label={saved ? "Remove saved location" : "Save location"}
          aria-pressed={saved}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/30"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>

        {/* Bottom-left title */}
        <div className="absolute bottom-2.5 left-3 text-white">
          <p className="caption font-semibold leading-tight">{location.title}</p>
          <p className="text-[10px] leading-tight text-white/75">{location.subtitle}</p>
        </div>

        {/* Start Route button — bottom-right */}
        <button
          type="button"
          className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-brand-primary shadow-sm transition-transform hover:scale-[1.03]"
        >
          Start Route
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* ── Stats + map row ── */}
      <div className="mt-3 flex gap-3 px-1 pb-1">
        {/* Left: distance / elevation / duration + route progress */}
        <div className="min-w-0 flex-1">
          <div className="grid grid-cols-3 gap-2">
            <div>
              <p className="caption font-medium text-brand-primary">{location.distance}</p>
              <p className="caption text-[10px] text-brand-primary/55">Distance</p>
            </div>
            <div>
              <p className="caption font-medium text-brand-primary">{location.elevation}</p>
              <p className="caption text-[10px] text-brand-primary/55">Elevation</p>
            </div>
            <div>
              <p className="caption font-medium text-brand-primary">{location.duration}</p>
              <p className="caption text-[10px] text-brand-primary/55">Duration</p>
            </div>
          </div>

          {/* Route Progress — live tracking bar */}
          <div className="mt-3.5">
            <div className="flex items-center justify-between">
              <p className="caption font-medium text-brand-primary">Route Progress</p>
              <p className="caption font-medium text-brand-secondary">
                {location.progress}%
              </p>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-brand-primary/15">
              <div
                className="h-full rounded-full bg-brand-secondary transition-all"
                style={{ width: `${location.progress}%` }}
              />
            </div>
            <p className="caption mt-1.5 text-[10px] leading-snug text-brand-primary/60">
              Live tracking — fills as you travel from your current location to the
              destination, showing where you are at that moment.
            </p>
          </div>
        </div>

        {/* Right: F1-style road-shape mini map */}
        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-[#F1F3F4] p-2">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
            <path
              d={location.roadPath}
              fill="none"
              stroke="#102A43"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.12"
            />
            <path
              d={location.roadPath}
              fill="none"
              stroke="#102A43"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx={location.position.x}
              cy={location.position.y}
              r="4"
              fill="#00B8A9"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Location() {
  const [savedIds, setSavedIds] = useState(() => new Set());

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-6xl pb-16">
      <h1 className="h3">Saved Locations</h1>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SAVED_LOCATIONS.map((loc) => (
          <LocationCard
            key={loc.id}
            location={loc}
            saved={savedIds.has(loc.id)}
            onToggleSave={() => toggleSave(loc.id)}
          />
        ))}
      </div>
    </div>
  );
}