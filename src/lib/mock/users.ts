import type { User } from '$lib/types';

export const mockUsers: User[] = [
	{
		id: '1',
		name: 'Alice Johnson',
		email: 'alice@example.com',
		role: 'admin',
		status: 'active',
		createdAt: '2024-01-15T10:00:00Z',
		lastActive: '2024-12-16T09:30:00Z'
	},
	{
		id: '2',
		name: 'Bob Smith',
		email: 'bob@example.com',
		role: 'user',
		status: 'active',
		createdAt: '2024-02-20T14:00:00Z',
		lastActive: '2024-12-16T08:15:00Z'
	},
	{
		id: '3',
		name: 'Charlie Brown',
		email: 'charlie@example.com',
		role: 'viewer',
		status: 'active',
		createdAt: '2024-03-10T09:00:00Z',
		lastActive: '2024-12-15T16:45:00Z'
	},
	{
		id: '4',
		name: 'Diana Prince',
		email: 'diana@example.com',
		role: 'user',
		status: 'inactive',
		createdAt: '2024-04-05T11:00:00Z',
		lastActive: '2024-11-20T10:00:00Z'
	},
	{
		id: '5',
		name: 'Eve Wilson',
		email: 'eve@example.com',
		role: 'user',
		status: 'pending',
		createdAt: '2024-12-10T15:00:00Z'
	},
	{
		id: '6',
		name: 'Frank Miller',
		email: 'frank@example.com',
		role: 'admin',
		status: 'active',
		createdAt: '2024-01-20T08:00:00Z',
		lastActive: '2024-12-16T10:00:00Z'
	}
];

export function getUsers(): User[] {
	return mockUsers;
}

export function getUserById(id: string): User | undefined {
	return mockUsers.find((u) => u.id === id);
}

