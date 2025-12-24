'use client';
import { useOrder, Order } from '@/contexts/OrderContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function RiderDashboard() {
    const { allOrders, updateOrderStatus } = useOrder();
    const { user, logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user || user.role !== 'rider') router.push('/');
    }, [user, router]);

    const activeOrders = allOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled');

    const handleVerify = (orderId: string) => {
        const time = prompt('Enter prep time (mins):', '15');
        if (time) {
            updateOrderStatus(orderId, 'waiting_accept', {
                confirmedPrepTime: time,
                riderId: user?.id,
                riderName: user?.name
            });
        }
    };

    return (
        <div className="p-4 py-8">
            <header className="flex-between mb-6">
                <h2 className="text-xl font-bold">Rider Portal</h2>
                <button onClick={() => { logout(); router.push('/'); }} className="text-xs text-muted">Logout</button>
            </header>

            <div className="flex gap-2 mb-6 overscroll-x-auto">
                <span className="glass px-4 py-2 rounded-full border border-primary text-primary">Active ({activeOrders.length})</span>
            </div>

            <div className="flex-col gap-4">
                {activeOrders.map(order => (
                    <div key={order.id} className="glass-card">
                        <div className="flex-between mb-2">
                            <span className="text-xs bg-white/10 px-2 py-1 rounded">#{order.id.slice(0, 4)}</span>
                            <span className="text-primary font-bold">₦{order.total}</span>
                        </div>
                        <h3 className="font-bold">{order.restaurantName} → {order.locationName}</h3>
                        <p className="text-muted text-sm my-2">{order.description || 'No notes'}</p>

                        <div className="pt-4 mt-4 border-t border-white/10">
                            {order.status === 'pending_verif' && (
                                <button onClick={() => handleVerify(order.id)} className="btn btn-primary text-sm">Verify Availability</button>
                            )}
                            {order.status === 'waiting_accept' && (
                                <button disabled className="btn bg-white/5 text-muted text-sm cursor-not-allowed">Waiting for user payment...</button>
                            )}
                            {order.status === 'preparing' && (
                                <button onClick={() => updateOrderStatus(order.id, 'on_way')} className="btn btn-primary text-sm">Pick Up</button>
                            )}
                            {order.status === 'on_way' && (
                                <div>
                                    <div className="mb-4 text-sm bg-blue-500/10 p-2 rounded">
                                        Customer: {order.customerName} ({order.customerPhone})
                                    </div>
                                    <button onClick={() => updateOrderStatus(order.id, 'delivered')} className="btn bg-green-600 text-sm">Mark Delivered</button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {activeOrders.length === 0 && <p className="text-center text-muted mt-10">No active orders</p>}
            </div>
        </div>
    );
}
