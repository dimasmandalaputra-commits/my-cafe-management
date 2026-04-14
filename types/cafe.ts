export interface CustomerReview {
  id: string;
  customerName: string;
  staffName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ManagerReview {
  id: string;
  staffId: string;
  staffName: string;
  performance: number;
  discipline: number;
  note: string;
  date: string;
}

export interface CafeDocument {
  id: string;
  name: string;
  type: "NIB" | "NPWP" | "Izin Usaha";
  fileUrl: string;
}

export interface CafeProfile {
  name: string;
  address: string;
  phone: string;
  email: string;
  operationalHours: string;
  logo: string;
  documents: CafeDocument[];
}
