export type CartEstablishment = {
  id: string;
  name: string;
  slug: string;
};

export type CartItem = {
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
