"use client";

import { useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Plus } from "lucide-react";
import { StaffForm } from "@/components/forms/StaffForm";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassModal } from "@/components/ui/GlassModal";
import { GlassTable } from "@/components/ui/GlassTable";
import { SearchBar } from "@/components/ui/SearchBar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StaffTable } from "@/components/tables/StaffTable";
import {
  dummyAttendance,
  dummyBonuses,
  dummyLeaves,
  dummyPayroll,
  dummyRecruitments,
  dummyStaff
} from "@/data/dummyStaff";
import { useDebounce } from "@/hooks/useDebounce";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatCurrency } from "@/lib/formatCurrency";
import { formatDate } from "@/lib/formatDate";
import { storageKeys } from "@/lib/storageKeys";
import { StaffFormValues } from "@/lib/validations";
import { AttendanceRecord, BonusRecord, LeaveRequest, PayrollRecord, RecruitmentCandidate, Staff } from "@/types/staff";

const tabs = ["data", "absensi", "cuti", "penggajian", "rekrutmen", "bonus"] as const;
type StaffTab = (typeof tabs)[number];

export default function StaffPage() {
  const staffState = useLocalStorage(storageKeys.staff, dummyStaff);
  const attendanceState = useLocalStorage(storageKeys.attendance, dummyAttendance);
  const leaveState = useLocalStorage(storageKeys.leaves, dummyLeaves);
  const payrollState = useLocalStorage(storageKeys.payroll, dummyPayroll);
  const recruitmentState = useLocalStorage(storageKeys.recruitments, dummyRecruitments);
  const bonusState = useLocalStorage(storageKeys.bonuses, dummyBonuses);

  const [activeTab, setActiveTab] = useState<StaffTab>("data");
  const [search, setSearch] = useState("");
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Staff | null>(null);
  const debouncedSearch = useDebounce(search, 250);

  const payrollColumns = useMemo<ColumnDef<(PayrollRecord & { staffName: string })>[]>(
    () => [
      { accessorKey: "staffName", header: "Staff" },
      { accessorKey: "month", header: "Periode" },
      { accessorKey: "baseSalary", header: "Gaji Pokok", cell: ({ row }) => formatCurrency(row.original.baseSalary) },
      { accessorKey: "bonus", header: "Bonus", cell: ({ row }) => formatCurrency(row.original.bonus) },
      {
        id: "net",
        header: "Take Home Pay",
        cell: ({ row }) => formatCurrency(row.original.baseSalary + row.original.bonus - row.original.deductions)
      },
      {
        accessorKey: "paid",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.paid ? "paid" : "waiting"} />
      }
    ],
    []
  );

  if (
    !staffState.isLoaded ||
    !attendanceState.isLoaded ||
    !leaveState.isLoaded ||
    !payrollState.isLoaded ||
    !recruitmentState.isLoaded ||
    !bonusState.isLoaded
  ) {
    return <GlassCard title="Memuat Staff">Menyiapkan data staff...</GlassCard>;
  }

  const staff = staffState.value;
  const filteredStaff = staff.filter((item) =>
    [item.name, item.role, item.email].join(" ").toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const payrollData = payrollState.value.map((record) => {
    const member = staff.find((item) => item.id === record.staffId);
    return {
      ...record,
      staffName: member?.name ?? "Staff"
    };
  });

  const handleSubmit = (values: StaffFormValues) => {
    if (editingStaff) {
      staffState.setValue((current) =>
        current.map((item) => (item.id === editingStaff.id ? { ...item, ...values } : item))
      );
    } else {
      staffState.setValue((current) => [{ id: `staff-${Date.now()}`, ...values }, ...current]);
    }
    setOpenModal(false);
    setEditingStaff(null);
  };

  const attendanceSummary = attendanceState.value.reduce<Record<string, number>>((accumulator, item) => {
    accumulator[item.status] = (accumulator[item.status] ?? 0) + 1;
    return accumulator;
  }, {});

  return (
    <div className="space-y-6">
      <GlassCard title="Manajemen Staff" description="Kelola data staff, absensi, cuti, payroll, rekrutmen, dan bonus bulanan.">
        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <GlassButton
              key={tab}
              variant={activeTab === tab ? "primary" : "ghost"}
              onClick={() => setActiveTab(tab)}
              className="capitalize"
            >
              {tab}
            </GlassButton>
          ))}
        </div>
      </GlassCard>

      {activeTab === "data" ? (
        <GlassCard
          title="Data Staff"
          description="CRUD staff lengkap dengan foto, posisi, status, dan gaji."
          action={
            <GlassButton
              onClick={() => {
                setEditingStaff(null);
                setOpenModal(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Tambah Staff
            </GlassButton>
          }
        >
          <div className="mb-5">
            <SearchBar value={search} onChange={setSearch} placeholder="Cari staff, posisi, atau email..." />
          </div>
          <StaffTable
            data={filteredStaff}
            onEdit={(member) => {
              setEditingStaff(member);
              setOpenModal(true);
            }}
            onDelete={(member) => setDeleteTarget(member)}
          />
        </GlassCard>
      ) : null}

      {activeTab === "absensi" ? (
        <div className="grid gap-4 xl:grid-cols-[1.1fr,0.9fr]">
          <GlassCard
            title="Ringkasan Absensi"
            description="Snapshot kehadiran staff terbaru."
            action={
              <Link
                href="/staff/attendance"
                className="glass-button inline-flex items-center justify-center gap-2 bg-pastel-green/60 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-pastel-green/70"
              >
                Buka Halaman Absensi
              </Link>
            }
          >
            <div className="grid gap-4 md:grid-cols-4">
              {["Hadir", "Terlambat", "Izin", "Alfa"].map((status) => (
                <div key={status} className="glass-card p-4">
                  <p className="text-sm text-slate-500">{status}</p>
                  <p className="mt-2 font-poppins text-2xl font-bold text-slate-800">{attendanceSummary[status] ?? 0}</p>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard title="Catatan Absensi Terbaru">
            <div className="space-y-3">
              {attendanceState.value.slice(0, 8).map((record) => {
                const member = staff.find((item) => item.id === record.staffId);
                return (
                  <div key={record.id} className="glass-card flex items-center justify-between p-4">
                    <div>
                      <p className="font-medium text-slate-700">{member?.name ?? "Staff"}</p>
                      <p className="text-sm text-slate-500">
                        {record.date} | {record.checkIn} - {record.checkOut}
                      </p>
                    </div>
                    <StatusBadge status={record.status} />
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      ) : null}

      {activeTab === "cuti" ? (
        <GlassCard title="Cuti Staff" description="Permintaan cuti yang masuk dan status persetujuannya.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {leaveState.value.map((leave) => {
              const member = staff.find((item) => item.id === leave.staffId);
              return (
                <div key={leave.id} className="glass-card p-4">
                  <p className="font-semibold text-slate-700">{member?.name ?? "Staff"}</p>
                  <p className="mt-1 text-sm text-slate-500">{leave.reason}</p>
                  <p className="mt-3 text-sm text-slate-500">
                    {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                  </p>
                  <div className="mt-3">
                    <StatusBadge status={leave.status} />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      ) : null}

      {activeTab === "penggajian" ? (
        <GlassCard title="Penggajian" description="Take home pay staff setiap periode.">
          <GlassTable data={payrollData} columns={payrollColumns} pageSize={5} />
        </GlassCard>
      ) : null}

      {activeTab === "rekrutmen" ? (
        <GlassCard title="Rekrutmen" description="Kandidat yang sedang diproses untuk posisi operasional cafe.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {recruitmentState.value.map((candidate: RecruitmentCandidate) => (
              <div key={candidate.id} className="glass-card p-4">
                <p className="font-semibold text-slate-700">{candidate.name}</p>
                <p className="mt-1 text-sm text-slate-500">{candidate.role}</p>
                <p className="mt-3 text-sm text-slate-500">Tahap: {candidate.stage}</p>
                <p className="mt-1 text-xs text-slate-400">{formatDate(candidate.date)}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      ) : null}

      {activeTab === "bonus" ? (
        <GlassCard title="Bonus Bulanan" description="Apresiasi performa berdasarkan target dan feedback pelanggan.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {bonusState.value.map((bonus: BonusRecord) => {
              const member = staff.find((item) => item.id === bonus.staffId);
              return (
                <div key={bonus.id} className="glass-card p-4">
                  <p className="font-semibold text-slate-700">{member?.name ?? "Staff"}</p>
                  <p className="mt-1 text-sm text-slate-500">{bonus.month}</p>
                  <p className="mt-3 font-poppins text-2xl font-bold text-soft-blue">{formatCurrency(bonus.amount)}</p>
                  <p className="mt-2 text-sm text-slate-500">{bonus.reason}</p>
                </div>
              );
            })}
          </div>
        </GlassCard>
      ) : null}

      <GlassModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingStaff(null);
        }}
        title={editingStaff ? "Edit Staff" : "Tambah Staff Baru"}
        description="Data staff akan langsung tersimpan di localStorage."
      >
        <StaffForm
          initialValues={
            editingStaff
              ? {
                  name: editingStaff.name,
                  role: editingStaff.role,
                  phone: editingStaff.phone,
                  email: editingStaff.email,
                  salary: editingStaff.salary,
                  status: editingStaff.status,
                  joinDate: editingStaff.joinDate,
                  avatar: editingStaff.avatar
                }
              : undefined
          }
          onSubmit={handleSubmit}
          onCancel={() => {
            setOpenModal(false);
            setEditingStaff(null);
          }}
        />
      </GlassModal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => staffState.setValue((current) => current.filter((item) => item.id !== deleteTarget?.id))}
        title="Hapus Staff"
        description={`Data ${deleteTarget?.name ?? ""} akan dihapus dari daftar staff.`}
      />
    </div>
  );
}
