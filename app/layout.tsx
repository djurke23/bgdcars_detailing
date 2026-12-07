import type { ReactNode } from "react";
import "./globals.css";

// Root layout samo prosleđuje decu — <html> i <body> su u app/[locale]/layout.tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
