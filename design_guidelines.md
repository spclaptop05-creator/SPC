# Design Guidelines: PestGuard Pro

## Design Approach: Reference-Based (Service Platform Hybrid)

**Primary References**: Uber (tracking & real-time updates), TaskRabbit (service booking), Airbnb (trust-building)

**Design Philosophy**: Professional service platform that balances utility with trust-building. Clean, modern interface that instills confidence while providing real-time transparency.

**Key Principles**:
- **Trust First**: Professional aesthetics that build credibility for home service access
- **Real-time Clarity**: Live updates and tracking must be immediately comprehensible
- **Role Separation**: Distinct but cohesive experiences for customers vs technicians
- **Mobile-Primary**: Optimized for on-the-go booking and tracking

---

## Core Design Elements

### A. Color Palette

**Primary Colors (Brand)**
- Deep Teal: 180 65% 35% (professional, trustworthy - primary brand)
- Forest Green: 150 45% 40% (nature, pest control association)

**Light Mode**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 220 15% 20%
- Text Secondary: 220 10% 50%
- Border: 220 15% 88%

**Dark Mode**
- Background: 220 20% 8%
- Surface: 220 18% 12%
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 70%
- Border: 220 15% 22%

**Status Colors**
- Success/Completed: 142 76% 36%
- Warning/In Progress: 38 92% 50%
- Error/Urgent: 0 84% 60%
- Info/Scheduled: 217 91% 60%

**Service Type Colors** (subtle accents for pest categories)
- Termites: 35 85% 55%
- Rodents: 280 50% 55%
- Cockroaches: 15 75% 50%
- Bedbugs: 340 70% 50%

### B. Typography

**Font Families**
- Primary: Inter (headings, UI elements)
- Secondary: System-ui (body text, optimal readability)

**Type Scale**
- Hero/Display: text-5xl to text-6xl, font-bold (48-60px)
- H1: text-4xl, font-bold (36px)
- H2: text-3xl, font-semibold (30px)
- H3: text-2xl, font-semibold (24px)
- Body Large: text-lg, font-normal (18px)
- Body: text-base, font-normal (16px)
- Small: text-sm (14px)
- Micro: text-xs (12px)

**Special Uses**
- Real-time Status: text-sm, font-medium, uppercase tracking-wide
- Pricing: text-3xl, font-bold with text-lg for currency
- Timestamps: text-xs, font-medium, tabular-nums

### C. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing (within components): p-2, gap-2
- Standard spacing (between elements): p-4, gap-4, m-6
- Section spacing: py-8, py-12, py-16
- Large sections: py-20, py-24

**Grid System**
- Desktop: max-w-7xl container, grid-cols-12
- Service Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Dashboard Layout: grid-cols-1 lg:grid-cols-4 (sidebar + content)

**Responsive Breakpoints**
- Mobile: base (< 640px)
- Tablet: md: (768px+)
- Desktop: lg: (1024px+)
- Wide: xl: (1280px+)

### D. Component Library

**Navigation**
- Sticky header with backdrop-blur-md for depth
- Customer nav: Logo, Services, Bookings, Profile
- Technician nav: Logo, Jobs, Schedule, Reports
- Mobile: Bottom navigation bar with icons

**Booking Calendar**
- Month view with available slots highlighted in teal
- Selected date: filled teal background
- Today: teal border ring
- Unavailable: opacity-40 with strikethrough

**Live Tracking Map**
- Full-screen map on mobile, 60% width on desktop
- Technician marker: animated pulse ring in teal
- Customer location: static green pin
- Route line: dashed teal stroke
- Status overlay: floating card with glass effect

**Service Cards**
- Rounded-xl borders with hover:shadow-lg transition
- Icon/image left, content right on mobile
- Image top, content below on desktop
- Service type color as subtle left border accent (border-l-4)

**Status Indicators**
- Pills with rounded-full, px-3 py-1
- Icon + text combination
- Color-coded by status (success/warning/info colors)

**Forms & Inputs**
- Rounded-lg borders with focus:ring-2 focus:ring-teal-500
- Dark mode: bg-gray-800 with lighter text
- Floating labels for better UX
- Error states: ring-red-500 with text-red-600 message

**Buttons**
- Primary: bg-teal-600 hover:bg-teal-700, rounded-lg, px-6 py-3
- Secondary: border-2 border-teal-600 text-teal-600 hover:bg-teal-50
- Ghost: text-gray-700 hover:bg-gray-100
- Icon buttons: rounded-full, p-2

**Notifications Toast**
- Top-right positioned, slide-in animation
- Icon + message + dismiss button
- Auto-dismiss after 5s
- Color-coded by type

**Service Reports**
- Before/after image comparison slider
- Chemical/treatment list with checkboxes (read-only for customers)
- Technician notes in card format
- Timestamp and signature section

### E. Animations & Interactions

**Minimal Approach - Use Sparingly**

**Essential Animations Only**:
- Technician location pulse: animate-ping on map marker
- Status transitions: fade-in for updates (duration-300)
- Toast notifications: slide-in-right (duration-200)
- Loading states: spinner or skeleton screens

**No Animation For**:
- Page transitions
- Hover effects (use simple color/shadow changes)
- Decorative elements

**Focus States**: Always visible with ring-2 for accessibility

---

## Images

**Hero Section** (Homepage/Landing)
- Large hero image: Professional technician in uniform inspecting home exterior
- Image treatment: Subtle gradient overlay (from teal-900/20 to transparent)
- Placement: Full-width, 70vh on desktop, 50vh on mobile
- Style: High-quality, authentic (not stock-looking), shows trust and professionalism

**Service Catalog**
- Each service type: Icon-based illustrations (not photos) in service type accent colors
- Pest illustrations should be minimalist/stylized, not realistic (avoid gross-out factor)

**Dashboard/App Interface**
- Technician photos: Rounded-full avatars, 40px or 48px
- Service report photos: grid-cols-2 gallery, rounded-lg borders
- Before/after comparison: side-by-side or slider interaction

**Trust Indicators** (Landing Page)
- Certified badges/logos (small, grayscale)
- Customer testimonial headshots (if available): rounded-full, 56px
- No generic stock photos - use illustrations or authentic team photos only

---

## Page-Specific Patterns

**Customer Dashboard**: 4-column grid (sidebar navigation, main content, upcoming appointments widget, notifications)

**Technician Dashboard**: Map-first layout with job cards overlay, swipeable on mobile

**Booking Flow**: Multi-step with progress indicator, large touch targets (min 44px height)

**Service Detail Page**: Hero image of technician, service description, pricing calculator, CTA sticky on scroll

**Live Tracking**: Immersive full-screen map with minimal UI chrome, floating status card with glass morphism (backdrop-blur-lg bg-white/80)