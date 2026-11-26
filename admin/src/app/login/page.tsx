"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";

const loginSchema = z.object({
  username: z
    .string()
    .min(1, "Username is required")
    .transform((v) => v.trim()),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginForm) => {
    setSubmitting(true);
    try {
      await api.login(values.username.trim(), values.password);
      showToast("Welcome back!", "success");
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Login failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle metallic ambient blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#b8c0c9]/40 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-card w-full max-w-md p-8 relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white via-[#dfe4ea] to-[#aeb7c2] border border-white shadow-glass-sm flex items-center justify-center mb-4">
            <Lock className="w-5 h-5 text-[#1c1f24]" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1c1f24]">
            Admin Console
          </h1>
          <p className="text-sm text-silver-500 mt-1">
            Sign in to manage your portfolio content
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-silver-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                {...register("username")}
                type="text"
                placeholder="admin"
                className="glass-input pl-10"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck="false"
              />
            </div>
            {errors.username && (
              <p className="text-xs text-rose-600 mt-1">{errors.username.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-silver-500 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-silver-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                {...register("password")}
                type="password"
                placeholder="••••••••"
                className="glass-input pl-10"
                autoComplete="current-password"
              />
            </div>
            {errors.password && (
              <p className="text-xs text-rose-600 mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="silver-btn-primary w-full py-3"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
