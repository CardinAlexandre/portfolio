import { CV_FR } from './links';
import type { Content } from './types';

export const fr: Content = {
	nav: {
		label: 'Navigation principale',
		skip: 'Aller au contenu',
		home: 'Accueil',
		path: 'Parcours',
		work: 'Expérience',
		project: 'Projet',
		contact: 'Contact',
	},
	hero: {
		title: ['Bonjour,', 'je suis Alexandre.'],
		lead: 'Ingénieur logiciel .NET et React à Toulouse. Avant le code, j’ai travaillé le métal, puis le bois.',
		intro:
			'Chez Viveris, je développe un système de gestion de flotte industriel et je co-pilote la qualité logicielle de l’équipe. 5 ans d’expérience en C#/.NET et React/TypeScript.',
		downloadCv: 'Télécharger le CV',
		cvFile: CV_FR,
		illustration:
			'Trois matières assemblées : une tôle soudée, une planche taillée en queues d’aronde et des lignes de code.',
	},
};
