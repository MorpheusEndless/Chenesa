const VOUCHERS = [];

export default function Vouchers() {
  return (
    <div className="mx-auto max-w-6xl pb-16">
      <h1 className="h3">Vouchers</h1>

      {VOUCHERS.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-brand-primary/20 bg-white px-6 py-16 text-center">
          <p className="body text-brand-primary/70">No vouchers available yet</p>
          <p className="caption mt-2 text-brand-primary/50">
            Vouchers you earn or receive will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VOUCHERS.map((voucher) => (
            <div
              key={voucher.id}
              className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm"
            >
              <p className="body font-medium text-brand-primary">{voucher.title}</p>
              <p className="caption mt-1 text-brand-primary/60">{voucher.code}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}