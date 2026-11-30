import { useRef } from 'react';
import { about, skillAreas } from '../content/profile';
import useProfileReveal from '../animations/useProfileReveal';
import { useLanguage } from '../i18n/language';
import Icon from './Icon';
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
    <div className="skills" role="region" aria-label={t({ es: 'Habilidades', en: 'Skills' })}>
      {skillAreas.map((area, index) => <details className="skill-area" key={area.id} open={index === 0}>
        <summary><Icon name={area.icon} /><span><strong>{t(area.title)}</strong><span className="skill-preview">{t(area.preview)}</span></span><span className="details-toggle" aria-hidden="true" /></summary>
        <ul className="skill-tags">{area.skills.map((skill) => <li key={t(skill)}>{t(skill)}</li>)}</ul>
      </details>)}
    </div>
    <Journey />
  </section>;
}
