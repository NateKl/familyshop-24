import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { CartProvider } from '@/lib/cart-context'
import { TrustBar } from '@/components/trust-bar'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FamilyShop-24.de',
  description: 'Personalisierte Baby- und Familienprodukte',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className={inter.className}>
        <CartProvider>
          <TrustBar />
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
