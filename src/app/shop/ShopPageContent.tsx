'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import SectionTitle from '@/components/ui/SectionTitle';
import { products, categories, petTypes } from '@/data/products';

export default function ShopPageContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPetType, setSelectedPetType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (selectedPetType !== 'all') {
      filtered = filtered.filter(
        (p) => p.petType === selectedPetType || p.petType === 'all'
      );
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => (a.badge === 'new' ? -1 : 1));
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedPetType, sortBy]);

  return (
    <main className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-16 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 overflow-hidden">
        <div className="absolute inset-0 paw-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <SectionTitle
            subtitle="Our Collection"
            title="Shop All Products"
            description="Discover 1,200+ premium products handpicked for your pet's health & happiness."
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Search & Controls Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
            <input
              type="text"
              placeholder="Search products, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl glass-subtle text-foreground placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-warm-gray" />
              </button>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${showFilters ? 'bg-primary text-white' : 'glass-subtle text-stone hover:text-primary'}`}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 rounded-xl glass-subtle text-sm text-stone focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>

            <div className="hidden md:flex items-center gap-1 glass-subtle rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-warm-gray hover:text-primary'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary text-white' : 'text-warm-gray hover:text-primary'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-8"
            >
              <div className="glass-subtle p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-3">Category</h4>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedCategory === 'all' ? 'bg-primary text-white' : 'bg-primary/5 text-stone hover:bg-primary/10'}`}
                      >
                        All
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedCategory === cat.id ? 'bg-primary text-white' : 'bg-primary/5 text-stone hover:bg-primary/10'}`}
                        >
                          {cat.icon} {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-3">Pet Type</h4>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedPetType('all')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedPetType === 'all' ? 'bg-primary text-white' : 'bg-primary/5 text-stone hover:bg-primary/10'}`}
                      >
                        All Pets
                      </button>
                      {petTypes.map((pet) => (
                        <button
                          key={pet.id}
                          onClick={() => setSelectedPetType(pet.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedPetType === pet.id ? 'bg-primary text-white' : 'bg-primary/5 text-stone hover:bg-primary/10'}`}
                        >
                          {pet.emoji} {pet.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <p className="text-sm text-warm-gray mb-6">
          Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
        </p>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className={`grid gap-4 md:gap-6 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="text-xl font-bold text-foreground mb-2">No products found</h3>
            <p className="text-warm-gray">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </section>
    </main>
  );
}
