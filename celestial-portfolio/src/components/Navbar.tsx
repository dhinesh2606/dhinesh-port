import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Sun,
  Moon,
  Shield,
  Menu,
  X,
  Download,
  Terminal,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { generateProjectZip, downloadBlob } from '../lib/zipExporter';
import { ThemeColorPicker } from './ThemeColorPicker';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, currentPreset, isAdmin, setCurrentView, currentView, addToast } = usePortfolio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Resume', href: '#resume' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleDownloadZip = async () => {
    try {
      setIsExporting(true);
      addToast('Packaging complete portfolio source code (Next.js 15 + Supabase SQL)...', 'info');
      const blob = await generateProjectZip();
      downloadBlob(blob, 'celestial-developer-portfolio-nextjs.zip');
      addToast('Project ZIP downloaded! Ready for GitHub & Vercel deployment.');
    } catch (err: any) {
      addToast('Failed to generate ZIP: ' + (err?.message || err), 'error');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/85 dark:bg-[#070a17]/90 backdrop-blur-xl border-b border-slate-200/20 dark:border-slate-800 shadow-lg'
          : 'bg-transparent border-b border-transparent py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <a
            id="brand-logo-link"
            href="#home"
            onClick={(e) => {
              if (currentView !== 'public') {
                e.preventDefault();
                setCurrentView('public');
              }
            }}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div
              className={`relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr ${currentPreset.gradientBg} p-0.5 shadow-md transition-shadow`}
              style={{ boxShadow: `0 0 16px ${currentPreset.hex}40` }}
            >
              <div className="w-full h-full bg-slate-900 dark:bg-[#070913] rounded-[10px] flex items-center justify-center">
                <Code2
                  className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300"
                  style={{ color: currentPreset.hex }}
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5 font-mono">
                DK<span style={{ color: currentPreset.hex }}>.celestial</span>
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono -mt-1 flex items-center gap-1">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: currentPreset.hex }}
                />
                v2.6 Systems Engine
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                id={`nav-link-${link.label.toLowerCase()}`}
                href={link.href}
                onClick={() => {
                  if (currentView !== 'public') setCurrentView('public');
                }}
                className="px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Theme Color Palette Selector */}
            <ThemeColorPicker />

            {/* Quick Export ZIP */}
            <button
              id="export-zip-btn"
              onClick={handleDownloadZip}
              disabled={isExporting}
              title="Download Complete Project ZIP (Next.js 15 + Supabase SQL)"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shadow-sm active:scale-95 disabled:opacity-50 border"
              style={{
                backgroundColor: `${currentPreset.hex}15`,
                borderColor: `${currentPreset.hex}40`,
                color: theme === 'dark' ? '#f8fafc' : '#0f172a',
              }}
            >
              <Download className="w-3.5 h-3.5" style={{ color: currentPreset.hex }} />
              <span>{isExporting ? 'Packaging...' : 'Export ZIP'}</span>
            </button>

            {/* Dark/Light Mode Quick Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/80 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all active:scale-95"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600 hover:-rotate-12 transition-transform" />
              )}
            </button>

            {/* Admin Dashboard Entry */}
            <button
              id="admin-nav-btn"
              onClick={() => {
                if (currentView === 'admin' || currentView === 'admin-login') {
                  setCurrentView('public');
                } else {
                  setCurrentView(isAdmin ? 'admin' : 'admin-login');
                }
              }}
              title={isAdmin ? 'Go to Admin Dashboard' : 'Admin Portal Login'}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all active:scale-95 ${
                currentView === 'admin' || currentView === 'admin-login'
                  ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/30'
                  : isAdmin
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/25'
                  : 'bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{isAdmin ? 'Admin Panel' : 'Admin'}</span>
              {isAdmin && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>}
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-1.5">
            <ThemeColorPicker compact={true} />

            <button
              id="mobile-theme-toggle"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="sm:hidden bg-slate-950/95 dark:bg-[#070a17]/98 backdrop-blur-2xl border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top duration-200"
        >
          <div className="grid grid-cols-2 gap-1 pb-3 border-b border-slate-800">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (currentView !== 'public') setCurrentView('public');
                }}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleDownloadZip();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold rounded-xl border transition-all"
              style={{
                backgroundColor: `${currentPreset.hex}20`,
                borderColor: `${currentPreset.hex}50`,
                color: '#fff',
              }}
            >
              <Download className="w-4 h-4" style={{ color: currentPreset.hex }} />
              Download Project ZIP (Next.js 15)
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setCurrentView(isAdmin ? 'admin' : 'admin-login');
              }}
              className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-white bg-gradient-to-r ${currentPreset.gradientBg} rounded-xl shadow-md`}
            >
              <Shield className="w-4 h-4" />
              {isAdmin ? 'Open Admin Control Center' : 'Admin Portal Login'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
