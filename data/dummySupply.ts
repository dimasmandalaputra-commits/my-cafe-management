import { SupplyItem } from "@/types/supply";

export const dummySupply: SupplyItem[] = [
  {
    id: "supply-1",
    name: "Biji Kopi Arabica",
    unit: "kg",
    stock: 12,
    minStock: 8,
    pricePerUnit: 185000,
    supplier: "Kopi Nusantara",
    lastPurchased: "2026-04-10",
    purchaseHistory: [
      { id: "pur-1", quantity: 5, unitCost: 182000, date: "2026-04-10", note: "Restock mingguan" },
      { id: "pur-2", quantity: 6, unitCost: 180000, date: "2026-04-03", note: "Beli stok promo" }
    ]
  },
  {
    id: "supply-2",
    name: "Susu Fresh",
    unit: "liter",
    stock: 18,
    minStock: 10,
    pricePerUnit: 22000,
    supplier: "Dairy Lestari",
    lastPurchased: "2026-04-11",
    purchaseHistory: [{ id: "pur-3", quantity: 12, unitCost: 22000, date: "2026-04-11", note: "Kirim pagi" }]
  },
  {
    id: "supply-3",
    name: "Matcha Powder",
    unit: "pack",
    stock: 6,
    minStock: 5,
    pricePerUnit: 95000,
    supplier: "Green Leaf",
    lastPurchased: "2026-04-09",
    purchaseHistory: [{ id: "pur-4", quantity: 4, unitCost: 92000, date: "2026-04-09", note: "Restock premium" }]
  },
  {
    id: "supply-4",
    name: "Kentang Frozen",
    unit: "kg",
    stock: 4,
    minStock: 7,
    pricePerUnit: 35000,
    supplier: "Frozen Mart",
    lastPurchased: "2026-04-08",
    purchaseHistory: [{ id: "pur-5", quantity: 10, unitCost: 34000, date: "2026-04-08", note: "Kebutuhan snack" }]
  },
  {
    id: "supply-5",
    name: "Keju Parmesan",
    unit: "pack",
    stock: 3,
    minStock: 4,
    pricePerUnit: 78000,
    supplier: "Cheese Hub",
    lastPurchased: "2026-04-07",
    purchaseHistory: [{ id: "pur-6", quantity: 3, unitCost: 76000, date: "2026-04-07", note: "Import batch kecil" }]
  },
  {
    id: "supply-6",
    name: "Berry Syrup",
    unit: "botol",
    stock: 7,
    minStock: 4,
    pricePerUnit: 48000,
    supplier: "Sweet Source",
    lastPurchased: "2026-04-05",
    purchaseHistory: [{ id: "pur-7", quantity: 5, unitCost: 47000, date: "2026-04-05", note: "Untuk menu seasonal" }]
  },
  {
    id: "supply-7",
    name: "Tepung Premium",
    unit: "kg",
    stock: 11,
    minStock: 6,
    pricePerUnit: 16000,
    supplier: "Pangan Mulia",
    lastPurchased: "2026-04-04",
    purchaseHistory: [{ id: "pur-8", quantity: 8, unitCost: 15000, date: "2026-04-04", note: "Produksi dessert" }]
  },
  {
    id: "supply-8",
    name: "Telur Ayam",
    unit: "tray",
    stock: 2,
    minStock: 4,
    pricePerUnit: 52000,
    supplier: "Farm Fresh",
    lastPurchased: "2026-04-06",
    purchaseHistory: [{ id: "pur-9", quantity: 4, unitCost: 51000, date: "2026-04-06", note: "Stok mingguan" }]
  }
];
