import type { ReactNode } from "react";

// Template se ponovo montira pri svakoj navigaciji — blagi fade između stranica (CSS, bez JS-a).
export default function Template({ children }: { children: ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
