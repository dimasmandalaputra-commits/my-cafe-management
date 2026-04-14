"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Cari data..."
}: SearchBarProps) {
  return (
    <label className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
      <Search className="h-4 w-4 text-slate-500" />
      <input
        className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-500"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
