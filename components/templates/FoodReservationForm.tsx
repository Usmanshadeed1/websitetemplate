"use client";

// Visual only — there's no backend in this build to receive submissions.

const fieldClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-deep)] focus:bg-white";

export function FoodReservationForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="w-full rounded-2xl bg-white p-6 shadow-xl sm:p-7">
      <p className="text-base font-bold" style={{ color: "var(--ink)", fontFamily: "var(--font-serif)" }}>
        Request a Reservation
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Date</label>
          <input type="date" className={fieldClass} />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Party Size</label>
          <input type="number" min={1} placeholder="2" className={fieldClass} />
        </div>
      </div>
      <div className="mt-3">
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Time</label>
        <input type="time" className={fieldClass} />
      </div>
      <div className="mt-3">
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</label>
        <input type="tel" placeholder="Your phone number" className={fieldClass} />
      </div>
      <button
        type="submit"
        className="mt-5 w-full rounded-lg px-6 py-3 text-sm font-bold shadow-lg transition-transform hover:scale-[1.01]"
        style={{ backgroundColor: "var(--ink)", color: "#fff" }}
      >
        Request Reservation
      </button>
      <p className="mt-2.5 text-center text-xs text-slate-400">We&apos;ll confirm by phone shortly after.</p>
    </form>
  );
}
