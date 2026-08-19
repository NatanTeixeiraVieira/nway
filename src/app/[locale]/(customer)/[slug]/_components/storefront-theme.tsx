import { cn } from '@/lib/utils';
import { ReactNode } from 'react';
import { EstablishmentTheme } from '../_types/customer-storefront';
import { buildThemeCss, googleFontHref } from '../_utils/storefront-theme';

type Props = {
  /** Null when the merchant never configured a theme, or is unknown. */
  theme: EstablishmentTheme | null;
  className?: string;
  children: ReactNode;
};

/**
 * Wraps a customer-facing area in the merchant's palette and typography.
 * Falls back to the app's own tokens when there is no theme to apply.
 */
export default function StorefrontTheme({ theme, className, children }: Props) {
  if (!theme) {
    return <div className={className}>{children}</div>;
  }

  const themeCss = buildThemeCss(theme);
  const fontHref = googleFontHref(theme.fontName);

  return (
    <>
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      {themeCss && <style>{themeCss}</style>}

      <div
        data-storefront-theme=""
        className={cn('bg-background text-foreground', className)}
      >
        {children}
      </div>
    </>
  );
}
