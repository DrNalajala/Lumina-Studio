import React, { useState, useEffect } from 'react';
import { Wallpaper, Category, Style, Resolution } from '../types';
import { CATEGORIES, STYLES, RESOLUTIONS } from '../constants';
import { GlassCard, GlassButton } from './GlassUI';
import { Sparkles, Download, Heart, Share2, Wand2, ArrowLeft, RefreshCw, Sliders, Type, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { enhancePrompt } from '../services/aiService';
import { cn } from '../lib/utils';

interface CreatorProps {
  onGenerate: (wallpaper: Partial<Wallpaper>) => void;
  isGenerating: boolean;
}

export const WallpaperCreator: React.FC<CreatorProps> = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState<Category>('Nature');
  const [style, setStyle] = useState<Style>('Cinematic');
  const [resolution, setResolution] = useState<Resolution>('Desktop');

  const handleGenerate = async () => {
    if (!prompt.trim() && !isGenerating) return;
    
    onGenerate({
      originalPrompt: prompt,
      category,
      style,
      resolution
    });
  };

  return (
    <div className="space-y-8">
      <div className="relative group">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your dream wallpaper... (e.g., 'A bioluminescent jellyfish floating in deep space')"
          className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all resize-none text-lg"
        />
        <div className="absolute bottom-4 right-4 flex gap-2">
           <GlassButton 
             onClick={handleGenerate} 
             disabled={isGenerating || !prompt.trim()}
             className="px-8 bg-indigo-600 hover:bg-indigo-500 border-none text-white shadow-xl shadow-indigo-950/40"
           >
             {isGenerating ? (
               <RefreshCw className="w-5 h-5 animate-spin" />
             ) : (
               <>
                 <Sparkles className="w-5 h-5" />
                 Generate
               </>
             )}
           </GlassButton>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Categories */}
        <div className="space-y-4">
          <h3 className="text-white/60 font-medium px-1 uppercase tracking-wider text-xs">Category</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-2 lg:grid-cols-2 gap-3">
             {CATEGORIES.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => setCategory(cat.label)}
                  className={cn(
                    "flex flex-col items-center gap-3 p-4 rounded-xl border transition-all relative overflow-hidden group",
                    category === cat.label 
                      ? "border-white/40 bg-white/10" 
                      : "border-white/5 bg-white/5 hover:border-white/20 hover:bg-white/10"
                  )}
                >
                  <div className={cn("p-2 rounded-lg bg-gradient-to-br", cat.color)}>
                    <cat.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-white/80">{cat.label}</span>
                </button>
             ))}
          </div>
        </div>

        {/* Styles & Resolution */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-white/60 font-medium px-1 uppercase tracking-wider text-xs">Style</h3>
            <div className="flex flex-wrap gap-2">
              {STYLES.map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                    style === s 
                      ? "bg-white text-black border-white" 
                      : "bg-white/5 text-white/60 border-white/5 hover:border-white/20 hover:text-white"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-white/60 font-medium px-1 uppercase tracking-wider text-xs">Resolution</h3>
            <div className="flex flex-wrap gap-3">
              {RESOLUTIONS.map((res) => (
                <button
                  key={res.label}
                  onClick={() => setResolution(res.label)}
                  className={cn(
                    "flex-1 min-w-[100px] p-3 rounded-xl border transition-all text-center",
                    resolution === res.label 
                      ? "bg-white/10 border-white/40 text-white" 
                      : "bg-white/5 border-white/5 text-white/40 hover:border-white/20 hover:text-white"
                  )}
                >
                  <div className="text-sm font-bold">{res.label}</div>
                  <div className="text-[10px] opacity-60">{res.width}x{res.height}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
