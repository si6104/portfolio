import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

/**
 * SmoothScroll - Optimized wrapper for buttery smooth scrolling
 * Uses Lenis library with performance optimizations
 */
function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return; // Skip smooth scroll for accessibility
    }

    // Initialize Lenis smooth scroll with optimized settings
    const lenis = new Lenis({
      duration: 0.8, // Faster for more responsive feel (was 1.0)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false, // Disable on touch for native feel
      touchMultiplier: 2,
      infinite: false,
      autoResize: true, // Auto-update on DOM changes
      wheelMultiplier: 1.0, // Mouse wheel sensitivity
      touchInertiaMultiplier: 35, // Touch inertia
      prevent: (node) => node.classList.contains('no-smooth-scroll'), // Allow disabling per element
    });

    lenisRef.current = lenis;

    // Optimized animation frame loop
    function raf(time) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }

    rafRef.current = requestAnimationFrame(raf);

    // Handle anchor link clicks for smooth scrolling
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;

      const href = target.getAttribute('href');
      if (href === '#') {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.0 });
        return;
      }

      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        lenis.scrollTo(targetElement, {
          offset: -80, // Offset for fixed header
          duration: 1.0,
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Expose lenis to window for external access
    window.lenis = lenis;

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  return children;
}

export default SmoothScroll;
