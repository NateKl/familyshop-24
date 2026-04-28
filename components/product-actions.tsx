'use client'

import { AddToCartButton } from '@/components/add-to-cart-button'
import { Product } from '@prisma/client'

interface ProductActionsProps {
  product: Product
}

export function ProductActions({ product }: ProductActionsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-stone-200">
      <AddToCartButton product={product} />
    </div>
  )
}
