import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="bg-brand-soft px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="h1">Welcome to Chenesa</h1>
          <p className="body-lg mx-auto mt-6 max-w-2xl text-brand-primary/70">
            Reliable, vetted help for your home and events — on your schedule.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="body rounded-lg bg-brand-secondary px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-secondary/90"
            >
              Get Started
            </Link>
            <Link
              to="/services"
              className="body rounded-lg border border-brand-primary/20 bg-white px-6 py-3 font-medium text-brand-primary transition-colors hover:bg-brand-primary/5"
            >
              Browse Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── What is Chenesa ── */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="h2">What is Chenesa?</h2>
        <p className="body mt-6 text-brand-primary/70">
          Chenesa connects you with trusted local helpers — for one-off tasks
          or ongoing support. Whether you need a hand around the house, help
          at an event, or regular assistance you can count on, Chenesa makes
          it simple to find the right person.
        </p>
      </section>
    </main>
  );
}