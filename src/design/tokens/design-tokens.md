# Design Tokens

> Source: Figma  
> Project: Shop Web Practice Component  
> Rule: Values measured directly from Figma unless otherwise noted.

---

# 1. Typography

## Font Families

- Primary font: Satoshi
- Heading font: Integral CF
- Fallback font: Arial, sans-serif

## Hero Title

- Font family: Integral CF
- Font size - Desktop: 64px
- Font size - Mobile: 36px
- Font weight: 700
- Line height - Desktop: 64px
- Line height - Mobile: 34px
- Letter spacing: 0%

## Section Title

- Font family: Integral CF
- Font size - Desktop: 48px
- Font size - Mobile: 32px
- Font weight: 700
- Line height - Desktop: 100%
- Line height - Mobile: 100%
- Letter spacing: 0%

## Product Name

- Font family: Satoshi
- Font size - Desktop: 20px
- Font size - Mobile: 16px
- Font weight: 700
- Line height: 100%
- Letter spacing: 0%

## Product Price

- Font family: Satoshi
- Font size - Desktop: 24px
- Font size - Mobile: 20px
- Font weight: 700
- Line height: 100%
- Letter spacing: 0%

## Body Text

- Font family: Satoshi
- Font size - Desktop: 16px
- Font size - Mobile: 14px
- Font weight: 400
- Line height - Desktop: 22px
- Line height - Mobile: 20px
- Letter spacing: 0%

## Navigation

- Font family: Satoshi
- Font size: 16px
- Font weight: 400
- Line height: 100%
- Letter spacing: 0%

## Button Text

- Font family: Satoshi
- Font size: 16px
- Font weight: 500
- Line height: 100%
- Letter spacing: 0%

## Small / Caption Text

- Font family: Satoshi
- Font size - Desktop: 14px
- Font size - Mobile:
- Font weight: 400
- Line height: 100%
- Letter spacing: 0%

---

# 2. Colors

## Main Colors

- Primary: #000000
- Background: #FFFFFF
- Surface: #F2F0F1
- Surface Secondary:

## Text

- Text Primary: #000000
- Text Secondary: #00000099
- Text Muted:

## Border

- Border Primary: #0000001A
- Border Light:

## Status / Special

- Discount Text: #FF3333
- Discount Background: #FF33331A
- Rating Star: Yellow
- Error:
- Success:

---

# 3. Layout

## Desktop

- Figma frame width: 1440px
- Figma frame height: 4370px
- Content max-width: 1240px
- Page horizontal padding: 100px
- Section vertical spacing:

## Mobile

- Figma frame width: 390px
- Figma frame height: 4461px
- Page horizontal padding: 16px
- Section vertical spacing:

---

# 4. Grid

## Product Grid

- Desktop columns: 4
- Tablet columns: Not defined in Figma
- Mobile layout: Horizontal scroll / carousel
- Column gap - Desktop: 20px
- Column gap - Mobile: 16px
- Row gap: N/A for Homepage product carousel

## Product Card

### Desktop

- Card width: 296px
- Card height: ~444px

#### Product Image

- Width: 295px
- Height: 298px
- Border radius: 20px

### Mobile

- Card width: ~198px

#### Product Image

- Width: 198px
- Height: 200px
- Border radius: 13.42px

---

# 5. Spacing

## Common Spacing

- XS: 4px
- SM: 8px
- MD: 16px
- LG:
- XL:
- XXL: 64px

> Common spacing is derived from recurring values in the Figma design.
> Complete or normalize these tokens after all major sections are measured.

## Important Spacing

### Desktop

- Header horizontal gap: 40px
- Header to Hero: 24px
- Title to content: 55px
- Product image to product name: 16px
- Product name to rating: 8px
- Rating to price: 8px
- Section divider to next title: 64px

### Mobile

- Header horizontal padding: 16px
- Header hamburger to logo gap: 16px
- Header icon gap: 12px
- Title to content: 32px
- Product image to product name: 10px
- Product name to rating: 4px
- Rating to price: 4px
- Section to section:

## Hero Spacing

### Desktop

- Hero top padding: 103px
- Hero title to description: 32px
- Hero description to CTA button: 32px
- CTA button to statistics: 48px

### Mobile

- Hero top padding: 40px
- Hero title to description: 20px
- Hero description to CTA button: 24px
- CTA button to statistics: 20px

---

# 6. Border Radius

- Small:
- Medium:
- Large:

## Component Radius

- Product image - Desktop: 20px
- Product image - Mobile: 13.42px
- Button: 62px
- Discount badge: 62px
- Input / Search: 62px
- Category section - Desktop: 40px
- Category section - Mobile: 20px
- Category card: 20px
- Newsletter: 20px

---

# 7. Header

## Desktop

### Container

- Width: 1240px
- Height: 48px
- Top position in Figma: 62px
- Horizontal margin: 100px
- Main horizontal gap: 40px

### Logo

- Width: 160px
- Height: 22px

### Navigation

- Width: 321px
- Height: 22px
- Gap: 24px

### Search

- Width: 577px
- Height: 48px
- Border radius: 62px
- Inner gap: 12px
- Padding top: 12px
- Padding right: 16px
- Padding bottom: 12px
- Padding left: 16px

### Actions

- Width: 62px
- Height: 24px
- Gap: 14px

## Mobile

### General

- Page width: 390px
- Horizontal padding: 16px

### Hamburger

- Width: 24px
- Height: 24px
- Top position in Figma: 54px
- Left position in Figma: 16px

### Logo

- Width: 126px
- Height: 18px
- Top position in Figma: 57px
- Left position in Figma: 56px
- Hamburger to logo gap: 16px

### Actions

- Group width: 96px
- Group height: 24px
- Top position in Figma: 54px
- Left position in Figma: 278px
- Gap: 12px
- Right page margin: 16px

> Figma absolute top/left positions are reference measurements only.
> Implementation should prefer Flexbox/Grid instead of absolute positioning.

---

## Desktop

- Section width: 1440px
- Section height: 663px
- Hero top padding: 103px
- Content width: 596px
- Title max-width: 577px
- Title text box height: 173px
- Description max-width: 545px
- Description text box height: 33px
- Button width: 210px
- Button height: 52px

### Statistics

- Width: 596px
- Height: 74px
- Gap: 32px

### Internal Spacing

- Title to description: 32px
- Description to CTA button: 32px
- CTA button to statistics: 48px

## Mobile

- Section width: 390px
- Section height: 853px
- Horizontal padding: 16px
- Hero top padding: 40px
- Content width: 358px
- Title max-width: 315px
- Title text box height: 93px
- Description max-width: 358px
- Description text box height: 50px
- Button width: 358px
- Button height: 52px

### Statistics

#### First Row

- Width: 278px
- Height: 52px
- Alignment: space-between
- Layout: 200+ / 2,000+

#### Second Row

- Width: 103px
- Height: 48px
- Alignment: centered
- Layout: 30,000+

#### Statistics Layout

- Mobile layout: wrap
- First row: 2 items
- Second row: 1 centered item

### Internal Spacing

- Title to description: 20px
- Description to CTA button: 24px
- CTA button to statistics: 20px

# 9. Buttons

## Primary Button

### Desktop

- Width: 210px
- Height: 52px
- Padding: 16px 54px
- Gap: 12px
- Background: #000000
- Text color: #FFFFFF
- Border: none
- Border radius: 62px

### Mobile

- Width: 358px
- Height: 52px
- Padding: 16px 54px
- Gap: 12px
- Background: #000000
- Text color: #FFFFFF
- Border: none
- Border radius: 62px

## Secondary Button / View All

### Desktop

- Width: 218px
- Height: 52px
- Padding: 16px 54px
- Gap: 12px
- Background: #FFFFFF
- Text color: #000000
- Border: 1px solid #0000001A
- Border radius: 62px

### Mobile

- Width: 358px
- Height: 46px
- Padding: 16px 54px
- Gap: 12px
- Background: #FFFFFF
- Text color: #000000
- Border: 1px solid #0000001A
- Border radius: 62px

## Discount Badge

- Width: 58px
- Height: 28px
- Padding: 6px 14px
- Gap: 12px
- Text color: #FF3333
- Background: #FF33331A
- Border radius: 62px

# 10. Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: >= 1024px

## Reference Frames

- Mobile Figma reference: 390px
- Desktop Figma reference: 1440px

## Responsive Behavior

### Mobile

- Page horizontal padding: 16px
- Header navigation: hidden
- Search input: hidden / replaced by search icon
- Product section: horizontal scroll / carousel
- Hero layout: stacked
- Hero CTA: full content width
- Statistics: wrap to 2 rows
- Category cards: single-column / stacked layout

### Tablet

- No dedicated Figma reference
- Layout should interpolate between Mobile and Desktop
- Use responsive Flexbox/Grid behavior
- Avoid hard-coded Figma positions
- Product grid: typically 2 columns
- Header may use compact navigation or mobile-style controls depending on available width

### Desktop

- Main content max-width: 1240px
- Page reference width: 1440px
- Page side margin at reference width: 100px
- Product grid: 4 columns
- Hero content/image: side-by-side layout
- Full desktop navigation and search visible

# 11. Implementation Notes

## Figma Reference

- Desktop reference frame: 1440px
- Mobile reference frame: 390px
- Desktop main content max-width: 1240px
- Desktop page side margin at 1440px: 100px
- Mobile horizontal padding: 16px

## Layout Rules

- Use reusable React components.
- Use TypeScript for all component code.
- Prefer Flexbox and CSS Grid for layout.
- Avoid absolute positioning for normal page structure.
- Figma `top` / `left` values are reference positions only.
- Do not copy Figma coordinates directly into CSS unless the element is truly decorative or overlapping.
- Use `max-width` and responsive containers instead of fixed page widths.
- Use mobile-first responsive styles.

## Responsive Rules

- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: >= 1024px

- Mobile Figma is the primary reference for small screens.
- Desktop Figma is the primary reference for large screens.
- Tablet has no dedicated Figma design.
- Tablet layout should interpolate naturally between mobile and desktop.
- Do not invent tablet-specific visual details unless necessary for responsive behavior.

## Container Rules

### Desktop

- Main container max-width: 1240px
- Center container with `margin-inline: auto`
- At 1440px viewport, side margins are approximately 100px

### Mobile

- Content width: calc(100% - 32px)
- Horizontal padding: 16px

## Component Rules

- Header should be a reusable component.
- Hero should be a reusable section component.
- ProductCard should be reusable across New Arrivals, Top Selling, Category and recommendation sections where applicable.
- Product lists should be data-driven using `.map()`.
- Button styles should be reusable instead of duplicated.
- Discount badge should be reusable.
- Category card should be reusable.
- Newsletter should be its own component.
- Footer should be its own component.

## Product Section Rules

### Desktop

- 4 product cards per row
- Product gap: 20px

### Mobile

- Horizontal scroll / carousel behavior
- Product gap: 16px
- Do not force products into a fixed 2-column grid on Homepage

## Hero Rules

### Desktop

- Text content and hero image should be side-by-side.
- Left content reference width: 596px
- Hero section height reference: 663px
- CTA button width: 210px

### Mobile

- Hero layout should be stacked.
- Content width: 358px at the 390px reference frame
- CTA button should fill content width
- Statistics wrap into 2 rows
- Hero section height reference: 853px

## Header Rules

### Desktop

- Full navigation visible
- Search input visible
- Cart and account actions visible

### Mobile

- Hamburger visible
- Desktop navigation hidden
- Search input hidden
- Search represented by icon
- Cart and account actions remain visible

## Styling Rules

- Use Satoshi for body/UI text.
- Use Integral CF for major headings.
- Use design tokens for repeated colors, spacing and radius values.
- Avoid magic numbers when an existing token/spec is available.
- Preserve Figma spacing where measured.
- Rounded buttons and search fields use 62px radius.
- Product images use 20px radius on Desktop.
- Product images use 13.42px radius on Mobile.

## Asset Rules

- Use exported Figma assets from the project asset folders.
- Do not recreate product images with CSS.
- Do not substitute random placeholder images if the correct asset exists.
- Preserve the original image aspect ratio.
- Prefer `object-fit: cover` or `object-fit: contain` according to the Figma reference.

## Coding Rules

- React + TypeScript.
- Define props with TypeScript types/interfaces.
- Keep static display data outside JSX where practical.
- Avoid duplicated JSX for repeated products/categories.
- Avoid one giant Homepage component.
- Split components based on responsibility, not every small HTML element.
- Keep layout logic in components and reusable styling primitives.
- Use semantic HTML where practical.

## Accuracy Rules

- Match Figma typography first.
- Match container width and spacing second.
- Match component dimensions and radius third.
- Match decorative positioning last.
- Prefer responsive correctness over reproducing a single Figma screenshot with absolute positioning.

## Known Limitations

- Tablet design is not provided in Figma.
- Some Figma sections are built from loose layers instead of structured Auto Layout.
- Some dimensions are approximate and marked with `~`.
- Rating star exact HEX color has not yet been recorded.
- Some common spacing tokens are not fully normalized yet.

# 12. Customer Reviews

## Section Title

### Desktop

- Font family: Integral CF
- Font size: 48px
- Font weight: 700
- Line height: 100%
- Letter spacing: 0%

## Section Spacing

### Desktop

- Previous section to Customer Reviews: 80px
- Title to review cards: 40px

### Mobile

- Title width: 286px
- Title height: 72px
- Title to review cards: 24px

## Review Card

### Desktop

- Width: 400px
- Height: 240px
- Horizontal padding: 32px
- Card gap: 20px

### Mobile

- Width: 358px
- Height: ~186px
- Padding: 24px

## Review Card Internal Spacing

### Desktop

- Stars to customer name: 15px
- Customer name to review text: 12px

### Mobile

- Stars to customer name: 12px
- Customer name to review text: 8px

# 13. Newsletter

## Desktop

- Width: 1240px
- Height: 180px
- Border radius: 20px
- Horizontal padding: 64px
- Vertical padding: 36px

### Content

- Title block width: ~551px
- Title block height: ~94px
- Form width: 349px
- Input height: 48px
- Subscribe button height: 48px
- Input to button gap: 12px

### Layout

- Title bên trái, form bên phải.
- Dùng Flexbox.
- Không position bằng Figma top/left.

## Mobile

- Width: 358px
- Height: 293px
- Border radius: 20px
- Top padding: 32px
- Horizontal padding: 24px
- Bottom padding: ~24px

### Content

- Content width: ~310px
- Title block width: ~297px
- Title block height: ~105px
- Form width: 100%
- Input width: 100%
- Subscribe button width: 100%

### Layout

- Stacked layout:
  Title
  Input
  Subscribe Button
- Form controls full available width.
- Newsletter to footer brand section: ~32px

# 14. Footer

## Desktop

### Main Layout

- Content width: 1240px
- Newsletter to footer content: 50px
- Footer main content height: ~177px

### Columns

- Brand column width: ~177px
- Navigation column reference width: ~104px
- Brand to first navigation column reference gap: ~113.5px

> Desktop footer dùng Grid/Flex để phân phối columns.
> Không hard-code X position của từng column.

### Divider

- Footer content to divider: 50px
- Divider width: 1240px
- Divider height: 1px
- Divider color: Border Primary (#0000001A)

### Bottom Row

- Copyright: left
- Payment methods: right

## Mobile

### Main Layout

- Content width: 358px

### Brand Section

- Brand information full width.
- Social icons nằm dưới description.
- Social icons group reference width: ~148px
- Social icons to navigation: ~24px

### Navigation

- 2-column responsive grid.

Row/group structure:

Company | Help
FAQ | Resources

- Column gap: ~36px
- Navigation groups dùng natural content height.
- Không fixed width từng navigation item nếu không cần.

### Divider

- Navigation to divider: 40px
- Divider width: 358px
- Divider height: 1px
- Divider color: Border Primary (#0000001A)

### Bottom

- Copyright centered.
- Payment methods centered bên dưới copyright.
- Dùng normal document flow.
