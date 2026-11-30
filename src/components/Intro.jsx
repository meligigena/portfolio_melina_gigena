import { useRef } from 'react';
import portrait from '../assets/melina.webp';
import { profile } from '../content/profile';
import useIntroAnimation from '../animations/useIntroAnimation';
import { useLanguage } from '../i18n/language';
import Icon from './Icon';
import SpecialtyRotation from './SpecialtyRotation';
import CountUp from './CountUp';

export default function Intro() {
  const root = useRef(null);
  const { t } = useLanguage();
  useIntroAnimation(root);
  const { availability } = profile;

  return <section className="intro page-width" id="inicio" aria-labelledby="intro-title" ref={root}>
    <div className="intro-copy">
      <p className="availability-badge"><span className="availability-dot" aria-hidden="true" /><strong>{t(availability.status)}</strong><span className="availability-detail">{t(availability.role)} · {t(availability.hours)}</span></p>
      <p className="intro-greeting">{t(profile.greeting)}<span aria-hidden="true"><Icon name="asterisk" /></span></p>
      <h1 id="intro-title">Melina<br />Gigena<span className="name-dot">.</span></h1>
      <SpecialtyRotation />
      <p className="intro-description">{t(profile.introduction)}</p>
      <div className="intro-actions">
        <a className="button button-dark" href="#proyectos">{t({ es: 'Ver proyectos', en: 'See projects' })} <Icon name="down" /></a>
        <a className="text-link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="diagonal" /></a>
        <a className="text-link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="diagonal" /></a>
      </div>
    </div>
    <div className="portrait-composition">
      <div className="portrait-orbit" aria-hidden="true" />
      <span className="portrait-spark" aria-hidden="true"><Icon name="asterisk" /></span>
      <figure className="portrait-frame">
        <img src={portrait} alt="Melina Gigena" width="800" height="1067" fetchPriority="high" />
        <figcaption><Icon name="pin" /> {t(profile.location)}</figcaption>
      </figure>
      <div className="portrait-note"><Icon name="code" /><span>{t(profile.portraitNote)[0]} <br />{t(profile.portraitNote)[1]}</span></div>
    </div>
    <dl className="academic-strip">
      {profile.academic.map((item, index) => <div key={index}>
        <dt>{t(item.label)}</dt>
        <dd>{item.count ? <CountUp className="academic-value" value={item.count} /> : <span className="academic-value">{t(item.value)}</span>} <span>· {t(item.detail)}</span></dd>
      </div>)}
    </dl>
  </section>;
}
