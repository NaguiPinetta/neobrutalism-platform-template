<script lang="ts">
	import type { PageData } from './$types';
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalButton from '$lib/components/brutal/BrutalButton.svelte';
	import { Users, Database, MessageSquare, Activity } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();
</script>

<div class="space-y-6">
	<h1 class="text-3xl font-bold mb-6">Dashboard</h1>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
		<BrutalCard>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-muted-foreground mb-1">Total Users</p>
					<p class="text-3xl font-bold">142</p>
				</div>
				<Users class="w-10 h-10 text-primary" />
			</div>
		</BrutalCard>

		<BrutalCard>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-muted-foreground mb-1">Datasets</p>
					<p class="text-3xl font-bold">8</p>
				</div>
				<Database class="w-10 h-10 text-primary" />
			</div>
		</BrutalCard>

		<BrutalCard>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-muted-foreground mb-1">Active Chats</p>
					<p class="text-3xl font-bold">12</p>
				</div>
				<MessageSquare class="w-10 h-10 text-primary" />
			</div>
		</BrutalCard>

		<BrutalCard>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-muted-foreground mb-1">System Health</p>
					<p class="text-3xl font-bold">99.9%</p>
				</div>
				<Activity class="w-10 h-10 text-primary" />
			</div>
		</BrutalCard>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
		<BrutalCard>
			<h2 class="text-xl font-bold mb-4">Recent Activity</h2>
			<div class="space-y-3">
				{#each data.recentLogs as log}
					<div class="flex items-start gap-3 p-3 rounded-md hover:bg-muted/50">
						<div
							class={[
								'w-2 h-2 rounded-full mt-2',
								log.severity === 'error' && 'bg-destructive',
								log.severity === 'warning' && 'bg-yellow-500',
								log.severity === 'success' && 'bg-green-500',
								log.severity === 'info' && 'bg-primary'
							].filter(Boolean).join(' ')}
						></div>
						<div class="flex-1">
							<p class="font-semibold text-sm">{log.message}</p>
							<p class="text-xs text-muted-foreground">
								{new Date(log.timestamp).toLocaleString()}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</BrutalCard>

		<BrutalCard>
			<h2 class="text-xl font-bold mb-4">Quick Actions</h2>
			<div class="space-y-3">
				<BrutalButton variant="primary" class="w-full justify-center">
					Create User
				</BrutalButton>
				<BrutalButton variant="primary" class="w-full justify-center">
					Upload Dataset
				</BrutalButton>
				<BrutalButton variant="primary" class="w-full justify-center">
					Connect Integration
				</BrutalButton>
			</div>
		</BrutalCard>
	</div>
</div>

