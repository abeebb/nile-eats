'use client';
import { RESTAURANTS } from '@/lib/constants';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function HomePage() {
    const { user } = useAuth();

    return (
        <div className="p-4 py-8">
            <header className="flex-between mb-6">
                <div>
                    <h2 className="text-primary text-xl font-bold">Hey, {user?.name || 'Student'}!</h2>
                    <p className="text-muted text-sm">Hungry?</p>
                </div>
                <Link href="/track" className="text-primary text-sm">Track Order</Link>
            </header>

            <h3 className="font-bold mb-4">Campus Vendors</h3>
            <div className="flex-col gap-4">
                {RESTAURANTS.map(r => (
                    <Link key={r.id} href={`/menu/${r.id}`}>
                        <div className="glass-card flex gap-4 items-center cursor-pointer hover:opacity-90 transition">
                            <img src={r.image} alt={r.name} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover' }} />
                            <div className="w-full">
                                <div className="flex-between">
                                    <h3 className="font-bold">{r.name}</h3>
                                    <span className="text-primary text-xs">{r.prepTime}</span>
                                </div>
                                <div className="flex gap-2 mt-2">
                                    {r.tags.map(t => (
                                        <span key={t} className="text-xs bg-white/10 px-2 py-1 rounded">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
