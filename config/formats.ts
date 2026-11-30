import {FormatList} from '../sim/dex-formats';

export const Formats: FormatList = [
	{
		name: "[Gen 9] Single 6350",
		mod: 'gen9',
		gameType: 'singles',
		ruleset: [
			'Flat Rules',
			'Cancel Mod',
			'Min Team Size = 3',
			'Max Team Size = 6',
			'Picked Team Size = 3',
		],
	},
	{
		name: "[Champions] Single 6350",
		mod: 'champions',
		gameType: 'singles',
		ruleset: [
			'Obtainable',
			'Flat Rules',
			'Cancel Mod',
			'Min Team Size = 3',
			'Max Team Size = 6',
			'Picked Team Size = 3',
		],
	},
];

