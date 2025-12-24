'use client';
import { MOCK_MENU, RESTAURANTS } from '@/lib/constants';
import { useOrder } from '@/contexts/OrderContext';
import { useRouter } from 'next/navigation';

export default function MenuPage({ params }: { params: { id: string } }) {
    const restaurant = RESTAURANTS.find(r => r.id === params.id);
    const { addToCart, cart } = useOrder();
    const router = useRouter();

    if (!restaurant) return <div>Not Found</div>;

    return (
        <div className="p-4 py-8 pb-24">
            <button onClick={() => router.back()} className="text-muted text-sm mb-4">← Back</button>

            <div className="flex items-center gap-4 mb-8">
                <img src={restaurant.image} className="w-16 h-16 rounded-full border-2 border-primary object-cover" />
                <div>
                    <h1 className="text-2xl font-bold">{restaurant.name}</h1>
                    <p className="text-muted text-sm">{restaurant.prepTime} Prep</p>
                </div>
            </div>

            <h3 className="font-bold mb-4">Menu</h3>
            <div className="flex-col gap-4">
                {MOCK_MENU.map(item => (
                    <div key={item.id} className="glass-card flex-between">
                        <div>
                            <h4 className="font-bold">{item.name}</h4>
                            <p className="text-muted text-xs max-w-[200px]">{item.description}</p>
                            <p className="text-primary font-bold mt-1">₦{item.price}</p>
                        </div>
                        <button onClick={() => addToCart(item, restaurant.id)} className="btn w-auto bg-white/10 px-3">+</button>
                    </div>
                ))}
            </div>

            {cart.length > 0 && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[440px]">
                    <button onClick={() => router.push('/checkout')} className="btn btn-primary flex-between">
                        <span>{cart.length} items</span>
                        <span>Checkout →</span>
                    </button>
                </div>
            )}
        </div>
    );
}
