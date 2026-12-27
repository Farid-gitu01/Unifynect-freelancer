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

  const openProjectModal = useCallback((track) => {
    if (track) {
      setSelectedService(track);
    }
    setProjectModalOpen(true);
  }, []);

  const closeProjectModal = useCallback(() => {
    setProjectModalOpen(false);
  }, []);

  const openPreviewModal = useCallback((key) => {
    setPreviewKey(key);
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

  return (
    <>
      <Navbar onOpenProjectModal={openProjectModal} />
      <Hero onOpenProjectModal={openProjectModal} />
      <Services onOpenProjectModal={openProjectModal} />
      <Projects onOpenPreviewModal={openPreviewModal} />
      <About />
      <Process />
      <Testimonials />
      <Contact onOpenProjectModal={openProjectModal} />
      <Footer onOpenProjectModal={openProjectModal} />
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
