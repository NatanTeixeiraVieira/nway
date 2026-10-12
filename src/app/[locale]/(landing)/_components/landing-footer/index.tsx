import Link from '@/components/link';
import Logo from '@/components/logo';
import { Translator } from '@/types/validations';

type Props = {
  t: Translator;
};

const COLUMNS = [
  {
    key: 'establishments',
    links: [
      { key: 'establishmentRegister', href: '/establishment/register/address' },
      { key: 'establishmentLogin', href: '/establishment/login' },
    ],
  },
  {
    key: 'customers',
    links: [
      { key: 'explore', href: '/customer/establishments' },
      { key: 'customerRegister', href: '/customer/register' },
      { key: 'customerLogin', href: '/customer/login' },
    ],
  },
  {
    key: 'legal',
    links: [{ key: 'privacy', href: '/privacy' }],
  },
] as const;

export default function LandingFooter({ t }: Props) {
  return (
    <footer className="bg-card border-t">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-4">
          <Logo />
          <p className="text-muted-foreground max-w-[32ch] text-sm leading-relaxed">
            {t('footer.tagline')}
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.key} className="flex flex-col gap-4">
            <span className="eyebrow-label">{t(`footer.${column.key}`)}</span>
            <ul className="flex flex-col items-start gap-2.5">
              {column.links.map((link) => (
                <li key={link.key}>
                  <Link href={link.href}>{t(`footer.links.${link.key}`)}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t">
        <p className="text-muted-foreground-soft mx-auto max-w-[1240px] px-5 py-6 text-[12.5px] sm:px-8">
          © {new Date().getFullYear()} NWay. {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}
