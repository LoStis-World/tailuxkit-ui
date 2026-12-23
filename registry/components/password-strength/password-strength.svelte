<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { PasswordScore } from './strength.js';

    export type PasswordRule = {
        label: string;
        test: (password: string) => boolean;
    };

    export type PasswordStrengthProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        value?: string;
        score?: PasswordScore;
        known?: string[];
        label?: string;
        levels?: [string, string, string, string, string];
        rules?: PasswordRule[];
        metLabel?: string;
        unmetLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getPasswordStrength } from './strength.js';

    let {
        ref = $bindable(null),
        value = '',
        score,
        known = [],
        label = 'Password strength',
        levels = ['Not entered', 'Weak', 'Fair', 'Good', 'Strong'],
        rules = [],
        metLabel = 'done',
        unmetLabel = 'still missing',
        class: className,
        ...restProps
    }: PasswordStrengthProps = $props();

    const current = $derived(score ?? getPasswordStrength(value, known));
</script>

<div
    bind:this={ref}
    data-tlxk="password-strength"
    data-score={current}
    {...restProps}
    class={cn('group/strength flex flex-col gap-2 text-sm', className)}
>
    <div aria-hidden="true" class="grid grid-cols-4 gap-1.5">
        {#each { length: 4 }, i (i)}
            <span
                data-tlxk="password-strength-bar"
                class="h-1.5 overflow-hidden rounded-full bg-foreground/15"
            >
                <span
                    data-filled={i < current ? '' : undefined}
                    class="block size-full origin-left scale-x-0 rounded-full bg-success group-data-[score=1]/strength:bg-destructive group-data-[score=2]/strength:bg-warning group-data-[score=3]/strength:bg-info data-filled:scale-x-100 motion-safe:transition-[scale,background-color] motion-safe:duration-300 rtl:origin-right"
                ></span>
            </span>
        {/each}
    </div>
    <p
        data-tlxk="password-strength-label"
        aria-live="polite"
        class="flex justify-between gap-4 text-muted-foreground"
    >
        <span>{label}<span class="sr-only">:</span></span>
        <span class="font-medium text-foreground">{levels[current]}</span>
    </p>
    {#if rules.length}
        <ul
            role="list"
            data-tlxk="password-strength-rules"
            class="grid gap-1.5 text-muted-foreground"
        >
            {#each rules as rule (rule.label)}
                {const met = $derived(rule.test(value))}
                <li
                    data-met={met ? '' : undefined}
                    class="group/rule flex items-start gap-2 data-met:text-foreground"
                >
                    <span
                        aria-hidden="true"
                        class="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-current/40 group-data-met/rule:border-success group-data-met/rule:bg-success group-data-met/rule:text-success-foreground motion-safe:transition-colors motion-safe:duration-200"
                    >
                        <svg
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-2.5 [stroke-dasharray:12] [stroke-dashoffset:12] group-data-met/rule:[stroke-dashoffset:0] motion-safe:transition-[stroke-dashoffset] motion-safe:duration-200"
                        >
                            <path d="m2.5 6.5 2.5 2.5 4.5-5.5" />
                        </svg>
                    </span>
                    <span>
                        {rule.label}
                        <span class="sr-only">
                            ({met ? metLabel : unmetLabel})
                        </span>
                    </span>
                </li>
            {/each}
        </ul>
    {/if}
</div>
