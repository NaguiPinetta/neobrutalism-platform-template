# UI Style Guide: Neo-Brutalist Design System

## Layout Principles

### Grid & Spacing
- Use consistent spacing scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px
- Grid layouts: Use CSS Grid or Flexbox with consistent gaps
- Intentional offsets: Occasionally shift elements 2-4px for emphasis (not chaotic)
- Card spacing: 16-24px between cards
- Section spacing: 32-48px between major sections

### Typography Hierarchy
- H1: Bold, 32-40px (page titles)
- H2: Bold, 24-28px (section headers)
- H3: Bold, 18-20px (subsection headers)
- Body: Regular, 16px (default)
- Small: Regular, 14px (metadata, labels)
- Use bold for emphasis, not italic

## Component Recipes

### Button
- Border: 2-3px solid
- Shadow: 4px offset (x: 4px, y: 4px)
- Padding: 12px 24px
- Hover: Translate (-2px, -2px), shadow shifts
- Active: Translate (2px, 2px), shadow reduces
- Focus: Visible ring (2-3px)

### Card
- Border: 2-3px solid
- Shadow: 6px offset (x: 6px, y: 6px)
- Border radius: 4-8px (slight rounding)
- Background: Flat color (no gradients)
- Padding: 24px

### Input
- Border: 2-3px solid
- Height: 44px (touch-friendly)
- Padding: 12px 16px
- Focus: Border color changes + visible ring
- Shadow: None (or subtle on focus)

### Table
- Border: 2px on header row
- Row borders: 1px (subtle)
- Cell padding: 12px 16px
- Header: Bold, background slightly different
- Hover row: Background change + slight translate

### Modal/Dialog
- Border: 3-4px solid
- Shadow: 8px offset
- Border radius: 8px
- Backdrop: Semi-transparent overlay
- Max width: 600px (or responsive)

## Color Tokens

### Light Mode
- Background: #FFFFFF
- Surface: #F8F9FA
- Border: #000000 (or dark gray #1A1A1A)
- Text: #000000
- Text Secondary: #666666
- Accent: #0066FF (or brand color)
- Accent Hover: Darker shade
- Shadow: #000000 (20-30% opacity)

### Dark Mode
- Background: #1A1A1A
- Surface: #2A2A2A
- Border: #FFFFFF (or light gray #E0E0E0)
- Text: #FFFFFF
- Text Secondary: #AAAAAA
- Accent: #0066FF (same or adjusted)
- Accent Hover: Lighter shade
- Shadow: #000000 (40-50% opacity)

## Do's and Don'ts

### Do's
- ✅ Use consistent border widths (2-4px)
- ✅ Keep shadows hard and offset (no blur)
- ✅ Maintain high contrast for readability
- ✅ Use bold typography for hierarchy
- ✅ Make interactive states obvious
- ✅ Keep spacing consistent
- ✅ Use flat colors (no gradients)

### Don'ts
- ❌ Don't use blur on shadows
- ❌ Don't use gradients or textures
- ❌ Don't make borders too thin (< 2px)
- ❌ Don't sacrifice readability for style
- ❌ Don't use too many colors (stick to accent + neutrals)
- ❌ Don't make hover states too subtle
- ❌ Don't use rounded corners > 8px

## Accessibility
- Focus rings must be visible (2-3px, high contrast)
- Text contrast ratio: Minimum 4.5:1 (WCAG AA)
- Interactive elements: Minimum 44x44px touch target
- Keyboard navigation: All interactive elements focusable
- Screen readers: Proper semantic HTML and ARIA labels

