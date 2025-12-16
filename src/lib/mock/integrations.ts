import type { Integration } from '$lib/types';

export const mockIntegrations: Integration[] = [
	{
		id: 'slack',
		name: 'Slack',
		description: 'Connect your Slack workspace to receive notifications and updates.',
		connected: true,
		category: 'communication'
	},
	{
		id: 'notion',
		name: 'Notion',
		description: 'Sync data with your Notion workspace for seamless collaboration.',
		connected: false,
		category: 'productivity'
	},
	{
		id: 'github',
		name: 'GitHub',
		description: 'Link your GitHub repositories for automated workflows.',
		connected: true,
		category: 'development'
	},
	{
		id: 'google',
		name: 'Google Drive',
		description: 'Access and sync files from your Google Drive account.',
		connected: false,
		category: 'storage'
	},
	{
		id: 'webhook',
		name: 'Webhook',
		description: 'Create custom webhooks to integrate with external services.',
		connected: false,
		category: 'other'
	}
];

export function getIntegrations(): Integration[] {
	return mockIntegrations;
}

export function getIntegrationById(id: string): Integration | undefined {
	return mockIntegrations.find((i) => i.id === id);
}

