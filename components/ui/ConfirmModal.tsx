"use client";

import { GlassButton } from "@/components/ui/GlassButton";
import { GlassModal } from "@/components/ui/GlassModal";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description
}: ConfirmModalProps) {
  return (
    <GlassModal open={open} onClose={onClose} title={title} description={description}>
      <div className="flex flex-wrap justify-end gap-3">
        <GlassButton variant="ghost" onClick={onClose}>
          Batal
        </GlassButton>
        <GlassButton
          variant="danger"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          Konfirmasi
        </GlassButton>
      </div>
    </GlassModal>
  );
}
