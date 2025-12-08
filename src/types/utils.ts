export type LayoutProps<Params = {}> = {
  children: React.ReactNode;
  params: Promise<Params>;
};
