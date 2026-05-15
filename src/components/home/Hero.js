"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950 pt-20">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase"
            >
              New Collection 2024
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Elevate Your <br />
              <span className="text-gradient">Daily Lifestyle</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              Experience the perfect blend of minimalist design and premium quality. Our new collection is crafted for those who value elegance in every detail.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-primary/20"
            >
              Shop Now <ArrowRight size={20} />
            </Link>
            <Link
              href="/collection"
              className="px-8 py-4 bg-white dark:bg-slate-900 border border-border rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              View Collection
            </Link>
          </div>

          <div className="flex items-center gap-8 pt-4">
            <div>
              <p className="text-2xl font-bold">12k+</p>
              <p className="text-sm text-slate-500">Happy Customers</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <p className="text-2xl font-bold">500+</p>
              <p className="text-sm text-slate-500">Premium Products</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop"
              alt="Premium Watch"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
          </div>
          
          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-xl max-w-[180px]"
          >
            <p className="text-sm font-bold text-primary">Best Seller</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Luxe Minimalist Watch - 20% Off</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
