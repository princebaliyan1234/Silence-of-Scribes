// Frozen after Part 1. It mounts two slots that later parts fill without editing this file:
//   <OrderProvider>  src/components/order/OrderProvider.tsx   (Part 6)
//   <Shell>          src/components/shell/Shell.tsx           (Part 5: navigation bar and footer)
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { OrderProvider } from '@/components/order/OrderProvider';
import { Shell } from '@/components/shell/Shell';
import { fontVariables } from '@/styles/fonts';
import '@/styles/tokens.css';
import '@/styles/global.css';

export const metadata: Metadata = {
  title: 'Silence of Scribes',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <OrderProvider>
          <Shell>{children}</Shell>
        </OrderProvider>
      </body>
    </html>
  );
}
