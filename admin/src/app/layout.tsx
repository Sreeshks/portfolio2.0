import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ToastProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Portfolio Admin Console",
  description: "Manage your portfolio profile, projects, skills, experience, and messages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased text-[#1c1f24] selection:bg-silver-300/60">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
