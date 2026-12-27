import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

function initials(name = "") {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const INITIAL_THREADS = [
  {
    id: "star-1",
    name: "Dr SM Chirisa",
    role: "ChenesaStar",
    initials: "SC",
    messages: [
      { id: "m1", from: "them", text: "Hi Daniel! I'm on my way to your booking. 🚗", time: "09:41" },
      { id: "m2", from: "me", text: "Great, thank you! The gate is open.", time: "09:42" },
    ],
  },
  {
    id: "star-2",
    name: "Grace Moyo",
    role: "ChenesaStar",
    initials: "GM",
    messages: [
      { id: "m3", from: "them", text: "Hello! Thanks for booking babysitting.", time: "Yesterday" },
    ],
  },
];

export default function Messaging() {
  const location = useLocation();
  const starName = location.state?.starName;

  const [threads, setThreads] = useState(() => {
    if (starName && !INITIAL_THREADS.some((t) => t.name === starName)) {
      return [
        {
          id: `star-${Date.now()}`,
          name: starName,
          role: "ChenesaStar",
          initials: initials(starName),
          messages: [
            {
              id: "sys",
              from: "them",
              text: "Hi! I've accepted your offer and I'm on the way.",
              time: "Just now",
            },
          ],
        },
        ...INITIAL_THREADS,
      ];
    }
    return INITIAL_THREADS;
  });

  const [activeId, setActiveId] = useState(() => {
    const match = threads.find((t) => t.name === starName);
    return (match || threads[0])?.id;
  });
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);

  const active = threads.find((t) => t.id === activeId) || threads[0];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active?.messages?.length, activeId]);

  const send = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !active) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? {
              ...t,
              messages: [
                ...t.messages,
                { id: `${Date.now()}`, from: "me", text, time: nowTime() },
              ],
            }
          : t
      )
    );
    setDraft("");
  };

  return (
    <div className="mx-auto max-w-6xl pb-16">
      <h1 className="h3">Messages</h1>
      <p className="body-sm mt-1 text-brand-primary/70">
        Chat with your ChenesaStars.
      </p>

      <div className="mt-6 grid overflow-hidden rounded-2xl border border-brand-primary/10 bg-white shadow-sm md:grid-cols-[260px_1fr]">
        {/* Thread list */}
        <aside className="border-b border-brand-primary/10 md:border-b-0 md:border-r">
          {threads.map((t) => {
            const isActive = t.id === activeId;
            const last = t.messages[t.messages.length - 1];
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                  isActive ? "bg-brand-soft/70" : "hover:bg-brand-soft/40"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 font-heading text-xs font-semibold text-brand-primary">
                  {t.initials}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="body-sm block truncate font-medium text-brand-primary">
                    {t.name}
                  </span>
                  <span className="caption block truncate text-brand-primary/55">
                    {last?.text || "No messages yet"}
                  </span>
                </span>
              </button>
            );
          })}
        </aside>

        {/* Conversation */}
        <section className="flex h-[520px] flex-col">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-brand-primary/10 px-5 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft font-heading text-xs font-semibold text-brand-primary">
              {active?.initials}
            </span>
            <div>
              <p className="body-sm font-semibold text-brand-primary">{active?.name}</p>
              <p className="caption text-brand-primary/55">{active?.role}</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
            {active?.messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                    m.from === "me"
                      ? "rounded-br-md bg-brand-primary text-white"
                      : "rounded-bl-md bg-[#F1F3F4] text-brand-primary"
                  }`}
                >
                  <p className="body-sm">{m.text}</p>
                  <p
                    className={`caption mt-1 ${
                      m.from === "me" ? "text-white/60" : "text-brand-primary/45"
                    }`}
                  >
                    {m.time}
                  </p>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={send}
            className="flex items-center gap-3 border-t border-brand-primary/10 px-4 py-3"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message…"
              aria-label="Message"
              className="body flex-1 rounded-full border border-brand-primary/15 bg-[#F1F3F4] px-4 py-2.5 text-brand-primary outline-none transition-all placeholder:text-brand-primary/45 focus:border-brand-secondary focus:bg-white focus:ring-2 focus:ring-brand-secondary/20"
            />
            <button
              type="submit"
              className="body shrink-0 rounded-full bg-brand-primary px-5 py-2.5 font-heading text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
            >
              Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}