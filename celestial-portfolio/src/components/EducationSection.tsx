import React from 'react';
import {
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  BookOpen,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const EducationSection: React.FC = () => {
  const { education } = usePortfolio();

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Academic <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Education</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl text-base sm:text-lg font-light">
            Rigorous theoretical grounding in distributed computer systems, machine learning theory, and algorithmic complexity.
          </p>
        </div>

        {/* Education Cards */}
        <div className="space-y-8">
          {education.map((edu) => (
            <div
              key={edu.id}
              id={`education-card-${edu.id}`}
              className="p-6 sm:p-8 rounded-3xl bg-slate-100/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-lg group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 shrink-0 group-hover:scale-105 transition-transform">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                      {edu.degree} in {edu.fieldOfStudy}
                    </h3>
                    <div className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mt-1">
                      {edu.institution}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap lg:flex-col lg:items-end gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-200/60 dark:bg-slate-800/80">
                    <Calendar className="w-3.5 h-3.5 text-cyan-500" />
                    <span>
                      {edu.startYear} — {edu.endYear}
                    </span>
                  </div>
                  {edu.gradeOrGpa && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      <span>{edu.gradeOrGpa}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-purple-500" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6 font-light">
                {edu.description}
              </p>

              {edu.coursework && edu.coursework.length > 0 && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                    <span>Advanced Coursework & Research:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-700/60"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
