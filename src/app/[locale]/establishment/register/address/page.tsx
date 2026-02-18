import Link from '@/components/link';
import { getTranslations } from '@/i18n/get-translations';
import { statesService } from '@/services/states';
import AddressForm from './_components/address-form';
import { TranslationRegisterEstablishmentAddressConstants } from './_constants/translation';

export default async function RegisterEstablishmentAddressPage() {
  const t = await getTranslations(
    TranslationRegisterEstablishmentAddressConstants.path,
  );

  const statesRes = await statesService.findAllStates();

  return (
    <>
      <AddressForm states={statesRes.data} />

      <div className="text-center mt-6">
        <span className="text-sm text-muted-foreground">
          {t('loginQuestion')}{' '}
        </span>
        <Link href="/establishment/login" className="text-primary">
          {t('loginLink')}
        </Link>
      </div>
    </>
  );
}
