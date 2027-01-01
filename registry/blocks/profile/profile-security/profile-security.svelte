<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfileSecurityLock = {
        title: string;
        text: string;
        closed: boolean;
        action?: { label: string; href: string };
    };

    export type ProfileSecurityDevice = {
        id: string;
        name: string;
        detail: string;
        kind?: 'computer' | 'phone';
        current?: boolean;
        unusual?: boolean;
    };

    export type ProfileSecurityProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        locks?: ProfileSecurityLock[];
        locksLabel?: (closed: number, total: number) => string;
        devices?: ProfileSecurityDevice[];
        devicesTitle?: string;
        devicesText?: string;
        currentLabel?: string;
        unusualLabel?: string;
        logoutLabel?: string;
        confirmLabel?: string;
        keepLabel?: string;
        logoutAllLabel?: string;
        processing?: string | null;
        onlogout?: (ids: string[]) => void;
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Sign-in and security',
        locks = [
            {
                title: 'Password',
                text: 'Changed in January 2026',
                closed: true,
                action: { label: 'Change', href: '#' },
            },
            {
                title: 'Passkey',
                text: 'Opens your account with your fingerprint or face',
                closed: true,
                action: { label: 'Manage', href: '#' },
            },
            {
                title: 'Recovery codes',
                text: 'The way back in when your phone is at the bottom of the fjord',
                closed: false,
                action: { label: 'Create codes', href: '#' },
            },
        ],
        locksLabel = (closed, total) => `${closed} of ${total} set up`,
        devices = [
            {
                id: 'laptop',
                name: 'Firefox on Linux',
                detail: 'Hamnøy, active now',
                kind: 'computer',
                current: true,
            },
            {
                id: 'phone',
                name: 'Skerry on Android',
                detail: 'Hamnøy, 2 hours ago',
                kind: 'phone',
            },
            {
                id: 'unknown',
                name: 'Chrome on Windows',
                detail: 'Rotterdam, last night at 03:12',
                kind: 'computer',
                unusual: true,
            },
        ],
        devicesTitle = 'Where you are logged in',
        devicesText = 'If you do not recognize a device, log it out and change your password.',
        currentLabel = 'This device',
        unusualLabel = 'New place',
        logoutLabel = 'Log out',
        confirmLabel = 'Yes, log out',
        keepLabel = 'Keep',
        logoutAllLabel = 'Log out all other devices',
        processing = null,
        onlogout,
        class: className,
        ...restProps
    }: ProfileSecurityProps = $props();

    const uid = $props.id();
    const ALL = '*';

    let asking = $state<string | null>(null);

    const closed = $derived(locks.filter(({ closed }) => closed).length);
    const others = $derived(
        devices.filter(({ current }) => !current).map(({ id }) => id),
    );

    async function ask(id: string | null, focus: string) {
        asking = id;
        await tick();
        document.getElementById(focus)?.focus();
    }

    function logout(id: string) {
        onlogout?.(id === ALL ? others : [id]);
        asking = null;
    }
</script>

{#snippet confirm(id: string, label: string, name: string)}
    {const key = $derived(
        `${uid}-${id === ALL ? 'all' : devices.findIndex((device) => device.id === id)}`,
    )}
    {#if asking === id}
        <div
            role="group"
            aria-label={name}
            class="flex gap-2 motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:starting:translate-x-2 motion-safe:starting:opacity-0"
        >
            <Button
                id="{key}-keep"
                variant="ghost"
                size="sm"
                onclick={() => ask(null, `${key}-ask`)}
            >
                {keepLabel}
            </Button>
            <Button
                variant="destructive"
                size="sm"
                aria-label="{confirmLabel}: {name}"
                onclick={() => logout(id)}
            >
                {confirmLabel}
            </Button>
        </div>
    {:else}
        <Button
            id="{key}-ask"
            variant="outline"
            size="sm"
            disabled={processing !== null}
            aria-label={id === ALL ? undefined : `${label}: ${name}`}
            onclick={() => ask(id, `${key}-keep`)}
        >
            {label}
        </Button>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="profile-security"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-3xl p-4 sm:p-6', className)}
>
    <header class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <Heading as="h2" id="{uid}-title" class="mb-0 text-2xl">
            {title}
        </Heading>
        {#if locks.length}
            <p class="text-sm text-muted-foreground tabular-nums">
                {locksLabel(closed, locks.length)}
            </p>
        {/if}
    </header>

    {#if locks.length}
        <ul
            role="list"
            class="mt-5 grid gap-px overflow-clip rounded-[calc(var(--radius)*1.8)] border bg-border"
        >
            {#each locks as lock (lock.title)}
                <li
                    data-tlxk="profile-security-lock"
                    data-closed={lock.closed ? '' : undefined}
                    class="group/lock flex flex-wrap items-center gap-x-4 gap-y-3 bg-card p-4 text-card-foreground @lg:flex-nowrap @lg:p-5"
                >
                    <span
                        class="grid size-10 shrink-0 place-items-center rounded-full border-2 border-dashed border-foreground/25 text-muted-foreground group-data-closed/lock:border-transparent group-data-closed/lock:bg-primary group-data-closed/lock:text-primary-foreground"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-5"
                        >
                            <path d="M6 11h12v9H6z" />
                            <path
                                d={lock.closed
                                    ? 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3'
                                    : 'M8.5 11V7a3.5 3.5 0 0 1 6.8-1.2'}
                            />
                        </svg>
                    </span>
                    <div class="min-w-0 flex-1 basis-48">
                        <p class="font-medium">{lock.title}</p>
                        <p class="text-sm text-pretty text-muted-foreground">
                            {lock.text}
                        </p>
                    </div>
                    {#if lock.action}
                        <Button
                            href={lock.action.href}
                            size="sm"
                            variant={lock.closed ? 'outline' : 'default'}
                            aria-label="{lock.action.label}: {lock.title}"
                            class="@max-lg:ms-14"
                        >
                            {lock.action.label}
                        </Button>
                    {/if}
                </li>
            {/each}
        </ul>
    {/if}

    {#if devices.length}
        <div class="mt-12">
            <Heading as="h3" id="{uid}-devices" class="mb-0 text-xl">
                {devicesTitle}
            </Heading>
            {#if devicesText}
                <p class="mt-1 text-pretty text-muted-foreground">
                    {devicesText}
                </p>
            {/if}
            <ul role="list" aria-labelledby="{uid}-devices" class="mt-4">
                {#each devices as device (device.id)}
                    <li
                        data-tlxk="profile-security-device"
                        class="flex flex-wrap items-center gap-x-4 gap-y-3 border-b py-4 last:border-b-0"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-7 shrink-0 text-muted-foreground"
                        >
                            <path
                                d={device.kind === 'phone'
                                    ? 'M7 3h10v18H7zM11 18h2'
                                    : 'M4 5h16v11H4zM2 19h20'}
                            />
                        </svg>
                        <div class="min-w-0 flex-1 basis-52">
                            <p
                                class="flex flex-wrap items-center gap-x-3 font-medium"
                            >
                                {device.name}
                                {#if device.current}
                                    <span
                                        class="text-sm font-normal text-[var(--primary-text,var(--primary))]"
                                    >
                                        {currentLabel}
                                    </span>
                                {:else if device.unusual}
                                    <span
                                        class="rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs text-[color-mix(in_oklab,var(--destructive),var(--foreground)_25%)]"
                                    >
                                        {unusualLabel}
                                    </span>
                                {/if}
                            </p>
                            <p class="text-sm text-muted-foreground">
                                {device.detail}
                            </p>
                        </div>
                        {#if !device.current}
                            {@render confirm(
                                device.id,
                                logoutLabel,
                                device.name,
                            )}
                        {/if}
                    </li>
                {/each}
            </ul>
            {#if others.length > 1}
                <div class="mt-4">
                    {@render confirm(ALL, logoutAllLabel, logoutAllLabel)}
                </div>
            {/if}
        </div>
    {/if}
</section>
