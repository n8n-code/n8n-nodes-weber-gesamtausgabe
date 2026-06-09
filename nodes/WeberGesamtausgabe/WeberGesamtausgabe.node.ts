import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { applicationDescription } from './resources/application';

export class WeberGesamtausgabe implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'weber-gesamtausgabe',
		name: 'N8nDevWeberGesamtausgabe',
		icon: { light: 'file:./weber-gesamtausgabe.png', dark: 'file:./weber-gesamtausgabe.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: '⚠️DEPRECATION WARNING⚠️This version of the WeGA API specification is outdated and superseded by version 1.1.0. For fee..',
		defaults: { name: 'weber-gesamtausgabe' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevWeberGesamtausgabeApi',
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
					"name": "Application",
					"value": "Application",
					"description": "Access to application settings"
				}
			],
			"default": ""
		},
		...applicationDescription
		],
	};
}
