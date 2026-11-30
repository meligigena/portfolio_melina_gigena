// Lets other sections (skills, journey) ask the project gallery to bring a project into view.
export const SHOW_PROJECT_EVENT = 'portfolio:show-project';

export function showProject(id) {
  window.dispatchEvent(new CustomEvent(SHOW_PROJECT_EVENT, { detail: { id } }));
}
