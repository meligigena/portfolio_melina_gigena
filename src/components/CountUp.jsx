import { useEffect, useRef, useState } from 'react';
import { gsap } from '../animations/gsap';
import { useLanguage } from '../i18n/language';

// Shows the final value; the first time it scrolls into view it counts up from zero. React owns the text.
export default function CountUp({ value, decimals = 1, className = '' }) {
  const { language } = useLanguage();
  const element = useRef(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const counter = { value: 0 };
    let tween;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      tween = gsap.to(counter, { value, duration: 1.3, ease: 'power2.out', onUpdate: () => setCurrent(counter.value), onComplete: () => setCurrent(value) });
    });
    observer.observe(element.current);
    return () => { observer.disconnect(); tween?.kill(); };
  }, [value]);

  const text = current.toLocaleString(language === 'en' ? 'en-US' : 'es-AR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span ref={element} className={className}>{text}</span>;
}
