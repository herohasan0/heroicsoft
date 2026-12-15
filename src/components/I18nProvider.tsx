import { createContext, useContext, ReactNode } from 'react';
import { setLocale, type Locale } from '@/i18n';

const I18nContext = createContext<{ locale: Locale }>({ locale: 'en' });

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  // Set before children render so useTranslations reads the URL's locale on the first paint
  setLocale(locale);

  return (
    <I18nContext.Provider value={{ locale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18nContext() {
  return useContext(I18nContext);
}

