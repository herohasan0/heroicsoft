import { useEffect, useRef, useState } from 'react';
import { FileText, RotateCcw } from 'lucide-react';
import { useTranslations } from '@/i18n';
import { BeforeAfter } from '@/components/bits';

const ANSWER_MS = 2900; // matches the ~3 s measured in the episode 1 demo

/** Replays the episode 1 support-bot exchange: question types in, the clock runs, the answer lands with its source line. */
export default function DemoReplay() {
  const t = useTranslations('home.demo');
  const q = t('q');
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(reduced ? q.length : 0);
  const [ms, setMs] = useState(reduced ? ANSWER_MS : 0);
  const raf = useRef(0);

  useEffect(() => {
    if (reduced) return;
    setTyped(0);
    setMs(0);
    let i = 0;
    const typer = window.setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= q.length) {
        window.clearInterval(typer);
        const start = performance.now();
        const tick = (now: number) => {
          const e = Math.min(now - start, ANSWER_MS);
          setMs(e);
          if (e < ANSWER_MS) raf.current = requestAnimationFrame(tick);
        };
        raf.current = requestAnimationFrame(tick);
      }
    }, 38);
    return () => {
      window.clearInterval(typer);
      cancelAnimationFrame(raf.current);
    };
  }, [run, q, reduced]);

  const asked = typed >= q.length;
  const done = ms >= ANSWER_MS;

  return (
    <figure className="relative flex flex-col self-center overflow-hidden rounded-[16px] bg-forge p-6 text-on-forge sm:p-8">
      <figcaption className="flex items-center justify-between gap-4">
        <span className="label text-on-forge-muted">{t('label')}</span>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="label inline-flex items-center gap-1.5 rounded-[4px] px-2 py-1 text-on-forge-muted transition-colors hover:bg-forge-deep hover:text-on-forge"
        >
          <RotateCcw className="h-3.5 w-3.5" /> {t('replay')}
        </button>
      </figcaption>

      <div className="mt-8 flex min-h-[230px] flex-col gap-4" aria-live="polite">
        <div className="max-w-[88%] self-end">
          <div className="label mb-1.5 text-right text-on-forge-muted">{t('customer')}</div>
          <p className="rounded-[14px] rounded-br-[4px] bg-paper px-4 py-3 text-[16px] text-[#15171C] dark:bg-[#ECE9E2]">
            {q.slice(0, typed)}
            {!asked && <span className="caret ml-0.5" aria-hidden="true" />}
          </p>
        </div>

        <div className={`max-w-[92%] transition-[opacity,transform,filter] duration-500 ease-out ${asked ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
          <div className="label mb-1.5 flex items-center gap-3 text-on-forge-muted">
            {t('bot')}
            <span className="tnum">{(ms / 1000).toFixed(1)} s</span>
          </div>
          <div className="rounded-[14px] rounded-bl-[4px] bg-forge-deep px-4 py-3">
            {done ? (
              <>
                <p className="text-[16px]">{t('a')}</p>
                <p className="mt-3 flex items-start gap-2 rounded-[6px] bg-[#0A2925] px-3 py-2 font-mono text-[12.5px] leading-5 text-on-forge-muted dark:bg-[#0E2824]">
                  <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <span className="text-on-forge">{t('source')}</span> · “{t('quote')}”
                  </span>
                </p>
              </>
            ) : (
              <p className="flex gap-1.5 py-1.5" aria-hidden="true">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-2 w-2 animate-pulse rounded-full bg-on-forge-muted" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <BeforeAfter label={t('metric')} before="6h" after="3s" size="lg" onForge />
      </div>
    </figure>
  );
}
