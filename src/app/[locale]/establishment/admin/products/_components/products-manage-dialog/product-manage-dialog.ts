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
  onSubmit: (data: ProductFormData, images: File[], isEdit: boolean) => void;
}

export const useProductManageDialog = ({
  editingProduct,
  categories,
  onSubmit,
}: UseProductManageDialogProps) => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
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
      setUploadedFiles([]);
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
      setUploadedFiles([]);
    }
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
    type: 'percentage' | 'value',
    discount: number,
  ) => {
    return type === 'percentage'
      ? price - (price * discount) / 100
      : price - discount;
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      // Se estiver editando e não houver novos arquivos, precisamos converter URLs para File
      // ou passar array vazio se não houver imagens novas
      let filesToSubmit: File[] = uploadedFiles;
      
      // Se estiver editando e houver imagens existentes (URLs de servidor), 
      // precisamos buscar essas imagens ou passar apenas os novos arquivos
      if (editingProduct && uploadedFiles.length === 0 && uploadedImages.length > 0) {
        // Se não há novos arquivos, mas há imagens existentes, 
        // vamos tentar buscar as imagens do servidor ou passar array vazio
        // Por enquanto, passamos array vazio para não enviar imagens antigas
        filesToSubmit = [];
      }
      
      onSubmit(data, filesToSubmit, !!editingProduct);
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
