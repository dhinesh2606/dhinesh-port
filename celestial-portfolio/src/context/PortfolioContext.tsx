import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Profile,
  Education,
  Skill,
  Experience,
  Project,
  Certificate,
  ResumeItem,
  MediaItem,
  ContactMessage,
  ThemeMode,
  AccentColor,
  ToastNotification,
} from '../types';
import {
  initialProfile,
  initialProjects,
  initialSkills,
  initialExperience,
  initialEducation,
  initialCertificates,
  initialResumes,
  initialMedia,
  initialMessages,
} from '../data/initialData';
import { getSupabase } from '../lib/supabase/client';
import { THEME_PRESETS, ACCENT_COLORS, applyThemeVariables, ThemePreset } from '../lib/themePresets';

interface PortfolioContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  
  // Theme Color System
  accentColor: AccentColor;
  setAccentColor: (accent: AccentColor) => void;
  cycleAccentColor: () => void;
  currentPreset: ThemePreset;
  
  // Data
  profile: Profile;
  updateProfile: (profile: Partial<Profile>) => Promise<void>;
  
  projects: Project[];
  addProject: (project: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (id: string, project: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  
  skills: Skill[];
  addSkill: (skill: Omit<Skill, 'id'>) => Promise<void>;
  updateSkill: (id: string, skill: Partial<Skill>) => Promise<void>;
  deleteSkill: (id: string) => Promise<void>;
  
  experience: Experience[];
  addExperience: (exp: Omit<Experience, 'id'>) => Promise<void>;
  updateExperience: (id: string, exp: Partial<Experience>) => Promise<void>;
  deleteExperience: (id: string) => Promise<void>;
  
  education: Education[];
  addEducation: (edu: Omit<Education, 'id'>) => Promise<void>;
  updateEducation: (id: string, edu: Partial<Education>) => Promise<void>;
  deleteEducation: (id: string) => Promise<void>;
  
  certificates: Certificate[];
  addCertificate: (cert: Omit<Certificate, 'id'>) => Promise<void>;
  updateCertificate: (id: string, cert: Partial<Certificate>) => Promise<void>;
  deleteCertificate: (id: string) => Promise<void>;
  
  resumes: ResumeItem[];
  addResume: (resume: Omit<ResumeItem, 'id'>) => Promise<void>;
  setActiveResume: (id: string) => Promise<void>;
  deleteResume: (id: string) => Promise<void>;
  
  media: MediaItem[];
  addMedia: (item: Omit<MediaItem, 'id'>) => Promise<void>;
  updateMedia: (id: string, item: Partial<MediaItem>) => Promise<void>;
  deleteMedia: (id: string) => Promise<void>;
  
  messages: ContactMessage[];
  sendMessage: (msg: { name: string; email: string; subject: string; message: string }) => Promise<boolean>;
  markMessageRead: (id: string, isRead: boolean) => Promise<void>;
  deleteMessage: (id: string) => Promise<void>;
  
  // Auth & Admin
  isAdmin: boolean;
  adminEmail: string | null;
  loginAsDemoAdmin: () => void;
  loginWithSupabaseAuth: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  
  // Modals & Navigation
  currentView: 'public' | 'admin' | 'admin-login';
  setCurrentView: (view: 'public' | 'admin' | 'admin-login') => void;
  
  selectedProject: Project | null;
  setSelectedProject: (proj: Project | null) => void;
  selectedCertificate: Certificate | null;
  setSelectedCertificate: (cert: Certificate | null) => void;
  selectedMedia: MediaItem | null;
  setSelectedMedia: (item: MediaItem | null) => void;
  
  // Notification Toasts
  toasts: ToastNotification[];
  addToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;

  // Reset to sample defaults
  resetToSampleData: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_theme') as ThemeMode;
      return saved || 'dark';
    }
    return 'dark';
  });

  // Accent Color state
  const [accentColor, setAccentColorState] = useState<AccentColor>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_accent') as AccentColor;
      return saved && THEME_PRESETS[saved] ? saved : 'cyan';
    }
    return 'cyan';
  });

  const setAccentColor = (newAccent: AccentColor) => {
    setAccentColorState(newAccent);
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio_accent', newAccent);
      applyThemeVariables(newAccent);
    }
  };

  const cycleAccentColor = () => {
    const currentIndex = ACCENT_COLORS.indexOf(accentColor);
    const nextIndex = (currentIndex + 1) % ACCENT_COLORS.length;
    setAccentColor(ACCENT_COLORS[nextIndex]);
  };

  const currentPreset = THEME_PRESETS[accentColor] || THEME_PRESETS.cyan;

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio_theme', newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    applyThemeVariables(accentColor);
  }, [theme, accentColor]);

  // Main state with localStorage persistence for seamless instant preview & offline robustness
  const [profile, setProfileState] = useState<Profile>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_profile') : null;
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [projects, setProjectsState] = useState<Project[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_projects') : null;
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [skills, setSkillsState] = useState<Skill[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_skills') : null;
    return saved ? JSON.parse(saved) : initialSkills;
  });

  const [experience, setExperienceState] = useState<Experience[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_experience') : null;
    return saved ? JSON.parse(saved) : initialExperience;
  });

  const [education, setEducationState] = useState<Education[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_education') : null;
    return saved ? JSON.parse(saved) : initialEducation;
  });

  const [certificates, setCertificatesState] = useState<Certificate[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_certificates') : null;
    return saved ? JSON.parse(saved) : initialCertificates;
  });

  const [resumes, setResumesState] = useState<ResumeItem[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_resumes') : null;
    return saved ? JSON.parse(saved) : initialResumes;
  });

  const [media, setMediaState] = useState<MediaItem[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_media') : null;
    return saved ? JSON.parse(saved) : initialMedia;
  });

  const [messages, setMessagesState] = useState<ContactMessage[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('data_messages') : null;
    return saved ? JSON.parse(saved) : initialMessages;
  });

  // Admin Auth State
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('is_admin_logged_in') === 'true';
    }
    return false;
  });
  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('admin_email');
    }
    return null;
  });

  // Navigation / View state
  const [currentView, setCurrentViewState] = useState<'public' | 'admin' | 'admin-login'>('public');

  // Handle URL hash changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#admin') {
        setCurrentViewState(isAdmin ? 'admin' : 'admin-login');
      } else if (hash === '#admin-login') {
        setCurrentViewState('admin-login');
      } else if (!hash.startsWith('#admin')) {
        setCurrentViewState('public');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [isAdmin]);

  const setCurrentView = (view: 'public' | 'admin' | 'admin-login') => {
    setCurrentViewState(view);
    if (view === 'admin') {
      window.location.hash = 'admin';
    } else if (view === 'admin-login') {
      window.location.hash = 'admin-login';
    } else {
      window.location.hash = '';
    }
  };

  // Modals
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Save to localStorage whenever state updates
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('data_profile', JSON.stringify(profile));
      localStorage.setItem('data_projects', JSON.stringify(projects));
      localStorage.setItem('data_skills', JSON.stringify(skills));
      localStorage.setItem('data_experience', JSON.stringify(experience));
      localStorage.setItem('data_education', JSON.stringify(education));
      localStorage.setItem('data_certificates', JSON.stringify(certificates));
      localStorage.setItem('data_resumes', JSON.stringify(resumes));
      localStorage.setItem('data_media', JSON.stringify(media));
      localStorage.setItem('data_messages', JSON.stringify(messages));
    }
  }, [profile, projects, skills, experience, education, certificates, resumes, media, messages]);

  // Sync with Supabase on mount if configured
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    const fetchFromSupabase = async () => {
      try {
        const { data: profData } = await supabase.from('profiles').select('*').single();
        if (profData) {
          setProfileState({
            id: profData.id,
            name: profData.name,
            title: profData.title,
            tagline: profData.tagline || '',
            bio: profData.bio,
            aboutHighlights: profData.about_highlights || [],
            avatarUrl: profData.avatar_url || '',
            resumeUrl: profData.resume_url || '#resume',
            status: profData.status || '',
            location: profData.location || '',
            email: profData.email || '',
            githubUrl: profData.github_url || '',
            linkedinUrl: profData.linkedin_url || '',
            twitterUrl: profData.twitter_url || '',
            leetcodeUrl: profData.leetcode_url || '',
            stats: {
              yearsExperience: profData.years_experience || 5,
              projectsCompleted: profData.projects_completed || 20,
              certificatesEarned: profData.certificates_earned || 5,
              githubContributions: profData.github_contributions || 1000,
            },
          });
        }
      } catch (err) {
        console.debug('Supabase sync skipped/offline', err);
      }
    };
    fetchFromSupabase();
  }, []);

  // Profile operations
  const updateProfile = async (updates: Partial<Profile>) => {
    const updated = { ...profile, ...updates };
    setProfileState(updated);
    addToast('Profile updated successfully!');

    const supabase = getSupabase();
    if (supabase) {
      try {
        await supabase.from('profiles').upsert({
          id: updated.id,
          name: updated.name,
          title: updated.title,
          tagline: updated.tagline,
          bio: updated.bio,
          about_highlights: updated.aboutHighlights,
          avatar_url: updated.avatarUrl,
          resume_url: updated.resumeUrl,
          status: updated.status,
          location: updated.location,
          email: updated.email,
          github_url: updated.githubUrl,
          linkedin_url: updated.linkedinUrl,
          twitter_url: updated.twitterUrl,
          leetcode_url: updated.leetcodeUrl,
          years_experience: updated.stats.yearsExperience,
          projects_completed: updated.stats.projectsCompleted,
          certificates_earned: updated.stats.certificatesEarned,
          github_contributions: updated.stats.githubContributions,
        });
      } catch (err) {
        console.error('Supabase profile sync error:', err);
      }
    }
  };

  // Projects operations
  const addProject = async (newProj: Omit<Project, 'id'>) => {
    const project: Project = {
      ...newProj,
      id: `proj-${Date.now()}`,
    };
    setProjectsState((prev) => [project, ...prev]);
    addToast(`Project "${project.title}" added successfully!`);

    const supabase = getSupabase();
    if (supabase) {
      try {
        await supabase.from('projects').insert([
          {
            title: project.title,
            short_description: project.shortDescription,
            full_description: project.fullDescription,
            category: project.category,
            image_url: project.imageUrl,
            technologies: project.technologies,
            github_url: project.githubUrl,
            demo_url: project.demoUrl,
            featured: project.featured,
            key_features: project.keyFeatures,
            architecture_notes: project.architectureNotes,
            completion_date: project.completionDate,
            display_order: project.displayOrder,
          },
        ]);
      } catch (err) {
        console.error('Supabase project insert error:', err);
      }
    }
  };

  const updateProject = async (id: string, updates: Partial<Project>) => {
    setProjectsState((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    addToast('Project updated successfully!');
  };

  const deleteProject = async (id: string) => {
    setProjectsState((prev) => prev.filter((p) => p.id !== id));
    addToast('Project deleted', 'info');
  };

  // Skills operations
  const addSkill = async (newSkill: Omit<Skill, 'id'>) => {
    const skill: Skill = {
      ...newSkill,
      id: `sk-${Date.now()}`,
    };
    setSkillsState((prev) => [...prev, skill]);
    addToast(`Skill "${skill.name}" added!`);
  };

  const updateSkill = async (id: string, updates: Partial<Skill>) => {
    setSkillsState((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
    addToast('Skill updated');
  };

  const deleteSkill = async (id: string) => {
    setSkillsState((prev) => prev.filter((s) => s.id !== id));
    addToast('Skill removed', 'info');
  };

  // Experience operations
  const addExperience = async (newExp: Omit<Experience, 'id'>) => {
    const exp: Experience = {
      ...newExp,
      id: `exp-${Date.now()}`,
    };
    setExperienceState((prev) => [exp, ...prev]);
    addToast(`Experience at "${exp.company}" added!`);
  };

  const updateExperience = async (id: string, updates: Partial<Experience>) => {
    setExperienceState((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
    addToast('Experience updated');
  };

  const deleteExperience = async (id: string) => {
    setExperienceState((prev) => prev.filter((e) => e.id !== id));
    addToast('Experience deleted', 'info');
  };

  // Education operations
  const addEducation = async (newEdu: Omit<Education, 'id'>) => {
    const edu: Education = {
      ...newEdu,
      id: `edu-${Date.now()}`,
    };
    setEducationState((prev) => [edu, ...prev]);
    addToast(`Education at "${edu.institution}" added!`);
  };

  const updateEducation = async (id: string, updates: Partial<Education>) => {
    setEducationState((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
    addToast('Education updated');
  };

  const deleteEducation = async (id: string) => {
    setEducationState((prev) => prev.filter((e) => e.id !== id));
    addToast('Education deleted', 'info');
  };

  // Certificate operations
  const addCertificate = async (newCert: Omit<Certificate, 'id'>) => {
    const cert: Certificate = {
      ...newCert,
      id: `cert-${Date.now()}`,
    };
    setCertificatesState((prev) => [cert, ...prev]);
    addToast(`Certificate "${cert.title}" added!`);
  };

  const updateCertificate = async (id: string, updates: Partial<Certificate>) => {
    setCertificatesState((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    addToast('Certificate updated');
  };

  const deleteCertificate = async (id: string) => {
    setCertificatesState((prev) => prev.filter((c) => c.id !== id));
    addToast('Certificate deleted', 'info');
  };

  // Resume operations
  const addResume = async (newRes: Omit<ResumeItem, 'id'>) => {
    const resume: ResumeItem = {
      ...newRes,
      id: `res-${Date.now()}`,
    };
    setResumesState((prev) => [resume, ...prev]);
    addToast('New resume uploaded and saved!');
  };

  const setActiveResume = async (id: string) => {
    setResumesState((prev) =>
      prev.map((r) => ({
        ...r,
        isActive: r.id === id,
      }))
    );
    addToast('Active resume version set');
  };

  const deleteResume = async (id: string) => {
    setResumesState((prev) => prev.filter((r) => r.id !== id));
    addToast('Resume deleted', 'info');
  };

  // Media operations
  const addMedia = async (newItem: Omit<MediaItem, 'id'>) => {
    const item: MediaItem = {
      ...newItem,
      id: `med-${Date.now()}`,
    };
    setMediaState((prev) => [item, ...prev]);
    addToast(`Media item "${item.title}" added!`);
  };

  const updateMedia = async (id: string, updates: Partial<MediaItem>) => {
    setMediaState((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
    addToast('Media item updated');
  };

  const deleteMedia = async (id: string) => {
    setMediaState((prev) => prev.filter((m) => m.id !== id));
    addToast('Media item deleted', 'info');
  };

  // Contact messages
  const sendMessage = async (msg: { name: string; email: string; subject: string; message: string }): Promise<boolean> => {
    const newMsg: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: msg.name,
      email: msg.email,
      subject: msg.subject,
      message: msg.message,
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setMessagesState((prev) => [newMsg, ...prev]);
    addToast('Message transmitted successfully! I will respond promptly.');

    const supabase = getSupabase();
    if (supabase) {
      try {
        await supabase.from('contact_messages').insert([
          {
            name: msg.name,
            email: msg.email,
            subject: msg.subject,
            message: msg.message,
          },
        ]);
      } catch (err) {
        console.error('Supabase message insert error:', err);
      }
    }
    return true;
  };

  const markMessageRead = async (id: string, isRead: boolean) => {
    setMessagesState((prev) => prev.map((m) => (m.id === id ? { ...m, isRead } : m)));
  };

  const deleteMessage = async (id: string) => {
    setMessagesState((prev) => prev.filter((m) => m.id !== id));
    addToast('Message deleted', 'info');
  };

  // Auth
  const loginAsDemoAdmin = () => {
    setIsAdmin(true);
    setAdminEmail('admin@celestial-portfolio.io');
    if (typeof window !== 'undefined') {
      localStorage.setItem('is_admin_logged_in', 'true');
      localStorage.setItem('admin_email', 'admin@celestial-portfolio.io');
    }
    addToast('Authenticated as Administrator (Demo Mode)');
    setCurrentView('admin');
  };

  const loginWithSupabaseAuth = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    const supabase = getSupabase();
    if (!supabase) {
      // If not configured, provide clear fallback
      if (email && pass) {
        loginAsDemoAdmin();
        return { success: true };
      }
      return { success: false, error: 'Please enter valid credentials.' };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      });
      if (error) {
        return { success: false, error: error.message };
      }
      setIsAdmin(true);
      setAdminEmail(data.user?.email || email);
      if (typeof window !== 'undefined') {
        localStorage.setItem('is_admin_logged_in', 'true');
        localStorage.setItem('admin_email', data.user?.email || email);
      }
      addToast('Authenticated via Supabase Auth');
      setCurrentView('admin');
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Authentication failed.' };
    }
  };

  const logout = () => {
    setIsAdmin(false);
    setAdminEmail(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('is_admin_logged_in');
      localStorage.removeItem('admin_email');
    }
    const supabase = getSupabase();
    if (supabase) {
      supabase.auth.signOut().catch(() => {});
    }
    addToast('Logged out of Admin Portal', 'info');
    setCurrentView('public');
  };

  const resetToSampleData = () => {
    setProfileState(initialProfile);
    setProjectsState(initialProjects);
    setSkillsState(initialSkills);
    setExperienceState(initialExperience);
    setEducationState(initialEducation);
    setCertificatesState(initialCertificates);
    setResumesState(initialResumes);
    setMediaState(initialMedia);
    setMessagesState(initialMessages);
    addToast('Portfolio restored to initial sample data!', 'info');
  };

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        accentColor,
        setAccentColor,
        cycleAccentColor,
        currentPreset,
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
        sendMessage,
        markMessageRead,
        deleteMessage,
        isAdmin,
        adminEmail,
        loginAsDemoAdmin,
        loginWithSupabaseAuth,
        logout,
        currentView,
        setCurrentView,
        selectedProject,
        setSelectedProject,
        selectedCertificate,
        setSelectedCertificate,
        selectedMedia,
        setSelectedMedia,
        toasts,
        addToast,
        removeToast,
        resetToSampleData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
