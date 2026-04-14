import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, BookOpen, Clock, Heart, Send } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export const Media: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto space-y-32 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h2 className="text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
          {t('media.title')}
        </h2>
        <div className="h-1 w-24 bg-purple-500 mx-auto rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
      </motion.div>

      {/* Adolescence Syndrome Section */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <span className="text-purple-400 font-mono tracking-[0.3em] uppercase text-sm">
                {t('media.syndrome_subtitle')}
              </span>
              <h3 className="text-4xl font-bold">{t('media.syndrome_title')}</h3>
            </div>
            <p className="text-xl text-white/60 leading-relaxed font-light italic border-l-2 border-purple-500/30 pl-6">
              {t('media.syndrome_desc')}
            </p>
            <div className="grid grid-cols-1 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 text-white/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                  <span>{t(`media.syndrome_point${i}`)}</span>
                </div>
              ))}
            </div>
            <p className="text-2xl font-serif italic text-white/90 pt-4">
              {t('media.syndrome_quote')}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-[3rem] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent mix-blend-overlay z-10" />
            <img
              src="https://picsum.photos/seed/syndrome/800/800"
              alt="Syndrome"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-[3rem]" />
          </motion.div>
        </div>
      </section>

      {/* Daily Life Section */}
      <section className="space-y-16">
        <div className="flex items-center gap-6">
          <h3 className="text-3xl font-bold">{t('media.daily_title')}</h3>
          <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Sparkles, key: 'morning' },
            { icon: BookOpen, key: 'library' },
            { icon: Clock, key: 'walk' }
          ].map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              <item.icon className="w-10 h-10 text-purple-400 mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold mb-3">{t(`media.daily_${item.key}_title`)}</h4>
              <p className="text-white/50 leading-relaxed font-light">
                {t(`media.daily_${item.key}_desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Memories Section */}
      <section className="space-y-16">
        <div className="flex items-center gap-6">
          <div className="flex-1 h-px bg-gradient-to-l from-white/20 to-transparent" />
          <h3 className="text-3xl font-bold">{t('media.memories_title')}</h3>
        </div>
        <div className="space-y-12">
          {[
            { key: 'first', img: 'https://picsum.photos/seed/first/1200/400' },
            { key: 'confession', img: 'https://picsum.photos/seed/confession/1200/400' },
            { key: 'reunion', img: 'https://picsum.photos/seed/reunion/1200/400' }
          ].map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-[2rem] overflow-hidden group"
            >
              <img
                src={item.img}
                alt={item.key}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h4 className="text-2xl font-bold mb-2">{t(`media.memories_${item.key}_title`)}</h4>
                <p className="text-white/70 font-light max-w-2xl">
                  {t(`media.memories_${item.key}_desc`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fan Messages Section */}
      <section className="relative py-20 px-8 rounded-[3rem] bg-gradient-to-br from-purple-900/20 to-transparent border border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full" />
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-12">
          <h3 className="text-3xl font-bold">{t('media.fans_title')}</h3>
          <div className="space-y-8">
            <p className="text-xl italic text-white/80 font-light">
              {t('media.fans_msg1')}
            </p>
            <p className="text-xl italic text-white/80 font-light">
              {t('media.fans_msg2')}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold transition-shadow hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            <Send size={18} />
            {t('media.fans_leave')}
          </motion.button>
        </div>
      </section>

      {/* Footer Quote */}
      <footer className="text-center pt-20 space-y-8 border-t border-white/5">
        <p className="text-white/30 font-mono uppercase tracking-[0.5em] text-xs">
          {t('media.footer_dedicated')}
        </p>
        <p className="text-3xl font-serif italic text-white/90">
          {t('media.footer_quote')}
        </p>
      </footer>
    </div>
  );
};
