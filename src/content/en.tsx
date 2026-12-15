import { MailLink } from '../components/MailLink';
import { ATELIER, CV_EN, GITHUB, MARKETPLACE } from './links';
import type { Content } from './types';

export const en: Content = {
	lang: 'en',
	languageName: 'English',
	meta: {
		title: 'Alexandre Cardin, .NET and React software engineer in Toulouse',
		description:
			'.NET and React software engineer in Toulouse, France, and Software Quality Lead at Viveris. Before code, I worked with metal, then wood.',
		shareTitle: 'Alexandre Cardin, .NET and React software engineer',
		shareDescription: 'Before code, I worked with metal, then wood.',
		jobTitle: '.NET and React software engineer',
	},
	nav: {
		label: 'Main navigation',
		skip: 'Skip to content',
		home: 'Home',
		path: 'Background',
		work: 'Experience',
		project: 'Projects',
		contact: 'Contact',
	},
	hero: {
		title: ['Hello,', 'I’m Alexandre.'],
		lead: '.NET and React software engineer in Toulouse, France. Before code, I worked with metal, then wood.',
		intro: (
			<>
				At Viveris, I develop an industrial fleet management system and <span className="nowrap">co-lead</span> software
				quality for the team. 5{' '}years of experience in C#/.NET and React/TypeScript.
			</>
		),
		downloadCv: 'Download my CV',
		cvFile: CV_EN,
		illustration:
			'Three materials joined together: a welded steel plate, a dovetailed wooden board and lines of code.',
	},
	path: {
		title: 'My background in four lines',
		steps: [
			{
				date: '2010 – 2011',
				name: 'Metal.',
				material: 'metal',
				text: 'Shipbuilding boilermaker at Piriou, as an apprentice with the Compagnons du Devoir.',
			},
			{
				date: '2015 – 2018',
				name: 'Wood.',
				material: 'wood',
				text: 'Three years of cabinetmaking in Quebec, designing and building furniture.',
			},
			{
				date: '2018 – 2021',
				name: 'Code.',
				material: 'code',
				text: 'The 42 Piscine, Wild Code School, then a bachelor’s-level apprenticeship in Toulouse.',
			},
			{
				date: 'Since 2022',
				name: 'Today.',
				text: '.NET developer at Illinks, then software engineer at Viveris.',
			},
		],
		more: 'The rest of the time: basketball, tennis, motorbikes and hiking.',
	},
	work: {
		title: 'Experience',
		tagsLabel: 'Technologies',
		jobs: [
			{
				date: 'Since July 2024',
				title: 'Software Engineer, Software Quality Lead',
				company: 'Viveris',
				text: 'Fleet management system for a world leader in construction machinery. I build features end to end in an international Scrum team. On the quality side, I co-lead SonarQube, MegaLinter and xUnit, and I am setting up the generation of test and security reports.',
				tags: ['C#', '.NET', 'React', 'TypeScript', 'gRPC', 'SignalR', 'RabbitMQ', 'DDS', 'Redis', 'Docker'],
			},
			{
				date: '2022 – 2024',
				title: '.NET Developer',
				company: 'Illinks',
				text: 'Document management for accountants. I integrated the Sage 100 API to sync accounting data, built the tax return APIs and contributed to CI/CD.',
				tags: ['C#', '.NET', 'Angular', 'SQL Server', 'Azure', 'Azure DevOps'],
			},
			{
				date: '2020 – 2021',
				title: 'React Developer, apprenticeship',
				company: 'MaestrIA',
				text: 'Real-time dashboards for a cybersecurity operations center.',
				tags: ['React', 'Redux', 'REST API'],
			},
			{
				date: '2019 – 2020',
				title: 'Full-Stack Developer',
				company: 'Freelance',
				text: 'Web applications for several clients, from design to deployment.',
				tags: ['Java', 'Spring Boot', 'React'],
			},
		],
		more: 'Certifications: Microsoft Applied Skills, ASP.NET Core web app (2025), and Cambridge B2 English.',
	},
	project: {
		title: 'eLibrary, my personal project',
		text: 'A library management platform built with .NET 8 microservices. It has two front ends, one in React, the other in Angular.',
		link: 'View the code on GitHub',
		stackLabel: 'eLibrary architecture, from front ends to data',
		gateway: 'API gateway',
		services: '.NET 8 microservices',
	},
	others: {
		title: 'Small tools I made',
		projects: [
			{
				name: 'Atelier',
				text: 'A cut list optimizer for woodworkers: enter your parts, get the plan and the order of the cuts. In .NET and React.',
				link: 'Try Atelier online',
				url: ATELIER,
			},
			{
				name: 'Lingua',
				text: 'A Chrome extension and mobile app to correct, translate and rewrite text without leaving the page. In JavaScript, with no backend.',
				link: 'View Lingua on GitHub',
				url: `${GITHUB}/lingua`,
			},
			{
				name: 'Explorer Search Button',
				text: 'A VS Code extension that adds a button to search for a file in the Explorer. It is published on the Marketplace.',
				link: 'View the extension on the Marketplace',
				url: MARKETPLACE,
			},
		],
	},
	contact: {
		title: 'Write to me',
		text: 'About a job, a technical question or some cabinetmaking advice.',
		cvFr: 'CV in French',
		cvEn: 'CV in English',
	},
	legal: {
		title: 'Legal notice',
		metaTitle: 'Legal notice, Alexandre Cardin',
		metaDescription: 'Publisher, hosting and personal data for Alexandre Cardin’s website.',
		sections: [
			{
				title: 'Publisher',
				paragraphs: [
					<>
						This is a personal website published by Alexandre Cardin, in Toulouse, France, who is also its publication
						director. Contact: <MailLink />.
					</>,
				],
			},
			{
				title: 'Hosting',
				paragraphs: ['The website is hosted by its publisher, on a personal server.'],
			},
			{
				title: 'Personal data',
				paragraphs: [
					'This website uses no cookies, no analytics and no third-party services. The server keeps technical logs (IP address, requested page, date, browser), used for security and troubleshooting.',
					'If you write to me, your address and message are only used to answer you. To access or delete your data, write to the same address. You can also lodge a complaint with the CNIL, the French data protection authority.',
				],
			},
			{
				title: 'Fonts',
				paragraphs: ['Young Serif and Hanken Grotesk are distributed under the SIL Open Font License.'],
			},
		],
	},
};
