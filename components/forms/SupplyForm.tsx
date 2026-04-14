"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { GlassButton } from "@/components/ui/GlassButton";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { DatePicker } from "@/components/ui/DatePicker";
import { GlassInput } from "@/components/ui/GlassInput";
import { SupplyFormValues, supplySchema } from "@/lib/validations";

interface SupplyFormProps {
  initialValues?: SupplyFormValues;
  onSubmit: (values: SupplyFormValues) => void;
  onCancel?: () => void;
}

const defaultValues: SupplyFormValues = {
  name: "",
  unit: "",
  stock: 0,
  minStock: 0,
  pricePerUnit: 0,
  supplier: "",
  lastPurchased: ""
};

export function SupplyForm({ initialValues, onSubmit, onCancel }: SupplyFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<SupplyFormValues>({
    resolver: zodResolver(supplySchema),
    defaultValues: initialValues ?? defaultValues
  });

  useEffect(() => {
    reset(initialValues ?? defaultValues);
  }, [initialValues, reset]);

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <GlassInput label="Nama Bahan" error={errors.name?.message} {...register("name")} />
        <GlassInput label="Satuan" placeholder="kg / liter / pack" error={errors.unit?.message} {...register("unit")} />
        <GlassInput label="Stok Saat Ini" type="number" error={errors.stock?.message} {...register("stock")} />
        <GlassInput label="Minimum Stok" type="number" error={errors.minStock?.message} {...register("minStock")} />
        <Controller
          control={control}
          name="pricePerUnit"
          render={({ field }) => (
            <CurrencyInput label="Harga per Satuan" value={field.value} onChange={field.onChange} error={errors.pricePerUnit?.message} />
          )}
        />
        <GlassInput label="Supplier" error={errors.supplier?.message} {...register("supplier")} />
        <Controller
          control={control}
          name="lastPurchased"
          render={({ field }) => (
            <DatePicker label="Terakhir Dibeli" value={field.value} onChange={field.onChange} error={errors.lastPurchased?.message} />
          )}
        />
      </div>
      <div className="flex flex-wrap justify-end gap-3">
        {onCancel ? (
          <GlassButton variant="ghost" onClick={onCancel}>
            Batal
          </GlassButton>
        ) : null}
        <GlassButton type="submit" disabled={isSubmitting}>
          Simpan Bahan
        </GlassButton>
      </div>
    </form>
  );
}
