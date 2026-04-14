"use client";

import { useMemo } from "react";
import { AlertTriangle, Coffee, ReceiptText, UsersRound, Wallet } from "lucide-react";
import { SalesChart } from "@/components/charts/SalesChart";
import { GlassCard } from "@/components/ui/GlassCard";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { dummyMenu } from "@/data/dummyMenu";
import { dummyOrders } from "@/data/dummyOrders";
import { dummyStaff } from "@/data/dummyStaff";
import { dummySupply } from "@/data/dummySupply";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatCurrency } from "@/lib/formatCurrency";
import { formatDate } from "@/lib/formatDate";
import { normalizeMenuCatalog } from "@/lib/menuImageCatalog";

function getLastSevenDays() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return date;
  });
}

export default function DashboardPage() {
  const menuState = useLocalStorage("cafe-menu", dummyMenu);
  const orderState = useLocalStorage("cafe-orders", dummyOrders);
  const staffState = useLocalStorage("cafe-staff", dummyStaff);
  const supplyState = useLocalStorage("cafe-supply", dummySupply);
  const menuData = useMemo(() => normalizeMenuCatalog(menuState.value).items, [menuState.value]);

  if (!menuState.isLoaded || !orderState.isLoaded || !staffState.isLoaded || !supplyState.isLoaded) {
    return (
      <div className="space-y-4">
        <LoadingSkeleton count={4} height={120} />
      </div>
    );
  }

  const todayKey = new Date().toISOString().split("T")[0];
  const orders = orderState.value;
  const todaySales = orders
    .filter((order) => order.orderTime.startsWith(todayKey))
    .reduce((total, order) => total + order.total, 0);
  const totalOrders = orders.length;
  const lowStocks = supplyState.value.filter((item) => item.stock <= item.minStock);
  const activeStaff = staffState.value.filter((item) => item.status === "active").length;
  const latestOrders = [...orders]
    .sort((left, right) => new Date(right.orderTime).getTime() - new Date(left.orderTime).getTime())
    .slice(0, 5);
  const topMenus = [...menuData].sort((left, right) => right.soldCount - left.soldCount).slice(0, 5);

  const chartDates = getLastSevenDays();
  const salesLabels = chartDates.map((date) =>
    new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short" }).format(date)
  );
  const salesData = chartDates.map((date) => {
    const dateKey = date.toISOString().split("T")[0];
    return orders
      .filter((order) => order.orderTime.startsWith(dateKey))
      .reduce((total, order) => total + order.total, 0);
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Penjualan Hari Ini"
          value={formatCurrency(todaySales)}
          description="Akumulasi transaksi untuk tanggal hari ini."
          icon={<Wallet className="h-6 w-6" />}
        />
        <StatCard
          title="Total Order"
          value={`${totalOrders} transaksi`}
          description="Pesanan aktif dan riwayat terbaru di localStorage."
          icon={<ReceiptText className="h-6 w-6" />}
        />
        <StatCard
          title="Stok Menipis"
          value={`${lowStocks.length} bahan`}
          description="Perlu restock agar operasional tetap aman."
          icon={<AlertTriangle className="h-6 w-6" />}
        />
        <StatCard
          title="Staff Aktif"
          value={`${activeStaff} orang`}
          description="Jumlah staff aktif yang siap bertugas."
          icon={<UsersRound className="h-6 w-6" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr,0.8fr]">
        <SalesChart title="Tren Penjualan 7 Hari" labels={salesLabels} data={salesData} type="line" />
        <GlassCard title="Alert Stok Menipis" description="Bahan yang sudah mendekati batas minimum.">
          <div className="space-y-3">
            {lowStocks.map((item) => (
              <div key={item.id} className="glass-card flex items-center justify-between p-4">
                <div>
                  <p className="font-medium text-slate-700">{item.name}</p>
                  <p className="text-sm text-slate-500">
                    {item.stock} {item.unit} tersisa dari minimum {item.minStock} {item.unit}
                  </p>
                </div>
                <StatusBadge status="waiting" />
              </div>
            ))}
            {lowStocks.length === 0 ? <p className="text-sm text-slate-500">Semua stok masih aman.</p> : null}
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard title="5 Order Terbaru" description="Urutan berdasarkan waktu pemesanan.">
          <div className="space-y-3">
            {latestOrders.map((order) => (
              <div key={order.id} className="glass-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-700">
                      Meja {order.tableNumber} - {order.customerName}
                    </p>
                    <p className="text-sm text-slate-500">{formatDate(order.orderTime, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
                <p className="mt-3 text-sm text-slate-500">{order.items.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</p>
                <p className="mt-3 font-medium text-soft-blue">{formatCurrency(order.total)}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard title="Menu Terlaris" description="Berdasarkan jumlah penjualan dummy.">
          <div className="space-y-3">
            {topMenus.map((item, index) => (
              <div key={item.id} className="glass-card flex items-center gap-3 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/30 font-poppins text-lg font-bold text-soft-blue">
                  {index + 1}
                </div>
                <img src={item.image} alt={item.name} className="h-14 w-14 rounded-2xl object-cover" />
                <div className="flex-1">
                  <p className="font-semibold text-slate-700">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.soldCount} porsi terjual</p>
                </div>
                {item.isSpecial ? <StatusBadge status="ready" /> : null}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard title="Insight Operasional" description="Ringkasan cepat untuk shift hari ini.">
          <div className="space-y-4">
            {[
              {
                title: "Minuman paling kuat",
                text: "Iced Latte Soft Blue masih menjadi minuman terlaris minggu ini.",
                icon: <Coffee className="h-5 w-5" />
              },
              {
                title: "Fokus restock",
                text: "Telur ayam, keju parmesan, dan kentang frozen perlu diprioritaskan.",
                icon: <AlertTriangle className="h-5 w-5" />
              },
              {
                title: "Shift aktif",
                text: `${activeStaff} staff aktif sudah cukup untuk jam ramai siang hingga malam.`,
                icon: <UsersRound className="h-5 w-5" />
              }
            ].map((item) => (
              <div key={item.title} className="glass-card p-4">
                <div className="mb-3 inline-flex rounded-2xl bg-white/30 p-3 text-soft-blue">{item.icon}</div>
                <h3 className="font-semibold text-slate-700">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
