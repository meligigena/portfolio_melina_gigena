import cover from '../assets/projects/tickets/cover.jpg';

export const tickets = {
  title: { es: 'Reporte de tickets de soporte TI en Power BI', en: 'IT support tickets report in Power BI' },
  description: { es: 'Reporte de Power BI sobre 97.498 tickets de soporte, de 2016 a 2020: volumen, satisfacción, categorías y días de resolución. Tiene filtros, gráficos conectados y tema claro u oscuro.', en: 'Power BI report on 97,498 support tickets from 2016 to 2020: volume, satisfaction, categories and resolution days. It has slicers, connected charts and light and dark themes.' },
  detailPath: '/proyectos/tickets-ti',
  technologies: ['Power BI', 'Power Query', 'DAX', { es: 'Modelado de datos', en: 'Data modeling' }, 'Excel'],
  cover,
  coverAlt: { es: 'Reporte de tickets de Tractchun dividido en diagonal: a la izquierda el tema claro y a la derecha el oscuro.', en: 'Tractchun tickets report split diagonally: light theme on the left and dark theme on the right.' },
};

// How the report is put together, from the source files to the canvas.
export const reportFlow = [
  { id: 'sources', tool: 'Excel', action: { es: 'Reunir', en: 'Gather' }, icon: 'download', detail: { es: 'Cinco archivos anuales de tickets (2016 a 2020), más las listas de agentes, empleados y puestos.', en: 'Five yearly ticket files (2016 to 2020), plus the lists of agents, employees and positions.' } },
  { id: 'clean', tool: 'Power Query', action: { es: 'Preparar', en: 'Prepare' }, icon: 'code', detail: { es: 'Los cinco años quedan en una sola tabla de tickets, aunque el archivo de 2020 trae las columnas en otro orden.', en: 'All five years end up in a single tickets table, even though the 2020 file has its columns in a different order.' } },
  { id: 'model', tool: { es: 'Modelo', en: 'Model' }, action: { es: 'Relacionar', en: 'Relate' }, icon: 'database', detail: { es: 'Una tabla de hechos, f_Tickets, y dimensiones de calendario, agentes, empleados, satisfacción y días.', en: 'One fact table, f_Tickets, and dimensions for calendar, agents, employees, satisfaction and days.' } },
  { id: 'measures', tool: 'DAX', action: { es: 'Medir', en: 'Measure' }, icon: 'layers', detail: { es: 'Medidas para el total de tickets, el porcentaje positivo, los tickets por agente y los promedios de satisfacción y de días abierto.', en: 'Measures for total tickets, positive percentage, tickets per agent, and average satisfaction and days open.' } },
  { id: 'report', tool: { es: 'Reporte', en: 'Report' }, action: { es: 'Mostrar', en: 'Show' }, icon: 'chart', detail: { es: 'Dos páginas con el mismo contenido, Light y Dark. Los botones llevan de una a otra y así cambia el tema.', en: 'Two pages with the same content, Light and Dark. The buttons move between them, which changes the theme.' } },
];

// Figures computed from the full dataset, without filters.
export const findings = [
  { value: { es: '×2,2', en: '×2.2' }, title: { es: 'Más del doble de tickets', en: 'More than twice the tickets' }, text: { es: 'De 13.051 en 2016 a 29.088 en 2020, con aumentos todos los años.', en: 'From 13,051 in 2016 to 29,088 in 2020, growing every year.' } },
  { value: { es: '40 %', en: '40%' }, title: { es: 'Sistema, la categoría principal', en: 'System is the top category' }, text: { es: 'Junto con Acceso/Login suma el 70 % de los pedidos de soporte.', en: 'Together with Access/Login it accounts for 70% of support requests.' } },
  { value: { es: '80 %', en: '80%' }, title: { es: 'Calificaciones positivas', en: 'Positive ratings' }, text: { es: 'Cuatro o cinco estrellas. El promedio general es 4,10 sobre 5.', en: 'Four or five stars. The overall average is 4.10 out of 5.' } },
  { value: { es: '14 %', en: '14%' }, title: { es: 'Diez días o más', en: 'Ten days or more' }, text: { es: 'Son los casos más lentos. Un 35 % se resuelve entre el mismo día y el siguiente.', en: 'These are the slowest cases. 35% are solved on the same day or the next one.' } },
];
