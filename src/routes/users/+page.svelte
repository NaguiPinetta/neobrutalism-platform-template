<script lang="ts">
	import type { PageData } from './$types';
	import DataTable from '$lib/components/DataTable.svelte';
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalButton from '$lib/components/brutal/BrutalButton.svelte';
	import BrutalInput from '$lib/components/brutal/BrutalInput.svelte';
	import type { User } from '$lib/types';
	import { X } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();
	let searchQuery = $state('');
	let statusFilter = $state<string>('all');
	let selectedUser = $state<User | null>(null);

	const filteredUsers = $derived(
		data.users.filter(
			(user) =>
				(user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
					user.email.toLowerCase().includes(searchQuery.toLowerCase())) &&
				(statusFilter === 'all' || user.status === statusFilter)
		)
	);

	const columns = [
		{ key: 'name', label: 'Name' },
		{ key: 'email', label: 'Email' },
		{
			key: 'role',
			label: 'Role',
			render: (user: User) => {
				const classes = 'brutal-border rounded-full px-2 py-1 text-xs font-semibold';
				return `<span class="${classes}">${user.role}</span>`;
			}
		},
		{
			key: 'status',
			label: 'Status',
			render: (user: User) => {
				const baseClasses = 'brutal-border rounded-full px-2 py-1 text-xs font-semibold';
				const statusClasses =
					user.status === 'active'
						? 'bg-green-100 dark:bg-green-900'
						: user.status === 'inactive'
							? 'bg-gray-100 dark:bg-gray-800'
							: 'bg-yellow-100 dark:bg-yellow-900';
				return `<span class="${baseClasses} ${statusClasses}">${user.status}</span>`;
			}
		}
	];
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<h1 class="text-3xl font-bold">Users</h1>
		<BrutalButton variant="primary">Invite User</BrutalButton>
	</div>

	<BrutalCard>
		<div class="flex gap-4 mb-6">
			<BrutalInput
				placeholder="Search users..."
				bind:value={searchQuery}
				class="flex-1"
			/>
			<select bind:value={statusFilter} class="brutal-input">
				<option value="all">All Status</option>
				<option value="active">Active</option>
				<option value="inactive">Inactive</option>
				<option value="pending">Pending</option>
			</select>
		</div>

		<DataTable columns={columns} data={filteredUsers} onRowClick={(user) => (selectedUser = user)} />
	</BrutalCard>
</div>

{#if selectedUser}
	<div
		class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
		onclick={() => (selectedUser = null)}
	>
		<BrutalCard class="w-full max-w-md" onclick={(e) => e.stopPropagation()}>
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold">User Details</h2>
				<button class="brutal-button p-2" onclick={() => (selectedUser = null)}>
					<X class="w-4 h-4" />
				</button>
			</div>
			<div class="space-y-3">
				<div>
					<p class="text-sm text-muted-foreground">Name</p>
					<p class="font-semibold">{selectedUser.name}</p>
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Email</p>
					<p class="font-semibold">{selectedUser.email}</p>
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Role</p>
					<p class="font-semibold">{selectedUser.role}</p>
				</div>
				<div>
					<p class="text-sm text-muted-foreground">Status</p>
					<p class="font-semibold">{selectedUser.status}</p>
				</div>
			</div>
		</BrutalCard>
	</div>
{/if}

