/**
 * Quick Reference: Design Tokens Usage Cheatsheet
 * Copy-paste these imports and examples into your components
 */

// ============================================================================
// IMPORTS
// ============================================================================

// import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses, CARD_STYLES, BADGE_STYLES, getStatusBadgeClasses, getAccountTypeIconColor } from '@/lib/design-tokens'
// import { cn } from '@/lib/utils'

// ============================================================================
// TYPOGRAPHY QUICK USAGE
// ============================================================================

/**
 * Headings
 */
// <h1 className={TYPOGRAPHY.h1}>Main Title</h1>
// <h2 className={TYPOGRAPHY.h2}>Section Title</h2>
// <h3 className={TYPOGRAPHY.h3}>Subsection</h3>
// <h4 className={TYPOGRAPHY.h4}>Card Title</h4>
// <h5 className={TYPOGRAPHY.h5}>Small Title</h5>

/**
 * Body Text
 */
// <p className={TYPOGRAPHY.body}>Regular paragraph text</p>
// <p className={TYPOGRAPHY.bodySmall}>Smaller paragraph text</p>

/**
 * Labels (Used in cards for field names)
 */
// <p className={TYPOGRAPHY.label}>AVAILABLE BALANCE</p>
// <p className={TYPOGRAPHY.labelSmall}>USED 60%</p>

// ============================================================================
// COLORS QUICK USAGE
// ============================================================================

/**
 * Text Colors - Always use these instead of hardcoding
 */
// <p className={COLORS.textPrimary}>Main text - auto dark mode</p>
// <p className={COLORS.textSecondary}>Secondary text - auto dark mode</p>
// <p className={COLORS.textTertiary}>Tertiary/muted text</p>
// <p className={COLORS.textMuted}>Very low emphasis</p>

/**
 * Status Indicators
 */
// <div className={COLORS.successBg}>✓ Success message</div>
// <div className={COLORS.errorBg}>✗ Error message</div>
// <div className={COLORS.warningBg}>! Warning message</div>
// <div className={COLORS.infoBg}>ℹ Info message</div>

/**
 * Icon Colors
 */
// <Building2 className={`${ICON_SIZES.lg} ${COLORS.bankIcon}`} />
// <Smartphone className={`${ICON_SIZES.lg} ${COLORS.ewalletIcon}`} />
// <Banknote className={`${ICON_SIZES.lg} ${COLORS.cashIcon}`} />

// ============================================================================
// ICON SIZES QUICK USAGE
// ============================================================================

// <Icon className={ICON_SIZES.xs} />    {/* h-3 w-3 */}
// <Icon className={ICON_SIZES.sm} />    {/* h-4 w-4 */}
// <Icon className={ICON_SIZES.md} />    {/* h-5 w-5 - most common */}
// <Icon className={ICON_SIZES.lg} />    {/* h-6 w-6 */}
// <Icon className={ICON_SIZES.xl} />    {/* h-7 w-7 - large */}
// <Icon className={ICON_SIZES['2xl']} /> {/* h-8 w-8 - extra large */}

// ============================================================================
// CARDS QUICK USAGE
// ============================================================================

/**
 * Method 1: Using utility classes (recommended for simple cases)
 */
// <div className="card-base p-6">
//   <p className={TYPOGRAPHY.label}>Label</p>
//   <h3 className={TYPOGRAPHY.h4}>Card Title</h3>
//   <Icon className={`${ICON_SIZES.md} ${COLORS.info}`} />
// </div>

/**
 * Method 2: Using helper function (recommended for consistency)
 */
// <div className={`${getCardClasses('light')} p-6`}>
//   Light background card
// </div>
//
// <div className={`${getCardClasses('dark')} p-6`}>
//   Dark background card
// </div>

/**
 * Method 3: Using constants directly (for custom styling)
 */
// <div className={cn(CARD_STYLES.base, CARD_STYLES.backgroundLight, CARD_STYLES.borderLight, "p-6")}>
//   Custom card
// </div>

/**
 * Interactive cards (with hover effects)
 */
// <div className="card-interactive p-6">
//   Clickable card with hover state
// </div>

// ============================================================================
// BADGES QUICK USAGE
// ============================================================================

/**
 * Using utility classes
 */
// <span className="badge-success">Paid</span>
// <span className="badge-error">Overdue</span>
// <span className="badge-warning">Pending</span>
// <span className="badge-info">Processing</span>

/**
 * Using helper function
 */
// <span className={getBadgeClasses('success')}>Status Text</span>
// <span className={getBadgeClasses('error')}>Status Text</span>

/**
 * Using constants
 */
// <span className={`${BADGE_STYLES.base} ${BADGE_STYLES.success}`}>
//   Custom Badge
// </span>

/**
 * Status badges
 */
// const statusStyle = getStatusBadgeClasses('PAID')
// <span className={statusStyle.container}>
//   <Icon className={statusStyle.text} />
//   Paid
// </span>

// ============================================================================
// COMPLETE CARD EXAMPLE
// ============================================================================

/**
 * EXAMPLE: Complete card component with all design tokens
 */

/*
'use client'

import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses } from '@/lib/design-tokens'
import { CreditCard, ArrowUp } from 'lucide-react'
import { formatRupiah } from '@/lib/utils'

export function ExampleCard() {
  const balance = 5000000

  return (
    <div className={`${getCardClasses('light')} p-6`}>
      {/* Header with icon */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className={TYPOGRAPHY.label}>Credit Limit</p>
          <h3 className={TYPOGRAPHY.h4}>Rp 5.000.000</h3>
        </div>
        <CreditCard className={`${ICON_SIZES.lg} ${COLORS.info}`} />
      </div>

      {/* Status badge */}
      <div className="mb-4">
        <span className="badge-success">Low usage</span>
      </div>

      {/* Content */}
      <p className={COLORS.textSecondary}>Available: {formatRupiah(balance)}</p>
    </div>
  )
}
*/

// ============================================================================
// ACCOUNT TYPE STYLING EXAMPLE
// ============================================================================

/**
 * EXAMPLE: Using account type icons with proper colors
 */

/*
import { COLORS, ICON_SIZES, getAccountTypeIconColor } from '@/lib/design-tokens'

const accountType = 'bank' // 'bank', 'ewallet', 'cash', 'virtual'
const iconColor = getAccountTypeIconColor(accountType)

<Building2 className={`${ICON_SIZES.lg} ${iconColor}`} />
*/

// ============================================================================
// COMMON PATTERNS
// ============================================================================

/**
 * Pattern 1: Primary label with data
 */
/*
<div>
  <p className={TYPOGRAPHY.label}>AVAILABLE BALANCE</p>
  <p className={COLORS.textPrimary}>{formatRupiah(amount)}</p>
</div>
*/

/**
 * Pattern 2: Status indicator with icon
 */
/*
<div className={cn(COLORS.successBg, "p-3 rounded-lg flex items-center gap-2")}>
  <CheckCircle2 className={ICON_SIZES.md} />
  <p className={TYPOGRAPHY.bodySmall}>Payment successful</p>
</div>
*/

/**
 * Pattern 3: Progress with label
 */
/*
<div className="space-y-2">
  <div className="flex justify-between">
    <p className={TYPOGRAPHY.label}>PROGRESS</p>
    <p className={COLORS.textSecondary}>45%</p>
  </div>
  <Progress value={45} className="h-2 bg-slate-100 dark:bg-slate-800" />
</div>
*/

/**
 * Pattern 4: Icon + title card
 */
/*
<div className={`${getCardClasses('light')} p-6`}>
  <div className="flex items-center gap-4 mb-4">
    <div className="h-12 w-12 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
      <Icon className={ICON_SIZES.lg} />
    </div>
    <h3 className={TYPOGRAPHY.h4}>Card Title</h3>
  </div>
  <p className={COLORS.textSecondary}>Description text</p>
</div>
*/

// ============================================================================
// DON'T - Common mistakes to avoid
// ============================================================================

/*
❌ Don't hardcode colors:
  <p className="text-blue-500">Text</p>

✅ Do use design tokens:
  <p className={COLORS.info}>Text</p>

❌ Don't use inconsistent font sizes:
  <h3 className="text-xl">Title</h3>
  <h3 className="text-2xl">Title</h3>

✅ Do use typography constants:
  <h3 className={TYPOGRAPHY.h4}>Title</h3>
  <h3 className={TYPOGRAPHY.h4}>Title</h3>

❌ Don't forget dark mode:
  <p className="text-slate-900">Text</p>

✅ Do use dark mode support:
  <p className={COLORS.textPrimary}>Text</p>

❌ Don't use arbitrary icon sizes:
  <Icon className="h-7 w-7" />

✅ Do use icon size constants:
  <Icon className={ICON_SIZES.xl} />
*/

// ============================================================================
// UTILITIES & HELPER FUNCTIONS
// ============================================================================

/*
✓ getCardClasses(variant: 'light' | 'dark'): string
  Returns complete card styling for consistent appearance

✓ getBadgeClasses(variant: 'success' | 'error' | 'warning' | 'info' | 'secondary'): string
  Returns badge styling with proper colors

✓ getTextColor(level: 'primary' | 'secondary' | 'tertiary' | 'muted'): string
  Returns appropriate text color for hierarchy

✓ getAccountTypeIconColor(type: string): string
  Returns icon color based on account type

✓ getStatusBadgeClasses(status: string): { container: string; text: string }
  Returns container and text colors for status badges
*/

// ============================================================================
// CSS UTILITY CLASSES (Alternative to constants)
// ============================================================================

/*
Typography classes:
  .text-h1 to .text-h5      - Heading sizes
  .text-body, .text-body-small - Body text
  .text-label, .text-label-small - Labels
  .text-caption             - Captions

Card classes:
  .card-base                - Basic card
  .card-interactive         - Hoverable card
  .card-dark                - Dark variant

Badge classes:
  .badge-base               - Base badge
  .badge-success, .badge-error, .badge-warning, .badge-info - Status badges
  .badge-secondary          - Secondary badge

Icon classes:
  .icon-xs to .icon-2xl     - Icon sizes

Text color classes:
  .text-primary, .text-secondary, .text-tertiary, .text-muted
*/

// ============================================================================
// WHEN TO USE WHAT
// ============================================================================

/*
Use constants when:
  - Combining multiple token values
  - Need type safety and autocomplete
  - Creating reusable styled components
  - Building dynamic styling logic

Use utility classes when:
  - Creating simple components
  - Quick prototyping
  - Don't need programmatic control
  - Just need basic styling

Use helper functions when:
  - Need conditional styling
  - Creating status-based colors
  - Reducing code duplication
*/

export {}
