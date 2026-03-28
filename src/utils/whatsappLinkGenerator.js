/**
 * WhatsApp Link Generator for BJT Company Website
 * Handles link formatting, validation, and service-specific messaging
 */

import { config } from '../data/config.ts';
import { services } from '../data/services.ts';

/**
 * Service-specific message templates for BJT electronics services
 */
export const messageTemplates = {
  ac: {
    consultation: 'Halo BJT, saya ingin konsultasi servis AC. AC saya mengalami masalah dan butuh penanganan teknisi profesional.',
    emergency: 'DARURAT - AC saya rusak total dan butuh servis segera. Mohon bantuan teknisi BJT secepatnya.',
    general: 'Saya tertarik dengan layanan servis AC BJT. Bisa dijelaskan prosedur dan biayanya?'
  },
  kulkas: {
    consultation: 'Halo BJT, kulkas saya bermasalah (tidak dingin/bocor). Saya butuh konsultasi dan servis dari teknisi berpengalaman.',
    emergency: 'DARURAT - Kulkas saya rusak parah dan makanan bisa basi. Mohon servis darurat BJT segera.',
    general: 'Saya ingin tahu tentang layanan perbaikan kulkas BJT. Apakah bisa servis di rumah?'
  },
  mesin_cuci: {
    consultation: 'Halo BJT, mesin cuci saya mengalami kerusakan. Saya butuh konsultasi dan perbaikan dari teknisi terlatih.',
    general: 'Saya tertarik dengan servis mesin cuci BJT. Bisa dijelaskan layanan dan garansinya?'
  },
  elektronik_lain: {
    consultation: 'Halo BJT, saya punya peralatan elektronik rumah tangga yang rusak. Bisa konsultasi untuk servis?',
    general: 'Saya ingin tahu tentang layanan servis elektronik BJT untuk peralatan rumah tangga.'
  },
  general: {
    consultation: config.defaultMessages.consultation,
    serviceInquiry: config.defaultMessages.serviceInquiry,
    emergency: config.defaultMessages.emergency,
    general: config.defaultMessages.general
  }
};

/**
 * Sanitizes and validates phone number input
 * @param {string} phoneNumber - Raw phone number input
 * @returns {string} - Cleaned phone number or throws error
 */
export const sanitizePhoneNumber = (phoneNumber) => {
  if (!phoneNumber || typeof phoneNumber !== 'string') {
    throw new Error('Phone number is required and must be a string');
  }

  // Remove all non-digit characters
  const cleanNumber = phoneNumber.replace(/[^\d]/g, '');
  
  // Validate minimum length (Indonesian numbers are typically 10-13 digits)
  if (cleanNumber.length < 10) {
    throw new Error('Phone number too short. Must be at least 10 digits.');
  }
  
  if (cleanNumber.length > 15) {
    throw new Error('Phone number too long. Must be at most 15 digits.');
  }

  // Handle Indonesian number formatting
  if (cleanNumber.startsWith('0')) {
    // Convert 08xxx to 628xxx
    return '62' + cleanNumber.substring(1);
  } else if (cleanNumber.startsWith('8')) {
    // Convert 8xxx to 628xxx
    return '62' + cleanNumber;
  } else if (cleanNumber.startsWith('62')) {
    // Already in international format
    return cleanNumber;
  }
  
  return cleanNumber;
};

/**
 * Sanitizes message content to prevent XSS and ensure URL compatibility
 * @param {string} message - Raw message content
 * @returns {string} - Sanitized message
 */
export const sanitizeMessage = (message) => {
  if (!message || typeof message !== 'string') {
    return '';
  }

  return message
    // Remove script content first (more specific)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove all HTML tags
    .replace(/<[^>]*>/g, '')
    // Trim whitespace
    .trim()
    // Limit length to prevent URL issues
    .substring(0, 500);
};

/**
 * Gets service-specific message template
 * @param {string} serviceType - Service category (ac, kulkas, mesin_cuci, elektronik_lain)
 * @param {string} messageType - Message type (consultation, emergency, general)
 * @param {string} customMessage - Optional custom message
 * @returns {string} - Formatted message
 */
export const getServiceMessage = (serviceType = 'general', messageType = 'general', customMessage = '') => {
  try {
    // Use custom message if provided
    if (customMessage && typeof customMessage === 'string') {
      return sanitizeMessage(customMessage);
    }

    // Get template from service type
    const serviceTemplates = messageTemplates[serviceType] || messageTemplates.general;
    const message = serviceTemplates[messageType] || serviceTemplates.general || messageTemplates.general.general;
    
    return sanitizeMessage(message);
  } catch (error) {
    console.warn('Error getting service message:', error);
    return sanitizeMessage(messageTemplates.general.general);
  }
};

/**
 * Validates service type against available services
 * @param {string} serviceType - Service type to validate
 * @returns {boolean} - Whether service type is valid
 */
export const isValidServiceType = (serviceType) => {
  const validTypes = ['ac', 'kulkas', 'mesin_cuci', 'elektronik_lain', 'general'];
  return validTypes.includes(serviceType);
};

/**
 * Generates WhatsApp link with proper formatting and validation
 * @param {Object} options - Configuration options
 * @param {string} options.phoneNumber - Target phone number (optional, uses config default)
 * @param {string} options.message - Message content (optional)
 * @param {string} options.serviceType - Service category for template selection
 * @param {string} options.messageType - Type of message (consultation, emergency, general)
 * @param {string} options.source - Source of the interaction (hero, service, contact, emergency)
 * @param {string} options.customMessage - Custom message override
 * @returns {string} - Formatted WhatsApp URL
 */
export const generateWhatsAppLink = (options = {}) => {
  try {
    const {
      phoneNumber = config.whatsappNumber,
      serviceType = 'general',
      messageType = 'general',
      source = 'general',
      customMessage = '',
      message = ''
    } = options;

    // Validate and sanitize phone number
    const cleanPhoneNumber = sanitizePhoneNumber(phoneNumber);
    
    // Validate service type
    if (!isValidServiceType(serviceType)) {
      console.warn(`Invalid service type: ${serviceType}. Using general.`);
    }

    // Get appropriate message
    let finalMessage = '';
    if (message) {
      finalMessage = sanitizeMessage(message);
    } else if (customMessage) {
      finalMessage = sanitizeMessage(customMessage);
    } else {
      finalMessage = getServiceMessage(serviceType, messageType, customMessage);
    }

    // Add source context if needed
    if (source === 'emergency') {
      finalMessage = `DARURAT - ${finalMessage}`;
    }

    // URL encode the message
    const encodedMessage = encodeURIComponent(finalMessage);
    
    // Generate the WhatsApp URL
    const whatsappUrl = `${config.whatsappBaseUrl}${cleanPhoneNumber}?text=${encodedMessage}`;
    
    return whatsappUrl;

  } catch (error) {
    console.error('WhatsApp link generation error:', error);
    
    // Fallback to basic WhatsApp link
    try {
      const fallbackNumber = sanitizePhoneNumber(config.whatsappNumber);
      return `${config.whatsappBaseUrl}${fallbackNumber}`;
    } catch (fallbackError) {
      console.error('Fallback WhatsApp link generation failed:', fallbackError);
      return `${config.whatsappBaseUrl}6281234567890`; // Ultimate fallback
    }
  }
};

/**
 * Convenience function for generating consultation links
 * @param {string} serviceType - Service category
 * @param {string} customMessage - Optional custom message
 * @returns {string} - WhatsApp consultation URL
 */
export const generateConsultationLink = (serviceType = 'general', customMessage = '') => {
  return generateWhatsAppLink({
    serviceType,
    messageType: 'consultation',
    source: 'consultation',
    customMessage
  });
};

/**
 * Convenience function for generating emergency service links
 * @param {string} serviceType - Service category (ac or kulkas only)
 * @param {string} customMessage - Optional custom message
 * @returns {string} - WhatsApp emergency URL
 */
export const generateEmergencyLink = (serviceType = 'ac', customMessage = '') => {
  // Only AC and kulkas have emergency services
  if (!['ac', 'kulkas'].includes(serviceType)) {
    console.warn(`Emergency service not available for ${serviceType}. Using AC.`);
    serviceType = 'ac';
  }

  return generateWhatsAppLink({
    serviceType,
    messageType: 'emergency',
    source: 'emergency',
    customMessage
  });
};

/**
 * Convenience function for generating general contact links
 * @param {string} customMessage - Optional custom message
 * @returns {string} - WhatsApp general contact URL
 */
export const generateContactLink = (customMessage = '') => {
  return generateWhatsAppLink({
    serviceType: 'general',
    messageType: 'general',
    source: 'contact',
    customMessage
  });
};

/**
 * Gets service-specific consultation message for a service ID
 * @param {string} serviceId - Service ID from services data
 * @returns {string} - Service consultation message
 */
export const getServiceConsultationMessage = (serviceId) => {
  try {
    const service = services.find(s => s.id === serviceId);
    if (service && service.consultationMessage) {
      return sanitizeMessage(service.consultationMessage);
    }
    
    // Fallback to category-based message
    if (service && service.category) {
      return getServiceMessage(service.category, 'consultation');
    }
    
    return getServiceMessage('general', 'consultation');
  } catch (error) {
    console.warn('Error getting service consultation message:', error);
    return getServiceMessage('general', 'consultation');
  }
};

// Export default function for backward compatibility
export default generateWhatsAppLink;