import cart from '../../messages/br/errors/cart.json';
import category from '../../messages/br/errors/category.json';
import collaborator from '../../messages/br/errors/collaborator.json';
import common from '../../messages/br/errors/common.json';
import customer from '../../messages/br/errors/customer.json';
import customerAddresses from '../../messages/br/errors/customer-addresses.json';
import deliveryPrice from '../../messages/br/errors/delivery-price.json';
import editLock from '../../messages/br/errors/edit-lock.json';
import establishment from '../../messages/br/errors/establishment.json';
import order from '../../messages/br/errors/order.json';
import page from '../../messages/br/errors/page.json';
import paymentMethod from '../../messages/br/errors/payment-method.json';
import product from '../../messages/br/errors/product.json';
import productReview from '../../messages/br/errors/product-review.json';
import reference from '../../messages/br/errors/reference.json';
import role from '../../messages/br/errors/role.json';
import status from '../../messages/br/errors/status.json';
import validationConstraints from '../../messages/br/errors/validation-constraints.json';

const errorMessageFiles = [
  cart,
  category,
  collaborator,
  common,
  customer,
  customerAddresses,
  deliveryPrice,
  editLock,
  establishment,
  order,
  page,
  paymentMethod,
  product,
  productReview,
  reference,
  role,
  status,
];

export const KNOWN_ERROR_CODES = new Set(
  errorMessageFiles.flatMap((file) => Object.keys(file.errorMessages)),
);

export const KNOWN_VALIDATION_CODES = new Set(
  Object.keys(validationConstraints.validationMessages),
);
