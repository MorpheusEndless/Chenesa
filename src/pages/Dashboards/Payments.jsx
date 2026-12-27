import { useState } from "react";
import AddCardModal from "../../components/ui/AddCardModal";

function CardTile({ card }) {
  const numberMasked = `•••• •••• •••• ${card.last4}`;
  return (
    <div className="flex h-44 w-72 flex-col justify-between rounded-2xl bg-gradient-to-br from-brand-primary via-[#123A5C] to-brand-secondary/80 p-5 text-white shadow-md">
      <div className="flex items-start justify-between">
        <span className="caption uppercase tracking-widest text-white/60">
          {card.brand}
        </span>
        <div className="flex items-center gap-2">
          {card.isDefault && (
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide">
              Default
            </span>
          )}
          <span className="h-7 w-10 rounded-md bg-gradient-to-br from-yellow-300/80 to-yellow-500/80" />
        </div>
      </div>

      <p className="font-mono text-lg tracking-widest">{numberMasked}</p>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[9px] uppercase tracking-wider text-white/50">
            Card holder
          </p>
          <p className="body-sm mt-0.5 font-medium uppercase">
            {card.holder || "—"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[9px] uppercase tracking-wider text-white/50">
            Expires
          </p>
          <p className="body-sm mt-0.5 font-medium">{card.expiry}</p>
        </div>
      </div>
    </div>
  );
}

export default function Payments() {
  const [open, setOpen] = useState(false);
  const [cards, setCards] = useState([]);

  const handleSaveCard = (newCard) => {
    setCards((prev) => {
      // If new card is default, unset previous defaults
      const next = newCard.isDefault
        ? prev.map((c) => ({ ...c, isDefault: false }))
        : prev;
      return [...next, newCard];
    });
    // TODO: POST card to API (tokenize on backend — never send raw PAN to your own server)
  };

  return (
    <div className="mx-auto max-w-6xl pb-16">
      <h1 className="h3 font-medium">Payment Method</h1>

      <div className="mt-8 flex flex-wrap gap-5">
        {cards.map((card) => (
          <CardTile key={card.id} card={card} />
        ))}

        {/* Add New Card tile */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex h-44 w-36 flex-col items-center justify-center rounded-xl border border-brand-primary/25 bg-transparent p-4 text-brand-primary transition-all hover:border-brand-secondary hover:bg-white/70 hover:shadow-sm"
        >
          <span
            className="font-heading text-4xl font-light leading-none text-brand-primary transition-transform group-hover:scale-110"
            aria-hidden="true"
          >
            +
          </span>
          <span className="body-sm mt-3 text-center font-medium leading-snug text-brand-primary">
            Add New
            <br />
            Card
          </span>
        </button>
      </div>

      {/* Add Card Modal */}
      {open && (
        <AddCardModal
          onClose={() => setOpen(false)}
          onSave={handleSaveCard}
        />
      )}
    </div>
  );
}