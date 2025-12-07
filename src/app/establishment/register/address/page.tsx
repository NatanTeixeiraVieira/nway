import Link from '@/components/link';
import AddressForm from './_components/address-form';

export default function RegisterEstablishmentAddress() {
  return (
    <>
      <AddressForm />

      <div className="text-center mt-6">
        <span className="text-sm text-muted-foreground">
          Já tem uma conta?{' '}
        </span>
        <Link href="/login" className="text-primary">
          Faça login
        </Link>
      </div>
    </>
  );
}
