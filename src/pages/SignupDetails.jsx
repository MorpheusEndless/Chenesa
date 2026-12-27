import { Link, useNavigate, useParams } from "react-router-dom";

/**
 * Role-specific field definitions.
 * Each entry is an array of { id, label, type, placeholder }.
 * Replace with the real fields for each role.
 */
const ROLE_FIELDS = {
  customer: [
    { id: "phone", label: "Phone number", type: "tel", placeholder: "+263 7XX XXX XXX" },
    { id: "location", label: "Location", type: "text", placeholder: "City / suburb" },
  ],
  company: [
    { id: "companyName", label: "Company name", type: "text", placeholder: "Acme Inc." },
    { id: "contactPerson", label: "Contact person", type: "text", placeholder: "Jane Doe" },
    { id: "industry", label: "Industry", type: "text", placeholder: "Cleaning, Events, ..." },
    { id: "location", label: "Location", type: "text", placeholder: "City / suburb" },
  ],
  chesastar: [
    { id: "skills", label: "Skills / services you offer", type: "text", placeholder: "Cleaning, Event help, ..." },
    { id: "experience", label: "Years of experience", type: "number", placeholder: "2" },
    { id: "location", label: "Location", type: "text", placeholder: "City / suburb" },
  ],
};

const ROLE_META = {
  customer: {
    title: "Customer details",
    subtitle: "Tell us how to reach you",
    submitLabel: "Finish & go to dashboard",
    destination: "/dashboard",
  },
  company: {
    title: "Company details",
    subtitle: "A bit about your business",
    submitLabel: "Finish & go to dashboard",
    destination: "/dashboard",
  },
  chesastar: {
    title: "ChenesaStar details",
    subtitle: "What you offer and where you work",
    submitLabel: "Finish & go to ChenesaStar dashboard",
    destination: "/chesastar-dashboard",
  },
};

const inputClass =
  "body mt-2 w-full rounded-lg border border-brand-primary/15 bg-white px-4 py-3 text-brand-primary outline-none transition-colors placeholder:text-brand-primary/40 focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20";

export default function SignupDetails() {
  const { role } = useParams();
  const navigate = useNavigate();

  const fields = ROLE_FIELDS[role];
  const meta = ROLE_META[role];

  if (!fields || !meta) {
    return (
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="h3">Invalid role</h1>
        <p className="body-sm mt-2 text-brand-primary/60">
          Please pick a role to continue.
        </p>
        <Link
          to="/signup/role"
          className="body mt-6 inline-block font-semibold text-brand-secondary hover:underline"
        >
          ← Choose a role
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: save role details via API
    navigate(meta.destination);
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
      <Link
        to="/signup/role"
        className="body-sm inline-block text-brand-secondary hover:underline"
      >
        ← Change role
      </Link>

      <h1 className="h2 mt-4">{meta.title}</h1>
      <p className="body-sm mt-2 text-brand-primary/60">{meta.subtitle}</p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="body-sm font-medium text-brand-primary">
              {f.label}
            </label>
            <input
              id={f.id}
              type={f.type}
              placeholder={f.placeholder}
              className={inputClass}
            />
          </div>
        ))}

        <button
          type="submit"
          className="body w-full rounded-lg bg-brand-secondary py-3 font-semibold text-white transition-colors hover:bg-brand-secondary/90"
        >
          {meta.submitLabel}
        </button>
      </form>
    </div>
  );
}