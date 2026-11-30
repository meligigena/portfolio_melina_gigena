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
  { id: 'web', icon: 'code', title: { es: 'Desarrollo web', en: 'Web development' }, skills: [
    { name: 'React', projects: ['glowside', 'sol-fanara'] },
    { name: 'Next.js', projects: ['glowside'] },
    { name: 'TypeScript', projects: ['glowside'] },
    { name: 'JavaScript', projects: ['sol-fanara', 'invitacion'] },
    { name: 'HTML5 y CSS3', label: { en: 'HTML5 & CSS3' }, projects: ['invitacion', 'sol-fanara', 'glowside'] },
    { name: 'Tailwind CSS', projects: ['glowside'] },
    { name: 'Vite', projects: ['sol-fanara'] },
    { name: 'GSAP', projects: ['sol-fanara'] },
  ] },
  { id: 'backend', icon: 'layers', title: { es: 'Software y backend', en: 'Software and backend' }, skills: [
    { name: 'C#', projects: ['academicos'] },
    { name: 'Java', projects: [] },
    { name: 'Python', projects: [] },
    { name: 'Node.js', projects: ['invitacion'] },
    { name: 'APIs REST', label: { en: 'REST APIs' }, projects: ['invitacion'] },
    { name: 'POO y SOLID', label: { en: 'OOP & SOLID' }, projects: ['academicos'] },
    { name: 'Arquitectura en capas', label: { en: 'Layered architecture' }, projects: ['academicos'] },
    { name: 'Reglas de negocio', label: { en: 'Business rules' }, projects: ['glowside'] },
  ] },
  { id: 'data', icon: 'database', title: { es: 'Bases de datos', en: 'Databases' }, skills: [
    { name: 'SQL', projects: ['academicos', 'sol-fanara'] },
    { name: 'SQL Server', projects: ['academicos'] },
    { name: 'Supabase', projects: ['sol-fanara'] },
    { name: 'Políticas RLS', label: { en: 'RLS policies' }, projects: ['sol-fanara'] },
    { name: 'CRUD', projects: ['academicos', 'sol-fanara'] },
    { name: 'SQLite', projects: [] },
  ] },
  { id: 'bi', icon: 'chart', title: { es: 'Análisis de datos y BI', en: 'Data analysis and BI' }, skills: [
    { name: 'Power BI', projects: ['power-bi'] },
    { name: 'Power Query', projects: ['power-bi'] },
    { name: 'DAX', projects: ['power-bi'] },
    { name: 'ETL', projects: [] },
    { name: 'Modelado de datos', label: { en: 'Data modeling' }, projects: [] },
    { name: 'Excel', projects: [] },
    { name: 'Google Sheets', projects: ['invitacion'] },
  ] },
  { id: 'tools', icon: 'branch', title: { es: 'Herramientas y automatización', en: 'Tools and automation' }, skills: [
    { name: 'Git y GitHub', label: { en: 'Git & GitHub' }, projects: ['glowside', 'sol-fanara', 'invitacion'] },
    { name: 'Playwright', projects: ['glowside'] },
    { name: 'Vitest', projects: ['glowside'] },
    { name: 'Vercel', projects: ['glowside', 'sol-fanara', 'invitacion'] },
    { name: 'Google Apps Script', projects: ['invitacion'] },
    { name: 'AWS', projects: [] },
  ] },
  { id: 'ai', icon: 'spark', title: { es: 'Desarrollo asistido por IA', en: 'AI-assisted development' }, skills: [
    { name: 'Claude Code', projects: [] },
    { name: 'OpenAI Codex', projects: [] },
    { name: 'Agentes y subagentes', label: { en: 'Agents & subagents' }, projects: [] },
    { name: 'MCP', projects: [] },
    { name: 'Skills, Plugins y Hooks', label: { en: 'Skills, Plugins & Hooks' }, projects: [] },
  ] },
];

// Where a skill has no project yet, explain where it comes from instead of leaving the panel empty.
export const skillOrigins = {
  Java: { es: 'Materias de la carrera en UTN.', en: 'University coursework at UTN.' },
  Python: { es: 'Certificación del Consejo Profesional de Ciencias Informáticas (2022).', en: 'Certified by the Córdoba IT Professional Council (2022).' },
  SQLite: { es: 'Proyectos académicos y de práctica.', en: 'Academic and practice projects.' },
  ETL: { es: 'Curso de Power BI Desktop, en curso.', en: 'Power BI Desktop course, in progress.' },
  'Modelado de datos': { es: 'Curso de Power BI Desktop y materias de la carrera.', en: 'Power BI Desktop course and university coursework.' },
  Excel: { es: 'Uso diario en el Estudio Contable Adansia: conciliaciones, control y análisis de datos.', en: 'Daily use at Adansia accounting firm: reconciliations, data checks and analysis.' },
  AWS: { es: 'AWS Cloud Practitioner Essentials (mayo de 2026).', en: 'AWS Cloud Practitioner Essentials (May 2026).' },
  'Claude Code': { es: 'Desarrollo agéntico: subagentes, MCP, Skills, Hooks y AGENTS.md.', en: 'Agentic development: subagents, MCP, Skills, Hooks and AGENTS.md.' },
  'OpenAI Codex': { es: 'Curso Completo de Codex en Udemy (octubre de 2026).', en: 'Complete Codex course on Udemy (October 2026).' },
  'Agentes y subagentes': { es: 'Orquestación multiagente aplicada a mis proyectos.', en: 'Multi-agent orchestration applied to my projects.' },
  MCP: { es: 'Conexión de herramientas externas a agentes de código.', en: 'Connecting external tools to coding agents.' },
  'Skills, Plugins y Hooks': { es: 'Personalización de flujos de trabajo con agentes.', en: 'Customizing agent workflows.' },
};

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
    { id: 'adansia', type: 'work', period: { es: 'Mar. 2020 — Dic. 2025', en: 'Mar 2020 — Dec 2025' }, title: 'Estudio Contable Adansia', role: { es: 'Auxiliar administrativo contable', en: 'Accounting administrative assistant' }, description: { es: 'Conciliaciones contables, análisis y control de datos con Excel. Validación de documentación, manejo de información sensible y presentaciones ante plataformas oficiales.', en: 'Account reconciliations, data analysis and checks in Excel. Document validation, handling sensitive information and filings on government platforms.' } },
  ],
};
