import { ivaMetrics } from '../content/ivaCaseStudy';
import { useLanguage } from '../i18n/language';
import CountUp from './CountUp';

// Bars are decorative: every value is also written next to its label.
function Bars({ rows, max }) {
  const { t } = useLanguage();
  return <dl className="iva-bars">{rows.map((row) => <div key={row.label.es} className={row.highlight ? 'is-highlight' : undefined}>
    <dt>{t(row.label)}</dt><dd>{t(row.value)}</dd><span className="iva-bar" aria-hidden="true"><span style={{ width: `${(row.hours / max) * 100}%` }} /></span>
  </div>)}</dl>;
}

export default function IvaMetrics() {
  const { t } = useLanguage();
  const { reduction, comparison, stages, savings, sizes } = ivaMetrics;
  return <section className="cs-section page-width" id="tiempo" aria-labelledby="time-title">
    <div className="cs-section-intro"><h2 id="time-title">{t({ es: 'De 26 horas', en: 'From 26 hours' })}<br />{t({ es: 'a 47 minutos.', en: 'to 47 minutes.' })}</h2><p>{t({ es: 'Es lo que lleva preparar los libros de IVA Ventas y Compras de 9 empresas durante un mes. En promedio, cada empresa pasó de 2,9 horas a 5 minutos.', en: 'That’s what it takes to prepare one month of sales and purchases VAT ledgers for 9 companies. On average, each company went from 2.9 hours to 5 minutes.' })}</p></div>
    <div className="iva-time-grid">
      <article className="iva-panel is-pink" data-case-reveal>
        <h3>{t({ es: 'Tiempo por mes', en: 'Time per month' })}</h3>
        <p className="iva-reduction"><strong><CountUp value={reduction} decimals={0} />{t({ es: ' %', en: '%' })}</strong> <span>{t({ es: 'menos tiempo: 33 veces más rápido', en: 'less time: 33 times faster' })}</span></p>
        <Bars rows={comparison} max={26} />
      </article>
      <article className="iva-panel" data-case-reveal>
        <h3>{t({ es: 'En qué se iban las horas a mano', en: 'Where the manual hours went' })}</h3>
        <Bars rows={stages} max={stages[0].hours} />
      </article>
    </div>
    <ul className="iva-savings">{savings.map((item) => <li key={item.label.es} data-case-reveal><h3>{t(item.label)}</h3><p className="iva-saving-value">{item.before && <><span><span className="sr-only">{t({ es: 'Antes: ', en: 'Before: ' })}</span>{t(item.before)}</span> <span aria-hidden="true">→</span> <span className="sr-only">{t({ es: 'Ahora: ', en: 'Now: ' })}</span></>}<strong>{t(item.value)}</strong></p><p>{t(item.text)}</p></li>)}</ul>
    <div className="iva-sizes" data-case-reveal>
      <table>
        <caption>{t({ es: 'Por tamaño de empresa, en un mes', en: 'By company size, in one month' })}</caption>
        <thead><tr><th scope="col">{t({ es: 'Empresas', en: 'Companies' })}</th><th scope="col">{t({ es: 'A mano', en: 'By hand' })}</th><th scope="col">{t({ es: 'Con el sistema', en: 'With the system' })}</th><th scope="col">{t({ es: 'Reducción', en: 'Reduction' })}</th></tr></thead>
        <tbody>{sizes.map((row) => <tr key={row.name.es}><th scope="row">{t(row.name)}</th><td>{t(row.manual)}</td><td>{t(row.system)}</td><td>{t(row.reduction)}</td></tr>)}</tbody>
      </table>
      <p>{t({ es: 'Las empresas con más comprobantes son las que más ganan. Las chicas también ahorran más del 94 %, porque a mano había que descargar y revisar todo aunque tuvieran poco movimiento.', en: 'Companies with more invoices gain the most. Small ones also save more than 94%, because by hand everything had to be downloaded and checked even when there was little activity.' })}</p>
    </div>
    <p className="iva-metrics-note">{t({ es: 'Valores aproximados. La cantidad de comprobantes sale de los libros de un mes real; los tiempos y errores del trabajo a mano son estimaciones.', en: 'Approximate figures. Invoice counts come from one real month of ledgers; manual times and errors are estimates.' })}</p>
  </section>;
}
