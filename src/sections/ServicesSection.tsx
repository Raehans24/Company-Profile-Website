/**
 * ServicesSection Component for BJT Company Website
 * Displays service listings with emergency services and service area coverage
 */

import React from 'react';
import { ServiceCard } from '../components/ServiceCard';
import { services, emergencyServices } from '../data/services';
import { config } from '../data/config';
import CTAButton from '../components/CTAButton';

interface ServicesSectionProps {
  className?: string;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ className = '' }) => {
  return (
    <section
      id="services"
      className={`py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800 transition-colors duration-300 ${className}`}
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl font-bold text-bjt-dark dark:text-white mb-4"
          >
            Layanan <span className="text-bjt-primary">Servis Elektronik</span>
          </h2>
          <p className="text-bjt-gray dark:text-gray-300 text-lg max-w-3xl mx-auto mb-4">
            Kami menyediakan layanan servis dan perbaikan peralatan elektronik rumah tangga
            dengan teknisi berpengalaman dan garansi yang memuaskan.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-bjt-primary to-bjt-secondary mx-auto rounded-full" />
        </div>

        {/* Emergency Services Highlight */}
        {emergencyServices.length > 0 && (
          <div className="mb-12">
            <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-lg p-6 sm:p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    Layanan Darurat 24/7
                  </h3>
                  <p className="text-white/95 mb-3">
                    Butuh perbaikan mendesak? Kami siap membantu Anda kapan saja untuk servis AC dan Kulkas darurat.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {emergencyServices.map((service) => (
                      <span
                        key={service.id}
                        className="inline-flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {service.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <CTAButton
                    variant="emergency"
                    size="lg"
                    text="Hubungi Darurat"
                    serviceType="general"
                    customMessage="DARURAT - Saya butuh servis elektronik segera. Mohon bantuan teknisi BJT."
                    aria-label="Hubungi layanan darurat BJT"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Services Grid */}
        <div className="mb-12">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                showConsultation={true}
              />
            ))}
          </div>
        </div>

        {/* Service Area Coverage */}
        <div className="bg-bjt-neutral dark:bg-gray-900 rounded-xl shadow-md p-6 sm:p-8 transition-colors duration-300">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-bjt-dark dark:text-white mb-2 flex items-center justify-center gap-2">
              <svg className="w-6 h-6 text-bjt-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Area Layanan Kami
            </h3>
            <p className="text-bjt-gray dark:text-gray-300">
              Melayani wilayah Jabodetabek dengan layanan panggilan ke rumah
            </p>
          </div>

          {/* Service Area List */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
            {config.businessInfo.serviceArea.map((area, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg p-3 text-center shadow-sm hover:shadow-md transition-all duration-200"
              >
                <p className="text-bjt-dark dark:text-white font-medium text-sm">{area}</p>
              </div>
            ))}
          </div>

          {/* Operating Hours */}
          <div className="text-center pt-4 border-t border-bjt-gray/20 dark:border-gray-700">
            <p className="text-bjt-gray dark:text-gray-300 flex items-center justify-center gap-2">
              <svg className="w-5 h-5 text-bjt-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Jam Operasional:</span>
              {config.businessInfo.operatingHours}
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-bjt-gray dark:text-gray-300 mb-4 text-lg">
            Tidak menemukan layanan yang Anda cari? Hubungi kami untuk konsultasi gratis!
          </p>
          <CTAButton
            variant="primary"
            size="lg"
            text="Konsultasi Gratis"
            serviceType="general"
            customMessage="Halo, saya ingin konsultasi dengan BJT mengenai servis elektronik"
            aria-label="Konsultasi gratis dengan BJT"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
