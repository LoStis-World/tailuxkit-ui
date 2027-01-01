<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { ImageEditor } from '@/components/image-editor';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfileEditNetwork = {
        key: string;
        label: string;
        prefix: string;
    };

    export type ProfileEditValues = {
        name: string;
        handle: string;
        pronouns?: string;
        bio?: string;
        place?: string;
        website?: string;
        topics?: string[];
        social?: Record<string, string>;
        picture?: PictureSource | null;
        cover?: PictureSource | null;
    };

    export type ProfileEditField = Exclude<keyof ProfileEditValues, 'social'>;

    export type ProfileEditUploadLabels = {
        choose: string;
        adjust: string;
        remove: string;
    };

    export type ProfileEditProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        values?: ProfileEditValues;
        errors?: Partial<Record<ProfileEditField | `social.${string}`, string>>;
        networks?: ProfileEditNetwork[];
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        processing?: boolean;
        fields?: Snippet;
        handlePrefix?: string;
        bioLength?: number;
        topicCount?: number;
        topicSuggestions?: string[];
        pictureTypes?: string[];
        pictureSize?: number;
        pictureLabels?: ProfileEditUploadLabels;
        coverLabels?: ProfileEditUploadLabels;
        pictureHint?: string;
        pictureError?: string;
        socialHint?: string;
        socialFormat?: string;
        legends?: { pictures: string; about: string; links: string };
        labels?: Partial<
            Record<Exclude<ProfileEditField, 'picture' | 'cover'>, string>
        >;
        previewLabel?: string;
        saveLabel?: string;
        unsavedLabel?: string;
        discardLabel?: string;
    };
</script>

<script lang="ts">
    import { getInitials } from '@/lib/get-initials.js';
    import { cn } from '@/lib/utils.js';
    import { Badge } from '@/components/ui/badge';
    import { Button } from '@/components/ui/button';
    import * as Field from '@/components/ui/field';
    import { Input } from '@/components/ui/input';
    import * as InputGroup from '@/components/ui/input-group';
    import * as Dialog from '@/components/dialog';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';
    import { TagInput } from '@/components/tag-input';
    import { TextareaCounter } from '@/components/textarea-counter';
    import { UnsavedBar } from '@/components/unsaved-bar';
    import Upload from './profile-edit-upload.svelte';

    type Editing = {
        file: File;
        title: string;
        shape: number;
        maxEdge: number;
        done: (file: File | null) => void;
    };

    let {
        ref = $bindable(null),
        title = 'Your profile',
        description = 'Everything here is public. Leave a field empty and it is not shown.',
        values = {
            name: 'Runa Holm',
            handle: 'runa',
            pronouns: 'she/her',
            bio: 'Walks the outer coast of Lofoten in every season and writes down where the path disappears at high tide.',
            place: 'Hamnøy, Norway',
            website: 'https://example.com/runa',
            topics: ['Tides', 'Winter routes'],
            social: { instagram: 'runa.walks' },
        },
        errors = {},
        networks = [
            {
                key: 'instagram',
                label: 'Instagram',
                prefix: 'instagram.com/',
            },
            { key: 'youtube', label: 'YouTube', prefix: 'youtube.com/@' },
            { key: 'tiktok', label: 'TikTok', prefix: 'tiktok.com/@' },
            {
                key: 'bluesky',
                label: 'Bluesky',
                prefix: 'bsky.app/profile/',
            },
            {
                key: 'linkedin',
                label: 'LinkedIn',
                prefix: 'linkedin.com/in/',
            },
        ],
        action = '#',
        method = 'post',
        onsubmit,
        processing = false,
        fields,
        handlePrefix = 'skerry.example/',
        bioLength = 160,
        topicCount = 5,
        topicSuggestions = [],
        pictureTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
        pictureSize = 12 * 1024 * 1024,
        pictureLabels = {
            choose: 'Choose a portrait',
            adjust: 'Edit portrait',
            remove: 'Remove portrait',
        },
        coverLabels = {
            choose: 'Choose a cover',
            adjust: 'Edit cover',
            remove: 'Remove cover',
        },
        pictureHint = 'JPEG, PNG, WebP or AVIF, up to 12 MB. You can crop it and change its colors before it is saved.',
        pictureError = 'This file does not fit. Use a JPEG, PNG, WebP or AVIF up to 12 MB.',
        socialHint = 'All optional. Type your name there or paste the address of your profile.',
        socialFormat = 'Only the name, without the rest of the address',
        legends = {
            pictures: 'Pictures',
            about: 'About you',
            links: 'Where else to find you',
        },
        labels = {},
        previewLabel = 'How others see you',
        saveLabel = 'Save profile',
        unsavedLabel = 'Your profile has changes that are not saved',
        discardLabel = 'Discard',
        class: className,
        ...restProps
    }: ProfileEditProps = $props();

    const uid = $props.id();

    let draft = $derived(textOf(values));
    let picture = $state({ url: '', removed: false, refused: false });
    let cover = $state({ url: '', removed: false, refused: false });
    let pictureUpload = $state<ReturnType<typeof Upload>>();
    let coverUpload = $state<ReturnType<typeof Upload>>();
    let sent = $state(false);
    let editing = $state.raw<Editing | null>(null);
    let Editor = $state.raw<typeof ImageEditor | null>(null);

    const face = $derived(
        picture.url || (picture.removed ? null : values.picture),
    );
    const banner = $derived(cover.url || (cover.removed ? null : values.cover));
    const changed = $derived(
        JSON.stringify(draft) !== JSON.stringify(textOf(values)) ||
            [picture, cover].some(({ url, removed }) => url || removed),
    );
    const pictureProblem = $derived(
        picture.refused || cover.refused
            ? pictureError
            : (errors.picture ?? errors.cover),
    );
    const linked = $derived(networks.filter(({ key }) => draft.social[key]));

    function textOf(from: ProfileEditValues) {
        return {
            name: from.name,
            handle: from.handle,
            pronouns: from.pronouns ?? '',
            bio: from.bio ?? '',
            place: from.place ?? '',
            website: from.website ?? '',
            topics: from.topics ?? [],
            social: Object.fromEntries(
                networks.map(({ key }) => [key, from.social?.[key] ?? '']),
            ),
        };
    }

    function set(next: Partial<typeof draft>) {
        draft = { ...draft, ...next };
    }

    function account({ prefix }: ProfileEditNetwork, text: string) {
        const [host, ...path] = prefix.split('/');
        const typed = text.trim().replace(/^(https?:\/\/)?(www\.|m\.)?/i, '');

        if (!typed.toLowerCase().startsWith(`${host.toLowerCase()}/`)) {
            return text.trim().replace(/^@/, '');
        }

        const folder = path
            .slice(0, -1)
            .map((part) => `${part}/`)
            .join('');
        const rest = typed.slice(host.length + 1).replace(/[?#].*$/, '');

        return (rest.startsWith(folder) ? rest.slice(folder.length) : rest)
            .replace(/^@/, '')
            .replace(/\/.*$/, '');
    }

    async function openEditor(next: Omit<Editing, 'done'>) {
        try {
            Editor ??= (await import('@/components/image-editor')).ImageEditor;
        } catch {
            return next.file;
        }

        return new Promise<File | null>((done) => {
            editing = { ...next, done };
        });
    }

    function closeEditor(file: File | null) {
        editing?.done(file);
        editing = null;
    }

    function discard() {
        draft = textOf(values);
        pictureUpload?.reset();
        coverUpload?.reset();
    }

    function submit(
        event: SubmitEvent & { currentTarget: EventTarget & HTMLFormElement },
    ) {
        onsubmit?.(event);
        sent = !event.defaultPrevented;
    }

    function describedBy(field: keyof typeof errors) {
        return errors[field] ? `${uid}-${field}-error` : undefined;
    }

    function host(address: string) {
        return address.replace(/^https?:\/\//i, '').replace(/\/$/, '');
    }
</script>

{#snippet error(field: keyof typeof errors)}
    <Field.Error
        id="{uid}-{field}-error"
        errors={errors[field] ? [{ message: errors[field] }] : undefined}
    />
{/snippet}

{#snippet head(frame: string, controls?: Snippet)}
    <div
        data-tlxk="profile-edit-cover"
        class={cn(
            'aspect-[3.8] min-h-24 w-full overflow-clip bg-[oklch(0.86_0_0)] mask-[radial-gradient(circle_at_calc(var(--notch)+var(--inset))_100%,transparent_var(--notch),#000_calc(var(--notch)+0.75px))] dark:bg-[oklch(0.34_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
            frame,
        )}
    >
        {#if banner}
            <Picture
                src={banner}
                alt=""
                sizes="(min-width: 48rem) 38rem, 100vw"
                box={3.8}
            />
        {/if}
    </div>
    <div class="flex items-start justify-between gap-4 pe-(--inset)">
        <span
            aria-hidden="true"
            class="-mt-[calc(var(--notch)-0.25rem)] ms-[calc(var(--inset)+0.25rem)] grid size-[calc(var(--notch)*2-0.5rem)] shrink-0 place-items-center overflow-clip rounded-full bg-[oklch(0.86_0_0)] font-heading text-xl font-semibold text-black/60 dark:bg-[oklch(0.34_0_0)] dark:text-white/70 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {#if face}
                <Picture src={face} alt="" sizes="96px" box={1} />
            {:else}
                {getInitials(draft.name)}
            {/if}
        </span>
        {@render controls?.()}
    </div>
{/snippet}

{#snippet coverControls()}
    <Upload
        bind:this={coverUpload}
        bind:url={cover.url}
        bind:removed={cover.removed}
        bind:refused={cover.refused}
        name="cover"
        labels={coverLabels}
        types={pictureTypes}
        size={pictureSize}
        shown={Boolean(banner)}
        stored={Boolean(values.cover)}
        invalid={cover.refused || Boolean(errors.cover)}
        describedby="{uid}-picture-hint"
        edit={(file) =>
            openEditor({
                file,
                title: coverLabels.adjust,
                shape: 3.8,
                maxEdge: 2400,
            })}
        class="justify-end pt-3"
    />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="profile-edit"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-5xl p-4 sm:p-6', className)}
>
    <header class="mb-8">
        <Heading as="h2" id="{uid}-title" class="mb-0 text-2xl">
            {title}
        </Heading>
        {#if description}
            <p class="mt-1 text-pretty text-muted-foreground">{description}</p>
        {/if}
    </header>

    <div
        class="grid gap-x-12 gap-y-10 @3xl:grid-cols-[minmax(0,1fr)_20rem] @3xl:items-start"
    >
        <form
            id="{uid}-form"
            {action}
            {method}
            enctype="multipart/form-data"
            onsubmit={submit}
            class="grid grid-cols-[minmax(0,1fr)] gap-10"
        >
            {@render fields?.()}
            <Field.Set class="min-w-0 gap-0 [--inset:0.75rem] [--notch:3rem]">
                <Field.Legend class="mb-4">{legends.pictures}</Field.Legend>
                {@render head('rounded-xl', coverControls)}
                <Upload
                    bind:this={pictureUpload}
                    bind:url={picture.url}
                    bind:removed={picture.removed}
                    bind:refused={picture.refused}
                    name="picture"
                    labels={pictureLabels}
                    types={pictureTypes}
                    size={pictureSize}
                    shown={Boolean(face)}
                    stored={Boolean(values.picture)}
                    invalid={picture.refused || Boolean(errors.picture)}
                    describedby="{uid}-picture-hint"
                    edit={(file) =>
                        openEditor({
                            file,
                            title: pictureLabels.adjust,
                            shape: 1,
                            maxEdge: 800,
                        })}
                    class="mt-3"
                />
                <p
                    id="{uid}-picture-hint"
                    aria-live="polite"
                    class={cn(
                        'mt-3 text-sm text-pretty',
                        pictureProblem
                            ? 'text-destructive'
                            : 'text-muted-foreground',
                    )}
                >
                    {pictureProblem || pictureHint}
                </p>
            </Field.Set>

            <Field.Set class="min-w-0">
                <Field.Legend class="mb-4">{legends.about}</Field.Legend>
                <div
                    class="grid grid-cols-[minmax(0,1fr)] gap-6 @lg:grid-cols-2"
                >
                    <Field.Field
                        data-invalid={errors.name ? true : undefined}
                        class="gap-2"
                    >
                        <Field.Label for="{uid}-name">
                            {labels.name ?? 'Name'}
                        </Field.Label>
                        <Input
                            id="{uid}-name"
                            name="name"
                            autocomplete="name"
                            required
                            maxlength={80}
                            bind:value={
                                () => draft.name, (name) => set({ name })
                            }
                            aria-invalid={errors.name ? 'true' : undefined}
                            aria-describedby={describedBy('name')}
                        />
                        {@render error('name')}
                    </Field.Field>
                    <Field.Field
                        data-invalid={errors.pronouns ? true : undefined}
                        class="gap-2"
                    >
                        <Field.Label for="{uid}-pronouns">
                            {labels.pronouns ?? 'Pronouns'}
                        </Field.Label>
                        <Input
                            id="{uid}-pronouns"
                            name="pronouns"
                            maxlength={30}
                            bind:value={
                                () => draft.pronouns,
                                (pronouns) => set({ pronouns })
                            }
                            aria-invalid={errors.pronouns ? 'true' : undefined}
                            aria-describedby={describedBy('pronouns')}
                        />
                        {@render error('pronouns')}
                    </Field.Field>
                </div>

                <Field.Field
                    data-invalid={errors.handle ? true : undefined}
                    class="gap-2"
                >
                    <Field.Label for="{uid}-handle">
                        {labels.handle ?? 'Address of your profile'}
                    </Field.Label>
                    <InputGroup.Root>
                        {#if handlePrefix}
                            <InputGroup.Addon>
                                <InputGroup.Text>
                                    {handlePrefix}
                                </InputGroup.Text>
                            </InputGroup.Addon>
                        {/if}
                        <InputGroup.Input
                            id="{uid}-handle"
                            name="handle"
                            autocomplete="username"
                            autocapitalize="none"
                            spellcheck={false}
                            required
                            maxlength={30}
                            pattern="[a-z0-9_\-]+"
                            bind:value={
                                () => draft.handle, (handle) => set({ handle })
                            }
                            aria-invalid={errors.handle ? 'true' : undefined}
                            aria-describedby={describedBy('handle')}
                            class="ps-0!"
                        />
                    </InputGroup.Root>
                    {@render error('handle')}
                </Field.Field>

                <Field.Field
                    data-invalid={errors.bio ? true : undefined}
                    class="gap-2"
                >
                    <Field.Label for="{uid}-bio">
                        {labels.bio ?? 'Bio'}
                    </Field.Label>
                    <TextareaCounter
                        id="{uid}-bio"
                        name="bio"
                        rows={3}
                        maxlength={bioLength}
                        bind:value={() => draft.bio, (bio) => set({ bio })}
                        aria-invalid={errors.bio ? 'true' : undefined}
                    />
                    {@render error('bio')}
                </Field.Field>

                <Field.Field
                    data-invalid={errors.topics ? true : undefined}
                    class="gap-2"
                >
                    <Field.Label for="{uid}-topics">
                        {labels.topics ?? `Topics, up to ${topicCount}`}
                    </Field.Label>
                    <TagInput
                        id="{uid}-topics"
                        name="topics[]"
                        max={topicCount}
                        maxlength={40}
                        suggestions={topicSuggestions}
                        bind:value={
                            () => draft.topics, (topics) => set({ topics })
                        }
                        aria-invalid={errors.topics ? 'true' : undefined}
                        aria-describedby={describedBy('topics')}
                    />
                    {@render error('topics')}
                </Field.Field>

                <Field.Field
                    data-invalid={errors.place ? true : undefined}
                    class="gap-2"
                >
                    <Field.Label for="{uid}-place">
                        {labels.place ?? 'Place'}
                    </Field.Label>
                    <Input
                        id="{uid}-place"
                        name="place"
                        maxlength={80}
                        bind:value={
                            () => draft.place, (place) => set({ place })
                        }
                        aria-invalid={errors.place ? 'true' : undefined}
                        aria-describedby={describedBy('place')}
                    />
                    {@render error('place')}
                </Field.Field>
            </Field.Set>

            <Field.Set class="min-w-0">
                <Field.Legend class="mb-4">{legends.links}</Field.Legend>
                <Field.Description id="{uid}-social">
                    {socialHint}
                </Field.Description>
                <div
                    class="grid grid-cols-[minmax(0,1fr)] gap-4 @lg:[&>div]:grid @lg:[&>div]:grid-cols-[6rem_minmax(0,1fr)] @lg:[&>div]:items-center @lg:[&>div>[role=alert]]:col-start-2"
                >
                    <Field.Field
                        data-invalid={errors.website ? true : undefined}
                        class="gap-2"
                    >
                        <Field.Label for="{uid}-website">
                            {labels.website ?? 'Website'}
                        </Field.Label>
                        <Input
                            id="{uid}-website"
                            type="url"
                            name="website"
                            autocomplete="url"
                            placeholder="https://"
                            pattern="https?://.+"
                            bind:value={
                                () => draft.website,
                                (website) => set({ website })
                            }
                            aria-invalid={errors.website ? 'true' : undefined}
                            aria-describedby={describedBy('website')}
                        />
                        {@render error('website')}
                    </Field.Field>
                    {#each networks as network (network.key)}
                        {const problem = $derived(
                            errors[`social.${network.key}`],
                        )}
                        <Field.Field
                            data-invalid={problem ? true : undefined}
                            class="gap-2"
                        >
                            <Field.Label for="{uid}-{network.key}">
                                {network.label}
                            </Field.Label>
                            <InputGroup.Root>
                                <InputGroup.Addon>
                                    <InputGroup.Text>
                                        {network.prefix}
                                    </InputGroup.Text>
                                </InputGroup.Addon>
                                <InputGroup.Input
                                    id="{uid}-{network.key}"
                                    name="social[{network.key}]"
                                    autocapitalize="none"
                                    spellcheck={false}
                                    maxlength={200}
                                    pattern="[\w.\-]+"
                                    title={socialFormat}
                                    bind:value={
                                        () => draft.social[network.key],
                                        (text) =>
                                            set({
                                                social: {
                                                    ...draft.social,
                                                    [network.key]: account(
                                                        network,
                                                        text,
                                                    ),
                                                },
                                            })
                                    }
                                    aria-invalid={problem ? 'true' : undefined}
                                    aria-describedby={cn(
                                        `${uid}-social`,
                                        describedBy(`social.${network.key}`),
                                    )}
                                    class="ps-0!"
                                />
                            </InputGroup.Root>
                            {@render error(`social.${network.key}`)}
                        </Field.Field>
                    {/each}
                </div>
            </Field.Set>

            <Button
                type="submit"
                disabled={processing}
                class="justify-self-start"
            >
                {saveLabel}
            </Button>
        </form>

        <aside aria-labelledby="{uid}-preview" class="@3xl:sticky @3xl:top-6">
            <p
                id="{uid}-preview"
                class="mb-3 text-sm font-medium text-muted-foreground"
            >
                {previewLabel}
            </p>
            <div
                data-tlxk="profile-edit-preview"
                class="overflow-clip rounded-[calc(var(--radius)*1.8)] border bg-card text-card-foreground [--inset:1rem] [--notch:2.25rem]"
            >
                {@render head('')}
                <div class="p-5 pt-3">
                    <p
                        class="font-heading text-xl font-semibold tracking-tight wrap-anywhere"
                    >
                        {draft.name}
                    </p>
                    <p class="text-sm wrap-anywhere text-muted-foreground">
                        {handlePrefix}{draft.handle}
                    </p>
                    {#if draft.pronouns}
                        <p class="text-sm wrap-anywhere text-muted-foreground">
                            {draft.pronouns}
                        </p>
                    {/if}
                    {#if draft.bio}
                        <p class="mt-3 text-pretty wrap-anywhere">
                            {draft.bio}
                        </p>
                    {/if}
                    {#if draft.topics.length}
                        <ul role="list" class="mt-4 flex flex-wrap gap-1.5">
                            {#each draft.topics as topic (topic)}
                                <li class="max-w-full">
                                    <Badge
                                        variant="secondary"
                                        class="max-w-full"
                                    >
                                        <span class="truncate">{topic}</span>
                                    </Badge>
                                </li>
                            {/each}
                        </ul>
                    {/if}
                    {#if draft.place || draft.website || linked.length}
                        <ul
                            role="list"
                            class="mt-4 grid gap-1 text-sm wrap-anywhere text-muted-foreground"
                        >
                            {#if draft.place}
                                <li>{draft.place}</li>
                            {/if}
                            {#if draft.website}
                                <li class="text-foreground">
                                    {host(draft.website)}
                                </li>
                            {/if}
                            {#each linked as network (network.key)}
                                <li>
                                    {network.label}
                                    <span class="text-foreground">
                                        {draft.social[network.key]}
                                    </span>
                                </li>
                            {/each}
                        </ul>
                    {/if}
                </div>
            </div>
        </aside>
    </div>

    <UnsavedBar
        dirty={changed && !sent}
        saving={processing}
        message={unsavedLabel}
        form="{uid}-form"
        ondiscard={discard}
        {discardLabel}
    />

    <Dialog.Root
        bind:open={() => editing !== null, (open) => !open && closeEditor(null)}
    >
        <Dialog.Content class="max-w-2xl" dismissable={false}>
            {#if editing && Editor}
                <Dialog.Title class="mb-4">{editing.title}</Dialog.Title>
                <Editor
                    files={[editing.file]}
                    aspects={[{ label: editing.title, value: editing.shape }]}
                    maxEdge={editing.maxEdge}
                    onsave={([file]) => closeEditor(file)}
                    oncancel={() => closeEditor(null)}
                />
            {/if}
        </Dialog.Content>
    </Dialog.Root>
</section>
