import type { INodeProperties } from 'n8n-workflow';

export const backgroundRemovalDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					]
				}
			},
			"options": [
				{
					"name": "POST Removebg",
					"value": "POST Removebg",
					"action": "Remove the background of an image",
					"description": "Removes the background of a JPG/PNG image.\n\n* File size: up to 12 MB\n* Image source: File upload (binary or as base64 encoded string) or download from URL\n* Image Content: Any photo with a foreground [(e.g. people, products, animals, cars, etc.)](/supported-images)\n* Output resolutions available: Preview (up to 0.25 megapixels), Full (up to 25 megapixels)\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/removebg"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /removebg",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Add Shadow",
			"name": "add_shadow",
			"type": "boolean",
			"default": "false",
			"description": "Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n",
			"routing": {
				"send": {
					"property": "add_shadow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Bg Color",
			"name": "bg_color",
			"type": "string",
			"default": "",
			"description": "Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n",
			"routing": {
				"send": {
					"property": "bg_color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Bg Image Url",
			"name": "bg_image_url",
			"type": "string",
			"default": "",
			"description": "Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)",
			"routing": {
				"send": {
					"property": "bg_image_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Channels",
			"name": "channels",
			"type": "options",
			"default": "rgba",
			"description": "Request either the finalized image (\"rgba\", default) or an alpha mask (\"alpha\"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore \"rgba\" is recommended.\n",
			"options": [
				{
					"name": "Rgba",
					"value": "rgba"
				},
				{
					"name": "Alpha",
					"value": "alpha"
				}
			],
			"routing": {
				"send": {
					"property": "channels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Crop",
			"name": "crop",
			"type": "boolean",
			"default": "false",
			"description": "Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n",
			"routing": {
				"send": {
					"property": "crop",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Crop Margin",
			"name": "crop_margin",
			"type": "string",
			"default": "0",
			"description": "Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. \"30px\") or relative to the subject size (e.g. \"10%\"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when \"crop=true\". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n",
			"routing": {
				"send": {
					"property": "crop_margin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"type": "options",
			"default": "auto",
			"description": "Result image format:\n\"auto\" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n\"png\" = PNG format with alpha transparency,\n\"jpg\" = JPG format, no transparency,\n\"zip\" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n",
			"options": [
				{
					"name": "Auto",
					"value": "auto"
				},
				{
					"name": "Png",
					"value": "png"
				},
				{
					"name": "Jpg",
					"value": "jpg"
				},
				{
					"name": "Zip",
					"value": "zip"
				}
			],
			"routing": {
				"send": {
					"property": "format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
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
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Image Url",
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
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "string",
			"default": "original",
			"description": "Positions the subject within the image canvas. Can be \"original\" (default unless \"scale\" is given), \"center\" (default when \"scale\" is given) or a value from \"0%\" to \"100%\" (both horizontal and vertical) or two values (horizontal, vertical).\n",
			"routing": {
				"send": {
					"property": "position",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Roi",
			"name": "roi",
			"type": "string",
			"default": "0% 0% 100% 100%",
			"description": "Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format \"x1 y1 x2 y2\". The coordinates can be in absolute pixels (suffix 'px') or relative to the width/height of the image (suffix '%'). By default, the whole image is the region of interest (\"0% 0% 100% 100%\").\n",
			"routing": {
				"send": {
					"property": "roi",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Scale",
			"name": "scale",
			"type": "string",
			"default": "original",
			"description": "Scales the subject relative to the total image size. Can be any value from \"10%\" to \"100%\", or \"original\" (default). Scaling the subject implies \"position=center\" (unless specified otherwise).\n",
			"routing": {
				"send": {
					"property": "scale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Semitransparency",
			"name": "semitransparency",
			"type": "boolean",
			"default": "true",
			"description": "Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n",
			"routing": {
				"send": {
					"property": "semitransparency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"type": "options",
			"default": "preview",
			"description": "Maximum output image resolution:\n\"preview\" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n\"full\" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n\"auto\" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values \"medium\" (up to 1.5 megapixels) and \"hd\" (up to 4 megapixels) for 1 credit per image. The value \"full\" is also available under the name \"4k\" and the value \"preview\" is aliased as \"small\" and \"regular\".\n",
			"options": [
				{
					"name": "Preview",
					"value": "preview"
				},
				{
					"name": "Full",
					"value": "full"
				},
				{
					"name": "Auto",
					"value": "auto"
				}
			],
			"routing": {
				"send": {
					"property": "size",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "auto",
			"description": "Foreground type:\n\"auto\" = Automatically detect kind of foreground,\n\"person\" = Use person(s) as foreground,\n\"product\" = Use product(s) as foreground.\n\"car\" = Use car as foreground,\n",
			"options": [
				{
					"name": "Auto",
					"value": "auto"
				},
				{
					"name": "Person",
					"value": "person"
				},
				{
					"name": "Product",
					"value": "product"
				},
				{
					"name": "Car",
					"value": "car"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
		{
			"displayName": "Type Level",
			"name": "type_level",
			"type": "options",
			"default": 1,
			"description": "Classification level of the detected foreground type:\n\"none\" = No classification (X-Type Header won't bet set on the response)\n\"1\" = Use coarse classification classes: [person, product, animal, car, other]\n\"2\" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n\"latest\" = Always use the latest classification classes available\n",
			"options": [
				{
					"name": "None",
					"value": "none"
				},
				{
					"name": "1",
					"value": 1
				},
				{
					"name": "2",
					"value": 2
				},
				{
					"name": "Latest",
					"value": "latest"
				}
			],
			"routing": {
				"send": {
					"property": "type_level",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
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
						"Background Removal"
					],
					"operation": [
						"POST Removebg"
					]
				}
			}
		},
];
