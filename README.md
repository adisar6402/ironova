# Ironova - Premium Ironing Service PWA

A production-ready Progressive Web App for Ironova, a premium ironing-only service in Mararaba, Nasarawa, Nigeria.

**Tagline:** Pressed to Perfection
**Hero Headline:** STOP IRONING. START LIVING.

## Features

- **Progressive Web App (PWA)** - Fully installable on mobile and desktop
- **Mobile-First Design** - Optimized for all devices with responsive layouts
- **Smooth Animations** - Powered by Framer Motion with fade-in, zoom, and slide effects
- **Order Booking System** - Complete order form with item selection and date/time picker
- **WhatsApp Integration** - Auto-populated order summaries sent directly to WhatsApp
- **Transparent Pricing** - Clear, itemized pricing with free pickup for 10+ items
- **Service Worker** - Offline support and caching for better performance
- **Premium Design** - Deep emerald green theme with modern micro-interactions

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool for fast development
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **PWA** - Service Worker + Web Manifest

## Getting Started

### Install Dependencies
```bash
npm install
```

### Development
```bash
npm run dev
```

The app will start at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

Output will be in the `dist/` directory

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx              # Hero section with CTA buttons
│   ├── HowItWorks.jsx        # Service process steps
│   ├── Pricing.jsx           # Pricing cards
│   ├── TrustSection.jsx      # Trust badges and benefits
│   ├── OrderModal.jsx        # Order form modal
│   ├── ConfirmationModal.jsx # Order confirmation
│   ├── StickyBookButton.jsx  # Mobile sticky button
│   └── Footer.jsx            # Footer with contact info
├── hooks/
│   └── useInView.js          # Intersection Observer hook
├── App.jsx                   # Main app component
├── main.jsx                  # React entry point
└── index.css                 # Global styles

public/
├── manifest.json             # PWA manifest
├── sw.js                     # Service Worker
└── icon-*.png               # PWA icons (add as needed)
```

## Key Components

### Hero Section
- Animated headline with fade-in and zoom effects
- Gradient background with subtle animations
- Two CTA buttons: "Book an Order" and "Chat on WhatsApp"
- Floating emoji animations

### How It Works
- Three-step process cards with hover effects
- Scroll-triggered animations
- Smooth transitions and lift effects

### Pricing Section
- Transparent pricing for all items
- Arrow bullet points
- Free pickup indication for 10+ items
- Staggered scroll animations

### Order Modal
- Complete booking form with validation
- Item quantity selectors (Shirts, Trousers, Senators, Suits, Agbadas)
- Date and time picker
- Real-time price calculation
- Free pickup qualifier

### Confirmation Modal
- Order summary display
- Auto-opens WhatsApp with pre-filled message
- Animated success feedback

## Services & Pricing

- **Shirt**: ₦400
- **Trouser**: ₦400
- **Senator**: ₦600
- **Suit (2-piece)**: ₦1,200
- **Agbada**: ₦1,500
- **Free Pickup**: On orders of 10+ items

## Contact Information

- **Phone**: 08023155814
- **WhatsApp**: +234 802 315 5814
- **Location**: Mararaba, Nasarawa State, Nigeria
- **Operating Hours**: Mon-Fri 8 AM - 6 PM, Sat 9 AM - 4 PM (Closed Sundays)

## PWA Features

### Service Worker
- Offline support with cache-first strategy
- Automatic cache updates
- Works reliably on poor connections

### Web Manifest
- App name, icon, and splash screens
- Standalone display mode
- Theme color configuration
- Maskable icon support

### Installation
Users can install Ironova as an app on:
- iOS Safari (Add to Home Screen)
- Android Chrome
- Desktop browsers

## Design System

### Colors
- **Primary**: Deep Emerald Green (#0B6E4F)
- **Secondary**: White
- **Background**: White
- **Cards**: Light Gray (#F9FAFB)
- **Text**: Dark Gray (#1F2937)

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 400, 500, 600, 700
- **Headings**: Bold, 700 weight
- **Body**: Regular, 400 weight

### Animations
- Fade-in effects on scroll
- Zoom animations on entry
- Smooth hover transitions
- Pulsing CTA buttons
- Micro-interactions on input focus

## Deployment

### Vercel
```bash
npm run build
# Deploy the dist/ folder
```

### Netlify
Connect your GitHub repository and set:
- Build command: `npm run build`
- Publish directory: `dist`

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Android Browser 4.4+

## Performance

- Vite provides fast build and HMR during development
- Service Worker enables offline functionality
- Optimized bundle size with tree-shaking
- CSS purging via TailwindCSS
- Lazy loading on scroll-triggered animations

## License

© 2026 Ironova. All rights reserved. Pressed to Perfection.

---

**Ready to deploy!** Use Vercel, Netlify, or any static hosting service to launch your PWA.
