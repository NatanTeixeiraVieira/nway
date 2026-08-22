import { urlToFile } from '@/utils/file';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import {
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useEffect, useRef, useState } from 'react';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';
import { ProductManageDialogProps } from '.';
import { ProductQueryKeys } from '../../_constants/query-keys';
import { productService } from '../../_services/product.service';
import { PromotionType } from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';
import { useProductSchema } from '../../_validations/product-schema';

const productFieldMap = {
  PRODUCT_ALREADY_EXISTS: 'name',
  PRODUCT_NAME_ALREADY_EXISTS: 'name',
  PROMOTION_END_DATE_IN_PAST: 'promotion.endAt',
} as const;

type UseProductManageDialogProps = Pick<
  ProductManageDialogProps,
  'isOpen' | 'editingProductId' | 'onSubmit' | 'error'
>;

export const useProductManageDialog = ({
  isOpen,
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
      customFields: [],
    },
  });

  const customFieldsArray = useFieldArray({
    control: form.control,
    name: 'customFields',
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
          promotion: editingProduct.promotion
            ? {
                ...editingProduct.promotion,
                startAt: editingProduct.promotion.startAt
                  ? new Date(editingProduct.promotion.startAt)
                  : undefined,
                endAt: editingProduct.promotion.endAt
                  ? new Date(editingProduct.promotion.endAt)
                  : undefined,
              }
            : undefined,
          categories: editingProduct.categories.map(({ id }) => id),
          customFields: editingProduct.customFields.map((field) => ({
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
        customFields: [],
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
      form.setValue('promotion.active', true);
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

  const imageDragSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  );

  const handleImageDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const oldIndex = uploadedImages.indexOf(activeId);
    const newIndex = uploadedImages.indexOf(overId);
    if (oldIndex === -1 || newIndex === -1) return;

    setUploadedImages((prev) => arrayMove(prev, oldIndex, newIndex));
    setUploadedFiles((prev) =>
      oldIndex < prev.length && newIndex < prev.length
        ? arrayMove(prev, oldIndex, newIndex)
        : prev,
    );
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
      customFields: [],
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
    const rawFinalPrice =
      type === 'percent' ? price - (price * discount) / 100 : price - discount;

    return Math.max(Math.round(rawFinalPrice * 100) / 100, 0);
  };

  const wasOpenRef = useRef(isOpen);

  useEffect(() => {
    if (wasOpenRef.current && !isOpen) {
      resetDialog();
    }
    wasOpenRef.current = isOpen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleSubmit = form.handleSubmit((data) => {
    onSubmit(data, uploadedFiles, !!editingProductId);
  });

  return {
    form,
    customFieldsArray,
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
    imageDragSensors,
    handleImageDragEnd,
    resetDialog,
    calculatePromotionalPrice,
    handleSubmit,
  };
};
