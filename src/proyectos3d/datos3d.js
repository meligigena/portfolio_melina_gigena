// Solo lo nuevo. Título, descripción, enlaces y tecnologías salen de los datos que ya tiene el sitio.
export const datos3d = {
  glowside: {
    es: { accion: 'Reservar un turno', viaja: 'turnos', capas: [
      ['Interfaz', 'Un sitio público con reserva en 4 pasos y un panel con agenda tipo calendario para la clínica.'],
      ['Lógica', 'Decide qué horarios ofrecer según la duración, la anticipación mínima, los turnos tomados y los bloqueos.'],
      ['Datos', 'Turnos, horarios y tratamientos. En la demo se guardan en tu navegador; el próximo paso es una base de datos central.']] },
    en: { accion: 'Book a visit', viaja: 'bookings', capas: [
      ['Interface', 'A public site with 4-step booking and a dashboard with a calendar-style schedule for the clinic.'],
      ['Logic', 'Decides which times to offer based on duration, minimum notice, existing bookings and blocked slots.'],
      ['Data', 'Bookings, hours and treatments. The demo stores them in your browser; the next step is a central database.']] },
    chips: ['TypeScript', 'zod', 'Vitest', 'Playwright'], fuentes: ['Turnos', 'Horarios', 'Tratamientos'],
  },
  'libros-iva': {
    es: { accion: 'Tirar facturas', viaja: 'comprobantes', capas: [
      ['Interfaz', 'La persona elige la empresa, trae los comprobantes, revisa lo que quedó marcado y descarga el libro actualizado.'],
      ['Lógica', 'La extensión recorre ARCA. El sistema detecta el formato de cada libro, aplica las reglas contables y marca lo que hay que revisar.'],
      ['Datos', 'Comprobantes de ARCA y el Excel de cada cliente. No hay base de datos: todo se procesa en el momento y se devuelve.']] },
    en: { accion: 'Drop invoices', viaja: 'invoices', capas: [
      ['Interface', 'The user picks the company, pulls in the invoices, reviews what was flagged and downloads the updated ledger.'],
      ['Logic', "The extension goes through ARCA, Argentina's tax agency site. The system detects each ledger's format, applies the accounting rules and flags what needs review."],
      ['Data', "Invoices from ARCA and each client's Excel file. There is no database: everything is processed on the spot and returned."]] },
    chips: ['Extensión', 'Python', 'FastAPI', 'openpyxl'], fuentes: ['ARCA', 'SIFERE', 'Libro .xlsx'],
  },
  'sol-fanara': {
    es: { accion: 'Subir una pieza', viaja: 'piezas', capas: [
      ['Interfaz', 'Un caso por cliente, con animaciones al hacer scroll, y un panel privado donde Sol carga y ordena su trabajo.'],
      ['Lógica', 'Valida cada archivo y lo pasa a formatos livianos antes de guardarlo. Al panel solo entran las administradoras.'],
      ['Datos', 'Clientes y secciones en una base con seguridad por filas; imágenes y videos en un almacenamiento aparte.']] },
    en: { accion: 'Upload a piece', viaja: 'pieces', capas: [
      ['Interface', 'One case per client, with scroll animations, and a private panel where Sol uploads and arranges her work.'],
      ['Logic', 'Validates each file and converts it to lightweight formats before saving. Only administrators can enter the panel.'],
      ['Data', 'Clients and sections in a database with row-level security; images and videos in separate storage.']] },
    chips: ['Validación', 'Optimización', 'Supabase Auth'], fuentes: ['PostgreSQL', 'Storage'],
  },
  invitacion: {
    es: { accion: 'Confirmar asistencia', viaja: 'confirmaciones', capas: [
      ['Interfaz', 'El sobre se abre y cada invitado confirma a su grupo, con una canción y un mensaje para la protagonista.'],
      ['Lógica', 'Registra cada confirmación, ayuda a gestionar las bajas y arma la presentación con los mensajes elegidos.'],
      ['Datos', 'Invitados y grupos ordenados en una planilla, y los mensajes listos para proyectar en la fiesta.']] },
    en: { accion: 'Send an RSVP', viaja: 'RSVPs', capas: [
      ['Interface', 'The envelope opens and each guest confirms for their group, with a song and a message for the birthday girl.'],
      ['Logic', 'Records every RSVP, helps manage cancellations and builds the slideshow from the chosen messages.'],
      ['Data', 'Guests and groups organized in a spreadsheet, and messages ready to be shown at the party.']] },
    chips: ['Apps Script', 'Validaciones'], fuentes: ['Sheets', 'Slides'],
  },
  'pretty-odd': {
    es: { accion: 'Agregar al pedido', viaja: 'pedidos', capas: [
      ['Interfaz', 'Una tienda con catálogo, filtros y carrito, y un panel privado para manejar artículos, precios, promos y pedidos.'],
      ['Lógica', 'Suma el carrito, aplica las promos solas y arma el mensaje de WhatsApp con el pedido ya escrito.'],
      ['Datos', 'Artículos, precios y pedidos en una base PostgreSQL. Cada pedido se guarda cuando se confirma el carrito.']] },
    en: { accion: 'Add to the order', viaja: 'orders', capas: [
      ['Interface', 'A store with a catalog, filters and a cart, and a private panel to manage items, prices, offers and orders.'],
      ['Logic', 'Adds up the cart, applies the offers automatically and writes the WhatsApp message with the order.'],
      ['Data', 'Items, prices and orders in a PostgreSQL database. Each order is saved when the cart is confirmed.']] },
    chips: ['Carrito', 'Promos', 'WhatsApp'], fuentes: ['Artículos', 'Precios', 'Pedidos'],
  },
  'tickets-ti': {
    es: { accion: 'Armar el reporte', viaja: 'datos', capas: [
      ['Reportes', 'Dos reportes conectados: el histórico de tickets, con filtros, y el ranking mensual de los 50 agentes.'],
      ['Modelo', 'Power Query limpia y une los archivos, el modelo relaciona las tablas y las medidas DAX calculan totales, promedios y puestos.'],
      ['Datos', 'Cinco planillas de Excel, una por año, con 97.498 tickets, más las listas de agentes y empleados.']] },
    en: { accion: 'Build the report', viaja: 'data', capas: [
      ['Reports', 'Two connected reports: the ticket history, with slicers, and the monthly ranking of the 50 agents.'],
      ['Model', 'Power Query cleans and combines the files, the model relates the tables and the DAX measures calculate totals, averages and places.'],
      ['Data', 'Five Excel spreadsheets, one per year, with 97,498 tickets, plus the lists of agents and employees.']] },
    chips: ['Power Query', 'Modelo', 'DAX'], fuentes: ['Tickets', 'Agentes', 'Empleados'],
  },
};
// Tipografías que tienen que estar listas antes de dibujar textos en el 3D
export const FUENTES = ['700 30px Syne', '600 30px "Instrument Sans"', '400 60px "Pinyon Script"'];
export const interfaz3d = {
  es: { pausar: 'Pausar animaciones', reproducir: 'Reproducir animaciones', bajar: 'Seguí bajando', abrir: 'Abrir el sistema', capas: 'Capas del sistema', tec: 'Tecnologías', maquina: t => `Animación 3D de ${t}.`, sistema: (t, v, [a, b, c]) => `${t}, separado en tres capas: ${a}, ${b} y ${c}. Entre ellas viajan ${v}.` },
  en: { pausar: 'Pause animations', reproducir: 'Play animations', bajar: 'Keep scrolling', abrir: 'Open the system', capas: 'System layers', tec: 'Technologies', maquina: t => `3D animation of ${t}.`, sistema: (t, v, [a, b, c]) => `${t}, split into three layers: ${a}, ${b} and ${c}. ${v[0].toUpperCase() + v.slice(1)} travel between them.` },
};
