export const tickets = {
  title: { es: 'Reportes de soporte TI en Power BI', en: 'IT support reports in Power BI' },
  description: { es: 'Dos reportes de Power BI conectados sobre 97.498 tickets de soporte, de 2016 a 2020. Uno muestra volumen, satisfacción y tiempos; el otro, el ranking mensual de los 50 agentes.', en: 'Two connected Power BI reports on 97,498 support tickets from 2016 to 2020. One shows volume, satisfaction and resolution times; the other, the monthly ranking of the 50 agents.' },
  detailPath: '/proyectos/tickets-ti',
  technologies: ['Power BI', 'Power Query', 'DAX', { es: 'Modelado de datos', en: 'Data modeling' }, 'Excel'],
  coverAlt: { es: 'Los dos reportes conectados: detrás, el histórico con 97.498 tickets; delante, el ranking de agentes con las fotos de los tres primeros puestos.', en: 'The two connected reports: behind, the history of 97,498 tickets; in front, the agent ranking with photos of the top three places.' },
};

// How the reports are put together, from the source files to the canvas.
export const reportFlow = [
  { id: 'sources', tool: 'Excel', action: { es: 'Reunir', en: 'Gather' }, icon: 'download', detail: { es: 'Cinco archivos anuales de tickets (2016 a 2020), más las listas de agentes con sus fotos, empleados y puestos.', en: 'Five yearly ticket files (2016 to 2020), plus the lists of agents with their photos, employees and positions.' } },
  { id: 'clean', tool: 'Power Query', action: { es: 'Limpiar y transformar', en: 'Clean and transform' }, icon: 'code', detail: { es: 'Limpié y transformé los datos: uní los cinco años en una sola tabla, unifiqué los formatos, ordené las columnas, agregué las necesarias y quité las que no hacían falta. Así quedaron listos para armar el modelo.', en: 'I cleaned and transformed the data: I combined the five years into a single table, unified the formats, ordered the columns, added the ones I needed and removed the rest. That left it ready for the model.' } },
  { id: 'model', tool: { es: 'Modelo', en: 'Model' }, action: { es: 'Relacionar', en: 'Relate' }, icon: 'database', detail: { es: 'Una tabla de hechos, f_Tickets, y dimensiones de calendario, agentes, empleados, satisfacción y días.', en: 'One fact table, f_Tickets, and dimensions for calendar, agents, employees, satisfaction and days.' } },
  { id: 'measures', tool: 'DAX', action: { es: 'Calcular', en: 'Calculate' }, icon: 'layers', detail: { es: 'Creé las medidas con fórmulas DAX para los dos reportes: totales, porcentaje de calificaciones positivas y promedios. Para el ranking usé RANKX: ordena a los agentes por tickets resueltos, satisfacción y días abierto, suma los tres puestos y con ese total arma el puesto final.', en: 'I created the measures with DAX formulas for both reports: totals, percentage of positive ratings and averages. For the ranking I used RANKX: it ranks the agents by tickets, satisfaction and days open, adds up the three places and uses that total to get the final place.' } },
  { id: 'report', tool: { es: 'Reportes', en: 'Reports' }, action: { es: 'Mostrar', en: 'Show' }, icon: 'chart', detail: { es: 'Armé dos reportes conectados para explorar los datos:', en: 'I built two connected reports to explore the data:' }, points: [
    { term: { es: 'Filtros', en: 'Slicers' }, text: { es: 'por año, mes, agente y calificación. Al tocar un gráfico también se filtran los demás.', en: 'by year, month, agent and rating. Selecting part of a chart filters the others too.' } },
    { term: { es: 'Tarjetas', en: 'Cards' }, text: { es: 'los cinco indicadores principales, calculados con las medidas.', en: 'the five main indicators, calculated with the measures.' } },
    { term: { es: 'Gráfico de área', en: 'Area chart' }, text: { es: 'cantidad de tickets por día.', en: 'number of tickets per day.' } },
    { term: { es: 'Gráfico de anillo', en: 'Donut chart' }, text: { es: 'tickets según el nivel de satisfacción.', en: 'tickets by satisfaction level.' } },
    { term: { es: 'Gráficos de barras', en: 'Bar charts' }, text: { es: 'tickets por categoría y por cantidad de días abiertos.', en: 'tickets by category and by number of days open.' } },
    { term: { es: 'Botones Light y Dark', en: 'Light and Dark buttons' }, text: { es: 'cambian entre el tema claro y el oscuro.', en: 'switch between the light and dark themes.' } },
    { term: { es: 'Ranking de agentes', en: 'Agent ranking' }, text: { es: 'tarjetas con foto para los tres puestos destacados del mes y una tabla con el resto.', en: 'photo cards for the month’s three highlighted places and a table with everyone else.' } },
    { term: { es: 'Detalle del agente', en: 'Agent details' }, text: { es: 'al pasar por una fila de la tabla aparecen sus puestos y promedios.', en: 'hovering over a table row shows that agent’s places and averages.' } },
    { term: { es: 'Marcadores y navegación', en: 'Bookmarks and navigation' }, text: { es: '«Últimos Lugares» da vuelta el ranking; «Ranking Agentes» y «Regresar» conectan los dos reportes.', en: '“Last Places” flips the ranking; “Agent Ranking” and “Back” connect the two reports.' } },
  ] },
];

// Figures computed from the full dataset, without filters.
export const ticketFindings = [
  { value: { es: '×2,2', en: '×2.2' }, title: { es: 'Más del doble de tickets', en: 'More than twice the tickets' }, text: { es: 'De 13.051 en 2016 a 29.088 en 2020, con aumentos todos los años.', en: 'From 13,051 in 2016 to 29,088 in 2020, growing every year.' } },
  { value: { es: '40 %', en: '40%' }, title: { es: 'Sistema, la categoría principal', en: 'System is the top category' }, text: { es: 'Junto con Acceso/Login suma el 70 % de los pedidos de soporte.', en: 'Together with Access/Login it accounts for 70% of support requests.' } },
  { value: { es: '80 %', en: '80%' }, title: { es: 'Calificaciones positivas', en: 'Positive ratings' }, text: { es: 'Cuatro o cinco estrellas. El promedio general es 4,10 sobre 5.', en: 'Four or five stars. The overall average is 4.10 out of 5.' } },
  { value: { es: '14 %', en: '14%' }, title: { es: 'Diez días o más', en: 'Ten days or more' }, text: { es: 'Son los casos más lentos. Un 35 % se resuelve entre el mismo día y el siguiente.', en: 'These are the slowest cases. 35% are solved on the same day or the next one.' } },
];

// Figures from the 60 monthly rankings. Ties count for everyone who shares the place.
export const rankingFindings = [
  { value: '11', title: { es: 'Meses en el primer puesto', en: 'Months in first place' }, text: { es: 'Es la marca de Diana Rojo, la más alta de los cinco años. Llegó al podio en 20 de los 60 meses.', en: 'Diana Rojo’s record, the highest in the five years, with 20 podiums in 60 months.' } },
  { value: { es: '17 de 50', en: '17 of 50' }, title: { es: 'Agentes que ganaron algún mes', en: 'Agents who won a month' }, text: { es: 'El podio es más amplio: 27 agentes estuvieron al menos una vez entre los tres primeros.', en: 'The podium is wider: 27 agents made the top three at least once.' } },
  { value: { es: '3,19 días', en: '3.19 days' }, title: { es: 'El primer puesto, el más rápido', en: 'First place was also the fastest' }, text: { es: 'En octubre de 2020, Guadalupe Torrico tuvo el menor promedio de días abierto y la mayor cantidad de tickets: 68.', en: 'In October 2020, Guadalupe Torrico had the lowest average days open and the most tickets: 68.' } },
];
