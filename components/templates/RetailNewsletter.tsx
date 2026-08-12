"use client";

import { useState } from "react";
import { MailIcon } from "../icons";

// Visual only — there's no backend in this build to receive submissions.

export function RetailNewsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
    >
      <div className="relative flex-1">
        <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: "var(--muted)" }} />
        <input
          type="email"
          required
          placeholder="Your email address"
          className="w-full rounded-full border bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-[var(--accent-deep)]"
          style={{ borderColor: "color-mix(in srgb, var(--ink) 15%, transparent)" }}
        />
      </div>
      <button
        type="submit"
        className="shrink-0 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-transform hover:scale-[1.03]"
        style={{ backgroundColor: "var(--accent)", color: "#fff" }}
      >
        {submitted ? "You're on the list!" : "Sign Up"}
      </button>
    </form>
  );
}
