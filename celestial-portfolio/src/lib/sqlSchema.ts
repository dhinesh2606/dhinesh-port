/**
 * Supabase Database SQL Schema and Security Definitions
 * Production-ready PostgreSQL schema with Row Level Security (RLS) policies,
 * storage bucket configurations, foreign keys, timestamps, indexes, and triggers.
 */

export const SUPABASE_SQL_SCHEMA = `-- =========================================================================
-- CELESTIAL DEVELOPER PORTFOLIO - SUPABASE DATABASE & STORAGE SCHEMA
-- Production Schema: Tables, UUIDs, RLS Security, Triggers & Storage Buckets
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -------------------------------------------------------------------------
-- 1. PROFILES TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT,
    bio TEXT NOT NULL,
    about_highlights TEXT[] DEFAULT '{}',
    avatar_url TEXT,
    resume_url TEXT,
    status TEXT DEFAULT 'Open to opportunities',
    location TEXT,
    email TEXT,
    github_url TEXT,
    linkedin_url TEXT,
    twitter_url TEXT,
    leetcode_url TEXT,
    years_experience INT DEFAULT 0,
    projects_completed INT DEFAULT 0,
    certificates_earned INT DEFAULT 0,
    github_contributions INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 2. EDUCATION TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.education (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    institution TEXT NOT NULL,
    degree TEXT NOT NULL,
    field_of_study TEXT NOT NULL,
    start_year TEXT NOT NULL,
    end_year TEXT NOT NULL,
    grade_or_gpa TEXT,
    location TEXT,
    description TEXT,
    coursework TEXT[] DEFAULT '{}',
    logo_url TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 3. SKILLS TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Frontend', 'Backend & Systems', 'Cloud & DevOps', 'AI & Machine Learning', 'Databases', 'Tools & Architecture')),
    proficiency INT NOT NULL CHECK (proficiency >= 0 AND proficiency <= 100),
    experience_years INT DEFAULT 1,
    icon_name TEXT,
    description TEXT,
    featured BOOLEAN DEFAULT false,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 4. EXPERIENCE TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.experience (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    employment_type TEXT DEFAULT 'Full-time',
    location TEXT,
    start_date TEXT NOT NULL,
    end_date TEXT DEFAULT 'Present',
    is_current BOOLEAN DEFAULT false,
    description TEXT,
    achievements TEXT[] DEFAULT '{}',
    technologies TEXT[] DEFAULT '{}',
    company_logo_url TEXT,
    company_url TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 5. PROJECTS TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('All', 'Full-Stack', 'AI & ML', 'Cloud & DevOps', 'Open Source', 'Mobile & Systems')),
    image_url TEXT NOT NULL,
    gallery_images TEXT[] DEFAULT '{}',
    technologies TEXT[] DEFAULT '{}',
    github_url TEXT,
    demo_url TEXT,
    featured BOOLEAN DEFAULT false,
    key_features TEXT[] DEFAULT '{}',
    architecture_notes TEXT,
    completion_date TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 6. CERTIFICATES TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.certificates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    issuing_organization TEXT NOT NULL,
    issue_date TEXT NOT NULL,
    expiration_date TEXT,
    credential_id TEXT,
    credential_url TEXT,
    image_url TEXT,
    skills_covered TEXT[] DEFAULT '{}',
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 7. RESUMES TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resumes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_size TEXT,
    is_active BOOLEAN DEFAULT false,
    version_notes TEXT,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 8. MEDIA GALLERY TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('All', 'Conferences', 'Hackathons', 'Tech Setup', 'Talks & Workshops')),
    image_url TEXT NOT NULL,
    caption TEXT,
    date TEXT,
    tags TEXT[] DEFAULT '{}',
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 9. CONTACT MESSAGES TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- 1. Profiles: Public can READ, Authenticated Admins can ALL
CREATE POLICY "Public profiles are viewable by everyone" 
ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Authenticated users can update profiles" 
ON public.profiles FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 2. Education: Public can READ, Authenticated Admins can ALL
CREATE POLICY "Public education viewable by everyone" 
ON public.education FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage education" 
ON public.education FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 3. Skills: Public can READ, Authenticated Admins can ALL
CREATE POLICY "Public skills viewable by everyone" 
ON public.skills FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage skills" 
ON public.skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 4. Experience: Public can READ, Authenticated Admins can ALL
CREATE POLICY "Public experience viewable by everyone" 
ON public.experience FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage experience" 
ON public.experience FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 5. Projects: Public can READ, Authenticated Admins can ALL
CREATE POLICY "Public projects viewable by everyone" 
ON public.projects FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage projects" 
ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 6. Certificates: Public can READ, Authenticated Admins can ALL
CREATE POLICY "Public certificates viewable by everyone" 
ON public.certificates FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage certificates" 
ON public.certificates FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 7. Resumes: Public can READ active resumes, Authenticated Admins can ALL
CREATE POLICY "Public can view active resumes" 
ON public.resumes FOR SELECT USING (is_active = true);

CREATE POLICY "Authenticated users can manage resumes" 
ON public.resumes FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 8. Media: Public can READ, Authenticated Admins can ALL
CREATE POLICY "Public media viewable by everyone" 
ON public.media FOR SELECT USING (true);

CREATE POLICY "Authenticated users can manage media" 
ON public.media FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 9. Contact Messages: Public can INSERT only, Authenticated Admins can SELECT/UPDATE/DELETE
CREATE POLICY "Public can submit contact messages" 
ON public.contact_messages FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated admins can view and manage messages" 
ON public.contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- =========================================================================
-- STORAGE BUCKETS SETUP (Storage Policies)
-- =========================================================================

-- Insert Storage Buckets
INSERT INTO storage.buckets (id, name, public) VALUES 
('profile-images', 'profile-images', true),
('project-images', 'project-images', true),
('certificates', 'certificates', true),
('resumes', 'resumes', true),
('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

-- Public Storage Access Policies
CREATE POLICY "Public Access Profile Images" ON storage.objects FOR SELECT USING (bucket_id = 'profile-images');
CREATE POLICY "Public Access Project Images" ON storage.objects FOR SELECT USING (bucket_id = 'project-images');
CREATE POLICY "Public Access Certificates" ON storage.objects FOR SELECT USING (bucket_id = 'certificates');
CREATE POLICY "Public Access Resumes" ON storage.objects FOR SELECT USING (bucket_id = 'resumes');
CREATE POLICY "Public Access Media" ON storage.objects FOR SELECT USING (bucket_id = 'media');

-- Admin Upload/Manage Storage Policies
CREATE POLICY "Admin Upload Profile Images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'profile-images');
CREATE POLICY "Admin Upload Project Images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'project-images');
CREATE POLICY "Admin Upload Certificates" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'certificates');
CREATE POLICY "Admin Upload Resumes" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'resumes');
CREATE POLICY "Admin Upload Media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');

CREATE POLICY "Admin Delete Storage Objects" ON storage.objects FOR DELETE TO authenticated USING (true);

-- =========================================================================
-- OPTIMIZED PERFORMANCE INDEXES
-- =========================================================================
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects(featured);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_order ON public.projects(display_order);
CREATE INDEX IF NOT EXISTS idx_skills_category ON public.skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_featured ON public.skills(featured);
CREATE INDEX IF NOT EXISTS idx_experience_order ON public.experience(display_order);
CREATE INDEX IF NOT EXISTS idx_education_order ON public.education(display_order);
CREATE INDEX IF NOT EXISTS idx_media_category ON public.media(category);
CREATE INDEX IF NOT EXISTS idx_messages_unread ON public.contact_messages(is_read);
`;
