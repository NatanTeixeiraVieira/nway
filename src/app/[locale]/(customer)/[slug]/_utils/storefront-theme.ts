import { EstablishmentTheme } from '../_types/customer-storefront';

/** Fonts seeded in the fonts table that Google Fonts can serve. */
const GOOGLE_FONTS = new Set([
  'Inter',
  'Roboto',
  'Open Sans',
  'Lato',
  'Montserrat',
  'Poppins',
  'Nunito',
]);

const HEX = /^#[0-9A-Fa-f]{6}$/;

function relativeLuminance(hex: string): number {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };

  const r = channel(parseInt(hex.slice(1, 3), 16));
  const g = channel(parseInt(hex.slice(3, 5), 16));
  const b = channel(parseInt(hex.slice(5, 7), 16));

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Black or white, whichever reads better on top of the merchant's color.
 * Without this a light primary would keep the default white label and become
 * unreadable — the merchant picks the surface, not the text sitting on it.
 */
function readableOn(hex: string): string {
  return relativeLuminance(hex) > 0.45 ? '#101216' : '#ffffff';
}

function isDark(hex: string): boolean {
  return relativeLuminance(hex) < 0.35;
}

/**
 * Success / warning / destructive keep their meaning across every storefront,
 * so the merchant does not pick them — but their tints have to sit on the
 * merchant's surface, and their text has to stay legible on it.
 */
function semanticTokens(surface: string): string {
  const dark = isDark(surface);

  const success = 'oklch(0.64 0.2 148)';
  const warning = 'oklch(0.72 0.16 65)';
  const destructive = 'oklch(0.577 0.245 27.325)';

  return `
  --success: ${success};
  --success-foreground: ${dark ? 'oklch(0.78 0.15 150)' : 'oklch(0.42 0.13 150)'};
  --success-muted: color-mix(in oklab, ${success} ${dark ? '24%' : '14%'}, ${surface});

  --warning: ${warning};
  --warning-foreground: ${dark ? 'oklch(0.82 0.13 70)' : 'oklch(0.48 0.13 65)'};
  --warning-muted: color-mix(in oklab, ${warning} ${dark ? '24%' : '14%'}, ${surface});

  --destructive: ${destructive};
  --destructive-strong: ${dark ? 'oklch(0.76 0.16 27)' : 'oklch(0.55 0.22 27)'};
  --destructive-muted: color-mix(in oklab, ${destructive} ${dark ? '26%' : '14%'}, ${surface});
  --destructive-subtle: color-mix(in oklab, ${destructive} ${dark ? '14%' : '6%'}, ${surface});
  --destructive-border: color-mix(in oklab, ${destructive} ${dark ? '40%' : '24%'}, ${surface});`;
}

export function googleFontHref(fontName: string): string | null {
  if (!GOOGLE_FONTS.has(fontName)) return null;

  const family = fontName.replace(/ /g, '+');
  return `https://fonts.googleapis.com/css2?family=${family}:wght@400;500;600;700&display=swap`;
}

export function fontStack(fontName: string): string {
  return `'${fontName}', ui-sans-serif, system-ui, sans-serif`;
}

/**
 * Maps the merchant's palette onto the design-system tokens, following the
 * meaning each color is given on the personalization screen. Neutrals the
 * merchant does not choose (borders, zebra striping) are derived from the text
 * color so the storefront still holds together on a dark palette.
 */
export function buildThemeCss(theme: EstablishmentTheme): string {
  const colors = [
    theme.primaryColor,
    theme.secondaryColor,
    theme.accentColor,
    theme.backgroundColor,
    theme.surfaceColor,
    theme.textPrimaryColor,
    theme.textSecondaryColor,
  ];

  if (colors.some((color) => !HEX.test(color))) return '';

  return `
[data-storefront-theme] {
  --primary: ${theme.primaryColor};
  --primary-foreground: ${readableOn(theme.primaryColor)};
  --ring: ${theme.primaryColor};

  --secondary: ${theme.secondaryColor};
  --secondary-foreground: ${readableOn(theme.secondaryColor)};

  --accent: color-mix(in oklab, ${theme.accentColor} 14%, ${theme.surfaceColor});
  --accent-foreground: ${theme.accentColor};
  --accent-subtle: color-mix(in oklab, ${theme.accentColor} 7%, ${theme.surfaceColor});
  --accent-border: color-mix(in oklab, ${theme.accentColor} 32%, ${theme.surfaceColor});
  --primary-strong: ${theme.accentColor};

  --background: ${theme.backgroundColor};
  --surface: ${theme.backgroundColor};
  --card: ${theme.surfaceColor};
  --popover: ${theme.surfaceColor};

  --foreground: ${theme.textPrimaryColor};
  --card-foreground: ${theme.textPrimaryColor};
  --popover-foreground: ${theme.textPrimaryColor};
  --muted-foreground: ${theme.textSecondaryColor};
  --muted-foreground-soft: color-mix(in oklab, ${theme.textSecondaryColor} 78%, ${theme.surfaceColor});

  --muted: color-mix(in oklab, ${theme.textPrimaryColor} 6%, ${theme.surfaceColor});
  --border: color-mix(in oklab, ${theme.textPrimaryColor} 14%, ${theme.surfaceColor});
  --border-strong: color-mix(in oklab, ${theme.textPrimaryColor} 22%, ${theme.surfaceColor});
  --input: color-mix(in oklab, ${theme.textPrimaryColor} 16%, ${theme.surfaceColor});
  --zebra: color-mix(in oklab, ${theme.textPrimaryColor} 3%, ${theme.surfaceColor});

  --brand: ${theme.primaryColor};
  --brand-foreground: ${readableOn(theme.primaryColor)};
${semanticTokens(theme.surfaceColor)}

  font-family: ${fontStack(theme.fontName)};
}

/* The base size has to land on the root: every size in the design system is
   rem-based, so scaling here scales type and spacing together. */
:root:has([data-storefront-theme]) {
  font-size: ${theme.baseFontSize}px;
}

/* The themed wrapper covers the viewport, but overscroll would still reveal
   the app's own background behind it. */
body:has([data-storefront-theme]) {
  background: ${theme.backgroundColor};
}
`.trim();
}
