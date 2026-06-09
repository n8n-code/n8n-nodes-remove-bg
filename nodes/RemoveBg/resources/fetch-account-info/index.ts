import type { INodeProperties } from 'n8n-workflow';

export const fetchAccountInfoDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch Account Info"
					]
				}
			},
			"options": [
				{
					"name": "GET Account",
					"value": "GET Account",
					"action": "Fetch credit balance and free API calls.",
					"description": "Get the current credit balance and number of free API calls.\n\nNotes:\n\n* Balance changes may be delayed by several seconds. To locally keep track of your credit balance, you should therefore only call this endpoint initially (or e.g. when the user manually triggers a refresh), then use the `X-Credits-Charged` response header returned with each image processing response to adjust the local balance.\n\n* The \"*sizes*\" field is always \"all\", is deprecated and will soon be removed.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/account"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /account",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch Account Info"
					],
					"operation": [
						"GET Account"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for APIKeyHeader (header: X-API-Key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch Account Info"
					],
					"operation": [
						"GET Account"
					]
				}
			}
		},
];
