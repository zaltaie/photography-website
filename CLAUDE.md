# CLAUDE.md

This file provides guidance for AI assistants working on the photography website project.

## Project Overview

This is a photography portfolio/showcase website. The repository is currently in its initial state with no source files yet committed. Use this document as the authoritative reference for conventions and workflows as the project is built out.

## Repository State

The repository was initialized with this CLAUDE.md as the first commit. When source files are added, update this document to reflect the actual stack, structure, and conventions in use.

## Expected Project Structure

A photography website typically follows one of these patterns. The chosen structure should be documented here once decided:

```
photography-website/
├── CLAUDE.md               # This file
├── README.md               # User-facing documentation
├── package.json            # Node.js dependencies and scripts
├── .env.example            # Environment variable template (never commit .env)
├── .gitignore
├── public/                 # Static assets served directly
│   └── images/             # Photography assets
├── src/                    # Source code
│   ├── components/         # Reusable UI components
│   ├── pages/              # Page-level components or routes
│   ├── styles/             # CSS/SCSS/Tailwind configuration
│   └── lib/                # Utility functions and helpers
└── tests/                  # Test files mirroring src/ structure
```

## Development Workflow

### Branch Strategy

- Default branch: `main`
- Feature branches: `feature/<description>`
- Claude AI branches: `claude/<description>-<session-id>` (required naming for AI-assisted work)
- Never push directly to `main`

### Git Commit Conventions

Use conventional commits format:

```
<type>(<scope>): <short description>

<optional body>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
```
feat(gallery): add lightbox image viewer
fix(nav): correct mobile menu z-index overlap
docs: update CLAUDE.md with build instructions
```

### Development Commands

Once the project is initialized, document the commands here. Typical patterns:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Run linter
npm run lint

# Build for production
npm run build
```

**Always run linting and tests before committing.**

## Tech Stack

To be determined and documented here once the project is initialized. Common choices for photography websites:

- **Framework**: Next.js, Astro, or plain HTML/CSS
- **Styling**: Tailwind CSS, CSS Modules, or SCSS
- **Image handling**: Next.js Image optimization, Cloudinary, or similar CDN
- **Hosting**: Vercel, Netlify, or similar

When a stack is chosen, update this section with the actual technologies in use.

## Code Conventions

### General Rules

- Prefer explicit over implicit code
- Keep functions small and single-purpose
- Co-locate related files (component + styles + tests in same directory)
- Use descriptive variable and function names; avoid abbreviations

### File Naming

- Components: `PascalCase.tsx` (e.g., `GalleryGrid.tsx`)
- Utilities: `camelCase.ts` (e.g., `formatDate.ts`)
- Pages: `kebab-case` or framework convention (e.g., `about.tsx` or `about/page.tsx`)
- Test files: `<name>.test.ts` or `<name>.spec.ts` co-located with source

### TypeScript (if used)

- Enable strict mode (`"strict": true` in tsconfig)
- Define types for all function parameters and return values
- Prefer `interface` for object shapes, `type` for unions and primitives
- Avoid `any`; use `unknown` when type is genuinely unknown

### CSS/Styling

- Use CSS custom properties (variables) for colors, spacing, and typography
- Mobile-first responsive design
- Follow BEM naming if using plain CSS classes

### Image Handling

- Never commit large binary image files; use Git LFS or external storage
- Provide alt text for all images (accessibility requirement)
- Use appropriate formats: WebP for photos, SVG for icons/logos
- Implement lazy loading for gallery images

## Environment Variables

Document all required environment variables in `.env.example`. Never commit `.env` files containing secrets.

```bash
# Example .env.example structure
# Photography CMS API
CMS_API_URL=
CMS_API_KEY=

# Image CDN
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

## Testing

- Write tests for utility functions and critical business logic
- Test components for rendering and user interaction
- Aim for meaningful coverage on core functionality, not 100% coverage for its own sake
- Run the full test suite before opening a pull request

## AI Assistant Guidelines

When working on this repository as an AI assistant:

1. **Read before editing**: Always read existing files before modifying them
2. **Minimal changes**: Make only the changes necessary to fulfill the request
3. **Check for tests**: Run existing tests after making changes; fix any failures
4. **Update this file**: Keep CLAUDE.md current when project structure or conventions change
5. **No secrets**: Never commit API keys, tokens, or credentials
6. **Commit often**: Make focused, atomic commits with descriptive messages
7. **Branch discipline**: Develop on the designated feature branch; never push to `main` directly
8. **Image assets**: Do not commit large images; use placeholders or CDN references during development
9. **Accessibility**: Ensure all interactive elements are keyboard-navigable and screen-reader friendly
10. **Performance**: Photography sites are image-heavy; prioritize lazy loading, proper image sizing, and caching

## Pull Request Process

1. Ensure all tests pass and linting is clean
2. Write a clear PR description explaining what changed and why
3. Reference any related issues
4. Keep PRs focused; avoid mixing unrelated changes

## Common Pitfalls

- Large image files accidentally committed to git (use `.gitignore` and Git LFS)
- Missing `alt` text on `<img>` elements
- Forgetting to handle loading and error states for async image fetching
- Not testing on mobile viewports for gallery layouts
- Hardcoded colors or spacing instead of CSS variables
