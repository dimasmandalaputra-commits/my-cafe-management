import { AssetItem } from "@/types/asset";

export const dummyAssets: AssetItem[] = [
  {
    id: "asset-1",
    name: "Mesin Espresso",
    category: "Peralatan Bar",
    condition: "Baik",
    purchaseDate: "2024-01-12",
    maintenanceDate: "2026-05-12",
    location: "Bar Utama",
    image: "https://placehold.co/600x400/F5F0E8/7BA8C7?text=Espresso+Machine",
    notes: "Servis rutin tiap 3 bulan"
  },
  {
    id: "asset-2",
    name: "Oven Dessert",
    category: "Dapur",
    condition: "Perbaikan",
    purchaseDate: "2023-08-20",
    maintenanceDate: "2026-04-20",
    location: "Kitchen",
    image: "https://placehold.co/600x400/F5F0E8/A8C7A8?text=Oven",
    notes: "Elemen panas sedang diganti"
  },
  {
    id: "asset-3",
    name: "POS Tablet",
    category: "Operasional",
    condition: "Baik",
    purchaseDate: "2025-03-11",
    maintenanceDate: "2026-06-01",
    location: "Kasir",
    image: "https://placehold.co/600x400/F5F0E8/C9B6E5?text=POS+Tablet",
    notes: "Update software bulanan"
  },
  {
    id: "asset-4",
    name: "Kulkas Display",
    category: "Display",
    condition: "Rusak",
    purchaseDate: "2022-11-02",
    maintenanceDate: "2026-04-15",
    location: "Area Dessert",
    image: "https://placehold.co/600x400/E8E8E8/7BA8C7?text=Display+Fridge",
    notes: "Pending penggantian kompresor"
  },
  {
    id: "asset-5",
    name: "AC Ruang Depan",
    category: "Fasilitas",
    condition: "Baik",
    purchaseDate: "2024-09-14",
    maintenanceDate: "2026-05-30",
    location: "Dining Hall",
    image: "https://placehold.co/600x400/F5F0E8/A8C7A8?text=AC+Dining",
    notes: "Filter dibersihkan setiap bulan"
  }
];
