import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { OrderProvider } from '@/contexts/OrderContext';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NileEats - Premium Campus Dining',
  description: 'Designed exclusively for Nile University',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <AuthProvider>
          <OrderProvider>
            <main className="app-container">
              {children}
            </main>
          </OrderProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
