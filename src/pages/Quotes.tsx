import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote as QuoteIcon, Heart, Search } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { Quote } from '../types';

export const Quotes: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('mai_fav_quotes');
    return saved ? JSON.parse(saved) : [];
  });
  const [showOnlyFavs, setShowOnlyFavs] = useState(false);

  const quotes = useMemo(() => t('quotes_data') as unknown as Quote[], [t]);

  const toggleFavorite = (id: string) => {
    const newFavs = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('mai_fav_quotes', JSON.stringify(newFavs));
  };

  const filteredQuotes = useMemo(() => {
    if (!Array.isArray(quotes)) return [];
    return quotes.filter(q => {
      const matchesSearch = q.text.toLowerCase().includes(search.toLowerCase()) || 
                           q.context?.toLowerCase().includes(search.toLowerCase());
      const matchesFav = !showOnlyFavs || favorites.includes(q.id);
      return matchesSearch && matchesFav;
    });
  }, [quotes, search, favorites, showOnlyFavs]);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-5xl font-bold mb-4 tracking-tight">{t('quotes.title')}</h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />
        </motion.div>

        <div className="flex flex-wrap gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-white/60 transition-colors" size={18} />
            <input
              type="text"
              placeholder={t('common.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 outline-none focus:border-white/30 transition-all w-full md:w-64 backdrop-blur-xl"
            />
          </div>

          <button
            onClick={() => setShowOnlyFavs(!showOnlyFavs)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all ${
              showOnlyFavs 
                ? 'bg-pink-500 border-pink-500 text-white shadow-[0_0_20px_rgba(236,72,153,0.4)]' 
                : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
            }`}
          >
            <Heart size={18} fill={showOnlyFavs ? "currentColor" : "none"} />
            {t('quotes.favorites')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredQuotes.map((quote, index) => {
            const isFav = favorites.includes(quote.id);
            return (
              <motion.div
                layout
                key={quote.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative p-10 rounded-[2.5rem] bg-white/5 border border-white/10 overflow-hidden backdrop-blur-xl hover:border-white/30 transition-all hover:shadow-[0_0_50px_rgba(255,255,255,0.05)]"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 transition-opacity group-hover:opacity-10">
                  <QuoteIcon size={120} />
                </div>
                
                <p className="text-3xl font-light leading-relaxed mb-8 relative z-10 italic text-white/90">
                  "{quote.text}"
                </p>
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="h-px w-10 bg-white/20" />
                    <span className="text-sm text-white/30 font-mono uppercase tracking-[0.3em]">
                      {quote.context}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleFavorite(quote.id)}
                    className={`p-3 rounded-full transition-all ${
                      isFav 
                        ? 'bg-pink-500/20 text-pink-500' 
                        : 'bg-white/5 text-white/20 hover:bg-white/10 hover:text-white/60'
                    }`}
                  >
                    <Heart size={24} fill={isFav ? "currentColor" : "none"} />
                  </button>
                </div>

                {/* Decorative Glow */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
