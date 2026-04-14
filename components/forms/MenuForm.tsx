"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { GlassButton } from "@/components/ui/GlassButton";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { GlassInput } from "@/components/ui/GlassInput";
import { UploadImage } from "@/components/ui/UploadImage";
import { MenuFormValues, menuSchema } from "@/lib/validations";

interface MenuFormProps {
  initialValues?: MenuFormValues;
  onSubmit: (values: MenuFormValues) => void;
  onCancel?: () => void;
}

const defaultValues: MenuFormValues = {
  name: "",
  category: "Makanan",
  description: "",
  price: 0,
  stock: 0,
  discount: 0,
  isSpecial: false,
  image: ""
};

export function MenuForm({ initialValues, onSubmit, onCancel }: MenuFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<MenuFormValues>({
    resolver: zodResolver(menuSchema),
    defaultValues: initialValues ?? defaultValues
  });

  useEffect(() => {
    reset(initialValues ?? defaultValues);
  }, [initialValues, reset]);

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <GlassInput label="Nama Menu" placeholder="Contoh: Iced Latte" error={errors.name?.message} {...register("name")} />
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Kategori</span>
          <select className="glass-input" {...register("category")}>
            <option value="Makanan">Makanan</option>
            <option value="Minuman">Minuman</option>
            <option value="Snack">Snack</option>
            <option value="Dessert">Dessert</option>
          </select>
          {errors.category?.message ? <span className="text-xs text-rose-500">{errors.category.message}</span> : null}
        </label>
        <Controller
          control={control}
          name="price"
          render={({ field }) => (
            <CurrencyInput label="Harga" value={field.value} onChange={field.onChange} error={errors.price?.message} />
          )}
        />
        <GlassInput label="Stok" type="number" error={errors.stock?.message} {...register("stock")} />
        <GlassInput label="Diskon (%)" type="number" error={errors.discount?.message} {...register("discount")} />
        <label className="glass-card flex items-center justify-between p-4">
          <div>
            <p className="text-sm font-medium text-slate-700">Menu Spesial</p>
            <p className="text-xs text-slate-500">Tampilkan badge spesial pada menu.</p>
          </div>
          <input type="checkbox" className="h-5 w-5 rounded accent-soft-blue" {...register("isSpecial")} />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-700">Deskripsi</span>
        <textarea className="glass-input min-h-[120px]" placeholder="Tulis deskripsi singkat menu..." {...register("description")} />
        {errors.description?.message ? <span className="text-xs text-rose-500">{errors.description.message}</span> : null}
      </label>

      <Controller
        control={control}
        name="image"
        render={({ field }) => (
          <UploadImage value={field.value} onChange={field.onChange} label="Foto Menu" hint="Gunakan rasio horizontal agar tabel lebih rapi." />
        )}
      />
      {errors.image?.message ? <span className="text-xs text-rose-500">{errors.image.message}</span> : null}

      <div className="flex flex-wrap justify-end gap-3">
        {onCancel ? (
          <GlassButton variant="ghost" onClick={onCancel}>
            Batal
          </GlassButton>
        ) : null}
        <GlassButton type="submit" disabled={isSubmitting}>
          Simpan Menu
        </GlassButton>
      </div>
    </form>
  );
}
