/**
 * AboutSection Component for BJT Company Website
 * Displays company profile, vision, mission, and service highlights
 */

import React from 'react';
import { companyInfo } from '../data/companyInfo';
import { serviceHighlights } from '../data/services';

interface AboutSectionProps {
  className?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ className = '' }) => {
  return (
    <section
      id="about"
      className={`py-16 px-4 sm:px-6 lg:px-8 bg-bjt-neutral dark:bg-gray-900 transition-colors duration-300 ${className}`}
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold text-bjt-dark dark:text-white mb-4"
          >
            Tentang <span className="text-bjt-primary">Berkah Jaya Teknik</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-bjt-primary to-bjt-secondary mx-auto rounded-full" />
        </div>

        {/* Company Profile */}
        <div className="mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 sm:p-8 transition-colors duration-300">
            <h3 className="text-2xl font-bold text-bjt-dark dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-bjt-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Profil Perusahaan
            </h3>
            <p className="text-bjt-gray dark:text-gray-300 leading-relaxed text-base sm:text-lg">
              {companyInfo.profile}
            </p>
          </div>
        </div>

        {/* Vision and Mission Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Vision */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 sm:p-8 border-t-4 border-bjt-primary transition-colors duration-300">
            <h3 className="text-xl font-bold text-bjt-dark dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-bjt-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Visi Kami
            </h3>
            <p className="text-bjt-gray dark:text-gray-300 leading-relaxed">
              {companyInfo.vision}
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 sm:p-8 border-t-4 border-bjt-secondary transition-colors duration-300">
            <h3 className="text-xl font-bold text-bjt-dark dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-bjt-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Misi Kami
            </h3>
            <p className="text-bjt-gray dark:text-gray-300 leading-relaxed">
              {companyInfo.mission}
            </p>
          </div>
        </div>

        {/* Background Information */}
        <div className="mb-12">
          <div className="bg-gradient-to-br from-bjt-primary to-bjt-accent rounded-xl shadow-lg p-6 sm:p-8 text-white transition-colors duration-300">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pengalaman & Keahlian
            </h3>
            <p className="leading-relaxed text-white/95">
              {companyInfo.backgroundInfo}
            </p>
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="font-medium flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {companyInfo.serviceArea}
              </p>
            </div>
          </div>
        </div>

        {/* Service Highlights */}
        <div>
          <h3 className="text-2xl font-bold text-bjt-dark dark:text-white mb-6 text-center">
            Keunggulan Layanan BJT
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {serviceHighlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-all duration-200 border-l-4 border-bjt-secondary"
              >
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-bjt-secondary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm text-bjt-gray dark:text-gray-300 font-medium leading-snug">
                    {highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
