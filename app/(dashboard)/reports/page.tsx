"use client";

import { useMemo, useState } from "react";
import jsPDF from "jspdf";
import { Download } from "lucide-react";
import { SalesChart } from "@/components/charts/SalesChart";
import { DatePicker } from "@/components/ui/DatePicker";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { dummyMenu } from "@/data/dummyMenu";
import { dummyOrders } from "@/data/dummyOrders";
import { dummySupply } from "@/data/dummySupply";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatCurrency } from "@/lib/formatCurrency";
import { storageKeys } from "@/lib/storageKeys";

export default function ReportsPage() {
  const orderState = useLocalStorage(storageKeys.orders, dummyOrders);
  const supplyState = useLocalStorage(storageKeys.supply, dummySupply);
  const menuState = useLocalStorage(storageKeys.menu, dummyMenu);
  const [startDate, setStartDate] = useState("2026-04-08");
  const [endDate, setEndDate] = useState(new Date().toISOString().split("T")[0]);

  if (!orderState.isLoaded || !supplyState.isLoaded || !menuState.isLoaded) {
    return <GlassCard title="Memuat Laporan">Menyiapkan data laporan...</GlassCard>;
  }

  const filteredOrders = orderState.value.filter((order) => {
    const orderDate = order.orderTime.split("T")[0];
    return orderDate >= startDate && orderDate <= endDate;
  });

  const salesByDate = filteredOrders.reduce<Record<string, number>>((accumulator, order) => {
    const date = order.orderTime.split("T")[0];
    accumulator[date] = (accumulator[date] ?? 0) + order.total;
    return accumulator;
  }, {});

  const paymentTotals = filteredOrders.reduce<Record<string, number>>((accumulator, order) => {
    accumulator[order.paymentMethod] = (accumulator[order.paymentMethod] ?? 0) + order.total;
    return accumulator;
  }, {});

  const categoryTotals = filteredOrders.reduce<Record<string, number>>((accumulator, order) => {
    order.items.forEach((item) => {
      const menu = menuState.value.find((menuItem) => menuItem.id === item.menuId);
      const category = menu?.category ?? "Lainnya";
      accumulator[category] = (accumulator[category] ?? 0) + item.quantity;
    });
    return accumulator;
  }, {});

  const purchaseExpense = supplyState.value
    .flatMap((item) => item.purchaseHistory)
    .filter((purchase) => purchase.date >= startDate && purchase.date <= endDate)
    .reduce((total, purchase) => total + purchase.quantity * purchase.unitCost, 0);

  const revenue = filteredOrders.reduce((total, order) => total + order.total, 0);
  const estimatedHpp = Math.round(revenue * 0.38);
  const netProfit = revenue - estimatedHpp - purchaseExpense;

  const exportReport = () => {
    const pdf = new jsPDF();
    pdf.setFontSize(18);
    pdf.text("Laporan Cafe", 14, 18);
    pdf.setFontSize(11);
    pdf.text(`Periode: ${startDate} sampai ${endDate}`, 14, 28);
    pdf.text(`Pendapatan: ${formatCurrency(revenue)}`, 14, 40);
    pdf.text(`Estimasi HPP: ${formatCurrency(estimatedHpp)}`, 14, 48);
    pdf.text(`Pengeluaran Supply: ${formatCurrency(purchaseExpense)}`, 14, 56);
    pdf.text(`Untung/Rugi Bersih: ${formatCurrency(netProfit)}`, 14, 64);
    pdf.text(`Jumlah Pesanan: ${filteredOrders.length}`, 14, 72);
    pdf.save(`laporan-cafe-${startDate}-${endDate}.pdf`);
  };

  const salesLabels = Object.keys(salesByDate).sort();
  const paymentLabels = Object.keys(paymentTotals);
  const categoryLabels = Object.keys(categoryTotals);

  return (
    <div className="space-y-6">
      <GlassCard
        title="Laporan Operasional"
        description="Filter tanggal, lihat chart line/bar/pie, hitung untung rugi, dan export PDF."
        action={
          <GlassButton onClick={exportReport}>
            <Download className="h-4 w-4" />
            Export PDF
          </GlassButton>
        }
      >
        <div className="grid gap-4 md:grid-cols-3">
          <DatePicker label="Tanggal Mulai" value={startDate} onChange={setStartDate} />
          <DatePicker label="Tanggal Akhir" value={endDate} onChange={setEndDate} />
          <div className="glass-card flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-slate-500">Pesanan Tersaring</p>
              <p className="mt-1 font-poppins text-2xl font-bold text-slate-800">{filteredOrders.length}</p>
            </div>
            <GlassButton variant="ghost" onClick={() => {
              setStartDate("2026-04-08");
              setEndDate(new Date().toISOString().split("T")[0]);
            }}>
              Reset
            </GlassButton>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <GlassCard>
          <p className="text-sm text-slate-500">Pendapatan</p>
          <p className="mt-2 font-poppins text-3xl font-bold text-slate-800">{formatCurrency(revenue)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm text-slate-500">Estimasi HPP</p>
          <p className="mt-2 font-poppins text-3xl font-bold text-slate-800">{formatCurrency(estimatedHpp)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm text-slate-500">Pengeluaran Supply</p>
          <p className="mt-2 font-poppins text-3xl font-bold text-slate-800">{formatCurrency(purchaseExpense)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm text-slate-500">Untung / Rugi</p>
          <p className="mt-2 font-poppins text-3xl font-bold text-slate-800">{formatCurrency(netProfit)}</p>
        </GlassCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <SalesChart title="Line Penjualan" labels={salesLabels} data={salesLabels.map((label) => salesByDate[label])} type="line" />
        <SalesChart title="Bar Metode Pembayaran" labels={paymentLabels} data={paymentLabels.map((label) => paymentTotals[label])} type="bar" />
      </div>

      <SalesChart title="Pie Kategori Terjual" labels={categoryLabels} data={categoryLabels.map((label) => categoryTotals[label])} type="pie" />
    </div>
  );
}
