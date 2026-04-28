'use client'

import { useState } from 'react'

interface Variant {
  id: string
  asin: string | null
  title: string
  price: number
  variantData: string | null
  stock: number
}

interface VariantSelectorWrapperProps {
  variants: Variant[]
  colors: string[]
  sizes: string[]
}

export function VariantSelectorWrapper({ variants, colors, sizes }: VariantSelectorWrapperProps) {
  const [selectedColor, setSelectedColor] = useState<string | null>(colors[0] || null)
  const [selectedSize, setSelectedSize] = useState<string | null>(sizes[0] || null)

  // Find matching variant
  const matchingVariant = variants.find(v => {
    if (!v.variantData) return false
    try {
      const data = JSON.parse(v.variantData)
      const colorMatch = !selectedColor || data.color === selectedColor
      const sizeMatch = !selectedSize || data.size === selectedSize
      return colorMatch && sizeMatch
    } catch {
      return false
    }
  })

  return (
    <div className="mb-6 space-y-4">
      {/* Color Selection */}
      {colors.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            Farbe {selectedColor && <span className="text-stone-500">- {selectedColor}</span>}
          </label>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                  selectedColor === color
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size Selection */}
      {sizes.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            Größe {selectedSize && <span className="text-stone-500">- {selectedSize}</span>}
          </label>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                  selectedSize === size
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Variant Info */}
      {matchingVariant && (
        <div className="mt-4 p-4 bg-stone-100 rounded-lg">
          <p className="text-sm text-stone-600">
            Ausgewählt: <span className="font-semibold text-stone-900">{matchingVariant.price.toFixed(2)} €</span>
          </p>
          {matchingVariant.stock > 0 ? (
            <p className="text-sm text-green-600 mt-1">✓ Auf Lager</p>
          ) : (
            <p className="text-sm text-red-600 mt-1">✗ Nicht verfügbar</p>
          )}
        </div>
      )}
    </div>
  )
}
