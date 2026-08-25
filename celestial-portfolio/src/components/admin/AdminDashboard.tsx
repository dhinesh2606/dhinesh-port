import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  User,
  Layers,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  FileText,
  Image as ImageIcon,
  Mail,
  Database,
  Download,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  ExternalLink,
  Copy,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Search,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  Project,
  Skill,
  Experience,
  Education,
  Certificate,
  ResumeItem,
  MediaItem,
  SkillCategory,
  ProjectCategory,
  MediaCategory,
} from '../../types';
import { SUPABASE_SQL_SCHEMA } from '../../lib/sqlSchema';
import {
  checkSupabaseStatus,
  saveSupabaseCredentials,
  clearSupabaseCredentials,
} from '../../lib/supabase/client';
import { generateProjectZip, downloadBlob } from '../../lib/zipExporter';
import { ProfilePhotoUploader } from '../ProfilePhotoUploader';
import { ImageFileInput } from '../common/ImageFileInput';

type AdminTab =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'education'
  | 'certificates'
  | 'resumes'
  | 'media'
  | 'messages'
  | 'supabase';

export const AdminDashboard: React.FC = () => {
  const {
    profile,
    updateProfile,
    projects,
    addProject,
    updateProject,
    deleteProject,
    skills,
    addSkill,
    updateSkill,
    deleteSkill,
    experience,
    addExperience,
    updateExperience,
    deleteExperience,
    education,
    addEducation,
    updateEducation,
    deleteEducation,
    certificates,
    addCertificate,
    updateCertificate,
    deleteCertificate,
    resumes,
    addResume,
    setActiveResume,
    deleteResume,
    media,
    addMedia,
    updateMedia,
    deleteMedia,
    messages,
    markMessageRead,
    deleteMessage,
    logout,
    adminEmail,
    setCurrentView,
    addToast,
    resetToSampleData,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [isExporting, setIsExporting] = useState(false);

  // Supabase test status state
  const [supabaseStatus, setSupabaseStatus] = useState<{ connected: boolean; message: string; url?: string } | null>(null);
  const [isTestingSupabase, setIsTestingSupabase] = useState(false);
  const [customSupabaseUrl, setCustomSupabaseUrl] = useState(() => (typeof window !== 'undefined' ? localStorage.getItem('supabase_url') || '' : ''));
  const [customSupabaseKey, setCustomSupabaseKey] = useState(() => (typeof window !== 'undefined' ? localStorage.getItem('supabase_anon_key') || '' : ''));

  // Modals for CRUD items
  const [editingProject, setEditingProject] = useState<Project | Partial<Project> | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | Partial<Skill> | null>(null);
  const [editingExp, setEditingExp] = useState<Experience | Partial<Experience> | null>(null);
  const [editingEdu, setEditingEdu] = useState<Education | Partial<Education> | null>(null);
  const [editingCert, setEditingCert] = useState<Certificate | Partial<Certificate> | null>(null);
  const [editingMedia, setEditingMedia] = useState<MediaItem | Partial<MediaItem> | null>(null);
  const [newResumeTitle, setNewResumeTitle] = useState('');
  const [newResumeUrl, setNewResumeUrl] = useState('');

  // Search filter inside tables
  const [searchFilter, setSearchFilter] = useState('');

  useEffect(() => {
    runSupabaseCheck();
  }, []);

  const runSupabaseCheck = async () => {
    setIsTestingSupabase(true);
    const res = await checkSupabaseStatus();
    setSupabaseStatus(res);
    setIsTestingSupabase(false);
  };

  const handleSaveCredentials = () => {
    saveSupabaseCredentials(customSupabaseUrl, customSupabaseKey);
    addToast('Supabase credentials saved! Testing database link...');
    runSupabaseCheck();
  };

  const handleClearCredentials = () => {
    clearSupabaseCredentials();
    setCustomSupabaseUrl('');
    setCustomSupabaseKey('');
    addToast('Cleared Supabase credentials. Reverted to Local & Demo mode.', 'info');
    runSupabaseCheck();
  };

  const handleDownloadZip = async () => {
    try {
      setIsExporting(true);
      addToast('Synthesizing production Next.js 15 repository with Supabase SQL...', 'info');
      const blob = await generateProjectZip();
      downloadBlob(blob, 'celestial-developer-portfolio-nextjs.zip');
      addToast('Project ZIP exported successfully!');
    } catch (err: any) {
      addToast('Export error: ' + err.message, 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    addToast('PostgreSQL SQL Schema copied to clipboard!');
  };

  const unreadMessagesCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#060814] text-slate-900 dark:text-slate-100 flex flex-col relative z-20">
      {/* Top Header Bar */}
      <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#070a17]/90 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentView('public')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </button>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm font-bold font-mono text-slate-900 dark:text-white">
              Admin Portal
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              Active Session
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleDownloadZip}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isExporting ? 'Packaging...' : 'Export Project ZIP'}</span>
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 border-r border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-[#070a17]/60 p-4 space-y-1 overflow-x-auto md:overflow-y-auto">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3 py-2">
            Navigation Controls
          </div>

          {[
            { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'profile', label: 'Profile & About', icon: <User className="w-4 h-4" /> },
            { id: 'projects', label: `Projects (${projects.length})`, icon: <Layers className="w-4 h-4" /> },
            { id: 'skills', label: `Skills (${skills.length})`, icon: <Cpu className="w-4 h-4" /> },
            { id: 'experience', label: `Experience (${experience.length})`, icon: <Briefcase className="w-4 h-4" /> },
            { id: 'education', label: `Education (${education.length})`, icon: <GraduationCap className="w-4 h-4" /> },
            { id: 'certificates', label: `Certificates (${certificates.length})`, icon: <Award className="w-4 h-4" /> },
            { id: 'resumes', label: `Resumes (${resumes.length})`, icon: <FileText className="w-4 h-4" /> },
            { id: 'media', label: `Media (${media.length})`, icon: <ImageIcon className="w-4 h-4" /> },
            {
              id: 'messages',
              label: `Inbox (${messages.length})`,
              icon: <Mail className="w-4 h-4" />,
              badge: unreadMessagesCount > 0 ? unreadMessagesCount : null,
            },
            { id: 'supabase', label: 'Supabase & SQL', icon: <Database className="w-4 h-4" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as AdminTab);
                setSearchFilter('');
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                activeTab === item.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {item.icon}
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-rose-500 text-white">
                  {item.badge}
                </span>
              )}
            </button>
          ))}

          <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={resetToSampleData}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-mono text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-300 dark:border-slate-800 hover:border-cyan-500/30 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset to Sample Data</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-8 max-w-6xl overflow-y-auto">
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Portfolio Operations Center
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                  Real-time status of portfolio content, database synchronizations, and transmissions.
                </p>
              </div>

              {/* Metric KPI cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="text-xs font-mono text-slate-500 uppercase">Projects</div>
                  <div className="text-3xl font-extrabold text-cyan-500 font-mono mt-1">
                    {projects.length}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {projects.filter((p) => p.featured).length} Featured
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="text-xs font-mono text-slate-500 uppercase">Skills</div>
                  <div className="text-3xl font-extrabold text-indigo-500 font-mono mt-1">
                    {skills.length}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">Across 6 Categories</div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="text-xs font-mono text-slate-500 uppercase">Certificates</div>
                  <div className="text-3xl font-extrabold text-purple-500 font-mono mt-1">
                    {certificates.length}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">AWS, GCP, CKA, Meta</div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="text-xs font-mono text-slate-500 uppercase">Messages</div>
                  <div className="text-3xl font-extrabold text-emerald-500 font-mono mt-1">
                    {messages.length}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {unreadMessagesCount} unread transmissions
                  </div>
                </div>
              </div>

              {/* Quick Actions & System Info */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Supabase Status Card */}
                <div className="p-6 rounded-3xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-cyan-500" />
                      <h3 className="text-sm font-bold">Supabase Database Connection</h3>
                    </div>
                    <button
                      onClick={runSupabaseCheck}
                      disabled={isTestingSupabase}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-cyan-500 transition-colors"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isTestingSupabase ? 'animate-spin' : ''}`} />
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          supabaseStatus?.connected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                        }`}
                      ></span>
                      <span className="font-semibold">
                        {supabaseStatus?.connected ? 'Live Cloud Database Active' : 'Local Storage Mode'}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                      {supabaseStatus?.message}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveTab('supabase')}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
                    >
                      Configure Keys & View SQL Schema
                    </button>
                  </div>
                </div>

                {/* Project Exporter Card */}
                <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/30 to-purple-950/20 border border-indigo-500/30 shadow-sm space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    <h3 className="text-sm font-bold text-white">Full Next.js 15 ZIP Export</h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    Generate a self-contained, production-ready codebase with TypeScript, Tailwind CSS, Supabase SQL schema, RLS policies, and Vercel configuration ready to extract and run.
                  </p>
                  <button
                    onClick={handleDownloadZip}
                    disabled={isExporting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-300 hover:from-cyan-300 hover:to-indigo-200 shadow-md shadow-cyan-500/20 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isExporting ? 'Generating ZIP...' : 'Download Complete Project ZIP'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: PROFILE & ABOUT */}
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Profile Configuration</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Manage primary identity, hero headline, biography, photo/avatar, and statistics.
                </p>
              </div>

              {/* Enhanced Profile Photo Uploader Card */}
              <ProfilePhotoUploader
                currentPhotoUrl={profile.avatarUrl}
                onPhotoChange={(newUrl) => updateProfile({ avatarUrl: newUrl })}
                userName={profile.name}
              />

              <div className="p-6 rounded-3xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => updateProfile({ name: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      Professional Title
                    </label>
                    <input
                      type="text"
                      value={profile.title}
                      onChange={(e) => updateProfile({ title: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                    Tagline / Sub-Headline
                  </label>
                  <input
                    type="text"
                    value={profile.tagline}
                    onChange={(e) => updateProfile({ tagline: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                    Biography (About Section)
                  </label>
                  <textarea
                    rows={4}
                    value={profile.bio}
                    onChange={(e) => updateProfile({ bio: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:border-cyan-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => updateProfile({ location: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => updateProfile({ email: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                {/* Socials */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="text"
                      value={profile.githubUrl}
                      onChange={(e) => updateProfile({ githubUrl: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="text"
                      value={profile.linkedinUrl}
                      onChange={(e) => updateProfile({ linkedinUrl: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      Twitter/X URL
                    </label>
                    <input
                      type="text"
                      value={profile.twitterUrl}
                      onChange={(e) => updateProfile({ twitterUrl: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Projects Management</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Add, edit, feature, or delete showcase items.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingProject({
                      title: '',
                      shortDescription: '',
                      fullDescription: '',
                      category: 'Full-Stack',
                      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
                      technologies: ['TypeScript', 'Next.js 15', 'Tailwind CSS'],
                      featured: true,
                      keyFeatures: ['High throughput execution', 'Real-time WebSocket telemetry'],
                      completionDate: '2026-01',
                      displayOrder: projects.length + 1,
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {/* Projects List Table / Cards */}
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={proj.imageUrl}
                        alt={proj.title}
                        className="w-16 h-16 rounded-xl object-cover bg-slate-900 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white">{proj.title}</h3>
                          {proj.featured && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500 text-slate-950">
                              Featured
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                          {proj.category} • {proj.technologies.join(', ')}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => setEditingProject(proj)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteProject(proj.id)}
                        className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Skills Matrix</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Manage technology proficiencies and categorized progress meters.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingSkill({
                      name: '',
                      category: 'Frontend',
                      proficiency: 90,
                      experienceYears: 3,
                      description: '',
                      displayOrder: skills.length + 1,
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Skill</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-4 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{skill.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                        {skill.category} • {skill.proficiency}%
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setEditingSkill(skill)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteSkill(skill.id)}
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Career Experience</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Maintain career chronology and achievements.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingExp({
                      company: '',
                      role: '',
                      employmentType: 'Full-time',
                      location: '',
                      startDate: '2024-01',
                      endDate: 'Present',
                      isCurrent: true,
                      description: '',
                      achievements: ['Shipped core feature increasing performance.'],
                      technologies: ['TypeScript', 'Node.js', 'PostgreSQL'],
                      displayOrder: experience.length + 1,
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Experience</span>
                </button>
              </div>

              <div className="space-y-4">
                {experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-base font-bold text-slate-900 dark:text-white">
                        {exp.role} @ {exp.company}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                        {exp.startDate} - {exp.endDate} • {exp.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingExp(exp)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteExperience(exp.id)}
                        className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: EDUCATION */}
          {activeTab === 'education' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Education Timeline</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Degrees, universities, honors, and coursework.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingEdu({
                      institution: '',
                      degree: 'Bachelor of Science (B.S.)',
                      fieldOfStudy: 'Computer Science',
                      startYear: '2022',
                      endYear: '2026',
                      gradeOrGpa: '3.9 / 4.0',
                      location: '',
                      description: '',
                      coursework: ['Distributed Systems', 'Algorithms'],
                      displayOrder: education.length + 1,
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Education</span>
                </button>
              </div>

              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-base font-bold text-slate-900 dark:text-white">
                        {edu.degree} in {edu.fieldOfStudy}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                        {edu.institution} • {edu.startYear} - {edu.endYear}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingEdu(edu)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteEducation(edu.id)}
                        className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Certificates & Licenses</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Industry credentials and verified accreditations.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingCert({
                      title: '',
                      issuingOrganization: '',
                      issueDate: '2025-01',
                      credentialId: '',
                      credentialUrl: '',
                      skillsCovered: ['Cloud Architecture'],
                      displayOrder: certificates.length + 1,
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Certificate</span>
                </button>
              </div>

              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-base font-bold text-slate-900 dark:text-white">{cert.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                        {cert.issuingOrganization} • Issued {cert.issueDate}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingCert(cert)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteCertificate(cert.id)}
                        className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: RESUMES */}
          {activeTab === 'resumes' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Resume Repository</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Upload, replace, and designate the active downloadable resume version.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="text-sm font-bold">Add New Resume Version</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="File Title (e.g. Senior_SWE_Resume_2026.pdf)"
                    value={newResumeTitle}
                    onChange={(e) => setNewResumeTitle(e.target.value)}
                    className="px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  />
                  <input
                    type="text"
                    placeholder="File URL or Link"
                    value={newResumeUrl}
                    onChange={(e) => setNewResumeUrl(e.target.value)}
                    className="px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  />
                </div>
                <button
                  onClick={() => {
                    if (!newResumeTitle.trim()) return;
                    addResume({
                      title: newResumeTitle,
                      fileUrl: newResumeUrl || '#resume',
                      fileSize: '190 KB',
                      uploadedAt: new Date().toISOString().split('T')[0],
                      isActive: true,
                    });
                    setNewResumeTitle('');
                    setNewResumeUrl('');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 shadow-md"
                >
                  Save & Publish Resume
                </button>
              </div>

              <div className="space-y-4">
                {resumes.map((res) => (
                  <div
                    key={res.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{res.title}</span>
                        {res.isActive && (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono">
                            Active Version
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">
                        Uploaded: {res.uploadedAt} • Size: {res.fileSize}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!res.isActive && (
                        <button
                          onClick={() => setActiveResume(res.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20"
                        >
                          Set Active
                        </button>
                      )}
                      <button
                        onClick={() => deleteResume(res.id)}
                        className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: MEDIA */}
          {activeTab === 'media' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Media Gallery</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Manage event photos, keynotes, hackathons, and setup images.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingMedia({
                      title: '',
                      category: 'Conferences',
                      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
                      caption: '',
                      date: '2025-01',
                      tags: ['Tech', 'Innovation'],
                      displayOrder: media.length + 1,
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Media Item</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {media.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-36 object-cover rounded-xl bg-slate-950"
                    />
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {item.category} • {item.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setEditingMedia(item)}
                          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-400"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteMedia(item.id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: CONTACT MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Transmissions Inbox</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Review direct inquiries received via the contact form.
                </p>
              </div>

              {messages.length === 0 ? (
                <div className="p-12 text-center rounded-3xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800">
                  <Mail className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold">No Transmissions Received Yet</h3>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-6 rounded-3xl border transition-all ${
                        !msg.isRead
                          ? 'bg-cyan-500/5 dark:bg-cyan-950/20 border-cyan-500/40 shadow-sm'
                          : 'bg-white dark:bg-[#0a0d1e] border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">{msg.name}</h3>
                            {!msg.isRead && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500 text-slate-950 font-bold">
                                UNREAD
                              </span>
                            )}
                          </div>
                          <a
                            href={`mailto:${msg.email}`}
                            className="text-xs text-cyan-600 dark:text-cyan-400 font-mono hover:underline"
                          >
                            {msg.email}
                          </a>
                        </div>
                        <div className="text-xs font-mono text-slate-400">
                          {new Date(msg.createdAt).toLocaleString()}
                        </div>
                      </div>

                      <div className="font-semibold text-sm text-slate-800 dark:text-slate-200 mb-2">
                        {msg.subject}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-4">
                        {msg.message}
                      </p>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                        <a
                          href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-all"
                        >
                          Reply via Email
                        </a>
                        <button
                          onClick={() => markMessageRead(msg.id, !msg.isRead)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          {msg.isRead ? 'Mark Unread' : 'Mark Read'}
                        </button>
                        <button
                          onClick={() => deleteMessage(msg.id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: SUPABASE & SQL CONFIG */}
          {activeTab === 'supabase' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Supabase Cloud Integration</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Configure live PostgreSQL database connection and review Row Level Security (RLS) SQL scripts.
                </p>
              </div>

              {/* Live Config Form */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Live Supabase Database Credentials
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      Project URL (NEXT_PUBLIC_SUPABASE_URL)
                    </label>
                    <input
                      type="text"
                      value={customSupabaseUrl}
                      onChange={(e) => setCustomSupabaseUrl(e.target.value)}
                      placeholder="https://xyzcompany.supabase.co"
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                      Anon Public Key (NEXT_PUBLIC_SUPABASE_ANON_KEY)
                    </label>
                    <input
                      type="password"
                      value={customSupabaseKey}
                      onChange={(e) => setCustomSupabaseKey(e.target.value)}
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                      className="w-full px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={handleSaveCredentials}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
                  >
                    Save & Test Connection
                  </button>

                  <button
                    onClick={handleClearCredentials}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    Revert to Local / Sandbox Mode
                  </button>
                </div>
              </div>

              {/* Complete SQL Schema Viewer */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#0a0d1e] border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Complete PostgreSQL Schema & RLS Policies
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">
                      Copy and paste into your Supabase Dashboard SQL Editor.
                    </p>
                  </div>
                  <button
                    onClick={handleCopySql}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy SQL</span>
                  </button>
                </div>

                <pre className="p-4 rounded-2xl bg-slate-950 text-cyan-300 font-mono text-xs overflow-x-auto max-h-96 border border-slate-800">
                  {SUPABASE_SQL_SCHEMA}
                </pre>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: EDIT PROJECT */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#080b1a] p-6 sm:p-8 border border-slate-200 dark:border-cyan-500/30 text-slate-900 dark:text-white shadow-2xl">
            <h3 className="text-xl font-bold mb-4">
              {'id' in editingProject ? 'Edit Project' : 'Create New Project'}
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Title</label>
                <input
                  type="text"
                  value={editingProject.title || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>

              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Short Summary</label>
                <input
                  type="text"
                  value={editingProject.shortDescription || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>

              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Full Description</label>
                <textarea
                  rows={3}
                  value={editingProject.fullDescription || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, fullDescription: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="font-mono font-semibold uppercase text-slate-500 text-[11px] block mb-1">Category</label>
                  <select
                    value={editingProject.category || 'Full-Stack'}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as ProjectCategory })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  >
                    <option value="Full-Stack">Full-Stack</option>
                    <option value="AI & ML">AI & ML</option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="Open Source">Open Source</option>
                  </select>
                </div>

                <ImageFileInput
                  label="Project Showcase Image"
                  value={editingProject.imageUrl || ''}
                  onChange={(val) => setEditingProject({ ...editingProject, imageUrl: val })}
                  placeholder="https://images.unsplash.com/..."
                  aspectRatioClass="h-32"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-mono font-semibold uppercase text-slate-500">GitHub Repo URL</label>
                  <input
                    type="text"
                    value={editingProject.githubUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                    className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  />
                </div>
                <div>
                  <label className="font-mono font-semibold uppercase text-slate-500">Live Demo URL</label>
                  <input
                    type="text"
                    value={editingProject.demoUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, demoUrl: e.target.value })}
                    className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="edit-proj-featured"
                  checked={Boolean(editingProject.featured)}
                  onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                  className="rounded"
                />
                <label htmlFor="edit-proj-featured" className="font-medium cursor-pointer">
                  Feature in Hero Spotlight
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-200 dark:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if ('id' in editingProject && editingProject.id) {
                    updateProject(editingProject.id, editingProject as Project);
                  } else {
                    addProject(editingProject as Omit<Project, 'id'>);
                  }
                  setEditingProject(null);
                }}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 shadow-md"
              >
                Save Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EDIT MEDIA */}
      {editingMedia && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#080b1a] p-6 sm:p-8 border border-slate-200 dark:border-cyan-500/30 text-slate-900 dark:text-white shadow-2xl">
            <h3 className="text-xl font-bold mb-4">
              {'id' in editingMedia ? 'Edit Media Gallery Item' : 'Add New Media Item'}
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Title</label>
                <input
                  type="text"
                  value={editingMedia.title || ''}
                  onChange={(e) => setEditingMedia({ ...editingMedia, title: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-mono font-semibold uppercase text-slate-500">Category</label>
                  <select
                    value={editingMedia.category || 'Conferences'}
                    onChange={(e) => setEditingMedia({ ...editingMedia, category: e.target.value as MediaCategory })}
                    className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  >
                    <option value="Conferences">Conferences</option>
                    <option value="Hackathons">Hackathons</option>
                    <option value="Workspace">Workspace</option>
                    <option value="Open Source">Open Source</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono font-semibold uppercase text-slate-500">Date</label>
                  <input
                    type="text"
                    value={editingMedia.date || '2025-01'}
                    onChange={(e) => setEditingMedia({ ...editingMedia, date: e.target.value })}
                    className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  />
                </div>
              </div>

              <ImageFileInput
                label="Media Photo / Snapshot"
                value={editingMedia.imageUrl || ''}
                onChange={(val) => setEditingMedia({ ...editingMedia, imageUrl: val })}
                aspectRatioClass="h-32"
              />

              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Caption</label>
                <input
                  type="text"
                  value={editingMedia.caption || ''}
                  onChange={(e) => setEditingMedia({ ...editingMedia, caption: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setEditingMedia(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-200 dark:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if ('id' in editingMedia && editingMedia.id) {
                    updateMedia(editingMedia.id, editingMedia as MediaItem);
                  } else {
                    addMedia(editingMedia as Omit<MediaItem, 'id'>);
                  }
                  setEditingMedia(null);
                }}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 shadow-md"
              >
                Save Media Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EDIT CERTIFICATE */}
      {editingCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#080b1a] p-6 sm:p-8 border border-slate-200 dark:border-cyan-500/30 text-slate-900 dark:text-white shadow-2xl">
            <h3 className="text-xl font-bold mb-4">
              {'id' in editingCert ? 'Edit Certificate' : 'Add New Certificate'}
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Certificate Title</label>
                <input
                  type="text"
                  value={editingCert.title || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-mono font-semibold uppercase text-slate-500">Issuing Authority</label>
                  <input
                    type="text"
                    value={editingCert.issuingOrganization || ''}
                    onChange={(e) => setEditingCert({ ...editingCert, issuingOrganization: e.target.value })}
                    className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  />
                </div>
                <div>
                  <label className="font-mono font-semibold uppercase text-slate-500">Issue Date</label>
                  <input
                    type="text"
                    value={editingCert.issueDate || '2025-01'}
                    onChange={(e) => setEditingCert({ ...editingCert, issueDate: e.target.value })}
                    className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Credential Verification URL</label>
                <input
                  type="text"
                  value={editingCert.credentialUrl || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, credentialUrl: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>

              <ImageFileInput
                label="Certificate Badge / Document"
                value={editingCert.imageUrl || ''}
                onChange={(val) => setEditingCert({ ...editingCert, imageUrl: val })}
                aspectRatioClass="h-28"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setEditingCert(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-200 dark:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if ('id' in editingCert && editingCert.id) {
                    updateCertificate(editingCert.id, editingCert as Certificate);
                  } else {
                    addCertificate(editingCert as Omit<Certificate, 'id'>);
                  }
                  setEditingCert(null);
                }}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 shadow-md"
              >
                Save Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EDIT SKILL */}
      {editingSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#080b1a] p-6 sm:p-8 border border-slate-200 dark:border-cyan-500/30 text-slate-900 dark:text-white shadow-2xl">
            <h3 className="text-xl font-bold mb-4">
              {'id' in editingSkill ? 'Edit Skill' : 'Create New Skill'}
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Skill Name</label>
                <input
                  type="text"
                  value={editingSkill.name || ''}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>

              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Category</label>
                <select
                  value={editingSkill.category || 'Frontend'}
                  onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value as SkillCategory })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend & Systems">Backend & Systems</option>
                  <option value="Cloud & DevOps">Cloud & DevOps</option>
                  <option value="Databases">Databases</option>
                  <option value="AI & Machine Learning">AI & Machine Learning</option>
                  <option value="Tools & Architecture">Tools & Architecture</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between font-mono font-semibold uppercase text-slate-500 mb-1">
                  <span>Proficiency</span>
                  <span className="text-cyan-500">{editingSkill.proficiency || 85}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={editingSkill.proficiency || 85}
                  onChange={(e) => setEditingSkill({ ...editingSkill, proficiency: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div>
                <label className="font-mono font-semibold uppercase text-slate-500">Description / Focus</label>
                <input
                  type="text"
                  value={editingSkill.description || ''}
                  onChange={(e) => setEditingSkill({ ...editingSkill, description: e.target.value })}
                  className="w-full px-3 py-2 mt-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setEditingSkill(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-200 dark:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if ('id' in editingSkill && editingSkill.id) {
                    updateSkill(editingSkill.id, editingSkill as Skill);
                  } else {
                    addSkill(editingSkill as Omit<Skill, 'id'>);
                  }
                  setEditingSkill(null);
                }}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-slate-950 shadow-md"
              >
                Save Skill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
