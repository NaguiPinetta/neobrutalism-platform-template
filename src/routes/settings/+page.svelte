<script lang="ts">
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalButton from '$lib/components/brutal/BrutalButton.svelte';
	import BrutalInput from '$lib/components/brutal/BrutalInput.svelte';
	import { theme } from '$lib/stores/theme';

	let activeTab = $state('general');
	let density = $state('comfortable');
</script>

<div class="space-y-6">
	<h1 class="text-3xl font-bold">Settings</h1>

	<div class="flex gap-4 mb-6 brutal-border-b">
		<button
			class={[
				'px-4 py-2 font-semibold transition-colors',
				activeTab === 'general'
					? 'brutal-border-b-2 border-b-foreground'
					: 'text-muted-foreground hover:text-foreground'
			]
				.filter(Boolean)
				.join(' ')}
			onclick={() => (activeTab = 'general')}
		>
			General
		</button>
		<button
			class={[
				'px-4 py-2 font-semibold transition-colors',
				activeTab === 'appearance'
					? 'brutal-border-b-2 border-b-foreground'
					: 'text-muted-foreground hover:text-foreground'
			]
				.filter(Boolean)
				.join(' ')}
			onclick={() => (activeTab = 'appearance')}
		>
			Appearance
		</button>
		<button
			class={[
				'px-4 py-2 font-semibold transition-colors',
				activeTab === 'security'
					? 'brutal-border-b-2 border-b-foreground'
					: 'text-muted-foreground hover:text-foreground'
			]
				.filter(Boolean)
				.join(' ')}
			onclick={() => (activeTab = 'security')}
		>
			Security
		</button>
		<button
			class={[
				'px-4 py-2 font-semibold transition-colors',
				activeTab === 'billing'
					? 'brutal-border-b-2 border-b-foreground'
					: 'text-muted-foreground hover:text-foreground'
			]
				.filter(Boolean)
				.join(' ')}
			onclick={() => (activeTab = 'billing')}
		>
			Billing
		</button>
	</div>

	{#if activeTab === 'general'}
		<BrutalCard>
			<h2 class="text-xl font-bold mb-4">General Settings</h2>
			<div class="space-y-4">
				<div>
					<label class="block text-sm font-semibold mb-2">Organization Name</label>
					<BrutalInput placeholder="My Organization" />
				</div>
				<div>
					<label class="block text-sm font-semibold mb-2">Timezone</label>
					<select class="brutal-input w-full">
						<option>UTC</option>
						<option>America/New_York</option>
						<option>Europe/London</option>
					</select>
				</div>
			</div>
		</BrutalCard>
	{:else if activeTab === 'appearance'}
		<BrutalCard>
			<h2 class="text-xl font-bold mb-4">Appearance</h2>
			<div class="space-y-4">
				<div>
					<label class="block text-sm font-semibold mb-2">Theme</label>
					<div class="flex gap-2">
						<BrutalButton
							variant={$theme === 'light' ? 'primary' : 'default'}
							onclick={() => (theme.set('light'))}
						>
							Light
						</BrutalButton>
						<BrutalButton
							variant={$theme === 'dark' ? 'primary' : 'default'}
							onclick={() => (theme.set('dark'))}
						>
							Dark
						</BrutalButton>
					</div>
				</div>
				<div>
					<label class="block text-sm font-semibold mb-2">Density</label>
					<select bind:value={density} class="brutal-input w-full">
						<option value="comfortable">Comfortable</option>
						<option value="compact">Compact</option>
					</select>
				</div>
			</div>
		</BrutalCard>
	{:else if activeTab === 'security'}
		<BrutalCard>
			<h2 class="text-xl font-bold mb-4">Security</h2>
			<div class="space-y-4">
				<div>
					<label class="block text-sm font-semibold mb-2">Change Password</label>
					<BrutalInput type="password" placeholder="New password" class="mb-2" />
					<BrutalInput type="password" placeholder="Confirm password" />
				</div>
				<BrutalButton variant="primary">Update Password</BrutalButton>
			</div>
		</BrutalCard>
	{:else if activeTab === 'billing'}
		<BrutalCard>
			<h2 class="text-xl font-bold mb-4">Billing</h2>
			<p class="text-muted-foreground">Billing settings coming soon...</p>
		</BrutalCard>
	{/if}
</div>

