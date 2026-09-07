import { PromotionType } from '../_types/product';

/**
 * Mirrors the API's `computeActivePromotion` price maths (same rounding, same
 * clamp at zero). It deliberately says nothing about whether the promotion is
 * in effect — the date window lives on the server, which sends
 * `promotion.inEffect`; use that to decide whether to show this price at all.
 */
export const calculatePromotionalPrice = (
  price: number,
  type: PromotionType,
  discount: number,
) => {
  const rawFinalPrice =
    type === 'percent' ? price - (price * discount) / 100 : price - discount;

  return Math.max(Math.round(rawFinalPrice * 100) / 100, 0);
};
