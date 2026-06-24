'use client';

import { motion } from 'framer-motion';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  center?: boolean;
}

export default function SectionTitle({ subtitle, title, description, center = true }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${center ? 'text-center' : ''}`}
    >
      {subtitle && (
        <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground font-[var(--font-heading)] mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-warm-gray max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
      <div className={`mt-4 flex items-center gap-2 ${center ? 'justify-center' : ''}`}>
        <div className="w-12 h-1 rounded-full bg-primary" />
        <div className="w-3 h-3 rounded-full bg-secondary" />
        <div className="w-12 h-1 rounded-full bg-primary" />
      </div>
    </motion.div>
  );
}
