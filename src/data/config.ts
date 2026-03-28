// Configuration file for BJT Company Website
export interface AppConfig {
  whatsappBaseUrl: string;
  whatsappNumber: string;
  defaultMessages: {
    general: string;
    consultation: string;
    serviceInquiry: string;
    emergency: string;
  };
  videoSettings: {
    autoplay: boolean;
    muted: boolean;
    loop: boolean;
    fallbackImage: string;
  };
  performance: {
    lazyLoadImages: boolean;
    optimizeVideos: boolean;
  };
  businessInfo: {
    operatingHours: string;
    serviceArea: string[];
    emergencyService: boolean;
  };
}

export const config: AppConfig = {
  whatsappBaseUrl: 'https://wa.me/',
  whatsappNumber: '6281234567890', // Replace with actual BJT WhatsApp number
  
  defaultMessages: {
    general: 'Halo, saya ingin konsultasi dengan BJT mengenai servis elektronik',
    consultation: 'Saya ingin konsultasi servis elektronik dengan teknisi BJT',
    serviceInquiry: 'Saya butuh servis untuk peralatan elektronik rumah tangga',
    emergency: 'Saya butuh servis darurat untuk peralatan elektronik yang rusak'
  },
  
  videoSettings: {
    autoplay: true,
    muted: true,
    loop: true,
    fallbackImage: '/src/assets/images/bjt-technicians-working.jpg'
  },
  
  performance: {
    lazyLoadImages: true,
    optimizeVideos: true
  },
  
  businessInfo: {
    operatingHours: 'Senin-Sabtu 08:00-17:00, Minggu 09:00-15:00',
    serviceArea: [
      'Jakarta Pusat',
      'Jakarta Selatan', 
      'Jakarta Timur',
      'Jakarta Barat',
      'Jakarta Utara',
      'Bogor',
      'Depok',
      'Tangerang',
      'Bekasi'
    ],
    emergencyService: true
  }
};