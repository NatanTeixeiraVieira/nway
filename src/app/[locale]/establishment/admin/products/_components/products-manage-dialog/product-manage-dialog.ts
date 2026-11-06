import { toast } from '@/components/ui/sonner';
import { urlToFile } from '@/utils/file';
import { AppError } from '@/errors/app-error';
import { useDragReorder } from '@/hooks/use-drag-reorder';
import { useEditLock } from '@/hooks/use-edit-lock';
import { useBeforeUnloadGuard } from '@/hooks/use-unsaved-changes-guard';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { arrayMove } from '@dnd-kit/sortable';
import { useEffect, useRef, useState } from 'react';
import { FieldErrors, useFieldArray, useForm, useWatch } from 'react-hook-form';
import { ProductManageDialogProps } from '.';
import { ProductQueryKeys } from '../../_constants/query-keys';
import { TranslationAdminProductsConstants } from '../../_constants/translation';
import { productService } from '../../_services/product.service';
import { ProductFormData } from '../../_types/product-form-data';
import { useProductSchema } from '../../_validations/product-schema';
import { calculatePromotionalPrice } from '../../_utils/promotional-price';

const productFieldMap = {
  PRODUCT_ALREADY_EXISTS: 'name',
  PRODUCT_NAME_ALREADY_EXISTS: 'name',
  PROMOTION_END_DATE_IN_PAST: 'promotion.endAt',
  INVALID_PROMOTION_VALUE: 'promotion.value',
  INVALID_PROMOTION_DATE_RANGE: 'promotion.endAt',
} as const;

const IMAGE_ERROR_CODES = new Set([
  'INVALID_IMAGE_TYPE',
  'INVALID_IMAGE_SIZE',
  'IMAGES_QUANTITY_EXCEEDED',
  'FILE_TOO_LARGE',
  'TOO_MANY_FILES',
]);

// Mirrors ALLOWED_EXTENSIONS, PRODUCT_IMAGE_MAX_SIZE and PRODUCT_MAX_IMAGES
// in the API's product image value object.
const ALLOWED_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg'];
const PRODUCT_IMAGE_MAX_SIZE = 5 * 1024 * 1024;
export const PRODUCT_MAX_IMAGES = 8;

export type ProductDialogTab =
  | 'produto'
  | 'imagens'
  | 'promocao'
  | 'campos-personalizados';

const TAB_ORDER: ProductDialogTab[] = [
  'produto',
  'imagens',
  'promocao',
  'campos-personalizados',
];

const getFieldTab = (field: string): ProductDialogTab => {
  if (field.startsWith('promotion')) return 'promocao';
  if (field.startsWith('customFields')) return 'campos-personalizados';
  return 'produto';
};

const getTabsWithErrors = (
  errors: FieldErrors<ProductFormData>,
  hasImageError: boolean,
) => {
  const tabs = new Set(Object.keys(errors).map(getFieldTab));
  if (hasImageError) tabs.add('imagens');
  return tabs;
};

const getFirstTab = (tabs: Set<ProductDialogTab>) =>
  TAB_ORDER.find((tab) => tabs.has(tab));

const isAllowedImage = (file: File) => {
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  return ALLOWED_IMAGE_EXTENSIONS.includes(extension);
};

type UseProductManageDialogProps = Pick<
  ProductManageDialogProps,
  'isOpen' | 'onOpenChange' | 'editingProductId' | 'onSubmit' | 'error'
>;

export const useProductManageDialog = ({
  isOpen,
  onOpenChange,
  editingProductId,
  onSubmit,
  error,
}: UseProductManageDialogProps) => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [openCategories, setOpenCategories] = useState(false);
  const [isPromotionActive, setIsPromotionActive] = useState(false);
  const [activeTab, setActiveTab] = useState<ProductDialogTab>('produto');
  const [imageError, setImageError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [hasImageChanges, setHasImageChanges] = useState(false);
  const [isDiscardDialogOpen, setIsDiscardDialogOpen] = useState(false);
  const t = useGetTranslations(TranslationAdminProductsConstants.path);
  const tEditLock = useGetTranslations('common.editLock');
  const { productSchema } = useProductSchema();

  const { data: editingProduct, refetch: refetchEditingProduct } = useQuery({
    queryKey: ProductQueryKeys.findById(editingProductId),
    queryFn: async () => {
      if (!editingProductId) return;
      const response = await productService.findById(editingProductId);
      return response.data;
    },
    enabled: !!editingProductId,
  });

  // Re-applies the freshest product to the form even when the refetched
  // data is identical (react-query would keep the same reference).
  const reloadEditingProduct = async () => {
    await refetchEditingProduct();
    setReloadToken((token) => token + 1);
  };

  const editLock = useEditLock({
    resource:
      isOpen && editingProductId
        ? { type: 'product', id: editingProductId }
        : null,
    onTakenOver: (previousHolder) => {
      reloadEditingProduct();
      toast.success(
        previousHolder
          ? tEditLock('toasts.released').replace('{name}', previousHolder.name)
          : tEditLock('toasts.releasedGeneric'),
      );
    },
    onResumed: (changed) => {
      if (!changed) return;
      reloadEditingProduct();
      toast.info(tEditLock('toasts.reloaded'));
    },
  });

  const isReadOnly = !!editingProductId && editLock.isReadOnly;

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

  const hasUnsavedChanges =
    isOpen && !isReadOnly && (form.formState.isDirty || hasImageChanges);

  useBeforeUnloadGuard(hasUnsavedChanges);

  const handleDialogOpenChange = (open: boolean) => {
    if (!open && hasUnsavedChanges) {
      setIsDiscardDialogOpen(true);
      return;
    }

    onOpenChange(open);
  };

  const handleConfirmDiscard = () => {
    setIsDiscardDialogOpen(false);
    onOpenChange(false);
  };

  const customFieldsArray = useFieldArray({
    control: form.control,
    name: 'customFields',
  });

  useErrorHandling({
    error: error ?? null,
    form,
    fieldMap: productFieldMap,
    fieldPathPrefix: 'dto.',
    fieldLabels: {
      images: t('form.images'),
      customFields: t('form.customFields'),
      promotion: t('form.promotion'),
    },
  });

  const { errors } = form.formState;
  const tabsWithErrors = getTabsWithErrors(errors, !!imageError);

  // Server errors land on the form one render after `error` changes (the
  // setError calls above), so the tab switch waits for `errors` to update.
  const focusErrorTabRef = useRef(false);

  useEffect(() => {
    if (!error) return;
    focusErrorTabRef.current = true;

    if (!(error instanceof AppError)) return;
    const hasImageServerError =
      error.codes.some((code) => IMAGE_ERROR_CODES.has(code)) ||
      error.fieldErrors.some(({ field }) => field.startsWith('images'));
    if (hasImageServerError) {
      focusErrorTabRef.current = false;
      setActiveTab('imagens');
    }

    if (error.codes.includes('EDIT_LOCK_NOT_HELD')) editLock.verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  const formErrorTab = getFirstTab(getTabsWithErrors(errors, false));

  useEffect(() => {
    if (!focusErrorTabRef.current || !formErrorTab) return;
    focusErrorTabRef.current = false;
    setActiveTab(formErrorTab);
  }, [formErrorTab]);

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
      setHasImageChanges(false);

      if (editingProduct) {
        const hasPromotion = !!editingProduct.promotion;
        setIsPromotionActive(hasPromotion);

        form.reset({
          name: editingProduct.name,
          active: editingProduct.active,
          canBeReviewed: editingProduct.canBeReviewed,
          description: editingProduct.description ?? '',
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
  }, [editingProduct, form, reloadToken]);

  const handlePromotionToggle = (active: boolean) => {
    setIsPromotionActive(active);
    if (!active) {
      form.setValue('promotion', undefined, { shouldDirty: true });
    } else {
      form.setValue('promotion.type', 'percent', { shouldDirty: true });
      form.setValue('promotion.active', true, { shouldDirty: true });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    e.target.value = '';

    const invalidType = selected.some((file) => !isAllowedImage(file));
    const tooLarge = selected.some(
      (file) => file.size > PRODUCT_IMAGE_MAX_SIZE,
    );
    const files = selected.filter(
      (file) => isAllowedImage(file) && file.size <= PRODUCT_IMAGE_MAX_SIZE,
    );
    const exceedsLimit =
      uploadedFiles.length + files.length > PRODUCT_MAX_IMAGES;

    setImageError(
      invalidType
        ? t('errors.imageInvalidType')
        : tooLarge
          ? t('errors.imageTooLarge')
          : exceedsLimit
            ? t('errors.imagesLimitExceeded')
            : null,
    );

    if (files.length > 0) setHasImageChanges(true);

    const newImages = files.map((file) => URL.createObjectURL(file));
    setUploadedImages((prev) =>
      [...prev, ...newImages].slice(0, PRODUCT_MAX_IMAGES),
    );
    setUploadedFiles((prev) =>
      [...prev, ...files].slice(0, PRODUCT_MAX_IMAGES),
    );
  };

  const removeImage = (index: number) => {
    setHasImageChanges(true);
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

  const imageDragReorder = useDragReorder({
    items: uploadedImages,
    getId: (image) => image,
    onReorder: (oldIndex, newIndex) => {
      setHasImageChanges(true);
      setUploadedImages((prev) => arrayMove(prev, oldIndex, newIndex));
      setUploadedFiles((prev) =>
        oldIndex < prev.length && newIndex < prev.length
          ? arrayMove(prev, oldIndex, newIndex)
          : prev,
      );
    },
  });

  const resetDialog = () => {
    setIsPromotionActive(false);
    setActiveTab('produto');
    setImageError(null);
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
    setHasImageChanges(false);
    setIsDiscardDialogOpen(false);
  };

  const wasOpenRef = useRef(isOpen);

  useEffect(() => {
    if (wasOpenRef.current && !isOpen) {
      resetDialog();
    }
    wasOpenRef.current = isOpen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const validateImages = () => {
    if (uploadedFiles.length > 0) return true;
    setImageError(t('errors.imagesRequired'));
    return false;
  };

  const handleSubmit = form.handleSubmit(
    (data) => {
      if (isReadOnly) return;

      if (!validateImages()) {
        setActiveTab('imagens');
        return;
      }
      onSubmit(
        data,
        uploadedFiles,
        !!editingProductId,
        editLock.sessionHeaders,
      );
    },
    (invalidErrors) => {
      const hasImageError = !validateImages();
      const firstTab = getFirstTab(
        getTabsWithErrors(invalidErrors, hasImageError),
      );
      if (firstTab) setActiveTab(firstTab);
    },
  );

  return {
    form,
    editLock,
    isReadOnly,
    customFieldsArray,
    uploadedImages,
    imageError,
    activeTab,
    setActiveTab,
    tabsWithErrors,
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
    imageDragSensors: imageDragReorder.sensors,
    handleImageDragStart: imageDragReorder.handleDragStart,
    handleImageDragOver: imageDragReorder.handleDragOver,
    handleImageDragEnd: imageDragReorder.handleDragEnd,
    resetDialog,
    calculatePromotionalPrice,
    handleSubmit,
    handleDialogOpenChange,
    isDiscardDialogOpen,
    setIsDiscardDialogOpen,
    handleConfirmDiscard,
  };
};
