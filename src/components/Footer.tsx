import type { Content } from '../content/types';
import { pathTo } from '../routes';

export function Footer({ content, current = false }: { content: Content; current?: boolean }) {
	return (
		<footer className="footer wrap">
			<span>Alexandre Cardin, Toulouse</span>
			<a href={pathTo('legal', content.lang)} aria-current={current ? 'page' : undefined}>
				{content.legal.title}
			</a>
		</footer>
	);
}
