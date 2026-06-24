'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, Shield, Star, Users, Clock } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import { services } from '@/data/services';
import { ServiceCategory } from '@/types';

const serviceCategories: { id: ServiceCategory | 'all'; label: string; emoji: string }[] = [
  { id: 'all', label: 'All Services', emoji: '🐾' },
  { id: 'grooming', label: 'Grooming', emoji: '✨' },
  { id: 'veterinary', label: 'Veterinary', emoji: '🩺' },
  { id: 'training', label: 'Training', emoji: '🎓' },
  { id: 'boarding', label: 'Boarding', emoji: '🏨' },
  { id: 'daycare', label: 'Daycare', emoji: '🌞' },
];

export default function ServicesPageContent() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filtered = activeCategory === 'all'
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-secondary/5 to-cream overflow-hidden">
        <div className="absolute inset-0 paw-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <SectionTitle
            subtitle="Pet Care Services"
            title="Expert Care Your Pet Deserves"
            description="From grooming to vet visits, our certified professionals provide top-notch care tailored to your pet's needs."
          />
          <div className="flex justify-center gap-4 mt-8 flex-wrap">
            <motion.a whileHover={{ scale: 1.03 }} href="tel:+18001234567" className="btn-primary">
              <Phone className="w-4 h-4" /> Call to Book
            </motion.a>
            <motion.button whileHover={{ scale: 1.03 }} className="btn-secondary">
              <Calendar className="w-4 h-4" /> Book Online
            </motion.button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 border-b border-[var(--card-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Users, value: '15K+', label: 'Pets Served' },
              { icon: Star, value: '4.9', label: 'Average Rating' },
              { icon: Shield, value: '100%', label: 'Certified Staff' },
              { icon: Clock, value: '7 Days', label: 'Open Weekly' },
            ].map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-warm-gray">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {serviceCategories.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : 'glass-subtle text-stone hover:text-primary'
                }`}
              >
                {cat.emoji} {cat.label}
              </motion.button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding bg-[var(--card-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="How It Works" title="Booking Made Simple" description="Three easy steps to get your pet the care they need." />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Choose a Service', desc: 'Browse our services and pick what your pet needs.', emoji: '📋' },
              { step: '02', title: 'Book a Time', desc: 'Select a convenient date and time that works for you.', emoji: '📅' },
              { step: '03', title: 'Drop Off & Relax', desc: 'Bring your pet in and let our experts do the rest!', emoji: '✅' },
            ].map((s, i) => (
              <motion.div key={s.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center glass-subtle p-8">
                <span className="text-5xl mb-4 block">{s.emoji}</span>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Step {s.step}</span>
                <h3 className="text-xl font-bold text-foreground mt-2 mb-3">{s.title}</h3>
                <p className="text-sm text-warm-gray">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-primary-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 paw-pattern opacity-20" />
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Pamper Your Pet?</h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">Book your first appointment today and get 20% off any service!</p>
          <motion.button whileHover={{ scale: 1.03 }} className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-cream transition-colors inline-flex items-center gap-2">
            <Calendar className="w-5 h-5" /> Book Now — 20% Off
          </motion.button>
        </div>
      </section>
    </main>
  );
}
