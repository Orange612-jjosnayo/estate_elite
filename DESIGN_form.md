---
name: Aurelian Estate System
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1c'
  on-tertiary-container: '#838484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '600'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

The design system is engineered for the ultra-high-net-worth real estate market. The brand personality is **exclusive, sophisticated, and authoritative**, evoking the feeling of a private concierge service rather than a standard property portal. 

The visual style leverages **Refined Minimalism** with a **Tactile Editorial** influence. Key characteristics include:
- **Generous Whitespace:** Used to frame properties like pieces of art in a gallery.
- **Sophisticated Contrast:** The juxtaposition of deep charcoal and champagne gold creates an immediate sense of luxury.
- **Thin, Architectural Lines:** 1px borders used sparingly to define structure without cluttering the visual field.
- **Cinematic Photography:** UI elements are designed to recede, allowing high-resolution architectural photography to remain the primary focus.

## Colors

This design system utilizes a high-contrast, prestigious palette:

- **Primary (Deep Charcoal - #1A1A1A):** Used for primary typography, navigation backgrounds, and deep structural elements. It provides a grounded, authoritative foundation.
- **Secondary (Champagne Gold - #D4AF37):** Used strictly for high-value accents, active states, and calls to action. It should be used sparingly to maintain its impact.
- **Tertiary (Off-White - #F5F5F5):** The primary background color. It is softer than pure white, reducing eye strain and adding a "vellum" paper quality to the digital experience.
- **Neutral (#707070):** Reserved for secondary body text and metadata to ensure a clear visual hierarchy.

## Typography

The typography strategy balances the **traditional elegance** of a serif with the **modern clarity** of a geometric sans-serif.

- **Headlines:** Use *Playfair Display*. For large displays, use a semi-bold weight to establish a commanding presence. Tighten letter-spacing slightly on larger headers.
- **Body & Interface:** Use *Montserrat*. It provides a clean, neutral counterpoint to the decorative nature of the headlines.
- **Labels:** Small caps with increased tracking (0.1em) should be used for category headers and utility labels to maintain an editorial feel.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain an editorial, magazine-like feel, transitioning to a fluid model for smaller breakpoints.

- **Grid System:** A 12-column grid is used for desktop. Property galleries may break the grid to utilize the full width of the viewport for "Hero" moments.
- **Spacing Rhythm:** Based on an 8px base unit. Larger gaps (64px+) are encouraged between sections to convey exclusivity and "breathing room."
- **Mobile Adaptation:** On mobile, margins reduce to 20px, and complex multi-column layouts stack into a single column. Horizontal scrolling is preferred for image galleries to maintain vertical compactness.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** and **Subtle Ambient Shadows**.

- **Surfaces:** Use #FFFFFF (Pure White) for cards and modals against the #F5F5F5 background to create a lift without relying on heavy shadows.
- **Shadows:** Use extremely diffused, low-opacity shadows (e.g., `box-shadow: 0 10px 40px rgba(26, 26, 26, 0.05)`). The goal is to make elements feel like they are floating slightly above the page.
- **Interactions:** On hover, property cards should subtly lift (translate -4px) and the shadow should slightly intensify to provide tactile feedback.

## Shapes

The design system utilizes **Sharp (0px)** roundedness. 

Right angles are used exclusively to reinforce a sense of architectural precision and structural integrity. This applies to buttons, input fields, property cards, and image containers. Circles are permitted only for specific icon containers or avatars to provide a rare organic contrast.

## Components

### Buttons
- **Primary:** Solid #1A1A1A background, #F5F5F5 text. Sharp corners. 16px padding (top/bottom) and 32px (left/right).
- **Ghost (Secondary):** 1px border of #1A1A1A. On hover, background transitions to #1A1A1A with #F5F5F5 text.
- **CTA:** Use #D4AF37 for high-conversion buttons (e.g., "Schedule Private Viewing").

### Property Cards
- **Structure:** Full-bleed image at the top, followed by a padded content area. 
- **Details:** Price in Playfair Display (Headline-md), Address in Montserrat (Body-md).
- **Hover:** Image should have a slight zoom-in effect (1.05x) within the container.

### Input Fields
- **Style:** Underline-only or 1px stroke. No background fill.
- **Focus:** The border transitions from #707070 to #D4AF37. Labels should use the `label-caps` style and sit above the field.

### Navigation
- **Header:** Sticky, semi-transparent #F5F5F5 background with a backdrop-blur. 
- **Links:** Montserrat 12px, Uppercase. Subtle Gold (#D4AF37) underline on hover.

### Additional Components
- **Image Overlays:** For property status (e.g., "Exclusive Listing"), use a small, elegant badge in the `label-caps` style with #1A1A1A background and #D4AF37 text.
- **Floorplan Viewer:** A minimalist modal using thin grey lines and high-contrast labels.