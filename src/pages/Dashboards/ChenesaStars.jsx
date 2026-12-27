import { useId, useState } from "react";

const CHENESASTARS = [
  { id: "star-1", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, type: "Indoor Cleaning" },
  { id: "star-2", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, type: "Outdoor Services" },
  { id: "star-3", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, type: "Office Cleaning" },
  { id: "star-4", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, type: "Babysitting" },
  { id: "star-5", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, type: "Laundry & Ironing" },
  { id: "star-6", name: "Dr SM Chirisa", verified: true, rating: "4.1", jobs: 128, type: "Moving Cleaning" },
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
      aria-label={saved ? "Remove saved ChenesaStar" : "Save ChenesaStar"}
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

function StarCard({ star, saved, onToggleSave }) {
  return (
    <div className="flex flex-col rounded-2xl border border-brand-primary/10 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      {/* Banner placeholder */}
      <div className="h-28 w-full rounded-xl bg-[#D6D6D8]" />

      {/* Overlapping avatar + info */}
      <div className="px-1">
        <div className="-mt-7 ml-3 h-14 w-14 rounded-full border-2 border-white bg-[#D6D6D8]" />

        <div className="mt-2 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="body truncate font-medium text-brand-primary">{star.name}</h3>
            <p className="caption flex items-center gap-1 text-brand-primary/60">
              Verified
              {star.verified && <VerifiedBadge />}
            </p>
          </div>
          <BookmarkButton saved={saved} onClick={() => onToggleSave?.(star.id)} />
        </div>

        {/* Stats row: rating · jobs */}
        <div className="mt-3 grid grid-cols-2 gap-1 text-center">
          <div>
            <p className="caption flex items-center justify-center gap-1 font-medium text-brand-primary">
              <span className="text-amber-400" aria-hidden="true">
                ★
              </span>
              {star.rating}
            </p>
            <p className="caption text-brand-primary/50">Rating</p>
          </div>
          <div>
            <p className="caption font-medium text-brand-primary">{star.jobs}</p>
            <p className="caption text-brand-primary/50">Jobs</p>
          </div>
        </div>

        {/* Job type pill */}
        <span className="mt-3 inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-primary">
          {star.type}
        </span>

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

export default function ChenesaStars() {
  const [savedIds, setSavedIds] = useState(() => new Set());

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-6xl pb-16">
      <h1 className="h3">Your ChenesaStars</h1>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CHENESASTARS.map((star) => (
          <StarCard
            key={star.id}
            star={star}
            saved={savedIds.has(star.id)}
            onToggleSave={toggleSave}
          />
        ))}
      </div>

      {/* Book Now CTA */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          className="body rounded-full bg-brand-primary px-16 py-3.5 font-heading text-lg font-medium text-white transition-colors hover:bg-brand-primary/90"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}