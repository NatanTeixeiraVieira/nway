import { Personalization } from './_components/personalization-content';
import { personalizationService } from './_services/personalization.service';

export default async function PersonalizationPage() {
  const fonts = await personalizationService.findAllFonts();

  return <Personalization fonts={fonts.data} />;
}
