import React, { createContext, useContext, useState } from 'react';
import { Order, OrderContextType, OrderStatus } from '../types';

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Mock initial orders
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'DH001',
      customerName: 'Nguyễn Văn A',
      phone: '0901234567',
      address: '123 Lê Lợi, Q1, TP.HCM',
      items: [
        { id: 1, name: "Bánh Tráng Trộn", price: 25000, quantity: 2, category: 'food', image: '', description: '', rating: 5 },
        { id: 2, name: "Trà Sữa", price: 35000, quantity: 1, category: 'drink', image: '', description: '', rating: 5 }
      ],
      total: 85000,
      date: '2024-05-15',
      status: 'delivered'
    },
    {
      id: 'DH002',
      customerName: 'Trần Thị B',
      phone: '0912345678',
      address: '456 Nguyễn Huệ, Q1, TP.HCM',
      items: [
        { id: 3, name: "Khô Gà", price: 65000, quantity: 1, category: 'food', image: '', description: '', rating: 4 }
      ],
      total: 65000,
      date: '2024-05-16',
      status: 'pending'
    }
  ]);

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `DH${Math.floor(Math.random() * 10000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within an OrderProvider");
  return context;
};