export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'food' | 'drink';
  description: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type ThemeColor = 'orange' | 'red' | 'green' | 'blue' | 'pink';

export type OrderStatus = 'pending' | 'shipping' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  total: number;
  date: string;
  status: OrderStatus;
}

export interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  themeColor: ThemeColor;
  setThemeColor: (color: ThemeColor) => void;
  getColorClass: (variant: 'bg' | 'text' | 'border' | 'hover' | 'ring') => string;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

export interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
}