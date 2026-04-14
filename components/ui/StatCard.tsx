import { ReactNode } from "react";
import { GlassCard } from "@/components/ui/GlassCard";

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  description: string;
}

export function StatCard({ title, value, icon, description }: StatCardProps) {
  return (
    <GlassCard className="overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 font-poppins text-2xl font-bold text-slate-800">{value}</h3>
          <p className="mt-2 text-sm text-slate-400">{description}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/30 p-3 text-soft-blue shadow-glass">{icon}</div>
      </div>
    </GlassCard>
  );
}
