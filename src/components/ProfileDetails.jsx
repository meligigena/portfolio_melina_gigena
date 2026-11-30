import { useRef } from 'react';
import { about } from '../content/profile';
import useProfileReveal from '../animations/useProfileReveal';
import { useLanguage } from '../i18n/language';
import Icon from './Icon';
import SkillExplorer from './SkillExplorer';
import Journey from './Journey';

export default function ProfileDetails() {
  const root = useRef(null);
  const { t } = useLanguage();
  useProfileReveal(root);
  return <section className="profile page-width" id="sobre-mi" aria-labelledby="profile-title" ref={root}>
    <div className="profile-intro">
      <p className="section-kicker">{t(about.kicker)}</p>
      <h2 id="profile-title">{t(about.title)}</h2>
      <p className="profile-description">{t(about.description)}</p>
      <ul className="strengths" aria-label={t({ es: 'Fortalezas', en: 'Strengths' })}>
        {about.strengths.map((strength) => <li key={strength.es}>{t(strength)}</li>)}
      </ul>
      <div className="current-study"><Icon name="chart" /><div><strong>{t(about.learning.title)}</strong><p>{about.learning.course} <span className="small-tag">{t(about.learning.tag)}</span></p></div></div>
    </div>
    <SkillExplorer />
    <Journey />
  </section>;
}
