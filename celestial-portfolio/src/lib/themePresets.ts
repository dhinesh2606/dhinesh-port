export type AccentColor = 'cyan' | 'purple' | 'emerald' | 'amber' | 'rose' | 'blue';

export interface ThemePreset {
  id: AccentColor;
  name: string;
  subtitle: string;
  hex: string;
  hexSecondary: string;
  primaryRgb: string; // e.g. "6, 182, 212"
  secondaryRgb: string;
  gradientText: string;
  gradientBg: string;
  gradientBorder: string;
  bgGlowClass: string;
  borderClass: string;
  textClass: string;
  buttonClass: string;
  badgeClass: string;
  starHues: number[];
  dustColorsDark: string[];
  dustColorsLight: string[];
}

export const THEME_PRESETS: Record<AccentColor, ThemePreset> = {
  cyan: {
    id: 'cyan',
    name: 'Celestial Cyan',
    subtitle: 'High-Tech Neon Nebula',
    hex: '#06b6d4',
    hexSecondary: '#6366f1',
    primaryRgb: '6, 182, 212',
    secondaryRgb: '99, 102, 241',
    gradientText: 'from-cyan-400 via-indigo-400 to-purple-400',
    gradientBg: 'from-cyan-500 via-indigo-500 to-purple-500',
    gradientBorder: 'from-cyan-500/40 via-indigo-500/40 to-purple-500/40',
    bgGlowClass: 'shadow-cyan-500/20 shadow-lg',
    borderClass: 'border-cyan-500/30',
    textClass: 'text-cyan-600 dark:text-cyan-400',
    buttonClass: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/30',
    badgeClass: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-700 dark:text-cyan-300',
    starHues: [190, 210, 260],
    dustColorsDark: ['rgba(6, 182, 212, 0.05)', 'rgba(99, 102, 241, 0.05)', 'rgba(168, 85, 247, 0.04)'],
    dustColorsLight: ['rgba(6, 182, 212, 0.04)', 'rgba(99, 102, 241, 0.03)', 'rgba(14, 165, 233, 0.03)'],
  },
  purple: {
    id: 'purple',
    name: 'Cyber Violet',
    subtitle: 'Cosmic Magenta & Lavender',
    hex: '#a855f7',
    hexSecondary: '#ec4899',
    primaryRgb: '168, 85, 247',
    secondaryRgb: '236, 72, 153',
    gradientText: 'from-purple-400 via-fuchsia-400 to-pink-400',
    gradientBg: 'from-purple-500 via-fuchsia-500 to-pink-500',
    gradientBorder: 'from-purple-500/40 via-fuchsia-500/40 to-pink-500/40',
    bgGlowClass: 'shadow-purple-500/20 shadow-lg',
    borderClass: 'border-purple-500/30',
    textClass: 'text-purple-600 dark:text-purple-400',
    buttonClass: 'bg-purple-500 hover:bg-purple-400 text-white shadow-purple-500/30',
    badgeClass: 'bg-purple-500/10 border-purple-500/30 text-purple-700 dark:text-purple-300',
    starHues: [270, 290, 320],
    dustColorsDark: ['rgba(168, 85, 247, 0.06)', 'rgba(236, 72, 153, 0.05)', 'rgba(139, 92, 246, 0.05)'],
    dustColorsLight: ['rgba(168, 85, 247, 0.04)', 'rgba(236, 72, 153, 0.03)', 'rgba(192, 132, 252, 0.03)'],
  },
  emerald: {
    id: 'emerald',
    name: 'Aurora Emerald',
    subtitle: 'Cyberpunk Matrix & Teal',
    hex: '#10b981',
    hexSecondary: '#06b6d4',
    primaryRgb: '16, 185, 129',
    secondaryRgb: '6, 182, 212',
    gradientText: 'from-emerald-400 via-teal-400 to-cyan-400',
    gradientBg: 'from-emerald-500 via-teal-500 to-cyan-500',
    gradientBorder: 'from-emerald-500/40 via-teal-500/40 to-cyan-500/40',
    bgGlowClass: 'shadow-emerald-500/20 shadow-lg',
    borderClass: 'border-emerald-500/30',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    buttonClass: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/30',
    badgeClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
    starHues: [145, 165, 185],
    dustColorsDark: ['rgba(16, 185, 129, 0.05)', 'rgba(20, 184, 166, 0.05)', 'rgba(6, 182, 212, 0.04)'],
    dustColorsLight: ['rgba(16, 185, 129, 0.04)', 'rgba(20, 184, 166, 0.03)', 'rgba(52, 211, 153, 0.03)'],
  },
  amber: {
    id: 'amber',
    name: 'Solar Amber',
    subtitle: 'Stellar Gold & Flare Orange',
    hex: '#f59e0b',
    hexSecondary: '#ea580c',
    primaryRgb: '245, 158, 11',
    secondaryRgb: '234, 88, 12',
    gradientText: 'from-amber-400 via-orange-400 to-rose-400',
    gradientBg: 'from-amber-500 via-orange-500 to-rose-500',
    gradientBorder: 'from-amber-500/40 via-orange-500/40 to-rose-500/40',
    bgGlowClass: 'shadow-amber-500/20 shadow-lg',
    borderClass: 'border-amber-500/30',
    textClass: 'text-amber-600 dark:text-amber-400',
    buttonClass: 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30',
    badgeClass: 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300',
    starHues: [35, 45, 15],
    dustColorsDark: ['rgba(245, 158, 11, 0.05)', 'rgba(234, 88, 12, 0.05)', 'rgba(251, 146, 60, 0.04)'],
    dustColorsLight: ['rgba(245, 158, 11, 0.04)', 'rgba(234, 88, 12, 0.03)', 'rgba(252, 211, 77, 0.03)'],
  },
  rose: {
    id: 'rose',
    name: 'Crimson Nova',
    subtitle: 'Ruby Pulse & Hyper Red',
    hex: '#f43f5e',
    hexSecondary: '#8b5cf6',
    primaryRgb: '244, 63, 94',
    secondaryRgb: '139, 92, 246',
    gradientText: 'from-rose-400 via-red-400 to-purple-400',
    gradientBg: 'from-rose-500 via-red-500 to-purple-500',
    gradientBorder: 'from-rose-500/40 via-red-500/40 to-purple-500/40',
    bgGlowClass: 'shadow-rose-500/20 shadow-lg',
    borderClass: 'border-rose-500/30',
    textClass: 'text-rose-600 dark:text-rose-400',
    buttonClass: 'bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/30',
    badgeClass: 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300',
    starHues: [340, 355, 280],
    dustColorsDark: ['rgba(244, 63, 94, 0.05)', 'rgba(239, 68, 68, 0.05)', 'rgba(217, 70, 239, 0.04)'],
    dustColorsLight: ['rgba(244, 63, 94, 0.04)', 'rgba(239, 68, 68, 0.03)', 'rgba(251, 113, 133, 0.03)'],
  },
  blue: {
    id: 'blue',
    name: 'Sapphire Ocean',
    subtitle: 'Deep Cobalt & Electric Blue',
    hex: '#3b82f6',
    hexSecondary: '#06b6d4',
    primaryRgb: '59, 130, 246',
    secondaryRgb: '6, 182, 212',
    gradientText: 'from-blue-400 via-sky-400 to-cyan-400',
    gradientBg: 'from-blue-500 via-sky-500 to-cyan-500',
    gradientBorder: 'from-blue-500/40 via-sky-500/40 to-cyan-500/40',
    bgGlowClass: 'shadow-blue-500/20 shadow-lg',
    borderClass: 'border-blue-500/30',
    textClass: 'text-blue-600 dark:text-blue-400',
    buttonClass: 'bg-blue-500 hover:bg-blue-400 text-white shadow-blue-500/30',
    badgeClass: 'bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-300',
    starHues: [210, 230, 250],
    dustColorsDark: ['rgba(59, 130, 246, 0.06)', 'rgba(14, 165, 233, 0.05)', 'rgba(99, 102, 241, 0.04)'],
    dustColorsLight: ['rgba(59, 130, 246, 0.04)', 'rgba(14, 165, 233, 0.03)', 'rgba(96, 165, 250, 0.03)'],
  },
};

export const ACCENT_COLORS: AccentColor[] = ['cyan', 'purple', 'emerald', 'amber', 'rose', 'blue'];

export function applyThemeVariables(accent: AccentColor) {
  if (typeof document === 'undefined') return;
  const preset = THEME_PRESETS[accent] || THEME_PRESETS.cyan;
  const root = document.documentElement;

  root.setAttribute('data-accent', accent);
  root.style.setProperty('--accent-primary', preset.hex);
  root.style.setProperty('--accent-secondary', preset.hexSecondary);
  root.style.setProperty('--accent-primary-rgb', preset.primaryRgb);
  root.style.setProperty('--accent-secondary-rgb', preset.secondaryRgb);
}
