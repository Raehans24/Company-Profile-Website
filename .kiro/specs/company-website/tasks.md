# Implementation Plan: BJT Company Website

## Overview

This implementation plan creates a modern React-based company website for **Berkah Jaya Teknik (BJT)**, a home electronics service company. The website features a video hero section showcasing service activities, comprehensive service information for AC, kulkas, and other electronics, and seamless WhatsApp integration for customer consultations. Built with React, Tailwind CSS, and optimized for static hosting deployment.

## Tasks

- [x] 1. Project Setup and Core Infrastructure
  - [x] 1.1 Initialize React application with Tailwind CSS
    - Create React app using Create React App or Vite
    - Install and configure Tailwind CSS with BJT brand colors
    - Set up folder structure: Assets, Components, Sections, Pages, Hooks, Utils, Data, Styles, Docs, Config
    - Configure build scripts for development and production
    - _Requirements: 12.1, 12.2, 16.1, 16.3_

  - [x] 1.2 Set up testing framework with fast-check
    - Install Jest, React Testing Library, and fast-check for property-based testing
    - Configure test environment and coverage reporting
    - Set up test cleanup scripts for production builds
    - _Requirements: Testing Strategy_

  - [x] 1.3 Create project configuration and data files
    - Create config.js with WhatsApp settings and BJT business info
    - Create companyInfo.js with BJT profile, vision, mission
    - Create services.js with AC, kulkas, washing machine service data
    - Set up asset organization for images, videos, and icons
    - _Requirements: 12.9, 14.5, 14.6_

- [x] 2. Core Utility Functions and Hooks
  - [x] 2.1 Implement WhatsApp integration utilities
    - Create whatsappLinkGenerator.js with link formatting and validation
    - Implement service-specific message templates for AC, kulkas, electronics
    - Add input sanitization and error handling for phone numbers
    - _Requirements: 4.2, 4.4, 4.5, 14.4, 14.6_

  - [ ]* 2.2 Write property test for WhatsApp link generation
    - **Property 3: WhatsApp Link Generation**
    - **Validates: Requirements 4.2, 4.5**
    - **CLEANUP**: After test passes, delete whatsappLinkGenerator.test.js and related test files

  - [x] 2.3 Create Local Storage management hook
    - Implement useLocalStorage hook with error handling
    - Add data validation and sanitization for stored preferences
    - Handle storage unavailability gracefully with fallbacks
    - _Requirements: 10.1, 10.2, 10.3, 18.6, 18.7_

  - [ ]* 2.4 Write property test for Local Storage persistence
    - **Property 5: Local Storage Data Persistence**
    - **Validates: Requirements 10.1, 10.2, 10.3, 18.6, 18.7**
    - **CLEANUP**: After test passes, delete useLocalStorage.test.js and related test files

  - [x] 2.5 Implement scroll navigation utilities
    - Create useScrollNavigation hook for smooth scrolling
    - Implement active section detection and navigation state
    - Add scroll position management and section synchronization
    - _Requirements: 6.2, 6.4_

  - [x] 2.6 Write property test for smooth navigation scrolling
    - **Property 6: Smooth Navigation Scrolling**
    - **Validates: Requirements 6.2**
    - **CLEANUP**: After test passes, delete useScrollNavigation.test.js and related test files

- [x] 3. Checkpoint - Core utilities and configuration complete
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 4. Base Components Development
  - [ ] 4.1 Create Navigation component
    - Implement responsive navigation with BJT branding
    - Add smooth scrolling between sections (Home, About, Services, Contact)
    - Create mobile hamburger menu with blue/yellow theme
    - Add active section highlighting with yellow accents
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 9.1, 9.2_

  - [ ]* 4.2 Write unit tests for Navigation component
    - Test responsive behavior and mobile menu functionality
    - Test smooth scrolling and active section detection
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_
    - **CLEANUP**: After test passes, delete Navigation.test.js and related test files

  - [ ] 4.3 Create CTAButton component
    - Implement primary (blue), secondary (yellow), and emergency CTA styles
    - Integrate WhatsApp link generation with service context
    - Add accessibility attributes and touch-friendly sizing
    - Support consultation, contact, and emergency service variants
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 19.7_

  - [ ]* 4.4 Write property test for CTA Button WhatsApp integration
    - **Property 4: CTA Button WhatsApp Integration**
    - **Validates: Requirements 8.4, 14.6**
    - **CLEANUP**: After test passes, delete CTAButton.test.js and related test files

  - [ ] 4.5 Create ServiceCard component for BJT services
    - Design cards for AC service, kulkas repair, washing machine, electronics
    - Add service features, warranty info, and estimated duration
    - Implement consultation buttons with service-specific messaging
    - Style with BJT brand colors and gear/lightning bolt theme
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 9.2, 9.4_

  - [ ]* 4.6 Write property test for service information display
    - **Property 1: Service and Product Information Display**
    - **Validates: Requirements 3.3, 3.4**
    - **CLEANUP**: After test passes, delete ServiceCard.test.js and related test files

  - [ ]* 4.7 Write property test for consultation button integration
    - **Property 2: Consultation Button Integration**
    - **Validates: Requirements 3.5, 3.6, 4.5**
    - **CLEANUP**: After test passes, delete consultation.test.js and related test files

- [ ] 5. Hero Section with Video Background
  - [ ] 5.1 Implement HeroSection component
    - Create video background showing BJT technicians servicing electronics
    - Add autoplay, muted, loop functionality with fallback image
    - Implement overlay for text readability over video
    - Add responsive headline and subheadline about BJT services
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8_

  - [ ] 5.2 Add video error handling and fallback system
    - Implement fallback image for video load failures
    - Handle device video support detection
    - Ensure CTA button remains clickable without video interference
    - Maintain text readability across all background conditions
    - _Requirements: 11.9, 11.10, 11.11, 11.12, 11.13_

  - [ ]* 5.3 Write unit tests for video background error handling
    - Test video load failure scenarios and fallback behavior
    - Test device compatibility and graceful degradation
    - _Requirements: 11.9, 11.10, 11.11_
    - **CLEANUP**: After test passes, delete HeroSection.test.js and video-related test files

- [ ] 6. Content Sections Implementation
  - [ ] 6.1 Create AboutSection component
    - Display BJT company profile and electronics service expertise
    - Present vision and mission for electronics service excellence
    - Add background information about years of experience and service area
    - Include service highlights like "Garansi 30 hari" and "Teknisi bersertifikat"
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ] 6.2 Create ServicesSection component
    - Implement dynamic service listing for AC, kulkas, washing machine services
    - Add emergency service section for urgent repairs
    - Create responsive grid layout with ServiceCard integration
    - Include service area coverage information
    - _Requirements: 3.1, 3.2, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_

  - [ ] 6.3 Create ContactSection component
    - Display WhatsApp number, email, and physical address prominently
    - Add copyable contact information functionality
    - Include redundant WhatsApp CTA buttons for easy access
    - Implement responsive layout for all device types
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [ ]* 6.4 Write unit tests for content sections
    - Test content display and responsive behavior
    - Test contact information copyability and CTA functionality
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 5.1, 5.2, 5.3, 5.4, 5.5_
    - **CLEANUP**: After test passes, delete AboutSection.test.js, ServicesSection.test.js, ContactSection.test.js

- [ ] 7. Landing Page Integration and Responsive Design
  - [ ] 7.1 Create LandingPage component
    - Integrate HeroSection, AboutSection, ServicesSection, ContactSection
    - Implement smooth scrolling navigation between sections
    - Add responsive layout with mobile-first approach using Tailwind CSS
    - Ensure touch-friendly interface elements for mobile devices
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 15.1, 15.2, 15.3, 15.4, 15.5, 15.6_

  - [ ] 7.2 Implement BJT brand styling and theme system
    - Apply BJT brand colors (blue #1E40AF, yellow #FCD34D) throughout
    - Integrate BJT logo and maintain consistent visual identity
    - Implement Inter/Poppins typography system
    - Add light/dark mode support with Local Storage persistence
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 10.1, 10.4_

  - [ ]* 7.3 Write integration tests for landing page
    - Test section navigation and smooth scrolling functionality
    - Test responsive behavior across desktop, tablet, mobile breakpoints
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_
    - **CLEANUP**: After test passes, delete LandingPage.test.js and integration test files

- [ ] 8. Checkpoint - Core functionality and responsive design complete
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Accessibility and Performance Optimization
  - [ ] 9.1 Implement accessibility features
    - Add semantic HTML elements and proper ARIA labels
    - Ensure proper color contrast ratios for BJT brand colors
    - Add alt text for all images and media content
    - Implement keyboard navigation support for all interactive elements
    - _Requirements: 19.1, 19.2, 19.3, 19.5, 19.7_

  - [ ]* 9.2 Write property test for accessibility compliance
    - **Property 7: Accessibility Attribute Compliance**
    - **Validates: Requirements 19.3, 19.7**
    - **CLEANUP**: After test passes, delete accessibility.test.js and related test files

  - [ ] 9.3 Optimize performance and loading
    - Implement lazy loading for images and video content
    - Optimize asset sizes and implement efficient React patterns
    - Add loading states and error boundaries
    - Ensure 3-second load time target on standard connections
    - _Requirements: 16.5, 16.6, 16.7_

  - [ ]* 9.4 Write performance tests
    - Test loading times and asset optimization
    - Test responsive UI interactions and lag prevention
    - _Requirements: 16.5, 16.6, 16.7_
    - **CLEANUP**: After test passes, delete performance.test.js and related test files

- [ ] 10. Browser Compatibility and Security
  - [ ] 10.1 Implement cross-browser compatibility
    - Test and ensure functionality in Chrome, Firefox, Edge, Safari
    - Add polyfills and fallbacks for modern browser features
    - Implement graceful degradation for older browsers
    - _Requirements: 17.1, 17.2_

  - [ ] 10.2 Add security measures and input validation
    - Implement XSS prevention through input sanitization
    - Validate and sanitize all Local Storage data
    - Add Content Security Policy headers preparation
    - Ensure no sensitive information stored in Local Storage
    - _Requirements: 18.5, 18.6, 18.7_

  - [ ]* 10.3 Write security tests
    - Test input sanitization and XSS prevention
    - Test Local Storage data validation and security
    - _Requirements: 18.5, 18.6, 18.7_
    - **CLEANUP**: After test passes, delete security.test.js and related test files

- [ ] 11. Static Hosting Deployment Preparation
  - [ ] 11.1 Configure build process for static hosting
    - Set up production build configuration for Netlify, Vercel, GitHub Pages
    - Optimize bundle size and implement code splitting
    - Configure environment variables for different deployment targets
    - Add automated deployment scripts and CI/CD preparation
    - _Requirements: 17.3, 17.4, 17.5, 17.6_

  - [ ] 11.2 Create deployment documentation
    - Write README.md with setup and deployment instructions
    - Document BJT-specific configuration and customization options
    - Add troubleshooting guide for common deployment issues
    - Include performance optimization recommendations
    - _Requirements: 12.11, 19.6_

  - [ ]* 11.3 Write deployment tests
    - Test build process and static file generation
    - Test deployment compatibility across hosting platforms
    - _Requirements: 17.3, 17.4, 17.5, 17.6_
    - **CLEANUP**: After test passes, delete deployment.test.js and related test files

- [ ] 12. Final Integration and Testing
  - [ ] 12.1 Complete end-to-end integration testing
    - Test complete user flows from landing to WhatsApp contact
    - Verify all BJT service-specific messaging works correctly
    - Test emergency service contact flows and urgent repair requests
    - Validate responsive behavior across all target devices
    - _Requirements: All user stories and acceptance criteria_

  - [ ]* 12.2 Run comprehensive property-based test suite
    - Execute all property tests with 100+ iterations each
    - Validate all correctness properties hold across random inputs
    - Generate test coverage reports and ensure 80%+ coverage
    - _Requirements: All correctness properties_
    - **CLEANUP**: After all tests pass, delete entire __tests__ directory and all *.test.js files

  - [ ] 12.3 Clean up test files for production
    - Remove all test files (*.test.js, *.spec.js) from codebase
    - Delete __tests__ directory and testing dependencies
    - Run production build without test artifacts
    - Verify clean deployment-ready codebase
    - _Requirements: Test cleanup strategy_

- [ ] 13. Final checkpoint - Production-ready BJT website complete
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP deployment
- Each task references specific requirements for complete traceability
- Property tests validate universal correctness properties using fast-check
- Unit tests validate specific examples, edge cases, and BJT service scenarios
- All WhatsApp integration uses service-specific messaging for AC, kulkas, electronics
- BJT brand colors (blue #1E40AF, yellow #FCD34D) applied consistently throughout
- **CRITICAL**: Each test task includes automatic cleanup - test files MUST be deleted after successful completion
- Test cleanup ensures production deployment contains only necessary code
- Static hosting preparation supports Netlify, Vercel, and GitHub Pages deployment

## Automatic Test Cleanup Process

Every test task follows this cleanup pattern:
1. **Write and run tests** - Ensure all tests pass
2. **Verify functionality** - Confirm the tested feature works correctly  
3. **Delete test files** - Remove *.test.js, *.spec.js, and test directories
4. **Clean build** - Ensure production build contains no test artifacts

This ensures the final deployed website is clean, optimized, and contains only production code.