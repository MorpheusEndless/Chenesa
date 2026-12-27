import { useEffect, useRef, useState } from "react";
import MapView from "./MapView";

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
  onCancel,
}) {
  const [expanded, setExpanded] = useState(false);
  const [mapFull, setMapFull] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const cancelTimer = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (mapFull) setMapFull(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      if (cancelTimer.current) clearTimeout(cancelTimer.current);
    };
  }, [onClose, mapFull]);

  // Guard: never crash if star/onClose isn't provided
  if (!star || !onClose) return null;

  const serviceLabel = service?.label?.replace("\n", " ") ?? "Service";
  const address = values?.address || values?.pickup || "—";
  const notes = values?.notes || "—";

  const handleCancelClick = () => {
    if (!confirmCancel) {
      setConfirmCancel(true);
      if (cancelTimer.current) clearTimeout(cancelTimer.current);
      cancelTimer.current = setTimeout(() => setConfirmCancel(false), 3500);
      return;
    }
    if (cancelTimer.current) clearTimeout(cancelTimer.current);
    onCancel?.();
  };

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
        className={
          mapFull
            ? "relative z-10 flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            : "relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        }
      >
        {/* ── Google-style map ── */}
        <div
          className={`relative w-full overflow-hidden bg-[#EFEDE8] ${
            mapFull ? "flex-1" : "h-56 sm:h-64"
          }`}
        >
          <MapView className="h-full w-full" />

          {/* ETA chip — top-left */}
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 shadow-md backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-secondary" />
            <span className="caption font-medium text-brand-primary">
              Arrives in {star.etaMin ?? "—"} min · {star.distanceKm ?? "—"} km away
            </span>
          </div>

          {/* Top-right: expand toggle + close */}
          <div className="absolute right-4 top-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMapFull((v) => !v)}
              aria-label={mapFull ? "Collapse map" : "Expand map to full screen"}
              aria-pressed={mapFull}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-primary shadow-md transition-colors hover:bg-brand-soft"
            >
              {mapFull ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="4 14 10 14 10 20" />
                  <polyline points="20 10 14 10 14 4" />
                  <line x1="14" y1="10" x2="21" y2="3" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-primary shadow-md transition-colors hover:bg-brand-soft"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Slide bar ── */}
        <div
          className={
            mapFull
              ? "absolute bottom-0 left-1/2 z-10 max-h-[75%] w-full max-w-2xl -translate-x-1/2 overflow-y-auto rounded-t-3xl bg-white px-5 pb-5 pt-2 shadow-[0_-8px_24px_rgba(16,42,67,0.18)]"
              : "relative -mt-6 rounded-t-3xl bg-white px-5 pb-5 pt-2 shadow-[0_-8px_24px_rgba(16,42,67,0.08)]"
          }
        >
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
              {star.initials || "★"}
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="reveal-modal-title" className="body font-semibold text-brand-primary">
                {star.name}
              </h2>
              <p className="caption flex items-center gap-1 text-brand-primary/60">
                <span className="text-amber-400" aria-hidden="true">★</span>
                {star.rating} · {star.jobs} jobs · {serviceLabel}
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
                <DetailRow label="Service" value={serviceLabel} />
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

          {/* Bottom actions */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="body rounded-full bg-brand-primary px-8 py-2.5 font-heading text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
            >
              Done
            </button>
            <button
              type="button"
              onClick={handleCancelClick}
              className={
                confirmCancel
                  ? "body rounded-full bg-red-600 px-6 py-2.5 font-heading text-sm font-medium text-white transition-colors hover:bg-red-700"
                  : "body rounded-full border border-red-500/30 px-6 py-2.5 font-heading text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
              }
            >
              {confirmCancel ? "Confirm Cancel?" : "Cancel Booking"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}