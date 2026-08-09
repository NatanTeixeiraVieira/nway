import { statesService } from '@/services/states';
import EstablishmentsContent from './_components/establishments-content';

export default async function CustomerEstablishmentsPage() {
  const statesRes = await statesService.findAllStates();

  return <EstablishmentsContent states={statesRes.data} />;
}
