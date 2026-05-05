/**
 * Design Tokens - Centralized styling constants for consistent UI across all pages
 * Ensures font sizes, weights, colors, and spacing are uniform
 * Supports both light and dark mode automatically
 */

export const TYPOGRAPHY = {
  // Headings
  h1: 'text-4xl font-black tracking-tight',
  h2: 'text-3xl font-black tracking-tight',
  h3: 'text-2xl font-black tracking-tight',
  h4: 'text-xl font-black tracking-tight',
  h5: 'text-lg font-black tracking-tight',

  // Body text
  body: 'text-sm font-medium',
  bodySmall: 'text-sm font-medium',
  bodyXSmall: 'text-xs font-medium',

  // Labels and captions
  label: 'text-[10px] font-black uppercase tracking-widest',
  labelSmall: 'text-[9px] font-black uppercase tracking-widest',
  caption: 'text-[10px] font-semibold',
  captionSmall: 'text-[9px] font-semibold',
} as const;

export const COLORS = {
  // Text - uses semantic foreground colors from theme
  textPrimary: 'text-slate-900 dark:text-slate-100',
  textSecondary: 'text-slate-700 dark:text-slate-300',
  textTertiary: 'text-slate-500 dark:text-slate-400',
  textMuted: 'text-slate-400 dark:text-slate-500',
  textInverse: 'text-slate-100 dark:text-slate-900',

  // Status colors - semantic
  success: 'text-emerald-500',
  successBg: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  error: 'text-red-500',
  errorBg: 'bg-red-500/10 text-red-500 border-red-500/20',
  warning: 'text-yellow-500',
  warningBg: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  info: 'text-blue-500',
  infoBg: 'bg-blue-500/10 text-blue-500 border-blue-500/20',

  // Account type icons
  bankIcon: 'text-blue-500',
  ewalletIcon: 'text-orange-500',
  cashIcon: 'text-emerald-500',
  virtualIcon: 'text-purple-500',
  defaultIcon: 'text-slate-500',
} as const;

export const ICON_SIZES = {
  xs: 'h-3 w-3',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-7 w-7',
  '2xl': 'h-8 w-8',
} as const;

export const SPACING = {
  xs: '2px',
  sm: '4px',
  base: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
} as const;

export const CARD_STYLES = {
  // Base card styling - use these as defaults
  base: 'rounded-2xl border transition-all duration-300',
  backgroundLight: 'bg-white dark:bg-slate-900/40',
  borderLight: 'border-slate-200 dark:border-slate-700',
  backgroundDark: 'bg-slate-50 dark:bg-slate-900/70',
  borderDark: 'border-slate-300 dark:border-slate-600',

  // Interactive states
  interactive:
    'cursor-pointer hover:shadow-lg hover:shadow-slate-900/10 dark:hover:shadow-slate-900/50 group transition-all',
  hover: 'hover:border-slate-300 dark:hover:border-slate-600',
} as const;

export const BADGE_STYLES = {
  base: 'inline-flex px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border',
  success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  error: 'bg-red-500/10 text-red-500 border-red-500/20',
  warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  info: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  secondary: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
} as const;

export const BUTTON_SIZES = {
  xs: 'h-7 w-7',
  sm: 'h-9 w-9',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
} as const;

/**
 * Color scheme mapping for different semantic purposes
 * Automatically adapts to light/dark mode
 */
export const COLOR_SCHEMES = {
  primary: {
    light: 'bg-blue-500',
    dark: 'bg-blue-400',
    text: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  secondary: {
    light: 'bg-slate-500',
    dark: 'bg-slate-400',
    text: 'text-slate-500',
    bg: 'bg-slate-500/10',
    border: 'border-slate-500/20',
  },
  success: {
    light: 'bg-emerald-500',
    dark: 'bg-emerald-400',
    text: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  error: {
    light: 'bg-red-500',
    dark: 'bg-red-400',
    text: 'text-red-500',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
  },
  warning: {
    light: 'bg-yellow-500',
    dark: 'bg-yellow-400',
    text: 'text-yellow-500',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  info: {
    light: 'bg-blue-500',
    dark: 'bg-blue-400',
    text: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
} as const;

/**
 * Helper function to create consistent card styling
 */
export function getCardClasses(variant: 'light' | 'dark' = 'light'): string {
  const base = CARD_STYLES.base;
  const background =
    variant === 'light' ? CARD_STYLES.backgroundLight : CARD_STYLES.backgroundDark;
  const border = variant === 'light' ? CARD_STYLES.borderLight : CARD_STYLES.borderDark;
  return `${base} ${background} ${border}`;
}

/**
 * Helper function to create consistent badge styling
 */
export function getBadgeClasses(
  variant: 'success' | 'error' | 'warning' | 'info' | 'secondary' = 'secondary'
): string {
  return `${BADGE_STYLES.base} ${BADGE_STYLES[variant]}`;
}

/**
 * Helper function to get consistent text color based on context
 */
export function getTextColor(level: 'primary' | 'secondary' | 'tertiary' | 'muted' = 'primary'): string {
  switch (level) {
    case 'primary':
      return COLORS.textPrimary;
    case 'secondary':
      return COLORS.textSecondary;
    case 'tertiary':
      return COLORS.textTertiary;
    case 'muted':
      return COLORS.textMuted;
    default:
      return COLORS.textPrimary;
  }
}

/**
 * Helper function to get icon styling based on account type
 */
export function getAccountTypeIconColor(type: string): string {
  switch (type) {
    case 'bank':
      return COLORS.bankIcon;
    case 'ewallet':
      return COLORS.ewalletIcon;
    case 'cash':
      return COLORS.cashIcon;
    case 'virtual':
      return COLORS.virtualIcon;
    default:
      return COLORS.defaultIcon;
  }
}

/**
 * Helper function to get status badge styling
 */
export function getStatusBadgeClasses(status: string): {
  container: string;
  text: string;
} {
  const statusMap: Record<
    string,
    { container: string; text: string }
  > = {
    'PAID': { container: 'bg-emerald-500/10', text: 'text-emerald-500' },
    'UNPAID': { container: 'bg-red-500/10', text: 'text-red-500' },
    'BILLED': { container: 'bg-yellow-500/10', text: 'text-yellow-500' },
    'OVERDUE': { container: 'bg-red-500/10', text: 'text-red-500' },
    'PENDING': { container: 'bg-blue-500/10', text: 'text-blue-500' },
    'COMPLETED': { container: 'bg-emerald-500/10', text: 'text-emerald-500' },
  };

  return statusMap[status] || { container: 'bg-slate-500/10', text: 'text-slate-500' };
}
