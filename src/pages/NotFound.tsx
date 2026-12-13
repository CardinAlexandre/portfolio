import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { contents } from '../content';
import { pathTo } from '../routes';

/** Page servie par nginx pour toute adresse inconnue, donc dans les deux langues. */
export function NotFound() {
	const content = contents.fr;
	return (
		<>
			<Header content={content} page="home">
				<a href={pathTo('home', 'fr')}>{content.nav.home}</a>
			</Header>
			<main className="page wrap">
				<h1>Cette page n’existe pas</h1>
				<p>
					L’adresse est peut-être erronée, ou la page a été retirée.{' '}
					<a className="link" href={pathTo('home', 'fr')}>
						Revenir à l’accueil
					</a>
				</p>
				<p lang="en">
					This page does not exist.{' '}
					<a className="link" href={pathTo('home', 'en')}>
						Go to the home page
					</a>
				</p>
			</main>
			<Footer content={content} />
		</>
	);
}
