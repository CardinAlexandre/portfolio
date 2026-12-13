import sansFont from '../assets/fonts/hanken-grotesk-latin.woff2';
import serifFont from '../assets/fonts/young-serif-latin.woff2';
import { contents } from '../content';
import { EMAIL, GITHUB, LINKEDIN } from '../content/links';
import type { Content } from '../content/types';
import { findRoute, otherLang, pathTo, SITE_URL } from '../routes';

const LOCALES = { fr: 'fr_FR', en: 'en_GB' };

function person(content: Content, url: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Alexandre Cardin',
		jobTitle: content.meta.jobTitle,
		url,
		email: `mailto:${EMAIL}`,
		address: { '@type': 'PostalAddress', addressLocality: 'Toulouse', addressCountry: 'FR' },
		worksFor: { '@type': 'Organization', name: 'Viveris' },
		sameAs: [LINKEDIN, GITHUB],
	};
}

function Share({ content, url }: { content: Content; url: string }) {
	const { meta, lang } = content;
	return (
		<>
			<meta property="og:type" content="website" />
			<meta property="og:url" content={url} />
			<meta property="og:locale" content={LOCALES[lang]} />
			<meta property="og:locale:alternate" content={LOCALES[otherLang(lang)]} />
			<meta property="og:title" content={meta.shareTitle} />
			<meta property="og:description" content={meta.shareDescription} />
			<meta property="og:image" content={`${SITE_URL}/og.png`} />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta name="twitter:card" content="summary_large_image" />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person(content, url)) }} />
		</>
	);
}

/** Balises <head> propres à chaque page, écrites au build. */
export function Head({ path }: { path: string }) {
	const fonts = [serifFont, sansFont].map((href) => (
		<link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="" />
	));

	const route = findRoute(path);
	if (!route) {
		return (
			<>
				<title>Page introuvable, Alexandre Cardin</title>
				<meta name="robots" content="noindex" />
				{fonts}
			</>
		);
	}

	const content = contents[route.lang];
	const url = SITE_URL + route.path;
	const isHome = route.page === 'home';
	return (
		<>
			<title>{isHome ? content.meta.title : content.legal.metaTitle}</title>
			<meta name="description" content={isHome ? content.meta.description : content.legal.metaDescription} />
			<link rel="canonical" href={url} />
			<link rel="alternate" hrefLang="fr" href={SITE_URL + pathTo(route.page, 'fr')} />
			<link rel="alternate" hrefLang="en" href={SITE_URL + pathTo(route.page, 'en')} />
			<link rel="alternate" hrefLang="x-default" href={SITE_URL + pathTo(route.page, 'fr')} />
			{fonts}
			{isHome && <Share content={content} url={url} />}
		</>
	);
}
