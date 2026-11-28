// Sources : API publique Discord (invite « graven », 28 nov. 2026), README du dépôt
// GravenDev/OmniBot, page de l'organisation GitHub GravenDev.

export const DISCORD_INVITE = 'https://discord.gg/graven';
export const OMNIBOT_REPO = 'https://github.com/GravenDev/OmniBot';
export const OMNIBOT_DOCS = 'https://gravendev.github.io/OmniBot/';
export const ORG_GITHUB = 'https://github.com/GravenDev';

/** Valeurs de repli si l'API Discord est injoignable depuis le navigateur. */
export const FALLBACK_STATS = {
	members: 13184,
	online: 1911
};

export type Topic = {
	title: string;
	description: string;
	tone: 'blurple' | 'green' | 'amber';
};

export const TOPICS: Topic[] = [
	{
		title: 'Entraide au quotidien',
		description:
			 "Une question, un bug, une erreur incompréhensible ? Posez-la. Des gens répondent, en français, sans vous faire sentir que votre problème est « trop simple ».",
		tone: 'blurple'
	},
	{
		title: 'Python, Java, Web…',
		description:
			 'Les langues les plus actives du serveur, mais toutes les technos ont leur salon : C, C++, base de données, réseaux, systèmes, développement mobile.',
		tone: 'green'
	},
	{
		title: 'Partage de projets',
		description:
			 "Vitrine de projets, revues de code, retours d'expérience. Vos travaux trouvent ici une oreille technique et des conseils concrets.",
		tone: 'amber'
	},
	{
		title: 'Actualité & culture dev',
		description:
			 "Veille technologique, articles, événements et débats. L'info qui compte pour les développeurs, filtrée par la communauté.",
		tone: 'blurple'
	}
];

export type Repo = {
	name: string;
	language: string;
	description: string;
	stars: number;
	url: string;
	archived?: boolean;
};

export const REPOS: Repo[] = [
	{
		name: 'OmniBot',
		language: 'TypeScript',
		description: 'Bot Discord modulaire de la communauté',
		stars: 4,
		url: OMNIBOT_REPO
	},
	{
		name: 'ServeurDiscord',
		language: '—',
		description: 'Spécification et documentation du serveur',
		stars: 7,
		url: 'https://github.com/GravenDev/ServeurDiscord'
	},
	{
		name: 'AsyncLevelling',
		language: 'Java',
		description: 'Bot de leveling, actif sur le serveur',
		stars: 4,
		url: 'https://github.com/GravenDev/AsyncLevelling'
	},
	{
		name: 'DJ4H',
		language: 'Python',
		description: "Bot du jeu des « 4H » du serveur",
		stars: 3,
		url: 'https://github.com/GravenDev/DJ4H'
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
		color: 'var(--color-blurple-soft)',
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
		color: 'var(--color-blurple-soft)',
		time: '14:05',
		content: ['Effectivement… ', { code: 'return []' }, ' et tout roule. Merci !']
	}
];
