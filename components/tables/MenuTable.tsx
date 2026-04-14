"use client";

import { useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassTable } from "@/components/ui/GlassTable";
import { ImageZoom } from "@/components/ui/ImageZoom";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency } from "@/lib/formatCurrency";
import { MenuItem } from "@/types/menu";

interface MenuTableProps {
  data: MenuItem[];
  onEdit: (item: MenuItem) => void;
  onDelete: (item: MenuItem) => void;
  onToggleSpecial: (item: MenuItem) => void;
}

export function MenuTable({ data, onEdit, onDelete, onToggleSpecial }: MenuTableProps) {
  const columns = useMemo<ColumnDef<MenuItem>[]>(
    () => [
      {
        accessorKey: "image",
        header: "Foto",
        cell: ({ row }) => <ImageZoom src={row.original.image} alt={row.original.name} className="h-16 w-20" />
      },
      {
        accessorKey: "name",
        header: "Menu",
        cell: ({ row }) => (
          <div>
            <p className="font-semibold text-slate-700">{row.original.name}</p>
            <p className="text-xs text-slate-500">{row.original.description}</p>
          </div>
        )
      },
      { accessorKey: "category", header: "Kategori" },
      {
        accessorKey: "price",
        header: "Harga",
        cell: ({ row }) => formatCurrency(row.original.price)
      },
      {
        accessorKey: "stock",
        header: "Stok"
      },
      {
        accessorKey: "discount",
        header: "Diskon",
        cell: ({ row }) => `${row.original.discount}%`
      },
      {
        accessorKey: "isSpecial",
        header: "Spesial",
        cell: ({ row }) => <StatusBadge status={row.original.isSpecial ? "ready" : "inactive"} />
      },
      {
        id: "actions",
        header: "Aksi",
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex gap-2">
            <GlassButton variant="secondary" className="px-3 py-2" onClick={() => onToggleSpecial(row.original)}>
              {row.original.isSpecial ? "Unpin" : "Spesial"}
            </GlassButton>
            <GlassButton variant="ghost" className="px-3 py-2" onClick={() => onEdit(row.original)}>
              Edit
            </GlassButton>
            <GlassButton variant="danger" className="px-3 py-2" onClick={() => onDelete(row.original)}>
              Hapus
            </GlassButton>
          </div>
        )
      }
    ],
    [onDelete, onEdit, onToggleSpecial]
  );

  return <GlassTable data={data} columns={columns} emptyMessage="Belum ada menu." pageSize={6} />;
}
