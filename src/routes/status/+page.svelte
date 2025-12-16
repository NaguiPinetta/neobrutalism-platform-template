<script lang="ts">
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import { CheckCircle, XCircle, AlertCircle } from 'lucide-svelte';
</script>

<div class="space-y-6">
	<h1 class="text-3xl font-bold">System Status</h1>

	<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
		<BrutalCard>
			<div class="flex items-center gap-3">
				<CheckCircle class="w-8 h-8 text-green-500" />
				<div>
					<p class="font-semibold">API</p>
					<p class="text-sm text-muted-foreground">Operational</p>
				</div>
			</div>
		</BrutalCard>

		<BrutalCard>
			<div class="flex items-center gap-3">
				<CheckCircle class="w-8 h-8 text-green-500" />
				<div>
					<p class="font-semibold">Database</p>
					<p class="text-sm text-muted-foreground">Operational</p>
				</div>
			</div>
		</BrutalCard>

		<BrutalCard>
			<div class="flex items-center gap-3">
				<AlertCircle class="w-8 h-8 text-yellow-500" />
				<div>
					<p class="font-semibold">Cache</p>
					<p class="text-sm text-muted-foreground">Degraded</p>
				</div>
			</div>
		</BrutalCard>
	</div>

	<BrutalCard>
		<h2 class="text-xl font-bold mb-4">System Health</h2>
		<p class="text-muted-foreground">Overall system status: 99.9% uptime</p>
	</BrutalCard>
</div>

