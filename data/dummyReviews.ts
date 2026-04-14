import { CustomerReview, ManagerReview } from "@/types/cafe";

export const dummyCustomerReviews: CustomerReview[] = [
  { id: "cr-1", customerName: "Alya", staffName: "Maya Anindita", rating: 5, comment: "Barista sangat ramah dan minuman enak.", date: "2026-04-11" },
  { id: "cr-2", customerName: "Bima", staffName: "Putri Amelia", rating: 4, comment: "Pelayanan cepat dan sopan.", date: "2026-04-11" },
  { id: "cr-3", customerName: "Clara", staffName: "Dina Pratiwi", rating: 5, comment: "Kasir membantu menjelaskan promo dengan baik.", date: "2026-04-10" },
  { id: "cr-4", customerName: "Dewa", staffName: "Yoga Pratama", rating: 4, comment: "Makanan datang tepat waktu.", date: "2026-04-10" },
  { id: "cr-5", customerName: "Elsa", staffName: "Chef Aurel", rating: 5, comment: "Rasa menu konsisten dan plating cantik.", date: "2026-04-10" },
  { id: "cr-6", customerName: "Farah", staffName: "Maya Anindita", rating: 5, comment: "Matcha favorit saya ada rekomendasi topping juga.", date: "2026-04-09" },
  { id: "cr-7", customerName: "Gilang", staffName: "Putri Amelia", rating: 3, comment: "Pelayanan baik tapi sempat menunggu lama.", date: "2026-04-09" },
  { id: "cr-8", customerName: "Hani", staffName: "Rizki Akbar", rating: 4, comment: "Proses pembayaran cepat.", date: "2026-04-09" },
  { id: "cr-9", customerName: "Intan", staffName: "Yoga Pratama", rating: 5, comment: "Staff sigap membantu request tambahan.", date: "2026-04-08" },
  { id: "cr-10", customerName: "Johan", staffName: "Dina Pratiwi", rating: 4, comment: "Suasana nyaman dan pelayanan hangat.", date: "2026-04-08" }
];

export const dummyManagerReviews: ManagerReview[] = [
  { id: "mr-1", staffId: "staff-1", staffName: "Dina Pratiwi", performance: 9, discipline: 9, note: "Teliti dan akurat saat shift pagi.", date: "2026-04-11" },
  { id: "mr-2", staffId: "staff-3", staffName: "Maya Anindita", performance: 10, discipline: 9, note: "Penjualan menu signature meningkat.", date: "2026-04-10" },
  { id: "mr-3", staffId: "staff-5", staffName: "Putri Amelia", performance: 8, discipline: 8, note: "Koordinasi dengan kitchen cukup baik.", date: "2026-04-10" },
  { id: "mr-4", staffId: "staff-7", staffName: "Chef Aurel", performance: 9, discipline: 10, note: "Sangat konsisten menjaga kualitas makanan.", date: "2026-04-09" },
  { id: "mr-5", staffId: "staff-10", staffName: "Tio Mahendra", performance: 8, discipline: 9, note: "Cepat belajar dan feedback pelanggan positif.", date: "2026-04-08" }
];
