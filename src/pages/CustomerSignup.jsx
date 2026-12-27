import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ChenesaLogo from "../components/ChenesaLogo";

const inputClass =
  "body w-full rounded-xl border border-transparent bg-[#D6D6D8] px-4 py-3.5 text-brand-primary outline-none transition-all placeholder:text-brand-primary/50 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20";

const STEPS = [
  { number: 1, text: "Register your account.", active: false },
  { number: 2, text: "Set up your profile information", active: true },
  { number: 3, text: "Verify your identity through passport/ID", active: false },
];

function FileField({ id, label, hint, fileName, onChange, accept }) {
  return (
    <div>
      <label htmlFor={id} className="body mb-2 block text-brand-primary">
        {label}
      </label>
      <label
        htmlFor={id}
        className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-brand-primary/30 bg-[#F1F3F4] px-4 py-3 transition-colors hover:border-brand-secondary hover:bg-brand-soft/40"
      >
        <span
          className={`body-sm truncate ${
            fileName ? "font-medium text-brand-primary" : "text-brand-primary/60"
          }`}
        >
          {fileName || "Click to upload"}
        </span>
        <span className="caption shrink-0 rounded-full bg-white px-3 py-1 font-medium text-brand-primary shadow-sm">
          Browse
        </span>
      </label>
      <input
        id={id}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0]?.name || "")}
      />
      {hint && <p className="caption mt-1.5 text-brand-primary/55">{hint}</p>}
    </div>
  );
}

export default function CustomerSignup() {
  const navigate = useNavigate();
  const [fileName, setFileName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: save customer profile details via API
    navigate("/dashboard");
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
            <ChenesaLogo variant={2} className="h-14 w-auto" />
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
                <ChenesaLogo variant={2} className="h-10 w-auto" />
              </div>
            </div>

            <Link
              to="/signup/role"
              className="body-sm inline-block text-brand-secondary hover:underline"
            >
              ← Change role
            </Link>

            <h1 className="h2 mt-4">Set up your profile</h1>
            <p className="body-sm mt-2 text-brand-primary/60">
              Tell us a bit about you
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="body mb-2 block text-brand-primary">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="body mb-2 block text-brand-primary">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="**************"
                  className={inputClass}
                  required
                />
              </div>

              <FileField
                id="profilePicture"
                label="Upload picture"
                hint="A clear photo of yourself for your profile."
                fileName={fileName}
                onChange={setFileName}
                accept="image/*"
              />

              <button
                type="submit"
                className="body w-full rounded-full bg-brand-primary py-3.5 font-heading font-medium text-white transition-colors hover:bg-brand-primary/90"
              >
                Finish &amp; go to dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}