// Sources : API publique Discord (invite « graven », 28 nov. 2026), README du dépôt
// GravenDev/OmniBot, page de l'organisation GitHub GravenDev.

export const SITE_URL = 'https://gravendev.com';
export const DISCORD_INVITE = 'https://discord.gg/graven';
export const OMNIBOT_REPO = 'https://github.com/GravenDev/OmniBot';
export const OMNIBOT_DOCS = 'https://gravendev.github.io/OmniBot/';
export const ORG_GITHUB = 'https://github.com/GravenDev';
/** Logo OmniBot (dossier static/), utilisé dans le hero et comme og:image. */
export const OMNIBOT_LOGO = '/logo-omnibot.png';
/** Bannière 1200×630 (dossier static/), og:image de l'accueil et preview sociale GitHub. */
export const SOCIAL_PREVIEW = '/social-preview.png';

/** Valeurs de repli si l'API Discord est injoignable depuis le navigateur. */
export const FALLBACK_STATS = {
	members: 13184,
	online: 1911
};

export type Topic = {
	title: string;
	description: string;
	tone: 'primary' | 'green' | 'secondary' | 'violet';
};

export const TOPICS: Topic[] = [
	{
		title: 'Entraide au quotidien',
		description:
			 "Une question, un bug, une erreur incompréhensible ? Posez-la. Des gens répondent, en français, sans vous faire sentir que votre problème est « trop simple ».",
		tone: 'primary'
	},
	{
		title: 'Python, Java, Web…',
		description:
			 'Les langages de programmation les plus actifs du serveur, mais toutes les technos ont leur salon : C, C++, bases de données, réseaux, systèmes, développement mobile.',
		tone: 'green'
	},
	{
		title: 'Partage de projets',
		description:
			 "Vitrine de projets, revues de code, retours d'expérience. Vos travaux trouvent ici une oreille technique et des conseils concrets.",
		tone: 'secondary'
	},
	{
		title: 'Actualité & culture dev',
		description:
			 "Veille technologique, articles, événements et débats. L'info qui compte pour les développeurs, filtrée par la communauté.",
		tone: 'violet'
	}
];

export type Message = {
	author: string;
	color: string;
	time: string;
	content: (string | { code: string })[];
};

/** Échange type du serveur : entraide sur un bug Python. */
export const CHAT_EXAMPLE: Message[] = [
	{
		author: 'Léa',
		color: 'var(--color-graven)',
		time: '14:02',
		content: [
			"Bonjour, mon script plante avec ",
			{ code: "TypeError: 'NoneType' object is not iterable" },
			', alors que ma liste est censée être vide…'
		]
	},
	{
		author: 'Karim',
		color: 'var(--color-green-code)',
		time: '14:03',
		content: [
			"Regarde ta fonction ",
			{ code: 'get_items()' },
			' : tu ne renvoie rien dans le cas d’erreur, donc tu récupères ',
			{ code: 'None' },
			' au lieu de ',
			{ code: '[]' },
			'.'
		]
	},
	{
		author: 'Léa',
		color: 'var(--color-graven)',
		time: '14:05',
		content: ['Effectivement… ', { code: 'return []' }, ' et tout roule. Merci !']
	}
];
