"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, X, Loader2, Briefcase } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { AdminShell } from "@/components/AdminShell";
import { SkeletonRows } from "@/components/Skeletons";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import type { Experience } from "@/types/portfolio";

const expSchema = z.object({
  company: z.string().min(1, "Company is required"),
  role: z.string().min(1, "Role is required"),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().default("Present"),
  description: z.string().default(""),
  order: z.coerce.number().default(0),
});

type ExpForm = z.infer<typeof expSchema>;

export default function ExperiencePage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Experience[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ExpForm>({
    resolver: zodResolver(expSchema),
  });

  const loadItems = () => {
    api
      .getExperience()
      .then(setItems)
      .catch((err) =>
        showToast(err instanceof Error ? err.message : "Failed to load experience", "error")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreate = () => {
    setEditing(null);
    reset({
      company: "",
      role: "",
      start_date: "",
      end_date: "Present",
      description: "",
      order: items.length,
    });
    setModalOpen(true);
  };

  const openEdit = (item: Experience) => {
    setEditing(item);
    reset({
      company: item.company,
      role: item.role,
      start_date: item.start_date,
      end_date: item.end_date || "Present",
      description: item.description,
      order: item.order,
    });
    setModalOpen(true);
  };

  const onSubmit = async (values: ExpForm) => {
    setSaving(true);
    try {
      if (editing) {
        await api.updateExperience(editing.id, values);
        showToast("Experience updated", "success");
      } else {
        await api.createExperience(values);
        showToast("Experience added", "success");
      }
      setModalOpen(false);
      loadItems();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteExperience(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      showToast("Experience deleted", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Experience</h1>
            <p className="text-sm text-silver-500 mt-1">
              Manage your career timeline and roles.
            </p>
          </div>
          <button onClick={openCreate} className="silver-btn-primary">
            <Plus className="w-4 h-4" />
            <span>Add Experience</span>
          </button>
        </div>

        {loading ? (
          <SkeletonRows count={3} />
        ) : items.length === 0 ? (
          <div className="glass-card p-10 text-center text-sm text-silver-500">
            No experience entries yet.
          </div>
        ) : (
          <div className="relative pl-6 border-l-2 border-white/80 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="relative glass-card p-5">
                <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-white border-2 border-[#6b7580] shadow-sm" />
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-silver-500">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>
                        {item.start_date} — {item.end_date || "Present"}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mt-1">{item.role}</h3>
                    <p className="text-sm font-medium text-silver-500">{item.company}</p>
                    {item.description && (
                      <p className="text-sm text-[#1c1f24]/80 mt-2 whitespace-pre-line">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => openEdit(item)}
                      className="p-2 rounded-xl bg-white/50 hover:bg-white/80 border border-white/80 transition"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-xl bg-white/50 hover:bg-rose-50 border border-white/80 text-rose-600 transition"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="glass-card bg-white/85 w-full max-w-lg p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold">
                  {editing ? "Edit Experience" : "Add Experience"}
                </h2>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/70"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                      Company *
                    </label>
                    <input {...register("company")} className="glass-input" />
                    {errors.company && (
                      <p className="text-xs text-rose-600 mt-1">
                        {errors.company.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                      Role *
                    </label>
                    <input {...register("role")} className="glass-input" />
                    {errors.role && (
                      <p className="text-xs text-rose-600 mt-1">{errors.role.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                      Start Date *
                    </label>
                    <input
                      {...register("start_date")}
                      placeholder="Jan 2023"
                      className="glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                      End Date
                    </label>
                    <input
                      {...register("end_date")}
                      placeholder="Present"
                      className="glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                      Order
                    </label>
                    <input type="number" {...register("order")} className="glass-input" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                    Description
                  </label>
                  <textarea {...register("description")} rows={4} className="glass-input" />
                </div>

                <div className="flex justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="silver-btn"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="silver-btn-primary"
                  >
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{editing ? "Update" : "Add"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminShell>
  );
}
