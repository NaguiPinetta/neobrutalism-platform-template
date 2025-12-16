<script lang="ts">
	import { navItems } from './nav-config';
	import { cn } from '$lib/utils/cn';
	import { goto } from '$app/navigation';
	import { Search, X } from 'lucide-svelte';

	interface Props {
		open?: boolean;
	}

	let { open = $bindable(false) }: Props = $props();
	let query = $state('');

	const filteredItems = $derived(
		navItems.filter((item) =>
			item.title.toLowerCase().includes(query.toLowerCase())
		)
	);

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			open = false;
			query = '';
		}
	}

	function selectItem(href: string) {
		goto(href);
		open = false;
		query = '';
	}
</script>

{#if open}
	<div
		class="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-32"
		onclick={() => (open = false)}
		onkeydown={handleKeydown}
		role="dialog"
		aria-modal="true"
	>
		<div
			class="brutal-card w-full max-w-2xl mx-4"
			onclick={(e) => e.stopPropagation()}
		>
			<div class="flex items-center gap-2 mb-4">
				<Search class="w-5 h-5 text-muted-foreground" />
				<input
					type="text"
					placeholder="Search..."
					bind:value={query}
					class="flex-1 brutal-input"
					autofocus
				/>
				<button
					class="brutal-button p-2"
					onclick={() => (open = false)}
				>
					<X class="w-4 h-4" />
				</button>
			</div>

			<div class="space-y-1 max-h-96 overflow-y-auto">
				{#if filteredItems.length === 0}
					<p class="text-muted-foreground text-center py-8">No results found</p>
				{:else}
					{#each filteredItems as item}
						<button
							class="w-full text-left px-4 py-3 rounded-md hover:bg-muted font-semibold transition-colors"
							onclick={() => selectItem(item.href)}
						>
							{item.title}
						</button>
					{/each}
				{/if}
			</div>
		</div>
	</div>
{/if}

