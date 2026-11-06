import { getRequestConfig } from 'next-intl/server';

const locale = 'br';

const getFile = async (path: string) => {
  return (await import(`../../messages/${locale}/${path}.json`)).default;
};

export default getRequestConfig(async () => {
  const messages = {
    common: {
      errorMessages: {
        ...(await getFile('errors/common')).errorMessages,
        ...(await getFile('errors/establishment')).errorMessages,
        ...(await getFile('errors/role')).errorMessages,
        ...(await getFile('errors/collaborator')).errorMessages,
        ...(await getFile('errors/customer')).errorMessages,
        ...(await getFile('errors/customer-addresses')).errorMessages,
        ...(await getFile('errors/cart')).errorMessages,
        ...(await getFile('errors/order')).errorMessages,
        ...(await getFile('errors/status')).errorMessages,
        ...(await getFile('errors/payment-method')).errorMessages,
        ...(await getFile('errors/delivery-price')).errorMessages,
        ...(await getFile('errors/product')).errorMessages,
        ...(await getFile('errors/product-review')).errorMessages,
        ...(await getFile('errors/category')).errorMessages,
        ...(await getFile('errors/page')).errorMessages,
        ...(await getFile('errors/reference')).errorMessages,
        ...(await getFile('errors/edit-lock')).errorMessages,
      },
      validationMessages: {
        ...(await getFile('errors/validation-constraints')).validationMessages,
      },
      ...(await getFile('common/ui')),
      ...(await getFile('common/metadata')),
      ...(await getFile('common/cookies')),
      ...(await getFile('common/privacy')),
      ...(await getFile('common/edit-lock')),
    },
    customer: {
      ...(await getFile('customer/login')),
      ...(await getFile('customer/forgot-password')),
      ...(await getFile('customer/reset-password')),
      ...(await getFile('customer/verify-email')),
      ...(await getFile('customer/register')),
      ...(await getFile('customer/establishments')),
      ...(await getFile('customer/storefront')),
      ...(await getFile('customer/settings')),
      ...(await getFile('customer/cart')),
      ...(await getFile('customer/favorites')),
      ...(await getFile('customer/checkout')),
      ...(await getFile('customer/order-confirmation')),
    },
    establishment: {
      register: {
        ...(await getFile('establishment/register')).register,
        success: (await getFile('establishment/register/success')).success,
      },
      ...(await getFile('establishment/login')),
      ...(await getFile('establishment/forgot-password')),
      ...(await getFile('establishment/reset-password')),
      ...(await getFile('establishment/reactivate')),
      ...(await getFile('establishment/error')),
      admin: {
        ...(await getFile('establishment/admin/categories')),
        ...(await getFile('establishment/admin/products')),
        ...(await getFile('establishment/admin/users')),
        ...(await getFile('establishment/admin/sidebar')),
        ...(await getFile('establishment/admin/roles')),
        ...(await getFile('establishment/admin/pages')),
        ...(await getFile('establishment/admin/opening-hour')),
        ...(await getFile('establishment/admin/delivery-price')),
        ...(await getFile('establishment/admin/personalization')),
        ...(await getFile('establishment/admin/payment-methods')),
        ...(await getFile('establishment/admin/orders')),
        ...(await getFile('establishment/admin/settings')),
      },
    },
    landing: {
      ...(await getFile('landing/home')),
    },
    superAdmin: {
      ...(await getFile('super-admin/login')),
      ...(await getFile('super-admin/sidebar')),
      ...(await getFile('super-admin/establishments')),
    },
  };

  return {
    locale,
    messages,
  };
});
