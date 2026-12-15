import { MailLink } from '../components/MailLink';
import { ATELIER, CV_FR, GITHUB, MARKETPLACE } from './links';
import type { Content } from './types';

export const fr: Content = {
	lang: 'fr',
	languageName: 'Français',
	meta: {
		title: 'Alexandre Cardin, ingénieur logiciel .NET et React à Toulouse',
		description:
			'Ingénieur logiciel .NET et React à Toulouse, responsable Software Quality chez Viveris. Avant le code, j’ai travaillé le métal, puis le bois.',
		shareTitle: 'Alexandre Cardin, ingénieur logiciel .NET et React',
		shareDescription: 'Avant le code, j’ai travaillé le métal, puis le bois.',
		jobTitle: 'Ingénieur logiciel .NET et React',
	},
	nav: {
		label: 'Navigation principale',
		skip: 'Aller au contenu',
		home: 'Accueil',
		path: 'Parcours',
		work: 'Expérience',
		project: 'Projets',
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
	work: {
		title: 'Expérience',
		tagsLabel: 'Technologies',
		jobs: [
			{
				date: 'Depuis juillet 2024',
				title: 'Ingénieur logiciel, responsable Software Quality',
				company: 'Viveris',
				text: 'Système de gestion de flotte pour un leader mondial des engins de construction. Je développe des fonctionnalités de bout en bout dans une équipe Scrum internationale. Côté qualité, je co-pilote SonarQube, MegaLinter et xUnit, et je mets en place la génération des rapports de tests et de sécurité.',
				tags: ['C#', '.NET', 'React', 'TypeScript', 'gRPC', 'SignalR', 'RabbitMQ', 'DDS', 'Redis', 'Docker'],
			},
			{
				date: '2022 – 2024',
				title: 'Développeur .NET',
				company: 'Illinks',
				text: 'Gestion électronique de documents pour experts-comptables. J’ai intégré l’API Sage 100 pour synchroniser les données comptables, développé les API des liasses fiscales et contribué à la CI/CD.',
				tags: ['C#', '.NET', 'Angular', 'SQL Server', 'Azure', 'Azure DevOps'],
			},
			{
				date: '2020 – 2021',
				title: 'Développeur React en alternance',
				company: 'MaestrIA',
				text: 'Tableaux de bord temps réel pour un centre de supervision en cybersécurité.',
				tags: ['React', 'Redux', 'API REST'],
			},
			{
				date: '2019 – 2020',
				title: 'Développeur fullstack',
				company: 'Freelance',
				text: 'Applications web pour plusieurs clients, de la conception au déploiement.',
				tags: ['Java', 'Spring Boot', 'React'],
			},
		],
		more: 'Certifications : Microsoft Applied Skills, application web ASP.NET Core (2025), et anglais B2 Cambridge.',
	},
	project: {
		title: 'eLibrary, mon projet personnel',
		text: 'Une plateforme de gestion de bibliothèque en microservices .NET 8. Elle a deux interfaces, l’une en React, l’autre en Angular.',
		link: 'Voir le code sur GitHub',
		stackLabel: 'Architecture d’eLibrary, des interfaces aux données',
		gateway: 'Passerelle d’API',
		services: 'Microservices .NET 8',
	},
	others: {
		title: 'Mes petits outils',
		projects: [
			{
				name: 'Atelier',
				text: 'Un optimiseur de découpe pour le travail du bois : on saisit ses pièces, il donne le plan et l’ordre des coupes. En .NET et React.',
				link: 'Essayer Atelier en ligne',
				url: ATELIER,
			},
			{
				name: 'Lingua',
				text: 'Une extension Chrome et une application mobile pour corriger, traduire et reformuler un texte sans quitter la page. En JavaScript, sans serveur.',
				link: 'Voir Lingua sur GitHub',
				url: `${GITHUB}/lingua`,
			},
			{
				name: 'Explorer Search Button',
				text: 'Une extension VS Code qui ajoute un bouton pour chercher un fichier dans l’explorateur. Elle est publiée sur le Marketplace.',
				link: 'Voir l’extension sur le Marketplace',
				url: MARKETPLACE,
			},
		],
	},
	contact: {
		title: 'Écrivez-moi',
		text: 'Pour un poste, une question technique ou un conseil d’ébénisterie.',
		cvFr: 'CV en français',
		cvEn: 'CV en anglais',
	},
	legal: {
		title: 'Mentions légales',
		metaTitle: 'Mentions légales, Alexandre Cardin',
		metaDescription: 'Éditeur, hébergement et données personnelles du site d’Alexandre Cardin.',
		sections: [
			{
				title: 'Éditeur',
				paragraphs: [
					<>
						Ce site est édité à titre personnel par Alexandre Cardin, à Toulouse, qui en est aussi le directeur de la
						publication. Contact{' '}: <MailLink />.
					</>,
				],
			},
			{
				title: 'Hébergement',
				paragraphs: ['Le site est hébergé par son éditeur, sur son propre serveur.'],
			},
			{
				title: 'Données personnelles',
				paragraphs: [
					'Ce site n’utilise ni cookie, ni mesure d’audience, ni service tiers. Le serveur tient des journaux techniques (adresse IP, page demandée, date, navigateur), utiles à la sécurité et au diagnostic des pannes.',
					'Si vous m’écrivez, votre adresse et votre message me servent uniquement à vous répondre. Pour consulter ou faire supprimer vos données, écrivez à la même adresse. Vous pouvez aussi adresser une réclamation à la CNIL.',
				],
			},
			{
				title: 'Polices',
				paragraphs: ['Young Serif et Hanken Grotesk sont distribuées sous licence SIL Open Font License.'],
			},
		],
	},
};
