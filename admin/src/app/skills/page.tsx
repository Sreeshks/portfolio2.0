"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { AdminShell } from "@/components/AdminShell";
import { SkeletonRows } from "@/components/Skeletons";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import type { Skill } from "@/types/portfolio";

const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  category: z.string().min(1, "Category is required"),
  level: z.coerce.number().min(0).max(100),
  order: z.coerce.number().default(0),
});

type SkillForm = z.infer<typeof skillSchema>;

export default function SkillsPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Skill | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<SkillForm>({
    resolver: zodResolver(skillSchema),
    defaultValues: { level: 80, order: 0 },
  });

  const levelValue = watch("level");

  const loadSkills = () => {
    api
      .getSkills()
      .then(setSkills)
      .catch((err) =>
        showToast(err instanceof Error ? err.message : "Failed to load skills", "error")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSkills();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreate = () => {
    setEditing(null);
    reset({ name: "", category: "Frontend", level: 80, order: skills.length });
    setModalOpen(true);
  };

  const openEdit = (s: Skill) => {
    setEditing(s);
    reset({
      name: s.name,
      category: s.category,
      level: s.level,
      order: s.order,
    });
    setModalOpen(true);
  };

  const onSubmit = async (values: SkillForm) => {
    setSaving(true);
    try {
      if (editing) {
        await api.updateSkill(editing.id, values);
        showToast("Skill updated", "success");
      } else {
        await api.createSkill(values);
        showToast("Skill added", "success");
      }
      setModalOpen(false);
      loadSkills();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteSkill(id);
      setSkills((prev) => prev.filter((s) => s.id !== id));
      showToast("Skill deleted", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  };

  const grouped = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    acc[s.category] = acc[s.category] || [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Skills</h1>
            <p className="text-sm text-silver-500 mt-1">
              Organize your technical skills by category and proficiency.
            </p>
          </div>
          <button onClick={openCreate} className="silver-btn-primary">
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </div>

        {loading ? (
          <SkeletonRows count={4} />
        ) : skills.length === 0 ? (
          <div className="glass-card p-10 text-center text-sm text-silver-500">
            No skills added yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="glass-card p-5 space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-silver-500">
                  {category}
                </h2>
                <div className="space-y-3">
                  {items.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-3 rounded-xl bg-white/50 border border-white/80 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-silver-500">
                            {skill.level}%
                          </span>
                          <button
                            onClick={() => openEdit(skill)}
                            className="p-1.5 rounded-lg hover:bg-white/80 transition"
                            title="Edit"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(skill.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 transition"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-silver-200/70 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#6b7580] via-[#9aa4b0] to-[#1c1f24]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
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
              className="glass-card bg-white/85 w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold">
                  {editing ? "Edit Skill" : "New Skill"}
                </h2>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/70"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                    Skill Name *
                  </label>
                  <input {...register("name")} className="glass-input" />
                  {errors.name && (
                    <p className="text-xs text-rose-600 mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                    Category *
                  </label>
                  <input
                    {...register("category")}
                    placeholder="Frontend, Backend, DevOps..."
                    className="glass-input"
                  />
                  {errors.category && (
                    <p className="text-xs text-rose-600 mt-1">
                      {errors.category.message}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-silver-500">
                      Proficiency Level
                    </label>
                    <span className="text-xs font-bold">{levelValue}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    {...register("level")}
                    className="w-full accent-[#1c1f24]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                    Order
                  </label>
                  <input type="number" {...register("order")} className="glass-input" />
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
