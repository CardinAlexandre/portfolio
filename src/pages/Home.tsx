import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Path } from '../components/Path';
import { Work } from '../components/Work';
import type { Content } from '../content/types';

export function Home({ content }: { content: Content }) {
	return (
		<>
			<a className="skip" href="#content">
				{content.nav.skip}
			</a>
			<Header content={content}>
				<a href="#path">{content.nav.path}</a>
				<a href="#work">{content.nav.work}</a>
			</Header>
			<main id="content">
				<Hero hero={content.hero} />
				<Path path={content.path} />
				<Work work={content.work} />
			</main>
			<Footer />
		</>
	);
}
