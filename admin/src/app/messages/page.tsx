"use client";

import React, { useEffect, useState } from "react";
import { Mail, MailOpen, Trash2, Clock } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { SkeletonRows } from "@/components/Skeletons";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import type { Message } from "@/types/portfolio";

export default function MessagesPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);

  const loadMessages = () => {
    api
      .getMessages()
      .then(setMessages)
      .catch((err) =>
        showToast(err instanceof Error ? err.message : "Failed to load messages", "error")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleRead = async (msg: Message) => {
    try {
      const updated = await api.markMessageRead(msg.id, !msg.is_read);
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? updated : m)));
      showToast(updated.is_read ? "Marked as read" : "Marked as unread", "info");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      showToast("Message deleted", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Messages</h1>
          <p className="text-sm text-silver-500 mt-1">
            Contact form submissions from your portfolio visitors.
          </p>
        </div>

        {loading ? (
          <SkeletonRows count={4} />
        ) : messages.length === 0 ? (
          <div className="glass-card p-10 text-center text-sm text-silver-500">
            Your inbox is empty.
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`glass-card p-5 transition ${
                  !msg.is_read ? "bg-white/60 border-white" : "opacity-85"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    {!msg.is_read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                    )}
                    <div>
                      <h3 className="font-bold text-sm">{msg.name}</h3>
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-xs text-silver-500 hover:underline"
                      >
                        {msg.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs text-silver-500 mr-2">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(msg.created_at).toLocaleString()}
                    </span>
                    <button
                      onClick={() => toggleRead(msg)}
                      className="p-2 rounded-xl bg-white/50 hover:bg-white/80 border border-white/80 transition"
                      title={msg.is_read ? "Mark as unread" : "Mark as read"}
                    >
                      {msg.is_read ? (
                        <Mail className="w-4 h-4" />
                      ) : (
                        <MailOpen className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="p-2 rounded-xl bg-white/50 hover:bg-rose-50 border border-white/80 text-rose-600 transition"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#1c1f24]/90 whitespace-pre-line leading-relaxed">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
