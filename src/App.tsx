import { lazy, Suspense, useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { profile, type Project } from './data/portfolio';
import { SmoothScrollProvider } from './hooks/smoothScroll';
import { CustomCursor } from './components/motion/MotionSystem';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CredentialsSection from './components/CredentialsSection';
import ContactSection from './components/ContactSection';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const PdfViewerModal = lazy(() => import('./components/PdfViewerModal'));

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [pdfDoc, setPdfDoc] = useState<{ title: string; url: string } | null>(null);

  const openResume = useCallback(() => {
    setPdfDoc({
      title: `${profile.fullName} — Resume`,
      url: profile.resumePdf,
    });
  }, []);

  const previewPdf = useCallback((title: string, url: string) => {
    setPdfDoc({ title, url });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <CustomCursor />
        <Navbar onOpenResume={openResume} />

        <main>
          <Hero onOpenResume={openResume} />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection onPreviewPdf={previewPdf} />
          <ProjectsSection onOpenProject={setSelectedProject} />
          <CredentialsSection onPreviewPdf={previewPdf} />
          <ContactSection onOpenResume={openResume} />
        </main>

        <Suspense fallback={null}>
          <AnimatePresence>
            {selectedProject && (
              <ProjectModal
                key={selectedProject.id}
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
                onSwitch={setSelectedProject}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {pdfDoc && (
              <PdfViewerModal
                key={pdfDoc.url}
                title={pdfDoc.title}
                url={pdfDoc.url}
                onClose={() => setPdfDoc(null)}
              />
            )}
          </AnimatePresence>
        </Suspense>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
