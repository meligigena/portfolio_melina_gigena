import { useEffect, useRef, useState } from 'react';
import { certificates } from '../content/certificates';
import useCertificateReveal from '../animations/useCertificateReveal';
import { useLanguage } from '../i18n/language';
import Icon from './Icon';

export default function Certificates() {
  const root = useRef(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const { t } = useLanguage();
  const [current, setCurrent] = useState(null);
  useCertificateReveal(root);

  useEffect(() => {
    if (current === null) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [current]);

  if (!certificates.length) return null;
  const open = (index, event) => {
    trigger.current = event.currentTarget;
    setCurrent(index);
    dialog.current.showModal();
  };
  const step = (delta) => setCurrent((index) => (index + delta + certificates.length) % certificates.length);
  const certificate = current === null ? null : certificates[current];

  return <section className="certificates page-width" id="certificados" ref={root} aria-labelledby="certificates-title">
    <div className="section-heading"><div><p className="section-kicker">{t({ es: 'Formación que acompaña', en: 'Supporting education' })}</p><h2 id="certificates-title">{t({ es: 'Aprender para construir.', en: 'Learning to build.' })}</h2></div></div>
    <div className="certificate-grid">
      {certificates.map((item, index) => <article className="certificate-card" key={item.id}>
        <button type="button" className="certificate-preview" onClick={(event) => open(index, event)} aria-haspopup="dialog" aria-label={t({ es: `Ver ${t(item.title)}`, en: `View ${t(item.title)}` })}><img src={item.preview} alt={t({ es: `Primera página: ${t(item.title)}`, en: `First page: ${t(item.title)}` })} width={item.previewWidth} height={item.previewHeight} loading="lazy" /><span>{t({ es: 'Ver', en: 'View' })} <Icon name="diagonal" /></span></button>
        <div className="certificate-copy"><p className="certificate-kind">{t(item.kind)}</p><h3>{t(item.title)}</h3><p className="certificate-issuer">{t(item.issuer)}</p><p className="certificate-date">{t(item.date)}</p>
          <a className="certificate-download" href={item.file} download={item.filename} aria-label={t({ es: `Descargar ${t(item.title)}`, en: `Download ${t(item.title)}` })}>{t({ es: 'Descargar PDF', en: 'Download PDF' })} <Icon name="download" /></a>
        </div>
      </article>)}
    </div>
    <dialog ref={dialog} className="certificate-dialog" aria-labelledby="certificate-dialog-title" onClose={() => { setCurrent(null); trigger.current?.focus(); }} onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}
      onKeyDown={(event) => { if (event.key === 'ArrowRight') step(1); if (event.key === 'ArrowLeft') step(-1); }}>
      {certificate && <>
        <div className="certificate-dialog-heading">
          <div><p className="certificate-kind">{t(certificate.kind)} · {current + 1}/{certificates.length}</p><h3 id="certificate-dialog-title">{t(certificate.title)}</h3><p className="certificate-issuer">{t(certificate.issuer)} · {t(certificate.date)}</p></div>
          <button type="button" className="certificate-close" onClick={() => dialog.current.close()} autoFocus>{t({ es: 'Cerrar', en: 'Close' })} <span aria-hidden="true">×</span></button>
        </div>
        <div className="certificate-stage">
          <button type="button" className="round-control certificate-nav previous-control" onClick={() => step(-1)} aria-label={t({ es: 'Certificado anterior', en: 'Previous certificate' })}><Icon name="arrow" /></button>
          <img key={certificate.id} src={certificate.preview} alt={t({ es: `Primera página: ${t(certificate.title)}`, en: `First page: ${t(certificate.title)}` })} width={certificate.previewWidth} height={certificate.previewHeight} />
          <button type="button" className="round-control certificate-nav" onClick={() => step(1)} aria-label={t({ es: 'Certificado siguiente', en: 'Next certificate' })}><Icon name="arrow" /></button>
        </div>
        <div className="certificate-dialog-actions">
          <a className="button button-dark" href={certificate.file} target="_blank" rel="noopener noreferrer">{t({ es: 'Abrir PDF', en: 'Open PDF' })} <Icon name="diagonal" /></a>
          <a className="text-link" href={certificate.file} download={certificate.filename}>{t({ es: 'Descargar', en: 'Download' })} <Icon name="download" /></a>
        </div>
      </>}
    </dialog>
  </section>;
}
