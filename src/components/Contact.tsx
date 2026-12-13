import { CV_EN, CV_FR, GITHUB, LINKEDIN } from '../content/links';
import type { Content } from '../content/types';
import { MailLink } from './MailLink';

export function Contact({ contact }: { contact: Content['contact'] }) {
	return (
		<section className="contact" id="contact">
			<div className="wrap">
				<h2>{contact.title}</h2>
				<p>{contact.text}</p>
				<MailLink className="contact__mail" />
				<ul className="contact__links">
					<li>
						<a href={LINKEDIN}>LinkedIn</a>
					</li>
					<li>
						<a href={GITHUB}>GitHub</a>
					</li>
					<li>
						<a href={CV_FR} hrefLang="fr">
							{contact.cvFr}
						</a>
					</li>
					<li>
						<a href={CV_EN} hrefLang="en">
							{contact.cvEn}
						</a>
					</li>
				</ul>
			</div>
		</section>
	);
}
