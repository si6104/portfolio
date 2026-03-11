import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Components
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import ScrollProgress from './components/ScrollProgress';
import InitialLoader from './components/InitialLoader';
import SmoothScroll from './components/SmoothScroll';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import GitHub from './sections/GitHub';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Tools from './sections/Tools';
import Footer from './sections/Footer';

function App() {
  const [showInitialLoader, setShowInitialLoader] = useState(() => {
    // Check if user has visited before
    return !sessionStorage.getItem('hasVisited');
  });

  const handleLoaderComplete = useCallback(() => {
    setShowInitialLoader(false);
  }, []);

  return (
    <Router>
      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#f9fafb',
            borderRadius: '0.75rem',
            padding: '1rem',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Initial loader animation */}
      {showInitialLoader && <InitialLoader onComplete={handleLoaderComplete} />}

      {/* Main content */}
      {!showInitialLoader && <MainContent />}
    </Router>
  );
}

// Separate component to use hooks that need Router context
function MainContent() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20 text-gray-900 dark:text-white transition-colors duration-300">
        {/* Floating glass orbs for decoration */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float-glass" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float-glass-delayed" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-400/10 rounded-full blur-3xl animate-float-glass" />
        </div>
        
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <GitHub />
          <Experience />
          <Tools />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </SmoothScroll>
  );
}

export default App;
