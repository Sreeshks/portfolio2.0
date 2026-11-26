import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { portfolioApi } from "@/lib/api";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const profile = await portfolioApi.getProfile();
    return {
      title: `${profile.name} \u2013 ${profile.role}`,
      description: profile.tagline || profile.about || "Personal Portfolio",
      icons: {
        icon: "/favicon.png",
        apple: "/favicon.png",
      },
    };
  } catch {
    return {
      title: "Portfolio",
      description: "Personal Portfolio",
      icons: {
        icon: "/favicon.png",
        apple: "/favicon.png",
      },
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans antialiased bg-[#06080c] text-[#f8fafc] selection:bg-sky-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
