import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowLeft, Truck, Package, Heart, Check } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getProductBySlug, getProductSlugs } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate static paths for all products
export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

// Generate metadata for each product
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  
  if (!product) {
    return {
      title: "Produkt nicht gefunden | FamilyShop-24",
    };
  }
  
  return {
    title: `${product.title} | FamilyShop-24`,
    description: product.description?.slice(0, 160) || 'Produkt bei FamilyShop-24',
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  
  if (!product) {
    notFound();
  }

  // Parse images
  const images = product.images ? JSON.parse(product.images) : [];
  const imageUrl = images[0] || '/placeholder.png';

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      <main className="pt-4">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-stone-100">
          <div className="container mx-auto px-4 py-4">
            <Link 
              href="/" 
              className="inline-flex items-center text-stone-600 hover:text-stone-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück zur Übersicht
            </Link>
          </div>
        </div>

        {/* Product Content */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              
              {/* Image Section */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                <div className="aspect-square relative">
                  <Image
                    src={imageUrl}
                    alt={product.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Info Section */}
              <div className="flex flex-col">
                <div className="flex-1">
                  <span className="text-sm text-stone-500 mb-2 block">
                    {product.category}
                  </span>
                  
                  <h1 className="text-2xl md:text-3xl font-bold text-stone-900 mb-4">
                    {product.title}
                  </h1>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <span className="text-stone-600">(5.0)</span>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-stone-900">
                      {product.price.toFixed(2)} €
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-stone-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-stone-700">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>Made in Germany</span>
                    </div>
                    <div className="flex items-center gap-3 text-stone-700">
                      <Package className="w-5 h-5 text-blue-500" />
                      <span>Plastikfreie Verpackung</span>
                    </div>
                    <div className="flex items-center gap-3 text-stone-700">
                      <Truck className="w-5 h-5 text-orange-500" />
                      <span>Schneller Versand</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-stone-200">
                  <button className="flex-1 bg-stone-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2">
                    Jetzt kaufen
                  </button>
                  <button className="p-4 border-2 border-stone-200 rounded-xl hover:border-stone-400 transition-colors">
                    <Heart className="w-6 h-6 text-stone-600" />
                  </button>
                </div>

                {/* Stock */}
                <p className="text-green-600 text-sm mt-4 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Auf Lager - in 1-3 Tagen bei dir
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
