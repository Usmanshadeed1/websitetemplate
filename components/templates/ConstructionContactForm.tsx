"use client";

import { useState } from "react";
import { C } from "./construction/theme";

// Visual only — there's no backend in this build to receive submissions.

const PROJECT_TYPES = [
  "Kitchen remodel",
  "Bathroom renovation",
  "Home addition",
  "New home build",
  "Roofing or exterior",
  "Repairs or something else",
];

const panel = {
  backgroundColor: C.panel,
  border: "1px solid #3B4247",
  borderTop: `3px solid ${C.brass}`,
  boxShadow: "0 30px 60px -30px rgba(0,0,0,0.6)",
};
const field =
  "c-field font-ui w-full rounded border px-4 py-[15px] text-[17px] text-[#F6F6F3] bg-[#14181B] border-[#4A5157] transition-shadow";
const label = "font-ui grid gap-2.5 text-[15px] font-medium text-[#E6E7E3]";

export function ConstructionContactForm({ businessName }: { businessName: string }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="w-full p-8 lg:p-12" style={panel} role="status">
        <p className="font-wide text-[26px] font-medium" style={{ color: C.paper }}>
          Request sent
        </p>
        <p className="font-text mt-3.5 text-[19px] leading-relaxed" style={{ color: C.mist }}>
          Thanks. {businessName} will call you back to set up a visit.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid w-full grid-cols-1 gap-x-5 gap-y-6 p-6 sm:grid-cols-2 lg:p-11"
      style={panel}
    >
      <div className="sm:col-span-2">
        <p className="font-wide text-[22px] font-medium" style={{ color: C.paper }}>
          Request a free estimate
        </p>
        <p className="font-text mt-2 text-[17px]" style={{ color: C.mist }}>
          Takes about a minute. We&apos;ll call you back to book a visit.
        </p>
      </div>
      <label className={label}>
        Your name
        <input required name="name" autoComplete="name" placeholder="Jane Smith" className={field} />
      </label>
      <label className={label}>
        Phone number
        <input required name="phone" type="tel" autoComplete="tel" placeholder="(555) 555-0100" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Type of project
        <select name="type" className={field}>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        What would you like done?
        <textarea
          name="details"
          rows={4}
          placeholder="Rough size, timing, anything we should know"
          className={`${field} resize-y`}
        />
      </label>
      <button
        type="submit"
        className="c-focus font-ui w-full rounded px-8 py-[19px] text-base font-semibold transition-[filter] hover:brightness-110 sm:col-span-2"
        style={{ backgroundColor: C.brass, color: C.basalt }}
      >
        Request my free estimate
      </button>
    </form>
  );
}
