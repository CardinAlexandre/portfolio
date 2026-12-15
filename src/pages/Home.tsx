import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Others } from '../components/Others';
import { Path } from '../components/Path';
import { Project } from '../components/Project';
import { Work } from '../components/Work';
import type { Content } from '../content/types';

export function Home({ content }: { content: Content }) {
	return (
		<>
			<a className="skip" href="#content">
				{content.nav.skip}
			</a>
			<Header content={content} page="home">
				<a href="#path">{content.nav.path}</a>
				<a href="#work">{content.nav.work}</a>
				<a href="#project">{content.nav.project}</a>
				<a href="#contact">{content.nav.contact}</a>
			</Header>
			<main id="content">
				<Hero hero={content.hero} />
				<Path path={content.path} />
				<Work work={content.work} />
				<Project project={content.project} />
				<Others others={content.others} />
				<Contact contact={content.contact} />
			</main>
			<Footer content={content} />
		</>
	);
}
