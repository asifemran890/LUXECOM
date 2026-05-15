"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import CartDrawer from "@/components/cart/CartDrawer";

const shopProducts = [
  {
    id: 1,
    name: "Minimalist Leather Watch",
    category: "Accessories",
    price: 199.99,
    rating: 5,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
    isNew: true,
  },
  {
    id: 2,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 349.00,
    rating: 4,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
    isNew: false,
  },
  {
    id: 3,
    name: "Cotton Canvas Backpack",
    category: "Travel",
    price: 85.50,
    rating: 5,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
    isNew: true,
  },
  {
    id: 4,
    name: "Ceramic Coffee Set",
    category: "Home Decor",
    price: 45.00,
    rating: 4,
    reviews: 32,
    image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=800&auto=format&fit=crop",
    isNew: false,
  },
  {
    id: 5,
    name: "Smart Table Lamp",
    category: "Home Decor",
    price: 120.00,
    rating: 5,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=800&auto=format&fit=crop",
    isNew: true,
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 159.99,
    rating: 4,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop",
    isNew: false,
  },
];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <CartDrawer />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop All</h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
              Explore our full collection of premium essentials designed for quality and longevity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {shopProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
