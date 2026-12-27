import { useEffect } from "react";
import { CHENESASTARS as STARS_IMPORT } from "../../data/chenesaStars";

const STARS = Array.isArray(STARS_IMPORT) ? STARS_IMPORT : [];

export default function MatchListModal({ service, offerAmount = 0, onClose, onSelect }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const serviceLabel = service?.label?.replace("\n", " ") ?? "Service";
  const matches = STARS.filter(
    (s) => Array.isArray(s.services) && service?.id && s.services.includes(service.id)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close matches dialog"
        onClick={onClose}
        className="absolute inset-0 bg-brand-primary/50 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="match-modal-title"
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="match-modal-title" className="h4">
              Choose your ChenesaStar
            </h2>
            <p className="caption mt-1 text-brand-primary/60">
              {serviceLabel} · {matches.length} available near you
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-brand-primary/60 transition-colors hover:bg-brand-soft/60 hover:text-brand-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5">
          <span className="caption font-medium text-brand-primary">Your offer:</span>
          <span className="body-sm font-semibold text-brand-primary">${offerAmount}</span>
          <span className="caption text-brand-secondary">· ChenesaStars below accept it</span>
        </div>

        <div className="mt-4 space-y-3">
          {matches.map((star) => (
            <button
              key={star.id}
              type="button"
              onClick={() => onSelect?.(star)}
              className="flex w-full items-center gap-3 rounded-2xl border border-brand-primary/10 bg-white p-3.5 text-left transition-all hover:border-brand-secondary hover:shadow-sm"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft font-heading text-sm font-semibold text-brand-primary">
                {star.initials || "★"}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="body-sm font-semibold text-brand-primary">{star.name}</p>
                  {(star.badges || []).map((b) => (
                    <span
                      key={b}
                      className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand-primary"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <p className="caption mt-1 flex items-center gap-1.5 text-brand-primary/60">
                  <span className="text-amber-400" aria-hidden="true">★</span>
                  {star.rating} · {star.jobs} jobs · {star.distanceKm} km away
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="body font-semibold text-brand-primary">${offerAmount}</p>
                <p className="caption text-brand-secondary">{star.etaMin} min away</p>
              </div>
            </button>
          ))}

          {matches.length === 0 && (
            <div className="rounded-2xl border border-dashed border-brand-primary/20 py-10 text-center">
              <p className="body-sm text-brand-primary/60">
                No ChenesaStars available for this service right now.
              </p>
            </div>
          )}
        </div>

        <p className="caption mt-4 text-center text-brand-primary/50">
          Tap a ChenesaStar to match and reveal contact details.
        </p>
      </div>
    </div>
  );
}