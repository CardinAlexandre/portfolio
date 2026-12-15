import type { Content } from '../content/types';

export function Others({ others }: { others: Content['others'] }) {
	return (
		<section className="others wrap">
			<h2>{others.title}</h2>
			<ul className="others__list">
				{others.projects.map((project) => (
					<li key={project.name}>
						<h3>{project.name}</h3>
						<p>{project.text}</p>
						<a className="link" href={project.url}>
							{project.link}
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}
