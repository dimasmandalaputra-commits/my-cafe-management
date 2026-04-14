export type AssetCondition = "Baik" | "Rusak" | "Perbaikan";

export interface AssetItem {
  id: string;
  name: string;
  category: string;
  condition: AssetCondition;
  purchaseDate: string;
  maintenanceDate: string;
  location: string;
  image: string;
  notes: string;
}
