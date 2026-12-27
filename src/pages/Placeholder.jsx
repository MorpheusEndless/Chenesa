import { useLocation } from "react-router-dom";

export default function Placeholder() {
  const { pathname } = useLocation();
  return (
    <main className="mx-auto max-w-4xl px-6 py-24">
      <h1 className="text-3xl font-bold capitalize">
        {pathname.split("/").filter(Boolean).join(" / ")}
      </h1>
      <p className="mt-4 text-slate-600">This page is coming soon.</p>
    </main>
  );
}