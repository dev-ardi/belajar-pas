# DESIGN SYSTEM & UI/UX GUIDELINES

# BelajarPas — Color-Coded Classroom Light Experience

| Metadata             | Detail                                                                   |
| -------------------- | ------------------------------------------------------------------------ |
| Project              | BelajarPas                                                               |
| Document             | DESIGN.md                                                                |
| Version              | 2.0                                                                      |
| Status               | Updated Design Specification (Quizlet-Aligned + Green Section Canvases)  |
| Design Direction     | Quizlet-aligned calm Light Mode with BelajarPas Green section backgrounds |
| Primary References   | Quizlet Style Reference, Duolingo Hero Rhythm, Brilliant.org             |
| Theme                | Light                                                                    |
| Typography           | Open Sans (`next/font/google`)                                           |
| Styling              | Tailwind CSS v4                                                          |
| UI Components        | shadcn/ui + React Bits (`AnimatedContent` / GSAP)                        |
| Icons                | Lucide React + Custom Educational Vector SVGs                            |
| Animation            | GSAP (`AnimatedContent` scroll reveal) + Framer Motion (quiz/tab states) |
| Product Requirements | PRD.md                                                                   |

---

## 1. Design Philosophy

> Color-coded classroom on light surfaces — a quiet, approachable study workspace where white elevated section cards sit cleanly over distinct green & cool pastel backdrops, with Iris Bolt (`#4255FF`) driving interactive clarity.

Core principles:
- **Content First & Scannable Copy**: Short, plain Indonesian copy that reads in three seconds—never walls of text like presentation slides (`taste-copywriting`).
- **Single-Card Section Rhythm**: Every landing section after the Hero wraps its entire content inside one crisp white elevated card (`24px` radius, `rgba(40, 46, 62, 0.1) 0px 4px 16px 0px`), resting over a distinct full-bleed backdrop—predominantly BelajarPas Green shades derived from `#29CC57`.
- **Zero AI Slop**: No decorative 4-point sparkle stars, no purple-blue wash gradients, no stacked heavy shadows.
- **Purposeful Motion**: Scroll-triggered entrance via React Bits `<AnimatedContent />` (GSAP `ScrollTrigger`) and gentle compositor-only SVG motion, strictly respecting `prefers-reduced-motion`.

---

## 2. Color System & Tokens

### 2.1 Core Quizlet-Aligned Palette

| Name           | Hex       | Token                  | Role                                                                |
| -------------- | --------- | ---------------------- | ------------------------------------------------------------------- |
| Iris Bolt      | `#4255FF` | `--color-iris-bolt`    | Primary interactive accent: filled pill CTAs, links, active states  |
| Ink Charcoal   | `#282E3E` | `--color-ink-charcoal` | Primary headings, body emphasis, dark anchor surfaces, icon strokes |
| Deep Indigo    | `#2E3856` | `--color-deep-indigo`  | Secondary body text, readable supporting copy                       |
| Slate Veil     | `#586380` | `--color-slate-veil`   | Muted metadata, helper text, subtle navigation labels               |
| Fog Mist       | `#939BB4` | `--color-fog-mist`     | Placeholders, disabled controls, subtle borders                     |
| Chalk Canvas   | `#F6F7FB` | `--color-chalk-canvas` | Cool neutral page canvas and FAQ backdrop                           |
| Paper White    | `#FFFFFF` | `--color-paper-white`  | Primary card surfaces, header, raised panels, form inputs           |
| Lilac Wash     | `#EDEFFF` | `--color-lilac-wash`   | Cool tinted section wash (How It Works backdrop) & subtle highlights |
| Mist Border    | `#D9DDE8` | `--color-mist-border`  | Hairline card edges, dividers, input borders                        |

### 2.2 BelajarPas Green Section Backdrops & Supporting Accents

Anchored to BelajarPas's signature green `#29CC57`:

| Name                | Hex       | Token                   | Role                                                      |
| ------------------- | --------- | ----------------------- | --------------------------------------------------------- |
| BelajarPas Green    | `#29CC57` | `--surface-green-brand` | Signature vibrant green backdrop (Section 3 `#manfaat`) & success feedback |
| Soft Mint Green     | `#EAF9F0` | `--surface-green-mint`  | Soft mint green section backdrop (Section 2 `#masalah`)   |
| Fresh Sage Green    | `#D5F5E0` | `--surface-green-sage`  | Fresh sage green section backdrop (Section 5 `#gaya-belajar`) |
| Deep BelajarPas Green | `#1FA847` | `--surface-green-deep` | Rich green backdrop (Section 7 Final CTA)                 |
| Warm Orange         | `#FFA95A` | `--warning`             | Editorial headline emphasis (`#E68A2E` text contrast), illustration accents |
| Brand Purple        | `#9D62FF` | `--brand-purple`        | Auditory category accent & illustration highlights        |

### 2.3 Landing Page Section Backdrop Rhythm

| Section | Backdrop Color | Card Surface |
| ------- | -------------- | ------------ |
| Hero | Paper White `#FFFFFF` | Frameless animated SVG + direct editorial copy |
| Section 2 (`#masalah`) | Soft Mint Green `#EAF9F0` | Single White Card (`rounded-[24px]`) |
| Section 3 (`#manfaat`) | BelajarPas Green `#29CC57` | Single White Card (`rounded-[24px]`) |
| Section 4 (`#cara-kerja`) | Lilac Wash `#EDEFFF` | Single White Card (`rounded-[24px]`) |
| Section 5 (`#gaya-belajar`) | Fresh Sage Green `#D5F5E0` | Single White Card (`rounded-[24px]`) |
| Section 6 (`#faq`) | Chalk Canvas `#F6F7FB` | Single White Card (`rounded-[24px]`) |
| Section 7 (Final CTA) | Deep BelajarPas Green `#1FA847` | Single White Card (`rounded-[24px]`) |
| Footer | Ink Charcoal `#282E3E` | Clean internal links & demo disclaimer |

---

## 3. Typography System

- **Font Family**: `Open Sans` (`next/font/google`, weights `400`, `500`, `600`, `700`), fallback `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- **Weight Discipline**: `400` for body copy & descriptions, `600` for button labels, nav, and subheadings, `700` for display headlines and card titles.

| Role        | Size (Desktop / Mobile) | Line Height | Weight |
| ----------- | ----------------------- | ----------- | ------ |
| Display H1  | `44px` / `32px`         | `1.16–1.25` | `700`  |
| Heading H2  | `32px` / `26px`         | `1.2–1.28`  | `700`  |
| Subheading  | `20px` / `18px`         | `1.35`      | `600–700` |
| Body        | `16px` / `15px`         | `1.5–1.6`   | `400`  |
| Body Small  | `14px`                  | `1.45`      | `400`  |
| Caption     | `12px`                  | `1.4`       | `600`  |

---

## 4. Spacing, Shape & Elevation

- **Base Unit**: `8px` scale (`8`, `16`, `24`, `32`, `40`, `48`, `64`, `80`).
- **Page Max-Width**: `1200px` (`max-w-[1140px]`–`max-w-[1200px]` for landing cards, `max-w-[960px]` for quiz).
- **Border Radius**:
  - Section / Feature Container Cards: `24px` (`rounded-[24px]`)
  - Inner Content Cards: `14px–18px` (or `8px` for compact cards)
  - Inputs / Small Controls: `4px–10px`
  - Primary & Secondary Pill Buttons: `200px` (`rounded-full`)
- **Shadows (Single Soft Elevation Token)**:
  - Elevated Cards & Header: `0 4px 16px 0 rgba(40, 46, 62, 0.1)` (`--shadow-md`)
  - Subtle Button Depth: `0 2px 4px 0 rgba(40, 46, 62, 0.1)` (`--shadow-sm`)

---

## 5. Components & Interaction Rules

### 5.1 Buttons
- **Filled Pill CTA**: `#4255FF` fill, `#FFFFFF` text, `font-semibold`, `rounded-full`, `shadow-[0_2px_4px_0_rgba(40,46,62,0.1)]`, `min-h-12` (`48–50px`) on primary CTAs.
- **Ghost Outlined Pill CTA**: transparent/`#FFFFFF` fill, `1.5px solid #4255FF` (or `#D9DDE8`), `#4255FF` text, `rounded-full`, `font-semibold`.

### 5.2 Top Navigation Bar (`SiteHeader`)
- White sticky bar (`#FFFFFF`), `h-[72px]`, BrandMark left, concise navigation (`Cara Kerja`, `Gaya Belajar`, `FAQ`) and immediate **Mulai Kuis** pill CTA right (without `"Bahasa Indonesia"` text).

### 5.3 Quiz & Result Application (`/quiz`, `/quiz/result`)
- Retains full PRD functionality: 8 interactive questions one-at-a-time, dynamic SVG scene responding to selected radio card, progress bar, Previous/Next persistence, Zod-validated Identity Form, Session Storage persistence, personalized Result Page with score visualization, tie handling, and Restart Quiz.

### 5.4 Motion & Accessibility
- Landing page scroll reveals use React Bits `<AnimatedContent />` (GSAP + `ScrollTrigger`) with smooth `power3.out` easing and automatic `prefers-reduced-motion` bypass.
- Hero mascot illustration uses compositor-only CSS transforms (`transform` only) inside `@media (prefers-reduced-motion: no-preference)`.
- All interactive elements expose visible `:focus-visible` rings (`#4255FF`), keyboard operability, accessible labels, and readable color contrast.
