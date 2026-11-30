// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts
/*
If you want to add custom formats, create a file in this folder named: "custom-formats.ts"

Paste the following code into the file and add your desired formats and their sections between the brackets:
--------------------------------------------------------------------------------
// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts

export const Formats: FormatList = [
];
--------------------------------------------------------------------------------

If you specify a section that already exists, your format will be added to the bottom of that section.
New sections will be added to the bottom of the specified column.
The column value will be ignored for repeat sections.
*/

export const Formats: import('../sim/dex-formats').FormatList = [

	// mutsu_0120's rules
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
			'Standard Champions',
			'Flat Rules',
			'Cancel Mod',
			'Min Team Size = 3',
			'Max Team Size = 6',
			'Picked Team Size = 3',
		],
	},
