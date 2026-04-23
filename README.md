# TireNova 🔴⚫

Premium automotive tire brand website — built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v3
- **Animation**: Framer Motion v11
- **Icons**: Lucide React
- **Fonts**: Bebas Neue + DM Sans (Google Fonts)

## Features
- ✅ Scroll-aware Navbar (transparent → glass pill on scroll)
- ✅ Full-viewport Hero with animated SVG tire
- ✅ Floating spec badges with Framer Motion
- ✅ Products section with category filter
- ✅ Technology section with animated SVG cross-section diagram
- ✅ Infinite dual-row testimonial marquee
- ✅ Tire finder CTA with quick search form
- ✅ Newsletter footer

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles + animations
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── Navbar.tsx        # Scroll-aware glass navbar
│   ├── HeroSection.tsx   # Full-viewport hero
│   ├── ProductsSection.tsx
│   ├── ProductCard.tsx
│   ├── TechnologySection.tsx
│   ├── TechFeatureCard.tsx
│   ├── TestimonialMarquee.tsx
│   ├── CTABanner.tsx
│   └── Footer.tsx
└── hooks/
    └── useScrolled.ts    # Scroll threshold hook
```

## Color Palette

| Token | Value |
|-------|-------|
| Background | `#000000` |
| Surface | `#0A0A0A` / `#111111` |
| Accent Red | `#DC2626` |
| Accent Dark | `#B91C1C` |
| Text | `#FFFFFF` |
| Muted | `#9CA3AF` |
| Border | `#1F1F1F` |
