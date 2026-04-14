export interface PurchaseRecord {
  id: string;
  quantity: number;
  unitCost: number;
  date: string;
  note: string;
}

export interface SupplyItem {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  pricePerUnit: number;
  supplier: string;
  lastPurchased: string;
  purchaseHistory: PurchaseRecord[];
}
