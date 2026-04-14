import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Filter, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { storage } from '../services/storage';
import { GalleryItem } from '../types';
import { useTranslation } from '../hooks/useTranslation';

export const Gallery: React.FC = () => {
  const { t } = useTranslation();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  
  const gallery = storage.getGallery();
  
  const filteredGallery = useMemo(() => {
    return gallery.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || item.description?.toLowerCase().includes(category.toLowerCase());
      return matchesSearch && matchesCategory;
    });
  }, [gallery, search, category]);

  const selectedIndex = gallery.findIndex(item => item.id === selectedId);
  const selectedImage = selectedId ? gallery[selectedIndex] : null;

  const navigate = (dir: number) => {
    const nextIndex = (selectedIndex + dir + gallery.length) % gallery.length;
    setSelectedId(gallery[nextIndex].id);
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-5xl font-bold mb-4 tracking-tight">{t('gallery.title')}</h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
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

          <div className="flex bg-white/5 backdrop-blur-xl border border-white/10 rounded-full p-1">
            {['all', 'anime', 'scenes', 'fanart'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  category === cat ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white'
                }`}
              >
                {t(`gallery.${cat}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredGallery.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedId(item.id)}
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[2rem] bg-white/5 border border-white/10 hover:border-white/30 transition-all"
            >
              <img
                src={item.url}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex flex-col justify-end p-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  className="space-y-2"
                >
                  <h3 className="text-2xl font-bold leading-tight">{item.title}</h3>
                  {item.description && <p className="text-sm text-white/50 line-clamp-2">{item.description}</p>}
                  <div className="pt-4">
                    <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <Maximize2 size={18} />
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-12"
            onClick={() => setSelectedId(null)}
          >
            <button className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors z-[110]">
              <X size={40} />
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-8 top-1/2 -translate-y-1/2 h-16 w-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all z-[110]"
            >
              <ChevronLeft size={32} />
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-8 top-1/2 -translate-y-1/2 h-16 w-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all z-[110]"
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              layoutId={selectedId}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-[0_0_100px_rgba(0,0,0,0.5)]"
                referrerPolicy="no-referrer"
              />
              <div className="mt-8 text-center max-w-2xl">
                <h3 className="text-4xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-white/40 text-lg">{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
