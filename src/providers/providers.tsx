'use client';

import Sienna from '@/components/accessibility/sienna';
import Vlibras from '@/components/accessibility/vlibras';
import { Toaster } from '@/components/ui/sonner';
import { queryClient } from '@/lib/query-client';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';

type ProvidersProps = {
  children: ReactNode;
};

export default function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster />
      <Sienna />
      <Vlibras />
    </QueryClientProvider>
  );
}
