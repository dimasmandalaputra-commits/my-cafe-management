"use client";

import Flatpickr from "react-flatpickr";
import { Indonesian } from "flatpickr/dist/l10n/id.js";

interface DatePickerProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function DatePicker({ label, value, onChange, error }: DatePickerProps) {
  return (
    <label className="block space-y-2">
      {label ? <span className="text-sm font-medium text-slate-700">{label}</span> : null}
      <Flatpickr
        value={value}
        options={{
          locale: Indonesian,
          dateFormat: "Y-m-d"
        }}
        onChange={(selectedDates) => onChange(selectedDates[0]?.toISOString().split("T")[0] ?? "")}
        className="glass-input"
      />
      {error ? <span className="text-xs text-rose-500">{error}</span> : null}
    </label>
  );
}
