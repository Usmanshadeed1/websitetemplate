"use client";

// Visual only — there's no backend in this build to receive submissions.

const fieldClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-deep)] focus:bg-white";

export function WellnessBookingForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="w-full rounded-3xl bg-white p-6 shadow-xl sm:p-7">
      <p className="text-base font-semibold" style={{ color: "var(--ink)" }}>
        Book Your Visit
      </p>
      <div className="mt-4 space-y-3">
        <input type="text" placeholder="Your name" className={fieldClass} />
        <input type="tel" placeholder="Phone number" className={fieldClass} />
        <div className="grid grid-cols-2 gap-3">
          <input type="date" className={fieldClass} />
          <input type="time" className={fieldClass} />
        </div>
        <textarea rows={3} placeholder="What are you interested in?" className={`${fieldClass} resize-none`} />
      </div>
      <button
        type="submit"
        className="mt-5 w-full rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.01]"
        style={{ backgroundColor: "var(--accent-deep)", color: "#fff" }}
      >
        Request Appointment
      </button>
    </form>
  );
}
