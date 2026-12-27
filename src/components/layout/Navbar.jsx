import { Link } from "react-router-dom";
import ChenesaLogo from "../ChenesaLogo";
import { SERVICES, PERMANENT_HELP, RESOURCES } from "../../data/navigation";

function Dropdown({ label, basePath, items }) {
  return (
    <div className="group relative">
      <button className="body px-3 py-2 font-medium text-brand-primary transition-colors hover:text-brand-secondary">
        {label}
      </button>
      <div className="absolute left-0 top-full hidden min-w-44 rounded-lg border border-brand-primary/10 bg-white py-1 shadow-lg group-hover:block">
        {items.map((item) => (
          <Link
            key={item.slug}
            to={`${basePath}/${item.slug}`}
            className="body-sm block px-4 py-2 text-brand-primary transition-colors hover:bg-brand-soft"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-primary/10 bg-white">
      {/* Fixed 80px height — logo size can change without growing the bar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <ChenesaLogo variant={1} className="h-35 w-auto" />

        <nav className="hidden items-center gap-1 md:flex">
          <Dropdown label="Services" basePath="/services" items={SERVICES} />
          <Dropdown label="Permanent Help" basePath="/permanent-help" items={PERMANENT_HELP} />
          <Dropdown label="Resources" basePath="/resources" items={RESOURCES} />
          <Link
            to="/become-a-chesastar"
            className="body px-3 py-2 font-medium text-brand-primary transition-colors hover:text-brand-secondary"
          >
            Becoming a ChesaStar
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="body px-4 py-2 font-medium text-brand-primary transition-colors hover:text-brand-secondary"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="body rounded-lg bg-brand-secondary px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-secondary/90"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}