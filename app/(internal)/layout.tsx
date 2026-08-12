import { TopNav } from "@/components/TopNav";

// Wraps every internal tool page (home, admin, template gallery, image
// manager) with a shared nav bar. Deliberately does NOT wrap /site/[slug] —
// those are the fake business sites shown to leads and must never show this
// tool's own navigation.
export default function InternalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopNav />
      {children}
    </>
  );
}
