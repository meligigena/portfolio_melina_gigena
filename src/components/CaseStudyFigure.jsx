import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon';
import { useLanguage } from '../i18n/language';
import { isClients } from '../site';

export default function CaseStudyFigure({ capture, className = '', priority = false, transitionName, hideCaption = false }) {
  const dialog = useRef(null);
  const imageViewport = useRef(null);
  const titleId = useId();
  const { t } = useLanguage();
  const title = t(capture.title);
  const alt = t(capture.alt);
  const caption = t(capture.caption);
  const [open, setOpen] = useState(false);
  const [fit, setFit] = useState(true);
  const sourceWidth = capture.width / (capture.pixelRatio || 1);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    if (!open || fit || capture.focusX === undefined) return;
    const viewport = imageViewport.current;
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) * capture.focusX;
  }, [open, fit, capture.focusX]);

  const expand = () => {
    setFit(true);
    dialog.current.showModal();
    setOpen(true);
  };

  return <figure className={`cs-figure ${className}`} style={{ '--capture-width': `${sourceWidth}px` }}>
    <button type="button" className="cs-figure-trigger" onClick={expand} aria-label={`${t({ es: 'Ampliar', en: 'Enlarge' })} ${title}`} aria-haspopup="dialog">
      <img src={capture.src} alt={alt} width={capture.width} height={capture.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} style={transitionName && !isClients ? { viewTransitionName: transitionName } : undefined} />
      <span className="cs-expand" aria-hidden="true"><Icon name="diagonal" /> {t({ es: 'Ampliar', en: 'Enlarge' })}</span>
    </button>
    {!hideCaption && <figcaption>{caption}</figcaption>}
    <dialog ref={dialog} className="cs-image-dialog" aria-labelledby={titleId} onClose={() => setOpen(false)} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current.close();
    }}>
      <div className="cs-dialog-heading"><h2 id={titleId}>{title}</h2><button className="cs-dialog-close" type="button" onClick={() => dialog.current.close()} autoFocus>{t({ es: 'Cerrar', en: 'Close' })} <span aria-hidden="true">×</span></button></div>
      <div className="cs-dialog-toolbar" role="group" aria-label={t({ es: 'Tamaño de la imagen', en: 'Image size' })}><button type="button" aria-pressed={fit} onClick={() => setFit(true)}>{t({ es: 'Ajustar a pantalla', en: 'Fit to screen' })}</button><button type="button" aria-pressed={!fit} onClick={() => setFit(false)}>{t({ es: 'Ver detalles', en: 'Full size' })}</button><span>{t({ es: 'Desplazá la imagen para explorarla.', en: 'Scroll the image to explore it.' })}</span></div>
      <div ref={imageViewport} className={`cs-dialog-image ${fit ? 'is-fitted' : ''}`} tabIndex="0" aria-label={t({ es: 'Imagen ampliada. Desplazá para explorar los detalles.', en: 'Enlarged image. Scroll to explore the details.' })}><img src={capture.src} alt={alt} width={capture.width} height={capture.height} /></div>
      <p>{caption}</p>
    </dialog>
  </figure>;
}
