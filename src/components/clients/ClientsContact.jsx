import { Fragment, useRef } from 'react';
import useClientsContact from '../../animations/useClientsContact';
import { whatsappMessage } from '../../content/clients';
import { profile } from '../../content/profile';
import { useLanguage } from '../../i18n/language';
import Icon from '../Icon';
import WhatsAppIcon from '../WhatsAppIcon';

export default function ClientsContact() {
  const root = useRef(null);
  const { t } = useLanguage();
  useClientsContact(root);
  const title = t({ es: '¿Tenés un proyecto en mente?', en: 'Have a project in mind?' });

  return <section className="cl-contact" id="contacto" aria-labelledby="clients-contact-title" ref={root}>
    <div className="cl-contact-main page-width">
      <h2 id="clients-contact-title" aria-label={title}>{title.split(' ').map((word, index) => <Fragment key={index}><span className="cl-contact-word" aria-hidden="true"><span>{word}</span></span>{' '}</Fragment>)}</h2>
      <div className="cl-contact-actions">
        <p>{t({ es: 'Contame qué necesitás y vemos cómo hacerlo.', en: 'Tell me what you need and we’ll work out how to build it.' })}</p>
        <a className="button cl-whatsapp" href={`${profile.links.whatsapp}?text=${encodeURIComponent(t(whatsappMessage))}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> {t({ es: 'Escribime por WhatsApp', en: 'Message me on WhatsApp' })}</a>
        <ul className="cl-contact-links">
          <li><a href={profile.links.email} target="_blank" rel="noopener noreferrer" aria-label={t({ es: `Email: escribir a ${profile.email} en Gmail (nueva pestaña)`, en: `Email: write to ${profile.email} via Gmail (new tab)` })}><Icon name="mail" /> Email</a></li>
          <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a></li>
          <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a></li>
        </ul>
      </div>
    </div>
    <footer className="site-footer page-width"><p>{t({ es: 'Hecho por Melina Gigena', en: 'Made by Melina Gigena' })} · {new Date().getFullYear()}</p><a href="#inicio">{t({ es: 'Volver al inicio', en: 'Back to top' })} <Icon name="up" /></a></footer>
  </section>;
}
