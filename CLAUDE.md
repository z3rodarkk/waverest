# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application with React 19, using the App Router architecture. The project uses Tailwind CSS v4 for styling and Biome for linting/formatting instead of ESLint/Prettier.

**Critical:** This Next.js version (16.2.12) has breaking changes from earlier versions. Always check `node_modules/next/dist/docs/` for current API documentation before writing code.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code with Biome
npm run lint

# Format code with Biome
npm run format
```

## Architecture

### File Structure
- **src/app/** - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with font configuration (Geist Sans, Geist Mono)
  - `page.tsx` - Home page component
  - `globals.css` - Global Tailwind styles

### Key Technologies
- **Next.js 16** with App Router (not Pages Router)
- **React 19** - Latest React version with new features
- **Tailwind CSS v4** - Using `@tailwindcss/postcss` plugin
- **TypeScript** - Strict mode enabled
- **Biome** - Replaces ESLint and Prettier for linting/formatting

### TypeScript Configuration
- Path alias: `@/*` maps to `./src/*`
- JSX runtime: `react-jsx` (no need to import React in components)
- Strict mode enabled

### Styling
- Uses Tailwind CSS v4 with PostCSS
- Dark mode support via `dark:` classes
- Custom CSS variables for fonts: `--font-geist-sans`, `--font-geist-mono`

## Code Quality

This project uses **Biome** instead of ESLint/Prettier:
- Biome handles both linting and formatting
- React and Next.js domains enabled for framework-specific rules
- Auto-organize imports enabled
- 2-space indentation

Run `npm run lint` before committing. Use `npm run format` to auto-fix formatting issues.
