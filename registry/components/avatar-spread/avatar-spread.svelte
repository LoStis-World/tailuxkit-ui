<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AvatarSpreadPerson = {
        name: string;
        note?: string;
        image?: string;
        href?: string;
    };

    export type AvatarSpreadProps = WithElementRef<
        HTMLAttributes<HTMLUListElement>
    > & {
        people: AvatarSpreadPerson[];
        max?: number;
        size?: 'sm' | 'default' | 'lg';
        moreLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Avatar from '@/components/ui/avatar';
    import Person from './avatar-spread-person.svelte';

    let {
        ref = $bindable(null),
        people,
        max = 5,
        size = 'default',
        moreLabel = 'more people',
        class: className,
        ...restProps
    }: AvatarSpreadProps = $props();

    const item =
        'relative before:absolute before:inset-y-0 hover:z-10 hover:before:-inset-x-(--push) has-focus-visible:z-10 motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:ease-out [&:has(~li:hover)]:-translate-x-(--push) [&:has(~li_:focus-visible)]:-translate-x-(--push) [li:has(:focus-visible)~&]:translate-x-(--push) [li:hover~&]:translate-x-(--push)';
</script>

<ul
    bind:this={ref}
    role="list"
    data-tlxk="avatar-spread"
    {...restProps}
    class={cn(
        'group/avatar-group flex w-fit items-center -space-x-2 [--push:0.5rem] rtl:[--push:-0.5rem]',
        className,
    )}
>
    {#each people.slice(0, max) as person, i (i)}
        <li class={item}><Person {person} {size} /></li>
    {/each}
    {#if people.length > max}
        <li class={item}>
            <details
                data-tlxk="avatar-spread-more"
                class="group/more flex items-center open:[&::details-content]:contents"
            >
                <summary
                    class="relative block cursor-pointer list-none rounded-full outline-none group-open/more:order-last focus-visible:z-10 focus-visible:ring-[3px] focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
                >
                    <Avatar.GroupCount
                        data-size={size}
                        class="transition-colors hover:bg-foreground hover:text-background data-[size=lg]:size-10 data-[size=sm]:size-6 data-[size=sm]:text-xs"
                    >
                        <span class="group-open/more:hidden">
                            +{people.length - max}
                        </span>
                        <svg
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            aria-hidden="true"
                            class="hidden group-open/more:block"
                        >
                            <path d="M2.5 6h7" />
                        </svg>
                        <span class="sr-only">{moreLabel}</span>
                    </Avatar.GroupCount>
                </summary>
                <ul role="list" class="flex items-center -space-x-2 pe-2">
                    {#each people.slice(max) as person, i (i)}
                        <li
                            style:--i={i}
                            class={cn(
                                item,
                                'motion-safe:transition-[translate,opacity] motion-safe:delay-[calc(var(--i)*40ms)] motion-safe:group-open/more:starting:-translate-x-4 motion-safe:group-open/more:starting:opacity-0 [ul:has(:hover)>&]:delay-0',
                            )}
                        >
                            <Person {person} {size} />
                        </li>
                    {/each}
                </ul>
            </details>
        </li>
    {/if}
</ul>
