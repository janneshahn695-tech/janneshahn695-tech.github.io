export const routes = new Set(['start','rezepte','deko','hilfe','kalender','spiele','woerter','texte','verwaltung','sicherung','info','lizenzen']);
export function resolveRoute(hash) { try {const route=decodeURIComponent(String(hash??'').replace(/^#/, '')||'start');return routes.has(route)?route:'start';}catch{return 'start';} }

const administrationRoutes = new Set(['verwaltung','sicherung','info']);
export function isAdministrationRoute(route) { return administrationRoutes.has(route); }
// Deliberate-entry guard only: no authentication claim, storage or personal data mutation.
export function createAdministrationAccess() {
 let open=false;
 return {
  get isOpen(){ return open; },
  visit(route){ if(!isAdministrationRoute(route))open=false; },
  open(){ open=true; }
 };
}
