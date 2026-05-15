"use client";

import { ShoppingCart, Eye, Star } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-500"
    >
      {/* Badge */}
      {product.isNew && (
        <span className="absolute top-4 left-4 z-10 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
          New
        </span>
      )}

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
            <ShoppingCart size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
            <Eye size={20} />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < product.rating ? "fill-secondary text-secondary" : "text-slate-300"}
            />
          ))}
          <span className="text-xs text-slate-400 ml-2">({product.reviews})</span>
        </div>
        <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-1">
          {product.category}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-slate-900 dark:text-white">
            {formatPrice(product.price)}
          </p>
          <button className="text-sm font-semibold text-primary hover:underline">
            Quick Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
