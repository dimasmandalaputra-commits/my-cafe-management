"use client";

import { forwardRef, InputHTMLAttributes } from "react";

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ label, error, hint, className = "", ...props }, ref) => {
    return (
      <label className="block space-y-2">
        {label ? <span className="text-sm font-medium text-slate-200">{label}</span> : null}
        <input ref={ref} className={`glass-input ${className}`} {...props} />
        {error ? <span className="text-xs text-rose-500">{error}</span> : null}
        {!error && hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </label>
    );
  }
);

GlassInput.displayName = "GlassInput";
