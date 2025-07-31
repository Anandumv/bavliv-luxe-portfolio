# PROJECT INDEX - BAVLIV LUXE PORTFOLIO

## 📋 Quick Reference Index

### 🏗️ Core Application Files

| File | Purpose | Location |
|------|---------|----------|
| `app/page.tsx` | Main portfolio page with all sections | `app/page.tsx` |
| `app/layout.tsx` | Root layout wrapper | `app/layout.tsx` |
| `app/globals.css` | Global CSS styles | `app/globals.css` |

### 🧩 UI Components Library

#### Form Components
| Component | Purpose | File |
|-----------|---------|------|
| `Button` | Primary action buttons | `components/ui/button.tsx` |
| `Input` | Text input fields | `components/ui/input.tsx` |
| `Textarea` | Multi-line text input | `components/ui/textarea.tsx` |
| `Label` | Form field labels | `components/ui/label.tsx` |
| `Select` | Dropdown selection | `components/ui/select.tsx` |
| `Checkbox` | Checkbox inputs | `components/ui/checkbox.tsx` |
| `RadioGroup` | Radio button groups | `components/ui/radio-group.tsx` |
| `Switch` | Toggle switches | `components/ui/switch.tsx` |
| `Slider` | Range sliders | `components/ui/slider.tsx` |
| `InputOTP` | One-time password input | `components/ui/input-otp.tsx` |

#### Layout Components
| Component | Purpose | File |
|-----------|---------|------|
| `Card` | Content containers | `components/ui/card.tsx` |
| `Separator` | Visual dividers | `components/ui/separator.tsx` |
| `AspectRatio` | Responsive aspect ratios | `components/ui/aspect-ratio.tsx` |
| `ScrollArea` | Custom scrollable areas | `components/ui/scroll-area.tsx` |
| `Resizable` | Resizable panels | `components/ui/resizable.tsx` |

#### Navigation Components
| Component | Purpose | File |
|-----------|---------|------|
| `NavigationMenu` | Main navigation | `components/ui/navigation-menu.tsx` |
| `Breadcrumb` | Breadcrumb navigation | `components/ui/breadcrumb.tsx` |
| `Menubar` | Menu bars | `components/ui/menubar.tsx` |
| `Sidebar` | Side navigation | `components/ui/sidebar.tsx` |
| `Tabs` | Tabbed interfaces | `components/ui/tabs.tsx` |

#### Interactive Components
| Component | Purpose | File |
|-----------|---------|------|
| `Dialog` | Modal dialogs | `components/ui/dialog.tsx` |
| `AlertDialog` | Confirmation dialogs | `components/ui/alert-dialog.tsx` |
| `Popover` | Floating content | `components/ui/popover.tsx` |
| `Tooltip` | Hover tooltips | `components/ui/tooltip.tsx` |
| `HoverCard` | Rich hover cards | `components/ui/hover-card.tsx` |
| `DropdownMenu` | Dropdown menus | `components/ui/dropdown-menu.tsx` |
| `ContextMenu` | Right-click menus | `components/ui/context-menu.tsx` |
| `Command` | Command palette | `components/ui/command.tsx` |
| `Sheet` | Slide-out panels | `components/ui/sheet.tsx` |
| `Drawer` | Drawer components | `components/ui/drawer.tsx` |

#### Data Display Components
| Component | Purpose | File |
|-----------|---------|------|
| `Table` | Data tables | `components/ui/table.tsx` |
| `Badge` | Status badges | `components/ui/badge.tsx` |
| `Avatar` | User avatars | `components/ui/avatar.tsx` |
| `Progress` | Progress indicators | `components/ui/progress.tsx` |
| `Skeleton` | Loading skeletons | `components/ui/skeleton.tsx` |
| `Calendar` | Date picker | `components/ui/calendar.tsx` |
| `Chart` | Data visualization | `components/ui/chart.tsx` |

#### Feedback Components
| Component | Purpose | File |
|-----------|---------|------|
| `Alert` | Alert messages | `components/ui/alert.tsx` |
| `Toast` | Toast notifications | `components/ui/toast.tsx` |
| `Toaster` | Toast container | `components/ui/toaster.tsx` |
| `Sonner` | Toast provider | `components/ui/sonner.tsx` |

#### Media Components
| Component | Purpose | File |
|-----------|---------|------|
| `Carousel` | Image carousels | `components/ui/carousel.tsx` |
| `AspectRatio` | Media aspect ratios | `components/ui/aspect-ratio.tsx` |

#### Utility Components
| Component | Purpose | File |
|-----------|---------|------|
| `Accordion` | Collapsible content | `components/ui/accordion.tsx` |
| `Collapsible` | Collapsible sections | `components/ui/collapsible.tsx` |
| `Toggle` | Toggle buttons | `components/ui/toggle.tsx` |
| `ToggleGroup` | Toggle button groups | `components/ui/toggle-group.tsx` |
| `Pagination` | Page navigation | `components/ui/pagination.tsx` |

### 🎣 Custom Hooks

| Hook | Purpose | File |
|------|---------|------|
| `useMobile` | Mobile device detection | `hooks/use-mobile.tsx` |
| `useToast` | Toast notification hook | `hooks/use-toast.ts` |

### 🛠️ Utility Files

| File | Purpose | Location |
|------|---------|----------|
| `utils.ts` | Utility functions | `lib/utils.ts` |
| `components.json` | shadcn/ui configuration | `components.json` |
| `tailwind.config.ts` | Tailwind CSS configuration | `tailwind.config.ts` |
| `next.config.mjs` | Next.js configuration | `next.config.mjs` |
| `tsconfig.json` | TypeScript configuration | `tsconfig.json` |
| `postcss.config.mjs` | PostCSS configuration | `postcss.config.mjs` |

### 📁 Static Assets

| Asset | Purpose | Location |
|-------|---------|----------|
| `founders.jpg` | Founders photo | `public/images/founders.jpg` |
| `placeholder-logo.png` | Placeholder logo | `public/placeholder-logo.png` |
| `placeholder-logo.svg` | SVG placeholder logo | `public/placeholder-logo.svg` |
| `placeholder-user.jpg` | User placeholder | `public/placeholder-user.jpg` |
| `placeholder.jpg` | General placeholder | `public/placeholder.jpg` |
| `placeholder.svg` | SVG placeholder | `public/placeholder.svg` |

### 🎨 Style Files

| File | Purpose | Location |
|------|---------|----------|
| `globals.css` | Global styles | `app/globals.css` |
| `globals.css` | Additional styles | `styles/globals.css` |

## 📄 Page Sections Index

### Main Portfolio Page (`app/page.tsx`)

| Section | Purpose | Components Used |
|---------|---------|-----------------|
| **Navigation** | Fixed top navigation | Custom nav with Links |
| **Hero Section** | Company introduction | Image, Button, Card |
| **Our Journey** | Company story | Custom section |
| **Company Leadership** | Founders profiles | Card, CardContent, Image |
| **Legal Recognition** | Business details | Card, Badge |
| **Services** | Service offerings | Card, CardContent, Icons |
| **Contact** | Contact information | Card, Icons |
| **Footer** | Copyright info | Custom footer |

## 🔧 Configuration Files

### Package Management
- `package.json` - Dependencies and scripts
- `pnpm-lock.yaml` - Lock file for pnpm

### Build Configuration
- `next.config.mjs` - Next.js settings
- `tailwind.config.ts` - Tailwind CSS settings
- `postcss.config.mjs` - PostCSS settings
- `tsconfig.json` - TypeScript settings

### Component Configuration
- `components.json` - shadcn/ui component settings

## 🚀 Scripts Reference

| Script | Command | Purpose |
|--------|---------|---------|
| Development | `pnpm dev` | Start development server |
| Build | `pnpm build` | Build for production |
| Start | `pnpm start` | Start production server |
| Lint | `pnpm lint` | Run ESLint |

## 📦 Dependencies Summary

### Core Dependencies (40+ packages)
- **Next.js 15.2.4** - React framework
- **React 19** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 3.4.17** - Styling framework

### UI Component Libraries
- **Radix UI** - 25+ accessible components
- **Lucide React** - Icon library
- **class-variance-authority** - Component variants
- **clsx** - Conditional classes
- **tailwind-merge** - Class merging

### Form & Validation
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **@hookform/resolvers** - Validation resolvers

### Additional Libraries
- **date-fns** - Date utilities
- **cmdk** - Command palette
- **embla-carousel-react** - Carousel
- **recharts** - Charts
- **sonner** - Toast notifications
- **vaul** - Drawer component
- **next-themes** - Theme switching

## 🎯 Component Usage Patterns

### Common Patterns
1. **Card Layouts** - Used for content containers
2. **Icon Integration** - Lucide React icons throughout
3. **Responsive Design** - Mobile-first approach
4. **Accessibility** - ARIA labels and keyboard navigation
5. **Theme Support** - Dark/light mode ready

### Styling Patterns
- **Tailwind CSS** - Utility-first styling
- **Component Variants** - Using class-variance-authority
- **Responsive Breakpoints** - Mobile, tablet, desktop
- **Color Palette** - Custom brand colors

## 🔍 Quick Search Reference

### Find Components
- UI components: `components/ui/`
- Custom hooks: `hooks/`
- Utilities: `lib/`
- Styles: `app/globals.css`, `styles/globals.css`

### Find Configuration
- Next.js: `next.config.mjs`
- Tailwind: `tailwind.config.ts`
- TypeScript: `tsconfig.json`
- Components: `components.json`

### Find Assets
- Images: `public/images/`
- Placeholders: `public/`

---

*This index provides a comprehensive overview of all files, components, and their purposes in the BAVLIV LUXE portfolio project.* 