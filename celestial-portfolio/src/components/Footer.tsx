import React from 'react';
import {
  ArrowUp,
  Code2,
  Download,
  Github,
  Heart,
  Linkedin,
  Shield,
  Twitter,
  Mail,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { generateProjectZip, downloadBlob } from '../lib/zipExporter';

export const Footer: React.FC = () => {
  const { profile, theme, isAdmin, setCurrentView, addToast } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadZip = async () => {
    try {
      addToast('Preparing Project ZIP...', 'info');
      const blob = await generateProjectZip();
      downloadBlob(blob, 'celestial-developer-portfolio-nextjs.zip');
      addToast('Project ZIP downloaded successfully!');
    } catch (err: any) {
      addToast('Download error: ' + err.message, 'error');
    }
  };

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800/80 bg-slate-100/80 dark:bg-[#060814]/90 backdrop-blur-xl pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 p-0.5">
                <div className="w-full h-full bg-slate-900 dark:bg-[#070913] rounded-[10px] flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                DK<span className="text-cyan-500">.celestial</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed max-w-md">
              {profile.tagline}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={handleDownloadZip}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export ZIP Package</span>
              </button>

              <button
                onClick={() => setCurrentView(isAdmin ? 'admin' : 'admin-login')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-all"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{isAdmin ? 'Admin Console' : 'Admin Login'}</span>
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Architecture Index
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <li>
                <a href="#about" className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                  About & Philosophy
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                  Technical Stack
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                  Career Trajectory
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                  Academic Credentials
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Community & Social */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Direct Coordinates
            </h4>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-500" />
                <a href={`mailto:${profile.email}`} className="hover:text-cyan-400 transition-colors">
                  {profile.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-2">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {profile.twitterUrl && (
                  <a
                    href={profile.twitterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-all"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} {profile.name}. All systems operational.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              Built with Next.js 15, Tailwind & Supabase
            </span>

            <button
              onClick={scrollToTop}
              title="Return to Zenith"
              className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white transition-all active:scale-95"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
