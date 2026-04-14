"use client";

import { ChangeEvent, useState } from "react";
import Compressor from "compressorjs";
import { ImageUp } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";

interface UploadImageProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
}

export function UploadImage({ label, value, onChange, hint }: UploadImageProps) {
  const [loading, setLoading] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setLoading(true);
    new Compressor(file, {
      quality: 0.7,
      convertSize: 500000,
      success(result) {
        const reader = new FileReader();
        reader.onloadend = () => {
          onChange(String(reader.result));
          setLoading(false);
        };
        reader.readAsDataURL(result as Blob);
      },
      error() {
        const reader = new FileReader();
        reader.onloadend = () => {
          onChange(String(reader.result));
          setLoading(false);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  return (
    <div className="space-y-2">
      {label ? <p className="text-sm font-medium text-slate-200">{label}</p> : null}
      <div className="glass-card flex flex-col gap-4 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <label className="cursor-pointer">
            <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
            <GlassButton variant="ghost" className="px-4 py-3">
              <ImageUp className="h-4 w-4" />
              {loading ? "Memproses..." : "Unggah Gambar"}
            </GlassButton>
          </label>
          <p className="text-xs text-slate-500">{hint ?? "Gambar akan dikompresi otomatis dengan CompressorJS."}</p>
        </div>
        {value ? (
          <img src={value} alt="Preview" className="h-44 w-full rounded-2xl object-cover" />
        ) : (
          <div className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/30 text-sm text-slate-500">
            Preview gambar muncul di sini
          </div>
        )}
      </div>
    </div>
  );
}
