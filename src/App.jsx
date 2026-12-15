import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LayoutGroup, useMotionValueEvent, useScroll } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import CertificateViewerModal from './components/CertificateViewerModal';
import ContactSection from './components/ContactSection';
import CursorAuraOverlay from './components/CursorAuraOverlay';
import EceBlueprintWatermarks from './components/EceBlueprintWatermarks';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectInspectorModal from './components/ProjectInspectorModal';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import { NAV_SECTIONS } from './data/sections';
import { usePortfolioData } from './hooks/usePortfolioData';

const AdminPage = lazy(() => import('./pages/AdminPage'));

const DOCK_SCROLL_THRESHOLD = 260;

function PublicPortfolio() {
  const { projects, conferences, internships, skills, resumeUrl, patent } =
    usePortfolioData();

  const [activeTab, setActiveTab] = useState('home');
  const [isAvatarDocked, setIsAvatarDocked] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState(null);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const manualScrollLockUntil = useRef(0);
  const lowerSectionsRef = useRef(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldDock = latest > DOCK_SCROLL_THRESHOLD;
    setIsAvatarDocked((prev) => (prev === shouldDock ? prev : shouldDock));
  });

  useEffect(() => {
    setIsAvatarDocked(window.scrollY > DOCK_SCROLL_THRESHOLD);
  }, []);

  const handleNavigate = useCallback((id) => {
    setActiveTab(id);
    manualScrollLockUntil.current = Date.now() + 850;
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  }, []);

  const handleInspectProjectById = useCallback(
    (projectId) => {
      const targetProject = projects.find(
        (p) => p.id === projectId || p.slug === projectId
      );
      if (targetProject) {
        setInspectedProject(targetProject);
      } else {
        handleNavigate('projects');
      }
    },
    [projects, handleNavigate]
  );

  useEffect(() => {
    const sectionElements = NAV_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualScrollLockUntil.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveTab(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    const handleScrollEdge = () => {
      if (Date.now() < manualScrollLockUntil.current) return;
      if (window.scrollY < 100) {
        setActiveTab('home');
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveTab(NAV_SECTIONS[NAV_SECTIONS.length - 1].id);
      }
    };

    window.addEventListener('scroll', handleScrollEdge, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEdge);
    };
  }, []);

  return (
    <LayoutGroup>
      <div className="pcb-grid-bg relative min-h-screen overflow-x-clip bg-[#0A0A0C] text-[#EAE8E1]">
        <CursorAuraOverlay />

        <Navbar
          activeTab={activeTab}
          isAvatarDocked={isAvatarDocked}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="overflow-x-clip">
          <HeroSection
            isAvatarDocked={isAvatarDocked}
            onExploreProjects={() => handleNavigate('projects')}
            onOpenResume={() => setResumeOpen(true)}
          />

          <div ref={lowerSectionsRef} className="relative overflow-x-clip">
            <EceBlueprintWatermarks containerRef={lowerSectionsRef} />

            <div className="relative z-10">
              <AboutSection skills={skills} />

              <ProjectsSection
                projects={projects}
                onSelectProject={setInspectedProject}
              />

              <AchievementsSection
                conferences={conferences}
                patent={patent}
                onInspectProject={handleInspectProjectById}
                onViewCertificate={setActiveCertificate}
              />

              <ExperienceSection
                internships={internships}
                onViewCertificate={setActiveCertificate}
              />

              <ContactSection />
            </div>
          </div>
        </main>

        <Footer />

        <ProjectInspectorModal
          project={inspectedProject}
          onClose={() => setInspectedProject(null)}
        />

        <CertificateViewerModal
          credential={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          resumeUrl={resumeUrl}
        />
      </div>
    </LayoutGroup>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicPortfolio />} />
      <Route
        path="/admin"
        element={
          <Suspense
            fallback={
              <div className="pcb-grid-bg flex min-h-screen items-center justify-center bg-[#0A0A0C] text-[#EAE8E1]">
                <Loader2 className="h-6 w-6 animate-spin text-[#C9A84C]" />
              </div>
            }
          >
            <AdminPage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
