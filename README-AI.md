# AI Development Guide

## 1. Project

- Stack: React + TypeScript + Vite.
- This is an e-commerce application, not only a static Figma clone.
- Architecture must support future Router, API, authentication, cart,
  Redux Toolkit and Redux Observable.
- Do not introduce those features until the current task requires them.

## 2. Design Sources

Before implementing UI:

1. Read `src/design/tokens/design-tokens.md`.
2. Inspect the relevant screenshot in `src/design/references/`.
3. Inspect available assets in `src/assets/`.

Rules:

- `design-tokens.md` is the primary source for measured values.
- Screenshots are visual references.
- Do not invent design values when measured values already exist.
- `src/design/` is documentation only.
- Never import reference screenshots into the application.

## 3. Architecture

Shared components:

- `src/components/common/` → generic reusable UI
- `src/components/layout/` → Header, Footer, Newsletter, etc.
- `src/components/product/` → reusable product-domain components

Pages:

- `src/pages/HomePage/`
- `src/pages/ProductDetailPage/`
- `src/pages/CategoryPage/`
- `src/pages/CartPage/`

Rule:

- Used across pages → `src/components/`
- Used only by one page → `src/pages/<Page>/components/`

Application logic:

- `routes/` → React Router
- `services/` → API/network layer
- `store/` → Redux Toolkit + Redux Observable
- `types/` → shared TypeScript types
- `hooks/` → reusable hooks
- `utils/` → pure helpers
- `constants/` → shared constants

Do not add architecture that the current task does not require.

## 4. Coding Rules

- Use React functional components and TypeScript.
- Define typed component props.
- Keep components focused on one responsibility.
- Repeated UI should be data-driven.
- Reuse existing components before creating new ones.
- Avoid duplicated JSX and styles.
- Avoid one giant `App.tsx` or page component.
- Keep API requests out of presentational components.
- Do not introduce global state when local state is sufficient.

Product/UI components should receive data through props and should not care
whether the data currently comes from mocks, API, or Redux.

## 5. Figma & Responsive Rules

- Prefer Flexbox, CSS Grid and normal document flow.
- Figma `top` and `left` values are reference coordinates, NOT CSS layout instructions.
- Avoid absolute positioning except for genuinely overlapping/decorative elements.
- Do not hard-code the app to the 390px or 1440px Figma frame.
- Use responsive containers and `max-width`.

Breakpoints:

- Mobile: < 768px
- Tablet: 768px–1023px
- Desktop: >= 1024px

Figma references:

- Mobile: 390px
- Desktop: 1440px
- Tablet has no dedicated Figma design.

Tablet should interpolate naturally between mobile and desktop.

Use provided assets from `src/assets/`.
Do not use random placeholders when the correct asset exists.

## 6. Scope & Workflow

Only implement what the current task requests.

If asked to implement Header, do not automatically implement Hero,
Redux, API, authentication, cart logic, or the entire Homepage.

For UI work:

1. Read this guide.
2. Read `design-tokens.md`.
3. Inspect the relevant Figma reference.
4. Inspect existing components/assets.
5. Implement only the requested section.
6. Verify Desktop and Mobile.
7. Run TypeScript/build/lint when appropriate.

Prefer incremental implementation:

Global styles
→ Container
→ Header
→ Hero
→ Brand section
→ ProductCard
→ Product sections
→ Dress Style
→ Reviews
→ Newsletter
→ Footer
→ Final responsive verification

Responsive correctness and maintainable code take priority over reproducing
a screenshot using brittle hard-coded coordinates.

## Design Implementation Principle

Do not translate Figma into CSS mechanically.

Figma measurements are design references, not instructions to hard-code every
position or dimension.

When implementing a section:

1. Understand the visual hierarchy and layout relationships first.
2. Identify reusable patterns:
   - container
   - flex/grid structure
   - gaps
   - padding
   - typography
   - responsive behavior
3. Implement those relationships using normal document flow, Flexbox or Grid.
4. Use exact Figma measurements where they represent intentional design rules,
   such as:
   - container width
   - spacing/gap
   - typography
   - button dimensions
   - card/image dimensions
   - border radius
5. Avoid reproducing screenshot coordinates with fixed top/left values.
6. Avoid fixed heights unless the design genuinely requires them.
7. Content should remain robust when text or data changes.
8. Use Figma measurements primarily to validate the result, not to construct
   the entire layout from coordinates.

Priority:

Design system
→ layout relationships
→ responsive behavior
→ reusable components
→ visual accuracy
→ pixel-level adjustment only when necessary

If multiple CSS approaches can reproduce the design, prefer the one that is
more maintainable and responsive.
