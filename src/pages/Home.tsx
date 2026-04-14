import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { QuoteSlider } from '../components/QuoteSlider';
import { storage } from '../services/storage';

export const Home: React.FC = () => {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  const galleryPreview = storage.getGallery().slice(0, 4);

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] text-center">
        <motion.div style={{ y: y1, opacity }} className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full animate-pulse" />
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative mb-12 group"
        >
          <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full transition-all group-hover:bg-white/20" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="https://picsum.photos/seed/mai-hero-2/800/800"
              alt="Mai Sakurajima"
              className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute -top-4 -right-4 p-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 animate-bounce">
            <Sparkles className="text-purple-400" size={24} />
          </div>
        </motion.div>

        <motion.div style={{ y: y2 }} className="relative z-10">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-7xl md:text-9xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white via-white to-white/20 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            {t('home.hero_title')}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-white/50 max-w-2xl mb-12 leading-relaxed font-light tracking-wide"
          >
            {t('home.hero_subtitle')}
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link
              to="/biography"
              className="group relative flex items-center gap-3 px-10 py-5 bg-white text-black rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              {t('common.explore')}
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/gallery"
              className="px-10 py-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full font-bold transition-all hover:bg-white/10 hover:border-white/20"
            >
              {t('common.view_gallery')}
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Quotes Slider Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-sm font-mono uppercase tracking-[0.5em] text-white/30 mb-4">
              {t('home.featured_quotes')}
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
          <QuoteSlider />
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">{t('home.gallery_preview')}</h2>
            <div className="h-1 w-20 bg-purple-500 rounded-full" />
          </div>
          <Link to="/gallery" className="text-white/40 hover:text-white transition-colors flex items-center gap-2 group">
            {t('common.view_gallery')}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {galleryPreview.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <img
                src={item.url}
                alt=""
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
