import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import About from './components/About.jsx';
import Process from './components/Process.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import PreviewModal from './components/PreviewModal.jsx';

function App() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Website Design & Development');
  const [previewKey, setPreviewKey] = useState(null);
  const [contactVisible, setContactVisible] = useState(false);

  const openProjectModal = useCallback((track) => {
    if (track) {
      setSelectedService(track);
    }
    setProjectModalOpen(true);
  }, []);

  const closeProjectModal = useCallback(() => {
    setProjectModalOpen(false);
  }, []);

  const closePreviewModal = useCallback(() => {
    setPreviewKey(null);
  }, []);

  const handleBuildSimilar = useCallback(() => {
    setPreviewKey(null);
    openProjectModal('Website Design & Development');
  }, [openProjectModal]);

  // Body scroll lock when either modal is open
  useEffect(() => {
    if (projectModalOpen || previewKey) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [projectModalOpen, previewKey]);

  // Global Escape key handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProjectModalOpen(false);
        setPreviewKey(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Hide floating quick-contact button when #contact form is already in view
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setContactVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const showQuickContact = !contactVisible && !projectModalOpen && !previewKey;

  return (
    <>
      <Navbar onOpenProjectModal={openProjectModal} />
      <Hero onOpenProjectModal={openProjectModal} />
      <Services onOpenProjectModal={openProjectModal} />
      <Projects />
      <About />
      <Process />
      <Testimonials />
      <Contact />
      <Footer onOpenProjectModal={openProjectModal} />

      {/* Subtle Floating Quick-Contact Trigger (hides automatically when #contact or modal is visible) */}
      {showQuickContact && (
        <a
          href="#contact"
          onClick={(e) => {
            if (window.innerWidth >= 1024) {
              e.preventDefault();
              openProjectModal('Website Design & Development');
            }
          }}
          aria-label="Contact Unifynect to start a project"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#171719] border border-[rgba(214,183,122,0.38)] text-[#F7F4ED] hover:border-[#D6B77A] hover:text-[#E8D5A8] text-xs font-display font-bold uppercase tracking-[0.08em] shadow-editorial transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[#D6B77A]" />
          <span>Let&apos;s Talk</span>
        </a>
      )}

      <ProjectModal
        isOpen={projectModalOpen}
        selectedService={selectedService}
        onSelectService={setSelectedService}
        onClose={closeProjectModal}
      />
      <PreviewModal
        projectKey={previewKey}
        onClose={closePreviewModal}
        onBuildSimilar={handleBuildSimilar}
      />
    </>
  );
}

export default App;
