import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class WeberGesamtausgabeApi implements ICredentialType {
        name = 'N8nDevWeberGesamtausgabeApi';

        displayName = 'Weber Gesamtausgabe API';

        icon: Icon = { light: 'file:../nodes/WeberGesamtausgabe/weber-gesamtausgabe.png', dark: 'file:../nodes/WeberGesamtausgabe/weber-gesamtausgabe.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Weber Gesamtausgabe API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
