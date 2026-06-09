import type { INodeProperties } from 'n8n-workflow';

export const improvementProgramDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Improvement Program"
					]
				}
			},
			"options": [
				{
					"name": "POST Improve",
					"value": "POST Improve",
					"action": "POST Improve",
					"description": "Submit an image to the remove.bg Improvement program\n* Contribute an image that remove.bg is currently not able to remove the background from properly\n* Help us make remove.bg better\n* Get better results for similiar images in the future\n\nNotes:\n  * By submitting images through the API you agree to the <a target=\"_blank\" rel=\"noopener\" href=\"/ipc\">Improvement Program Conditions</a>\n  * File size: up to 12MB\n  * up to 100 files per day. <br> Higher Rate Limits are available for Enterprise customers <a href=\"/support/contact?subject=Improvement+Program+Rate+Limit\">upon request</a>.\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n\nPlease note that submissions are used on a best-effort basis and the extent of expected improvement varies depending on many factors, including the number of provided images, their complexity and visual similarity. Improvements usually take several weeks to become effective.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/improve"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /improve",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Improvement Program"
					],
					"operation": [
						"POST Improve"
					]
				}
			}
		},
		{
			"displayName": "Image File B 64",
			"name": "image_file_b64",
			"type": "string",
			"default": "",
			"description": "Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)",
			"routing": {
				"send": {
					"property": "image_file_b64",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Improvement Program"
					],
					"operation": [
						"POST Improve"
					]
				}
			}
		},
		{
			"displayName": "Image Filename",
			"name": "image_filename",
			"type": "string",
			"default": "car.jpg",
			"description": "Filename of the image, if not provided it will be autodetected form the submitted data.",
			"routing": {
				"send": {
					"property": "image_filename",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Improvement Program"
					],
					"operation": [
						"POST Improve"
					]
				}
			}
		},
		{
			"displayName": "Image URL",
			"name": "image_url",
			"type": "string",
			"default": "https://www.remove.bg/example-hd.jpg",
			"description": "Source image URL. (If this parameter is present, the other image source parameters must be empty.)",
			"routing": {
				"send": {
					"property": "image_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Improvement Program"
					],
					"operation": [
						"POST Improve"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"type": "string",
			"default": "batch_1_2020",
			"description": "Images with the same tag are grouped together.",
			"routing": {
				"send": {
					"property": "tag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Improvement Program"
					],
					"operation": [
						"POST Improve"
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
						"Improvement Program"
					],
					"operation": [
						"POST Improve"
					]
				}
			}
		},
];
