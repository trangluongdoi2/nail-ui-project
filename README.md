# The Valley Nail Bar - Website Clone

A modern, responsive website clone of Valley Nail Bar built with Next.js 15, React 19, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with responsive navigation
- **Image Carousel**: Auto-rotating hero section with manual controls
- **Service Sections**: Organized display of manicure, pedicure, acrylic, and waxing services
- **Contact Information**: Easy-to-find business details and contact info
- **Social Media Integration**: Links to Instagram, Facebook, and Yelp
- **Smooth Scrolling**: Anchor-based navigation to service sections
- **Clean UI**: Minimalist black and white color scheme

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page composition
│   └── globals.css         # Global styles and Tailwind setup
├── components/
│   └── layout/
│       ├── header.tsx      # Navigation header with mobile menu
│       ├── hero.tsx        # Image carousel component
│       ├── business-info.tsx   # Contact and location info
│       ├── services.tsx    # Services grid display
│       ├── social-media.tsx    # Social media links
│       └── footer.tsx      # Footer with business info
public/
└── images/                 # Hero carousel images
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Adding Hero Images

The hero carousel expects 4 images in the `public/images/` directory:
- `hero-1.jpg`
- `hero-2.jpg`
- `hero-3.jpg`
- `hero-4.jpg`

Replace the placeholder gradients by adding your own images to this directory.

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **React**: 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (via next/font)

## Key Components

### Header
- Fixed positioning with shadow
- Responsive mobile menu
- Navigation links to service sections
- Call-to-action "Book now" button

### Hero
- Auto-rotating carousel (5-second intervals)
- Manual navigation with arrows
- Slide indicators
- Smooth transitions

### Services
- Grid layout (2 columns on desktop)
- Four service categories with descriptions
- Hover effects for better UX

### Footer
- Three-column layout (responsive)
- Business information
- Contact details
- Operating hours

## Customization

### Colors
Update the color scheme in `src/app/globals.css`:
```css
:root {
  --background: #ffffff;
  --foreground: #000000;
}
```

### Business Information
Update business details in the respective components:
- Address: `src/components/layout/business-info.tsx`
- Phone: `src/components/layout/business-info.tsx`
- Hours: `src/components/layout/footer.tsx`
- Social links: `src/components/layout/social-media.tsx`

### Services
Modify the services array in `src/components/layout/services.tsx` to add, remove, or update service offerings.

## Build for Production

```bash
npm run build
npm start
```

## Code Quality

```bash
# Run ESLint
npm run lint

# Type checking
npx tsc --noEmit
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Tailwind CSS](https://tailwindcss.com/docs)

## License

This is a portfolio/educational project cloning the design of Valley Nail Bar.
