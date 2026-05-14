import React, { useState } from 'react';
import { Wallpaper, Category } from '../types';
import { GlassCard, GlassButton } from './GlassUI';
import { Heart, Download, Share2, Trash2, Expand, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface GalleryProps {
  wallpapers: Wallpaper[];
  onFavorite: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (wallpaper: Wallpaper) => void;
}

export const WallpaperGallery: React.FC<GalleryProps> = ({ wallpapers, onFavorite, onDelete, onEdit }) => {
  if (wallpapers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-white/30 space-y-4">
        <Expand className="w-16 h-16 opacity-20" />
        <p className="text-xl font-medium">Your studio is empty. Start creating!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence mode="popLayout">
        {wallpapers.map((wp) => (
          <motion.div
            key={wp.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="group relative"
          >
            <div className="relative aspect-[9/16] rounded-[32px] overflow-hidden border border-white/20 group-hover:border-white/40 transition-all duration-500 shadow-2xl shadow-blue-900/10">
              <img 
                src={wp.url} 
                alt={wp.prompt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{
                  filter: `
                    brightness(${wp.filters?.brightness || 100}%) 
                    contrast(${wp.filters?.contrast || 100}%) 
                    saturate(${wp.filters?.saturation || 100}%) 
                    blur(${wp.filters?.blur || 0}px)
                  `
                }}
              />
              
              {/* Overlay Content */}
              {wp.overlay?.text && (
                <div className={cn(
                  "absolute inset-0 p-6 flex flex-col justify-center text-center pointer-events-none",
                  wp.overlay.position === 'top' && 'justify-start pt-12',
                  wp.overlay.position === 'center' && 'justify-center',
                  wp.overlay.position === 'bottom' && 'justify-end pb-12'
                )}>
                  <p 
                    className="text-white drop-shadow-2xl"
                    style={{ 
                      fontFamily: wp.overlay.font || 'Inter',
                      color: wp.overlay.color || 'white',
                      fontSize: 'min(5vw, 2rem)'
                    }}
                  >
                    {wp.overlay.text}
                  </p>
                </div>
              )}

              {/* Action Overlays */}
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                 <div className="flex gap-2">
                   <GlassButton onClick={() => onEdit(wp)} className="flex-1 py-2 text-sm">
                      <Filter className="w-4 h-4" /> Edit
                   </GlassButton>
                   <GlassButton 
                     onClick={() => onFavorite(wp.id)} 
                     variant="secondary" 
                     className={cn("p-2", wp.isFavorite && "text-red-500")}
                   >
                      <Heart className={cn("w-4 h-4", wp.isFavorite && "fill-current")} />
                   </GlassButton>
                 </div>
                 <div className="flex gap-2 mt-2">
                    <GlassButton variant="secondary" className="flex-1 py-1.5 text-xs">
                       <Download className="w-3.5 h-3.5" /> HD
                    </GlassButton>
                    <GlassButton variant="secondary" onClick={() => onDelete(wp.id)} className="p-2 text-white/40 hover:text-red-400">
                       <Trash2 className="w-3.5 h-3.5" />
                    </GlassButton>
                 </div>
              </div>
            </div>
            <div className="mt-3 px-1">
               <p className="text-white/40 text-[10px] uppercase font-bold tracking-tighter">{wp.category} • {wp.style}</p>
               <p className="text-white/80 text-xs truncate mt-1">{wp.originalPrompt}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
