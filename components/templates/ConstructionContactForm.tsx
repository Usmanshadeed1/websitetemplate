"use client";

// Visual only — there's no backend in this build to receive submissions.

const PROJECT_TYPES = ["Kitchen Remodel", "Bathroom Remodel", "Home Addition", "New Construction", "Other"];

export function ConstructionContactForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="w-full rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Full Name</label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--ink)]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
          <input
            type="email"
            className="w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--ink)]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</label>
          <input
            type="tel"
            className="w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--ink)]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Project Type</label>
          <select className="w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--ink)]">
            <option value="">Choose a type…</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Message</label>
        <textarea
          rows={4}
          placeholder="Tell us a bit about your project…"
          className="w-full resize-none rounded-md border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[var(--ink)]"
        />
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide shadow-lg transition-transform hover:scale-[1.01]"
        style={{ backgroundColor: "var(--accent)", color: "var(--ink)" }}
      >
        Book a Consultation
      </button>
      <p className="mt-3 text-center text-xs text-slate-400">We typically respond within one business day.</p>
    </form>
  );
}
