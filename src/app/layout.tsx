import type { Metadata } from 'next';
import { CartProvider } from '@/components/storefront/CartProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Z-Electronics — Precision Electronic Components & Engineering Laboratory',
  description:
    'From Components To Creations. Precision microcontrollers, sensors, RF modules, custom PCB engineering, and real-time laboratory operations.',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#101D2B] text-[#F3EDE0] min-h-screen">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
