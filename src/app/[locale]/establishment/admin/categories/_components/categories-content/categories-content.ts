'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { productService } from '../../../products/_services/product.service';
import { TranslationAdminCategoriesConstants } from '../../_constants/translation';
import { categoryService } from '../../_services/category.service';
import {
  Category,
  CategoryProducts,
  FindCategoriesPaginated,
  ProductItem,
  UpdateCategoryOrderRequest,
} from '../../_types/category';
import { CategoryFormData } from '../../_types/category-form-data';
import { useCategorySchema } from '../../_validations/category-schema';

const ITEMS_PER_PAGE = 5;

export const useCategories = () => {
  const { categorySchema } = useCategorySchema();
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminCategoriesConstants.path);

  // ─── Category dialog state ────────────────────────────────────────────────
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );

  // ─── Category drag-and-drop state ─────────────────────────────────────────
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Category;
    direction: 'asc' | 'desc';
  } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [originalOrder, setOriginalOrder] = useState<Category[]>([]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // ─── Products dialog state ────────────────────────────────────────────────
  const [isReorderProductDialogOpen, setIsReorderProductDialogOpen] =
    useState(false);
  const [reorderingCategory, setReorderingCategory] = useState<Category | null>(
    null,
  );
  const [produtosDraggedOrder, setProdutosDraggedOrder] = useState<
    CategoryProducts[]
  >([]);
  const [originalProductOrder, setOriginalProductOrder] = useState<
    CategoryProducts[]
  >([]);
  const [draggedProductItem, setDraggedProductItem] = useState<string | null>(
    null,
  );
  const [hasUnsavedProductChanges, setHasUnsavedProductChanges] =
    useState(false);

  // ─── Form ─────────────────────────────────────────────────────────────────
  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: '' },
  });

  const categoryFieldMap = {
    CATEGORY_ALREADY_EXISTS: 'name',
    CATEGORY_NAME_ALREADY_EXISTS: 'name',
  } as const;

  // ─── Query: categories ────────────────────────────────────────────────────
  const {
    data: categoriesData,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useQuery({
    queryKey: ['categories', currentPage, ITEMS_PER_PAGE],
    queryFn: async () => {
      const response = await categoryService.findAllPaginated({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      });
      return response.data;
    },
  });

  useErrorHandling({ error: categoriesError });

  const categoriesPaginated: FindCategoriesPaginated | undefined =
    categoriesData;
  const categories = categoriesPaginated?.items || [];

  // ─── Query: all products (for "Adicionar Produtos" tab) ───────────────────
  // productService.findAllPaginated() → FetcherResponse<FindProductsPaginated>
  // FindProductsPaginated is Pagination<ProductItem>, so items are at .data.items
  const {
    data: allProductsData,
    isLoading: isLoadingProducts,
    error: productsError,
  } = useQuery({
    queryKey: ['products-all'],
    queryFn: async () => {
      const response = await productService.findAllPaginated();
      return response.data.items;
    },
    enabled: isReorderProductDialogOpen,
  });

  useErrorHandling({ error: productsError });

  const allProducts: ProductItem[] = allProductsData ?? [];

  // ─── Query: products of the selected category ─────────────────────────────
  // categoryService.getCategoryProducts returns CategoryProduct[] (ProductItem + position)
  const {
    data: categoryProductsData,
    isLoading: isLoadingCategoryProducts,
    error: categoryProductsError,
  } = useQuery({
    queryKey: ['category-products', reorderingCategory?.id],
    queryFn: async () => {
      const response = await categoryService.getCategoryProducts(
        reorderingCategory!.id,
      );
      return response.data.items as CategoryProducts[];
    },
    enabled: !!reorderingCategory?.id && isReorderProductDialogOpen,
  });

  useErrorHandling({ error: categoryProductsError });

  // Sync server data → local drag state whenever the query result changes
  useEffect(() => {
    if (categoryProductsData) {
      const sorted = [...categoryProductsData].sort(
        (a, b) => (a.position ?? 0) - (b.position ?? 0),
      );
      setProdutosDraggedOrder(sorted);
      setOriginalProductOrder(sorted);
      setHasUnsavedProductChanges(false);
    }
  }, [categoryProductsData, isReorderProductDialogOpen]);

  // Reset product state when dialog closes
  useEffect(() => {
    if (!isReorderProductDialogOpen) {
      setProdutosDraggedOrder([]);
      setOriginalProductOrder([]);
      setHasUnsavedProductChanges(false);
      setDraggedProductItem(null);
    }
  }, [isReorderProductDialogOpen]);

  // ─── Category mutations ───────────────────────────────────────────────────
  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: (data: CategoryFormData) => categoryService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success(t('toasts.createSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({
    error: createError,
    form,
    fieldMap: categoryFieldMap,
  });

  const {
    mutate: mutateUpdate,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: (data: CategoryFormData & { id: string }) =>
      categoryService.update({ id: data.id, name: data.name }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success(t('toasts.updateSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({
    error: updateError,
    form,
    fieldMap: categoryFieldMap,
  });

  const {
    mutate: mutateDelete,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: (id: string) => categoryService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success(t('toasts.deleteSuccess'));
      resetDeleteDialog();
    },
  });
  useErrorHandling({ error: deleteError });

  const {
    mutate: mutateUpdateOrder,
    isPending: isUpdatingOrder,
    error: updateOrderError,
  } = useMutation({
    mutationFn: (data: UpdateCategoryOrderRequest) =>
      categoryService.updateOrder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setHasUnsavedChanges(false);
      setOriginalOrder([]);
      toast.success(t('toasts.orderSaveSuccess'));
    },
  });
  useErrorHandling({ error: updateOrderError });

  // ─── Product mutations ────────────────────────────────────────────────────
  const {
    mutate: mutateUpdateProductOrder,
    isPending: isUpdatingProductOrder,
    error: updateProductOrderError,
  } = useMutation({
    mutationFn: (payload: {
      categoryId: string;
      products: { id: string; position: number }[];
    }) => categoryService.reorderProducts(payload.categoryId, payload.products),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['category-products', reorderingCategory?.id],
      });
      setHasUnsavedProductChanges(false);
      setOriginalProductOrder([...produtosDraggedOrder]);
      toast.success(t('products.toasts.orderSaveSuccess'));
    },
  });
  useErrorHandling({ error: updateProductOrderError });

  // const { mutate: mutateAddProduct, error: addProductError } = useMutation({
  //   mutationFn: (productId: string) =>
  //     categoryService.addProduct(reorderingCategory!.id, productId),
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({
  //       queryKey: ['category-products', reorderingCategory?.id],
  //     });
  //     toast.success('Produto adicionado à categoria!');
  //   },
  // });
  // useErrorHandling({ error: addProductError });

  // const { mutate: mutateRemoveProduct, error: removeProductError } =
  //   useMutation({
  //     mutationFn: (productId: string) =>
  //       categoryService.removeProduct(reorderingCategory!.id, productId),
  //     onSuccess: () => {
  //       queryClient.invalidateQueries({
  //         queryKey: ['category-products', reorderingCategory?.id],
  //       });
  //       toast.success('Produto removido da categoria!');
  //     },
  //   });
  // useErrorHandling({ error: removeProductError });

  // ─── Filtered / sorted categories ────────────────────────────────────────
  const filteredAndSortedCategories = useMemo(() => {
    let result = [...categories];

    if (searchTerm) {
      result = result.filter((category) =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    } else {
      result.sort((a, b) => a.position - b.position);
    }

    return result;
  }, [categories, searchTerm, sortConfig]);

  const itemsPerPage = categoriesPaginated?.meta.itemsPerPage ?? ITEMS_PER_PAGE;
  const totalPages = categoriesPaginated?.meta.totalPages ?? 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCategories = filteredAndSortedCategories;

  // ─── Category handlers ────────────────────────────────────────────────────
  const handleSort = (key: keyof Category) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'asc'
    ) {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSubmit = form.handleSubmit((data: CategoryFormData) => {
    if (editingCategory) {
      mutateUpdate({ ...data, id: editingCategory.id });
    } else {
      mutateCreate(data);
    }
  });

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    form.reset({ name: category.name });
    setIsDialogOpen(true);
  };

  const handleRequestDelete = (category: Category) => {
    setCategoryToDelete(category);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!categoryToDelete) return;
    mutateDelete(categoryToDelete.id);
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedItem(id);
    if (!hasUnsavedChanges) setOriginalOrder([...filteredAndSortedCategories]);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedItem || draggedItem === targetId) return;

    const currentList = filteredAndSortedCategories;
    const draggedIndex = currentList.findIndex((cat) => cat.id === draggedItem);
    const targetIndex = currentList.findIndex((cat) => cat.id === targetId);
    if (draggedIndex === -1 || targetIndex === -1) return;

    const newCategories = [...currentList];
    const [draggedCategory] = newCategories.splice(draggedIndex, 1);
    newCategories.splice(targetIndex, 0, draggedCategory);

    queryClient.setQueryData<FindCategoriesPaginated>(
      ['categories', currentPage, ITEMS_PER_PAGE],
      (current) => {
        if (!current) return current as never;
        return {
          ...current,
          items: newCategories.map((cat, index) => ({
            ...cat,
            position: index + 1,
          })),
        };
      },
    );

    setHasUnsavedChanges(true);
    setDraggedItem(null);
  };

  const handleSaveOrder = () => {
    const currentPaginated =
      queryClient.getQueryData<FindCategoriesPaginated>([
        'categories',
        currentPage,
        ITEMS_PER_PAGE,
      ]) || categoriesPaginated;
    const currentItems = currentPaginated?.items || categories;

    mutateUpdateOrder({
      categories: currentItems.map((cat, index) => ({
        id: cat.id,
        position: index + 1,
      })),
    });
  };

  const handleCancelOrder = () => {
    if (originalOrder.length > 0) {
      queryClient.setQueryData<FindCategoriesPaginated>(
        ['categories', currentPage, ITEMS_PER_PAGE],
        (current) => {
          if (!current) return current as never;
          return { ...current, items: originalOrder };
        },
      );
      setOriginalOrder([]);
      setHasUnsavedChanges(false);
      toast.info(t('toasts.orderCanceled'));
    }
  };

  const resetDialog = () => {
    setEditingCategory(null);
    form.reset({ name: '' });
    setIsDialogOpen(false);
  };

  const resetDeleteDialog = () => {
    setCategoryToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleOpenProductsDialog = (category: Category) => {
    setReorderingCategory(category);
    setIsReorderProductDialogOpen(true);
  };

  // ─── Product drag-and-drop handlers ──────────────────────────────────────
  const handleProductDragStart = (e: React.DragEvent, productId: string) => {
    setDraggedProductItem(productId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleProductDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleProductDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedProductItem || draggedProductItem === targetId) return;

    const draggedIndex = produtosDraggedOrder.findIndex(
      (p) => p.id === draggedProductItem,
    );
    const targetIndex = produtosDraggedOrder.findIndex(
      (p) => p.id === targetId,
    );
    if (draggedIndex === -1 || targetIndex === -1) return;

    const newOrder = [...produtosDraggedOrder];
    const [dragged] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, dragged);

    setProdutosDraggedOrder(
      newOrder.map((p, i) => ({ ...p, position: i + 1 })),
    );
    setHasUnsavedProductChanges(true);
    setDraggedProductItem(null);
  };

  const salvarOrdemProdutos = () => {
    if (!reorderingCategory) return;
    mutateUpdateProductOrder({
      categoryId: reorderingCategory.id,
      products: produtosDraggedOrder.map((p, index) => ({
        id: p.id,
        position: index + 1,
      })),
    });
  };

  const cancelarOrdemProdutos = () => {
    setProdutosDraggedOrder([...originalProductOrder]);
    setHasUnsavedProductChanges(false);
    toast.info(t('products.toasts.orderCanceled'));
  };

  // const removerProdutoDaCategoria = (productId: string) => {
  //   // Optimistic: remove from local list immediately
  //   setProdutosDraggedOrder((prev) => prev.filter((p) => p.id !== productId));
  //   mutateRemoveProduct(productId);
  // };

  // const adicionarProdutoNaCategoria = (productId: string) => {
  //   mutateAddProduct(productId);
  // };

  /** Products from the global list that are NOT yet in this category */
  const getProdutosDisponiveis = (): ProductItem[] => {
    const linkedIds = new Set(produtosDraggedOrder.map((p) => p.id));
    return allProducts.filter((p) => !linkedIds.has(p.id));
  };

  // ─── Return ───────────────────────────────────────────────────────────────
  return {
    // Form
    form,
    handleSubmit,
    isSubmitting: isCreating || isUpdating,

    // Category dialog
    isDialogOpen,
    setIsDialogOpen,
    editingCategory,
    resetDialog,

    // Delete dialog
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    categoryToDelete,
    resetDeleteDialog,

    // Products dialog
    isReorderProductDialogOpen,
    setIsReorderProductDialogOpen,
    reorderingCategory,
    handleOpenProductsDialog,

    // Product ordering
    produtosDraggedOrder,
    draggedProductItem,
    hasUnsavedProductChanges,
    handleProductDragStart,
    handleProductDragOver,
    handleProductDrop,
    salvarOrdemProdutos,
    cancelarOrdemProdutos,
    // removerProdutoDaCategoria,
    // adicionarProdutoNaCategoria,
    getProdutosDisponiveis,
    isUpdatingProductOrder,
    isLoadingCategoryProducts,
    isLoadingProducts,

    // Categories data
    categories,
    isLoadingCategories,
    paginatedCategories,
    filteredAndSortedCategories,

    // Search and sort
    searchTerm,
    setSearchTerm,
    sortConfig,
    handleSort,

    // Pagination
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    itemsPerPage: ITEMS_PER_PAGE,

    // Category drag-and-drop
    draggedItem,
    hasUnsavedChanges,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleSaveOrder,
    handleCancelOrder,
    isUpdatingOrder,

    // Actions
    handleEdit,
    handleRequestDelete,
    handleConfirmDelete,
    isDeleting,

    // Translations
    t,
  };
};
