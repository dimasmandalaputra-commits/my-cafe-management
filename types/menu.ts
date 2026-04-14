export type MenuCategory = "Makanan" | "Minuman" | "Snack" | "Dessert";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  stock: number;
  image: string;
  discount: number;
  isSpecial: boolean;
  soldCount: number;
  createdAt: string;
}
