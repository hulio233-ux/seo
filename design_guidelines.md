# SEOBoost Clone Design Guidelines

## Design Approach
**Reference-Based Hybrid**: Drawing from modern SaaS leaders (Linear, Vercel, Stripe) with bold gradient aesthetics and data visualization focus. Emphasize clean information hierarchy, generous whitespace, and subtle motion to convey professionalism and innovation in the SEO/AI space.

## Typography System

**Font Stack**: 
- Primary: Inter or DM Sans (Google Fonts) - clean, modern sans-serif
- Display: Space Grotesk for hero headlines - adds geometric character

**Hierarchy**:
- Hero Headline: 4xl-6xl (responsive), font-bold, tight leading (0.95)
- Section Headings: 3xl-4xl, font-semibold
- Card Titles: xl-2xl, font-semibold
- Body Large: lg, regular weight, relaxed line-height (1.6)
- Body Standard: base, regular weight
- Small/Meta: sm, medium weight for labels and captions

## Layout & Spacing System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8 (mobile), p-12 to p-16 (desktop)
- Section vertical spacing: py-16 (mobile), py-24 to py-32 (desktop)
- Container: max-w-7xl with px-6 (mobile), px-8 (desktop)
- Grid gaps: gap-6 (mobile), gap-8 to gap-12 (desktop)

**Grid Systems**:
- Features: 2-column (md:), 4-column (lg:) for expandable cards
- Services: 1-col (base), 2-col (md:), 3-col (lg:)
- Pricing: Stack mobile, 3-col desktop (lg:grid-cols-3)
- Testimonials: 1-col mobile, 3-col desktop

## Component Library

### Navigation
Sticky header with logo left, nav links center, CTA button right. Transparent background with backdrop-blur on scroll. Mobile: hamburger menu revealing full-screen overlay with stacked navigation.

### Hero Section (85vh height)
Large headline with gradient text treatment (using background-clip), subheadline, primary + secondary CTA buttons. Right side: Rotating/animated dashboard preview images in bento-grid layout (2x3 arrangement showing analytics screenshots). Buttons with backdrop-blur-md backgrounds.

### Client Logo Carousel
Infinite horizontal scroll animation, grayscale logos with hover brightness. Single row, 7+ logos visible on desktop, seamless loop.

### Expandable Feature Cards (4 cards)
2x2 grid on desktop. Each card: icon, bold title, expandable description. Accordion-style interaction - click to reveal full content. Cards have subtle border, hover lift effect.

### Stats Counter Section
2-column centered layout. Large numbers (5xl-6xl) with animated count-up, descriptive labels below. Positioned between features and services.

### Service Cards Grid (6 cards)
3-column desktop layout. Each card: circular icon background, service title, 2-3 line description, subtle hover elevation. Icons from Heroicons (outline style).

### Pricing Tables (3 tiers)
Side-by-side cards with middle tier emphasized (border highlight, "Popular Choice" badge). Each includes: plan name, price with /mo, feature list with checkmarks, CTA button. Flexible layout allows tiers to stack on mobile.

### Testimonials Carousel
3 testimonial cards visible on desktop, 1 on mobile. Each card: quote text, star rating (5 stars), customer name, title. Simple dot navigation below. Auto-rotate with manual controls.

### Footer
Multi-column layout: Company info/logo left, navigation links columns, contact info, social icons. Bottom bar with copyright and legal links.

### CTA Sections
Scattered throughout (2-3 instances): Centered text block with headline, supporting copy, button. Full-width sections with generous padding.

## Images

**Hero Section**: 
- 6 dashboard/analytics preview images in bento-grid arrangement
- Mix of: SEO dashboard UI, analytics graphs, traffic stats, keyword rankings
- Modern UI screenshots with realistic data visualizations
- Images should show professional SaaS interface design

**Service Cards**: 
- Icon illustrations (use Heroicons - search, chart-bar, map-pin, cog, rocket, briefcase)

**Background Elements**:
- Subtle gradient mesh backgrounds behind hero and CTA sections
- No distracting patterns - keep focus on content

**Testimonials**:
- Optional: Circular profile images for testimonial authors (can use placeholder avatars)

## Animation Strategy
Use sparingly and purposefully:
- Hero dashboard images: Gentle floating animation (translateY oscillation)
- Client logos: Smooth horizontal scroll, no pause
- Stats counters: Count-up animation on viewport entry
- Card hover: Subtle scale (1.02) and shadow increase
- Scroll-triggered fade-ins for sections (opacity + translateY)
- Navigation backdrop blur on scroll

**Performance**: Prefer CSS transitions over JavaScript. Use transform and opacity for animations (GPU-accelerated).

## Interaction Patterns
- Expandable cards: Smooth height transition, rotate chevron icon
- Pricing table: Highlight on hover, distinct styling for "Popular" tier
- Form inputs: Floating labels, focus state with border highlight
- Buttons: Scale down on active (0.98), smooth transition
- Carousel: Swipe-enabled on mobile, arrow navigation on desktop