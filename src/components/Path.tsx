import type { Content } from '../content/types';

export function Path({ path }: { path: Content['path'] }) {
	return (
		<section className="path wrap" id="path">
			<h2>{path.title}</h2>
			<dl className="path__list">
				{path.steps.map((step) => (
					<div className="path__row" key={step.date}>
						<dt>{step.date}</dt>
						<dd>
							<strong className={step.material}>{step.name}</strong> {step.text}
						</dd>
					</div>
				))}
			</dl>
			<p className="path__more">{path.more}</p>
		</section>
	);
}
