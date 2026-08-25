import React from 'react';
import {
  FileText,
  Download,
  ExternalLink,
  Printer,
  Sparkles,
  CheckCircle,
  Briefcase,
  GraduationCap,
  Cpu,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ResumeSection: React.FC = () => {
  const { profile, resumes, experience, education, skills, addToast } = usePortfolio();
  const activeResume = resumes.find((r) => r.isActive) || resumes[0];

  const handleDownload = () => {
    // Generate text/formatted printable resume or simulate download
    addToast('Initiating resume download...', 'info');
    const resumeText = `
============================================================
${profile.name.toUpperCase()}
${profile.title}
Email: ${profile.email} | Location: ${profile.location}
GitHub: ${profile.githubUrl} | LinkedIn: ${profile.linkedinUrl}
============================================================

SUMMARY
${profile.bio}

EXPERIENCE
${experience
  .map(
    (exp) => `
* ${exp.role} — ${exp.company} (${exp.startDate} - ${exp.endDate})
  Location: ${exp.location}
  ${exp.description}
  Key Achievements:
  ${exp.achievements.map((a) => `  - ${a}`).join('\n')}
  Tech Stack: ${exp.technologies.join(', ')}
`
  )
  .join('\n')}

EDUCATION
${education
  .map(
    (edu) => `
* ${edu.degree} in ${edu.fieldOfStudy} — ${edu.institution} (${edu.startYear} - ${edu.endYear})
  GPA/Honors: ${edu.gradeOrGpa || 'N/A'} | Location: ${edu.location}
  Coursework: ${edu.coursework.join(', ')}
`
  )
  .join('\n')}

CORE SKILLS
${skills.map((s) => `${s.name} (${s.proficiency}%)`).join(' • ')}
============================================================
`;
    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${profile.name.replace(/\s+/g, '_')}_Resume_2026.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('Resume downloaded successfully!');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>CURRICULUM VITAE & DOSSIER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Professional <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Resume</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl text-base sm:text-lg font-light">
            Comprehensive breakdown of industry experience, engineering leadership, and educational honors.
          </p>
        </div>

        {/* Resume Action Bar Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-100/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 shadow-xl mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 text-slate-950 shadow-md shadow-cyan-500/20">
                <FileText className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {activeResume ? activeResume.title : 'Dhinesh_Kumar_David_Resume_2026.pdf'}
                </h3>
                <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                  <span>Size: {activeResume?.fileSize || '184 KB'}</span>
                  <span>•</span>
                  <span>Updated: {activeResume?.uploadedAt || '2026-02'}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                    Active Version
                  </span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                id="resume-download-btn"
                onClick={handleDownload}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 shadow-md shadow-cyan-500/20 transition-all active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <button
                id="resume-print-btn"
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-xs text-slate-700 dark:text-slate-300 bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-all active:scale-95"
              >
                <Printer className="w-4 h-4" />
                <span>Print View</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Interactive Resume Paper View */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0b0e1e] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800/80 shadow-2xl space-y-10 font-sans">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {profile.name}
              </h1>
              <p className="text-base font-mono font-medium text-cyan-600 dark:text-cyan-400 mt-1">
                {profile.title}
              </p>
            </div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 space-y-1 sm:text-right">
              <div>{profile.email}</div>
              <div>{profile.location}</div>
              <div className="text-cyan-600 dark:text-cyan-400">{profile.githubUrl}</div>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Executive Summary
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-light">
              {profile.bio}
            </p>
          </div>

          {/* Experience Recap */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-4 flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5" /> Professional Experience
            </h4>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {exp.role} <span className="font-normal text-slate-500 dark:text-slate-400">at</span> {exp.company}
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {exp.startDate} — {exp.endDate} | {exp.location}
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-light">
                    {exp.description}
                  </p>
                  {exp.achievements && (
                    <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
                      {exp.achievements.slice(0, 2).map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education Recap */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-4 flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" /> Academic Education
            </h4>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {edu.degree} in {edu.fieldOfStudy}
                    </div>
                    <div className="text-xs text-cyan-600 dark:text-cyan-400">{edu.institution}</div>
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 sm:text-right">
                    <div>{edu.startYear} — {edu.endYear}</div>
                    {edu.gradeOrGpa && <div className="text-emerald-500">{edu.gradeOrGpa}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Matrix */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5" /> Technical Competencies
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <span
                  key={s.id}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
