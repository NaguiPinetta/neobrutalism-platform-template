<script lang="ts">
	import type { PageData } from './$types';
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalButton from '$lib/components/brutal/BrutalButton.svelte';
	import type { Integration } from '$lib/types';
	import { X, Check } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();
	let selectedIntegration = $state<Integration | null>(null);
	let connectFormData = $state({ apiKey: '', webhookUrl: '' });
</script>

<div class="space-y-6">
	<h1 class="text-3xl font-bold">Integrations</h1>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
		{#each data.integrations as integration}
			<BrutalCard>
				<div class="flex items-start justify-between mb-4">
					<h3 class="text-xl font-bold">{integration.name}</h3>
					{#if integration.connected}
						<span class="brutal-border rounded-full px-2 py-1 text-xs font-semibold bg-green-100 dark:bg-green-900 flex items-center gap-1">
							<Check class="w-3 h-3" />
							Connected
						</span>
					{/if}
				</div>
				<p class="text-sm text-muted-foreground mb-4">{integration.description}</p>
				<BrutalButton
					variant={integration.connected ? 'default' : 'primary'}
					class="w-full"
					onclick={() => (selectedIntegration = integration)}
				>
					{integration.connected ? 'Configure' : 'Connect'}
				</BrutalButton>
			</BrutalCard>
		{/each}
	</div>
</div>

{#if selectedIntegration}
	<div
		class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
		onclick={() => (selectedIntegration = null)}
	>
		<BrutalCard class="w-full max-w-md" onclick={(e) => e.stopPropagation()}>
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold">Connect {selectedIntegration.name}</h2>
				<button class="brutal-button p-2" onclick={() => (selectedIntegration = null)}>
					<X class="w-4 h-4" />
				</button>
			</div>
			<div class="space-y-4">
				<div>
					<label class="block text-sm font-semibold mb-2">API Key</label>
					<input
						type="text"
						bind:value={connectFormData.apiKey}
						placeholder="Enter API key"
						class="brutal-input w-full"
					/>
				</div>
				<div>
					<label class="block text-sm font-semibold mb-2">Webhook URL (optional)</label>
					<input
						type="url"
						bind:value={connectFormData.webhookUrl}
						placeholder="https://..."
						class="brutal-input w-full"
					/>
				</div>
				<BrutalButton
					variant="primary"
					class="w-full"
					onclick={() => {
						if (selectedIntegration) {
							console.log('Connect:', selectedIntegration.id, connectFormData);
							selectedIntegration = null;
							connectFormData = { apiKey: '', webhookUrl: '' };
						}
					}}
				>
					Connect
				</BrutalButton>
			</div>
		</BrutalCard>
	</div>
{/if}

