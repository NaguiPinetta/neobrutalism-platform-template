<script lang="ts">
	import { page } from '$app/stores';
	import { theme } from '$lib/stores/theme';
	import { cn } from '$lib/utils/cn';
	import { Search, Moon, Sun } from 'lucide-svelte';
	import CommandPalette from './CommandPalette.svelte';

	let commandPaletteOpen = $state(false);

	function getBreadcrumbs() {
		const path = $page.url.pathname;
		if (path === '/dashboard' || path === '/') return [];
		const parts = path.split('/').filter(Boolean);
		return parts.map((part, i) => ({
			label: part.charAt(0).toUpperCase() + part.slice(1),
			href: '/' + parts.slice(0, i + 1).join('/')
		}));
	}

	function toggleTheme() {
		theme.update((t) => (t === 'light' ? 'dark' : 'light'));
	}

	function handleKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
			e.preventDefault();
			commandPaletteOpen = true;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="sticky top-0 z-30 brutal-border-b bg-card">
	<div class="flex items-center justify-between px-6 py-4">
		<div class="flex items-center gap-4">
			{#if getBreadcrumbs().length > 0}
				<nav class="flex items-center gap-2 text-sm">
					<a href="/dashboard" class="text-muted-foreground hover:text-foreground">Home</a>
					{#each getBreadcrumbs() as crumb}
						<span class="text-muted-foreground">/</span>
						<a href={crumb.href} class="text-muted-foreground hover:text-foreground">
							{crumb.label}
						</a>
					{/each}
				</nav>
			{:else}
				<h1 class="text-2xl font-bold">Dashboard</h1>
			{/if}
		</div>

		<div class="flex items-center gap-2">
			<button
				class="brutal-button p-2"
				onclick={() => (commandPaletteOpen = true)}
				title="Search (Ctrl+K)"
			>
				<Search class="w-4 h-4" />
			</button>
			<button class="brutal-button p-2" onclick={toggleTheme} title="Toggle theme">
				{#if $theme === 'light'}
					<Moon class="w-4 h-4" />
				{:else}
					<Sun class="w-4 h-4" />
				{/if}
			</button>
		</div>
	</div>
</header>

<CommandPalette bind:open={commandPaletteOpen} />

