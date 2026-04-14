import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  recaptcha: z.boolean().refine((value) => value, "Silakan centang simulasi ReCAPTCHA")
});

export const menuSchema = z.object({
  name: z.string().min(2, "Nama menu wajib diisi"),
  category: z.enum(["Makanan", "Minuman", "Snack", "Dessert"]),
  description: z.string().min(5, "Deskripsi minimal 5 karakter"),
  price: z.coerce.number().min(1000, "Harga minimal Rp1.000"),
  stock: z.coerce.number().min(0, "Stok tidak boleh minus"),
  discount: z.coerce.number().min(0).max(100),
  isSpecial: z.boolean(),
  image: z.string().min(1, "Gambar menu wajib diunggah")
});

export const staffSchema = z.object({
  name: z.string().min(2, "Nama staff wajib diisi"),
  role: z.enum(["Kasir", "Barista", "Pramusaji", "Chef", "Manajer"]),
  phone: z.string().min(8, "Nomor telepon tidak valid"),
  email: z.string().email("Email staff tidak valid"),
  salary: z.coerce.number().min(1000000, "Gaji terlalu kecil"),
  status: z.enum(["active", "inactive", "on-leave"]),
  joinDate: z.string().min(1, "Tanggal bergabung wajib diisi"),
  avatar: z.string().min(1, "Foto staff wajib diunggah")
});

export const supplySchema = z.object({
  name: z.string().min(2, "Nama bahan wajib diisi"),
  unit: z.string().min(1, "Satuan wajib diisi"),
  stock: z.coerce.number().min(0),
  minStock: z.coerce.number().min(0),
  pricePerUnit: z.coerce.number().min(0),
  supplier: z.string().min(2, "Supplier wajib diisi"),
  lastPurchased: z.string().min(1, "Tanggal pembelian wajib diisi")
});

export const purchaseSchema = z.object({
  quantity: z.coerce.number().min(1, "Jumlah minimal 1"),
  unitCost: z.coerce.number().min(1, "Harga minimal 1"),
  date: z.string().min(1, "Tanggal wajib diisi"),
  note: z.string().min(3, "Catatan minimal 3 karakter")
});

export const assetSchema = z.object({
  name: z.string().min(2),
  category: z.string().min(2),
  condition: z.enum(["Baik", "Rusak", "Perbaikan"]),
  purchaseDate: z.string().min(1),
  maintenanceDate: z.string().min(1),
  location: z.string().min(2),
  image: z.string().min(1),
  notes: z.string().min(3)
});

export const customerReviewSchema = z.object({
  customerName: z.string().min(2),
  staffName: z.string().min(2),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().min(5)
});

export const managerReviewSchema = z.object({
  staffId: z.string().min(1),
  staffName: z.string().min(1),
  performance: z.coerce.number().min(1).max(10),
  discipline: z.coerce.number().min(1).max(10),
  note: z.string().min(5)
});

export const settingsSchema = z.object({
  name: z.string().min(2),
  address: z.string().min(5),
  phone: z.string().min(8),
  email: z.string().email(),
  operationalHours: z.string().min(3),
  logo: z.string().min(1, "Logo cafe wajib diunggah")
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type MenuFormValues = z.infer<typeof menuSchema>;
export type StaffFormValues = z.infer<typeof staffSchema>;
export type SupplyFormValues = z.infer<typeof supplySchema>;
export type PurchaseFormValues = z.infer<typeof purchaseSchema>;
export type AssetFormValues = z.infer<typeof assetSchema>;
export type CustomerReviewFormValues = z.infer<typeof customerReviewSchema>;
export type ManagerReviewFormValues = z.infer<typeof managerReviewSchema>;
export type SettingsFormValues = z.infer<typeof settingsSchema>;
