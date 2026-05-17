# MaxGroo Hub — Business Portfolio Website

## Overview

Full-featured 6-page business portfolio website for **MaxGroo Hub**, a tech, creative, and business growth agency. Built as a React + Vite frontend-only application with 3D depth effects, dynamic color system, glassmorphism UI, and scroll-triggered animations.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend Framework**: React + Vite (artifacts/maxgroo-hub)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion + GSAP + GSAP ScrollTrigger
- **3D/Canvas**: Custom Canvas 2D particle animation (HeroCanvas.tsx)
- **Smooth Scroll**: Lenis
- **Routing**: react-router-dom (BrowserRouter with BASE_URL base)
- **Fonts**: Poppins (headings) + Inter (body) via Google Fonts
- **API framework**: Express 5 (api-server, not used by frontend)
- **Database**: PostgreSQL + Drizzle ORM (not used by frontend)

## Artifact

- **maxgroo-hub** (react-vite) — Preview path: `/` — Port: 22819

## Pages (6 pages)

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero with particle canvas, services bento grid, featured projects, testimonials |
| `/about` | About | Story timeline, mission/vision cards, core values bento grid, process steps |
| `/services` | Services | Tech/Creative/Business service sections with GSAP parallax |
| `/internships` | Internships | Domains bento grid, benefits cards, how-it-works timeline |
| `/blogs-events` | Blogs & Events | Featured blogs, blog grid with tabs, events gallery |
| `/contact` | Contact | 2-column form + info cards, map section |

## Component Structure

```
src/
  pages/           — 6 page components
  components/
    Navbar.tsx     — Glassmorphism sticky nav, dark mode toggle
    Footer.tsx     — Dark footer with newsletter
    CTASection.tsx — Reusable page-bottom CTA
    BentoGrid.tsx  — Asymmetric CSS grid wrapper
    Card3D.tsx     — 3D tilt card with dynamic color
    ParallaxSection.tsx — GSAP ScrollTrigger parallax (disabled mobile)
    TestimonialCard.tsx — Glassmorphism testimonial cards
    HeroCanvas.tsx — Canvas 2D animated particle field (violet + cyan)
  utils/
    colorSystem.ts — getCardColor(index) HSL dynamic color system
    animations.ts  — Framer Motion + GSAP presets
  hooks/
    useMouseTilt.ts   — Mousemove-driven 3D card tilt
    useSmoothScroll.ts — Lenis smooth scroll init
```

## Design System

- **Primary**: Deep indigo/violet (hsl 252, 75%, 65%)
- **Accent**: Electric cyan (hsl 180, 90%, 50%)
- **Base**: Near-black (#08080f)
- **Dark mode**: Default dark, toggle in navbar
- **Dynamic Colors**: getCardColor(index * 47deg HSL) — unique per card

## Key Commands

- `pnpm --filter @workspace/maxgroo-hub run dev` — run frontend dev server
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
