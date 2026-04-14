"use client";

import { useState } from "react";
import { closestCorners, DndContext, DragEndEvent, useDroppable } from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import jsPDF from "jspdf";
import { Receipt, StickyNote } from "lucide-react";
import { DatePicker } from "@/components/ui/DatePicker";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { OrderTable } from "@/components/tables/OrderTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { dummyOrders } from "@/data/dummyOrders";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatCurrency } from "@/lib/formatCurrency";
import { formatDate } from "@/lib/formatDate";
import { storageKeys } from "@/lib/storageKeys";
import { Order, OrderStatus } from "@/types/order";

const statusColumns: { id: OrderStatus; label: string }[] = [
  { id: "waiting", label: "Waiting" },
  { id: "cooking", label: "Cooking" },
  { id: "ready", label: "Ready" },
  { id: "served", label: "Served" },
  { id: "paid", label: "Paid" }
];

function SortableOrderCard({ order, onExportInvoice }: { order: Order; onExportInvoice: (order: Order) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: order.id
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    transition
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="glass-card cursor-grab p-4 active:cursor-grabbing">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-poppins text-lg font-semibold text-slate-800">Meja {order.tableNumber}</p>
          <p className="text-sm text-slate-500">{order.customerName}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <p className="mt-3 text-sm text-slate-500">{order.items.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</p>
      {order.notes ? (
        <div className="mt-3 flex items-start gap-2 rounded-2xl bg-white/20 p-3 text-xs text-slate-500">
          <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-soft-blue" />
          <span>{order.notes}</span>
        </div>
      ) : null}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-400">{formatDate(order.orderTime, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
          <p className="font-semibold text-soft-blue">{formatCurrency(order.total)}</p>
        </div>
        <GlassButton variant="ghost" className="px-3 py-2" onClick={() => onExportInvoice(order)}>
          <Receipt className="h-4 w-4" />
          Invoice
        </GlassButton>
      </div>
    </div>
  );
}

function DroppableColumn({
  id,
  label,
  orders,
  onExportInvoice
}: {
  id: OrderStatus;
  label: string;
  orders: Order[];
  onExportInvoice: (order: Order) => void;
}) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className="glass-card min-h-[520px] p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-poppins text-lg font-semibold text-slate-800">{label}</h3>
          <p className="text-sm text-slate-500">{orders.length} pesanan</p>
        </div>
        <StatusBadge status={id} />
      </div>
      <SortableContext items={orders.map((order) => order.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {orders.map((order) => (
            <SortableOrderCard key={order.id} order={order} onExportInvoice={onExportInvoice} />
          ))}
          {orders.length === 0 ? (
            <div className="flex min-h-[120px] items-center justify-center rounded-2xl border border-dashed border-white/30 bg-white/10 text-sm text-slate-400">
              Belum ada pesanan
            </div>
          ) : null}
        </div>
      </SortableContext>
    </div>
  );
}

export default function OrdersPage() {
  const { value: orders, setValue: setOrders, isLoaded } = useLocalStorage(storageKeys.orders, dummyOrders);
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [dateFilter, setDateFilter] = useState("");

  const filteredOrders = orders.filter((order) => {
    const matchStatus = statusFilter === "all" ? true : order.status === statusFilter;
    const matchDate = dateFilter ? order.orderTime.startsWith(dateFilter) : true;
    return matchStatus && matchDate;
  });

  const exportInvoice = (order: Order) => {
    const pdf = new jsPDF();
    pdf.setFontSize(18);
    pdf.text("Invoice Cafe", 14, 20);
    pdf.setFontSize(11);
    pdf.text(`Order ID: ${order.id}`, 14, 32);
    pdf.text(`Pelanggan: ${order.customerName}`, 14, 40);
    pdf.text(`Meja: ${order.tableNumber}`, 14, 48);
    pdf.text(`Waktu: ${formatDate(order.orderTime, { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}`, 14, 56);
    let y = 70;
    order.items.forEach((item) => {
      pdf.text(`${item.quantity}x ${item.name} - ${formatCurrency(item.price * item.quantity)}`, 14, y);
      y += 8;
    });
    pdf.text(`Total: ${formatCurrency(order.total)}`, 14, y + 8);
    pdf.text(`Metode Bayar: ${order.paymentMethod}`, 14, y + 16);
    pdf.save(`invoice-${order.id}.pdf`);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) {
      return;
    }

    const overId = String(over.id);
    const targetStatus = statusColumns.find((column) => column.id === overId)?.id ??
      orders.find((order) => order.id === overId)?.status;

    if (!targetStatus) {
      return;
    }

    setOrders((current) =>
      current.map((order) =>
        order.id === active.id ? { ...order, status: targetStatus } : order
      )
    );
  };

  if (!isLoaded) {
    return <GlassCard title="Memuat Pesanan">Menyiapkan board pesanan...</GlassCard>;
  }

  return (
    <div className="space-y-6">
      <GlassCard title="Board Pesanan" description="Seret kartu pesanan antar kolom untuk mengubah status operasional dapur hingga pembayaran.">
        <div className="mb-5 grid gap-4 lg:grid-cols-[220px,220px,1fr]">
          <label>
            <span className="mb-2 block text-sm font-medium text-slate-700">Filter Status</span>
            <select
              className="glass-input"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as "all" | OrderStatus)}
            >
              <option value="all">Semua Status</option>
              {statusColumns.map((column) => (
                <option key={column.id} value={column.id}>
                  {column.label}
                </option>
              ))}
            </select>
          </label>
          <DatePicker label="Filter Tanggal" value={dateFilter} onChange={setDateFilter} />
          <div className="glass-card flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-slate-500">Total Pesanan Tersaring</p>
              <p className="mt-1 font-poppins text-2xl font-bold text-slate-800">{filteredOrders.length}</p>
            </div>
            <GlassButton variant="ghost" onClick={() => {
              setDateFilter("");
              setStatusFilter("all");
            }}>
              Reset Filter
            </GlassButton>
          </div>
        </div>

        <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
          <div className="grid gap-4 xl:grid-cols-5">
            {statusColumns.map((column) => (
              <DroppableColumn
                key={column.id}
                id={column.id}
                label={column.label}
                orders={filteredOrders.filter((order) => order.status === column.id)}
                onExportInvoice={exportInvoice}
              />
            ))}
          </div>
        </DndContext>
      </GlassCard>

      <GlassCard title="Rekap Pesanan" description="Tabel pesanan dengan sorting, pagination, dan export PDF invoice.">
        <OrderTable data={filteredOrders} onExportInvoice={exportInvoice} />
      </GlassCard>
    </div>
  );
}
