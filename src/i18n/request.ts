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
    establishment: {
      ...(await getFile('establishment/register')),
      ...(await getFile('establishment/login')),
      admin: {
        ...(await getFile('establishment/admin/categories')),
        ...(await getFile('establishment/admin/products')),
        ...(await getFile('establishment/admin/users')),
      },
    },
  };

  return {
    locale,
    messages,
  };
});
