"use client";

import { useState } from "react";
import { DatePicker } from "@/components/ui/DatePicker";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { dummyAttendance, dummyStaff } from "@/data/dummyStaff";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { storageKeys } from "@/lib/storageKeys";

const statusOptions = ["Hadir", "Terlambat", "Izin", "Alfa"] as const;

export default function AttendancePage() {
  const staffState = useLocalStorage(storageKeys.staff, dummyStaff);
  const attendanceState = useLocalStorage(storageKeys.attendance, dummyAttendance);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  if (!staffState.isLoaded || !attendanceState.isLoaded) {
    return <GlassCard title="Memuat Absensi">Menyiapkan data absensi...</GlassCard>;
  }

  const activeStaff = staffState.value.filter((item) => item.status === "active");

  const setAttendance = (staffId: string, status: (typeof statusOptions)[number]) => {
    attendanceState.setValue((current) => {
      const existing = current.find((record) => record.staffId === staffId && record.date === selectedDate);
      if (existing) {
        return current.map((record) =>
          record.id === existing.id
            ? {
                ...record,
                status,
                checkIn: status === "Hadir" || status === "Terlambat" ? "08:00" : "-",
                checkOut: status === "Hadir" || status === "Terlambat" ? "16:00" : "-"
              }
            : record
        );
      }
      return [
        {
          id: `att-${Date.now()}-${staffId}`,
          staffId,
          date: selectedDate,
          checkIn: status === "Hadir" || status === "Terlambat" ? "08:00" : "-",
          checkOut: status === "Hadir" || status === "Terlambat" ? "16:00" : "-",
          status
        },
        ...current
      ];
    });
  };

  return (
    <div className="space-y-6">
      <GlassCard title="Absensi Staff" description="Tandai kehadiran harian staff aktif dengan cepat.">
        <div className="max-w-sm">
          <DatePicker label="Tanggal Absensi" value={selectedDate} onChange={setSelectedDate} />
        </div>
      </GlassCard>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {activeStaff.map((member) => {
          const record = attendanceState.value.find(
            (item) => item.staffId === member.id && item.date === selectedDate
          );
          return (
            <GlassCard key={member.id}>
              <div className="flex items-center gap-3">
                <img src={member.avatar} alt={member.name} className="h-16 w-16 rounded-2xl object-cover" />
                <div>
                  <p className="font-semibold text-slate-700">{member.name}</p>
                  <p className="text-sm text-slate-500">{member.role}</p>
                </div>
              </div>
              <div className="mt-4">
                <StatusBadge status={record?.status ?? "waiting"} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {statusOptions.map((status) => (
                  <GlassButton key={status} variant="ghost" className="px-3 py-2" onClick={() => setAttendance(member.id, status)}>
                    {status}
                  </GlassButton>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
