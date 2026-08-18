export type CartEstablishment = {
  id: string;
  name: string;
  slug: string;
};

export type CartItemCustomFieldOption = {
  id: string;
  label: string;
  displayOrder: number;
};

export type CartItemCustomField = {
  id: string;
  label: string;
  fieldType: 'text' | 'radio';
  required: boolean;
  displayOrder: number;
  options: CartItemCustomFieldOption[];
  currentAnswer: {
    answerText: string | null;
    answerOptionId: string | null;
  } | null;
};

export type CartItem = {
  id: string;
  productId: string;
  name: string;
  mainImageUrl: string | null;
  originalPrice: number;
  unitPrice: number;
  discountPercent: number | null;
  showOriginalPrice: boolean;
  quantity: number;
  subtotal: number;
  active: boolean;
  customFields: CartItemCustomField[];
};

export type Cart = {
  establishment: CartEstablishment | null;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
};

export type AddCartItemRequest = {
  productId: string;
  quantity?: number;
  replace?: boolean;
};

export type UpdateCartItemQuantityRequest = {
  action: 'increment' | 'decrement';
};

export type SetCartItemAnswersRequest = {
  answers: {
    customFieldId: string;
    answerText?: string;
    answerOptionId?: string;
  }[];
};
