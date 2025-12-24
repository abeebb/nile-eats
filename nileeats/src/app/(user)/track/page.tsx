'use client';
import { useOrder } from '@/contexts/OrderContext';
import { useRouter } from 'next/navigation';

export default function TrackPage() {
    const { activeOrder, updateOrderStatus } = useOrder();
    const router = useRouter();

    if (!activeOrder) return <div className="p-8 text-center">No active order</div>;

    const statusInfo = {
        'pending_verif': { label: 'Rider Verifying...', desc: 'Checking availability with vendor', color: 'text-orange-400' },
        'waiting_accept': { label: 'Availability Confirmed', desc: 'Food is available! Please pay now.', color: 'text-green-500' },
        'preparing': { label: 'Preparing Food', desc: 'Kitchen is cooking', color: 'text-blue-400' },
        'on_way': { label: 'Rider is Moving', desc: 'Heading to your spot', color: 'text-orange-500' },
        'delivered': { label: 'Delivered', desc: 'Enjoy your meal!', color: 'text-green-500' },
        'cancelled': { label: 'Cancelled', desc: 'Order was cancelled', color: 'text-red-500' },
    };

    const info = statusInfo[activeOrder.status] || statusInfo['pending_verif'];

    const handleAccept = () => {
        // Simulate payment
        alert('Payment Simulated Success!');
        updateOrderStatus(activeOrder.id, 'preparing');
    };

    return (
        <div className="p-4 py-8 flex-col items-center h-[80vh]">
            <h2 className="mb-8 font-bold">Order Tracking</h2>

            <div className="glass-card text-center p-8 w-full mb-8">
                <h1 className={`text-2xl font-bold mb-2 ${info.color}`}>{info.label}</h1>
                <p className="text-muted">{info.desc}</p>
            </div>

            {activeOrder.status === 'waiting_accept' && (
                <div className="glass-card w-full animate-pulse border-green-500/50">
                    <h3 className="font-bold mb-2">Order Ready to Process</h3>
                    <p>Prep Time: {activeOrder.confirmedPrepTime} mins</p>
                    <p className="font-bold text-lg text-primary my-2">Total: ₦{activeOrder.total}</p>
                    <button onClick={handleAccept} className="btn btn-primary">Accept & Pay</button>
                </div>
            )}

            {['preparing', 'on_way', 'delivered'].includes(activeOrder.status) && (
                <div className="glass-card w-full mt-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
                    <div>
                        <p className="font-bold">{activeOrder.riderName}</p>
                        <p className="text-xs text-muted">{activeOrder.riderPhone}</p>
                    </div>
                </div>
            )}

            <div className="mt-auto text-xs text-muted">ID: #{activeOrder.id.slice(0, 6)}</div>
        </div>
    );
}
