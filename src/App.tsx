/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Wallpaper, Category, Style, Resolution } from './types';
import { BackgroundEffects } from './components/BackgroundEffects';
import { WallpaperCreator } from './components/WallpaperCreator';
import { WallpaperGallery } from './components/WallpaperGallery';
import { WallpaperEditor } from './components/WallpaperEditor';
import { GlassCard, GlassButton } from './components/GlassUI';
import { Sparkles, Globe, Heart, GalleryVertical as Gallery, Zap, Clock, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { enhancePrompt } from './services/aiService';
import { cn } from './lib/utils';

export default function App() {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [activeView, setActiveView] = useState<'create' | 'gallery' | 'favorites'>('create');
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingWallpaper, setEditingWallpaper] = useState<Wallpaper | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('lumina_wallpapers');
    if (saved) {
      try {
        setWallpapers(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved wallpapers");
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('lumina_wallpapers', JSON.stringify(wallpapers));
  }, [wallpapers]);

  const handleGenerate = async (data: Partial<Wallpaper>) => {
    setIsGenerating(true);
    try {
      const enhanced = await enhancePrompt(data.originalPrompt || '', data.category as Category, data.style as Style);
      
      // We use Pollinations.ai as a free, non-auth stable diffusion endpoint
      const seed = Math.floor(Math.random() * 1000000);
      const imageUrl = `https://pollinations.ai/p/${encodeURIComponent(enhanced)}?width=1080&height=1920&seed=${seed}&model=flux`;

      const newWallpaper: Wallpaper = {
        id: Math.random().toString(36).substring(7),
        url: imageUrl,
        prompt: enhanced,
        originalPrompt: data.originalPrompt || '',
        category: data.category as Category,
        style: data.style as Style,
        resolution: data.resolution as Resolution,
        createdAt: Date.now(),
        filters: {
          brightness: 100,
          contrast: 100,
          saturation: 100,
          blur: 0,
          glow: 0
        }
      };

      setWallpapers(prev => [newWallpaper, ...prev]);
      setActiveView('gallery');
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFavorite = (id: string) => {
    setWallpapers(prev => prev.map(wp => 
      wp.id === id ? { ...wp, isFavorite: !wp.isFavorite } : wp
    ));
  };

  const handleDelete = (id: string) => {
    setWallpapers(prev => prev.filter(wp => wp.id !== id));
  };

  const updateWallpaper = (id: string, updates: Partial<Wallpaper>) => {
    setWallpapers(prev => prev.map(wp => 
      wp.id === id ? { ...wp, ...updates } : wp
    ));
    if (editingWallpaper?.id === id) {
      setEditingWallpaper(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const filteredWallpapers = wallpapers.filter(wp => {
    const promptText = wp.originalPrompt?.toLowerCase() || '';
    const categoryText = wp.category?.toLowerCase() || '';
    const q = searchQuery.toLowerCase();
    const matchesSearch = promptText.includes(q) || categoryText.includes(q);
    
    if (activeView === 'favorites') return wp.isFavorite && matchesSearch;
    return matchesSearch;
  });

  return (
    <div className="min-h-screen text-slate-100 font-sans selection:bg-white/20">
      <BackgroundEffects />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-slate-950/20 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
             </div>
             <h1 className="text-xl font-bold tracking-tight uppercase">
                Lumina Studio
             </h1>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-md p-1 rounded-full border border-white/10">
             {[
               { id: 'create', icon: Sparkles, label: 'Studio' },
               { id: 'gallery', icon: Gallery, label: 'My Gallery' },
               { id: 'favorites', icon: Heart, label: 'Favorites' }
             ].map((item) => (
               <button
                 key={item.id}
                 onClick={() => setActiveView(item.id as any)}
                 className={cn(
                   "flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all",
                   activeView === item.id 
                    ? "bg-white text-slate-900 shadow-lg" 
                    : "text-white/50 hover:text-white"
                 )}
               >
                 <item.icon className="w-4 h-4" />
                 {item.label}
               </button>
             ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-white transition-colors" />
              <input 
                type="text" 
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-white/20 transition-all w-48 focus:w-64 placeholder:text-white/20"
              />
            </div>
            <GlassButton variant="secondary" className="p-2.5 rounded-full md:hidden">
              <Menu className="w-5 h-5" />
            </GlassButton>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeView === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="text-center space-y-4">
                 <motion.h2 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-5xl md:text-7xl font-bold tracking-tighter uppercase"
                 >
                   Imagine the <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Impossible.</span>
                 </motion.h2>
                 <p className="text-white/50 text-lg md:text-xl font-medium max-w-2xl mx-auto italic uppercase tracking-wider text-[10px]">
                   Aether Vision • High Resolution Intelligence
                 </p>
              </div>

              <WallpaperCreator onGenerate={handleGenerate} isGenerating={isGenerating} />
              
              <div className="pt-20">
                 <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                       <Zap className="w-5 h-5 text-yellow-500" /> Recent Creations
                    </h3>
                    {wallpapers.length > 0 && (
                      <button onClick={() => setActiveView('gallery')} className="text-blue-400 text-sm font-medium hover:underline">View All</button>
                    )}
                 </div>
                 <WallpaperGallery 
                    wallpapers={wallpapers.slice(0, 4)} 
                    onFavorite={handleFavorite}
                    onDelete={handleDelete}
                    onEdit={setEditingWallpaper}
                 />
              </div>
            </motion.div>
          )}

          {(activeView === 'gallery' || activeView === 'favorites') && (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                   <h2 className="text-4xl font-bold flex items-center gap-3">
                     {activeView === 'favorites' ? <Heart className="w-10 h-10 text-red-500 fill-current" /> : <Gallery className="w-10 h-10 text-blue-500" />}
                     {activeView === 'favorites' ? 'Your Favorites' : 'Studio Gallery'}
                   </h2>
                   <p className="text-white/40 mt-2">
                     {activeView === 'favorites' ? 'A curated collection of your most stunning pieces.' : 'All your generated wallpapers in one place.'}
                   </p>
                </div>
                <div className="flex gap-3">
                   <GlassButton onClick={() => setActiveView('create')} variant="primary" className="px-8">
                      <Sparkles className="w-4 h-4" /> Create New
                   </GlassButton>
                </div>
              </div>

              <WallpaperGallery 
                wallpapers={filteredWallpapers} 
                onFavorite={handleFavorite} 
                onDelete={handleDelete}
                onEdit={setEditingWallpaper}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Editor Modal */}
      <AnimatePresence>
        {editingWallpaper && (
          <WallpaperEditor 
            wallpaper={editingWallpaper}
            onUpdate={(updates) => updateWallpaper(editingWallpaper.id, updates)}
            onClose={() => setEditingWallpaper(null)}
          />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 mt-20">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-white/30 text-sm">
            <div className="flex items-center gap-2">
               <Globe className="w-5 h-5" />
               <span className="font-bold text-white/50">Lumina Studio</span>
               <span>© 2026 AI Visual Lab</span>
            </div>
            <div className="flex gap-8">
               <a href="#" className="hover:text-white transition-colors">Privacy</a>
               <a href="#" className="hover:text-white transition-colors">Terms</a>
               <a href="#" className="hover:text-white transition-colors">Documentation</a>
            </div>
            <div className="flex gap-4">
               {['WhatsApp', 'Instagram', 'LinkedIn', 'X'].map(s => (
                 <button key={s} className="hover:text-white transition-colors text-xs opacity-60 hover:opacity-100">{s}</button>
               ))}
            </div>
         </div>
      </footer>
    </div>
  );
}
