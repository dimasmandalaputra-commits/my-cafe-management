"use client";

import { NumericFormat } from "react-number-format";

interface CurrencyInputProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  error?: string;
  placeholder?: string;
}

export function CurrencyInput({
  label,
  value,
  onChange,
  error,
  placeholder = "0"
}: CurrencyInputProps) {
  return (
    <label className="block space-y-2">
      {label ? <span className="text-sm font-medium text-slate-200">{label}</span> : null}
      <NumericFormat
        value={value}
        thousandSeparator="."
        decimalSeparator=","
        prefix="Rp "
        allowNegative={false}
        className="glass-input"
        placeholder={placeholder}
        onValueChange={(values) => onChange(values.floatValue ?? 0)}
      />
      {error ? <span className="text-xs text-rose-500">{error}</span> : null}
    </label>
  );
}
