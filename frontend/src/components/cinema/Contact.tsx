"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight, CheckCircle2, Github, Instagram, Linkedin, Loader2, Mail, MapPin, Phone, Send, Twitter } from "lucide-react";
import { portfolioApi } from "@/lib/api";
import { scrollToTop } from "@/lib/scroll";
import type { Profile } from "@/types/portfolio";
import { EASE, Magnetic, MaskLine } from "./ui";

export function Contact({ profile }: { profile: Profile }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    setSending(true);
    try {
      await portfolioApi.sendMessage({ name: name.trim(), email: email.trim(), message: message.trim() });
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setSending(false);
    }
  };

  const socials = [
    { icon: Github, url: profile.github, label: "GitHub" },
    { icon: Linkedin, url: profile.linkedin, label: "LinkedIn" },
    { icon: Twitter, url: profile.twitter, label: "Twitter" },
    { icon: Instagram, url: profile.instagram, label: "Instagram" },
  ].filter((s) => Boolean(s.url));

  const details = [
    profile.email && { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
    profile.location && { icon: MapPin, label: "Studio", value: profile.location },
  ].filter(Boolean) as { icon: React.ElementType; label: string; value: string; href?: string }[];

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden px-5 pt-28 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-7xl">
        <motion.div style={{ scale, rotateX, transformPerspective: 1200 }} className="origin-bottom text-center">
          <span className="slate text-gold">Final act &mdash; Contact</span>
          <h2 className="mt-8 font-display text-[clamp(3.4rem,11vw,10rem)] leading-[0.88] tracking-[-0.02em]">
            <MaskLine>Let&rsquo;s make</MaskLine>
            <MaskLine delay={0.1} className="italic text-ember-grad pr-3">
              something epic.
            </MaskLine>
          </h2>
          {profile.email && (
            <div className="mt-12">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 border-b border-ivory/20 pb-2 font-display text-[clamp(1.4rem,3.4vw,2.6rem)] italic transition-colors hover:border-gold hover:text-gold"
                >
                  {profile.email}
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </Magnetic>
            </div>
          )}
        </motion.div>

        <div className="mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
            className="glass space-y-5 rounded-[28px] p-6 sm:p-10 lg:col-span-7"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-3xl">Send a message</h3>
              <span className="slate hidden sm:inline">Reply within 24h</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="slate">Your name</span>
                <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" />
              </label>
              <label className="space-y-2">
                <span className="slate">Email</span>
                <input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@studio.com" autoComplete="email" />
              </label>
            </div>
            <label className="block space-y-2">
              <span className="slate">The brief</span>
              <textarea className="field min-h-[150px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about the project, timeline and budget..." />
            </label>

            {error && <p className="text-sm text-ember">{error}</p>}
            {sent && (
              <p className="inline-flex items-center gap-2 text-sm text-teal">
                <CheckCircle2 className="h-4 w-4" /> Message received. I&rsquo;ll be in touch soon.
              </p>
            )}

            <button type="submit" disabled={sending} className="btn-ember w-full justify-center disabled:opacity-60 sm:w-auto">
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {sending ? "Sending..." : "Send message"}
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {details.map((d) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/25">
                    <d.icon className="h-4 w-4 text-gold" />
                  </span>
                  <span className="min-w-0">
                    <span className="slate block">{d.label}</span>
                    <span className="mt-1 block truncate text-ivory">{d.value}</span>
                  </span>
                </>
              );
              return d.href ? (
                <a key={d.label} href={d.href} className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-gold/40">
                  {inner}
                </a>
              ) : (
                <div key={d.label} className="glass flex items-center gap-4 rounded-2xl p-5">
                  {inner}
                </div>
              );
            })}

            {socials.length > 0 && (
              <div className="glass flex items-center justify-between rounded-2xl p-5">
                <span className="slate">Elsewhere</span>
                <div className="flex gap-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-ivory/15 transition-all hover:bg-gold hover:text-ink hover:ring-gold"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {profile.resume_url && (
              <a href={profile.resume_url} target="_blank" rel="noreferrer" className="btn-ghost justify-center">
                Download r&eacute;sum&eacute; <ArrowUpRight className="h-4 w-4 text-gold" />
              </a>
            )}
          </motion.div>
        </div>
      </div>

      <Credits name={profile.name} role={profile.role} />
    </section>
  );
}

function Credits({ name, role }: { name: string; role: string }) {
  return (
    <footer className="mx-auto mt-32 max-w-7xl pb-10">
      <div className="hairline" />
      <div className="grid grid-cols-1 gap-8 py-12 text-center sm:grid-cols-3 sm:text-left">
        <div className="space-y-2">
          <span className="slate block text-gold">Directed &amp; developed by</span>
          <span className="block font-display text-2xl">{name}</span>
        </div>
        <div className="space-y-2 sm:text-center">
          <span className="slate block text-gold">Starring</span>
          <span className="block text-sm text-mist">{role} &middot; Next.js &middot; Three.js &middot; FastAPI</span>
        </div>
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <button onClick={scrollToTop} className="group inline-flex items-center gap-3 text-sm text-ivory">
            <span className="slate">Back to the opening</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-ivory/20 transition-all group-hover:-translate-y-1 group-hover:bg-gold group-hover:text-ink">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="select-none overflow-hidden text-center font-display text-[clamp(3.5rem,15vw,15rem)] italic leading-[0.85] text-outline">
        {name}
      </div>
      <p className="slate mt-8 text-center text-dim">&copy; {new Date().getFullYear()} &middot; All rights reserved &middot; Fin.</p>
    </footer>
  );
}
