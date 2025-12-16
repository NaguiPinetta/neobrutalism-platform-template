import { getLogs } from '$lib/mock/logs';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const logs = getLogs();
	return {
		recentLogs: logs.slice(0, 5)
	};
};

