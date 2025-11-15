# CLAUDE.md - AI Assistant Guide for hpweb

> Last Updated: 2025-11-15
> Project: Pool Heat Pump Landing Page
> Status: Early Development Stage

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Codebase Structure](#codebase-structure)
3. [Technology Stack](#technology-stack)
4. [Development Workflows](#development-workflows)
5. [Coding Conventions](#coding-conventions)
6. [Key Files Reference](#key-files-reference)
7. [Common Tasks](#common-tasks)
8. [Important Notes for AI Assistants](#important-notes-for-ai-assistants)

---

## Project Overview

**Project Name:** hpweb
**Purpose:** Landing page for pool heat pumps
**Type:** Single-page web application
**Current State:** Initial setup with minimal "Hello World" component
**Total Lines of Code:** ~3,647 (mostly dependencies)

### Project Goals
- Create an engaging landing page for pool heat pump products
- Provide product information and features
- Capture leads through forms/CTAs
- Mobile-responsive design
- Fast loading times and optimal performance

---

## Codebase Structure

```
/home/user/hpweb/
├── public/                 # Static assets served as-is
│   └── vite.svg           # Vite logo (favicon)
│
├── src/                   # Source code directory
│   ├── assets/            # Project assets (images, icons)
│   │   └── react.svg      # React logo
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles (Tailwind import)
│
├── .git/                  # Git repository
├── .gitignore             # Git ignore patterns
├── eslint.config.js       # ESLint configuration (flat config)
├── index.html             # HTML entry point
├── package.json           # Project dependencies and scripts
├── package-lock.json      # Locked dependency versions
├── postcss.config.js      # PostCSS configuration
├── README.md              # Vite + React template documentation
└── vite.config.js         # Vite bundler configuration
```

### Directory Purposes

- **`/public`**: Static assets that don't require processing (favicons, robots.txt, etc.)
- **`/src`**: All application source code
- **`/src/assets`**: Images, logos, and other media files
- **`/src/components`**: ⚠️ Not yet created - place all React components here
- **`/dist`**: Build output directory (git-ignored, created by `npm run build`)

---

## Technology Stack

### Core Dependencies (Production)

| Package | Version | Purpose |
|---------|---------|---------|
| **React** | 19.1.1 | UI library (latest stable) |
| **React DOM** | 19.1.1 | React renderer for web |
| **Lucide React** | 0.553.0 | Icon library (tree-shakeable SVG icons) |

### Development Tools

| Tool | Version | Purpose |
|------|---------|---------|
| **Vite** | 7.1.7 | Build tool and dev server |
| **Tailwind CSS** | 4.1.17 | Utility-first CSS framework (v4) |
| **ESLint** | 9.36.0 | Code linting and quality |
| **PostCSS** | 8.5.6 | CSS transformation |
| **Autoprefixer** | 10.4.21 | CSS vendor prefixing |

### Notable Technology Choices

1. **React 19**: Latest stable version with improved concurrent features
2. **Tailwind CSS v4**: New PostCSS-based architecture (no traditional config file)
3. **ESLint v9**: Flat config format (modern approach)
4. **Vite v7**: Lightning-fast HMR and build performance
5. **ES Modules**: Modern module system (`"type": "module"`)

---

## Development Workflows

### Starting Development Server

```bash
npm run dev
```

- Starts Vite dev server (usually on port 5173)
- Hot Module Replacement (HMR) enabled
- Fast Refresh for React components
- Access at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

- Creates optimized production bundle in `/dist` directory
- Minifies JavaScript and CSS
- Optimizes assets
- Tree-shakes unused code

### Previewing Production Build

```bash
npm run preview
```

- Serves the production build locally
- Test before deploying
- Simulates production environment

### Linting Code

```bash
npm run lint
```

- Runs ESLint on all files
- Checks for code quality issues
- Enforces React Hooks rules
- Verifies Fast Refresh compatibility

---

## Coding Conventions

### File Naming

- **Components**: PascalCase (e.g., `Header.jsx`, `HeroSection.jsx`)
- **Utilities**: camelCase (e.g., `formatPrice.js`, `apiClient.js`)
- **CSS**: kebab-case (e.g., `custom-styles.css`)
- **Constants**: UPPER_SNAKE_CASE in files (e.g., `API_ENDPOINTS`)

### Component Structure

**Preferred Pattern:**
```jsx
// HeroSection.jsx
import { ComponentName } from 'lucide-react'

export default function HeroSection() {
  // Hooks at the top

  // Event handlers

  // Render logic
  return (
    <section className="...">
      {/* Component JSX */}
    </section>
  )
}
```

**Guidelines:**
- Use functional components (no class components)
- Default exports for components
- Named exports for utilities
- Keep components focused and single-responsibility
- Extract reusable logic into custom hooks

### Styling Conventions

**Tailwind CSS Utility-First Approach:**

```jsx
// ✅ GOOD - Utility classes
<div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
  <h1 className="text-4xl font-bold text-gray-800">Title</h1>
</div>

// ❌ AVOID - Inline styles (use only for dynamic values)
<div style={{ display: 'flex', backgroundColor: '#f0f0f0' }}>
```

**Class Organization:**
1. Layout (flex, grid, position)
2. Spacing (margin, padding)
3. Sizing (width, height)
4. Typography (font, text)
5. Colors (bg, text, border)
6. Effects (shadow, opacity, transform)

### Import Order

1. React imports
2. Third-party libraries
3. Components
4. Utilities/helpers
5. Assets
6. Styles

```jsx
// Example
import { useState } from 'react'
import { Waves } from 'lucide-react'
import Header from './components/Header'
import { formatPrice } from './utils/format'
import logo from './assets/logo.svg'
import './index.css'
```

### React 19 Specific

- Use `createRoot` (not legacy `ReactDOM.render`)
- Leverage automatic batching
- Use `useTransition` for non-urgent updates
- Use `useDeferredValue` for heavy computations

---

## Key Files Reference

### `/index.html`
- HTML entry point
- Loads `/src/main.jsx` as ES module
- Minimal boilerplate
- Mount point: `<div id="root"></div>`

### `/src/main.jsx`
- JavaScript entry point
- Initializes React app with `createRoot`
- Renders `<App />` in StrictMode
- Imports global CSS

### `/src/App.jsx`
- Main application component
- Currently displays "Hello World" placeholder
- Will become the root component orchestrating the landing page

### `/src/index.css`
- Global styles
- Single line: `@import "tailwindcss";`
- Tailwind v4 uses CSS-based configuration

### `/vite.config.js`
- Vite bundler configuration
- Minimal setup with React plugin
- No custom aliases or optimizations yet

### `/eslint.config.js`
- ESLint flat config (v9 format)
- React Hooks rules enabled
- React Refresh rules enabled
- Ignores `dist/` directory

### `/postcss.config.js`
- PostCSS configuration
- Tailwind v4 PostCSS plugin
- Autoprefixer for browser compatibility

### `/package.json`
- Project metadata and dependencies
- NPM scripts for dev, build, lint, preview
- ES module type declaration

---

## Common Tasks

### Adding a New Component

1. Create file in `/src/components/` (create directory if needed)
2. Use PascalCase naming: `ComponentName.jsx`
3. Follow functional component pattern
4. Default export the component
5. Import and use in `App.jsx` or parent component

```bash
# Example structure to create
mkdir -p src/components
touch src/components/Header.jsx
touch src/components/HeroSection.jsx
touch src/components/Features.jsx
touch src/components/Footer.jsx
```

### Adding Icons

Using Lucide React (already installed):

```jsx
import { Waves, Zap, ThermometerSun } from 'lucide-react'

<Waves className="w-16 h-16 text-blue-500" />
```

Browse icons: https://lucide.dev/icons

### Installing New Dependencies

```bash
# Production dependency
npm install package-name

# Development dependency
npm install --save-dev package-name
```

**Always run `npm install` after pulling changes**

### Adding Custom Tailwind Configuration

Tailwind v4 uses CSS-based configuration. Add to `/src/index.css`:

```css
@import "tailwindcss";

@theme {
  --color-brand-blue: #0066cc;
  --font-family-heading: 'Inter', sans-serif;
}
```

### Managing Environment Variables

Create `.env` file (not created yet):

```bash
# .env (git-ignored by default if named *.local)
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=UA-XXXXX-X
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

### Git Workflow

**Branch Naming Convention:**
- Feature: `claude/claude-md-*` (Claude Code branches)
- Other: `feature/description`, `fix/description`

**Commit Messages:**
- Use clear, descriptive messages
- Start with verb (Add, Fix, Update, Remove)
- Reference issue numbers if applicable

```bash
# Example workflow
git add .
git commit -m "Add hero section component with CTA"
git push -u origin branch-name
```

---

## Important Notes for AI Assistants

### Project State Awareness

- **Early Stage**: This is a greenfield project with minimal code
- **No Testing Framework**: Tests need to be added (consider Vitest)
- **No Routing**: Single-page app currently (may need React Router)
- **No State Management**: Consider adding Context API, Zustand, or Redux if needed
- **No API Integration**: No data fetching library (consider TanStack Query)

### What Needs to Be Built

The project currently has only a placeholder component. Expected components:

1. **Header/Navigation** - Logo, menu, CTA button
2. **Hero Section** - Main headline, value proposition, primary CTA
3. **Features Section** - Heat pump benefits and features
4. **Product Details** - Technical specifications
5. **How It Works** - Process explanation
6. **Testimonials** - Social proof
7. **FAQ** - Common questions
8. **Contact/CTA Section** - Lead capture form
9. **Footer** - Links, legal, contact info

### Technology-Specific Considerations

**React 19 Features to Leverage:**
- Use Suspense for lazy loading components
- Use `useTransition` for smooth UI transitions
- Use Server Components if backend is added

**Tailwind v4 Differences:**
- No `tailwind.config.js` file (CSS-based config)
- Uses `@import "tailwindcss"` instead of directives
- Theme customization in CSS with `@theme`
- May need to adapt old Tailwind v3 examples

**Vite-Specific:**
- Use `import.meta.env` for environment variables (not `process.env`)
- Assets in `/public` are served at root
- Dynamic imports create separate chunks
- Use `?url` suffix for asset URLs: `import logo from './logo.svg?url'`

### Best Practices for AI Assistants

1. **Always Read Before Write**: Use `Read` tool before modifying files
2. **Prefer Editing Over Creating**: Use `Edit` tool for existing files
3. **Maintain Consistency**: Follow existing patterns in the codebase
4. **Tailwind-First**: Don't add custom CSS unless absolutely necessary
5. **Component Composition**: Break large components into smaller, reusable ones
6. **Accessibility**: Add proper ARIA labels and semantic HTML
7. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
8. **Performance**: Lazy load components, optimize images, minimize bundle size
9. **ESLint Compliance**: Ensure code passes linting before committing
10. **Git Hygiene**: Clear commit messages, focused commits

### File Creation Guidelines

**DO Create:**
- React components in `/src/components/`
- Utility functions in `/src/utils/`
- Custom hooks in `/src/hooks/`
- API clients in `/src/api/` or `/src/services/`
- Constants in `/src/constants/`

**DO NOT Create (unless requested):**
- Markdown documentation files
- README updates (unless specifically asked)
- Configuration files (already set up)
- Build artifacts (handled by Vite)

### Debugging Tips

**Vite Dev Server Issues:**
- Check port 5173 availability
- Clear Vite cache: `rm -rf node_modules/.vite`
- Restart dev server

**ESLint Errors:**
- Check unused imports
- Verify React Hook dependencies
- Ensure Fast Refresh compatibility

**Tailwind Not Working:**
- Verify `@import "tailwindcss"` in `index.css`
- Check PostCSS config
- Restart dev server after config changes

**Build Failures:**
- Check for console errors in components
- Verify all imports resolve
- Run `npm run lint` first

### Security Considerations

- Sanitize user inputs (especially in forms)
- Validate data on both client and server
- Use HTTPS in production
- Don't commit sensitive keys (use environment variables)
- Implement CORS properly if adding API
- Use CSP headers in production

### Performance Optimization

- Code split with lazy imports: `const Component = lazy(() => import('./Component'))`
- Optimize images (use WebP, proper sizing)
- Minimize bundle size (check with `npm run build`)
- Use React.memo for expensive components
- Debounce/throttle user inputs
- Implement virtual scrolling for long lists

### Accessibility Checklist

- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<footer>`)
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Color contrast ratios (WCAG AA minimum)
- Screen reader testing

### SEO Optimization

**Add to index.html:**
```html
<title>Pool Heat Pumps - Efficient Pool Heating Solutions</title>
<meta name="description" content="...">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
<meta name="twitter:card" content="...">
```

**Additional Considerations:**
- Semantic heading hierarchy (h1 → h6)
- Structured data (JSON-LD)
- XML sitemap
- robots.txt
- Canonical URLs

---

## Quick Reference Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Package Management
npm install          # Install dependencies
npm install <pkg>    # Add production dependency
npm install -D <pkg> # Add dev dependency
npm update           # Update dependencies

# Git Operations
git status           # Check status
git add .            # Stage all changes
git commit -m "msg"  # Commit changes
git push -u origin <branch>  # Push to remote

# Useful Checks
ls -la src/          # List source files
cat package.json     # View dependencies
node --version       # Check Node version
npm --version        # Check npm version
```

---

## Change Log

### 2025-11-15 - Initial Setup
- Project initialized with Vite + React 19
- Tailwind CSS v4 configured
- ESLint configured with React rules
- Basic "Hello World" component created
- Git repository initialized
- CLAUDE.md created for AI assistant guidance

---

## Additional Resources

- **Vite Documentation**: https://vitejs.dev/
- **React 19 Documentation**: https://react.dev/
- **Tailwind CSS v4 Docs**: https://tailwindcss.com/
- **Lucide Icons**: https://lucide.dev/
- **ESLint Documentation**: https://eslint.org/

---

## Contact & Support

For questions about this codebase or development practices, refer to:
- Project README: `/home/user/hpweb/README.md`
- This file: `/home/user/hpweb/CLAUDE.md`

---

**End of CLAUDE.md** - Happy Coding! 🚀
