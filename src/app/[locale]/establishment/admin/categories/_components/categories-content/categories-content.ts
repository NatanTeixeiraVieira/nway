'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { TranslationAdminCategoriesConstants } from '../../_constants/translation';
import { categoryService } from '../../_services/category.service';
import {
  Category,
  FindCategoriesPaginated,
  UpdateCategoryOrderRequest,
} from '../../_types/category';
import { CategoryFormData } from '../../_types/category-form-data';
import { useCategorySchema } from '../../_validations/category-schema';

const ITEMS_PER_PAGE = 5;

export const useCategories = () => {
  const { categorySchema } = useCategorySchema();
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminCategoriesConstants.path);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Category;
    direction: 'asc' | 'desc';
  } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [originalOrder, setOriginalOrder] = useState<Category[]>([]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
    },
  });

  // Query to fetch all categories
  const {
    data: categoriesData,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useQuery({
    queryKey: ['categories', currentPage, ITEMS_PER_PAGE],
    queryFn: async () => {
      // Backend returns a paginated response (items + meta)
      const response = await categoryService.getAll({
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

  // Mutation to create category
  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: async (data: CategoryFormData) => {
      return await categoryService.create(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success(t('toasts.createSuccess'));
      resetDialog();
    },
  });

  useErrorHandling({ error: createError });

  // Mutation to update category
  const {
    mutate: mutateUpdate,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: async (data: CategoryFormData & { id: string }) => {
      return await categoryService.update({
        id: data.id,
        name: data.name,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success(t('toasts.updateSuccess'));
      resetDialog();
    },
  });

  useErrorHandling({ error: updateError });

  const resetDeleteDialog = () => {
    setCategoryToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  // Mutation to delete category
  const {
    mutate: mutateDelete,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: async (id: string) => {
      return await categoryService.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success(t('toasts.deleteSuccess'));
      resetDeleteDialog();
    },
  });

  useErrorHandling({ error: deleteError });

  // Mutation to update categories order
  const {
    mutate: mutateUpdateOrder,
    isPending: isUpdatingOrder,
    error: updateOrderError,
  } = useMutation({
    mutationFn: async (data: UpdateCategoryOrderRequest) => {
      return await categoryService.updateOrder(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setHasUnsavedChanges(false);
      setOriginalOrder([]);
      toast.success(t('toasts.orderSaveSuccess'));
    },
  });

  useErrorHandling({ error: updateOrderError });

  const filteredAndSortedCategories = useMemo(() => {
    let result = [...categories];

    if (searchTerm) {
      result = result.filter((category) =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (sortConfig) {
      result.sort((a, b) => {
        // if (sortConfig.key === 'createdAt') {
        //   const aValue = new Date(a.createdAt).getTime();
        //   const bValue = new Date(b.createdAt).getTime();
        //   return sortConfig.direction === 'asc'
        //     ? aValue - bValue
        //     : bValue - aValue;
        // }

        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    } else {
      result.sort((a, b) => a.position - b.position);
    }

    return result;
  }, [categories, searchTerm, sortConfig]);

  // Server pagination (meta) - do not paginate again on the client
  const itemsPerPage = categoriesPaginated?.meta.itemsPerPage ?? ITEMS_PER_PAGE;
  const totalPages = categoriesPaginated?.meta.totalPages ?? 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCategories = filteredAndSortedCategories;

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

    if (!hasUnsavedChanges) {
      setOriginalOrder([...filteredAndSortedCategories]);
    }

    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();

    if (!draggedItem || draggedItem === targetId) return;

    // ✅ Usar a lista na ordem visual da tabela, não o array cru
    const currentList = filteredAndSortedCategories;

    const draggedIndex = currentList.findIndex((cat) => cat.id === draggedItem);
    const targetIndex = currentList.findIndex((cat) => cat.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newCategories = [...currentList];
    const [draggedCategory] = newCategories.splice(draggedIndex, 1);
    newCategories.splice(targetIndex, 0, draggedCategory);

    const updatedCategories = newCategories.map((cat, index) => ({
      ...cat,
      position: index + 1,
    }));

    queryClient.setQueryData<FindCategoriesPaginated>(
      ['categories', currentPage, ITEMS_PER_PAGE],
      (current) => {
        if (!current) return current as never;
        return { ...current, items: updatedCategories };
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

    const categoriesToUpdate = currentItems.map((cat, index) => ({
      id: cat.id,
      position: index + 1,
    }));

    mutateUpdateOrder({ categories: categoriesToUpdate });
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

  return {
    // Form
    form,
    handleSubmit,
    isSubmitting: isCreating || isUpdating,

    // Dialog
    isDialogOpen,
    setIsDialogOpen,
    editingCategory,
    resetDialog,

    // Delete dialog
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    categoryToDelete,
    resetDeleteDialog,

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

    // Drag and drop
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
