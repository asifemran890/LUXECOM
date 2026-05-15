"use client";

import ProductCard from "./ProductCard";

const mockProducts = [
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
];

const FeaturedProducts = () => {
  return (
    <section className="py-24 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Selection</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md">
              Handpicked items that represent our commitment to quality and timeless design.
            </p>
          </div>
          <button className="text-primary font-bold hover:underline flex items-center gap-2">
            View All Products
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
