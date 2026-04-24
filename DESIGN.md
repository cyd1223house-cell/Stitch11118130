---
name: Aromatic Heritage
colors:
  surface: '#fff8f6'
  surface-dim: '#f4d3c7'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1ec'
  surface-container: '#ffe9e2'
  surface-container-high: '#ffe2d8'
  surface-container-highest: '#fddbd0'
  on-surface: '#291710'
  on-surface-variant: '#59413e'
  inverse-surface: '#402c24'
  inverse-on-surface: '#ffede7'
  outline: '#8d706d'
  outline-variant: '#e1bfbb'
  surface-tint: '#b12b27'
  primary: '#790009'
  on-primary: '#ffffff'
  primary-container: '#9d1b1b'
  on-primary-container: '#ffaea6'
  inverse-primary: '#ffb4ac'
  secondary: '#914d00'
  on-secondary: '#ffffff'
  secondary-container: '#fc9024'
  on-secondary-container: '#643300'
  tertiary: '#4b3600'
  on-tertiary: '#ffffff'
  tertiary-container: '#674c00'
  on-tertiary-container: '#f5ba0c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ac'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#8f0f13'
  secondary-fixed: '#ffdcc3'
  secondary-fixed-dim: '#ffb77e'
  on-secondary-fixed: '#2f1500'
  on-secondary-fixed-variant: '#6e3900'
  tertiary-fixed: '#ffdf9d'
  tertiary-fixed-dim: '#f9bd14'
  on-tertiary-fixed: '#251a00'
  on-tertiary-fixed-variant: '#5b4300'
  background: '#fff8f6'
  on-background: '#291710'
  surface-variant: '#fddbd0'
typography:
  display-lg:
    fontFamily: Noto Serif
    fontSize: 4.5rem
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Noto Serif
    fontSize: 3rem
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Noto Serif
    fontSize: 2rem
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 0.875rem
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

This design system captures the sensory intensity of a traditional Indian spice market and translates it into a premium digital experience. The brand personality is **Exotic, Warm, and Sophisticated**, aiming to evoke the "Rasas" (flavors/emotions) of Indian culinary arts. It targets epicureans who value both cultural authenticity and modern refinement.

The visual style is a hybrid of **Minimalism and Tactile Design**. While the layout remains clean and spacious to ensure legibility, the surfaces utilize subtle textures—reminiscent of handmade paper or fine linen—and layered organic patterns. This approach ensures the UI feels "grounded" and physical rather than sterile. High-quality photography is the centerpiece, featuring macro shots of steam, textured spices, and intricate copperware to create an immersive, mouth-watering atmosphere.

## Colors

The palette is derived from the "Holy Trinity" of Indian spices: Chili, Saffron, and Turmeric. 

- **Chili Red (Primary):** A deep, burnt crimson used for high-emphasis actions and branding. It represents the heat and heart of the kitchen.
- **Saffron Orange (Secondary):** Used for accents, highlights, and storytelling elements. It adds vibrancy and a sense of luxury.
- **Turmeric Gold (Tertiary):** A warm, glowing yellow reserved for decorative elements, ratings, and subtle "member-only" calls to action.
- **Coffee Bean (Neutral):** A very dark brown, almost black, used for typography to maintain warmth and avoid the harshness of pure black.
- **Parchment (Background):** A soft, warm off-white that mimics the texture of a physical menu, providing a comfortable reading surface that doesn't strain the eyes.

## Typography

This design system utilizes a tiered typographic approach to balance heritage with readability. 

**Noto Serif** serves as the headline face. Its elegant serifs and classic proportions provide a "literary" feel that hints at historical Indian manuscripts and colonial-era elegance. It should be used for all major titles and section headers.

**Be Vietnam Pro** is used for body copy and UI labels. It is a contemporary sans-serif that offers exceptional clarity on screens. Its slightly rounded terminals and open apertures provide a friendly, approachable tone that complements the warmth of the brand. Use "Label-md" in all-caps for navigation items and small buttons to create a rhythmic, structured feel.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model for desktop to maintain an "editorial" look, centering content within a 1280px container. On smaller screens, the system transitions to a fluid model with generous side margins (24px).

A strict 8px rhythmic scale is used to define all vertical and horizontal spacing. Larger gaps (xl: 80px) should be used between major content sections to allow the high-quality imagery to "breathe." Gutters are set at 24px to ensure a clean separation between menu items and gallery images.

## Elevation & Depth

To align with the tactile nature of the brand, this design system avoids harsh, artificial shadows. Instead, it uses **Ambient, Tinted Shadows** and **Tonal Layering**.

- **Level 1 (Surface):** The Parchment background.
- **Level 2 (Cards):** A slightly lighter white (#FFFFFF) with a very soft, diffused shadow tinted with the Secondary color (e.g., `rgba(227, 124, 7, 0.08)`). This makes cards appear to glow slightly rather than just floating.
- **Level 3 (Interactive):** Elements like "Book a Table" buttons use a slightly deeper shadow and a subtle inner-glow to suggest a physical, pressed-metal or lacquered-wood quality.

Backdrop blurs (Glassmorphism) may be used sparingly on navigation bars to allow the vibrant food imagery to peek through as the user scrolls.

## Shapes

The shape language is **Organic and Rounded (Level 2)**. A base radius of 0.5rem (8px) is applied to all standard components. 

Large containers and featured imagery should use the `rounded-xl` (1.5rem / 24px) setting to evoke the soft curves of traditional clay pots and arched architecture. Buttons follow the `rounded-lg` (1rem / 16px) convention to feel comfortable and "hand-carved." Sharp corners should be avoided entirely to maintain the brand's inviting and warm personality.

## Components

### Buttons
Primary buttons use a solid Chili Red background with white text. Secondary buttons use a Saffron Orange border with a transparent center. All buttons should have a subtle 1px inner-border in a lighter tint of the base color to add a "beveled" tactile feel.

### Cards
Menu items are displayed on cards with a subtle "Block Print" pattern overlay in the background (opacity 3%). The card header uses Noto Serif, while price points are highlighted in Saffron Orange.

### Input Fields
Inputs use the Parchment background with a thin Coffee Bean border. Upon focus, the border transitions to Saffron Orange with a soft outer glow.

### Patterns & Dividers
Instead of simple lines, use SVG-based mandalas or stylized chili-vine patterns to divide sections. These should be rendered in a very low-contrast tint of the background color to remain decorative but not distracting.

### Chips/Tags
Dietary labels (Vegan, Spicy, Gluten-Free) use pill-shaped containers with background colors reflecting the spice palette (e.g., Turmeric for Mild, Chili for Spicy).