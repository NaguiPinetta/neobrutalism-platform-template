import { getIntegrations } from '$lib/mock/integrations';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const integrations = getIntegrations();
	return { integrations };
};

