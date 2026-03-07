'use client';

import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { productService } from '../../_services/product.service';
import {
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';

export type StatusFilter = 'all' | 'active' | 'inactive';

export const useProductsContent = () => {
  const [products, setProducts] = useState<Product[]>([]);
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

  // Load initial data
  useMemo(() => {
    productService.getAll().then((response) => setProducts(response.items));
  }, []);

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

  const handleSubmit = async (
    data: ProductFormData,
    images: string[],
    isEdit: boolean,
  ) => {
    const promotionActive =
      data.promotion?.active &&
      data.promotion?.type &&
      data.promotion?.discount !== undefined;
    const promotionData = promotionActive
      ? {
          active: data.promotion!.active,
          type: data.promotion!.type,
          discount: data.promotion!.discount,
          showOldPrice: data.promotion!.showOldPrice,
          startDate: data.promotion!.startDate,
          endDate: data.promotion!.endDate,
        }
      : undefined;

    try {
      if (isEdit && editingProduct) {
        const updateData: UpdateProductRequest = {
          id: editingProduct.id,
          name: data.name,
          description: data.description,
          price: data.price,
          active: data.active,
          categories: data.categories,
          images: images.length > 0 ? images : editingProduct.images,
          promotion: promotionData,
        };
        await productService.update(updateData);
        setProducts(
          products.map((p) =>
            p.id === editingProduct.id ? { ...p, ...updateData } : p,
          ),
        );
        toast.success('Produto atualizado com sucesso!');
      } else {
        const createData: CreateProductRequest = {
          name: data.name,
          description: data.description,
          price: data.price,
          active: data.active,
          categories: data.categories,
          images: images,
          promotion: promotionData,
        };
        const newProduct = await productService.create(createData);
        setProducts([...products, newProduct]);
        toast.success('Produto criado com sucesso!');
      }

      setIsDialogOpen(false);
      setEditingProduct(null);
    } catch (error) {
      toast.error('Erro ao salvar produto');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await productService.delete(id);
      setProducts(products.filter((p) => p.id !== id));
      toast.success('Produto excluído com sucesso!');
    } catch (error) {
      toast.error('Erro ao excluir produto');
    }
  };

  const toggleStatus = async (id: string) => {
    try {
      const updatedProduct = await productService.toggleStatus(id);
      setProducts(products.map((p) => (p.id === id ? updatedProduct : p)));
      toast.success(
        `Produto ${updatedProduct.active ? 'ativado' : 'desativado'} com sucesso!`,
      );
    } catch (error) {
      toast.error('Erro ao alterar status');
    }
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

  // const resetFilters = () => {
  //   setSearchTerm('');
  //   setStatusFilter('all');
  //   setCategoryFilter('all');
  //   setCurrentPage(1);
  // };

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
