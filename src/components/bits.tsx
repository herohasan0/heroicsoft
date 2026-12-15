import { useTranslations } from '@/i18n';

export type Status = 'live' | 'building' | 'planned';

export function StatusTag({ status, onForge = false }: { status: Status; onForge?: boolean }) {
  const t = useTranslations('common');
  const dot = { live: 'bg-spark', building: onForge ? 'bg-on-forge' : 'bg-forge', planned: 'border border-current bg-transparent' }[status];
  return (
    <span className={`label inline-flex items-center gap-2 ${onForge ? 'text-on-forge-muted' : 'text-ink-muted'}`}>
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dot} ${status === 'building' ? 'animate-pulse' : ''}`} />
      {t(`status.${status}`)}
    </span>
  );
}

/** Brand signature: mono label, old value muted, arrow, new value highlighted. */
export function BeforeAfter({ label, before, after, size = 'md', onForge = false }: { label: string; before: string; after: string; size?: 'md' | 'lg'; onForge?: boolean }) {
  const big = size === 'lg' ? 'text-[44px] sm:text-[56px]' : 'text-[22px]';
  const unknown = after === '?';
  return (
    <span className="inline-flex flex-col gap-1">
      <span className={`label ${onForge ? 'text-on-forge-muted' : 'text-ink-muted'}`}>{label}</span>
      <span className={`flex items-baseline gap-3 font-mono font-semibold leading-none tnum ${big}`}>
        <span className={onForge ? 'text-on-forge-muted' : 'text-ink-muted'}>{before}</span>
        <span aria-hidden="true" className={onForge ? 'text-on-forge-muted' : 'text-ink-muted'}>→</span>
        <span className={unknown ? (onForge ? 'text-on-forge-muted' : 'text-ink-muted') : onForge ? 'text-spark' : 'text-spark-text'}>{after}</span>
      </span>
    </span>
  );
}

export function Avatar({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="HeroicSoft">
      <circle cx="16" cy="16" r="16" fill="#13463F" />
      <path d="M9 8.5h3.2v5.6h6.4V8.5h3.2v15h-3.2v-6.4h-6.4v6.4H9z" fill="#F5F3EE" />
      <rect x="22.6" y="20.3" width="3.2" height="3.2" fill="#E4570F" />
    </svg>
  );
}
