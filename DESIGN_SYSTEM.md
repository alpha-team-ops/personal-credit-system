# Design System Guide

## Overview

This design system ensures consistency in typography, colors, spacing, and component styling across all pages of the Personal Credit System application. It automatically adapts to light and dark modes.

## Typography

### Import

```tsx
import { TYPOGRAPHY } from '@/lib/design-tokens'
```

### Usage Examples

```tsx
// Headings
<h1 className={TYPOGRAPHY.h1}>Page Title</h1>
<h2 className={TYPOGRAPHY.h2}>Section Title</h2>
<h3 className={TYPOGRAPHY.h3}>Subsection</h3>

// Body text
<p className={TYPOGRAPHY.body}>Regular body text</p>
<p className={TYPOGRAPHY.bodySmall}>Smaller body text</p>

// Labels (common in cards)
<p className={TYPOGRAPHY.label}>CREDIT LIMIT</p>
<p className={TYPOGRAPHY.labelSmall}>AVAILABLE</p>

// Captions
<p className={TYPOGRAPHY.caption}>Additional information</p>
```

### Available Typography Classes

- `h1` - text-4xl font-black tracking-tight
- `h2` - text-3xl font-black tracking-tight
- `h3` - text-2xl font-black tracking-tight
- `h4` - text-xl font-black tracking-tight
- `h5` - text-lg font-black tracking-tight
- `body` - text-sm font-medium
- `bodySmall` - text-sm font-medium
- `bodyXSmall` - text-xs font-medium
- `label` - text-[10px] font-black uppercase tracking-widest
- `labelSmall` - text-[9px] font-black uppercase tracking-widest
- `caption` - text-[10px] font-semibold
- `captionSmall` - text-[9px] font-semibold

## Colors

### Import

```tsx
import { COLORS, getTextColor, getAccountTypeIconColor } from '@/lib/design-tokens'
```

### Text Colors

Always use semantic text colors for proper dark mode support:

```tsx
// Primary text (headings, main content)
<p className={COLORS.textPrimary}>Main heading</p>

// Secondary text (subheadings, descriptions)
<p className={COLORS.textSecondary}>Secondary information</p>

// Tertiary text (less important info)
<p className={COLORS.textTertiary}>Tertiary information</p>

// Muted text (very low emphasis)
<p className={COLORS.textMuted}>Muted information</p>

// Helper function for conditional colors
<p className={getTextColor('primary')}>Text with function</p>
```

### Status Colors

```tsx
// Success state
<div className={COLORS.successBg}>Success message</div>
<Icon className={COLORS.success} />

// Error state
<div className={COLORS.errorBg}>Error message</div>
<Icon className={COLORS.error} />

// Warning state
<div className={COLORS.warningBg}>Warning message</div>
<Icon className={COLORS.warning} />

// Info state
<div className={COLORS.infoBg}>Info message</div>
<Icon className={COLORS.info} />
```

### Account Type Icon Colors

```tsx
import { COLORS, getAccountTypeIconColor } from '@/lib/design-tokens'

// Direct usage
<Building2 className={COLORS.bankIcon} />

// Helper function
const accountType = 'bank';
<Icon className={getAccountTypeIconColor(accountType)} />

// Types: 'bank', 'ewallet', 'cash', 'virtual', default
```

## Icon Sizes

### Import

```tsx
import { ICON_SIZES } from '@/lib/design-tokens'
```

### Usage

```tsx
// Use consistent sizes
<Icon className={ICON_SIZES.sm} /> {/* h-4 w-4 */}
<Icon className={ICON_SIZES.md} /> {/* h-5 w-5 */}
<Icon className={ICON_SIZES.lg} /> {/* h-6 w-6 */}
<Icon className={ICON_SIZES.xl} /> {/* h-7 w-7 */}

// Or use CSS utility classes
<Icon className="icon-md" />
<Icon className="icon-lg" />
```

### Available Sizes

- `xs` - h-3 w-3
- `sm` - h-4 w-4
- `md` - h-5 w-5 (most common)
- `lg` - h-6 w-6
- `xl` - h-7 w-7
- `2xl` - h-8 w-8

## Card Styling

### Import

```tsx
import { CARD_STYLES, getCardClasses } from '@/lib/design-tokens'
```

### Usage

```tsx
// Simple approach using utility classes
<div className="card-base p-6">
  Light card with default styling
</div>

<div className="card-interactive p-6">
  Interactive card with hover effects
</div>

// Using constants
<div className={`${CARD_STYLES.base} ${CARD_STYLES.backgroundLight} ${CARD_STYLES.borderLight} p-6`}>
  Card with explicit styling
</div>

// Using helper function
<div className={`${getCardClasses('light')} p-6`}>
  Card with light variant
</div>

<div className={`${getCardClasses('dark')} p-6`}>
  Card with dark variant
</div>
```

### Card Variants

- `card-base` - Basic card: rounded-2xl, border, transition, dark mode support
- `card-interactive` - Card with hover effects: includes cursor-pointer, hover shadow, group effects
- `card-dark` - Darker card for contrast

## Badges

### Import

```tsx
import { BADGE_STYLES, getBadgeClasses } from '@/lib/design-tokens'
```

### Usage

```tsx
// Using utility classes
<span className="badge-success">Paid</span>
<span className="badge-error">Overdue</span>
<span className="badge-warning">Pending</span>
<span className="badge-info">Processing</span>
<span className="badge-secondary">Draft</span>

// Using helper function
<span className={getBadgeClasses('success')}>Paid</span>

// Manual composition
<span className={`${BADGE_STYLES.base} ${BADGE_STYLES.success}`}>
  Custom Badge
</span>
```

## Complete Card Example

```tsx
'use client'

import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses, getStatusBadgeClasses } from '@/lib/design-tokens'
import { CreditCard } from 'lucide-react'

export function CreditLimitCard() {
  return (
    <div className={`${getCardClasses('light')} p-6`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className={TYPOGRAPHY.label}>Credit Limit</p>
          <h3 className={TYPOGRAPHY.h4}>Rp 5.000.000</h3>
        </div>
        <CreditCard className={`${ICON_SIZES.lg} ${COLORS.info}`} />
      </div>

      {/* Status Badge */}
      <div className="mb-4">
        <span className="badge-success">Low usage</span>
      </div>

      {/* Content */}
      <p className={COLORS.textSecondary}>Available: Rp 3.800.000</p>
    </div>
  )
}
```

## Quick Reference - Most Common Classes

### Typography
- `.text-label` - For card labels (uppercase, small)
- `.text-h3` / `.text-h4` - For card titles
- `.text-body` - For regular body text
- `.text-tertiary` - For muted descriptions

### Cards
- `.card-base` - Default card styling
- `.card-interactive` - Clickable cards

### Icons
- `.icon-md` - h-5 w-5 (default for most icons)
- `.icon-lg` - h-6 w-6 (for larger icons)
- `.status-success` / `.status-error` - For status icons

### Text Colors
- `.text-primary` - Main headings
- `.text-secondary` - Subheadings/descriptions
- `.text-tertiary` - Low emphasis info

### Badges
- `.badge-success` - Success/paid status
- `.badge-error` - Error/overdue status
- `.badge-warning` - Warning/pending status
- `.badge-info` - Info status

## Dark Mode Support

All colors automatically adapt to dark mode. No special configuration needed:

```tsx
// This works for both light and dark modes
<p className={COLORS.textPrimary}>Text that adapts to theme</p>
<div className={COLORS.successBg}>Status that adapts to theme</div>
<div className="card-base">Card that adapts to theme</div>
```

## Migration from Old Code

### Before
```tsx
<div className="rounded-2xl p-6 border bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-700">
  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">LABEL</p>
  <p className="text-xl font-black text-slate-900 dark:text-slate-100">Title</p>
  <Icon className="h-6 w-6 text-blue-500" />
</div>
```

### After
```tsx
import { TYPOGRAPHY, COLORS, ICON_SIZES } from '@/lib/design-tokens'

<div className="card-base p-6">
  <p className={TYPOGRAPHY.label}>LABEL</p>
  <p className={TYPOGRAPHY.h4}>Title</p>
  <Icon className={`${ICON_SIZES.lg} ${COLORS.info}`} />
</div>
```

## Files Modified

- `lib/design-tokens.ts` - Main design tokens file
- `app/globals.css` - Utility classes and CSS variables
- Components will be gradually updated to use these tokens

## Maintenance

When updating the design system:
1. Update the constant in `lib/design-tokens.ts`
2. All components using that constant will automatically update
3. Utility classes in `app/globals.css` are secondary and should match `design-tokens.ts`
