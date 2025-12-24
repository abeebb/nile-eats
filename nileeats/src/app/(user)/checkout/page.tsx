'use client';
import { useOrder } from '@/contexts/OrderContext';
import { useAuth } from '@/contexts/AuthContext';
import { LOCATIONS, RESTAURANTS } from '@/lib/constants';
import { calculateDeliveryFee } from '@/lib/fee';
import { useRouter } from 'next/navigation';
import { useState, useMemo } from 'react';

export default function CheckoutPage() {
    const { cart, clearCart, placeOrder } = useOrder();
    const { user } = useAuth();
    const router = useRouter();

    const [locationId, setLocationId] = useState('');
    const [note, setNote] = useState('');

    if (cart.length === 0) {
        if (typeof window !== 'undefined') router.push('/home'); // Client side redirect
        return null;
    }

    const restaurantId = cart[0].restaurantId;
    const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
    const subtotal = cart.reduce((sum, i) => sum + (i.item.price * i.quantity), 0);

    const fee = useMemo(() => calculateDeliveryFee(restaurantId, locationId), [restaurantId, locationId]);
    const total = subtotal + fee;

    const handlePlaceOrder = () => {
        if (!locationId || !restaurant || !user) {
            alert('Please select location');
            return;
        }

        const locName = LOCATIONS.find(l => l.id === locationId)?.name || '';

        placeOrder({
            id: Date.now().toString(),
            customerId: user.id,
            customerName: user.name,
            customerPhone: user.phone,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            locationId,
            locationName: locName,
            description: note,
            items: cart,
            subtotal,
            deliveryFee: fee,
            total,
            status: 'pending_verif',
            createdAt: new Date().toISOString()
        });
        router.push('/track');
    };

    return (
        <div className="p-4 py-8">
            <button onClick={() => router.back()} className="text-muted text-sm mb-4">← Back</button>
            <h2 className="text-xl font-bold mb-4">Checkout</h2>

            <div className="glass-card mb-4">
                {cart.map(i => (
                    <div key={i.item.id} className="flex-between py-2 border-b border-white/5 last:border-0">
                        <span>{i.quantity}x {i.item.name}</span>
                        <span>₦{i.item.price * i.quantity}</span>
                    </div>
                ))}
                <div className="flex-between mt-4 font-bold text-sm">
                    <span>Subtotal</span>
                    <span>₦{subtotal}</span>
                </div>
            </div>

            <div className="glass-card flex-col gap-4 mb-4">
                <label className="text-sm text-muted">Delivery Spot</label>
                <select value={locationId} onChange={(e) => setLocationId(e.target.value)} className="input-field bg-[#252830]">
                    <option value="">Select Location...</option>
                    {LOCATIONS.map(l => (
                        <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                </select>
                <input
                    placeholder="Description (e.g. Red shirt)"
                    className="input-field"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                />
            </div>

            <div className="glass-card border-green-500/30 bg-green-500/10 mb-8">
                <div className="flex-between">
                    <span>Delivery Fee</span>
                    <span>₦{fee}</span>
                </div>
                <div className="flex-between mt-2 font-bold text-lg text-green-500">
                    <span>Total</span>
                    <span>₦{total}</span>
                </div>
            </div>

            <p className="text-center text-xs text-muted mb-4">You only pay AFTER rider confirms availability.</p>

            <button onClick={handlePlaceOrder} className="btn btn-primary">
                Place Order & Verify
            </button>
        </div>
    );
}
