import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { fetchAccountInfoDescription } from './resources/fetch-account-info';
import { improvementProgramDescription } from './resources/improvement-program';
import { backgroundRemovalDescription } from './resources/background-removal';

export class RemoveBg implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Remove Bg',
		name: 'N8nDevRemoveBg',
		icon: { light: 'file:./remove-bg.png', dark: 'file:./remove-bg.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Remove the background of any image',
		defaults: { name: 'Remove Bg' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevRemoveBgApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Fetch Account Info",
					"value": "Fetch Account Info",
					"description": ""
				},
				{
					"name": "Improvement Program",
					"value": "Improvement Program",
					"description": ""
				},
				{
					"name": "Background Removal",
					"value": "Background Removal",
					"description": ""
				}
			],
			"default": ""
		},
		...fetchAccountInfoDescription,
		...improvementProgramDescription,
		...backgroundRemovalDescription
		],
	};
}
