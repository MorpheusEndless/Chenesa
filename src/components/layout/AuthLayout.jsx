import { Outlet } from "react-router-dom";
import ChenesaLogo from "../ChenesaLogo";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-soft">
      <header className="px-6 py-5">
        <div className="inline-flex rounded-xl bg-brand-primary px-4 py-2.5">
          <ChenesaLogo variant={2} className="h-7 w-auto" />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <Outlet />
      </main>
    </div>
  );
}