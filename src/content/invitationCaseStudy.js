import cover from '../assets/projects/invitation/invitation-desktop-envelope.jpg';
import desktop from '../assets/projects/invitation/invitation-desktop-envelope@2x.png';
import mobile from '../assets/projects/invitation/invitation-mobile-envelope@2x.png';
import calendar from '../assets/projects/invitation/invitation-mobile-date@2x.png';
import music from '../assets/projects/invitation/invitation-music@2x.png';
import form from '../assets/projects/invitation/invitation-form@2x.png';
import confirmations from '../assets/projects/invitation/01_confirmaciones.png';
import statistics from '../assets/projects/invitation/02_estadisticas.png';
import selection from '../assets/projects/invitation/03_seleccion_mensajes.png';
import guestMenu from '../assets/projects/invitation/menu2.png';
import generation from '../assets/projects/invitation/menu1.png';
import slides from '../assets/projects/invitation/05_presentacion_slides.png';

export const invitation = {
  title: { es: 'Invitación digital interactiva — XV Mía Jazmín', en: 'Interactive digital invitation — Mía Jazmín’s quinceañera' },
  description: { es: 'Una experiencia web personalizada que combina animaciones, confirmación de asistencia y automatización de datos con Google Workspace.', en: 'A custom web experience that combines animation, RSVP and data automation with Google Workspace.' },
  demoURL: 'https://invitacion-15s-mia-jazmin.vercel.app/demo',
  detailPath: '/proyectos/invitacion-xv',
  aiAgent: 'OpenAI Codex',
  technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel', 'Google Apps Script', 'Google Sheets', 'Google Slides'],
  cover,
};

export const demoCaptures = {
  desktop: { src: desktop, width: 2880, height: 1800, pixelRatio: 2, title: { es: 'Apertura de la invitación', en: 'Invitation opening' }, alt: { es: 'Captura real de la demo: sobre plateado sobre fondo negro, nombre Mía Jazmín y esferas de disco.', en: 'Real demo screenshot: silver envelope on black, the name Mía Jazmín and disco balls.' }, caption: { es: 'El recorrido empieza con un sobre que se abre al tocarlo.', en: 'The journey starts with an envelope that opens on tap.' } },
  mobile: { src: mobile, width: 780, height: 1688, pixelRatio: 2, title: { es: 'Invitación en mobile', en: 'Invitation on mobile' }, alt: { es: 'La apertura de la invitación adaptada a una pantalla de teléfono.', en: 'The invitation opening adapted to a phone screen.' }, caption: { es: 'La misma identidad visual, adaptada a una pantalla táctil.', en: 'The same visual identity, adapted to a touch screen.' } },
  calendar: { src: calendar, width: 752, height: 1644, pixelRatio: 2, title: { es: 'Calendario de la demo', en: 'Demo calendar' }, alt: { es: 'Calendario plateado de la demo con el día del evento destacado.', en: 'Silver demo calendar with the event day highlighted.' }, caption: { es: 'Fecha, calendario y detalles del evento dentro del recorrido vertical.', en: 'Date, calendar and event details within the vertical flow.' } },
  music: { src: music, width: 2850, height: 1182, pixelRatio: 2, title: { es: 'Reproductor de música', en: 'Music player' }, alt: { es: 'Reproductor de la demo con forma de disco de vinilo plateado y un botón de reproducción.', en: 'Demo player shaped like a silver vinyl record with a play button.' }, caption: { es: 'La música se inicia con una acción del invitado.', en: 'Music starts when the guest chooses to play it.' } },
  form: { src: form, width: 1240, height: 1738, pixelRatio: 2, title: { es: 'Formulario de asistencia', en: 'RSVP form' }, alt: { es: 'Formulario vacío de la demo: cantidad de personas, nombre, apellido, edad, alimentación, canción y mensaje.', en: 'Empty demo form: number of people, first name, last name, age, dietary needs, song and message.' }, caption: { es: 'Captura real del formulario de la demo, sin datos personales cargados.', en: 'Real screenshot of the demo form, with no personal data.' } },
};

// Approved fictional demonstration data. Preserve the supplied PNGs unchanged.
export const workspaceCaptures = {
  confirmations: {
    src: confirmations, width: 1484, height: 555,
    title: { es: 'Registro de confirmaciones', en: 'RSVP log' },
    alt: { es: 'Google Sheets con invitados organizados por grupo, nombre, estado de pago, tipo de invitación, alimentación, canción y mensaje. Registros ficticios de demostración.', en: 'Google Sheets with guests organized by group, name, payment status, invitation type, dietary needs, song and message. Fictional demo records.' },
    caption: { es: 'Registro de confirmaciones enviado desde la web: cada invitado conserva su grupo y sus preferencias. Datos ficticios.', en: 'RSVPs sent from the site: each guest keeps their group and preferences. Fictional data.' },
  },
  statistics: {
    src: statistics, width: 1461, height: 438,
    title: { es: 'Panel de estadísticas', en: 'Statistics dashboard' },
    alt: { es: 'Panel de Google Sheets con totales de confirmaciones y asistentes, pagos, tipos de invitación y requerimientos alimentarios de la demostración.', en: 'Google Sheets dashboard with demo totals for RSVPs and attendees, payments, invitation types and dietary requirements.' },
    caption: { es: 'Indicadores y distribuciones para consultar la organización del evento. Las cifras corresponden a la demostración.', en: 'Indicators and breakdowns to track event planning. Figures come from the demo.' },
  },
  selection: {
    src: selection, width: 1176, height: 397,
    title: { es: 'Selección de mensajes', en: 'Message selection' },
    alt: { es: 'Google Sheets con casillas para incluir mensajes en la presentación, remitentes ficticios, grupos y fechas de registro.', en: 'Google Sheets with checkboxes to include messages in the slideshow, fictional senders, groups and dates.' },
    caption: { es: 'Las casillas de “Incluir en presentación” permiten elegir qué mensajes se utilizarán. Datos ficticios.', en: 'The “Include in slideshow” checkboxes choose which messages are used. Fictional data.' },
  },
  generation: {
    src: generation, width: 1163, height: 102, focusX: 1,
    title: { es: 'Generación de presentaciones', en: 'Slideshow generation' },
    alt: { es: 'Google Sheets con el menú Mensajes para Mía abierto y la opción Generar presentación de mensajes. Captura del menú, sin la tabla de mensajes.', en: 'Google Sheets with the Messages for Mía menu open and the Generate message slideshow option. Menu only, without the message table.' },
    caption: { es: 'Mensajes para Mía → Generar presentación de mensajes. Una acción del menú inicia el proceso.', en: 'Messages for Mía → Generate message slideshow. One menu action starts the process.' },
  },
  guests: {
    src: guestMenu, width: 982, height: 167, focusX: 1,
    title: { es: 'Administración de invitados', en: 'Guest administration' },
    alt: { es: 'Menú personalizado Administración de invitados de Google Sheets: Dar de baja a la persona seleccionada, Recuperar a la persona seleccionada y Restablecer orden por grupo.', en: 'Custom Guest administration menu in Google Sheets: Remove selected person, Restore selected person and Reset order by group.' },
    caption: { es: 'Herramientas desarrolladas con Google Apps Script e integradas al menú de Google Sheets.', en: 'Tools built with Google Apps Script and added to the Google Sheets menu.' },
  },
  slides: {
    src: slides, width: 1077, height: 534, focusX: 0.6,
    title: { es: 'Resultado en Google Slides', en: 'Result in Google Slides' },
    alt: { es: 'Presentación generada en Google Slides con un mensaje ficticio y su remitente, sobre fondo negro con estrellas y una esfera de disco.', en: 'Slideshow generated in Google Slides with a fictional message and sender, on black with stars and a disco ball.' },
    caption: { es: 'Resultado de la automatización: una diapositiva personalizada para proyectar durante el evento. Mensaje y remitente ficticios.', en: 'The automation’s result: a custom slide to project during the event. Fictional message and sender.' },
  },
};

export const messageSteps = [
  { id: 'select', label: { es: 'Seleccionar', en: 'Select' }, icon: 'database', tool: 'Google Sheets', title: { es: 'Elegir qué incluir', en: 'Choose what to include' }, description: { es: 'Las casillas de la planilla definen qué mensajes formarán parte de la presentación.', en: 'Spreadsheet checkboxes decide which messages go into the slideshow.' }, capture: workspaceCaptures.selection },
  { id: 'generate', label: { es: 'Generar', en: 'Generate' }, icon: 'branch', tool: 'Google Apps Script', title: { es: 'Del menú a la automatización', en: 'From menu to automation' }, description: { es: 'En “Mensajes para Mía” se elige “Generar presentación de mensajes”. Apps Script toma la selección y construye las diapositivas.', en: 'In “Messages for Mía”, choose “Generate message slideshow”. Apps Script takes the selection and builds the slides.' }, capture: workspaceCaptures.generation, compact: true },
  { id: 'present', label: { es: 'Presentar', en: 'Present' }, icon: 'chart', tool: 'Google Slides', title: { es: 'El resultado, listo para proyectar', en: 'Ready to project' }, description: { es: 'Los mensajes seleccionados se convierten en diapositivas personalizadas con el estilo visual de la invitación.', en: 'Selected messages become custom slides in the invitation’s visual style.' }, capture: workspaceCaptures.slides },
];

export const guestActions = [
  { id: 'deactivate', label: { es: 'Dar de baja', en: 'Remove' }, icon: 'down', tool: { es: 'Administración de invitados', en: 'Guest administration' }, title: { es: 'Gestionar una baja', en: 'Handle a cancellation' }, description: { es: 'La acción “Dar de baja a la persona seleccionada” permite gestionar su baja desde la planilla.', en: 'The “Remove selected person” action handles a cancellation from the spreadsheet.' }, capture: workspaceCaptures.guests, compact: true },
  { id: 'recover', label: { es: 'Recuperar invitado', en: 'Restore guest' }, icon: 'up', tool: { es: 'Administración de invitados', en: 'Guest administration' }, title: { es: 'Recuperar a una persona', en: 'Restore a person' }, description: { es: 'La acción “Recuperar a la persona seleccionada” permite recuperar a alguien previamente dado de baja.', en: 'The “Restore selected person” action brings back someone previously removed.' }, capture: workspaceCaptures.guests, compact: true },
];

export const integrationSteps = [
  { id: 'web', tool: { es: 'Invitación web', en: 'Web invitation' }, action: { es: 'Completar', en: 'Fill in' }, icon: 'code', detail: { es: 'El invitado completa la asistencia de su grupo y puede sumar una canción y un mensaje personalizado.', en: 'The guest RSVPs for their group and can add a song and a personal message.' } },
  { id: 'script', tool: 'Google Apps Script', action: { es: 'Registrar', en: 'Record' }, icon: 'branch', detail: { es: 'Recibe los datos enviados desde la web y los registra en Google Sheets. También ejecuta la generación de la presentación.', en: 'Receives the data sent from the site and records it in Google Sheets. It also runs the slideshow generation.' } },
  { id: 'sheets', tool: 'Google Sheets', action: { es: 'Organizar', en: 'Organize' }, icon: 'database', detail: { es: 'Centraliza invitados y grupos, tipos de invitación, estados de pago y preferencias para facilitar la administración.', en: 'Centralizes guests and groups, invitation types, payment status and preferences for easier management.' } },
  { id: 'selection', tool: { es: 'Selección de mensajes', en: 'Message selection' }, action: { es: 'Elegir', en: 'Choose' }, icon: 'layers', detail: { es: 'Desde las casillas de la planilla se eligen los mensajes que se quieren incluir y se ejecuta la acción del menú.', en: 'Spreadsheet checkboxes choose which messages to include, then the menu action runs.' } },
  { id: 'slides', tool: 'Google Slides', action: { es: 'Presentar', en: 'Present' }, icon: 'chart', detail: { es: 'La automatización genera diapositivas personalizadas con los mensajes seleccionados, listas para proyectar durante el evento.', en: 'The automation generates custom slides with the selected messages, ready to project during the event.' } },
];

export const formFeatures = [
  { icon: 'layers', title: { es: 'Una confirmación, varias personas', en: 'One RSVP, several people' }, text: { es: 'La cantidad elegida agrega los campos de cada invitado.', en: 'The chosen number adds fields for each guest.' } },
  { icon: 'code', title: { es: 'El valor depende de la edad', en: 'Price depends on age' }, text: { es: 'El formulario calcula el total a partir de las edades ingresadas.', en: 'The form calculates the total from the ages entered.' } },
  { icon: 'database', title: { es: 'Preferencias por invitado', en: 'Per-guest preferences' }, text: { es: 'Cada persona puede indicar sus requerimientos alimentarios.', en: 'Each person can state their dietary requirements.' } },
  { icon: 'mail', title: { es: 'Algo más que asistencia', en: 'More than attendance' }, text: { es: 'Una canción para la pista y un mensaje para la protagonista.', en: 'A song for the dance floor and a message for the guest of honor.' } },
];
