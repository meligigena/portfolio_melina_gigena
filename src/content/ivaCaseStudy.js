import salesSystem from '../assets/projects/iva/sistema-ventas.jpg';
import arcaLogin from '../assets/projects/iva/arca-login.jpg';
import myInvoices from '../assets/projects/iva/mis-comprobantes.jpg';
import myWithholdings from '../assets/projects/iva/mis-retenciones.jpg';
import sircar from '../assets/projects/iva/sircar.jpg';
import purchasesSystem from '../assets/projects/iva/sistema-compras.jpg';

export const iva = {
  title: { es: 'Automatización de libros de IVA para un estudio contable', en: 'VAT ledger automation for an accounting firm' },
  shortTitle: { es: 'Libros de IVA', en: 'VAT ledgers' },
  description: { es: 'Sistema web y extensión de Chrome que automatizan la carga de los libros de IVA Ventas y Compras de un estudio contable. La extensión recorre ARCA y el sistema carga los comprobantes en el Excel de cada cliente sin tocar su formato propio.', en: 'A web system and Chrome extension that automate an accounting firm’s sales and purchases VAT ledgers. The extension walks through ARCA (Argentina’s tax agency) and the system loads every invoice into each client’s Excel ledger without breaking its own format.' },
  demoURL: 'https://estudio-contable-ten.vercel.app/demo',
  detailPath: '/proyectos/libros-iva',
  aiAgent: 'Claude Code',
  technologies: ['Python', 'FastAPI', 'openpyxl', 'JavaScript', 'Chrome Extension (MV3)', 'Vercel'],
  fullTechnologies: ['Python', 'FastAPI', 'Jinja2', 'openpyxl', 'xlrd/xlwt', 'JavaScript', 'Chrome Extension MV3', 'Vercel', 'pytest', 'Playwright'],
};

const desktop = { width: 2880, height: 1800, pixelRatio: 2 };
const shot = (src, title, alt, caption, size = desktop) => ({ src, title, alt, caption, ...size });

export const ivaCaptures = {
  sales: shot(salesSystem, { es: 'Carga del Libro de Ventas', en: 'Sales ledger upload' }, { es: 'Sistema del estudio en la demo: empresa ficticia elegida, aviso verde de que la extensión trajo Mis Comprobantes Emitidos desde ARCA y el libro listo para procesar.', en: 'The firm’s system in the demo: a fictional company selected, a green notice that the extension brought Mis Comprobantes Emitidos from ARCA, and the ledger ready to process.' }, { es: 'El sistema con los comprobantes ya traídos de ARCA por la extensión.', en: 'The system with the invoices already brought from ARCA by the extension.' }),
  purchases: shot(purchasesSystem, { es: 'Carga del Libro de Compras', en: 'Purchases ledger upload' }, { es: 'Libro de Compras en la demo con Mis Comprobantes Recibidos, Mis Retenciones y la tabla de SIRCAR cargados por la extensión.', en: 'Purchases ledger in the demo with Mis Comprobantes Recibidos, Mis Retenciones and the SIRCAR table loaded by the extension.' }, { es: 'Compras: comprobantes, percepciones de IVA y de Ingresos Brutos, todo cargado.', en: 'Purchases: invoices, VAT and gross-income tax perceptions, all loaded.' }, { width: 2880, height: 2400, pixelRatio: 2 }),
};

// The extension's route through ARCA for the purchases ledger, as it runs in the public demo.
export const extensionSteps = [
  { id: 'login', label: { es: 'Ingreso', en: 'Sign-in' }, icon: 'pin', tool: 'ARCA', title: { es: 'La persona ingresa; la extensión espera', en: 'The user signs in; the extension waits' }, description: { es: 'La clave fiscal la escribe siempre la persona. La extensión nunca la lee ni la guarda: empieza a trabajar recién cuando la sesión está abierta.', en: 'The user always types their tax password. The extension never reads or stores it: it only starts once the session is open.' }, capture: shot(arcaLogin, { es: 'Ingreso a ARCA (simulado)', en: 'ARCA sign-in (simulated)' }, { es: 'Pantalla de ingreso del ARCA simulado de la demo, con el aviso de la extensión que indica que sigue sola después del ingreso.', en: 'Sign-in screen of the demo’s simulated ARCA, with the extension’s notice saying it continues on its own after sign-in.' }, { es: 'ARCA simulado de la demo: en el real, la clave fiscal la escribe la persona.', en: 'The demo’s simulated ARCA: in the real one, the user types the tax password.' }, { width: 2880, height: 1080, pixelRatio: 2 }) },
  { id: 'invoices', label: 'Mis Comprobantes', icon: 'layers', tool: { es: 'Comprobantes', en: 'Invoices' }, title: { es: 'Elige la empresa y trae el período', en: 'Picks the company and fetches the period' }, description: { es: 'Elige la empresa en «Representar a», entra a Emitidos o Recibidos, carga las fechas del período y descarga el Excel.', en: 'It picks the company under «Representar a», opens issued or received invoices, enters the period dates and downloads the Excel file.' }, capture: shot(myInvoices, { es: 'Mis Comprobantes Recibidos (simulado)', en: 'Mis Comprobantes Recibidos (simulated)' }, { es: 'Mis Comprobantes Recibidos con el período cargado por la extensión y la tabla de comprobantes ficticios.', en: 'Mis Comprobantes Recibidos with the period entered by the extension and the table of fictional invoices.' }, { es: 'La extensión completa el período y busca. Comprobantes ficticios.', en: 'The extension fills in the period and searches. Fictional invoices.' }) },
  { id: 'withholdings', label: 'Mis Retenciones', icon: 'chart', tool: { es: 'Percepciones de IVA', en: 'VAT perceptions' }, title: { es: 'Sigue por Mis Retenciones', en: 'On to Mis Retenciones' }, description: { es: 'Para compras consulta las percepciones de IVA del mes y las exporta. Si un servicio de ARCA falla, avisa, guarda un diagnóstico y sigue con el resto.', en: 'For purchases it looks up the month’s VAT perceptions and exports them. If an ARCA service fails, it warns, saves a diagnostic and moves on.' }, capture: shot(myWithholdings, { es: 'Mis Retenciones (simulado)', en: 'Mis Retenciones (simulated)' }, { es: 'Consulta de retenciones y percepciones de IVA con agentes ficticios, mientras la extensión exporta a Excel.', en: 'VAT withholding and perception lookup with fictional agents, while the extension exports to Excel.' }, { es: 'Percepciones de IVA, exportadas por la extensión. Datos ficticios.', en: 'VAT perceptions, exported by the extension. Fictional data.' }) },
  { id: 'sircar', label: 'SIFERE · SIRCAR', icon: 'database', tool: { es: 'Ingresos Brutos', en: 'Gross-income tax' }, title: { es: 'Y termina en SIFERE', en: 'And finishes in SIFERE' }, description: { es: 'Entra a SIFERE → SIRCAR → Percepciones con la jurisdicción y el mes, toma la tabla y la envía al sistema.', en: 'It opens SIFERE → SIRCAR → Perceptions with the jurisdiction and month, takes the table and sends it to the system.' }, capture: shot(sircar, { es: 'SIFERE · SIRCAR (simulado)', en: 'SIFERE · SIRCAR (simulated)' }, { es: 'Percepciones de Ingresos Brutos en SIRCAR con el aviso de la extensión: seis percepciones enviadas al sistema.', en: 'Gross-income tax perceptions in SIRCAR with the extension’s notice: six perceptions sent to the system.' }, { es: 'Percepciones de Ingresos Brutos enviadas al sistema. Datos ficticios.', en: 'Gross-income tax perceptions sent to the system. Fictional data.' }) },
  { id: 'system', label: { es: 'Sistema', en: 'System' }, icon: 'spark', tool: { es: 'Sistema del estudio', en: 'Firm’s system' }, title: { es: 'Todo queda listo para procesar', en: 'Everything is ready to process' }, description: { es: 'Al volver al sistema, los archivos ya están cargados en su lugar. Solo falta sumar el libro del cliente y tocar Procesar.', en: 'Back in the system, every file is already in place. All that’s left is adding the client’s ledger and pressing Process.' }, capture: ivaCaptures.purchases },
];

// What the system does with the client's ledger and the files from ARCA.
export const processingFlow = [
  { id: 'receive', tool: { es: 'Archivos', en: 'Files' }, action: { es: 'Recibir', en: 'Receive' }, icon: 'download', detail: { es: 'Recibe el libro del cliente en .xlsx o .xls heredado y lo que trajo la extensión: comprobantes, percepciones de IVA y de Ingresos Brutos.', en: 'Receives the client’s ledger, as .xlsx or legacy .xls, and what the extension brought: invoices plus VAT and gross-income tax perceptions.' } },
  { id: 'structure', tool: { es: 'Estructura', en: 'Structure' }, action: { es: 'Detectar', en: 'Detect' }, icon: 'layers', detail: { es: 'Detecta solo los encabezados, columnas, bloques y subtotales de cada libro. Si falta la hoja del mes, la crea copiando la anterior.', en: 'Detects each ledger’s headers, columns, blocks and subtotals on its own. If the month’s sheet is missing, it creates it from the previous one.' } },
  { id: 'rules', tool: { es: 'Reglas contables', en: 'Accounting rules' }, action: { es: 'Aplicar', en: 'Apply' }, icon: 'code', detail: { es: 'Notas de crédito en negativo, moneda extranjera al tipo de cambio, facturas B fuera de compras y duplicados detectados en todo el libro. Cada percepción se asocia a su comprobante por CUIT y número; las de los bancos, por la suma de sus importes.', en: 'Credit notes as negatives, foreign currency at the exchange rate, B invoices excluded from purchases and duplicates detected across the whole ledger. Each perception is matched to its invoice by tax ID and number; bank perceptions, by the sum of their amounts.' } },
  { id: 'checks', tool: { es: 'Controles', en: 'Checks' }, action: { es: 'Revisar', en: 'Check' }, icon: 'branch', detail: { es: 'Verifica que el libro y los archivos sean de la empresa elegida, pinta en amarillo las filas para revisar y pregunta cómo cargar los tipos de comprobante que todavía no conoce.', en: 'Verifies that the ledger and files belong to the selected company, highlights rows to review in yellow and asks how to record invoice types it doesn’t know yet.' } },
  { id: 'ledger', tool: { es: 'Libro actualizado', en: 'Updated ledger' }, action: { es: 'Devolver', en: 'Return' }, icon: 'chart', detail: { es: 'Si un bloque se llena, inserta filas y amplía las fórmulas sin romperlas. Devuelve un archivo que Excel abre sin pedir «reparar», y no guarda nada.', en: 'When a block fills up, it inserts rows and extends the formulas without breaking them. It returns a file Excel opens without asking to “repair” it, and stores nothing.' } },
];

export const ivaFeatures = [
  { icon: 'layers', title: { es: 'Cada libro, con su formato', en: 'Every ledger keeps its format' }, text: { es: 'Columnas, bloques, subtotales y fórmulas distintas en cada cliente: el sistema las detecta y respeta en lugar de imponer una plantilla.', en: 'Different columns, blocks, subtotals and formulas for each client: the system detects and respects them instead of imposing a template.' } },
  { icon: 'code', title: { es: 'Reglas contables', en: 'Accounting rules' }, text: { es: 'Notas de crédito, moneda extranjera, facturas B, duplicados y percepciones asociadas a su comprobante.', en: 'Credit notes, foreign currency, B invoices, duplicates and perceptions matched to their invoice.' } },
  { icon: 'branch', title: { es: 'Controles a la vista', en: 'Visible checks' }, text: { es: 'Valida la empresa de cada archivo y marca en amarillo lo que conviene revisar antes de cerrar el mes.', en: 'Validates the company behind every file and highlights in yellow what should be reviewed before closing the month.' } },
  { icon: 'database', title: { es: 'Sin guardar datos', en: 'No data stored' }, text: { es: 'No tiene base de datos ni guarda archivos: todo se procesa en el momento y se devuelve. La extensión nunca toca la clave fiscal.', en: 'No database and no stored files: everything is processed on the spot and returned. The extension never touches the tax password.' } },
];

// One month of sales and purchases ledgers for 9 companies. Totals and size groups only: never name the companies.
export const ivaMetrics = {
  reduction: 97,
  comparison: [
    { label: { es: 'A mano', en: 'By hand' }, value: { es: '26 h', en: '26 h' }, hours: 26 },
    { label: { es: 'Con el sistema', en: 'With the system' }, value: { es: '47 min', en: '47 min' }, hours: 47 / 60, highlight: true },
  ],
  stages: [
    { label: { es: 'Compras', en: 'Purchases' }, value: { es: '10,6 h', en: '10.6 h' }, hours: 10.6 },
    { label: { es: 'Ventas', en: 'Sales' }, value: { es: '6,2 h', en: '6.2 h' }, hours: 6.2 },
    { label: { es: 'Volver a controlar', en: 'Double-checking' }, value: { es: '5,5 h', en: '5.5 h' }, hours: 5.5 },
    { label: { es: 'Conciliar los adicionales', en: 'Reconciling additional files' }, value: { es: '3,6 h', en: '3.6 h' }, hours: 3.6 },
  ],
  savings: [
    { label: { es: 'Ahorro por año', en: 'Saved per year' }, value: { es: '300 h', en: '300 h' }, text: { es: 'Unas 38 jornadas de trabajo de 8 horas.', en: 'About 38 eight-hour workdays.' } },
    { label: { es: 'Datos copiados a mano', en: 'Values copied by hand' }, before: { es: '14.500', en: '14,500' }, value: '0', text: { es: 'Por mes. El sistema los carga en cada libro.', en: 'Per month. The system loads them into each ledger.' } },
    { label: { es: 'Archivos para bajar y abrir', en: 'Files to download and open' }, before: '72', value: '3', text: { es: 'Por mes. Solo quedan los adicionales de tres empresas.', en: 'Per month. Only three companies’ additional files remain.' } },
    { label: { es: 'Errores esperados', en: 'Expected errors' }, before: '22', value: { es: 'casi 0', en: 'near 0' }, text: { es: 'Por mes. Lo que no cierra aparece como aviso.', en: 'Per month. Anything that doesn’t add up shows as a warning.' } },
  ],
  sizes: [
    { name: { es: 'Las 4 con más comprobantes', en: 'The 4 with the most invoices' }, manual: { es: '2,4 a 7,4 h', en: '2.4 to 7.4 h' }, system: { es: '5 a 5,5 min', en: '5 to 5.5 min' }, reduction: { es: '96,5 a 98,8 %', en: '96.5 to 98.8%' } },
    { name: { es: 'Las 5 más chicas', en: 'The 5 smallest' }, manual: { es: '1,5 a 1,6 h', en: '1.5 to 1.6 h' }, system: '5 min', reduction: { es: '94 a 95 %', en: '94 to 95%' } },
  ],
};
