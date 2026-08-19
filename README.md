# Waverest

A modern web agency page built with Next.js 16, React 19, and Tailwind CSS v4.

[See how could waverest look](https://www.figma.com/make/EOz9FfrzzC0leoprJmwbW8/Modern-Web-Agency-Website?t=fs24YNiUg9J0syqw-1).

## Tech Stack

- **Next.js 16.2.12** - App Router architecture
- **React 19** - Latest React with new features
- **Tailwind CSS v4** - Modern utility-first CSS
- **HeroUI** - UI component library
- **Framer Motion** - Animation library
- **Biome** - Fast linter and formatter (replaces ESLint/Prettier)
- **TypeScript** - Type-safe development
- **And more minor packages...**

## Features

- 🎨 Interactive grid background with cursor follow effect
- 🎯 Responsive design with custom Tailwind utilities
- ✨ Smooth animations and transitions
- 🌙 Dark mode support
- 📱 Mobile-first responsive layout
- 🎭 Custom Plus Jakarta Sans font
- 🧩 Component-based architecture

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Lint code with Biome
npm run format   # Format code with Biome
```

### Stripe Webhook Development

To test Stripe webhooks locally, run the Stripe CLI in a separate terminal:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles & theme
├── components/
│   ├── framer/         # Framer Motion components
│   ├── layout/         # Layout components
│   ├── parts/          # Page sections (Hero, Stack)
│   └── ui/             # Reusable UI components
└── public/             # Static assets
```

## Code Quality

This project uses **Biome** for linting and formatting:
- Automatic import organization
- React and Next.js specific rules
- Consistent 2-space indentation
- Run `npm run lint` before committing

## Development Notes

- Uses Next.js 16 App Router (not Pages Router)
- Path alias `@/*` maps to `./src/*`
- Custom CSS variables for theming in `globals.css`
- TypeScript strict mode enabled
- No React import needed in components (automatic JSX runtime)

## License

No license (**Private Source Code**).