<script lang="ts">
	import type { PageData } from './$types';
	import DataTable from '$lib/components/DataTable.svelte';
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalInput from '$lib/components/brutal/BrutalInput.svelte';
	import type { Log } from '$lib/types';
	import { X } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();
	let searchQuery = $state('');
	let severityFilter = $state<string>('all');
	let selectedLog = $state<Log | null>(null);

	const filteredLogs = $derived(
		data.logs.filter(
			(log) =>
				log.message.toLowerCase().includes(searchQuery.toLowerCase()) &&
				(severityFilter === 'all' || log.severity === severityFilter)
		)
	);

	const columns = [
		{
			key: 'timestamp',
			label: 'Timestamp',
			render: (log: Log) => new Date(log.timestamp).toLocaleString()
		},
		{
			key: 'severity',
			label: 'Severity',
			render: (log: Log) => {
				const baseClasses = 'brutal-border rounded-full px-2 py-1 text-xs font-semibold';
				let severityClasses = '';
				if (log.severity === 'error') {
					severityClasses = 'bg-destructive/20 text-destructive';
				} else if (log.severity === 'warning') {
					severityClasses = 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400';
				} else if (log.severity === 'success') {
					severityClasses = 'bg-green-500/20 text-green-600 dark:text-green-400';
				} else if (log.severity === 'info') {
					severityClasses = 'bg-primary/20 text-primary';
				}
				return `<span class="${baseClasses} ${severityClasses}">${log.severity.toUpperCase()}</span>`;
			}
		},
		{ key: 'source', label: 'Source' },
		{ key: 'message', label: 'Message' }
	];
</script>

<div class="space-y-6">
	<h1 class="text-3xl font-bold">Logs</h1>

	<BrutalCard>
		<div class="flex gap-4 mb-6">
			<BrutalInput placeholder="Search logs..." bind:value={searchQuery} class="flex-1" />
			<select bind:value={severityFilter} class="brutal-input">
				<option value="all">All Severities</option>
				<option value="info">Info</option>
				<option value="warning">Warning</option>
				<option value="error">Error</option>
				<option value="success">Success</option>
			</select>
		</div>

		<DataTable columns={columns} data={filteredLogs} onRowClick={(log) => (selectedLog = log)} />
	</BrutalCard>
</div>

{#if selectedLog}
	<div
		class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
		onclick={() => (selectedLog = null)}
	>
		<BrutalCard class="w-full max-w-2xl" onclick={(e) => e.stopPropagation()}>
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold">Log Details</h2>
				<button class="brutal-button p-2" onclick={() => (selectedLog = null)}>
					<X class="w-4 h-4" />
				</button>
			</div>
			<div class="space-y-3">
				<div>
					<p class="text-sm text-muted-foreground">Timestamp</p>
					<p class="font-semibold">{new Date(selectedLog.timestamp).toLocaleString()}</p>
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Severity</p>
					<p class="font-semibold">{selectedLog.severity}</p>
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Source</p>
					<p class="font-semibold">{selectedLog.source}</p>
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Message</p>
					<p class="font-semibold">{selectedLog.message}</p>
				</div>
				{#if selectedLog.metadata}
					<div>
						<p class="text-sm text-muted-foreground mb-2">Metadata</p>
						<pre class="brutal-border p-4 rounded-md bg-muted text-sm overflow-auto">
{JSON.stringify(selectedLog.metadata, null, 2)}
						</pre>
					</div>
				{/if}
			</div>
		</BrutalCard>
	</div>
{/if}

