// What each project shows in the 3D section, shared by both versions of the site.
export function projectItem(project, t, { status = false } = {}) {
  const more = { es: 'Ver cómo está hecho', en: 'See how it’s built' };
  let result;
  if (project.result) result = { valor: `${project.result.before} → ${project.result.after}`, hablado: t(project.resultSpoken), detalle: t(project.resultLabel) };
  else if (project.metric) result = { valor: t(project.metric.value), hablado: t(project.metric.value), detalle: t(project.metric.label) };
  return {
    id: project.id,
    categoria: status ? `${t(project.category)} · ${t(project.status)}` : t(project.category),
    titulo: t(project.title),
    descripcion: t(project.description),
    resultado: result,
    demo: project.url && { texto: project.linkLabel ? t(project.linkLabel) : t({ es: 'Ver sitio', en: 'Visit site' }), href: project.url },
    detalle: { texto: t(project.detailLabel || more), href: project.detailURL },
    tecnologias: project.technologies.map((technology) => t(technology)),
    ia: project.aiAgent && `${project.aiAgent} · ${t({ es: 'agente de IA', en: 'AI agent' })}`,
  };
}
