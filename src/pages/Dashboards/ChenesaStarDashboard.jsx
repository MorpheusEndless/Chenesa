import { Link } from "react-router-dom";

const SERVICE_CARDS = [
  {
    id: 1,
    name: "Dr SM Chirisa",
    location: "Harare",
    status: "open",
    estate: "Greendale, Parkhood Estate",
    pay: "$500",
    type: "One Time",
    date: "01 Dec",
    action: "Apply",
    actionStyle: "bg-[#0B6E3F] text-white hover:bg-[#095A33]",
  },
  {
    id: 2,
    name: "Daniel Elephant",
    location: "Harare",
    status: "closed",
    estate: "Goromonzi, Goromonzi Estate",
    pay: "$200",
    type: "Permanent",
    date: "",
    action: "Closed",
    actionStyle: "bg-brand-primary text-white",
  },
  {
    id: 3,
    name: "Mrs Nanc...",
    location: "Harare",
    status: "open",
    estate: "Gunhill, Make th...",
    pay: "$140",
    type: "One Time",
    date: "",
    action: "Apply",
    actionStyle: "bg-[#0B6E3F] text-white hover:bg-[#095A33]",
  },
];

const UPCOMING_BOOKINGS = [
  { id: 1, name: "Dr SM Chirisa", location: "Harare", date: "01 Dec", estate: "Greendale, Parkhood Estate", service: "Baby Sitting", time: "12:30pm" },
  { id: 2, name: "Dr SM Chirisa", location: "Harare", date: "01 Dec", estate: "Greendale, Parkhood Estate", service: "Baby Sitting", time: "12:30pm" },
  { id: 3, name: "Dr SM Chirisa", location: "Harare", date: "01 Dec", estate: "Greendale, Parkhood Estate", service: "Baby Sitting", time: "12:30pm" },
];

const PAST_BOOKINGS = [
  { id: 1, name: "Dr SM Chirisa", location: "Harare", date: "01 Dec", estate: "Greendale, Parkhood Estate", service: "Baby Sitting", time: "12:30pm" },
];

function ServiceOfferCard({ offer }) {
  return (
    <div className="flex w-80 shrink-0 flex-col rounded-2xl border border-brand-primary/15 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-brand-primary/30 to-brand-secondary/40" />
          <div>
            <h3 className="body-sm font-semibold text-brand-primary">{offer.name}</h3>
            <p className="caption text-brand-primary/60">{offer.location}</p>
          </div>
        </div>
        <span
          className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
            offer.status === "open" ? "bg-emerald-500" : "bg-brand-primary"
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Details */}
      <div className="mt-4 space-y-2.5">
        <div className="flex items-center gap-2.5">
          <span className="h-4 w-4 shrink-0 rounded bg-brand-primary/35" />
          <span className="body-sm text-brand-primary">{offer.estate}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="h-4 w-4 shrink-0 rounded bg-brand-primary/35" />
          <span className="body-sm font-medium text-brand-primary">{offer.pay}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="h-4 w-4 shrink-0 rounded bg-brand-primary/35" />
          <span className="body-sm text-brand-primary">
            {offer.type}
            {offer.date && (
              <span className="ml-1.5 text-[11px] text-brand-primary/60">{offer.date}</span>
            )}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          className="caption flex items-center gap-1 text-brand-primary/60 transition-colors hover:text-brand-primary"
        >
          <span aria-hidden="true">⌄</span> More Details
        </button>
        <button
          type="button"
          className={`caption rounded-full px-5 py-1.5 font-medium transition-colors ${offer.actionStyle}`}
        >
          {offer.action}
        </button>
      </div>
    </div>
  );
}

function GreyBookingCard({ booking }) {
  return (
    <div className="w-80 shrink-0 rounded-2xl bg-[#D6D6D8] p-3.5">
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-brand-primary/40 to-brand-secondary/50" />
          <div>
            <p className="caption font-semibold text-brand-primary">{booking.name}</p>
            <p className="text-[10px] text-brand-primary/65">{booking.location}</p>
          </div>
        </div>
        <span className="text-[10px] text-brand-primary/60">{booking.date}</span>
      </div>

      {/* Details */}
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 shrink-0 rounded bg-brand-primary/35" />
          <span className="caption text-brand-primary">{booking.estate}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 shrink-0 rounded bg-brand-primary/35" />
          <span className="caption text-brand-primary">{booking.service}</span>
        </div>
      </div>

      <p className="mt-1 text-right text-[10px] text-brand-primary/60">{booking.time}</p>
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
  return (
    <div className="mx-auto max-w-6xl pb-10">
      {/* ── Book a service (offers) ── */}
      <section>
        <h1 className="h3">Book a service</h1>

        <div className="mt-5 flex gap-4 overflow-x-auto pb-2">
          {SERVICE_CARDS.map((offer) => (
            <ServiceOfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      {/* ── Upcoming Bookings ── */}
      <section className="mt-8">
        <h2 className="h3">Upcoming Bookings</h2>
        <p className="body-sm mt-1 text-brand-primary/80">
          you have {UPCOMING_BOOKINGS.length} upcoming bookings
        </p>

        <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
          {UPCOMING_BOOKINGS.map((booking) => (
            <GreyBookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      </section>

      {/* ── Past Bookings ── */}
      <section className="mt-8">
        <h2 className="h3">Past Bookings</h2>
        <p className="body-sm mt-1 text-brand-primary/80">
          you completed {PAST_BOOKINGS.length} bookings
        </p>

        <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
          {PAST_BOOKINGS.map((booking) => (
            <GreyBookingCard key={booking.id} booking={booking} />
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