import { useEffect, useCallback, useState } from 'react';

/**
 * Custom hook for smooth scrolling functionality
 * Handles anchor links and provides a scrollTo function
 */
export const useSmoothScroll = (headerOffset = 80) => {
  // Smooth scroll to element by ID
  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }, [headerOffset]);

  // Smooth scroll to element by ID (alias)
  const scrollTo = useCallback((elementId) => {
    scrollToSection(elementId);
  }, [scrollToSection]);

  // Scroll to top of page
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  // Setup anchor link listeners
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;

      const targetId = target.getAttribute('href');
      if (targetId === '#') return;

      e.preventDefault();
      const sectionId = targetId.substring(1); // Remove the #
      scrollToSection(sectionId);
    };

    // Add listener to document
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [scrollToSection]);

  return { scrollToSection, scrollTo, scrollToTop };
};

/**
 * Hook to detect scroll position
 */
export const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollDirection, setScrollDirection] = useState('down');

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timeoutId = null;

    const handleScroll = () => {
      // Clear existing timeout
      clearTimeout(timeoutId);

      // Debounce scroll updates
      timeoutId = setTimeout(() => {
        const currentScrollY = window.scrollY;
        setScrollPosition(currentScrollY);
        setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
        lastScrollY = currentScrollY;
      }, 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  return { scrollPosition, scrollDirection };
};

/**
 * Hook to detect if element is in viewport
 */
export const useInView = (options = {}) => {
  const [ref, setRef] = useState(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px',
        ...options,
      }
    );

    observer.observe(ref);

    return () => {
      observer.unobserve(ref);
    };
  }, [ref, options]);

  return [setRef, isInView];
};

export default useSmoothScroll;
