import React from 'react';
import { motion } from 'motion/react';
import { useTranslation } from '../hooks/useTranslation';

export const Biography: React.FC = () => {
  const { t } = useTranslation();

  const timeline = [
    { year: t('bio.event_1_year'), event: t('bio.event_1_text') },
    { year: t('bio.event_2_year'), event: t('bio.event_2_text') },
    { year: t('bio.event_3_year'), event: t('bio.event_3_text') },
    { year: t('bio.event_4_year'), event: t('bio.event_4_text') },
    { year: t('bio.event_5_year'), event: t('bio.event_5_text') },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-5xl font-bold mb-12 tracking-tight"
      >
        {t('bio.title')}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="prose prose-invert max-w-none mb-20"
      >
        <p className="text-2xl text-white/80 leading-relaxed font-light">
          {t('bio.content')}
        </p>
      </motion.div>

      <div className="space-y-16">
        <div className="flex items-center gap-6 mb-12">
          <h3 className="text-3xl font-bold">{t('bio.timeline')}</h3>
          <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
        </div>
        
        <div className="relative border-l border-white/10 ml-6 space-y-16">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-12"
            >
              <div className="absolute left-[-6px] top-3 w-3 h-3 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
              <span className="text-sm font-mono text-purple-400 uppercase tracking-[0.4em] mb-3 block">
                {item.year}
              </span>
              <p className="text-xl text-white/90 font-light leading-relaxed">
                {item.event}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
