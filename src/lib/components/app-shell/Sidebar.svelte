<script lang="ts">
	import { page } from '$app/stores';
	import { navItems } from './nav-config';
	import { cn } from '$lib/utils/cn';
	import {
		LayoutDashboard,
		Users,
		MessageSquare,
		FileText,
		Plug,
		Database,
		Settings,
		Shield,
		Book,
		Activity,
		ChevronLeft,
		ChevronRight
	} from 'lucide-svelte';

	let collapsed = $state(false);

	const iconMap: Record<string, any> = {
		LayoutDashboard,
		Users,
		MessageSquare,
		FileText,
		Plug,
		Database,
		Settings,
		Shield,
		Book,
		Activity
	};

	function getIcon(name: string) {
		return iconMap[name] || LayoutDashboard;
	}
</script>

<aside
	class={cn(
		'fixed left-0 top-0 h-screen brutal-border-r bg-card z-40 transition-all',
		collapsed ? 'w-16' : 'w-64'
	)}
>
	<div class="p-4 brutal-border-b">
		{#if !collapsed}
			<h1 class="text-xl font-bold">Platform</h1>
		{:else}
			<div class="w-8 h-8 brutal-border rounded-md flex items-center justify-center">
				P
			</div>
		{/if}
	</div>

	<nav class="p-4 space-y-2">
		{#each navItems as item}
			{@const Icon = getIcon(item.icon || 'LayoutDashboard')}
			{@const isActive = $page.url.pathname === item.href || $page.url.pathname.startsWith(item.href + '/')}
			<a
				href={item.href}
				class={cn(
					'flex items-center gap-3 px-4 py-3 rounded-md font-semibold transition-all',
					isActive
						? 'bg-primary text-primary-foreground brutal-shadow-sm'
						: 'hover:bg-muted',
					collapsed && 'justify-center'
				)}
			>
				<Icon class="w-5 h-5 flex-shrink-0" />
				{#if !collapsed}
					<span>{item.title}</span>
					{#if item.badge}
						<span class="ml-auto brutal-border rounded-full px-2 py-0.5 text-xs">
							{item.badge}
						</span>
					{/if}
				{/if}
			</a>
		{/each}
	</nav>

	<button
		class="absolute bottom-4 left-4 right-4 brutal-button w-auto"
		onclick={() => (collapsed = !collapsed)}
	>
		{#if collapsed}
			<ChevronRight class="w-4 h-4" />
		{:else}
			<ChevronLeft class="w-4 h-4" />
		{/if}
	</button>
</aside>


