import { useEffect, useState } from "react";

const inputClass =
  "body w-full rounded-xl border border-brand-primary/15 bg-[#F1F3F4] px-4 py-3 text-brand-primary outline-none transition-all placeholder:text-brand-primary/45 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20";

function formatCardNumber(value) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function detectBrand(number) {
  const n = number.replace(/\D/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return "Mastercard";
  if (/^3[47]/.test(n)) return "Amex";
  if (/^6/.test(n)) return "Discover";
  return "";
}

export default function AddCardModal({ onClose, onSave }) {
  const [cardNumber, setCardNumber] = useState("");
  const [holder, setHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [setDefault, setSetDefault] = useState(false);
  const [error, setError] = useState("");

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

  const brand = detectBrand(cardNumber);
  const digits = cardNumber.replace(/\D/g, "");
  const last4 = digits.slice(-4);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (digits.length < 15) {
      setError("Card number looks incomplete.");
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError("Expiry must be MM/YY.");
      return;
    }
    if (cvv.replace(/\D/g, "").length < 3) {
      setError("CVV must be at least 3 digits.");
      return;
    }

    onSave?.({
      id: `${Date.now()}`,
      brand: brand || "Card",
      last4,
      holder: holder.trim(),
      expiry,
      isDefault: setDefault,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close add card dialog"
        onClick={onClose}
        className="absolute inset-0 bg-brand-primary/50 backdrop-blur-sm"
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-card-title"
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="add-card-title" className="h4">
              Add payment method
            </h2>
            <p className="caption mt-1 text-brand-primary/60">
              Your card details are encrypted and secure.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-brand-primary/60 transition-colors hover:bg-brand-soft/60 hover:text-brand-primary"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Live card preview */}
        <div className="mt-5 rounded-2xl bg-gradient-to-br from-brand-primary via-[#123A5C] to-brand-secondary/80 p-5 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <span className="caption uppercase tracking-widest text-white/60">
              {brand || "Card"}
            </span>
            <span className="h-7 w-10 rounded-md bg-gradient-to-br from-yellow-300/80 to-yellow-500/80" />
          </div>
          <p className="mt-8 font-mono text-lg tracking-widest">
            {cardNumber || "•••• •••• •••• ••••"}
          </p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-wider text-white/50">
                Card holder
              </p>
              <p className="body-sm mt-0.5 font-medium uppercase">
                {holder || "Your Name"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-wider text-white/50">
                Expires
              </p>
              <p className="body-sm mt-0.5 font-medium">{expiry || "MM/YY"}</p>
            </div>
          </div>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="cardNumber" className="body-sm mb-1.5 block font-medium text-brand-primary">
              Card number
            </label>
            <input
              id="cardNumber"
              type="text"
              inputMode="numeric"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="holder" className="body-sm mb-1.5 block font-medium text-brand-primary">
              Cardholder name
            </label>
            <input
              id="holder"
              type="text"
              placeholder="Daniel Elephant"
              value={holder}
              onChange={(e) => setHolder(e.target.value)}
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="expiry" className="body-sm mb-1.5 block font-medium text-brand-primary">
                Expiry date
              </label>
              <input
                id="expiry"
                type="text"
                inputMode="numeric"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="cvv" className="body-sm mb-1.5 block font-medium text-brand-primary">
                CVV
              </label>
              <input
                id="cvv"
                type="password"
                inputMode="numeric"
                maxLength={4}
                placeholder="•••"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                className={inputClass}
                required
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1">
            <input
              type="checkbox"
              checked={setDefault}
              onChange={(e) => setSetDefault(e.target.checked)}
              className="h-4 w-4 rounded border-brand-primary/40 accent-brand-primary"
            />
            <span className="body-sm text-brand-primary">
              Set as default payment method
            </span>
          </label>

          {error && (
            <p className="body-sm rounded-lg bg-red-50 px-3 py-2 text-red-600">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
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
              Save Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}