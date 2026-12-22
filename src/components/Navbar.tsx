import { useEffect, useState } from 'react';
import { NavLink, useLocation, useParams } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslations } from '@/i18n';
import { Link } from '@/components/Link';
import { Wordmark } from '@/components/Wordmark';
import { ThemeToggle } from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { container, LINKS } from '@/components/site';

const items = [
  { key: 'work', href: '/work' },
  { key: 'apps', href: '/apps' },
  { key: 'learn', href: '/learn' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
];

export default function Navbar() {
  const t = useTranslations('nav');
  const { locale = 'en' } = useParams();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[15px] font-medium transition-colors ${isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'}` +
    (isActive ? " after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-spark after:content-['']" : '');

  return (
    <header
      className={`no-print sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-paper/90 shadow-[0_1px_0_var(--line)] backdrop-blur-md' : 'bg-paper'
      }`}
    >
      <nav className={`${container} flex h-16 items-center justify-between md:h-[72px]`} aria-label="Main">
        <Link href="/" className="text-[22px] text-ink" aria-label="HeroicSoft home">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {items.map((i) => (
            <NavLink key={i.key} to={`/${locale}${i.href}`} className={linkCls}>
              {t(i.key)}
            </NavLink>
          ))}
          <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" className="py-2 text-[15px] font-medium text-ink-muted transition-colors hover:text-ink">
            {t('videos')}
          </a>
          <span className="flex items-center gap-1 pl-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </span>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('close') : t('menu')}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-raised"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="lg:hidden">
          <div className={`${container} flex flex-col pb-6`}>
            {items.map((i) => (
              <NavLink
                key={i.key}
                to={`/${locale}${i.href}`}
                className={({ isActive }) => `py-3 font-display text-[28px] font-semibold ${isActive ? 'text-ink' : 'text-ink-muted'}`}
              >
                {t(i.key)}
              </NavLink>
            ))}
            <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" className="py-3 font-display text-[28px] font-semibold text-ink-muted">
              {t('videos')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
