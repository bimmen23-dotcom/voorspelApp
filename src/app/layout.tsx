import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const headingFont = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VoorspelApp",
  description:
    "Social-first voetbal voorspelapp met pools, credits, challenges en admin controls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${headingFont.variable} ${bodyFont.variable} h-full`}
    >
      <body className="min-h-full bg-[linear-gradient(180deg,#f8fbff_0%,#edf5fb_42%,#f7efe7_100%)] text-slate-950 antialiased">
        {children}
      </body>
    </html>
  );
}
