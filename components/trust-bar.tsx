'use client'

import { Truck, Shield, RotateCcw, Award } from 'lucide-react'

export function TrustBar() {
  return (
    <div className="bg-stone-900 text-white py-2 px-4">
      <div className="container mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs md:text-sm">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-amber-400" />
            <span>Kostenloser Versand ab 50€</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-stone-700" />
          <div className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-amber-400" />
            <span>30 Tage Rückgabe</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-stone-700" />
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-400" />
            <span>Sichere Zahlung</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-stone-700" />
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Made in Germany</span>
          </div>
        </div>
      </div>
    </div>
  )
}
