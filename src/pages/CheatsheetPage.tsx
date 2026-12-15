import { Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { useTranslations } from '@/i18n';
import Layout from '@/components/Layout';
import { Link } from '@/components/Link';
import { container } from '@/components/site';
import { SHEETS } from '@/pages/LearnPage';

export default function CheatsheetPage() {
  const { sheet = '', locale = 'en' } = useParams();
  const t = useTranslations(`cheats.${sheet}`);
  const c = useTranslations('common');
  if (!(SHEETS as readonly string[]).includes(sheet)) return <Navigate to={`/${locale}/learn`} replace />;

  const pipe = t.raw('pipe') as string[][];
  const list = (k: string) => t.raw(k) as string[];
  const h = 'text-[20px] font-bold';

  return (
    <Layout>
      <div className={`${container} no-print flex items-center justify-between pt-8`}>
        <Link href="/learn" className="inline-flex items-center gap-2 text-[15px] font-medium text-ink-muted hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> {c('back')}
        </Link>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-[10px] px-3 py-2 text-[15px] font-medium text-ink-muted hover:bg-raised hover:text-ink">
          <Printer className="h-4 w-4" /> {c('print')}
        </button>
      </div>

      <article className={`${container} py-10 lg:py-14`}>
        <div className="rounded-[16px] bg-raised p-6 sm:p-10 lg:p-12 print:p-0">
          <header className="flex items-start justify-between gap-6">
            <div>
              <p className="label text-ink-muted">{t('sub')}</p>
              <h1 className="mt-2 text-[38px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">{t('title')}</h1>
            </div>
            <span className="mt-3 h-4 w-4 shrink-0 bg-spark" aria-hidden="true" />
          </header>
          <p className="mt-6 max-w-[62ch] rounded-[10px] bg-spark-soft px-5 py-4 text-[19px] font-medium leading-7">{t('one')}</p>
          <p className="mt-4 max-w-[64ch] text-[16px] leading-[26px] text-ink-muted">{t('why')}</p>

          <h2 className={`${h} mt-12`}>{t('pipeTitle')}</h2>
          <ol className="mt-5 flex flex-col">
            {pipe.map(([w, d, a], i) => (
              <li key={w} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[2.5rem_9rem_1fr_minmax(0,16rem)]">
                <span className="font-mono text-[22px] font-semibold text-forge tnum dark:text-[#7FC4B6]">{i + 1}</span>
                <span className="font-mono text-[16px] font-semibold">{w}</span>
                <span className="text-[16px]">{d}</span>
                <span className="text-[14px] italic text-ink-muted">{a}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <section>
              <h2 className={h}>{t('prodTitle')}</h2>
              <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 text-[16px] leading-6 marker:text-forge">
                {list('prod').map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>
            <section>
              <h2 className={h}>{t('tricksTitle')}</h2>
              <ol className="mt-4 flex flex-col gap-4">
                {list('tricks').map((x, i) => (
                  <li key={x} className="grid grid-cols-[4.5rem_1fr] gap-3 text-[16px] leading-6">
                    <span className="label pt-1 text-spark-text">{c('trick')} {i + 1}</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ol>
              <h2 className={`${h} mt-10`}>{t('mistakesTitle')}</h2>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[16px] text-ink-muted">
                {list('mistakes').map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>
          </div>
          <p className="mt-12 text-[13px] text-ink-muted">heroicsoft.com · youtube.com/@HeroicSoft</p>
        </div>
      </article>
    </Layout>
  );
}
