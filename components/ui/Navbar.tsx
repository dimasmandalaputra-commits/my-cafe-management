"use client";

import { Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";

const pageTitleMap: Record<string, string> = {
  "/": "Dashboard",
  "/menu": "Manajemen Menu",
  "/orders": "Pesanan",
  "/supply": "Persediaan",
  "/assets": "Aset Cafe",
  "/staff": "Manajemen Staff",
  "/staff/attendance": "Absensi Staff",
  "/reviews": "Penilaian",
  "/reports": "Laporan",
  "/settings": "Pengaturan"
};

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const pathname = usePathname();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("id-ID", {
          weekday: "long",
          hour: "2-digit",
          minute: "2-digit",
          day: "2-digit",
          month: "long"
        }).format(new Date())
      );
    update();
    const timer = window.setInterval(update, 1000 * 60);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <GlassCard className="sticky top-4 z-30 px-4 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-2xl p-0 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Cafe Control Center</p>
            <h1 className="font-poppins text-xl font-semibold text-slate-50">
              {pageTitleMap[pathname] ?? "Dashboard"}
            </h1>
          </div>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-slate-400">
            <Search className="h-4 w-4" />
            Semua data tersimpan lokal
          </div>
          <div className="glass rounded-2xl px-4 py-3 text-right">
            <p className="text-xs text-slate-500">Waktu Operasional</p>
            <p className="text-sm font-medium text-slate-100">{time}</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
