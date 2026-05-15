"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CategoryGrid from "@/components/home/CategoryGrid";
import CartDrawer from "@/components/cart/CartDrawer";

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <CartDrawer />
      
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Categories</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
            Browse our curated collections by category to find exactly what you're looking for.
          </p>
        </div>
        
        <CategoryGrid />
      </div>

      <Footer />
    </main>
  );
}
