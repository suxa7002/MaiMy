import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from '../hooks/useTranslation';
import { Relationship } from '../types';

export const Relationships: React.FC = () => {
  const { t } = useTranslation();

  const relationships = useMemo(() => {
    const data = t('relationships_data') as unknown as Relationship[];
    if (!Array.isArray(data)) return [];
    
    // Merge with static images from constants if needed, but here we can just use the data
    // For simplicity, I'll assume the images are in the data or I can map them
    const images = [
      'https://picsum.photos/seed/sakuta/400/400',
      'https://picsum.photos/seed/kaede/400/400',
      'https://picsum.photos/seed/nodoka/400/400'
    ];
    
    return data.map((item, i) => ({
      ...item,
      imageUrl: images[i] || 'https://picsum.photos/seed/default/400/400'
    }));
  }, [t]);

  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-5xl font-bold mb-12 tracking-tight"
      >
        {t('relationships.title')}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {relationships.map((person, index) => (
          <motion.div
            key={person.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-[2.5rem] bg-white/5 border border-white/10 p-8 transition-all hover:bg-white/10 hover:border-white/30"
          >
            <div className="mb-8 overflow-hidden rounded-3xl aspect-square shadow-2xl">
              <img
                src={person.imageUrl}
                alt={person.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-3xl font-bold mb-2">{person.name}</h3>
            <span className="text-sm font-mono text-purple-400 uppercase tracking-[0.3em] mb-6 block">
              {person.role}
            </span>
            <p className="text-white/50 leading-relaxed font-light text-lg">
              {person.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
