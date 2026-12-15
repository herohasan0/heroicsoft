import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from '@/i18n';
import Layout from '@/components/Layout';
import { Avatar } from '@/components/bits';
import { socials } from '@/components/Footer';
import { container } from '@/components/site';
import { CloseCta } from '@/pages/HomePage';

type P = { t: string; d: string };

export default function AboutPage() {
  const t = useTranslations('about');
  return (
    <Layout>
      <section className={`${container} grid gap-10 pb-20 pt-12 md:pt-20 lg:grid-cols-[1.4fr_1fr] lg:gap-16`}>
        <div>
          <h1 className="max-w-[20ch] text-[40px] font-bold leading-[1.05] tracking-[-0.025em] sm:text-[56px]">{t('title')}</h1>
          {(t.raw('body') as string[]).map((p) => (
            <p key={p} className="mt-6 max-w-[62ch] text-[18px] leading-[29px] text-ink-muted">{p}</p>
          ))}
        </div>
        <aside className="flex flex-col gap-8 self-start rounded-[16px] bg-raised p-7 sm:p-8">
          <div className="flex items-center gap-4">
            <Avatar size={64} />
            <div>
              <p className="font-display text-[20px] font-bold">Hasan Kahraman</p>
              <p className="text-[14px] text-ink-muted">HeroicSoft</p>
            </div>
          </div>
          <div>
            <h2 className="label mb-3 font-mono text-ink-muted">{t('linksTitle')}</h2>
            <ul className="flex flex-col">
              {socials.map(({ key, href, Icon, handle }) => (
                <li key={key}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-[8px] px-2 py-3 hover:bg-paper">
                    <span className="inline-flex items-center gap-3 font-medium"><Icon className="h-5 w-5" /> {key}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[13px] text-ink-muted">{handle} <ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className={`${container} pb-24`}>
        <h2 className="text-[32px] font-bold tracking-[-0.015em] sm:text-[40px]">{t('principlesTitle')}</h2>
        <dl className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {(t.raw('principles') as P[]).map((p) => (
            <div key={p.t}>
              <dt className="font-display text-[22px] font-semibold">{p.t}</dt>
              <dd className="mt-2 text-[15px] leading-6 text-ink-muted">{p.d}</dd>
            </div>
          ))}
        </dl>
      </section>
      <CloseCta />
    </Layout>
  );
}
