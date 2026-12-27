import { useEffect, useState } from "react";

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <span className="caption text-brand-primary/55">{label}</span>
      <span className="body-sm text-right font-medium text-brand-primary">
        {value || "—"}
      </span>
    </div>
  );
}

export default function MatchRevealModal({
  star,
  service,
  offerAmount,
  values = {},
  onClose,
  onMessage,
}) {
  const [expanded, setExpanded] = useState(false);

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

  const address = values?.address || values?.pickup || "—";
  const notes = values?.notes || "—";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close match dialog"
        onClick={onClose}
        className="absolute inset-0 bg-brand-primary/50 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reveal-modal-title"
        className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
      >
        {/* ── Map ── */}
        <div className="relative h-56 w-full overflow-hidden bg-[#EAF6F4] sm:h-64">
          <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
            <defs>
              <pattern id="map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#102A43"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="400" height="180" fill="url(#map-grid)" />
            {/* Road */}
            <path
              d="M30 140 C 90 40, 160 170, 220 100 S 340 50, 372 110"
              fill="none"
              stroke="#102A43"
              strokeOpacity="0.15"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M30 140 C 90 40, 160 170, 220 100 S 340 50, 372 110"
              fill="none"
              stroke="#102A43"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Pickup */}
            <circle cx="30" cy="140" r="7" fill="#00B8A9" stroke="#fff" strokeWidth="2" />
            {/* Destination */}
            <circle cx="372" cy="110" r="7" fill="#102A43" stroke="#fff" strokeWidth="2" />
            {/* ChenesaStar current position */}
            <circle cx="220" cy="100" r="10" fill="#00B8A9" opacity="0.25" />
            <circle cx="220" cy="100" r="5" fill="#00B8A9" stroke="#fff" strokeWidth="2" />
          </svg>

          {/* ETA chip */}
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-secondary" />
            <span className="caption font-medium text-brand-primary">
              Arrives in {star.etaMin} min · {star.distanceKm} km away
            </span>
          </div>

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-primary shadow-sm backdrop-blur transition-colors hover:bg-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ── Slide bar (bottom sheet) ── */}
        <div className="relative -mt-6 rounded-t-3xl bg-white px-5 pb-5 pt-2 shadow-[0_-8px_24px_rgba(16,42,67,0.08)]">
          {/* Handle */}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mx-auto flex w-full flex-col items-center gap-1 pb-2 pt-1"
          >
            <span className="h-1.5 w-10 rounded-full bg-brand-primary/20" />
            <span className="caption text-brand-primary/50">
              {expanded ? "Hide details" : "Slide for details"}
            </span>
          </button>

          {/* Compact row */}
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft font-heading text-sm font-semibold text-brand-primary">
              {star.initials}
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="reveal-modal-title" className="body font-semibold text-brand-primary">
                {star.name}
              </h2>
              <p className="caption flex items-center gap-1 text-brand-primary/60">
                <span className="text-amber-400" aria-hidden="true">★</span>
                {star.rating} · {star.jobs} jobs · {service.label.replace("\n", " ")}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={`tel:${star.phone}`}
                className="caption rounded-full border border-brand-primary/20 px-3.5 py-2 font-heading font-medium text-brand-primary transition-colors hover:bg-brand-soft/60"
              >
                Call
              </a>
              <button
                type="button"
                onClick={onMessage}
                className="caption rounded-full bg-brand-secondary px-3.5 py-2 font-heading font-medium text-white transition-colors hover:bg-brand-secondary/90"
              >
                Message
              </button>
            </div>
          </div>

          {/* Expandable details — both sides revealed */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              expanded ? "mt-4 max-h-[560px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <p className="caption mb-2 text-brand-primary/60">
              Details are shared between you and your ChenesaStar so you can coordinate.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {/* ChenesaStar side */}
              <div className="rounded-2xl border border-brand-primary/10 bg-[#F7F8F9] p-4">
                <p className="caption mb-1 font-semibold uppercase tracking-wider text-brand-primary/60">
                  Your ChenesaStar
                </p>
                <DetailRow label="Name" value={star.name} />
                <DetailRow label="Rating" value={`★ ${star.rating} · ${star.jobs} jobs`} />
                <DetailRow label="Phone" value={star.phone} />
                <DetailRow label="Service" value={service.label.replace("\n", " ")} />
                <DetailRow label="Agreed price" value={`$${offerAmount}`} />
                <p className="caption mt-2 border-t border-brand-primary/10 pt-2 text-brand-primary/60">
                  {star.bio}
                </p>
              </div>

              {/* Customer side */}
              <div className="rounded-2xl border border-brand-primary/10 bg-[#F7F8F9] p-4">
                <p className="caption mb-1 font-semibold uppercase tracking-wider text-brand-primary/60">
                  You
                </p>
                <DetailRow label="Name" value="Daniel Elephant" />
                <DetailRow label="Phone" value="+263 774 517 351" />
                <DetailRow label="Address" value={address} />
                <DetailRow label="Agreed price" value={`$${offerAmount}`} />
                <DetailRow label="Notes" value={notes} />
              </div>
            </div>
          </div>

          {/* Done */}
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={onClose}
              className="body rounded-full px-8 py-2 font-heading text-sm font-medium text-brand-primary/70 transition-colors hover:text-brand-primary"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}