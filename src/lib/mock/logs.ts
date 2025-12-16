import type { Log } from '$lib/types';

export const mockLogs: Log[] = [
	{
		id: '1',
		timestamp: '2024-12-16T10:30:00Z',
		severity: 'info',
		source: 'api',
		message: 'User authentication successful',
		metadata: { userId: '1', ip: '192.168.1.1' }
	},
	{
		id: '2',
		timestamp: '2024-12-16T10:25:00Z',
		severity: 'warning',
		source: 'database',
		message: 'Slow query detected',
		metadata: { queryTime: '2.5s', query: 'SELECT * FROM users' }
	},
	{
		id: '3',
		timestamp: '2024-12-16T10:20:00Z',
		severity: 'error',
		source: 'api',
		message: 'Failed to process payment',
		metadata: { orderId: '12345', error: 'Insufficient funds' }
	},
	{
		id: '4',
		timestamp: '2024-12-16T10:15:00Z',
		severity: 'success',
		source: 'worker',
		message: 'Background job completed',
		metadata: { jobId: 'job-789', duration: '5.2s' }
	},
	{
		id: '5',
		timestamp: '2024-12-16T10:10:00Z',
		severity: 'info',
		source: 'api',
		message: 'New user registered',
		metadata: { userId: '7', email: 'newuser@example.com' }
	},
	{
		id: '6',
		timestamp: '2024-12-16T10:05:00Z',
		severity: 'warning',
		source: 'cache',
		message: 'Cache miss rate above threshold',
		metadata: { missRate: '15%' }
	},
	{
		id: '7',
		timestamp: '2024-12-16T10:00:00Z',
		severity: 'info',
		source: 'api',
		message: 'Data export completed',
		metadata: { exportId: 'exp-456', rows: 1000 }
	},
	{
		id: '8',
		timestamp: '2024-12-16T09:55:00Z',
		severity: 'error',
		source: 'database',
		message: 'Connection pool exhausted',
		metadata: { poolSize: 20, active: 20 }
	}
];

export function getLogs(): Log[] {
	return mockLogs;
}

export function getLogsBySeverity(severity: Log['severity']): Log[] {
	return mockLogs.filter((log) => log.severity === severity);
}

