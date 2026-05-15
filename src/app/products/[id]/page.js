"use client";

import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const mockProducts = [
  {
    id: 1,
    name: "Minimalist Leather Watch",
    category: "Accessories",
    price: 199.99,
    rating: 5,
    reviews: 124,
    description: "Crafted with premium Italian leather and a surgical-grade stainless steel case. This timepiece combines timeless elegance with modern precision. Water-resistant up to 50 meters.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
    specs: ["Case Diameter: 40mm", "Strap Material: Italian Leather", "Movement: Swiss Quartz", "Water Resistance: 5 ATM"],
  },
  // In a real app, you'd fetch this based on the ID
];

const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  // For demo, we'll just use the first product
  const product = mockProducts[0];

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <CartDrawer />
      
      <div className="flex-1 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-border">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-border cursor-pointer hover:border-primary transition-colors">
                    <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <p className="text-primary font-bold tracking-wider uppercase text-sm">{product.category}</p>
                <h1 className="text-4xl md:text-5xl font-bold">{product.name}</h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="fill-secondary text-secondary" />
                    ))}
                  </div>
                  <span className="text-slate-500">({product.reviews} customer reviews)</span>
                </div>
                <p className="text-3xl font-bold">{formatPrice(product.price)}</p>
              </div>

              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                {product.description}
              </p>

              <div className="space-y-4">
                <h3 className="font-bold text-lg">Key Specifications</h3>
                <ul className="grid grid-cols-2 gap-4">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button className="flex-1 py-4 border border-border rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                  Add to Wishlist
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div className="text-center space-y-2">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-primary">
                    <Truck size={20} />
                  </div>
                  <p className="text-xs font-bold">Free Shipping</p>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-primary">
                    <RefreshCw size={20} />
                  </div>
                  <p className="text-xs font-bold">30-Day Returns</p>
                </div>
                <div className="text-center space-y-2">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-primary">
                    <ShieldCheck size={20} />
                  </div>
                  <p className="text-xs font-bold">2-Year Warranty</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default ProductPage;
