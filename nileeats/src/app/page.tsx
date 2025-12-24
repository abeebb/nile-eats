'use client';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { user, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      if (user.role === 'rider') router.push('/dashboard');
      else router.push('/home');
    }
  }, [user, router]);

  return (
    <div className="flex-col" style={{ height: '80vh', justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-card text-center w-full">
        <h1 className="text-primary" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>NileEats</h1>
        <p className="text-muted mb-8">Premium Campus Dining</p>

        <div className="flex-col gap-4">
          <button onClick={() => login('user')} className="btn btn-primary">
            Continue as Student
          </button>
          <button onClick={() => login('rider')} className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
            Continue as Rider
          </button>
        </div>
      </div>
    </div>
  );
}
