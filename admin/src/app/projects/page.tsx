"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Reorder, AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  Star,
  GripVertical,
  Upload,
  X,
  Loader2,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { SkeletonRows } from "@/components/Skeletons";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import type { Project } from "@/types/portfolio";

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  tech_stack_csv: z.string().default(""),
  image_url: z.string().default(""),
  live_url: z.string().default(""),
  github_url: z.string().default(""),
  featured: z.boolean().default(false),
  is_hidden: z.boolean().default(false),
});

type ProjectForm = z.infer<typeof projectSchema>;

export default function ProjectsPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema),
  });

  const imageUrl = watch("image_url");

  const loadProjects = () => {
    api
      .getProjects()
      .then(setProjects)
      .catch((err) =>
        showToast(err instanceof Error ? err.message : "Failed to load projects", "error")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreate = () => {
    setEditing(null);
    reset({
      title: "",
      description: "",
      tech_stack_csv: "",
      image_url: "",
      live_url: "",
      github_url: "",
      featured: false,
      is_hidden: false,
    });
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    reset({
      title: p.title,
      description: p.description,
      tech_stack_csv: p.tech_stack.join(", "),
      image_url: p.image_url || "",
      live_url: p.live_url || "",
      github_url: p.github_url || "",
      featured: p.featured,
      is_hidden: Boolean(p.is_hidden),
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadFile(file);
      setValue("image_url", res.url);
      showToast("Image uploaded", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Upload failed", "error");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (values: ProjectForm) => {
    setSaving(true);
    const tech_stack = values.tech_stack_csv
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editing) {
        await api.updateProject(editing.id, {
          title: values.title,
          description: values.description,
          tech_stack,
          image_url: values.image_url,
          live_url: values.live_url,
          github_url: values.github_url,
          featured: values.featured,
          is_hidden: values.is_hidden,
        });
        showToast("Project updated", "success");
      } else {
        await api.createProject({
          title: values.title,
          description: values.description,
          tech_stack,
          image_url: values.image_url,
          live_url: values.live_url,
          github_url: values.github_url,
          featured: values.featured,
          is_hidden: values.is_hidden,
          order: projects.length,
        });
        showToast("Project created", "success");
      }
      setModalOpen(false);
      loadProjects();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const toggleFeatured = async (p: Project) => {
    try {
      await api.updateProject(p.id, { featured: !p.featured });
      loadProjects();
      showToast(p.featured ? "Removed from featured" : "Marked as featured", "info");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };

  const toggleHidden = async (p: Project) => {
    const nextHidden = !p.is_hidden;
    try {
      await api.updateProject(p.id, { is_hidden: nextHidden });
      loadProjects();
      showToast(nextHidden ? "Project hidden from portfolio" : "Project visible on portfolio", "info");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast("Project deleted", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  };

  const handleReorder = (newOrder: Project[]) => {
    setProjects(newOrder);
    const payload = newOrder.map((p, idx) => ({ id: p.id, order: idx }));
    api.reorderProjects(payload).catch(() => {
      showToast("Failed to save order", "error");
    });
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Projects</h1>
            <p className="text-sm text-silver-500 mt-1">
              Drag rows to reorder, toggle featured status, or add new work.
            </p>
          </div>
          <button onClick={openCreate} className="silver-btn-primary">
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>

        {loading ? (
          <SkeletonRows count={4} />
        ) : projects.length === 0 ? (
          <div className="glass-card p-10 text-center text-sm text-silver-500">
            No projects yet. Click &ldquo;Add Project&rdquo; to create your first one.
          </div>
        ) : (
          <Reorder.Group
            axis="y"
            values={projects}
            onReorder={handleReorder}
            className="space-y-3"
          >
            {projects.map((p) => (
              <Reorder.Item
                key={p.id}
                value={p}
                className={`glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-grab active:cursor-grabbing transition-opacity ${
                  p.is_hidden ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GripVertical className="w-4 h-4 text-silver-400 shrink-0" />
                  {p.image_url ? (
                    <img
                      src={p.image_url}
                      alt={p.title}
                      className="w-12 h-12 rounded-xl object-cover border border-white shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-white/60 border border-white flex items-center justify-center text-xs font-bold text-silver-500 shrink-0">
                      PRJ
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm truncate">{p.title}</h3>
                      {p.featured && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100/80 text-amber-800 border border-amber-200">
                          Featured
                        </span>
                      )}
                      {p.is_hidden && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-200/80 text-slate-700 border border-slate-300">
                          Hidden
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-silver-500 truncate max-w-md">
                      {p.tech_stack.join(" • ") || p.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {p.live_url && (
                    <a
                      href={p.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-white/50 hover:bg-white/80 border border-white/80 transition"
                      title="Open live URL"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    onClick={() => toggleHidden(p)}
                    className={`p-2 rounded-xl border transition ${
                      p.is_hidden
                        ? "bg-slate-200/80 border-slate-300 text-slate-700"
                        : "bg-white/50 border-white/80 text-silver-500 hover:bg-white/80"
                    }`}
                    title={p.is_hidden ? "Show on portfolio" : "Hide from portfolio"}
                  >
                    {p.is_hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => toggleFeatured(p)}
                    className={`p-2 rounded-xl border transition ${
                      p.featured
                        ? "bg-amber-100/80 border-amber-200 text-amber-700"
                        : "bg-white/50 border-white/80 text-silver-500 hover:bg-white/80"
                    }`}
                    title="Toggle featured"
                  >
                    <Star className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openEdit(p)}
                    className="p-2 rounded-xl bg-white/50 hover:bg-white/80 border border-white/80 transition"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-2 rounded-xl bg-white/50 hover:bg-rose-50 border border-white/80 text-rose-600 transition"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        )}
      </div>

      {/* Modal */}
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
              className="glass-card bg-white/85 w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold">
                  {editing ? "Edit Project" : "New Project"}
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
                    Title *
                  </label>
                  <input {...register("title")} className="glass-input" />
                  {errors.title && (
                    <p className="text-xs text-rose-600 mt-1">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                    Description *
                  </label>
                  <textarea {...register("description")} rows={3} className="glass-input" />
                  {errors.description && (
                    <p className="text-xs text-rose-600 mt-1">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                    Tech Stack (comma separated)
                  </label>
                  <input
                    {...register("tech_stack_csv")}
                    placeholder="Next.js, TypeScript, FastAPI"
                    className="glass-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                    Project Image
                  </label>
                  <div className="flex gap-2">
                    <input
                      {...register("image_url")}
                      placeholder="Image URL"
                      className="glass-input flex-1"
                    />
                    <label className="silver-btn cursor-pointer shrink-0">
                      {uploading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4" />
                      )}
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e.target.files?.[0])}
                      />
                    </label>
                  </div>
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="mt-2 h-24 rounded-xl object-cover border border-white"
                    />
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                      Live URL
                    </label>
                    <input {...register("live_url")} className="glass-input" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1">
                      GitHub URL
                    </label>
                    <input {...register("github_url")} className="glass-input" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-1">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("featured")}
                      className="w-4 h-4 rounded border-silver-300"
                    />
                    <span className="text-sm font-medium">Featured Project</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("is_hidden")}
                      className="w-4 h-4 rounded border-silver-300"
                    />
                    <span className="text-sm font-medium">Hide from Portfolio</span>
                  </label>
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
                    <span>{editing ? "Update" : "Create"}</span>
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
