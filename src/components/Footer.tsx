import { Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { useTranslations } from '@/i18n';
import { Link } from '@/components/Link';
import { Wordmark } from '@/components/Wordmark';
import { container, LINKS } from '@/components/site';

export const socials = [
  { key: 'YouTube', href: LINKS.youtube, Icon: Youtube, handle: '@HeroicSoft' },
  { key: 'LinkedIn', href: LINKS.linkedin, Icon: Linkedin, handle: 'hasan-kahraman0' },
  { key: 'GitHub', href: LINKS.github, Icon: Github, handle: 'herohasan0' },
];

export default function Footer() {
  const t = useTranslations('footer');
  const n = useTranslations('nav');
  const col = 'flex flex-col gap-2.5 text-[15px]';
  const a = 'text-ink-muted transition-colors hover:text-ink';

  return (
    <footer className="no-print bg-raised">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-20`}>
        <div>
          <Wordmark className="text-[28px] text-ink" />
          <p className="mt-3 max-w-[30ch] text-ink-muted">{t('tagline')}</p>
          <a href={`mailto:${LINKS.email}`} className="mt-6 inline-flex items-center gap-2 font-mono text-[14px] text-spark-text hover:underline">
            <Mail className="h-4 w-4" /> {LINKS.email}
          </a>
        </div>
        <div>
          <h3 className="label mb-4 font-mono text-ink-muted">{t('explore')}</h3>
          <div className={col}>
            {['work', 'apps', 'learn', 'about', 'contact'].map((k) => (
              <Link key={k} href={`/${k}`} className={a}>{n(k)}</Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="label mb-4 font-mono text-ink-muted">{t('elsewhere')}</h3>
          <div className={col}>
            {socials.map(({ key, href, Icon }) => (
              <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={`${a} inline-flex items-center gap-2`}>
                <Icon className="h-4 w-4" /> {key}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="label mb-4 font-mono text-ink-muted">{t('legal')}</h3>
          <div className={col}>
            <Link href="/privacy" className={a}>{t('privacy')}</Link>
            <Link href="/terms" className={a}>{t('terms')}</Link>
            <Link href="/distance-sales" className={a}>{t('distanceSales')}</Link>
            <Link href="/delivery-return" className={a}>{t('deliveryReturn')}</Link>
          </div>
        </div>
      </div>
      <div className={`${container} pb-10 text-[13px] text-ink-muted`}>{t('copyright')}</div>
    </footer>
  );
}
