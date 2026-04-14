export type StaffRole = "Kasir" | "Barista" | "Pramusaji" | "Chef" | "Manajer";
export type StaffStatus = "active" | "inactive" | "on-leave";

export interface Staff {
  id: string;
  name: string;
  role: StaffRole;
  phone: string;
  email: string;
  salary: number;
  status: StaffStatus;
  joinDate: string;
  avatar: string;
}

export interface AttendanceRecord {
  id: string;
  staffId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "Hadir" | "Izin" | "Alfa" | "Terlambat";
}

export interface LeaveRequest {
  id: string;
  staffId: string;
  reason: string;
  startDate: string;
  endDate: string;
  status: "Pending" | "Disetujui" | "Ditolak";
}

export interface PayrollRecord {
  id: string;
  staffId: string;
  month: string;
  baseSalary: number;
  bonus: number;
  deductions: number;
  paid: boolean;
}

export interface RecruitmentCandidate {
  id: string;
  name: string;
  role: StaffRole;
  stage: "Screening" | "Interview" | "Trial" | "Accepted";
  date: string;
}

export interface BonusRecord {
  id: string;
  staffId: string;
  month: string;
  amount: number;
  reason: string;
}
