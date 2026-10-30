'use client';

import { EDIT_LOCK_HEARTBEAT_INTERVAL_MS } from '@/constants/edit-lock';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { categoryService } from '../../../categories/_services/category.service';
import { ProductQueryKeys } from '../../_constants/query-keys';
import { TranslationAdminProductsConstants } from '../../_constants/translation';
import { productService } from '../../_services/product.service';
import {
  CreateProductRequest,
  FindProductsPaginated,
  UpdateProductRequest,
} from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';
import { calculatePromotionalPrice } from '../../_utils/promotional-price';

export type StatusFilter = 'all' | 'active' | 'inactive';

type Product = FindProductsPaginated['items'][number];

const SEARCH_DEBOUNCE_MS = 400;

// The schema already guarantees every promotion field is filled once the
// promotion is active, so nothing here needs a fallback.
const toProductRequestDto = (
  formData: ProductFormData,
): CreateProductRequest['dto'] => {
  const promotion = formData.promotion;

  return {
    name: formData.name,
    description: formData.description || null,
    price: formData.price,
    active: formData.active,
    canBeReviewed: formData.canBeReviewed ?? true,
    categories: formData.categories,
    promotion: promotion?.active
      ? {
          type: promotion.type!,
          value: promotion.value!,
          showOriginal: !!promotion.showOriginal,
          startAt: promotion.startAt!,
          endAt: promotion.endAt!,
          active: true,
        }
      : null,
    customFields: formData.customFields.map((field) => ({
      id: field.id,
      label: field.label,
      fieldType: field.fieldType,
      required: field.required,
      displayOrder: field.displayOrder,
      options: field.options.map((option) => ({
        id: option.id,
        label: option.label,
        displayOrder: option.displayOrder,
      })),
    })),
  };
};

export const useProductsContent = () => {
  const t = useGetTranslations(TranslationAdminProductsConstants.path);
  const queryClient = useQueryClient();

  // Local state for UI
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  const [appliedFilters, setAppliedFilters] = useState({
    debouncedSearch,
    statusFilter,
    categoryFilter,
  });

  if (
    appliedFilters.debouncedSearch !== debouncedSearch ||
    appliedFilters.statusFilter !== statusFilter ||
    appliedFilters.categoryFilter !== categoryFilter
  ) {
    setAppliedFilters({ debouncedSearch, statusFilter, categoryFilter });
    setCurrentPage(1);
  }

  const active =
    statusFilter === 'all' ? undefined : statusFilter === 'active';
  const categoryId = categoryFilter === 'all' ? undefined : categoryFilter;

  const {
    data: productsResponse,
    isLoading: isLoadingProducts,
    error: productsError,
  } = useQuery({
    queryKey: ProductQueryKeys.list({
      page: currentPage,
      limit: itemsPerPage,
      search: debouncedSearch || undefined,
      categoryId,
      active,
    }),
    queryFn: async () => {
      const response = await productService.findAllPaginated({
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearch || undefined,
        categoryId,
        active,
      });
      return response.data;
    },
    // Keeps the "Em edição por" badges in step with the edit-lock heartbeat.
    refetchInterval: EDIT_LOCK_HEARTBEAT_INTERVAL_MS,
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['categories', 'all'],
    queryFn: async () => {
      const response = await categoryService.findAllPaginated({
        page: 1,
        limit: 100,
      });
      return response.data;
    },
  });

  // Search/status/category filtering happens server-side (see queryFn above);
  // the response already carries only the current page.
  const products = productsResponse?.items ?? [];
  const totalItems = productsResponse?.meta.totalItems ?? 0;
  const totalPages = productsResponse?.meta.totalPages ?? 1;

  // Mutation for create product
  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: async (data: { formData: ProductFormData; images: File[] }) => {
      const createData: CreateProductRequest = {
        dto: toProductRequestDto(data.formData),
        images: data.images,
      };

      return await productService.create(createData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ProductQueryKeys.lists() });
      toast.success(t('toasts.createSuccess'));
      setIsDialogOpen(false);
    },
  });

  // Mutation for update product
  const {
    mutate: mutateUpdate,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: async (data: {
      formData: ProductFormData;
      images: File[];
      productId: string;
      headers?: Record<string, string>;
    }) => {
      const updateData: UpdateProductRequest = {
        id: data.productId,
        dto: toProductRequestDto(data.formData),
        images: data.images,
      };

      return await productService.update(updateData, data.headers);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ProductQueryKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: ProductQueryKeys.findById(variables.productId),
      });
      toast.success(t('toasts.updateSuccess'));
      setIsDialogOpen(false);
      setEditingProductId(null);
    },
  });

  // const { mutate: mutateToggleStatus, isPending: isTogglingStatus } =
  //   useMutation({
  //     mutationFn: async (id: string) => {
  //       return await productService.toggleStatus(id);
  //     },
  //     onSuccess: () => {
  //       queryClient.invalidateQueries({ queryKey: ProductQueryKeys.lists() });
  //       toast.success(t('toasts.statusSuccess'));
  //     },
  //     onError: () => {
  //       toast.error(t('toasts.statusError'));
  //     },
  //   });

  const handleSubmit = async (
    data: ProductFormData,
    images: File[],
    isEdit: boolean,
    headers?: Record<string, string>,
  ) => {
    if (isEdit && editingProductId) {
      mutateUpdate({
        formData: data,
        images,
        productId: editingProductId,
        headers,
      });
      return;
    }

    mutateCreate({
      formData: data,
      images,
    });
  };

  const handleEdit = (productId: string) => {
    setEditingProductId(productId);
    setIsDialogOpen(true);
  };

  // const toggleStatus = async (id: string) => {
  //   mutateToggleStatus(id);
  // };

  return {
    // State
    products,
    totalProducts: totalItems,
    searchTerm,
    statusFilter,
    categoryFilter,
    currentPage,
    totalPages,
    isDialogOpen,
    editingProduct: editingProductId,
    setEditingProduct: setEditingProductId,
    isLoadingProducts,
    productsError,
    isCreating,
    isUpdating,
    mutationError: createError ?? updateError,
    // isTogglingStatus,

    // Handlers
    setSearchTerm,
    setStatusFilter,
    setCategoryFilter,
    setCurrentPage,
    setIsDialogOpen,
    handleSubmit,
    handleEdit,
    // toggleStatus,
    calculatePromotionalPrice,

    // Data
    categories: categoriesData?.items ?? [],
  };
};
