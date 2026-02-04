// app/constants/data.ts
import { getMenuImage } from './imageMap';
import AsyncStorage from '@react-native-async-storage/async-storage'; 


const API_BASE_URL = 'http://10.0.2.2/coffeeshop/api'; 
const DEFAULT_USER_ID = 1; 

// Types
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image_name: string;
  category_name: string;
  is_special: boolean;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: number;
  user_id: number;
  total: number;
  delivery_fee: number;
  status: 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
  created_at: string;
  items: {
    name: string;
    quantity: number;
    price: number;
    image_name: string;
  }[];
}

// Format Rupiah
export const formatRupiah = (number: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
};

// API Functions
export const api = {
  getMenuItems: async (category: string = 'all', search: string = ''): Promise<MenuItem[]> => {
    try {
      const url = `${API_BASE_URL}/menu.php?category=${category}&search=${search}`;
      const response = await fetch(url);
      const data = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching menu:', error);
      return [];
    }
  },

  // Get special items
  getSpecialItems: async (): Promise<MenuItem[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/menu.php?special=1`);
      const data = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching specials:', error);
      return [];
    }
  },

  // Get categories
  getCategories: async (): Promise<Category[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories.php`);
      const data = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  getOrders: async (specificUserId?: any): Promise<Order[]> => {
    try {
      const targetId = specificUserId || DEFAULT_USER_ID;

      const response = await fetch(`${API_BASE_URL}/orders.php?user_id=${targetId}`);
      
      const textResult = await response.text();
      try {
          const data = JSON.parse(textResult);
          return data.success ? data.data : [];
      } catch (e) {
          console.error("Gagal parse JSON orders. Server kirim:", textResult);
          return [];
      }

    } catch (error) {
      console.error('Error fetching orders:', error);
      return [];
    }
  },

  createOrder: async (items: CartItem[], total: number, deliveryFee: number) => {
    try {

      const session = await AsyncStorage.getItem('user_session');
      let currentUserId = DEFAULT_USER_ID;

      if (session) {
        const user = JSON.parse(session);
        currentUserId = user.id; 
      }

      console.log("Membuat pesanan untuk User ID:", currentUserId);

      const response = await fetch(`${API_BASE_URL}/orders.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: currentUserId, 
          items: items.map(item => ({
            id: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
          total: total,
          delivery_fee: deliveryFee,
        }),
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating order:', error);
      return { success: false, message: 'Error creating order' };
    }
  },
};

// Helper untuk get local image
export const getLocalImage = (imageName: string) => {
  return getMenuImage(imageName);
};

export { API_BASE_URL };