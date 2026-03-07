'use client';

import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ProductQueryKeys } from '../../_constants/query-keys';
import { TranslationAdminProductsConstants } from '../../_constants/translation';
import { productService } from '../../_services/product.service';
import {
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';

export type StatusFilter = 'all' | 'active' | 'inactive';

export const useProductsContent = () => {
  const t = useGetTranslations(TranslationAdminProductsConstants.path);
  const queryClient = useQueryClient();

  // Local state for UI
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isPromotionDialogOpen, setIsPromotionDialogOpen] = useState(false);
  const [productForPromotion, setProductForPromotion] =
    useState<Product | null>(null);

  // Fetch products with TanStack Query
  const {
    data: productsResponse,
    isLoading: isLoadingProducts,
    error: productsError,
  } = useQuery({
    queryKey: ProductQueryKeys.list(currentPage, itemsPerPage),
    queryFn: async () => {
      const response = await productService.getAll(currentPage, itemsPerPage);
      return response;
    },
  });

  const products = productsResponse?.items || [];

  // Filters and pagination
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && product.active) ||
        (statusFilter === 'inactive' && !product.active);
      const matchesCategory =
        categoryFilter === 'all' || product.categories.includes(categoryFilter);

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [products, searchTerm, statusFilter, categoryFilter]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Mutation for create product
  const { mutate: mutateCreate, isPending: isCreating } = useMutation({
    mutationFn: async (data: {
      formData: ProductFormData;
      images: string[];
    }) => {
      const promotionActive =
        data.formData.promotion?.active &&
        data.formData.promotion?.type &&
        data.formData.promotion?.discount !== undefined;
      const promotionData = promotionActive
        ? {
            active: data.formData.promotion!.active,
            type: data.formData.promotion!.type,
            discount: data.formData.promotion!.discount,
            showOldPrice: data.formData.promotion!.showOldPrice,
            startDate: data.formData.promotion!.startDate,
            endDate: data.formData.promotion!.endDate,
          }
        : undefined;

      const createData: CreateProductRequest = {
        name: data.formData.name,
        description: data.formData.description,
        price: data.formData.price,
        active: data.formData.active,
        categories: data.formData.categories,
        images: data.images,
        promotion: promotionData,
      };

      return await productService.create(createData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ProductQueryKeys.lists() });
      toast.success(t('toasts.createSuccess'));
      setIsDialogOpen(false);
    },
    onError: () => {
      toast.error(t('toasts.createError'));
    },
  });

  // Mutation for update product
  const { mutate: mutateUpdate, isPending: isUpdating } = useMutation({
    mutationFn: async (data: {
      formData: ProductFormData;
      images: string[];
      productId: string;
    }) => {
      const promotionActive =
        data.formData.promotion?.active &&
        data.formData.promotion?.type &&
        data.formData.promotion?.discount !== undefined;
      const promotionData = promotionActive
        ? {
            active: data.formData.promotion!.active,
            type: data.formData.promotion!.type,
            discount: data.formData.promotion!.discount,
            showOldPrice: data.formData.promotion!.showOldPrice,
            startDate: data.formData.promotion!.startDate,
            endDate: data.formData.promotion!.endDate,
          }
        : undefined;

      const updateData: UpdateProductRequest = {
        id: data.productId,
        name: data.formData.name,
        description: data.formData.description,
        price: data.formData.price,
        active: data.formData.active,
        categories: data.formData.categories,
        images:
          data.images.length > 0 ? data.images : editingProduct?.images || [],
        promotion: promotionData,
      };

      return await productService.update(updateData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ProductQueryKeys.lists() });
      toast.success(t('toasts.updateSuccess'));
      setIsDialogOpen(false);
      setEditingProduct(null);
    },
    onError: () => {
      toast.error(t('toasts.updateError'));
    },
  });

  // Mutation for delete product
  const { mutate: mutateDelete, isPending: isDeleting } = useMutation({
    mutationFn: async (id: string) => {
      return await productService.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ProductQueryKeys.lists() });
      toast.success(t('toasts.deleteSuccess'));
    },
    onError: () => {
      toast.error(t('toasts.deleteError'));
    },
  });

  // Mutation for toggle status
  const { mutate: mutateToggleStatus, isPending: isTogglingStatus } =
    useMutation({
      mutationFn: async (id: string) => {
        return await productService.toggleStatus(id);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ProductQueryKeys.lists() });
        toast.success(t('toasts.statusSuccess'));
      },
      onError: () => {
        toast.error(t('toasts.statusError'));
      },
    });

  const handleSubmit = async (
    data: ProductFormData,
    images: string[],
    isEdit: boolean,
  ) => {
    if (isEdit && editingProduct) {
      mutateUpdate({
        formData: data,
        images,
        productId: editingProduct.id,
      });
    } else {
      mutateCreate({
        formData: data,
        images,
      });
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    mutateDelete(id);
  };

  const toggleStatus = async (id: string) => {
    mutateToggleStatus(id);
  };

  const openPromotionDialog = (product: Product) => {
    setProductForPromotion(product);
    setIsPromotionDialogOpen(true);
  };

  const calculatePromotionalPrice = (
    price: number,
    type: 'percentage' | 'value',
    discount: number,
  ) => {
    return type === 'percentage'
      ? price - (price * discount) / 100
      : price - discount;
  };

  return {
    // State
    products: paginatedProducts,
    totalProducts: filteredProducts.length,
    searchTerm,
    statusFilter,
    categoryFilter,
    currentPage,
    totalPages,
    isDialogOpen,
    editingProduct,
    setEditingProduct,
    isPromotionDialogOpen,
    productForPromotion,
    isLoadingProducts,
    productsError,
    isCreating,
    isUpdating,
    isDeleting,
    isTogglingStatus,

    // Handlers
    setSearchTerm,
    setStatusFilter,
    setCategoryFilter,
    setCurrentPage,
    setIsDialogOpen,
    setIsPromotionDialogOpen,
    handleSubmit,
    handleEdit,
    handleDelete,
    toggleStatus,
    openPromotionDialog,
    calculatePromotionalPrice,

    // Data
    categories: productService.getCategories(),
  };
};
