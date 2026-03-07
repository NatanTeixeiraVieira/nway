'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Product } from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';
import { useProductSchema } from '../../_validations/product-schema';

interface UseProductManageDialogProps {
  editingProduct: Product | null;
  categories: { id: string; name: string }[];
  onSubmit: (data: ProductFormData, images: string[], isEdit: boolean) => void;
}

export const useProductManageDialog = ({
  editingProduct,
  categories,
  onSubmit,
}: UseProductManageDialogProps) => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [openCategories, setOpenCategories] = useState(false);
  const { productSchema } = useProductSchema();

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
        type: 'percentage',
        discount: 0,
        showOldPrice: true,
      },
    },
  });

  useEffect(() => {
    if (editingProduct) {
      form.reset({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
        active: editingProduct.active,
        categories: editingProduct.categories,
        promotion: editingProduct.promotion || {
          active: false,
          type: 'percentage',
          discount: 0,
          showOldPrice: true,
        },
      });
      setUploadedImages(editingProduct.images);
    } else {
      form.reset({
        name: '',
        description: '',
        price: 0,
        active: true,
        categories: [],
        promotion: {
          active: false,
          type: 'percentage',
          discount: 0,
          showOldPrice: true,
        },
      });
      setUploadedImages([]);
    }
  }, [editingProduct, form]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map((file) => URL.createObjectURL(file));
    setUploadedImages((prev) => [...prev, ...newImages].slice(0, 8));
  };

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const moveImage = (from: number, to: number) => {
    setUploadedImages((prev) => {
      const newArr = [...prev];
      const [moved] = newArr.splice(from, 1);
      newArr.splice(to, 0, moved);
      return newArr;
    });
  };

  const resetDialog = () => {
    form.reset();
    setUploadedImages([]);
    setOpenCategories(false);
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

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      const promotionData = data.promotion?.active ? data.promotion : undefined;
      onSubmit(data, uploadedImages, !!editingProduct);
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
