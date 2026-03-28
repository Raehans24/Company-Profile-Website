/**
 * Hero Section Component for BJT Company Website
 * Features video background with autoplay, fallback image, and overlay for text readability
 */

import React, { useState, useEffect, useRef } from 'react';
import CTAButton from '../components/CTAButton';
import { config } from '../data/config';

interface HeroSectionProps {
  videoSrc?: string;
  fallbackImageSrc?: string;
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaVariant?: 'primary' | 'secondary' | 'consultation' | 'emergency' | 'contact';
}

const HeroSection: React.FC<HeroSectionProps> = ({
  videoSrc = '/src/assets/videos/bjt-technicians-service.mp4',
  fallbackImageSrc = config.videoSettings.fallbackImage,
  headline = 'Servis Elektronik Terpercaya - Berkah Jaya Teknik',
  subheadline = 'Spesialis AC, Kulkas, Mesin Cuci & Elektronik Rumahan dengan Teknisi Bersertifikat',
  ctaText = 'Hubungi Sekarang untuk Konsultasi Gratis',
  ctaVariant = 'primary'
}) => {
  const [videoError, setVideoError] = useState(false);
  const [videoSupported, setVideoSupported] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Check video support on mount
  useEffect(() => {
    const checkVideoSupport = () => {
      try {
        const video = document.createElement('video');
        const canPlayMP4 = video.canPlayType('video/mp4');
        setVideoSupported(canPlayMP4 !== '');
      } catch (error) {
        console.warn('Video support check failed:', error);
        setVideoSupported(false);
      }
    };

    checkVideoSupport();
  }, []);

  // Handle video load success
  const handleVideoLoad = () => {
    setVideoLoaded(true);
    setVideoError(false);
  };

  // Handle video load error
  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error('Video failed to load:', e);
    setVideoError(true);
    setVideoLoaded(false);
  };

  // Attempt to play video with error handling
  useEffect(() => {
    if (videoRef.current && videoSupported && !videoError) {
      const playVideo = async () => {
        try {
          await videoRef.current?.play();
        } catch (error) {
          console.warn('Video autoplay failed:', error);
          // Autoplay might be blocked by browser, but video is still available
        }
      };
      playVideo();
    }
  }, [videoSupported, videoError]);

  // Determine if we should show video or fallback
  const shouldShowVideo = videoSupported && !videoError && config.videoSettings.autoplay;

  return (
    <section 
      id="home" 
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
      aria-label="Hero section with company introduction"
    >
      {/* Video Background or Fallback Image */}
      <div className="absolute inset-0 w-full h-full">
        {shouldShowVideo ? (
          <video
            ref={videoRef}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              videoLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            autoPlay
            muted
            loop
            playsInline
            onLoadedData={handleVideoLoad}
            onError={handleVideoError}
            aria-hidden="true"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <img
            src={fallbackImageSrc}
            alt="BJT technicians servicing electronics"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
        )}

        {/* Show fallback image while video is loading */}
        {shouldShowVideo && !videoLoaded && (
          <img
            src={fallbackImageSrc}
            alt="BJT technicians servicing electronics"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Dark Overlay for Text Readability */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"
        aria-hidden="true"
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
          {headline}
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/95 mb-8 max-w-4xl mx-auto drop-shadow-md">
          {subheadline}
        </p>

        {/* CTA Button */}
        <div className="flex justify-center">
          <CTAButton
            variant={ctaVariant}
            size="xl"
            text={ctaText}
            serviceType="general"
            className="shadow-2xl"
            aria-label={`${ctaText} - Contact BJT via WhatsApp`}
          />
        </div>

        {/* Service Highlights */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-white/90">
          <div className="flex items-center gap-2">
            <svg 
              className="w-6 h-6 text-bjt-secondary" 
              fill="currentColor" 
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm sm:text-base font-medium">Garansi 30 Hari</span>
          </div>
          <div className="flex items-center gap-2">
            <svg 
              className="w-6 h-6 text-bjt-secondary" 
              fill="currentColor" 
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm sm:text-base font-medium">Teknisi Bersertifikat</span>
          </div>
          <div className="flex items-center gap-2">
            <svg 
              className="w-6 h-6 text-bjt-secondary" 
              fill="currentColor" 
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm sm:text-base font-medium">Layanan Cepat & Terpercaya</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-white/80 animate-bounce">
          <span className="text-sm font-medium">Scroll untuk info lebih lanjut</span>
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
