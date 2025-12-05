# ATELIER - Premium Fashion E-Commerce

## Project Overview
A fully-featured e-commerce clothing store built with React, Express, and TypeScript. Features an animated hero section, interactive product catalog with filtering, shopping cart, and checkout flow.

## Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion
- **Backend**: Express.js, In-memory storage
- **Routing**: Wouter (client-side)
- **State Management**: TanStack Query, React Context (Cart, Theme)
- **Build Tool**: Vite

## Project Structure
```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── home/         # Hero, Collections, Editorial sections
│   │   │   ├── layout/       # Navigation, CartDrawer, Footer
│   │   │   ├── product/      # ProductCard, QuickViewModal
│   │   │   └── ui/           # Shadcn components
│   │   ├── lib/              # Cart context, Theme context, Query client
│   │   ├── pages/            # Home, Shop, Product, Checkout, OrderConfirmation
│   │   └── App.tsx
├── server/
│   ├── routes.ts             # API endpoints
│   └── storage.ts            # In-memory data storage
├── shared/
│   └── schema.ts             # TypeScript types and Zod schemas
└── attached_assets/
    └── generated_images/     # Product and hero images
```

## Key Features
1. **Animated Hero Section** - Full-screen hero with parallax effect and smooth animations
2. **Product Catalog** - Grid view with filtering by category, size, color, and price range
3. **Quick View Modal** - View product details without leaving the page
4. **Shopping Cart** - Slide-out drawer with quantity management and shipping calculator
5. **Multi-step Checkout** - Shipping, payment, and order review steps
6. **Dark/Light Theme** - Toggle between themes with localStorage persistence
7. **Responsive Design** - Mobile-first design with responsive navigation

## API Endpoints
- `GET /api/products` - Get all products (optional: ?category=, ?featured=true)
- `GET /api/products/:id` - Get single product
- `POST /api/orders` - Create new order

## Running the Application
The application runs on port 5000. Start with:
```bash
npm run dev
```

## User Preferences
- Uses Inter font for body text, Playfair Display for headings
- Purple accent color scheme (#9b4dca)
- Minimal shadows, subtle borders
- Smooth animations with Framer Motion

## Recent Changes
- Initial build: Complete e-commerce store with all core features
- Generated product images and hero images
- Implemented cart persistence with localStorage
- Added dark mode support

## Development Notes
- Product data is currently seeded in memory - no database persistence
- Cart state persists in localStorage
- Orders are stored in memory (lost on server restart)
- Stripe integration prepared but using mock payment flow
