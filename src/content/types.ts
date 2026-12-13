import type { ReactNode } from 'react';

export interface Content {
	nav: { label: string; skip: string; home: string; path: string; work: string; project: string; contact: string };
	hero: { title: [string, string]; lead: string; intro: ReactNode; downloadCv: string; cvFile: string; illustration: string };
}
