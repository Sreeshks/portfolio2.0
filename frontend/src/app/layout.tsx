import type { Metadata, Viewport } from "next";
import "./globals.css";
import { portfolioApi } from "@/lib/api";
import { CinemaShell } from "@/components/cinema/CinemaShell";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-ink text-ivory">
        <CinemaShell>{children}</CinemaShell>
      </body>
    </html>
  );
}
