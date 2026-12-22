import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from '@/i18n';
import Layout from '@/components/Layout';
import { Link } from '@/components/Link';
import { StatusTag } from '@/components/bits';
import { container } from '@/components/site';
import { CloseCta } from '@/pages/HomePage';

// Images live in public/apps/<key>-*.webp, text in messages/*.json under apps.items.<key>
type App = { key: string; name: string; bg: string; icon?: boolean; wide?: boolean; site?: string; open?: string; ios?: string; android?: string };

const apps: App[] = [
  { key: 'som16', name: 'Som16', bg: '#CFEBDA', icon: true, site: 'https://www.som16.com', ios: 'https://apps.apple.com/tr/app/id6761313037', android: 'https://play.google.com/store/apps/details?id=com.som16.som16' },
  { key: 'glimmo', name: 'Glimmo', bg: '#DDD3F7', icon: true, site: 'https://glimmo.app' },
  { key: 'prunely', name: 'Prunely', bg: '#FBD9A5', icon: true, ios: 'https://apps.apple.com/app/id6759521166' },
  { key: 'ayet', name: 'Ayet', bg: '#BFD5CB', icon: true, site: 'https://ayetapp.com', ios: 'https://apps.apple.com/app/id6829054608', android: 'https://play.google.com/store/apps/details?id=com.hasankahraman.ayet' },
  { key: 'kapi', name: 'Kapı', bg: '#D5D0FA' },
  { key: 'editor', name: 'The Best Video Editor', bg: '#F3DF8E', wide: true, open: 'https://thebestvideditor.theherostores.workers.dev' },
];

const linkCls = 'inline-flex items-center gap-1 font-display font-semibold text-spark-text hover:underline';

export default function AppsPage() {
  const t = useTranslations('apps');
  return (
    <Layout>
      <section className={`${container} pb-14 pt-12 md:pt-20`}>
        <h1 className="max-w-[18ch] text-[44px] font-bold leading-[1.03] tracking-[-0.025em] sm:text-[60px]">{t('title')}</h1>
        <p className="mt-6 max-w-[58ch] text-[19px] leading-[28px] text-ink-muted">{t('lead')}</p>
      </section>

      <section className={`${container} pb-20 lg:pb-28`}>
        <ul className="grid gap-6 md:grid-cols-2">
          {apps.map((a) => {
            const links = [
              [t('site'), a.site],
              [t('open'), a.open],
              ['App Store', a.ios],
              ['Google Play', a.android],
            ].filter(([, href]) => href);
            return (
              <li key={a.key} className="flex flex-col overflow-hidden rounded-[14px] bg-raised">
                <div className="flex h-[340px] justify-center gap-5 overflow-hidden px-6 pt-9 sm:h-[400px]" style={{ backgroundColor: a.bg }}>
                  {a.wide ? (
                    <img src={`/apps/${a.key}-1.webp`} width={1400} height={772} loading="lazy" alt={`${a.name} ${t('shot')}`} className="h-auto w-full self-center rounded-[10px] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)]" />
                  ) : (
                    [1, 2].map((n) => (
                      <img key={n} src={`/apps/${a.key}-${n}.webp`} width={600} height={1304} loading="lazy" alt={`${a.name} ${t('shot')} ${n}`} className={`h-auto w-[44%] max-w-[210px] self-start rounded-[22px] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] ${n === 2 ? 'mt-10' : ''}`} />
                    ))
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    {a.icon && <img src={`/apps/${a.key}-icon.webp`} width={52} height={52} alt="" className="rounded-[12px]" />}
                    <div>
                      <h2 className="text-[26px] font-bold leading-tight">{a.name}</h2>
                      <span className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
                        <span className="label text-ink-muted">{t(`items.${a.key}.tag`)}</span>
                        {links.length === 0 && <StatusTag status="building" />}
                      </span>
                    </div>
                  </div>
                  <p className="mb-6 mt-5 text-[17px] leading-7 text-ink-muted">{t(`items.${a.key}.d`)}</p>
                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3">
                    {links.map(([label, href]) => (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${a.name}: ${label}`} className={linkCls}>
                        {label} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                    {links.length === 0 && <Link href="/contact" className={linkCls}>{t('demo')}</Link>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <CloseCta />
    </Layout>
  );
}
