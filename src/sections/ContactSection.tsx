/**
 * ContactSection Component for BJT Company Website
 * Displays contact information with copyable functionality and WhatsApp CTAs
 */

import React, { useState } from 'react';
import { contactInfo } from '../data/companyInfo';
import CTAButton from '../components/CTAButton';

interface ContactSectionProps {
  className?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ className = '' }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Copy to clipboard handler
  const handleCopy = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  // Format WhatsApp number for display
  const formatWhatsAppNumber = (number: string) => {
    // Remove + and format as +62 812-3456-7890
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.startsWith('62')) {
      return `+62 ${cleaned.slice(2, 5)}-${cleaned.slice(5, 9)}-${cleaned.slice(9)}`;
    }
    return number;
  };

  // Full address string
  const fullAddress = `${contactInfo.address.street}, ${contactInfo.address.city}, ${contactInfo.address.postalCode}, ${contactInfo.address.country}`;

  return (
    <section
      id="contact"
      className={`py-16 px-4 sm:px-6 lg:px-8 bg-bjt-neutral dark:bg-gray-900 transition-colors duration-300 ${className}`}
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-bjt-dark dark:text-white mb-4"
          >
            Hubungi <span className="text-bjt-primary">Kami</span>
          </h2>
          <p className="text-bjt-gray dark:text-gray-300 text-lg max-w-2xl mx-auto mb-4">
            Siap membantu Anda dengan layanan servis elektronik terbaik. Hubungi kami sekarang!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-bjt-primary to-bjt-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Information Cards */}
          <div className="space-y-6">
            {/* WhatsApp Contact */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-200">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-bjt-dark dark:text-white mb-1">WhatsApp</h3>
                    <p className="text-bjt-primary dark:text-bjt-accent font-medium text-lg mb-2">
                      {formatWhatsAppNumber(contactInfo.whatsappNumber)}
                    </p>
                    <p className="text-sm text-bjt-gray dark:text-gray-400">
                      Respon cepat untuk konsultasi dan servis
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(contactInfo.whatsappNumber, 'whatsapp')}
                  className="flex-shrink-0 p-2 hover:bg-bjt-neutral dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  aria-label="Salin nomor WhatsApp"
                >
                  {copiedField === 'whatsapp' ? (
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-bjt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Email Contact */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex-shrink-0 w-12 h-12 bg-bjt-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-bjt-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-bjt-dark mb-1">Email</h3>
                    <p className="text-bjt-primary font-medium break-all mb-2">
                      {contactInfo.email}
                    </p>
                    <p className="text-sm text-bjt-gray">
                      Untuk pertanyaan dan informasi detail
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(contactInfo.email, 'email')}
                  className="flex-shrink-0 p-2 hover:bg-bjt-neutral rounded-lg transition-colors duration-200"
                  aria-label="Salin alamat email"
                >
                  {copiedField === 'email' ? (
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-bjt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Physical Address */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex-shrink-0 w-12 h-12 bg-bjt-secondary/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-bjt-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-bjt-dark mb-1">Alamat Kantor</h3>
                    <p className="text-bjt-gray mb-1">{contactInfo.address.street}</p>
                    <p className="text-bjt-gray mb-2">
                      {contactInfo.address.city}, {contactInfo.address.postalCode}
                    </p>
                    <p className="text-bjt-gray">{contactInfo.address.country}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(fullAddress, 'address')}
                  className="flex-shrink-0 p-2 hover:bg-bjt-neutral rounded-lg transition-colors duration-200"
                  aria-label="Salin alamat"
                >
                  {copiedField === 'address' ? (
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-bjt-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* CTA and Social Media Section */}
          <div className="space-y-6">
            {/* Primary WhatsApp CTA */}
            <div className="bg-gradient-to-br from-bjt-primary to-bjt-accent rounded-xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-3">Butuh Bantuan Segera?</h3>
              <p className="text-white/95 mb-6 leading-relaxed">
                Tim teknisi kami siap membantu Anda. Hubungi kami via WhatsApp untuk konsultasi gratis
                dan dapatkan solusi terbaik untuk peralatan elektronik Anda.
              </p>
              <CTAButton
                variant="secondary"
                size="lg"
                text="Chat via WhatsApp"
                serviceType="general"
                customMessage="Halo, saya ingin konsultasi dengan BJT mengenai servis elektronik"
                fullWidth
                aria-label="Chat dengan BJT via WhatsApp"
              />
            </div>

            {/* Emergency Service CTA */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-lg p-8 text-white">
              <div className="flex items-start gap-3 mb-4">
                <svg className="w-8 h-8 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2">Layanan Darurat 24/7</h3>
                  <p className="text-white/95 mb-4">
                    AC atau kulkas rusak mendadak? Kami siap membantu kapan saja!
                  </p>
                </div>
              </div>
              <CTAButton
                variant="emergency"
                size="lg"
                text="Hubungi Darurat"
                serviceType="general"
                customMessage="DARURAT - Saya butuh servis elektronik segera. Mohon bantuan teknisi BJT."
                fullWidth
                aria-label="Hubungi layanan darurat BJT"
              />
            </div>

            {/* Social Media Links */}
            {contactInfo.socialMedia && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-bjt-dark mb-4">Ikuti Kami</h3>
                <div className="flex gap-4">
                  {contactInfo.socialMedia.facebook && (
                    <a
                      href={contactInfo.socialMedia.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                      aria-label="Facebook BJT"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      <span className="text-sm font-medium">Facebook</span>
                    </a>
                  )}
                  {contactInfo.socialMedia.instagram && (
                    <a
                      href={contactInfo.socialMedia.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors duration-200"
                      aria-label="Instagram BJT"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
                      </svg>
                      <span className="text-sm font-medium">Instagram</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Info Banner */}
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <p className="text-bjt-gray">
            <span className="font-semibold text-bjt-dark">Berkah Jaya Teknik</span> - 
            Solusi terpercaya untuk servis elektronik rumah tangga Anda sejak 2013
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
