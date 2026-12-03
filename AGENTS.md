<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design System — Professional Minimal UI

**Identity:** Hasnain Shahriar — Penetration Tester | Web Application Security | Reverse Engineering
**Philosophy:** Professional, minimal, eye-soothing. No gaming/hacker aesthetics, no neon glows, no excessive animations. Prioritize readability, whitespace, consistency.

### Color Tokens (CSS Variables)

All colors are defined as CSS custom properties on `:root/html.light` and `html.dark`:

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `--bg-main` | `#F8FAFC` | `#101827` | Page background |
| `--bg-secondary` | `#F1F5F9` | `#162032` | Alternate section backgrounds |
| `--bg-card` | `#FFFFFF` | `#172338` | Card/surface backgrounds |
| `--bg-elevated` | `#E2E8F0` | `#1E2D42` | Elevated surfaces, scrollbar thumb |
| `--accent-primary` | `#0F8B9D` | `#65C8D0` | Primary actions, links, highlights |
| `--accent-secondary` | `#1A9FB5` | `#85D8DF` | Secondary accents |
| `--text-main` | `#172033` | `#E8EEF6` | Body text, headings |
| `--text-muted` | `#5A6A7A` | `#8EA4B8` | Secondary text, descriptions |
| `--text-subtle` | `#8A9AB0` | `#6B8299` | Tertiary labels |
| `--border-subtle` | `rgba(15,139,157,0.12)` | `rgba(101,200,208,0.12)` | Borders, dividers |
| `--selection-bg` | `rgba(15,139,157,0.2)` | `rgba(101,200,208,0.2)` | Text selection |
| `--card-shadow` | soft shadow | deeper shadow | Card elevation |
| `--card-shadow-hover` | hover shadow | hover shadow | Card hover state |

**Rule:** Never use hardcoded hex/rgb values in JSX/Tailwind classes when a CSS variable exists. Always use `var(--token-name)`.

### Typography

- **Display font:** Space Grotesk (`--font-display`) — headings, branding
- **Body font:** Inter (`--font-sans`) — all body copy
- **Mono font:** JetBrains Mono (`--font-mono`) — code, tags, navigation labels
- Imported via `next/font/google` in `src/app/fonts.ts`

### Theme System

- Dual-theme: light (default) / dark toggle via `ThemeProvider` component
- State persisted in `localStorage("portfolio-theme")`
- Applied via `html.light` / `html.dark` class toggling
- Header uses `backdrop-blur-md` with semi-transparent background

### Section Navigation IDs

These section IDs must match between page.tsx and header/footer components:

| Nav Label | Section ID |
|---|---|
| About | `about` |
| Expertise | `expertise` |
| Tech Stack | `tools` |
| Projects | `projects` |
| Certifications | `certifications` |
| Research | `journey` |
| Contact | `contact` |

⚠️ The old `#specializations`, `#stack`, `#research` IDs were renamed to maintain nav consistency.

### Tailwind CSS Configuration

- Uses `@tailwindcss/turbopack` (v4) natively integrated by Next.js 16 Turbopack
- **Do NOT add a `postcss.config.mjs`** — this causes a build failure because PostCSS conflicts with Turbopack's native CSS processing
- Font variables are registered in `globals.css` via `@theme { ... }` block
- Custom utility classes (e.g., `.subtle-grid`) can be added directly in `globals.css`

### Forbidden Patterns

- Hardcoded color strings like `text-[#00E5C3]`, `bg-[#0B1112]`, `border-[#00E5C3]/15`
- Unnecessary gradient utilities with CSS variables (use solid colors or explicit linear-gradient syntax)
- Gaming/hacker aesthetic elements (matrix rain, scanlines, neon glows, glitch effects)
- Excessive animation durations (>300ms transitions)
- Adding new dependencies without justification
