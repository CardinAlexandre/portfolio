import type { ReactNode } from 'react';

export type Material = 'metal' | 'wood' | 'code';

export interface Content {
	nav: { label: string; skip: string; home: string; path: string; work: string; project: string; contact: string };
	hero: { title: [string, string]; lead: string; intro: ReactNode; downloadCv: string; cvFile: string; illustration: string };
	path: { title: string; steps: { date: string; name: string; text: string; material?: Material }[]; more: string };
}
