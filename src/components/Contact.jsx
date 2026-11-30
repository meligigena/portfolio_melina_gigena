import { useEffect, useRef, useState } from 'react';
import { profile } from '../content/profile';
import useContactAnimation from '../animations/useContactAnimation';
import { useLanguage } from '../i18n/language';
import Icon from './Icon';

function WhatsAppIcon() {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8.2 19.2Z" /><path d="M9 8.5c0 3.4 3 6.5 6.5 6.5l1-1.4-2-1.1-.9.8c-1-.4-2-1.4-2.4-2.4l.8-.9-1.1-2-1.4 1Z" /></svg>;
}

export default function Contact() {
  const root = useRef(null);
  const timer = useRef(null);
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  useContactAnimation(root);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch { /* clipboard unavailable: the address stays visible */ }
  };
  const whatsappText = encodeURIComponent(t({ es: 'Hola Meli, vi tu portfolio y me gustaría hablar con vos.', en: 'Hi Meli, I saw your portfolio and would like to talk.' }));

  return <section className="contact" id="contacto" aria-labelledby="contact-title" ref={root}>
    <div className="contact-content page-width">
      <div className="contact-heading"><h2 id="contact-title">{t({ es: 'Contacto.', en: 'Contact.' })}</h2><Icon name="spark" className="contact-spark" /></div>
      <p className="contact-lead">{t({ es: '¿Buscás a alguien con ganas de aprender y de construir soluciones? Escribime, respondo rápido.', en: 'Looking for someone eager to learn and build solutions? Drop me a line, I reply quickly.' })}</p>
      <p className="contact-availability"><span className="availability-dot" aria-hidden="true" />{t(profile.availability.role)} · {t(profile.availability.hours)}</p>
      <div className="contact-channels">
        <a className="channel channel-email contact-email" href={profile.links.email} target="_blank" rel="noopener noreferrer" aria-label={t({ es: `Email: escribir a ${profile.email} en Gmail (nueva pestaña)`, en: `Email: write to ${profile.email} via Gmail (new tab)` })}><Icon name="mail" /> Email</a>
        <a className="channel channel-whatsapp" href={`${profile.links.whatsapp}?text=${whatsappText}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp</a>
        <a className="channel channel-linkedin" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a>
        <a className="channel" href={profile.links.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
      </div>
      <div className="contact-email-row">
        <span className="contact-address">{profile.email}</span>
        <button type="button" className={`copy-email ${copied ? 'is-copied' : ''}`} onClick={copy}>{copied ? t({ es: '¡Copiado!', en: 'Copied!' }) : t({ es: 'Copiar email', en: 'Copy email' })}</button>
        <span className="sr-only" role="status">{copied ? t({ es: 'Email copiado al portapapeles.', en: 'Email copied to clipboard.' }) : ''}</span>
      </div>
      <div className="contact-bottom">
        <p><Icon name="pin" />{t(profile.location)}</p>
      </div>
    </div>
    <footer className="site-footer page-width"><p>{t({ es: 'Hecho por Melina Gigena', en: 'Made by Melina Gigena' })} <span>· {new Date().getFullYear()}</span></p><a href="#inicio">{t({ es: 'Volver al inicio', en: 'Back to top' })} <Icon name="up" /></a></footer>
  </section>;
}
