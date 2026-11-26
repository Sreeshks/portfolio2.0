"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Upload, Save, Loader2, FileText, Eye } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { SkeletonRows } from "@/components/Skeletons";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string().min(1, "Role is required"),
  tagline: z.string().default(""),
  about: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  location: z.string().default(""),
  resume_url: z.string().default(""),
  avatar_url: z.string().default(""),
  logo_url: z.string().default(""),
  github: z.string().default(""),
  linkedin: z.string().default(""),
  instagram: z.string().default(""),
  twitter: z.string().default(""),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
  });

  const watched = watch();

  useEffect(() => {
    api
      .getProfile()
      .then((data) => {
        reset({
          name: data.name || "",
          role: data.role || "",
          tagline: data.tagline || "",
          about: data.about || "",
          email: data.email || "",
          phone: data.phone || "",
          location: data.location || "",
          resume_url: data.resume_url || "",
          avatar_url: data.avatar_url || "",
          logo_url: data.logo_url || "",
          github: data.github || "",
          linkedin: data.linkedin || "",
          instagram: data.instagram || "",
          twitter: data.twitter || "",
        });
      })
      .catch((err) => {
        showToast(err instanceof Error ? err.message : "Failed to load profile", "error");
      })
      .finally(() => setLoading(false));
  }, [reset, showToast]);

  const handleFileUpload = async (
    field: "avatar_url" | "logo_url" | "resume_url",
    file: File | undefined
  ) => {
    if (!file) return;
    setUploadingField(field);
    try {
      const res = await api.uploadFile(file);
      setValue(field, res.url, { shouldDirty: true });
      showToast("File uploaded successfully", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Upload failed", "error");
    } finally {
      setUploadingField(null);
    }
  };

  const onSubmit = async (values: ProfileForm) => {
    setSaving(true);
    try {
      await api.updateProfile(values);
      showToast("Profile updated", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Profile</h1>
          <p className="text-sm text-silver-500 mt-1">
            Update your personal details, media assets, and social links.
          </p>
        </div>

        {loading ? (
          <SkeletonRows count={5} />
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="xl:col-span-2 glass-card p-6 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Name *
                  </label>
                  <input {...register("name")} className="glass-input" />
                  {errors.name && (
                    <p className="text-xs text-rose-600 mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Role / Title *
                  </label>
                  <input {...register("role")} className="glass-input" />
                  {errors.role && (
                    <p className="text-xs text-rose-600 mt-1">{errors.role.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                  Tagline
                </label>
                <input {...register("tagline")} className="glass-input" />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                  About / Bio
                </label>
                <textarea {...register("about")} rows={4} className="glass-input" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Email
                  </label>
                  <input {...register("email")} className="glass-input" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Phone
                  </label>
                  <input {...register("phone")} className="glass-input" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Location
                  </label>
                  <input {...register("location")} className="glass-input" />
                </div>
              </div>

              {/* Uploads */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/60">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Avatar Image
                  </label>
                  <label className="silver-btn w-full cursor-pointer text-xs py-2">
                    {uploadingField === "avatar_url" ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>Upload Avatar</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload("avatar_url", e.target.files?.[0])}
                    />
                  </label>
                  <input
                    {...register("avatar_url")}
                    placeholder="Or paste URL"
                    className="glass-input mt-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Logo (SVG / PNG)
                  </label>
                  <label className="silver-btn w-full cursor-pointer text-xs py-2">
                    {uploadingField === "logo_url" ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>Upload Logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload("logo_url", e.target.files?.[0])}
                    />
                  </label>
                  <input
                    {...register("logo_url")}
                    placeholder="Or paste URL"
                    className="glass-input mt-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Resume (PDF)
                  </label>
                  <label className="silver-btn w-full cursor-pointer text-xs py-2">
                    {uploadingField === "resume_url" ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <FileText className="w-3.5 h-3.5" />
                    )}
                    <span>Upload PDF</span>
                    <input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      onChange={(e) => handleFileUpload("resume_url", e.target.files?.[0])}
                    />
                  </label>
                  <input
                    {...register("resume_url")}
                    placeholder="Or paste URL"
                    className="glass-input mt-2 text-xs"
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/60">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    GitHub URL
                  </label>
                  <input {...register("github")} className="glass-input" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    LinkedIn URL
                  </label>
                  <input {...register("linkedin")} className="glass-input" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Instagram URL
                  </label>
                  <input {...register("instagram")} className="glass-input" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
                    Twitter / X URL
                  </label>
                  <input {...register("twitter")} className="glass-input" />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="silver-btn-primary"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>Save Profile</span>
                </button>
              </div>
            </form>

            {/* Live Hero Preview */}
            <div className="glass-card p-6 space-y-4 sticky top-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-silver-500">
                <Eye className="w-4 h-4" />
                <span>Live Hero Preview</span>
              </div>

              <div className="rounded-2xl p-6 bg-gradient-to-br from-white/70 via-[#e8ecf0]/60 to-[#c9d1d9]/60 border border-white/90 shadow-inner space-y-4">
                <div className="flex items-center gap-4">
                  {watched.avatar_url ? (
                    <img
                      src={watched.avatar_url}
                      alt="Avatar preview"
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-glass-sm"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-white/70 border border-white flex items-center justify-center text-lg font-bold text-silver-500">
                      {(watched.name || "YN").slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs text-silver-500">Hi, I&apos;m</p>
                    <h3 className="text-xl font-bold truncate text-[#1c1f24]">
                      {watched.name || "[YOUR NAME]"}
                    </h3>
                    <p className="text-xs font-semibold text-silver-500 truncate">
                      {watched.role || "[YOUR ROLE]"}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#1c1f24]/80 leading-relaxed">
                  {watched.tagline || "[YOUR TAGLINE]"}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-3 py-1.5 rounded-lg bg-white/80 border border-white text-xs font-semibold">
                    View Work
                  </span>
                  {watched.resume_url && (
                    <span className="px-3 py-1.5 rounded-lg bg-white/60 border border-white text-xs font-semibold">
                      Download Resume
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
