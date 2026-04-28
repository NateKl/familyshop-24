'use client'

import { Baby } from 'lucide-react'

interface AgeBadgeProps {
  variantData?: string | null
}

export function AgeBadge({ variantData }: AgeBadgeProps) {
  if (!variantData) return null

  let size: string | null = null
  try {
    const data = JSON.parse(variantData)
    size = data.size
  } catch {
    return null
  }

  if (!size) return null

  // Parse age range from size (e.g., "0-3M" -> "0-3 Monate")
  const ageMap: { [key: string]: string } = {
    '0-3M': '0-3 Monate',
    '3-6M': '3-6 Monate',
    '6-9M': '6-9 Monate',
    '9-12M': '9-12 Monate',
    '12-18M': '12-18 Monate',
    '18-24M': '18-24 Monate',
    'S': 'Klein',
    'M': 'Mittel',
    'L': 'Groß',
    'XL': 'Extra Groß',
  }

  const ageText = ageMap[size] || size

  return (
    <div className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
      <Baby className="w-4 h-4" />
      <span>{ageText}</span>
    </div>
  )
}

interface SizeSelectorProps {
  sizes: string[]
  selectedSize: string | null
  onSelect: (size: string) => void
}

export function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  if (sizes.length === 0) return null

  const ageMap: { [key: string]: string } = {
    '0-3M': '0-3M',
    '3-6M': '3-6M',
    '6-9M': '6-9M',
    '9-12M': '9-12M',
    '12-18M': '12-18M',
    '18-24M': '18-24M',
    'S': 'S',
    'M': 'M',
    'L': 'L',
    'XL': 'XL',
  }

  return (
    <div className="mt-4">
      <label className="block text-sm font-medium text-stone-700 mb-2">
        Größe wählen
      </label>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={`px-4 py-2 rounded-lg border-2 transition-colors ${
              selectedSize === size
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 hover:border-stone-400 bg-white'
            }`}
          >
            {ageMap[size] || size}
          </button>
        ))}
      </div>
    </div>
  )
}
