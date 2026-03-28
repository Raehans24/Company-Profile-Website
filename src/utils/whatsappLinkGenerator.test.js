/**
 * Simple unit tests for WhatsApp Link Generation
 * Basic functionality verification
 */

import { describe, test, expect } from 'vitest';
import { 
  generateWhatsAppLink, 
  sanitizePhoneNumber, 
  sanitizeMessage,
  getServiceMessage,
  isValidServiceType
} from './whatsappLinkGenerator.js';

describe('WhatsApp Link Generation - Unit Tests', () => {
  
  test('generates basic WhatsApp link', () => {
    const link = generateWhatsAppLink({
      phoneNumber: '6281234567890',
      message: 'Hello test'
    });
    
    expect(link).toMatch(/^https:\/\/wa\.me\/\d+/);
    expect(link).toContain('text=');
  });

  test('sanitizes phone number correctly', () => {
    const sanitized = sanitizePhoneNumber('081234567890');
    expect(sanitized).toBe('6281234567890');
  });

  test('sanitizes message content', () => {
    const sanitized = sanitizeMessage('<script>alert("test")</script>Hello');
    expect(sanitized).toBe('Hello');
    expect(sanitized).not.toMatch(/<script/);
  });

  test('validates service types', () => {
    expect(isValidServiceType('ac')).toBe(true);
    expect(isValidServiceType('invalid')).toBe(false);
  });

  test('gets service messages', () => {
    const message = getServiceMessage('ac', 'consultation');
    expect(typeof message).toBe('string');
    expect(message.length).toBeGreaterThan(0);
  });
});