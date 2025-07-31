# BAVLIV LUXE PORTFOLIO

A modern, responsive portfolio website for **BAVLIV LUXE PRIVATE LIMITED** - a premium fashion solutions and bespoke styling services company.

## 🏢 About the Company

**BAVLIV LUXE PRIVATE LIMITED** is a luxury fashion company founded by **Sreenath Mikhael** and **Hiba Bava**, specializing in:

- Custom Wedding Tuxedos
- Personal Wardrobe Consulting
- Made-to-measure Garments
- Seasonal Wardrobe Curation

## 🚀 Project Overview

This is a Next.js 15 application built with TypeScript, featuring a modern UI using:
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components
- **Lucide React** - Icons
- **Framer Motion** - Animations (ready for implementation)

## 📁 Project Structure

```
bavliv-luxe-portfolio/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page (main portfolio)
├── components/                   # Reusable components
│   ├── theme-provider.tsx       # Theme context provider
│   └── ui/                      # UI component library
│       ├── accordion.tsx        # Accordion component
│       ├── alert-dialog.tsx     # Alert dialog component
│       ├── button.tsx           # Button component
│       ├── card.tsx             # Card component
│       ├── dialog.tsx           # Dialog component
│       ├── dropdown-menu.tsx    # Dropdown menu component
│       ├── form.tsx             # Form components
│       ├── input.tsx            # Input component
│       ├── label.tsx            # Label component
│       ├── select.tsx           # Select component
│       ├── separator.tsx        # Separator component
│       ├── tabs.tsx             # Tabs component
│       ├── textarea.tsx         # Textarea component
│       ├── toast.tsx            # Toast notifications
│       └── ...                  # 40+ other UI components
├── hooks/                        # Custom React hooks
│   ├── use-mobile.tsx           # Mobile detection hook
│   └── use-toast.ts             # Toast hook
├── lib/                         # Utility libraries
│   └── utils.ts                 # Utility functions
├── public/                      # Static assets
│   └── images/                  # Image assets
│       └── founders.jpg         # Founders photo
├── styles/                      # Additional styles
│   └── globals.css              # Global CSS
├── components.json              # shadcn/ui configuration
├── next.config.mjs              # Next.js configuration
├── package.json                 # Dependencies and scripts
├── tailwind.config.ts           # Tailwind CSS configuration
└── tsconfig.json                # TypeScript configuration
```

## 🛠️ Technology Stack

### Core Framework
- **Next.js 15.2.4** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5** - Type safety

### Styling & UI
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **class-variance-authority** - Component variant management
- **clsx** - Conditional className utility
- **tailwind-merge** - Tailwind class merging utility

### Icons & Graphics
- **Lucide React** - Beautiful & consistent icon toolkit

### Forms & Validation
- **React Hook Form** - Performant forms
- **Zod** - TypeScript-first schema validation
- **@hookform/resolvers** - Form validation resolvers

### Additional Libraries
- **date-fns** - Date utility library
- **cmdk** - Command palette component
- **embla-carousel-react** - Carousel component
- **recharts** - Chart library
- **sonner** - Toast notifications
- **vaul** - Drawer component
- **next-themes** - Theme switching

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bavliv-luxe-portfolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 📱 Features

### 🎨 Design System
- **Modern UI** - Clean, professional design
- **Responsive** - Mobile-first approach
- **Accessible** - WCAG compliant components
- **Dark/Light Mode** - Theme switching capability

### 📄 Page Sections
1. **Hero Section** - Company introduction with founders
2. **Our Journey** - Company story and mission
3. **Company Leadership** - Founders profiles
4. **Legal Recognition** - Business registration details
5. **Services** - Offered services showcase
6. **Contact** - Contact information and business details

### 🏢 Company Information
- **Company Name**: BAVLIV LUXE PRIVATE LIMITED
- **GSTIN**: 32AANCB3472F1ZT
- **Udyam Registration**: UDYAM-KL-02-0122379
- **PAN**: AANCB3472F
- **Incorporation Date**: 10/03/2025

### 📞 Contact Details
- **Studio**: Tower 2, Nanma One, Silversand Island, Vyttila, Kochi – 682019
- **Phone**: +91 8129749065, +91 8075516338
- **Email**: sreenathmikhael@gmail.com, info@bavlivluxe.com, bavlivluxe@gmail.com

## 🎯 Key Components

### Navigation
- Fixed navigation bar with smooth scrolling
- Mobile-responsive menu
- Brand identity display

### Hero Section
- Founders' photo showcase
- Company branding
- Call-to-action buttons

### Services Grid
- Four main service categories
- Icon-based visual representation
- Hover effects and animations

### Contact Section
- Complete business information
- Banking details
- Multiple contact methods

## 🔧 Configuration

### Tailwind CSS
The project uses a custom Tailwind configuration with:
- Custom color palette
- Responsive breakpoints
- Animation utilities
- Component-specific styles

### Next.js Configuration
- App Router enabled
- Image optimization
- TypeScript strict mode
- ESLint configuration

## 📦 Dependencies

### Production Dependencies (40+ packages)
- **UI Components**: 25+ Radix UI components
- **Styling**: Tailwind CSS, class-variance-authority
- **Forms**: React Hook Form, Zod validation
- **Icons**: Lucide React
- **Utilities**: date-fns, clsx, tailwind-merge

### Development Dependencies
- **TypeScript** - Type checking
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## 🚀 Deployment

### Build for Production
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

### Deployment Platforms
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**

## 📈 Performance

- **Lighthouse Score**: Optimized for performance
- **SEO**: Meta tags and structured data ready
- **Accessibility**: WCAG 2.1 compliant
- **Mobile**: Responsive design optimized

## 🔮 Future Enhancements

- [ ] Blog/News section
- [ ] Portfolio gallery
- [ ] Online booking system
- [ ] E-commerce integration
- [ ] Multi-language support
- [ ] Advanced animations
- [ ] CMS integration

## 📄 License

This project is private and proprietary to BAVLIV LUXE PRIVATE LIMITED.

## 👥 Team

- **Sreenath Mikhael** - Co-founder & Creative Director
- **Hiba Bava** - Co-founder & Creative Director

---

*"Where what you wear, becomes who you are."* - BAVLIV LUXE 