'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useCart } from '@/lib/cart-context'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <main className="container mx-auto px-4 py-16 pt-24">
          <div className="max-w-2xl mx-auto text-center">
            <ShoppingBag className="w-24 h-24 mx-auto text-stone-300 mb-6" />
            <h1 className="text-3xl font-bold text-stone-900 mb-4">
              Dein Warenkorb ist leer
            </h1>
            <p className="text-stone-600 mb-8">
              Entdecke unsere personalisierten Baby-Produkte!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-stone-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Weiter shoppen
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        <h1 className="text-3xl font-bold text-stone-900 mb-8">
          Warenkorb ({totalItems} {totalItems === 1 ? 'Artikel' : 'Artikel'})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-stone-100 flex gap-4"
              >
                <div className="relative w-24 h-24 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-stone-900 truncate">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 mt-1">
                    {item.price.toFixed(2)} €
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 border border-stone-200 rounded-lg hover:bg-stone-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    
                    <span className="w-8 text-center font-medium">
                      {item.quantity}
                    </span>
                    
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 border border-stone-200 rounded-lg hover:bg-stone-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-stone-900">
                    {(item.price * item.quantity).toFixed(2)} €
                  </p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-4 p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-stone-500 hover:text-rose-500 transition-colors text-sm"
            >
              Warenkorb leeren
            </button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 sticky top-24">
              <h2 className="text-xl font-bold text-stone-900 mb-4">
                Zusammenfassung
              </h2>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-stone-600">
                  <span>Zwischensumme</span>
                  <span>{totalPrice.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Versand</span>
                  <span>Kostenlos</span>
                </div>
              </div>

              <div className="border-t border-stone-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-stone-900">Gesamt</span>
                  <span className="text-2xl font-bold text-stone-900">
                    {totalPrice.toFixed(2)} €
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full bg-stone-900 text-white text-center px-8 py-4 rounded-xl font-semibold hover:bg-stone-800 transition-colors"
              >
                Zur Kasse
              </Link>

              <Link
                href="/"
                className="block w-full text-center text-stone-600 mt-4 hover:text-stone-900 transition-colors"
              >
                Weiter shoppen
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
