"use client";

// Visual only — there's no backend in this build to receive submissions.

const fieldClass =
  "w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-deep)]";

export function ProfessionalConsultForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="w-full rounded-sm border p-6 sm:p-8" style={{ borderColor: "color-mix(in srgb, var(--ink) 12%, transparent)" }}>
      <p className="text-base font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-serif)" }}>
        Request a Consultation
      </p>
      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Full Name</label>
            <input type="text" className={fieldClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</label>
            <input type="tel" className={fieldClass} />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
          <input type="email" className={fieldClass} />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">How can we help?</label>
          <textarea rows={4} className={`${fieldClass} resize-none`} />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-sm px-6 py-3 text-sm font-semibold shadow-sm transition-transform hover:scale-[1.01] sm:w-auto sm:px-10"
        style={{ backgroundColor: "var(--ink)", color: "#fff" }}
      >
        Request Consultation
      </button>
    </form>
  );
}
