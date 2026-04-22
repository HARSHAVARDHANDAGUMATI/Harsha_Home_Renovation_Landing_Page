# Aurora Renovations Landing Page

A premium, responsive home renovation landing page built with React and Vite.

This project was designed to showcase a modern interior design and renovation brand with a polished user experience, strong calls to action, interactive hero media, project storytelling, and a conversion-focused lead form.

## Overview

The website highlights:

- a premium hero section with renovation-focused messaging
- service categories for kitchen, bedroom, living room, bathroom, and planning
- a before/after interactive comparison section
- a filterable project gallery
- animated statistics and social proof
- testimonials and FAQ content
- a validated contact form for lead generation
- dark/light mode support
- responsive layouts for desktop, tablet, and mobile

## Features

- Sticky navigation with section-based flow
- Premium hero composition with layered renovation imagery
- Custom before/after comparison slider
- Filterable gallery cards
- Interactive carousel controls
- Animated counters
- Form validation using `react-hook-form` and `yup`
- Toast feedback for form submission
- Scroll-to-top helper
- Mobile-friendly hero and content layout
- Error boundary for safer runtime behavior

## Tech Stack

- `React 19`
- `Vite`
- `CSS`
- `react-hook-form`
- `yup`
- `react-icons`
- `react-hot-toast`

## Project Structure

```text
src/
  animations/       Shared animation variants
  components/
    common/         Reusable UI primitives
    layout/         Navbar, footer, scroll helpers
    ui/             Feature-specific UI controls
  context/          Theme context
  data/             Static content for sections
  hooks/            Custom React hooks
  pages/            Page-level composition
  sections/         Landing page sections
  utils/            Constants, helpers, validators
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Run lint checks

```bash
npm run lint
```

## Scripts

- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint checks

## Design Notes

This project was built to feel premium and editorial while still being practical for a renovation brand. The UI focuses on:

- elegant typography
- warm neutral backgrounds with rich accent colors
- strong visual hierarchy
- image-led storytelling
- conversion-friendly CTA placement
- clean reusable section architecture

## Form Validation

The contact form validates:

- name
- email
- phone number
- project type
- budget range
- project notes

Validation rules are defined in:

- `src/utils/validators.js`

## Key Files

- `src/pages/Home.jsx` - main landing page composition
- `src/sections/Hero/Hero.jsx` - hero section
- `src/sections/Gallery/Gallery.jsx` - filterable gallery
- `src/sections/Contact/ContactForm.jsx` - lead form
- `src/components/ui/BeforeAfterSlider.jsx` - custom comparison slider
- `src/components/layout/Navbar.jsx` - navigation and theme controls
- `src/App.css` - primary styling and responsive behavior

## Deployment

This project can be deployed easily on platforms such as:

- Vercel
- Netlify
- GitHub Pages with a Vite-compatible setup

For deployment, make sure the production build completes successfully:

```bash
npm run build
```

## Status

This project is production-ready for portfolio, demonstration, and GitHub showcase purposes.

## Author

Built by Harsha.
