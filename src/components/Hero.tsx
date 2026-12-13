import illustration from '../assets/assemblage.svg';
import type { Content } from '../content/types';
import { MailLink } from './MailLink';

export function Hero({ hero }: { hero: Content['hero'] }) {
	return (
		<section className="hero wrap">
			<div>
				<h1>
					{hero.title[0]}
					<br />
					{hero.title[1]}
				</h1>
				<p className="hero__lead">{hero.lead}</p>
				<p className="hero__intro">{hero.intro}</p>
				<div className="hero__actions">
					<a className="button" href={hero.cvFile} download>
						{hero.downloadCv}
					</a>
					<MailLink />
				</div>
			</div>
			<div className="hero__art">
				<img src={illustration} width={1210} height={1290} alt={hero.illustration} />
			</div>
		</section>
	);
}
