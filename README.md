# Safir Hotel Fergana — Official Website

> **Above the Ordinary** — Official website for Safir Hotel Fergana. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and multi-language support.

**Live:** [safirhotel.uz](https://safirhotel.uz)

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Component Hierarchy](#component-hierarchy)
- [Data Flow](#data-flow)
- [Page Routing](#page-routing)
- [State Management](#state-management)
- [Getting Started](#getting-started)
- [Environment & Configuration](#environment--configuration)
- [Available Scripts](#available-scripts)
- [API Integrations](#api-integrations)
- [Internationalization](#internationalization)
- [Color Palette](#color-palette)
- [Features](#features)

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [Next.js](https://nextjs.org) | 16.2.4 | Framework (App Router, SSG, image optimization) |
| [React](https://react.dev) | 19.2 | UI library |
| [TypeScript](https://www.typescriptlang.org) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | v4 | Utility-first styling |
| [next-intl](https://next-intl-docs.vercel.app) | 4.x | Internationalization (EN / RU / UZ) |
| [Zustand](https://zustand-demo.pmnd.rs) | 5.x | Global state management |
| [Framer Motion](https://www.framer.com/motion/) | 12.x | Animations |
| [Swiper.js](https://swiperjs.com) | 12.x | Touch-friendly carousels |
| [Lenis](https://lenis.darkroom.engineering) | 1.x | Smooth scrolling |
| [Sharp](https://sharp.pixelplumbing.com) | 0.34 | Server-side image optimization |

---

## Project Structure

```
fergana-hotel/
├── public/
│   ├── images/
│   │   └── hotel/
│   │       ├── general/        # Lobby, restaurant, pool, etc.
│   │       ├── rooms/
│   │       │   ├── deluxe/     # King, Twin, 2-room
│   │       │   ├── lux/        # King, Twin, Family, 2-room
│   │       │   └── standart/
│   │       ├── conference-rooms/
│   │       └── fitnes/
│   ├── news/                   # PDFs and news images
│   └── robots.txt
│
├── new-translations/
│   ├── en.json
│   ├── ru.json
│   └── uz.json
│
├── scripts/
│   └── optimize-images.mjs     # WebP conversion script (Sharp)
│
└── src/
    ├── app/                    # Next.js App Router
    │   ├── layout.tsx          # Root layout: fonts, metadata, JSON-LD, providers
    │   ├── globals.css         # Theme tokens, animations, Swiper overrides
    │   ├── sitemap.ts          # Dynamic sitemap generator
    │   ├── page.tsx            # / → HomeView
    │   ├── about/page.tsx
    │   ├── booking/page.tsx
    │   ├── gallery/page.tsx
    │   ├── news/
    │   │   ├── page.tsx
    │   │   └── [slug]/page.tsx
    │   ├── rooms/page.tsx
    │   ├── reviews/page.tsx
    │   ├── services/
    │   │   ├── page.tsx
    │   │   ├── gastrobar/page.tsx
    │   │   ├── spa/page.tsx
    │   │   └── meetings/page.tsx
    │   └── not-found.tsx
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx
    │   │   ├── MobileSidebar.tsx
    │   │   └── Footer.tsx
    │   ├── providers/
    │   │   └── LanguageProvider.tsx
    │   └── ui/
    │       ├── form/
    │       │   ├── CustomDatePicker.tsx
    │       │   ├── CustomInput.tsx
    │       │   ├── CustomSelect.tsx
    │       │   └── GuestPicker.tsx
    │       ├── BasePopup.tsx
    │       ├── GalleryPopup.tsx
    │       ├── ServicePopup.tsx
    │       ├── WelcomePopup.tsx
    │       ├── AvailabilityModal.tsx
    │       ├── StickyBookingBar.tsx
    │       ├── FloatBookBtn.tsx
    │       ├── SmoothScroll.tsx
    │       ├── ScrollToTop.tsx
    │       ├── RouteChangeHandler.tsx
    │       ├── LanguageSelector.tsx
    │       ├── ReviewsWidget.tsx
    │       ├── SwiperNavButtons.tsx
    │       ├── SectionHeader.tsx
    │       ├── Button.tsx
    │       ├── Modal.tsx
    │       ├── Popup.tsx
    │       └── Logo.tsx
    │
    ├── features/               # Page-level view components
    │   ├── home/
    │   │   ├── HomeView.tsx
    │   │   └── components/
    │   │       ├── Hero.tsx
    │   │       ├── ImageBanner.tsx
    │   │       ├── Recommendations.tsx
    │   │       ├── About.tsx
    │   │       ├── Gallery.tsx
    │   │       ├── Services.tsx
    │   │       └── Location.tsx
    │   ├── about-us/
    │   ├── rooms/
    │   ├── gallery/
    │   ├── booking/
    │   ├── services/
    │   ├── news/
    │   │   └── articles/
    │   └── reviews/
    │
    ├── hooks/
    │   ├── useAvailability.ts  # Fetch availability calendar from Hope API
    │   ├── useRoomPrices.ts    # Fetch room prices for next 30 days
    │   └── useReviews.ts       # Fetch ratings & reviews (1-hour localStorage cache)
    │
    ├── lib/
    │   ├── data.tsx            # Static data: nav, rooms, news, stats, gallery
    │   └── PopupContext.tsx    # Modal/popup state (Context API)
    │
    ├── store/
    │   ├── useBookingStore.ts  # Zustand: check-in/out dates, adults, children
    │   └── useLanguageStore.ts # Zustand: locale (persisted to localStorage)
    │
    └── types/
        └── index.ts
```

---

## Architecture

```mermaid
graph TB
    subgraph Browser
        UI[React UI]
        LS[localStorage\ncache + language]
        SS[sessionStorage\npopup state]
    end

    subgraph NextJS["Next.js 16 (App Router)"]
        SR[Server Components\nSSG pages]
        CC[Client Components\n'use client']
        IMG[next/image\nWebP + lazy]
        FONT[next/font\nCormorant + Jost]
        SITEMAP[/sitemap.xml]
        ROBOTS[/robots.txt]
    end

    subgraph External
        HOPE[Hope API\nuz-ibe.hopenapi.com\nProperty 506781]
        MAPS[Google Maps\nEmbed iframe]
        FONTS[Google Fonts CDN]
    end

    SR --> CC
    CC --> UI
    UI --> LS
    UI --> SS
    CC -->|fetch| HOPE
    MAPS --> UI
    FONTS --> FONT
    IMG --> Browser
    SITEMAP --> Browser
    ROBOTS --> Browser
```

---

## Component Hierarchy

```mermaid
graph TD
    ROOT["RootLayout\n(layout.tsx)"]
    ROOT --> LP[LanguageProvider]
    ROOT --> PP[PopupProvider]
    ROOT --> SS[SmoothScroll]
    ROOT --> BP[BasePopup]
    ROOT --> GP[GalleryPopup]
    ROOT --> SBB[StickyBookingBar]
    ROOT --> STP[ScrollToTop]
    ROOT --> RCH[RouteChangeHandler]

    PP --> HOME[HomeView]
    HOME --> NAV[Navbar]
    HOME --> MS[MobileSidebar]
    HOME --> HERO[Hero\n▸ booking form\n▸ ReviewsWidget]
    HOME --> IB[ImageBanner\n▸ Swiper]
    HOME --> REC[Recommendations]
    HOME --> ABT[About\n▸ stats]
    HOME --> GAL[Gallery\n▸ Swiper]
    HOME --> SVC[Services]
    HOME --> LOC[Location\n▸ Google Maps]
    HOME --> FTR[Footer]
    HOME --> FAB[FloatBookBtn]
    HOME --> SPP[ServicePopup]
    HOME --> WPP[WelcomePopup]

    HERO --> CDP[CustomDatePicker\n▸ useAvailability]
    HERO --> GST[GuestPicker]

    BP -->|switch activePopup| WPP2[WelcomePopup]
    BP -->|switch activePopup| SPP2[ServicePopup]
    BP -->|switch activePopup| AVM[AvailabilityModal]
```

---

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant UI as React UI
    participant Store as Zustand Store
    participant Hook as Custom Hooks
    participant Cache as localStorage
    participant API as Hope API

    User->>UI: Select dates / guests
    UI->>Store: setCheckIn / setCheckOut / setAdults
    Store-->>UI: Re-render booking form

    User->>UI: Open date picker
    UI->>Hook: useAvailability(viewDate)
    Hook->>API: GET /hotel_booking_rules
    Hook->>API: GET /room_type_availability_2
    API-->>Hook: forbidden dates + lowest prices
    Hook-->>UI: render available/unavailable dates

    User->>UI: Click "Check Availability"
    UI->>UI: router.push('/booking')
    UI->>API: iframe /booking2/hotel/index.html\n(adults, dates, roomType, language)

    User->>UI: Visit /reviews
    UI->>Hook: useRateSummary / useDetailedReviews
    Hook->>Cache: Check localStorage (1hr TTL)
    Cache-->>Hook: cache hit → skip fetch
    Hook->>API: GET /reputation-widget-api/rate
    Hook->>API: GET /reputation-widget-api/reviews
    API-->>Hook: ratings + review list
    Hook->>Cache: Store with timestamp
    Hook-->>UI: render reviews
```

---

## Page Routing

```mermaid
graph LR
    ROOT["/"] --> HOME[HomeView]
    ROOT --> ABOUT["/about"]
    ROOT --> ROOMS["/rooms"]
    ROOT --> GALLERY["/gallery"]
    ROOT --> NEWS["/news"]
    NEWS --> SLUG["/news/[slug]"]
    SLUG --> ART1["smart-in-room-service"]
    SLUG --> ART2["quality-management-cert"]
    SLUG --> ART3["food-safety-cert"]
    ROOT --> SVC["/services"]
    SVC --> GASTRO["/services/gastrobar"]
    SVC --> SPA["/services/spa"]
    SVC --> MEET["/services/meetings"]
    ROOT --> BOOK["/booking\niframe → Hope API"]
    ROOT --> REV["/reviews"]
    ROOT --> NF["/* → not-found"]
    ROOT --> SITEMAP["/sitemap.xml"]
```

---

## State Management

```mermaid
graph LR
    subgraph Zustand
        BS[useBookingStore\ncheckIn · checkOut\nadults · childrenAges]
        LS[useLanguageStore\nlocale: en/ru/uz\npersisted localStorage]
    end

    subgraph Context
        PC[PopupContext\nactivePopup\nisSidebarOpen\ngalleryImages]
    end

    subgraph LocalState
        FD[Form fields\nuseState per component]
        PG[Pagination\nuseState]
    end

    BS --> Hero
    BS --> StickyBookingBar
    BS --> AvailabilityModal
    LS --> LanguageProvider
    LS --> LanguageSelector
    PC --> BasePopup
    PC --> GalleryPopup
    PC --> Navbar
    PC --> MobileSidebar
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9 or later (or yarn / pnpm)
- **Git**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Botirjon777/fergana-hotel.git
cd fergana-hotel

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Build optimised production bundle
npm run build

# Start the production server
npm start
```

---

## Environment & Configuration

This project has **no secret environment variables** — all API endpoints are public (Hope API CORS-enabled, no auth required).

The only configuration is in `next.config.ts`:

```ts
allowedDevOrigins: ["192.168.1.105", "192.168.0.41"]
```

Update these with your local network IP when testing on a mobile device on the same Wi-Fi.

To optimize images (convert JPGs to WebP):

```bash
npm run optimize-images
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at `localhost:3000` |
| `npm run build` | Build optimised production bundle |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run optimize-images` | Convert hotel fitness images to WebP (Sharp) |

---

## API Integrations

All API calls go to **Hope API** (`uz-ibe.hopenapi.com`) — Property ID `506781`.

| Endpoint | Used in | Purpose |
|----------|---------|---------|
| `GET /ApiWebDistribution/AvailabilityCalendar/hotel_booking_rules` | `useAvailability` | Forbidden/restricted dates |
| `GET /ApiWebDistribution/AvailabilityCalendar/room_type_availability_2` | `useAvailability`, `useRoomPrices` | Room prices and availability |
| `GET /booking2/hotel/index.html` | `/booking` page | Embedded booking engine (iframe) |
| `GET /reputation-widget-api/rate` | `useRateSummary` | Overall hotel rating |
| `GET /reputation-widget-api/reviews` | `useDetailedReviews` | Individual guest reviews |

### Caching Strategy

| Data | Cache | Storage |
|------|-------|---------|
| Room prices | None (fetched fresh) | — |
| Availability calendar | Per month view | Component state |
| Reviews & ratings | 1 hour TTL | `localStorage` |
| Language preference | Permanent | `localStorage` |
| Welcome popup shown | Per session | `sessionStorage` |

---

## Internationalization

Three languages supported: **English**, **Russian**, **Uzbek**.

Translation files are in `/new-translations/`:

```
new-translations/
├── en.json
├── ru.json
└── uz.json
```

Implemented with **next-intl** (`NextIntlClientProvider`) and a **Zustand** language store persisted to `localStorage`. The language selector is in the Navbar and MobileSidebar.

To add a new translation key:
1. Add the key to all three JSON files
2. Use `useTranslations("Namespace")` in the component
3. Access with `t("key")`

---

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-cream` | `#faf8f2` | Page background |
| `--color-sand` | `#ded2b8` | Section backgrounds, cards |
| `--color-gold` | `#b07137` | Primary brand color, CTAs |
| `--color-gold-light` | `#c9934f` | Hover states |
| `--color-gold-dark` | `#8a5625` | Active / pressed states |
| `--color-text-dark` | `#2d2416` | Headings |
| `--color-text-mid` | `#6b5535` | Body text |
| `--color-green-promo` | `#16a34a` | Discount / promo badges |

Typography: **Cormorant Garamond** (serif, headings) + **Jost** (sans-serif, UI).

---

## Features

- Fixed navbar with scroll effect, backdrop blur, and Services dropdown
- Slide-in mobile sidebar with expandable submenus
- Full-viewport hero with animated particles and ambient orbs
- Integrated booking form (date picker, guest picker) connected to Hope API
- Dynamic room pricing (fetched from API, discount detection)
- Availability calendar with forbidden date highlighting
- Swiper.js carousels (gallery, image banner) — responsive breakpoints
- Lightbox gallery popup
- Welcome popup (auto-opens once per session after 1.8s)
- Service enquiry popup with form validation and mailto integration
- Booking engine via Hope API iframe
- Real-time reviews and ratings from Hope reputation API (1-hour cache)
- Three-language support (EN / RU / UZ) with Zustand persistence
- Smooth scrolling via Lenis with anchor link offset
- Google Maps embed with custom hotel overlay
- Sticky booking bar on scroll
- Floating Book Now button (mobile only)
- JSON-LD Hotel structured data for Google rich results
- Dynamic sitemap (`/sitemap.xml`) covering all 18 routes
- HTTP security headers (X-Frame-Options, HSTS, nosniff, Referrer-Policy)
- Fully responsive for all screen sizes
- WebP image optimization with Sharp
