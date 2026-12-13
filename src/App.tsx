import { contents } from './content';
import { Home } from './pages/Home';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { findRoute } from './routes';

export function App({ path }: { path: string }) {
	const route = findRoute(path);
	if (!route) return <NotFound />;

	const content = contents[route.lang];
	return route.page === 'home' ? <Home content={content} /> : <Legal content={content} />;
}
