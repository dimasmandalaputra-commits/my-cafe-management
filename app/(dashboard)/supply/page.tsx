"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ColumnDef } from "@tanstack/react-table";
import { useForm } from "react-hook-form";
import { Plus, ShoppingBasket } from "lucide-react";
import { SupplyForm } from "@/components/forms/SupplyForm";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { DatePicker } from "@/components/ui/DatePicker";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassModal } from "@/components/ui/GlassModal";
import { GlassTable } from "@/components/ui/GlassTable";
import { SearchBar } from "@/components/ui/SearchBar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { dummySupply } from "@/data/dummySupply";
import { useDebounce } from "@/hooks/useDebounce";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatCurrency } from "@/lib/formatCurrency";
import { formatDate } from "@/lib/formatDate";
import { storageKeys } from "@/lib/storageKeys";
import { PurchaseFormValues, SupplyFormValues, purchaseSchema } from "@/lib/validations";
import { PurchaseRecord, SupplyItem } from "@/types/supply";

export default function SupplyPage() {
  const { value: supplies, setValue: setSupplies, isLoaded } = useLocalStorage(storageKeys.supply, dummySupply);
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingItem, setEditingItem] = useState<SupplyItem | null>(null);
  const [purchaseTarget, setPurchaseTarget] = useState<SupplyItem | null>(null);
  const [historyTarget, setHistoryTarget] = useState<SupplyItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SupplyItem | null>(null);
  const debouncedSearch = useDebounce(search, 250);

  const purchaseForm = useForm<PurchaseFormValues>({
    resolver: zodResolver(purchaseSchema),
    defaultValues: {
      quantity: 1,
      unitCost: 0,
      date: "",
      note: ""
    }
  });

  useEffect(() => {
    purchaseForm.reset({
      quantity: 1,
      unitCost: purchaseTarget?.pricePerUnit ?? 0,
      date: new Date().toISOString().split("T")[0],
      note: "Restock bahan"
    });
  }, [purchaseForm, purchaseTarget]);

  const filteredSupplies = supplies.filter((item) =>
    [item.name, item.supplier, item.unit].join(" ").toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const columns = useMemo<ColumnDef<SupplyItem>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Bahan",
        cell: ({ row }) => (
          <div>
            <p className="font-semibold text-slate-700">{row.original.name}</p>
            <p className="text-xs text-slate-500">{row.original.supplier}</p>
          </div>
        )
      },
      {
        accessorKey: "stock",
        header: "Stok",
        cell: ({ row }) => `${row.original.stock} ${row.original.unit}`
      },
      {
        accessorKey: "minStock",
        header: "Minimum",
        cell: ({ row }) => `${row.original.minStock} ${row.original.unit}`
      },
      {
        accessorKey: "pricePerUnit",
        header: "Harga",
        cell: ({ row }) => formatCurrency(row.original.pricePerUnit)
      },
      {
        accessorKey: "lastPurchased",
        header: "Pembelian Terakhir",
        cell: ({ row }) => formatDate(row.original.lastPurchased)
      },
      {
        id: "alert",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge status={row.original.stock <= row.original.minStock ? "waiting" : "active"} />
        )
      },
      {
        id: "actions",
        header: "Aksi",
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-2">
            <GlassButton variant="secondary" className="px-3 py-2" onClick={() => setPurchaseTarget(row.original)}>
              Restock
            </GlassButton>
            <GlassButton variant="ghost" className="px-3 py-2" onClick={() => setHistoryTarget(row.original)}>
              Riwayat
            </GlassButton>
            <GlassButton
              variant="ghost"
              className="px-3 py-2"
              onClick={() => {
                setEditingItem(row.original);
                setModalMode("edit");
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

  const lowStockItems = supplies.filter((item) => item.stock <= item.minStock);

  const handleSupplySubmit = (values: SupplyFormValues) => {
    if (modalMode === "edit" && editingItem) {
      setSupplies((current) =>
        current.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                ...values
              }
            : item
        )
      );
    } else {
      const newItem: SupplyItem = {
        id: `supply-${Date.now()}`,
        purchaseHistory: [],
        ...values
      };
      setSupplies((current) => [newItem, ...current]);
    }

    setModalMode(null);
    setEditingItem(null);
  };

  const handlePurchaseSubmit = (values: PurchaseFormValues) => {
    if (!purchaseTarget) {
      return;
    }

    const historyRecord: PurchaseRecord = {
      id: `purchase-${Date.now()}`,
      quantity: values.quantity,
      unitCost: values.unitCost,
      date: values.date,
      note: values.note
    };

    setSupplies((current) =>
      current.map((item) =>
        item.id === purchaseTarget.id
          ? {
              ...item,
              stock: item.stock + values.quantity,
              pricePerUnit: values.unitCost,
              lastPurchased: values.date,
              purchaseHistory: [historyRecord, ...item.purchaseHistory]
            }
          : item
      )
    );

    setPurchaseTarget(null);
  };

  if (!isLoaded) {
    return <GlassCard title="Memuat Supply">Menyiapkan data persediaan...</GlassCard>;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
        <GlassCard
          title="Kontrol Persediaan"
          description="Pantau stok bahan, minimum alert, dan riwayat restock secara lokal."
          action={
            <GlassButton
              onClick={() => {
                setEditingItem(null);
                setModalMode("create");
              }}
            >
              <Plus className="h-4 w-4" />
              Tambah Bahan
            </GlassButton>
          }
        >
          <div className="mb-5">
            <SearchBar value={search} onChange={setSearch} placeholder="Cari bahan, supplier, atau satuan..." />
          </div>
          <GlassTable data={filteredSupplies} columns={columns} pageSize={6} emptyMessage="Belum ada data supply." />
        </GlassCard>

        <GlassCard title="Minimum Stock Alert" description="Bahan yang perlu segera direstok agar dapur tetap lancar.">
          <div className="space-y-3">
            {lowStockItems.map((item) => (
              <div key={item.id} className="glass-card flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold text-slate-700">{item.name}</p>
                  <p className="text-sm text-slate-500">
                    {item.stock} {item.unit} dari minimum {item.minStock} {item.unit}
                  </p>
                </div>
                <StatusBadge status="waiting" />
              </div>
            ))}
            {lowStockItems.length === 0 ? <p className="text-sm text-slate-500">Belum ada bahan yang menipis.</p> : null}
          </div>
        </GlassCard>
      </div>

      <GlassModal
        open={Boolean(modalMode)}
        onClose={() => {
          setModalMode(null);
          setEditingItem(null);
        }}
        title={modalMode === "edit" ? "Edit Bahan" : "Tambah Bahan Baru"}
        description="Data bahan tersimpan di localStorage."
      >
        <SupplyForm
          initialValues={
            editingItem
              ? {
                  name: editingItem.name,
                  unit: editingItem.unit,
                  stock: editingItem.stock,
                  minStock: editingItem.minStock,
                  pricePerUnit: editingItem.pricePerUnit,
                  supplier: editingItem.supplier,
                  lastPurchased: editingItem.lastPurchased
                }
              : undefined
          }
          onSubmit={handleSupplySubmit}
          onCancel={() => {
            setModalMode(null);
            setEditingItem(null);
          }}
        />
      </GlassModal>

      <GlassModal
        open={Boolean(purchaseTarget)}
        onClose={() => setPurchaseTarget(null)}
        title={`Tambah Stok ${purchaseTarget?.name ?? ""}`}
        description="Riwayat pembelian akan dicatat sebagai modal restock."
      >
        <form className="space-y-5" onSubmit={purchaseForm.handleSubmit(handlePurchaseSubmit)}>
          <div className="grid gap-4 md:grid-cols-2">
            <GlassInput
              label="Jumlah Masuk"
              type="number"
              error={purchaseForm.formState.errors.quantity?.message}
              {...purchaseForm.register("quantity")}
            />
            <GlassInput
              label="Harga per Unit"
              type="number"
              error={purchaseForm.formState.errors.unitCost?.message}
              {...purchaseForm.register("unitCost")}
            />
            <DatePicker
              label="Tanggal Pembelian"
              value={purchaseForm.watch("date")}
              onChange={(value) => purchaseForm.setValue("date", value)}
              error={purchaseForm.formState.errors.date?.message}
            />
          </div>
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Catatan</span>
            <textarea className="glass-input min-h-[120px]" {...purchaseForm.register("note")} />
            {purchaseForm.formState.errors.note?.message ? (
              <span className="text-xs text-rose-500">{purchaseForm.formState.errors.note.message}</span>
            ) : null}
          </label>
          <div className="flex justify-end gap-3">
            <GlassButton variant="ghost" onClick={() => setPurchaseTarget(null)}>
              Batal
            </GlassButton>
            <GlassButton type="submit">
              <ShoppingBasket className="h-4 w-4" />
              Simpan Restock
            </GlassButton>
          </div>
        </form>
      </GlassModal>

      <GlassModal
        open={Boolean(historyTarget)}
        onClose={() => setHistoryTarget(null)}
        title={`Riwayat Pembelian ${historyTarget?.name ?? ""}`}
        description="Riwayat ini mensimulasikan modal pembelian bahan."
      >
        <div className="space-y-3">
          {historyTarget?.purchaseHistory.map((history) => (
            <div key={history.id} className="glass-card p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-slate-700">
                    {history.quantity} {historyTarget.unit} - {formatCurrency(history.unitCost)}
                  </p>
                  <p className="text-sm text-slate-500">{formatDate(history.date)}</p>
                </div>
                <StatusBadge status="paid" />
              </div>
              <p className="mt-2 text-sm text-slate-500">{history.note}</p>
            </div>
          ))}
          {!historyTarget?.purchaseHistory.length ? <p className="text-sm text-slate-500">Belum ada riwayat pembelian.</p> : null}
        </div>
      </GlassModal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => setSupplies((current) => current.filter((item) => item.id !== deleteTarget?.id))}
        title="Hapus Bahan"
        description={`Bahan ${deleteTarget?.name ?? ""} akan dihapus dari daftar persediaan.`}
      />
    </div>
  );
}
