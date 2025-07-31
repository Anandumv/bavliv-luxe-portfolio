# 🚀 Quick Setup Guide - BAVLIV LUXE PORTFOLIO

## ⚡ Quick Start (5 minutes)

### 1. Prerequisites
```bash
# Ensure you have Node.js 18+ installed
node --version

# Install pnpm (recommended) or use npm
npm install -g pnpm
```

### 2. Clone & Install
```bash
# Clone the repository
git clone <repository-url>
cd bavliv-luxe-portfolio

# Install dependencies
pnpm install
```

### 3. Run Development Server
```bash
pnpm dev
```

### 4. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Development Workflow

### Available Commands
```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

### File Structure Overview
```
bavliv-luxe-portfolio/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Main portfolio page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/ui/          # 40+ UI components
├── public/images/          # Static assets
└── lib/utils.ts           # Utility functions
```

## 🎨 Key Components to Know

### Most Used Components
- `Button` - `components/ui/button.tsx`
- `Card` - `components/ui/card.tsx`
- `Badge` - `components/ui/badge.tsx`
- `Input` - `components/ui/input.tsx`

### Icons
- All icons from `lucide-react`
- Import: `import { Mail, Phone } from "lucide-react"`

### Styling
- Tailwind CSS classes
- Custom utilities in `lib/utils.ts`
- Global styles in `app/globals.css`

## 📱 Responsive Design

### Breakpoints
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

### Common Patterns
```tsx
// Responsive grid
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

// Responsive text
<h1 className="text-2xl md:text-4xl lg:text-5xl">

// Responsive spacing
<div className="p-4 md:p-8 lg:p-12">
```

## 🔧 Configuration Files

### Key Configurations
- `tailwind.config.ts` - Tailwind CSS settings
- `next.config.mjs` - Next.js settings
- `tsconfig.json` - TypeScript settings
- `components.json` - shadcn/ui settings

## 📦 Adding New Components

### Using shadcn/ui
```bash
# Add a new component
pnpm dlx shadcn@latest add [component-name]

# Example
pnpm dlx shadcn@latest add alert
```

### Manual Component Creation
```tsx
// components/ui/my-component.tsx
import { cn } from "@/lib/utils"

interface MyComponentProps {
  className?: string
  children: React.ReactNode
}

export function MyComponent({ className, children }: MyComponentProps) {
  return (
    <div className={cn("base-styles", className)}>
      {children}
    </div>
  )
}
```

## 🎯 Common Patterns

### Card Layout
```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

### Button with Icon
```tsx
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

<Button>
  <Mail className="mr-2 h-4 w-4" />
  Contact Us
</Button>
```

### Responsive Section
```tsx
<section className="py-12 md:py-20">
  <div className="container mx-auto px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
      Section Title
    </h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Content */}
    </div>
  </div>
</section>
```

## 🚀 Deployment

### Build for Production
```bash
pnpm build
pnpm start
```

### Recommended Platforms
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**

## 🔍 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

#### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

#### TypeScript Errors
```bash
# Check TypeScript
pnpm tsc --noEmit
```

## 📚 Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)

### Project Files
- `README.md` - Comprehensive project documentation
- `PROJECT_INDEX.md` - Complete file and component index

## 🎨 Design System

### Colors
- Primary: Gray scale (gray-900, gray-600, etc.)
- Accent: Amber (amber-600, amber-400)
- Background: White, gray-50, gray-900

### Typography
- Headings: Bold, various sizes
- Body: Regular weight, readable line-height
- Font: System fonts (sans-serif)

### Spacing
- Consistent spacing scale
- Responsive padding/margins
- Container max-widths

---

*This setup guide provides everything needed to start developing on the BAVLIV LUXE portfolio project.* 