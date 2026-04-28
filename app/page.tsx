import { ProductCard } from "@/components/product-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getProducts } from "@/lib/data";

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-800 mb-6 tracking-tight">
                FamilyShop-24
              </h1>
              <p className="text-lg md:text-xl text-stone-600 mb-8">
                Besondere Momente verdienen besondere Geschenke. Handgefertigte, personalisierte Produkte für die schönsten Momente im Leben.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-stone-700 text-sm font-medium">
                  Made in Germany
                </span>
                <span className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-stone-700 text-sm font-medium">
                  Plastikfreie Verpackung
                </span>
                <span className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-stone-700 text-sm font-medium">
                  100% Bio-Baumwolle
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
                Unsere Produkte
              </h2>
              <p className="text-stone-600 max-w-2xl mx-auto">
                Entdecke unsere liebevoll handgefertigten Produkte für die schönsten Momente in deinem Leben.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
