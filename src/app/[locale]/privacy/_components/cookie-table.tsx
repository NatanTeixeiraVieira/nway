import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getTranslations } from '@/i18n/get-translations';
import { CookieRegistry } from '../_constants/cookie-registry';
import { TranslationPrivacyConstants } from '../_constants/translation';

export default async function CookieTable() {
  const t = await getTranslations(TranslationPrivacyConstants.path);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t('cookiesWeUse.columns.names')}</TableHead>
          <TableHead>{t('cookiesWeUse.columns.purpose')}</TableHead>
          <TableHead>{t('cookiesWeUse.columns.retention')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {CookieRegistry.map((group) => (
          <TableRow key={group.id}>
            <TableCell className="align-top">
              <ul className="flex flex-col gap-1">
                {group.names.map((name) => (
                  <li
                    key={name}
                    className="text-muted-foreground font-mono text-[12.5px]"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </TableCell>
            <TableCell className="align-top text-sm leading-relaxed whitespace-normal">
              {t(`cookiesWeUse.rows.${group.id}.purpose`)}
            </TableCell>
            <TableCell className="text-muted-foreground w-[130px] align-top text-sm leading-relaxed whitespace-normal">
              {t(`cookiesWeUse.rows.${group.id}.retention`)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
