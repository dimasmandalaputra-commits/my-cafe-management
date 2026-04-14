"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ColumnDef } from "@tanstack/react-table";
import { Controller, useForm } from "react-hook-form";
import { Plus, Wrench } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassModal } from "@/components/ui/GlassModal";
import { GlassTable } from "@/components/ui/GlassTable";
import { SearchBar } from "@/components/ui/SearchBar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { UploadImage } from "@/components/ui/UploadImage";
import { DatePicker } from "@/components/ui/DatePicker";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { dummyAssets } from "@/data/dummyAssets";
import { useDebounce } from "@/hooks/useDebounce";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatDate } from "@/lib/formatDate";
import { storageKeys } from "@/lib/storageKeys";
import { AssetFormValues, assetSchema } from "@/lib/validations";
import { AssetItem } from "@/types/asset";

const defaultValues: AssetFormValues = {
  name: "",
  category: "",
  condition: "Baik",
  purchaseDate: "",
  maintenanceDate: "",
  location: "",
  image: "",
  notes: ""
};

export default function AssetsPage() {
  const { value: assets, setValue: setAssets, isLoaded } = useLocalStorage(storageKeys.assets, dummyAssets);
  const [search, setSearch] = useState("");
  const [conditionFilter, setConditionFilter] = useState<"Semua" | AssetItem["condition"]>("Semua");
  const [editingItem, setEditingItem] = useState<AssetItem | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AssetItem | null>(null);
  const debouncedSearch = useDebounce(search, 250);

  const form = useForm<AssetFormValues>({
    resolver: zodResolver(assetSchema),
    defaultValues
  });

  useEffect(() => {
    form.reset(
      editingItem
        ? {
            name: editingItem.name,
            category: editingItem.category,
            condition: editingItem.condition,
            purchaseDate: editingItem.purchaseDate,
            maintenanceDate: editingItem.maintenanceDate,
            location: editingItem.location,
            image: editingItem.image,
            notes: editingItem.notes
          }
        : defaultValues
    );
  }, [editingItem, form]);

  const filteredAssets = assets.filter((item) => {
    const matchSearch = [item.name, item.category, item.location].join(" ").toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchCondition = conditionFilter === "Semua" ? true : item.condition === conditionFilter;
    return matchSearch && matchCondition;
  });

  const columns = useMemo<ColumnDef<AssetItem>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Aset",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <img src={row.original.image} alt={row.original.name} className="h-14 w-14 rounded-2xl object-cover" />
            <div>
              <p className="font-semibold text-slate-700">{row.original.name}</p>
              <p className="text-xs text-slate-500">{row.original.category}</p>
            </div>
          </div>
        )
      },
      { accessorKey: "location", header: "Lokasi" },
      {
        accessorKey: "condition",
        header: "Kondisi",
        cell: ({ row }) => <StatusBadge status={row.original.condition} />
      },
      {
        accessorKey: "maintenanceDate",
        header: "Maintenance",
        cell: ({ row }) => formatDate(row.original.maintenanceDate)
      },
      {
        id: "actions",
        header: "Aksi",
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex gap-2">
            <GlassButton
              variant="ghost"
              className="px-3 py-2"
              onClick={() => {
                setEditingItem(row.original);
                setOpenModal(true);
              }}
            >
              Edit
            </GlassButton>
            <GlassButton variant="danger" className="px-3 py-2" onClick={() => setDeleteTarget(row.original)}>
              Hapus
            </GlassButton>
          </div>
        )
      }
    ],
    []
  );

  const maintenanceSoon = assets.filter((item) => {
    const today = new Date();
    const maintenanceDate = new Date(item.maintenanceDate);
    const diff = Math.ceil((maintenanceDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff <= 30;
  });

  const handleSubmit = (values: AssetFormValues) => {
    if (editingItem) {
      setAssets((current) =>
        current.map((item) => (item.id === editingItem.id ? { ...item, ...values } : item))
      );
    } else {
      setAssets((current) => [{ id: `asset-${Date.now()}`, ...values }, ...current]);
    }
    setOpenModal(false);
    setEditingItem(null);
  };

  if (!isLoaded) {
    return <GlassCard title="Memuat Aset">Menyiapkan inventaris cafe...</GlassCard>;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
        <GlassCard
          title="Inventaris Cafe"
          description="Catat peralatan, kondisi, jadwal maintenance, dan upload dokumentasi aset."
          action={
            <GlassButton
              onClick={() => {
                setEditingItem(null);
                setOpenModal(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Tambah Aset
            </GlassButton>
          }
        >
          <div className="mb-5 grid gap-4 lg:grid-cols-[1fr,220px]">
            <SearchBar value={search} onChange={setSearch} placeholder="Cari aset, kategori, atau lokasi..." />
            <select
              className="glass-input"
              value={conditionFilter}
              onChange={(event) => setConditionFilter(event.target.value as "Semua" | AssetItem["condition"])}
            >
              <option value="Semua">Semua Kondisi</option>
              <option value="Baik">Baik</option>
              <option value="Rusak">Rusak</option>
              <option value="Perbaikan">Perbaikan</option>
            </select>
          </div>
          <GlassTable data={filteredAssets} columns={columns} pageSize={5} emptyMessage="Belum ada aset." />
        </GlassCard>

        <GlassCard title="Jadwal Maintenance" description="Aset dengan jadwal maintenance paling dekat.">
          <div className="space-y-3">
            {maintenanceSoon.map((item) => (
              <div key={item.id} className="glass-card p-4">
                <div className="mb-3 inline-flex rounded-2xl bg-white/30 p-3 text-soft-blue">
                  <Wrench className="h-4 w-4" />
                </div>
                <p className="font-semibold text-slate-700">{item.name}</p>
                <p className="mt-1 text-sm text-slate-500">{item.location}</p>
                <p className="mt-2 text-sm text-slate-500">Maintenance: {formatDate(item.maintenanceDate)}</p>
                <div className="mt-3">
                  <StatusBadge status={item.condition} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingItem(null);
        }}
        title={editingItem ? "Edit Aset" : "Tambah Aset Baru"}
        description="Semua data aset disimpan di localStorage."
      >
        <form className="space-y-5" onSubmit={form.handleSubmit(handleSubmit)}>
          <div className="grid gap-4 md:grid-cols-2">
            <GlassInput label="Nama Aset" error={form.formState.errors.name?.message} {...form.register("name")} />
            <GlassInput label="Kategori" error={form.formState.errors.category?.message} {...form.register("category")} />
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700">Kondisi</span>
              <select className="glass-input" {...form.register("condition")}>
                <option value="Baik">Baik</option>
                <option value="Rusak">Rusak</option>
                <option value="Perbaikan">Perbaikan</option>
              </select>
            </label>
            <GlassInput label="Lokasi" error={form.formState.errors.location?.message} {...form.register("location")} />
            <Controller
              control={form.control}
              name="purchaseDate"
              render={({ field }) => (
                <DatePicker label="Tanggal Beli" value={field.value} onChange={field.onChange} error={form.formState.errors.purchaseDate?.message} />
              )}
            />
            <Controller
              control={form.control}
              name="maintenanceDate"
              render={({ field }) => (
                <DatePicker label="Jadwal Maintenance" value={field.value} onChange={field.onChange} error={form.formState.errors.maintenanceDate?.message} />
              )}
            />
          </div>

          <Controller
            control={form.control}
            name="image"
            render={({ field }) => (
              <UploadImage value={field.value} onChange={field.onChange} label="Foto Aset" />
            )}
          />
          {form.formState.errors.image?.message ? <span className="text-xs text-rose-500">{form.formState.errors.image.message}</span> : null}

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Catatan</span>
            <textarea className="glass-input min-h-[120px]" {...form.register("notes")} />
            {form.formState.errors.notes?.message ? <span className="text-xs text-rose-500">{form.formState.errors.notes.message}</span> : null}
          </label>

          <div className="flex justify-end gap-3">
            <GlassButton variant="ghost" onClick={() => setOpenModal(false)}>
              Batal
            </GlassButton>
            <GlassButton type="submit">Simpan Aset</GlassButton>
          </div>
        </form>
      </GlassModal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => setAssets((current) => current.filter((item) => item.id !== deleteTarget?.id))}
        title="Hapus Aset"
        description={`Aset ${deleteTarget?.name ?? ""} akan dihapus dari inventaris.`}
      />
    </div>
  );
}
