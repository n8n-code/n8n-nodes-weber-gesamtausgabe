import type { INodeProperties } from 'n8n-workflow';

export const applicationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					]
				}
			},
			"options": [
				{
					"name": "GET Application Status",
					"value": "GET Application Status",
					"action": "Get status information about the running WeGA-WebApp",
					"description": "Get status information about the running WeGA-WebApp",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/application/status"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /application/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"GET Application Status"
					]
				}
			}
		},
];
