function StarCard({ star }) {
    return (
      <div className="flex flex-col rounded-2xl border border-brand-primary/10 bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
        {/* Banner placeholder */}
        <div className="h-28 w-full rounded-xl bg-[#D6D6D8]" />
  
        {/* Overlapping avatar + info */}
        <div className="px-1">
          <div className="-mt-7 ml-3 h-14 w-14 rounded-full border-2 border-white bg-[#D6D6D8]" />
  
          <div className="mt-2 flex items-start justify-between">
            <div>
              <h3 className="body font-medium text-brand-primary">{star.name}</h3>
              <p className="caption text-brand-primary/60">{star.location}</p>
            </div>
            <span
              className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[#D6D6D8]"
              aria-hidden="true"
            />
          </div>
  
          {/* Stats row */}
          <div className="mt-3 grid grid-cols-3 gap-1 text-center">
            <div>
              <p className="caption flex items-center justify-center gap-1 font-medium text-brand-primary">
                <span className="text-amber-400" aria-hidden="true">
                  ★
                </span>
                {star.rating}
              </p>
              <p className="caption text-brand-primary/50">Rating</p>
            </div>
            <div>
              <p className="caption font-medium text-brand-primary">{star.rate1}</p>
              <p className="caption text-brand-primary/50">Rating</p>
            </div>
            <div>
              <p className="caption font-medium text-brand-primary">{star.rate2}</p>
              <p className="caption text-brand-primary/50">Rating</p>
            </div>
          </div>
  
          <button
            type="button"
            className="caption mt-4 w-full rounded-full bg-brand-primary py-2 font-heading font-medium text-white transition-colors hover:bg-brand-primary/90"
          >
            Get in Touch
          </button>
        </div>
      </div>
    );
  }
  
  const CHENESASTARS = [
    { id: 1, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
    { id: 2, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
    { id: 3, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
    { id: 4, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
    { id: 5, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
    { id: 6, name: "Dr SM Chirisa", location: "Harare", rating: "4.1", rate1: "$ 100", rate2: "$ 100" },
  ];
  
  export default function ChenesaStars() {
    return (
      <div className="mx-auto max-w-6xl pb-16">
        <h1 className="h3">Your ChenesaStars</h1>
  
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHENESASTARS.map((star) => (
            <StarCard key={star.id} star={star} />
          ))}
        </div>
  
        {/* Book Now CTA */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            className="body rounded-full bg-brand-primary px-16 py-3.5 font-heading text-lg font-medium text-white transition-colors hover:bg-brand-primary/90"
          >
            Book Now
          </button>
        </div>
      </div>
    );
  }