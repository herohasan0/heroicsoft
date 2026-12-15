import { useLocation, useNavigate } from 'react-router-dom';
import { getLocale, setLocale, type Locale } from '@/i18n';
import { useTranslations } from '@/i18n';

export default function LanguageSwitcher() {
  const t = useTranslations('nav');
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const other: Locale = getLocale() === 'en' ? 'tr' : 'en';

  const swap = () => {
    setLocale(other);
    navigate(pathname.replace(/^\/(en|tr)(?=\/|$)/, `/${other}`) + hash);
  };

  return (
    <button
      type="button"
      onClick={swap}
      lang={other}
      aria-label={t('otherLangName')}
      className="label rounded-[4px] px-2 py-1.5 text-ink-muted transition-colors hover:bg-raised hover:text-ink"
    >
      {t('otherLang')}
    </button>
  );
}
