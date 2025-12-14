export type LayoutProps<Params = {}> = {
  children: React.ReactNode;
  params: Promise<Params>;
};

export type ErrorBoundary = {
  error: Error & { digest?: string };
  reset: VoidFunction;
};
