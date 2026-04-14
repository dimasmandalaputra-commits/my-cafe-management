export type OrderStatus = "waiting" | "cooking" | "ready" | "served" | "paid";

export interface OrderItem {
  menuId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  tableNumber: string;
  items: OrderItem[];
  status: OrderStatus;
  orderTime: string;
  notes: string;
  total: number;
  cashier: string;
  paymentMethod: "Cash" | "QRIS" | "Debit";
}
