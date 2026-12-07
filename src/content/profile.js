export const profile = {
  name: 'Melina Gigena',
  location: { es: 'Córdoba, Argentina', en: 'Córdoba, Argentina' },
  email: 'melinag1510@gmail.com',
  greeting: { es: 'Hola, soy Meli', en: 'Hi, I’m Meli' },
  introduction: {
    es: 'Estudiante de 5.º año de Ingeniería en Sistemas de Información en UTN Córdoba. Me interesa desarrollar soluciones que automaticen tareas, optimicen procesos y faciliten la toma de decisiones, combinando programación, datos y pensamiento analítico.',
    en: 'Fifth-year Information Systems Engineering student at UTN Córdoba. I enjoy building solutions that automate tasks, streamline processes and support decision-making, combining programming, data and analytical thinking.',
  },
  availability: {
    status: { es: 'Disponible', en: 'Open to work' },
    role: { es: 'IT Trainee / Analista de Sistemas Trainee', en: 'IT Trainee / Systems Analyst Trainee' },
    hours: { es: '20 h semanales', en: '20 h per week' },
  },
  specialties: [
    { es: 'Desarrollo de software', en: 'Software development' },
    { es: 'Análisis de datos', en: 'Data analysis' },
    { es: 'Sistemas de Información', en: 'Information Systems' },
  ],
  portraitNote: { es: ['Curiosidad para aprender,', 'tecnología para crear.'], en: ['Curious to learn,', 'technology to create.'] },
  academic: [
    { label: { es: 'Ingeniería en Sistemas', en: 'Systems Engineering' }, value: { es: '5.º año', en: '5th year' }, detail: 'UTN Córdoba' },
    { label: { es: 'Promedio académico', en: 'Grade average' }, value: '9,0', count: 9, detail: { es: 'Desde 2023', en: 'Since 2023' } },
    { label: { es: 'Inglés', en: 'English' }, value: 'B2', detail: 'Cambridge First Certificate' },
  ],
  links: {
    github: 'https://github.com/meligigena',
    linkedin: 'https://www.linkedin.com/in/melina-gigena-560828338/',
    email: 'https://mail.google.com/mail/u/0/?fs=1&to=melinag1510@gmail.com&tf=cm',
    whatsapp: 'https://wa.me/5493516185589',
  },
};

export const about = {
  kicker: { es: 'Software y datos', en: 'Software and data' },
  title: { es: 'Un poco sobre mí', en: 'A bit about me' },
  description: {
    es: 'Me interesa desarrollarme en software, sistemas y análisis de datos. Tengo experiencia práctica en proyectos web con React, Next.js, TypeScript y Supabase, y en aplicaciones académicas con C# y SQL Server. Complemento estos conocimientos con herramientas de análisis como SQL, Excel y Power BI.',
    en: 'I want to grow in software, systems and data analysis. I have hands-on experience building web projects with React, Next.js, TypeScript and Supabase, and academic applications with C# and SQL Server. I complement this with analysis tools such as SQL, Excel and Power BI.',
  },
  strengths: [
    { es: 'Pensamiento analítico', en: 'Analytical thinking' },
    { es: 'Resolución de problemas', en: 'Problem solving' },
    { es: 'Organización', en: 'Organization' },
    { es: 'Trabajo en equipo', en: 'Teamwork' },
  ],
  learning: { title: { es: 'Sigo aprendiendo', en: 'Still learning' }, course: 'Power BI Desktop · Udemy', tag: { es: 'En curso', en: 'In progress' } },
};

// Each skill lists the project ids where it was used (see content/projects.js).
export const skillAreas = [
  { id: 'web', icon: 'code', title: { es: 'Desarrollo web', en: 'Web development' }, preview: { es: 'React, Next.js, TypeScript y Tailwind CSS', en: 'React, Next.js, TypeScript and Tailwind CSS' }, skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', { es: 'HTML5 y CSS3', en: 'HTML5 & CSS3' }, 'Tailwind CSS', 'Vite', 'GSAP', { es: 'Diseño responsive', en: 'Responsive design' }] },
  { id: 'backend', icon: 'layers', title: { es: 'Software y backend', en: 'Software and backend' }, preview: { es: 'C#, Java, Python, Node.js y APIs REST', en: 'C#, Java, Python, Node.js and REST APIs' }, skills: ['C#', 'Java', 'Python', 'Node.js', { es: 'APIs REST', en: 'REST APIs' }, { es: 'POO', en: 'OOP' }, 'SOLID', { es: 'Arquitectura en capas', en: 'Layered architecture' }] },
  { id: 'data', icon: 'database', title: { es: 'Bases de datos', en: 'Databases' }, preview: { es: 'SQL, SQL Server, Supabase y SQLite', en: 'SQL, SQL Server, Supabase and SQLite' }, skills: ['SQL', 'SQL Server', 'Supabase', { es: 'Políticas RLS', en: 'RLS policies' }, 'CRUD', 'SQLite', { es: 'Modelado relacional', en: 'Relational modeling' }] },
  { id: 'bi', icon: 'chart', title: { es: 'Análisis de datos y BI', en: 'Data analysis and BI' }, preview: { es: 'Power BI, Power Query, DAX y Excel', en: 'Power BI, Power Query, DAX and Excel' }, skills: ['Power BI', 'Power Query', 'DAX', 'ETL', { es: 'Modelado de datos', en: 'Data modeling' }, 'Excel', 'Google Sheets'] },
  { id: 'tools', icon: 'branch', title: { es: 'Herramientas y automatización', en: 'Tools and automation' }, preview: { es: 'Git, Playwright, Vercel y Apps Script', en: 'Git, Playwright, Vercel and Apps Script' }, skills: [{ es: 'Git y GitHub', en: 'Git & GitHub' }, 'Playwright', 'Vitest', 'Vercel', 'Google Apps Script', 'AWS'] },
  { id: 'ai', icon: 'spark', title: { es: 'Desarrollo asistido por IA', en: 'AI-assisted development' }, preview: { es: 'Claude Code, Codex, agentes y MCP', en: 'Claude Code, Codex, agents and MCP' }, skills: ['Claude Code', 'OpenAI Codex', { es: 'Agentes y subagentes', en: 'Agents & subagents' }, 'MCP', { es: 'Skills, Plugins y Hooks', en: 'Skills, Plugins & Hooks' }] },
];

export const journey = {
  title: { es: 'Mi recorrido.', en: 'My journey.' },
  subtitle: { es: 'Formación y experiencia laboral, de lo más reciente a lo primero.', en: 'Education and work experience, from most recent to earliest.' },
  filters: [
    { id: 'all', label: { es: 'Todo', en: 'All' } },
    { id: 'work', label: { es: 'Trabajo', en: 'Work' } },
    { id: 'study', label: { es: 'Formación', en: 'Education' } },
  ],
  items: [
    { id: 'glowside', type: 'work', period: { es: 'Dic. 2024 — Mar. 2025', en: 'Dec 2024 — Mar 2025' }, title: 'Estética GLOWSIDE', role: { es: 'Secretaría y recepción', en: 'Front desk and administration' }, description: { es: 'Atención al cliente, gestión de agenda y coordinación de turnos. Gestión administrativa y comunicación con pacientes y equipo interno.', en: 'Customer service, calendar management and appointment scheduling. Administrative support and communication with patients and staff.' }, related: { project: 'glowside', label: { es: 'Proyecto relacionado: Glowside', en: 'Related project: Glowside' } } },
    { id: 'utn', type: 'study', period: { es: '2023 — Actualidad', en: '2023 — Present' }, title: { es: 'Ingeniería en Sistemas de Información', en: 'Information Systems Engineering' }, role: 'UTN · Facultad Regional Córdoba', description: { es: 'Cursando 5.º año, con promedio académico de 9,0.', en: 'Currently in 5th year, with a 9.0 grade average.' } },
    { id: 'school', type: 'study', period: { es: 'Finalizado en 2022', en: 'Completed in 2022' }, title: { es: 'Bachiller con Orientación en Informática', en: 'High school diploma, Computer Science track' }, role: 'Instituto Nuestra Señora del Valle', description: { es: 'Ese mismo año obtuve la certificación en lenguaje Python del Consejo Profesional de Ciencias Informáticas.', en: 'That same year I earned a Python certification from the Córdoba IT Professional Council.' } },
    { id: 'cambridge', type: 'study', period: '2021', title: 'First Certificate in English', role: 'Cambridge University', description: { es: 'Nivel B2 de inglés.', en: 'B2 English level.' } },
    { id: 'adansia', type: 'work', period: { es: 'Mar. 2020 — Dic. 2025', en: 'Mar 2020 — Dec 2025' }, title: 'Estudio Contable Adansia', role: { es: 'Auxiliar administrativo contable', en: 'Accounting administrative assistant' }, description: { es: 'Conciliaciones contables, análisis y control de datos con Excel. Validación de documentación, manejo de información sensible y presentaciones ante plataformas oficiales.', en: 'Account reconciliations, data analysis and checks in Excel. Document validation, handling sensitive information and filings on government platforms.' }, related: { project: 'libros-iva', label: { es: 'Proyecto relacionado: Automatización libros IVA', en: 'Related project: VAT ledger automation' } } },
  ],
};
