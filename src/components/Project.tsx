import { GITHUB } from '../content/links';
import type { Content } from '../content/types';

export function Project({ project }: { project: Content['project'] }) {
	return (
		<section className="project wrap" id="project">
			<div>
				<h2>{project.title}</h2>
				<p>{project.text}</p>
				<a className="link" href={`${GITHUB}/eLibrary`}>
					{project.link}
				</a>
			</div>
			<ul className="stack" aria-label={project.stackLabel}>
				<li className="stack__ui">React</li>
				<li className="stack__ui">Angular</li>
				<li>{project.gateway}</li>
				<li className="stack__core">{project.services}</li>
				<li className="stack__data">SQL Server</li>
				<li className="stack__data">Redis</li>
				<li className="stack__data">RabbitMQ</li>
			</ul>
		</section>
	);
}
