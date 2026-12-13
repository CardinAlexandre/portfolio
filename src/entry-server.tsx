import { StrictMode } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { App } from './App';
import { Head } from './components/Head';
import { findRoute, NOT_FOUND_PATH, routes } from './routes';

export const pages = [
	...routes.map(({ path }) => ({ path, file: `${path.slice(1)}index.html` })),
	{ path: NOT_FOUND_PATH, file: '404.html' },
];

export function render(path: string) {
	return {
		lang: findRoute(path)?.lang ?? 'fr',
		head: renderToStaticMarkup(<Head path={path} />),
		app: renderToString(
			<StrictMode>
				<App path={path} />
			</StrictMode>,
		),
	};
}
