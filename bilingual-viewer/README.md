# Bilingual Viewer - Build Tool

This is the build tool project for the bilingual content viewer used by the `bilingual-reader` skill.

## Purpose

This project generates the standalone HTML viewer (`bundle.html`) that gets embedded into the skill's assets.

## Build Process

```bash
# Install dependencies
pnpm install

# Development mode
npm run dev

# Build for production
npm run build

# Bundle into single HTML file
npx parcel build index.html --dist-dir dist --no-source-maps
npx html-inline dist/index.html > bundle.html

# Copy to skill assets
cp bundle.html ../bilingual-content-analyzer/assets/viewer.html
```

## Tech Stack

- React 18 + TypeScript
- Vite (development)
- Parcel (production bundling)
- shadcn/ui + Tailwind CSS
- Radix UI primitives

## Output

- `bundle.html` - Single-file HTML with embedded React app (~330KB)
- This file is then copied to `bilingual-reader/assets/viewer.html`

## Note

This is a build tool project, not meant to be used directly by end users. The actual skill documentation is in the `bilingual-reader` directory.
