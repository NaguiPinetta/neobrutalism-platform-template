<script lang="ts">
	import type { PageData } from './$types';
	import DataTable from '$lib/components/DataTable.svelte';
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalButton from '$lib/components/brutal/BrutalButton.svelte';
	import type { User } from '$lib/types';
	import { X } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();
	let inviteModalOpen = $state(false);
	let inviteEmail = $state('');

	const columns = [
		{ key: 'name', label: 'Name' },
		{ key: 'email', label: 'Email' },
		{
			key: 'role',
			label: 'Role',
			render: (user: User) => {
				return `<select class="brutal-input text-sm" data-user-id="${user.id}" data-role="${user.role}">
					<option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
					<option value="user" ${user.role === 'user' ? 'selected' : ''}>User</option>
					<option value="viewer" ${user.role === 'viewer' ? 'selected' : ''}>Viewer</option>
				</select>`;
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
		<h1 class="text-3xl font-bold">Admin - Users</h1>
		<BrutalButton variant="primary" onclick={() => (inviteModalOpen = true)}>
			Invite User
		</BrutalButton>
	</div>

	<BrutalCard>
		<DataTable columns={columns} data={data.users} />
	</BrutalCard>
</div>

{#if inviteModalOpen}
	<div
		class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
		onclick={() => (inviteModalOpen = false)}
	>
		<BrutalCard class="w-full max-w-md" onclick={(e) => e.stopPropagation()}>
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold">Invite User</h2>
				<button class="brutal-button p-2" onclick={() => (inviteModalOpen = false)}>
					<X class="w-4 h-4" />
				</button>
			</div>
			<div class="space-y-4">
				<div>
					<label class="block text-sm font-semibold mb-2">Email</label>
					<input
						type="email"
						bind:value={inviteEmail}
						placeholder="user@example.com"
						class="brutal-input w-full"
					/>
				</div>
				<div>
					<label class="block text-sm font-semibold mb-2">Role</label>
					<select class="brutal-input w-full">
						<option value="user">User</option>
						<option value="viewer">Viewer</option>
						<option value="admin">Admin</option>
					</select>
				</div>
				<BrutalButton variant="primary" class="w-full" onclick={() => {
					console.log('Invite:', inviteEmail);
					inviteModalOpen = false;
					inviteEmail = '';
				}}>
					Send Invitation
				</BrutalButton>
			</div>
		</BrutalCard>
	</div>
{/if}

