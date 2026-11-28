// Source : README et documentation du dépôt GravenDev/OmniBot.

export type BotFeature = {
	title: string;
	description: string;
};

export const BOT_FEATURES: BotFeature[] = [
	{
		title: 'Modules autonomes',
		description:
			"Chaque fonctionnalité est un module indépendant, auto-découvert au démarrage. Installation et désinstallation par serveur, sans redéployer le bot."
	},
	{
		title: 'Commandes slash',
		description:
			'Les modules déclarent leurs commandes slash, qui sont synchronisées automatiquement. `/modules` liste l’existant, `/config <module>` le règle.'
	},
	{
		title: 'Événements & interactions',
		description:
			'Écouteurs d’événements et gestionnaires d’interactions déclarés par module : le bot réagit à ce qui se passe sur le serveur, proprement.'
	},
	{
		title: 'Configuration typée',
		description:
			'Chaque module déclare sa propre configuration, validée et typée. Oubliez les fichiers de réglages obscurs.'
	},
	{
		title: 'Internationalisation',
		description:
			'Interface FR/EN intégrée : le bot parle la langue de chaque serveur.'
	}
];

export const BOT_STACK: { name: string; note: string }[] = [
	{ name: 'TypeScript (ESM)', note: 'NodeNext, code strictement typé' },
	{ name: 'discord.js v14', note: 'API Discord officielle' },
	{ name: 'PostgreSQL 17 + Prisma', note: 'persistance des configurations' },
	{ name: 'Vitest', note: 'tests unitaires' },
	{ name: 'oxlint + oxfmt', note: 'lint et formatage rapides' },
	{ name: 'pino', note: 'journaux structurés' }
];

/** Cycle de vie d'un module, tel que présenté dans la documentation. */
export const MODULE_LIFECYCLE: string[] = [
	'docs/mon-module/ — déposer le module avec son manifeste',
	'Démarrage — le bot découvre et charge le module automatiquement',
	'/modules — un administrateur active le module sur son serveur',
	'/config mon-module — réglage typé, propre à ce serveur'
];
