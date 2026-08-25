import React from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { UniverseBackground } from './components/UniverseBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ResumeSection } from './components/ResumeSection';
import { MediaGallerySection } from './components/MediaGallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/modals/ProjectModal';
import { CertificateModal } from './components/modals/CertificateModal';
import { MediaModal } from './components/modals/MediaModal';
import { ToastContainer } from './components/ToastContainer';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { currentView, isAdmin } = usePortfolio();

  if (currentView === 'admin-login') {
    return (
      <div className="relative min-h-screen bg-slate-50 dark:bg-[#050713] text-slate-900 dark:text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans transition-colors duration-300">
        <UniverseBackground />
        <AdminLogin />
        <ToastContainer />
      </div>
    );
  }

  if (currentView === 'admin' && isAdmin) {
    return (
      <div className="relative min-h-screen bg-slate-50 dark:bg-[#050713] text-slate-900 dark:text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans transition-colors duration-300">
        <AdminDashboard />
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#050713] text-slate-900 dark:text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans transition-colors duration-300">
      {/* Dynamic Celestial Space Background */}
      <UniverseBackground />

      {/* Primary Fixed Navigation Bar */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificatesSection />
        <ResumeSection />
        <MediaGallerySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Global Modals & Lightboxes */}
      <ProjectModal />
      <CertificateModal />
      <MediaModal />

      {/* Floating System HUD Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <PortfolioProvider>
      <MainContent />
    </PortfolioProvider>
  );
}

export default App;
