import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class OverkizApi implements ICredentialType {
	name = 'overkizApi';

	displayName = 'Overkiz API';

	documentationUrl = 'https://github.com/OlegIvaniv/n8n-nodes-overkiz-tahoma/blob/master/README.md';

	properties: INodeProperties[] = [
		{
			displayName: 'Hostname',
			name: 'hostname',
			type: 'string',
			default: 'ha101-1.overkiz.com',
			hint: 'Hostname only — do not include a protocol (e.g. no https://)',
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Password',
			name: 'password',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
		},
	];
}
