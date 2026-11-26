"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FolderKanban, Sparkles, Mail, ArrowUpRight, Clock } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { SkeletonCard, SkeletonRows } from "@/components/Skeletons";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import type { Message, Project, Skill } from "@/types/portfolio";

export default function DashboardPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    Promise.all([api.getProjects(), api.getSkills(), api.getMessages()])
      .then(([p, s, m]) => {
        setProjects(p);
        setSkills(s);
        setMessages(m);
      })
      .catch((err) => {
        showToast(err instanceof Error ? err.message : "Failed to load dashboard", "error");
      })
      .finally(() => setLoading(false));
  }, [showToast]);

  const unreadCount = messages.filter((m) => !m.is_read).length;
  const recentMessages = messages.slice(0, 5);

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-silver-500 mt-1">
            Overview of your portfolio metrics and recent inquiries.
          </p>
        </div>

        {/* Stat Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Link href="/projects" className="glass-card p-6 hover:bg-white/55 transition group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-silver-500">
                  Total Projects
                </span>
                <FolderKanban className="w-5 h-5 text-silver-500 group-hover:text-[#1c1f24] transition" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-bold">{projects.length}</span>
                <ArrowUpRight className="w-4 h-4 text-silver-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </Link>

            <Link href="/skills" className="glass-card p-6 hover:bg-white/55 transition group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-silver-500">
                  Total Skills
                </span>
                <Sparkles className="w-5 h-5 text-silver-500 group-hover:text-[#1c1f24] transition" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-bold">{skills.length}</span>
                <ArrowUpRight className="w-4 h-4 text-silver-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </Link>

            <Link href="/messages" className="glass-card p-6 hover:bg-white/55 transition group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-silver-500">
                  Unread Messages
                </span>
                <Mail className="w-5 h-5 text-silver-500 group-hover:text-[#1c1f24] transition" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-bold">{unreadCount}</span>
                <span className="text-xs text-silver-500">
                  {messages.length} total
                </span>
              </div>
            </Link>
          </div>
        )}

        {/* Recent Messages */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Messages</h2>
            <Link
              href="/messages"
              className="text-xs font-semibold text-silver-500 hover:text-[#1c1f24] transition"
            >
              View Inbox →
            </Link>
          </div>

          {loading ? (
            <SkeletonRows count={3} />
          ) : recentMessages.length === 0 ? (
            <div className="glass-card p-8 text-center text-sm text-silver-500">
              No messages yet.
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {!msg.is_read && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                      )}
                      <p className="font-semibold text-sm truncate">{msg.name}</p>
                      <span className="text-xs text-silver-500 truncate">
                        ({msg.email})
                      </span>
                    </div>
                    <p className="text-sm text-silver-500 mt-1 line-clamp-1">
                      {msg.message}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-silver-500 shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(msg.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
