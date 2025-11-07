# Dentico Dental Clinic - Design Guidelines

## Design Approach
**Reference-Based Approach**: Modern healthcare/wellness websites with emphasis on trust, professionalism, and approachability. Draw inspiration from premium dental clinics and health service platforms that balance clinical credibility with warmth.

**Core Principles**:
- Clean, professional aesthetic that builds trust
- Warm, welcoming tone through imagery and rounded elements
- Smooth animations for premium feel without distraction
- Clear hierarchy guiding users to book appointments

## Typography

**Font Families**:
- Headings: Poppins Bold (700) - Modern, friendly, professional
- Subheadings: Montserrat SemiBold (600) - Supporting hierarchy
- Body Text: Inter Regular (400) - Excellent readability
- All fonts loaded via Google Fonts CDN

**Type Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl
- Section Headers: text-3xl md:text-4xl lg:text-5xl
- Card Titles: text-xl md:text-2xl
- Body Text: text-base md:text-lg
- Small Text/Labels: text-sm

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20, py-24
- Element gaps: gap-4, gap-6, gap-8

**Container Structure**:
- Max-width containers: max-w-7xl for main content areas
- Full-width sections with inner constraints
- Consistent horizontal padding: px-4 md:px-8 lg:px-12

**Grid Systems**:
- Treatment cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Product cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Two-column layouts for appointment section: grid-cols-1 lg:grid-cols-2

## Color Palette

**Primary Colors**:
- Deep Red: #B0303B (primary CTA, accents, active states)
- Cream: #FBEDE3 (backgrounds, soft sections)
- Accent Green: #2E8B75 (trust indicators, success states)
- Dark Gray: #2D2D2D (primary text)

**Backgrounds**:
- Hero: Gradient from cream to light red tones
- Alternating sections: cream → white → cream pattern
- Card backgrounds: white with subtle shadows

## Component Library

**Navigation**:
- Sticky header with logo left, menu center-right, cart icon right
- Dropdown menu for Treatments with hover reveal
- Mobile hamburger menu with slide-in drawer
- Height: h-16 md:h-20 with smooth shadow on scroll

**Buttons**:
- Rounded corners: rounded-xl (12px)
- Primary: Deep red background, white text, hover lift effect
- Secondary: White/cream background, red text, red border
- Sizes: px-6 py-3 for standard, px-8 py-4 for hero CTAs
- Blur background when overlaying images

**Cards**:
- Treatment Cards: Rounded-2xl, hover scale effect (scale-105), icon top, title, description, "Learn More" link
- Product Cards: Image top, name, price ($32.00 format), "Add to Cart" button, shadow on hover
- All cards: bg-white with shadow-lg hover:shadow-2xl transitions

**Forms**:
- Input fields: Rounded-lg borders, focus ring in accent green
- Labels above inputs, required indicators
- Date/time picker with calendar UI
- Dropdown for treatment selection
- Textarea for messages
- Submit button matches primary button style

**Footer**:
- Three-column layout: About/Contact, Quick Links, Social Media
- Deep red or dark background with light text
- Social icons with hover states
- Responsive: stacks to single column on mobile

## Images

**Hero Section**:
- Large hero image: Smiling patient or dentist-patient interaction
- Positioned right side on desktop, full-width background on mobile
- Warm, professional lighting
- Image should convey trust and comfort

**Treatment Section**:
- Icons for each treatment type (Invisalign, Braces, etc.)
- Use dental health iconography from Font Awesome or Heroicons

**Products Section**:
- Product photography: orthodontic tools, toothbrushes, dental care items
- Clean white backgrounds
- Consistent image dimensions within cards

**Appointment Section**:
- Image of dentist with patient in modern clinic setting
- Positioned left side of booking form
- Conveys professionalism and approachability

**Throughout Site**:
- High-quality dental clinic imagery
- Emphasis on smiling faces, clean environments
- Consistent bright, clean aesthetic

## Animations

**GSAP ScrollTrigger Effects** (minimal, purposeful):
- Hero text: Fade-in and slight upward slide on load
- Section headers: Fade-in as they enter viewport
- Treatment/Product cards: Staggered fade-in (0.1s delay between each)
- Parallax effect on hero background (subtle)

**CSS Transitions**:
- Button hovers: 200ms ease transform and shadow
- Card hovers: 300ms ease scale and shadow
- Navigation: Smooth 300ms background and shadow on scroll

## Accessibility

- ARIA labels on all interactive elements
- Semantic HTML structure (header, nav, main, section, footer)
- Focus states visible on all form inputs and buttons
- Alt text for all images describing dental context
- Color contrast ratios meet WCAG AA standards

## Responsive Behavior

**Breakpoints**:
- Mobile: Base styles (< 768px)
- Tablet: md: prefix (768px - 1024px)
- Desktop: lg: prefix (> 1024px)

**Key Adjustments**:
- Navigation: Hamburger menu below md:, full menu above
- Grid layouts: Single column mobile, multi-column desktop
- Hero section: Stacked on mobile, side-by-side on desktop
- Typography scales down on mobile
- Padding/spacing reduces proportionally on smaller screens