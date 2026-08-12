import { getRequestConfig } from 'next-intl/server';

const locale = 'br';

const getFile = async (path: string) => {
  return (await import(`../../messages/${locale}/${path}.json`)).default;
};

export default getRequestConfig(async () => {
  const messages = {
    common: {
      ...(await getFile('common/error-messages')),
      ...(await getFile('common/ui')),
      ...(await getFile('common/metadata')),
    },
    customer: {
      ...(await getFile('customer/login')),
      ...(await getFile('customer/register')),
      ...(await getFile('customer/establishments')),
      ...(await getFile('customer/storefront')),
      ...(await getFile('customer/settings')),
      ...(await getFile('customer/cart')),
      ...(await getFile('customer/checkout')),
      ...(await getFile('customer/order-confirmation')),
    },
    establishment: {
      register: {
        ...(await getFile('establishment/register')).register,
        success: (await getFile('establishment/register/success')).success,
      },
      ...(await getFile('establishment/login')),
      admin: {
        ...(await getFile('establishment/admin/categories')),
        ...(await getFile('establishment/admin/products')),
        ...(await getFile('establishment/admin/users')),
        ...(await getFile('establishment/admin/header')),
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
  };

  return {
    locale,
    messages,
  };
});
