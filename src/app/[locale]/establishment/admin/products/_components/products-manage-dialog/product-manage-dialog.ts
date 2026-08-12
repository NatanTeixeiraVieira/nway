import { urlToFile } from '@/utils/file';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { ProductManageDialogProps } from '.';
import { ProductQueryKeys } from '../../_constants/query-keys';
import { productService } from '../../_services/product.service';
import { PromotionType } from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';
import { useProductSchema } from '../../_validations/product-schema';

const productFieldMap = {
  PRODUCT_ALREADY_EXISTS: 'name',
  PRODUCT_NAME_ALREADY_EXISTS: 'name',
} as const;

type UseProductManageDialogProps = Pick<
  ProductManageDialogProps,
  'editingProductId' | 'onSubmit' | 'error'
>;

export const useProductManageDialog = ({
  editingProductId,
  onSubmit,
  error,
}: UseProductManageDialogProps) => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [openCategories, setOpenCategories] = useState(false);
  const [isPromotionActive, setIsPromotionActive] = useState(false);
  const { productSchema } = useProductSchema();

  const { data: editingProduct } = useQuery({
    queryKey: ProductQueryKeys.findById(editingProductId),
    queryFn: async () => {
      if (!editingProductId) return;
      const response = await productService.findById(editingProductId);
      return response.data;
    },
    enabled: !!editingProductId,
  });

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      active: true,
      categories: [],
      promotion: undefined,
    },
  });

  useErrorHandling({
    error: error ?? null,
    form,
    fieldMap: productFieldMap,
  });

  const promotionType = useWatch({
    control: form.control,
    name: 'promotion.type',
  });
  const promotionValue = useWatch({
    control: form.control,
    name: 'promotion.value',
  });
  const promotionStartAt = useWatch({
    control: form.control,
    name: 'promotion.startAt',
  });
  const promotionShowOriginal = useWatch({
    control: form.control,
    name: 'promotion.showOriginal',
  });
  const price = useWatch({
    control: form.control,
    name: 'price',
  });

  useEffect(() => {
    const loadInitialData = async () => {
      if (editingProduct) {
        const hasPromotion = !!editingProduct.promotion;
        setIsPromotionActive(hasPromotion);

        form.reset({
          name: editingProduct.name,
          active: editingProduct.active,
          canBeReviewed: editingProduct.canBeReviewed,
          description: editingProduct.description,
          price: editingProduct.price,
          promotion: editingProduct.promotion ?? undefined,
          categories: editingProduct.categories.map(({ id }) => id),
        });

        setUploadedImages(
          editingProduct.images.map(({ imagePath }) => imagePath),
        );

        const files = await Promise.all(
          editingProduct.images.map(async (img) => {
            return await urlToFile(img.imagePath);
          }),
        );
        setUploadedFiles(files);
        return;
      }

      setIsPromotionActive(false);
      form.reset({
        name: '',
        description: '',
        price: 0,
        active: true,
        categories: [],
        promotion: undefined,
        canBeReviewed: true,
      });
      setUploadedImages([]);
      setUploadedFiles([]);
    };

    loadInitialData();
  }, [editingProduct, form]);

  const handlePromotionToggle = (active: boolean) => {
    setIsPromotionActive(active);
    if (!active) {
      form.setValue('promotion', undefined);
    } else {
      form.setValue('promotion.type', 'percent');
    }
  };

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
      if (imageToRemove?.startsWith('blob:')) {
        URL.revokeObjectURL(imageToRemove);
      }
      return newImages.filter((_, i) => i !== index);
    });
    setUploadedFiles((prev) => {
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
    setIsPromotionActive(false);
    form.reset({
      name: '',
      description: '',
      price: 0,
      active: true,
      categories: [],
      promotion: undefined,
      canBeReviewed: true,
    });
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

  const handleSubmit = form.handleSubmit((data) => {
    onSubmit(data, uploadedFiles, !!editingProductId);
    resetDialog();
  });

  return {
    form,
    uploadedImages,
    openCategories,
    isPromotionActive,
    promotionType,
    promotionValue,
    promotionStartAt,
    promotionShowOriginal,
    price,
    setOpenCategories,
    handlePromotionToggle,
    handleImageUpload,
    removeImage,
    moveImage,
    resetDialog,
    calculatePromotionalPrice,
    handleSubmit,
  };
};
