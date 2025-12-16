// Shared TypeScript types for the platform template

export type UserRole = 'admin' | 'user' | 'viewer';
export type UserStatus = 'active' | 'inactive' | 'pending';

export interface User {
	id: string;
	name: string;
	email: string;
	role: UserRole;
	status: UserStatus;
	avatar?: string;
	createdAt: string;
	lastActive?: string;
}

export type LogSeverity = 'info' | 'warning' | 'error' | 'success';

export interface Log {
	id: string;
	timestamp: string;
	severity: LogSeverity;
	source: string;
	message: string;
	metadata?: Record<string, unknown>;
}

export interface ChatThread {
	id: string;
	title: string;
	participants: string[];
	lastMessage?: string;
	lastMessageAt?: string;
	unreadCount: number;
	tags?: string[];
}

export interface ChatMessage {
	id: string;
	threadId: string;
	authorId: string;
	authorName: string;
	content: string;
	timestamp: string;
}

export interface Integration {
	id: string;
	name: string;
	description: string;
	icon?: string;
	connected: boolean;
	category: 'communication' | 'productivity' | 'development' | 'storage' | 'other';
}

export interface Dataset {
	id: string;
	name: string;
	description?: string;
	schema: DatasetColumn[];
	rowCount: number;
	createdAt: string;
	updatedAt: string;
}

export interface DatasetColumn {
	name: string;
	type: 'string' | 'number' | 'boolean' | 'date' | 'id' | 'lang';
	nullable: boolean;
}

