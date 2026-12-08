import { useMemo } from 'react';
import { useLanguage } from '../../i18n/language';

// Numbers and month names written the way the current language does.
export default function useReportFormat() {
  const { language } = useLanguage();
  const locale = language === 'en' ? 'en-US' : 'es-AR';
  return useMemo(() => {
    const integer = new Intl.NumberFormat(locale);
    const decimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const month = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
    return {
      locale,
      months: Array.from({ length: 12 }, (_, index) => month.format(new Date(Date.UTC(2020, index, 1)))),
      number: (value) => integer.format(value),
      decimal: (value) => decimal.format(value),
      percent: (share) => `${decimal.format(share * 100)}%`,
    };
  }, [locale]);
}
