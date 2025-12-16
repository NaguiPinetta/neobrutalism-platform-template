<script lang="ts">
	import { cn } from '$lib/utils/cn';

	type ButtonVariant = 'default' | 'primary' | 'destructive' | 'ghost';
	type ButtonSize = 'sm' | 'md' | 'lg';

	interface Props {
		variant?: ButtonVariant;
		size?: ButtonSize;
		class?: string;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		onclick?: (e: MouseEvent) => void;
	}

	let {
		variant = 'default',
		size = 'md',
		class: className = '',
		type = 'button',
		disabled = false,
		onclick
	}: Props = $props();

	const variantClasses = {
		default: 'bg-background text-foreground',
		primary: 'bg-primary text-primary-foreground border-primary',
		destructive: 'bg-destructive text-destructive-foreground border-destructive',
		ghost: 'bg-transparent border-transparent'
	};

	const sizeClasses = {
		sm: 'px-4 py-2 text-sm',
		md: 'px-6 py-3 text-base',
		lg: 'px-8 py-4 text-lg'
	};
</script>

<button
	type={type}
	class={cn('brutal-button', variantClasses[variant], sizeClasses[size], className)}
	{disabled}
	onclick={onclick}
>
	<slot />
</button>

