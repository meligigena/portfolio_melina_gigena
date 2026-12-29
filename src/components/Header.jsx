import { useEffect, useRef, useState } from 'react';
import { certificates } from '../content/certificates';
import { useLanguage } from '../i18n/language';
import { isClients } from '../site';
import { useArrivalSection, useSmoothAnchors } from '../smoothScroll';
import Icon from './Icon';
import ProjectsMenu from './ProjectsMenu';

const sections = [
  { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' }, clients: true },
  { id: 'certificados', label: { es: 'Certificados', en: 'Certificates' }, optional: true },
];

function LanguageSwitch({ className = '' }) {
  const { language, setLanguage, t } = useLanguage();
  return <div className={`language-switch ${className}`} role="group" aria-label={t({ es: 'Idioma', en: 'Language' })}>
    {['es', 'en'].map((code) => <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)}>{code.toUpperCase()}</button>)}
  </div>;
}

export default function Header({ anchorBase = '' }) {
  const { t } = useLanguage();
  const header = useRef(null);
  const progress = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  useSmoothAnchors();
  useArrivalSection(!anchorBase);
  const items = sections.filter((section) => (isClients ? section.clients : !section.optional || certificates.length > 0));
  const sectionIds = items.map((item) => item.id).join(' ');

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (anchorBase) return undefined;
    const targets = [...sectionIds.split(' '), 'contacto'].map((id) => document.getElementById(id)).filter(Boolean);
    if (!targets.length) return undefined;
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
      const current = targets.filter((target) => visible.get(target.id)).at(-1);
      setActive(current ? current.id : '');
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [anchorBase, sectionIds]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    const onClick = (event) => { if (!header.current?.contains(event.target)) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const link = (item) => <a key={item.id} href={`${anchorBase}#${item.id}`} aria-current={active === item.id ? 'location' : undefined} className={item.id === 'certificados' ? 'certificates-nav' : undefined} onClick={close}>{t(item.label)}</a>;

  return <header ref={header} className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
    <a className="wordmark" href={`${anchorBase}#inicio`} aria-label={t({ es: 'Melina Gigena, inicio', en: 'Melina Gigena, home' })}>meli<span>.</span></a>
    <nav aria-label={t({ es: 'Navegación principal', en: 'Main navigation' })}>
      <div className="nav-links" id="site-menu">{items.map((item) => (isClients && item.id === 'proyectos' ? <ProjectsMenu key={item.id} anchorBase={anchorBase} label={t(item.label)} active={active === item.id} onNavigate={close} /> : link(item)))}<LanguageSwitch className="menu-language" /></div>
      <LanguageSwitch className="header-language" />
      <a className="nav-contact" href={`${anchorBase}#contacto`} aria-current={active === 'contacto' ? 'location' : undefined} onClick={close}>{t({ es: 'Contactame', en: 'Contact me' })} <Icon name="diagonal" /></a>
      <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="site-menu" aria-label={menuOpen ? t({ es: 'Cerrar menú', en: 'Close menu' }) : t({ es: 'Abrir menú', en: 'Open menu' })} onClick={() => setMenuOpen((open) => !open)}><span aria-hidden="true" /></button>
    </nav>
    <span className="scroll-progress" ref={progress} aria-hidden="true" />
  </header>;
}
