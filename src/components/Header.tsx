import type { ReactNode } from 'react';
import type { Content } from '../content/types';

export function Header({ content, children }: { content: Content; children?: ReactNode }) {
	return (
		<header className="header wrap">
			<a className="header__name" href="/">
				Alexandre Cardin
			</a>
			<nav className="nav" aria-label={content.nav.label}>
				{children}
			</nav>
		</header>
	);
}
