'use client';

import { motion } from 'framer-motion';
import { Heart, Target, Eye, Sparkles, Award, Users, Globe, Leaf } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const team = [
  { name: 'Dr. Sarah Mitchell', role: 'Founder & CEO', emoji: '👩‍⚕️', bio: 'Veterinarian with 15 years of experience and a passion for AI-driven pet care.' },
  { name: 'James Park', role: 'CTO', emoji: '👨‍💻', bio: 'Former Google engineer. Builds the AI that powers personalized pet recommendations.' },
  { name: 'Emily Rodriguez', role: 'Head of Pet Nutrition', emoji: '👩‍🔬', bio: 'PhD in Animal Nutrition. Curates every product in our food catalog.' },
  { name: 'David Chen', role: 'Lead Groomer', emoji: '✂️', bio: '10+ years of professional grooming. Certified by the National Dog Groomers Association.' },
  { name: 'Priya Patel', role: 'Head Trainer', emoji: '🎓', bio: 'Certified dog trainer specializing in positive reinforcement and behavioral therapy.' },
  { name: 'Alex Johnson', role: 'Customer Experience', emoji: '💬', bio: 'Pet parent of 3 rescues. Ensures every customer feels like family.' },
];

const values = [
  { icon: Heart, title: 'Pet-First Philosophy', desc: 'Every decision starts with "Is this best for the pet?" — from product sourcing to service standards.' },
  { icon: Sparkles, title: 'Innovation', desc: 'We use AI and data science to personalize care, predict health needs, and recommend smarter.' },
  { icon: Leaf, title: 'Sustainability', desc: 'Eco-friendly packaging, sustainable sourcing, and carbon-neutral shipping by 2027.' },
  { icon: Globe, title: 'Community', desc: 'We donate 1% of revenue to animal shelters and partner with 50+ rescue organizations.' },
];

export default function AboutPageContent() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-cream to-secondary/5 overflow-hidden">
        <div className="absolute inset-0 paw-pattern" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Heart className="w-4 h-4" /> Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-heading)] mb-6">
              We&apos;re Building the Future of <span className="gradient-text">Pet Care</span>
            </h1>
            <p className="text-lg text-warm-gray max-w-2xl mx-auto leading-relaxed">
              Born from a veterinarian&apos;s vision, PawPlanet combines cutting-edge AI with genuine love for animals to create the world&apos;s most personalized pet care platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeInUp} className="glass-subtle p-8 md:p-10">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-warm-gray leading-relaxed">
                To make premium pet care accessible, personalized, and delightful for every pet parent. We believe every animal deserves the best nutrition, expert care, and products tailored to their unique needs.
              </p>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="glass-subtle p-8 md:p-10">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-secondary-dark" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-warm-gray leading-relaxed">
                A world where technology and compassion unite to give every pet a healthier, happier life. We&apos;re pioneering AI-driven pet care to predict needs before they arise and connect pet parents with the perfect products and services.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-dark to-dark-surface text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '2022', label: 'Founded' },
              { value: '50K+', label: 'Happy Pets' },
              { value: '120+', label: 'Team Members' },
              { value: '98%', label: 'Satisfaction Rate' },
            ].map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <p className="text-4xl font-bold gradient-text mb-2">{s.value}</p>
                <p className="text-white/60 text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="What We Stand For" title="Our Core Values" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-subtle p-6 text-center group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                  <v.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-warm-gray">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-[var(--card-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle subtitle="The People Behind PawPlanet" title="Meet Our Team" description="A passionate team of veterinarians, engineers, and pet lovers." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-subtle p-6 text-center group hover:-translate-y-1 transition-transform">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-4 text-4xl">
                  {member.emoji}
                </div>
                <h3 className="font-bold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-xs text-warm-gray">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <SectionTitle subtitle="Recognition" title="Awards & Partners" />
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            {[
              { label: 'Best Pet Tech Startup 2025', icon: '🏆' },
              { label: 'ASPCA Partner', icon: '🤝' },
              { label: 'Green Business Certified', icon: '🌿' },
              { label: 'Inc. 5000 Fastest Growing', icon: '📈' },
              { label: 'Vet-Recommended Platform', icon: '🩺' },
            ].map((a, i) => (
              <motion.div key={a.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-subtle px-6 py-4 flex items-center gap-3">
                <span className="text-2xl">{a.icon}</span>
                <span className="text-sm font-medium text-foreground">{a.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
