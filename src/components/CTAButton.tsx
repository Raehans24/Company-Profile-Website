/**
 * CTA Button Component for BJT Company Website
 * Supports primary, secondary, and emergency CTA styles with WhatsApp integration
 */

import React, { forwardRef } from 'react';
// @ts-ignore - JavaScript module with type declarations
import { generateWhatsAppLink, generateConsultationLink, generateEmergencyLink, generateContactLink } from '../utils/whatsappLinkGenerator.js';

export type CTAVariant = 'primary' | 'secondary' | 'consultation' | 'emergency' | 'contact';
export type CTASize = 'sm' | 'md' | 'lg' | 'xl';

interface CTAButtonProps {
  variant?: CTAVariant;
  size?: CTASize;
  text: string;
  serviceType?: 'ac' | 'kulkas' | 'mesin_cuci' | 'elektronik_lain' | 'general';
  customMessage?: string;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
  'aria-label'?: string;
}

const CTAButton = forwardRef<HTMLButtonElement, CTAButtonProps>(({
  variant = 'primary',
  size = 'md',
  text,
  serviceType = 'general',
  customMessage = '',
  className = '',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  onClick,
  'aria-label': ariaLabel,
  ...props
}, ref) => {

  // Generate WhatsApp link based on variant and service type
  const generateLink = () => {
    try {
      switch (variant) {
        case 'consultation':
          return generateConsultationLink(serviceType, customMessage);
        case 'emergency':
          return generateEmergencyLink(serviceType, customMessage);
        case 'contact':
          return generateContactLink(customMessage);
        default:
          return generateWhatsAppLink({
            serviceType,
            messageType: 'general',
            customMessage
          });
      }
    } catch (error) {
      console.error('Error generating WhatsApp link:', error);
      return generateContactLink('Halo, saya ingin konsultasi dengan BJT');
    }
  };

  // Handle button click
  const handleClick = () => {
    if (disabled || loading) return;

    try {
      // Custom onClick handler
      if (onClick) {
        onClick();
      }

      // Open WhatsApp link
      const whatsappLink = generateLink();
      window.open(whatsappLink, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Error handling CTA button click:', error);
    }
  };

  // Variant styles
  const variantStyles = {
    primary: {
      base: 'bg-bjt-primary text-white border-bjt-primary hover:bg-bjt-primary/90 focus:ring-bjt-primary',
      disabled: 'bg-bjt-gray/50 text-white/70 border-bjt-gray/50 cursor-not-allowed',
      loading: 'bg-bjt-primary/80 text-white border-bjt-primary/80'
    },
    secondary: {
      base: 'bg-bjt-secondary text-bjt-dark border-bjt-secondary hover:bg-bjt-secondary/90 focus:ring-bjt-secondary',
      disabled: 'bg-bjt-gray/30 text-bjt-gray border-bjt-gray/30 cursor-not-allowed',
      loading: 'bg-bjt-secondary/80 text-bjt-dark border-bjt-secondary/80'
    },
    consultation: {
      base: 'bg-bjt-accent text-white border-bjt-accent hover:bg-bjt-accent/90 focus:ring-bjt-accent',
      disabled: 'bg-bjt-gray/50 text-white/70 border-bjt-gray/50 cursor-not-allowed',
      loading: 'bg-bjt-accent/80 text-white border-bjt-accent/80'
    },
    emergency: {
      base: 'bg-red-600 text-white border-red-600 hover:bg-red-700 focus:ring-red-600 shadow-lg',
      disabled: 'bg-bjt-gray/50 text-white/70 border-bjt-gray/50 cursor-not-allowed',
      loading: 'bg-red-600/80 text-white border-red-600/80'
    },
    contact: {
      base: 'bg-green-600 text-white border-green-600 hover:bg-green-700 focus:ring-green-600',
      disabled: 'bg-bjt-gray/50 text-white/70 border-bjt-gray/50 cursor-not-allowed',
      loading: 'bg-green-600/80 text-white border-green-600/80'
    }
  };

  // Size styles
  const sizeStyles = {
    sm: 'px-3 py-2 text-sm min-h-[36px]',
    md: 'px-4 py-2.5 text-base min-h-[44px]',
    lg: 'px-6 py-3 text-lg min-h-[52px]',
    xl: 'px-8 py-4 text-xl min-h-[60px]'
  };

  // Get current variant styles
  const currentVariantStyles = variantStyles[variant];
  let appliedStyles = currentVariantStyles.base;

  if (disabled) {
    appliedStyles = currentVariantStyles.disabled;
  } else if (loading) {
    appliedStyles = currentVariantStyles.loading;
  }

  // WhatsApp icon component
  const WhatsAppIcon = () => (
    <svg
      className="w-5 h-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
    </svg>
  );

  // Emergency icon component
  const EmergencyIcon = () => (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z"
      />
    </svg>
  );

  // Loading spinner component
  const LoadingSpinner = () => (
    <svg
      className="w-5 h-5 animate-spin"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  // Get appropriate icon
  const getIcon = () => {
    if (loading) return <LoadingSpinner />;
    if (icon) return icon;
    if (variant === 'emergency') return <EmergencyIcon />;
    return <WhatsAppIcon />;
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-medium rounded-lg border-2
        transition-all duration-200 transform hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2
        ${appliedStyles}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'transform-none hover:scale-100' : ''}
        ${className}
      `}
      aria-label={ariaLabel || `${text} - Opens WhatsApp`}
      aria-disabled={disabled || loading}
      {...props}
    >
      {/* Icon */}
      {getIcon()}
      
      {/* Text */}
      <span className={loading ? 'opacity-75' : ''}>
        {loading ? 'Menghubungkan...' : text}
      </span>
      
      {/* Screen reader text for WhatsApp integration */}
      <span className="sr-only">
        {variant === 'emergency' 
          ? 'Hubungi layanan darurat via WhatsApp'
          : 'Hubungi via WhatsApp'
        }
      </span>
    </button>
  );
});

CTAButton.displayName = 'CTAButton';

export default CTAButton;