import { useEffect, useState } from "react";

const chipClass =
  "body-sm rounded-full border px-3 py-1.5 font-medium transition-colors";

export default function PriceModal({ service, recommended, onClose, onConfirm }) {
  const min = Math.max(5, Math.round(recommended * 0.6));
  const max = Math.round(recommended * 1.3);
  const [offer, setOffer] = useState(recommended);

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

  const clamp = (v) => Math.min(max, Math.max(min, v));
  const diff = offer - recommended;

  const setPct = (p) => setOffer(clamp(Math.round(recommended * (1 + p / 100))));

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm?.({ amount: offer });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close price dialog"
        onClick={onClose}
        className="absolute inset-0 bg-brand-primary/50 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="price-modal-title"
        className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center gap-3 bg-brand-primary px-6 py-5 text-white">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-2xl"
            aria-hidden="true"
          >
            {service.emoji}
          </span>
          <div className="min-w-0">
            <h2 id="price-modal-title" className="h4 text-white">
              Offer your price
            </h2>
            <p className="caption truncate text-white/70">
              {service.label.replace("\n", " ")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6 pt-5">
          {/* Recommended price */}
          <div className="flex items-center justify-between rounded-2xl bg-brand-soft px-4 py-3">
            <div>
              <p className="caption uppercase tracking-wider text-brand-primary/60">
                Recommended price
              </p>
              <p className="caption text-brand-primary/70">
                Based on similar bookings nearby
              </p>
            </div>
            <p className="font-heading text-2xl font-semibold text-brand-primary">
              ${recommended}
            </p>
          </div>

          {/* Your offer */}
          <div className="mt-6 text-center">
            <p className="caption uppercase tracking-widest text-brand-primary/50">
              Your offer
            </p>
            <div className="mt-1 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setOffer((v) => clamp(v - 1))}
                aria-label="Decrease offer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-primary/20 font-heading text-lg text-brand-primary transition-colors hover:bg-brand-soft/60"
              >
                −
              </button>
              <p className="font-heading text-5xl font-semibold tabular-nums text-brand-primary">
                ${offer}
              </p>
              <button
                type="button"
                onClick={() => setOffer((v) => clamp(v + 1))}
                aria-label="Increase offer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-primary/20 font-heading text-lg text-brand-primary transition-colors hover:bg-brand-soft/60"
              >
                +
              </button>
            </div>
          </div>

          {/* Slider */}
          <div className="mt-5">
            <input
              type="range"
              min={min}
              max={max}
              value={offer}
              onChange={(e) => setOffer(Number(e.target.value))}
              aria-label="Offer amount"
              className="w-full accent-brand-secondary"
            />
            <div className="caption mt-1 flex justify-between text-brand-primary/50">
              <span>${min}</span>
              <span>${max}</span>
            </div>
          </div>

          {/* Quick chips */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: "−10%", p: -10 },
              { label: "Recommended", p: 0 },
              { label: "+10%", p: 10 },
            ].map((c) => {
              const active = offer === clamp(Math.round(recommended * (1 + c.p / 100)));
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setPct(c.p)}
                  className={`${chipClass} ${
                    active
                      ? "border-brand-secondary bg-brand-soft text-brand-primary"
                      : "border-brand-primary/15 text-brand-primary/70 hover:border-brand-secondary"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          {/* Diff hint */}
          <p
            className={`body-sm mt-4 text-center ${
              diff < 0 ? "text-amber-600" : diff > 0 ? "text-emerald-600" : "text-brand-secondary"
            }`}
          >
            {diff === 0
              ? "Matching the recommended price."
              : diff < 0
                ? `You're offering $${Math.abs(diff)} below recommended.`
                : `You're offering $${diff} above recommended — faster matches.`}
          </p>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="body rounded-full border border-brand-primary/20 px-6 py-3 font-heading font-medium text-brand-primary transition-colors hover:bg-brand-soft/60"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="body flex-1 rounded-full bg-brand-primary py-3 font-heading font-medium text-white transition-colors hover:bg-brand-primary/90"
            >
              Send Offer · ${offer}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}