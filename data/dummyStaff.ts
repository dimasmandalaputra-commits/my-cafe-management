import {
  AttendanceRecord,
  BonusRecord,
  LeaveRequest,
  PayrollRecord,
  RecruitmentCandidate,
  Staff
} from "@/types/staff";

export const dummyStaff: Staff[] = [
  {
    id: "staff-1",
    name: "Dina Pratiwi",
    role: "Kasir",
    phone: "081234567801",
    email: "dina@cafesoft.id",
    salary: 3800000,
    status: "active",
    joinDate: "2024-02-12",
    avatar: "https://placehold.co/400x400/F5F0E8/7BA8C7?text=Dina"
  },
  {
    id: "staff-2",
    name: "Rizki Akbar",
    role: "Kasir",
    phone: "081234567802",
    email: "rizki@cafesoft.id",
    salary: 3900000,
    status: "active",
    joinDate: "2024-05-22",
    avatar: "https://placehold.co/400x400/E8E8E8/7BA8C7?text=Rizki"
  },
  {
    id: "staff-3",
    name: "Maya Anindita",
    role: "Barista",
    phone: "081234567803",
    email: "maya@cafesoft.id",
    salary: 4200000,
    status: "active",
    joinDate: "2023-11-01",
    avatar: "https://placehold.co/400x400/F5F0E8/A8C7A8?text=Maya"
  },
  {
    id: "staff-4",
    name: "Fikri Ramadhan",
    role: "Barista",
    phone: "081234567804",
    email: "fikri@cafesoft.id",
    salary: 4150000,
    status: "on-leave",
    joinDate: "2024-01-10",
    avatar: "https://placehold.co/400x400/F5F0E8/C9B6E5?text=Fikri"
  },
  {
    id: "staff-5",
    name: "Putri Amelia",
    role: "Pramusaji",
    phone: "081234567805",
    email: "putri@cafesoft.id",
    salary: 3600000,
    status: "active",
    joinDate: "2024-03-15",
    avatar: "https://placehold.co/400x400/E8E8E8/7BA8C7?text=Putri"
  },
  {
    id: "staff-6",
    name: "Yoga Pratama",
    role: "Pramusaji",
    phone: "081234567806",
    email: "yoga@cafesoft.id",
    salary: 3550000,
    status: "active",
    joinDate: "2024-07-03",
    avatar: "https://placehold.co/400x400/F5F0E8/A8C7A8?text=Yoga"
  },
  {
    id: "staff-7",
    name: "Chef Aurel",
    role: "Chef",
    phone: "081234567807",
    email: "aurel@cafesoft.id",
    salary: 6200000,
    status: "active",
    joinDate: "2023-06-18",
    avatar: "https://placehold.co/400x400/F5F0E8/C9B6E5?text=Aurel"
  },
  {
    id: "staff-8",
    name: "Chef Bagas",
    role: "Chef",
    phone: "081234567808",
    email: "bagas@cafesoft.id",
    salary: 6000000,
    status: "inactive",
    joinDate: "2022-09-12",
    avatar: "https://placehold.co/400x400/E8E8E8/7BA8C7?text=Bagas"
  },
  {
    id: "staff-9",
    name: "Nadia Kencana",
    role: "Manajer",
    phone: "081234567809",
    email: "nadia@cafesoft.id",
    salary: 8500000,
    status: "active",
    joinDate: "2022-01-08",
    avatar: "https://placehold.co/400x400/F5F0E8/A8C7A8?text=Nadia"
  },
  {
    id: "staff-10",
    name: "Tio Mahendra",
    role: "Barista",
    phone: "081234567810",
    email: "tio@cafesoft.id",
    salary: 4100000,
    status: "active",
    joinDate: "2025-01-20",
    avatar: "https://placehold.co/400x400/F5F0E8/C9B6E5?text=Tio"
  }
];

export const dummyAttendance: AttendanceRecord[] = [
  { id: "att-1", staffId: "staff-1", date: "2026-04-11", checkIn: "08:00", checkOut: "16:02", status: "Hadir" },
  { id: "att-2", staffId: "staff-2", date: "2026-04-11", checkIn: "08:05", checkOut: "16:10", status: "Terlambat" },
  { id: "att-3", staffId: "staff-3", date: "2026-04-11", checkIn: "07:55", checkOut: "16:05", status: "Hadir" },
  { id: "att-4", staffId: "staff-5", date: "2026-04-11", checkIn: "08:00", checkOut: "16:00", status: "Hadir" },
  { id: "att-5", staffId: "staff-6", date: "2026-04-11", checkIn: "08:01", checkOut: "16:03", status: "Hadir" },
  { id: "att-6", staffId: "staff-7", date: "2026-04-11", checkIn: "07:45", checkOut: "17:00", status: "Hadir" },
  { id: "att-7", staffId: "staff-9", date: "2026-04-11", checkIn: "07:50", checkOut: "17:15", status: "Hadir" },
  { id: "att-8", staffId: "staff-10", date: "2026-04-11", checkIn: "08:08", checkOut: "16:05", status: "Terlambat" },
  { id: "att-9", staffId: "staff-4", date: "2026-04-10", checkIn: "-", checkOut: "-", status: "Izin" },
  { id: "att-10", staffId: "staff-8", date: "2026-04-10", checkIn: "-", checkOut: "-", status: "Alfa" }
];

export const dummyLeaves: LeaveRequest[] = [
  {
    id: "leave-1",
    staffId: "staff-4",
    reason: "Keperluan keluarga",
    startDate: "2026-04-10",
    endDate: "2026-04-13",
    status: "Disetujui"
  },
  {
    id: "leave-2",
    staffId: "staff-6",
    reason: "Acara wisuda",
    startDate: "2026-04-18",
    endDate: "2026-04-19",
    status: "Pending"
  },
  {
    id: "leave-3",
    staffId: "staff-1",
    reason: "Kontrol kesehatan",
    startDate: "2026-04-24",
    endDate: "2026-04-24",
    status: "Disetujui"
  },
  {
    id: "leave-4",
    staffId: "staff-8",
    reason: "Alasan tidak jelas",
    startDate: "2026-04-01",
    endDate: "2026-04-02",
    status: "Ditolak"
  }
];

export const dummyPayroll: PayrollRecord[] = [
  { id: "pay-1", staffId: "staff-1", month: "2026-04", baseSalary: 3800000, bonus: 250000, deductions: 0, paid: true },
  { id: "pay-2", staffId: "staff-3", month: "2026-04", baseSalary: 4200000, bonus: 400000, deductions: 50000, paid: false },
  { id: "pay-3", staffId: "staff-5", month: "2026-04", baseSalary: 3600000, bonus: 150000, deductions: 0, paid: true },
  { id: "pay-4", staffId: "staff-7", month: "2026-04", baseSalary: 6200000, bonus: 500000, deductions: 0, paid: false },
  { id: "pay-5", staffId: "staff-9", month: "2026-04", baseSalary: 8500000, bonus: 850000, deductions: 0, paid: true },
  { id: "pay-6", staffId: "staff-10", month: "2026-04", baseSalary: 4100000, bonus: 200000, deductions: 25000, paid: true }
];

export const dummyRecruitments: RecruitmentCandidate[] = [
  { id: "rec-1", name: "Gita Prananda", role: "Barista", stage: "Screening", date: "2026-04-09" },
  { id: "rec-2", name: "Arman Syah", role: "Pramusaji", stage: "Interview", date: "2026-04-10" },
  { id: "rec-3", name: "Salsa Wulandari", role: "Kasir", stage: "Trial", date: "2026-04-11" },
  { id: "rec-4", name: "Kevin Putra", role: "Chef", stage: "Accepted", date: "2026-04-05" }
];

export const dummyBonuses: BonusRecord[] = [
  { id: "bonus-1", staffId: "staff-1", month: "2026-04", amount: 250000, reason: "Pelayanan terbaik minggu ini" },
  { id: "bonus-2", staffId: "staff-3", month: "2026-04", amount: 400000, reason: "Penjualan minuman tertinggi" },
  { id: "bonus-3", staffId: "staff-7", month: "2026-04", amount: 500000, reason: "Konsistensi kualitas dapur" },
  { id: "bonus-4", staffId: "staff-9", month: "2026-04", amount: 850000, reason: "Target omzet bulanan tercapai" },
  { id: "bonus-5", staffId: "staff-10", month: "2026-04", amount: 200000, reason: "Feedback pelanggan sangat baik" }
];
