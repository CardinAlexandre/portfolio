import { contents } from './content';
import { Home } from './pages/Home';
import { findRoute } from './routes';

export function App({ path }: { path: string }) {
	const lang = findRoute(path)?.lang ?? 'fr';
	return <Home content={contents[lang]} />;
}
