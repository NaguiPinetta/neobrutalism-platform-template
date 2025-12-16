<script lang="ts">
	import { cn } from '$lib/utils/cn';

	interface Props {
		title?: string;
		description?: string;
		class?: string;
	}

	let {
		title = 'No data available',
		description = 'There is nothing to display here.',
		class: className = ''
	}: Props = $props();
</script>

<div class={cn('flex flex-col items-center justify-center py-12 px-4', className)}>
	<div class="text-center">
		<h3 class="text-xl font-bold mb-2">{title}</h3>
		<p class="text-muted-foreground">{description}</p>
	</div>
	<slot />
</div>

