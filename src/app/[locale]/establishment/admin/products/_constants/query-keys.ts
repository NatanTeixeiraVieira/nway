export const ProductQueryKeys = {
  all: () => ['products'] as const,
  lists: () => [...ProductQueryKeys.all(), 'list'] as const,
  list: (page: number, limit: number) =>
    [...ProductQueryKeys.lists(), page, limit] as const,
  details: () => [...ProductQueryKeys.all(), 'detail'] as const,
  findById: (id: string | null) => ['productById', id],
  detail: (id: string) => [...ProductQueryKeys.details(), id] as const,
  categories: () => ['product-categories'] as const,
} as const;
