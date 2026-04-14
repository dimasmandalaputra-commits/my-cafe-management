"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { LoginFormValues, loginSchema } from "@/lib/validations";
import { storageKeys } from "@/lib/storageKeys";

const demoAccount = {
  email: "demo@cafemanagement.id",
  password: "demo123"
};

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      recaptcha: false
    }
  });

  useEffect(() => {
    const auth = window.localStorage.getItem(storageKeys.auth);
    if (auth) {
      router.replace("/");
    }
  }, [router]);

  const handleLogin = (values: LoginFormValues) => {
    window.localStorage.setItem(
      storageKeys.auth,
      JSON.stringify({
        email: values.email,
        name: "Demo Manager",
        loggedInAt: new Date().toISOString()
      })
    );
    router.push("/");
  };

  const handleDemoLogin = () => {
    setValue("email", demoAccount.email);
    setValue("password", demoAccount.password);
    setValue("recaptcha", true);
    window.localStorage.setItem(
      storageKeys.auth,
      JSON.stringify({
        email: demoAccount.email,
        name: "Demo Manager",
        loggedInAt: new Date().toISOString()
      })
    );
    router.push("/");
  };

  return (
    <div className="page-shell flex min-h-screen items-center justify-center p-4">
      <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <GlassCard className="relative overflow-hidden p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-soft-blue/20 via-transparent to-lavender/20" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-10">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-white/25 px-4 py-2 text-sm font-medium text-slate-700">
                Sistem Manajemen Cafe
              </span>
              <div>
                <h1 className="font-poppins text-4xl font-bold leading-tight text-slate-800 md:text-5xl">
                  Operasional cafe yang lembut, rapi, dan siap dipakai.
                </h1>
                <p className="mt-4 max-w-2xl text-base text-slate-600">
                  Frontend modern dengan glassmorphism, localStorage, dashboard penjualan, manajemen staff, supply, laporan, dan dokumen usaha.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { icon: <Sparkles className="h-5 w-5" />, title: "Soft UI", text: "Glassmorphism konsisten di semua halaman." },
                { icon: <ShieldCheck className="h-5 w-5" />, title: "Simulasi Aman", text: "Login demo dan ReCAPTCHA simulasi." },
                { icon: <LockKeyhole className="h-5 w-5" />, title: "Offline Feel", text: "Semua data CRUD memakai localStorage." }
              ].map((feature) => (
                <div key={feature.title} className="glass-card p-4">
                  <div className="mb-3 inline-flex rounded-2xl bg-white/30 p-3 text-soft-blue">{feature.icon}</div>
                  <h2 className="font-poppins font-semibold text-slate-800">{feature.title}</h2>
                  <p className="mt-2 text-sm text-slate-500">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-8" title="Masuk ke Dashboard" description="Gunakan akun demo atau login manual untuk mulai eksplorasi.">
          <form className="space-y-5" onSubmit={handleSubmit(handleLogin)}>
            <GlassInput label="Email" type="email" placeholder="demo@cafemanagement.id" error={errors.email?.message} {...register("email")} />
            <GlassInput label="Password" type="password" placeholder="Minimal 6 karakter" error={errors.password?.message} {...register("password")} />

            <Controller
              control={control}
              name="recaptcha"
              render={({ field }) => (
                <label className="glass-card flex items-center gap-3 p-4">
                  <input
                    type="checkbox"
                    className="h-5 w-5 rounded accent-soft-blue"
                    checked={field.value}
                    onChange={(event) => field.onChange(event.target.checked)}
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-700">Saya bukan robot</p>
                    <p className="text-xs text-slate-500">Simulasi ReCAPTCHA untuk mode frontend demo.</p>
                  </div>
                </label>
              )}
            />
            {errors.recaptcha?.message ? <p className="text-xs text-rose-500">{errors.recaptcha.message}</p> : null}

            <div className="flex flex-col gap-3 sm:flex-row">
              <GlassButton type="submit" className="flex-1" disabled={isSubmitting}>
                Login
              </GlassButton>
              <GlassButton type="button" variant="secondary" className="flex-1" onClick={handleDemoLogin}>
                Demo Login
              </GlassButton>
            </div>

            <div className="glass-card p-4 text-sm text-slate-600">
              <p className="font-medium text-slate-700">Akun demo</p>
              <p>Email: {demoAccount.email}</p>
              <p>Password: {demoAccount.password}</p>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
