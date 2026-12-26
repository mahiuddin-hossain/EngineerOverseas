# Project Rules & Guidelines for Engineer Overseas

Project: Engineer Overseas
Website: https://engineeroverseas.com

---

## 1. Architecture Guidelines

- **Stack**: Node.js (ES Modules), Express 5, EJS view engine, PostgreSQL (`pg` driver), Bootstrap 5, Vanilla JavaScript, HTML5, CSS3.
- **Security & Authentication**: JWT authentication stored in HTTP-only cookies, password hashing with `bcrypt`, rate limiting with `express-rate-limit`, file upload handling via `multer`.
- **Pattern**: Modular Monolith with Layered Architecture (`src/routes`, `src/controllers`, `src/services`, `src/repositories`, `src/middleware`, `src/utils`, `src/config`).
- **Data-Driven Flow (SSOT)**:
  - **Single Source of Truth**: Centralized PostgreSQL Database serves all data.
  - **Admin Panel (`src/routes/admin/`, `views/admin/`)**: Handles content creation, editing, and updating (Write/Update operations).
  - **Public Views (`src/routes/public/`, `views/public/`)**: Serves real-time dynamic data for Public Web View (Desktop) and Public Mobile View (Mobile/Tablet) using single responsive EJS view templates.
  - **Data Synchronicity**: Any update executed in the Admin Panel immediately reflects dynamically across all public mobile and desktop views without data duplication.
- **Templates**: All server-side rendering uses EJS. Keep business logic inside controllers/services, not inside EJS template tags.
- **Framework Constraint**: Do NOT introduce React, Next.js, Prisma, Redis, or unnecessary heavy frameworks. Reuse existing stack dependencies.

---

## 2. UI/UX & Design System Rules

- **Design System**: Use centralized CSS tokens in `public/css/tokens.css` and global rules in `public/css/global.css` / `public/css/responsive.css`.
- **Icons**:
  - Use **Lucide SVG icons** (`<i data-lucide="icon-name"></i>` or `<span data-lucide="icon-name"></span>`).
  - **NEVER** use emojis as UI icons.
  - Initialize icons cleanly using `lucide.createIcons()` or `public/js/app-icons.js`.
- **Spacing & Layout**:
  - Always use design token variables (`var(--space-xs)`, `var(--space-sm)`, `var(--space-md)`, `var(--space-lg)`, etc.) for margins and paddings.
  - Avoid arbitrary pixel values.
- **Visual Hygiene**: Avoid unnecessary heavy box shadows, neon gradients, redundant animations, or visual clutter. Keep interfaces clean, professional, and accessible.

---

## 3. Responsive Layout Rules

- **Target Viewports**:
  - `360px` (Small Mobile)
  - `390px` (Standard Mobile)
  - `768px` (Tablet)
  - `1024px` (Laptop / Small Desktop)
  - `1366px` (Standard Desktop)
  - `1920px` (Large Display)
- **Mobile-First**: Write base styles for small screens first, then expand layout using `@media (min-width: ...)`.
- **Box Sizing**: Global `box-sizing: border-box` is mandatory.
- **Flex & Grid Layout**: Use Flexbox and CSS Grid. Use `min-width: 0` on flex items to prevent flex item text overflow.
- **Overflow Protection**:
  - **NEVER** use global `overflow-x: hidden` on `body` or `html` to mask layout overflow bugs. Fix the element causing horizontal overflow.
  - Use `max-width: 100%`, fluid text `clamp()`, and appropriate grid/flex wrappers.
- **Visual Clipping & Overlap**: Ensure elements never overlap or clip text on small viewports.

---

## 4. Code Quality & Security Standards

- **Semantic HTML**: Use proper `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<button>`, and form elements.
- **Input Validation & Output Escaping**: Validate all incoming parameters/body fields on the backend. Escape untrusted output rendered in EJS (`<%= %>`).
- **Secrets & Hygiene**:
  - Store configuration in environment variables (`.env`).
  - Never commit `.env` or hardcoded credentials to Git.
  - Keep `node_modules` and upload directories out of version control.
- **Dependencies**: Re-use existing installed packages (`package.json`) before adding any third-party library.

---

## 5. Testing & Quality Assurance

- **Playwright**: Use Playwright (`npm run test:e2e`) for visual regression, responsive viewport audits, and browser error checks.
- **Viewports Audited**: Verify layout integrity at 390px, 768px, 1366px, and 1920px.
- **Console Audits**: Check for browser console errors, missing assets (404s), or broken form handlers.
- **Lighthouse**: Run Lighthouse audits (`npm run audit:lighthouse`) to ensure high scores in Performance, SEO, Accessibility, and Best Practices.
