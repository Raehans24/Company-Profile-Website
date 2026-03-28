# BJT Company Website Components

This directory contains the core React components for the Berkah Jaya Teknik (BJT) company website.

## Components Overview

### 1. Navigation Component (`Navigation.tsx`)

A responsive navigation component with BJT branding and smooth scrolling functionality.

**Features:**
- Responsive design with mobile hamburger menu
- Smooth scrolling between sections
- Active section highlighting with yellow accents
- BJT brand colors (blue #1E40AF, yellow #FCD34D)
- Scroll progress indicator
- Accessibility support with ARIA labels

**Usage:**
```tsx
import { Navigation } from './components';

<Navigation />
```

**Props:**
- `className?: string` - Additional CSS classes

### 2. CTAButton Component (`CTAButton.tsx`)

A versatile call-to-action button component with WhatsApp integration.

**Features:**
- Multiple variants: primary, secondary, consultation, emergency, contact
- WhatsApp link generation with service-specific messaging
- Accessibility attributes and touch-friendly sizing
- Loading states and disabled states
- Support for different sizes (sm, md, lg, xl)

**Usage:**
```tsx
import { CTAButton } from './components';

<CTAButton
  variant="consultation"
  text="Konsultasi Gratis"
  serviceType="ac"
  customMessage="Saya ingin konsultasi servis AC"
/>
```

**Props:**
- `variant?: 'primary' | 'secondary' | 'consultation' | 'emergency' | 'contact'`
- `size?: 'sm' | 'md' | 'lg' | 'xl'`
- `text: string` - Button text
- `serviceType?: 'ac' | 'kulkas' | 'mesin_cuci' | 'elektronik_lain' | 'general'`
- `customMessage?: string` - Custom WhatsApp message
- `className?: string` - Additional CSS classes
- `disabled?: boolean` - Disable button
- `loading?: boolean` - Show loading state
- `fullWidth?: boolean` - Full width button
- `icon?: React.ReactNode` - Custom icon
- `onClick?: () => void` - Custom click handler

### 3. ServiceCard Component (`ServiceCard.tsx`)

A card component for displaying BJT service information with consultation buttons.

**Features:**
- Service information display with icons
- Service features, warranty info, and estimated duration
- Consultation buttons with service-specific messaging
- Emergency service badges for 24/7 services
- BJT brand colors and gear/lightning bolt theme
- Responsive design

**Usage:**
```tsx
import { ServiceCard } from './components';
import { services } from '../data/services';

<ServiceCard
  service={services[0]}
  showConsultation={true}
/>
```

**Props:**
- `service: ServiceItem` - Service data object
- `className?: string` - Additional CSS classes
- `showConsultation?: boolean` - Show consultation buttons
- `compact?: boolean` - Compact layout

**Additional Variants:**
- `ServiceCardCompact` - Compact version for smaller displays
- `ServiceCardMinimal` - Minimal version for quick overview

## Integration with Existing Utilities

All components integrate with the existing utility functions:

- **WhatsApp Integration**: Uses `whatsappLinkGenerator.js` for consistent messaging
- **Scroll Navigation**: Uses `useScrollNavigation.js` for smooth scrolling
- **Local Storage**: Compatible with `useLocalStorage.js` for preferences
- **Data Sources**: Uses data from `services.ts`, `companyInfo.ts`, and `config.ts`

## Styling

Components use Tailwind CSS with BJT brand colors defined in `config/tailwind.config.js`:

- `bjt-primary`: #1E40AF (Blue)
- `bjt-secondary`: #FCD34D (Yellow)
- `bjt-accent`: #3B82F6 (Light Blue)
- `bjt-neutral`: #F8FAFC (Light Gray)
- `bjt-gray`: #64748B (Gray)
- `bjt-dark`: #1F2937 (Dark Gray)

## Accessibility

All components include:
- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Color contrast compliance

## Requirements Fulfilled

These components fulfill the following requirements from the spec:

**Navigation Component:**
- Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 9.1, 9.2

**CTAButton Component:**
- Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 19.7

**ServiceCard Component:**
- Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 9.2, 9.4

## Testing

Components have been tested for:
- TypeScript compilation
- Build process compatibility
- Responsive design
- WhatsApp integration
- Accessibility features

## Usage Examples

### Complete Navigation Setup
```tsx
import { Navigation } from './components';

function App() {
  return (
    <div>
      <Navigation />
      {/* Your page content with proper sections */}
      <section id="home">Home Content</section>
      <section id="about">About Content</section>
      <section id="services">Services Content</section>
      <section id="contact">Contact Content</section>
    </div>
  );
}
```

### Service Display with Cards
```tsx
import { ServiceCard } from './components';
import { services } from '../data/services';

function ServicesSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          showConsultation={true}
        />
      ))}
    </div>
  );
}
```

### CTA Button Variations
```tsx
import { CTAButton } from './components';

function CTASection() {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <CTAButton
        variant="primary"
        text="Hubungi Kami"
        serviceType="general"
      />
      <CTAButton
        variant="emergency"
        text="Darurat 24/7"
        serviceType="ac"
      />
    </div>
  );
}
```