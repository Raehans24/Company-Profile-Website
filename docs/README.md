# BJT Company Website

## Overview

Professional company website for **Berkah Jaya Teknik (BJT)**, a home electronics service company specializing in AC, kulkas (refrigerators), washing machines, and other electronic appliance repairs.

## Features

- Modern React application with TypeScript
- Tailwind CSS for responsive design
- BJT brand colors and styling
- WhatsApp integration for customer service
- Video hero section with fallback support
- Mobile-first responsive design
- Local Storage for user preferences

## Project Structure

```
src/
├── assets/          # Static files (images, videos, icons)
├── components/      # Reusable UI components
├── sections/        # Large page sections
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── utils/           # Helper functions
├── data/            # Static data and configuration
└── styles/          # Additional styling
config/
├── .eslintrc.cjs    # ESLint configuration
├── postcss.config.js # PostCSS configuration
├── tailwind.config.js # Tailwind CSS configuration
├── tsconfig.json    # TypeScript configuration
├── tsconfig.node.json # TypeScript Node configuration
└── vite.config.ts   # Vite build configuration
docs/
└── README.md        # Project documentation
```

## Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Configuration

All configuration files are organized in the `config/` folder:

- **Vite**: `config/vite.config.ts` - Build tool configuration
- **Tailwind**: `config/tailwind.config.js` - CSS framework configuration  
- **TypeScript**: `config/tsconfig.json` - TypeScript compiler configuration
- **ESLint**: `config/.eslintrc.cjs` - Code linting rules
- **PostCSS**: `config/postcss.config.js` - CSS processing configuration

### BJT Brand Colors

- Primary Blue: `#1E40AF` (bjt-primary)
- Secondary Yellow: `#FCD34D` (bjt-secondary) 
- Accent Blue: `#3B82F6` (bjt-accent)

### WhatsApp Integration

Configure WhatsApp number and messages in `src/data/config.ts`:

```typescript
export const config = {
  whatsappNumber: '6281234567890', // Replace with actual number
  defaultMessages: {
    general: 'Halo, saya ingin konsultasi dengan BJT...',
    // ... other messages
  }
}
```

## Deployment

This is a static React application that can be deployed to:

- Netlify
- Vercel  
- GitHub Pages
- Any static hosting service

Build the project with `npm run build` and deploy the `dist/` folder.

## Services Covered

- **Servis AC**: Air conditioner repair and maintenance
- **Perbaikan Kulkas**: Refrigerator and freezer repair
- **Servis Mesin Cuci**: Washing machine repair
- **Elektronik Lainnya**: Other household electronics

## Contact

- WhatsApp: +6281234567890 (Replace with actual number)
- Email: info@berkahjayateknik.com
- Service Area: Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi)