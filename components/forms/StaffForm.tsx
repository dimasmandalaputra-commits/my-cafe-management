"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { GlassButton } from "@/components/ui/GlassButton";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { DatePicker } from "@/components/ui/DatePicker";
import { GlassInput } from "@/components/ui/GlassInput";
import { UploadImage } from "@/components/ui/UploadImage";
import { StaffFormValues, staffSchema } from "@/lib/validations";

interface StaffFormProps {
  initialValues?: StaffFormValues;
  onSubmit: (values: StaffFormValues) => void;
  onCancel?: () => void;
}

const defaultValues: StaffFormValues = {
  name: "",
  role: "Kasir",
  phone: "",
  email: "",
  salary: 0,
  status: "active",
  joinDate: "",
  avatar: ""
};

export function StaffForm({ initialValues, onSubmit, onCancel }: StaffFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<StaffFormValues>({
    resolver: zodResolver(staffSchema),
    defaultValues: initialValues ?? defaultValues
  });

  useEffect(() => {
    reset(initialValues ?? defaultValues);
  }, [initialValues, reset]);

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <GlassInput label="Nama Staff" error={errors.name?.message} {...register("name")} />
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Posisi</span>
          <select className="glass-input" {...register("role")}>
            <option value="Kasir">Kasir</option>
            <option value="Barista">Barista</option>
            <option value="Pramusaji">Pramusaji</option>
            <option value="Chef">Chef</option>
            <option value="Manajer">Manajer</option>
          </select>
        </label>
        <GlassInput label="Nomor Telepon" error={errors.phone?.message} {...register("phone")} />
        <GlassInput label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Controller
          control={control}
          name="salary"
          render={({ field }) => (
            <CurrencyInput label="Gaji Bulanan" value={field.value} onChange={field.onChange} error={errors.salary?.message} />
          )}
        />
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Status</span>
          <select className="glass-input" {...register("status")}>
            <option value="active">Aktif</option>
            <option value="on-leave">Cuti</option>
            <option value="inactive">Nonaktif</option>
          </select>
        </label>
        <Controller
          control={control}
          name="joinDate"
          render={({ field }) => (
            <DatePicker label="Tanggal Bergabung" value={field.value} onChange={field.onChange} error={errors.joinDate?.message} />
          )}
        />
      </div>

      <Controller
        control={control}
        name="avatar"
        render={({ field }) => (
          <UploadImage value={field.value} onChange={field.onChange} label="Foto Staff" hint="Foto akan digunakan di tabel dan profil singkat staff." />
        )}
      />
      {errors.avatar?.message ? <span className="text-xs text-rose-500">{errors.avatar.message}</span> : null}

      <div className="flex flex-wrap justify-end gap-3">
        {onCancel ? (
          <GlassButton variant="ghost" onClick={onCancel}>
            Batal
          </GlassButton>
        ) : null}
        <GlassButton type="submit" disabled={isSubmitting}>
          Simpan Staff
        </GlassButton>
      </div>
    </form>
  );
}
