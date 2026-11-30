import { useState } from 'react';
import { useLanguage } from '../../i18n/language';

// Illustrative sizes for one 2400 px piece; the logic mirrors srcset: the smallest file wide enough wins.
const variants = [
  { id: '720', width: 720, size: 96, label: 'WebP 720 px' },
  { id: '1600', width: 1600, size: 380, label: 'WebP 1600 px' },
  { id: 'original', width: 2400, size: 1850, label: { es: 'Original 2400 px', en: 'Original 2400 px' } },
];
const devices = [
  { id: 'phone', width: 390, label: { es: 'Celular', en: 'Phone' } },
  { id: 'tablet', width: 820, label: 'Tablet' },
  { id: 'laptop', width: 1440, label: 'Laptop' },
];

export default function VariantPicker() {
  const { t } = useLanguage();
  const [device, setDevice] = useState(devices[0]);
  const [density, setDensity] = useState(2);
  const slot = Math.round(device.width * (device.id === 'laptop' ? 0.45 : 0.9));
  const needed = slot * density;
  const chosen = variants.find((variant) => variant.width >= needed) ?? variants.at(-1);
  const saving = Math.round((1 - chosen.size / variants.at(-1).size) * 100);
  const max = variants.at(-1).size;

  return <div className="sol-variants">
    <div className="sol-variants-controls">
      <fieldset><legend>{t({ es: 'Pantalla', en: 'Screen' })}</legend>
        <div className="gs-segmented">{devices.map((item) => <button key={item.id} type="button" aria-pressed={device.id === item.id} onClick={() => setDevice(item)}>{t(item.label)}</button>)}</div>
      </fieldset>
      <fieldset><legend>{t({ es: 'Densidad de píxeles', en: 'Pixel density' })}</legend>
        <div className="gs-segmented">{[1, 2].map((value) => <button key={value} type="button" aria-pressed={density === value} onClick={() => setDensity(value)}>{value}x</button>)}</div>
      </fieldset>
    </div>
    <div className="sol-variants-board">
      <p className="sol-variants-need">{t({ es: `La pieza ocupa ${slot} px; con ${density}x necesita ${needed} px reales.`, en: `The piece takes ${slot} px; at ${density}x it needs ${needed} real pixels.` })}</p>
      <ul className="sol-variants-list">
        {variants.map((variant) => <li key={variant.id} className={variant === chosen ? 'is-chosen' : ''}>
          <span className="sol-variant-name">{t(variant.label)}</span>
          <span className="sol-variant-bar"><span style={{ width: `${Math.max(4, (variant.size / max) * 100)}%` }} /></span>
          <span className="sol-variant-size">{variant.size >= 1000 ? `${(variant.size / 1000).toFixed(2)} MB` : `${variant.size} KB`}</span>
        </li>)}
      </ul>
      <p className="sol-variants-result" role="status" aria-live="polite"><strong>{t({ es: 'Se descarga:', en: 'Downloaded:' })} {t(chosen.label)}</strong>{saving > 0 ? t({ es: ` · ${saving}% menos que el original`, en: ` · ${saving}% lighter than the original` }) : t({ es: ' · la pantalla necesita la calidad completa', en: ' · the screen needs full quality' })}</p>
    </div>
  </div>;
}
