export type Category = 
  | 'Earth' 
  | 'Ice World' 
  | 'Nature' 
  | 'Forest' 
  | 'Ocean' 
  | 'Mountains' 
  | 'Space' 
  | 'Sunset' 
  | 'Rain' 
  | 'Wildlife';

export type Style = 
  | 'Realistic' 
  | 'Cinematic' 
  | 'Fantasy' 
  | 'Neon' 
  | 'Digital Art' 
  | 'Watercolor' 
  | 'Anime';

export type Resolution = 
  | 'Mobile' 
  | 'Tablet' 
  | 'Desktop' 
  | '4K';

export interface Wallpaper {
  id: string;
  url: string;
  prompt: string;
  originalPrompt: string;
  category: Category;
  style: Style;
  resolution: Resolution;
  createdAt: number;
  isFavorite?: boolean;
  filters?: {
    brightness: number;
    contrast: number;
    saturation: number;
    blur: number;
    glow: number;
  };
  overlay?: {
    text: string;
    font: string;
    color: string;
    position: 'top' | 'center' | 'bottom';
  };
}
