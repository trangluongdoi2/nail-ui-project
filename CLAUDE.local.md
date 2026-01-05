# Nail UI Project - Claude Code Rules

This file contains project-specific rules and guidelines for Claude Code when working on this project.

## Project Overview

- **Type**: Next.js 15 Frontend Application
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Framework**: React 19 with Next.js App Router

## Code Standards

### TypeScript
- Always use TypeScript for all new files
- Use strict type checking
- Prefer interfaces over types for object shapes
- Use `type` for unions, intersections, and utility types
- Avoid `any` - use `unknown` if type is truly unknown

### React & Next.js
- Use functional components with hooks
- Prefer Server Components by default (no 'use client' unless necessary)
- Use Client Components only when needed (interactivity, browser APIs, hooks like useState/useEffect)
- Follow Next.js App Router conventions
- Use Next.js built-in features (Image, Link, etc.) over standard HTML elements

### File Structure
```
src/
├── app/                 # Next.js App Router pages
│   ├── (routes)/       # Route groups
│   ├── api/            # API routes
│   └── layout.tsx      # Root layout
├── components/         # Reusable React components
│   ├── ui/            # Base UI components
│   └── features/      # Feature-specific components
├── lib/               # Utility functions and shared logic
├── hooks/             # Custom React hooks
├── types/             # TypeScript type definitions
└── styles/            # Global styles (if needed beyond globals.css)
```

### Naming Conventions
- **Files**: Use kebab-case for files (e.g., `user-profile.tsx`)
- **Components**: Use PascalCase for component names (e.g., `UserProfile`)
- **Functions**: Use camelCase for functions (e.g., `getUserData`)
- **Constants**: Use UPPER_SNAKE_CASE for constants (e.g., `API_BASE_URL`)
- **CSS Classes**: Use Tailwind utility classes; custom classes in kebab-case

### Styling with Tailwind
- Use Tailwind utility classes primarily
- Keep utility classes organized (layout → spacing → colors → typography)
- Use `@apply` sparingly in CSS files
- Leverage Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, etc.)
- Use CSS variables for theme colors (defined in `globals.css`)

### Component Guidelines
- Keep components small and focused (single responsibility)
- Extract reusable logic into custom hooks
- Use proper prop typing with TypeScript
- Include JSDoc comments for complex components
- Prefer composition over prop drilling

### Import Organization
```typescript
// 1. React and Next.js imports
import { useState } from 'react'
import Image from 'next/image'

// 2. Third-party libraries
import clsx from 'clsx'

// 3. Internal imports (use @ alias)
import { Button } from '@/components/ui/button'
import { getUserData } from '@/lib/api'
import type { User } from '@/types/user'

// 4. Relative imports
import { helper } from './helper'
```

### Performance
- Use Next.js Image component for all images
- Implement proper loading states
- Use React.memo() judiciously for expensive renders
- Leverage Next.js built-in optimizations
- Lazy load components when appropriate

### Error Handling
- Use error boundaries for component errors
- Implement proper error states in UI
- Log errors appropriately (consider error tracking service)
- Provide user-friendly error messages

### Testing (when implemented)
- Write tests for critical business logic
- Test components with user interactions
- Use React Testing Library patterns
- Aim for meaningful tests over coverage percentages

## Development Workflow

### Before Making Changes
- Understand the existing code structure
- Check for similar existing components/patterns
- Consider mobile responsiveness

### When Adding Features
- Follow existing patterns in the codebase
- Keep it simple - avoid over-engineering
- Ensure TypeScript types are correct
- Test in browser before considering complete

### Code Quality
- Run `npm run lint` before committing
- Fix TypeScript errors immediately
- Ensure responsive design works on mobile
- Check browser console for warnings

## Git Practices (when initialized)
- Write clear, descriptive commit messages
- Keep commits focused and atomic
- Don't commit node_modules or build artifacts
- Review changes before committing

## Don't Do
- Don't use `any` type without justification
- Don't disable ESLint rules without good reason
- Don't add dependencies without consideration
- Don't create unnecessary abstractions
- Don't ignore TypeScript errors
- Don't use inline styles (use Tailwind)
- Don't commit sensitive data or API keys

## Do
- Use semantic HTML elements
- Implement accessibility features (ARIA labels, keyboard navigation)
- Keep bundle size in mind
- Use environment variables for configuration
- Document complex logic
- Follow React and Next.js best practices
- Keep components reusable and maintainable

## Notes
- This is a simple, standard Next.js project
- Prioritize simplicity and maintainability
- Follow Next.js documentation for best practices
- Keep dependencies minimal and up to date
