# Changelog Template

A minimal changelog template built using Next.js. Used to showcase product releases, features, and bug fixes in chronological order.

## Features

- ✨ **Timeline Design** - Visual timeline with dates and versions
- 🌙 **Dark Mode** - Automatic theme switching
- 📱 **Responsive** - Optimized for all devices
- 🔄 **MDX Support** - Write changelog entries in MDX
- ⚡ **Fast** - Built with Next.js 15 and React Server Components

## Project Structure

```
changelog-template/
├── app/                    # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   ├── metadata.ts
│   └── opengraph-image.tsx
├── components/             # React components
│   ├── ui/                 # UI components
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/                    # Utilities
├── public/                 # Static assets
```

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Run development server:

```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Scripts

- `pnpm dev` - Development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run linting

## Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **UI**: shadcn/ui components
- **TypeScript**: Full type safety

## License

MIT License
