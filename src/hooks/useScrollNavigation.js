/**
 * Scroll Navigation Hook for BJT Company Website
 * Provides smooth scrolling, active section detection, and navigation state management
 */

import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Configuration for scroll behavior
 */
const SCROLL_CONFIG = {
  // Smooth scroll behavior options
  behavior: 'smooth',
  block: 'start',
  inline: 'nearest',
  
  // Offset for fixed navigation header (in pixels)
  headerOffset: 80,
  
  // Throttle delay for scroll event handling (in milliseconds)
  throttleDelay: 100,
  
  // Intersection observer options for section detection
  intersectionOptions: {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section is 20% from top
    threshold: [0, 0.25, 0.5, 0.75, 1]
  },
  
  // Default sections for BJT website
  defaultSections: ['home', 'about', 'services', 'contact']
};

/**
 * Throttle function to limit scroll event frequency
 * @param {Function} func - Function to throttle
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Throttled function
 */
export const throttle = (func, delay) => {
  let timeoutId;
  let lastExecTime = 0;
  
  return function (...args) {
    const currentTime = Date.now();
    
    if (currentTime - lastExecTime > delay) {
      func.apply(this, args);
      lastExecTime = currentTime;
    } else {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.apply(this, args);
        lastExecTime = Date.now();
      }, delay - (currentTime - lastExecTime));
    }
  };
};

/**
 * Validates section ID format
 * @param {string} sectionId - Section ID to validate
 * @returns {boolean} - Whether section ID is valid
 */
const isValidSectionId = (sectionId) => {
  return typeof sectionId === 'string' && 
         sectionId.length > 0 && 
         /^[a-zA-Z][a-zA-Z0-9-_]*$/.test(sectionId);
};

/**
 * Gets element by section ID with error handling
 * @param {string} sectionId - Section ID to find
 * @returns {Element|null} - Found element or null
 */
const getSectionElement = (sectionId) => {
  try {
    if (!isValidSectionId(sectionId)) {
      console.warn(`Invalid section ID: ${sectionId}`);
      return null;
    }
    
    // Try multiple selector strategies
    const selectors = [
      `#${sectionId}`,
      `[data-section="${sectionId}"]`,
      `[data-section-id="${sectionId}"]`,
      `.section-${sectionId}`
    ];
    
    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        return element;
      }
    }
    
    console.warn(`Section element not found: ${sectionId}`);
    return null;
  } catch (error) {
    console.error(`Error finding section element "${sectionId}":`, error);
    return null;
  }
};

/**
 * Calculates scroll position with header offset
 * @param {Element} element - Target element
 * @param {number} offset - Additional offset
 * @returns {number} - Calculated scroll position
 */
const calculateScrollPosition = (element, offset = SCROLL_CONFIG.headerOffset) => {
  try {
    const elementRect = element.getBoundingClientRect();
    const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
    
    return currentScrollY + elementRect.top - offset;
  } catch (error) {
    console.error('Error calculating scroll position:', error);
    return 0;
  }
};

/**
 * Custom hook for scroll navigation functionality
 * @param {Object} options - Configuration options
 * @param {string[]} options.sections - Array of section IDs
 * @param {number} options.headerOffset - Offset for fixed header
 * @param {boolean} options.updateUrl - Whether to update URL hash
 * @returns {Object} - Navigation state and functions
 */
export const useScrollNavigation = (options = {}) => {
  const {
    sections = SCROLL_CONFIG.defaultSections,
    headerOffset = SCROLL_CONFIG.headerOffset,
    updateUrl = false
  } = options;

  // State management
  const [currentSection, setCurrentSection] = useState(sections[0] || 'home');
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  // Refs for managing state
  const scrollTimeoutRef = useRef(null);
  const observerRef = useRef(null);
  const sectionsRef = useRef(new Map());

  /**
   * Updates scroll progress based on current position
   */
  const updateScrollProgress = useCallback(() => {
    try {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    } catch (error) {
      console.error('Error updating scroll progress:', error);
    }
  }, []);

  /**
   * Handles scroll events with throttling
   */
  const handleScroll = useCallback(
    throttle(() => {
      setIsScrolling(true);
      updateScrollProgress();
      
      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Set scrolling to false after scroll ends
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    }, SCROLL_CONFIG.throttleDelay),
    [updateScrollProgress]
  );

  /**
   * Scrolls to a specific section smoothly
   * @param {string} sectionId - Target section ID
   * @param {Object} scrollOptions - Additional scroll options
   */
  const scrollToSection = useCallback((sectionId, scrollOptions = {}) => {
    try {
      if (!isValidSectionId(sectionId)) {
        console.warn(`Invalid section ID for scrolling: ${sectionId}`);
        return;
      }

      const element = getSectionElement(sectionId);
      if (!element) {
        console.warn(`Cannot scroll to section: ${sectionId} - element not found`);
        return;
      }

      setIsScrolling(true);
      
      // Calculate target position
      const targetPosition = calculateScrollPosition(element, headerOffset);
      
      // Perform smooth scroll
      window.scrollTo({
        top: targetPosition,
        behavior: scrollOptions.behavior || SCROLL_CONFIG.behavior,
        ...scrollOptions
      });

      // Update current section immediately for better UX
      setCurrentSection(sectionId);
      
      // Update URL hash if enabled
      if (updateUrl && sectionId !== 'home') {
        try {
          window.history.replaceState(null, null, `#${sectionId}`);
        } catch (error) {
          console.warn('Error updating URL hash:', error);
        }
      }

      // Clear scrolling state after animation
      setTimeout(() => {
        setIsScrolling(false);
      }, 1000);

    } catch (error) {
      console.error(`Error scrolling to section "${sectionId}":`, error);
      setIsScrolling(false);
    }
  }, [headerOffset, updateUrl]);

  /**
   * Scrolls to next section in the list
   */
  const scrollToNext = useCallback(() => {
    const currentIndex = sections.indexOf(currentSection);
    const nextIndex = (currentIndex + 1) % sections.length;
    scrollToSection(sections[nextIndex]);
  }, [currentSection, sections, scrollToSection]);

  /**
   * Scrolls to previous section in the list
   */
  const scrollToPrevious = useCallback(() => {
    const currentIndex = sections.indexOf(currentSection);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : sections.length - 1;
    scrollToSection(sections[prevIndex]);
  }, [currentSection, sections, scrollToSection]);

  /**
   * Scrolls to top of page
   */
  const scrollToTop = useCallback(() => {
    try {
      window.scrollTo({
        top: 0,
        behavior: SCROLL_CONFIG.behavior
      });
      setCurrentSection(sections[0] || 'home');
      
      if (updateUrl) {
        window.history.replaceState(null, null, window.location.pathname);
      }
    } catch (error) {
      console.error('Error scrolling to top:', error);
    }
  }, [sections, updateUrl]);

  /**
   * Gets the position information for a section
   * @param {string} sectionId - Section ID
   * @returns {Object|null} - Position information
   */
  const getSectionPosition = useCallback((sectionId) => {
    try {
      const element = getSectionElement(sectionId);
      if (!element) return null;

      const rect = element.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      return {
        top: scrollTop + rect.top,
        bottom: scrollTop + rect.bottom,
        height: rect.height,
        isVisible: rect.top < window.innerHeight && rect.bottom > 0,
        isInViewport: rect.top >= 0 && rect.bottom <= window.innerHeight
      };
    } catch (error) {
      console.error(`Error getting section position for "${sectionId}":`, error);
      return null;
    }
  }, []);

  // Set up intersection observer for section detection
  useEffect(() => {
    try {
      // Clean up existing observer
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      // Create new intersection observer
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const sectionId = entry.target.id || 
                            entry.target.dataset.section || 
                            entry.target.dataset.sectionId;
            
            if (sectionId && sections.includes(sectionId)) {
              sectionsRef.current.set(sectionId, {
                isIntersecting: entry.isIntersecting,
                intersectionRatio: entry.intersectionRatio,
                element: entry.target
              });
            }
          });

          // Find the most visible section
          let mostVisibleSection = sections[0];
          let highestRatio = 0;

          sectionsRef.current.forEach((data, sectionId) => {
            if (data.isIntersecting && data.intersectionRatio > highestRatio) {
              highestRatio = data.intersectionRatio;
              mostVisibleSection = sectionId;
            }
          });

          // Update current section if it changed
          if (mostVisibleSection !== currentSection && !isScrolling) {
            setCurrentSection(mostVisibleSection);
          }
        },
        SCROLL_CONFIG.intersectionOptions
      );

      // Observe all section elements
      sections.forEach((sectionId) => {
        const element = getSectionElement(sectionId);
        if (element && observerRef.current) {
          observerRef.current.observe(element);
        }
      });

    } catch (error) {
      console.error('Error setting up intersection observer:', error);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [sections, currentSection, isScrolling]);

  // Set up scroll event listener
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial scroll progress calculation
    updateScrollProgress();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [handleScroll, updateScrollProgress]);

  // Handle initial URL hash
  useEffect(() => {
    try {
      const hash = window.location.hash.replace('#', '');
      if (hash && sections.includes(hash)) {
        // Delay to ensure DOM is ready
        setTimeout(() => {
          scrollToSection(hash);
        }, 100);
      }
    } catch (error) {
      console.error('Error handling initial URL hash:', error);
    }
  }, [sections, scrollToSection]);

  return {
    // State
    currentSection,
    isScrolling,
    scrollProgress,
    
    // Navigation functions
    scrollToSection,
    scrollToNext,
    scrollToPrevious,
    scrollToTop,
    
    // Utility functions
    getSectionPosition,
    
    // Configuration
    sections,
    headerOffset
  };
};

/**
 * Hook for managing navigation menu state with scroll integration
 * @param {Object} options - Configuration options
 * @returns {Object} - Navigation menu state and functions
 */
export const useNavigationMenu = (options = {}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const scrollNavigation = useScrollNavigation(options);

  // Handle mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close menu when section changes (mobile)
  useEffect(() => {
    if (isMobile && isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [scrollNavigation.currentSection, isMobile, isMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleSectionClick = useCallback((sectionId) => {
    scrollNavigation.scrollToSection(sectionId);
    if (isMobile) {
      closeMenu();
    }
  }, [scrollNavigation, isMobile, closeMenu]);

  return {
    ...scrollNavigation,
    isMenuOpen,
    isMobile,
    toggleMenu,
    closeMenu,
    handleSectionClick
  };
};

export default useScrollNavigation;