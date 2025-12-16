import { getDatasets, getDatasetById } from '$lib/mock/datasets';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const datasets = getDatasets();
	return { datasets };
};

