import React, { useState, useRef, useEffect } from 'react';
import { Palette, Sun, Moon, Check, Sparkles, Shuffle } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ACCENT_COLORS, THEME_PRESETS, AccentColor } from '../lib/themePresets';

interface ThemeColorPickerProps {
  compact?: boolean;
}

export const ThemeColorPicker: React.FC<ThemeColorPickerProps> = ({ compact = false }) => {
  const { theme, toggleTheme, accentColor, setAccentColor, currentPreset, addToast } = usePortfolio();
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleSelectAccent = (accent: AccentColor) => {
    setAccentColor(accent);
    const preset = THEME_PRESETS[accent];
    addToast(`Theme color changed to ${preset.name}`, 'info');
  };

  const handleRandomTheme = () => {
    const available = ACCENT_COLORS.filter((c) => c !== accentColor);
    const randomColor = available[Math.floor(Math.random() * available.length)];
    handleSelectAccent(randomColor);
  };

  return (
    <div className="relative inline-block" ref={popoverRef}>
      {/* Trigger Button */}
      <button
        id="theme-palette-button"
        onClick={() => setIsOpen(!isOpen)}
        title={`Theme Color: ${currentPreset.name} (Click to change)`}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-900/80 hover:bg-slate-200 dark:hover:bg-slate-800/90 border border-slate-200 dark:border-slate-800 transition-all active:scale-95 shadow-sm"
        aria-expanded={isOpen}
      >
        <span
          className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm transition-transform duration-300 group-hover:scale-110 flex items-center justify-center"
          style={{
            backgroundColor: currentPreset.hex,
            boxShadow: `0 0 10px ${currentPreset.hex}80`,
          }}
        />
        {!compact && (
          <span className="hidden md:inline-block text-slate-700 dark:text-slate-300 font-mono text-[11px]">
            {currentPreset.name.split(' ')[1] || currentPreset.name}
          </span>
        )}
        <Palette className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
      </button>

      {/* Floating Theme Customization Popover */}
      {isOpen && (
        <div
          id="theme-palette-popover"
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-slate-950/95 dark:bg-[#070a17]/98 backdrop-blur-2xl border border-slate-700/60 dark:border-slate-800 shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" style={{ color: currentPreset.hex }} />
              <span className="text-xs font-semibold text-white uppercase tracking-wider font-mono">
                Theme & Accents
              </span>
            </div>
            <button
              onClick={handleRandomTheme}
              title="Surprise me with a random theme color"
              className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-white px-2 py-1 rounded-md bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
            >
              <Shuffle className="w-3 h-3" />
              <span>Shuffle</span>
            </button>
          </div>

          {/* Mode Switch (Dark / Light) */}
          <div className="my-3 flex items-center justify-between p-2 rounded-xl bg-slate-900/80 border border-slate-800/80">
            <span className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
              {theme === 'dark' ? <Moon className="w-3.5 h-3.5 text-indigo-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
              <span>Canvas Mode</span>
            </span>
            <div className="flex items-center p-0.5 rounded-lg bg-slate-950 border border-slate-800">
              <button
                onClick={() => theme !== 'light' && toggleTheme()}
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                  theme === 'light'
                    ? 'bg-slate-200 text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => theme !== 'dark' && toggleTheme()}
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Accent Color Palette Grid */}
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              Select Color Palette:
            </div>
            <div className="grid grid-cols-2 gap-2">
              {ACCENT_COLORS.map((key) => {
                const preset = THEME_PRESETS[key];
                const isSelected = accentColor === key;

                return (
                  <button
                    key={key}
                    id={`theme-select-${key}`}
                    onClick={() => handleSelectAccent(key)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all relative ${
                      isSelected
                        ? 'bg-slate-900/90 border-cyan-500 shadow-md'
                        : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                    }`}
                    style={isSelected ? { borderColor: preset.hex, boxShadow: `0 0 12px ${preset.hex}30` } : {}}
                  >
                    <span
                      className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center shadow-sm"
                      style={{
                        backgroundColor: preset.hex,
                        boxShadow: `0 0 8px ${preset.hex}90`,
                      }}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 text-slate-950 font-bold" />}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-semibold text-slate-200 truncate">
                        {preset.name}
                      </span>
                      <span className="text-[9px] text-slate-400 truncate">
                        {preset.subtitle.split(' ')[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Palette Preview Pill */}
          <div
            className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400"
          >
            <span>Active: <strong className="text-white">{currentPreset.name}</strong></span>
            <span
              className="px-2 py-0.5 rounded text-[10px] font-semibold text-slate-950"
              style={{ backgroundColor: currentPreset.hex }}
            >
              {currentPreset.hex}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
