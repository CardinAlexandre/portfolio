export type Lang = 'fr' | 'en';
export type PageName = 'home' | 'legal';

export interface Route {
	path: string;
	lang: Lang;
	page: PageName;
}

export const SITE_URL = 'https://welcome.cardinalexandre.fr';
export const NOT_FOUND_PATH = '/404.html';

export const routes: Route[] = [
	{ path: '/', lang: 'fr', page: 'home' },
	{ path: '/en/', lang: 'en', page: 'home' },
	{ path: '/mentions-legales/', lang: 'fr', page: 'legal' },
	{ path: '/en/legal-notice/', lang: 'en', page: 'legal' },
];

/** Accepte aussi une adresse sans barre finale, ou terminée par index.html. */
export function findRoute(path: string): Route | undefined {
	const normalized = path.replace(/index\.html$/, '').replace(/\/*$/, '/');
	return routes.find((route) => route.path === normalized);
}

export function pathTo(page: PageName, lang: Lang): string {
	return routes.find((route) => route.page === page && route.lang === lang)!.path;
}

export function otherLang(lang: Lang): Lang {
	return lang === 'fr' ? 'en' : 'fr';
}
