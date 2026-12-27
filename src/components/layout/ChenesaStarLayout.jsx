import { Link, NavLink, Outlet } from "react-router-dom";
import ChenesaLogo from "../ChenesaLogo";
import { useUser } from "../../context/UserContext";

const STAR_NAV = [
  { label: "Home", to: "/chesastar-dashboard", end: true, emoji: "🏠" },
  { label: "Profile", to: "/chesastar-dashboard/profile", emoji: "👤" },
  { label: "Bookings", to: "/chesastar-dashboard/bookings", emoji: "📅" },
  { label: "Earnings", to: "/chesastar-dashboard/earnings", emoji: "💰" },
  { label: "Location", to: "/chesastar-dashboard/location", emoji: "📍" },
  { label: "Payments", to: "/chesastar-dashboard/payments", emoji: "💳" },
  { label: "Vouchers", to: "/chesastar-dashboard/vouchers", emoji: "🎟️" },
  { label: "Messaging", to: "/chesastar-dashboard/messaging", emoji: "💬" },
];

const FILTERS = [
  { label: "Number of Kids", id: "kids" },
  { label: "Location", id: "location" },
  { label: "States", id: "states" },
];

export default function ChenesaStarLayout() {
  const { avatarUrl } = useUser();

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F7F8F9]">
      {/* ── Top cloud header with filters ── */}
      <header className="relative flex h-20 shrink-0 items-center justify-between overflow-hidden bg-brand-primary px-6 sm:px-8">
        <div
          className="cloud h-20 w-64"
          style={{ top: "-20%", animationDuration: "36s", animationDelay: "0s" }}
        />
        <div
          className="cloud h-24 w-80"
          style={{ top: "10%", animationDuration: "48s", animationDelay: "-16s" }}
        />
        <div
          className="cloud h-16 w-52"
          style={{ top: "30%", animationDuration: "42s", animationDelay: "-28s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/40 via-transparent to-brand-primary/30 backdrop-blur-xl" />

        <div className="relative z-10">
          <ChenesaLogo variant={2} className="h-12 w-auto" />
        </div>

        <div className="relative z-10 hidden items-center gap-3 md:flex">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              {filter.label}
              <span className="text-[10px] leading-none" aria-hidden="true">
                ⌄
              </span>
            </button>
          ))}
        </div>

        <div className="relative z-10">
          <Link
            to="/chesastar-dashboard/profile"
            aria-label="Account profile"
            className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-brand-secondary font-heading text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt="Profile" className="h-full w-full object-cover" />
            ) : (
              "DE"
            )}
          </Link>
        </div>
      </header>

      {/* ── Body: Sidebar + Main ── */}
      <div className="flex flex-1">
        <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-brand-primary/10 bg-white px-4 py-6 md:flex">
          <div>
            <nav className="space-y-1.5">
              {STAR_NAV.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-2.5 transition-colors ${
                      isActive
                        ? "bg-brand-primary font-medium text-white"
                        : "text-brand-primary hover:bg-brand-soft/60"
                    }`
                  }
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="body-sm font-medium">{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-8 border-t border-brand-primary/10 pt-6">
              <Link
                to="/login"
                className="body flex items-center gap-3 px-4 py-2 font-medium uppercase tracking-wide text-brand-primary transition-colors hover:text-brand-secondary"
              >
                <span className="text-base leading-none" aria-hidden="true">
                  🚪
                </span>
                Sign Out
              </Link>
            </div>
          </div>

          <div className="space-y-2 px-4 pt-8">
            <Link to="#" className="body-sm block text-brand-primary hover:text-brand-secondary">
              Help
            </Link>
            <Link to="#" className="body-sm block text-brand-primary hover:text-brand-secondary">
              Contact Us
            </Link>
            <Link to="#" className="body-sm block text-brand-primary hover:text-brand-secondary">
              Terms &amp; Conditions
            </Link>
          </div>
        </aside>

        <main className="flex-1 overflow-x-hidden px-6 py-8 sm:px-10">
          <Outlet />
        </main>
      </div>

      {/* ── Bottom cloud bar ── */}
      <footer className="relative h-12 shrink-0 overflow-hidden bg-brand-primary sm:h-14">
        <div
          className="cloud h-16 w-56"
          style={{ top: "-20%", animationDuration: "40s", animationDelay: "-10s" }}
        />
        <div
          className="cloud h-20 w-72"
          style={{ top: "10%", animationDuration: "54s", animationDelay: "-30s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/30 via-transparent to-brand-primary/40 backdrop-blur-xl" />
      </footer>
    </div>
  );
}