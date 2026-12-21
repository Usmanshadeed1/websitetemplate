// Disclaimer bar shown at the very bottom of every preview site, below each
// template's own footer. It uses its own fixed colours (not the template's
// CSS variables) so it looks the same on all 7 templates.
export function SampleNotice({ businessName }: { businessName: string }) {
  return (
    <aside
      role="note"
      aria-label="Sample website notice"
      className="border-t px-6 py-5 text-center"
      style={{ backgroundColor: "#f4f4f5", borderColor: "#e4e4e7", color: "#3f3f46" }}
    >
      <p className="mx-auto flex max-w-3xl flex-col items-center gap-2 text-sm leading-relaxed sm:flex-row sm:justify-center sm:gap-3">
        <span
          className="inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
          style={{ backgroundColor: "#18181b", color: "#fff" }}
        >
          Sample only
        </span>
        <span>
          This is a sample website preview only. It is not the official website of{" "}
          <strong className="font-semibold" style={{ color: "#18181b" }}>
            {businessName}
          </strong>
          .
        </span>
      </p>
    </aside>
  );
}
