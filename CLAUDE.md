# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm start` - Run the development server on http://localhost:3000
- `npm run build` - Build for production to the `build` folder (Vite; hashed bundles go to `build/static/`)
- `npm run preview` - Serve the production build locally
- `npm test` - Run Vitest in watch mode; `npx vitest run` runs once (config in `vite.config.mjs`, setup in `src/setupTests.js`)
- `npm run lint` - Lint with ESLint (`eslint.config.mjs`)

### Image Optimization
- `npm run optimize-images` - Process and optimize all images in public/images (creates multiple sizes + WebP/AVIF formats)
- `npm run build:with-images` - Run image optimization before building for production

### Deployment
- No manual deploy command: Netlify deploys on push (`staging` → staging preview, `master` → production)

## Architecture

This is a React-based marketing website for KernaLabs, built with Vite and styled with Tailwind CSS. The site features a modern, performance-optimized single-page application with lazy loading and responsive design.

### Core Structure
- **App.jsx**: Root component that handles loading state, preloads critical assets, and renders Navbar and LandingPage
- **components/LandingPage.jsx**: Main landing page with hero section, therapeutic cards, team carousel, partners, and media sections
- **components/Navbar.jsx**: Navigation component with smooth scroll behavior
- **data/teamMembers.js**: Contains core team and advisor information
- **config/imageConfig.js**: Centralized image path configuration with responsive srcSet support
- **config/logoConfig.js**: Partner and media logo configurations

### Component Architecture
Key components follow a modular pattern:
- **AnimatedSection**: Wrapper for intersection-based animations
- **TeamCard/TherapeuticCard/MediaCard**: Specialized card components
- **DNACursorAnimation**: Lazy-loaded interactive DNA animation
- **Image/InstitutionLogo**: Optimized image components with lazy loading and srcSet support
- **hooks/useCarousel**: Custom hook for touch-enabled carousel functionality
- **hooks/useIntersectionAnimation**: Animation trigger based on viewport intersection

### Styling Architecture
- **Tailwind Configuration** (tailwind.config.js):
  - Custom colors: kerna-red (#EF0000), kerna-darkred (#B50000), kerna-darkblue (#0F1418), kerna-beige (#F5F1E8)
  - Font families: Inter (body), Work Sans (display)
  - Fluid typography with clamp() for responsive text scaling
  - Custom animations: fadeIn, fadeInUp, slideUp, scaleIn with staggered delays
  - Extended utilities for masks, carousel padding, and backdrop effects

### Image Optimization Strategy
- **scripts/optimize-images.js**: Sharp-based image processor that generates:
  - Multiple sizes for different device categories (team, logos, backgrounds, media)
  - Next-gen formats (WebP, AVIF) with lossy compression tuned for web delivery
  - Placeholder images for lazy loading
  - Automatic manifest generation for srcSet management
- After changing images, run `npm run optimize-images` and commit the originals, the generated variants and `src/config/imageManifest.json`. Keep the `*-placeholder.jpg` naming.
- The optimizer skips variants that already exist: delete obsolete variants before regenerating an image under the same filename.
- It never upscales: an original narrower than the smallest target width (e.g. a 288px portrait vs the 400px team width) gets `variants: []` in the manifest and is served as-is. That is correct, not a missed run.

### Performance Optimizations
- Lazy loading for non-critical components and images
- Preloading of critical assets during initial load
- Responsive image serving with srcSet and sizes attributes
- CSS-based animations using GPU-accelerated transforms
- Throttled scroll and resize event handlers

### Deployment Configuration
- Deployed via Netlify at https://kernalabs.ai; build command and publish directory are set in `netlify.toml`, which overrides the Netlify UI
- `master` auto-deploys to production; `staging` auto-deploys to a staging preview
- The kernalabs.ai custom domain is configured in Netlify, not in the repo
- Cache and security headers are configured in `public/_headers`; `/static/*` is cached as immutable, which is why Vite writes hashed bundles to `build/static/`
- Netlify builds with Node 22 from `.nvmrc`

## Conventions

- JavaScript/JSX with two-space indentation, semicolons and single quotes. PascalCase components (`TeamCard.jsx`), `use`-prefixed hooks, camelCase helpers. Prefer Tailwind classes in JSX; shared CSS utilities go in `src/index.css`.
- JSX only in `.jsx` files; read environment values from `import.meta.env`, not `process.env`.
- Tests live beside the code as `*.test.js` / `*.test.jsx` and use Vitest APIs (`vi.mock`, `vi.fn`, `vi.useFakeTimers`); check visible behavior and accessible roles.
- Before pushing, run `npm run lint`, `npx vitest run` and `npm run build`.
- Commits use short imperative subjects (e.g. `Remove team titles and unrendered bios from the site`), one focused change each.