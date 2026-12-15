export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.18em] font-display font-bold tracking-[-0.02em] ${className}`}>
      HeroicSoft
      <span aria-hidden="true" className="inline-block h-[0.42em] w-[0.42em] bg-spark" />
    </span>
  );
}
