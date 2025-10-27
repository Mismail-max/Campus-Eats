# Sacramento State Campus Food Ordering App - Design Guidelines

## Design Approach

**Reference-Based Approach** drawing from modern food delivery applications (DoorDash, UberEats) combined with the streamlined pre-ordering experience of Starbucks Mobile Order. The design prioritizes speed, visual appeal, and campus-specific branding while maintaining the efficiency students need between classes.

**Core Principle**: Create a visually appetizing, fast-to-navigate mobile experience that reduces decision fatigue and gets students through the ordering process in under 60 seconds.

---

## Typography System

**Primary Font**: Inter (Google Fonts) - clean, highly legible for mobile
**Accent Font**: Montserrat (Google Fonts) - for headings and emphasis

**Type Scale**:
- Page Titles: text-3xl font-bold (Montserrat)
- Section Headers: text-xl font-semibold (Montserrat)
- Eatery Names: text-lg font-bold (Inter)
- Body Text: text-base font-normal (Inter)
- Captions/Labels: text-sm font-medium (Inter)
- Micro-copy: text-xs (Inter)

---

## Layout & Spacing System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistency
- Component padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Card gaps: gap-4
- Screen margins: px-4 or px-6

**Container Strategy**:
- Mobile-first: max-w-md mx-auto (centered single column)
- Card-based layouts with rounded-2xl corners
- Bottom navigation bar: fixed bottom-0 with safe-area-inset padding

---

## Core Component Library

### Navigation & Structure

**Top App Bar**:
- Fixed positioning with blur background effect (backdrop-blur-lg)
- Height: h-16
- Sacramento State logo (small, 32x32) + app name
- Search icon and profile/menu icon
- Shadow: shadow-sm

**Bottom Navigation** (Persistent):
- Fixed bottom bar with 4 tabs: Home, Orders, Favorites, Profile
- Height: h-20 (accounting for safe area)
- Icons from Heroicons (outline for inactive, solid for active)
- Active state indicator: small pill under icon

### Home/Dashboard Screen

**Eatery Cards** (Hero Treatment):
- Large cards: rounded-2xl with image backgrounds
- Each card includes:
  - Background: Food/eatery photo (gradient overlay for text readability)
  - Eatery logo badge: top-left corner, rounded-full, w-12 h-12
  - Status badge: top-right, pill-shaped with dot indicator
  - Wait time: prominent display with icon, bottom-left
  - "Order Now" CTA button: bottom-right, with blur background
- Card height: h-48
- Grid: Single column on mobile with space-y-4

**Status Indicators** (Traffic Light System):
- 🟢 Low Wait: Small pill badge with dot + "Under 5 min"
- 🟡 Moderate: "5-10 min wait"
- 🔴 Busy: "10+ min wait"
- Closed: Greyed out card with "Closed" overlay

### Menu Screen

**Eatery Header**:
- Hero banner: h-32 with eatery image + gradient
- Overlaid info: Name (text-2xl), hours, current wait time
- Sticky positioning after scroll

**Category Tabs**:
- Horizontal scroll: Drinks, Sandwiches, Bowls, etc.
- Pill-shaped tabs with active underline indicator
- Sticky below header: top-32

**Food Item Cards**:
- Two-column grid: grid-cols-2 gap-4
- Each card:
  - Food image: aspect-square, rounded-t-xl
  - Name: text-sm font-semibold, truncate after 2 lines
  - Price: text-base font-bold
  - Add button: Circular "+" button, absolute bottom-right with slight overlap on image
- Padding: p-3

### Order Summary Bar (Persistent Bottom)

**Fixed Bottom Component**:
- Height: h-24
- Two sections: Left (item count + total) | Right ("Review Order" button)
- Blur background: backdrop-blur-xl
- Subtle slide-up animation when items added
- Shadow: shadow-2xl for elevation

### Order Review Screen

**Item List**:
- Full-width cards with horizontal layout
- Each item: thumbnail image (w-16 h-16) | details | quantity stepper | remove icon
- Space-y-3 between items
- Dividers between sections

**Order Summary Panel**:
- Rounded container with subtle border
- Line items: Subtotal, Tax, Total
- Typography hierarchy: Total is text-xl font-bold
- Pickup time estimate: Highlighted in accent color

**Checkout Section**:
- Payment method selector: Radio cards showing OneCard logo + label
- Large primary CTA: "Place Order" button, w-full, h-14

### Order Status Screen

**Status Timeline**:
- Vertical progress indicator with 3 stages
- Active stage: filled circle with pulse animation
- Completed: checkmark icon
- Pending: empty circle
- Line connecting stages: h-12

**Order Details Card**:
- Prominent order ID at top: text-2xl font-mono
- Eatery location with map pin icon
- Estimated ready time: Large countdown or time display
- "Need Help?" support button at bottom

---

## Icon System

**Library**: Heroicons (via CDN)
**Usage**:
- Navigation: home, shopping-bag, heart, user icons
- Actions: plus, minus, trash, search
- Status: clock, check-circle, exclamation-circle
- Food categories: Custom placeholders (<!-- CUSTOM ICON: Pizza slice -->)

---

## Image Strategy

**Required Images**:

1. **Eatery Cards**: Real photos of each campus eatery or signature dishes
   - Placement: Background of each eatery card on home screen
   - Treatment: Gradient overlay (dark at bottom) for text legibility
   - Aspect: 16:9, optimized for mobile

2. **Menu Items**: Appetizing food photography
   - Placement: Top of each food item card (square aspect)
   - Treatment: Subtle shadow, rounded corners
   - Fallback: Placeholder with eatery logo if no image

3. **Eatery Logos**: Sacramento State dining logos
   - Placement: Badge on eatery cards, menu header
   - Format: PNG with transparency, circular crop

4. **Campus Branding**: Sac State logo for app header
   - Placement: Top-left of navigation bar
   - Size: 32x32 pixels

**No hero image needed** - app is utility-focused with card-based discovery

---

## Interaction Patterns

**Micro-interactions** (Minimal, Purposeful):
- Button press: Subtle scale transform (scale-95 on active)
- Add to cart: Bounce animation on "+" button
- Order placed: Success checkmark animation
- Card tap: Gentle press feedback

**Gestures**:
- Swipe to remove items in cart
- Pull-to-refresh on home screen
- Horizontal scroll for category tabs

---

## Responsive Behavior

**Mobile-First** (320px - 428px):
- Single column layouts
- Full-width components with side padding
- Bottom navigation always visible
- Sticky headers for context retention

**Tablet Fallback** (if needed):
- Two-column grid for eatery cards
- Increased max-width: max-w-2xl
- Side-by-side layout for order review

---

## Campus Branding Integration

**Sacramento State Colors**:
- Primary Green: #043927 (navigation, primary CTAs, active states)
- Accent Gold: #C69214 (highlights, badges, secondary CTAs)
- Apply brand colors to: navigation bar, buttons, status badges, links

**Logo Placement**:
- App header (subtle)
- Splash/login screen (prominent)
- Maintain Sac State's visual identity throughout

---

## Accessibility

- Minimum touch targets: 44x44px for all interactive elements
- WCAG AA contrast ratios for all text on backgrounds
- Form inputs with clear labels and error states
- Screen reader friendly semantic HTML
- Status indicators include both icon and text

This design creates a modern, appetizing food ordering experience optimized for students moving quickly between classes while maintaining Sacramento State's institutional identity.