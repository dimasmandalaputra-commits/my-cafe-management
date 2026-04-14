"use client";

import { useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassTable } from "@/components/ui/GlassTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency } from "@/lib/formatCurrency";
import { formatDate } from "@/lib/formatDate";
import { Order } from "@/types/order";

interface OrderTableProps {
  data: Order[];
  onExportInvoice: (order: Order) => void;
}

export function OrderTable({ data, onExportInvoice }: OrderTableProps) {
  const columns = useMemo<ColumnDef<Order>[]>(
    () => [
      { accessorKey: "tableNumber", header: "Meja" },
      { accessorKey: "customerName", header: "Pelanggan" },
      {
        accessorKey: "items",
        header: "Item",
        cell: ({ row }) => `${row.original.items.length} menu`
      },
      {
        accessorKey: "orderTime",
        header: "Waktu",
        cell: ({ row }) => formatDate(row.original.orderTime, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
      },
      {
        accessorKey: "total",
        header: "Total",
        cell: ({ row }) => formatCurrency(row.original.total)
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />
      },
      {
        id: "actions",
        header: "Invoice",
        enableSorting: false,
        cell: ({ row }) => (
          <GlassButton variant="ghost" className="px-3 py-2" onClick={() => onExportInvoice(row.original)}>
            PDF
          </GlassButton>
        )
      }
    ],
    [onExportInvoice]
  );

  return <GlassTable data={data} columns={columns} emptyMessage="Belum ada pesanan." pageSize={6} />;
}
