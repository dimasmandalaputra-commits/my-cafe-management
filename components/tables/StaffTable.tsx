"use client";

import { useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassTable } from "@/components/ui/GlassTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency } from "@/lib/formatCurrency";
import { Staff } from "@/types/staff";

interface StaffTableProps {
  data: Staff[];
  onEdit: (staff: Staff) => void;
  onDelete: (staff: Staff) => void;
}

export function StaffTable({ data, onEdit, onDelete }: StaffTableProps) {
  const columns = useMemo<ColumnDef<Staff>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Staff",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <img src={row.original.avatar} alt={row.original.name} className="h-12 w-12 rounded-2xl object-cover" />
            <div>
              <p className="font-semibold text-slate-700">{row.original.name}</p>
              <p className="text-xs text-slate-500">{row.original.email}</p>
            </div>
          </div>
        )
      },
      { accessorKey: "role", header: "Posisi" },
      { accessorKey: "phone", header: "Telepon" },
      {
        accessorKey: "salary",
        header: "Gaji",
        cell: ({ row }) => formatCurrency(row.original.salary)
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />
      },
      {
        id: "actions",
        header: "Aksi",
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex gap-2">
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
    [onDelete, onEdit]
  );

  return <GlassTable data={data} columns={columns} emptyMessage="Belum ada staff." pageSize={6} />;
}
