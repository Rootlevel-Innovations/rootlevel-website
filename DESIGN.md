# Design Brief

**App**: Rootlevel Innovations — Odoo ERP & automation services marketing site
**Tone**: Premium consulting firm meets approachable tech — honest, conversational, lead-focused
**Differentiation**: Multi-CTA framework (Book/Email/WhatsApp), clear service hierarchy, no false claims, premium whitespace

## Palette (OKLCH)

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary (Navy) | 0.30 0.08 265 | 0.75 0.07 270 | Trust, main CTAs, headers |
| Accent (Warm Orange) | 0.60 0.17 40 | 0.65 0.16 38 | Energy, secondary CTAs, highlights |
| Secondary (Slate) | 0.42 0.02 260 | 0.30 0.04 265 | Muted companion, subtle text |
| Foreground | 0.12 0 0 | 0.93 0 0 | Primary text, high contrast |
| Card | 0.98 0 0 | 0.17 0.01 265 | Elevated surfaces, premium feel |
| Border | 0.88 0 0 | 0.24 0.01 265 | Subtle dividers, soft separations |
| Muted | 0.92 0 0 | 0.22 0.01 265 | Supporting text, disabled states |

## Typography

| Role | Font | Scale | Weight |
|------|------|-------|--------|
| Display | General Sans | 32–56px | 600–700 |
| Body | DM Sans | 14–16px | 400–500 |
| Mono | JetBrains Mono | 12–14px | 400 |

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | Navy primary bg, white text, shadow elevation | Navigation, brand presence |
| Hero | Light bg, navy headline, warm accent button | First impression, primary CTA |
| Services Grid | White cards, shadow-card, navy headings | Showcase core offerings |
| CTA Section | Navy bg, warm accent buttons, multi-path (Book/Email) | Lead generation emphasis |
| Footer | Dark navy, accessible gray text, secondary links | Trust markers, closing |

## Component Patterns

- **Buttons**: Primary (navy bg, white text), Secondary (accent bg), Outlined (border only), Ghost (text only)
- **Cards**: White bg, shadow-card, hover lift + border highlight in accent color
- **Forms**: Clean inputs with navy ring focus, warm accent submit button
- **Badges**: Accent bg for highlights, muted bg for metadata

## Motion & Interaction

- **Entrance**: Fade-in (0.4s) on scroll or page load for cards
- **Hover**: Subtle lift (shadow-elevated) + color shift to accent on interactive elements
- **Focus**: Navy ring (primary color) with 2px offset
- **Transitions**: All transitions use cubic-bezier(0.4, 0, 0.2, 1) for smooth, professional feel

## Spacing & Density

- **Gap units**: 8px, 16px, 24px, 32px (preferred over arbitrary values)
- **Card padding**: 24px–32px (premium whitespace)
- **Section margins**: 64px–96px vertical (breathing room between sections)
- **Mobile**: Reduce padding/margins by 25% below 768px

## Design Constraints

- No gradients on body copy — gradients only on headings and CTAs sparingly
- No neon or glow effects — depth through shadow hierarchy
- Card borders: none (rely on shadow and spacing)
- Radius: consistent 12px (0.75rem) for cards, buttons, inputs
- Dark mode: intentional color tuning (not inverted lightness)

## Accessibility

- All text meets AA+ contrast (0.12/0.93 light/dark foreground on backgrounds)
- Focus states visible with 2px navy ring
- CTA buttons: min 44px height for touch targets
- Semantic HTML with ARIA labels for forms

## Signature Detail

Premium whitespace + honest copy: every design choice (shadow, radius, spacing, accent color) earns its place. No decoration for decoration's sake. Leads should feel like they're talking to a knowledgeable partner, not reading a marketing brochure.
