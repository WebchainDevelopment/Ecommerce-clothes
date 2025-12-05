# E-Commerce Clothing Store Design Guidelines

## Design Approach: Reference-Based (Premium Fashion E-commerce)

Drawing inspiration from elevated fashion retailers like SSENSE, END., and Mr Porter, while maintaining unique character through asymmetric layouts and bold typography. This design balances editorial sophistication with modern e-commerce functionality.

**Core Principles:**
- Editorial meets commerce: Product imagery treated like fashion photography
- Restrained animation: Purposeful micro-interactions, not overwhelming effects
- Generous whitespace: Premium feel through breathing room
- Bold typography: Large, confident headings paired with refined body text

---

## Typography System

**Font Stack:**
- Primary: Inter or Satoshi (modern, clean sans-serif via Google Fonts)
- Accent: Clash Display or Cabinet Grotesk for hero statements
- Body: Same as primary for consistency

**Hierarchy:**
- Hero Headlines: text-6xl to text-7xl, font-bold, tracking-tight
- Section Headers: text-4xl to text-5xl, font-semibold
- Product Titles: text-xl, font-medium
- Body Text: text-base, leading-relaxed
- Labels/Metadata: text-sm, uppercase tracking-wide

---

## Layout & Spacing System

**Tailwind Spacing Primitives:** Use units of 2, 4, 6, 8, 12, 16, 20, 24 consistently

**Grid Structure:**
- Desktop: 3-4 column product grids (grid-cols-3 lg:grid-cols-4)
- Tablet: 2 column (md:grid-cols-2)
- Mobile: Single column stacked

**Container Strategy:**
- Full-width hero sections with inner max-w-7xl
- Product grids: max-w-screen-2xl with px-6
- Content sections: max-w-6xl
- Checkout flow: max-w-3xl for focused experience

**Vertical Rhythm:** py-16 to py-24 for major sections, py-8 to py-12 for subsections

---

## Page Layouts

### Homepage

**Hero Section (80vh):**
- Full-bleed fashion photography showcasing seasonal collection
- Minimal overlay with large headline (text-6xl) positioned asymmetrically (left or right aligned, not centered)
- Single prominent CTA button with backdrop-blur-sm background
- Subtle parallax scroll effect on background image

**Featured Collections (3-column grid):**
- Large image cards with category overlays
- Hover: Subtle zoom on image (scale-105), fade-in secondary CTA
- Each card 400-500px height

**Trending Products (4-column grid):**
- Product cards with: High-quality product image, Brand name (text-xs uppercase), Product title (text-base), Price (text-lg font-semibold)
- Hover states: Quick-view button fades in, subtle shadow elevation
- "Add to wishlist" heart icon top-right corner

**Editorial Section:**
- Asymmetric 2-column layout alternating image/text blocks
- Large lifestyle imagery paired with collection storytelling
- Pull quotes in text-3xl for visual interest

### Product Listing Page

**Filter Sidebar (sticky, 280px wide):**
- Collapsible filter groups: Category, Size, Color, Price Range
- Custom checkbox/radio styling with smooth transitions
- Active filter tags at top with remove icons

**Product Grid:**
- 3-4 column responsive grid with gap-6
- Each card: Image (aspect-square), Quick-view on hover, Wishlist icon, Color swatches (if variants), Price and sale price strikethrough

**Top Bar:**
- Sort dropdown (right aligned), View toggle (grid/list), Results count (left aligned)

### Product Detail Page

**Layout: Asymmetric 2-column (60/40 split)**

**Left Column - Image Gallery:**
- Main image (aspect-square, 700px+)
- Thumbnail strip below (4-5 images)
- Click to open full-screen lightbox
- Zoom functionality on hover

**Right Column - Product Info:**
- Breadcrumb navigation
- Brand + Product name (text-3xl font-bold)
- Price (text-2xl)
- Star rating + review count
- Size selector: Button group with clear selected state
- Quantity selector: Clean +/- buttons
- Primary CTA: "Add to Cart" (large, prominent, full-width on mobile)
- Secondary: "Add to Wishlist" (outline button)
- Collapsible sections: Description, Shipping & Returns, Size Guide
- Sticky buy box on scroll (mobile only)

### Shopping Cart

**Slide-out Drawer (desktop) / Full-page (mobile):**
- Header: "Your Cart" + Item count
- Cart items: Product thumbnail (80px), Title, Size/Color metadata, Quantity adjuster, Price, Remove icon
- Subtotal calculation with clear hierarchy
- Shipping estimate/threshold indicator ("Free shipping on orders over $100")
- Prominent checkout button (sticky at bottom)
- "Continue Shopping" link
- Empty state: Large illustration + suggested products

### Checkout Flow

**Multi-step Form (max-w-3xl):**
- Progress indicator at top (Shipping → Payment → Review)
- Left column: Form fields with generous spacing (gap-6)
- Right column (sticky): Order summary with itemized list
- Form inputs: Floating labels, clear validation states
- Address autocomplete integration
- Express checkout buttons (Apple Pay, Google Pay) at top
- Trust badges near payment form

---

## Component Library

### Navigation
- Fixed header with backdrop-blur-md on scroll
- Logo left, main nav center (Men | Women | Accessories | Sale)
- Icons right: Search, Account, Wishlist (with count badge), Cart (with count)
- Mega-menu for categories: 3-column layout with featured products + imagery
- Mobile: Slide-in drawer with accordion categories

### Product Card (Reusable)
- Container with overflow-hidden for image zoom effect
- Aspect-ratio-square image container
- Hover overlay with quick-view button (fade-in transition)
- Wishlist heart icon (absolute top-right)
- Product info: Brand (uppercase, small), Title (medium), Price (bold)
- Sale badge (absolute top-left) if discounted
- Color dot indicators if variants exist

### Buttons
- Primary: Solid, px-8 py-3, rounded-md, font-medium
- Secondary: Outline, same padding
- Icon buttons: p-2, rounded-full for wishlist/cart actions
- For buttons on hero images: backdrop-blur-sm with semi-transparent background

### Modals
- Quick-view: Centered modal with product image + condensed info + add-to-cart
- Size guide: Chart with measurements
- Filter (mobile): Full-screen drawer

### Animations
- Page transitions: Fade-in with subtle slide-up (30px)
- Product card hover: Image scale 1.05, transition 300ms
- Cart drawer: Slide from right with backdrop fade
- Add-to-cart: Button success state (checkmark), cart badge bounce
- Filter interactions: Smooth expand/collapse (150ms)
- Avoid: Excessive scroll animations, complex parallax beyond hero

---

## Images Strategy

### Hero Section
Large, high-quality hero image (1920x1080+) showing models wearing featured collection in editorial style. Slightly desaturated with subtle vignette for text legibility.

### Product Photography
- Consistent white/light gray backgrounds for product listing
- 2-3 lifestyle shots per product for detail page
- Editorial photography for collection features and homepage blocks

### Collection Showcases
Large-format lifestyle imagery (1200x800+) showing clothing in aspirational contexts - natural lighting, minimal post-processing for authentic feel.

---

## Accessibility
- Keyboard navigation for all interactive elements
- Focus states with visible outlines (ring-2)
- ARIA labels for icon-only buttons
- Sufficient contrast ratios for all text
- Alt text for all product images
- Form field error messages with clear instructions

This design creates a premium, editorial-driven shopping experience that balances visual impact with conversion optimization. The generous spacing and bold typography establish brand confidence while the streamlined checkout flow removes friction from purchase decisions.