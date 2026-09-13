'use client';

import Script from 'next/script';

export default function Vlibras() {
  return (
    <Script
      src="https://vlibras.gov.br/app/vlibras-plugin.js"
      strategy="afterInteractive"
      onLoad={() => {
        // @ts-ignore
        new window.VLibras.Widget({
          rootPath: 'https://vlibras.gov.br/app',
          avatar: 'icaro', // 'icaro' | 'hosana' | 'guga' | 'random'
          position: 'R', // 'R' (direita, padrão) | 'L' (esquerda)
        });
      }}
    />
  );
}
