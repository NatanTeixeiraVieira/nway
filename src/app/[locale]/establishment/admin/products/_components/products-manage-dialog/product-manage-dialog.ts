'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { ProductManageDialogProps } from '.';
import { ProductQueryKeys } from '../../_constants/query-keys';
import { productService } from '../../_services/product.service';
import { PromotionType } from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';
import { useProductSchema } from '../../_validations/product-schema';

type UseProductManageDialogProps = Pick<
  ProductManageDialogProps,
  'editingProductId' | 'onSubmit'
>;

export const useProductManageDialog = ({
  editingProductId,
  onSubmit,
}: UseProductManageDialogProps) => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [openCategories, setOpenCategories] = useState(false);
  const { productSchema } = useProductSchema();

  const { data: editingProduct, isLoading: isLoadingEditingProduct } = useQuery(
    {
      queryKey: ProductQueryKeys.findById(editingProductId),
      queryFn: async () => {
        if (!editingProductId) return;
        const response = await productService.findById(editingProductId);
        return response.data;
      },
      enabled: !!editingProductId,
    },
  );

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      active: true,
      categories: [],
      promotion: {
        active: false,
        type: 'percent',
        value: 0,
        showOriginal: true,
      },
    },
  });

  useEffect(() => {
    if (editingProduct) {
      form.reset({
        name: editingProduct.name,
        active: editingProduct.active,
        canBeReviewed: editingProduct.canBeReviewed,
        description: editingProduct.description,
        price: editingProduct.price,
        promotion: editingProduct.promotion,
        categories: editingProduct.categories.map(({ id }) => id),
      });
      setUploadedImages(
        editingProduct.images.map(({ imagePath }) => imagePath),
      );
      setUploadedFiles([]);
      return;
    }

    form.reset({
      name: '',
      description: '',
      price: 0,
      active: true,
      categories: [],
      promotion: {
        active: false,
        type: 'percent',
        value: 0,
        showOriginal: true,
      },
      canBeReviewed: true,
    });
    setUploadedImages([]);
    setUploadedFiles([]);
  }, [editingProduct, form]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map((file) => URL.createObjectURL(file));
    setUploadedImages((prev) => [...prev, ...newImages].slice(0, 8));
    setUploadedFiles((prev) => [...prev, ...files].slice(0, 8));
  };

  const removeImage = (index: number) => {
    setUploadedImages((prev) => {
      const newImages = [...prev];
      const imageToRemove = newImages[index];
      // Revogar URL do objeto removido se for blob URL
      if (imageToRemove?.startsWith('blob:')) {
        URL.revokeObjectURL(imageToRemove);
      }
      return newImages.filter((_, i) => i !== index);
    });
    // Remover arquivo correspondente apenas se existir
    setUploadedFiles((prev) => {
      // Se o índice está dentro do range de arquivos, remover
      if (index < prev.length) {
        return prev.filter((_, i) => i !== index);
      }
      return prev;
    });
  };

  const moveImage = (from: number, to: number) => {
    setUploadedImages((prev) => {
      const newArr = [...prev];
      const [moved] = newArr.splice(from, 1);
      newArr.splice(to, 0, moved);
      return newArr;
    });
    setUploadedFiles((prev) => {
      // Só mover arquivo se existir no índice especificado
      if (from < prev.length && to <= prev.length) {
        const newArr = [...prev];
        const [moved] = newArr.splice(from, 1);
        newArr.splice(to, 0, moved);
        return newArr;
      }
      return prev;
    });
  };

  const resetDialog = () => {
    form.reset();
    // Revogar todas as blob URLs antes de limpar
    uploadedImages.forEach((url) => {
      if (url?.startsWith('blob:')) {
        URL.revokeObjectURL(url);
      }
    });
    setUploadedImages([]);
    setUploadedFiles([]);
    setOpenCategories(false);
  };

  const calculatePromotionalPrice = (
    price: number,
    type: PromotionType,
    discount: number,
  ) => {
    return type === 'percent'
      ? price - (price * discount) / 100
      : price - discount;
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      let filesToSubmit: File[] = uploadedFiles;

      if (
        editingProductId &&
        uploadedFiles.length === 0 &&
        uploadedImages.length > 0
      ) {
        filesToSubmit = [];
      }

      onSubmit(data, filesToSubmit, !!editingProductId);
      resetDialog();
    } catch (error) {
      toast.error('Erro ao salvar produto');
    }
  });

  return {
    form,
    uploadedImages,
    openCategories,
    setOpenCategories,
    handleImageUpload,
    removeImage,
    moveImage,
    resetDialog,
    calculatePromotionalPrice,
    handleSubmit,
  };
};
