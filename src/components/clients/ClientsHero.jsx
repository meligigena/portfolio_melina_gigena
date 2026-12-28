import { useCallback, useRef, useState } from 'react';
import useClientsHero from '../../animations/useClientsHero';
import { clientsHero } from '../../content/clients';
import { profile } from '../../content/profile';
import { useLanguage } from '../../i18n/language';
import HeroCharacter from '../HeroCharacter';
import Icon from '../Icon';
import DevBackdrop from './DevBackdrop';

export default function ClientsHero() {
  const root = useRef(null);
  const { t } = useLanguage();
  useClientsHero(root);
  // The hint comes in while the character turns by itself, and leaves once someone has moved it.
  const [hint, setHint] = useState('waiting');
  const showHint = useCallback(() => setHint((state) => (state === 'waiting' ? 'shown' : state)), []);
  const hideHint = useCallback(() => setHint('used'), []);

  return <section className="cl-hero" id="inicio" aria-labelledby="clients-title" ref={root}>
    <div className="cl-hero-grid page-width">
      <div className="cl-hero-copy">
        <p className="cl-name">{clientsHero.name}<Icon name="asterisk" /></p>
        <h1 id="clients-title">{t(clientsHero.title)}<span>.</span></h1>
        <p className="cl-hero-description">{t(clientsHero.description)}</p>
        <div className="cl-hero-actions">
          <a className="button button-dark" href="#proyectos">{t({ es: 'Ver proyectos', en: 'See projects' })} <Icon name="down" /></a>
          <a className="button cl-button-light" href="#contacto">{t({ es: 'Escribime', en: 'Get in touch' })}</a>
        </div>
      </div>
      <div className="cl-stage">
        <p className="cl-hint" data-state={hint}>
          <span className="cl-hint-mouse"><Icon name="pointer" />{t({ es: 'Pasá el cursor', en: 'Move your cursor' })}</span>
          <span className="cl-hint-touch"><Icon name="hand" />{t({ es: 'Deslizá el dedo', en: 'Slide your finger' })}</span>
        </p>
        <DevBackdrop />
        <figure className="portrait-frame">
          <HeroCharacter onDemo={showHint} onUse={hideHint} />
          <figcaption><Icon name="pin" /> {t(profile.location)}</figcaption>
        </figure>
      </div>
    </div>
  </section>;
}
