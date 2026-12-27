<script lang="ts">
    import { getInitials } from '@/lib/get-initials.js';
    import * as Avatar from '@/components/ui/avatar';
    import type { AvatarSpreadPerson } from './avatar-spread.svelte';

    let {
        person,
        size,
    }: { person: AvatarSpreadPerson; size: 'sm' | 'default' | 'lg' } = $props();
</script>

<svelte:element
    this={person.href ? 'a' : 'span'}
    href={person.href}
    tabindex={person.href ? undefined : 0}
    data-tlxk="avatar-spread-person"
    class="group/person relative block rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
>
    <Avatar.Root
        {size}
        aria-hidden="true"
        class="ring-2 ring-background group-hover/person:-translate-y-1 group-hover/person:scale-115 group-focus-visible/person:-translate-y-1 group-focus-visible/person:scale-115 motion-safe:transition-[translate,scale] motion-safe:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))]"
    >
        {#if person.image}
            <Avatar.Image src={person.image} alt="" />
        {/if}
        <Avatar.Fallback>{getInitials(person.name)}</Avatar.Fallback>
    </Avatar.Root>
    <span
        data-tlxk="avatar-spread-label"
        class="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-max max-w-48 -translate-x-1/2 translate-y-1 rounded-lg bg-foreground px-2.5 py-1 text-center text-xs font-medium text-background opacity-0 group-hover/person:translate-y-0 group-hover/person:opacity-100 group-focus-visible/person:translate-y-0 group-focus-visible/person:opacity-100 motion-safe:transition-[translate,opacity] motion-safe:duration-200"
    >
        {person.name}
        {#if person.note}
            <span class="block font-normal opacity-80">{person.note}</span>
        {/if}
    </span>
</svelte:element>
