import { useEffect, useState } from "react";
import { SERVICE_FORMS } from "../../data/serviceForms";

const inputClass =
  "body w-full rounded-xl border border-brand-primary/15 bg-[#F1F3F4] px-4 py-3 text-brand-primary outline-none transition-all placeholder:text-brand-primary/45 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20";

function Field({ field }) {
  const { id, label, type, placeholder, options, required } = field;

  return (
    <div>
      <label htmlFor={id} className="body-sm mb-1.5 block font-medium text-brand-primary">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>

      {type === "select" ? (
        <select id={id} name={id} className={inputClass} required={required} defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          id={id}
          name={id}
          rows={3}
          placeholder={placeholder}
          className={`${inputClass} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          className={inputClass}
          required={required}
        />
      )}
    </div>
  );
}

export default function BookingModal({ services, initialServiceId, onClose, onConfirm }) {
  const [serviceId, setServiceId] = useState(initialServiceId);

  // Close on Escape + lock body scroll while open
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const service = services.find((s) => s.id === serviceId) || services[0];
  const fields = SERVICE_FORMS[service.id] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData.entries());
    // TODO: submit booking via API
    onConfirm?.({ serviceId: service.id, values });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close booking dialog"
        onClick={onClose}
        className="absolute inset-0 bg-brand-primary/50 backdrop-blur-sm"
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-2xl"
              aria-hidden="true"
            >
              {service.emoji}
            </span>
            <div>
              <h2 id="booking-modal-title" className="h4">
                Book {service.label.replace("\n", " ")}
              </h2>
              <p className="caption text-brand-primary/60">
                Fill in the details below to book.
              </p>
            </div>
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

        {/* Service selector — lets you switch service from inside the modal */}
        <div className="mt-5">
          <label htmlFor="booking-service" className="body-sm mb-1.5 block font-medium text-brand-primary">
            Service
          </label>
          <select
            id="booking-service"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className={inputClass}
          >
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label.replace("\n", " ")}
              </option>
            ))}
          </select>
        </div>

        {/* Form — keyed by service so fields reset when switching service */}
        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          {fields.map((f) => (
            <Field key={`${service.id}-${f.id}`} field={f} />
          ))}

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
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}