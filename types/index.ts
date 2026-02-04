export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: "coffee" | "non-coffee" | "snack";
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  date: string;
  status: "Delivered" | "Cancelled" | "Processing";
  items: OrderItem[];
  total: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const formatRupiah = (number: number): string => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};
