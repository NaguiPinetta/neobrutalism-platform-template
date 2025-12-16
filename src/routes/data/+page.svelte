<script lang="ts">
	import type { PageData } from './$types';
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalButton from '$lib/components/brutal/BrutalButton.svelte';
	import DataTable from '$lib/components/DataTable.svelte';
	import type { Dataset } from '$lib/types';
	import { X, Upload } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();
	let uploadModalOpen = $state(false);
	let selectedDataset = $state<Dataset | null>(null);
	let uploadFormData = $state({ name: '', description: '', file: null as File | null });

	const datasetColumns = [
		{ key: 'name', label: 'Name' },
		{ key: 'description', label: 'Description' },
		{ key: 'rowCount', label: 'Rows' },
		{
			key: 'updatedAt',
			label: 'Last Updated',
			render: (ds: Dataset) => new Date(ds.updatedAt).toLocaleDateString()
		}
	];

	const schemaColumns = [
		{ key: 'name', label: 'Column Name' },
		{ key: 'type', label: 'Type' },
		{ key: 'nullable', label: 'Nullable', render: (col: any) => (col.nullable ? 'Yes' : 'No') }
	];
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Data</h1>
		<BrutalButton variant="primary" onclick={() => (uploadModalOpen = true)}>
			<Upload class="w-4 h-4 mr-2" />
			Upload Dataset
		</BrutalButton>
	</div>

	<BrutalCard>
		<DataTable
			columns={datasetColumns}
			data={data.datasets}
			onRowClick={(ds) => (selectedDataset = ds)}
		/>
	</BrutalCard>
</div>

{#if uploadModalOpen}
	<div
		class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
		onclick={() => (uploadModalOpen = false)}
	>
		<BrutalCard class="w-full max-w-md" onclick={(e) => e.stopPropagation()}>
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold">Upload Dataset</h2>
				<button class="brutal-button p-2" onclick={() => (uploadModalOpen = false)}>
					<X class="w-4 h-4" />
				</button>
			</div>
			<div class="space-y-4">
				<div>
					<label class="block text-sm font-semibold mb-2">Dataset Name</label>
					<input
						type="text"
						bind:value={uploadFormData.name}
						placeholder="My Dataset"
						class="brutal-input w-full"
					/>
				</div>
				<div>
					<label class="block text-sm font-semibold mb-2">Description</label>
					<textarea
						bind:value={uploadFormData.description}
						placeholder="Dataset description..."
						class="brutal-input w-full min-h-[100px]"
					></textarea>
				</div>
				<div>
					<label class="block text-sm font-semibold mb-2">File</label>
					<input
						type="file"
						accept=".csv,.json"
						class="brutal-input w-full"
						onchange={(e) => {
							const target = e.currentTarget as HTMLInputElement;
							const file = target.files?.[0];
							if (file) uploadFormData.file = file;
						}}
					/>
				</div>
				<BrutalButton
					variant="primary"
					class="w-full"
					onclick={() => {
						console.log('Upload:', uploadFormData);
						uploadModalOpen = false;
						uploadFormData = { name: '', description: '', file: null };
					}}
				>
					Upload
				</BrutalButton>
			</div>
		</BrutalCard>
	</div>
{/if}

{#if selectedDataset}
	<div
		class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
		onclick={() => (selectedDataset = null)}
	>
		<BrutalCard class="w-full max-w-4xl" onclick={(e) => e.stopPropagation()}>
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold">{selectedDataset.name}</h2>
				<button class="brutal-button p-2" onclick={() => (selectedDataset = null)}>
					<X class="w-4 h-4" />
				</button>
			</div>
			<div class="space-y-4">
				<div>
					<p class="text-sm text-muted-foreground mb-2">Description</p>
					<p class="font-semibold">{selectedDataset.description || 'No description'}</p>
				</div>
				<div>
					<p class="text-sm text-muted-foreground mb-2">Schema</p>
					<DataTable columns={schemaColumns} data={selectedDataset.schema} />
				</div>
			</div>
		</BrutalCard>
	</div>
{/if}

