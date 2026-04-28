'use client'

import { useState } from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import { useCart } from '@/lib/cart-context'

interface AddToCartButtonProps {
  product: {
    id: string
    asin: string | null
    title: string
    price: number
    images: string | null
  }
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const handleAdd = () => {
    const images = product.images ? JSON.parse(product.images) : []
    const imageUrl = images[0] || '/placeholder.png'

    addItem({
      id: product.id,
      asin: product.asin || '',
      title: product.title,
      price: product.price,
      image: imageUrl,
    })

    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <button
      onClick={handleAdd}
      className={`flex-1 px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 ${
        added
          ? 'bg-green-500 text-white'
          : 'bg-stone-900 text-white hover:bg-stone-800'
      }`}
    >
      {added ? (
        <>
          <Check className="w-5 h-5" />
          Hinzugefügt!
        </>
      ) : (
        <>
          <ShoppingBag className="w-5 h-5" />
          In den Warenkorb
        </>
      )}
    </button>
  )
}
