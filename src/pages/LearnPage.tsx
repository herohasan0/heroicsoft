import { ArrowRight, ArrowUpRight, Play, Youtube } from 'lucide-react';
import { useTranslations } from '@/i18n';
import Layout from '@/components/Layout';
import { Link } from '@/components/Link';
import { StatusTag, type Status } from '@/components/bits';
import { container, LINKS } from '@/components/site';

type Module = { n: string; t: string; status: Status; sheet?: string; video?: boolean };
export const SHEETS = ['rag', 'agents'] as const;

export default function LearnPage() {
  const t = useTranslations('learn');
  const c = useTranslations('common');
  const ch = useTranslations('cheats');
  const modules = t.raw('modules') as Module[];

  return (
    <Layout>
      <section className={`${container} pb-14 pt-12 md:pt-20`}>
        <h1 className="text-[44px] font-bold leading-[1.03] tracking-[-0.025em] sm:text-[64px]">{t('title')}</h1>
        <p className="mt-6 max-w-[60ch] text-[19px] leading-[28px] text-ink-muted">{t('lead')}</p>
      </section>

      {/* Course */}
      <section className={`${container} pb-20`}>
        <div className="rounded-[16px] bg-forge p-6 text-on-forge sm:p-10">
          <h2 className="text-[30px] font-bold leading-tight sm:text-[36px]">{t('courseTitle')}</h2>
          <p className="mt-3 max-w-[60ch] text-[17px] leading-7 text-on-forge-muted">{t('courseLead')}</p>
          <ol className="mt-10 flex flex-col gap-1">
            {modules.map((m) => (
              <li key={m.n} className="grid items-center gap-x-6 gap-y-2 rounded-[10px] px-3 py-4 transition-colors hover:bg-forge-deep sm:grid-cols-[2.5rem_1fr_auto]">
                <span className="font-mono text-[24px] font-semibold text-on-forge-muted tnum">{m.n}</span>
                <span className="flex flex-col gap-1">
                  <span className={`font-display text-[20px] font-semibold ${m.status === 'planned' ? 'text-on-forge-muted' : ''}`}>{m.t}</span>
                  <StatusTag status={m.status} onForge />
                </span>
                <span className="flex flex-wrap gap-x-5 gap-y-2">
                  {m.video && (
                    <a href={`https://www.youtube.com/watch?v=${LINKS.videos[m.n.padStart(2, '0')]}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-display font-semibold hover:underline">
                      <Play className="h-4 w-4 fill-current" /> {t('video')}
                    </a>
                  )}
                  {m.sheet && (
                    <Link href={`/learn/${m.sheet}`} className="inline-flex items-center gap-1.5 font-display font-semibold hover:underline">
                      {t('sheet')} <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cheatsheets + guides + videos */}
      <section className={`${container} grid gap-14 pb-24 lg:grid-cols-[1.3fr_1fr]`}>
        <div>
          <h2 className="text-[30px] font-bold sm:text-[36px]">{t('cheatsTitle')}</h2>
          <p className="mt-3 text-[17px] text-ink-muted">{t('cheatsLead')}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {SHEETS.map((s, i) => (
              <Link
                key={s}
                href={`/learn/${s}`}
                className={`group flex min-h-[230px] flex-col rounded-[14px] bg-raised p-6 shadow-[0_14px_34px_-22px_rgba(21,23,28,0.45)] transition-transform duration-500 ease-out hover:-translate-y-1 hover:rotate-0 ${i === 0 ? 'rotate-[-1deg]' : 'rotate-[0.75deg]'}`}
              >
                <span className="flex items-start justify-between">
                  <span className="label text-ink-muted">{ch(`${s}.sub`)}</span>
                  <span className="h-2.5 w-2.5 bg-spark" aria-hidden="true" />
                </span>
                <span className="mt-3 font-display text-[24px] font-bold leading-tight">{ch(`${s}.title`)}</span>
                <span className="mt-2 line-clamp-3 text-[14px] leading-[22px] text-ink-muted">{ch(`${s}.one`)}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display font-semibold text-spark-text">
                  {t('sheet')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-12">
          <div>
            <h2 className="text-[30px] font-bold sm:text-[36px]">{t('guidesTitle')}</h2>
            <p className="mt-3 text-[17px] leading-7 text-ink-muted">{t('guidesLead')}</p>
            <span className="label mt-4 inline-block text-ink-muted">{c('soon')}</span>
          </div>
          <div>
            <h2 className="text-[30px] font-bold sm:text-[36px]">{t('videosTitle')}</h2>
            <p className="mt-3 text-[17px] leading-7 text-ink-muted">{t('videosLead')}</p>
            <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-display text-[17px] font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-spark">
              <Youtube className="h-5 w-5" /> @HeroicSoft <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
