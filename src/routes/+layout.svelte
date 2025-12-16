<script lang="ts">
	import '../app.css';
	import AppShell from '$lib/components/app-shell/AppShell.svelte';
	import { theme } from '$lib/stores/theme';
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';

	onMount(() => {
		if (browser) {
			document.documentElement.classList.toggle('dark', $theme === 'dark');
		}
	});
</script>

<AppShell>
	<slot />
</AppShell>

