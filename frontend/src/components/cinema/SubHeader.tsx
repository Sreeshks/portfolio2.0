"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { EASE } from "./ui";

export function SubHeader({ name, backHref, backLabel }: { name: string; backHref: string; backLabel: string }) {
  const [first, ...rest] = name.split(" ");
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="glass mx-auto mt-3 flex max-w-7xl items-center justify-between gap-6 rounded-full px-4 py-2.5 sm:mx-6 xl:mx-auto">
        <Link href={backHref} className="group inline-flex items-center gap-3 pl-1">
          <span className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-ivory/15 transition-all group-hover:bg-gold group-hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span className="slate text-ivory/80 group-hover:text-gold">{backLabel}</span>
        </Link>
        <Link href="/" className="flex items-center gap-3 pr-2">
          <span className="hidden font-display text-xl leading-none sm:inline">
            {first} <span className="italic text-gold">{rest.join(" ")}</span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt={name} className="h-8 w-8 object-contain" />
        </Link>
      </div>
    </motion.header>
  );
}
