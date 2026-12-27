import { useState } from "react";

const TABS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "completed", label: "Completed" },
  { id: "canceled", label: "Canceled" },
];

const BOOKING_SETS = [
  { id: 1, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
  { id: 2, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
  { id: 3, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
];

const ONE_TIME_BOOKINGS = [
  { id: 1, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
];

function BookingCard({ booking, onCancel }) {
  return (
    <div className="flex flex-col rounded-2xl border border-brand-primary/10 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      {/* Banner placeholder */}
      <div className="h-28 w-full rounded-xl bg-[#D6D6D8]" />

      {/* Overlapping avatar + info */}
      <div className="px-1">
        <div className="-mt-7 ml-3 h-14 w-14 rounded-full border-2 border-white bg-[#D6D6D8]" />

        <div className="mt-2 flex items-start justify-between">
          <div>
            <h3 className="body font-medium text-brand-primary">{booking.name}</h3>
            <p className="caption text-brand-primary/60">{booking.location}</p>
          </div>
          <span
            className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[#D6D6D8]"
            aria-hidden="true"
          />
        </div>

        {/* Stats row */}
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
            <p className="caption font-medium text-brand-primary">{booking.rate1}</p>
            <p className="caption text-brand-primary/50">Rating</p>
          </div>
          <div>
            <p className="caption font-medium text-brand-primary">{booking.rate2}</p>
            <p className="caption text-brand-primary/50">Rating</p>
          </div>
        </div>

        <button
          type="button"
          className="caption mt-4 w-full rounded-full bg-brand-primary py-2 font-heading font-medium text-white transition-colors hover:bg-brand-primary/90"
        >
          Get in Touch
        </button>

        <button
          type="button"
          onClick={() => onCancel?.(booking.id)}
          className="caption mt-2 w-full rounded-full border border-red-500/30 py-2 font-heading font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          Cancel Booking
        </button>
      </div>
    </div>
  );
}

function EmptyState({ label }) {
  return (
    <div className="mt-4 rounded-2xl border border-dashed border-brand-primary/20 bg-white/60 px-6 py-10 text-center">
      <p className="body-sm text-brand-primary/60">No {label.toLowerCase()} bookings</p>
    </div>
  );
}

export default function Bookings() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const handleCancel = (bookingId) => {
    // TODO: confirm + cancel via API
    console.log("Cancel booking", bookingId);
  };

  return (
    <div className="mx-auto max-w-6xl pb-16">
      <h1 className="h3">My Bookings</h1>

      {/* Tabs */}
      <div className="mt-5 flex items-center gap-8 border-b border-brand-primary/10">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`body relative pb-3 font-medium transition-colors ${
                isActive
                  ? "text-brand-primary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-brand-primary"
                  : "text-brand-primary/60 hover:text-brand-primary"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeTab === "upcoming" && (
        <div className="mt-6 space-y-10">
          {/* Booking Sets */}
          <section>
            <h2 className="h4">Booking Sets</h2>
            <p className="body-sm mt-1 text-brand-primary/80">
              You have {BOOKING_SETS.length} Booking Sets
            </p>

            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {BOOKING_SETS.map((booking) => (
                <BookingCard key={booking.id} booking={booking} onCancel={handleCancel} />
              ))}
            </div>
          </section>

          {/* One Time Bookings */}
          <section>
            <h2 className="h4">One Time Bookings</h2>
            <p className="body-sm mt-1 text-brand-primary/80">
              You have {ONE_TIME_BOOKINGS.length} One time Booking
            </p>

            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ONE_TIME_BOOKINGS.map((booking) => (
                <BookingCard key={booking.id} booking={booking} onCancel={handleCancel} />
              ))}
            </div>
          </section>
        </div>
      )}

      {activeTab === "completed" && <EmptyState label="completed" />}
      {activeTab === "canceled" && <EmptyState label="canceled" />}
    </div>
  );
}