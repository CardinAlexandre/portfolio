import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contents } from './content';
import { pages, render } from './entry-server';
import { findRoute, routes, SITE_URL } from './routes';

const hrefs = (html: string) => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((match) => match[1]!);

describe.each(pages)('page $path', ({ path }) => {
	const { app, head } = render(path);

	it('a un titre et un seul h1', () => {
		expect(head).toMatch(/<title>.+<\/title>/);
		expect(app.match(/<h1/g)).toHaveLength(1);
	});

	it('n’a aucun lien interne cassé', () => {
		for (const href of hrefs(app)) {
			if (href.startsWith('#')) expect(app, href).toContain(`id="${href.slice(1)}"`);
			else if (href.startsWith('/')) expect(findRoute(href) ?? existsSync(`public${href}`), href).toBeTruthy();
		}
	});
});

it('reconnaît une adresse avec ou sans barre finale', () => {
	expect(findRoute('/en')?.lang).toBe('en');
	expect(findRoute('/en/index.html')?.lang).toBe('en');
	expect(findRoute('/inconnue')).toBeUndefined();
});

it('garde le même nombre d’éléments en français et en anglais', () => {
	const { fr, en } = contents;
	expect(en.path.steps.length).toBe(fr.path.steps.length);
	expect(en.work.jobs.map((job) => job.tags.length)).toEqual(fr.work.jobs.map((job) => job.tags.length));
	expect(en.others.projects.map((project) => project.url)).toEqual(fr.others.projects.map((project) => project.url));
	expect(en.legal.sections.length).toBe(fr.legal.sections.length);
});

it('liste toutes les pages dans le sitemap', () => {
	const sitemap = readFileSync('public/sitemap.xml', 'utf8');
	for (const { path } of routes) expect(sitemap).toContain(`<loc>${SITE_URL}${path}</loc>`);
});
