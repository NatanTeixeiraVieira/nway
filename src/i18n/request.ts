import { getRequestConfig } from 'next-intl/server';

const locale = 'br';

const getFile = async (path: string) => {
  return (await import(`../../messages/${locale}/${path}.json`)).default;
};

export default getRequestConfig(async () => {
  const messages = {
    common: {
      ...(await getFile('common/error-messages')),
    },
    customer: {
      ...(await getFile('customer/login')),
      ...(await getFile('customer/establishments')),
      ...(await getFile('customer/storefront')),
      ...(await getFile('customer/settings')),
      ...(await getFile('customer/cart')),
      ...(await getFile('customer/checkout')),
      ...(await getFile('customer/order-confirmation')),
    },
    establishment: {
      ...(await getFile('establishment/register')),
      ...(await getFile('establishment/login')),
      admin: {
        ...(await getFile('establishment/admin/categories')),
        ...(await getFile('establishment/admin/products')),
        ...(await getFile('establishment/admin/users')),
        ...(await getFile('establishment/admin/header')),
        ...(await getFile('establishment/admin/sidebar')),
        ...(await getFile('establishment/admin/roles')),
      },
    },
  };

  return {
    locale,
    messages,
  };
});
