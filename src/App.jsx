import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useMatch } from 'react-router-dom';
import { PROJECTS } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { ProfileSidebar } from './components/ProfileSidebar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { SearchModal, ResumeModal, AvatarLightbox } from './components/Modals';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { isSoundOn, toggleSound } = useAmbientAudio(theme);
  const navigate = useNavigate();

  const projectMatch = useMatch('/projects/:projectId');
  const activeProject = projectMatch
    ? PROJECTS.find((p) => p.id === projectMatch.params.projectId) || null
    : null;

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);

  // Sync document title with current route
  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Abhijeet Panigrahi`
      : 'Abhijeet Panigrahi — Software Engineer';
  }, [activeProject]);

  // Global Cmd/Ctrl + K shortcut for Search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectProject = (project) => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#E4DFD4] via-[#DBD4C6] to-[#D2CBB9] p-3 sm:p-5 lg:p-8 flex items-center justify-center transition-colors duration-500 dark:from-[#0B0E14] dark:via-[#080B10] dark:to-[#05070A]">
      {/* Main Rounded Portfolio Canvas with subtle top specular highlight */}
      <div className="relative w-full max-w-[1160px] overflow-hidden rounded-[26px] sm:rounded-[30px] border border-black/[0.07] bg-[#EFECE4]/95 shadow-[0_28px_75px_-22px_rgba(32,26,16,0.22),inset_0_1px_0_rgba(255,255,255,0.65)] transition-colors duration-500 before:pointer-events-none before:absolute before:inset-x-12 before:top-0 before:z-20 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/85 before:to-transparent dark:border-white/[0.09] dark:bg-[#12161E]/95 dark:shadow-[0_32px_84px_-22px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] dark:before:via-white/25">
        {/* Ambient Light/Dark Leaf Shadow GIFs */}
        <AmbientBackground />

        {/* Top Bar */}
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          isSoundOn={isSoundOn}
          onToggleSound={toggleSound}
          onOpenSearch={() => setIsSearchOpen(true)}
          activeProject={activeProject}
          onBackToPortfolio={() => navigate('/')}
        />

        <Routes>
          <Route
            path="/"
            element={
              /* Golden-Ratio Two-Column Split (1 : 1.618 -> ~38.2% : 61.8%) */
              <main className="relative z-10 grid grid-cols-1 gap-8 px-6 pt-3 pb-8 sm:px-9 sm:pb-10 lg:grid-cols-[1fr_auto_1.618fr] lg:gap-10 lg:px-11 lg:pt-4 lg:pb-11">
                <ProfileSidebar
                  onOpenResume={() => setIsResumeOpen(true)}
                  onOpenAvatar={() => setIsAvatarOpen(true)}
                />

                {/* Vertical Hairline Divider */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block w-px self-stretch bg-gradient-to-b from-transparent via-[#2A2825]/12 to-transparent dark:via-white/12"
                />

                <div className="min-w-0">
                  <ProjectsSection onSelectProject={handleSelectProject} />
                  <SkillsSection />
                </div>
              </main>
            }
          />

          <Route
            path="/projects/:projectId"
            element={
              activeProject ? (
                <CaseStudyPage
                  project={activeProject}
                  onBack={() => navigate('/')}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {/* Interactive Modals */}
      {isSearchOpen && (
        <SearchModal
          onClose={() => setIsSearchOpen(false)}
          onSelectProject={handleSelectProject}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      )}

      {isResumeOpen && (
        <ResumeModal onClose={() => setIsResumeOpen(false)} />
      )}

      {isAvatarOpen && (
        <AvatarLightbox onClose={() => setIsAvatarOpen(false)} />
      )}
    </div>
  );
}
