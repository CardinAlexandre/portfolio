// Écrit une page HTML complète par adresse : le contenu est lisible
// par les moteurs de recherche, et sans JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pages, render } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');

for (const { path, file } of pages) {
	const { lang, head, app } = render(path);
	const html = template
		.replace('<html lang="fr">', () => `<html lang="${lang}">`)
		.replace('<!--head-->', () => head)
		.replace('<!--app-->', () => app);
	const target = join('dist', file);
	await mkdir(dirname(target), { recursive: true });
	await writeFile(target, html);
	console.log(`${path} -> ${target}`);
}

await rm('dist-ssr', { recursive: true });
