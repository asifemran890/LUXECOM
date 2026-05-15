"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  {
    name: "Luxury Watches",
    count: "120+ Products",
    image: "https://images.unsplash.com/photo-1524592093837-8f355b19b565?q=80&w=800&auto=format&fit=crop",
    size: "large",
  },
  {
    name: "Designer Bags",
    count: "85+ Products",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
    size: "small",
  },
  {
    name: "Audio & Sound",
    count: "45+ Products",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop",
    size: "small",
  },
  {
    name: "Home Essentials",
    count: "210+ Products",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?q=80&w=800&auto=format&fit=crop",
    size: "medium",
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Curated Collections</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md">
            Explore our diverse range of premium categories designed for your unique taste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-[800px] md:h-[600px]">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-slate-100",
                category.size === "large" ? "md:col-span-2 md:row-span-2" : "",
                category.size === "medium" ? "md:col-span-2" : ""
              )}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex flex-col justify-end p-8">
                <p className="text-sm font-medium text-white/70 mb-1">{category.count}</p>
                <h3 className="text-2xl font-bold text-white mb-4">{category.name}</h3>
                <Link
                  href="#"
                  className="flex items-center gap-2 text-white font-semibold group/link"
                >
                  Explore Now
                  <ArrowRight size={18} className="transition-transform group-hover/link:translate-x-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
