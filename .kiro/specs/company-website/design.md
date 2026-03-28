# Design Document: Company Website

## Overview

The company website is a modern, professional React application designed to serve as the primary digital presence for **Berkah Jaya Teknik (BJT)**, a home electronics service company specializing in repair and maintenance of household appliances such as air conditioners, refrigerators, washing machines, and other electronic devices. The application features a compelling video hero section showcasing service activities, comprehensive company information display, and seamless WhatsApp integration for customer service requests and consultations.

### Key Design Principles

- **Client-Side Only**: No backend dependencies, using browser Local Storage for persistence
- **Mobile-First Responsive**: Optimized for all device types using Tailwind CSS
- **Performance-Focused**: Fast loading with optimized assets and efficient React patterns
- **Accessibility-Compliant**: Semantic HTML and proper contrast ratios
- **Modular Architecture**: Clean separation of concerns with reusable components
- **BJT Brand Identity**: Blue and yellow color scheme reflecting the gear and lightning bolt logo symbolizing technical expertise and energy

### Core User Flows

1. **Customer Service Request**: Landing page → Hero section with service showcase → Service exploration (AC, kulkas, etc.) → WhatsApp consultation
2. **Service Information Seeking**: Navigation → About BJT → Services sections (AC service, kulkas repair, etc.) → Contact information
3. **Emergency Service Contact**: Any CTA button → WhatsApp integration with service-specific messaging for urgent repairs

## Visual Design System

### Color Palette (Based on BJT Logo)

The website color scheme is derived from the BJT logo elements:

```css
/* Primary Colors from BJT Logo */
--primary-blue: #1E40AF;      /* Main blue from gear - trust, professionalism */
--secondary-yellow: #FCD34D;   /* Lightning bolt yellow - energy, speed */
--accent-blue: #3B82F6;       /* Lighter blue for highlights and hover states */

/* Supporting Colors */
--neutral-light: #F8FAFC;     /* Light backgrounds */
--neutral-gray: #64748B;      /* Secondary text */
--text-dark: #1F2937;         /* Primary text */
--white: #FFFFFF;             /* Pure white for contrast */

/* Semantic Colors */
--success-green: #10B981;     /* Success states, completed services */
--warning-orange: #F59E0B;    /* Warnings, urgent services */
--error-red: #EF4444;         /* Error states */
```

### Typography System

```css
/* Font Family */
font-family: 'Inter', 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;

/* Font Scales */
--text-xs: 0.75rem;    /* 12px - Small labels */
--text-sm: 0.875rem;   /* 14px - Body text small */
--text-base: 1rem;     /* 16px - Body text */
--text-lg: 1.125rem;   /* 18px - Large body text */
--text-xl: 1.25rem;    /* 20px - Small headings */
--text-2xl: 1.5rem;    /* 24px - Section headings */
--text-3xl: 1.875rem;  /* 30px - Page headings */
--text-4xl: 2.25rem;   /* 36px - Hero headings */
```

### Component Styling Guidelines

#### CTA Buttons
- **Primary CTA**: Blue background (#1E40AF) with yellow accent on hover
- **Secondary CTA**: Yellow background (#FCD34D) with blue text
- **Emergency CTA**: Red background for urgent service requests

#### Service Cards
- **Background**: White with subtle blue border
- **Hover State**: Light blue background with yellow accent
- **Icons**: Blue gear icons for technical services

#### Navigation
- **Background**: White with blue accent
- **Active State**: Yellow underline or background
- **Mobile Menu**: Blue background with white text

## Configuration Management

### Centralized Config Folder

All configuration files are organized in a dedicated `config/` folder for better project organization:

```
config/
├── .eslintrc.cjs      # ESLint linting rules and parser configuration
├── postcss.config.js  # PostCSS plugins including Tailwind CSS processing
├── tailwind.config.js # Tailwind CSS theme, colors, and BJT branding
├── tsconfig.json      # TypeScript compiler options and project settings
├── tsconfig.node.json # TypeScript configuration for Node.js tools
└── vite.config.ts     # Vite build tool and development server configuration
```

### Configuration Benefits

- **Centralized Management**: All config files in one location
- **Cleaner Root Directory**: Reduced clutter in project root
- **Better Organization**: Easier to find and maintain configurations
- **Consistent References**: All tools reference configs from `config/` folder

### Package.json Scripts

All npm scripts are updated to reference the centralized config files:

```json
{
  "scripts": {
    "dev": "vite --config config/vite.config.ts",
    "build": "tsc --project config/tsconfig.json && vite build --config config/vite.config.ts",
    "lint": "eslint . --config config/.eslintrc.cjs --ext ts,tsx"
  }
}
```

## Architecture

### High-Level Architecture

```mermaid
graph TB
    A[Browser] --> B[React Application]
    B --> C[Component Layer]
    B --> D[Local Storage API]
    B --> E[WhatsApp Web API]
    
    C --> F[Pages]
    C --> G[Sections]
    C --> H[Components]
    
    F --> I[Landing Page]
    G --> J[Hero Section]
    G --> K[About Section]
    G --> L[Services Section]
    G --> M[Contact Section]
    
    H --> N[Navigation]
    H --> O[CTA Buttons]
    H --> P[Service Cards]
```

### Technology Stack

- **Frontend Framework**: React 18+ with functional components and hooks
- **Styling**: Tailwind CSS for responsive design and utility-first approach
- **State Management**: React useState and useEffect hooks for local state
- **Data Persistence**: Browser Local Storage API
- **Build Tool**: Create React App or Vite for development and production builds
- **Deployment**: Static hosting (Netlify, Vercel, GitHub Pages)

### Folder Structure

```
src/
├── assets/
│   ├── images/
│   ├── videos/
│   └── icons/
├── components/
│   ├── Navigation/
│   ├── CTAButton/
│   ├── ServiceCard/
│   └── common/
├── sections/
│   ├── HeroSection/
│   ├── AboutSection/
│   ├── ServicesSection/
│   └── ContactSection/
├── pages/
│   └── LandingPage/
├── hooks/
│   ├── useLocalStorage.js
│   └── useScrollNavigation.js
├── utils/
│   ├── whatsappLinkGenerator.js
│   └── scrollUtils.js
├── data/
│   ├── companyInfo.js
│   ├── services.js
│   └── config.js
├── styles/
│   └── globals.css
└── docs/
    └── README.md
config/
├── .eslintrc.cjs
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Components and Interfaces

### Core Components

#### Navigation Component
```javascript
interface NavigationProps {
  currentSection: string;
  onSectionChange: (section: string) => void;
  isMobile: boolean;
}
```

**Responsibilities:**
- Smooth scrolling between sections
- Active section highlighting
- Mobile hamburger menu transformation
- Responsive behavior across breakpoints

#### CTAButton Component
```javascript
interface CTAButtonProps {
  variant: 'primary' | 'secondary' | 'consultation';
  text: string;
  service?: string;
  customMessage?: string;
  className?: string;
}
```

**Responsibilities:**
- Consistent styling across all call-to-action buttons
- WhatsApp link generation with contextual messaging
- Accessibility compliance with proper ARIA labels
- Touch-friendly sizing for mobile devices

#### ServiceCard Component
```javascript
interface ServiceCardProps {
  title: string; // e.g., "Servis AC", "Perbaikan Kulkas"
  description: string; // Service details and what's included
  serviceType: 'ac' | 'kulkas' | 'mesin_cuci' | 'elektronik_lain';
  hasConsultation: boolean;
  isEmergencyService: boolean;
  estimatedDuration: string;
  warranty: string; // e.g., "Garansi 30 hari"
  features: string[]; // Service highlights
}
```

**Responsibilities:**
- Service/product information display
- Conditional consultation button rendering
- Responsive card layout
- Consistent styling with brand guidelines

### Section Components

#### HeroSection Component
```javascript
interface HeroSectionProps {
  videoSrc: string; // Video showing BJT technicians servicing AC, kulkas, etc.
  fallbackImageSrc: string; // Image of BJT team or service activity
  headline: string; // e.g., "Servis Elektronik Terpercaya - Berkah Jaya Teknik"
  subheadline: string; // e.g., "Spesialis AC, Kulkas, Mesin Cuci & Elektronik Rumahan"
  ctaText: string; // e.g., "Hubungi Sekarang untuk Konsultasi Gratis"
}
```

**Responsibilities:**
- Video background with autoplay and loop
- Fallback image handling for video load failures
- Overlay management for text readability
- Primary CTA button integration
- Responsive text sizing and positioning

#### AboutSection Component
```javascript
interface AboutSectionProps {
  profile: string; // BJT company profile and expertise in electronics
  vision: string; // BJT's vision for electronics service excellence
  mission: string; // BJT's mission in reliable home appliance repair
  backgroundInfo: string; // Years of experience, team expertise, service area
  serviceHighlights: string[]; // Key differentiators like "Garansi 30 hari", "Teknisi bersertifikat"
}
```

**Responsibilities:**
- Company information display
- Responsive text layout
- Visual hierarchy with proper typography
- Integration with overall page flow

#### ServicesSection Component
```javascript
interface ServicesSectionProps {
  services: ServiceItem[]; // AC service, kulkas repair, washing machine, etc.
  emergencyServices: ServiceItem[]; // 24/7 emergency repair services
  serviceAreas: string[]; // Geographic coverage
}
```

**Responsibilities:**
- Dynamic service and product listing
- ServiceCard component integration
- Grid layout with responsive breakpoints
- Section navigation and scrolling

#### ContactSection Component
```javascript
interface ContactSectionProps {
  whatsappNumber: string;
  email: string;
  address: string;
}
```

**Responsibilities:**
- Contact information display
- Multiple WhatsApp integration points
- Copyable contact information
- Redundant CTA button placement

### Custom Hooks

#### useLocalStorage Hook
```javascript
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void]
```

**Responsibilities:**
- Persistent storage of user preferences
- Theme (light/dark mode) management
- Last visited section tracking
- Graceful handling of storage unavailability

#### useScrollNavigation Hook
```javascript
function useScrollNavigation(): {
  currentSection: string;
  scrollToSection: (sectionId: string) => void;
  isScrolling: boolean;
}
```

**Responsibilities:**
- Smooth scrolling implementation
- Active section detection
- Scroll position management
- Navigation state synchronization

## Data Models

### Company Information Model
```javascript
interface CompanyInfo {
  name: string; // "Berkah Jaya Teknik"
  shortName: string; // "BJT"
  logo: string;
  profile: string; // Electronics service company description
  vision: string; // BJT's vision for electronics service excellence
  mission: string; // BJT's mission in home appliance repair
  backgroundInfo: string; // Company history and expertise
  serviceArea: string; // Geographic coverage area
  branding: {
    primaryColor: string; // "#1E40AF" (Blue from BJT logo - professional and trustworthy)
    secondaryColor: string; // "#FCD34D" (Yellow from lightning bolt - energy and speed)
    accentColor: string; // "#3B82F6" (Lighter blue for highlights)
    neutralColor: string; // "#F8FAFC" (Light gray for backgrounds)
    textColor: string; // "#1F2937" (Dark gray for readability)
    fontFamily: string; // "Inter" or "Poppins" - Clean, modern, professional
  };
}
```

### Service/Product Model
```javascript
interface ServiceItem {
  id: string;
  name: string; // e.g., "Servis AC", "Perbaikan Kulkas", "Servis Mesin Cuci"
  description: string; // Detailed service description
  category: 'ac' | 'kulkas' | 'mesin_cuci' | 'elektronik_lain';
  hasConsultation: boolean;
  isEmergencyService: boolean; // For urgent repairs
  estimatedDuration: string; // e.g., "1-2 jam", "Same day service"
  consultationMessage?: string; // WhatsApp message template
  serviceFeatures: string[]; // e.g., ["Garansi 30 hari", "Teknisi berpengalaman"]
}
```

### Contact Information Model
```javascript
interface ContactInfo {
  whatsappNumber: string;
  email: string;
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}
```

### User Preferences Model
```javascript
interface UserPreferences {
  theme: 'light' | 'dark';
  lastVisitedSection: string;
  hasVisitedBefore: boolean;
  preferredLanguage?: string;
}
```

### Configuration Model
```javascript
interface AppConfig {
  whatsappBaseUrl: string;
  defaultMessages: {
    general: string; // "Halo, saya ingin konsultasi dengan BJT"
    consultation: string; // "Saya ingin konsultasi servis elektronik"
    serviceInquiry: string; // "Saya butuh servis [jenis_elektronik]"
    emergency: string; // "Saya butuh servis darurat untuk [elektronik]"
  };
  videoSettings: {
    autoplay: boolean;
    muted: boolean;
    loop: boolean;
    fallbackImage: string; // Image of BJT technicians working
  };
  performance: {
    lazyLoadImages: boolean;
    optimizeVideos: boolean;
  };
  businessInfo: {
    operatingHours: string; // "Senin-Sabtu 08:00-17:00"
    serviceArea: string[]; // ["Jakarta", "Bogor", "Depok", etc.]
    emergencyService: boolean;
  };
}
```

### WhatsApp Integration Model
```javascript
interface WhatsAppMessage {
  phoneNumber: string;
  message: string;
  source: 'hero' | 'service' | 'contact' | 'emergency';
  serviceType?: 'ac' | 'kulkas' | 'mesin_cuci' | 'elektronik_lain';
  isUrgent?: boolean; // For emergency service requests
}
```

## Data Flow

### Application State Flow

```mermaid
graph LR
    A[User Interaction] --> B[Component State]
    B --> C[Local Storage]
    B --> D[WhatsApp Integration]
    B --> E[Navigation State]
    
    C --> F[User Preferences]
    D --> G[External WhatsApp]
    E --> H[Smooth Scrolling]
    
    F --> I[Theme Application]
    F --> J[Section Restoration]
```

### WhatsApp Integration Flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as CTA Button
    participant W as WhatsApp Utils
    participant B as Browser
    participant WA as WhatsApp Web
    
    U->>C: Click CTA Button
    C->>W: Generate WhatsApp Link
    W->>W: Format Message with Context
    W->>B: Open WhatsApp URL
    B->>WA: Redirect to WhatsApp
    WA->>U: Pre-filled Message Ready
```

### Local Storage Data Flow

```mermaid
graph TB
    A[Component Mount] --> B[Check Local Storage]
    B --> C{Data Exists?}
    C -->|Yes| D[Load Preferences]
    C -->|No| E[Use Defaults]
    D --> F[Apply to UI]
    E --> F
    F --> G[User Interaction]
    G --> H[Update State]
    H --> I[Save to Local Storage]
    I --> J[Persist Across Sessions]
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Service and Product Information Display

*For any* service or product item in the system, when rendered in the services section, it should display both the item name and description clearly.

**Validates: Requirements 3.3, 3.4**

### Property 2: Consultation Button Integration

*For any* service or product item that has consultation enabled, the rendered component should include a consultation button that, when clicked, directs the user to WhatsApp integration with service-specific messaging.

**Validates: Requirements 3.5, 3.6, 4.5**

### Property 3: WhatsApp Link Generation

*For any* WhatsApp interaction triggered from the website, the generated link should use the correct wa.me format with the configured phone number and include contextually appropriate pre-filled messages based on the interaction source.

**Validates: Requirements 4.2, 4.5**

### Property 4: CTA Button WhatsApp Integration

*For any* call-to-action button in the system, when clicked, it should utilize the standardized WhatsApp link generation function to ensure consistent behavior and messaging.

**Validates: Requirements 8.4, 14.6**

### Property 5: Local Storage Data Persistence

*For any* data storage operation to Local Storage, the data should be validated and sanitized before storage, and should be retrievable in subsequent browser sessions with the same values.

**Validates: Requirements 10.1, 10.2, 10.3, 18.6, 18.7**

### Property 6: Smooth Navigation Scrolling

*For any* navigation menu interaction that targets a section, the system should implement smooth scrolling behavior to transition to the target section.

**Validates: Requirements 6.2**

### Property 7: Accessibility Attribute Compliance

*For any* media element (images, videos) or interactive element in the system, it should include appropriate accessibility attributes such as alt text for media and keyboard navigation support for interactive elements.

**Validates: Requirements 19.3, 19.7**

## Error Handling

### Video Background Error Handling

The hero section implements a robust fallback system for video background failures:

```javascript
const VideoBackground = ({ videoSrc, fallbackImageSrc }) => {
  const [videoError, setVideoError] = useState(false);
  const [videoSupported, setVideoSupported] = useState(true);
  
  useEffect(() => {
    // Check video support
    const video = document.createElement('video');
    setVideoSupported(video.canPlayType('video/mp4') !== '');
  }, []);
  
  const handleVideoError = () => {
    setVideoError(true);
  };
  
  if (!videoSupported || videoError) {
    return <img src={fallbackImageSrc} alt="Company background" />;
  }
  
  return (
    <video onError={handleVideoError} autoPlay muted loop>
      <source src={videoSrc} type="video/mp4" />
    </video>
  );
};
```

### Local Storage Error Handling

The application gracefully handles Local Storage unavailability:

```javascript
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      }
      return initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      setStoredValue(value);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
      // Continue with in-memory state only
    }
  };
  
  return [storedValue, setValue];
};
```

### WhatsApp Integration Error Handling

WhatsApp link generation includes validation and fallback mechanisms:

```javascript
const generateWhatsAppLink = (phoneNumber, message, serviceId) => {
  try {
    // Validate phone number format
    const cleanNumber = phoneNumber.replace(/[^\d]/g, '');
    if (!cleanNumber || cleanNumber.length < 10) {
      throw new Error('Invalid phone number');
    }
    
    // Sanitize message content
    const sanitizedMessage = encodeURIComponent(
      message.replace(/<[^>]*>/g, '').trim()
    );
    
    return `https://wa.me/${cleanNumber}?text=${sanitizedMessage}`;
  } catch (error) {
    console.error('WhatsApp link generation error:', error);
    // Fallback to basic WhatsApp link
    return `https://wa.me/${phoneNumber.replace(/[^\d]/g, '')}`;
  }
};
```

### Input Sanitization

All user inputs and data are sanitized before processing:

```javascript
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim();
};

const validateAndStore = (key, data) => {
  try {
    const sanitizedData = typeof data === 'string' 
      ? sanitizeInput(data) 
      : data;
    
    // Additional validation based on data type
    if (key === 'theme' && !['light', 'dark'].includes(sanitizedData)) {
      throw new Error('Invalid theme value');
    }
    
    localStorage.setItem(key, JSON.stringify(sanitizedData));
    return true;
  } catch (error) {
    console.error('Data validation/storage error:', error);
    return false;
  }
};
```

### Network and Resource Loading

The application handles resource loading failures gracefully:

```javascript
const ImageWithFallback = ({ src, fallbackSrc, alt, ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  
  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };
  
  return (
    <img 
      src={imgSrc} 
      alt={alt} 
      onError={handleError}
      {...props}
    />
  );
};
```

## Testing Strategy

### Dual Testing Approach

The company website will implement a comprehensive testing strategy combining both unit tests and property-based tests to ensure correctness and reliability.

#### Unit Testing Focus

Unit tests will verify specific examples, edge cases, and error conditions:

- **Component Rendering**: Verify that each component renders with expected content and structure
- **User Interactions**: Test specific click events, form submissions, and navigation actions
- **Error Conditions**: Test fallback behaviors for video loading failures, storage unavailability
- **Integration Points**: Test WhatsApp link generation with specific inputs
- **Edge Cases**: Test empty data states, missing configuration, browser compatibility

#### Property-Based Testing Focus

Property-based tests will verify universal properties across all inputs using a JavaScript property-based testing library such as **fast-check**:

- **Universal Properties**: Test behaviors that should hold for all valid inputs
- **Comprehensive Input Coverage**: Generate random test data to cover edge cases
- **Correctness Guarantees**: Verify that system properties hold across many iterations

#### Property-Based Testing Configuration

- **Library**: fast-check for JavaScript/React applications
- **Test Iterations**: Minimum 100 iterations per property test
- **Test Tagging**: Each property test must reference its design document property

Example property test structure:
```javascript
import fc from 'fast-check';

// Feature: company-website, Property 1: Service and Product Information Display
test('Service items display name and description', () => {
  fc.assert(fc.property(
    fc.record({
      id: fc.string(),
      name: fc.string({ minLength: 1 }),
      description: fc.string({ minLength: 1 }),
      category: fc.constantFrom('service', 'product')
    }),
    (serviceItem) => {
      const rendered = render(<ServiceCard {...serviceItem} />);
      expect(rendered.getByText(serviceItem.name)).toBeInTheDocument();
      expect(rendered.getByText(serviceItem.description)).toBeInTheDocument();
    }
  ), { numRuns: 100 });
});

// Feature: company-website, Property 3: WhatsApp Link Generation
test('WhatsApp links use correct format with contextual messaging', () => {
  fc.assert(fc.property(
    fc.record({
      phoneNumber: fc.string({ minLength: 10 }),
      message: fc.string(),
      source: fc.constantFrom('hero', 'service', 'contact', 'general')
    }),
    (whatsappData) => {
      const link = generateWhatsAppLink(
        whatsappData.phoneNumber, 
        whatsappData.message, 
        whatsappData.source
      );
      expect(link).toMatch(/^https:\/\/wa\.me\/\d+/);
      expect(link).toContain('text=');
    }
  ), { numRuns: 100 });
});

// Feature: company-website, Property 5: Local Storage Data Persistence
test('Local storage operations persist data across sessions', () => {
  fc.assert(fc.property(
    fc.record({
      key: fc.string({ minLength: 1 }),
      value: fc.oneof(fc.string(), fc.boolean(), fc.object())
    }),
    (storageData) => {
      // Store data
      const success = validateAndStore(storageData.key, storageData.value);
      expect(success).toBe(true);
      
      // Retrieve data
      const retrieved = JSON.parse(localStorage.getItem(storageData.key));
      expect(retrieved).toEqual(storageData.value);
    }
  ), { numRuns: 100 });
});
```

#### Testing Tools and Framework

- **Unit Testing**: Jest + React Testing Library
- **Property-Based Testing**: fast-check
- **Component Testing**: @testing-library/react
- **Accessibility Testing**: @testing-library/jest-dom
- **Coverage**: Jest coverage reports with minimum 80% coverage target

#### Test Organization

```
src/
├── __tests__/
│   ├── components/
│   ├── sections/
│   ├── utils/
│   └── properties/
├── components/
├── sections/
└── utils/
```

Each component and utility will have corresponding unit tests, while property-based tests will be organized in the `properties/` directory, with each test file corresponding to a specific correctness property from this design document.

#### Test Cleanup Strategy

**IMPORTANT**: All test files must be cleaned up after testing completion to maintain a clean production codebase:

- **Post-Test Cleanup**: After running tests successfully, all test files (`*.test.js`, `*.spec.js`) should be removed
- **Test Directory Removal**: The entire `__tests__/` directory should be deleted after test completion
- **Development vs Production**: Tests are only needed during development and validation phases
- **Deployment Preparation**: Before deployment, ensure no test files remain in the codebase
- **Automated Cleanup**: Implement build scripts that automatically remove test files before production builds

```bash
# Example cleanup script
npm run test && npm run clean-tests
# Where clean-tests removes all test-related files
```

This ensures the final deployed application contains only production code without test artifacts.