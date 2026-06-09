import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Service",
					"value": "List Service",
					"action": "List Service",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services"
						}
					}
				},
				{
					"name": "Create Service",
					"value": "Create Service",
					"action": "Create Service",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services"
						}
					}
				},
				{
					"name": "List Document",
					"value": "List Document",
					"action": "List Document",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents"
						}
					}
				},
				{
					"name": "Create Document",
					"value": "Create Document",
					"action": "Create Document",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents"
						}
					}
				},
				{
					"name": "List Document Permission",
					"value": "List Document Permission",
					"action": "List Document Permission",
					"description": "Retrieve a list of all Permissions applying to a Sync Document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents/{{$parameter[\"DocumentSid\"]}}/Permissions"
						}
					}
				},
				{
					"name": "Delete Document Permission",
					"value": "Delete Document Permission",
					"action": "Delete Document Permission",
					"description": "Delete a specific Sync Document Permission.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents/{{$parameter[\"DocumentSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Fetch Document Permission",
					"value": "Fetch Document Permission",
					"action": "Fetch Document Permission",
					"description": "Fetch a specific Sync Document Permission.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents/{{$parameter[\"DocumentSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Update Document Permission",
					"value": "Update Document Permission",
					"action": "Update Document Permission",
					"description": "Update an identity's access to a specific Sync Document.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents/{{$parameter[\"DocumentSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Delete Document",
					"value": "Delete Document",
					"action": "Delete Document",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Document",
					"value": "Fetch Document",
					"action": "Fetch Document",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Document",
					"value": "Update Document",
					"action": "Update Document",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Documents/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Sync List",
					"value": "List Sync List",
					"action": "List Sync List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists"
						}
					}
				},
				{
					"name": "Create Sync List",
					"value": "Create Sync List",
					"action": "Create Sync List",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists"
						}
					}
				},
				{
					"name": "List Sync List Item",
					"value": "List Sync List Item",
					"action": "List Sync List Item",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Items"
						}
					}
				},
				{
					"name": "Create Sync List Item",
					"value": "Create Sync List Item",
					"action": "Create Sync List Item",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Items"
						}
					}
				},
				{
					"name": "Delete Sync List Item",
					"value": "Delete Sync List Item",
					"action": "Delete Sync List Item",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Items/{{$parameter[\"Index\"]}}"
						}
					}
				},
				{
					"name": "Fetch Sync List Item",
					"value": "Fetch Sync List Item",
					"action": "Fetch Sync List Item",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Items/{{$parameter[\"Index\"]}}"
						}
					}
				},
				{
					"name": "Update Sync List Item",
					"value": "Update Sync List Item",
					"action": "Update Sync List Item",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Items/{{$parameter[\"Index\"]}}"
						}
					}
				},
				{
					"name": "List Sync List Permission",
					"value": "List Sync List Permission",
					"action": "List Sync List Permission",
					"description": "Retrieve a list of all Permissions applying to a Sync List.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Permissions"
						}
					}
				},
				{
					"name": "Delete Sync List Permission",
					"value": "Delete Sync List Permission",
					"action": "Delete Sync List Permission",
					"description": "Delete a specific Sync List Permission.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Fetch Sync List Permission",
					"value": "Fetch Sync List Permission",
					"action": "Fetch Sync List Permission",
					"description": "Fetch a specific Sync List Permission.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Update Sync List Permission",
					"value": "Update Sync List Permission",
					"action": "Update Sync List Permission",
					"description": "Update an identity's access to a specific Sync List.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"ListSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Delete Sync List",
					"value": "Delete Sync List",
					"action": "Delete Sync List",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Sync List",
					"value": "Fetch Sync List",
					"action": "Fetch Sync List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Sync List",
					"value": "Update Sync List",
					"action": "Update Sync List",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Lists/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Sync Map",
					"value": "List Sync Map",
					"action": "List Sync Map",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps"
						}
					}
				},
				{
					"name": "Create Sync Map",
					"value": "Create Sync Map",
					"action": "Create Sync Map",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps"
						}
					}
				},
				{
					"name": "List Sync Map Item",
					"value": "List Sync Map Item",
					"action": "List Sync Map Item",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Items"
						}
					}
				},
				{
					"name": "Create Sync Map Item",
					"value": "Create Sync Map Item",
					"action": "Create Sync Map Item",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Items"
						}
					}
				},
				{
					"name": "Delete Sync Map Item",
					"value": "Delete Sync Map Item",
					"action": "Delete Sync Map Item",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Items/{{$parameter[\"Key\"]}}"
						}
					}
				},
				{
					"name": "Fetch Sync Map Item",
					"value": "Fetch Sync Map Item",
					"action": "Fetch Sync Map Item",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Items/{{$parameter[\"Key\"]}}"
						}
					}
				},
				{
					"name": "Update Sync Map Item",
					"value": "Update Sync Map Item",
					"action": "Update Sync Map Item",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Items/{{$parameter[\"Key\"]}}"
						}
					}
				},
				{
					"name": "List Sync Map Permission",
					"value": "List Sync Map Permission",
					"action": "List Sync Map Permission",
					"description": "Retrieve a list of all Permissions applying to a Sync Map.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Permissions"
						}
					}
				},
				{
					"name": "Delete Sync Map Permission",
					"value": "Delete Sync Map Permission",
					"action": "Delete Sync Map Permission",
					"description": "Delete a specific Sync Map Permission.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Fetch Sync Map Permission",
					"value": "Fetch Sync Map Permission",
					"action": "Fetch Sync Map Permission",
					"description": "Fetch a specific Sync Map Permission.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Update Sync Map Permission",
					"value": "Update Sync Map Permission",
					"action": "Update Sync Map Permission",
					"description": "Update an identity's access to a specific Sync Map.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"MapSid\"]}}/Permissions/{{$parameter[\"Identity\"]}}"
						}
					}
				},
				{
					"name": "Delete Sync Map",
					"value": "Delete Sync Map",
					"action": "Delete Sync Map",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Sync Map",
					"value": "Fetch Sync Map",
					"action": "Fetch Sync Map",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Sync Map",
					"value": "Update Sync Map",
					"action": "Update Sync Map",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Maps/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Sync Stream",
					"value": "List Sync Stream",
					"action": "List Sync Stream",
					"description": "Retrieve a list of all Streams in a Service Instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Streams"
						}
					}
				},
				{
					"name": "Create Sync Stream",
					"value": "Create Sync Stream",
					"action": "Create Sync Stream",
					"description": "Create a new Stream.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Streams"
						}
					}
				},
				{
					"name": "Delete Sync Stream",
					"value": "Delete Sync Stream",
					"action": "Delete Sync Stream",
					"description": "Delete a specific Stream.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Streams/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Sync Stream",
					"value": "Fetch Sync Stream",
					"action": "Fetch Sync Stream",
					"description": "Fetch a specific Stream.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Streams/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Sync Stream",
					"value": "Update Sync Stream",
					"action": "Update Sync Stream",
					"description": "Update a specific Stream.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Streams/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Create Stream Message",
					"value": "Create Stream Message",
					"action": "Create Stream Message",
					"description": "Create a new Stream Message.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/Streams/{{$parameter[\"StreamSid\"]}}/Messages"
						}
					}
				},
				{
					"name": "Delete Service",
					"value": "Delete Service",
					"action": "Delete Service",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Service",
					"value": "Fetch Service",
					"action": "Fetch Service",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Service",
					"value": "Update Service",
					"action": "Update Service",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/Services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) to create the new Document resource in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Documents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Document"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Documents/{DocumentSid}/Permissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document Permission resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Document Sid",
			"name": "DocumentSid",
			"required": true,
			"description": "The SID of the Sync Document with the Document Permission resources to read. Can be the Document resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Document Permission"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Documents/{DocumentSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document Permission resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Document Sid",
			"name": "DocumentSid",
			"required": true,
			"description": "The SID of the Sync Document with the Document Permission resource to delete. Can be the Document resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Document Permission resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document Permission"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Documents/{DocumentSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document Permission resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Document Sid",
			"name": "DocumentSid",
			"required": true,
			"description": "The SID of the Sync Document with the Document Permission resource to fetch. Can be the Document resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Document Permission resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document Permission"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Documents/{DocumentSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document Permission resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Document Sid",
			"name": "DocumentSid",
			"required": true,
			"description": "The SID of the Sync Document with the Document Permission resource to update. Can be the Document resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Document Permission resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document Permission"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Documents/{DocumentSid}/Permissions/{Identity}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document Permission"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Documents/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Document resource to delete. Can be the Document resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Document"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Documents/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Document resource to fetch. Can be the Document resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Document"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Documents/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Document resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Document resource to update. Can be the Document resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "The If-Match HTTP request header",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Documents/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Document"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Lists",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) to create the new Sync List in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Lists/{ListSid}/Items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the List Item resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the List Items to read. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "Order",
			"description": "How to order the List Items returned by their `index` value. Can be: `asc` (ascending) or `desc` (descending) and the default is ascending.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "From",
			"description": "The `index` of the first Sync List Item resource to read. See also `bounds`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "From",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Bounds",
			"name": "Bounds",
			"description": "Whether to include the List Item referenced by the `from` parameter. Can be: `inclusive` to include the List Item referenced by the `from` parameter or `exclusive` to start with the next List Item. The default value is `inclusive`.",
			"default": "inclusive",
			"type": "options",
			"options": [
				{
					"name": "Inclusive",
					"value": "inclusive"
				},
				{
					"name": "Exclusive",
					"value": "exclusive"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Bounds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{ListSid}/Items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) to create the new List Item in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List to add the new List Item to. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{ListSid}/Items<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Lists/{ListSid}/Items/{Index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List Item resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the Sync List Item resource to delete. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "Index",
			"required": true,
			"description": "The index of the Sync List Item resource to delete.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "If provided, applies this mutation if (and only if) the “revision” field of this [map item] matches the provided value. This matches the semantics of (and is implemented with) the HTTP [If-Match header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/If-Match).",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Lists/{ListSid}/Items/{Index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List Item resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the Sync List Item resource to fetch. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "Index",
			"required": true,
			"description": "The index of the Sync List Item resource to fetch.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{ListSid}/Items/{Index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List Item resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the Sync List Item resource to update. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "Index",
			"required": true,
			"description": "The index of the Sync List Item resource to update.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "If provided, applies this mutation if (and only if) the “revision” field of this [map item] matches the provided value. This matches the semantics of (and is implemented with) the HTTP [If-Match header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/If-Match).",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{ListSid}/Items/{Index}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Item"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Lists/{ListSid}/Permissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List Permission resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the Sync List Permission resources to read. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Lists/{ListSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List Permission resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the Sync List Permission resource to delete. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Sync List Permission resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Lists/{ListSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List Permission resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the Sync List Permission resource to fetch. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Sync List Permission resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{ListSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List Permission resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "List Sid",
			"name": "ListSid",
			"required": true,
			"description": "The SID of the Sync List with the Sync List Permission resource to update. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Sync List Permission resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{ListSid}/Permissions/{Identity}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List Permission"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Lists/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sync List resource to delete. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Lists/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sync List resource to fetch. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync List resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sync List resource to update. Can be the Sync List resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Lists/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Maps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) to create the Sync Map in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Maps/{MapSid}/Items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Map Item resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Sync Map Item resource to fetch. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "Order",
			"description": "How to order the Map Items returned by their `key` value. Can be: `asc` (ascending) or `desc` (descending) and the default is ascending. Map Items are [ordered lexicographically](https://en.wikipedia.org/wiki/Lexicographical_order) by Item key.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "From",
			"description": "The `key` of the first Sync Map Item resource to read. See also `bounds`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "From",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Bounds",
			"name": "Bounds",
			"description": "Whether to include the Map Item referenced by the `from` parameter. Can be: `inclusive` to include the Map Item referenced by the `from` parameter or `exclusive` to start with the next Map Item. The default value is `inclusive`.",
			"default": "inclusive",
			"type": "options",
			"options": [
				{
					"name": "Inclusive",
					"value": "inclusive"
				},
				{
					"name": "Exclusive",
					"value": "exclusive"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Bounds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{MapSid}/Items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) to create the Map Item in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map to add the new Map Item to. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{MapSid}/Items<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Maps/{MapSid}/Items/{Key}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map Item resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Sync Map Item resource to delete. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "Key",
			"required": true,
			"description": "The `key` value of the Sync Map Item resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "If provided, applies this mutation if (and only if) the “revision” field of this [map item] matches the provided value. This matches the semantics of (and is implemented with) the HTTP [If-Match header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/If-Match).",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Maps/{MapSid}/Items/{Key}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map Item resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Sync Map Item resource to fetch. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "Key",
			"required": true,
			"description": "The `key` value of the Sync Map Item resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{MapSid}/Items/{Key}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map Item resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Sync Map Item resource to update. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "Key",
			"required": true,
			"description": "The `key` value of the Sync Map Item resource to update. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "If provided, applies this mutation if (and only if) the “revision” field of this [map item] matches the provided value. This matches the semantics of (and is implemented with) the HTTP [If-Match header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/If-Match).",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{MapSid}/Items/{Key}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Item"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Maps/{MapSid}/Permissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map Permission resources to read. Can be the Service's `sid` value or `default`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Permission resources to read. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Maps/{MapSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map Permission resource to delete. Can be the Service's `sid` value or `default`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Sync Map Permission resource to delete. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Sync Map Permission resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Maps/{MapSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map Permission resource to fetch. Can be the Service's `sid` value or `default`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Sync Map Permission resource to fetch. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Sync Map Permission resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{MapSid}/Permissions/{Identity}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map Permission resource to update. Can be the Service's `sid` value or `default`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Map Sid",
			"name": "MapSid",
			"required": true,
			"description": "The SID of the Sync Map with the Sync Map Permission resource to update. Can be the Sync Map resource's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Identity",
			"name": "Identity",
			"required": true,
			"description": "The application-defined string that uniquely identifies the User's Sync Map Permission resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{MapSid}/Permissions/{Identity}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map Permission"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Maps/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sync Map resource to delete. Can be the Sync Map's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Map"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Maps/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sync Map resource to fetch. Can be the Sync Map's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Map"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Map resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Sync Map resource to update. Can be the Sync Map's `sid` or its `unique_name`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Maps/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Map"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Streams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Stream resources to read.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Streams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) to create the new Stream in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Streams<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/Streams/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Stream resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Stream resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/Streams/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Stream resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Stream resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Streams/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) with the Sync Stream resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Stream resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Streams/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sync Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Streams/{StreamSid}/Messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream Message"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Sync Service](https://www.twilio.com/docs/sync/api/service) to create the new Stream Message in.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream Message"
					]
				}
			}
		},
		{
			"displayName": "Stream Sid",
			"name": "StreamSid",
			"required": true,
			"description": "The SID of the Sync Stream to create the new Stream Message resource for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream Message"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/Streams/{StreamSid}/Messages<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream Message"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stream Message"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
];
