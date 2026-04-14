"use client";

import {
  Archive,
  ClipboardList,
  Coffee,
  Home,
  PackageSearch,
  Settings,
  Star,
  UserRound,
  WalletCards,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlassButton } from "@/components/ui/GlassButton";

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/menu", label: "Menu", icon: Coffee },
  { href: "/orders", label: "Pesanan", icon: ClipboardList },
  { href: "/supply", label: "Supply", icon: PackageSearch },
  { href: "/assets", label: "Aset", icon: Archive },
  { href: "/staff", label: "Staff", icon: UserRound },
  { href: "/reviews", label: "Penilaian", icon: Star },
  { href: "/reports", label: "Laporan", icon: WalletCards },
  { href: "/settings", label: "Settings", icon: Settings }
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-[rgba(73,56,42,0.16)] backdrop-blur-sm transition-opacity lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
      />
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-80 p-4 transition-transform duration-200 lg:sticky lg:z-20 lg:block lg:w-full lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="glass-card flex h-full flex-col p-5">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">My Cafe</p>
              <h2 className="font-poppins text-2xl font-bold text-slate-50">Management</h2>
            </div>
            <GlassButton variant="ghost" className="h-11 w-11 rounded-full p-0 lg:hidden" onClick={onClose}>
              <X className="h-5 w-5" />
            </GlassButton>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`glass-button flex items-center gap-3 px-4 py-3 text-sm font-medium ${active ? "bg-soft-blue/75 text-espresso" : "bg-white/30 text-slate-700 hover:bg-white/40"}`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/10 bg-white/25 p-4">
            <p className="text-sm font-semibold text-slate-800">Frontend Mode</p>
            <p className="mt-2 text-sm text-slate-400">
              Semua data menggunakan dummy data dan localStorage untuk simulasi operasional cafe.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
