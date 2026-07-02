// Résout un lien d'ancre ("#services") vers la bonne cible selon la page
// courante : sur l'accueil on scrolle directement, ailleurs on revient
// d'abord à l'accueil avant de scroller ("/#services").
export function sectionHref(hash: `#${string}`, isHome: boolean): string {
  if (hash === "#accueil") return isHome ? hash : "/";
  return isHome ? hash : `/${hash}`;
}
