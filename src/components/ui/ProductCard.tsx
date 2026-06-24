'use client';

import { motion } from 'framer-motion';
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const badgeColors = {
  new: 'bg-info text-white',
  bestseller: 'bg-primary text-white',
  sale: 'bg-error text-white',
  limited: 'bg-accent text-white',
};

const badgeLabels = {
  new: 'New',
  bestseller: 'Best Seller',
  sale: 'Sale',
  limited: 'Limited',
};

// Generate a warm placeholder gradient based on product category
function getCategoryGradient(category: string): string {
  const gradients: Record<string, string> = {
    food: 'from-orange-200 via-amber-100 to-yellow-200',
    treats: 'from-amber-200 via-orange-100 to-red-100',
    toys: 'from-blue-200 via-purple-100 to-pink-200',
    accessories: 'from-emerald-200 via-teal-100 to-cyan-200',
    grooming: 'from-violet-200 via-purple-100 to-pink-100',
    health: 'from-green-200 via-emerald-100 to-teal-100',
    beds: 'from-stone-200 via-amber-100 to-orange-100',
    clothing: 'from-rose-200 via-pink-100 to-fuchsia-200',
  };
  return gradients[category] || 'from-gray-200 via-gray-100 to-gray-200';
}

// Get emoji for category
function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    food: '🍖', treats: '🦴', toys: '🎾', accessories: '🎀',
    grooming: '🧴', health: '💊', beds: '🛏️', clothing: '👕',
  };
  return emojis[category] || '📦';
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="glass-subtle overflow-hidden transition-all duration-500 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1">
        {/* Image Container */}
        <div className={`relative aspect-square bg-gradient-to-br ${getCategoryGradient(product.category)} overflow-hidden`}>
          {/* Placeholder visual */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-500">
              {getCategoryEmoji(product.category)}
            </span>
          </div>

          {/* Badge */}
          {product.badge && (
            <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${badgeColors[product.badge]}`}>
              {badgeLabels[product.badge]}
            </div>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 right-3 bg-error text-white px-2 py-1 rounded-full text-xs font-bold">
              -{discount}%
            </div>
          )}

          {/* Hover Actions */}
          <div className="absolute inset-x-0 bottom-0 p-3 flex justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-stone hover:text-primary shadow-lg transition-colors"
              aria-label="Add to wishlist"
            >
              <Heart className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-stone hover:text-primary shadow-lg transition-colors"
              aria-label="Quick view"
            >
              <Eye className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-warm-gray font-medium uppercase tracking-wide mb-1">
            {product.brand}
          </p>
          <h3 className="font-semibold text-sm text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors min-h-[2.5rem]">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-secondary fill-secondary' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-xs text-warm-gray">({product.reviewCount.toLocaleString()})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-warm-gray line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Stock */}
          {!product.inStock && (
            <p className="text-xs text-error font-medium mt-2">Out of Stock</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
