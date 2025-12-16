<script lang="ts">
	import { cn } from '$lib/utils/cn';

	interface Props {
		class?: string;
		message?: string;
	}

	let { class: className = '', message = 'Loading...' }: Props = $props();
</script>

<div class={cn('flex items-center justify-center py-12', className)}>
	<div class="text-center">
		<div class="inline-block animate-spin rounded-full border-4 border-foreground border-t-transparent h-8 w-8 mb-4"></div>
		<p class="text-muted-foreground">{message}</p>
	</div>
</div>

