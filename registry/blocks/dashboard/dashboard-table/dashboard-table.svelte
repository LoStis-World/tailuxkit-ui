<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardTableColumn = {
        key: string;
        label: string;
        numeric?: boolean;
        sortable?: boolean;
        from?: 'medium' | 'wide';
    };

    export type DashboardTableCell =
        string | number | { text: string; sort: string | number };

    export type DashboardTableRow = {
        id: string;
        status: string;
        detail?: string;
        href?: string;
        cells: Record<string, DashboardTableCell>;
    };

    export type DashboardTableStatus = {
        value: string;
        label: string;
        tone?: 'plain' | 'strong' | 'alert';
    };

    export type DashboardTableAction = {
        value: string;
        label: string;
        destructive?: boolean;
    };

    export type DashboardTableProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        columns?: DashboardTableColumn[];
        rows?: DashboardTableRow[];
        statuses?: DashboardTableStatus[];
        statusLabel?: string;
        allLabel?: string;
        bulkActions?: DashboardTableAction[];
        onaction?: (action: string, ids: string[]) => void;
        selected?: string[];
        searchLabel?: string;
        selectAllLabel?: string;
        selectLabel?: (name: string) => string;
        selectedLabel?: (count: number) => string;
        clearLabel?: string;
        emptyLabel?: string;
        resetLabel?: string;
        cell?: Snippet<[DashboardTableRow, DashboardTableColumn]>;
        actions?: Snippet;
        footer?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Badge } from '@/components/ui/badge';
    import { Button } from '@/components/ui/button';
    import * as Card from '@/components/ui/card';
    import { Input } from '@/components/ui/input';
    import * as Table from '@/components/ui/table';
    import { Checkbox } from '@/components/checkbox';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        title = 'Loans',
        columns = [
            { key: 'book', label: 'Book' },
            { key: 'reader', label: 'Reader', from: 'medium' },
            { key: 'due', label: 'Due' },
            {
                key: 'renewed',
                label: 'Renewed',
                numeric: true,
                from: 'wide',
            },
        ],
        rows = [
            {
                id: 'l1',
                status: 'overdue',
                detail: 'Mira Oduya',
                href: '#',
                cells: {
                    book: 'The Salt Path Home',
                    reader: 'Jonas Weller',
                    due: { text: 'Mar 2', sort: 302 },
                    renewed: 2,
                },
            },
            {
                id: 'l2',
                status: 'overdue',
                detail: 'Tomas Lind',
                href: '#',
                cells: {
                    book: 'Beekeeping in Small Gardens',
                    reader: 'Priya Raman',
                    due: { text: 'Mar 9', sort: 309 },
                    renewed: 0,
                },
            },
            {
                id: 'l3',
                status: 'due',
                detail: 'Edda Brandt',
                href: '#',
                cells: {
                    book: 'A Short History of Fog',
                    reader: 'Callum Reid',
                    due: { text: 'Mar 14', sort: 314 },
                    renewed: 1,
                },
            },
            {
                id: 'l4',
                status: 'due',
                detail: 'Paulo Serra',
                href: '#',
                cells: {
                    book: 'Nine Ways to Cross a River',
                    reader: 'Hanna Kivi',
                    due: { text: 'Mar 15', sort: 315 },
                    renewed: 0,
                },
            },
            {
                id: 'l5',
                status: 'lent',
                detail: 'Ruth Amsel',
                href: '#',
                cells: {
                    book: 'The Quiet Engine',
                    reader: 'Dario Conti',
                    due: { text: 'Mar 21', sort: 321 },
                    renewed: 0,
                },
            },
            {
                id: 'l6',
                status: 'lent',
                detail: 'Noor Haddad',
                href: '#',
                cells: {
                    book: 'Bread for Beginners',
                    reader: 'Jonas Weller',
                    due: { text: 'Mar 24', sort: 324 },
                    renewed: 1,
                },
            },
            {
                id: 'l7',
                status: 'lent',
                detail: 'Ines Falk',
                href: '#',
                cells: {
                    book: 'Maps of Places That Moved',
                    reader: 'Ayo Bello',
                    due: { text: 'Mar 28', sort: 328 },
                    renewed: 0,
                },
            },
        ],
        statuses = [
            { value: 'overdue', label: 'Overdue', tone: 'alert' },
            { value: 'due', label: 'Due soon', tone: 'strong' },
            { value: 'lent', label: 'Lent' },
        ],
        statusLabel = 'Status',
        allLabel = 'All',
        bulkActions = [
            { value: 'renew', label: 'Renew' },
            { value: 'remind', label: 'Send reminder' },
        ],
        onaction,
        selected = $bindable([]),
        searchLabel = 'Search loans',
        selectAllLabel = 'Select all rows',
        selectLabel = (name) => `Select ${name}`,
        selectedLabel = (count) => `${count} selected`,
        clearLabel = 'Clear selection',
        emptyLabel = 'Nothing matches this search.',
        resetLabel = 'Show all rows',
        cell,
        actions,
        footer,
        class: className,
        ...restProps
    }: DashboardTableProps = $props();

    const uid = $props.id();
    const from = {
        medium: 'hidden @2xl:table-cell',
        wide: 'hidden @4xl:table-cell',
    };
    const tones = {
        plain: 'secondary',
        strong: 'default',
        alert: 'destructive',
    } as const;

    let query = $state('');
    let status = $state('all');
    let sort = $state<{ key: string; down: boolean } | null>(null);
    let anchor: string | null = null;
    let ranged = false;

    const textOf = (value: DashboardTableCell | undefined) =>
        typeof value === 'object' ? value.text : String(value ?? '');
    const sortOf = (value: DashboardTableCell | undefined) =>
        typeof value === 'object' ? value.sort : (value ?? '');

    const visible = $derived.by(() => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        const found = rows.filter((row) => {
            const text = [
                row.detail ?? '',
                ...columns.map(({ key }) => textOf(row.cells[key])),
            ]
                .join(' ')
                .toLowerCase();

            return (
                (status === 'all' || row.status === status) &&
                words.every((word) => text.includes(word))
            );
        });

        if (!sort) {
            return found;
        }

        const { key, down } = sort;

        return found.sort((a, b) => {
            const [first, second] = [a, b].map(({ cells }) =>
                sortOf(cells[key]),
            );
            const order =
                typeof first === 'number' && typeof second === 'number'
                    ? first - second
                    : String(first).localeCompare(String(second), undefined, {
                          numeric: true,
                      });

            return down ? -order : order;
        });
    });
    const chosen = $derived(
        visible.filter(({ id }) => selected.includes(id)).map(({ id }) => id),
    );

    function sortBy(key: string) {
        sort =
            sort?.key !== key
                ? { key, down: false }
                : sort.down
                  ? null
                  : { key, down: true };
    }

    function pick(ids: string[], on: boolean) {
        selected = on
            ? [...new Set([...selected, ...ids])]
            : selected.filter((id) => !ids.includes(id));
    }

    function pickRow(id: string, on: boolean) {
        const order = visible.map((row) => row.id);
        const start = anchor === null ? -1 : order.indexOf(anchor);
        const end = order.indexOf(id);

        pick(
            ranged && start >= 0
                ? order.slice(Math.min(start, end), Math.max(start, end) + 1)
                : [id],
            on,
        );
        anchor = id;
        ranged = false;
    }

    function reset() {
        query = '';
        status = 'all';
    }
</script>

<section
    bind:this={ref}
    data-tlxk="dashboard-table"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-6xl p-4 sm:p-6', className)}
>
    <header class="mb-4 flex flex-wrap items-center gap-3">
        <Heading as="h2" id="{uid}-title" class="me-auto mb-0 text-xl">
            {title}
        </Heading>
        {@render actions?.()}
        <div
            class="flex w-full flex-col gap-3 @3xl:w-auto @3xl:flex-row @3xl:items-center"
        >
            {#if statuses.length}
                <SegmentedControl
                    label={statusLabel}
                    options={[{ value: 'all', label: allLabel }, ...statuses]}
                    bind:value={status}
                    class="[&_label]:px-2 @md:[&_label]:px-4"
                />
            {/if}
            <Input
                type="search"
                aria-label={searchLabel}
                placeholder={searchLabel}
                bind:value={query}
                class="@3xl:w-56"
            />
        </div>
    </header>

    <Card.Root class="gap-0 py-0">
        <Table.Root aria-labelledby="{uid}-title">
            <Table.Header>
                <Table.Row class="hover:bg-transparent">
                    {#if bulkActions.length}
                        <Table.Head scope="col" class="w-12 ps-4">
                            <Checkbox
                                aria-label={selectAllLabel}
                                class="flex"
                                disabled={!visible.length}
                                indeterminate={chosen.length > 0 &&
                                    chosen.length < visible.length}
                                bind:checked={
                                    () =>
                                        visible.length > 0 &&
                                        chosen.length === visible.length,
                                    (on) =>
                                        pick(
                                            visible.map(({ id }) => id),
                                            on,
                                        )
                                }
                            />
                        </Table.Head>
                    {/if}
                    {#each columns as column (column.key)}
                        <Table.Head
                            scope="col"
                            aria-sort={sort?.key === column.key
                                ? sort.down
                                    ? 'descending'
                                    : 'ascending'
                                : undefined}
                            data-numeric={column.numeric ? '' : undefined}
                            class={cn(
                                'px-4 text-muted-foreground',
                                column.numeric && 'text-end',
                                column.from && from[column.from],
                            )}
                        >
                            {#if column.sortable === false}
                                {column.label}
                            {:else}
                                <button
                                    type="button"
                                    onclick={() => sortBy(column.key)}
                                    class="group/sort inline-flex cursor-pointer in-data-numeric:flex-row-reverse items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 in-aria-[sort]:text-foreground"
                                >
                                    {column.label}
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        aria-hidden="true"
                                        class="size-3.5 opacity-0 transition-[rotate,opacity] duration-200 group-hover/sort:opacity-50 group-focus-visible/sort:opacity-50 in-aria-[sort]:opacity-100 in-aria-[sort=descending]:rotate-180"
                                    >
                                        <path d="M12 19V5M6 11l6-6 6 6" />
                                    </svg>
                                </button>
                            {/if}
                        </Table.Head>
                    {/each}
                    {#if statuses.length}
                        <Table.Head
                            scope="col"
                            class="px-4 text-muted-foreground"
                        >
                            {statusLabel}
                        </Table.Head>
                    {/if}
                </Table.Row>
            </Table.Header>
            <Table.Body>
                {#each visible as row (row.id)}
                    {const state = $derived(
                        statuses.find(({ value }) => value === row.status),
                    )}
                    <Table.Row
                        data-tlxk="dashboard-table-row"
                        class="has-checked:bg-primary/8"
                    >
                        {#if bulkActions.length}
                            <Table.Cell class="w-12 ps-4 select-none">
                                <Checkbox
                                    aria-label={selectLabel(
                                        textOf(row.cells[columns[0].key]),
                                    )}
                                    class="flex"
                                    onclick={(event) =>
                                        (ranged = event.shiftKey)}
                                    bind:checked={
                                        () => selected.includes(row.id),
                                        (on) => pickRow(row.id, on)
                                    }
                                />
                            </Table.Cell>
                        {/if}
                        {#each columns as column, c (column.key)}
                            {const Cell = $derived(
                                c === 0 ? Table.Head : Table.Cell,
                            )}
                            <Cell
                                scope={c === 0 ? 'row' : undefined}
                                class={cn(
                                    'h-auto px-4 py-3 font-normal',
                                    column.numeric && 'text-end tabular-nums',
                                    c === 0 && 'whitespace-normal',
                                    column.from && from[column.from],
                                )}
                            >
                                {#if cell}
                                    {@render cell(row, column)}
                                {:else if c === 0}
                                    {#if row.href}
                                        <a
                                            href={row.href}
                                            class="rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                        >
                                            {textOf(row.cells[column.key])}
                                        </a>
                                    {:else}
                                        <span class="font-medium">
                                            {textOf(row.cells[column.key])}
                                        </span>
                                    {/if}
                                    {#if row.detail}
                                        <span
                                            class="mt-0.5 block text-muted-foreground"
                                        >
                                            {row.detail}
                                        </span>
                                    {/if}
                                {:else}
                                    {textOf(row.cells[column.key])}
                                {/if}
                            </Cell>
                        {/each}
                        {#if statuses.length}
                            <Table.Cell class="px-4 py-3">
                                {#if state}
                                    <Badge
                                        variant={tones[state.tone ?? 'plain']}
                                    >
                                        {state.label}
                                    </Badge>
                                {/if}
                            </Table.Cell>
                        {/if}
                    </Table.Row>
                {:else}
                    <Table.Row>
                        <Table.Cell
                            colspan={columns.length + 2}
                            class="px-4 py-14 text-center text-muted-foreground"
                        >
                            <p>{emptyLabel}</p>
                            <Button
                                variant="outline"
                                size="sm"
                                class="mt-4"
                                onclick={reset}
                            >
                                {resetLabel}
                            </Button>
                        </Table.Cell>
                    </Table.Row>
                {/each}
            </Table.Body>
        </Table.Root>
        {#if footer}
            <Card.Footer
                class="flex-wrap justify-between gap-3 border-t px-4 py-3 text-muted-foreground"
            >
                {@render footer()}
            </Card.Footer>{/if}
    </Card.Root>

    {#if bulkActions.length}
        <div
            role="group"
            aria-label={selectedLabel(chosen.length)}
            inert={!chosen.length}
            data-tlxk="dashboard-table-actions"
            data-open={chosen.length ? '' : undefined}
            class="sticky bottom-4 z-10 mx-auto mt-3 flex w-fit max-w-full translate-y-3 flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border bg-popover p-2 ps-4 text-popover-foreground opacity-0 shadow-xl shadow-black/10 data-open:translate-y-0 data-open:opacity-100 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] dark:shadow-black/40"
        >
            <p class="text-sm font-medium tabular-nums">
                {selectedLabel(chosen.length)}
            </p>
            <div class="flex flex-wrap gap-2">
                {#each bulkActions as action (action.value)}
                    <Button
                        size="sm"
                        variant={action.destructive ? 'destructive' : 'outline'}
                        onclick={() => onaction?.(action.value, chosen)}
                    >
                        {action.label}
                    </Button>
                {/each}
                <Button
                    size="icon-sm"
                    variant="ghost"
                    aria-label={clearLabel}
                    onclick={() => (selected = [])}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        aria-hidden="true"
                    >
                        <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                </Button>
            </div>
        </div>
        <p aria-live="polite" class="sr-only">
            {chosen.length ? selectedLabel(chosen.length) : ''}
        </p>
    {/if}
</section>
