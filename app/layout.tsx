import type { Metadata } from "next";
import { spaceGrotesk, fraunces, inter, archivo, newsreader } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "GBP Preview Site Generator",
  description: "Internal tool: generate sample website previews for no-website leads.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${fraunces.variable} ${inter.variable} ${archivo.variable} ${newsreader.variable}`}>
      <body className="antialiased bg-white text-slate-900">{children}</body>
    </html>
  );
}
