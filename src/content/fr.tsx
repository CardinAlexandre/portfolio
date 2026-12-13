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
	path: {
		title: 'Mon parcours en quatre lignes',
		steps: [
			{
				date: '2010 – 2011',
				name: 'Le métal.',
				material: 'metal',
				text: 'Chaudronnier en construction navale chez Piriou, en alternance avec les Compagnons du Devoir.',
			},
			{
				date: '2015 – 2018',
				name: 'Le bois.',
				material: 'wood',
				text: 'Trois ans d’ébénisterie au Québec, à concevoir et fabriquer du mobilier.',
			},
			{
				date: '2018 – 2021',
				name: 'Le code.',
				material: 'code',
				text: 'Piscine de 42, Wild Code School, puis une licence en alternance à Toulouse.',
			},
			{
				date: 'Depuis 2022',
				name: 'Aujourd’hui.',
				text: 'Développeur .NET chez Illinks, puis ingénieur logiciel chez Viveris.',
			},
		],
		more: 'Le reste du temps : basket, tennis, moto et randonnée.',
	},
};
