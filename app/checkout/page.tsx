'use client'

import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useCart } from '@/lib/cart-context'
import { ArrowLeft, CreditCard, Truck, Package, Shield } from 'lucide-react'
import { useState } from 'react'

export default function CheckoutPage() {
  const { items, totalPrice } = useCart()
  const [isLoading, setIsLoading] = useState(false)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <main className="container mx-auto px-4 py-16 pt-24">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-stone-900 mb-4">
              Dein Warenkorb ist leer
            </h1>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-stone-800 transition-colors"
            >
              Zurück zum Shop
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Stripe integration kommt hier
    alert('Stripe Integration wird noch gebaut!')
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8 pt-24">
        <Link
          href="/warenkorb"
          className="inline-flex items-center text-stone-600 hover:text-stone-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Zurück zum Warenkorb
        </Link>

        <h1 className="text-3xl font-bold text-stone-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100">
            <h2 className="text-xl font-bold text-stone-900 mb-6">
              Lieferadresse
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Vorname
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Nachname
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  E-Mail
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Straße und Hausnummer
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    PLZ
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Stadt
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="border-t border-stone-200 pt-6 mt-6">
                <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Zahlung
                </h3>

                <div className="bg-stone-100 rounded-lg p-4 text-center">
                  <p className="text-stone-600">
                    💳 Stripe Zahlung wird integriert
                  </p>
                  <p className="text-sm text-stone-500 mt-2">
                    (PayPal, Kreditkarte, Sofortüberweisung)
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-stone-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-stone-800 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Wird verarbeitet...' : `Jetzt bezahlen - ${totalPrice.toFixed(2)} €`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 h-fit">
            <h2 className="text-xl font-bold text-stone-900 mb-6">Bestellübersicht</h2>

            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <span className="text-stone-900">{item.title.substring(0, 30)}...</span>
                    <span className="text-stone-500 ml-2">x{item.quantity}</span>
                  </div>
                  <span className="text-stone-900">
                    {(item.price * item.quantity).toFixed(2)} €
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-200 pt-4 space-y-2">
              <div className="flex justify-between text-stone-600">
                <span>Zwischensumme</span>
                <span>{totalPrice.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Versand</span>
                <span>Kostenlos</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-stone-900 pt-4 border-t border-stone-200">
                <span>Gesamt</span>
                <span>{totalPrice.toFixed(2)} €</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-sm text-stone-600">
                <Truck className="w-4 h-4" />
                <span>Kostenloser Versand</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-600">
                <Package className="w-4 h-4" />
                <span>1-3 Tage Lieferzeit</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-600">
                <Shield className="w-4 h-4" />
                <span>Sichere Zahlung</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
