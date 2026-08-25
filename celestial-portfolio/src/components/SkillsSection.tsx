import React, { useState, useMemo } from 'react';
import {
  Code,
  Terminal,
  Cpu,
  Database,
  Cloud,
  BrainCircuit,
  Wrench,
  Sparkles,
  Layers,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SkillCategory } from '../types';

export const SkillsSection: React.FC = () => {
  const { skills } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Frontend',
    'Backend & Systems',
    'Cloud & DevOps',
    'Databases',
    'AI & Machine Learning',
    'Tools & Architecture',
  ];

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Frontend':
        return <Code className="w-4 h-4 text-cyan-400" />;
      case 'Backend & Systems':
        return <Terminal className="w-4 h-4 text-emerald-400" />;
      case 'Cloud & DevOps':
        return <Cloud className="w-4 h-4 text-sky-400" />;
      case 'Databases':
        return <Database className="w-4 h-4 text-amber-400" />;
      case 'AI & Machine Learning':
        return <BrainCircuit className="w-4 h-4 text-purple-400" />;
      default:
        return <Wrench className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineering <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl text-base sm:text-lg font-light">
            Comprehensive mastery across systems programming, modern reactive web engines, cloud orchestration, and AI reasoning pipelines.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`skill-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-semibold shadow-md shadow-cyan-500/25 scale-105'
                  : 'bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40'
              }`}
            >
              {cat !== 'All' && getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              id={`skill-card-${skill.id}`}
              className="p-6 rounded-3xl bg-slate-100/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg group"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white group-hover:scale-110 transition-transform">
                    {getCategoryIcon(skill.category)}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  <span>{skill.proficiency}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-3">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 transition-all duration-1000 ease-out"
                  style={{ width: `${skill.proficiency}%` }}
                ></div>
              </div>

              {/* Description / Experience */}
              <div className="flex items-start justify-between text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                <span>{skill.description || 'Production-tested enterprise implementation'}</span>
                {skill.experienceYears && (
                  <span className="shrink-0 ml-2 px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-[10px] font-mono text-slate-700 dark:text-slate-300">
                    {skill.experienceYears}y exp
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
