"use client";

// Visual only — there's no backend in this build to receive submissions.
// Prevents a real page navigation/reload on click; does not send anything anywhere.

export function ContactForm({ borderColor }: { borderColor: string }) {
  return (
    <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="mb-1 block text-sm font-medium">Name</label>
        <input
          type="text"
          placeholder="Your name"
          className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
          style={{ borderColor, backgroundColor: "var(--surface)" }}
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Phone</label>
        <input
          type="tel"
          placeholder="Your phone number"
          className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
          style={{ borderColor, backgroundColor: "var(--surface)" }}
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Message</label>
        <textarea
          placeholder="How can we help?"
          rows={4}
          className="w-full resize-none rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
          style={{ borderColor, backgroundColor: "var(--surface)" }}
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.01] sm:w-auto"
        style={{ backgroundColor: "var(--accent)", color: "var(--surface)" }}
      >
        Send Message
      </button>
    </form>
  );
}
