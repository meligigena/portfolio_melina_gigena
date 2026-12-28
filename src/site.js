// The site has two versions: the main page ("/", the CV) and the one for clients ("/portfolio").
// Moving between pages always reloads, so the version is known once per visit.
export const CLIENTS_PATH = '/portfolio';
export const currentPath = window.location.pathname.replace(/\/$/, '');
export const isClients = currentPath === CLIENTS_PATH || currentPath.startsWith(`${CLIENTS_PATH}/`);

// Where "home" links go: each version always returns to itself.
export const homePath = isClients ? CLIENTS_PATH : '/';
