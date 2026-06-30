import { cookies } from 'next/headers';
import { Personalization } from './_components/personalization-content';
import { personalizationService } from './_services/personalization.service';

export default async function PersonalizationPage() {
  const cookieStore = await cookies();

  const fonts = await personalizationService.findAllFonts({
    Cookie: cookieStore.toString(),
  });

  return <Personalization fonts={fonts.data} />;
}
