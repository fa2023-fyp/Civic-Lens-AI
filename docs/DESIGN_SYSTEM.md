# CivicLens AI — Design System

## Tokens (src/styles/tokens.css)

### Colour
- **Neutrals (90% of UI)**: `--bg` (#FFFFFF), `--bg-tint` (#F7F9F8), `--text` (#0F172A), `--text-muted` (#5B6B65), `--border` (#E5EAE8), `--surface` (#FFFFFF)
- **Brand**: `--brand` (#047857), `--brand-hover` (#065F46), `--brand-soft` (10% tint), `--brand-soft-dark` (dark theme)
- **AI**: `--ai` (#4F46E5), `--ai-soft` (10% tint)
- **Status** (tints ≤10%, AA text): `--success` (#047857), `--warning` (#D97706), `--danger` (#DC2626), `--info` (#2563EB)
- **Dark theme**: all neutrals inverted; brand/ai/status hues unchanged, only tints adjusted

### Radius
- `--radius-1` 4px (pills, badges)
- `--radius-2` 8px (controls, inputs)
- `--radius-3` 12px (cards)
- `--radius-4` 16px (modals, drawers)
- `--radius-full` 9999px (pills, avatars)

### Shadow
- `--shadow-sm` 0 1px 2px rgb(0 0 0 / 0.05) — hover cards, popovers
- `--shadow-md` 0 4px 12px rgb(0 0 0 / 0.08) — modals
- `--shadow-lg` 0 8px 24px rgb(0 0 0 / 0.12) — full-screen drawers

### Motion
- `--duration-fast` 120ms
- `--duration-base` 200ms
- `--duration-slow` 400ms
- `--ease` cubic-bezier(0.4, 0, 0.2, 1)
- Reduce motion: keep opacity/color ≤150ms, drop transforms

### Z-index
- `--z-dropdown` 100, `--z-sticky` 200, `--z-modal` 300, `--z-toast` 400, `--z-tooltip` 500

## Spacing & Container Rules (src/styles/utilities.css)

- **Scale**: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (--space-1 … --space-12)
- **Page gutters**: desktop 48px, tablet 32px, mobile 20px
- **Section padding**: desktop 96px, tablet 64px, mobile 48px
- **Container max-inline-size**:
  - Public pages: 1200px
  - Staff/officer/supervisor: 1320px
  - Single-column forms: 640px
  - Auth card: 400px
- **Card gap**: 24px; **Card padding**: 24px; **List row padding**: 16px
- **Text measure**: ≤65ch

## Type Scale (src/styles/base.css)

| Token | Size | Line-height | Weight | Use |
|-------|------|-------------|--------|-----|
| --text-xs | 12px | 1.5 | 400 | Captions, badges |
| --text-sm | 14px | 1.5 | 400 | UI text, labels |
| --text-base | 16px | 1.6 | 400 | Body |
| --text-lg | 18px | 1.6 | 400 | Lead paragraph |
| --text-xl | 24px | 1.3 | 600 | Section headings |
| --text-2xl | 32px | 1.2 | 600 | Page titles |
| --text-3xl | 48px | 1.15 | 600 | Hero |
| --text-4xl | 56px | 1.1 | 600 | Large hero |
| **Kicker** | 12px | 1 | 600 | Uppercase, 0.08em tracking, brand colour |
| **Urdu body** | Noto Naskh Arabic, 1.9 line-height | | | |
| **Numerals** | tabular-nums | | | |

## Hover / Press / Focus Spec (use only these)

| Element | Hover | Press | Focus |
|---------|-------|-------|-------|
| Text link | brand colour, underline grow from inline-start (200ms) | — | 2px brand ring @30% |
| Primary button | bg one step darker, lift 1px, shadow-sm, arrow nudges 3px | no lift, scale 0.98 | 2px brand ring @30% |
| Secondary/ghost button | border→brand, 4% brand tint | — | 2px brand ring @30% |
| Clickable card | border→emerald-200, lift 2px, shadow-sm, arrow nudges 3px | — | 2px brand ring @30% |
| Non-clickable card | none | — | — |
| Table row / menu item | 4% brand tint, action icons fade in | — | 2px inline-start indicator |
| Icon button | circular tint fade + scale 0.9→1 | scale 0.95 | 2px brand ring @30% |
| Input | border darkens | — | 2px brand ring @30% + brand border |
| Image (gallery) | scale 1.03 in overflow-hidden | — | — |

## Entrance / Loading Animations

| Trigger | Animation | Duration |
|---------|-----------|----------|
| Scroll reveal | fade-up 12px | 400ms, 60ms stagger, once |
| Page change | fade | 180ms |
| Modal open | scale 0.98→1 + fade | 180ms |
| Toast | slide 8px + fade | 200ms |
| Counter | ease-out | 1.2s, once |
| Route change | top loading bar 2px | — |

**Allowed properties**: transform, opacity, color, background-color, border-color  
**Durations**: only from tokens (120/200/400ms)

## Component List (refined set)

### Actions
- `Button` (primary, secondary, ghost, destructive; sizes sm/md/lg; loading, disabled)
- `IconButton` (default, ghost, destructive; sizes sm/md/lg)

### Form
- `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`

### Display
- `Card` (default, outlined, elevated, interactive)
- `Badge` (default, success, warning, danger, info)
- `Chip` (removable, static, selected, disabled)
- `Avatar` (sizes sm/md/lg/xl; status online/busy/offline; src fallback)
- `Divider` (default, dashed, dotted; label; vertical)
- `Kbd` (key combinations)
- `Tooltip` (portal, positions)
- `EmptyState` (title, text, action)
- `ErrorState` (message, referenceCode, onRetry)

### Overlays
- `Menu` (items with icons, danger variant, submenus)
- `Popover` (content portal, trigger)
- `Modal` (title, children, actions, sizes, close on overlay/Escape)
- `ConfirmDialog` (title, message, confirm/cancel, variant)
- `Drawer` (side, title, children, sizes)
- `Toast` (container, types info/success/warning/danger, auto-dismiss, action)

### Feedback
- `InlineAlert` (info, success, warning, danger; dismissible)
- `Spinner` (sm, md, lg)
- `Skeleton` (text, card, avatar, table)
- `ProgressBar` (value, variant, showLabel, indeterminate)
- `TopLoadingBar` (progress)
- `BrandLoader` (first-load screen)
- `TypingDots` (AI streaming)

### Navigation
- `Tabs` (tabs array, panels, keyboard)
- `Accordion` (items, allowMultiple)
- `Stepper` (steps, currentStep, clickable)
- `Pagination` (total, pageSize, currentPage, onPageChange)
- `Breadcrumb` (items with href, current)

### Data
- `DataTable` (columns, rows, sortable, onSort, loading, empty)
- `StatusBadge` (submitted, assigned, in-progress, resolved, reopened, escalated)
- `UrgencyBadge` (low, medium, high, critical)
- `SLACountdown` (states: active, overdue, paused, completed, escalated)

### AI-specific
- `AIBadge` (default, recommendation, analysis)
- `AIRecommendationCard` (title, description, confidence, reasoning, actions)
- `ConfidenceMeter` (value 0–1, label, size sm/md/lg)
- `EntityChips` (entities array with type)

## Never Remove Trust Cues

Per MINIMAL_DESIGN.md principle 9, the following must **never** be removed for visual minimalism:

1. **AI recommendation labels** — `AIBadge`, `AIRecommendationCard` "AI recommendation" text
2. **Confidence estimates** — `ConfidenceMeter`, confidence percentages in AI cards
3. **Prototype notice** — top banner / navbar pill with tooltip "Academic prototype — not an official government portal"
4. **Demo data badges** — `ComplaintDemoDataBadge` on sample data
5. **SLA states with text AND icon** — `SLACountdown` shows both colour and text label
6. **Human-override reasons** — supervisor reassignment/instruction requires reason field
7. **Focus styles** — all interactive elements retain visible focus rings
8. **Keyboard access** — all interactions reachable and operable by keyboard
9. **Loading / empty / error states** — every async component provides all three
10. **RTL support** — logical properties used throughout; gallery demonstrates RTL
11. **Dark mode support** — every token has dark-theme equivalent; gallery demonstrates dark

---
*Generated from CivicLens AI minimalism workstream. Source of truth: `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/utilities.css`, component CSS in `src/components/ui/`.*