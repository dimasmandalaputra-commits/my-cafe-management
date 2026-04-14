import { Order } from "@/types/order";

export const dummyOrders: Order[] = [
  {
    id: "ord-1",
    customerName: "Alya",
    tableNumber: "A1",
    items: [
      { menuId: "menu-5", name: "Iced Latte Soft Blue", quantity: 2, price: 26000 },
      { menuId: "menu-10", name: "French Fries Truffle", quantity: 1, price: 23000 }
    ],
    status: "waiting",
    orderTime: "2026-04-11T08:10:00.000Z",
    notes: "Tanpa gula tambahan",
    total: 75000,
    cashier: "Dina",
    paymentMethod: "QRIS"
  },
  {
    id: "ord-2",
    customerName: "Bima",
    tableNumber: "A2",
    items: [{ menuId: "menu-1", name: "Nasi Goreng Nusantara", quantity: 1, price: 32000 }],
    status: "cooking",
    orderTime: "2026-04-11T08:25:00.000Z",
    notes: "Pedas sedang",
    total: 32000,
    cashier: "Rizki",
    paymentMethod: "Cash"
  },
  {
    id: "ord-3",
    customerName: "Clara",
    tableNumber: "B1",
    items: [
      { menuId: "menu-6", name: "Matcha Cloud", quantity: 1, price: 29000 },
      { menuId: "menu-13", name: "Cheesecake Lavender", quantity: 1, price: 30000 }
    ],
    status: "ready",
    orderTime: "2026-04-11T08:40:00.000Z",
    notes: "Sajikan bersamaan",
    total: 59000,
    cashier: "Dina",
    paymentMethod: "Debit"
  },
  {
    id: "ord-4",
    customerName: "Dewa",
    tableNumber: "B2",
    items: [{ menuId: "menu-3", name: "Chicken Katsu Bowl", quantity: 2, price: 39000 }],
    status: "served",
    orderTime: "2026-04-11T09:00:00.000Z",
    notes: "Tambah chili flakes",
    total: 78000,
    cashier: "Rizki",
    paymentMethod: "QRIS"
  },
  {
    id: "ord-5",
    customerName: "Elsa",
    tableNumber: "C1",
    items: [
      { menuId: "menu-8", name: "Es Kopi Aren", quantity: 1, price: 25000 },
      { menuId: "menu-9", name: "Croissant Butter", quantity: 2, price: 18000 }
    ],
    status: "paid",
    orderTime: "2026-04-11T09:10:00.000Z",
    notes: "",
    total: 61000,
    cashier: "Dina",
    paymentMethod: "Cash"
  },
  {
    id: "ord-6",
    customerName: "Farah",
    tableNumber: "C2",
    items: [
      { menuId: "menu-17", name: "Salmon Mentai Rice", quantity: 1, price: 52000 },
      { menuId: "menu-18", name: "Yuzu Mojito Mocktail", quantity: 1, price: 31000 }
    ],
    status: "waiting",
    orderTime: "2026-04-10T11:00:00.000Z",
    notes: "Es sedikit",
    total: 83000,
    cashier: "Rizki",
    paymentMethod: "Debit"
  },
  {
    id: "ord-7",
    customerName: "Gilang",
    tableNumber: "D1",
    items: [{ menuId: "menu-14", name: "Brownies Ice Cream", quantity: 2, price: 33000 }],
    status: "cooking",
    orderTime: "2026-04-10T11:20:00.000Z",
    notes: "",
    total: 66000,
    cashier: "Dina",
    paymentMethod: "QRIS"
  },
  {
    id: "ord-8",
    customerName: "Hani",
    tableNumber: "D2",
    items: [
      { menuId: "menu-2", name: "Pasta Creamy Mushroom", quantity: 1, price: 45000 },
      { menuId: "menu-7", name: "Berry Sparkling Tea", quantity: 1, price: 24000 }
    ],
    status: "ready",
    orderTime: "2026-04-10T12:00:00.000Z",
    notes: "Pasta al dente",
    total: 69000,
    cashier: "Rizki",
    paymentMethod: "Cash"
  },
  {
    id: "ord-9",
    customerName: "Intan",
    tableNumber: "E1",
    items: [{ menuId: "menu-15", name: "Panna Cotta Berry", quantity: 3, price: 27000 }],
    status: "served",
    orderTime: "2026-04-10T13:10:00.000Z",
    notes: "",
    total: 81000,
    cashier: "Dina",
    paymentMethod: "QRIS"
  },
  {
    id: "ord-10",
    customerName: "Johan",
    tableNumber: "E2",
    items: [{ menuId: "menu-4", name: "Sando Tuna Mayo", quantity: 2, price: 28000 }],
    status: "paid",
    orderTime: "2026-04-10T14:05:00.000Z",
    notes: "Tambahkan sambal",
    total: 56000,
    cashier: "Rizki",
    paymentMethod: "Debit"
  },
  {
    id: "ord-11",
    customerName: "Kania",
    tableNumber: "VIP-1",
    items: [
      { menuId: "menu-5", name: "Iced Latte Soft Blue", quantity: 1, price: 26000 },
      { menuId: "menu-13", name: "Cheesecake Lavender", quantity: 1, price: 30000 }
    ],
    status: "waiting",
    orderTime: "2026-04-09T10:10:00.000Z",
    notes: "Merayakan ulang tahun",
    total: 56000,
    cashier: "Dina",
    paymentMethod: "Cash"
  },
  {
    id: "ord-12",
    customerName: "Lukman",
    tableNumber: "A3",
    items: [{ menuId: "menu-11", name: "Chicken Popcorn", quantity: 2, price: 22000 }],
    status: "cooking",
    orderTime: "2026-04-09T11:35:00.000Z",
    notes: "Extra sauce",
    total: 44000,
    cashier: "Rizki",
    paymentMethod: "QRIS"
  },
  {
    id: "ord-13",
    customerName: "Mira",
    tableNumber: "B3",
    items: [
      { menuId: "menu-20", name: "Tiramisu Jar", quantity: 2, price: 29000 },
      { menuId: "menu-6", name: "Matcha Cloud", quantity: 1, price: 29000 }
    ],
    status: "ready",
    orderTime: "2026-04-09T12:15:00.000Z",
    notes: "",
    total: 87000,
    cashier: "Dina",
    paymentMethod: "Debit"
  },
  {
    id: "ord-14",
    customerName: "Nadia",
    tableNumber: "C3",
    items: [{ menuId: "menu-19", name: "Onigiri Smoked Beef", quantity: 3, price: 19000 }],
    status: "served",
    orderTime: "2026-04-09T15:40:00.000Z",
    notes: "Take away",
    total: 57000,
    cashier: "Rizki",
    paymentMethod: "Cash"
  },
  {
    id: "ord-15",
    customerName: "Oscar",
    tableNumber: "VIP-2",
    items: [
      { menuId: "menu-17", name: "Salmon Mentai Rice", quantity: 1, price: 52000 },
      { menuId: "menu-14", name: "Brownies Ice Cream", quantity: 1, price: 33000 }
    ],
    status: "paid",
    orderTime: "2026-04-08T18:00:00.000Z",
    notes: "",
    total: 85000,
    cashier: "Dina",
    paymentMethod: "QRIS"
  }
];
