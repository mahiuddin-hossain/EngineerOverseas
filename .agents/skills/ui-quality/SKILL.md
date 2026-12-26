---
name: ui-quality
description: UI Quality and Responsive Design Guidelines for Engineer Overseas. Use when creating or reviewing UI components, layouts, responsive design, alignment, spacing, icons, and browser render verification.
---

# UI Quality & Responsive Design Guidelines

Use this skill when designing, building, or reviewing any web interface or component for Engineer Overseas.

## 1. Responsive Viewport Checkpoints

Every screen or component must be verified across the following standard breakpoints:

- **360px & 390px** (Mobile)
- **768px** (Tablet)
- **1024px** (Small Desktop / Laptop)
- **1366px** (Standard Desktop)
- **1920px** (Large Monitor)

## 2. Spacing & Measurement Consistency

- Always use tokenized CSS spacing variables:
  - `--space-3xs`: 0.25rem (4px)
  - `--space-2xs`: 0.5rem (8px)
  - `--space-xs`: 0.75rem (12px)
  - `--space-sm`: 1rem (16px)
  - `--space-md`: 1.5rem (24px)
  - `--space-lg`: 2rem (32px)
  - `--space-xl`: 3rem (48px)
  - `--space-2xl`: 4rem (64px)
- Ensure consistent component padding (e.g. Buttons `--space-xs` vertically, `--space-sm` horizontally; Cards `--space-md` inner padding).

## 3. Typography & Sizing

- Use standard modular typography variables (`--font-size-xs` to `--font-size-3xl`).
- Ensure readable line-heights (`1.2` for headings, `1.5` to `1.6` for body text).
- Use `clamp()` for fluid headings where appropriate (e.g., `clamp(1.5rem, 4vw, 2.5rem)`).

## 4. Layout & Container Rules

- Container max-width: `--container-max-w` (default: 1200px).
- Always wrap main content in responsive containers with padding (`--space-sm` minimum side padding on mobile).
- Flex items: apply `min-width: 0` to prevent flex items from overflowing their parents when rendering text or long content.
- CSS Grid: use `minmax(0, 1fr)` or auto-fit with `minmax(min(100%, 280px), 1fr)`.

## 5. Horizontal Overflow Prevention

- Check for horizontal scrollbars on mobile viewports (360px & 390px).
- Common causes of overflow:
  - Fixed px widths (e.g., `width: 500px`). Change to `max-width: 100%`.
  - Unwrapped long text or URLs. Apply `overflow-wrap: break-word;` or `word-break: break-word;`.
  - Wide tables or images without `max-width: 100%`. Wrap tables in overflow containers.
- **Rule**: Never use `overflow-x: hidden` on `html` or `body` to hide overflow problems. Fix the underlying layout width.

## 6. Icons & Visual Hierarchy

- Icons must use **Lucide SVG icons** (`<i data-lucide="..."></i>` or `<span data-lucide="..."></span>`).
- Do NOT use emojis as UI icons in buttons, navigation, headers, or data tables.
- Keep icon sizes standardized (16px small, 20px default, 24px large).

## 7. Verification Checklist

Before marking any UI task as complete:
1. Verify browser rendering (via Playwright or browser inspection) on mobile (390px) and desktop (1366px).
2. Confirm zero horizontal scrollbar on 360px/390px.
3. Confirm button touch targets are at least 44x44px on touch viewports.
4. Verify color contrast complies with WCAG AA (text vs background).
5. Check browser console for errors or missing resources.
