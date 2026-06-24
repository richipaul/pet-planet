'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Search, ChevronRight, Calendar, User, MessageCircle } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { blogPosts } from '@/data/services';

const categories = ['All', 'Nutrition', 'Wellness', 'Training', 'Grooming', 'Lifestyle'];

export default function BlogPageContent() {
  return (
    <main className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-cream to-secondary/5 overflow-hidden">
        <div className="absolute inset-0 paw-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <SectionTitle
            subtitle="PawPlanet Blog"
            title="Pet Care Tips & Stories"
            description="Expert advice, heartwarming stories, and everything you need to know to give your pet the best life possible."
          />
          <div className="max-w-xl mx-auto mt-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 rounded-xl glass-subtle text-foreground placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((cat, i) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-primary text-white' : 'bg-primary/5 text-stone hover:bg-primary/10'}`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-subtle overflow-hidden group flex flex-col"
              >
                <Link href={`/blog/${post.id}`} className="block h-56 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden relative">
                  <span className="text-6xl group-hover:scale-125 transition-transform duration-500">📝</span>
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-primary">
                    {post.category}
                  </div>
                </Link>
                <div className="p-6 flex flex-col flex-1">
                  <Link href={`/blog/${post.id}`} className="group-hover:text-primary transition-colors">
                    <h3 className="text-xl font-bold text-foreground mb-3 leading-tight">{post.title}</h3>
                  </Link>
                  <p className="text-warm-gray mb-6 flex-1 line-clamp-3">{post.excerpt}</p>
                  
                  <div className="flex flex-col gap-4 mt-auto">
                    <div className="flex items-center gap-4 text-xs text-warm-gray">
                      <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {post.date}</div>
                      <div className="flex items-center gap-1.5"><MessageCircle className="w-3.5 h-3.5" /> {post.comments}</div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--card-border)]">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {post.author.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-foreground">{post.author}</span>
                      </div>
                      <Link href={`/blog/${post.id}`} className="text-primary hover:text-primary-dark transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
