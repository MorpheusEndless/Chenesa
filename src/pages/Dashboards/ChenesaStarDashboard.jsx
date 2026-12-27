import { useId, useState } from "react";
import { Link } from "react-router-dom";

const SERVICE_CARDS = [
  {
    id: "offer-1",
    name: "Dr SM Chirisa",
    location: "Harare",
    status: "open",
    estate: "Greendale, Parkhood Estate",
    pay: "$500",
    jobType: "Baby Sitting",
    cadence: "One Time",
    date: "01 Dec",
  },
  {
    id: "offer-2",
    name: "Daniel Elephant",
    location: "Harare",
    status: "closed",
    estate: "Goromonzi, Goromonzi Estate",
    pay: "$200",
    jobType: "Indoor Cleaning",
    cadence: "Permanent",
    date: "",
  },
  {
    id: "offer-3",
    name: "Mrs Nance",
    location: "Harare",
    status: "open",
    estate: "Gunhill, Makepe Estate",
    pay: "$140",
    jobType: "Laundry & Ironing",
    cadence: "One Time",
    date: "",
  },
];

const UPCOMING_BOOKINGS = [
  { id: "up-1", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, price: "$100", type: "Baby Sitting", cadence: "One Time" },
  { id: "up-2", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, price: "$100", type: "Baby Sitting", cadence: "One Time" },
  { id: "up-3", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, price: "$100", type: "Baby Sitting", cadence: "One Time" },
];

const PAST_BOOKINGS = [
  { id: "past-1", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, price: "$100", type: "Baby Sitting", cadence: "One Time" },
];

/** Verified badge — TikTok-style scalloped seal: cyan #20D5EC → #25F4EE + white tick */
function VerifiedBadge() {
  const rawId = useId();
  const gradId = `verified-grad-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <span title="Verified" aria-label="Verified" className="inline-flex shrink-0">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#25F4EE" />
            <stop offset="55%" stopColor="#20D5EC" />
            <stop offset="100%" stopColor="#15B8D4" />
          </linearGradient>
        </defs>
        <path
          d="M12 2.2l2.2 1.9 2.9-.3 1.2 2.7 2.7 1.2-.3 2.9 1.9 2.2-1.9 2.2.3 2.9-2.7 1.2-1.2 2.7-2.9-.3-2.2 1.9-2.2-1.9-2.9.3-1.2-2.7-2.7-1.2.3-2.9L2 12l1.9-2.2-.3-2.9 2.7-1.2 1.2-2.7 2.9.3L12 2.2z"
          fill={`url(#${gradId})`}
          stroke={`url(#${gradId})`}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M9.6 12.4l1.9 1.9 3.4-3.7"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function BookmarkButton({ saved, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={saved ? "Remove from saved" : "Save"}
      aria-pressed={saved}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
        saved
          ? "border-brand-secondary bg-brand-soft text-brand-primary"
          : "border-brand-primary/15 text-brand-primary/50 hover:border-brand-secondary hover:bg-brand-soft/60 hover:text-brand-primary"
      }`}
    >
      <svg
        width="15"
        height="15"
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
  );
}

function OfferCard({ offer, saved, onToggleSave, onApply }) {
  const isOpen = offer.status === "open";

  return (
    <div className="flex w-80 shrink-0 flex-col rounded-2xl border border-brand-primary/10 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      {/* Banner placeholder + status chip */}
      <div className="relative h-24 w-full overflow-hidden rounded-xl bg-[#D6D6D8]">
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
            isOpen ? "bg-emerald-500 text-white" : "bg-brand-primary text-white"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/90" aria-hidden="true" />
          {isOpen ? "Open" : "Closed"}
        </span>
      </div>

      {/* Overlapping avatar + info */}
      <div className="px-1">
        <div className="-mt-7 ml-3 h-14 w-14 rounded-full border-2 border-white bg-[#D6D6D8]" />

        <div className="mt-2 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="body truncate font-medium text-brand-primary">{offer.name}</h3>
            <p className="caption text-brand-primary/60">{offer.location}</p>
          </div>
          <BookmarkButton saved={saved} onClick={() => onToggleSave?.(offer.id)} />
        </div>

        {/* Estate */}
        <p className="caption mt-2 flex items-center gap-1.5 text-brand-primary/70">
          <span aria-hidden="true">📍</span>
          {offer.estate}
        </p>

        {/* Stats row: pay · date */}
        <div className="mt-3 grid grid-cols-2 gap-1 text-center">
          <div>
            <p className="caption font-medium text-brand-primary">{offer.pay}</p>
            <p className="caption text-brand-primary/50">Pay</p>
          </div>
          <div>
            <p className="caption font-medium text-brand-primary">{offer.date || "—"}</p>
            <p className="caption text-brand-primary/50">Date</p>
          </div>
        </div>

        {/* Pills: job type + cadence */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-primary">
            {offer.jobType}
          </span>
          <span className="inline-block rounded-full border border-brand-primary/20 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-primary/80">
            {offer.cadence}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            className="caption flex items-center gap-1 text-brand-primary/60 transition-colors hover:text-brand-primary"
          >
            <span aria-hidden="true">⌄</span> More Details
          </button>
          {isOpen ? (
            <button
              type="button"
              onClick={() => onApply?.(offer)}
              className="caption rounded-full bg-[#0B6E3F] px-5 py-1.5 font-medium text-white transition-colors hover:bg-[#095A33]"
            >
              Apply
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="caption cursor-not-allowed rounded-full bg-brand-primary px-5 py-1.5 font-medium text-white opacity-80"
            >
              Closed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StarBookingCard({ booking, saved, onToggleSave }) {
  return (
    <div className="flex flex-col rounded-2xl border border-brand-primary/10 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      {/* Banner placeholder */}
      <div className="h-28 w-full rounded-xl bg-[#D6D6D8]" />

      {/* Overlapping avatar + info */}
      <div className="px-1">
        <div className="-mt-7 ml-3 h-14 w-14 rounded-full border-2 border-white bg-[#D6D6D8]" />

        <div className="mt-2 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="body truncate font-medium text-brand-primary">{booking.name}</h3>
            <p className="caption flex items-center gap-1 text-brand-primary/60">
              Verified
              {booking.verified && <VerifiedBadge />}
            </p>
          </div>
          <BookmarkButton saved={saved} onClick={() => onToggleSave?.(booking.id)} />
        </div>

        {/* Stats row: rating · jobs · price */}
        <div className="mt-3 grid grid-cols-3 gap-1 text-center">
          <div>
            <p className="caption flex items-center justify-center gap-1 font-medium text-brand-primary">
              <span className="text-amber-400" aria-hidden="true">
                ★
              </span>
              {booking.rating}
            </p>
            <p className="caption text-brand-primary/50">Rating</p>
          </div>
          <div>
            <p className="caption font-medium text-brand-primary">{booking.jobs}</p>
            <p className="caption text-brand-primary/50">Jobs</p>
          </div>
          <div>
            <p className="caption font-medium text-brand-primary">{booking.price}</p>
            <p className="caption text-brand-primary/50">Price</p>
          </div>
        </div>

        {/* Pills: job type + cadence */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-primary">
            {booking.type}
          </span>
          <span className="inline-block rounded-full border border-brand-primary/20 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-primary/80">
            {booking.cadence}
          </span>
        </div>

        <button
          type="button"
          className="caption mt-4 w-full rounded-full bg-brand-primary py-2 font-heading font-medium text-white transition-colors hover:bg-brand-primary/90"
        >
          Get in Touch
        </button>
      </div>
    </div>
  );
}

function PromoAppStoreBadges() {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
      <a
        href="#"
        className="inline-flex items-center gap-2 rounded-lg bg-black px-3.5 py-2 text-white transition-opacity hover:opacity-85"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.37 12.67c.03 2.9 2.54 3.87 2.57 3.88-.02.07-.4 1.38-1.33 2.73-.8 1.17-1.63 2.33-2.95 2.35-1.29.03-1.7-.76-3.18-.76-1.47 0-1.93.74-3.15.79-1.27.05-2.24-1.26-3.05-2.42-1.65-2.4-2.91-6.79-1.22-9.75.84-1.47 2.34-2.4 3.97-2.43 1.24-.02 2.4.83 3.16.83.75 0 2.17-1.03 3.65-.88.62.03 2.36.25 3.48 1.89-.09.06-2.08 1.21-2.06 3.6l.11.17ZM13.93 4.84c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.62.72-1.16 1.87-1.02 2.97 1.07.08 2.17-.54 2.84-1.35Z" />
        </svg>
        <span className="flex flex-col leading-none">
          <span className="text-[9px] font-normal">Download on the</span>
          <span className="font-heading text-sm font-semibold">App Store</span>
        </span>
      </a>

      <a
        href="#"
        className="inline-flex items-center gap-2 rounded-lg bg-black px-3.5 py-2 text-white transition-opacity hover:opacity-85"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3.6 2.2c-.35.37-.55.9-.55 1.6v16.4c0 .7.2 1.23.55 1.6l.12.1L12.8 13v-.2L3.72 2.1l-.12.1Zm10.9 9.7 2.9 2.9-2.9-2.9Zm3.9-4.2-2.9 2.9-9.1-9.1c.5-.55 1.3-.6 2.2-.1l9.8 6.3Z" />
        </svg>
        <span className="flex flex-col leading-none">
          <span className="text-[9px] font-normal">Get On</span>
          <span className="font-heading text-sm font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}

export default function ChenesaStarDashboard() {
  const [savedOffers, setSavedOffers] = useState(() => new Set());
  const [savedBookings, setSavedBookings] = useState(() => new Set());

  const toggleOffer = (id) => {
    setSavedOffers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleBooking = (id) => {
    setSavedBookings((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleApply = (offer) => {
    // TODO: submit application to customer's offer
    console.log("Apply to offer", offer.id);
  };

  return (
    <div className="mx-auto max-w-6xl pb-10">
      {/* ── Book a service (offers) ── */}
      <section>
        <h1 className="h3">Book a service</h1>

        <div className="mt-5 flex gap-4 overflow-x-auto pb-2">
          {SERVICE_CARDS.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              saved={savedOffers.has(offer.id)}
              onToggleSave={toggleOffer}
              onApply={handleApply}
            />
          ))}
        </div>
      </section>

      {/* ── Upcoming Bookings ── */}
      <section className="mt-8">
        <h2 className="h3">Upcoming Bookings</h2>
        <p className="body-sm mt-1 text-brand-primary/80">
          you have {UPCOMING_BOOKINGS.length} upcoming bookings
        </p>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_BOOKINGS.map((booking) => (
            <StarBookingCard
              key={booking.id}
              booking={booking}
              saved={savedBookings.has(booking.id)}
              onToggleSave={toggleBooking}
            />
          ))}
        </div>
      </section>

      {/* ── Past Bookings ── */}
      <section className="mt-8">
        <h2 className="h3">Past Bookings</h2>
        <p className="body-sm mt-1 text-brand-primary/80">
          you completed {PAST_BOOKINGS.length} bookings
        </p>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PAST_BOOKINGS.map((booking) => (
            <StarBookingCard
              key={booking.id}
              booking={booking}
              saved={savedBookings.has(booking.id)}
              onToggleSave={toggleBooking}
            />
          ))}
        </div>
      </section>

      {/* ── Promo cards ── */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-brand-secondary to-[#F7F8F9] px-6 py-10 text-center">
          <p className="body max-w-xs leading-relaxed text-brand-primary">
            Invite friends &amp; earn $5
            <br />
            <strong className="font-semibold">ChenesaCred</strong> per friend referral
          </p>
          <Link
            to="#"
            className="body mt-5 rounded-full border border-brand-primary/30 bg-transparent px-7 py-2 font-medium text-brand-primary transition-colors hover:bg-white/40"
          >
            Refer &amp; Earn
          </Link>
          <p className="body-sm mt-4 text-brand-primary/80">Ts &amp; Cs apply</p>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-brand-secondary to-[#F7F8F9] px-6 py-10 text-center">
          <p className="body max-w-xs leading-relaxed text-brand-primary">
            Download the app to <strong className="font-semibold">edit your bookings</strong>{" "}
            and <strong className="font-semibold">rebook your favorite ChenesaStar</strong>
          </p>
          <PromoAppStoreBadges />
        </div>
      </section>
    </div>
  );
}