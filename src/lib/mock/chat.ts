import type { ChatThread, ChatMessage } from '$lib/types';

export const mockThreads: ChatThread[] = [
	{
		id: '1',
		title: 'Project Discussion',
		participants: ['alice@example.com', 'bob@example.com'],
		lastMessage: 'Sounds good, let\'s proceed with that approach.',
		lastMessageAt: '2024-12-16T10:25:00Z',
		unreadCount: 2,
		tags: ['work', 'project']
	},
	{
		id: '2',
		title: 'Support Request #1234',
		participants: ['charlie@example.com', 'support@example.com'],
		lastMessage: 'The issue has been resolved. Thank you!',
		lastMessageAt: '2024-12-16T09:30:00Z',
		unreadCount: 0,
		tags: ['support']
	},
	{
		id: '3',
		title: 'Team Standup',
		participants: ['alice@example.com', 'bob@example.com', 'diana@example.com'],
		lastMessage: 'Meeting scheduled for tomorrow at 10 AM.',
		lastMessageAt: '2024-12-15T16:00:00Z',
		unreadCount: 1,
		tags: ['meeting']
	}
];

export const mockMessages: Record<string, ChatMessage[]> = {
	'1': [
		{
			id: 'm1',
			threadId: '1',
			authorId: 'alice@example.com',
			authorName: 'Alice Johnson',
			content: 'Hey, what do you think about the new design?',
			timestamp: '2024-12-16T10:20:00Z'
		},
		{
			id: 'm2',
			threadId: '1',
			authorId: 'bob@example.com',
			authorName: 'Bob Smith',
			content: 'I like it! The brutalist style is really bold.',
			timestamp: '2024-12-16T10:22:00Z'
		},
		{
			id: 'm3',
			threadId: '1',
			authorId: 'alice@example.com',
			authorName: 'Alice Johnson',
			content: 'Sounds good, let\'s proceed with that approach.',
			timestamp: '2024-12-16T10:25:00Z'
		}
	],
	'2': [
		{
			id: 'm4',
			threadId: '2',
			authorId: 'charlie@example.com',
			authorName: 'Charlie Brown',
			content: 'I\'m having trouble logging in.',
			timestamp: '2024-12-16T09:00:00Z'
		},
		{
			id: 'm5',
			threadId: '2',
			authorId: 'support@example.com',
			authorName: 'Support Team',
			content: 'The issue has been resolved. Thank you!',
			timestamp: '2024-12-16T09:30:00Z'
		}
	],
	'3': [
		{
			id: 'm6',
			threadId: '3',
			authorId: 'alice@example.com',
			authorName: 'Alice Johnson',
			content: 'Meeting scheduled for tomorrow at 10 AM.',
			timestamp: '2024-12-15T16:00:00Z'
		}
	]
};

export function getThreads(): ChatThread[] {
	return mockThreads;
}

export function getThreadById(id: string): ChatThread | undefined {
	return mockThreads.find((t) => t.id === id);
}

export function getMessagesByThreadId(threadId: string): ChatMessage[] {
	return mockMessages[threadId] || [];
}

