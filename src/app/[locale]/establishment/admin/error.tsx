'use client';

import { ErrorBoundary } from '@/types/utils';
import ErrorFallback from '../_components/error-fallback';

export default function AdminError({ reset }: ErrorBoundary) {
  return <ErrorFallback reset={reset} />;
}
