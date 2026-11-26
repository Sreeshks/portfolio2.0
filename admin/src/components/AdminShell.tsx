"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  UserCircle,
  FolderKanban,
  Sparkles,
  Briefcase,
  Mail,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "./ToastProvider";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/profile", label: "Profile", icon: UserCircle },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/skills", label: "Skills", icon: Sparkles },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/messages", label: "Messages", icon: Mail },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await api.logout();
    showToast("Signed out", "info");
    router.push("/login");
    router.refresh();
  };

  const SidebarContent = (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center gap-3 px-3 py-4 mb-4 border-b border-white/60">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-white via-[#d5dce3] to-[#9aa4b0] border border-white flex items-center justify-center shadow-glass-sm font-bold text-[#1c1f24] text-sm">
          AC
        </div>
        <div>
          <p className="text-sm font-bold tracking-tight text-[#1c1f24]">
            Admin Console
          </p>
          <p className="text-xs text-silver-500">Portfolio CMS</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-white/80 text-[#1c1f24] shadow-glass-sm border border-white"
                  : "text-silver-500 hover:text-[#1c1f24] hover:bg-white/40"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t border-white/60 space-y-2">
        <a
          href="http://localhost:3000"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-silver-500 hover:text-[#1c1f24] hover:bg-white/40 transition"
        >
          <ExternalLink className="w-4 h-4" />
          <span>View Live Site</span>
        </a>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50/70 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 glass-card rounded-none border-x-0 border-t-0 px-4 py-3 flex items-center justify-between">
        <span className="font-bold text-sm tracking-tight">Portfolio Admin</span>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl bg-white/50 border border-white/80"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 p-4">
        <div className="glass-card h-[calc(100vh-2rem)] sticky top-4">
          {SidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 w-64 p-3 lg:hidden"
            >
              <div className="glass-card h-full relative bg-white/75">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg hover:bg-white/60"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
                {SidebarContent}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
