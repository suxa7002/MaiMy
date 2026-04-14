import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Image as ImageIcon, 
  Quote as QuoteIcon, 
  FileText, 
  LogOut, 
  Plus, 
  Trash2, 
  Save,
  LayoutDashboard
} from 'lucide-react';
import { storage } from '../services/storage';
import { GalleryItem, Quote, Biography } from '../types';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'gallery' | 'quotes' | 'bio'>('gallery');
  
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [bio, setBio] = useState<Biography | null>(null);

  useEffect(() => {
    if (!storage.isLoggedIn()) {
      navigate('/admin');
      return;
    }
    setGallery(storage.getGallery());
    setQuotes(storage.getQuotes());
    setBio(storage.getBio());
  }, [navigate]);

  const handleLogout = () => {
    storage.logout();
    navigate('/admin');
  };

  const saveGallery = (newGallery: GalleryItem[]) => {
    setGallery(newGallery);
    storage.saveGallery(newGallery);
  };

  const saveQuotes = (newQuotes: Quote[]) => {
    setQuotes(newQuotes);
    storage.saveQuotes(newQuotes);
  };

  const saveBio = (newBio: Biography) => {
    setBio(newBio);
    storage.saveBio(newBio);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[70vh]">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 space-y-2">
        <div className="flex items-center gap-3 px-4 py-6 mb-4">
          <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
            <LayoutDashboard size={20} />
          </div>
          <h2 className="text-xl font-bold tracking-tight">Dashboard</h2>
        </div>

        {[
          { id: 'gallery', name: 'Gallery', icon: ImageIcon },
          { id: 'quotes', name: 'Quotes', icon: QuoteIcon },
          { id: 'bio', name: 'Biography', icon: FileText },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
              activeTab === tab.id 
                ? 'bg-white text-black font-semibold' 
                : 'text-white/60 hover:bg-white/5'
            }`}
          >
            <tab.icon size={18} />
            {tab.name}
          </button>
        ))}

        <div className="pt-8 mt-8 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 rounded-3xl bg-white/5 border border-white/10 p-8 min-h-[600px]">
        <AnimatePresence mode="wait">
          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Manage Gallery</h3>
                <button
                  onClick={() => saveGallery([...gallery, { id: Date.now().toString(), url: 'https://picsum.photos/seed/' + Math.random() + '/800/1200', title: 'New Image' }])}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                >
                  <Plus size={18} />
                  Add Image
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {gallery.map((item) => (
                  <div key={item.id} className="group relative rounded-2xl bg-black/40 border border-white/10 p-4 space-y-4">
                    <img src={item.url} alt="" className="aspect-[3/4] w-full object-cover rounded-xl mb-4" />
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => saveGallery(gallery.map(g => g.id === item.id ? { ...g, title: e.target.value } : g))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-white/30"
                      placeholder="Title"
                    />
                    <input
                      type="text"
                      value={item.url}
                      onChange={(e) => saveGallery(gallery.map(g => g.id === item.id ? { ...g, url: e.target.value } : g))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono outline-none focus:border-white/30"
                      placeholder="Image URL"
                    />
                    <button
                      onClick={() => saveGallery(gallery.filter(g => g.id !== item.id))}
                      className="absolute top-6 right-6 p-2 rounded-lg bg-red-500/20 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/40"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'quotes' && (
            <motion.div
              key="quotes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Manage Quotes</h3>
                <button
                  onClick={() => saveQuotes([...quotes, { id: Date.now().toString(), text: 'New quote', context: 'Context' }])}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                >
                  <Plus size={18} />
                  Add Quote
                </button>
              </div>

              <div className="space-y-4">
                {quotes.map((quote) => (
                  <div key={quote.id} className="group relative rounded-2xl bg-black/40 border border-white/10 p-6 space-y-4">
                    <textarea
                      value={quote.text}
                      onChange={(e) => saveQuotes(quotes.map(q => q.id === quote.id ? { ...q, text: e.target.value } : q))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-white/30 min-h-[100px]"
                      placeholder="Quote text..."
                    />
                    <input
                      type="text"
                      value={quote.context}
                      onChange={(e) => saveQuotes(quotes.map(q => q.id === quote.id ? { ...q, context: e.target.value } : q))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-white/30"
                      placeholder="Context (e.g. To Sakuta)"
                    />
                    <button
                      onClick={() => saveQuotes(quotes.filter(q => q.id !== quote.id))}
                      className="absolute top-6 right-6 p-2 rounded-lg bg-red-500/20 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/40"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'bio' && bio && (
            <motion.div
              key="bio"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Edit Biography</h3>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-white/40">Main Content</label>
                <textarea
                  value={bio.content}
                  onChange={(e) => saveBio({ ...bio, content: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 min-h-[200px] leading-relaxed"
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white/40">Timeline Events</label>
                  <button
                    onClick={() => saveBio({ ...bio, timeline: [...bio.timeline, { year: 'Year', event: 'Event description' }] })}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 text-xs transition-colors"
                  >
                    <Plus size={14} />
                    Add Event
                  </button>
                </div>
                
                <div className="space-y-4">
                  {bio.timeline.map((item, index) => (
                    <div key={index} className="flex gap-4 items-start group">
                      <input
                        type="text"
                        value={item.year}
                        onChange={(e) => {
                          const newTimeline = [...bio.timeline];
                          newTimeline[index].year = e.target.value;
                          saveBio({ ...bio, timeline: newTimeline });
                        }}
                        className="w-32 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-white/30"
                        placeholder="Year"
                      />
                      <input
                        type="text"
                        value={item.event}
                        onChange={(e) => {
                          const newTimeline = [...bio.timeline];
                          newTimeline[index].event = e.target.value;
                          saveBio({ ...bio, timeline: newTimeline });
                        }}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-white/30"
                        placeholder="Event description"
                      />
                      <button
                        onClick={() => {
                          const newTimeline = bio.timeline.filter((_, i) => i !== index);
                          saveBio({ ...bio, timeline: newTimeline });
                        }}
                        className="p-2 rounded-lg bg-red-500/20 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
