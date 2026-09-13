'use client';

import { locales } from '@/i18n/routing';
import Script from 'next/script';
import './styles.css';

const langMapper: Record<(typeof locales)[number], string> = {
  br: 'pt',
};

export default function Sienna() {
  const currentLocale = 'br';
  return (
    <Script
      src="https://cdn.jsdelivr.net/npm/sienna-accessibility/dist/sienna-accessibility.umd.js"
      strategy="afterInteractive"
      onLoad={() => {
        // @ts-ignore
        window.Sienna?.init({
          theme: 'dark',
          language: 'pt',
          privacy: 'strict',
        });

        const KEY = 'asw-user-settings';
        if (typeof window !== 'undefined' && !localStorage.getItem(KEY)) {
          localStorage.setItem(
            KEY,
            JSON.stringify({ lang: langMapper[currentLocale], states: {} }),
          );
        }
      }}
    />
  );
}
