// Services data for BJT - AC, Kulkas, Washing Machine, and other electronics
export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  category: 'ac' | 'kulkas' | 'mesin_cuci' | 'elektronik_lain';
  hasConsultation: boolean;
  isEmergencyService: boolean;
  estimatedDuration: string;
  consultationMessage?: string;
  serviceFeatures: string[];
  warranty: string;
  priceRange?: string;
}

export const services: ServiceItem[] = [
  {
    id: 'servis-ac',
    name: 'Servis AC',
    description: 'Layanan servis dan perbaikan AC semua merk dengan teknisi berpengalaman. Meliputi pembersihan, perbaikan kompresor, penggantian freon, dan perawatan rutin.',
    category: 'ac',
    hasConsultation: true,
    isEmergencyService: true,
    estimatedDuration: '1-3 jam',
    consultationMessage: 'Saya ingin konsultasi servis AC. AC saya mengalami masalah dan butuh penanganan teknisi BJT.',
    serviceFeatures: [
      'Teknisi bersertifikat',
      'Garansi 30 hari',
      'Suku cadang original',
      'Layanan panggilan',
      'Pembersihan menyeluruh',
      'Pengecekan freon',
      'Servis darurat 24/7'
    ],
    warranty: 'Garansi 30 hari untuk servis dan suku cadang',
    priceRange: 'Mulai dari Rp 150.000'
  },
  
  {
    id: 'perbaikan-kulkas',
    name: 'Perbaikan Kulkas',
    description: 'Servis kulkas dan freezer semua merk. Menangani masalah tidak dingin, bocor, kompresor rusak, thermostat bermasalah, dan perawatan berkala.',
    category: 'kulkas',
    hasConsultation: true,
    isEmergencyService: true,
    estimatedDuration: '1-4 jam',
    consultationMessage: 'Saya butuh servis kulkas. Kulkas saya bermasalah dan perlu ditangani teknisi BJT segera.',
    serviceFeatures: [
      'Perbaikan kompresor',
      'Penggantian thermostat',
      'Perbaikan sistem pendingin',
      'Pembersihan evaporator',
      'Garansi 30 hari',
      'Teknisi berpengalaman',
      'Layanan darurat'
    ],
    warranty: 'Garansi 30 hari untuk perbaikan dan komponen',
    priceRange: 'Mulai dari Rp 200.000'
  },
  
  {
    id: 'servis-mesin-cuci',
    name: 'Servis Mesin Cuci',
    description: 'Layanan perbaikan mesin cuci semua tipe (top loading, front loading, semi otomatis). Menangani masalah tidak berputar, bocor, tidak menguras, dan kerusakan elektronik.',
    category: 'mesin_cuci',
    hasConsultation: true,
    isEmergencyService: false,
    estimatedDuration: '1-2 jam',
    consultationMessage: 'Saya ingin servis mesin cuci. Mesin cuci saya mengalami kerusakan dan butuh perbaikan dari teknisi BJT.',
    serviceFeatures: [
      'Perbaikan motor penggerak',
      'Penggantian belt',
      'Perbaikan sistem drainase',
      'Pembersihan filter',
      'Kalibrasi elektronik',
      'Garansi 30 hari',
      'Teknisi terlatih'
    ],
    warranty: 'Garansi 30 hari untuk servis dan spare part',
    priceRange: 'Mulai dari Rp 175.000'
  },
  
  {
    id: 'elektronik-lainnya',
    name: 'Elektronik Lainnya',
    description: 'Servis berbagai peralatan elektronik rumah tangga seperti microwave, rice cooker, blender, kipas angin, setrika, dan peralatan elektronik lainnya.',
    category: 'elektronik_lain',
    hasConsultation: true,
    isEmergencyService: false,
    estimatedDuration: '30 menit - 2 jam',
    consultationMessage: 'Saya ingin konsultasi servis peralatan elektronik rumah tangga. Mohon bantuan teknisi BJT.',
    serviceFeatures: [
      'Servis semua merk',
      'Diagnosis gratis',
      'Suku cadang berkualitas',
      'Teknisi berpengalaman',
      'Garansi 30 hari',
      'Harga kompetitif',
      'Layanan panggilan'
    ],
    warranty: 'Garansi 30 hari sesuai jenis kerusakan',
    priceRange: 'Mulai dari Rp 75.000'
  }
];

export const emergencyServices: ServiceItem[] = services.filter(service => service.isEmergencyService);

export const serviceCategories = {
  ac: 'Air Conditioner',
  kulkas: 'Kulkas & Freezer', 
  mesin_cuci: 'Mesin Cuci',
  elektronik_lain: 'Elektronik Lainnya'
};

export const serviceHighlights = [
  'Teknisi Bersertifikat & Berpengalaman',
  'Garansi 30 Hari untuk Semua Servis',
  'Suku Cadang Original & Berkualitas',
  'Layanan Panggilan ke Rumah',
  'Harga Transparan & Kompetitif',
  'Servis Darurat 24/7 untuk AC & Kulkas',
  'Melayani Wilayah Jabodetabek',
  'Konsultasi Gratis via WhatsApp'
];