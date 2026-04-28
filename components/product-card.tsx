"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

interface Product {
  id: string;
  asin: string | null;
  title: string;
  price: number;
  images: string | null;
  category: string | null;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  // Parse images from JSON
  const images = product.images ? JSON.parse(product.images) : [];
  const imageUrl = images[0] || '/placeholder.png';

  // Create slug from asin
  const slug = product.asin || product.id;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addItem({
      id: product.id,
      asin: product.asin || '',
      title: product.title,
      price: product.price,
      image: imageUrl,
    });
    
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image Container */}
      <Link href={`/produkt/${slug}`} className="relative aspect-square overflow-hidden bg-stone-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageError ? "/placeholder.png" : imageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setImageError(true)}
        />

        {/* Like Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsLiked(!isLiked);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            isLiked
              ? "bg-rose-500 text-white shadow-md"
              : "bg-white/80 backdrop-blur-sm text-stone-600 hover:bg-white"
          }`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
        </button>

        {/* Category Badge */}
        {product.category && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-stone-700">
            {product.category}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <Link href={`/produkt/${slug}`}>
          <h3 className="font-semibold text-stone-900 mb-2 line-clamp-2 group-hover:text-amber-700 transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Price and Cart */}
        <div className="flex items-center justify-between mt-auto pt-3">
          <span className="text-xl font-bold text-stone-900">
            {product.price.toFixed(2)} €
          </span>
          <button 
            onClick={handleAddToCart}
            className={`p-2 rounded-lg transition-colors ${
              addedToCart 
                ? "bg-green-500 text-white" 
                : "bg-stone-900 text-white hover:bg-stone-800"
            }`}
          >
            {addedToCart ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
