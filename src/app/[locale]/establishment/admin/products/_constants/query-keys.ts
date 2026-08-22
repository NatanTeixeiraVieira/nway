export const ProductQueryKeys = {
  all: () => ['products'] as const,
  lists: () => [...ProductQueryKeys.all(), 'list'] as const,
  list: (params: {
    page: number;
    limit: number;
    search?: string;
    categoryId?: string;
    active?: boolean;
  }) => [...ProductQueryKeys.lists(), JSON.stringify(params)] as const,
  details: () => [...ProductQueryKeys.all(), 'detail'] as const,
  findById: (id: string | null) => ['productById', id],
  detail: (id: string) => [...ProductQueryKeys.details(), id] as const,
  categories: () => ['product-categories'] as const,
} as const;
