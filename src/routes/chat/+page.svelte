<script lang="ts">
	import type { PageData } from './$types';
	import BrutalCard from '$lib/components/brutal/BrutalCard.svelte';
	import BrutalButton from '$lib/components/brutal/BrutalButton.svelte';
	import BrutalInput from '$lib/components/brutal/BrutalInput.svelte';
	import { getMessagesByThreadId, getThreadById } from '$lib/mock/chat';
	import type { ChatThread, ChatMessage } from '$lib/types';
	import { Send } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();
	let selectedThreadId = $state<string | null>(null);
	let searchQuery = $state('');
	let messageInput = $state('');

	const selectedThread = $derived(
		selectedThreadId ? getThreadById(selectedThreadId) : null
	);
	const messages = $derived(
		selectedThreadId ? getMessagesByThreadId(selectedThreadId) : []
	);

	const filteredThreads = $derived(
		data.threads.filter((thread) =>
			thread.title.toLowerCase().includes(searchQuery.toLowerCase())
		)
	);

	function sendMessage() {
		if (!messageInput.trim() || !selectedThreadId) return;
		messageInput = '';
		// In a real app, this would send to the backend
	}
</script>

<div class="h-[calc(100vh-8rem)] flex gap-4">
	<!-- Thread List -->
	<div class="w-80 flex-shrink-0">
		<BrutalCard class="h-full flex flex-col">
			<div class="mb-4">
				<BrutalInput placeholder="Search threads..." bind:value={searchQuery} />
			</div>
			<div class="flex-1 overflow-y-auto space-y-2">
				{#each filteredThreads as thread}
					<button
						class={[
							'w-full text-left p-4 rounded-md brutal-border transition-all',
							selectedThreadId === thread.id
								? 'bg-primary text-primary-foreground'
								: 'hover:bg-muted'
						]
							.filter(Boolean)
							.join(' ')}
						onclick={() => (selectedThreadId = thread.id)}
					>
						<div class="font-semibold mb-1">{thread.title}</div>
						<div class="text-sm opacity-80 truncate">{thread.lastMessage}</div>
						{#if thread.unreadCount > 0}
							<span class="brutal-border rounded-full px-2 py-0.5 text-xs mt-2 inline-block">
								{thread.unreadCount} unread
							</span>
						{/if}
					</button>
				{/each}
			</div>
		</BrutalCard>
	</div>

	<!-- Messages -->
	<div class="flex-1 flex flex-col">
		{#if selectedThread}
			<BrutalCard class="flex-1 flex flex-col">
				<div class="brutal-border-b pb-4 mb-4">
					<h2 class="text-xl font-bold">{selectedThread.title}</h2>
					<p class="text-sm text-muted-foreground">
						{selectedThread.participants.join(', ')}
					</p>
				</div>

				<div class="flex-1 overflow-y-auto space-y-4 mb-4">
					{#each messages as message}
						<div class="flex gap-3">
							<div class="w-8 h-8 rounded-full brutal-border flex items-center justify-center font-bold flex-shrink-0">
								{message.authorName[0]}
							</div>
							<div class="flex-1">
								<div class="flex items-center gap-2 mb-1">
									<span class="font-semibold">{message.authorName}</span>
									<span class="text-xs text-muted-foreground">
										{new Date(message.timestamp).toLocaleString()}
									</span>
								</div>
								<p class="brutal-border p-3 rounded-md bg-muted/50">{message.content}</p>
							</div>
						</div>
					{/each}
				</div>

				<div class="flex gap-2">
					<textarea
						bind:value={messageInput}
						placeholder="Type a message..."
						class="brutal-input flex-1 min-h-[80px] resize-none"
						onkeydown={(e) => {
							if (e.key === 'Enter' && !e.shiftKey) {
								e.preventDefault();
								sendMessage();
							}
						}}
					></textarea>
					<BrutalButton variant="primary" onclick={sendMessage}>
						<Send class="w-4 h-4" />
					</BrutalButton>
				</div>
			</BrutalCard>
		{:else}
			<BrutalCard class="flex-1 flex items-center justify-center">
				<p class="text-muted-foreground">Select a thread to view messages</p>
			</BrutalCard>
		{/if}
	</div>

	<!-- Info Panel -->
	{#if selectedThread}
		<div class="w-80 flex-shrink-0">
			<BrutalCard class="h-full">
				<h3 class="text-lg font-bold mb-4">Thread Info</h3>
				<div class="space-y-4">
					<div>
						<p class="text-sm text-muted-foreground mb-1">Participants</p>
						<div class="space-y-1">
							{#each selectedThread.participants as participant}
								<p class="font-semibold">{participant}</p>
							{/each}
						</div>
					</div>
					{#if selectedThread.tags && selectedThread.tags.length > 0}
						<div>
							<p class="text-sm text-muted-foreground mb-2">Tags</p>
							<div class="flex flex-wrap gap-2">
								{#each selectedThread.tags as tag}
									<span class="brutal-border rounded-full px-2 py-1 text-xs">
										{tag}
									</span>
								{/each}
							</div>
						</div>
					{/if}
				</div>
			</BrutalCard>
		</div>
	{/if}
</div>

