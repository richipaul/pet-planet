'use client';

import { motion } from 'framer-motion';
import { Clock, DollarSign, Check } from 'lucide-react';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  index?: number;
}

const categoryGradients: Record<string, string> = {
  grooming: 'from-pink-200 via-rose-100 to-purple-100',
  veterinary: 'from-emerald-200 via-green-100 to-teal-100',
  training: 'from-blue-200 via-indigo-100 to-violet-100',
  boarding: 'from-amber-200 via-orange-100 to-yellow-100',
  daycare: 'from-sky-200 via-cyan-100 to-blue-100',
};

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="glass-subtle overflow-hidden transition-all duration-500 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 h-full flex flex-col">
        {/* Icon Header */}
        <div className={`relative h-40 bg-gradient-to-br ${categoryGradients[service.category] || 'from-gray-200 to-gray-100'} flex items-center justify-center overflow-hidden`}>
          <span className="text-6xl group-hover:scale-125 transition-transform duration-500">
            {service.icon}
          </span>
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[var(--card-bg)] to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {service.name}
          </h3>
          <p className="text-sm text-warm-gray mb-4 leading-relaxed flex-1">
            {service.description}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 mb-4 text-sm">
            <div className="flex items-center gap-1.5 text-warm-gray">
              <Clock className="w-4 h-4 text-primary" />
              {service.duration}
            </div>
            <div className="flex items-center gap-1.5 text-primary font-bold">
              <DollarSign className="w-4 h-4" />
              {service.price}
            </div>
          </div>

          {/* Features */}
          <ul className="space-y-1.5 mb-5">
            {service.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-center gap-2 text-xs text-warm-gray">
                <Check className="w-3.5 h-3.5 text-success flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full justify-center text-sm py-2.5"
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
