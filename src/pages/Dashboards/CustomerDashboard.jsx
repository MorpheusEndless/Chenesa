import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookingModal from "../../components/ui/BookingModal";
import PriceModal from "../../components/ui/PriceModal";
import MatchListModal from "../../components/ui/MatchListModal";
import MatchRevealModal from "../../components/ui/MatchRevealModal";

const SERVICES = [
  { id: "indoor", label: "Indoor\nCleaning", emoji: "🧹", basePrice: 40 },
  { id: "outdoor", label: "Outdoor\nServices", emoji: "🌿", basePrice: 35 },
  { id: "office", label: "Office\nCleaning", emoji: "🏢", basePrice: 60 },
  { id: "moving", label: "Moving\nCleaning", emoji: "🏡", basePrice: 80 },
  { id: "babysitting", label: "Babysitting", emoji: "👶", basePrice: 30 },
  { id: "laundry", label: "Laundry &\nIroning", emoji: "🧺", basePrice: 25 },
  { id: "momHelper", label: "Mom's\nHelper", emoji: "👩‍🍼", basePrice: 35 },
  { id: "airbnb", label: "Airbnb\nCleaning", emoji: "🏘️", basePrice: 55 },
  { id: "elderCare", label: "Elder\nCare", emoji: "👵", basePrice: 45 },
  { id: "express", label: "Express\nCleaning", emoji: "⚡", basePrice: 65 },
  { id: "extraCare", label: "Extra\nCare", emoji: "🌟", basePrice: 50 },
];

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

export default function CustomerDashboard() {
  const navigate = useNavigate();

  // Booking flow: null → "form" → "price" → "match" → "reveal"
  const [stage, setStage] = useState(null);
  const [service, setService] = useState(null);
  const [bookingValues, setBookingValues] = useState(null);
  const [offerAmount, setOfferAmount] = useState(null);
  const [matchedStar, setMatchedStar] = useState(null);

  const openService = (serviceId) => {
    setService(SERVICES.find((s) => s.id === serviceId) || SERVICES[0]);
    setBookingValues(null);
    setOfferAmount(null);
    setMatchedStar(null);
    setStage("form");
  };

  const closeAll = () => {
    setStage(null);
    setMatchedStar(null);
  };

  const handleFormConfirm = ({ serviceId, values }) => {
    setService(SERVICES.find((s) => s.id === serviceId) || service);
    setBookingValues(values);
    setStage("price");
  };

  const handlePriceConfirm = ({ amount }) => {
    setOfferAmount(amount);
    setStage("match");
  };

  const handleSelectStar = (star) => {
    setMatchedStar(star);
    setStage("reveal");
  };

  const handleMessage = (star) => {
    closeAll();
    navigate("/dashboard/messaging", { state: { starName: star.name } });
  };

  return (
    <div className="mx-auto max-w-6xl pb-10">
      {/* ── Book a service ── */}
      <section>
        <h1 className="h2">Book a service</h1>

        <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => openService(s.id)}
              className="group relative flex h-40 w-44 shrink-0 flex-col items-center justify-between rounded-2xl border border-brand-primary/10 bg-[#F1F3F4] p-4 text-center transition-all hover:border-brand-secondary hover:shadow-sm"
            >
              <div className="flex flex-1 items-center justify-center text-5xl">
                {s.emoji}
              </div>
              <span className="body-sm whitespace-pre-line font-medium leading-tight text-brand-primary">
                {s.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Upcoming Bookings ── */}
      <section className="mt-10">
        <h2 className="h3">Upcoming Bookings</h2>
        <p className="body-sm mt-1.5 text-brand-primary/80">No upcoming bookings</p>
      </section>

      {/* ── Past Bookings ── */}
      <section className="mt-8">
        <h2 className="h3">Past Bookings</h2>
        <p className="body-sm mt-1.5 text-brand-primary/80">No Past bookings</p>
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
            to="/dashboard/refer"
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

      {/* ── Book Now CTA ── */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => openService(SERVICES[0].id)}
          className="body rounded-full bg-brand-primary px-16 py-3.5 font-heading text-lg font-medium text-white transition-colors hover:bg-brand-primary/90"
        >
          Book Now
        </button>
      </div>

      {/* ── Flow modals ── */}
      {stage === "form" && service && (
        <BookingModal
          services={SERVICES}
          initialServiceId={service.id}
          onClose={closeAll}
          onConfirm={handleFormConfirm}
        />
      )}

      {stage === "price" && service && (
        <PriceModal
          service={service}
          recommended={service.basePrice}
          onClose={closeAll}
          onConfirm={handlePriceConfirm}
        />
      )}

      {stage === "match" && service && (
        <MatchListModal
          service={service}
          offerAmount={offerAmount}
          onClose={closeAll}
          onSelect={handleSelectStar}
        />
      )}

      {stage === "reveal" && matchedStar && service && (
        <MatchRevealModal
          star={matchedStar}
          service={service}
          offerAmount={offerAmount}
          values={bookingValues}
          onClose={closeAll}
          onMessage={() => handleMessage(matchedStar)}
        />
      )}
    </div>
  );
}