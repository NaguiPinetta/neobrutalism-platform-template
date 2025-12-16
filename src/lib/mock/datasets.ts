import type { Dataset } from '$lib/types';

export const mockDatasets: Dataset[] = [
	{
		id: '1',
		name: 'User Analytics',
		description: 'User behavior and engagement metrics',
		schema: [
			{ name: 'id', type: 'id', nullable: false },
			{ name: 'user_id', type: 'id', nullable: false },
			{ name: 'event_type', type: 'string', nullable: false },
			{ name: 'timestamp', type: 'date', nullable: false },
			{ name: 'metadata', type: 'string', nullable: true }
		],
		rowCount: 15420,
		createdAt: '2024-11-01T00:00:00Z',
		updatedAt: '2024-12-16T08:00:00Z'
	},
	{
		id: '2',
		name: 'Product Catalog',
		description: 'Complete product inventory and details',
		schema: [
			{ name: 'id', type: 'id', nullable: false },
			{ name: 'name', type: 'string', nullable: false },
			{ name: 'price', type: 'number', nullable: false },
			{ name: 'stock', type: 'number', nullable: false },
			{ name: 'category', type: 'string', nullable: true }
		],
		rowCount: 3420,
		createdAt: '2024-10-15T00:00:00Z',
		updatedAt: '2024-12-15T12:00:00Z'
	},
	{
		id: '3',
		name: 'Customer Support Tickets',
		description: 'Support ticket history and resolution data',
		schema: [
			{ name: 'id', type: 'id', nullable: false },
			{ name: 'customer_id', type: 'id', nullable: false },
			{ name: 'subject', type: 'string', nullable: false },
			{ name: 'status', type: 'string', nullable: false },
			{ name: 'created_at', type: 'date', nullable: false },
			{ name: 'resolved_at', type: 'date', nullable: true }
		],
		rowCount: 8920,
		createdAt: '2024-09-20T00:00:00Z',
		updatedAt: '2024-12-16T09:30:00Z'
	}
];

export function getDatasets(): Dataset[] {
	return mockDatasets;
}

export function getDatasetById(id: string): Dataset | undefined {
	return mockDatasets.find((d) => d.id === id);
}

