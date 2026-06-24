'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';

const contactInfo = [
  { icon: Phone, title: 'Call Us', details: '1-800-PAW-LOVE', sub: 'Mon-Fri 8am-8pm EST' },
  { icon: Mail, title: 'Email Us', details: 'hello@pawplanet.com', sub: 'We reply within 24 hours' },
  { icon: MapPin, title: 'Visit Us', details: '123 Pet Avenue', sub: 'San Francisco, CA 94102' },
];

export default function ContactPageContent() {
  return (
    <main className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-cream to-secondary/5 overflow-hidden">
        <div className="absolute inset-0 paw-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <SectionTitle
            subtitle="Get In Touch"
            title="We'd Love to Hear from You"
            description="Whether you have a question about our products, need help with an order, or just want to share a cute picture of your pet — we're here!"
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, i) => (
                    <motion.div
                      key={info.title}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{info.title}</h4>
                        <p className="text-primary font-medium mt-1">{info.details}</p>
                        <p className="text-sm text-warm-gray">{info.sub}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="glass-subtle p-6 rounded-2xl bg-primary/5">
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle className="w-6 h-6 text-primary" />
                  <h4 className="font-bold text-foreground">Live Chat Support</h4>
                </div>
                <p className="text-sm text-warm-gray mb-4">Need immediate assistance? Our AI pet assistant and human support team are online 24/7.</p>
                <button className="btn-secondary w-full justify-center py-2.5">Start Chat</button>
              </div>
            </div>

            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass p-8 md:p-10"
              >
                <h3 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-foreground">First Name</label>
                      <input type="text" id="firstName" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-[var(--card-border)] focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-foreground">Last Name</label>
                      <input type="text" id="lastName" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-[var(--card-border)] focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Doe" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
                    <input type="email" id="email" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-[var(--card-border)] focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="john@example.com" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">Subject</label>
                    <select id="subject" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-[var(--card-border)] focus:outline-none focus:ring-2 focus:ring-primary/30 text-stone">
                      <option>General Inquiry</option>
                      <option>Order Support</option>
                      <option>Product Question</option>
                      <option>Service Booking</option>
                      <option>Feedback</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                    <textarea id="message" rows={5} className="w-full px-4 py-3 rounded-xl bg-white/50 border border-[var(--card-border)] focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="How can we help you today?"></textarea>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full justify-center py-4 text-base"
                    type="button"
                  >
                    Send Message <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
