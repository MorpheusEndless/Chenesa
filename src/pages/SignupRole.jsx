import { Link, useNavigate } from "react-router-dom";
import ChenesaLogo from "../components/ChenesaLogo";

const ROLES = [
  {
    id: "customer",
    title: "Customer",
    subtitle: "I need help",
    description: "Book trusted help for your home, events, or ongoing needs.",
    emoji: "🏠",
    actionLabel: "Sign in as a Customer",
    buttonClass: "bg-brand-primary text-white group-hover:bg-brand-primary/90",
  },
  {
    id: "company",
    title: "Company",
    subtitle: "I represent a business",
    description: "Find vetted staff for your team, or manage ongoing staffing needs.",
    emoji: "🏢",
    actionLabel: "Sign in as a Company",
    buttonClass: "bg-brand-secondary text-white group-hover:bg-brand-secondary/90",
  },
  {
    id: "chesastar",
    title: "ChenesaStar",
    subtitle: "I want to offer help",
    description: "Join as a vetted helper and connect with customers on your schedule.",
    emoji: "⭐",
    actionLabel: "Sign in as a ChenesaStar",
    buttonClass: "bg-brand-secondary text-white group-hover:bg-brand-secondary/90",
  },
];

function RoleCard({ role, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(role.id)}
      className="group flex w-full flex-col rounded-2xl border border-brand-primary/10 bg-white p-6 text-left shadow-sm transition-all hover:border-brand-secondary hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="text-3xl" aria-hidden="true">
          {role.emoji}
        </div>
        <span className="caption mt-1 uppercase tracking-wider text-brand-secondary">
          {role.subtitle}
        </span>
      </div>

      <h2 className="h4 mt-4">{role.title}</h2>
      <p className="body-sm mt-2 flex-1 text-brand-primary/60">{role.description}</p>

      <div
        className={`body mt-5 w-full rounded-full py-2.5 text-center font-heading font-medium transition-colors ${role.buttonClass}`}
      >
        {role.actionLabel}
      </div>
    </button>
  );
}

export default function SignupRole() {
  const navigate = useNavigate();

  const pickRole = (roleId) => {
    // TODO: save role to the user's account via API
    navigate(`/signup/role/${roleId}`);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      {/* ── Top cloud bar ── */}
      <div className="relative flex h-20 shrink-0 items-center overflow-hidden bg-brand-primary px-8 sm:h-24 sm:px-12">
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
          <ChenesaLogo variant={2} className="h-15 w-auto" />
        </div>
      </div>

      {/* ── Main content ── */}
      <main className="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-brand-soft/40 via-white to-brand-soft/30 px-6 py-12">
        <h1 className="text-center font-heading text-3xl font-medium tracking-tight text-brand-primary sm:text-5xl">
          What would you like to do?
        </h1>

        <div className="mt-10 w-full max-w-4xl">
          <div className="mx-auto max-w-md">
            <RoleCard role={ROLES[0]} onSelect={pickRole} />
            <p className="body-sm mt-3 text-center text-brand-primary/80">
              Need an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-brand-primary transition-colors hover:text-brand-secondary"
              >
                Sign Up!
              </Link>
            </p>
          </div>

          <div className="mx-auto my-8 flex max-w-md items-center gap-4">
            <span className="h-px flex-1 bg-brand-primary/15" />
            <span className="body-sm text-brand-primary/80">Or</span>
            <span className="h-px flex-1 bg-brand-primary/15" />
          </div>

          <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
            <RoleCard role={ROLES[1]} onSelect={pickRole} />
            <RoleCard role={ROLES[2]} onSelect={pickRole} />
          </div>

          <button
            type="button"
            onClick={() => pickRole("chesastar")}
            className="body mx-auto mt-5 block text-center text-brand-primary transition-colors hover:text-brand-secondary"
          >
            Apply to be a ChenesaStar !
          </button>
        </div>

        <p className="body-sm mx-auto mt-8 max-w-xl text-center leading-relaxed text-brand-primary/80">
          By creating an account or continuing to use the Chenesa application,
          website, or software, you acknowledge and agree that you have
          accepted the{" "}
          <Link to="#" className="font-bold text-brand-primary underline">
            terms of service
          </Link>{" "}
          and have reviewed the{" "}
          <Link to="#" className="font-bold text-brand-primary underline">
            privacy policy
          </Link>
          .
        </p>
      </main>

      {/* ── Bottom cloud bar ── */}
      <div className="relative h-16 shrink-0 overflow-hidden bg-brand-primary sm:h-20">
        <div
          className="cloud h-16 w-56"
          style={{ top: "-20%", animationDuration: "40s", animationDelay: "-10s" }}
        />
        <div
          className="cloud h-20 w-72"
          style={{ top: "10%", animationDuration: "54s", animationDelay: "-30s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/30 via-transparent to-brand-primary/40 backdrop-blur-xl" />
      </div>
    </div>
  );
}