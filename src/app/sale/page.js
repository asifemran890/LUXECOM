"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import CartDrawer from "@/components/cart/CartDrawer";

const saleProducts = [
  {
    id: 4,
    name: "Ceramic Coffee Set",
    category: "Home Decor",
    price: 45.00,
    oldPrice: 65.00,
    rating: 4,
    reviews: 32,
    image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=800&auto=format&fit=crop",
    isNew: false,
    isOnSale: true,
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 159.99,
    oldPrice: 199.99,
    rating: 4,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop",
    isNew: false,
    isOnSale: true,
  },
];

export default function SalePage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <CartDrawer />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-rose-600 dark:text-rose-500">Seasonal Sale</h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
              Limited time offers on some of our most popular items. Grab them before they're gone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {saleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
