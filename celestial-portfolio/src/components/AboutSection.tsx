import React from 'react';
import {
  Cpu,
  Server,
  Cloud,
  BrainCircuit,
  Terminal,
  Compass,
  CheckCircle2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const AboutSection: React.FC = () => {
  const { profile } = usePortfolio();

  const pillars = [
    {
      icon: <Server className="w-6 h-6 text-cyan-400" />,
      title: 'Distributed Systems & Scalability',
      description: 'Designing fault-tolerant microservices, resilient event streaming, and ultra-low latency caching layers capable of processing high concurrency loads.',
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-purple-400" />,
      title: 'Generative AI & LLM Systems',
      description: 'Architecting dynamic LLM inference pipelines, multi-agent autonomous workflows, vector embeddings retrieval (RAG), and intelligent reasoning systems.',
    },
    {
      icon: <Cpu className="w-6 h-6 text-indigo-400" />,
      title: 'Full-Stack Performance Engineering',
      description: 'Building reactive, cinematic user interfaces using Next.js 15, TypeScript, WebGL shaders, and WebAssembly modules with sub-millisecond execution.',
    },
    {
      icon: <Cloud className="w-6 h-6 text-emerald-400" />,
      title: 'Cloud Native & DevOps Automation',
      description: 'Multi-region Kubernetes cluster orchestration, Infrastructure as Code with Terraform, zero-downtime canary pipelines, and automated security hardening.',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>CORE ARCHITECTURE & PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineering the <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Digital Frontier</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl text-base sm:text-lg font-light">
            Merging deep systems programming with modern frontend artistry to craft resilient, lightning-fast digital solutions.
          </p>
        </div>

        {/* Bio & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Column: Detailed Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-3xl bg-slate-100/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Biography & Background</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {profile.location}
                  </p>
                </div>
              </div>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base mb-6 font-light">
                {profile.bio}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  Key Technical Highlights
                </h4>
                {profile.aboutHighlights && profile.aboutHighlights.length > 0 ? (
                  profile.aboutHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                      <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {highlight}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Architecting robust production platforms across full-stack and cloud ecosystems.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Mission Card & Quick Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-purple-950/30 to-slate-900/60 backdrop-blur-xl border border-indigo-500/30 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 mb-4">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>MISSION DIRECTIVE</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                Building Resilient Systems For Tomorrow
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                Whether deploying multi-region Kubernetes clusters, optimizing complex database indexing schemas, or crafting responsive glassmorphic user interfaces, every line of code is written with mathematical precision, strict type safety, and deep empathy for the end user experience.
              </p>

              <div className="pt-4 border-t border-indigo-500/20 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-mono">CURRENT STATUS</div>
                  <div className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    Actively Exploring Roles
                  </div>
                </div>
                <a
                  href="#contact"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 transition-all"
                >
                  Initiate Dialogue
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-slate-100/70 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 group shadow-md"
            >
              <div className="p-3 rounded-xl bg-slate-200 dark:bg-slate-800/80 w-fit mb-4 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {pillar.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
