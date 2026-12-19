<script lang="ts">
    import type { SeoProps } from './index.js';

    let {
        title,
        siteName,
        separator = ' — ',
        description,
        url,
        image,
        imageAlt,
        type = 'website',
        locale,
        twitterSite,
        keywords,
        noindex = false,
        jsonLd,
        children,
    }: SeoProps = $props();

    const fullTitle = $derived(
        title && siteName
            ? `${title}${separator}${siteName}`
            : (title ?? siteName),
    );
    const imageUrl = $derived(image && url ? new URL(image, url).href : image);
</script>

<svelte:head>
    {#if fullTitle}
        <title>{fullTitle}</title>
        <meta property="og:title" content={fullTitle} />
        <meta name="twitter:title" content={fullTitle} />
    {/if}
    {#if description}
        <meta name="description" content={description} />
        <meta property="og:description" content={description} />
        <meta name="twitter:description" content={description} />
    {/if}
    {#if url}
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
    {/if}
    {#if keywords}
        <meta name="keywords" content={keywords} />
    {/if}
    {#if noindex}
        <meta name="robots" content="noindex, nofollow" />
    {/if}
    <meta property="og:type" content={type} />
    {#if siteName}
        <meta property="og:site_name" content={siteName} />
    {/if}
    {#if locale}
        <meta property="og:locale" content={locale} />
    {/if}
    <meta
        name="twitter:card"
        content={imageUrl ? 'summary_large_image' : 'summary'}
    />
    {#if twitterSite}
        <meta name="twitter:site" content={twitterSite} />
    {/if}
    {#if imageUrl}
        <meta property="og:image" content={imageUrl} />
        <meta name="twitter:image" content={imageUrl} />
        {#if imageAlt}
            <meta property="og:image:alt" content={imageAlt} />
            <meta name="twitter:image:alt" content={imageAlt} />
        {/if}
    {/if}
    {#if jsonLd}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`}
    {/if}
    {@render children?.()}
</svelte:head>
