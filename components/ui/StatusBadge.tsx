interface StatusBadgeProps {
  status: string;
}

const statusMap: Record<string, string> = {
  waiting: "bg-lavender/18 text-[#8a5d4f]",
  cooking: "bg-soft-blue/18 text-[#8a6338]",
  ready: "bg-pastel-green/22 text-[#536a51]",
  served: "bg-[rgba(156,138,122,0.16)] text-[#6c5848]",
  paid: "bg-soft-blue/18 text-[#8a6338]",
  active: "bg-pastel-green/22 text-[#536a51]",
  inactive: "bg-[rgba(156,138,122,0.16)] text-[#6c5848]",
  "on-leave": "bg-lavender/18 text-[#8a5d4f]",
  Baik: "bg-pastel-green/22 text-[#536a51]",
  Rusak: "bg-lavender/18 text-[#8a5d4f]",
  Perbaikan: "bg-soft-blue/18 text-[#8a6338]",
  Pending: "bg-lavender/18 text-[#8a5d4f]",
  Disetujui: "bg-pastel-green/22 text-[#536a51]",
  Ditolak: "bg-[rgba(156,138,122,0.16)] text-[#6c5848]",
  Hadir: "bg-pastel-green/22 text-[#536a51]",
  Izin: "bg-soft-blue/18 text-[#8a6338]",
  Alfa: "bg-lavender/18 text-[#8a5d4f]",
  Terlambat: "bg-[rgba(156,138,122,0.16)] text-[#6c5848]"
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border border-white/10 px-3 py-1 text-xs font-semibold capitalize ${statusMap[status] ?? "bg-white/30 text-slate-600"}`}
    >
      {status.replace("-", " ")}
    </span>
  );
}
