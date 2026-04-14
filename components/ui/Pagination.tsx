"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";

interface PaginationProps {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
}

export function Pagination({ pageIndex, pageCount, onPrevious, onNext }: PaginationProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <GlassButton variant="ghost" className="px-3 py-2" onClick={onPrevious} disabled={pageIndex === 0}>
        <ChevronLeft className="h-4 w-4" />
        Sebelumnya
      </GlassButton>
      <p className="text-sm text-slate-500">
        Halaman {pageIndex + 1} dari {Math.max(pageCount, 1)}
      </p>
      <GlassButton
        variant="ghost"
        className="px-3 py-2"
        onClick={onNext}
        disabled={pageIndex >= pageCount - 1}
      >
        Berikutnya
        <ChevronRight className="h-4 w-4" />
      </GlassButton>
    </div>
  );
}
