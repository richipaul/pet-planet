'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  PawPrint, Mail, Phone, MapPin, ArrowRight, Heart,
} from 'lucide-react';
import { FaYoutube, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const footerLinks = {
  shop: [
    { label: 'Dog Food', href: '/shop?category=food&pet=dog' },
    { label: 'Cat Food', href: '/shop?category=food&pet=cat' },
    { label: 'Toys & Games', href: '/shop?category=toys' },
    { label: 'Accessories', href: '/shop?category=accessories' },
    { label: 'Health & Wellness', href: '/shop?category=health' },
  ],
  services: [
    { label: 'Grooming', href: '/services#grooming' },
    { label: 'Veterinary Care', href: '/services#veterinary' },
    { label: 'Training', href: '/services#training' },
    { label: 'Boarding', href: '/services#boarding' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
};

const socialLinks = [
  { icon: FaFacebook, href: '#', label: 'Facebook' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-primary to-secondary py-16 px-4 relative">
        <div className="absolute inset-0 paw-pattern opacity-30" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 font-[var(--font-heading)]">
              Join the PawPlanet Family! 🐾
            </h3>
            <p className="text-white/80 mb-8 max-w-lg mx-auto">
              Get exclusive deals, pet care tips, and early access to new products.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input type="email" placeholder="Enter your email..." className="flex-1 px-5 py-3.5 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder:text-white/60 border border-white/30 focus:outline-none focus:border-white/60 text-sm" />
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="px-6 py-3.5 bg-white text-primary font-bold rounded-xl hover:bg-cream transition-colors flex items-center justify-center gap-2 text-sm">
                Subscribe <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-dark text-white/70 pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            <div className="col-span-2 md:col-span-3 lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <PawPrint className="w-8 h-8 text-primary" fill="currentColor" />
                <span className="text-2xl font-bold"><span className="gradient-text">Paw</span><span className="text-white">Planet</span></span>
              </Link>
              <p className="text-sm leading-relaxed mb-6 max-w-sm">Your one-stop destination for premium pet care. From nutrition to grooming, we&apos;re here to keep every tail wagging.</p>
              <div className="space-y-3 text-sm">
                <a href="mailto:hello@pawplanet.com" className="flex items-center gap-2 hover:text-primary transition-colors"><Mail className="w-4 h-4 text-primary" />hello@pawplanet.com</a>
                <a href="tel:+18001234567" className="flex items-center gap-2 hover:text-primary transition-colors"><Phone className="w-4 h-4 text-primary" />1-800-PAW-LOVE</a>
                <div className="flex items-start gap-2"><MapPin className="w-4 h-4 text-primary mt-0.5" /><span>123 Pet Avenue, San Francisco, CA 94102</span></div>
              </div>
            </div>
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}><Link href={link.href} className="text-sm hover:text-primary transition-colors">{link.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">© {new Date().getFullYear()} PawPlanet. All rights reserved. Made with <Heart className="w-3 h-3 inline text-primary" fill="currentColor" /> for pets.</p>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <motion.a key={s.label} href={s.href} whileHover={{ scale: 1.15, y: -2 }} className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors" aria-label={s.label}>
                  <s.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
