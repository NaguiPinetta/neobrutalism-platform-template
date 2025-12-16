<script lang="ts">
	import { cn } from '$lib/utils/cn';

	interface Column<T = any> {
		key: keyof T | string;
		label: string;
		render?: (row: T) => string | unknown;
	}

	interface Props<T = any> {
		columns: Column<T>[];
		data: T[];
		class?: string;
		onRowClick?: (row: T) => void;
	}

	let { columns, data, class: className = '', onRowClick }: Props = $props();
</script>

<div class={cn('overflow-x-auto', className)}>
	<table class="w-full border-collapse">
		<thead>
			<tr class="brutal-border-b-2">
				{#each columns as column}
					<th class="text-left p-4 font-bold bg-muted/50">{column.label}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each data as row, i}
				<tr
					class={cn(
						'brutal-border-b cursor-pointer transition-colors hover:bg-muted/30',
						i === data.length - 1 && 'border-b-0'
					)}
					onclick={() => onRowClick?.(row)}
				>
					{#each columns as column}
						{@const value = column.render ? column.render(row) : row[column.key as keyof typeof row]}
						<td class="p-4">
							{#if typeof value === 'string' && value.includes('<')}
								{@html value}
							{:else}
								{String(value ?? '')}
							{/if}
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

