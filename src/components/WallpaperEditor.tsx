import React, { useState } from 'react';
import { Wallpaper } from '../types';
import { FONTS } from '../constants';
import { GlassCard, GlassButton } from './GlassUI';
import { ArrowLeft, Save, Sliders, Type, Download, Share2, Palette, Wand2, RefreshCw, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { generateQuote } from '../services/aiService';

interface EditorProps {
  wallpaper: Wallpaper;
  onUpdate: (updates: Partial<Wallpaper>) => void;
  onClose: () => void;
}

export const WallpaperEditor: React.FC<EditorProps> = ({ wallpaper, onUpdate, onClose }) => {
  const [activeTab, setActiveTab] = useState<'adjust' | 'text' | 'palette'>('adjust');
  const [isGeneratingQuote, setIsGeneratingQuote] = useState(false);

  const updateFilters = (key: string, value: number) => {
    onUpdate({
      filters: {
        ...(wallpaper.filters || { brightness: 100, contrast: 100, saturation: 100, blur: 0, glow: 0 }),
        [key]: value
      }
    });
  };

  const updateOverlay = (key: string, value: string) => {
    onUpdate({
      overlay: {
        ...(wallpaper.overlay || { text: '', font: 'Inter', color: 'white', position: 'center' }),
        [key]: value
      }
    });
  };

  const handleGenerateQuote = async () => {
    setIsGeneratingQuote(true);
    try {
      const quote = await generateQuote(wallpaper.category, wallpaper.style);
      updateOverlay('text', quote);
    } finally {
      setIsGeneratingQuote(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl overflow-hidden flex flex-col md:flex-row">
      {/* Preview Area */}
      <div className="flex-1 relative bg-black flex items-center justify-center p-4 md:p-8">
        <div className="relative h-full aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-500">
          <img 
            src={wallpaper.url} 
            alt="Preview" 
            className="w-full h-full object-cover"
            style={{
              filter: `
                brightness(${wallpaper.filters?.brightness || 100}%) 
                contrast(${wallpaper.filters?.contrast || 100}%) 
                saturate(${wallpaper.filters?.saturation || 100}%) 
                blur(${wallpaper.filters?.blur || 0}px)
              `
            }}
          />
          {wallpaper.overlay?.text && (
            <div className={cn(
              "absolute inset-0 p-12 flex flex-col justify-center text-center",
              wallpaper.overlay.position === 'top' && 'justify-start pt-20',
              wallpaper.overlay.position === 'center' && 'justify-center',
              wallpaper.overlay.position === 'bottom' && 'justify-end pb-20'
            )}>
              <p 
                className="text-white drop-shadow-2xl"
                style={{ 
                  fontFamily: wallpaper.overlay.font,
                  color: wallpaper.overlay.color,
                  fontSize: '2rem'
                }}
              >
                {wallpaper.overlay.text}
              </p>
            </div>
          )}
        </div>
        
        <button 
          onClick={onClose}
          className="absolute top-8 left-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all border border-white/10"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      {/* Controls Sidebar */}
      <div className="w-full md:w-[450px] bg-slate-950/40 backdrop-blur-2xl border-l border-white/10 p-8 flex flex-col gap-8 overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Studio Canvas</h2>
          <GlassButton onClick={onClose} className="bg-emerald-500 hover:bg-emerald-600 border-none text-slate-950 font-bold px-6">
             <Save className="w-4 h-4" /> Finish
          </GlassButton>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
          {[
            { id: 'adjust', icon: Sliders, label: 'Visuals' },
            { id: 'text', icon: Type, label: 'Typography' },
            { id: 'palette', icon: Palette, label: 'Palette' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all",
                activeTab === tab.id ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 space-y-8">
          {activeTab === 'adjust' && (
            <div className="space-y-6">
              {[
                { label: 'Brightness', key: 'brightness', min: 0, max: 200, unit: '%' },
                { label: 'Contrast', key: 'contrast', min: 0, max: 200, unit: '%' },
                { label: 'Saturation', key: 'saturation', min: 0, max: 200, unit: '%' },
                { label: 'Blur', key: 'blur', min: 0, max: 20, unit: 'px' },
              ].map((filter) => (
                <div key={filter.key} className="space-y-3">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40">
                    <span>{filter.label}</span>
                    <span>{(wallpaper.filters as any)?.[filter.key] || (filter.key === 'blur' ? 0 : 100)}{filter.unit}</span>
                  </div>
                  <input 
                    type="range"
                    min={filter.min}
                    max={filter.max}
                    value={(wallpaper.filters as any)?.[filter.key] || (filter.key === 'blur' ? 0 : 100)}
                    onChange={(e) => updateFilters(filter.key, parseInt(e.target.value))}
                    className="w-full accent-white h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'text' && (
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Overlay Text</label>
                  <button 
                    onClick={handleGenerateQuote}
                    disabled={isGeneratingQuote}
                    className="text-[10px] font-bold uppercase flex items-center gap-1.5 text-blue-400 hover:text-blue-300 disabled:opacity-50 transition-colors"
                  >
                    {isGeneratingQuote ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Quote className="w-3 h-3" />}
                    Generate Quote
                  </button>
                </div>
                <input 
                  type="text" 
                  value={wallpaper.overlay?.text || ''}
                  onChange={(e) => updateOverlay('text', e.target.value)}
                  placeholder="Enter quote or text..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-white/20"
                />
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Font Family</label>
                <div className="grid grid-cols-1 gap-2">
                  {FONTS.map((font) => (
                    <button
                      key={font}
                      onClick={() => updateOverlay('font', font)}
                      className={cn(
                        "p-3 rounded-lg border text-left transition-all",
                        wallpaper.overlay?.font === font 
                          ? "bg-white text-black border-white" 
                          : "bg-white/5 text-white/60 border-white/5 hover:border-white/10"
                      )}
                      style={{ fontFamily: font }}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Position</label>
                <div className="flex gap-2">
                  {['top', 'center', 'bottom'].map((pos) => (
                    <button
                      key={pos}
                      onClick={() => updateOverlay('position', pos)}
                      className={cn(
                        "flex-1 p-2 rounded-lg border text-xs uppercase font-bold transition-all",
                        wallpaper.overlay?.position === pos 
                          ? "bg-white/20 border-white/40 text-white" 
                          : "bg-white/5 border-white/5 text-white/40 hover:text-white"
                      )}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'palette' && (
            <div className="space-y-6">
              <p className="text-sm text-white/40 italic">Smart palette adjustment coming soon. Standard filters available in Visuals tab.</p>
              <div className="grid grid-cols-4 gap-4">
                {['#ffffff', '#000000', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'].map(color => (
                  <button
                    key={color}
                    onClick={() => updateOverlay('color', color)}
                    className={cn(
                      "aspect-square rounded-full border-2 transition-all",
                      wallpaper.overlay?.color === color ? "border-white scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col gap-3">
           <GlassButton className="w-full py-4 text-white bg-blue-600 border-none font-bold">
              <Download className="w-5 h-5" /> Download HD Wallpaper
           </GlassButton>
           <GlassButton variant="secondary" className="w-full py-4">
              <Share2 className="w-4 h-4" /> Share to Socials
           </GlassButton>
        </div>
      </div>
    </div>
  );
};
