import { useRef } from 'react';
import useSpecialtyRotation from '../animations/useSpecialtyRotation';
import { profile } from '../content/profile';
import { useLanguage } from '../i18n/language';

export default function SpecialtyRotation() {
  const root = useRef(null);
  const { t, language } = useLanguage();
  const specialties = profile.specialties.map(t);
  useSpecialtyRotation(root, language);
  const summary = `${specialties.slice(0, -1).join(', ')} ${language === 'en' ? 'and' : 'y'} ${specialties.at(-1)}.`;
  return <div className="intro-role" ref={root}>
    <span className="sr-only">{summary}</span>
    <span className="specialty-stack" aria-hidden="true">
      {specialties.map((specialty) => <span className="specialty-text" key={specialty}>{specialty}</span>)}
    </span>
  </div>;
}
