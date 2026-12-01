---
name: "ForgeShop Design System"
description: "Modern minimalist e-commerce design system combining Linear/Stripe structural clarity with contemporary editorial retail."
---

## Overview

ForgeShop is a modern minimalist online retail storefront built for clarity, trust, and everyday usability. The visual language pairs generous light-neutral breathing room with near-black editorial typography, crisp 1px structural borders, and a restrained deep slate-navy accent. Every surface, card, and control is designed to feel like an authentic, dependable retail brand—never a developer portfolio, SaaS landing page, or template showcase.

- **Audience:** Everyday shoppers seeking thoughtfully selected, durable essentials, alongside store administrators managing catalog inventory.
- **Personality:** Calm, disciplined, trustworthy, and practical.
- **Design Style:** Modern Minimalism & Contemporary Editorial Commerce.

## Colors

The palette anchors on a clean light-neutral canvas (`#FAF9FC`) and near-black ink (`#1A1C1E`) for effortless reading, paired with a deep slate-navy primary (`#032448`) for primary actions and a muted slate-blue container (`#1F3A5F`) for restrained accents.

- **Primary:** Deep ink-navy (`#032448`) for primary CTAs, active states, and high-emphasis controls.
- **Surfaces:** Layered neutral whites (`#FFFFFF` cards on `#FAF9FC` canvas and `#F4F3F7` image wells) to separate content without heavy shadows.
- **Semantic:** Reserved strictly for cart/order confirmation (`success`), low-stock notices (`warning`), and form validation (`error`).

```yaml
colors:
  success: "#1B6E43"
  on-success: "#FFFFFF"
  warning: "#8A5A00"
  on-warning: "#FFFFFF"
  light:
    primary: "#032448"
    on-primary: "#FFFFFF"
    primary-container: "#1F3A5F"
    on-primary-container: "#8BA4CF"
    secondary: "#565F70"
    on-secondary: "#FFFFFF"
    secondary-container: "#D7E0F4"
    on-secondary-container: "#5A6374"
    tertiary: "#342000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#503400"
    on-tertiary-container: "#C69D60"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9FC"
    on-background: "#1A1C1E"
    surface: "#FAF9FC"
    surface-dim: "#DAD9DD"
    surface-bright: "#FAF9FC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F7"
    surface-container: "#EFEDF1"
    surface-container-high: "#E9E7EB"
    surface-container-highest: "#E3E2E5"
    on-surface: "#1A1C1E"
    surface-variant: "#E0E2EB"
    on-surface-variant: "#43474E"
    outline: "#74777F"
    outline-variant: "#C4C6CF"
    inverse-surface: "#2F3033"
    inverse-on-surface: "#F1F0F4"
    inverse-primary: "#AEC8F4"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#AEC8F4"
    on-primary: "#143155"
    primary-container: "#1F3A5F"
    on-primary-container: "#8BA4CF"
    secondary: "#BEC7DA"
    on-secondary: "#283140"
    secondary-container: "#434C5C"
    on-secondary-container: "#B3BCCF"
    tertiary: "#ECBF7F"
    on-tertiary: "#442B00"
    tertiary-container: "#503400"
    on-tertiary-container: "#C69D60"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E2E5"
    surface: "#121316"
    surface-dim: "#121316"
    surface-bright: "#38393C"
    surface-container-lowest: "#0D0E11"
    surface-container-low: "#1A1C1E"
    surface-container: "#1E2022"
    surface-container-high: "#292A2D"
    surface-container-highest: "#343538"
    on-surface: "#E3E2E5"
    surface-variant: "#43474E"
    on-surface-variant: "#C4C6CF"
    outline: "#8E9199"
    outline-variant: "#43474E"
    inverse-surface: "#E3E2E5"
    inverse-on-surface: "#2F3033"
    inverse-primary: "#465F86"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-role typographic hierarchy pairs **Red Hat Display** for architectural headlines and editorial hero statements with **Commissioner** for crisp, highly legible UI and body copy, and **Source Code Pro** for SKUs, order numbers, and tabular metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Display"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -1.0px
  display-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.6px
  headline-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Red Hat Display"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a centered **Fixed-Max-Width Grid** (`1280px` max width) with a 12-column structure and `24px` gutters. Tablet collapses to 8 columns, and mobile (`390px`) uses a single-column or 2-column product grid with `16px` page margins. All spacing derives from a 4px/8px base rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-container-low` → `surface-container-lowest`) and crisp `1px` hairline borders (`outline-variant`) rather than drop shadows or blur effects. Interactive cards may shift border contrast or background tone on hover, keeping the canvas flat, architectural, and calm.

## Shapes

Corners are restrained and architectural—never oversized or pill-heavy on cards. Buttons and inputs use `6px` (`DEFAULT`), product cards and editorial frames use `8px` (`md`), and pills or status dots use `full` (`9999px`) sparingly.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 10px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, subtle, and utilitarian. Interactive hover and focus transitions complete within `150ms` using `ease-out`, while drawers and modals enter in `220ms` with a gentle deceleration curve. Only `transform`, `opacity`, and color properties animate; `prefers-reduced-motion` is respected everywhere.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, understated, and helpful. Describe products by material, dimension, and daily utility rather than hype.
- **Capitalisation:** Sentence case across all headings, navigation items, buttons, and labels.
- **Action Labels:** Specific verb-led actions ("Explore products", "Add to cart", "View details", "Proceed to checkout").
- **Numbers:** All prices, quantities, SKUs, and order totals use `tabular-nums` for vertical alignment.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** preserve generous whitespace, crisp 1px borders, and consistent 4:5 or 1:1 product image aspect ratios.
- **Do** maintain clear WCAG AA contrast on all text, buttons, and form controls.
- **Don't** use excessive gradients, glassmorphism (`backdrop-blur`), neon glows, or oversized rounded cards (`rounded-2xl` / `rounded-3xl`).
- **Don't** add SaaS/portfolio tropes (metric callout badges, decorative `01 / 02 / 03` pills, or buzzword copy).
