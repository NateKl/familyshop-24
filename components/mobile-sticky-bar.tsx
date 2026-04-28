'use client'

import { useCart } from '@/lib/cart-context'
import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export function MobileStickyBar() {
  const { totalItems, totalPrice } = useCart()

  if (totalItems === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-4 md:hidden z-50 shadow-lg">
      <Link
        href="/warenkorb"
        className="flex items-center justify-between bg-stone-900 text-white px-6 py-3 rounded-xl"
      >
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5" />
          <span className="font-semibold">{totalItems} Artikel</span>
        </div>
        <span className="font-bold">{totalPrice.toFixed(2)} €</span>
      </Link>
    </div>
  )
}
