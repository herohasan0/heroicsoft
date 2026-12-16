import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslations } from '@/i18n';
import Layout from '@/components/Layout';
import { Link } from '@/components/Link';
import DemoReplay from '@/components/DemoReplay';
import VideoEmbed from '@/components/VideoEmbed';
import { Avatar, BeforeAfter, StatusTag, type Status } from '@/components/bits';
import { btnSpark, container, linkArrow, LINKS } from '@/components/site';

type Build = { n: string; t: string; tech: string; status: Status; metric?: string; before?: string; after?: string };
type Step = { t: string; d: string };
type Module = { n: string; t: string; status: Status };

export default function HomePage() {
  const t = useTranslations('home');
  const c = useTranslations('common');
  const L = useTranslations('learn');
  const r = useTranslations('cheats.rag');
  const steps = t.raw('video.steps') as Step[];
  const builds = t.raw('builds.items') as Build[];
  const modules = L.raw('modules') as Module[];
  const pipe = r.raw('pipe') as string[][];

  return (
    <Layout>
      {/* Hero: the claim on the left, the mechanism working on the right */}
      <section className={`${container} grid gap-10 pb-20 pt-10 md:pt-16 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-28`}>
        <div className="flex flex-col justify-center">
          <h1 className="max-w-[17ch] text-[44px] font-bold leading-[1.02] tracking-[-0.025em] sm:text-[60px] lg:text-[66px]">
            {t('title')}
          </h1>
          <p className="mt-7 max-w-[54ch] text-[19px] leading-[28px] text-ink-muted">{t('lead')}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/contact" className={btnSpark}>
              {c('bookCall')} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/learn" className={linkArrow}>
              {c('learnFree')}
            </Link>
          </div>
          <p className="mt-10 text-[13px] text-ink-muted">{c('demoNote')}</p>
        </div>
        <DemoReplay />
      </section>

      {/* Episode 1: the video and the six steps it teaches */}
      <section className="bg-raised py-20 lg:py-28">
        <div className={container}>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <h2 className="max-w-[22ch] text-[32px] font-bold leading-[1.1] tracking-[-0.015em] sm:text-[40px]">{t('video.title')}</h2>
              <p className="mt-5 max-w-[60ch] text-[17px] leading-7 text-ink-muted">{t('video.lead')}</p>
              <div className="mt-9">
                <VideoEmbed id={LINKS.episode1Id} title={t('video.title')} playLabel={t('video.play')} />
                <p className="label mt-4 text-ink-muted">{t('video.meta')}</p>
              </div>
            </div>
            <div className="lg:pt-2">
              <h3 className="text-[22px] font-semibold">{t('video.stepsTitle')}</h3>
              <ol className="mt-7 flex flex-col gap-6">
                {steps.map((s, i) => (
                  <li key={s.t} className="grid grid-cols-[3.25rem_1fr] items-baseline">
                    <span className={`font-mono text-[34px] font-semibold leading-none tnum ${i === 5 ? 'text-spark-text' : 'text-forge dark:text-[#7FC4B6]'}`}>{i + 1}</span>
                    <span>
                      <span className="block font-display text-[19px] font-semibold leading-snug">{s.t}</span>
                      <span className="block text-[15px] text-ink-muted">{s.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-9 rounded-[10px] bg-spark-soft px-5 py-4 text-[16px] font-medium leading-6 text-ink">{t('video.keyPoint')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Bramlow Valves line: every episode, its status and its number */}
      <section className={`${container} py-20 lg:py-28`}>
        <div className="max-w-[62ch]">
          <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-0.015em] sm:text-[40px]">{t('builds.title')}</h2>
          <p className="mt-5 text-[17px] leading-7 text-ink-muted">{t('builds.lead')}</p>
        </div>
        <ol className="mt-12 flex flex-col gap-2">
          {builds.map((b) => {
            const planned = b.status === 'planned';
            return (
              <li
                key={b.n}
                className={`grid items-center gap-x-6 gap-y-3 rounded-[12px] px-5 py-5 sm:px-7 md:grid-cols-[3rem_1fr_auto] ${planned ? 'bg-transparent' : 'bg-raised'}`}
              >
                <span className={`font-mono text-[15px] font-semibold tnum ${planned ? 'text-ink-muted' : 'text-ink'}`}>{b.n}</span>
                <span className="flex flex-col gap-1.5">
                  <span className={`font-display text-[20px] font-semibold leading-snug sm:text-[22px] ${planned ? 'text-ink-muted' : ''}`}>{b.t}</span>
                  <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
                    <span className="label text-ink-muted">{b.tech}</span>
                    <StatusTag status={b.status} />
                  </span>
                </span>
                <span className="flex items-center gap-6 md:justify-end">
                  {b.metric && <BeforeAfter label={b.metric} before={b.before!} after={b.after!} />}
                  {b.status === 'live' && (
                    <a href={`https://www.youtube.com/watch?v=${LINKS.videos[b.n]}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-display font-semibold text-spark-text hover:underline">
                      {c('watch')} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Learning hub: forge field, with the RAG cheatsheet as a real sheet */}
      <section className="bg-forge py-20 text-on-forge lg:py-28">
        <div className={`${container} grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center`}>
          <div>
            <h2 className="max-w-[20ch] text-[32px] font-bold leading-[1.1] tracking-[-0.015em] sm:text-[40px]">{t('learn.title')}</h2>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-7 text-on-forge-muted">{t('learn.lead')}</p>
            <h3 className="mt-12 text-[20px] font-semibold">{t('learn.courseTitle')}</h3>
            <p className="mt-2 max-w-[56ch] text-[15px] text-on-forge-muted">{t('learn.courseLead')}</p>
            <ol className="mt-6 flex flex-col gap-3">
              {modules.map((m) => (
                <li key={m.n} className="flex items-baseline gap-4">
                  <span className="w-5 font-mono text-[14px] text-on-forge-muted tnum">{m.n}</span>
                  <span className={`text-[16px] ${m.status === 'planned' ? 'text-on-forge-muted' : 'font-medium'}`}>{m.t}</span>
                </li>
              ))}
            </ol>
            <Link href="/learn" className="mt-10 inline-flex items-center gap-2 font-display text-[17px] font-semibold text-on-forge underline decoration-on-forge-muted decoration-2 underline-offset-[6px] hover:decoration-spark">
              {t('learn.open')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Link
            href="/learn/rag"
            className="group block rotate-[-1.25deg] rounded-[14px] bg-paper p-7 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out hover:rotate-0 sm:p-9"
          >
            <span className="flex items-start justify-between gap-4">
              <span>
                <span className="label text-ink-muted">{r('sub')}</span>
                <span className="mt-2 block font-display text-[28px] font-bold leading-tight">{t('learn.sheetTitle')}</span>
              </span>
              <span className="mt-1 h-3 w-3 shrink-0 bg-spark" aria-hidden="true" />
            </span>
            <span className="mt-4 block text-[15px] leading-6 text-ink-muted">{r('one')}</span>
            <span className="mt-7 grid grid-cols-[1.6rem_6.5rem_1fr] gap-y-2.5 text-[14px]">
              {pipe.map(([w, d], i) => (
                <span key={w} className="contents">
                  <span className="font-mono text-ink-muted tnum">{i + 1}</span>
                  <span className="font-mono font-semibold">{w}</span>
                  <span className="text-ink-muted">{d}</span>
                </span>
              ))}
            </span>
            <span className="mt-8 inline-flex items-center gap-1.5 font-display font-semibold text-spark-text">
              {L('sheet')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* About, short */}
      <section className={`${container} grid gap-8 py-20 md:grid-cols-[auto_1fr] md:gap-12 lg:py-28`}>
        <Avatar size={88} />
        <div className="max-w-[64ch]">
          <h2 className="text-[32px] font-bold tracking-[-0.015em]">{t('about.title')}</h2>
          {(t.raw('about.body') as string[]).map((p) => (
            <p key={p} className="mt-4 text-[17px] leading-7 text-ink-muted">{p}</p>
          ))}
          <Link href="/about" className={`${linkArrow} mt-7`}>{t('about.more')}</Link>
        </div>
      </section>

      <CloseCta />
    </Layout>
  );
}

export function CloseCta() {
  const t = useTranslations('home.close');
  const c = useTranslations('common');
  return (
    <section>
      <div className={`${container} pb-24 pt-8 lg:pb-32`}>
        <h2 className="max-w-[20ch] text-[36px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">{t('title')}</h2>
        <p className="mt-5 max-w-[58ch] text-[17px] leading-7 text-ink-muted">{t('lead')}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/contact" className={btnSpark}>
            {c('bookCall')} <ArrowRight className="h-4 w-4" />
          </Link>
          <span className="text-[15px] text-ink-muted">
            {t('email')}{' '}
            <a href={`mailto:${LINKS.email}`} className="font-mono text-ink underline decoration-line underline-offset-4 hover:decoration-spark">{LINKS.email}</a>
          </span>
        </div>
      </div>
    </section>
  );
}
