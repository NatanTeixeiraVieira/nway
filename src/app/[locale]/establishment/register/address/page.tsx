import Link from '@/components/link';
import { getTranslations } from '@/i18n/get-translations';
import AddressForm from './_components/address-form';
import { TranslationRegisterEstablishmentAddressConstants } from './_constants/translation';

export default async function RegisterEstablishmentAddressPage() {
  const t = await getTranslations(
    TranslationRegisterEstablishmentAddressConstants.path,
  );

  return (
    <>
      <AddressForm />

      <div className="text-center mt-6">
        <span className="text-sm text-muted-foreground">
          {t('loginQuestion')}{' '}
        </span>
        <Link href="/login" className="text-primary">
          {t('loginLink')}
        </Link>
      </div>
    </>
  );
}
