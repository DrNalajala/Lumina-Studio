import { Category, Style, Resolution } from './types';
import { 
  Globe, 
  Snowflake,
  Leaf, 
  Trees, 
  Waves, 
  Mountain, 
  Rocket, 
  Sunrise, 
  CloudRain, 
  PawPrint 
} from 'lucide-react';

export const CATEGORIES: { label: Category; icon: any; color: string }[] = [
  { label: 'Earth', icon: Globe, color: 'from-blue-500 to-green-500' },
  { label: 'Ice World', icon: Snowflake, color: 'from-cyan-200 to-blue-400' },
  { label: 'Nature', icon: Leaf, color: 'from-green-400 to-emerald-600' },
  { label: 'Forest', icon: Trees, color: 'from-emerald-700 to-green-900' },
  { label: 'Ocean', icon: Waves, color: 'from-blue-600 to-indigo-800' },
  { label: 'Mountains', icon: Mountain, color: 'from-slate-400 to-zinc-600' },
  { label: 'Space', icon: Rocket, color: 'from-purple-800 to-black' },
  { label: 'Sunset', icon: Sunrise, color: 'from-orange-400 to-red-600' },
  { label: 'Rain', icon: CloudRain, color: 'from-slate-600 to-blue-900' },
  { label: 'Wildlife', icon: PawPrint, color: 'from-amber-600 to-orange-800' },
];

export const STYLES: Style[] = [
  'Realistic',
  'Cinematic',
  'Fantasy',
  'Neon',
  'Digital Art',
  'Watercolor',
  'Anime',
];

export const RESOLUTIONS: { label: Resolution; width: number; height: number }[] = [
  { label: 'Mobile', width: 1080, height: 1920 },
  { label: 'Tablet', width: 2048, height: 2732 },
  { label: 'Desktop', width: 1920, height: 1080 },
  { label: '4K', width: 3840, height: 2160 },
];

export const FONTS = [
  'Inter',
  'Playfair Display',
  'Space Grotesk',
  'Outfit',
  'JetBrains Mono',
];
