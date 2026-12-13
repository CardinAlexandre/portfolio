import { EMAIL } from '../content/links';

export function MailLink({ className = 'link' }: { className?: string }) {
	return (
		<a className={className} href={`mailto:${EMAIL}`}>
			{EMAIL}
		</a>
	);
}
