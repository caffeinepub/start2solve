# Component Organization

This directory contains all React components for the Start2Solve website, organized by purpose and reusability.

## Folder Structure

### `/components/sections`
Page-specific section components that compose major parts of pages:
- `Header.tsx` - Sticky navigation header with logo and menu
- `FooterLinks.tsx` - Footer with links, social media, and contact info
- `HomeHero3D.tsx` - 3D hero section with Three.js animation
- `ServicesGrid.tsx` - Services overview grid with cards
- `ProductShowcase.tsx` - Products showcase section
- `TrustSection.tsx` - Why Start2Solve / trust building section
- `CTASection.tsx` - Call-to-action section with buttons
- `ProcessTimeline.tsx` - How we work process timeline
- `ContactForm.tsx` - Contact form with validation
- `ComingSoonProduct.tsx` - Coming soon product display

### `/components/ui`
Reusable UI components and shadcn/ui components:
- `PrimaryCTA.tsx` - Primary CTA button with ripple effect
- `AnimatedCard.tsx` - Card wrapper with hover animations
- `InteractiveProductCard.tsx` - 3D flip card for products
- `LoadingSpinner.tsx` - Loading indicator
- `PageTransition.tsx` - Page transition wrapper
- Shadcn/ui components (read-only, do not modify)

### `/components/layout`
Layout-related components:
- `MetaTags.tsx` - SEO meta tags manager

## Naming Conventions

- **Components**: PascalCase (e.g., `HomeHero3D`, `ServicesGrid`)
- **Files**: Match component name with `.tsx` extension
- **CSS Classes**: Use Tailwind utilities; custom classes in kebab-case

## Best Practices

1. Keep components focused on a single responsibility
2. Use TypeScript interfaces for props
3. Leverage Tailwind for styling
4. Import UI components from `@/components/ui`
5. Use semantic HTML5 elements
6. Ensure accessibility with ARIA labels
7. Optimize images with proper alt text
8. Implement responsive design mobile-first
