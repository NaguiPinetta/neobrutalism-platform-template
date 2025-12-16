<script lang="ts">
	import { cn } from '$lib/utils/cn';

	interface Props {
		type?: string;
		placeholder?: string;
		value?: string;
		class?: string;
		disabled?: boolean;
		oninput?: (e: Event) => void;
	}

	let {
		type = 'text',
		placeholder = '',
		value = $bindable(''),
		class: className = '',
		disabled = false,
		oninput
	}: Props = $props();
</script>

<input
	{type}
	{placeholder}
	bind:value
	class={cn('brutal-input w-full', className)}
	{disabled}
	oninput={oninput}
/>

