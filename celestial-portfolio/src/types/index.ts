export type ThemeMode = 'dark' | 'light';
export type AccentColor = 'cyan' | 'purple' | 'emerald' | 'amber' | 'rose' | 'blue';

export interface Profile {
  id: string;
  name: string;
  title: string;
  tagline: string;
  bio: string;
  aboutHighlights: string[];
  avatarUrl: string;
  profilePhoto?: string; // High-resolution profile photo or base64 data url
  resumeUrl: string;
  status: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  leetcodeUrl?: string;
  stats: {
    yearsExperience: number;
    projectsCompleted: number;
    certificatesEarned: number;
    githubContributions: number;
  };
  updatedAt?: string;
}

export interface ProfilePhotoFile {
  dataUrl: string;
  fileName: string;
  fileSizeKb: number;
  width?: number;
  height?: number;
  mimeType?: string;
  uploadedAt?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: string;
  endYear: string;
  gradeOrGpa?: string;
  location: string;
  description: string;
  coursework: string[];
  logoUrl?: string;
  displayOrder: number;
}

export type SkillCategory = 'Frontend' | 'Backend & Systems' | 'Cloud & DevOps' | 'AI & Machine Learning' | 'Databases' | 'Tools & Architecture';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number; // 0 - 100
  experienceYears?: number;
  iconName?: string;
  description?: string;
  featured?: boolean;
  displayOrder: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  location: string;
  startDate: string;
  endDate: string; // or 'Present'
  isCurrent: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
  companyLogoUrl?: string;
  companyUrl?: string;
  displayOrder: number;
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI & ML' | 'Cloud & DevOps' | 'Open Source' | 'Mobile & Systems';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  imageUrl: string;
  galleryImages?: string[];
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  keyFeatures: string[];
  architectureNotes?: string;
  completionDate: string;
  displayOrder: number;
}

export interface Certificate {
  id: string;
  title: string;
  issuingOrganization: string;
  issueDate: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  skillsCovered: string[];
  displayOrder: number;
}

export interface ResumeItem {
  id: string;
  title: string;
  fileUrl: string;
  fileSize?: string;
  uploadedAt: string;
  isActive: boolean;
  versionNotes?: string;
}

export type MediaCategory = 'All' | 'Conferences' | 'Hackathons' | 'Tech Setup' | 'Talks & Workshops';

export interface MediaItem {
  id: string;
  title: string;
  category: MediaCategory;
  imageUrl: string;
  caption: string;
  date: string;
  tags: string[];
  displayOrder: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  isArchived?: boolean;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}
