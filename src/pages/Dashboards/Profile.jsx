import { useRef } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext";

const inputClass =
  "body w-full rounded-xl border border-transparent bg-[#D6D6D8] px-4 py-3 text-brand-primary outline-none transition-all placeholder:text-brand-primary/50 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20";

const readOnlyInputClass =
  "body w-full cursor-not-allowed rounded-xl border border-transparent bg-[#EAEAEC] px-4 py-3 pr-10 text-brand-primary/65 outline-none";

function LockIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ProfileAvatar({ size = "md", src = "" }) {
  const sizeClass = size === "lg" ? "h-16 w-16" : "h-11 w-11";
  return (
    <div
      className={`${sizeClass} relative shrink-0 overflow-hidden rounded-full shadow-sm ${
        src ? "bg-brand-primary/10" : "bg-gradient-to-br from-brand-primary via-brand-secondary to-purple-600"
      }`}
      aria-hidden="true"
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-lg">
          🏂
        </div>
      )}
    </div>
  );
}

export default function Profile({ isStar = false }) {
  const { avatarUrl, setAvatarUrl } = useUser();
  const fileInputRef = useRef(null);

  const handleUploadClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    // Reset so selecting the same file again still triggers onChange
    e.target.value = "";
  };

  const handleRemove = () => setAvatarUrl("");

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
              <input id="fullname" type="text" defaultValue="Daniel" className={inputClass} />
            </div>

            <div>
              <label htmlFor="lastname" className="body-sm mb-2 block font-medium text-brand-primary">
                Last name
              </label>
              <input id="lastname" type="text" defaultValue="Elephant" className={inputClass} />
            </div>

            <div>
              <label htmlFor="email" className="body-sm mb-2 block font-medium text-brand-primary">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  defaultValue="danielendless077@gmail.com"
                  readOnly
                  aria-readonly="true"
                  className={readOnlyInputClass}
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-primary/35">
                  <LockIcon />
                </span>
              </div>
              <p className="caption mt-1.5 text-brand-primary/50">
                Cannot be changed. Contact support if you need to update it.
              </p>
            </div>

            <div>
              <label htmlFor="phone" className="body-sm mb-2 block font-medium text-brand-primary">
                Mobile Number
              </label>
              <div className="relative">
                <input
                  id="phone"
                  type="tel"
                  defaultValue="+263 774 517 351"
                  readOnly
                  aria-readonly="true"
                  className={readOnlyInputClass}
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-primary/35">
                  <LockIcon />
                </span>
              </div>
              <p className="caption mt-1.5 text-brand-primary/50">
                Cannot be changed. Contact support if you need to update it.
              </p>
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

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ProfileAvatar size="lg" src={avatarUrl} />

            <button
              type="button"
              onClick={handleUploadClick}
              className="body rounded-full bg-brand-primary px-6 py-2.5 font-heading text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
            >
              Upload Picture
            </button>

            {avatarUrl && (
              <button
                type="button"
                onClick={handleRemove}
                className="body-sm font-medium text-red-600 transition-colors hover:text-red-700"
              >
                Remove
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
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