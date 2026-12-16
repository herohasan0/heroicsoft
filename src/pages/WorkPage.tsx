import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from '@/i18n';
import Layout from '@/components/Layout';
import { StatusTag, type Status } from '@/components/bits';
import { container, LINKS } from '@/components/site';
import { CloseCta } from '@/pages/HomePage';

type Offer = { t: string; d: string; tech: string; ep: string; status: Status };
type Step = { t: string; d: string };

export default function WorkPage() {
  const t = useTranslations('work');
  const c = useTranslations('common');
  const offers = t.raw('offers') as Offer[];
  const process = t.raw('process') as Step[];
  return (
    <Layout>
      <section className={`${container} pb-16 pt-12 md:pt-20`}>
        <h1 className="max-w-[18ch] text-[44px] font-bold leading-[1.03] tracking-[-0.025em] sm:text-[60px]">{t('title')}</h1>
        <p className="mt-6 max-w-[58ch] text-[19px] leading-[28px] text-ink-muted">{t('lead')}</p>
      </section>

      <section className={`${container} pb-20 lg:pb-28`}>
        <ul className="flex flex-col gap-3">
          {offers.map((o, i) => (
            <li
              key={o.t}
              className={`grid gap-x-10 gap-y-4 rounded-[14px] p-6 sm:p-8 md:grid-cols-[1fr_1.35fr] ${i === 0 ? 'bg-forge text-on-forge' : 'bg-raised'}`}
            >
              <div className="flex flex-col gap-3">
                <h2 className="text-[26px] font-bold leading-tight sm:text-[30px]">{o.t}</h2>
                <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  <span className={`label ${i === 0 ? 'text-on-forge-muted' : 'text-ink-muted'}`}>{o.tech}</span>
                  <StatusTag status={o.status} onForge={i === 0} />
                </span>
              </div>
              <div className="flex flex-col gap-4">
                <p className={`max-w-[60ch] text-[17px] leading-7 ${i === 0 ? 'text-on-forge' : 'text-ink-muted'}`}>{o.d}</p>
                <span className={`label ${i === 0 ? 'text-on-forge-muted' : 'text-ink-muted'}`}>
                  {o.status === 'live' ? (
                    <a href={`https://www.youtube.com/watch?v=${LINKS.videos[o.ep]}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-on-forge hover:underline">
                      {t('epLabel')} {o.ep} · {c('watch')} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <>{t('epLabel')} {o.ep}</>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-ink-muted">{t('honest')}</p>
      </section>

      <section className={`${container} pb-20 lg:pb-28`}>
        <h2 className="text-[32px] font-bold tracking-[-0.015em] sm:text-[40px]">{t('processTitle')}</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.t}>
              <span className={`font-mono text-[40px] font-semibold leading-none tnum ${i === process.length - 1 ? 'text-spark-text' : 'text-forge dark:text-[#7FC4B6]'}`}>{i + 1}</span>
              <h3 className="mt-4 text-[20px] font-semibold">{s.t}</h3>
              <p className="mt-2 text-[15px] leading-6 text-ink-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <CloseCta />
    </Layout>
  );
}
