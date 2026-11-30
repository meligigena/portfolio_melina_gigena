import siteHome from '../assets/projects/glowside/site-home.jpg';
import siteTreatments from '../assets/projects/glowside/site-treatments.jpg';
import siteTreatmentDetail from '../assets/projects/glowside/site-treatment-detail.jpg';
import bookStep1 from '../assets/projects/glowside/book-step1.jpg';
import bookZones from '../assets/projects/glowside/book-zones.jpg';
import bookStep2 from '../assets/projects/glowside/book-step2.jpg';
import bookStep3 from '../assets/projects/glowside/book-step3.jpg';
import bookStep4 from '../assets/projects/glowside/book-step4.jpg';
import bookConfirmation from '../assets/projects/glowside/book-confirmation.jpg';
import adminHome from '../assets/projects/glowside/admin-home.jpg';
import adminAgenda from '../assets/projects/glowside/admin-agenda.jpg';
import adminDetail from '../assets/projects/glowside/admin-detail.jpg';
import adminTurnos from '../assets/projects/glowside/admin-turnos.jpg';
import adminHorarios from '../assets/projects/glowside/admin-horarios.jpg';
import adminTratamientos from '../assets/projects/glowside/admin-tratamientos.jpg';
import adminContenido from '../assets/projects/glowside/admin-contenido.jpg';
import adminPedidos from '../assets/projects/glowside/admin-pedidos.jpg';
import mobileHome from '../assets/projects/glowside/m-home.jpg';
import mobileBooking from '../assets/projects/glowside/m-book-step2.jpg';
import mobileAgenda from '../assets/projects/glowside/m-admin-agenda.jpg';

export const glowside = {
  title: 'Glowside — Turnos online y panel para una clínica estética',
  shortTitle: 'Glowside',
  description: 'MVP para una clínica de medicina estética: sitio para pacientes, reserva de turnos online, pedidos de productos y un panel de administración para gestionar la agenda y el contenido.',
  demoURL: 'https://glowside-demo.vercel.app',
  adminURL: 'https://glowside-demo.vercel.app/admin',
  detailPath: '/proyectos/glowside',
  credentials: { email: 'doctora@glowside.demo', password: 'glowside-demo' },
  technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FullCalendar', 'zod', 'Vitest', 'Playwright', 'Vercel'],
  cover: siteHome,
};

const desktop = { width: 2880, height: 1800, pixelRatio: 2 };
const phone = { width: 780, height: 1688, pixelRatio: 2 };
const shot = (src, title, alt, caption, size = desktop) => ({ src, title, alt, caption, ...size });

export const siteCaptures = {
  home: shot(siteHome, 'Inicio del sitio', 'Inicio del sitio demo de Glowside: fondo oliva, frase principal en tipografía serif y foto de la doctora en un marco de arco.', 'Portada del sitio público, con la identidad visual tomada del Instagram de la marca.'),
  treatments: shot(siteTreatments, 'Catálogo de tratamientos', 'Catálogo de tratamientos con filtros por categoría, buscador y tarjetas con imagen, descripción y precio.', 'Catálogo con filtro por categoría y un buscador que ignora tildes y mayúsculas.'),
  treatmentDetail: shot(siteTreatmentDetail, 'Ficha de tratamiento', 'Ficha del tratamiento HIFU Facial con precio, duración, beneficios y botones para reservar o consultar por WhatsApp.', 'Cada ficha lleva directo a la reserva con el tratamiento ya elegido.'),
};

export const bookingSteps = [
  { id: 'treatment', label: 'Tratamiento', icon: 'layers', tool: 'Paso 1 de 4', title: 'Elegir qué reservar', description: 'Tratamientos agrupados por categoría, con duración, precio y la leyenda “Requiere confirmación” cuando corresponde. Los que se coordinan solo por WhatsApp no aparecen.', capture: shot(bookStep1, 'Paso 1: tratamiento', 'Primer paso de la reserva: buscador y lista de tratamientos con duración y precio.', 'Buscador “labios, HIFU, depilación…” y tratamientos agrupados por categoría.') },
  { id: 'zones', label: 'Zonas', icon: 'spark', tool: 'Depilación definitiva', title: 'La duración se arma por zonas', description: 'En depilación, cada zona suma sus minutos y su precio. El resumen lateral se actualiza al instante y el turno solo se ofrece en las jornadas publicadas.', capture: shot(bookZones, 'Depilación por zonas', 'Selección de zonas de depilación: rostro completo, axilas y media pierna marcadas; el total indica 50 minutos y $ 66.000.', 'Tres zonas elegidas: 50 min y $ 66.000, calculados sumando cada zona. Valores ficticios.') },
  { id: 'date', label: 'Fecha y hora', icon: 'chart', tool: 'Paso 2 de 4', title: 'Solo horarios realmente libres', description: 'El calendario habilita únicamente los días con lugar. Los horarios respetan la franja de atención, feriados, bloqueos, la anticipación mínima y la duración completa del turno.', capture: shot(bookStep2, 'Paso 2: fecha y hora', 'Calendario mensual con un día disponible y los horarios libres de la tarde, junto al resumen de la reserva.', 'Calendario mensual y horarios cada 15 minutos para el día elegido.') },
  { id: 'data', label: 'Tus datos', icon: 'mail', tool: 'Paso 3 de 4', title: 'Lo justo y necesario', description: 'Nombre, teléfono (normalizado al formato internacional) y un comentario opcional. No se pide email ni información clínica. Si el teléfono ya existe, el turno se asocia a ese paciente.', capture: shot(bookStep3, 'Paso 3: datos de contacto', 'Formulario con nombre, teléfono de WhatsApp, comentario opcional y aceptación de la política de privacidad, completado con datos ficticios.', 'Formulario completado con datos ficticios.') },
  { id: 'confirm', label: 'Confirmar', icon: 'code', tool: 'Paso 4 de 4', title: 'Una última verificación', description: 'Al confirmar, el sistema vuelve a comprobar que el horario siga libre. Un bloqueo entre pestañas evita que dos reservas simultáneas queden en el mismo lugar.', capture: shot(bookStep4, 'Paso 4: confirmación', 'Resumen final de la reserva con tratamiento, fecha, hora, duración, valor y datos de contacto, con el botón Confirmar turno.', 'Resumen antes de confirmar el turno.') },
  { id: 'done', label: 'Listo', icon: 'diagonal', tool: 'Resultado', title: 'Confirmado o pendiente', description: 'Los tratamientos de reserva inmediata quedan confirmados; los demás quedan como solicitud pendiente. El paciente recibe un código y puede agregar el turno a su calendario con un archivo .ics.', capture: shot(bookConfirmation, 'Turno confirmado', 'Página de confirmación: “¡Tu turno está confirmado!” con el detalle, el código GS y botones para agregar al calendario o consultar por WhatsApp.', 'Confirmación con código del turno, detalle y acceso a “Agregar a mi calendario”.') },
];

export const adminSteps = [
  { id: 'home', label: 'Inicio', icon: 'chart', tool: '/admin', title: 'El día, de un vistazo', description: 'Indicadores (turnos de hoy, por confirmar, reservas online de la semana), la agenda del día y las solicitudes pendientes con un botón para confirmarlas.', capture: shot(adminHome, 'Inicio del panel', 'Inicio del panel con cinco indicadores, la lista de turnos de hoy y las solicitudes por confirmar.', 'Resumen del día. Pacientes y turnos ficticios.') },
  { id: 'agenda', label: 'Agenda', icon: 'layers', tool: '/admin/agenda', title: 'Dos agendas en paralelo', description: 'Vistas de día, semana y mes. La agenda de la doctora y la de depilación se filtran por separado y no se bloquean entre sí; pendientes, bloqueos, jornadas y feriados tienen su propio estilo.', capture: shot(adminAgenda, 'Agenda semanal', 'Agenda semanal tipo calendario con turnos de colores por categoría, filtros por agenda y referencias de pendiente, bloqueo y jornada.', 'Vista semanal con los turnos coloreados por categoría.') },
  { id: 'detail', label: 'Detalle', icon: 'database', tool: 'Detalle del turno', title: 'Cada turno, completo', description: 'Estado, origen, valor, seña pagada con su monto, WhatsApp directo, reprogramación validada contra superposiciones y notas internas sin datos clínicos.', capture: shot(adminDetail, 'Detalle de un turno', 'Ventana de detalle de un turno confirmado con la seña pagada de $ 15.000, teléfono, botón Reprogramar, notas internas y acciones de estado.', 'Seña marcada a mano y su monto. Datos ficticios.') },
  { id: 'list', label: 'Turnos', icon: 'branch', tool: '/admin/turnos', title: 'Buscar y filtrar', description: 'Lista completa con búsqueda por paciente, teléfono o código, y filtros por estado, tratamiento, rango de fechas y origen (online o cargado en el panel).', capture: shot(adminTurnos, 'Lista de turnos', 'Tabla de turnos con filtros por búsqueda, estado, tratamiento, fechas y origen.', 'Lista de turnos con sus filtros.') },
  { id: 'hours', label: 'Horarios', icon: 'pin', tool: '/admin/disponibilidad', title: 'Las reglas del consultorio', description: 'Franjas por día de la semana, anticipación mínima, días hacia adelante, intervalo entre horarios y feriados o días especiales. Todo se refleja al instante en la reserva.', capture: shot(adminHorarios, 'Horarios y reglas', 'Configuración del horario semanal por día, reglas de reserva online y feriados.', 'Horario semanal, reglas de reserva y feriados.') },
  { id: 'treatments', label: 'Tratamientos', icon: 'code', tool: '/admin/tratamientos', title: 'Precios y modos de reserva', description: 'Precio fijo, “desde” o “a consultar”; reserva inmediata, con confirmación o solo por WhatsApp; duración fija o por zonas. Cada turno guarda el precio del momento en que se reservó.', capture: shot(adminTratamientos, 'Tratamientos', 'Lista de tratamientos agrupados por categoría con interruptores de visible y destacado.', 'Catálogo editable con interruptores de visibilidad.') },
  { id: 'content', label: 'Contenido', icon: 'mail', tool: '/admin/contenido', title: 'El sitio, sin tocar código', description: 'Textos, datos de contacto, áreas de atención y testimonios. También se gestionan productos, pedidos y novedades con fechas de vigencia.', capture: shot(adminContenido, 'Contenido del sitio', 'Editor del contenido del sitio con datos de la profesional, textos principales y contacto.', 'Edición de textos y datos del sitio.') },
  { id: 'orders', label: 'Pedidos', icon: 'download', tool: '/admin/pedidos', title: 'Productos sin pago online', description: 'Los pacientes arman un pedido de suplementos que se paga y retira en el consultorio. El panel sigue cada pedido: nuevo, confirmado, listo para retirar, entregado o cancelado.', capture: shot(adminPedidos, 'Pedidos', 'Tarjetas de pedidos de productos con cliente, productos, total y selector de estado.', 'Pedidos de productos con su estado. Datos ficticios.') },
];

export const mobileCaptures = [
  shot(mobileHome, 'Inicio en celular', 'Inicio del sitio en un celular, con la barra inferior fija de Reservar turno y WhatsApp.', 'Barra inferior fija con Reservar turno y WhatsApp.', phone),
  shot(mobileBooking, 'Reserva en celular', 'Paso de fecha y hora de la reserva en un celular, con los horarios disponibles.', 'Horarios pensados para tocar con el pulgar.', phone),
  shot(mobileAgenda, 'Agenda en celular', 'Agenda del panel en un celular, abierta en la vista Día.', 'El panel también funciona en el teléfono.', phone),
];

export const appointmentStates = {
  pendiente: { label: 'Pendiente', text: 'Solicitud que el consultorio tiene que confirmar. Ocupa el horario.', next: ['confirmado', 'cancelado'], active: true },
  confirmado: { label: 'Confirmado', text: 'Turno firme. Se puede reprogramar y marcar la asistencia.', next: ['asistio', 'noAsistio', 'cancelado', 'pendiente'], active: true },
  asistio: { label: 'Asistió', text: 'El paciente vino. Se puede deshacer y volver a confirmado.', next: ['confirmado'] },
  noAsistio: { label: 'No asistió', text: 'El paciente no vino. Se puede deshacer y volver a confirmado.', next: ['confirmado'] },
  cancelado: { label: 'Cancelado', text: 'Estado final: libera el horario de inmediato para la reserva online.', next: [] },
};

export const transitionLabels = {
  'pendiente>confirmado': 'Confirmar',
  'pendiente>cancelado': 'Cancelar',
  'confirmado>asistio': 'Marcar asistió',
  'confirmado>noAsistio': 'Marcar no asistió',
  'confirmado>cancelado': 'Cancelar',
  'confirmado>pendiente': 'Volver a pendiente',
  'asistio>confirmado': 'Deshacer asistencia',
  'noAsistio>confirmado': 'Deshacer asistencia',
};

export const highlights = [
  { value: '36', label: 'tratamientos en el catálogo de la demo' },
  { value: '4', label: 'pasos para reservar un turno' },
  { value: '2', label: 'agendas independientes' },
  { value: '10', label: 'secciones en el panel' },
];
