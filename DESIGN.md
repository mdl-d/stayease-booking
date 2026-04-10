# Design Brief: Guest House Booking Platform

## Overview
Professional, approachable hospitality UI combining premium clarity with distinctive character. Sky-blue signals trust and travel. Warm gold/orange accents highlight CTAs and positive moments. Card-based layout with smooth interactions and elevated visual depth.

## Tone
Professional + welcoming. Reassuring (clear pricing, double-booking prevention). Accessible and trustworthy through intentional hierarchy and spacing.

## Differentiation
Card-based room browsing with smooth hover lift effects. Multi-step booking flow with clear visual progression. Accessible date pickers and form inputs. Elevated admin dashboard with statistics and management interfaces.

## Color Palette

| Token | OKLCH | Use Case |
| --- | --- | --- |
| Primary | 0.55 0.24 264 (sky blue ~#0066CC) | Main CTAs, navigation, focus states |
| Accent | 0.68 0.21 63 (gold/orange) | Secondary CTAs, bookings, confirmations |
| Background | 0.98 0.01 0 (off-white) | Page and main content areas |
| Card | 1.0 0 0 (pure white) | Room cards, form containers, elevated surfaces |
| Foreground | 0.2 0.02 264 (dark blue-gray) | Body text, primary labels |
| Muted | 0.92 0.02 0 (light gray) | Secondary text, disabled states, dividers |
| Border | 0.88 0.02 0 (soft gray) | Card borders, form outlines |
| Destructive | 0.55 0.22 25 (red) | Cancel, delete, error states |

## Typography

| Layer | Family | Weight | Size | Use |
| --- | --- | --- | --- | --- |
| Display | Fraunces | 600 | 32–48px | Page headings, hero titles |
| Body | GeneralSans | 400 | 14–16px | Content, descriptions, form labels |
| Caption | GeneralSans | 400 | 12px | Metadata, pricing, availability |

## Elevation & Depth

| Surface | Shadow | Z-index | Use |
| --- | --- | --- | --- |
| Default | none | 0 | Content background |
| Card | 0 2px 8px rgba(85, 150, 220, 0.08) | 1 | Room cards, booking cards, form containers |
| Elevated | 0 4px 16px rgba(85, 150, 220, 0.12) | 2 | Modals, dropdowns, overlays |
| Hover | 0 8px 24px rgba(85, 150, 220, 0.16) | 3 | Hovered cards (lift effect) |

## Structural Zones

| Zone | Surface | Border | Use |
| --- | --- | --- | --- |
| Header/Nav | bg-white border-b border-border | Yes | Top navigation, logo, user menu |
| Hero | bg-background | No | Search bar, destination image, CTA |
| Content | bg-background | No | Room grid, page sections, forms |
| Card | bg-card | border-border | Room items, booking summary, user info |
| Footer | bg-secondary border-t border-border | Yes | Links, contact, copyright |
| Admin Sidebar | bg-sidebar border-r border-sidebar-border | Yes | Navigation, stats, collapsible sections |

## Component Patterns

- **Room Cards**: Image (aspect-square), title, amenities (3-line max), price, "Book" CTA, hover lift effect
- **Booking Form**: Multi-step stepper, date picker (accessible), guest count, price breakdown, submit button
- **User Dashboard**: Reservation list (cards or table), status badge (confirmed/cancelled), action menu
- **Admin Dashboard**: Stats tiles (primary color), room/booking tables, modals for edit/add, approval workflows

## Motion & Interaction

- **Hover**: All interactive elements scale 105% or shadow lift, 0.3s smooth cubic-bezier(0.4, 0, 0.2, 1)
- **Press**: Active state scale 95% with ripple or opacity change
- **Transitions**: All color/opacity/transform changes use smooth easing
- **Entrance**: Fade-in or slide-up on page load (0.3s stagger for lists)
- **Floating**: Subtle pulse on selected cards, floating animation on hero images (3s infinite)

## Spacing & Rhythm

- **Padding**: 16px (sm), 24px (md), 32px (lg) for sections
- **Gap**: 16px between cards in grid, 8px between form fields
- **Line-height**: 1.5 (body), 1.3 (headings)
- **Rhythm**: Cards in 3-column grid (desktop), 2-column (tablet), 1-column (mobile)

## Signature Detail
Elevated room cards with smooth hover lift (transform: scale-105, shadow jump) that reinforces the hospitality "hello" feel — inviting and premium without being stark.

## Dark Mode
Dark background (0.13 0.01 0), elevated cards (0.17 0.01 0), primary blue lightened to 0.7 for readability, accent gold maintained at 0.72. All text contrast meets AAA.

## Accessibility
- Input focus ring always visible (ring-2 ring-primary ring-offset-2)
- Button text + icon, never icon-only
- Color not sole indicator (badges include text)
- 16px min font on mobile
- All interactive elements have min 44px touch target
