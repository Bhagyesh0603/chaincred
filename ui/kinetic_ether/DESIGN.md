---
name: Kinetic Ether
colors:
  surface: '#111225'
  surface-dim: '#111225'
  surface-bright: '#37374d'
  surface-container-lowest: '#0b0c1f'
  surface-container-low: '#191a2d'
  surface-container: '#1d1e32'
  surface-container-high: '#27283d'
  surface-container-highest: '#323348'
  on-surface: '#e1e0fb'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e1e0fb'
  inverse-on-surface: '#2e2f43'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#e5fff7'
  on-secondary: '#00382f'
  secondary-container: '#00f8d7'
  on-secondary-container: '#006e5e'
  tertiary: '#d0bcff'
  on-tertiary: '#3c0091'
  tertiary-container: '#a078ff'
  on-tertiary-container: '#340080'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#18fedd'
  secondary-fixed-dim: '#00dfc1'
  on-secondary-fixed: '#00201b'
  on-secondary-fixed-variant: '#005045'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#111225'
  on-background: '#e1e0fb'
  surface-variant: '#323348'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
  data-point:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 80px
  max-width: 1280px
---

## Brand & Style
The design system is engineered to bridge the high-performance world of blockchain with the intuitive accessibility of modern SaaS. It targets a dual audience: the professional freelancer seeking reliability and the Web3-native client demanding speed and transparency.

The visual direction is **Cyber-Corporate Glassmorphism**. This style leverages deep, void-like backgrounds to provide high contrast for vibrant "gasless" accents. It avoids the cluttered tropes of early crypto projects, instead opting for expansive whitespace, precision-engineered borders, and subtle luminous glows that suggest energy and movement without compromising professional utility. The emotional response should be one of "effortless power"—a complex engine hidden behind a crystal-clear interface.

## Colors
The palette is rooted in **Deep Indigo (#0A0B1E)** to create a stable, authoritative foundation that minimizes eye strain during long work sessions. 

- **Electric Blue (#3B82F6)**: Used for primary actions and "system-critical" paths, representing the reliability of the smart contract layer.
- **Neon Cyan (#00FAD9)**: Reserved for "Gasless" indicators, success states, and liquidity-related highlights. It represents the friction-free nature of the platform.
- **Slate Grays**: Provide the structural hierarchy for secondary text and borders, ensuring the UI feels grounded rather than floating.
- **Glow Accents**: Use low-opacity versions of the secondary cyan for backdrop blurs to simulate "digital light" emanating from data-rich containers.

## Typography
The typography strategy employs a "Humanist-Technical" hierarchy. 

**Geist** is used for headlines to provide a sharp, geometric edge that feels engineered. Large headings should use tight letter-spacing to appear more impactful and "locked in." 

**Inter** serves as the workhorse for all body copy and form elements, chosen for its unparalleled legibility in data-dense freelance dashboards. 

**JetBrains Mono** is the critical "Web3 layer." It is used exclusively for technical metadata, wallet addresses, transaction hashes, and status labels. This distinguishes "human" content from "machine/ledger" content instantly for the user.

## Layout & Spacing
The layout follows a **Hybrid Fluid Grid**. Containers utilize a 12-column system on desktop, but margins remain generous to maintain the "Minimalist" brand pillar.

- **Desktop**: Content is centered with a max-width of 1280px to prevent line lengths from becoming unreadable.
- **Rhythm**: Use a 4px baseline grid. Components like cards and inputs should use `md` (24px) padding to feel airy and premium.
- **The "Web3 Density" Rule**: Dashboards (for tracking gigs) can drop to `sm` (16px) spacing to increase information density, while marketing/landing pages should use `lg` (40px) or `xl` (64px) to emphasize the glassmorphic aesthetics.

## Elevation & Depth
Depth is created through **Luminous Stratification** rather than traditional physical shadows.

1.  **Level 0 (Canvas)**: Background Indigo (#05050D).
2.  **Level 1 (Surface)**: Semi-transparent Slate (#1E293B at 40% opacity) with a 12px backdrop blur. This is the primary card style.
3.  **Level 2 (Active/Floating)**: Surface color at 60% opacity with a 1px inner border (stroke) using a linear gradient of White (10% opacity) to White (2% opacity).
4.  **Accents**: Use a "Cyan Glow" (0 0 20px rgba(0, 250, 217, 0.15)) for active states or highlighted blockchain status indicators. This suggests the element is "powered on."

## Shapes
The shape language is **Technical-Rounded**. Standard components use a `0.5rem` (8px) radius, providing a modern feel that is friendlier than sharp brutalism but more professional than "bubbly" consumer apps.

Interactive elements like "Gasless" tags or "Connect Wallet" buttons utilize a pill-shape (radius-xl) to signify they are high-priority, distinct interactive objects. Inner components (like nested items in a list) should have a slightly smaller radius than their parent container to maintain visual harmony.

## Components
- **Buttons**: Primary buttons are solid Electric Blue with a subtle "inner-glow" top border. Secondary buttons are "Ghost" style with a 1px Slate border that turns Cyan on hover.
- **Glass Cards**: Use the Level 1 elevation. Must include a 1px border at 10% opacity to ensure the glass edge is visible against the dark canvas.
- **Status Chips**: For "Gasless" or "Confirmed" states, use a pill-shape with a subtle background tint and a high-contrast Neon Cyan label in JetBrains Mono.
- **Inputs**: Darker than the surface level (#05050D), with a 1px border. On focus, the border transitions to Electric Blue with a faint outer glow.
- **Gig Progress Tracker**: A horizontal line component using the Secondary Cyan for completed stages, featuring a "pulse" animation on the current active smart-contract step.
- **Wallet Indicator**: A persistent, glassmorphic pill in the top navigation showing a truncated address and a "Signal Strength" icon for the blockchain connection status.