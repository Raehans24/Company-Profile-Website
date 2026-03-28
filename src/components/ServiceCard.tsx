/**
 * ServiceCard Component for BJT Company Website
 * Displays service information with consultation buttons and BJT branding
 */

import React from 'react';
import CTAButton from './CTAButton';
import type { ServiceItem } from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
  showConsultation?: boolean;
  compact?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  className = '',
  showConsultation = true,
  compact = false
}) => {
  // Service category icons
  const getServiceIcon = (category: string) => {
    switch (category) {
      case 'ac':
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        );
      case 'kulkas':
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        );
      case 'mesin_cuci':
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        );
      default:
        return (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        );
    }
  };

  // Emergency badge
  const EmergencyBadge = () => (
    <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
      </svg>
      24/7
    </div>
  );

  // Warranty badge
  const WarrantyBadge = () => (
    <div className="inline-flex items-center gap-1 bg-bjt-secondary/20 text-bjt-dark px-2 py-1 rounded-full text-xs font-medium">
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      {service.warranty}
    </div>
  );

  // Duration badge
  const DurationBadge = () => (
    <div className="inline-flex items-center gap-1 bg-bjt-neutral text-bjt-gray px-2 py-1 rounded-full text-xs font-medium">
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      {service.estimatedDuration}
    </div>
  );

  return (
    <div
      className={`
        relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300
        border border-bjt-neutral hover:border-bjt-accent/50 group
        ${compact ? 'p-4' : 'p-6'}
        ${className}
      `}
    >
      {/* Emergency Service Badge */}
      {service.isEmergencyService && <EmergencyBadge />}

      {/* Service Header */}
      <div className="flex items-start gap-4 mb-4">
        {/* Service Icon */}
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-bjt-primary to-bjt-accent rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
          {getServiceIcon(service.category)}
        </div>

        {/* Service Title and Category */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-bjt-dark group-hover:text-bjt-primary transition-colors duration-200 mb-1">
            {service.name}
          </h3>
          
          {/* Service Badges */}
          <div className="flex flex-wrap gap-2 mb-2">
            <WarrantyBadge />
            <DurationBadge />
          </div>

          {/* Price Range */}
          {service.priceRange && (
            <p className="text-sm font-medium text-bjt-accent">
              {service.priceRange}
            </p>
          )}
        </div>
      </div>

      {/* Service Description */}
      <div className="mb-4">
        <p className="text-bjt-gray text-sm leading-relaxed">
          {service.description}
        </p>
      </div>

      {/* Service Features */}
      {!compact && service.serviceFeatures && service.serviceFeatures.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-bjt-dark mb-3">Keunggulan Layanan:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {service.serviceFeatures.slice(0, 6).map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-bjt-gray">
                <svg className="w-4 h-4 text-bjt-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {showConsultation && (
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Consultation Button */}
          {service.hasConsultation && (
            <CTAButton
              variant="consultation"
              size="md"
              text="Konsultasi Gratis"
              serviceType={service.category}
              customMessage={service.consultationMessage}
              className="flex-1"
              aria-label={`Konsultasi gratis untuk ${service.name}`}
            />
          )}

          {/* Emergency Button */}
          {service.isEmergencyService && (
            <CTAButton
              variant="emergency"
              size="md"
              text="Darurat 24/7"
              serviceType={service.category}
              customMessage={`DARURAT - ${service.consultationMessage || `Saya butuh servis darurat untuk ${service.name.toLowerCase()}`}`}
              className="flex-1 sm:flex-initial"
              aria-label={`Layanan darurat ${service.name}`}
            />
          )}
        </div>
      )}

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-bjt-primary/5 to-bjt-accent/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

// Compact version for smaller displays or lists
export const ServiceCardCompact: React.FC<Omit<ServiceCardProps, 'compact'>> = (props) => (
  <ServiceCard {...props} compact={true} />
);

// Service card with minimal information for quick overview
export const ServiceCardMinimal: React.FC<{
  service: Pick<ServiceItem, 'id' | 'name' | 'category' | 'hasConsultation' | 'consultationMessage'>;
  className?: string;
}> = ({ service, className = '' }) => {
  const getServiceIcon = (category: string) => {
    switch (category) {
      case 'ac':
        return '❄️';
      case 'kulkas':
        return '🧊';
      case 'mesin_cuci':
        return '🌀';
      default:
        return '⚡';
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-bjt-neutral p-4 hover:shadow-md transition-shadow duration-200 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{getServiceIcon(service.category)}</span>
        <div className="flex-1">
          <h4 className="font-medium text-bjt-dark">{service.name}</h4>
        </div>
        {service.hasConsultation && (
          <CTAButton
            variant="primary"
            size="sm"
            text="Konsultasi"
            serviceType={service.category}
            customMessage={service.consultationMessage}
          />
        )}
      </div>
    </div>
  );
};

export default ServiceCard;