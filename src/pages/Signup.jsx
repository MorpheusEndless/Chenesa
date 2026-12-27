import { Link, useNavigate } from "react-router-dom";
import ChenesaLogo from "../components/ChenesaLogo";

const inputClass =
  "body w-full rounded-xl border border-transparent bg-[#D6D6D8] px-4 py-3.5 text-brand-primary outline-none transition-all placeholder:text-brand-primary/50 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20";

const STEPS = [
  { number: 1, text: "Register your account.", active: true },
  { number: 2, text: "Set up your profile information", active: false },
  { number: 3, text: "Verify your identity through passport/ID", active: false },
];

export default function Signup() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: create account via API
    navigate("/signup/role");
  };

  return (
    <div className="min-h-screen bg-brand-bg p-1.5 sm:p-2">
      <div className="grid min-h-[calc(100vh-0.75rem)] gap-1.5 sm:min-h-[calc(100vh-1rem)] sm:gap-2 lg:grid-cols-2">
        {/* ── Left: rounded navy board with clouds + glass ── */}
        <div className="relative hidden overflow-hidden rounded-[2rem] bg-brand-primary p-10 lg:flex lg:flex-col lg:justify-between xl:p-12">
          <div
            className="cloud h-64 w-[28rem]"
            style={{ top: "8%", left: "-10%", animationDuration: "44s", animationDelay: "0s" }}
          />
          <div
            className="cloud h-80 w-[34rem]"
            style={{ top: "18%", left: "-5%", animationDuration: "52s", animationDelay: "-18s" }}
          />
          <div
            className="cloud h-56 w-[26rem]"
            style={{ top: "42%", left: "-15%", animationDuration: "40s", animationDelay: "-30s" }}
          />
          <div
            className="cloud h-72 w-[30rem]"
            style={{ top: "58%", left: "-8%", animationDuration: "58s", animationDelay: "-10s" }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/10 via-transparent to-brand-primary/50 backdrop-blur-2xl" />

          <div className="relative z-10">
            <ChenesaLogo variant={2} className="h-15 w-auto" />
          </div>

          <div className="relative z-10 mt-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm text-white/90 backdrop-blur-xl">
              Join Us to Build
              <span className="text-xs" aria-hidden="true">✨</span>
            </span>

            <h2 className="mt-5 font-heading text-4xl font-normal tracking-tight text-white xl:text-5xl">
              Start your Journey
            </h2>
            <p className="body-sm mt-2 text-white/80">
              Follow these simple steps to set up your account
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3.5">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className={
                    step.active
                      ? "flex min-h-[140px] flex-col justify-between rounded-2xl border border-white/25 bg-white/[0.08] p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] ring-1 ring-brand-secondary/40 backdrop-blur-xl"
                      : "flex min-h-[140px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
                  }
                >
                  <span
                    className={
                      step.active
                        ? "flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft font-heading text-sm font-semibold text-brand-primary"
                        : "flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/5 font-heading text-sm font-semibold text-white/90"
                    }
                  >
                    {step.number}
                  </span>

                  <p className="body-sm mt-4 font-medium leading-snug text-white/90">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: rounded white board with form ── */}
        <div className="flex items-center justify-center rounded-[2rem] bg-white px-6 py-10 sm:px-12 lg:px-14">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <div className="mb-8 lg:hidden">
              <div className="inline-flex rounded-xl bg-brand-primary px-4 py-2.5">
                <ChenesaLogo variant={2} className="h-15 w-auto" />
              </div>
            </div>

            <h1 className="text-center font-heading text-4xl font-medium leading-tight text-brand-primary sm:text-5xl">
              Join Us
            </h1>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              {/* Phone Number */}
              <div>
                <label htmlFor="phone" className="body mb-2 block text-brand-primary">
                  Phone Number
                </label>
                <div className="flex items-center rounded-xl border border-transparent bg-[#D6D6D8] px-4 py-3.5 transition-all focus-within:border-brand-secondary focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-secondary/20">
                  <span className="mr-2 text-base leading-none" aria-hidden="true">
                    🇿🇼
                  </span>
                  <span className="body mr-1.5 text-brand-primary/50">+263</span>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="774 517 351"
                    className="body w-full bg-transparent text-brand-primary outline-none placeholder:text-brand-primary/40"
                  />
                </div>
              </div>

              {/* Full Name + Username */}
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="fullname" className="body mb-2 block text-brand-primary">
                    Full Name
                  </label>
                  <input
                    id="fullname"
                    type="text"
                    placeholder="Daniel Elephant"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="username" className="body mb-2 block text-brand-primary">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    placeholder="Mr Elephant..."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="body mb-2 block text-brand-primary">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="**************"
                  className={inputClass}
                />
                <p className="caption mt-2 text-brand-primary/80">
                  At least 12 characters, no more than 20 characters. Uppercase letters,
                  lowercase letters, number, and symbols.
                </p>
              </div>

              <button
                type="submit"
                className="body w-full rounded-full bg-brand-primary py-3.5 font-heading font-medium text-white transition-colors hover:bg-brand-primary/90"
              >
                Continue
              </button>

              <p className="body-sm text-center text-brand-primary">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-brand-primary transition-colors hover:text-brand-secondary"
                >
                  Log in
                </Link>
              </p>
            </form>

            <p className="body-sm my-4 text-center text-brand-primary/80">Or</p>

            {/* Social signup buttons */}
            <div className="space-y-3">
              <button
                type="button"
                className="body flex w-full items-center justify-center gap-2.5 rounded-full border border-brand-primary/20 bg-white py-3 text-brand-primary transition-colors hover:bg-brand-soft/40"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
                  />
                </svg>
                Sign up with Google
              </button>

              <button
                type="button"
                className="body flex w-full items-center justify-center gap-2.5 rounded-full border border-brand-primary/20 bg-white py-3 text-brand-primary transition-colors hover:bg-brand-soft/40"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-brand-primary"
                  aria-hidden="true"
                >
                  <path d="M16.37 12.67c.03 2.9 2.54 3.87 2.57 3.88-.02.07-.4 1.38-1.33 2.73-.8 1.17-1.63 2.33-2.95 2.35-1.29.03-1.7-.76-3.18-.76-1.47 0-1.93.74-3.15.79-1.27.05-2.24-1.26-3.05-2.42-1.65-2.4-2.91-6.79-1.22-9.75.84-1.47 2.34-2.4 3.97-2.43 1.24-.02 2.4.83 3.16.83.75 0 2.17-1.03 3.65-.88.62.03 2.36.25 3.48 1.89-.09.06-2.08 1.21-2.06 3.6l.11.17ZM13.93 4.84c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.62.72-1.16 1.87-1.02 2.97 1.07.08 2.17-.54 2.84-1.35Z" />
                </svg>
                Sign up with Apple
              </button>
            </div>

            <p className="caption mt-5 text-center leading-relaxed text-brand-primary/80">
              By signing up I confirm that I carefully have read and agreed to the{" "}
              <Link to="#" className="font-bold text-brand-primary underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link to="#" className="font-bold text-brand-primary underline">
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}