import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import type { Content } from '../content/types';
import { pathTo } from '../routes';

export function Legal({ content }: { content: Content }) {
	return (
		<>
			<Header content={content} page="legal">
				<a href={pathTo('home', content.lang)}>{content.nav.home}</a>
			</Header>
			<main className="page wrap">
				<h1>{content.legal.title}</h1>
				{content.legal.sections.map((section) => (
					<section key={section.title}>
						<h2>{section.title}</h2>
						{section.paragraphs.map((paragraph, index) => (
							<p key={index}>{paragraph}</p>
						))}
					</section>
				))}
			</main>
			<Footer content={content} current />
		</>
	);
}
