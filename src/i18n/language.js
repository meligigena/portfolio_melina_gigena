import { createContext, useContext } from 'react';

export const LanguageContext = createContext(null);

// A localized value is either a plain value (same in every language) or { es, en }.
export function pick(language, value) {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'es' in value) return value[language] ?? value.es;
  return value;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context) return context;
  return { language: 'es', setLanguage: () => {}, t: (value) => pick('es', value) };
}
