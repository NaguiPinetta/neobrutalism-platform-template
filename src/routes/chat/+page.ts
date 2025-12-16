import { getThreads, getMessagesByThreadId } from '$lib/mock/chat';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const threads = getThreads();
	return { threads };
};

