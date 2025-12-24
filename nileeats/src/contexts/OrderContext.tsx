'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { MenuItem } from '@/lib/constants';
import { useAuth } from './AuthContext';

export type CartItem = {
    item: MenuItem;
    quantity: number;
    restaurantId: string;
};

export type OrderStatus = 'pending_verif' | 'waiting_accept' | 'preparing' | 'on_way' | 'delivered' | 'cancelled';

export type Order = {
    id: string;
    customerId: string;
    customerName: string;
    customerPhone: string;
    restaurantId: string;
    restaurantName: string;
    locationId: string;
    locationName: string;
    description: string;
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    status: OrderStatus;
    confirmedPrepTime?: string;
    riderId?: string;
    riderName?: string;
    riderPhone?: string;
    createdAt: string;
};

interface OrderContextType {
    cart: CartItem[];
    addToCart: (item: MenuItem, restaurantId: string) => void;
    clearCart: () => void;
    activeOrder: Order | null;
    placeOrder: (order: Order) => void;
    updateOrderStatus: (orderId: string, status: OrderStatus, extra?: Partial<Order>) => void;
    allOrders: Order[]; // For Rider
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [activeOrder, setActiveOrder] = useState<Order | null>(null);
    const [allOrders, setAllOrders] = useState<Order[]>([]);

    // Polling for updates (simulating backend)
    useEffect(() => {
        const fetchOrders = () => {
            const stored = localStorage.getItem('nileeats_all_orders');
            if (stored) {
                const orders: Order[] = JSON.parse(stored);
                setAllOrders(orders);

                // If I am a user, update my active order
                if (user?.role === 'user') {
                    // Find my most recent active order
                    const myOrders = orders.filter(o => o.customerId === user.id && o.status !== 'delivered' && o.status !== 'cancelled');
                    if (myOrders.length > 0) {
                        const current = myOrders[myOrders.length - 1]; // Last one
                        // Only update if changed to avoid loop? React handles primitive diffs
                        setActiveOrder(current);
                    } else {
                        setActiveOrder(null);
                    }
                }
            }
        };

        fetchOrders();
        const interval = setInterval(fetchOrders, 2000);
        return () => clearInterval(interval);
    }, [user]);

    const addToCart = (item: MenuItem, restaurantId: string) => {
        setCart(prev => {
            // Check restaurant
            if (prev.length > 0 && prev[0].restaurantId !== restaurantId) {
                if (!confirm('Start new basket from this restaurant?')) return prev;
                return [{ item, quantity: 1, restaurantId }];
            }
            const existing = prev.find(i => i.item.id === item.id);
            if (existing) {
                return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { item, quantity: 1, restaurantId }];
        });
    };

    const clearCart = () => setCart([]);

    const placeOrder = (order: Order) => {
        const stored = localStorage.getItem('nileeats_all_orders');
        const orders = stored ? JSON.parse(stored) : [];
        orders.push(order);
        localStorage.setItem('nileeats_all_orders', JSON.stringify(orders));
        setActiveOrder(order);
        clearCart();
    };

    const updateOrderStatus = (orderId: string, status: OrderStatus, extra: Partial<Order> = {}) => {
        const stored = localStorage.getItem('nileeats_all_orders');
        if (!stored) return;
        let orders: Order[] = JSON.parse(stored);

        orders = orders.map(o => {
            if (o.id === orderId) {
                return { ...o, status, ...extra };
            }
            return o;
        });

        localStorage.setItem('nileeats_all_orders', JSON.stringify(orders));
        setAllOrders(orders);

        // If it's my order, update local active state
        if (activeOrder && activeOrder.id === orderId) {
            setActiveOrder({ ...activeOrder, status, ...extra });
        }
    };

    return (
        <OrderContext.Provider value={{ cart, addToCart, clearCart, activeOrder, placeOrder, updateOrderStatus, allOrders }}>
            {children}
        </OrderContext.Provider>
    );
}

export const useOrder = () => {
    const context = useContext(OrderContext);
    if (!context) throw new Error('useOrder must be used within OrderProvider');
    return context;
};
