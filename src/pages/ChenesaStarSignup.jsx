import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ChenesaLogo from "../components/ChenesaLogo";

const inputClass =
  "body w-full rounded-xl border border-transparent bg-[#D6D6D8] px-4 py-3.5 text-brand-primary outline-none transition-all placeholder:text-brand-primary/50 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20";

const STAGES = [
  {
    number: 1,
    title: "Personal details",
    subtitle: "Tell us who you are",
    cardLabel: "Personal details",
  },
  {
    number: 2,
    title: "Documents & verification",
    subtitle: "Upload your IDs and clearances",
    cardLabel: "Documents & verification",
  },
  {
    number: 3,
    title: "Work experience & next of kin",
    subtitle: "Experience and emergency contact",
    cardLabel: "Work experience & next of kin",
  },
];

const MARITAL_STATUSES = ["Single", "Married", "Divorced", "Widowed"];
const RELIGIONS = ["Christianity", "Islam", "Traditional", "Other", "Prefer not to say"];
const RELATIONSHIPS = ["Spouse", "Parent", "Sibling", "Relative", "Friend", "Other"];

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

function StagePersonal({ data, handleChange }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="firstName" className="body mb-2 block text-brand-primary">
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="Daniel"
            value={data.firstName}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
        <div>
          <label htmlFor="lastName" className="body mb-2 block text-brand-primary">
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Elephant"
            value={data.lastName}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="body mb-2 block text-brand-primary">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={data.email}
          onChange={handleChange}
          className={inputClass}
          required
        />
      </div>

      <div>
        <label htmlFor="mobile" className="body mb-2 block text-brand-primary">
          Mobile number
        </label>
        <input
          id="mobile"
          name="mobile"
          type="tel"
          placeholder="+263 7XX XXX XXX"
          value={data.mobile}
          onChange={handleChange}
          className={inputClass}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="age" className="body mb-2 block text-brand-primary">
            Age
          </label>
          <input
            id="age"
            name="age"
            type="number"
            min="16"
            max="80"
            placeholder="24"
            value={data.age}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
        <div>
          <label htmlFor="maritalStatus" className="body mb-2 block text-brand-primary">
            Marital status
          </label>
          <select
            id="maritalStatus"
            name="maritalStatus"
            value={data.maritalStatus}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select…</option>
            {MARITAL_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="religion" className="body mb-2 block text-brand-primary">
          Religion
        </label>
        <select
          id="religion"
          name="religion"
          value={data.religion}
          onChange={handleChange}
          className={inputClass}
          required
        >
          <option value="">Select…</option>
          {RELIGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="nationalId" className="body mb-2 block text-brand-primary">
          National ID number
        </label>
        <input
          id="nationalId"
          name="nationalId"
          type="text"
          placeholder="63-123456-A-42"
          value={data.nationalId}
          onChange={handleChange}
          className={inputClass}
          required
        />
      </div>
    </>
  );
}

function StageDocuments({ files, onFile }) {
  return (
    <>
      <FileField
        id="profilePicture"
        label="Profile picture"
        hint="A clear photo of yourself for your profile."
        fileName={files.profilePicture}
        onChange={onFile("profilePicture")}
        accept="image/*"
      />
      <FileField
        id="passportPhoto"
        label="Passport size photo"
        hint="Recent photo on a plain background."
        fileName={files.passportPhoto}
        onChange={onFile("passportPhoto")}
        accept="image/*"
      />
      <FileField
        id="selfieId"
        label="Selfie holding your ID"
        hint="Both your face and your ID must be clearly visible."
        fileName={files.selfieId}
        onChange={onFile("selfieId")}
        accept="image/*"
      />
      <FileField
        id="policeClearance"
        label="Police clearance"
        hint="Valid police clearance certificate."
        fileName={files.policeClearance}
        onChange={onFile("policeClearance")}
        accept="image/*,.pdf"
      />

      <div className="border-t border-brand-primary/10 pt-4">
        <p className="body-sm font-semibold text-brand-primary">Proof of residence</p>
        <p className="caption mt-1 text-brand-primary/60">
          Affidavit signed by your landlord.
        </p>
      </div>

      <FileField
        id="houseBill"
        label="House bill"
        hint="Recent utility bill showing your address."
        fileName={files.houseBill}
        onChange={onFile("houseBill")}
        accept="image/*,.pdf"
      />
      <FileField
        id="landlordId"
        label="Landlord signature or ID"
        hint="Signed affidavit or copy of your landlord's ID."
        fileName={files.landlordId}
        onChange={onFile("landlordId")}
        accept="image/*,.pdf"
      />
    </>
  );
}

function StageExperience({ data, handleChange }) {
  return (
    <>
      <div>
        <label htmlFor="yearsExperience" className="body mb-2 block text-brand-primary">
          Years of experience
        </label>
        <input
          id="yearsExperience"
          name="yearsExperience"
          type="number"
          min="0"
          max="50"
          placeholder="3"
          value={data.yearsExperience}
          onChange={handleChange}
          className={inputClass}
          required
        />
      </div>

      <div>
        <label htmlFor="experienceDesc" className="body mb-2 block text-brand-primary">
          Describe your work experience
        </label>
        <textarea
          id="experienceDesc"
          name="experienceDesc"
          rows={4}
          placeholder="Tell us about the work you've done…"
          value={data.experienceDesc}
          onChange={handleChange}
          className={`${inputClass} resize-y`}
          required
        />
      </div>

      <div className="border-t border-brand-primary/10 pt-4">
        <p className="body-sm font-semibold text-brand-primary">Next of kin</p>
      </div>

      <div>
        <label htmlFor="kinName" className="body mb-2 block text-brand-primary">
          Full name
        </label>
        <input
          id="kinName"
          name="kinName"
          type="text"
          placeholder="Jane Elephant"
          value={data.kinName}
          onChange={handleChange}
          className={inputClass}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="kinRelationship" className="body mb-2 block text-brand-primary">
            Relationship
          </label>
          <select
            id="kinRelationship"
            name="kinRelationship"
            value={data.kinRelationship}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select…</option>
            {RELATIONSHIPS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="kinPhone" className="body mb-2 block text-brand-primary">
            Phone number
          </label>
          <input
            id="kinPhone"
            name="kinPhone"
            type="tel"
            placeholder="+263 7XX XXX XXX"
            value={data.kinPhone}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
      </div>
    </>
  );
}

export default function ChenesaStarSignup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    age: "",
    maritalStatus: "",
    religion: "",
    nationalId: "",
    yearsExperience: "",
    experienceDesc: "",
    kinName: "",
    kinRelationship: "",
    kinPhone: "",
  });

  const [files, setFiles] = useState({
    profilePicture: "",
    passportPhoto: "",
    selfieId: "",
    policeClearance: "",
    houseBill: "",
    landlordId: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const handleChange = (e) =>
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const setFile = (key) => (name) =>
    setFiles((prev) => ({ ...prev, [key]: name }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    // TODO: submit ChenesaStar application via API
    navigate("/chesastar-dashboard");
  };

  const stage = STAGES.find((s) => s.number === step);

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
              {STAGES.map((s) => {
                const active = s.number === step;
                return (
                  <div
                    key={s.number}
                    className={
                      active
                        ? "flex min-h-[140px] flex-col justify-between rounded-2xl border border-white/25 bg-white/[0.08] p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] ring-1 ring-brand-secondary/40 backdrop-blur-xl"
                        : "flex min-h-[140px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
                    }
                  >
                    <span
                      className={
                        active
                          ? "flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft font-heading text-sm font-semibold text-brand-primary"
                          : "flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/5 font-heading text-sm font-semibold text-white/90"
                      }
                    >
                      {s.number}
                    </span>

                    <p className="body-sm mt-4 font-medium leading-snug text-white/90">
                      {s.cardLabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Right: rounded white board with staged form ── */}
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

            <div className="mt-5">
              <div className="flex items-center gap-2">
                {STAGES.map((s) => (
                  <span
                    key={s.number}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      s.number <= step ? "bg-brand-secondary" : "bg-brand-primary/10"
                    }`}
                  />
                ))}
              </div>
              <p className="caption mt-2 text-brand-primary/60">Step {step} of 3</p>
              <h1 className="h2 mt-1">{stage.title}</h1>
              <p className="body-sm mt-1 text-brand-primary/60">{stage.subtitle}</p>
            </div>

            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              {step === 1 && <StagePersonal data={data} handleChange={handleChange} />}
              {step === 2 && <StageDocuments files={files} onFile={setFile} />}
              {step === 3 && <StageExperience data={data} handleChange={handleChange} />}

              <div className="flex gap-3 pt-2">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="body rounded-full border border-brand-primary/20 px-6 py-3.5 font-heading font-medium text-brand-primary transition-colors hover:bg-brand-soft/60"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="body flex-1 rounded-full bg-brand-primary py-3.5 font-heading font-medium text-white transition-colors hover:bg-brand-primary/90"
                >
                  {step < 3 ? "Continue" : "Finish & go to dashboard"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}