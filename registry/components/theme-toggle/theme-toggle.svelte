<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type {
        ThemeController,
        ThemePreference,
        ThemeTransitionEffect,
    } from '@/lib/theme-transition.js';

    export type ThemeToggleVariant = 'icon' | 'switch' | 'segmented';

    export type ThemeToggleLabels = {
        toggle: string;
        group: string;
        light: string;
        dark: string;
        system: string;
    };

    export type ThemeToggleProps = WithElementRef<
        Omit<HTMLAttributes<HTMLElement>, 'onchange'>
    > & {
        theme: ThemeController;
        variant?: ThemeToggleVariant;
        effect?: ThemeTransitionEffect;
        duration?: number;
        labels?: Partial<ThemeToggleLabels>;
        lightIcon?: Snippet;
        darkIcon?: Snippet;
        systemIcon?: Snippet;
        onchange?: (preference: ThemePreference) => void;
    };
</script>

<script lang="ts">
    import { onMount } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { themeTransition } from '@/lib/theme-transition.js';

    let {
        ref = $bindable(null),
        theme,
        variant = 'icon',
        effect = 'circle',
        duration,
        labels,
        lightIcon,
        darkIcon,
        systemIcon,
        onchange,
        class: className,
        ...restProps
    }: ThemeToggleProps = $props();

    const name = $props.id();
    const options: ThemePreference[] = ['light', 'system', 'dark'];
    // svelte-ignore state_referenced_locally
    const text: ThemeToggleLabels = {
        toggle: 'Dark mode',
        group: 'Theme',
        light: 'Light',
        dark: 'Dark',
        system: 'System',
        ...labels,
    };

    let hydrated = $state(false);

    onMount(() => {
        hydrated = true;
    });

    function choose(preference: ThemePreference, origin: Event | Element) {
        themeTransition(() => theme.set(preference), {
            effect,
            origin,
            duration,
        });
        onchange?.(preference);
    }

    function toggle(event: MouseEvent) {
        choose(theme.mode === 'dark' ? 'light' : 'dark', event);
    }
</script>

{#snippet sun()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
    >
        <circle cx="12" cy="12" r="4" />
        <path
            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        />
    </svg>
{/snippet}

{#snippet moon()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
    >
        <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472 7 7 0 0 0 9.473 9.472z" />
    </svg>
{/snippet}

{#snippet monitor()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
    >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
    </svg>
{/snippet}

{#snippet swap(size: string)}
    <span
        aria-hidden="true"
        class={cn(
            'col-start-1 row-start-1 grid place-items-center transition duration-300 ease-spring motion-reduce:transition-none dark:scale-50 dark:-rotate-90 dark:opacity-0',
            size,
        )}
    >
        {@render (lightIcon ?? sun)()}
    </span>
    <span
        aria-hidden="true"
        class={cn(
            'col-start-1 row-start-1 grid scale-50 rotate-90 place-items-center opacity-0 transition duration-300 ease-spring motion-reduce:transition-none dark:scale-100 dark:rotate-0 dark:opacity-100',
            size,
        )}
    >
        {@render (darkIcon ?? moon)()}
    </span>
{/snippet}

{#if variant === 'segmented'}
    <fieldset
        bind:this={ref}
        data-tlxk="theme-toggle"
        class={cn(
            'inline-flex items-center gap-0.5 rounded-full border bg-muted p-0.5',
            className,
        )}
        {...restProps}
    >
        <legend class="sr-only">{text.group}</legend>
        {#each options as option (option)}
            <label
                class="grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 [&_svg]:size-4"
            >
                <input
                    type="radio"
                    {name}
                    value={option}
                    checked={hydrated && theme.preference === option}
                    onchange={(event) =>
                        choose(
                            option,
                            event.currentTarget.closest('label') ?? event,
                        )}
                    class="sr-only"
                />
                <span class="sr-only">{text[option]}</span>
                <span aria-hidden="true" class="contents">
                    {#if option === 'light'}
                        {@render (lightIcon ?? sun)()}
                    {:else if option === 'dark'}
                        {@render (darkIcon ?? moon)()}
                    {:else}
                        {@render (systemIcon ?? monitor)()}
                    {/if}
                </span>
            </label>
        {/each}
    </fieldset>
{:else if variant === 'switch'}
    <button
        bind:this={ref}
        type="button"
        role="switch"
        data-tlxk="theme-toggle"
        aria-checked={hydrated && theme.mode === 'dark'}
        aria-label={text.toggle}
        onclick={toggle}
        class={cn(
            'inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border bg-muted p-0.5 transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
            className,
        )}
        {...restProps}
    >
        <span
            class="grid size-6 place-items-center rounded-full bg-background text-foreground shadow-sm transition-transform duration-300 ease-spring motion-reduce:transition-none dark:translate-x-6"
        >
            {@render swap('[&_svg]:size-3.5')}
        </span>
    </button>
{:else}
    <button
        bind:this={ref}
        type="button"
        data-tlxk="theme-toggle"
        aria-pressed={hydrated && theme.mode === 'dark'}
        aria-label={text.toggle}
        onclick={toggle}
        class={cn(
            'inline-grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50',
            className,
        )}
        {...restProps}
    >
        {@render swap('[&_svg]:size-[1.125rem]')}
    </button>
{/if}
