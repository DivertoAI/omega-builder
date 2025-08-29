import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Omega Builder — AI App Factory", template: "%s · Omega Builder" },
  description: "Generate real apps from a prompt. Plans → designs → codes → tests → packages.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gradient-to-b from-white to-slate-50 text-foreground`}>
        {children}
      </body>
    </html>
  );
}
