import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from '../hooks/useTranslation';
import { Quote } from '../types';

export const QuoteSlider: React.FC = () => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const quotes = useMemo(() => t('quotes_data') as unknown as Quote[], [t]);

  useEffect(() => {
    if (!Array.isArray(quotes) || quotes.length === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quotes]);

  if (!Array.isArray(quotes) || quotes.length === 0) return null;
  return (
    <div className="relative w-full max-w-4xl mx-auto py-20 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="text-center px-12"
        >
          <p className="text-3xl md:text-4xl font-light italic leading-relaxed mb-8 text-white/90">
            "{quotes[index].text}"
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-sm font-mono uppercase tracking-[0.3em] text-white/40">
              {quotes[index].context}
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="flex justify-center gap-2 mt-12">
        {quotes.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              i === index ? 'w-8 bg-white' : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
