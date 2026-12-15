import type { ReactNode } from 'react';
import type { Lang } from '../routes';

export type Material = 'metal' | 'wood' | 'code';

export interface Job {
	date: string;
	title: string;
	company: string;
	text: string;
	tags: string[];
}

export interface Content {
	lang: Lang;
	languageName: string;
	meta: { title: string; description: string; shareTitle: string; shareDescription: string; jobTitle: string };
	nav: { label: string; skip: string; home: string; path: string; work: string; project: string; contact: string };
	hero: { title: [string, string]; lead: string; intro: ReactNode; downloadCv: string; cvFile: string; illustration: string };
	path: { title: string; steps: { date: string; name: string; text: string; material?: Material }[]; more: string };
	work: { title: string; tagsLabel: string; jobs: Job[]; more: string };
	project: { title: string; text: string; link: string; stackLabel: string; gateway: string; services: string };
	others: { title: string; projects: { name: string; text: string; link: string; url: string }[] };
	contact: { title: string; text: string; cvFr: string; cvEn: string };
	legal: {
		title: string;
		metaTitle: string;
		metaDescription: string;
		sections: { title: string; paragraphs: ReactNode[] }[];
	};
}
