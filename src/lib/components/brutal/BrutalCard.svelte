<script lang="ts">
	import { cn } from '$lib/utils/cn';

	interface Props {
		class?: string;
		onclick?: (e: MouseEvent) => void;
	}

	let { class: className = '', onclick }: Props = $props();
</script>

<div class={cn('brutal-card', className)} onclick={onclick}>
	<slot />
</div>

