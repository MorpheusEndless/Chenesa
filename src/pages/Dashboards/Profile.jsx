import { Link } from "react-router-dom";

const inputClass =
  "body w-full rounded-xl border border-transparent bg-[#D6D6D8] px-4 py-3 text-brand-primary outline-none transition-all placeholder:text-brand-primary/50 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20";

function ProfileAvatar({ size = "md" }) {
  const sizeClass = size === "lg" ? "h-12 w-12" : "h-11 w-11";
  return (
    <div
      className={`${sizeClass} relative shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-brand-primary via-brand-secondary to-purple-600 shadow-sm`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex items-center justify-center text-lg">
        🏂
      </div>
    </div>
  );
}

export default function Profile({ isStar = false }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: save profile changes via API
  };

  return (
    <div className="mx-auto max-w-5xl pb-16">
      <h1 className="h3 mb-5">My Profile</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ── Card 1: My Details ── */}
        <section className="rounded-2xl border border-brand-primary/15 bg-white p-6 sm:p-8">
          <h2 className="h4">My Details</h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="fullname" className="body-sm mb-2 block font-medium text-brand-primary">
                Full Name
              </label>
              <input
                id="fullname"
                type="text"
                defaultValue="Daniel"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="lastname" className="body-sm mb-2 block font-medium text-brand-primary">
                Last name
              </label>
              <input
                id="lastname"
                type="text"
                defaultValue="Elephant"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="body-sm mb-2 block font-medium text-brand-primary">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                defaultValue="danielendless077@gmail.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className="body-sm mb-2 block font-medium text-brand-primary">
                Mobile Number
              </label>
              <input
                id="phone"
                type="tel"
                defaultValue="+263 774 517 351"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-7">
            <button
              type="button"
              className="body rounded-xl bg-brand-primary px-6 py-3 font-heading text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
            >
              Update Password
            </button>
          </div>
        </section>

        {/* ── Card 2: Profile Picture ── */}
        <section className="rounded-2xl border border-brand-primary/15 bg-white p-6 sm:p-8">
          <h2 className="h4">Profile Picture</h2>
          <p className="body-sm mt-2 max-w-2xl text-brand-primary/80">
            Adding a profile picture will help your ChenesaStar recognize you when
            they arrive at the booking.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <ProfileAvatar size="lg" />
            <button
              type="button"
              className="body rounded-full bg-brand-primary px-6 py-2.5 font-heading text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
            >
              Upload Picture
            </button>
          </div>
        </section>

        {/* ── Card 3: My Preferences ── */}
        <section className="rounded-2xl border border-brand-primary/15 bg-white p-6 sm:p-8">
          <h2 className="h4">My Preferences</h2>

          <label className="mt-4 inline-flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-brand-primary/40 accent-brand-primary"
            />
            <span className="body-sm text-brand-primary">
              I want to receive newsletters
            </span>
          </label>
        </section>

        {/* ── Card 4: My Company Details (Customer) / Update Profile (ChenesaStar) ── */}
        <section className="flex items-center justify-between rounded-2xl border border-brand-primary/15 bg-white p-6 sm:px-8">
          <h2 className="h4">{isStar ? "Update Profile" : "My Company Details"}</h2>
          <Link
            to="#"
            className="body rounded-full bg-brand-primary px-8 py-2 font-heading text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
          >
            {isStar ? "Update" : "Add"}
          </Link>
        </section>

        {/* ── Save Changes ── */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="body rounded-full bg-brand-primary px-20 py-3.5 font-heading text-lg font-medium text-white transition-colors hover:bg-brand-primary/90"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}