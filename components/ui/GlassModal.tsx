"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";

interface GlassModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}

export function GlassModal({ open, onClose, title, description, children }: GlassModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(73,56,42,0.18)] p-4 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="glass-card relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-poppins text-xl font-semibold text-slate-800">{title}</h2>
            {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
          </div>
          <GlassButton variant="ghost" className="h-11 w-11 rounded-full p-0" onClick={onClose}>
            <X className="h-5 w-5" />
          </GlassButton>
        </div>
        {children}
      </div>
    </div>
  );
}
