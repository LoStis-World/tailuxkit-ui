<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosRevealItem = {
        name: string;
        result: string;
        src?: PictureSource;
        href?: string;
    };

    export type LogosRevealProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        items?: LogosRevealItem[];
    };
</script>

<script lang="ts">
    import { Picture } from '@/components/picture';
    import { cn } from '@/lib/utils.js';

    const shapes = [
        'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z',
        'M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z',
        'M12 3 21.5 20h-19L12 3Z',
        'M4 4h7v16H4zM13 4h7v7h-7zM13 13h7v7h-7z',
        'M12 2c1.7 4.6 5.4 8.3 10 10-4.6 1.7-8.3 5.4-10 10-1.7-4.6-5.4-8.3-10-10 4.6-1.7 8.3-5.4 10-10Z',
        'M3 12a9 9 0 0 1 18 0h-6a3 3 0 0 0-6 0H3Zm0 2h18v6H3z',
    ];

    let {
        ref = $bindable(null),
        title = 'What our customers got out of it',
        items = [
            { name: 'Halden', result: '41% fewer double bookings' },
            { name: 'Quillsby', result: 'The rota done by Thursday' },
            { name: 'Ostra', result: 'Two hours of admin saved a day' },
            { name: 'Brightfold', result: 'Shifts swapped without a call' },
            { name: 'Pinecast', result: 'One calendar for five rooms' },
            { name: 'Marlow', result: 'Moved over in an afternoon' },
            { name: 'Tidewell', result: 'Reminders in four languages' },
            { name: 'Fernhill', result: 'Every gap filled the same day' },
        ],
        class: className,
        ...restProps
    }: LogosRevealProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-reveal"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if title}
        <p class="text-center text-muted-foreground">
            {title}
        </p>
    {/if}
    <ul
        role="list"
        class="mt-10 grid grid-cols-2 gap-px overflow-clip rounded-[calc(var(--radius)*2.5)] border bg-border md:grid-cols-4"
    >
        {#each items as item, i (item.name)}
            <li
                data-tlxk="logos-reveal-item"
                class="group/logo relative grid h-40 overflow-clip sm:h-48 bg-background text-muted-foreground"
            >
                <span
                    class="grid place-items-center px-4 transition-[translate,opacity] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] col-start-1 row-start-1 group-focus-within/logo:-translate-y-6 group-hover/logo:-translate-y-6 motion-reduce:transition-none"
                >
                    {#if item.src}
                        <Picture
                            sizes="8rem"
                            src={item.src}
                            alt={item.name}
                            class="h-7 w-auto max-w-32 object-contain"
                        />
                    {:else}
                        <span
                            class="inline-flex items-center gap-2 font-heading font-semibold tracking-tight text-foreground"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                class="size-6 fill-current"
                            >
                                <path
                                    d={shapes[i % shapes.length]}
                                    fill-rule="evenodd"
                                />
                            </svg>
                            {item.name}
                        </span>
                    {/if}
                </span>
                <span
                    class="self-end px-4 pb-4 text-center text-balance sm:pb-8 transition-[translate,opacity] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] col-start-1 row-start-1 group-focus-within/logo:translate-y-0 group-focus-within/logo:opacity-100 group-hover/logo:translate-y-0 group-hover/logo:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0"
                >
                    {#if item.href}
                        <a
                            href={item.href}
                            class="outline-none after:absolute after:inset-0 focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
                        >
                            {item.result}
                        </a>
                    {:else}
                        {item.result}
                    {/if}
                </span>
            </li>
        {/each}
    </ul>
</section>
