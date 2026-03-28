/**
 * Navigation Component for BJT Company Website
 * Responsive navigation with BJT branding, smooth scrolling, and mobile hamburger menu
 */

import React, { useState, useEffect } from 'react';
// @ts-ignore - JavaScript module with type declarations
import { useNavigationMenu } from '../hooks/useScrollNavigation.js';
import { companyInfo } from '../data/companyInfo';

interface NavigationProps {
  className?: string;
}

interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Beranda', href: '#home' },
  { id: 'about', label: 'Tentang Kami', href: '#about' },
  { id: 'services', label: 'Layanan', href: '#services' },
  { id: 'contact', label: 'Kontak', href: '#contact' }
];

export const Navigation: React.FC<NavigationProps> = ({ className = '' }) => {
  const {
    currentSection,
    isMenuOpen,
    isMobile,
    toggleMenu,
    closeMenu,
    handleSectionClick,
    scrollProgress
  } = useNavigationMenu({
    sections: ['home', 'about', 'services', 'contact'],
    headerOffset: 80,
    updateUrl: true
  });

  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for navigation background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside (mobile)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobile && isMenuOpen) {
        const nav = document.getElementById('bjt-navigation');
        if (nav && !nav.contains(event.target as Node)) {
          closeMenu();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, isMenuOpen, closeMenu]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobile && isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobile, isMenuOpen]);

  const handleNavItemClick = (sectionId: string) => {
    handleSectionClick(sectionId);
  };

  const isActiveSection = (sectionId: string) => {
    return currentSection === sectionId;
  };

  return (
    <>
      {/* Navigation Header */}
      <nav
        id="bjt-navigation"
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-bjt-neutral' 
            : 'bg-white/90 backdrop-blur-sm'
          }
          ${className}
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            
            {/* Logo Section */}
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <button
                  onClick={() => handleNavItemClick('home')}
                  className="flex items-center space-x-2 group focus:outline-none focus:ring-2 focus:ring-bjt-primary focus:ring-offset-2 rounded-lg p-1"
                  aria-label="Go to homepage"
                >
                  {/* BJT Logo Placeholder - Replace with actual logo */}
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-bjt-primary to-bjt-accent rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    <span className="text-white font-bold text-lg lg:text-xl">BJT</span>
                  </div>
                  
                  {/* Company Name */}
                  <div className="hidden sm:block">
                    <h1 className="text-bjt-dark font-bold text-lg lg:text-xl group-hover:text-bjt-primary transition-colors duration-200">
                      {companyInfo.shortName}
                    </h1>
                    <p className="text-bjt-gray text-xs lg:text-sm -mt-1">
                      Servis Elektronik
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Desktop Navigation Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-1 lg:space-x-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`
                      px-3 lg:px-4 py-2 rounded-lg text-sm lg:text-base font-medium transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-bjt-primary focus:ring-offset-2
                      ${isActiveSection(item.id)
                        ? 'bg-bjt-secondary text-bjt-dark shadow-md transform scale-105'
                        : 'text-bjt-gray hover:text-bjt-primary hover:bg-bjt-neutral'
                      }
                    `}
                    aria-current={isActiveSection(item.id) ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className={`
                  inline-flex items-center justify-center p-2 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-bjt-primary focus:ring-offset-2
                  transition-all duration-200
                  ${isMenuOpen 
                    ? 'bg-bjt-primary text-white' 
                    : 'text-bjt-gray hover:text-bjt-primary hover:bg-bjt-neutral'
                  }
                `}
                aria-expanded={isMenuOpen}
                aria-label="Toggle navigation menu"
              >
                <span className="sr-only">Open main menu</span>
                
                {/* Hamburger Icon */}
                <div className="w-6 h-6 relative">
                  <span
                    className={`
                      absolute block h-0.5 w-6 bg-current transform transition-all duration-300
                      ${isMenuOpen ? 'rotate-45 top-3' : 'top-1'}
                    `}
                  />
                  <span
                    className={`
                      absolute block h-0.5 w-6 bg-current transform transition-all duration-300 top-3
                      ${isMenuOpen ? 'opacity-0' : 'opacity-100'}
                    `}
                  />
                  <span
                    className={`
                      absolute block h-0.5 w-6 bg-current transform transition-all duration-300
                      ${isMenuOpen ? '-rotate-45 top-3' : 'top-5'}
                    `}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-bjt-neutral">
          <div
            className="h-full bg-gradient-to-r from-bjt-primary to-bjt-secondary transition-all duration-300"
            style={{ width: `${scrollProgress}%` }}
            role="progressbar"
            aria-valuenow={scrollProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Page scroll progress"
          />
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobile && (
        <div
          className={`
            fixed inset-0 z-40 transition-all duration-300
            ${isMenuOpen 
              ? 'opacity-100 pointer-events-auto' 
              : 'opacity-0 pointer-events-none'
            }
          `}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeMenu}
            aria-hidden="true"
          />
          
          {/* Mobile Menu Panel */}
          <div
            className={`
              absolute top-16 left-0 right-0 bg-white shadow-2xl border-t border-bjt-neutral
              transform transition-all duration-300
              ${isMenuOpen 
                ? 'translate-y-0 opacity-100' 
                : '-translate-y-full opacity-0'
              }
            `}
          >
            <div className="px-4 py-6 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavItemClick(item.id)}
                  className={`
                    w-full text-left px-4 py-3 rounded-lg text-base font-medium
                    transition-all duration-200 flex items-center space-x-3
                    focus:outline-none focus:ring-2 focus:ring-bjt-primary focus:ring-offset-2
                    ${isActiveSection(item.id)
                      ? 'bg-bjt-secondary text-bjt-dark shadow-md'
                      : 'text-bjt-gray hover:text-bjt-primary hover:bg-bjt-neutral'
                    }
                  `}
                  aria-current={isActiveSection(item.id) ? 'page' : undefined}
                >
                  {/* Active indicator */}
                  <div
                    className={`
                      w-1 h-6 rounded-full transition-all duration-200
                      ${isActiveSection(item.id) 
                        ? 'bg-bjt-primary' 
                        : 'bg-transparent'
                      }
                    `}
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            
            {/* Mobile Menu Footer */}
            <div className="px-4 py-4 border-t border-bjt-neutral bg-bjt-neutral/50">
              <p className="text-sm text-bjt-gray text-center">
                {companyInfo.name} - Servis Elektronik Terpercaya
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;