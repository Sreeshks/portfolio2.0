"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { portfolioApi } from "@/lib/api";
import type { Profile } from "@/types/portfolio";

interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setSending(true);
    try {
      await portfolioApi.sendMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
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

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="space-y-2">
          <span className="chrono-label">05 // DIRECT CONTACT</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
            Get in Touch
          </h2>
        </div>

        <div className="chrono-divider" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Form */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 chrono-card p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="chrono-label block">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="chrono-input"
                />
              </div>
              <div className="space-y-1.5">
                <label className="chrono-label block">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="chrono-input"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="chrono-label block">Message</label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                className="chrono-input resize-none"
              />
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            {sent && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Message received! I&apos;ll get back to you soon.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="chrono-btn-primary bg-sky-600 w-full sm:w-auto"
              style={{ boxShadow: "0 8px 28px -6px rgba(14,165,233,0.4)" }}
            >
              {sending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </motion.form>

          {/* Right Summary / Direct Contact Panel (inspired by video 00:17) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 chrono-card p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <span className="chrono-label">CHANNELS // DIRECT</span>
              <h3 className="text-xl font-bold uppercase tracking-wide text-white">
                {profile.name}
              </h3>

              <div className="space-y-3 pt-2">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-sky-400/40 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-sm text-slate-300 truncate">
                      {profile.email}
                    </span>
                  </a>
                )}

                {profile.phone && (
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-sky-400/40 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-sm text-slate-300">{profile.phone}</span>
                  </a>
                )}

                {profile.location && (
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-sm text-slate-300">
                      {profile.location}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {socials.length > 0 && (
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                <span className="chrono-label">SOCIALS</span>
                <div className="flex items-center gap-2">
                  {socials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-400 hover:text-white hover:border-sky-400/50 transition-all"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="pt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.18em] uppercase text-slate-600">
          <span>
            &copy; {new Date().getFullYear()} {profile.name}
          </span>
          <span>Engineered with Precision</span>
        </div>
      </div>
    </section>
  );
}
