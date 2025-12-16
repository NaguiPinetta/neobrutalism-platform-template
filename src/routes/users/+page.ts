import { getUsers } from '$lib/mock/users';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const users = getUsers();
	return { users };
};

