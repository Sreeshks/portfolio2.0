import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { portfolioApi } from "@/lib/api";
import { CinemaShell } from "@/components/cinema/CinemaShell";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  themeColor: "#0a0907",
};

export async function generateMetadata(): Promise<Metadata> {
  const icons = { icon: "/favicon.png", apple: "/favicon.png" };
  try {
    const profile = await portfolioApi.getProfile();
    return {
      title: `${profile.name} – ${profile.role}`,
      description: profile.tagline || profile.about || "Personal Portfolio",
      icons,
    };
  } catch {
    return { title: "Portfolio", description: "Personal Portfolio", icons };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased bg-ink text-ivory">
        <CinemaShell>{children}</CinemaShell>
      </body>
    </html>
  );
}
