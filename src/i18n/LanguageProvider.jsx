import { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageContext, pick } from './language';

const STORAGE_KEY = 'portfolio-language';

function initialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch { /* storage unavailable */ }
  return 'es';
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem(STORAGE_KEY, language); } catch { /* storage unavailable */ }
  }, [language]);

  const t = useCallback((value) => pick(language, value), [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
