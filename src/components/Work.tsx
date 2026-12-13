import type { Content, Job } from '../content/types';

function JobItem({ job, tagsLabel }: { job: Job; tagsLabel: string }) {
	return (
		<li className="job">
			<p className="job__date">{job.date}</p>
			<div>
				<h3>{job.title}</h3>
				<p className="job__company">{job.company}</p>
				<p className="job__text">{job.text}</p>
				<ul className="tags" aria-label={tagsLabel}>
					{job.tags.map((tag) => (
						<li key={tag}>{tag}</li>
					))}
				</ul>
			</div>
		</li>
	);
}

export function Work({ work }: { work: Content['work'] }) {
	return (
		<section className="work" id="work">
			<div className="wrap">
				<h2>{work.title}</h2>
				<ol className="work__list">
					{work.jobs.map((job) => (
						<JobItem key={job.date} job={job} tagsLabel={work.tagsLabel} />
					))}
				</ol>
				<p className="work__more">{work.more}</p>
			</div>
		</section>
	);
}
