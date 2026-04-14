"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary: "border border-soft-blue/35 bg-soft-blue/80 text-espresso hover:bg-[#d7b085]",
  secondary: "border border-pastel-green/35 bg-pastel-green/65 text-espresso hover:bg-pastel-green/80",
  ghost: "border border-[#ceb79e]/35 bg-[rgba(255,251,246,0.7)] text-slate-700 hover:bg-[rgba(255,255,255,0.92)]",
  danger: "border border-lavender/35 bg-lavender/20 text-[#7f5648] hover:bg-lavender/30"
};

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className = "", variant = "primary", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`glass-button inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium ${variantClasses[variant]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
        {...props}
      />
    );
  }
);

GlassButton.displayName = "GlassButton";
