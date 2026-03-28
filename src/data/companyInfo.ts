// Company information for Berkah Jaya Teknik (BJT)
export interface CompanyInfo {
  name: string;
  shortName: string;
  logo: string;
  profile: string;
  vision: string;
  mission: string;
  backgroundInfo: string;
  serviceArea: string;
  branding: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    neutralColor: string;
    textColor: string;
    fontFamily: string;
  };
}

export interface ContactInfo {
  whatsappNumber: string;
  email: string;
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export const companyInfo: CompanyInfo = {
  name: 'Berkah Jaya Teknik',
  shortName: 'BJT',
  logo: '/src/assets/images/bjt-logo.png',
  
  profile: `Berkah Jaya Teknik (BJT) adalah perusahaan jasa servis elektronik rumah tangga yang telah berpengalaman lebih dari 10 tahun dalam bidang perbaikan dan perawatan peralatan elektronik. Kami mengkhususkan diri dalam servis AC, kulkas, mesin cuci, dan berbagai peralatan elektronik rumah tangga lainnya dengan teknisi bersertifikat dan berpengalaman.`,
  
  vision: `Menjadi penyedia jasa servis elektronik rumah tangga terdepan dan terpercaya di Indonesia, yang memberikan solusi terbaik untuk kebutuhan perawatan dan perbaikan peralatan elektronik dengan standar kualitas internasional.`,
  
  mission: `Memberikan layanan servis elektronik berkualitas tinggi dengan teknisi profesional, menggunakan suku cadang original, memberikan garansi yang memuaskan, dan membangun kepercayaan pelanggan melalui pelayanan yang ramah, cepat, dan terpercaya.`,
  
  backgroundInfo: `Didirikan pada tahun 2013, BJT telah melayani ribuan pelanggan di wilayah Jabodetabek dengan tingkat kepuasan pelanggan mencapai 98%. Tim teknisi kami terdiri dari profesional bersertifikat yang terus mengikuti perkembangan teknologi terbaru dalam bidang elektronik rumah tangga. Kami berkomitmen untuk memberikan layanan terbaik dengan harga yang kompetitif dan garansi yang memuaskan.`,
  
  serviceArea: 'Melayani wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi (Jabodetabek)',
  
  branding: {
    primaryColor: '#1E40AF',    // Blue from BJT logo - professional and trustworthy
    secondaryColor: '#FCD34D',  // Yellow from lightning bolt - energy and speed
    accentColor: '#3B82F6',     // Lighter blue for highlights
    neutralColor: '#F8FAFC',    // Light gray for backgrounds
    textColor: '#1F2937',       // Dark gray for readability
    fontFamily: 'Inter, Poppins, sans-serif'
  }
};

export const contactInfo: ContactInfo = {
  whatsappNumber: '+6281234567890', // Replace with actual BJT WhatsApp number
  email: 'info@berkahjayateknik.com',
  
  address: {
    street: 'Jl. Raya Elektronik No. 123, Kelurahan Teknik',
    city: 'Jakarta Selatan',
    postalCode: '12345',
    country: 'Indonesia'
  },
  
  socialMedia: {
    facebook: 'https://facebook.com/berkahjayateknik',
    instagram: 'https://instagram.com/bjt_servis',
    linkedin: 'https://linkedin.com/company/berkah-jaya-teknik'
  }
};