"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingBag, Menu, X, Heart, User } from "lucide-react";
import { useCart } from "@/lib/cart-context";

const categories = [
  { name: "Baby Bodys", href: "#" },
  { name: "Schwangerschaft", href: "#" },
  { name: "Ostern", href: "#" },
  { name: "Geschenke", href: "#" },
  { name: "Personalisiert", href: "#" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -ml-2 text-stone-600 hover:text-stone-900 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-orange-400 to-rose-400 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg md:text-xl">F</span>
            </div>
            <span className="font-bold text-xl md:text-2xl text-stone-800 tracking-tight hidden sm:inline">
              FamilyShop-24
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
              >
                {category.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Search Button */}
            <button
              className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Favorites */}
            <button className="hidden sm:flex p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors">
              <Heart className="w-5 h-5" />
            </button>

            {/* Account */}
            <button className="hidden sm:flex p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>

            {/* Cart */}
            <Link
              href="/warenkorb"
              className="relative flex items-center gap-2 p-2 md:px-4 md:py-2 bg-stone-800 text-white rounded-full hover:bg-stone-700 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-medium">
                Warenkorb
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="border-t border-stone-100 py-4 px-4 bg-white animate-in slide-in-from-top-2">
          <div className="container mx-auto max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                placeholder="Produkte suchen..."
                className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-800/20 focus:border-stone-400"
                autoFocus
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-stone-100 bg-white animate-in slide-in-from-top-2">
          <nav className="container mx-auto px-4 py-4 space-y-1">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="block px-4 py-3 text-stone-700 hover:bg-stone-50 rounded-xl font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {category.name}
              </Link>
            ))}
            <div className="border-t border-stone-100 pt-4 mt-4 space-y-1">
              <Link
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-stone-700 hover:bg-stone-50 rounded-xl font-medium transition-colors"
              >
                <Heart className="w-5 h-5" />
                Merkliste
              </Link>
              <Link
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-stone-700 hover:bg-stone-50 rounded-xl font-medium transition-colors"
              >
                <User className="w-5 h-5" />
                Mein Konto
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
