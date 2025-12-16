<script lang="ts">
	import Sidebar from './Sidebar.svelte';
	import Header from './Header.svelte';
	import { theme } from '$lib/stores/theme';
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';

	onMount(() => {
		if (browser) {
			document.documentElement.classList.toggle('dark', $theme === 'dark');
		}
	});
</script>

<div class="min-h-screen bg-background flex">
	<Sidebar />
	<div class="flex-1 ml-64">
		<Header />
		<main class="p-6">
			<slot />
		</main>
	</div>
</div>

