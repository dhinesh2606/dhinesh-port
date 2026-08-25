import React from 'react';
import {
  ArrowDown,
  FileDown,
  Terminal,
  Send,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Sparkles,
  Layers,
  Award,
  GitBranch,
  Shield,
  ExternalLink,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const HeroSection: React.FC = () => {
  const { profile, setCurrentView, isAdmin, currentPreset, theme } = usePortfolio();

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Availability Status Badge */}
          <div
            id="status-badge"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/60 dark:bg-slate-900/80 backdrop-blur-md border text-xs font-mono shadow-lg mb-8 animate-in fade-in slide-in-from-bottom-2 duration-700"
            style={{
              borderColor: `${currentPreset.hex}40`,
              color: theme === 'dark' ? '#f8fafc' : '#0f172a',
              boxShadow: `0 0 15px ${currentPreset.hex}20`,
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: currentPreset.hex }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: currentPreset.hex }}
              />
            </span>
            <span>{profile.status || 'Available for high-impact software engineering roles'}</span>
          </div>

          {/* Profile Avatar with Orbiting Nebula Ring */}
          <div className="relative mb-8 group">
            <div
              className={`absolute -inset-1.5 rounded-full bg-gradient-to-r ${currentPreset.gradientBg} opacity-75 blur-md group-hover:opacity-100 group-hover:blur-lg transition-all duration-500 animate-pulse`}
            />
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1 bg-slate-900 dark:bg-[#070913]">
              <img
                id="hero-avatar"
                src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full filter saturate-110 contrast-105"
              />
              <div
                className="absolute bottom-1 right-1 p-1.5 rounded-full text-slate-950 shadow-md"
                style={{ backgroundColor: currentPreset.hex }}
              >
                <Sparkles className="w-4 h-4 animate-spin text-slate-950" style={{ animationDuration: '8s' }} />
              </div>
            </div>
          </div>

          {/* Name & Title */}
          <h1
            id="hero-name"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Hi, I'm <span className={`bg-gradient-to-r ${currentPreset.gradientText} bg-clip-text text-transparent`}>{profile.name}</span>
          </h1>

          <div
            id="hero-title"
            className="text-lg sm:text-xl md:text-2xl font-mono font-medium text-slate-700 dark:text-slate-200 mb-4 max-w-3xl"
          >
            {profile.title}
          </div>

          {/* Tagline / Subtitle */}
          <p
            id="hero-tagline"
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mb-8 leading-relaxed font-light"
          >
            {profile.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
            <a
              id="cta-projects"
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-950 shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 transition-all"
              style={{
                backgroundColor: currentPreset.hex,
                boxShadow: `0 0 20px ${currentPreset.hex}50`,
              }}
            >
              <Layers className="w-4 h-4 text-slate-950" />
              <span>Explore Projects</span>
            </a>

            <a
              id="cta-resume"
              href="#resume"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-900 dark:text-white bg-slate-200/80 dark:bg-slate-900/80 hover:bg-slate-300 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700/80 backdrop-blur-md transform hover:-translate-y-0.5 active:translate-y-0 transition-all"
              style={{ borderColor: `${currentPreset.hex}40` }}
            >
              <FileDown className="w-4 h-4" style={{ color: currentPreset.hex }} />
              <span>View Resume</span>
            </a>

            <a
              id="cta-contact"
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-900 dark:text-white bg-slate-200/80 dark:bg-slate-900/80 hover:bg-slate-300 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700/80 backdrop-blur-md transform hover:-translate-y-0.5 active:translate-y-0 transition-all"
              style={{ borderColor: `${currentPreset.hexSecondary}40` }}
            >
              <Send className="w-4 h-4" style={{ color: currentPreset.hexSecondary }} />
              <span>Contact Me</span>
            </a>

            <button
              id="cta-admin"
              onClick={() => setCurrentView(isAdmin ? 'admin' : 'admin-login')}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-transparent hover:bg-slate-100 dark:hover:bg-slate-900/40 border border-dashed border-slate-300 dark:border-slate-800 transition-all"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{isAdmin ? 'Admin Console' : 'Admin Portal'}</span>
            </button>
          </div>

          {/* Social Icons Strip */}
          <div className="flex items-center gap-3 mb-14">
            {profile.githubUrl && (
              <a
                id="social-github"
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-white hover:border-slate-400 dark:hover:border-slate-600 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                id="social-linkedin"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-white hover:border-slate-400 dark:hover:border-slate-600 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {profile.twitterUrl && (
              <a
                id="social-twitter"
                href={profile.twitterUrl}
                target="_blank"
                rel="noreferrer"
                title="X (Twitter)"
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-white hover:border-slate-400 dark:hover:border-slate-600 transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
            )}
            {profile.email && (
              <a
                id="social-email"
                href={`mailto:${profile.email}`}
                title="Direct Email"
                className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-white hover:border-slate-400 dark:hover:border-slate-600 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            )}
          </div>

          {/* Floating Key Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
            <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-500 transition-all group">
              <div
                className="text-3xl sm:text-4xl font-extrabold font-mono mb-1 transition-colors"
                style={{ color: currentPreset.hex }}
              >
                {profile.stats.yearsExperience}+
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">
                Years Experience
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-500 transition-all group">
              <div
                className="text-3xl sm:text-4xl font-extrabold font-mono mb-1 transition-colors"
                style={{ color: currentPreset.hexSecondary }}
              >
                {profile.stats.projectsCompleted}+
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">
                Projects Shipped
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-500 transition-all group">
              <div
                className="text-3xl sm:text-4xl font-extrabold font-mono mb-1 transition-colors"
                style={{ color: currentPreset.hex }}
              >
                {profile.stats.certificatesEarned}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">
                Certifications
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-500 transition-all group">
              <div
                className="text-3xl sm:text-4xl font-extrabold font-mono mb-1 transition-colors"
                style={{ color: currentPreset.hexSecondary }}
              >
                {profile.stats.githubContributions}+
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">
                GitHub Commits
              </div>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-16 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500">
            <span className="text-xs font-mono tracking-widest uppercase">Explore Universe</span>
            <a
              href="#about"
              className="animate-bounce p-2 transition-colors"
              style={{ color: currentPreset.hex }}
            >
              <ArrowDown className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
