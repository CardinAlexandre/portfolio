import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import type { Content } from '../content/types';

export function Home({ content }: { content: Content }) {
	return (
		<>
			<a className="skip" href="#content">
				{content.nav.skip}
			</a>
			<Header content={content} />
			<main id="content" />
			<Footer />
		</>
	);
}
