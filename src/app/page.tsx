'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Truck, Shield, Award, Headphones, Star, ChevronRight, Sparkles, Heart } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import ImageSequenceHero from '@/components/ui/ImageSequenceHero';
import ProductCard from '@/components/ui/ProductCard';
import ServiceCard from '@/components/ui/ServiceCard';
import { products, categories, petTypes } from '@/data/products';
import { services, testimonials, blogPosts, stats } from '@/data/services';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function HomePage() {
  return (
    <main>
      {/* ===== HERO SECTION ===== */}
      <ImageSequenceHero />

      {/* ===== TRUST BAR ===== */}
      <section className="py-6 border-y border-[var(--card-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, label: 'Free Shipping', desc: 'Orders over $49' },
              { icon: Shield, label: 'Secure Payments', desc: '256-bit encryption' },
              { icon: Award, label: 'Quality Promise', desc: 'Vet-approved products' },
              { icon: Headphones, label: '24/7 Support', desc: 'Always here for you' },
            ].map((item, i) => (
              <motion.div key={item.label} {...fadeInUp} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">{item.label}</p>
                  <p className="text-xs text-warm-gray">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SHOP BY PET ===== */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="Choose Your Pet" title="Shop by Pet Type" description="Find the perfect products tailored for your furry, feathered, or scaly friend." />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {petTypes.map((pet, i) => (
              <motion.div key={pet.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link href={`/shop?pet=${pet.id}`}>
                  <motion.div whileHover={{ scale: 1.05, y: -5 }} className="glass-subtle p-6 text-center cursor-pointer group">
                    <span className="text-5xl block mb-3 group-hover:scale-110 transition-transform">{pet.emoji}</span>
                    <p className="font-semibold text-foreground">{pet.label}</p>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="section-padding bg-[var(--card-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="Top Picks" title="Featured Products" description="Handpicked by our pet experts — the best of the best for your beloved companion." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/shop">
              <motion.button whileHover={{ scale: 1.03 }} className="btn-secondary inline-flex">
                View All Products <ChevronRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="Browse" title="Shop by Category" description="Explore our curated collection across all pet care categories." />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div key={cat.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link href={`/shop?category=${cat.id}`}>
                  <motion.div whileHover={{ scale: 1.03, y: -3 }} className="glass-subtle p-6 cursor-pointer group flex items-center gap-4">
                    <span className="text-3xl">{cat.icon}</span>
                    <div>
                      <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{cat.label}</p>
                      <p className="text-xs text-warm-gray">{cat.count}+ items</p>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section-padding bg-[var(--card-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="Pet Care Services" title="Expert Care for Your Pet" description="From grooming to veterinary care, our certified professionals are ready to pamper your pet." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services">
              <motion.button whileHover={{ scale: 1.03 }} className="btn-secondary inline-flex">
                View All Services <ChevronRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== AI BANNER ===== */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark to-dark-surface" />
        <div className="absolute inset-0 paw-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" /> Powered by AI
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-[var(--font-heading)]">
                Smart Recommendations for Your <span className="gradient-text">Unique Pet</span>
              </h2>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">
                Our AI analyzes your pet&apos;s breed, age, weight, and dietary preferences to suggest the perfect products and feeding schedules — personalized just for them.
              </p>
              <div className="space-y-4 mb-8">
                {['Personalized food & nutrition plans', 'Breed-specific product suggestions', 'Smart health & wellness alerts'].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center"><Sparkles className="w-3 h-3 text-primary" /></div>
                    <span className="text-white/80 text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <Link href="/pet-profile">
                <motion.button whileHover={{ scale: 1.03 }} className="btn-primary text-base px-8 py-4">
                  Create Pet Profile <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.3 }} className="hidden lg:flex justify-center">
              <div className="relative w-80 h-80">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 animate-pulse-glow" />
                <div className="absolute inset-4 rounded-2xl glass flex items-center justify-center flex-col gap-4">
                  <span className="text-6xl">🤖</span>
                  <p className="text-white font-bold">AI Pet Assistant</p>
                  <p className="text-white/50 text-xs text-center px-6">&quot;Based on Max&apos;s profile, I recommend high-protein food with joint support.&quot;</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding bg-[var(--card-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="Love from Pet Parents" title="What Our Customers Say" description="Join thousands of happy pet parents who trust PawPlanet." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-subtle p-6">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`w-4 h-4 ${j < t.rating ? 'text-secondary fill-secondary' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-sm text-warm-gray mb-5 leading-relaxed italic">&quot;{t.comment}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-warm-gray">{t.pet}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOYALTY PROGRAM ===== */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
              <motion.div {...fadeInUp}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary-dark text-sm font-medium mb-4">
                  <Award className="w-4 h-4" /> Loyalty Program
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[var(--font-heading)]">
                  Earn Rewards with Every Purchase
                </h2>
                <p className="text-warm-gray mb-6">
                  Join PawPlanet Rewards and earn points on every purchase. Unlock exclusive tiers, get free products, and enjoy VIP perks.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { tier: 'Silver', points: '500+', emoji: '🥈' },
                    { tier: 'Gold', points: '2,000+', emoji: '🥇' },
                    { tier: 'Platinum', points: '5,000+', emoji: '💎' },
                  ].map((t) => (
                    <div key={t.tier} className="glass-subtle p-3 text-center">
                      <span className="text-2xl">{t.emoji}</span>
                      <p className="font-bold text-sm text-foreground mt-1">{t.tier}</p>
                      <p className="text-[10px] text-warm-gray">{t.points} pts</p>
                    </div>
                  ))}
                </div>
                <Link href="/auth/register">
                  <motion.button whileHover={{ scale: 1.03 }} className="btn-primary">
                    Join for Free <Heart className="w-4 h-4" />
                  </motion.button>
                </Link>
              </motion.div>
              <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🏆</div>
                  <p className="text-5xl font-bold gradient-text">1 Point</p>
                  <p className="text-warm-gray mt-2">for every $1 spent</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BLOG PREVIEW ===== */}
      <section className="section-padding bg-[var(--card-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="Pet Care Tips" title="From Our Blog" description="Expert advice, pet care tips, and heartwarming stories." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <motion.div key={post.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link href={`/blog/${post.id}`}>
                  <div className="glass-subtle overflow-hidden group cursor-pointer h-full flex flex-col">
                    <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                      <span className="text-5xl group-hover:scale-110 transition-transform">📖</span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <span className="text-xs font-medium text-primary uppercase tracking-wide">{post.category}</span>
                      <h3 className="font-bold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                      <p className="text-sm text-warm-gray flex-1">{post.excerpt}</p>
                      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--card-border)]">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{post.author.charAt(0)}</div>
                        <span className="text-xs text-warm-gray">{post.author}</span>
                        <span className="text-xs text-warm-gray ml-auto">{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 paw-pattern opacity-20" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-[var(--font-heading)]">
              Ready to Give Your Pet the Best?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join 50,000+ happy pet parents. Create your free account today and get 15% off your first order!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <motion.button whileHover={{ scale: 1.03 }} className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-cream transition-colors inline-flex items-center gap-2">
                  Get Started Free <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link href="/shop">
                <motion.button whileHover={{ scale: 1.03 }} className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors">
                  Browse Products
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
