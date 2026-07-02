# ProjectHub Lite Design System

## 1. Design Direction

ProjectHub Lite uses a clean neutral SaaS design style.

Inspired by:

- Linear
- Vercel
- GitHub
- Notion

The UI should feel:

- Clean
- Minimal
- Professional
- Calm
- Fast
- Trustworthy

The UI should not feel:

- Colorful
- Noisy
- Gaming style
- Neon style
- Heavy glassmorphism
- Over-animated

## 2. Design Principles

### Simplicity First

Use simple layouts, clear text, and predictable interactions.

### Consistency

Use the same spacing, radius, typography, shadows, and icons across all screens.

### Content First

The user should quickly understand:

- What project they are viewing
- What task needs attention
- What status something is in
- What action they can take next

### Accessibility First

All UI should support:

- Keyboard navigation
- Visible focus states
- Good contrast
- Clear labels
- Responsive layout

### Mobile First

Design the smallest screen first, then improve for tablet and desktop.

### Minimal Motion

Use small transitions only when they improve clarity.

Do not use distracting animations.

## 3. Color System

Use neutral colors first.

Use primary color only for important actions.

Use status colors only when needed.

### Main Tokens

| Token                  | Usage                      |
| ---------------------- | -------------------------- |
| background             | Main app background        |
| foreground             | Main text                  |
| card                   | Card background            |
| card-foreground        | Text inside cards          |
| primary                | Main action color          |
| primary-foreground     | Text on primary buttons    |
| secondary              | Secondary surfaces         |
| secondary-foreground   | Text on secondary surfaces |
| muted                  | Muted background           |
| muted-foreground       | Secondary text             |
| border                 | Borders                    |
| input                  | Input borders              |
| ring                   | Focus ring                 |
| destructive            | Delete/error actions       |
| destructive-foreground | Text on destructive button |

### Recommended Values

| Token                  | Hex     |
| ---------------------- | ------- |
| background             | #ffffff |
| foreground             | #0a0a0a |
| card                   | #ffffff |
| card-foreground        | #0a0a0a |
| primary                | #171717 |
| primary-foreground     | #fafafa |
| secondary              | #f5f5f5 |
| secondary-foreground   | #171717 |
| muted                  | #f5f5f5 |
| muted-foreground       | #737373 |
| border                 | #e5e5e5 |
| input                  | #e5e5e5 |
| ring                   | #a3a3a3 |
| destructive            | #dc2626 |
| destructive-foreground | #ffffff |

## 4. Status Colors

Use status colors carefully.

Do not make the entire UI colorful.

| Status  | Token   | Usage                            |
| ------- | ------- | -------------------------------- |
| Success | success | Completed project or done task   |
| Warning | warning | Deadline risk or medium priority |
| Info    | info    | Active project or doing task     |
| Danger  | danger  | Overdue or high priority         |

### Recommended Values

| Token   | Hex     |
| ------- | ------- |
| success | #16a34a |
| warning | #ca8a04 |
| info    | #2563eb |
| danger  | #dc2626 |

## 5. Typography System

Use one clean sans-serif font.

Recommended font:

- Inter

Fallback:

- system-ui
- sans-serif

### Font Tokens

| Token     | Usage                       |
| --------- | --------------------------- |
| font-sans | Main UI font                |
| font-mono | Code, IDs, technical values |

### Type Scale

| Token     | Size | Line Height | Usage                |
| --------- | ---: | ----------: | -------------------- |
| text-xs   | 12px |        16px | badges, metadata     |
| text-sm   | 14px |        20px | labels, helper text  |
| text-base | 16px |        24px | body text            |
| text-lg   | 18px |        28px | card titles          |
| text-xl   | 20px |        28px | section titles       |
| text-2xl  | 24px |        32px | page titles          |
| text-3xl  | 30px |        36px | marketing headings   |
| text-4xl  | 36px |        40px | hero mobile heading  |
| text-5xl  | 48px |        56px | hero desktop heading |

### Font Weight Rules

| Weight       | Usage                         |
| ------------ | ----------------------------- |
| 400 Regular  | Body text                     |
| 500 Medium   | Buttons, labels, nav items    |
| 600 Semibold | Card titles, section headings |
| 700 Bold     | Hero heading, main titles     |

## 6. Spacing System

Use Tailwind spacing scale.

| Token | Pixel |
| ----- | ----: |
| 1     |   4px |
| 2     |   8px |
| 3     |  12px |
| 4     |  16px |
| 5     |  20px |
| 6     |  24px |
| 8     |  32px |
| 10    |  40px |
| 12    |  48px |
| 16    |  64px |
| 20    |  80px |
| 24    |  96px |

### Spacing Rules

| Area               | Mobile | Desktop |
| ------------------ | -----: | ------: |
| Page padding       |   16px |    32px |
| Section spacing    |   48px |    80px |
| Card padding       |   16px |    24px |
| Grid gap           |   16px |    24px |
| Form field gap     |   16px |    16px |
| Label to input gap |    6px |     6px |

## 7. Radius System

| Token        |  Pixel | Usage                          |
| ------------ | -----: | ------------------------------ |
| rounded-sm   |    6px | Small badges                   |
| rounded-md   |    8px | Buttons, inputs                |
| rounded-lg   |   12px | Small cards                    |
| rounded-xl   |   16px | Main cards                     |
| rounded-2xl  |   24px | Dashboard panels, hero visuals |
| rounded-full | 9999px | Pills, avatars, badges         |

## 8. Shadow System

Use shadows lightly.

| Token     | Usage            |
| --------- | ---------------- |
| shadow-sm | Small cards      |
| shadow-md | Dropdowns        |
| shadow-lg | Modals           |
| shadow-xl | Hero visual only |

Avoid heavy shadows in dashboard tables and forms.

## 9. Border Rules

Use borders more than shadows.

| Token              | Usage                |
| ------------------ | -------------------- |
| border             | Default border       |
| border-dashed      | Empty states         |
| border-transparent | Buttons before hover |

Recommended border color: #e5e5e5 10. Layout Rules
Marketing Site
Area Rule
Max width 1120px
Section padding mobile 48px 16px
Section padding desktop 80px 32px
Hero alignment Center on mobile, split on desktop
CTA placement Clear and above the fold
Dashboard App
Area Rule
Sidebar width 260px
Topbar height 64px
Main content max width 1200px
Page padding mobile 16px
Page padding desktop 32px
Card grid 1 column mobile, 2 tablet, 4 desktop 11. Responsive Breakpoints

Use Tailwind defaults.

Name Width
sm 640px
md 768px
lg 1024px
xl 1280px
2xl 1536px

Rules:

Mobile first always
Add tablet styles only when needed
Add desktop styles for layout expansion
Do not hide important content on mobile

## 12. Component Rules

### Buttons

| Type        | Usage                        |
| ----------- | ---------------------------- |
| Primary     | Main action                  |
| Secondary   | Less important action        |
| Outline     | Navigation or neutral action |
| Ghost       | Sidebar/nav actions          |
| Destructive | Delete actions               |

Button rules:

- Height: 40px default
- Padding: 16px horizontal
- Radius: rounded-md
- Font: text-sm, medium
- Primary buttons should use primary background
- Do not use many primary buttons on one screen

### Inputs

Input rules:

- Height: 40px
- Radius: rounded-md
- Border: input
- Font: text-sm
- Label above input
- Helper/error text below input

### Cards

Card rules:

- Radius: rounded-xl
- Border: 1px solid border
- Padding: 16px mobile, 24px desktop
- Background: card
- Use shadow only for marketing or important panels

### Badges

Badge rules:

- Radius: rounded-full
- Font: text-xs
- Padding: 4px 8px
- Use status colors carefully

### Tables

Table rules:

- Use clean rows
- Avoid heavy borders
- Use text-sm
- Keep actions on right side
- Use empty states when no data

### Dialogs

Dialog rules:

- Radius: rounded-xl
- Max width: 480px
- Padding: 24px
- Clear title
- Clear primary action
- Cancel action always available

## 13. Interactive States

Every interactive element must have these states:

### Button States

- Default
- Hover
- Focus
- Active
- Disabled
- Loading

### Input States

- Default
- Focus
- Error
- Disabled

### Card States

- Default
- Hover
- Selected

### Link States

- Default
- Hover
- Focus

## 14. Motion and Animation Rules

Use minimal animation.

Allowed:

- Button hover transition
- Card hover transition
- Dropdown open animation
- Dialog fade/scale
- Page section fade-in on marketing site
- Small loading spinner

Not allowed:

- Heavy parallax
- Random bouncing
- Too many scroll animations
- Slow transitions
- Distracting background animation

### Timing Tokens

| Motion            | Duration |
| ----------------- | -------: |
| Fast hover        |    150ms |
| Normal transition |    200ms |
| Dialog/dropdown   |    200ms |
| Page entrance     |    300ms |

### Easing

Use: ease-out -- ease-in-out

## 15. Tailwind Usage Rules

Use Tailwind utility classes carefully.

Rules:

- Prefer consistent spacing tokens
- Avoid random values like p-[17px]
- Avoid too many colors
- Use design tokens from this file
- Keep components readable
- Extract repeated UI into components later

Good: rounded-xl border bg-card p-6 shadow-sm

Bad: rounded-[13px] bg-[#f8f8f8] p-[19px]

## 16. shadcn/ui Component Mapping

Use shadcn/ui components for:

| Need      | Component     |
| --------- | ------------- |
| Button    | Button        |
| Input     | Input         |
| Textarea  | Textarea      |
| Card      | Card          |
| Badge     | Badge         |
| Dialog    | Dialog        |
| Dropdown  | Dropdown Menu |
| Tabs      | Tabs          |
| Table     | Table         |
| Toast     | Sonner        |
| Separator | Separator     |
| Avatar    | Avatar        |
| Select    | Select        |

## 17. Page Design Rules

### Marketing Site

Marketing pages should use:

- Clear hero heading
- Simple subheading
- Primary CTA
- Secondary CTA
- Feature cards
- Social proof section
- How it works section
- Final CTA
- Footer

### Auth Pages

Auth pages should use:

- Centered card
- Clear title
- Short helper text
- Email input
- Password input
- Primary button
- Link to switch login/register

### Dashboard Pages

Dashboard pages should use:

- Sidebar navigation
- Topbar
- Page title
- Short page description
- Stats cards
- Tables or cards
- Empty states
- Clear create button

## 18. Accessibility Rules

- All buttons must have clear text
- Icon-only buttons need aria-label
- Inputs need labels
- Errors must be readable
- Focus state must be visible
- Color should not be the only meaning
- Text must have good contrast
- Layout must support keyboard navigation

## 19. Design Quality Checklist

Before finalizing any screen, check:

- Is spacing consistent?
- Is the main action clear?
- Is the text simple?
- Are icons consistent?
- Does it work on mobile?
- Does it work on desktop?
- Are empty states handled?
- Are loading states handled?
- Are error states handled?
- Is the UI clean and calm?
