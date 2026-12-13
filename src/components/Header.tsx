import type { ReactNode } from 'react';
import { contents } from '../content';
import type { Content } from '../content/types';
import { otherLang, type PageName, pathTo } from '../routes';

interface HeaderProps {
	content: Content;
	page: PageName;
	children: ReactNode;
}

export function Header({ content, page, children }: HeaderProps) {
	const other = otherLang(content.lang);
	return (
		<header className="header wrap">
			<a className="header__name" href={pathTo('home', content.lang)}>
				Alexandre Cardin
			</a>
			<nav className="nav" aria-label={content.nav.label}>
				{children}
				<a className="nav__lang" href={pathTo(page, other)} lang={other} hrefLang={other}>
					{contents[other].languageName}
				</a>
			</nav>
		</header>
	);
}
